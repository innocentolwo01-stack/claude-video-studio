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
| Voice | Higgsfield `seed_audio`, preset voice **`f1373f24-3b96-433f-9a68-e595810ef608`** (`voice_type: preset`) |
| Fallback voice | free local Piper `en_US-ryan-high` via `scripts/voice.py` |
| Comment keyword | the one in the prompt; otherwise none (follow CTA only) |
| Project name | kebab-case from the topic + `-01` (bump if it exists) |
| Treatment | write it, don't wait for approval |

## Steps
1. **Brand.** `python -I scripts/use_brand.py <brand>` (or keep the active one). Note it in `TREATMENT.md`.
2. **Script.** Write `projects/<name>/script.txt` following `references/PROMPTS.md` #1: hook in the first 3 s
   (counter-intuitive claim, number, or common mistake) → what it is → 3 points → one "best part" tip →
   "Follow for more" + comment-keyword CTA. Short sentences, one idea each, no emojis, nothing that can't be shown.
   Spell numbers and brand names the way they should be **spoken** (TTS reads text literally).
   Every sentence must map to something animatable (`PROMPTS.md` #8).
3. **Voice.**
   - Preflight: `generate_audio` with `get_cost: true` (model `seed_audio`, the default voice). Check `balance`.
   - If credits ≥ cost: generate, wait with `jobs_wait`, download the result URL with `curl` to `RAW/<name>.mp3`.
     If `unlim_choice` comes back, ask the user once which balance to use.
   - If not enough credits, or Higgsfield is unavailable: `python -I scripts/voice.py projects/<name>/script.txt RAW/<name>.wav`
     and tell the user the free voice was used (and why).
4. **Prep.** `python3 -I scripts/prep.py RAW/<voice file> <name> --lang en`. Because the script text is known,
   fix `caps.js` against `script.txt` (exact spelling/punctuation), then style keywords.
5. **Treatment, logos, build, render** — skill sections 4–6, unchanged. Fetch missing logos yourself from Simple Icons
   (allowed host `cdn.jsdelivr.net`) or the brand's official site without asking, and record each in `public/logos/SOURCES.md`;
   fall back to a text chip if no real logo exists.
6. **Check.** Look at a still from every beat before handing over (`npx remotion still …`). Fix overlaps, empty frames,
   text running off-screen, and anything the style guide forbids. Re-render.
7. **Deliver.** Send the mastered `Exports/<name>-vNN.mp4` to the user (SendUserFile, display `render`), plus a cover still
   at the hook frame and a ready-to-paste Instagram caption with 5 hashtags. Report length, loudness, voice used.
8. **Save.** Commit the project source (`projects/<name>/`, `public/projects/<name>/voice.wav`, new logos, brand
   changes) and push. Renders in `Exports/` are not committed (too large) — the user gets them directly.

## Never
- Post or upload anything to Instagram or anywhere else.
- Spend more than one reel's worth of Higgsfield credits per prompt without asking (re-generating a voice counts).
- Make the repo public: the MR Motion Reels license forbids sharing the skill.
