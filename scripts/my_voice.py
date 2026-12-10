"""Voice any script in the creator's approved voice (Uganda v06 / Ryanair v05) with one command.

usage: .venv-tts/bin/python -I scripts/my_voice.py <script.txt> <name> [--voice bb|bb53|bb53-calm|reel|me]  (default bb = the Black British voice) [--max-words 45] [--gap 0.5]
  script.txt : plain text. Start a paragraph with [mood] to colour its delivery (calm, deadpan, tense, curious, warm, proud,
               cheeky, excited, punchy): same voice, the energy follows what's being said. Blank lines force a section break; otherwise sentences are grouped into
               flowing sections of up to --max-words words (whole sections read as one take = natural, not robotic).
  name       : output name → RAW/<name>-voice.wav (+ Exports/<name>-voice.mp3), plan in projects/<name>/plan.json.
Optional files next to the plan (projects/<name>/): say.json (spoken forms, e.g. {"Jinja": "Jin-ja"}), numbers.json.

Default voice = the Black British voice (creator, 8 Dec 2026): voices/black-british.wav (from RAW/mascot-voice/voice-5.7.mp3, the creator's
ElevenLabs Voice Design sample), energy 0.65, pace (cfg) 0.45, seeds 51 → 7 → 19. Older voices stay available with --voice.
Every take is whisper-checked against the text; a bad take is re-rolled automatically (scripts/ads_series/plan_vo.py).
No time-stretch, no pause trimming. Only ever clone a voice the creator owns (docs/VOICE-AND-PERSONA.md)."""
import json, os, re, subprocess, sys

args = [a for a in sys.argv[1:] if not a.startswith('--')]
opt = lambda k, d: type(d)(sys.argv[sys.argv.index(k) + 1]) if k in sys.argv else d
MAXW, GAP = opt('--max-words', 45), opt('--gap', 0.5)
# voices: the creator's own (default) and the character/mascot voices (ElevenLabs Voice Design samples the creator made: RAW/mascot-voice/)
VOICES = {  # name: (reference, energy, pace). The creator's answer (8 Dec 2026): use all of them, picking the voice that suits the topic.
    'me': ('voices/me.wav', 0.55, 0.2),                    # approved series voice (Uganda v06 / Ryanair v05): slower, with charm
    'reel': ('voices/reel-voice.wav', 0.65, 0.45),         # the creator's own reel voice, lively: quick demos, AI and automation
    'bb': ('voices/black-british.wav', 0.65, 0.45),        # THE DEFAULT (creator, 8 Dec 2026: "We are using the black British voice. That's the default voice.")
    'bb57': ('voices/mascot-voice-5.7.wav', 0.65, 0.45),   # same voice: Black British 5.7, lively
    'bb53': ('voices/mascot-voice-5.3.wav', 0.8, 0.5),     # Black British 5.3, punchy: bright, high-energy
    'bb53-calm': ('voices/mascot-voice-5.3.wav', 0.5, 0.5),  # Black British 5.3, natural: deeper, reflective breakdowns
}
VOICES['mascot-5.7'], VOICES['mascot-5.3'] = VOICES['bb57'], VOICES['bb53']  # old names
VOICE = opt('--voice', 'bb'); REF, EN, PACE = VOICES[VOICE]
script_p, name = args[0], args[1]
for k in ('--max-words', '--gap', '--voice'):
    if k in sys.argv: args.remove(sys.argv[sys.argv.index(k) + 1])

text = open(script_p, encoding='utf-8').read().strip()
sections = []
moods = []
for block in re.split(r'\n\s*\n', text):
    mm = re.match(r'\s*\[(\w+)\]\s*', block); mood = mm.group(1).lower() if mm else None
    if mm: block = block[mm.end():]
    n0 = len(sections)
    sents = re.findall(r'[^.!?…]+[.!?…]+["”’)]*|\S[^.!?…]*$', ' '.join(block.split()))
    cur = []
    for s in (x.strip() for x in sents if x.strip()):
        if cur and len(' '.join(cur + [s]).split()) > MAXW:
            sections.append(' '.join(cur)); cur = []
        cur.append(s)
    if cur: sections.append(' '.join(cur))
    moods += [mood] * (len(sections) - n0)
plan = [[s, GAP] + ([m] if m else []) for s, m in zip(sections, moods)]; plan[-1][1] = 0.0
os.makedirs(f'projects/{name}', exist_ok=True)
json.dump(plan, open(f'projects/{name}/plan.json', 'w'), indent=1, ensure_ascii=False)
print(f'{len(plan)} sections, {sum(len(s.split()) for s in sections)} words')

work = f'/tmp/my_voice_{name}'
raw = f'RAW/{name}-voice.wav'
subprocess.run([sys.executable, '-I', 'scripts/ads_series/plan_vo.py', f'projects/{name}/plan.json', raw, work, '--ref', REF, '--energy', str(EN), '--pace', str(PACE)], check=True)
os.makedirs('Exports', exist_ok=True)
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', raw, '-af', 'loudnorm=I=-16:TP=-1.5', '-ar', '44100', '-b:a', '192k',
                f'Exports/{name}-voice.mp3'], check=True)
log = json.load(open(f'{work}/log.json'))
for d in log:
    flag = '' if d['score'] >= 0.96 else '   <-- check by ear'
    print(f"[{d['i']}] {d['score']:.3f} {d['dur']:5.1f}s  heard: {d['heard'][:100]}{flag}")
print('->', raw, '| Exports/' + name + '-voice.mp3')
