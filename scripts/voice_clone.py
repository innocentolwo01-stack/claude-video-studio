"""Voice-over in a cloned voice, free and local (Chatterbox TTS, open source, CPU).

Usage (run with the TTS venv, created by scripts/setup.sh):
  .venv-tts/bin/python -I scripts/voice_clone.py <script.txt> RAW/<name>.wav [--ref voices/black-british.wav] [--energy 0.65] [--pace 0.45]

--ref     a 10–20 s clean recording of the target voice (you must own it or have consent).
--energy  Chatterbox "exaggeration": 0.65 = the default Black British voice (creator, 8 Dec 2026); 0.55 = the older approved voice (voices/me.wav, --pace 0.2), 0.7 = livelier, 0.9+ = over the top.
--pace    Chatterbox "cfg_weight": lower = slower, more deliberate delivery and better comic timing (0.2 default = the approved, slower delivery).

The script is split into sentences and voiced one by one (more stable than one long take),
joined with short gaps; prep.py cuts dead air afterwards anyway.
"""
import argparse
import os
import re
import sys

ap = argparse.ArgumentParser()
ap.add_argument('script')
ap.add_argument('out')
ap.add_argument('--ref', default='voices/black-british.wav')
ap.add_argument('--energy', type=float, default=0.65)
ap.add_argument('--pace', type=float, default=0.45)
ap.add_argument('--seed', type=int, default=7)
ap.add_argument('--gap', type=float, default=0.18, help='seconds of silence between sentences (longer = slower, calmer pace)')
a = ap.parse_args()

os.environ.setdefault('HF_HUB_DISABLE_XET', '1')  # the xet CDN host isn't on the network allowlist
import torch  # noqa: E402
import torchaudio as ta  # noqa: E402
from chatterbox.tts import ChatterboxTTS  # noqa: E402

if not os.path.exists(a.ref):
    sys.exit(f'reference voice not found: {a.ref}')
torch.manual_seed(a.seed)
torch.set_num_threads(os.cpu_count() or 4)
model = ChatterboxTTS.from_pretrained(device='cuda' if torch.cuda.is_available() else 'cpu')

text = re.sub(r'\s+', ' ', open(a.script, encoding='utf-8').read()).strip()
# sentences; merge very short ones into the previous chunk so delivery stays natural
parts, chunks = re.split(r'(?<=[.!?])\s+', text), []
for p in parts:
    if chunks and (len(p) < 25 or len(chunks[-1]) < 25) and len(chunks[-1]) + len(p) < 180:
        chunks[-1] += ' ' + p
    else:
        chunks.append(p)

gap = torch.zeros(1, int(model.sr * a.gap))
pieces = []
for i, ch in enumerate(chunks):
    print(f'[{i + 1}/{len(chunks)}] {ch}', flush=True)
    wav = model.generate(ch, audio_prompt_path=a.ref, exaggeration=a.energy, cfg_weight=a.pace)
    pieces += [wav, gap]
os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
ta.save(a.out, torch.cat(pieces[:-1], dim=1), model.sr)
print(f'-> {a.out}')
