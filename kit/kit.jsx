// Reels style kit — implements docs/STYLE-GUIDE.md (v1 draft).
import React from 'react';
import {BRAND} from '../brand.js';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, staticFile, interpolate, interpolateColors, Easing, delayRender, continueRender} from 'remotion';

// ---------- tokens ----------
export const C = {
  blue: BRAND.accent, green: '#22A55B', amber: '#E8A33A', red: '#E5484D',
  ink: '#0A0C0C', inkDim: '#8A8A86', paper: '#FFFFFF',
  night: '#FFFFFF', nightDim: '#939295', card: BRAND.darkCard ?? '#1B1B1B', cardLine: BRAND.darkCardLine ?? '#2E2E2E',
  // brand-aware (defaults = the original MR look): dark chapter background, highlight used on dark backgrounds
  dark: BRAND.dark ?? '#111111', hl: BRAND.highlight ?? BRAND.accent,
  edge: '#D9D9D5', // every white element on white gets a visible border in this color (or C.line inside cards)
  line: '#E2E2DE', soft: '#F5F5F3',
};
export const SANS = 'Manrope, Inter, system-ui, sans-serif';
export const SERIF = '"Instrument Serif", Georgia, serif';
export const MONO = '"IBM Plex Mono", Consolas, monospace';

// ---------- fonts ----------
const FONTS = [
  ['Manrope', 'Manrope-Variable.ttf', '200 800', 'normal'],
  ['Instrument Serif', 'InstrumentSerif-Italic.ttf', '400', 'italic'],
  ['Instrument Serif', 'InstrumentSerif-Regular.ttf', '400', 'normal'],
  ['IBM Plex Mono', 'IBMPlexMono-Regular.ttf', '400', 'normal'],
];
if (typeof window !== 'undefined' && typeof FontFace !== 'undefined') {
  const h = delayRender('fonts');
  Promise.all(FONTS.map(([fam, file, weight, style]) =>
    new FontFace(fam, `url(${staticFile('fonts/' + file)})`, {weight, style}).load().then((f) => document.fonts.add(f))))
    .then(() => continueRender(h))
    .catch((e) => { console.error(e); continueRender(h); });
}

// ---------- time helpers ----------
export const EASE = Easing.bezier(0.22, 1, 0.36, 1);
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const prog = (t, start, dur, easing = EASE) =>
  interpolate(t, [start, start + Math.max(dur, 1e-4)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
export const useT = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); return f / fps; };
export const lerp = (a, b, p) => a + (b - a) * p;
// gentle pop: 0.6 -> 1.06 -> 1
export const pop = (t, at, dur = 0.28) => {
  const p = prog(t, at, dur, Easing.linear);
  return p <= 0 ? 0 : p < 0.6 ? lerp(0.6, 1.06, EASE(p / 0.6)) : lerp(1.06, 1, EASE((p - 0.6) / 0.4));
};
// entrance: blur 10 -> 0, y 14 -> 0, opacity
export const enter = (t, at, dur = 0.3, dy = 14) => {
  const p = prog(t, at, dur);
  return {opacity: p, transform: `translateY(${(1 - p) * dy}px)`, filter: p < 1 ? `blur(${(1 - p) * 10}px)` : undefined};
};

// ---------- background ----------
// User-supplied backgrounds (moving version):
// white #FFFFFF with a 72 px grid, dark #111111 with 38 px white dots; both drift slowly.
// 31 Oct 2026: the user said the grid was not visible, so line/dot strength is raised and the edge fade
// keeps 45% instead of fading to nothing.
export const Background = ({theme = 'white'}) => {
  const t = useT();
  const white = theme === 'white';
  return (
    <svg width="1080" height="1920" style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <radialGradient id="bg-fade"><stop offset="0" stopColor="white"/><stop offset=".55" stopColor="white" stopOpacity=".85"/><stop offset="1" stopColor="white" stopOpacity=".45"/></radialGradient>
        <mask id="bg-mask"><rect width="1080" height="1920" fill="black"/><ellipse cx="540" cy="1000" rx="760" ry="1250" fill="url(#bg-fade)"/></mask>
        <pattern id="bg-grid" width="72" height="72" patternUnits="userSpaceOnUse" patternTransform={`translate(${(t * 2.2) % 72} ${(t * 1.3) % 72})`}>
          <path d="M72 0H0V72" stroke="#111" strokeWidth="1.8" fill="none" opacity=".2"/>
        </pattern>
        <pattern id="bg-grid-brand" width="72" height="72" patternUnits="userSpaceOnUse" patternTransform={`translate(${(t * 2.2) % 72} ${(t * 1.3) % 72})`}>
          <path d="M72 0H0V72" stroke={theme === 'accent' ? (BRAND.accent ?? '#111') : '#FFFFFF'} strokeWidth="1.8" fill="none" opacity={theme === 'accent' ? '.22' : '.13'}/>
        </pattern>
        <pattern id="bg-dots" width="38" height="38" patternUnits="userSpaceOnUse" patternTransform={`translate(${(t * 2.2) % 38} ${(t * 1.3) % 38})`}>
          <circle cx="3" cy="3" r="2.3" fill="white" opacity=".26"/>
        </pattern>
      </defs>
      {/* themes: white (MR default), dark (chapter), brand = full brand-colour field (BRAND.brandBg), accent = brand secondary colour */}
      <rect width="1080" height="1920" fill={white ? '#FFFFFF' : theme === 'brand' ? (BRAND.brandBg ?? C.dark) : theme === 'accent' ? (BRAND.secondary ?? '#F1C933') : C.dark}/>
      <rect width="1080" height="1920" fill={white ? 'url(#bg-grid)' : theme === 'brand' || theme === 'accent' ? 'url(#bg-grid-brand)' : 'url(#bg-dots)'} mask="url(#bg-mask)"/>
    </svg>
  );
};

// ---------- captions ----------
// phrases: [{y?: number|'center', end?: s, words: [{w, t, serif?, b?, box?: id}]}]
const Word = ({w, t, theme, next, boxed}) => {
  const white = theme === 'white';
  const p = prog(t, w.t, 0.13, Easing.out(Easing.quad));
  const dim = boxed || !next ? 0 : prog(t, next.t, 0.17);
  const cur = boxed ? (white ? C.ink : '#E3EAFF') : (white ? C.ink : C.night);
  const color = interpolateColors(dim, [0, 1], [cur, white ? C.inkDim : C.nightDim]);
  return (
    <span style={{
      font: w.serif ? `italic 400 74px ${SERIF}` : `${w.b ? 700 : 500} 62px ${SANS}`,
      letterSpacing: w.serif ? '-0.5px' : '-1px', color, opacity: p,
      filter: p < 1 ? `blur(${(1 - p) * 10}px)` : undefined, whiteSpace: 'pre',
    }}>{w.w}</span>
  );
};

const Handle = ({style}) => (
  <span style={{position: 'absolute', width: 14, height: 14, borderRadius: 7, background: C.blue, border: '2.5px solid white', boxSizing: 'border-box', ...style}}/>
);

// hex colour + alpha (0..1) -> #RRGGBBAA
export const hexA = (hex, a) => `${hex}${Math.round(a * 255).toString(16).padStart(2, '0')}`;

export const SelectionBox = ({p = 1, theme = 'white', children, pad = '2px 12px'}) => (
  <span style={{position: 'relative', display: 'inline-flex', alignItems: 'baseline', gap: 16, padding: pad}}>
    <span style={{
      position: 'absolute', inset: '6px 0 0 0', borderRadius: 5, border: `2.5px solid ${theme === 'white' ? C.blue : C.hl}`,
      background: theme === 'white' ? hexA(C.blue, 0.14) : hexA(C.hl, 0.22),
      opacity: p, transform: `scale(${0.94 + 0.06 * p})`,
    }}>
      <Handle style={{left: -7, top: -7, opacity: p}}/>
      <Handle style={{right: -7, bottom: -7, opacity: p}}/>
    </span>
    <span style={{position: 'relative', display: 'inline-flex', alignItems: 'baseline', gap: 16}}>{children}</span>
  </span>
);

export const Captions = ({phrases, theme = 'white', y = 320}) => {
  const t = useT();
  const i = phrases.findIndex((ph, k) => {
    const end = ph.end ?? phrases[k + 1]?.words[0].t ?? 1e9;
    return t >= ph.words[0].t && t < end;
  });
  if (i < 0) return null;
  const ph = phrases[i];
  const end = ph.end ?? phrases[i + 1]?.words[0].t ?? 1e9;
  const out = prog(t, end - 0.1, 0.1, Easing.in(Easing.quad));
  const vis = ph.words.filter((w) => t >= w.t);
  const segs = [];
  vis.forEach((w, k) => {
    const last = segs[segs.length - 1];
    if (w.box && last && last.box === w.box) last.words.push([w, k]);
    else segs.push({box: w.box, words: [[w, k]]});
  });
  const top = ph.y === 'center' ? 960 - 50 : (ph.y ?? y) - 70;
  return (
    <div style={{
      position: 'absolute', top, left: 70, right: 70, display: 'flex', flexWrap: 'wrap', justifyContent: 'center',
      alignItems: 'baseline', columnGap: 16, rowGap: 0, lineHeight: 1.12,
      opacity: 1 - out, filter: out > 0 ? `blur(${out * 10}px)` : undefined,
    }}>
      {segs.map((s, si) => {
        const words = s.words.map(([w, k]) => <Word key={k} w={w} t={t} theme={theme} next={vis[k + 1]} boxed={!!s.box}/>);
        return s.box
          ? <SelectionBox key={si} theme={theme} p={prog(t, s.words[0][0].t + 0.04, 0.12)}>{words}</SelectionBox>
          : <React.Fragment key={si}>{words}</React.Fragment>;
      })}
    </div>
  );
};

// ---------- cards ----------
export const Card = ({theme = 'white', at = 0, t, x = 90, y, w = 900, h, style, children}) => (
  <div style={{
    position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: theme === 'white' ? 26 : 22,
    background: theme === 'white' ? '#FFFFFF' : C.card,
    border: theme === 'white' ? `2px solid ${C.edge}` : `1.5px solid ${C.cardLine}`,
    boxShadow: theme === 'white' ? '0 22px 60px rgba(0,0,0,.10), 0 2px 6px rgba(0,0,0,.05)' : '0 30px 80px rgba(0,0,0,.5)',
    color: theme === 'white' ? C.ink : '#F2F2F2', fontFamily: SANS, overflow: 'hidden',
    ...(t === undefined ? {} : enter(t, at, 0.32, 22)), ...style,
  }}>{children}</div>
);

// Neutral chips get a border so they never melt into white; colored chips (custom bg) don't need one.
export const Chip = ({children, color = '#666', bg = C.soft, border, style}) => {
  const b = border ?? (bg === C.soft ? C.line : null);
  return <span style={{display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 999, background: bg, color, border: b ? `1.5px solid ${b}` : 'none', font: `600 20px ${SANS}`, ...style}}>{children}</span>;
};

export const Spinner = ({t, size = 30, color = C.amber}) => (
  <svg width={size} height={size} viewBox="0 0 30 30" style={{transform: `rotate(${t * 540}deg)`}}>
    <circle cx="15" cy="15" r="11" fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round" strokeDasharray="48 100"/>
  </svg>
);

export const CheckDot = ({s = 1, size = 32, color = C.green}) => (
  <svg width={size} height={size} viewBox="0 0 32 32" style={{transform: `scale(${s})`}}>
    <circle cx="16" cy="16" r="16" fill={color}/>
    <path d="M9.5 16.5l4.2 4.2 8.8-9.4" fill="none" stroke="white" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Rolling number: old value rolls up and out, new value rolls in.
export const Roll = ({t, at, from, to, dur = 0.35}) => {
  const p = prog(t, at, dur);
  return (
    <span style={{position: 'relative', display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', height: '1.2em', lineHeight: '1.2em'}}>
      <span style={{display: 'block', transform: `translateY(${-p * 100}%)`, filter: p > 0 && p < 1 ? 'blur(1.5px)' : undefined}}>{from}</span>
      <span style={{position: 'absolute', left: 0, top: 0, transform: `translateY(${(1 - p) * 100}%)`, filter: p > 0 && p < 1 ? 'blur(1.5px)' : undefined}}>{to}</span>
    </span>
  );
};

// ---------- character ----------
// Head rig. Three modes, set by the active style:
//  - BRAND.character = PNG with no eyes/mouth + BRAND.face = positions → the rig draws eyes, blinks, gaze, lip-synced mouth;
//  - BRAND.character = PNG that has its own face + BRAND.face = false → the mascot is drawn as is and bounces while talking;
//  - BRAND.character = null (no mascot) → a round brand badge with the handle's initial, pulsing while talking.
// cursor: 0 = full head, 1 = round white badge cursor with blue pointer.
const blinkAt = (t) => {
  let b = 0;
  for (let k = 0; k < 40; k++) {
    const bt = 0.9 + k * 3.1 + ((k * 7) % 5) * 0.23;
    const z = Math.abs(t - bt);
    if (z < 0.1) b = Math.max(b, Math.cos((z / 0.1) * Math.PI / 2));
  }
  return b;
};
export const mouthFromNoise = (t) => {
  const n = Math.sin(t * 19) * 0.5 + Math.sin(t * 31 + 1.3) * 0.3 + Math.sin(t * 7.3) * 0.35;
  return clamp(0.12 + n * 0.55, 0.04, 0.85);
};

// No-mascot stand-in: accent disc with the handle's first letter; a ring swells while talking.
const BrandBadge = ({speak, mood}) => {
  const letter = (BRAND.handle || '?').replace(/^@/, '').charAt(0).toUpperCase();
  const r = 400 * (1 + 0.035 * speak) * (mood === 'wide' ? 1.06 : 1);
  return (
    <g>
      <circle cx={640} cy={665} r={r + 40 + 90 * speak} fill={C.blue} opacity={0.12 + 0.18 * speak}/>
      <circle cx={640} cy={665} r={r} fill={C.blue}/>
      <circle cx={640} cy={665} r={r - 26} fill="none" stroke="white" strokeWidth={10} opacity={0.35}/>
      <text x={640} y={665} dy="0.36em" textAnchor="middle" fill="white" style={{font: `800 ${mood === 'happy' ? 470 : 430}px ${SANS}`}}>{letter}</text>
    </g>
  );
};

// mood: null | 'happy' (^^ eyes, open smile) | 'wide' (big eyes, small "o") | 'focus' (narrowed eyes, tight mouth)
// cursor: 0..1 badge amount; pointer=false draws the badge as a plain ring (Notion-style round character).
export const Head = ({t, x, y, size, talk = 0, opening, gaze = [0, 0], cursor = 0, tilt = 0, mood = null, pointer = true, ring = C.blue}) => {
  let open = opening ?? (talk > 0 ? lerp(0.03, mouthFromNoise(t), talk) : 0.03);
  if (mood === 'happy') open = Math.max(open, 0.5);
  if (mood === 'focus') open = 0.01;
  const blink = mood === 'happy' ? 0 : blinkAt(t);
  const bob = talk > 0 ? Math.sin(t * 2.8) * 0.8 * talk : 0;
  const mw = (mood === 'focus' ? 60 : 88) + 18 * open, mh = 6 + 76 * open;
  const K = C.ink;
  const eyeScale = mood === 'wide' ? 1.2 : 1;
  const lid = mood === 'focus' ? 0.62 : 1;
  // where the rig draws the face on the 1280×1280 head; null when there is no rigged face
  const F = BRAND.character && BRAND.face !== false ? {eyes: [[465, 712], [752, 712]], mouth: [615, 940], eyeScale: 1, mouthScale: 1, ...BRAND.face} : null;
  const [mx, my] = F ? F.mouth : [0, 0];
  const speak = talk > 0 || opening !== undefined ? open : 0;
  return (
    <svg viewBox="0 0 1280 1280" width={size} height={size}
      style={{position: 'absolute', left: x - size / 2, top: y - size / 2, overflow: 'visible'}}>
      <g transform={`rotate(${tilt + bob} 640 860)`}>
        {cursor > 0 && (
          <g opacity={clamp(cursor * 1.6)} transform={`translate(640 670) scale(${0.76 + 0.24 * cursor}) translate(-640 -670)`}>
            <circle cx={650} cy={690} r={516} fill="#000" opacity={0.08}/>
            <circle cx={640} cy={670} r={510} fill="white" stroke={ring} strokeWidth={pointer ? 15 : 22}/>
            {pointer && <path d="M115 140L190 430L258 318L390 270Z" fill={C.blue} stroke="white" strokeWidth={14} strokeLinejoin="round"/>}
          </g>
        )}
        <g transform={`translate(640 665) scale(${1 - 0.2 * cursor}) translate(-640 -665)`}>
          {BRAND.character
            ? <g transform={F ? undefined : `translate(640 1120) scale(${1 + 0.03 * speak} ${1 + 0.07 * speak}) translate(-640 -1120)`}>
              <image href={staticFile(BRAND.character)} width={1280} height={1280}/>
            </g>
            : <BrandBadge speak={speak} mood={mood}/>}
          {F && F.eyes.map(([ex, ey]) => (mood === 'happy'
            ? <path key={ex} d={`M${ex - 52 * F.eyeScale} ${ey + 12 * F.eyeScale}Q${ex + 4 * F.eyeScale} ${ey - 50 * F.eyeScale} ${ex + 58 * F.eyeScale} ${ey + 10 * F.eyeScale}`} fill="none" stroke={K} strokeWidth={14 * F.eyeScale} strokeLinecap="round"/>
            : (
              <g key={ex} transform={`translate(${ex + gaze[0] * 18 * F.eyeScale} ${ey + gaze[1] * 12 * F.eyeScale}) scale(${eyeScale * F.eyeScale} ${eyeScale * F.eyeScale * lid * (1 - blink * 0.95)})`}>
                <path d="M-67 5Q-12 -70 66 -1" fill="none" stroke={K} strokeWidth={10} strokeLinecap="round"/>
                <ellipse cx={9} cy={0} rx={31} ry={38} fill={K}/>
                <circle cx={2} cy={-14} r={7} fill="white"/>
              </g>
            )))}
          {F && <g transform={`translate(${mx} ${my}) scale(${F.mouthScale}) translate(-615 -940)`}>
          {mood === 'wide'
            ? <ellipse cx={615} cy={948} rx={30} ry={38} fill={K}/>
            : <>
              <path d={`M${615 - mw} 934 Q615 ${953 - open * 12} ${615 + mw} 934 Q${615 + mw * 0.8} ${946 + mh} 615 ${947 + mh} Q${615 - mw * 0.8} ${946 + mh} ${615 - mw} 934Z`} fill={K}/>
              <path d={`M${627 - mw} 939 Q615 ${953 - open * 10} ${603 + mw} 939 L${590 + mw} ${942 + open * 15} Q615 ${951 + open * 17} ${640 - mw} ${942 + open * 15}Z`} fill="white" opacity={clamp(open * 3)}/>
            </>}
          </g>}
        </g>
      </g>
    </svg>
  );
};

// Tip of the badge pointer relative to the head center, for a given size (cursor = 1).
export const cursorTip = (size) => [((115 - 640) / 1280) * size, ((140 - 670) / 1280) * size];

export const Ripple = ({t, at, x, y, color = C.blue}) => {
  const p = prog(t, at, 0.4, Easing.out(Easing.cubic));
  if (p <= 0 || p >= 1) return null;
  return <div style={{position: 'absolute', left: x - 44 * p, top: y - 44 * p, width: 88 * p, height: 88 * p, borderRadius: '50%', border: `3px solid ${color}`, opacity: 1 - p}}/>;
};

// ---------- stage + transitions ----------
// scenes: [{from, theme, enter?: 'sphere' | 'bloom' | 'swap', Comp}]
// 'swap' = same-theme blur swap: old content blurs out, new content brings its own entrances.
const COVER = {sphere: 0.4, bloom: 0.3, swap: 0.001};
const revealRadius = (kind, u) => {
  if (kind === 'sphere') return u < 0.28 ? 0 : lerp(170, 1300, prog(u, 0.28, 0.12, Easing.in(Easing.cubic)));
  const small = 70 * prog(u, 0, 0.08);
  return u < 0.16 ? small : lerp(70, 1300, prog(u, 0.16, 0.14, Easing.in(Easing.cubic)));
};

export const Stage = ({scenes}) => {
  const t = useT();
  const layers = [];
  scenes.forEach((s, i) => {
    const next = scenes[i + 1];
    const until = next ? next.from + COVER[next.enter ?? 'bloom'] : Infinity;
    if (t < s.from || t >= until) return;
    const ex = next ? prog(t, next.from - 0.15, 0.15, Easing.in(Easing.quad)) : 0;
    let mask;
    if (i > 0 && (s.enter === 'sphere' || s.enter === 'bloom') && t < s.from + COVER[s.enter]) {
      const r = revealRadius(s.enter, t - s.from);
      const f = Math.min(36, r * 0.4);
      mask = `radial-gradient(circle at 50% 50%, #000 ${Math.max(0, r - f)}px, transparent ${r + f}px)`;
    }
    const Comp = s.Comp;
    layers.push(
      <AbsoluteFill key={i} style={mask ? {WebkitMaskImage: mask, maskImage: mask} : undefined}>
        <Background theme={s.theme}/>
        <AbsoluteFill style={{opacity: 1 - ex * 0.95, filter: ex > 0 ? `blur(${ex * 12}px)` : undefined}}><Comp/></AbsoluteFill>
      </AbsoluteFill>,
    );
    if (s.enter === 'sphere' && t >= s.from && t < s.from + COVER.sphere) {
      const u = t - s.from;
      const d = 360 * prog(u, 0, 0.2, Easing.out(Easing.back(1.4)));
      const fade = 1 - prog(u, 0.33, 0.07);
      layers.push(
        <div key={`sphere${i}`} style={{
          position: 'absolute', left: 540 - d / 2, top: 960 - d / 2, width: d, height: d, borderRadius: '50%', opacity: fade,
          background: BRAND.dark ? `radial-gradient(circle at 34% 28%, ${hexA('#FFFFFF', 0.45)} 0%, ${BRAND.dark} 45%, ${BRAND.dark} 100%)` : 'radial-gradient(circle at 34% 28%, #7A7A7A 0%, #3A3A3A 30%, #161616 62%, #0A0A0A 100%)',
          boxShadow: '0 40px 90px rgba(0,0,0,.35)',
        }}/>,
      );
    }
  });
  return <AbsoluteFill>{layers}</AbsoluteFill>;
};
