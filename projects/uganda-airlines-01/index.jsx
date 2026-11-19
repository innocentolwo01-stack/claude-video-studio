// uganda-airlines-01 — "If I ran their ads", Ep. 3: Uganda Airlines. Same build as monzo-demo-04 (white mrcreates look),
// in the airline's logo colours (black / yellow / red, sampled from the official logo SVG).
// Shots: wall spin → generic airline-ad grid ("riveting") → booking search ("to: a plane") → route card (direct LGW → EBB)
// → black punch beat ("the landing.") → ad editor → coverflow of real moments → old way vs one flight → yellow chapter
// (diaspora audience + tagline poster) → boarding pass "the way home" → comment CTA → follow outro.
// All ads shown are labelled concepts. Real logo from public/logos (see SOURCES.md); photos credited in SOURCES.md.
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Audio, Img, staticFile, Easing, spring} from 'remotion';
import {C, SANS, SERIF, MONO, useT, prog, lerp, enter, clamp, Stage, Captions, hexA} from '../../kit/kit.jsx';
import {HeadCursor} from '../../kit/components.jsx';
import {CommentCTA} from '../../kit/ui-v3.jsx';
import {Actor} from '../../kit/character.jsx';
import {FollowOutro} from '../../kit/cta-v3.jsx';
import {SoundLayer, MUSIC, c, ticks, typing, stageCues} from '../../kit/audio.jsx';
import {PhoneFrame, Shine, Coverflow, FrontCard} from '../../kit/premium.jsx';
import {CAPS} from './caps.js';
import WORDS from './words.json';
import META from './meta.json';

const INK = '#131718', RED = '#E91D26', GOLD = '#FFD42A', MINT = '#1FA463', NAVY = '#14233C';
const PH = (f) => `projects/uganda-airlines-01/photos/${f}`;
const IMG = {
  crj: PH('06-uganda-airlines-5x-equ-bombardier-crj-90.jpg'),
  crj2: PH('05-uganda-airlines-5x-equ-bombardier-crj-90.jpg'),
  crj3: PH('07-5xequ-dgaa.jpg'),
  gatwick: PH('04-parked-aircraft-at-london-gatwick-airpor.jpg'),
  arrivals: PH('20-entebbe-international-airport-2009-001.jpg'),
  rolex: PH('02-changing-the-rolex-egg-1.jpg'),
  rolexShop: PH('01-rolex-chapati-shop.jpg'),
  gorilla: PH('10-mountain-gorilla-toddler-of-the-nkuringo.jpg'),
  nile: PH('11-source-of-the-nile-jinja-uganda.jpg'),
  nile2: PH('10-river-nile-jinja-uganda.jpg'),
};
const LOGO = 'logos/uganda-airlines.svg', TAIL = 'logos/uganda-airlines-tail.svg';

// ---------- cue times from the spoken words ----------
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
let cursor = 0;
const q = (...alts) => {
  const hit = WORDS.find((x) => x.t >= cursor - 1e-6 && alts.some((a) => norm(x.w).startsWith(norm(a))));
  if (!hit) throw new Error(`cue not found: ${alts.join('/')} after ${cursor.toFixed(2)}`);
  cursor = hit.t + 0.01;
  return hit.t;
};
const T = {};
T.running = q('running'); T.forEnd = WORDS.find((x) => x.w.startsWith('for')).end; T.ua0 = q('Uganda'); T.spin = T.forEnd - 0.15;
T.airline = q('Airline'); T.plane = q('plane'); T.airbus = q('Airbus'); T.seats = q('seats'); T.legroom = q('legroom'); T.riveting = q('Riveting');
T.but = q('But'); T.nobody = q('nobody'); T.flight = q('flight'); T.sit = q('sit'); T.plane2 = q('plane');
T.and1 = q('And'); T.ua1 = q('Uganda'); T.has = q('has'); T.better = q('better'); T.direct = q('direct'); T.from = q('from'); T.london = q('London');
T.entebbe = q('Entebbe'); T.no = q('No'); T.stopover = q('stopover');
T.so = q('So'); T.stop = q('stop'); T.plane3 = q('plane'); T.start = q('start'); T.landing = q('landing');
T.say = q('Say'); T.skip = q('Skip'); T.land = q('Land'); T.home1 = q('home');
T.then = q('Then'); T.real = q('real'); T.mum = q('Mum'); T.arrivals = q('arrivals'); T.first = q('first'); T.rolex = q('rolex');
T.gorillas = q('gorillas'); T.bwindi = q('Bwindi'); T.source = q('source'); T.nile = q('Nile');
T.and2 = q('And'); T.compare = q('compare'); T.old = q('old'); T.layover = q('layover'); T.dubai = q('Dubai'); T.sandwich = q('sandwich');
T.with = q('with'); T.one = q('one'); T.straight = q('straight'); T.home2 = q('home');
T.then2 = q('Then'); T.diaspora = q('diaspora'); T.tagline = q('tagline'); T.fly = q('Fly'); T.crane = q('Crane'); T.home3 = q('home');
T.and3 = q('And'); T.turns = q('turns'); T.ua2 = q('Uganda'); T.national = q('national'); T.airline2 = q('airline'); T.way = q('way'); T.home4 = q('home');

const VOICE_END = META.duration;
const CTA_AT = VOICE_END + 0.1;
const OUTRO = VOICE_END + 2.4;
const T_FOL = {at: OUTRO + 0.04, fill: OUTRO + 0.31, button: OUTRO + 0.71, cursorIn: OUTRO + 0.85, click: OUTRO + 1.31, handle: OUTRO + 1.77};
const END = OUTRO + 3.9;

const PUNCH_FROM = T.so - 0.08, PUNCH_TO = T.say - 0.12;
const DOG_FROM = T.then2 - 0.15, DOG_TO = T.and3 - 0.1;

// ---------- motion helpers ----------
const spr = (t, at, cfg = {damping: 12, stiffness: 170, mass: 0.7}) => (t < at ? 0 : spring({frame: (t - at) * 30, fps: 30, config: cfg}));
const SOFT = {damping: 15, stiffness: 120, mass: 0.9};
const BOUNCY = {damping: 9, stiffness: 220, mass: 0.6};
const shake = (t, hits, amp = 10) => hits.reduce((acc, h) => {
  const d = t - h; if (d < 0 || d > 0.5) return acc;
  const e = Math.exp(-d * 11); return [acc[0] + Math.sin(d * 90) * amp * e, acc[1] + Math.cos(d * 75) * amp * 0.6 * e];
}, [0, 0]);
const typed = (t, t0, t1, s) => s.slice(0, Math.round(s.length * clamp((t - t0) / (t1 - t0))));

// ---------- small pieces ----------
const Logo = ({w = 360, style}) => <Img src={staticFile(LOGO)} style={{width: w, height: w * 102.4 / 439.5, display: 'block', ...style}}/>;
const Tail = ({h = 60, style}) => <Img src={staticFile(TAIL)} style={{height: h, width: h * 94 / 80, display: 'block', ...style}}/>;
const Check = ({size = 40, color = MINT, stroke = 'white'}) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={{flex: 'none'}}><circle cx="20" cy="20" r="20" fill={color}/><path d="M11 20.5l6 6 12-13" fill="none" stroke={stroke} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const Cross = ({size = 40, color = RED}) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={{flex: 'none'}}><circle cx="20" cy="20" r="20" fill={color}/><path d="M13 13l14 14M27 13L13 27" stroke="white" strokeWidth="4.5" strokeLinecap="round"/></svg>
);
const Plane = ({size = 34, color = INK, rot = 0}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{flex: 'none', transform: `rotate(${rot}deg)`}}><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" fill={color}/></svg>
);
const ConceptTag = ({style}) => <div style={{position: 'absolute', padding: '5px 12px', borderRadius: 999, background: 'rgba(19,23,24,.6)', font: `800 14px ${MONO}`, color: 'white', letterSpacing: 2, ...style}}>CONCEPT</div>;
const FloorShadow = ({x, y, w, a = 0.22}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y - w * 0.07, width: w, height: w * 0.14, borderRadius: '50%', background: `radial-gradient(closest-side, rgba(19,23,24,${a}), rgba(19,23,24,0))`}}/>
);
const Reflect = ({x, y, w, h, opacity = 0.18, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: 'scaleY(-1)', transformOrigin: 'top', opacity,
    WebkitMaskImage: 'linear-gradient(0deg, transparent 62%, #000 100%)', maskImage: 'linear-gradient(0deg, transparent 62%, #000 100%)', pointerEvents: 'none'}}>{children}</div>
);
const Stamp = ({t, at, x, y, text, color = RED, rot = -6, size = 64, until = 1e9}) => {
  if (t < at || t >= until) return null;
  const s = spr(t, at, BOUNCY);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot + (1 - s) * 14}deg) scale(${lerp(2.4, 1, s)})`, opacity: clamp(s * 3), padding: '8px 30px',
    border: `8px solid ${color}`, borderRadius: 16, color, background: 'rgba(255,255,255,.96)', font: `900 ${size}px ${SANS}`, letterSpacing: 3, whiteSpace: 'nowrap', boxShadow: '0 20px 44px rgba(19,23,24,.25)', zIndex: 20}}>{text}</div>;
};
const Tag = ({t, at, x, y, children, rot = 0, bg = 'white', color = INK, until = 1e9, size = 40, border = true, z = 15}) => {
  if (t < at || t >= until) return null;
  const s = spr(t, at, BOUNCY);
  const o = 1 - prog(t, until - 0.2, 0.2);
  return <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) translateY(${(1 - s) * 50}px) scale(${s})`, opacity: o, padding: '16px 30px', borderRadius: 22, background: bg, color,
    font: `800 ${size}px ${SANS}`, letterSpacing: -0.5, boxShadow: '0 22px 46px rgba(19,23,24,.22)', whiteSpace: 'nowrap', border: border ? `4px solid ${INK}` : 'none', display: 'flex', alignItems: 'center', gap: 14, zIndex: z}}>{children}</div>;
};
const Pill = ({t, at, x = 540, y, children, until = 1e9, size = 60}) => {
  if (t < at || t >= until) return null;
  const s = spr(t, at, BOUNCY);
  const o = 1 - prog(t, until - 0.2, 0.2);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${s})`, opacity: o, padding: '16px 50px', borderRadius: 999, background: 'white', border: `7px solid ${INK}`,
    boxShadow: '0 18px 40px rgba(19,23,24,.18)', whiteSpace: 'nowrap', font: `900 ${size}px ${SANS}`, color: INK, letterSpacing: -1, zIndex: 16, display: 'flex', alignItems: 'center', gap: 18}}>{children}</div>;
};
const Push = ({t, at, title = 'Uganda Airlines', body, sub, w: W = 440, x = 14, y = 60}) => {
  if (t < at) return null;
  const s = spr(t, at, {damping: 13, stiffness: 200, mass: 0.6});
  return (
    <div style={{position: 'absolute', left: x, top: y + (1 - s) * -110, width: W, opacity: clamp(s * 1.6), zIndex: 5}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderRadius: 24, background: 'rgba(248,249,252,.97)', boxShadow: '0 14px 34px rgba(0,0,0,.22)'}}>
        <div style={{width: 50, height: 50, borderRadius: 12, background: 'white', border: `2px solid ${C.edge}`, display: 'grid', placeItems: 'center', flex: 'none'}}><Tail h={34}/></div>
        <div style={{flex: 1, minWidth: 0}}>
          <div style={{display: 'flex', justifyContent: 'space-between', font: `700 17px ${SANS}`, color: '#111'}}><span>{title}</span><span style={{color: '#888', fontWeight: 500}}>now</span></div>
          <div style={{font: `600 18px/1.25 ${SANS}`, color: '#222'}}>{body}</div>
          {sub && <div style={{font: `800 17px ${SANS}`, color: RED}}>{sub}</div>}
        </div>
      </div>
    </div>
  );
};

// ---------- light curved wall (opener) ----------
const WallLight = ({cards, angle, cy = 1010, R = 1250, cw = 440, ch = 760, perspective = 900}) => {
  const n = cards.length, step = 360 / n;
  const items = [];
  cards.forEach((card, i) => {
    let a = i * step + angle;
    a = ((a + 180) % 360 + 360) % 360 - 180;
    if (Math.abs(a) < 86) items.push({card, i, a});
  });
  items.sort((p, q2) => Math.abs(p.a) - Math.abs(q2.a));
  const place = (a) => `translate3d(${Math.sin(a * Math.PI / 180) * R}px, 0px, ${-Math.cos(a * Math.PI / 180) * R + R * 0.62}px) rotateY(${-a}deg)`;
  const ribs = [];
  for (let k = -12; k <= 12; k++) {
    const a = k * 7.5 + (angle % 7.5);
    if (Math.abs(a) > 86) continue;
    ribs.push(<div key={'r' + k} style={{position: 'absolute', left: 539, top: cy - 900, width: 2, height: 1800, background: INK, opacity: 0.07, transform: place(a)}}/>);
  }
  const bands = [-3, -2, -1, 0, 1, 2, 3].map((k) => (
    <div key={'b' + k} style={{position: 'absolute', left: 0, right: 0, top: cy + k * 230, height: 2, background: INK, opacity: 0.05,
      transform: `perspective(${perspective}px) rotateX(${k * -9}deg)`, transformOrigin: `540px ${-k * 230}px`}}/>
  ));
  return (
    <div style={{position: 'absolute', inset: 0, perspective, perspectiveOrigin: `540px ${cy}px`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d'}}>
        {bands}{ribs}
        {items.map(({card, i, a}) => {
          const edge = Math.abs(a) / 86;
          const face = (
            <div style={{position: 'absolute', inset: 0, borderRadius: 30, overflow: 'hidden', border: `5px solid ${INK}`, boxSizing: 'border-box', background: '#DDE1E8'}}>
              {card.render(false)}
              <div style={{position: 'absolute', inset: 0, background: `rgba(255,255,255,${0.18 + 0.25 * (1 - edge)})`}}/>
            </div>
          );
          return (
            <div key={i} style={{position: 'absolute', left: 540 - cw / 2, top: cy - ch / 2, width: cw, height: ch, transform: place(a), filter: `blur(${1 + (1 - edge) * 2}px)`}}>
              <div style={{position: 'absolute', inset: 0, boxShadow: '0 30px 60px rgba(19,23,24,.18)', borderRadius: 30}}/>
              {face}
              <Reflect x={0} y={ch + 10} w={cw} h={ch} opacity={0.16}>{face}</Reflect>
            </div>
          );
        })}
      </div>
    </div>
  );
};
const BrandCard = ({name, ep, color, img, logo}) => () => (
  <div style={{position: 'absolute', inset: 0, background: `linear-gradient(160deg, ${color}, ${hexA('#000000', 0.5)} 150%)`}}>
    {img && <Img src={staticFile(img)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8}}/>}
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,.2), rgba(0,0,0,0) 35%, rgba(0,0,0,.55))'}}/>
    <div style={{position: 'absolute', left: 22, top: 24, padding: '8px 16px', borderRadius: 999, background: 'rgba(0,0,0,.45)', font: `800 20px ${SANS}`, color: 'white', letterSpacing: 1}}>
      <span style={{color: GOLD}}>●</span> {ep} · IF I RAN THEIR ADS</div>
    <div style={{position: 'absolute', left: 24, right: 24, bottom: 34, display: 'flex', alignItems: 'center', gap: 14}}>
      {logo && <div style={{width: 64, height: 64, background: 'white', WebkitMaskImage: `url(${staticFile(logo)})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center'}}/>}
      <div style={{font: `900 62px/1 ${SANS}`, color: 'white', letterSpacing: -2}}>{name}</div>
    </div>
  </div>
);
const UAFace = () => (
  <div style={{position: 'absolute', inset: 0, background: '#DCE6EE'}}>
    <Img src={staticFile(IMG.crj)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '42% 50%'}}/>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(19,23,24,.35), rgba(19,23,24,0) 30%, rgba(19,23,24,0) 55%, rgba(19,23,24,.25))'}}/>
    <div style={{position: 'absolute', left: 22, top: 26, padding: '9px 18px', borderRadius: 999, background: 'rgba(0,0,0,.5)', font: `800 21px ${SANS}`, color: 'white', letterSpacing: 1}}>
      <span style={{color: GOLD}}>●</span> EP 3 · IF I RAN THEIR ADS</div>
    <div style={{position: 'absolute', left: 22, right: 22, bottom: 26, padding: '22px 20px', borderRadius: 26, background: 'white', boxShadow: '0 16px 34px rgba(0,0,0,.3)'}}>
      <Logo w={420}/>
    </div>
  </div>
);
const PhotoCard = (img, pos = '50% 50%') => () => <div style={{position: 'absolute', inset: 0}}><Img src={staticFile(img)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}}/></div>;
const WALL = [
  {render: UAFace},
  {render: BrandCard({name: 'Ryanair', ep: 'EP 1', color: '#073590', img: 'projects/ryanair-paid-ads-01/img/plane-landing.png', logo: 'logos/ryanair.svg'})},
  {render: PhotoCard(IMG.gorilla)},
  {render: BrandCard({name: 'Monzo', ep: 'EP 2', color: '#14233C', img: 'projects/monzo-paid-ads-01/photos/05-chiringuito-passeig-de-la-ribera-sitges.jpg', logo: 'logos/monzo.svg'})},
  {render: PhotoCard(IMG.nile)},
  {render: BrandCard({name: 'Nike', ep: 'EP ?', color: '#222222'})},
  {render: PhotoCard(IMG.rolexShop)},
  {render: BrandCard({name: 'Spotify', ep: 'EP ?', color: '#1DB954'})},
  {render: PhotoCard(IMG.crj3)},
  {render: BrandCard({name: 'Netflix', ep: 'EP ?', color: '#B20710'})},
  {render: PhotoCard(IMG.arrivals)},
  {render: BrandCard({name: 'IKEA', ep: 'EP ?', color: '#0058A3'})},
  {render: BrandCard({name: 'Airbnb', ep: 'EP ?', color: '#FF5A5F'})},
  {render: BrandCard({name: 'Duolingo', ep: 'EP ?', color: '#3E9F02'})},
];
const FLICK = [['Ryanair', '#073590'], ['Monzo', '#FF4F40'], ['Nike', '#111111'], ['Spotify', '#1DB954'], ['Netflix', '#E50914'], ['Airbnb', '#FF5A5F'], ['IKEA', '#0058A3'], ['Duolingo', '#58CC02']];

// ---------- SHOT A: opener ----------
const FC = {x: 540, y: 1030, w: 520, h: 900};
const Opener = ({t}) => {
  const out = prog(t, T.airline - 0.3, 0.5, Easing.inOut(Easing.cubic));
  if (out >= 1) return null;
  const u = clamp((t - T.spin) / (T.ua0 - T.spin));
  const eased = 1 - Math.pow(1 - u, 3);
  const settle = t > T.ua0 ? spring({frame: (t - T.ua0) * 30, fps: 30, config: {damping: 10, stiffness: 140, mass: 0.6}}) : 1;
  const angle = t < T.spin ? t * 7 : T.spin * 7 + 600 * eased + (t > T.ua0 ? (1 - settle) * 16 : 0);
  const landed = t >= T.ua0;
  const [fname, fcol] = FLICK[Math.floor(20 * eased) % FLICK.length];
  const flickBlur = !landed && t >= T.spin ? Math.max(0, 7 * (1 - eased)) : 0;
  const hit = landed ? spr(t, T.ua0, BOUNCY) : 0;
  const cardScale = (landed ? lerp(1.08, 1, hit) : 1) * (1 - out * 0.4);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `scale(${1 + out * 0.35})`, transformOrigin: '540px 1010px'}}>
        <WallLight cards={WALL} angle={angle}/>
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - prog(t, T.airline - 0.1, 0.25), transform: `translateY(${out * 110}px)`}}>
        <FloorShadow x={540} y={FC.y + FC.h / 2 + 40} w={560} a={0.25}/>
        <FrontCard t={t} at={0.05} x={FC.x} y={FC.y} w={FC.w} h={FC.h} outline={INK} scale={cardScale}
          pill={<span style={{font: `900 70px ${SANS}`, color: INK, letterSpacing: -1}}>EP <span style={{color: RED}}>{landed ? '3' : '?'}</span></span>}>
          {!landed ? (
            <div style={{position: 'absolute', inset: 0, background: t < T.spin ? '#FFF8DA' : fcol, display: 'grid', placeItems: 'center'}}>
              {t < T.spin ? <div style={{textAlign: 'center'}}>
                  <div style={{width: 160, height: 160, margin: '0 auto', borderRadius: 80, border: `7px solid ${INK}`, display: 'grid', placeItems: 'center', font: `500 120px ${SANS}`, color: INK}}>?</div>
                  <div style={{marginTop: 34, font: `900 60px ${SANS}`, color: INK, letterSpacing: -1}}>WHICH BRAND?</div>
                  <div style={{marginTop: 12, font: `500 24px ${MONO}`, color: RED, letterSpacing: 3}}>IF I RAN THEIR ADS</div></div>
                : <div style={{font: `900 104px ${SANS}`, color: 'white', letterSpacing: -3, filter: `blur(${flickBlur}px)`, transform: `translateY(${(Math.floor(20 * eased) % 2 ? -1 : 1) * flickBlur * 3}px)`}}>{fname}</div>}
              <div style={{position: 'absolute', inset: 24, borderRadius: 42, border: `5px dashed ${t < T.spin ? hexA(INK, 0.45) : 'rgba(255,255,255,.45)'}`}}/>
            </div>
          ) : <UAFace/>}
          {landed && <Shine t={t} at={T.ua0} period={2.4} strength={0.3} radius={54}/>}
        </FrontCard>
        {landed && <div style={{position: 'absolute', left: FC.x - FC.w / 2, top: FC.y - FC.h / 2, width: FC.w, height: FC.h, borderRadius: 64, border: `6px solid ${GOLD}`,
          transform: `scale(${1 + prog(t, T.ua0, 0.6) * 0.18})`, opacity: 1 - prog(t, T.ua0, 0.6)}}/>}
      </div>
    </div>
  );
};

// ---------- SHOT B: the generic airline-ad grid ----------
const TILE_W = 300, TILE_H = 372;
const GRID_X = (i) => 540 - TILE_W * 1.5 - 24 + (i % 3) * (TILE_W + 24);
const GRID_Y = (i) => 560 + Math.floor(i / 3) * (TILE_H + 24);
const AIR = [
  ['skyways', '#3D63DD', 'Our new fleet.', '30% 50%'], ['aero_one', '#2BA6A0', 'Fly in comfort.', '70% 60%'], ['jetline', '#7A5AF8', 'More legroom.', '55% 40%'],
  ['flyco', '#3A7BD5', 'Seats that recline.', '15% 50%'], null, ['nimbus_air', '#14A3C7', 'Your seat awaits.', '85% 50%'],
  ['cloudjet', '#5B6CF0', 'Extra legroom.', '45% 70%'], ['horizon', '#1E9E8C', 'Meet our new plane.', '60% 30%'], ['azure_air', '#8B5CF6', 'Comfort, upgraded.', '25% 40%'],
];
const Tile = ({name, color, headline, pos, ua, img = IMG.gatwick}) => (
  <div style={{width: TILE_W, height: TILE_H, borderRadius: 24, overflow: 'hidden', background: 'white', border: `3px solid ${ua ? INK : C.edge}`, boxSizing: 'border-box', boxShadow: '0 18px 40px rgba(19,23,24,.12)'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 10, height: 56, padding: '0 14px'}}>
      <div style={{width: 32, height: 32, borderRadius: 16, background: ua ? 'white' : color, border: ua ? `2px solid ${C.edge}` : 'none', display: 'grid', placeItems: 'center', overflow: 'hidden'}}>{ua && <Tail h={20}/>}</div>
      <div><div style={{font: `700 16px ${SANS}`, color: '#111'}}>{name}</div><div style={{font: `500 12px ${SANS}`, color: '#777'}}>Sponsored</div></div>
    </div>
    <div style={{position: 'relative', width: TILE_W, height: TILE_W - 6, overflow: 'hidden'}}>
      <Img src={staticFile(img)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: 'scale(1.6)'}}/>
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${hexA(color, 0.15)}, ${hexA(color, 0.75)})`}}/>
      <div style={{position: 'absolute', left: 16, right: 16, bottom: 18, font: `900 28px/1.05 ${SANS}`, color: 'white', letterSpacing: -1}}>{headline}</div>
    </div>
  </div>
);
const GridShot = ({t}) => {
  const at0 = T.airline - 0.1;
  if (t < at0 || t >= T.nobody + 0.6) return null;
  const grey = prog(t, T.riveting, 0.4);
  const chips = [[0, 'NEW AIRBUS', T.airbus], [2, 'SEATS', T.seats], [6, 'LEGROOM', T.legroom]];
  return (
    <div style={{position: 'absolute', inset: 0}}>
      {AIR.map((a, i) => {
        const order = [0, 1, 2, 3, 0, 4, 5, 6, 7][i];
        const inS = spr(t, at0 + (i === 4 ? 0 : 0.05 + order * 0.04), BOUNCY);
        const fall = prog(t, T.but + (i % 3) * 0.05 + Math.floor(i / 3) * 0.04, 0.45, Easing.in(Easing.cubic));
        const ua = i === 4;
        return (
          <div key={i} style={{position: 'absolute', left: GRID_X(i), top: GRID_Y(i), transform: `translateY(${(1 - inS) * 160 + fall * 1000}px) rotate(${fall * (i % 2 ? 14 : -14)}deg) scale(${0.6 + 0.4 * inS})`,
            opacity: clamp(inS * 2) * (1 - fall), filter: grey > 0 ? `grayscale(${grey * 0.9}) brightness(${1 - grey * 0.08})` : undefined}}>
            {ua ? <Tile name="ugandaairlines" color={INK} headline="Experience our new Airbus." pos="40% 50%" ua img={IMG.crj2}/> : <Tile name={a[0]} color={a[1]} headline={a[2]} pos={a[3]}/>}
          </div>
        );
      })}
      {chips.map(([i, lab, at]) => t >= at && t < T.but + 0.1 && (
        <div key={i} style={{position: 'absolute', left: GRID_X(i) + TILE_W / 2, top: GRID_Y(i) + 40, transform: `translate(-50%, 0) rotate(${i === 2 ? 5 : -5}deg) scale(${spr(t, at, BOUNCY)})`, zIndex: 9,
          padding: '10px 22px', borderRadius: 14, background: GOLD, border: `4px solid ${INK}`, font: `900 30px ${SANS}`, color: INK, letterSpacing: 1, boxShadow: '0 14px 30px rgba(19,23,24,.25)'}}>{lab}</div>
      ))}
      <Stamp t={t} at={T.riveting} x={540} y={1010} text="RIVETING." color={INK} rot={-7} size={100} until={T.but + 0.1}/>
      {t >= T.riveting + 0.15 && t < T.but + 0.1 && ['z', 'z', 'Z'].map((z, k) => {
        const u = ((t - T.riveting - 0.15 - k * 0.12) % 1.2) / 1.2;
        if (t - T.riveting - 0.15 - k * 0.12 < 0) return null;
        return <div key={k} style={{position: 'absolute', left: 820 + k * 46 + u * 40, top: 900 - u * 160 - k * 30, font: `900 ${50 + k * 16}px ${SANS}`, color: INK, opacity: 1 - u, zIndex: 21}}>{z}</div>;
      })}
    </div>
  );
};

// ---------- SHOT C/D: one card morphs: booking search → route map ----------
const CARD = {x: 70, y: 520, w: 940, h: 1110};
const SearchFace = ({t}) => {
  const dest = typed(t, T.flight - 0.05, T.plane2 + 0.1, 'A plane');
  const err = t >= T.plane2 + 0.12;
  const [ex] = shake(t, [T.plane2 + 0.12], 14);
  return (
    <div style={{position: 'absolute', inset: 0, padding: '44px 44px'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}><Plane size={46}/><div style={{font: `900 44px ${SANS}`, color: INK, letterSpacing: -1}}>Book a flight</div></div>
      {[['FROM', 'London (LGW)', false], ['TO', dest, true]].map(([k, v, active], i) => (
        <div key={i} style={{marginTop: 34, padding: '22px 28px', borderRadius: 24, border: `4px solid ${active && err ? RED : active ? INK : C.edge}`, background: active && err ? '#FFF2F2' : '#FAFAFA',
          transform: active ? `translateX(${ex}px)` : undefined}}>
          <div style={{font: `700 22px ${MONO}`, color: '#8A8F99', letterSpacing: 3}}>{k}</div>
          <div style={{marginTop: 6, font: `800 70px ${SANS}`, color: INK, letterSpacing: -1.5, minHeight: 84}}>{v}{active && !err && <span style={{opacity: Math.floor(t * 3) % 2 ? 0 : 1, color: RED}}>|</span>}</div>
        </div>
      ))}
      {err && <div style={{marginTop: 34, display: 'flex', alignItems: 'center', gap: 18, ...enter(t, T.plane2 + 0.15, 0.25, 20)}}>
        <Cross size={60}/><div style={{font: `800 40px/1.15 ${SANS}`, color: RED}}>0 results.<br/><span style={{color: INK, fontWeight: 600, fontSize: 32}}>That’s not a destination.</span></div></div>}
      <div style={{position: 'absolute', left: 44, right: 44, bottom: 44}}>
        <div style={{display: 'flex', gap: 20}}>
          {[['DATE', 'Fri 12 Dec'], ['PASSENGERS', '1 adult']].map(([k, v], i) => (
            <div key={i} style={{flex: 1, padding: '18px 24px', borderRadius: 22, border: `4px solid ${C.edge}`, background: '#FAFAFA'}}>
              <div style={{font: `700 20px ${MONO}`, color: '#8A8F99', letterSpacing: 3}}>{k}</div><div style={{marginTop: 4, font: `800 40px ${SANS}`, color: INK}}>{v}</div></div>
          ))}
        </div>
        <div style={{marginTop: 22, padding: '28px 0', borderRadius: 22, background: err ? '#9AA1AD' : INK, color: 'white', textAlign: 'center', font: `900 44px ${SANS}`}}>Search flights</div>
      </div>
    </div>
  );
};
// map coordinates inside the card
const LON = [250, 330], EBB = [640, 900], DXB = [800, 560];
const RouteFace = ({t}) => {
  const u = prog(t, T.from - 0.05, T.entebbe + 0.25 - T.from, Easing.inOut(Easing.cubic));
  const P0 = LON, P2 = EBB, P1 = [180, 760];
  const bez = (s) => [(1 - s) ** 2 * P0[0] + 2 * (1 - s) * s * P1[0] + s * s * P2[0], (1 - s) ** 2 * P0[1] + 2 * (1 - s) * s * P1[1] + s * s * P2[1]];
  const [px, py] = bez(u);
  const [qx, qy] = bez(Math.min(1, u + 0.02));
  const ang = Math.atan2(qy - py, qx - px) * 180 / Math.PI + 90;
  const len = 1000;
  const stopsOut = prog(t, T.stopover, 0.4);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', left: 34, top: 30, ...enter(t, T.ua1 - 0.05, 0.3, 20)}}><Logo w={460}/></div>
      <div style={{position: 'absolute', left: 30, right: 30, top: 170, bottom: 30, borderRadius: 30, overflow: 'hidden', background: '#F3F5F8', border: `3px solid ${C.edge}`,
        backgroundImage: `radial-gradient(${hexA(INK, 0.16)} 2.2px, transparent 2.6px)`, backgroundSize: '26px 26px', opacity: prog(t, T.and1 + 0.1, 0.3)}}>
        <svg width={880} height={910} style={{position: 'absolute', left: 0, top: -170 + 170}}>
          {/* the old way: via a hub (dashed, grey) */}
          <g opacity={(1 - stopsOut * 0.75) * prog(t, T.has, 0.3)}>
            <path d={`M ${LON[0]} ${LON[1] - 170} Q ${DXB[0] - 80} ${LON[1] - 170} ${DXB[0]} ${DXB[1] - 170}`} fill="none" stroke="#9AA1AD" strokeWidth="6" strokeDasharray="14 14"/>
            <path d={`M ${DXB[0]} ${DXB[1] - 170} Q ${DXB[0] + 10} ${EBB[1] - 230} ${EBB[0]} ${EBB[1] - 170}`} fill="none" stroke="#9AA1AD" strokeWidth="6" strokeDasharray="14 14"/>
            <circle cx={DXB[0]} cy={DXB[1] - 170} r="14" fill="#9AA1AD"/>
          </g>
          {/* the direct flight */}
          <path d={`M ${P0[0]} ${P0[1] - 170} Q ${P1[0]} ${P1[1] - 170} ${P2[0]} ${P2[1] - 170}`} fill="none" stroke={RED} strokeWidth="10" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - u)}/>
        </svg>
        {/* hub label */}
        <div style={{position: 'absolute', left: DXB[0] - 70, top: DXB[1] - 170 + 24, padding: '6px 14px', borderRadius: 10, background: 'white', border: `2px solid ${C.edge}`, font: `800 22px ${MONO}`, color: '#7A8292',
          opacity: (1 - stopsOut * 0.6) * prog(t, T.has + 0.1, 0.3), textDecoration: stopsOut > 0.5 ? 'line-through' : 'none'}}>1 STOP</div>
        {/* pins */}
        {[[LON, 'London', 'LGW', T.london], [EBB, 'Entebbe', 'EBB', T.entebbe]].map(([p, name, code, at], i) => t >= at - 0.1 && (
          <div key={i} style={{position: 'absolute', left: p[0], top: p[1] - 170, transform: `translate(-50%, -50%) scale(${spr(t, at - 0.1, BOUNCY)})`}}>
            <div style={{width: 40, height: 40, borderRadius: 20, background: i ? GOLD : INK, border: '6px solid white', boxShadow: '0 8px 18px rgba(19,23,24,.3)'}}/>
            <div style={{position: 'absolute', left: i ? -230 : 56, top: -14, whiteSpace: 'nowrap', padding: '8px 18px', borderRadius: 14, background: 'white', border: `4px solid ${INK}`, font: `900 34px ${SANS}`, color: INK}}>
              {name} <span style={{font: `700 22px ${MONO}`, color: '#7A8292'}}>{code}</span></div>
          </div>
        ))}
        {/* the moving plane */}
        {u > 0 && u < 1 && <div style={{position: 'absolute', left: px, top: py - 170, transform: `translate(-50%, -50%) rotate(${ang}deg)`}}><Plane size={64} color={INK}/></div>}
        {u >= 1 && <div style={{position: 'absolute', left: EBB[0], top: EBB[1] - 170, transform: 'translate(-50%, -50%)'}}><Tail h={70}/></div>}
      </div>
      <Pill t={t} at={T.direct} x={520} y={650} size={52}><Plane size={40} rot={90}/> DIRECT</Pill>
      <Stamp t={t} at={T.stopover} x={610} y={480} text="0 STOPS" color={RED} rot={-6} size={80}/>
    </div>
  );
};
const MorphCard = ({t}) => {
  const at0 = T.but + 0.15;
  if (t < at0 || t >= PUNCH_FROM) return null;
  const inS = spr(t, at0, SOFT);
  const sw = T.and1 - 0.05;
  const flip = spr(t, sw, {damping: 14, stiffness: 120, mass: 0.8});
  const ry = t < sw ? 0 : (1 - flip) * 90;
  const showRoute = t >= sw;
  return (
    <div style={{position: 'absolute', inset: 0, perspective: 1800, perspectiveOrigin: '540px 1000px'}}>
      <FloorShadow x={540} y={CARD.y + CARD.h + 40} w={900} a={0.2 * inS}/>
      <div style={{position: 'absolute', left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, transform: `translateY(${(1 - inS) * 500}px) rotateX(${(1 - inS) * 18}deg) rotateY(${showRoute ? -ry : 0}deg)`, opacity: clamp(inS * 2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 44, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.18)', overflow: 'hidden'}}>
          {showRoute ? <RouteFace t={t}/> : <SearchFace t={t}/>}
        </div>
      </div>
    </div>
  );
};

// ---------- SHOT E: black punch beat ----------
const S_PUNCH = () => {
  const t = useT();
  const [sx, sy] = shake(t, [T.landing], 16);
  const strike = prog(t, T.plane3 + 0.05, 0.3, Easing.out(Easing.cubic));
  const slam = spr(t, T.landing - 0.04, {damping: 8, stiffness: 260, mass: 0.6});
  const oldOut = prog(t, T.landing - 0.1, 0.15);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <div style={{position: 'absolute', left: 60, right: 60, top: 780, textAlign: 'center', opacity: 1 - oldOut, filter: oldOut > 0 ? `blur(${oldOut * 8}px)` : undefined}}>
        <div style={{position: 'relative', display: 'inline-block', font: `800 92px/1.1 ${SANS}`, color: 'rgba(255,255,255,.6)', letterSpacing: -2, ...enter(t, PUNCH_FROM + 0.05, 0.3, 30)}}>
          Selling the plane.
          <div style={{position: 'absolute', left: -10, top: '52%', height: 12, borderRadius: 6, background: RED, width: `${strike * 104}%`}}/>
        </div>
      </div>
      {t >= T.landing - 0.04 && <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, opacity: 1 - prog(t, T.landing + 0.25, 0.5)}}>
        {Array.from({length: 28}, (_, i) => {
          const a = (i / 28) * Math.PI * 2, r0 = 340 + (i % 3) * 40, r1 = r0 + 260 * prog(t, T.landing - 0.04, 0.3, Easing.out(Easing.cubic)) + 300;
          return <line key={i} x1={540 + Math.cos(a) * r0} y1={980 + Math.sin(a) * r0} x2={540 + Math.cos(a) * r1} y2={980 + Math.sin(a) * r1} stroke={i % 3 === 0 ? RED : GOLD} strokeWidth={i % 2 ? 10 : 6} strokeLinecap="round" opacity={0.9}/>;
        })}
      </svg>}
      {t >= T.landing - 0.04 && <div style={{position: 'absolute', left: 0, right: 0, top: 870, textAlign: 'center'}}>
        <span style={{display: 'inline-block', padding: '10px 44px 22px', background: GOLD, color: INK, font: `900 150px/1 ${SANS}`, letterSpacing: -6, borderRadius: 18,
          transform: `rotate(${-4 + (1 - slam) * 10}deg) scale(${lerp(2.6, 1, slam)})`, boxShadow: '0 40px 80px rgba(0,0,0,.5)'}}>the landing.</span></div>}
    </AbsoluteFill>
  );
};

// ---------- SHOT F: ad editor ----------
const LINE = 'Skip the stopover. Land at home.';
const ED = {x: 70, y: 520, w: 940, h: 980};
const Editor = ({t}) => {
  const inS = spr(t, PUNCH_TO + 0.05, SOFT);
  const out = prog(t, T.then - 0.05, 0.4, Easing.in(Easing.cubic));
  if (out >= 1) return null;
  const head = typed(t, T.skip - 0.1, T.home1 + 0.25, LINE);
  const hlP = prog(t, T.home1 + 0.2, 0.25);
  const hi = LINE.indexOf('home');
  return (
    <div style={{position: 'absolute', left: ED.x, top: ED.y, width: ED.w, height: ED.h, transform: `translateY(${(1 - inS) * 200 - out * 120}px) scale(${lerp(0.9, 1, inS) * (1 - out * 0.3)})`,
      opacity: clamp(inS * 2) * (1 - out), transformOrigin: '50% 30%'}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 40, background: 'white', border: `5px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.18)', overflow: 'hidden'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '26px 34px', borderBottom: `2px solid ${C.line}`}}>
          <div style={{width: 60, height: 60, borderRadius: 16, border: `2px solid ${C.edge}`, display: 'grid', placeItems: 'center'}}><Tail h={40}/></div>
          <div style={{font: `800 34px ${SANS}`, color: INK}}>New ad</div>
          <div style={{marginLeft: 'auto', padding: '8px 16px', borderRadius: 10, background: C.soft, border: `2px solid ${C.edge}`, font: `700 20px ${MONO}`, color: '#555', letterSpacing: 2}}>CONCEPT</div>
        </div>
        <div style={{padding: '30px 34px 0'}}>
          <div style={{font: `700 24px ${MONO}`, color: '#8A8F99', letterSpacing: 2}}>HEADLINE</div>
          <div style={{marginTop: 14, minHeight: 250, padding: '22px 26px', borderRadius: 22, border: `3px solid ${t >= T.skip - 0.2 ? RED : C.edge}`, background: '#FFFDF3',
            font: `900 92px/1.06 ${SANS}`, color: INK, letterSpacing: -3}}>
            {head.length <= hi ? head : <>{head.slice(0, hi)}<span style={{position: 'relative', whiteSpace: 'nowrap'}}>
              <span style={{position: 'absolute', left: -8, right: -8, top: 8, bottom: -4, borderRadius: 10, background: GOLD, transform: `scaleX(${hlP})`, transformOrigin: 'left'}}/>
              <span style={{position: 'relative'}}>{head.slice(hi)}</span></span></>}
            <span style={{opacity: t < T.home1 + 0.4 && Math.floor(t * 3) % 2 === 0 ? 1 : 0, color: RED}}>|</span>
          </div>
          <div style={{display: 'flex', gap: 18, marginTop: 30}}>
            {[IMG.arrivals, IMG.rolex, IMG.gorilla, IMG.nile].map((im, i) => (
              <div key={i} style={{width: 200, height: 200, borderRadius: 20, overflow: 'hidden', border: `3px solid ${C.edge}`, ...enter(t, T.land - 0.1 + i * 0.07, 0.3, 30)}}>
                <Img src={staticFile(im)} style={{width: '100%', height: '100%', objectFit: 'cover'}}/></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------- SHOT G: coverflow of the real moments ----------
const MOMENTS = [
  ['Mum at arrivals', IMG.arrivals, T.mum, '50% 50%'],
  ['The first rolex', IMG.rolex, T.first, '50% 40%'],
  ['Gorillas in Bwindi', IMG.gorilla, T.gorillas, '50% 30%'],
  ['The source of the Nile', IMG.nile, T.source, '50% 50%'],
];
const MomentCard = (i) => () => {
  const [lab, img, , pos] = MOMENTS[i % 4];
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <Img src={staticFile(img)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}}/>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,.15), rgba(0,0,0,0) 30%, rgba(0,0,0,.7))'}}/>
      <div style={{position: 'absolute', left: 28, right: 28, bottom: 34, font: `900 58px/1 ${SANS}`, color: 'white', letterSpacing: -2}}>{lab}</div>
      <div style={{position: 'absolute', left: 28, bottom: i % 4 === 3 ? 162 : 104, padding: '6px 14px', borderRadius: 999, background: 'rgba(0,0,0,.45)', font: `800 18px ${MONO}`, color: 'white', letterSpacing: 2}}>MOMENT {i % 4 + 1}/4</div>
      {i % 4 === 1 && <div style={{position: 'absolute', right: 22, top: 22, padding: '8px 16px', borderRadius: 12, background: GOLD, border: `3px solid ${INK}`, font: `900 22px ${SANS}`, color: INK, transform: 'rotate(4deg)'}}>the edible kind</div>}
    </div>
  );
};
const COVER = Array.from({length: 8}, (_, i) => ({render: MomentCard(i)}));
const PUSHES = ['Landed at Entebbe. Welcome home.', 'Roadside rolex: located.', 'Bwindi trek: tomorrow, 8:00.', 'Jinja: the Nile starts here.'];
const Moments = ({t}) => {
  const at0 = T.then - 0.05;
  if (t < at0 || t >= T.and2 + 0.5) return null;
  const inS = spr(t, at0, {damping: 14, stiffness: 90, mass: 1});
  const idx = MOMENTS.reduce((acc, m, i) => acc + (i > 0 ? spr(t, m[2] - 0.15, {damping: 14, stiffness: 150, mass: 0.8}) : 0), 0);
  const active = Math.round(idx);
  const out = prog(t, T.and2, 0.45, Easing.in(Easing.cubic));
  const angle = 45 * idx - (1 - inS) * 120;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `scale(${1 - out * 0.15})`, transformOrigin: '540px 1000px'}}>
      <Coverflow t={t} cards={COVER} angle={angle} cx={540} cy={1040} R={720} cw={520} ch={860} activeIndex={active}/>
      {MOMENTS.map(([, , at], i) => i === active && t >= at && (
        <div key={i} style={{position: 'absolute', left: 540 - 250, top: 640, width: 500, zIndex: 8}}>
          <Push t={t} at={at + 0.1} body={PUSHES[i]} w={470} x={15} y={0}/>
        </div>
      ))}
      <Pill t={t} at={T.real} y={480} size={54}><Tail h={46}/> Land at home <span style={{color: RED}}>· {active + 1}/4</span></Pill>
    </div>
  );
};

// ---------- SHOT H: the old way vs one flight ----------
const Itinerary = ({t, at, bad, x}) => {
  const s = spr(t, at, SOFT);
  const W = 480;
  const rows = bad
    ? [['London → Dubai', 'flight 1', T.layover - 0.25], ['Layover in Dubai', 'wait…', T.dubai - 0.1], ['A very expensive sandwich', '£££', T.sandwich - 0.05], ['Dubai → Entebbe', 'flight 2', T.sandwich + 0.35]]
    : [['London → Entebbe', 'nonstop', T.one], ['No layover', 'none', T.one + 0.15], ['No sandwich drama', 'none', T.one + 0.3], ['Straight home', 'home', T.straight]];
  const win = !bad && t >= T.home2;
  const winS = spr(t, T.home2, BOUNCY);
  const lose = bad ? prog(t, T.home2, 0.4) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: 560, width: W, transform: `translateY(${(1 - s) * 300}px) scale(${(win ? lerp(1, 1.05, winS) : 1) * (1 - lose * 0.06)}) rotate(${bad ? -2 : 2}deg)`,
      opacity: clamp(s * 2) * (1 - lose * 0.35), filter: lose > 0 ? `grayscale(${lose})` : undefined, zIndex: win ? 3 : 1}}>
      <div style={{borderRadius: 34, background: 'white', border: `5px solid ${bad ? '#5A6475' : INK}`, boxShadow: '0 30px 70px rgba(19,23,24,.18)', overflow: 'hidden'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '22px 26px', minHeight: 70, background: bad ? '#EEF0F4' : GOLD}}>
          {bad ? <div style={{font: `900 40px ${SANS}`, color: '#3B4252', letterSpacing: -1}}>The old way</div> : <Logo w={400}/>}
        </div>
        <div style={{padding: '8px 26px 0'}}>
          {rows.map(([l, sub, rt], i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 14, padding: '26px 0', borderBottom: `2px dashed ${C.line}`, ...enter(t, rt, 0.25, 20)}}>
              {bad ? (i === 0 || i === 3 ? <Plane size={42} color="#5A6475" rot={90}/> : <Cross size={42}/>) : <Check size={42}/>}
              <div style={{flex: 1, font: `800 30px/1.15 ${SANS}`, color: INK}}>{l}</div>
              <div style={{font: `700 20px ${MONO}`, color: bad ? RED : MINT}}>{sub}</div>
            </div>
          ))}
        </div>
        <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', padding: '22px 26px 26px'}}>
          <div style={{font: `700 22px ${MONO}`, color: '#7A8292', letterSpacing: 2}}>FLIGHTS</div>
          <div style={{font: `900 84px ${SANS}`, color: bad ? RED : MINT, letterSpacing: -2}}>{bad ? '2' : '1'}</div>
        </div>
      </div>
    </div>
  );
};
const Compare = ({t}) => {
  if (t < T.and2 - 0.1) return null;
  const vs = spr(t, T.with - 0.1, BOUNCY);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <Itinerary t={t} at={T.and2 + 0.05} bad x={30}/>
      <Itinerary t={t} at={T.with - 0.25} x={570}/>
      {t >= T.with - 0.1 && <div style={{position: 'absolute', left: 540 - 70, top: 520, width: 140, height: 140, borderRadius: 70, background: INK, border: '6px solid white', display: 'grid', placeItems: 'center',
        font: `900 56px ${SANS}`, color: 'white', transform: `scale(${vs}) rotate(${(1 - vs) * -90}deg)`, boxShadow: '0 20px 40px rgba(19,23,24,.35)', zIndex: 6}}>VS</div>}
      <Tag t={t} at={T.home2 + 0.05} x={540} y={1440} rot={-3} bg={RED} color="white" border={false} size={38}>One flight. Straight home.</Tag>
    </div>
  );
};

// ---------- step pill ----------
const STEPS = [
  ['Audit the airline ads', T.airline + 0.2, PUNCH_FROM],
  ['Sell the landing', PUNCH_TO + 0.2, T.then - 0.1],
  ['Show real moments', T.then - 0.05, DOG_FROM],
  ['Own the way home', DOG_TO + 0.2, CTA_AT - 0.1],
];
const StepPill = ({t}) => {
  const i = STEPS.findIndex(([, a, b]) => t >= a && t < b);
  if (i < 0) return null;
  const [lab, a, b] = STEPS[i];
  const s = spr(t, a, BOUNCY), o = 1 - prog(t, b - 0.2, 0.2);
  const n = i + 1;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1745, display: 'flex', justifyContent: 'center', opacity: o, zIndex: 30}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '14px 28px 14px 16px', borderRadius: 999, background: 'white', border: `4px solid ${INK}`, boxShadow: '0 14px 30px rgba(19,23,24,.15)',
        transform: `translateY(${(1 - s) * 60}px) scale(${0.8 + 0.2 * s})`}}>
        <div style={{width: 52, height: 52, borderRadius: 26, background: GOLD, border: `3px solid ${INK}`, boxSizing: 'border-box', display: 'grid', placeItems: 'center', font: `900 26px ${SANS}`, color: INK}}>{n}</div>
        <div style={{font: `800 32px ${SANS}`, color: INK, letterSpacing: -0.5}}>{lab}</div>
        <div style={{display: 'flex', gap: 6, marginLeft: 6}}>{[0, 1, 2, 3].map((k) => <div key={k} style={{width: k === n - 1 ? 26 : 10, height: 10, borderRadius: 5, background: k < n ? RED : '#D5D8DE'}}/>)}</div>
      </div>
    </div>
  );
};

// ---------- scenes ----------
const S_OPEN = () => {
  const t = useT();
  const [sx, sy] = shake(t, [T.ua0, T.riveting, T.stopover], 10);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <Opener t={t}/>
      <GridShot t={t}/>
      <MorphCard t={t}/>
      <StepPill t={t}/>
    </AbsoluteFill>
  );
};
const CUR_ED = [[1000, 1850, PUNCH_TO + 0.3], [820, 880, T.skip - 0.25], [700, 1480, T.home1 + 0.5]];
const S_MAIN2 = () => {
  const t = useT();
  const [sx, sy] = shake(t, [T.home1 + 0.2, T.home2], 8);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <Editor t={t}/>
      <Moments t={t}/>
      <Compare t={t}/>
      <StepPill t={t}/>
      {t < T.then && <HeadCursor t={t} from={PUNCH_TO + 0.3} path={CUR_ED} clicks={[T.skip - 0.25]} size={130}/>}
    </AbsoluteFill>
  );
};

// yellow chapter: the diaspora audience → tagline poster
const CHIPS = ['Lives in the UK', 'Ugandan diaspora', 'Speaks Luganda', 'Misses home food', 'Family in Kampala', 'Flies home for Christmas'];
const S_DOG = () => {
  const t = useT();
  const [sx, sy] = shake(t, [T.fly, T.home3], 10);
  const inS = spr(t, DOG_FROM + 0.25, SOFT);
  const toPoster = prog(t, T.tagline - 0.1, 0.4, Easing.inOut(Easing.cubic));
  const fill = prog(t, T.diaspora, 1.1, Easing.out(Easing.cubic));
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      {toPoster < 1 && <div style={{position: 'absolute', left: 70, top: 520, width: 940, opacity: (1 - toPoster) * clamp(inS * 2), transform: `translateY(${(1 - inS) * 300}px) scale(${1 - toPoster * 0.1})`, filter: toPoster > 0 ? `blur(${toPoster * 10}px)` : undefined}}>
        <div style={{borderRadius: 40, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 80px rgba(19,23,24,.25)', padding: '30px 34px 34px'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <div style={{font: `900 46px ${SANS}`, color: INK, letterSpacing: -1}}>Audience</div>
            <div style={{marginLeft: 'auto', padding: '8px 16px', borderRadius: 10, background: C.soft, border: `2px solid ${C.edge}`, font: `700 20px ${MONO}`, color: '#555', letterSpacing: 2}}>CONCEPT</div>
          </div>
          <div style={{display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 30}}>
            {CHIPS.map((ch, i) => (
              <div key={i} style={{padding: '16px 24px', borderRadius: 999, border: `4px solid ${INK}`, background: i === 1 ? GOLD : 'white', font: `800 34px ${SANS}`, color: INK,
                transform: `scale(${spr(t, T.diaspora - 0.35 + i * 0.12, BOUNCY)})`, display: 'flex', alignItems: 'center', gap: 12}}><Check size={30} color={INK} stroke={GOLD}/>{ch}</div>
            ))}
          </div>
          <div style={{marginTop: 40, font: `700 22px ${MONO}`, color: '#7A8292', letterSpacing: 2}}>WHO THIS AD IS FOR</div>
          <div style={{marginTop: 14, height: 34, borderRadius: 17, background: '#EEF0F4', overflow: 'hidden', border: `3px solid ${INK}`}}>
            <div style={{width: `${fill * 100}%`, height: '100%', background: `linear-gradient(90deg, ${INK}, ${RED})`}}/>
          </div>
          <div style={{marginTop: 14, font: `900 44px ${SANS}`, color: INK, letterSpacing: -1}}>People who call Uganda <span style={{background: GOLD, padding: '0 10px', borderRadius: 8}}>home</span></div>
        </div>
      </div>}
      {toPoster > 0 && <div style={{position: 'absolute', inset: 0, opacity: toPoster}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 540, textAlign: 'center'}}>
          <div style={{display: 'inline-block', padding: '8px 20px', borderRadius: 999, background: INK, font: `800 24px ${MONO}`, color: GOLD, letterSpacing: 3}}>CONCEPT AD · TAGLINE</div>
        </div>
        <div style={{position: 'absolute', left: 70, right: 70, top: 680, font: `900 190px/0.95 ${SANS}`, color: INK, letterSpacing: -8}}>
          <div style={{opacity: t >= T.fly ? 1 : 0, transform: `translateY(${(1 - spr(t, T.fly, BOUNCY)) * 60}px)`}}>Fly the</div>
          <div style={{opacity: t >= T.crane ? 1 : 0, transform: `scale(${lerp(1.6, 1, spr(t, T.crane, BOUNCY))})`, transformOrigin: 'left center'}}>Crane</div>
          <div style={{marginTop: 10}}><span style={{display: 'inline-block', padding: '0 26px 26px', background: RED, color: 'white', borderRadius: 18, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 400, fontSize: 210, letterSpacing: -4,
            opacity: t >= T.home3 ? 1 : 0, transform: `rotate(-4deg) scale(${lerp(1.8, 1, spr(t, T.home3, BOUNCY))})`}}>home.</span></div>
        </div>
        <div style={{position: 'absolute', left: 140, right: 140, top: 1440, padding: '26px 30px', borderRadius: 28, background: 'white', border: `5px solid ${INK}`, ...enter(t, T.home3 + 0.15, 0.3, 30)}}>
          <Logo w={720}/>
        </div>
      </div>}
    </AbsoluteFill>
  );
};

// ---------- final shot: boarding pass ----------
const BoardingScreen = ({t}) => (
  <div style={{position: 'absolute', inset: 0, background: '#F4F5F8'}}>
    <div style={{position: 'absolute', left: 22, right: 22, top: 96, borderRadius: 30, background: 'white', overflow: 'hidden', boxShadow: '0 10px 30px rgba(19,23,24,.12)', border: `2px solid ${C.edge}`}}>
      <div style={{padding: '22px 24px', background: 'white', borderBottom: `2px dashed ${C.line}`}}><Logo w={400}/></div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', padding: '28px 26px 8px'}}>
        <div><div style={{font: `900 84px ${SANS}`, color: INK, letterSpacing: -3}}>LGW</div><div style={{font: `600 20px ${MONO}`, color: '#7A8292'}}>LONDON</div></div>
        <div style={{paddingBottom: 40}}><Plane size={54} rot={90} color={RED}/></div>
        <div style={{textAlign: 'right'}}><div style={{font: `900 84px ${SANS}`, color: INK, letterSpacing: -3}}>EBB</div><div style={{font: `600 20px ${MONO}`, color: '#7A8292'}}>ENTEBBE</div></div>
      </div>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, padding: '22px 26px 26px'}}>
        {[['FLIGHT', 'UR 111'], ['STOPS', 'None'], ['SEAT', '14A'], ['DESTINATION', t >= T.home4 ? 'Home' : '—']].map(([k, v], i) => (
          <div key={i}><div style={{font: `600 18px ${MONO}`, color: '#7A8292', letterSpacing: 2}}>{k}</div>
            <div style={{font: `900 40px ${SANS}`, color: i === 3 && t >= T.home4 ? RED : INK, transform: i === 3 && t >= T.home4 ? `scale(${spr(t, T.home4, BOUNCY)})` : undefined, transformOrigin: 'left center'}}>{v}</div></div>
        ))}
      </div>
      <div style={{height: 110, margin: '0 26px 26px', borderRadius: 14, backgroundImage: `repeating-linear-gradient(90deg, ${INK} 0 4px, transparent 4px 9px, ${INK} 9px 11px, transparent 11px 17px)`}}/>
      <Shine t={t} at={T.home4}/>
    </div>
  </div>
);
const S_END = () => {
  const t = useT();
  const phoneIn = spr(t, DOG_TO + 0.05, SOFT);
  const ctaOut = prog(t, CTA_AT, 0.35, Easing.in(Easing.cubic));
  const [sx, sy] = shake(t, [T.home4], 8);
  const PW = 520, PX = 540 - PW / 2, PY = 500;
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      {ctaOut < 1 && <div style={{position: 'absolute', inset: 0, opacity: 1 - ctaOut, transform: `translateY(${ctaOut * 80}px)`}}>
        <FloorShadow x={540} y={PY + PW * 2.05 + 50} w={560} a={0.25}/>
        <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PW * 2.05, transform: `translateY(${(1 - phoneIn) * 600 + Math.sin(t * 1.3) * 7}px) rotateZ(${(1 - phoneIn) * 8}deg)`}}>
          <PhoneFrame x={0} y={0} w={PW}><BoardingScreen t={t}/></PhoneFrame>
        </div>
        <Tag t={t} at={T.national - 0.05} x={40} y={415} rot={-5} bg="white" color="#8A93A3" until={CTA_AT}>
          <span style={{position: 'relative'}}>A national airline<span style={{position: 'absolute', left: -6, top: '50%', height: 7, borderRadius: 4, background: RED, width: `${prog(t, T.airline2 + 0.25, 0.3) * 104}%`}}/></span></Tag>
        <Tag t={t} at={T.home4 + 0.05} x={560} y={1440} rot={4} bg={GOLD} color={INK} until={CTA_AT}><Check size={44} color={INK} stroke={GOLD}/>The way home</Tag>
      </div>}
      <StepPill t={t}/>
      {t >= CTA_AT && <CommentCTA t={t} at={CTA_AT} keyword="UGANDA" typeAt={CTA_AT + 0.4} sendAt={CTA_AT + 1.1} guideAt={CTA_AT + 1.4} head={[540, 760]}
        guide={{title: ['Uganda Airlines', 'ad teardown', '+ 3 concepts'], tag: 'THE BREAKDOWN', colors: [GOLD, RED, INK]}}/>}
      {t >= CTA_AT && <Actor t={t} appear={CTA_AT + 0.05} size={240} badge={1} ring={RED} boil={0.4} trail={false} boops={[CTA_AT + 1.5]} path={[{t: 0, x: 540, y: 760}]}
        states={[{from: CTA_AT, to: CTA_AT + 1.4, look: [540, 1350]}, {from: CTA_AT + 1.4, to: END, mood: 'happy'}]}/>}
    </AbsoluteFill>
  );
};
const S_OUTRO = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <FollowOutro t={t} T={T_FOL}/>
      <Actor t={t} appear={T_FOL.at + 0.04} size={210} badge={1} ring={RED} boil={0.4} trail={false} boops={[T_FOL.click + 0.04, T_FOL.handle]} path={[{t: 0, x: 540, y: 700}]}
        states={[{from: T_FOL.at, to: T_FOL.click, look: [540, 1170]}, {from: T_FOL.click, to: T_FOL.handle + 0.5, mood: 'happy'}, {from: T_FOL.handle + 0.5, to: END, look: [540, 1450]}]}/>
    </AbsoluteFill>
  );
};

const SCENES = [
  {from: 0, theme: 'white', Comp: S_OPEN},
  {from: PUNCH_FROM, theme: 'brand', enter: 'bloom', Comp: S_PUNCH},
  {from: PUNCH_TO, theme: 'white', enter: 'bloom', Comp: S_MAIN2},
  {from: DOG_FROM, theme: 'accent', enter: 'sphere', Comp: S_DOG},
  {from: DOG_TO, theme: 'white', enter: 'bloom', Comp: S_END},
  {from: OUTRO, theme: 'white', enter: 'swap', Comp: S_OUTRO},
];
const CAPS_T = CAPS.map((p, i) => ({...p, end: p.end ?? CAPS[i + 1]?.words[0].t}));
const inRange = (p, a, b) => p.words[0].t >= a && p.words[0].t < b;

const CUES = [
  ...stageCues(SCENES),
  c('whoosh', T.spin, 0.8), ...ticks(T.spin + 0.05, T.ua0 - 0.04, 20, 'out', 'tick_a', 0.45), c('success', T.ua0), c('pop_4', T.ua0 + 0.05),
  c('whoosh', T.airline - 0.15, 0.7), ...ticks(T.airline - 0.05, T.airline + 0.35, 8, 'linear', 'tick_b', 0.35),
  c('pop_2', T.airbus), c('pop_2', T.seats), c('pop_2', T.legroom), c('strike', T.riveting), c('pop_1', T.riveting + 0.3, 0.4),
  c('whoosh', T.but, 0.6), c('pop_3', T.but + 0.2, 0.6), ...typing(T.flight - 0.05, 'A plane', 7 / (T.plane2 + 0.15 - T.flight), 0.45), c('alert', T.plane2 + 0.12, 0.6),
  c('whoosh_soft', T.and1 - 0.05, 0.7), c('pop_2', T.ua1, 0.6), c('pop_1', T.has, 0.5), c('pop_3', T.direct), c('whoosh_soft', T.from - 0.05, 0.6), c('pop_1', T.london - 0.1, 0.5), c('pop_2', T.entebbe - 0.1, 0.6),
  c('strike', T.stopover), c('success', T.stopover + 0.1, 0.5),
  c('strike', T.plane3 + 0.05, 0.6), c('pop_4', T.landing - 0.04), c('whoosh', T.landing - 0.06, 0.5),
  c('click', T.skip - 0.25), ...typing(T.skip - 0.1, LINE, LINE.length / (T.home1 + 0.35 - T.skip), 0.45), c('marker', T.home1 + 0.2, 0.6),
  c('whoosh', T.then - 0.05, 0.7), c('pop_2', T.real, 0.7), ...MOMENTS.flatMap(([, , at], i) => [...(i ? [c('whoosh_soft', at - 0.15, 0.5)] : []), c('notify', at + 0.1, 0.55)]),
  c('whoosh', T.and2 + 0.05, 0.6), c('alert', T.layover - 0.25, 0.3), c('alert', T.dubai - 0.1, 0.3), c('alert', T.sandwich - 0.05, 0.35), c('alert', T.sandwich + 0.35, 0.3),
  c('pop_4', T.with - 0.1, 0.7), ...[0, 0.15, 0.3].map((d) => c('pop_1', T.one + d, 0.35)), c('pop_2', T.straight, 0.5), c('success', T.home2, 0.7),
  ...[0, 1, 2, 3, 4, 5].map((i) => c('pop_1', T.diaspora - 0.35 + i * 0.12, 0.35)), c('whoosh', T.tagline - 0.1, 0.6),
  c('pop_2', T.fly), c('pop_3', T.crane), c('strike', T.home3), c('success', T.home3 + 0.15, 0.6),
  c('whoosh_soft', T.turns, 0.6), c('pop_1', T.national - 0.05), c('strike', T.airline2 + 0.25), c('success', T.home4 + 0.05, 0.7), c('pop_3', T.home4, 0.6),
  ...typing(CTA_AT + 0.4, 'UGANDA', 6 / 0.3, 0.6), c('send', CTA_AT + 1.1), c('pop_3', CTA_AT + 1.4), c('notify', CTA_AT + 1.9, 0.7),
  ...ticks(T_FOL.fill + 0.07, T_FOL.fill + 0.47, 10, 'out', 'tick_a', 0.35), c('pop_3', T_FOL.button), c('whoosh_soft', T_FOL.cursorIn, 0.7),
  c('click', T_FOL.click), c('success', T_FOL.click + 0.06), c('pop_4', T_FOL.click + 0.2, 0.6), c('whoosh', T_FOL.handle, 0.6), c('marker', T_FOL.handle + 0.6, 0.6),
];

const Video = () => (
  <>
    <Stage scenes={SCENES}/>
    <Captions phrases={CAPS_T.filter((p) => !inRange(p, PUNCH_FROM, PUNCH_TO))} theme="white"/>
    <Captions phrases={CAPS_T.filter((p) => inRange(p, PUNCH_FROM, PUNCH_TO))} theme="dark"/>
    <Audio src={staticFile(META.voice)}/>
    <SoundLayer cues={CUES} music={MUSIC} voiceLufs={META.voiceLufs}/>
  </>
);

registerRoot(() => <Composition id="Reel" component={Video} durationInFrames={Math.round(END * 30)} fps={30} width={1080} height={1920}/>);
