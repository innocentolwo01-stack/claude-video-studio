// monzo-demo-01 — Series A "If I ran their ads": Monzo. MR structure in full Monzo colours (brand profile `monzo`).
// Slot-machine hook → their current ads (sharp, generic, corporate) → the angle → my ad built live → real moments carousel
// → old bank vs Monzo → underdog chapter (coral) "Big banks tax your travel. Monzo doesn't." → travel essential → CTA.
// One hero card morphs through every state; a plan stepper persists; the head is the cursor. Voice: monzo-paid-ads-01 take.
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Audio, Img, staticFile, Easing} from 'remotion';
import {C, SANS, SERIF, useT, prog, lerp, pop, enter, clamp, Stage, Captions, Card, Chip, Ripple, hexA} from '../../kit/kit.jsx';
import {Stepper, HeadCursor} from '../../kit/components.jsx';
import {CommentCTA} from '../../kit/ui-v3.jsx';
import {Actor} from '../../kit/character.jsx';
import {FollowOutro} from '../../kit/cta-v3.jsx';
import {SoundLayer, MUSIC, c, ticks, typing, stageCues} from '../../kit/audio.jsx';
import {CAPS} from './caps.js';
import WORDS from './words.json';
import META from './meta.json';

const NAVY = '#14233C', CORAL = '#FF4F40', SOFT = '#FFE3E0';
const P = (f) => `projects/monzo-paid-ads-01/${f}`;

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
let cursor = 0;
const q = (...alts) => {
  const hit = WORDS.find((x) => x.t >= cursor - 1e-6 && alts.some((a) => norm(x.w).startsWith(norm(a))));
  if (!hit) throw new Error(`cue not found: ${alts.join('/')} after ${cursor.toFixed(2)}`);
  cursor = hit.t + 0.01;
  return hit.t;
};
const T = {};
T.running = q('running'); T.mz0 = q('Monzo'); T.pull = T.running - 0.1;
T.current = q('current'); T.sharp = q('sharp'); T.generic = q('generic'); T.corporate = q('corporate');
T.angle = q('angle'); T.spending = q('spending'); T.fees = q('fees'); T.common = q('common'); T.promise = q('promise');
T.punchier = q('punchier'); T.say = q('Say'); T.bank = q('bank'); T.charge = q('charge'); T.holiday = q('holiday');
T.real = q('real'); T.coffee = q('coffee'); T.checkout = q('checkout', 'check'); T.taxi = q('taxi'); T.beach = q('beach'); T.bar = q('bar');
T.compare = q('compare'); T.old = q('old'); T.fee = q('fee'); T.monzo2 = q('Monzo'); T.noExtra = q('extra');
T.comparisons = q('comparisons'); T.underdog = q('underdog'); T.bigger = q('bigger'); T.exploit = q('exploit');
T.tagline = q('tagline'); T.big = q('big'); T.tax = q('tax'); T.travel = q('travel'); T.monzo3 = q('Monzo'); T.doesnt = q('doesn');
T.turns = q('turns'); T.another = q('another'); T.fintech = q('fintech'); T.essential = q('essential');

const VOICE_END = META.duration;
const CTA_AT = VOICE_END + 0.1;
const OUTRO = VOICE_END + 2.4;
const T_FOL = {at: OUTRO + 0.04, fill: OUTRO + 0.31, button: OUTRO + 0.71, cursorIn: OUTRO + 0.85, click: OUTRO + 1.31, handle: OUTRO + 1.77};
const END = OUTRO + 3.9;

// ---------- hero card ----------
const HX = 90, HY = 470, HW = 900, HH = 860;
const ST = [['hook', 0.15], ['library', T.current - 0.25], ['editor', T.say - 0.2], ['moments', T.real - 0.2], ['compare', T.compare - 0.2],
  ['essential', T.turns - 0.2], ['cta', CTA_AT]];
// (the underdog beat is its own coral chapter between 'compare' and 'essential')
const stateAt = (t) => { let k = 0; ST.forEach(([, at], i) => { if (t >= at) k = i; }); return k; };

const MzMark = ({size = 60, color = NAVY}) => (
  <div style={{width: size, height: size, background: color, WebkitMaskImage: `url(${staticFile('logos/monzo.svg')})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center', flex: 'none'}}/>
);
const Glow = ({x, y, r, a = 0.16, color = CORAL}) => (
  <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: `radial-gradient(circle, ${hexA(color, a)} 0%, ${hexA(color, 0)} 68%)`}}/>
);
const Box = ({on, children, pad = '0 10px'}) => (
  <span style={{position: 'relative', padding: pad, display: 'inline-block'}}>
    {on > 0 && <span style={{position: 'absolute', inset: 0, border: `3px solid ${CORAL}`, background: hexA(CORAL, 0.14), borderRadius: 6, opacity: on}}>
      <span style={{position: 'absolute', left: -8, top: -8, width: 14, height: 14, borderRadius: 7, background: CORAL, border: '2.5px solid white'}}/>
      <span style={{position: 'absolute', right: -8, bottom: -8, width: 14, height: 14, borderRadius: 7, background: CORAL, border: '2.5px solid white'}}/>
    </span>}
    <span style={{position: 'relative'}}>{children}</span>
  </span>
);
const Stamp = ({t, at, x, y, text, color = C.red, rot = -6, size = 48}) => {
  if (t < at) return null;
  const s = prog(t, at, 0.2, Easing.out(Easing.back(2)));
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${lerp(1.8, 1, s)})`, opacity: clamp(s * 2), padding: '6px 22px',
    border: `5px solid ${color}`, borderRadius: 12, color, background: 'rgba(255,255,255,.95)', font: `900 ${size}px ${SANS}`, letterSpacing: 2, whiteSpace: 'nowrap'}}>{text}</div>;
};
const MonzoCard = ({t, at, x, y, w: W = 620, rot = -6}) => {
  if (t < at) return null;
  const H = W * 0.63;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: H, transform: `rotate(${rot}deg) scale(${pop(t, at, 0.34)})`, borderRadius: W * 0.06, background: CORAL, boxShadow: '0 30px 70px rgba(0,0,0,.35)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: W * 0.08, top: W * 0.08}}><MzMark size={W * 0.13} color="white"/></div>
      <div style={{position: 'absolute', left: W * 0.08, top: H * 0.45, width: W * 0.14, height: W * 0.1, borderRadius: 10, background: 'linear-gradient(135deg,#F6D58A,#C9A24E)'}}/>
      <div style={{position: 'absolute', right: W * 0.08, bottom: W * 0.07, font: `800 ${W * 0.05}px ${SANS}`, color: 'white', letterSpacing: 2}}>DEBIT</div>
    </div>
  );
};

// ---------- slot machine (hook) ----------
const BRANDS = [['Ryanair', '#073590'], ['Nike', '#111111'], ['Spotify', '#1DB954'], ['Netflix', '#E50914'], ['Airbnb', '#FF5A5F'], ['IKEA', '#0058A3'],
  ['easyJet', '#FF6600'], ['Uber', '#111111'], ['Lidl', '#0050AA'], ['Heinz', '#C8102E'], ['Duolingo', '#58CC02'], ['Red Bull', '#DB0A40']];
const ROW = 190;
const reelPos = (t) => {
  if (t < T.pull) return (t * 0.6) % BRANDS.length;
  const u = clamp((t - T.pull) / (T.mz0 - T.pull));
  return BRANDS.length * 3 * (1 - Math.pow(1 - u, 3));
};
const HookState = ({t}) => {
  const pos = reelPos(t);
  const landed = t >= T.mz0;
  const vel = t >= T.pull && !landed ? 3 * BRANDS.length * 3 * Math.pow(1 - clamp((t - T.pull) / (T.mz0 - T.pull)), 2) / (T.mz0 - T.pull) : 0;
  const pullP = t < T.pull ? 0 : t < T.pull + 0.18 ? (t - T.pull) / 0.18 : Math.max(0, 1 - (t - T.pull - 0.18) / 0.3);
  const flash = landed && Math.floor((t - T.mz0) * 8) % 2 === 0;
  const rows = [];
  for (let k = -2; k <= 2; k++) {
    const idx = Math.floor(pos) + k, frac = pos - Math.floor(pos);
    const isFinal = landed && k === 0;
    const [name, col] = isFinal ? ['Monzo', NAVY] : BRANDS[((idx % BRANDS.length) + BRANDS.length) % BRANDS.length];
    rows.push(<div key={k} style={{position: 'absolute', left: 0, right: 0, top: 170 + (k - (landed ? 0 : frac)) * ROW, height: ROW, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22}}>
      {isFinal && <div style={{width: 120, height: 120, borderRadius: 30, background: CORAL, display: 'grid', placeItems: 'center', transform: `scale(${pop(t, T.mz0, 0.3)})`}}><MzMark size={80} color="white"/></div>}
      <span style={{font: `900 ${isFinal ? 110 : 92}px ${SANS}`, color: col, letterSpacing: -2, transform: isFinal ? `scale(${pop(t, T.mz0, 0.3)})` : undefined}}>{name}</span>
    </div>);
  }
  return (
    <div style={{position: 'absolute', inset: 0, background: '#FFFFFF'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 46, textAlign: 'center', font: `900 52px/1.05 ${SANS}`, color: NAVY, letterSpacing: -1.5, ...enter(t, 0.15)}}>IF I RAN THE PAID ADS FOR…</div>
      <div style={{position: 'absolute', left: 60, top: 150, width: 700, height: 640, borderRadius: 44, background: NAVY, boxShadow: '0 24px 60px rgba(0,0,0,.35)'}}>
        {Array.from({length: 14}, (_, i) => {
          const per = i < 7 ? [40 + i * 103, 22] : [40 + (i - 7) * 103, 618];
          const on = landed ? flash === (i % 2 === 0) : Math.floor(t * 6 + i) % 3 === 0;
          return <div key={i} style={{position: 'absolute', left: per[0] - 9, top: per[1] - 9, width: 18, height: 18, borderRadius: 9, background: on ? CORAL : '#3A4A66', boxShadow: on ? `0 0 16px ${CORAL}` : 'none'}}/>;
        })}
        <div style={{position: 'absolute', left: 44, top: 60, right: 44, bottom: 60, borderRadius: 26, background: 'white', overflow: 'hidden', boxShadow: 'inset 0 10px 30px rgba(0,0,0,.25)'}}>
          <div style={{position: 'absolute', inset: 0, filter: `blur(${Math.min(10, vel * 0.25)}px)`}}>{rows}</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 160, background: 'linear-gradient(180deg, #fff, rgba(255,255,255,0))'}}/>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 160, background: 'linear-gradient(0deg, #fff, rgba(255,255,255,0))'}}/>
          <div style={{position: 'absolute', left: 14, right: 14, top: 255, height: 6, borderRadius: 3, background: landed ? CORAL : hexA(NAVY, 0.2)}}/>
        </div>
      </div>
      <div style={{position: 'absolute', left: 770, top: 300, width: 26, height: 300, borderRadius: 13, background: '#C9D3E6', transformOrigin: '13px 290px', transform: `rotate(${pullP * 38}deg)`}}>
        <div style={{position: 'absolute', left: -27, top: -54, width: 80, height: 80, borderRadius: 40, background: CORAL, boxShadow: '0 8px 20px rgba(255,79,64,.45)'}}/>
      </div>
      <div style={{position: 'absolute', left: 742, top: 560, width: 82, height: 90, borderRadius: 18, background: NAVY}}/>
      {landed && <div style={{position: 'absolute', left: 0, right: 0, top: 812, textAlign: 'center', transform: `scale(${pop(t, T.mz0 + 0.1)})`}}>
        <Chip color="white" bg={CORAL} style={{font: `900 30px ${SANS}`, padding: '10px 24px'}}>If I ran their ads · Ep. 2</Chip></div>}
    </div>
  );
};

// ---------- hero states ----------
const LibTile = ({t, at, x, headline, bg, img, hi}) => {
  if (t < at) return null;
  return (
    <div style={{position: 'absolute', left: x, top: 170, width: 260, height: 380, borderRadius: 16, border: `${hi ? 4 : 2}px solid ${hi ? CORAL : C.edge}`, background: 'white', overflow: 'hidden', ...enter(t, at, 0.28, 24),
      transform: hi ? `scale(${lerp(1, 1.06, prog(t, T.spending, 0.3))})` : undefined}}>
      <div style={{height: 230, background: bg, position: 'relative', display: 'grid', placeItems: 'center', padding: 16, boxSizing: 'border-box'}}>
        {img && <Img src={staticFile(img)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55}}/>}
        <span style={{position: 'relative', font: `900 32px/1.1 ${SANS}`, color: 'white', textAlign: 'center'}}>{headline}</span>
      </div>
      <div style={{padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 10}}><MzMark size={26}/><span style={{font: `700 22px ${SANS}`, color: C.ink}}>Monzo</span></div>
      <div style={{margin: '0 16px', padding: '8px 0', borderRadius: 10, background: NAVY, color: 'white', textAlign: 'center', font: `800 20px ${SANS}`}}>Get the app</div>
    </div>
  );
};
const LibraryState = ({t}) => {
  const fan = prog(t, T.common, 0.4);
  return (
    <>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '24px 28px'}}>
        <div style={{width: 52, height: 52, borderRadius: 12, background: '#0866FF', display: 'grid', placeItems: 'center'}}><div style={{width: 30, height: 30, background: 'white', WebkitMaskImage: `url(${staticFile('logos/facebook.svg')})`, WebkitMaskSize: 'contain'}}/></div>
        <div><div style={{font: `800 32px ${SANS}`, color: C.ink}}>Ad Library</div><div style={{font: `500 22px ${SANS}`, color: C.inkDim}}>Monzo · Active ads</div></div>
        <span style={{marginLeft: 'auto'}}><Chip style={{font: `700 18px ${SANS}`}}>Illustration</Chip></span>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - fan * 0.6, filter: `blur(${fan * 3}px)`}}>
        <LibTile t={t} at={T.current - 0.1} x={30} headline="Banking made simple" bg="#2D3B55"/>
        <LibTile t={t} at={T.current + 0.1} x={320} headline="Spend abroad with no fees" bg={NAVY} img={P('photos/03-helsinki-airport-departure-hall-2.jpg')} hi={t >= T.spending}/>
        <LibTile t={t} at={T.current + 0.3} x={610} headline="Your money, sorted" bg="#3A4A66"/>
      </div>
      {fan > 0 && [-1, 0, 1].map((d) => (
        <div key={d} style={{position: 'absolute', left: 320 + d * fan * 270, top: 200 + Math.abs(d) * 30, width: 260, height: 330, borderRadius: 16, background: '#EEF0F4', border: `2px solid ${C.edge}`, transform: `rotate(${d * fan * 6}deg)`, opacity: fan,
          display: 'grid', placeItems: 'center', font: `900 30px/1.15 ${SANS}`, color: '#8A93A3', textAlign: 'center', padding: 20, boxSizing: 'border-box'}}>No fees abroad<br/><span style={{font: `600 20px ${SANS}`}}>every fintech</span></div>
      ))}
      <div style={{position: 'absolute', left: 30, right: 30, top: 600, display: 'flex', gap: 16, flexWrap: 'wrap'}}>
        {t >= T.sharp && t < T.angle - 0.1 && <span style={{transform: `scale(${pop(t, T.sharp)})`, display: 'inline-block'}}><Chip color={C.green} bg="rgba(34,165,91,.12)" border="rgba(34,165,91,.4)" style={{font: `800 32px ${SANS}`, padding: '10px 22px'}}>✓ Sharp</Chip></span>}
      </div>
      {t < T.angle - 0.1 && <Stamp t={t} at={T.generic} x={300} y={720} text="GENERIC" color={NAVY}/>}
      {t < T.angle - 0.1 && <Stamp t={t} at={T.corporate} x={640} y={760} text="CORPORATE" color={C.red} rot={5}/>}
      {t >= T.promise - 0.1 && <div style={{position: 'absolute', left: 0, right: 0, top: 600, textAlign: 'center', ...enter(t, T.promise - 0.1)}}><span style={{font: `italic 400 60px ${SERIF}`, color: C.ink}}>a <Box on={prog(t, T.promise, 0.2)}>common</Box> fintech promise</span></div>}
    </>
  );
};
const typed = (t, t0, t1, s) => s.slice(0, Math.round(s.length * clamp((t - t0) / (t1 - t0))));
const LINE = 'Your bank shouldn’t charge you to go on holiday.';
const EditorState = ({t}) => {
  const head = typed(t, T.bank - 0.35, T.holiday + 0.3, LINE);
  const punch = t < T.say - 0.05;
  return (
    <>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '24px 28px'}}>
        <div style={{width: 52, height: 52, borderRadius: 12, background: CORAL, display: 'grid', placeItems: 'center', font: `900 26px ${SANS}`, color: 'white'}}>Ad</div>
        <div><div style={{font: `800 32px ${SANS}`, color: C.ink}}>New ad · Test B</div><div style={{font: `500 22px ${SANS}`, color: C.inkDim}}>Ads Manager · Monzo</div></div>
        <span style={{marginLeft: 'auto'}}><Chip style={{font: `700 18px ${SANS}`}}>Concept</Chip></span>
      </div>
      <div style={{position: 'absolute', left: 30, right: 30, top: 120, height: 470, borderRadius: 18, overflow: 'hidden', background: NAVY}}>
        <Img src={staticFile(P('photos/03-helsinki-airport-departure-hall-2.jpg'))} style={{width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85}}/>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(20,35,60,.65), rgba(20,35,60,0) 70%)'}}/>
        <div style={{position: 'absolute', left: 26, right: 26, top: 26}}><span style={{background: CORAL, color: 'white', font: `900 62px/1.15 ${SANS}`, padding: '2px 14px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone', letterSpacing: -1.5}}>
          {head || ' '}<span style={{opacity: t < T.holiday + 0.6 && Math.floor(t * 3) % 2 === 0 ? 1 : 0}}>|</span></span></div>
      </div>
      <div style={{position: 'absolute', left: 30, right: 30, top: 620, display: 'flex', alignItems: 'center', gap: 16}}>
        <div style={{flex: 1, font: `800 36px ${SANS}`, color: C.ink}}>Spend abroad. No Monzo fees.</div>
        <div style={{padding: '16px 26px', borderRadius: 16, background: NAVY, color: 'white', font: `800 28px ${SANS}`}}>Get Monzo</div>
      </div>
      {punch && <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center'}}><span style={{font: `900 110px ${SANS}`, color: 'white', textShadow: '0 10px 30px rgba(0,0,0,.4)', transform: `scale(${pop(t, T.punchier)})`, display: 'inline-block'}}>Punchier.</span></div>}
    </>
  );
};
const MOMENTS = [['photos/01-caf-coffee-day-in-kempegowda-airport-aug.jpg', 'Airport coffee', '€3.80', 'coffee'], ['photos/04-reception-lounge-at-amantaka-luxury-reso.jpg', 'Hotel checkout', '€412.00', 'checkout'],
  ['photos/02-barcelona-taxi.jpg', 'Taxi abroad', '€24.50', 'taxi'], ['photos/05-chiringuito-passeig-de-la-ribera-sitges.jpg', 'Beach bar', '€11.00', 'beach']];
const Notif = ({t, at, merchant, amount, fee, w: W = 540}) => t >= at ? (
  <div style={{width: W, ...enter(t, at, 0.3, 24)}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px', borderRadius: 22, background: 'rgba(255,255,255,.97)', border: `2px solid ${C.edge}`, boxShadow: '0 16px 40px rgba(0,0,0,.18)'}}>
      <div style={{width: 58, height: 58, borderRadius: 14, background: fee ? '#E9ECF1' : CORAL, display: 'grid', placeItems: 'center', flex: 'none'}}>
        {fee ? <div style={{width: 26, height: 26, borderRadius: 6, border: '5px solid #8A93A3'}}/> : <MzMark size={34} color="white"/>}</div>
      <div><div style={{font: `700 20px ${SANS}`, color: C.inkDim}}>{fee ? 'Your old bank' : 'Monzo'} · now</div>
        <div style={{font: `800 30px ${SANS}`, color: C.ink}}>{merchant} · {amount}</div>
        <div style={{font: `800 24px ${SANS}`, color: fee ? C.red : CORAL}}>{fee ?? 'No extra charge'}</div></div>
    </div>
  </div>
) : null;
const MomentsState = ({t}) => {
  const k = Math.max(0, MOMENTS.findLastIndex(([, , , key]) => t >= T[key] - 0.15));
  const slide = MOMENTS.reduce((acc, [, , , key], i) => acc + (i > 0 ? prog(t, T[key] - 0.2, 0.3, Easing.inOut(Easing.cubic)) : 0), 0);
  return (
    <>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '24px 28px'}}>
        <div style={{width: 52, height: 52, borderRadius: 12, background: CORAL, display: 'grid', placeItems: 'center', font: `900 22px ${SANS}`, color: 'white'}}>1/4</div>
        <div><div style={{font: `800 32px ${SANS}`, color: C.ink}}>Carousel · the real moments</div><div style={{font: `500 22px ${SANS}`, color: C.inkDim}}>Concept · illustrative amounts</div></div>
      </div>
      <div style={{position: 'absolute', left: 30, top: 120, width: 840, height: 640, overflow: 'hidden', borderRadius: 18}}>
        <div style={{position: 'absolute', left: 0, top: 0, height: '100%', width: 840 * 4, display: 'flex', transform: `translateX(${-slide * 840}px)`}}>
          {MOMENTS.map(([src, lab, amt, key], i) => (
            <div key={i} style={{position: 'relative', width: 840, height: 640, flex: 'none'}}>
              <Img src={staticFile(P(src))} style={{width: '100%', height: '100%', objectFit: 'cover'}}/>
              <div style={{position: 'absolute', left: 24, top: 24}}><Chip color="white" bg={NAVY} style={{font: `800 28px ${SANS}`, padding: '10px 20px'}}>{lab}</Chip></div>
              <div style={{position: 'absolute', left: 150, bottom: 30}}><Notif t={t} at={T[key] + 0.1} merchant={lab} amount={amt}/></div>
            </div>
          ))}
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 790, display: 'flex', justifyContent: 'center', gap: 12}}>
        {MOMENTS.map((_, i) => <div key={i} style={{width: i === k ? 34 : 12, height: 12, borderRadius: 6, background: i === k ? CORAL : C.line}}/>)}
      </div>
    </>
  );
};
const CompareState = ({t}) => (
  <>
    <div style={{display: 'flex', padding: '24px 28px', gap: 20}}>
      <div style={{flex: 1, font: `800 32px ${SANS}`, color: C.inkDim}}>Old bank</div>
      <div style={{flex: 1, display: 'flex', alignItems: 'center', gap: 10}}><MzMark size={36} color={CORAL}/><span style={{font: `800 32px ${SANS}`, color: NAVY}}>Monzo</span></div>
    </div>
    <div style={{position: 'absolute', left: 450, top: 90, bottom: 40, width: 3, background: C.line}}/>
    {MOMENTS.map(([, lab, amt], i) => (
      <React.Fragment key={i}>
        <div style={{position: 'absolute', left: 20, top: 110 + i * 175}}><Notif t={t} at={T.fee + i * 0.15} merchant={lab} amount={amt} fee="+ foreign transaction fee" w={415}/></div>
        <div style={{position: 'absolute', left: 470, top: 110 + i * 175}}><Notif t={t} at={T.noExtra + i * 0.15} merchant={lab} amount={amt} w={415}/></div>
      </React.Fragment>
    ))}
    <div style={{position: 'absolute', left: 28, bottom: 14, font: `500 20px ${SANS}`, color: C.inkDim}}>Illustration · fees vary by bank</div>
  </>
);
const EssentialState = ({t}) => (
  <>
    <div style={{padding: '30px 34px', display: 'flex', alignItems: 'center', gap: 16}}>
      <span style={{position: 'relative', font: `800 40px ${SANS}`, color: C.inkDim}}>Another fintech bank
        <span style={{position: 'absolute', left: -4, right: -4, top: '52%', height: 5, background: C.red, transformOrigin: 'left', transform: `scaleX(${prog(t, T.fintech + 0.2, 0.25)})`}}/></span>
    </div>
    <div style={{padding: '10px 34px', font: `800 54px ${SANS}`, color: NAVY, opacity: t >= T.another + 0.2 ? 1 : 0}}>Travel essentials</div>
    {['Passport', 'Sun cream', 'Boarding pass'].map((s, i) => (
      <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, padding: '14px 34px', font: `700 44px ${SANS}`, color: C.inkDim, ...enter(t, T.another + 0.3 + i * 0.12)}}>
        <span style={{width: 46, height: 46, borderRadius: 10, background: NAVY, color: 'white', display: 'grid', placeItems: 'center', font: `900 30px ${SANS}`}}>✓</span>{s}
      </div>
    ))}
    {t >= T.essential && <div style={{display: 'flex', alignItems: 'center', gap: 20, margin: '10px 20px', padding: '14px', borderRadius: 18, background: SOFT, font: `900 50px ${SANS}`, color: CORAL, transform: `scale(${pop(t, T.essential)})`}}>
      <span style={{width: 50, height: 50, borderRadius: 10, background: CORAL, color: 'white', display: 'grid', placeItems: 'center', font: `900 32px ${SANS}`}}>✓</span>Monzo</div>}
    <MonzoCard t={t} at={T.essential + 0.15} x={480} y={560} w={380} rot={10}/>
  </>
);
const STATES = [HookState, LibraryState, EditorState, MomentsState, CompareState, EssentialState, null];

const Hero = ({t}) => {
  const k = stateAt(t);
  const [, at] = ST[k];
  const swapIn = k === 0 ? 1 : prog(t, at, 0.2);
  const ctaOut = prog(t, ST[ST.length - 1][1], 0.3, Easing.in(Easing.cubic));
  if (ctaOut >= 1) return null;
  const S = STATES[k] ?? STATES[STATES.length - 2];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - ctaOut, transform: `translateY(${ctaOut * -40}px)`}}>
      <Card t={t} at={0.1} x={HX} y={HY} w={HW} h={HH} style={{boxShadow: '0 30px 80px rgba(0,0,0,.45)', border: 'none'}}>
        <div style={{position: 'absolute', inset: 0, opacity: swapIn, filter: `blur(${(1 - swapIn) * 10}px)`}}><S t={t}/></div>
      </Card>
    </div>
  );
};

// photo stickers around the card (licensed photos, credited in SOURCES.md)
const Sticker = ({t, at, out, src, x, y, w: W, h, rot = 0}) => {
  if (t < at || t >= out + 0.3) return null;
  const o = prog(t, out, 0.25, Easing.in(Easing.cubic));
  const tt = t - at;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: h, opacity: 1 - o, transform: `translateY(${-tt * 6}px) rotate(${rot + Math.sin(tt * 0.7) * 1.2}deg) scale(${pop(t, at, 0.34) * (1 - 0.15 * o)})`}}>
      <div style={{width: '100%', height: '100%', borderRadius: 18, overflow: 'hidden', border: '9px solid white', boxShadow: '12px 18px 0 rgba(0,0,0,.35)'}}><Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}}/></div>
    </div>
  );
};
const STICKERS = () => [
  {src: P('photos/03-helsinki-airport-departure-hall-2.jpg'), at: T.spending + 0.1, out: T.common - 0.1, x: 650, y: 1150, w: 360, h: 260, rot: 6},
  {src: P('photos/05-chiringuito-passeig-de-la-ribera-sitges.jpg'), at: T.holiday + 0.2, out: T.real - 0.4, x: -40, y: 1220, w: 340, h: 260, rot: -7},
];
const Stickers = ({t}) => STICKERS().map((s, i) => <Sticker key={i} t={t} {...s}/>);

const STEPS = [
  {label: 'Audit their ads', start: T.current, done: T.promise + 0.3, note: 'generic'},
  {label: 'Sharpen the angle', start: T.punchier, done: T.holiday + 0.3, note: 'holiday line'},
  {label: 'Show the real moments', start: T.real, done: T.noExtra + 0.5, note: 'no extra charge'},
  {label: 'Position vs big banks', start: T.comparisons, done: T.essential, note: 'travel essential'},
];
const Plan = ({t}) => {
  const out = prog(t, CTA_AT - 0.1, 0.3);
  if (out >= 1 || t < T.current - 0.3) return null;
  return <div style={{position: 'absolute', inset: 0, opacity: 1 - out}}><Stepper t={t} at={T.current - 0.2} steps={STEPS} title="If I ran Monzo’s paid ads" tag="the plan" y={1390}/></div>;
};

const CUR1 = [[980, 1750, 0.3], [960, 860, T.pull - 0.4], [960, 860, T.pull], [960, 990, T.pull + 0.18], [960, 990, T.mz0 + 0.3],
  [560, 900, T.spending], [560, 1120, T.promise], [500, 690, T.bank - 0.4], [900, 1080, T.bank + 0.3], [620, 1210, T.beach], [700, 1100, T.noExtra + 0.6]];
const CLICKS1 = [T.pull, T.bank - 0.4];
const CUR2 = [[980, 1750, T.turns - 0.3], [700, 690, T.fintech], [600, 1030, T.essential]];
const CLICKS2 = [T.essential];

const S_MAIN1 = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Glow x={540} y={900} r={700} a={0.14}/>
      <Hero t={t}/>
      <Stickers t={t}/>
      <Plan t={t}/>
      <HeadCursor t={t} path={CUR1} clicks={CLICKS1} size={130}/>
      <Ripple t={t} at={T.pull} x={960} y={860}/>
      <Ripple t={t} at={T.bank - 0.4} x={500} y={690}/>
    </AbsoluteFill>
  );
};
// coral chapter: the underdog
const BankBlock = ({t, at, x, y, s = 1}) => {
  if (t < at) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 300 * s, height: 340 * s, transform: `scale(${pop(t, at)})`, transformOrigin: 'bottom center'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 80 * s, background: '#FFD2CC', clipPath: 'polygon(50% 0, 100% 100%, 0 100%)'}}/>
      <div style={{position: 'absolute', left: 20 * s, right: 20 * s, top: 90 * s, bottom: 40 * s, display: 'flex', justifyContent: 'space-between'}}>{[0, 1, 2, 3].map((k) => <div key={k} style={{width: 34 * s, background: '#FFE3E0', borderRadius: 4}}/>)}</div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 36 * s, background: '#FFD2CC', borderRadius: 4}}/>
    </div>
  );
};
const S_UNDERDOG = () => {
  const t = useT();
  const toAd = prog(t, T.tagline - 0.3, 0.35);
  return (
    <AbsoluteFill>
      {t < T.bigger - 0.2 && <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', ...enter(t, T.comparisons - 0.1, 0.3, 20)}}>
        <div style={{font: `900 130px/1 ${SANS}`, color: 'white', letterSpacing: -4}}>Comparison</div>
        <div style={{display: 'inline-block', marginTop: 14, padding: '4px 26px', background: NAVY, font: `900 130px/1 ${SANS}`, color: 'white', letterSpacing: -4, transform: 'rotate(-2deg)'}}>ads.</div>
      </div>}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - toAd, filter: `blur(${toAd * 10}px)`}}>
        <BankBlock t={t} at={T.bigger - 0.2} x={60} y={520} s={1.1}/>
        <BankBlock t={t} at={T.bigger} x={410} y={470} s={1.25}/>
        <BankBlock t={t} at={T.bigger + 0.2} x={770} y={540} s={0.95}/>
        <Stamp t={t} at={T.exploit} x={540} y={1010} text="BIG BANKS" color={NAVY} size={56} rot={-3}/>
        <MonzoCard t={t} at={T.underdog - 0.1} x={360} y={1120} w={360} rot={-8}/>
        {t >= T.underdog + 0.2 && <div style={{position: 'absolute', left: 0, right: 0, top: 1400, textAlign: 'center', transform: `scale(${pop(t, T.underdog + 0.2)})`}}><Chip color={CORAL} bg="white" style={{font: `900 36px ${SANS}`, padding: '12px 26px'}}>The underdog</Chip></div>}
      </div>
      {toAd > 0 && (
        <div style={{position: 'absolute', left: 110, top: 520, width: 860, ...enter(t, T.tagline - 0.2, 0.35, 30)}}>
          <div style={{borderRadius: 30, background: NAVY, padding: '50px 46px', boxShadow: '0 30px 80px rgba(0,0,0,.35)'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}><MzMark size={46} color={CORAL}/><span style={{font: `700 26px ${SANS}`, color: '#C8D0DE'}}>Monzo · Sponsored · Concept</span></div>
            <div style={{marginTop: 34, font: `900 92px/1.02 ${SANS}`, color: 'white', letterSpacing: -3, opacity: t >= T.big ? 1 : 0}}>Big banks tax your travel.</div>
            <div style={{marginTop: 20, font: `900 92px/1.02 ${SANS}`, color: CORAL, letterSpacing: -3, opacity: t >= T.monzo3 ? 1 : 0, transform: `scale(${t >= T.monzo3 ? pop(t, T.monzo3) : 1})`, transformOrigin: 'left center'}}>Monzo doesn’t.</div>
          </div>
        </div>
      )}
      {toAd > 0 && <MonzoCard t={t} at={T.doesnt} x={560} y={1150} w={380} rot={8}/>}
    </AbsoluteFill>
  );
};
const S_MAIN2 = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Glow x={540} y={900} r={700} a={0.14}/>
      <Hero t={t}/>
      <Plan t={t}/>
      {t < CTA_AT && <HeadCursor t={t} from={T.turns - 0.3} path={CUR2} clicks={CLICKS2} size={130}/>}
      <Ripple t={t} at={T.essential} x={600} y={1030}/>
      {t >= CTA_AT && <CommentCTA t={t} at={CTA_AT} keyword="MONZO" typeAt={CTA_AT + 0.4} sendAt={CTA_AT + 1.1} guideAt={CTA_AT + 1.4} head={[540, 760]}
        guide={{title: ['Monzo', 'ad teardown', '+ 3 concepts'], tag: 'THE BREAKDOWN', colors: ['#FF7A6E', CORAL, '#C2362B']}}/>}
      {t >= CTA_AT && <Actor t={t} appear={CTA_AT + 0.05} size={240} badge={1} ring={CORAL} boil={0.4} trail={false} boops={[CTA_AT + 1.5]} path={[{t: 0, x: 540, y: 760}]}
        states={[{from: CTA_AT, to: CTA_AT + 1.4, look: [540, 1350]}, {from: CTA_AT + 1.4, to: END, mood: 'happy'}]}/>}
    </AbsoluteFill>
  );
};
const S_OUTRO = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Glow x={540} y={900} r={640} a={0.2 * prog(t, OUTRO, 0.4)}/>
      <FollowOutro t={t} T={T_FOL}/>
      <Actor t={t} appear={T_FOL.at + 0.04} size={210} badge={1} ring={CORAL} boil={0.4} trail={false} boops={[T_FOL.click + 0.04, T_FOL.handle]} path={[{t: 0, x: 540, y: 700}]}
        states={[{from: T_FOL.at, to: T_FOL.click, look: [540, 1170]}, {from: T_FOL.click, to: T_FOL.handle + 0.5, mood: 'happy'}, {from: T_FOL.handle + 0.5, to: END, look: [540, 1450]}]}/>
    </AbsoluteFill>
  );
};

const DOG_FROM = T.comparisons - 0.35, DOG_TO = T.turns - 0.3;
const SCENES = [
  {from: 0, theme: 'brand', Comp: S_MAIN1},
  {from: DOG_FROM, theme: 'accent', enter: 'swap', Comp: S_UNDERDOG},
  {from: DOG_TO, theme: 'brand', enter: 'swap', Comp: S_MAIN2},
  {from: OUTRO, theme: 'brand', enter: 'swap', Comp: S_OUTRO},
];
const CAPS_T = CAPS.map((p, i) => ({...p, end: p.end ?? CAPS[i + 1]?.words[0].t}));

const CUES = [
  ...stageCues(SCENES),
  c('click', T.pull), c('whoosh', T.pull + 0.05, 0.6), ...ticks(T.pull + 0.1, T.mz0 - 0.05, 18, 'out', 'tick_a', 0.45), c('success', T.mz0), c('pop_4', T.mz0 + 0.1),
  c('whoosh_soft', T.current - 0.25, 0.6), c('pop_1', T.current - 0.1), c('pop_2', T.current + 0.1), c('pop_3', T.current + 0.3), c('success', T.sharp, 0.4), c('strike', T.generic), c('strike', T.corporate),
  c('pop_2', T.spending), c('whoosh', T.common, 0.5), c('marker', T.promise, 0.5),
  c('pop_4', T.punchier), c('click', T.bank - 0.4), ...typing(T.bank - 0.35, LINE, LINE.length / (T.holiday + 0.65 - T.bank), 0.45),
  c('pop_1', T.coffee + 0.1), c('whoosh_soft', T.checkout - 0.2, 0.5), c('pop_2', T.checkout + 0.1), c('whoosh_soft', T.taxi - 0.2, 0.5), c('pop_3', T.taxi + 0.1), c('whoosh_soft', T.beach - 0.2, 0.5), c('pop_4', T.beach + 0.1),
  c('alert', T.fee, 0.5), c('success', T.noExtra, 0.6),
  c('pop_2', T.bigger), c('strike', T.exploit), c('pop_3', T.underdog - 0.1), c('whoosh', T.tagline - 0.3, 0.6), c('pop_2', T.big), c('pop_4', T.monzo3), c('success', T.doesnt, 0.6),
  c('strike', T.fintech + 0.2), c('click', T.essential), c('success', T.essential, 0.7),
  ...typing(CTA_AT + 0.4, 'MONZO', 5 / 0.3, 0.6), c('send', CTA_AT + 1.1), c('pop_3', CTA_AT + 1.4), c('notify', CTA_AT + 1.9, 0.7),
  ...ticks(T_FOL.fill + 0.07, T_FOL.fill + 0.47, 10, 'out', 'tick_a', 0.35), c('pop_3', T_FOL.button), c('whoosh_soft', T_FOL.cursorIn, 0.7),
  c('click', T_FOL.click), c('success', T_FOL.click + 0.06), c('pop_4', T_FOL.click + 0.2, 0.6), c('whoosh', T_FOL.handle, 0.6), c('marker', T_FOL.handle + 0.6, 0.6),
];

const Video = () => (
  <>
    <Stage scenes={SCENES}/>
    <Captions phrases={CAPS_T.filter((p) => p.words[0].t < DOG_FROM || p.words[0].t >= DOG_TO)} theme="dark"/>
    <Captions phrases={CAPS_T.filter((p) => p.words[0].t >= DOG_FROM && p.words[0].t < DOG_TO)} theme="white"/>
    <Audio src={staticFile(META.voice)}/>
    <SoundLayer cues={CUES} music={MUSIC} voiceLufs={META.voiceLufs}/>
  </>
);

registerRoot(() => <Composition id="Reel" component={Video} durationInFrames={Math.round(END * 30)} fps={30} width={1080} height={1920}/>);
