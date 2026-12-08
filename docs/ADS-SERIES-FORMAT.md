# "What I'd Do If I Ran Their Ads": default format

The creator approved this on 20 Nov 2026 ("save this as the default way I want to do these videos").
**Reference episode:** `projects/uganda-airlines-13`, render `Exports/uganda-airlines-13-v03.mp4` (2:59).
Second episode built from it: `projects/ryanair-campaigns-01` (EP 4).
Every new episode starts as a copy of that project. **This is a guide, not a template** (the creator, 20 Nov 2026: "adapt it to
what we're doing"). Keep what works (the flow of beats, cards and stamps, the natural voice, the confident test matrices, under 3:00)
and adapt the rest to the brand and the angle: beats can be reordered, merged or replaced when the story needs it (Ryanair EP 4 swapped
the comeback bridge for "everyone knows it's cheap" and a new-audiences angle).

## 1. Script structure (the creator writes or approves it before any voice is made)
Send the script as numbered lines with `[placeholders]` and wait for "Go". Total length is **under 3:00**: the voice is about 173 s at most (≈ 380–400 words), plus 5.6 s of CTA and outro.

| # | Beat | Pattern (from the reference) | On screen |
|---|---|---|---|
| 1 | Hook | "This is what I'd do, if I was running **campaigns** for…" [1.6 s pause] "[Brand]." Say *campaigns*, never "paid ads". | Light carousel of brand cards spins, lands on the brand card (EP n) |
| 2 | Who they are | "Yes. [one-line identity]." | Tag + logo badge pop |
| 3 | Quick history lesson | 2–4 facts with years, ending on a punchy line ("Eighteen years away.") | Timeline card, year nodes, stamp |
| 4 | Bridge: why they need a value proposition | "And a lot changed… [3 things]. And [industry] got crazy competitive. So you can't just [walk back in]… You need to give people a reason to choose you. A strong value proposition. And think about it. Every big [category] has one." | Year counter, 3 tiles with **real logos**, crowded departures-style board, chat bubbles ("Why should I choose you?" → "A strong value proposition.") |
| 5 | Rivals' value propositions | "[Rival]? [Tagline]. Translation? [what it really means]." × 3 | Rival promise cards + the **real** product/interior photo under each |
| 6 | Their own line | "And [Brand]? [their tagline]. Beautiful… I know. But that's a postcard, not a reason to book." | Their logo card flips to a postcard, stamp |
| 7 | Their recent campaigns | "A bit too functional, a bit too corporate, a bit too safe. [What they show]. But where's [the real asset]?" | Their real banners in a grid (**blur emails/phones**), tapes, cursor clicks |
| 8 | Honest scoreboard → the turn | "[Brand] isn't going to out-[X] [Rival]. Or out-[Y] [Rival]. But here's the thing. It doesn't need to. **Because it has something these other [category] don't have.**" | Scoreboard bars + crosses; third row "Something they don't have": the big ones 0, the brand ✓ |
| 9 | Reveal + montage | "[Asset]." then 6 short items ("The mountain gorillas. The Nile. …") then "Stop selling the [product]. Start selling the reason people want to [buy] it." | Yellow accent chapter: big word, 6 photo cards; cards shrink, "Selling the flight." struck, "The reason to go." slam |
| 10 | Audiences | "And there are two completely different audiences I'd go after…" | Two audience photo cards |
| 11 | Audience 1 | "Don't start with [wrong]. Start with [right]." then, **said with confidence**: "I'd test three creatives. [A]. [B]. [C]. Against three messages. '…' '…' And, '…'. Three creatives. Three messages. Nine ads. And I'd let the data pick the winner." | Brief card (typed, struck, replaced), then a 3 × 3 **test matrix** of mocked-up ads that fills as each is named, with a scan and an EXAMPLE winner |
| 12 | Audience 2 | "Completely different story… So here, I'd test [A]. [B]. And [C]. With, '…' '…' And, '…'. Same playbook. Completely different reasons to book." | Second brief card + second 3 × 3 matrix, "SAME PLAYBOOK." stamp |
| 13 | Retarget + proof | "Then I'd retarget everyone who engaged, with the [offer]. [Concrete proof]." | Retarget card (engaged chips → their real offer banner), real map / product proof |
| 14 | Ending callback | "For [audience 1], the way to [X]. For [audience 2], the way [Y]. And after [history callback], that's a [story] worth telling." | Two passes / cards; history tag struck → new tag |
| 15 | CTA + outro | Comment keyword CTA, follow outro | `CommentCTA`, `FollowOutro` |

Campaigns are **digital only** (feed, stories, reels, banners, retargeting). No OOH or print.

## 2. Voice (natural, never robotic)
- **Default since 8 Dec 2026: the Black British voice** (`voices/black-british.wav`, energy 0.65, pace 0.45, the script defaults).
  The notes below on `voices/me.wav` describe the older approved voice used for Uganda v06 / Ryanair v05.
- **The approved voice** (creator, 21 Nov 2026: "use the voice in uganda-airlines-13-v06 for other videos"): Chatterbox in `.venv-tts`,
  reference `voices/me.wav` (cut from `RAW/real-voice/stop-wasting-your-marketing.mp3`), `--energy 0.55 --pace 0.2` (now the defaults),
  temperature 0.8, seeds 51 → 7 → 19. Read **whole sections (2–4 lines, up to ~45 words) per take**, not single lines: single-line takes
  restart the intonation every sentence and sound robotic. No pause trimming inside takes; 0.35–0.5 s between sections, 1.4 s hook spin.
- `projects/<name>/plan.json` = `[[section text, pause_after], ...]`, never phrase fragments. Put a one-word reveal ("Uganda.",
  "More of Europe.") in its own section with ~0.85 s before the next one. The slower voice reads ~2.3–2.5 words/s, so a 3:00 video
  holds about 400–410 words.
- **No time-stretch** (Rubber Band made v12 sound robotic). If the length is over budget, cut words or trim pauses.
- Write numbers and acronyms as spoken ("two thousand and one", "K L M"). Put digits that whisper prints in `numbers.json` next to the plan.
- Names the TTS misreads go in `say.json` next to the plan (spoken form only; captions keep the real spelling), e.g.
  `{"Ryanair": "Ryan air", "Jet2": "Jet two", "Chania": "Hania", "Mallorca": "Mayorka"}`.
- Never give a brand name its own one-word take ("Ryanair." alone came out as "Why go there?"): start the next line with it
  ("Ryanair. Yes. Europe's favourite airline…"). One-word reveals that are ordinary words ("Uganda.", "More of Europe.") are fine.
- Budget check after assembly: voice ≤ ~174 s. If over, first pick faster clean takes, then shorten the between-section pauses
  (never below 0.34 s, never the hook spin or the reveal), then snip whole repeated sentences out of the takes at natural gaps
  (and say which), and only then ask the creator. Do not use `--cap` on the approved voice; the creator asked for pauses, not fewer.
- Every take is checked with whisper. Re-roll any misheard line (e.g. "and KLM", "aeroglane", "add your target") and pick by ear-proxy: the clean transcript with the most unhurried duration.

```bash
.venv-tts/bin/python -I scripts/ads_series/plan_vo.py projects/<name>/plan.json RAW/<name>-raw.wav $W   # defaults = the approved voice (--energy 0.55 --pace 0.2, seeds 51,7,19)
.venv-tts/bin/python -I scripts/ads_series/gen_lines.py lines.json $W/rr 7,101,19        # re-roll / new lines, then copy the pick to $W/p{i}_{seed}.wav
.venv-tts/bin/python -I scripts/ads_series/assemble_vo.py projects/<name>/plan.json $W RAW/<name>-raw.wav --cap 0.35
cp projects/<name>/index.jsx /tmp/index.bak && python3 -I scripts/prep.py RAW/<name>-raw.wav <name> --no-cut --lang en && cp /tmp/index.bak projects/<name>/index.jsx
.venv-tts/bin/python -I scripts/ads_series/phrase_words.py projects/<name>/plan.json $W <name>
python3 -I scripts/snap_words.py public/projects/<name>/voice.wav projects/<name>/words.json projects/<name>/words.json
python3 -I scripts/ads_series/caps_from_markup.py <name>                                  # from projects/<name>/caps-markup.txt
python3 -I scripts/ads_series/cues_replay.py <name>                                       # every q() cue resolves; times for stills
NODE_PATH=$PWD/node_modules RB=<chrome-headless-shell> node scripts/ads_series/stills.cjs projects/<name>/index.jsx /tmp/st 0.3 12.0 30.5 …
python3 -I scripts/finish.py <name> && python3 -I scripts/qa_video.py Exports/<name>-vNN.mp4
```
`--cap 0.35` shortens pauses *inside* a take to 0.35 s. It is gentler than `prep.py`'s dead-air cut, which goes down to 0.07 s.
`prep.py` must run with `--no-cut` so the word timings line up with the plan.
Switch the brand first (`python3 -I scripts/use_brand.py <brand>`): the yellow chapter, caption boxes and outro use it.
Each Remotion bundle is ~0.5 GB in /tmp; `stills.cjs` / `matrix_stills.cjs` delete theirs. After `finish.py`, run
`rm -rf /tmp/remotion-webpack-bundle-*` (a full disk stops the render).
Photos: `python3 -I scripts/ads_series/commons.py search "…"` then `get <dir> name=File:…` (free licences only, credits written).
Ad mockups: `node scripts/ads_series/matrix_stills.cjs projects/<name>/matrix.jsx Exports/mockups/<ep>`.
Their real ads: use the creator's screenshots or their site (cover private data). If neither is available, show the pattern
as an illustration labelled "ILLUSTRATION OF THE PATTERN · NOT THEIR ACTUAL ADS", never as their real ads.

## 3. Look (the v4-02 style, in the brand's own colours)
- **Each episode wears the brand's own palette, never the previous episode's.** Uganda Airlines was white + black ink + red + yellow (its
  flag colours). Ryanair is the Ryanair navy field (`theme: 'brand'`) with deep-navy ink, Ryanair yellow highlights and a yellow reveal
  chapter, with no black and no red. Set the palette constants at the top of `index.jsx` (INK / accent / highlight / negative / tick) from
  the brand, and check everything that sits directly on the field still reads (labels, sticker tags, same-colour cards).
- Open on white for the carousel, bloom into the brand field from the history lesson, use the brand's second colour for the one reveal
  chapter, and finish with the white follow outro. Captions switch to light text on dark fields (see `CapsThemed`). No full-screen video.
- Everything is a card: 5–7 px ink borders, big soft shadows, rounded 30–44 px corners, `Pill`, `Tag` (rotated sticker), `Stamp`
  (red/mint outlined, slams in), typed text with a caret, marker strokes, gold highlight behind key words.
- Captions at the top (word-by-word, serif italic keywords, brand box). `StepPill` at the bottom (6 steps:
  A quick history · What changed · Find the promise · Spot the problem · Test the creative · Retarget & book).
- Motion: springy pops (BOUNCY / SOFT), small screen shakes on stamps, cards fly in from below and exit upward.
- SFX on every visible event (pops, whooshes, typing keys, ticks for counters, strike for stamps). Music: the brand synth bed
  (`MUSIC`, `voiceLufs`), mastered to −14 LUFS.
- Ends with the comment CTA and the follow outro.

## 4. Assets and honesty rules
- **Real logos only** (Simple Icons CC0 or the brand's own file), never drawn. Log each one in `public/logos/SOURCES.md`.
  Anything named in the narration shows its logo when spoken (Apple for "iPhones", OpenAI for "AI", …).
- Real photos (Wikimedia Commons etc.) with credits. Real rival interiors/products for the value-proposition beat.
- Their real ads/banners as commentary, with private data (emails, phone numbers) covered.
- Mocked-up ads (`admock.jsx` / `matrix.jsx`, 3 creatives × 3 messages per audience) are labelled **"CONCEPT · NOT A REAL AD"**.
  The matrix winner is labelled as an **example**, never a real result.
- Facts are researched and logged in `projects/<name>/SOURCES.md`. Never invent numbers, quotes or results.
- Never publish or upload anything. Never show private data.

## 5. Files in an episode
`plan.json` (voice lines + pauses), `caps-markup.txt` (caption phrasing), `index.jsx` (scenes + cues), `admock.jsx` + `matrix.jsx`
(the test-matrix ads, rendered to `Exports/mockups/<ep>/` and light copies in `public/projects/<name>/matrix/`), `SOURCES.md`.
