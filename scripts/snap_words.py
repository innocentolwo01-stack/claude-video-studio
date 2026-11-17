"""Snap whisper word starts to measured speech onsets (whisper tiny drifts up to ~±100 ms).

Usage: python -I snap_words.py <voice.wav> <words.json> <out.json> [--win 0.12]
A word moves to the nearest onset within ±win if one exists; order is kept monotonic.
Prints each change so it can be reviewed.
"""
import argparse
import json
import subprocess
import numpy as np
from scipy.signal import butter, sosfilt, find_peaks

ap = argparse.ArgumentParser()
ap.add_argument('voice')
ap.add_argument('words')
ap.add_argument('out')
ap.add_argument('--win', type=float, default=0.12)
a = ap.parse_args()

SR = 48000
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', a.voice, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
x = np.frombuffer(raw, np.int16) / 32768.0
x = sosfilt(butter(4, [300, 3000], btype='band', fs=SR, output='sos'), x)
hop = SR // 200
e = np.sqrt(np.convolve(x ** 2, np.ones(hop) / hop, mode='same'))[::hop]
db = 20 * np.log10(e + 1e-9)
flux = np.maximum(np.diff(db, prepend=db[0]), 0)
pk, _ = find_peaks(flux, height=7, distance=10)
onsets = pk * hop / SR

words = json.load(open(a.words, encoding='utf-8'))
prev = -1.0
for w in words:
    d = onsets - w['t']
    near = d[np.argmin(np.abs(d))] if len(d) else 9
    nt = w['t'] + near if abs(near) <= a.win else w['t']
    nt = max(nt, prev + 0.04)
    if abs(nt - w['t']) > 0.005:
        print(f"{w['w']:>14} {w['t']:.2f} -> {nt:.2f}")
    w['t'] = round(float(nt), 3)
    prev = w['t']
json.dump(words, open(a.out, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
