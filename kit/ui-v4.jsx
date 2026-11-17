// UI set v4 — scenes for trial-reel version B (Projects/Voice-2026-10-31/TREATMENT-B.md). Reusable.
import {BRAND} from '../brand.js';
import React from 'react';
import {Easing} from 'remotion';
import {C, SANS, SERIF, MONO, prog, pop, enter, lerp, clamp, Head, CheckDot} from './kit.jsx';
import {Footage, STYLE_LABEL} from './ui-v3.jsx';
import {RingPulse, Sparkles} from './cta-v3.jsx';

const rnd = (k) => { const s = Math.sin(k * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const panel = {background: 'white', border: `2px solid ${C.edge}`, borderRadius: 26, boxShadow: '0 22px 60px rgba(0,0,0,.10)', boxSizing: 'border-box', fontFamily: SANS, color: C.ink};
const MiniHead = ({t, size, mood, bg = 'white', border = C.edge}) => (
  <div style={{position: 'relative', width: size, height: size, borderRadius: '50%', overflow: 'hidden', background: bg, border: `2px solid ${border}`, boxSizing: 'border-box', flex: 'none'}}>
    <Head t={t} x={size / 2} y={size / 2 + size * 0.05} size={size * 1.1} mood={mood}/>
  </div>
);

// ---------- IDBadge: staff badge swinging on a lanyard ----------
export const badgePose = (t, at, exitAt) => {
  const u = Math.max(0, t - at);
  const drop = prog(t, at, 0.5, Easing.out(Easing.back(1.3)));
  const out = exitAt !== undefined ? prog(t, exitAt, 0.4, Easing.in(Easing.cubic)) : 0;
  const ang = 16 * Math.exp(-3.2 * u) * Math.cos(8.5 * u);
  return {dy: (1 - drop) * -1000 - out * 1250, ang: ang - out * 12};
};
// local point (lx from badge left, ly from `top`) → screen, following the swing (pivot at the lanyard top)
export const badgePoint = (t, at, exitAt, x, top, w, lx, ly) => {
  const {dy, ang} = badgePose(t, at, exitAt);
  const a = (ang * Math.PI) / 180, ox = x, oy = dy;
  const px = x - w / 2 + lx - ox, py = top + ly + dy - oy;
  return [ox + px * Math.cos(a) - py * Math.sin(a), oy + px * Math.sin(a) + py * Math.cos(a)];
};
export const IDBadge = ({t, at, exitAt, x = 540, top = 470, w = 460, h = 640, photo, name, role, owner = BRAND.handle}) => {
  if (t < at) return null;
  const {dy, ang} = badgePose(t, at, exitAt);
  if (dy < -1200) return null;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${dy}px) rotate(${ang}deg)`, transformOrigin: `${x}px 0px`}}>
      <svg width={1080} height={top + 80} style={{position: 'absolute', left: 0, top: -40}}>
        <polygon points={`${x - 120},0 ${x - 76},0 ${x - 6},${top + 60} ${x - 42},${top + 60}`} fill={C.blue}/>
        <polygon points={`${x + 76},0 ${x + 120},0 ${x + 42},${top + 60} ${x + 6},${top + 60}`} fill="#2F62D0"/>
        <rect x={x - 34} y={top + 36} width={68} height={44} rx={10} fill="#C9CCD3" stroke="#9EA3AD" strokeWidth={3}/>
      </svg>
      <div style={{position: 'absolute', left: x - w / 2, top: top + 30, width: w, height: h, ...panel, borderRadius: 34, overflow: 'hidden'}}>
        <div style={{height: 120, background: `linear-gradient(135deg, #5B8CF0, ${C.blue})`, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', padding: '0 30px 22px', boxSizing: 'border-box', color: 'white'}}>
          <span style={{font: `900 26px ${SANS}`, letterSpacing: 5}}>STAFF</span>
          <span style={{font: `700 22px ${MONO}`}}>ID 0001</span>
        </div>
        <span style={{position: 'absolute', left: w / 2 - 45, top: 22, width: 90, height: 18, borderRadius: 9, background: 'rgba(255,255,255,.55)'}}/>
        <div style={{position: 'absolute', left: w / 2 - 110, top: 150, width: 220, height: 220, borderRadius: 110, border: '6px solid white', boxShadow: `0 0 0 3px ${C.edge}`, background: C.soft,
          display: 'grid', placeItems: 'center', boxSizing: 'border-box'}}>{photo}</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 398, textAlign: 'center'}}>
          <div style={{font: `800 58px ${SANS}`, letterSpacing: -1.5}}>{name}</div>
          <div style={{font: `700 28px ${SANS}`, color: C.blue, marginTop: 2}}>{role}</div>
        </div>
        <div style={{position: 'absolute', left: 34, right: 34, bottom: 28, display: 'flex', alignItems: 'center', gap: 14, paddingTop: 20, borderTop: `2px dashed ${C.line}`}}>
          <MiniHead t={t} size={54}/>
          <span style={{font: `700 22px ${SANS}`, color: '#55554F'}}>Hired by {owner}</span>
          <span style={{marginLeft: 'auto', display: 'flex', gap: 3, height: 40, alignItems: 'stretch'}}>
            {Array.from({length: 14}, (_, i) => <span key={i} style={{width: 2 + Math.round(rnd(i) * 4), background: C.ink}}/>)}
          </span>
        </div>
      </div>
    </div>
  );
};

// ---------- ConfirmDialog: "Go back to manual editing?" ----------
const DLG_H = 430;
export const dialogBtn = (x, y, w, i) => { const bw = (w - 80) / 2; return [x - w / 2 + 30 + i * (bw + 20) + bw / 2, y + DLG_H - 30 - 50]; };
export const DialogIcon = () => (
  <svg width={70} height={70} viewBox="0 0 70 70">
    <rect x="1.5" y="1.5" width="67" height="67" rx="16" fill={C.soft} stroke={C.edge} strokeWidth="3"/>
    <rect x="12" y="18" width="22" height="9" rx="3" fill={C.blue}/><rect x="37" y="18" width="20" height="9" rx="3" fill="#8FB0F2"/>
    <rect x="12" y="31" width="14" height="9" rx="3" fill="#F2C14E"/><rect x="29" y="31" width="28" height="9" rx="3" fill="#E06C6C"/>
    <rect x="12" y="44" width="45" height="9" rx="3" fill="#7BC4A4"/><rect x="40" y="12" width="3" height="46" fill={C.ink}/>
  </svg>
);
export const ConfirmDialog = ({t, at, pressAt, x = 540, y = 700, w = 860, title, body, buttons = ['Go back', 'Keep Claude']}) => {
  if (t < at) return null;
  const inP = prog(t, at, 0.4, Easing.out(Easing.back(1.5)));
  const press = pressAt !== undefined && t > pressAt - 0.04 && t < pressAt + 0.1;
  const struck = pressAt !== undefined ? prog(t, pressAt, 0.25) : 0;
  const bw = (w - 80) / 2;
  const [bx, by] = dialogBtn(x, y, w, 1);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'rgba(17,17,17,.06)', opacity: prog(t, at, 0.3)}}/>
      <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, height: DLG_H, ...panel, borderRadius: 36, padding: 30, opacity: prog(t, at, 0.15), transform: `scale(${lerp(0.82, 1, inP)})`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <DialogIcon/>
          <div style={{font: `800 40px/1.15 ${SANS}`, letterSpacing: -1}}>{title}</div>
        </div>
        <div style={{font: `500 27px/1.4 ${SANS}`, color: '#6B6B66', marginTop: 22}}>{body}</div>
        <div style={{position: 'absolute', left: 30, right: 30, bottom: 30, display: 'flex', gap: 20}}>
          {buttons.map((b, i) => (
            <div key={b} style={{width: bw, height: 100, borderRadius: 24, boxSizing: 'border-box', display: 'grid', placeItems: 'center', font: `800 32px ${SANS}`,
              background: i === 1 ? C.blue : C.soft, color: i === 1 ? 'white' : (struck > 0.5 ? '#A5A5A0' : C.ink), border: `2px solid ${i === 1 ? C.blue : C.line}`,
              boxShadow: i === 1 ? '0 12px 28px rgba(59,114,229,.35)' : 'none', transform: `scale(${i === 1 && press ? 0.93 : 1})`}}>
              <span style={{position: 'relative'}}>
                {i === 1 ? `${b} ✦` : b}
                {i === 0 && <span style={{position: 'absolute', left: -6, right: -6, top: '52%', height: 4, background: C.red, transform: `scaleX(${struck})`, transformOrigin: 'left'}}/>}
              </span>
            </div>
          ))}
        </div>
      </div>
      <RingPulse t={t} at={pressAt ?? 1e9} x={bx} y={by} r0={60} r1={260}/>
      <Sparkles t={t} at={(pressAt ?? 1e9) + 0.05} x={bx + 120} y={by - 40} n={5} spread={120}/>
    </>
  );
};

// ---------- Dock: app icons that the actor lifts out and that vanish in a puff ----------
// items: [{node, label, liftAt?, poofAt?, running?}]
export const DOCK = {size: 150, gap: 26, rise: 300};
export const dockSlot = (cx, n, i) => cx - (n * DOCK.size + (n - 1) * DOCK.gap) / 2 + i * (DOCK.size + DOCK.gap) + DOCK.size / 2;
const Puff = ({t, at, x, y}) => {
  const u = prog(t, at, 0.5, Easing.out(Easing.cubic));
  if (t < at || u >= 1) return null;
  return (
    <>
      {Array.from({length: 9}, (_, i) => {
        const a = (i / 9) * Math.PI * 2 + 0.3;
        const d = 30 + 90 * u;
        const r = (26 + (i % 3) * 10) * (1 - u * 0.4);
        return <span key={i} style={{position: 'absolute', left: x + Math.cos(a) * d - r, top: y + Math.sin(a) * d - r, width: r * 2, height: r * 2, borderRadius: '50%', background: '#E4E4E0', border: `2px solid ${C.edge}`, opacity: 1 - u}}/>;
      })}
    </>
  );
};
export const Dock = ({t, at, items, cx = 540, y = 1560}) => {
  if (t < at) return null;
  const {size, gap, rise} = DOCK;
  const inP = prog(t, at, 0.4);
  const alive = items.map((it) => (it.poofAt === undefined ? 1 : 1 - prog(t, it.poofAt + 0.05, 0.3, Easing.inOut(Easing.cubic))));
  const n = alive.reduce((a, b) => a + b, 0);
  const inner = n * size + Math.max(0, n - 1) * gap;
  let acc = cx - inner / 2;
  const els = [];
  items.forEach((it, i) => {
    const sx = acc + (alive[i] * size) / 2;
    acc += alive[i] * (size + gap);
    const lift = it.liftAt !== undefined ? prog(t, it.liftAt, (it.poofAt ?? it.liftAt + 0.4) - it.liftAt - 0.05, Easing.inOut(Easing.cubic)) : 0;
    const gone = it.poofAt !== undefined && t >= it.poofAt;
    const iy = y - rise * lift;
    if (!gone) {
      els.push(
        <div key={i} style={{position: 'absolute', left: sx - size / 2, top: iy - size / 2 + (1 - inP) * 60, width: size, height: size, borderRadius: 34, overflow: 'hidden', background: 'white',
          border: `2px solid ${C.edge}`, boxSizing: 'border-box', display: 'grid', placeItems: 'center', boxShadow: lift > 0 ? '0 26px 50px rgba(0,0,0,.18)' : '0 8px 18px rgba(0,0,0,.08)',
          transform: `rotate(${Math.sin(lift * Math.PI) * -8}deg) scale(${pop(t, at + 0.1 + i * 0.07, 0.3) * (1 + 0.06 * lift)})`}}>{it.node}</div>,
      );
    }
    if (it.running) els.push(<span key={`d${i}`} style={{position: 'absolute', left: sx - 6, top: y + size / 2 + 12, width: 12, height: 12, borderRadius: 6, background: C.blue, opacity: inP}}/>);
    if (it.poofAt !== undefined) els.push(<Puff key={`p${i}`} t={t} at={it.poofAt} x={sx} y={y - rise}/>);
  });
  return (
    <>
      <div style={{position: 'absolute', left: cx - inner / 2 - 26, top: y - size / 2 - 26 + (1 - inP) * 60, width: inner + 52, height: size + 70, borderRadius: 44,
        background: 'rgba(255,255,255,.8)', border: `2px solid ${C.edge}`, boxShadow: '0 22px 50px rgba(0,0,0,.10)', opacity: inP, boxSizing: 'border-box'}}/>
      {els}
    </>
  );
};

// ---------- RushClock: hours fly by, then rewind to zero ----------
export const RushClock = ({t, at, spinFrom, spinTo, hours = 6, rewindAt, x = 540, y = 860, r = 250}) => {
  if (t < at) return null;
  const s = pop(t, at, 0.4);
  const run = (tt) => lerp(0, hours, prog(tt, spinFrom, spinTo - spinFrom, Easing.in(Easing.quad))) * (1 - (rewindAt !== undefined ? prog(tt, rewindAt, 0.4, Easing.inOut(Easing.cubic)) : 0));
  const hrs = run(t);
  const vel = Math.abs(run(t + 1 / 60) - run(t - 1 / 60)) * 30 * 360; // minute-hand deg/s
  const sweep = clamp(vel * 0.06, 0, 140);
  const minA = hrs * 360, hrA = (10 + hrs) * 30;
  const done = rewindAt !== undefined && t >= rewindAt + 0.4;
  const label = done ? '0h spent' : `${Math.floor(hrs)}h ${String(Math.floor((hrs % 1) * 60)).padStart(2, '0')}m on a timeline`;
  return (
    <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2 + 120, transform: `scale(${s})`, transformOrigin: `${r}px ${r}px`}}>
      <svg width={r * 2} height={r * 2} viewBox={`${-r} ${-r} ${r * 2} ${r * 2}`}>
        <circle r={r - 4} fill="white" stroke={done ? C.blue : C.edge} strokeWidth={done ? 8 : 4}/>
        {Array.from({length: 60}, (_, i) => {
          const a = (i / 60) * Math.PI * 2, big = i % 5 === 0;
          return <line key={i} x1={Math.cos(a) * (r - 22)} y1={Math.sin(a) * (r - 22)} x2={Math.cos(a) * (r - (big ? 48 : 32))} y2={Math.sin(a) * (r - (big ? 48 : 32))} stroke={big ? C.ink : '#C9C9C4'} strokeWidth={big ? 5 : 2.5} strokeLinecap="round"/>;
        })}
        {sweep > 2 && (
          <path d={`M0 0 L${Math.sin((minA * Math.PI) / 180) * (r - 40)} ${-Math.cos((minA * Math.PI) / 180) * (r - 40)} A ${r - 40} ${r - 40} 0 0 0 ${Math.sin(((minA - sweep) * Math.PI) / 180) * (r - 40)} ${-Math.cos(((minA - sweep) * Math.PI) / 180) * (r - 40)} Z`}
            fill={C.blue} opacity={0.18}/>
        )}
        <line x1={0} y1={0} x2={Math.sin((hrA * Math.PI) / 180) * r * 0.48} y2={-Math.cos((hrA * Math.PI) / 180) * r * 0.48} stroke={C.ink} strokeWidth={16} strokeLinecap="round"/>
        <line x1={0} y1={0} x2={Math.sin((minA * Math.PI) / 180) * r * 0.76} y2={-Math.cos((minA * Math.PI) / 180) * r * 0.76} stroke={C.blue} strokeWidth={10} strokeLinecap="round"/>
        <circle r={16} fill={C.ink}/><circle r={7} fill="white"/>
      </svg>
      <div style={{position: 'absolute', left: -200, right: -200, top: r * 2 + 26, textAlign: 'center'}}>
        <span style={{display: 'inline-flex', alignItems: 'center', gap: 12, padding: '12px 26px', borderRadius: 999, font: `800 32px ${SANS}`, fontVariantNumeric: 'tabular-nums',
          background: done ? '#E5F6EC' : '#FFF4DB', color: done ? C.green : '#A16A07', border: `2px solid ${done ? '#BFE6CE' : '#F2DCA4'}`,
          transform: `scale(${done ? pop(t, rewindAt + 0.4, 0.3) : 1})`}}>{done ? <CheckDot size={34}/> : '⏱'} {label}</span>
      </div>
    </div>
  );
};

// ---------- GalleryGrid → ShareSheet → voice note ----------
const GAL = {x: 90, y: 480, w: 900, cell: 270, gap: 20, top: 100};
export const galleryThumb = (i) => [GAL.x + 25 + (i % 3) * (GAL.cell + GAL.gap) + GAL.cell / 2, GAL.y + GAL.top + Math.floor(i / 3) * (GAL.cell + GAL.gap) + GAL.cell / 2];
const THUMB_BG = ['#EAF1FF', '#FFF4DB', '#F1EBFC', '#E5F6EC', '#FDECEA', '#ECECE8'];
const THUMB_MOOD = [null, 'happy', 'wide', 'focus', null, 'happy'];
export const GalleryGrid = ({t, at, selectAt, select = 1, dimAt}) => {
  if (t < at) return null;
  const dim = dimAt !== undefined ? prog(t, dimAt, 0.3) : 0;
  return (
    <div style={{position: 'absolute', left: GAL.x, top: GAL.y, width: GAL.w, height: GAL.top + 2 * GAL.cell + GAL.gap + 30, ...panel, ...enter(t, at, 0.35, 20),
      opacity: prog(t, at, 0.35) * (1 - 0.5 * dim), transform: `translateY(${-60 * dim}px) scale(${1 - 0.06 * dim})`}}>
      <div style={{display: 'flex', alignItems: 'center', padding: '30px 30px 0'}}>
        <span style={{font: `800 34px ${SANS}`}}>Recents</span>
        <span style={{marginLeft: 'auto', font: `700 26px ${SANS}`, color: C.blue}}>{t >= selectAt ? '1 selected' : 'Select'}</span>
      </div>
      {Array.from({length: 6}, (_, i) => {
        const sel = i === select && t >= selectAt;
        const other = i !== select && t >= selectAt;
        return (
          <div key={i} style={{position: 'absolute', left: 25 + (i % 3) * (GAL.cell + GAL.gap), top: GAL.top + Math.floor(i / 3) * (GAL.cell + GAL.gap), width: GAL.cell, height: GAL.cell,
            borderRadius: 20, overflow: 'hidden', background: THUMB_BG[i], boxSizing: 'border-box', border: `${sel ? 6 : 2}px solid ${sel ? C.blue : C.edge}`,
            opacity: other ? 0.5 : 1, transform: `scale(${sel ? 1 + 0.04 * pop(t, selectAt, 0.3) : pop(t, at + 0.1 + i * 0.05, 0.3)})`}}>
            <Head t={t + i * 0.7} x={GAL.cell / 2} y={GAL.cell / 2 + 24} size={GAL.cell * 0.95} mood={THUMB_MOOD[i]}/>
            <span style={{position: 'absolute', right: 12, bottom: 10, padding: '3px 10px', borderRadius: 8, background: 'rgba(17,17,17,.65)', color: 'white', font: `700 18px ${MONO}`}}>0:{12 + i * 7}</span>
            {sel && <span style={{position: 'absolute', right: 10, top: 10, transform: `scale(${pop(t, selectAt, 0.3)})`}}><CheckDot size={44} color={C.blue}/></span>}
          </div>
        );
      })}
    </div>
  );
};
const SHEET = {x: 90, y: 1180, w: 900, h: 360};
export const shareTile = (i) => [SHEET.x + (SHEET.w / 4) * (i + 0.5), SHEET.y + 95 + 75];
const Glyph = ({g}) => <span style={{font: `700 54px ${SANS}`, color: '#55554F'}}>{g}</span>;
// tiles[0] is the target (real logo). chatAt: the sheet turns into a chat that records a voice note driven by `env`.
export const ShareSheet = ({t, at, tiles, tapAt, chatAt, sendAt, env, chatLogo}) => {
  if (t < at) return null;
  const frame = Math.round(t * 30);
  const inP = prog(t, at, 0.4, Easing.out(Easing.cubic));
  const ch = chatAt !== undefined ? prog(t, chatAt, 0.35, Easing.inOut(Easing.cubic)) : 0;
  const tap = tapAt !== undefined && t > tapAt - 0.04 && t < tapAt + 0.1;
  const sent = sendAt !== undefined && t >= sendAt;
  const bars = 34;
  const waveAt = (k) => {
    const f = sent ? Math.round(sendAt * 30) - (bars - 1 - k) : frame - (bars - 1 - k);
    return f < Math.round((chatAt ?? 0) * 30) + 6 ? 0.04 : (env[f] || 0);
  };
  const H = lerp(SHEET.h, 420, ch);
  return (
    <div style={{position: 'absolute', left: SHEET.x, top: SHEET.y + (1 - inP) * 600, width: SHEET.w, height: H, ...panel, borderRadius: 40, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - ch * 1.6}}>
        <div style={{width: 70, height: 7, borderRadius: 4, background: '#DADAD5', margin: '16px auto 0'}}/>
        <div style={{textAlign: 'center', font: `800 30px ${SANS}`, marginTop: 14}}>Share to</div>
        {tiles.map((tl, i) => (
          <div key={i} style={{position: 'absolute', left: (SHEET.w / 4) * (i + 0.5) - 75, top: 95, width: 150, textAlign: 'center', transform: `scale(${pop(t, at + 0.15 + i * 0.06, 0.3) * (i === 0 && tap ? 0.9 : 1)})`}}>
            <div style={{width: 150, height: 150, borderRadius: 38, background: i === 0 ? 'white' : C.soft, border: `${i === 0 ? 3 : 2}px solid ${i === 0 ? C.blue : C.line}`, boxSizing: 'border-box',
              display: 'grid', placeItems: 'center', boxShadow: i === 0 ? '0 12px 28px rgba(59,114,229,.25)' : 'none'}}>{tl.node}</div>
            <div style={{font: `700 24px ${SANS}`, marginTop: 12, color: i === 0 ? C.ink : '#6B6B66'}}>{tl.label}</div>
          </div>
        ))}
      </div>
      {ch > 0 && (
        <div style={{position: 'absolute', inset: 0, opacity: ch}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '24px 30px', borderBottom: `2px solid ${C.line}`}}>
            {chatLogo}<span style={{font: `800 32px ${SANS}`}}>Claude</span>
            <span style={{marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10, font: `700 24px ${SANS}`, color: sent ? C.green : C.red}}>
              <span style={{width: 14, height: 14, borderRadius: 7, background: sent ? C.green : C.red, opacity: sent || Math.floor(t * 3) % 2 === 0 ? 1 : 0.3}}/>{sent ? 'Sent' : 'Listening…'}
            </span>
          </div>
          <div style={{position: 'absolute', right: 30, bottom: 34, height: 150, width: sent ? 640 : 800, borderRadius: sent ? '44px 44px 12px 44px' : 30, boxSizing: 'border-box',
            background: sent ? C.blue : C.soft, border: `2px solid ${sent ? C.blue : C.line}`, display: 'flex', alignItems: 'center', gap: 18, padding: '0 28px',
            transform: `scale(${sent ? pop(t, sendAt, 0.3) : 1})`, transformOrigin: 'right bottom'}}>
            <span style={{width: 76, height: 76, borderRadius: 38, flex: 'none', display: 'grid', placeItems: 'center', background: sent ? 'white' : C.red, color: sent ? C.blue : 'white', font: `900 30px ${SANS}`}}>{sent ? '▶' : '●'}</span>
            <div style={{flex: 1, display: 'flex', alignItems: 'center', gap: 5, height: 110}}>
              {Array.from({length: bars}, (_, k) => <span key={k} style={{flex: 1, height: 8 + waveAt(k) * 100, borderRadius: 4, background: sent ? 'white' : C.blue}}/>)}
            </div>
            <span style={{font: `700 24px ${MONO}`, color: sent ? 'white' : '#55554F'}}>0:0{Math.min(9, Math.max(1, Math.floor((Math.min(t, sendAt ?? t) - (chatAt ?? t)) * 3) + 1))}</span>
          </div>
        </div>
      )}
    </div>
  );
};
export {Glyph};

// ---------- CoverFlow → fan of cards ----------
// items: [{style, from}]; the carousel turns to each item at `from`. fanAt: items[1..4] fan out like a hand.
const FAN = [-15, -5, 5, 15];
export const CoverFlow = ({t, at, items, env, cx = 540, cy = 1010, w = 520, h = 740, spacing = 380, fanAt, labelAt}) => {
  if (t < at) return null;
  let pos = 0;
  items.forEach((it, k) => { if (k > 0) pos += prog(t, it.from, 0.42, Easing.inOut(Easing.cubic)); });
  const fp = fanAt !== undefined ? prog(t, fanAt, 0.6, Easing.inOut(Easing.cubic)) : 0;
  const cards = items.map((it, k) => {
    const off = k - pos, ao = Math.abs(off), sg = Math.sign(off);
    const cov = {x: cx + sg * (Math.min(ao, 1) * spacing + Math.max(0, ao - 1) * 130), y: cy, ry: -clamp(off, -1, 1) * 50, rz: 0, s: 1 - Math.min(ao, 1) * 0.22 - Math.max(0, ao - 1) * 0.08,
      o: clamp(2.3 - ao), z: 100 - ao * 10};
    let fan = cov;
    if (k >= 1 && k <= 4) {
      const a = (FAN[k - 1] * Math.PI) / 180, R = 1100;
      fan = {x: cx + R * Math.sin(a), y: cy + 40 + R * (1 - Math.cos(a)), ry: 0, rz: FAN[k - 1], s: 0.56, o: 1, z: 50 + k};
    } else fan = {...cov, o: 0};
    const L = (a, b) => lerp(a, b, fp);
    return {it, k, x: L(cov.x, fan.x), y: L(cov.y, fan.y), ry: L(cov.ry, fan.ry), rz: L(cov.rz, fan.rz), s: L(cov.s, fan.s), o: L(cov.o, fan.o), z: fp > 0.5 ? fan.z : cov.z, center: ao < 0.5 && fp < 0.5};
  });
  const enterP = prog(t, at, 0.4);
  return (
    <div style={{position: 'absolute', inset: 0, perspective: 1600, opacity: enterP}}>
      {cards.sort((a, b) => a.z - b.z).map(({it, k, x, y, ry, rz, s, o, center}) => o > 0.01 && (
        <div key={k} style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: o, borderRadius: 30, overflow: 'hidden', boxSizing: 'border-box',
          border: `${center ? 5 : 3}px solid ${center ? C.blue : C.edge}`, background: 'white', boxShadow: center ? '0 30px 80px rgba(59,114,229,.28)' : '0 22px 60px rgba(0,0,0,.14)',
          transform: `rotateY(${ry}deg) rotate(${rz}deg) scale(${s})`}}>
          <Footage t={t} style={it.style} w={w - (center ? 10 : 6)} h={h - (center ? 10 : 6)} env={env}/>
          {(fp < 0.5 || (labelAt !== undefined && t >= labelAt + (k - 1) * 0.1)) && (
            <span style={{position: 'absolute', left: '50%', bottom: 26, transform: `translateX(-50%) scale(${fp < 0.5 ? 1 : pop(t, labelAt + (k - 1) * 0.1, 0.3)})`, padding: '10px 22px', borderRadius: 999,
              background: 'white', border: `2px solid ${C.edge}`, font: `800 ${fp < 0.5 ? 28 : 40}px ${SANS}`, whiteSpace: 'nowrap', color: C.ink}}>{STYLE_LABEL[it.style]}</span>
          )}
        </div>
      ))}
    </div>
  );
};

// ---------- AutoChecklist: the actor checks each task; then flips Auto-edit ----------
const CL = {x: 90, y: 480, w: 900, rowH: 150, head: 104};
export const checkTarget = (i) => [CL.x + CL.w - 70, CL.y + CL.head + i * CL.rowH + CL.rowH / 2];
export const toggleTarget = (n) => [CL.x + CL.w - 100, CL.y + CL.head + n * CL.rowH + 40 + 70];
const MiniViz = ({t, kind, on, at}) => {
  const p = on ? prog(t, at, 0.4, Easing.inOut(Easing.cubic)) : 0;
  if (kind === 'pauses') {
    return (
      <div style={{display: 'flex', alignItems: 'center', gap: 4, height: 70}}>
        {Array.from({length: 16}, (_, i) => {
          const gapBar = i === 5 || i === 6 || i === 11;
          return <span key={i} style={{width: gapBar ? 9 * (1 - p) : 9, height: gapBar ? 10 : 18 + 40 * Math.abs(Math.sin(i * 1.3)), borderRadius: 4, background: gapBar ? C.red : C.blue, opacity: gapBar ? 1 - p : 1}}/>;
        })}
      </div>
    );
  }
  if (kind === 'moments') {
    return (
      <div style={{display: 'flex', gap: 10}}>
        {[null, 'happy', 'wide'].map((m, i) => (
          <div key={i} style={{position: 'relative', opacity: on && i !== 1 ? 1 - 0.5 * p : 1, transform: `scale(${i === 1 && on ? 1 + 0.12 * p : 1})`}}>
            <MiniHead t={t + i} size={66} mood={m} border={i === 1 && on ? C.blue : C.edge}/>
            {i === 1 && on && <span style={{position: 'absolute', right: -8, top: -8, fontSize: 24, transform: `scale(${pop(t, at, 0.3)})`}}>⭐</span>}
          </div>
        ))}
      </div>
    );
  }
  if (kind === 'captions') {
    return (
      <div style={{display: 'flex', gap: 8, alignItems: 'center'}}>
        {['your', 'best', 'take'].map((w, i) => (
          <span key={w} style={{padding: '6px 12px', borderRadius: 8, font: i === 1 ? `italic 400 30px ${SERIF}` : `700 24px ${SANS}`, border: `2px solid ${i === 1 && on ? C.blue : C.line}`,
            background: i === 1 && on ? 'rgba(59,114,229,.12)' : 'white', opacity: on ? 1 : 0.6}}>{w}</span>
        ))}
      </div>
    );
  }
  return (
    <svg width={220} height={70}>
      <line x1={10} x2={210} y1={52} y2={52} stroke={C.line} strokeWidth={3}/>
      <path d="M10 52 C 50 52, 60 12, 100 12 S 150 52, 210 22" fill="none" stroke={C.blue} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p}/>
      {[10, 100, 160, 210].map((x, i) => (
        <g key={i} transform={`translate(${x} 52) rotate(45) scale(${on ? pop(t, at + i * 0.07, 0.25) : 0.8})`}>
          <rect x={-9} y={-9} width={18} height={18} rx={3} fill={on && i % 2 ? C.blue : 'white'} stroke={on ? C.blue : '#B5B5B0'} strokeWidth={3}/>
        </g>
      ))}
    </svg>
  );
};
export const AutoChecklist = ({t, at, rows, autoAt, title = 'Edit checklist'}) => {
  if (t < at) return null;
  const done = rows.filter((r) => t >= r.checkAt).length;
  const auto = autoAt !== undefined ? prog(t, autoAt, 0.22) : 0;
  const tg = toggleTarget(rows.length);
  return (
    <>
      <div style={{position: 'absolute', left: CL.x, top: CL.y, width: CL.w, height: CL.head + rows.length * CL.rowH + 20, ...panel, ...enter(t, at, 0.35, 20),
        borderColor: auto > 0.5 ? C.blue : C.edge}}>
        <div style={{display: 'flex', alignItems: 'center', padding: '32px 32px 0', height: CL.head - 32, boxSizing: 'border-box'}}>
          <span style={{font: `800 34px ${SANS}`}}>{title}</span>
          <span style={{marginLeft: 'auto', padding: '8px 18px', borderRadius: 999, font: `800 22px ${SANS}`, background: done === rows.length ? '#E5F6EC' : '#EAF1FF',
            color: done === rows.length ? C.green : C.blue, border: `1.5px solid ${done === rows.length ? '#BFE6CE' : '#BBD0FA'}`}}>{done}/{rows.length} done</span>
        </div>
        {rows.map((r, i) => {
          const on = t >= r.checkAt;
          const c = prog(t, r.checkAt, 0.2);
          return (
            <div key={i} style={{position: 'absolute', left: 20, right: 20, top: CL.head + i * CL.rowH + 10, height: CL.rowH - 20, borderRadius: 22, display: 'flex', alignItems: 'center', gap: 22, padding: '0 22px',
              background: on ? `rgba(59,114,229,${0.07 * c})` : 'transparent', border: `2px solid ${on ? '#BBD0FA' : C.line}`, boxSizing: 'border-box', ...enter(t, at + 0.1 + i * 0.07, 0.3, 12)}}>
              <span style={{width: 76, height: 76, borderRadius: 20, background: on ? C.blue : C.soft, border: `2px solid ${on ? C.blue : C.line}`, display: 'grid', placeItems: 'center', fontSize: 34, color: on ? 'white' : C.ink, flex: 'none', boxSizing: 'border-box'}}>{r.icon}</span>
              <span style={{font: `800 32px ${SANS}`, width: 250}}>{r.label}</span>
              <div style={{flex: 1, display: 'flex', justifyContent: 'center'}}><MiniViz t={t} kind={r.kind} on={on} at={r.checkAt}/></div>
              <svg width={60} height={60} viewBox="0 0 60 60" style={{flex: 'none', transform: `scale(${on ? lerp(0.85, 1, c) : 1})`}}>
                <rect x="3" y="3" width="54" height="54" rx="14" fill={c > 0.3 ? C.blue : 'white'} stroke={c > 0.3 ? C.blue : '#9A9A95'} strokeWidth="4"/>
                <path d="M16 31l9 9 19-20" fill="none" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp((c - 0.3) / 0.7)}/>
              </svg>
            </div>
          );
        })}
      </div>
      {autoAt !== undefined && t >= autoAt - 1.2 && (
        <div style={{position: 'absolute', left: CL.x, top: tg[1] - 70, width: CL.w, height: 140, ...panel, borderRadius: 34, display: 'flex', alignItems: 'center', gap: 20, padding: '0 34px',
          borderColor: auto > 0.5 ? C.blue : C.edge, boxShadow: auto > 0.5 ? '0 0 0 8px rgba(59,114,229,.12), 0 22px 60px rgba(0,0,0,.10)' : panel.boxShadow, ...enter(t, autoAt - 1.2, 0.35, 16)}}>
          <span style={{fontSize: 44}}>⚡</span>
          <div><div style={{font: `800 36px ${SANS}`}}>Auto-edit</div><div style={{font: `600 24px ${SANS}`, color: '#8A8A86'}}>{auto > 0.5 ? 'On · every new upload' : 'Off'}</div></div>
          <span style={{marginLeft: 'auto', width: 128, height: 70, borderRadius: 35, background: auto > 0.5 ? C.blue : '#D4D4CF', position: 'relative', flex: 'none'}}>
            <span style={{position: 'absolute', top: 7, left: lerp(7, 65, auto), width: 56, height: 56, borderRadius: 28, background: 'white', boxShadow: '0 3px 8px rgba(0,0,0,.2)'}}/>
          </span>
        </div>
      )}
      {autoAt !== undefined && <Sparkles t={t} at={autoAt + 0.05} x={tg[0]} y={tg[1] - 40} n={6} spread={150}/>}
    </>
  );
};

// ---------- RadialCustomizer: big head with an orbiting style menu ----------
// chips: [{kind: 'color'|'font', value}]; taps: [{at, chip}] — each tap beams into the center and applies.
export const RADIAL = {cx: 540, cy: 1010, R: 420, spin: 10};
export const chipPos = (t, i, n) => {
  const a = ((-90 + (360 / n) * i + t * RADIAL.spin) * Math.PI) / 180;
  return [RADIAL.cx + Math.cos(a) * RADIAL.R, RADIAL.cy + Math.sin(a) * RADIAL.R * 0.9];
};
const FONT_CSS = {sans: `800 62px ${SANS}`, serif: `italic 400 78px ${SERIF}`, mono: `700 54px ${MONO}`};
export const radialState = (t, chips, taps, base = {color: C.blue, font: 'sans'}) => {
  const st = {...base};
  taps.forEach((tp) => { if (t >= tp.at + 0.12) { const c = chips[tp.chip]; st[c.kind] = c.value; } });
  return st;
};
export const RadialBackdrop = ({t, at, color, r = 290}) => (
  <div style={{position: 'absolute', left: RADIAL.cx - r, top: RADIAL.cy - r, width: r * 2, height: r * 2, borderRadius: '50%', background: color, transform: `scale(${pop(t, at, 0.4)})`,
    boxShadow: `0 30px 80px ${color}55`, transition: 'none'}}/>
);
export const RadialMenu = ({t, at, chips, taps, label = 'Your style.', labelY = 1580}) => {
  if (t < at) return null;
  const st = radialState(t, chips, taps);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <ellipse cx={RADIAL.cx} cy={RADIAL.cy} rx={RADIAL.R} ry={RADIAL.R * 0.9} fill="none" stroke="#C9D8F7" strokeWidth={3} strokeDasharray="10 12" opacity={prog(t, at, 0.4)}/>
        {taps.map((tp, k) => {
          const u = prog(t, tp.at, 0.2, Easing.in(Easing.quad));
          if (t < tp.at || t > tp.at + 0.3) return null;
          const [x, y] = chipPos(tp.at, tp.chip, chips.length);
          return <line key={k} x1={x} y1={y} x2={lerp(x, RADIAL.cx, u)} y2={lerp(y, RADIAL.cy, u)} stroke={C.blue} strokeWidth={6} strokeLinecap="round" strokeDasharray="14 10" opacity={1 - prog(t, tp.at + 0.2, 0.1)}/>;
        })}
      </svg>
      {chips.map((c, i) => {
        const [x, y] = chipPos(t, i, chips.length);
        const tapped = taps.find((tp) => tp.chip === i && t >= tp.at && t < tp.at + 0.3);
        const active = st[c.kind] === c.value;
        return (
          <div key={i} style={{position: 'absolute', left: x - 60, top: y - 60, width: 120, height: 120, borderRadius: 34, ...panel, display: 'grid', placeItems: 'center',
            borderColor: active ? C.blue : C.edge, borderWidth: active ? 4 : 2, transform: `scale(${pop(t, at + 0.05 + i * 0.05, 0.3) * (tapped ? 1.15 : 1)})`}}>
            {c.kind === 'color'
              ? <span style={{width: 64, height: 64, borderRadius: 32, background: c.value, border: `2px solid ${C.edge}`}}/>
              : <span style={{font: c.value === 'serif' ? `italic 400 56px ${SERIF}` : c.value === 'mono' ? `700 40px ${MONO}` : `800 44px ${SANS}`}}>Aa</span>}
          </div>
        );
      })}
      {taps.map((tp, k) => { const [x, y] = chipPos(tp.at, tp.chip, chips.length); return <RingPulse key={k} t={t} at={tp.at} x={x} y={y} r0={60} r1={150}/>; })}
      <div style={{position: 'absolute', left: 0, right: 0, top: labelY - 50, textAlign: 'center', font: FONT_CSS[st.font], color: st.color === C.ink ? C.ink : st.color, letterSpacing: -1}}>{label}</div>
    </>
  );
};

// ---------- CloneGrid: one template copies itself 1 → 16, then dozes off ----------
const layoutFor = (count, cx = 540, cy = 1010) => {
  const cols = count >= 8 ? 4 : count >= 2 ? 2 : 1;
  const rows = Math.ceil(count / cols);
  const cw = Math.min(380, (820 - (cols - 1) * 22) / cols);
  const chh = cw * 1.32;
  const gw = cols * cw + (cols - 1) * 22, gh = rows * chh + (rows - 1) * 22;
  return {cw, chh, at: (i) => [cx - gw / 2 + (i % cols) * (cw + 22) + cw / 2, cy - gh / 2 + Math.floor(i / cols) * (chh + 22) + chh / 2]};
};
export const CloneGrid = ({t, steps, sleepAt, tagAt}) => {
  // steps: [{at, count}] — count doubles at each step
  if (t < steps[0].at) return null;
  let si = 0;
  steps.forEach((s, k) => { if (t >= s.at) si = k; });
  const cur = steps[si], prev = steps[Math.max(0, si - 1)];
  const u = si === 0 ? 1 : prog(t, cur.at, 0.24, Easing.inOut(Easing.cubic));
  const Lp = layoutFor(prev.count), Lc = layoutFor(cur.count);
  const sleep = sleepAt !== undefined ? prog(t, sleepAt, 0.4) : 0;
  const cards = [];
  for (let i = 0; i < cur.count; i++) {
    const from = i < prev.count && si > 0 ? Lp.at(i) : Lp.at(Math.max(0, i - prev.count));
    const [x0, y0] = si === 0 ? Lc.at(i) : from, [x1, y1] = Lc.at(i);
    const x = lerp(x0, x1, u), y = lerp(y0, y1, u);
    const cw = lerp(si === 0 ? Lc.cw : Lp.cw, Lc.cw, u), chh = lerp(si === 0 ? Lc.chh : Lp.chh, Lc.chh, u);
    const fresh = i >= prev.count && si > 0 && u < 1;
    const droop = sleep * ((rnd(i) - 0.5) * 6);
    cards.push(
      <div key={i} style={{position: 'absolute', left: x - cw / 2, top: y - chh / 2 + sleep * 8, width: cw, height: chh, borderRadius: 14 + cw * 0.04, overflow: 'hidden', background: '#1B1B1B',
        border: `2px solid ${fresh ? C.blue : '#2E2E2E'}`, boxSizing: 'border-box', transform: `rotate(${droop}deg) scale(${si === 0 ? pop(t, steps[0].at, 0.35) : 1})`, filter: `brightness(${1 - 0.25 * sleep})`}}>
        <div style={{height: chh * 0.6, background: 'linear-gradient(160deg, #3A3A3A, #222)', display: 'grid', placeItems: 'center'}}>
          <div style={{width: cw * 0.3, height: cw * 0.3, borderRadius: '50%', background: '#555', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: cw * 0.05}}>
            {[0, 1].map((k) => <span key={k} style={{width: cw * 0.05, height: sleep > 0.5 ? cw * 0.012 : cw * 0.05, borderRadius: cw * 0.03, background: '#222'}}/>)}
          </div>
        </div>
        <div style={{margin: `${-chh * 0.07}px ${cw * 0.08}px 0`, position: 'relative', padding: `${cw * 0.025}px 0`, textAlign: 'center', background: '#F2D24E', color: '#111', font: `900 ${cw * 0.085}px ${SANS}`, borderRadius: 4}}>WAIT FOR IT…</div>
        <div style={{margin: `${cw * 0.07}px ${cw * 0.08}px 0`, height: cw * 0.05, borderRadius: 6, background: '#333'}}/>
        <div style={{margin: `${cw * 0.04}px ${cw * 0.08}px 0`, height: cw * 0.05, width: '50%', borderRadius: 6, background: '#2A2A2A'}}/>
        {tagAt !== undefined && t >= tagAt + i * 0.025 && (
          <span style={{position: 'absolute', left: cw * 0.06, top: cw * 0.06, padding: `${cw * 0.015}px ${cw * 0.04}px`, borderRadius: 6, background: C.red, color: 'white',
            font: `900 ${Math.max(11, cw * 0.07)}px ${SANS}`, letterSpacing: 1, transform: `scale(${pop(t, tagAt + i * 0.025, 0.25)})`, transformOrigin: 'left top'}}>TEMPLATE</span>
        )}
      </div>,
    );
    if (sleep > 0) {
      for (let z = 0; z < 2; z++) {
        const zu = ((t - sleepAt) * 0.9 + z * 0.5 + rnd(i) * 0.5) % 1;
        cards.push(<span key={`z${i}-${z}`} style={{position: 'absolute', left: x + cw * 0.2 + zu * 30, top: y - chh * 0.35 - zu * 70, font: `800 ${Math.max(16, cw * 0.12) * (0.7 + zu * 0.5)}px ${SANS}`, color: '#9DBBF5', opacity: sleep * (1 - zu)}}>z</span>);
      }
    }
  }
  return <>{cards}</>;
};

// ⌘C ⌘V keycap toast that flashes on each copy step
export const CopyToast = ({t, steps, y = 1650}) => {
  const last = [...steps].reverse().find((s) => t >= s.at);
  if (!last || last === steps[0]) return null;
  const flash = 1 - prog(t, last.at, 0.25);
  return (
    <div style={{position: 'absolute', left: 540, top: y, transform: 'translateX(-50%)', display: 'flex', gap: 14, alignItems: 'center'}}>
      {['⌘C', '⌘V'].map((k, i) => (
        <span key={k} style={{padding: '12px 22px', borderRadius: 14, background: i === 1 && flash > 0.3 ? C.blue : '#1B1B1B', border: `2px solid ${i === 1 && flash > 0.3 ? C.blue : '#3A3A3A'}`,
          color: 'white', font: `800 30px ${SANS}`, transform: `translateY(${i === 1 ? flash * 6 : 0}px)`}}>{k}</span>
      ))}
      <span style={{font: `800 34px ${SANS}`, color: 'white', marginLeft: 8, fontVariantNumeric: 'tabular-nums'}}>×{last.count}</span>
    </div>
  );
};
