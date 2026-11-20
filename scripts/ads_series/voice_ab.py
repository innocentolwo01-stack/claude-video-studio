"""A/B voice settings on one passage, plus prosody numbers vs the creator's real recording.
usage: .venv-tts/bin/python -I scripts/ads_series/voice_ab.py <outdir> "passage text" [--say say.json]
Writes <outdir>/<variant>.wav and prints, per variant: pitch movement (F0 std in semitones), pitch range, words/sec.
Higher pitch movement and a pace close to the real recording read as casual and confident; flat F0 reads as robotic."""
import os, sys, json
import numpy as np, librosa, torch, torchaudio as ta
os.environ.setdefault('HF_HUB_DISABLE_XET', '1')
from chatterbox.tts import ChatterboxTTS
out, text = sys.argv[1], sys.argv[2]
say_map = json.load(open(sys.argv[sys.argv.index('--say') + 1])) if '--say' in sys.argv else {}
os.makedirs(out, exist_ok=True)
say = text
for k, v in say_map.items(): say = say.replace(k, v)
VARIANTS = [  # name, exaggeration, cfg_weight, temperature
    ('B_relaxed', 0.5, 0.5, 0.8),
    ('C_confident', 0.6, 0.45, 0.9),
    ('D_punchy', 0.8, 0.5, 0.85),
]
def prosody(path, words):
    y, sr = librosa.load(path, sr=16000); y, _ = librosa.effects.trim(y, top_db=40)
    f0, vf, _ = librosa.pyin(y, fmin=65, fmax=300, sr=sr, frame_length=1024)
    f0 = f0[vf & ~np.isnan(f0)]
    st = 12 * np.log2(f0 / np.median(f0))
    return {'f0_std_st': round(float(np.std(st)), 2), 'f0_range_st': round(float(np.percentile(st, 95) - np.percentile(st, 5)), 1),
            'wps': round(words / (len(y) / sr), 2) if words else None, 'dur': round(len(y) / sr, 2)}
torch.set_num_threads(os.cpu_count() or 4)
model = ChatterboxTTS.from_pretrained(device='cpu')
words = len(text.split())
for name, ex, cfg, temp in VARIANTS:
    torch.manual_seed(7)
    wav = model.generate(say, audio_prompt_path='voices/me.wav', exaggeration=ex, cfg_weight=cfg, temperature=temp)
    p = f'{out}/{name}.wav'; ta.save(p, wav, model.sr)
    print(json.dumps({'variant': name, 'exaggeration': ex, 'cfg': cfg, 'temperature': temp, **prosody(p, words)}), flush=True)
print(json.dumps({'variant': 'REAL me.wav (reference)', **prosody('voices/me.wav', 0)}), flush=True)
