# Autopilot: one prompt → finished Reel

When the user gives a topic instead of a voice file (e.g. *"Make a reel about 3 ChatGPT tricks for realtors, brand acme"*),
run the whole pipeline below **without stopping for approvals**, unless they ask to see the script or treatment first.
The `mr-motion-reels` skill (`.claude/skills/mr-motion-reels/SKILL.md`) still governs style, build and render; this file
adds the steps before it (script + voice) and the defaults that let it run hands-off.

## Defaults (use unless the prompt says otherwise)
| Setting | Default |
|---|---|
| Brand | the active one (`python -I scripts/use_brand.py` lists them). If the prompt names a brand that doesn't exist, create it with `--new --accent '#hex'` (ask for the hex only if not given and not inferable). |
| Length | 35–45 s of speech (≈ 95–120 words) |
| Language | English (`--lang en`) |
| Voice | **ElevenLabs "Innocent British"** (`RUeXZaWWPAA3AAk1GiiL`, eleven_v4, mood tags; default since 11 Dec 2026, see CLAUDE.md). Fallback only: **the Black British Chatterbox clone**: `scripts/voice_clone.py` defaults = ref `voices/black-british.wav`, energy 0.65, pace 0.45; read in whole sections, no stretch, no pause trimming — see `docs/VOICE-AND-PERSONA.md` |
| Persona | comedy, sarcasm, charm — follow `docs/VOICE-AND-PERSONA.md` when writing every script |
| Other voices | British stock voices (Kokoro), Piper, or Higgsfield (paid, only on request) |
| Comment keyword | the one in the prompt; otherwise none (follow CTA only) |
| Project name | kebab-case from the topic + `-01` (bump if it exists) |
| Treatment | write it, don't wait for approval |

## Steps
1. **Brand.** `python -I scripts/use_brand.py <brand>` (or keep the active one). Note it in `TREATMENT.md`.
2. **Script.** Write `projects/<name>/script.txt` following `references/PROMPTS.md` #1: hook in the first 3 s
   (counter-intuitive claim, number, or common mistake) → what it is → 3 points → one "best part" tip →
   "Follow for more" + comment-keyword CTA. Short sentences, one idea each, no emojis, nothing that can't be shown.
   Spell numbers and brand names the way they should be **spoken** (TTS reads text literally).
   Write it in the persona from `docs/VOICE-AND-PERSONA.md` (2–3 comedy moves, real value, no invented facts).
   Follow `docs/CREATIVE-DIRECTION.md` for fact-checking: research claims with web tools when available and log sources in
   `projects/<name>/SOURCES.md`.
   Every sentence must map to something animatable (`PROMPTS.md` #8).
3. **Voice.** `.venv-tts/bin/python -I scripts/voice_clone.py projects/<name>/script.txt RAW/<name>.wav` (≈ 3 min for 40 s on CPU;
   run it in the background and write the treatment draft meanwhile). Other engines and settings: `docs/VOICE-AND-PERSONA.md`.
   If the venv is missing, run `bash scripts/setup.sh` first.
4. **Prep.** `python3 -I scripts/prep.py RAW/<voice file> <name> --lang en`. Because the script text is known,
   fix `caps.js` against `script.txt` (exact spelling/punctuation), then style keywords.
5. **Treatment, logos, build, render** — skill sections 4–6, unchanged. Fetch missing logos yourself from Simple Icons
   (allowed host `cdn.jsdelivr.net`) or the brand's official site without asking, and record each in `public/logos/SOURCES.md`;
   fall back to a text chip if no real logo exists.
6. **Check.** Look at a still from every beat before handing over (`npx remotion still …`). Fix overlaps, empty frames,
   text running off-screen, and anything the style guide forbids. Re-render.
6b. **Technical QA.** `python3 -I scripts/qa_video.py Exports/<name>-vNN.mp4` must PASS.
7. **Deliver.** Send the mastered `Exports/<name>-vNN.mp4` to the user (SendUserFile, display `render`), plus a cover still
   at the hook frame and a ready-to-paste Instagram caption with 5 hashtags. Report length, loudness, voice used.
8. **Save.** Commit the project source (`projects/<name>/`, `public/projects/<name>/voice.wav`, new logos, brand
   changes) and push. Renders in `Exports/` are not committed (too large) — the user gets them directly.

## Never
- Post or upload anything to Instagram or anywhere else.
- Spend Higgsfield credits unless the user asked for Higgsfield in this request.
- Make the repo public: the MR Motion Reels license forbids sharing the skill.
