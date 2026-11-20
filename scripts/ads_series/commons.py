"""Wikimedia Commons helper (slow, polite, with retries).
  search:   python3 -I scripts/ads_series/commons.py search "Zadar sunset" [n]       -> titles, size, licence
  download: python3 -I scripts/ads_series/commons.py get <outdir> "File:A.jpg" ...  -> 1920 px thumbs + CREDITS.md rows
  (or "name=File:A.jpg" to save it as <outdir>/name.jpg)
Only files with a free licence (CC BY / CC BY-SA / CC0 / PD) are downloaded."""
import json, sys, os, re, time, urllib.parse, urllib.request
UA = 'reels-studio/1.0 (photo credits kept in SOURCES.md)'
API = 'https://commons.wikimedia.org/w/api.php?'
def get(url, tries=6):
    for k in range(tries):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=60).read()
        except Exception as e:
            print('  retry', k + 1, e, file=sys.stderr); time.sleep(10 * (k + 1))
    raise SystemExit('failed: ' + url)
def info(titles):
    q = API + urllib.parse.urlencode({'action': 'query', 'format': 'json', 'titles': '|'.join(titles), 'prop': 'imageinfo', 'iiprop': 'url|size|extmetadata', 'iiurlwidth': 1920})
    return list(json.loads(get(q))['query']['pages'].values())
FREE = re.compile(r'^(cc[ -]by|cc0|public domain|pd)', re.I)
if sys.argv[1] == 'search':
    n = int(sys.argv[3]) if len(sys.argv) > 3 else 10
    q = API + urllib.parse.urlencode({'action': 'query', 'format': 'json', 'list': 'search', 'srnamespace': 6, 'srsearch': sys.argv[2] + ' filetype:bitmap', 'srlimit': n})
    titles = [x['title'] for x in json.loads(get(q))['query']['search']]
    for p in info(titles) if titles else []:
        ii = p.get('imageinfo', [{}])[0]; md = ii.get('extmetadata', {})
        print(f"{ii.get('width')}x{ii.get('height')}  {md.get('LicenseShortName', {}).get('value', '?'):14s} {p['title']}")
else:
    od = sys.argv[2]; os.makedirs(od, exist_ok=True)
    for arg in sys.argv[3:]:
        name, title = arg.split('=', 1) if '=' in arg and not arg.startswith('File:') else (None, arg)
        p = info([title])[0]; ii = p['imageinfo'][0]; md = ii.get('extmetadata', {})
        lic = md.get('LicenseShortName', {}).get('value', '')
        if not FREE.match(lic): print('SKIP (licence)', lic, title); continue
        slug = name or re.sub(r'[^a-z0-9]+', '-', title.lower().replace('file:', ''))[:60].strip('-')
        dest = f'{od}/{slug}.jpg'; data = get(ii.get('thumburl') or ii['url']); open(dest, 'wb').write(data)
        artist = re.sub(r'<[^>]+>', '', md.get('Artist', {}).get('value', '')).strip()[:60]
        with open(od + '/CREDITS.md', 'a') as f: f.write(f"| {title} | {artist} | {lic} | {ii['descriptionurl']} | {os.path.basename(dest)} |\n")
        print('saved', dest, len(data)); time.sleep(6)
