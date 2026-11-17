# First-run setup

Run this once per studio, before the first video, then set `setupDone: true` in `styles/my-style.js`.
Ask the questions in a friendly, compact way (one or two messages, not a long form). Everything can be changed later.

## 1. Account (follow outro)
Ask for:
- Instagram handle (with @).
- A short bio line for the profile card (e.g. "AI tips for small businesses").
- Followers, posts and following, or "round numbers are fine". These only appear in the follow animation.
Write them to `handle`, `bio`, `followers`, `posts`, `following`.

## 2. Mascot
Ask: **"Do you want a mascot (a character head that talks and acts in your videos), or no mascot?"**
Show what each looks like if helpful: render `projects/face-check` and a demo still with the current setting (no mascot = brand badge with their initial).

### No mascot
Keep `character: null`. The rig draws a round accent-colored badge with the first letter of the handle; it pulses while talking and still works as the cursor and the outro avatar. In treatments, give the "big character" beats to kinetic captions, numbers and UI instead.

### Yes, mascot
1. Ask for the image: a file path, or a file they drop into `RAW/`. Ask them to confirm they own it or have the rights to use it. Do not use characters they do not own (famous cartoon characters, other creators' mascots, other brands' logos).
2. Look at the image and decide the mode:
   - **A · No eyes and no mouth drawn** (best): full rig with blinking eyes, gaze and lip-synced mouth.
   - **B · Has its own face**: ask which they prefer:
     - keep the face as it is: `face: false`; the mascot moves, squashes, travels and bounces while talking, but the mouth does not lip-sync;
     - or full lip-sync: they make a version without eyes and mouth (erase them in Canva / Photopea / Procreate, or generate one with the prompt below), then continue as mode A.
   - **C · Only a reference or an idea** (a photo of themselves, a sketch, a description): you cannot draw images. Write a generator prompt tailored to their description, based on the one below, and ask them to come back with the image.
   - Must be a head (no body). If it is a full-body character, ask for a head-only crop or version.
3. Prepare the file:
   ```
   python -I scripts/prepare_mascot.py <their image>
   ```
   It removes a plain background (or keeps existing transparency), crops, scales and centers the head into `public/styles/my-style/head.png` (1280×1280). If the background removal ate part of the mascot, retry with a lower `--tol`, or ask for a PNG with a transparent background.
4. Set `character: 'styles/my-style/head.png'`.
5. Mode A: look at `head.png` and estimate the eye centers and the mouth center in pixels on the 1280×1280 image. Set `face: {eyes: [[xL, y], [xR, y]], mouth: [x, y], eyeScale, mouthScale}` (`eyeScale` 1 ≈ eyes 130 px wide; scale them to the head's style). Mode B: `face: false`.
6. Render `projects/face-check` (frame 20) and look at it: four moods with red marks at the face points. Adjust until the eyes sit naturally, the mouth is centered under them and nothing overlaps the outline. Show the final face-check to the user and ask for an OK.

Generator prompt (adapt the description):
> Flat vector illustration of a cartoon head of [description: hairstyle, glasses, skin tone, signature detail], front view, thick clean black outlines, simple flat colors, no eyes, no eyebrows, no mouth, no nose, no body, no neck, centered, plain white background, square image, sticker style, minimal.

Test files: `<skill>/samples/sample-mascot-faceless.png` (mode A) and `sample-mascot-with-face.png` (mode B, on a white background).

## 3. Accent color
Default is the MR Motion blue `#3B72E5`. Offer to keep it, use their brand color (hex), or suggest 2–3 options that stay readable on white and on dark. Write it to `accent`.

## 4. Music
Options:
- their own track (they must own the rights): copy it to `public/styles/my-style/music.mp3`, measure it with `python -I scripts/lufs.py public/styles/my-style/music.mp3`, set `music`, `musicFileLufs`, `musicLen` (last usable second), `musicLoopFrom`;
- the free synthesized bed `sounds/alt/music/synth-bed-01.mp3` (the default; `musicFileLufs: -13`, `musicLen: 58`, `musicLoopFrom: 0`);
- no music (they add a sound in Instagram): keep a file set but render with `music` omitted from `SoundLayer` for those videos.

## 5. Confirm
Set `setupDone: true`. Render `projects/demo` stills at frames 60 and 345 (and `projects/face-check` if there is a mascot) and show them: "This is your style. Ready for your first voice-over?"
