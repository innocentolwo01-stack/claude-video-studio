"""Turn a mascot image into the 1280×1280 transparent head the rig expects.

Usage: python -I scripts/prepare_mascot.py <image> [out.png] [--fill 0.75] [--tol 38]
Default out: public/styles/my-style/head.png

- Keeps the image's own transparency when it has one.
- Otherwise removes a plain background: pixels close to the corner color AND connected to the border
  become transparent, so a white face inside the outline is kept.
- Crops to the mascot, scales it so its height is --fill of the canvas, and centers it like the rig expects.
Prints the result size and bounding box. Check it with projects/face-check afterwards.
"""
import argparse
import json
import os
import subprocess
import numpy as np
from scipy import ndimage

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ap = argparse.ArgumentParser()
ap.add_argument('src')
ap.add_argument('out', nargs='?', default=os.path.join(ROOT, 'public', 'styles', 'my-style', 'head.png'))
ap.add_argument('--fill', type=float, default=0.75, help='mascot height as a fraction of the 1280 px canvas')
ap.add_argument('--tol', type=float, default=38, help='background color tolerance (0-255)')
a = ap.parse_args()

info = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height',
                                  '-of', 'json', a.src], capture_output=True, text=True, check=True).stdout)['streams'][0]
w, h = info['width'], info['height']
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', a.src, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-'], capture_output=True, check=True).stdout
img = np.frombuffer(raw, np.uint8).reshape(h, w, 4).copy()

alpha = img[..., 3]
if (alpha < 250).mean() < 0.01:  # no real transparency: key out the background
    corners = np.array([img[0, 0, :3], img[0, -1, :3], img[-1, 0, :3], img[-1, -1, :3]], float)
    bg = np.median(corners, axis=0)
    near = np.linalg.norm(img[..., :3].astype(float) - bg, axis=2) < a.tol
    lab, n = ndimage.label(near)
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    mask = np.isin(lab, list(edge))
    mask = ndimage.binary_dilation(mask, iterations=1) & near  # clean the rim
    img[mask, 3] = 0
    print(f'background {bg.astype(int).tolist()} removed')

ys, xs = np.where(img[..., 3] > 16)
if not len(ys):
    raise SystemExit('nothing left after background removal; try a lower --tol or a PNG with transparency')
y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
crop = img[y0:y1, x0:x1]
ch, cw = crop.shape[:2]
k = min(1280 * a.fill / ch, 1180 / cw)
nw, nh = max(1, round(cw * k)), max(1, round(ch * k))
scaled = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', f'{cw}x{ch}', '-i', '-',
                         '-vf', f'scale={nw}:{nh}:flags=lanczos', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-'],
                        input=crop.tobytes(), capture_output=True, check=True).stdout
canvas = np.zeros((1280, 1280, 4), np.uint8)
ox, oy = (1280 - nw) // 2, 665 - nh // 2 + round(nh * 0.03)  # same center as the rig's default head
oy = max(0, min(1280 - nh, oy))
canvas[oy:oy + nh, ox:ox + nw] = np.frombuffer(scaled, np.uint8).reshape(nh, nw, 4)
os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', '1280x1280', '-i', '-', a.out],
               input=canvas.tobytes(), check=True)
print(f'-> {a.out}: 1280x1280, mascot box x {ox}-{ox + nw}, y {oy}-{oy + nh}')
