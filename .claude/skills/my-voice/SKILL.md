---
name: my-voice
description: Voice any script in the creator's own approved cloned voice (the voice from uganda-airlines-13 v06 / ryanair-campaigns-01 v05) — free, local, nothing uploaded. Use whenever a video, reel, ad or project needs a voice-over, when the user says "use my voice", "voice this script", "make the voice-over", or when another project is stuck waiting on a voice (Voicebox, ElevenLabs, Higgsfield, recording). Not for other people's voices.
---

# My voice: the creator's approved voice-over

The approved voice (creator, 21 Nov 2026: "use the voice in uganda-airlines-13-v06 for other videos" and
"save that voice as the default for all the projects"):
- Chatterbox clone of `voices/me.wav` — the creator's own recording (`RAW/real-voice/stop-wasting-your-marketing.mp3`).
- energy (exaggeration) 0.55, pace (cfg) 0.2, temperature 0.8, seeds 51 → 7 → 19.
- Read in **whole sections** (2–4 sentences, ≤ ~45 words) per take — single-sentence takes sound robotic.
- No time-stretch, no pause trimming; 0.35–0.5 s between sections. ~2.3–2.5 words/s, so 60 s ≈ 145 words, 3:00 ≈ 405 words.

## Which voice (creator, 8 Dec 2026: "All of them", "Whichever one suits the topic")
`--voice` picks it (all are the creator's own or creator-made voices; see `scripts/my_voice.py`):
`reel` (own reel voice, lively: demos, AI, automation) · `bb57` (Black British 5.7, lively: humour, sarcasm, character) ·
`bb53` (Black British 5.3, punchy: high energy) · `bb53-calm` (5.3, deeper, reflective) · `me` (approved series voice, the default).
Choose per topic for the narration and the mascot, and tell the creator which one and why.

## Steps
1. If `.venv-tts` or `voices/me.wav` is missing, run `bash scripts/setup.sh`; `voices/me.wav` is
   `ffmpeg -i RAW/real-voice/stop-wasting-your-marketing.mp3 -ac 1 -ar 24000 voices/me.wav`.
2. Put the script in a text file (blank lines force section breaks; write numbers as spoken).
   Names the TTS may misread go in `projects/<name>/say.json` (spoken form; captions keep the real spelling),
   e.g. `{"Ryanair": "Ryan air", "Jet2": "Jet two", "Chania": "Hania"}`. Never give a brand name a one-word section.
3. Run (≈1 min of CPU per section, so run it in the background):
   ```bash
   .venv-tts/bin/python -I scripts/my_voice.py projects/<name>/script.txt <name>
   ```
   → `RAW/<name>-voice.wav` (for a Remotion reel: `python3 -I scripts/prep.py RAW/<name>-voice.wav <name> --no-cut --lang en`)
   and `Exports/<name>-voice.mp3` (to send to the creator or to a project elsewhere).
4. Read the printed check: any section under 0.96 is flagged. Whisper mishears place names (e.g. "Jinja" → "ginger");
   re-roll a genuinely wrong section with `scripts/ads_series/gen_lines.py` (defaults are the approved voice) and
   rebuild with `scripts/ads_series/assemble_vo.py`.
5. Keep reels under 3:00: trim pauses (not below 0.34 s), then whole repeated sentences, then ask the creator.
   Never time-stretch.

## Rules
- Only ever clone a voice the creator owns (their own recordings). Never another creator's, a celebrity's or an assistant voice.
- Don't upload the creator's recordings to outside services (Hugging Face Spaces, etc.) without their explicit OK — this runs locally.
- Send the creator the MP3 so they can judge by ear; the speaker-similarity numbers track tone, not accent.
- A project on the creator's own computer (another session) can't read this machine: send the MP3 and ask them to hand it over.
