// uganda-airlines-12 — Ep. 3 v12: the creator's own script (cut to <3 min), read slowly. White-grid MR style, cards only.
// Carousel → history (2001→2019, 18 years away) → tickets vs an idea → Emirates / Qatar / KLM in their real cabins → their postcard
// → their recent campaigns (too functional, too corporate, too safe… where's Uganda?) → won't outspend / out-luxury, doesn't need to
// → sell the reason (homepage before/after) → UGANDA → two audiences: tourists (feed ad) and Ugandans abroad (memories + story ad)
// → build interest, retarget with the fares → LGW→EBB nonstop → the way to Uganda / the way home → the comeback.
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
  ourBanner: 'projects/uganda-airlines-12/mock/tourist-banner.jpg', homeBanner: 'projects/uganda-airlines-12/mock/home-banner.jpg',
  rolex: 'projects/uganda-airlines-01/photos/02-changing-the-rolex-egg-1.jpg', arrivals: 'projects/uganda-airlines-01/photos/20-entebbe-international-airport-2009-001.jpg',
  bodas: 'projects/uganda-airlines-12/photos/bodas.jpg', drummers: 'projects/uganda-airlines-12/photos/drummers.jpg',
};
const LOGO = 'logos/uganda-airlines.svg', TAIL = 'logos/uganda-airlines-tail.svg';
const CAB = (f) => `projects/uganda-airlines-11/cabins/${f}`;
const RIVALS = [
  {name: 'Emirates', logo: 'logos/emirates.svg', color: '#D71921', deep: '#7A0E14', line: 'Fly Better.', cue: 'emirates', lineCue: 'flyBetter', meanCue: 'luxury', mean: 'Luxury.',
    shots: [{img: CAB('emirates-suite.jpg'), at: 'emirates', pos: '50% 50%'}, {img: CAB('emirates-shower.jpg'), at: 'shower', pos: '60% 50%'}],
    tags: [['First class suites', 'luxury'], ['A shower. On a plane.', 'shower']]},
  {name: 'Qatar Airways', logo: 'logos/qatarairways.svg', color: '#5C0632', deep: '#2A0217', line: 'Going Places Together.', cue: 'qatar', lineCue: 'going', meanCue: 'practically', mean: 'the whole world.',
    shots: [{img: CAB('qatar-qsuite.jpg'), at: 'qatar', pos: '50% 50%'}, {img: CAB('qatar-qsuite-seat.jpg'), at: 'world', pos: '50% 55%'}],
    tags: [['Qsuite business class', 'going']]},
  {name: 'KLM', logo: 'logos/klm.svg', color: '#00A1DE', deep: '#005A82', line: 'Travel Well.', cue: 'klm', lineCue: 'travelWell', meanCue: 'more', mean: 'more than A to B.',
    shots: [{img: CAB('klm-business.jpg'), at: 'klm', pos: '50% 45%'}, {img: CAB('klm-economy.jpg'), at: 'getting', pos: '50% 50%'}],
    tags: [['World Business Class', 'travelWell']]},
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
T.so0 = q('This'); T.running = q('running'); T.forW = q('for'); T.forEnd = endOf(T.forW); T.ua0 = q('Uganda');
T.yes = q('Yes'); T.national = q('national'); T.ofUg = q('Uganda'); T.crane0 = q('Crane');
T.quick = q('Quick'); T.uaShut = q('Uganda'); T.shut = q('shut'); T.y2001 = q('two', '2001'); T.then = q('Then'); T.y2019 = q('twenty', '2019'); T.came = q('came'); T.eighteen = q('Eighteen', '18'); T.away = q('away');
T.now0 = q('Now'); T.tickets = q('tickets'); T.idea = q('idea');
T.emirates = q('Emirates'); T.flyBetter = q('Fly'); T.translation = q('Translation'); T.luxury = q('Luxury'); T.literally = q('literally'); T.shower = q('shower'); T.onPlane1 = q('plane'); T.onPlane2 = q('On'); T.plane2 = q('plane');
T.qatar = q('Qatar'); T.going = q('Going'); T.practically = q('practically'); T.world = q('world');
T.klm = q('KLM', 'K'); T.travelWell = q('Travel'); T.more = q('More'); T.getting = q('getting'); T.toB = q('B');
T.and1 = q('And'); T.ua1 = q('Uganda'); T.fly1 = q('Fly'); T.pearl1 = q('Pearl'); T.africa1 = q('Africa');
T.beautiful = q('Beautiful'); T.poetic = q('poetic'); T.iKnow = q('know'); T.postcard = q('postcard'); T.book1 = q('book');
T.campaigns0 = q('campaigns'); T.functional = q('functional'); T.corporate = q('corporate'); T.safe = q('safe');
T.routes = q('routes'); T.fares0 = q('fares'); T.bookNow = q('Book'); T.wheres = q('where'); T.ugQ = q('Uganda');
T.outspend = q('outspend'); T.luxQ = q('outluxury', 'out'); T.heresThing = q('here'); T.needTo = q('need');
T.stop = q('Stop'); T.flight = q('flight'); T.start = q('Start'); T.reason = q('reason'); T.take = q('take');
T.ug = q('Uganda');
T.gorillas = q('gorillas'); T.nile = q('Nile'); T.kampala = q('Kampala'); T.food = q('food'); T.music = q('music'); T.people = q('people');
T.two = q('Two'); T.audiences = q('audiences');
T.first = q('First'); T.tourists = q('tourists'); T.aeroplane = q('aeroplane'); T.startWith = q('Start'); T.ugStart = q('Uganda');
T.headline1 = q('headline'); T.best = q('best'); T.land = q('land');
T.now2 = q('Now'); T.ugandans = q('Ugandans'); T.completely = q('Completely'); T.story = q('story');
T.please = q('Please'); T.gorilla2 = q('gorilla'); T.showUs = q('Show'); T.missing = q('missing');
T.rolex = q('Rolexes', 'rolex'); T.boda = q('boda'); T.streets = q('streets'); T.hug = q('hug'); T.entebbe = q('Entebbe'); T.mum = q('Mum'); T.homeIs = q('home');
T.some = q('Some'); T.places = q('places'); T.thisOne = q('This'); T.home2 = q('home');
T.use = q('Use'); T.interest = q('interest'); T.retarget = q('retarget'); T.fares2 = q('fares');
T.london = q('London'); T.gatwick = q('Gatwick'); T.ebb = q('Entebbe'); T.nonstop = q('Nonstop'); T.changing = q('changing'); T.dubai = q('Dubai'); T.ridiculously = q('ridiculously'); T.sandwich = q('sandwich');
T.forTourists = q('For'); T.wayTo = q('way'); T.ugEnd = q('Uganda'); T.forUg = q('For'); T.wayHome = q('way'); T.homeEnd = q('home');
T.after = q('after'); T.comeback = q('comeback'); T.telling = q('telling');
T.spin = T.forEnd - 0.05; T.land0 = T.ua0 - 0.45;

const SH = {
  hook: 0, hist: T.quick - 0.3, ticket: T.now0 - 0.35, slogan: T.and1 - 0.3, ads: T.campaigns0 - 0.9, vs: T.outspend - 1.1, swap: T.stop - 0.35,
  ug: T.ug - 0.07, gallery: T.gorillas - 0.4, aud: T.two - 0.3, tour: T.first - 0.3, dias: T.now2 - 0.3, homeAd: T.some - 0.35,
  funnel: T.use - 0.35, map: T.london - 0.35, end: T.forTourists - 0.35,
};

const VOICE_END = META.duration;
const MUSIC_LEN12 = Math.ceil(META.duration + 8);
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

const Banner = ({f, w = 1000, h = 333, br = 24, bw = 5}) => (
  <div style={{position: 'relative', width: w, height: h, borderRadius: br, overflow: 'hidden', border: `${bw}px solid ${INK}`, boxShadow: '0 24px 50px rgba(19,23,24,.25)', background: INK, boxSizing: 'border-box'}}>
    <Img src={staticFile(AD(f))} style={{width: '100%', height: '100%', objectFit: 'cover'}}/>
  </div>
);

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
    <div style={{position: 'absolute', left: 22, top: 26, padding: '9px 18px', borderRadius: 999, background: 'rgba(0,0,0,.5)', font: `800 20px ${SANS}`, color: 'white', letterSpacing: 1}}>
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
                  <div style={{marginTop: 12, font: `500 22px ${MONO}`, color: RED, letterSpacing: 3}}>IF I RAN THEIR ADS</div></div>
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

// ===================== 2b. Yes. The national airline of Uganda. The Crane. =====================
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
// ===================== 2c. HISTORY: shut down 2001, back 2019, eighteen years away =====================
const Timeline = ({t}) => {
  const at0 = SH.hist;
  const out = prog(t, SH.ticket - 0.3, 0.35, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const inS = spr(t, at0, SOFT);
  const fill = prog(t, T.then - 0.1, T.eighteen + 0.4 - T.then, Easing.inOut(Easing.cubic));
  const years = Math.round(18 * fill);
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
      {t >= T.then - 0.1 && <div style={{position: 'absolute', left: (A + B) / 2, top: Y + 110, transform: 'translate(-50%, 0)', textAlign: 'center'}}>
        <div style={{font: `900 150px/1 ${SANS}`, color: INK, letterSpacing: -6, fontVariantNumeric: 'tabular-nums'}}>{years}</div>
        <div style={{marginTop: 6, font: `800 30px ${MONO}`, color: GREY, letterSpacing: 4}}>YEARS AWAY</div>
      </div>}
      {node(A, '2001', 'Shut down', T.shut - 0.05, false)}
      {node(B, '2019', 'Back', T.came - 0.05, true)}
      <Stamp t={t} at={T.away - 0.1} x={480} y={330} text="18 YEARS AWAY" color={RED} rot={-4} size={56}/>
    </div>
  );
};

// ===================== 3. "They're not just selling tickets. They're selling an idea." =====================
const TicketIdea = ({t}) => {
  const at0 = SH.ticket;
  const out = prog(t, T.emirates - 0.35, 0.3, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const inS = spr(t, at0, SOFT);
  const flip = spr(t, T.idea - 0.25, {damping: 13, stiffness: 110, mass: 0.9});
  const ry = t >= T.idea - 0.25 ? flip * 180 : 0;
  const face = {position: 'absolute', inset: 0, borderRadius: 40, overflow: 'hidden', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.25)'};
  const X = 140, Y = 640, W = 800, H = 640;
  return (
    <div style={{position: 'absolute', left: X, top: Y, width: W, height: H, perspective: 2000, transform: `translateY(${(1 - inS) * 700}px) scale(${lerp(0.85, 1, inS) * (1 - out * 0.4)})`, opacity: clamp(inS * 2) * (1 - out)}}>
      <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${ry}deg)`}}>
        {/* front: a plain ticket */}
        <div style={{...face, background: 'white'}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 560, padding: '44px 46px', boxSizing: 'border-box'}}>
            <div style={{font: `800 24px ${MONO}`, color: GREY, letterSpacing: 4}}>AIR TICKET · ECONOMY</div>
            <div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 70}}>
              <div style={{font: `900 110px ${SANS}`, color: INK, letterSpacing: -4}}>A</div><Plane size={70} rot={90} color={INK}/><div style={{font: `900 110px ${SANS}`, color: INK, letterSpacing: -4}}>B</div>
            </div>
            <div style={{display: 'flex', gap: 46, marginTop: 50}}>{[['SEAT', '23B'], ['BAG', '23 kg'], ['PRICE', '£ —']].map(([k, v]) => <div key={k}><div style={{font: `700 20px ${MONO}`, color: GREY, letterSpacing: 2}}>{k}</div><div style={{font: `900 40px ${SANS}`, color: INK}}>{v}</div></div>)}</div>
          </div>
          <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: 240, borderLeft: `5px dashed ${INK}`, background: '#F5F5F3', display: 'grid', placeItems: 'center'}}>
            <div style={{display: 'flex', gap: 5, height: 360}}>{Array.from({length: 22}, (_, k) => <div key={k} style={{width: [3, 6, 2, 8, 3][k % 5], background: INK}}/>)}</div>
          </div>
          <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
            <Stroke t={t} at={T.tickets - 0.05} d={`M 90 120 L ${W - 90} ${H - 120}`} color={RED} w={22} dur={0.2}/>
            <Stroke t={t} at={T.tickets + 0.12} d={`M ${W - 90} 120 L 90 ${H - 120}`} color={RED} w={22} dur={0.2}/>
          </svg>
        </div>
        {/* back: an idea */}
        <div style={{...face, transform: 'rotateY(180deg)', background: `linear-gradient(160deg, ${GOLD} 0%, #FF9A3D 55%, ${RED} 120%)`}}>
          <div style={{position: 'absolute', left: 40, top: 36, font: `800 24px ${MONO}`, color: hexA(INK, 0.6), letterSpacing: 3}}>WHAT THE BIG AIRLINES SELL</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 230, textAlign: 'center', font: `italic 400 170px/1 ${SERIF}`, color: 'white', textShadow: '0 10px 40px rgba(122,14,20,.35)'}}>an idea.</div>
          {[[140, 200, 70], [640, 170, 50], [660, 500, 80], [120, 520, 46], [400, 120, 34]].map(([x, y, s], i) => (
            <div key={i} style={{position: 'absolute', left: x - s / 2, top: y - s / 2, transform: `scale(${(0.7 + 0.3 * Math.sin((t + i) * 5)) * flip}) rotate(${t * 40 + i * 30}deg)`}}><Star size={s} color="white"/></div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ===================== 6. Their recent campaigns: too functional, too corporate, too safe… where's Uganda? =====================
const RA = [
  {f: 'london.webp', kind: 'route'}, {f: 'mumbai.webp', kind: 'route'}, {f: 'lagos.webp', kind: 'route'},
  {f: 'accra.webp', kind: 'route'}, {f: 'student-fares.webp', kind: 'fare', blur: [270, 88, 172, 24]}, {f: 'group-fares.webp', kind: 'fare', blur: [28, 112, 152, 24]},
];
const RA_W = 470, RA_H = 157;
const raPos = (i) => [50 + (i % 2) * 510, 560 + Math.floor(i / 2) * 200];
const RecentAds = ({t}) => {
  const at0 = SH.ads;
  const out = prog(t, SH.vs - 0.35, 0.35, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const dimP = prog(t, T.wheres - 0.15, 0.3);
  const slotS = spr(t, T.ugQ - 0.15, BOUNCY);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, filter: out > 0 ? `blur(${out * 10}px)` : undefined}}>
      <Pill t={t} at={at0 + 0.05} y={480} size={34} until={SH.vs}>Their recent campaigns <span style={{font: `700 20px ${MONO}`, color: GREY}}>ugandairlines.com</span></Pill>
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
      <Tape t={t} at={T.functional - 0.05} x={40} y={1180} text="TOO FUNCTIONAL." rot={-4} until={T.routes - 0.15}/>
      <Tape t={t} at={T.corporate - 0.05} x={330} y={1260} text="TOO CORPORATE." rot={3} until={T.routes - 0.15}/>
      <Tape t={t} at={T.safe - 0.05} x={650} y={1180} text="TOO SAFE." rot={-2} bg={RED} until={T.routes - 0.15}/>
      <Tag t={t} at={T.routes - 0.1} x={60} y={1190} rot={-3} bg={GOLD} size={36} until={T.fares0 - 0.1}>New routes</Tag>
      <Tag t={t} at={T.fares0 - 0.1} x={520} y={1190} rot={3} bg={GOLD} size={36} until={T.bookNow - 0.1}>Special fares</Tag>
      {t >= T.bookNow - 0.1 && t < T.wheres + 0.1 && <div style={{position: 'absolute', left: 0, right: 0, top: 1190, display: 'flex', justifyContent: 'center', transform: `scale(${spr(t, T.bookNow - 0.1, BOUNCY)})`}}>
        <div style={{padding: '22px 60px', borderRadius: 999, background: RED, color: 'white', font: `900 52px ${SANS}`, boxShadow: '0 20px 40px rgba(233,29,38,.35)', border: `5px solid ${INK}`}}>Book now →</div></div>}
      {/* where's Uganda? — the slot nobody filled */}
      {t >= T.ugQ - 0.15 && <div style={{position: 'absolute', left: 190, top: 1170, width: 700, height: 220, transform: `scale(${slotS}) rotate(${(1 - slotS) * 6}deg)`, borderRadius: 26, border: `7px dashed ${RED}`, background: '#FFF8DA',
        display: 'grid', placeItems: 'center', zIndex: 9, boxSizing: 'border-box'}}>
        <div style={{textAlign: 'center'}}><div style={{display: 'flex', alignItems: 'center', gap: 16, justifyContent: 'center', font: `900 66px ${SANS}`, color: INK}}><Tail h={64}/>Uganda?</div>
          <div style={{font: `700 24px ${MONO}`, color: RED, marginTop: 8, letterSpacing: 3}}>NOT PICTURED</div></div>
      </div>}
      {t >= T.bookNow - 0.4 && t < SH.vs && <HeadCursor t={t} size={110} path={[[980, 1780, T.bookNow - 0.4], [560, 1230, T.bookNow + 0.15], [560, 1230, T.wheres - 0.4], [280, 640, T.wheres + 0.05], [800, 840, T.wheres + 0.45], [540, 1290, T.ugQ - 0.05], [1200, 1800, SH.vs - 0.35]]}
        clicks={[T.bookNow + 0.1, T.ugQ - 0.05]}/>}
    </div>
  );
};

// ===================== 7. "Uganda Airlines isn't going to outspend Emirates. Or out-luxury Qatar. It doesn't need to." =====================
const VsRow = ({t, at, crossAt, logo, color, verb, y, dim}) => {
  if (t < at) return null;
  const s = spr(t, at, BOUNCY);
  const tile = (child, bg) => <div style={{width: 150, height: 150, borderRadius: 30, background: bg, border: `5px solid ${INK}`, display: 'grid', placeItems: 'center', flex: 'none'}}>{child}</div>;
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: y, height: 190, display: 'flex', alignItems: 'center', gap: 24, transform: `translateX(${(1 - s) * -600}px)`, opacity: clamp(s * 2) * (dim ? 0.35 : 1)}}>
      {tile(<Tail h={90}/>, 'white')}
      <div style={{flex: 1, textAlign: 'center'}}>
        <div style={{font: `700 22px ${MONO}`, color: GREY, letterSpacing: 3}}>WON'T</div>
        <div style={{font: `900 52px ${SANS}`, color: INK, letterSpacing: -1.5}}>{verb}</div>
      </div>
      {tile(<Mask src={logo} size={90} w={110}/>, color)}
      {t >= crossAt && <div style={{position: 'absolute', right: -20, top: -14, transform: `scale(${spr(t, crossAt, BOUNCY)})`}}><Cross size={64}/></div>}
    </div>
  );
};
const VsCard = ({t}) => {
  const at0 = SH.vs;
  const out = prog(t, SH.swap - 0.35, 0.35, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const inS = spr(t, at0, SOFT);
  const calm = t >= T.needTo - 0.15;
  return (
    <div style={{position: 'absolute', left: 60, top: 560, width: 960, height: 760, opacity: clamp(inS * 2) * (1 - out), filter: out > 0 ? `blur(${out * 10}px)` : undefined, transform: `translateY(${(1 - inS) * 500}px)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 44, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.18)'}}/>
      <div style={{position: 'absolute', left: 40, top: 34, font: `800 24px ${MONO}`, color: GREY, letterSpacing: 3}}>LET'S BE HONEST</div>
      <VsRow t={t} at={T.outspend - 0.6} crossAt={T.outspend + 0.25} logo="logos/emirates.svg" color="#D71921" verb="outspend Emirates" y={110} dim={calm}/>
      <VsRow t={t} at={T.luxQ - 0.25} crossAt={T.luxQ + 0.3} logo="logos/qatarairways.svg" color="#5C0632" verb="out-luxury Qatar" y={330} dim={calm}/>
      {t >= T.heresThing - 0.1 && !calm && <div style={{position: 'absolute', left: 0, right: 0, top: 590, textAlign: 'center', ...enter(t, T.heresThing - 0.1, 0.3, 14)}}>
        <span style={{font: `800 34px ${MONO}`, color: GREY, letterSpacing: 4}}>BUT HERE'S THE THING…</span></div>}
      {calm && <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', transform: `scale(${spr(t, T.needTo - 0.15, BOUNCY)})`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '20px 40px', borderRadius: 999, background: MINT, color: 'white', font: `900 52px ${SANS}`, border: `5px solid ${INK}`, boxShadow: '0 20px 40px rgba(31,164,99,.3)'}}>
          <Check size={56} color="white" stroke={MINT}/>It doesn't need to.</div></div>}
    </div>
  );
};

// ===================== 9. Two audiences → tourists: an Instagram feed ad (aeroplane → Uganda → headline) =====================
const TourAd = ({t}) => {
  const at0 = SH.tour;
  const out = prog(t, SH.dias - 0.3, 0.4, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const inS = spr(t, at0 + 0.1, SOFT);
  const PW = 470, SCRW = PW - 2 * PW * 0.032;
  const swapP = prog(t, T.startWith - 0.1, 0.25);
  const headP = clamp((t - (T.best - 0.15)) / (T.land + 0.45 - T.best + 0.15));
  const liked = t >= T.land + 0.55;
  const tap = prog(t, T.land + 0.55, 0.7);
  const crossed = t >= T.aeroplane - 0.05 && swapP < 1;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `translateX(${-out * 900}px)`}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${(1 - inS) * 1200}px) rotate(${(1 - inS) * -6}deg)`, transformOrigin: '300px 1200px'}}>
        <FloorShadow x={285} y={1640} w={480} a={0.25}/>
        <PhoneFrame x={50} y={640} w={PW} tilt={-2}>
          <div style={{position: 'absolute', inset: 0, background: 'white', overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 22, top: 14, font: `700 15px ${SANS}`, color: INK}}>9:41</div>
            <div style={{position: 'absolute', left: 16, right: 16, top: 44, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <div style={{font: `900 24px ${SANS}`, color: INK}}>Home</div><div style={{display: 'flex', gap: 14}}><IGHeart s={24}/><IGSend s={24}/></div></div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 96, height: 52, display: 'flex', alignItems: 'center', gap: 10, padding: '0 12px'}}>
              <div style={{width: 34, height: 34, borderRadius: 17, border: `2px solid ${C.edge}`, display: 'grid', placeItems: 'center'}}><Tail h={20}/></div>
              <div><div style={{font: `700 15px ${SANS}`, color: INK}}>ugandaairlines</div><div style={{font: `500 12px ${SANS}`, color: '#777'}}>Sponsored</div></div>
            </div>
            <div style={{position: 'absolute', left: 0, top: 150, width: SCRW, height: SCRW * 1.25, overflow: 'hidden'}}>
              <div style={{position: 'absolute', inset: 0}}><div style={{width: 1080, height: 1350, transform: `scale(${SCRW / 1080})`, transformOrigin: 'top left'}}><AdMock kind="tourist" w={1080} h={1350} headP={0} img={IMG.crj} imgPos="45% 50%"/></div></div>
              {swapP > 0 && <div style={{position: 'absolute', inset: 0, opacity: swapP, filter: swapP < 1 ? `blur(${(1 - swapP) * 12}px)` : undefined}}>
                <div style={{width: 1080, height: 1350, transform: `scale(${SCRW / 1080})`, transformOrigin: 'top left'}}><AdMock kind="tourist" w={1080} h={1350} headP={headP}/></div></div>}
              {crossed && <svg width={SCRW} height={SCRW * 1.25} style={{position: 'absolute', left: 0, top: 0}}>
                <Stroke t={t} at={T.aeroplane - 0.05} d={`M 40 60 L ${SCRW - 40} ${SCRW * 1.25 - 160}`} color={RED} w={14} dur={0.18}/>
                <Stroke t={t} at={T.aeroplane + 0.1} d={`M ${SCRW - 40} 60 L 40 ${SCRW * 1.25 - 160}`} color={RED} w={14} dur={0.18}/></svg>}
              {tap > 0 && tap < 1 && <div style={{position: 'absolute', left: SCRW / 2 - 60, top: SCRW * 0.625 - 60, transform: `scale(${lerp(0.4, 1.15, Math.min(1, tap * 3))})`, opacity: 1 - prog(tap, 0.55, 0.45)}}>
                <svg width="120" height="120" viewBox="0 0 24 24"><path d={HEART_D} fill="white"/></svg></div>}
            </div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 150 + SCRW * 1.25, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 12px', background: '#EEF4FF'}}>
              <span style={{font: `700 15px ${SANS}`, color: '#0866FF'}}>Book now</span><span style={{font: `800 16px ${SANS}`, color: '#0866FF'}}>›</span></div>
            <div style={{position: 'absolute', left: 12, top: 196 + SCRW * 1.25, display: 'flex', alignItems: 'center', gap: 14}}><IGHeart s={24} fill={liked ? '#ED4956' : undefined}/><IGBubble s={24}/><IGSend s={24}/></div>
          </div>
        </PhoneFrame>
      </div>
      {/* the brief, on the right */}
      <div style={{position: 'absolute', left: 560, top: 660, width: 480}}>
        {[['Don’t start with', 'an aeroplane', T.aeroplane - 0.2, false], ['Start with', 'Uganda', T.startWith - 0.1, true]].map(([k, v, at, good], i) => t >= at && (
          <div key={i} style={{marginBottom: 22, padding: '20px 24px', borderRadius: 26, background: good ? '#EAF7F0' : 'white', border: `4px solid ${good ? MINT : INK}`, transform: `rotate(${i ? 2 : -2}deg) scale(${spr(t, at, BOUNCY)})`, transformOrigin: 'left center',
            display: 'flex', alignItems: 'center', gap: 16, boxShadow: '0 14px 30px rgba(19,23,24,.12)'}}>
            {good ? <Check size={48}/> : <Cross size={48}/>}
            <div><div style={{font: `700 20px ${MONO}`, color: GREY, letterSpacing: 2}}>{k.toUpperCase()}</div><div style={{font: `900 42px ${SANS}`, color: INK, letterSpacing: -1}}>{v}</div></div>
          </div>
        ))}
        {t >= T.headline1 - 0.1 && <div style={{marginTop: 10, padding: '18px 22px', borderRadius: 22, background: INK, color: 'white', font: `800 22px ${MONO}`, letterSpacing: 3, display: 'inline-block', transform: `scale(${spr(t, T.headline1 - 0.1, BOUNCY)})`, transformOrigin: 'left center'}}>THE HEADLINE ↓</div>}
      </div>
      {f1Cursor(t)}
      <div style={{position: 'absolute', left: 60, top: 1640, font: `700 18px ${MONO}`, color: GREY, letterSpacing: 2, opacity: inS}}>INSTAGRAM FEED · CONCEPT</div>
    </div>
  );
};
const f1Cursor = (t) => (t >= T.land - 0.4 && t < SH.dias - 0.3 ? <HeadCursor t={t} size={110} path={[[1180, 1760, T.land - 0.4], [285, 1168, T.land + 0.42], [285, 1168, T.land + 0.8], [-220, 1700, SH.dias - 0.35]]} clicks={[T.land + 0.48, T.land + 0.62]}/> : null);

// ===================== 10. Ugandans abroad: "Don't show us another gorilla" → what we've been missing → home =====================
const POLA = [
  {img: IMG.rolex, pos: '50% 50%', cap: 'roadside rolex', cue: 'rolex', x: 50, y: 600, r: -6},
  {img: IMG.bodas, pos: '50% 50%', cap: 'boda bodas', cue: 'boda', x: 650, y: 610, r: 5},
  {img: IMG.luwum, pos: '50% 50%', cap: 'the streets', cue: 'streets', x: 70, y: 1080, r: 4},
  {img: IMG.arrivals, pos: '50% 50%', cap: 'Entebbe arrivals', cue: 'hug', x: 640, y: 1090, r: -5},
  {img: IMG.dinner, pos: '50% 62%', cap: 'Mum’s table', cue: 'mum', x: 360, y: 860, r: 2},
];
const Polaroid = ({img, pos, cap, w = 380}) => (
  <div style={{width: w, padding: `${w * 0.05}px ${w * 0.05}px ${w * 0.16}px`, background: 'white', borderRadius: 10, border: `3px solid ${C.edge}`, boxShadow: '0 24px 50px rgba(19,23,24,.28)', boxSizing: 'border-box'}}>
    <div style={{width: '100%', height: w * 0.78, overflow: 'hidden', borderRadius: 4, background: INK}}><Img src={staticFile(img)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}}/></div>
    <div style={{marginTop: w * 0.035, font: `italic 400 ${w * 0.1}px ${SERIF}`, color: INK, textAlign: 'center'}}>{cap}</div>
  </div>
);
const Memories = ({t}) => {
  const at0 = SH.dias;
  const out = prog(t, SH.homeAd - 0.3, 0.35, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  // the gorilla polaroid: shown, crossed, tossed
  const gIn = spr(t, T.please - 0.15, BOUNCY);
  const toss = prog(t, T.showUs - 0.3, 0.45, Easing.in(Easing.cubic));
  const gather = spr(t, T.homeIs - 0.15, SOFT);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, filter: out > 0 ? `blur(${out * 10}px)` : undefined}}>
      {t >= T.please - 0.15 && toss < 1 && <div style={{position: 'absolute', left: 330, top: 700, transform: `translate(${toss * 900}px, ${toss * -200}px) rotate(${-4 + toss * 50}deg) scale(${gIn})`, zIndex: 6}}>
        <Polaroid img={IMG.g5} pos="40% 40%" cap="another gorilla?" w={420}/>
        <svg width="420" height="520" style={{position: 'absolute', left: 0, top: 0}}>
          <Stroke t={t} at={T.gorilla2 - 0.05} d="M 40 40 L 380 400" color={RED} w={18} dur={0.18}/>
          <Stroke t={t} at={T.gorilla2 + 0.1} d="M 380 40 L 40 400" color={RED} w={18} dur={0.18}/></svg>
      </div>}
      {POLA.map((p, i) => {
        const at = T[p.cue] - 0.12;
        if (t < at) return null;
        const s = spr(t, at, {damping: 12, stiffness: 160, mass: 0.7});
        const gx = 370 + (i - 2) * 16, gy = 840 + (i - 2) * 12;
        const x = lerp(p.x, gx, gather), y = lerp(p.y, gy, gather);
        return <div key={i} style={{position: 'absolute', left: x, top: y, transform: `translateY(${(1 - s) * -500}px) rotate(${p.r * (1 - gather * 0.6) + (1 - s) * 20}deg) scale(${lerp(1.3, 1, s) * lerp(1, 0.95, gather)})`, opacity: clamp(s * 3), zIndex: 2 + i}}>
          <Polaroid img={p.img} pos={p.pos} cap={p.cap} w={340}/></div>;
      })}
      {t >= T.mum - 0.05 && <div style={{position: 'absolute', left: 760, top: 900, transform: `scale(${spr(t, T.mum - 0.05, BOUNCY)}) rotate(8deg)`, zIndex: 12}}>
        <svg width="130" height="130" viewBox="0 0 24 24"><path d={HEART_D} fill={RED} stroke="white" strokeWidth="1.4"/></svg></div>}
      <Stamp t={t} at={T.homeIs - 0.1} x={540} y={1460} text="HOME." color={INK} rot={-5} size={96}/>
    </div>
  );
};

// ===================== 11. Ugandans abroad: the Instagram story ("Some flights take you places. This one takes you home.") =====================
const HomeAd = ({t}) => {
  const at0 = SH.homeAd;
  const out = prog(t, SH.funnel - 0.3, 0.35, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const phIn = spr(t, at0 + 0.05, SOFT);
  const headP = clamp((t - (T.some - 0.1)) / (T.home2 + 0.4 - T.some + 0.1));
  const storyP = clamp((t - at0) / 5);
  const PW = 470, SCRW = PW - 2 * PW * 0.032, SCRH = PW * 2.05 - 2 * PW * 0.032;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, filter: out > 0 ? `blur(${out * 10}px)` : undefined}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${(1 - phIn) * 1200}px) rotate(${(1 - phIn) * 6}deg)`, transformOrigin: '540px 1200px'}}>
        <FloorShadow x={795} y={1640} w={480} a={0.25}/>
        <PhoneFrame x={560} y={640} w={PW} tilt={2}>
          <div style={{position: 'absolute', inset: 0, background: INK}}>
            <div style={{width: 1080, height: 1080 * SCRH / SCRW, transform: `scale(${SCRW / 1080})`, transformOrigin: 'top left'}}><AdMock kind="home" w={1080} h={1080 * SCRH / SCRW} headP={headP}/></div>
            <div style={{position: 'absolute', left: 12, right: 12, top: 34, display: 'flex', gap: 4}}>{[0, 1, 2].map((k) => <div key={k} style={{flex: 1, height: 3, borderRadius: 2, background: 'rgba(255,255,255,.4)', overflow: 'hidden'}}>
              <div style={{width: `${k === 0 ? storyP * 100 : 0}%`, height: '100%', background: 'white'}}/></div>)}</div>
            <div style={{position: 'absolute', left: 14, top: 46, display: 'flex', alignItems: 'center', gap: 8}}>
              <div style={{width: 30, height: 30, borderRadius: 15, background: 'white', display: 'grid', placeItems: 'center'}}><Tail h={18}/></div>
              <div style={{font: `700 14px ${SANS}`, color: 'white'}}>ugandaairlines <span style={{fontWeight: 500, opacity: 0.8}}>· Sponsored</span></div>
            </div>
          </div>
        </PhoneFrame>
      </div>
      <div style={{position: 'absolute', left: 40, top: 660, width: 480, transform: `rotate(-2deg) scale(${spr(t, at0 + 0.4, BOUNCY)})`, transformOrigin: 'left top', zIndex: 7}}>
        <div style={{padding: '22px 24px', borderRadius: 28, background: 'white', border: `4px solid ${INK}`, boxShadow: '0 16px 34px rgba(19,23,24,.15)'}}>
          <div style={{font: `800 20px ${MONO}`, color: GREY, letterSpacing: 3}}>WHO SEES IT</div>
          <div style={{marginTop: 8, font: `900 38px/1.05 ${SANS}`, color: INK, letterSpacing: -1}}>Ugandans living abroad</div>
          <div style={{marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 10}}>{['London', 'UK-wide', 'Diaspora groups'].map((x, k) => (
            <div key={x} style={{padding: '6px 16px', borderRadius: 999, background: k % 2 ? 'white' : GOLD, border: `3px solid ${INK}`, font: `800 24px ${SANS}`, color: INK, transform: `scale(${spr(t, at0 + 0.6 + k * 0.08, BOUNCY)})`}}>{x}</div>))}</div>
          <div style={{marginTop: 16, font: `700 20px ${MONO}`, color: GREY, letterSpacing: 2}}>FORMAT · INSTAGRAM STORIES</div>
        </div>
      </div>
      {t >= T.home2 + 0.2 && [0, 1, 2, 3, 4, 5].map((k) => {
        const u = prog(t, T.home2 + 0.2 + k * 0.12, 1.4, Easing.out(Easing.quad));
        return <div key={k} style={{position: 'absolute', left: 440 + (k % 3) * 40 + Math.sin(u * 6 + k) * 20, top: 1560 - u * 560, opacity: Math.sin(u * Math.PI), transform: `scale(${0.8 + (k % 2) * 0.4})`}}>
          <svg width="54" height="54" viewBox="0 0 24 24"><path d={HEART_D} fill={RED} stroke="white" strokeWidth="1.5"/></svg></div>;
      })}
      {t >= T.home2 + 0.35 && <div style={{position: 'absolute', left: 50, top: 1210, transform: `rotate(-4deg) scale(${spr(t, T.home2 + 0.35, BOUNCY)})`, transformOrigin: 'left center', zIndex: 8}}>
        <div style={{padding: '18px 26px', borderRadius: '30px 30px 30px 8px', background: 'white', border: `4px solid ${INK}`, boxShadow: '0 16px 34px rgba(19,23,24,.2)', font: `800 32px ${SANS}`, color: INK}}>Okay. Booking it.</div>
        <div style={{marginTop: 8, marginLeft: 12, font: `700 18px ${MONO}`, color: GREY}}>REPLY · 2s</div>
      </div>}
      <div style={{position: 'absolute', right: 50, top: 1640, font: `700 18px ${MONO}`, color: GREY, letterSpacing: 2, opacity: phIn}}>INSTAGRAM STORY · CONCEPT</div>
    </div>
  );
};

// ===================== 12. Build interest → retarget with the fares =====================
const FunnelStep = ({t, at, n, title, children, y}) => {
  if (t < at) return null;
  const s = spr(t, at, SOFT);
  return (
    <div style={{position: 'absolute', left: 70, top: y, width: 940, height: 250, transform: `translateY(${(1 - s) * 300}px)`, opacity: clamp(s * 2)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 32, background: 'white', border: `5px solid ${INK}`, boxShadow: '0 24px 50px rgba(19,23,24,.15)'}}/>
      <div style={{position: 'absolute', left: 30, top: 26, display: 'flex', alignItems: 'center', gap: 14}}>
        <div style={{width: 50, height: 50, borderRadius: 25, background: GOLD, border: `4px solid ${INK}`, display: 'grid', placeItems: 'center', font: `900 26px ${SANS}`, color: INK}}>{n}</div>
        <div style={{font: `900 36px ${SANS}`, color: INK, letterSpacing: -1}}>{title}</div>
      </div>
      <div style={{position: 'absolute', left: 30, right: 30, top: 100, bottom: 24}}>{children}</div>
    </div>
  );
};
const Funnel = ({t}) => {
  const at0 = SH.funnel;
  const out = prog(t, SH.map - 0.3, 0.35, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const arrow = (y, at) => t >= at && <svg width="60" height="60" style={{position: 'absolute', left: 510, top: y}}>
    <Stroke t={t} at={at} d="M 30 4 L 30 46 M 14 32 L 30 50 L 46 32" color={INK} w={6} dur={0.25}/></svg>;
  const chip = (label, at, k) => t >= at && <div key={label} style={{display: 'inline-flex', alignItems: 'center', gap: 10, marginRight: 12, padding: '10px 18px', borderRadius: 999, background: '#F5F5F3', border: `2px solid ${C.line}`,
    font: `800 26px ${SANS}`, color: INK, transform: `scale(${spr(t, at, BOUNCY)})`}}><Check size={28}/>{label}</div>;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, filter: out > 0 ? `blur(${out * 10}px)` : undefined}}>
      <FunnelStep t={t} at={at0 + 0.05} n="1" title="Get their attention" y={470}>
        <div style={{display: 'flex', gap: 16}}>{[IMG.ourBanner, IMG.homeBanner].map((im, k) => <div key={k} style={{width: 300, height: 100, borderRadius: 12, overflow: 'hidden', border: `3px solid ${INK}`}}>
          <Img src={staticFile(im)} style={{width: '100%', height: '100%', objectFit: 'cover'}}/></div>)}
          <div style={{alignSelf: 'center', font: `700 20px ${MONO}`, color: GREY, letterSpacing: 2}}>THE TWO<br/>CAMPAIGNS</div></div>
      </FunnelStep>
      {arrow(728, T.interest - 0.25)}
      <FunnelStep t={t} at={T.interest - 0.1} n="2" title="Build interest" y={790}>
        <div>{chip('Engaged', T.interest + 0.05, 0)}{chip('Visited the site', T.interest + 0.2, 1)}{chip('Looked at flights', T.interest + 0.35, 2)}</div>
      </FunnelStep>
      {arrow(1048, T.retarget - 0.25)}
      <FunnelStep t={t} at={T.retarget - 0.1} n="3" title="Retarget with the fares" y={1110}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{width: 420, height: 140, marginTop: -20, borderRadius: 14, overflow: 'hidden', border: `3px solid ${INK}`}}><Img src={staticFile(AD('london.webp'))} style={{width: '100%', height: '100%', objectFit: 'cover'}}/></div>
          {t >= T.fares2 - 0.1 && <div style={{transform: `scale(${spr(t, T.fares2 - 0.1, BOUNCY)})`}}>
            <div style={{font: `700 18px ${MONO}`, color: GREY, letterSpacing: 2}}>THEIR FARE ADS,</div>
            <div style={{font: `900 34px ${SANS}`, color: MINT}}>now doing their job ✓</div></div>}
        </div>
      </FunnelStep>
    </div>
  );
};

// ===================== 13. London Gatwick → Entebbe, nonstop (real map) =====================
const RouteCard = ({t}) => {
  const at0 = SH.map;
  const out = prog(t, SH.end - 0.3, 0.4, Easing.in(Easing.cubic));
  if (t < at0 - 0.05 || out >= 1) return null;
  const inS = spr(t, at0, SOFT);
  const [ex, ey] = PROJ(EBB_LL);
  const [dx, dy] = PROJ(DXB_LL);
  const [lx, ly] = PROJ(LGW_LL);
  const routeP = prog(t, T.london - 0.1, T.ebb + 0.3 - T.london, Easing.inOut(Easing.cubic));
  const [px, py, ang] = along(DIRECT, routeP);
  const viaOn = prog(t, T.changing - 0.25, 0.3), viaOut = prog(t, T.dubai + 0.15, 0.35);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `scale(${1 - out * 0.15})`, transformOrigin: '540px 1000px'}}>
      <div style={{position: 'absolute', left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, transform: `translateY(${(1 - inS) * 500}px)`, opacity: clamp(inS * 2)}}>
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
              transform: `scale(${spr(t, T.gatwick - 0.1, BOUNCY)})`}}>London Gatwick <span style={{font: `700 18px ${MONO}`, color: GREY}}>LGW</span></div>}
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

// ===================== 14. Ending: two boarding passes + the comeback =====================
const Pass = ({t, at, dest, destAt, sub, y, rot, accent}) => {
  const s = spr(t, at, SOFT);
  const d = spr(t, destAt, BOUNCY);
  return (
    <div style={{position: 'absolute', left: 90, top: y, width: 900, transform: `translateY(${(1 - s) * 700}px) rotate(${rot}deg)`, opacity: clamp(s * 2)}}>
      <div style={{borderRadius: 36, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 80px rgba(19,23,24,.25)', overflow: 'hidden', display: 'flex'}}>
        <div style={{flex: 1, padding: '24px 30px'}}>
          <Logo w={380}/>
          <div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 18}}>
            <div><div style={{font: `900 76px ${SANS}`, color: INK, letterSpacing: -3}}>LGW</div><div style={{font: `600 18px ${MONO}`, color: GREY}}>LONDON GATWICK</div></div>
            <Plane size={50} rot={90} color={RED}/>
            <div><div style={{font: `900 76px ${SANS}`, color: INK, letterSpacing: -3}}>EBB</div><div style={{font: `600 18px ${MONO}`, color: GREY}}>ENTEBBE</div></div>
          </div>
          <div style={{display: 'flex', gap: 40, marginTop: 14}}>{[['FLIGHT', 'Nonstop'], ['FOR', sub]].map(([k, v]) => <div key={k}><div style={{font: `600 18px ${MONO}`, color: GREY, letterSpacing: 2}}>{k}</div><div style={{font: `900 32px ${SANS}`, color: INK}}>{v}</div></div>)}</div>
        </div>
        <div style={{width: 280, background: accent, borderLeft: `4px dashed ${INK}`, padding: '28px 24px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
          <div style={{font: `700 18px ${MONO}`, color: INK, letterSpacing: 2}}>THE WAY</div>
          <div style={{marginTop: 8, font: `900 64px/1 ${SANS}`, color: INK, letterSpacing: -2, transform: t >= destAt ? `scale(${lerp(1.6, 1, d)})` : undefined, transformOrigin: 'left center'}}>{t >= destAt ? dest : '— —'}</div>
        </div>
      </div>
      <Shine t={t} at={at} period={2.6} strength={0.25} radius={36}/>
    </div>
  );
};
const Ending = ({t}) => {
  const ctaOut = prog(t, CTA_AT, 0.35, Easing.in(Easing.cubic));
  if (t < SH.end || ctaOut >= 1) return null;
  const rib = spr(t, T.after - 0.15, SOFT);
  const fill = prog(t, T.comeback - 0.2, 0.8, Easing.inOut(Easing.cubic));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - ctaOut, transform: `translateY(${ctaOut * 80}px)`}}>
      <Pass t={t} at={SH.end + 0.05} destAt={T.ugEnd - 0.05} dest="Uganda" sub="Tourists" y={760} rot={-3} accent={GOLD}/>
      <Pass t={t} at={T.forUg - 0.15} destAt={T.homeEnd - 0.05} dest="Home" sub="Ugandans abroad" y={1130} rot={3} accent="#FFE9E9"/>
      {t >= T.after - 0.15 && <div style={{position: 'absolute', left: 90, top: 450, width: 900, height: 240, transform: `translateY(${(1 - rib) * -300}px)`, opacity: clamp(rib * 2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 32, background: 'white', border: `5px solid ${INK}`, boxShadow: '0 20px 44px rgba(19,23,24,.15)'}}/>
        <div style={{position: 'absolute', left: 120, right: 120, top: 112, height: 16, borderRadius: 8, background: '#EEF0F4', border: `3px solid ${INK}`, overflow: 'hidden'}}>
          <div style={{width: `${fill * 100}%`, height: '100%', backgroundImage: `repeating-linear-gradient(45deg, ${INK} 0 12px, ${GOLD} 12px 24px)`}}/></div>
        {[['2001', 120, false], ['2019', 450, true], ['NEXT', 780, true]].map(([lab, x, good], k) => (
          <div key={k} style={{position: 'absolute', left: x, top: 120, transform: 'translate(-50%, -50%)', textAlign: 'center'}}>
            <div style={{width: k === 2 ? 120 : 96, height: k === 2 ? 120 : 96, borderRadius: '50%', background: k === 2 ? GOLD : good ? '#FFF4C2' : '#EEF0F4', border: `5px solid ${INK}`, display: 'grid', placeItems: 'center',
              font: `900 ${k === 2 ? 22 : 28}px ${SANS}`, color: INK, transform: k === 2 ? `scale(${lerp(0.6, 1, spr(t, T.comeback, BOUNCY))})` : undefined}}>{k === 2 ? <Tail h={60}/> : lab}</div>
          </div>
        ))}
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 14, display: 'flex', justifyContent: 'space-around', font: `800 20px ${MONO}`, color: GREY, letterSpacing: 2}}>
          <span>SHUT DOWN</span><span>CAME BACK</span><span style={{color: t >= T.comeback ? INK : GREY}}>THE COMEBACK</span></div>
      </div>}
    </div>
  );
};
// ===================== 5. Value propositions: each rival's promise, shown inside its real cabin → chips → (later) the table header =====================
const BIG = {x: 140, y: 560, w: 800, h: 960};
const UABIG = {x: 110, y: 600, w: 860, h: 700};
const CHIP = (i) => ({x: 30 + i * 258, y: 438, w: 240, h: 130});
const HEAD = (i) => ({x: 346 + i * 175, y: 470, w: 163, h: 132});
const TABLE_AT = 1e9;
const UA_CHIP_AT = T.book1 + 0.75;
const CHIPS_OUT = SH.ads - 0.4;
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
        {i === 0 && <Sparkles t={t} at={T.luxury - 0.1} pts={[[640, 80, 54], [720, 220, 34], [560, 140, 26]]}/>}
        {i === 0 && t >= T.onPlane2 - 0.08 && <div style={{position: 'absolute', left: 150, top: 100, transform: `rotate(-8deg) scale(${lerp(2.2, 1, spr(t, T.onPlane2 - 0.08, BOUNCY))})`, padding: '14px 28px', borderRadius: 18,
          background: GOLD, border: `6px solid ${INK}`, font: `900 64px ${SANS}`, color: INK, boxShadow: '0 20px 40px rgba(0,0,0,.35)', whiteSpace: 'nowrap', zIndex: 5}}>ON A PLANE!</div>}

      </div>
      {/* which means… */}
      <div style={{position: 'absolute', left: 36, right: 36, top: PH_Y + PH_H + 26}}>
        <div style={{font: `800 20px ${MONO}`, color: GREY, letterSpacing: 3, opacity: t >= meanAt - 0.2 ? 1 : 0.35}}>{i === 0 ? 'TRANSLATION' : 'WHAT THEY SELL'}</div>
        <div style={{marginTop: 10, display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{font: `italic 400 56px/1.04 ${SERIF}`, color: INK}}>
            <span style={{background: t >= meanAt ? `linear-gradient(transparent 58%, ${hexA(r.color, 0.25)} 58%)` : 'none'}}>{typed(t, meanAt, meanAt + 0.7, r.mean)}</span></div>
          {i === 1 && t >= T.world - 0.1 && <div style={{transform: `scale(${spr(t, T.world - 0.1, BOUNCY)})`}}><Globe t={t} size={84} color={r.color}/></div>}
          {i === 2 && t >= T.getting - 0.1 && <svg width="190" height="70" style={{flex: 'none'}}>
            <text x="6" y="50" fontFamily="Manrope" fontWeight="900" fontSize="44" fill={INK}>A</text><text x="160" y="50" fontFamily="Manrope" fontWeight="900" fontSize="44" fill={INK}>B</text>
            <path d="M 44 36 Q 95 -4 150 36" fill="none" stroke={r.color} strokeWidth="5" strokeDasharray="8 8" pathLength={1} strokeDashoffset={1 - prog(t, T.getting - 0.1, 0.7)}/>
            {prog(t, T.toB - 0.2, 0.3) > 0 && <path d="M 30 60 L 170 8" stroke={RED} strokeWidth="6" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - prog(t, T.toB - 0.2, 0.3)}/>}
          </svg>}
        </div>
      </div>
      {i === 0 && <Shine t={t} at={T.luxury} period={1.8} strength={0.3} radius={0}/>}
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
    <Sparkles t={t} at={T.beautiful - 0.15} until={T.postcard - 0.1} pts={[[150, 600, 70], [930, 620, 54], [960, 1260, 76], [110, 1290, 50], [540, 570, 40], [300, 1330, 36], [800, 1320, 44]]}/>
    <Tag t={t} at={T.beautiful - 0.05} x={70} y={1330} rot={-4} bg={GOLD} size={38} until={T.postcard - 0.05}>Beautiful.</Tag>
    <Tag t={t} at={T.poetic - 0.1} x={380} y={1360} rot={3} bg="white" size={36} until={T.postcard - 0.05}>Almost poetic.</Tag>
    <Tag t={t} at={T.iKnow - 0.05} x={760} y={1330} rot={-3} bg={INK} color="white" border={false} size={36} until={T.postcard - 0.05}>I know.</Tag>
    <Stamp t={t} at={Math.max(T.book1 - 0.1, T.postcard + 0.45)} x={540} y={1360} text="NOT A REASON TO BOOK." color={RED} rot={-6} size={54} until={UA_CHIP_AT + 0.1}/>
  </>
);

// ===================== 7. UGANDA — the word, the flag, the crane =====================
const FILL = [IMG.falls, IMG.cassava, IMG.drummers, IMG.luwum, IMG.g3];
// photos in the gallery card, cut on every "The…"
const MONT = [
  {at: T.gorillas - 0.08, img: IMG.g3, pos: '50% 35%', place: 'MOUNTAIN GORILLAS · BWINDI', z: [1.14, 1.02]},
  {at: T.nile - 0.08, img: IMG.falls, pos: '50% 50%', place: 'THE NILE · MURCHISON FALLS', z: [1.0, 1.1], drift: [-30, 0]},
  {at: T.kampala - 0.08, img: IMG.luwum, pos: '50% 50%', place: 'KAMPALA', z: [1.12, 1.02]},
  {at: T.food - 0.08, img: IMG.rolex, pos: '50% 50%', place: 'THE FOOD · A ROLEX IN THE MAKING', z: [1.0, 1.1], drift: [30, 0]},
  {at: T.music - 0.08, img: IMG.drummers, pos: '50% 45%', place: 'THE MUSIC · KIGANDA DRUMMERS', z: [1.1, 1.0]},
  {at: T.people - 0.08, img: IMG.cassava, pos: '50% 50%', place: 'THE PEOPLE', z: [1.02, 1.12]},
];
// the UGANDA card: focus-pulls out of the table cell, then morphs into the header of the gallery
const UGC = {w: 900, h: 430, cy: 905};
const UG_HEAD = {cy: 545, s: 0.5};
const UgCard = ({t}) => {
  const at = T.ug - 0.07;
  if (t < at || t >= SH.aud) return null;
  const s = spr(t, at, {damping: 11, stiffness: 190, mass: 0.7});
  const blurIn = 16 * (1 - prog(t, at, 0.22));
  const toHead = spr(t, SH.gallery - 0.1, SOFT);
  const out = prog(t, SH.aud - 0.32, 0.28);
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
          <div style={{position: 'absolute', left: 38, top: 30, font: `800 22px ${MONO}`, color: GREY, letterSpacing: 3}}>THE REASON TO GO</div>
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
      {t < SH.gallery && <div style={{position: 'absolute', left: 0, right: 0, top: 1170, display: 'flex', justifyContent: 'center', opacity: prog(t, T.ug + 0.45, 0.3) * (1 - prog(t, SH.gallery - 0.3, 0.25)), zIndex: 30}}>
        <span style={{padding: '10px 26px', borderRadius: 999, background: GOLD, border: `4px solid ${INK}`, font: `800 28px ${MONO}`, color: INK, letterSpacing: 3}}>THE PEARL OF AFRICA</span></div>}
    </>
  );
};
// the gallery card (blur swaps between photos) + the persistent "Only in Uganda" checklist
const GAL = {x: 90, y: 690, w: 900, h: 620};
const Gallery = ({t}) => {
  const at0 = SH.gallery;
  if (t < at0 || t >= SH.aud) return null;
  const inS = spr(t, at0, SOFT);
  const out = prog(t, SH.aud - 0.32, 0.28);
  const k = MONT.reduce((acc, m, i) => (t >= m.at ? i : acc), 0);
  const cur = MONT[k], prev = MONT[k - 1];
  const next = MONT[k + 1];
  const swapP = k > 0 ? prog(t, cur.at, 0.2) : 1;
  const ls = spr(t, cur.at + 0.04, BOUNCY);
  const ITEMS = [['Gorillas', 'gorillas'], ['The Nile', 'nile'], ['Kampala', 'kampala'], ['The food', 'food'], ['The music', 'music'], ['The people', 'people']];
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
      <div style={{position: 'absolute', left: 90, top: 1340, width: 900, height: 250, borderRadius: 30, background: 'white', border: `2px solid ${C.edge}`, boxShadow: '0 22px 60px rgba(0,0,0,.10)', ...enter(t, at0 + 0.1, 0.3, 14)}}>
        <div style={{position: 'absolute', left: 30, top: 22, display: 'flex', alignItems: 'center', gap: 12, font: `700 26px ${SANS}`, color: INK}}>What gets people excited
          <span style={{padding: '4px 12px', borderRadius: 999, background: 'rgba(232,163,58,.16)', font: `700 18px ${SANS}`, color: '#C46A12'}}>only in Uganda</span></div>
        <div style={{position: 'absolute', left: 30, right: 30, top: 80, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', rowGap: 18, columnGap: 14}}>
          {ITEMS.map(([lab, cue]) => { const on = t >= T[cue] - 0.05; return (
            <div key={lab} style={{display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 16, background: on ? '#EAF7F0' : C.soft, border: `2px solid ${on ? MINT : C.line}`, font: `800 26px ${SANS}`, color: on ? INK : '#9AA1AD'}}>
              {on ? <span style={{display: 'inline-flex', transform: `scale(${spr(t, T[cue] - 0.05, BOUNCY)})`}}><Check size={30}/></span> : <span style={{width: 30, height: 30, borderRadius: 15, border: `3px solid ${C.line}`}}/>}{lab}</div>); })}
        </div>
      </div>
    </div>
  );
};

// ===================== 9. Match cut: their banner becomes ours (same slot, different job) =====================
const Swap = ({t}) => {
  const at0 = SH.swap;
  const out = prog(t, SH.ug - 0.3, 0.3, Easing.in(Easing.cubic));
  if (t < at0 - 0.05 || out >= 1) return null;
  const inS = spr(t, at0 + 0.05, SOFT);
  const wipe = prog(t, T.start - 0.05, T.take + 0.35 - T.start, Easing.inOut(Easing.cubic));
  const after = wipe > 0.5;
  const dead = prog(t, T.flight - 0.05, 0.35);
  const hit = spr(t, T.take + 0.25, BOUNCY);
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
              {after && <Shine t={t} at={T.take + 0.2} period={2.2} strength={0.3} radius={18}/>}
            </div>
            {after && <div style={{position: 'absolute', inset: -10, borderRadius: 26, border: `6px solid ${GOLD}`, opacity: 1 - prog(t, T.take + 0.25, 0.6), transform: `scale(${1 + prog(t, T.take + 0.25, 0.6) * 0.06})`}}/>}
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
          : <div style={{display: 'inline-block', font: `900 56px ${SANS}`, color: INK, letterSpacing: -1, transform: `scale(${spr(t, T.start + (T.take - T.start) / 2, BOUNCY)})`}}>
            Selling: <span style={{font: `italic 400 70px ${SERIF}`, background: GOLD, padding: '0 12px', borderRadius: 8}}>the reason to go</span></div>}
      </div>
      {t >= T.take + 0.35 && <div style={{position: 'absolute', left: 0, right: 0, top: 1440, textAlign: 'center', ...enter(t, T.take + 0.35, 0.3, 20)}}>
        <span style={{font: `800 24px ${MONO}`, color: GREY, letterSpacing: 4}}>SAME SLOT · SAME SIZE · DIFFERENT JOB</span></div>}
      {t < SH.ug - 0.3 && <HeadCursor t={t} size={120} path={[[960, 1720, T.start - 0.65], [56, 867, T.start - 0.06], [1012, 867, T.take + 0.35], [1200, 1700, T.take + 0.95]]} clicks={[T.start - 0.06]}/>}
    </div>
  );
};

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
// ===================== 11. Direct flights, on a real map (Natural Earth 110m via world-atlas, d3-geo) =====================
// London Gatwick ↔ Entebbe is a nonstop Uganda Airlines route (their own banner: 'Nonstop from Entebbe, 3x weekly').
const CARD = {x: 70, y: 500, w: 940, h: 1110};
const MAP_W = 880, MAP_H = 900;
const EBB_LL = [32.44, 0.04];
const LGW_LL = [-0.19, 51.15], DXB_LL = [55.36, 25.25];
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
// ===================== series pill =====================
const SeriesPill = () => {
  const t = useT();
  if (t < 0.2 || t >= CTA_AT) return null;
  const o = 1 - prog(t, CTA_AT - 0.3, 0.3);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 148, display: 'flex', justifyContent: 'center', opacity: o, zIndex: 40}}>
      <div style={{...enter(t, 0.2, 0.35, 10), display: 'flex', alignItems: 'center', gap: 12, padding: '9px 22px 9px 14px', borderRadius: 999, background: 'white', border: `2px solid ${C.edge}`,
        boxShadow: '0 8px 22px rgba(0,0,0,.06)', font: `700 22px ${SANS}`, color: INK, letterSpacing: 1.5}}>
        <span style={{width: 12, height: 12, borderRadius: 6, background: RED, boxShadow: `0 0 0 ${4 + Math.sin(t * 4) * 2}px ${hexA(RED, 0.18)}`}}/>EP 3 <span style={{color: '#9AA1AD'}}>·</span> IF I RAN THEIR ADS</div>
    </div>
  );
};

// ===================== scenes =====================
const S_MAIN = () => {
  const t = useT();
  const [sx, sy] = shake(t, [T.land0, T.crane0 - 0.1, T.away - 0.1, T.tickets - 0.05, T.onPlane2 - 0.05, Math.max(T.book1 - 0.1, T.postcard + 0.45), T.ugQ - 0.15, T.needTo - 0.15, T.gorilla2, T.homeIs - 0.1, T.dubai + 0.1], 9);
  const [ux, uy] = shake(t, [T.ug - 0.05], 14);
  const on1 = t >= T.first - 0.1 && t < SH.dias, on2 = t >= SH.dias;
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <Opener t={t}/>
      <CraneIntro t={t}/>
      <Timeline t={t}/>
      <TicketIdea t={t}/>
      <Lineup t={t}/>
      <SloganExtras t={t}/>
      <RecentAds t={t}/>
      <VsCard t={t}/>
      <Swap t={t}/>
      <div style={{position: 'absolute', inset: 0, transform: `translate(${ux}px, ${uy}px)`}}>
        <Gallery t={t}/>
        <UgCard t={t}/>
      </div>
      {t >= SH.aud && t < SH.funnel && <div style={{position: 'absolute', inset: 0, opacity: 1 - prog(t, SH.funnel - 0.35, 0.3)}}>
        <NumCard t={t} n={1} title="Tourists" sub="SELL THE DESTINATION" x={50} at={T.two - 0.05} active={on1} dim={on2}/>
        <NumCard t={t} n={2} title="Ugandans abroad" sub="SELL HOME" x={555} at={T.audiences - 0.1} active={on2} dim={on1}/>
      </div>}
      <TourAd t={t}/>
      <Memories t={t}/>
      <HomeAd t={t}/>
      <Funnel t={t}/>
      <RouteCard t={t}/>
      <Ending t={t}/>
      {t >= CTA_AT && <CommentCTA t={t} at={CTA_AT} keyword="UGANDA" typeAt={CTA_AT + 0.4} sendAt={CTA_AT + 1.1} guideAt={CTA_AT + 1.4} head={[540, 760]}
        guide={{title: ['Uganda Airlines', 'ad strategy', '+ 2 campaigns'], tag: 'THE BREAKDOWN', colors: [GOLD, RED, INK]}}/>}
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
  {from: OUTRO, theme: 'white', enter: 'swap', Comp: S_OUTRO},
];
const CAPS_T = CAPS.map((p, i) => ({...p, end: p.end ?? CAPS[i + 1]?.words[0].t}));

// ---------- sound (every cue sits on a visible event) ----------
const CUES = [
  ...stageCues(SCENES),
  // carousel
  c('whoosh_soft', 0.05, 0.5), c('pop_1', 0.25, 0.35), c('whoosh_soft', T.spin, 0.8), ...ticks(T.spin + 0.05, T.land0 - 0.04, 24, 'out', 'tick_a', 0.45), c('success', T.land0), c('pop_4', T.land0 + 0.05),
  c('pop_2', T.national - 0.1, 0.55), c('pop_4', T.crane0 - 0.1, 0.65),
  // history
  c('whoosh', SH.hist, 0.6), c('pop_3', T.shut - 0.05, 0.6), ...ticks(T.then - 0.1, T.eighteen + 0.35, 18, 'linear', 'tick_b', 0.35), c('pop_3', T.came - 0.05, 0.6), c('success', T.came + 0.1, 0.5), c('strike', T.away - 0.1, 0.8),
  // ticket → idea
  c('whoosh', SH.ticket, 0.6), c('strike', T.tickets - 0.05, 0.8), c('whoosh_soft', T.idea - 0.25, 0.7), c('success', T.idea + 0.1, 0.5),
  // rivals
  ...RIVALS.flatMap((r) => [c('whoosh', T[r.cue] - 0.15, 0.55), ...typing(T[r.lineCue] - 0.05, r.line, r.line.length / 0.5, 0.25),
    ...r.shots.slice(1).map((sh) => c('whoosh_soft', T[sh.at] - 0.1, 0.45)), ...r.tags.map(([, cue]) => c('pop_2', T[cue] - 0.08, 0.5)), c('marker', T[r.meanCue] - 0.05, 0.45)]),
  c('pop_4', T.onPlane2 - 0.08, 0.7), c('marker', T.getting - 0.1, 0.4), c('strike', T.toB - 0.2, 0.5),
  // their line → postcard
  c('whoosh', SH.slogan + 0.05, 0.6), ...typing(T.fly1 - 0.05, 'Fly the Crane to the Pearl of Africa.', 37 / (T.africa1 + 0.5 - T.fly1), 0.3), c('success', T.beautiful - 0.1, 0.45), c('pop_2', T.beautiful - 0.05, 0.5),
  c('pop_2', T.poetic - 0.1, 0.5), c('pop_1', T.iKnow - 0.05, 0.5), c('whoosh_soft', T.postcard - 0.15, 0.7), c('strike', Math.max(T.book1 - 0.1, T.postcard + 0.45)), c('whoosh_soft', UA_CHIP_AT, 0.45), c('whoosh', CHIPS_OUT, 0.45),
  // their recent campaigns
  ...RA.map((_, i) => c('pop_1', T.campaigns0 - 0.25 + i * 0.09, 0.4)), c('pop_3', T.functional - 0.05, 0.55), c('pop_3', T.corporate - 0.05, 0.55), c('pop_3', T.safe - 0.05, 0.6),
  c('marker', T.routes - 0.1, 0.5), c('marker', T.fares0 - 0.1, 0.5), c('pop_4', T.bookNow - 0.1, 0.6), c('click', T.bookNow + 0.1, 0.6), c('alert', T.ugQ - 0.15, 0.6), c('click', T.ugQ - 0.05, 0.5),
  // won't outspend / out-luxury → doesn't need to
  c('whoosh', SH.vs, 0.6), c('pop_2', T.outspend - 0.6, 0.5), c('strike', T.outspend + 0.25, 0.6), c('pop_2', T.luxQ - 0.25, 0.5), c('strike', T.luxQ + 0.3, 0.6), c('success', T.needTo - 0.15, 0.7),
  // sell the reason (homepage swap)
  c('pop_2', SH.swap + 0.1, 0.5), c('pop_3', T.stop - 0.1, 0.55), c('strike', T.flight - 0.05), c('click', T.start - 0.06, 0.6), c('whoosh', T.start - 0.05, 0.6), c('success', T.take + 0.25, 0.6),
  // UGANDA + what gets people excited
  c('pop_4', T.ug - 0.05), c('success', T.ug + 0.05, 0.6), c('whoosh', T.ug + 0.15, 0.5), c('marker', T.ug + 0.3, 0.5), c('whoosh', SH.gallery - 0.1, 0.6),
  ...MONT.slice(1).map((m) => c('whoosh_soft', m.at - 0.03, 0.4)), ...['gorillas', 'nile', 'kampala', 'food', 'music', 'people'].map((k) => c('pop_2', T[k] - 0.05, 0.45)),
  // two audiences → tourists
  c('pop_3', T.two - 0.05, 0.55), c('pop_3', T.audiences - 0.1, 0.55), c('whoosh', SH.tour + 0.1, 0.6), c('pop_2', T.aeroplane - 0.2, 0.5), c('strike', T.aeroplane - 0.05, 0.6),
  c('whoosh_soft', T.startWith - 0.1, 0.55), c('pop_3', T.startWith - 0.1, 0.55), c('pop_2', T.headline1 - 0.1, 0.5), ...typing(T.best - 0.15, 'The best part of this flight starts when you land.', 50 / (T.land + 0.6 - T.best), 0.3),
  c('click', T.land + 0.48, 0.5), c('click', T.land + 0.62, 0.5), c('pop_3', T.land + 0.6, 0.5),
  // Ugandans abroad: memories → home
  c('whoosh', SH.dias, 0.55), c('pop_3', T.please - 0.15, 0.55), c('strike', T.gorilla2 - 0.05, 0.7), c('whoosh', T.showUs - 0.3, 0.6),
  ...POLA.map((p) => c('pop_2', T[p.cue] - 0.12, 0.5)), c('pop_4', T.mum - 0.05, 0.55), c('whoosh_soft', T.homeIs - 0.15, 0.6), c('strike', T.homeIs - 0.1, 0.7),
  c('whoosh', SH.homeAd + 0.05, 0.6), ...typing(T.some - 0.1, 'Some flights take you places. This one takes you home.', 54 / (T.home2 + 0.5 - T.some), 0.3), c('pop_2', T.home2 + 0.2, 0.5), c('notify', T.home2 + 0.35, 0.6),
  // funnel
  c('whoosh', SH.funnel + 0.05, 0.6), c('pop_2', T.interest - 0.1, 0.5), ...[0, 1, 2].map((k) => c('pop_1', T.interest + 0.05 + k * 0.15, 0.4)), c('pop_2', T.retarget - 0.1, 0.5), c('success', T.fares2 - 0.1, 0.55),
  // map
  c('whoosh_soft', SH.map, 0.6), c('pop_2', T.london - 0.1, 0.5), c('whoosh', T.london, 0.5), c('pop_3', T.nonstop - 0.1, 0.6), c('alert', T.changing - 0.25, 0.4), c('strike', T.dubai + 0.1, 0.8),
  c('pop_3', T.sandwich - 0.15, 0.55), c('strike', T.sandwich + 0.3, 0.5),
  // ending
  c('whoosh', SH.end + 0.05, 0.6), c('pop_4', T.ugEnd - 0.05, 0.6), c('success', T.ugEnd, 0.5), c('whoosh_soft', T.forUg - 0.15, 0.6), c('pop_4', T.homeEnd - 0.05, 0.6), c('success', T.homeEnd, 0.5),
  c('whoosh', T.after - 0.15, 0.55), ...ticks(T.comeback - 0.2, T.comeback + 0.6, 10, 'linear', 'tick_b', 0.35), c('success', T.comeback + 0.1, 0.7),
  // CTA + outro
  ...typing(CTA_AT + 0.4, 'UGANDA', 6 / 0.3, 0.6), c('send', CTA_AT + 1.1), c('pop_3', CTA_AT + 1.4), c('notify', CTA_AT + 1.9, 0.7),
  ...ticks(T_FOL.fill + 0.07, T_FOL.fill + 0.47, 10, 'out', 'tick_a', 0.35), c('pop_3', T_FOL.button), c('whoosh_soft', T_FOL.cursorIn, 0.7),
  c('click', T_FOL.click), c('success', T_FOL.click + 0.06), c('pop_4', T_FOL.click + 0.2, 0.6), c('whoosh', T_FOL.handle, 0.6), c('marker', T_FOL.handle + 0.6, 0.6),
];
// procedural 12/8 groove (scripts/make_groove.py, sections in groove-sections.json): quiet under the build-up, drops out before "Uganda.", hits on it
const MUSIC = 'projects/uganda-airlines-12/music/groove.wav';
const MUSIC_VOL = 0.058 * Math.pow(10, (META.voiceLufs + 23.9) / 20);

const Video = () => (
  <>
    <Stage scenes={SCENES}/>
    <SeriesPill/>
    <Captions phrases={CAPS_T} theme="white"/>
    <Audio src={staticFile(META.voice)}/>
    <SoundLayer cues={CUES} music={MUSIC} musicVolume={MUSIC_VOL} musicLen={MUSIC_LEN12} loopFrom={0} fadeIn={0.3} fadeOut={1.5}/>
  </>
);

registerRoot(() => <Composition id="Reel" component={Video} durationInFrames={Math.round(END * 30)} fps={30} width={1080} height={1920}/>);
