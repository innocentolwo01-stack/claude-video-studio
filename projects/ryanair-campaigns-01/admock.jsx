// Concept ads for the two Ryanair test matrices (3 creatives × 3 messages per audience). Shared by matrix.jsx stills and the reel.
// Not real Ryanair ads: every one is labelled "CONCEPT · NOT A REAL AD". Logo: the real Ryanair harp (Simple Icons, CC0; public/logos/SOURCES.md).
// Photos: Wikimedia Commons (credits in public/projects/ryanair-campaigns-01/photos/CREDITS.md).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS, SERIF, MONO} from '../../kit/kit.jsx';

const INK = '#0B1430', NAVY = '#073590', GOLD = '#F1C933';
const PH = (f) => `projects/ryanair-campaigns-01/photos/${f}`;
const Harp = ({s, color = GOLD}) => (
  <div style={{width: s, height: s, background: color, WebkitMaskImage: `url(${staticFile('logos/ryanair.svg')})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center'}}/>
);

// one ad (feed 4:5 by default)
export const AdMock = ({w = 1080, h = 1350, scale = 1, headP = 1, img, imgPos = '50% 50%', head, em = 1, sub, cta, tag}) => {
  const u = Math.min(w, h * 0.8) / 1080 * scale;
  const total = head.join(' ').length;
  let left = Math.round(total * headP);
  const lines = head.map((l) => { const s = l.slice(0, Math.max(0, left)); left -= l.length + 1; return s; });
  return (
    <div style={{position: 'relative', width: w, height: h, overflow: 'hidden', background: INK, fontFamily: SANS}}>
      <Img src={staticFile(img)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: imgPos}}/>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(7,20,60,.45) 0%, rgba(7,20,60,0) 24%, rgba(7,20,60,0) 44%, rgba(7,20,60,.92) 100%)'}}/>
      {/* logo chip: the real harp on Ryanair navy */}
      <div style={{position: 'absolute', left: 44 * u, top: 44 * u, width: 104 * u, height: 104 * u, borderRadius: 26 * u, background: NAVY, display: 'grid', placeItems: 'center', boxShadow: '0 10px 30px rgba(0,0,0,.3)'}}><Harp s={70 * u}/></div>
      <div style={{position: 'absolute', left: 52 * u, right: 52 * u, bottom: 210 * u}}>
        <div style={{font: `900 ${96 * u}px/0.98 ${SANS}`, color: 'white', letterSpacing: -3 * u, textShadow: '0 6px 30px rgba(0,0,0,.35)'}}>
          {lines.map((l, i) => <div key={i} style={{minHeight: 96 * u, ...(i === em ? {font: `italic 400 ${106 * u}px/0.98 ${SERIF}`, letterSpacing: -2 * u, color: GOLD} : {})}}>{l}</div>)}
        </div>
        <div style={{marginTop: 26 * u, font: `600 ${30 * u}px ${SANS}`, color: 'rgba(255,255,255,.92)'}}>{sub}</div>
      </div>
      <div style={{position: 'absolute', left: 52 * u, right: 52 * u, bottom: 70 * u, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 30 * u}}>
        <div style={{font: `italic 400 ${40 * u}px ${SERIF}`, color: 'white'}}>More of Europe.</div>
        <div style={{padding: `${16 * u}px ${30 * u}px`, borderRadius: 999, background: GOLD, color: NAVY, font: `900 ${26 * u}px ${SANS}`, whiteSpace: 'nowrap', boxShadow: '0 10px 24px rgba(0,0,0,.3)'}}>{cta} →</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 14 * u, background: GOLD}}/>
      <div style={{position: 'absolute', right: 20 * u, bottom: 24 * u, font: `600 ${12 * u}px ${MONO}`, color: 'rgba(255,255,255,.55)'}}>CONCEPT · NOT A REAL AD</div>
      {tag && <div style={{position: 'absolute', right: 44 * u, top: 50 * u, padding: `${8 * u}px ${16 * u}px`, borderRadius: 999, background: 'rgba(0,0,0,.55)', font: `800 ${22 * u}px ${MONO}`, color: 'white', letterSpacing: 2 * u}}>{tag}</div>}
    </div>
  );
};

// ---------- the test matrices: 'tourist' = empty nesters, 'home' = young families ----------
export const MATRIX = {
  tourist: {
    creatives: [
      {id: 'N1', name: 'Sunset in Zadar', place: 'Zadar', img: PH('zadar.jpg'), pos: '50% 60%', sub: 'Zadar, Croatia · sunset at the Sea Organ'},
      {id: 'N2', name: 'Lunch in Bologna', place: 'Bologna', img: PH('bologna-lunch.jpg'), pos: '50% 50%', sub: 'Bologna, Italy · a long lunch'},
      {id: 'N3', name: 'A boat off Chania', place: 'Chania', img: PH('chania-boat.jpg'), pos: '50% 55%', sub: 'Chania, Crete · the old harbour'},
    ],
    messages: [
      {id: 'A', head: (p) => ['You’ve done Paris.', `Now try ${p}.`], em: 1},
      {id: 'B', head: () => ['Somewhere new,', 'by lunchtime.'], em: 1},
      {id: 'C', head: () => ['The Europe the', 'stag dos haven’t found.'], em: 1},
    ],
    cta: 'Find somewhere new',
  },
  home: {
    creatives: [
      {id: 'F1', name: 'A beach in Málaga', img: PH('malaga-beach.jpg'), pos: '50% 60%', sub: 'Málaga, Spain · La Malagueta'},
      {id: 'F2', name: 'A pool in Mallorca', img: PH('mallorca-pool.jpg'), pos: '50% 55%', sub: 'Mallorca, Spain'},
      {id: 'F3', name: 'Gelato in Pisa', img: PH('gelato.jpg'), pos: '50% 50%', sub: 'Pisa, Italy · gelato o’clock'},
    ],
    messages: [
      {id: 'A', head: () => ['Over before the', 'snacks run out.'], em: 1},
      {id: 'B', head: () => ['Shorter flight.', 'Longer holiday.'], em: 1},
      {id: 'C', head: () => ['Beach by', 'lunchtime.'], em: 1},
    ],
    cta: 'Find your beach',
  },
};
export const MatrixAd = ({kind, ci, mi, w = 1080, h = 1350, headP = 1, tag}) => {
  const m = MATRIX[kind], cr = m.creatives[ci], ms = m.messages[mi];
  return <AdMock w={w} h={h} headP={headP} img={cr.img} imgPos={cr.pos} head={ms.head(cr.place)} em={ms.em} sub={cr.sub} cta={m.cta} tag={tag}/>;
};
