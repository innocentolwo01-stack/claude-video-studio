# Voice and persona

Personality comes **mostly from the writing**; the voice engine only performs it. Write every script so it would be funny
read flat, then let the delivery add the charm.

## The persona
Sharp, warm, a little cheeky. The friend who tells business owners the truth, makes them laugh about it, then hands them the fix.
- **Comedy:** specific, visual absurdity ("Your landlord does not accept hearts."), not puns.
- **Sarcasm:** aimed at the *habit*, never at the viewer. Mock "posting three pictures and calling it a strategy", not the person.
- **Charm:** always land on encouragement and a concrete fix. The viewer should feel caught *and* helped.

## Writing moves (use 2–3 per script, not all)
1. **Deadpan reaction beat:** a fragment after a claim. "Bold. Very bold." / "Groundbreaking." / "Love that for you."
2. **Rule of three with a twist:** two sensible items, the third absurd.
3. **Literal-minded punchline:** take a cliché literally. "Likes don't pay rent. Your landlord does not accept hearts."
4. **Mock-serious stakes:** treat a tiny mistake like a crime documentary. "And that, ladies and gentlemen, is where it all went wrong."
5. **Self-aware aside:** "Yes, I'm talking about you. You with the 'DM for price'."
6. **Callback ending:** the CTA reuses the opening joke.

## Rules
- Hook in the first 3 s must be a joke *or* a sting, never a greeting.
- Short sentences. Fragments are allowed. Punctuation is direction: `.` = beat, `…` = drag, `?` = lift, `!` = sparingly.
- Jokes never replace the value: 3 real, actionable points every time.
- Facts stay facts. Humour and opinion must be obviously humour and opinion. No invented statistics, quotes or results.
- Audience default: small-business owners (the user's voice sample speaks to business owners in Uganda) unless the prompt says otherwise.
  Keep references universal or local to East Africa; avoid US-only references.

## Voice engines (all free, local)
| Engine | Command | When |
|---|---|---|
| **Your cloned voice** (Chatterbox) — default | `.venv-tts/bin/python -I scripts/voice_clone.py projects/<name>/script.txt RAW/<name>.wav` | Every reel unless told otherwise. **The approved voice** (Uganda v06 / Ryanair v05, 21 Nov 2026): reference `voices/me.wav`, `--energy 0.55 --pace 0.2` (defaults), temperature 0.8, seed 51 first, whole sections per take, no time-stretch, no pause trimming. |
| British stock voices (Kokoro) | `.venv-tts/bin/python -I scripts/tts_local.py --script … --out … --voice bm_lewis --lang en-gb` | When the brand wants a British narrator. Voices: `bm_george`, `bm_lewis`, `bm_daniel`, `bm_fable`, `bf_emma`, `bf_isabella`. |
| Piper | `python3 -I scripts/voice.py …` | Last resort if the TTS venv is broken. |
| Higgsfield preset voice `f1373f24-3b96-433f-9a68-e595810ef608` | via the Higgsfield MCP (`seed_audio`) | Only if the user asks for it; costs credits. |

The cloned voice's reference is `voices/me.wav` (the user's own recording, 14 s). Only ever clone a voice the user owns or has written
consent for — never a celebrity, Siri, or another creator's voice.

**Default voice (8 Dec 2026): the Black British voice.** `voices/black-british.wav` (from `RAW/mascot-voice/voice-5.7.mp3`), energy 0.65,
pace 0.45, the defaults in every voice script. The creator: "We are using the black British voice. That's the default voice." The rows
above describe the older approved voice (`voices/me.wav`), still available with `--ref voices/me.wav --energy 0.55 --pace 0.2`.

**Reel voice** (6 Dec 2026): `voices/reel-voice.wav`, cut from `RAW/voice-reference/voice-reference-30s.mp3`. The creator confirmed it is
their own voice ("thats mine... Clone it.") and asked for it to be cloned; it is the bright, quick delivery reference in `WHY.md`.
The source has a background bed under the voice, so a clean dry recording would make a better reference. Use: `scripts/my_voice.py … --voice reel`.

After generating, transcribe-check (prep.py does this): if whisper's text differs from the script beyond spelling, regenerate that
sentence with a different `--seed`.
