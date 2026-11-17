"""Per-frame voice envelope for lip sync.

Usage: python -I envelope.py <voice.wav> <out.json> [fps=30]
Writes a list of 0..1 values (RMS per frame, normalized to the 95th percentile, lightly smoothed).
"""
import json
import subprocess
import sys
import numpy as np

src, out = sys.argv[1], sys.argv[2]
fps = int(sys.argv[3]) if len(sys.argv) > 3 else 30
SR = 48000
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
x = np.frombuffer(raw, np.float32).astype(np.float64)
hop = SR // fps
n = int(np.ceil(len(x) / hop))
x = np.pad(x, (0, n * hop - len(x)))
rms = np.sqrt(np.mean(x.reshape(n, hop) ** 2, axis=1))
env = np.clip(rms / (np.percentile(rms, 95) + 1e-9), 0, 1)
env = np.convolve(env, [0.25, 0.5, 0.25], mode='same')
json.dump([round(float(v), 3) for v in env], open(out, 'w'))
print(f'{n} frames, mean {env.mean():.2f}')
