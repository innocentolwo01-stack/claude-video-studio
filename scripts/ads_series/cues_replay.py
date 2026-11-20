"""Replay the sequential q() cues of projects/<name>/index.jsx over its words.json and print the cue times (JSON).
Finds a missing cue word before Remotion does, and gives the times to pick stills at.
usage: python3 -I scripts/ads_series/cues_replay.py <name>"""
import json, re, sys
name = sys.argv[1]
src = open(f'projects/{name}/index.jsx').read()
blk = src[src.index('const T = {};'):src.index('const SH = {')]
W = json.load(open(f'projects/{name}/words.json'))
n = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
cur = 0.0; T = {}
for m in re.finditer(r"(?:T\.(\w+) = )?q\(([^)]*)\)", blk):
    alts = re.findall(r"'([^']*)'", m.group(2))
    hit = next((x for x in W if x['t'] >= cur - 1e-6 and any(n(x['w']).startswith(n(a)) for a in alts)), None)
    if hit is None: sys.exit(f'cue not found {alts} after {cur:.2f}')
    cur = hit['t'] + 0.01
    if m.group(1): T[m.group(1)] = round(hit['t'], 2)
print(json.dumps(T))
