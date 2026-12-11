// Shared pieces for the two-part Beyond the Clicks "Explore Uganda" reel (celebs + UGC).
// Palette: Uganda's own colours (black / yellow / red) plus a forest green for the land. Motion helpers come from the
// Uganda Airlines kit (same series, same feel).
import React from 'react';
import {Img, staticFile} from 'remotion';
import {geoMercator, geoPath} from 'd3-geo';
import {feature} from 'topojson-client';
import WORLD from 'world-atlas/countries-110m.json';
export * from '../btc-uganda-airlines-takedown/ua-kit.jsx';
import {INK, GOLD, RED, spr, BOUNCY, SANS, MONO, hexA, clamp, lerp} from '../btc-uganda-airlines-takedown/ua-kit.jsx';

export const GREEN = '#1E7A4C';
export const P = 'projects/btc-explore-uganda-celebs/img/';
// photos already in the repo (credits: SOURCES.md)
export const PHOTO = {
  rolexStall: 'projects/uganda-airlines-01/photos/01-rolex-chapati-shop.jpg',
  rolexEgg: 'projects/uganda-airlines-01/photos/02-changing-the-rolex-egg-1.jpg',
  gorillaEyes: 'projects/uganda-airlines-01/photos/10-mountain-gorilla-toddler-of-the-nkuringo.jpg',
  gorilla: 'projects/uganda-airlines-10/hero/gorila-de-monta-a-gorilla-beringei-berin-6.jpg',
  falls: 'projects/uganda-airlines-10/hero/murchison-falls-uganda-01-jpg.jpg',
  rafting: 'projects/uganda-airlines-10/hero/rafters-on-an-island-in-the-river-nile-jinja-ugand.jpg',
  nile: 'projects/uganda-airlines-10/hero/river-nile-jinja-uganda-jpg.jpg',
  market: 'projects/uganda-airlines-10/hero/kireka-sunday-market-01-jpg-0.jpg',
  cassava: 'projects/uganda-airlines-10/hero/woman-in-the-market-selling-cassava-jpg-2.jpg',
  drummers: 'projects/uganda-airlines-12/photos/drummers.jpg',
  bodas: 'projects/uganda-airlines-12/photos/bodas.jpg',
  kampala: 'projects/uganda-airlines-10/hero/taxis-on-kampala-road-jpg-2.jpg',
  ghetto: P + 'ghetto-kids.jpg',
};

// Uganda's outline (Natural Earth via world-atlas), fitted to a box
const UG = feature(WORLD, WORLD.objects.countries).features.find((f) => f.id === '800');
export const UgandaShape = ({w = 400, h = 400, fill = GOLD, stroke = INK, sw = 6, style}) => {
  const proj = geoMercator().fitExtent([[sw, sw], [w - sw, h - sw]], UG);
  return <svg width={w} height={h} style={{display: 'block', overflow: 'visible', ...style}}><path d={geoPath(proj)(UG)} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round"/></svg>;
};

export const Photo = ({src, pos = '50% 50%', style, blur = 0}) => (
  <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, display: 'block', filter: blur ? `blur(${blur}px)` : undefined, ...style}}/>
);

// a phone: black bezel, rounded screen, notch
export const Phone = ({w = 420, children, style, rec = false, t = 0}) => {
  const h = w * 2.05;
  return (
    <div style={{position: 'relative', width: w, height: h, borderRadius: w * 0.14, background: '#0E1011', padding: w * 0.035, boxSizing: 'border-box', boxShadow: '0 40px 80px rgba(19,23,24,.35), inset 0 0 0 3px #3A3F44', ...style}}>
      <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: w * 0.11, overflow: 'hidden', background: '#1B1F22'}}>
        {children}
        <div style={{position: 'absolute', left: '50%', top: w * 0.03, width: w * 0.3, height: w * 0.075, borderRadius: 999, background: '#0E1011', transform: 'translateX(-50%)'}}/>
        {rec && <div style={{position: 'absolute', left: w * 0.06, top: w * 0.13, display: 'flex', alignItems: 'center', gap: 8, padding: '5px 12px', borderRadius: 999, background: 'rgba(0,0,0,.55)', font: `800 ${w * 0.045}px ${MONO}`, color: 'white', letterSpacing: 2}}>
          <div style={{width: w * 0.035, height: w * 0.035, borderRadius: '50%', background: RED, opacity: Math.floor(t * 2.5) % 2 ? 0.35 : 1}}/>REC</div>}
      </div>
    </div>
  );
};

// "Shs" counter
export const shs = (v) => (v >= 1e9 ? `${(v / 1e9).toFixed(2)} bn` : v >= 1e6 ? `${Math.round(v / 1e6)} m` : `${Math.round(v).toLocaleString('en-GB')}`);

export const Pin = ({x, y, color = RED, size = 34, t = 0, pulse = false}) => (
  <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: '50%', background: color, border: `${size * 0.18}px solid white`,
    boxShadow: pulse ? `0 0 0 ${8 + Math.sin(t * 5) * 5}px ${hexA(color, 0.35)}, 0 6px 14px rgba(19,23,24,.3)` : '0 6px 14px rgba(19,23,24,.3)'}}/>
);

// a sticker label that springs in
export const Sticker = ({t, at, x, y, rot = -4, bg = GOLD, color = INK, size = 44, children, until = 1e9, center = false, border = INK}) => {
  if (t < at || t >= until) return null;
  const s = spr(t, at, BOUNCY);
  return <div style={{position: 'absolute', left: x, top: y, transform: `${center ? 'translate(-50%, -50%) ' : ''}rotate(${rot}deg) scale(${s})`, padding: '12px 26px', borderRadius: 20, background: bg, color,
    border: `5px solid ${border}`, font: `900 ${size}px ${SANS}`, letterSpacing: -0.5, whiteSpace: 'nowrap', boxShadow: '0 18px 38px rgba(19,23,24,.28)', zIndex: 18}}>{children}</div>;
};
export {clamp, lerp};
