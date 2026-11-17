"""Synthesize the SFX library and a quiet music bed for the Reels kit.

Everything is generated from code (no downloaded samples), 48 kHz WAV.
Output: public/sfx/*.wav, public/sounds/alt/music/synth-bed-01.mp3
Usage: python -I scripts/make_sfx.py
"""
import os
import subprocess
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile

SR = 48000
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public')
rng = np.random.default_rng(7)


# ---------- helpers ----------
def t_axis(dur):
    return np.arange(int(dur * SR)) / SR


def env(dur, attack=0.002, decay=0.05, curve=1.0):
    t = t_axis(dur)
    a = np.clip(t / max(attack, 1e-5), 0, 1)
    d = np.exp(-np.maximum(t - attack, 0) / decay) ** curve
    return a * d


def bp(x, lo, hi, order=2):
    return sosfilt(butter(order, [lo, hi], btype='band', fs=SR, output='sos'), x)


def lp(x, f, order=2):
    return sosfilt(butter(order, f, btype='low', fs=SR, output='sos'), x)


def hp(x, f, order=2):
    return sosfilt(butter(order, f, btype='high', fs=SR, output='sos'), x)


def noise(dur):
    return rng.standard_normal(int(dur * SR))


def sine_sweep(f0, f1, dur, curve='exp'):
    t = t_axis(dur)
    f = f0 * (f1 / f0) ** (t / dur) if curve == 'exp' else f0 + (f1 - f0) * t / dur
    return np.sin(2 * np.pi * np.cumsum(f) / SR)


def sweep_lp(x, f0, f1):
    """One-pole low-pass whose cutoff moves exponentially from f0 to f1."""
    n = len(x)
    f = f0 * (f1 / f0) ** (np.arange(n) / n)
    a = np.exp(-2 * np.pi * f / SR)
    y = np.empty(n)
    s = 0.0
    for i in range(n):
        s = (1 - a[i]) * x[i] + a[i] * s
        y[i] = s
    return y


def room(x, length=0.9, wet=0.18, bright=6000):
    ir = noise(length) * np.exp(-t_axis(length) / (length / 5))
    ir = lp(ir, bright)
    ir /= np.sqrt(np.sum(ir ** 2))
    w = fftconvolve(x, ir)[: len(x) + int(length * SR)]
    out = np.zeros_like(w)
    out[: len(x)] = x
    return out * (1 - wet) + w * wet


def pad_to(x, dur):
    n = int(dur * SR)
    return np.pad(x, (0, max(0, n - len(x))))[:n]


def norm(x, peak_db):
    p = np.max(np.abs(x)) or 1
    return x / p * 10 ** (peak_db / 20)


def fade_tail(x, ms=8):
    n = int(ms / 1000 * SR)
    x = x.copy()
    x[-n:] *= np.linspace(1, 0, n)
    return x


def pan(x, start=-0.4, end=0.4):
    p = np.linspace(start, end, len(x))
    l, r = np.cos((p + 1) * np.pi / 4), np.sin((p + 1) * np.pi / 4)
    return np.stack([x * l, x * r], axis=1) * np.sqrt(2)


def save(name, x, peak_db, sweep=None):
    """Peak-normalize and write; `sweep=(start, end)` writes a stereo pan sweep."""
    os.makedirs(os.path.join(ROOT, 'sfx'), exist_ok=True)
    x = fade_tail(norm(x, peak_db))
    data = x if sweep is None else pan(x, *sweep)
    wavfile.write(os.path.join(ROOT, 'sfx', name + '.wav'), SR, (np.clip(data, -1, 1) * 32767).astype(np.int16))


# ---------- SFX ----------
def tick(freq=3200, d=0.03):
    x = bp(noise(d), 3500, 9000) * env(d, 0.0005, 0.004) + 0.6 * np.sin(2 * np.pi * freq * t_axis(d)) * env(d, 0.0005, 0.006)
    return x


def click():
    def hit(gain):
        d = 0.04
        return gain * (bp(noise(d), 1500, 7000) * env(d, 0.0004, 0.006) + 0.8 * np.sin(2 * np.pi * 190 * t_axis(d)) * env(d, 0.001, 0.012))
    x = pad_to(hit(1.0), 0.12)
    x[int(0.052 * SR): int(0.052 * SR) + int(0.04 * SR)] += hit(0.55)
    return x


def pop(f=820):
    d = 0.16
    body = sine_sweep(f * 1.35, f, d) * env(d, 0.002, 0.045)
    return body + 0.25 * bp(noise(d), 2000, 6000) * env(d, 0.0005, 0.004) + 0.15 * np.sin(2 * np.pi * 2 * f * t_axis(d)) * env(d, 0.002, 0.02)


def key(seed):
    r = np.random.default_rng(seed)
    d = 0.05
    n = r.standard_normal(int(d * SR))
    lo = 1800 + 600 * seed
    return bp(n, lo, 8500) * env(d, 0.0004, 0.007) + 0.5 * np.sin(2 * np.pi * (380 + 40 * seed) * t_axis(d)) * env(d, 0.0008, 0.01)


def whoosh(d=0.36, f0=500, f1=5000, peak=0.6):
    t = t_axis(d)
    shape = np.sin(np.pi * np.clip(t / d, 0, 1) ** 0.8) ** 2
    x = sweep_lp(noise(d), f0, f1) * shape
    x = hp(x, 180)
    return x


def sphere():
    d = 0.95
    t = t_axis(d)
    swell = sweep_lp(noise(d), 150, 1200) * np.clip(t / 0.28, 0, 1) ** 2 * np.exp(-np.maximum(t - 0.3, 0) / 0.12)
    boom = sine_sweep(120, 42, 0.6) * env(0.6, 0.004, 0.18)
    boom = pad_to(np.concatenate([np.zeros(int(0.27 * SR)), boom]), d)
    sub_click = pad_to(np.concatenate([np.zeros(int(0.27 * SR)), lp(noise(0.03), 900) * env(0.03, 0.0005, 0.006)]), d)
    return room(0.7 * swell + 1.0 * boom + 0.35 * sub_click, 0.8, 0.15, 2500)[: int(d * SR)]


def bell(f, d=1.2, decay=0.35):
    t = t_axis(d)
    x = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * f * 2.0 * t) * np.exp(-t / (decay / 3)) + 0.12 * np.sin(2 * np.pi * f * 3.01 * t) * np.exp(-t / (decay / 5))
    return x * env(d, 0.003, decay)


def bloom():
    d = 1.4
    t = t_axis(d)
    air = hp(sweep_lp(noise(d), 1500, 14000), 1200) * np.clip(t / 0.3, 0, 1) ** 2.2 * np.exp(-np.maximum(t - 0.3, 0) / 0.08)
    chord = sum(pad_to(np.concatenate([np.zeros(int(0.28 * SR)), bell(f, 1.1, 0.5)]), d) for f in (1318.5, 1975.5, 2637.0))
    return room(0.8 * air + 0.22 * chord, 1.2, 0.3, 9000)[: int(d * SR)]


def chime(notes, gap=0.085, d=0.9, decay=0.3):
    x = np.zeros(int(d * SR))
    for i, f in enumerate(notes):
        s = int(i * gap * SR)
        b = bell(f, d, decay)
        x[s:] += b[: len(x) - s]
    return room(x, 0.9, 0.22)[: int(d * SR)]


def toggle():
    d = 0.14
    x = pad_to(click()[: int(0.05 * SR)], d) * 0.7
    x += pad_to(sine_sweep(620, 940, 0.09) * env(0.09, 0.003, 0.03), d) * 0.6
    return x


def alert():
    d = 0.22
    t = t_axis(d)
    f = 330 * (250 / 330) ** (t / d)
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = (np.sin(ph) + 0.3 * np.sin(3 * ph) + 0.15 * np.sin(5 * ph)) * env(d, 0.002, 0.06)
    return lp(x, 3500) + 0.4 * pad_to(tick(2600), d)


def marker():
    d = 0.5
    t = t_axis(d)
    x = bp(noise(d), 1800, 6500) * (0.6 + 0.4 * np.sin(2 * np.pi * 38 * t)) * np.sin(np.pi * t / d) ** 0.6
    return x


def send():
    return pad_to(whoosh(0.2, 900, 9000), 0.24) + 0.5 * pad_to(pop(1250), 0.24)


def strike():
    d = 0.28
    t = t_axis(d)
    return bp(noise(d), 2500, 8000) * (0.5 + 0.5 * np.sin(2 * np.pi * 26 * t)) * np.sin(np.pi * t / d)


def build_sfx():
    save('tick_a', tick(3200), -14)
    save('tick_b', tick(3800), -15)
    save('click', click(), -10)
    for i, f in enumerate((780, 930, 1100, 1310), 1):
        save(f'pop_{i}', pop(f), -12)
    for i in range(1, 4):
        save(f'key_{i}', key(i), -17)
    save('whoosh', whoosh(0.36), -15, sweep=(-0.35, 0.35))
    save('whoosh_soft', whoosh(0.24, 700, 4000), -21)
    save('sphere', sphere(), -9)
    save('bloom', bloom(), -12)
    save('success', chime([1046.5, 1568.0]), -14)
    save('notify', chime([1318.5, 1760.0], 0.11, 1.0, 0.4), -12)
    save('toggle', toggle(), -12)
    save('alert', alert(), -12)
    save('marker', marker(), -20)
    save('send', send(), -13)
    save('strike', strike(), -21)


# ---------- music bed ----------
def midi(n):
    return 440 * 2 ** ((n - 69) / 12)


def build_music(dur=60.0, bpm=96):
    beat = 60 / bpm
    bar = 4 * beat
    n = int(dur * SR)
    L = np.zeros(n)
    R = np.zeros(n)
    t = np.arange(n) / SR
    # Cmaj9 · Am9 · Fmaj7 · G6sus — two bars each
    chords = [[48, 52, 55, 59, 62], [45, 48, 52, 55, 59], [41, 45, 48, 52, 57], [43, 48, 50, 52, 57]]
    arp_pat = [0, 2, 4, 3, 1, 3, 4, 2]
    seg = 2 * bar
    k = 0
    while k * seg < dur:
        ch = chords[k % 4]
        s0 = k * seg
        s, e = int(s0 * SR), min(n, int((s0 + seg + 1.0) * SR))
        tt = t[s:e] - s0
        a = np.clip(tt / 1.1, 0, 1) * np.clip((seg + 1.0 - tt) / 1.2, 0, 1)
        for j, m in enumerate(ch):
            f = midi(m)
            for det, side in ((-0.06, L), (0.06, R)):
                ff = f * 2 ** (det / 12)
                v = (np.sin(2 * np.pi * ff * tt) + 0.18 * np.sin(2 * np.pi * 2 * ff * tt)) * a * (0.1 if j else 0.08)
                side[s:e] += v
        # soft sub on the root
        sub = np.sin(2 * np.pi * midi(ch[0] - 12) * tt) * a * 0.06
        L[s:e] += sub
        R[s:e] += sub
        # pluck arpeggio, 8th notes, an octave up
        for i in range(16):
            ps = s0 + i * beat / 2
            if ps >= dur:
                break
            f = midi(ch[arp_pat[i % 8]] + 12)
            pd = 0.6
            pt = t_axis(pd)
            pl = (np.sin(2 * np.pi * f * pt) + 0.2 * np.sin(2 * np.pi * 3 * f * pt) * np.exp(-pt / 0.05)) * env(pd, 0.002, 0.16)
            pl *= 0.16 if i % 2 else 0.2
            a0 = int(ps * SR)
            b0 = min(n, a0 + len(pl))
            pan_l = 0.5 + 0.3 * np.sin(i)
            L[a0:b0] += pl[: b0 - a0] * pan_l
            R[a0:b0] += pl[: b0 - a0] * (1 - pan_l)
        k += 1
    # dotted-8th echo on the whole bed, then hall
    dly = int(0.75 * beat * SR)
    for ch_ in (L, R):
        ch_[dly:] += 0.25 * ch_[:-dly]
    # keep the low end out of the voice's way
    L = room(hp(lp(L, 5000), 110), 2.4, 0.35, 5000)[:n]
    R = room(hp(lp(R, 5000), 110), 2.4, 0.35, 5000)[:n]
    fade = np.clip(t / 1.5, 0, 1) * np.clip((dur - t) / 2.0, 0, 1)
    st = np.stack([L * fade, R * fade], axis=1)
    st = st / np.max(np.abs(st)) * 10 ** (-3 / 20)
    os.makedirs(os.path.join(ROOT, 'sounds', 'alt', 'music'), exist_ok=True)
    wavfile.write(os.path.join(ROOT, 'sounds', 'alt', 'music', 'synth-bed-01.wav'), SR, (st * 32767).astype(np.int16))
    wav = os.path.join(ROOT, 'sounds', 'alt', 'music', 'synth-bed-01.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-b:a', '192k', wav[:-4] + '.mp3'], check=True)
    os.remove(wav)


if __name__ == '__main__':
    build_sfx()
    build_music()
    print('ok')
