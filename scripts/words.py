"""Turn whisper-cli word JSON (-ml 1 -sow -oj) into a clean word list.

Usage: python -I words.py <whisper.json> <out.json>
Writes [{"w": word, "t": start_s, "end": end_s}] and prints "word@start" for review.
"""
import json
import sys

src, out = sys.argv[1], sys.argv[2]
d = json.load(open(src, encoding='utf-8'))
words = []
for s in d['transcription']:
    w = s['text'].strip()
    if not w:
        continue
    words.append({'w': w, 't': round(s['offsets']['from'] / 1000, 3), 'end': round(s['offsets']['to'] / 1000, 3)})
json.dump(words, open(out, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print(' '.join(f"{x['w']}@{x['t']:.2f}" for x in words))
