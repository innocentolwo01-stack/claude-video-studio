"""Phrase-by-phrase directed VO from a plan [[text, pause_after], ...] in the cloned voice, calm "gravitas" settings.
Each phrase: up to 10 seeds; accepted only if whisper matches the words, nothing extra, natural length.
usage: .venv-tts/bin/python -I scripts/ads_series/plan_vo.py plan.json out.wav workdir --energy 0.7 --pace 0.3 [--seeds 7,101,19,51]"""
import os, sys, re, json, subprocess, difflib
import numpy as np, torch, torchaudio as ta, librosa
os.environ.setdefault('HF_HUB_DISABLE_XET', '1')
from chatterbox.tts import ChatterboxTTS

plan_p, out_wav, work = sys.argv[1:4]
E = float(sys.argv[sys.argv.index('--energy') + 1]) if '--energy' in sys.argv else 0.65
C = float(sys.argv[sys.argv.index('--pace') + 1]) if '--pace' in sys.argv else 0.45
REF = sys.argv[sys.argv.index('--ref') + 1] if '--ref' in sys.argv else 'voices/black-british.wav'   # voice reference clip
os.makedirs(work, exist_ok=True)
plan = json.load(open(plan_p))
# Same voice, same personality; the delivery follows what is being said (creator, 10 Dec 2026). A plan line may carry a mood as its
# third item, e.g. ["And here's my favourite part.", 0.4, "excited"]: it nudges the energy around the main voice's 0.65.
MOODS = {'calm': -0.12, 'deadpan': -0.15, 'tense': -0.05, 'curious': 0.0, 'warm': 0.05, 'proud': 0.08, 'cheeky': 0.1,
         'excited': 0.15, 'punchy': 0.15}
def mood_of(item):
    m = item[2] if len(item) > 2 and isinstance(item[2], str) and not item[2].startswith('reuse:') else None
    return m if m in MOODS else None
NUM = {'2001': 'two thousand and one', '18': 'eighteen', '2019': 'twenty nineteen', '18': 'eighteen', '1': 'one', '2': 'two'}
# spoken forms of numbers whisper prints as digits: put {"1985": "nineteen eighty five"} in numbers.json next to plan.json
_np = os.path.join(os.path.dirname(os.path.abspath(plan_p)), 'numbers.json')
if os.path.exists(_np): NUM.update(json.load(open(_np)))
# spoken forms for the TTS, e.g. {"Jet2": "Jet two", "Chania": "Hania"}: put them in say.json next to plan.json
_sp = os.path.join(os.path.dirname(os.path.abspath(plan_p)), 'say.json')
SAY = json.load(open(_sp)) if os.path.exists(_sp) else {}
def norm(s):
    s = s.lower().replace('k l m', 'klm')
    s = re.sub(r'(?<=[a-z])2\b', ' two', s)
    for k, v in NUM.items(): s = re.sub(r'\b' + k + r'\b', v, s)
    s = s.replace('acra', 'accra').replace('akra', 'accra').replace('ntebe', 'entebbe')
    return re.sub(r'[^a-z]', '', s)
def heard(p):
    p16 = p[:-4] + '.16k.wav'
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', p, '-ar', '16000', '-ac', '1', p16], check=True)
    r = subprocess.run(['./whisper/whisper-cli', '-m', 'whisper/models/ggml-small.bin', '-f', p16, '-nt', '-np'], capture_output=True, text=True)
    return ' '.join(r.stdout.split())

torch.set_num_threads(os.cpu_count() or 4)
model = ChatterboxTTS.from_pretrained(device='cpu')
sr = model.sr
log, clips = [], []
for i, item in enumerate(plan):
    text, pause = item[0], item[1]
    if len(plan[i]) > 2 and str(plan[i][2]).startswith("reuse:"):
        src = plan[i][2][6:]; y, _sr = librosa.load(src, sr=sr); yt, _ = librosa.effects.trim(y, top_db=40)
        import shutil; shutil.copy(src, f"{work}/p{i:02d}_reuse.wav")
        pad = np.zeros(int(0.06 * sr), np.float32); clips += [pad, yt.astype(np.float32), pad, np.zeros(int(pause * sr), np.float32)]
        log.append({"i": i, "text": text, "heard": "(reused take)", "score": 1.0, "seed": "reuse", "dur": round(len(yt) / sr, 2), "pause": pause}); print("REUSE", i, flush=True); continue
    say = text.replace('KLM', 'K L M')
    for k_, v_ in SAY.items(): say = say.replace(k_, v_)
    words = len(text.split())
    lo, hi = 0.25 * words, 0.6 * words + 0.9
    best = None
    SEEDS = [int(x) for x in sys.argv[sys.argv.index("--seeds") + 1].split(",")] if "--seeds" in sys.argv else (51, 7, 19)
    for seed in SEEDS:
        torch.manual_seed(seed)
        m_ = mood_of(item); E_i = min(1.0, max(0.25, E + MOODS.get(m_, 0.0)))
        wav = model.generate(say, audio_prompt_path=REF, exaggeration=E_i, cfg_weight=C)
        p = f'{work}/p{i:02d}_{seed}.wav'; ta.save(p, wav, sr)
        y = wav.squeeze().numpy(); yt, _ = librosa.effects.trim(y, top_db=40); dur = len(yt) / sr
        h = heard(p)
        a, b = norm(say), norm(h)
        score = difflib.SequenceMatcher(a=a, b=b).ratio()
        extra = len(b) > len(a) * 1.06 + 2
        ok = score >= 0.96 and not extra and lo <= dur <= hi
        rank = score - (0.3 if extra else 0) - (0.04 if not (lo <= dur <= hi) else 0) + min(dur / max(1, words), 0.6) * 0.02
        print(json.dumps({'i': i, 'seed': seed, 'ok': ok, 'score': round(score, 3), 'dur': round(dur, 2), 'heard': h}), flush=True)
        good = score >= 0.96 and not extra
        rank = (1.0 + dur / 100) if good else rank
        if best is None or rank > best[0]: best = (rank, yt, seed, h, score, dur)
        if ok: break
    rank, yt, seed, h, score, dur = best
    pad = np.zeros(int(0.06 * sr), np.float32)
    clips += [pad, yt.astype(np.float32), pad, np.zeros(int(pause * sr), np.float32)]
    log.append({'i': i, 'text': text, 'heard': h, 'score': round(score, 3), 'seed': seed, 'dur': round(dur, 2), 'pause': pause})
    print('CHOSEN', json.dumps(log[-1]), flush=True)
y = np.concatenate(clips)
y = y / max(1e-6, np.abs(y).max()) * 0.89
ta.save(out_wav, torch.from_numpy(y).unsqueeze(0), sr)
json.dump(log, open(f'{work}/log.json', 'w'), indent=1)
print('->', out_wav, round(len(y) / sr, 1), 's')
