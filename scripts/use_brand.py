"""Switch the active brand profile (accent, handle, mascot, music…).

Usage:
  python -I scripts/use_brand.py            # list brands, show the active one
  python -I scripts/use_brand.py <brand>    # make styles/brands/<brand>.js active
  python -I scripts/use_brand.py <brand> --new [--accent '#hex'] [--handle @x]
                                            # create a brand from styles/my-style.js, then activate it

brand.js re-exports the active profile, so every kit component picks it up.
"""
import argparse
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BRANDS = os.path.join(ROOT, 'styles', 'brands')
BRAND_JS = os.path.join(ROOT, 'brand.js')

ap = argparse.ArgumentParser()
ap.add_argument('brand', nargs='?')
ap.add_argument('--new', action='store_true')
ap.add_argument('--accent')
ap.add_argument('--handle')
a = ap.parse_args()

os.makedirs(BRANDS, exist_ok=True)
active = re.search(r"from '\./styles/(?:brands/)?([\w-]+)\.js'", open(BRAND_JS, encoding='utf-8').read())
active = active.group(1) if active else '?'
if not a.brand:
    names = sorted(f[:-3] for f in os.listdir(BRANDS) if f.endswith('.js'))
    print('brands:', ', '.join(names) or '(none yet)')
    print('active:', active)
    sys.exit()

if not re.fullmatch(r'[a-z0-9][a-z0-9-]*', a.brand):
    sys.exit('brand name: lowercase letters, digits and dashes, e.g. acme-coffee')
path = os.path.join(BRANDS, f'{a.brand}.js')
if a.new:
    if os.path.exists(path):
        sys.exit(f'{path} already exists')
    src = open(os.path.join(ROOT, 'styles', 'my-style.js'), encoding='utf-8').read()
    # new brands inherit the house mascot and music from my-style.js; per-brand files go in
    # public/styles/brands/<brand>/ (then point character/music there)
    src = f'// Brand profile: {a.brand}\n' + src
    os.makedirs(os.path.join(ROOT, 'public', 'styles', 'brands', a.brand), exist_ok=True)
    open(path, 'w', encoding='utf-8', newline='\n').write(src)
if not os.path.exists(path):
    sys.exit(f'no brand "{a.brand}". Create it with --new')

src = open(path, encoding='utf-8').read()
if a.accent:
    if not re.fullmatch(r'#[0-9A-Fa-f]{6}', a.accent):
        sys.exit('accent must be a hex color like #FF5A1F')
    src = re.sub(r"accent: '#[0-9A-Fa-f]{6}'", f"accent: '{a.accent}'", src)
if a.handle:
    src = re.sub(r"handle: '[^']*'", f"handle: '{a.handle}'", src)
open(path, 'w', encoding='utf-8', newline='\n').write(src)

open(BRAND_JS, 'w', encoding='utf-8', newline='\n').write(
    "// The active brand. Switch with: python -I scripts/use_brand.py <brand>\n"
    f"export {{BRAND}} from './styles/brands/{a.brand}.js';\n")
print(f'active brand: {a.brand} ({path})')
