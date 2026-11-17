# Design: Vox Collage style + style registry

Date: 2026-11-17 · Status: draft for approval

## Intent and why
The studio makes Instagram/TikTok reels from one prompt in the **MR Motion** style (white grid, UI cards, blur captions).
The user also wants a second, switchable look: the **Vox paper-collage** style of their references (torn paper, halftone,
bold condensed headlines on yellow tape, photo/illustration cutouts, brand-coloured backgrounds), used first for a series
like **"If I Ran ___'s Ads"** (Uganda Airlines, Ryanair). MR Motion stays exactly as purchased.

Styles must be a first-class, extensible concept: the future control panel has a **Style** picker listing every installed
style, and adding a style later means adding one folder.

Budget: **$0 per reel.** No paid image/video generation.

## Goals
1. A `vox-reels` skill that turns one prompt into a finished 1080×1920 reel in the Vox collage look, reusing the existing
   pipeline (script persona, cloned voice, whisper alignment, captions, SFX, music bed, −14 LUFS master, brand profiles,
   autopilot, QA).
2. Two picture sources for Vox:
   - **Free / automatic (default):** everything drawn in code (torn paper, halftone, type, real logos, maps, charts, stamps,
     marker annotations) plus **freely licensed photos** fetched from Wikimedia Commons / Openverse and cut out locally.
   - **Bring-your-own images:** Claude writes one ChatGPT image prompt per shot (shared style key, 9:16); the user generates
     them in ChatGPT and uploads them; Claude cuts them into layers and animates them.
3. A **style registry** that the autopilot (and later the control panel) reads: request = **style + brand + voice + idea**.

## Non-goals
- The control panel itself (separate design; it will read the registry defined here).
- Publishing/scheduling, analytics, ads (later stages).
- Paid AI image/video modes. (The registry must not prevent adding one later as another source or style.)
- Changing the purchased MR Motion skill or `kit/`.

## Anti-goals (failure even if it "works")
- Looks like a generic infographic or a moving PowerPoint: flat boxes, smooth corporate easing, one line moving across a screen.
- Fake or redrawn logos; photos without a clear licence; AI-generated likenesses of real people.
- Invented facts, numbers or quotes on screen.
- A Vox reel that could belong to any brand (the brand's colours/objects must dominate).

## Constraints
- Runs in Claude Code cloud sessions (this repo, environment `claude-video-studio`) and on the user's Mac.
- Network allowlist: add `commons.wikimedia.org`, `upload.wikimedia.org`, `api.openverse.org` (+ its image hosts as needed).
- Remotion 4, 1080×1920, 30 fps; renders ≈ 1 min per 20 s on this machine.
- Licence of the MR skill: repo stays private; the new skill is original work and must not copy MR's kit code wholesale
  (importing shared pipeline pieces from the studio is fine).
- Real brands appear only referentially; ad mockups carry a small "Concept · not affiliated with <brand>" tag.

## Approaches considered
| Approach | Trade-off | Decision |
|---|---|---|
| **New Remotion kit + skill in the same studio repo** | Reuses voice/caption/sound/master pipeline and brands; one repo to pull | **Chosen** |
| Single HTML/canvas file per video (as in the `vox-explainer` skill) | Self-contained, but rebuilds captions, voice sync, SFX and mastering from scratch | Rejected |
| AI collage posters animated by an AI video model (`vox-director`, Higgsfield) | Richest motion, but $5–15/reel and less control | Rejected (budget) |
| AI collage images via OpenAI API (~$1/reel) | Closest to references automatically | Deferred; ChatGPT manual images cover it at $0 |

## Design

### 1. Style registry — `video-styles/`
(`styles/` already holds MR brand profiles, so the registry gets its own name.)
```
video-styles/
  mr-motion/style.json        -> skill: mr-motion-reels, kit: kit/
  vox-collage/style.json      -> skill: vox-reels,       kit: kit-vox/
  <future-style>/style.json
```
`style.json` fields: `id`, `name`, `description`, `skill`, `kit`, `preview` (a still PNG in the same folder),
`imageSources` (e.g. `["free", "byo"]`), `defaultLength`, `formats` (e.g. series formats it supports), `status`.
`scripts/styles.py list` prints them; the autopilot resolves the requested style (default `mr-motion`) and follows that
style's skill. A `projects/<name>/meta.json` gains `style`, `brand`, `voice`, `imageSource`.

### 2. `vox-reels` skill — `.claude/skills/vox-reels/`
Same shape as `mr-motion-reels`: SKILL.md (workflow), references (series format, shot types, ChatGPT prompt template,
image-source rules), and it uses the shared studio scripts (`voice_clone.py`, `prep.py`, `finish.py`, `qa_video.py`,
`use_brand.py`). Per-brand Vox palette lives in the brand profile (`vox: {primary, secondary, paper, ink, accent}`),
sourced from the brand's official site (source logged).

### 3. Vox kit — `kit-vox/`
Original components, all frame-deterministic, motion **stepped on twos** with small overshoot:
- Surfaces: `PaperBg` (brand colour field + grain + halftone + edge vignette), `TornCard` (SVG torn edge, hard shadow,
  optional tape), `Tape`, `Stamp` ("GROUNDED"), `Halftone`, `NewsprintClip`.
- Type: `TapeHeadline` (condensed bold on torn yellow strip, slide/stack in), `Subhead`, `MarkerNote` (hand-drawn circle,
  arrow, underline that draw on).
- Media: `Cutout` (photo/PNG with paper border + shadow, parallax drift), `LayeredImage` (BYO image split into 2–4 depth
  layers for parallax), `LogoTile` (real logo filling its card).
- Info: `YearCards` (date chip flip timeline), `Counter`, `BarRace`/`LineGrow` in paper style, `MapPins`, `PhoneMockup`,
  `BillboardMockup`, `PosterMockup` (ad-mockup reveals), `Checklist` (marker ticks).
- Transitions: `TearReveal`, `PaperWipe`, `TapeSlap`.
- Captions: `VoxCaptions` — word-timed, condensed type on a dark/paper strip (not MR's blur captions).
- Series marks: title card, lower third, end slate (brand-coloured each episode).
- Fonts: free condensed display (e.g. Anton or Bebas Neue, OFL) + a clean sans + a marker font, bundled in `public/fonts/`.

### 4. Series format "If I Ran ___'s Ads" (default Vox format)
Hook card (0–3 s) → the brand's story (timeline / numbers) → what they get wrong → "what I'd do" (2–3 ideas) →
ad-mockup reveal → CTA + end slate. 35–60 s. Persona and humour rules from `docs/VOICE-AND-PERSONA.md`; facts sourced in
`projects/<name>/SOURCES.md`.

### 5. Picture sources
- **free:** `scripts/fetch_photos.py "<query>" --n 6` searches Wikimedia Commons/Openverse for CC0/CC-BY/CC-BY-SA images,
  downloads to `public/projects/<name>/photos/`, records title/author/licence/URL in `SOURCES.md` (attribution also in the
  Instagram caption). Background removal for cutouts with a local model (`rembg`, CPU) into the TTS venv.
- **byo:** the run pauses after the script with `projects/<name>/IMAGE-PROMPTS.md` (one prompt per shot, shared style key,
  "9:16 vertical", no real people's faces, no logos baked in — logos are added in code). User uploads images to
  `RAW/<name>/images/shot-NN.png`; "continue <name>" resumes. Text in images is ignored; headlines are set in code.

### 6. Autopilot changes
`AUTOPILOT.md`: resolve style first (`video-styles/`), then follow that style's skill; defaults table gets `Style`
(default `mr-motion` unless the prompt says "vox") and `Image source` (default `free`).

## Calls made while reviewing (correct any of these)
- **Brand vs subject.** The *brand* is the account posting (handle, CTA, end slate, voice). The *subject* is the company
  the episode is about (Uganda Airlines): its colours drive the Vox palette and its logo/objects fill the collage.
  `meta.json` gets `subject: {name, primary, secondary, logo, colourSource}`; with no subject, the brand profile's `vox`
  palette is used, else the default (red #B8312A, cream #F1E6D0, paper #FBF7EE, navy #14213D, yellow #F2C230).
- **Two Vox formats:** "If I Ran ___'s Ads" (above) and a plain **explainer** ("How Ryanair changed flying":
  hook → mechanism in 3–4 beats → evidence/numbers → criticism → big question → CTA).
- **No mascot** in Vox (faceless, like the references); the brand badge appears only in the end slate.
- **Length** 40–55 s; **format** 9:16 only for now.
- **Real people:** only via properly licensed photos (e.g. Wikimedia), in editorial context, never AI-generated likenesses.

## Left to the builder
Component APIs and file layout inside `kit-vox/`; exact fonts (OFL only); torn-edge generation method; how to split BYO
images into layers (luminance/segmentation heuristics are fine); photo search ranking; stills checks per shot.

## Acceptance
- `video-styles/` lists two styles; `scripts/styles.py list` prints them.
- One free-mode Vox reel ("If I Ran Uganda Airlines' Ads", 35–45 s) renders end to end from one prompt with the cloned
  voice, passes `qa_video.py`, and its stills show torn paper, halftone, tape headlines, real logos and at least two
  licensed photo cutouts.
- The same project re-rendered with 3 user-supplied images in byo mode.
- MR Motion test reel still renders unchanged.
