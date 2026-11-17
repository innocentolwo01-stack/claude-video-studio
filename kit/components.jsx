// UI vocabulary for docs/STYLE-GUIDE.md §8 — all 17 components.
// Every component takes the absolute time `t` and a start time `at`; layout is in 1080×1920 px.
import {BRAND} from '../brand.js';
import React from 'react';
import {Easing, staticFile, Sequence, OffthreadVideo, Img} from 'remotion';
import {C, SANS, SERIF, MONO, prog, pop, enter, lerp, clamp, Card, Chip, Spinner, CheckDot, Roll, Head, cursorTip, Ripple} from './kit.jsx';

export const tone = (theme) => theme === 'white'
  ? {fg: C.ink, sub: '#55554F', mute: '#8A8A86', line: C.line, fill: C.soft, raised: '#FFFFFF'}
  : {fg: '#F2F2F2', sub: '#B4B4B4', mute: '#7C7C7C', line: '#262626', fill: 'rgba(255,255,255,.05)', raised: '#1B1B1B'};
const pad2 = (n) => String(n).padStart(2, '0');

// ---------- shared bits ----------
export const Bot = ({size = 40, color = 'white'}) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round">
    <rect x="8" y="13" width="24" height="18" rx="6"/><path d="M20 13V8"/><circle cx="20" cy="7" r="1.6" fill={color}/>
    <circle cx="15.5" cy="22" r="1.8" fill={color} stroke="none"/><circle cx="24.5" cy="22" r="1.8" fill={color} stroke="none"/>
  </svg>
);

export const Avatar = ({t, size = 108}) => (
  <div style={{position: 'relative', width: size, height: size, borderRadius: '50%', background: 'white', border: `2px solid ${C.edge}`, overflow: 'hidden', flex: 'none', boxSizing: 'border-box'}}>
    <Head t={t} x={size / 2} y={size / 2 + 4} size={size * 1.12}/>
  </div>
);

// Logo slot: pass `src` (file in public/) for real brand logos; otherwise a monogram tile.
export const Logo = ({src, label = '?', color = C.blue, size = 56, radius = 14}) => src
  ? <Img src={staticFile(src)} style={{width: size, height: size, borderRadius: radius, objectFit: 'contain', flex: 'none'}}/>
  : <div style={{width: size, height: size, borderRadius: radius, background: color, color: 'white', display: 'grid', placeItems: 'center', font: `800 ${size * 0.42}px ${SANS}`, flex: 'none'}}>{label}</div>;

const TermIcon = ({size = 34}) => (
  <div style={{width: size, height: size, borderRadius: size * 0.24, background: C.ink, color: 'white', display: 'grid', placeItems: 'center', font: `700 ${size * 0.47}px ${MONO}`, flex: 'none'}}>{'>_'}</div>
);

const Dots = ({theme}) => (
  <div style={{display: 'flex', gap: 9}}>{[0, 1, 2].map((k) => <span key={k} style={{width: 12, height: 12, borderRadius: 6, background: theme === 'white' ? '#D9D9D4' : '#3A3A3A'}}/>)}</div>
);

// Head as cursor that walks a path of [x, y, time] waypoints (pointer tip lands on x, y) and clicks.
export const HeadCursor = ({t, path, clicks = [], size = 150, from}) => {
  const start = from ?? path[0][2];
  if (t < start) return null;
  let [px, py] = path[0];
  for (let k = 1; k < path.length; k++) {
    if (t >= path[k - 1][2]) {
      const p = prog(t, path[k - 1][2], path[k][2] - path[k - 1][2], Easing.inOut(Easing.cubic));
      px = lerp(path[k - 1][0], path[k][0], p); py = lerp(path[k - 1][1], path[k][1], p);
    }
  }
  const tip = cursorTip(size);
  const pressed = clicks.some((c) => t >= c - 0.05 && t < c + 0.1);
  const s = pressed ? 0.9 : 1;
  return (
    <>
      {clicks.map((c, k) => {
        const at = path.reduce((best, w) => (Math.abs(w[2] - c) < Math.abs(best[2] - c) ? w : best), path[0]);
        return <Ripple key={k} t={t} at={c} x={at[0]} y={at[1]}/>;
      })}
      {/* origin 0 0 so the press scales around the tip (the default center origin shifted the head ~10% off the click) */}
      <div style={{position: 'absolute', left: 0, top: 0, transform: `translate(${px}px, ${py}px) scale(${s}) translate(${-px}px, ${-py}px)`, transformOrigin: '0 0', width: 1080, height: 1920, pointerEvents: 'none'}}>
        <Head t={t} x={px - tip[0]} y={py - tip[1]} size={size} cursor={1} opening={0.03}/>
      </div>
    </>
  );
};

// ---------- Phone (Reels frame) ----------
// clips: [{from, to, src}] — seconds on the timeline, src = start second in `video` (muted).
const fmtK = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${Math.round(n / 1e3)}K` : `${Math.round(n)}`);
export const Phone = ({t, at, x = 540, y = 960, w = 460, video, clips = [], views, viewsAt, viewsDur = 0.9, handle = BRAND.handle.replace(/^@/, ''), ring = C.blue, badge, children}) => {
  const h = (w * 16) / 9;
  const v = views && viewsAt !== undefined ? lerp(0, views, prog(t, viewsAt, viewsDur, Easing.out(Easing.cubic))) : views;
  return (
    <div style={{position: 'absolute', left: x - w / 2 - 14, top: y - h / 2 - 14, width: w + 28, height: h + 28, borderRadius: 58, boxSizing: 'border-box',
      background: '#0E0E0E', border: `5px solid ${ring}`, boxShadow: `0 30px 80px rgba(0,0,0,.18), 0 0 0 10px ${ring}22`, ...enter(t, at, 0.35, 30)}}>
      <div style={{position: 'absolute', left: 9, top: 9, right: 9, bottom: 9, borderRadius: 46, overflow: 'hidden', background: 'white'}}>
        {clips.map((c, i) => (
          <Sequence key={i} from={Math.round(c.from * 30)} durationInFrames={Math.max(1, Math.round((c.to - c.from) * 30))}>
            <OffthreadVideo src={staticFile(video)} trimBefore={Math.round(c.src * 30)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}}/>
          </Sequence>
        ))}
        {children}
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 190, background: 'linear-gradient(transparent, rgba(0,0,0,.55))'}}/>
        <div style={{position: 'absolute', left: 22, bottom: 24, color: 'white', font: `700 22px ${SANS}`}}>@{handle}</div>
        {views !== undefined && (
          <div style={{position: 'absolute', left: 22, bottom: 62, display: 'flex', alignItems: 'center', gap: 8, padding: '8px 16px', borderRadius: 999, background: C.blue,
            color: 'white', font: `800 26px ${SANS}`, fontVariantNumeric: 'tabular-nums', boxShadow: '0 6px 18px rgba(59,114,229,.45)'}}>▶ {fmtK(v)} views</div>
        )}
        <div style={{position: 'absolute', right: 18, bottom: 70, display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'center', color: 'white', font: `700 18px ${SANS}`}}>
          {['♥', '💬', '➤'].map((g) => <span key={g} style={{fontSize: 34, textShadow: '0 2px 8px rgba(0,0,0,.4)'}}>{g}</span>)}
        </div>
      </div>
      {badge}
    </div>
  );
};

// ---------- 1 · GitHub repo card ----------
export const RepoCard = ({t, at, y = 500, theme = 'white', owner, name, desc, stars, starsTo, starAt, forks, license = 'MIT license', icon}) => {
  const k = tone(theme);
  const on = starAt ? prog(t, starAt, 0.15) : 0;
  return (
    <Card t={t} at={at} y={y} h={330} theme={theme}>
      <div style={{padding: '34px 40px'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          {icon ?? <TermIcon size={58}/>}
          <div>
            <div style={{font: `500 22px ${SANS}`, color: k.mute}}>{owner} /</div>
            <div style={{font: `700 34px ${SANS}`, letterSpacing: -0.5}}>{name}</div>
          </div>
          <Chip style={{marginLeft: 'auto'}} color={k.mute} bg={k.fill}>Public</Chip>
        </div>
        <div style={{font: `500 24px/1.45 ${SANS}`, color: k.sub, marginTop: 22}}>{desc}</div>
        <div style={{display: 'flex', gap: 14, marginTop: 30, alignItems: 'center'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '10px 18px', borderRadius: 12,
            background: on > 0 ? `rgba(59,114,229,${0.12 * on})` : k.fill, border: `2px solid ${on > 0 ? `rgba(59,114,229,${on})` : k.line}`,
            font: `700 22px ${SANS}`, transform: `scale(${starAt && t > starAt ? pop(t, starAt) || 1 : 1})`}}>
            <span style={{color: on > 0.5 ? C.amber : k.mute}}>★</span> Star
            <span style={{color: k.sub, fontWeight: 600}}>{starsTo && starAt ? <Roll t={t} at={starAt + 0.08} from={stars} to={starsTo}/> : stars}</span>
          </div>
          <div style={{padding: '10px 18px', borderRadius: 12, background: k.fill, border: `2px solid ${k.line}`, font: `700 22px ${SANS}`}}>⑂ Fork <span style={{color: k.sub, fontWeight: 600}}>{forks}</span></div>
          <span style={{font: `500 22px ${SANS}`, color: k.mute}}>{license}</span>
        </div>
      </div>
    </Card>
  );
};

// ---------- 2 · Big stat counter (ring gauge) ----------
// solid: fill the dial with `color` and draw the numbers in white (for brand-color moments).
export const StatCounter = ({t, at, to, from = 0, dur = 1.3, suffix = '+', label = 'GITHUB STARS', theme = 'white', color = '#E2A93B', cx = 540, cy = 930, r = 230, icon = '★', solid = false}) => {
  const k = tone(theme);
  const p = prog(t, at + 0.25, dur, Easing.out(Easing.cubic));
  const done = t >= at + 0.25 + dur;
  const v = Math.round(lerp(from, to, p)).toLocaleString('en-US');
  const N = 72;
  return (
    <div style={{position: 'absolute', left: cx - r - 60, top: cy - r - 60, width: (r + 60) * 2, height: (r + 60) * 2, ...enter(t, at, 0.35, 20)}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: `radial-gradient(circle, ${color}${theme === 'white' ? '30' : '55'} 0%, transparent 65%)`, opacity: 0.4 + 0.6 * p}}/>
      <svg width={(r + 60) * 2} height={(r + 60) * 2} style={{position: 'absolute', inset: 0}}>
        <g transform={`translate(${r + 60} ${r + 60})`}>
          {solid && <defs><radialGradient id="sc-solid" cx="35%" cy="30%"><stop offset="0" stopColor="#5B8CF0"/><stop offset="1" stopColor={color}/></radialGradient></defs>}
          <circle r={r - 26} fill={solid ? 'url(#sc-solid)' : theme === 'white' ? '#FFFFFF' : '#0E0E0E'} stroke={solid ? color : k.line} strokeWidth={2}/>
          {Array.from({length: N}, (_, i) => {
            const a = (i / N) * Math.PI * 2 - Math.PI / 2;
            const lit = i / N <= p;
            const long = i % 6 === 0;
            return <line key={i} x1={Math.cos(a) * (r - 4)} y1={Math.sin(a) * (r - 4)} x2={Math.cos(a) * (r + (long ? 16 : 8))} y2={Math.sin(a) * (r + (long ? 16 : 8))}
              stroke={lit ? color : k.line} strokeWidth={long ? 4 : 2.5} strokeLinecap="round"/>;
          })}
          <circle r={r + 30} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" pathLength={1}
            strokeDasharray={`${p} 1`} transform="rotate(-90)" opacity={0.9}/>
          {p > 0 && p < 1 && (() => { const a = p * Math.PI * 2 - Math.PI / 2; return <circle cx={Math.cos(a) * (r + 30)} cy={Math.sin(a) * (r + 30)} r={8} fill="white" stroke={color} strokeWidth={3}/>; })()}
        </g>
      </svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{font: `400 64px ${SANS}`, color: solid ? 'white' : done ? color : k.mute, transform: `scale(${pop(t, at + 0.1) || 0.6})`}}>{icon}</div>
        <div style={{font: `800 ${Math.min(104, ((r - 26) * 2 * 0.8) / ((to.toLocaleString('en-US').length + suffix.length) * 0.6))}px ${SANS}`, letterSpacing: -3, color: solid ? 'white' : k.fg, fontVariantNumeric: 'tabular-nums', display: 'flex', alignItems: 'baseline'}}>
          {v}<span style={{color: solid ? '#CFE0FF' : color, transform: `scale(${done ? pop(t, at + 0.25 + dur) : 0})`, display: 'inline-block'}}>{suffix}</span>
        </div>
        <div style={{font: `700 22px ${SANS}`, letterSpacing: 6, color: solid ? 'rgba(255,255,255,.8)' : k.mute, marginTop: 6}}>{label}</div>
      </div>
    </div>
  );
};

// ---------- 3 · Series card ("Day 07") ----------
export const SeriesCard = ({t, at, day, total = 7, series = 'TOOLS YOU SHOULD KNOW', handle = BRAND.handle, nextAt, theme = 'white', y = 520}) => {
  const k = tone(theme);
  return (
    <Card t={t} at={at} y={y} h={nextAt ? 520 : 460} theme={theme}>
      <div style={{padding: '30px 40px'}}>
        <div style={{display: 'flex', alignItems: 'center'}}>
          <span style={{font: `800 18px ${SANS}`, letterSpacing: 3, color: k.mute}}><span style={{color: C.green}}>●</span> {series}</span>
          <span style={{marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10, font: `700 20px ${SANS}`}}><Avatar t={t} size={38}/>{handle}</span>
        </div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 6, height: 190}}>
          <span style={{font: `italic 400 150px ${SERIF}`, letterSpacing: -2}}>Day</span>
          <span style={{font: `800 168px ${SANS}`, letterSpacing: -6}}><Roll t={t} at={at + 0.45} from={pad2(day - 1)} to={pad2(day)} dur={0.4}/></span>
        </div>
        <div style={{display: 'flex', gap: 12, marginTop: 38}}>
          {Array.from({length: total + 1}, (_, i) => {
            const n = i + 1;
            const past = n < day, today = n === day, future = n > day;
            const s = today ? pop(t, at + 0.35 + i * 0.06 + 0.2) : 1;
            return (
              <div key={n} style={{width: 92, height: 104, borderRadius: 16, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4,
                background: today ? C.blue : k.fill, color: today ? 'white' : future ? k.mute : k.fg, border: today ? 'none' : `1.5px solid ${k.line}`,
                transform: `scale(${today ? 1.08 * s : 1})`, ...enter(t, at + 0.2 + i * 0.05, 0.25, 10)}}>
                <span style={{font: `700 13px ${SANS}`, letterSpacing: 2, opacity: 0.7}}>{today ? 'TODAY' : 'DAY'}</span>
                <span style={{font: `800 32px ${SANS}`}}>{pad2(n)}</span>
                {past && <CheckDot size={20} s={pop(t, at + 0.35 + i * 0.06)}/>}
                {future && <span style={{fontSize: 16}}>🔒</span>}
              </div>
            );
          })}
        </div>
        {nextAt && (
          <div style={{marginTop: 22, ...enter(t, nextAt, 0.3, 10)}}>
            <Chip color={k.fg} bg={k.fill} style={{border: `1.5px solid ${k.line}`}}>🔔 Day {day + 1} drops tomorrow · don't miss it</Chip>
          </div>
        )}
      </div>
    </Card>
  );
};

// ---------- 4 · Chat window ----------
export const ChatWindow = ({t, at, name = 'Assistant', logo, prompt, typeAt, sendAt, skill, skillAt, reply, replyAt, theme = 'white', y = 500, h = 620, cps = 26, wps = 14}) => {
  const k = tone(theme);
  const typed = prompt.slice(0, Math.floor(clamp((t - typeAt) * cps, 0, prompt.length)));
  const sent = t >= sendAt;
  const words = reply.split(' ');
  const shown = Math.floor(clamp((t - replyAt) * wps, 0, words.length));
  return (
    <Card t={t} at={at} y={y} h={h} theme={theme} style={{background: theme === 'white' ? '#FBFAF7' : C.card}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '22px 30px', borderBottom: `1.5px solid ${k.line}`}}>
        {logo ?? <Logo label="✳" color="#D97757" size={40} radius={10}/>}
        <span style={{font: `700 26px ${SANS}`}}>{name}</span>
        <span style={{marginLeft: 'auto', font: `500 20px ${SANS}`, color: k.mute}}>New chat</span>
      </div>
      <div style={{padding: '28px 30px'}}>
        {sent && (
          <div style={{display: 'flex', justifyContent: 'flex-end', ...enter(t, sendAt, 0.3, 30)}}>
            <div style={{maxWidth: 620, padding: '16px 22px', borderRadius: 20, background: theme === 'white' ? '#F1EFE9' : '#242424', border: `1.5px solid ${theme === 'white' ? '#E2DFD6' : '#333'}`, font: `500 25px/1.4 ${SANS}`}}>{prompt}</div>
          </div>
        )}
        {skill && t >= skillAt && (
          <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 26, ...enter(t, skillAt, 0.25, 8)}}>
            {t >= skillAt + 0.35 ? <CheckDot size={26} s={pop(t, skillAt + 0.35)}/> : <Spinner t={t} size={26}/>}
            <span style={{font: `700 22px ${SANS}`}}>Skill</span>
            <span style={{font: `500 21px ${MONO}`, color: k.mute}}>({skill})</span>
          </div>
        )}
        {t >= replyAt && (
          <div style={{font: `italic 400 40px/1.25 ${SERIF}`, marginTop: 24, color: k.fg}}>
            {words.map((w, i) => <span key={i} style={{opacity: i < shown ? 1 : 0, filter: i === shown - 1 ? 'blur(1px)' : undefined}}>{w} </span>)}
          </div>
        )}
      </div>
      <div style={{position: 'absolute', left: 26, right: 26, bottom: 26, minHeight: 72, borderRadius: 20, background: theme === 'white' ? 'white' : '#1A1A1A', border: `1.5px solid ${k.line}`,
        display: 'flex', alignItems: 'center', padding: '10px 14px 10px 24px', boxShadow: theme === 'white' ? '0 6px 20px rgba(0,0,0,.05)' : 'none'}}>
        <span style={{font: `500 24px ${SANS}`, color: sent ? k.mute : k.fg}}>{sent ? `Reply to ${name}…` : typed}{!sent && t > typeAt && Math.floor(t * 2.5) % 2 === 0 ? '|' : ''}</span>
        <div style={{marginLeft: 'auto', width: 46, height: 46, borderRadius: 12, background: '#D97757', color: 'white', display: 'grid', placeItems: 'center', font: `800 22px ${SANS}`,
          transform: `scale(${t > sendAt - 0.08 && t < sendAt + 0.06 ? 0.88 : 1})`}}>↑</div>
      </div>
    </Card>
  );
};

// ---------- 5 · Terminal ----------
// lines: [{kind: 'cmd' | 'ok' | 'out', text, at, cps?}]
export const Terminal = ({t, at, title = 'terminal', lines, theme = 'dark', y = 640, h = 420}) => {
  const k = tone(theme);
  const activeCmd = [...lines].reverse().find((l) => l.kind === 'cmd' && t >= l.at);
  return (
    <Card t={t} at={at} y={y} h={h} theme={theme}>
      <div style={{display: 'flex', alignItems: 'center', padding: '18px 24px', borderBottom: `1.5px solid ${k.line}`}}>
        <Dots theme={theme}/><span style={{margin: '0 auto', font: `500 21px ${SANS}`, color: k.mute, transform: 'translateX(-20px)'}}>{title}</span>
      </div>
      <div style={{padding: '26px 30px', font: `400 25px/1.55 ${MONO}`}}>
        {lines.filter((l) => t >= l.at).map((l, i) => {
          if (l.kind === 'cmd') {
            const n = Math.floor(clamp((t - l.at) * (l.cps ?? 40), 0, l.text.length));
            const caret = l === activeCmd && Math.floor(t * 2.5) % 2 === 0;
            return <div key={i} style={{color: k.fg, wordBreak: 'break-all'}}><span style={{color: C.blue}}>❯ </span>{l.text.slice(0, n)}{caret ? '▌' : ''}</div>;
          }
          if (l.kind === 'ok') return <div key={i} style={{color: C.green, ...enter(t, l.at, 0.22, 6)}}>✓ {l.text}</div>;
          return <div key={i} style={{color: k.mute, ...enter(t, l.at, 0.22, 6)}}>{l.text}</div>;
        })}
      </div>
    </Card>
  );
};

// ---------- 6 · Orbit / agent diagram ----------
export const Orbit = ({t, at, cx = 540, cy = 1000, R = 330, label = 'your-app', nodes = 5, theme = 'dark'}) => {
  const k = tone(theme);
  const ring = prog(t, at + 0.05, 0.7);
  const angles = Array.from({length: nodes}, (_, i) => -90 + (360 / nodes) * i);
  return (
    <>
      <div style={{position: 'absolute', left: cx - R, top: cy - R, width: R * 2, height: R * 2, borderRadius: '50%', opacity: prog(t, at + 0.35, 0.4) * 0.9,
        background: `conic-gradient(from ${t * 120}deg, rgba(59,114,229,.38) 0deg, rgba(59,114,229,0) 70deg, transparent 360deg)`}}/>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="rgba(110,150,240,.55)" strokeWidth={2.5} strokeDasharray="7 11" pathLength={1000} style={{strokeDashoffset: (1 - ring) * 1000}}/>
        <circle cx={cx} cy={cy} r={R * 0.55} fill="none" stroke={theme === 'white' ? 'rgba(0,0,0,.06)' : 'rgba(255,255,255,.08)'} strokeWidth={2}/>
        {angles.map((a, i) => {
          const p = prog(t, at + 0.6 + i * 0.12, 0.35);
          const x = cx + R * Math.cos((a * Math.PI) / 180), y = cy + R * Math.sin((a * Math.PI) / 180);
          return <line key={i} x1={cx} y1={cy} x2={lerp(cx, x, p)} y2={lerp(cy, y, p)} stroke="rgba(110,150,240,.4)" strokeWidth={2} strokeDasharray="5 8"/>;
        })}
      </svg>
      <Card theme={theme} t={t} at={at} x={cx - 230} y={cy - 150} w={460} h={300}>
        <div style={{display: 'flex', alignItems: 'center', padding: '18px 22px', borderBottom: `1.5px solid ${k.line}`}}>
          <Dots theme={theme}/><span style={{margin: '0 auto', font: `500 22px ${SANS}`, color: k.mute, transform: 'translateX(-20px)'}}>{label}</span>
        </div>
        <div style={{display: 'flex', gap: 22, padding: 22}}>
          <div style={{width: 100}}>{[0, 1, 2, 3].map((i) => <div key={i} style={{height: 12, borderRadius: 6, background: k.fill, marginBottom: 16, width: 70 + (i % 2) * 25}}/>)}</div>
          <div style={{flex: 1}}>
            <div style={{height: 16, width: 160, borderRadius: 8, background: k.line}}/>
            <div style={{height: 38, borderRadius: 10, border: `1.5px solid ${k.line}`, marginTop: 16}}/>
            <div style={{height: 34, width: 140, borderRadius: 10, background: C.blue, marginTop: 16}}/>
            <div style={{font: `500 19px ${MONO}`, color: k.mute, marginTop: 14}}>GET /api/invoices</div>
          </div>
        </div>
      </Card>
      {angles.map((a, i) => {
        const s = pop(t, at + 0.65 + i * 0.12, 0.3);
        const x = cx + R * Math.cos((a * Math.PI) / 180), y = cy + R * Math.sin((a * Math.PI) / 180);
        const hit = Math.max(0, Math.cos((((t * 120 - a - 90) % 360 + 360) % 360) * Math.PI / 180)) ** 12;
        return (
          <div key={i} style={{position: 'absolute', left: x - 56, top: y - 56, width: 112, height: 112, borderRadius: '50%', transform: `scale(${s})`,
            background: theme === 'white' ? 'white' : '#0E1424', border: `3px solid ${C.blue}`, display: 'grid', placeItems: 'center',
            boxShadow: `0 0 0 ${10 + hit * 10}px rgba(59,114,229,${0.12 + hit * 0.18}), 0 0 ${30 + hit * 40}px rgba(59,114,229,${0.25 + hit * 0.3})`}}>
            <Bot size={50} color={theme === 'white' ? C.blue : 'white'}/>
          </div>
        );
      })}
    </>
  );
};

// ---------- 7 · Persistent stepper ----------
export const Stepper = ({t, at, steps, title = 'render this reel', tag = 'style-kit', theme = 'white', y = 1395}) => {
  const k = tone(theme);
  const done = steps.filter((s) => t >= s.done).length;
  return (
    <Card t={t} at={at} y={y} h={126 + steps.length * 48} theme={theme}>
      <div style={{padding: '26px 34px'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <TermIcon/>
          <div style={{font: `600 25px ${SANS}`}}>{title}</div>
          <Chip color="#C46A12" bg="rgba(232,163,58,.16)" style={{marginLeft: 'auto'}}>{tag}</Chip>
        </div>
        {steps.map((s, i) => (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 14, height: 34, ...enter(t, s.start, 0.25, 8)}}>
            <span style={{width: 22, font: `600 22px ${SANS}`, color: k.mute}}>{i + 1}</span>
            {t >= s.start && (t >= s.done ? <CheckDot s={pop(t, s.done)}/> : <Spinner t={t}/>)}
            <span style={{font: `600 26px ${SANS}`}}>{s.label}</span>
            <span style={{marginLeft: 'auto', font: `500 22px ${SANS}`, color: k.mute}}>{t >= s.done ? s.note : ''}</span>
          </div>
        ))}
        <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 14}}>
          <div style={{flex: 1, height: 7, borderRadius: 4, background: k.line}}>
            <div style={{height: 7, borderRadius: 4, background: C.green, width: `${lerp(4, 100, clamp(done / steps.length)) * prog(t, at, 0.4)}%`}}/>
          </div>
          <span style={{font: `600 20px ${SANS}`, color: k.mute}}>step {Math.min(done + 1, steps.length)} of {steps.length}</span>
        </div>
      </div>
    </Card>
  );
};

// ---------- 8 · Status list (hunting → findings) ----------
const TAG = {red: [C.red, 'rgba(229,72,77,.14)'], amber: ['#C77D12', 'rgba(232,163,58,.18)'], green: [C.green, 'rgba(34,165,91,.14)']};
export const StatusList = ({t, at, title = 'Phase 2 · Coverage-led hunting', badge = 'isolated agents', rows, theme = 'dark', y = 540}) => {
  const k = tone(theme);
  const hits = rows.filter((r) => t >= r.hitAt).length;
  return (
    <Card t={t} at={at} y={y} h={110 + rows.length * 132} theme={theme}>
      <div style={{display: 'flex', alignItems: 'center', padding: '28px 32px 14px'}}>
        <span style={{font: `500 24px ${SANS}`, color: k.mute}}>{title.split('·')[0]}·</span>
        <span style={{font: `700 24px ${SANS}`, marginLeft: 8}}>{title.split('·')[1]}</span>
        <span style={{marginLeft: 'auto'}}>{hits > 0
          ? <Chip color={C.red} bg="rgba(229,72,77,.14)" style={{transform: `scale(${pop(t, rows.find((r) => t >= r.hitAt).hitAt)})`}}>⚠ {hits} candidate{hits > 1 ? 's' : ''}</Chip>
          : <Chip color={k.mute} bg={k.fill}>{badge}</Chip>}</span>
      </div>
      {rows.map((r, i) => {
        const hit = t >= r.hitAt;
        const [fg, bg] = TAG[r.tone ?? 'red'];
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, margin: '0 22px 14px', padding: '18px 22px', borderRadius: 18,
            border: `1.5px solid ${hit ? fg + '66' : k.line}`, background: hit ? bg.replace(/[\d.]+\)$/, '0.06)') : k.fill, ...enter(t, r.at, 0.28, 12)}}>
            <div style={{width: 58, height: 58, borderRadius: 29, border: `2px solid ${k.line}`, display: 'grid', placeItems: 'center'}}><Bot size={30} color={k.fg}/></div>
            <div>
              <div style={{font: `700 26px ${SANS}`}}>{r.name}</div>
              <div style={{font: `400 18px ${MONO}`, color: k.mute}}>{r.sub}</div>
            </div>
            <div style={{marginLeft: 'auto'}}>{hit
              ? <Chip color={fg} bg={bg} style={{transform: `scale(${pop(t, r.hitAt)})`}}>⚠ {r.tag}</Chip>
              : <span style={{font: `500 21px ${SANS}`, color: k.mute}}><span style={{color: C.amber}}>●</span> hunting{'.'.repeat(1 + (Math.floor(t * 4) % 3))}</span>}
            </div>
          </div>
        );
      })}
    </Card>
  );
};

// ---------- 9 · Report board ----------
// groups: [{label, color, at, items: [{text, badge, strikeAt?}]}]
export const ReportBoard = ({t, at, tabs = ['REPORT.md', 'FINDINGS.md', 'NEEDS-CHECK.md'], groups, theme = 'white', y = 500}) => {
  const k = tone(theme);
  const items = groups.reduce((n, g) => n + g.items.length, 0);
  return (
    <Card t={t} at={at} y={y} h={110 + groups.length * 64 + items * 74} theme={theme}>
      <div style={{display: 'flex', gap: 10, padding: '24px 28px', borderBottom: `1.5px solid ${k.line}`}}>
        {tabs.map((tab, i) => <span key={tab} style={{padding: '8px 14px', borderRadius: 10, font: `600 18px ${MONO}`, color: i === 0 ? k.fg : k.mute, background: i === 0 ? k.fill : 'transparent'}}>▤ {tab}</span>)}
      </div>
      <div style={{padding: '10px 28px'}}>
        {groups.map((g) => (
          <div key={g.label} style={{marginTop: 18, ...enter(t, g.at, 0.3, 12)}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12, font: `700 24px ${SANS}`}}>
              <span style={{width: 14, height: 14, borderRadius: 7, background: g.color}}/>{g.label}
              <span style={{marginLeft: 'auto', color: k.mute, fontWeight: 600}}>{g.items.filter((_, i) => t >= g.at + 0.15 + i * 0.12).length}</span>
            </div>
            {g.items.map((it, i) => {
              const ia = g.at + 0.15 + i * 0.12;
              const strike = it.strikeAt ? prog(t, it.strikeAt, 0.3) : 0;
              return (
                <div key={i} style={{display: 'flex', alignItems: 'center', marginTop: 10, padding: '14px 18px', borderRadius: 12, background: `${g.color}14`, border: `1.5px solid ${g.color}40`, ...enter(t, ia, 0.25, 8)}}>
                  <span style={{position: 'relative', font: `600 23px ${SANS}`, color: strike > 0 ? k.mute : k.fg}}>
                    {it.text}
                    <span style={{position: 'absolute', left: 0, top: '52%', height: 2.5, width: `${strike * 100}%`, background: k.mute}}/>
                  </span>
                  <span style={{marginLeft: 'auto', padding: '4px 12px', borderRadius: 8, font: `700 17px ${SANS}`, color: g.color, background: `${g.color}22`}}>{it.badge}</span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </Card>
  );
};

// ---------- 10 · Charts ----------
// bars: [{label, value, add?, at}] — `add` is the newly found part drawn in blue on top.
export const BarChart = ({t, at, title = 'Found per run', note = 'unique, across runs', bars, max, theme = 'white', y = 480, h = 400}) => {
  const k = tone(theme);
  const top = max ?? Math.max(...bars.map((b) => b.value)) * 1.15;
  const H = h - 150;
  return (
    <Card t={t} at={at} y={y} h={h} theme={theme}>
      <div style={{display: 'flex', padding: '26px 32px'}}><span style={{font: `700 25px ${SANS}`}}>{title}</span><span style={{marginLeft: 'auto', font: `500 20px ${SANS}`, color: k.mute}}>{note}</span></div>
      <div style={{position: 'absolute', left: 60, right: 60, bottom: 56, height: H, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', borderBottom: `2px solid ${k.line}`}}>
        {bars.map((b) => {
          const p = prog(t, b.at, 0.45);
          const base = ((b.value - (b.add ?? 0)) / top) * H, add = ((b.add ?? 0) / top) * H;
          return (
            <div key={b.label} style={{position: 'relative', width: 120, height: (base + add) * p, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end'}}>
              {b.add > 0 && <div style={{position: 'absolute', top: -46, left: '50%', transform: `translateX(-50%) scale(${pop(t, b.at + 0.4)})`}}><Chip color="white" bg={C.blue}>+{b.add} new</Chip></div>}
              <div style={{height: add * p, background: C.blue, borderRadius: '10px 10px 0 0'}}/>
              <div style={{height: base * p, background: theme === 'white' ? '#E9E9E4' : '#ECECEC', borderRadius: add > 0 ? 0 : '10px 10px 0 0'}}/>
              <span style={{position: 'absolute', bottom: -40, left: 0, right: 0, textAlign: 'center', font: `600 19px ${SANS}`, color: k.mute}}>{b.label}</span>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export const LineChart = ({t, at, title = 'Stars', value, values, dur = 1.2, color = '#E2A93B', theme = 'white', y = 900, h = 360}) => {
  const k = tone(theme);
  const W = 820, H = h - 150;
  const p = prog(t, at + 0.2, dur, Easing.inOut(Easing.cubic));
  const max = Math.max(...values), min = Math.min(...values);
  const pts = values.map((v, i) => [(i / (values.length - 1)) * W, H - ((v - min) / (max - min || 1)) * H]);
  const d = pts.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ');
  const idx = p * (values.length - 1), i0 = Math.floor(idx), f = idx - i0;
  const tip = pts[Math.min(i0 + 1, pts.length - 1)] ? [lerp(pts[i0][0], pts[Math.min(i0 + 1, pts.length - 1)][0], f), lerp(pts[i0][1], pts[Math.min(i0 + 1, pts.length - 1)][1], f)] : pts[i0];
  return (
    <Card t={t} at={at} y={y} h={h} theme={theme}>
      <div style={{display: 'flex', alignItems: 'baseline', padding: '26px 32px'}}>
        <span style={{font: `700 25px ${SANS}`}}>{title}</span>
        <span style={{marginLeft: 'auto', font: `800 44px ${SANS}`, fontVariantNumeric: 'tabular-nums', color: k.fg}}>{Math.round(lerp(values[0], values[values.length - 1], p)).toLocaleString('en-US')}</span>
      </div>
      <svg width={W} height={H + 20} style={{position: 'absolute', left: 40, bottom: 30, overflow: 'visible'}}>
        <defs>
          <linearGradient id="lcfill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={color} stopOpacity="0.28"/><stop offset="1" stopColor={color} stopOpacity="0"/></linearGradient>
          <clipPath id="lcclip"><rect x={-10} y={-20} width={tip[0] + 10} height={H + 40}/></clipPath>
        </defs>
        <g clipPath="url(#lcclip)">
          <path d={`${d} L${W} ${H} L0 ${H}Z`} fill="url(#lcfill)"/>
          <path d={d} fill="none" stroke={color} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round"/>
        </g>
        <circle cx={tip[0]} cy={tip[1]} r={22} fill={color} opacity={0.25}/>
        <circle cx={tip[0]} cy={tip[1]} r={9} fill="white" stroke={color} strokeWidth={4}/>
      </svg>
    </Card>
  );
};

// ---------- 11 · "Works in" toggle list ----------
const TL = {head: 92, row: 112};
export const toggleAt = (y, i) => [90 + 900 - 34 - 37, y + TL.head + i * TL.row + TL.row / 2];
export const ToggleList = ({t, at, title = 'WORKS IN', items, theme = 'white', y = 520}) => {
  const k = tone(theme);
  return (
    <Card t={t} at={at} y={y} h={TL.head + items.length * TL.row + 24} theme={theme}>
      <div style={{padding: '32px 34px 0', font: `800 19px ${SANS}`, letterSpacing: 4, color: k.mute, height: TL.head - 32, boxSizing: 'border-box'}}>⌁ {title}</div>
      {items.map((it, i) => {
        const on = it.onAt ? prog(t, it.onAt, 0.22) : 0;
        return (
          <div key={it.name} style={{display: 'flex', alignItems: 'center', gap: 20, height: TL.row - 14, margin: '0 22px 14px', padding: '0 14px', borderRadius: 16,
            background: on > 0 ? `rgba(34,165,91,${0.06 * on})` : k.fill, border: `1.5px solid ${on > 0 ? `rgba(34,165,91,${0.35 * on})` : k.line}`, ...enter(t, it.at, 0.28, 10)}}>
            <Logo src={it.logo} label={it.label ?? it.name[0]} color={it.color} size={58}/>
            <div><div style={{font: `700 27px ${SANS}`}}>{it.name}</div><div style={{font: `400 18px ${MONO}`, color: k.mute}}>{it.sub}</div></div>
            <div style={{marginLeft: 'auto', width: 74, height: 42, borderRadius: 21, background: on > 0.5 ? C.green : theme === 'white' ? '#DADAD4' : '#3A3A3A', position: 'relative'}}>
              <div style={{position: 'absolute', top: 4, left: lerp(4, 36, on), width: 34, height: 34, borderRadius: 17, background: 'white', boxShadow: '0 2px 6px rgba(0,0,0,.2)'}}/>
            </div>
          </div>
        );
      })}
    </Card>
  );
};

// ---------- 12 · Connector grid ----------
const CG = {head: 180, tileW: (900 - 72 - 54) / 4, tileH: 160, gap: 18};
export const tileAt = (y, i) => [90 + 36 + (i % 4) * (CG.tileW + CG.gap) + CG.tileW / 2, y + CG.head + Math.floor(i / 4) * (CG.tileH + CG.gap) + CG.tileH / 2];
export const ConnectorGrid = ({t, at, title = 'Add connector', tiles, selected = [], more = '+40', pill = '50+ apps', pillAt, theme = 'white', y = 520}) => {
  const k = tone(theme);
  const rows = Math.ceil((tiles.length + 1) / 4);
  return (
    <>
      <Card t={t} at={at} y={y} h={CG.head + rows * (CG.tileH + CG.gap) + 20} theme={theme}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '28px 36px 0', font: `700 27px ${SANS}`}}>⌁ {title}</div>
        <div style={{margin: '20px 36px 0', height: 58, borderRadius: 14, border: `1.5px solid ${k.line}`, display: 'flex', alignItems: 'center', padding: '0 20px', font: `500 22px ${SANS}`, color: k.mute}}>⌕ Search connectors…</div>
        <div style={{position: 'absolute', left: 36, top: CG.head, display: 'grid', gridTemplateColumns: `repeat(4, ${CG.tileW}px)`, gap: CG.gap}}>
          {[...tiles, {more: true}].map((tile, i) => {
            const sel = selected.find((s) => s.i === i && t >= s.at);
            return (
              <div key={i} style={{position: 'relative', height: CG.tileH, borderRadius: 18, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12,
                background: sel ? 'rgba(59,114,229,.08)' : k.fill, border: `${sel ? 3 : 1.5}px solid ${sel ? C.blue : k.line}`, ...enter(t, at + 0.2 + i * 0.035, 0.25, 10)}}>
                {tile.more ? <span style={{font: `800 40px ${SANS}`}}>{more}</span> : <Logo src={tile.logo} label={tile.label ?? tile.name[0]} color={tile.color} size={62}/>}
                <span style={{font: `600 19px ${SANS}`, color: k.sub}}>{tile.more ? 'more' : tile.name}</span>
                {sel && <div style={{position: 'absolute', top: -12, right: -12}}><CheckDot size={34} s={pop(t, sel.at)}/></div>}
              </div>
            );
          })}
        </div>
      </Card>
      {pillAt && <div style={{position: 'absolute', right: 70, top: y - 26, transform: `scale(${pop(t, pillAt, 0.32)})`}}><Chip color="white" bg={C.blue} style={{font: `800 24px ${SANS}`, padding: '10px 20px', boxShadow: '0 10px 30px rgba(59,114,229,.35)'}}>{pill}</Chip></div>}
    </>
  );
};

// ---------- 13 · Batch grid ----------
const SWATCH = [['#5B3A6E', '#2E2140'], ['#2E5A52', '#18302C'], ['#6B4B2A', '#33251A'], ['#2F4A7A', '#1A2640'], ['#6E3450', '#36192A']];
export const BatchGrid = ({t, at, n = 25, cols = 5, fillAt, fillDur = 0.9, checkAt, checkDur = 1.0, title = 'Batch', doneLabel = 'all transcripts ready', theme = 'white', y = 500}) => {
  const k = tone(theme);
  const filled = Math.floor(n * prog(t, fillAt, fillDur, Easing.linear));
  const checked = Math.floor(n * prog(t, checkAt, checkDur, Easing.linear));
  const cell = (900 - 72 - (cols - 1) * 14) / cols;
  return (
    <Card t={t} at={at} y={y} h={170 + Math.ceil(n / cols) * (cell + 14)} theme={theme}>
      <div style={{display: 'flex', alignItems: 'baseline', padding: '28px 36px 0'}}>
        <span style={{font: `700 26px ${SANS}`}}>⌁ {title}</span>
        <span style={{marginLeft: 'auto', font: `800 44px ${SANS}`, fontVariantNumeric: 'tabular-nums'}}>{Math.max(filled, 1)}<span style={{color: k.mute, fontWeight: 600}}> / {n}</span></span>
      </div>
      <div style={{margin: '12px 36px 0', height: 7, borderRadius: 4, background: k.line}}><div style={{height: 7, borderRadius: 4, background: C.green, width: `${(checked / n) * 100}%`}}/></div>
      <div style={{padding: '10px 36px 0', height: 24, font: `600 19px ${SANS}`, color: checked === n ? C.green : k.mute}}>{checked === n ? `✓ ${doneLabel}` : 'Processing…'}</div>
      <div style={{position: 'absolute', left: 36, top: 150, display: 'grid', gridTemplateColumns: `repeat(${cols}, ${cell}px)`, gap: 14}}>
        {Array.from({length: n}, (_, i) => {
          const [a, b] = SWATCH[(i * 3 + Math.floor(i / cols)) % SWATCH.length];
          const shown = i < filled;
          return (
            <div key={i} style={{position: 'relative', height: cell, borderRadius: 12, boxSizing: 'border-box', border: shown ? 'none' : `1.5px solid ${k.line}`, background: shown ? `linear-gradient(160deg, ${a}, ${b})` : k.fill,
              opacity: shown ? 1 : 0.6, display: 'grid', placeItems: 'center', filter: shown && t < fillAt + (i / n) * fillDur + 0.12 ? 'blur(4px)' : undefined}}>
              {shown && <div style={{width: 40, height: 40, borderRadius: 20, background: 'rgba(255,255,255,.18)', display: 'grid', placeItems: 'center', color: 'white', fontSize: 18}}>▶</div>}
              {i < checked && <div style={{position: 'absolute', right: 6, bottom: 6}}><CheckDot size={26} s={pop(t, checkAt + (i / n) * checkDur, 0.2)}/></div>}
            </div>
          );
        })}
      </div>
    </Card>
  );
};

// ---------- 14 · Highlighter ----------
// parts: [{text, hl?: true}] — highlighted parts get a yellow sweep at hlAt, the rest dims.
export const Highlighter = ({t, at, file = 'README.md', title, parts, hlAt, theme = 'white', y = 520, h = 500}) => {
  const k = tone(theme);
  const d = prog(t, hlAt, 0.35);
  const sweep = prog(t, hlAt + 0.1, 0.5, Easing.inOut(Easing.quad));
  const zoom = 1 + 0.035 * prog(t, hlAt, 0.8);
  return (
    <Card t={t} at={at} y={y} h={h} theme={theme} style={{transform: `scale(${zoom})`}}>
      <div style={{padding: '18px 0', textAlign: 'center', font: `500 19px ${MONO}`, color: k.mute, borderBottom: `1.5px solid ${k.line}`}}>{file}</div>
      <div style={{padding: '30px 40px'}}>
        <div style={{font: `800 36px ${SANS}`, opacity: 1 - 0.6 * d}}>{title}</div>
        <div style={{font: `500 30px/1.6 ${SANS}`, marginTop: 18, color: k.sub}}>
          {parts.map((p, i) => p.hl
            ? <span key={i} style={{color: k.fg, fontWeight: lerp(500, 800, d), padding: '2px 0',
              backgroundImage: 'linear-gradient(#FFE14D, #FFE14D)', backgroundRepeat: 'no-repeat', backgroundSize: `${sweep * 100}% 100%`, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>{p.text}</span>
            : <span key={i} style={{opacity: 1 - 0.62 * d}}>{p.text}</span>)}
        </div>
      </div>
    </Card>
  );
};

// ---------- 15 · Timer card ----------
const clock = (s) => `${Math.floor(s / 3600)}:${pad2(Math.floor((s % 3600) / 60))}:${pad2(Math.floor(s % 60))}`;
export const TimerCard = ({t, at, dur = 2.0, toSeconds = 7664, tasks = 12, title = 'Autonomous run', theme = 'dark', y = 560}) => {
  const k = tone(theme);
  const p = prog(t, at + 0.3, dur, Easing.in(Easing.cubic));
  const done = Math.floor(tasks * p);
  return (
    <Card t={t} at={at} y={y} h={520} theme={theme}>
      <div style={{display: 'flex', padding: '30px 36px 0'}}><span style={{font: `700 25px ${SANS}`}}>{title}</span><span style={{marginLeft: 'auto', font: `700 21px ${SANS}`, color: C.green}}>● on plan</span></div>
      <div style={{textAlign: 'center', font: `800 150px ${SANS}`, letterSpacing: -4, fontVariantNumeric: 'tabular-nums', marginTop: 24}}>{clock(lerp(24, toSeconds, p))}</div>
      <div style={{textAlign: 'center', font: `700 19px ${SANS}`, letterSpacing: 6, color: k.mute}}>ELAPSED · HANDS OFF</div>
      <div style={{display: 'flex', padding: '30px 36px 0', font: `600 21px ${SANS}`}}><span style={{color: k.mute}}>Tasks</span><span style={{marginLeft: 'auto', fontVariantNumeric: 'tabular-nums'}}>{done} / {tasks}</span></div>
      <div style={{margin: '10px 36px 0', height: 8, borderRadius: 4, background: k.line}}><div style={{height: 8, borderRadius: 4, background: C.green, width: `${p * 100}%`}}/></div>
      <div style={{position: 'relative', margin: '34px 56px 0', height: 30}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 14, height: 2, background: k.line}}/>
        <div style={{position: 'absolute', left: 0, top: 14, height: 2, width: `${p * 100}%`, background: C.green}}/>
        {Array.from({length: tasks}, (_, i) => (
          <span key={i} style={{position: 'absolute', left: `${(i / (tasks - 1)) * 100}%`, top: 8, width: 14, height: 14, marginLeft: -7, borderRadius: 7, background: i < done ? C.green : k.line}}/>
        ))}
        <span style={{position: 'absolute', left: `${p * 100}%`, top: 2, width: 26, height: 26, marginLeft: -13, borderRadius: 13, background: 'white', border: `3px solid ${C.green}`, boxSizing: 'border-box'}}/>
      </div>
    </Card>
  );
};

// ---------- 16 · CTA stack (profile → comment → reply → DM) ----------
// All times are offsets from `at`. Defaults reproduce the reference rhythm (~4 s).
export const CTAStack = ({t, at, handle = BRAND.handle.replace(/^@/, ''), bio = BRAND.bio, bio2 = 'Short videos about tools you should know', keyword = 'VIDEO', link, theme = 'white',
  follow = 0.88, comment = 1.05, type = 1.4, send = 2.02, reply = 2.5, dm = 2.95}) => {
  const k = tone(theme);
  const r = (o) => at + o;
  const shift = 130 * prog(t, r(dm), 0.35);
  const following = t >= r(follow) + 0.04;
  const kw = `"${keyword}"`;
  const typed = kw.slice(0, Math.floor(clamp((t - r(type)) / 0.45) * kw.length));
  const sent = t >= r(send) + 0.08;
  const FOLLOW = [540, 795], SEND = [915, 1545];
  return (
    <>
      {link && t > r(dm) && (
        <Card t={t} at={r(dm)} y={455} h={118} theme={theme} style={{transform: `translateY(${(1 - prog(t, r(dm), 0.35)) * -60}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '18px 26px'}}>
            <Avatar t={t} size={76}/>
            <div>
              <div style={{font: `700 23px ${SANS}`}}>{handle} <span style={{color: C.blue}}>●</span> <span style={{fontWeight: 500, color: k.mute}}>· now</span></div>
              <div style={{font: `500 22px ${SANS}`, color: k.sub}}>here's the link you asked for</div>
              <div style={{font: `600 22px ${SANS}`, color: C.blue, textDecoration: 'underline'}}>{link}</div>
            </div>
          </div>
        </Card>
      )}
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${shift}px)`}}>
        <Card t={t} at={at} y={500} h={300} theme={theme}>
          <div style={{display: 'flex', gap: 26, padding: '34px 40px 0'}}>
            <Avatar t={t}/>
            <div>
              <div style={{font: `800 32px ${SANS}`}}>{handle} <span style={{color: C.blue, fontSize: 26}}>✔</span></div>
              <div style={{font: `600 22px ${SANS}`, color: k.sub, marginTop: 4}}>{bio}</div>
              <div style={{font: `500 21px ${SANS}`, color: k.mute, marginTop: 6}}>{bio2}</div>
            </div>
          </div>
          <div style={{margin: '34px 40px 0', height: 66, borderRadius: 14, display: 'grid', placeItems: 'center', font: `700 24px ${SANS}`,
            background: following ? k.fill : C.blue, color: following ? k.fg : 'white', border: following ? `2px solid ${k.line}` : `2px solid ${C.blue}`, boxSizing: 'border-box', transform: `scale(${t > r(follow) - 0.03 && t < r(follow) + 0.12 ? 0.96 : 1})`}}>{following ? 'Following ⌄' : 'Follow'}</div>
        </Card>
        <Card t={t} at={r(comment)} y={930} h={700} theme={theme}>
          <div style={{textAlign: 'center', font: `700 24px ${SANS}`, padding: '26px 0 10px'}}>Comments</div>
          {[0, 1].map((i) => (
            <div key={i} style={{display: 'flex', gap: 16, padding: '16px 34px', alignItems: 'center'}}>
              <div style={{width: 46, height: 46, borderRadius: 23, background: k.fill}}/>
              <div><div style={{width: 160, height: 12, borderRadius: 6, background: k.line}}/><div style={{width: 300, height: 12, borderRadius: 6, background: k.fill, marginTop: 10}}/></div>
            </div>
          ))}
          {sent && (
            <div style={{padding: '14px 34px', ...enter(t, r(send) + 0.1, 0.28)}}>
              <div style={{font: `600 19px ${SANS}`, color: k.mute}}>you · now</div>
              <span style={{display: 'inline-block', marginTop: 6, padding: '6px 14px', borderRadius: 8, background: theme === 'white' ? C.ink : 'white', color: theme === 'white' ? 'white' : C.ink, font: `800 20px ${SANS}`, letterSpacing: 1}}>{keyword}</span>
              {t > r(reply) && (
                <div style={{display: 'flex', gap: 14, alignItems: 'center', marginTop: 14, marginLeft: 30, ...enter(t, r(reply), 0.28)}}>
                  <Avatar t={t} size={46}/>
                  <div><div style={{font: `700 19px ${SANS}`}}>{handle} <span style={{color: k.mute, fontWeight: 500}}>· now</span></div><div style={{font: `600 21px ${SANS}`}}>Sent! Check your DMs ✓</div></div>
                </div>
              )}
            </div>
          )}
          <div style={{position: 'absolute', left: 30, right: 30, bottom: 28, height: 64, borderRadius: 32, border: `2px solid ${k.line}`, display: 'flex', alignItems: 'center', padding: '0 12px 0 26px'}}>
            <span style={{font: `600 23px ${SANS}`, color: sent ? k.mute : k.fg}}>{sent ? 'Add a comment…' : typed}{!sent && t > r(type) - 0.1 && Math.floor(t * 2.5) % 2 === 0 ? '|' : ''}</span>
            <div style={{marginLeft: 'auto', width: 44, height: 44, borderRadius: 22, background: C.blue, color: 'white', display: 'grid', placeItems: 'center', font: `800 22px ${SANS}`}}>↑</div>
          </div>
        </Card>
      </div>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${t > r(send) + 0.25 ? shift : 0}px)`}}>
        <HeadCursor t={t} clicks={[r(follow), r(send)]} path={[
          [1200, 1500, r(0.1)], [FOLLOW[0], FOLLOW[1], r(follow - 0.08)], [FOLLOW[0], FOLLOW[1], r(follow + 0.12)],
          [SEND[0], SEND[1], r(send - 0.12)], [SEND[0], SEND[1], r(send + 0.23)], [1250, 1750, r(send + 0.88)],
        ]}/>
      </div>
    </>
  );
};
