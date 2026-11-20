"""Write projects/<name>/caps.js from projects/<name>/caps-markup.txt over the exact word timings in words.json.
Markup: phrases split by | (and by line), *word = serif keyword, ^word = bold, #word = brand box, ! at a phrase start = hidden
(a big on-screen word says it). Lines starting with '= ' merge spoken words into one shown token:
  = 2001. | two thousand and one.
usage: python3 -I scripts/ads_series/caps_from_markup.py <name>"""
import json, re, sys
name = sys.argv[1]
W = json.load(open(f'projects/{name}/words.json'))
MERGE, lines = {}, []
for ln in open(f'projects/{name}/caps-markup.txt', encoding='utf-8').read().splitlines():
    if ln.startswith('= '):
        shown, spoken = [x.strip() for x in ln[2:].split('|')]; MERGE[shown] = spoken.split()
    elif ln.strip(): lines.append(ln)
n = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
k = 0; out = []
for raw in ' | '.join(lines).split('|'):
    raw = raw.strip()
    if not raw: continue
    hide = raw.startswith('!'); raw = raw.lstrip('!')
    words = []; t0 = None
    for tok in raw.split():
        sty = {}
        while tok[0] in '*^#':
            sty[{'*': 'serif', '^': 'b', '#': 'box'}[tok[0]]] = 1 if tok[0] != '#' else 'brand'; tok = tok[1:]
        if tok in MERGE:
            t = W[k]['t']
            for s_ in MERGE[tok]: assert n(W[k]['w']) == n(s_), (W[k]['w'], s_, k); k += 1
        else:
            assert n(W[k]['w']) == n(tok), (W[k]['w'], tok, k); t = W[k]['t']; k += 1
        if t0 is None: t0 = t
        words.append(f'W({json.dumps(tok)}, {t}' + (', ' + json.dumps(sty) if sty else '') + ')')
    out.append('  {words: [' + ', '.join(words) + ']' + (f', end: {t0}' if hide else '') + '},')
assert k == len(W), (k, len(W))
open(f'projects/{name}/caps.js', 'w').write('// Captions (hand-phrased over the exact word timings).\nconst W = (w, t, o = {}) => ({w, t, ...o});\n\nexport const CAPS = [\n' + '\n'.join(out) + '\n];\n')
print(len(out), 'phrases')
