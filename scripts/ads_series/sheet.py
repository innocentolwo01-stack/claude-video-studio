"""Contact sheet of rendered stills: python3 -I sheet.py <dir> <out.png> [cols]"""
import sys, os
from PIL import Image, ImageDraw
d, out = sys.argv[1], sys.argv[2]
cols = int(sys.argv[3]) if len(sys.argv) > 3 else 6
fs = sorted(f for f in os.listdir(d) if f.endswith('.png'))
ims = [Image.open(os.path.join(d, f)).convert('RGB') for f in fs]
w = 270; h = int(w * 1920 / 1080)
rows = (len(ims) + cols - 1) // cols
s = Image.new('RGB', (cols * (w + 6), rows * (h + 26)), 'white'); dr = ImageDraw.Draw(s)
for k, (f, im) in enumerate(zip(fs, ims)):
    im = im.resize((w, h)); x = (k % cols) * (w + 6); y = (k // cols) * (h + 26)
    s.paste(im, (x, y)); dr.text((x + 4, y + h + 6), f[2:-4].lstrip('0') + 's', fill='black')
s.save(out); print(out, len(ims))
