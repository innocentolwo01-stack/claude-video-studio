// Preview: 3D coverflow hook for Monzo Ep. 2 (first ~6 s, uses the real voice + word timings).
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Audio, Img, staticFile, Easing, spring} from 'remotion';
import {useT, Background, Captions, SANS, clamp, lerp, pop, prog, enter, hexA, Chip} from '../../kit/kit.jsx';
import {WallCarousel, FrontCard, Shine} from '../../kit/premium.jsx';
import {SoundLayer, MUSIC, c, ticks} from '../../kit/audio.jsx';
import WORDS from '../monzo-demo-03/words.json';
import META from '../monzo-demo-03/meta.json';
import {CAPS} from '../monzo-demo-03/caps.js';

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
const PhotoCard = (img) => () => (
  <div style={{position: 'absolute', inset: 0, background: '#222'}}><Img src={staticFile(img)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(.6)'}}/></div>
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
  {render: PhotoCard(P('photos/02-barcelona-taxi.jpg'))},
  {render: PhotoCard(P('photos/04-reception-lounge-at-amantaka-luxury-reso.jpg'))},
  {render: PhotoCard(P('photos/01-caf-coffee-day-in-kempegowda-airport-aug.jpg'))},
  {render: PhotoCard(R1('img/poster-nofilter.png'))},
];

// front-card brand flicker list (names only) — it ticks through these while the wall spins, then lands on Monzo
const FLICK = [['Ryanair', '#073590'], ['Nike', '#111111'], ['Spotify', '#1DB954'], ['Netflix', '#E50914'], ['Airbnb', '#FF5A5F'], ['IKEA', '#0058A3'], ['Duolingo', '#58CC02'], ['easyJet', '#FF6600']];
const Hook = () => {
  const t = useT();
  const FOR = WORDS.find((x) => x.w.startsWith('for')).end;  // spin begins as "for…" ends
  const tS = FOR - 0.15;
  const u = clamp((t - tS) / (T_MZ - tS));
  const eased = 1 - Math.pow(1 - u, 3);
  const settle = t > T_MZ ? spring({frame: (t - T_MZ) * 30, fps: 30, config: {damping: 10, stiffness: 140, mass: 0.6}}) : 1;
  // the wall drifts slowly before, spins ~1.5 turns during the pause, overshoots and settles on the word
  const angle = t < tS ? t * 6 : tS * 6 + 540 * eased + (t > T_MZ ? (1 - settle) * 14 : 0);
  const landed = t >= T_MZ;
  // front card ticks through brands with the spin, slowing down
  const ticksDone = Math.floor(18 * eased);
  const [fname, fcol] = FLICK[ticksDone % FLICK.length];
  const flickBlur = !landed && t >= tS ? Math.max(0, 6 * (1 - eased)) : 0;
  const push = landed ? lerp(1, 1.05, prog(t, T_MZ + 0.2, 1.0, Easing.inOut(Easing.cubic))) : 1;
  return (
    <AbsoluteFill>
      <Background theme="brand"/>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${push})`, transformOrigin: '540px 1000px'}}>
        <WallCarousel t={t} cards={CARDS} angle={angle} R={1250} cw={440} ch={760} dim={0.3}/>
        <FrontCard t={t} at={0.1} y={1020} outline="#FFFFFF" pill={<span style={{font: `900 64px ${SANS}`, color: '#0B0F18', letterSpacing: -1}}>{landed ? <>EP <span style={{color: CORAL}}>2</span></> : <>EP <span style={{color: CORAL}}>?</span></>}</span>}>
          {!landed ? (
            <div style={{position: 'absolute', inset: 0, background: t < tS ? '#EEF1F6' : fcol, display: 'grid', placeItems: 'center'}}>
              {t < tS ? <div style={{textAlign: 'center'}}>
                  <div style={{width: 150, height: 150, margin: '0 auto', borderRadius: 75, border: `6px solid ${NAVY}`, display: 'grid', placeItems: 'center', font: `400 110px ${SANS}`, color: NAVY}}>?</div>
                  <div style={{marginTop: 30, font: `900 54px ${SANS}`, color: '#0B0F18'}}>WHICH BRAND?</div></div>
                : <div style={{font: `900 96px ${SANS}`, color: 'white', letterSpacing: -3, filter: `blur(${flickBlur}px)`}}>{fname}</div>}
              <div style={{position: 'absolute', inset: 22, borderRadius: 44, border: `5px dashed ${t < tS ? hexA(NAVY, 0.35) : 'rgba(255,255,255,.35)'}`}}/>
            </div>
          ) : <MonzoFace active/>}
        </FrontCard>
      </div>
      <Captions phrases={CAPS.slice(0, 3)} theme="dark"/>
      <Audio src={staticFile(META.voice)}/>
      <SoundLayer cues={[c('whoosh', tS, 0.8), ...ticks(tS + 0.05, T_MZ - 0.04, 18, 'out', 'tick_a', 0.45), c('success', T_MZ), c('pop_4', T_MZ + 0.05)]} music={MUSIC} voiceLufs={META.voiceLufs}/>
    </AbsoluteFill>
  );
};
registerRoot(() => <Composition id="Reel" component={Hook} durationInFrames={210} fps={30} width={1080} height={1920}/>);
