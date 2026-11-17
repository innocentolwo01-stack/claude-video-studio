// CTA v4 (trial-reel version B): keycaps type EDIT → comment bubble → paper-plane DM with the guide,
// then an Instagram story-ring follow with the real profile. See Projects/Voice-2026-10-31/TREATMENT-B.md.
import {BRAND} from '../brand.js';
import React from 'react';
import {Easing} from 'remotion';
import {C, SANS, SERIF, prog, pop, lerp, clamp, Roll, CheckDot} from './kit.jsx';
import {GuideBook} from './ui-v3.jsx';
import {RingPulse, Sparkles, cylinderWidth, withDividers} from './cta-v3.jsx';

const rnd = (k) => { const s = Math.sin(k * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const STAR = 'M0 -1 C 0.12 -0.12 0.12 -0.12 1 0 C 0.12 0.12 0.12 0.12 0 1 C -0.12 0.12 -0.12 0.12 -1 0 C -0.12 -0.12 -0.12 -0.12 0 -1Z';
const panel = {background: 'white', border: `2px solid ${C.edge}`, borderRadius: 26, boxShadow: '0 22px 60px rgba(0,0,0,.10)', boxSizing: 'border-box', fontFamily: SANS, color: C.ink};
const PLANE = (fill = 'white') => <svg width={42} height={42} viewBox="0 0 24 24"><path d="M3 11.5L21 3l-7.5 18-2.6-7.4L3 11.5z" fill={fill}/></svg>;

const Handles = ({p = 1}) => (
  <>
    <span style={{position: 'absolute', left: -9, top: -9, width: 18, height: 18, borderRadius: 9, background: C.blue, border: '3px solid white', opacity: p}}/>
    <span style={{position: 'absolute', right: -9, bottom: -9, width: 18, height: 18, borderRadius: 9, background: C.blue, border: '3px solid white', opacity: p}}/>
  </>
);

// Soft blue sky wash with twinkling 4-point stars (from "Building From Zero"), laid over the white grid.
export const SkyWash = ({t, at, dur = 0.6}) => {
  const p = prog(t, at, dur);
  if (p <= 0) return null;
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: p, background: 'linear-gradient(180deg, rgba(59,114,229,0) 25%, rgba(59,114,229,.14) 70%, rgba(59,114,229,.30) 100%)'}}/>
      {Array.from({length: 9}, (_, i) => {
        const x = 70 + rnd(i + 3) * 940, y = 520 + rnd(i + 11) * 1300 - ((t * 24 + i * 90) % 140);
        const tw = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.7);
        return (
          <svg key={i} width={1} height={1} style={{position: 'absolute', left: x, top: y, overflow: 'visible', opacity: p * (0.35 + 0.65 * tw)}}>
            <path d={STAR} transform={`scale(${(12 + rnd(i + 5) * 16) * (0.7 + 0.3 * tw)})`} fill={y > 1350 ? 'white' : '#9DBBF5'}/>
          </svg>
        );
      })}
    </>
  );
};

// Catmull-Rom spline through points, u in [0, 1].
export const spline = (pts, u) => {
  const n = pts.length - 1;
  const s = clamp(u) * n, i = Math.min(Math.floor(s), n - 1), f = s - i;
  const p0 = pts[Math.max(i - 1, 0)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(i + 2, n)];
  const cr = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (-a + 3 * b - 3 * c + d) * f * f * f);
  return [cr(p0[0], p1[0], p2[0], p3[0]), cr(p0[1], p1[1], p2[1], p3[1])];
};

// ---------- KeyCTA ----------
const Keycap = ({t, ch, x, y, size, at, pressAt}) => {
  if (t < at) return null;
  const s = pop(t, at, 0.32);
  let d = 0;
  if (pressAt !== undefined && t >= pressAt) d = t < pressAt + 0.04 ? (t - pressAt) / 0.04 : t < pressAt + 0.1 ? 1 : lerp(1, 0.3, prog(t, pressAt + 0.1, 0.14));
  const lit = pressAt !== undefined && t >= pressAt;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: size, height: size + 20, transform: `scale(${s})`}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 20, height: size, borderRadius: 34, background: lit ? '#1F3FA8' : '#CDCDC8', boxShadow: '0 26px 40px rgba(0,0,0,.14)'}}/>
      <div style={{position: 'absolute', left: 0, right: 0, top: 16 * d, height: size, borderRadius: 34, boxSizing: 'border-box', border: `2px solid ${lit ? '#2A55C7' : C.edge}`,
        background: lit ? 'linear-gradient(180deg, #6A97F2, #3B72E5)' : 'linear-gradient(180deg, #FFFFFF, #EEEEEA)', display: 'grid', placeItems: 'center',
        font: `800 ${size * 0.46}px ${SANS}`, color: lit ? 'white' : C.ink}}>{ch}</div>
    </div>
  );
};

export const PLANE_PTS = [[540, 1180], [700, 1060], [840, 920], [720, 800], [560, 870], [610, 1030], [820, 1180], [700, 1380], [420, 1470], [198, 1480]];
export const planeAt = (t, T) => spline(PLANE_PTS, prog(t, T.fly, T.land - T.fly, Easing.inOut(Easing.quad)));

// T: {keys, bubble, press: [t per letter], send, fly, card, land, exit}
// bubbleW: comment bubble width (widen for longer keywords); message / thumb: DM card text and right-side thumbnail.
export const KeyCTA = ({t, T, keyword = 'EDIT', igLogo, cardLogo, sender = BRAND.handle.replace(/^@/, ''), cx = 540, keysY = 1370, bubbleY = 1180, size = 160, gap = 28, bubbleW = 620, message, thumb}) => {
  if (t < T.keys) return null;
  const ex = prog(t, T.exit, 0.35, Easing.in(Easing.cubic));
  if (ex >= 1) return null;
  const n = keyword.length;
  const total = n * size + (n - 1) * gap;
  const kx = (i) => cx - total / 2 + i * (size + gap);
  const drop = prog(t, T.send + 0.04, 0.4, Easing.in(Easing.cubic));
  const slot = (i) => cx + (i - (n - 1) / 2) * 80;
  const bIn = prog(t, T.bubble, 0.3);
  const bw = lerp(bubbleW, 130, prog(t, T.send, 0.14, Easing.inOut(Easing.cubic)));
  const bfill = prog(t, T.send, 0.14);
  const content = 1 - prog(t, T.send, 0.08);
  const press = t > T.send - 0.05 && t < T.send + 0.06;
  const [px, py] = planeAt(t, T);
  const [qx, qy] = planeAt(t - 1 / 60, T), [rx, ry] = planeAt(t + 1 / 60, T);
  const ang = (Math.atan2(ry - qy, rx - qx) * 180) / Math.PI;
  const flying = t >= T.fly && t < T.land + 0.12;
  const landS = 1 - prog(t, T.land, 0.12);
  const trail = [];
  for (let k = 0; k <= 30; k++) { const tt = t - 0.32 + k * (0.32 / 30); if (tt >= T.fly && tt <= T.land) trail.push(planeAt(tt, T)); }
  const cardIn = prog(t, T.card, 0.4);
  const cardDy = (1 - cardIn) * 220;
  const landed = t >= T.land;
  const bump = 1 + 0.05 * Math.sin(Math.PI * prog(t, T.land, 0.3));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - ex, filter: ex > 0 ? `blur(${ex * 10}px)` : undefined, transform: `translateY(${ex * 120}px)`}}>
      {[...keyword].map((ch, i) => (
        <div key={i} style={{position: 'absolute', left: 0, top: 0, opacity: 1 - drop, transformOrigin: `${kx(i) + size / 2}px ${keysY}px`,
          transform: `translateY(${drop * (520 + i * 40)}px) rotate(${drop * (i - 1.5) * 12}deg)`}}>
          <Keycap t={t} ch={ch} x={kx(i)} y={keysY} size={size} at={T.keys + 0.05 + i * 0.06} pressAt={T.press[i]}/>
        </div>
      ))}
      {t >= T.bubble && t < T.fly && (
        <div style={{position: 'absolute', left: cx - bw / 2, top: bubbleY - 65 + (1 - bIn) * 40, width: bw, height: 130, borderRadius: 65, boxSizing: 'border-box',
          background: `rgb(${lerp(255, 59, bfill)},${lerp(255, 114, bfill)},${lerp(255, 229, bfill)})`, border: `2px solid ${bfill > 0.5 ? C.blue : C.edge}`,
          boxShadow: '0 22px 60px rgba(0,0,0,.10)', opacity: bIn, transform: `scale(${press ? 0.97 : 1})`}}>
          <div style={{position: 'absolute', left: 26, top: 31, opacity: content}}>{igLogo}</div>
          <div style={{position: 'absolute', right: 20, top: 18, width: 90, height: 90, borderRadius: 45, background: C.blue, display: 'grid', placeItems: 'center', opacity: content,
            transform: `scale(${press ? 0.84 : 1})`, boxShadow: '0 10px 24px rgba(59,114,229,.45)'}}>{PLANE()}</div>
        </div>
      )}
      {t >= T.bubble && t < T.send && [...keyword].map((_, i) => (
        <span key={i} style={{position: 'absolute', left: slot(i) - 26, top: bubbleY + 34, width: 52, height: 5, borderRadius: 3, background: t >= T.press[i] + 0.18 ? C.blue : C.line, opacity: bIn}}/>
      ))}
      {[...keyword].map((ch, i) => {
        const pa = T.press[i];
        if (t < pa || t >= T.send + 0.08) return null;
        const u = prog(t, pa, 0.18, Easing.out(Easing.cubic));
        const x0 = kx(i) + size / 2, y0 = keysY + size * 0.5, x1 = slot(i), y1 = bubbleY;
        const x = lerp(x0, x1, u), y = lerp(y0, y1, u) - Math.sin(u * Math.PI) * 80;
        return (
          <span key={i} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${u >= 1 ? pop(t, pa + 0.18, 0.2) : 1})`,
            font: `900 ${lerp(76, 60, u)}px ${SANS}`, color: u >= 1 ? C.ink : C.blue, opacity: content}}>{ch}</span>
        );
      })}
      {flying && (
        <>
          <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            {trail.length > 1 && <polyline points={trail.map((p) => p.join(',')).join(' ')} fill="none" stroke="#8FB0F2" strokeWidth={6} strokeLinecap="round" strokeDasharray="16 14" opacity={landS}/>}
          </svg>
          <svg width={1} height={1} style={{position: 'absolute', left: px, top: py, overflow: 'visible'}}>
            <g transform={`rotate(${ang}) scale(${1.7 * landS * lerp(0.6, 1, prog(t, T.fly, 0.12))})`}>
              <path d="M-30 -22 L34 0 L-30 22 L-18 0 Z" fill={C.blue} stroke="white" strokeWidth="3" strokeLinejoin="round"/>
              <path d="M-18 0 L34 0" stroke="#1F3FA8" strokeWidth="2.5"/>
            </g>
          </svg>
        </>
      )}
      {t >= T.card && (
        <div style={{position: 'absolute', left: 130, top: 1390 + cardDy, width: 820, height: 180, ...panel, borderRadius: 34, opacity: cardIn, transform: `scale(${bump})`,
          display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px'}}>
          <span style={{width: 84, height: 84, display: 'grid', placeItems: 'center', flex: 'none', transform: `scale(${landed ? pop(t, T.land, 0.3) : 1})`}}>{cardLogo}</span>
          <div style={{flex: 1}}>
            <div style={{font: `800 30px ${SANS}`}}>{sender}</div>
            {!landed
              ? <div style={{display: 'flex', gap: 8, marginTop: 14}}>{[0, 1, 2].map((k) => <span key={k} style={{width: 14, height: 14, borderRadius: 7, background: '#B5B5B0', transform: `translateY(${-Math.max(0, Math.sin(t * 9 - k * 0.9)) * 6}px)`}}/>)}</div>
              : <div style={{font: `600 27px ${SANS}`, color: '#55554F', marginTop: 4, opacity: prog(t, T.land, 0.15)}}>{message ?? <>sent you the <span style={{font: `italic 400 36px ${SERIF}`, color: C.blue}}>guide</span> ✨</>}</div>}
          </div>
          {thumb ?? (
            <div style={{width: 100, height: 132, position: 'relative', flex: 'none', transform: `scale(${landed ? pop(t, T.land + 0.05, 0.35) : 0})`}}>
              <div style={{position: 'absolute', left: 0, top: 0, transform: 'scale(0.263)', transformOrigin: '0 0'}}><GuideBook t={t}/></div>
            </div>
          )}
        </div>
      )}
      {landed && (
        <div style={{position: 'absolute', left: 920, top: 1368 + cardDy, width: 52, height: 52, borderRadius: 26, background: C.red, color: 'white', display: 'grid', placeItems: 'center',
          font: `900 28px ${SANS}`, border: '4px solid white', boxSizing: 'border-box', transform: `scale(${pop(t, T.land + 0.04, 0.3)})`}}>1</div>
      )}
      <RingPulse t={t} at={T.send} x={cx + bubbleW / 2 - 65} y={bubbleY}/>
      <Sparkles t={t} at={T.land + 0.02} x={198} y={1440} n={5} spread={130}/>
    </div>
  );
};

// ---------- StoryFollow ----------
// The scene draws the head avatar (Actor, badge on) at (cx, avY); this draws the story ring, profile text,
// the selection box that becomes the Follow button, and the click payoff.
// T: {at, ring, type, stats, box, pill, cursorIn, click}
const Arrow = () => (
  <svg width={70} height={84} viewBox="0 0 28 34"><path d="M3 2l20 18-9 1.5 5.5 10-4 2-5.5-10L3 30z" fill="white" stroke={C.ink} strokeWidth="2.4" strokeLinejoin="round"/></svg>
);
export const StoryFollow = ({t, T, handle = BRAND.handle, name = BRAND.bio, posts = BRAND.posts, followers = BRAND.followers, following = BRAND.following,
  cx = 540, avY = 740, ringR = 136, handleY = 990, pillY = 1350}) => {
  if (t < T.at) return null;
  const rp = prog(t, T.ring, 0.45, Easing.inOut(Easing.cubic));
  const followed = t >= T.click + 0.05;
  const spin = t * 30 + prog(t, T.click, 0.9, Easing.out(Easing.cubic)) * 360;
  const cps = 28;
  const shown = Math.floor(clamp((t - T.type) * cps, 0, handle.length));
  const tw = cylinderWidth(handle, 80) - 26;
  const bw0 = tw + 44;
  const g = prog(t, T.box, 0.22, Easing.out(Easing.cubic));
  const m = prog(t, T.pill, 0.4, Easing.inOut(Easing.cubic));
  const bw = lerp(bw0 * g, 460, m), bh = lerp(112, 116, m), bcy = lerp(handleY - 4, pillY, m);
  const bcx = lerp(cx - bw0 / 2 + (bw0 * g) / 2, cx, m);
  const press = t > T.click - 0.04 && t < T.click + 0.1;
  const fmt = (v) => v.toLocaleString('en-US');
  const fol = Math.round(lerp(0, followers, prog(t, T.stats, 0.7, Easing.out(Easing.cubic))));
  const cu = prog(t, T.cursorIn, T.click - 0.05 - T.cursorIn, Easing.inOut(Easing.cubic));
  const px = lerp(1160, cx + 80, cu), py = lerp(1880, pillY + 22, cu);
  const moving = cu > 0.02 && cu < 0.98;
  const st = prog(t, T.stats, 0.35);
  return (
    <>
      <svg width={1} height={1} style={{position: 'absolute', left: cx, top: avY, overflow: 'visible'}}>
        <defs>
          <linearGradient id="igring4" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#FEDA75"/><stop offset=".3" stopColor="#FA7E1E"/><stop offset=".55" stopColor="#D62976"/><stop offset=".8" stopColor="#962FBF"/><stop offset="1" stopColor="#4F5BD5"/>
          </linearGradient>
        </defs>
        <g transform={`rotate(${spin - 90})`}>
          <circle r={ringR} fill="none" stroke="url(#igring4)" strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={`${rp} 1`}/>
        </g>
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: handleY - 58, textAlign: 'center', font: `800 80px ${SANS}`, letterSpacing: -2, color: C.ink, whiteSpace: 'pre'}}>
        {[...handle].map((ch, i) => {
          if (i >= shown) return null;
          const p = prog(t, T.type + (i + 1) / cps, 0.12);
          return <span key={i} style={{display: 'inline-block', opacity: p, filter: p < 1 ? `blur(${(1 - p) * 8}px)` : undefined, transform: `translateY(${(1 - p) * 10}px)`}}>{ch}</span>;
        })}
        {t >= T.type - 0.2 && t < T.box && Math.floor(t * 2.5) % 2 === 0 && <span style={{color: C.blue, fontWeight: 400}}>|</span>}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: handleY + 50, textAlign: 'center', font: `600 30px ${SANS}`, color: '#55554F', opacity: prog(t, T.stats - 0.1, 0.3)}}>{withDividers(name)}</div>
      <div style={{position: 'absolute', left: cx - 340, top: handleY + 112, width: 680, display: 'flex', justifyContent: 'space-between', opacity: st, transform: `translateY(${(1 - st) * 14}px)`}}>
        {[[fmt(posts), 'posts'], [null, 'followers'], [fmt(following), 'following']].map(([v, l], i) => (
          <div key={l} style={{width: 220, textAlign: 'center'}}>
            <div style={{font: `800 46px ${SANS}`, color: i === 1 ? C.blue : C.ink, fontVariantNumeric: 'tabular-nums'}}>
              {i === 1 ? (t >= T.click + 0.06 ? <Roll t={t} at={T.click + 0.06} from={fmt(followers)} to={fmt(followers + 1)}/> : fmt(fol)) : v}
            </div>
            <div style={{font: `600 24px ${SANS}`, color: '#8A8A86'}}>{l}</div>
          </div>
        ))}
      </div>
      {t >= T.box && (
        <div style={{position: 'absolute', left: bcx - bw / 2, top: bcy - bh / 2, width: bw, height: bh, borderRadius: lerp(8, 58, m), boxSizing: 'border-box',
          border: `3px solid ${followed ? C.edge : C.blue}`, background: followed ? 'white' : `rgba(59,114,229,${lerp(0.1, 1, m)})`,
          boxShadow: m > 0.5 && !followed ? '0 14px 34px rgba(59,114,229,.4)' : 'none', transform: `scale(${press ? 0.93 : 1})`,
          display: 'grid', placeItems: 'center', font: `800 40px ${SANS}`, color: followed ? C.ink : 'white'}}>
          {m < 0.3 && <Handles p={1 - m / 0.3}/>}
          <span style={{opacity: prog(t, T.pill + 0.24, 0.15), display: 'flex', alignItems: 'center', gap: 12}}>
            {followed ? <><CheckDot size={38} s={pop(t, T.click + 0.05, 0.3)}/>Following</> : 'Follow'}
          </span>
        </div>
      )}
      <RingPulse t={t} at={T.pill + 0.3} x={cx} y={pillY} r0={80} r1={280}/>
      <RingPulse t={t} at={T.click} x={cx} y={pillY} r0={90} r1={340} color="#8FB0F2" dur={0.6}/>
      <RingPulse t={t} at={T.click + 0.1} x={cx} y={avY} r0={ringR} r1={ringR + 120} color="#D62976" dur={0.6} width={5}/>
      <Sparkles t={t} at={T.click + 0.08} x={cx - 240} y={pillY - 40} spread={170} n={6}/>
      <Sparkles t={t} at={T.click + 0.14} x={cx + 240} y={pillY - 40} spread={150} n={5}/>
      {[0, 1, 2, 3].map((k) => {
        const u = prog(t, T.click + 0.12 + k * 0.08, 1.0, Easing.out(Easing.quad));
        if (u <= 0 || u >= 1) return null;
        return <span key={k} style={{position: 'absolute', left: cx + (k - 1.5) * 80 + Math.sin(u * 6 + k) * 18, top: avY - ringR - 30 - u * 260, font: `900 ${44 - (k % 2) * 8}px ${SANS}`,
          color: k % 2 ? C.blue : '#E8457A', opacity: 1 - u}}>♥</span>;
      })}
      {t >= T.click + 0.15 && (
        <div style={{position: 'absolute', left: cx + ringR + 10, top: avY - ringR - 10 - prog(t, T.click + 0.15, 1.2) * 30, transform: `scale(${pop(t, T.click + 0.15, 0.32)})`, transformOrigin: 'left center',
          padding: '10px 20px', borderRadius: 999, background: C.blue, color: 'white', font: `800 26px ${SANS}`, whiteSpace: 'nowrap', boxShadow: '0 10px 24px rgba(59,114,229,.4)'}}>+1 follower</div>
      )}
      {t >= T.cursorIn && t < T.click + 1.2 && (
        <div style={{position: 'absolute', left: px, top: py, transform: `scale(${press ? 0.85 : 1}) rotate(${moving ? -8 : 0}deg)`, filter: moving ? 'blur(2.5px)' : undefined,
          opacity: 1 - prog(t, T.click + 0.8, 0.3)}}><Arrow/></div>
      )}
    </>
  );
};
