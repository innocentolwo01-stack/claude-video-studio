// UI set v7 — Instagram settings rebuilt as animated white UI (Projects/IG-Settings-2026-10-31). Reusable.
// IGSheet: one persistent card whose screens push like the app (title + rows slide), with scrolling, taps,
// toggles, check states, follow requests and an optional overlay. SwitchTracker: the six-switch progress pill.
import React from 'react';
import {Easing, Img, staticFile, interpolateColors} from 'remotion';
import {C, SANS, prog, lerp, clamp, pop, EASE, CheckDot, Spinner} from './kit.jsx';
import {Avatar} from './components.jsx';
import {withDividers} from './cta-v3.jsx';

// ---------- icons (24 px grid, line) ----------
const ICONS = {
  dash: <><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 16v-4M12 16V8M16 16v-6"/></>,
  tools: <><circle cx="10" cy="8" r="4"/><path d="M3 20c0-3.6 3-6 7-6 1.2 0 2.3.2 3.2.6"/><circle cx="18" cy="17" r="2.6"/><path d="M18 12.8v1.4M18 19.8v1.4M13.8 17h1.4M20.8 17h1.4"/></>,
  card: <><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6 15h4"/></>,
  lock: <><rect x="5" y="10.5" width="14" height="10.5" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></>,
  starc: <><circle cx="12" cy="12" r="9.5"/><path d="M12 7l1.5 3.1 3.4.5-2.5 2.4.6 3.4-3-1.6-3 1.6.6-3.4-2.5-2.4 3.4-.5z"/></>,
  cross: <><rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><path d="M17.25 14v7M13.75 17.5h7"/></>,
  block: <><circle cx="12" cy="12" r="9.5"/><path d="M5.3 5.3l13.4 13.4"/></>,
  story: <><path d="M12 2.5a9.5 9.5 0 0 1 0 19"/><path d="M12 21.5A9.5 9.5 0 0 1 2.5 12 9.5 9.5 0 0 1 12 2.5" strokeDasharray="2.4 3"/><path d="M4.5 4.5l15 15"/></>,
  friends: <><circle cx="9" cy="8" r="3.6"/><path d="M2.5 20c0-3.6 2.9-5.8 6.5-5.8s6.5 2.2 6.5 5.8"/><path d="M15.5 4.6a3.4 3.4 0 0 1 0 6.6M17.8 14.6c2.2.6 3.7 2.4 3.7 5.4"/></>,
  send: <><path d="M21.5 2.5L10.6 13.4"/><path d="M21.5 2.5L14.8 21.5l-4.2-8.1-8.1-4.2z"/></>,
  at: <><circle cx="12" cy="12" r="4"/><path d="M16 12v1.6a2.6 2.6 0 0 0 5.2 0V12a9.2 9.2 0 1 0-3.6 7.3"/></>,
  comment: <path d="M20.6 12a8.6 8.6 0 0 1-12.7 7.6L3 21l1.4-4.7A8.6 8.6 0 1 1 20.6 12z"/>,
  repeat: <><path d="M17 2.5l3.5 3.5-3.5 3.5"/><path d="M3.5 11V9.5A3.5 3.5 0 0 1 7 6h13.5"/><path d="M7 21.5L3.5 18 7 14.5"/><path d="M20.5 13v1.5A3.5 3.5 0 0 1 17 18H3.5"/></>,
  restrict: <><circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="10" r="3"/><path d="M6.8 18.2c1.2-2 3-3 5.2-3s4 1 5.2 3"/></>,
  alert: <><circle cx="12" cy="12" r="9.5"/><path d="M12 7v6.2M12 16.6v.4"/></>,
  addUser: <><circle cx="10" cy="8" r="4"/><path d="M2.5 20.5c0-4 3.3-6.5 7.5-6.5 1.6 0 3 .4 4.3 1"/><path d="M19 13.5v7M15.5 17h7"/></>,
  star: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>,
  bellOff: <><path d="M6.5 9a5.5 5.5 0 0 1 9.4-3.9M18 9.5v4.2l2 3.3H8.5"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/><path d="M3.5 3.5l17 17"/></>,
  prefs: <><rect x="3" y="3" width="13" height="13" rx="2.5"/><rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M12.5 12.3v5l4-2.5z"/></>,
  heartOff: <><path d="M12 20.3S3.5 15.3 3.5 9A4.6 4.6 0 0 1 12 6.4 4.6 4.6 0 0 1 20.5 9c0 6.3-8.5 11.3-8.5 11.3z"/><path d="M3.5 3.5l17 17"/></>,
  help: <><circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="4"/><path d="M5.3 5.3l3.9 3.9M14.8 14.8l3.9 3.9M18.7 5.3l-3.9 3.9M9.2 14.8l-3.9 3.9"/></>,
  shield: <><path d="M12 2.5l8 3v6.2c0 4.6-3.4 8.6-8 9.8-4.6-1.2-8-5.2-8-9.8V5.5z"/><path d="M12 8.2l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.2-2.4 1.2.5-2.6-1.9-1.8 2.6-.4z"/></>,
  person: <><circle cx="12" cy="8" r="4.2"/><path d="M4 21c0-4.4 3.6-7.2 8-7.2s8 2.8 8 7.2"/></>,
  info: <><circle cx="12" cy="12" r="9.5"/><path d="M12 11v6M12 7.4v.4"/></>,
  contacts: <><rect x="5" y="2.5" width="15" height="19" rx="2.5"/><circle cx="12.5" cy="10" r="2.6"/><path d="M8.8 16.5c.6-1.9 2-3 3.7-3s3.1 1.1 3.7 3"/><path d="M3 7h3M3 12h3M3 17h3"/></>,
  link: <><path d="M10 14a4.6 4.6 0 0 0 6.5 0l3-3A4.6 4.6 0 0 0 13 4.5l-1.3 1.3"/><path d="M14 10a4.6 4.6 0 0 0-6.5 0l-3 3a4.6 4.6 0 0 0 6.5 6.5l1.3-1.3"/></>,
  share: <><circle cx="18" cy="5" r="2.8"/><circle cx="6" cy="12" r="2.8"/><circle cx="18" cy="19" r="2.8"/><path d="M8.5 13.4l7 4.2M15.5 6.4l-7 4.2"/></>,
  tag: <><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.8-3.8 3.8-6 7.5-6s6.7 2.2 7.5 6"/></>,
  pin: <><path d="M12 21.5s-7-6.2-7-11.7a7 7 0 0 1 14 0c0 5.5-7 11.7-7 11.7z"/><circle cx="12" cy="9.8" r="2.6"/></>,
  music: <><path d="M9 18V5.5l11-2.2V16"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></>,
  more: <><circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/></>,
  translate: <><path d="M3 4.5h11v9H8.5L5 16.5v-3H3z"/><path d="M14 9.5h7v9h-2v3l-3.2-3H11v-3"/><path d="M6 7.5h5M8.5 6.2v1.3M9.8 7.5c-.4 2-1.6 3.4-3.3 4"/></>,
  template: <><rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M5 16H4.5A1.5 1.5 0 0 1 3 14.5v-10A1.5 1.5 0 0 1 4.5 3h10A1.5 1.5 0 0 1 16 4.5V5"/><path d="M14.5 11.5v6M11.5 14.5h6"/></>,
  download: <path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>,
  bookmark: <path d="M6 2.8h12v18.4l-6-4.6-6 4.6z"/>,
  bot: <><rect x="4" y="7.5" width="16" height="12" rx="3.5"/><path d="M12 4v3.5M2 12.5v3M22 12.5v3"/><circle cx="12" cy="3.2" r="1.1"/><circle cx="9" cy="13.2" r="1.3"/><circle cx="15" cy="13.2" r="1.3"/></>,
  eyeOff: <><path d="M3 12s3.3-6.5 9-6.5 9 6.5 9 6.5-3.3 6.5-9 6.5S3 12 3 12z"/><circle cx="12" cy="12" r="3"/><path d="M4 4l16 16"/></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5l5 5"/></>,
  back: <path d="M20 12H5M11 5l-7 7 7 7"/>,
  chev: <path d="M9 5l7 7-7 7"/>,
  down: <path d="M5 9l7 7 7-7"/>,
};
export const Ico = ({name, size = 44, color = C.ink, sw = 1.9, fill = 'none', style}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={{flex: 'none', ...style}}>
    {name === 'aa' ? <text x="1.5" y="17.5" fontSize="14.5" fontWeight="700" fill={color} stroke="none" fontFamily="Manrope">Aa</text> : ICONS[name]}
  </svg>
);

// ---------- real logos ----------
export const FbLogo = ({size = 40}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{flex: 'none'}}>
    <circle cx="12" cy="12" r="11.6" fill="white"/>
    <path fill="#0866FF" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);
export const GoogleG = ({size = 48}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" style={{flex: 'none'}}>
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
  </svg>
);
export const IgLogo = ({size = 40, radius}) => <Img src={staticFile('logos/instagram.png')} style={{width: size, height: size, borderRadius: radius ?? size * 0.24, flex: 'none'}}/>;

// ---------- privacy ----------
// Private info is never rendered: a frosted placeholder stands in for it.
export const Redact = ({w = 280, size = 32, dark}) => (
  <span style={{position: 'relative', display: 'inline-block', width: w, height: size * 1.3, verticalAlign: 'middle', borderRadius: 10, overflow: 'hidden',
    background: dark ? '#2A2A2A' : '#ECECE9', border: `1.5px solid ${dark ? '#3A3A3A' : C.line}`, boxSizing: 'border-box'}}>
    <span style={{position: 'absolute', left: 10, top: -2, font: `700 ${size}px ${SANS}`, color: '#6A6A66', filter: 'blur(8px)', whiteSpace: 'nowrap'}}>Xxxxxx Xxxxxxxxxxxx</span>
  </span>
);
export const BlurAvatar = ({size = 84}) => (
  <div style={{width: size, height: size, borderRadius: '50%', overflow: 'hidden', flex: 'none', border: `2px solid ${C.edge}`, boxSizing: 'border-box'}}>
    <div style={{width: '100%', height: '100%', filter: 'blur(7px)', transform: 'scale(1.3)', background: 'radial-gradient(circle at 50% 38%, #C9A88A 0 20%, #2C3E5A 21% 58%, #1A2638 59%)'}}/>
  </div>
);
export const InitialAvatar = ({size = 84, initials, color = C.blue}) => (
  <div style={{width: size, height: size, borderRadius: '50%', flex: 'none', display: 'grid', placeItems: 'center', color: 'white', font: `800 ${size * 0.36}px ${SANS}`,
    background: `linear-gradient(135deg, ${color}, ${color}AA)`, border: `2px solid ${color}`, boxSizing: 'border-box'}}>{initials}</div>
);

// ---------- toggle ----------
// onAt/offAt animate it; init = starting state (0 off, 1 on).
export const togP = (t, onAt, offAt, init = 0) => {
  let p = init;
  if (onAt !== undefined) p = Math.max(p, prog(t, onAt, 0.24, Easing.out(Easing.cubic)));
  if (offAt !== undefined) p *= 1 - prog(t, offAt, 0.24, Easing.out(Easing.cubic));
  return p;
};
export const Toggle = ({p, w = 96, h = 56, dark, color = C.blue}) => {
  const W = w - 4, k = h - 12;
  const squash = Math.sin(p * Math.PI) * 0.4;
  const kw = k * (1 + squash);
  return (
    <div style={{position: 'relative', width: w, height: h, borderRadius: h / 2, boxSizing: 'border-box', flex: 'none',
      background: interpolateColors(p, [0, 1], [dark ? '#3A3A3A' : '#E6E6E2', color]), border: `2px solid ${interpolateColors(p, [0, 1], [dark ? '#4A4A4A' : C.edge, color])}`}}>
      <div style={{position: 'absolute', top: (h - 4 - k) / 2, left: 4 + p * (W - 8 - kw), width: kw, height: k, borderRadius: k / 2, background: 'white', boxShadow: '0 2px 6px rgba(0,0,0,.22)'}}/>
    </div>
  );
};

// ---------- selection rectangle (absolute) ----------
export const SelRect = ({t, at, outAt, x, y, w, h, color = C.blue, r = 14}) => {
  if (t < at) return null;
  const p = prog(t, at, 0.22);
  const o = outAt !== undefined ? 1 - prog(t, outAt, 0.2) : 1;
  if (o <= 0) return null;
  const dot = (s) => <span style={{position: 'absolute', width: 18, height: 18, borderRadius: 9, background: color, border: '3px solid white', ...s}}/>;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: r, border: `3px solid ${color}`, background: `${color}14`, boxSizing: 'border-box',
      opacity: p * o, transform: `scale(${lerp(0.96, 1, p)})`}}>
      {dot({left: -10, top: -10})}{dot({right: -10, bottom: -10})}
    </div>
  );
};

// ---------- IGSheet ----------
export const SHEET = {x: 90, y: 450, w: 900, h: 980, head: 116};
const RH = {section: 80, nav: 94, toggle: 100, check: 94, account: 124, request: 124, text: 110, button: 130, field: 120, pick: 92, node: 200};
const rowH = (r, t) => {
  const h = r.h ?? RH[r.type] ?? 94;
  return r.act === 'delete' ? h * (1 - prog(t, r.actAt + 0.12, 0.32, Easing.inOut(Easing.cubic))) : h;
};
export const layoutRows = (rows, t) => { let y = 0; return rows.map((r) => { const o = {y, h: rowH(r, t)}; y += o.h; return o; }); };
export const scrollAt = (t, moves = []) => moves.reduce((y, m) => lerp(y, m.to, prog(t, m.t, m.dur ?? 0.55, m.ease ?? Easing.inOut(Easing.cubic))), 0);
export const rowRect = (sc, id, t, B = SHEET) => {
  const L = layoutRows(sc.rows, t);
  const i = sc.rows.findIndex((r) => r.id === id);
  const y = B.y + B.head + L[i].y - scrollAt(t, sc.scroll);
  return {x: B.x, y, w: B.w, h: L[i].h, cy: y + L[i].h / 2};
};
export const togglePt = (sc, id, t, B = SHEET) => {
  const r = rowRect(sc, id, t, B);
  const row = sc.rows.find((q) => q.id === id);
  return [B.x + B.w - 40 - 48, row.sub ? r.y + 52 : r.cy];
};
// buttons of a follow-request row
export const reqBtn = (sc, id, which, t, B = SHEET) => {
  const r = rowRect(sc, id, t, B);
  return [which === 'delete' ? B.x + B.w - 40 - 70 : B.x + B.w - 40 - 140 - 14 - 75, r.cy];
};

const lastState = (states = [], t) => states.reduce((s, q) => (t >= q[0] ? q : s), [-1, 'none']);
const mute = '#8A8A86';
const Chev = () => <Ico name="chev" size={30} color="#B4B4AF" sw={2.4}/>;

const Row = ({r, t, w, pressed, dark}) => {
  const ink = dark ? '#F2F2F2' : C.ink;
  const lx = r.icon ? 112 : 40;
  const base = {position: 'absolute', inset: 0, fontFamily: SANS, color: ink};
  switch (r.type) {
    case 'section':
      return (
        <div style={base}>
          {!r.first && <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 12, background: C.soft, borderTop: `1.5px solid ${C.line}`, borderBottom: `1.5px solid ${C.line}`}}/>}
          <div style={{position: 'absolute', left: 40, bottom: 16, font: `${r.strong ? 800 : 600} ${r.strong ? 32 : 26}px ${SANS}`, color: r.strong ? ink : mute}}>{r.label}</div>
        </div>
      );
    case 'nav':
      return (
        <div style={{...base, display: 'flex', alignItems: 'center', padding: '0 40px', gap: 26, background: pressed ? `rgba(0,0,0,${0.06 * pressed})` : undefined}}>
          {r.icon && <Ico name={r.icon} size={42}/>}
          <div style={{flex: 1, font: `500 33px ${SANS}`}}>{r.label}</div>
          {r.value && <div style={{font: `500 29px ${SANS}`, color: mute}}>{r.value}</div>}
          <Chev/>
        </div>
      );
    case 'toggle': {
      const p = togP(t, r.onAt, r.offAt, r.on ? 1 : 0);
      return (
        <div style={{...base, background: pressed ? `rgba(0,0,0,${0.05 * pressed})` : undefined}}>
          {r.icon && <div style={{position: 'absolute', left: 40, top: r.sub ? 30 : '50%', marginTop: r.sub ? 0 : -21}}><Ico name={r.icon} size={42}/></div>}
          <div style={{position: 'absolute', left: lx, right: 190, top: r.sub ? 26 : 0, bottom: r.sub ? undefined : 0, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
            <div style={{font: `600 33px/1.3 ${SANS}`}}>{r.label}</div>
            {r.sub && <div style={{font: `500 24px/1.38 ${SANS}`, color: mute, marginTop: 8}}>{r.sub}</div>}
          </div>
          <div style={{position: 'absolute', right: 40, top: r.sub ? 24 : '50%', marginTop: r.sub ? 0 : -28}}><Toggle p={p} dark={dark}/></div>
        </div>
      );
    }
    case 'check': {
      const [at, s] = lastState(r.states, t);
      const pp = pop(t, at, 0.3);
      const shake = s === 'amber' ? Math.sin((t - at) * 60) * 6 * Math.max(0, 1 - (t - at) / 0.4) : 0;
      return (
        <div style={{...base, display: 'flex', alignItems: 'center', padding: '0 40px', background: pressed ? `rgba(0,0,0,${0.06 * pressed})` : undefined}}>
          <div style={{flex: 1, font: `500 32px ${SANS}`}}>{r.label}</div>
          <div style={{width: 46, height: 46, display: 'grid', placeItems: 'center', transform: `translateX(${shake}px)`}}>
            {s === 'green' && <CheckDot size={46} s={pp}/>}
            {s === 'amber' && <div style={{width: 46, height: 46, borderRadius: 23, background: C.amber, color: 'white', display: 'grid', placeItems: 'center', font: `900 30px ${SANS}`, transform: `scale(${pp})`}}>!</div>}
            {s === 'spin' && <Spinner t={t} size={40} color="#B4B4AF"/>}
            {s === 'none' && <div style={{width: 40, height: 40, borderRadius: 20, border: `3px solid ${C.edge}`, boxSizing: 'border-box'}}/>}
          </div>
        </div>
      );
    }
    case 'pick': {
      const p = r.pickAt !== undefined ? pop(t, r.pickAt, 0.3) : 0;
      return (
        <div style={{...base, display: 'flex', alignItems: 'center', padding: '0 40px', background: pressed ? `rgba(0,0,0,${0.06 * pressed})` : undefined}}>
          <div style={{flex: 1, font: `500 32px ${SANS}`}}>{r.label}</div>
          <div style={{position: 'relative', width: 44, height: 44}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 22, border: `3px solid ${C.edge}`, boxSizing: 'border-box'}}/>
            {p > 0 && <div style={{position: 'absolute', inset: 0, transform: `scale(${p})`}}><CheckDot size={44} color={C.blue}/></div>}
          </div>
        </div>
      );
    }
    case 'account':
      return (
        <div style={{...base, display: 'flex', alignItems: 'center', padding: '0 40px', gap: 26}}>
          <div style={{position: 'relative', width: 84, height: 84, flex: 'none'}}>
            {r.avatar === 'head' ? <Avatar t={t} size={84}/> : <BlurAvatar size={84}/>}
            <div style={{position: 'absolute', right: -8, bottom: -6, borderRadius: 10, border: '3px solid white', background: 'white', lineHeight: 0}}>
              {r.badge === 'ig' ? <IgLogo size={32} radius={9}/> : <FbLogo size={32}/>}
            </div>
          </div>
          <div>
            <div style={{font: `700 32px ${SANS}`}}>{r.redact ? <Redact w={330}/> : r.name}</div>
            <div style={{font: `500 27px ${SANS}`, color: mute, marginTop: 4}}>{r.sub}</div>
          </div>
        </div>
      );
    case 'request': {
      const del = r.act === 'delete' ? prog(t, r.actAt + 0.08, 0.3, Easing.in(Easing.cubic)) : 0;
      const conf = r.act === 'confirm' && t >= r.actAt + 0.06;
      const press = (k) => (r.act === k && t > r.actAt - 0.04 && t < r.actAt + 0.1 ? 0.9 : 1);
      const bot = r.botAt !== undefined ? pop(t, r.botAt, 0.3) : 0;
      const st = r.stampAt !== undefined && t >= r.stampAt ? prog(t, r.stampAt, 0.22, Easing.out(Easing.cubic)) : 0;
      const sc = r.stamp === 'fake' ? C.red : C.green;
      const btn = (bg, fg, bd) => ({height: 66, borderRadius: 16, display: 'grid', placeItems: 'center', font: `700 27px ${SANS}`, background: bg, color: fg, border: `2px solid ${bd}`, boxSizing: 'border-box'});
      return (
        <div style={{...base, overflow: 'hidden'}}>
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', padding: '0 40px', gap: 24, transform: `translateX(${-del * 460}px)`, opacity: 1 - del}}>
            <InitialAvatar size={84} initials={r.initials} color={r.color}/>
            <div style={{flex: 1, minWidth: 0}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                <span style={{font: `700 29px ${SANS}`, whiteSpace: 'nowrap'}}>{r.handle}</span>
                {bot > 0 && <span style={{display: 'inline-flex', alignItems: 'center', gap: 6, padding: '3px 12px 3px 8px', borderRadius: 999, background: '#FDF3E2', border: `2px solid #F2D29A`,
                  color: '#B07414', font: `800 20px ${SANS}`, transform: `scale(${bot})`}}><Ico name="bot" size={24} color="#B07414" sw={2.2}/>bot?</span>}
              </div>
              <div style={{font: `500 25px ${SANS}`, color: mute, marginTop: 2, whiteSpace: 'nowrap'}}>{r.name}</div>
            </div>
            {conf ? (
              <div style={{...btn('#E5F6EC', C.green, '#BFE6CE'), width: 300, transform: `scale(${pop(t, r.actAt + 0.06, 0.3)})`, gap: 8, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <CheckDot size={30}/>Confirmed
              </div>
            ) : (
              <>
                <div style={{...btn(C.blue, 'white', C.blue), width: 150, transform: `scale(${press('confirm')})`}}>Confirm</div>
                <div style={{...btn(C.soft, C.ink, C.line), width: 140, transform: `scale(${press('delete')})`}}>Delete</div>
              </>
            )}
          </div>
          {st > 0 && (
            <div style={{position: 'absolute', left: 300 - del * 460, top: '50%', marginTop: -36, height: 72, padding: '0 22px', display: 'grid', placeItems: 'center', borderRadius: 12,
              border: `5px solid ${sc}`, color: sc, background: 'rgba(255,255,255,.88)', font: `900 44px ${SANS}`, letterSpacing: 4,
              opacity: st * (1 - del), transform: `rotate(-9deg) scale(${lerp(1.7, 1, st)})`}}>{r.stamp === 'fake' ? 'FAKE' : 'REAL'}</div>
          )}
        </div>
      );
    }
    case 'text':
      return <div style={{...base, padding: '18px 40px 0', font: `500 25px/1.42 ${SANS}`, color: mute}}>{r.text}</div>;
    case 'field':
      return (
        <div style={{...base, padding: '14px 40px 0'}}>
          <div style={{font: `700 26px ${SANS}`, marginBottom: 10}}>{r.label}</div>
          <div style={{minHeight: 64, borderRadius: 16, background: C.soft, border: `2px solid ${C.line}`, boxSizing: 'border-box', padding: '14px 20px', display: 'flex', alignItems: 'flex-start',
            font: `500 27px/1.4 ${SANS}`, color: r.placeholder ? mute : ink, whiteSpace: 'pre-line', position: 'relative'}}>
            <span style={{flex: 1}}>{r.value}</span>
            {r.select && <Ico name="down" size={30} color={mute} sw={2.4}/>}
            {r.count && <span style={{position: 'absolute', right: 18, bottom: 10, font: `500 21px ${SANS}`, color: mute}}>{r.count}</span>}
          </div>
        </div>
      );
    case 'button': {
      const press = r.pressAt !== undefined && t > r.pressAt - 0.05 && t < r.pressAt + 0.12 ? 0.94 : 1;
      const ring = r.pulseAt !== undefined ? prog(t, r.pulseAt, 0.6, Easing.out(Easing.cubic)) : 0;
      return (
        <div style={{...base, padding: '20px 40px'}}>
          <div style={{position: 'relative', height: r.h ? r.h - 40 : 90, borderRadius: 20, background: r.color ?? C.blue, color: 'white', display: 'grid', placeItems: 'center',
            font: `800 34px ${SANS}`, transform: `scale(${press})`, boxShadow: '0 12px 30px rgba(59,114,229,.32)'}}>
            {r.label}
            {ring > 0 && ring < 1 && <div style={{position: 'absolute', inset: -ring * 26, borderRadius: 20 + ring * 26, border: `4px solid ${C.blue}`, opacity: 1 - ring}}/>}
          </div>
        </div>
      );
    }
    case 'node':
      return <div style={base}>{r.render(t, w)}</div>;
    default:
      return null;
  }
};

// screens: [{at, title, rows, scroll?: [{t, to, dur?}], back?: false, right?: 'Done', fx?: 'push' | 'fade'}]
// taps: [{t, id}] — the row (on the screen showing at t) gets a press highlight.
export const IGSheet = ({t, at, exitAt, screens, taps = [], B = SHEET, overlay}) => {
  if (t < at) return null;
  const inP = prog(t, at, 0.42);
  const outP = exitAt !== undefined ? prog(t, exitAt, 0.28, Easing.in(Easing.quad)) : 0;
  if (outP >= 1) return null;
  let k = 0;
  screens.forEach((s, i) => { if (t >= s.at) k = i; });
  const cur = screens[k];
  const fade = cur.fx === 'fade';
  const tp = k > 0 ? prog(t, cur.at, fade ? 0.24 : 0.42) : 1;
  const panel = (s, role) => {
    let dx = 0, op = 1, bl = 0;
    if (role === 'in') { dx = fade ? 0 : (1 - tp) * B.w * 0.42; op = tp; bl = (1 - tp) * 6; }
    if (role === 'out' && !fade) { dx = -tp * B.w * 0.22; op = 1 - tp; bl = tp * 4; }
    const sy = scrollAt(t, s.scroll);
    const v = Math.abs(scrollAt(t + 1 / 60, s.scroll) - scrollAt(t - 1 / 60, s.scroll)) * 30;
    const L = layoutRows(s.rows, t);
    const press = (id) => taps.reduce((m, q) => {
      if (q.id !== id || t < q.t - 0.05 || t > q.t + 0.4) return m;
      return Math.max(m, t < q.t ? 1 : 1 - (t - q.t) / 0.4);
    }, 0);
    return (
      <div key={`${s.title}${role}`} style={{position: 'absolute', inset: 0, opacity: op, transform: `translateX(${dx}px)`, filter: bl > 0.1 ? `blur(${bl}px)` : undefined, background: fade ? 'white' : undefined}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: B.head, display: 'flex', alignItems: 'center', gap: 22, padding: '0 34px', boxSizing: 'border-box',
          borderBottom: `1.5px solid ${C.line}`, background: 'white', zIndex: 2}}>
          {s.back !== false && <Ico name="back" size={44} sw={2.3}/>}
          <div style={{flex: 1, font: `800 40px ${SANS}`, letterSpacing: -0.8, color: C.ink, whiteSpace: 'nowrap'}}>{s.title}</div>
          {s.right && <div style={{font: `700 31px ${SANS}`, color: C.blue}}>{s.right}</div>}
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: B.head, bottom: 0, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: -sy, filter: v > 300 ? `blur(${Math.min(5, v / 700)}px)` : undefined}}>
            {s.rows.map((r, i) => (
              <div key={r.id ?? i} style={{position: 'absolute', left: 0, width: B.w, top: L[i].y, height: L[i].h, overflow: r.type === 'request' ? 'hidden' : undefined}}>
                <Row r={r} t={t} w={B.w} pressed={r.id ? press(r.id) : 0}/>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', left: B.x, top: B.y, width: B.w, height: B.h, borderRadius: 34, background: 'white', border: `2px solid ${C.edge}`, boxSizing: 'border-box', overflow: 'hidden',
      boxShadow: '0 30px 80px rgba(0,0,0,.12), 0 2px 6px rgba(0,0,0,.05)',
      opacity: inP * (1 - outP), transform: `translateY(${(1 - inP) * 34}px) scale(${lerp(0.96, 1, inP) * lerp(1, 0.96, outP)})`,
      filter: inP < 1 || outP > 0 ? `blur(${(1 - inP) * 9 + outP * 9}px)` : undefined}}>
      {tp < 1 && panel(screens[k - 1], 'out')}
      {panel(cur, tp < 1 ? 'in' : 'solo')}
      {overlay && overlay(t)}
    </div>
  );
};

// ---------- six-switch tracker ----------
export const PILL = {x: 246, y: 128, w: 588, h: 76};
export const slotPos = (i) => [398 + i * 76, PILL.y + PILL.h / 2];
export const MiniToggle = ({p, s = 1, dark}) => <div style={{transform: `scale(${s})`}}><Toggle p={p} w={60} h={34} dark={dark}/></div>;

// Six toggles from the hook fly up into the pill (one per setting).
// T: {pop, flip, fly} — pop/flip staggered per toggle; fly = take-off of the first.
export const HOOK_SW = {y: 1440, gap: 150, w: 120, h: 68, flyDur: 0.42, stagger: 0.035};
export const swLand = (T, i) => T.fly + i * HOOK_SW.stagger + HOOK_SW.flyDur;
export const HookSwitches = ({t, T}) => {
  if (t < T.pop) return null;
  return (
    <>
      {Array.from({length: 6}, (_, i) => {
        const land = swLand(T, i);
        if (t >= land) return null;
        const x0 = 540 + (i - 2.5) * HOOK_SW.gap, y0 = HOOK_SW.y;
        const [x1, y1] = slotPos(i);
        const u = prog(t, T.fly + i * HOOK_SW.stagger, HOOK_SW.flyDur, Easing.inOut(Easing.cubic));
        const x = lerp(x0, x1, u) + Math.sin(u * Math.PI) * (i - 2.5) * 40;
        const y = lerp(y0, y1, u) - Math.sin(u * Math.PI) * 120;
        const s = lerp(1, 0.5, u) * pop(t, T.pop + i * 0.04, 0.3);
        const p = togP(t, T.flip + i * 0.045, T.fly + i * HOOK_SW.stagger + 0.12, 0);
        return (
          <div key={i} style={{position: 'absolute', left: x - HOOK_SW.w / 2, top: y - HOOK_SW.h / 2, transform: `scale(${s})`, filter: u > 0.05 && u < 0.95 ? 'blur(1.5px)' : undefined}}>
            <Toggle p={p} w={HOOK_SW.w} h={HOOK_SW.h}/>
          </div>
        );
      })}
    </>
  );
};

// active: [[t, n]] (n = 1..6); done: [{t, from: [x, y]}] in order — a spark flies to the slot, then it flips on.
export const SwitchTracker = ({t, at, lands = [], outAt, active = [], done = [], dark}) => {
  if (t < at || (outAt !== undefined && t >= outAt)) return null;
  const inP = prog(t, at, 0.3);
  let n = 0, nAt = 0;
  active.forEach(([ta, i]) => { if (t >= ta) { n = i; nAt = ta; } });
  return (
    <>
      <div style={{position: 'absolute', left: PILL.x, top: PILL.y, width: PILL.w, height: PILL.h, borderRadius: PILL.h / 2, boxSizing: 'border-box', opacity: inP,
        background: dark ? C.card : 'white', border: `2px solid ${dark ? C.cardLine : C.edge}`, boxShadow: dark ? 'none' : '0 10px 30px rgba(0,0,0,.08)'}}>
        <div style={{position: 'absolute', left: 26, top: 0, bottom: 0, width: 96, display: 'flex', alignItems: 'center', font: `800 30px ${SANS}`, color: C.blue, fontVariantNumeric: 'tabular-nums'}}>
          {n > 0 && <span style={{transform: `scale(${pop(t, nAt, 0.3)})`}}>{n}<span style={{color: dark ? C.nightDim : mute}}>/6</span></span>}
        </div>
      </div>
      {Array.from({length: 6}, (_, i) => {
        if (lands[i] !== undefined && t < lands[i]) return null;
        const [x, y] = slotPos(i);
        const d = done[i];
        const p = d ? togP(t, d.t + 0.42) : 0;
        const isActive = n === i + 1;
        const ring = isActive ? prog(t, nAt, 0.25) : 0;
        return (
          <div key={i} style={{position: 'absolute', left: x - 30, top: y - 17}}>
            {ring > 0 && <div style={{position: 'absolute', inset: -7, borderRadius: 24, border: `3px solid ${C.blue}`, opacity: ring, transform: `scale(${lerp(1.3, 1, ring)})`}}/>}
            <MiniToggle p={p} dark={dark} s={d ? 1 + 0.18 * Math.sin(prog(t, d.t + 0.42, 0.3) * Math.PI) : 1}/>
          </div>
        );
      })}
      {done.map((d, i) => {
        const u = prog(t, d.t, 0.42, Easing.inOut(Easing.cubic));
        if (!d || u <= 0 || u >= 1) return null;
        const [x1, y1] = slotPos(i);
        const pt = (uu) => [lerp(d.from[0], x1, uu) + Math.sin(uu * Math.PI) * 120, lerp(d.from[1], y1, uu) - Math.sin(uu * Math.PI) * 60];
        return [0, 0.06, 0.12, 0.18].map((lag, k) => {
          const [x, y] = pt(Math.max(0, u - lag));
          const r = 14 - k * 3;
          return <div key={`${i}-${k}`} style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: r, background: C.blue, opacity: 1 - k * 0.22,
            boxShadow: k === 0 ? '0 0 18px rgba(59,114,229,.8)' : undefined}}/>;
        });
      })}
    </>
  );
};
