// ryanair-campaigns-01 — "What I'd Do If I Ran Their Ads": Ryanair (EP 4).
// Built on the series default (docs/ADS-SERIES-FORMAT.md; reference projects/uganda-airlines-13 v03): white cards, stamps, typed briefs,
// one yellow chapter, two 3 x 3 creative/message test matrices. Angle (creator's brief): everyone already knows Ryanair is cheap, so the
// campaigns go after people who don't fly Ryanair yet (empty nesters, young families); price only comes back to retarget.
// All mocked-up ads are labelled concepts. Real logos from public/logos (SOURCES.md); photos credited in SOURCES.md.
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Audio, Img, staticFile, Easing, spring} from 'remotion';
import {C, SANS, SERIF, MONO, useT, prog, lerp, enter, clamp, Stage, Captions, hexA} from '../../kit/kit.jsx';
import {HeadCursor} from '../../kit/components.jsx';
import {CommentCTA} from '../../kit/ui-v3.jsx';
import {Actor} from '../../kit/character.jsx';
import {FollowOutro} from '../../kit/cta-v3.jsx';
import {SoundLayer, MUSIC, c, ticks, typing, stageCues} from '../../kit/audio.jsx';
import {Shine, FrontCard, PhoneFrame} from '../../kit/premium.jsx';
import {CAPS} from './caps.js';
import WORDS from './words.json';
import META from './meta.json';

// Ryanair palette (flipped from the Uganda look: no black ink, no red): navy field, deep-navy ink, Ryanair yellow.
const NAVY = '#073590', INK = '#0A1F5C', GOLD = '#F1C933', RED = NAVY, MINT = GOLD, ON_NAVY = 'rgba(255,255,255,.78)';
const PH = (f) => `projects/ryanair-campaigns-01/photos/${f}`;
const MXIMG = (kind, i, j) => `projects/ryanair-campaigns-01/matrix/${kind}-${i}${j}.jpg`;
const IMG = {
  plane: PH('ryanair-737.jpg'), cabin: PH('ryanair-cabin.jpg'), oleary: 'projects/ryanair-paid-ads-01/oleary.jpg',
  porto: PH('porto.jpg'), bologna: PH('bologna.jpg'), seville: PH('seville.jpg'), krakow: PH('krakow.jpg'), zadar: PH('zadar.jpg'), chania: PH('chania.jpg'),
  malaga: PH('malaga-beach.jpg'), jet2: PH('jet2.jpg'), easyjet: PH('easyjet.jpg'), ba: PH('ba.jpg'),
  // earlier episodes (opener carousel)
  crj: 'projects/uganda-airlines-01/photos/06-uganda-airlines-5x-equ-bombardier-crj-90.jpg', gorilla: 'projects/uganda-airlines-01/photos/10-mountain-gorilla-toddler-of-the-nkuringo.jpg',
  barcelona: 'projects/ryanair-paid-ads-01/photos/02-beach-barcelona-p1170713.jpg', parkGuell: 'projects/ryanair-paid-ads-01/photos/01-park-g-ell-02.jpg',
};
const HARP = 'logos/ryanair.svg';
const RIVALS = [
  {name: 'Jet2', logo: 'logos/jet2.svg', lw: 230, lh: 40, color: '#E2231A', line: 'Nothing beats a Jet2 holiday.'},
  {name: 'easyJet', logo: 'logos/easyjet.svg', color: '#FF6600', line: 'Get out there.'},
  {name: 'British Airways', logo: 'logos/britishairways.svg', color: '#075AAA', line: 'A British original.'},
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
T.so0 = q('This'); T.running = q('running'); T.forW = q('for'); T.forEnd = endOf(T.forW); T.ua0 = q('Ryanair'); T.spin = T.forEnd - 0.15;
T.yes = q('Yes'); T.fav = q('favourite'); T.words = q('words'); T.notMine = q('mine');
T.quick = q('Quick'); T.first = q('first'); T.y1985 = q('Nineteen', '1985'); T.waterford = q('Waterford'); T.gatwick = q('Gatwick'); T.fifteen = q('Fifteen', '15');
T.lastYear = q('Last'); T.m208 = q('Two', '208'); T.passengers = q('passengers');
T.known = q('known'); T.recline = q('recline'); T.legroom = q('Legroom'); T.whatLeg = q('What');
T.bag = q('Bigger'); T.pay1 = q('Pay'); T.pick = q('Pick'); T.pay2 = q('Pay'); T.forget = q('Forget'); T.quid = q('Fifty', '55');
T.genius = q('genius'); T.oleary = q('Mr');
T.worked = q('worked'); T.cheap = q('cheap'); T.job = q('Job');
T.euro = T.job + 0.7; T.never = q('never'); T.flown = q('flown'); T.strong = q('strong'); T.vp = q('value'); T.hasOne = q('Every');
T.jet2 = q('Jet2', 'Jet'); T.flyBetter = q('Nothing'); q('Translation'); T.sorted = q('sorted');
T.easy = q('easyJet', 'easy'); T.going = q('Get'); q('Translation'); T.treat = q('Treat');
T.ba = q('British'); T.travelWell = q('original'); q('Translation'); T.veryBritish = q('Very');
T.and1 = q('And'); T.ua1 = q('Ryanair'); T.lowFares = q('Low'); T.greatCare = q('Great'); T.weKnow = q('know'); T.care2 = q('Great'); T.comments = q('comments'); T.decide = q('decide');
T.and2 = q('And'); T.campaigns0 = q('campaigns'); T.seatSale = q('Seat'); T.bookNow = q('Book'); T.another = q('Another');
T.already = q('already'); T.everyone2 = q('everyone'); T.doesnt = q('doesn');
T.ua2 = q('Ryanair'); T.outspend = q('out-posh', 'outposh', 'out'); T.luxQ = q('out-sing', 'outsing', 'out'); T.heresThing = q('here'); T.needTo = q('need');
T.because = q('Because'); T.something = q('something'); T.dontHave = q('don');
T.ug = q('More');
T.gorillas = q('Porto'); T.nile = q('Bologna'); T.kampala = q('Seville'); T.food = q('Krak'); T.music = q('Zadar'); T.people = q('Chania');
T.stop = q('Stop'); T.flight = q('seat'); T.start = q('Start'); T.reason = q('somewhere'); T.take = q('new');
T.and13 = q('And'); T.two = q('two'); T.audiences = q('audiences'); T.dontFly = q('don'); T.yet = q('Yet');
T.first2 = q('First'); T.tourists = q('empty'); T.kids = q('Kids'); T.aeroplane = q('hands'); T.startWith = q('Sell'); T.ugStart = q('somewhere'); T.beenN = q('been');
T.test1 = q('test'); T.cT1 = q('Sunset'); T.cT2 = q('Lunch'); T.cT3 = q('boat');
T.against = q('Against'); T.mT1 = q('You'); T.land = q('Porto'); T.mT2 = q('Somewhere'); T.mT3 = q('Europe'); T.africaC = q('found');
T.threeC = q('Three'); T.threeM = q('Three'); T.nine = q('Nine'); T.data = q('data'); T.winner = q('winner');
T.now2 = q('Young'); T.ugandans = q('families'); T.completely = q('Completely'); T.dontWant = q('want'); T.gorilla2 = T.dontWant + 0.35; T.showUs = q('short'); T.missing = q('pool');
T.so2 = q('So'); T.test2 = q('test'); T.cH1 = q('beach'); T.cH2 = q('pool'); T.cH3 = q('Gelato');
T.with = q('With'); T.mH1 = q('over'); T.mH1end = q('out'); T.mH2 = q('Shorter'); T.mH3 = q('beach'); T.goHome = q('lunchtime');
T.same = q('Same'); T.reasons = q('reasons');
T.then2 = q('Then'); T.retarget = q('retarget'); T.engaged = q('engaged'); T.fares2 = q('seat'); T.pitch = q('pitch'); T.push = q('push');
T.forTourists = q('For'); T.wayTo = q('way'); T.ugEnd = q('somewhere'); T.forUg = q('For'); T.wayHome = q('way'); T.homeEnd = q('pool');
T.after = q('started'); T.fifteen2 = q('fifteen', '15'); T.fav2 = q('Europe'); T.words2 = q('words'); T.comeback = q('maybe'); T.telling = q('too');

const SH = {
  hist: T.quick - 0.3, known: T.known - 0.6, genius: T.genius - 0.4, bridge: T.worked - 0.5, promise: T.hasOne - 0.35, ads: T.and2 - 0.3, score: T.ua2 - 0.3, punch: T.ug - 0.28,
  aud: T.and13 - 0.1, tour: T.first2 - 0.15, mt: T.test1 - 0.45, dias: T.now2 - 0.2, mh: T.so2 - 0.2, rt: T.then2 - 0.2, end: T.forTourists - 0.3,
};


const VOICE_END = META.duration;
const CTA_AT = VOICE_END + 0.1;
const OUTRO = VOICE_END + 2.0;
const T_FOL = {at: OUTRO + 0.04, fill: OUTRO + 0.31, button: OUTRO + 0.71, cursorIn: OUTRO + 0.85, click: OUTRO + 1.31, handle: OUTRO + 1.77};
const END = OUTRO + 3.2;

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
const Logo = ({w = 360, style}) => <div style={{display: 'flex', alignItems: 'center', gap: w * 0.04, ...style}}><Mask src={HARP} size={w * 0.2} color={NAVY}/><div style={{font: `900 ${w * 0.15}px ${SANS}`, color: INK}}>Ryanair</div></div>;
const Tail = ({h = 60, style}) => <Mask src={HARP} size={h} color={NAVY} style={style}/>;
const Check = ({size = 40, color = GOLD, stroke = NAVY}) => (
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
const RyFace = () => (
  <div style={{position: 'absolute', inset: 0, background: '#DCE6EE'}}>
    <Img src={staticFile(IMG.plane)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '45% 50%'}}/>
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(7,20,60,.35), rgba(7,20,60,0) 30%, rgba(7,20,60,0) 55%, rgba(7,20,60,.3))'}}/>
    <div style={{position: 'absolute', left: 22, top: 26, padding: '9px 18px', borderRadius: 999, background: 'rgba(0,0,0,.5)', font: `800 21px ${SANS}`, color: 'white', letterSpacing: 1}}>
      <span style={{color: GOLD}}>●</span> EP 4 · IF I RAN THEIR ADS</div>
    <div style={{position: 'absolute', left: 22, right: 22, bottom: 26, padding: '20px 22px', borderRadius: 26, background: NAVY, boxShadow: '0 16px 34px rgba(0,0,0,.3)', display: 'flex', alignItems: 'center', gap: 18}}>
      <Mask src={HARP} size={86} color={GOLD}/>
      <div style={{font: `900 64px ${SANS}`, color: 'white', letterSpacing: -2}}>Ryanair</div>
    </div>
  </div>
);
const PhotoCard = (img, pos = '50% 50%') => () => <div style={{position: 'absolute', inset: 0}}><Img src={staticFile(img)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}}/></div>;
const WALL = [
  {render: RyFace},
  {render: BrandCard({name: 'Uganda Airlines', ep: 'EP 3', color: '#131718', img: IMG.crj})},
  {render: PhotoCard(IMG.porto)},
  {render: BrandCard({name: 'Monzo', ep: 'EP 2', color: '#14233C', img: 'projects/monzo-paid-ads-01/photos/05-chiringuito-passeig-de-la-ribera-sitges.jpg', logo: 'logos/monzo.svg'})},
  {render: PhotoCard(IMG.zadar)},
  {render: BrandCard({name: 'Nike', ep: 'EP ?', color: '#222222'})},
  {render: PhotoCard(IMG.barcelona)},
  {render: BrandCard({name: 'Spotify', ep: 'EP ?', color: '#1DB954'})},
  {render: PhotoCard(IMG.gorilla)},
  {render: BrandCard({name: 'Netflix', ep: 'EP ?', color: '#B20710'})},
  {render: PhotoCard(IMG.krakow)},
  {render: BrandCard({name: 'IKEA', ep: 'EP ?', color: '#0058A3'})},
  {render: BrandCard({name: 'Airbnb', ep: 'EP ?', color: '#FF5A5F'})},
  {render: BrandCard({name: 'Duolingo', ep: 'EP ?', color: '#3E9F02'})},
];
const FLICK = [['Uganda Airlines', '#131718'], ['Monzo', '#FF4F40'], ['Nike', '#111111'], ['Spotify', '#1DB954'], ['Netflix', '#E50914'], ['Airbnb', '#FF5A5F'], ['IKEA', '#0058A3'], ['Duolingo', '#58CC02']];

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
          pill={<span style={{font: `900 70px ${SANS}`, color: INK, letterSpacing: -1}}>EP <span style={{color: RED}}>{landed ? '4' : '?'}</span></span>}>
          {!landed ? (
            <div style={{position: 'absolute', inset: 0, background: t < T.spin ? '#FFF8DA' : fcol, display: 'grid', placeItems: 'center'}}>
              {t < T.spin ? <div style={{textAlign: 'center'}}>
                  <div style={{width: 160, height: 160, margin: '0 auto', borderRadius: 80, border: `7px solid ${INK}`, display: 'grid', placeItems: 'center', font: `500 120px ${SANS}`, color: INK}}>?</div>
                  <div style={{marginTop: 34, font: `900 60px ${SANS}`, color: INK, letterSpacing: -1}}>WHICH BRAND?</div>
                  <div style={{marginTop: 12, font: `500 24px ${MONO}`, color: RED, letterSpacing: 3}}>IF I RAN THEIR ADS</div></div>
                : <div style={{font: `900 104px ${SANS}`, color: 'white', letterSpacing: -3, filter: `blur(${flickBlur}px)`, transform: `translateY(${(Math.floor(20 * eased) % 2 ? -1 : 1) * flickBlur * 3}px)`}}>{fname}</div>}
              <div style={{position: 'absolute', inset: 24, borderRadius: 42, border: `5px dashed ${t < T.spin ? hexA(INK, 0.45) : 'rgba(255,255,255,.45)'}`}}/>
            </div>
          ) : <RyFace/>}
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

// ---------- "Yes. Europe's favourite airline. Their words, not mine." ----------
const Intro = ({t}) => {
  if (t < T.yes - 0.1 || t >= T.quick - 0.1) return null;
  const s = spr(t, T.fav - 0.1, BOUNCY);
  const wob = t >= T.fav ? Math.sin((t - T.fav) * 9) * 6 * Math.exp(-(t - T.fav) * 2.5) : 0;
  return (
    <>
      <Tag t={t} at={T.fav - 0.1} x={40} y={1520} rot={-4} bg={GOLD} until={T.quick - 0.1}>“Europe’s favourite airline”</Tag>
      {t >= T.fav - 0.1 && <div style={{position: 'absolute', left: 720, top: 1240, width: 250, height: 250, borderRadius: 125, background: NAVY, border: `7px solid ${INK}`, display: 'grid', placeItems: 'center',
        transform: `scale(${s}) rotate(${(1 - s) * -40 + wob}deg)`, boxShadow: '0 30px 60px rgba(19,23,24,.3)', zIndex: 12}}><Mask src={HARP} size={150} color={GOLD}/></div>}
      <Tag t={t} at={T.words - 0.1} x={560} y={1640} rot={4} bg={INK} color="white" border={false} size={34} until={T.quick - 0.1}>Their words, not mine.</Tag>
    </>
  );
};
// ---------- quick history lesson: 1985, Waterford → Gatwick, 15 seats … 208 million passengers ----------
const Timeline = ({t}) => {
  const at0 = T.quick - 0.15;
  const out = prog(t, SH.known - 0.1, 0.35, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const inS = spr(t, at0, SOFT);
  const fill = prog(t, T.lastYear - 0.1, 0.9, Easing.inOut(Easing.cubic));
  const pax = Math.round(lerp(15, 208000000, prog(t, T.m208 - 0.1, 1.4, Easing.in(Easing.cubic))));
  const A = 200, B = 790, Y = 470;
  const node = (x, year, lab, at, good) => t >= at && (
    <div style={{position: 'absolute', left: x, top: Y, transform: `translate(-50%, -50%) scale(${spr(t, at, BOUNCY)})`, textAlign: 'center'}}>
      <div style={{width: 210, height: 210, borderRadius: 105, background: good ? GOLD : '#EEF0F4', border: `7px solid ${INK}`, display: 'grid', placeItems: 'center', font: `900 64px ${SANS}`, color: INK, letterSpacing: -2}}>{year}</div>
      <div style={{marginTop: 16, font: `900 32px ${SANS}`, color: INK, whiteSpace: 'nowrap'}}>{lab}</div>
    </div>
  );
  return (
    <div style={{position: 'absolute', left: 60, top: 540, width: 960, height: 860, opacity: 1 - out, transform: `translateY(${(1 - inS) * 400 - out * 120}px) scale(${lerp(0.9, 1, inS)})`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 44, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.18)'}}/>
      <div style={{position: 'absolute', left: 40, top: 34, font: `800 24px ${MONO}`, color: '#7A8292', letterSpacing: 3}}>QUICK HISTORY LESSON</div>
      <div style={{position: 'absolute', left: 40, top: 76, display: 'flex', alignItems: 'center', gap: 14}}><Mask src={HARP} size={58} color={NAVY}/><div style={{font: `900 46px ${SANS}`, color: INK}}>Ryanair</div></div>
      <div style={{position: 'absolute', left: A, top: Y - 12, width: B - A, height: 24, borderRadius: 12, background: '#EEF0F4', border: `3px solid ${INK}`, overflow: 'hidden'}}>
        <div style={{width: `${fill * 100}%`, height: '100%', backgroundImage: `repeating-linear-gradient(45deg, ${NAVY} 0 14px, ${GOLD} 14px 28px)`}}/>
      </div>
      {node(A, '1985', 'First flight', T.y1985 - 0.1, false)}
      {node(B, '2026', 'Last year', T.lastYear - 0.05, true)}
      {t >= T.waterford - 0.1 && t < T.m208 - 0.1 && <div style={{position: 'absolute', left: 40, top: 650, display: 'flex', alignItems: 'center', gap: 14, ...enter(t, T.waterford - 0.1, 0.3, 16), opacity: 1 - prog(t, T.lastYear - 0.1, 0.25)}}>
        <div style={{padding: '10px 20px', borderRadius: 14, background: C.soft, border: `3px solid ${C.line}`, font: `900 36px ${SANS}`, color: INK}}>Waterford</div>
        <Plane size={44} rot={90} color={NAVY}/>
        {t >= T.gatwick - 0.1 && <div style={{padding: '10px 20px', borderRadius: 14, background: C.soft, border: `3px solid ${C.line}`, font: `900 36px ${SANS}`, color: INK, transform: `scale(${spr(t, T.gatwick - 0.1, BOUNCY)})`}}>London Gatwick</div>}
      </div>}
      <Tag t={t} at={T.fifteen - 0.05} x={60} y={740} rot={-4} bg={GOLD} size={38} until={T.lastYear - 0.1}>15 seats. Total.</Tag>
      {t >= T.m208 - 0.1 && <div style={{position: 'absolute', left: 40, right: 40, top: 640, textAlign: 'center', ...enter(t, T.m208 - 0.1, 0.25, 20)}}>
        <div style={{font: `900 112px/1 ${SANS}`, color: INK, letterSpacing: -4, fontVariantNumeric: 'tabular-nums'}}>{pax.toLocaleString('en-GB')}</div>
        <div style={{marginTop: 8, font: `800 26px ${MONO}`, color: '#7A8292', letterSpacing: 4}}>PASSENGERS · YEAR TO MARCH 2026</div>
      </div>}
    </div>
  );
};

// ---------- what they're known for: no recline, no legroom, pay for everything → the genius: Mr. O'Leary ----------
const FEES = [['Bigger bag?', 'pay1', 'Pay.'], ['Pick your seat?', 'pay2', 'Pay.'], ['Check in at the airport?', 'quid', '£55.']];
const KnownFor = ({t}) => {
  const at0 = SH.known;
  const out = prog(t, SH.bridge - 0.1, 0.35, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const seatS = spr(t, T.recline - 0.15, SOFT);
  const rcptAt = T.bag - 0.2, rcpt = spr(t, rcptAt, SOFT);
  const gen = spr(t, T.genius - 0.15, SOFT);
  const seatsOut = prog(t, T.genius - 0.3, 0.3, Easing.in(Easing.cubic));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `translateY(${-out * 140}px)`}}>
      <Pill t={t} at={T.known - 0.1} y={470} size={44} until={T.genius - 0.2}>Known for…</Pill>
      {t >= T.recline - 0.15 && <div style={{position: 'absolute', left: 60, top: 560, width: 440, height: 560, transform: `translateY(${(1 - seatS) * 500 - seatsOut * 300}px) rotate(-3deg)`, opacity: clamp(seatS * 2) * (1 - seatsOut)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 34, overflow: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 30px 60px rgba(19,23,24,.25)', background: INK}}>
          <Img src={staticFile(IMG.cabin)} style={{width: '100%', height: '100%', objectFit: 'cover'}}/>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,.75))'}}/>
          <div style={{position: 'absolute', left: 22, right: 22, bottom: 22, font: `900 40px/1.05 ${SANS}`, color: 'white', letterSpacing: -1}}>Seats that don’t recline.</div>
        </div>
      </div>}
      <Tag t={t} at={T.legroom - 0.1} x={70} y={1150} rot={-5} bg={GOLD} size={40} until={T.genius - 0.3}>Legroom?</Tag>
      <Tag t={t} at={T.whatLeg - 0.05} x={260} y={1240} rot={4} bg="white" color={INK} size={40} until={T.genius - 0.3}>What legroom?</Tag>
      {t >= rcptAt && <div style={{position: 'absolute', left: 540, top: 600, width: 480, transform: `translateY(${(1 - rcpt) * 600 - seatsOut * 300}px) rotate(3deg)`, opacity: clamp(rcpt * 2) * (1 - seatsOut)}}>
        <div style={{background: 'white', border: `5px solid ${INK}`, borderRadius: 18, boxShadow: '0 30px 60px rgba(19,23,24,.22)', padding: '26px 26px 30px',
          WebkitMaskImage: 'linear-gradient(180deg, #000 96%, transparent 100%)'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}><Mask src={HARP} size={40} color={NAVY}/><div style={{font: `800 22px ${MONO}`, color: '#7A8292', letterSpacing: 3}}>YOUR RECEIPT</div></div>
          {FEES.map(([lab, key, val], i) => {
            const at = T[key] - 0.1;
            const asked = t >= (i === 0 ? T.bag : i === 1 ? T.pick : T.forget) - 0.1;
            return asked && <div key={i} style={{marginTop: 22, display: 'flex', alignItems: 'baseline', gap: 10, ...enter(t, (i === 0 ? T.bag : i === 1 ? T.pick : T.forget) - 0.1, 0.25, 12)}}>
              <div style={{font: `800 30px ${SANS}`, color: INK}}>{lab}</div>
              <div style={{flex: 1, borderBottom: `3px dotted ${C.edge}`, transform: 'translateY(-6px)'}}/>
              {t >= at && <div style={{font: `900 38px ${SANS}`, color: RED, transform: `scale(${lerp(1.8, 1, spr(t, at, BOUNCY))})`}}>{val}</div>}
            </div>;
          })}
          {t >= T.quid + 0.4 && <div style={{marginTop: 26, paddingTop: 16, borderTop: `3px dashed ${C.edge}`, display: 'flex', justifyContent: 'space-between', font: `900 34px ${SANS}`, color: INK, ...enter(t, T.quid + 0.4, 0.25, 10)}}>
            <span>TOTAL</span><span style={{color: RED}}>it adds up</span></div>}
        </div>
      </div>}
      {/* the genius */}
      {t >= T.genius - 0.15 && <div style={{position: 'absolute', left: 190, top: 560, width: 700, transform: `translateY(${(1 - gen) * 600}px) scale(${lerp(0.85, 1, gen)})`, opacity: clamp(gen * 2)}}>
        <div style={{position: 'relative', height: 860, borderRadius: 40, overflow: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.3)', background: '#222'}}>
          <Img src={staticFile(IMG.oleary)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 25%', filter: t < T.oleary - 0.05 ? 'blur(26px) brightness(.7)' : `blur(${(1 - prog(t, T.oleary - 0.05, 0.3)) * 26}px)`}}/>
          {t < T.oleary - 0.05 && <div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', font: `900 220px ${SANS}`, color: 'white'}}>?</div>}
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(0,0,0,.75))'}}/>
          {t >= T.oleary - 0.05 && <div style={{position: 'absolute', left: 30, right: 30, bottom: 30, ...enter(t, T.oleary, 0.3, 14)}}>
            <div style={{font: `900 60px/1 ${SANS}`, color: 'white', letterSpacing: -2}}>Michael O’Leary</div>
            <div style={{marginTop: 8, font: `700 22px ${MONO}`, color: 'rgba(255,255,255,.85)', letterSpacing: 2}}>RYANAIR GROUP CEO</div></div>}
          <div style={{position: 'absolute', right: 16, top: 14, font: `600 14px ${MONO}`, color: 'rgba(255,255,255,.7)'}}>Photo: WTTC, CC BY 2.0</div>
        </div>
      </div>}
      <Stamp t={t} at={T.oleary + 0.25} x={540} y={1480} text="THE GENIUS." color={NAVY} rot={-6} size={72}/>
    </div>
  );
};
// ---------- it worked → everyone knows it's cheap → go after the people who've never flown Ryanair → value proposition ----------
const Bridge = ({t}) => {
  const at0 = SH.bridge;
  const out = prog(t, SH.promise - 0.05, 0.3, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const k1 = spr(t, T.worked - 0.2, SOFT);
  const k1out = prog(t, T.never - 0.35, 0.3, Easing.in(Easing.cubic));
  const sp = spr(t, T.never - 0.25, SOFT);
  const spOut = prog(t, T.strong - 0.35, 0.3, Easing.in(Easing.cubic));
  const coin = t >= T.euro - 0.15 ? spr(t, T.euro - 0.15, BOUNCY) : 0;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `translateY(${-out * 140}px)`}}>
      {/* everyone knows */}
      {k1out < 1 && <div style={{position: 'absolute', left: 90, top: 560, width: 900, transform: `translateY(${(1 - k1) * 500 - k1out * 300}px)`, opacity: clamp(k1 * 2) * (1 - k1out)}}>
        <div style={{borderRadius: 40, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.18)', padding: '34px 40px 40px'}}>
          <div style={{font: `800 24px ${MONO}`, color: '#7A8292', letterSpacing: 3}}>WHAT EVERYONE KNOWS</div>
          <div style={{marginTop: 18, display: 'flex', alignItems: 'center', gap: 22}}>
            <Mask src={HARP} size={110} color={NAVY}/>
            <div style={{font: `900 110px/1 ${SANS}`, color: INK, letterSpacing: -4}}>= {typed(t, T.cheap - 0.1, T.cheap + 0.3, 'cheap.')}</div>
            {t >= T.cheap + 0.3 && <div style={{marginLeft: 'auto', transform: `scale(${spr(t, T.cheap + 0.3, BOUNCY)})`}}><Check size={90}/></div>}
          </div>
        </div>
        <Stamp t={t} at={T.job - 0.05} x={640} y={330} text="JOB DONE." color={NAVY} rot={-5} size={70}/>
        {t >= T.euro - 0.15 && <div style={{position: 'absolute', left: 90, top: 420, width: 190, height: 190, borderRadius: 95, background: 'linear-gradient(145deg,#F7DA72,#D4A92A)', border: `6px solid ${INK}`, display: 'grid', placeItems: 'center',
          font: `900 110px ${SANS}`, color: INK, transform: `scale(${coin}) rotate(${(1 - coin) * 90}deg)`, boxShadow: '0 20px 40px rgba(19,23,24,.25)'}}>€
          <svg width="190" height="190" style={{position: 'absolute', left: -6, top: -6}}><Stroke t={t} at={T.euro + 0.25} d="M 30 160 L 160 30" color={RED} w={16} dur={0.2}/></svg></div>}
        <Tag t={t} at={T.euro + 0.3} x={310} y={480} rot={3} bg="white" size={36}>Not another euro on “cheap”.</Tag>
      </div>}
      {/* the people who've never flown Ryanair */}
      {t >= T.never - 0.25 && spOut < 1 && <div style={{position: 'absolute', left: 60, top: 560, width: 960, height: 700, transform: `translateY(${(1 - sp) * 500 - spOut * 300}px)`, opacity: clamp(sp * 2) * (1 - spOut)}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 380, height: 640, borderRadius: 36, background: C.soft, border: `4px solid ${C.line}`, padding: 30, boxSizing: 'border-box'}}>
          <div style={{font: `800 22px ${MONO}`, color: '#7A8292', letterSpacing: 3}}>ALREADY FLY RYANAIR</div>
          <div style={{marginTop: 20, font: `900 64px/1 ${SANS}`, color: hexA(INK, 0.5)}}>208M</div>
          <div style={{marginTop: 10, font: `700 26px ${SANS}`, color: '#7A8292'}}>Already convinced.</div>
        </div>
        <div style={{position: 'absolute', left: 420, top: -20, width: 540, height: 680, borderRadius: 40, background: '#FFF8DA', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.2)', padding: 36, boxSizing: 'border-box',
          transform: `scale(${lerp(0.9, 1, spr(t, T.flown - 0.1, BOUNCY))})`}}>
          <div style={{font: `800 22px ${MONO}`, color: INK, letterSpacing: 3}}>NEVER FLOWN RYANAIR</div>
          <div style={{marginTop: 20, font: `900 84px/1 ${SANS}`, color: INK, letterSpacing: -3}}>Everyone<br/>else.</div>
          <div style={{marginTop: 18, font: `italic 400 52px ${SERIF}`, color: INK}}>The next 208M?</div>
        </div>
      </div>}
      {/* the only thing that wins them: a strong value proposition */}
      {t >= T.strong - 0.2 && (() => {
        const a1 = spr(t, T.strong - 0.2, SOFT), hl = prog(t, T.vp + 0.45, 0.3);
        return <div style={{position: 'absolute', left: 70, top: 760, maxWidth: 900, transform: `translateY(${(1 - a1) * 300}px) scale(${lerp(0.8, 1, a1)})`, transformOrigin: 'left bottom', opacity: clamp(a1 * 2)}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10}}><div style={{width: 56, height: 56, borderRadius: 28, background: GOLD, border: '3px solid white', display: 'grid', placeItems: 'center'}}><Mask src={HARP} size={34} color={NAVY}/></div>
            <div style={{font: `800 22px ${MONO}`, color: ON_NAVY, letterSpacing: 3}}>TO WIN THEM, YOU NEED</div></div>
          <div style={{padding: '26px 34px', borderRadius: '36px 36px 36px 8px', background: 'white', border: `5px solid ${INK}`, boxShadow: '0 24px 50px rgba(19,23,24,.18)', font: `900 66px/1.08 ${SANS}`, color: INK, letterSpacing: -2}}>
            {typed(t, T.strong - 0.1, T.strong + 0.2, 'A strong ')}
            {t >= T.vp - 0.05 && <span style={{position: 'relative', whiteSpace: 'nowrap'}}><span style={{position: 'absolute', left: -8, right: -8, top: 10, bottom: -2, borderRadius: 10, background: GOLD, transform: `scaleX(${hl})`, transformOrigin: 'left'}}/>
              <span style={{position: 'relative', font: `italic 400 74px ${SERIF}`}}>{typed(t, T.vp - 0.05, T.vp + 0.55, 'value proposition.')}</span></span>}
          </div>
        </div>;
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
      <div style={{position: 'absolute', left: 0, right: 0, top: 60, display: 'flex', justifyContent: 'center'}}><Mask src={r.logo} size={r.lh ?? 120} w={r.lw ?? 120}/></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', font: `800 26px ${MONO}`, color: 'rgba(255,255,255,.8)', letterSpacing: 2}}>{r.name.toUpperCase()}</div>
      <div style={{position: 'absolute', left: 24, right: 24, bottom: 34, font: `900 52px/1.02 ${SANS}`, color: 'white', letterSpacing: -2, minHeight: 110}}>{line}
        {t >= said - 0.05 && t < said + 0.7 && <span style={{opacity: Math.floor(t * 4) % 2 ? 0 : 1}}>|</span>}</div>
      <Shine t={t} at={at} period={3.2} strength={0.18} radius={30}/>
    </div>
  );
};
// the rival's aircraft under the row, with what the promise really means
const CABINS = [
  {at: 'jet2', img: IMG.jet2, pos: '50% 55%', lab: 'The whole holiday, sorted.', labAt: 'sorted', place: 'JET2 · BOEING 737-800'},
  {at: 'easy', img: IMG.easyjet, pos: '50% 55%', lab: 'Treat yourself.', labAt: 'treat', place: 'EASYJET · AIRBUS A320'},
  {at: 'ba', img: IMG.ba, pos: '50% 55%', lab: 'Very, very British.', labAt: 'veryBritish', place: 'BRITISH AIRWAYS'},
];
const CabinCard = ({t}) => {
  const at0 = T.jet2 - 0.1;
  const out = prog(t, T.and1 - 0.35, 0.3, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const inS = spr(t, at0, SOFT);
  const k = CABINS.reduce((acc, c0, i) => (t >= T[c0.at] - 0.1 ? i : acc), 0);
  const cur = CABINS[k], prev = CABINS[k - 1];
  const sw = k > 0 ? prog(t, T[cur.at] - 0.1, 0.22) : 1;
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
    </div>
  );
};
// Ryanair's own line: "Low fares. Great care."
const UACard = ({t}) => {
  const at = T.ua1 - 0.1;
  if (t < at) return null;
  const inS = spr(t, at, SOFT);
  const W = 760, X = 160, Y = 880;
  const lowHi = t >= T.weKnow - 0.1, careQ = t >= T.care2 - 0.1;
  return (
    <div style={{position: 'absolute', left: X, top: Y, width: W, transform: `translateY(${(1 - inS) * 500}px) scale(${lerp(0.85, 1, inS)})`, opacity: clamp(inS * 2)}}>
      <div style={{borderRadius: 36, background: 'white', border: `6px solid ${GOLD}`, boxShadow: '0 40px 90px rgba(0,10,40,.4)', padding: '30px 40px 40px'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}><Mask src={HARP} size={70} color={NAVY}/><div style={{font: `800 22px ${MONO}`, color: '#7A8292', letterSpacing: 3}}>THEIR LINE</div></div>
        <div style={{marginTop: 22, font: `900 92px/1.02 ${SANS}`, color: INK, letterSpacing: -3}}>
          <div style={{opacity: t >= T.lowFares - 0.1 ? 1 : 0.15}}>Low fares.{lowHi && <span style={{marginLeft: 20, display: 'inline-block', transform: `scale(${spr(t, T.weKnow - 0.1, BOUNCY)})`}}><Check size={70}/></span>}</div>
          <div style={{opacity: t >= T.greatCare - 0.1 ? 1 : 0.15}}>Great care.{careQ && <span style={{marginLeft: 16, padding: '0 22px', borderRadius: 20, background: GOLD, font: `900 92px ${SANS}`, color: NAVY, display: 'inline-block', transform: `rotate(6deg) scale(${spr(t, T.care2 - 0.1, BOUNCY)})`}}>?</span>}</div>
        </div>
      </div>
      {t >= T.comments - 0.2 && <div style={{position: 'absolute', left: 40, right: 40, top: 430, display: 'flex', alignItems: 'center', gap: 16, padding: '18px 24px', borderRadius: 999, background: 'white', border: `4px solid ${INK}`,
        boxShadow: '0 20px 40px rgba(19,23,24,.2)', ...enter(t, T.comments - 0.2, 0.3, 30)}}>
        <div style={{font: `700 30px ${SANS}`, color: '#9AA1AD', flex: 1}}>{typed(t, T.comments - 0.1, T.decide + 0.4, 'Great care? Your verdict…')}<span style={{color: NAVY, opacity: Math.floor(t * 3) % 2 ? 0 : 1}}>|</span></div>
        <div style={{width: 60, height: 60, borderRadius: 30, background: NAVY, display: 'grid', placeItems: 'center'}}><Plane size={30} rot={90} color="white"/></div>
      </div>}
    </div>
  );
};
const Promises = ({t}) => {
  const at0 = SH.promise;
  const out = prog(t, SH.ads - 0.3, 0.4, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const cardsAt = T.hasOne - 0.1;
  const toStrip = spr(t, T.ua1 - 0.15, SOFT);
  const said = [T.jet2, T.easy, T.ba];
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
      <Tag t={t} at={T.weKnow - 0.05} x={640} y={800} rot={5} bg={GOLD} until={T.and2}>We know.</Tag>
      <Tag t={t} at={T.decide - 0.05} x={70} y={1500} rot={-4} bg="white" color={INK} size={36} until={T.and2}>Comments, decide.</Tag>
    </div>
  );
};

// ---------- SHOT C: "isn't going to outspend Emirates. Or out-luxury Qatar." — the honest scoreboard ----------
const SCORE = [['Posh', 'outspend', 'logos/britishairways.svg', '#075AAA', 'British Airways'], ['Sing-alongs', 'luxQ', 'logos/jet2.svg', '#E2231A', 'Jet2']];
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
          <div style={{font: `900 34px ${SANS}`, color: INK}}>The others</div>
          <div style={{marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 14}}><Tail h={50}/><div style={{font: `900 34px ${SANS}`, color: INK}}>Ryanair</div></div>
        </div>
        {SCORE.map(([lab, key, logo, col], i) => {
          const at = T[key] - 0.3;
          const a = prog(t, at, 0.5, Easing.out(Easing.cubic)), b = prog(t, at + 0.15, 0.4, Easing.out(Easing.cubic));
          return (
            <div key={i} style={{marginTop: 24, opacity: t >= at - 0.05 ? (calm ? 0.4 : 1) : 0.25}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                <Mask src={logo} size={logo.includes('jet2') ? 24 : 50} w={logo.includes('jet2') ? 140 : 66} color={col}/>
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
              <div style={{font: `700 20px ${MONO}`, color: INK, width: 150}}>RYANAIR</div>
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
      <Stamp t={t} at={T.needTo - 0.1} x={470} y={430} text="IT DOESN'T NEED TO." color={NAVY} rot={-5} size={64} until={T.because - 0.15}/>
    </div>
  );
};

// ---------- their recent campaigns: the sale pattern (an illustration, not their actual ads) ----------
const SALE = [['SEAT SALE', 'seatSale', GOLD, NAVY], ['BOOK NOW', 'bookNow', 'white', NAVY], ['ANOTHER SEAT SALE', 'another', GOLD, NAVY]];
const RecentAds = ({t}) => {
  const at0 = SH.ads;
  const out = prog(t, SH.score - 0.35, 0.35, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const split = spr(t, T.already - 0.15, SOFT);
  const dimP = prog(t, T.already - 0.2, 0.3);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `translateY(${-out * 120}px)`}}>
      <Pill t={t} at={at0 + 0.05} y={480} size={38} until={T.already - 0.2}>Their recent campaigns</Pill>
      {SALE.map(([txt, key, bg, fg], i) => {
        const at = T[key] - 0.15;
        if (t < at) return null;
        const s = spr(t, at, {damping: 12, stiffness: 200, mass: 0.7});
        return (
          <div key={i} style={{position: 'absolute', left: 90 + i * 30, top: 580 + i * 190, width: 840, height: 250, transform: `translateY(${(1 - s) * 600 - dimP * 120}px) rotate(${(i - 1) * 2.5}deg) scale(${lerp(1, 0.8, dimP)})`,
            transformOrigin: '540px 0', opacity: clamp(s * 2) * lerp(1, 0.25, dimP), zIndex: i}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 26, background: bg, border: `6px solid ${INK}`, boxShadow: '0 24px 50px rgba(19,23,24,.3)', display: 'flex', alignItems: 'center', padding: '0 40px', gap: 30, overflow: 'hidden'}}>
              <Mask src={HARP} size={110} color={fg}/>
              <div style={{font: `900 ${txt.length > 12 ? 76 : 96}px/1 ${SANS}`, color: fg, letterSpacing: -3}}>{txt}</div>
            </div>
          </div>
        );
      })}
      {t >= T.seatSale && t < T.already && <div style={{position: 'absolute', left: 0, right: 0, top: 1300, textAlign: 'center', font: `700 20px ${MONO}`, color: ON_NAVY, letterSpacing: 2}}>ILLUSTRATION OF THE PATTERN · NOT THEIR ACTUAL ADS</div>}
      {t >= T.already - 0.15 && <div style={{position: 'absolute', left: 60, top: 980, width: 960, display: 'flex', gap: 30, transform: `translateY(${(1 - split) * 500}px)`, opacity: clamp(split * 2)}}>
        <div style={{flex: 1, borderRadius: 34, background: 'white', border: `5px solid ${INK}`, padding: '28px 30px', boxShadow: '0 30px 60px rgba(19,23,24,.18)'}}>
          <div style={{font: `800 20px ${MONO}`, color: '#7A8292', letterSpacing: 3}}>ALREADY FLY RYANAIR</div>
          <div style={{marginTop: 14, display: 'flex', alignItems: 'center', gap: 14, font: `900 50px ${SANS}`, color: INK}}><Check size={56}/>Great.</div>
        </div>
        {t >= T.everyone2 - 0.15 && <div style={{flex: 1, borderRadius: 34, background: '#FFF8DA', border: `6px dashed ${RED}`, padding: '28px 30px', transform: `scale(${spr(t, T.everyone2 - 0.15, BOUNCY)})`}}>
          <div style={{font: `800 20px ${MONO}`, color: RED, letterSpacing: 3}}>EVERYONE WHO DOESN’T</div>
          <div style={{marginTop: 14, font: `900 50px ${SANS}`, color: INK}}>Nothing for them.</div>
        </div>}
      </div>}
    </div>
  );
};

// ---------- yellow chapter: "More of Europe." → six places → stop selling the seat → somewhere new ----------
const PRODUCT = [
  {k: 'gorillas', label: 'Porto', img: IMG.porto, pos: '50% 55%'},
  {k: 'nile', label: 'Bologna', img: IMG.bologna, pos: '50% 50%'},
  {k: 'kampala', label: 'Seville', img: IMG.seville, pos: '50% 50%'},
  {k: 'food', label: 'Kraków', img: IMG.krakow, pos: '50% 50%'},
  {k: 'music', label: 'Zadar', img: IMG.zadar, pos: '50% 60%'},
  {k: 'people', label: 'Chania', img: IMG.chania, pos: '50% 55%'},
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
          <span style={{font: `900 124px/1 ${SANS}`, color: INK, letterSpacing: -5, whiteSpace: 'nowrap'}}>More of Europe.</span>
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
          Selling the seat.
          <div style={{position: 'absolute', left: -10, top: '52%', height: 12, borderRadius: 6, background: RED, width: `${sk * 104}%`}}/>
        </div>
      </div>}
      {t >= T.reason - 0.04 && <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', zIndex: 20}}>
        <span style={{display: 'inline-block', padding: '16px 44px 24px', background: INK, color: 'white', font: `900 96px/1.05 ${SANS}`, letterSpacing: -3, borderRadius: 22,
          transform: `rotate(${-3 + (1 - slam) * 10}deg) scale(${lerp(2.4, 1, slam)})`, boxShadow: '0 40px 80px rgba(0,0,0,.35)'}}>Somewhere<br/><span style={{font: `italic 400 110px ${SERIF}`, color: GOLD}}>new.</span></span></div>}
    </AbsoluteFill>
  );
};

// ---------- two audiences on the London route ----------
const AUD = [
  {n: 1, title: 'Empty nesters', sub: 'Kids gone. Time to go.', img: IMG.porto, pos: '50% 55%', chip: GOLD},
  {n: 2, title: 'Young families', sub: 'A short flight and a pool', img: IMG.malaga, pos: '50% 60%', chip: 'white'},
];
const TwoPeople = ({t}) => {
  const at0 = SH.aud + 0.05;
  const out = prog(t, T.first2 - 0.15, 0.35, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <Pill t={t} at={T.two - 0.05} y={470} size={42} until={T.first2}>2 audiences · not flying Ryanair yet</Pill>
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
        <Stroke t={t} at={crossAt} d="M 30 30 L 410 300" color={GOLD} w={18} dur={0.18}/><Stroke t={t} at={crossAt + 0.12} d="M 410 30 L 30 300" color={GOLD} w={18} dur={0.18}/></svg>}
    </div>
  );
};
const TourEditor = ({t}) => {
  const at = SH.tour, out = SH.mt;
  if (t < at || t >= out + 0.3) return null;
  const o = prog(t, out - 0.1, 0.3, Easing.in(Easing.cubic));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - o, transform: `translateX(${-o * 300}px)`}}>
      <EditorCard t={t} at={at} n={1} audience="Empty nesters" chipGold label="SELL THEM">
        <Swapline t={t} wrong="A seat." wrongFrom={T.aeroplane - 0.35} wrongTo={T.aeroplane + 0.1} strikeAt={T.aeroplane + 0.2} right="Somewhere new." rightFrom={T.startWith - 0.05} rightTo={T.beenN + 0.2}/>
        <Caret t={t} on={t < T.beenN + 0.6}/>
      </EditorCard>
      <PhotoTile t={t} at={T.aeroplane - 0.1} img={IMG.cabin} pos="50% 50%" label="A seat" x={60} y={1000} rot={-3} crossAt={T.aeroplane + 0.2}/>
      <PhotoTile t={t} at={T.startWith - 0.1} img={IMG.zadar} pos="50% 60%" label="Somewhere new" x={560} y={1030} rot={3}/>
      <Tag t={t} at={T.kids - 0.05} x={560} y={900} rot={4} bg="white" color={INK} size={32} until={T.aeroplane}>Kids gone. Time on their hands.</Tag>
    </div>
  );
};
const DiasEditor = ({t}) => {
  const at = SH.dias, out = SH.mh;
  if (t < at || t >= out + 0.3) return null;
  const o = prog(t, out - 0.1, 0.3, Easing.in(Easing.cubic));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - o, transform: `translateX(${-o * 300}px)`}}>
      <EditorCard t={t} at={at} n={2} audience="Young families" label="THEY WANT">
        <Swapline t={t} wrong="Adventure." wrongFrom={T.dontWant - 0.05} wrongTo={T.gorilla2 + 0.1} strikeAt={T.gorilla2 + 0.2} right="A short flight and a pool." rightFrom={T.showUs - 0.3} rightTo={T.missing + 0.3}/>
        <Caret t={t} on={t < T.missing + 0.6}/>
      </EditorCard>
      <PhotoTile t={t} at={T.showUs - 0.2} img={IMG.malaga} pos="50% 60%" label="Short flight. Then this." x={300} y={1020} rot={-2}/>
      <Tag t={t} at={T.completely - 0.05} x={560} y={900} rot={4} bg="white" color={INK} size={36} until={out}>Completely different story.</Tag>
    </div>
  );
};

// ---------- the test matrix: 3 creatives × 3 messages = 9 ads, the data picks the winner ----------
const MX = {
  tourist: {title: 'EMPTY NESTERS', chip: GOLD, creatives: [['Sunset in Zadar', IMG.zadar, '50% 80%'], ['Lunch in Bologna', PH('bologna-lunch.jpg'), '50% 50%'], ['A boat off Chania', PH('chania-boat.jpg'), '50% 55%']],
    messages: ['“You’ve done Paris. Now try Porto.”', '“Somewhere new, by lunchtime.”', '“The Europe the stag dos haven’t found.”']},
  home: {title: 'YOUNG FAMILIES', chip: 'white', creatives: [['A beach in Málaga', IMG.malaga, '50% 60%'], ['A pool in Mallorca', PH('mallorca-pool.jpg'), '50% 55%'], ['Gelato in Pisa', PH('gelato.jpg'), '40% 90%']],
    messages: ['“Over before the snacks run out.”', '“Shorter flight. Longer holiday.”', '“Beach by lunchtime.”']},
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

// ---------- then retarget everyone who engaged, with the seat sale: the price isn't the pitch, it's the push ----------
const Retarget = ({t}) => {
  const at0 = SH.rt;
  const out = prog(t, SH.end - 0.3, 0.35, Easing.in(Easing.cubic));
  if (t < at0 || out >= 1) return null;
  const inS = spr(t, at0, SOFT);
  const chips = ['Watched', 'Liked', 'Saved'];
  const sale = spr(t, T.fares2 - 0.15, SOFT);
  return (
    <div style={{position: 'absolute', left: 60, top: 520, width: 960, height: 1000, transform: `translateY(${(1 - inS) * 500 - out * 140}px)`, opacity: clamp(inS * 2) * (1 - out)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 40, background: 'white', border: `5px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.2)'}}/>
      <div style={{position: 'absolute', left: 34, top: 30, font: `800 24px ${MONO}`, color: '#7A8292', letterSpacing: 3}}>THEN · RETARGET</div>
      <div style={{position: 'absolute', left: 34, top: 80, display: 'flex', gap: 14}}>{[MXIMG('tourist', 0, 0), MXIMG('home', 0, 0)].map((im, k) => (
        <div key={k} style={{width: 150, height: 188, borderRadius: 14, overflow: 'hidden', border: `3px solid ${INK}`, transform: `rotate(${k ? 3 : -3}deg)`}}><Img src={staticFile(im)} style={{width: '100%', height: '100%', objectFit: 'cover'}}/></div>))}</div>
      <div style={{position: 'absolute', left: 380, top: 96, width: 540}}>
        <div style={{font: `700 20px ${MONO}`, color: '#7A8292', letterSpacing: 2}}>EVERYONE WHO ENGAGED</div>
        <div style={{marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 10}}>{chips.map((c0, k) => t >= T.engaged - 0.1 + k * 0.12 && (
          <div key={c0} style={{display: 'flex', alignItems: 'center', gap: 8, padding: '10px 18px', borderRadius: 999, background: C.soft, border: `2px solid ${C.line}`, font: `800 26px ${SANS}`, color: INK,
            transform: `scale(${spr(t, T.engaged - 0.1 + k * 0.12, BOUNCY)})`}}><Check size={26}/>{c0}</div>))}</div>
      </div>
      <svg width="960" height="140" style={{position: 'absolute', left: 0, top: 300}}><Stroke t={t} at={T.engaged + 0.3} d="M 480 10 L 480 110 M 456 86 L 480 114 L 504 86" color={INK} w={7} dur={0.3}/></svg>
      {t >= T.fares2 - 0.15 && <div style={{position: 'absolute', left: 34, right: 34, top: 450, transform: `translateY(${(1 - sale) * 300}px)`, opacity: clamp(sale * 2)}}>
        <div style={{font: `700 20px ${MONO}`, color: '#7A8292', letterSpacing: 2, marginBottom: 12}}>…GET THE SEAT SALE</div>
        <div style={{height: 250, borderRadius: 24, background: NAVY, border: `5px solid ${INK}`, display: 'flex', alignItems: 'center', gap: 28, padding: '0 36px', boxShadow: '0 20px 40px rgba(19,23,24,.2)', position: 'relative', overflow: 'hidden'}}>
          <Mask src={HARP} size={110} color={GOLD}/>
          <div><div style={{font: `900 84px/1 ${SANS}`, color: GOLD, letterSpacing: -3}}>SEAT SALE</div>
            <div style={{marginTop: 8, font: `700 28px ${SANS}`, color: 'white'}}>The trip you looked at. Now cheaper.</div></div>
          <div style={{position: 'absolute', right: 16, bottom: 12, font: `600 13px ${MONO}`, color: 'rgba(255,255,255,.55)'}}>CONCEPT · NOT A REAL AD</div>
        </div>
        <div style={{marginTop: 26, display: 'flex', alignItems: 'center', gap: 18}}>
          {t >= T.pitch - 0.1 && <div style={{padding: '10px 20px', borderRadius: 14, background: C.soft, border: `3px solid ${C.line}`, font: `900 34px ${SANS}`, color: '#9AA1AD', ...enter(t, T.pitch - 0.1, 0.25, 10)}}>
            <span style={{position: 'relative'}}>The pitch<span style={{position: 'absolute', left: -6, top: '52%', height: 7, borderRadius: 4, background: RED, width: `${prog(t, T.pitch + 0.25, 0.25) * 108}%`}}/></span></div>}
          {t >= T.push - 0.1 && <div style={{padding: '10px 20px', borderRadius: 14, background: GOLD, border: `4px solid ${INK}`, font: `900 40px ${SANS}`, color: INK, transform: `scale(${spr(t, T.push - 0.1, BOUNCY)}) rotate(-3deg)`}}>The push →</div>}
        </div>
      </div>}
    </div>
  );
};
// ---------- two boarding passes: "Somewhere new" and "The pool" — and fifteen seats → Europe's favourite airline ----------
const Pass = ({t, at, dest, destAt, sub, y, rot, accent}) => {
  const s = spr(t, at, SOFT);
  const d = spr(t, destAt, BOUNCY);
  return (
    <div style={{position: 'absolute', left: 90, top: y, width: 900, transform: `translateY(${(1 - s) * 700}px) rotate(${rot}deg)`, opacity: clamp(s * 2)}}>
      <div style={{borderRadius: 36, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 80px rgba(19,23,24,.25)', overflow: 'hidden', display: 'flex'}}>
        <div style={{flex: 1, padding: '24px 30px'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}><Mask src={HARP} size={50} color={NAVY}/><div style={{font: `800 22px ${MONO}`, color: '#7A8292', letterSpacing: 3}}>BOARDING PASS</div></div>
          <div style={{marginTop: 16, display: 'flex', gap: 40}}>
            {[['FOR', sub], ['SEAT', '17A'], ['RECLINE', 'No']].map(([k, v]) => <div key={k}><div style={{font: `600 18px ${MONO}`, color: '#7A8292', letterSpacing: 2}}>{k}</div><div style={{font: `900 36px ${SANS}`, color: INK}}>{v}</div></div>)}
          </div>
        </div>
        <div style={{width: 330, background: accent, borderLeft: `4px dashed ${INK}`, padding: '28px 24px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
          <div style={{font: `700 18px ${MONO}`, color: INK, letterSpacing: 2}}>THE WAY TO</div>
          <div style={{marginTop: 8, font: `900 44px/1.02 ${SANS}`, color: INK, letterSpacing: -1.5, transform: t >= destAt ? `scale(${lerp(1.6, 1, d)})` : undefined, transformOrigin: 'left center'}}>{t >= destAt ? dest : '— —'}</div>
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
      <Pass t={t} at={SH.end + 0.05} destAt={T.ugEnd - 0.05} dest="Somewhere new" sub="Empty nesters" y={560} rot={-3} accent={GOLD}/>
      <Pass t={t} at={T.forUg - 0.15} destAt={T.homeEnd - 0.05} dest="The pool" sub="Families" y={900} rot={3} accent="#DCE8FF"/>
      <Tag t={t} at={T.fifteen2 - 0.1} x={60} y={1290} rot={-5} bg="white" size={38} until={CTA_AT}>1985: 15 seats</Tag>
      <Tag t={t} at={T.fav2 - 0.1} x={380} y={1380} rot={3} bg={GOLD} size={40} until={CTA_AT}>“Europe’s favourite airline”</Tag>
      <Tag t={t} at={T.comeback - 0.05} x={520} y={1500} rot={-3} bg={GOLD} size={40} until={CTA_AT}>Maybe mine too ✓</Tag>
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
  const [sx, sy] = shake(t, [T.ua0, T.fav - 0.1, T.quid - 0.1, T.oleary + 0.25, T.job - 0.05, T.euro + 0.25, T.weKnow - 0.05, T.another - 0.15, T.outspend + 0.15, T.luxQ + 0.15, T.needTo - 0.1], 10);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <Opener t={t}/>
      <Intro t={t}/>
      <Timeline t={t}/>
      <KnownFor t={t}/>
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
  const [sx, sy] = shake(t, [T.aeroplane + 0.2, T.gorilla2 + 0.2, T.winner, T.same - 0.05, T.push - 0.1], 9);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <TwoPeople t={t}/>
      <TourEditor t={t}/>
      <TestMatrix t={t} {...MATRIX_T}/>
      <DiasEditor t={t}/>
      <TestMatrix t={t} {...MATRIX_H}/>
      <Retarget t={t}/>
      <Passes t={t}/>
      <StepPill t={t}/>
      {t >= CTA_AT && <CommentCTA t={t} at={CTA_AT} keyword="RYANAIR" typeAt={CTA_AT + 0.4} sendAt={CTA_AT + 1.1} guideAt={CTA_AT + 1.4} head={[540, 760]}
        guide={{title: ['Ryanair', 'campaign plan', '+ 18 test ads'], tag: 'THE BREAKDOWN', colors: [GOLD, RED, INK]}}/>}
      {t >= CTA_AT && <Actor t={t} appear={CTA_AT + 0.05} size={240} badge={1} ring={GOLD} boil={0.4} trail={false} boops={[CTA_AT + 1.5]} path={[{t: 0, x: 540, y: 760}]}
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
  {from: SH.hist, theme: 'brand', enter: 'bloom', Comp: S_OPEN},
  {from: SH.punch, theme: 'accent', enter: 'bloom', Comp: S_PUNCH},
  {from: SH.aud, theme: 'brand', enter: 'bloom', Comp: S_MAIN2},
  {from: OUTRO, theme: 'white', enter: 'swap', Comp: S_OUTRO},
];
const CapsThemed = () => {
  const t = useT();
  const navy = (t >= SH.hist && t < SH.punch) || (t >= SH.aud && t < OUTRO);
  return <Captions phrases={CAPS_T} theme={navy ? 'brand' : 'white'}/>;
};
const CAPS_T = CAPS.map((p, i) => ({...p, end: p.end ?? CAPS[i + 1]?.words[0].t}));

const CUES = [
  ...stageCues(SCENES),
  // carousel → intro
  c('whoosh', T.spin, 0.8), ...ticks(T.spin + 0.05, T.ua0 - 0.04, 20, 'out', 'tick_a', 0.45), c('success', T.ua0), c('pop_4', T.ua0 + 0.05),
  c('pop_2', T.fav - 0.1, 0.6), c('pop_4', T.fav - 0.05, 0.6), c('pop_1', T.words - 0.1, 0.5),
  // history: 1985 → 208 million
  c('whoosh', T.quick - 0.15, 0.7), c('pop_3', T.y1985 - 0.1, 0.6), c('pop_2', T.waterford - 0.1, 0.5), c('whoosh_soft', T.gatwick - 0.15, 0.4), c('pop_2', T.gatwick - 0.1, 0.5),
  c('marker', T.fifteen - 0.05, 0.5), ...ticks(T.lastYear - 0.1, T.lastYear + 0.8, 10, 'linear', 'tick_b', 0.35), c('pop_3', T.lastYear - 0.05, 0.6), ...ticks(T.m208 - 0.1, T.m208 + 1.3, 16, 'in', 'tick_a', 0.35), c('success', T.m208 + 1.3, 0.5),
  // known for: no recline, legroom, the receipt, the genius
  c('whoosh', SH.known, 0.6), c('pop_2', T.known - 0.1, 0.5), c('whoosh_soft', T.recline - 0.15, 0.5), c('pop_1', T.legroom - 0.1, 0.5), c('pop_1', T.whatLeg - 0.05, 0.5),
  c('whoosh_soft', T.bag - 0.2, 0.5), c('pop_4', T.pay1 - 0.1, 0.6), c('pop_4', T.pay2 - 0.1, 0.6), c('alert', T.quid - 0.1, 0.5), c('pop_4', T.quid - 0.05, 0.6), c('marker', T.quid + 0.4, 0.4),
  c('whoosh', T.genius - 0.3, 0.6), c('pop_3', T.genius - 0.15, 0.5), c('success', T.oleary, 0.6), c('strike', T.oleary + 0.25, 0.8),
  // it worked → never flown Ryanair → value proposition
  c('whoosh', SH.bridge, 0.6), ...typing(T.cheap - 0.1, 'cheap.', 6 / 0.4, 0.4), c('pop_3', T.cheap + 0.3, 0.6), c('strike', T.job - 0.05, 0.7),
  c('pop_4', T.euro - 0.15, 0.6), c('strike', T.euro + 0.25, 0.6), c('pop_1', T.euro + 0.3, 0.4),
  c('whoosh', T.never - 0.25, 0.6), c('pop_3', T.flown - 0.1, 0.6), c('pop_2', T.strong - 0.2, 0.5), ...typing(T.strong - 0.1, 'A strong value proposition.', 27 / (T.vp + 0.65 - T.strong), 0.35), c('marker', T.vp + 0.45, 0.6),
  // the promises: Jet2, easyJet, British Airways, then Ryanair's own line
  c('whoosh', T.hasOne - 0.15, 0.6), c('pop_3', T.hasOne - 0.1, 0.6), ...[0, 1, 2].map((i) => c('pop_1', T.hasOne - 0.1 + i * 0.09, 0.4)),
  ...[T.flyBetter, T.going, T.travelWell].flatMap((at) => [c('pop_3', at - 0.1, 0.5), ...typing(at - 0.05, 'xxxxxxxx', 14, 0.3)]),
  c('whoosh_soft', T.jet2 - 0.1, 0.5), ...CABINS.slice(1).map((c0) => c('whoosh_soft', T[c0.at] - 0.1, 0.45)), ...CABINS.map((c0) => c('pop_2', T[c0.labAt] - 0.1, 0.45)),
  c('whoosh', T.ua1 - 0.15, 0.6), c('pop_2', T.ua1, 0.6), c('pop_1', T.lowFares - 0.1, 0.5), c('pop_1', T.greatCare - 0.1, 0.5), c('success', T.weKnow - 0.1, 0.5), c('pop_1', T.weKnow - 0.05, 0.5),
  c('alert', T.care2 - 0.1, 0.4), c('pop_2', T.comments - 0.2, 0.5), ...typing(T.comments - 0.1, 'Great care? Your verdict', 24 / (T.decide + 0.5 - T.comments), 0.3), c('pop_1', T.decide - 0.05, 0.5),
  // the sale pattern → everyone who doesn't fly Ryanair
  c('whoosh', SH.ads + 0.05, 0.6), c('pop_4', T.seatSale - 0.15, 0.6), c('pop_4', T.bookNow - 0.15, 0.6), c('pop_4', T.another - 0.15, 0.6), c('whoosh_soft', T.already - 0.15, 0.5), c('success', T.already + 0.3, 0.4), c('alert', T.everyone2 - 0.15, 0.6),
  // honest scoreboard → something they don't have
  c('whoosh', SH.score, 0.6), c('tick_b', T.outspend - 0.3, 0.4), c('alert', T.outspend + 0.15, 0.4), c('tick_b', T.luxQ - 0.3, 0.4), c('alert', T.luxQ + 0.15, 0.4), c('success', T.needTo - 0.1, 0.7),
  c('pop_3', T.because - 0.1, 0.55), ...typing(T.because - 0.1, 'Something they dont have', 24 / (T.dontHave + 0.4 - T.because), 0.3), ...ticks(T.dontHave - 0.1, T.dontHave + 0.5, 8, 'out', 'tick_a', 0.35), c('success', T.dontHave + 0.4, 0.6),
  // yellow: More of Europe → six places → selling the seat struck → somewhere new
  c('pop_4', T.ug - 0.05), c('success', T.ug + 0.05, 0.6), ...PRODUCT.map((p) => c('pop_3', T[p.k] - 0.1, 0.55)),
  c('whoosh_soft', T.stop - 0.25, 0.55), c('strike', T.flight + 0.05, 0.6), c('pop_4', T.reason - 0.04), c('whoosh', T.reason - 0.06, 0.5),
  // audiences + test matrices
  c('pop_2', T.two - 0.05, 0.5), c('pop_1', T.two + 0.07, 0.4), c('whoosh_soft', SH.tour, 0.6), c('pop_1', T.kids - 0.05, 0.4), ...typing(T.aeroplane - 0.35, 'A seat.', 7 / 0.45, 0.4), c('strike', T.aeroplane + 0.2),
  ...typing(T.startWith - 0.05, 'Somewhere new.', 14 / (T.beenN + 0.25 - T.startWith), 0.4), c('pop_3', T.startWith - 0.1, 0.55),
  c('whoosh', SH.mt, 0.6), ...MATRIX_T.creAt.map((a) => c('pop_2', a - 0.1, 0.5)), ...MATRIX_T.msgAt.flatMap((a) => [c('pop_3', a - 0.1, 0.5), ...[0, 1, 2].map((i) => c('pop_1', a + i * 0.06, 0.35))]),
  c('pop_4', T.nine - 0.1, 0.6), ...ticks(T.data - 0.1, T.winner - 0.05, 14, 'out', 'tick_a', 0.4), c('success', T.winner, 0.7),
  c('whoosh', SH.dias, 0.6), c('pop_1', T.completely - 0.05, 0.4), ...typing(T.dontWant - 0.05, 'Adventure.', 10 / (T.gorilla2 + 0.15 - T.dontWant), 0.4), c('strike', T.gorilla2 + 0.2), c('whoosh', T.showUs - 0.3, 0.5),
  ...typing(T.showUs - 0.3, 'A short flight and a pool.', 26 / (T.missing + 0.6 - T.showUs), 0.4), c('pop_3', T.showUs - 0.2, 0.5),
  c('whoosh', SH.mh, 0.6), ...MATRIX_H.creAt.map((a) => c('pop_2', a - 0.1, 0.5)), ...MATRIX_H.msgAt.flatMap((a) => [c('pop_3', a - 0.1, 0.5), ...[0, 1, 2].map((i) => c('pop_1', a + i * 0.06, 0.35))]), c('strike', T.same - 0.05, 0.6),
  // retarget with the seat sale: the push
  c('whoosh', SH.rt, 0.6), ...[0, 1, 2].map((k) => c('pop_1', T.engaged - 0.1 + k * 0.12, 0.4)), c('whoosh_soft', T.fares2 - 0.15, 0.6), c('pop_4', T.fares2, 0.5), c('pop_1', T.pitch - 0.1, 0.4), c('strike', T.pitch + 0.25, 0.5), c('pop_4', T.push - 0.1, 0.6),
  // passes + the callback
  c('whoosh', SH.end + 0.05, 0.6), c('pop_4', T.ugEnd - 0.05, 0.6), c('success', T.ugEnd, 0.5), c('whoosh_soft', T.forUg - 0.15, 0.6), c('pop_4', T.homeEnd - 0.05, 0.6), c('success', T.homeEnd, 0.5),
  c('pop_1', T.fifteen2 - 0.1, 0.5), c('pop_2', T.fav2 - 0.1, 0.5), c('pop_3', T.comeback - 0.05, 0.5), c('success', T.comeback + 0.1, 0.6),
  // CTA + outro
  ...typing(CTA_AT + 0.4, 'UGANDA', 6 / 0.3, 0.6), c('send', CTA_AT + 1.1), c('pop_3', CTA_AT + 1.4), c('notify', CTA_AT + 1.9, 0.7),
  ...ticks(T_FOL.fill + 0.07, T_FOL.fill + 0.47, 10, 'out', 'tick_a', 0.35), c('pop_3', T_FOL.button), c('whoosh_soft', T_FOL.cursorIn, 0.7),
  c('click', T_FOL.click), c('success', T_FOL.click + 0.06), c('pop_4', T_FOL.click + 0.2, 0.6), c('whoosh', T_FOL.handle, 0.6), c('marker', T_FOL.handle + 0.6, 0.6),
];

const Video = () => (
  <>
    <Stage scenes={SCENES}/>
    <CapsThemed/>
    <Audio src={staticFile(META.voice)}/>
    <SoundLayer cues={CUES} music={MUSIC} voiceLufs={META.voiceLufs}/>
  </>
);

registerRoot(() => <Composition id="Reel" component={Video} durationInFrames={Math.round(END * 30)} fps={30} width={1080} height={1920}/>);
