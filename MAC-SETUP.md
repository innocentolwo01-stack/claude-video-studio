# Moving the studio to the Mac

This zip is the MR Motion Reels studio from the cloud session "MR Motion Reels skill setup" (21 Nov 2026), without the
installed tools (they are rebuilt locally) and without old draft projects. It includes:
- the whole studio engine (kit, scripts, styles, docs, skills incl. `my-voice` and `mr-motion-reels`)
- the approved voice: `voices/me.wav` + `RAW/real-voice/` (the creator's own recordings) — default for every project
- `projects/uganda-airlines-13` (render v06) and `projects/ryanair-campaigns-01` (render v05) with all their assets
- `projects/local-visibility-uganda` + `RAW/local-visibility-uganda-voice.wav` (the visibility voice-over)
- `Exports/final/` the two final MP4s; `Exports/mockups/` the test-matrix ads

## Set up (in Terminal, once)
```bash
mkdir -p ~/claude-video-studio && cd ~/claude-video-studio
unzip ~/Downloads/studio-for-mac.zip
brew install node ffmpeg python@3.11 cmake      # if missing
bash scripts/setup.sh                            # npm deps, whisper, Chatterbox voice engine (~10 min first time)
git init -q && git add -A && git commit -qm "Studio from the cloud session"   # optional: local history, no GitHub
```
Then open this folder in Claude (Desktop app or `claude` in Terminal) and work from here. CLAUDE.md explains everything.

## Use the voice
```bash
.venv-tts/bin/python -I scripts/my_voice.py path/to/script.txt <name>
```
