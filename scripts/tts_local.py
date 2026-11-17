#!/usr/bin/env python3
"""Generate local Kokoro TTS. Run from the studio root with .venv-tts/bin/python (from the MR Reels Autopilot add-on), after installing requirements."""
import argparse
from pathlib import Path

p = argparse.ArgumentParser(description='Generate a narration WAV locally with Kokoro ONNX')
p.add_argument('--script', required=True, help='UTF-8 plain text script path')
p.add_argument('--out', required=True, help='Output WAV path')
p.add_argument('--voice', default='bm_george', help='Kokoro voice ID, e.g. bm_george, bm_lewis, af_heart')
p.add_argument('--speed', type=float, default=1.0)
p.add_argument('--lang', default='en-gb')
p.add_argument('--model-dir', default='voices/kokoro')
a = p.parse_args()
if not 0.75 <= a.speed <= 1.25:
    p.error('speed must be between 0.75 and 1.25 to avoid unnatural results')
text = Path(a.script).read_text(encoding='utf-8').strip()
if not text:
    p.error('Narration script is empty')
model_dir = Path(a.model_dir)
model = model_dir/'kokoro-v1.0.onnx'
voices = model_dir/'voices-v1.0.bin'
if not model.is_file() or not voices.is_file():
    p.error(f'Missing Kokoro models in {model_dir}. See README.md for download instructions.')
try:
    import soundfile as sf
    from kokoro_onnx import Kokoro
except ImportError as exc:
    p.error(f'Install narration requirements in your virtual environment: {exc}')
print(f'Generating narration using {a.voice}...')
samples, sample_rate = Kokoro(str(model), str(voices)).create(text, voice=a.voice, speed=a.speed, lang=a.lang)
out = Path(a.out)
out.parent.mkdir(parents=True, exist_ok=True)
sf.write(str(out), samples, sample_rate)
print(f'Created {out} ({len(samples)/sample_rate:.1f}s)')
