// monzo-paid-ads-01 — "What I'd do if I ran Monzo's paid ads". MR Motion style, Monzo palette (brand profile `monzo`).
// Every cue time comes from the spoken words (words.json) via `q()`.
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Audio, Img, staticFile, Easing} from 'remotion';
import {C, SANS, SERIF, useT, prog, lerp, pop, enter, clamp, Stage, Captions, Card, Chip, Ripple, hexA} from '../../kit/kit.jsx';
import {Actor} from '../../kit/character.jsx';
import {FollowOutro} from '../../kit/cta-v3.jsx';
import {SoundLayer, MUSIC, c, ticks, stageCues} from '../../kit/audio.jsx';
import {CAPS} from './caps.js';
import WORDS from './words.json';
import META from './meta.json';

const B1 = '#14233C', B2 = '#FF4F40';  // Monzo navy, Hot Coral
const BRAND_NAME = 'Monzo';
const P = (f) => `projects/monzo-paid-ads-01/${f}`;

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
let cursor = 0;
const q = (...alts) => {
  const hit = WORDS.find((x) => x.t >= cursor - 1e-6 && alts.some((a) => norm(x.w).startsWith(norm(a))));
  if (!hit) throw new Error(`cue not found: ${alts.join('/')} after ${cursor.toFixed(2)}`);
  cursor = hit.t + 0.01;
  return hit.t;
};
const T = {};
T.monzo0 = q('Monzo');
T.current = q('current'); T.sharp = q('sharp'); T.generic = q('generic'); T.corporate = q('corporate');
T.angle = q('angle'); T.emph = q('emphas'); T.spending = q('spending'); T.abroad = q('abroad'); T.fees = q('fees'); T.common = q('common'); T.promise = q('promise');
T.punchier = q('punchier');
T.say = q('Say'); T.bank = q('bank'); T.charge = q('charge'); T.holiday = q('holiday');
T.real = q('real'); T.coffee = q('coffee'); T.checkout = q('checkout', 'check'); T.taxi = q('taxi'); T.beach = q('beach'); T.bar = q('bar');
T.compare = q('compare'); T.old = q('old'); T.fee = q('fee'); T.monzo2 = q('Monzo'); T.noExtra = q('extra');
T.comparisons = q('comparisons'); T.underdog = q('underdog'); T.bigger = q('bigger'); T.exploit = q('exploit');
T.tagline = q('tagline'); T.big = q('big'); T.tax = q('tax'); T.travel = q('travel'); T.monzo3 = q('Monzo'); T.doesnt = q('doesn');
T.turns = q('turns'); T.another = q('another'); T.fintech = q('fintech'); T.essential = q('essential');

const VOICE_END = META.duration;
const OUTRO = VOICE_END + 0.3;
const T_FOL = {at: OUTRO + 0.04, fill: OUTRO + 0.31, button: OUTRO + 0.71, cursorIn: OUTRO + 0.85, click: OUTRO + 1.31, handle: OUTRO + 1.77};
const END = OUTRO + 3.9;

// ---------- building blocks ----------
const Glow = ({x, y, r, a = 0.16, color = B1}) => (
  <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: `radial-gradient(circle, ${hexA(color, a)} 0%, ${hexA(color, 0)} 68%)`}}/>
);
const BrandMark = ({size = 60, color = B1}) => (
  <div style={{width: size, height: size, background: color, WebkitMaskImage: `url(${staticFile('logos/monzo.svg')})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center', flex: 'none'}}/>
);
const Mark = ({src, size = 60, color}) => (
  <div style={{width: size, height: size, background: color, WebkitMaskImage: `url(${staticFile(src)})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center', flex: 'none'}}/>
);
const Tile = ({t, at, x, y, size = 220, children, dark = false}) => {
  if (t < at) return null;
  return (
    <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: size * 0.22, background: 'white', border: `2px solid ${C.edge}`,
      boxShadow: dark ? `0 0 90px ${hexA(B2, 0.35)}` : '0 22px 60px rgba(0,0,0,.10)', display: 'grid', placeItems: 'center', transform: `scale(${pop(t, at, 0.3)})`}}>{children}</div>
  );
};
// collage sticker: cut-out image with a white sticker border + hard shadow (replaces emojis)
const Sticker = ({t, at, src, x, y, w: W, h, rot = 0, drift = 0, out}) => {
  if (t < at) return null;
  const o = out !== undefined ? prog(t, out, 0.25, Easing.in(Easing.cubic)) : 0;
  if (o >= 1) return null;
  const s = pop(t, at, 0.34);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: h, opacity: 1 - o, transform: `translateY(${-drift * (t - at)}px) rotate(${rot}deg) scale(${s * (1 - 0.2 * o)})`,
      filter: 'drop-shadow(6px 0 0 #fff) drop-shadow(-6px 0 0 #fff) drop-shadow(0 6px 0 #fff) drop-shadow(0 -6px 0 #fff) drop-shadow(10px 16px 0 rgba(20,35,60,.25))'}}>
      <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'contain'}}/>
    </div>
  );
};
const PhotoCard = ({t, at, src, x, y, w: W, h, rot = 0, label, out}) => {
  if (t < at) return null;
  const o = out !== undefined ? prog(t, out, 0.25) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: h, transform: `rotate(${rot}deg)`, opacity: 1 - o, ...enter(t, at, 0.32, 30)}}>
      <div style={{width: '100%', height: '100%', borderRadius: 26, overflow: 'hidden', border: '8px solid white', boxShadow: '0 22px 60px rgba(0,0,0,.18)', outline: `2px solid ${C.edge}`}}>
        <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}}/>
      </div>
      {label && <div style={{position: 'absolute', left: 22, bottom: 22}}><Chip color="white" bg={B1} style={{font: `700 26px ${SANS}`, padding: '8px 18px'}}>{label}</Chip></div>}
    </div>
  );
};
// big bold statement; `hi` words get the yellow highlight
const Statement = ({t, at, lines, y = 760, size = 104, hi = [], color = C.ink, serifWords = [], dark = false, out}) => {
  if (t < at) return null;
  const o = out !== undefined ? prog(t, out, 0.25) : 0;
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: y, textAlign: 'center', opacity: 1 - o, filter: `blur(${o * 10}px)`}}>
      {lines.map((l, i) => (
        <div key={i} style={{...enter(t, at + i * 0.12, 0.3, 18), font: `800 ${size}px/1.04 ${SANS}`, letterSpacing: -size * 0.035, color: dark ? 'white' : color, marginTop: i ? 6 : 0}}>
          {l.split(' ').map((wd, k) => {
            const isHi = hi.includes(wd.replace(/[.,!?]/g, ''));
            const isSerif = serifWords.includes(wd.replace(/[.,!?]/g, ''));
            return <span key={k} style={{display: 'inline-block', marginRight: size * 0.22, padding: isHi ? '0 14px' : 0, background: isHi ? B2 : 'transparent', color: isHi ? B1 : undefined,
              transform: isHi ? 'rotate(-1.5deg)' : undefined, font: isSerif ? `italic 400 ${size * 1.15}px/1 ${SERIF}` : undefined, letterSpacing: isSerif ? 0 : undefined}}>{wd}</span>;
          })}
        </div>
      ))}
    </div>
  );
};
const Pill = ({t, at, children, x, y, bg = 'white', color = C.ink, border = C.edge, size = 40, rot = 0, strikeAt, checkAt}) => {
  if (t < at) return null;
  const st = strikeAt !== undefined ? prog(t, strikeAt, 0.25) : 0;
  const ck = checkAt !== undefined && t >= checkAt;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${pop(t, at)})`, display: 'flex', alignItems: 'center', gap: 14, padding: '16px 30px',
      borderRadius: 999, background: ck ? B2 : bg, border: `2.5px solid ${ck ? B1 : border}`, boxShadow: '0 14px 34px rgba(20,35,60,.12)', font: `700 ${size}px ${SANS}`, color: ck ? B1 : color, whiteSpace: 'nowrap'}}>
      {ck && <span style={{font: `900 ${size}px ${SANS}`, transform: `scale(${pop(t, checkAt)})`}}>✓</span>}
      <span style={{position: 'relative', opacity: 1 - 0.5 * st}}>{children}<span style={{position: 'absolute', left: -4, right: -4, top: '52%', height: 5, background: C.red, transformOrigin: 'left', transform: `scaleX(${st})`}}/></span>
    </div>
  );
};
const PayStamp = ({t, at, x, y, rot = -8}) => {
  if (t < at) return null;
  const s = prog(t, at, 0.2, Easing.out(Easing.back(2)));
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${lerp(1.8, 1, s)})`, opacity: clamp(s * 2), padding: '6px 26px',
    border: `6px solid ${B1}`, borderRadius: 14, color: B1, background: B2, font: `900 60px ${SANS}`, letterSpacing: 4}}>PAY</div>;
};
const Stamp = ({t, at, x, y, text, rot = -8, color = C.red, size = 44}) => {
  if (t < at) return null;
  const s = prog(t, at, 0.2, Easing.out(Easing.back(2)));
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${lerp(1.8, 1, s)})`, opacity: clamp(s * 2), padding: '6px 20px',
    border: `5px solid ${color}`, borderRadius: 12, color, background: 'rgba(255,255,255,.94)', font: `900 ${size}px ${SANS}`, letterSpacing: 2, whiteSpace: 'nowrap'}}>{text}</div>;
};
// social ad card (Facebook/Instagram feed post look). `img` = collage image, `headline` overlaid, tag = Illustration / Concept
const AdCard = ({t, at, x = 160, y = 470, w: W = 760, img, imgFit = 'cover', imgBg = '#EAF0FB', headline, sub, cta = 'Book now', tag = 'Concept', ctaAt, subAt, headAt, out, h}) => {
  if (t < at) return null;
  const o = out !== undefined ? prog(t, out, 0.25) : 0;
  const H = h ?? W * 1.15;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - o, filter: `blur(${o * 10}px)`}}>
      <Card t={t} at={at} x={x} y={y} w={W} h={H}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '18px 24px', borderBottom: `1.5px solid ${C.line}`}}>
          <div style={{width: 54, height: 54, borderRadius: 27, background: '#F2F5FB', border: `2px solid ${C.edge}`, display: 'grid', placeItems: 'center'}}><BrandMark size={34}/></div>
          <div><div style={{font: `700 25px ${SANS}`}}>{BRAND_NAME}</div><div style={{font: `500 19px ${SANS}`, color: C.inkDim}}>Sponsored</div></div>
          <span style={{marginLeft: 'auto'}}><Chip style={{font: `700 18px ${SANS}`}}>{tag}</Chip></span>
        </div>
        <div style={{position: 'relative', height: W * 0.78, background: imgBg, overflow: 'hidden'}}>
          {img && <Img src={staticFile(img)} style={{width: '100%', height: '100%', objectFit: imgFit}}/>}
          {headline && t >= (headAt ?? at) && (
            <div style={{position: 'absolute', left: 26, right: 26, top: 26, ...enter(t, headAt ?? at, 0.3, 14)}}>
              <span style={{background: B2, color: B1, font: `900 ${W * 0.072}px/1.18 ${SANS}`, padding: '2px 14px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone', letterSpacing: -1}}>{headline}</span>
            </div>
          )}
        </div>
        <div style={{display: 'flex', alignItems: 'center', padding: '20px 26px', gap: 16}}>
          <div style={{font: `700 30px/1.2 ${SANS}`, color: C.ink, flex: 1, opacity: subAt === undefined || t >= subAt ? 1 : 0}}>{sub}</div>
          {(ctaAt === undefined || t >= ctaAt) && <div style={{transform: `scale(${ctaAt !== undefined ? pop(t, ctaAt) : 1})`, background: B1, color: 'white', font: `800 26px ${SANS}`, padding: '14px 24px', borderRadius: 14}}>{cta}</div>}
        </div>
      </Card>
    </div>
  );
};

// ---------- Monzo-specific pieces ----------
// coral Monzo card (drawn in code; real Monzo mark from Simple Icons, in white)
const MonzoCard = ({t, at, x, y, w: W = 620, rot = -6}) => {
  if (t < at) return null;
  const H = W * 0.63;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: H, transform: `rotate(${rot}deg) scale(${pop(t, at, 0.34)})`, borderRadius: W * 0.06, background: B2,
      boxShadow: '0 30px 70px rgba(20,35,60,.35)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: W * 0.08, top: W * 0.08}}><BrandMark size={W * 0.13} color="white"/></div>
      <div style={{position: 'absolute', left: W * 0.08, top: H * 0.45, width: W * 0.14, height: W * 0.1, borderRadius: 10, background: 'linear-gradient(135deg,#F6D58A,#C9A24E)'}}/>
      <div style={{position: 'absolute', right: W * 0.08, bottom: W * 0.07, font: `800 ${W * 0.05}px ${SANS}`, color: 'white', letterSpacing: 2}}>DEBIT</div>
    </div>
  );
};
// payment notification (Monzo-style push), with a fee line for the old-bank variant
const Notif = ({t, at, x, y, w: W = 820, merchant, amount, fee, dark = false}) => {
  if (t < at) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, ...enter(t, at, 0.3, 24)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '18px 22px', borderRadius: 24, background: 'rgba(255,255,255,.96)', border: `2px solid ${C.edge}`, boxShadow: '0 16px 40px rgba(20,35,60,.16)'}}>
        <div style={{width: 64, height: 64, borderRadius: 16, background: fee ? '#E9ECF1' : B2, display: 'grid', placeItems: 'center', flex: 'none'}}>
          {fee ? <div style={{width: 30, height: 30, borderRadius: 6, border: `5px solid #8A93A3`}}/> : <BrandMark size={38} color="white"/>}
        </div>
        <div style={{flex: 1}}>
          <div style={{font: `700 22px ${SANS}`, color: C.inkDim}}>{fee ? 'Your old bank' : 'Monzo'} · now</div>
          <div style={{font: `800 32px ${SANS}`, color: C.ink}}>{merchant} · {amount}</div>
          {fee ? <div style={{font: `800 26px ${SANS}`, color: C.red}}>{fee}</div> : <div style={{font: `800 26px ${SANS}`, color: B2}}>No extra charge</div>}
        </div>
      </div>
    </div>
  );
};

// ---------- scenes ----------
const S_HOOK = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Glow x={540} y={880} r={640} a={0.14} color={B2}/>
      <Statement t={t} at={0.05} y={430} size={128} lines={['WHAT I’D DO', 'IF I RAN', 'MONZO’S', 'PAID ADS']} hi={['MONZO’S']} color={B1}/>
      <MonzoCard t={t} at={T.monzo0 - 0.15} x={230} y={1180} w={620} rot={-8}/>
    </AbsoluteFill>
  );
};
const S_CURRENT = () => {
  const t = useT();
  const gen = ['Banking made simple', 'Your money, sorted', 'Smarter banking'];
  return (
    <AbsoluteFill>
      {gen.map((h, i) => (
        <AdCard key={i} t={t} at={T.current - 0.2 + i * 0.15} x={60 + i * 330} y={560 + (i % 2) * 40} w={300} h={400} imgBg="#E9ECF1" headline={h} sub="" cta="Open" tag="Illustration"/>
      ))}
      <Pill t={t} at={T.sharp} x={540} y={1150} size={44} checkAt={T.sharp}>Sharp</Pill>
      <Stamp t={t} at={T.generic} x={330} y={1330} text="GENERIC" color={B1} rot={-6} size={52}/>
      <Stamp t={t} at={T.corporate} x={740} y={1440} text="CORPORATE" color={C.red} rot={5} size={52}/>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1040, textAlign: 'center', font: `500 22px ${SANS}`, color: C.inkDim, opacity: t >= T.current ? 0.8 : 0}}>Illustrations — real ads to be added from Meta Ad Library</div>
    </AbsoluteFill>
  );
};
const S_ANGLE = () => {
  const t = useT();
  const fan = prog(t, T.common, 0.4);
  return (
    <AbsoluteFill>
      {fan > 0 && [-1, 1].map((d) => (
        <div key={d} style={{position: 'absolute', inset: 0, opacity: 0.7 * fan, transform: `translateX(${d * fan * 240}px) rotate(${d * fan * 7}deg) scale(0.82)`, filter: 'grayscale(1)'}}>
          <AdCard t={t} at={0} x={190} y={520} w={700} imgBg="#E9ECF1" headline="No fees abroad" sub="Any fintech" cta="Get app" tag="Every fintech"/>
        </div>
      ))}
      <AdCard t={t} at={T.angle - 0.2} x={190} y={520} w={700} img={P('photos/03-helsinki-airport-departure-hall-2.jpg')} headline="Spend abroad with no fees" headAt={T.spending} sub="Monzo" cta="Get Monzo" ctaAt={T.fees} tag="Illustration"/>
      <Pill t={t} at={T.promise} x={540} y={1430} size={40}>A common fintech promise</Pill>
    </AbsoluteFill>
  );
};
const S_PUNCH = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Glow x={540} y={900} r={600} a={0.18} color={B2}/>
      <Statement t={t} at={T.punchier - 0.3} y={780} size={150} lines={['PUNCHIER.']} hi={['PUNCHIER.']} color={B1}/>
    </AbsoluteFill>
  );
};
const S_LINE = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Glow x={540} y={900} r={640} a={0.4} color={B2}/>
      <Statement t={t} at={T.bank - 0.3} y={560} size={104} lines={['YOUR BANK', 'SHOULDN’T', 'CHARGE YOU', 'TO GO ON', 'HOLIDAY.']} hi={['HOLIDAY.']} dark/>
    </AbsoluteFill>
  );
};
const MOMENTS = [['photos/01-caf-coffee-day-in-kempegowda-airport-aug.jpg', 'Airport coffee', '€3.80', 'coffee'], ['photos/04-reception-lounge-at-amantaka-luxury-reso.jpg', 'Hotel checkout', '€412.00', 'checkout'],
  ['photos/02-barcelona-taxi.jpg', 'Taxi', '€24.50', 'taxi'], ['photos/05-chiringuito-passeig-de-la-ribera-sitges.jpg', 'Beach bar', '€11.00', 'beach']];
const S_MOMENTS = () => {
  const t = useT();
  const pos = [[70, 470, -3], [560, 500, 3], [70, 1000, 2], [560, 1030, -2]];
  return (
    <AbsoluteFill>
      {MOMENTS.map(([src, lab, amt, k], i) => {
        const at = T[k] - 0.15;
        const [x, y, r] = pos[i];
        return (
          <React.Fragment key={i}>
            <PhotoCard t={t} at={at} src={P(src)} x={x} y={y} w={450} h={440} rot={r} label={lab}/>
            {t >= at + 0.35 && <div style={{position: 'absolute', left: x + 20, top: y + 20, transform: `scale(${pop(t, at + 0.35)})`, transformOrigin: 'left top'}}>
              <Chip color="white" bg={B2} style={{font: `800 24px ${SANS}`, padding: '8px 16px'}}>{amt} · no fee</Chip></div>}
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};
const S_COMPARE = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Card t={t} at={T.old - 0.3} x={50} y={440} w={480} h={1060}>
        <div style={{padding: 30, font: `800 34px ${SANS}`, color: C.inkDim}}>Old bank</div>
      </Card>
      <Card t={t} at={T.monzo2 - 0.3} x={550} y={440} w={480} h={1060} style={{border: `4px solid ${B2}`}}>
        <div style={{padding: 30, display: 'flex', alignItems: 'center', gap: 12}}><BrandMark size={44} color={B2}/><span style={{font: `800 34px ${SANS}`, color: B1}}>Monzo</span></div>
      </Card>
      {MOMENTS.map(([, lab, amt], i) => (
        <React.Fragment key={i}>
          <Notif t={t} at={T.fee + i * 0.15} x={66} y={540 + i * 210} w={448} merchant={lab} amount={amt} fee="+ foreign transaction fee"/>
          <Notif t={t} at={T.noExtra + i * 0.15} x={566} y={540 + i * 210} w={448} merchant={lab} amount={amt}/>
        </React.Fragment>
      ))}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1520, textAlign: 'center', font: `500 22px ${SANS}`, color: C.inkDim, opacity: t >= T.fee ? 0.8 : 0}}>Illustration · fees vary by bank</div>
    </AbsoluteFill>
  );
};
const BankBlock = ({t, at, x, y, s = 1}) => {
  if (t < at) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 300 * s, height: 340 * s, transform: `scale(${pop(t, at)})`, transformOrigin: 'bottom center'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 80 * s, background: '#9AA3B2', clipPath: 'polygon(50% 0, 100% 100%, 0 100%)'}}/>
      <div style={{position: 'absolute', left: 20 * s, right: 20 * s, top: 90 * s, bottom: 40 * s, display: 'flex', justifyContent: 'space-between'}}>
        {[0, 1, 2, 3].map((k) => <div key={k} style={{width: 34 * s, background: '#B9C0CC', borderRadius: 4}}/>)}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 36 * s, background: '#9AA3B2', borderRadius: 4}}/>
    </div>
  );
};
const S_UNDERDOG = () => {
  const t = useT();
  const shift = prog(t, T.tagline - 0.3, 0.4);
  return (
    <AbsoluteFill>
      <Statement t={t} at={T.comparisons - 0.2} y={760} size={116} lines={['COMPARISON', 'ADS']} hi={['ADS']} color={B1} out={T.underdog - 0.35}/>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - shift, filter: `blur(${shift * 10}px)`}}>
        <BankBlock t={t} at={T.bigger - 0.2} x={60} y={520} s={1.1}/>
        <BankBlock t={t} at={T.bigger} x={410} y={480} s={1.25}/>
        <BankBlock t={t} at={T.bigger + 0.2} x={770} y={540} s={0.95}/>
        <Pill t={t} at={T.bigger + 0.1} x={540} y={1010} size={40} bg="#E9ECF1">Big banks</Pill>
        <Stamp t={t} at={T.exploit} x={540} y={1110} text="TAX YOUR TRAVEL" color={C.red} size={48}/>
        <MonzoCard t={t} at={T.underdog - 0.1} x={360} y={1220} w={360} rot={-8}/>
        <Pill t={t} at={T.underdog + 0.2} x={540} y={1530} size={38} bg={B2} color="white" border={B2}>The underdog</Pill>
      </div>
      {shift > 0 && <AdCard t={t} at={T.tagline - 0.2} x={140} y={480} w={800} imgBg={B1} headline={t >= T.monzo3 ? 'Big banks tax your travel. Monzo doesn’t.' : 'Big banks tax your travel.'} headAt={T.big}
        sub="Spend abroad with no Monzo fees" cta="Get Monzo" ctaAt={T.doesnt} tag="Concept"/>}
      {shift > 0 && <MonzoCard t={t} at={T.monzo3 - 0.1} x={560} y={760} w={320} rot={8}/>}
    </AbsoluteFill>
  );
};
const S_ESSENTIAL = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Pill t={t} at={T.another - 0.1} x={540} y={470} size={44} strikeAt={T.fintech + 0.2}>Another fintech bank</Pill>
      <Card t={t} at={T.another + 0.3} x={140} y={600} w={800} h={700}>
        <div style={{padding: '36px 44px', font: `800 44px ${SANS}`, color: B1}}>Travel essentials</div>
        {['Passport', 'Sun cream', 'Boarding pass'].map((s, i) => (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, padding: '14px 44px', font: `700 42px ${SANS}`, color: C.inkDim, ...enter(t, T.another + 0.4 + i * 0.12)}}>
            <span style={{width: 44, height: 44, borderRadius: 10, background: B1, color: 'white', display: 'grid', placeItems: 'center', font: `900 30px ${SANS}`}}>✓</span>{s}
          </div>
        ))}
        {t >= T.essential && <div style={{display: 'flex', alignItems: 'center', gap: 20, margin: '10px 30px', padding: '14px 14px', borderRadius: 18, background: hexA(B2, 0.12), font: `900 46px ${SANS}`, color: B2, transform: `scale(${pop(t, T.essential)})`}}>
          <span style={{width: 48, height: 48, borderRadius: 10, background: B2, color: 'white', display: 'grid', placeItems: 'center', font: `900 32px ${SANS}`}}>✓</span>Monzo</div>}
      </Card>
      <MonzoCard t={t} at={T.essential + 0.2} x={560} y={1150} w={380} rot={10}/>
    </AbsoluteFill>
  );
};
const S_OUTRO = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Glow x={540} y={900} r={640} a={0.16 * prog(t, OUTRO, 0.4)} color={B2}/>
      <FollowOutro t={t} T={T_FOL}/>
      <Actor t={t} appear={T_FOL.at + 0.04} size={210} badge={1} ring={B2} boil={0.4} trail={false} boops={[T_FOL.click + 0.04, T_FOL.handle]} path={[{t: 0, x: 540, y: 700}]}
        states={[{from: T_FOL.at, to: T_FOL.click, look: [540, 1170]}, {from: T_FOL.click, to: T_FOL.handle + 0.5, mood: 'happy'}, {from: T_FOL.handle + 0.5, to: END, look: [540, 1450]}]}/>
    </AbsoluteFill>
  );
};

const SCENES = [
  {from: 0, theme: 'white', Comp: S_HOOK},
  {from: T.current - 0.5, theme: 'white', enter: 'swap', Comp: S_CURRENT},
  {from: T.angle - 0.5, theme: 'white', enter: 'swap', Comp: S_ANGLE},
  {from: T.punchier - 0.5, theme: 'white', enter: 'swap', Comp: S_PUNCH},
  {from: T.say - 0.3, theme: 'dark', enter: 'sphere', Comp: S_LINE},
  {from: T.real - 0.5, theme: 'white', enter: 'bloom', Comp: S_MOMENTS},
  {from: T.compare - 0.4, theme: 'white', enter: 'swap', Comp: S_COMPARE},
  {from: T.comparisons - 0.4, theme: 'white', enter: 'swap', Comp: S_UNDERDOG},
  {from: T.turns - 0.4, theme: 'white', enter: 'swap', Comp: S_ESSENTIAL},
  {from: OUTRO, theme: 'white', enter: 'swap', Comp: S_OUTRO},
];

const CUES = [
  ...stageCues(SCENES),
  c('pop_3', T.monzo0 - 0.15), c('whoosh_soft', T.current - 0.2, 0.6), c('success', T.sharp, 0.5), c('strike', T.generic), c('strike', T.corporate),
  c('pop_2', T.spending), c('pop_3', T.fees), c('whoosh', T.common, 0.5), c('pop_4', T.punchier),
  c('pop_1', T.coffee - 0.15), c('pop_2', T.checkout - 0.15), c('pop_3', T.taxi - 0.15), c('pop_4', T.beach - 0.15),
  c('alert', T.fee, 0.5), c('success', T.noExtra, 0.6), c('pop_2', T.bigger), c('strike', T.exploit), c('pop_3', T.underdog - 0.1),
  c('pop_2', T.big), c('pop_4', T.doesnt), c('strike', T.fintech + 0.2), c('success', T.essential, 0.7),
  ...ticks(T_FOL.fill + 0.07, T_FOL.fill + 0.47, 10, 'out', 'tick_a', 0.35), c('pop_3', T_FOL.button), c('whoosh_soft', T_FOL.cursorIn, 0.7),
  c('click', T_FOL.click), c('success', T_FOL.click + 0.06), c('pop_4', T_FOL.click + 0.2, 0.6), c('whoosh', T_FOL.handle, 0.6), c('marker', T_FOL.handle + 0.6, 0.6),
];

const Video = () => (
  <>
    <Stage scenes={SCENES}/>
    <Captions phrases={CAPS}/>
    <Audio src={staticFile(META.voice)}/>
    <SoundLayer cues={CUES} music={MUSIC} voiceLufs={META.voiceLufs}/>
  </>
);

registerRoot(() => <Composition id="Reel" component={Video} durationInFrames={Math.round(END * 30)} fps={30} width={1080} height={1920}/>);
