// monzo-demo-04 — Monzo Ep. 2 ("If I ran their ads"), v4 rebuild in the mrcreates look:
// white base + soft curved grey wall + black outlines + floor reflections; navy punch beat; coral underdog chapter.
// One composition per sentence: wall spin → phone → 3×3 "generic" grid → zoom to the no-fees ad → look-alikes →
// "Punchier." → big ad editor → coverflow of real moments → old bank vs Monzo receipts → underdog fight card →
// tagline poster → travel wallet → comment CTA → follow outro. Voice, words and captions come from monzo-demo-03.
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Audio, Img, staticFile, Easing, spring} from 'remotion';
import {C, SANS, SERIF, MONO, useT, prog, lerp, pop, enter, clamp, Stage, Captions, Chip, Ripple, hexA} from '../../kit/kit.jsx';
import {HeadCursor} from '../../kit/components.jsx';
import {CommentCTA} from '../../kit/ui-v3.jsx';
import {Actor} from '../../kit/character.jsx';
import {FollowOutro} from '../../kit/cta-v3.jsx';
import {SoundLayer, MUSIC, c, ticks, typing, stageCues} from '../../kit/audio.jsx';
import {PhoneFrame, IGPost, BankIllustration, CoinStream, Card3D, Shine, Coverflow, FrontCard} from '../../kit/premium.jsx';
import {CAPS} from './caps.js';
import WORDS from './words.json';
import META from './meta.json';

const NAVY = '#14233C', CORAL = '#FF4F40', INK = '#0B0F18', MINT = '#1FA463';
const P = (f) => `projects/monzo-paid-ads-01/${f}`;
const R1 = (f) => `projects/ryanair-paid-ads-01/${f}`;
const HERO = {
  airport: P('photos/03-helsinki-airport-departure-hall-2.jpg'),
  coffee: P('photos/01-caf-coffee-day-in-kempegowda-airport-aug.jpg'),
  checkout: P('photos/04-reception-lounge-at-amantaka-luxury-reso.jpg'),
  taxi: P('photos/02-barcelona-taxi.jpg'),
  beach: P('photos/05-chiringuito-passeig-de-la-ribera-sitges.jpg'),
};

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
T.running = q('running'); T.forEnd = WORDS.find((x) => x.w.startsWith('for')).end; T.mz0 = q('Monzo'); T.spin = T.forEnd - 0.15;
T.so = q('So'); T.current = q('current'); T.sharp = q('sharp'); T.generic = q('generic'); T.creative = q('creative'); T.corporate = q('corporate');
T.now = q('Now'); T.angle = q('angle'); T.spending = q('spending'); T.abroad = q('abroad'); T.fees = q('fees');
T.common = q('common'); T.promise = q('promise'); T.but = q('but'); T.punchier = q('punchier'); T.say = q('Say'); T.your = q('Your');
T.bank = q('bank'); T.holiday = q('holiday'); T.then = q('Then'); T.real = q('real'); T.airport = q('airport'); T.coffee = q('coffee');
T.hotel = q('hotel'); T.taxi = q('taxi'); T.paying = q('paying'); T.beach = q('beach'); T.and = q('and'); T.compare = q('compare');
T.old = q('old'); T.fee = q('fee'); T.monzo2 = q('Monzo'); T.extra = q('extra'); T.exp2 = q('experience');
T.you2 = q('You'); T.comparisons = q('comparisons'); T.position = q('position'); T.monzoU = q('Monzo'); T.underdog = q('underdog');
T.taking = q('taking'); T.bigger = q('bigger'); T.exploit = q('exploit'); T.tagline = q('tagline'); T.big = q('Big'); T.tax = q('tax');
T.travel = q('travel'); T.monzo3 = q('Monzo'); T.doesnt = q('doesn'); T.andEnd = q('And'); T.turns = q('turns'); T.another = q('another');
T.fintech = q('fintech'); T.essential = q('essential');

const VOICE_END = META.duration;
const CTA_AT = VOICE_END + 0.1;
const OUTRO = VOICE_END + 2.4;
const T_FOL = {at: OUTRO + 0.04, fill: OUTRO + 0.31, button: OUTRO + 0.71, cursorIn: OUTRO + 0.85, click: OUTRO + 1.31, handle: OUTRO + 1.77};
const END = OUTRO + 3.9;

// scene boundaries
const PUNCH_FROM = T.but - 0.08, PUNCH_TO = T.say - 0.12;
const DOG_FROM = T.you2 - 0.2, DOG_TO = T.andEnd - 0.12;

// ---------- motion helpers ----------
const spr = (t, at, cfg = {damping: 12, stiffness: 170, mass: 0.7}) => (t < at ? 0 : spring({frame: (t - at) * 30, fps: 30, config: cfg}));
const SOFT = {damping: 15, stiffness: 120, mass: 0.9};
const BOUNCY = {damping: 9, stiffness: 220, mass: 0.6};
const shake = (t, hits, amp = 10) => hits.reduce((acc, h) => {
  const d = t - h; if (d < 0 || d > 0.5) return acc;
  const e = Math.exp(-d * 11); return [acc[0] + Math.sin(d * 90) * amp * e, acc[1] + Math.cos(d * 75) * amp * 0.6 * e];
}, [0, 0]);
const euro = (v) => `€${v.toFixed(2)}`;
const typed = (t, t0, t1, s) => s.slice(0, Math.round(s.length * clamp((t - t0) / (t1 - t0))));

// ---------- small brand pieces ----------
const Mark = ({size = 60, color = NAVY}) => (
  <div style={{width: size, height: size, background: color, WebkitMaskImage: `url(${staticFile('logos/monzo.svg')})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center', flex: 'none'}}/>
);
const AppIcon = ({size = 46, r = 0.24}) => <div style={{width: size, height: size, borderRadius: size * r, background: CORAL, display: 'grid', placeItems: 'center', flex: 'none', boxShadow: '0 6px 14px rgba(255,79,64,.35)'}}><Mark size={size * 0.6} color="white"/></div>;
const Check = ({size = 40, color = MINT, stroke = 'white'}) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={{flex: 'none'}}><circle cx="20" cy="20" r="20" fill={color}/><path d="M11 20.5l6 6 12-13" fill="none" stroke={stroke} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const Cross = ({size = 40, color = C.red}) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={{flex: 'none'}}><circle cx="20" cy="20" r="20" fill={color}/><path d="M13 13l14 14M27 13L13 27" stroke="white" strokeWidth="4.5" strokeLinecap="round"/></svg>
);
const ConceptTag = ({style}) => <div style={{position: 'absolute', padding: '5px 12px', borderRadius: 999, background: 'rgba(11,15,24,.55)', font: `800 14px ${MONO}`, color: 'white', letterSpacing: 2, ...style}}>CONCEPT</div>;

// floor shadow under a floating object (white scenes)
const FloorShadow = ({x, y, w, a = 0.22}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y - w * 0.07, width: w, height: w * 0.14, borderRadius: '50%', background: `radial-gradient(closest-side, rgba(11,15,24,${a}), rgba(11,15,24,0))`}}/>
);
// mirrored, fading copy of a block (floor reflection)
const Reflect = ({x, y, w, h, opacity = 0.18, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: 'scaleY(-1)', transformOrigin: 'top', opacity,
    WebkitMaskImage: 'linear-gradient(0deg, transparent 62%, #000 100%)', maskImage: 'linear-gradient(0deg, transparent 62%, #000 100%)', pointerEvents: 'none'}}>{children}</div>
);

// stamp / tag / pill with springs
const Stamp = ({t, at, x, y, text, color = C.red, rot = -6, size = 64, until = 1e9}) => {
  if (t < at || t >= until) return null;
  const s = spr(t, at, BOUNCY);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot + (1 - s) * 14}deg) scale(${lerp(2.4, 1, s)})`, opacity: clamp(s * 3), padding: '8px 30px',
    border: `8px solid ${color}`, borderRadius: 16, color, background: 'rgba(255,255,255,.96)', font: `900 ${size}px ${SANS}`, letterSpacing: 3, whiteSpace: 'nowrap', boxShadow: '0 20px 44px rgba(11,15,24,.25)', zIndex: 20}}>{text}</div>;
};
const Tag = ({t, at, x, y, children, rot = 0, bg = 'white', color = INK, until = 1e9, size = 40, border = true, z = 15}) => {
  if (t < at || t >= until) return null;
  const s = spr(t, at, BOUNCY);
  const o = 1 - prog(t, until - 0.2, 0.2);
  return <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) translateY(${(1 - s) * 50}px) scale(${s})`, opacity: o, padding: '16px 30px', borderRadius: 22, background: bg, color,
    font: `800 ${size}px ${SANS}`, letterSpacing: -0.5, boxShadow: '0 22px 46px rgba(11,15,24,.22)', whiteSpace: 'nowrap', border: border ? `4px solid ${INK}` : 'none', display: 'flex', alignItems: 'center', gap: 14, zIndex: z}}>{children}</div>;
};
// black-outlined pill like the reference's "$7.21B"
const Pill = ({t, at, x = 540, y, children, until = 1e9, size = 64}) => {
  if (t < at || t >= until) return null;
  const s = spr(t, at, BOUNCY);
  const o = 1 - prog(t, until - 0.2, 0.2);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${s})`, opacity: o, padding: '16px 54px', borderRadius: 999, background: 'white', border: `7px solid ${INK}`,
    boxShadow: '0 18px 40px rgba(11,15,24,.18)', whiteSpace: 'nowrap', font: `900 ${size}px ${SANS}`, color: INK, letterSpacing: -1, zIndex: 16}}>{children}</div>;
};
// iOS-style push notification
const Push = ({t, at, title = 'Monzo', body, sub, bad = false, w: W = 440, x = 14, y = 60, scale = 1}) => {
  if (t < at) return null;
  const s = spr(t, at, {damping: 13, stiffness: 200, mass: 0.6});
  return (
    <div style={{position: 'absolute', left: x, top: y + (1 - s) * -110, width: W, opacity: clamp(s * 1.6), zIndex: 5, transform: `scale(${scale})`, transformOrigin: 'top left'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderRadius: 24, background: 'rgba(248,249,252,.96)', boxShadow: '0 14px 34px rgba(0,0,0,.22)'}}>
        {bad ? <div style={{width: 46, height: 46, borderRadius: 11, background: 'linear-gradient(135deg,#8A94A6,#4A5568)', display: 'grid', placeItems: 'center', flex: 'none', font: `900 24px ${SANS}`, color: 'white'}}>£</div> : <AppIcon size={46}/>}
        <div style={{flex: 1, minWidth: 0}}>
          <div style={{display: 'flex', justifyContent: 'space-between', font: `700 17px ${SANS}`, color: '#111'}}><span>{title}</span><span style={{color: '#888', fontWeight: 500}}>now</span></div>
          <div style={{font: `600 18px/1.25 ${SANS}`, color: '#222'}}>{body}</div>
          {sub && <div style={{font: `800 17px ${SANS}`, color: bad ? C.red : MINT}}>{sub}</div>}
        </div>
      </div>
    </div>
  );
};

// ---------- the soft curved wall behind everything in the opener (light version of the kit's WallCarousel) ----------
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
              <div style={{position: 'absolute', inset: 0, boxShadow: '0 30px 60px rgba(11,15,24,.18)', borderRadius: 30}}/>
              {face}
              <Reflect x={0} y={ch + 10} w={cw} h={ch} opacity={0.16}>{face}</Reflect>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// cards on the wall
const BrandCard = ({name, ep, color, img}) => () => (
  <div style={{position: 'absolute', inset: 0, background: `linear-gradient(160deg, ${color}, ${hexA('#000000', 0.5)} 150%)`}}>
    {img && <Img src={staticFile(img)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8}}/>}
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,.2), rgba(0,0,0,0) 35%, rgba(0,0,0,.55))'}}/>
    <div style={{position: 'absolute', left: 22, top: 24, padding: '8px 16px', borderRadius: 999, background: 'rgba(0,0,0,.45)', font: `800 20px ${SANS}`, color: 'white', letterSpacing: 1}}>
      <span style={{color: CORAL}}>●</span> {ep} · IF I RAN THEIR ADS</div>
    <div style={{position: 'absolute', left: 24, right: 24, bottom: 34, font: `900 64px/1 ${SANS}`, color: 'white', letterSpacing: -2}}>{name}</div>
  </div>
);
const MonzoFace = () => (
  <div style={{position: 'absolute', inset: 0, background: NAVY}}>
    <Img src={staticFile(HERO.beach)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}}/>
    <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${hexA(NAVY, 0.5)}, ${hexA(NAVY, 0)} 38%, ${hexA(NAVY, 0.92)})`}}/>
    <div style={{position: 'absolute', left: 22, top: 26, padding: '9px 18px', borderRadius: 999, background: 'rgba(0,0,0,.45)', font: `800 21px ${SANS}`, color: 'white', letterSpacing: 1}}>
      <span style={{color: CORAL}}>●</span> EP 2 · IF I RAN THEIR ADS</div>
    <div style={{position: 'absolute', left: 26, bottom: 40, display: 'flex', alignItems: 'center', gap: 18}}>
      <div style={{width: 92, height: 92, borderRadius: 24, background: CORAL, display: 'grid', placeItems: 'center', boxShadow: '0 10px 24px rgba(255,79,64,.5)'}}><Mark size={58} color="white"/></div>
      <div style={{font: `900 80px/1 ${SANS}`, color: 'white', letterSpacing: -3}}>Monzo</div>
    </div>
  </div>
);
const PhotoCard = (img) => () => <div style={{position: 'absolute', inset: 0}}><Img src={staticFile(img)} style={{width: '100%', height: '100%', objectFit: 'cover'}}/></div>;
const WALL = [
  {render: MonzoFace},
  {render: BrandCard({name: 'Ryanair', ep: 'EP 1', color: '#073590', img: R1('img/plane-landing.png')})},
  {render: PhotoCard(HERO.taxi)},
  {render: BrandCard({name: 'Nike', ep: 'EP ?', color: '#222222'})},
  {render: PhotoCard(HERO.checkout)},
  {render: BrandCard({name: 'Spotify', ep: 'EP ?', color: '#1DB954'})},
  {render: PhotoCard(HERO.coffee)},
  {render: BrandCard({name: 'Netflix', ep: 'EP ?', color: '#B20710'})},
  {render: PhotoCard(R1('img/poster-nofilter.png'))},
  {render: BrandCard({name: 'IKEA', ep: 'EP ?', color: '#0058A3'})},
  {render: PhotoCard(HERO.airport)},
  {render: BrandCard({name: 'Airbnb', ep: 'EP ?', color: '#FF5A5F'})},
  {render: BrandCard({name: 'Duolingo', ep: 'EP ?', color: '#3E9F02'})},
  {render: BrandCard({name: 'easyJet', ep: 'EP ?', color: '#E35A00'})},
];
const FLICK = [['Ryanair', '#073590'], ['Nike', '#111111'], ['Spotify', '#1DB954'], ['Netflix', '#E50914'], ['Airbnb', '#FF5A5F'], ['IKEA', '#0058A3'], ['Duolingo', '#58CC02'], ['easyJet', '#FF6600']];

// ---------- SHOT A: opener (wall spins in the pause, lands on "Monzo") ----------
const FC = {x: 540, y: 1030, w: 520, h: 900};
const Opener = ({t}) => {
  const out = prog(t, T.so, 0.55, Easing.inOut(Easing.cubic));
  if (out >= 1) return null;
  const u = clamp((t - T.spin) / (T.mz0 - T.spin));
  const eased = 1 - Math.pow(1 - u, 3);
  const settle = t > T.mz0 ? spring({frame: (t - T.mz0) * 30, fps: 30, config: {damping: 10, stiffness: 140, mass: 0.6}}) : 1;
  const angle = t < T.spin ? t * 7 : T.spin * 7 + 600 * eased + (t > T.mz0 ? (1 - settle) * 16 : 0);
  const landed = t >= T.mz0;
  const [fname, fcol] = FLICK[Math.floor(20 * eased) % FLICK.length];
  const flickBlur = !landed && t >= T.spin ? Math.max(0, 7 * (1 - eased)) : 0;
  const hit = landed ? spr(t, T.mz0, BOUNCY) : 0;
  const cardScale = landed ? lerp(1.08, 1, hit) : 1;
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `scale(${1 + out * 0.35})`, transformOrigin: '540px 1010px'}}>
        <WallLight cards={WALL} angle={angle}/>
      </div>
      {/* the front card: fades into the hero phone when the story starts */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - prog(t, T.so + 0.1, 0.35)}}>
        <FloorShadow x={540} y={FC.y + FC.h / 2 + 40} w={560} a={0.25}/>
        <FrontCard t={t} at={0.05} x={FC.x} y={FC.y} w={FC.w} h={FC.h} outline={INK} scale={cardScale}
          pill={<span style={{font: `900 70px ${SANS}`, color: INK, letterSpacing: -1}}>EP <span style={{color: CORAL}}>{landed ? '2' : '?'}</span></span>}>
          {!landed ? (
            <div style={{position: 'absolute', inset: 0, background: t < T.spin ? '#FFF1EF' : fcol, display: 'grid', placeItems: 'center'}}>
              {t < T.spin ? <div style={{textAlign: 'center'}}>
                  <div style={{width: 160, height: 160, margin: '0 auto', borderRadius: 80, border: `7px solid ${CORAL}`, display: 'grid', placeItems: 'center', font: `500 120px ${SANS}`, color: CORAL}}>?</div>
                  <div style={{marginTop: 34, font: `900 60px ${SANS}`, color: INK, letterSpacing: -1}}>WHICH BRAND?</div>
                  <div style={{marginTop: 12, font: `500 24px ${MONO}`, color: CORAL, letterSpacing: 3}}>IF I RAN THEIR ADS</div></div>
                : <div style={{font: `900 104px ${SANS}`, color: 'white', letterSpacing: -3, filter: `blur(${flickBlur}px)`, transform: `translateY(${(Math.floor(20 * eased) % 2 ? -1 : 1) * flickBlur * 3}px)`}}>{fname}</div>}
              <div style={{position: 'absolute', inset: 24, borderRadius: 42, border: `5px dashed ${t < T.spin ? CORAL : 'rgba(255,255,255,.45)'}`}}/>
            </div>
          ) : <MonzoFace/>}
          {landed && <Shine t={t} at={T.mz0} period={2.4} strength={0.35} radius={54}/>}
        </FrontCard>
        {landed && <div style={{position: 'absolute', left: FC.x - FC.w / 2, top: FC.y - FC.h / 2, width: FC.w, height: FC.h, borderRadius: 64, border: `6px solid ${CORAL}`,
          transform: `scale(${1 + prog(t, T.mz0, 0.6) * 0.18})`, opacity: 1 - prog(t, T.mz0, 0.6)}}/>}
      </div>
    </div>
  );
};

// ---------- ad creative pieces (concept ads, never presented as real Monzo ads) ----------
const MiniCard = ({w = 190, color = 'white', rot = -12, x, y, mark}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: w * 0.63, borderRadius: w * 0.07, transform: `rotate(${rot}deg)`,
    background: `linear-gradient(135deg, ${hexA('#FFFFFF', 0.35)}, ${color} 40%, ${color})`, boxShadow: `0 ${w * 0.08}px ${w * 0.16}px rgba(0,0,0,.3)`}}>
    <div style={{position: 'absolute', left: w * 0.09, top: w * 0.09}}>{mark}</div>
    <div style={{position: 'absolute', left: w * 0.09, top: w * 0.3, width: w * 0.16, height: w * 0.12, borderRadius: w * 0.02, background: 'linear-gradient(135deg,#FBE3A1,#C9A14E)'}}/>
  </div>
);
// "current style": clean product shot ad (sharp, but safe)
const CleanAd = ({w, bg = CORAL, headline = 'Banking made simple.', mark, cardColor = '#FFFFFF', corp}) => (
  <div style={{position: 'absolute', inset: 0, background: `radial-gradient(120% 90% at 70% 20%, ${hexA('#FFFFFF', 0.25)}, ${bg} 55%)`}}>
    <MiniCard w={w * 0.52} x={w * 0.36} y={w * 0.14} rot={-14} color={cardColor} mark={mark}/>
    <MiniCard w={w * 0.44} x={w * 0.12} y={w * 0.3} rot={8} color={hexA(INK, 0.9)} mark={null}/>
    <div style={{position: 'absolute', left: w * 0.06, right: w * 0.06, bottom: w * 0.07, font: `900 ${w * 0.085}px/1.05 ${SANS}`, color: 'white', letterSpacing: -1}}>{corp ? 'Empowering your financial journey.' : headline}</div>
  </div>
);

// one square ad tile in the "generic" grid
const TILE_W = 300, TILE_H = 372;
const GENERIC = [
  ['finly', '#3D63DD'], ['neobank_co', '#2BA6A0'], ['spendr', '#7A5AF8'],
  ['the_card_app', '#3A7BD5'], ['monzo', CORAL], ['payzo', '#14A3C7'],
  ['moneyly', '#5B6CF0'], ['cardo', '#1E9E8C'], ['bankify', '#8B5CF6'],
];
const Tile = ({name, color, corp, mz}) => (
  <div style={{width: TILE_W, height: TILE_H, borderRadius: 24, overflow: 'hidden', background: 'white', border: `3px solid ${mz ? INK : C.edge}`, boxSizing: 'border-box', boxShadow: '0 18px 40px rgba(11,15,24,.12)'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 10, height: 56, padding: '0 14px'}}>
      <div style={{width: 32, height: 32, borderRadius: 16, background: color, display: 'grid', placeItems: 'center'}}>{mz && <Mark size={18} color="white"/>}</div>
      <div><div style={{font: `700 16px ${SANS}`, color: '#111'}}>{name}</div><div style={{font: `500 12px ${SANS}`, color: '#777'}}>Sponsored</div></div>
    </div>
    <div style={{position: 'relative', width: TILE_W, height: TILE_W - 6}}>
      <CleanAd w={TILE_W} bg={color} corp={corp} mark={mz ? <Mark size={26} color={CORAL}/> : null}/>
    </div>
  </div>
);

// ---------- phone screens ----------
const PHONE_W = 520, SCREEN_W = 486;
const PX = 540 - PHONE_W / 2, PY = 500;
const POST_CURRENT = ({t}) => (
  <div style={{position: 'absolute', inset: 0, background: 'white'}}>
    <div style={{height: 64, display: 'flex', alignItems: 'center', padding: '28px 18px 0', font: `italic 700 28px ${SERIF}`, color: '#111'}}>Instagram</div>
    <div style={{height: 32}}/>
    <IGPost w={SCREEN_W} account="monzo" avatar={<Mark size={22} color={CORAL}/>} cta="Get the app" ctaColor={CORAL}
      overlay={<div style={{position: 'absolute', inset: 0}}><CleanAd w={SCREEN_W} mark={<Mark size={40} color={CORAL}/>}/><ConceptTag style={{right: 16, top: 16}}/></div>}
      caption="Banking made simple. Get the app."/>
  </div>
);
const POST_FEES = ({t}) => (
  <div style={{position: 'absolute', inset: 0, background: 'white'}}>
    <div style={{height: 64, display: 'flex', alignItems: 'center', padding: '28px 18px 0', font: `italic 700 28px ${SERIF}`, color: '#111'}}>Instagram</div>
    <div style={{height: 32}}/>
    <IGPost w={SCREEN_W} account="monzo" avatar={<Mark size={22} color={CORAL}/>} media={HERO.airport} cta="Get the app" ctaColor={CORAL} liked={t >= T.fees}
      overlay={<div style={{position: 'absolute', inset: 0}}>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,.6))'}}/>
        <div style={{position: 'absolute', left: 22, right: 22, bottom: 26, font: `900 44px/1.05 ${SANS}`, color: 'white', letterSpacing: -1.5}}>Spend abroad with no fees.</div>
        <ConceptTag style={{right: 16, top: 16}}/></div>}
      caption="Spend abroad with no Monzo fees."/>
  </div>
);

const MOMENTS = [['coffee', 'Airport coffee', 3.8, T.airport], ['checkout', 'Hotel checkout', 412, T.hotel], ['taxi', 'Taxi abroad', 24.5, T.taxi], ['beach', 'Beach bar', 11, T.paying]];
const FEE_RATE = 0.0299;

// ---------- SHOTS B–D: phone → generic grid → no-fees ad → look-alikes ----------
const GRID_X = (i) => 540 - TILE_W * 1.5 - 24 + (i % 3) * (TILE_W + 24);
const GRID_Y = (i) => 560 + Math.floor(i / 3) * (TILE_H + 24);
const StoryA = ({t}) => {
  const phoneIn = spr(t, T.so + 0.05, SOFT);
  // grid phase
  const toGrid = spr(t, T.generic - 0.08, SOFT);
  const fromGrid = spr(t, T.now + 0.05, SOFT);
  const gridOn = t >= T.generic - 0.08 && t < T.angle + 0.6;
  const corp = t >= T.corporate;
  const corpP = prog(t, T.corporate, 0.4);
  const phoneVisible = t < T.generic + 0.25 || t >= T.now + 0.05;
  const screen = t < T.now ? POST_CURRENT : POST_FEES;
  // phone transform: shrink into the centre tile and back
  const gridScale = TILE_W / PHONE_W;
  const tileCx = GRID_X(4) + TILE_W / 2, tileCy = GRID_Y(4) + TILE_H / 2;
  const k = t < T.now ? toGrid : 1 - fromGrid;
  const sc = lerp(1, gridScale, k);
  const cx = lerp(540, tileCx, k), cy = lerp(PY + PHONE_W * 1.025, tileCy, k);
  const ry = (1 - spr(t, T.now + 0.05, {damping: 14, stiffness: 110, mass: 0.9})) * (t >= T.now ? 30 : 0) + (1 - phoneIn) * -40;
  const out = prog(t, PUNCH_FROM - 0.05, 0.1);
  const look = prog(t, T.common - 0.05, 0.5, Easing.out(Easing.cubic));
  const lookOut = prog(t, PUNCH_FROM - 0.25, 0.2);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out}}>
      {/* look-alike promises fanning out behind the phone */}
      {look > 0 && [-2, -1, 1, 2].map((d, i) => {
        const names = ['finly', 'spendr', 'payzo', 'cardo'];
        const s = spr(t, T.common - 0.05 + i * 0.06, BOUNCY);
        return (
          <div key={d} style={{position: 'absolute', left: 540 - 170 + d * 205 * s, top: 760 + Math.abs(d) * 50, width: 340, opacity: s * (1 - lookOut), transform: `rotate(${d * 6 * s}deg) scale(${0.85 + 0.1 * s})`, zIndex: 0}}>
            <div style={{borderRadius: 22, overflow: 'hidden', border: `3px solid ${C.edge}`, boxShadow: '0 20px 40px rgba(11,15,24,.16)', filter: 'grayscale(.85)'}}>
              <IGPost w={340} account={names[i]} mediaBg="#C9D0DB" headline="No fees abroad." cta="Learn more" ctaColor="#5A6475"/>
            </div>
          </div>
        );
      })}
      {/* the generic grid */}
      {gridOn && GENERIC.map(([name, color], i) => {
        if (i === 4) return null;
        const inS = spr(t, T.generic - 0.05 + [0, 1, 2, 3, 0, 4, 5, 6, 7][i] * 0.04, BOUNCY);
        const fall = prog(t, T.now + (i % 3) * 0.05, 0.45, Easing.in(Easing.cubic));
        return (
          <div key={i} style={{position: 'absolute', left: GRID_X(i), top: GRID_Y(i), transform: `translateY(${(1 - inS) * 160 + fall * 900}px) rotate(${fall * (i % 2 ? 14 : -14)}deg) scale(${0.6 + 0.4 * inS})`,
            opacity: clamp(inS * 2) * (1 - fall), filter: corp ? `grayscale(${corpP * 0.9})` : undefined}}>
            <Tile name={name} color={color} corp={corp}/>
          </div>
        );
      })}
      {gridOn && t < T.now + 0.05 && <div style={{position: 'absolute', left: GRID_X(4), top: GRID_Y(4), opacity: prog(t, T.generic + 0.15, 0.15), filter: corp ? `grayscale(${corpP * 0.9})` : undefined}}>
        <Tile name="monzo" color={CORAL} corp={corp} mz/></div>}
      {/* hero phone */}
      {phoneVisible && (
        <div style={{position: 'absolute', inset: 0, perspective: 1600, perspectiveOrigin: `540px 1000px`}}>
          <FloorShadow x={cx} y={cy + PHONE_W * 1.025 * sc + 50} w={560 * sc} a={0.25 * (1 - k)}/>
          <div style={{position: 'absolute', left: cx - PHONE_W / 2, top: cy - PHONE_W * 1.025, width: PHONE_W, height: PHONE_W * 2.05,
            transform: `translateY(${(1 - phoneIn) * 120 + Math.sin(t * 1.3) * 7 * (1 - k)}px) scale(${sc * lerp(0.92, 1, phoneIn)}) rotateY(${ry}deg)`, opacity: clamp(phoneIn * 2) * (t < T.now ? 1 - prog(t, T.generic + 0.1, 0.15) : prog(t, T.now + 0.05, 0.1))}}>
            <PhoneFrame x={0} y={0} w={PHONE_W}>{React.createElement(screen, {t})}</PhoneFrame>
          </div>
        </div>
      )}
      {/* annotations */}
      {t >= T.sharp && t < T.generic && <div style={{position: 'absolute', left: 790, top: 600, transform: `scale(${spr(t, T.sharp, BOUNCY)}) rotate(${(1 - spr(t, T.sharp, BOUNCY)) * -40}deg)`, zIndex: 9}}><Check size={130}/></div>}
      <Tag t={t} at={T.sharp + 0.05} x={70} y={1310} rot={-5} until={T.generic}><Check size={44}/>Sharp</Tag>
      <Stamp t={t} at={T.generic + 0.15} x={540} y={980} text="GENERIC" color={INK} rot={-8} size={92} until={T.creative + 0.05}/>
      <Tag t={t} at={T.creative} x={250} y={1650} rot={2} bg={INK} color="white" border={false} until={T.now} size={34}>Spot the Monzo ad…</Tag>
      <Stamp t={t} at={T.corporate} x={540} y={1000} text="CORPORATE" color={C.red} rot={6} size={92} until={T.now}/>
      {/* "spending abroad with no fees": fee receipt rolls to zero */}
      {t >= T.spending - 0.1 && t < PUNCH_FROM && (() => {
        const s = spr(t, T.spending - 0.1, BOUNCY);
        const zero = prog(t, T.fees - 0.1, 0.35, Easing.out(Easing.cubic));
        const v = lerp(2.99, 0, zero);
        return (
          <div style={{position: 'absolute', left: 600, top: 1210, width: 420, transform: `rotate(${4 - 4 * s}deg) translateX(${(1 - s) * 300}px)`, opacity: clamp(s * 2) * (1 - look), zIndex: 12}}>
            <div style={{background: 'white', borderRadius: 26, border: `4px solid ${INK}`, padding: '22px 26px', boxShadow: '0 26px 50px rgba(11,15,24,.2)'}}>
              <div style={{font: `600 22px ${MONO}`, color: '#7A8292', letterSpacing: 2}}>CARD FEE ABROAD</div>
              <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 6}}>
                <div style={{font: `900 92px ${SANS}`, color: zero > 0.5 ? MINT : INK, letterSpacing: -3}}>£{v.toFixed(2)}</div>
                {zero > 0.6 && <div style={{transform: `scale(${spr(t, T.fees + 0.15, BOUNCY)})`}}><Check size={64}/></div>}
              </div>
            </div>
          </div>
        );
      })()}
      <Tag t={t} at={T.promise - 0.1} x={225} y={1600} rot={-2} bg={CORAL} color="white" border={false} until={PUNCH_FROM}>Every fintech says it</Tag>
    </div>
  );
};

// ---------- SHOT E: navy punch beat ----------
const S_PUNCH = () => {
  const t = useT();
  const [sx, sy] = shake(t, [T.punchier], 16);
  const strike = prog(t, T.make ?? (T.but + 0.55), 0.3, Easing.out(Easing.cubic));
  const slam = spr(t, T.punchier - 0.04, {damping: 8, stiffness: 260, mass: 0.6});
  const oldOut = prog(t, T.punchier - 0.1, 0.15);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      {/* old line gets struck out */}
      <div style={{position: 'absolute', left: 90, right: 90, top: 760, textAlign: 'center', opacity: 1 - oldOut, filter: `blur(${oldOut * 8}px)`, ...{}}}>
        <div style={{position: 'relative', display: 'inline-block', font: `800 86px/1.1 ${SANS}`, color: 'rgba(255,255,255,.55)', letterSpacing: -2, ...enter(t, PUNCH_FROM + 0.05, 0.3, 30)}}>
          Spend abroad<br/>with no fees.
          <div style={{position: 'absolute', left: -10, top: '52%', height: 10, borderRadius: 5, background: CORAL, width: `${strike * 104}%`}}/>
        </div>
      </div>
      {/* speed lines */}
      {t >= T.punchier - 0.04 && <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, opacity: 1 - prog(t, T.punchier + 0.25, 0.5)}}>
        {Array.from({length: 28}, (_, i) => {
          const a = (i / 28) * Math.PI * 2, r0 = 330 + (i % 3) * 40, r1 = r0 + 260 * prog(t, T.punchier - 0.04, 0.3, Easing.out(Easing.cubic)) + 300;
          return <line key={i} x1={540 + Math.cos(a) * r0} y1={980 + Math.sin(a) * r0} x2={540 + Math.cos(a) * r1} y2={980 + Math.sin(a) * r1} stroke={i % 2 ? CORAL : 'white'} strokeWidth={i % 2 ? 10 : 6} strokeLinecap="round" opacity={0.9}/>;
        })}
      </svg>}
      {t >= T.punchier - 0.04 && <div style={{position: 'absolute', left: 0, right: 0, top: 880, textAlign: 'center'}}>
        <span style={{display: 'inline-block', padding: '10px 44px 18px', background: CORAL, color: 'white', font: `900 170px/1 ${SANS}`, letterSpacing: -6, borderRadius: 18,
          transform: `rotate(${-4 + (1 - slam) * 10}deg) scale(${lerp(2.6, 1, slam)})`, boxShadow: '0 40px 80px rgba(0,0,0,.45)'}}>Punchier.</span></div>}
    </AbsoluteFill>
  );
};

// ---------- SHOT F: big ad editor, the new line typed in ----------
const LINE = 'Your bank shouldn’t charge you to go on holiday.';
const ED = {x: 70, y: 520, w: 940, h: 1000};
const Editor = ({t}) => {
  const inS = spr(t, PUNCH_TO + 0.05, SOFT);
  const out = prog(t, T.then - 0.05, 0.4, Easing.in(Easing.cubic));
  if (out >= 1) return null;
  const head = typed(t, T.your - 0.1, T.holiday + 0.3, LINE);
  const hlP = prog(t, T.holiday + 0.25, 0.3);
  const holiIdx = LINE.indexOf('holiday');
  return (
    <div style={{position: 'absolute', left: ED.x, top: ED.y, width: ED.w, height: ED.h, transform: `translateY(${(1 - inS) * 200 - out * 120}px) scale(${lerp(0.9, 1, inS) * (1 - out * 0.3)}) rotateX(${(1 - inS) * 20}deg)`,
      opacity: clamp(inS * 2) * (1 - out), transformOrigin: '50% 30%'}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 40, background: 'white', border: `5px solid ${INK}`, boxShadow: '0 40px 90px rgba(11,15,24,.18)', overflow: 'hidden'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '28px 34px', borderBottom: `2px solid ${C.line}`}}>
          <AppIcon size={56}/><div style={{font: `800 34px ${SANS}`, color: INK}}>New ad</div>
          <div style={{marginLeft: 'auto', padding: '8px 16px', borderRadius: 10, background: C.soft, border: `2px solid ${C.edge}`, font: `700 20px ${MONO}`, color: '#555', letterSpacing: 2}}>CONCEPT</div>
        </div>
        <div style={{padding: '30px 34px 0'}}>
          <div style={{font: `700 24px ${MONO}`, color: '#8A8F99', letterSpacing: 2}}>HEADLINE</div>
          <div style={{marginTop: 14, minHeight: 330, padding: '22px 26px', borderRadius: 22, border: `3px solid ${t >= T.your - 0.2 ? CORAL : C.edge}`, background: '#FFFBFA',
            font: `900 82px/1.08 ${SANS}`, color: INK, letterSpacing: -3}}>
            {head.length <= holiIdx ? head : <>{head.slice(0, holiIdx)}<span style={{position: 'relative', whiteSpace: 'nowrap'}}>
              <span style={{position: 'absolute', left: -8, right: -8, top: 6, bottom: -2, borderRadius: 10, background: CORAL, transform: `scaleX(${hlP})`, transformOrigin: 'left'}}/>
              <span style={{position: 'relative', color: hlP > 0.5 ? 'white' : INK}}>{head.slice(holiIdx)}</span></span></>}
            <span style={{opacity: t < T.holiday + 0.5 && Math.floor(t * 3) % 2 === 0 ? 1 : 0, color: CORAL}}>|</span>
          </div>
          <div style={{display: 'flex', gap: 18, marginTop: 30}}>
            {['coffee', 'checkout', 'taxi', 'beach'].map((k, i) => (
              <div key={k} style={{width: 200, height: 200, borderRadius: 20, overflow: 'hidden', border: `3px solid ${C.edge}`, ...enter(t, T.holiday + 0.05 + i * 0.07, 0.3, 30)}}>
                <Img src={staticFile(HERO[k])} style={{width: '100%', height: '100%', objectFit: 'cover'}}/></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------- SHOT G: coverflow of the real moments ----------
const MomentCard = (i) => (active) => {
  const [key, lab] = MOMENTS[i % 4];
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <Img src={staticFile(HERO[key])} style={{width: '100%', height: '100%', objectFit: 'cover'}}/>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,.15), rgba(0,0,0,0) 30%, rgba(0,0,0,.65))'}}/>
      <div style={{position: 'absolute', left: 28, bottom: 34, font: `900 60px/1 ${SANS}`, color: 'white', letterSpacing: -2}}>{lab}</div>
      <div style={{position: 'absolute', left: 28, bottom: 104, padding: '6px 14px', borderRadius: 999, background: 'rgba(0,0,0,.45)', font: `800 18px ${MONO}`, color: 'white', letterSpacing: 2}}>MOMENT {i % 4 + 1}/4</div>
    </div>
  );
};
const COVER = Array.from({length: 8}, (_, i) => ({render: MomentCard(i)}));
const Moments = ({t}) => {
  const at0 = T.then - 0.05;
  if (t < at0 || t >= T.and + 0.5) return null;
  const inS = spr(t, at0, {damping: 14, stiffness: 90, mass: 1});
  const idx = MOMENTS.reduce((acc, m, i) => acc + (i > 0 ? spr(t, m[3] - 0.15, {damping: 14, stiffness: 150, mass: 0.8}) : 0), 0);
  const active = Math.round(idx);
  const out = prog(t, T.and, 0.45, Easing.in(Easing.cubic));
  const angle = 45 * idx - (1 - inS) * 120;
  const [, lab, amt] = MOMENTS[active];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `scale(${1 - out * 0.15})`, transformOrigin: '540px 1000px'}}>
      <Coverflow t={t} cards={COVER} angle={angle} cx={540} cy={1040} R={720} cw={520} ch={860} activeIndex={active}/>
      {MOMENTS.map(([k, l, a, at], i) => i === active && t >= at && (
        <div key={i} style={{position: 'absolute', left: 540 - 250, top: 640, width: 500, zIndex: 8}}>
          <Push t={t} at={at + 0.1} body={`${l} · ${euro(a)}`} sub="No extra charge" w={470} x={15} y={0}/>
        </div>
      ))}
      <Pill t={t} at={T.real} y={480} size={60}>{euro(amt)} <span style={{color: MINT}}>· €0 fee</span></Pill>
    </div>
  );
};

// ---------- SHOT H: old bank vs Monzo receipts ----------
const Receipt = ({t, at, bad, x}) => {
  const s = spr(t, at, SOFT);
  const W = 480;
  const rows = MOMENTS.map(([, l, a], i) => ({l, a, fee: a * FEE_RATE, at: at + 0.3 + i * 0.16}));
  const total = rows.reduce((acc, r) => acc + (t >= r.at ? r.fee : 0), 0);
  const win = !bad && t >= T.exp2;
  const winS = spr(t, T.exp2, BOUNCY);
  const lose = bad ? prog(t, T.exp2, 0.4) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: 560, width: W, transform: `translateY(${(1 - s) * 300}px) scale(${(win ? lerp(1, 1.05, winS) : 1) * (1 - lose * 0.06)}) rotate(${bad ? -2 : 2}deg)`,
      opacity: clamp(s * 2) * (1 - lose * 0.35), filter: lose > 0 ? `grayscale(${lose})` : undefined, zIndex: win ? 3 : 1}}>
      <div style={{borderRadius: 34, background: 'white', border: `5px solid ${bad ? '#5A6475' : INK}`, boxShadow: '0 30px 70px rgba(11,15,24,.18)', overflow: 'hidden'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '24px 26px', background: bad ? '#EEF0F4' : CORAL}}>
          {bad ? <div style={{width: 54, height: 54, borderRadius: 14, background: 'linear-gradient(135deg,#8A94A6,#4A5568)', display: 'grid', placeItems: 'center', font: `900 28px ${SANS}`, color: 'white'}}>£</div>
            : <div style={{width: 54, height: 54, borderRadius: 14, background: 'white', display: 'grid', placeItems: 'center'}}><Mark size={34} color={CORAL}/></div>}
          <div style={{font: `900 40px ${SANS}`, color: bad ? '#3B4252' : 'white', letterSpacing: -1}}>{bad ? 'Old bank' : 'Monzo'}</div>
        </div>
        <div style={{padding: '8px 26px 0'}}>
          {rows.map((r, i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, padding: '28px 0', borderBottom: `2px dashed ${C.line}`, ...enter(t, r.at, 0.25, 20)}}>
              {bad ? <Cross size={42}/> : <Check size={42}/>}
              <div style={{flex: 1}}>
                <div style={{font: `800 31px ${SANS}`, color: INK}}>{r.l}</div>
                <div style={{font: `600 22px ${MONO}`, color: bad ? C.red : MINT, marginTop: 4}}>{bad ? `+ ${euro(r.fee)} fee` : 'no extra charge'}</div>
              </div>
              <div style={{font: `800 27px ${SANS}`, color: '#555'}}>{euro(r.a)}</div>
            </div>
          ))}
        </div>
        <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', padding: '22px 26px 26px'}}>
          <div style={{font: `700 22px ${MONO}`, color: '#7A8292', letterSpacing: 2}}>FEES</div>
          <div style={{font: `900 84px ${SANS}`, color: bad ? C.red : MINT, letterSpacing: -2}}>{euro(bad ? total : 0)}</div>
        </div>
      </div>
    </div>
  );
};
const Compare = ({t}) => {
  if (t < T.and - 0.1) return null;
  const vs = spr(t, T.monzo2 - 0.1, BOUNCY);
  return (
    <div style={{position: 'absolute', inset: 0}}>
      <Receipt t={t} at={T.and + 0.05} bad x={30}/>
      <Receipt t={t} at={T.monzo2 - 0.25} x={570}/>
      {t >= T.monzo2 - 0.1 && <div style={{position: 'absolute', left: 540 - 70, top: 540, width: 140, height: 140, borderRadius: 70, background: INK, border: '6px solid white', display: 'grid', placeItems: 'center',
        font: `900 56px ${SANS}`, color: 'white', transform: `scale(${vs}) rotate(${(1 - vs) * -90}deg)`, boxShadow: '0 20px 40px rgba(11,15,24,.35)', zIndex: 6}}>VS</div>}
      <Tag t={t} at={T.exp2 + 0.05} x={560} y={1420} rot={-3} bg={CORAL} color="white" border={false} size={38}>Same trip. €0 extra.</Tag>
    </div>
  );
};

// ---------- step pill along the bottom (readable, one line) ----------
const STEPS = [
  ['Audit their ads', T.current - 0.2, PUNCH_FROM],
  ['Sharpen the line', PUNCH_TO + 0.2, T.then - 0.1],
  ['Show real moments', T.then - 0.05, DOG_FROM],
  ['Make it essential', DOG_TO + 0.2, CTA_AT - 0.1],
];
const StepPill = ({t}) => {
  const i = STEPS.findIndex(([, a, b]) => t >= a && t < b);
  if (i < 0) return null;
  const [lab, a, b] = STEPS[i];
  const s = spr(t, a, BOUNCY), o = 1 - prog(t, b - 0.2, 0.2);
  const n = i < 3 ? i + 1 : 4;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1745, display: 'flex', justifyContent: 'center', opacity: o, zIndex: 30}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '14px 28px 14px 16px', borderRadius: 999, background: 'white', border: `4px solid ${INK}`, boxShadow: '0 14px 30px rgba(11,15,24,.15)',
        transform: `translateY(${(1 - s) * 60}px) scale(${0.8 + 0.2 * s})`}}>
        <div style={{width: 52, height: 52, borderRadius: 26, background: CORAL, display: 'grid', placeItems: 'center', font: `900 26px ${SANS}`, color: 'white'}}>{n}</div>
        <div style={{font: `800 32px ${SANS}`, color: INK, letterSpacing: -0.5}}>{lab}</div>
        <div style={{display: 'flex', gap: 6, marginLeft: 6}}>{[0, 1, 2, 3].map((k) => <div key={k} style={{width: k === n - 1 ? 26 : 10, height: 10, borderRadius: 5, background: k < n ? CORAL : '#D5D8DE'}}/>)}</div>
      </div>
    </div>
  );
};

// ---------- scenes ----------
const S_OPEN = () => {
  const t = useT();
  const [sx, sy] = shake(t, [T.mz0, T.generic + 0.15, T.corporate], 10);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <Opener t={t}/>
      {t >= T.so && <StoryA t={t}/>}
      <StepPill t={t}/>
    </AbsoluteFill>
  );
};
const CUR_ED = [[1000, 1850, PUNCH_TO + 0.3], [820, 900, T.your - 0.25], [700, 1500, T.holiday + 0.6]];
const S_MAIN2 = () => {
  const t = useT();
  const [sx, sy] = shake(t, [T.holiday + 0.25, T.exp2], 8);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <Editor t={t}/>
      <Moments t={t}/>
      <Compare t={t}/>
      <StepPill t={t}/>
      {t < T.then && <HeadCursor t={t} from={PUNCH_TO + 0.3} path={CUR_ED} clicks={[T.your - 0.25]} size={130}/>}
    </AbsoluteFill>
  );
};

// coral chapter: comparison ads → underdog fight card → coins → tagline poster
const S_DOG = () => {
  const t = useT();
  const [sx, sy] = shake(t, [T.underdog, T.exploit + 0.2, T.tax, T.monzo3], 10);
  const titleOut = prog(t, T.position - 0.15, 0.3);
  const fightIn = T.position - 0.05;
  const toPoster = prog(t, T.tagline - 0.2, 0.45, Easing.inOut(Easing.cubic));
  const grow = spr(t, T.bigger - 0.1, SOFT);
  const bankX = 40, bankY = 470, bankW = 600;
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      {/* comparison ads title */}
      {titleOut < 1 && <div style={{position: 'absolute', left: 0, right: 0, top: 700, textAlign: 'center', opacity: 1 - titleOut, filter: `blur(${titleOut * 10}px)`}}>
        <div style={{font: `900 170px/1 ${SANS}`, color: 'white', letterSpacing: -7, transform: `scale(${lerp(1.4, 1, spr(t, T.comparisons - 0.05, BOUNCY))})`, opacity: prog(t, T.comparisons - 0.05, 0.12)}}>Comparison</div>
        <div style={{display: 'inline-block', marginTop: 18, padding: '6px 34px 14px', background: INK, font: `900 170px/1 ${SANS}`, color: 'white', letterSpacing: -7, borderRadius: 14,
          transform: `rotate(-3deg) scale(${spr(t, T.comparisons + 0.35, BOUNCY)})`}}>ads.</div>
      </div>}
      {/* fight card */}
      {t >= fightIn && toPoster < 1 && <div style={{position: 'absolute', inset: 0, opacity: 1 - toPoster, filter: toPoster > 0 ? `blur(${toPoster * 12}px)` : undefined, transform: `scale(${1 + toPoster * 0.2})`}}>
        <div style={{position: 'absolute', left: bankX, top: bankY, width: bankW, height: bankW * 1.05, transform: `scale(${lerp(1, 1.14, grow)})`, transformOrigin: 'bottom center'}}>
          <BankIllustration t={t} at={fightIn} x={0} y={0} w={bankW} tone="#F4F5F8" shade="#B7BFCC" label=""/>
        </div>
        <div style={{position: 'absolute', left: bankX, top: bankY + bankW * 1.05 + 30, width: bankW, textAlign: 'center', ...enter(t, fightIn + 0.2, 0.3, 20)}}>
          <span style={{padding: '10px 26px', borderRadius: 999, background: 'white', border: `5px solid ${INK}`, font: `900 40px ${SANS}`, color: INK, letterSpacing: 2}}>BIG BANKS</span></div>
        <Card3D t={t} at={T.monzoU - 0.05} x={640} y={1060} w={360} color={CORAL} mark={<Mark size={46} color="white"/>}/>
        {t >= T.underdog && <div style={{position: 'absolute', left: 640, top: 1330, transform: `scale(${spr(t, T.underdog, BOUNCY)}) rotate(-3deg)`, transformOrigin: 'left center'}}>
          <span style={{display: 'inline-block', padding: '10px 26px', borderRadius: 999, background: INK, font: `900 40px ${SANS}`, color: 'white'}}>THE UNDERDOG</span></div>}
        {t >= T.monzoU && <div style={{position: 'absolute', left: 690, top: 830, width: 160, height: 160, borderRadius: 80, background: 'white', border: `7px solid ${INK}`, display: 'grid', placeItems: 'center',
          font: `900 64px ${SANS}`, color: INK, transform: `scale(${spr(t, T.monzoU, BOUNCY)}) rotate(${(1 - spr(t, T.monzoU, BOUNCY)) * -120}deg)`, boxShadow: '0 20px 40px rgba(0,0,0,.25)'}}>VS</div>}
        {/* the trip gets drained into the bank */}
        <div style={{position: 'absolute', left: 700, top: 1470, width: 300, height: 220, borderRadius: 34, background: `linear-gradient(160deg,#2C3E61,${NAVY})`, boxShadow: '0 30px 60px rgba(0,0,0,.35)', ...enter(t, T.taking, 0.3, 40)}}>
          <div style={{position: 'absolute', left: 95, top: -46, width: 110, height: 64, borderRadius: '30px 30px 0 0', border: `16px solid ${NAVY}`, borderBottom: 'none'}}/>
          <div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', font: `900 36px ${SANS}`, color: 'white', letterSpacing: 1}}>YOUR TRIP</div>
        </div>
        <CoinStream t={t} at={T.exploit - 0.25} from={[850, 1520]} to={[340, 900]} n={18} dur={1.5} sign="€"/>
        <Stamp t={t} at={T.exploit + 0.2} x={360} y={1250} text="TAXES YOUR TRAVEL" color={INK} size={50} rot={-5}/>
      </div>}
      {/* tagline poster */}
      {toPoster > 0 && <div style={{position: 'absolute', inset: 0}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', opacity: toPoster}}>
          <div style={{display: 'inline-block', padding: '8px 20px', borderRadius: 999, background: 'rgba(11,15,24,.25)', font: `800 24px ${MONO}`, color: 'white', letterSpacing: 3}}>CONCEPT AD · TAGLINE</div>
        </div>
        <div style={{position: 'absolute', left: 70, right: 70, top: 680, font: `900 158px/0.98 ${SANS}`, color: 'white', letterSpacing: -7}}>
          <div style={{opacity: t >= T.big ? 1 : 0, transform: `translateY(${(1 - spr(t, T.big, BOUNCY)) * 60}px)`}}>Big banks</div>
          <div style={{display: 'flex', gap: 30, alignItems: 'baseline', flexWrap: 'wrap'}}>
            <span style={{display: 'inline-block', padding: '0 22px 14px', background: INK, borderRadius: 16, opacity: t >= T.tax ? 1 : 0, transform: `rotate(-4deg) scale(${lerp(1.8, 1, spr(t, T.tax, BOUNCY))})`}}>tax</span>
            <span style={{opacity: t >= T.travel - 0.2 ? 1 : 0, transform: `translateY(${(1 - spr(t, T.travel - 0.2, BOUNCY)) * 60}px)`}}>your</span>
          </div>
          <div style={{opacity: t >= T.travel ? 1 : 0, transform: `translateY(${(1 - spr(t, T.travel, BOUNCY)) * 60}px)`, fontStyle: 'italic', fontFamily: SERIF, fontWeight: 400, fontSize: 190, letterSpacing: -4}}>travel.</div>
          <div style={{marginTop: 30, color: INK, opacity: t >= T.monzo3 ? 1 : 0, transform: `scale(${lerp(1.5, 1, spr(t, T.monzo3, BOUNCY))})`, transformOrigin: 'left center', fontSize: 112}}>Monzo doesn’t.</div>
        </div>
        <Card3D t={t} at={T.doesnt} x={560} y={1500} w={420} color={NAVY} mark={<Mark size={52} color={CORAL}/>} tilt={[10, -22]}/>
      </div>}
    </AbsoluteFill>
  );
};

// ---------- final shot: travel wallet ----------
const WalletScreen = ({t}) => {
  const items = [
    {lab: 'Boarding pass', sub: 'LHR → BCN · Gate B32 · Seat 14A', col: '#2E6CDF'},
    {lab: 'Hotel · 3 nights', sub: 'Check-in Fri 15:00', col: '#1F3B70'},
    {lab: 'Travel insurance', sub: 'Covered · Europe', col: '#F5B544'},
  ];
  return (
    <div style={{position: 'absolute', inset: 0, background: '#F4F5F8'}}>
      <div style={{position: 'absolute', left: 26, top: 96, font: `900 44px ${SANS}`, color: INK, letterSpacing: -1}}>Trip to Barcelona</div>
      <div style={{position: 'absolute', left: 26, top: 152, font: `600 22px ${MONO}`, color: '#7A8292', letterSpacing: 2}}>WALLET · 4 ITEMS</div>
      {items.map((it, i) => (
        <div key={i} style={{position: 'absolute', left: 22, right: 22, top: 220 + i * 120, height: 190, borderRadius: 26, background: it.col, boxShadow: '0 -6px 20px rgba(0,0,0,.18)', padding: '22px 24px', boxSizing: 'border-box',
          transform: `translateY(${(1 - spr(t, T.turns + i * 0.12, SOFT)) * 500}px)`}}>
          <div style={{font: `800 28px ${SANS}`, color: 'white'}}>{it.lab}</div>
          <div style={{font: `600 18px ${MONO}`, color: 'rgba(255,255,255,.85)', marginTop: 6}}>{it.sub}</div>
        </div>
      ))}
      {t >= T.essential - 0.1 && <div style={{position: 'absolute', left: 22, right: 22, top: 220 + 3 * 120, height: 290, borderRadius: 26, background: CORAL, boxShadow: '0 -10px 30px rgba(0,0,0,.3)', overflow: 'hidden',
        transform: `translateY(${(1 - spr(t, T.essential - 0.1, BOUNCY)) * 600}px)`}}>
        <div style={{position: 'absolute', left: 26, top: 24}}><Mark size={62} color="white"/></div>
        <div style={{position: 'absolute', right: 26, top: 30, font: `900 26px ${SANS}`, color: 'white'}}>Monzo · €0 extra abroad</div>
        <div style={{position: 'absolute', left: 26, bottom: 26, font: `800 28px ${SANS}`, color: 'white', letterSpacing: 3}}>•••• 4291</div>
        <Shine t={t} at={T.essential}/>
      </div>}
    </div>
  );
};
const S_END = () => {
  const t = useT();
  const phoneIn = spr(t, DOG_TO + 0.05, SOFT);
  const ctaOut = prog(t, CTA_AT, 0.35, Easing.in(Easing.cubic));
  const [sx, sy] = shake(t, [T.essential], 8);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      {ctaOut < 1 && <div style={{position: 'absolute', inset: 0, opacity: 1 - ctaOut, transform: `translateY(${ctaOut * 80}px)`}}>
        <FloorShadow x={540} y={PY + PHONE_W * 2.05 + 50} w={560} a={0.25}/>
        <div style={{position: 'absolute', left: PX, top: PY, width: PHONE_W, height: PHONE_W * 2.05, transform: `translateY(${(1 - phoneIn) * 600 + Math.sin(t * 1.3) * 7}px) rotateZ(${(1 - phoneIn) * 8}deg)`}}>
          <PhoneFrame x={0} y={0} w={PHONE_W}><WalletScreen t={t}/></PhoneFrame>
        </div>
        <Tag t={t} at={T.another - 0.05} x={40} y={415} rot={-5} bg="white" color="#8A93A3" until={CTA_AT}>
          <span style={{position: 'relative'}}>Another fintech bank<span style={{position: 'absolute', left: -6, top: '50%', height: 7, borderRadius: 4, background: C.red, width: `${prog(t, T.fintech + 0.25, 0.3) * 104}%`}}/></span></Tag>
        <Tag t={t} at={T.essential + 0.05} x={560} y={1420} rot={4} bg={CORAL} color="white" border={false} until={CTA_AT}><Check size={44} color="white" stroke={CORAL}/>Travel essential</Tag>
      </div>}
      <StepPill t={t}/>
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
      <FollowOutro t={t} T={T_FOL}/>
      <Actor t={t} appear={T_FOL.at + 0.04} size={210} badge={1} ring={CORAL} boil={0.4} trail={false} boops={[T_FOL.click + 0.04, T_FOL.handle]} path={[{t: 0, x: 540, y: 700}]}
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
  // opener
  c('whoosh', T.spin, 0.8), ...ticks(T.spin + 0.05, T.mz0 - 0.04, 20, 'out', 'tick_a', 0.45), c('success', T.mz0), c('pop_4', T.mz0 + 0.05),
  // story A
  c('whoosh_soft', T.so + 0.05, 0.7), c('pop_3', T.sharp), c('pop_2', T.sharp + 0.05, 0.6), c('whoosh', T.generic - 0.1, 0.6), ...ticks(T.generic - 0.05, T.generic + 0.35, 8, 'linear', 'tick_b', 0.35),
  c('strike', T.generic + 0.15), c('pop_1', T.creative), c('strike', T.corporate), c('whoosh', T.now, 0.6), c('pop_2', T.spending - 0.1),
  ...ticks(T.fees - 0.1, T.fees + 0.25, 7, 'out', 'tick_a', 0.4), c('success', T.fees + 0.15, 0.7), c('whoosh_soft', T.common - 0.05, 0.6), c('pop_3', T.promise - 0.1),
  // punch
  c('strike', T.but + 0.55, 0.6), c('pop_4', T.punchier - 0.04), c('whoosh', T.punchier - 0.06, 0.5),
  // editor
  c('click', T.your - 0.25), ...typing(T.your - 0.1, LINE, LINE.length / (T.holiday + 0.4 - T.your), 0.45), c('marker', T.holiday + 0.25, 0.6), c('pop_1', T.holiday + 0.05, 0.5),
  // moments
  c('whoosh', T.then - 0.05, 0.7), c('pop_2', T.real, 0.7), ...MOMENTS.flatMap(([, , , at], i) => [...(i ? [c('whoosh_soft', at - 0.15, 0.5)] : []), c('notify', at + 0.1, 0.55)]),
  // compare
  c('whoosh', T.and + 0.05, 0.6), ...MOMENTS.map((_, i) => c('alert', T.and + 0.35 + i * 0.16, 0.3)), c('pop_4', T.monzo2 - 0.1, 0.7),
  ...MOMENTS.map((_, i) => c('pop_1', T.monzo2 + 0.05 + i * 0.16, 0.35)), c('success', T.exp2, 0.7),
  // underdog
  c('pop_4', T.comparisons - 0.05), c('pop_3', T.comparisons + 0.35), c('whoosh', T.position - 0.1, 0.6), c('pop_2', T.monzoU - 0.05), c('strike', T.monzoU, 0.6), c('pop_3', T.underdog),
  ...ticks(T.exploit - 0.25, T.exploit + 1.2, 16, 'linear', 'tick_b', 0.4), c('strike', T.exploit + 0.2), c('whoosh', T.tagline - 0.2, 0.6),
  c('pop_2', T.big), c('strike', T.tax), c('pop_2', T.travel, 0.6), c('pop_4', T.monzo3), c('success', T.doesnt, 0.6),
  // end
  c('whoosh_soft', T.turns, 0.6), c('pop_1', T.another), c('strike', T.fintech + 0.25), c('whoosh', T.essential - 0.12, 0.6), c('success', T.essential + 0.05, 0.7),
  ...typing(CTA_AT + 0.4, 'MONZO', 5 / 0.3, 0.6), c('send', CTA_AT + 1.1), c('pop_3', CTA_AT + 1.4), c('notify', CTA_AT + 1.9, 0.7),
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
