// uganda-airlines-09 — Ep. 3 v9: real examples of their current ads (ugandairlines.com banners), one slogan ("Fly the Crane to the
// Pearl of Africa"), two concept ad mockups (admock.jsx), charming > sarcastic. Earlier notes (v8) (story-led rewrite: one arc, fewer gags, "sell them the destination. Uganda.")
// Earlier notes (v7) (adds: what each rival promise means, "very functional / very generic",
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
import {AdMock} from './admock.jsx';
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
T.ourNat = q('national'); T.yes = T.ourNat - 0.4; T.crane = q('Crane');
T.quick = q('Quick'); T.chQuick = T.quick; T.shut = q('shut'); T.y2001 = q('two', '2001'); T.came = q('came'); T.y2019 = q('twenty', '2019'); T.eighteen = q('Eighteen', '18');
T.notGap = q('not'); T.longest = q('nap'); T.like = q('like'); T.fit = q('voice');
T.chBecause = q('Because'); T.lookLike = q('look'); T.london0 = q('London'); T.mumbai0 = q('Mumbai'); T.lagos0 = q('Lagos'); T.accra0 = q('Accra'); T.kigali0 = q('Kigali'); T.nonstop = q('Nonstop');
T.functional = q('functional'); T.tidy = q('tidy'); T.polite = q('polite');
T.notice = q('notice'); T.sellLondon = q('London'); T.sellMumbai = q('Mumbai'); T.everywhere = q('everywhere'); T.exceptUg = q('Uganda');
T.every = q('Meanwhile'); T.chMeanwhile = T.every; T.promise = q('promise');
T.emirates = q('Emirates'); T.flyBetter = q('Fly'); T.trE = q('means'); T.showers = q('showers');
T.qatar = q('Qatar'); T.going = q('Going'); T.trQ = q('means');
T.klm = q('KLM', 'K'); T.travelWell = q('Travel'); T.trK = q('means'); T.kinder = q('kinder'); T.dutch = q('Dutch');
T.ua1 = q('Uganda'); T.flyCrane = q('Fly'); T.pearl = q('Pearl'); T.lovely = q('lovely'); T.genuinely = q('Genuinely'); T.postcard = q('postcard'); T.notPromise = q('promise');
T.outdo = q('outdo'); T.fine = q('fine'); T.showers2 = q('showers'); T.waterfalls = q('waterfalls');
T.so = q('Because'); T.chSo = T.so; T.none = q('none'); T.emWill = T.none; T.stop = q('stop'); T.plane = q('plane'); T.start = q('start'); T.destination1 = q('destination'); T.ugReveal = q('Uganda');
T.parks = q('national'); T.wildlife = q('wildlife'); T.street = q('street'); T.people = q('people'); T.dubaiBuild = q('Dubai'); T.woke = q('woke'); T.product = T.woke + 1.4;
T.butTwo = q('And'); T.two = q('two'); T.campaigns = q('campaigns');
T.tourists = q('Campaign'); T.tourWord = q('tourists'); T.seen = q('seen'); T.likeThis1 = q('like'); T.locals = q('locals'); T.expecting = q('expecting');
T.ugandans = q('Campaign'); T.ugWord = q('Ugandans'); T.dont = q('don'); T.ugandaNo = q('Uganda'); T.know = q('know'); T.better = q('better');
T.home = q('home'); T.likeThis2 = q('like'); T.homeMisses = q('Home');
T.both = q('both'); T.direct = q('direct'); T.london = q('London'); T.mumbai = q('Mumbai'); T.joburg = q('Johannesburg'); T.lagos = q('Lagos'); T.africa = q('Africa'); T.layover = q('layover'); T.dubai = q('Dubai'); T.sandwich = q('sandwich'); T.mortgage = q('mortgage');
T.andEnd = q('And'); T.wakes = q('wakes'); T.gapEnd = T.wakes; T.becomes = q('becomes'); T.wayTo = q('way'); T.ugandaEnd = q('Uganda');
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
          {t >= T.flyCrane && <div style={{position: 'absolute', left: 72, top: 342, height: 8, borderRadius: 4, background: GOLD, width: prog(t, T.flyCrane, T.pearl + 0.9 - T.flyCrane, Easing.linear) * 560, mixBlendMode: 'multiply'}}/>}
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
  {c: '#D71921', name: 'Emirates', at: 'trE', end: 'qatar', lines: [['Luxury.', 'trE'], ['…with showers on the plane.', 'showers']]},
  {c: '#5C0632', name: 'Qatar Airways', at: 'trQ', end: 'klm', lines: [['The whole world, connected.', 'trQ']]},
  {c: '#00A1DE', name: 'KLM', at: 'trK', end: 'ua1', lines: [['Smarter.', 'trK'], ['Kinder.', 'kinder'], ['A little bit Dutch.', 'dutch']]},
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
  const out = prog(t, T.outdo - 0.7, 0.4, Easing.in(Easing.cubic));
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
      <Tag t={t} at={T.lovely - 0.05} x={620} y={820} rot={5} bg={GOLD} size={38} until={T.postcard - 0.1}>Lovely.</Tag>
      <Tag t={t} at={T.genuinely - 0.05} x={80} y={1450} rot={-4} bg="white" size={36} until={T.outdo - 0.5}>Genuinely.</Tag>
      <Stamp t={t} at={Math.max(T.notPromise - 0.05, T.postcard + 0.5)} x={540} y={1160} text="NOT A PROMISE." color={RED} rot={-7} size={78}/>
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
      <Tag t={t} at={T.ourNat - 0.1} x={60} y={1520} rot={-4} bg={GOLD} until={T.quick - 0.1}>The national airline of Uganda</Tag>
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
        display: 'grid', placeItems: 'center', font: `900 34px ${MONO}`, color: 'white', letterSpacing: 6}}>Z z z z z…</div>}
      <Stamp t={t} at={T.longest + 0.25} x={480} y={720} text="A VERY LONG NAP" color={RED} rot={-5} size={62}/>
    </div>
  );
};


// ---------- v9: their actual ads (ugandairlines.com homepage banners) ----------
const AD = (f) => `projects/uganda-airlines-09/their-ads/${f}`;
const REAL = [
  {f: 'london.webp', city: 'London', cue: 'london0'},
  {f: 'mumbai.webp', city: 'Mumbai', cue: 'mumbai0'},
  {f: 'lagos.webp', city: 'Lagos', cue: 'lagos0'},
  {f: 'accra.webp', city: 'Accra', cue: 'accra0'},
  {f: 'kigali.webp', city: 'Kigali', cue: 'kigali0'},
];
const BW = 940, BH = 313;
const Banner = ({f, w = BW, h = BH, ring}) => (
  <div style={{position: 'relative', width: w, height: h, borderRadius: 22, overflow: 'hidden', border: `5px solid ${INK}`, boxShadow: '0 24px 50px rgba(19,23,24,.25)', background: INK}}>
    <Img src={staticFile(AD(f))} style={{width: '100%', height: '100%', objectFit: 'cover'}}/>
    {ring}
  </div>
);
const RealAds = ({t}) => {
  const at0 = T.chBecause - 0.15;
  const out = prog(t, T.every - 0.4, 0.4, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const toGrid = spr(t, T.notice - 0.1, SOFT);
  const FS = 0.7;   // feed scale: all five banners fit between the captions and the step pill
  const sc = lerp(FS, 0.48, toGrid);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out}}>
      <Pill t={t} at={at0 + 0.1} y={470} size={36} until={T.every - 0.3}>Their actual ads <span style={{font: `700 20px ${MONO}`, color: '#7A8292'}}>ugandairlines.com</span></Pill>
      {REAL.map((r, i) => {
        if (t < T[r.cue] - 0.15) return null;
        const s = spr(t, T[r.cue] - 0.15, BOUNCY);
        // feed position → grid position (2 columns)
        const fx = (1080 - BW * FS) / 2, feedY = 560 + i * (BH * FS + 18);
        const gx = 70 + (i % 2) * 490, gy = 600 + Math.floor(i / 2) * 210;
        const x = lerp(fx, gx, toGrid), y = lerp(feedY, gy, toGrid);
        const hi = (r.city === 'London' && t >= T.sellLondon - 0.1) || (r.city === 'Mumbai' && t >= T.sellMumbai - 0.1);
        return (
          <div key={r.f} style={{position: 'absolute', left: x, top: y, transform: `translateX(${(1 - s) * 900}px) scale(${sc})`, transformOrigin: 'top left', zIndex: hi ? 6 : 2}}>
            <Banner f={r.f} ring={hi ? <div style={{position: 'absolute', inset: 0, border: `10px solid ${GOLD}`, borderRadius: 18}}/> : null}/>
            {toGrid > 0.5 && <div style={{position: 'absolute', left: 0, top: BH + 14, display: 'flex', alignItems: 'center', gap: 10, font: `900 ${44}px ${SANS}`, color: INK, opacity: clamp((toGrid - 0.5) * 2)}}>
              <Check size={46}/>Sells {r.city}</div>}
          </div>
        );
      })}
      {/* the empty slot: Uganda, not pictured */}
      {t >= T.exceptUg - 0.1 && (() => {
        const s = spr(t, T.exceptUg - 0.1, BOUNCY);
        return (
          <div style={{position: 'absolute', left: 560, top: 600 + 2 * 210, width: BW * 0.48, height: BH * 0.48, transform: `scale(${s}) rotate(${(1 - s) * 8}deg)`, borderRadius: 14, border: `5px dashed ${RED}`, background: '#FFF8DA',
            display: 'grid', placeItems: 'center', zIndex: 7}}>
            <div style={{textAlign: 'center'}}><div style={{display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center', font: `900 34px ${SANS}`, color: INK}}><Tail h={34}/>Uganda</div>
              <div style={{font: `700 20px ${MONO}`, color: RED, marginTop: 4}}>NOT PICTURED</div></div>
          </div>
        );
      })()}
      <Tag t={t} at={T.functional - 0.05} x={60} y={1500} rot={-4} bg="white" size={38} until={T.notice - 0.2}>Very functional.</Tag>
      <Tag t={t} at={T.tidy - 0.05} x={420} y={1590} rot={3} bg="white" size={38} until={T.notice - 0.2}>Very tidy.</Tag>
      <Tag t={t} at={T.polite - 0.05} x={160} y={1660} rot={-2} bg={GOLD} size={38} until={T.notice - 0.2}>Very, very polite.</Tag>
      <Tag t={t} at={T.notice - 0.05} x={300} y={1350} rot={-3} bg={INK} color="white" border={false} size={36} until={T.every - 0.3}>Notice something?</Tag>
    </div>
  );
};

// ---------- v9: Emirates has showers. Uganda has waterfalls. ----------
const Drops = ({t}) => Array.from({length: 14}, (_, k) => {
  const u = ((t * 1.6 + k * 0.13) % 1);
  return <div key={k} style={{position: 'absolute', left: 60 + (k * 37) % 300, top: 90 + u * 260, width: 10, height: 26, borderRadius: 6, background: 'rgba(255,255,255,.85)', opacity: 1 - u}}/>;
});
const ShowersFalls = ({t}) => {
  const at0 = T.outdo - 0.6;
  if (t < at0 || t >= PUNCH_FROM) return null;
  const inS = spr(t, at0, SOFT);
  const l = spr(t, T.showers2 - 0.1, BOUNCY), r = spr(t, T.waterfalls - 0.1, BOUNCY);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: clamp(inS * 2)}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 520, textAlign: 'center', transform: `translateY(${(1 - inS) * 60}px)`}}>
        <span style={{display: 'inline-flex', alignItems: 'center', gap: 16, padding: '14px 28px', borderRadius: 999, background: 'white', border: `5px solid ${INK}`, font: `900 40px ${SANS}`, color: INK}}>
          Luxury <Mask src="logos/emirates.svg" size={50} color="#D71921"/> <span style={{color: '#9AA1AD'}}>beats</span> <Tail h={44}/></span></div>
      <Tag t={t} at={T.fine - 0.05} x={640} y={640} rot={5} bg={GOLD} size={38}>And that’s fine.</Tag>
      {t >= T.showers2 - 0.1 && <div style={{position: 'absolute', left: 60, top: 760, width: 460, height: 720, transform: `translateY(${(1 - l) * 600}px) rotate(-3deg)`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 36, overflow: 'hidden', border: `6px solid ${INK}`, background: 'linear-gradient(160deg, #D71921, #7A0E14)', boxShadow: '0 30px 60px rgba(19,23,24,.3)'}}>
          <div style={{position: 'absolute', left: 30, top: 30}}><Mask src="logos/emirates.svg" size={90}/></div>
          <svg width="460" height="420" style={{position: 'absolute', left: 0, top: 120}}><path d="M180 40 h100 a20 20 0 0 1 20 20 v30 h-140 v-30 a20 20 0 0 1 20 -20z" fill="#F3F5F8"/><rect x="222" y="0" width="16" height="44" fill="#F3F5F8"/></svg>
          <div style={{position: 'absolute', left: 80, top: 160, width: 300, height: 380}}><Drops t={t}/></div>
          <div style={{position: 'absolute', left: 30, right: 30, bottom: 34, font: `900 60px/1 ${SANS}`, color: 'white', letterSpacing: -2}}>Showers<div style={{font: `700 24px ${MONO}`, marginTop: 10, opacity: 0.85}}>ON THE PLANE</div></div>
        </div>
      </div>}
      {t >= T.waterfalls - 0.1 && <div style={{position: 'absolute', left: 560, top: 740, width: 460, height: 760, transform: `translateY(${(1 - r) * 600}px) rotate(3deg) scale(${1 + (1 - r) * 0.1})`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 36, overflow: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 30px 60px rgba(19,23,24,.3)'}}>
          <Img src={staticFile(IMG.falls)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.1 + Math.sin(t * 0.8) * 0.02})`}}/>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,.7))'}}/>
          <div style={{position: 'absolute', left: 30, top: 30, width: 90, height: 90, borderRadius: 45, background: 'white', display: 'grid', placeItems: 'center'}}><Tail h={56}/></div>
          <div style={{position: 'absolute', left: 30, right: 30, bottom: 34, font: `900 60px/1 ${SANS}`, color: 'white', letterSpacing: -2}}>Waterfalls<div style={{font: `700 24px ${MONO}`, marginTop: 10, opacity: 0.85}}>MURCHISON FALLS · IN THE COUNTRY</div></div>
        </div>
      </div>}
    </div>
  );
};

// ---------- v9: the two campaigns, shown as real ad mockups ----------
const CampaignMock = ({t, kind, at, until, label, setupAt, setupText, headFrom, headTo, extra}) => {
  if (t < at || t >= until + 0.4) return null;
  const inS = spr(t, at, SOFT);
  const o = prog(t, until, 0.35, Easing.in(Easing.cubic));
  const mockIn = spr(t, setupAt, {damping: 13, stiffness: 110, mass: 0.9});
  const headP = clamp((t - headFrom) / Math.max(0.3, headTo - headFrom));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: (1 - o) * clamp(inS * 2), transform: `translateY(${-o * 120}px)`}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', transform: `translateY(${(1 - inS) * 60}px)`}}>
        <span style={{display: 'inline-flex', alignItems: 'center', gap: 14, padding: '12px 26px', borderRadius: 999, background: kind === 'tourist' ? GOLD : INK, color: kind === 'tourist' ? INK : 'white', border: `5px solid ${INK}`, font: `900 36px ${SANS}`}}>{label}</span>
      </div>
      {extra}
      {t >= setupAt && <div style={{position: 'absolute', left: 108, top: 580, width: 864, height: 1080, borderRadius: 40, overflow: 'hidden', border: `7px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.35)',
        transform: `translateY(${(1 - mockIn) * 900}px) rotate(${(1 - mockIn) * 6}deg)`}}>
        <div style={{width: 1080, height: 1350, transform: 'scale(0.8)', transformOrigin: 'top left'}}><AdMock kind={kind} w={1080} h={1350} headP={headP}/></div>
        <Shine t={t} at={setupAt} period={3} strength={0.18} radius={34}/>
      </div>}
      {setupText && t >= setupAt - 0.05 && <div style={{position: 'absolute', right: 70, top: 540, transform: `rotate(4deg) scale(${spr(t, setupAt - 0.05, BOUNCY)})`, padding: '10px 20px', borderRadius: 14, background: 'white', border: `4px solid ${INK}`, font: `800 30px ${SANS}`, color: INK, zIndex: 5}}>{setupText}</div>}
    </div>
  );
};
const NEVER = [[IMG.gorilla, 'The gorillas', '50% 30%'], [IMG.raft, 'The Nile', '50% 50%'], [IMG.elephant, 'The safari', '50% 50%'], [IMG.street, 'Kampala', '50% 50%']];
const TourAd = ({t}) => {
  const extra = t >= T.tourWord - 0.2 && t < T.likeThis1 + 0.3 ? (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - prog(t, T.likeThis1 - 0.1, 0.35)}}>
      {NEVER.map(([im, lab, pos], i) => {
        const s = spr(t, T.tourWord - 0.1 + i * 0.28, BOUNCY);
        const x = 70 + (i % 2) * 490, y = 600 + Math.floor(i / 2) * 520;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: 450, height: 480, borderRadius: 30, overflow: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 24px 50px rgba(19,23,24,.3)',
          transform: `translateY(${(1 - s) * 600}px) rotate(${(i % 2 ? 3 : -3) + (1 - s) * 10}deg)`}}>
          <Img src={staticFile(im)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}}/>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,.7))'}}/>
          <div style={{position: 'absolute', left: 24, bottom: 20, font: `900 46px/1 ${SANS}`, color: 'white', letterSpacing: -1}}>{lab}</div></div>;
      })}
      {t >= T.seen - 0.3 && <div style={{position: 'absolute', left: 0, right: 0, top: 1110, textAlign: 'center', zIndex: 5}}><span style={{display: 'inline-block', padding: '12px 30px', borderRadius: 18, background: GOLD, border: `5px solid ${INK}`,
        font: `900 48px ${SANS}`, color: INK, transform: `rotate(-3deg) scale(${spr(t, T.seen - 0.3, BOUNCY)})`}}>Things they’ve never seen</span></div>}
    </div>
  ) : null;
  return <CampaignMock t={t} kind="tourist" at={T.tourists - 0.1} until={T.ugandans - 0.5} label="Campaign 1 · Tourists" setupAt={T.likeThis1 - 0.1} setupText="Something like this…"
    headFrom={T.locals - 0.25} headTo={T.expecting + 0.45} extra={extra}/>;
};
const HomeAd = ({t}) => {
  const strike = prog(t, T.ugandaNo + 0.2, 0.3, Easing.out(Easing.cubic));
  const extra = t < T.likeThis2 - 0.1 && t >= T.dont - 0.1 ? (
    <div style={{position: 'absolute', left: 90, right: 90, top: 760, textAlign: 'center'}}>
      <div style={{position: 'relative', display: 'inline-block', padding: '30px 50px', borderRadius: 32, background: 'white', border: `6px solid ${INK}`, font: `900 110px/1 ${SANS}`, color: strike > 0 ? '#9AA1AD' : INK, letterSpacing: -4,
        transform: `scale(${spr(t, T.dont - 0.1, BOUNCY)})`}}>Visit Uganda.
        <div style={{position: 'absolute', left: 30, right: 30, top: '50%', height: 14, borderRadius: 7, background: RED, transform: `scaleX(${strike})`, transformOrigin: 'left'}}/></div>
      {t >= T.know - 0.05 && <div style={{marginTop: 40, display: 'inline-block', padding: '14px 28px', borderRadius: 18, background: INK, color: 'white', font: `800 44px ${SANS}`, transform: `rotate(-3deg) scale(${spr(t, T.know - 0.05, BOUNCY)})`}}>They grew up here.</div>}
      {t >= T.home - 0.05 && <div style={{marginTop: 30, display: 'block'}}><span style={{display: 'inline-block', padding: '14px 30px', borderRadius: 18, background: GOLD, border: `5px solid ${INK}`, font: `900 64px ${SANS}`, color: INK, transform: `rotate(2deg) scale(${spr(t, T.home - 0.05, BOUNCY)})`}}>Sell them home.</span></div>}
    </div>
  ) : null;
  return <CampaignMock t={t} kind="home" at={T.ugandans - 0.1} until={T.both - 0.5} label="Campaign 2 · Ugandans abroad" setupAt={T.likeThis2 - 0.1} setupText="Something like this…"
    headFrom={T.homeMisses - 0.2} headTo={T.homeMisses + 1.0} extra={extra}/>;
};

const StopSign = ({size = 300}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <polygon points="30,2 70,2 98,30 98,70 70,98 30,98 2,70 2,30" fill={RED} stroke="white" strokeWidth="5"/>
    <polygon points="30,2 70,2 98,30 98,70 70,98 30,98 2,70 2,30" fill="none" stroke={INK} strokeWidth="1.5"/>
    <text x="50" y="62" textAnchor="middle" fontFamily="Manrope" fontWeight="900" fontSize="31" fill="white" letterSpacing="1">STOP</text>
  </svg>
);
const Hook = ({w = 520}) => (
  <svg width={w} height={w * 0.5} viewBox="0 0 200 100"><path d="M0 18 H150 a32 32 0 1 1 -32 32 v18" fill="none" stroke="#8B5A2B" strokeWidth="12" strokeLinecap="round"/><path d="M0 18 H150 a32 32 0 1 1 -32 32 v18" fill="none" stroke="#B9874F" strokeWidth="5" strokeLinecap="round"/></svg>
);
// ---------- the turn (white, image-led): "one thing Emirates will never have" → STOP the plane → the destination → (yellow) "Uganda." ----------
const S_PUNCH = () => {
  const t = useT();
  const [sx, sy] = shake(t, [T.stop, T.destination1], 12);
  // A — the slot: Uganda Airlines has one thing Emirates will never have
  const slotIn = spr(t, PUNCH_FROM + 0.15, SOFT);
  const slotOut = prog(t, T.stop - 0.35, 0.3, Easing.in(Easing.cubic));
  const lineIn = spr(t, T.emWill - 0.15, BOUNCY);
  // B — stop selling the plane
  const planeIn = spr(t, T.stop - 0.25, SOFT);
  const hookIn = prog(t, T.plane + 0.05, 0.25, Easing.out(Easing.cubic));
  const yank = prog(t, T.plane + 0.35, 0.4, Easing.in(Easing.back(1.6)));
  const stopS = spr(t, T.stop - 0.05, {damping: 7, stiffness: 260, mass: 0.6});
  // C — start selling the destination
  const destIn = spr(t, T.start - 0.05, {damping: 13, stiffness: 120, mass: 0.9});
  const stampS = spr(t, T.destination1 - 0.05, BOUNCY);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      {slotOut < 1 && <div style={{position: 'absolute', left: 90, right: 90, top: 560, textAlign: 'center', opacity: clamp(slotIn * 2) * (1 - slotOut), transform: `translateY(${(1 - slotIn) * 200 - slotOut * 120}px)`}}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 16, padding: '18px 30px', borderRadius: 26, background: 'white', border: `5px solid ${INK}`, boxShadow: '0 20px 40px rgba(19,23,24,.15)'}}><Logo w={420}/></div>
        <div style={{marginTop: 36, font: `900 54px ${SANS}`, color: INK, letterSpacing: -1}}>has what none of them have:</div>
        <div style={{marginTop: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 34, opacity: clamp(lineIn * 2), transform: `scale(${0.8 + 0.2 * lineIn})`}}>
          {[['logos/emirates.svg', '#D71921'], ['logos/qatarairways.svg', '#5C0632'], ['logos/klm.svg', '#00A1DE']].map(([lg, col]) => <div key={lg} style={{position: 'relative'}}><Mask src={lg} size={84} color={col} style={{opacity: 0.45}}/>
            <div style={{position: 'absolute', left: -8, right: -8, top: '50%', height: 7, borderRadius: 4, background: INK, transform: 'rotate(-20deg)'}}/></div>)}</div>
        <div style={{position: 'relative', margin: '34px auto 0', width: 820, height: 300, borderRadius: 40, border: `7px dashed ${INK}`, overflow: 'hidden', background: '#FFF8DA'}}>
          <div style={{position: 'absolute', inset: 0, display: 'flex'}}>
            {[IMG.gorilla, IMG.elephant, IMG.falls, IMG.street].map((im, k) => <Img key={k} src={staticFile(im)} style={{width: '25%', height: '100%', objectFit: 'cover', filter: 'blur(12px) saturate(1.2)', opacity: 0.6}}/>)}
          </div>
          <div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', font: `900 170px ${SANS}`, color: INK, transform: `rotate(${Math.sin(t * 3) * 10}deg) scale(${1 + Math.sin(t * 6) * 0.05})`}}>?</div>
        </div>
      </div>}
      {/* B — stop selling the plane (STOP sign, then the hook drags it off) */}
      {t >= T.stop - 0.25 && t < T.start + 0.4 && <div style={{position: 'absolute', inset: 0}}>
        <div style={{position: 'absolute', left: 90, top: 700, width: 900, height: 560, transform: `translateX(${(1 - planeIn) * 900 - yank * 1500}px) rotate(${(1 - planeIn) * 8 - yank * 20}deg)`}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 36, overflow: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 40px 80px rgba(19,23,24,.3)'}}>
            <Img src={staticFile(IMG.crj2)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.05 + 0.05 * Math.sin(t * 2)})`}}/>
            <div style={{position: 'absolute', left: 26, top: 24, padding: '8px 18px', borderRadius: 999, background: 'rgba(0,0,0,.55)', font: `800 26px ${MONO}`, color: 'white'}}>THE PLANE</div>
          </div>
          {hookIn > 0 && <div style={{position: 'absolute', left: -560 + hookIn * 120, top: 180}}><Hook w={560}/></div>}
        </div>
        {t >= T.stop - 0.05 && <div style={{position: 'absolute', left: 540 - 160, top: 500, transform: `scale(${lerp(2.4, 1, stopS)}) rotate(${(1 - stopS) * -40 + 6}deg)`, filter: 'drop-shadow(0 20px 30px rgba(0,0,0,.35))', zIndex: 10, opacity: 1 - yank}}><StopSign size={320}/></div>}
      </div>}
      {/* C — start selling the destination */}
      {t >= T.start - 0.05 && <div style={{position: 'absolute', left: 90, top: 620, width: 900, height: 760, transform: `translateX(${(1 - destIn) * 1100}px) rotate(${(1 - destIn) * 6}deg)`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 40, overflow: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 40px 80px rgba(19,23,24,.3)'}}>
          <Img src={staticFile(IMG.falls)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.15 - 0.1 * destIn + (t - T.start) * 0.01})`}}/>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,.6))'}}/>
          <div style={{position: 'absolute', left: 30, bottom: 28, font: `700 26px ${MONO}`, color: 'white', letterSpacing: 2}}>MURCHISON FALLS · UGANDA</div>
        </div>
        {[[IMG.gorilla, '50% 30%', -60, -90, -8], [IMG.market, '50% 60%', 640, -60, 7], [IMG.elephant, '50% 50%', 620, 560, -6]].map(([im, pos, x, y, r], k) => {
          const s = spr(t, T.start + 0.25 + k * 0.12, BOUNCY);
          return <div key={k} style={{position: 'absolute', left: x, top: y, width: 320, height: 230, borderRadius: 22, overflow: 'hidden', border: `5px solid ${INK}`, boxShadow: '0 20px 40px rgba(19,23,24,.3)', transform: `scale(${s}) rotate(${r}deg)`}}>
            <Img src={staticFile(im)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}}/></div>;
        })}
        {t >= T.destination1 - 0.05 && <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', zIndex: 5}}>
          <span style={{display: 'inline-block', padding: '10px 36px 18px', background: GOLD, color: INK, font: `900 96px/1 ${SANS}`, letterSpacing: -4, borderRadius: 18, border: `6px solid ${INK}`,
            transform: `rotate(${-4 + (1 - stampS) * 10}deg) scale(${lerp(2.2, 1, stampS)})`, boxShadow: '0 30px 60px rgba(19,23,24,.35)'}}>the destination.</span></div>}
      </div>}
    </AbsoluteFill>
  );
};

// ---------- yellow chapter: "Uganda." → the product montage ----------
const PRODUCT = [
  {k: 'parks', label: 'The national parks', img: IMG.falls, pos: '50% 40%'},
  {k: 'wildlife', label: 'The wildlife', img: IMG.elephant, pos: '50% 50%'},
  {k: 'street', label: 'The street life', img: IMG.street, pos: '50% 50%'},
  {k: 'people', label: 'The people', img: IMG.market, pos: '50% 60%'},
];
// card slots: 2 columns + a centred fifth
const SLOTS = [[60, 720, -4], [550, 700, 3], [60, 1120, 3], [550, 1100, -3]];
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
      <Pill t={t} at={T.two - 0.05} y={470} size={42} until={T.tourists}>1 destination · 2 campaigns</Pill>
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
        <span style={{position: 'relative'}}>Back from a very long nap<span style={{position: 'absolute', left: -6, top: '50%', height: 7, borderRadius: 4, background: RED, width: `${prog(t, T.becomes + 0.1, 0.3) * 104}%`}}/></span></Tag>
      <Pass t={t} at={T.andEnd} destAt={T.wayTo + 0.15} dest="Uganda" sub="Campaign 1 · tourists" y={600} rot={-3} accent={GOLD}/>
      <Pass t={t} at={T.becomes - 0.1} destAt={T.wayHome + 0.1} dest="Home" sub="Campaign 2 · Ugandans abroad" y={980} rot={3} accent="#FFE9E9" from="JNB" fromCity="JOHANNESBURG"/>
    </div>
  );
};

// ---------- step pill ----------
const STEPS = [
  ['Spot the problem', T.chBecause - 0.1, T.every - 0.3],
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
  const [sx, sy] = shake(t, [T.land0, T.crane - 0.1, T.longest - 0.05, T.exceptUg - 0.1, T.notPromise - 0.05], 9);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <Opener t={t}/>
      <CraneIntro t={t}/>
      <Timeline t={t}/>
      <RealAds t={t}/>
      <Promises t={t}/>
      <ShowersFalls t={t}/>
      <StepPill t={t}/>
    </AbsoluteFill>
  );
};
const S_MAIN2 = () => {
  const t = useT();
  const [sx, sy] = shake(t, [T.ugandaNo + 0.2, T.layover - 0.05], 8);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <TwoPeople t={t}/>
      <TourAd t={t}/>
      <HomeAd t={t}/>
      <RouteCard t={t}/>
      <Passes t={t}/>
      <StepPill t={t}/>
      {t >= CTA_AT && <CommentCTA t={t} at={CTA_AT} keyword="UGANDA" typeAt={CTA_AT + 0.4} sendAt={CTA_AT + 1.1} guideAt={CTA_AT + 1.4} head={[540, 760]}
        guide={{title: ['Uganda Airlines', 'ad teardown', '+ 2 campaigns'], tag: 'THE BREAKDOWN', colors: [GOLD, RED, INK]}}/>}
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

const CUES = [
  ...stageCues(SCENES),
  c('whoosh', T.spin, 0.8), ...ticks(T.spin + 0.05, T.land0 - 0.04, 22, 'out', 'tick_a', 0.45), c('success', T.land0), c('pop_4', T.land0 + 0.05),
  c('pop_2', T.ourNat - 0.1, 0.6), c('pop_4', T.crane - 0.1, 0.7),
  c('whoosh', T.quick - 0.15, 0.7), c('pop_3', T.shut - 0.05, 0.6), c('pop_3', T.came - 0.05, 0.6), c('success', T.came + 0.1, 0.5),
  ...ticks(T.y2019 - 0.1, T.eighteen + 0.4, 12, 'linear', 'tick_b', 0.35), c('pop_2', T.eighteen - 0.05, 0.6), c('pop_1', T.notGap - 0.05, 0.5), c('marker', T.longest - 0.05, 0.6),
  c('whoosh', T.chBecause - 0.15, 0.7), ...REAL.map((r) => c('whoosh_soft', T[r.cue] - 0.15, 0.55)), ...REAL.map((r) => c('pop_1', T[r.cue] - 0.05, 0.45)),
  c('pop_2', T.functional - 0.05, 0.5), c('pop_2', T.tidy - 0.05, 0.5), c('pop_3', T.polite - 0.05, 0.6),
  c('whoosh', T.notice - 0.1, 0.6), c('pop_3', T.sellLondon - 0.1, 0.55), c('pop_3', T.sellMumbai - 0.1, 0.55), c('alert', T.exceptUg - 0.1, 0.55),
  c('whoosh', T.every - 0.15, 0.7), ...[0, 1, 2].map((i) => c('pop_1', T.every - 0.1 + i * 0.09, 0.4)), c('pop_2', T.promise - 0.1, 0.6),
  ...[T.flyBetter, T.going, T.travelWell].flatMap((at) => [c('pop_3', at - 0.1, 0.5), ...typing(at - 0.05, 'xxxxxxxx', 14, 0.3)]),
  ...['trE', 'showers', 'trQ', 'trK', 'kinder', 'dutch'].map((kk) => c('pop_1', T[kk] - 0.1, 0.45)),
  c('whoosh', T.ua1 - 0.15, 0.6), c('pop_2', T.ua1, 0.6), c('marker', T.flyCrane, 0.5), c('pop_2', T.lovely - 0.05, 0.5), c('pop_1', T.genuinely - 0.05, 0.45), c('whoosh_soft', T.postcard - 0.12, 0.7), c('strike', T.notPromise - 0.05),
  c('whoosh', T.outdo - 0.6, 0.6), c('pop_2', T.fine - 0.05, 0.55), c('pop_3', T.showers2 - 0.1, 0.6), c('pop_4', T.waterfalls - 0.1, 0.7), c('success', T.waterfalls + 0.1, 0.55),
  c('pop_2', PUNCH_FROM + 0.2, 0.5), c('pop_3', T.none - 0.1, 0.55), c('pop_4', T.stop - 0.05, 0.7), c('whoosh', T.plane + 0.35, 0.6), c('whoosh_soft', T.start - 0.1, 0.6), c('pop_3', T.destination1 - 0.05, 0.6),
  c('pop_4', T.ugReveal - 0.05), c('success', T.ugReveal + 0.05, 0.6), ...PRODUCT.map((p) => c('pop_3', T[p.k] - 0.1, 0.55)), c('pop_1', T.dubaiBuild - 0.05, 0.5), c('pop_3', T.woke - 0.05, 0.6),
  c('whoosh', UG_TO + 0.05, 0.6), c('pop_2', T.two - 0.05, 0.5), c('pop_1', UG_TO + 0.15, 0.4), c('pop_1', UG_TO + 0.27, 0.4),
  c('whoosh_soft', T.tourists - 0.1, 0.6), c('pop_2', T.likeThis1 - 0.1, 0.55), c('whoosh', T.likeThis1 - 0.05, 0.6), ...typing(T.locals - 0.25, 'The locals have been expecting you.', 34 / (T.expecting + 0.7 - T.locals), 0.4),
  c('whoosh', T.ugandans - 0.15, 0.6), c('pop_3', T.dont - 0.1, 0.55), c('strike', T.ugandaNo + 0.2), c('pop_2', T.know - 0.05, 0.5), c('pop_4', T.home - 0.05, 0.6),
  c('pop_2', T.likeThis2 - 0.1, 0.55), c('whoosh', T.likeThis2 - 0.05, 0.6), ...typing(T.homeMisses - 0.2, 'Home misses you too.', 20 / 1.2, 0.4), c('success', T.homeMisses + 1.0, 0.5),
  c('whoosh_soft', T.both - 0.1, 0.6), c('pop_3', T.direct - 0.05), ...['london', 'mumbai', 'joburg', 'lagos'].flatMap((kk) => [c('whoosh_soft', T[kk] - 0.15, 0.45), c('pop_2', T[kk] - 0.1, 0.55)]), ...ticks(T.africa - 0.1, T.africa + 0.75, 12, 'linear', 'tick_a', 0.4),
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
    <Audio src={staticFile(META.voice)}/>
    <SoundLayer cues={CUES} music={MUSIC} voiceLufs={META.voiceLufs}/>
  </>
);

registerRoot(() => <Composition id="Reel" component={Video} durationInFrames={Math.round(END * 30)} fps={30} width={1080} height={1920}/>);
