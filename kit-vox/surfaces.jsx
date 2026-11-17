// Paper surfaces: background field, torn cards, tape, halftone, stamps, newsprint. All deterministic from t.
import React from 'react';
import {AbsoluteFill, continueRender, delayRender, staticFile} from 'remotion';
import {onTwos, stepProg, popStep, rng, boil, FONTS_VOX, INK} from './tokens.js';

// ---------- fonts (Anton, Caveat Brush; Manrope comes from the studio fonts) ----------
const FONTS = [['Anton', 'fonts/vox/Anton.woff2'], ['Caveat Brush', 'fonts/vox/CaveatBrush.woff2'], ['Manrope', 'fonts/Manrope-Variable.ttf', '200 800']];
if (typeof window !== 'undefined' && typeof FontFace !== 'undefined' && !window.__voxFonts) {
  window.__voxFonts = true;
  const h = delayRender('vox fonts');
  Promise.all(FONTS.map(([fam, file, weight = '400']) => new FontFace(fam, `url(${staticFile(file)})`, {weight}).load().then((f) => document.fonts.add(f))))
    .then(() => continueRender(h)).catch((e) => { console.error(e); continueRender(h); });
}

// ---------- grain + halftone overlays ----------
const Grain = ({t, opacity = 0.18, id = 'g'}) => {
  const seed = Math.floor(onTwos(t) * 15) % 7;
  return (
    <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, mixBlendMode: 'multiply', opacity, pointerEvents: 'none'}}>
      <filter id={`${id}${seed}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={seed}/><feColorMatrix type="saturate" values="0"/></filter>
      <rect width="100%" height="100%" filter={`url(#${id}${seed})`}/>
    </svg>
  );
};

export const Halftone = ({x = 0, y = 0, w = 1080, h = 1920, size = 14, color = INK, opacity = 0.12, angle = 20, fade = true}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity, pointerEvents: 'none', transform: `rotate(${angle}deg)`, transformOrigin: 'center',
    backgroundImage: `radial-gradient(circle, ${color} ${size * 0.22}px, transparent ${size * 0.26}px)`, backgroundSize: `${size}px ${size}px`,
    WebkitMaskImage: fade ? 'radial-gradient(ellipse at 30% 30%, #000 0%, transparent 70%)' : undefined}}/>
);

// Brand-coloured paper field with grain, halftone corner and edge vignette.
export const PaperBg = ({t = 0, color, grain = 1, halftone = 1, vignette = 1}) => (
  <AbsoluteFill style={{background: color, overflow: 'hidden'}}>
    {halftone > 0 && <Halftone opacity={0.22 * halftone} size={16}/>}
    {halftone > 0 && <Halftone x={300} y={900} w={1100} h={1200} angle={-15} opacity={0.14 * halftone} size={22}/>}
    {grain > 0 && <Grain t={t} opacity={0.22 * grain}/>}
    {vignette > 0 && <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,.35) 100%)', opacity: vignette}}/>}
  </AbsoluteFill>
);

// ---------- torn edge geometry ----------
// Polygon points around a w×h rect with jagged edges; amp = tear depth in px.
export const tornPolygon = (w, h, seed = 1, amp = 15, step = 13) => {
  const r = rng(seed);
  const pts = [];
  const j = () => (r() - 0.5) * 2 * amp;
  for (let x = 0; x <= w; x += step) pts.push([x, Math.abs(j()) * 0.8]);
  for (let y = 0; y <= h; y += step) pts.push([w - Math.abs(j()) * 0.8, y]);
  for (let x = w; x >= 0; x -= step) pts.push([x, h - Math.abs(j()) * 0.8]);
  for (let y = h; y >= 0; y -= step) pts.push([Math.abs(j()) * 0.8, y]);
  return 'polygon(' + pts.map(([px, py]) => `${px.toFixed(1)}px ${py.toFixed(1)}px`).join(',') + ')';
};

// Entrance: slides 60px + pops in on twos. Returns {transform, opacity}.
export const paperIn = (t, at, {dx = 0, dy = 60, rot = 0, dur = 0.33} = {}) => {
  if (at === undefined) return {};
  const p = stepProg(t, at, dur);
  return {opacity: p > 0 ? 1 : 0, transform: `translate(${(1 - p) * dx}px, ${(1 - p) * dy}px) rotate(${rot * (1 - p)}deg) scale(${p > 0 ? 0.94 + 0.06 * p : 1})`};
};

export const TornCard = ({t = 0, at, x, y, w, h, color = '#FBF7EE', rotate = 0, tape = false, seed = 1, shadow = true, jitter = 0.6, children, style}) => {
  const clip = tornPolygon(w, h, seed);
  const [bx, by, br] = boil(t, seed, jitter);
  const inn = paperIn(t, at);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...inn, transform: `${inn.transform ?? ''} translate(${bx}px, ${by}px) rotate(${rotate + br}deg)`, ...style}}>
      {shadow && <div style={{position: 'absolute', inset: 0, transform: 'translate(10px, 12px)', background: 'rgba(17,17,17,.28)', clipPath: clip}}/>}
      <div style={{position: 'absolute', inset: 0, background: color, clipPath: clip, overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(0,0,0,.05) 1px, transparent 1.4px)', backgroundSize: '6px 6px'}}/>
        <div style={{position: 'relative', width: '100%', height: '100%'}}>{children}</div>
      </div>
      {tape && <Tape x={w / 2 - 70} y={-22} w={140} rotate={-4 + (seed % 5)}/>}
    </div>
  );
};

export const Tape = ({x, y, w = 140, h = 44, rotate = -4, color = 'rgba(242, 232, 200, .78)'}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: color, transform: `rotate(${rotate}deg)`,
    clipPath: tornPolygon(w, h, Math.round(w + h), 3, 7), boxShadow: '0 2px 4px rgba(0,0,0,.12)'}}/>
);

export const Stamp = ({t = 0, at = 0, x, y, text, color = '#B8312A', rotate = -8, size = 64}) => {
  const s = popStep(t, at, 0.2);
  if (!s) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rotate}deg) scale(${s === 1 ? 1 : 1.6 - 0.6 * s})`,
      padding: '8px 26px', border: `6px solid ${color}`, borderRadius: 10, color, font: `400 ${size}px ${FONTS_VOX.display}`, letterSpacing: 3, opacity: 0.9,
      WebkitMaskImage: 'radial-gradient(circle at 30% 40%, #000 60%, rgba(0,0,0,.55) 100%)', whiteSpace: 'nowrap'}}>{text}</div>
  );
};

// Procedural newsprint clipping: grey columns of fake text lines.
export const NewsprintClip = ({t = 0, at, x, y, w, h, rotate = 3, seed = 3, headline}) => {
  const r = rng(seed);
  const cols = 2, lines = Math.floor((h - (headline ? 90 : 30)) / 22);
  return (
    <TornCard t={t} at={at} x={x} y={y} w={w} h={h} color="#EDE8DC" rotate={rotate} seed={seed}>
      <div style={{padding: '24px 22px'}}>
        {headline && <div style={{font: `400 46px/1 ${FONTS_VOX.display}`, color: '#222', marginBottom: 14}}>{headline}</div>}
        <div style={{display: 'flex', gap: 16}}>
          {Array.from({length: cols}, (_, c) => (
            <div key={c} style={{flex: 1}}>
              {Array.from({length: lines}, (_, i) => <div key={i} style={{height: 9, marginBottom: 13, background: '#8E8A80', opacity: 0.55, width: `${70 + r() * 30}%`}}/>)}
            </div>
          ))}
        </div>
      </div>
    </TornCard>
  );
};
