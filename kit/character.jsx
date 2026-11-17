// Character motion system — our head acting like the round characters in the Notion films
// Spec: docs/CHARACTER-MOTION.md.
//
// <Actor t path states .../> draws the head; poseAt(t, cfg) returns the same pose so scenes can
// attach things to it (a card it carries, a stamp it drops).
import React from 'react';
import {Easing} from 'remotion';
import {C, SANS, prog, lerp, clamp, Head} from './kit.jsx';

const IN_OUT = Easing.bezier(0.45, 0, 0.2, 1); // quick departure, soft arrival
const rnd = (k) => { const s = Math.sin(k * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

// ---------- path ----------
// path: [{t, x, y, s?, arc?, ease?}] — waypoints; a repeated position is a hold.
// arc bends the segment (fraction of its length, + = bulge to the left of travel).
const along = (t, path) => {
  if (t <= path[0].t) return {...path[0], s: path[0].s ?? 1, seg: -1};
  for (let k = 1; k < path.length; k++) {
    const a = path[k - 1], b = path[k];
    if (t < b.t) {
      const e = (b.ease ?? IN_OUT)(clamp((t - a.t) / (b.t - a.t)));
      const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
      const arc = b.arc ?? 0.18;
      const cx = (a.x + b.x) / 2 - (dy / len) * arc * len, cy = (a.y + b.y) / 2 + (dx / len) * arc * len;
      const x = (1 - e) ** 2 * a.x + 2 * (1 - e) * e * cx + e ** 2 * b.x;
      const y = (1 - e) ** 2 * a.y + 2 * (1 - e) * e * cy + e ** 2 * b.y;
      return {x, y, s: lerp(a.s ?? 1, b.s ?? 1, e), seg: k};
    }
  }
  const z = path[path.length - 1];
  return {...z, s: z.s ?? 1, seg: path.length};
};

const moves = (path) => path.slice(1).map((b, i) => ({a: path[i], b})).filter(({a, b}) => Math.hypot(b.x - a.x, b.y - a.y) > 40);

// ---------- pose ----------
// cfg: {path, appear?, exit?, boops?: [t], float?: 0..1, boil?: 0..1 (lower it for big heads)}
export const poseAt = (t, {path, appear, exit, boops = [], float = 1, boil: boilAmt = 1}) => {
  const p = along(t, path);
  const p0 = along(t - 1 / 60, path), p1 = along(t + 1 / 60, path);
  const vx = (p1.x - p0.x) * 30, vy = (p1.y - p0.y) * 30;
  const speed = Math.hypot(vx, vy);
  let x = p.x, y = p.y, rot = clamp(vx / 85, -15, 15), sx = 1, sy = 1;

  // stretch along the direction of travel
  const st = clamp(speed / 2600, 0, 0.16);
  // anticipation (crouch before take-off) and landing squash with a damped wobble
  let squash = 0;
  for (const {a, b} of moves(path)) {
    if (b.t - a.t >= 0.25 && t >= a.t - 0.12 && t < a.t) squash = Math.max(squash, Math.sin(Math.PI * (t - (a.t - 0.12)) / 0.12) * 0.1);
    const u = t - b.t;
    if (u >= 0 && u < 0.45) squash = Math.max(squash, 0.14 * Math.exp(-7 * u) * Math.cos(18 * u));
    if (u >= 0 && u < 0.45) rot += -Math.sign(b.x - a.x) * 9 * Math.exp(-6 * u) * Math.sin(16 * u); // settle rock
  }
  for (const bt of boops) {
    const u = t - bt;
    if (u >= 0 && u < 0.5) squash = Math.max(squash, 0.2 * Math.exp(-6 * u) * Math.cos(20 * u));
  }
  sx *= 1 + squash; sy *= 1 - squash;

  // idle float when resting
  const rest = clamp(1 - speed / 120);
  y += Math.sin(t * 2.3) * 6 * rest * float;
  rot += Math.sin(t * 1.6) * 2.2 * rest * float;

  // hand-drawn "boil": tiny jitter that changes on twos (12 per second)
  const k = Math.floor(t * 12);
  rot += (rnd(k) - 0.5) * 1.4 * boilAmt;
  const boil = 1 + (rnd(k + 99) - 0.5) * 0.014 * boilAmt;

  // appear (pop with overshoot + spin-in) and exit (anticipate, then shrink)
  let s = p.s * boil;
  if (appear !== undefined) {
    if (t < appear) s = 0;
    else {
      const u = prog(t, appear, 0.42, Easing.linear);
      s *= u < 0.55 ? lerp(0, 1.18, Easing.out(Easing.cubic)(u / 0.55)) : lerp(1.18, 1, Easing.inOut(Easing.quad)((u - 0.55) / 0.45));
      rot += (1 - Easing.out(Easing.cubic)(u)) * -28;
    }
  }
  if (exit !== undefined && t >= exit) {
    const u = prog(t, exit, 0.3, Easing.linear);
    s *= u < 0.35 ? lerp(1, 1.12, u / 0.35) : lerp(1.12, 0, Easing.in(Easing.cubic)((u - 0.35) / 0.65));
    rot += u * 30;
  }
  return {x, y, rot, s, sx, sy, vx, vy, speed, stretch: st, angle: Math.atan2(vy, vx)};
};

// ---------- accessories of motion ----------
// Dashed speed lines trailing behind (Custom Agents). Dashes re-shuffle on twos.
export const SpeedLines = ({t, pose, size, color = C.blue}) => {
  const amt = clamp((pose.speed - 250) / 1400);
  if (amt <= 0.02) return null;
  const k = Math.floor(t * 12);
  const back = pose.angle + Math.PI;
  const len = size * (0.6 + 1.4 * amt);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
      {[-0.32, 0, 0.32].map((o, i) => {
        const nx = -Math.sin(back) * o * size, ny = Math.cos(back) * o * size;
        const x0 = pose.x + Math.cos(back) * size * 0.55 + nx, y0 = pose.y + Math.sin(back) * size * 0.55 + ny;
        const l = len * (i === 1 ? 1 : 0.7) * (0.8 + 0.4 * rnd(k + i * 7));
        return <line key={i} x1={x0} y1={y0} x2={x0 + Math.cos(back) * l} y2={y0 + Math.sin(back) * l}
          stroke={color} strokeWidth={4} strokeLinecap="round" opacity={0.85 * amt + 0.15}
          strokeDasharray={`${14 + 10 * rnd(k + i)} ${10 + 8 * rnd(k + i + 3)}`} strokeDashoffset={rnd(k + i + 5) * 30}/>;
      })}
    </svg>
  );
};

// "Thinking" — three dots (yellow, red, blue) bouncing in a wave, optional label.
export const ThinkDots = ({t, x, y, label, size = 18, theme = 'white'}) => (
  <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 16, transform: 'translateY(-50%)'}}>
    {label && <span style={{font: `700 46px ${SANS}`, color: theme === 'white' ? C.ink : 'white', letterSpacing: -1}}>{label}</span>}
    <span style={{display: 'flex', gap: size * 0.55, alignItems: 'center'}}>
      {['#F2C14E', '#E06C6C', C.blue].map((c, i) => (
        <span key={i} style={{width: size, height: size, borderRadius: size, background: c,
          transform: `translateY(${-Math.max(0, Math.sin(t * 7.5 - i * 0.9)) * size * 0.7}px)`}}/>
      ))}
    </span>
  </div>
);

// "Working" — the Notion face turns into cursive loops while it writes. We keep our face and draw the
// loops beside it: a cursive ℓℓℓ line that writes itself, then restarts, boiling on twos.
const LOOPS = 'M0 30 C 10 30 22 -8 14 -12 C 6 -16 4 12 16 30 C 26 44 40 30 48 30 C 58 30 70 -8 62 -12 C 54 -16 52 12 64 30 C 74 44 88 30 96 30 C 106 30 118 -8 110 -12 C 102 -16 100 12 112 30 C 122 44 136 30 144 30';
export const WorkScribble = ({t, x, y, scale = 1, color = C.blue}) => {
  const cyc = (t % 0.9) / 0.9;
  const draw = clamp(cyc / 0.75);
  const k = Math.floor(t * 12);
  return (
    <svg width={170 * scale} height={90 * scale} viewBox="-10 -30 170 90"
      style={{position: 'absolute', left: x, top: y, overflow: 'visible', transform: `rotate(${(rnd(k) - 0.5) * 4}deg)`}}>
      <path d={LOOPS} fill="none" stroke={color} strokeWidth={5.5} strokeLinecap="round" strokeLinejoin="round"
        pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} opacity={cyc > 0.88 ? 1 - (cyc - 0.88) / 0.12 : 1}/>
    </svg>
  );
};

// A small trace the character leaves behind as it passes items ("1 reply" in the Notion film).
export const Stamp = ({t, at, x, y, label = '1 reply', theme = 'white'}) => {
  if (t < at) return null;
  const u = prog(t, at, 0.3, Easing.linear);
  const s = u < 0.6 ? lerp(0.3, 1.12, u / 0.6) : lerp(1.12, 1, (u - 0.6) / 0.4);
  return (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 10, transform: `scale(${s})`, transformOrigin: 'left center', opacity: clamp(u * 3)}}>
      <div style={{position: 'relative', width: 40, height: 40, borderRadius: 20, background: 'white', border: `2px solid ${C.edge}`, overflow: 'hidden', boxSizing: 'border-box'}}>
        <Head t={t} x={20} y={22} size={46}/>
      </div>
      <span style={{font: `700 22px ${SANS}`, color: C.blue}}>{label}</span>
    </div>
  );
};

// ---------- the actor ----------
// states: [{from, to, mood?: 'think'|'work'|'happy'|'wide'|'focus'|'talk', look?: [x, y], label?}]
// badge: draw the head inside a round ring like the Notion character (1) or bare (0).
// envelope: per-frame voice levels (scripts/envelope.py) — drives the mouth while mood is 'talk'.
export const lipSync = (t, env) => {
  const f = Math.round(t * 30), g = (i) => env[i] || 0;
  const a = g(f) * 0.42 + g(f - 1) * 0.25 + g(f + 1) * 0.21 + g(f - 2) * 0.12;
  return clamp((a - 0.065) / 0.67, 0.02, 0.9);
};

export const Actor = ({t, path, states = [], appear, exit, boops = [], size = 200, badge = 1, ring = C.ink, trail = C.blue, theme = 'white', float = 1, boil = 1, envelope}) => {
  const pose = poseAt(t, {path, appear, exit, boops, float, boil});
  if (pose.s <= 0.001) return null;
  const st = states.find((q) => t >= q.from && t < q.to) ?? {};
  const mood = st.mood;
  // gaze: at a target, toward travel, up-right when thinking, scanning when working
  let gaze = [0, 0];
  if (st.look) { const dx = st.look[0] - pose.x, dy = st.look[1] - pose.y, l = Math.hypot(dx, dy) || 1; gaze = [dx / l * 0.9, dy / l * 0.9]; }
  else if (pose.speed > 200) gaze = [Math.cos(pose.angle) * 0.9, Math.sin(pose.angle) * 0.9];
  else if (mood === 'think') gaze = [0.75, -0.95];
  else if (mood === 'work') { const step = Math.floor(t * 6) % 4; gaze = [[-0.8, -0.3, 0.3, 0.8][step], 0.55]; }
  const workNod = mood === 'work' ? Math.sin(t * 2 * Math.PI * 5) * 1.6 : 0;
  const thinkTilt = mood === 'think' ? 8 : 0;
  const headMood = mood === 'think' || mood === 'talk' ? null : mood === 'work' ? 'focus' : mood;
  const d = size * pose.s;
  const deg = (pose.angle * 180) / Math.PI;
  return (
    <>
      {trail && <SpeedLines t={t} pose={pose} size={d} color={trail}/>}
      <div style={{position: 'absolute', left: pose.x, top: pose.y, width: 0, height: 0,
        transform: `rotate(${deg}deg) scale(${1 + pose.stretch}, ${1 - pose.stretch * 0.75}) rotate(${-deg}deg) scale(${pose.sx}, ${pose.sy}) rotate(${pose.rot + workNod + thinkTilt}deg)`}}>
        <Head t={t} x={0} y={0} size={d} cursor={badge} pointer={false} ring={ring} mood={headMood} gaze={gaze} talk={mood === 'talk' ? 1 : 0}
          opening={mood === 'talk' && envelope ? lipSync(t, envelope) : undefined}/>
      </div>
      {mood === 'think' && <ThinkDots t={t} x={pose.x + d * 0.62} y={pose.y - d * 0.05} label={st.label} theme={theme}/>}
      {mood === 'work' && <WorkScribble t={t} x={pose.x + d * 0.45} y={pose.y + d * 0.18} scale={d / 220}/>}
    </>
  );
};
