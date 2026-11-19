"""Render a project and master it to -14 LUFS / -1 dBTP.

Usage: python -I scripts/finish.py <project name> [--version 2] [--draft]
Writes Exports/<name>-v<NN>.mp4 (the next free version unless --version is given).
--draft renders at half resolution for a quick look (not mastered).
"""
import argparse
import os
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ap = argparse.ArgumentParser()
ap.add_argument('name')
ap.add_argument('--version', type=int)
ap.add_argument('--draft', action='store_true')
a = ap.parse_args()

entry = f'projects/{a.name}/index.jsx'
if not os.path.exists(os.path.join(ROOT, entry)):
    sys.exit(f'{entry} not found')
os.makedirs(os.path.join(ROOT, 'Exports'), exist_ok=True)
v = a.version or 1
while a.version is None and os.path.exists(os.path.join(ROOT, 'Exports', f'{a.name}-v{v:02d}.mp4')):
    v += 1
out = os.path.join('Exports', f'{a.name}-{"draft" if a.draft else f"v{v:02d}"}.mp4')
raw = os.path.join('Exports', f'.{a.name}-raw.mp4')
npx = shutil.which('npx') or 'npx'
cmd = [npx, 'remotion', 'render', entry, 'Reel', out if a.draft else raw, '--codec=h264', '--crf=18', '--pixel-format=yuv420p']
if a.draft:
    cmd.append('--scale=0.5')
subprocess.run(cmd, cwd=ROOT, check=True)
if not a.draft:
    subprocess.run([sys.executable, '-I', os.path.join(ROOT, 'scripts', 'master.py'), raw, out], cwd=ROOT, check=True)
    os.remove(os.path.join(ROOT, raw))
print(f'-> {out}')
