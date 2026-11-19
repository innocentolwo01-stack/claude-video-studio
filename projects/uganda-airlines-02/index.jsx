// uganda-airlines-02 — "If I ran their ads", Ep. 3 v2: Uganda Airlines.
// New angle (user brief): every big airline owns one promise (Emirates, Qatar Airways, KLM); Uganda Airlines has a
// postcard, and will never out-Emirates Emirates → sell the landing (direct LGW → EBB) to TWO audiences:
// 1) Ugandans flying home (white), 2) tourists who've never been (yellow chapter). Then old way vs one flight, and
// two boarding passes: "Home" and "The gorillas" → the shortcut to Uganda.
// Same build as uganda-airlines-01 / monzo-demo-04 (white mrcreates look, logo colours black / yellow / red).
// All ads are labelled concepts. Real logos from public/logos (SOURCES.md); photos credited in SOURCES.md.
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Audio, Img, staticFile, Easing, spring} from 'remotion';
import {C, SANS, SERIF, MONO, useT, prog, lerp, enter, clamp, Stage, Captions, hexA} from '../../kit/kit.jsx';
import {HeadCursor} from '../../kit/components.jsx';
import {CommentCTA} from '../../kit/ui-v3.jsx';
import {Actor} from '../../kit/character.jsx';
import {FollowOutro} from '../../kit/cta-v3.jsx';
import {SoundLayer, MUSIC, c, ticks, typing, stageCues} from '../../kit/audio.jsx';
import {Shine, FrontCard} from '../../kit/premium.jsx';
import {CAPS} from './caps.js';
import WORDS from './words.json';
import META from './meta.json';

const INK = '#131718', RED = '#E91D26', GOLD = '#FFD42A', MINT = '#1FA463';
const PH = (f) => `projects/uganda-airlines-01/photos/${f}`;
const IMG = {
  crj: PH('06-uganda-airlines-5x-equ-bombardier-crj-90.jpg'),
  crj2: PH('05-uganda-airlines-5x-equ-bombardier-crj-90.jpg'),
  crj3: PH('07-5xequ-dgaa.jpg'),
  arrivals: PH('20-entebbe-international-airport-2009-001.jpg'),
  rolex: PH('02-changing-the-rolex-egg-1.jpg'),
  rolexShop: PH('01-rolex-chapati-shop.jpg'),
  gorilla: PH('10-mountain-gorilla-toddler-of-the-nkuringo.jpg'),
  nile: PH('11-source-of-the-nile-jinja-uganda.jpg'),
  raft: 'projects/uganda-airlines-02/photos/03-kiira-rafting-in-uganda-is-the-best.jpg',
};
const LOGO = 'logos/uganda-airlines.svg', TAIL = 'logos/uganda-airlines-tail.svg';
const RIVALS = [
  {name: 'Emirates', logo: 'logos/emirates.svg', color: '#D71921', line: 'Fly Better.'},
  {name: 'Qatar Airways', logo: 'logos/qatarairways.svg', color: '#5C0632', line: 'Going Places Together.'},
  {name: 'KLM', logo: 'logos/klm.svg', color: '#00A1DE', line: 'Travel Well.'},
];
const Mask = ({src, size = 80, w, color = 'white', style}) => (
  <div style={{width: w ?? size, height: size, background: color, WebkitMaskImage: `url(${staticFile(src)})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center', flex: 'none', ...style}}/>
);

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
T.every = q('Every'); T.promise = q('promise'); T.emirates = q('Emirates'); T.flyBetter = q('Fly'); T.qatar = q('Qatar'); T.going = q('Going');
T.klm = q('KLM', 'K'); T.travelWell = q('Travel'); T.ua1 = q('Uganda'); T.flyCrane = q('Fly'); T.pearl = q('Pearl'); T.beautiful = q('Beautiful');
T.postcard = q('postcard'); T.notPromise = q('promise'); T.honest = q('honest'); T.never = q('never'); T.outEm = q('out');
T.fleet = q('fleet'); T.lounges = q('lounges'); T.budget = q('budget');
T.so = q('So'); T.plane = q('plane'); T.landing = q('landing');
T.because = q('Because'); T.emDoesnt = q('Emirates'); T.direct = q('direct'); T.from = q('from'); T.london = q('London'); T.entebbe = q('Entebbe'); T.stopover = q('stopover');
T.thatLanding = q('landing'); T.two = q('two'); T.people = q('people');
T.one = q('One'); T.ugandans = q('Ugandans'); T.skip = q('Skip'); T.land = q('Land'); T.home1 = q('home'); T.mum = q('Mum'); T.rolex = q('rolex');
T.twoB = q('Two'); T.tourists = q('Tourists'); T.been = q('been'); T.london2 = q('London'); T.gorillas = q('gorillas'); T.oneFlight = q('One'); T.okay = q('Okay'); T.drive = q('drive');
T.bwindi = q('Bwindi'); T.rafting = q('rafting'); T.nile = q('Nile');
T.compare = q('compare'); T.old = q('old'); T.layover = q('layover'); T.dubai = q('Dubai'); T.sandwich = q('sandwich'); T.with = q('with'); T.oneF = q('one');
T.straight = q('straight'); T.there = q('there');
T.andEnd = q('And'); T.turns = q('turns'); T.national = q('national'); T.airline2 = q('airline'); T.shortcut = q('shortcut'); T.ugandaEnd = q('Uganda');

const VOICE_END = META.duration;
const CTA_AT = VOICE_END + 0.1;
const OUTRO = VOICE_END + 2.4;
const T_FOL = {at: OUTRO + 0.04, fill: OUTRO + 0.31, button: OUTRO + 0.71, cursorIn: OUTRO + 0.85, click: OUTRO + 1.31, handle: OUTRO + 1.77};
const END = OUTRO + 3.9;

const PUNCH_FROM = T.so - 0.08, PUNCH_TO = T.emDoesnt - 0.35;
const TOUR_FROM = T.twoB - 0.15, TOUR_TO = T.compare - 0.25;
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
  const out = prog(t, T.every - 0.3, 0.5, Easing.inOut(Easing.cubic));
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
      <div style={{position: 'absolute', inset: 0, opacity: 1 - prog(t, T.every - 0.1, 0.25), transform: `translateY(${out * 110}px)`}}>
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
// ---------- SHOT B: every airline owns one promise; Uganda Airlines has a postcard ----------
const RC = {w: 300, h: 560, y: 600, xs: [60, 390, 720]};
const RivalCard = ({r, t, at, said, active, dim}) => {
  const line = typed(t, said - 0.05, said + 0.55, r.line);
  return (
    <div style={{position: 'absolute', inset: 0, borderRadius: 34, overflow: 'hidden', background: `linear-gradient(165deg, ${r.color}, ${hexA('#000000', 0.55)} 160%)`, border: `5px solid ${INK}`,
      boxShadow: active ? '0 40px 80px rgba(19,23,24,.35)' : '0 20px 40px rgba(19,23,24,.18)', opacity: dim ? 0.55 : 1}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 60, display: 'flex', justifyContent: 'center'}}><Mask src={r.logo} size={120}/></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', font: `800 26px ${MONO}`, color: 'rgba(255,255,255,.8)', letterSpacing: 2}}>{r.name.toUpperCase()}</div>
      <div style={{position: 'absolute', left: 24, right: 24, bottom: 34, font: `900 52px/1.02 ${SANS}`, color: 'white', letterSpacing: -2, minHeight: 110}}>{line}
        {t >= said - 0.05 && t < said + 0.7 && <span style={{opacity: Math.floor(t * 4) % 2 ? 0 : 1}}>|</span>}</div>
      <Shine t={t} at={at} period={3.2} strength={0.18} radius={30}/>
    </div>
  );
};
const UACard = ({t}) => {
  const at = T.ua1 - 0.1;
  if (t < at) return null;
  const inS = spr(t, at, SOFT);
  const flip = spr(t, T.postcard - 0.12, {damping: 13, stiffness: 110, mass: 0.9});
  const ry = t >= T.postcard - 0.12 ? flip * 180 : 0;
  const W = 760, H = 520, X = 160, Y = 900;
  const face = {position: 'absolute', inset: 0, borderRadius: 36, overflow: 'hidden', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.25)'};
  return (
    <div style={{position: 'absolute', left: X, top: Y, width: W, height: H, perspective: 1800, transform: `translateY(${(1 - inS) * 500}px) scale(${lerp(0.85, 1, inS)})`, opacity: clamp(inS * 2)}}>
      <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${ry}deg)`}}>
        {/* front: their line */}
        <div style={{...face, background: 'white', display: 'grid', placeItems: 'center'}}>
          <div style={{position: 'absolute', left: 32, top: 28, font: `800 22px ${MONO}`, color: '#7A8292', letterSpacing: 3}}>THEIR LINE</div>
          <Logo w={640} style={{marginTop: 30}}/>
          {t >= T.flyCrane && <div style={{position: 'absolute', left: 72, top: 342, height: 8, borderRadius: 4, background: GOLD, width: prog(t, T.flyCrane, T.pearl + 0.5 - T.flyCrane, Easing.linear) * 560, mixBlendMode: 'multiply'}}/>}
        </div>
        {/* back: a postcard */}
        <div style={{...face, background: '#FFF8E6', transform: 'rotateY(180deg)'}}>
          <div style={{position: 'absolute', left: W / 2 - 2, top: 40, bottom: 40, width: 4, background: hexA(INK, 0.15)}}/>
          <div style={{position: 'absolute', left: 40, top: 46, width: W / 2 - 80, font: `italic 400 64px/1.02 ${SERIF}`, color: INK}}>Greetings from the Pearl of Africa</div>
          <div style={{position: 'absolute', left: 40, bottom: 44, font: `700 20px ${MONO}`, color: '#7A8292', letterSpacing: 2}}>FLY THE CRANE</div>
          <div style={{position: 'absolute', right: 44, top: 40, width: 150, height: 180, background: GOLD, border: `4px dashed ${INK}`, display: 'grid', placeItems: 'center', transform: 'rotate(3deg)'}}><Tail h={90}/></div>
          <svg width="260" height="160" style={{position: 'absolute', right: 140, top: 150}}>
            <circle cx="90" cy="80" r="64" fill="none" stroke={hexA(INK, 0.45)} strokeWidth="4"/>
            <text x="90" y="74" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="16" fill={hexA(INK, 0.6)}>ENTEBBE</text>
            <text x="90" y="96" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="14" fill={hexA(INK, 0.6)}>UGANDA</text>
            {[0, 1, 2, 3].map((k) => <path key={k} d={`M 150 ${50 + k * 16} q 12 -8 24 0 t 24 0 t 24 0 t 24 0`} fill="none" stroke={hexA(INK, 0.4)} strokeWidth="3"/>)}
          </svg>
          {[0, 1, 2].map((k) => <div key={k} style={{position: 'absolute', left: W / 2 + 40, right: 40, top: 360 + k * 44, height: 3, background: hexA(INK, 0.25)}}/>)}
        </div>
      </div>
    </div>
  );
};
const Promises = ({t}) => {
  const at0 = T.every - 0.1;
  const out = prog(t, T.honest - 0.3, 0.4, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const toStrip = spr(t, T.ua1 - 0.15, SOFT);
  const said = [T.emirates, T.qatar, T.klm];
  const lines = [T.flyBetter, T.going, T.travelWell];
  const cur = said.reduce((k, s, i) => (t >= s - 0.1 ? i : k), -1);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `translateY(${-out * 140}px)`}}>
      <Pill t={t} at={T.promise - 0.1} y={470} size={46} until={T.ua1 - 0.1}>1 airline = 1 promise</Pill>
      {RIVALS.map((r, i) => {
        const inS = spr(t, at0 + i * 0.09, BOUNCY);
        const active = i === cur && t < T.ua1 - 0.15;
        const ox = RC.xs[i] + RC.w / 2, oy = RC.y + RC.h / 2;
        const nx = 330 + i * 210, ny = 660;
        const cx = lerp(ox, nx, toStrip), cy = lerp(oy, ny, toStrip);
        const sc = lerp(active ? 1.07 : 1, 0.6, toStrip) * lerp(0.7, 1, inS);
        return (
          <div key={i} style={{position: 'absolute', left: cx - RC.w / 2, top: cy - RC.h / 2, width: RC.w, height: RC.h, transform: `translateY(${(1 - inS) * 300 - (active ? 20 : 0)}px) scale(${sc}) rotate(${(i - 1) * 3 * (1 - toStrip)}deg)`,
            opacity: clamp(inS * 2)}}>
            <RivalCard r={r} t={t} at={at0} said={lines[i]} active={active} dim={cur >= 0 && !active && toStrip < 0.5 && t < T.ua1 - 0.15}/>
          </div>
        );
      })}
      <UACard t={t}/>
      <Tag t={t} at={T.beautiful} x={640} y={830} rot={5} bg={GOLD} until={T.postcard - 0.1}>Beautiful.</Tag>
      <Stamp t={t} at={T.notPromise - 0.05} x={540} y={1160} text="NOT A PROMISE." color={RED} rot={-7} size={78}/>
    </div>
  );
};

// ---------- SHOT C: the honest scoreboard ----------
const ROWS = [['Fleet', 'fleet'], ['Lounges', 'lounges'], ['Budget', 'budget']];
const Scoreboard = ({t}) => {
  const at0 = T.honest - 0.15;
  if (t < at0 || t >= PUNCH_FROM) return null;
  const inS = spr(t, at0, SOFT);
  return (
    <div style={{position: 'absolute', left: 70, top: 500, width: 940, transform: `translateY(${(1 - inS) * 400}px) rotateX(${(1 - inS) * 14}deg)`, opacity: clamp(inS * 2)}}>
      <div style={{borderRadius: 44, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.18)', padding: '30px 38px 34px'}}>
        <div style={{font: `800 22px ${MONO}`, color: '#7A8292', letterSpacing: 3}}>THE HONEST SCOREBOARD</div>
        <div style={{marginTop: 12, font: `900 64px/1 ${SANS}`, color: INK, letterSpacing: -2, ...enter(t, T.never - 0.1, 0.3, 20)}}>
          Out-<span style={{background: GOLD, padding: '0 10px', borderRadius: 10}}>Emirates</span> Emirates?</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 30, paddingBottom: 22, borderBottom: `3px solid ${C.line}`}}>
          <Mask src="logos/emirates.svg" size={70} color="#D71921"/><div style={{font: `900 36px ${SANS}`, color: INK}}>Emirates</div>
          <div style={{marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 14}}><Tail h={56}/><div style={{font: `900 36px ${SANS}`, color: INK}}>Uganda Airlines</div></div>
        </div>
        {ROWS.map(([lab, key], i) => {
          const at = T[key] - 0.12;
          const a = prog(t, at, 0.5, Easing.out(Easing.cubic)), b = prog(t, at + 0.15, 0.4, Easing.out(Easing.cubic));
          return (
            <div key={i} style={{marginTop: 30, opacity: t >= at - 0.05 ? 1 : 0.25}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <div style={{font: `900 46px ${SANS}`, color: INK, letterSpacing: -1}}>{lab}</div>
                {t >= at + 0.3 && <div style={{transform: `scale(${spr(t, at + 0.3, BOUNCY)})`}}><Cross size={52}/></div>}
              </div>
              <div style={{marginTop: 12, height: 40, borderRadius: 20, background: '#EEF0F4', overflow: 'hidden'}}><div style={{width: `${a * 100}%`, height: '100%', background: '#D71921', borderRadius: 20}}/></div>
              <div style={{marginTop: 10, display: 'flex', alignItems: 'center', gap: 12}}>
                <div style={{width: `${b * 7}%`, minWidth: b > 0 ? 34 : 0, height: 40, borderRadius: 20, background: INK}}/>
                {b > 0.9 && <div style={{font: `700 24px ${MONO}`, color: '#7A8292'}}>…</div>}
              </div>
            </div>
          );
        })}
        <div style={{marginTop: 26, textAlign: 'right', font: `600 22px ${MONO}`, color: '#9AA1AD', ...enter(t, T.budget + 0.5, 0.3, 10)}}>(roughly to scale)</div>
      </div>
    </div>
  );
};

// ---------- black punch beat ----------
const S_PUNCH = () => {
  const t = useT();
  const [sx, sy] = shake(t, [T.landing], 16);
  const strike = prog(t, T.plane + 0.05, 0.3, Easing.out(Easing.cubic));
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

// ---------- SHOT D: route card (direct LGW → EBB vs via Dubai) ----------
const CARD = {x: 70, y: 520, w: 940, h: 1110};
const LON = [250, 330], EBB = [640, 900], DXB = [800, 560];
const RouteCard = ({t}) => {
  const at0 = PUNCH_TO + 0.05;
  const out = prog(t, T.thatLanding - 0.3, 0.4, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const inS = spr(t, at0, SOFT);
  const u = prog(t, T.from - 0.05, T.entebbe + 0.25 - T.from, Easing.inOut(Easing.cubic));
  const P0 = LON, P2 = EBB, P1 = [180, 760];
  const bez = (s) => [(1 - s) ** 2 * P0[0] + 2 * (1 - s) * s * P1[0] + s * s * P2[0], (1 - s) ** 2 * P0[1] + 2 * (1 - s) * s * P1[1] + s * s * P2[1]];
  const [px, py] = bez(u);
  const [qx, qy] = bez(Math.min(1, u + 0.02));
  const ang = Math.atan2(qy - py, qx - px) * 180 / Math.PI + 90;
  const len = 1000;
  const stopsOut = prog(t, T.stopover, 0.4);
  const hub = prog(t, T.because, 0.4);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `scale(${1 - out * 0.15})`, transformOrigin: '540px 1000px'}}>
      <FloorShadow x={540} y={CARD.y + CARD.h + 40} w={900} a={0.2 * inS}/>
      <div style={{position: 'absolute', left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, transform: `translateY(${(1 - inS) * 500}px) rotateX(${(1 - inS) * 18}deg)`, opacity: clamp(inS * 2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 44, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.18)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 34, top: 30, ...enter(t, at0 + 0.1, 0.3, 20)}}><Logo w={460}/></div>
          <div style={{position: 'absolute', left: 30, right: 30, top: 170, bottom: 30, borderRadius: 30, overflow: 'hidden', background: '#F3F5F8', border: `3px solid ${C.edge}`,
            backgroundImage: `radial-gradient(${hexA(INK, 0.16)} 2.2px, transparent 2.6px)`, backgroundSize: '26px 26px', opacity: prog(t, at0 + 0.15, 0.3)}}>
            <svg width={880} height={910} style={{position: 'absolute', left: 0, top: 0}}>
              <g opacity={(1 - stopsOut * 0.75) * hub}>
                <path d={`M ${LON[0]} ${LON[1] - 170} Q ${DXB[0] - 80} ${LON[1] - 170} ${DXB[0]} ${DXB[1] - 170}`} fill="none" stroke="#9AA1AD" strokeWidth="6" strokeDasharray="14 14"/>
                <path d={`M ${DXB[0]} ${DXB[1] - 170} Q ${DXB[0] + 10} ${EBB[1] - 230} ${EBB[0]} ${EBB[1] - 170}`} fill="none" stroke="#9AA1AD" strokeWidth="6" strokeDasharray="14 14"/>
                <circle cx={DXB[0]} cy={DXB[1] - 170} r="14" fill="#9AA1AD"/>
              </g>
              <path d={`M ${P0[0]} ${P0[1] - 170} Q ${P1[0]} ${P1[1] - 170} ${P2[0]} ${P2[1] - 170}`} fill="none" stroke={RED} strokeWidth="10" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - u)}/>
            </svg>
            {/* the hub: Emirates goes via Dubai */}
            <div style={{position: 'absolute', left: DXB[0] - 150, top: DXB[1] - 170 + 26, display: 'flex', alignItems: 'center', gap: 10, padding: '8px 14px', borderRadius: 14, background: 'white', border: `3px solid ${C.edge}`,
              opacity: (1 - stopsOut * 0.55) * prog(t, T.emDoesnt - 0.1, 0.3), transform: `scale(${0.8 + 0.2 * spr(t, T.emDoesnt - 0.1, BOUNCY)})`}}>
              <Mask src="logos/emirates.svg" size={40} color="#D71921"/>
              <div style={{font: `800 22px ${MONO}`, color: '#5A6475', textDecoration: stopsOut > 0.5 ? 'line-through' : 'none'}}>VIA DUBAI</div>
            </div>
            {[[LON, 'London', 'LGW', T.london], [EBB, 'Entebbe', 'EBB', T.entebbe]].map(([p, name, code, at], i) => t >= at - 0.1 && (
              <div key={i} style={{position: 'absolute', left: p[0], top: p[1] - 170, transform: `translate(-50%, -50%) scale(${spr(t, at - 0.1, BOUNCY)})`}}>
                <div style={{width: 40, height: 40, borderRadius: 20, background: i ? GOLD : INK, border: '6px solid white', boxShadow: '0 8px 18px rgba(19,23,24,.3)'}}/>
                <div style={{position: 'absolute', left: i ? -230 : 56, top: -14, whiteSpace: 'nowrap', padding: '8px 18px', borderRadius: 14, background: 'white', border: `4px solid ${INK}`, font: `900 34px ${SANS}`, color: INK}}>
                  {name} <span style={{font: `700 22px ${MONO}`, color: '#7A8292'}}>{code}</span></div>
              </div>
            ))}
            {u > 0 && u < 1 && <div style={{position: 'absolute', left: px, top: py - 170, transform: `translate(-50%, -50%) rotate(${ang}deg)`}}><Plane size={64} color={INK}/></div>}
            {u >= 1 && <div style={{position: 'absolute', left: EBB[0], top: EBB[1] - 170, transform: 'translate(-50%, -50%)'}}><Tail h={70}/></div>}
          </div>
          <Pill t={t} at={T.direct} x={520} y={650} size={52}><Plane size={40} rot={90}/> DIRECT</Pill>
          <Stamp t={t} at={T.stopover} x={610} y={470} text="0 STOPS" color={RED} rot={-6} size={80}/>
        </div>
      </div>
    </div>
  );
};

// ---------- SHOT E: one landing, two audiences ----------
const AUD = [
  {n: 1, title: 'Going home', sub: 'Ugandans in the UK', img: IMG.arrivals, pos: '50% 50%'},
  {n: 2, title: 'First time in Uganda', sub: 'Tourists who’ve never been', img: IMG.gorilla, pos: '50% 30%'},
];
const TwoPeople = ({t}) => {
  const at0 = T.two - 0.15;
  const out = prog(t, T.ugandans + 0.15, 0.35, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const pick = spr(t, T.one - 0.05, SOFT);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <Pill t={t} at={T.two - 0.1} y={470} size={46} until={T.ugandans + 0.3}>1 landing · 2 audiences</Pill>
      {AUD.map((a, i) => {
        const inS = spr(t, at0 + i * 0.12, BOUNCY);
        const sel = i === 0;
        const sc = lerp(0.8, 1, inS) * (sel ? lerp(1, 1.06, pick) : lerp(1, 0.92, pick));
        return (
          <div key={i} style={{position: 'absolute', left: 50 + i * 500, top: 590, width: 480, height: 900, transform: `translateY(${(1 - inS) * 400 + (sel ? -out * 200 : out * 300)}px) scale(${sc}) rotate(${(i ? 3 : -3)}deg)`,
            opacity: clamp(inS * 2) * (1 - out) * (sel ? 1 : lerp(1, 0.5, pick))}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 40, overflow: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 40px 80px rgba(19,23,24,.25)'}}>
              <Img src={staticFile(a.img)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: a.pos}}/>
              <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,.1), rgba(0,0,0,0) 35%, rgba(0,0,0,.75))'}}/>
              <div style={{position: 'absolute', left: 26, top: 26, padding: '10px 20px', borderRadius: 999, background: i ? GOLD : 'white', border: `4px solid ${INK}`, font: `900 28px ${SANS}`, color: INK}}>AUDIENCE {a.n}</div>
              <div style={{position: 'absolute', left: 30, right: 30, bottom: 40}}>
                <div style={{font: `900 60px/1 ${SANS}`, color: 'white', letterSpacing: -2}}>{a.title}</div>
                <div style={{marginTop: 12, font: `700 26px ${MONO}`, color: 'rgba(255,255,255,.85)'}}>{a.sub}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- ad editor (used for both audiences) ----------
const Editor = ({t, at, out, audience, line, typeFrom, typeTo, hiWord, hiAt, photos, fine, gold}) => {
  if (t < at || t >= out + 0.45) return null;
  const inS = spr(t, at, SOFT);
  const o = prog(t, out, 0.4, Easing.in(Easing.cubic));
  const head = typed(t, typeFrom, typeTo, line);
  const hi = line.indexOf(hiWord), hiEnd = hi + hiWord.length;
  const hlP = prog(t, hiAt, 0.25);
  const seg = (a, b) => head.slice(Math.min(a, head.length), Math.min(b, head.length));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - o, transform: `translateY(${-o * 120}px)`}}>
      <div style={{position: 'absolute', left: 60, top: 500, width: 960, transform: `translateY(${(1 - inS) * 300}px) scale(${lerp(0.9, 1, inS)})`, opacity: clamp(inS * 2)}}>
        <div style={{borderRadius: 40, background: 'white', border: `5px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.2)', overflow: 'hidden'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '24px 32px', borderBottom: `2px solid ${C.line}`}}>
            <div style={{width: 60, height: 60, borderRadius: 16, border: `2px solid ${C.edge}`, display: 'grid', placeItems: 'center'}}><Tail h={40}/></div>
            <div style={{font: `800 34px ${SANS}`, color: INK}}>New ad</div>
            <div style={{marginLeft: 'auto', padding: '8px 16px', borderRadius: 10, background: C.soft, border: `2px solid ${C.edge}`, font: `700 20px ${MONO}`, color: '#555', letterSpacing: 2}}>CONCEPT</div>
          </div>
          <div style={{padding: '24px 32px 30px'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14, ...enter(t, at + 0.15, 0.3, 14)}}>
              <div style={{font: `700 22px ${MONO}`, color: '#8A8F99', letterSpacing: 2}}>AUDIENCE</div>
              <div style={{padding: '10px 20px', borderRadius: 999, background: gold ? GOLD : INK, color: gold ? INK : 'white', border: `3px solid ${INK}`, font: `800 30px ${SANS}`}}>{audience}</div>
            </div>
            <div style={{marginTop: 22, font: `700 22px ${MONO}`, color: '#8A8F99', letterSpacing: 2}}>HEADLINE</div>
            <div style={{position: 'relative', marginTop: 12, minHeight: 210, padding: '20px 24px', borderRadius: 22, border: `3px solid ${t >= typeFrom - 0.15 ? RED : C.edge}`, background: '#FFFDF3',
              font: `900 84px/1.06 ${SANS}`, color: INK, letterSpacing: -3}}>
              {seg(0, hi)}
              {head.length > hi && <span style={{position: 'relative', whiteSpace: 'nowrap'}}>
                <span style={{position: 'absolute', left: -8, right: -8, top: 8, bottom: -4, borderRadius: 10, background: GOLD, transform: `scaleX(${hlP})`, transformOrigin: 'left'}}/>
                <span style={{position: 'relative'}}>{seg(hi, hiEnd)}</span></span>}
              {seg(hiEnd, line.length)}
              {fine && t >= fine.at && <span style={{color: RED}}>*</span>}
              <span style={{opacity: t >= typeFrom - 0.1 && t < typeTo + 0.3 && Math.floor(t * 3) % 2 === 0 ? 1 : 0, color: RED}}>|</span>
              {fine && t >= fine.at && <div style={{position: 'absolute', right: -14, bottom: -46, padding: '12px 20px', background: GOLD, border: `4px solid ${INK}`, borderRadius: 12, font: `800 34px ${MONO}`, color: INK, letterSpacing: 0,
                transform: `rotate(-3deg) scale(${spr(t, fine.at, BOUNCY)})`, boxShadow: '0 14px 30px rgba(19,23,24,.25)', whiteSpace: 'nowrap'}}>{fine.text}</div>}
            </div>
          </div>
        </div>
      </div>
      {photos.map((p, i) => t >= p.at - 0.05 && (
        <div key={i} style={{position: 'absolute', left: i ? 540 : 70, top: 1100, width: 470, height: 560, transform: `translateY(${(1 - spr(t, p.at - 0.05, BOUNCY)) * 500}px) rotate(${i ? 4 : -4}deg)`, zIndex: 4}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 34, overflow: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 30px 70px rgba(19,23,24,.3)'}}>
            <Img src={staticFile(p.img)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: p.pos ?? '50% 50%'}}/>
            <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,.75))'}}/>
            <div style={{position: 'absolute', left: 24, right: 24, bottom: 26, font: `900 48px/1 ${SANS}`, color: 'white', letterSpacing: -1.5}}>{p.label}</div>
            {p.sticker && <div style={{position: 'absolute', right: 18, top: 18, padding: '8px 16px', borderRadius: 12, background: GOLD, border: `3px solid ${INK}`, font: `900 24px ${SANS}`, color: INK, transform: 'rotate(4deg)'}}>{p.sticker}</div>}
            <Shine t={t} at={p.at} period={2.8} strength={0.2} radius={30}/>
          </div>
        </div>
      ))}
    </div>
  );
};

// ---------- SHOT H: the old way vs one flight ----------
const Itinerary = ({t, at, bad, x}) => {
  const s = spr(t, at, SOFT);
  const W = 480;
  const rows = bad
    ? [['London → Dubai', 'flight 1', T.layover - 0.25], ['Layover in Dubai', 'wait…', T.dubai - 0.1], ['A very expensive sandwich', '£££', T.sandwich - 0.05], ['Dubai → Entebbe', 'flight 2', T.sandwich + 0.35]]
    : [['London → Entebbe', 'nonstop', T.oneF], ['No layover', 'none', T.oneF + 0.15], ['No sandwich drama', 'none', T.oneF + 0.3], ['Straight there', 'EBB', T.straight]];
  const win = !bad && t >= T.there;
  const winS = spr(t, T.there, BOUNCY);
  const lose = bad ? prog(t, T.there, 0.4) : 0;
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
  const out = prog(t, T.andEnd - 0.15, 0.35, Easing.in(Easing.cubic));
  if (t < TOUR_TO || out >= 1) return null;
  const vs = spr(t, T.with - 0.1, BOUNCY);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `translateY(${-out * 120}px)`}}>
      <Itinerary t={t} at={TOUR_TO + 0.1} bad x={30}/>
      <Itinerary t={t} at={T.with - 0.25} x={570}/>
      {t >= T.with - 0.1 && <div style={{position: 'absolute', left: 540 - 70, top: 520, width: 140, height: 140, borderRadius: 70, background: INK, border: '6px solid white', display: 'grid', placeItems: 'center',
        font: `900 56px ${SANS}`, color: 'white', transform: `scale(${vs}) rotate(${(1 - vs) * -90}deg)`, boxShadow: '0 20px 40px rgba(19,23,24,.35)', zIndex: 6}}>VS</div>}
      <Tag t={t} at={T.there + 0.05} x={540} y={1440} rot={-3} bg={RED} color="white" border={false} size={38}>One flight. Straight there.</Tag>
    </div>
  );
};

// ---------- SHOT I: two boarding passes → the shortcut to Uganda ----------
const Pass = ({t, at, dest, sub, y, rot, accent}) => {
  const s = spr(t, at, SOFT);
  return (
    <div style={{position: 'absolute', left: 90, top: y, width: 900, transform: `translateY(${(1 - s) * 700}px) rotate(${rot}deg)`, opacity: clamp(s * 2)}}>
      <div style={{borderRadius: 36, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 80px rgba(19,23,24,.25)', overflow: 'hidden', display: 'flex'}}>
        <div style={{flex: 1, padding: '24px 30px'}}>
          <Logo w={380}/>
          <div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 18}}>
            <div><div style={{font: `900 76px ${SANS}`, color: INK, letterSpacing: -3}}>LGW</div><div style={{font: `600 18px ${MONO}`, color: '#7A8292'}}>LONDON</div></div>
            <Plane size={50} rot={90} color={RED}/>
            <div><div style={{font: `900 76px ${SANS}`, color: INK, letterSpacing: -3}}>EBB</div><div style={{font: `600 18px ${MONO}`, color: '#7A8292'}}>ENTEBBE</div></div>
          </div>
          <div style={{display: 'flex', gap: 40, marginTop: 14}}>
            {[['FLIGHT', 'UR 111'], ['STOPS', 'None']].map(([k, v]) => <div key={k}><div style={{font: `600 18px ${MONO}`, color: '#7A8292', letterSpacing: 2}}>{k}</div><div style={{font: `900 34px ${SANS}`, color: INK}}>{v}</div></div>)}
          </div>
        </div>
        <div style={{width: 280, background: accent, borderLeft: `4px dashed ${INK}`, padding: '28px 24px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
          <div style={{font: `700 18px ${MONO}`, color: INK, letterSpacing: 2}}>DESTINATION</div>
          <div style={{marginTop: 8, font: `900 54px/1 ${SANS}`, color: INK, letterSpacing: -2}}>{dest}</div>
          <div style={{marginTop: 10, font: `600 20px ${MONO}`, color: INK}}>{sub}</div>
        </div>
      </div>
      <Shine t={t} at={at} period={2.6} strength={0.25} radius={36}/>
    </div>
  );
};
const Passes = ({t}) => {
  const ctaOut = prog(t, CTA_AT, 0.35, Easing.in(Easing.cubic));
  if (t < T.andEnd - 0.1 || ctaOut >= 1) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - ctaOut, transform: `translateY(${ctaOut * 80}px)`}}>
      <Pass t={t} at={T.andEnd} dest="Home" sub="Audience 1" y={560} rot={-3} accent={GOLD}/>
      <Pass t={t} at={T.turns + 0.1} dest="The gorillas" sub="Audience 2" y={940} rot={3} accent="#FFE9E9"/>
      <Tag t={t} at={T.national - 0.05} x={40} y={420} rot={-5} bg="white" color="#8A93A3" until={CTA_AT}>
        <span style={{position: 'relative'}}>A national airline<span style={{position: 'absolute', left: -6, top: '50%', height: 7, borderRadius: 4, background: RED, width: `${prog(t, T.airline2 + 0.25, 0.3) * 104}%`}}/></span></Tag>
      <Tag t={t} at={T.shortcut} x={250} y={1450} rot={-2} bg={GOLD} color={INK} until={CTA_AT} size={46}><Check size={50} color={INK} stroke={GOLD}/>The shortcut to Uganda</Tag>
    </div>
  );
};

// ---------- step pill ----------
const STEPS = [
  ['Find the promise', T.every + 0.2, PUNCH_FROM],
  ['Sell the landing', PUNCH_TO + 0.2, T.thatLanding - 0.2],
  ['Two audiences, two ads', T.two, TOUR_TO],
  ['Be the shortcut', TOUR_TO + 0.2, CTA_AT - 0.1],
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
const LINE1 = 'Skip the stopover. Land at home.';
const LINE2 = 'London to the gorillas. One flight.';
const S_OPEN = () => {
  const t = useT();
  const [sx, sy] = shake(t, [T.ua0, T.notPromise - 0.05, T.fleet + 0.2, T.lounges + 0.2, T.budget + 0.2], 10);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <Opener t={t}/>
      <Promises t={t}/>
      <Scoreboard t={t}/>
      <StepPill t={t}/>
    </AbsoluteFill>
  );
};
const CUR1 = [[1000, 1850, T.ugandans], [820, 900, T.skip - 0.25], [960, 1500, T.home1 + 0.5]];
const S_MAIN2 = () => {
  const t = useT();
  const [sx, sy] = shake(t, [T.stopover, T.home1 + 0.2], 9);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <RouteCard t={t}/>
      <TwoPeople t={t}/>
      <Editor t={t} at={T.ugandans + 0.1} out={TOUR_FROM - 0.35} audience="Ugandans in the UK" line={LINE1} typeFrom={T.skip - 0.1} typeTo={T.home1 + 0.25}
        hiWord="home." hiAt={T.home1 + 0.2} photos={[{img: IMG.arrivals, label: 'Mum at arrivals', at: T.mum}, {img: IMG.rolex, label: 'The first rolex', at: T.rolex, sticker: 'the edible kind', pos: '50% 40%'}]}/>
      <StepPill t={t}/>
      {t >= T.ugandans && t < T.home1 + 0.8 && <HeadCursor t={t} from={T.ugandans} path={CUR1} clicks={[T.skip - 0.25]} size={130}/>}
    </AbsoluteFill>
  );
};
const S_TOUR = () => {
  const t = useT();
  const [sx, sy] = shake(t, [T.gorillas, T.okay + 0.05], 9);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <Editor t={t} at={TOUR_FROM + 0.2} out={TOUR_TO + 0.3} audience="Travellers who’ve never been" gold line={LINE2} typeFrom={T.london2 - 0.1} typeTo={T.oneFlight + 0.55}
        hiWord="gorillas." hiAt={T.gorillas + 0.3} fine={{at: T.okay, text: '*Okay, and a very long drive.'}}
        photos={[{img: IMG.gorilla, label: 'Gorillas in Bwindi', at: T.bwindi - 0.05, pos: '50% 30%'}, {img: IMG.raft, label: 'Rafting the Nile', at: T.rafting - 0.05, sticker: 'at the source'}]}/>
      <StepPill t={t}/>
    </AbsoluteFill>
  );
};
const S_END = () => {
  const t = useT();
  const [sx, sy] = shake(t, [T.there, T.shortcut], 8);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <Compare t={t}/>
      <Passes t={t}/>
      <StepPill t={t}/>
      {t >= CTA_AT && <CommentCTA t={t} at={CTA_AT} keyword="UGANDA" typeAt={CTA_AT + 0.4} sendAt={CTA_AT + 1.1} guideAt={CTA_AT + 1.4} head={[540, 760]}
        guide={{title: ['Uganda Airlines', 'ad teardown', '+ 2 audiences'], tag: 'THE BREAKDOWN', colors: [GOLD, RED, INK]}}/>}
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
  {from: TOUR_FROM, theme: 'accent', enter: 'sphere', Comp: S_TOUR},
  {from: TOUR_TO, theme: 'white', enter: 'bloom', Comp: S_END},
  {from: OUTRO, theme: 'white', enter: 'swap', Comp: S_OUTRO},
];
const CAPS_T = CAPS.map((p, i) => ({...p, end: p.end ?? CAPS[i + 1]?.words[0].t}));
const inRange = (p, a, b) => p.words[0].t >= a && p.words[0].t < b;

const CUES = [
  ...stageCues(SCENES),
  c('whoosh', T.spin, 0.8), ...ticks(T.spin + 0.05, T.ua0 - 0.04, 20, 'out', 'tick_a', 0.45), c('success', T.ua0), c('pop_4', T.ua0 + 0.05),
  c('whoosh', T.every - 0.15, 0.7), ...[0, 1, 2].map((i) => c('pop_1', T.every - 0.1 + i * 0.09, 0.4)), c('pop_2', T.promise - 0.1, 0.6),
  ...[T.flyBetter, T.going, T.travelWell].flatMap((at) => [c('pop_3', at - 0.1, 0.5), ...typing(at - 0.05, 'xxxxxxxx', 14, 0.3)]),
  c('whoosh', T.ua1 - 0.15, 0.6), c('pop_2', T.ua1, 0.6), c('marker', T.flyCrane, 0.5), c('pop_1', T.beautiful, 0.6), c('whoosh_soft', T.postcard - 0.12, 0.7), c('strike', T.notPromise - 0.05),
  c('whoosh', T.honest - 0.15, 0.6), c('pop_2', T.never - 0.1, 0.5), ...['fleet', 'lounges', 'budget'].flatMap((k) => [c('tick_b', T[k] - 0.12, 0.4), c('alert', T[k] + 0.18, 0.4)]),
  c('strike', T.plane + 0.05, 0.6), c('pop_4', T.landing - 0.04), c('whoosh', T.landing - 0.06, 0.5),
  c('whoosh_soft', PUNCH_TO + 0.05, 0.6), c('pop_2', T.emDoesnt - 0.1, 0.5), c('pop_3', T.direct), c('whoosh_soft', T.from - 0.05, 0.6), c('pop_1', T.london - 0.1, 0.5), c('pop_2', T.entebbe - 0.1, 0.6),
  c('strike', T.stopover), c('success', T.stopover + 0.1, 0.5),
  c('whoosh', T.two - 0.15, 0.6), c('pop_2', T.two - 0.1, 0.5), c('pop_3', T.one - 0.05, 0.6),
  c('whoosh_soft', T.ugandans + 0.1, 0.6), c('click', T.skip - 0.25), ...typing(T.skip - 0.1, LINE1, LINE1.length / (T.home1 + 0.35 - T.skip), 0.45), c('marker', T.home1 + 0.2, 0.6),
  c('pop_3', T.mum - 0.05, 0.6), c('pop_3', T.rolex - 0.05, 0.6),
  ...typing(T.london2 - 0.1, LINE2, LINE2.length / (T.oneFlight + 0.65 - T.london2), 0.45), c('marker', T.gorillas + 0.3, 0.6), c('pop_4', T.okay, 0.6),
  c('pop_3', T.bwindi - 0.05, 0.6), c('pop_3', T.rafting - 0.05, 0.6),
  c('whoosh', TOUR_TO + 0.1, 0.6), c('alert', T.layover - 0.25, 0.3), c('alert', T.dubai - 0.1, 0.3), c('alert', T.sandwich - 0.05, 0.35), c('alert', T.sandwich + 0.35, 0.3),
  c('pop_4', T.with - 0.1, 0.7), ...[0, 0.15, 0.3].map((d) => c('pop_1', T.oneF + d, 0.35)), c('pop_2', T.straight, 0.5), c('success', T.there, 0.7),
  c('whoosh', T.andEnd, 0.6), c('whoosh_soft', T.turns + 0.1, 0.6), c('pop_1', T.national - 0.05), c('strike', T.airline2 + 0.25), c('success', T.shortcut, 0.7), c('pop_3', T.shortcut + 0.05, 0.6),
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
