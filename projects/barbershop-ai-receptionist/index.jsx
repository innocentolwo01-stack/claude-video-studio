// Beyond the Clicks · "I turned a barbershop's WhatsApp into an AI receptionist"
// Voice: the approved Black British take (Chatterbox clone of voice-5.7). Every cue time comes from words.json / caps.js.
// Ends on the engagement line (creator: no follow outro on Beyond the Clicks reels).
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Audio, Img, staticFile, Easing} from 'remotion';
import {C, SANS, SERIF, MONO, useT, prog, lerp, pop, enter, clamp, Stage, Captions, CheckDot, Ripple, hexA} from '../../kit/kit.jsx';
import {PhoneFrame, CameraPush, Shine} from '../../kit/premium.jsx';
import {SoundLayer, MUSIC, c, ticks, typing, stageCues} from '../../kit/audio.jsx';
import {CAPS} from './caps.js';
import META from './meta.json';

const END = META.duration + 1.8;
const WA = {green: '#25D366', teal: '#008069', out: '#D9FDD3', wall: '#EFEAE2', tick: '#53BDEB', grey: '#667781'};
const SHOP = 'The Fade Room';

// ---------- small building blocks ----------
const Abs = ({x, y, w, h, style, children}) => <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...style}}>{children}</div>;
const LogoImg = ({src, size}) => <Img src={staticFile(src)} style={{width: size, height: size, objectFit: 'contain', display: 'block'}}/>;
const shadow = '0 24px 60px rgba(10,12,12,.12)';

// real logo on a white tile, popping on the spoken name
const LogoPop = ({t, at, src, x, y, size = 150, name, outAt}) => {
  const s = pop(t, at, 0.32);
  if (s <= 0) return null;
  const o = outAt ? 1 - prog(t, outAt, 0.2) : 1;
  return (
    <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, transform: `scale(${s})`, opacity: o, textAlign: 'center'}}>
      <div style={{width: size, height: size, borderRadius: size * 0.24, background: 'white', border: `2px solid ${C.edge}`, boxShadow: shadow, display: 'grid', placeItems: 'center'}}>
        <LogoImg src={src} size={size * 0.62}/>
      </div>
      {name && <div style={{marginTop: 12, font: `700 26px ${SANS}`, color: C.ink, whiteSpace: 'nowrap', marginLeft: -100, marginRight: -100}}>{name}</div>}
    </div>
  );
};

const Stamp = ({t, at, x, y, text, color = C.green, rot = -6, size = 44}) => {
  const p = prog(t, at, 0.22, Easing.out(Easing.back(2)));
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${lerp(1.8, 1, p)})`, opacity: p,
      border: `5px solid ${color}`, color, borderRadius: 14, padding: '6px 22px', font: `800 ${size}px ${SANS}`, letterSpacing: 2, background: 'rgba(255,255,255,.92)', whiteSpace: 'nowrap'}}>{text}</div>
  );
};

const Check = ({t, at, size = 40, color = C.green}) => <CheckDot s={pop(t, at)} size={size} color={color}/>;

// ---------- WhatsApp phone ----------
const PW = 500; // phone width
const INNER = PW * (1 - 0.064);
const WAHeader = ({title = SHOP, sub, subColor = WA.grey, badge}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 150, background: 'white', borderBottom: '1px solid #E9EDEF'}}>
    <div style={{position: 'absolute', left: 26, top: 16, font: `700 17px ${SANS}`, color: C.ink}}>9:41</div>
    <div style={{position: 'absolute', left: 22, top: 66, display: 'flex', alignItems: 'center', gap: 14}}>
      <svg width="22" height="22" viewBox="0 0 24 24"><path d="M15 4 7 12l8 8" fill="none" stroke={WA.teal} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
      <div style={{width: 58, height: 58, borderRadius: '50%', background: '#1F2C34', color: 'white', display: 'grid', placeItems: 'center', font: `800 22px ${SANS}`, position: 'relative'}}>
        FR
        {badge}
      </div>
      <div>
        <div style={{font: `700 25px ${SANS}`, color: C.ink, display: 'flex', alignItems: 'center', gap: 8}}>
          {title}
          <svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill={WA.green}/><path d="M7.5 12.3l3 3 6-6.4" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <div style={{font: `500 18px ${SANS}`, color: subColor, marginTop: 2}}>{sub ?? 'Business account'}</div>
      </div>
    </div>
  </div>
);

const Wall = ({children, top = 150}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top, bottom: 0, background: WA.wall, overflow: 'hidden'}}>
    <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, opacity: 0.35}}>
      <defs><pattern id="wa-doodle" width="60" height="60" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="2" fill="#D6CFC4"/><path d="M38 40c4-6 10-6 14 0" stroke="#D6CFC4" strokeWidth="2" fill="none"/></pattern></defs>
      <rect width="100%" height="100%" fill="url(#wa-doodle)"/>
    </svg>
    {children}
  </div>
);

// one chat bubble; grows in so earlier bubbles get pushed up like a real chat
const Bubble = ({t, at, side = 'in', children, time = '09:41', read = true, maxW = 360, bot}) => {
  const p = prog(t, at, 0.32);
  if (p <= 0) return null;
  const out = side === 'out';
  return (
    <div style={{maxHeight: p * 400, overflow: 'visible', display: 'flex', justifyContent: out ? 'flex-end' : 'flex-start', opacity: p,
      transform: `translateY(${(1 - p) * 20}px) scale(${lerp(0.92, 1, p)})`, transformOrigin: out ? '100% 100%' : '0% 100%', filter: p < 1 ? `blur(${(1 - p) * 6}px)` : undefined}}>
      <div style={{maxWidth: maxW, background: out ? WA.out : 'white', borderRadius: 18, borderTopLeftRadius: out ? 18 : 4, borderTopRightRadius: out ? 4 : 18,
        padding: '10px 14px 8px', boxShadow: '0 1px 1px rgba(0,0,0,.12)', font: `500 21px/1.32 ${SANS}`, color: '#111B21'}}>
        {bot && <div style={{font: `700 15px ${SANS}`, color: WA.teal, marginBottom: 3, letterSpacing: 0.3}}>AI RECEPTIONIST</div>}
        {children}
        <div style={{display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 4, font: `500 14px ${SANS}`, color: WA.grey, marginTop: 2}}>
          {time}
          {out && <svg width="20" height="12" viewBox="0 0 20 12"><path d="M1 6.5l3 3L10 2M7 9.5l1 1L15 2" fill="none" stroke={read ? WA.tick : WA.grey} strokeWidth="1.8" strokeLinecap="round"/></svg>}
        </div>
      </div>
    </div>
  );
};

const TypingBubble = ({t, at, until}) => {
  if (t < at || t >= until) return null;
  return (
    <div style={{display: 'flex', ...enter(t, at, 0.2)}}>
      <div style={{background: 'white', borderRadius: 18, borderTopLeftRadius: 4, padding: '16px 18px', display: 'flex', gap: 7, boxShadow: '0 1px 1px rgba(0,0,0,.12)'}}>
        {[0, 1, 2].map((k) => <span key={k} style={{width: 11, height: 11, borderRadius: 6, background: '#8696A0', opacity: 0.4 + 0.6 * Math.max(0, Math.sin(t * 9 - k * 0.9))}}/>)}
      </div>
    </div>
  );
};

const Chat = ({children, bottom = 96}) => (
  <div style={{position: 'absolute', left: 16, right: 16, bottom, top: 10, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 10}}>{children}</div>
);

const InputBar = ({text = '', caret}) => (
  <div style={{position: 'absolute', left: 12, right: 12, bottom: 22, height: 62, display: 'flex', gap: 10, alignItems: 'center'}}>
    <div style={{flex: 1, height: 62, borderRadius: 31, background: 'white', display: 'flex', alignItems: 'center', padding: '0 22px', font: `500 21px ${SANS}`, color: text ? '#111B21' : '#8696A0'}}>
      {text || 'Message'}{caret && <span style={{width: 2, height: 26, background: WA.teal, marginLeft: 2}}/>}
    </div>
    <div style={{width: 62, height: 62, borderRadius: 31, background: WA.teal, display: 'grid', placeItems: 'center'}}>
      <svg width="28" height="28" viewBox="0 0 24 24"><path d="M3 20.5 21 12 3 3.5l2.6 7L14 12l-8.4 1.5z" fill="white"/></svg>
    </div>
  </div>
);

const WAPhone = ({x = 540 - PW / 2, y = 560, header, children, tilt = 0}) => (
  <PhoneFrame x={x} y={y} w={PW} tilt={tilt}>
    <Wall>{children}</Wall>
    {header ?? <WAHeader/>}
  </PhoneFrame>
);

const BotBadge = ({s = 1}) => (
  <div style={{position: 'absolute', right: -8, bottom: -6, width: 30, height: 30, borderRadius: '50%', background: C.blue, border: '3px solid white', display: 'grid', placeItems: 'center', transform: `scale(${s})`}}>
    <svg width="18" height="18" viewBox="0 0 40 40" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round"><rect x="8" y="13" width="24" height="18" rx="6"/><path d="M20 13V8"/></svg>
  </div>
);

// ================= scenes =================

// 1 · Hook (0–5.85): the shop's WhatsApp Business chat answers by itself
const S_HOOK = () => {
  const t = useT();
  const ai = t >= 4.37;
  return (
    <CameraPush t={t} from={0} to={6} z1={1.05}>
      <div style={{position: 'absolute', inset: 0, ...enter(t, 0, 0.4, 40)}}>
        <WAPhone x={110} header={<WAHeader sub={ai ? 'AI receptionist · online' : 'Business account'} subColor={ai ? C.blue : WA.grey} badge={ai ? <BotBadge s={pop(t, 4.37)}/> : null}/>}>
          <Chat>
            <Bubble t={t} at={0.5} side="out" time="09:40">Hi bro, can I get a skin fade this Saturday?</Bubble>
            <TypingBubble t={t} at={1.3} until={4.5}/>
            <Bubble t={t} at={4.5} bot time="09:40">Yes! Saturday I've got 10:00 or 11:30. Which one works?</Bubble>
          </Chat>
          <InputBar/>
        </WAPhone>
      </div>
      <LogoPop t={t} at={1.715} src="logos/whatsapp.svg" x={830} y={760} size={170} name="WhatsApp Business"/>
      {t >= 4.37 && (
        <div style={{position: 'absolute', left: 540, top: 1720, transform: `translateX(-50%) scale(${pop(t, 4.37)})`, display: 'flex', alignItems: 'center', gap: 14,
          background: C.blue, color: 'white', borderRadius: 999, padding: '14px 30px', font: `800 34px ${SANS}`, boxShadow: `0 20px 50px ${hexA(C.blue, 0.35)}`}}>
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round"><rect x="8" y="13" width="24" height="18" rx="6"/><path d="M20 13V8"/><circle cx="20" cy="7" r="1.6" fill="white"/><circle cx="15.5" cy="22" r="1.8" fill="white" stroke="none"/><circle cx="24.5" cy="22" r="1.8" fill="white" stroke="none"/></svg>
          AI receptionist
        </div>
      )}
    </CameraPush>
  );
};

// 2 · Problem (5.85–14.6): the barber's phone won't stop
const NOTES = [
  {at: 6.5, name: 'Brian', msg: 'You open Saturday?'},
  {at: 7.3, name: 'Kato', msg: 'How much for a skin fade?'},
  {at: 9.06, name: 'Musa', msg: 'Bro are you there??', tag: 'reply'},
  {at: 9.83, name: 'Daniel', msg: 'Can I book 4pm tomorrow?', tag: 'book'},
  {at: 10.6, name: 'Ivan', msg: 'Need to move my 2pm', tag: 'book'},
  {at: 11.31, name: 'Joel', msg: 'Sent the money, check pls', tag: 'pay'},
  {at: 11.9, name: 'Sam', msg: 'Which number do I pay to?', tag: 'pay'},
];
const Notification = ({n, i, t, count}) => {
  const p = prog(t, n.at, 0.3, Easing.out(Easing.back(1.3)));
  if (p <= 0) return null;
  const after = count - i - 1; // how many newer ones are above it
  const y = 470 + after * 132;
  return (
    <div style={{position: 'absolute', left: 90, width: 900, top: lerp(y - 120, y, p), opacity: p * (1 - after * 0.1), transform: `scale(${1 - after * 0.02})`,
      background: 'rgba(255,255,255,.97)', border: `2px solid ${C.edge}`, borderRadius: 30, padding: '20px 26px', boxSizing: 'border-box', display: 'flex', gap: 20, alignItems: 'center', boxShadow: shadow}}>
      <div style={{width: 66, height: 66, borderRadius: 16, background: WA.green, display: 'grid', placeItems: 'center', flex: 'none'}}>
        <Img src={staticFile('logos/whatsapp.svg')} style={{width: 44, height: 44, filter: 'brightness(0) invert(1)'}}/>
      </div>
      <div style={{flex: 1}}>
        <div style={{display: 'flex', justifyContent: 'space-between', font: `600 20px ${SANS}`, color: C.inkDim}}><span>WHATSAPP BUSINESS</span><span>now</span></div>
        <div style={{font: `800 28px ${SANS}`, color: C.ink, marginTop: 2}}>{n.name}</div>
        <div style={{font: `500 27px ${SANS}`, color: '#333'}}>{n.msg}</div>
      </div>
    </div>
  );
};
const S_PROBLEM = () => {
  const t = useT();
  const shown = NOTES.filter((n) => t >= n.at);
  const count = shown.length;
  const unread = Math.round(lerp(3, 47, prog(t, 6.4, 5.8, Easing.in(Easing.quad))));
  const dim = prog(t, 12.6, 0.3); // make room for "you've got hair to cut!"
  const shake = t > 11.3 && t < 12.6 ? Math.sin(t * 70) * 5 : 0;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - dim * 0.88, filter: dim > 0 ? `blur(${dim * 8}px)` : undefined, transform: `translateX(${shake}px)`}}>
        {NOTES.map((n, i) => {
          const idx = shown.indexOf(n);
          return idx < 0 ? null : <Notification key={i} n={n} i={idx} t={t} count={count}/>;
        })}
        {t >= 6.4 && (
          <div style={{position: 'absolute', left: 540, top: 1500, transform: `translateX(-50%) scale(${pop(t, 6.4)})`, display: 'flex', alignItems: 'center', gap: 18}}>
            <div style={{minWidth: 150, height: 120, borderRadius: 60, background: C.red, color: 'white', display: 'grid', placeItems: 'center', font: `800 76px ${SANS}`, padding: '0 30px', boxSizing: 'border-box',
              boxShadow: `0 20px 50px ${hexA(C.red, 0.35)}`, transform: `scale(${1 + 0.06 * Math.max(0, Math.sin(t * 12))})`}}>{unread}</div>
            <div style={{font: `700 40px ${SANS}`, color: C.ink}}>unread</div>
          </div>
        )}
        {[['reply', 9.06, 230], ['book', 9.83, 540], ['pay', 11.31, 850]].map(([k, at, x]) => t >= at && (
          <div key={k} style={{position: 'absolute', left: x, top: 1690, transform: `translateX(-50%) scale(${pop(t, at)})`, padding: '10px 26px', borderRadius: 999,
            border: `2.5px solid ${C.ink}`, background: 'white', font: `800 30px ${SANS}`, color: C.ink}}>{k === 'pay' ? 'payments' : k === 'book' ? 'bookings' : 'replies'}</div>
        ))}
      </div>
      {/* the clipper sits idle: hair to cut */}
      {t >= 12.46 && (
        <div style={{position: 'absolute', left: 540, top: 1260, transform: `translateX(-50%) rotate(${-12 + 4 * Math.sin(t * 6)}deg) scale(${pop(t, 12.6)})`}}>
          <Clipper/>
        </div>
      )}
    </AbsoluteFill>
  );
};

// drawn barber clipper (illustration, not a brand)
const Clipper = () => (
  <svg width="220" height="420" viewBox="0 0 220 420">
    <defs>
      <linearGradient id="clipBody" x1="0" x2="1"><stop offset="0" stopColor="#2B2F36"/><stop offset=".5" stopColor="#4A505B"/><stop offset="1" stopColor="#1A1D22"/></linearGradient>
      <linearGradient id="clipBlade" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#E9ECF0"/><stop offset="1" stopColor="#A9B0BA"/></linearGradient>
    </defs>
    <rect x="40" y="18" width="140" height="58" rx="8" fill="url(#clipBlade)" stroke="#7D8590" strokeWidth="2"/>
    {Array.from({length: 13}).map((_, k) => <rect key={k} x={46 + k * 10.3} y="4" width="5" height="22" rx="2" fill="#C4CAD2"/>)}
    <path d="M36 70h148l-14 300c-1 22-18 38-40 38H90c-22 0-39-16-40-38z" fill="url(#clipBody)"/>
    <rect x="95" y="150" width="30" height="62" rx="15" fill="#11141A" stroke="#5A616C" strokeWidth="2"/>
    <circle cx="110" cy="166" r="9" fill={C.blue}/>
    <path d="M70 280h80M72 300h76M74 320h72" stroke="#5A616C" strokeWidth="4" strokeLinecap="round"/>
  </svg>
);

// 3 · Build (14.6–27.15): WhatsApp → OpenAI → n8n hub, Calendar, payments, business info
const HUB = [540, 1080];
const NODES = [
  {k: 'wa', at: 16.8, x: 540, y: 640, src: 'logos/whatsapp.svg', label: 'WhatsApp Business'},
  {k: 'ai', at: 18.44, x: 850, y: 1080, src: 'logos/openai.svg', label: 'OpenAI'},
  {k: 'cal', at: 21.125, x: 230, y: 1080, src: 'logos/google-calendar.svg', label: 'Google Calendar'},
  {k: 'pay', at: 22.9, x: 300, y: 1520, label: 'Payment gateway', icon: 'pay'},
  {k: 'biz', at: 24.5, x: 780, y: 1520, label: 'Business info', icon: 'biz'},
];
const PayIcon = ({size = 84}) => (
  <svg width={size} height={size} viewBox="0 0 48 48"><rect x="4" y="11" width="40" height="27" rx="5" fill={C.ink}/><rect x="4" y="17" width="40" height="5" fill="#555"/><rect x="9" y="28" width="13" height="4" rx="2" fill="#F6C54A"/></svg>
);
const BizIcon = ({size = 84}) => (
  <svg width={size} height={size} viewBox="0 0 48 48"><path d="M8 18h32l-3-9H11z" fill={C.blue}/><rect x="10" y="18" width="28" height="21" rx="2" fill="white" stroke={C.ink} strokeWidth="2.5"/><rect x="20" y="27" width="8" height="12" fill={C.ink}/>
    <path d="M8 18c0 3 2 5 4.5 5S17 21 17 18c0 3 2 5 4.5 5S26 21 26 18c0 3 2 5 4.5 5S35 21 35 18" fill="none" stroke={C.ink} strokeWidth="2"/></svg>
);
const NodeCard = ({t, n}) => {
  const s = pop(t, n.at, 0.32);
  if (s <= 0) return null;
  return (
    <div style={{position: 'absolute', left: n.x - 140, top: n.y - 105, width: 280, height: 210, transform: `scale(${s})`, background: 'white', border: `2px solid ${C.edge}`, borderRadius: 26,
      boxShadow: shadow, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14}}>
      {n.src ? <LogoImg src={n.src} size={88}/> : n.icon === 'pay' ? <PayIcon/> : <BizIcon/>}
      <div style={{font: `800 25px ${SANS}`, color: C.ink, textAlign: 'center'}}>{n.label}</div>
      <div style={{position: 'absolute', right: 14, top: 14}}><Check t={t} at={n.at + 0.45} size={34}/></div>
    </div>
  );
};
const S_BUILD = () => {
  const t = useT();
  const hubS = pop(t, 19.4, 0.34);
  return (
    <CameraPush t={t} from={14.6} to={27.2} z1={1.04}>
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>
        {NODES.map((n) => {
          const p = prog(t, n.k === 'wa' || n.k === 'ai' ? 19.5 : n.at + 0.1, 0.45);
          if (p <= 0) return null;
          const x2 = lerp(HUB[0], n.x, p), y2 = lerp(HUB[1], n.y, p);
          return (
            <g key={n.k}>
              <line x1={HUB[0]} y1={HUB[1]} x2={x2} y2={y2} stroke={hexA(C.blue, 0.25)} strokeWidth="14" strokeLinecap="round"/>
              <line x1={HUB[0]} y1={HUB[1]} x2={x2} y2={y2} stroke={C.blue} strokeWidth="5" strokeDasharray="14 14" strokeDashoffset={-t * 60} strokeLinecap="round"/>
            </g>
          );
        })}
      </svg>
      {t >= 15.0 && t < 16.8 && (
        <div style={{position: 'absolute', left: 540, top: 1000, transform: 'translateX(-50%)', font: `400 104px ${SERIF}`, fontStyle: 'italic', color: C.ink, whiteSpace: 'nowrap', ...enter(t, 15.02, 0.3)}}>here's what I did</div>
      )}
      {hubS > 0 && (
        <div style={{position: 'absolute', left: HUB[0] - 120, top: HUB[1] - 120, width: 240, height: 240, borderRadius: '50%', background: 'white', border: `3px solid ${C.blue}`, transform: `scale(${hubS})`,
          boxShadow: `0 0 0 ${12 + 6 * Math.sin(t * 5)}px ${hexA(C.blue, 0.12)}, ${shadow}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}>
          <LogoImg src="logos/n8n.svg" size={110}/>
          <div style={{font: `800 30px ${SANS}`, color: C.ink}}>n8n</div>
        </div>
      )}
      {NODES.map((n) => <NodeCard key={n.k} t={t} n={n}/>)}
    </CameraPush>
  );
};

// 4 · Knowledge (27.15–35.85): everything about the business, then the AI takes over
const FACTS = [
  {at: 27.35, k: 'Prices', v: 'Skin fade · UGX 25,000'},
  {at: 27.91, k: 'Services', v: 'Cuts, beard trims, line-ups'},
  {at: 28.62, k: 'Opening hours', v: 'Mon–Sat · 9:00–20:00'},
  {at: 29.69, k: 'Appointment durations', v: 'Fade 45 min · Trim 20 min'},
];
const S_KNOW = () => {
  const t = useT();
  const shrink = prog(t, 32.3, 0.5);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 90, top: 520, width: 900, transform: `translateY(${lerp(0, -40, shrink)}px) scale(${lerp(1, 0.86, shrink)})`, transformOrigin: '50% 0%', ...enter(t, 27.2, 0.3, 30)}}>
        <div style={{background: 'white', border: `2px solid ${C.edge}`, borderRadius: 26, boxShadow: shadow, padding: '30px 36px 20px'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 10}}>
            <BizIcon size={56}/>
            <div style={{font: `800 34px ${SANS}`, color: C.ink}}>What the AI knows</div>
            <div style={{marginLeft: 'auto', font: `600 22px ${MONO}`, color: C.inkDim}}>{SHOP}</div>
          </div>
          {FACTS.map((f) => (
            <div key={f.k} style={{display: 'flex', alignItems: 'center', gap: 20, padding: '20px 0', borderTop: `2px solid ${C.line}`, ...enter(t, f.at, 0.28)}}>
              <Check t={t} at={f.at + 0.15} size={40}/>
              <div style={{flex: 1}}>
                <div style={{font: `800 30px ${SANS}`, color: C.ink}}>{f.k}</div>
                <div style={{font: `500 26px ${SANS}`, color: '#555', marginTop: 2}}>{f.v}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Stamp t={t} at={31.33} x={760} y={560} text="EVERYTHING" color={C.blue} rot={6}/>
      {t >= 32.9 && (
        <div style={{position: 'absolute', left: 540, top: 1500, transform: `translateX(-50%) scale(${pop(t, 32.9)})`, display: 'flex', alignItems: 'center', gap: 22,
          background: C.ink, color: 'white', borderRadius: 34, padding: '26px 40px', boxShadow: shadow}}>
          <div style={{width: 76, height: 76, borderRadius: '50%', background: C.blue, display: 'grid', placeItems: 'center'}}>
            <svg width="48" height="48" viewBox="0 0 40 40" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round"><rect x="8" y="13" width="24" height="18" rx="6"/><path d="M20 13V8"/><circle cx="15.5" cy="22" r="1.8" fill="white" stroke="none"/><circle cx="24.5" cy="22" r="1.8" fill="white" stroke="none"/></svg>
          </div>
          <div>
            <div style={{font: `800 36px ${SANS}`}}>AI receptionist</div>
            <div style={{font: `600 26px ${SANS}`, color: WA.green, display: 'flex', alignItems: 'center', gap: 10}}>
              <span style={{width: 14, height: 14, borderRadius: 7, background: WA.green, opacity: 0.5 + 0.5 * Math.sin(t * 6)}}/>on duty, 24/7
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// 5 · Enquiries / appointments / cancellations (35.85–42.85)
const JOBS = [
  {at: 36.1, done: 37.775, ask: '"How much is a beard trim?"', label: 'Enquiry', res: 'Replied'},
  {at: 38.84, done: 40.125, ask: '"Can I come Friday at 6?"', label: 'Appointment', res: 'Scheduled'},
  {at: 40.84, done: 42.24, ask: '"Sorry, need to cancel tomorrow"', label: 'Cancellation', res: 'Handled'},
];
const S_JOBS = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      {JOBS.map((j, i) => {
        const y = 560 + i * 380;
        const d = prog(t, j.done, 0.3);
        return t >= j.at && (
          <div key={i} style={{position: 'absolute', left: 90, top: y, width: 900, height: 320, boxSizing: 'border-box', background: 'white', border: `2px solid ${d > 0 ? WA.green : C.edge}`, borderRadius: 26,
            boxShadow: shadow, padding: 34, ...enter(t, j.at, 0.3, 30)}}>
            <div style={{font: `700 24px ${SANS}`, color: C.inkDim, letterSpacing: 2}}>{j.label.toUpperCase()}</div>
            <div style={{font: `400 46px ${SERIF}`, fontStyle: 'italic', color: C.ink, marginTop: 14}}>{j.ask}</div>
            <div style={{position: 'absolute', left: 34, bottom: 30, display: 'flex', alignItems: 'center', gap: 14}}>
              {d > 0 ? <Check t={t} at={j.done} size={48}/> : <div style={{display: 'flex', gap: 7}}>{[0, 1, 2].map((k) => <span key={k} style={{width: 12, height: 12, borderRadius: 6, background: C.blue, opacity: 0.3 + 0.7 * Math.max(0, Math.sin(t * 9 - k))}}/>)}</div>}
              <span style={{font: `800 34px ${SANS}`, color: d > 0 ? '#128C4B' : C.blue}}>{d > 0 ? j.res : 'AI is on it…'}</span>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// 6 · Calendar (42.85–51.05): checks availability, reserves, no double booking
const SLOTS = ['09:00', '10:00', '11:00', '11:30', '12:30', '14:00'];
const BUSY = {'09:00': 'Beard trim', '11:00': 'Skin fade', '14:00': 'Line-up'};
const S_CAL = () => {
  const t = useT();
  const scan = prog(t, 45.26, 1.0, Easing.inOut(Easing.cubic));
  const booked = t >= 46.57;
  const clash = prog(t, 48.93, 0.35);
  const bounce = t >= 49.79 ? Math.sin(clamp((t - 49.79) / 0.35) * Math.PI) * -60 : 0;
  const reroute = t >= 50.45;
  const rowY = (i) => 200 + i * 128;
  return (
    <CameraPush t={t} from={42.85} to={51.1} z1={1.04}>
      <div style={{position: 'absolute', left: 90, top: 500, width: 900, height: 1000, background: 'white', border: `2px solid ${C.edge}`, borderRadius: 26, boxShadow: shadow, overflow: 'hidden', ...enter(t, 42.9, 0.3, 30)}}>
        <div style={{position: 'absolute', left: 34, top: 34, display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{transform: `scale(${t >= 44.62 ? pop(t, 44.62) : 1})`}}><LogoImg src="logos/google-calendar.svg" size={74}/></div>
          <div>
            <div style={{font: `800 36px ${SANS}`, color: C.ink}}>Saturday</div>
            <div style={{font: `600 24px ${SANS}`, color: C.inkDim}}>Google Calendar · {SHOP}</div>
          </div>
        </div>
        {SLOTS.map((s, i) => {
          const busy = BUSY[s];
          const mine = s === '10:00' && booked;
          const alt = s === '11:30' && reroute;
          const lit = !busy && scan * SLOTS.length > i + 0.5 && !mine;
          return (
            <div key={s} style={{position: 'absolute', left: 34, right: 34, top: rowY(i), height: 108, display: 'flex', alignItems: 'center', gap: 24}}>
              <div style={{width: 110, font: `700 28px ${MONO}`, color: C.inkDim}}>{s}</div>
              <div style={{flex: 1, height: 92, borderRadius: 18, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '0 26px', gap: 14,
                background: mine ? C.blue : busy ? '#EEF0F3' : alt ? hexA(C.green, 0.16) : lit ? hexA(C.green, 0.1) : 'white',
                border: `2px ${busy || mine ? 'solid' : 'dashed'} ${mine ? C.blue : busy ? '#DDE1E6' : lit || alt ? C.green : C.edge}`,
                transform: mine ? `scale(${pop(t, 46.57)})` : undefined}}>
                <span style={{font: `700 28px ${SANS}`, color: mine ? 'white' : busy ? '#7A8089' : lit || alt ? '#128C4B' : C.inkDim}}>
                  {mine ? 'Booked · Skin fade (via WhatsApp)' : busy ? busy : alt ? 'Offered instead' : lit ? 'Free' : ''}
                </span>
                {mine && <div style={{marginLeft: 'auto'}}><CheckDot s={pop(t, 46.8)} size={40} color="white"/></div>}
              </div>
            </div>
          );
        })}
        {scan > 0 && scan < 1 && <div style={{position: 'absolute', left: 0, right: 0, top: lerp(190, 960, scan), height: 6, background: C.green, boxShadow: `0 0 24px ${C.green}`}}/>}
      </div>
      {clash > 0 && (
        <div style={{position: 'absolute', left: 600, top: 500 + rowY(1) + 30 + bounce, opacity: clash * (1 - prog(t, 50.6, 0.3)), transform: `rotate(${4 * Math.sin(t * 30) * (t > 49.79 && t < 50.2 ? 1 : 0)}deg)`,
          background: 'white', border: `3px solid ${C.red}`, borderRadius: 20, padding: '14px 22px', boxShadow: shadow}}>
          <div style={{font: `800 26px ${SANS}`, color: C.red}}>Second request · 10:00</div>
          <div style={{font: `600 22px ${SANS}`, color: '#555'}}>Already taken</div>
        </div>
      )}
      <Stamp t={t} at={50.45} x={540} y={1610} text="NO DOUBLE BOOKINGS" color={C.green} rot={-4} size={42}/>
    </CameraPush>
  );
};

// 7 · Chapter (51.05–54.35, dark): the best part
const S_BEST = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center', ...enter(t, 51.92, 0.3)}}>
        <div style={{font: `400 130px ${SERIF}`, fontStyle: 'italic', color: 'white'}}>the best part</div>
      </div>
      {t >= 53.765 && (
        <div style={{position: 'absolute', left: 540, top: 1150, transform: `translateX(-50%) scale(${pop(t, 53.765)})`, display: 'flex', gap: 22}}>
          {['UGX', 'CARD', 'BANK'].map((k, i) => (
            <div key={k} style={{width: 200, height: 130, borderRadius: 22, background: i === 0 ? '#F6C54A' : i === 1 ? C.blue : '#2A2F39', color: i === 0 ? C.ink : 'white', display: 'grid', placeItems: 'center',
              font: `800 38px ${SANS}`, transform: `translateY(${Math.sin(t * 3 + i) * 8}px) rotate(${(i - 1) * 5}deg)`, boxShadow: '0 30px 60px rgba(0,0,0,.4)', position: 'relative', overflow: 'hidden'}}>
              {k}<Shine t={t} at={53.8 + i * 0.2} radius={22}/>
            </div>
          ))}
        </div>
      )}
    </AbsoluteFill>
  );
};

// 8 · Payments in the chat (54.35–64.3)
const PayOpt = ({t, at, label, sub, color, sel, selAt}) => {
  const s = pop(t, at, 0.3);
  if (s <= 0) return null;
  const on = sel && t >= selAt;
  return (
    <div style={{transform: `scale(${s})`, display: 'flex', alignItems: 'center', gap: 14, background: on ? hexA(WA.green, 0.16) : 'white', border: `2.5px solid ${on ? WA.teal : '#E1E5E8'}`,
      borderRadius: 16, padding: '12px 16px'}}>
      <div style={{width: 46, height: 46, borderRadius: 12, background: color, display: 'grid', placeItems: 'center', font: `800 16px ${SANS}`, color: color === '#F6C54A' ? C.ink : 'white'}}>{sub}</div>
      <div style={{font: `700 22px ${SANS}`, color: '#111B21', flex: 1}}>{label}</div>
      {on && <CheckDot s={pop(t, selAt)} size={28} color={WA.teal}/>}
    </div>
  );
};
const S_PAY = () => {
  const t = useT();
  const verified = t >= 60.74;
  return (
    <CameraPush t={t} from={54.35} to={64.3} z1={1.05}>
      <div style={{position: 'absolute', inset: 0, ...enter(t, 54.35, 0.35, 40)}}>
        <WAPhone>
          <Chat>
            <Bubble t={t} at={54.35} side="out" time="09:41">10:00 please</Bubble>
            <Bubble t={t} at={54.45} bot time="09:41" maxW={400}>
              Booked in for 10:00! Pay the UGX 10,000 deposit to confirm. How would you like to pay?
              <div style={{display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10}}>
                <PayOpt t={t} at={54.51} label="Mobile Money" sub="MoMo" color="#F6C54A" sel selAt={58.6}/>
                <PayOpt t={t} at={55.11} label="Card payment" sub="CARD" color={C.blue}/>
                <PayOpt t={t} at={56.4} label="Bank transfer" sub="BANK" color="#2A2F39"/>
              </div>
            </Bubble>
            <Bubble t={t} at={60.74} bot time="09:42">Payment verified. UGX 10,000 received.</Bubble>
            <Bubble t={t} at={62.3} bot time="09:42">You're confirmed: Saturday 10:00, skin fade. See you then!</Bubble>
          </Chat>
          <InputBar/>
        </WAPhone>
      </div>
      <Ripple t={t} at={58.6} x={500} y={1248} color={WA.teal}/>
      {verified && (
        <div style={{position: 'absolute', left: 820, top: 700, transform: `translateX(-50%) scale(${pop(t, 60.74)}) rotate(5deg)`, background: 'white', border: `2px solid ${C.edge}`, borderRadius: 24, boxShadow: shadow, padding: '18px 24px', textAlign: 'center'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, font: `800 24px ${SANS}`, color: '#128C4B'}}><CheckDot s={1} size={30}/>VERIFIED</div>
          <div style={{font: `800 40px ${SANS}`, color: C.ink, marginTop: 4}}>UGX 10,000</div>
        </div>
      )}
      <Stamp t={t} at={63.2} x={540} y={1720} text="CONFIRMED · SAT 10:00" color={C.green} rot={-3} size={46}/>
    </CameraPush>
  );
};

// 9 · All in one conversation (64.3–67.9)
const S_CONVO = () => {
  const t = useT();
  const scroll = prog(t, 64.5, 2.6, Easing.inOut(Easing.cubic));
  const lines = [
    ['out', 'Hi bro, can I get a skin fade this Saturday?'], ['in', 'Yes! 10:00 or 11:30. Which one works?'], ['out', '10:00 please'],
    ['in', 'Deposit UGX 10,000 to confirm. Mobile Money, card or bank?'], ['out', 'Mobile Money'], ['in', 'Payment verified.'], ['in', "You're confirmed: Saturday 10:00."],
    ['out', 'Can I add a beard trim?'], ['in', 'Done. 20 more minutes, still 10:00.'], ['out', 'Legend, thanks'],
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, ...enter(t, 64.3, 0.3, 40)}}>
        <WAPhone>
          <div style={{position: 'absolute', left: 16, right: 16, top: lerp(20, -560, scroll), display: 'flex', flexDirection: 'column', gap: 10}}>
            {lines.map(([s, txt], i) => <Bubble key={i} t={t} at={64.3 + i * 0.12} side={s === 'out' ? 'out' : 'in'} bot={s === 'in'} time={`09:4${Math.min(9, i)}`}>{txt}</Bubble>)}
          </div>
        </WAPhone>
      </div>
      <LogoPop t={t} at={67.31} src="logos/whatsapp.svg" x={880} y={640} size={150}/>
      <div style={{position: 'absolute', left: 60, top: 1500, transform: `rotate(-8deg) scale(${pop(t, 66.33)})`, background: C.ink, color: 'white', borderRadius: 22, padding: '16px 26px', font: `800 34px ${SANS}`}}>one chat.</div>
    </AbsoluteFill>
  );
};

// 10 · Uganda (67.9–77.5)
const BIZ = [
  {at: 72.2, name: 'Salon', line: 'Braids Sat 2pm · Booked', color: '#E85D9A'},
  {at: 72.62, name: 'Dental practice', line: 'Check-up Mon 9:00 · Booked', color: '#2BB3C0'},
  {at: 74.21, name: 'Car wash', line: 'Full wash · UGX 15,000 paid', color: C.blue},
  {at: 75.3, name: 'Beauty studio', line: 'Nails Fri 4pm · Confirmed', color: '#9B6BE8'},
];
const Flag = ({w = 300}) => (
  <svg width={w} height={w * 2 / 3} viewBox="0 0 9 6" style={{borderRadius: 10, boxShadow: shadow}}>
    {['#000', '#FCDC04', '#D90000', '#000', '#FCDC04', '#D90000'].map((col, i) => <rect key={i} x="0" y={i} width="9" height="1" fill={col}/>)}
    <circle cx="4.5" cy="3" r="1.2" fill="white"/>
  </svg>
);
const S_UG = () => {
  const t = useT();
  const toGrid = prog(t, 71.9, 0.4);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 540, top: lerp(860, 520, toGrid), transform: `translateX(-50%) scale(${lerp(1, 0.55, toGrid) * pop(t, 71.4)})`, transformOrigin: '50% 0%', textAlign: 'center'}}>
        <svg width="120" height="150" viewBox="0 0 24 30"><path d="M12 29s10-10.6 10-17.5A10 10 0 0 0 2 11.5C2 18.4 12 29 12 29z" fill={C.red}/><circle cx="12" cy="11.5" r="4" fill="white"/></svg>
        <div style={{font: `400 110px ${SERIF}`, fontStyle: 'italic', color: C.ink, marginTop: 10}}>Uganda</div>
      </div>
      {t < 71.4 && (
        <div style={{position: 'absolute', left: 540, top: 900, transform: 'translateX(-50%)', ...enter(t, 68.1, 0.3)}}>
          <div style={{width: 260, height: 260, borderRadius: '50%', border: `3px dashed ${C.blue}`, display: 'grid', placeItems: 'center', transform: `rotate(${t * 20}deg)`}}>
            <div style={{width: 120, height: 120, borderRadius: '50%', background: hexA(C.blue, 0.14), transform: `rotate(${-t * 20}deg)`, display: 'grid', placeItems: 'center', font: `800 40px ${SANS}`, color: C.blue}}>you</div>
          </div>
        </div>
      )}
      {BIZ.map((b, i) => {
        const s = pop(t, b.at, 0.32);
        if (s <= 0) return null;
        const x = 90 + (i % 2) * 465, y = 830 + Math.floor(i / 2) * 400;
        return (
          <div key={b.name} style={{position: 'absolute', left: x, top: y, width: 435, height: 360, boxSizing: 'border-box', transform: `scale(${s})`, background: 'white', border: `2px solid ${C.edge}`, borderRadius: 26, boxShadow: shadow, padding: 26, overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 10, background: b.color}}/>
            <div style={{font: `800 34px ${SANS}`, color: C.ink, marginTop: 10}}>{b.name}</div>
            <div style={{marginTop: 22, background: WA.wall, borderRadius: 18, padding: 16, height: 170, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end'}}>
              <div style={{alignSelf: 'flex-start', background: 'white', borderRadius: 14, borderTopLeftRadius: 4, padding: '10px 14px', font: `600 21px/1.3 ${SANS}`, color: '#111B21', display: 'flex', alignItems: 'center', gap: 10}}>
                <CheckDot s={pop(t, b.at + 0.35)} size={26} color={WA.teal}/>{b.line}
              </div>
            </div>
          </div>
        );
      })}
      <Stamp t={t} at={77.1} x={540} y={1690} text="ANY BUSINESS THAT TAKES BOOKINGS" color={C.blue} rot={-3} size={34}/>
    </AbsoluteFill>
  );
};

// 11 · CTA (77.5–end): free setup file, comment SETUP, or I build it
const KW = 'SETUP';
const S_CTA = () => {
  const t = useT();
  const typed = KW.slice(0, Math.floor(clamp((t - 81.3) / 0.35) * KW.length + 1e-6));
  const sent = t >= 81.8;
  return (
    <AbsoluteFill>
      {/* the setup file */}
      <div style={{position: 'absolute', left: 540, top: 520, transform: `translateX(-50%) scale(${pop(t, 79.11, 0.34)})`, width: 760, background: 'white', border: `2px solid ${C.edge}`, borderRadius: 26, boxShadow: shadow, padding: 30, boxSizing: 'border-box', display: 'flex', gap: 24, alignItems: 'center'}}>
        <div style={{width: 120, height: 150, borderRadius: 14, background: hexA('#EA4B71', 0.1), border: '2px solid #EA4B71', display: 'grid', placeItems: 'center', position: 'relative'}}>
          <LogoImg src="logos/n8n.svg" size={70}/>
          <div style={{position: 'absolute', bottom: 8, font: `700 16px ${MONO}`, color: '#EA4B71'}}>.json</div>
        </div>
        <div style={{flex: 1}}>
          <div style={{font: `800 32px ${SANS}`, color: C.ink}}>WhatsApp AI receptionist</div>
          <div style={{font: `600 24px ${SANS}`, color: C.inkDim, marginTop: 4}}>The full setup file · n8n workflow</div>
          <div style={{display: 'flex', gap: 10, marginTop: 14}}>
            {['WhatsApp', 'OpenAI', 'Calendar', 'Payments'].map((k) => <span key={k} style={{padding: '5px 14px', borderRadius: 999, border: `1.5px solid ${C.line}`, background: C.soft, font: `600 18px ${SANS}`, color: '#555'}}>{k}</span>)}
          </div>
        </div>
      </div>
      <Stamp t={t} at={82.9} x={880} y={540} text="FREE" color={C.green} rot={10} size={54}/>
      {/* comment bar */}
      <div style={{position: 'absolute', left: 90, top: 880, width: 900, ...enter(t, 80.9, 0.3, 30)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, background: 'white', border: `2px solid ${sent ? C.blue : C.edge}`, borderRadius: 999, padding: '18px 18px 18px 30px', boxShadow: shadow}}>
          <div style={{font: `600 34px ${SANS}`, color: typed ? C.ink : C.inkDim, flex: 1}}>{typed ? <b>{typed}</b> : 'Add a comment…'}{!sent && t >= 81.2 && Math.floor(t * 3) % 2 === 0 && <span style={{color: C.blue}}>|</span>}</div>
          <div style={{width: 74, height: 74, borderRadius: '50%', background: sent ? C.blue : C.soft, border: `2px solid ${sent ? C.blue : C.line}`, display: 'grid', placeItems: 'center', transform: `scale(${sent ? pop(t, 81.8) : 1})`}}>
            <svg width="34" height="34" viewBox="0 0 24 24"><path d="M3 20.5 21 12 3 3.5l2.6 7L14 12l-8.4 1.5z" fill={sent ? 'white' : C.inkDim}/></svg>
          </div>
        </div>
      </div>
      {t >= 82.12 && (
        <div style={{position: 'absolute', left: 90, top: 1050, width: 900, ...enter(t, 82.12, 0.3)}}>
          <div style={{display: 'flex', gap: 16, alignItems: 'flex-start'}}>
            <div style={{width: 64, height: 64, borderRadius: '50%', background: C.blue, color: 'white', display: 'grid', placeItems: 'center', font: `800 28px ${SANS}`, flex: 'none'}}>L</div>
            <div style={{background: 'white', border: `2px solid ${C.edge}`, borderRadius: 22, borderTopLeftRadius: 6, padding: '16px 22px', boxShadow: shadow}}>
              <div style={{font: `700 22px ${SANS}`, color: C.inkDim}}>lets.pitchit · DM</div>
              <div style={{font: `600 28px ${SANS}`, color: C.ink, marginTop: 4}}>Here's your setup file. Free, as promised.</div>
            </div>
          </div>
        </div>
      )}
      {/* free vs paid, said plainly */}
      {t >= 83.0 && (
        <div style={{position: 'absolute', left: 90, top: 1250, width: 900, textAlign: 'center', font: `600 25px/1.4 ${SANS}`, color: '#555', ...enter(t, 83.0, 0.3)}}>
          The file is free. You'll need your own WhatsApp Business API, OpenAI and payment accounts, and their fees.
        </div>
      )}
      {t >= 84.4 && (
        <div style={{position: 'absolute', left: 540, top: 1420, transform: `translateX(-50%) scale(${pop(t, 84.4)})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
          <div style={{font: `400 64px ${SERIF}`, fontStyle: 'italic', color: C.ink}}>or I build it for you</div>
          <div style={{position: 'relative', background: t >= 86.2 ? C.ink : C.blue, color: 'white', borderRadius: 999, padding: '24px 56px', font: `800 40px ${SANS}`, boxShadow: `0 20px 50px ${hexA(C.blue, 0.35)}`,
            transform: `scale(${t >= 86.2 ? lerp(0.94, 1, prog(t, 86.2, 0.2)) : 1})`}}>Get in touch</div>
        </div>
      )}
      <Ripple t={t} at={86.2} x={540} y={1560}/>
    </AbsoluteFill>
  );
};

const SCENES = [
  {from: 0, theme: 'white', Comp: S_HOOK},
  {from: 5.85, theme: 'white', enter: 'swap', Comp: S_PROBLEM},
  {from: 14.6, theme: 'white', enter: 'swap', Comp: S_BUILD},
  {from: 27.15, theme: 'white', enter: 'swap', Comp: S_KNOW},
  {from: 35.85, theme: 'white', enter: 'swap', Comp: S_JOBS},
  {from: 42.85, theme: 'white', enter: 'swap', Comp: S_CAL},
  {from: 51.05, theme: 'dark', enter: 'sphere', Comp: S_BEST},
  {from: 54.3, theme: 'white', enter: 'bloom', Comp: S_PAY},
  {from: 64.3, theme: 'white', enter: 'swap', Comp: S_CONVO},
  {from: 67.9, theme: 'white', enter: 'swap', Comp: S_UG},
  {from: 77.5, theme: 'white', enter: 'swap', Comp: S_CTA},
];

const CUES = [
  ...stageCues(SCENES),
  // hook
  c('send', 0.5, 0.6), c('pop_3', 1.715), c('notify', 4.5, 0.7), c('pop_4', 4.37, 0.8),
  // problem
  ...NOTES.map((n) => c('notify', n.at, 0.55)), c('alert', 11.31, 0.5), c('pop_1', 9.06, 0.6), c('pop_2', 9.83, 0.6), c('pop_3', 11.31, 0.6), c('pop_4', 12.6, 0.7),
  // build
  ...NODES.map((n, i) => c(`pop_${(i % 4) + 1}`, n.at)), c('success', 19.4, 0.6), c('pop_4', 19.4, 0.7),
  // knowledge
  ...FACTS.map((f, i) => c('tick_a', f.at + 0.15, 0.7)), c('marker', 31.33, 0.8), c('pop_3', 32.9, 0.8),
  // jobs
  ...JOBS.flatMap((j) => [c('pop_2', j.at, 0.6), c('success', j.done, 0.6)]),
  // calendar
  c('pop_3', 44.62), ...ticks(45.3, 46.2, 6, 'linear', 'tick_b', 0.5), c('click', 46.57), c('success', 46.65, 0.6), c('alert', 48.93, 0.5), c('strike', 49.79, 0.6), c('marker', 50.45, 0.8),
  // best part
  c('pop_4', 53.765, 0.8),
  // payments
  c('pop_1', 54.51, 0.7), c('pop_2', 55.11, 0.7), c('pop_3', 56.4, 0.7), c('click', 58.6), c('success', 60.74, 0.8), c('notify', 62.3, 0.6), c('marker', 63.2, 0.9),
  // conversation + Uganda
  c('whoosh_soft', 64.5, 0.6), c('pop_3', 66.33, 0.7), c('pop_4', 67.31), c('pop_3', 71.4), ...BIZ.map((b, i) => c(`pop_${(i % 4) + 1}`, b.at, 0.8)), c('marker', 77.1, 0.7),
  // CTA
  c('pop_3', 79.11), ...typing(81.3, KW, KW.length / 0.35, 0.6), c('send', 81.8), c('notify', 82.12, 0.6), c('marker', 82.9, 0.8), c('pop_4', 84.4, 0.8), c('click', 86.2),
];

// captions turn white on the dark chapter beat
const CapLayer = () => {
  const t = useT();
  const dark = t >= 51.25 && t < 54.4;
  return <Captions phrases={CAPS} theme={dark ? 'dark' : 'white'}/>;
};

const Video = () => (
  <>
    <Stage scenes={SCENES}/>
    <CapLayer/>
    <Audio src={staticFile(META.voice)}/>
    <SoundLayer cues={CUES} music={MUSIC} voiceLufs={META.voiceLufs}/>
  </>
);

registerRoot(() => <Composition id="Reel" component={Video} durationInFrames={Math.round(END * 30)} fps={30} width={1080} height={1920}/>);
