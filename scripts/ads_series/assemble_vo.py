"""Assemble the VO from the chosen takes: trimmed take + 0.06 s pads + the plan's pause after each line.
Pauses *inside* a take longer than --cap are shortened to --cap (10 ms crossfades): a gentle dead-air cut.
The capped clips are written as workdir/p{i}_cap.wav and log.json points at them, so phrase_words.py stays exact.
usage: .venv-tts/bin/python -I scripts/ads_series/assemble_vo.py plan.json workdir out.wav [--cap 0.35] [i:seed ...]
workdir/log.json lists the chosen take per line ({"i", "seed"}; files workdir/p{i:02d}_{seed}.wav)."""
import sys, json
import numpy as np, librosa, soundfile as sf
args = [a for a in sys.argv[1:] if not a.startswith('--')]
CAP = float(sys.argv[sys.argv.index('--cap') + 1]) if '--cap' in sys.argv else None
if CAP is not None: args.remove(str(sys.argv[sys.argv.index('--cap') + 1]))
plan_p, work, out = args[:3]
plan = json.load(open(plan_p)); log = json.load(open(f'{work}/log.json'))
for a in args[3:]:
    i, s = a.split(':'); log[int(i)]['seed'] = int(s) if s.isdigit() else s
def cap(y, sr):
    iv = librosa.effects.split(y, top_db=38, frame_length=1024, hop_length=256)
    if len(iv) < 2: return y, 0.0
    out = [y[:iv[0][1]]]; xf = int(0.01 * sr); cut = 0.0; fo = np.linspace(1, 0, xf)
    for (a0, a1), (b0, b1) in zip(iv[:-1], iv[1:]):
        g = (b0 - a1) / sr
        if g > CAP:
            keep = int(CAP * sr / 2); s1 = y[a1:a1 + keep].copy(); s2 = y[b0 - keep:b0].copy()
            s1[-xf:] *= fo; s2[:xf] *= fo[::-1]; out += [s1, s2]; cut += g - CAP
        else:
            out.append(y[a1:b0])
        out.append(y[b0:b1])
    out.append(y[iv[-1][1]:])
    return np.concatenate(out).astype(np.float32), cut
parts, SR, saved = [], None, 0.0
for item, L in zip(plan, log):
    y, SR = librosa.load(f"{work}/p{L['i']:02d}_{L['seed']}.wav", sr=None)
    yt, _ = librosa.effects.trim(y, top_db=40)
    if CAP is not None and L['seed'] != 'cap':
        yt, c = cap(yt, SR); saved += c
        sf.write(f"{work}/p{L['i']:02d}_cap.wav", yt, SR); L['src_seed'] = L['seed']; L['seed'] = 'cap'
    L['dur'] = round(len(yt) / SR, 2)
    pad = np.zeros(int(0.06 * SR), np.float32)
    parts += [pad, yt.astype(np.float32), pad, np.zeros(int(item[1] * SR), np.float32)]
y = np.concatenate(parts); y = y / max(1e-6, np.abs(y).max()) * 0.89
sf.write(out, y, SR); json.dump(log, open(f'{work}/log.json', 'w'), indent=1)
print('->', out, round(len(y) / SR, 1), 's', f'(inner pauses cut {saved:.2f} s)' if CAP else '')
