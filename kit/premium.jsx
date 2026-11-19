// Premium graphics layer for brand episodes (brand-coloured via props). Original components; no kit file is modified.
// GlossySlot · PhoneFrame · IGPost · IGFeed · BankIllustration · CoinStream · Card3D · CameraPush · Shine
import React from 'react';
import {Img, staticFile, Easing} from 'remotion';
import {C, SANS, SERIF, prog, lerp, pop, clamp, hexA} from './kit.jsx';

// ---------- camera: slow push + slight drift on whatever it wraps ----------
export const CameraPush = ({t, from = 0, to = 6, z0 = 1, z1 = 1.06, origin = '50% 45%', children}) => {
  const p = clamp((t - from) / Math.max(0.1, to - from));
  const e = Easing.inOut(Easing.sin)(p);
  return <div style={{position: 'absolute', inset: 0, transform: `scale(${lerp(z0, z1, e)}) translateY(${lerp(0, -10, e)}px)`, transformOrigin: origin}}>{children}</div>;
};

// ---------- moving specular sheen over a surface ----------
export const Shine = ({t, at = 0, period = 2.6, angle = 110, strength = 0.35, radius = 0}) => {
  const u = ((t - at) % period) / period;
  const x = lerp(-60, 160, u);
  return <div style={{position: 'absolute', inset: 0, borderRadius: radius, pointerEvents: 'none', mixBlendMode: 'screen',
    background: `linear-gradient(${angle}deg, transparent ${x - 18}%, rgba(255,255,255,${strength}) ${x}%, transparent ${x + 18}%)`}}/>;
};

// ---------- 3D bank card with tilt + sheen ----------
export const Card3D = ({t, at, x, y, w: W = 560, color = '#FF4F40', mark, label = 'DEBIT', tilt = [12, -18], float = 1}) => {
  if (t < at) return null;
  const s = pop(t, at, 0.4);
  const tt = t - at;
  const rx = tilt[0] + Math.sin(tt * 1.1) * 4 * float, ry = tilt[1] + Math.cos(tt * 0.9) * 6 * float;
  const H = W * 0.63;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: H, perspective: 1400}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${s}) rotateX(${rx}deg) rotateY(${ry}deg)`, transformStyle: 'preserve-3d', borderRadius: W * 0.06,
        background: `linear-gradient(135deg, ${hexA('#FFFFFF', 0.18)} 0%, ${color} 30%, ${color} 70%, ${hexA('#000000', 0.18)} 100%), ${color}`,
        boxShadow: `0 ${W * 0.08}px ${W * 0.16}px rgba(0,0,0,.38), inset 0 2px 0 rgba(255,255,255,.35)`, overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,.07) 1px, transparent 1.2px)', backgroundSize: '6px 6px'}}/>
        <div style={{position: 'absolute', left: W * 0.08, top: W * 0.08}}>{mark}</div>
        <div style={{position: 'absolute', left: W * 0.08, top: H * 0.44, width: W * 0.15, height: W * 0.11, borderRadius: W * 0.018,
          background: 'linear-gradient(135deg,#FBE3A1 0%,#D6AE5B 45%,#B48A3A 100%)', boxShadow: 'inset 0 0 0 2px rgba(120,80,20,.35)'}}>
          <div style={{position: 'absolute', inset: '22% 30%', borderLeft: '2px solid rgba(120,80,20,.4)', borderRight: '2px solid rgba(120,80,20,.4)'}}/>
        </div>
        <div style={{position: 'absolute', left: W * 0.08, bottom: W * 0.08, font: `600 ${W * 0.045}px ${SANS}`, color: 'rgba(255,255,255,.9)', letterSpacing: 3}}>•••• 4291</div>
        <div style={{position: 'absolute', right: W * 0.08, bottom: W * 0.075, font: `800 ${W * 0.05}px ${SANS}`, color: 'white', letterSpacing: 2}}>{label}</div>
        <Shine t={t} at={at} radius={W * 0.06} strength={0.4}/>
      </div>
    </div>
  );
};

// ---------- glossy slot machine ----------
// items: [[name, color]]; landed: {name, color, logo}. Reel drives from `pos` (rows), `blur` (px), `landedAt`.
export const GlossySlot = ({t, x = 60, y = 150, w: W = 760, items, pos, blur = 0, landed, landedAt, body = '#14233C', accent = '#FF4F40', pullP = 0, header}) => {
  const H = W * 0.86, ROW = W * 0.25;
  const isLanded = landed && t >= landedAt;
  const flash = isLanded && Math.floor((t - landedAt) * 8) % 2 === 0;
  const rows = [];
  for (let k = -2; k <= 2; k++) {
    const idx = Math.floor(pos) + k, frac = pos - Math.floor(pos);
    const fin = isLanded && k === 0;
    const [name, col] = fin ? [landed.name, landed.color] : items[((idx % items.length) + items.length) % items.length];
    const yy = H * 0.37 + (k - (isLanded ? 0 : frac)) * ROW - ROW / 2;
    const depth = Math.abs((yy + ROW / 2 - H * 0.37) / (ROW * 2));  // 0 centre → 1 edge
    rows.push(
      <div key={k} style={{position: 'absolute', left: 0, right: 0, top: yy, height: ROW, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20,
        transform: `perspective(700px) rotateX(${(yy + ROW / 2 - H * 0.37) / ROW * -18}deg) scale(${1 - depth * 0.12})`, opacity: 1 - depth * 0.35}}>
        {fin && landed.logo && <div style={{transform: `scale(${pop(t, landedAt, 0.3)})`}}>{landed.logo}</div>}
        <span style={{font: `900 ${fin ? W * 0.15 : W * 0.125}px ${SANS}`, color: col, letterSpacing: -2, transform: fin ? `scale(${pop(t, landedAt, 0.3)})` : undefined}}>{name}</span>
      </div>
    );
  }
  const bulbs = 16;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W + 120, height: H + 80}}>
      {header}
      {/* cabinet */}
      <div style={{position: 'absolute', left: 0, top: 70, width: W, height: H, borderRadius: W * 0.07,
        background: `linear-gradient(180deg, ${hexA('#FFFFFF', 0.16)} 0%, ${body} 18%, ${body} 82%, ${hexA('#000000', 0.35)} 100%), ${body}`,
        boxShadow: `0 40px 90px rgba(0,0,0,.45), inset 0 3px 0 rgba(255,255,255,.25), inset 0 -6px 0 rgba(0,0,0,.35)`}}>
        {/* chrome rim */}
        <div style={{position: 'absolute', inset: 14, borderRadius: W * 0.055, border: '6px solid transparent', background: 'linear-gradient(135deg,#F5F7FA,#9AA5B5 40%,#E7EBF1 60%,#7D8899) border-box',
          WebkitMask: 'linear-gradient(#000 0 0) padding-box, linear-gradient(#000 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude'}}/>
        {Array.from({length: bulbs}, (_, i) => {
          const top = i < bulbs / 2, k = i % (bulbs / 2);
          const bx = 46 + k * ((W - 92) / (bulbs / 2 - 1)), by = top ? 36 : H - 36;
          const on = isLanded ? flash === (i % 2 === 0) : Math.floor(t * 7 + i) % 3 === 0;
          return <div key={i} style={{position: 'absolute', left: bx - 11, top: by - 11, width: 22, height: 22, borderRadius: 11,
            background: on ? `radial-gradient(circle at 35% 30%, #fff, ${accent} 55%)` : `radial-gradient(circle at 35% 30%, #6B7A94, #2A3850)`, boxShadow: on ? `0 0 22px 4px ${hexA(accent, 0.75)}` : 'none'}}/>;
        })}
        {/* reel window */}
        <div style={{position: 'absolute', left: 52, top: 74, right: 52, bottom: 74, borderRadius: W * 0.04, overflow: 'hidden',
          background: 'linear-gradient(180deg,#E9EDF3 0%,#FFFFFF 30%,#FFFFFF 70%,#E1E6EE 100%)', boxShadow: 'inset 0 18px 30px rgba(0,0,0,.28), inset 0 -18px 30px rgba(0,0,0,.22)'}}>
          <div style={{position: 'absolute', inset: 0, filter: `blur(${blur}px)`}}>{rows}</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: '30%', background: 'linear-gradient(180deg, rgba(255,255,255,.95), rgba(255,255,255,0))'}}/>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: '30%', background: 'linear-gradient(0deg, rgba(255,255,255,.95), rgba(255,255,255,0))'}}/>
          <div style={{position: 'absolute', left: 0, right: 0, top: '42%', height: 4, background: isLanded ? accent : 'rgba(20,35,60,.18)', boxShadow: isLanded ? `0 0 18px ${accent}` : 'none'}}/>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(100deg, rgba(255,255,255,0) 30%, rgba(255,255,255,.35) 45%, rgba(255,255,255,0) 60%)'}}/>
        </div>
      </div>
      {/* lever */}
      <div style={{position: 'absolute', left: W - 6, top: 70 + H * 0.42, width: 58, height: 120, borderRadius: '0 26px 26px 0', background: `linear-gradient(90deg, #7D8899, #E7EBF1, #9AA5B5)`}}/>
      <div style={{position: 'absolute', left: W + 22, top: 70 + H * 0.05, width: 22, height: H * 0.45, borderRadius: 11, background: 'linear-gradient(90deg,#8C97A8,#F3F5F8,#A3AEBE)',
        transformOrigin: `11px ${H * 0.45}px`, transform: `rotate(${pullP * 34}deg)`}}>
        <div style={{position: 'absolute', left: -31, top: -64, width: 84, height: 84, borderRadius: 42, background: `radial-gradient(circle at 35% 30%, #fff 0%, ${accent} 30%, ${hexA('#000000', 0.25)} 120%)`, boxShadow: `0 10px 24px ${hexA(accent, 0.55)}`}}/>
      </div>
      {/* jackpot burst */}
      {isLanded && t < landedAt + 1.2 && Array.from({length: 18}, (_, i) => {
        const a = (i / 18) * Math.PI * 2, u = prog(t, landedAt, 0.9, Easing.out(Easing.cubic));
        const r = lerp(60, W * 0.62, u);
        return <div key={i} style={{position: 'absolute', left: W / 2 + Math.cos(a) * r - 8, top: 70 + H * 0.42 + Math.sin(a) * r * 0.7 - 8, width: 16, height: 16, borderRadius: i % 3 ? 8 : 3,
          background: i % 2 ? accent : '#FFD25A', opacity: 1 - u, transform: `rotate(${a * 57}deg)`}}/>;
      })}
    </div>
  );
};

// ---------- phone frame ----------
export const PhoneFrame = ({x, y, w: W = 520, children, tilt = 0, shadow = true}) => {
  const H = W * 2.05;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: H, transform: `rotate(${tilt}deg)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: W * 0.14, background: 'linear-gradient(135deg,#3A3F4B,#0E1116 40%,#2A2F39)', boxShadow: shadow ? '0 50px 110px rgba(0,0,0,.5), inset 0 0 0 2px rgba(255,255,255,.12)' : 'none'}}/>
      <div style={{position: 'absolute', inset: W * 0.032, borderRadius: W * 0.115, overflow: 'hidden', background: 'white'}}>
        {children}
        <div style={{position: 'absolute', left: '50%', top: W * 0.025, width: W * 0.3, height: W * 0.075, marginLeft: -W * 0.15, borderRadius: W * 0.04, background: '#0B0D11'}}/>
      </div>
    </div>
  );
};

// ---------- Instagram-style icons (generic line icons) ----------
const Heart = ({s = 30, fill}) => <svg width={s} height={s} viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.5-9.3C1.2 8.5 3.3 5 6.8 5c2 0 3.5 1.1 5.2 3 1.7-1.9 3.2-3 5.2-3 3.5 0 5.6 3.5 4.3 6.7C19.5 16.4 12 21 12 21z" fill={fill ?? 'none'} stroke={fill ?? '#111'} strokeWidth="1.9"/></svg>;
const Bubble = ({s = 30}) => <svg width={s} height={s} viewBox="0 0 24 24"><path d="M20.5 11.5a8.5 8.5 0 1 1-3.3-6.7A8.4 8.4 0 0 1 20.5 11.5zM20.5 20.5l-3.2-1.4" fill="none" stroke="#111" strokeWidth="1.9" strokeLinejoin="round"/></svg>;
const Send = ({s = 30}) => <svg width={s} height={s} viewBox="0 0 24 24"><path d="M21 3 3 10.5l7 2.5 2.5 7L21 3zM10 13l5-5" fill="none" stroke="#111" strokeWidth="1.9" strokeLinejoin="round"/></svg>;
const Save = ({s = 30}) => <svg width={s} height={s} viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4.5L6 21z" fill="none" stroke="#111" strokeWidth="1.9" strokeLinejoin="round"/></svg>;

// ---------- one Instagram sponsored post (generic UI, illustration) ----------
export const IGPost = ({w: W = 456, account = 'brand', avatar, media, mediaBg = '#E9ECF1', headline, cta = 'Learn more', ctaColor = '#0866FF', liked = false, caption, overlay}) => (
  <div style={{width: W, background: 'white'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px'}}>
      <div style={{width: 40, height: 40, borderRadius: 20, padding: 2, background: 'linear-gradient(45deg,#F9CE34,#EE2A7B,#6228D7)'}}>
        <div style={{width: '100%', height: '100%', borderRadius: '50%', background: 'white', display: 'grid', placeItems: 'center', overflow: 'hidden'}}>{avatar}</div>
      </div>
      <div><div style={{font: `700 17px ${SANS}`, color: '#111'}}>{account}</div><div style={{font: `500 14px ${SANS}`, color: '#666'}}>Sponsored</div></div>
      <div style={{marginLeft: 'auto', font: `900 20px ${SANS}`, color: '#111', letterSpacing: 2}}>···</div>
    </div>
    <div style={{position: 'relative', width: W, height: W, background: mediaBg, overflow: 'hidden'}}>
      {media && <Img src={staticFile(media)} style={{width: '100%', height: '100%', objectFit: 'cover'}}/>}
      {headline && <div style={{position: 'absolute', left: 20, right: 20, bottom: 22, font: `900 ${W * 0.085}px/1.08 ${SANS}`, color: 'white', textShadow: '0 4px 18px rgba(0,0,0,.45)', letterSpacing: -1}}>{headline}</div>}
      {overlay}
    </div>
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', background: hexA(ctaColor, 0.08), borderBottom: `1px solid ${hexA(ctaColor, 0.2)}`}}>
      <span style={{font: `700 17px ${SANS}`, color: ctaColor}}>{cta}</span><span style={{font: `800 18px ${SANS}`, color: ctaColor}}>›</span>
    </div>
    <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '12px 14px'}}>
      <Heart fill={liked ? '#ED4956' : undefined}/><Bubble/><Send/><span style={{marginLeft: 'auto'}}><Save/></span>
    </div>
    {caption && <div style={{padding: '0 14px 14px', font: `500 16px/1.35 ${SANS}`, color: '#111'}}><b>{account}</b> {caption}</div>}
  </div>
);

// ---------- Instagram feed: stories row + posts, scrolled by `scroll` (px) ----------
export const IGFeed = ({w: W = 456, scroll = 0, posts, stories = 6}) => (
  <div style={{position: 'absolute', inset: 0, background: 'white'}}>
    <div style={{height: 64, display: 'flex', alignItems: 'center', padding: '28px 16px 0', font: `italic 700 26px ${SERIF}`, color: '#111'}}>Instagram</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 96, bottom: 0, overflow: 'hidden'}}>
      <div style={{transform: `translateY(${-scroll}px)`}}>
        <div style={{display: 'flex', gap: 12, padding: '6px 12px 12px', borderBottom: '1px solid #EEE'}}>
          {Array.from({length: stories}, (_, i) => <div key={i} style={{width: 62, height: 62, borderRadius: 31, padding: 2.5, background: 'linear-gradient(45deg,#F9CE34,#EE2A7B,#6228D7)', flex: 'none'}}>
            <div style={{width: '100%', height: '100%', borderRadius: '50%', background: `hsl(${i * 47 % 360} 25% 85%)`, border: '2.5px solid white'}}/></div>)}
        </div>
        {posts.map((p, i) => <div key={i} style={{borderBottom: '1px solid #EEE'}}><IGPost w={W} {...p}/></div>)}
      </div>
    </div>
  </div>
);

// ---------- illustrated bank building (shaded, layered) ----------
export const BankIllustration = ({x, y, w: W = 360, tone = '#E9EDF3', shade = '#B7C0CE', label, t = 0, at = 0, sign = '£'}) => {
  const s = pop(t, at, 0.4);
  if (t < at) return null;
  const H = W * 1.05;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: H, transform: `scale(${s})`, transformOrigin: 'bottom center', filter: 'drop-shadow(0 30px 40px rgba(0,0,0,.35))'}}>
      <svg width={W} height={H} viewBox="0 0 360 378">
        <defs>
          <linearGradient id="bk-col" x1="0" x2="1"><stop offset="0" stopColor={shade}/><stop offset=".35" stopColor="#FFFFFF"/><stop offset=".7" stopColor={tone}/><stop offset="1" stopColor={shade}/></linearGradient>
          <linearGradient id="bk-roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF"/><stop offset="1" stopColor={tone}/></linearGradient>
        </defs>
        <polygon points="180,8 352,92 8,92" fill="url(#bk-roof)" stroke={shade} strokeWidth="3"/>
        <circle cx="180" cy="62" r="20" fill={shade}/><text x="180" y="72" textAnchor="middle" fontFamily="Manrope" fontWeight="900" fontSize="28" fill="white">{sign}</text>
        <rect x="20" y="92" width="320" height="24" fill={tone} stroke={shade} strokeWidth="3"/>
        {[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={38 + i * 60} y="120" width="38" height="190" fill="url(#bk-col)"/><rect x={32 + i * 60} y="116" width="50" height="10" fill={tone}/><rect x={32 + i * 60} y="304" width="50" height="10" fill={tone}/></g>)}
        <rect x="14" y="314" width="332" height="20" fill={tone} stroke={shade} strokeWidth="3"/>
        <rect x="0" y="334" width="360" height="22" fill={shade}/><rect x="-6" y="356" width="372" height="22" fill={tone} stroke={shade} strokeWidth="3"/>
      </svg>
      {label && <div style={{position: 'absolute', left: 0, right: 0, top: H * 0.27, textAlign: 'center', font: `900 ${W * 0.07}px ${SANS}`, color: '#56627A', letterSpacing: 3}}>{label}</div>}
    </div>
  );
};

// ---------- stream of coins flying from a point into a target ----------
export const CoinStream = ({t, at, from, to, n = 14, dur = 1.6, color = '#F6C54A', sign = '£'}) => {
  if (t < at) return null;
  return Array.from({length: n}, (_, i) => {
    const t0 = at + (i / n) * dur * 0.7;
    const u = prog(t, t0, 0.65, Easing.inOut(Easing.cubic));
    if (u <= 0 || u >= 1) return null;
    const cx = lerp(from[0], to[0], u), cy = lerp(from[1], to[1], u) - Math.sin(u * Math.PI) * 160;
    return <div key={i} style={{position: 'absolute', left: cx - 26, top: cy - 26, width: 52, height: 52, borderRadius: 26,
      background: `radial-gradient(circle at 35% 30%, #FFF4C8, ${color} 55%, #B8861F 100%)`, boxShadow: '0 6px 12px rgba(0,0,0,.3)', display: 'grid', placeItems: 'center',
      font: `900 26px ${SANS}`, color: '#8A5E0E', transform: `rotate(${u * 360 + i * 30}deg) scale(${lerp(1, 0.6, u)})`}}>{sign}</div>;
  });
};

// ---------- 3D coverflow carousel (curved wall grid + reflections) ----------
// cards: [{render: (active) => JSX}] ; angle (deg) = carousel rotation (card i is centred when angle = i * step)
export const CurvedGrid = ({cx = 540, cy = 980, R = 820, h = 1400, color = '#FFFFFF', opacity = 0.14, spin = 0}) => {
  const lines = [];
  for (let a = -84; a <= 84; a += 10) {
    const aa = ((a + (spin % 12)) * Math.PI) / 180;
    const x = cx + R * Math.sin(aa), depth = Math.cos(aa);
    lines.push(<line key={'v' + a} x1={x} y1={cy - h / 2 * (0.75 + 0.25 * depth)} x2={x} y2={cy + h / 2 * (0.75 + 0.25 * depth)} stroke={color} strokeWidth={1.6 * (0.4 + 0.6 * depth)} opacity={opacity * (0.3 + 0.7 * depth)}/>);
  }
  for (let k = -6; k <= 6; k++) {
    const y = cy + k * (h / 12);
    const bow = k * 34;  // horizontal lines bow toward the viewer like a cylinder wall
    lines.push(<path key={'h' + k} d={`M ${cx - R} ${y - bow * 0.6} Q ${cx} ${y + bow} ${cx + R} ${y - bow * 0.6}`} fill="none" stroke={color} strokeWidth="1.4" opacity={opacity * 0.8}/>);
  }
  return <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>{lines}</svg>;
};

export const Coverflow = ({t, cards, angle, cx = 540, cy = 980, R = 760, cw = 440, ch = 780, perspective = 1700, reflect = true, activeIndex}) => {
  const n = cards.length, step = 360 / n;
  const items = cards.map((card, i) => {
    let a = i * step - angle;
    a = ((a + 180) % 360 + 360) % 360 - 180;  // -180..180
    return {card, i, a};
  }).filter((x) => Math.abs(x.a) < 100).sort((p, q) => Math.abs(q.a) - Math.abs(p.a));
  return (
    <div style={{position: 'absolute', inset: 0, perspective, perspectiveOrigin: `${cx}px ${cy - 40}px`}}>
      {items.map(({card, i, a}) => {
        const near = 1 - Math.min(1, Math.abs(a) / 60);
        const active = activeIndex === i;
        const face = (
          <div style={{width: cw, height: ch, borderRadius: 40, overflow: 'hidden', position: 'relative', background: '#111',
            boxShadow: `0 ${30 + 30 * near}px ${60 + 40 * near}px rgba(0,0,0,${0.25 + 0.25 * near})`, border: '6px solid #0E1116'}}>
            {card.render(active)}
            <div style={{position: 'absolute', inset: 0, background: `rgba(10,14,22,${(1 - near) * 0.45})`}}/>
          </div>
        );
        return (
          <div key={i} style={{position: 'absolute', left: cx - cw / 2, top: cy - ch / 2, width: cw, height: ch, transformStyle: 'preserve-3d',
            transform: `translateX(${Math.sin(a * Math.PI / 180) * R * 0.95}px) translateZ(${(Math.cos(a * Math.PI / 180) - 1) * R * 2.4}px) rotateY(${a * 1.05}deg)`,
            filter: `blur(${(1 - near) * 1.5}px)`}}>
            {face}
            {reflect && <div style={{position: 'absolute', left: 0, top: ch + 14, width: cw, height: ch, transform: 'scaleY(-1)', opacity: 0.22 * (0.4 + 0.6 * near),
              WebkitMaskImage: 'linear-gradient(0deg, rgba(0,0,0,.9) 0%, rgba(0,0,0,0) 35%)', maskImage: 'linear-gradient(0deg, rgba(0,0,0,.9) 0%, rgba(0,0,0,0) 35%)'}}>{face}</div>}
          </div>
        );
      })}
    </div>
  );
};

// ---------- panoramic wall carousel (viewer inside a cylinder of cards) + a big card floating in front ----------
// angle: ring rotation in degrees. cards: [{render}] behind; the front card is rendered by the caller on top.
export const WallCarousel = ({t, cards, angle, cy = 1000, R = 1150, cw = 400, ch = 700, perspective = 900, gridColor = '#FFFFFF', gridOpacity = 0.16, dim = 0.35}) => {
  const n = cards.length, step = 360 / n;
  const items = [];
  cards.forEach((card, i) => {
    let a = i * step + angle;
    a = ((a + 180) % 360 + 360) % 360 - 180;
    if (Math.abs(a) < 88) items.push({card, i, a});
  });
  items.sort((p, q) => Math.abs(p.a) - Math.abs(q.a));  // far (centre) first, near (edges) last
  const place = (a, extra = '') => `translate3d(${Math.sin(a * Math.PI / 180) * R}px, 0px, ${-Math.cos(a * Math.PI / 180) * R + R * 0.62}px) rotateY(${-a}deg) ${extra}`;
  // wall grid: vertical ribs + horizontal bands on the same cylinder
  const ribs = [];
  for (let k = -12; k <= 12; k++) {
    const a = k * 7.5 + (angle % 7.5);
    if (Math.abs(a) > 86) continue;
    ribs.push(<div key={'r' + k} style={{position: 'absolute', left: 540 - 1, top: cy - 900, width: 2, height: 1800, background: gridColor, opacity: gridOpacity, transform: place(a)}}/>);
  }
  const bands = [-3, -2, -1, 0, 1, 2, 3].map((k) => (
    <div key={'b' + k} style={{position: 'absolute', left: 0, right: 0, top: cy + k * 230, height: 2, background: gridColor, opacity: gridOpacity * 0.7,
      transform: `perspective(${perspective}px) rotateX(${k * -9}deg)`, transformOrigin: `540px ${-k * 230}px`}}/>
  ));
  return (
    <div style={{position: 'absolute', inset: 0, perspective, perspectiveOrigin: `540px ${cy}px`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d'}}>
        {bands}{ribs}
        {items.map(({card, i, a}) => (
          <div key={i} style={{position: 'absolute', left: 540 - cw / 2, top: cy - ch / 2, width: cw, height: ch, transform: place(a), borderRadius: 26, overflow: 'hidden',
            boxShadow: '0 20px 50px rgba(0,0,0,.35)', filter: `blur(${1.2 + (1 - Math.abs(a) / 90) * 1.5}px) saturate(.8)`}}>
            {card.render(false)}
            <div style={{position: 'absolute', inset: 0, background: `rgba(10,14,22,${dim})`}}/>
          </div>
        ))}
      </div>
    </div>
  );
};

// big outlined phone-shaped card in front + pill above (the reference's "front card")
export const FrontCard = ({t, at = 0, x = 540, y = 1000, w: W = 500, h: H = 880, outline = '#0B0F18', pill, children, scale = 1}) => {
  const s = pop(t, at, 0.4) * scale;
  return (
    <div style={{position: 'absolute', left: x - W / 2, top: y - H / 2, width: W, height: H, transform: `scale(${s})`}}>
      {pill && <div style={{position: 'absolute', left: '50%', top: -150, transform: 'translateX(-50%)', padding: '18px 56px', borderRadius: 999, background: 'white', border: `7px solid ${outline}`,
        boxShadow: '0 18px 40px rgba(0,0,0,.25)', whiteSpace: 'nowrap'}}>{pill}</div>}
      <div style={{position: 'absolute', inset: 0, borderRadius: 64, background: 'white', border: `10px solid ${outline}`, boxShadow: '0 50px 100px rgba(0,0,0,.45)', overflow: 'hidden'}}>{children}</div>
    </div>
  );
};
