// UI set v2 — made for AI-Editor-200K v02 (Projects/AI-Editor-200K/TREATMENT-v02.md), reusable.
import React from 'react';
import {Easing, Img, staticFile} from 'remotion';
import {C, SANS, SERIF, MONO, prog, pop, enter, lerp, clamp, CheckDot, Head} from './kit.jsx';
import {Logo} from './components.jsx';

const rnd = (k) => { const s = Math.sin(k * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const panel = {background: 'white', border: `2px solid ${C.edge}`, borderRadius: 26, boxShadow: '0 22px 60px rgba(0,0,0,.10)', boxSizing: 'border-box', fontFamily: SANS, color: C.ink};

// ---------- NLECard: an editing timeline that freezes ("stopped") and drops away ----------
const CLIPS = [[[0, 0.28, C.blue], [0.3, 0.62, '#8FB0F2'], [0.64, 1, C.blue]], [[0.06, 0.4, '#B49CF0'], [0.46, 0.9, '#B49CF0']], [[0, 0.55, '#7BC4A4'], [0.58, 0.82, '#F2C14E']]];
// hoursAt/hoursTo: an amber clock chip racing from 0 to `hoursTo` minutes ("spending hours on a timeline").
export const NLECard = ({t, at, stopAt, dropAt, x = 140, y = 520, w = 800, h = 250, stampText = '❚❚ STOPPED', hoursAt, hoursTo = 252, hoursDur = 0.8}) => {
  const run = Math.min(t, stopAt ?? t) - at;
  const ph = (run * 0.32) % 1;
  const g = stopAt !== undefined ? prog(t, stopAt, 0.25) : 0;
  const d = dropAt !== undefined ? prog(t, dropAt, 0.5, Easing.in(Easing.cubic)) : 0;
  if (d >= 1 || t < at) return null;
  const tw = w - 150;
  const e = prog(t, at, 0.3);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...panel, padding: '20px 26px',
      transform: `translateY(${(1 - e) * 16 + d * 900}px) rotate(${d * -16}deg)`, opacity: e * (1 - d * 0.6), filter: e < 1 ? `blur(${(1 - e) * 10}px)` : undefined}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 12, font: `600 20px ${SANS}`, color: '#8A8A86'}}>
        <span style={{display: 'flex', gap: 7}}>{[0, 1, 2].map((i) => <span key={i} style={{width: 11, height: 11, borderRadius: 6, background: '#D9D9D4'}}/>)}</span>
        Timeline · final_edit_v7
        {hoursAt !== undefined && t >= hoursAt ? (() => {
          const m = Math.round(lerp(0, hoursTo, prog(t, hoursAt, hoursDur, Easing.in(Easing.quad))));
          return <span style={{marginLeft: 'auto', padding: '6px 14px', borderRadius: 999, background: '#FFF4DB', border: '1.5px solid #F2DCA4', color: '#A16A07', font: `800 22px ${MONO}`,
            transform: `scale(${pop(t, hoursAt, 0.25)})`}}>⏱ {Math.floor(m / 60)}h {String(m % 60).padStart(2, '0')}m</span>;
        })() : <span style={{marginLeft: 'auto', font: `500 19px ${MONO}`}}>00:{String(Math.floor(run * 7) % 60).padStart(2, '0')}</span>}
      </div>
      <div style={{position: 'relative', marginTop: 18, marginLeft: 90, width: tw, filter: `grayscale(${g})`, opacity: 1 - 0.4 * g}}>
        {CLIPS.map((row, r) => (
          <div key={r} style={{position: 'relative', height: 40, marginBottom: 10}}>
            <span style={{position: 'absolute', left: -88, top: 9, font: `700 17px ${MONO}`, color: '#8A8A86'}}>{['V1', 'V2', 'A1'][r]}</span>
            {row.map(([a, b, col], i) => <span key={i} style={{position: 'absolute', left: a * tw, width: (b - a) * tw - 6, top: 0, height: 40, borderRadius: 8, background: col, border: '2px solid rgba(0,0,0,.08)', boxSizing: 'border-box'}}/>)}
          </div>
        ))}
        <span style={{position: 'absolute', left: ph * tw, top: -10, width: 4, height: 160, background: C.red, borderRadius: 2}}/>
        <span style={{position: 'absolute', left: ph * tw - 9, top: -18, width: 22, height: 14, background: C.red, borderRadius: 4}}/>
      </div>
      {stopAt !== undefined && t >= stopAt && (
        <div style={{position: 'absolute', right: 26, top: 64, padding: '10px 20px', borderRadius: 12, background: C.red, color: 'white', font: `900 28px ${SANS}`, letterSpacing: 2,
          transform: `scale(${pop(t, stopAt, 0.3)}) rotate(-6deg)`, boxShadow: '0 10px 24px rgba(229,72,77,.35)'}}>{stampText}</div>
      )}
    </div>
  );
};

// ---------- EditorPanel: Claude editing panel with clip rows ----------
// rows: [{thumb, name, landAt, from, to}] — progress fills between from..to, check at `to`.
export const EditorPanel = ({t, at, x = 90, y = 520, w = 900, rows, title = 'Claude', subtitle = 'Editing your videos', logoSlot = true}) => {
  const working = rows.some((r) => t >= r.from && t < r.to);
  const allDone = rows.every((r) => t >= r.to);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 150 + rows.length * 118, ...panel, ...enter(t, at, 0.35, 20)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '26px 30px', borderBottom: `2px solid ${C.line}`}}>
        {logoSlot && <span style={{width: 64, height: 64}}/>}
        <div><div style={{font: `800 32px ${SANS}`}}>{title}</div><div style={{font: `500 21px ${SANS}`, color: '#8A8A86'}}>{subtitle}</div></div>
        <span style={{marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 16px', borderRadius: 999, font: `700 20px ${SANS}`,
          background: allDone ? '#E5F6EC' : '#EAF1FF', color: allDone ? C.green : C.blue, border: `1.5px solid ${allDone ? '#BFE6CE' : '#BBD0FA'}`}}>
          ● {allDone ? 'Done' : working ? 'Editing' : 'Ready'}
        </span>
      </div>
      {rows.map((r, i) => {
        const l = prog(t, r.landAt, 0.3);
        const p = prog(t, r.from, r.to - r.from, Easing.inOut(Easing.quad));
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, height: 96, margin: '11px 22px', padding: '0 16px', borderRadius: 16, border: `2px solid ${C.line}`, background: C.soft,
            opacity: l, transform: `translateY(${(1 - l) * 30}px) scale(${lerp(0.9, 1, l)})`}}>
            <Img src={staticFile(r.thumb)} style={{width: 120, height: 68, objectFit: 'cover', borderRadius: 10, border: `2px solid ${C.edge}`}}/>
            <div style={{flex: 1}}>
              <div style={{font: `700 23px ${SANS}`}}>{r.name}</div>
              <div style={{marginTop: 10, height: 10, borderRadius: 5, background: C.line}}><div style={{height: 10, borderRadius: 5, width: `${p * 100}%`, background: C.blue}}/></div>
            </div>
            <div style={{width: 40}}>{t >= r.to ? <CheckDot size={36} s={pop(t, r.to)}/> : <span style={{font: `700 19px ${MONO}`, color: C.blue}}>{Math.round(p * 100)}%</span>}</div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- InsightsSheet: views count + 7-day chart sliding over the phone ----------
const DAYS = [0.03, 0.08, 0.17, 0.31, 0.5, 0.74, 1];
export const InsightsSheet = ({t, at, views = 200000, countAt, countDur = 1.0, chartAt, chartDur = 0.8, chipAt, igLogo, x = 90, y = 1060, w = 900, h = 560}) => {
  const s = prog(t, at, 0.45);
  const v = Math.round(lerp(0, views, prog(t, countAt, countDur, Easing.out(Easing.cubic))));
  const cp = prog(t, chartAt, chartDur, Easing.inOut(Easing.cubic));
  const cw = w - 100, ch = 170;
  const pts = DAYS.map((d, i) => [(i / 6) * cw, ch - d * ch]);
  const path = pts.map((q, i) => `${i ? 'L' : 'M'}${q[0]} ${q[1]}`).join(' ');
  const idx = cp * 6, i0 = Math.floor(idx), f = idx - i0, i1 = Math.min(i0 + 1, 6);
  const tip = [lerp(pts[i0][0], pts[i1][0], f), lerp(pts[i0][1], pts[i1][1], f)];
  return (
    <div style={{position: 'absolute', left: x, top: y + (1 - s) * 700, width: w, height: h, ...panel, borderRadius: 34, padding: '26px 40px', opacity: clamp(s * 2)}}>
      <div style={{width: 70, height: 7, borderRadius: 4, background: '#DADAD5', margin: '0 auto 18px'}}/>
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
        {igLogo}
        <span style={{font: `800 28px ${SANS}`}}>Reel insights</span>
        <span style={{marginLeft: 'auto', font: `600 21px ${SANS}`, color: '#8A8A86'}}>Last 7 days</span>
      </div>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 16, marginTop: 16}}>
        <span style={{font: `800 104px ${SANS}`, letterSpacing: -4, color: C.blue, fontVariantNumeric: 'tabular-nums'}}>{v.toLocaleString('en-US')}</span>
        <span style={{font: `600 30px ${SANS}`, color: '#55554F'}}>views</span>
      </div>
      <svg width={cw} height={ch + 40} style={{marginTop: 8, overflow: 'visible'}}>
        <defs>
          <linearGradient id="ins-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={C.blue} stopOpacity=".3"/><stop offset="1" stopColor={C.blue} stopOpacity="0"/></linearGradient>
          <clipPath id="ins-clip"><rect x={-10} y={-30} width={tip[0] + 10} height={ch + 60}/></clipPath>
        </defs>
        {[0, 0.5, 1].map((g) => <line key={g} x1={0} x2={cw} y1={ch * g} y2={ch * g} stroke={C.line} strokeWidth={2}/>)}
        <g clipPath="url(#ins-clip)">
          <path d={`${path} L${cw} ${ch} L0 ${ch}Z`} fill="url(#ins-fill)"/>
          <path d={path} fill="none" stroke={C.blue} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round"/>
        </g>
        {cp > 0 && <><circle cx={tip[0]} cy={tip[1]} r={22} fill={C.blue} opacity={0.18}/><circle cx={tip[0]} cy={tip[1]} r={10} fill="white" stroke={C.blue} strokeWidth={5}/></>}
        {DAYS.map((_, i) => <text key={i} x={(i / 6) * cw} y={ch + 34} textAnchor="middle" fontFamily="Manrope" fontWeight="700" fontSize="19" fill={i <= idx ? C.ink : '#B5B5B0'}>D{i + 1}</text>)}
      </svg>
      {chipAt !== undefined && t >= chipAt && (
        <div style={{position: 'absolute', right: 40, top: 150, padding: '10px 20px', borderRadius: 999, background: C.blue, color: 'white', font: `800 24px ${SANS}`,
          transform: `scale(${pop(t, chipAt, 0.3)})`, boxShadow: '0 10px 24px rgba(59,114,229,.35)'}}>7 days ✓</div>
      )}
    </div>
  );
};

// ---------- LogoTile: real-logo tile that pops, gets ✕, and flicks away ----------
export const LogoTile = ({t, at, xAt, flickAt, x, y, size = 230, logo, name, dir = [0, -1]}) => {
  if (t < at) return null;
  const xp = xAt !== undefined ? prog(t, xAt, 0.22) : 0;
  const f = flickAt !== undefined ? prog(t, flickAt, 0.45, Easing.in(Easing.cubic)) : 0;
  if (f >= 1) return null;
  const drift = Math.sin(t * 2 + x) * 6;
  const fx = dir[0] * 1100 * f, fy = dir[1] * 1100 * f;
  return (
    <div style={{position: 'absolute', left: x - size / 2 + fx, top: y - size / 2 + fy + drift, width: size, height: size,
      transform: `scale(${pop(t, at, 0.32)}) rotate(${f * 40 * (dir[0] || 1)}deg)`}}>
      {f > 0 && (
        <svg width={600} height={600} style={{position: 'absolute', left: size / 2 - 300, top: size / 2 - 300, overflow: 'visible'}}>
          {[-0.25, 0, 0.25].map((o, i) => (
            <line key={i} x1={300 - dir[0] * size * 0.6 - dir[1] * o * size} y1={300 - dir[1] * size * 0.6 + dir[0] * o * size}
              x2={300 - dir[0] * size * (0.6 + 1.6 * f) - dir[1] * o * size} y2={300 - dir[1] * size * (0.6 + 1.6 * f) + dir[0] * o * size}
              stroke={C.red} strokeWidth={5} strokeLinecap="round" strokeDasharray="16 12" opacity={0.8}/>
          ))}
        </svg>
      )}
      <div style={{position: 'absolute', inset: 0, ...panel, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14,
        borderColor: xp > 0.5 ? '#F4C2BE' : C.edge}}>
        <div style={{filter: `grayscale(${xp})`, opacity: 1 - 0.5 * xp}}>{logo}</div>
        <span style={{position: 'relative', font: `700 24px ${SANS}`, color: xp > 0.5 ? '#8A8A86' : C.ink}}>
          {name}<span style={{position: 'absolute', left: -4, right: -4, top: '52%', height: 4, background: C.red, transform: `scaleX(${xp})`, transformOrigin: 'left'}}/>
        </span>
      </div>
      {xAt !== undefined && t >= xAt && (
        <div style={{position: 'absolute', right: -16, top: -16, width: 64, height: 64, borderRadius: 32, background: C.red, color: 'white', display: 'grid', placeItems: 'center',
          font: `900 34px ${SANS}`, border: '4px solid white', boxShadow: '0 8px 20px rgba(229,72,77,.35)', transform: `scale(${pop(t, xAt, 0.26)})`}}>✕</div>
      )}
    </div>
  );
};

// ---------- PromptBar: wide "ask to edit" bar; avatar slot on the left for the actor ----------
export const PromptBar = ({t, at, text, typeAt, cps = 40, sendAt, x = 90, y = 800, w = 900, placeholder = 'Ask Claude to edit…', chips = ['+ Add clips', '200K style', 'All sources']}) => {
  const n = Math.floor(clamp((t - typeAt) * cps, 0, text.length));
  const press = sendAt !== undefined && t > sendAt - 0.06 && t < sendAt + 0.1;
  const sent = sendAt !== undefined && t >= sendAt;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, ...enter(t, at, 0.35, 20)}}>
      <div style={{...panel, borderRadius: 30, padding: '26px 26px 22px 132px', minHeight: 170, borderColor: sent ? C.blue : C.edge, boxShadow: sent ? '0 0 0 8px rgba(59,114,229,.12), 0 22px 60px rgba(0,0,0,.1)' : panel.boxShadow}}>
        <div style={{font: `600 34px/1.35 ${SANS}`, color: n ? C.ink : '#A5A5A0', minHeight: 92}}>
          {n ? text.slice(0, n) : placeholder}{!sent && t >= typeAt && Math.floor(t * 2.5) % 2 === 0 ? <span style={{color: C.blue}}>|</span> : ''}
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 10}}>
          {chips.map((c, i) => <span key={c} style={{padding: '7px 14px', borderRadius: 10, border: `1.5px solid ${i === 1 ? '#BBD0FA' : C.line}`, background: i === 1 ? '#EAF1FF' : C.soft, color: i === 1 ? C.blue : '#55554F', font: `600 19px ${SANS}`}}>{c}</span>)}
          <span style={{marginLeft: 'auto', width: 62, height: 62, borderRadius: 31, background: C.blue, color: 'white', display: 'grid', placeItems: 'center', font: `800 30px ${SANS}`,
            transform: `scale(${press ? 0.86 : 1})`, boxShadow: '0 8px 20px rgba(59,114,229,.4)'}}>↑</span>
        </div>
      </div>
    </div>
  );
};

// ---------- TrackPanel: one panel that morphs through the edit steps ----------
// steps: [{from, kind: 'takes'|'captions'|'keys'|'export', label, cutAt?, words?: [{w, t}], doneAt?}]
const BARS = Array.from({length: 54}, (_, i) => 0.25 + 0.75 * Math.abs(Math.sin(i * 0.9) * 0.6 + rnd(i) * 0.4));
const BAD = (i) => (i >= 9 && i <= 14) || (i >= 26 && i <= 30) || (i >= 41 && i <= 45);
const TrackBody = ({t, s, w}) => {
  if (s.kind === 'takes') {
    const c = prog(t, s.cutAt, 0.35, Easing.inOut(Easing.cubic));
    return (
      <div style={{display: 'flex', alignItems: 'center', height: 120, gap: 4}}>
        {BARS.map((b, i) => {
          const bad = BAD(i);
          return <span key={i} style={{width: bad ? 11 * (1 - c) : 11, marginRight: bad && c > 0.95 ? -4 : 0, height: 110 * b, borderRadius: 4, background: bad ? C.red : C.blue, opacity: bad ? 1 - c * 0.8 : 1}}/>;
        })}
        {t >= s.cutAt && <span style={{marginLeft: 'auto', padding: '8px 16px', borderRadius: 999, background: '#FDECEA', color: '#D2463E', border: '1.5px solid #F4C2BE', font: `800 21px ${SANS}`, transform: `scale(${pop(t, s.cutAt + 0.2)})`}}>−3 bad takes</span>}
      </div>
    );
  }
  if (s.kind === 'music') {
    // a music bed slides under the voice track; notes pop along it
    const m = prog(t, s.from + 0.05, 0.5, Easing.out(Easing.cubic));
    const tw = w - 60;
    return (
      <div style={{position: 'relative', height: 120}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 4, height: 54}}>
          {BARS.slice(0, 44).map((b, i) => <span key={i} style={{width: 11, height: 46 * b, borderRadius: 4, background: '#B9CCF5'}}/>)}
        </div>
        <div style={{position: 'absolute', left: 0, top: 64, height: 48, width: tw * m, borderRadius: 12, background: 'linear-gradient(90deg, #3B72E5, #6A97F2)', overflow: 'hidden'}}>
          <svg width={tw} height={48}><path d={`M0 24 ${Array.from({length: 40}, (_, i) => `Q ${i * 22 + 11} ${i % 2 ? 8 : 40} ${(i + 1) * 22} 24`).join(' ')}`} fill="none" stroke="white" strokeWidth={3} opacity={0.7}/></svg>
        </div>
        {[0.15, 0.4, 0.65, 0.88].map((x, i) => t >= s.from + 0.1 + i * 0.1 && (
          <span key={i} style={{position: 'absolute', left: x * tw * m - 14, top: 58 - pop(t, s.from + 0.1 + i * 0.1, 0.3) * 16, font: `900 34px ${SANS}`, color: C.blue}}>♪</span>
        ))}
      </div>
    );
  }
  if (s.kind === 'moments') {
    // six mini frames of the footage; picks get a blue border and a star, the rest dim
    const moods = [null, 'wide', 'happy', 'focus', null, 'happy'];
    return (
      <div style={{display: 'flex', alignItems: 'center', height: 120, gap: 14}}>
        {moods.map((m, i) => {
          const pick = (s.picks ?? []).find((q) => q.i === i);
          const on = pick && t >= pick.at;
          const dim = (s.picks ?? []).some((q) => t >= q.at) && !on;
          return (
            <div key={i} style={{position: 'relative', width: 116, height: 112, borderRadius: 14, overflow: 'hidden', boxSizing: 'border-box', background: '#ECECE8',
              border: `3px solid ${on ? C.blue : C.edge}`, opacity: dim ? 0.45 : 1, transform: `scale(${on ? pop(t, pick.at, 0.3) * 1.06 : 1})`, ...enter(t, s.from + i * 0.05, 0.25, 8)}}>
              <Head t={t + i} x={58} y={62} size={104} mood={m}/>
              {on && <span style={{position: 'absolute', right: 4, top: 4, width: 32, height: 32, borderRadius: 16, background: '#F2C14E', display: 'grid', placeItems: 'center', font: `900 20px ${SANS}`}}>★</span>}
            </div>
          );
        })}
      </div>
    );
  }
  if (s.kind === 'captions') {
    return (
      <div style={{display: 'flex', alignItems: 'center', height: 120, gap: 12, flexWrap: 'wrap'}}>
        {s.words.map((x, i) => t >= x.t && (
          <span key={i} style={{padding: '12px 20px', borderRadius: 12, background: i % 3 === 2 ? C.blue : 'white', color: i % 3 === 2 ? 'white' : C.ink, border: `2px solid ${i % 3 === 2 ? C.blue : C.edge}`,
            font: i % 3 === 1 ? `italic 400 34px ${SERIF}` : `700 28px ${SANS}`, transform: `scale(${pop(t, x.t, 0.25)})`}}>{x.w}</span>
        ))}
      </div>
    );
  }
  if (s.kind === 'keys') {
    const keys = [0.04, 0.3, 0.55, 0.8, 0.97];
    const draw = prog(t, s.from + 0.1, 0.7);
    const ph = prog(t, s.from + 0.2, 0.9, Easing.linear);
    const tw = w - 60;
    return (
      <svg width={tw} height={120} style={{overflow: 'visible'}}>
        <line x1={0} x2={tw} y1={100} y2={100} stroke={C.line} strokeWidth={3}/>
        <path d={`M${keys[0] * tw} 100 C ${0.17 * tw} 100, ${0.17 * tw} 20, ${keys[1] * tw} 20 S ${0.45 * tw} 100, ${keys[2] * tw} 70 S ${0.7 * tw} 10, ${keys[3] * tw} 30 S ${0.92 * tw} 100, ${keys[4] * tw} 100`}
          fill="none" stroke={C.blue} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw}/>
        {keys.map((k, i) => {
          const p = pop(t, s.from + 0.08 + i * 0.1, 0.25);
          return (
            <g key={i} transform={`translate(${k * tw} 100) rotate(45) scale(${p})`}>
              <rect x={-12} y={-12} width={24} height={24} rx={4} fill={i % 2 ? C.blue : 'white'} stroke={C.blue} strokeWidth={4}/>
            </g>
          );
        })}
        <line x1={ph * tw} x2={ph * tw} y1={0} y2={118} stroke={C.red} strokeWidth={4}/>
      </svg>
    );
  }
  const p = prog(t, s.from + 0.05, (s.doneAt ?? s.from + 1) - s.from - 0.05, Easing.inOut(Easing.quad));
  const done = t >= (s.doneAt ?? 1e9);
  return (
    <div style={{height: 120, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16}}>
      <div style={{display: 'flex', font: `600 22px ${MONO}`, color: '#55554F'}}>1080×1920 · 30 fps · −14 LUFS<span style={{marginLeft: 'auto', color: done ? C.green : C.blue, fontFamily: SANS, fontWeight: 800}}>{done ? (s.doneText ?? '✓ Ready to post') : `${Math.round(p * 100)}%`}</span></div>
      <div style={{height: 22, borderRadius: 11, background: C.line, overflow: 'hidden'}}><div style={{height: 22, width: `${p * 100}%`, background: done ? C.green : C.blue, borderRadius: 11}}/></div>
    </div>
  );
};
export const TrackPanel = ({t, at, steps, x = 90, y = 1250, w = 900}) => {
  const i = Math.max(0, steps.findIndex((s, k) => t >= s.from && t < (steps[k + 1]?.from ?? 1e9)));
  const s = steps[i];
  const swapIn = prog(t, s.from, 0.22);
  const next = steps[i + 1];
  const swapOut = next ? prog(t, next.from - 0.12, 0.12) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: 250, ...panel, padding: '22px 30px', ...enter(t, at, 0.35, 20)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14}}>
        {steps.map((q, k) => (
          <span key={k} style={{flex: 1, height: 7, borderRadius: 4, background: k < i || (k === i && t >= (q.doneAt ?? 1e9)) ? C.green : k === i ? C.blue : C.line}}/>
        ))}
      </div>
      <div style={{display: 'flex', alignItems: 'center', font: `800 26px ${SANS}`, opacity: swapIn * (1 - swapOut), filter: `blur(${(1 - swapIn) * 8 + swapOut * 8}px)`}}>
        {s.label}<span style={{marginLeft: 'auto', font: `600 20px ${SANS}`, color: '#8A8A86'}}>step {i + 1} of {steps.length}</span>
      </div>
      <div style={{marginTop: 6, opacity: swapIn * (1 - swapOut), filter: `blur(${(1 - swapIn) * 8 + swapOut * 8}px)`, transform: `translateY(${(1 - swapIn) * 14}px)`}}>
        <TrackBody t={t} s={s} w={w}/>
      </div>
    </div>
  );
};

// ---------- FeedConveyor: identical template videos scrolling, freezing on "same" ----------
export const FeedConveyor = ({t, at, freezeAt, markAt, x = 105, y = 470, w = 870, h = 1080, cols = 3}) => {
  const cw = (w - (cols - 1) * 28) / cols, chh = cw * 1.5;
  const speed = 260;
  // integrate a speed that eases to zero at freezeAt
  const tt = Math.max(0, t - at);
  const fz = freezeAt - at;
  const travel = tt < fz ? speed * tt : speed * fz + speed * 0.35 * (1 - Math.exp(-(tt - fz) / 0.35));
  const m = markAt !== undefined ? prog(t, markAt, 0.35) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', opacity: prog(t, at, 0.4),
      WebkitMaskImage: 'linear-gradient(transparent, #000 12%, #000 88%, transparent)'}}>
      {Array.from({length: cols}, (_, c) => {
        const off = (travel * (c === 1 ? 1.25 : 1) + c * 150) % (chh + 28);
        return Array.from({length: 5}, (_, r) => {
          const top = r * (chh + 28) - off;
          return (
            <div key={`${c}-${r}`} style={{position: 'absolute', left: c * (cw + 28), top, width: cw, height: chh, borderRadius: 18, overflow: 'hidden', background: '#1B1B1B', border: `2px solid ${m > 0.5 ? C.blue : '#2E2E2E'}`, boxSizing: 'border-box'}}>
              <div style={{height: chh * 0.62, background: 'linear-gradient(160deg, #3A3A3A, #222)', display: 'grid', placeItems: 'center'}}><div style={{width: 70, height: 70, borderRadius: 35, background: '#555'}}/></div>
              <div style={{margin: '-30px 16px 0', position: 'relative', padding: '6px 0', textAlign: 'center', background: '#F2D24E', color: '#111', font: `900 17px ${SANS}`, borderRadius: 4}}>WAIT FOR IT…</div>
              <div style={{margin: '16px 16px 0', height: 11, borderRadius: 6, background: '#333'}}/>
              <div style={{margin: '9px 16px 0', height: 11, width: '55%', borderRadius: 6, background: '#2A2A2A'}}/>
              {m > 0 && <div style={{position: 'absolute', right: 10, top: 10, width: 44, height: 44, borderRadius: 22, background: C.blue, color: 'white', display: 'grid', placeItems: 'center', font: `900 28px ${SANS}`, transform: `scale(${pop(t, markAt + c * 0.05 + r * 0.03, 0.25)})`}}>=</div>}
            </div>
          );
        });
      })}
    </div>
  );
};

// ---------- StyleOrbit: style chips orbiting the big head ----------
// chips: [{at, node}] — each node is a 150×150 card body.
// Render twice around the head: layer="back" (upper half of the orbit, behind) and layer="front".
export const StyleOrbit = ({t, cx = 540, cy = 1040, rx = 410, ry = 330, chips, spin = 22, start = -90, layer = 'front'}) => (
  <>
    {chips.map((c, i) => {
      if (t < c.at) return null;
      const a = ((start + (360 / chips.length) * i + t * spin) * Math.PI) / 180;
      if ((Math.sin(a) < -0.15) !== (layer === 'back')) return null;
      const x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
      const depth = lerp(0.82, 1.05, (Math.sin(a) + 1) / 2);
      return (
        <div key={i} style={{position: 'absolute', left: x - 80, top: y - 80, width: 160, height: 160, ...panel, borderRadius: 24, display: 'grid', placeItems: 'center',
          borderColor: i === 1 ? C.blue : C.edge, transform: `scale(${pop(t, c.at, 0.32) * depth}) rotate(${Math.sin(t * 1.5 + i) * 4}deg)`}}>{c.node}</div>
      );
    })}
  </>
);
