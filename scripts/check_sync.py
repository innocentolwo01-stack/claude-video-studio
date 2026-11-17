"""Detect SFX onsets in a rendered video and compare them to expected cue times.

Usage: python -I check_sync.py <video.mp4> <t1,t2,...> [lo_hz hi_hz]
Default band 2.5–9 kHz, where the music bed is ~20 dB quieter than the SFX;
pass a lower band to check tonal pops (e.g. 700 1500).
"""
import subprocess
import sys
import numpy as np
from scipy.signal import butter, sosfilt, find_peaks

SR = 48000
video, expected = sys.argv[1], [float(x) for x in sys.argv[2].split(',')]
LO, HI = (float(sys.argv[3]), float(sys.argv[4])) if len(sys.argv) > 4 else (2500, 9000)
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', video, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
x = np.frombuffer(raw, np.int16).astype(np.float64) / 32768
x = sosfilt(butter(4, [LO, HI], btype='band', fs=SR, output='sos'), x)
hop = SR // 200  # 5 ms
e = np.sqrt(np.convolve(x ** 2, np.ones(hop) / hop, mode='same'))[::hop]
db = 20 * np.log10(e + 1e-9)
flux = np.maximum(np.diff(db, prepend=db[0]), 0)
peaks, _ = find_peaks(flux, height=9, distance=8)
onsets = peaks * hop / SR
worst = 0
for t in expected:
    d = onsets - t
    near = d[np.argmin(np.abs(d))] if len(d) else np.inf
    worst = max(worst, abs(near))
    print(f'cue {t:6.2f}s  nearest onset {t + near:6.3f}s  offset {near * 1000:+6.0f} ms')
print(f'worst offset: {worst * 1000:.0f} ms (1 frame = 33 ms)')
