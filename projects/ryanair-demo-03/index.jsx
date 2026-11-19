// ryanair-demo-03 — slot-machine hook + Vox collage stickers on top of demo-02.
// ryanair-demo-02 — "What I'd do if I ran Ryanair's paid ads", MR structure in full Ryanair colours.
// Story: hook → who they are → the genius (O'Leary) + things he actually said → the brand doubles down on its reputation
// → Europe's favourite airline → their paid ads → the gap (yellow chapter) → my test → measure → payoff → CTA.
// ONE hero card morphs through every state; a plan stepper persists; the head is the cursor. Cue times from words.json.
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Audio, Img, staticFile, Easing} from 'remotion';
import {C, SANS, SERIF, useT, prog, lerp, pop, enter, clamp, Stage, Captions, Card, Chip, Ripple, hexA} from '../../kit/kit.jsx';
import {Stepper, HeadCursor} from '../../kit/components.jsx';
import {CommentCTA} from '../../kit/ui-v3.jsx';
import {Actor} from '../../kit/character.jsx';
import {FollowOutro} from '../../kit/cta-v3.jsx';
import {SoundLayer, MUSIC, c, ticks, typing, stageCues} from '../../kit/audio.jsx';
import {CAPS} from './caps.js';
import WORDS from './words.json';
import META from './meta.json';

const NAVY = '#073590', YEL = '#F1C933', DEEP = '#052A75';
const A = (f) => `projects/ryanair-paid-ads-01/${f}`;  // shared episode assets

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
let cursor = 0;
const q = (...alts) => {
  const hit = WORDS.find((x) => x.t >= cursor - 1e-6 && alts.some((a) => norm(x.w).startsWith(norm(a))));
  if (!hit) throw new Error(`cue not found: ${alts.join('/')} after ${cursor.toFixed(2)}`);
  cursor = hit.t + 0.01;
  return hit.t;
};
const T = {};
T.for = WORDS.find((x) => x.w.startsWith('for'))?.end ?? 2.6; T.pull = T.for - 0.25;
T.ry0 = q('Ryanair');
T.first = q('first'); T.who = q('who'); T.founded = q('Founded'); T.y1984 = q('1984', 'nineteen'); T.known = q('Known'); T.cheap = q('Cheap'); T.flights = q('flights');
T.genius = q('genius'); T.michael = q('Michael'); T.suggested = q('suggested'); T.pound = q('pound'); T.penny = q('penny');
T.once = q('once'); T.customer = q('customer'); T.right = q('right'); T.youKnow = q('know'); T.theyreNot = q('not');
T.point = q('point'); T.knows = q('knows'); T.think = q('think'); T.doubles = q('doubles');
T.fees = q('fees'); T.legroom1 = q('legroom', 'leg'); T.complaints = q('complaints'); T.brand = q('brand');
T.works = q('works'); T.calls = q('calls'); T.favourite = q('favourite', 'favorite'); T.morePeople = q('more'); T.europe2 = q('Europe');
T.paid = q('paid'); T.gift = q('Gift'); T.offers = q('Offers'); T.clear = q('Clear'); T.functional = q('functional'); T.safe = q('safe');
T.gap0 = q('Here'); T.gap = q('gap');
T.so = q('So'); T.test = q('test'); T.land = q('land'); T.arrives = q('arrives'); T.cheapFlight = q('cheap'); T.barcelona = q('Barcelona'); T.underneath = q('underneath');
T.measure = q('measure'); T.bookings = q('bookings'); T.likes = q('likes');
T.because = q('Because'); T.legroom = q('legroom', 'leg'); T.going = q('going');
T.comment = q('Comment'); T.ryLast = q('Ryanair'); T.teardown = q('teardown', 'tear');
T.publish = T.underneath + 0.55;

const VOICE_END = META.duration;
const OUTRO = VOICE_END + 0.25;
const T_FOL = {at: OUTRO + 0.04, fill: OUTRO + 0.31, button: OUTRO + 0.71, cursorIn: OUTRO + 0.85, click: OUTRO + 1.31, handle: OUTRO + 1.77};
const END = OUTRO + 3.9;

// ---------- hero card (one persistent object) ----------
const HX = 90, HY = 470, HW = 900, HH = 860;
const ST = [
  ['hook', 0.15], ['page', T.first - 0.2], ['oleary', T.genius - 0.25], ['identity', T.point - 0.2], ['favourite', T.works - 0.2],
  ['library', T.paid - 0.2], ['editor', T.so - 0.1], ['test', T.measure - 0.25], ['payoff', T.because - 0.2], ['cta', T.comment + 0.15],
];
const stateAt = (t) => { let k = 0; ST.forEach(([, at], i) => { if (t >= at) k = i; }); return k; };

const RyMark = ({size = 60, color = NAVY}) => (
  <div style={{width: size, height: size, background: color, WebkitMaskImage: `url(${staticFile('logos/ryanair.svg')})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center', flex: 'none'}}/>
);
const Glow = ({x, y, r, a = 0.16, color = YEL}) => (
  <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: `radial-gradient(circle, ${hexA(color, a)} 0%, ${hexA(color, 0)} 68%)`}}/>
);
const Box = ({on, children, pad = '0 10px'}) => (
  <span style={{position: 'relative', padding: pad, display: 'inline-block'}}>
    {on > 0 && <span style={{position: 'absolute', inset: 0, border: `3px solid ${NAVY}`, background: hexA(YEL, 0.45), borderRadius: 6, opacity: on}}>
      <span style={{position: 'absolute', left: -8, top: -8, width: 14, height: 14, borderRadius: 7, background: NAVY, border: '2.5px solid white'}}/>
      <span style={{position: 'absolute', right: -8, bottom: -8, width: 14, height: 14, borderRadius: 7, background: NAVY, border: '2.5px solid white'}}/>
    </span>}
    <span style={{position: 'relative'}}>{children}</span>
  </span>
);
const TabBar = ({tabs, active}) => (
  <div style={{display: 'flex', gap: 10, padding: '0 28px', borderBottom: `1.5px solid ${C.line}`}}>
    {tabs.map((tb, i) => <div key={i} style={{padding: '16px 18px', font: `700 24px ${SANS}`, color: i === active ? NAVY : C.inkDim, borderBottom: `4px solid ${i === active ? NAVY : 'transparent'}`}}>{tb}</div>)}
  </div>
);
const Header = ({sub, title = 'Ryanair'}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '24px 28px'}}>
    <div style={{width: 76, height: 76, borderRadius: 38, background: YEL, display: 'grid', placeItems: 'center'}}><RyMark size={48}/></div>
    <div><div style={{font: `800 36px ${SANS}`, color: C.ink, display: 'flex', alignItems: 'center', gap: 10}}>{title} <span style={{width: 26, height: 26, borderRadius: 13, background: NAVY, color: 'white', display: 'grid', placeItems: 'center', font: `900 16px ${SANS}`}}>✓</span></div>
      <div style={{font: `500 22px ${SANS}`, color: C.inkDim}}>{sub}</div></div>
  </div>
);
const Row = ({t, at, label, children}) => t >= at ? (
  <div style={{display: 'flex', alignItems: 'center', gap: 20, ...enter(t, at)}}>
    <span style={{font: `600 34px ${SANS}`, color: C.inkDim, width: 230, flex: 'none'}}>{label}</span>{children}
  </div>
) : null;

// ---------- hero states ----------
const BRANDS = [['Monzo', '#FF4F40'], ['Nike', '#111111'], ['Spotify', '#1DB954'], ['Netflix', '#E50914'], ['Airbnb', '#FF5A5F'], ['IKEA', '#0058A3'],
  ['easyJet', '#FF6600'], ['Uber', '#111111'], ['Lidl', '#0050AA'], ['Heinz', '#C8102E'], ['Duolingo', '#58CC02'], ['Red Bull', '#DB0A40']];
const ROW = 190;  // reel row height
// reel position: idles, then spins hard after the lever pull and eases onto Ryanair exactly on the spoken word
const reelPos = (t) => {
  const N = BRANDS.length * 3;  // rows travelled before landing
  if (t < T.pull) return (t * 0.6) % BRANDS.length;
  const u = clamp((t - T.pull) / (T.ry0 - T.pull));
  const eased = 1 - Math.pow(1 - u, 3);
  return N * eased;
};
const HookState = ({t}) => {
  const pos = reelPos(t);
  const landed = t >= T.ry0;
  const vel = t >= T.pull && !landed ? 3 * BRANDS.length * 3 * Math.pow(1 - clamp((t - T.pull) / (T.ry0 - T.pull)), 2) / (T.ry0 - T.pull) : 0;
  const pullP = t < T.pull ? 0 : t < T.pull + 0.18 ? (t - T.pull) / 0.18 : Math.max(0, 1 - (t - T.pull - 0.18) / 0.3);
  const bulbs = Array.from({length: 14}, (_, i) => i);
  const flash = landed && Math.floor((t - T.ry0) * 8) % 2 === 0;
  const rows = [];
  for (let k = -2; k <= 2; k++) {
    const idx = Math.floor(pos) + k;
    const frac = pos - Math.floor(pos);
    const isFinal = landed && k === 0;
    const [name, col] = isFinal ? ['Ryanair', NAVY] : BRANDS[((idx % BRANDS.length) + BRANDS.length) % BRANDS.length];
    rows.push(<div key={k} style={{position: 'absolute', left: 0, right: 0, top: 170 + (k - (landed ? 0 : frac)) * ROW, height: ROW, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22}}>
      {isFinal && <div style={{width: 120, height: 120, borderRadius: 30, background: YEL, display: 'grid', placeItems: 'center', transform: `scale(${pop(t, T.ry0, 0.3)})`}}><RyMark size={84}/></div>}
      <span style={{font: `900 ${isFinal ? 104 : 92}px ${SANS}`, color: col, letterSpacing: -2, transform: isFinal ? `scale(${pop(t, T.ry0, 0.3)})` : undefined}}>{name}</span>
    </div>);
  }
  return (
    <div style={{position: 'absolute', inset: 0, background: '#FFFFFF'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 46, textAlign: 'center', font: `900 52px/1.05 ${SANS}`, color: NAVY, letterSpacing: -1.5, ...enter(t, 0.15)}}>IF I RAN THE PAID ADS FOR…</div>
      {/* machine */}
      <div style={{position: 'absolute', left: 60, top: 150, width: 700, height: 640, borderRadius: 44, background: NAVY, boxShadow: '0 24px 60px rgba(7,53,144,.35)'}}>
        {bulbs.map((i) => {
          const per = i < 7 ? [40 + i * 103, 22] : [40 + (i - 7) * 103, 618];
          const on = landed ? flash === (i % 2 === 0) : Math.floor(t * 6 + i) % 3 === 0;
          return <div key={i} style={{position: 'absolute', left: per[0] - 9, top: per[1] - 9, width: 18, height: 18, borderRadius: 9, background: on ? YEL : '#3B5FA8', boxShadow: on ? `0 0 16px ${YEL}` : 'none'}}/>;
        })}
        <div style={{position: 'absolute', left: 44, top: 60, right: 44, bottom: 60, borderRadius: 26, background: 'white', overflow: 'hidden', boxShadow: 'inset 0 10px 30px rgba(0,0,0,.25)'}}>
          <div style={{position: 'absolute', inset: 0, filter: `blur(${Math.min(10, vel * 0.25)}px)`}}>{rows}</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 160, background: 'linear-gradient(180deg, rgba(255,255,255,1), rgba(255,255,255,0))'}}/>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 160, background: 'linear-gradient(0deg, rgba(255,255,255,1), rgba(255,255,255,0))'}}/>
          <div style={{position: 'absolute', left: 14, right: 14, top: 255, height: 6, borderRadius: 3, background: landed ? YEL : hexA(NAVY, 0.25)}}/>
          <div style={{position: 'absolute', left: 14, right: 14, top: 225 + 0 + 0, height: 0}}/>
        </div>
      </div>
      {/* lever */}
      <div style={{position: 'absolute', left: 770, top: 300, width: 26, height: 300, borderRadius: 13, background: '#C9D3E6', transformOrigin: '13px 290px', transform: `rotate(${pullP * 38}deg)`}}>
        <div style={{position: 'absolute', left: -27, top: -54, width: 80, height: 80, borderRadius: 40, background: C.red, boxShadow: '0 8px 20px rgba(229,72,77,.45)'}}/>
      </div>
      <div style={{position: 'absolute', left: 742, top: 560, width: 82, height: 90, borderRadius: 18, background: NAVY}}/>
      {landed && <div style={{position: 'absolute', left: 0, right: 0, top: 812, textAlign: 'center', transform: `scale(${pop(t, T.ry0 + 0.1)})`}}>
        <Chip color={NAVY} bg={YEL} style={{font: `900 30px ${SANS}`, padding: '10px 24px'}}>Paid social teardown · Ep. 1</Chip></div>}
    </div>
  );
};
const PageState = ({t}) => (
  <>
    <Header sub="Airline · Dublin, Ireland"/>
    <TabBar tabs={['Posts', 'About', 'Ads']} active={1}/>
    <div style={{padding: '44px 40px', display: 'flex', flexDirection: 'column', gap: 50}}>
      <Row t={t} at={T.founded - 0.1} label="Founded">
        <span style={{font: `800 104px ${SANS}`, color: NAVY, fontVariantNumeric: 'tabular-nums'}}>{Math.round(lerp(1950, 1984, prog(t, T.y1984 - 0.2, 0.6, Easing.out(Easing.cubic))))}</span>
        <Chip style={{font: `700 24px ${SANS}`}}>Ireland</Chip>
      </Row>
      <Row t={t} at={T.known - 0.1} label="Known for">
        <span style={{font: `italic 400 120px ${SERIF}`, color: NAVY, transform: `scale(${pop(t, T.cheap)})`, transformOrigin: 'left center', opacity: t >= T.cheap - 0.05 ? 1 : 0}}><Box on={prog(t, T.flights, 0.2)}>cheap flights.</Box></span>
      </Row>
    </div>
  </>
);
const Quote = ({t, at, text, src}) => t >= at ? (
  <div style={{margin: '0 30px 22px', padding: '24px 28px', borderRadius: 20, background: YEL, ...enter(t, at, 0.3, 20)}}>
    <div style={{font: `italic 400 52px/1.12 ${SERIF}`, color: NAVY}}>{text}</div>
    <div style={{marginTop: 10, font: `700 20px ${SANS}`, color: NAVY, opacity: 0.75}}>{src}</div>
  </div>
) : null;
const OLearyState = ({t}) => (
  <>
    <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '30px 30px 24px'}}>
      <div style={{width: 170, height: 170, borderRadius: 85, overflow: 'hidden', border: `6px solid ${NAVY}`, boxShadow: `0 0 0 8px ${YEL}`, transform: `scale(${pop(t, T.michael - 0.1, 0.32)})`, flex: 'none'}}>
        <Img src={staticFile(A('oleary.jpg'))} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 20%'}}/>
      </div>
      <div>
        <div style={{font: `600 26px ${SANS}`, color: C.inkDim}}>The genius behind it</div>
        <div style={{font: `800 54px ${SANS}`, color: C.ink, letterSpacing: -1, opacity: t >= T.michael - 0.1 ? 1 : 0}}>Michael O’Leary</div>
        <div style={{font: `500 24px ${SANS}`, color: C.inkDim, opacity: t >= T.michael ? 1 : 0}}>Group CEO · Ryanair · photo CC BY 2.0</div>
      </div>
    </div>
    <Quote t={t} at={T.suggested - 0.1} text="“…a coin slot on the toilet door, so people might have to spend a pound to spend a penny.”" src="BBC interview, Feb 2009"/>
    <Quote t={t} at={T.customer - 0.4} text="“People say the customer is always right. But you know what — they’re not.”" src="As reported · Plane Speaking: The Wit and Wisdom of Michael O’Leary"/>
  </>
);
const IdentityState = ({t}) => {
  const tags = [['Fees', T.fees], ['Legroom', T.legroom1], ['Complaints', T.complaints]];
  return (
    <>
      <Header sub="What you think of them · what they post"/>
      <div style={{position: 'relative', margin: '0 28px', height: 330, borderRadius: 18, overflow: 'hidden', background: '#C53030'}}>
        <Img src={staticFile(A('img/poster-nofilter.png'))} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 28%'}}/>
        {t >= T.doubles && <div style={{position: 'absolute', right: 18, bottom: 18, transform: `scale(${pop(t, T.doubles)})`}}><Chip color={NAVY} bg={YEL} style={{font: `900 30px ${SANS}`, padding: '10px 20px'}}>Doubles down</Chip></div>}
      </div>
      <div style={{padding: '30px 30px 0', display: 'flex', flexDirection: 'column', gap: 22}}>
        {tags.map(([s, at], i) => {
          if (t < at) return null;
          const own = t >= T.brand + i * 0.12;
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, ...enter(t, at, 0.25, 12)}}>
              <span style={{position: 'relative', padding: '12px 26px', borderRadius: 16, background: own ? C.soft : '#FDECEA', border: `2px solid ${own ? C.line : '#F4C2BE'}`, font: `800 40px ${SANS}`, color: own ? C.inkDim : C.red}}>{s}
                {own && <span style={{position: 'absolute', left: 18, right: 18, top: '52%', height: 5, background: C.inkDim, transformOrigin: 'left', transform: `scaleX(${prog(t, T.brand + i * 0.12, 0.2)})`}}/>}</span>
              {own && <span style={{font: `900 44px ${SANS}`, color: NAVY, transform: `scale(${pop(t, T.brand + i * 0.12)})`}}>→</span>}
              {own && <span style={{transform: `scale(${pop(t, T.brand + i * 0.12 + 0.05)})`, display: 'inline-block'}}><Chip color={NAVY} bg={YEL} style={{font: `900 36px ${SANS}`, padding: '12px 24px'}}>the brand ✓</Chip></span>}
            </div>
          );
        })}
      </div>
    </>
  );
};
const FavouriteState = ({t}) => (
  <div style={{position: 'absolute', inset: 0, background: YEL, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 30}}>
    <div style={{width: 170, height: 170, borderRadius: 40, background: NAVY, display: 'grid', placeItems: 'center', transform: `scale(${pop(t, T.works - 0.1)})`}}><RyMark size={110} color={YEL}/></div>
    {t >= T.favourite - 0.3 && <div style={{textAlign: 'center', ...enter(t, T.favourite - 0.3)}}>
      <div style={{font: `800 74px/1.05 ${SANS}`, color: NAVY, letterSpacing: -2}}>Europe’s</div>
      <div style={{font: `italic 400 112px/1 ${SERIF}`, color: NAVY}}>favourite airline*</div>
    </div>}
    {t >= T.favourite + 0.5 && <div style={{font: `700 26px ${SANS}`, color: NAVY, opacity: 0.75, ...enter(t, T.favourite + 0.5)}}>* their words (based on IATA passenger data)</div>}
    {t >= T.morePeople - 0.1 && <div style={{transform: `scale(${pop(t, T.morePeople - 0.1)})`}}><Chip color={YEL} bg={NAVY} style={{font: `900 34px ${SANS}`, padding: '14px 26px'}}>#1 airline group in Europe by passengers</Chip></div>}
    {t >= T.morePeople && <div style={{font: `600 20px ${SANS}`, color: NAVY, opacity: 0.7}}>Source: CAPA, 2025</div>}
  </div>
);
const LibTile = ({t, at, x, headline, sub, bg, tick}) => {
  if (t < at) return null;
  return (
    <div style={{position: 'absolute', left: x, top: 170, width: 260, height: 380, borderRadius: 16, border: `2px solid ${C.edge}`, background: 'white', overflow: 'hidden', ...enter(t, at, 0.28, 24)}}>
      <div style={{height: 230, background: bg, display: 'grid', placeItems: 'center', padding: 16, boxSizing: 'border-box'}}>
        <span style={{font: `900 34px/1.1 ${SANS}`, color: bg === YEL ? NAVY : 'white', textAlign: 'center'}}>{headline}</span>
      </div>
      <div style={{padding: '14px 16px', font: `700 22px ${SANS}`, color: C.ink}}>{sub}</div>
      <div style={{margin: '0 16px', padding: '8px 0', borderRadius: 10, background: NAVY, color: 'white', textAlign: 'center', font: `800 20px ${SANS}`}}>Book now</div>
      {tick !== undefined && t >= tick && <div style={{position: 'absolute', right: 10, top: 10, width: 44, height: 44, borderRadius: 22, background: C.green, color: 'white', display: 'grid', placeItems: 'center', font: `900 26px ${SANS}`, transform: `scale(${pop(t, tick)})`}}>✓</div>}
    </div>
  );
};
const LibraryState = ({t}) => (
  <>
    <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '24px 28px'}}>
      <div style={{width: 52, height: 52, borderRadius: 12, background: '#0866FF', display: 'grid', placeItems: 'center'}}><div style={{width: 30, height: 30, background: 'white', WebkitMaskImage: `url(${staticFile('logos/facebook.svg')})`, WebkitMaskSize: 'contain'}}/></div>
      <div><div style={{font: `800 32px ${SANS}`, color: C.ink}}>Ad Library</div><div style={{font: `500 22px ${SANS}`, color: C.inkDim}}>Ryanair · Active ads · Facebook & Instagram</div></div>
      <span style={{marginLeft: 'auto'}}><Chip style={{font: `700 18px ${SANS}`}}>Illustration</Chip></span>
    </div>
    <TabBar tabs={['All ads', 'Images', 'Carousels']} active={0}/>
    <LibTile t={t} at={T.gift - 0.15} x={30} headline="Give the gift of travel" sub="Gift cards" bg={NAVY} tick={T.clear}/>
    <LibTile t={t} at={T.offers - 0.15} x={320} headline="Fares from €—" sub="Limited offer" bg={YEL} tick={T.functional}/>
    <LibTile t={t} at={T.offers + 0.15} x={610} headline="Sale ends soon" sub="Offer" bg="#3E7BD9" tick={T.safe}/>
    <div style={{position: 'absolute', left: 30, right: 30, top: 590, display: 'flex', gap: 16, flexWrap: 'wrap'}}>
      {[[T.clear, 'Clear'], [T.functional, 'Functional'], [T.safe, 'Safe']].map(([at, s], i) => t >= at && (
        <span key={i} style={{transform: `scale(${pop(t, at)})`, display: 'inline-block'}}><Chip color={C.green} bg="rgba(34,165,91,.12)" border="rgba(34,165,91,.4)" style={{font: `800 30px ${SANS}`, padding: '10px 22px'}}>✓ {s}</Chip></span>
      ))}
    </div>
    {t >= T.safe + 0.3 && <div style={{position: 'absolute', left: 30, top: 690, font: `italic 400 64px ${SERIF}`, color: C.ink, ...enter(t, T.safe + 0.3)}}>…but <Box on={prog(t, T.safe + 0.5, 0.2)}>no personality.</Box></div>}
  </>
);
const typed = (t, t0, t1, s) => s.slice(0, Math.round(s.length * clamp((t - t0) / (t1 - t0))));
const EditorState = ({t}) => {
  const head = t < T.land - 0.4 ? '' : t < T.arrives ? typed(t, T.land - 0.4, T.land + 0.35, 'Ryanair doesn’t land.') : 'Ryanair doesn’t land. ' + typed(t, T.arrives - 0.15, T.arrives + 0.35, 'It arrives.');
  const imgIn = prog(t, T.test + 0.1, 0.3, Easing.out(Easing.cubic));
  const published = t >= T.publish;
  return (
    <>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '24px 28px'}}>
        <div style={{width: 52, height: 52, borderRadius: 12, background: NAVY, display: 'grid', placeItems: 'center', font: `900 26px ${SANS}`, color: YEL}}>Ad</div>
        <div><div style={{font: `800 32px ${SANS}`, color: C.ink}}>New ad · Test B</div><div style={{font: `500 22px ${SANS}`, color: C.inkDim}}>Ads Manager · Ryanair</div></div>
        <span style={{marginLeft: 'auto'}}><Chip style={{font: `700 18px ${SANS}`}}>Concept</Chip></span>
      </div>
      <div style={{position: 'absolute', left: 30, right: 30, top: 120, height: 420, borderRadius: 18, overflow: 'hidden', background: '#EAF0FB', border: `2px dashed ${imgIn > 0 ? 'transparent' : C.edge}`}}>
        {imgIn <= 0 && <div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', font: `700 28px ${SANS}`, color: C.inkDim}}>Drop image</div>}
        {imgIn > 0 && <Img src={staticFile(A('img/plane-landing.png'))} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 48%', opacity: imgIn, transform: `scale(${lerp(1.15, 1, imgIn)})`}}/>}
        {head && <div style={{position: 'absolute', left: 22, right: 22, top: 22}}><span style={{background: YEL, color: NAVY, font: `900 54px/1.18 ${SANS}`, padding: '2px 12px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone', letterSpacing: -1}}>{head}<span style={{opacity: t < T.arrives + 0.5 && Math.floor(t * 3) % 2 === 0 ? 1 : 0}}>|</span></span></div>}
      </div>
      <div style={{position: 'absolute', left: 30, right: 30, top: 570, display: 'flex', alignItems: 'center', gap: 16}}>
        <div style={{flex: 1}}>
          <div style={{font: `600 22px ${SANS}`, color: C.inkDim}}>Offer</div>
          <div style={{font: `800 40px ${SANS}`, color: C.ink, opacity: t >= T.barcelona - 0.1 ? 1 : 0.15}}>Barcelona · <span style={{background: YEL, padding: '0 8px', color: NAVY}}>{t >= T.cheapFlight ? 'cheap' : '—'}</span></div>
        </div>
        <div style={{padding: '18px 30px', borderRadius: 16, background: published ? C.green : NAVY, color: 'white', font: `800 30px ${SANS}`, transform: `scale(${t > T.publish - 0.08 && t < T.publish + 0.08 ? 0.92 : 1})`}}>{published ? '✓ Published' : 'Publish'}</div>
      </div>
      <div style={{position: 'absolute', left: 30, top: 680, display: 'flex', gap: 12}}>
        {['A · Offer-led', 'B · Arrives', 'C · See you Friday', 'D · Spend less'].map((s, i) => (
          <span key={i} style={{display: 'inline-block', ...enter(t, T.so + 0.2 + i * 0.1, 0.25, 8)}}><Chip color={i === 1 ? YEL : C.inkDim} bg={i === 1 ? NAVY : C.soft} style={{font: `700 20px ${SANS}`}}>{s}</Chip></span>
        ))}
      </div>
    </>
  );
};
const TestState = ({t}) => {
  const rows = [['A · Offer-led (current)', 0.42, C.inkDim], ['B · Doesn’t land. Arrives.', 0.78, NAVY]];
  const grow = prog(t, T.bookings - 0.2, 1.0, Easing.out(Easing.cubic));
  return (
    <>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '24px 28px'}}>
        <div style={{width: 52, height: 52, borderRadius: 12, background: NAVY, display: 'grid', placeItems: 'center', font: `900 24px ${SANS}`, color: YEL}}>A/B</div>
        <div><div style={{font: `800 32px ${SANS}`, color: C.ink}}>Creative test</div><div style={{font: `500 22px ${SANS}`, color: C.inkDim}}>Optimise for</div></div>
        <span style={{marginLeft: 'auto'}}><Chip style={{font: `700 18px ${SANS}`}}>Illustration</Chip></span>
      </div>
      <div style={{display: 'flex', gap: 16, padding: '0 28px'}}>
        <div style={{padding: '14px 26px', borderRadius: 14, background: t >= T.bookings ? NAVY : C.soft, color: t >= T.bookings ? YEL : C.inkDim, font: `800 30px ${SANS}`, transform: `scale(${t >= T.bookings ? pop(t, T.bookings) : 1})`}}>Bookings</div>
        <div style={{position: 'relative', padding: '14px 26px', borderRadius: 14, background: C.soft, color: C.inkDim, font: `800 30px ${SANS}`}}>Likes
          <span style={{position: 'absolute', left: 14, right: 14, top: '50%', height: 5, background: C.red, transformOrigin: 'left', transform: `scaleX(${prog(t, T.likes, 0.25)})`}}/></div>
      </div>
      {rows.map(([lab, v, col], i) => (
        <div key={i} style={{padding: '34px 28px 0'}}>
          <div style={{font: `700 30px ${SANS}`, color: C.ink}}>{lab}</div>
          <div style={{marginTop: 14, height: 44, borderRadius: 22, background: C.line}}><div style={{height: '100%', borderRadius: 22, background: col, width: `${v * grow * 100}%`}}/></div>
        </div>
      ))}
      <div style={{position: 'absolute', left: 28, bottom: 24, font: `500 22px ${SANS}`, color: C.inkDim}}>Shows how the test is read — not real results</div>
    </>
  );
};
const PayoffState = ({t}) => (
  <>
    <div style={{position: 'absolute', inset: 0}}><Img src={staticFile(A('photos/02-beach-barcelona-p1170713.jpg'))} style={{width: '100%', height: '100%', objectFit: 'cover'}}/></div>
    <div style={{position: 'absolute', left: 30, top: 30}}><Chip color={YEL} bg={NAVY} style={{font: `800 26px ${SANS}`, padding: '10px 18px'}}>Barcelona</Chip></div>
    {t >= T.legroom - 0.3 && <div style={{position: 'absolute', left: 40, top: 520, ...enter(t, T.legroom - 0.3)}}>
      <span style={{position: 'relative', display: 'inline-block', background: 'white', padding: '12px 26px', borderRadius: 16, font: `800 44px ${SANS}`, color: C.ink}}>Legroom
        <span style={{position: 'absolute', left: 18, right: 18, top: '52%', height: 6, background: C.red, transformOrigin: 'left', transform: `scaleX(${prog(t, T.legroom + 0.2, 0.25)})`}}/></span></div>}
    {t >= T.going - 0.4 && <div style={{position: 'absolute', left: 40, top: 640, transform: `scale(${pop(t, T.going - 0.4)})`, transformOrigin: 'left center'}}>
      <span style={{background: YEL, color: NAVY, padding: '12px 26px', borderRadius: 16, font: `900 52px ${SANS}`}}>Where they’re going ✓</span></div>}
  </>
);
const STATES = [HookState, PageState, OLearyState, IdentityState, FavouriteState, LibraryState, EditorState, TestState, PayoffState, null];

const Hero = ({t}) => {
  const k = stateAt(t);
  const [, at] = ST[k];
  const swapIn = k === 0 ? 1 : prog(t, at, 0.2);
  const ctaOut = prog(t, ST[ST.length - 1][1], 0.3, Easing.in(Easing.cubic));
  if (ctaOut >= 1) return null;
  const S = STATES[k] ?? STATES[STATES.length - 2];
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - ctaOut, transform: `translateY(${ctaOut * -40}px)`}}>
      <Card t={t} at={0.1} x={HX} y={HY} w={HW} h={HH} style={{boxShadow: '0 30px 80px rgba(0,10,40,.45)', border: 'none'}}>
        <div style={{position: 'absolute', inset: 0, opacity: swapIn, filter: `blur(${(1 - swapIn) * 10}px)`}}><S t={t}/></div>
      </Card>
    </div>
  );
};


// ---------- Vox collage stickers around the hero card (user's collage images) ----------
const Sticker = ({t, at, out, src, x, y, w: W, h, rot = 0, cut = false}) => {
  if (t < at || t >= out + 0.3) return null;
  const s = pop(t, at, 0.34);
  const o = prog(t, out, 0.25, Easing.in(Easing.cubic));
  const tt = t - at;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: h, opacity: 1 - o, transform: `translate(${Math.sin(tt * 0.9) * 6}px, ${-tt * 6 + Math.cos(tt * 0.8) * 5}px) rotate(${rot + Math.sin(tt * 0.7) * 1.2}deg) scale(${s * (1 - 0.15 * o)})`,
      filter: cut ? 'drop-shadow(7px 0 0 #fff) drop-shadow(-7px 0 0 #fff) drop-shadow(0 7px 0 #fff) drop-shadow(0 -7px 0 #fff) drop-shadow(12px 18px 0 rgba(0,10,40,.35))' : undefined}}>
      {cut ? <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'contain'}}/>
        : <div style={{width: '100%', height: '100%', borderRadius: 18, overflow: 'hidden', border: '9px solid white', boxShadow: '12px 18px 0 rgba(0,10,40,.35)'}}><Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}}/></div>}
    </div>
  );
};
const STICKERS = () => [
  // who they are
  {src: A('img/poster-hook.png'), at: T.who - 0.1, out: T.genius - 0.4, x: 610, y: 360, w: 400, h: 530, rot: 7},
  {src: A('img/formula.png'), at: T.cheap - 0.05, out: T.genius - 0.4, x: -40, y: 980, w: 430, h: 470, rot: -7},
  // the brand doubles down
  {src: A('cut/bag.png'), at: T.fees, out: T.works - 0.4, x: 690, y: 960, w: 340, h: 380, rot: 9, cut: true},
  {src: A('img/poster-smallprice.png'), at: T.legroom1, out: T.works - 0.4, x: -50, y: 880, w: 330, h: 440, rot: -8},
  {src: A('img/sizer-1.png'), at: T.complaints, out: T.works - 0.4, x: 640, y: 330, w: 380, h: 520, rot: 6},
  // Europe's favourite
  {src: A('cut/plane-landing.png'), at: T.favourite - 0.2, out: T.paid - 0.4, x: -60, y: 1120, w: 1000, h: 420, rot: -6, cut: true},
  // their ads: the suitcase they want you to pay for
  {src: A('img/suitcase-sizer.png'), at: T.offers + 0.3, out: T.gap0 - 0.4, x: 700, y: 1060, w: 340, h: 520, rot: 7},
  // payoff
  {src: A('cut/suitcase.png'), at: T.going - 0.3, out: T.comment, x: 640, y: 980, w: 380, h: 520, rot: 8, cut: true},
];
const Stickers = ({t, from = 0, to = 1e9}) => STICKERS().filter((s) => s.at >= from && s.at < to).map((s, i) => <Sticker key={i} t={t} {...s}/>);

const STEPS = [
  {label: 'Know the brand', start: T.first, done: T.favourite + 0.4, note: 'leans into it'},
  {label: 'Audit their ads', start: T.paid, done: T.safe, note: 'no personality'},
  {label: 'Build the creative', start: T.so, done: T.publish, note: 'published'},
  {label: 'Test on bookings', start: T.measure, done: T.likes + 0.4, note: 'not likes'},
];
const Plan = ({t}) => {
  const out = prog(t, T.comment + 0.1, 0.3);
  if (out >= 1 || t < T.first - 0.3) return null;
  return <div style={{position: 'absolute', inset: 0, opacity: 1 - out}}><Stepper t={t} at={T.first - 0.2} steps={STEPS} title="If I ran Ryanair’s paid ads" tag="the plan" y={1390}/></div>;
};

const CUR1 = [
  [980, 1750, 0.3], [960, 860, T.pull - 0.4], [960, 860, T.pull], [960, 990, T.pull + 0.18], [960, 990, T.ry0 + 0.2], [880, 900, T.ry0 + 0.6], [860, 760, T.founded], [820, 1100, T.flights],
  [880, 640, T.michael + 0.2], [800, 1000, T.suggested + 0.2], [820, 1230, T.customer],
  [760, 1110, T.fees], [760, 1190, T.legroom1], [800, 1270, T.complaints + 0.4],
  [900, 700, T.works], [860, 1200, T.morePeople],
  [800, 705, T.paid - 0.35], [230, 900, T.gift], [520, 900, T.offers], [810, 900, T.safe],
];
const CLICKS1 = [T.pull, T.paid - 0.3];
const CUR2 = [
  [980, 1750, T.so - 0.05], [540, 1000, T.test + 0.1], [400, 690, T.land - 0.45], [870, 1080, T.publish - 0.05],
  [300, 820, T.bookings], [400, 820, T.likes], [600, 1180, T.going],
];
const CLICKS2 = [T.land - 0.45, T.publish, T.bookings, T.likes];

const S_MAIN1 = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Glow x={540} y={900} r={700} a={0.14}/>
      <Hero t={t}/>
      <Stickers t={t} to={T.gap0}/>
      <Plan t={t}/>
      <HeadCursor t={t} path={CUR1} clicks={CLICKS1} size={130}/>
      <Ripple t={t} at={T.paid - 0.3} x={800} y={705}/>
      <Ripple t={t} at={T.pull} x={960} y={860}/>
    </AbsoluteFill>
  );
};
// yellow chapter: the gap
const Meter = ({t, at, label, v}) => {
  const p = prog(t, at, 0.7, Easing.out(Easing.cubic));
  return (
    <div style={{marginTop: 40}}>
      <div style={{display: 'flex', justifyContent: 'space-between', font: `800 38px ${SANS}`, color: 'white'}}><span>{label}</span><span style={{color: YEL}}>{Math.round(v * 100 * p)}</span></div>
      <div style={{marginTop: 14, height: 36, borderRadius: 18, background: 'rgba(255,255,255,.15)'}}><div style={{height: '100%', borderRadius: 18, background: YEL, width: `${v * 100 * p}%`}}/></div>
    </div>
  );
};
const S_GAP = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 120, top: 640, width: 840, height: 520, borderRadius: 26, background: NAVY, boxShadow: '0 30px 80px rgba(7,53,144,.35)', ...enter(t, T.gap0 - 0.1, 0.3, 30)}}>
        <div style={{padding: '40px 44px'}}>
          <div style={{font: `700 28px ${SANS}`, color: '#B7C6E8'}}>Personality · illustrative</div>
          <Meter t={t} at={T.gap0} label="Organic social" v={0.95}/>
          <Meter t={t} at={T.gap - 0.1} label="Paid ads" v={0.2}/>
        </div>
      </div>
      <Sticker t={t} at={T.gap0 + 0.2} out={1e5} src={A('cut/planeface.png')} x={520} y={1130} w={520} h={360} rot={-6} cut/>
    </AbsoluteFill>
  );
};
const S_MAIN2 = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Glow x={540} y={900} r={700} a={0.14}/>
      <Hero t={t}/>
      <Stickers t={t} from={T.so}/>
      <Plan t={t}/>
      {t < T.comment + 0.15 && <HeadCursor t={t} from={T.so - 0.05} path={CUR2} clicks={CLICKS2} size={130}/>}
      {CLICKS2.map((at, i) => <Ripple key={i} t={t} at={at} x={[400, 870, 300, 400][i]} y={[690, 1080, 820, 820][i]}/>)}
      {t >= T.comment + 0.1 && <CommentCTA t={t} at={T.comment + 0.15} keyword="RYANAIR" typeAt={T.ryLast - 0.1} sendAt={T.teardown + 0.2} guideAt={T.teardown + 0.5} head={[540, 760]}
        guide={{title: ['Ryanair', 'ad teardown', '+ 3 concepts'], tag: 'THE BREAKDOWN', colors: ['#2F5FC0', NAVY, '#041F55']}}/>}
      {t >= T.comment + 0.1 && <Actor t={t} appear={T.comment + 0.2} size={240} badge={1} ring={YEL} boil={0.4} trail={false} boops={[T.teardown + 0.6]} path={[{t: 0, x: 540, y: 760}]}
        states={[{from: T.comment + 0.2, to: T.teardown + 0.5, mood: 'talk', look: [540, 1350]}, {from: T.teardown + 0.5, to: END, mood: 'happy'}]}/>}
    </AbsoluteFill>
  );
};
const S_OUTRO = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Glow x={540} y={900} r={640} a={0.2 * prog(t, OUTRO, 0.4)}/>
      <FollowOutro t={t} T={T_FOL}/>
      <Actor t={t} appear={T_FOL.at + 0.04} size={210} badge={1} ring={YEL} boil={0.4} trail={false} boops={[T_FOL.click + 0.04, T_FOL.handle]} path={[{t: 0, x: 540, y: 700}]}
        states={[{from: T_FOL.at, to: T_FOL.click, look: [540, 1170]}, {from: T_FOL.click, to: T_FOL.handle + 0.5, mood: 'happy'}, {from: T_FOL.handle + 0.5, to: END, look: [540, 1450]}]}/>
    </AbsoluteFill>
  );
};

const GAP_FROM = T.gap0 - 0.35, GAP_TO = T.so - 0.3;
const SCENES = [
  {from: 0, theme: 'brand', Comp: S_MAIN1},
  {from: GAP_FROM, theme: 'accent', enter: 'swap', Comp: S_GAP},
  {from: GAP_TO, theme: 'brand', enter: 'swap', Comp: S_MAIN2},
  {from: OUTRO, theme: 'brand', enter: 'swap', Comp: S_OUTRO},
];
// captions: light on navy, dark on the yellow chapter
const CAPS_T = CAPS.map((p, i) => ({...p, end: p.end ?? CAPS[i + 1]?.words[0].t}));
const CAPS_NAVY = CAPS_T.filter((p) => p.words[0].t < GAP_FROM || p.words[0].t >= GAP_TO);
const CAPS_YEL = CAPS_T.filter((p) => p.words[0].t >= GAP_FROM && p.words[0].t < GAP_TO);

const CUES = [
  ...stageCues(SCENES),
  c('click', T.pull), c('whoosh', T.pull + 0.05, 0.6), ...ticks(T.pull + 0.1, T.ry0 - 0.05, 22, 'out', 'tick_a', 0.45), c('success', T.ry0), c('pop_4', T.ry0 + 0.1),
  c('pop_1', T.who - 0.1), c('pop_2', T.cheap), c('pop_1', T.fees + 0.05), c('pop_2', T.legroom1 + 0.05), c('pop_3', T.complaints + 0.05), c('whoosh_soft', T.favourite - 0.2, 0.6), c('whoosh_soft', T.first - 0.2, 0.6), c('pop_2', T.founded), ...ticks(T.y1984 - 0.2, T.y1984 + 0.4, 8, 'out', 'tick_a', 0.35), c('pop_4', T.cheap), c('marker', T.flights, 0.5),
  c('whoosh_soft', T.genius - 0.25, 0.6), c('pop_3', T.michael - 0.1), c('pop_2', T.suggested - 0.1), c('pop_2', T.customer - 0.4),
  c('whoosh_soft', T.point - 0.2, 0.6), c('pop_4', T.doubles), c('pop_1', T.fees), c('pop_2', T.legroom1), c('pop_3', T.complaints), c('toggle', T.brand), c('success', T.brand + 0.25, 0.5),
  c('whoosh_soft', T.works - 0.2, 0.6), c('pop_3', T.favourite - 0.3), c('success', T.morePeople - 0.1, 0.6),
  c('click', T.paid - 0.3), c('whoosh_soft', T.paid - 0.2, 0.6), c('pop_1', T.gift - 0.15), c('pop_2', T.offers - 0.15), c('pop_3', T.offers + 0.15),
  c('success', T.clear, 0.4), c('success', T.functional, 0.4), c('success', T.safe, 0.4), c('marker', T.safe + 0.5, 0.5),
  c('whoosh_soft', T.test + 0.1, 0.6), c('click', T.land - 0.45), ...typing(T.land - 0.4, 'Ryanair doesn’t land.', 'Ryanair doesn’t land.'.length / 0.75, 0.5), ...typing(T.arrives - 0.15, 'It arrives.', 'It arrives.'.length / 0.5, 0.5),
  c('pop_3', T.cheapFlight), c('click', T.publish), c('success', T.publish + 0.05, 0.7),
  c('whoosh_soft', T.measure - 0.25, 0.6), c('click', T.bookings), c('toggle', T.bookings + 0.05), c('click', T.likes), c('strike', T.likes + 0.05), ...ticks(T.bookings - 0.2, T.bookings + 0.8, 10, 'out', 'tick_a', 0.35),
  c('whoosh_soft', T.because - 0.2, 0.6), c('strike', T.legroom + 0.2), c('pop_4', T.going - 0.4),
  ...typing(T.ryLast - 0.1, 'RYANAIR', 7 / 0.3, 0.6), c('send', T.teardown + 0.2), c('pop_3', T.teardown + 0.5), c('notify', T.teardown + 1.0, 0.7),
  ...ticks(T_FOL.fill + 0.07, T_FOL.fill + 0.47, 10, 'out', 'tick_a', 0.35), c('pop_3', T_FOL.button), c('whoosh_soft', T_FOL.cursorIn, 0.7),
  c('click', T_FOL.click), c('success', T_FOL.click + 0.06), c('pop_4', T_FOL.click + 0.2, 0.6), c('whoosh', T_FOL.handle, 0.6), c('marker', T_FOL.handle + 0.6, 0.6),
];

const Video = () => (
  <>
    <Stage scenes={SCENES}/>
    <Captions phrases={CAPS_NAVY} theme="dark"/>
    <Captions phrases={CAPS_YEL} theme="white"/>
    <Audio src={staticFile(META.voice)}/>
    <SoundLayer cues={CUES} music={MUSIC} voiceLufs={META.voiceLufs}/>
  </>
);

registerRoot(() => <Composition id="Reel" component={Video} durationInFrames={Math.round(END * 30)} fps={30} width={1080} height={1920}/>);
