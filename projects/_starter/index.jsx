// Starter Reel — scripts/prep.py copies this into every new project.
// It renders as it is: the character speaks the whole narration in the center with word captions,
// then the follow outro. Claude replaces S_TALK with real scenes (see the mr-motion-reels skill).
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Audio, staticFile} from 'remotion';
import {C, useT, prog, Stage, Captions} from '../../kit/kit.jsx';
import {Actor} from '../../kit/character.jsx';
import {FollowOutro} from '../../kit/cta-v3.jsx';
import {SoundLayer, MUSIC, c, ticks, stageCues} from '../../kit/audio.jsx';
import {CAPS} from './caps.js';
import ENV from './envelope.json';
import META from './meta.json';

const VOICE_END = META.duration;
const OUTRO = VOICE_END + 0.1;
const T_FOL = {at: OUTRO + 0.04, fill: OUTRO + 0.31, button: OUTRO + 0.71, cursorIn: OUTRO + 0.85, click: OUTRO + 1.31, handle: OUTRO + 1.77};
const END = OUTRO + 3.9;

const BlueGlow = ({x, y, r, a = 0.16}) => (
  <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: `radial-gradient(circle, rgba(59,114,229,${a}) 0%, rgba(59,114,229,0) 68%)`}}/>
);

// ---------- big character talking alone in the center ----------
const S_TALK = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <BlueGlow x={540} y={1150} r={620} a={0.14}/>
      <Actor t={t} size={520} badge={0} trail={false} boil={0.4} envelope={ENV} path={[{t: 0, x: 540, y: 1150}]}
        states={[{from: 0, to: VOICE_END, mood: 'talk', look: [540, 330]}]}/>
    </AbsoluteFill>
  );
};

// ---------- follow outro (every video ends here) ----------
const S_OUTRO = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <BlueGlow x={540} y={900} r={640} a={0.16 * prog(t, OUTRO, 0.4)}/>
      <FollowOutro t={t} T={T_FOL}/>
      <Actor t={t} appear={T_FOL.at + 0.04} size={210} badge={1} ring={C.blue} boil={0.4} trail={false} boops={[T_FOL.click + 0.04, T_FOL.handle]} path={[{t: 0, x: 540, y: 700}]}
        states={[{from: T_FOL.at, to: T_FOL.click, look: [540, 1170]}, {from: T_FOL.click, to: T_FOL.handle + 0.5, mood: 'happy'}, {from: T_FOL.handle + 0.5, to: END, look: [540, 1450]}]}/>
    </AbsoluteFill>
  );
};

const SCENES = [
  {from: 0, theme: 'white', Comp: S_TALK},
  {from: OUTRO, theme: 'white', enter: 'swap', Comp: S_OUTRO},
];

const CUES = [
  ...stageCues(SCENES),
  ...ticks(T_FOL.fill + 0.07, T_FOL.fill + 0.47, 10, 'out', 'tick_a', 0.35), c('pop_3', T_FOL.button), c('whoosh_soft', T_FOL.cursorIn, 0.7),
  c('click', T_FOL.click), c('success', T_FOL.click + 0.06), c('pop_4', T_FOL.click + 0.2, 0.6), c('whoosh', T_FOL.handle, 0.6), c('marker', T_FOL.handle + 0.6, 0.6),
];

const Video = () => (
  <>
    <Stage scenes={SCENES}/>
    <Captions phrases={CAPS}/>
    <Audio src={staticFile(META.voice)}/>
    <SoundLayer cues={CUES} music={MUSIC} voiceLufs={META.voiceLufs}/>
  </>
);

registerRoot(() => <Composition id="Reel" component={Video} durationInFrames={Math.round(END * 30)} fps={30} width={1080} height={1920}/>);
