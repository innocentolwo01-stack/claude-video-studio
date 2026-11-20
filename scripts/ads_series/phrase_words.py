"""Exact word timings for a plan-built VO: phrase bounds come from the assembly itself (pad + trimmed clip + pad + pause),
and words inside each phrase come from whisper run on that phrase alone, aligned to the script words.
usage: .venv-tts/bin/python -I scripts/ads_series/phrase_words.py plan.json workdir(log.json + clips) project_name"""
import json, sys, os, re, subprocess, difflib, tempfile
import numpy as np, librosa, soundfile as sf

plan_p, work, name = sys.argv[1:4]
plan = json.load(open(plan_p)); log = json.load(open(f'{work}/log.json'))
n = lambda s: re.sub(r'[^a-z0-9]', '', s.lower().replace('non-stop', 'nonstop'))
t = 0.0; out = []; tmp = tempfile.mkdtemp()
for item, L in zip(plan, log):
    text, pause = item[0], item[1]
    y, sr = librosa.load(f"{work}/p{L['i']:02d}_{L['seed']}.wav", sr=None)
    yt, _ = librosa.effects.trim(y, top_db=40)
    p0 = t + 0.06; p1 = p0 + len(yt) / sr
    t = p1 + 0.06 + pause
    PAD = 0.3
    y16 = librosa.resample(np.concatenate([np.zeros(int(PAD * sr)), yt, np.zeros(int(PAD * sr))]), orig_sr=sr, target_sr=16000)
    f = f'{tmp}/c.wav'; sf.write(f, y16, 16000)
    subprocess.run(['./whisper/whisper-cli', '-m', 'whisper/models/ggml-small.bin', '-f', f, '-l', 'en', '-ml', '1', '-sow', '-oj', '-of', f'{tmp}/c', '-np'], capture_output=True)
    d = json.load(open(f'{tmp}/c.json'))
    hw = [(s['text'].strip(), s['offsets']['from'] / 1000 - PAD + p0, s['offsets']['to'] / 1000 - PAD + p0) for s in d['transcription'] if s['text'].strip()]
    sw = text.replace('K L M', 'KLM').split()
    sm = difflib.SequenceMatcher(a=[n(x) for x in sw], b=[n(x[0]) for x in hw], autojunk=False)
    times = [None] * len(sw)
    for op, a1, a2, b1, b2 in sm.get_opcodes():
        if op == 'equal':
            for k in range(a2 - a1): times[a1 + k] = (hw[b1 + k][1], hw[b1 + k][2])
        elif op == 'replace' and b2 > b1:
            s0, s1 = hw[b1][1], hw[b2 - 1][2]
            for k in range(a2 - a1): times[a1 + k] = (s0 + (s1 - s0) * k / (a2 - a1), s0 + (s1 - s0) * (k + 1) / (a2 - a1))
    # fill gaps by interpolation inside the phrase
    for k in range(len(sw)):
        if times[k] is None:
            prev = times[k - 1][1] if k and times[k - 1] else p0
            times[k] = (prev, prev + 0.2)
    last = p0
    for w, (a, b) in zip(sw, times):
        a = min(max(a, last, p0), p1 - 0.05); b = min(max(b, a + 0.05), p1)
        out.append({'w': w, 't': round(a, 3), 'end': round(b, 3)}); last = a + 0.01
    print(f'{p0:6.2f}-{p1:6.2f}', ' '.join(f"{x['w']}@{x['t']:.2f}" for x in out[-len(sw):]))
json.dump(out, open(f'projects/{name}/words.json', 'w'), indent=1)
print('words:', len(out), 'end', round(t, 2))
