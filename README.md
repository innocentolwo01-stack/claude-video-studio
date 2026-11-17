# Reels Studio (private)

My Instagram Reels studio: the **MR Motion Reels** skill (by @mrcreates.ai), set up so that one prompt gives a finished Reel.

> ⚠️ Keep this repository **private**. The skill's license allows use by one buyer and forbids sharing or re-uploading it.

## Use
Open Claude Code in this repo and say, for example:

> Make a reel about 3 ChatGPT tricks for real-estate agents. Brand house, comment keyword GUIDE.

Claude writes the script, makes the voice-over, builds the scenes, renders and masters the MP4, and sends it to you. See `AUTOPILOT.md` for the full pipeline and defaults.

Other useful requests:
- "New brand acme, accent #FF5A1F, handle @acme" (each brand has its own colors, handle, mascot, music)
- "Revise ai-prompt-fix-01 into v02: at 4–6 s only keep the chat window"
- "Show me the script and treatment first, then wait"
- More examples: `.claude/skills/mr-motion-reels/references/PROMPTS.md`

## Setup on a new machine
```bash
bash scripts/setup.sh
```
(macOS: `brew install node ffmpeg python cmake` first.) Installs Remotion, numpy/scipy, Piper (free voice), whisper.cpp and the speech model.

## Layout
`kit/` components · `projects/<name>/` one folder per video · `styles/brands/` brand profiles · `scripts/` pipeline · `RAW/` voice-overs · `Exports/` renders (not committed).
