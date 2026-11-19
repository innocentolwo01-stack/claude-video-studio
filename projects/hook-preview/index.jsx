// Preview: 3D coverflow hook for Monzo Ep. 2 (first ~6 s, uses the real voice + word timings).
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Audio, Img, staticFile, Easing, spring} from 'remotion';
import {useT, Background, Captions, SANS, clamp, lerp, pop, prog, enter, hexA, Chip} from '../../kit/kit.jsx';
import {Coverflow, CurvedGrid, CameraPush, Shine} from '../../kit/premium.jsx';
import {SoundLayer, MUSIC, c, ticks} from '../../kit/audio.jsx';
import WORDS from '../monzo-demo-02/words.json';
import META from '../monzo-demo-02/meta.json';
import {CAPS} from '../monzo-demo-02/caps.js';

const NAVY = '#14233C', CORAL = '#FF4F40';
const P = (f) => `projects/monzo-paid-ads-01/${f}`;
const R1 = (f) => `projects/ryanair-paid-ads-01/${f}`;
const Mark = ({size, color, src = 'logos/monzo.svg'}) => <div style={{width: size, height: size, background: color, WebkitMaskImage: `url(${staticFile(src)})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center'}}/>;
const find = (w) => WORDS.find((x) => x.w.toLowerCase().startsWith(w)).t;
const T_MZ = find('monzo'), T_IF = find('if');

const BrandCard = ({name, ep, color, img, dark = true}) => (active) => (
  <div style={{position: 'absolute', inset: 0, background: `linear-gradient(160deg, ${color}, ${hexA('#000000', 0.55)} 140%)`}}>
    {img && <Img src={staticFile(img)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.75}}/>}
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,.25), rgba(0,0,0,0) 35%, rgba(0,0,0,.55))'}}/>
    <div style={{position: 'absolute', left: 22, top: 24, padding: '8px 16px', borderRadius: 999, background: 'rgba(0,0,0,.45)', font: `800 20px ${SANS}`, color: 'white', letterSpacing: 1}}>
      <span style={{color: '#FF4F40'}}>●</span> {ep} · IF I RAN THEIR ADS</div>
    <div style={{position: 'absolute', left: 24, right: 24, bottom: 34, font: `900 64px/1 ${SANS}`, color: 'white', letterSpacing: -2}}>{name}</div>
  </div>
);
const MonzoFace = (active) => (
  <div style={{position: 'absolute', inset: 0, background: NAVY}}>
    <Img src={staticFile(P('photos/05-chiringuito-passeig-de-la-ribera-sitges.jpg'))} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8}}/>
    <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${hexA(NAVY, 0.55)}, ${hexA(NAVY, 0)} 40%, ${hexA(NAVY, 0.9)})`}}/>
    <div style={{position: 'absolute', left: 22, top: 24, padding: '8px 16px', borderRadius: 999, background: 'rgba(0,0,0,.45)', font: `800 20px ${SANS}`, color: 'white', letterSpacing: 1}}>
      <span style={{color: CORAL}}>●</span> EP 2 · IF I RAN THEIR ADS</div>
    <div style={{position: 'absolute', left: 24, bottom: 34, display: 'flex', alignItems: 'center', gap: 16}}>
      <div style={{width: 84, height: 84, borderRadius: 22, background: CORAL, display: 'grid', placeItems: 'center'}}><Mark size={54} color="white"/></div>
      <div style={{font: `900 72px/1 ${SANS}`, color: 'white', letterSpacing: -2}}>Monzo</div>
    </div>
    {active && <Shine t={0} at={0} strength={0.25} radius={34}/>}
  </div>
);
const CARDS = [
  {render: MonzoFace},
  {render: BrandCard({name: 'Ryanair', ep: 'EP 1', color: '#073590', img: R1('img/plane-landing.png')})},
  {render: BrandCard({name: 'Nike', ep: 'EP ?', color: '#222222'})},
  {render: BrandCard({name: 'Spotify', ep: 'EP ?', color: '#1DB954'})},
  {render: BrandCard({name: 'Netflix', ep: 'EP ?', color: '#B20710'})},
  {render: BrandCard({name: 'Airbnb', ep: 'EP ?', color: '#FF5A5F'})},
  {render: BrandCard({name: 'IKEA', ep: 'EP ?', color: '#0058A3'})},
  {render: BrandCard({name: 'Duolingo', ep: 'EP ?', color: '#3E9F02'})},
  {render: BrandCard({name: 'Red Bull', ep: 'EP ?', color: '#1A2B5C'})},
  {render: BrandCard({name: 'easyJet', ep: 'EP ?', color: '#E35A00'})},
];

const Hook = () => {
  const t = useT();
  const n = CARDS.length, step = 360 / n;
  // spin: starts with the voice, decelerates onto card 0 (Monzo) exactly on the word, then a small spring settle
  const t0 = Math.max(0.15, T_IF - 0.1);
  const turns = 2;
  const u = clamp((t - t0) / (T_MZ - t0));
  const eased = 1 - Math.pow(1 - u, 3.2);
  const settle = t > T_MZ ? spring({frame: (t - T_MZ) * 30, fps: 30, config: {damping: 9, stiffness: 120, mass: 0.6}}) : 0;
  const angle = -(turns * 360) * (1 - eased) + (t > T_MZ ? (1 - settle) * -6 : 0);
  const landed = t >= T_MZ;
  const zoom = landed ? lerp(1, 1.08, prog(t, T_MZ + 0.15, 0.9, Easing.inOut(Easing.cubic))) : lerp(0.92, 1, prog(t, 0, 1.2));
  return (
    <AbsoluteFill>
      <Background theme="brand"/>
      <CurvedGrid spin={-angle} opacity={0.22} cy={1000} R={900}/>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: '540px 980px'}}>
        <Coverflow t={t} cards={CARDS} angle={-angle} activeIndex={landed ? 0 : -1} R={700} cw={520} ch={920} cy={1000} perspective={1500}/>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', font: `900 60px ${SANS}`, color: 'white', letterSpacing: -2, ...enter(t, 0.1)}}>IF I RAN THE PAID ADS FOR…</div>
      {landed && <div style={{position: 'absolute', left: 0, right: 0, top: 1600, textAlign: 'center', transform: `scale(${pop(t, T_MZ + 0.08)})`}}><Chip color="white" bg={CORAL} style={{font: `900 32px ${SANS}`, padding: '12px 26px'}}>Episode 2 · Monzo</Chip></div>}
      <Captions phrases={CAPS.slice(0, 3)} theme="dark"/>
      <Audio src={staticFile(META.voice)}/>
      <SoundLayer cues={[c('whoosh', t0, 0.7), ...ticks(t0 + 0.05, T_MZ - 0.05, 20, 'out', 'tick_a', 0.4), c('success', T_MZ), c('pop_4', T_MZ + 0.08)]} music={MUSIC} voiceLufs={META.voiceLufs}/>
    </AbsoluteFill>
  );
};
registerRoot(() => <Composition id="Reel" component={Hook} durationInFrames={180} fps={30} width={1080} height={1920}/>);
