"""Procedural East-African-style percussion bed (12/8): djembe bass/tone/slap, shaker, bell, low drum, soft pad.
Fully synthetic (no samples), so it is licence-free. Sections follow a cue sheet so the music can build, drop out
and hit on a word.
usage: python3 -I scripts/make_groove.py out.wav --len 100 --bpm 100 --sections sections.json
sections.json: [[start_s, "sparse"|"build"|"full"|"silence"|"hit"|"settle"], ...] (sorted by start)"""
import argparse, json, wave
import numpy as np

ap = argparse.ArgumentParser()
ap.add_argument('out'); ap.add_argument('--len', type=float, default=100); ap.add_argument('--bpm', type=float, default=100)
ap.add_argument('--sections'); ap.add_argument('--seed', type=int, default=3)
a = ap.parse_args()
SR = 48000
rng = np.random.default_rng(a.seed)
N = int(a.len * SR)
L = np.zeros(N); R = np.zeros(N)

def env(n, att=0.002, dec=0.2):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(att, 1e-4)) * np.exp(-t / dec)
    return e
def add(sig, t0, gain=1.0, pan=0.0):
    i = max(0, int(t0 * SR))
    if i >= N: return
    s = sig[: N - i] * gain
    L[i:i + len(s)] += s * (1 - max(0, pan)); R[i:i + len(s)] += s * (1 + min(0, pan))
def djembe(kind):
    n = int(0.5 * SR); t = np.arange(n) / SR
    if kind == 'bass':
        f = 85 * (1 + 0.6 * np.exp(-t * 40)); s = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.18)
    elif kind == 'tone':
        f = 330 * (1 + 0.08 * np.exp(-t * 30)); s = (np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.4 * np.sin(2 * np.pi * 2.3 * np.cumsum(f) / SR)) * env(n, 0.001, 0.09)
    else:  # slap
        noise = rng.normal(0, 1, n)
        s = (0.6 * np.sin(2 * np.pi * 520 * t) * env(n, 0.001, 0.04) + 0.7 * noise * env(n, 0.0005, 0.03))
    return s
def shaker():
    n = int(0.12 * SR); noise = rng.normal(0, 1, n)
    hp = noise - np.concatenate([[0], noise[:-1]]) * 0.95
    return hp * env(n, 0.01, 0.035)
def bell():
    n = int(0.6 * SR); t = np.arange(n) / SR
    s = sum(np.sin(2 * np.pi * f * t) * g for f, g in [(1180, 1), (2950, 0.5), (4600, 0.25)]) * env(n, 0.001, 0.12)
    return s
def low_drum():
    n = int(1.2 * SR); t = np.arange(n) / SR
    f = 55 * (1 + 1.2 * np.exp(-t * 18)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.003, 0.5)
def hit():
    n = int(2.5 * SR); t = np.arange(n) / SR
    f = 48 * (1 + 2.0 * np.exp(-t * 14)); boom = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.9)
    crash = rng.normal(0, 1, n); crash = (crash - np.concatenate([[0], crash[:-1]]) * 0.6) * env(n, 0.002, 0.6) * 0.35
    return boom + crash
SH, BE, DJ_B, DJ_T, DJ_S, LO = shaker(), bell(), djembe('bass'), djembe('tone'), djembe('slap'), low_drum()

secs = json.load(open(a.sections)) if a.sections else [[0, 'full']]
def section_at(t):
    cur = secs[0][1]
    for s0, name in secs:
        if t >= s0: cur = name
    return cur
beat = 60 / a.bpm            # dotted-quarter pulse
pulse = beat / 3             # 12/8 eighth
BELL = [1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 0, 1]   # standard 12/8 bell pattern
DJ = ['bass', None, 'tone', 'tone', None, 'slap', 'bass', None, 'tone', 'slap', 'tone', None]
t = 0.0; k = 0
while t < a.len:
    sec = section_at(t)
    step = k % 12
    hum = rng.normal(0, 0.004)
    if sec != 'silence':
        level = {'sparse': 0.45, 'build': 0.7, 'full': 1.0, 'settle': 0.6, 'hit': 1.0}.get(sec, 0.6)
        add(SH, t + hum, 0.18 * level * (1.0 if step % 3 == 0 else 0.55), pan=0.3)
        if sec in ('build', 'full', 'hit', 'settle') and BELL[step]: add(BE, t + hum, 0.10 * level, pan=-0.35)
        if sec in ('full', 'hit', 'settle', 'build') and DJ[step]:
            add({'bass': DJ_B, 'tone': DJ_T, 'slap': DJ_S}[DJ[step]], t + hum, (0.55 if DJ[step] == 'bass' else 0.32) * level, pan=0.1)
        if sec in ('full', 'hit') and step in (0, 6): add(LO, t, 0.5 * level)
        if sec == 'sparse' and step == 0: add(DJ_B, t, 0.3)
    t += pulse; k += 1
for s0, name in secs:
    if name == 'hit': add(hit(), s0, 0.9)
# soft pad (two detuned saws, low-passed) for warmth, follows the sections
tt = np.arange(N) / SR
pad = np.zeros(N)
for f in (110, 164.8, 220.0, 277.2):
    for d in (-0.6, 0.6):
        ph = (tt * (f + d)) % 1.0; pad += (2 * ph - 1) * 0.02
k1 = np.exp(-2 * np.pi * 900 / SR); y = 0.0; lp = np.empty(N)
for i in range(N):
    y = (1 - k1) * pad[i] + k1 * y; lp[i] = y
lvl = np.array([{'sparse': 0.6, 'build': 0.8, 'full': 1.0, 'settle': 0.9, 'hit': 1.0, 'silence': 0.05}.get(section_at(x), 0.6) for x in tt[::480]])
lvl = np.repeat(lvl, 480)[:N]
sm = np.convolve(lvl, np.ones(4800) / 4800, mode='same')
L += lp * sm; R += lp * sm
# master: soft clip + normalise
out = np.stack([L, R], 1)
out = np.tanh(out * 1.4) / np.tanh(1.4)
out = out / max(1e-6, np.abs(out).max()) * 0.9
w = wave.open(a.out, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((out * 32767).astype(np.int16).tobytes()); w.close()
print('->', a.out, a.len, 's')
