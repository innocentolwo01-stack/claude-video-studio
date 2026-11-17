// UI set v5 — shared setup pieces + version A ("60-Second Speedrun") for Projects/Free-Course-2026-10-31.
import React from 'react';
import {Easing, Img, staticFile} from 'remotion';
import {C, SANS, SERIF, MONO, prog, pop, enter, lerp, clamp, Head, CheckDot, Spinner} from './kit.jsx';
import {Logo} from './components.jsx';
import {Footage} from './ui-v3.jsx';
import {RingPulse, Sparkles} from './cta-v3.jsx';

export const panel = {background: 'white', border: `2px solid ${C.edge}`, borderRadius: 26, boxShadow: '0 22px 60px rgba(0,0,0,.10)', boxSizing: 'border-box', fontFamily: SANS, color: C.ink};
const rnd = (k) => { const s = Math.sin(k * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

// ---------- shared: logos, tools, icons ----------
export const LOGOS = {claude: 'logos/claude.webp', remotion: 'logos/remotion.png', hyperframes: 'logos/hyperframes.svg', ffmpeg: 'logos/ffmpeg-mark.svg',
  whisper: 'logos/openai-mark.svg', ytdlp: 'logos/yt-dlp-mark.svg', instagram: 'logos/instagram.png'};
export const TOOLS = [
  {k: 'remotion', name: 'Remotion', role: 'Builds the video'},
  {k: 'hyperframes', name: 'HyperFrames', role: 'Motion graphics'},
  {k: 'ffmpeg', name: 'FFmpeg', role: 'Cuts + exports'},
  {k: 'whisper', name: 'Whisper', role: 'Captions'},
  {k: 'ytdlp', name: 'yt-dlp', role: 'Downloads references'},
];
export const ToolMark = ({k, size = 100}) => (k === 'ytdlp'
  ? <Img src={staticFile(LOGOS.ytdlp)} style={{width: size * 1.3, height: size * 0.39, objectFit: 'contain'}}/>
  : <Logo src={LOGOS[k]} size={size} radius={0}/>);

export const FolderIcon = ({size = 160, open = 0, glyph, tint = C.blue}) => (
  <svg width={size} height={size * 0.82} viewBox="0 0 160 131" style={{overflow: 'visible', display: 'block'}}>
    <path d="M10 22 Q10 10 22 10 H62 Q68 10 72 15 L80 25 H138 Q150 25 150 37 V112 Q150 124 138 124 H22 Q10 124 10 112 Z" fill="#2F62D0"/>
    <rect x="24" y={34 - 10 * open} width="112" height="26" rx="4" fill="white" opacity={open > 0 ? 0.9 : 0}/>
    <g transform={`translate(10 124) skewX(${-14 * open}) scale(1 ${1 - 0.14 * open}) translate(-10 -124)`}>
      <path d="M10 46 Q10 36 22 36 H138 Q150 36 150 46 V112 Q150 124 138 124 H22 Q10 124 10 112 Z" fill={tint}/>
      <path d="M10 46 Q10 36 22 36 H138 Q150 36 150 46 V54 H10 Z" fill="white" opacity="0.18"/>
      {glyph && <text x="80" y="100" textAnchor="middle" fontFamily="Manrope" fontWeight="800" fontSize="40" fill="white">{glyph}</text>}
    </g>
  </svg>
);

// Desktop window. Tabs have fixed 120 px slots starting 110 px from the left: tabCenter() gives click targets.
export const tabCenter = (x, y, i) => [x + 110 + i * 130 + 60, y + 33];
export const Win = ({x, y, w, h, title, tabs, active = -1, children, style}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...panel, borderRadius: 26, overflow: 'hidden', ...style}}>
    <div style={{position: 'relative', height: 66, borderBottom: `2px solid ${C.line}`, background: '#FAFAF8'}}>
      {['#FF5F57', '#FEBC2E', '#28C840'].map((c2, i) => <span key={c2} style={{position: 'absolute', left: 24 + i * 24, top: 26, width: 14, height: 14, borderRadius: 7, background: c2}}/>)}
      {tabs ? tabs.map((tb, i) => (
        <span key={tb} style={{position: 'absolute', left: 110 + i * 130, top: 13, width: 120, height: 40, borderRadius: 12, display: 'grid', placeItems: 'center', boxSizing: 'border-box',
          font: `700 22px ${SANS}`, background: i === active ? '#EAF1FF' : 'transparent', color: i === active ? C.blue : '#6B6B66', border: `1.5px solid ${i === active ? '#BBD0FA' : 'transparent'}`}}>{tb}</span>
      )) : <span style={{position: 'absolute', left: 110, top: 19, font: `700 22px ${SANS}`, color: '#55554F'}}>{title}</span>}
    </div>
    <div style={{position: 'relative', width: '100%', height: h - 66}}>{children}</div>
  </div>
);

export const PromptCard = ({n, title, text, w = 760, sent = 0}) => (
  <div style={{width: w, ...panel, borderRadius: 24, padding: '22px 26px', borderColor: sent > 0 ? C.blue : C.edge, boxShadow: sent > 0 ? `0 0 0 ${8 * sent}px rgba(59,114,229,.15), ${panel.boxShadow}` : panel.boxShadow}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
      <span style={{padding: '6px 12px', borderRadius: 8, background: C.blue, color: 'white', font: `800 20px ${MONO}`}}>PROMPT {n}</span>
      <span style={{font: `800 28px ${SANS}`}}>{title}</span>
      {sent > 0.5 && <span style={{marginLeft: 'auto', font: `800 22px ${SANS}`, color: C.green}}>✓ Sent</span>}
    </div>
    <div style={{font: `500 23px/1.45 ${SANS}`, color: '#55554F', marginTop: 12}}>{text}</div>
  </div>
);

export const Kbd = ({k, on = 0}) => (
  <span style={{display: 'inline-grid', placeItems: 'center', minWidth: 70, height: 70, padding: '0 14px', borderRadius: 16, boxSizing: 'border-box', font: `800 30px ${SANS}`,
    background: on ? C.blue : 'white', color: on ? 'white' : C.ink, border: `2px solid ${on ? C.blue : C.edge}`, boxShadow: `0 ${8 - 6 * on}px 0 ${on ? '#1F3FA8' : '#D9D9D5'}`, transform: `translateY(${6 * on}px)`}}>{k}</span>
);

// ---------- A: footer HUD, level ribbon, achievement ----------
export const LEVELS = [
  {n: 1, name: 'Workspace', from: 6.78, to: 24.28},
  {n: 2, name: 'Tools', from: 24.96, to: 40.2},
  {n: 3, name: 'Taste', from: 40.69, to: 54.26},
  {n: 4, name: 'First edit', from: 54.83, to: 68.87},
];
export const HUD_POS = [147, 1755];
export const CountdownHUD = ({t, at, start, end, outAt, dark = false, levels = LEVELS}) => {
  if (t < at) return null;
  const inP = prog(t, at, 0.4);
  const o = inP * (1 - (outAt !== undefined ? prog(t, outAt, 0.4) : 0));
  if (o <= 0) return null;
  const rem = t < start ? 60 : Math.max(0, 60 - ((t - start) * 60) / (end - start));
  const done = t >= end;
  const li = levels.reduce((a, l, i) => (t >= l.from ? i : a), -1);
  const lvl = levels[Math.max(0, li)];
  const hand = done ? 0 : (t - start) * 140;
  return (
    <div style={{position: 'absolute', left: 90, top: 1700, width: 900, height: 110, borderRadius: 55, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 20, padding: '0 30px 0 16px',
      background: dark ? '#1B1B1B' : 'white', border: `2px solid ${done ? C.green : dark ? '#2E2E2E' : C.edge}`, boxShadow: done ? '0 0 0 8px rgba(34,165,91,.15), 0 18px 44px rgba(0,0,0,.12)' : '0 18px 44px rgba(0,0,0,.12)',
      opacity: o, transform: `translateY(${(1 - inP) * 60}px) scale(${done ? 1 + 0.03 * Math.sin(Math.PI * prog(t, end, 0.4)) : 1})`}}>
      <span style={{width: 78, height: 78, borderRadius: 39, background: done ? C.green : C.blue, display: 'grid', placeItems: 'center', flex: 'none'}}>
        {done ? <span style={{color: 'white', font: `900 38px ${SANS}`}}>✓</span> : (
          <svg width={52} height={52} viewBox="0 0 52 52"><circle cx="26" cy="29" r="19" fill="none" stroke="white" strokeWidth="4.5"/><rect x="21" y="3" width="10" height="6" rx="2" fill="white"/>
            <line x1="26" y1="29" x2={26 + 13 * Math.sin((hand * Math.PI) / 180)} y2={29 - 13 * Math.cos((hand * Math.PI) / 180)} stroke="white" strokeWidth="4" strokeLinecap="round"/></svg>
        )}
      </span>
      <div style={{width: 160, flex: 'none'}}>
        <div style={{font: `800 40px ${MONO}`, color: done ? C.green : dark ? 'white' : C.ink, fontVariantNumeric: 'tabular-nums'}}>{done ? '0.0s' : `${rem.toFixed(1)}s`}</div>
        <div style={{font: `800 16px ${SANS}`, letterSpacing: 2, color: '#8A8A86'}}>{done ? 'COMPLETE' : 'SETUP TIMER'}</div>
      </div>
      <div style={{flex: 1}}>
        <div style={{font: `800 22px ${SANS}`, color: dark ? 'white' : C.ink, marginBottom: 10}}>{done ? 'All 4 levels cleared' : li < 0 ? 'Ready… set…' : `Level ${lvl.n} · ${lvl.name}`}</div>
        <div style={{display: 'flex', gap: 8}}>
          {levels.map((l, i) => {
            const p = clamp((t - l.from) / (l.to - l.from));
            return <span key={i} style={{flex: 1, height: 12, borderRadius: 6, background: dark ? '#2E2E2E' : C.line, overflow: 'hidden'}}><span style={{display: 'block', height: 12, width: `${p * 100}%`, background: t >= l.to ? C.green : C.blue, borderRadius: 6}}/></span>;
          })}
        </div>
      </div>
    </div>
  );
};

export const LevelBanner = ({t, at, n, name, y = 980}) => {
  const d = 1.0;
  if (t < at || t > at + d) return null;
  const a = prog(t, at, 0.25, Easing.out(Easing.cubic)), b = prog(t, at + d - 0.25, 0.25, Easing.in(Easing.cubic));
  return (
    <div style={{position: 'absolute', left: -40, right: -40, top: y - 95, height: 190, transform: 'rotate(-4deg)', clipPath: `inset(0 ${(1 - a) * 100}% 0 ${b * 100}%)`,
      background: `repeating-linear-gradient(115deg, ${C.blue} 0 46px, #4A7FEA 46px 92px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30, boxShadow: '0 24px 60px rgba(59,114,229,.35)'}}>
      <span style={{font: `800 30px ${MONO}`, color: 'rgba(255,255,255,.85)', letterSpacing: 6}}>LEVEL {n}</span>
      <span style={{font: `italic 400 110px ${SERIF}`, color: 'white', transform: `translateX(${(1 - a) * -80}px)`}}>{name}</span>
      <span style={{font: `900 60px ${SANS}`, color: '#FFE14D'}}>★</span>
    </div>
  );
};

export const Achievement = ({t, at, text, sub, hold = 1.3}) => {
  if (t < at || t > at + hold + 0.4) return null;
  const out = prog(t, at + hold, 0.4, Easing.in(Easing.cubic));
  return (
    <div style={{position: 'absolute', left: 540, top: 1585 + out * 130, transform: `translateX(-50%) scale(${pop(t, at, 0.35) * (1 - 0.5 * out)})`, opacity: 1 - out, display: 'flex', alignItems: 'center', gap: 16,
      padding: '12px 30px 12px 14px', borderRadius: 999, background: 'white', border: '2px solid #BFE6CE', boxShadow: '0 14px 34px rgba(0,0,0,.14)', whiteSpace: 'nowrap', fontFamily: SANS}}>
      <span style={{width: 58, height: 58, borderRadius: 29, background: '#FFF4DB', border: '2px solid #F2DCA4', display: 'grid', placeItems: 'center', fontSize: 30}}>🏆</span>
      <div><div style={{font: `800 26px ${SANS}`, color: C.ink}}>{text}</div><div style={{font: `700 19px ${SANS}`, color: C.green}}>{sub}</div></div>
    </div>
  );
};

// ---------- A hook: reels → $497 masterclass box → padlock → unlocked for free ----------
const Padlock = ({size = 150, open = 0}) => (
  <svg width={size} height={size * 1.2} viewBox="0 0 100 120" style={{overflow: 'visible'}}>
    <g transform={`translate(72 50) rotate(${-38 * open}) translate(-72 -50) translate(0 ${-16 * open})`}>
      <path d="M28 54 V36 Q28 12 50 12 Q72 12 72 36 V54" fill="none" stroke="#4A4A4A" strokeWidth="11" strokeLinecap="round"/>
    </g>
    <rect x="12" y="50" width="76" height="64" rx="16" fill={C.ink}/>
    <circle cx="50" cy="78" r="8" fill="white"/><rect x="47" y="80" width="6" height="18" rx="3" fill="white"/>
  </svg>
);
const REELS = ['raw', 'futuristic', 'collage', 'motion', 'cinematic', 'raw'];
const BOX = {x: 540, y: 1010, w: 620, h: 560};
// T: {reels, box, suck, lockDrop, lock, price, watch, unlock, free, out}
export const HookCourse = ({t, T, env}) => {
  const els = [];
  REELS.forEach((st, i) => {
    const at = T.reels + i * 0.12;
    if (t < at) return;
    const a = ((-150 + i * 60) * Math.PI) / 180;
    const ox = 540 + Math.cos(a) * 410, oy = 1080 + Math.sin(a) * 430 + Math.sin(t * 2 + i) * 10;
    const u = prog(t, T.suck + i * 0.05, 0.4, Easing.in(Easing.cubic));
    if (u >= 1) return;
    const x = lerp(ox, BOX.x, u), y = lerp(oy, BOX.y + 40, u), s = pop(t, at, 0.3) * lerp(1, 0.15, u);
    els.push(
      <div key={i} style={{position: 'absolute', left: x - 85, top: y - 150, width: 170, height: 300, borderRadius: 18, overflow: 'hidden', border: `3px solid ${C.edge}`, boxSizing: 'border-box',
        transform: `scale(${s}) rotate(${(i % 2 ? 4 : -4) * (1 - u) + u * 90}deg)`, boxShadow: '0 14px 30px rgba(0,0,0,.14)'}}>
        <Footage t={t + i} style={st} w={164} h={294} env={env}/>
        <span style={{position: 'absolute', right: 6, top: 6, width: 40, height: 40, borderRadius: 20, background: 'white', display: 'grid', placeItems: 'center', border: `2px solid ${C.edge}`}}><Logo src={LOGOS.claude} size={26} radius={0}/></span>
      </div>,
    );
  });
  const bIn = prog(t, T.box, 0.4, Easing.out(Easing.back(1.4)));
  const lid = prog(t, T.unlock, 0.5, Easing.inOut(Easing.cubic));
  const lockY = t < T.lock ? lerp(-500, 0, prog(t, T.lockDrop, T.lock - T.lockDrop, Easing.in(Easing.quad))) : 0;
  const fall = prog(t, T.unlock + 0.1, 0.6, Easing.in(Easing.cubic));
  const sw = t >= T.watch ? pop(t, T.watch, 0.35) : 0;
  const fly = prog(t, T.out, 0.33, Easing.inOut(Easing.cubic));
  const rows = ['The full setup', 'All 5 tools', 'Every prompt'];
  return (
    <>
      {els}
      {t >= T.box && (
        <div style={{position: 'absolute', left: BOX.x - BOX.w / 2, top: BOX.y - BOX.h / 2, width: BOX.w, height: BOX.h, ...panel, borderRadius: 34, overflow: 'hidden', transform: `scale(${bIn})`}}>
          <div style={{height: 170, background: C.ink, color: 'white', padding: '26px 34px', boxSizing: 'border-box', transform: `translateY(${-lid * 175}px)`}}>
            <div style={{font: `800 20px ${MONO}`, letterSpacing: 4, color: '#F2C14E'}}>MASTERCLASS</div>
            <div style={{font: `800 46px/1.1 ${SANS}`, marginTop: 8}}>AI Video Editing</div>
          </div>
          {lid > 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 170 * lid, background: 'linear-gradient(180deg, rgba(59,114,229,.25), rgba(59,114,229,0))'}}/>}
          <div style={{padding: '24px 34px', transform: `translateY(${-lid * 90}px)`}}>
            {rows.map((r, i) => {
              const un = t >= T.unlock + 0.15 + i * 0.1;
              return (
                <div key={r} style={{display: 'flex', alignItems: 'center', gap: 16, height: 74, font: `700 32px ${SANS}`, color: un ? C.ink : '#A5A5A0'}}>
                  {un ? <CheckDot size={40} s={pop(t, T.unlock + 0.15 + i * 0.1, 0.3)}/> : <span style={{fontSize: 30}}>🔒</span>}{r}
                </div>
              );
            })}
          </div>
          {t >= T.price && (
            <div style={{position: 'absolute', right: 28, bottom: 26, transform: `rotate(-8deg) scale(${pop(t, T.price, 0.35)})`, padding: '12px 26px', borderRadius: 14, background: '#FFE14D', border: '3px solid #E8C52A',
              font: `900 54px ${SANS}`, color: C.ink}}>
              <span style={{position: 'relative'}}>$497<span style={{position: 'absolute', left: -6, right: -6, top: '50%', height: 6, background: C.red, transform: `scaleX(${prog(t, T.free, 0.2)})`, transformOrigin: 'left'}}/></span>
            </div>
          )}
          {t >= T.free && (
            <div style={{position: 'absolute', left: 34, bottom: 30, transform: `rotate(-6deg) scale(${lerp(2, 1, prog(t, T.free, 0.22))})`, opacity: prog(t, T.free, 0.12), padding: '8px 26px', borderRadius: 14,
              border: `6px solid ${C.blue}`, color: C.blue, font: `900 64px ${SANS}`, letterSpacing: 4, background: 'rgba(255,255,255,.9)'}}>FREE</div>
          )}
        </div>
      )}
      {t >= T.lockDrop && fall < 1 && (
        <div style={{position: 'absolute', left: BOX.x - 75, top: BOX.y + 60 + lockY + fall * 700, transform: `scale(${t >= T.lock && t < T.lock + 0.12 ? 1.08 : 1}) rotate(${fall * 70}deg)`, opacity: 1 - fall}}>
          <Padlock size={150} open={prog(t, T.unlock, 0.15)}/>
        </div>
      )}
      <RingPulse t={t} at={T.lock} x={BOX.x} y={BOX.y + 160} r0={80} r1={260} color={C.ink}/>
      <RingPulse t={t} at={T.unlock} x={BOX.x} y={BOX.y + 160} r0={80} r1={380}/>
      <Sparkles t={t} at={T.unlock + 0.05} x={BOX.x} y={BOX.y - 200} n={7} spread={220}/>
      {sw > 0 && fly < 1 && (
        <div style={{position: 'absolute', left: lerp(860, HUD_POS[0], fly) - 90, top: lerp(650, HUD_POS[1], fly) - 90, width: 180, height: 180, borderRadius: 90, background: C.blue, display: 'grid', placeItems: 'center',
          transform: `scale(${sw * lerp(1, 0.4, fly)}) rotate(${Math.sin(t * 20) * 4 * (t < T.unlock ? 1 : 0)}deg)`, boxShadow: '0 16px 40px rgba(59,114,229,.45)', color: 'white', fontFamily: SANS}}>
          <div style={{textAlign: 'center'}}><div style={{font: `900 74px/1 ${SANS}`}}>60</div><div style={{font: `800 20px ${SANS}`, letterSpacing: 3}}>SECONDS</div></div>
        </div>
      )}
    </>
  );
};

// ---------- A L1: download the app, open Claude Code, not the browser ----------
const TILE = {x: 540, y: 860, s: 290};
const WIN1 = {x: 110, y: 560, w: 860, h: 760};
export const DL_TARGETS = {download: [540, 1190], open: [540, 1190], code: tabCenter(WIN1.x, WIN1.y, 2)};
// T: {at, dl, done, open, code, browser, cross}
export const DownloadOpen = ({t, T}) => {
  const g = prog(t, T.dl, T.done - T.dl, Easing.inOut(Easing.quad));
  const m = prog(t, T.open, 0.42, Easing.inOut(Easing.cubic));
  const installed = t >= T.done;
  const r = {x: lerp(TILE.x - TILE.s / 2, WIN1.x, m), y: lerp(TILE.y - TILE.s / 2, WIN1.y, m), w: lerp(TILE.s, WIN1.w, m), h: lerp(TILE.s, WIN1.h, m)};
  const br = t >= T.browser ? prog(t, T.browser, 0.35, Easing.out(Easing.cubic)) * (1 - prog(t, T.cross + 0.35, 0.3, Easing.in(Easing.cubic))) : 0;
  const crossed = t >= T.cross;
  return (
    <>
      {m < 1 && (
        <div style={{opacity: 1 - m, ...enter(t, T.at, 0.35, 20)}}>
          <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
            <circle cx={TILE.x} cy={TILE.y} r={205} fill="none" stroke={C.line} strokeWidth={14}/>
            <circle cx={TILE.x} cy={TILE.y} r={205} fill="none" stroke={installed ? C.green : C.blue} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={`${g} 1`} transform={`rotate(-90 ${TILE.x} ${TILE.y})`}/>
          </svg>
          <div style={{position: 'absolute', left: 0, right: 0, top: 1100, textAlign: 'center'}}>
            <div style={{font: `800 40px ${SANS}`}}>Claude for Desktop</div>
          </div>
          <div style={{position: 'absolute', left: 540 - 190, top: 1190 - 48, width: 380, height: 96, borderRadius: 48, display: 'grid', placeItems: 'center', boxSizing: 'border-box',
            background: installed ? C.blue : 'white', color: installed ? 'white' : C.ink, border: `3px solid ${installed ? C.blue : C.edge}`, font: `800 34px ${SANS}`,
            transform: `scale(${(t > T.dl - 0.04 && t < T.dl + 0.1) || (t > T.open - 0.04 && t < T.open + 0.1) ? 0.93 : 1})`, boxShadow: installed ? '0 12px 28px rgba(59,114,229,.35)' : 'none'}}>
            {installed ? 'Open' : t >= T.dl ? `Downloading ${Math.round(g * 100)}%` : '⤓  Download'}
          </div>
        </div>
      )}
      {t >= T.at && (
        <div style={{position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h, ...panel, borderRadius: lerp(70, 26, m), overflow: 'hidden', transform: `scale(${t < T.open ? pop(t, T.at + 0.1, 0.35) : 1})`}}>
          {m < 0.6 && <div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', opacity: 1 - m / 0.6}}><Logo src={LOGOS.claude} size={190} radius={0}/></div>}
          {m > 0.4 && (
            <div style={{position: 'absolute', left: 0, top: 0, width: WIN1.w, height: WIN1.h, opacity: (m - 0.4) / 0.6}}>
              <Win x={-2} y={-2} w={WIN1.w} h={WIN1.h} tabs={['Chat', 'Cowork', 'Code']} active={t >= T.code ? 2 : 0} style={{border: 'none', boxShadow: 'none'}}>
                <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 210, background: '#FAFAF8', borderRight: `2px solid ${C.line}`}}>
                  {[0, 1, 2, 3].map((i) => <div key={i} style={{margin: '26px 24px 0', height: 14, borderRadius: 7, background: C.line, width: 120 + (i % 2) * 30}}/>)}
                </div>
                <div style={{position: 'absolute', left: 210, right: 0, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20}}>
                  <Logo src={LOGOS.claude} size={110} radius={0}/>
                  <div style={{font: `800 46px ${SANS}`}}>{t >= T.code ? 'Claude Code' : 'Claude'}</div>
                  {t >= T.code && (
                    <div style={{width: 520, height: 80, borderRadius: 20, border: `2px solid ${C.edge}`, background: C.soft, display: 'flex', alignItems: 'center', padding: '0 24px', boxSizing: 'border-box',
                      font: `600 24px ${MONO}`, color: '#55554F', ...enter(t, T.code + 0.05, 0.3, 10)}}>&gt; ready in ~/{Math.floor(t * 2.5) % 2 ? '▌' : ''}</div>
                  )}
                </div>
              </Win>
              {t >= T.code && <div style={{position: 'absolute', left: tabCenter(0, 0, 2)[0] - 66, top: 9, width: 132, height: 48, borderRadius: 14, border: `3px solid ${C.blue}`, opacity: 1 - prog(t, T.code + 0.3, 0.4)}}/>}
            </div>
          )}
        </div>
      )}
      {br > 0 && (
        <div style={{position: 'absolute', left: lerp(1120, 520, br), top: 900, width: 500, height: 360, ...panel, borderRadius: 22, overflow: 'hidden', filter: crossed ? 'grayscale(1)' : undefined, transform: `rotate(${(1 - br) * 8}deg)`}}>
          <div style={{height: 56, background: '#F1F1EE', borderBottom: `2px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px'}}>
            <span style={{flex: 1, height: 34, borderRadius: 17, background: 'white', border: `1.5px solid ${C.line}`, display: 'flex', alignItems: 'center', padding: '0 14px', font: `600 19px ${SANS}`, color: '#55554F'}}>🌐 claude.ai</span>
          </div>
          {[0, 1, 2].map((i) => <div key={i} style={{margin: '24px 24px 0', height: 18, borderRadius: 9, background: C.line, width: `${80 - i * 15}%`}}/>)}
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 20, textAlign: 'center', font: `700 24px ${SANS}`, color: '#8A8A86'}}>Browser</div>
          {crossed && <div style={{position: 'absolute', left: 250 - 70, top: 180 - 70, width: 140, height: 140, borderRadius: 70, background: C.red, color: 'white', display: 'grid', placeItems: 'center', font: `900 80px ${SANS}`,
            border: '6px solid white', transform: `scale(${pop(t, T.cross, 0.3)})`, boxShadow: '0 12px 30px rgba(229,72,77,.4)'}}>✕</div>}
        </div>
      )}
    </>
  );
};

// ---------- A L1: new folder "AI Video Editor" → opens into three subfolders ----------
const DESK = {x: 90, y: 520, w: 900, h: 1000};
export const FOLDER_TARGETS = {menu: [400, 760]};
// T: {at, menu, click, folder, type, enter, open, subs: [t, t, t]}
export const SUBS = [{name: 'Raw Footage', glyph: '▶'}, {name: 'References', glyph: '★'}, {name: 'Exports', glyph: '⤓'}];
export const FolderSetup = ({t, T, name = 'AI Video Editor'}) => {
  const finder = prog(t, T.open + 0.15, 0.35, Easing.inOut(Easing.cubic));
  const opening = prog(t, T.open, 0.2);
  const n = Math.floor(clamp((t - T.type) * 22, 0, name.length));
  const committed = t >= T.enter;
  const menuOn = t >= T.menu && t < T.click + 0.08;
  return (
    <Win x={DESK.x} y={DESK.y} w={DESK.w} h={DESK.h} title={finder > 0.5 ? `📁  ${name}` : 'Desktop'} style={enter(t, T.at, 0.35, 20)}>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(160deg, #F4F8FF, #E3ECFD)', opacity: 1 - finder}}/>
      {menuOn && (
        <div style={{position: 'absolute', left: FOLDER_TARGETS.menu[0] - DESK.x - 40, top: FOLDER_TARGETS.menu[1] - DESK.y - 66 - 40, width: 300, ...panel, borderRadius: 16, padding: 8, transform: `scale(${pop(t, T.menu, 0.25)})`, transformOrigin: 'left top'}}>
          {['New Folder', 'Get Info', 'Paste'].map((it, i) => <div key={it} style={{padding: '14px 18px', borderRadius: 10, font: `700 24px ${SANS}`, background: i === 0 ? C.blue : 'transparent', color: i === 0 ? 'white' : '#55554F'}}>{it}</div>)}
        </div>
      )}
      {t >= T.folder && finder < 1 && (
        <div style={{position: 'absolute', left: DESK.w / 2 - 120, top: 280, width: 240, textAlign: 'center', opacity: 1 - finder, transform: `scale(${pop(t, T.folder, 0.35) * lerp(1, 2.6, finder)})`}}>
          <div style={{transform: `scale(${committed ? 1 + 0.08 * Math.sin(Math.PI * prog(t, T.enter, 0.3)) : 1})`}}><FolderIcon size={240} open={opening}/></div>
          <div style={{display: 'inline-block', marginTop: 14, padding: '6px 14px', borderRadius: 8, font: `800 30px ${SANS}`, whiteSpace: 'nowrap',
            background: committed ? 'transparent' : n ? 'white' : C.blue, color: committed || n ? C.ink : 'white', border: committed ? 'none' : `2px solid ${C.blue}`}}>
            {t < T.type ? 'untitled folder' : name.slice(0, n)}{!committed && t >= T.type && Math.floor(t * 2.5) % 2 === 0 ? <span style={{color: C.blue}}>|</span> : ''}
          </div>
        </div>
      )}
      {finder > 0 && (
        <div style={{position: 'absolute', inset: 0, opacity: finder}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 220, background: '#FAFAF8', borderRight: `2px solid ${C.line}`, padding: '26px 22px', boxSizing: 'border-box'}}>
            <div style={{font: `800 17px ${SANS}`, letterSpacing: 2, color: '#A5A5A0', marginBottom: 14}}>FAVORITES</div>
            {['Desktop', 'Documents', name].map((f, i) => <div key={f} style={{padding: '12px 12px', borderRadius: 10, font: `700 21px ${SANS}`, marginBottom: 4, background: i === 2 ? '#EAF1FF' : 'transparent', color: i === 2 ? C.blue : '#55554F'}}>{i === 2 ? '📁 ' : ''}{f}</div>)}
          </div>
          {SUBS.map((s, i) => t >= T.subs[i] && (
            <div key={s.name} style={{position: 'absolute', left: 220 + (680 / 3) * (i + 0.5) - 100, top: 300, width: 200, textAlign: 'center', transform: `scale(${pop(t, T.subs[i], 0.35)})`}}>
              <FolderIcon size={170} glyph={s.glyph}/>
              <div style={{font: `800 28px ${SANS}`, marginTop: 12}}>{s.name}</div>
            </div>
          ))}
          <div style={{position: 'absolute', left: 220, right: 0, bottom: 0, height: 56, borderTop: `2px solid ${C.line}`, display: 'flex', alignItems: 'center', padding: '0 24px', font: `600 20px ${SANS}`, color: '#8A8A86'}}>
            {SUBS.filter((_, i) => t >= T.subs[i]).length} items
          </div>
        </div>
      )}
    </Win>
  );
};

// ---------- A L1: Claude Code — new chat, Local, pick folder, "Claude can see" ----------
const CC = {x: 90, y: 500, w: 900, h: 1120};
export const CC_TARGETS = {newChat: [CC.x + 110, CC.y + 66 + 50], local: [CC.x + 220 + 30 + 300 + 20 + 150, CC.y + 66 + 230 + 70], folder: [CC.x + 560, CC.y + 66 + 470 + 2 * 72 + 36]};
// T: {at, newChat, env, local, pick, folder, see, seeEye, use, files}
export const CodeChatSetup = ({t, T}) => {
  const loc = t >= T.local;
  const picked = t >= T.folder;
  return (
    <Win x={CC.x} y={CC.y} w={CC.w} h={CC.h} tabs={['Chat', 'Cowork', 'Code']} active={2} style={enter(t, T.at, 0.35, 20)}>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 220, background: '#FAFAF8', borderRight: `2px solid ${C.line}`}}>
        <div style={{margin: '18px 18px 0', height: 64, borderRadius: 16, background: t >= T.newChat ? C.blue : 'white', color: t >= T.newChat ? 'white' : C.ink, border: `2px solid ${t >= T.newChat ? C.blue : C.edge}`,
          display: 'grid', placeItems: 'center', font: `800 23px ${SANS}`, transform: `scale(${t > T.newChat - 0.04 && t < T.newChat + 0.1 ? 0.93 : 1})`}}>+ New chat</div>
        {[0, 1, 2, 3].map((i) => <div key={i} style={{margin: '26px 24px 0', height: 14, borderRadius: 7, background: C.line, width: 110 + (i % 2) * 40}}/>)}
      </div>
      <div style={{position: 'absolute', left: 220, right: 0, top: 0, bottom: 0, padding: '30px 30px', boxSizing: 'border-box'}}>
        {t < T.newChat
          ? <div style={{marginTop: 300, textAlign: 'center', font: `600 26px ${SANS}`, color: '#A5A5A0'}}>Select a chat</div>
          : (
            <div style={enter(t, T.newChat + 0.05, 0.3, 10)}>
              <div style={{display: 'flex', alignItems: 'center', gap: 14, font: `800 34px ${SANS}`}}><Logo src={LOGOS.claude} size={48} radius={0}/>New session</div>
              {t >= T.env && (
                <div style={{marginTop: 34, ...enter(t, T.env, 0.3, 10)}}>
                  <div style={{font: `800 18px ${SANS}`, letterSpacing: 2, color: '#A5A5A0'}}>ENVIRONMENT</div>
                  <div style={{display: 'flex', gap: 20, marginTop: 14}}>
                    {[['☁', 'Cloud'], ['💻', 'Local']].map(([ic, lb], i) => {
                      const on = i === 1 && loc;
                      return (
                        <div key={lb} style={{position: 'relative', width: 300, height: 140, borderRadius: 22, boxSizing: 'border-box', border: `3px solid ${on ? C.blue : C.line}`, background: on ? '#EAF1FF' : 'white',
                          display: 'flex', alignItems: 'center', gap: 16, padding: '0 26px', font: `800 34px ${SANS}`, color: on ? C.blue : '#55554F', transform: `scale(${on ? 1 + 0.04 * Math.sin(Math.PI * prog(t, T.local, 0.3)) : 1})`}}>
                          <span style={{fontSize: 44}}>{ic}</span>{lb}
                          {on && <span style={{position: 'absolute', right: 14, top: 14}}><CheckDot size={34} color={C.blue} s={pop(t, T.local, 0.3)}/></span>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
              {t >= T.pick && (
                <div style={{marginTop: 34, ...enter(t, T.pick, 0.3, 10)}}>
                  <div style={{font: `800 18px ${SANS}`, letterSpacing: 2, color: '#A5A5A0'}}>WORKING FOLDER</div>
                  <div style={{marginTop: 14, borderRadius: 20, border: `2px solid ${C.line}`, overflow: 'hidden'}}>
                    {['Desktop', 'Documents', 'AI Video Editor'].map((f, i) => {
                      const on = i === 2 && picked;
                      return <div key={f} style={{height: 72, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', font: `700 26px ${SANS}`, background: on ? C.blue : i % 2 ? C.soft : 'white', color: on ? 'white' : '#55554F'}}>
                        📁 {f}{on && <span style={{marginLeft: 'auto'}}>✓</span>}
                      </div>;
                    })}
                  </div>
                </div>
              )}
              {t >= T.see && (
                <div style={{marginTop: 34, padding: '22px 24px', borderRadius: 22, border: `2px solid ${t >= T.files ? '#BBD0FA' : C.line}`, background: t >= T.files ? '#F4F8FF' : 'white', ...enter(t, T.see, 0.3, 10)}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 14, font: `800 28px ${SANS}`}}>
                    <svg width={52} height={34} viewBox="0 0 52 34"><path d="M2 17 Q26 -6 50 17 Q26 40 2 17Z" fill="none" stroke={C.blue} strokeWidth="4"/>
                      <circle cx="26" cy="17" r={9 * (t >= T.seeEye ? 1 : 0.2)} fill={C.blue}/></svg>
                    Claude can see
                    {t >= T.use && ['Read', 'Write'].map((x, i) => <span key={x} style={{padding: '6px 14px', borderRadius: 10, background: '#E5F6EC', color: C.green, border: '1.5px solid #BFE6CE', font: `800 20px ${SANS}`,
                      transform: `scale(${pop(t, T.use + i * 0.08, 0.3)})`}}>✓ {x}</span>)}
                  </div>
                  <div style={{display: 'flex', gap: 12, marginTop: 16}}>
                    {SUBS.map((s, i) => t >= T.see + 0.3 + i * 0.1 && (
                      <span key={s.name} style={{padding: '10px 16px', borderRadius: 12, border: `2px solid ${C.edge}`, background: 'white', font: `700 22px ${SANS}`, transform: `scale(${pop(t, T.see + 0.3 + i * 0.1, 0.3)})`}}>📁 {s.name}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
      </div>
    </Win>
  );
};

// ---------- A L2: tool inventory ----------
const INV = {x: 90, y: 560, w: 900, h: 840};
const SLOT = 240;
export const slotPos = (i) => (i < 3 ? [INV.x + 150 + i * 300, INV.y + 230] : [INV.x + 300 + (i - 3) * 300, INV.y + 590]);
// T: {at, five, fills: [t×5], roles: [t×5], done}
export const ToolInventory = ({t, T}) => {
  const n = T.fills.filter((f) => t >= f).length;
  const done = t >= T.done;
  return (
    <>
      <div style={{position: 'absolute', left: INV.x, top: INV.y, width: INV.w, height: INV.h, ...panel, borderRadius: 34, borderColor: done ? C.blue : C.edge,
        boxShadow: done ? '0 0 0 10px rgba(59,114,229,.12), 0 22px 60px rgba(0,0,0,.10)' : panel.boxShadow, ...enter(t, T.at, 0.35, 20)}}>
        <div style={{display: 'flex', alignItems: 'center', padding: '28px 34px 0'}}>
          <span style={{font: `800 22px ${MONO}`, letterSpacing: 4, color: '#8A8A86'}}>🧰 INVENTORY</span>
          <span style={{marginLeft: 'auto', padding: '8px 20px', borderRadius: 999, font: `900 30px ${SANS}`, fontVariantNumeric: 'tabular-nums', background: done ? C.green : C.blue, color: 'white',
            transform: `scale(${t >= T.five && t < T.five + 0.4 ? 1 + 0.15 * Math.sin(Math.PI * prog(t, T.five, 0.4)) : 1})`}}>{n}/5{done ? ' ✓' : ''}</span>
        </div>
      </div>
      {TOOLS.map((tool, i) => {
        const [cx, cy] = slotPos(i);
        const f = T.fills[i];
        const filled = t >= f;
        const fallP = prog(t, f - 0.28, 0.28, Easing.in(Easing.quad));
        const squash = filled ? 0.12 * Math.exp(-8 * (t - f)) * Math.cos(20 * (t - f)) : 0;
        return (
          <React.Fragment key={tool.k}>
            <div style={{position: 'absolute', left: cx - SLOT / 2, top: cy - SLOT / 2, width: SLOT, height: SLOT, borderRadius: 34, boxSizing: 'border-box', opacity: prog(t, T.at + 0.15 + i * 0.06, 0.3),
              border: filled ? `3px solid ${C.blue}` : `3px dashed #C9C9C4`, background: filled ? 'white' : C.soft, boxShadow: filled ? '0 16px 36px rgba(59,114,229,.18)' : 'none'}}/>
            {t >= f - 0.28 && (
              <div style={{position: 'absolute', left: cx - 90, top: cy - 90 - (1 - fallP) * 520, width: 180, height: 180, display: 'grid', placeItems: 'center', transform: `scale(${1 + squash}, ${1 - squash})`}}>
                <ToolMark k={tool.k} size={tool.k === 'ytdlp' ? 140 : 130}/>
              </div>
            )}
            <div style={{position: 'absolute', left: cx - 150, top: cy + SLOT / 2 + 12, width: 300, textAlign: 'center'}}>
              <div style={{font: `800 30px ${SANS}`, color: filled ? C.ink : '#B5B5B0'}}>{filled ? tool.name : '— empty —'}</div>
              {t >= T.roles[i] && <span style={{display: 'inline-block', marginTop: 6, padding: '6px 14px', borderRadius: 999, background: '#EAF1FF', border: '1.5px solid #BBD0FA', color: C.blue, font: `700 20px ${SANS}`,
                transform: `scale(${pop(t, T.roles[i], 0.3)})`}}>{tool.role}</span>}
            </div>
            <RingPulse t={t} at={f} x={cx} y={cy} r0={110} r1={200}/>
          </React.Fragment>
        );
      })}
      <Sparkles t={t} at={T.done} x={INV.x + INV.w - 80} y={INV.y + 40} n={7} spread={160}/>
    </>
  );
};

// ---------- A L2: no manual installs → paste PROMPT 01 ----------
const CMDS = ['npm i remotion @remotion/cli', 'npx hyperframes init', 'winget install ffmpeg', 'pip install openai-whisper', 'pip install yt-dlp'];
// T: {at, cross, card, paste, send}
export const NoInstall = ({t, T}) => {
  const col = prog(t, T.cross + 0.25, 0.25, Easing.in(Easing.cubic));
  const cardIn = prog(t, T.card, 0.35);
  const fly = prog(t, T.paste + 0.05, 0.22, Easing.inOut(Easing.cubic));
  const sent = t >= T.send;
  return (
    <>
      {col < 1 && (
        <div style={{position: 'absolute', left: 90, top: 560, width: 900, height: 470, background: '#141414', borderRadius: 26, border: '2px solid #2E2E2E', boxSizing: 'border-box', padding: '72px 30px 0', overflow: 'hidden',
          transform: `scale(1, ${1 - col}) translateX(${t >= T.cross && t < T.cross + 0.25 ? Math.sin(t * 90) * 6 : 0}px)`, transformOrigin: 'center top', ...enter(t, T.at, 0.3, 16), opacity: prog(t, T.at, 0.3) * (1 - col)}}>
          <div style={{position: 'absolute', left: 24, top: 24, display: 'flex', gap: 9}}>{['#FF5F57', '#FEBC2E', '#28C840'].map((c2) => <span key={c2} style={{width: 13, height: 13, borderRadius: 7, background: c2}}/>)}</div>
          {CMDS.map((cmd, i) => {
            const at = T.at + 0.15 + i * 0.26;
            const k = Math.floor(clamp((t - at) * 70, 0, cmd.length));
            return t >= at && <div key={i} style={{font: `500 27px/1.75 ${MONO}`, color: '#E8E8E8'}}><span style={{color: '#7FA8F5'}}>$ </span>{cmd.slice(0, k)}</div>;
          })}
          {t >= T.cross && (
            <div style={{position: 'absolute', left: 450 - 120, top: 235 - 120, width: 240, height: 240, borderRadius: 120, background: C.red, color: 'white', display: 'grid', placeItems: 'center', font: `900 140px ${SANS}`,
              border: '8px solid white', transform: `scale(${pop(t, T.cross, 0.3)}) rotate(-8deg)`}}>✕</div>
          )}
        </div>
      )}
      {t >= T.card && (
        <div style={{position: 'absolute', left: 160, top: lerp(lerp(700, 640, cardIn), 1180, fly), opacity: cardIn * (1 - prog(t, T.paste + 0.24, 0.1)), transform: `scale(${lerp(1, 0.55, fly)})`, transformOrigin: 'center top'}}>
          <PromptCard n="01" title="Install everything" text="Install Remotion, HyperFrames, FFmpeg, Whisper and yt-dlp for my AI Video Editor folder, then test each one."/>
        </div>
      )}
      {t >= T.card && (
        <div style={{position: 'absolute', left: 540, top: 1010, transform: 'translateX(-50%)', display: 'flex', gap: 14, opacity: cardIn * (1 - prog(t, T.paste + 0.4, 0.2))}}>
          <Kbd k="⌘" on={t >= T.paste && t < T.paste + 0.15 ? 1 : 0}/><Kbd k="V" on={t >= T.paste && t < T.paste + 0.15 ? 1 : 0}/>
        </div>
      )}
      {t >= T.card && (
        <div style={{position: 'absolute', left: 90, top: 1180, width: 900, height: 110, ...panel, borderRadius: 55, display: 'flex', alignItems: 'center', gap: 16, padding: '0 16px 0 22px',
          borderColor: sent ? C.blue : C.edge, ...enter(t, T.card + 0.1, 0.3, 16)}}>
          <Logo src={LOGOS.claude} size={52} radius={0}/>
          <span style={{flex: 1, font: `600 27px ${SANS}`, color: fly >= 1 ? C.ink : '#A5A5A0'}}>{fly >= 1 ? 'PROMPT 01 · Install everything' : 'Message Claude Code…'}</span>
          <span style={{width: 78, height: 78, borderRadius: 39, background: C.blue, color: 'white', display: 'grid', placeItems: 'center', font: `800 34px ${SANS}`, transform: `scale(${t > T.send - 0.05 && t < T.send + 0.1 ? 0.85 : 1})`}}>↑</span>
        </div>
      )}
      <RingPulse t={t} at={T.send} x={940} y={1235}/>
      {sent && (
        <div style={{position: 'absolute', left: 90, top: 1320, width: 900, ...panel, borderRadius: 26, padding: '16px 26px', display: 'flex', justifyContent: 'space-between', ...enter(t, T.send + 0.03, 0.25, 12)}}>
          {TOOLS.map((tool, i) => {
            const ok = t >= T.send + 0.1 + i * 0.07;
            return (
              <div key={tool.k} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: 150}}>
                <div style={{height: 70, display: 'grid', placeItems: 'center'}}><ToolMark k={tool.k} size={tool.k === 'ytdlp' ? 64 : 58}/></div>
                {ok ? <CheckDot size={34} s={pop(t, T.send + 0.1 + i * 0.07, 0.25)}/> : <Spinner t={t} size={34}/>}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
};

// ---------- A L3: taste gauge + references → PROMPT 02 ----------
const REF_STYLES = ['futuristic', 'collage', 'motion', 'cinematic', 'raw'];
export const tasteValue = (t, T) => 0.12 * prog(t, T.links, 0.5) * 5 + 0.4 * prog(t, T.full, 0.5);
// T: {at, refs: [t×5], style, links, paste, full, shrink}
export const TasteGauge = ({t, T, x = 540, y = 1100, r = 290}) => {
  const sh = prog(t, T.shrink, 0.45, Easing.inOut(Easing.cubic));
  const v = clamp(tasteValue(t, T));
  const cx = lerp(x, 860, sh), cy = lerp(y, 640, sh), s = lerp(1, 0.42, sh);
  const ang = -90 + 180 * v;
  return (
    <div style={{position: 'absolute', left: cx - r, top: cy - r, width: r * 2, height: r + 90, transform: `scale(${s * pop(t, T.at, 0.4)})`, transformOrigin: `${r}px ${r}px`}}>
      <svg width={r * 2} height={r + 10} viewBox={`${-r} ${-r} ${r * 2} ${r + 10}`}>
        <path d={`M${-r + 20} 0 A ${r - 20} ${r - 20} 0 0 1 ${r - 20} 0`} fill="none" stroke={C.line} strokeWidth={34} strokeLinecap="round"/>
        <path d={`M${-r + 20} 0 A ${r - 20} ${r - 20} 0 0 1 ${r - 20} 0`} fill="none" stroke={v > 0.95 ? C.green : C.blue} strokeWidth={34} strokeLinecap="round" pathLength={1} strokeDasharray={`${v} 1`}/>
        <g transform={`rotate(${ang})`}><line x1={0} y1={0} x2={0} y2={-(r - 70)} stroke={C.ink} strokeWidth={12} strokeLinecap="round"/></g>
        <circle r={24} fill={C.ink}/>
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: r - 130, textAlign: 'center'}}>
        <div style={{font: `800 22px ${MONO}`, letterSpacing: 5, color: '#8A8A86'}}>YOUR TASTE</div>
        <div style={{font: `900 84px ${SANS}`, color: v > 0.95 ? C.green : C.ink, fontVariantNumeric: 'tabular-nums'}}>{v < 0.01 ? '0%' : `${Math.round(v * 100)}%`}</div>
      </div>
      {v < 0.01 && [0, 1, 2].map((k) => <span key={k} style={{position: 'absolute', left: r + (k - 1) * 150, top: r - 260 - Math.sin(t * 3 + k) * 14, font: `900 64px ${SERIF}`, color: '#B5B5B0'}}>?</span>)}
    </div>
  );
};
export const RefPick = ({t, T, env}) => {
  const pY = 1300;
  return (
    <>
      {REF_STYLES.map((st, i) => {
        const at = T.refs[i];
        if (t < at) return null;
        const d = prog(t, at, 0.35, Easing.out(Easing.back(1.3)));
        const cx = 540 + (i - 2) * 186, cy = 930;
        const linkAt = T.links + i * 0.08;
        const lu = prog(t, linkAt, 0.32, Easing.inOut(Easing.cubic));
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: cx - 85, top: cy - 150 - (1 - d) * 500, width: 170, height: 300, borderRadius: 16, overflow: 'hidden', border: `3px solid ${t >= T.style + i * 0.06 ? C.blue : C.edge}`,
              boxSizing: 'border-box', transform: `rotate(${(i - 2) * 3}deg)`, boxShadow: '0 14px 30px rgba(0,0,0,.14)'}}>
              <Footage t={t + i * 0.6} style={st} w={164} h={294} env={env}/>
              {t >= T.style + i * 0.06 && <span style={{position: 'absolute', right: 6, top: 6}}><CheckDot size={36} color={C.blue} s={pop(t, T.style + i * 0.06, 0.25)}/></span>}
            </div>
            {t >= T.paste + i * 0.05 && lu < 1 && (
              <span style={{position: 'absolute', left: lerp(cx, 400 + i * 30, lu) - 80, top: lerp(cy + 180, pY + 60, lu) - Math.sin(lu * Math.PI) * 120, width: 160, padding: '6px 0', textAlign: 'center', borderRadius: 999,
                background: 'white', border: `2px solid ${C.blue}`, color: C.blue, font: `700 17px ${MONO}`, transform: `scale(${pop(t, T.paste + i * 0.05, 0.25) * lerp(1, 0.6, lu)})`}}>🔗 reel/{['x8Ka', 'Qm2v', 'p0Lz', 'Tr7e', 'b4Nw'][i]}</span>
            )}
          </React.Fragment>
        );
      })}
      {t >= T.paste - 0.2 && (
        <div style={{position: 'absolute', left: 160, top: pY, ...enter(t, T.paste - 0.2, 0.3, 16)}}>
          <PromptCard n="02" title={`Learn my taste · ${REF_STYLES.filter((_, i) => t >= T.links + i * 0.08 + 0.32).length} links`} text="Study these reference videos for pacing, captions, color and motion…"/>
        </div>
      )}
    </>
  );
};

// ---------- A L3 (dark): ours stands out of identical templates ----------
export const TemplateCard = ({w, h, t, dim = 0, same}) => (
  <div style={{width: w, height: h, borderRadius: 16, overflow: 'hidden', background: '#1B1B1B', border: '2px solid #2E2E2E', boxSizing: 'border-box', opacity: 1 - 0.55 * dim, filter: `blur(${dim * 2}px)`}}>
    <div style={{height: h * 0.62, background: 'linear-gradient(160deg, #3A3A3A, #222)', display: 'grid', placeItems: 'center'}}><div style={{width: w * 0.32, height: w * 0.32, borderRadius: '50%', background: '#555'}}/></div>
    <div style={{margin: `${-h * 0.06}px ${w * 0.08}px 0`, position: 'relative', padding: '5px 0', textAlign: 'center', background: '#F2D24E', color: '#111', font: `900 ${w * 0.08}px ${SANS}`, borderRadius: 4}}>WAIT FOR IT…</div>
    <div style={{margin: `${w * 0.07}px ${w * 0.08}px 0`, height: w * 0.05, borderRadius: 6, background: '#333'}}/>
    {same && <span style={{position: 'absolute', marginTop: 8, marginLeft: w * 0.08, font: `800 ${w * 0.09}px ${SANS}`, color: '#7C7C7C'}}>same</span>}
  </div>
);
// T: {at, ours, dim}
export const StandOutGrid = ({t, T, env}) => {
  const W3 = 230, H3 = 330, G = 30;
  const rise = prog(t, T.ours, 0.4, Easing.out(Easing.back(1.4)));
  const dim = prog(t, T.dim, 0.4);
  return (
    <>
      {Array.from({length: 9}, (_, i) => {
        const cx = 540 + ((i % 3) - 1) * (W3 + G), cy = 1060 + (Math.floor(i / 3) - 1) * (H3 + G);
        const at = T.at + 0.05 + ((i * 4) % 9) * 0.04;
        if (i === 4) {
          return (
            <div key={i} style={{position: 'absolute', left: cx - W3 / 2, top: cy - H3 / 2, width: W3, height: H3, zIndex: 5, transform: `scale(${pop(t, at, 0.3) * (1 + 0.22 * rise)})`}}>
              {rise > 0 ? (
                <div style={{width: W3, height: H3, borderRadius: 16, overflow: 'hidden', border: `4px solid ${C.blue}`, boxSizing: 'border-box', boxShadow: `0 0 ${60 * rise}px rgba(59,114,229,${0.7 * rise})`}}>
                  <Footage t={t} style="motion" w={W3 - 8} h={H3 - 8} env={env}/>
                </div>
              ) : <TemplateCard w={W3} h={H3} t={t}/>}
              {rise > 0 && <span style={{position: 'absolute', left: '50%', top: -30, transform: `translateX(-50%) scale(${pop(t, T.ours + 0.15, 0.3)})`, padding: '8px 18px', borderRadius: 999, background: C.blue, color: 'white', font: `800 22px ${SANS}`, whiteSpace: 'nowrap'}}>your edit</span>}
            </div>
          );
        }
        return <div key={i} style={{position: 'absolute', left: cx - W3 / 2, top: cy - H3 / 2, transform: `scale(${pop(t, at, 0.3) * (1 - 0.06 * dim)})`}}><TemplateCard w={W3} h={H3} t={t} dim={dim} same={dim > 0.5}/></div>;
      })}
    </>
  );
};

// ---------- A L4: film → drag clip into Raw Footage → PROMPT 03 ----------
export const RD = {phone: [330, 960], folder: [800, 1000]};
// T: {at, rec, file, grab, drop, prompt, send}
export const RecordDrop = ({t, T, env}) => {
  const [px, py] = RD.phone, [fx, fy] = RD.folder;
  const rec = t >= T.rec;
  const drag = prog(t, T.grab, T.drop - T.grab, Easing.inOut(Easing.cubic));
  const fileOn = t >= T.file && t < T.drop + 0.12;
  const chipX = lerp(px, fx, drag), chipY = lerp(py + 120, fy - 30, drag) - Math.sin(drag * Math.PI) * 200;
  const landed = t >= T.drop;
  const sent = prog(t, T.send, 0.2);
  return (
    <>
      <div style={{position: 'absolute', left: px - 175, top: py - 310, width: 350, height: 620, borderRadius: 48, background: '#0E0E0E', padding: 10, boxSizing: 'border-box', ...enter(t, T.at, 0.35, 20)}}>
        <div style={{position: 'relative', width: 330, height: 600, borderRadius: 38, overflow: 'hidden'}}>
          <Footage t={t} style="raw" w={330} h={600} env={env}/>
          {rec && <div style={{position: 'absolute', left: 16, top: 16, display: 'flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 999, background: C.red, color: 'white', font: `800 20px ${MONO}`}}>
            ● REC 0:{String(Math.floor((t - T.rec) * 1.5)).padStart(2, '0')}</div>}
        </div>
      </div>
      <div style={{position: 'absolute', left: fx - 130, top: fy - 107, width: 260, textAlign: 'center', ...enter(t, T.at + 0.15, 0.35, 20)}}>
        <div style={{transform: `scale(${landed ? 1 + 0.1 * Math.sin(Math.PI * prog(t, T.drop, 0.35)) : 1})`}}><FolderIcon size={260} open={landed ? 1 - prog(t, T.drop + 0.2, 0.3) : drag > 0.7 ? (drag - 0.7) / 0.3 : 0} glyph="▶"/></div>
        <div style={{font: `800 32px ${SANS}`, marginTop: 10}}>Raw Footage</div>
        {landed && <span style={{position: 'absolute', right: 6, top: 4, width: 50, height: 50, borderRadius: 25, background: C.red, color: 'white', display: 'grid', placeItems: 'center', font: `900 26px ${SANS}`, border: '4px solid white', transform: `scale(${pop(t, T.drop + 0.05, 0.3)})`}}>1</span>}
      </div>
      {fileOn && (
        <div style={{position: 'absolute', left: chipX - 150, top: chipY - 40, width: 300, height: 80, ...panel, borderRadius: 18, borderColor: C.blue, display: 'flex', alignItems: 'center', gap: 12, padding: '0 14px',
          transform: `scale(${pop(t, T.file, 0.3) * lerp(1, 0.5, prog(t, T.drop - 0.1, 0.2))}) rotate(${Math.sin(drag * Math.PI) * -6}deg)`, boxShadow: '0 20px 44px rgba(59,114,229,.25)'}}>
          <span style={{width: 56, height: 44, borderRadius: 8, background: C.ink, color: 'white', display: 'grid', placeItems: 'center', fontSize: 18}}>▶</span>
          <span style={{font: `700 23px ${SANS}`}}>clip_001.mp4</span>
        </div>
      )}
      {t >= T.prompt && (
        <div style={{position: 'absolute', left: 160, top: 1330, ...enter(t, T.prompt, 0.3, 20)}}>
          <PromptCard n="03" title="Edit my clip" sent={sent} text="Cut the dead air, add captions and music, then lay everything out for my review."/>
        </div>
      )}
      <RingPulse t={t} at={T.send} x={540} y={1420} r0={100} r1={420}/>
    </>
  );
};

// ---------- A L4: "make the hook bigger" ----------
// T: {at, off, type, send, fix}
export const HookFix = ({t, T, msg = 'make the hook bigger'}) => {
  const fx = prog(t, T.fix, 0.45, Easing.out(Easing.back(1.6)));
  const n = Math.floor(clamp((t - T.type) * 36, 0, msg.length));
  const sent = t >= T.send;
  return (
    <>
      <div style={{position: 'absolute', left: 120, top: 560, width: 470, height: 836, ...panel, borderRadius: 36, overflow: 'hidden', borderColor: t >= T.fix ? C.blue : C.edge, ...enter(t, T.at, 0.35, 20)}}>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #FFFFFF, #EEF3FE)'}}/>
        <div style={{position: 'absolute', left: 0, right: 0, top: lerp(120, 90, fx), textAlign: 'center'}}>
          <span style={{position: 'relative', display: 'inline-block', padding: '6px 14px', font: `900 ${lerp(38, 92, fx)}px/1 ${SANS}`, letterSpacing: -1, color: C.ink}}>
            THE HOOK
            {t >= T.off && t < T.fix && <span style={{position: 'absolute', inset: -8, border: `3px dashed ${C.red}`, borderRadius: 10}}/>}
            {t >= T.fix && <span style={{position: 'absolute', inset: -4, border: `3px solid ${C.blue}`, background: 'rgba(59,114,229,.08)', borderRadius: 8}}>
              <span style={{position: 'absolute', left: -9, top: -9, width: 18, height: 18, borderRadius: 9, background: C.blue, border: '3px solid white'}}/><span style={{position: 'absolute', right: -9, bottom: -9, width: 18, height: 18, borderRadius: 9, background: C.blue, border: '3px solid white'}}/></span>}
          </span>
          {t >= T.off && t < T.fix && <div style={{marginTop: 20, font: `900 54px ${SERIF}`, color: C.red, transform: `scale(${pop(t, T.off, 0.3)})`}}>?</div>}
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 470}}><Head t={t} x={235} y={300} size={420}/></div>
        {t >= T.fix && <span style={{position: 'absolute', right: 18, top: 18, padding: '6px 14px', borderRadius: 999, background: C.blue, color: 'white', font: `800 20px ${SANS}`, transform: `scale(${pop(t, T.fix + 0.1, 0.3)})`}}>v2</span>}
      </div>
      <div style={{position: 'absolute', left: 620, top: 560, width: 370}}>
        {t >= T.type - 0.2 && (
          <div style={{marginLeft: 'auto', width: 'fit-content', maxWidth: 360, padding: '18px 22px', borderRadius: '26px 26px 8px 26px', background: sent ? C.blue : 'white', color: sent ? 'white' : C.ink,
            border: `2px solid ${sent ? C.blue : C.edge}`, font: `700 30px/1.3 ${SANS}`, ...enter(t, T.type - 0.2, 0.25, 10)}}>
            “{msg.slice(0, n)}{!sent && Math.floor(t * 2.5) % 2 === 0 ? '|' : ''}{sent ? '”' : ''}
          </div>
        )}
        {t >= T.fix && (
          <div style={{marginTop: 22, display: 'flex', gap: 12, alignItems: 'flex-start', ...enter(t, T.fix, 0.25, 10)}}>
            <span style={{width: 56, height: 56, borderRadius: 28, background: 'white', border: `2px solid ${C.edge}`, display: 'grid', placeItems: 'center', flex: 'none'}}><Logo src={LOGOS.claude} size={34} radius={0}/></span>
            <div style={{padding: '16px 20px', borderRadius: '8px 26px 26px 26px', background: 'white', border: `2px solid ${C.edge}`, font: `700 27px/1.3 ${SANS}`}}>Done. Hook is <span style={{color: C.blue}}>2.4× bigger</span> ✓</div>
          </div>
        )}
      </div>
      <Sparkles t={t} at={T.fix + 0.05} x={355} y={640} n={6} spread={160}/>
    </>
  );
};

// ---------- A finish: empty folder → 4 levels → finished reel ----------
// T: {at, path, reel}
export const FinishRecap = ({t, T, env}) => {
  const d = prog(t, T.path, T.reel - T.path - 0.05, Easing.inOut(Easing.quad));
  const xs = [330, 450, 570, 690];
  const icons = ['📁', '🧰', '♥', '🎬'];
  return (
    <>
      <div style={{position: 'absolute', left: 190 - 110, top: 1000 - 120, width: 220, textAlign: 'center', ...enter(t, T.at, 0.35, 16)}}>
        <FolderIcon size={200}/>
        <div style={{font: `800 26px ${SANS}`, marginTop: 10}}>Empty folder</div>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <path d="M300 990 C 420 870, 520 1110, 640 990 S 720 900, 760 990" fill="none" stroke="#BBD0FA" strokeWidth={6} strokeDasharray="14 12"/>
        <path d="M300 990 C 420 870, 520 1110, 640 990 S 720 900, 760 990" fill="none" stroke={C.blue} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={`${d} 1`}/>
      </svg>
      {xs.map((x, i) => {
        const at = T.path + (i + 0.6) * ((T.reel - T.path) / 5);
        if (t < at) return null;
        const y = 990 + [-60, 40, 0, -40][i];
        return (
          <div key={i} style={{position: 'absolute', left: x - 46, top: y - 46, width: 92, height: 92, borderRadius: 46, background: 'white', border: `4px solid ${C.green}`, display: 'grid', placeItems: 'center', fontSize: 40,
            transform: `scale(${pop(t, at, 0.3)})`, boxShadow: '0 10px 24px rgba(0,0,0,.1)'}}>
            {icons[i]}<span style={{position: 'absolute', right: -6, bottom: -6}}><CheckDot size={30}/></span>
          </div>
        );
      })}
      {t >= T.reel && (
        <div style={{position: 'absolute', left: 880 - 135, top: 1000 - 240, width: 270, height: 480, borderRadius: 34, background: '#0E0E0E', padding: 8, boxSizing: 'border-box', transform: `scale(${pop(t, T.reel, 0.4)})`,
          boxShadow: '0 24px 60px rgba(59,114,229,.35)'}}>
          <div style={{width: 254, height: 464, borderRadius: 26, overflow: 'hidden'}}><Footage t={t} style="motion" w={254} h={464} env={env}/></div>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: -60, textAlign: 'center', font: `800 26px ${SANS}`, color: C.ink}}>Finished reel ✓</div>
        </div>
      )}
      <Sparkles t={t} at={T.reel + 0.05} x={880} y={760} n={7} spread={180}/>
    </>
  );
};

// ---------- A: tools do the cutting, your taste does the rest ----------
// T: {tools, cut, taste}
export const ToolsVsTaste = ({t, T}) => {
  const cut = prog(t, T.cut, 0.4, Easing.inOut(Easing.cubic));
  const taste = prog(t, T.taste, 0.4);
  return (
    <>
      <div style={{position: 'absolute', left: 540, top: 1010, width: 0, height: 0}}>
        <div style={{position: 'absolute', left: -330, top: -330, width: 660, height: 660, borderRadius: '50%', background: `radial-gradient(circle, rgba(59,114,229,${0.28 * taste}) 0%, rgba(59,114,229,0) 70%)`}}/>
      </div>
      {TOOLS.map((tool, i) => {
        const at = T.tools + i * 0.06;
        if (t < at) return null;
        const x = 540 + (i - 2) * 175, y = 610;
        const chop = cut > (i + 0.5) / 5 ? 1 : 0;
        return (
          <div key={tool.k} style={{position: 'absolute', left: x - 75, top: y - 75, width: 150, height: 150, ...panel, borderRadius: 30, display: 'grid', placeItems: 'center', opacity: 1 - 0.5 * taste,
            transform: `scale(${pop(t, at, 0.3) * (1 - 0.2 * taste)}) rotate(${chop * (i % 2 ? 8 : -8)}deg) translateY(${chop * 10}px)`}}>
            <ToolMark k={tool.k} size={tool.k === 'ytdlp' ? 90 : 84}/>
          </div>
        );
      })}
      {t >= T.cut && cut < 1 && <span style={{position: 'absolute', left: lerp(80, 980, cut) - 40, top: 560, font: `900 80px ${SANS}`, color: C.ink, transform: `rotate(${Math.sin(t * 40) * 15}deg)`}}>✂</span>}
      {t >= T.taste && (
        <div style={{position: 'absolute', left: 540, top: 1400, transform: `translateX(-50%) scale(${pop(t, T.taste, 0.35)})`, display: 'flex', alignItems: 'center', gap: 14, padding: '18px 36px', borderRadius: 999,
          background: C.blue, color: 'white', font: `800 40px ${SANS}`, whiteSpace: 'nowrap', boxShadow: '0 18px 44px rgba(59,114,229,.45)'}}>♥ <span style={{font: `italic 400 52px ${SERIF}`}}>your taste</span></div>
      )}
      <Sparkles t={t} at={T.taste + 0.05} x={540} y={1380} n={6} spread={200}/>
    </>
  );
};

// ---------- A CTA: comment EDITOR → three prompts sealed in a DM envelope ----------
// T: {at, type, send, env, seal, fly}
export const PromptPackCTA = ({t, T, keyword = 'EDITOR', igLogo}) => {
  const n = Math.floor(clamp((t - T.type) / 0.3, 0, 1) * keyword.length);
  const sent = t >= T.send;
  const envIn = prog(t, T.env, 0.35, Easing.out(Easing.back(1.2)));
  const into = prog(t, T.env + 0.1, 0.3, Easing.inOut(Easing.cubic));
  const flap = prog(t, T.seal - 0.15, 0.18);
  const fly = prog(t, T.fly, 0.45, Easing.in(Easing.cubic));
  const ex = 540 + fly * 700, ey = lerp(lerp(1700, 1040, envIn), -200, fly);
  const cards = ['01 · Install', '02 · Taste', '03 · Edit'];
  return (
    <>
      {cards.map((c2, i) => {
        const at = T.at + i * 0.1;
        if (t < at || into >= 1) return null;
        const rot = (i - 1) * 10 * (1 - into);
        return (
          <div key={c2} style={{position: 'absolute', left: lerp(540 + (i - 1) * 230, 540, into) - 170, top: lerp(800 + Math.abs(i - 1) * 30, ey - 60, into) - 110, width: 340, height: 220, ...panel, borderRadius: 24,
            padding: 22, transform: `rotate(${rot}deg) scale(${pop(t, at, 0.3) * lerp(1, 0.5, into)})`, zIndex: 2}}>
            <span style={{padding: '5px 12px', borderRadius: 8, background: C.blue, color: 'white', font: `800 18px ${MONO}`}}>PROMPT</span>
            <div style={{font: `800 38px ${SANS}`, marginTop: 14}}>{c2}</div>
            {[0, 1].map((k) => <div key={k} style={{height: 12, borderRadius: 6, background: C.line, marginTop: 12, width: `${85 - k * 25}%`}}/>)}
          </div>
        );
      })}
      {t >= T.env && fly < 1 && (
        <div style={{position: 'absolute', left: ex - 260, top: ey - 170, width: 520, height: 340, transform: `rotate(${fly * -18}deg) scale(${lerp(1, 0.4, fly)})`, zIndex: 3}}>
          <svg width={520} height={340} viewBox="0 0 520 340" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
            <rect x="4" y="4" width="512" height="332" rx="28" fill="white" stroke={C.edge} strokeWidth="4"/>
            <path d="M4 330 L260 170 L516 330" fill="none" stroke={C.line} strokeWidth="4"/>
            <path d={`M8 12 L260 ${lerp(-150, 190, flap)} L512 12`} fill={flap > 0.5 ? '#F4F8FF' : 'white'} stroke={C.blue} strokeWidth="4" strokeLinejoin="round"/>
          </svg>
          {t >= T.seal && <div style={{position: 'absolute', left: 260 - 44, top: 150, transform: `scale(${pop(t, T.seal, 0.3)})`}}>{igLogo}</div>}
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 26, textAlign: 'center', font: `800 24px ${SANS}`, color: '#55554F'}}>3 prompts · for you</div>
        </div>
      )}
      {fly > 0 && fly < 1 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}><path d={`M540 1040 Q 800 900 ${ex} ${ey}`} fill="none" stroke="#8FB0F2" strokeWidth={6} strokeDasharray="16 14"/></svg>}
      <div style={{position: 'absolute', left: 110, top: 1440, width: 860, height: 130, ...panel, borderRadius: 65, display: 'flex', alignItems: 'center', gap: 18, padding: '0 20px 0 24px', ...enter(t, T.at, 0.3, 30),
        opacity: prog(t, T.at, 0.3) * (1 - prog(t, T.env, 0.3)), borderColor: sent ? C.blue : C.edge}}>
        {igLogo}
        <span style={{font: `600 30px ${SANS}`, color: '#8A8A86'}}>Comment</span>
        <span style={{font: `900 58px ${SANS}`, letterSpacing: 3, color: C.ink, padding: '0 10px', border: n ? `3px solid ${C.blue}` : 'none', background: n ? 'rgba(59,114,229,.1)' : 'none', borderRadius: 8}}>{keyword.slice(0, n)}</span>
        <span style={{marginLeft: 'auto', width: 88, height: 88, borderRadius: 44, background: C.blue, display: 'grid', placeItems: 'center', transform: `scale(${t > T.send - 0.05 && t < T.send + 0.1 ? 0.85 : 1})`}}>
          <svg width={40} height={40} viewBox="0 0 24 24"><path d="M3 11.5L21 3l-7.5 18-2.6-7.4L3 11.5z" fill="white"/></svg></span>
      </div>
      <RingPulse t={t} at={T.send} x={906} y={1505}/>
      {t >= T.fly + 0.15 && (
        <div style={{position: 'absolute', left: 540, top: 1000, transform: `translateX(-50%) scale(${pop(t, T.fly + 0.15, 0.3)})`, display: 'flex', alignItems: 'center', gap: 14, padding: '18px 34px', borderRadius: 999,
          ...panel, borderColor: '#BFE6CE', whiteSpace: 'nowrap'}}><CheckDot size={40}/><span style={{font: `800 36px ${SANS}`}}>Sent to your DMs</span></div>
      )}
    </>
  );
};

// ---------- follow-up teaser: next episode card that unlocks ----------
export const NextEpisode = ({t, at, unlockAt, y = 1400, title = 'My editing style'}) => {
  if (t < at) return null;
  const un = prog(t, unlockAt, 0.35);
  return (
    <>
      <div style={{position: 'absolute', left: 140, top: y, width: 800, height: 170, ...panel, borderRadius: 34, display: 'flex', alignItems: 'center', gap: 24, padding: '0 30px',
        borderColor: un > 0.5 ? C.blue : C.edge, ...enter(t, at, 0.35, 24)}}>
        <span style={{width: 110, height: 110, borderRadius: 26, background: un > 0.5 ? C.blue : C.soft, border: `2px solid ${un > 0.5 ? C.blue : C.line}`, display: 'grid', placeItems: 'center', fontSize: 52, flex: 'none',
          transform: `scale(${un > 0 && un < 1 ? 1 + 0.15 * Math.sin(Math.PI * un) : 1})`}}>{un > 0.5 ? '▶' : '🔒'}</span>
        <div>
          <div style={{font: `800 20px ${MONO}`, letterSpacing: 4, color: C.blue}}>NEXT EPISODE</div>
          <div style={{font: `italic 400 60px/1.1 ${SERIF}`}}>{title}</div>
        </div>
        <span style={{marginLeft: 'auto', font: `800 24px ${SANS}`, color: un > 0.5 ? C.green : '#A5A5A0'}}>{un > 0.5 ? 'Unlocked ✨' : 'Locked'}</span>
      </div>
      <Sparkles t={t} at={unlockAt} x={200} y={y + 20} n={6} spread={150}/>
    </>
  );
};
