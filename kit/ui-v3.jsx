// UI set v3 — made for Projects/Voice-2026-10-31 (style switcher, customizer, new CTA). Reusable.
import {BRAND} from '../brand.js';
import React from 'react';
import {Easing, useCurrentFrame} from 'remotion';
import {C, SANS, SERIF, MONO, prog, pop, enter, lerp, clamp, Head, CheckDot} from './kit.jsx';
import {Logo} from './components.jsx';
import {lipSync} from './character.jsx';

const panel = {background: 'white', border: `2px solid ${C.edge}`, borderRadius: 26, boxShadow: '0 22px 60px rgba(0,0,0,.10)', boxSizing: 'border-box', fontFamily: SANS, color: C.ink};

// ---------- Footage: our head talking, rendered in a style ----------
// style: 'raw' | 'futuristic' | 'collage' | 'motion' | 'cinematic'
export const STYLE_LABEL = {raw: 'Original', futuristic: 'Futuristic', collage: 'Collage', motion: 'Motion graphics', cinematic: 'Cinematic'};
const LETTERS = 'COLLAGE'.split('');
export const Footage = ({t, style = 'raw', w, h, env, accent = C.blue, caption, captionFont = 'sans', float = 1}) => {
  const frame = useCurrentFrame();
  const open = env ? lipSync(t, env) : 0.04;
  const hs = Math.min(w, h) * 0.62;
  const hx = w / 2, hy = h * 0.55 + Math.sin(t * 2.3) * 4 * float;
  const head = (filter, extra = {}) => (
    <div style={{position: 'absolute', inset: 0, filter, ...extra}}>
      <Head t={t} x={hx} y={hy} size={hs} opening={open} talk={1}/>
    </div>
  );
  const s = w / 600; // scale for decorations
  let body;
  if (style === 'futuristic') {
    const vy = h * 0.6;
    body = (
      <>
        <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 45%, #0F1F55 0%, #060A18 65%)'}}/>
        <svg width={w} height={h} style={{position: 'absolute', inset: 0}}>
          {Array.from({length: 9}, (_, i) => { const y = vy + (h - vy) * ((i + ((t * 0.8) % 1)) / 9) ** 1.8; return <line key={`h${i}`} x1={0} x2={w} y1={y} y2={y} stroke="#2F6BFF" strokeOpacity={0.55} strokeWidth={1.5}/>; })}
          {Array.from({length: 13}, (_, i) => <line key={`v${i}`} x1={w / 2} y1={vy} x2={(i / 12) * w * 2.2 - w * 0.6} y2={h} stroke="#2F6BFF" strokeOpacity={0.45} strokeWidth={1.5}/>)}
          {[[14, 14, 1, 1], [w - 14, 14, -1, 1], [14, h - 14, 1, -1], [w - 14, h - 14, -1, -1]].map(([x, y, dx, dy], i) => <path key={i} d={`M${x} ${y + dy * 40 * s}V${y}H${x + dx * 40 * s}`} fill="none" stroke="#5FE3FF" strokeWidth={3}/>)}
        </svg>
        <div style={{position: 'absolute', left: hx - hs * 0.62, top: hy - hs * 0.62, width: hs * 1.24, height: hs * 1.24, borderRadius: '50%', boxShadow: `0 0 ${60 * s}px rgba(95,227,255,.55), inset 0 0 ${40 * s}px rgba(47,107,255,.6)`, border: `${3 * s}px solid rgba(95,227,255,.8)`}}/>
        {head(`drop-shadow(${5 * s}px 0 0 rgba(255,40,120,.65)) drop-shadow(${-5 * s}px 0 0 rgba(40,220,255,.65))`)}
        <div style={{position: 'absolute', left: 0, right: 0, top: ((t * 0.6) % 1) * h, height: 3, background: 'rgba(95,227,255,.55)', boxShadow: '0 0 12px rgba(95,227,255,.8)'}}/>
        <div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(rgba(255,255,255,.05) 0 2px, transparent 2px 5px)'}}/>
        <div style={{position: 'absolute', left: 26 * s, top: 26 * s, font: `600 ${18 * s}px ${MONO}`, color: '#5FE3FF', letterSpacing: 2}}>SYS.EDIT // FUTURE_MODE</div>
      </>
    );
  } else if (style === 'collage') {
    body = (
      <>
        <div style={{position: 'absolute', inset: 0, background: '#F2EADC'}}/>
        <svg width={w} height={h} style={{position: 'absolute', inset: 0}}>
          <polygon points={`${-20},${h * 0.05} ${w * 0.55},${-10} ${w * 0.48},${h * 0.3} ${-10},${h * 0.36}`} fill="#E9826E"/>
          <polygon points={`${w * 0.5},${h * 0.72} ${w + 10},${h * 0.6} ${w + 10},${h + 10} ${w * 0.42},${h + 10}`} fill="#E8C15A"/>
          <polygon points={`${-10},${h * 0.62} ${w * 0.3},${h * 0.58} ${w * 0.34},${h * 0.7} ${-10},${h * 0.76}`} fill={C.blue}/>
          {Array.from({length: 48}, (_, i) => <circle key={i} cx={w * 0.72 + (i % 8) * 16 * s} cy={h * 0.08 + Math.floor(i / 8) * 16 * s} r={(2 + (i % 8) * 0.6) * s} fill="#2B2B2B" opacity={0.75}/>)}
        </svg>
        {head(`drop-shadow(${6 * s}px 0 0 #fff) drop-shadow(${-6 * s}px 0 0 #fff) drop-shadow(0 ${6 * s}px 0 #fff) drop-shadow(0 ${-6 * s}px 0 #fff) drop-shadow(0 ${10 * s}px ${14 * s}px rgba(0,0,0,.3))`, {transform: `rotate(${-5 + Math.sin(t * 3) * 1.5}deg)`})}
        {[[-30, hx - hs * 0.42, hy - hs * 0.52], [35, hx + hs * 0.3, hy - hs * 0.5]].map(([r, x, y], i) => <div key={i} style={{position: 'absolute', left: x, top: y, width: 110 * s, height: 30 * s, background: 'rgba(235,220,170,.85)', transform: `rotate(${r}deg)`}}/>)}
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 34 * s, display: 'flex', justifyContent: 'center', gap: 6 * s}}>
          {LETTERS.map((l, i) => <span key={i} style={{padding: `${4 * s}px ${10 * s}px`, background: ['#111', '#fff', C.blue, '#E9826E', '#fff', '#E8C15A', '#111'][i], color: ['#fff', '#111', '#fff', '#111', C.blue, '#111', '#fff'][i],
            font: i % 2 ? `italic 400 ${44 * s}px ${SERIF}` : `900 ${38 * s}px ${SANS}`, transform: `rotate(${[-6, 4, -3, 7, -5, 3, -4][i]}deg)`, boxShadow: '0 4px 8px rgba(0,0,0,.15)'}}>{l}</span>)}
        </div>
      </>
    );
  } else if (style === 'motion') {
    const R = hs * 0.78;
    body = (
      <>
        <div style={{position: 'absolute', inset: 0, background: accent}}/>
        <div style={{position: 'absolute', left: hx - hs * 0.6, top: hy - hs * 0.6, width: hs * 1.2, height: hs * 1.2, borderRadius: '50%', background: 'white', transform: `scale(${1 + Math.sin(t * 7) * 0.035})`}}/>
        {[0, 1, 2, 3].map((i) => {
          const a = t * 1.6 + (i * Math.PI) / 2;
          const x = hx + Math.cos(a) * R, y = hy + Math.sin(a) * R * 0.85;
          const sz = 44 * s;
          return <div key={i} style={{position: 'absolute', left: x - sz / 2, top: y - sz / 2, width: sz, height: sz, borderRadius: i % 2 ? 10 * s : '50%',
            background: ['#F2C14E', 'white', '#FF7AA2', '#111'][i], transform: `rotate(${t * 120 + i * 40}deg)`}}/>;
        })}
        {head('none')}
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 26 * s, whiteSpace: 'nowrap', font: `900 ${70 * s}px ${SANS}`, color: 'transparent', WebkitTextStroke: `${2.5 * s}px white`, transform: `translateX(${-((t * 140 * s) % (420 * s))}px)`}}>
          MOTION • MOTION • MOTION • MOTION
        </div>
      </>
    );
  } else if (style === 'cinematic') {
    const bar = h * 0.11;
    body = (
      <>
        <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 42%, #7A5232 0%, #2A1A10 55%, #0E0906 100%)'}}/>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(225deg, rgba(255,150,60,.35), transparent 40%)'}}/>
        {head('sepia(.45) saturate(1.3) contrast(1.15) brightness(.92)', {transform: `scale(${1 + (t % 6) * 0.012})`})}
        <svg width={w} height={h} style={{position: 'absolute', inset: 0, mixBlendMode: 'overlay', opacity: 0.5}}>
          <filter id={`grain${Math.round(w)}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={frame % 50}/></filter>
          <rect width={w} height={h} filter={`url(#grain${Math.round(w)})`}/>
        </svg>
        <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, transparent 45%, rgba(0,0,0,.65))'}}/>
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: bar, background: '#000'}}/>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: bar, background: '#000', display: 'grid', placeItems: 'center', font: `italic 400 ${32 * s}px ${SERIF}`, color: '#F3E3C8'}}>Some stories need light.</div>
      </>
    );
  } else {
    body = (
      <>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #F4F4F1, #E3E3DE)'}}/>
        <div style={{position: 'absolute', left: hx - hs * 0.42, top: hy + hs * 0.44, width: hs * 0.84, height: hs * 0.12, borderRadius: '50%', background: 'rgba(0,0,0,.08)'}}/>
        <div style={{position: 'absolute', left: hx - hs * 0.62, top: hy - hs * 0.62, width: hs * 1.24, height: hs * 1.24, borderRadius: '50%', border: `${4 * s}px solid ${accent}`, opacity: 0.9}}/>
        {head('none')}
        <div style={{position: 'absolute', left: 20 * s, top: 18 * s, display: 'flex', alignItems: 'center', gap: 8 * s, font: `700 ${18 * s}px ${MONO}`, color: '#55554F'}}>
          <span style={{width: 12 * s, height: 12 * s, borderRadius: 6 * s, background: C.red}}/>REC 00:{String(Math.floor(t) % 60).padStart(2, '0')}
        </div>
        {caption && (
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 40 * s, textAlign: 'center'}}>
            <span style={{padding: `${8 * s}px ${20 * s}px`, borderRadius: 12 * s, background: 'white', border: `2px solid ${C.edge}`,
              font: captionFont === 'serif' ? `italic 400 ${44 * s}px ${SERIF}` : `800 ${36 * s}px ${SANS}`, color: accent}}>{caption}</span>
          </div>
        )}
      </>
    );
  }
  return <div style={{position: 'relative', width: w, height: h, overflow: 'hidden', borderRadius: 18 * s}}>{body}</div>;
};

// ---------- StylePreview: a monitor that wipes between styles ----------
// styles: [{from, style}] in time order.
export const StylePreview = ({t, at, x, y, w, h, styles, env, file = 'talking-head.mp4'}) => {
  let i = 0;
  styles.forEach((s, k) => { if (t >= s.from) i = k; });
  const cur = styles[i], prev = styles[Math.max(0, i - 1)];
  const p = i > 0 ? prog(t, cur.from, 0.32, Easing.inOut(Easing.cubic)) : 1;
  const fh = h - 70;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...panel, padding: 0, overflow: 'hidden', ...enter(t, at, 0.35, 20)}}>
      <div style={{height: 70, display: 'flex', alignItems: 'center', gap: 12, padding: '0 24px', borderBottom: `2px solid ${C.line}`}}>
        <span style={{display: 'flex', gap: 8}}>{[0, 1, 2].map((k) => <span key={k} style={{width: 12, height: 12, borderRadius: 6, background: '#D9D9D4'}}/>)}</span>
        <span style={{font: `600 21px ${MONO}`, color: '#8A8A86'}}>{file}</span>
        <span style={{marginLeft: 'auto', padding: '7px 16px', borderRadius: 999, background: cur.style === 'raw' ? C.soft : '#EAF1FF', border: `1.5px solid ${cur.style === 'raw' ? C.line : '#BBD0FA'}`,
          color: cur.style === 'raw' ? '#55554F' : C.blue, font: `800 21px ${SANS}`, transform: `scale(${i > 0 ? pop(t, cur.from, 0.3) : 1})`}}>{STYLE_LABEL[cur.style]}</span>
      </div>
      <div style={{position: 'relative', width: w - 4, height: fh}}>
        <div style={{position: 'absolute', inset: 0}}><Footage t={t} style={prev.style} w={w - 4} h={fh} env={env}/></div>
        <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`}}><Footage t={t} style={cur.style} w={w - 4} h={fh} env={env}/></div>
        {p > 0 && p < 1 && <div style={{position: 'absolute', top: 0, bottom: 0, left: `${p * 100}%`, width: 6, marginLeft: -3, background: 'white', boxShadow: `0 0 24px ${C.blue}, 0 0 8px white`}}/>}
      </div>
    </div>
  );
};

// ---------- RoleCard: "team member" card that slides under the big head ----------
// Fixed width so a badge can fly into the logo slot: slot center = (x − w/2 + 62, y + 60).
export const roleSlot = (x, y, w = 560) => [x - w / 2 + 62, y + 60];
export const RoleCard = ({t, at, x = 540, y, w = 560, logo, title, subtitle}) => {
  const p = prog(t, at, 0.4);
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y + (1 - p) * 40, width: w, height: 120, opacity: p, display: 'flex', alignItems: 'center', gap: 20, padding: '0 32px 0 22px',
      ...panel, borderRadius: 999, filter: p < 1 ? `blur(${(1 - p) * 8}px)` : undefined, whiteSpace: 'nowrap'}}>
      <span style={{width: 76, height: 76, borderRadius: 38, background: 'white', border: `2px solid ${C.edge}`, display: 'grid', placeItems: 'center'}}>{logo}</span>
      <div>
        <div style={{font: `800 34px ${SANS}`, display: 'flex', alignItems: 'center', gap: 10}}>{title}<span style={{width: 30, height: 30, borderRadius: 15, background: C.blue, color: 'white', display: 'grid', placeItems: 'center', font: `900 18px ${SANS}`}}>✓</span></div>
        <div style={{font: `600 24px ${SANS}`, color: C.blue}}>{subtitle}</div>
      </div>
    </div>
  );
};

// ---------- UploadZone: drag a file in, upload, done ----------
export const uploadFilePos = (t, {start, end, grabAt, dropAt}) => {
  const u = prog(t, grabAt, dropAt - grabAt, Easing.inOut(Easing.cubic));
  return [lerp(start[0], end[0], u), lerp(start[1], end[1], u) - Math.sin(u * Math.PI) * 80, u];
};
export const UploadZone = ({t, at, x = 90, y = 560, w = 900, h = 470, file, path, doneAt}) => {
  const [fx, fy, u] = uploadFilePos(t, path);
  const dropped = t >= path.dropAt;
  const up = prog(t, path.dropAt + 0.05, doneAt - path.dropAt - 0.05, Easing.inOut(Easing.quad));
  const done = t >= doneAt;
  const hover = u > 0.6 && !dropped;
  return (
    <>
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...panel, padding: 26, ...enter(t, at, 0.35, 20)}}>
        <div style={{position: 'absolute', inset: 26, borderRadius: 20, border: `3px dashed ${hover || dropped ? C.blue : '#C9C9C4'}`, background: hover ? 'rgba(59,114,229,.06)' : C.soft,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16}}>
          {!dropped ? (
            <>
              <svg width={90} height={70} viewBox="0 0 90 70"><path d="M22 58H18a16 16 0 0 1-2-32A22 22 0 0 1 58 14a18 18 0 0 1 16 44H66" fill="none" stroke={C.blue} strokeWidth="5" strokeLinecap="round"/><path d="M45 64V32M33 43l12-12 12 12" fill="none" stroke={C.blue} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <span style={{font: `800 32px ${SANS}`}}>Drop your footage</span>
              <span style={{font: `500 22px ${SANS}`, color: '#8A8A86'}}>MP4 · MOV · any length</span>
            </>
          ) : (
            <div style={{width: '78%'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 16, font: `700 26px ${SANS}`}}>
                <span style={{width: 70, height: 50, borderRadius: 8, background: C.ink, display: 'grid', placeItems: 'center', color: 'white', fontSize: 20}}>▶</span>
                {file}<span style={{marginLeft: 'auto', color: done ? C.green : C.blue}}>{done ? '✓ Uploaded' : `${Math.round(up * 100)}%`}</span>
              </div>
              <div style={{marginTop: 18, height: 14, borderRadius: 7, background: C.line}}><div style={{height: 14, width: `${up * 100}%`, borderRadius: 7, background: done ? C.green : C.blue}}/></div>
            </div>
          )}
        </div>
      </div>
      {!dropped && t >= at && (
        <div style={{position: 'absolute', left: fx - 160, top: fy - 50, width: 320, height: 100, ...panel, borderRadius: 18, borderColor: u > 0 ? C.blue : C.edge, display: 'flex', alignItems: 'center', gap: 14, padding: '0 18px',
          transform: `rotate(${u > 0 && u < 1 ? -4 : 0}deg) scale(${u > 0 ? 1.04 : pop(t, at + 0.15, 0.3)})`, boxShadow: u > 0 ? '0 24px 50px rgba(59,114,229,.25)' : panel.boxShadow}}>
          <span style={{width: 70, height: 50, borderRadius: 8, background: C.ink, display: 'grid', placeItems: 'center', color: 'white', fontSize: 20}}>▶</span>
          <div><div style={{font: `700 22px ${SANS}`}}>{file}</div><div style={{font: `500 18px ${MONO}`, color: '#8A8A86'}}>0:42 · 4K</div></div>
        </div>
      )}
    </>
  );
};

// ---------- PromptLine: a command bar that types a series of prompts ----------
// entries: [{text, at, cps, sendAt}]
export const PromptLine = ({t, at, x = 90, y = 410, w = 900, entries, logo}) => {
  let e = entries[0];
  entries.forEach((q) => { if (t >= q.at) e = q; });
  const n = Math.floor(clamp((t - e.at) * (e.cps ?? 40), 0, e.text.length));
  const sent = t >= e.sendAt;
  const flash = sent ? 1 - prog(t, e.sendAt, 0.35) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 96, ...panel, borderRadius: 48, display: 'flex', alignItems: 'center', gap: 16, padding: '0 14px 0 22px',
      borderColor: flash > 0 ? C.blue : C.edge, boxShadow: `0 0 0 ${8 * flash}px rgba(59,114,229,.18), ${panel.boxShadow}`, ...enter(t, at, 0.35, 16)}}>
      {logo}
      <span style={{font: `600 32px ${SANS}`, color: t < e.at ? '#A5A5A0' : C.ink, flex: 1, whiteSpace: 'nowrap', overflow: 'hidden'}}>
        {t < e.at ? 'Tell Claude what you want…' : e.text.slice(0, n)}{!sent && t >= e.at && Math.floor(t * 2.5) % 2 === 0 ? <span style={{color: C.blue}}>|</span> : ''}
      </span>
      <span style={{width: 68, height: 68, borderRadius: 34, background: C.blue, color: 'white', display: 'grid', placeItems: 'center', font: `800 30px ${SANS}`,
        transform: `scale(${t > e.sendAt - 0.06 && t < e.sendAt + 0.1 ? 0.86 : 1})`, boxShadow: '0 8px 20px rgba(59,114,229,.4)'}}>↑</span>
    </div>
  );
};

// ---------- Customizer: font / color / motion / pace controls ----------
export const SWATCHES = [C.blue, '#F2C14E', '#E9826E', C.ink];
export const Customizer = ({t, at, x = 90, y = 1080, w = 900, font, color, motion, pace}) => {
  const row = (label, children, k) => (
    <div style={{display: 'flex', alignItems: 'center', height: 100, borderTop: k ? `2px solid ${C.line}` : 'none', ...enter(t, at + 0.08 * k, 0.3, 10)}}>
      <span style={{width: 170, font: `700 26px ${SANS}`, color: '#55554F'}}>{label}</span>{children}
    </div>
  );
  const slider = (v) => (
    <div style={{position: 'relative', flex: 1, height: 12, borderRadius: 6, background: C.line}}>
      <div style={{position: 'absolute', left: 0, top: 0, height: 12, width: `${v * 100}%`, borderRadius: 6, background: C.blue}}/>
      <div style={{position: 'absolute', left: `${v * 100}%`, top: -15, width: 42, height: 42, marginLeft: -21, borderRadius: 21, background: 'white', border: `4px solid ${C.blue}`, boxSizing: 'border-box', boxShadow: '0 4px 12px rgba(0,0,0,.15)'}}/>
    </div>
  );
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, ...panel, padding: '10px 34px', ...enter(t, at, 0.35, 20)}}>
      {row('Font', (
        <div style={{display: 'flex', padding: 6, borderRadius: 16, background: C.soft, border: `2px solid ${C.line}`}}>
          {['sans', 'serif'].map((f) => <span key={f} style={{padding: '10px 28px', borderRadius: 12, background: font === f ? 'white' : 'transparent', border: font === f ? `2px solid ${C.blue}` : '2px solid transparent',
            font: f === 'serif' ? `italic 400 34px ${SERIF}` : `800 28px ${SANS}`, color: font === f ? C.blue : '#8A8A86'}}>{f === 'serif' ? 'Serif' : 'Sans'}</span>)}
        </div>
      ), 0)}
      {row('Color', (
        <div style={{display: 'flex', gap: 18}}>
          {SWATCHES.map((s) => <span key={s} style={{width: 54, height: 54, borderRadius: 27, background: s, boxShadow: color === s ? `0 0 0 5px white, 0 0 0 9px ${C.blue}` : `0 0 0 2px ${C.edge}`}}/>)}
        </div>
      ), 1)}
      {row('Motion', slider(motion), 2)}
      {row('Pace', slider(pace), 3)}
    </div>
  );
};
export const customizerTarget = (x, y, w, rowIdx, frac) => [x + 34 + 170 + frac * (w - 68 - 170), y + 10 + rowIdx * 100 + 50];

// ---------- Guide booklet ----------
// title: [line1 (sans), line2 (serif italic), line3 (sans)] — defaults to the original guide; tag: the pill text; colors: [light, mid, dark]
export const GuideBook = ({t, w = 380, h = 500, handle = BRAND.handle, title = ['AI video', 'editing,', 'my way.'], tag = 'THE GUIDE', colors}) => (
  <div style={{position: 'relative', width: w, height: h}}>
    {[3, 2, 1].map((k) => <div key={k} style={{position: 'absolute', left: k * 7, top: k * 7, width: w, height: h, borderRadius: 18, background: 'white', border: `2px solid ${C.edge}`}}/>)}
    <div style={{position: 'absolute', inset: 0, borderRadius: 18, overflow: 'hidden', background: `linear-gradient(160deg, ${(colors ?? ['#5B8CF0'])[0]}, ${(colors ?? [0, C.blue])[1]} 45%, ${(colors ?? [0, 0, '#1F3FA8'])[2]})`, border: `2px solid ${(colors ?? [0, 0, '#1F3FA8'])[2]}`, boxShadow: '0 30px 70px rgba(31,63,168,.35)'}}>
      <div style={{position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,.08) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(255,255,255,.08) 1.5px, transparent 1.5px)', backgroundSize: '36px 36px'}}/>
      <div style={{position: 'absolute', left: 30, top: 30, padding: '6px 14px', borderRadius: 999, background: 'rgba(255,255,255,.18)', color: 'white', font: `800 17px ${SANS}`, letterSpacing: 2}}>{tag}</div>
      <div style={{position: 'absolute', left: 30, right: 30, top: 96, color: 'white'}}>
        <div style={{font: `800 46px/1 ${SANS}`, letterSpacing: -1.5}}>{title[0]}</div>
        <div style={{font: `italic 400 60px/1 ${SERIF}`}}>{title[1]}</div>
        <div style={{font: `800 46px/1.05 ${SANS}`, letterSpacing: -1.5}}>{title[2]}</div>
      </div>
      <div style={{position: 'absolute', left: 30, bottom: 28, display: 'flex', alignItems: 'center', gap: 12}}>
        <div style={{position: 'relative', width: 58, height: 58, borderRadius: 29, background: 'white', overflow: 'hidden'}}><Head t={t} x={29} y={32} size={64}/></div>
        <span style={{color: 'white', font: `700 21px ${SANS}`}}>{handle}</span>
      </div>
    </div>
  </div>
);

// ---------- CommentCTA: comment bar types the keyword, comment flies to the head, guide pops out ----------
export const CommentCTA = ({t, at, keyword = 'EDIT', typeAt, sendAt, guideAt, head = [540, 700], igLogo, barY = 1330, guide = {}}) => {
  const barIn = prog(t, at, 0.4);
  const barOut = prog(t, sendAt + 0.25, 0.35, Easing.in(Easing.cubic));
  const n = Math.floor(clamp((t - typeAt) / 0.3, 0, 1) * keyword.length);
  const sent = t >= sendAt;
  const fly = prog(t, sendAt, 0.4, Easing.inOut(Easing.cubic));
  const g = prog(t, guideAt, 0.55, Easing.out(Easing.back(1.2)));
  const gx = lerp(head[0], 540, g), gy = lerp(head[1], 1230, g);
  const dm = t >= guideAt + 0.5;
  return (
    <>
      {barOut < 1 && (
        <div style={{position: 'absolute', left: 60, top: barY + (1 - barIn) * 400 + barOut * 500, width: 960, height: 150, ...panel, borderRadius: 40, display: 'flex', alignItems: 'center', gap: 20, padding: '0 22px 0 26px', opacity: 1 - barOut}}>
          {igLogo}
          <span style={{font: `600 30px ${SANS}`, color: '#8A8A86'}}>Comment</span>
          <span style={{position: 'relative', padding: '6px 18px', marginLeft: 4}}>
            {n > 0 && <span style={{position: 'absolute', inset: 0, border: `3px solid ${C.blue}`, background: 'rgba(59,114,229,.12)', borderRadius: 8}}>
              <span style={{position: 'absolute', left: -8, top: -8, width: 16, height: 16, borderRadius: 8, background: C.blue, border: '3px solid white'}}/>
              <span style={{position: 'absolute', right: -8, bottom: -8, width: 16, height: 16, borderRadius: 8, background: C.blue, border: '3px solid white'}}/>
            </span>}
            <span style={{position: 'relative', font: `900 64px ${SANS}`, letterSpacing: 2, color: C.ink}}>{keyword.slice(0, n)}</span>
            {!sent && t >= typeAt - 0.2 && Math.floor(t * 2.5) % 2 === 0 && <span style={{position: 'relative', font: `400 60px ${SANS}`, color: C.blue}}>|</span>}
          </span>
          <span style={{marginLeft: 'auto', width: 92, height: 92, borderRadius: 46, background: C.blue, display: 'grid', placeItems: 'center', boxShadow: '0 10px 24px rgba(59,114,229,.45)',
            transform: `scale(${t > sendAt - 0.06 && t < sendAt + 0.1 ? 0.85 : 1})`}}>
            <svg width={44} height={44} viewBox="0 0 24 24"><path d="M3 11.5L21 3l-7.5 18-2.6-7.4L3 11.5z" fill="white"/></svg>
          </span>
        </div>
      )}
      {sent && fly < 1 && (
        <div style={{position: 'absolute', left: lerp(300, head[0], fly), top: lerp(barY + 40, head[1] - 60, fly), transform: `translate(-50%, -50%) scale(${lerp(1, 0.4, fly)})`, opacity: 1 - fly * 0.6,
          padding: '14px 26px', borderRadius: 26, background: C.blue, color: 'white', font: `900 44px ${SANS}`, boxShadow: '0 14px 30px rgba(59,114,229,.4)'}}>{keyword}</div>
      )}
      {t >= guideAt && (
        <div style={{position: 'absolute', left: gx, top: gy, transform: `translate(-50%, -50%) scale(${lerp(0.15, 1, g)}) rotate(${lerp(-25, -4, g)}deg)`}}>
          <GuideBook t={t} {...guide}/>
        </div>
      )}
      {dm && (
        <div style={{position: 'absolute', left: 540, top: 1540, transform: `translateX(-50%) scale(${pop(t, guideAt + 0.5, 0.3)})`, display: 'flex', alignItems: 'center', gap: 12, padding: '14px 28px',
          borderRadius: 999, ...panel, borderColor: '#BFE6CE', whiteSpace: 'nowrap'}}>
          <CheckDot size={34}/><span style={{font: `800 30px ${SANS}`}}>Sent to your DMs</span>
        </div>
      )}
    </>
  );
};
