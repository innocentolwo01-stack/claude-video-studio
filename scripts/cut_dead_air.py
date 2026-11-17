"""Cut dead air from a narration without changing voice speed.

Every pause longer than --min is shortened to --keep seconds (split evenly around the cut);
leading/trailing silence is trimmed to --edge. Cuts get 8 ms fades so there are no clicks.
Writes <out>.wav (48 kHz mono) and <out>.json (edit list: kept source ranges and the time map).

Usage: python -I cut_dead_air.py <in> <out_base> [--db -38] [--min 0.12] [--keep 0.07] [--edge 0.05]
"""
import argparse
import json
import subprocess
import numpy as np
from scipy.io import wavfile

ap = argparse.ArgumentParser()
ap.add_argument('src')
ap.add_argument('out')
ap.add_argument('--db', type=float, default=-38)
ap.add_argument('--min', type=float, default=0.12)
ap.add_argument('--keep', type=float, default=0.07)
ap.add_argument('--edge', type=float, default=0.05)
a = ap.parse_args()

SR = 48000
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', a.src, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
x = np.frombuffer(raw, np.float32).astype(np.float64)

win = SR // 100  # 10 ms
n = len(x) // win
rms = np.sqrt(np.mean(x[: n * win].reshape(n, win) ** 2, axis=1) + 1e-12)
loud = 20 * np.log10(rms) > a.db

# silent runs in 10 ms blocks
runs, start = [], None
for i, v in enumerate(loud):
    if not v and start is None:
        start = i
    if v and start is not None:
        runs.append((start, i)); start = None
if start is not None:
    runs.append((start, n))

cut = []  # (from_s, to_s) source ranges to remove
for s, e in runs:
    s_t, e_t = s / 100, e / 100
    if s == 0:
        cut.append((0, max(0, e_t - a.edge)))
    elif e >= n:
        cut.append((s_t + a.edge, len(x) / SR))
    elif e_t - s_t >= a.min:
        mid_keep = a.keep / 2
        cut.append((s_t + mid_keep, e_t - mid_keep))

keep, t = [], 0.0
for c0, c1 in cut:
    if c0 > t:
        keep.append((t, c0))
    t = max(t, c1)
if t < len(x) / SR:
    keep.append((t, len(x) / SR))

fade = int(0.008 * SR)
parts, tmap, out_t = [], [], 0.0
for k0, k1 in keep:
    seg = x[int(k0 * SR): int(k1 * SR)].copy()
    if len(seg) > 2 * fade:
        seg[:fade] *= np.linspace(0, 1, fade)
        seg[-fade:] *= np.linspace(1, 0, fade)
    parts.append(seg)
    tmap.append({'src': [round(k0, 3), round(k1, 3)], 'out': [round(out_t, 3), round(out_t + len(seg) / SR, 3)]})
    out_t += len(seg) / SR

y = np.concatenate(parts)
wavfile.write(a.out + '.wav', SR, (np.clip(y, -1, 1) * 32767).astype(np.int16))
removed = len(x) / SR - out_t
json.dump({'source': a.src, 'settings': vars(a), 'source_s': round(len(x) / SR, 3), 'output_s': round(out_t, 3),
           'removed_s': round(removed, 3), 'cuts': len(cut), 'segments': tmap}, open(a.out + '.json', 'w'), indent=1)
print(f'source {len(x) / SR:.2f}s -> {out_t:.2f}s, removed {removed:.2f}s in {len(cut)} cuts')
