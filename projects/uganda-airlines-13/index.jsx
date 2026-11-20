// uganda-airlines-13 — "What I'd Do If I Ran Their Ads": Uganda Airlines, v13.
// Built on the v4-02 composition (the creator's preferred style): white mrcreates look, cards, stamps, tags, typed briefs.
// New in v13: rivals' real cabins under their promise cards, their recent banners, and two 3 x 3 creative/message
// test matrices (tourists, Ugandans abroad) using the mocked-up concept ads, then retargeting, a real map and the passes.
// All ads are labelled concepts. Real logos from public/logos (SOURCES.md); photos credited in SOURCES.md.
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Audio, Img, staticFile, Easing, spring} from 'remotion';
import {C, SANS, SERIF, MONO, useT, prog, lerp, enter, clamp, Stage, Captions, hexA} from '../../kit/kit.jsx';
import {HeadCursor} from '../../kit/components.jsx';
import {CommentCTA} from '../../kit/ui-v3.jsx';
import {Actor} from '../../kit/character.jsx';
import {FollowOutro} from '../../kit/cta-v3.jsx';
import {SoundLayer, MUSIC, c, ticks, typing, stageCues} from '../../kit/audio.jsx';
import {Shine, FrontCard, PhoneFrame} from '../../kit/premium.jsx';
import {geoNaturalEarth1, geoPath, geoInterpolate} from 'd3-geo';
import {feature} from 'topojson-client';
import WORLD from 'world-atlas/countries-110m.json';
import {CAPS} from './caps.js';
import WORDS from './words.json';
import META from './meta.json';

const INK = '#131718', RED = '#E91D26', GOLD = '#FFD42A', MINT = '#1FA463';
const PH = (f) => `projects/uganda-airlines-01/photos/${f}`;
const HERO = (f) => `projects/uganda-airlines-10/hero/${f}`;
const AD = (f) => `projects/uganda-airlines-09/their-ads/${f}`;
const CAB = (f) => `projects/uganda-airlines-11/cabins/${f}`;
const MXIMG = (kind, i, j) => `projects/uganda-airlines-13/matrix/${kind}-${i}${j}.jpg`;
const IMG = {
  gatwick: PH('04-parked-aircraft-at-london-gatwick-airpor.jpg'),
  crj: PH('06-uganda-airlines-5x-equ-bombardier-crj-90.jpg'),
  crj3: PH('07-5xequ-dgaa.jpg'),
  arrivals: PH('20-entebbe-international-airport-2009-001.jpg'),
  rolex: PH('02-changing-the-rolex-egg-1.jpg'),
  rolexShop: PH('01-rolex-chapati-shop.jpg'),
  gorilla: PH('10-mountain-gorilla-toddler-of-the-nkuringo.jpg'),
  nile: PH('11-source-of-the-nile-jinja-uganda.jpg'),
  sunset: 'projects/uganda-airlines-03/photos/06-kampala-sunset-20221101.jpg',
  g1: HERO('gorila-de-monta-a-gorilla-beringei-berin-1.jpg'), g5: HERO('gorila-de-monta-a-gorilla-beringei-berin-5.jpg'),
  fallsHi: HERO('murchison-falls-52292-jpg.jpg'), luwum: HERO('kampala-luwum-st-jpg-0.jpg'),
  cassava: HERO('woman-in-the-market-selling-cassava-jpg-2.jpg'), dinner: HERO('ai-home-dinner.png'),
  bodas: 'projects/uganda-airlines-12/photos/bodas.jpg', drummers: 'projects/uganda-airlines-12/photos/drummers.jpg',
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
const endOf = (t0) => WORDS.find((x) => x.t === t0).end;
const T = {};
T.so0 = q('This'); T.running = q('running'); T.forW = q('for'); T.forEnd = endOf(T.forW); T.ua0 = q('Uganda'); T.spin = T.forEnd - 0.15;
T.yes = q('Yes'); T.national = q('national'); q('Uganda'); T.crane0 = q('Crane');
T.quick = q('Quick'); q('Uganda'); T.shut = q('shut'); T.y2001 = q('two', '2001'); T.then = q('Then'); T.y2019 = q('twenty', '2019'); T.came = q('came'); T.eighteen = q('Eighteen', '18'); T.away = q('away');
T.lot = q('lot'); T.iphones = q('iPhones', 'iPhone'); T.social = q('Social'); T.aiW = q('AI'); T.aviation = q('aviation'); T.crazy = q('crazy');
T.walk = q('walk'); T.ground = q('ground'); T.needR = q('need'); T.choose = q('choose'); T.strong = q('strong'); T.vp = q('value'); T.think = q('think'); T.hasOne = q('Every');
T.emirates = q('Emirates'); T.flyBetter = q('Fly'); T.translation = q('Translation'); T.luxury = q('Luxury'); T.shower = q('shower'); q('plane'); T.onPlane2 = q('On');
T.qatar = q('Qatar'); T.going = q('Going'); T.world = q('world');
T.klm = q('KLM', 'K'); T.travelWell = q('Travel'); T.more = q('More'); T.toB = q('B');
T.and1 = q('And'); T.ua1 = q('Uganda'); T.flyCrane = q('Fly'); T.pearl = q('Pearl'); T.beautiful = q('Beautiful'); T.poetic = q('poetic'); T.iKnow = q('know'); T.postcard = q('postcard'); T.book1 = q('book');
T.and2 = q('And'); T.campaigns0 = q('campaigns'); T.functional = q('functional'); T.corporate = q('corporate'); T.safe = q('safe'); T.routes = q('routes'); T.fares0 = q('fares'); T.bookNow = q('Book'); T.wheres = q('where'); T.ugQ = q('Uganda');
T.ua2 = q('Uganda'); T.outspend = q('outspend'); T.luxQ = q('outluxury', 'out'); T.heresThing = q('here'); T.needTo = q('need');
T.because = q('Because'); T.something = q('something'); T.dontHave = q('don'); T.ug = q('Uganda');
T.gorillas = q('gorillas'); T.nile = q('Nile'); T.kampala = q('Kampala'); T.food = q('food'); T.music = q('music'); T.people = q('people');
T.stop = q('Stop'); T.flight = q('flight'); T.start = q('Start'); T.reason = q('reason'); T.take = q('take');
T.and13 = q('And'); T.two = q('two'); T.audiences = q('audiences'); T.londonRoute = q('London');
T.first = q('First'); T.tourists = q('tourists'); T.aeroplane = q('aeroplane', 'airplane', 'plane'); T.startWith = q('Start'); T.ugStart = q('Uganda');
T.test1 = q('test'); T.cT1 = q('gorillas'); T.cT2 = q('Nile'); T.cT3 = q('Kampala');
T.against = q('Against'); T.mT1 = q('best'); T.land = q('land'); T.mT2 = q('locals'); T.mT3 = q('nonstop', 'non'); T.africaC = q('Africa');
T.threeC = q('Three'); T.threeM = q('Three'); T.nine = q('Nine'); T.data = q('data'); T.winner = q('winner');
T.now2 = q('Now'); T.ugandans = q('Ugandans'); T.completely = q('Completely');
T.please = q('Please'); T.gorilla2 = q('gorilla'); T.showUs = q('Show'); T.missing = q('missing');
T.so2 = q('So'); T.test2 = q('test'); T.cH1 = q('Rolex'); T.cH2 = q('Mum', 'Mom'); T.cH3 = q('streets');
T.with = q('With'); T.mH1 = q('some'); T.mH1end = q('home'); T.mH2 = q('Home'); T.mH3 = q('December'); T.goHome = q('home');
T.same = q('Same'); T.reasons = q('reasons');
T.then2 = q('Then'); T.retarget = q('retarget'); T.engaged = q('engaged'); T.fares2 = q('fares'); T.london = q('London'); T.gatwick = q('Gatwick'); T.ebb = q('Entebbe'); T.nonstop = q('Nonstop', 'non'); T.changing = q('changing'); T.dubai = q('Dubai'); T.sandwich = q('sandwich');
T.forTourists = q('For'); T.wayTo = q('way'); T.ugEnd = q('Uganda'); T.forUg = q('For'); T.wayHome = q('way'); T.homeEnd = q('home'); T.after = q('after'); T.comeback = q('comeback', 'come'); T.telling = q('telling');

const SH = {
  hist: T.quick - 0.3, bridge: T.lot - 0.3, promise: T.hasOne - 0.35, slogan: T.and1 - 0.25, ads: T.and2 - 0.3, score: T.ua2 - 0.3, punch: T.ug - 0.28,
  aud: T.and13 - 0.1, tour: T.first - 0.15, mt: T.test1 - 0.45, dias: T.now2 - 0.2, mh: T.so2 - 0.2, rt: T.then2 - 0.2, map: T.london - 0.3, end: T.forTourists - 0.3,
};


const VOICE_END = META.duration;
const CTA_AT = VOICE_END + 0.1;
const OUTRO = VOICE_END + 2.2;
const T_FOL = {at: OUTRO + 0.04, fill: OUTRO + 0.31, button: OUTRO + 0.71, cursorIn: OUTRO + 0.85, click: OUTRO + 1.31, handle: OUTRO + 1.77};
const END = OUTRO + 3.4;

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
  const out = prog(t, T.quick - 0.35, 0.5, Easing.inOut(Easing.cubic));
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
      <div style={{position: 'absolute', inset: 0, opacity: 1 - prog(t, T.quick - 0.15, 0.25), transform: `translateY(${out * 110}px)`}}>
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
const Stroke = ({t, at, d, color = GOLD, w = 10, dur = 0.35}) => {
  const p = prog(t, at, dur, Easing.out(Easing.cubic));
  if (p <= 0) return null;
  return <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p}/>;
};
const ellipseD = (cx, cy, rx, ry) => `M ${cx + rx * 0.2} ${cy - ry} C ${cx + rx * 1.15} ${cy - ry} ${cx + rx * 1.05} ${cy + ry} ${cx} ${cy + ry} C ${cx - rx * 1.1} ${cy + ry} ${cx - rx * 1.1} ${cy - ry * 0.95} ${cx + rx * 0.05} ${cy - ry * 1.08} L ${cx + rx * 0.45} ${cy - ry * 0.9}`;

// ---------- "Yes. The national airline of Uganda. The Crane." ----------
const CraneIntro = ({t}) => {
  if (t < T.yes - 0.1 || t >= T.quick - 0.1) return null;
  const s = spr(t, T.crane0 - 0.1, BOUNCY);
  const wob = t >= T.crane0 ? Math.sin((t - T.crane0) * 9) * 6 * Math.exp(-(t - T.crane0) * 2.5) : 0;
  return (
    <>
      <Tag t={t} at={T.national - 0.1} x={40} y={1520} rot={-4} bg={GOLD} until={T.quick - 0.1}>The national airline of Uganda</Tag>
      {t >= T.crane0 - 0.1 && <div style={{position: 'absolute', left: 700, top: 1220, width: 280, height: 280, borderRadius: 140, background: 'white', border: `7px solid ${INK}`, display: 'grid', placeItems: 'center',
        transform: `scale(${s}) rotate(${(1 - s) * -40 + wob}deg)`, boxShadow: '0 30px 60px rgba(19,23,24,.3)', zIndex: 12}}><Tail h={170}/></div>}
      {t >= T.crane0 + 0.15 && <div style={{position: 'absolute', left: 690, top: 1500, transform: `rotate(-4deg) scale(${spr(t, T.crane0 + 0.15, BOUNCY)})`, padding: '8px 18px', borderRadius: 12, background: INK, color: 'white', font: `800 28px ${SANS}`, zIndex: 12}}>The Crane</div>}
    </>
  );
};
// ---------- quick history lesson: shut 2001, back 2019, eighteen years away ----------
const Timeline = ({t}) => {
  const at0 = T.quick - 0.15;
  const out = prog(t, SH.bridge - 0.1, 0.35, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const inS = spr(t, at0, SOFT);
  const fill = prog(t, T.then - 0.1, T.eighteen + 0.5 - T.then, Easing.inOut(Easing.cubic));
  const A = 200, B = 790, Y = 470;
  const node = (x, year, lab, at, good) => {
    const s = spr(t, at, BOUNCY);
    return t >= at && (
      <div style={{position: 'absolute', left: x, top: Y, transform: `translate(-50%, -50%) scale(${s})`, textAlign: 'center'}}>
        <div style={{width: 210, height: 210, borderRadius: 105, background: good ? GOLD : '#EEF0F4', border: `7px solid ${INK}`, display: 'grid', placeItems: 'center', font: `900 64px ${SANS}`, color: INK, letterSpacing: -2}}>{year}</div>
        <div style={{marginTop: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, font: `900 36px ${SANS}`, color: INK, whiteSpace: 'nowrap'}}>
          {good ? <Check size={40}/> : <Cross size={40}/>}{lab}</div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', left: 60, top: 540, width: 960, height: 820, opacity: 1 - out, transform: `translateY(${(1 - inS) * 400 - out * 120}px) scale(${lerp(0.9, 1, inS)})`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 44, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.18)'}}/>
      <div style={{position: 'absolute', left: 40, top: 34, font: `800 24px ${MONO}`, color: '#7A8292', letterSpacing: 3}}>QUICK HISTORY LESSON</div>
      <div style={{position: 'absolute', left: 40, top: 78}}><Logo w={420}/></div>
      <div style={{position: 'absolute', left: A, top: Y - 12, width: B - A, height: 24, borderRadius: 12, background: '#EEF0F4', border: `3px solid ${INK}`, overflow: 'hidden'}}>
        <div style={{width: `${fill * 100}%`, height: '100%', backgroundImage: `repeating-linear-gradient(45deg, ${INK} 0 14px, ${GOLD} 14px 28px)`}}/>
      </div>
      {t >= T.eighteen - 0.05 && <div style={{position: 'absolute', left: (A + B) / 2, top: Y - 120, transform: `translate(-50%, -50%) rotate(-3deg) scale(${spr(t, T.eighteen - 0.05, BOUNCY)})`,
        padding: '12px 26px', borderRadius: 999, background: RED, color: 'white', font: `900 40px ${SANS}`, whiteSpace: 'nowrap', boxShadow: '0 14px 30px rgba(19,23,24,.25)'}}>18 years away</div>}
      {node(A, '2001', 'Shut down', T.shut - 0.05, false)}
      {node(B, '2019', 'Back', T.came - 0.05, true)}
      <Stamp t={t} at={T.away + 0.1} x={480} y={700} text="EIGHTEEN YEARS AWAY" color={RED} rot={-5} size={54}/>
    </div>
  );
};

// ---------- bridge: a lot changed in 18 years → crowded market → you need a reason to be chosen ----------
const BT = {w: 300, h: 400, y: 560, xs: [60, 390, 720]};
const Heart = ({s = 30, fill = RED}) => <svg width={s} height={s} viewBox="0 0 24 24" style={{flex: 'none'}}><path d="M12 21s-7.5-4.6-9.5-9.3C1.2 8.5 3.3 5 6.8 5c2 0 3.5 1.1 5.2 3 1.7-1.9 3.2-3 5.2-3 3.5 0 5.6 3.5 4.3 6.7C19.5 16.4 12 21 12 21z" fill={fill}/></svg>;
const ChangeTile = ({t, at, i, label, children}) => {
  if (t < at) return null;
  const s = spr(t, at, BOUNCY);
  return (
    <div style={{position: 'absolute', left: BT.xs[i], top: BT.y, width: BT.w, height: BT.h, transform: `translateY(${(1 - s) * 260}px) rotate(${(i - 1) * 2.5 + (1 - s) * 8}deg) scale(${lerp(0.7, 1, s)})`, opacity: clamp(s * 2)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 30, background: 'white', border: `5px solid ${INK}`, boxShadow: '0 24px 50px rgba(19,23,24,.18)', overflow: 'hidden'}}>
        {children}
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 22, textAlign: 'center', font: `900 40px ${SANS}`, color: INK, letterSpacing: -1}}>{label}</div>
      </div>
    </div>
  );
};
const BOARD = [
  {name: 'Emirates', via: 'DXB', logo: 'logos/emirates.svg', col: '#D71921'},
  {name: 'Qatar Airways', via: 'DOH', logo: 'logos/qatarairways.svg', col: '#8C1D4F'},
  {name: 'KLM', via: 'AMS', logo: 'logos/klm.svg', col: '#00A1DE'},
  {name: 'Turkish Airlines', via: 'IST'}, {name: 'Ethiopian', via: 'ADD'}, {name: 'Kenya Airways', via: 'NBO'}, {name: 'Brussels Airlines', via: 'BRU'},
];
const BRD = {x: 60, y: 1010, w: 960, row: 62};
const Bridge = ({t}) => {
  const at0 = SH.bridge;
  const out = prog(t, SH.promise - 0.05, 0.3, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const gridOut = prog(t, T.needR - 0.25, 0.35, Easing.in(Easing.cubic));
  const boardAt = T.aviation - 0.15;
  const uaAt = T.walk - 0.15;
  const likes = Math.round(lerp(12, 48210, prog(t, T.social, 1.6, Easing.in(Easing.quad))));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `translateY(${-out * 140}px)`}}>
      <Pill t={t} at={T.lot - 0.1} y={470} size={46} until={T.needR - 0.2}>18 years of <span style={{font: `italic 400 58px ${SERIF}`, background: GOLD, padding: '0 10px', borderRadius: 8}}>change</span></Pill>
      {t >= T.lot - 0.1 && t < T.iphones && (() => {
        const s = spr(t, T.lot - 0.1, BOUNCY), o = prog(t, T.iphones - 0.25, 0.25);
        const yr = Math.round(lerp(2001, 2019, prog(t, T.lot + 0.1, T.iphones - 0.45 - T.lot, Easing.inOut(Easing.cubic))));
        return <div style={{position: 'absolute', left: 190, top: 600, width: 700, height: 420, borderRadius: 44, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.18)',
          transform: `scale(${lerp(0.7, 1, s) * (1 - o * 0.3)})`, opacity: clamp(s * 2) * (1 - o), display: 'grid', placeItems: 'center'}}>
          <div style={{textAlign: 'center'}}><div style={{font: `800 24px ${MONO}`, color: '#7A8292', letterSpacing: 4}}>MEANWHILE…</div>
            <div style={{font: `900 230px/1 ${SANS}`, color: yr === 2019 ? RED : INK, letterSpacing: -10, fontVariantNumeric: 'tabular-nums'}}>{yr}</div></div>
        </div>;
      })()}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - gridOut, transform: `translateY(${-gridOut * 200}px) scale(${1 - gridOut * 0.1})`}}>
        <ChangeTile t={t} at={T.iphones - 0.1} i={0} label="iPhones">
          <PhoneFrame x={92} y={34} w={116}>
            <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(160deg, #1E2230, #0B0D11)', display: 'grid', placeItems: 'center'}}><Mask src="logos/apple.svg" size={58} color="white"/></div>
          </PhoneFrame>
        </ChangeTile>
        <ChangeTile t={t} at={T.social - 0.1} i={1} label="Social media">
          <div style={{position: 'absolute', left: 0, right: 0, top: 60, display: 'flex', justifyContent: 'center', gap: 26}}>
            <Mask src="logos/instagram.svg" size={92} color="#FF0069"/><Mask src="logos/facebook.svg" size={92} color="#0866FF"/></div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 196, display: 'flex', justifyContent: 'center'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '10px 20px', borderRadius: 999, background: C.soft, border: `3px solid ${C.line}`, font: `800 32px ${SANS}`, color: INK,
              transform: `scale(${1 + 0.08 * Math.sin(t * 14) * (1 - prog(t, T.social + 1.6, 0.3))})`}}><Heart s={34}/>{likes.toLocaleString('en-GB')}</div></div>
        </ChangeTile>
        <ChangeTile t={t} at={T.aiW - 0.1} i={2} label="AI">
          <div style={{position: 'absolute', left: 0, right: 0, top: 44, display: 'flex', justifyContent: 'center'}}><Mask src="logos/openai.svg" size={84} color={INK}/></div>
          <div style={{position: 'absolute', left: 22, right: 22, top: 158, padding: '14px 16px', borderRadius: 20, background: C.soft, border: `3px solid ${C.line}`, font: `700 24px/1.2 ${SANS}`, color: INK, minHeight: 92}}>
            {typed(t, T.aiW, T.aiW + 1.1, 'Cheapest flight to Entebbe?')}<span style={{opacity: Math.floor(t * 4) % 2 ? 0 : 1, color: RED}}>|</span></div>
        </ChangeTile>
        {t >= boardAt && (() => {
          const s = spr(t, boardAt, SOFT);
          const rows = [...BOARD, ...(t >= uaAt ? [{ua: true}] : [])];
          return (
            <div style={{position: 'absolute', left: BRD.x, top: BRD.y, width: BRD.w, transform: `translateY(${(1 - s) * 500}px)`, opacity: clamp(s * 2)}}>
              <div style={{borderRadius: 30, background: INK, border: `5px solid ${INK}`, boxShadow: '0 30px 70px rgba(19,23,24,.35)', padding: '20px 26px 18px', overflow: 'hidden'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 16, paddingBottom: 12, borderBottom: '2px solid rgba(255,255,255,.15)'}}>
                  <Plane size={34} color={GOLD} rot={45}/><div style={{font: `800 26px ${MONO}`, color: GOLD, letterSpacing: 4}}>DEPARTURES</div>
                  <div style={{marginLeft: 'auto', font: `800 26px ${MONO}`, color: 'white', letterSpacing: 3}}>LONDON → ENTEBBE</div>
                </div>
                {rows.map((r, k) => {
                  const ra = r.ua ? uaAt : boardAt + 0.15 + k * 0.09;
                  if (t < ra) return null;
                  const f = prog(t, ra, 0.22, Easing.out(Easing.cubic));
                  const blink = Math.floor((t + k * 0.37) * 2.2) % 2 === 0;
                  return (
                    <div key={k} style={{display: 'flex', alignItems: 'center', gap: 16, height: BRD.row, borderBottom: '1px solid rgba(255,255,255,.08)', transform: r.ua ? `translateX(${(1 - f) * 1000}px)` : `rotateX(${(1 - f) * 90}deg)`,
                      background: r.ua ? hexA(GOLD, 0.16) : 'none', margin: r.ua ? '6px -12px 0' : 0, padding: r.ua ? '0 12px' : 0, borderRadius: r.ua ? 14 : 0}}>
                      <div style={{width: 46, display: 'grid', placeItems: 'center'}}>{r.ua ? <Tail h={34}/> : r.logo ? <Mask src={r.logo} size={34} w={46} color="white"/> : <Plane size={28} color="rgba(255,255,255,.4)" rot={90}/>}</div>
                      <div style={{font: `800 30px ${SANS}`, color: r.ua ? GOLD : 'white', flex: 1}}>{r.ua ? 'Uganda Airlines' : r.name}</div>
                      <div style={{font: `700 22px ${MONO}`, color: 'rgba(255,255,255,.65)', width: 150}}>{r.ua ? 'NONSTOP' : `via ${r.via}`}</div>
                      <div style={{font: `800 22px ${MONO}`, width: 150, textAlign: 'right', color: r.ua ? GOLD : MINT, opacity: r.ua || blink ? 1 : 0.55}}>{r.ua ? 'IS BACK' : 'BOARDING'}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()}
        <Tag t={t} at={T.crazy - 0.05} x={600} y={940} rot={4} bg={RED} color="white" border={false} size={40} until={T.needR - 0.2}>Crazy competitive.</Tag>
        <Stamp t={t} at={T.ground - 0.05} x={540} y={1330} text="IT'S NOT 2001 ANYMORE." color={RED} rot={-5} size={58}/>
      </div>
      {/* the customer's question and the only good answer */}
      {t >= T.needR - 0.15 && (() => {
        const q1 = spr(t, T.needR - 0.15, SOFT), a1 = spr(t, T.strong - 0.15, SOFT);
        const hl = prog(t, T.vp + 0.45, 0.3);
        return (
          <>
            <div style={{position: 'absolute', right: 70, top: 640, maxWidth: 760, transform: `translateY(${(1 - q1) * 300}px) scale(${lerp(0.8, 1, q1)})`, transformOrigin: 'right bottom', opacity: clamp(q1 * 2)}}>
              <div style={{font: `800 22px ${MONO}`, color: '#7A8292', letterSpacing: 3, textAlign: 'right', marginBottom: 10}}>EVERY CUSTOMER</div>
              <div style={{padding: '26px 34px', borderRadius: '36px 36px 8px 36px', background: '#EEF0F4', border: `4px solid ${C.edge}`, font: `900 62px/1.08 ${SANS}`, color: INK, letterSpacing: -2}}>
                {typed(t, T.needR - 0.1, T.choose + 0.35, 'Why should I choose you?')}</div>
            </div>
            {t >= T.strong - 0.15 && <div style={{position: 'absolute', left: 70, top: 1000, maxWidth: 860, transform: `translateY(${(1 - a1) * 300}px) scale(${lerp(0.8, 1, a1)})`, transformOrigin: 'left bottom', opacity: clamp(a1 * 2)}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10}}><div style={{width: 56, height: 56, borderRadius: 28, background: 'white', border: `3px solid ${INK}`, display: 'grid', placeItems: 'center'}}><Tail h={32}/></div>
                <div style={{font: `800 22px ${MONO}`, color: '#7A8292', letterSpacing: 3}}>UGANDA AIRLINES NEEDS</div></div>
              <div style={{padding: '26px 34px', borderRadius: '36px 36px 36px 8px', background: 'white', border: `5px solid ${INK}`, boxShadow: '0 24px 50px rgba(19,23,24,.18)', font: `900 66px/1.08 ${SANS}`, color: INK, letterSpacing: -2}}>
                {typed(t, T.strong - 0.1, T.strong + 0.2, 'A strong ')}
                {t >= T.vp - 0.05 && <span style={{position: 'relative', whiteSpace: 'nowrap'}}><span style={{position: 'absolute', left: -8, right: -8, top: 10, bottom: -2, borderRadius: 10, background: GOLD, transform: `scaleX(${hl})`, transformOrigin: 'left'}}/>
                  <span style={{position: 'relative', font: `italic 400 74px ${SERIF}`}}>{typed(t, T.vp - 0.05, T.vp + 0.55, 'value proposition.')}</span></span>}
              </div>
            </div>}
          </>
        );
      })()}
    </div>
  );
};
// ---------- SHOT B: "not just selling tickets, they're selling an idea" → each rival's idea, inside its real cabin ----------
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
// the active rival's cabin, under the row: what the promise looks like on board
const CABINS = [
  {at: 'emirates', img: CAB('emirates-suite.jpg'), pos: '50% 50%', lab: 'Luxury.', labAt: 'luxury', place: 'EMIRATES · FIRST CLASS SUITE'},
  {at: 'shower', img: CAB('emirates-shower.jpg'), pos: '60% 50%', lab: 'A shower. On a plane.', labAt: 'shower', place: 'EMIRATES · A380 SHOWER SPA'},
  {at: 'qatar', img: CAB('qatar-qsuite.jpg'), pos: '50% 50%', lab: 'The whole world.', labAt: 'world', place: 'QATAR AIRWAYS · QSUITE'},
  {at: 'klm', img: CAB('klm-business.jpg'), pos: '50% 45%', lab: 'More than A to B.', labAt: 'more', place: 'KLM · WORLD BUSINESS CLASS'},
];
const CabinCard = ({t}) => {
  const at0 = T.emirates - 0.1;
  const out = prog(t, T.and1 - 0.35, 0.3, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const inS = spr(t, at0, SOFT);
  const k = CABINS.reduce((acc, c0, i) => (t >= T[c0.at] - 0.1 ? i : acc), 0);
  const cur = CABINS[k], prev = CABINS[k - 1];
  const sw = k > 0 ? prog(t, T[cur.at] - 0.1, 0.22) : 1;
  const plane = t >= T.onPlane2 - 0.08 && k === 1;
  return (
    <div style={{position: 'absolute', left: 90, top: 1200, width: 900, height: 440, transform: `translateY(${(1 - inS) * 500 + out * 300}px)`, opacity: clamp(inS * 2) * (1 - out)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 34, overflow: 'hidden', border: `5px solid ${INK}`, boxShadow: '0 30px 60px rgba(19,23,24,.25)', background: INK}}>
        {prev && sw < 1 && <Img src={staticFile(prev.img)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: prev.pos}}/>}
        <Img src={staticFile(cur.img)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: cur.pos, opacity: sw, filter: sw < 1 ? `blur(${(1 - sw) * 10}px)` : undefined,
          transform: `scale(${1.1 - 0.06 * prog(t, T[cur.at] - 0.1, 3)})`}}/>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,.7))'}}/>
        <div style={{position: 'absolute', left: 22, top: 18, padding: '6px 14px', borderRadius: 999, background: 'rgba(19,23,24,.6)', font: `700 18px ${MONO}`, color: 'white', letterSpacing: 2}}>{cur.place}</div>
        {t >= T[cur.labAt] - 0.1 && <div style={{position: 'absolute', left: 26, bottom: 24, ...enter(t, T[cur.labAt] - 0.1, 0.25, 16)}}>
          <div style={{font: `800 20px ${MONO}`, color: 'rgba(255,255,255,.8)', letterSpacing: 3}}>TRANSLATION</div>
          <div style={{font: `900 56px/1 ${SANS}`, color: 'white', letterSpacing: -2}}>{cur.lab}</div></div>}
      </div>
      {plane && <div style={{position: 'absolute', left: 430, top: 60, transform: `rotate(-8deg) scale(${lerp(2.2, 1, spr(t, T.onPlane2 - 0.08, BOUNCY))})`, padding: '14px 28px', borderRadius: 18,
        background: GOLD, border: `6px solid ${INK}`, font: `900 62px ${SANS}`, color: INK, boxShadow: '0 20px 40px rgba(0,0,0,.35)', whiteSpace: 'nowrap'}}>ON A PLANE!</div>}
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
        <div style={{...face, background: 'white', display: 'grid', placeItems: 'center'}}>
          <div style={{position: 'absolute', left: 32, top: 28, font: `800 22px ${MONO}`, color: '#7A8292', letterSpacing: 3}}>THEIR LINE</div>
          <Logo w={640} style={{marginTop: 30}}/>
          {t >= T.flyCrane && <div style={{position: 'absolute', left: 72, top: 342, height: 8, borderRadius: 4, background: GOLD, width: prog(t, T.flyCrane, T.pearl + 0.5 - T.flyCrane, Easing.linear) * 560, mixBlendMode: 'multiply'}}/>}
        </div>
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
  const at0 = SH.promise;
  const out = prog(t, SH.ads - 0.3, 0.4, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const cardsAt = T.hasOne - 0.1;
  const toStrip = spr(t, T.ua1 - 0.15, SOFT);
  const said = [T.emirates, T.qatar, T.klm];
  const lines = [T.flyBetter, T.going, T.travelWell];
  const cur = said.reduce((k, s, i) => (t >= s - 0.1 ? i : k), -1);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `translateY(${-out * 140}px)`}}>
      <Pill t={t} at={T.hasOne - 0.1} y={470} size={46} until={T.ua1 - 0.1}>Every big airline has <span style={{font: `italic 400 58px ${SERIF}`, background: GOLD, padding: '0 10px', borderRadius: 8}}>one</span></Pill>
      {t >= cardsAt && RIVALS.map((r, i) => {
        const inS = spr(t, cardsAt + i * 0.09, BOUNCY);
        const active = i === cur && t < T.ua1 - 0.15;
        const ox = RC.xs[i] + RC.w / 2, oy = RC.y + RC.h / 2;
        const nx = 330 + i * 210, ny = 660;
        const cx = lerp(ox, nx, toStrip), cy = lerp(oy, ny, toStrip);
        const sc = lerp(active ? 1.07 : 1, 0.6, toStrip) * lerp(0.7, 1, inS);
        return (
          <div key={i} style={{position: 'absolute', left: cx - RC.w / 2, top: cy - RC.h / 2, width: RC.w, height: RC.h, transform: `translateY(${(1 - inS) * 300 - (active ? 20 : 0)}px) scale(${sc}) rotate(${(i - 1) * 3 * (1 - toStrip)}deg)`,
            opacity: clamp(inS * 2)}}>
            <RivalCard r={r} t={t} at={cardsAt} said={lines[i]} active={active} dim={cur >= 0 && !active && toStrip < 0.5 && t < T.ua1 - 0.15}/>
          </div>
        );
      })}
      <CabinCard t={t}/>
      <UACard t={t}/>
      <Tag t={t} at={T.beautiful - 0.05} x={640} y={830} rot={5} bg={GOLD} until={T.postcard - 0.1}>Beautiful.</Tag>
      <Tag t={t} at={T.poetic - 0.1} x={70} y={1470} rot={-4} bg="white" size={36} until={T.postcard - 0.1}>Almost poetic.</Tag>
      <Tag t={t} at={T.iKnow - 0.05} x={690} y={1480} rot={4} bg={INK} color="white" border={false} size={36} until={T.postcard - 0.1}>I know.</Tag>
      <Stamp t={t} at={Math.max(T.book1 - 0.1, T.postcard + 0.45)} x={540} y={1160} text="NOT A REASON TO BOOK." color={RED} rot={-7} size={58}/>
    </div>
  );
};

// ---------- SHOT C: "isn't going to outspend Emirates. Or out-luxury Qatar." — the honest scoreboard ----------
const SCORE = [['Ad budget', 'outspend', 'logos/emirates.svg', '#D71921', 'Emirates'], ['Luxury', 'luxQ', 'logos/qatarairways.svg', '#5C0632', 'Qatar']];
const Scoreboard = ({t}) => {
  const at0 = SH.score;
  const out = prog(t, SH.punch - 0.3, 0.3, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const inS = spr(t, at0, SOFT);
  const calm = t >= T.needTo - 0.1;
  const ex = T.because - 0.1;
  const exA = prog(t, T.dontHave - 0.1, 0.6, Easing.out(Easing.cubic));
  return (
    <div style={{position: 'absolute', left: 70, top: 470, width: 940, transform: `translateY(${(1 - inS) * 400}px) rotateX(${(1 - inS) * 14}deg)`, opacity: clamp(inS * 2) * (1 - out)}}>
      <div style={{borderRadius: 44, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.18)', padding: '28px 38px 30px'}}>
        <div style={{font: `800 22px ${MONO}`, color: '#7A8292', letterSpacing: 3}}>THE HONEST SCOREBOARD</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 20, paddingBottom: 18, borderBottom: `3px solid ${C.line}`}}>
          <div style={{font: `900 34px ${SANS}`, color: INK}}>The big airlines</div>
          <div style={{marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 14}}><Tail h={56}/><div style={{font: `900 34px ${SANS}`, color: INK}}>Uganda Airlines</div></div>
        </div>
        {SCORE.map(([lab, key, logo, col], i) => {
          const at = T[key] - 0.3;
          const a = prog(t, at, 0.5, Easing.out(Easing.cubic)), b = prog(t, at + 0.15, 0.4, Easing.out(Easing.cubic));
          return (
            <div key={i} style={{marginTop: 24, opacity: t >= at - 0.05 ? (calm ? 0.4 : 1) : 0.25}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                <Mask src={logo} size={50} w={66} color={col}/>
                <div style={{font: `900 44px ${SANS}`, color: INK, letterSpacing: -1}}>{lab}</div>
                {t >= at + 0.45 && <div style={{marginLeft: 'auto', transform: `scale(${spr(t, at + 0.45, BOUNCY)})`}}><Cross size={48}/></div>}
              </div>
              <div style={{marginTop: 10, height: 36, borderRadius: 18, background: '#EEF0F4', overflow: 'hidden'}}><div style={{width: `${a * 100}%`, height: '100%', background: col, borderRadius: 18}}/></div>
              <div style={{marginTop: 8, display: 'flex', alignItems: 'center', gap: 12}}>
                <div style={{width: `${b * 6}%`, minWidth: b > 0 ? 32 : 0, height: 36, borderRadius: 18, background: INK}}/>
                {b > 0.9 && <div style={{font: `700 24px ${MONO}`, color: '#7A8292'}}>…</div>}
              </div>
            </div>
          );
        })}
        {/* the row that flips it: something they don't have */}
        <div style={{marginTop: 26, padding: t >= ex ? '18px 20px 20px' : 0, borderRadius: 26, background: t >= ex ? '#FFF8DA' : 'none', border: t >= ex ? `4px solid ${INK}` : 'none',
          transform: t >= ex ? `scale(${spr(t, ex, BOUNCY)})` : 'scale(0)', height: t >= ex ? 'auto' : 0}}>
          {t >= ex && <>
            <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <div style={{font: `900 44px ${SANS}`, color: INK, letterSpacing: -1}}>{typed(t, ex, T.dontHave + 0.3, 'Something they don’t have')}</div>
              {exA > 0.8 && <div style={{marginLeft: 'auto', transform: `scale(${spr(t, T.dontHave + 0.4, BOUNCY)})`}}><Check size={52}/></div>}
            </div>
            <div style={{marginTop: 12, display: 'flex', alignItems: 'center', gap: 12}}>
              <div style={{font: `700 20px ${MONO}`, color: '#7A8292', width: 150}}>THE BIG ONES</div>
              <div style={{flex: 1, height: 36, borderRadius: 18, border: `3px dashed ${C.edge}`, boxSizing: 'border-box'}}/>
              <div style={{font: `900 28px ${SANS}`, color: RED, width: 40, textAlign: 'right'}}>0</div>
            </div>
            <div style={{marginTop: 10, display: 'flex', alignItems: 'center', gap: 12}}>
              <div style={{font: `700 20px ${MONO}`, color: INK, width: 150}}>UGANDA AIR.</div>
              <div style={{flex: 1, height: 36, borderRadius: 18, background: '#EEF0F4', overflow: 'hidden'}}><div style={{width: `${exA * 100}%`, height: '100%', borderRadius: 18,
                backgroundImage: `repeating-linear-gradient(45deg, ${GOLD} 0 16px, #F2C200 16px 32px)`}}/></div>
              <div style={{width: 40, display: 'grid', placeItems: 'center'}}><Tail h={30}/></div>
            </div>
          </>}
        </div>
        <div style={{marginTop: 18, textAlign: 'right', font: `600 22px ${MONO}`, color: '#9AA1AD', ...enter(t, T.luxQ + 0.5, 0.3, 10)}}>(roughly to scale)</div>
      </div>
      {t >= T.heresThing - 0.1 && t < T.because - 0.1 && !calm && <div style={{position: 'absolute', left: 0, right: 0, top: -64, textAlign: 'center', ...enter(t, T.heresThing - 0.1, 0.3, 14)}}>
        <span style={{font: `800 34px ${MONO}`, color: INK, letterSpacing: 4, background: 'white', padding: '6px 14px', borderRadius: 10}}>BUT HERE'S THE THING…</span></div>}
      <Stamp t={t} at={T.needTo - 0.1} x={470} y={430} text="IT DOESN'T NEED TO." color={MINT} rot={-5} size={64} until={T.because - 0.15}/>
    </div>
  );
};

// ---------- their recent campaigns: too functional, too corporate, too safe… where's Uganda? ----------
const RA = [
  {f: 'london.webp', kind: 'route'}, {f: 'mumbai.webp', kind: 'route'}, {f: 'lagos.webp', kind: 'route'},
  {f: 'accra.webp', kind: 'route'}, {f: 'student-fares.webp', kind: 'fare', blur: [270, 88, 172, 24]}, {f: 'group-fares.webp', kind: 'fare', blur: [28, 112, 152, 24]},
];
const RA_W = 470, RA_H = 157;
const raPos = (i) => [50 + (i % 2) * 510, 560 + Math.floor(i / 2) * 200];
const RecentAds = ({t}) => {
  const at0 = SH.ads;
  const out = prog(t, SH.score - 0.35, 0.35, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const dimP = prog(t, T.wheres - 0.15, 0.3);
  const slotS = spr(t, T.ugQ - 0.15, BOUNCY);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `translateY(${-out * 120}px)`}}>
      <Pill t={t} at={at0 + 0.05} y={480} size={34} until={SH.score}>Their recent campaigns <span style={{font: `700 20px ${MONO}`, color: '#7A8292'}}>ugandairlines.com</span></Pill>
      {RA.map((a, i) => {
        const at = T.campaigns0 - 0.25 + i * 0.09;
        if (t < at) return null;
        const s = spr(t, at, {damping: 14, stiffness: 190, mass: 0.7});
        const [x, y] = raPos(i);
        const hi = (a.kind === 'route' && t >= T.routes - 0.1 && t < T.fares0 - 0.1) || (a.kind === 'fare' && t >= T.fares0 - 0.1 && t < T.bookNow - 0.1);
        return (
          <div key={a.f} style={{position: 'absolute', left: x, top: y, width: RA_W, height: RA_H, transform: `translateY(${(1 - s) * 700}px) rotate(${(1 - s) * (i % 2 ? 6 : -6)}deg) scale(${hi ? 1.04 : 1})`,
            opacity: clamp(s * 2) * lerp(1, 0.35, dimP), zIndex: hi ? 5 : 1}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 16, overflow: 'hidden', border: `4px solid ${INK}`, boxShadow: '0 16px 34px rgba(19,23,24,.22)', background: INK}}>
              <Img src={staticFile(AD(a.f))} style={{width: '100%', height: '100%', objectFit: 'cover'}}/>
              {a.blur && <div style={{position: 'absolute', left: a.blur[0], top: a.blur[1], width: a.blur[2], height: a.blur[3], borderRadius: 6, background: 'rgba(235,235,235,.96)', boxShadow: '0 0 8px 6px rgba(235,235,235,.9)'}}/>}
            </div>
            {hi && <div style={{position: 'absolute', inset: -10, borderRadius: 22, border: `7px solid ${GOLD}`}}/>}
          </div>
        );
      })}
      <Stamp t={t} at={T.functional - 0.05} x={290} y={1240} text="TOO FUNCTIONAL." color={INK} rot={-6} size={44} until={T.routes - 0.15}/>
      <Stamp t={t} at={T.corporate - 0.05} x={760} y={1300} text="TOO CORPORATE." color={INK} rot={4} size={44} until={T.routes - 0.15}/>
      <Stamp t={t} at={T.safe - 0.05} x={420} y={1400} text="TOO SAFE." color={RED} rot={-3} size={56} until={T.routes - 0.15}/>
      <Tag t={t} at={T.routes - 0.1} x={60} y={1190} rot={-3} bg={GOLD} size={36} until={T.fares0 - 0.1}>New routes</Tag>
      <Tag t={t} at={T.fares0 - 0.1} x={520} y={1190} rot={3} bg={GOLD} size={36} until={T.bookNow - 0.1}>Special fares</Tag>
      {t >= T.bookNow - 0.1 && t < T.wheres + 0.1 && <div style={{position: 'absolute', left: 0, right: 0, top: 1190, display: 'flex', justifyContent: 'center', transform: `scale(${spr(t, T.bookNow - 0.1, BOUNCY)})`}}>
        <div style={{padding: '22px 60px', borderRadius: 999, background: RED, color: 'white', font: `900 52px ${SANS}`, boxShadow: '0 20px 40px rgba(233,29,38,.35)', border: `5px solid ${INK}`}}>Book now →</div></div>}
      {t >= T.ugQ - 0.15 && <div style={{position: 'absolute', left: 190, top: 1170, width: 700, height: 220, transform: `scale(${slotS}) rotate(${(1 - slotS) * 6}deg)`, borderRadius: 26, border: `7px dashed ${RED}`, background: '#FFF8DA',
        display: 'grid', placeItems: 'center', zIndex: 9, boxSizing: 'border-box'}}>
        <div style={{textAlign: 'center'}}><div style={{display: 'flex', alignItems: 'center', gap: 16, justifyContent: 'center', font: `900 66px ${SANS}`, color: INK}}><Tail h={64}/>Uganda?</div>
          <div style={{font: `700 24px ${MONO}`, color: RED, marginTop: 8, letterSpacing: 3}}>NOT PICTURED</div></div>
      </div>}
      {t >= T.bookNow - 0.4 && t < SH.score && <HeadCursor t={t} size={110} path={[[980, 1780, T.bookNow - 0.4], [560, 1230, T.bookNow + 0.15], [560, 1230, T.wheres - 0.4], [280, 640, T.wheres + 0.05], [800, 840, T.wheres + 0.45], [540, 1290, T.ugQ - 0.05], [1200, 1800, SH.score - 0.35]]}
        clicks={[T.bookNow + 0.1, T.ugQ - 0.05]}/>}
    </div>
  );
};

// ---------- yellow chapter: stop selling the flight → the reason → "Uganda." → what gets people excited ----------
const PRODUCT = [
  {k: 'gorillas', label: 'The mountain gorillas', img: IMG.g5, pos: '40% 40%'},
  {k: 'nile', label: 'The Nile', img: IMG.fallsHi, pos: '50% 50%'},
  {k: 'kampala', label: 'Kampala', img: IMG.luwum, pos: '55% 50%'},
  {k: 'food', label: 'The food', img: IMG.rolex, pos: '50% 45%'},
  {k: 'music', label: 'The music', img: IMG.drummers, pos: '50% 45%'},
  {k: 'people', label: 'The people', img: IMG.cassava, pos: '50% 50%'},
];
const SLOTS = [[60, 640, -4], [550, 620, 3], [60, 960, 3], [550, 940, -3], [60, 1280, -2], [550, 1260, 2]];
const S_PUNCH = () => {
  const t = useT();
  const [sx, sy] = shake(t, [T.ug - 0.05, T.reason - 0.04], 14);
  const slam = spr(t, T.reason - 0.04, {damping: 8, stiffness: 260, mass: 0.6});
  const word = spr(t, T.ug - 0.05, {damping: 8, stiffness: 240, mass: 0.6});
  const up = spr(t, T.gorillas - 0.25, SOFT);
  const cmp = spr(t, T.stop - 0.25, SOFT);
  const sk = prog(t, T.flight + 0.05, 0.3, Easing.out(Easing.cubic));
  const glow = t >= T.reason + 0.25 ? 0.5 + 0.5 * Math.sin((t - T.reason) * 6) : 0;
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      {cmp < 0.98 && <div style={{position: 'absolute', left: 0, right: 0, top: lerp(780, 430, up), textAlign: 'center', opacity: 1 - cmp, transform: `translateY(${-cmp * 120}px)`}}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 26, transform: `scale(${lerp(2.2, 1, word) * lerp(1, 0.55, up)}) rotate(${(1 - word) * -8}deg)`, transformOrigin: 'center'}}>
          <span style={{font: `900 230px/1 ${SANS}`, color: INK, letterSpacing: -10}}>Uganda.</span>
          <Tail h={170}/>
        </div>
      </div>}
      <div style={{position: 'absolute', inset: 0, transform: `scale(${lerp(1, 0.62, cmp)})`, transformOrigin: '540px 1650px'}}>
        {PRODUCT.map((p, i) => {
          const at = T[p.k] - 0.1;
          if (t < at) return null;
          const s = spr(t, at, BOUNCY);
          const [x, y, r] = SLOTS[i];
          return (
            <div key={i} style={{position: 'absolute', left: x, top: y, width: 470, height: 300, transform: `translateY(${(1 - s) * 600}px) rotate(${r + (1 - s) * 12}deg) scale(${0.7 + 0.3 * s})`, zIndex: 2 + i}}>
              <div style={{position: 'absolute', inset: 0, borderRadius: 30, overflow: 'hidden', border: `6px solid ${INK}`, boxShadow: `0 30px 60px rgba(19,23,24,.35)${glow ? `, 0 0 0 ${8 + glow * 8}px ${hexA(GOLD, 0.9)}` : ''}`, background: '#222'}}>
                <Img src={staticFile(p.img)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: p.pos}}/>
                <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,.72))'}}/>
                <div style={{position: 'absolute', left: 22, right: 22, bottom: 18, font: `900 42px/1 ${SANS}`, color: 'white', letterSpacing: -1.5}}>{p.label}</div>
              </div>
            </div>
          );
        })}
      </div>
      {t >= T.stop - 0.2 && <div style={{position: 'absolute', left: 50, right: 50, top: 470, textAlign: 'center'}}>
        <div style={{position: 'relative', display: 'inline-block', font: `800 86px/1.1 ${SANS}`, color: sk > 0 ? hexA(INK, 0.55) : INK, letterSpacing: -2, ...enter(t, T.stop - 0.2, 0.3, 30)}}>
          Selling the flight.
          <div style={{position: 'absolute', left: -10, top: '52%', height: 12, borderRadius: 6, background: RED, width: `${sk * 104}%`}}/>
        </div>
      </div>}
      {t >= T.reason - 0.04 && <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', zIndex: 20}}>
        <span style={{display: 'inline-block', padding: '16px 44px 24px', background: INK, color: 'white', font: `900 96px/1.05 ${SANS}`, letterSpacing: -3, borderRadius: 22,
          transform: `rotate(${-3 + (1 - slam) * 10}deg) scale(${lerp(2.4, 1, slam)})`, boxShadow: '0 40px 80px rgba(0,0,0,.35)'}}>The reason<br/><span style={{font: `italic 400 110px ${SERIF}`, color: GOLD}}>to go.</span></span></div>}
    </AbsoluteFill>
  );
};

// ---------- two audiences on the London route ----------
const AUD = [
  {n: 1, title: 'Tourists', sub: 'Never been to Uganda', img: IMG.g5, pos: '40% 40%', chip: GOLD},
  {n: 2, title: 'Ugandans abroad', sub: 'Know it better than you', img: IMG.sunset, pos: '50% 50%', chip: 'white'},
];
const TwoPeople = ({t}) => {
  const at0 = SH.aud + 0.05;
  const out = prog(t, T.first - 0.15, 0.35, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <Pill t={t} at={T.two - 0.05} y={470} size={42} until={T.first}>2 audiences · the London route</Pill>
      {AUD.map((a, i) => {
        const inS = spr(t, T.two - 0.05 + i * 0.12, BOUNCY);
        return (
          <div key={i} style={{position: 'absolute', left: 50 + i * 500, top: 590, width: 480, height: 900, transform: `translateY(${(1 - inS) * 400 + out * (i ? 300 : -200)}px) scale(${lerp(0.8, 1, inS)}) rotate(${(i ? 3 : -3)}deg)`,
            opacity: clamp(inS * 2) * (1 - out)}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 40, overflow: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 40px 80px rgba(19,23,24,.25)'}}>
              <Img src={staticFile(a.img)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: a.pos}}/>
              <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,.1), rgba(0,0,0,0) 35%, rgba(0,0,0,.75))'}}/>
              <div style={{position: 'absolute', left: 26, top: 26, padding: '10px 20px', borderRadius: 999, background: a.chip, border: `4px solid ${INK}`, font: `900 26px ${SANS}`, color: INK}}>AUDIENCE {a.n}</div>
              <div style={{position: 'absolute', left: 30, right: 30, bottom: 40}}>
                <div style={{font: `900 62px/1 ${SANS}`, color: 'white', letterSpacing: -2}}>{a.title}</div>
                <div style={{marginTop: 12, font: `700 26px ${MONO}`, color: 'rgba(255,255,255,.85)'}}>{a.sub}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
// ad editor (v4): one card, the brief can be typed, struck out and replaced
const EditorCard = ({t, at, n, audience, chipGold, label = 'START WITH', children}) => {
  const inS = spr(t, at, SOFT);
  return (
    <div style={{position: 'absolute', left: 60, top: 500, width: 960, transform: `translateY(${(1 - inS) * 300}px) scale(${lerp(0.9, 1, inS)})`, opacity: clamp(inS * 2)}}>
      <div style={{borderRadius: 40, background: 'white', border: `5px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.2)', overflow: 'hidden'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '24px 32px', borderBottom: `2px solid ${C.line}`}}>
          <div style={{width: 60, height: 60, borderRadius: 16, border: `2px solid ${C.edge}`, display: 'grid', placeItems: 'center'}}><Tail h={40}/></div>
          <div style={{font: `800 34px ${SANS}`, color: INK}}>Campaign {n}</div>
          <div style={{marginLeft: 'auto', padding: '8px 16px', borderRadius: 10, background: C.soft, border: `2px solid ${C.edge}`, font: `700 20px ${MONO}`, color: '#555', letterSpacing: 2}}>BRIEF</div>
        </div>
        <div style={{padding: '24px 32px 30px'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, ...enter(t, at + 0.15, 0.3, 14)}}>
            <div style={{font: `700 22px ${MONO}`, color: '#8A8F99', letterSpacing: 2}}>AUDIENCE</div>
            <div style={{padding: '10px 20px', borderRadius: 999, background: chipGold ? GOLD : INK, color: chipGold ? INK : 'white', border: `3px solid ${INK}`, font: `800 30px ${SANS}`}}>{audience}</div>
          </div>
          <div style={{marginTop: 22, font: `700 22px ${MONO}`, color: '#8A8F99', letterSpacing: 2}}>{label}</div>
          <div style={{position: 'relative', marginTop: 12, minHeight: 120, padding: '18px 24px', borderRadius: 22, border: `3px solid ${RED}`, background: '#FFFDF3', font: `900 76px/1.06 ${SANS}`, color: INK, letterSpacing: -3}}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
const Caret = ({t, on}) => <span style={{opacity: on && Math.floor(t * 3) % 2 === 0 ? 1 : 0, color: RED}}>|</span>;
const Swapline = ({t, wrong, wrongFrom, wrongTo, strikeAt, right, rightFrom, rightTo}) => {
  const strike = prog(t, strikeAt, 0.3, Easing.out(Easing.cubic));
  const gone = t >= rightFrom - 0.05;
  const hl = prog(t, rightTo, 0.25);
  return !gone ? <span style={{position: 'relative', color: strike > 0 ? '#9AA1AD' : INK}}>{typed(t, wrongFrom, wrongTo, wrong)}
      <span style={{position: 'absolute', left: -6, top: '52%', height: 10, borderRadius: 5, background: RED, width: `${strike * 104}%`}}/></span>
    : <span style={{position: 'relative', whiteSpace: 'nowrap'}}>
        <span style={{position: 'absolute', left: -8, right: -8, top: 8, bottom: -4, borderRadius: 10, background: GOLD, transform: `scaleX(${hl})`, transformOrigin: 'left'}}/>
        <span style={{position: 'relative'}}>{typed(t, rightFrom, rightTo, right)}</span></span>;
};
const PhotoTile = ({t, at, img, pos, label, x, y, rot, crossAt, toss}) => {
  if (t < at) return null;
  const s = spr(t, at, BOUNCY);
  const tz = toss ? prog(t, toss, 0.45, Easing.in(Easing.cubic)) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 440, height: 330, transform: `translate(${tz * 900}px, ${(1 - s) * 500 - tz * 200}px) rotate(${rot + (1 - s) * 10 + tz * 40}deg)`, opacity: 1 - tz, zIndex: 4}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 26, overflow: 'hidden', border: `5px solid ${INK}`, boxShadow: '0 24px 50px rgba(19,23,24,.3)'}}>
        <Img src={staticFile(img)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}}/>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,.72))'}}/>
        <div style={{position: 'absolute', left: 20, bottom: 16, font: `900 38px/1 ${SANS}`, color: 'white', letterSpacing: -1}}>{label}</div>
      </div>
      {crossAt != null && <svg width="440" height="330" style={{position: 'absolute', left: 0, top: 0}}>
        <Stroke t={t} at={crossAt} d="M 30 30 L 410 300" color={RED} w={16} dur={0.18}/><Stroke t={t} at={crossAt + 0.12} d="M 410 30 L 30 300" color={RED} w={16} dur={0.18}/></svg>}
    </div>
  );
};
const TourEditor = ({t}) => {
  const at = SH.tour, out = SH.mt;
  if (t < at || t >= out + 0.3) return null;
  const o = prog(t, out - 0.1, 0.3, Easing.in(Easing.cubic));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - o, transform: `translateX(${-o * 300}px)`}}>
      <EditorCard t={t} at={at} n={1} audience="Tourists" chipGold>
        <Swapline t={t} wrong="An aeroplane." wrongFrom={T.aeroplane - 0.35} wrongTo={T.aeroplane + 0.1} strikeAt={T.aeroplane + 0.2} right="Uganda." rightFrom={T.ugStart - 0.05} rightTo={T.ugStart + 0.3}/>
        <Caret t={t} on={t < T.ugStart + 0.6}/>
      </EditorCard>
      <PhotoTile t={t} at={T.aeroplane - 0.1} img={IMG.crj} pos="45% 50%" label="An aeroplane" x={60} y={1000} rot={-3} crossAt={T.aeroplane + 0.2}/>
      <PhotoTile t={t} at={T.ugStart - 0.1} img={IMG.g5} pos="40% 40%" label="Uganda" x={560} y={1030} rot={3}/>
    </div>
  );
};
const DiasEditor = ({t}) => {
  const at = SH.dias, out = SH.mh;
  if (t < at || t >= out + 0.3) return null;
  const o = prog(t, out - 0.1, 0.3, Easing.in(Easing.cubic));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - o, transform: `translateX(${-o * 300}px)`}}>
      <EditorCard t={t} at={at} n={2} audience="Ugandans abroad" label="SHOW THEM">
        <Swapline t={t} wrong="Another gorilla." wrongFrom={T.please - 0.05} wrongTo={T.gorilla2 + 0.1} strikeAt={T.gorilla2 + 0.2} right="What they miss." rightFrom={T.showUs - 0.05} rightTo={T.missing + 0.3}/>
        <Caret t={t} on={t < T.missing + 0.6}/>
      </EditorCard>
      <PhotoTile t={t} at={T.gorilla2 - 0.15} img={IMG.g1} pos="50% 40%" label="Another gorilla" x={60} y={1000} rot={-3} crossAt={T.gorilla2 + 0.15} toss={T.showUs - 0.1}/>
      <Tag t={t} at={T.completely - 0.05} x={560} y={1060} rot={4} bg={INK} color="white" border={false} size={36} until={out}>Completely different story.</Tag>
    </div>
  );
};

// ---------- the test matrix: 3 creatives × 3 messages = 9 ads, the data picks the winner ----------
const MX = {
  tourist: {title: 'TOURISTS', chip: GOLD, creatives: [['Gorillas', IMG.g5, '40% 40%'], ['The Nile', IMG.fallsHi, '50% 50%'], ['Kampala at night', IMG.luwum, '55% 50%']],
    messages: ['“The best part of this flight starts when you land.”', '“The locals have been expecting you.”', '“Nonstop from London to the Pearl of Africa.”']},
  home: {title: 'UGANDANS ABROAD', chip: 'white', creatives: [['The roadside Rolex', IMG.rolex, '50% 45%'], ['Mum’s table', IMG.dinner, '50% 60%'], ['The streets', IMG.bodas, '50% 50%']],
    messages: ['“Some flights take you places. This one takes you home.”', '“Home misses you too.”', '“This December, go home.”']},
};
const CELL_W = 236, CELL_H = 295, COL0 = 214, ROW0 = 300;
const TestMatrix = ({t, kind, at0, until, creAt, msgAt, nineAt, dataAt, winAt, win, sameAt}) => {
  if (t < at0 || t >= until + 0.4) return null;
  const m = MX[kind];
  const inS = spr(t, at0, SOFT);
  const o = prog(t, until - 0.05, 0.35, Easing.in(Easing.cubic));
  const scanning = dataAt != null && t >= dataAt && t < winAt;
  const scanK = scanning ? Math.floor((t - dataAt) * 9) % 9 : -1;
  const won = winAt != null && t >= winAt;
  return (
    <div style={{position: 'absolute', left: 40, top: 440, width: 1000, height: 1270, transform: `translateY(${(1 - inS) * 700 - o * 140}px) scale(${lerp(0.92, 1, inS)})`, opacity: clamp(inS * 2) * (1 - o)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 40, background: 'white', border: `5px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.2)'}}/>
      <div style={{position: 'absolute', left: 30, top: 26, display: 'flex', alignItems: 'center', gap: 14}}>
        <div style={{font: `800 24px ${MONO}`, color: '#7A8292', letterSpacing: 3}}>TEST MATRIX ·</div>
        <div style={{padding: '6px 16px', borderRadius: 999, background: m.chip, border: `3px solid ${INK}`, font: `900 24px ${SANS}`, color: INK}}>{m.title}</div>
      </div>
      {nineAt != null && t >= nineAt - 0.1 && <div style={{position: 'absolute', right: 30, top: 18, padding: '10px 20px', borderRadius: 999, background: INK, color: 'white', font: `900 30px ${SANS}`, transform: `scale(${spr(t, nineAt - 0.1, BOUNCY)})`}}>
        3 × 3 = 9 ads</div>}
      {/* message headers */}
      {m.messages.map((msg, j) => {
        const x = COL0 + j * (CELL_W + 12);
        const on = t >= msgAt[j] - 0.1;
        return <div key={j} style={{position: 'absolute', left: x, top: 92, width: CELL_W, height: 190, padding: '12px 14px', boxSizing: 'border-box', borderRadius: 18,
          background: on ? '#FFF8DA' : C.soft, border: `3px ${on ? 'solid' : 'dashed'} ${on ? INK : C.line}`, transform: on ? `scale(${spr(t, msgAt[j] - 0.1, BOUNCY)})` : undefined}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 8}}><div style={{width: 34, height: 34, borderRadius: 17, background: on ? GOLD : '#E6E7EA', border: `3px solid ${on ? INK : C.line}`, display: 'grid', placeItems: 'center', font: `900 18px ${SANS}`, color: INK}}>{'ABC'[j]}</div>
            <div style={{font: `800 16px ${MONO}`, color: '#7A8292', letterSpacing: 2}}>MESSAGE</div></div>
          {on && <div style={{marginTop: 8, font: `800 21px/1.18 ${SANS}`, color: INK}}>{typed(t, msgAt[j] - 0.1, msgAt[j] + 0.5, msg)}</div>}
        </div>;
      })}
      {/* creative rows */}
      {m.creatives.map(([name, img, pos], i) => {
        const y = ROW0 + i * (CELL_H + 12);
        const on = t >= creAt[i] - 0.1;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: 24, top: y + 30, width: 172, textAlign: 'center', opacity: on ? 1 : 0.35, transform: on ? `scale(${spr(t, creAt[i] - 0.1, BOUNCY)})` : undefined}}>
              <div style={{width: 160, height: 160, margin: '0 auto', borderRadius: 24, overflow: 'hidden', border: `4px solid ${on ? INK : C.line}`, background: C.soft}}>
                {on && <Img src={staticFile(img)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}}/>}</div>
              <div style={{marginTop: 8, font: `800 16px ${MONO}`, color: '#7A8292', letterSpacing: 2}}>CREATIVE {i + 1}</div>
              <div style={{font: `900 24px/1.1 ${SANS}`, color: INK}}>{on ? name : '—'}</div>
            </div>
            {[0, 1, 2].map((j) => {
              const x = COL0 + j * (CELL_W + 12);
              const at = Math.max(creAt[i], msgAt[j]) + i * 0.06;
              const filled = t >= at;
              const s = filled ? spr(t, at, BOUNCY) : 0;
              const isScan = scanK === i * 3 + j, isWin = won && win[0] === i && win[1] === j;
              return (
                <div key={j} style={{position: 'absolute', left: x, top: y, width: CELL_W, height: CELL_H, borderRadius: 16, border: filled ? 'none' : `3px dashed ${C.line}`, boxSizing: 'border-box', background: filled ? 'none' : C.soft,
                  opacity: won && !isWin ? 0.45 : 1, zIndex: isWin ? 5 : 1}}>
                  {filled && <div style={{position: 'absolute', inset: 0, borderRadius: 16, overflow: 'hidden', border: `3px solid ${INK}`, transform: `scale(${lerp(0.6, 1, s) * (isWin ? lerp(1, 1.08, spr(t, winAt, BOUNCY)) : 1)})`, boxShadow: '0 12px 26px rgba(19,23,24,.25)'}}>
                    <Img src={staticFile(MXIMG(kind, i, j))} style={{width: '100%', height: '100%', objectFit: 'cover'}}/></div>}
                  {(isScan || isWin) && <div style={{position: 'absolute', inset: -9, borderRadius: 22, border: `7px solid ${GOLD}`, boxShadow: `0 0 24px ${hexA(GOLD, 0.8)}`, transform: isWin ? `scale(${lerp(1, 1.08, spr(t, winAt, BOUNCY))})` : undefined}}/>}
                  {isWin && <div style={{position: 'absolute', left: '50%', top: -34, transform: `translateX(-50%) scale(${spr(t, winAt + 0.05, BOUNCY)})`, padding: '8px 18px', borderRadius: 999, background: GOLD, border: `4px solid ${INK}`,
                    font: `900 26px ${SANS}`, color: INK, whiteSpace: 'nowrap', zIndex: 6}}>WINNER</div>}
                </div>
              );
            })}
          </React.Fragment>
        );
      })}
      {scanning && <div style={{position: 'absolute', left: 30, bottom: 22, font: `800 22px ${MONO}`, color: INK, letterSpacing: 3}}>TESTING<span style={{opacity: Math.floor(t * 4) % 2}}>…</span></div>}
      {won && <div style={{position: 'absolute', left: 30, bottom: 22, font: `700 20px ${MONO}`, color: '#7A8292', letterSpacing: 2, ...enter(t, winAt + 0.2, 0.3, 10)}}>THE DATA PICKS IT · EXAMPLE</div>}
      {sameAt != null && <Stamp t={t} at={sameAt - 0.05} x={500} y={1210} text="SAME PLAYBOOK." color={RED} rot={-4} size={56}/>}
    </div>
  );
};

// ---------- retarget everyone who engaged, with the fares ----------
const Retarget = ({t}) => {
  const at0 = SH.rt;
  const out = prog(t, SH.map - 0.3, 0.35, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const inS = spr(t, at0, SOFT);
  const chips = ['Watched', 'Liked', 'Visited the site'];
  return (
    <div style={{position: 'absolute', left: 60, top: 520, width: 960, height: 900, transform: `translateY(${(1 - inS) * 500 - out * 140}px)`, opacity: clamp(inS * 2) * (1 - out)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 40, background: 'white', border: `5px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.2)'}}/>
      <div style={{position: 'absolute', left: 34, top: 30, font: `800 24px ${MONO}`, color: '#7A8292', letterSpacing: 3}}>THEN · RETARGET</div>
      <div style={{position: 'absolute', left: 34, top: 80, display: 'flex', gap: 14}}>{[MXIMG('tourist', 0, 0), MXIMG('home', 1, 0)].map((im, k) => (
        <div key={k} style={{width: 150, height: 188, borderRadius: 14, overflow: 'hidden', border: `3px solid ${INK}`, transform: `rotate(${k ? 3 : -3}deg)`}}><Img src={staticFile(im)} style={{width: '100%', height: '100%', objectFit: 'cover'}}/></div>))}</div>
      <div style={{position: 'absolute', left: 380, top: 96, width: 540}}>
        <div style={{font: `700 20px ${MONO}`, color: '#7A8292', letterSpacing: 2}}>EVERYONE WHO ENGAGED</div>
        <div style={{marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 10}}>{chips.map((c0, k) => t >= T.engaged - 0.1 + k * 0.12 && (
          <div key={c0} style={{display: 'flex', alignItems: 'center', gap: 8, padding: '10px 18px', borderRadius: 999, background: C.soft, border: `2px solid ${C.line}`, font: `800 26px ${SANS}`, color: INK,
            transform: `scale(${spr(t, T.engaged - 0.1 + k * 0.12, BOUNCY)})`}}><Check size={26}/>{c0}</div>))}</div>
      </div>
      <svg width="960" height="140" style={{position: 'absolute', left: 0, top: 300}}><Stroke t={t} at={T.engaged + 0.3} d="M 480 10 L 480 110 M 456 86 L 480 114 L 504 86" color={INK} w={7} dur={0.3}/></svg>
      {t >= T.fares2 - 0.15 && <div style={{position: 'absolute', left: 34, right: 34, top: 450, transform: `translateY(${(1 - spr(t, T.fares2 - 0.15, SOFT)) * 300}px)`, opacity: clamp(spr(t, T.fares2 - 0.15, SOFT) * 2)}}>
        <div style={{font: `700 20px ${MONO}`, color: '#7A8292', letterSpacing: 2, marginBottom: 12}}>…GET THE FARE AD</div>
        <div style={{height: 297, borderRadius: 20, overflow: 'hidden', border: `4px solid ${INK}`, boxShadow: '0 20px 40px rgba(19,23,24,.2)'}}><Img src={staticFile(AD('london.webp'))} style={{width: '100%', height: '100%', objectFit: 'cover'}}/></div>
        <div style={{marginTop: 16, display: 'flex', alignItems: 'center', gap: 12, font: `900 34px ${SANS}`, color: MINT}}><Check size={36}/>Now the fare ad has a job.</div>
      </div>}
    </div>
  );
};

// ---------- London Gatwick → Entebbe, nonstop, on a real map (Natural Earth via world-atlas, d3-geo) ----------
const CARD = {x: 70, y: 500, w: 940, h: 1110};
const MAP_W = 880, MAP_H = 900;
const EBB_LL = [32.44, 0.04], LGW_LL = [-0.19, 51.15], DXB_LL = [55.36, 25.25];
const PROJ = geoNaturalEarth1().fitExtent([[30, 40], [MAP_W - 30, MAP_H - 40]], {type: 'MultiPoint', coordinates: [[-14, 55], [76, 55], [76, -30], [-14, -30]]});
const GEO = geoPath(PROJ);
const COUNTRIES = feature(WORLD, WORLD.objects.countries).features.map((f) => ({id: f.id, d: GEO(f)})).filter((f) => f.d);
const arc = (a, b, n = 48) => { const ip = geoInterpolate(a, b); return Array.from({length: n + 1}, (_, i) => PROJ(ip(i / n))); };
const ptsToD = (pts) => 'M ' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ');
const DIRECT = arc(LGW_LL, EBB_LL);
const VIA = [...arc(LGW_LL, DXB_LL), ...arc(DXB_LL, EBB_LL).slice(1)];
const along = (pts, p) => {
  const f = clamp(p) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f)), u = f - i;
  const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
  return [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI + 90];
};
const RouteCard = ({t}) => {
  const at0 = SH.map;
  const out = prog(t, SH.end - 0.3, 0.4, Easing.in(Easing.cubic));
  if (t < at0 - 0.05 || out >= 1) return null;
  const inS = spr(t, at0, SOFT);
  const [ex, ey] = PROJ(EBB_LL), [dx, dy] = PROJ(DXB_LL), [lx, ly] = PROJ(LGW_LL);
  const routeP = prog(t, T.london - 0.1, T.ebb + 0.3 - T.london, Easing.inOut(Easing.cubic));
  const [px, py, ang] = along(DIRECT, routeP);
  const viaOn = prog(t, T.changing - 0.25, 0.3), viaOut = prog(t, T.dubai + 0.15, 0.35);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `scale(${1 - out * 0.15})`, transformOrigin: '540px 1000px'}}>
      <FloorShadow x={540} y={CARD.y + CARD.h + 40} w={900} a={0.2 * inS}/>
      <div style={{position: 'absolute', left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, transform: `translateY(${(1 - inS) * 500}px) rotateX(${(1 - inS) * 18}deg)`, opacity: clamp(inS * 2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 44, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.18)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 34, top: 30}}><Logo w={420}/></div>
          <div style={{position: 'absolute', left: 30, right: 30, top: 170, bottom: 30, borderRadius: 30, overflow: 'hidden', background: '#EEF3F8', border: `3px solid ${C.edge}`}}>
            <svg width={MAP_W} height={MAP_H} style={{position: 'absolute', left: 0, top: 0}}>
              {COUNTRIES.map((cc) => <path key={cc.id} d={cc.d} fill={cc.id === '800' ? GOLD : '#D9DFE7'} stroke={cc.id === '800' ? INK : '#FFFFFF'} strokeWidth={cc.id === '800' ? 2.5 : 1}/>)}
              {viaOn > 0 && <path d={ptsToD(VIA)} fill="none" stroke="#8A93A3" strokeWidth={5} strokeDasharray="12 12" opacity={viaOn * (1 - viaOut * 0.7)}/>}
              {routeP > 0 && <path d={ptsToD(DIRECT)} fill="none" stroke={RED} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - routeP}/>}
            </svg>
            <div style={{position: 'absolute', left: lx - 14, top: ly - 14, width: 28, height: 28, borderRadius: 14, background: RED, border: '5px solid white', boxShadow: '0 6px 14px rgba(19,23,24,.3)', transform: `scale(${spr(t, T.london - 0.1, BOUNCY)})`}}/>
            {t >= T.gatwick - 0.1 && <div style={{position: 'absolute', left: lx - 210, top: ly - 70, whiteSpace: 'nowrap', padding: '6px 14px', borderRadius: 12, background: 'white', border: `4px solid ${INK}`, font: `900 28px ${SANS}`, color: INK,
              transform: `scale(${spr(t, T.gatwick - 0.1, BOUNCY)})`}}>London Gatwick <span style={{font: `700 18px ${MONO}`, color: '#7A8292'}}>LGW</span></div>}
            {routeP > 0 && routeP < 1 && <div style={{position: 'absolute', left: px, top: py, transform: `translate(-50%, -50%) rotate(${ang}deg)`}}><Plane size={52} color={INK}/></div>}
            {viaOn > 0 && <div style={{position: 'absolute', left: dx - 10, top: dy - 10, width: 20, height: 20, borderRadius: 10, background: '#8A93A3', border: '4px solid white', opacity: 1 - viaOut * 0.5}}/>}
            {viaOn > 0 && <div style={{position: 'absolute', left: dx - 260, top: dy - 20, padding: '5px 12px', borderRadius: 10, background: 'white', border: `3px solid ${C.edge}`, font: `800 20px ${MONO}`, color: '#5A6475',
              opacity: viaOn * (1 - viaOut * 0.4), textDecoration: viaOut > 0.5 ? 'line-through' : 'none'}}>CHANGE PLANES · DUBAI</div>}
            <div style={{position: 'absolute', left: ex - 24, top: ey - 24, width: 48, height: 48, borderRadius: 24, background: GOLD, border: `6px solid ${INK}`, boxShadow: `0 0 0 ${8 + Math.sin(t * 5) * 5}px ${hexA(GOLD, 0.45)}`}}/>
            <div style={{position: 'absolute', left: ex + 30, top: ey + 4, display: 'flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 12, background: INK, color: 'white', font: `900 28px ${SANS}`, whiteSpace: 'nowrap'}}><Tail h={30}/>Entebbe</div>
            {t >= T.sandwich - 0.15 && <div style={{position: 'absolute', left: 30, top: 720, padding: '10px 18px', borderRadius: 14, background: GOLD, border: `4px solid ${INK}`, font: `900 28px ${SANS}`, color: INK,
              transform: `rotate(-5deg) scale(${spr(t, T.sandwich - 0.15, BOUNCY)})`, whiteSpace: 'nowrap'}}>
              <span style={{position: 'relative'}}>£££ airport sandwich<span style={{position: 'absolute', left: -6, top: '50%', height: 6, borderRadius: 3, background: RED, width: `${prog(t, T.sandwich + 0.3, 0.25) * 108}%`}}/></span></div>}
            <div style={{position: 'absolute', right: 20, bottom: 18, font: `600 14px ${MONO}`, color: '#9AA1AD'}}>Map: Natural Earth</div>
          </div>
          <Pill t={t} at={T.nonstop - 0.1} x={470} y={260} size={44}><Plane size={34} rot={90}/> NONSTOP</Pill>
          <Stamp t={t} at={T.dubai + 0.1} x={470} y={520} text="NO LAYOVER" color={RED} rot={-6} size={62}/>
        </div>
      </div>
    </div>
  );
};

// ---------- two boarding passes: "Uganda" and "Home" — and the comeback ----------
const Pass = ({t, at, dest, destAt, sub, y, rot, accent}) => {
  const s = spr(t, at, SOFT);
  const d = spr(t, destAt, BOUNCY);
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
            {[['FLIGHT', 'Nonstop'], ['FOR', sub]].map(([k, v]) => <div key={k}><div style={{font: `600 18px ${MONO}`, color: '#7A8292', letterSpacing: 2}}>{k}</div><div style={{font: `900 32px ${SANS}`, color: INK}}>{v}</div></div>)}
          </div>
        </div>
        <div style={{width: 280, background: accent, borderLeft: `4px dashed ${INK}`, padding: '28px 24px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
          <div style={{font: `700 18px ${MONO}`, color: INK, letterSpacing: 2}}>THE WAY</div>
          <div style={{marginTop: 8, font: `900 60px/1 ${SANS}`, color: INK, letterSpacing: -2, transform: t >= destAt ? `scale(${lerp(1.6, 1, d)})` : undefined, transformOrigin: 'left center'}}>{t >= destAt ? dest : '— —'}</div>
        </div>
      </div>
      <Shine t={t} at={at} period={2.6} strength={0.25} radius={36}/>
    </div>
  );
};
const Passes = ({t}) => {
  const ctaOut = prog(t, CTA_AT, 0.35, Easing.in(Easing.cubic));
  if (t < SH.end || ctaOut >= 1) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - ctaOut, transform: `translateY(${ctaOut * 80}px)`}}>
      <Tag t={t} at={T.after - 0.1} x={40} y={430} rot={-5} bg="white" color="#8A93A3" until={CTA_AT}>
        <span style={{position: 'relative'}}>18 years away<span style={{position: 'absolute', left: -6, top: '50%', height: 7, borderRadius: 4, background: RED, width: `${prog(t, T.comeback, 0.3) * 104}%`}}/></span></Tag>
      <Tag t={t} at={T.comeback + 0.05} x={520} y={440} rot={4} bg={GOLD} size={40} until={CTA_AT}>A comeback story ✓</Tag>
      <Pass t={t} at={SH.end + 0.05} destAt={T.ugEnd - 0.05} dest="Uganda" sub="Tourists" y={560} rot={-3} accent={GOLD}/>
      <Pass t={t} at={T.forUg - 0.15} destAt={T.homeEnd - 0.05} dest="Home" sub="Ugandans abroad" y={1010} rot={3} accent="#FFE9E9"/>
    </div>
  );
};
// ---------- step pill ----------
const STEPS = [
  ['A quick history', SH.hist + 0.1, SH.bridge + 0.1],
  ['What changed', SH.bridge + 0.3, SH.promise],
  ['Find the promise', SH.promise + 0.1, SH.ads - 0.3],
  ['Spot the problem', SH.ads, SH.punch - 0.2],
  ['Test the creative', SH.aud + 0.2, SH.rt - 0.3],
  ['Retarget & book', SH.rt, CTA_AT - 0.1],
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
        <div style={{display: 'flex', gap: 6, marginLeft: 6}}>{STEPS.map((_, k) => <div key={k} style={{width: k === n - 1 ? 26 : 10, height: 10, borderRadius: 5, background: k < n ? RED : '#D5D8DE'}}/>)}</div>
      </div>
    </div>
  );
};

// ---------- scenes ----------
const S_OPEN = () => {
  const t = useT();
  const [sx, sy] = shake(t, [T.ua0, T.crane0 - 0.1, T.away + 0.1, T.ground - 0.05, T.onPlane2 - 0.05, Math.max(T.book1 - 0.1, T.postcard + 0.45), T.safe - 0.05, T.ugQ - 0.15, T.outspend + 0.15, T.luxQ + 0.15, T.needTo - 0.1], 10);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <Opener t={t}/>
      <CraneIntro t={t}/>
      <Timeline t={t}/>
      <Bridge t={t}/>
      <Promises t={t}/>
      <RecentAds t={t}/>
      <Scoreboard t={t}/>
      <StepPill t={t}/>
    </AbsoluteFill>
  );
};
const MATRIX_T = {kind: 'tourist', at0: SH.mt, until: SH.dias, creAt: [T.cT1, T.cT2, T.cT3], msgAt: [T.mT1, T.mT2, T.mT3], nineAt: T.nine, dataAt: T.data - 0.1, winAt: T.winner, win: [0, 0]};
const MATRIX_H = {kind: 'home', at0: SH.mh, until: SH.rt, creAt: [T.cH1, T.cH2, T.cH3], msgAt: [T.mH1, T.mH2, T.mH3], sameAt: T.same};
const S_MAIN2 = () => {
  const t = useT();
  const [sx, sy] = shake(t, [T.aeroplane + 0.2, T.gorilla2 + 0.15, T.winner, T.same - 0.05, T.dubai + 0.1], 9);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <TwoPeople t={t}/>
      <TourEditor t={t}/>
      <TestMatrix t={t} {...MATRIX_T}/>
      <DiasEditor t={t}/>
      <TestMatrix t={t} {...MATRIX_H}/>
      <Retarget t={t}/>
      <RouteCard t={t}/>
      <Passes t={t}/>
      <StepPill t={t}/>
      {t >= CTA_AT && <CommentCTA t={t} at={CTA_AT} keyword="UGANDA" typeAt={CTA_AT + 0.4} sendAt={CTA_AT + 1.1} guideAt={CTA_AT + 1.4} head={[540, 760]}
        guide={{title: ['Uganda Airlines', 'ad strategy', '+ 18 test ads'], tag: 'THE BREAKDOWN', colors: [GOLD, RED, INK]}}/>}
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
  {from: SH.punch, theme: 'accent', enter: 'bloom', Comp: S_PUNCH},
  {from: SH.aud, theme: 'white', enter: 'bloom', Comp: S_MAIN2},
  {from: OUTRO, theme: 'white', enter: 'swap', Comp: S_OUTRO},
];
const CAPS_T = CAPS.map((p, i) => ({...p, end: p.end ?? CAPS[i + 1]?.words[0].t}));

const CUES = [
  ...stageCues(SCENES),
  // carousel
  c('whoosh', T.spin, 0.8), ...ticks(T.spin + 0.05, T.ua0 - 0.04, 20, 'out', 'tick_a', 0.45), c('success', T.ua0), c('pop_4', T.ua0 + 0.05),
  c('pop_2', T.national - 0.1, 0.6), c('pop_4', T.crane0 - 0.1, 0.7),
  // history
  c('whoosh', T.quick - 0.15, 0.7), c('pop_3', T.shut - 0.05, 0.6), c('alert', T.shut + 0.2, 0.35), ...ticks(T.then - 0.1, T.eighteen + 0.4, 12, 'linear', 'tick_b', 0.35),
  c('pop_3', T.came - 0.05, 0.6), c('success', T.came + 0.1, 0.5), c('pop_2', T.eighteen - 0.05, 0.6), c('strike', T.away + 0.1),
  // tickets → an idea → rivals in their cabins
  // bridge: 18 years of change → departures board → the customer's question
  c('whoosh', SH.bridge, 0.6), c('pop_2', T.lot - 0.1, 0.5), ...ticks(T.lot + 0.1, T.iphones - 0.45, 18, 'linear', 'tick_a', 0.35), c('pop_3', T.iphones - 0.1, 0.6), c('pop_3', T.social - 0.1, 0.6), ...ticks(T.social, T.social + 1.6, 10, 'in', 'tick_a', 0.3), c('pop_3', T.aiW - 0.1, 0.6), ...typing(T.aiW, 'Cheapest flight to Entebbe?', 27 / 1.1, 0.3),
  c('whoosh_soft', T.aviation - 0.15, 0.6), ...BOARD.map((_, k) => c('tick_b', T.aviation + k * 0.09, 0.35)), c('alert', T.crazy - 0.05, 0.5), c('whoosh', T.walk - 0.15, 0.6), c('success', T.walk + 0.1, 0.4), c('strike', T.ground - 0.05, 0.8),
  c('whoosh', T.needR - 0.25, 0.6), c('pop_2', T.needR - 0.15, 0.5), ...typing(T.needR - 0.1, 'Why should I choose you?', 24 / (T.choose + 0.45 - T.needR), 0.35), c('pop_3', T.strong - 0.15, 0.55), ...typing(T.strong - 0.1, 'A strong value proposition.', 27 / (T.vp + 0.65 - T.strong), 0.35), c('marker', T.vp + 0.45, 0.6),
  c('whoosh', T.hasOne - 0.15, 0.6), c('pop_3', T.hasOne - 0.1, 0.6), ...[0, 1, 2].map((i) => c('pop_1', T.hasOne - 0.1 + i * 0.09, 0.4)),
  ...[T.flyBetter, T.going, T.travelWell].flatMap((at) => [c('pop_3', at - 0.1, 0.5), ...typing(at - 0.05, 'xxxxxxxx', 14, 0.3)]),
  c('whoosh_soft', T.emirates - 0.1, 0.5), ...CABINS.slice(1).map((c0) => c('whoosh_soft', T[c0.at] - 0.1, 0.45)), ...CABINS.map((c0) => c('pop_2', T[c0.labAt] - 0.1, 0.45)), c('pop_4', T.onPlane2 - 0.08, 0.7),
  c('whoosh', T.ua1 - 0.15, 0.6), c('pop_2', T.ua1, 0.6), c('marker', T.flyCrane, 0.5), c('pop_1', T.beautiful - 0.05, 0.6), c('pop_2', T.poetic - 0.1, 0.5), c('pop_1', T.iKnow - 0.05, 0.5),
  c('whoosh_soft', T.postcard - 0.12, 0.7), c('strike', Math.max(T.book1 - 0.1, T.postcard + 0.45)),
  // their recent campaigns
  c('whoosh', SH.ads + 0.05, 0.6), ...RA.map((_, i) => c('pop_1', T.campaigns0 - 0.25 + i * 0.09, 0.4)), c('strike', T.functional - 0.05, 0.5), c('strike', T.corporate - 0.05, 0.5), c('strike', T.safe - 0.05, 0.6),
  c('marker', T.routes - 0.1, 0.5), c('marker', T.fares0 - 0.1, 0.5), c('pop_4', T.bookNow - 0.1, 0.6), c('click', T.bookNow + 0.1, 0.6), c('alert', T.ugQ - 0.15, 0.6), c('click', T.ugQ - 0.05, 0.5),
  // honest scoreboard
  c('whoosh', SH.score, 0.6), c('tick_b', T.outspend - 0.3, 0.4), c('alert', T.outspend + 0.15, 0.4), c('tick_b', T.luxQ - 0.3, 0.4), c('alert', T.luxQ + 0.15, 0.4), c('success', T.needTo - 0.1, 0.7), c('pop_3', T.because - 0.1, 0.55), ...typing(T.because - 0.1, 'Something they dont have', 24 / (T.dontHave + 0.4 - T.because), 0.3), ...ticks(T.dontHave - 0.1, T.dontHave + 0.5, 8, 'out', 'tick_a', 0.35), c('success', T.dontHave + 0.4, 0.6),
  // yellow: the reason → Uganda
  c('whoosh_soft', T.stop - 0.25, 0.55), c('strike', T.flight + 0.05, 0.6), c('pop_4', T.reason - 0.04), c('whoosh', T.reason - 0.06, 0.5), c('pop_4', T.ug - 0.05), c('success', T.ug + 0.05, 0.6), ...PRODUCT.map((p) => c('pop_3', T[p.k] - 0.1, 0.55)),
  // audiences + test matrices
  c('pop_2', T.two - 0.05, 0.5), c('pop_1', T.two + 0.07, 0.4), c('whoosh_soft', SH.tour, 0.6), ...typing(T.aeroplane - 0.35, 'An aeroplane.', 13 / 0.45, 0.4), c('strike', T.aeroplane + 0.2),
  ...typing(T.ugStart - 0.05, 'Uganda.', 7 / 0.35, 0.4), c('pop_3', T.ugStart - 0.1, 0.55),
  c('whoosh', SH.mt, 0.6), ...MATRIX_T.creAt.map((a) => c('pop_2', a - 0.1, 0.5)), ...MATRIX_T.msgAt.flatMap((a) => [c('pop_3', a - 0.1, 0.5), ...[0, 1, 2].map((i) => c('pop_1', a + i * 0.06, 0.35))]),
  c('pop_4', T.nine - 0.1, 0.6), ...ticks(T.data - 0.1, T.winner - 0.05, 14, 'out', 'tick_a', 0.4), c('success', T.winner, 0.7),
  c('whoosh', SH.dias, 0.6), ...typing(T.please - 0.05, 'Another gorilla.', 16 / (T.gorilla2 + 0.15 - T.please), 0.4), c('strike', T.gorilla2 + 0.15), c('whoosh', T.showUs - 0.1, 0.5),
  ...typing(T.showUs - 0.05, 'What they miss.', 15 / (T.missing + 0.35 - T.showUs), 0.4),
  c('whoosh', SH.mh, 0.6), ...MATRIX_H.creAt.map((a) => c('pop_2', a - 0.1, 0.5)), ...MATRIX_H.msgAt.flatMap((a) => [c('pop_3', a - 0.1, 0.5), ...[0, 1, 2].map((i) => c('pop_1', a + i * 0.06, 0.35))]), c('strike', T.same - 0.05, 0.6),
  // retarget, map, passes
  c('whoosh', SH.rt, 0.6), ...[0, 1, 2].map((k) => c('pop_1', T.engaged - 0.1 + k * 0.12, 0.4)), c('whoosh_soft', T.fares2 - 0.15, 0.6), c('success', T.fares2 + 0.4, 0.5),
  c('whoosh_soft', SH.map, 0.6), c('pop_2', T.london - 0.1, 0.5), c('whoosh', T.london, 0.5), c('pop_3', T.nonstop - 0.1, 0.6), c('alert', T.changing - 0.25, 0.4), c('strike', T.dubai + 0.1, 0.8),
  c('pop_3', T.sandwich - 0.15, 0.55), c('strike', T.sandwich + 0.3, 0.5),
  c('whoosh', SH.end + 0.05, 0.6), c('pop_4', T.ugEnd - 0.05, 0.6), c('success', T.ugEnd, 0.5), c('whoosh_soft', T.forUg - 0.15, 0.6), c('pop_4', T.homeEnd - 0.05, 0.6), c('success', T.homeEnd, 0.5),
  c('pop_1', T.after - 0.1, 0.5), c('strike', T.comeback, 0.5), c('success', T.comeback + 0.1, 0.6),
  // CTA + outro
  ...typing(CTA_AT + 0.4, 'UGANDA', 6 / 0.3, 0.6), c('send', CTA_AT + 1.1), c('pop_3', CTA_AT + 1.4), c('notify', CTA_AT + 1.9, 0.7),
  ...ticks(T_FOL.fill + 0.07, T_FOL.fill + 0.47, 10, 'out', 'tick_a', 0.35), c('pop_3', T_FOL.button), c('whoosh_soft', T_FOL.cursorIn, 0.7),
  c('click', T_FOL.click), c('success', T_FOL.click + 0.06), c('pop_4', T_FOL.click + 0.2, 0.6), c('whoosh', T_FOL.handle, 0.6), c('marker', T_FOL.handle + 0.6, 0.6),
];

const Video = () => (
  <>
    <Stage scenes={SCENES}/>
    <Captions phrases={CAPS_T} theme="white"/>
    <Audio src={staticFile(META.voice)}/>
    <SoundLayer cues={CUES} music={MUSIC} voiceLufs={META.voiceLufs}/>
  </>
);

registerRoot(() => <Composition id="Reel" component={Video} durationInFrames={Math.round(END * 30)} fps={30} width={1080} height={1920}/>);
