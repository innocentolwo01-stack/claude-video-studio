// UI motions adopted from the Notion films . See docs/CHARACTER-MOTION.md §4.
import React from 'react';
import {Easing} from 'remotion';
import {C, SANS, prog, pop, enter, lerp, clamp, Roll} from './kit.jsx';
import {Avatar} from './components.jsx';

const rnd = (k) => { const s = Math.sin(k * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

// Typewriter line on blank white with a tall blinking caret ("Notion is……").
export const TypeLine = ({t, at, text, cps = 14, y = 900, size = 76, weight = 700, theme = 'white', hideCaretAt}) => {
  const n = Math.floor(clamp((t - at) * cps, 0, text.length));
  const caretOn = (hideCaretAt === undefined || t < hideCaretAt) && (t < at || n < text.length ? true : Math.floor(t * 2) % 2 === 0);
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: y - size * 0.7, textAlign: 'center', font: `${weight} ${size}px ${SANS}`, letterSpacing: -1.5, color: theme === 'white' ? C.ink : 'white', whiteSpace: 'pre'}}>
      {text.slice(0, n)}
      <span style={{display: 'inline-block', width: Math.max(4, size * 0.06), height: n ? size * 1.05 : size * 2.6, marginLeft: 4, verticalAlign: n ? 'text-bottom' : 'middle', background: theme === 'white' ? C.ink : 'white', opacity: caretOn ? 1 : 0}}/>
    </div>
  );
};

// Statement row with a tag pill that can be crossed out ("Notion is not a [✗ Task tracker]").
const PILL = {blue: ['#2F6FE0', '#EAF1FF', '#BBD0FA'], red: ['#D2463E', '#FDECEA', '#F4C2BE'], yellow: ['#9A7A10', '#FFF8D9', '#F0DF92'], gray: ['#55554F', '#F5F5F3', '#E2E2DE']};
export const PillTag = ({t, at, label, icon = '', tone = 'blue', crossAt, size = 34}) => {
  const x = crossAt !== undefined ? prog(t, crossAt, 0.3) : 0;
  const [fg, bg, line] = x > 0 ? PILL.red : PILL[tone];
  return (
    <span style={{position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 10, padding: '8px 18px', borderRadius: 14, background: bg, border: `2px solid ${line}`, color: fg,
      font: `600 ${size}px ${SANS}`, transform: `scale(${pop(t, at, 0.3) || 0})`, transformOrigin: 'left center', verticalAlign: 'middle'}}>
      {x > 0 ? <span style={{fontWeight: 800, transform: `scale(${pop(t, crossAt, 0.25)})`}}>✕</span> : icon && <span>{icon}</span>}
      <span style={{position: 'relative'}}>
        {label}
        <span style={{position: 'absolute', left: 0, top: '54%', height: 3, width: `${x * 100}%`, background: fg}}/>
      </span>
    </span>
  );
};

// Checklist: boxes fill blue, the check draws, the text strikes through and dims, staggered.
export const CheckList = ({t, at, items, x = 150, y = 700, size = 44, theme = 'white'}) => (
  <div style={{position: 'absolute', left: x, top: y}}>
    {items.map((it, i) => {
      const ap = enter(t, at + i * 0.08, 0.3, 10);
      const c = it.checkAt !== undefined ? prog(t, it.checkAt, 0.22) : 0;
      const s = it.checkAt !== undefined ? prog(t, it.checkAt + 0.12, 0.3) : 0;
      return (
        <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, marginBottom: size * 0.5, ...ap}}>
          <svg width={size} height={size} viewBox="0 0 44 44" style={{transform: `scale(${c > 0 && c < 1 ? lerp(0.85, 1, c) : 1})`}}>
            <rect x="2" y="2" width="40" height="40" rx="7" fill={c > 0.3 ? C.blue : 'white'} stroke={c > 0.3 ? C.blue : '#9A9A95'} strokeWidth="3"/>
            <path d="M11 22.5l7.5 7.5 15-16" fill="none" stroke="white" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp((c - 0.3) / 0.7)}/>
          </svg>
          <span style={{position: 'relative', font: `600 ${size * 0.95}px ${SANS}`, color: s > 0 ? `rgba(10,12,12,${lerp(1, 0.38, s)})` : C.ink}}>
            {it.text}
            <span style={{position: 'absolute', left: 0, top: '55%', height: 3.5, width: `${s * 100}%`, background: 'rgba(10,12,12,.55)'}}/>
          </span>
        </div>
      );
    })}
  </div>
);

// Big emoji reaction counter that pops and counts up ("🔥 6").
export const ReactionPop = ({t, at, emoji = '🔥', from = 1, to = 6, x = 540, y = 960, size = 1}) => {
  if (t < at) return null;
  const s = pop(t, at, 0.35);
  const n = Math.round(lerp(from, to, prog(t, at + 0.2, 0.6, Easing.out(Easing.cubic))));
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${s * size})`, display: 'flex', alignItems: 'center', gap: 22,
      padding: '22px 46px', borderRadius: 999, background: '#EAF1FF', border: `5px solid ${C.blue}`, boxShadow: '0 18px 40px rgba(59,114,229,.18)'}}>
      <span style={{fontSize: 90}}>{emoji}</span>
      <span style={{font: `800 104px ${SANS}`, color: C.blue, fontVariantNumeric: 'tabular-nums'}}>{n}</span>
    </div>
  );
};

// Overlapping avatar row with a "+N" count. First avatar is our head.
export const AvatarStack = ({t, at, x = 540, y = 960, count = 5, more = 2, size = 96}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%, -50%)', display: 'flex', alignItems: 'center'}}>
    {Array.from({length: count}, (_, i) => (
      <div key={i} style={{marginLeft: i ? -size * 0.28 : 0, transform: `scale(${pop(t, at + i * 0.08, 0.3)})`, zIndex: count - i}}>
        {i === 0 ? <Avatar t={t} size={size}/> : (
          <div style={{width: size, height: size, borderRadius: '50%', boxSizing: 'border-box', border: `3px solid white`, outline: `2px solid ${C.edge}`,
            background: ['#F2C14E', '#7BC4A4', '#E06C6C', '#8E9BEA'][i % 4], display: 'grid', placeItems: 'center', font: `800 ${size * 0.36}px ${SANS}`, color: 'white'}}>
            {'ABCDE'[i]}
          </div>
        )}
      </div>
    ))}
    <span style={{marginLeft: 18, font: `800 ${size * 0.5}px ${SANS}`, color: C.ink, transform: `scale(${pop(t, at + count * 0.08, 0.3)})`}}>+{more}</span>
  </div>
);

// "Busywork" swarm: scattered, rotated task chips drifting; swept away at sweepAt.
export const TaskSwarm = ({t, at, sweepAt, tasks, area = [60, 520, 960, 900], theme = 'white'}) => (
  <>
    {tasks.map((txt, i) => {
      const px = area[0] + rnd(i + 1) * (area[2] - 260), py = area[1] + rnd(i + 51) * area[3];
      const r = (rnd(i + 17) - 0.5) * 64;
      const s = pop(t, at + rnd(i + 33) * 0.6, 0.3);
      const drift = Math.sin(t * 1.3 + i) * 6;
      const sw = sweepAt !== undefined ? prog(t, sweepAt + (py - area[1]) / area[3] * 0.25, 0.45, Easing.in(Easing.cubic)) : 0;
      return (
        <div key={i} style={{position: 'absolute', left: px - sw * 1500, top: py + drift, transform: `rotate(${r + sw * -20}deg) scale(${s})`,
          display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', borderRadius: 10, background: 'white', border: `2px solid ${C.edge}`,
          boxShadow: '0 6px 16px rgba(0,0,0,.06)', font: `600 22px ${SANS}`, color: C.ink, whiteSpace: 'nowrap'}}>
          <span style={{width: 18, height: 18, borderRadius: 4, border: '2.5px solid #9A9A95'}}/>{txt}
        </div>
      );
    })}
  </>
);

// Kanban with one card carried by the actor from column `from` to column `to`.
// Pass the actor's pose (poseAt) so the card rides on it between pickAt and dropAt.
const KB = {w: 270, gap: 45, head: 70, card: 104, cgap: 16};
export const kanbanSlot = (x, y, col, row) => [x + col * (KB.w + KB.gap), y + KB.head + row * (KB.card + KB.cgap)];
export const Kanban = ({t, at, x = 90, y = 560, columns, carry, pose}) => (
  // zIndex 0 makes this its own stacking context, so the lifted card never paints over the actor
  <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, zIndex: 0}}>
    {columns.map((col, ci) => {
      const [hx] = kanbanSlot(x, y, ci, 0);
      return (
        <div key={ci} style={{position: 'absolute', left: hx, top: y, width: KB.w, ...enter(t, at + ci * 0.08, 0.3, 14)}}>
          <span style={{display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 8, background: col.bg, border: `1.5px solid ${col.line}`, color: col.fg, font: `700 21px ${SANS}`}}>● {col.title}</span>
        </div>
      );
    })}
    {columns.flatMap((col, ci) => col.cards.map((title, ri) => {
      const isCarried = carry && ci === carry.from && ri === carry.row;
      let [cx, cy] = kanbanSlot(x, y, ci, ri);
      let rot = 0, lift = 0;
      if (carry && !isCarried) {
        // close the gap in the source column, open one in the target column
        if (ci === carry.from && ri > carry.row) cy -= (KB.card + KB.cgap) * prog(t, carry.pickAt + 0.1, 0.35);
        if (ci === carry.to && ri >= carry.toRow) cy += (KB.card + KB.cgap) * prog(t, carry.dropAt - 0.3, 0.3);
      }
      if (isCarried && t >= carry.pickAt) {
        const [tx, ty] = kanbanSlot(x, y, carry.to, carry.toRow);
        const grab = prog(t, carry.pickAt, 0.15); // ease onto the actor instead of snapping
        if (t < carry.dropAt) { cx = lerp(cx, pose.x - KB.w + 30, grab); cy = lerp(cy, pose.y - 22, grab); rot = (4 + pose.rot * 0.4) * grab; lift = grab; }
        else { const u = prog(t, carry.dropAt, 0.3); cx = lerp(pose.x - KB.w + 30, tx, u); cy = lerp(pose.y - 22, ty, u); rot = lerp(4, 0, u); lift = 1 - u; }
      }
      const ap = enter(t, at + 0.15 + ci * 0.08 + ri * 0.05, 0.3, 10);
      return (
        <div key={`${ci}-${ri}`} style={{position: 'absolute', left: cx, top: cy, width: KB.w, height: KB.card, boxSizing: 'border-box', padding: '14px 18px', borderRadius: 14,
          background: 'white', border: `2px solid ${lift > 0.5 ? C.blue : C.edge}`, boxShadow: `0 ${4 + 18 * lift}px ${12 + 30 * lift}px rgba(0,0,0,${0.05 + 0.1 * lift})`,
          font: `600 22px/1.3 ${SANS}`, color: C.ink, opacity: ap.opacity, filter: ap.filter, transform: `${ap.transform} rotate(${rot}deg)`, zIndex: isCarried ? 5 : 1}}>
          {title}
          {isCarried && t >= carry.dropAt + 0.2 && carry.tag && (
            <div style={{marginTop: 8, transform: `scale(${pop(t, carry.dropAt + 0.2)})`, transformOrigin: 'left center'}}>
              <span style={{padding: '3px 10px', borderRadius: 6, background: '#FDECEA', border: '1.5px solid #F4C2BE', color: '#D2463E', font: `700 17px ${SANS}`}}>{carry.tag}</span>
            </div>
          )}
        </div>
      );
    }))}
  </div>
);
