// uganda-airlines-07 — "If I ran their campaigns", Ep. 3 v7 (adds: what each rival promise means, "very functional / very generic",
// the "Pearl of Africa, and beyond" line). Built on v6: Uganda Airlines. Directed, unhurried voice-over; the carousel lands
// before the brand is said; the old dark beat is now a white "airline choir" / STOP sign / landing sequence; Tarantino-style chapter cards.
// v4 adds (user brief): a slower, comic intro (the 18-year "gap year": shut 2001, back 2019) and their current
// functional ads (cheap flights, low fares, book now, fly direct = what every airline says) before the promises.
// Angle (v3): every big airline owns one promise (Emirates, Qatar Airways, KLM); Uganda Airlines has a
// postcard and will never outdo Emirates. Its one edge is Uganda itself (parks, wildlife, street life, people, nature).
// Two audiences, two approaches: tourists are sold the destination; Ugandans abroad are sold coming home.
// Then one direct flight for both, and two boarding passes: "Uganda" and "Home".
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
import {geoNaturalEarth1, geoPath, geoInterpolate} from 'd3-geo';
import {feature} from 'topojson-client';
import WORLD from 'world-atlas/countries-110m.json';
import {CAPS} from './caps.js';
import WORDS from './words.json';
import META from './meta.json';

const INK = '#131718', RED = '#E91D26', GOLD = '#FFD42A', MINT = '#1FA463';
const PH = (f) => `projects/uganda-airlines-01/photos/${f}`;
const IMG = {
  gatwick: PH('04-parked-aircraft-at-london-gatwick-airpor.jpg'),
  crj: PH('06-uganda-airlines-5x-equ-bombardier-crj-90.jpg'),
  crj2: PH('05-uganda-airlines-5x-equ-bombardier-crj-90.jpg'),
  crj3: PH('07-5xequ-dgaa.jpg'),
  arrivals: PH('20-entebbe-international-airport-2009-001.jpg'),
  rolex: PH('02-changing-the-rolex-egg-1.jpg'),
  rolexShop: PH('01-rolex-chapati-shop.jpg'),
  gorilla: PH('10-mountain-gorilla-toddler-of-the-nkuringo.jpg'),
  nile: PH('11-source-of-the-nile-jinja-uganda.jpg'),
  raft: 'projects/uganda-airlines-02/photos/03-kiira-rafting-in-uganda-is-the-best.jpg',
  falls: 'projects/uganda-airlines-03/photos/03-murchison-falls-uganda-23475021234.jpg',
  fallsTop: 'projects/uganda-airlines-03/photos/02-top-of-murchison-falls.jpg',
  elephant: 'projects/uganda-airlines-03/photos/05-an-african-elephant-in-queen-elizabeth-n.jpg',
  street: 'projects/uganda-airlines-03/photos/04-y-coetsee-kampala-road-intersection-2013.jpg',
  market: 'projects/uganda-airlines-03/photos/07-owino-market-front-view.jpg',
  sunset: 'projects/uganda-airlines-03/photos/06-kampala-sunset-20221101.jpg',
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
T.running = q('marketing', 'running'); T.forEnd = WORDS.find((x) => x.w.startsWith('for')).end; T.ua0 = q('Uganda'); T.spin = T.forEnd - 0.1; T.land0 = T.ua0 - 0.45;
T.yes = q('Yes'); T.ourNat = q('national'); T.crane = q('Crane');
T.quick = q('Quick'); T.chQuick = T.quick; T.shut = q('shut'); T.y2001 = q('two', '2001'); T.came = q('came'); T.y2019 = q('twenty', '2019'); T.eighteen = q('Eighteen', '18');
T.notGap = q('not'); T.longest = q('witness'); T.like = q('like'); T.fit = q('blend');
T.chBecause = q('Because'); T.functional = q('functional'); T.generic = q('generic'); T.veryAir = q('airline'); T.cheap = q('cheap'); T.low = q('Low'); T.book = q('Book'); T.flyDirect = q('Fly'); T.riveting = q('Groundbreaking', 'Ground'); T.lovely = T.riveting; T.saidThat = q('said'); T.every2 = q('Except');
T.every = q('Meanwhile'); T.chMeanwhile = T.every; T.promise = q('promise'); T.emirates = q('Emirates'); T.flyBetter = q('Fly'); T.trE = q('Translation'); T.showers = q('Showers'); T.seat = q('seat');
T.qatar = q('Qatar'); T.going = q('Going'); T.trQ = q('Translation'); T.family = q('family');
T.klm = q('KLM', 'K'); T.travelWell = q('Travel'); T.trK = q('Translation'); T.kinder = q('kinder'); T.dutch = q('Dutch');
T.ua1 = q('Uganda'); T.pearl = q('Pearl'); T.flyCrane = T.pearl; T.beyond = q('beyond'); T.beyondWhere = q('Beyond'); T.buzz = q('Buzz'); T.nothing = q('nothing');
T.postcard = q('postcard'); T.notPromise = q('promise');
T.honest = q('honest'); T.never = q('never'); T.outdo = q('outdo');
T.fleet = q('fleet'); T.lounges = q('lounges'); T.budget = q('budget'); T.towels = q('towels');
T.so = q('So'); T.chSo = T.so; T.backLife = q('life'); T.sounding = q('sounding'); T.else = q('else'); T.stop = q('Stop'); T.plane = q('plane'); T.start = q('start'); T.landing = q('landing');
T.because = q('Because'); T.emWill = q('Emirates'); T.ugReveal = q('Uganda');
T.parks = q('national'); T.wildlife = q('wildlife'); T.street = q('street'); T.people = q('people'); T.nature = q('nature'); T.dubaiBuild = q('Dubai'); T.woke = q('woke');
T.product = q('product'); T.butTwo = q('And'); T.two = q('two'); T.demo = q('demographics'); T.campaigns = q('campaigns');
T.tourists = q('Campaign'); T.tourWord = q('Tourists'); T.destination = q('destination');
T.gorillas = q('gorillas'); T.nile = q('Nile'); T.safari = q('safari'); T.energy = q('energy'); T.kampala = q('Kampala');
T.ugandans = q('Campaign'); T.ugWord = q('Ugandans'); T.dont = q('don'); T.ugandaNo = q('Uganda'); T.know = q('know'); T.better = q('better');
T.home = q('home'); T.coming = T.home - 0.35; T.missing = q('missing'); T.reason = q('reason'); T.travelBack = q('back');
T.both = q('both'); T.direct = q('direct'); T.london = q('London'); T.mumbai = q('Mumbai'); T.joburg = q('Johannesburg'); T.lagos = q('Lagos'); T.africa = q('Africa'); T.layover = q('layover'); T.dubai = q('Dubai'); T.sandwich = q('sandwich'); T.mortgage = q('mortgage');
T.andEnd = q('And'); T.gapEnd = q('witness'); T.becomes = q('becomes'); T.wayTo = q('way'); T.ugandaEnd = q('Uganda');
T.wayHome = q('way'); T.homeEnd = q('home');

const VOICE_END = META.duration;
const CTA_AT = VOICE_END + 0.1;
const OUTRO = VOICE_END + 2.4;
const T_FOL = {at: OUTRO + 0.04, fill: OUTRO + 0.31, button: OUTRO + 0.71, cursorIn: OUTRO + 0.85, click: OUTRO + 1.31, handle: OUTRO + 1.77};
const END = OUTRO + 3.9;

const PUNCH_FROM = T.so - 0.08, PUNCH_TO = T.ugReveal - 0.15;
const UG_FROM = PUNCH_TO, UG_TO = T.butTwo - 0.12;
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
  const u = clamp((t - T.spin) / (T.land0 - T.spin));
  const eased = 1 - Math.pow(1 - u, 3);
  const settle = t > T.land0 ? spring({frame: (t - T.land0) * 30, fps: 30, config: {damping: 10, stiffness: 140, mass: 0.6}}) : 1;
  const angle = t < T.spin ? t * 7 : T.spin * 7 + 600 * eased + (t > T.land0 ? (1 - settle) * 16 : 0);
  const landed = t >= T.land0;
  const [fname, fcol] = FLICK[Math.floor(20 * eased) % FLICK.length];
  const flickBlur = !landed && t >= T.spin ? Math.max(0, 7 * (1 - eased)) : 0;
  const hit = landed ? spr(t, T.land0, BOUNCY) : 0;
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
          {landed && <Shine t={t} at={T.land0} period={2.4} strength={0.3} radius={54}/>}
        </FrontCard>
        {landed && <div style={{position: 'absolute', left: FC.x - FC.w / 2, top: FC.y - FC.h / 2, width: FC.w, height: FC.h, borderRadius: 64, border: `6px solid ${GOLD}`,
          transform: `scale(${1 + prog(t, T.land0, 0.6) * 0.18})`, opacity: 1 - prog(t, T.land0, 0.6)}}/>}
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
          {t >= T.pearl - 0.1 && <div style={{position: 'absolute', left: 50, right: 50, top: 330, padding: '12px 0', textAlign: 'center', background: GOLD, border: `4px solid ${INK}`, borderRadius: 14,
            font: `900 40px ${SANS}`, color: INK, transform: `rotate(-2deg) scale(${spr(t, T.pearl - 0.1, BOUNCY)})`, boxShadow: '0 12px 24px rgba(19,23,24,.2)'}}>The Pearl of Africa<span style={{opacity: t >= T.beyond - 0.05 ? 1 : 0}}>, and beyond.</span></div>}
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
// what each promise is really selling you
const TRANS = [
  {c: '#D71921', name: 'Emirates', at: 'trE', end: 'qatar', lines: [['Luxury.', 'trE'], ['Showers on the plane.', 'showers'], ['A seat nicer than your living room.', 'seat']]},
  {c: '#5C0632', name: 'Qatar Airways', at: 'trQ', end: 'klm', lines: [['The whole world, connected.', 'trQ'], ['…and you’re part of the family.', 'family']]},
  {c: '#00A1DE', name: 'KLM', at: 'trK', end: 'ua1', lines: [['Travel smarter.', 'trK'], ['Travel kinder.', 'kinder'], ['A little more Dutch.', 'dutch']]},
];
const Translation = ({t}) => {
  const k = TRANS.findIndex((x) => t >= T[x.at] - 0.15 && t < T[x.end] - 0.15);
  if (k < 0) return null;
  const x = TRANS[k];
  const s = spr(t, T[x.at] - 0.15, BOUNCY);
  const o = 1 - prog(t, T[x.end] - 0.35, 0.2);
  return (
    <div style={{position: 'absolute', left: 70, top: 1220, width: 940, opacity: o, transform: `translateY(${(1 - s) * 200}px) rotate(${k % 2 ? 1.5 : -1.5}deg)`, zIndex: 8}}>
      <div style={{borderRadius: 36, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 30px 60px rgba(19,23,24,.2)', overflow: 'hidden', display: 'flex'}}>
        <div style={{width: 24, background: x.c}}/>
        <div style={{flex: 1, padding: '26px 32px'}}>
          <div style={{font: `800 24px ${MONO}`, color: '#7A8292', letterSpacing: 3}}>TRANSLATION · {x.name.toUpperCase()}</div>
          {x.lines.map(([l, key], i) => t >= T[key] - 0.1 && (
            <div key={i} style={{marginTop: 10, font: `900 ${i === 0 ? 62 : 46}px/1.1 ${SANS}`, color: INK, letterSpacing: -1.5, ...enter(t, T[key] - 0.1, 0.25, 24)}}>{l}</div>
          ))}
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
      <Translation t={t}/>
      <UACard t={t}/>
      <Tag t={t} at={T.beyondWhere - 0.05} x={600} y={820} rot={5} bg="white" until={T.postcard - 0.1} size={38}>Beyond where?</Tag>
      <Tag t={t} at={T.buzz - 0.05} x={70} y={1450} rot={-4} bg={INK} color="white" border={false} until={T.honest - 0.3} size={36}>To infinity, apparently.</Tag>
      <Tag t={t} at={T.nothing - 0.05} x={520} y={1470} rot={4} bg={RED} color="white" border={false} until={T.honest - 0.3} size={36}>Translation: nothing.</Tag>
      <Stamp t={t} at={T.notPromise - 0.05} x={540} y={1160} text="NOT A PROMISE." color={RED} rot={-7} size={78}/>
    </div>
  );
};

// ---------- SHOT C: the honest scoreboard ----------
const ROWS = [['Fleet', 'fleet'], ['Lounges', 'lounges'], ['Budget', 'budget'], ['Hot towels', 'towels']];
const Scoreboard = ({t}) => {
  const at0 = T.honest - 0.15;
  if (t < at0 || t >= PUNCH_FROM) return null;
  const inS = spr(t, at0, SOFT);
  return (
    <div style={{position: 'absolute', left: 70, top: 500, width: 940, transform: `translateY(${(1 - inS) * 400}px) rotateX(${(1 - inS) * 14}deg)`, opacity: clamp(inS * 2)}}>
      <div style={{borderRadius: 44, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.18)', padding: '30px 38px 34px'}}>
        <div style={{font: `800 22px ${MONO}`, color: '#7A8292', letterSpacing: 3}}>THE HONEST SCOREBOARD</div>
        <div style={{marginTop: 12, font: `900 64px/1 ${SANS}`, color: INK, letterSpacing: -2, ...enter(t, T.never - 0.1, 0.3, 20)}}>
          Outdo <span style={{background: GOLD, padding: '0 10px', borderRadius: 10}}>Emirates</span>?</div>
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
        <div style={{marginTop: 26, textAlign: 'right', font: `600 22px ${MONO}`, color: '#9AA1AD', ...enter(t, T.towels + 0.4, 0.3, 10)}}>(probably)</div>
      </div>
    </div>
  );
};


// ---------- v4 intro: "Yes. Our national airline. The Crane." ----------
const CraneIntro = ({t}) => {
  if (t < T.yes - 0.1 || t >= T.quick - 0.1) return null;
  const s = spr(t, T.crane - 0.1, BOUNCY);
  const wob = t >= T.crane ? Math.sin((t - T.crane) * 9) * 6 * Math.exp(-(t - T.crane) * 2.5) : 0;
  return (
    <>
      <Tag t={t} at={T.ourNat - 0.1} x={60} y={1520} rot={-4} bg={GOLD} until={T.quick - 0.1}>Our national airline</Tag>
      {t >= T.crane - 0.1 && <div style={{position: 'absolute', left: 700, top: 1220, width: 280, height: 280, borderRadius: 140, background: 'white', border: `7px solid ${INK}`, display: 'grid', placeItems: 'center',
        transform: `scale(${s}) rotate(${(1 - s) * -40 + wob}deg)`, boxShadow: '0 30px 60px rgba(19,23,24,.3)', zIndex: 12}}><Tail h={170}/></div>}
      {t >= T.crane + 0.15 && <div style={{position: 'absolute', left: 690, top: 1500, transform: `rotate(-4deg) scale(${spr(t, T.crane + 0.15, BOUNCY)})`, padding: '8px 18px', borderRadius: 12, background: INK, color: 'white', font: `800 28px ${SANS}`, zIndex: 12}}>The Crane</div>}
    </>
  );
};

// ---------- v4: quick history lesson (the 18-year gap year) ----------
const Timeline = ({t}) => {
  const at0 = T.quick - 0.15;
  const out = prog(t, T.like - 0.3, 0.35, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const inS = spr(t, at0, SOFT);
  const fill = prog(t, T.y2019 - 0.1, T.eighteen + 0.5 - T.y2019, Easing.inOut(Easing.cubic));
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
        padding: '12px 26px', borderRadius: 999, background: RED, color: 'white', font: `900 40px ${SANS}`, whiteSpace: 'nowrap', boxShadow: '0 14px 30px rgba(19,23,24,.25)'}}>18 years off</div>}
      {node(A, '2001', 'Shut down', T.shut - 0.05, false)}
      {node(B, '2019', 'Back', T.came - 0.05, true)}
      {t >= T.notGap - 0.05 && <div style={{position: 'absolute', left: (A + B) / 2, top: Y + 70, transform: `translate(-50%, 0) scale(${spr(t, T.notGap - 0.05, BOUNCY)})`, font: `800 32px ${MONO}`, color: '#7A8292', whiteSpace: 'nowrap',
        textDecoration: t >= T.longest ? 'line-through' : 'none'}}>a gap year?</div>}
      {t >= T.longest - 0.05 && <div style={{position: 'absolute', left: A + 60, top: Y - 34, width: B - A - 120, height: 68, background: INK, transform: `scaleX(${prog(t, T.longest - 0.05, 0.25, Easing.out(Easing.cubic))})`, transformOrigin: 'left',
        display: 'grid', placeItems: 'center', font: `900 34px ${MONO}`, color: 'white', letterSpacing: 6}}>REDACTED</div>}
      <Stamp t={t} at={T.longest + 0.25} x={480} y={720} text="WITNESS PROTECTION" color={RED} rot={-5} size={58}/>
    </div>
  );
};

// ---------- v4: their current ads (style) = what every airline says ----------
const TILE_W = 300, TILE_H = 372;
const GRID_X = (i) => 540 - TILE_W * 1.5 - 24 + (i % 3) * (TILE_W + 24);
const GRID_Y = (i) => 560 + Math.floor(i / 3) * (TILE_H + 24);
const AIR = [
  ['skyways', '#3D63DD', 'Cheap flights!', '30% 50%'], ['aero_one', '#2BA6A0', 'Low fares.', '70% 60%'], ['jetline', '#7A5AF8', 'Book now.', '55% 40%'],
  ['flyco', '#3A7BD5', 'Fly direct.', '15% 50%'], null, ['nimbus_air', '#14A3C7', 'Great deals.', '85% 50%'],
  ['cloudjet', '#5B6CF0', 'Book now!', '45% 70%'], ['horizon', '#1E9E8C', 'Fly direct.', '60% 30%'], ['azure_air', '#8B5CF6', 'Low fares!', '25% 40%'],
];
const Tile = ({name, color, headline, pos, ua, img = IMG.gatwick}) => (
  <div style={{width: TILE_W, height: TILE_H, borderRadius: 24, overflow: 'hidden', background: 'white', border: `3px solid ${ua ? INK : C.edge}`, boxSizing: 'border-box', boxShadow: '0 18px 40px rgba(19,23,24,.12)'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 10, height: 56, padding: '0 14px'}}>
      <div style={{width: 32, height: 32, borderRadius: 16, background: ua ? 'white' : color, border: ua ? `2px solid ${C.edge}` : 'none', display: 'grid', placeItems: 'center', overflow: 'hidden'}}>{ua && <Tail h={20}/>}</div>
      <div><div style={{font: `700 16px ${SANS}`, color: '#111'}}>{name}</div><div style={{font: `500 12px ${SANS}`, color: '#777'}}>Sponsored</div></div>
    </div>
    <div style={{position: 'relative', width: TILE_W, height: TILE_W - 6, overflow: 'hidden'}}>
      <Img src={staticFile(img)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: 'scale(1.6)'}}/>
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${hexA(color, 0.15)}, ${hexA(color, 0.78)})`}}/>
      <div style={{position: 'absolute', left: 16, right: 16, bottom: 18, font: `900 34px/1.02 ${SANS}`, color: 'white', letterSpacing: -1}}>{headline}</div>
    </div>
  </div>
);
const UA_LINES = [['Cheap flights.', 'cheap'], ['Low fares.', 'low'], ['Book now.', 'book'], ['Fly direct.', 'flyDirect']];
const CurrentAds = ({t}) => {
  const at0 = T.like - 0.15;
  const out = T.every - 0.3;
  if (t < at0 || t >= out + 0.6) return null;
  const grey = prog(t, T.every2, 0.5);
  const uaIn = spr(t, T.fit - 0.35, {damping: 7, stiffness: 160, mass: 0.7});
  const squeeze = t >= T.fit - 0.35 ? 1 + Math.sin((t - T.fit + 0.35) * 14) * 0.08 * Math.exp(-(t - T.fit + 0.35) * 3) : 1;
  const k = UA_LINES.reduce((acc, [, key], i) => (t >= T[key] - 0.05 ? i : acc), -1);
  const uaLine = k < 0 ? 'Fly with us.' : UA_LINES[k][0];
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <Pill t={t} at={T.functional - 0.4} y={480} size={36} until={out}>Their campaigns right now <span style={{font: `700 20px ${MONO}`, color: '#7A8292'}}>(style · concept)</span></Pill>
      {AIR.map((a, i) => {
        if (i === 4) return null;
        const order = [0, 1, 2, 3, 0, 4, 5, 6, 7][i];
        const inS = spr(t, at0 + 0.05 + order * 0.05, BOUNCY);
        const fall = prog(t, out + (i % 3) * 0.05 + Math.floor(i / 3) * 0.04, 0.45, Easing.in(Easing.cubic));
        const pulse = t >= T.every2 && t < T.every2 + 0.5 ? 1 + Math.sin((t - T.every2) * 20 + i) * 0.03 : 1;
        return (
          <div key={i} style={{position: 'absolute', left: GRID_X(i), top: GRID_Y(i), transform: `translateY(${(1 - inS) * 160 + fall * 1000}px) rotate(${fall * (i % 2 ? 14 : -14)}deg) scale(${(0.6 + 0.4 * inS) * pulse})`,
            opacity: clamp(inS * 2) * (1 - fall), filter: grey > 0 ? `grayscale(${grey * 0.9})` : undefined}}>
            <Tile name={a[0]} color={a[1]} headline={a[2]} pos={a[3]}/>
          </div>
        );
      })}
      {t >= T.fit - 0.35 && (() => {
        const fall = prog(t, out + 0.08, 0.45, Easing.in(Easing.cubic));
        return (
          <div style={{position: 'absolute', left: GRID_X(4), top: GRID_Y(4), transform: `translateY(${(1 - uaIn) * 900 + fall * 1000}px) scale(${squeeze}, ${2 - squeeze})`, opacity: 1 - fall, zIndex: 5,
            filter: grey > 0 ? `grayscale(${grey * 0.9})` : undefined}}>
            <Tile name="ugandaairlines" color={INK} headline={uaLine} pos="40% 50%" ua img={IMG.crj2}/>
          </div>
        );
      })()}
      {UA_LINES.map(([lab, key], i) => i === k && t < T.lovely && (
        <div key={i} style={{position: 'absolute', left: 540, top: GRID_Y(4) - 30, transform: `translate(-50%, 0) rotate(${i % 2 ? 4 : -4}deg) scale(${spr(t, T[key] - 0.05, BOUNCY)})`, zIndex: 9,
          padding: '10px 22px', borderRadius: 14, background: GOLD, border: `4px solid ${INK}`, font: `900 30px ${SANS}`, color: INK, letterSpacing: 1, whiteSpace: 'nowrap', boxShadow: '0 14px 30px rgba(19,23,24,.25)'}}>{lab.toUpperCase()}</div>
      ))}
      <Tag t={t} at={T.fit - 0.2} x={640} y={1300} rot={5} bg={INK} color="white" border={false} size={32} until={T.functional - 0.1}>trying very hard to blend in</Tag>
      <Stamp t={t} at={T.functional - 0.05} x={300} y={760} text="VERY FUNCTIONAL" color={INK} rot={-6} size={52} until={T.cheap - 0.1}/>
      <Stamp t={t} at={T.generic - 0.05} x={780} y={1080} text="VERY GENERIC" color={RED} rot={5} size={52} until={T.cheap - 0.1}/>
      <Stamp t={t} at={T.veryAir - 0.1} x={540} y={1420} text="VERY, VERY AIRLINE" color={INK} rot={-3} size={56} until={T.cheap - 0.1}/>
      <Tag t={t} at={T.saidThat - 0.1} x={70} y={1300} rot={-4} bg="white" until={T.every2 - 0.05} size={34}>No airline has ever said that…</Tag>
      <Tag t={t} at={T.every2 - 0.05} x={380} y={1630} rot={2} bg={INK} color="white" border={false} size={32} until={out}>…except all of them</Tag>
      <Stamp t={t} at={T.riveting} x={540} y={1010} text="GROUNDBREAKING." color={INK} rot={-7} size={80} until={out}/>
      {t >= T.every2 + 0.2 && t < out && ['z', 'z', 'Z'].map((z, kk) => {
        const d = t - T.every2 - 0.2 - kk * 0.12;
        if (d < 0) return null;
        const u = (d % 1.2) / 1.2;
        return <div key={kk} style={{position: 'absolute', left: 820 + kk * 46 + u * 40, top: 900 - u * 160 - kk * 30, font: `900 ${50 + kk * 16}px ${SANS}`, color: INK, opacity: 1 - u, zIndex: 21}}>{z}</div>;
      })}
    </div>
  );
};


// ---------- the turn (white, fun, image-led): airline choir → STOP + cane hook → the landing (runway touchdown → Uganda teaser) → the slot ----------
const CHOIR = [['#3D63DD', 'skyways', '30% 50%'], ['#2BA6A0', 'aero_one', '70% 55%'], ['#7A5AF8', 'jetline', '55% 40%'], [null, 'ugandaairlines', '40% 50%'], ['#14A3C7', 'nimbus', '85% 50%'], ['#5B6CF0', 'cloudjet', '15% 45%']];
const StopSign = ({size = 300}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <polygon points="30,2 70,2 98,30 98,70 70,98 30,98 2,70 2,30" fill={RED} stroke="white" strokeWidth="5"/>
    <polygon points="30,2 70,2 98,30 98,70 70,98 30,98 2,70 2,30" fill="none" stroke={INK} strokeWidth="1.5"/>
    <text x="50" y="62" textAnchor="middle" fontFamily="Manrope" fontWeight="900" fontSize="31" fill="white" letterSpacing="1">STOP</text>
  </svg>
);
const BigX = ({size = 420}) => (
  <svg width={size} height={size} viewBox="0 0 100 100"><path d="M14 14 L86 86 M86 14 L14 86" stroke={RED} strokeWidth="16" strokeLinecap="round"/></svg>
);
const Hook = ({w = 520}) => (
  <svg width={w} height={w * 0.5} viewBox="0 0 200 100"><path d="M0 18 H150 a32 32 0 1 1 -32 32 v18" fill="none" stroke="#8B5A2B" strokeWidth="12" strokeLinecap="round"/><path d="M0 18 H150 a32 32 0 1 1 -32 32 v18" fill="none" stroke="#B9874F" strokeWidth="5" strokeLinecap="round"/></svg>
);
const Notes = ({t, at, x, y}) => t < at ? null : ['♪', '♫', '♪'].map((ch, k) => {
  const d = t - at - k * 0.18; if (d < 0) return null;
  const u = (d % 1.1) / 1.1;
  return <div key={k} style={{position: 'absolute', left: x + k * 34 + Math.sin(u * 6 + k) * 14, top: y - u * 120, font: `900 ${40 + k * 6}px ${SANS}`, color: INK, opacity: 1 - u}}>{ch}</div>;
});
const PlaneSil = ({w = 300, color = INK}) => (
  <svg width={w} height={w * 0.42} viewBox="0 0 240 100">
    <path d="M8 58 C40 50 150 44 196 44 C214 44 232 48 234 56 C232 63 214 66 196 66 L74 66 L44 92 L28 92 L44 66 L24 66 L12 78 L2 78 L8 62 Z" fill={color}/>
    <path d="M118 46 L150 6 L166 6 L150 46 Z" fill={color}/>
    {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <rect key={k} x={92 + k * 12} y={50} width={6} height={6} rx={2} fill="white" opacity=".85"/>)}
  </svg>
);
const S_PUNCH = () => {
  const t = useT();
  const [sx, sy] = shake(t, [T.else + 0.05, T.stop, T.landing + 0.05], 14);
  const choirOut = prog(t, T.stop - 0.35, 0.3, Easing.in(Easing.cubic));
  const sing = t >= T.sounding - 0.1;
  const planeIn = spr(t, T.stop - 0.25, SOFT);
  const hookIn = prog(t, T.plane + 0.05, 0.25, Easing.out(Easing.cubic));
  const yank = prog(t, T.plane + 0.35, 0.4, Easing.in(Easing.back(1.6)));
  const stopS = spr(t, T.stop - 0.05, {damping: 7, stiffness: 260, mass: 0.6});
  // the landing: a plane glides down onto a runway, smoke on touchdown, then Uganda arrives
  const glide = prog(t, T.start - 0.1, T.landing + 0.05 - (T.start - 0.1), Easing.inOut(Easing.cubic));
  const touched = t >= T.landing + 0.05;
  const reveal = spr(t, T.landing + 0.35, {damping: 13, stiffness: 120, mass: 0.9});
  const slam = spr(t, T.landing - 0.04, {damping: 8, stiffness: 260, mass: 0.6});
  const toSlot = prog(t, T.because - 0.15, 0.45, Easing.inOut(Easing.cubic));
  const slotIn = spr(t, T.emWill - 0.2, BOUNCY);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      {/* 1 — the airline choir: everyone sings the same song (Uganda Airlines included) */}
      {choirOut < 1 && t < T.stop && <div style={{position: 'absolute', inset: 0, opacity: 1 - choirOut}}>
        <Pill t={t} at={PUNCH_FROM + 0.1} y={480} size={40} until={T.stop}>The airline choir</Pill>
        {CHOIR.map(([col, name, pos], i) => {
          const x = 90 + (i % 3) * 320, y = 620 + Math.floor(i / 3) * 480;
          const s = spr(t, PUNCH_FROM + 0.15 + i * 0.07, BOUNCY);
          const ua = col == null;
          const b = sing ? Math.abs(Math.sin((t - T.sounding) * 7 + i * 0.4)) * -18 : 0;
          return (
            <div key={i} style={{position: 'absolute', left: x, top: y + b, width: 260, transform: `scale(${s}) rotate(${sing ? Math.sin((t - T.sounding) * 7 + i) * 3 : 0}deg)`, textAlign: 'center'}}>
              <div style={{height: 96, position: 'relative'}}>
                {sing && <div style={{position: 'absolute', left: 5, right: 5, top: 0, padding: '14px 0', borderRadius: 22, background: ua ? GOLD : 'white', border: `4px solid ${INK}`, font: `900 32px ${SANS}`, color: INK,
                  transform: `scale(${spr(t, T.sounding - 0.1 + (i % 3) * 0.04, BOUNCY)})`}}>Cheap flights!
                  <div style={{position: 'absolute', left: 110, bottom: -18, width: 0, height: 0, borderLeft: '14px solid transparent', borderRight: '14px solid transparent', borderTop: `18px solid ${INK}`}}/></div>}
              </div>
              <div style={{position: 'relative', width: 210, height: 210, margin: '0 auto', borderRadius: 105, overflow: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 20px 40px rgba(19,23,24,.25)'}}>
                <Img src={staticFile(ua ? IMG.crj : IMG.gatwick)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: 'scale(1.5)'}}/>
                {!ua && <div style={{position: 'absolute', inset: 0, background: hexA(col, 0.45)}}/>}
                {ua && <div style={{position: 'absolute', right: 8, bottom: 8, width: 70, height: 70, borderRadius: 35, background: 'white', border: `3px solid ${INK}`, display: 'grid', placeItems: 'center'}}><Tail h={42}/></div>}
              </div>
              <div style={{marginTop: 12, font: `800 24px ${MONO}`, color: '#5A6475'}}>{name}</div>
              {sing && <Notes t={t} at={T.sounding + i * 0.05} x={150} y={140}/>}
            </div>
          );
        })}
        {t >= T.else && <div style={{position: 'absolute', left: 540 - 240, top: 680, transform: `scale(${lerp(2, 1, spr(t, T.else, BOUNCY))}) rotate(${(1 - spr(t, T.else, BOUNCY)) * 30}deg)`, zIndex: 20}}><BigX size={480}/></div>}
        <Stamp t={t} at={T.else + 0.15} x={540} y={1600} text="SAME SONG." color={INK} rot={-4} size={70}/>
      </div>}
      {/* 2 — stop selling the plane (STOP sign, then the vaudeville hook drags it off) */}
      {t >= T.stop - 0.25 && t < T.start + 0.3 && <div style={{position: 'absolute', inset: 0}}>
        <div style={{position: 'absolute', left: 90, top: 700, width: 900, height: 560, transform: `translateX(${(1 - planeIn) * 900 - yank * 1500}px) rotate(${(1 - planeIn) * 8 - yank * 20}deg)`}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 36, overflow: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 40px 80px rgba(19,23,24,.3)'}}>
            <Img src={staticFile(IMG.crj2)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.05 + 0.05 * Math.sin(t * 2)})`}}/>
            <div style={{position: 'absolute', left: 26, top: 24, padding: '8px 18px', borderRadius: 999, background: 'rgba(0,0,0,.55)', font: `800 26px ${MONO}`, color: 'white'}}>THE PLANE</div>
          </div>
          {hookIn > 0 && <div style={{position: 'absolute', left: -560 + hookIn * 120, top: 180}}><Hook w={560}/></div>}
        </div>
        {t >= T.stop - 0.05 && <div style={{position: 'absolute', left: 540 - 160, top: 500, transform: `scale(${lerp(2.4, 1, stopS)}) rotate(${(1 - stopS) * -40 + 6}deg)`, filter: 'drop-shadow(0 20px 30px rgba(0,0,0,.35))', zIndex: 10, opacity: 1 - yank}}><StopSign size={320}/></div>}
      </div>}
      {/* 3 — start selling the landing */}
      {t >= T.start - 0.1 && <div style={{position: 'absolute', inset: 0}}>
        {/* runway in perspective */}
        {!touched || reveal < 1 ? <div style={{position: 'absolute', left: 0, right: 0, top: 900, height: 700, opacity: 1 - reveal}}>
          <svg width="1080" height="700">
            <polygon points="380,0 700,0 1060,700 20,700" fill="#3B4252"/>
            {Array.from({length: 9}, (_, k) => { const y0 = (k / 9) ** 1.6 * 700, y1 = ((k + 0.45) / 9) ** 1.6 * 700; const w0 = 4 + y0 * 0.02, w1 = 4 + y1 * 0.02;
              return <polygon key={k} points={`${540 - w0},${y0} ${540 + w0},${y0} ${540 + w1},${y1} ${540 - w1},${y1}`} fill="white" opacity=".9"/>; })}
            <polygon points="380,0 392,0 60,700 20,700" fill="white" opacity=".85"/><polygon points="688,0 700,0 1060,700 1020,700" fill="white" opacity=".85"/>
          </svg>
        </div> : null}
        {reveal < 1 && (() => {
          const px = lerp(1250, 470, glide), py = lerp(380, 1000, glide);
          const sc = lerp(0.5, 1.5, glide), rot = lerp(-12, -2, glide);
          return <div style={{position: 'absolute', left: px - 225, top: py - 95, transform: `scale(${sc}) rotate(${rot}deg)`, opacity: 1 - reveal, filter: 'drop-shadow(0 30px 30px rgba(0,0,0,.25))'}}><PlaneSil w={450}/></div>;
        })()}
        {touched && reveal < 1 && [0, 1, 2, 3, 4].map((k) => {
          const d = t - T.landing - 0.05 - k * 0.04; if (d < 0) return null;
          const u = clamp(d / 0.8);
          return <div key={k} style={{position: 'absolute', left: 560 + k * 40 + u * 90, top: 1060 - u * 70 - k * 8, width: 90 + u * 160, height: 90 + u * 160, marginLeft: -(45 + u * 80), marginTop: -(45 + u * 80),
            borderRadius: '50%', background: `radial-gradient(circle, rgba(220,224,230,${0.9 * (1 - u)}), rgba(220,224,230,0) 70%)`}}/>;
        })}
        {/* Uganda arrives */}
        {t >= T.landing + 0.3 && <div style={{position: 'absolute', left: 90, top: lerp(640, 540, toSlot), width: 900, height: lerp(720, 470, toSlot), transform: `scale(${lerp(0.6, 1, reveal)}) rotate(${(1 - reveal) * -5}deg)`, opacity: clamp(reveal * 2)}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 36, overflow: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 40px 80px rgba(19,23,24,.3)'}}>
            <Img src={staticFile(IMG.arrivals)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.15 - 0.15 * reveal})`}}/>
            <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,.6))'}}/>
            <div style={{position: 'absolute', left: 28, bottom: 26, font: `700 26px ${MONO}`, color: 'white', letterSpacing: 2}}>ENTEBBE · WELCOME TO UGANDA</div>
          </div>
          {[[IMG.gorilla, '50% 30%', -260, 120, -8], [IMG.falls, '50% 40%', 700, 60, 7], [IMG.market, '50% 60%', 660, 470, -5]].map(([im, pos, x, y, r], k) => {
            const s = spr(t, T.landing + 0.55 + k * 0.12, BOUNCY);
            return <div key={k} style={{position: 'absolute', left: x, top: y * lerp(1, 0.65, toSlot), width: 300, height: 220, borderRadius: 22, overflow: 'hidden', border: `5px solid ${INK}`, boxShadow: '0 20px 40px rgba(19,23,24,.3)',
              transform: `scale(${s * lerp(1, 0.75, toSlot)}) rotate(${r}deg)`, opacity: 1 - toSlot * 0.4}}><Img src={staticFile(im)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}}/></div>;
          })}
        </div>}
        {t >= T.landing - 0.04 && <div style={{position: 'absolute', left: 0, right: 0, top: lerp(560, 470, toSlot), textAlign: 'center', zIndex: 12}}>
          <span style={{display: 'inline-block', padding: '8px 40px 20px', background: GOLD, color: INK, font: `900 128px/1 ${SANS}`, letterSpacing: -5, borderRadius: 18, border: `6px solid ${INK}`,
            transform: `rotate(${-4 + (1 - slam) * 10}deg) scale(${lerp(2.4, 1, slam) * lerp(1, 0.62, toSlot)})`, boxShadow: '0 30px 60px rgba(19,23,24,.35)'}}>the landing.</span></div>}
        {t >= T.emWill - 0.2 && <div style={{position: 'absolute', left: 90, right: 90, top: 1090, textAlign: 'center', transform: `translateY(${(1 - slotIn) * 80}px)`, opacity: clamp(slotIn * 2)}}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, font: `900 52px ${SANS}`, color: INK}}>
            <Mask src="logos/emirates.svg" size={74} color="#D71921"/> will never have:</div>
          <div style={{position: 'relative', margin: '30px auto 0', width: 760, height: 260, borderRadius: 36, border: `7px dashed ${INK}`, overflow: 'hidden', background: '#FFF8DA'}}>
            <div style={{position: 'absolute', inset: 0, display: 'flex'}}>
              {[IMG.gorilla, IMG.elephant, IMG.falls, IMG.street].map((im, k) => <Img key={k} src={staticFile(im)} style={{width: '25%', height: '100%', objectFit: 'cover', filter: 'blur(10px) saturate(1.2)', opacity: 0.6}}/>)}
            </div>
            <div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', font: `900 150px ${SANS}`, color: INK, transform: `rotate(${Math.sin(t * 3) * 10}deg) scale(${1 + Math.sin(t * 6) * 0.05})`}}>?</div>
          </div>
        </div>}
      </div>}
    </AbsoluteFill>
  );
};

// ---------- Tarantino-style chapter cards (quick pattern interrupts, in the airline's yellow) ----------
const CHAPTER_WORDS = [['ONE', 'The Gap Year', 'chQuick'], ['TWO', 'The Copycat', 'chBecause'], ['THREE', 'The Big Boys', 'chMeanwhile'], ['FOUR', 'The Secret Weapon', 'chSo']];
const CHAPTER_LEN = 0.8;
const Grain = ({t}) => (
  <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, opacity: 0.18, mixBlendMode: 'multiply'}}>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={Math.floor(t * 24) % 50}/></filter>
    <rect width="1080" height="1920" filter="url(#grain)"/>
  </svg>
);
const CH_ART = {chQuick: IMG.crj3, chBecause: IMG.gatwick, chMeanwhile: IMG.crj, chSo: IMG.gorilla};
const Chapters = () => {
  const t = useT();
  const ch = CHAPTER_WORDS.find(([, , k]) => t >= T[k] - CHAPTER_LEN - 0.05 && t < T[k] - 0.05);
  if (!ch) return null;
  const [num, title, k] = ch;
  const a = T[k] - CHAPTER_LEN - 0.05;
  const u = (t - a) / CHAPTER_LEN;
  const jx = Math.sin(t * 61) * 3, jy = Math.cos(t * 47) * 3;
  const inS = spr(t, a, {damping: 10, stiffness: 300, mass: 0.5});
  const fade = 1 - prog(t, a + CHAPTER_LEN - 0.12, 0.12);
  return (
    <AbsoluteFill style={{background: GOLD, opacity: fade, transform: `translate(${jx}px, ${jy}px)`, zIndex: 50}}>
      <div style={{position: 'absolute', left: 240, top: 420, width: 600, height: 300, borderRadius: 28, overflow: 'hidden', border: `6px solid ${INK}`, transform: `rotate(-3deg) scale(${lerp(0.8, 1, inS)})`}}>
        <Img src={staticFile(CH_ART[k])} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1) contrast(1.2)', transform: `scale(${1.1 + u * 0.1})`}}/>
      </div>
      <div style={{position: 'absolute', inset: 40, border: `6px solid ${INK}`}}/>
      <div style={{position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center', transform: `scale(${lerp(1.25, 1, inS)})`}}>
        <div style={{font: `italic 400 92px ${SERIF}`, color: INK}}>Chapter {num.toLowerCase()}</div>
        <div style={{marginTop: 20, font: `900 120px/0.95 ${SANS}`, color: INK, letterSpacing: -4, textTransform: 'uppercase'}}>{title}</div>
        <div style={{margin: '34px auto 0', width: 200 * clamp(u * 2), height: 10, background: RED}}/>
      </div>
      <Grain t={t}/>
    </AbsoluteFill>
  );
};

// ---------- yellow chapter: "Uganda." → the product montage ----------
const PRODUCT = [
  {k: 'parks', label: 'The national parks', img: IMG.falls, pos: '50% 40%'},
  {k: 'wildlife', label: 'The wildlife', img: IMG.elephant, pos: '50% 50%'},
  {k: 'street', label: 'The street life', img: IMG.street, pos: '50% 50%'},
  {k: 'people', label: 'The people', img: IMG.market, pos: '50% 60%'},
  {k: 'nature', label: 'The nature', img: IMG.fallsTop, pos: '50% 50%'},
];
// card slots: 2 columns + a centred fifth
const SLOTS = [[60, 690, -4], [550, 670, 3], [60, 1040, 3], [550, 1020, -3], [305, 1375, 1]];
const S_UG = () => {
  const t = useT();
  const [sx, sy] = shake(t, [T.ugReveal, T.product], 12);
  const word = spr(t, T.ugReveal - 0.05, {damping: 8, stiffness: 240, mass: 0.6});
  const up = spr(t, T.parks - 0.25, SOFT);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: lerp(780, 335, up), textAlign: 'center'}}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 26, transform: `scale(${lerp(2.2, 1, word) * lerp(1, 0.55, up)}) rotate(${(1 - word) * -8}deg)`, transformOrigin: 'center'}}>
          <span style={{font: `900 230px/1 ${SANS}`, color: INK, letterSpacing: -10}}>Uganda.</span>
          <Tail h={170}/>
        </div>
      </div>
      {PRODUCT.map((p, i) => {
        const at = T[p.k] - 0.1;
        if (t < at) return null;
        const s = spr(t, at, BOUNCY);
        const [x, y, r] = SLOTS[i];
        const W = 470, H = i === 4 ? 330 : 330;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: W, height: H, transform: `translateY(${(1 - s) * 600}px) rotate(${r + (1 - s) * 12}deg) scale(${0.7 + 0.3 * s})`, zIndex: 2 + i}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 30, overflow: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 30px 60px rgba(19,23,24,.35)', background: '#222'}}>
              <Img src={staticFile(p.img)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: p.pos}}/>
              <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,.72))'}}/>
              <div style={{position: 'absolute', left: 22, right: 22, bottom: 20, font: `900 44px/1 ${SANS}`, color: 'white', letterSpacing: -1.5}}>{p.label}</div>
            </div>
          </div>
        );
      })}
      <Tag t={t} at={T.dubaiBuild - 0.05} x={50} y={548} rot={-4} bg="#EEF0F4" color="#5A6475" size={34} until={T.product - 0.1}>Dubai: had to build it</Tag>
      <Tag t={t} at={T.woke - 0.05} x={500} y={585} rot={3} bg="white" size={34} until={T.product - 0.1}>Uganda: woke up like this</Tag>
      <Stamp t={t} at={T.product - 0.05} x={540} y={1060} text="THAT’S THE PRODUCT." color={RED} rot={-6} size={70}/>
    </AbsoluteFill>
  );
};

// ---------- two audiences, two ads ----------
const AUD = [
  {n: 1, title: 'Tourists', sub: 'Never been to Uganda', img: IMG.elephant, pos: '50% 50%', chip: GOLD},
  {n: 2, title: 'Ugandans abroad', sub: 'Know it better than you', img: IMG.sunset, pos: '50% 50%', chip: 'white'},
];
const TwoPeople = ({t}) => {
  const at0 = UG_TO + 0.05;
  const out = prog(t, T.tourists - 0.1, 0.35, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <Pill t={t} at={T.two - 0.05} y={470} size={42} until={T.tourists}>1 product · 2 demographics</Pill>
      {AUD.map((a, i) => {
        const inS = spr(t, at0 + 0.1 + i * 0.12, BOUNCY);
        return (
          <div key={i} style={{position: 'absolute', left: 50 + i * 500, top: 590, width: 480, height: 900, transform: `translateY(${(1 - inS) * 400 + out * (i ? 300 : -200)}px) scale(${lerp(0.8, 1, inS)}) rotate(${(i ? 3 : -3)}deg)`,
            opacity: clamp(inS * 2) * (1 - out)}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 40, overflow: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 40px 80px rgba(19,23,24,.25)'}}>
              <Img src={staticFile(a.img)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: a.pos}}/>
              <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,.1), rgba(0,0,0,0) 35%, rgba(0,0,0,.75))'}}/>
              <div style={{position: 'absolute', left: 26, top: 26, padding: '10px 20px', borderRadius: 999, background: a.chip, border: `4px solid ${INK}`, font: `900 28px ${SANS}`, color: INK}}>CAMPAIGN {a.n}</div>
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

// ad editor: one card, the headline can be typed, struck out and replaced
const EditorCard = ({t, at, n, audience, chipGold, children}) => {
  const inS = spr(t, at, SOFT);
  return (
    <div style={{position: 'absolute', left: 60, top: 500, width: 960, transform: `translateY(${(1 - inS) * 300}px) scale(${lerp(0.9, 1, inS)})`, opacity: clamp(inS * 2)}}>
      <div style={{borderRadius: 40, background: 'white', border: `5px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.2)', overflow: 'hidden'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '24px 32px', borderBottom: `2px solid ${C.line}`}}>
          <div style={{width: 60, height: 60, borderRadius: 16, border: `2px solid ${C.edge}`, display: 'grid', placeItems: 'center'}}><Tail h={40}/></div>
          <div style={{font: `800 34px ${SANS}`, color: INK}}>Campaign {n}</div>
          <div style={{marginLeft: 'auto', padding: '8px 16px', borderRadius: 10, background: C.soft, border: `2px solid ${C.edge}`, font: `700 20px ${MONO}`, color: '#555', letterSpacing: 2}}>CONCEPT</div>
        </div>
        <div style={{padding: '24px 32px 30px'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, ...enter(t, at + 0.15, 0.3, 14)}}>
            <div style={{font: `700 22px ${MONO}`, color: '#8A8F99', letterSpacing: 2}}>AUDIENCE</div>
            <div style={{padding: '10px 20px', borderRadius: 999, background: chipGold ? GOLD : INK, color: chipGold ? INK : 'white', border: `3px solid ${INK}`, font: `800 30px ${SANS}`}}>{audience}</div>
          </div>
          <div style={{marginTop: 22, font: `700 22px ${MONO}`, color: '#8A8F99', letterSpacing: 2}}>WHAT WE SELL</div>
          <div style={{position: 'relative', marginTop: 12, minHeight: 120, padding: '18px 24px', borderRadius: 22, border: `3px solid ${RED}`, background: '#FFFDF3', font: `900 84px/1.06 ${SANS}`, color: INK, letterSpacing: -3}}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
const Caret = ({t, on}) => <span style={{opacity: on && Math.floor(t * 3) % 2 === 0 ? 1 : 0, color: RED}}>|</span>;
const TOUR_PICS = [
  {k: 'gorillas', label: 'The gorillas', img: IMG.gorilla, pos: '50% 30%'},
  {k: 'nile', label: 'The Nile', img: IMG.raft, pos: '50% 50%'},
  {k: 'safari', label: 'The safari', img: IMG.elephant, pos: '50% 50%'},
  {k: 'kampala', label: 'Kampala', img: IMG.street, pos: '50% 50%', at: 'energy'},
];
const TourAd = ({t}) => {
  const at = T.tourists - 0.1, out = T.ugandans - 0.5;
  if (t < at || t >= out + 0.3) return null;
  const o = prog(t, out, 0.3, Easing.in(Easing.cubic));
  const head = typed(t, T.destination - 0.1, T.destination + 0.5, 'The destination.');
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - o, transform: `translateX(${-o * 300}px)`}}>
      <EditorCard t={t} at={at} n={1} audience="Tourists" chipGold>{head}<Caret t={t} on={t < T.destination + 0.7}/></EditorCard>
      {TOUR_PICS.map((p, i) => {
        const pat = T[p.at ?? p.k] - 0.1;
        if (t < pat) return null;
        const s = spr(t, pat, BOUNCY);
        const x = 60 + (i % 2) * 490, y = 1110 + Math.floor(i / 2) * 310;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: 470, height: 290, transform: `translateY(${(1 - s) * 500}px) rotate(${(i % 2 ? 3 : -3) + (1 - s) * 10}deg)`, zIndex: 3 + i}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 26, overflow: 'hidden', border: `5px solid ${INK}`, boxShadow: '0 24px 50px rgba(19,23,24,.3)'}}>
              <Img src={staticFile(p.img)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: p.pos}}/>
              <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,.72))'}}/>
              <div style={{position: 'absolute', left: 20, bottom: 16, font: `900 40px/1 ${SANS}`, color: 'white', letterSpacing: -1}}>{p.label}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
const HomeAd = ({t}) => {
  const at = T.ugandans - 0.1, out = T.both - 0.5;
  if (t < at || t >= out + 0.45) return null;
  const o = prog(t, out, 0.4, Easing.in(Easing.cubic));
  const wrong = 'Visit Uganda.';
  const typedWrong = typed(t, T.dont - 0.05, T.ugandaNo + 0.1, wrong);
  const strike = prog(t, T.ugandaNo + 0.2, 0.3, Easing.out(Easing.cubic));
  const gone = t >= T.know + 0.35;
  const right = typed(t, T.coming, T.home + 0.25, 'Home.');
  const hl = prog(t, T.home + 0.2, 0.25);
  const photo = spr(t, T.home - 0.05, BOUNCY);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - o, transform: `translateY(${-o * 120}px)`}}>
      <EditorCard t={t} at={at} n={2} audience="Ugandans abroad">
        {!gone ? <span style={{position: 'relative', color: strike > 0 ? '#9AA1AD' : INK}}>{typedWrong}
            <span style={{position: 'absolute', left: -6, top: '52%', height: 10, borderRadius: 5, background: RED, width: `${strike * 104}%`}}/></span>
          : <span style={{position: 'relative', whiteSpace: 'nowrap'}}>
              <span style={{position: 'absolute', left: -8, right: -8, top: 8, bottom: -4, borderRadius: 10, background: GOLD, transform: `scaleX(${hl})`, transformOrigin: 'left'}}/>
              <span style={{position: 'relative'}}>{right}</span></span>}
        <Caret t={t} on={t < T.home + 0.5}/>
      </EditorCard>
      <Tag t={t} at={T.know - 0.05} x={560} y={960} rot={-4} bg={INK} color="white" border={false} size={36} until={T.home + 0.2}>They grew up here.</Tag>
      {[['+ what they’ve been missing', T.missing, 70, -3], ['+ the reason to fly back', T.reason, 540, 3]].map(([l, at2, x2, r2], i) => t >= at2 - 0.05 && (
        <div key={i} style={{position: 'absolute', left: x2, top: 1640, padding: '14px 22px', borderRadius: 18, background: i ? 'white' : GOLD, border: `4px solid ${INK}`, font: `800 30px ${SANS}`, color: INK, whiteSpace: 'nowrap',
          transform: `rotate(${r2}deg) scale(${spr(t, at2 - 0.05, BOUNCY)})`, boxShadow: '0 16px 34px rgba(19,23,24,.25)', zIndex: 6}}>{l}</div>
      ))}
      {t >= T.home - 0.05 && <div style={{position: 'absolute', left: 90, top: 1050, width: 900, height: 540, transform: `translateY(${(1 - photo) * 600}px) rotate(${(1 - photo) * 6 - 2}deg)`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 36, overflow: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 40px 80px rgba(19,23,24,.3)'}}>
          <Img src={staticFile(IMG.sunset)} style={{width: '100%', height: '100%', objectFit: 'cover'}}/>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,.7))'}}/>
          <div style={{position: 'absolute', left: 34, bottom: 30}}>
            <div style={{font: `700 24px ${MONO}`, color: 'rgba(255,255,255,.85)', letterSpacing: 3}}>KAMPALA</div>
            <div style={{font: `900 80px/1 ${SANS}`, color: 'white', letterSpacing: -3}}>Home.</div>
          </div>
          <Shine t={t} at={T.home} period={2.8} strength={0.2} radius={30}/>
        </div>
      </div>}
    </div>
  );
};

// ---------- direct flights for both: the real route map (Natural Earth 110m countries via world-atlas, d3-geo) ----------
// Routes = current Uganda Airlines nonstop destinations from Entebbe (Wikipedia list + July 2026 schedule report, checked 19 Nov 2026).
// Dubai and Kinshasa are listed as suspended, so Dubai appears only as somebody else's hub (grey, for the layover joke).
const CARD = {x: 70, y: 520, w: 940, h: 1110};
const MAP_W = 880, MAP_H = 900;
const EBB_LL = [32.44, 0.04];
const NAMED = [
  {code: 'LGW', name: 'London', ll: [-0.19, 51.15], cue: 'london', lab: [-150, -66]},
  {code: 'BOM', name: 'Mumbai', ll: [72.87, 19.09], cue: 'mumbai', lab: [-120, 26]},
  {code: 'JNB', name: 'Johannesburg', ll: [28.24, -26.14], cue: 'joburg', lab: [26, -22]},
  {code: 'LOS', name: 'Lagos', ll: [3.32, 6.58], cue: 'lagos', lab: [-60, 30]},
];
const OTHERS = [[-0.17, 5.61], [36.93, -1.32], [39.6, -4.03], [30.14, -1.97], [29.32, -3.32], [31.6, 4.87], [45.3, 2.01], [39.2, -6.88], [37.07, -3.43], [39.22, -6.22], [28.45, -15.33], [31.09, -17.93]];
const DXB_LL = [55.36, 25.25];
const PROJ = geoNaturalEarth1().fitExtent([[30, 40], [MAP_W - 30, MAP_H - 40]], {type: 'MultiPoint', coordinates: [[-14, 55], [76, 55], [76, -30], [-14, -30]]});
const GEO = geoPath(PROJ);
const COUNTRIES = feature(WORLD, WORLD.objects.countries).features.map((f) => ({id: f.id, d: GEO(f)})).filter((f) => f.d);
const arc = (a, b, n = 48) => {
  const ip = geoInterpolate(a, b);
  return Array.from({length: n + 1}, (_, i) => PROJ(ip(i / n)));
};
const ptsToD = (pts) => 'M ' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ');
const ROUTES = [...NAMED.map((c) => ({...c, pts: arc(c.ll, EBB_LL)})), ...OTHERS.map((ll, i) => ({code: 'o' + i, ll, pts: arc(ll, EBB_LL)}))];
const VIA = [...arc(NAMED[0].ll, DXB_LL), ...arc(DXB_LL, EBB_LL).slice(1)];
const along = (pts, p) => {
  const f = clamp(p) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f)), u = f - i;
  const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
  return [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI + 90];
};
const RouteCard = ({t}) => {
  const at0 = T.both - 0.1;
  const out = prog(t, T.andEnd - 0.2, 0.4, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const inS = spr(t, at0, SOFT);
  const [ex, ey] = PROJ(EBB_LL);
  const [dx, dy] = PROJ(DXB_LL);
  const africaAt = T.africa - 0.1;
  const viaOn = prog(t, T.layover - 0.4, 0.3), viaOut = prog(t, T.dubai + 0.1, 0.4);
  const count = Math.round(12 * prog(t, africaAt, 0.9));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `scale(${1 - out * 0.15})`, transformOrigin: '540px 1000px'}}>
      <FloorShadow x={540} y={CARD.y + CARD.h + 40} w={900} a={0.2 * inS}/>
      <div style={{position: 'absolute', left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, transform: `translateY(${(1 - inS) * 500}px) rotateX(${(1 - inS) * 18}deg)`, opacity: clamp(inS * 2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 44, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.18)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 34, top: 30, ...enter(t, at0 + 0.1, 0.3, 20)}}><Logo w={460}/></div>
          <div style={{position: 'absolute', right: 34, top: 44, display: 'flex', gap: 10, ...enter(t, T.both - 0.05, 0.3, 20)}}>
            {[['CAMPAIGN 1', GOLD], ['CAMPAIGN 2', 'white']].map(([l, bg]) => <div key={l} style={{padding: '8px 16px', borderRadius: 999, background: bg, border: `3px solid ${INK}`, font: `900 22px ${SANS}`, color: INK}}>{l}</div>)}
          </div>
          <div style={{position: 'absolute', left: 30, right: 30, top: 170, bottom: 30, borderRadius: 30, overflow: 'hidden', background: '#EEF3F8', border: `3px solid ${C.edge}`, opacity: prog(t, at0 + 0.15, 0.3)}}>
            <svg width={MAP_W} height={MAP_H} style={{position: 'absolute', left: 0, top: 0}}>
              {COUNTRIES.map((c) => <path key={c.id} d={c.d} fill={c.id === '800' ? GOLD : '#D9DFE7'} stroke={c.id === '800' ? INK : '#FFFFFF'} strokeWidth={c.id === '800' ? 2.5 : 1}/>)}
              {/* somebody else's hub: London → Dubai → Entebbe, dashed grey, struck on "no layover in Dubai" */}
              {viaOn > 0 && <path d={ptsToD(VIA)} fill="none" stroke="#8A93A3" strokeWidth={5} strokeDasharray="12 12" opacity={viaOn * (1 - viaOut * 0.7)}/>}
              {ROUTES.map((r) => {
                const named = r.cue != null;
                const at = named ? T[r.cue] - 0.15 : africaAt + (Number(r.code.slice(1)) * 0.07);
                const p = prog(t, at, named ? 0.7 : 0.5, Easing.inOut(Easing.cubic));
                if (p <= 0) return null;
                return <path key={r.code} d={ptsToD(r.pts)} fill="none" stroke={named ? RED : INK} strokeWidth={named ? 7 : 3.5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} opacity={named ? 1 : 0.75}/>;
              })}
            </svg>
            {/* small destinations (dots) */}
            {OTHERS.map((ll, i) => {
              const at = africaAt + i * 0.07;
              if (t < at) return null;
              const [x, y] = PROJ(ll);
              return <div key={i} style={{position: 'absolute', left: x - 8, top: y - 8, width: 16, height: 16, borderRadius: 8, background: 'white', border: `4px solid ${INK}`, transform: `scale(${spr(t, at, BOUNCY)})`}}/>;
            })}
            {/* named cities */}
            {NAMED.map((c, i) => {
              const at = T[c.cue] - 0.15;
              if (t < at) return null;
              const [x, y] = PROJ(c.ll);
              const s = spr(t, at, BOUNCY);
              const pl = prog(t, at, 0.7, Easing.inOut(Easing.cubic));
              const [px, py, ang] = along(ROUTES[i].pts, pl);
              return (
                <React.Fragment key={c.code}>
                  <div style={{position: 'absolute', left: x - 14, top: y - 14, width: 28, height: 28, borderRadius: 14, background: RED, border: '5px solid white', boxShadow: '0 6px 14px rgba(19,23,24,.3)', transform: `scale(${s})`}}/>
                  <div style={{position: 'absolute', left: x + c.lab[0], top: y + c.lab[1], whiteSpace: 'nowrap', padding: '6px 14px', borderRadius: 12, background: 'white', border: `4px solid ${INK}`,
                    font: `900 28px ${SANS}`, color: INK, transform: `scale(${s})`, transformOrigin: 'left top'}}>{c.name} <span style={{font: `700 18px ${MONO}`, color: '#7A8292'}}>{c.code}</span></div>
                  {pl > 0 && pl < 1 && <div style={{position: 'absolute', left: px, top: py, transform: `translate(-50%, -50%) rotate(${ang}deg)`}}><Plane size={46} color={INK}/></div>}
                </React.Fragment>
              );
            })}
            {/* Dubai: somebody else's hub */}
            {viaOn > 0 && <div style={{position: 'absolute', left: dx - 10, top: dy - 10, width: 20, height: 20, borderRadius: 10, background: '#8A93A3', border: '4px solid white', opacity: 1 - viaOut * 0.5}}/>}
            {viaOn > 0 && <div style={{position: 'absolute', left: dx - 240, top: dy - 20, padding: '5px 12px', borderRadius: 10, background: 'white', border: `3px solid ${C.edge}`, font: `800 20px ${MONO}`, color: '#5A6475',
              opacity: viaOn * (1 - viaOut * 0.4), textDecoration: viaOut > 0.5 ? 'line-through' : 'none'}}>LAYOVER · DUBAI</div>}
            {t >= T.sandwich - 0.05 && <div style={{position: 'absolute', left: 24, top: 700, padding: '8px 14px', borderRadius: 12, background: GOLD, border: `4px solid ${INK}`, font: `900 22px ${SANS}`, color: INK,
              transform: `rotate(-5deg) scale(${spr(t, T.sandwich - 0.05, BOUNCY)})`, whiteSpace: 'nowrap'}}>
              <span style={{position: 'relative'}}>Sandwich: priced like a mortgage<span style={{position: 'absolute', left: -4, top: '50%', height: 5, borderRadius: 3, background: RED, width: `${prog(t, T.mortgage + 0.3, 0.25) * 104}%`}}/></span></div>}
            {/* Entebbe hub */}
            <div style={{position: 'absolute', left: ex - 24, top: ey - 24, width: 48, height: 48, borderRadius: 24, background: GOLD, border: `6px solid ${INK}`, boxShadow: `0 0 0 ${8 + Math.sin(t * 5) * 5}px ${hexA(GOLD, 0.45)}`}}/>
            <div style={{position: 'absolute', left: ex + 30, top: ey + 4, display: 'flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 12, background: INK, color: 'white', font: `900 28px ${SANS}`, whiteSpace: 'nowrap'}}>
              <Tail h={30}/>Entebbe</div>
            {t >= africaAt && <div style={{position: 'absolute', left: 24, bottom: 24, padding: '10px 18px', borderRadius: 14, background: 'white', border: `4px solid ${INK}`, font: `900 30px ${SANS}`, color: INK,
              transform: `scale(${spr(t, africaAt, BOUNCY)})`, transformOrigin: 'left bottom'}}>+{count} across Africa</div>}
            <div style={{position: 'absolute', right: 20, bottom: 18, font: `600 14px ${MONO}`, color: '#9AA1AD'}}>Map: Natural Earth</div>
          </div>
          <Pill t={t} at={T.direct - 0.05} x={470} y={260} size={44}><Plane size={34} rot={90}/> DIRECT</Pill>
          <Stamp t={t} at={T.layover - 0.05} x={470} y={520} text="NO LAYOVER" color={RED} rot={-6} size={62}/>
        </div>
      </div>
    </div>
  );
};

// ---------- two boarding passes: "Uganda" and "Home" ----------
const Pass = ({t, at, dest, destAt, sub, y, rot, accent, from = 'LGW', fromCity = 'LONDON'}) => {
  const s = spr(t, at, SOFT);
  const d = spr(t, destAt, BOUNCY);
  return (
    <div style={{position: 'absolute', left: 90, top: y, width: 900, transform: `translateY(${(1 - s) * 700}px) rotate(${rot}deg)`, opacity: clamp(s * 2)}}>
      <div style={{borderRadius: 36, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 80px rgba(19,23,24,.25)', overflow: 'hidden', display: 'flex'}}>
        <div style={{flex: 1, padding: '24px 30px'}}>
          <Logo w={380}/>
          <div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 18}}>
            <div><div style={{font: `900 76px ${SANS}`, color: INK, letterSpacing: -3}}>{from}</div><div style={{font: `600 18px ${MONO}`, color: '#7A8292'}}>{fromCity}</div></div>
            <Plane size={50} rot={90} color={RED}/>
            <div><div style={{font: `900 76px ${SANS}`, color: INK, letterSpacing: -3}}>EBB</div><div style={{font: `600 18px ${MONO}`, color: '#7A8292'}}>ENTEBBE</div></div>
          </div>
          <div style={{display: 'flex', gap: 40, marginTop: 14}}>
            {[['FLIGHT', 'Direct'], ['STOPS', 'None']].map(([k, v]) => <div key={k}><div style={{font: `600 18px ${MONO}`, color: '#7A8292', letterSpacing: 2}}>{k}</div><div style={{font: `900 34px ${SANS}`, color: INK}}>{v}</div></div>)}
          </div>
        </div>
        <div style={{width: 280, background: accent, borderLeft: `4px dashed ${INK}`, padding: '28px 24px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
          <div style={{font: `700 18px ${MONO}`, color: INK, letterSpacing: 2}}>DESTINATION</div>
          <div style={{marginTop: 8, font: `900 60px/1 ${SANS}`, color: INK, letterSpacing: -2, transform: t >= destAt ? `scale(${lerp(1.6, 1, d)})` : undefined, transformOrigin: 'left center'}}>{t >= destAt ? dest : '— —'}</div>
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
      <Tag t={t} at={T.gapEnd - 0.05} x={40} y={420} rot={-5} bg="white" color="#8A93A3" until={CTA_AT}>
        <span style={{position: 'relative'}}>Fresh out of witness protection<span style={{position: 'absolute', left: -6, top: '50%', height: 7, borderRadius: 4, background: RED, width: `${prog(t, T.becomes + 0.1, 0.3) * 104}%`}}/></span></Tag>
      <Pass t={t} at={T.andEnd} destAt={T.wayTo + 0.15} dest="Uganda" sub="Campaign 1 · tourists" y={600} rot={-3} accent={GOLD}/>
      <Pass t={t} at={T.becomes - 0.1} destAt={T.wayHome + 0.1} dest="Home" sub="Campaign 2 · Ugandans abroad" y={980} rot={3} accent="#FFE9E9" from="JNB" fromCity="JOHANNESBURG"/>
    </div>
  );
};

// ---------- step pill ----------
const STEPS = [
  ['Spot the problem', T.like - 0.1, T.every - 0.3],
  ['Find the promise', T.every + 0.2, PUNCH_FROM],
  ['Sell Uganda', UG_FROM + 0.3, UG_TO],
  ['2 campaigns, 2 demographics', UG_TO + 0.2, T.both - 0.3],
  ['Direct, for both', T.both - 0.1, CTA_AT - 0.1],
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
  const [sx, sy] = shake(t, [T.land0, T.crane - 0.1, T.longest - 0.05, T.riveting, T.notPromise - 0.05, T.fleet + 0.2, T.lounges + 0.2, T.budget + 0.2], 10);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <Opener t={t}/>
      <CraneIntro t={t}/>
      <Timeline t={t}/>
      <CurrentAds t={t}/>
      <Promises t={t}/>
      <Scoreboard t={t}/>
      <StepPill t={t}/>
    </AbsoluteFill>
  );
};
const S_MAIN2 = () => {
  const t = useT();
  const [sx, sy] = shake(t, [T.ugandaNo + 0.2, T.home + 0.2, T.layover - 0.05], 9);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <TwoPeople t={t}/>
      <TourAd t={t}/>
      <HomeAd t={t}/>
      <RouteCard t={t}/>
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
  {from: PUNCH_FROM, theme: 'white', enter: 'swap', Comp: S_PUNCH},
  {from: UG_FROM, theme: 'accent', enter: 'bloom', Comp: S_UG},
  {from: UG_TO, theme: 'white', enter: 'bloom', Comp: S_MAIN2},
  {from: OUTRO, theme: 'white', enter: 'swap', Comp: S_OUTRO},
];
const CAPS_T = CAPS.map((p, i) => ({...p, end: p.end ?? CAPS[i + 1]?.words[0].t}));
const inRange = (p, a, b) => p.words[0].t >= a && p.words[0].t < b;

const CUES = [
  ...stageCues(SCENES),
  c('whoosh', T.spin, 0.8), ...ticks(T.spin + 0.05, T.land0 - 0.04, 22, 'out', 'tick_a', 0.45), c('success', T.land0), c('pop_4', T.land0 + 0.05),
  ...CHAPTER_WORDS.flatMap(([, , k]) => [c('whoosh', T[k] - CHAPTER_LEN - 0.1, 0.7), c('pop_4', T[k] - CHAPTER_LEN - 0.03, 0.7), c('marker', T[k] - CHAPTER_LEN + 0.25, 0.45)]),
  ...CHOIR.map((_, i) => c('pop_1', PUNCH_FROM + 0.15 + i * 0.07, 0.4)), ...[0, 1, 2].map((i) => c('pop_2', T.sounding - 0.1 + i * 0.03, 0.4)), c('alert', T.else, 0.75), c('pop_4', T.stop - 0.05, 0.7), c('whoosh', T.plane + 0.35, 0.6), c('whoosh_soft', T.start - 0.1, 0.6),
  c('strike', T.functional - 0.05, 0.55), c('strike', T.generic - 0.05, 0.55), c('strike', T.veryAir - 0.1, 0.6),
  ...['trE', 'showers', 'seat', 'trQ', 'family', 'trK', 'kinder', 'dutch'].map((k) => c('pop_1', T[k] - 0.1, 0.45)), c('pop_3', T.pearl - 0.1, 0.55), c('pop_2', T.beyondWhere - 0.05, 0.5), c('pop_4', T.buzz - 0.05, 0.55),
  c('pop_2', T.ourNat - 0.1, 0.6), c('pop_4', T.crane - 0.1, 0.7),
  c('whoosh', T.quick - 0.15, 0.7), c('pop_3', T.shut - 0.05, 0.6), c('alert', T.shut + 0.2, 0.35), c('pop_3', T.came - 0.05, 0.6), c('success', T.came + 0.1, 0.5),
  ...ticks(T.y2019 - 0.1, T.eighteen + 0.4, 12, 'linear', 'tick_b', 0.35), c('pop_2', T.eighteen - 0.05, 0.6), c('strike', T.longest - 0.05),
  c('whoosh', T.like - 0.15, 0.7), ...ticks(T.like - 0.1, T.like + 0.35, 8, 'linear', 'tick_a', 0.35), c('whoosh_soft', T.fit - 0.35, 0.6), c('pop_1', T.fit, 0.5),
  ...UA_LINES.map(([, key]) => c('pop_3', T[key] - 0.05, 0.55)), c('pop_2', T.lovely - 0.05, 0.6), c('pop_1', T.every2 - 0.05, 0.5), c('strike', T.riveting), c('pop_1', T.riveting + 0.3, 0.4),
  c('whoosh', T.every - 0.15, 0.7), ...[0, 1, 2].map((i) => c('pop_1', T.every - 0.1 + i * 0.09, 0.4)), c('pop_2', T.promise - 0.1, 0.6),
  ...[T.flyBetter, T.going, T.travelWell].flatMap((at) => [c('pop_3', at - 0.1, 0.5), ...typing(at - 0.05, 'xxxxxxxx', 14, 0.3)]),
  c('whoosh', T.ua1 - 0.15, 0.6), c('pop_2', T.ua1, 0.6), c('marker', T.pearl, 0.5), c('whoosh_soft', T.postcard - 0.12, 0.7), c('strike', T.notPromise - 0.05),
  c('whoosh', T.honest - 0.15, 0.6), c('pop_2', T.never - 0.1, 0.5), ...['fleet', 'lounges', 'budget'].flatMap((k) => [c('tick_b', T[k] - 0.12, 0.4), c('alert', T[k] + 0.18, 0.4)]),
  c('strike', T.else + 0.05, 0.6), c('strike', T.plane + 0.05, 0.6), c('pop_4', T.landing - 0.04), c('whoosh', T.landing - 0.06, 0.5), c('whoosh_soft', T.because - 0.1, 0.5), c('pop_2', T.emWill - 0.2, 0.5),
  c('pop_4', T.ugReveal - 0.05), c('success', T.ugReveal + 0.05, 0.6), ...PRODUCT.map((p) => c('pop_3', T[p.k] - 0.1, 0.55)), c('pop_1', T.dubaiBuild - 0.05, 0.5), c('pop_3', T.woke - 0.05, 0.6), c('strike', T.product - 0.05),
  c('whoosh', UG_TO + 0.05, 0.6), c('pop_2', T.two - 0.05, 0.5), c('pop_1', UG_TO + 0.15, 0.4), c('pop_1', UG_TO + 0.27, 0.4),
  c('whoosh_soft', T.tourists - 0.1, 0.6), ...typing(T.destination - 0.1, 'The destination.', 16 / 0.6, 0.45),
  ...TOUR_PICS.map((p) => c('pop_3', T[p.at ?? p.k] - 0.1, 0.5)),
  c('whoosh', T.ugandans - 0.15, 0.6), ...typing(T.dont - 0.05, 'Visit Uganda.', 13 / (T.ugandaNo + 0.15 - T.dont), 0.45), c('strike', T.ugandaNo + 0.2), c('pop_2', T.know - 0.05, 0.5),
  ...typing(T.coming, 'Home.', 5 / (T.home + 0.25 - T.coming), 0.45), c('marker', T.home + 0.2, 0.6), c('success', T.home, 0.6), c('pop_3', T.missing - 0.05, 0.55), c('pop_3', T.reason - 0.05, 0.55),
  c('whoosh_soft', T.both - 0.1, 0.6), c('pop_3', T.direct - 0.05), ...['london', 'mumbai', 'joburg', 'lagos'].flatMap((k) => [c('whoosh_soft', T[k] - 0.15, 0.45), c('pop_2', T[k] - 0.1, 0.55)]), ...ticks(T.africa - 0.1, T.africa + 0.75, 12, 'linear', 'tick_a', 0.4),
  c('strike', T.layover - 0.05), c('pop_2', T.sandwich - 0.05, 0.5), c('strike', T.mortgage + 0.3, 0.5),
  c('whoosh', T.andEnd - 0.1, 0.6), c('pop_1', T.gapEnd - 0.05), c('strike', T.becomes + 0.1), c('whoosh_soft', T.becomes - 0.1, 0.6), c('pop_4', T.wayTo + 0.15, 0.6), c('success', T.wayTo + 0.2, 0.5),
  c('pop_4', T.wayHome + 0.1, 0.6), c('success', T.homeEnd, 0.7),
  ...typing(CTA_AT + 0.4, 'UGANDA', 6 / 0.3, 0.6), c('send', CTA_AT + 1.1), c('pop_3', CTA_AT + 1.4), c('notify', CTA_AT + 1.9, 0.7),
  ...ticks(T_FOL.fill + 0.07, T_FOL.fill + 0.47, 10, 'out', 'tick_a', 0.35), c('pop_3', T_FOL.button), c('whoosh_soft', T_FOL.cursorIn, 0.7),
  c('click', T_FOL.click), c('success', T_FOL.click + 0.06), c('pop_4', T_FOL.click + 0.2, 0.6), c('whoosh', T_FOL.handle, 0.6), c('marker', T_FOL.handle + 0.6, 0.6),
];

const Video = () => (
  <>
    <Stage scenes={SCENES}/>
    <Captions phrases={CAPS_T} theme="white"/>
    <Chapters/>
    <Audio src={staticFile(META.voice)}/>
    <SoundLayer cues={CUES} music={MUSIC} voiceLufs={META.voiceLufs}/>
  </>
);

registerRoot(() => <Composition id="Reel" component={Video} durationInFrames={Math.round(END * 30)} fps={30} width={1080} height={1920}/>);
