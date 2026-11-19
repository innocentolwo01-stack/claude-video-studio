// uganda-airlines-11 — Ep. 3 v11: carousel first → history lesson → value propositions with real cabin interiors → their postcard → the rest of v10.
// (v10 notes:) "If I ran their campaigns" — Uganda Airlines.
// Unhurried, story-led VO (the creator's cloned voice, phrase-by-phrase, designed pauses). One slogan: "Fly the Crane to the Pearl of Africa".
// Arc: their homepage ads sell every city except Uganda → carousel lands on the brand → teardown of a real banner (a city, a price, nonstop)
// → rivals sell a feeling (luxury / the whole world / being Dutch) → their line is a postcard, not a promise → the comparison table
// (plane, seat, meal, tiny water — everyone ticks every box) → one row only they can tick: UGANDA (music drops out, then hits)
// → hero montage (gorillas, the Nile, street life, people) → Dubai had to build it → match cut: their banner becomes ours
// → two digital campaigns (an Instagram feed ad for visitors, an Instagram story for Ugandans abroad)
// → real route map → "Now that's a promise." Concepts are labelled; real logos from public/logos (SOURCES.md);
// photos credited in public/projects/uganda-airlines-10/hero/CREDITS.md; music is procedural (scripts/make_groove.py).
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Audio, Img, staticFile, Easing, spring} from 'remotion';
import {C, SANS, SERIF, MONO, useT, prog, lerp, enter, clamp, Stage, Captions, hexA} from '../../kit/kit.jsx';
import {CommentCTA} from '../../kit/ui-v3.jsx';
import {HeadCursor, Stepper} from '../../kit/components.jsx';
import {Actor} from '../../kit/character.jsx';
import {FollowOutro} from '../../kit/cta-v3.jsx';
import {SoundLayer, c, ticks, typing, stageCues} from '../../kit/audio.jsx';
import {Shine, FrontCard, PhoneFrame} from '../../kit/premium.jsx';
import {geoNaturalEarth1, geoPath, geoInterpolate} from 'd3-geo';
import {feature} from 'topojson-client';
import WORLD from 'world-atlas/countries-110m.json';
import {AdMock, Stripe} from './admock.jsx';
import {CAPS} from './caps.js';
import WORDS from './words.json';
import META from './meta.json';

const INK = '#131718', RED = '#E91D26', GOLD = '#FFD42A', MINT = '#1FA463', GREY = '#7A8292';
const HERO = (f) => `projects/uganda-airlines-10/hero/${f}`;
const AD = (f) => `projects/uganda-airlines-09/their-ads/${f}`;
const IMG = {
  crj: 'projects/uganda-airlines-01/photos/06-uganda-airlines-5x-equ-bombardier-crj-90.jpg',
  crj3: 'projects/uganda-airlines-01/photos/07-5xequ-dgaa.jpg',
  g0: HERO('gorila-de-monta-a-gorilla-beringei-berin-0.jpg'), g1: HERO('gorila-de-monta-a-gorilla-beringei-berin-1.jpg'),
  g3: HERO('gorila-de-monta-a-gorilla-beringei-berin-3.jpg'), g5: HERO('gorila-de-monta-a-gorilla-beringei-berin-5.jpg'),
  falls: HERO('murchison-falls-52292-jpg.jpg'), jinja: HERO('river-nile-jinja-uganda-jpg.jpg'),
  luwum: HERO('kampala-luwum-st-jpg-0.jpg'), taxis: HERO('taxis-on-kampala-road-jpg-2.jpg'),
  cassava: HERO('woman-in-the-market-selling-cassava-jpg-2.jpg'), market: HERO('kireka-sunday-market-01-jpg-0.jpg'),
  dubai: HERO('dubai-skyline-unsplash-jpg-2.jpg'), dinner: HERO('ai-home-dinner.png'),
  ourBanner: 'projects/uganda-airlines-10/mock/tourist-banner.jpg',
};
const LOGO = 'logos/uganda-airlines.svg', TAIL = 'logos/uganda-airlines-tail.svg';
const CAB = (f) => `projects/uganda-airlines-11/cabins/${f}`;
const RIVALS = [
  {name: 'Emirates', logo: 'logos/emirates.svg', color: '#D71921', deep: '#7A0E14', line: 'Fly Better.', cue: 'emirates', lineCue: 'flyBetter', meanCue: 'means1', mean: 'a more luxurious way to fly.',
    shots: [{img: CAB('emirates-suite.jpg'), at: 'emirates', pos: '50% 50%'}, {img: CAB('emirates-bar.jpg'), at: 'bar', pos: '50% 50%'}, {img: CAB('emirates-shower.jpg'), at: 'shower', pos: '60% 50%'}],
    tags: [['First class suites', 'suites'], ['An onboard bar', 'bar'], ['A shower. On a plane.', 'shower']]},
  {name: 'Qatar Airways', logo: 'logos/qatarairways.svg', color: '#5C0632', deep: '#2A0217', line: 'Going Places Together.', cue: 'qatar', lineCue: 'going', meanCue: 'means2', mean: 'the whole world, connected.',
    shots: [{img: CAB('qatar-qsuite.jpg'), at: 'qatar', pos: '50% 50%'}, {img: CAB('qatar-qsuite-seat.jpg'), at: 'world', pos: '50% 55%'}],
    tags: [['Qsuite business class', 'going'], ['Through Doha', 'doha']]},
  {name: 'KLM', logo: 'logos/klm.svg', color: '#00A1DE', deep: '#005A82', line: 'Travel Well.', cue: 'klm', lineCue: 'travelWell', meanCue: 'means3', mean: 'meaningful travel.',
    shots: [{img: CAB('klm-business.jpg'), at: 'klm', pos: '50% 45%'}, {img: CAB('klm-economy.jpg'), at: 'meaningful', pos: '50% 50%'}],
    tags: [['World Business Class', 'travelWell'], ['Very Dutch about it', 'dutch']]},
];
const Mask = ({src, size = 80, w, color = 'white', style}) => (
  <div style={{width: w ?? size, height: size, background: color, WebkitMaskImage: `url(${staticFile(src)})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center', flex: 'none', ...style}}/>
);

// ---------- cue times from the spoken words (sequential match) ----------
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
T.so0 = q('So'); T.running = q('running'); T.forW = q('for'); T.forEnd = endOf(T.forW);
T.ua0 = q('Uganda');
T.national = q('national'); T.ofUg = q('Uganda'); T.crane0 = q('Crane');
T.quick = q('Quick'); T.shut = q('shut'); T.y2001 = q('two', '2001'); T.came = q('came'); T.y2019 = q('twenty', '2019'); T.eighteen = q('Eighteen', '18'); T.notGap = q('not'); T.nap = q('nap');
T.meanwhile = q('Meanwhile'); T.seats = q('seats'); T.feeling = q('feeling'); T.called = q('called'); T.vp0 = q('value');
T.emirates = q('Emirates'); T.flyBetter = q('Fly'); T.means1 = q('means'); T.luxurious = q('luxurious'); T.suites = q('suites'); T.bar = q('bar'); T.shower = q('shower'); T.onPlane = q('plane');
T.qatar = q('Qatar'); T.going = q('Going'); T.means2 = q('means'); T.world = q('world'); T.doha = q('Doha');
T.klm = q('KLM', 'K'); T.travelWell = q('Travel'); T.means3 = q('means'); T.meaningful = q('meaningful'); T.dutch = q('Dutch');
T.and1 = q('And'); T.ua1 = q('Uganda'); T.fly1 = q('Fly'); T.pearl1 = q('Pearl'); T.africa1 = q('Africa');
T.beautiful = q('beautiful'); T.poetic = q('poetic'); T.butThat = q('But'); T.postcard = q('postcard'); T.notP = q('Not'); T.vp1 = q('value');
T.rightNow = q('Right'); T.functional = q('functional'); T.city = q('city'); T.price = q('price'); T.nonstop = q('Nonstop');
T.uaAdv = q('Uganda'); T.advertises = q('advertises'); T.london0 = q('London'); T.mumbai0 = q('Mumbai'); T.lagos0 = q('Lagos');
T.everywhere = q('Everywhere'); T.except = q('except'); T.exceptUg = q('Uganda');
T.heres = q('Here'); T.plane = q('plane'); T.seat = q('seat'); T.meal = q('meal'); T.tiny = q('tiny'); T.water = q('water');
T.butOnly = q('But'); T.only = q('only'); T.has = q('has');
T.ug = q('Uganda');
T.the1 = q('The'); T.gorillas = q('gorillas'); T.the2 = q('The'); T.nile = q('Nile'); T.the3 = q('The'); T.street = q('street'); T.the4 = q('The'); T.people = q('people');
T.dubai = q('Dubai'); T.build = q('build'); T.attractions = q('attractions'); T.ug2 = q('Uganda'); T.woke = q('woke'); T.likeThis = q('like');
T.so2 = q('So'); T.stop = q('stop'); T.flight = q('flight'); T.start = q('start'); T.destination = q('destination');
T.two = q('Two'); T.one1 = q('One'); T.visitors = q('visitors'); T.locals = q('locals'); T.expecting = q('expecting'); T.you1 = q('you');
T.and2 = q('And'); T.ugandans = q('Ugandans'); T.home = q('Home'); T.too = q('too');
T.all = q('All'); T.direct = q('direct'); T.london = q('London'); T.mumbai = q('Mumbai'); T.joburg = q('Johannesburg'); T.africa = q('Africa');
T.fly2 = q('Fly'); T.pearl2 = q('Pearl'); T.now = q('Now'); T.vp2 = q('value');
T.spin = T.forEnd - 0.05; T.land0 = T.ua0 - 0.45;

const SH = {
  hook: 0, hist: T.quick - 0.3, rival: T.meanwhile - 0.35, slogan: T.and1 - 0.3, tear: T.rightNow - 0.45, cold: T.uaAdv - 0.35, table: T.heres - 0.3,
  ug: T.ug - 0.07, montage: T.the1 - 0.1, dubai: T.dubai - 0.3, swap: T.so2 - 0.3, camp1: T.two - 0.3, camp2: T.and2 - 0.3,
  map: T.all - 0.35, end: T.fly2 - 0.35,
};
const VOICE_END = META.duration;
const CTA_AT = VOICE_END + 0.1;
const OUTRO = VOICE_END + 2.4;
const T_FOL = {at: OUTRO + 0.04, fill: OUTRO + 0.31, button: OUTRO + 0.71, cursorIn: OUTRO + 0.85, click: OUTRO + 1.31, handle: OUTRO + 1.77};
const END = OUTRO + 3.9;

// ---------- motion helpers ----------
const spr = (t, at, cfg = {damping: 12, stiffness: 170, mass: 0.7}) => (t < at ? 0 : spring({frame: (t - at) * 30, fps: 30, config: cfg}));
const SOFT = {damping: 15, stiffness: 120, mass: 0.9};
const BOUNCY = {damping: 9, stiffness: 220, mass: 0.6};
const shake = (t, hits, amp = 10) => hits.reduce((acc, h) => {
  const d = t - h; if (d < 0 || d > 0.5) return acc;
  const e = Math.exp(-d * 11); return [acc[0] + Math.sin(d * 90) * amp * e, acc[1] + Math.cos(d * 75) * amp * 0.6 * e];
}, [0, 0]);
const typed = (t, t0, t1, s) => s.slice(0, Math.round(s.length * clamp((t - t0) / (t1 - t0))));
const lerpR = (a, b, p) => ({x: lerp(a.x, b.x, p), y: lerp(a.y, b.y, p), w: lerp(a.w, b.w, p), h: lerp(a.h, b.h, p)});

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
const SeatIcon = ({size = 60, color = INK, fill = '#E9EDF3'}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{flex: 'none'}}>
    <rect x="20" y="8" width="22" height="66" rx="10" transform="rotate(-10 31 41)" fill={fill} stroke={color} strokeWidth="5"/>
    <rect x="28" y="60" width="54" height="17" rx="8" fill={fill} stroke={color} strokeWidth="5"/>
    <rect x="46" y="47" width="32" height="8" rx="4" fill={color}/>
    <path d="M40 78v14M72 78v14M32 93h48" stroke={color} strokeWidth="5" strokeLinecap="round"/>
  </svg>
);
const MealIcon = ({size = 60, color = INK}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{flex: 'none'}}>
    <path d="M22 66a28 28 0 0 1 56 0z" fill="#E9EDF3" stroke={color} strokeWidth="5" strokeLinejoin="round"/>
    <circle cx="50" cy="34" r="5" fill={color}/><path d="M12 72h76" stroke={color} strokeWidth="6" strokeLinecap="round"/>
  </svg>
);
const Bottle = ({h = 40}) => (
  <svg width={h / 2} height={h} viewBox="0 0 20 40" style={{flex: 'none'}}><rect x="7" y="0" width="6" height="5" rx="1" fill={RED}/>
    <path d="M6 6h8l2 5v25a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V11z" fill="#CFE8FF" stroke={INK} strokeWidth="2"/><rect x="4.5" y="18" width="11" height="8" fill="white" stroke={INK} strokeWidth="1"/></svg>
);
const Star = ({size = 40, color = GOLD}) => (
  <svg width={size} height={size} viewBox="0 0 40 40"><path d="M20 0C22 14 26 18 40 20C26 22 22 26 20 40C18 26 14 22 0 20C14 18 18 14 20 0Z" fill={color}/></svg>
);
const Sparkles = ({t, at, pts, color = GOLD, until = 1e9}) => (t < at || t >= until ? null : pts.map(([x, y, s], i) => {
  const a = at + i * 0.05;
  if (t < a) return null;
  const sc = spr(t, a, BOUNCY) * (0.7 + 0.3 * Math.sin((t + i * 0.7) * 7)) * (1 - prog(t, until - 0.25, 0.25));
  return <div key={i} style={{position: 'absolute', left: x - s / 2, top: y - s / 2, transform: `scale(${sc}) rotate(${(t - a) * 50}deg)`, zIndex: 25}}><Star size={s} color={color}/></div>;
}));
const Globe = ({t, size = 260, color = 'white'}) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100">
    <circle r="46" fill={hexA('#FFFFFF', 0.06)} stroke={color} strokeWidth="2.5"/>
    {[0, 1, 2, 3, 4, 5].map((k) => { const ph = (t * 0.25 + k / 6) % 1; const rx = Math.abs(Math.cos(ph * Math.PI)) * 46;
      return <ellipse key={k} rx={rx} ry="46" fill="none" stroke={color} strokeWidth="1.6" opacity={0.75}/>; })}
    {[-30, -15, 0, 15, 30].map((y) => { const w = Math.sqrt(46 * 46 - y * y); return <line key={y} x1={-w} x2={w} y1={y} y2={y} stroke={color} strokeWidth="1.6" opacity={0.75}/>; })}
  </svg>
);
const Tulip = ({h = 120}) => (
  <svg width={h * 0.6} height={h} viewBox="0 0 60 100"><path d="M30 96V48" stroke="#5BD18B" strokeWidth="5" strokeLinecap="round"/><path d="M30 74q-18-6-20-24q14 4 20 18" fill="#5BD18B"/>
    <path d="M14 18q2 28 16 32q14-4 16-32l-8 8l-8-14l-8 14z" fill="#FF7A1A" stroke="white" strokeWidth="2.5" strokeLinejoin="round"/></svg>
);
const Bike = ({w = 180, color = 'white'}) => (
  <svg width={w} height={w * 0.6} viewBox="0 0 120 72"><g fill="none" stroke={color} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="25" cy="46" r="20"/><circle cx="95" cy="46" r="20"/><path d="M25 46L48 20h32L95 46M48 20l12 26L80 20M60 46H25M42 13h14M80 20l-3-10h11"/></g></svg>
);
const TowerCrane = ({h = 520, jib = 0, drop = 0}) => (
  <svg width={h * 0.95} height={h} viewBox="0 0 190 200" style={{overflow: 'visible'}}>
    <g stroke={GOLD} strokeWidth="2.6" fill="none"><path d="M60 200V36M76 200V36"/>
      {Array.from({length: 10}, (_, i) => <path key={i} d={`M60 ${200 - i * 16}L76 ${184 - i * 16}M76 ${200 - i * 16}L60 ${184 - i * 16}`}/>)}</g>
    <g transform={`rotate(${jib} 68 36)`}>
      <path d="M8 36H182M8 28H182M68 36V12L8 28M68 12L182 28" stroke={GOLD} strokeWidth="2.6" fill="none"/>
      <rect x="0" y="26" width="22" height="14" fill="#6B7280"/>
      <line x1="156" y1="36" x2="156" y2={56 + drop * 84} stroke="#E5E7EB" strokeWidth="1.6"/>
      <g transform={`translate(156 ${56 + drop * 84})`}><rect x="-18" y="0" width="36" height="42" fill="#C9CED6" stroke={INK} strokeWidth="2"/>
        {[0, 1, 2].flatMap((r) => [0, 1].map((cc) => <rect key={r + '-' + cc} x={-12 + cc * 14} y={6 + r * 12} width="9" height="7" fill={GOLD}/>))}</g>
    </g>
  </svg>
);
const HEART_D = 'M12 21s-7.5-4.6-9.5-9.3C1.2 8.5 3.3 5 6.8 5c2 0 3.5 1.1 5.2 3 1.7-1.9 3.2-3 5.2-3 3.5 0 5.6 3.5 4.3 6.7C19.5 16.4 12 21 12 21z';
const IGHeart = ({s = 26, fill}) => <svg width={s} height={s} viewBox="0 0 24 24"><path d={HEART_D} fill={fill ?? 'none'} stroke={fill ?? '#111'} strokeWidth="1.9"/></svg>;
const IGBubble = ({s = 26}) => <svg width={s} height={s} viewBox="0 0 24 24"><path d="M20.5 11.5a8.5 8.5 0 1 1-3.3-6.7A8.4 8.4 0 0 1 20.5 11.5zM20.5 20.5l-3.2-1.4" fill="none" stroke="#111" strokeWidth="1.9" strokeLinejoin="round"/></svg>;
const IGSend = ({s = 26}) => <svg width={s} height={s} viewBox="0 0 24 24"><path d="M21 3 3 10.5l7 2.5 2.5 7L21 3zM10 13l5-5" fill="none" stroke="#111" strokeWidth="1.9" strokeLinejoin="round"/></svg>;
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
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot + (1 - s) * 14}deg) scale(${lerp(2.4, 1, s)})`, opacity: clamp(s * 3) * (1 - prog(t, until - 0.2, 0.2)), padding: '8px 30px',
    border: `8px solid ${color}`, borderRadius: 16, color, background: 'rgba(255,255,255,.96)', font: `900 ${size}px ${SANS}`, letterSpacing: 3, whiteSpace: 'nowrap', boxShadow: '0 20px 44px rgba(19,23,24,.25)', zIndex: 30}}>{text}</div>;
};
const Tag = ({t, at, x, y, children, rot = 0, bg = 'white', color = INK, until = 1e9, size = 36, border = true, z = 15}) => {
  if (t < at || t >= until) return null;
  const s = spr(t, at, BOUNCY);
  const o = 1 - prog(t, until - 0.2, 0.2);
  return <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) translateY(${(1 - s) * 40}px) scale(${s})`, opacity: o, padding: '12px 24px', borderRadius: 18, background: bg, color,
    font: `800 ${size}px ${SANS}`, letterSpacing: -0.5, boxShadow: '0 18px 40px rgba(19,23,24,.22)', whiteSpace: 'nowrap', border: border ? `4px solid ${INK}` : 'none', display: 'flex', alignItems: 'center', gap: 12, zIndex: z}}>{children}</div>;
};
// label-maker tape (charming "teardown" labels)
const Tape = ({t, at, x, y, text, rot = -4, bg = INK, color = 'white', size = 30, until = 1e9}) => {
  if (t < at || t >= until) return null;
  const s = spr(t, at, BOUNCY);
  return <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${lerp(1.7, 1, s)})`, opacity: clamp(s * 3) * (1 - prog(t, until - 0.2, 0.2)), padding: '10px 22px', background: bg, color,
    font: `800 ${size}px ${MONO}`, letterSpacing: 5, textShadow: '0 1px 0 rgba(255,255,255,.25)', boxShadow: '0 12px 26px rgba(19,23,24,.3)', borderRadius: 6, whiteSpace: 'nowrap', zIndex: 20}}>{text}</div>;
};
// hand-drawn marker strokes (SVG path drawn on)
const Stroke = ({t, at, d, color = GOLD, w = 10, dur = 0.35}) => {
  const p = prog(t, at, dur, Easing.out(Easing.cubic));
  if (p <= 0) return null;
  return <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p}/>;
};
const ellipseD = (cx, cy, rx, ry) => `M ${cx + rx * 0.2} ${cy - ry} C ${cx + rx * 1.15} ${cy - ry} ${cx + rx * 1.05} ${cy + ry} ${cx} ${cy + ry} C ${cx - rx * 1.1} ${cy + ry} ${cx - rx * 1.1} ${cy - ry * 0.95} ${cx + rx * 0.05} ${cy - ry * 1.08} L ${cx + rx * 0.45} ${cy - ry * 0.9}`;
const Pill = ({t, at, x = 540, y, children, until = 1e9, size = 40}) => {
  if (t < at || t >= until) return null;
  const s = spr(t, at, BOUNCY);
  const o = 1 - prog(t, until - 0.2, 0.2);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${s})`, opacity: o, padding: '12px 30px', borderRadius: 999, background: 'white', border: `5px solid ${INK}`,
    boxShadow: '0 16px 34px rgba(19,23,24,.15)', whiteSpace: 'nowrap', font: `900 ${size}px ${SANS}`, color: INK, letterSpacing: -0.5, zIndex: 16, display: 'flex', alignItems: 'center', gap: 14}}>{children}</div>;
};
// full-bleed photo with a slow Ken Burns move
const Photo = ({src, t, t0, t1, pos = '50% 50%', z = [1.12, 1.0], drift = [0, -24], flip, style}) => {
  const u = clamp((t - t0) / Math.max(0.1, t1 - t0));
  return <Img src={staticFile(src)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos,
    transform: `translate(${drift[0] * u}px, ${drift[1] * u}px) scale(${lerp(z[0], z[1], u)})${flip ? ' scaleX(-1)' : ''}`, ...style}}/>;
};

// ===================== 1. COLD OPEN: their homepage ads sell every city… except Uganda =====================
const COLD = [
  {f: 'london.webp', city: 'London', cue: 'london0'}, {f: 'mumbai.webp', city: 'Mumbai', cue: 'mumbai0'}, {f: 'lagos.webp', city: 'Lagos', cue: 'lagos0'},
  {f: 'accra.webp', city: 'Accra', k: 0}, {f: 'kigali.webp', city: 'Kigali', k: 1},
];
const TW = 470, TH = 157;
const GRID = [[50, 640], [560, 640], [50, 860], [560, 860], [50, 1080]];
const SLOT = [560, 1080];
const Banner = ({f, w = 1000, h = 333, br = 24, bw = 5}) => (
  <div style={{position: 'relative', width: w, height: h, borderRadius: br, overflow: 'hidden', border: `${bw}px solid ${INK}`, boxShadow: '0 24px 50px rgba(19,23,24,.25)', background: INK, boxSizing: 'border-box'}}>
    <Img src={staticFile(AD(f))} style={{width: '100%', height: '100%', objectFit: 'cover'}}/>
  </div>
);
const Cold = ({t}) => {
  if (t < SH.cold - 0.05 || t >= SH.table + 0.05) return null;
  const toGrid = spr(t, T.everywhere - 0.15, SOFT);
  const push = prog(t, SH.table - 0.36, 0.3, Easing.in(Easing.cubic));
  const ox = SLOT[0] + TW / 2, oy = SLOT[1] + TH / 2;
  const urlIn = spr(t, T.london0 - 0.32, BOUNCY);
  const dimP = prog(t, T.exceptUg - 0.1, 0.3);
  const logoIn = spr(t, SH.cold + 0.05, SOFT), logoOut = prog(t, T.london0 - 0.4, 0.3, Easing.in(Easing.cubic));
  return (
    <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + push * 0.05})`, transformOrigin: `${ox}px ${oy}px`, opacity: 1 - push, filter: push > 0 ? `blur(${push * 12}px)` : undefined}}>
      {logoOut < 1 && <div style={{position: 'absolute', left: 140, top: 700, width: 800, height: 400, transform: `translateY(${(1 - logoIn) * 500 - logoOut * 300}px) scale(${lerp(0.9, 1, logoIn) * (1 - logoOut * 0.6)})`, opacity: clamp(logoIn * 2) * (1 - logoOut)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 44, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.2)', display: 'grid', placeItems: 'center'}}>
          <div style={{textAlign: 'center'}}><Logo w={620}/>
            <div style={{marginTop: 30, font: `800 24px ${MONO}`, color: GREY, letterSpacing: 4}}>ADVERTISES<span style={{opacity: Math.floor(t * 3) % 2 ? 0 : 1}}>…</span></div></div>
        </div>
        <Shine t={t} at={SH.cold + 0.2} period={2.2} strength={0.25} radius={44}/>
      </div>}
      <div style={{position: 'absolute', left: 0, right: 0, top: 455, display: 'flex', justifyContent: 'center', transform: `scale(${urlIn})`, opacity: 1 - push}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '10px 26px 10px 12px', borderRadius: 999, background: 'white', border: `5px solid ${INK}`, boxShadow: '0 16px 34px rgba(19,23,24,.15)'}}>
          <div style={{width: 58, height: 58, borderRadius: 29, background: 'white', border: `3px solid ${C.edge}`, display: 'grid', placeItems: 'center'}}><Tail h={36}/></div>
          <div style={{font: `800 34px ${SANS}`, color: INK}}>ugandairlines.com</div>
          <div style={{font: `700 21px ${MONO}`, color: GREY, letterSpacing: 2}}>HOMEPAGE ADS</div>
        </div>
      </div>
      {COLD.map((a, i) => {
        const at = a.cue ? T[a.cue] - 0.14 : T.everywhere + 0.05 + a.k * 0.14;
        if (t < at) return null;
        const s = spr(t, at, {damping: 14, stiffness: 190, mass: 0.7});
        const newer = COLD.slice(i + 1).filter((b) => b.cue && t >= T[b.cue] - 0.14).length;
        const deckSc = 1 - newer * 0.08, deckY = 700 - newer * 74;
        const [gx, gy] = GRID[i];
        const scl = lerp(deckSc, TW / 1000, toGrid);
        const x = lerp(40 + 500 * (1 - deckSc), gx, toGrid), y = lerp(deckY, gy, toGrid);
        return (
          <React.Fragment key={a.f}>
            <div style={{position: 'absolute', left: x, top: y, width: 1000, height: 333, transform: `translateX(${a.cue ? (1 - s) * 1150 : 0}px) scale(${scl}) rotate(${a.cue ? (1 - s) * 7 : 0}deg)`, transformOrigin: 'top left',
              opacity: (a.cue ? 1 : clamp(s * 2)) * lerp(1, 0.45, dimP), zIndex: i}}>
              <Banner f={a.f} bw={lerp(5, 9, toGrid)}/>
            </div>
            {toGrid > 0.4 && <div style={{position: 'absolute', left: gx, top: gy + TH + 10, display: 'flex', alignItems: 'center', gap: 10, font: `900 30px ${SANS}`, color: INK,
              opacity: clamp((toGrid - 0.4) * 2.5) * (a.cue ? 1 : clamp(s * 2)) * lerp(1, 0.45, dimP)}}><Check size={32}/>{a.city}</div>}
          </React.Fragment>
        );
      })}
      {t >= T.exceptUg - 0.12 && (() => {
        const s = spr(t, T.exceptUg - 0.12, BOUNCY);
        return (
          <>
            <div style={{position: 'absolute', left: SLOT[0], top: SLOT[1], width: TW, height: TH, transform: `scale(${s}) rotate(${(1 - s) * 8}deg)`, borderRadius: 14, border: `6px dashed ${RED}`, background: '#FFF8DA',
              display: 'grid', placeItems: 'center', zIndex: 9, boxSizing: 'border-box'}}>
              <div style={{textAlign: 'center'}}><div style={{display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center', font: `900 38px ${SANS}`, color: INK}}><Tail h={38}/>Uganda</div>
                <div style={{font: `700 19px ${MONO}`, color: RED, marginTop: 6, letterSpacing: 2}}>NOT PICTURED</div></div>
            </div>
            <div style={{position: 'absolute', left: SLOT[0], top: SLOT[1] + TH + 10, display: 'flex', alignItems: 'center', gap: 10, font: `900 30px ${SANS}`, color: RED, transform: `scale(${s})`, transformOrigin: 'left top'}}><Cross size={32}/>Uganda</div>
          </>
        );
      })()}
    </div>
  );
};

// ===================== 2. HOOK: the wall carousel lands on the brand =====================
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
  return (
    <div style={{position: 'absolute', inset: 0, perspective, perspectiveOrigin: `540px ${cy}px`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d'}}>
        {ribs}
        {items.map(({card, i, a}) => {
          const edge = Math.abs(a) / 86;
          const face = (
            <div style={{position: 'absolute', inset: 0, borderRadius: 30, overflow: 'hidden', border: `5px solid ${INK}`, boxSizing: 'border-box', background: '#DDE1E8'}}>
              {card.render()}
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
    <div style={{position: 'absolute', left: 22, top: 24, padding: '8px 16px', borderRadius: 999, background: 'rgba(0,0,0,.45)', font: `800 19px ${SANS}`, color: 'white', letterSpacing: 1}}>
      <span style={{color: GOLD}}>●</span> {ep} · IF I RAN THEIR CAMPAIGNS</div>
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
    <div style={{position: 'absolute', left: 22, top: 26, padding: '9px 18px', borderRadius: 999, background: 'rgba(0,0,0,.5)', font: `800 20px ${SANS}`, color: 'white', letterSpacing: 1}}>
      <span style={{color: GOLD}}>●</span> EP 3 · IF I RAN THEIR CAMPAIGNS</div>
    <div style={{position: 'absolute', left: 22, right: 22, bottom: 26, padding: '22px 20px', borderRadius: 26, background: 'white', boxShadow: '0 16px 34px rgba(0,0,0,.3)'}}>
      <Logo w={420}/>
    </div>
  </div>
);
const PhotoCard = (img, pos = '50% 50%') => () => <div style={{position: 'absolute', inset: 0}}><Img src={staticFile(img)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}}/></div>;
const WALL = [
  {render: UAFace},
  {render: BrandCard({name: 'Ryanair', ep: 'EP 1', color: '#073590', img: 'projects/ryanair-paid-ads-01/img/plane-landing.png', logo: 'logos/ryanair.svg'})},
  {render: PhotoCard(IMG.g3, '50% 35%')},
  {render: BrandCard({name: 'Monzo', ep: 'EP 2', color: '#14233C', img: 'projects/monzo-paid-ads-01/photos/05-chiringuito-passeig-de-la-ribera-sitges.jpg', logo: 'logos/monzo.svg'})},
  {render: PhotoCard(IMG.falls)},
  {render: BrandCard({name: 'Nike', ep: 'EP ?', color: '#222222'})},
  {render: PhotoCard(IMG.luwum)},
  {render: BrandCard({name: 'Spotify', ep: 'EP ?', color: '#1DB954'})},
  {render: PhotoCard(IMG.crj3)},
  {render: BrandCard({name: 'Netflix', ep: 'EP ?', color: '#B20710'})},
  {render: PhotoCard(IMG.cassava)},
  {render: BrandCard({name: 'IKEA', ep: 'EP ?', color: '#0058A3'})},
  {render: BrandCard({name: 'Airbnb', ep: 'EP ?', color: '#FF5A5F'})},
  {render: BrandCard({name: 'Duolingo', ep: 'EP ?', color: '#3E9F02'})},
];
const FLICK = [['Ryanair', '#073590'], ['Monzo', '#FF4F40'], ['Nike', '#111111'], ['Spotify', '#1DB954'], ['Netflix', '#E50914'], ['Airbnb', '#FF5A5F'], ['IKEA', '#0058A3'], ['Duolingo', '#58CC02']];
const FC = {x: 540, y: 1030, w: 520, h: 900};
const Opener = ({t}) => {
  const inP = 1;
  const out = prog(t, SH.hist - 0.3, 0.3, Easing.in(Easing.cubic));
  if (out >= 1) return null;
  const u = clamp((t - T.spin) / (T.land0 - T.spin));
  const eased = 1 - Math.pow(1 - u, 3);
  const settle = t > T.land0 ? spring({frame: (t - T.land0) * 30, fps: 30, config: {damping: 10, stiffness: 140, mass: 0.6}}) : 1;
  const angle = t < T.spin ? (t - SH.hook) * 9 : (T.spin - SH.hook) * 9 + 600 * eased + (t > T.land0 ? (1 - settle) * 16 : 0);
  const landed = t >= T.land0;
  const [fname, fcol] = FLICK[Math.floor(20 * eased) % FLICK.length];
  const flickBlur = !landed && t >= T.spin ? Math.max(0, 7 * (1 - eased)) : 0;
  const hit = landed ? spr(t, T.land0, BOUNCY) : 0;
  const cardScale = (landed ? lerp(1.08, 1, hit) : 1) * (1 - out * 0.12);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: inP * (1 - out), transform: `scale(${lerp(0.95, 1, inP)})`, transformOrigin: '540px 1000px', filter: inP < 1 || out > 0 ? `blur(${(1 - inP) * 14 + out * 12}px)` : undefined}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${1 - out * 0.05})`, transformOrigin: '540px 1010px'}}>
        <WallLight cards={WALL} angle={angle}/>
      </div>
      <div style={{position: 'absolute', inset: 0}}>
        <FloorShadow x={540} y={FC.y + FC.h / 2 + 40} w={560} a={0.25 * (1 - out)}/>
        <FrontCard t={t} at={0} x={FC.x} y={FC.y} w={FC.w} h={FC.h} outline={INK} scale={cardScale}
          pill={<span style={{font: `900 70px ${SANS}`, color: INK, letterSpacing: -1}}>EP <span style={{color: RED}}>{landed ? '3' : '?'}</span></span>}>
          {!landed ? (
            <div style={{position: 'absolute', inset: 0, background: t < T.spin ? '#FFF8DA' : fcol, display: 'grid', placeItems: 'center'}}>
              {t < T.spin ? <div style={{textAlign: 'center'}}>
                  <div style={{width: 160, height: 160, margin: '0 auto', borderRadius: 80, border: `7px solid ${INK}`, display: 'grid', placeItems: 'center', font: `500 120px ${SANS}`, color: INK,
                    transform: `rotate(${Math.sin(t * 2.4) * 8}deg)`}}>?</div>
                  <div style={{marginTop: 34, font: `900 60px ${SANS}`, color: INK, letterSpacing: -1}}>WHICH BRAND?</div>
                  <div style={{marginTop: 12, font: `500 22px ${MONO}`, color: RED, letterSpacing: 3}}>IF I RAN THEIR CAMPAIGNS</div></div>
                : <div style={{font: `900 104px ${SANS}`, color: 'white', letterSpacing: -3, filter: `blur(${flickBlur}px)`, transform: `translateY(${(Math.floor(20 * eased) % 2 ? -1 : 1) * flickBlur * 3}px)`}}>{fname}</div>}
              <div style={{position: 'absolute', inset: 24, borderRadius: 42, border: `5px dashed ${t < T.spin ? hexA(INK, 0.45) : 'rgba(255,255,255,.45)'}`}}/>
            </div>
          ) : <UAFace/>}
          {landed && <Shine t={t} at={T.land0} period={2.4} strength={0.3} radius={54}/>}
        </FrontCard>
        {landed && <div style={{position: 'absolute', left: FC.x - FC.w / 2, top: FC.y - FC.h / 2, width: FC.w, height: FC.h, borderRadius: 64, border: `6px solid ${GOLD}`,
          transform: `scale(${1 + prog(t, T.land0, 0.6) * 0.18})`, opacity: 1 - prog(t, T.land0, 0.6)}}/>}
      </div>
    </div>
  );
};

// ===================== 2b. HISTORY LESSON: the national airline, an 18-year nap =====================
const CraneIntro = ({t}) => {
  if (t < T.national - 0.15 || t >= SH.hist) return null;
  const s = spr(t, T.crane0 - 0.1, BOUNCY);
  const wob = t >= T.crane0 ? Math.sin((t - T.crane0) * 9) * 6 * Math.exp(-(t - T.crane0) * 2.5) : 0;
  const o = 1 - prog(t, SH.hist - 0.3, 0.25);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <Tag t={t} at={T.national - 0.1} x={60} y={1520} rot={-4} bg={GOLD} size={38}>The national airline of Uganda</Tag>
      {t >= T.crane0 - 0.1 && <div style={{position: 'absolute', left: 720, top: 1240, width: 260, height: 260, borderRadius: 130, background: 'white', border: `7px solid ${INK}`, display: 'grid', placeItems: 'center',
        transform: `scale(${s}) rotate(${(1 - s) * -40 + wob}deg)`, boxShadow: '0 30px 60px rgba(19,23,24,.3)', zIndex: 12}}><Tail h={160}/></div>}
      {t >= T.crane0 + 0.1 && <div style={{position: 'absolute', left: 740, top: 1505, transform: `rotate(-4deg) scale(${spr(t, T.crane0 + 0.1, BOUNCY)})`, padding: '8px 18px', borderRadius: 12, background: INK, color: 'white', font: `800 28px ${SANS}`, zIndex: 12}}>The Crane</div>}
    </div>
  );
};
const Timeline = ({t}) => {
  const at0 = SH.hist;
  const out = prog(t, SH.rival - 0.3, 0.35, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const inS = spr(t, at0, SOFT);
  const fill = prog(t, T.y2019 - 0.1, T.eighteen + 0.5 - T.y2019, Easing.inOut(Easing.cubic));
  const A = 200, B = 760, Y = 470;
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
    <div style={{position: 'absolute', left: 60, top: 540, width: 960, height: 820, opacity: 1 - out, filter: out > 0 ? `blur(${out * 10}px)` : undefined, transform: `translateY(${(1 - inS) * 400}px) scale(${lerp(0.9, 1, inS)})`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 44, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.18)'}}/>
      <div style={{position: 'absolute', left: 40, top: 34, font: `800 24px ${MONO}`, color: GREY, letterSpacing: 3}}>QUICK HISTORY LESSON</div>
      <div style={{position: 'absolute', left: 40, top: 78}}><Logo w={420}/></div>
      <div style={{position: 'absolute', left: A, top: Y - 12, width: B - A, height: 24, borderRadius: 12, background: '#EEF0F4', border: `3px solid ${INK}`, overflow: 'hidden'}}>
        <div style={{width: `${fill * 100}%`, height: '100%', backgroundImage: `repeating-linear-gradient(45deg, ${INK} 0 14px, ${GOLD} 14px 28px)`}}/>
      </div>
      {t >= T.eighteen - 0.05 && <div style={{position: 'absolute', left: (A + B) / 2, top: Y - 120, transform: `translate(-50%, -50%) rotate(-3deg) scale(${spr(t, T.eighteen - 0.05, BOUNCY)})`,
        padding: '12px 26px', borderRadius: 999, background: RED, color: 'white', font: `900 40px ${SANS}`, whiteSpace: 'nowrap', boxShadow: '0 14px 30px rgba(19,23,24,.25)'}}>18 years off</div>}
      {node(A, '2001', 'Shut down', T.shut - 0.05, false)}
      {node(B, '2019', 'Back', T.came - 0.05, true)}
      {t >= T.notGap - 0.05 && <div style={{position: 'absolute', left: (A + B) / 2, top: Y + 70, transform: `translate(-50%, 0) scale(${spr(t, T.notGap - 0.05, BOUNCY)})`, font: `800 32px ${MONO}`, color: GREY, whiteSpace: 'nowrap',
        textDecoration: t >= T.nap - 0.4 ? 'line-through' : 'none'}}>a gap year?</div>}
      {t >= T.nap - 0.3 && <div style={{position: 'absolute', left: A + 60, top: Y - 34, width: B - A - 120, height: 68, background: INK, transform: `scaleX(${prog(t, T.nap - 0.3, 0.25, Easing.out(Easing.cubic))})`, transformOrigin: 'left',
        display: 'grid', placeItems: 'center', font: `900 34px ${MONO}`, color: 'white', letterSpacing: 6}}>Z z z z z…</div>}
      <Stamp t={t} at={T.nap + 0.25} x={480} y={720} text="A VERY LONG NAP" color={RED} rot={-5} size={62}/>
    </div>
  );
};

// ===================== 3. TEARDOWN: very functional (a city, a price, nonstop) =====================
// banner shown 560 px tall (scale 0.56 of the 3000×1000 original), shifted 60 px left
const TB = {x: 40, y: 590, w: 1000, h: 560};
const Tear = ({t}) => {
  const at0 = SH.tear;
  const out = prog(t, SH.cold - 0.4, 0.4, Easing.in(Easing.cubic));
  if (t < at0 - 0.05 || out >= 1) return null;
  const inS = spr(t, at0, SOFT);
  const push = 1 + 0.045 * prog(t, at0, SH.cold - at0, Easing.linear);
  const fare = spr(t, T.price - 0.2, SOFT);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `translateY(${-out * 160}px)`}}>
      <Pill t={t} at={at0 + 0.1} y={480} size={34} until={SH.cold}>Their current ads <span style={{font: `700 20px ${MONO}`, color: GREY}}>ugandairlines.com</span></Pill>
      <div style={{position: 'absolute', left: TB.x, top: TB.y, width: TB.w, height: TB.h, transform: `translateY(${(1 - inS) * 700}px) scale(${lerp(0.9, 1, inS)})`, opacity: clamp(inS * 2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 34, overflow: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.3)', background: INK}}>
          <div style={{position: 'absolute', left: -60, top: 0, width: 1680, height: 560, transform: `scale(${push})`, transformOrigin: '330px 230px'}}>
            <Img src={staticFile(AD('london.webp'))} style={{width: 1680, height: 560, display: 'block'}}/>
            <svg width="1680" height="560" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
              <Stroke t={t} at={T.city - 0.1} d={ellipseD(388, 226, 200, 66)} color={GOLD} w={9}/>
              <Stroke t={t} at={T.nonstop - 0.05} d="M 232 318 C 330 312 430 316 520 312" color={RED} w={9} dur={0.4}/>
            </svg>
          </div>
        </div>
        <Tape t={t} at={T.functional - 0.05} x={560} y={-36} text="VERY FUNCTIONAL." rot={4}/>
        <Tape t={t} at={T.city + 0.1} x={560} y={110} text="① A CITY" rot={-3} bg={GOLD} color={INK} size={26}/>
        <Tape t={t} at={T.nonstop + 0.2} x={540} y={300} text="③ NONSTOP" rot={3} bg={RED} size={26}/>
      </div>
      {/* their real promo-fare tile (ugandairlines.com offers page) */}
      {t >= T.price - 0.2 && <div style={{position: 'absolute', left: 40, top: 1200, width: 1000, height: 300, transform: `translateY(${(1 - fare) * 600}px) rotate(${(1 - fare) * -4}deg)`, zIndex: 3}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 30, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 30px 60px rgba(19,23,24,.2)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 18, background: GOLD}}/>
          <div style={{position: 'absolute', left: 50, top: 36, font: `700 20px ${MONO}`, color: GREY, letterSpacing: 2}}>PROMOTIONAL OFFER · FROM ENTEBBE</div>
          <div style={{position: 'absolute', left: 50, top: 80, font: `900 74px ${SANS}`, color: INK, letterSpacing: -2}}>Dar es Salaam</div>
          <div style={{position: 'absolute', left: 50, top: 184, font: `600 30px ${SANS}`, color: '#4B5563'}}>Economy · Book now</div>
          <div style={{position: 'absolute', right: 56, top: 70, textAlign: 'right'}}>
            <div style={{font: `600 28px ${SANS}`, color: GREY}}>from</div>
            <div style={{font: `900 120px/1 ${SANS}`, color: INK, letterSpacing: -4}}>$246</div>
          </div>
          <svg width="1000" height="300" style={{position: 'absolute', left: 0, top: 0}}><Stroke t={t} at={T.price + 0.05} d={ellipseD(820, 170, 175, 78)} color={GOLD} w={9}/></svg>
          <div style={{position: 'absolute', right: 20, bottom: 10, font: `600 14px ${MONO}`, color: '#9AA1AD'}}>Source: ugandairlines.com/offers</div>
        </div>
        <Tape t={t} at={T.price + 0.2} x={560} y={-30} text="② A PRICE" rot={-4} bg={GOLD} color={INK} size={26}/>
      </div>}
    </div>
  );
};

// ===================== 4. They don't sell seats. They sell a feeling. =====================
const SeatFeeling = ({t}) => {
  const at0 = SH.rival;
  const out = prog(t, T.emirates - 0.35, 0.3, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const inS = spr(t, at0, SOFT);
  const flip = spr(t, T.feeling - 0.25, {damping: 13, stiffness: 110, mass: 0.9});
  const ry = t >= T.feeling - 0.25 ? flip * 180 : 0;
  const face = {position: 'absolute', inset: 0, borderRadius: 40, overflow: 'hidden', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.25)'};
  const X = 190, Y = 560, W = 700, H = 880;
  return (
    <div style={{position: 'absolute', left: X, top: Y, width: W, height: H, perspective: 2000, transform: `translateY(${(1 - inS) * 700}px) scale(${lerp(0.85, 1, inS) * (1 - out * 0.4)})`, opacity: clamp(inS * 2) * (1 - out)}}>
      <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${ry}deg)`}}>
        <div style={{...face, background: 'white'}}>
          <div style={{position: 'absolute', left: 40, top: 36, font: `800 24px ${MONO}`, color: GREY, letterSpacing: 3}}>SEAT 23B · ECONOMY</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 140, display: 'flex', justifyContent: 'center'}}><SeatIcon size={460}/></div>
          <div style={{position: 'absolute', left: 40, bottom: 40, font: `900 64px ${SANS}`, color: INK, letterSpacing: -2}}>A seat.</div>
          <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
            <Stroke t={t} at={T.seats - 0.05} d={`M 120 160 L ${W - 120} ${H - 200}`} color={RED} w={22} dur={0.2}/>
            <Stroke t={t} at={T.seats + 0.12} d={`M ${W - 120} 160 L 120 ${H - 200}`} color={RED} w={22} dur={0.2}/>
          </svg>
        </div>
        <div style={{...face, transform: 'rotateY(180deg)', background: `linear-gradient(160deg, ${GOLD} 0%, #FF9A3D 55%, ${RED} 120%)`}}>
          <div style={{position: 'absolute', left: 40, top: 36, font: `800 24px ${MONO}`, color: hexA(INK, 0.6), letterSpacing: 3}}>WHAT THEY ACTUALLY SELL</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', font: `italic 400 150px/1 ${SERIF}`, color: 'white', textShadow: '0 10px 40px rgba(122,14,20,.35)'}}>a feeling.</div>
          {t >= T.vp0 - 0.15 && <div style={{position: 'absolute', left: 40, right: 40, bottom: 44, textAlign: 'center', transform: `scale(${spr(t, T.vp0 - 0.15, BOUNCY)})`}}>
            <span style={{display: 'inline-block', padding: '12px 26px', borderRadius: 16, background: 'white', border: `5px solid ${INK}`, font: `900 46px ${SANS}`, color: INK, letterSpacing: -1}}>a value proposition</span></div>}
          {[[140, 220, 70], [560, 200, 50], [600, 620, 80], [120, 640, 46], [350, 140, 34], [380, 720, 40]].map(([x, y, s], i) => (
            <div key={i} style={{position: 'absolute', left: x - s / 2, top: y - s / 2, transform: `scale(${(0.7 + 0.3 * Math.sin((t + i) * 5)) * flip}) rotate(${t * 40 + i * 30}deg)`}}><Star size={s} color="white"/></div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ===================== 5. Value propositions: each rival's promise, shown inside its real cabin → chips → (later) the table header =====================
const BIG = {x: 140, y: 560, w: 800, h: 960};
const UABIG = {x: 110, y: 600, w: 860, h: 700};
const CHIP = (i) => ({x: 30 + i * 258, y: 438, w: 240, h: 130});
const HEAD = (i) => ({x: 346 + i * 175, y: 470, w: 163, h: 132});
const TABLE_AT = SH.table - 0.1;
const UA_CHIP_AT = T.vp1 + 0.75;
const CHIPS_OUT = SH.tear - 0.35;
const rivalChipAt = (i) => (i < 2 ? T[RIVALS[i + 1].cue] - 0.12 : SH.slogan + 0.05);
// one rival card: brand header (logo + typed tagline) / the real cabin (blur swaps + feature tags) / "which means…"
const RivalBig = ({r, i, t}) => {
  const lineAt = T[r.lineCue] - 0.05;
  const k = r.shots.reduce((acc, sh, j) => (t >= T[sh.at] - 0.1 ? j : acc), 0);
  const cur = r.shots[k], prev = r.shots[k - 1];
  const swapP = k > 0 ? prog(t, T[cur.at] - 0.1, 0.22) : 1;
  const nextAt = r.shots[k + 1] ? T[r.shots[k + 1].at] : rivalChipAt(i);
  const meanAt = T[r.meanCue] - 0.05;
  const PH_Y = 250, PH_H = 520;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: BIG.w, height: BIG.h, background: 'white'}}>
      {/* header */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: PH_Y, background: `linear-gradient(160deg, ${r.color}, ${r.deep})`}}>
        <div style={{position: 'absolute', left: 36, top: 30, display: 'flex', alignItems: 'center', gap: 18}}>
          <Mask src={r.logo} size={84} w={130}/>
          <div style={{font: `700 22px ${MONO}`, color: 'rgba(255,255,255,.8)', letterSpacing: 3}}>{r.name.toUpperCase()} SAYS</div>
        </div>
        <div style={{position: 'absolute', left: 36, right: 36, top: 132, font: `900 ${r.line.length > 14 ? 60 : 78}px/1 ${SANS}`, color: 'white', letterSpacing: -2}}>
          {typed(t, lineAt, lineAt + 0.5, r.line)}{t >= lineAt && t < lineAt + 0.8 && Math.floor(t * 4) % 2 ? '|' : ''}</div>
      </div>
      {/* the cabin */}
      <div style={{position: 'absolute', left: 0, right: 0, top: PH_Y, height: PH_H, overflow: 'hidden', background: INK, borderTop: `5px solid ${INK}`, borderBottom: `5px solid ${INK}`}}>
        {prev && swapP < 1 && <Photo src={prev.img} t={t} t0={T[prev.at] - 0.1} t1={T[cur.at]} pos={prev.pos} z={[1.12, 1.02]}/>}
        <div style={{position: 'absolute', inset: 0, opacity: swapP, filter: swapP < 1 ? `blur(${(1 - swapP) * 12}px)` : undefined}}>
          <Photo src={cur.img} t={t} t0={T[cur.at] - 0.1} t1={nextAt} pos={cur.pos} z={[1.12, 1.02]} drift={[k % 2 ? 24 : -24, 0]}/>
        </div>
        <div style={{position: 'absolute', left: 20, top: 18, padding: '6px 14px', borderRadius: 999, background: 'rgba(19,23,24,.6)', font: `700 18px ${MONO}`, color: 'white', letterSpacing: 2}}>INSIDE THE CABIN</div>
        <div style={{position: 'absolute', left: 22, bottom: 22, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 10}}>
          {r.tags.map(([lab, cue], j) => t >= T[cue] - 0.08 && (
            <div key={j} style={{padding: '10px 18px', borderRadius: 14, background: 'white', border: `4px solid ${INK}`, font: `900 30px ${SANS}`, color: INK, display: 'flex', alignItems: 'center', gap: 10,
              transform: `scale(${spr(t, T[cue] - 0.08, BOUNCY)}) rotate(${j % 2 ? 2 : -2}deg)`, transformOrigin: 'left center', boxShadow: '0 12px 26px rgba(0,0,0,.3)'}}><Check size={30}/>{lab}</div>
          ))}
        </div>
        {i === 0 && <Sparkles t={t} at={T.luxurious - 0.1} pts={[[640, 80, 54], [720, 220, 34], [560, 140, 26]]}/>}
        {i === 2 && t >= T.dutch - 0.1 && <>
          <div style={{position: 'absolute', right: 230, top: 90, transform: `scale(${spr(t, T.dutch - 0.1, BOUNCY)}) rotate(-8deg)`}}><Tulip h={170}/></div>
          <div style={{position: 'absolute', right: 30, top: 150, transform: `scale(${spr(t, T.dutch, BOUNCY)}) rotate(4deg)`}}><Bike w={210}/></div>
        </>}
      </div>
      {/* which means… */}
      <div style={{position: 'absolute', left: 36, right: 36, top: PH_Y + PH_H + 26}}>
        <div style={{font: `800 20px ${MONO}`, color: GREY, letterSpacing: 3, opacity: t >= meanAt - 0.2 ? 1 : 0.35}}>WHICH MEANS</div>
        <div style={{marginTop: 10, display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{font: `italic 400 56px/1.04 ${SERIF}`, color: INK}}>
            <span style={{background: t >= meanAt ? `linear-gradient(transparent 58%, ${hexA(r.color, 0.25)} 58%)` : 'none'}}>{typed(t, meanAt, meanAt + 0.7, r.mean)}</span></div>
          {i === 1 && t >= T.world - 0.1 && <div style={{transform: `scale(${spr(t, T.world - 0.1, BOUNCY)})`}}><Globe t={t} size={84} color={r.color}/></div>}
        </div>
      </div>
      {i === 0 && <Shine t={t} at={T.luxurious} period={1.8} strength={0.3} radius={0}/>}
    </div>
  );
};
const ChipFace = ({logo, color, word, tail, mHead}) => (
  <div style={{position: 'absolute', inset: 0, background: color, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: lerp(8, 0, mHead)}}>
    {tail ? <Tail h={lerp(46, 62, mHead)}/> : <Mask src={logo} size={lerp(46, 64, mHead)} w={lerp(110, 120, mHead)}/>}
    <div style={{font: `900 22px/1.05 ${SANS}`, color: tail ? INK : 'white', textAlign: 'center', padding: '0 10px', opacity: 1 - mHead, maxHeight: lerp(60, 0, mHead), overflow: 'hidden'}}>{word}</div>
  </div>
);
// chips leave before the teardown and come back as the table header at "Here's the thing"
const chipState = (t, i) => {
  if (t >= TABLE_AT) { const e = spr(t, TABLE_AT + i * 0.06, BOUNCY); return {head: 1, o: clamp(e * 2), s: lerp(0.5, 1, e), dy: 0, blur: 0}; }
  const x = prog(t, CHIPS_OUT, 0.3, Easing.in(Easing.cubic));
  return {head: 0, o: 1 - x, s: 1, dy: -x * 140, blur: x * 10};
};
const Lineup = ({t}) => {
  if (t < T.emirates - 0.2) return null;
  if (t >= CHIPS_OUT + 0.3 && t < TABLE_AT) return null;
  const els = [];
  RIVALS.forEach((r, i) => {
    const at = T[r.cue] - 0.12;
    if (t < at) return;
    const inS = spr(t, at, {damping: 14, stiffness: 150, mass: 0.8});
    const m1 = spr(t, rivalChipAt(i), SOFT);
    const st = chipState(t, i);
    const rect = st.head ? HEAD(i) : lerpR(BIG, CHIP(i), m1);
    const bigO = st.head ? 0 : 1 - clamp(m1 * 2.5);
    els.push(
      <div key={r.name} style={{position: 'absolute', left: rect.x, top: rect.y, width: rect.w, height: rect.h, transform: `translateY(${(1 - inS) * 900 + st.dy}px) rotate(${(1 - inS) * 8 * (1 - m1)}deg) scale(${st.s})`,
        opacity: st.o, filter: st.blur > 0.05 ? `blur(${st.blur}px)` : undefined, zIndex: 10 + i}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: lerp(44, 24, m1), overflow: 'hidden', border: `${lerp(6, 4, m1)}px solid ${INK}`, boxShadow: m1 < 0.5 ? '0 40px 90px rgba(19,23,24,.3)' : '0 12px 26px rgba(19,23,24,.18)', background: r.color}}>
          {bigO > 0 && <div style={{position: 'absolute', left: 0, top: 0, width: BIG.w, height: BIG.h, opacity: bigO, transform: `scale(${rect.w / BIG.w})`, transformOrigin: 'top left'}}><RivalBig r={r} i={i} t={t}/></div>}
          {(m1 > 0.35 || st.head) && <div style={{position: 'absolute', inset: 0, opacity: st.head ? 1 : clamp((m1 - 0.35) * 2.5)}}><ChipFace logo={r.logo} color={r.color} word={r.line} mHead={st.head}/></div>}
        </div>
      </div>
    );
  });
  // Uganda Airlines: their cabin + their line → a postcard → the 4th chip
  if (t >= SH.slogan) {
    const inS = spr(t, SH.slogan + 0.05, SOFT);
    const m1 = spr(t, UA_CHIP_AT, SOFT);
    const st = chipState(t, 3);
    const rect = st.head ? HEAD(3) : lerpR(UABIG, CHIP(3), m1);
    const flip = spr(t, T.postcard - 0.15, {damping: 13, stiffness: 110, mass: 0.9});
    const ry = t >= T.postcard - 0.15 ? flip * 180 : 0;
    const face = {position: 'absolute', inset: 0, borderRadius: 40, overflow: 'hidden', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', border: `6px solid ${INK}`};
    const slogan = 'Fly the Crane to the Pearl of Africa.';
    const typedS = typed(t, T.fly1 - 0.05, T.africa1 + 0.45, slogan);
    const l1 = typedS.slice(0, 13), l2 = typedS.slice(14);
    const bigO = st.head ? 0 : 1 - clamp(m1 * 2.5);
    els.push(
      <div key="ua" style={{position: 'absolute', left: rect.x, top: rect.y, width: rect.w, height: rect.h, transform: `translateY(${(1 - inS) * 800 + st.dy}px) scale(${st.s})`, opacity: st.o,
        filter: st.blur > 0.05 ? `blur(${st.blur}px)` : undefined, zIndex: 20}}>
        {bigO > 0 && <div style={{position: 'absolute', left: 0, top: 0, width: UABIG.w, height: UABIG.h, transform: `scale(${rect.w / UABIG.w})`, transformOrigin: 'top left', opacity: bigO, perspective: 2000}}>
          <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${ry}deg)`, boxShadow: '0 40px 90px rgba(19,23,24,.25)', borderRadius: 40}}>
            <div style={{...face, background: 'white'}}>
              <div style={{position: 'absolute', left: 36, top: 30, font: `800 22px ${MONO}`, color: GREY, letterSpacing: 3}}>UGANDA AIRLINES SAYS</div>
              <div style={{position: 'absolute', right: 30, top: 18}}><Logo w={330}/></div>
              <div style={{position: 'absolute', left: 30, right: 30, top: 110, height: 290, borderRadius: 26, overflow: 'hidden', border: `4px solid ${INK}`, background: INK}}>
                <Photo src={AD('business.webp')} t={t} t0={SH.slogan} t1={T.postcard} pos="50% 55%" z={[1.12, 1.0]}/>
                <div style={{position: 'absolute', left: 14, top: 12, padding: '5px 12px', borderRadius: 999, background: 'rgba(19,23,24,.6)', font: `700 16px ${MONO}`, color: 'white', letterSpacing: 2}}>INSIDE THE CABIN · UGANDAIRLINES.COM</div>
              </div>
              <div style={{position: 'absolute', left: 50, right: 50, top: 430, font: `italic 400 74px/1.1 ${SERIF}`, color: INK}}>
                {[l1, l2].map((l, k) => <div key={k} style={{position: 'relative', display: 'table', minHeight: 82}}>
                  <span style={{position: 'absolute', left: -8, right: -8, top: '52%', height: '42%', background: GOLD, opacity: 0.85, transform: `scaleX(${l.length ? 1 : 0})`, transformOrigin: 'left', zIndex: 0}}/>
                  <span style={{position: 'relative'}}>{l}</span></div>)}
              </div>
            </div>
            {/* back: a retro postcard */}
            <div style={{...face, transform: 'rotateY(180deg)', background: INK}}>
              <Img src={staticFile(IMG.falls)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 45%'}}/>
              <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,.35), rgba(0,0,0,0) 40%, rgba(0,0,0,.4))'}}/>
              <div style={{position: 'absolute', left: 46, top: 40, font: `italic 400 54px ${SERIF}`, color: 'white', textShadow: '0 4px 14px rgba(0,0,0,.5)'}}>Greetings from</div>
              <div style={{position: 'absolute', left: 40, top: 120, font: `900 112px/0.92 ${SANS}`, color: GOLD, letterSpacing: -3, WebkitTextStroke: `4px ${INK}`, textShadow: `8px 8px 0 ${INK}`}}>THE PEARL<br/>OF AFRICA</div>
              <div style={{position: 'absolute', right: 40, top: 36, width: 120, height: 146, background: 'white', border: `4px dashed ${INK}`, display: 'grid', placeItems: 'center', transform: 'rotate(4deg)'}}><Tail h={70}/></div>
              <div style={{position: 'absolute', left: 46, bottom: 34, font: `700 22px ${MONO}`, color: 'white', letterSpacing: 2}}>MURCHISON FALLS · UGANDA</div>
            </div>
          </div>
        </div>}
        {(m1 > 0.35 || st.head) && <div style={{position: 'absolute', inset: 0, borderRadius: 24, overflow: 'hidden', border: `4px solid ${INK}`, opacity: st.head ? 1 : clamp((m1 - 0.35) * 2.5), boxShadow: '0 12px 26px rgba(19,23,24,.18)'}}>
          <ChipFace tail color="white" word="A postcard." mHead={st.head}/></div>}
      </div>
    );
  }
  return <>{els}</>;
};
const SloganExtras = ({t}) => (
  <>
    <Stamp t={t} at={T.water + 0.4} x={700} y={1000} text="ALL THE SAME." color={GREY} rot={-8} size={64} until={T.butOnly - 0.1}/>
    <Sparkles t={t} at={T.beautiful - 0.15} until={T.postcard - 0.1} pts={[[150, 600, 70], [930, 620, 54], [960, 1260, 76], [110, 1290, 50], [540, 570, 40], [300, 1330, 36], [800, 1320, 44]]}/>
    <Tag t={t} at={T.beautiful - 0.05} x={80} y={1330} rot={-4} bg={GOLD} size={38} until={T.postcard - 0.05}>Beautiful.</Tag>
    <Tag t={t} at={T.poetic - 0.05} x={600} y={1350} rot={4} bg="white" size={38} until={T.postcard - 0.05}>Very poetic.</Tag>
    <Stamp t={t} at={Math.max(T.notP - 0.05, T.postcard + 0.45)} x={540} y={1360} text="NOT A VALUE PROPOSITION." color={RED} rot={-6} size={50} until={UA_CHIP_AT + 0.1}/>
  </>
);

// ===================== 6. The comparison table: everyone ticks every box… except one row =====================
const COLX = (i) => 346 + i * 175 + 81.5;     // column centres (header cells)
const ROWY = (k) => 610 + k * 150;
const ROWS = [
  {lab: 'A plane', cue: 'plane', icon: <Plane size={54} rot={45}/>},
  {lab: 'A seat', cue: 'seat', icon: <SeatIcon size={60}/>},
  {lab: 'A meal', cue: 'meal', icon: <MealIcon size={60}/>},
  {lab: 'A tiny bottle of water', cue: 'water', labAt: 'tiny', icon: <Bottle h={26}/>},
];
const UGCELL = {x: COLX(3), y: ROWY(4) + 75};
const Table = ({t}) => {
  if (t < TABLE_AT) return null;
  const inS = spr(t, TABLE_AT, SOFT);
  const rowU = t >= T.butOnly - 0.15 ? spr(t, T.butOnly - 0.15, BOUNCY) : 0;
  return (
    <div style={{position: 'absolute', inset: 0, zIndex: 5}}>
      <div style={{position: 'absolute', left: 30, top: 458, width: 1020, height: 920, borderRadius: 36, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.18)',
        transform: `translateY(${(1 - inS) * 900}px)`, overflow: 'hidden'}}>
        {/* the UA column glows once the last row lands */}
        <div style={{position: 'absolute', left: 865 - 30 + 8, top: 0, width: 175, bottom: 0, background: hexA(GOLD, 0.35 * rowU)}}/>
        {[0, 1, 2, 3, 4].map((k) => <div key={k} style={{position: 'absolute', left: 0, right: 0, top: ROWY(k) - 458 - 6, height: 2, background: C.line}}/>)}
        {[0, 1, 2, 3].map((k) => <div key={k} style={{position: 'absolute', top: 0, bottom: 0, left: 340 - 30 + k * 175, width: 2, background: C.line}}/>)}
        <div style={{position: 'absolute', left: 30, top: 50, font: `800 22px ${MONO}`, color: GREY, letterSpacing: 3}}>WHAT YOU GET</div>
        <div style={{position: 'absolute', left: 30, top: 86, font: `900 34px ${SANS}`, color: INK}}>Every airline</div>
      </div>
      {ROWS.map((r, k) => {
        const at = T[r.labAt ?? r.cue] - 0.15;
        if (t < at) return null;
        const s = spr(t, at, BOUNCY);
        return (
          <React.Fragment key={k}>
            <div style={{position: 'absolute', left: 60, top: ROWY(k) + 20, width: 270, height: 110, display: 'flex', alignItems: 'center', gap: 16, transform: `translateX(${(1 - s) * -300}px)`, opacity: clamp(s * 2)}}>
              <div style={{width: 64, display: 'grid', placeItems: 'center'}}>{r.icon}</div>
              <div style={{font: `900 ${r.lab.length > 10 ? 28 : 40}px/1.05 ${SANS}`, color: INK, letterSpacing: -1}}>{r.lab}</div>
            </div>
            {[0, 1, 2, 3].map((i) => {
              const a = T[r.cue] - 0.05 + i * 0.07;
              if (t < a) return null;
              return <div key={i} style={{position: 'absolute', left: COLX(i) - 32, top: ROWY(k) + 43, transform: `scale(${spr(t, a, BOUNCY)})`}}><Check size={64}/></div>;
            })}
          </React.Fragment>
        );
      })}
      {/* the one row only one airline can tick */}
      {t >= T.butOnly - 0.15 && <>
        <div style={{position: 'absolute', left: 36, top: ROWY(4) - 4, width: 1008, height: 150, borderRadius: 0, background: hexA(GOLD, 0.55), transform: `scaleX(${rowU})`, transformOrigin: 'left'}}/>
        <div style={{position: 'absolute', left: 60, top: ROWY(4) + 20, width: 270, height: 110, display: 'flex', alignItems: 'center', font: `900 44px ${SANS}`, color: INK, opacity: clamp(rowU * 2)}}>
          {t >= T.ug - 0.07 ? <span style={{display: 'flex', alignItems: 'center', gap: 12}}><Tail h={46}/>Uganda</span>
            : <span style={{font: `900 64px ${SANS}`, letterSpacing: 6, opacity: 0.4 + 0.6 * Math.abs(Math.sin(t * 3))}}>???</span>}</div>
        {[0, 1, 2].map((i) => {
          const a = T.only + 0.05 + i * 0.28;
          if (t < a) return null;
          return <div key={i} style={{position: 'absolute', left: COLX(i) - 32, top: ROWY(4) + 43, transform: `scale(${spr(t, a, BOUNCY)})`}}><Cross size={64}/></div>;
        })}
        {t >= T.has && <div style={{position: 'absolute', left: UGCELL.x - 40, top: UGCELL.y - 40, width: 80, height: 80, borderRadius: 40, border: `5px dashed ${INK}`, display: 'grid', placeItems: 'center',
          font: `900 48px ${SANS}`, color: INK, transform: `scale(${spr(t, T.has, BOUNCY) * (1 + 0.08 * Math.sin((t - T.has) * 6))}) rotate(${(t - T.has) * 40}deg)`}}>?</div>}
      </>}
    </div>
  );
};

// ===================== 7. UGANDA — the word, the flag, the crane =====================
const FILL = [IMG.falls, IMG.cassava, IMG.jinja, IMG.luwum, IMG.g3];
// photos in the gallery card, cut on every "The…"
const MONT = [
  {at: SH.montage, img: IMG.g3, pos: '50% 35%', place: 'BWINDI IMPENETRABLE FOREST', z: [1.14, 1.02]},
  {at: T.the2 - 0.06, img: IMG.jinja, pos: '50% 50%', place: 'JINJA · WHERE THE NILE BEGINS', z: [1.0, 1.1], drift: [-30, 0]},
  {at: T.nile + 0.42, img: IMG.falls, pos: '50% 50%', place: 'MURCHISON FALLS · THE NILE', z: [1.12, 1.02]},
  {at: T.the3 - 0.06, img: IMG.luwum, pos: '50% 50%', place: 'LUWUM STREET · KAMPALA', z: [1.0, 1.1], drift: [30, 0]},
  {at: T.street + 0.55, img: IMG.taxis, pos: '50% 60%', place: 'KAMPALA ROAD', z: [1.1, 1.0]},
  {at: T.the4 - 0.06, img: IMG.cassava, pos: '50% 50%', place: 'A MARKET IN KAMPALA', z: [1.02, 1.12]},
];
// the UGANDA card: focus-pulls out of the table cell, then morphs into the header of the gallery
const UGC = {w: 900, h: 430, cy: 905};
const UG_HEAD = {cy: 545, s: 0.5};
const UgCard = ({t}) => {
  const at = T.ug - 0.07;
  if (t < at || t >= SH.dubai) return null;
  const s = spr(t, at, {damping: 11, stiffness: 190, mass: 0.7});
  const blurIn = 16 * (1 - prog(t, at, 0.22));
  const toHead = spr(t, SH.montage - 0.3, SOFT);
  const out = prog(t, SH.dubai - 0.32, 0.28);
  const k = Math.floor(Math.max(0, t - T.ug) / (toHead > 0.5 ? 0.6 : 0.3)) % FILL.length;
  const sc = lerp(0.6, 1, s) * lerp(1, UG_HEAD.s, toHead);
  const cy = lerp(UGC.cy, UG_HEAD.cy, toHead);
  const sel = prog(t, T.ug + 0.3, 0.25);
  const craneU = prog(t, T.ug + 0.15, 1.6, Easing.inOut(Easing.quad));
  return (
    <>
      <div style={{position: 'absolute', left: 540 - UGC.w / 2, top: cy - UGC.h / 2, width: UGC.w, height: UGC.h, transform: `scale(${sc})`, opacity: clamp(s * 3) * (1 - out),
        filter: blurIn + out > 0.05 ? `blur(${blurIn + out * 12}px)` : undefined, zIndex: 30}}>
        <div style={{position: 'absolute', left: -160, right: -160, top: -160, bottom: -160, borderRadius: '50%', background: `radial-gradient(closest-side, ${hexA(GOLD, 0.6)}, ${hexA(GOLD, 0)})`,
          opacity: lerp(1, 0.25, prog(t, at + 0.4, 1.2)) * (1 - toHead)}}/>
        <div style={{position: 'absolute', inset: 0, borderRadius: 40, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.22)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 38, top: 30, font: `800 22px ${MONO}`, color: GREY, letterSpacing: 3}}>ONLY ONE AIRLINE HAS</div>
          <div style={{position: 'absolute', right: 34, top: 22}}><Tail h={52}/></div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 92, display: 'flex', justifyContent: 'center'}}>
            <div style={{position: 'relative', font: `900 188px/1 ${SANS}`, letterSpacing: -5, whiteSpace: 'nowrap'}}>
              <div style={{color: INK, WebkitTextStroke: `12px ${INK}`, padding: '0 16px', filter: 'drop-shadow(8px 8px 0 #FFD42A)'}}>UGANDA</div>
              <div style={{position: 'absolute', left: 0, top: 0, padding: '0 16px', backgroundImage: `url(${staticFile(FILL[k])})`, backgroundSize: 'cover', backgroundPosition: '50% 50%',
                WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', filter: 'saturate(1.25) contrast(1.08) brightness(1.18)'}}>UGANDA</div>
            </div>
          </div>
          {/* the flag: black, yellow, red (twice), drawn on */}
          {[INK, GOLD, RED, INK, GOLD, RED].map((col, i) => (
            <div key={i} style={{position: 'absolute', left: 0, right: 0, bottom: 72 - i * 12, height: 12, background: col, transform: `scaleX(${prog(t, T.ug + 0.08 + i * 0.05, 0.4, Easing.out(Easing.cubic))})`, transformOrigin: 'left'}}/>
          ))}
        </div>
        {/* selection box with handles around the word (the MR keyword box) */}
        {sel > 0 && <div style={{position: 'absolute', left: 52, top: 82, width: UGC.w - 104, height: 212, borderRadius: 8, border: `4px solid ${RED}`, background: hexA(RED, 0.06), opacity: sel,
          transform: `scale(${lerp(0.94, 1, sel)})`, boxSizing: 'border-box'}}>
          {[{left: -12, top: -12}, {right: -12, bottom: -12}].map((pos, i) => <span key={i} style={{position: 'absolute', width: 22, height: 22, borderRadius: 11, background: RED, border: '3px solid white', ...pos}}/>)}
        </div>}
        {/* preload the letter fills */}
        <div style={{position: 'absolute', width: 1, height: 1, overflow: 'hidden', opacity: 0}}>{FILL.map((f) => <Img key={f} src={staticFile(f)} style={{width: 1, height: 1}}/>)}</div>
      </div>
      {craneU > 0 && craneU < 1 && toHead < 0.1 && <div style={{position: 'absolute', left: lerp(-200, 1160, craneU), top: 560 + Math.sin(craneU * Math.PI * 4) * 16, transform: `rotate(${Math.sin(craneU * Math.PI * 4 + 1) * 6}deg)`,
        width: 150, height: 150, borderRadius: 75, background: 'white', border: `5px solid ${INK}`, display: 'grid', placeItems: 'center', boxShadow: '0 20px 40px rgba(19,23,24,.25)', zIndex: 31}}><Tail h={86}/></div>}
      {t < SH.montage && <div style={{position: 'absolute', left: 0, right: 0, top: 1170, display: 'flex', justifyContent: 'center', opacity: prog(t, T.ug + 0.45, 0.3) * (1 - prog(t, SH.montage - 0.4, 0.25)), zIndex: 30}}>
        <span style={{padding: '10px 26px', borderRadius: 999, background: GOLD, border: `4px solid ${INK}`, font: `800 28px ${MONO}`, color: INK, letterSpacing: 3}}>THE PEARL OF AFRICA</span></div>}
    </>
  );
};
// the gallery card (blur swaps between photos) + the persistent "Only in Uganda" checklist
const GAL = {x: 90, y: 690, w: 900, h: 620};
const Gallery = ({t}) => {
  const at0 = SH.montage - 0.2;
  if (t < at0 || t >= SH.dubai) return null;
  const inS = spr(t, at0, SOFT);
  const out = prog(t, SH.dubai - 0.32, 0.28);
  const k = MONT.reduce((acc, m, i) => (t >= m.at ? i : acc), 0);
  const cur = MONT[k], prev = MONT[k - 1];
  const next = MONT[k + 1];
  const swapP = k > 0 ? prog(t, cur.at, 0.2) : 1;
  const ls = spr(t, cur.at + 0.04, BOUNCY);
  const steps = [
    {label: 'The gorillas', start: T.the1 - 0.3, done: T.gorillas + 0.3, note: 'Bwindi'},
    {label: 'The source of the Nile', start: T.the2 - 0.3, done: T.nile + 0.25, note: 'Jinja'},
    {label: 'The street life', start: T.the3 - 0.3, done: T.street + 0.4, note: 'Kampala'},
    {label: 'The people', start: T.the4 - 0.3, done: T.people + 0.3, note: 'everywhere'},
  ];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, filter: out > 0 ? `blur(${out * 12}px)` : undefined}}>
      <div style={{position: 'absolute', left: GAL.x, top: GAL.y, width: GAL.w, height: GAL.h, transform: `translateY(${(1 - inS) * 800}px) scale(${lerp(0.9, 1, inS)})`, opacity: clamp(inS * 2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 40, overflow: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.28)', background: INK}}>
          {prev && swapP < 1 && <Photo src={prev.img} t={t} t0={prev.at} t1={cur.at} pos={prev.pos} z={prev.z} drift={prev.drift ?? [0, -20]}/>}
          <div style={{position: 'absolute', inset: 0, opacity: swapP, filter: swapP < 1 ? `blur(${(1 - swapP) * 12}px)` : undefined}}>
            <Photo src={cur.img} t={t} t0={cur.at} t1={next ? next.at : SH.dubai} pos={cur.pos} z={cur.z} drift={cur.drift ?? [0, -20]}/>
          </div>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,12,14,0) 60%, rgba(10,12,14,.5) 100%)'}}/>
          <div style={{position: 'absolute', left: 26, bottom: 24, transform: `translateY(${(1 - ls) * 40}px)`, opacity: clamp(ls * 2)}}>
            <span style={{display: 'inline-block', padding: '8px 16px', borderRadius: 10, background: GOLD, border: `3px solid ${INK}`, font: `800 24px ${MONO}`, color: INK, letterSpacing: 2}}>{cur.place}</span></div>
          <div style={{position: 'absolute', right: 26, bottom: 32, display: 'flex', gap: 8}}>{MONT.map((_, i) => <div key={i} style={{width: i === k ? 30 : 10, height: 10, borderRadius: 5, background: i <= k ? 'white' : 'rgba(255,255,255,.45)'}}/>)}</div>
        </div>
      </div>
      <Stepper t={t} at={SH.montage + 0.05} steps={steps} title="Only in Uganda" tag="the destination" y={1350}/>
    </div>
  );
};

// ===================== 8. Dubai had to build its attractions. Uganda woke up like this. =====================
const Dubai = ({t}) => {
  const at0 = SH.dubai;
  const out = prog(t, SH.swap - 0.35, 0.35, Easing.in(Easing.cubic));
  if (t < at0 - 0.05 || out >= 1) return null;
  const a = spr(t, at0 + 0.05, SOFT), b = spr(t, T.ug2 - 0.2, SOFT);
  const jib = lerp(-22, 0, prog(t, T.build - 0.25, 0.7, Easing.inOut(Easing.cubic)));
  const drop = prog(t, T.build + 0.35, 0.9, Easing.inOut(Easing.cubic));
  const card = (y, s, from, children) => (
    <div style={{position: 'absolute', left: 40, top: y, width: 1000, height: 600, transform: `translateX(${(1 - s) * from}px) rotate(${(1 - s) * (from > 0 ? 4 : -4)}deg)`, opacity: clamp(s * 2)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 40, overflow: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 40px 80px rgba(19,23,24,.28)', background: INK}}>{children}</div>
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `translateY(${-out * 140}px)`}}>
      {card(440, a, 1100, <>
        <Photo src={IMG.dubai} t={t} t0={at0} t1={SH.swap} pos="50% 55%" z={[1.08, 1.0]}/>
        <div style={{position: 'absolute', right: 70, top: 40}}><TowerCrane h={420} jib={jib} drop={drop}/></div>
        <div style={{position: 'absolute', left: 30, top: 30, padding: '8px 18px', borderRadius: 999, background: 'white', border: `4px solid ${INK}`, font: `900 30px ${SANS}`, color: INK}}>Dubai</div>
        <Tag t={t} at={T.attractions - 0.05} x={30} y={500} rot={-3} bg={GOLD} size={34}>Some assembly required.</Tag>
      </>)}
      {t >= T.ug2 - 0.2 && card(1080, b, -1100, <>
        <Photo src={IMG.g0} t={t} t0={T.ug2 - 0.2} t1={SH.swap} pos="50% 45%" z={[1.14, 1.0]}/>
        <div style={{position: 'absolute', left: 30, top: 30, padding: '8px 18px', borderRadius: 999, background: 'white', border: `4px solid ${INK}`, display: 'flex', alignItems: 'center', gap: 10, font: `900 30px ${SANS}`, color: INK}}><Tail h={30}/>Uganda</div>
        <Tag t={t} at={T.woke - 0.05} x={30} y={500} rot={3} bg="white" size={34}>No assembly required.</Tag>
        {t >= T.woke && t < T.woke + 1.6 && ['z', 'z', 'Z'].map((z, i) => {
          const u = prog(t, T.woke + i * 0.25, 1.1);
          return <div key={i} style={{position: 'absolute', left: 520 + i * 40 + u * 60, top: 220 - i * 30 - u * 140, font: `900 ${40 + i * 14}px ${SANS}`, color: 'white', opacity: Math.sin(u * Math.PI), textShadow: '0 4px 14px rgba(0,0,0,.5)'}}>{z}</div>;
        })}
      </>)}
    </div>
  );
};

// ===================== 9. Match cut: their banner becomes ours (same slot, different job) =====================
const Swap = ({t}) => {
  const at0 = SH.swap;
  const out = prog(t, SH.camp1 - 0.35, 0.35, Easing.in(Easing.cubic));
  if (t < at0 - 0.05 || out >= 1) return null;
  const inS = spr(t, at0 + 0.05, SOFT);
  const wipe = prog(t, T.start - 0.05, T.destination + 0.35 - T.start, Easing.inOut(Easing.cubic));
  const after = wipe > 0.5;
  const dead = prog(t, T.flight - 0.05, 0.35);
  const hit = spr(t, T.destination + 0.25, BOUNCY);
  const [sx, sy] = shake(t, [T.stop + 0.02], 8);
  const BW = 968, BH = 323;
  // their homepage, mocked as a browser: the banner slot is the hero
  const Field = ({k, v, w}) => <div style={{width: w, padding: '10px 16px', borderRadius: 14, border: `3px solid ${C.edge}`, background: '#F6F7F9'}}>
    <div style={{font: `700 15px ${MONO}`, color: GREY, letterSpacing: 2}}>{k}</div><div style={{font: `800 26px ${SANS}`, color: INK}}>{v}</div></div>;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `translate(${sx}px, ${sy}px) translateY(${-out * 140}px)`}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center', transform: `scale(${spr(t, at0 + 0.1, BOUNCY)})`}}>
        <div style={{padding: '10px 26px', borderRadius: 999, background: after ? GOLD : 'white', border: `5px solid ${INK}`, font: `900 34px ${SANS}`, color: INK}}>{after ? 'Our ad · concept' : 'Their ad · today'}</div>
      </div>
      <div style={{position: 'absolute', left: 30, top: 560, width: 1020, height: 700, transform: `translateY(${(1 - inS) * 800}px) scale(${lerp(0.9, 1, inS)})`, opacity: clamp(inS * 2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 34, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.25)', overflow: 'hidden'}}>
          <div style={{height: 58, background: '#EEF0F4', borderBottom: `2px solid ${C.edge}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px'}}>
            {['#FF5F57', '#FEBC2E', '#28C840'].map((cc) => <div key={cc} style={{width: 16, height: 16, borderRadius: 8, background: cc}}/>)}
            <div style={{marginLeft: 18, flex: 1, height: 34, borderRadius: 17, background: 'white', border: `2px solid ${C.edge}`, display: 'flex', alignItems: 'center', padding: '0 16px', font: `600 19px ${MONO}`, color: '#4B5563'}}>ugandairlines.com</div>
          </div>
          <div style={{height: 82, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px'}}>
            <Logo w={250}/>
            <div style={{display: 'flex', gap: 24, font: `700 21px ${SANS}`, color: '#4B5563'}}>{['Book', 'Manage', 'Experience', 'Offers'].map((x) => <span key={x}>{x}</span>)}</div>
          </div>
          <div style={{position: 'absolute', left: 20, top: 146, width: BW, height: BH, transform: `scale(${lerp(1, 1.03, hit)})`}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 18, overflow: 'hidden', background: INK}}>
              <Img src={staticFile(AD('london.webp'))} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: `grayscale(${dead * 0.85}) brightness(${1 - dead * 0.15})`}}/>
              <Img src={staticFile(IMG.ourBanner)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', clipPath: `inset(0 ${(1 - wipe) * 100}% 0 0)`}}/>
              {wipe > 0 && wipe < 1 && <div style={{position: 'absolute', top: 0, bottom: 0, left: `${wipe * 100}%`, width: 8, marginLeft: -4, background: GOLD, boxShadow: '0 0 24px rgba(255,212,42,.9)'}}>
                <div style={{position: 'absolute', left: -26, top: BH / 2 - 30, width: 60, height: 60, borderRadius: 30, background: GOLD, border: `4px solid ${INK}`, display: 'grid', placeItems: 'center', font: `900 26px ${SANS}`, color: INK}}>↔</div></div>}
              {after && <Shine t={t} at={T.destination + 0.2} period={2.2} strength={0.3} radius={18}/>}
            </div>
            {after && <div style={{position: 'absolute', inset: -10, borderRadius: 26, border: `6px solid ${GOLD}`, opacity: 1 - prog(t, T.destination + 0.25, 0.6), transform: `scale(${1 + prog(t, T.destination + 0.25, 0.6) * 0.06})`}}/>}
          </div>
          <div style={{position: 'absolute', left: 20, right: 20, top: 500, display: 'flex', gap: 14, alignItems: 'stretch'}}>
            <Field k="FROM" v="London (LGW)" w={260}/><Field k="TO" v="Entebbe (EBB)" w={260}/><Field k="DEPART" v="Any date" w={200}/>
            <div style={{flex: 1, borderRadius: 14, background: RED, display: 'grid', placeItems: 'center', font: `900 28px ${SANS}`, color: 'white'}}>Search</div>
          </div>
          <div style={{position: 'absolute', left: 20, right: 20, top: 612, display: 'flex', gap: 14}}>{[0, 1, 2].map((k) => <div key={k} style={{flex: 1, height: 60, borderRadius: 14, background: '#F1F3F6'}}/>)}</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1300, textAlign: 'center'}}>
        {!after ? (t >= T.stop - 0.1 && <div style={{display: 'inline-block', position: 'relative', font: `900 56px ${SANS}`, color: INK, letterSpacing: -1, transform: `scale(${spr(t, T.stop - 0.1, BOUNCY)})`}}>
          Selling: <span style={{color: RED}}>the flight</span>
          <div style={{position: 'absolute', left: -10, right: -10, top: '52%', height: 10, borderRadius: 5, background: RED, transform: `scaleX(${dead})`, transformOrigin: 'left'}}/></div>)
          : <div style={{display: 'inline-block', font: `900 56px ${SANS}`, color: INK, letterSpacing: -1, transform: `scale(${spr(t, T.start + (T.destination - T.start) / 2, BOUNCY)})`}}>
            Selling: <span style={{font: `italic 400 70px ${SERIF}`, background: GOLD, padding: '0 12px', borderRadius: 8}}>the destination</span></div>}
      </div>
      {t >= T.destination + 0.35 && <div style={{position: 'absolute', left: 0, right: 0, top: 1440, textAlign: 'center', ...enter(t, T.destination + 0.35, 0.3, 20)}}>
        <span style={{font: `800 24px ${MONO}`, color: GREY, letterSpacing: 4}}>SAME SLOT · SAME SIZE · DIFFERENT JOB</span></div>}
      {t < SH.camp1 - 0.3 && <HeadCursor t={t} size={120} path={[[960, 1720, T.start - 0.65], [56, 867, T.start - 0.06], [1012, 867, T.destination + 0.35], [1200, 1700, T.destination + 1.0]]} clicks={[T.start - 0.06]}/>}
    </div>
  );
};

// ===================== 10. Two campaigns, placed in the real world =====================
const NumCard = ({t, n, title, sub, x, at, active, dim}) => {
  if (t < at) return null;
  const s = spr(t, at, BOUNCY);
  return (
    <div style={{position: 'absolute', left: x, top: 440, width: 475, height: 150, transform: `scale(${s * (active ? 1.04 : 1)})`, opacity: dim ? 0.45 : 1, zIndex: 6}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 28, background: n === 1 ? GOLD : 'white', border: `5px solid ${INK}`, boxShadow: active ? '0 20px 44px rgba(19,23,24,.25)' : '0 10px 24px rgba(19,23,24,.12)', display: 'flex', alignItems: 'center', gap: 20, padding: '0 24px'}}>
        <div style={{font: `900 74px ${SANS}`, color: n === 1 ? INK : RED, letterSpacing: -3}}>0{n}</div>
        <div><div style={{font: `900 38px/1 ${SANS}`, color: INK, letterSpacing: -1}}>{title}</div><div style={{marginTop: 8, font: `700 20px ${MONO}`, color: hexA(INK, 0.6), letterSpacing: 1}}>{sub}</div></div>
      </div>
    </div>
  );
};
const Campaigns = ({t}) => {
  const at0 = SH.camp1;
  const out = prog(t, SH.map - 0.35, 0.35, Easing.in(Easing.cubic));
  if (t < at0 - 0.05 || out >= 1) return null;
  const on2 = t >= SH.camp2;
  const PW = 470, SCRW = PW - 2 * PW * 0.032, SCRH = PW * 2.05 - 2 * PW * 0.032;
  // campaign 01: Instagram feed ad (phone left, targeting right)
  const f1In = spr(t, T.one1 + 0.2, SOFT), f1Out = prog(t, SH.camp2 - 0.1, 0.4, Easing.in(Easing.cubic));
  const feedScroll = 1 - prog(t, T.one1 + 0.35, 0.8, Easing.out(Easing.cubic));
  const headP1 = clamp((t - (T.locals - 0.25)) / (T.expecting + 0.5 - T.locals + 0.25));
  const liked = t >= T.you1 + 0.05;
  const tap = prog(t, T.you1 + 0.05, 0.7);
  // phone story
  const phIn = spr(t, SH.camp2 + 0.1, SOFT);
  const headP = clamp((t - (T.home - 0.15)) / (T.too + 0.35 - T.home + 0.15));
  const storyP = clamp((t - SH.camp2) / 5.5);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `translateY(${-out * 140}px)`}}>
      <NumCard t={t} n={1} title="Visitors" sub="SELL THE DESTINATION" x={50} at={T.two - 0.05} active={t >= T.one1 - 0.1 && !on2} dim={on2}/>
      <NumCard t={t} n={2} title="Ugandans abroad" sub="SELL HOME" x={555} at={T.two + 0.12} active={on2} dim={t >= T.one1 - 0.1 && !on2}/>
      {t >= T.one1 + 0.2 && f1Out < 1 && <>
        <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${(1 - f1In) * 1200}px) translateX(${-f1Out * 1200}px) rotate(${(1 - f1In) * -6}deg)`, transformOrigin: '300px 1200px'}}>
          <FloorShadow x={285} y={1640} w={480} a={0.25}/>
          <PhoneFrame x={50} y={640} w={PW} tilt={-2}>
            <div style={{position: 'absolute', inset: 0, background: 'white', overflow: 'hidden'}}>
              <div style={{position: 'absolute', left: 22, top: 14, font: `700 15px ${SANS}`, color: INK}}>9:41</div>
              <div style={{position: 'absolute', left: 16, right: 16, top: 44, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <div style={{font: `900 24px ${SANS}`, color: INK, letterSpacing: -0.5}}>Home</div>
                <div style={{display: 'flex', gap: 14}}><IGHeart s={24}/><IGSend s={24}/></div>
              </div>
              <div style={{position: 'absolute', left: 0, right: 0, top: 90, transform: `translateY(${feedScroll * 640}px)`}}>
                <div style={{height: 96, display: 'flex', gap: 12, padding: '4px 12px', borderBottom: '1px solid #EEE'}}>
                  {[IMG.g5, IMG.falls, IMG.luwum, IMG.cassava, IMG.jinja].map((im, k) => <div key={k} style={{width: 66, height: 66, borderRadius: 33, padding: 3, background: 'linear-gradient(45deg,#F9CE34,#EE2A7B,#6228D7)', flex: 'none'}}>
                    <div style={{width: '100%', height: '100%', borderRadius: '50%', overflow: 'hidden', border: '2px solid white', boxSizing: 'border-box'}}><Img src={staticFile(im)} style={{width: '100%', height: '100%', objectFit: 'cover'}}/></div></div>)}
                </div>
                <div style={{height: 52, display: 'flex', alignItems: 'center', gap: 10, padding: '0 12px'}}>
                  <div style={{width: 34, height: 34, borderRadius: 17, border: `2px solid ${C.edge}`, display: 'grid', placeItems: 'center'}}><Tail h={20}/></div>
                  <div><div style={{font: `700 15px ${SANS}`, color: INK}}>ugandaairlines</div><div style={{font: `500 12px ${SANS}`, color: '#777'}}>Sponsored</div></div>
                  <div style={{marginLeft: 'auto', font: `900 16px ${SANS}`, color: INK, letterSpacing: 2}}>···</div>
                </div>
                <div style={{position: 'relative', width: SCRW, height: SCRW * 1.25, overflow: 'hidden'}}>
                  <div style={{width: 1080, height: 1350, transform: `scale(${SCRW / 1080})`, transformOrigin: 'top left'}}><AdMock kind="tourist" w={1080} h={1350} headP={headP1}/></div>
                  {tap > 0 && tap < 1 && <div style={{position: 'absolute', left: SCRW / 2 - 60, top: SCRW * 0.625 - 60, transform: `scale(${lerp(0.4, 1.15, Math.min(1, tap * 3))})`, opacity: 1 - prog(tap, 0.55, 0.45)}}>
                    <svg width="120" height="120" viewBox="0 0 24 24"><path d={HEART_D} fill="white"/></svg></div>}
                </div>
                <div style={{height: 40, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 12px', background: '#EEF4FF', borderBottom: '1px solid #DCE6FF'}}>
                  <span style={{font: `700 15px ${SANS}`, color: '#0866FF'}}>Book now</span><span style={{font: `800 16px ${SANS}`, color: '#0866FF'}}>›</span></div>
                <div style={{height: 44, display: 'flex', alignItems: 'center', gap: 14, padding: '0 12px'}}><IGHeart s={24} fill={liked ? '#ED4956' : undefined}/><IGBubble s={24}/><IGSend s={24}/></div>
                <div style={{padding: '0 12px', font: `700 14px ${SANS}`, color: INK}}>{liked ? '12,409' : '12,408'} likes</div>
                <div style={{padding: '2px 12px', font: `500 14px/1.3 ${SANS}`, color: INK}}><b>ugandaairlines</b> Bwindi called. Fly direct from London.</div>
              </div>
            </div>
          </PhoneFrame>
        </div>
        {t >= T.visitors - 0.1 && <div style={{position: 'absolute', left: 560, top: 660, width: 480, transform: `translateX(${-f1Out * 1200}px) rotate(2deg) scale(${spr(t, T.visitors - 0.1, BOUNCY)})`, transformOrigin: 'right top', zIndex: 7}}>
          <div style={{padding: '22px 24px', borderRadius: 28, background: 'white', border: `4px solid ${INK}`, boxShadow: '0 16px 34px rgba(19,23,24,.15)'}}>
            <div style={{font: `800 20px ${MONO}`, color: GREY, letterSpacing: 3}}>WHO SEES IT</div>
            <div style={{marginTop: 8, font: `900 38px/1.05 ${SANS}`, color: INK, letterSpacing: -1}}>People dreaming of a big trip</div>
            <div style={{marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 10}}>{['Safari', 'Wildlife', 'Adventure travel', 'London', 'Mumbai', 'Johannesburg'].map((x, k) => (
              <div key={x} style={{padding: '6px 16px', borderRadius: 999, background: k < 3 ? GOLD : 'white', border: `3px solid ${INK}`, font: `800 24px ${SANS}`, color: INK, transform: `scale(${spr(t, T.visitors + 0.1 + k * 0.08, BOUNCY)})`}}>{x}</div>))}</div>
            <div style={{marginTop: 16, font: `700 20px ${MONO}`, color: GREY, letterSpacing: 2}}>FORMAT · INSTAGRAM FEED</div>
          </div>
        </div>}
        {t >= T.you1 + 0.3 && <div style={{position: 'absolute', left: 560, top: 1250, transform: `translateX(${-f1Out * 1200}px) rotate(3deg) scale(${spr(t, T.you1 + 0.3, BOUNCY)})`, transformOrigin: 'left center', zIndex: 8}}>
          <div style={{padding: '18px 26px', borderRadius: '30px 30px 8px 30px', background: 'white', border: `4px solid ${INK}`, boxShadow: '0 16px 34px rgba(19,23,24,.2)', font: `800 32px ${SANS}`, color: INK}}>Wait… direct from London?</div>
          <div style={{marginTop: 8, marginLeft: 12, font: `700 18px ${MONO}`, color: GREY}}>COMMENT · 1s</div>
        </div>}
        <div style={{position: 'absolute', left: 60, top: 1640, font: `700 18px ${MONO}`, color: GREY, letterSpacing: 2, opacity: f1In * (1 - f1Out)}}>INSTAGRAM FEED · CONCEPT</div>
        {f1Out < 0.5 && <HeadCursor t={t} size={110} path={[[1180, 1760, T.locals + 0.2], [285, 1168, T.you1 - 0.14], [285, 1168, T.you1 + 0.3], [-220, 1700, T.you1 + 0.95]]} clicks={[T.you1 - 0.08, T.you1 + 0.08]}/>}
      </>}
      {on2 && <>
        <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${(1 - phIn) * 1200}px) rotate(${(1 - phIn) * 6}deg)`, transformOrigin: '540px 1200px'}}>
          <FloorShadow x={795} y={1640} w={480} a={0.25}/>
          <PhoneFrame x={560} y={640} w={PW} tilt={2}>
            <div style={{position: 'absolute', inset: 0, background: INK}}>
              <div style={{width: 1080, height: 1080 * SCRH / SCRW, transform: `scale(${SCRW / 1080})`, transformOrigin: 'top left'}}><AdMock kind="home" w={1080} h={1080 * SCRH / SCRW} headP={headP}/></div>
              {/* IG story chrome */}
              <div style={{position: 'absolute', left: 12, right: 12, top: 34, display: 'flex', gap: 4}}>{[0, 1, 2].map((k) => <div key={k} style={{flex: 1, height: 3, borderRadius: 2, background: 'rgba(255,255,255,.4)', overflow: 'hidden'}}>
                <div style={{width: `${k === 0 ? storyP * 100 : 0}%`, height: '100%', background: 'white'}}/></div>)}</div>
              <div style={{position: 'absolute', left: 14, top: 46, display: 'flex', alignItems: 'center', gap: 8}}>
                <div style={{width: 30, height: 30, borderRadius: 15, background: 'white', display: 'grid', placeItems: 'center'}}><Tail h={18}/></div>
                <div style={{font: `700 14px ${SANS}`, color: 'white'}}>ugandaairlines <span style={{fontWeight: 500, opacity: 0.8}}>· Sponsored</span></div>
              </div>
            </div>
          </PhoneFrame>
        </div>
        {/* hearts + a reply */}
        {t >= T.too - 0.1 && [0, 1, 2, 3, 4, 5].map((k) => {
          const u = prog(t, T.too - 0.1 + k * 0.12, 1.4, Easing.out(Easing.quad));
          return <div key={k} style={{position: 'absolute', left: 440 + (k % 3) * 40 + Math.sin(u * 6 + k) * 20, top: 1560 - u * 560, opacity: Math.sin(u * Math.PI), transform: `scale(${0.8 + (k % 2) * 0.4})`}}>
            <svg width="54" height="54" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.5-9.3C1.2 8.5 3.3 5 6.8 5c2 0 3.5 1.1 5.2 3 1.7-1.9 3.2-3 5.2-3 3.5 0 5.6 3.5 4.3 6.7C19.5 16.4 12 21 12 21z" fill={RED} stroke="white" strokeWidth="1.5"/></svg></div>;
        })}
        {t >= SH.camp2 + 0.5 && <div style={{position: 'absolute', left: 40, top: 660, width: 480, transform: `rotate(-2deg) scale(${spr(t, SH.camp2 + 0.5, BOUNCY)})`, transformOrigin: 'left top', zIndex: 7}}>
          <div style={{padding: '22px 24px', borderRadius: 28, background: 'white', border: `4px solid ${INK}`, boxShadow: '0 16px 34px rgba(19,23,24,.15)'}}>
            <div style={{font: `800 20px ${MONO}`, color: GREY, letterSpacing: 3}}>WHO SEES IT</div>
            <div style={{marginTop: 8, font: `900 38px/1.05 ${SANS}`, color: INK, letterSpacing: -1}}>Ugandans living abroad</div>
            <div style={{marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 10}}>{['UK', 'South Africa', 'UAE', 'Kenya', 'USA'].map((x, k) => (
              <div key={x} style={{padding: '6px 16px', borderRadius: 999, background: k % 2 ? 'white' : GOLD, border: `3px solid ${INK}`, font: `800 24px ${SANS}`, color: INK, transform: `scale(${spr(t, SH.camp2 + 0.7 + k * 0.08, BOUNCY)})`}}>{x}</div>))}</div>
            <div style={{marginTop: 16, font: `700 20px ${MONO}`, color: GREY, letterSpacing: 2}}>FORMAT · INSTAGRAM STORIES</div>
          </div>
        </div>}
        {t >= T.too + 0.15 && <div style={{position: 'absolute', left: 50, top: 1210, transform: `rotate(-4deg) scale(${spr(t, T.too + 0.15, BOUNCY)})`, transformOrigin: 'left center', zIndex: 8}}>
          <div style={{padding: '18px 26px', borderRadius: '30px 30px 30px 8px', background: 'white', border: `4px solid ${INK}`, boxShadow: '0 16px 34px rgba(19,23,24,.2)', font: `800 32px ${SANS}`, color: INK}}>Say less. Booking it.</div>
          <div style={{marginTop: 8, marginLeft: 12, font: `700 18px ${MONO}`, color: GREY}}>REPLY · 2s</div>
        </div>}
        <div style={{position: 'absolute', right: 50, top: 1640, font: `700 18px ${MONO}`, color: GREY, letterSpacing: 2, opacity: phIn}}>INSTAGRAM STORY · CONCEPT</div>
      </>}
    </div>
  );
};

// ===================== 11. Direct flights, on a real map (Natural Earth 110m via world-atlas, d3-geo) =====================
// Routes = current Uganda Airlines nonstop destinations from Entebbe (Wikipedia list + July 2026 schedule report, checked 19 Nov 2026).
const CARD = {x: 70, y: 500, w: 940, h: 1110};
const MAP_W = 880, MAP_H = 900;
const EBB_LL = [32.44, 0.04];
const NAMED = [
  {code: 'LGW', name: 'London', ll: [-0.19, 51.15], cue: 'london', lab: [-150, -66]},
  {code: 'BOM', name: 'Mumbai', ll: [72.87, 19.09], cue: 'mumbai', lab: [-120, 26]},
  {code: 'JNB', name: 'Johannesburg', ll: [28.24, -26.14], cue: 'joburg', lab: [26, -22]},
];
const OTHERS = [[3.32, 6.58], [-0.17, 5.61], [36.93, -1.32], [39.6, -4.03], [30.14, -1.97], [29.32, -3.32], [31.6, 4.87], [45.3, 2.01], [39.2, -6.88], [37.07, -3.43], [39.22, -6.22], [28.45, -15.33], [31.09, -17.93]];
const PROJ = geoNaturalEarth1().fitExtent([[30, 40], [MAP_W - 30, MAP_H - 40]], {type: 'MultiPoint', coordinates: [[-14, 55], [76, 55], [76, -30], [-14, -30]]});
const GEO = geoPath(PROJ);
const COUNTRIES = feature(WORLD, WORLD.objects.countries).features.map((f) => ({id: f.id, d: GEO(f)})).filter((f) => f.d);
const arc = (a, b, n = 48) => { const ip = geoInterpolate(a, b); return Array.from({length: n + 1}, (_, i) => PROJ(ip(i / n))); };
const ptsToD = (pts) => 'M ' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ');
const ROUTES = [...NAMED.map((cc) => ({...cc, pts: arc(cc.ll, EBB_LL)})), ...OTHERS.map((ll, i) => ({code: 'o' + i, ll, pts: arc(ll, EBB_LL)}))];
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
  const [ex, ey] = PROJ(EBB_LL);
  const africaAt = T.africa - 0.3;
  const count = Math.round(OTHERS.length * prog(t, africaAt, 0.9));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `scale(${1 - out * 0.15})`, transformOrigin: '540px 1000px'}}>
      <FloorShadow x={540} y={CARD.y + CARD.h + 40} w={900} a={0.2 * inS}/>
      <div style={{position: 'absolute', left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, transform: `translateY(${(1 - inS) * 500}px) rotateX(${(1 - inS) * 18}deg)`, opacity: clamp(inS * 2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 44, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.18)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 34, top: 30, ...enter(t, at0 + 0.1, 0.3, 20)}}><Logo w={440}/></div>
          <div style={{position: 'absolute', right: 34, top: 44, display: 'flex', gap: 10, ...enter(t, at0 + 0.2, 0.3, 20)}}>
            {[['01', GOLD], ['02', 'white']].map(([l, bg]) => <div key={l} style={{padding: '8px 16px', borderRadius: 999, background: bg, border: `3px solid ${INK}`, font: `900 22px ${SANS}`, color: INK}}>CAMPAIGN {l}</div>)}
          </div>
          <div style={{position: 'absolute', left: 30, right: 30, top: 170, bottom: 30, borderRadius: 30, overflow: 'hidden', background: '#EEF3F8', border: `3px solid ${C.edge}`, opacity: prog(t, at0 + 0.15, 0.3)}}>
            <svg width={MAP_W} height={MAP_H} style={{position: 'absolute', left: 0, top: 0}}>
              {COUNTRIES.map((cc) => <path key={cc.id} d={cc.d} fill={cc.id === '800' ? GOLD : '#D9DFE7'} stroke={cc.id === '800' ? INK : '#FFFFFF'} strokeWidth={cc.id === '800' ? 2.5 : 1}/>)}
              {ROUTES.map((r) => {
                const named = r.cue != null;
                const at = named ? T[r.cue] - 0.15 : africaAt + (Number(r.code.slice(1)) * 0.07);
                const p = prog(t, at, named ? 0.7 : 0.5, Easing.inOut(Easing.cubic));
                if (p <= 0) return null;
                return <path key={r.code} d={ptsToD(r.pts)} fill="none" stroke={named ? RED : INK} strokeWidth={named ? 7 : 3.5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} opacity={named ? 1 : 0.75}/>;
              })}
            </svg>
            {OTHERS.map((ll, i) => {
              const at = africaAt + i * 0.07;
              if (t < at) return null;
              const [x, y] = PROJ(ll);
              return <div key={i} style={{position: 'absolute', left: x - 8, top: y - 8, width: 16, height: 16, borderRadius: 8, background: 'white', border: `4px solid ${INK}`, transform: `scale(${spr(t, at, BOUNCY)})`}}/>;
            })}
            {NAMED.map((cc, i) => {
              const at = T[cc.cue] - 0.15;
              if (t < at) return null;
              const [x, y] = PROJ(cc.ll);
              const s = spr(t, at, BOUNCY);
              const pl = prog(t, at, 0.7, Easing.inOut(Easing.cubic));
              const [px, py, ang] = along(ROUTES[i].pts, pl);
              return (
                <React.Fragment key={cc.code}>
                  <div style={{position: 'absolute', left: x - 14, top: y - 14, width: 28, height: 28, borderRadius: 14, background: RED, border: '5px solid white', boxShadow: '0 6px 14px rgba(19,23,24,.3)', transform: `scale(${s})`}}/>
                  <div style={{position: 'absolute', left: x + cc.lab[0], top: y + cc.lab[1], whiteSpace: 'nowrap', padding: '6px 14px', borderRadius: 12, background: 'white', border: `4px solid ${INK}`,
                    font: `900 28px ${SANS}`, color: INK, transform: `scale(${s})`, transformOrigin: 'left top'}}>{cc.name} <span style={{font: `700 18px ${MONO}`, color: GREY}}>{cc.code}</span></div>
                  {pl > 0 && pl < 1 && <div style={{position: 'absolute', left: px, top: py, transform: `translate(-50%, -50%) rotate(${ang}deg)`}}><Plane size={46} color={INK}/></div>}
                </React.Fragment>
              );
            })}
            <div style={{position: 'absolute', left: ex - 24, top: ey - 24, width: 48, height: 48, borderRadius: 24, background: GOLD, border: `6px solid ${INK}`, boxShadow: `0 0 0 ${8 + Math.sin(t * 5) * 5}px ${hexA(GOLD, 0.45)}`}}/>
            <div style={{position: 'absolute', left: ex + 30, top: ey + 4, display: 'flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 12, background: INK, color: 'white', font: `900 28px ${SANS}`, whiteSpace: 'nowrap'}}>
              <Tail h={30}/>Entebbe</div>
            {t >= africaAt && <div style={{position: 'absolute', left: 24, bottom: 24, padding: '10px 18px', borderRadius: 14, background: 'white', border: `4px solid ${INK}`, font: `900 30px ${SANS}`, color: INK,
              transform: `scale(${spr(t, africaAt, BOUNCY)})`, transformOrigin: 'left bottom'}}>+{count} across Africa</div>}
            <div style={{position: 'absolute', right: 20, bottom: 18, font: `600 14px ${MONO}`, color: '#9AA1AD'}}>Map: Natural Earth</div>
          </div>
          <Pill t={t} at={T.direct - 0.05} x={470} y={260} size={44}><Plane size={34} rot={90}/> DIRECT</Pill>
        </div>
      </div>
    </div>
  );
};

// ===================== 12. Ending: the slogan, finally a promise =====================
const TILES = [
  {img: IMG.g5, pos: '40% 40%', x: 40, y: 440, w: 330, h: 250, r: -5},
  {img: IMG.falls, pos: '50% 50%', x: 710, y: 430, w: 330, h: 250, r: 4},
  {img: IMG.luwum, pos: '50% 50%', x: 30, y: 1330, w: 340, h: 260, r: 4},
  {img: IMG.dinner, pos: '50% 60%', x: 720, y: 1340, w: 320, h: 260, r: -4},
];
const PromiseStamp = ({t, x, y}) => {
  const at = T.now - 0.15;
  if (t < at) return null;
  const s = spr(t, at, BOUNCY);
  const kill = prog(t, T.now + 0.3, 0.25);
  const fall = prog(t, T.vp2 - 0.35, 0.55, Easing.in(Easing.cubic));
  const good = t >= T.vp2 + 0.1;
  const gs = spr(t, T.vp2 + 0.1, BOUNCY);
  const col = good ? MINT : RED;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${-6 + (1 - s) * 14}deg) scale(${lerp(2.4, 1, s) * (good ? lerp(1.18, 1, gs) : 1)})`, opacity: clamp(s * 3),
      display: 'flex', alignItems: 'center', padding: '10px 30px', border: `8px solid ${col}`, borderRadius: 16, background: 'rgba(255,255,255,.97)', color: col, font: `900 50px ${SANS}`, letterSpacing: 2,
      whiteSpace: 'nowrap', boxShadow: '0 20px 44px rgba(19,23,24,.25)', zIndex: 30}}>
      <span style={{position: 'relative', display: 'inline-block', width: lerp(136, 0, fall), overflow: 'visible'}}>
        <span style={{display: 'inline-block', transform: `translate(${-fall * 140}px, ${fall * 600}px) rotate(${-fall * 80}deg)`, opacity: 1 - fall, color: RED}}>NOT
          <span style={{position: 'absolute', left: -6, width: 118, top: '50%', height: 8, borderRadius: 5, background: INK, transform: `scaleX(${kill})`, transformOrigin: 'left'}}/></span>
      </span>
      <span>A VALUE PROPOSITION.</span>
      {good && <span style={{marginLeft: 16, transform: `scale(${gs})`, display: 'inline-flex'}}><Check size={52} color={MINT}/></span>}
    </div>
  );
};
const Ending = ({t}) => {
  const at0 = SH.end;
  const ctaOut = prog(t, CTA_AT, 0.35, Easing.in(Easing.cubic));
  if (t < at0 - 0.05 || ctaOut >= 1) return null;
  const inS = spr(t, at0 + 0.05, SOFT);
  const slogan = 'Fly the Crane to the Pearl of Africa.';
  const ty = typed(t, T.fly2 - 0.05, T.pearl2 + 0.7, slogan);
  const l1 = ty.slice(0, 13), l2 = ty.slice(14);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - ctaOut, transform: `translateY(${ctaOut * 80}px)`}}>
      {TILES.map((p, i) => {
        const s = spr(t, at0 + 0.1 + i * 0.08, BOUNCY);
        return <div key={i} style={{position: 'absolute', left: p.x, top: p.y, width: p.w, height: p.h, borderRadius: 26, overflow: 'hidden', border: `5px solid ${INK}`, boxShadow: '0 20px 44px rgba(19,23,24,.25)',
          transform: `scale(${s}) rotate(${p.r + Math.sin(t * 0.8 + i) * 1.2}deg)`}}><Photo src={p.img} t={t} t0={at0} t1={CTA_AT} pos={p.pos} z={[1.1, 1.0]}/></div>;
      })}
      <div style={{position: 'absolute', left: 90, top: 700, width: 900, height: 560, transform: `translateY(${(1 - inS) * 700}px) scale(${lerp(0.9, 1, inS)})`, opacity: clamp(inS * 2), zIndex: 5}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 44, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.3)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 54, display: 'flex', justifyContent: 'center'}}><Logo w={560}/></div>
          <div style={{position: 'absolute', left: 60, right: 60, top: 230, font: `italic 400 80px/1.1 ${SERIF}`, color: INK, textAlign: 'center'}}>
            {[l1, l2].map((l, k) => <div key={k} style={{minHeight: 88}}><span style={{background: l.length ? `linear-gradient(transparent 55%, ${GOLD} 55%, ${GOLD} 92%, transparent 92%)` : 'none', padding: '0 6px'}}>{l}</span></div>)}
          </div>
          <Stripe h={18} style={{position: 'absolute', left: 0, right: 0, bottom: 0}}/>
        </div>
        <Shine t={t} at={T.pearl2} period={2.4} strength={0.25} radius={44}/>
      </div>
      <PromiseStamp t={t} x={540} y={1290}/>
    </div>
  );
};

// ===================== series pill =====================
const SeriesPill = () => {
  const t = useT();
  if (t < 0.2 || t >= CTA_AT) return null;
  const o = 1 - prog(t, CTA_AT - 0.3, 0.3);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 148, display: 'flex', justifyContent: 'center', opacity: o, zIndex: 40}}>
      <div style={{...enter(t, 0.2, 0.35, 10), display: 'flex', alignItems: 'center', gap: 12, padding: '9px 22px 9px 14px', borderRadius: 999, background: 'white', border: `2px solid ${C.edge}`,
        boxShadow: '0 8px 22px rgba(0,0,0,.06)', font: `700 22px ${SANS}`, color: INK, letterSpacing: 1.5}}>
        <span style={{width: 12, height: 12, borderRadius: 6, background: RED, boxShadow: `0 0 0 ${4 + Math.sin(t * 4) * 2}px ${hexA(RED, 0.18)}`}}/>EP 3 <span style={{color: '#9AA1AD'}}>·</span> IF I RAN THEIR CAMPAIGNS</div>
    </div>
  );
};

// ===================== scenes =====================
const S_MAIN = () => {
  const t = useT();
  const [sx, sy] = shake(t, [T.land0, T.crane0 - 0.1, T.nap + 0.25, T.seats - 0.05, T.exceptUg - 0.12, Math.max(T.notP - 0.05, T.postcard + 0.45)], 9);
  // camera: push into the one empty cell before "Uganda."
  const camP = prog(t, T.has + 0.35, SH.ug - T.has - 0.35, Easing.inOut(Easing.cubic));
  const pull = prog(t, SH.ug, 0.3);                       // focus pull: the table blurs back as the UGANDA card comes forward
  const dimP = camP * (1 - pull);
  const [ux, uy] = shake(t, [T.ug - 0.05], 14);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <Cold t={t}/>
      <Opener t={t}/>
      <CraneIntro t={t}/>
      <Timeline t={t}/>
      <Tear t={t}/>
      <SeatFeeling t={t}/>
      {pull < 1 && <div style={{position: 'absolute', inset: 0, transformOrigin: `${UGCELL.x}px ${UGCELL.y}px`, transform: `translate(${(540 - UGCELL.x) * camP}px, ${(960 - UGCELL.y) * camP}px) scale(${(1 + camP * 0.9) * (1 + pull * 0.2)})`,
        opacity: 1 - pull, filter: pull > 0 ? `blur(${pull * 10}px)` : undefined}}>
        <Table t={t}/>
        <Lineup t={t}/>
        <SloganExtras t={t}/>
      </div>}
      {dimP > 0 && <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 540px 960px, rgba(19,23,24,0) 140px, rgba(19,23,24,${0.3 * dimP}) 560px)`, pointerEvents: 'none'}}/>}
      <div style={{position: 'absolute', inset: 0, transform: `translate(${ux}px, ${uy}px)`}}>
        <Gallery t={t}/>
        <UgCard t={t}/>
      </div>
      {/* the badge as cursor: clicks the one empty slot */}
      {t >= SH.cold && t < SH.table && <HeadCursor t={t} size={120} path={[[900, 1760, T.except - 0.25], [SLOT[0] + TW / 2, SLOT[1] + TH / 2, T.exceptUg - 0.14], [SLOT[0] + TW / 2, SLOT[1] + TH / 2, T.exceptUg + 0.35], [1200, 1800, SH.table - 0.35]]} clicks={[T.exceptUg - 0.12]}/>}
    </AbsoluteFill>
  );
};
const S_MAIN2 = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Dubai t={t}/>
      <Swap t={t}/>
      <Campaigns t={t}/>
      <RouteCard t={t}/>
      <Ending t={t}/>
      {t >= CTA_AT && <CommentCTA t={t} at={CTA_AT} keyword="UGANDA" typeAt={CTA_AT + 0.4} sendAt={CTA_AT + 1.1} guideAt={CTA_AT + 1.4} head={[540, 760]}
        guide={{title: ['Uganda Airlines', 'campaign teardown', '+ 2 concepts'], tag: 'THE BREAKDOWN', colors: [GOLD, RED, INK]}}/>}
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
  {from: 0, theme: 'white', Comp: S_MAIN},
  {from: SH.dubai, theme: 'white', enter: 'swap', Comp: S_MAIN2},
  {from: OUTRO, theme: 'white', enter: 'swap', Comp: S_OUTRO},
];
const CAPS_T = CAPS.map((p, i) => ({...p, end: p.end ?? CAPS[i + 1]?.words[0].t}));

// ---------- sound ----------
const CUES = [
  ...stageCues(SCENES),
  // hook: the carousel opens the video
  c('whoosh_soft', 0.05, 0.5), c('pop_1', 0.25, 0.35), c('whoosh_soft', T.spin, 0.8), ...ticks(T.spin + 0.05, T.land0 - 0.04, 24, 'out', 'tick_a', 0.45), c('success', T.land0), c('pop_4', T.land0 + 0.05),
  // history lesson
  c('pop_2', T.national - 0.1, 0.55), c('pop_4', T.crane0 - 0.1, 0.65), c('whoosh', SH.hist, 0.6), c('pop_3', T.shut - 0.05, 0.6), c('pop_3', T.came - 0.05, 0.6), c('success', T.came + 0.1, 0.5),
  ...ticks(T.y2019 - 0.1, T.eighteen + 0.4, 12, 'linear', 'tick_b', 0.35), c('pop_2', T.eighteen - 0.05, 0.6), c('pop_1', T.notGap - 0.05, 0.5), c('marker', T.nap - 0.3, 0.6), c('strike', T.nap + 0.25, 0.8),
  // seat → a feeling → a value proposition
  c('whoosh', SH.rival, 0.6), c('strike', T.seats - 0.05, 0.8), c('whoosh_soft', T.feeling - 0.25, 0.7), c('success', T.feeling + 0.1, 0.5), c('pop_3', T.vp0 - 0.15, 0.6),
  // rivals: tagline types, cabin swaps, feature tags, "which means"
  ...RIVALS.flatMap((r) => [c('whoosh', T[r.cue] - 0.15, 0.55), ...typing(T[r.lineCue] - 0.05, r.line, r.line.length / 0.5, 0.25),
    ...r.shots.slice(1).map((sh) => c('whoosh_soft', T[sh.at] - 0.1, 0.45)), ...r.tags.map(([, cue]) => c('pop_2', T[cue] - 0.08, 0.5)), c('marker', T[r.meanCue] - 0.05, 0.45)]),
  c('success', T.luxurious, 0.4), c('pop_4', T.dutch - 0.08, 0.55),
  // their line → postcard → not a value proposition
  c('whoosh', SH.slogan + 0.05, 0.6), ...typing(T.fly1 - 0.05, 'Fly the Crane to the Pearl of Africa.', 37 / (T.africa1 + 0.5 - T.fly1), 0.3), c('success', T.beautiful - 0.1, 0.45), c('pop_2', T.beautiful - 0.05, 0.5), c('pop_2', T.poetic - 0.05, 0.5),
  c('whoosh_soft', T.postcard - 0.15, 0.7), c('strike', Math.max(T.notP - 0.05, T.postcard + 0.45)), c('whoosh_soft', UA_CHIP_AT, 0.45), c('whoosh', CHIPS_OUT, 0.45),
  // teardown
  c('whoosh', SH.tear - 0.1, 0.6), c('pop_2', SH.tear + 0.1, 0.5), c('pop_3', T.functional - 0.05, 0.6), c('marker', T.city - 0.1, 0.6), c('pop_1', T.city + 0.1, 0.45),
  c('whoosh_soft', T.price - 0.2, 0.6), c('marker', T.price + 0.05, 0.6), c('pop_1', T.price + 0.2, 0.45), c('marker', T.nonstop - 0.05, 0.6), c('pop_1', T.nonstop + 0.2, 0.45),
  // everywhere… except Uganda
  c('whoosh_soft', SH.cold + 0.05, 0.5), c('pop_2', SH.cold + 0.25, 0.5), c('pop_1', T.london0 - 0.32, 0.45), ...COLD.filter((a) => a.cue).flatMap((a) => [c('whoosh_soft', T[a.cue] - 0.2, 0.6), c('pop_3', T[a.cue] - 0.06, 0.6)]),
  c('whoosh', T.everywhere - 0.15, 0.6), c('pop_1', T.everywhere + 0.05, 0.45), c('pop_1', T.everywhere + 0.19, 0.45), ...ticks(T.everywhere + 0.3, T.everywhere + 0.8, 5, 'linear', 'tick_b', 0.35),
  c('alert', T.exceptUg - 0.12, 0.6),
  // table
  c('whoosh', TABLE_AT, 0.6), ...[0, 1, 2, 3].map((i) => c('pop_1', TABLE_AT + i * 0.06, 0.4)), ...ROWS.flatMap((r) => [c('pop_2', T[r.labAt ?? r.cue] - 0.15, 0.5), ...[0, 1, 2, 3].map((i) => c('pop_1', T[r.cue] - 0.05 + i * 0.07, 0.4))]),
  c('whoosh_soft', T.butOnly - 0.15, 0.6), ...[0, 1, 2].map((i) => c('strike', T.only + 0.05 + i * 0.28, 0.4)), c('pop_3', T.has, 0.5),
  // UGANDA (card focus-pulls in, selection box, crane, then the gallery + checklist)
  c('pop_4', T.ug - 0.05), c('success', T.ug + 0.05, 0.6), c('whoosh', T.ug + 0.15, 0.5), c('marker', T.ug + 0.3, 0.5),
  c('whoosh', SH.montage - 0.3, 0.6), ...MONT.slice(1).map((m) => c('whoosh_soft', m.at - 0.05, 0.45)),
  c('click', T.exceptUg - 0.12, 0.6), c('click', T.start - 0.06, 0.6), c('click', T.you1 - 0.08, 0.5), c('click', T.you1 + 0.08, 0.5),
  c('strike', T.water + 0.4, 0.5), ...[0, 1, 2, 3].map((i) => c('pop_2', [T.gorillas + 0.3, T.nile + 0.25, T.street + 0.4, T.people + 0.3][i], 0.5)),
  // Dubai
  c('pop_2', T.dubai, 0.45), c('click', T.build + 0.2, 0.5), c('pop_3', T.attractions - 0.05, 0.55), c('whoosh', T.ug2 - 0.2, 0.55), c('pop_3', T.woke - 0.05, 0.55),
  // swap
  c('pop_2', SH.swap + 0.1, 0.5), c('pop_3', T.stop - 0.1, 0.55), c('strike', T.flight - 0.05), c('whoosh', T.start - 0.05, 0.6), c('success', T.destination + 0.25, 0.6), c('pop_1', T.destination + 0.35, 0.4),
  // campaigns
  c('pop_3', T.two - 0.05, 0.55), c('pop_3', T.two + 0.12, 0.55), c('whoosh', T.one1 + 0.2, 0.6), c('whoosh_soft', T.one1 + 0.4, 0.5), c('pop_2', T.visitors - 0.1, 0.5), ...[0, 1, 2, 3, 4, 5].map((k) => c('pop_1', T.visitors + 0.1 + k * 0.08, 0.3)), ...typing(T.locals - 0.25, 'The locals have been expecting you.', 34 / (T.expecting + 0.75 - T.locals), 0.3), c('pop_3', T.you1 + 0.05, 0.55), c('notify', T.you1 + 0.3, 0.55),
  c('whoosh', SH.camp2 + 0.1, 0.6), c('pop_2', SH.camp2 + 0.5, 0.5), ...[0, 1, 2, 3, 4].map((k) => c('pop_1', SH.camp2 + 0.7 + k * 0.08, 0.35)), ...typing(T.home - 0.15, 'Home misses you too.', 20 / (T.too + 0.5 - T.home), 0.35), c('pop_2', T.too - 0.1, 0.5), c('notify', T.too + 0.15, 0.6),
  // map
  c('whoosh_soft', SH.map, 0.6), c('pop_3', T.direct - 0.05), ...['london', 'mumbai', 'joburg'].flatMap((kk) => [c('whoosh_soft', T[kk] - 0.15, 0.45), c('pop_2', T[kk] - 0.1, 0.55)]),
  ...ticks(T.africa - 0.3, T.africa + 0.6, 13, 'linear', 'tick_a', 0.4), c('pop_2', T.africa - 0.3, 0.5),
  // ending
  c('whoosh', SH.end, 0.6), ...TILES.map((_, i) => c('pop_1', SH.end + 0.1 + i * 0.08, 0.4)), ...typing(T.fly2 - 0.05, 'Fly the Crane to the Pearl of Africa.', 37 / (T.pearl2 + 0.75 - T.fly2), 0.3),
  c('strike', T.now - 0.15), c('marker', T.now + 0.3, 0.6), c('whoosh_soft', T.vp2 - 0.35, 0.5), c('success', T.vp2 + 0.1, 0.7), c('pop_4', T.vp2 + 0.15, 0.6),
  // CTA + outro
  ...typing(CTA_AT + 0.4, 'UGANDA', 6 / 0.3, 0.6), c('send', CTA_AT + 1.1), c('pop_3', CTA_AT + 1.4), c('notify', CTA_AT + 1.9, 0.7),
  ...ticks(T_FOL.fill + 0.07, T_FOL.fill + 0.47, 10, 'out', 'tick_a', 0.35), c('pop_3', T_FOL.button), c('whoosh_soft', T_FOL.cursorIn, 0.7),
  c('click', T_FOL.click), c('success', T_FOL.click + 0.06), c('pop_4', T_FOL.click + 0.2, 0.6), c('whoosh', T_FOL.handle, 0.6), c('marker', T_FOL.handle + 0.6, 0.6),
];
// procedural 12/8 groove (scripts/make_groove.py, sections in groove-sections.json): drops out under "But only one airline has…", hits on "Uganda."
const MUSIC = 'projects/uganda-airlines-11/music/groove.wav';
const MUSIC_VOL = 0.058 * Math.pow(10, (META.voiceLufs + 23.9) / 20);

const Video = () => (
  <>
    <Stage scenes={SCENES}/>
    <SeriesPill/>
    <Captions phrases={CAPS_T} theme="white"/>
    <Audio src={staticFile(META.voice)}/>
    <SoundLayer cues={CUES} music={MUSIC} musicVolume={MUSIC_VOL} musicLen={106.5} loopFrom={0} fadeIn={0.3} fadeOut={1.5}/>
  </>
);

registerRoot(() => <Composition id="Reel" component={Video} durationInFrames={Math.round(END * 30)} fps={30} width={1080} height={1920}/>);
