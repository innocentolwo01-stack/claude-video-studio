"""Find freely licensed photos (Wikimedia Commons, Openverse) for a Vox reel, download them, log credits.

Usage: python3 -I scripts/fetch_photos.py "<query>" <project> [--n 6] [--cutout]

Accepted licences: CC0, public domain, CC BY, CC BY-SA. Everything else (NC, ND, unknown) is skipped.
Writes public/projects/<project>/photos/NN-<slug>.<ext>, appends credits to projects/<project>/SOURCES.md,
prints a JSON list [{file, title, author, license, url, page}]. Prints [] (exit 0) when nothing usable is found
or the network is unavailable, so the reel can continue code-only.
--cutout also writes NN-<slug>.cut.png with the background removed (rembg, in .venv-tts).
"""
import argparse
import html
import json
import os
import re
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
UA = 'reels-studio/1.0 (photo credits kept in SOURCES.md)'


def http_json(url):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.load(r)


def download(url, dest):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        Path(dest).write_bytes(r.read())
    return Path(dest)


def norm_license(lic):
    s = (lic or '').strip().lower().replace('_', '-')
    if s in ('cc0', 'cc-zero') or s.startswith('cc0'):
        return 'CC0'
    if s in ('pdm', 'pd') or 'public domain' in s:
        return 'Public domain'
    m = re.match(r'^(?:cc[ -])?(by(?:-sa)?)(?:[ -]([\d.]+))?$', s)
    if m:
        return f'CC {m.group(1).upper()}' + (f' {m.group(2)}' if m.group(2) else '')
    return None


def allowed(lic):
    return norm_license(lic) is not None


def strip_html(s):
    return html.unescape(re.sub(r'<[^>]+>', '', s or '')).strip()


def search_commons(q, n):
    url = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({
        'action': 'query', 'format': 'json', 'generator': 'search', 'gsrnamespace': 6, 'gsrsearch': f'{q} filetype:bitmap',
        'gsrlimit': max(n * 3, 10), 'prop': 'imageinfo', 'iiprop': 'url|extmetadata', 'iiurlwidth': 1600})
    pages = (http_json(url).get('query') or {}).get('pages') or {}
    out = []
    for p in sorted(pages.values(), key=lambda p: p.get('index', 0)):
        ii = (p.get('imageinfo') or [{}])[0]
        meta = ii.get('extmetadata') or {}
        lic = (meta.get('LicenseShortName') or {}).get('value', '')
        if not allowed(lic):
            continue
        title = strip_html((meta.get('ObjectName') or {}).get('value')) or re.sub(r'^File:|\.\w+$', '', p.get('title', ''))
        out.append({'title': title, 'author': strip_html((meta.get('Artist') or {}).get('value')) or 'Unknown',
                    'license': norm_license(lic), 'url': ii.get('thumburl') or ii.get('url'), 'page': ii.get('descriptionurl', '')})
    return out[:n]


def search_openverse(q, n):
    url = 'https://api.openverse.org/v1/images/?' + urllib.parse.urlencode({
        'q': q, 'license': 'cc0,pdm,by,by-sa', 'source': 'wikimedia', 'page_size': max(n * 2, 10)})
    out = []
    for r in http_json(url).get('results') or []:
        lic = f"{r.get('license', '')} {r.get('license_version', '')}".strip()
        if not allowed(lic):
            continue
        out.append({'title': r.get('title') or 'Untitled', 'author': r.get('creator') or 'Unknown', 'license': norm_license(lic),
                    'url': r.get('url'), 'page': r.get('foreign_landing_url', '')})
    return out[:n]


def slug(s):
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')[:40] or 'photo'


def fetch(q, project, n=6, root=ROOT, cutout=False):
    results, seen = [], set()
    for search in (search_commons, search_openverse):
        try:
            for it in search(q, n):
                if it['url'] and it['url'] not in seen:
                    seen.add(it['url']); results.append(it)
        except (urllib.error.URLError, OSError, ValueError) as e:
            print(f'{search.__name__}: {e}', file=sys.stderr)
    results = results[:n]
    if not results:
        print(f'no freely licensed photos for "{q}" — continue code-only', file=sys.stderr)
        return []
    photos = Path(root) / 'public' / 'projects' / project / 'photos'
    photos.mkdir(parents=True, exist_ok=True)
    existing = len(list(photos.glob('[0-9][0-9]-*')))
    got = []
    for k, it in enumerate(results):
        ext = (os.path.splitext(urllib.parse.urlparse(it['url']).path)[1] or '.jpg').lower()
        ext = ext if ext in ('.jpg', '.jpeg', '.png', '.webp') else '.jpg'
        dest = photos / f'{existing + k + 1:02d}-{slug(it["title"])}{ext}'
        try:
            download(it['url'], dest)
        except (urllib.error.URLError, OSError) as e:
            print(f'download failed {it["url"]}: {e}', file=sys.stderr)
            continue
        rel = dest.relative_to(Path(root) / 'public').as_posix()
        entry = {**it, 'file': rel}
        if cutout:
            cut = dest.with_suffix('.cut.png')
            venv = Path(root) / '.venv-tts' / 'bin' / 'python'
            r = subprocess.run([str(venv), '-I', str(Path(root) / 'scripts' / 'cutout.py'), str(dest), str(cut)], capture_output=True, text=True)
            if r.returncode == 0 and cut.exists():
                entry['cutout'] = cut.relative_to(Path(root) / 'public').as_posix()
            else:
                print(f'cutout failed for {dest.name}: {r.stderr[-300:]}', file=sys.stderr)
        got.append(entry)
    if got:
        src = Path(root) / 'projects' / project / 'SOURCES.md'
        src.parent.mkdir(parents=True, exist_ok=True)
        new = not src.exists() or '## Photos' not in src.read_text(encoding='utf-8')
        with open(src, 'a', encoding='utf-8') as f:
            if new:
                f.write('\n## Photos\n\n| title | author | licence | url | file |\n|---|---|---|---|---|\n')
            for e in got:
                f.write(f"| {e['title']} | {e['author']} | {e['license']} | {e['page'] or e['url']} | {e['file']} |\n")
    return got


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('query')
    ap.add_argument('project')
    ap.add_argument('--n', type=int, default=6)
    ap.add_argument('--cutout', action='store_true')
    a = ap.parse_args()
    print(json.dumps(fetch(a.query, a.project, a.n, cutout=a.cutout), indent=1, ensure_ascii=False))
