"""Generate takes for standalone lines (v4 settings) and print what whisper hears.
usage: .venv-tts/bin/python -I scripts/ads_series/gen_lines.py lines.json workdir 7,101,19
(lines.json = [[text, pause], ...]; writes workdir/b{i}_{seed}.wav and prints what whisper hears, so you can pick a take)"""
import os, sys, json, subprocess
import torch, torchaudio as ta, librosa
os.environ.setdefault('HF_HUB_DISABLE_XET', '1')
from chatterbox.tts import ChatterboxTTS
lines_p, work, seeds = sys.argv[1:4]; os.makedirs(work, exist_ok=True)  # [--energy 0.55 --pace 0.2]
lines = json.load(open(lines_p))
EX = float(sys.argv[sys.argv.index('--energy') + 1]) if '--energy' in sys.argv else 0.65
CFG = float(sys.argv[sys.argv.index('--pace') + 1]) if '--pace' in sys.argv else 0.45
REF = sys.argv[sys.argv.index('--ref') + 1] if '--ref' in sys.argv else 'voices/black-british.wav'
_sp = os.path.join(os.path.dirname(os.path.abspath(lines_p)), 'say.json'); SAY = json.load(open(_sp)) if os.path.exists(_sp) else {}
def heard(p):
    p16 = p[:-4] + '.16k.wav'
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', p, '-ar', '16000', '-ac', '1', p16], check=True)
    r = subprocess.run(['./whisper/whisper-cli', '-m', 'whisper/models/ggml-small.bin', '-f', p16, '-nt', '-np'], capture_output=True, text=True)
    return ' '.join(r.stdout.split())
torch.set_num_threads(os.cpu_count() or 4)
model = ChatterboxTTS.from_pretrained(device='cpu')
MOODS = {'calm': -0.12, 'deadpan': -0.15, 'tense': -0.05, 'curious': 0.0, 'warm': 0.05, 'proud': 0.08, 'cheeky': 0.1, 'excited': 0.15, 'punchy': 0.15}
for i, item in enumerate(lines):
    text = item[0]; EX_i = min(1.0, max(0.25, EX + MOODS.get(item[2] if len(item) > 2 else '', 0.0)))
    for seed in [int(s) for s in seeds.split(',')]:
        torch.manual_seed(seed)
        say = text
        for k_, v_ in SAY.items(): say = say.replace(k_, v_)
        wav = model.generate(say, audio_prompt_path=REF, exaggeration=EX_i, cfg_weight=CFG)
        p = f'{work}/b{i}_{seed}.wav'; ta.save(p, wav, model.sr)
        yt, _ = librosa.effects.trim(wav.squeeze().numpy(), top_db=40)
        print(json.dumps({'i': i, 'seed': seed, 'dur': round(len(yt) / model.sr, 2), 'heard': heard(p)}), flush=True)
