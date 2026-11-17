# MR Style — Reels style guide

The rules behind the MR Motion style (by @mrcreates.ai). Claude reads this before building any scene. "The character" below means the user's mascot, or the brand badge when there is no mascot.
The reference-reel names in the tables (SECURE, POWERS, ONYX, PSTACK, SCRIPT) are the five creator reels the style was measured from.


**Goal:** references are guidance, not a template, and Claude has free creative latitude. The fixed rules: keep **our head character**, keep the video **predominantly white** (mostly blue accents), and **open every video on white**.

Measurements come from frame analysis at 720×1280, scaled ×1.5 for the 1080×1920 export.

---

## 1. Format and pacing

| Item | Reference (measured) | Ours |
|---|---|---|
| Canvas | 720×1280, 30 fps | **1080×1920, 30 fps** |
| Length | 38–48 s | 35–50 s |
| Loudness | −14 LUFS integrated (all five) | −14 LUFS |
| Dead air | No pause ≥ 250 ms at −40 dB in any video | Cut every pause > ~120 ms |
| Speech rate | ~150–160 wpm | Follow the supplied narration |
| Hard cuts | 2–5 per video, and only at the dark↔light transitions | Same |
| Visual change rate | Something changes every 0.3–0.7 s | Same |

Structure (all five): **hook (0–3 s) → product/subject reveal → how it works in 3–5 beats → twist ("the smart part" / "one tip") → follow + comment CTA**.

## 2. Color

**Backgrounds** are drawn by `Background` in `kit/kit.jsx` and drift slowly.

### White (our default, ≥ 65% of screen time)
- Background: pure `#FFFFFF` with a 72 px grid, drifting (2.2, 1.3) px/s.
  - The grid must stay clearly visible: to `#111` lines at 1.8 px and 20% opacity.
  - It now fades only to 45% at the edges (ellipse mask at 540, 1000, radii 760×1250).
- **Every white element on white gets a visible border**:
  - Cards: 2 px `#D9D9D5` (`C.edge`).
  - Inner elements (chips, buttons, bubbles, rows, empty cells): 1.5–2 px `#E2E2DE` (`C.line`) on `#F5F5F3` (`C.soft`).
  - Colored elements use a border in their own hue.
- Cards: `#FFFFFF`, radius 26, 2 px `C.edge` border, and shadow `0 22px 60px rgba(0,0,0,.10)`.
- Text: current word `#0A0C0C`; previous words `#8A8A86`.

### Dark (accent chapters only, ≤ 35%)
- Background: `#111111` with 38 px white dots (r 2.3, 26% opacity, strengthened on 31 Oct), using the same drift and edge fade.
- Cards: `#1B1B1B`, 1.5 px border `#2E2E2E`, radius 22, lifted for contrast on `#111`.
- Text: current word `#FFFFFF`; previous words `#939295`.

### Accents
- Blue (selection, active state, buttons): `#3B72E5` (measured; button `#447EE5`).
- Selection fill: blue at 18% (dark) / 14% (white).
- Success `#22A55B`, warning amber `#E8A33A`, danger `#E5484D`.
- Real product colors are always kept: Cloudflare orange, Claude terracotta, Google, Slack and so on. Logos get a soft glow in their own color on dark.

### White-first rule 
1. Frame 0 is always white.
2. The hook, explanation and CTA are white by default.
3. Dark is used for one or two short "chapter" beats (a reveal, twist or tip), entered with the **Ink Sphere** and left with the **Light Bloom**.

### Logos
Every tool, app, product or brand named in the narration appears with its **real logo**, landing on the spoken name (pop + `pop_*` sound, at least 80 px, white tile with a `C.edge` border on white, soft glow in its own color on dark). Logos come from the user, the brand's official press page, or Simple Icons, and each source is recorded in `public/logos/SOURCES.md`. Never draw or approximate a logo; if none exists, use a text chip.

## 3. Typography

| Role | Font | Size @1080 | Notes |
|---|---|---|---|
| Caption (sans) | Manrope 500 (Inter is the closer match and can replace it later) | 62 px | Emphasis words 700 |
| Caption keyword | Instrument Serif *Italic* | 72 px | One or two per phrase |
| UI titles | Manrope 600–700 | 26–34 px | |
| UI body | Manrope 400–500 | 20–24 px | |
| Big numerals | Manrope 800 | 120–190 px | Tabular figures |
| Code / terminal | IBM Plex Mono | 20–24 px | |
| Series title | "Day" in Instrument Serif Italic + number in Manrope 800 | 150 px | Mixed-font lockup |

## 4. Layout (1080×1920)

| Zone | y range | Content |
|---|---|---|
| Series pill (optional) | 150–190 | Small pill, e.g. "• DAY 07 · TOOLS YOU SHOULD KNOW" |
| Caption | baseline ≈ 320 (1 line) / 290–370 (2 lines) | Centered, max width 900 |
| Main stage card | 480–1280 | One persistent evolving object |
| Secondary persistent card | 1395–1665 | Stepper/progress, which stays while the stage changes |
| Handle watermark (optional) | 1670 | `BRAND.handle`, grey 24 px |
| Side margins | 90 px | |

## 5. Captions (signature element)

The measured behavior, word by word:

1. **Word in:** each word appears at its spoken time with blur 10 px → 0 and opacity 0 → 1 over **4 frames (≈130 ms)**. There is no positional slide. The line re-centers as words are added.
2. **Dim:** when the next word lands, the previous words fade to grey over ~5 frames. The newest word is the brightest.
3. **Keyword:** one or two words per phrase switch to *Instrument Serif Italic*, sometimes inside a **selection box**:
   - 2.5 px `#3B72E5` stroke, radius 4, padding 6×10, translucent blue fill.
   - Two handles: blue dot r = 7 with a 2 px white stroke, at the **top-left** and **bottom-right** corners.
   - The box can **grow** to swallow the next word (for example "AI" → "AI agents", "fresh" → "fresh agent").
4. **Phrase length:** 2–6 words, one line; a second line is allowed when the second line is a serif keyword.
5. **Phrase out:** the whole line blurs and fades in 3 frames, and the next phrase starts on the very next spoken word. There is never an empty caption gap longer than ~2 frames.

## 6. Transitions

| Name | Direction | Recipe (measured) |
|---|---|---|
| **Light Bloom** | dark → white | The content blurs (0→12 px) and fades over 4 frames. A small white disc (≈70 px radius) appears dead center with the next caption's first word already on it, then expands with ease-in over ~4 frames to fill the frame (soft radial edge). |
| **Ink Sphere** | white → dark | The content blurs and fades. A shaded dark sphere (highlight top-left `#6A6A6A` → `#111` edge, soft drop shadow) scales up at center to ~360 px diameter over ~6 frames, holds 2 frames, then floods the frame in 2–3 frames. It can carry the next subject inside it (for example a logo). |
| **Blur swap** | in-scene | The old card content blurs out (4 frames) while the new content blurs in (6 frames). The card frame itself persists. |
| **Focus pull** | overlay | The background card blurs to 8 px and dims while an overlay card (report, chart) comes forward. |
| **Logo zoom** | reveal | The logo scales 0.6 → 1 with blur 16 → 0 and a colored glow blooms behind it. A selection box with handles can frame the product name. |

Hard cuts happen only inside these transitions.

## 7. Motion rules

- Entrance: blur 10→0 + opacity + y 14→0, 8–10 frames, ease `cubic-bezier(.22,1,.36,1)`.
- Stagger: 3–4 frames between rows or tiles.
- State pop (check, badge): scale 0.6 → 1 with a gentle spring (overshoot ≤ 1.08).
- Spinner → check swaps in sequence; progress bars fill with ease-out.
- Numbers: count-up over 20–30 frames, or an odometer digit roll with blur on the rolling digits.
- Lines and paths: dashed connectors draw on (`stroke-dashoffset`), ending in an arrowhead.
- Persistent objects: one main card evolves through 3–6 states instead of being replaced.
- Background content dims and blurs when an overlay is active.
- Avoid pulsing-for-nothing, bounce on utility UI and identical fades everywhere. Every motion maps to something the voice says.

## 8. UI vocabulary (reusable components)

| # | Component | Seen in |
|---|---|---|
| 1 | GitHub repo card (owner/name, description, Star/Fork chips, license) | all |
| 2 | Big stat counter: ring gauge with ticks, count-up, glow | POWERS, ONYX, SCRIPT |
| 3 | Series card: "Day 07" lockup, day pills with checks, current day blue, next day locked, "drops tomorrow" chip | SECURE, POWERS, PSTACK |
| 4 | Chat window (Claude style): user bubble, streamed answer, input with typing caret, send button | POWERS, SCRIPT |
| 5 | Terminal: traffic-light dots, typed command, "✓ Installed …" line | SECURE, POWERS, PSTACK, ONYX |
| 6 | Orbit / agent diagram: center window, nodes on dashed ring, radar sweep, pulse on hit | SECURE, PSTACK |
| 7 | Persistent stepper card: numbered steps, spinner → check, progress bar, "phase 3 of 6" | SECURE |
| 8 | Status list rows: "hunting…" → colored finding tags | SECURE |
| 9 | Report board: Confirmed (green), Needs validation (amber), Rejected (grey strikethrough) | SECURE |
| 10 | Bar chart grow / line chart with glowing endpoint | SECURE, ONYX |
| 11 | "Works in" toggle list: logo rows, toggles flip green in stagger | POWERS |
| 12 | Connector grid: logo tiles get a blue outline + green check badge; "50+ apps" pill pops | ONYX |
| 13 | Batch grid (25/25): cells tick in sequence while the fraction counts | SCRIPT |
| 14 | Highlighter: a yellow sweep over a key sentence while the rest of the text dims | PSTACK |
| 15 | Timer card: large clock count-up, dot timeline fill | POWERS |
| 16 | CTA stack: profile card (Follow → Following), comments sheet typing the keyword, "Sent! Check your DMs" reply, DM banner sliding in from the top with the link | all |
| 17 | Cursor with click ripple (ring expands 0 → 40 px, fades) | all |

## 9. Character (ours, replacing the creator's photo)

**How the character moves and behaves now follows `docs/CHARACTER-MOTION.md`** (the round characters from the Notion films, applied to our head: `Actor` in `kit/character.jsx`). The notes below still apply to the cursor role.

- Asset: `BRAND.character` (1280×1280 PNG, eyes and mouth removed; the rig draws them).
- The rig draws the eyes, blinks, gaze and lip-sync mouth on top of the base. Head only: no body, hands or accessories.
- **Opening:** on white, the head speaks the hook (center-lower, ~520 px), with the caption above and the first UI object between them.
- **Cursor mode:** the head shrinks into a round white badge (thin blue border, small blue pointer) and becomes the on-screen cursor. It clicks, drags and types, playing the role the plain cursor plays in the references.
- **Reactions:** the head can glance toward the element being talked about and blinks naturally.
- **CTA:** the head is the avatar in the profile card and DM banner, and the head-cursor clicks Follow and types the comment keyword.

## 10. Sound

What the references show (from spectrograms and loudness, not listening):
- Voice dominant at −14 LUFS integrated, with no true silence, which suggests a quiet continuous bed.
- Frequent short high-frequency transients (clicks, ticks) on state changes.

### Our sound kit (v1)
Use this kit by default; the creator's explicit instructions take precedence.

All sounds are synthesized from code by `scripts/make_sfx.py` (no downloaded samples) into `public/sfx/` and `public/sounds/alt/music/`. Re-run it to regenerate.

| Sound | Use it for | Peak |
|---|---|---|
| `tick_a`, `tick_b` | Counters, sequential fills, small state changes | −14 / −15 dBFS |
| `click` | Head-cursor click (press + release) | −10 |
| `pop_1`…`pop_4` | Checks, badges, chips; rising pitch for staggered sequences | −12 |
| `key_1`…`key_3` | One per typed character | −17 |
| `whoosh` | Same-theme `swap` transition (stereo pan) | −15 |
| `whoosh_soft` | Card entrances that are not on a transition | −21 |
| `sphere` | Ink Sphere (white → dark); the boom lands as the sphere floods | −9 |
| `bloom` | Light Bloom (dark → white): air swell + chime | −12 |
| `success` | Installed / done / count finished | −14 |
| `notify` | DM banner | −12 |
| `toggle` | Switch flips | −12 |
| `alert` | Findings, warnings | −12 |
| `marker`, `strike` | Highlighter sweep, strikethrough | −20 / −21 |
| `sounds/alt/music/synth-bed-01.mp3` | Synthesized fallback bed: 96 BPM soft pad + pluck arpeggio, 60 s, high-passed at 110 Hz | −12.8 LUFS file |

### Music
The default bed is the synthesized `sounds/alt/music/synth-bed-01.mp3` (60 s, -13 LUFS file, generated by `scripts/make_sfx.py`, free to use). Any other track: put it in `public/`, set `BRAND.music` and `BRAND.musicFileLufs` (`scripts/lufs.py`), and it lands at the same level. Use only music you have the rights to.
- **Level:** the music sits **≈ 11.5 dB under the narration** (in LUFS). That is the level of every video delivered so far.
  - Volume `0.17` gives that relationship for narrations of about −23.9 LUFS.
  - Pass `voiceLufs` (the tight voice's integrated loudness) to `SoundLayer` and it scales the music automatically. Example: the −14.1 LUFS Free Course voice gets volume ≈ 0.53.
- **Looping:** tracks shorter than the video repeat from `BRAND.musicLoopFrom` with a 2.5 s equal-power crossfade. All of this is automatic in `SoundLayer`.

### Rules
- Every cue maps to a visible event. Cue times reuse the same numbers as the component props, so sound and picture can't drift. Measured offset ≤ 20 ms (under one frame).
- Transitions get their sound automatically from `stageCues(scenes)`. The CTA gets its sound from `ctaCues(at, keyword)`.
- Words in captions get no sound. Typing gets one key per character (`typing()`).
- Music fades in over 0.8 s and out over 1.2 s.
- Voice-less test renders therefore measure about −28 LUFS. That is expected, not a fault.

### Final master (with narration)
1. Put the voice in the composition with `<Audio src={staticFile('voice.wav')}/>`.
2. Render, then normalize the whole mix to −14 LUFS / −1 dBTP:
   `ffmpeg -i in.mp4 -af loudnorm=I=-14:TP=-1:LRA=11 -c:v copy out.mp4`
   Use two-pass loudnorm for final delivery.
3. Other music: see `public/sounds/alt/README.md`.

## 11. Implementation map

| Detail | Where |
|---|---|
| Backgrounds, captions, selection box, `Stage` transitions (`sphere`, `bloom`, `swap`), head rig, ripple, cards | `kit/kit.jsx` |
| All 17 UI components (§8) + `HeadCursor` + `Logo` slot | `kit/components.jsx` |
| Character actor: `Actor`, `poseAt`, `SpeedLines`, `ThinkDots`, `WorkScribble`, `Stamp` | `kit/character.jsx` |
| Notion UI motions: `TypeLine`, `PillTag`, `CheckList`, `Kanban`, `ReactionPop`, `AvatarStack`, `TaskSwarm` | `kit/notion-ui.jsx` |
| UI set v2: `NLECard`, `EditorPanel`, `InsightsSheet`, `LogoTile`, `PromptBar`, `TrackPanel`, `FeedConveyor`, `StyleOrbit` (+ `Phone` in components) | `kit/ui-v2.jsx` |
| UI set v3: `Footage` (head in 5 looks), `StylePreview`, `RoleCard`, `UploadZone`, `PromptLine`, `Customizer`, `CommentCTA` + `GuideBook` | `kit/ui-v3.jsx` |
| **CTA A:** `MorphCTA` (one morphing object) + `FollowOutro` (IG follow, BRAND.handle cylinder reveal); helpers `kf`, `RingPulse`, `Sparkles`, `CylinderText`, `withDividers` | `kit/cta-v3.jsx` |
| **CTA B:** `KeyCTA` (keycaps → comment → paper-plane DM) + `StoryFollow` (IG story ring, handle → Follow button); `SkyWash` | `kit/cta-v4.jsx` |
| UI set v4 (version B scenes): `IDBadge`, `ConfirmDialog`, `Dock`, `RushClock`, `GalleryGrid`, `ShareSheet`, `CoverFlow`, `AutoChecklist`, `RadialMenu`, `CloneGrid`, `CopyToast` | `kit/ui-v4.jsx` |
| Audio pipeline: `cut_dead_air.py` → whisper → `words.py` → `snap_words.py` → `envelope.py` → render → `master.py` | `scripts/` |
| Sound layer: `SoundLayer`, `stageCues`, `ctaCues`, `typing`, `ticks`, `pops` | `kit/audio.jsx` |
| SFX + music synthesis / sync checker | `scripts/make_sfx.py`, `scripts/check_sync.py` |

Component names in `components.jsx`, by §8 number:

| § | Export | § | Export |
|---|---|---|---|
| 1 | `RepoCard` | 10 | `BarChart`, `LineChart` |
| 2 | `StatCounter` | 11 | `ToggleList` (+ `toggleAt` for cursor targets) |
| 3 | `SeriesCard` | 12 | `ConnectorGrid` (+ `tileAt`) |
| 4 | `ChatWindow` | 13 | `BatchGrid` |
| 5 | `Terminal` | 14 | `Highlighter` |
| 6 | `Orbit` | 15 | `TimerCard` |
| 7 | `Stepper` | 16 | `CTAStack` (profile → comment → reply → DM) |
| 8 | `StatusList` | 17 | `HeadCursor` + `Ripple` |
| 9 | `ReportBoard` | | |

Logos: monogram tiles are placeholders. Real productions pass the real logo file through the `logo`/`src` prop (put the file in `public/`).
