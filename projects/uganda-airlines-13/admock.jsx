// v13: test-matrix creatives (3 creatives × 3 messages per audience). Concept ad mockups for the two Uganda Airlines campaigns (shared by mockups.jsx stills and the reel). v10: hi-res heroes,
// cleaner layout (no internal labels on the ad), serif accent line, flag stripe, one slogan: "Fly the Crane to the Pearl of Africa".
// Photos: Wikimedia Commons (credits in public/projects/uganda-airlines-10/hero/CREDITS.md); the home image is AI-generated (see SOURCES.md).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS, SERIF, MONO} from '../../kit/kit.jsx';

const INK = '#131718', RED = '#E91D26', GOLD = '#FFD42A';
const LOGO = 'logos/uganda-airlines.svg', TAIL = 'logos/uganda-airlines-tail.svg';
const H = (f) => `projects/uganda-airlines-10/hero/${f}`;

export const CAMPAIGNS = {
  tourist: {img: H('gorila-de-monta-a-gorilla-beringei-berin-5.jpg'), pos: '38% 45%', wide: H('gorila-de-monta-a-gorilla-beringei-berin-5.jpg'), widePos: '50% 42%', wideFlip: true,
    head: ['The best part', 'of this flight', 'starts when you land.'], em: 2, sub: 'Mountain gorillas · Bwindi, Uganda', cta: 'Fly direct from London'},
  home: {img: H('ai-home-dinner.png'), pos: '50% 60%', wide: H('ai-home-dinner.png'), widePos: '50% 66%',
    head: ['Some flights', 'take you places.', 'This one takes you home.'], em: 2, sub: 'London Gatwick to Entebbe · Nonstop', cta: 'Book your way home'},
};
const Logo = ({w}) => <Img src={staticFile(LOGO)} style={{width: w, height: w * 102.4 / 439.5, display: 'block'}}/>;
const Tail = ({h}) => <Img src={staticFile(TAIL)} style={{height: h, width: h * 94 / 80, display: 'block'}}/>;
export const Stripe = ({h, style}) => (
  <div style={{display: 'flex', height: h, ...style}}>{[INK, GOLD, RED, INK, GOLD, RED].map((c, i) => <div key={i} style={{flex: 1, background: c}}/>)}</div>
);

// one ad, laid out for any size (feed 4:5, story 9:16, banner 3:1)
export const AdMock = ({kind = 'tourist', w = 1080, h = 1350, scale = 1, headP = 1, zoom = 1, img, imgPos, head, em, sub, cta, tag}) => {
  const c0 = CAMPAIGNS[kind];
  const c = {...c0, head: head ?? c0.head, em: em ?? c0.em, sub: sub ?? c0.sub, cta: cta ?? c0.cta};
  const wide = w / h > 2;
  const tall = h > w * 1.45;
  const u = Math.min(w, h * (wide ? 1.6 : 0.8)) / 1080 * scale;   // type scale
  const total = c.head.join(' ').length;
  let left = Math.round(total * headP);
  const lines = c.head.map((l) => { const s = l.slice(0, Math.max(0, left)); left -= l.length + 1; return s; });
  return (
    <div style={{position: 'relative', width: w, height: h, overflow: 'hidden', background: INK, fontFamily: SANS}}>
      <Img src={staticFile(img ?? (wide ? c.wide : c.img))} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: imgPos ?? (wide ? c.widePos : c.pos), transform: `scale(${zoom})${wide && c.wideFlip && !img ? ' scaleX(-1)' : ''}`}}/>
      <div style={{position: 'absolute', inset: 0, background: wide
        ? 'linear-gradient(90deg, rgba(10,12,14,.86) 0%, rgba(10,12,14,.55) 40%, rgba(10,12,14,0) 72%)'
        : 'linear-gradient(180deg, rgba(10,12,14,.45) 0%, rgba(10,12,14,0) 22%, rgba(10,12,14,0) 42%, rgba(10,12,14,.9) 100%)'}}/>
      {/* logo chip */}
      <div style={{position: 'absolute', left: 44 * u, top: 44 * u, padding: `${14 * u}px ${20 * u}px`, borderRadius: 16 * u, background: 'white', boxShadow: '0 10px 30px rgba(0,0,0,.25)'}}><Logo w={260 * u}/></div>
      {/* headline block */}
      <div style={{position: 'absolute', left: 52 * u, right: wide ? '40%' : 52 * u, bottom: wide ? 'auto' : (tall ? 360 : 200) * u, top: wide ? '20%' : 'auto'}}>
        <div style={{font: `900 ${(wide ? 84 : 92) * u}px/0.98 ${SANS}`, color: 'white', letterSpacing: -3 * u, textShadow: '0 6px 30px rgba(0,0,0,.35)'}}>
          {lines.map((l, i) => <div key={i} style={{minHeight: (wide ? 84 : 92) * u, ...(i === c.em ? {font: `italic 400 ${(wide ? 92 : 102) * u}px/0.98 ${SERIF}`, letterSpacing: -2 * u, color: GOLD} : {})}}>{l}</div>)}
        </div>
        <div style={{marginTop: 26 * u, font: `600 ${30 * u}px ${SANS}`, color: 'rgba(255,255,255,.92)', letterSpacing: 0.2 * u}}>{c.sub}</div>
      </div>
      {tall && <div style={{position: 'absolute', left: 52 * u, right: 52 * u, bottom: 200 * u, display: 'flex', gap: 12 * u, flexWrap: 'wrap'}}>
        {['London Gatwick → Entebbe', 'Nonstop'].map((x) => <div key={x} style={{padding: `${8 * u}px ${18 * u}px`, borderRadius: 999, border: `${3 * u}px solid rgba(255,255,255,.85)`, color: 'white', font: `800 ${24 * u}px ${SANS}`}}>{x}</div>)}
      </div>}
      {/* footer: one slogan + CTA */}
      <div style={{position: 'absolute', left: 52 * u, right: 52 * u, bottom: 64 * u, display: 'flex', alignItems: 'center', justifyContent: wide ? 'flex-start' : 'space-between', gap: 30 * u}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14 * u}}>
          <Tail h={46 * u}/>
          <div style={{font: `italic 400 ${36 * u}px ${SERIF}`, color: 'white'}}>Fly the Crane to the Pearl of Africa</div>
        </div>
        <div style={{padding: `${16 * u}px ${30 * u}px`, borderRadius: 999, background: GOLD, color: INK, font: `900 ${26 * u}px ${SANS}`, whiteSpace: 'nowrap', boxShadow: '0 10px 24px rgba(0,0,0,.3)'}}>{c.cta} →</div>
      </div>
      <Stripe h={14 * u} style={{position: 'absolute', left: 0, right: 0, bottom: 0}}/>
      <div style={{position: 'absolute', right: 20 * u, bottom: 24 * u, font: `600 ${12 * u}px ${MONO}`, color: 'rgba(255,255,255,.5)'}}>CONCEPT · NOT A REAL AD</div>
      {tag && <div style={{position: 'absolute', right: 44 * u, top: 50 * u, padding: `${8 * u}px ${16 * u}px`, borderRadius: 999, background: 'rgba(0,0,0,.55)', font: `800 ${22 * u}px ${MONO}`, color: 'white', letterSpacing: 2 * u}}>{tag}</div>}
    </div>
  );
};

// ---------- the test matrix (v13): 3 creatives × 3 messages per audience ----------
const P = (f) => `projects/${f}`;
export const MATRIX = {
  tourist: {
    creatives: [
      {id: 'T1', name: 'Gorillas', img: P('uganda-airlines-10/hero/gorila-de-monta-a-gorilla-beringei-berin-5.jpg'), pos: '38% 45%', sub: 'Mountain gorillas · Bwindi, Uganda'},
      {id: 'T2', name: 'The Nile', img: P('uganda-airlines-10/hero/murchison-falls-52292-jpg.jpg'), pos: '50% 50%', sub: 'The Nile · Murchison Falls, Uganda'},
      {id: 'T3', name: 'Kampala at night', img: P('uganda-airlines-10/hero/kampala-luwum-st-jpg-0.jpg'), pos: '55% 50%', sub: 'Kampala, after dark'},
    ],
    messages: [
      {id: 'A', name: 'The best part…', head: ['The best part', 'of this flight', 'starts when you land.'], em: 2},
      {id: 'B', name: 'The locals…', head: ['The locals have', 'been expecting you.'], em: 1},
      {id: 'C', name: 'Nonstop…', head: ['Nonstop from London', 'to the Pearl of Africa.'], em: 1},
    ],
    cta: 'Fly direct from London',
  },
  home: {
    creatives: [
      {id: 'H1', name: 'The roadside rolex', img: P('uganda-airlines-01/photos/02-changing-the-rolex-egg-1.jpg'), pos: '50% 45%', sub: 'The roadside rolex · Kampala'},
      {id: 'H2', name: 'Mum’s table', img: P('uganda-airlines-10/hero/ai-home-dinner.png'), pos: '50% 60%', sub: 'Your seat is still at the table.'},
      {id: 'H3', name: 'The streets', img: P('uganda-airlines-12/photos/bodas.jpg'), pos: '50% 50%', sub: 'The streets we grew up on · Kampala'},
    ],
    messages: [
      {id: 'A', name: 'Some flights…', head: ['Some flights', 'take you places.', 'This one takes you home.'], em: 2},
      {id: 'B', name: 'Home misses you', head: ['Home misses', 'you too.'], em: 1},
      {id: 'C', name: 'This December', head: ['This December,', 'go home.'], em: 1},
    ],
    cta: 'Book your way home',
  },
};
export const MatrixAd = ({kind, ci, mi, w = 1080, h = 1350, headP = 1, tag}) => {
  const m = MATRIX[kind], cr = m.creatives[ci], ms = m.messages[mi];
  return <AdMock kind={kind} w={w} h={h} headP={headP} img={cr.img} imgPos={cr.pos} head={ms.head} em={ms.em} sub={cr.sub} cta={m.cta} tag={tag}/>;
};
