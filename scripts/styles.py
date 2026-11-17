"""Style registry: every folder in video-styles/ with a style.json is one reel style.

Usage:
  python3 -I scripts/styles.py list        # id  name  imageSources
  python3 -I scripts/styles.py get <id>    # the style's JSON
"""
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REQUIRED = ['id', 'name', 'description', 'skill', 'kit', 'starter', 'preview', 'imageSources', 'defaultLength', 'formats', 'status']


def load_styles(root=ROOT):
    base = os.path.join(root, 'video-styles')
    out = []
    for d in sorted(os.listdir(base)) if os.path.isdir(base) else []:
        f = os.path.join(base, d, 'style.json')
        if os.path.isfile(f):
            out.append(json.load(open(f, encoding='utf-8')))
    return out


def get_style(style_id, root=ROOT):
    styles = load_styles(root)
    for s in styles:
        if s.get('id') == style_id:
            return s
    raise KeyError(f'unknown style "{style_id}"; known: {", ".join(s.get("id", "?") for s in styles)}')


def validate(style, root=ROOT):
    msgs = [f'missing key: {k}' for k in REQUIRED if k not in style]
    if 'preview' in style and 'id' in style and not os.path.isfile(os.path.join(root, 'video-styles', style['id'], style['preview'])):
        msgs.append(f'warning: preview not found ({style["preview"]})')
    return msgs


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'list'
    if cmd == 'list':
        for s in load_styles():
            print(f'{s["id"]:<14} {s["name"]:<14} {",".join(s.get("imageSources", [])) or "-"}')
    elif cmd == 'get' and len(sys.argv) > 2:
        try:
            print(json.dumps(get_style(sys.argv[2]), indent=2))
        except KeyError as e:
            sys.exit(str(e))
    else:
        sys.exit(__doc__)
