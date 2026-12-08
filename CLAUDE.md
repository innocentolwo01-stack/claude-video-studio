# Reels studio (MR Motion Reels skill)

Remotion 4 project that turns a voice-over into a 1080×1920, 30 fps Instagram Reel in the MR Motion style.
The workflow lives in the `mr-motion-reels` skill (in this repo at `.claude/skills/mr-motion-reels/`); follow it for every video.
**Before writing anything for the creator** (scripts, hooks, captions, CTAs, on-screen text, posts), read `WHY.md`. Every line must follow a rule's *Why*; cut or rewrite any line that follows none. Add the creator's feedback to `WHY.md` as a new rule, with their reason.
**Voice-overs:** use the `my-voice` skill (`.claude/skills/my-voice/`, `scripts/my_voice.py`) for any script that needs the creator's voice.
**This repo root is the studio.** For a topic-only prompt ("make a reel about X"), follow `AUTOPILOT.md`: it writes the script, makes the voice-over and runs the whole skill hands-off.

## First thing in a new session
If `whisper/whisper-cli` or `whisper/models/ggml-small.bin` or `voices/` is missing, run `bash scripts/setup.sh` (idempotent, ~1 min). On macOS, `brew install node ffmpeg python cmake` first if missing. Use `python3` for the scripts.

## Default voice (every project)
Every video uses **the Black British voice** (creator, 8 Dec 2026: "We are using the black British voice. That's the default voice."):
Chatterbox clone of `voices/black-british.wav` (from `RAW/mascot-voice/voice-5.7.mp3`, the creator's own ElevenLabs Voice Design voice),
energy **0.65**, pace (cfg) **0.45**, temperature 0.8, seeds 51 → 7 → 19, whole sections per take, no time-stretch, no pause trimming.
These are the defaults in `scripts/voice_clone.py`, `scripts/my_voice.py` and `scripts/ads_series/`. If `voices/black-british.wav` is
missing: `ffmpeg -i RAW/mascot-voice/voice-5.7.mp3 -ac 1 -ar 24000 voices/black-british.wav`. Other voices (`--voice reel|bb53|me`) only
when the creator asks. Details: `docs/VOICE-AND-PERSONA.md`.

## Series default: "What I'd Do If I Ran Their Ads"
Every episode of the series starts from `docs/ADS-SERIES-FORMAT.md`, the creator-approved default: script structure, natural whole-line
cloned voice (no time-stretch), the v4-02 look, 3 × 3 creative/message test matrices, under 3:00. It is a guide, not a template:
adapt beats to the brand and angle, and always use the brand's own colours (no leftover palette from another episode).
Start each episode as a copy of the reference project `projects/uganda-airlines-13` (render v03). The tools are in `scripts/ads_series/`.
The creator approves the numbered script before any voice is generated. Say "campaigns", never "paid ads".

## Graphics standard
For every brand episode follow `docs/GRAPHICS-STANDARD.md` (full brand colour field, real-looking phone hero, `kit/premium.jsx`, ChatGPT hero images, no emojis or flat placeholder shapes).

## Layout
- `brand.js` → re-exports the active brand from `styles/brands/<brand>.js`; switch/create with `python -I scripts/use_brand.py`. `styles/my-style.js` is the house template new brands are copied from (filled by the skill's first-run setup): handle, bio, numbers, accent, mascot, face positions, music, SFX folder. `styles/default.js` holds the defaults.
- `kit/` → shared components (read `docs/KIT-REFERENCE.md`). Don't edit for a single video; copy into the project.
- `projects/<name>/` → one folder per video (`index.jsx`, `caps.js`, `words.json`, `envelope.json`, `meta.json`, `TREATMENT.md`). `projects/_starter/` is copied by `prep.py`; `projects/demo/` renders without a voice; `projects/face-check/` shows the mascot's four moods.
- `public/` → fonts, SFX, styles (`default/`, `my-style/`), alternative sounds, logos, and each project's `voice.wav`.
- `scripts/` → `prep.py` (voice → draft Reel), `finish.py` (render + master), `prepare_mascot.py`, `lufs.py`, plus the single steps.
- `RAW/` → voice-overs and mascot images. `Exports/` → renders.

## Mascot modes
- `character: null` → no mascot; a round accent badge with the handle's initial stands in.
- `character` + `face: {…}` → mascot without eyes/mouth; the rig draws eyes, blinks, gaze and a lip-synced mouth.
- `character` + `face: false` → mascot with its own face; it moves and bounces while talking, no lip-sync.

## Rules
- Every video starts on a white background; dark is only for short chapter beats.
- The grid stays visible; every white element on white has a visible border (`C.edge` / `C.line`).
- The mascot is a head only and always has a job on screen.
- Cut dead air. Export 1080×1920, 30 fps, −14 LUFS. Music sits ≈ 11.5 dB under the voice (`voiceLufs`).
- Every tool, app, product or brand named in the narration shows its **real logo** when the name is spoken (see the skill's logo rules). Never draw or approximate a logo; record each file's source in `public/logos/SOURCES.md`.
- Every SFX lands on a visible event. Every video ends with the follow outro.
- Never show emails, phone numbers or other private data. Never publish or upload.

## Commands
- Preview: `npx remotion studio projects/<name>/index.jsx`
- Still: `npx remotion still projects/<name>/index.jsx Reel Exports/stills/x.png --frame=90`
- Render + master: `python -I scripts/finish.py <name>` (`--draft` for a quick half-size look)
- When writing JSON from Windows PowerShell 5.1, write UTF-8 without BOM (Remotion fails on a BOM).
