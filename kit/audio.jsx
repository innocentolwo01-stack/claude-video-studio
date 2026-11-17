// Sound layer — SFX cues + music bed. SFX are synthesized by scripts/make_sfx.py.
// Levels assume a narration mastered to −14 LUFS; SFX peaks sit between −21 and −9 dBFS (baked into the files).
import React from 'react';
import {BRAND} from '../brand.js';
import {Audio, Sequence, staticFile, useVideoConfig, interpolate} from 'remotion';

// Default music: BRAND.music (the synthesized bed unless the style sets another track).
// MUSIC_UNDER_VOICE was calibrated on a -18.3 LUFS track; BRAND.musicFileLufs rescales any other file.
// ≈ −34.8 LUFS, the level the user approved in Prompt-Libraries-Video (final master, voice at −14 LUFS).
export const MUSIC = BRAND.music;
export const MUSIC_UNDER_VOICE = 0.17;
// Synthesized fallback bed (−12.8 LUFS file): use volume 0.058 for about the same level.
export const MUSIC_SYNTH = 'sounds/alt/music/synth-bed-01.mp3';

export const c = (s, t, v = 1) => ({s, t, v});

// Typing: one key sound per character, landing on the frame the character appears
// (the kit's typers show character i at t0 + (i + 1) / cps). Cycles three key variants.
export const typing = (t0, text, cps, v = 0.7) =>
  [...text].map((ch, i) => (ch === ' ' ? null : c(`key_${(i * 7) % 3 + 1}`, t0 + (i + 1) / cps, v * (0.8 + 0.2 * ((i * 5) % 3) / 2)))).filter(Boolean);

// Tick runs for counters and sequential fills. curve 'out' = decelerating, 'in' = accelerating.
export const ticks = (t0, t1, n, curve = 'linear', s = 'tick_a', v = 0.7) =>
  Array.from({length: n}, (_, i) => {
    const u = i / Math.max(n - 1, 1);
    const p = curve === 'out' ? 1 - (1 - u) ** 2 : curve === 'in' ? u ** 2 : u;
    return c(i % 2 ? 'tick_b' : s, t0 + (t1 - t0) * p, v);
  });

// Staggered pops that climb in pitch (pop_1 → pop_4).
export const pops = (times, v = 0.9) => times.map((t, i) => c(`pop_${Math.min(i + 1, 4)}`, t, v));

// Transition sounds for a <Stage> scene list.
export const stageCues = (scenes) => scenes.flatMap((s, i) => {
  if (i === 0 || !s.enter) return [];
  if (s.enter === 'sphere') return [c('sphere', s.from)];
  if (s.enter === 'bloom') return [c('bloom', s.from)];
  return [c('whoosh', s.from - 0.1, 0.8)];
});

// Matches CTAStack's default offsets.
export const ctaCues = (at, keyword = 'VIDEO', o = {follow: 0.88, comment: 1.05, type: 1.4, send: 2.02, reply: 2.5, dm: 2.95}) => [
  c('whoosh_soft', at),
  c('click', at + o.follow), c('pop_2', at + o.follow + 0.05, 0.8),
  c('whoosh_soft', at + o.comment, 0.8),
  ...typing(at + o.type, `"${keyword}"`, (keyword.length + 2) / 0.45, 0.6),
  c('click', at + o.send), c('send', at + o.send + 0.04, 0.8),
  c('pop_3', at + o.send + 0.12, 0.8), c('pop_4', at + o.reply, 0.8),
  c('notify', at + o.dm),
];

// Videos longer than the track loop it: each repeat restarts at `loopFrom` s and crossfades over `xfade` s.
// Usable length of the track (BRAND.musicLen); repeats restart at BRAND.musicLoopFrom with a crossfade.
export const MUSIC_LEN = BRAND.musicLen;
// The 0.17 level was set against narrations of about −23.9 LUFS (music ≈ 11.5 dB under the voice).
// Pass the tight voice's loudness as `voiceLufs` and the music keeps that same distance under any voice.
export const REF_VOICE_LUFS = -23.9;
export const REF_MUSIC_FILE_LUFS = -18.3;
export const SoundLayer = ({cues = [], music, musicVolume: mv, voiceLufs, fadeIn = 0.8, fadeOut = 1.2, musicLen = MUSIC_LEN, loopFrom = BRAND.musicLoopFrom, xfade = 2.5}) => {
  // BRAND.musicFileLufs scales any other track to where the reference track (a −18.3 LUFS file) sat.
  const fileGain = Math.pow(10, (REF_MUSIC_FILE_LUFS - (BRAND.musicFileLufs ?? REF_MUSIC_FILE_LUFS)) / 20);
  const musicVolume = mv ?? MUSIC_UNDER_VOICE * fileGain * (voiceLufs === undefined ? 1 : Math.pow(10, (voiceLufs - REF_VOICE_LUFS) / 20));
  const {fps, durationInFrames} = useVideoConfig();
  const dur = durationInFrames / fps;
  const segs = [];
  for (let start = 0, from = 0; start < dur; from = loopFrom) {
    segs.push({start, from, len: musicLen - from});
    start += musicLen - from - xfade;
  }
  const globalEnv = (s) => interpolate(s, [0, fadeIn, dur - fadeOut, dur], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <>
      {music && segs.map((sg, k) => (
        <Sequence key={`m${k}`} from={Math.round(sg.start * fps)} durationInFrames={Math.round(sg.len * fps)} layout="none">
          <Audio src={staticFile(music)} trimBefore={Math.round(sg.from * fps)} volume={(f) => {
            const s = f / fps;
            // equal-power crossfade, so the overlap doesn't dip
            const inV = k === 0 ? 1 : Math.sin((Math.PI / 2) * Math.min(1, s / xfade));
            const outV = k === segs.length - 1 ? 1 : Math.sin((Math.PI / 2) * Math.min(1, Math.max(0, (sg.len - s) / xfade)));
            return musicVolume * globalEnv(sg.start + s) * Math.max(0, inV) * Math.max(0, outV);
          }}/>
        </Sequence>
      ))}
      {cues.filter((q) => q.t >= 0).map((q, i) => (
        <Sequence key={i} from={Math.round(q.t * fps)} layout="none">
          <Audio src={staticFile(`${BRAND.sfx}/${q.s}.wav`)} volume={q.v}/>
        </Sequence>
      ))}
    </>
  );
};
