"""Free local voice-over: script text -> RAW/<name>.wav with Piper TTS (runs offline).

Usage: python -I scripts/voice.py <script.txt> RAW/<name>.wav [--voice en_US-ryan-high] [--speed 1.08]

The premium path (Higgsfield preset voices) is driven by Claude through the Higgsfield MCP;
see AUTOPILOT.md. This script is the fallback when there are no credits or no connector.
"""
import argparse
import os
import subprocess
import sys
import wave

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ap = argparse.ArgumentParser()
ap.add_argument('script')
ap.add_argument('out')
ap.add_argument('--voice', default='en_US-ryan-high')
ap.add_argument('--speed', type=float, default=1.08, help='>1 = faster; Reels like a brisk pace')
a = ap.parse_args()

from piper import PiperVoice, SynthesisConfig  # noqa: E402

model = os.path.join(ROOT, 'voices', f'{a.voice}.onnx')
if not os.path.exists(model):
    subprocess.run([sys.executable, '-m', 'piper.download_voices', '--download-dir', os.path.join(ROOT, 'voices'), a.voice], check=True)
text = open(a.script, encoding='utf-8').read().strip()
voice = PiperVoice.load(model)
os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
with wave.open(a.out, 'wb') as wf:
    voice.synthesize_wav(text, wf, syn_config=SynthesisConfig(length_scale=1 / a.speed))
print(f'-> {a.out}')
