"""One command from a raw voice-over to a renderable draft Reel.

Usage: python -I scripts/prep.py <voice file> <project name> [--lang id] [--model whisper/models/ggml-base.bin]

Steps (each one also exists as its own script in scripts/):
  1. cut_dead_air.py   pauses > 120 ms shortened, speed unchanged  -> public/projects/<name>/voice.wav
  2. whisper-cli       word timings                               -> projects/<name>/whisper.json
  3. words.py          clean word list                            -> projects/<name>/words.json
  4. snap_words.py     word starts snapped to speech onsets       -> projects/<name>/words.json
  5. envelope.py       per-frame mouth levels for lip sync        -> projects/<name>/envelope.json
  6. loudness          voice LUFS, so the music sits ~11.5 dB under -> projects/<name>/meta.json
  7. caption draft     2-5 word phrases                           -> projects/<name>/caps.js
  8. starter scene     copied from projects/_starter if the project has no index.jsx yet

Whisper: set WHISPER_CLI / WHISPER_MODEL, or put whisper.cpp in whisper/ (see GUIDE 01).
"""
import argparse
import json
import os
import re
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PY = sys.executable
S = lambda name: os.path.join(ROOT, 'scripts', name)

ap = argparse.ArgumentParser()
ap.add_argument('voice')
ap.add_argument('name')
ap.add_argument('--lang', default='auto', help='whisper language, e.g. id or en (default auto)')
MODELS = [os.path.join(ROOT, 'whisper', 'models', f'ggml-{m}.bin') for m in ('small', 'base', 'tiny')]
ap.add_argument('--model', default=os.environ.get('WHISPER_MODEL') or next((m for m in MODELS if os.path.exists(m)), MODELS[1]),
                help='default: the first of ggml-small / base / tiny found in whisper/models')
ap.add_argument('--cli', default=os.environ.get('WHISPER_CLI', os.path.join(ROOT, 'whisper', 'whisper-cli.exe' if os.name == 'nt' else 'whisper-cli')))
ap.add_argument('--no-cut', action='store_true', help='keep the voice as it is (no dead-air cut)')
a = ap.parse_args()

if not re.fullmatch(r'[a-z0-9][a-z0-9-]*', a.name):
    sys.exit('project name: lowercase letters, digits and dashes only, e.g. tips-ig-01')
for tool in ['ffmpeg']:
    if not shutil.which(tool):
        sys.exit(f'{tool} not found on PATH (GUIDE 01)')
if not os.path.exists(a.cli):
    a.cli = shutil.which(a.cli) or shutil.which('whisper-cli') or a.cli  # e.g. Homebrew's whisper-cpp
if not os.path.exists(a.cli):
    sys.exit(f'whisper-cli not found at {a.cli} (GUIDE 01, or set WHISPER_CLI)')
if not os.path.exists(a.model):
    sys.exit(f'whisper model not found at {a.model} (GUIDE 01, or pass --model)')

proj = os.path.join(ROOT, 'projects', a.name)
pub = os.path.join(ROOT, 'public', 'projects', a.name)
os.makedirs(proj, exist_ok=True)
os.makedirs(pub, exist_ok=True)
run = lambda *cmd: subprocess.run([str(c) for c in cmd], check=True)

print('1/8 cutting dead air')
voice = os.path.join(pub, 'voice')
if a.no_cut:
    run('ffmpeg', '-v', 'error', '-y', '-i', a.voice, '-ac', '1', '-ar', '48000', voice + '.wav')
else:
    run(PY, '-I', S('cut_dead_air.py'), a.voice, voice)
    shutil.move(voice + '.json', os.path.join(proj, 'edit.json'))

print('2/8 transcribing (whisper)')
w16 = os.path.join(proj, 'voice16k.wav')
run('ffmpeg', '-v', 'error', '-y', '-i', voice + '.wav', '-ac', '1', '-ar', '16000', w16)
run(a.cli, '-m', a.model, '-f', w16, '-l', a.lang, '-ml', '1', '-sow', '-oj', '-of', os.path.join(proj, 'whisper'))
os.remove(w16)

print('3/8 words')
words = os.path.join(proj, 'words.json')
run(PY, '-I', S('words.py'), os.path.join(proj, 'whisper.json'), words)
print('4/8 snapping words to speech onsets')
run(PY, '-I', S('snap_words.py'), voice + '.wav', words, words)
print('5/8 lip-sync envelope')
run(PY, '-I', S('envelope.py'), voice + '.wav', os.path.join(proj, 'envelope.json'))

print('6/8 loudness')
log = subprocess.run(['ffmpeg', '-hide_banner', '-i', voice + '.wav', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
lufs = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', log[log.rfind('Summary:'):])[0])
probe = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', voice + '.wav'], capture_output=True, text=True).stdout
dur = round(float(probe.strip()), 3)
meta = {'name': a.name, 'voice': f'projects/{a.name}/voice.wav', 'duration': dur, 'voiceLufs': lufs}
json.dump(meta, open(os.path.join(proj, 'meta.json'), 'w'), indent=1)
print(f'   voice {dur:.2f} s, {lufs} LUFS')

print('7/8 caption draft')
ws = json.load(open(words, encoding='utf-8'))
phrases, cur = [], []
for i, w in enumerate(ws):
    cur.append(w)
    nxt = ws[i + 1] if i + 1 < len(ws) else None
    chars = sum(len(x['w']) + 1 for x in cur)
    gap = (nxt['t'] - w['end']) if nxt else 9
    if not nxt or re.search(r'[.,!?;:]$', w['w']) or len(cur) >= 5 or chars > 24 or gap > 0.25:
        phrases.append(cur); cur = []
lines = ['// Caption phrases (draft from scripts/prep.py). Fix whisper slips by hand, then style keywords:',
         "// {serif: 1} = Instrument Serif italic, {b: 1} = bold, box: 'id' = blue selection box (same id = one box).",
         'const W = (w, t, o = {}) => ({w, t, ...o});', '', 'export const CAPS = [']
for k, ph in enumerate(phrases):
    ws_ = ', '.join(f"W({json.dumps(x['w'], ensure_ascii=False)}, {x['t']})" for x in ph)
    end = f', end: {dur}' if k == len(phrases) - 1 else ''
    lines.append(f'  {{words: [{ws_}]{end}}},')
lines += ['];', '']
caps = os.path.join(proj, 'caps.js')
if os.path.exists(caps):
    caps = os.path.join(proj, 'caps.draft.js')
    print('   caps.js exists, wrote caps.draft.js instead')
open(caps, 'w', encoding='utf-8', newline='\n').write('\n'.join(lines))

print('8/8 starter scene')
idx = os.path.join(proj, 'index.jsx')
if not os.path.exists(idx):
    shutil.copy(os.path.join(ROOT, 'projects', '_starter', 'index.jsx'), idx)
print(f'\nDone. Preview:  npx remotion studio projects/{a.name}/index.jsx')
print(f'      Render:   python -I scripts/finish.py {a.name}')
