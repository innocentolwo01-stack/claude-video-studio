// Demo Reel (no voice) — shows the style in 14 s: talking hook → head turns into a cursor →
// dark chapter (Ink Sphere) → Light Bloom → follow outro. Render it first to check your install:
//   npx remotion render projects/demo/index.jsx Reel Exports/demo.mp4
import React from 'react';
import {Composition, registerRoot, AbsoluteFill} from 'remotion';
import {C, useT, prog, lerp, Stage, Captions, Head, cursorTip, Ripple} from '../../kit/kit.jsx';
import {RepoCard, Stepper, Orbit} from '../../kit/components.jsx';
import {Actor} from '../../kit/character.jsx';
import {FollowOutro} from '../../kit/cta-v3.jsx';
import {SoundLayer, MUSIC, c, pops, ticks, stageCues} from '../../kit/audio.jsx';
import {BRAND} from '../../brand.js';

const W = (w, t, o = {}) => ({w, t, ...o});
const s = (box) => ({serif: 1, box}), b = (box) => ({b: 1, box});

// ---------- 1 · white · hook ----------
const S1_CAPS = [
  {words: [W('This', 0.05), W('Reel', 0.3), W('had', 0.55), W('no', 0.75, s('a')), W('editor.', 0.95, s('a'))], end: 1.6},
  {words: [W('Just', 1.6), W('a', 1.82), W('voice-over', 1.92, {serif: 1}), W('and', 2.3), W('Claude.', 2.45, b('b'))], end: 3.0},
  {words: [W('Watch', 3.0), W('how.', 3.2, s('c'))], end: 4.45},
];
const STAR = [330, 795];

const S1 = () => {
  const t = useT();
  const m = prog(t, 2.5, 0.75);
  const size = lerp(560, 150, m);
  const tip = cursorTip(150);
  const cx = lerp(540, STAR[0] - tip[0], m), cy = lerp(1270, STAR[1] - tip[1], m);
  const press = t > 3.4 && t < 3.55 ? 0.92 : 1;
  return (
    <AbsoluteFill>
      <Captions phrases={S1_CAPS}/>
      <RepoCard t={t} at={0.35} owner={BRAND.handle.replace(/^@/, '')} name="reels-autopilot" desc="Voice-over in, motion Reel out. Captions, transitions, SFX and music, all rendered from code."
        stars="12.4k" starsTo="12.5k" starAt={3.42} forks="1k"/>
      <Stepper t={t} at={3.65} steps={[
        {label: 'Cut pauses', start: 3.7, done: 3.95, note: 'dead air'},
        {label: 'Captions', start: 3.85, done: 4.2, note: 'word by word'},
        {label: 'Motion', start: 4.0, done: 9.9, note: 'scenes + SFX'},
      ]}/>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${press})`, transformOrigin: `${STAR[0]}px ${STAR[1]}px`}}>
        <Head t={t} x={cx} y={cy} size={size} talk={1 - prog(t, 2.4, 0.3)} cursor={prog(t, 2.55, 0.5)} gaze={[lerp(0, -0.6, prog(t, 0.4, 0.4)), lerp(0, -0.8, prog(t, 0.4, 0.4))]}/>
      </div>
      <Ripple t={t} at={3.42} x={STAR[0]} y={STAR[1]}/>
    </AbsoluteFill>
  );
};

// ---------- 2 · dark chapter ----------
const S2_CAPS = [
  {words: [W('Then', 4.92), W('Claude', 5.1, {b: 1}), W('builds', 5.35), W('scene', 5.8, s('d')), W('by', 6.1, s('d')), W('scene.', 6.3, s('d'))], end: 7.05},
  {words: [W('All', 7.05), W('automatic.', 7.3, s('e'))], end: 8.3},
];
const S2 = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Captions phrases={S2_CAPS} theme="dark"/>
      <Orbit t={t} at={4.95}/>
    </AbsoluteFill>
  );
};

// ---------- 3 · white · statement + follow outro ----------
const S3_CAPS = [
  {y: 'center', words: [W('You', 8.5), W('just', 8.72), W('hit', 8.92), W('upload.', 9.1, s('f'))], end: 9.95},
  {words: [W('Follow', 9.95, s('g')), W('for', 10.3), W('more', 10.45, {b: 1}), W('tips.', 10.68, {serif: 1})], end: 12.4},
];
const T_FOL = {at: 10.0, fill: 10.27, button: 10.67, cursorIn: 10.81, click: 11.27, handle: 11.73};
const END = 13.9;
const S3 = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Captions phrases={S3_CAPS}/>
      <FollowOutro t={t} T={T_FOL}/>
      <Actor t={t} appear={T_FOL.at + 0.04} size={210} badge={1} ring={C.blue} boil={0.4} trail={false} boops={[T_FOL.click + 0.04, T_FOL.handle]} path={[{t: 0, x: 540, y: 700}]}
        states={[{from: T_FOL.at, to: T_FOL.click, look: [540, 1170]}, {from: T_FOL.click, to: T_FOL.handle + 0.5, mood: 'happy'}, {from: T_FOL.handle + 0.5, to: END, look: [540, 1450]}]}/>
    </AbsoluteFill>
  );
};

const SCENES = [
  {from: 0, theme: 'white', Comp: S1},
  {from: 4.6, theme: 'dark', enter: 'sphere', Comp: S2},
  {from: 8.35, theme: 'white', enter: 'bloom', Comp: S3},
];

const CUES = [
  ...stageCues(SCENES),
  c('whoosh_soft', 0.3),
  c('whoosh_soft', 2.5, 0.7),
  c('click', 3.4), c('pop_3', 3.44), c('tick_a', 3.55, 0.6),
  c('whoosh_soft', 3.6), c('pop_1', 3.95), c('pop_2', 4.2),
  c('whoosh_soft', 4.95, 0.7), ...pops([5.65, 5.77, 5.89, 6.01, 6.13], 0.8),
  ...ticks(T_FOL.fill + 0.07, T_FOL.fill + 0.47, 10, 'out', 'tick_a', 0.35), c('pop_3', T_FOL.button), c('whoosh_soft', T_FOL.cursorIn, 0.7),
  c('click', T_FOL.click), c('success', T_FOL.click + 0.06), c('pop_4', T_FOL.click + 0.2, 0.6), c('whoosh', T_FOL.handle, 0.6), c('marker', T_FOL.handle + 0.6, 0.6),
];

const Demo = () => (
  <>
    <Stage scenes={SCENES}/>
    <SoundLayer cues={CUES} music={MUSIC}/>
  </>
);

registerRoot(() => <Composition id="Reel" component={Demo} durationInFrames={Math.round(END * 30)} fps={30} width={1080} height={1920}/>);
