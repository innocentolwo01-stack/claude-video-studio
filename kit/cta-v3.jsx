// CTA v3 — one morphing object (caret → selection → comment bar → "Sent" pill → notification + guide)
// and a follow outro for BRAND.handle.
import {BRAND} from '../brand.js';
import React from 'react';
import {Easing} from 'remotion';
import {C, SANS, SERIF, prog, pop, lerp, clamp, EASE, Head, CheckDot, Roll} from './kit.jsx';
import {GuideBook} from './ui-v3.jsx';

// "A | B" bios: Manrope's "|" reads like a capital I, so draw it as a light, thin divider.
export const withDividers = (s) => s.split('|').flatMap((p, i) => (i
  ? [<span key={i} style={{color: '#C4C4BF', fontWeight: 300, margin: '0 10px'}}>|</span>, p.trim()]
  : [p.trim()]));

// keyframed value: keys = [[time, value], …], eased between neighbours
export const kf = (t, keys, ease = EASE) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (t < keys[i][0]) {
      const [t0, v0] = keys[i - 1], [t1, v1] = keys[i];
      return lerp(v0, v1, ease(clamp((t - t0) / (t1 - t0 || 1))));
    }
  }
  return keys[keys.length - 1][1];
};

// ---------- small effects ----------
export const RingPulse = ({t, at, x, y, r0 = 40, r1 = 200, color = C.blue, dur = 0.55, width = 6}) => {
  const p = prog(t, at, dur, Easing.out(Easing.cubic));
  if (t < at || p >= 1) return null;
  const r = lerp(r0, r1, p);
  return <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', border: `${width * (1 - p) + 1}px solid ${color}`, opacity: 1 - p, boxSizing: 'border-box'}}/>;
};

const STAR = 'M0 -1 C 0.12 -0.12 0.12 -0.12 1 0 C 0.12 0.12 0.12 0.12 0 1 C -0.12 0.12 -0.12 0.12 -1 0 C -0.12 -0.12 -0.12 -0.12 0 -1Z';
export const Sparkles = ({t, at, x, y, n = 5, spread = 140, color = C.blue, size = 26}) => {
  if (t < at) return null;
  return (
    <svg width={1} height={1} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
      {Array.from({length: n}, (_, i) => {
        const a = (-90 + (i - (n - 1) / 2) * (150 / n)) * Math.PI / 180 + (i % 2 ? 0.2 : -0.1);
        const u = prog(t, at + i * 0.04, 0.6, Easing.out(Easing.cubic));
        const d = spread * (0.5 + 0.5 * ((i * 37) % 10) / 10) * u;
        const s = size * (i % 3 === 0 ? 1 : 0.6) * Math.sin(Math.PI * clamp(u * 1.1));
        return <path key={i} d={STAR} transform={`translate(${Math.cos(a) * d} ${Math.sin(a) * d}) scale(${s}) rotate(${u * 90})`} fill={i % 2 ? '#8FB0F2' : color}/>;
      })}
    </svg>
  );
};

const Handles = ({p = 1}) => (
  <>
    <span style={{position: 'absolute', left: -9, top: -9, width: 18, height: 18, borderRadius: 9, background: C.blue, border: '3px solid white', opacity: p}}/>
    <span style={{position: 'absolute', right: -9, bottom: -9, width: 18, height: 18, borderRadius: 9, background: C.blue, border: '3px solid white', opacity: p}}/>
  </>
);

// ---------- MorphCTA ----------
// T: {caret, expand, input, type, send, card, guide, exit}
export const MorphCTA = ({t, T, keyword = 'EDIT', cx = 540, cy = 1250, igLogo, sender = BRAND.handle.replace(/^@/, ''), guideY = 1640}) => {
  if (t < T.caret) return null;
  const ex = prog(t, T.exit, 0.35, Easing.in(Easing.cubic));
  if (ex >= 1) return null;
  const w = kf(t, [[T.expand, 8], [T.expand + 0.26, 860], [T.send + 0.06, 860], [T.send + 0.26, 330], [T.card, 330], [T.card + 0.24, 820]]);
  const h = kf(t, [[T.expand, 86], [T.expand + 0.26, 132], [T.send + 0.06, 132], [T.send + 0.26, 100], [T.card, 100], [T.card + 0.24, 178]]);
  const rad = kf(t, [[T.expand, 4], [T.expand + 0.26, 12], [T.input, 12], [T.input + 0.16, 66], [T.send + 0.06, 66], [T.send + 0.26, 50], [T.card, 50], [T.card + 0.24, 34]]);
  const rot = kf(t, [[T.send + 0.06, 0], [T.send + 0.16, -7], [T.send + 0.3, 0]]);
  const tilt = kf(t, [[T.card, 22], [T.card + 0.4, 0]], Easing.out(Easing.back(1.6)));
  const mode = t < T.expand ? 'caret' : t < T.input ? 'select' : t < T.send + 0.1 ? 'input' : t < T.card ? 'sent' : 'card';
  const press = t > T.send - 0.05 && t < T.send + 0.08;
  const n = Math.floor(clamp((t - T.type) / 0.3) * keyword.length);
  const fade = (a, d = 0.12) => prog(t, a, d);
  let bg = 'white', border = `2px solid ${C.edge}`, shadow = '0 22px 60px rgba(0,0,0,.10)';
  if (mode === 'caret') { bg = C.blue; border = 'none'; shadow = 'none'; }
  if (mode === 'select') { bg = 'rgba(59,114,229,.12)'; border = `3px solid ${C.blue}`; shadow = 'none'; }
  if (mode === 'sent') { bg = C.blue; border = `2px solid ${C.blue}`; shadow = '0 16px 36px rgba(59,114,229,.4)'; }
  const g = prog(t, T.guide, 0.5, Easing.out(Easing.back(1.3)));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - ex, transform: `translateY(${ex * 260}px)`}}>
      <div style={{position: 'absolute', left: cx - w / 2, top: cy - h / 2, width: w, height: h, borderRadius: rad, background: bg, border, boxShadow: shadow, boxSizing: 'border-box',
        transform: `perspective(900px) rotateX(${mode === 'card' ? tilt : 0}deg) rotate(${rot}deg) scale(${press ? 0.97 : 1})`, opacity: mode === 'caret' && Math.floor(t * 2.5) % 2 ? 0.25 : 1,
        display: 'flex', alignItems: 'center', overflow: mode === 'select' ? 'visible' : 'hidden', fontFamily: SANS}}>
        {mode === 'select' && <Handles/>}
        {mode === 'input' && (
          <div style={{display: 'flex', alignItems: 'center', gap: 18, width: '100%', padding: '0 20px 0 26px', opacity: fade(T.input, 0.15)}}>
            {igLogo}
            <span style={{font: `600 30px ${SANS}`, color: '#8A8A86'}}>Comment</span>
            <span style={{position: 'relative', padding: '4px 16px'}}>
              {n > 0 && <span style={{position: 'absolute', inset: 0, border: `3px solid ${C.blue}`, background: 'rgba(59,114,229,.12)', borderRadius: 8}}><Handles/></span>}
              <span style={{position: 'relative', font: `900 62px ${SANS}`, letterSpacing: 2, color: C.ink}}>{keyword.slice(0, n)}</span>
              {t < T.send && Math.floor(t * 2.5) % 2 === 0 && <span style={{position: 'relative', font: `400 58px ${SANS}`, color: C.blue}}>|</span>}
            </span>
            <span style={{marginLeft: 'auto', width: 90, height: 90, borderRadius: 45, background: C.blue, display: 'grid', placeItems: 'center', transform: `scale(${press ? 0.84 : 1})`, boxShadow: '0 10px 24px rgba(59,114,229,.45)'}}>
              <svg width={42} height={42} viewBox="0 0 24 24"><path d="M3 11.5L21 3l-7.5 18-2.6-7.4L3 11.5z" fill="white"/></svg>
            </span>
          </div>
        )}
        {mode === 'sent' && (
          <div style={{width: '100%', textAlign: 'center', color: 'white', font: `900 40px ${SANS}`, opacity: fade(T.send + 0.18, 0.1), whiteSpace: 'nowrap'}}>Sent ✓</div>
        )}
        {mode === 'card' && (
          <div style={{display: 'flex', alignItems: 'center', gap: 22, width: '100%', padding: '0 30px'}}>
            {t < T.card + 0.2 ? (
              <>
                <span style={{width: 92, height: 92, borderRadius: 46, background: C.line, flex: 'none'}}/>
                <div style={{flex: 1}}><div style={{height: 20, width: '70%', borderRadius: 10, background: C.line}}/><div style={{height: 16, width: '45%', borderRadius: 8, background: C.soft, marginTop: 14}}/></div>
              </>
            ) : (
              <>
                <span style={{position: 'relative', width: 92, height: 92, borderRadius: 46, background: 'white', border: `3px solid ${C.blue}`, overflow: 'hidden', flex: 'none', boxSizing: 'border-box', opacity: fade(T.card + 0.2)}}>
                  <Head t={t} x={46} y={50} size={100} mood="happy"/>
                </span>
                <div style={{flex: 1, opacity: fade(T.card + 0.24), transform: `translateY(${(1 - fade(T.card + 0.24)) * 10}px)`}}>
                  <div style={{font: `600 30px ${SANS}`, color: C.ink, whiteSpace: 'nowrap'}}><b style={{fontWeight: 800}}>{sender}</b> sent you the <span style={{font: `italic 400 38px ${SERIF}`, color: C.blue}}>guide</span></div>
                  <div style={{font: `600 22px ${SANS}`, color: '#8A8A86', marginTop: 4}}>Tap to open · now</div>
                </div>
                <span style={{width: 18, height: 18, borderRadius: 9, background: C.blue, opacity: fade(T.card + 0.3)}}/>
              </>
            )}
          </div>
        )}
      </div>
      {mode === 'card' && <Sparkles t={t} at={T.card + 0.22} x={cx - w / 2 + 40} y={cy - h / 2} spread={150}/>}
      {mode === 'card' && <Sparkles t={t} at={T.card + 0.3} x={cx + w / 2 - 40} y={cy - h / 2} spread={120} n={4}/>}
      <RingPulse t={t} at={T.send} x={cx + 860 / 2 - 65} y={cy} r0={45} r1={170}/>
      <RingPulse t={t} at={T.send + 0.26} x={cx} y={cy} r0={120} r1={330} color="#8FB0F2"/>
      {t >= T.guide && (
        <div style={{position: 'absolute', left: lerp(cx, 540, g), top: lerp(cy, guideY, g), transform: `translate(-50%, -50%) scale(${lerp(0.1, 0.7, g)}) rotate(${lerp(-16, -4, g) + Math.sin(t * 2.2) * 1.5}deg)`}}>
          <GuideBook t={t}/>
        </div>
      )}
    </div>
  );
};

// ---------- 3D cylinder text (unrolls flat, then glows) ----------
// advance widths (× font size) for the handle; every lowercase letter is listed so narrow ones (l, i, j, f) don't get a 0.6 slot
const ADV = {'@': 0.95, '.': 0.3, '_': 0.55, a: 0.62, b: 0.63, c: 0.6, d: 0.63, e: 0.62, f: 0.38, g: 0.63, h: 0.62, i: 0.3, j: 0.3, k: 0.57, l: 0.3, m: 0.92,
  n: 0.62, o: 0.62, p: 0.63, q: 0.63, r: 0.44, s: 0.55, t: 0.42, u: 0.62, v: 0.56, w: 0.82, x: 0.56, y: 0.56, z: 0.52};
export const CylinderText = ({t, at, text, x = 540, y, size = 96, color = C.ink, dur = 0.7}) => {
  if (t < at) return null;
  // phase 1: spin around a tight cylinder into view; phase 2: the cylinder unrolls flat
  const u1 = prog(t, at, dur * 0.55, Easing.out(Easing.cubic));
  const u2 = prog(t, at + dur * 0.45, dur * 0.55, Easing.inOut(Easing.cubic));
  const R = size * 1.8 * Math.pow(40 / 1.8, u2);
  const spin = lerp(-150, 0, u1);
  const advs = [...text].map((ch) => (ADV[ch] ?? 0.6) * size);
  const total = advs.reduce((a, b) => a + b, 0);
  let acc = -total / 2;
  const glow = prog(t, at + dur * 0.8, 0.4);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, perspective: 1100}}>
      <div style={{position: 'absolute', transformStyle: 'preserve-3d', transform: `translateZ(${-R}px) rotateY(${spin}deg)`}}>
        {[...text].map((ch, i) => {
          const mid = acc + advs[i] / 2;
          acc += advs[i];
          const th = (mid / R) * (180 / Math.PI);
          return (
            <span key={i} style={{position: 'absolute', left: -advs[i] / 2, top: -size * 0.62, width: advs[i], textAlign: 'center', font: `800 ${size}px ${SANS}`, color,
              transform: `rotateY(${th}deg) translateZ(${R}px)`, backfaceVisibility: 'hidden',
              textShadow: glow > 0 ? `0 0 ${24 * glow}px rgba(59,114,229,${0.55 * glow})` : undefined}}>{ch}</span>
          );
        })}
      </div>
    </div>
  );
};
export const cylinderWidth = (text, size = 96) => [...text].reduce((a, ch) => a + (ADV[ch] ?? 0.6) * size, 0);

// ---------- FollowOutro ----------
// T: {at, fill, button, cursorIn, click, handle}; the head avatar is drawn by the scene at (cx, cardY).
const Arrow = () => (
  <svg width={70} height={84} viewBox="0 0 28 34"><path d="M3 2l20 18-9 1.5 5.5 10-4 2-5.5-10L3 30z" fill="white" stroke={C.ink} strokeWidth="2.4" strokeLinejoin="round"/></svg>
);
export const FollowOutro = ({t, T, handle = BRAND.handle, name = BRAND.handle.replace(/^@/, ''), bio = BRAND.bio, followers = BRAND.followers, posts = BRAND.posts, following = BRAND.following, igLogo, cx = 540, cardY = 700, w = 800, h = 600}) => {
  if (t < T.at) return null;
  const inP = prog(t, T.at, 0.4);
  const filled = t >= T.fill;
  const fp = (d = 0) => prog(t, T.fill + d, 0.25);
  const shimmer = ((t * 1.6) % 1) * 140 - 20;
  const skel = (wd, ht, mt = 0) => <div style={{width: wd, height: ht, marginTop: mt, borderRadius: ht / 2, background: `linear-gradient(90deg, ${C.line} ${shimmer - 20}%, #F4F4F1 ${shimmer}%, ${C.line} ${shimmer + 20}%)`}}/>;
  const following_ = t >= T.click + 0.06;
  const press = t > T.click - 0.04 && t < T.click + 0.1;
  const btnY = cardY + 470;
  const fol = Math.round(lerp(0, followers, prog(t, T.fill + 0.1, 0.5, Easing.out(Easing.cubic))));
  // cursor flight with motion blur
  const cu = prog(t, T.cursorIn, T.click - 0.05 - T.cursorIn, Easing.inOut(Easing.cubic));
  const px = lerp(1180, cx + 60, cu), py = lerp(1900, btnY + 20, cu);
  const moving = cu > 0.02 && cu < 0.98;
  const fmt = (v) => v.toLocaleString('en-US');
  return (
    <>
      <div style={{position: 'absolute', left: cx - w / 2, top: cardY + (1 - inP) * 40, width: w, height: h, background: 'white', border: `2px solid ${C.edge}`, borderRadius: 34, boxSizing: 'border-box',
        boxShadow: '0 30px 80px rgba(0,0,0,.12)', opacity: inP, transform: `scale(${lerp(0.94, 1, inP)})`, filter: inP < 1 ? `blur(${(1 - inP) * 8}px)` : undefined, fontFamily: SANS, color: C.ink}}>
        {igLogo && <div style={{position: 'absolute', right: 26, top: 26, transform: `scale(${pop(t, T.fill, 0.3)})`}}>{igLogo}</div>}
        <div style={{position: 'absolute', left: 0, right: 0, top: 128, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          {!filled ? (
            <>{skel(340, 40)}{skel(480, 22, 22)}<div style={{display: 'flex', gap: 60, marginTop: 34}}>{skel(120, 60)}{skel(120, 60)}{skel(120, 60)}</div></>
          ) : (
            <>
              <div style={{display: 'flex', alignItems: 'center', gap: 12, font: `800 52px ${SANS}`, letterSpacing: -1.5, opacity: fp(), transform: `translateY(${(1 - fp()) * 12}px)`}}>
                {name}<span style={{width: 40, height: 40, borderRadius: 20, background: C.blue, color: 'white', display: 'grid', placeItems: 'center', font: `900 24px ${SANS}`}}>✓</span>
              </div>
              <div style={{font: `600 28px ${SANS}`, color: '#55554F', marginTop: 10, opacity: fp(0.06)}}>{withDividers(bio)}</div>
              <div style={{display: 'flex', gap: 70, marginTop: 30, opacity: fp(0.12)}}>
                {[[fmt(posts), 'posts'], [null, 'followers'], [fmt(following), 'following']].map(([v, l], i) => (
                  <div key={l} style={{textAlign: 'center'}}>
                    <div style={{font: `800 42px ${SANS}`, color: i === 1 ? C.blue : C.ink, fontVariantNumeric: 'tabular-nums'}}>
                      {i === 1 ? (t >= T.click + 0.06 ? <Roll t={t} at={T.click + 0.06} from={fmt(followers)} to={fmt(followers + 1)}/> : fmt(fol)) : v}
                    </div>
                    <div style={{font: `600 22px ${SANS}`, color: '#8A8A86'}}>{l}</div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
        {t >= T.button && (
          <div style={{position: 'absolute', left: 100, right: 100, top: 470 - 50, height: 100, borderRadius: 24, boxSizing: 'border-box', display: 'grid', placeItems: 'center',
            background: following_ ? 'white' : C.blue, border: `3px solid ${following_ ? C.edge : C.blue}`, color: following_ ? C.ink : 'white', font: `800 38px ${SANS}`,
            boxShadow: following_ ? 'none' : '0 14px 34px rgba(59,114,229,.4)', transform: `scale(${press ? 0.92 : pop(t, T.button, 0.32)})`}}>
            {following_ ? <span style={{display: 'flex', alignItems: 'center', gap: 12}}><CheckDot size={38} s={pop(t, T.click + 0.06, 0.3)}/>Following</span> : 'Follow'}
          </div>
        )}
      </div>
      <RingPulse t={t} at={T.button} x={cx} y={btnY} r0={60} r1={260}/>
      <RingPulse t={t} at={T.click} x={cx} y={btnY} r0={80} r1={330} color="#8FB0F2" dur={0.6}/>
      <Sparkles t={t} at={T.click + 0.08} x={cx - 230} y={btnY - 40} spread={170} n={6}/>
      <Sparkles t={t} at={T.click + 0.14} x={cx + 230} y={btnY - 40} spread={150} n={5}/>
      {[0, 1, 2].map((k) => {
        const u = prog(t, T.click + 0.1 + k * 0.08, 0.9, Easing.out(Easing.quad));
        if (u <= 0 || u >= 1) return null;
        return <span key={k} style={{position: 'absolute', left: cx + (k - 1) * 90 + Math.sin(u * 6 + k) * 16, top: btnY - 60 - u * 260, font: `900 ${40 - k * 6}px ${SANS}`, color: k === 1 ? C.red : C.blue, opacity: 1 - u}}>♥</span>;
      })}
      {t >= T.cursorIn && t < T.handle + 0.6 && (
        <div style={{position: 'absolute', left: px, top: py, transform: `scale(${press ? 0.85 : 1}) rotate(${moving ? -8 : 0}deg)`, filter: moving ? 'blur(2.5px)' : undefined,
          opacity: 1 - prog(t, T.handle + 0.2, 0.3)}}><Arrow/></div>
      )}
      <CylinderText t={t} at={T.handle} text={handle} y={cardY + h + 150} size={96}/>
      {t >= T.handle + 0.6 && (() => {
        const sw = cylinderWidth(handle, 96) + 40;
        const p = prog(t, T.handle + 0.6, 0.3);
        return (
          <div style={{position: 'absolute', left: cx - sw / 2, top: cardY + h + 150 - 70, width: sw * p, height: 120, border: `3px solid ${C.blue}`, background: 'rgba(59,114,229,.10)', borderRadius: 10, boxSizing: 'border-box'}}>
            <Handles p={p}/>
          </div>
        );
      })()}
    </>
  );
};
