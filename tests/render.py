"""Test helpers: render a Remotion still at 1/4 scale and sample pixels in 1080x1920 coordinates."""
import json
import os
import subprocess
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SCALE = 0.25


def still(entry, frame, out, props=None):
    out = Path(out)
    cmd = ['npx', 'remotion', 'still', entry, 'Reel', str(out), f'--frame={frame}', f'--scale={SCALE}', '--log=error']
    if props is not None:
        cmd.append('--props=' + json.dumps(props))
    r = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True)
    if r.returncode or not out.exists():
        raise RuntimeError(f'render failed: {r.stdout[-2000:]} {r.stderr[-2000:]}')
    return out


def pixel(path, x, y):
    im = Image.open(path).convert('RGB')
    return im.getpixel((int(x * SCALE), int(y * SCALE)))


def near(rgb, target, tol):
    return all(abs(a - b) <= tol for a, b in zip(rgb, target))


def node_eval(code):
    """Run an ES-module snippet from the repo root and return stdout."""
    r = subprocess.run(['node', '--input-type=module', '-e', code], cwd=ROOT, capture_output=True, text=True)
    if r.returncode:
        raise RuntimeError(r.stderr)
    return r.stdout.strip()
