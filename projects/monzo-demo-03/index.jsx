// monzo-demo-03 — Monzo Ep. 2: wall-carousel opener (spin pause before "Monzo"), spring physics, 3D phone moves, camera shake on hits.
// (built from monzo-demo-02)
// The persistent hero object is a PHONE (not a flat card): glossy slot → Instagram feed → Ads Manager → carousel with
// iOS-style Monzo notifications → two phones (old bank vs Monzo) → coral chapter (illustrated bank, coin drain, 3D card,
// tagline ad) → lock-screen travel wallet → comment CTA → follow outro. Camera pushes on every stretch.
// HERO image slots (B): drop the user's ChatGPT images into public/projects/monzo-demo-02/hero/ and list them in HERO below.
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Audio, Img, staticFile, Easing, spring} from 'remotion';
import {C, SANS, SERIF, useT, prog, lerp, pop, enter, clamp, Stage, Captions, Chip, Ripple, hexA} from '../../kit/kit.jsx';
import {Stepper, HeadCursor} from '../../kit/components.jsx';
import {CommentCTA} from '../../kit/ui-v3.jsx';
import {Actor} from '../../kit/character.jsx';
import {FollowOutro} from '../../kit/cta-v3.jsx';
import {SoundLayer, MUSIC, c, ticks, typing, stageCues} from '../../kit/audio.jsx';
import {PhoneFrame, IGFeed, IGPost, BankIllustration, CoinStream, Card3D, CameraPush, Shine, WallCarousel, FrontCard} from '../../kit/premium.jsx';
import {CAPS} from './caps.js';
import WORDS from './words.json';
import META from './meta.json';

const NAVY = '#14233C', CORAL = '#FF4F40', SOFT = '#FFE3E0';
const P = (f) => `projects/monzo-paid-ads-01/${f}`;
// hero image slots — licensed photos now; swap for the user's ChatGPT images (IMAGE-PROMPTS.md) when they arrive
const HERO = {
  airport: P('photos/03-helsinki-airport-departure-hall-2.jpg'),
  coffee: P('photos/01-caf-coffee-day-in-kempegowda-airport-aug.jpg'),
  checkout: P('photos/04-reception-lounge-at-amantaka-luxury-reso.jpg'),
  taxi: P('photos/02-barcelona-taxi.jpg'),
  beach: P('photos/05-chiringuito-passeig-de-la-ribera-sitges.jpg'),
};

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

const spr = (t, at, cfg = {damping: 11, stiffness: 160, mass: 0.7}) => (t < at ? 0 : spring({frame: (t - at) * 30, fps: 30, config: cfg}));
// camera shake: decaying wobble after each hit
const shake = (t, hits, amp = 9) => hits.reduce((acc, h) => {
  const d = t - h; if (d < 0 || d > 0.5) return acc;
  const e = Math.exp(-d * 11); return [acc[0] + Math.sin(d * 90) * amp * e, acc[1] + Math.cos(d * 75) * amp * 0.6 * e];
}, [0, 0]);
const Mark = ({size = 60, color = NAVY}) => (
  <div style={{width: size, height: size, background: color, WebkitMaskImage: `url(${staticFile('logos/monzo.svg')})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center', flex: 'none'}}/>
);
const AppIcon = ({size = 46, r = 0.24}) => <div style={{width: size, height: size, borderRadius: size * r, background: CORAL, display: 'grid', placeItems: 'center', flex: 'none'}}><Mark size={size * 0.6} color="white"/></div>;
const Glow = ({x, y, r, a = 0.16, color = CORAL}) => (
  <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: `radial-gradient(circle, ${hexA(color, a)} 0%, ${hexA(color, 0)} 68%)`}}/>
);
const Stamp = ({t, at, x, y, text, color = C.red, rot = -6, size = 50, until = 1e9}) => {
  if (t < at || t >= until) return null;
  const s = spr(t, at, {damping: 9, stiffness: 260, mass: 0.6});
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot + (1 - s) * 12}deg) scale(${lerp(2.2, 1, s)})`, opacity: clamp(s * 3), padding: '6px 24px',
    border: `6px solid ${color}`, borderRadius: 14, color, background: 'white', font: `900 ${size}px ${SANS}`, letterSpacing: 2, whiteSpace: 'nowrap', boxShadow: '0 16px 34px rgba(0,0,0,.3)'}}>{text}</div>;
};
const Tag = ({t, at, x, y, children, rot = 0, bg = 'white', color = NAVY, until = 1e9}) => (t < at || t >= until) ? null : (
  <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) translateY(${(1 - spr(t, at)) * 40}px) scale(${spr(t, at)})`, padding: '14px 24px', borderRadius: 18, background: bg, color, font: `800 32px ${SANS}`, boxShadow: '0 20px 40px rgba(0,0,0,.35)', whiteSpace: 'nowrap'}}>{children}</div>
);

// iOS-style push notification
const Push = ({t, at, title = 'Monzo', body, sub, bad = false, w: W = 440, x = 14, y = 60}) => {
  if (t < at) return null;
  const p = prog(t, at, 0.32, Easing.out(Easing.back(1.4)));
  return (
    <div style={{position: 'absolute', left: x, top: y + (1 - p) * -120, width: W, opacity: clamp(p * 1.5), zIndex: 5}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderRadius: 24, background: 'rgba(245,246,250,.92)', boxShadow: '0 14px 34px rgba(0,0,0,.28)', backdropFilter: 'blur(14px)'}}>
        {bad ? <div style={{width: 46, height: 46, borderRadius: 11, background: 'linear-gradient(135deg,#7D8899,#4A5568)', display: 'grid', placeItems: 'center', flex: 'none', font: `900 24px ${SANS}`, color: 'white'}}>£</div> : <AppIcon size={46}/>}
        <div style={{flex: 1, minWidth: 0}}>
          <div style={{display: 'flex', justifyContent: 'space-between', font: `700 17px ${SANS}`, color: '#111'}}><span>{title}</span><span style={{color: '#888', fontWeight: 500}}>now</span></div>
          <div style={{font: `600 18px/1.25 ${SANS}`, color: '#222'}}>{body}</div>
          {sub && <div style={{font: `800 17px ${SANS}`, color: bad ? C.red : CORAL}}>{sub}</div>}
        </div>
      </div>
    </div>
  );
};

// ---------- phone screens ----------
const SCREEN_W = 468;
const FeedScreen = ({t}) => {
  const scroll = lerp(0, 600, prog(t, T.current, T.spending - T.current, Easing.inOut(Easing.cubic)));
  const posts = [
    {account: 'monzo', avatar: <Mark size={22} color={CORAL}/>, mediaBg: '#2D3B55', headline: 'Banking made simple', cta: 'Get the app'},
    {account: 'monzo', avatar: <Mark size={22} color={CORAL}/>, media: HERO.airport, headline: 'Spend abroad with no fees', cta: 'Get the app', liked: t >= T.fees},
    {account: 'monzo', avatar: <Mark size={22} color={CORAL}/>, mediaBg: '#3A4A66', headline: 'Your money, sorted', cta: 'Get the app'},
  ];
  return <IGFeed w={SCREEN_W} scroll={scroll} posts={posts}/>;
};
const typed = (t, t0, t1, s) => s.slice(0, Math.round(s.length * clamp((t - t0) / (t1 - t0))));
const LINE = 'Your bank shouldn’t charge you to go on holiday.';
const EditorScreen = ({t}) => {
  const head = typed(t, T.bank - 0.35, T.holiday + 0.3, LINE);
  return (
    <div style={{position: 'absolute', inset: 0, background: '#F4F6FA'}}>
      <div style={{height: 96}}/>
      <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '0 18px 14px'}}>
        <span style={{font: `800 26px ${SANS}`, color: '#111'}}>‹</span><span style={{font: `800 22px ${SANS}`, color: '#111'}}>Create ad</span>
        <span style={{marginLeft: 'auto', padding: '6px 12px', borderRadius: 8, background: '#E4E8F0', font: `700 14px ${SANS}`, color: '#555'}}>Concept</span>
      </div>
      <div style={{margin: '0 14px', borderRadius: 16, overflow: 'hidden', background: 'white', boxShadow: '0 6px 18px rgba(0,0,0,.08)'}}>
        <div style={{position: 'relative', height: 440}}>
          <Img src={staticFile(HERO.airport)} style={{width: '100%', height: '100%', objectFit: 'cover'}}/>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(20,35,60,.75), rgba(20,35,60,0) 75%)'}}/>
          <div style={{position: 'absolute', left: 18, right: 18, top: 18, font: `900 40px/1.12 ${SANS}`, color: 'white', letterSpacing: -1}}>
            <span style={{background: CORAL, padding: '0 8px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>{head || ' '}<span style={{opacity: t < T.holiday + 0.6 && Math.floor(t * 3) % 2 === 0 ? 1 : 0}}>|</span></span></div>
        </div>
        <div style={{padding: '16px 18px', font: `700 20px ${SANS}`, color: '#111'}}>Spend abroad. No Monzo fees.</div>
        <div style={{margin: '0 18px 18px', padding: '14px 0', borderRadius: 12, background: NAVY, color: 'white', textAlign: 'center', font: `800 20px ${SANS}`}}>Get Monzo</div>
      </div>
      {[['Headline', head ? '✓' : '…'], ['Image', '✓'], ['Call to action', '✓']].map(([k, v], i) => (
        <div key={i} style={{display: 'flex', justifyContent: 'space-between', margin: '14px 22px 0', font: `600 19px ${SANS}`, color: '#555'}}><span>{k}</span><span style={{color: v === '✓' ? '#22A55B' : '#999', fontWeight: 900}}>{v}</span></div>
      ))}
    </div>
  );
};
const MOMENTS = [['coffee', 'Airport coffee', '€3.80'], ['checkout', 'Hotel checkout', '€412.00'], ['taxi', 'Taxi abroad', '€24.50'], ['beach', 'Beach bar', '€11.00']];
const CarouselScreen = ({t}) => {
  const slide = MOMENTS.reduce((acc, [key], i) => acc + (i > 0 ? prog(t, T[key] - 0.2, 0.3, Easing.inOut(Easing.cubic)) : 0), 0);
  const k = Math.round(slide);
  return (
    <div style={{position: 'absolute', inset: 0, background: 'white'}}>
      <div style={{height: 96}}/>
      <div style={{position: 'relative', overflow: 'hidden', width: SCREEN_W}}>
        <div style={{display: 'flex', width: SCREEN_W * 4, transform: `translateX(${-slide * SCREEN_W}px)`}}>
          {MOMENTS.map(([key, lab], i) => (
            <div key={i} style={{width: SCREEN_W, flex: 'none'}}>
              <IGPost w={SCREEN_W} account="monzo" avatar={<Mark size={22} color={CORAL}/>} media={HERO[key]} cta="Get Monzo" ctaColor={CORAL}
                overlay={<div style={{position: 'absolute', left: 16, bottom: 16}}><span style={{background: 'white', color: NAVY, font: `800 22px ${SANS}`, padding: '6px 12px', borderRadius: 10}}>{lab}</span></div>}/>
            </div>
          ))}
        </div>
      </div>
      <div style={{display: 'flex', justifyContent: 'center', gap: 8, marginTop: 4}}>{MOMENTS.map((_, i) => <div key={i} style={{width: 8, height: 8, borderRadius: 4, background: i === k ? CORAL : '#CCC'}}/>)}</div>
      {MOMENTS.map(([key, lab, amt], i) => (i === k || i === k - 1) && <Push key={i} t={t} at={T[key] + 0.1} body={`${lab} · ${amt}`} sub="No extra charge" y={i === k ? 40 : -200}/>)}
    </div>
  );
};
const LockScreen = ({children, tint = NAVY}) => (
  <div style={{position: 'absolute', inset: 0, background: `radial-gradient(120% 80% at 30% 10%, ${hexA(CORAL, 0.55)}, ${tint} 60%)`}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', font: `300 96px ${SANS}`, color: 'white', letterSpacing: -2}}>14:32</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 220, textAlign: 'center', font: `600 22px ${SANS}`, color: 'rgba(255,255,255,.85)'}}>Friday · Barcelona</div>
    {children}
  </div>
);
const CompareScreen = ({t, bad}) => (
  <LockScreen tint={bad ? '#3B4252' : NAVY}>
    {MOMENTS.map(([, lab, amt], i) => <Push key={i} t={t} at={(bad ? T.fee : T.noExtra) + i * 0.18} title={bad ? 'Your bank' : 'Monzo'} bad={bad} w={400} x={14} y={300 + i * 130}
      body={`${lab} · ${amt}`} sub={bad ? '+ foreign transaction fee' : 'No extra charge'}/>)}
  </LockScreen>
);
const WalletScreen = ({t}) => {
  const items = [['Passport', '#1F3B70'], ['Boarding pass · BCN', '#2E6CDF'], ['Sun cream', '#F5B544']];
  return (
    <LockScreen>
      {items.map(([lab, col], i) => (
        <div key={i} style={{position: 'absolute', left: 30, right: 30, top: 300 + i * 92, height: 150, borderRadius: 22, background: col, boxShadow: '0 -6px 20px rgba(0,0,0,.25)', padding: '18px 22px', boxSizing: 'border-box',
          ...enter(t, T.another + 0.3 + i * 0.14, 0.3, 40)}}>
          <div style={{font: `800 24px ${SANS}`, color: 'white'}}>{lab}</div>
        </div>
      ))}
      {t >= T.essential - 0.05 && <div style={{position: 'absolute', left: 30, right: 30, top: 300 + 3 * 92, height: 250, borderRadius: 22, background: CORAL, boxShadow: '0 -8px 26px rgba(0,0,0,.35)', overflow: 'hidden',
        transform: `translateY(${(1 - prog(t, T.essential - 0.05, 0.35, Easing.out(Easing.back(1.3)))) * 300}px)`}}>
        <div style={{position: 'absolute', left: 24, top: 22}}><Mark size={56} color="white"/></div>
        <div style={{position: 'absolute', left: 24, bottom: 22, font: `800 26px ${SANS}`, color: 'white', letterSpacing: 2}}>•••• 4291</div>
        <div style={{position: 'absolute', right: 24, top: 26, font: `900 26px ${SANS}`, color: 'white'}}>Travel essential</div>
        <Shine t={t} at={T.essential}/>
      </div>}
    </LockScreen>
  );
};

// ---------- the phone (persistent hero) ----------
const PX = 290, PY = 400, PW = 500;
const ST = [['slot', 0], ['feed', T.current - 0.25], ['editor', T.say - 0.2], ['carousel', T.real - 0.2], ['compare', T.compare - 0.2], ['wallet', T.turns - 0.2], ['cta', CTA_AT]];
const stateAt = (t) => { let k = 0; ST.forEach(([, at], i) => { if (t >= at) k = i; }); return k; };
const SCREENS = {feed: FeedScreen, editor: EditorScreen, carousel: CarouselScreen, wallet: WalletScreen};

const Hero = ({t}) => {
  const k = stateAt(t);
  const [name, at] = ST[k];
  if (name === 'slot' || name === 'cta' && prog(t, CTA_AT, 0.3) >= 1) return null;
  const phoneIn = prog(t, ST[1][1], 0.45, Easing.out(Easing.back(1.2)));
  const swapIn = prog(t, at, 0.22);
  const ctaOut = prog(t, CTA_AT, 0.3, Easing.in(Easing.cubic));
  if (name === 'compare') {
    const split = prog(t, at, 0.45, Easing.inOut(Easing.cubic));
    return (
      <div style={{position: 'absolute', inset: 0}}>
        <PhoneFrame x={lerp(PX, 60, split)} y={PY + 40} w={lerp(PW, 460, split)} tilt={lerp(0, -3, split)}><CompareScreen t={t} bad/></PhoneFrame>
        <PhoneFrame x={lerp(PX, 560, split)} y={PY + 40} w={lerp(PW, 460, split)} tilt={lerp(0, 3, split)}><CompareScreen t={t}/></PhoneFrame>
        <Tag t={t} at={T.old} x={110} y={PY - 30} rot={-4} bg="#3B4252" color="white">Old bank</Tag>
        <Tag t={t} at={T.monzo2} x={700} y={PY - 30} rot={4} bg={CORAL} color="white">Monzo</Tag>
      </div>
    );
  }
  const S = SCREENS[name] ?? WalletScreen;
  const sw = spr(t, at, {damping: 13, stiffness: 120, mass: 0.8});     // swing settle after each screen change
  const dir = k % 2 ? 1 : -1;
  const rise = spr(t, ST[1][1], {damping: 12, stiffness: 90, mass: 0.9});
  const bob = Math.sin(t * 1.4) * 8, sway = Math.sin(t * 0.9) * 1.2;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - ctaOut, perspective: 1600, perspectiveOrigin: '540px 900px'}}>
      <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d',
        transform: `translateY(${(1 - rise) * 700 + bob - ctaOut * 60}px) rotateX(${(1 - rise) * 25}deg) rotateY(${(1 - sw) * 26 * dir}deg) translateX(${(1 - sw) * 50 * dir}px) rotateZ(${sway + (name === 'feed' ? -2 : name === 'carousel' ? 2 : 0)}deg)`, transformOrigin: '540px 900px'}}>
        <PhoneFrame x={PX} y={PY} w={PW}>
          <div style={{position: 'absolute', inset: 0, opacity: clamp(swapIn * 1.4), transform: `translateX(${(1 - spr(t, at, {damping: 16, stiffness: 140})) * 90 * dir}px)`}}><S t={t}/></div>
        </PhoneFrame>
      </div>
    </div>
  );
};

// ---------- opener: wide wall carousel + front card (spins in the pause, stops on "Monzo") ----------
const R1 = (f) => `projects/ryanair-paid-ads-01/${f}`;
const BrandCard = ({name, ep, color, img, dark = true}) => (active) => (
  <div style={{position: 'absolute', inset: 0, background: `linear-gradient(160deg, ${color}, ${hexA('#000000', 0.55)} 140%)`}}>
    {img && <Img src={staticFile(img)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.75}}/>}
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,.25), rgba(0,0,0,0) 35%, rgba(0,0,0,.55))'}}/>
    <div style={{position: 'absolute', left: 22, top: 24, padding: '8px 16px', borderRadius: 999, background: 'rgba(0,0,0,.45)', font: `800 20px ${SANS}`, color: 'white', letterSpacing: 1}}>
      <span style={{color: '#FF4F40'}}>●</span> {ep} · IF I RAN THEIR ADS</div>
    <div style={{position: 'absolute', left: 24, right: 24, bottom: 34, font: `900 64px/1 ${SANS}`, color: 'white', letterSpacing: -2}}>{name}</div>
  </div>
);
const MonzoFace = (active) => (
  <div style={{position: 'absolute', inset: 0, background: NAVY}}>
    <Img src={staticFile(P('photos/05-chiringuito-passeig-de-la-ribera-sitges.jpg'))} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8}}/>
    <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${hexA(NAVY, 0.55)}, ${hexA(NAVY, 0)} 40%, ${hexA(NAVY, 0.9)})`}}/>
    <div style={{position: 'absolute', left: 22, top: 24, padding: '8px 16px', borderRadius: 999, background: 'rgba(0,0,0,.45)', font: `800 20px ${SANS}`, color: 'white', letterSpacing: 1}}>
      <span style={{color: CORAL}}>●</span> EP 2 · IF I RAN THEIR ADS</div>
    <div style={{position: 'absolute', left: 24, bottom: 34, display: 'flex', alignItems: 'center', gap: 16}}>
      <div style={{width: 84, height: 84, borderRadius: 22, background: CORAL, display: 'grid', placeItems: 'center'}}><Mark size={54} color="white"/></div>
      <div style={{font: `900 72px/1 ${SANS}`, color: 'white', letterSpacing: -2}}>Monzo</div>
    </div>
    {active && <Shine t={0} at={0} strength={0.25} radius={34}/>}
  </div>
);
const PhotoCard = (img) => () => (
  <div style={{position: 'absolute', inset: 0, background: '#222'}}><Img src={staticFile(img)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(.6)'}}/></div>
);
const CARDS = [
  {render: MonzoFace},
  {render: BrandCard({name: 'Ryanair', ep: 'EP 1', color: '#073590', img: R1('img/plane-landing.png')})},
  {render: BrandCard({name: 'Nike', ep: 'EP ?', color: '#222222'})},
  {render: BrandCard({name: 'Spotify', ep: 'EP ?', color: '#1DB954'})},
  {render: BrandCard({name: 'Netflix', ep: 'EP ?', color: '#B20710'})},
  {render: BrandCard({name: 'Airbnb', ep: 'EP ?', color: '#FF5A5F'})},
  {render: BrandCard({name: 'IKEA', ep: 'EP ?', color: '#0058A3'})},
  {render: BrandCard({name: 'Duolingo', ep: 'EP ?', color: '#3E9F02'})},
  {render: BrandCard({name: 'Red Bull', ep: 'EP ?', color: '#1A2B5C'})},
  {render: BrandCard({name: 'easyJet', ep: 'EP ?', color: '#E35A00'})},
  {render: PhotoCard(P('photos/02-barcelona-taxi.jpg'))},
  {render: PhotoCard(P('photos/04-reception-lounge-at-amantaka-luxury-reso.jpg'))},
  {render: PhotoCard(P('photos/01-caf-coffee-day-in-kempegowda-airport-aug.jpg'))},
  {render: PhotoCard(R1('img/poster-nofilter.png'))},
];

// front-card brand flicker list (names only) — it ticks through these while the wall spins, then lands on Monzo
const FLICK = [['Ryanair', '#073590'], ['Nike', '#111111'], ['Spotify', '#1DB954'], ['Netflix', '#E50914'], ['Airbnb', '#FF5A5F'], ['IKEA', '#0058A3'], ['Duolingo', '#58CC02'], ['easyJet', '#FF6600']];
const WallHook = ({t}) => {
  const out = prog(t, T.current - 0.45, 0.4, Easing.in(Easing.cubic));
  if (out >= 1) return null;
  const u = clamp((t - T.spin) / (T.mz0 - T.spin));
  const eased = 1 - Math.pow(1 - u, 3);
  const settle = t > T.mz0 ? spring({frame: (t - T.mz0) * 30, fps: 30, config: {damping: 10, stiffness: 140, mass: 0.6}}) : 1;
  const angle = t < T.spin ? t * 6 : T.spin * 6 + 540 * eased + (t > T.mz0 ? (1 - settle) * 14 : 0);
  const landed = t >= T.mz0;
  const [fname, fcol] = FLICK[Math.floor(18 * eased) % FLICK.length];
  const flickBlur = !landed && t >= T.spin ? Math.max(0, 6 * (1 - eased)) : 0;
  const push = landed ? lerp(1, 1.05, prog(t, T.mz0 + 0.2, 1.0, Easing.inOut(Easing.cubic))) : 1;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: `scale(${push * (1 - 0.12 * out)}) translateY(${-out * 160}px)`, transformOrigin: '540px 1000px'}}>
      <WallCarousel t={t} cards={CARDS} angle={angle} R={1250} cw={440} ch={760} dim={0.3}/>
      <FrontCard t={t} at={0.1} y={1020} outline="#FFFFFF" pill={<span style={{font: `900 64px ${SANS}`, color: '#0B0F18', letterSpacing: -1}}>EP <span style={{color: CORAL}}>{landed ? '2' : '?'}</span></span>}>
        {!landed ? (
          <div style={{position: 'absolute', inset: 0, background: t < T.spin ? '#EEF1F6' : fcol, display: 'grid', placeItems: 'center'}}>
            {t < T.spin ? <div style={{textAlign: 'center'}}>
                <div style={{width: 150, height: 150, margin: '0 auto', borderRadius: 75, border: `6px solid ${NAVY}`, display: 'grid', placeItems: 'center', font: `400 110px ${SANS}`, color: NAVY}}>?</div>
                <div style={{marginTop: 30, font: `900 54px ${SANS}`, color: '#0B0F18'}}>WHICH BRAND?</div></div>
              : <div style={{font: `900 96px ${SANS}`, color: 'white', letterSpacing: -3, filter: `blur(${flickBlur}px)`}}>{fname}</div>}
            <div style={{position: 'absolute', inset: 22, borderRadius: 44, border: `5px dashed ${t < T.spin ? hexA(NAVY, 0.35) : 'rgba(255,255,255,.35)'}`}}/>
          </div>
        ) : <MonzoFace active/>}
      </FrontCard>
    </div>
  );
};

// annotations around the phone (stamps, tags, fintech look-alikes)
const Around = ({t, front}) => {
  const fan = prog(t, T.common, 0.45, Easing.out(Easing.cubic));
  return (
    <>
      {front && <Tag t={t} at={T.sharp} x={40} y={560} rot={-6} until={T.angle - 0.1}>✓ Sharp</Tag>}
      {front && <Stamp t={t} at={T.generic} x={860} y={760} text="GENERIC" color={NAVY} rot={7} until={T.angle - 0.1}/>}
      {front && <Stamp t={t} at={T.corporate} x={260} y={1200} text="CORPORATE" color={C.red} rot={-6} until={T.angle - 0.1}/>}
      {!front && fan > 0 && t < T.say - 0.2 && [-1, 1].map((d) => (
        <div key={d} style={{position: 'absolute', left: 540 - 170 + d * fan * 330, top: 700, width: 340, opacity: fan * (1 - prog(t, T.say - 0.5, 0.3)), transform: `rotate(${d * 8}deg)`, filter: 'grayscale(1)', zIndex: 0}}>
          <div style={{borderRadius: 18, overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,.35)'}}><IGPost w={340} account="any_fintech" mediaBg="#B8C0CC" headline="No fees abroad"/></div>
        </div>
      ))}
      {front && <Tag t={t} at={T.promise - 0.1} x={290} y={1440} rot={-2} bg={CORAL} color="white" until={T.say - 0.2}>A common fintech promise</Tag>}
      {front && t >= T.punchier - 0.1 && t < T.say + 0.4 && <div style={{position: 'absolute', left: 0, right: 0, top: 800, textAlign: 'center', zIndex: 9}}>
        <span style={{display: 'inline-block', padding: '10px 36px', background: CORAL, color: 'white', font: `900 140px ${SANS}`, letterSpacing: -4, transform: `rotate(-3deg) scale(${pop(t, T.punchier - 0.1)})`, boxShadow: '0 30px 60px rgba(0,0,0,.4)'}}>Punchier.</span></div>}
    </>
  );
};

const STEPS = [
  {label: 'Audit their ads', start: T.current, done: T.promise + 0.3, note: 'generic'},
  {label: 'Sharpen the angle', start: T.punchier, done: T.holiday + 0.3, note: 'holiday line'},
  {label: 'Show the real moments', start: T.real, done: T.noExtra + 0.5, note: 'no extra charge'},
  {label: 'Position vs big banks', start: T.comparisons, done: T.essential, note: 'travel essential'},
];
const Plan = ({t}) => {
  const out = prog(t, CTA_AT - 0.1, 0.3);
  if (out >= 1 || t < T.current - 0.3) return null;
  return <div style={{position: 'absolute', inset: 0, opacity: 1 - out, transform: 'scale(.82)', transformOrigin: '540px 1820px'}}><Stepper t={t} at={T.current - 0.2} steps={STEPS} title="If I ran Monzo’s paid ads" tag="the plan" y={1480}/></div>;
};

const CUR1 = [[1000, 1800, T.mz0 + 0.6], [880, 1350, T.current],
  [700, 1000, T.spending], [640, 900, T.fees], [520, 700, T.bank - 0.4], [880, 1250, T.bank + 0.4], [700, 1150, T.beach]];
const CLICKS1 = [T.fees, T.bank - 0.4];
const CUR2 = [[980, 1750, T.turns - 0.3], [700, 1180, T.essential]];

const S_MAIN1 = () => {
  const t = useT();
  const [sx, sy] = shake(t, [T.mz0, T.generic, T.corporate, T.punchier - 0.1]);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <CameraPush t={t} from={0} to={T.comparisons} z1={1.04}>
        <Glow x={540} y={950} r={720} a={0.16}/>
        <WallHook t={t}/>
        <Around t={t}/>
        <Hero t={t}/>
        <Around t={t} front/>
      </CameraPush>
      <Plan t={t}/>
      <HeadCursor t={t} from={T.mz0 + 0.6} path={CUR1} clicks={CLICKS1} size={130}/>
      {CLICKS1.map((at, i) => <Ripple key={i} t={t} at={at} x={[640, 520][i]} y={[900, 700][i]}/>)}
    </AbsoluteFill>
  );
};
// coral chapter: underdog — illustrated bank, coins draining from the trip, 3D card, tagline ad
const S_UNDERDOG = () => {
  const t = useT();
  const toAd = prog(t, T.tagline - 0.3, 0.4, Easing.inOut(Easing.cubic));
  const [sx, sy] = shake(t, [T.exploit + 0.2, T.monzo3], 8);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <CameraPush t={t} from={T.comparisons} to={T.turns} z1={1.06}>
        {t < T.bigger - 0.2 && <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', ...enter(t, T.comparisons - 0.1, 0.3, 20)}}>
          <div style={{font: `900 140px/1 ${SANS}`, color: 'white', letterSpacing: -5}}>Comparison</div>
          <div style={{display: 'inline-block', marginTop: 14, padding: '4px 28px', background: NAVY, font: `900 140px/1 ${SANS}`, color: 'white', letterSpacing: -5, transform: 'rotate(-2deg)'}}>ads.</div>
        </div>}
        <div style={{position: 'absolute', inset: 0, opacity: 1 - toAd, filter: `blur(${toAd * 10}px)`}}>
          <BankIllustration t={t} at={T.bigger - 0.2} x={150} y={420} w={560} tone="#FFF1EE" shade="#E7A79F" label=""/>
          {t >= T.bigger && <div style={{position: 'absolute', left: 150, top: 420 + 560 * 0.248, width: 560, textAlign: 'center', font: `900 30px ${SANS}`, color: '#B9564A', letterSpacing: 6, opacity: prog(t, T.bigger, 0.3)}}>BIG BANK</div>}
          <div style={{position: 'absolute', left: 730, top: 1180, width: 280, height: 230, borderRadius: 32, background: `linear-gradient(160deg,#2C3E61,${NAVY})`, boxShadow: '0 30px 60px rgba(0,0,0,.35)', ...enter(t, T.exploit - 0.5, 0.3, 30)}}>
            <div style={{position: 'absolute', left: 85, top: -44, width: 110, height: 64, borderRadius: '30px 30px 0 0', border: `16px solid ${NAVY}`, borderBottom: 'none'}}/>
            <div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', font: `900 34px ${SANS}`, color: 'white'}}>YOUR TRIP</div>
          </div>
          <CoinStream t={t} at={T.exploit - 0.2} from={[870, 1260]} to={[430, 760]} n={16} dur={1.4}/>
          <Stamp t={t} at={T.exploit + 0.2} x={430} y={1080} text="TAXES YOUR TRAVEL" color={NAVY} size={44} rot={-4}/>
          <Card3D t={t} at={T.underdog - 0.1} x={90} y={1190} w={470} color={CORAL} mark={<Mark size={60} color="white"/>}/>
          {t >= T.underdog + 0.2 && <div style={{position: 'absolute', left: 110, top: 1520, transform: `scale(${pop(t, T.underdog + 0.2)})`}}><Chip color={CORAL} bg="white" style={{font: `900 38px ${SANS}`, padding: '12px 26px'}}>The underdog</Chip></div>}
        </div>
        {toAd > 0 && (
          <div style={{position: 'absolute', left: 290, top: 420, opacity: toAd, transform: `scale(${lerp(0.9, 1, toAd)})`}}>
            <PhoneFrame x={0} y={0} w={500} tilt={-2}>
              <div style={{position: 'absolute', inset: 0, background: 'white'}}>
                <div style={{height: 96}}/>
                <IGPost w={SCREEN_W} account="monzo" avatar={<Mark size={22} color={CORAL}/>} mediaBg={NAVY} cta="Get Monzo" ctaColor={CORAL} caption="Spend abroad with no Monzo fees."
                  overlay={<div style={{position: 'absolute', left: 26, right: 26, top: 40}}>
                    <div style={{font: `900 58px/1.02 ${SANS}`, color: 'white', letterSpacing: -2, opacity: t >= T.big ? 1 : 0}}>Big banks tax your travel.</div>
                    <div style={{marginTop: 18, font: `900 58px/1.02 ${SANS}`, color: CORAL, letterSpacing: -2, opacity: t >= T.monzo3 ? 1 : 0}}>Monzo doesn’t.</div>
                    <div style={{position: 'absolute', right: 0, top: 300}}><Card3D t={t} at={T.doesnt - 0.1} x={-260} y={0} w={260} color={CORAL} mark={<Mark size={34} color="white"/>} float={0.6}/></div>
                  </div>}/>
              </div>
            </PhoneFrame>
          </div>
        )}
      </CameraPush>
    </AbsoluteFill>
  );
};
const S_MAIN2 = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <CameraPush t={t} from={T.turns} to={CTA_AT} z1={1.04}>
        <Glow x={540} y={950} r={720} a={0.16}/>
        <Hero t={t}/>
        <Tag t={t} at={T.another} x={60} y={520} rot={-5} bg="white" color="#8A93A3" until={CTA_AT}><span style={{textDecoration: t >= T.fintech + 0.2 ? 'line-through' : 'none', textDecorationThickness: 5, textDecorationColor: C.red}}>Another fintech bank</span></Tag>
        <Tag t={t} at={T.essential} x={620} y={1360} rot={4} bg={CORAL} color="white" until={CTA_AT}>A travel essential ✓</Tag>
      </CameraPush>
      <Plan t={t}/>
      {t < CTA_AT && <HeadCursor t={t} from={T.turns - 0.3} path={CUR2} clicks={[T.essential]} size={130}/>}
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
  c('whoosh', T.spin, 0.8), ...ticks(T.spin + 0.05, T.mz0 - 0.04, 18, 'out', 'tick_a', 0.45), c('success', T.mz0), c('pop_4', T.mz0 + 0.05), c('whoosh_soft', T.current - 0.4, 0.7),
  c('sphere', T.comparisons - 0.35, 0.8),
  c('whoosh', T.current - 0.4, 0.6), c('pop_2', T.sharp), c('strike', T.generic), c('strike', T.corporate), c('click', T.fees), c('pop_3', T.fees + 0.05),
  c('whoosh', T.common, 0.5), c('pop_2', T.promise - 0.1), c('pop_4', T.punchier - 0.1), c('click', T.bank - 0.4), ...typing(T.bank - 0.35, LINE, LINE.length / (T.holiday + 0.65 - T.bank), 0.45),
  ...MOMENTS.flatMap(([key], i) => [c('whoosh_soft', T[key] - 0.2, 0.5), c('notify', T[key] + 0.1, 0.55)]),
  c('whoosh', T.compare - 0.2, 0.5), ...MOMENTS.map((_, i) => c('alert', T.fee + i * 0.18, 0.35)), ...MOMENTS.map((_, i) => c('notify', T.noExtra + i * 0.18, 0.4)),
  c('pop_2', T.bigger - 0.2), ...ticks(T.exploit - 0.2, T.exploit + 1.2, 14, 'linear', 'tick_b', 0.4), c('strike', T.exploit + 0.2), c('pop_3', T.underdog - 0.1),
  c('whoosh', T.tagline - 0.3, 0.6), c('pop_2', T.big), c('pop_4', T.monzo3), c('success', T.doesnt, 0.6),
  c('pop_1', T.another), c('strike', T.fintech + 0.2), c('whoosh_soft', T.essential - 0.05, 0.6), c('success', T.essential, 0.7),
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
