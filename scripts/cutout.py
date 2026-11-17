"""Remove a photo's background (rembg with the u2net model: open licence, OK for client work; local CPU).
Run with the TTS venv:  .venv-tts/bin/python -I scripts/cutout.py <in.jpg> <out.png>
(Do not switch to rembg's default 'bria-rmbg' model: it is licensed for non-commercial use only.)
"""
import sys
from PIL import Image
from rembg import new_session, remove

remove(Image.open(sys.argv[1]).convert('RGB'), session=new_session('u2net')).save(sys.argv[2])
print(sys.argv[2])
