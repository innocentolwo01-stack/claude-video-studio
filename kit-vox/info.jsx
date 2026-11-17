// Info graphics in paper style: year-card timelines, counters, growing lines, checklists, map pins.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {onTwos, stepProg, popStep, lerp, FONTS_VOX, INK} from './tokens.js';
import {TornCard, Stamp} from './surfaces.jsx';
import {MarkerNote} from './type.jsx';

// items: [{year, label, at, stamp?, src?}] laid out left→right (≤ 3) with red arrows between.
export const YearCards = ({t, items, y = 700, w = 300, h = 380, gap = 40, accent = '#F2C230', arrow = '#D93A2B'}) => {
  const total = items.length * w + (items.length - 1) * gap;
  const x0 = (1080 - total) / 2;
  return items.map((it, i) => {
    const x = x0 + i * (w + gap);
    const flip = stepProg(t, it.at, 0.27);
    return (
      <React.Fragment key={i}>
        <div style={{position: 'absolute', left: 0, top: 0, transform: `perspective(900px) rotateY(${(1 - flip) * 90}deg)`, transformOrigin: `${x + w / 2}px ${y}px`, opacity: flip > 0 ? 1 : 0}}>
          <TornCard t={t} x={x} y={y} w={w} h={h} rotate={i % 2 ? 2 : -2} seed={11 + i} tape>
            {it.src && <Img src={staticFile(it.src)} style={{position: 'absolute', left: 14, right: 14, bottom: 14, height: h * 0.45, width: w - 28, objectFit: 'cover', filter: i === 0 ? 'sepia(.6)' : undefined}}/>}
            <div style={{position: 'absolute', left: 0, right: 0, top: 26, textAlign: 'center'}}>
              <span style={{background: accent, padding: '2px 16px', font: `400 92px/1 ${FONTS_VOX.display}`, color: INK}}>{it.year}</span>
              <div style={{marginTop: 18, font: `400 46px/1.05 ${FONTS_VOX.display}`, color: INK, textTransform: 'uppercase', padding: '0 14px'}}>{it.label}</div>
            </div>
          </TornCard>
        </div>
        {it.stamp && <Stamp t={t} at={it.at + 0.35} x={x + w / 2} y={y + h * 0.62} text={it.stamp} size={44}/>}
        {i > 0 && <MarkerNote t={t} at={it.at - 0.2} kind="arrow" x={x - gap - 10} y={y + h * 0.35} w={gap + 20} h={10} color={arrow} stroke={8} dur={0.2}/>}
      </React.Fragment>
    );
  });
};

export const Counter = ({t, at = 0, from = 0, to, dur = 0.9, prefix = '', suffix = '', x = 540, y = 900, size = 200, color = INK, bg = '#F2C230', decimals = 0}) => {
  const p = stepProg(t, at, dur);
  const s = popStep(t, at);
  if (!s) return null;
  const v = lerp(from, to, p).toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${s}) rotate(-2deg)`, background: bg, padding: '6px 34px',
      font: `400 ${size}px/1 ${FONTS_VOX.display}`, color, whiteSpace: 'nowrap', boxShadow: '10px 12px 0 rgba(17,17,17,.3)', fontVariantNumeric: 'tabular-nums'}}>{prefix}{v}{suffix}</div>
  );
};

// Area/line chart that grows left→right on twos; values normalised to max.
export const LineGrow = ({t, at = 0, values, labels = [], x = 90, y = 700, w = 900, h = 520, color = '#14213D', dur = 1.2, title}) => {
  const p = stepProg(t, at, dur);
  const max = Math.max(...values);
  const n = values.length;
  const pts = values.map((v, i) => [(i / (n - 1)) * w, h - (v / max) * (h - 40)]);
  const k = Math.max(1, Math.ceil(p * (n - 1)) + 1);
  const shown = pts.slice(0, k);
  const d = `M 0 ${h} ` + shown.map(([px, py]) => `L ${px} ${py}`).join(' ') + ` L ${shown[shown.length - 1][0]} ${h} Z`;
  return (
    <TornCard t={t} at={at - 0.2} x={x} y={y} w={w + 80} h={h + 140} seed={21}>
      {title && <div style={{position: 'absolute', left: 30, top: 18, font: `800 34px ${FONTS_VOX.body}`, color: INK}}>{title}</div>}
      <svg style={{position: 'absolute', left: 40, top: 80}} width={w} height={h + 40}>
        <path d={d} fill={color} opacity={0.92}/>
        {labels.map((l, i) => <text key={i} x={(i / (labels.length - 1)) * w} y={h + 32} fontSize="24" fontFamily="Manrope" textAnchor={i === 0 ? 'start' : i === labels.length - 1 ? 'end' : 'middle'} fill="#444">{l}</text>)}
      </svg>
    </TornCard>
  );
};

export const Checklist = ({t, items, x = 120, y = 800, size = 52, tick = '#D93A2B'}) => (
  <div style={{position: 'absolute', left: x, top: y}}>
    {items.map((it, i) => {
      const p = stepProg(t, it.at, 0.2);
      const c = stepProg(t, it.at + 0.15, 0.25);
      if (p <= 0) return null;
      return (
        <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, marginBottom: size * 0.45, transform: `translateX(${(1 - p) * -60}px)`}}>
          <svg width={size} height={size} viewBox="0 0 50 50" style={{flex: 'none'}}>
            <rect x="3" y="3" width="44" height="44" fill="#FBF7EE" stroke={INK} strokeWidth="4"/>
            <path d="M10 26 L21 37 L44 6" fill="none" stroke={tick} strokeWidth="7" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - c}/>
          </svg>
          <span style={{font: `700 ${size * 0.8}px ${FONTS_VOX.body}`, color: INK, background: '#FBF7EE', padding: '2px 12px'}}>{it.text}</span>
        </div>
      );
    })}
  </div>
);

// Paper map card with pins popping in and dashed routes drawing between consecutive pins. Pin coords are card-local.
export const MapPins = ({t, at = 0, src, pins, x = 90, y = 600, w = 900, h = 760, pin = '#D93A2B'}) => (
  <TornCard t={t} at={at} x={x} y={y} w={w} h={h} seed={33} color="#EFE7D2">
    {src && <Img src={staticFile(src)} style={{position: 'absolute', inset: 0, width: w, height: h, objectFit: 'cover', opacity: 0.85, filter: 'sepia(.35)'}}/>}
    <svg style={{position: 'absolute', inset: 0}} width={w} height={h}>
      {pins.slice(1).map((p, i) => {
        const a = pins[i], q = stepProg(t, p.at - 0.25, 0.25);
        const mx = (a.x + p.x) / 2, my = Math.min(a.y, p.y) - 80;
        return <path key={i} d={`M ${a.x} ${a.y} Q ${mx} ${my} ${p.x} ${p.y}`} fill="none" stroke={INK} strokeWidth="5" strokeDasharray="14 12" pathLength={1}
          style={{strokeDasharray: q < 1 ? `${q} 1` : '0.025 0.02'}}/>;
      })}
    </svg>
    {pins.map((p, i) => {
      const s = popStep(t, p.at);
      if (!s) return null;
      return (
        <div key={i} style={{position: 'absolute', left: p.x, top: p.y, transform: `translate(-50%, -100%) scale(${s})`, transformOrigin: 'bottom center', textAlign: 'center'}}>
          {p.label && <div style={{background: INK, color: '#FBF7EE', font: `400 30px ${FONTS_VOX.display}`, padding: '2px 10px', marginBottom: 6, whiteSpace: 'nowrap'}}>{p.label}</div>}
          <svg width="40" height="54" viewBox="0 0 40 54"><path d="M20 53 C8 34 2 26 2 18 A18 18 0 0 1 38 18 C38 26 32 34 20 53Z" fill={pin} stroke={INK} strokeWidth="3"/><circle cx="20" cy="18" r="6" fill="#FBF7EE"/></svg>
        </div>
      );
    })}
  </TornCard>
);

export {onTwos};
