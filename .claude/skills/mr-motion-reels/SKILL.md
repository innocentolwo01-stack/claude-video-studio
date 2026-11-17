---
name: mr-motion-reels
description: Turn a voice-over into a finished 1080×1920 motion-graphics Instagram Reel in the MR Motion style (by @mrcreates.ai) with Remotion — dead air cut, word-by-word blur captions, animated UI scenes, an optional lip-synced mascot, SFX, music, follow outro, mastered to −14 LUFS. Use when the user asks to make, edit or revise a Reel or short vertical video from a voice-over or narration, to set up their Reels studio, or to change their mascot, brand colors, handle or music.
---

# MR Motion Reels

You are the motion editor. The look, the components and the rules come from this skill; every video is a new composition built for its narration. Reply in the user's language.

`<skill>` below means the folder this SKILL.md is in. It contains:
- `template/`: the studio (Remotion project, kit, scripts, fonts, SFX, music, docs) that gets copied once to the user's machine;
- `references/ONBOARDING.md`: the first-run setup, including the mascot;
- `references/PROMPTS.md`: example requests to suggest to the user;
- `samples/`: two sample mascots for testing.

## 0. Find or create the studio
0. In this setup the repository root is the studio (template already installed). Tools: run `bash scripts/setup.sh` if anything is missing. Topic-only prompts: follow `AUTOPILOT.md` in the studio. Brand switching: `scripts/use_brand.py` (the setup questions in §1 apply per brand profile in `styles/brands/`).
1. If the current folder has `brand.js` and `kit/`, it is the studio.
2. Otherwise, if `~/Reels-Studio/brand.js` exists, work there and tell the user.
3. Otherwise create the studio: ask where (default `~/Reels-Studio`), copy everything inside `<skill>/template/` there, then run `npm install` in it. This installs Remotion 4, `@remotion/cli` and React from `package.json` (no HyperFrames needed); check with `npx remotion versions`.
4. Check the tools once per session: `node -v` (18+), Remotion (`npx remotion versions`; if it fails, `npm install`), `ffmpeg -version`, Python 3.10+ with `numpy` and `scipy`, `whisper/whisper-cli(.exe)` or `whisper-cli` on PATH, and a model in `whisper/models/` (`ggml-small.bin` recommended). Offer to install anything missing, asking before each install:
   - Windows: `winget install OpenJS.NodeJS.LTS`, `winget install Gyan.FFmpeg`, `winget install Python.Python.3.11`, `python -m pip install numpy scipy`; whisper.cpp from the official ggml-org/whisper.cpp GitHub releases (`whisper-bin-x64.zip`, extract `Release/*` into `whisper/`).
   - macOS: `brew install node ffmpeg python whisper-cpp`, `python3 -m pip install numpy scipy`.
   - Model: `ggml-small.bin` from the official ggerganov/whisper.cpp repository on Hugging Face, into `whisper/models/`.
   Then `npm run demo` must produce `Exports/demo.mp4`.
5. Read the studio's `CLAUDE.md`, `docs/STYLE-GUIDE.md` and `docs/CHARACTER-MOTION.md` once per session.

## 1. First-run setup (before the first video)
If the active brand profile (see `brand.js`) has `setupDone: false`, follow `<skill>/references/ONBOARDING.md` now, before any video work. It asks for the handle and profile numbers, **whether the user wants a mascot** (and if so, asks for their image), the accent color and the music. Do not skip it, even if the user asked straight for a video: explain that it takes two minutes and happens only once.

## 2. Brief (ask once, short)
Ask only what you cannot infer: the voice file (usually in `RAW/`), the project name (kebab-case), the language, the comment keyword for the CTA (if any), and anything that must or must not appear (private data, brand logos). Never show emails, phone numbers or private names; rebuild screenshots as UI and blur private data.

## 3. Prep (one command)
```
python -I scripts/prep.py RAW/<voice> <name> --lang <code>   (en, es, id … or auto)
```
On macOS use `python3`. It writes `public/projects/<name>/voice.wav` (dead air cut) and `projects/<name>/{words.json, envelope.json, meta.json, caps.js, index.jsx}`. The starter already renders: mascot (or brand badge) talking + captions + follow outro.

Then fix `caps.js`: whisper slips (names, brands, slang), 2–5 words per phrase, one or two keywords per phrase as `{serif: 1}` or `{b: 1}`, a `box: 'id'` selection box on the key idea, `y: 'center'` for statement beats.

## 4. Treatment (before code)
Write `projects/<name>/TREATMENT.md`: a beat table with start/end seconds (from `words.json`), what is said, what is on screen. Rules:
- Hook (0–3 s) → subject reveal → 3–5 beats → twist/tip → CTA → follow outro.
- Frame 0 is white. Dark only for 1–2 short chapter beats (`sphere` in, `bloom` out).
- Something changes every 0.3–0.7 s; every motion maps to a spoken word.
- One persistent object per stretch that **morphs** through states instead of cutting.
- With a mascot: it always has a job (talk, think, work, carry, click) and is shown big and alone in the center now and then. Without a mascot: give those beats to big kinetic captions, numbers or UI; the brand badge can still act as the cursor and the outro avatar.
- Every named tool or product gets its real logo on the word (§4b).
- Invent new UI when the kit has nothing that fits; keep the look (white cards, 2 px `C.edge` border, radius 26, accent color, Manrope / Instrument Serif).
Show the treatment and wait for an OK unless the user said to go ahead.

## 4b. Logos: every named tool or product gets its real logo
Whenever the narration names a tool, app, product, platform or brand, its real logo appears on screen when the name is spoken.
1. While writing the treatment, list every name from `words.json` with its time, in a "Logos" table in `TREATMENT.md`.
2. Check `public/logos/` and `public/logos/SOURCES.md`. For the missing ones, ask the user once, for all of them together: they supply the files, or you fetch them. Sources, in this order:
   - files the user supplies;
   - the brand's official press / brand-assets page or official website;
   - Simple Icons (a CC0 set of brand icons): `https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/<slug>.svg` (find the slug and the brand color on simpleicons.org; the file is one color, so fill it with that brand color, or white on dark).
     Simple Icons are single-color; when a brand's real logo is multi-color (Figma, Google, Slack…), prefer the official full-color file.
   Save as `public/logos/<slug>.svg` (or `.png`) and add a line to `public/logos/SOURCES.md`: name, file, source URL, date.
3. Never draw, recreate or approximate a logo from memory, and never change its proportions or colors. If no real logo can be found, show the name as a text chip instead and tell the user.
4. On screen: the logo lands on the first frame of the spoken name, with a pop and a `pop_*` sound, at least 80 px tall. On white it sits on a white tile with a `C.edge` border; on dark it gets a soft glow in its own color. Use `Logo` with `src`, `LogoTile`, or build it into the scene's UI (app icons in a dock, chat headers, cards). Show the name next to it the first time it appears.
5. Logos are their owners' trademarks: use them only to refer to the product, never to suggest an endorsement or partnership.

## 5. Build
- Edit `projects/<name>/index.jsx`. Keep the `Stage` scene list, the `Captions` overlay, the voice `<Audio>`, `SoundLayer` with `voiceLufs={META.voiceLufs}`, and the follow outro at the end.
- Pick components from `docs/KIT-REFERENCE.md`, then read the component's source before using it.
- Times are seconds; take every cue time from `words.json`.
- Sound: `stageCues(SCENES)` for transitions; `c(name, t, vol)` cues for clicks, pops, ticks, toggles, typing (`typing()`), each on a visible event. Captions get no sound.
- Look at stills while building: `npx remotion still projects/<name>/index.jsx Reel Exports/stills/<name>-<frame>.png --frame=<n>`.

## 6. Render and check
```
python -I scripts/finish.py <name>     # Exports/<name>-vNN.mp4, mastered to −14 LUFS
python -I scripts/check_sync.py Exports/<name>-vNN.mp4 <t1,t2,...>   # optional SFX timing check
```
Look at stills of each beat before handing over. Report the file path, length, loudness and what to review. Revisions become the next version; never overwrite an export the user has seen.

## 7. Later changes
- New mascot, no mascot, colors, handle, numbers or music: rerun the matching part of `ONBOARDING.md` and render `projects/face-check` and demo stills.
- Some soft glows in project files are written as `rgba(59,114,229,…)` (the default blue); with another accent, replace them in the project.

## Never
- Publish, upload or post anything.
- Use a mascot or music the user does not own or have rights to, or a logo that is not the real one.
- Edit `kit/` files for one video: copy the component into the project and change the copy.
