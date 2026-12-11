// Shared pieces for the two-part Beyond the Clicks Uganda Airlines reel (takedown + rebuild).
// Palette from the Uganda Airlines logo (black / yellow / red), as in uganda-airlines-13.
import React from 'react';
import {Img, staticFile, spring, Easing} from 'remotion';
import {C, SANS, SERIF, MONO, prog, lerp, clamp, hexA} from '../../kit/kit.jsx';

export const INK = '#131718', RED = '#E91D26', GOLD = '#FFD42A', MINT = '#1FA463', GREY = '#7A8292';
export const LOGO = 'logos/uganda-airlines.svg', TAIL = 'logos/uganda-airlines-tail.svg';

// ---------- motion ----------
export const spr = (t, at, cfg = {damping: 12, stiffness: 170, mass: 0.7}) => (t < at ? 0 : spring({frame: (t - at) * 30, fps: 30, config: cfg}));
export const SOFT = {damping: 15, stiffness: 120, mass: 0.9};
export const BOUNCY = {damping: 9, stiffness: 220, mass: 0.6};
export const shake = (t, hits, amp = 10) => hits.reduce((acc, h) => {
  const d = t - h; if (d < 0 || d > 0.5) return acc;
  const e = Math.exp(-d * 11); return [acc[0] + Math.sin(d * 90) * amp * e, acc[1] + Math.cos(d * 75) * amp * 0.6 * e];
}, [0, 0]);
export const typed = (t, t0, t1, s) => s.slice(0, Math.round(s.length * clamp((t - t0) / (t1 - t0))));
// visible between [a, b): fades in over `fi`, out over `fo`
export const win = (t, a, b, fi = 0.25, fo = 0.25) => (t < a - 0.001 || t >= b ? 0 : Math.min(prog(t, a, fi), 1 - prog(t, b - fo, fo, Easing.in(Easing.cubic))));

// cue times from words.json, in order
export const cueFinder = (WORDS) => {
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  let cursor = 0;
  const q = (...alts) => {
    const hit = WORDS.find((x) => x.t >= cursor - 1e-6 && alts.some((a) => norm(x.w).startsWith(norm(a))));
    if (!hit) throw new Error(`cue not found: ${alts.join('/')} after ${cursor.toFixed(2)}`);
    cursor = hit.t + 0.01;
    return hit.t;
  };
  const endOf = (t0) => WORDS.find((x) => x.t === t0).end;
  return {q, endOf};
};

// ---------- pieces ----------
export const Logo = ({w = 360, style}) => <Img src={staticFile(LOGO)} style={{width: w, height: w * 102.4 / 439.5, display: 'block', ...style}}/>;
export const Tail = ({h = 60, style}) => <Img src={staticFile(TAIL)} style={{height: h, width: h * 94 / 80, display: 'block', ...style}}/>;
export const Mask = ({src, size = 80, w, color = 'white', style}) => (
  <div style={{width: w ?? size, height: size, background: color, WebkitMaskImage: `url(${staticFile(src)})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center', flex: 'none', ...style}}/>
);
export const Check = ({size = 40, color = MINT, stroke = 'white'}) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={{flex: 'none'}}><circle cx="20" cy="20" r="20" fill={color}/><path d="M11 20.5l6 6 12-13" fill="none" stroke={stroke} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
export const Cross = ({size = 40, color = RED}) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={{flex: 'none'}}><circle cx="20" cy="20" r="20" fill={color}/><path d="M13 13l14 14M27 13L13 27" stroke="white" strokeWidth="4.5" strokeLinecap="round"/></svg>
);
export const Plane = ({size = 34, color = INK, rot = 0}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{flex: 'none', transform: `rotate(${rot}deg)`}}><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" fill={color}/></svg>
);
export const FloorShadow = ({x, y, w, a = 0.22}) => (
  <div style={{position: 'absolute', left: x - w / 2, top: y - w * 0.07, width: w, height: w * 0.14, borderRadius: '50%', background: `radial-gradient(closest-side, rgba(19,23,24,${a}), rgba(19,23,24,0))`}}/>
);
export const Stamp = ({t, at, x, y, text, color = RED, rot = -6, size = 64, until = 1e9, bg = 'rgba(255,255,255,.96)'}) => {
  if (t < at || t >= until) return null;
  const s = spr(t, at, BOUNCY);
  const o = until < 1e8 ? 1 - prog(t, until - 0.2, 0.2) : 1;
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot + (1 - s) * 14}deg) scale(${lerp(2.4, 1, s)})`, opacity: clamp(s * 3) * o, padding: '8px 30px',
    border: `8px solid ${color}`, borderRadius: 16, color, background: bg, font: `900 ${size}px ${SANS}`, letterSpacing: 3, whiteSpace: 'nowrap', boxShadow: '0 20px 44px rgba(19,23,24,.25)', zIndex: 20}}>{text}</div>;
};
export const Tag = ({t, at, x, y, children, rot = 0, bg = 'white', color = INK, until = 1e9, size = 40, border = true, z = 15, center = false}) => {
  if (t < at || t >= until) return null;
  const s = spr(t, at, BOUNCY);
  const o = 1 - prog(t, until - 0.2, 0.2);
  return <div style={{position: 'absolute', left: x, top: y, transform: `${center ? 'translate(-50%, -50%) ' : ''}rotate(${rot}deg) translateY(${(1 - s) * 50}px) scale(${s})`, opacity: o, padding: '16px 30px', borderRadius: 22, background: bg, color,
    font: `800 ${size}px ${SANS}`, letterSpacing: -0.5, boxShadow: '0 22px 46px rgba(19,23,24,.22)', whiteSpace: 'nowrap', border: border ? `4px solid ${INK}` : 'none', display: 'flex', alignItems: 'center', gap: 14, zIndex: z}}>{children}</div>;
};
export const ConceptTag = ({style}) => (
  <div style={{position: 'absolute', padding: '6px 14px', borderRadius: 999, background: 'rgba(19,23,24,.72)', font: `800 15px ${MONO}`, color: 'white', letterSpacing: 2, ...style}}>CONCEPT · NOT A REAL AD</div>
);
// a marker-style strike through a word
export const Strike = ({p, color = RED, h = 8}) => (
  <span style={{position: 'absolute', left: -8, top: '52%', height: h, borderRadius: h / 2, background: color, width: `calc(${clamp(p) * 100}% + 16px)`, transform: 'rotate(-2deg)'}}/>
);
export const FlagStrip = ({w = 900, h = 14}) => (
  <div style={{display: 'flex', flexDirection: 'column', width: w, borderRadius: h, overflow: 'hidden'}}>
    {[INK, GOLD, RED].map((c0) => <div key={c0} style={{height: h / 3, background: c0}}/>)}
  </div>
);
export {C, SANS, SERIF, MONO, hexA};
