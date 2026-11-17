// UI set v6 — version B ("Metro Line") for Projects/Free-Course-2026-10-31.
// Stations are designed in screen coordinates (content area x 170–1010, y 640–1650) and placed on a camera-panned canvas.
import React from 'react';
import {Easing} from 'remotion';
import {C, SANS, SERIF, MONO, prog, pop, enter, lerp, clamp, Head, CheckDot} from './kit.jsx';
import {Logo} from './components.jsx';
import {Footage} from './ui-v3.jsx';
import {RingPulse, Sparkles} from './cta-v3.jsx';
import {panel, LOGOS, TOOLS, ToolMark, FolderIcon, PromptCard, TemplateCard} from './ui-v5.jsx';

const rnd = (k) => { const s = Math.sin(k * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const X0 = 170, CW = 840;

// ---------- map camera + rail ----------
export const STOP_GAP = 1600;
export const stopY = (i) => 960 + i * STOP_GAP;
export const camAt = (t, stops) => {
  let y = stopY(0);
  stops.forEach((s, i) => { if (i > 0) y = lerp(y, stopY(i), prog(t, s.from - 0.35, 0.65, Easing.inOut(Easing.cubic))); });
  return y;
};
// grid that scrolls with the camera (replaces the fixed background in the map scene)
export const MapGrid = ({camY}) => (
  <div style={{position: 'absolute', inset: 0, background: 'white'}}>
    <div style={{position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(17,17,17,.2) 1.8px, transparent 1.8px), linear-gradient(90deg, rgba(17,17,17,.2) 1.8px, transparent 1.8px)',
      backgroundSize: '72px 72px', backgroundPosition: `0px ${-camY % 72}px`,
      WebkitMaskImage: 'radial-gradient(ellipse 70% 65% at 50% 52%, rgba(0,0,0,1) 0%, rgba(0,0,0,.85) 55%, rgba(0,0,0,.45) 100%)'}}/>
  </div>
);
export const RAIL_X = 96;
export const MetroRail = ({t, camY, stops, headY}) => {
  const sy = (y) => y - camY + 960;
  const first = sy(stopY(0) - 420), last = sy(stopY(stops.length - 1) - 420);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <line x1={RAIL_X} x2={RAIL_X} y1={Math.max(-50, first)} y2={Math.min(1970, last)} stroke={C.line} strokeWidth={16} strokeLinecap="round"/>
        <line x1={RAIL_X} x2={RAIL_X} y1={Math.max(-50, first)} y2={Math.min(1970, sy(headY))} stroke={C.blue} strokeWidth={16} strokeLinecap="round"/>
        {stops.map((s, i) => {
          const y = sy(stopY(i) - 420);
          if (y < -100 || y > 2020) return null;
          const done = i < stops.length - 1 && t >= stops[i + 1].from;
          const cur = !done && t >= s.from - 0.1;
          return (
            <g key={i} transform={`translate(${RAIL_X} ${y})`}>
              {cur && <circle r={30 + 14 * ((t * 1.5) % 1)} fill="none" stroke={C.blue} strokeWidth={3} opacity={1 - ((t * 1.5) % 1)}/>}
              <circle r={30} fill={done ? C.blue : 'white'} stroke={done || cur ? C.blue : '#C9C9C4'} strokeWidth={10}/>
              {done && <path d="M-11 1l7 7 15-16" fill="none" stroke="white" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round"/>}
            </g>
          );
        })}
      </svg>
      {stops.map((s, i) => {
        const y = sy(stopY(i) - 420);
        if (y < -100 || y > 2020 || !s.name) return null;
        const cur = t >= s.from - 0.1 && !(i < stops.length - 1 && t >= stops[i + 1].from);
        return (
          <div key={`l${i}`} style={{position: 'absolute', left: 150, top: y - 30, height: 60, display: 'flex', alignItems: 'center', gap: 12, padding: '0 22px 0 10px', borderRadius: 30,
            background: cur ? C.blue : 'white', border: `2px solid ${cur ? C.blue : C.edge}`, color: cur ? 'white' : C.ink, font: `800 26px ${SANS}`, whiteSpace: 'nowrap', boxSizing: 'border-box'}}>
            <span style={{padding: '4px 10px', borderRadius: 14, background: cur ? 'rgba(255,255,255,.2)' : C.soft, font: `800 20px ${MONO}`}}>{String(i).padStart(2, '0')}</span>{s.name}
          </div>
        );
      })}
    </>
  );
};

// ---------- hook: live counter + course checkout that gets torn ----------
// T: {counter, checkout, lock, price, watch, rip}
const CO = {x: 120, y: 700, w: 840, h: 820};
const JAG = Array.from({length: 13}, (_, i) => [CO.w / 2 + (i % 2 ? 26 : -26), (i / 12) * CO.h]);
const CheckoutBody = ({t, T}) => (
  <div style={{width: CO.w, height: CO.h, ...panel, borderRadius: 36, overflow: 'hidden'}}>
    <div style={{height: 110, display: 'flex', alignItems: 'center', gap: 16, padding: '0 34px', borderBottom: `2px solid ${C.line}`, font: `800 36px ${SANS}`}}>
      Checkout
      <span style={{marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10, padding: '8px 18px', borderRadius: 999, font: `800 22px ${SANS}`,
        background: t >= T.lock ? C.ink : C.soft, color: t >= T.lock ? 'white' : '#8A8A86', transform: `scale(${t >= T.lock ? 1 + 0.12 * Math.sin(Math.PI * prog(t, T.lock, 0.3)) : 1})`}}>🔒 {t >= T.lock ? 'Setup locked' : 'Secure'}</span>
    </div>
    <div style={{display: 'flex', gap: 24, padding: '30px 34px'}}>
      <div style={{width: 200, height: 200, borderRadius: 22, background: C.ink, color: '#F2C14E', display: 'grid', placeItems: 'center', font: `800 22px ${MONO}`, letterSpacing: 3, textAlign: 'center'}}>MASTER<br/>CLASS</div>
      <div style={{flex: 1}}>
        <div style={{font: `800 38px/1.15 ${SANS}`}}>AI Video Editing Course</div>
        <div style={{font: `600 24px ${SANS}`, color: '#8A8A86', marginTop: 10}}>12 modules · lifetime access</div>
        <div style={{font: `900 60px ${SANS}`, marginTop: 16, color: t >= T.price && t < T.price + 0.5 ? C.red : C.ink, transform: `scale(${t >= T.price ? 1 + 0.1 * Math.sin(Math.PI * prog(t, T.price, 0.3)) : 1})`, transformOrigin: 'left center'}}>$497.00</div>
      </div>
    </div>
    {['Email', 'Card details'].map((f) => (
      <div key={f} style={{margin: '0 34px 20px', height: 90, borderRadius: 18, border: `2px solid ${C.line}`, background: C.soft, display: 'flex', alignItems: 'center', padding: '0 24px', font: `600 26px ${SANS}`, color: '#B5B5B0'}}>{f}</div>
    ))}
    <div style={{margin: '10px 34px', height: 120, borderRadius: 26, background: C.ink, color: 'white', display: 'grid', placeItems: 'center', font: `800 38px ${SANS}`}}>Pay $497 →</div>
  </div>
);
export const CheckoutRip = ({t, T}) => {
  if (t < T.checkout) return null;
  const inP = prog(t, T.checkout, 0.45, Easing.out(Easing.cubic));
  const r = prog(t, T.rip, 0.7, Easing.in(Easing.quad));
  if (r >= 1) return null;
  const leftClip = `polygon(0 0, ${JAG.map(([x, y]) => `${x}px ${y}px`).join(', ')}, 0 100%)`;
  const rightClip = `polygon(100% 0, ${JAG.map(([x, y]) => `${x}px ${y}px`).join(', ')}, 100% 100%)`;
  const half = (clip, dir) => (
    <div style={{position: 'absolute', left: CO.x, top: CO.y + (1 - inP) * 900, width: CO.w, height: CO.h, clipPath: clip, transformOrigin: `${CO.w / 2}px ${CO.h}px`,
      transform: `translate(${dir * r * 520}px, ${r * r * 700}px) rotate(${dir * r * 26}deg)`, filter: r > 0 ? 'drop-shadow(0 20px 30px rgba(0,0,0,.18))' : undefined}}>
      <CheckoutBody t={t} T={T}/>
    </div>
  );
  return (
    <>
      {half(leftClip, -1)}
      {half(rightClip, 1)}
      {t >= T.watch && r < 0.3 && (
        <div style={{position: 'absolute', left: CO.x + CO.w - 80, top: CO.y - 60, width: 150, height: 150, borderRadius: 75, background: C.blue, color: 'white', display: 'grid', placeItems: 'center', textAlign: 'center',
          transform: `scale(${pop(t, T.watch, 0.35)})`, boxShadow: '0 14px 34px rgba(59,114,229,.45)'}}>
          <div><div style={{font: `900 60px/1 ${SANS}`}}>60</div><div style={{font: `800 17px ${SANS}`, letterSpacing: 3}}>SECONDS</div></div>
        </div>
      )}
      <RingPulse t={t} at={T.lock} x={CO.x + CO.w - 140} y={CO.y + 55} r0={60} r1={220} color={C.ink}/>
      <Sparkles t={t} at={T.rip} x={540} y={1100} n={8} spread={260}/>
    </>
  );
};
export const LiveCounter = ({t, at, outAt}) => {
  if (t < at) return null;
  const o = 1 - prog(t, outAt, 0.3);
  const v = Math.round(lerp(1283900, 1284503, prog(t, at, 1.6, Easing.out(Easing.cubic))));
  return (
    <div style={{position: 'absolute', left: 540, top: 560, transform: `translateX(-50%) scale(${pop(t, at, 0.35)})`, opacity: o, display: 'flex', alignItems: 'center', gap: 14, padding: '14px 26px', borderRadius: 999,
      ...panel, whiteSpace: 'nowrap'}}>
      <span style={{width: 16, height: 16, borderRadius: 8, background: C.red, opacity: Math.floor(t * 3) % 2 ? 0.4 : 1}}/>
      <span style={{font: `800 22px ${MONO}`, color: C.red}}>LIVE</span>
      <span style={{font: `900 40px ${SANS}`, fontVariantNumeric: 'tabular-nums'}}>{v.toLocaleString('en-US')}</span>
      <span style={{font: `600 24px ${SANS}`, color: '#55554F'}}>editing with</span><Logo src={LOGOS.claude} size={38} radius={0}/>
    </div>
  );
};
export const MapTitle = ({t, at}) => (
  <div style={{position: 'absolute', left: X0, top: 720, width: CW, opacity: prog(t, at, 0.3)}}>
    <div style={{font: `800 24px ${MONO}`, letterSpacing: 6, color: C.blue}}>THE WHOLE SETUP</div>
    <div style={{font: `800 76px/1.05 ${SANS}`, letterSpacing: -2, marginTop: 14}}>Empty folder</div>
    <div style={{font: `italic 400 92px/1 ${SERIF}`, color: C.blue}}>→ finished reel</div>
    <div style={{display: 'flex', gap: 14, marginTop: 30}}>
      {['11 stops', '5 tools', '3 prompts', '~60 s'].map((x) => <span key={x} style={{padding: '10px 20px', borderRadius: 999, border: `2px solid ${C.edge}`, background: 'white', font: `800 26px ${SANS}`}}>{x}</span>)}
    </div>
  </div>
);

// ---------- 01 desktop app ----------
// T: {at, get, done, open, code, crossIn, cross}
export const StopApp = ({t, T}) => {
  const g = prog(t, T.get, T.done - T.get, Easing.inOut(Easing.quad));
  const installed = t >= T.done;
  const sp = prog(t, T.code - 0.05, 0.3, Easing.inOut(Easing.cubic));
  const idx = t >= T.open ? 2 * sp : 0;
  const crossed = t >= T.cross;
  return (
    <>
      <div style={{position: 'absolute', left: X0, top: 660, width: CW, height: 330, ...panel, borderRadius: 34, display: 'flex', alignItems: 'center', gap: 30, padding: '0 34px', ...enter(t, T.at, 0.35, 20)}}>
        <div style={{width: 200, height: 200, borderRadius: 48, border: `2px solid ${C.edge}`, display: 'grid', placeItems: 'center', background: '#FBF6F3', flex: 'none'}}><Logo src={LOGOS.claude} size={130} radius={0}/></div>
        <div style={{flex: 1}}>
          <div style={{font: `800 50px ${SANS}`}}>Claude</div>
          <div style={{font: `600 26px ${SANS}`, color: '#8A8A86', marginTop: 4}}>Desktop app · Anthropic</div>
          <div style={{position: 'relative', marginTop: 24, width: 260, height: 84, borderRadius: 42, display: 'grid', placeItems: 'center', font: `900 30px ${SANS}`, letterSpacing: 2, overflow: 'hidden',
            background: installed ? C.blue : C.soft, color: installed ? 'white' : C.blue, border: `2px solid ${installed ? C.blue : C.line}`,
            transform: `scale(${(t > T.get - 0.04 && t < T.get + 0.1) || (t > T.open - 0.04 && t < T.open + 0.1) ? 0.92 : 1})`}}>
            {t >= T.get && !installed && <span style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${g * 100}%`, background: 'rgba(59,114,229,.18)'}}/>}
            <span style={{position: 'relative'}}>{installed ? 'OPEN' : t >= T.get ? `${Math.round(g * 100)}%` : 'GET'}</span>
          </div>
        </div>
      </div>
      <RingPulse t={t} at={T.open} x={X0 + 34 + 200 + 30 + 130} y={660 + 165 + 54}/>
      {t >= T.open && (
        <div style={{position: 'absolute', left: X0, top: 1040, width: CW, height: 120, borderRadius: 60, background: C.soft, border: `2px solid ${C.line}`, boxSizing: 'border-box', ...enter(t, T.open, 0.3, 14)}}>
          <div style={{position: 'absolute', left: 8 + idx * ((CW - 16) / 3), top: 8, width: (CW - 16) / 3, height: 100, borderRadius: 50, background: 'white', border: `2px solid ${C.blue}`, boxSizing: 'border-box',
            boxShadow: '0 8px 20px rgba(59,114,229,.2)', filter: sp > 0 && sp < 1 ? `blur(${Math.sin(Math.PI * sp) * 3}px)` : undefined}}/>
          {['Chat', 'Cowork', 'Code'].map((x, i) => (
            <span key={x} style={{position: 'absolute', left: 8 + i * ((CW - 16) / 3), top: 8, width: (CW - 16) / 3, height: 100, display: 'grid', placeItems: 'center', font: `800 34px ${SANS}`,
              color: Math.round(idx) === i ? C.blue : '#8A8A86'}}>{x}</span>
          ))}
        </div>
      )}
      {t >= T.code + 0.1 && (
        <div style={{position: 'absolute', left: X0, top: 1200, width: CW, height: 230, ...panel, borderRadius: 28, padding: '26px 30px', ...enter(t, T.code + 0.1, 0.3, 14)}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, font: `800 30px ${SANS}`}}><Logo src={LOGOS.claude} size={40} radius={0}/>Claude Code</div>
          <div style={{font: `500 26px/1.6 ${MONO}`, color: '#55554F', marginTop: 14}}>&gt; ready · desktop app<br/>&gt; local files: on{Math.floor(t * 2.5) % 2 ? '▌' : ''}</div>
        </div>
      )}
      {t >= T.crossIn && (
        <div style={{position: 'absolute', left: X0, top: 1470, width: 560, height: 110, ...panel, borderRadius: 55, display: 'flex', alignItems: 'center', gap: 16, padding: '0 28px', filter: crossed ? 'grayscale(1)' : undefined,
          opacity: prog(t, T.crossIn, 0.25) * (crossed ? 0.75 : 1), ...enter(t, T.crossIn, 0.25, 12)}}>
          <span style={{fontSize: 40}}>🌐</span>
          <span style={{position: 'relative', font: `700 30px ${SANS}`, color: crossed ? '#8A8A86' : C.ink}}>claude.ai in a browser
            <span style={{position: 'absolute', left: -6, right: -6, top: '52%', height: 4, background: C.red, transform: `scaleX(${prog(t, T.cross, 0.2)})`, transformOrigin: 'left'}}/></span>
          {crossed && <span style={{marginLeft: 'auto', width: 64, height: 64, borderRadius: 32, background: C.red, color: 'white', display: 'grid', placeItems: 'center', font: `900 36px ${SANS}`, transform: `scale(${pop(t, T.cross, 0.3)})`}}>✕</span>}
        </div>
      )}
    </>
  );
};

// ---------- 02 folder tree ----------
// T: {at, folder, computer, type, enter, branch, subs[3]}
const KIDS = [{x: 330, name: 'Raw Footage', glyph: '▶'}, {x: 590, name: 'References', glyph: '★'}, {x: 850, name: 'Exports', glyph: '⤓'}];
export const StopTree = ({t, T, name = 'AI Video Editor'}) => {
  const n = Math.floor(clamp((t - T.type) * 22, 0, name.length));
  const committed = t >= T.enter;
  return (
    <>
      {t >= T.computer && <div style={{position: 'absolute', left: 590, top: 690, transform: `translateX(-50%) scale(${pop(t, T.computer, 0.3)})`, padding: '8px 18px', borderRadius: 999, ...panel, font: `700 24px ${SANS}`, color: '#55554F', whiteSpace: 'nowrap'}}>💻 This computer</div>}
      {t >= T.folder && (
        <div style={{position: 'absolute', left: 590 - 130, top: 770, width: 260, textAlign: 'center', transform: `scale(${pop(t, T.folder, 0.35) * (committed ? 1 + 0.08 * Math.sin(Math.PI * prog(t, T.enter, 0.3)) : 1)})`}}>
          <div style={{display: 'flex', justifyContent: 'center'}}><FolderIcon size={200} open={prog(t, T.branch, 0.25)}/></div>
          <div style={{display: 'inline-block', marginTop: 10, padding: '6px 16px', borderRadius: 10, font: `800 30px ${SANS}`, whiteSpace: 'nowrap', background: committed ? 'white' : n ? 'white' : C.blue,
            color: committed || n ? C.ink : 'white', border: `2px solid ${committed ? C.edge : C.blue}`}}>
            {t < T.type ? 'New folder' : name.slice(0, n)}{!committed && t >= T.type && Math.floor(t * 2.5) % 2 === 0 ? <span style={{color: C.blue}}>|</span> : ''}
          </div>
        </div>
      )}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {KIDS.map((k, i) => (
          <path key={i} d={`M590 1010 V 1090 H ${k.x} V 1170`} fill="none" stroke={C.blue} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1"
            strokeDashoffset={1 - prog(t, T.branch + i * 0.12, 0.4, Easing.inOut(Easing.cubic))}/>
        ))}
      </svg>
      {KIDS.map((k, i) => t >= T.subs[i] && (
        <div key={k.name} style={{position: 'absolute', left: k.x - 110, top: 1170, width: 220, textAlign: 'center', transform: `scale(${pop(t, T.subs[i], 0.35)})`}}>
          <div style={{display: 'flex', justifyContent: 'center'}}><FolderIcon size={160} glyph={k.glyph}/></div>
          <div style={{font: `800 28px ${SANS}`, marginTop: 10}}>{k.name}</div>
        </div>
      ))}
    </>
  );
};

// ---------- 03 local chat ----------
// T: {at, local, path, pick, see, use, files}
const SUBN = ['Raw Footage', 'References', 'Exports'];
export const StopLocal = ({t, T, path = '~/Desktop/AI Video Editor'}) => {
  const sw = prog(t, T.local - 0.05, 0.3, Easing.inOut(Easing.cubic));
  const n = Math.floor(clamp((t - T.path) * 48, 0, path.length));
  const scan = prog(t, T.see, 0.5, Easing.inOut(Easing.quad));
  return (
    <>
      <div style={{position: 'absolute', left: X0, top: 660, width: CW, height: 130, ...panel, borderRadius: 34, display: 'flex', alignItems: 'center', gap: 18, padding: '0 30px', ...enter(t, T.at, 0.3, 16)}}>
        <span style={{width: 70, height: 70, borderRadius: 20, background: C.blue, color: 'white', display: 'grid', placeItems: 'center', font: `900 40px ${SANS}`}}>+</span>
        <div><div style={{font: `800 32px ${SANS}`}}>New Claude Code chat</div><div style={{font: `600 22px ${SANS}`, color: '#8A8A86'}}>Code tab · desktop app</div></div>
      </div>
      <div style={{position: 'absolute', left: X0, top: 830, width: CW, height: 170, borderRadius: 85, background: C.soft, border: `2px solid ${C.line}`, boxSizing: 'border-box', ...enter(t, T.at + 0.2, 0.3, 16)}}>
        <div style={{position: 'absolute', left: 10 + sw * (CW / 2 - 10), top: 10, width: CW / 2 - 14, height: 146, borderRadius: 73, background: sw > 0.5 ? C.blue : 'white', border: `2px solid ${sw > 0.5 ? C.blue : C.edge}`,
          boxSizing: 'border-box', filter: sw > 0 && sw < 1 ? `blur(${Math.sin(Math.PI * sw) * 3}px)` : undefined, boxShadow: '0 10px 24px rgba(0,0,0,.1)'}}/>
        {[['☁', 'Cloud'], ['💻', 'Local']].map(([ic, l], i) => (
          <span key={l} style={{position: 'absolute', left: i * (CW / 2), top: 0, width: CW / 2, height: 166, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, font: `800 44px ${SANS}`,
            color: (i === 1 && sw > 0.5) ? 'white' : (i === 0 && sw <= 0.5) ? C.ink : '#A5A5A0'}}><span style={{fontSize: 52}}>{ic}</span>{l}</span>
        ))}
      </div>
      {t >= T.path - 0.2 && (
        <div style={{position: 'absolute', left: X0, top: 1050, width: CW, height: 110, ...panel, borderRadius: 26, display: 'flex', alignItems: 'center', gap: 16, padding: '0 28px', borderColor: t >= T.pick ? C.blue : C.edge, ...enter(t, T.path - 0.2, 0.25, 12)}}>
          <span style={{fontSize: 40}}>📁</span>
          <span style={{font: `600 30px ${MONO}`, color: C.ink}}>{path.slice(0, n)}{t < T.pick && Math.floor(t * 2.5) % 2 === 0 ? <span style={{color: C.blue}}>|</span> : ''}</span>
          {t >= T.pick && <span style={{marginLeft: 'auto'}}><CheckDot size={46} color={C.blue} s={pop(t, T.pick, 0.3)}/></span>}
        </div>
      )}
      {t >= T.see - 0.4 && (
        <div style={{position: 'absolute', left: X0, top: 1210, width: CW, height: 380, ...panel, borderRadius: 34, overflow: 'hidden', borderColor: t >= T.files ? C.blue : C.edge, ...enter(t, T.see - 0.4, 0.3, 16)}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '28px 30px', font: `800 32px ${SANS}`}}>
            <Logo src={LOGOS.claude} size={46} radius={0}/> Claude can see
            {t >= T.use && ['Read', 'Write'].map((x, i) => <span key={x} style={{padding: '6px 16px', borderRadius: 10, background: '#E5F6EC', color: C.green, border: '1.5px solid #BFE6CE', font: `800 22px ${SANS}`,
              transform: `scale(${pop(t, T.use + i * 0.08, 0.3)})`}}>✓ {x}</span>)}
          </div>
          <div style={{display: 'flex', gap: 18, padding: '10px 30px'}}>
            {SUBN.map((s, i) => {
              const lit = scan > (i + 0.5) / 3;
              return (
                <div key={s} style={{flex: 1, height: 170, borderRadius: 22, border: `2px solid ${lit ? C.blue : C.line}`, background: lit ? '#F4F8FF' : C.soft, display: 'flex', flexDirection: 'column', alignItems: 'center',
                  justifyContent: 'center', gap: 10, font: `800 24px ${SANS}`}}>
                  <FolderIcon size={90}/>{s}
                </div>
              );
            })}
          </div>
          {scan > 0 && scan < 1 && <div style={{position: 'absolute', top: 100, bottom: 0, left: 30 + scan * (CW - 60) - 60, width: 120, background: 'linear-gradient(90deg, rgba(59,114,229,0), rgba(59,114,229,.35), rgba(59,114,229,0))'}}/>}
        </div>
      )}
    </>
  );
};

// ---------- 04 five tools: hub and spokes ----------
// T: {at, edit, fills[5], roles[5], done}
const HUB = [590, 1110];
const SPOKE = [-90, -18, 54, 126, 198].map((a) => [HUB[0] + 340 * Math.cos((a * Math.PI) / 180), HUB[1] + 330 * Math.sin((a * Math.PI) / 180)]);
export const StopHub = ({t, T}) => {
  const done = t >= T.done;
  const pulse = t >= T.edit ? 1 + 0.08 * Math.sin(Math.PI * prog(t, T.edit, 0.35)) : 1;
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <circle cx={HUB[0]} cy={HUB[1]} r={335} fill="none" stroke="#C9D8F7" strokeWidth={3} strokeDasharray="10 12" opacity={prog(t, T.at, 0.4)} transform={`rotate(${t * 8} ${HUB[0]} ${HUB[1]})`}/>
        {SPOKE.map(([x, y], i) => t >= T.fills[i] - 0.2 && (
          <line key={i} x1={HUB[0]} y1={HUB[1]} x2={lerp(HUB[0], x, prog(t, T.fills[i] - 0.2, 0.25))} y2={lerp(HUB[1], y, prog(t, T.fills[i] - 0.2, 0.25))} stroke={C.blue} strokeWidth={6} strokeLinecap="round"/>
        ))}
      </svg>
      <div style={{position: 'absolute', left: HUB[0] - 110, top: HUB[1] - 110, width: 220, height: 220, borderRadius: 60, ...panel, borderColor: done ? C.blue : C.edge, display: 'grid', placeItems: 'center',
        transform: `scale(${pop(t, T.at, 0.4) * pulse})`, boxShadow: done ? '0 0 0 12px rgba(59,114,229,.14), 0 22px 60px rgba(0,0,0,.1)' : panel.boxShadow}}>
        <Logo src={LOGOS.claude} size={130} radius={0}/>
        <span style={{position: 'absolute', bottom: -26, padding: '6px 16px', borderRadius: 999, background: done ? C.green : C.blue, color: 'white', font: `900 24px ${SANS}`, fontVariantNumeric: 'tabular-nums'}}>
          {T.fills.filter((f) => t >= f).length}/5 tools</span>
      </div>
      {TOOLS.map((tool, i) => {
        const [x, y] = SPOKE[i];
        if (t < T.fills[i]) return null;
        return (
          <div key={tool.k} style={{position: 'absolute', left: x - 100, top: y - 80, width: 200, textAlign: 'center', transform: `scale(${pop(t, T.fills[i], 0.35)})`}}>
            <div style={{width: 150, height: 150, margin: '0 auto', borderRadius: 40, ...panel, borderColor: C.blue, display: 'grid', placeItems: 'center'}}><ToolMark k={tool.k} size={tool.k === 'ytdlp' ? 92 : 88}/></div>
            <div style={{font: `800 26px ${SANS}`, marginTop: 8}}>{tool.name}</div>
            {t >= T.roles[i] && <span style={{display: 'inline-block', marginTop: 4, padding: '4px 12px', borderRadius: 999, background: '#EAF1FF', border: '1.5px solid #BBD0FA', color: C.blue, font: `700 19px ${SANS}`,
              transform: `scale(${pop(t, T.roles[i], 0.3)})`, whiteSpace: 'nowrap'}}>{tool.role}</span>}
          </div>
        );
      })}
      <Sparkles t={t} at={T.done} x={HUB[0]} y={HUB[1] - 130} n={7} spread={200}/>
    </>
  );
};

// ---------- 05 one prompt ----------
// T: {at, sweep, sticker, paste, drop}
export const StopPrompt = ({t, T}) => {
  const sw = prog(t, T.sweep, 0.4, Easing.in(Easing.cubic));
  const sIn = prog(t, T.sticker, 0.35, Easing.out(Easing.back(1.3)));
  const fl = prog(t, T.paste, T.drop - T.paste, Easing.inOut(Easing.cubic));
  const dropped = t >= T.drop;
  return (
    <>
      {sw < 1 && (
        <div style={{position: 'absolute', left: X0, top: 660, width: CW, height: 430, ...panel, borderRadius: 34, padding: '26px 32px', transform: `translateX(${-sw * 1200}px) rotate(${-sw * 18}deg)`, ...enter(t, T.at, 0.3, 16)}}>
          <div style={{font: `800 32px ${SANS}`}}>Manual setup checklist</div>
          {TOOLS.map((tool) => <div key={tool.k} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 16, font: `600 26px ${SANS}`, color: '#6B6B66'}}>
            <span style={{width: 34, height: 34, borderRadius: 8, border: '3px solid #B5B5B0'}}/>Install {tool.name} by hand</div>)}
          {t >= T.sweep - 0.3 && <span style={{position: 'absolute', right: 30, top: 24, padding: '8px 18px', borderRadius: 999, background: '#FDECEA', color: C.red, border: '1.5px solid #F4C2BE', font: `800 24px ${SANS}`, transform: `scale(${pop(t, T.sweep - 0.3, 0.25)})`}}>✕ not needed</span>}
        </div>
      )}
      <div style={{position: 'absolute', left: 590 - 130, top: 1250 - 130, width: 260, height: 260, borderRadius: 130, border: `5px dashed ${dropped ? C.blue : '#C9C9C4'}`, background: dropped ? '#EAF1FF' : 'white', boxSizing: 'border-box',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: prog(t, T.sticker, 0.3), transform: `scale(${dropped ? 1 + 0.08 * Math.sin(Math.PI * prog(t, T.drop, 0.3)) : 1})`}}>
        <Logo src={LOGOS.claude} size={90} radius={0}/><span style={{font: `700 20px ${SANS}`, color: '#8A8A86'}}>{dropped ? 'Running…' : 'Drop prompt'}</span>
      </div>
      {t >= T.sticker && !dropped && (
        <div style={{position: 'absolute', left: lerp(220, 590 - 160, fl), top: lerp(760, 1250 - 60, fl), transform: `rotate(${lerp(-6, 0, fl)}deg) scale(${sIn * lerp(1, 0.4, fl)})`, transformOrigin: 'left top'}}>
          <PromptCard n="01" w={640} title="Install everything" text="Install Remotion, HyperFrames, FFmpeg, Whisper and yt-dlp, then test each one."/>
        </div>
      )}
      <RingPulse t={t} at={T.drop} x={590} y={1250} r0={130} r1={330}/>
      {dropped && (
        <div style={{position: 'absolute', left: X0, top: 1420, width: CW, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 14}}>
          {TOOLS.map((tool, i) => {
            const p = prog(t, T.drop + 0.05, 0.5 + i * 0.04, Easing.out(Easing.cubic));
            return (
              <div key={tool.k} style={{...panel, borderRadius: 20, padding: '14px 10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
                <div style={{height: 56, display: 'grid', placeItems: 'center'}}><ToolMark k={tool.k} size={tool.k === 'ytdlp' ? 62 : 52}/></div>
                <div style={{width: '100%', height: 10, borderRadius: 5, background: C.line}}><div style={{height: 10, width: `${p * 100}%`, borderRadius: 5, background: p >= 1 ? C.green : C.blue}}/></div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
};

// ---------- 06 taste moodboard ----------
// T: {at, pins[5], tape, strings, prompt}
const PINS = [[320, 840], [590, 820], [860, 845], [455, 1120], [725, 1130]];
const PSTYLE = ['futuristic', 'collage', 'motion', 'cinematic', 'raw'];
export const StopMood = ({t, T, env}) => {
  const linkN = PINS.filter((_, i) => t >= T.strings + i * 0.1 + 0.3).length;
  return (
    <>
      <div style={{position: 'absolute', left: X0, top: 660, width: CW, height: 640, borderRadius: 34, background: '#EFE2CB', border: '2px solid #D9C6A4', boxShadow: '0 22px 60px rgba(0,0,0,.10)', overflow: 'hidden',
        backgroundImage: 'radial-gradient(rgba(120,90,50,.18) 1.5px, transparent 1.5px)', backgroundSize: '22px 22px', ...enter(t, T.at, 0.35, 20)}}>
        <span style={{position: 'absolute', left: 24, top: 18, font: `800 20px ${MONO}`, letterSpacing: 4, color: '#9A7A4A'}}>MY TASTE</span>
      </div>
      {t < T.pins[0] + 0.2 && t >= T.at + 0.3 && (
        <div style={{position: 'absolute', left: 590, top: 980, transform: `translate(-50%, -50%) scale(${pop(t, T.at + 0.3, 0.35)})`, opacity: 1 - prog(t, T.pins[0], 0.2), padding: '20px 36px', borderRadius: 24,
          background: 'white', border: `2px dashed #C9B68F`, font: `800 40px ${SANS}`, color: '#9A7A4A', whiteSpace: 'nowrap'}}>Taste: <span style={{font: `italic 400 52px ${SERIF}`}}>unknown?</span></div>
      )}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {PINS.map(([x, y], i) => {
          const p = prog(t, T.strings + i * 0.1, 0.35, Easing.inOut(Easing.cubic));
          return t >= T.strings + i * 0.1 && <line key={i} x1={x} y1={y - 112} x2={lerp(x, 590, p)} y2={lerp(y - 112, 1400, p)} stroke={C.red} strokeWidth={4}/>;
        })}
      </svg>
      {PINS.map(([x, y], i) => {
        const at = T.pins[i];
        if (t < at) return null;
        const d = prog(t, at, 0.35, Easing.out(Easing.back(1.4)));
        const rot = [-6, 4, -3, 5, -4][i];
        return (
          <div key={i} style={{position: 'absolute', left: x - 90, top: y - 110 - (1 - d) * 300, width: 180, height: 220, background: 'white', borderRadius: 6, boxShadow: '0 12px 24px rgba(0,0,0,.18)',
            transform: `rotate(${rot * d}deg)`, padding: 12, boxSizing: 'border-box'}}>
            <div style={{width: 156, height: 156, overflow: 'hidden', borderRadius: 4}}><Footage t={t + i} style={PSTYLE[i]} w={156} h={156} env={env}/></div>
            <span style={{position: 'absolute', left: 78, top: -10, width: 24, height: 24, borderRadius: 12, background: C.red, boxShadow: '0 3px 6px rgba(0,0,0,.3)'}}/>
            {t >= T.tape + i * 0.05 && [[-14, -6, -35], [140, -6, 35]].map(([tx, ty, r], k) => <span key={k} style={{position: 'absolute', left: tx, top: ty, width: 60, height: 22, background: 'rgba(59,114,229,.45)',
              transform: `rotate(${r}deg) scale(${pop(t, T.tape + i * 0.05, 0.25)})`}}/>)}
          </div>
        );
      })}
      {t >= T.prompt && (
        <div style={{position: 'absolute', left: X0, top: 1380, ...enter(t, T.prompt, 0.3, 16)}}>
          <PromptCard n="02" w={CW} title={`Learn my taste · ${linkN} links`} text="Study these reference videos for pacing, captions, color and motion…"/>
        </div>
      )}
    </>
  );
};

// ---------- 07 the key line: code editor + diff ----------
// T: {at, star, hl, diff, strike}
const CODE = ['# Learn my taste', 'Study these 5 videos: pacing,', 'captions, color and motion.', 'Make it inspired by them, not a copy.', 'Keep my face, my voice, my brand.'];
export const StopKey = ({t, T}) => {
  const band = prog(t, T.hl, 0.45, Easing.inOut(Easing.quad));
  const dim = prog(t, T.hl, 0.4);
  const diff = prog(t, T.diff, 0.3);
  const lineH = 70;
  return (
    <div style={{position: 'absolute', left: X0, top: 660, width: CW, height: 760, ...panel, borderRadius: 30, overflow: 'hidden', ...enter(t, T.at, 0.35, 20)}}>
      <div style={{height: 66, display: 'flex', alignItems: 'center', gap: 10, padding: '0 22px', background: '#FAFAF8', borderBottom: `2px solid ${C.line}`}}>
        <span style={{padding: '8px 16px', borderRadius: 10, background: 'white', border: `1.5px solid ${C.line}`, font: `700 22px ${MONO}`}}>prompt-02.md</span>
      </div>
      <div style={{position: 'relative', padding: '24px 0'}}>
        {CODE.map((ln, i) => {
          const key = i === 3;
          return (
            <React.Fragment key={i}>
              <div style={{position: 'relative', height: lineH, display: 'flex', alignItems: 'center', font: `${key ? 700 : 500} 28px ${MONO}`, color: key ? C.ink : `rgba(85,85,79,${1 - 0.5 * dim})`}}>
                {key && <span style={{position: 'absolute', left: 0, top: 6, bottom: 6, width: `${band * 100}%`, background: 'rgba(59,114,229,.16)', borderRight: band > 0 && band < 1 ? `4px solid ${C.blue}` : 'none'}}/>}
                <span style={{position: 'relative', width: 80, textAlign: 'right', paddingRight: 22, color: '#B5B5B0'}}>{i + 1}</span>
                <span style={{position: 'relative', width: 34, color: '#F2C14E', fontSize: 30}}>{key && t >= T.star ? <span style={{display: 'inline-block', transform: `scale(${pop(t, T.star, 0.3)})`}}>★</span> : ''}</span>
                <span style={{position: 'relative'}}>{ln}</span>
              </div>
              {key && diff > 0 && (
                <div style={{height: lineH * 2 * diff, overflow: 'hidden'}}>
                  <div style={{height: lineH, display: 'flex', alignItems: 'center', background: '#FDECEA', font: `600 28px ${MONO}`, color: C.red, opacity: 1 - 0.4 * prog(t, T.strike, 0.2)}}>
                    <span style={{width: 114, textAlign: 'center'}}>−</span><span style={{textDecoration: t >= T.strike ? 'line-through' : 'none'}}>make it a copy</span>
                  </div>
                  <div style={{height: lineH, display: 'flex', alignItems: 'center', background: '#E5F6EC', font: `700 28px ${MONO}`, color: C.green}}>
                    <span style={{width: 114, textAlign: 'center'}}>+</span>make it inspired by them
                  </div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

// ---------- 08 stand out: phone lineup + magnifier ----------
// T: {at, scan, ours, dim}
export const StopLineup = ({t, T, env, ours = 3}) => {
  const W = 150, H = 266;
  const xs = Array.from({length: 5}, (_, i) => X0 + W / 2 + i * 172.5);
  const sc = prog(t, T.scan, T.ours - T.scan, Easing.inOut(Easing.cubic));
  const mx = lerp(xs[0] - 60, xs[ours], sc), my = 1030;
  const rise = prog(t, T.ours, 0.4, Easing.out(Easing.back(1.4)));
  const dim = prog(t, T.dim, 0.35);
  return (
    <>
      {xs.map((x, i) => {
        const me = i === ours;
        return (
          <div key={i} style={{position: 'absolute', left: x - W / 2 - 6, top: 1050 - H / 2 - 6, width: W + 12, height: H + 12, borderRadius: 26, background: '#0E0E0E', padding: 6, boxSizing: 'border-box', zIndex: me ? 3 : 1,
            transform: `scale(${pop(t, T.at + i * 0.06, 0.3) * (me ? 1 + 0.25 * rise : 1 - 0.05 * dim)}) translateY(${me ? -50 * rise : 0}px)`, opacity: me ? 1 : 1 - 0.4 * dim,
            boxShadow: me && rise > 0 ? `0 0 ${50 * rise}px rgba(59,114,229,${0.6 * rise})` : 'none'}}>
            <div style={{width: W, height: H, borderRadius: 20, overflow: 'hidden', border: me && rise > 0 ? `3px solid ${C.blue}` : 'none', boxSizing: 'border-box'}}>
              {me ? <Footage t={t} style="collage" w={W} h={H} env={env}/> : <TemplateCard w={W} h={H} t={t}/>}
            </div>
            {!me && dim > 0.5 && <span style={{position: 'absolute', left: '50%', bottom: -50, transform: 'translateX(-50%)', font: `800 24px ${SANS}`, color: '#A5A5A0'}}>same</span>}
            {me && rise > 0.5 && <span style={{position: 'absolute', left: '50%', bottom: -56, transform: 'translateX(-50%)', padding: '6px 16px', borderRadius: 999, background: C.blue, color: 'white', font: `800 22px ${SANS}`, whiteSpace: 'nowrap'}}>yours</span>}
          </div>
        );
      })}
      {t >= T.scan && (
        <div style={{position: 'absolute', left: mx - 110, top: my - 110, width: 220, height: 220, zIndex: 4, opacity: 1 - prog(t, T.ours + 0.3, 0.3)}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 110, border: `12px solid ${C.ink}`, background: 'rgba(255,255,255,.12)', boxSizing: 'border-box'}}/>
          <div style={{position: 'absolute', left: 175, top: 175, width: 34, height: 110, borderRadius: 17, background: C.ink, transform: 'rotate(-45deg)', transformOrigin: 'top center'}}/>
        </div>
      )}
    </>
  );
};

// ---------- 09 film & drop: viewfinder → file → Raw Footage ----------
// T: {at, rec, shrink, drop, prompt, send}
export const StopFilm = ({t, T, env}) => {
  const sh = prog(t, T.shrink, 0.35, Easing.inOut(Easing.cubic));
  const fall = prog(t, T.shrink + 0.35, T.drop - T.shrink - 0.35, Easing.in(Easing.quad));
  const F = {x: lerp(X0, 380 - 140, sh), y: lerp(660, 900, sh), w: lerp(CW, 280, sh), h: lerp(620, 90, sh)};
  const fy = F.y + fall * (1380 - F.y);
  const landed = t >= T.drop;
  const rec = t >= T.rec;
  return (
    <>
      {!landed && (
        <div style={{position: 'absolute', left: F.x, top: fy, width: F.w, height: F.h, borderRadius: lerp(28, 20, sh), overflow: 'hidden', background: '#111', border: sh > 0.5 ? `3px solid ${C.blue}` : 'none',
          boxSizing: 'border-box', transform: `scale(${1 - 0.4 * fall})`, ...(t < T.shrink ? enter(t, T.at, 0.35, 20) : {})}}>
          {sh < 0.7 ? (
            <div style={{position: 'absolute', inset: 0, opacity: 1 - sh / 0.7}}>
              <Footage t={t} style="raw" w={CW} h={620} env={env}/>
              {[[20, 20, 1, 1], [CW - 20, 20, -1, 1], [20, 600, 1, -1], [CW - 20, 600, -1, -1]].map(([x, y, dx, dy], i) => (
                <svg key={i} width={1} height={1} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}><path d={`M0 ${dy * 60}V0H${dx * 60}`} fill="none" stroke="white" strokeWidth={6}/></svg>
              ))}
              <div style={{position: 'absolute', left: CW / 2 - 170, top: 160, width: 340, height: 340, border: '3px solid #F2C14E', borderRadius: 10}}/>
              {rec && <div style={{position: 'absolute', left: 40, top: 40, display: 'flex', alignItems: 'center', gap: 10, font: `800 28px ${MONO}`, color: 'white'}}>
                <span style={{width: 20, height: 20, borderRadius: 10, background: C.red, opacity: Math.floor(t * 3) % 2 ? 0.4 : 1}}/>REC 00:0{Math.min(9, Math.floor((t - T.rec) * 2))}</div>}
            </div>
          ) : (
            <div style={{position: 'absolute', inset: 0, background: 'white', display: 'flex', alignItems: 'center', gap: 12, padding: '0 14px', opacity: (sh - 0.7) / 0.3}}>
              <span style={{width: 56, height: 44, borderRadius: 8, background: C.ink, color: 'white', display: 'grid', placeItems: 'center', fontSize: 18}}>▶</span>
              <span style={{font: `700 24px ${SANS}`, color: C.ink}}>clip_001.mp4</span>
            </div>
          )}
        </div>
      )}
      <div style={{position: 'absolute', left: 380 - 130, top: 1360, width: 260, textAlign: 'center', opacity: prog(t, T.shrink - 0.2, 0.3)}}>
        <div style={{display: 'flex', justifyContent: 'center', transform: `scale(${landed ? 1 + 0.1 * Math.sin(Math.PI * prog(t, T.drop, 0.35)) : 1})`}}><FolderIcon size={220} glyph="▶" open={landed ? 1 - prog(t, T.drop + 0.2, 0.3) : fall > 0.6 ? 1 : 0}/></div>
        <div style={{font: `800 30px ${SANS}`, marginTop: 8}}>Raw Footage</div>
      </div>
      <RingPulse t={t} at={T.drop} x={380} y={1450} r0={100} r1={250}/>
      {t >= T.prompt && (
        <div style={{position: 'absolute', left: 600, top: 1350, ...enter(t, T.prompt, 0.3, 16)}}>
          <PromptCard n="03" w={410} title="Edit" sent={prog(t, T.send, 0.2)} text="Cut dead air, add captions + music, lay it out for review."/>
        </div>
      )}
      <RingPulse t={t} at={T.send} x={805} y={1440}/>
    </>
  );
};

// ---------- 10 Claude edits: exploded layer stack ----------
// T: {at, video, cuts, captions, music, collapse, ready}
export const StopLayers = ({t, T, env}) => {
  const col = prog(t, T.collapse, 0.45, Easing.inOut(Easing.cubic));
  const L = [{k: 'video', at: T.video, label: 'Video'}, {k: 'cuts', at: T.cuts, label: 'Cuts'}, {k: 'captions', at: T.captions, label: 'Captions'}, {k: 'music', at: T.music, label: 'Music'}];
  const W = 620, H = 350;
  const ready = t >= T.ready;
  return (
    <div style={{position: 'absolute', left: 590, top: 1060, width: 0, height: 0, perspective: 2200}}>
      {L.map((ly, i) => {
        if (t < ly.at) return null;
        const inP = prog(t, ly.at, 0.4, Easing.out(Easing.cubic));
        const z = i * 120 * (1 - col);
        const content = ly.k === 'video' ? <Footage t={t} style="raw" w={W} h={H} env={env}/>
          : ly.k === 'cuts' ? (
            <div style={{display: 'flex', alignItems: 'center', gap: 5, height: '100%', padding: '0 26px'}}>
              {Array.from({length: 34}, (_, k) => { const gap = k === 9 || k === 10 || k === 22; const c2 = prog(t, ly.at + 0.3, 0.4); return <span key={k} style={{width: gap ? 12 * (1 - c2) : 12, height: gap ? 20 : 40 + 70 * Math.abs(Math.sin(k * 1.1)), borderRadius: 5, background: gap ? C.red : C.blue, opacity: gap ? 1 - c2 : 1}}/>; })}
            </div>
          ) : ly.k === 'captions' ? (
            <div style={{height: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 12, paddingBottom: 40}}>
              {['Cut', 'the', 'silence.'].map((w, k) => <span key={w} style={{padding: '10px 18px', borderRadius: 12, background: k === 2 ? C.blue : 'white', color: k === 2 ? 'white' : C.ink, border: `2px solid ${k === 2 ? C.blue : C.edge}`, font: k === 1 ? `italic 400 40px ${SERIF}` : `800 32px ${SANS}`}}>{w}</span>)}
            </div>
          ) : (
            <div style={{height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, background: 'linear-gradient(90deg, #3B72E5, #6A97F2)'}}>
              {['♪', '♫', '♪', '♫'].map((n2, k) => <span key={k} style={{font: `900 56px ${SANS}`, color: 'white', transform: `translateY(${Math.sin(t * 5 + k) * 10}px)`}}>{n2}</span>)}
            </div>
          );
        const bg = ly.k === 'video' ? '#111' : ly.k === 'music' ? C.blue : 'rgba(255,255,255,.94)';
        return (
          <div key={ly.k} style={{position: 'absolute', left: -W / 2, top: -H / 2, width: W, height: H, borderRadius: 24, overflow: 'hidden', background: bg, border: `3px solid ${C.blue}`, boxSizing: 'border-box',
            opacity: col > 0.6 && i > 0 ? 1 - (col - 0.6) / 0.4 : inP,
            transform: `rotateX(${55 * (1 - col)}deg) rotateZ(${-38 * (1 - col)}deg) translateZ(${z}px) translateX(${(1 - inP) * 700}px)`,
            boxShadow: '0 30px 60px rgba(0,0,0,.18)'}}>
            {content}
            <span style={{position: 'absolute', left: 16, top: 14, padding: '6px 14px', borderRadius: 10, background: 'white', border: `2px solid ${C.edge}`, font: `800 22px ${SANS}`, color: C.ink, opacity: 1 - col}}>{ly.label}</span>
          </div>
        );
      })}
      {ready && (
        <div style={{position: 'absolute', left: -230, top: H / 2 + 50, width: 460, padding: '16px 0', textAlign: 'center', borderRadius: 999, ...panel, borderColor: '#BFE6CE', font: `800 32px ${SANS}`,
          transform: `scale(${pop(t, T.ready, 0.35)})`}}>✓ Ready for your review</div>
      )}
    </div>
  );
};

// ---------- 11 feedback: voice note → hook grows ----------
// T: {at, off, rec, send, fix}
export const StopVoice = ({t, T, env}) => {
  const fx = prog(t, T.fix, 0.45, Easing.out(Easing.back(1.6)));
  const recOn = t >= T.rec && t < T.send;
  const sent = t >= T.send;
  const bars = 26;
  const wave = (k) => {
    const f = sent ? Math.round(T.send * 30) - (bars - 1 - k) : Math.round(t * 30) - (bars - 1 - k);
    return f < Math.round(T.rec * 30) ? 0.05 : env[f] || 0;
  };
  return (
    <>
      <div style={{position: 'absolute', left: X0, top: 660, width: 400, height: 711, ...panel, borderRadius: 36, overflow: 'hidden', borderColor: t >= T.fix ? C.blue : C.edge, ...enter(t, T.at, 0.35, 20)}}>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #FFFFFF, #EEF3FE)'}}/>
        <div style={{position: 'absolute', left: 0, right: 0, top: lerp(110, 80, fx), textAlign: 'center'}}>
          <span style={{position: 'relative', display: 'inline-block', padding: '6px 12px', font: `900 ${lerp(34, 84, fx)}px/1 ${SANS}`, letterSpacing: -1, color: C.ink}}>
            THE HOOK
            {t >= T.off && t < T.fix && <span style={{position: 'absolute', inset: -8, border: `3px dashed ${C.red}`, borderRadius: 10}}/>}
          </span>
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 400}}><Head t={t} x={200} y={260} size={360}/></div>
      </div>
      <div style={{position: 'absolute', left: 600, top: 700, width: 410}}>
        {t >= T.rec - 0.2 && (
          <div style={{height: 120, borderRadius: sent ? '40px 40px 10px 40px' : 30, background: sent ? C.blue : C.soft, border: `2px solid ${sent ? C.blue : C.line}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 20px',
            boxSizing: 'border-box', ...enter(t, T.rec - 0.2, 0.25, 12)}}>
            <span style={{width: 64, height: 64, borderRadius: 32, flex: 'none', background: sent ? 'white' : C.red, color: sent ? C.blue : 'white', display: 'grid', placeItems: 'center', font: `900 26px ${SANS}`,
              transform: `scale(${recOn ? 1 + 0.08 * Math.sin(t * 12) : 1})`}}>{sent ? '▶' : '🎙'}</span>
            <div style={{flex: 1, display: 'flex', alignItems: 'center', gap: 4, height: 90}}>{Array.from({length: bars}, (_, k) => <span key={k} style={{flex: 1, height: 8 + wave(k) * 80, borderRadius: 3, background: sent ? 'white' : C.blue}}/>)}</div>
          </div>
        )}
        {sent && <div style={{marginTop: 10, textAlign: 'right', font: `italic 400 34px ${SERIF}`, color: '#55554F', ...enter(t, T.send + 0.05, 0.25, 8)}}>“make the hook bigger”</div>}
        {t >= T.fix && (
          <div style={{marginTop: 26, display: 'flex', gap: 12, alignItems: 'flex-start', ...enter(t, T.fix, 0.25, 10)}}>
            <span style={{width: 56, height: 56, borderRadius: 28, background: 'white', border: `2px solid ${C.edge}`, display: 'grid', placeItems: 'center', flex: 'none'}}><Logo src={LOGOS.claude} size={34} radius={0}/></span>
            <div style={{padding: '16px 20px', borderRadius: '8px 26px 26px 26px', background: 'white', border: `2px solid ${C.edge}`, font: `700 27px/1.3 ${SANS}`}}>Fixed. Hook <span style={{color: C.blue}}>+140%</span> ✓</div>
          </div>
        )}
      </div>
      <Sparkles t={t} at={T.fix + 0.05} x={X0 + 200} y={740} n={6} spread={160}/>
    </>
  );
};

// ---------- overview: the whole line ----------
// T: {at, checks, end}
export const Overview = ({t, T, stops, env}) => {
  if (t < T.at) return null;
  const inP = prog(t, T.at, 0.4);
  const n = stops.length;
  const gap = 1080 / (n - 1);
  const y0 = 500;
  const stepT = (T.end - T.checks) / (n - 1);
  const drawn = prog(t, T.checks, T.end - T.checks, Easing.linear);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: inP}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={170} x2={170} y1={y0} y2={y0 + gap * (n - 1)} stroke={C.line} strokeWidth={14} strokeLinecap="round"/>
        <line x1={170} x2={170} y1={y0} y2={y0 + gap * (n - 1) * drawn} stroke={C.blue} strokeWidth={14} strokeLinecap="round"/>
      </svg>
      {stops.map((s, i) => {
        const at = T.checks + i * stepT;
        const ok = t >= at;
        const y = y0 + i * gap;
        const end = i === n - 1;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: 170 - (end ? 34 : 24), top: y - (end ? 34 : 24), width: end ? 68 : 48, height: end ? 68 : 48, borderRadius: 34, boxSizing: 'border-box', background: ok ? C.blue : 'white',
              border: `8px solid ${ok ? C.blue : '#C9C9C4'}`, transform: `scale(${ok ? pop(t, at, 0.3) : 1})`, display: 'grid', placeItems: 'center', color: 'white', font: `900 ${end ? 28 : 18}px ${SANS}`}}>{ok ? '✓' : ''}</div>
            <span style={{position: 'absolute', left: 230, top: y - 22, font: `${end || i === 0 ? 800 : 700} ${end || i === 0 ? 34 : 28}px ${SANS}`, color: ok ? C.ink : '#A5A5A0', whiteSpace: 'nowrap'}}>
              {i === 0 ? 'Start · empty folder' : end ? 'Finished reel' : s.name}</span>
          </React.Fragment>
        );
      })}
      {t >= T.end && (
        <div style={{position: 'absolute', left: 760, top: 1060, width: 250, height: 444, borderRadius: 32, background: '#0E0E0E', padding: 8, boxSizing: 'border-box', transform: `scale(${pop(t, T.end, 0.4)}) rotate(4deg)`,
          boxShadow: '0 24px 60px rgba(59,114,229,.35)'}}>
          <div style={{width: 234, height: 428, borderRadius: 24, overflow: 'hidden'}}><Footage t={t} style="motion" w={234} h={428} env={env}/></div>
        </div>
      )}
      <Sparkles t={t} at={T.end + 0.05} x={885} y={1060} n={7} spread={180}/>
    </div>
  );
};

// ---------- tools do the cutting / your taste does the rest ----------
// T: {at, cut, taste}
export const SplitTaste = ({t, T}) => {
  const ta = prog(t, T.taste, 0.45, Easing.inOut(Easing.cubic));
  const cut = prog(t, T.cut, 0.45, Easing.inOut(Easing.cubic));
  const lw = lerp(450, 300, ta), rw = lerp(450, 600, ta);
  return (
    <>
      <div style={{position: 'absolute', left: 60, top: 500, width: lw, height: 1130, ...panel, borderRadius: 40, overflow: 'hidden', opacity: 1 - 0.35 * ta, ...enter(t, T.at, 0.35, 20)}}>
        <div style={{padding: '30px 30px 0', font: `800 22px ${MONO}`, letterSpacing: 5, color: '#8A8A86'}}>TOOLS</div>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, marginTop: 30}}>
          {TOOLS.map((tool, i) => <div key={tool.k} style={{height: 110, display: 'grid', placeItems: 'center', transform: `scale(${pop(t, T.at + 0.1 + i * 0.06, 0.3)})`}}><ToolMark k={tool.k} size={tool.k === 'ytdlp' ? 100 : 90}/></div>)}
        </div>
        {t >= T.cut && <svg width={lw} height={1130} style={{position: 'absolute', left: 0, top: 0}}><line x1={0} y1={600} x2={lw * cut} y2={600} stroke={C.ink} strokeWidth={4} strokeDasharray="14 10"/></svg>}
        {t >= T.cut && cut < 1 && <span style={{position: 'absolute', left: lw * cut - 30, top: 560, font: `900 64px ${SANS}`, transform: `rotate(${Math.sin(t * 40) * 15}deg)`}}>✂</span>}
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 34, textAlign: 'center', font: `800 30px ${SANS}`, color: '#55554F'}}>do the cutting</div>
      </div>
      <div style={{position: 'absolute', left: 60 + lw + 20, top: 500, width: rw - 20 + 50, height: 1130, ...panel, borderRadius: 40, overflow: 'hidden', borderColor: ta > 0.5 ? C.blue : C.edge,
        boxShadow: ta > 0.5 ? '0 0 0 12px rgba(59,114,229,.12), 0 22px 60px rgba(0,0,0,.1)' : panel.boxShadow, ...enter(t, T.at + 0.1, 0.35, 20)}}>
        <div style={{padding: '30px 30px 0', font: `800 22px ${MONO}`, letterSpacing: 5, color: C.blue}}>YOUR TASTE</div>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26, marginTop: 40}}>
          <div style={{textAlign: 'center', lineHeight: 0.9}}><span style={{font: `800 90px ${SANS}`}}>Aa</span> <span style={{font: `italic 400 106px ${SERIF}`, color: C.blue}}>Aa</span></div>
          <div style={{display: 'flex', gap: 14}}>{['#3B72E5', '#1F3FA8', '#8FB0F2', '#F2C14E', C.ink].map((s) => <span key={s} style={{width: 60, height: 60, borderRadius: 30, background: s, border: `2px solid ${C.edge}`}}/>)}</div>
          <svg width={260} height={160} viewBox="0 0 260 160"><path d="M10 150 C 120 150, 130 10, 250 10" fill="none" stroke={C.blue} strokeWidth="8" strokeLinecap="round"/><path d="M10 154H250M10 154V4" stroke={C.edge} strokeWidth="3"/></svg>
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 34, textAlign: 'center', font: `italic 400 44px ${SERIF}`, color: C.blue}}>does the rest</div>
      </div>
      <Sparkles t={t} at={T.taste + 0.05} x={60 + lw + 20 + (rw + 30) / 2} y={560} n={7} spread={220}/>
    </>
  );
};
