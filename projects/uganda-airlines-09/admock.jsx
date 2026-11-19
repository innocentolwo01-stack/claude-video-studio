// Concept ad mockup component (shared by mockups.jsx stills and the reel).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {SANS, SERIF, MONO} from '../../kit/kit.jsx';

const INK = '#131718', RED = '#E91D26', GOLD = '#FFD42A';
const LOGO = 'logos/uganda-airlines.svg', TAIL = 'logos/uganda-airlines-tail.svg';
const GORILLA = 'projects/uganda-airlines-01/photos/10-mountain-gorilla-toddler-of-the-nkuringo.jpg';
const SUNSET = 'projects/uganda-airlines-03/photos/06-kampala-sunset-20221101.jpg';

export const CAMPAIGNS = {
  tourist: {img: GORILLA, pos: '50% 30%', kicker: 'CAMPAIGN 1 · TOURISTS', head: ['The locals have', 'been expecting you.'], sub: 'Mountain gorillas · Bwindi, Uganda', cta: 'Fly direct from London', accent: GOLD},
  home: {img: SUNSET, pos: '50% 55%', kicker: 'CAMPAIGN 2 · UGANDANS ABROAD', head: ['Home misses', 'you too.'], sub: 'Kampala at golden hour', cta: 'Book your way home', accent: GOLD},
};
const Logo = ({w}) => <Img src={staticFile(LOGO)} style={{width: w, height: w * 102.4 / 439.5, display: 'block'}}/>;
const Tail = ({h}) => <Img src={staticFile(TAIL)} style={{height: h, width: h * 94 / 80, display: 'block'}}/>;

// one ad, laid out for any size (feed 4:5, story 9:16, banner 3:1)
export const AdMock = ({kind = 'tourist', w = 1080, h = 1350, scale = 1, headP = 1}) => {
  const c = CAMPAIGNS[kind];
  const wide = w / h > 2;
  const u = Math.min(w, h * (wide ? 1.6 : 0.8)) / 1080 * scale;   // type scale
  const headChars = Math.round((c.head.join(' ').length) * headP);
  let left = headChars;
  const lines = c.head.map((l) => { const s = l.slice(0, Math.max(0, left)); left -= l.length + 1; return s; });
  return (
    <div style={{position: 'relative', width: w, height: h, overflow: 'hidden', background: INK, fontFamily: SANS}}>
      <Img src={staticFile(c.img)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: wide ? '50% 40%' : c.pos}}/>
      <div style={{position: 'absolute', inset: 0, background: wide
        ? 'linear-gradient(90deg, rgba(10,12,14,.82) 0%, rgba(10,12,14,.55) 38%, rgba(10,12,14,0) 70%)'
        : 'linear-gradient(180deg, rgba(10,12,14,.35) 0%, rgba(10,12,14,0) 30%, rgba(10,12,14,0) 45%, rgba(10,12,14,.88) 100%)'}}/>
      {/* logo chip */}
      <div style={{position: 'absolute', left: 40 * u, top: 40 * u, padding: `${14 * u}px ${22 * u}px`, borderRadius: 18 * u, background: 'white', boxShadow: '0 10px 30px rgba(0,0,0,.25)'}}><Logo w={300 * u}/></div>
      <div style={{position: 'absolute', right: 40 * u, top: 48 * u, padding: `${8 * u}px ${16 * u}px`, borderRadius: 999, background: 'rgba(0,0,0,.45)', font: `700 ${18 * u}px ${MONO}`, color: 'white', letterSpacing: 2 * u}}>{c.kicker}</div>
      {/* headline block */}
      <div style={{position: 'absolute', left: 48 * u, right: wide ? '42%' : 48 * u, bottom: wide ? 'auto' : (h > w * 1.5 ? 330 : 220) * u, top: wide ? '22%' : 'auto'}}>
        <div style={{font: `900 ${(wide ? 96 : 104) * u}px/0.98 ${SANS}`, color: 'white', letterSpacing: -4 * u, textShadow: '0 6px 30px rgba(0,0,0,.35)'}}>
          {lines.map((l, i) => <div key={i} style={{minHeight: (wide ? 94 : 102) * u}}>{l}</div>)}
        </div>
        <div style={{marginTop: 22 * u, display: 'inline-block', padding: `${6 * u}px ${14 * u}px`, background: c.accent, color: INK, font: `800 ${26 * u}px ${SANS}`, borderRadius: 8 * u}}>{c.sub}</div>
      </div>
      {/* footer: one slogan + CTA */}
      <div style={{position: 'absolute', left: 48 * u, right: 48 * u, bottom: 48 * u, display: 'flex', alignItems: 'center', justifyContent: wide ? 'flex-start' : 'space-between', gap: 24 * u}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14 * u}}>
          <Tail h={48 * u}/>
          <div style={{font: `italic 400 ${38 * u}px ${SERIF}`, color: 'white'}}>Fly the Crane to the Pearl of Africa</div>
        </div>
        <div style={{padding: `${16 * u}px ${28 * u}px`, borderRadius: 999, background: c.accent, color: INK, font: `900 ${26 * u}px ${SANS}`, whiteSpace: 'nowrap', boxShadow: '0 10px 24px rgba(0,0,0,.3)'}}>{c.cta} →</div>
      </div>
      {h > w * 1.5 && <div style={{position: 'absolute', left: 48 * u, right: 48 * u, bottom: 170 * u, display: 'flex', gap: 12 * u, flexWrap: 'wrap'}}>
        {['London', 'Mumbai', 'Johannesburg', 'Lagos'].map((x) => <div key={x} style={{padding: `${8 * u}px ${16 * u}px`, borderRadius: 999, border: `${3 * u}px solid white`, color: 'white', font: `800 ${24 * u}px ${SANS}`}}>Direct from {x}</div>)}
      </div>}
      <div style={{position: 'absolute', right: 20 * u, bottom: 12 * u, font: `600 ${12 * u}px ${MONO}`, color: 'rgba(255,255,255,.5)'}}>CONCEPT · NOT A REAL AD</div>
    </div>
  );
};

