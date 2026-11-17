# Alternative sounds

Slots for replacement music and SFX. Put files here, then point `styles/<style>.js` at them.

## Music (`music/`)
- Included: `synth-bed-01.wav` (generated from code by `scripts/make_sfx.py`, 60 s, free to use).
- Add your own tracks (mp3/wav). **Use only music you have the rights to** (your own, licensed, or royalty-free with commercial use allowed).
- Then, in the style file:
  - `music: 'sounds/alt/music/<file>'`
  - `musicFileLufs`: measure with `python -I scripts/lufs.py public/sounds/alt/music/<file>`
  - `musicLen`: the last second that still sounds good (before the track fades out)
  - `musicLoopFrom`: the second where repeats restart, for videos longer than the track
- The level is automatic: music always sits about 11.5 dB under the voice-over.

## SFX packs (`sfx/`)
To replace every sound effect, create a folder (for example `sfx/pack-2/`) containing **all** of these names (.wav), then set `sfx: 'sounds/alt/sfx/pack-2'`:

alert, bloom, click, key_1, key_2, key_3, marker, notify, pop_1, pop_2, pop_3, pop_4, send, sphere, strike, success, tick_a, tick_b, toggle, whoosh, whoosh_soft

Keep SFX peaks around −21 to −9 dBFS so the mix stays clean. The built-in SFX can be regenerated at any time: `python -I scripts/make_sfx.py`.
