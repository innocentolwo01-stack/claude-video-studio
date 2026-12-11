---
name: my-voice
description: Voice any script in the creator's MAIN voice, the Black British voice (their own Voice Design voice, cloned locally) — free, local, nothing uploaded. Use whenever a video, reel, ad or project needs a voice-over, when the user says "use my voice", "voice this script", "make the voice-over", or when another project is stuck waiting on a voice (Voicebox, ElevenLabs, Higgsfield, recording). Not for other people's voices.
---

# My voice: the MAIN voice is ElevenLabs "Innocent British"

**Since 11 Dec 2026 the default for every reel is ElevenLabs "Innocent British"** (voice_id `RUeXZaWWPAA3AAk1GiiL`, model `eleven_v4`).
The creator compared it with the Chatterbox take below: "B2 has more personality.. Chatterbox one is almost a bit of a flatline".
- Generate with the ElevenLabs connector (`creative_generate_speech`, 2 takes), mood tags inline where the delivery turns
  (`[proud]`, `[curious]`, `[cheeky]`, `[excited]`, `[deadpan]`, `[warm]`, `[calm]`). Pick the livelier take that whisper checks clean.
- Download from `elevenlabsusercontent.com` (allowed in the "claude-video-studio-elevenlabs" environment) to `RAW/<name>.mp3`.
- Reference: take B2 of flow `9Ew7mCPsN7BtN9SFmATV` (barbershop opening).
- Use the Chatterbox clone below only as the fallback (no credits, offline), and tell the creator when you do.

## Fallback: the Chatterbox Black British clone

**The main voice for every video, from now on** (creator, 8 Dec 2026: "We are using the black British voice. That's the default voice.";
10 Dec 2026, after hearing the barbershop voice-over: "Keep that voice. I love that voice… save it as the main voice"):
- Chatterbox clone of `voices/black-british.wav`, made from `RAW/mascot-voice/voice-5.7.mp3` (the creator's own ElevenLabs Voice Design voice,
  "A charismatic Black British…"). If the .wav is missing: `ffmpeg -i RAW/mascot-voice/voice-5.7.mp3 -ac 1 -ar 24000 voices/black-british.wav`.
- **energy (exaggeration) 0.65, pace (cfg) 0.45**, temperature 0.8, seeds 51 → 7 → 19. These are the defaults in `scripts/my_voice.py`,
  `scripts/voice_clone.py`, `scripts/ads_series/plan_vo.py` and `gen_lines.py`, so no flags are needed.
- **The reference sound:** `Exports/barbershop-ai-receptionist-voice.mp3` (86.6 s), the take the creator loved. New voice-overs should sound like it.
- Read in **whole sections** (2–4 sentences, ≤ ~45 words) per take; single-sentence takes sound robotic. No time-stretch, no pause trimming;
  0.35–0.5 s between sections. About 2.7 words/s, so 60 s ≈ 160 words, 3:00 ≈ 470 words.
- **Same energy and personality, delivery follows the words** (creator, 10 Dec 2026: "I need that same energy and personality, but
  obviously it changes depending on what is being said"). Start each paragraph of `script.txt` with its mood: `[curious]`, `[proud]`,
  `[excited]`, `[cheeky]`, `[deadpan]`, `[warm]`, `[tense]`, `[calm]`. The mood nudges the energy around 0.65 for that paragraph
  (excited +0.15 … deadpan −0.15); no tag = the main voice as it is. Split a paragraph where the mood turns (a setup, then the punchline).
- Never switch to another voice on your own. Others exist only for when the creator asks: `--voice reel` (their reel clip), `bb53`,
  `bb53-calm`, `me` (the older approved voice from Uganda v06 / Ryanair v05).
- Known misreads in this voice: put spoken forms in `projects/<name>/say.json`, e.g. `{"OpenAI": "Open A.I.", "n8n": "n eight n",
  "SETUP": "set up"}`. Whisper hears the British "sort out" as "sought out": that's fine, not an error.

## Steps
1. If `.venv-tts` or `voices/black-british.wav` is missing, run `bash scripts/setup.sh` (it rebuilds the voice file).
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
