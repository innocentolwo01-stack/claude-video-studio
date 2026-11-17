// Type: tape headlines (auto-fit), subheads, hand-drawn marker notes.
import React from 'react';
import {stepProg, popStep, clamp, FONTS_VOX, INK} from './tokens.js';
import {tornPolygon} from './surfaces.jsx';

// Width of text in px for a CSS font string (falls back to a char estimate outside the browser).
let _ctx;
export const measure = (text, font) => {
  if (typeof document === 'undefined') return text.length * parseFloat(font.match(/(\d+)px/)?.[1] ?? 40) * 0.5;
  _ctx = _ctx ?? document.createElement('canvas').getContext('2d');
  _ctx.font = font;
  return _ctx.measureText(text).width;
};

// Split into lines that fit maxW at `size`, shrinking size down to `min` first.
export const fitLines = (lines, maxW, size, min = 56, family = FONTS_VOX.display) => {
  const font = (s) => `400 ${s}px ${family}`;
  const widest = (ls, s) => Math.max(...ls.map((l) => measure(l, font(s))));
  let s = size;
  while (s > min && widest(lines, s) > maxW) s -= 2;
  if (widest(lines, s) <= maxW) return {lines, size: s};
  // still too wide at min size: wrap words greedily
  const out = [];
  for (const l of lines) {
    let cur = '';
    for (const w of l.split(' ')) {
      const next = cur ? `${cur} ${w}` : w;
      if (cur && measure(next, font(s)) > maxW) { out.push(cur); cur = w; } else cur = next;
    }
    out.push(cur);
  }
  return {lines: out, size: s};
};

const PAD_X = 34;

export const TapeHeadline = ({t, at = 0, lines, x = 540, y, maxW = 920, color = '#F2C230', ink = INK, size = 110, rotate = -2, stagger = 0.13, align = 'center', seed = 4}) => {
  const fit = fitLines(lines, maxW - PAD_X * 2, size);
  const lh = fit.size * 1.12;
  return (
    <div style={{position: 'absolute', left: 0, top: y, width: 1080, transform: `rotate(${rotate}deg)`, transformOrigin: `${x}px 0px`}}>
      {fit.lines.map((l, i) => {
        const p = stepProg(t, at + i * stagger, 0.27);
        if (p <= 0) return null;
        const w = Math.min(maxW, measure(l, `400 ${fit.size}px ${FONTS_VOX.display}`) + PAD_X * 2);
        const h = lh + 18;
        const left = align === 'center' ? x - w / 2 : x;
        const off = (i % 2 ? 1 : -1) * 14;
        return (
          <div key={i} style={{position: 'absolute', left: left + off, top: i * (h - 6), width: w, height: h,
            transform: `translateX(${(1 - p) * (i % 2 ? 120 : -120)}px) rotate(${(i % 2 ? 1.2 : -1.2) * (1 - p * 0.5)}deg)`}}>
            <div style={{position: 'absolute', inset: 0, transform: 'translate(8px, 10px)', background: 'rgba(17,17,17,.3)', clipPath: tornPolygon(w, h, seed + i * 7, 8, 12)}}/>
            <div style={{position: 'absolute', inset: 0, background: color, clipPath: tornPolygon(w, h, seed + i * 7, 8, 12)}}/>
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', font: `400 ${fit.size}px/1 ${FONTS_VOX.display}`,
              color: ink, letterSpacing: 1, whiteSpace: 'nowrap', textTransform: 'uppercase'}}>{l}</div>
          </div>
        );
      })}
    </div>
  );
};

export const Subhead = ({t, at = 0, text, x = 90, y, w = 900, size = 40, color = INK, bg = '#FBF7EE', align = 'left'}) => {
  const p = stepProg(t, at, 0.27);
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, opacity: p, transform: `translateY(${(1 - p) * 20}px)`}}>
      <span style={{background: bg, padding: '6px 14px', font: `700 ${size}px/1.35 ${FONTS_VOX.body}`, color, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>{text}</span>
    </div>
  );
};

// Hand-drawn marker: circle (ellipse around x,y,w,h), underline (along bottom), arrow (from x,y to x+w,y+h). Draws on over `dur`.
export const MarkerNote = ({t, at = 0, kind = 'circle', x, y, w, h = 20, color = '#D93A2B', stroke = 9, dur = 0.4, label, labelSize = 52}) => {
  const p = stepProg(t, at, dur);
  if (p <= 0) return null;
  let d;
  if (kind === 'circle') {
    const cx = w / 2, cy = h / 2, rx = w / 2, ry = h / 2;
    d = `M ${cx + rx * 0.9} ${cy - ry * 0.5} A ${rx} ${ry} 0 1 0 ${cx + rx * 0.98} ${cy + ry * 0.15} L ${cx + rx * 0.82} ${cy - ry * 0.7}`;
  } else if (kind === 'underline') {
    d = `M 0 ${h * 0.6} Q ${w * 0.5} ${h * 0.95} ${w} ${h * 0.4}`;
  } else {
    d = `M 0 0 Q ${w * 0.6} ${h * -0.25} ${w} ${h} M ${w - 34} ${h - 6} L ${w} ${h} L ${w - 2} ${h - 38}`;
  }
  const pad = 30;
  return (
    <>
      <svg style={{position: 'absolute', left: x - pad, top: y - pad, overflow: 'visible'}} width={Math.abs(w) + pad * 2} height={Math.abs(h) + pad * 2}>
        <path d={d} transform={`translate(${pad}, ${pad})`} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
          pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p}/>
      </svg>
      {label && p >= 1 && (
        <div style={{position: 'absolute', left: x + (kind === 'arrow' ? w + 16 : 0), top: y + (kind === 'arrow' ? h - labelSize * 0.6 : h + 8), font: `400 ${labelSize}px ${FONTS_VOX.marker}`,
          color, transform: `scale(${popStep(t, at + dur, 0.2)}) rotate(-3deg)`, transformOrigin: 'left center', whiteSpace: 'nowrap'}}>{label}</div>
      )}
    </>
  );
};

export {clamp};
