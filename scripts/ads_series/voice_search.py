"""Search voice settings for the take that sounds most like the creator: every (exaggeration, cfg, seed) on one passage,
scored by speaker similarity to the real recording (Chatterbox's own voice encoder, cosine) plus pace and pitch movement.
usage: .venv-tts/bin/python -I scripts/ads_series/voice_search.py <outdir> "passage" [--say say.json] [--ref a.wav,b.wav] [--target real1.wav,real2.wav]
       [--grid 0.5:0.3,0.55:0.2] [--seeds 7,51] [--extra take1.wav,take2.wav]
Prints one JSON row per take, best similarity first. --extra scores existing takes (e.g. the current video) for comparison."""
import os, sys, json, itertools
import numpy as np, librosa, torch, torchaudio as ta
os.environ.setdefault('HF_HUB_DISABLE_XET', '1')
from chatterbox.tts import ChatterboxTTS
out, text = sys.argv[1], sys.argv[2]
say_map = json.load(open(sys.argv[sys.argv.index('--say') + 1])) if '--say' in sys.argv else {}
def opt(k, d): return sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d
extra = [a for a in opt('--extra', '').split(',') if a]
REFS = opt('--ref', 'voices/me.wav').split(',')            # one or more reference clips to try (first 6 s = accent/rhythm prompt)
TARGET = opt('--target', REFS[0]).split(',')              # real recordings the takes are scored against (embeddings averaged)
GRID_ARG = opt('--grid', '0.4:0.35,0.55:0.2')              # exaggeration:cfg pairs
SEEDS = [int(x) for x in opt('--seeds', '7,19,51').split(',')]
os.makedirs(out, exist_ok=True)
say = text
for k, v in say_map.items(): say = say.replace(k, v)
torch.set_num_threads(os.cpu_count() or 4)
model = ChatterboxTTS.from_pretrained(device='cpu')
def emb(path):
    y, _ = librosa.load(path, sr=16000); y, _ = librosa.effects.trim(y, top_db=40)
    e = model.ve.embeds_from_wavs([y], sample_rate=16000, as_spk=True); return e / np.linalg.norm(e)
ref = sum(emb(p) for p in TARGET); ref = ref / np.linalg.norm(ref); words = len(text.split())
def score(path, **kw):
    y, sr = librosa.load(path, sr=16000); y, _ = librosa.effects.trim(y, top_db=40)
    f0, vf, _ = librosa.pyin(y, fmin=65, fmax=300, sr=sr, frame_length=1024); f0 = f0[vf & ~np.isnan(f0)]
    return {**kw, 'sim': round(float(np.dot(emb(path).ravel(), ref.ravel())), 4), 'wps': round(words / (len(y) / sr), 2),
            'f0_std_st': round(float(np.std(12 * np.log2(f0 / np.median(f0)))), 2), 'file': os.path.basename(path)}
rows = [score(p, variant='extra') for p in extra]
PAIRS = [tuple(float(v) for v in pr.split(':')) for pr in GRID_ARG.split(',')]
for refp, (ex, cfg), seed in itertools.product(REFS, PAIRS, SEEDS):
    torch.manual_seed(seed)
    wav = model.generate(say, audio_prompt_path=refp, exaggeration=ex, cfg_weight=cfg, temperature=0.8)
    tag = os.path.splitext(os.path.basename(refp))[0]
    p = f'{out}/{tag}_ex{ex}_cfg{cfg}_s{seed}.wav'; ta.save(p, wav, model.sr)
    rows.append(score(p, ref=tag, ex=ex, cfg=cfg, seed=seed)); print(json.dumps(rows[-1]), flush=True)
print('RANKED')
for r in sorted(rows, key=lambda r: -r['sim']): print(json.dumps(r))
