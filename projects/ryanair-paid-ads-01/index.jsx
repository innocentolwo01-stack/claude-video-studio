// ryanair-paid-ads-01 — "What I'd do if I ran Ryanair's paid ads". MR Motion style, Ryanair palette (brand profile `ryanair`),
// collage images instead of emojis. Every cue time comes from the spoken words (words.json) via `w()`.
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Audio, Img, staticFile, Easing} from 'remotion';
import {C, SANS, SERIF, useT, prog, lerp, pop, enter, clamp, Stage, Captions, Card, Chip, Ripple, hexA} from '../../kit/kit.jsx';
import {HeadCursor} from '../../kit/components.jsx';
import {Actor} from '../../kit/character.jsx';
import {FollowOutro} from '../../kit/cta-v3.jsx';
import {SoundLayer, MUSIC, c, ticks, stageCues} from '../../kit/audio.jsx';
import {CAPS} from './caps.js';
import WORDS from './words.json';
import META from './meta.json';

const NAVY = '#073590', YEL = '#F1C933', DEEP = '#06276B';
const P = (f) => `projects/ryanair-paid-ads-01/${f}`;

// ---------- cues ----------
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
let cursor = 0;
// next spoken word matching any alternative (prefix match), searched forward from the previous cue
const q = (...alts) => {
  const hit = WORDS.find((x) => x.t >= cursor - 1e-6 && alts.some((a) => norm(x.w).startsWith(norm(a))));
  if (!hit) throw new Error(`cue not found: ${alts.join('/')} after ${cursor.toFixed(2)}`);
  cursor = hit.t + 0.01;
  return hit.t;
};
const T = {};
T.ryanair0 = q('Ryanair');
T.founded = q('founded'); T.ireland = q('Ireland'); T.y1984 = q('1984', 'nineteen');
T.oneMan = q('man'); T.michael = q('Michael'); T.genius = q('genius');
T.nineties = q('nineties', "90s", '90', 'early'); T.southwest = q('Southwest'); T.america = q('America');
T.simple = q('simple'); T.luxury = q('luxury'); T.fancy = q('fancy'); T.aToB = q('people'); T.cheaply = q('cheaply');
T.boy = q('boy'); T.seriously = q('seriously');
T.bag = q('bag'); T.pay1 = q('Pay'); T.seat = q('seat'); T.pay2 = q('Pay'); T.priority = q('priority'); T.guessed = q('guessed'); T.pay3 = q('Pay');
T.toilet = q('toilet'); T.convinced = q('convinced');
T.actually = q('Actually'); T.y2009 = q('2009', 'two'); T.stunt = q('stunt');
T.headlines = q('headlines'); T.airlineToilet = q('toilet');
T.brilliant = q('brilliant'); T.mostBrands = q('Most'); T.millions = q('millions'); T.amazing = q('amazing');
T.ryanair2 = q('Ryanair'); T.lower = q('lower'); T.expectations = q('expectations');
T.social = q('social'); T.unhinged = q('unhinged'); T.roast = q('roast'); T.controversial = q('controversial'); T.negative = q('negative'); T.entertainment = q('entertainment');
T.mostCompanies = q('Most'); T.emergency = q('emergency'); T.meme = q('meme');
T.geniusBehind = q('genius'); T.complain = q('complain'); T.barcelona1 = q('Barcelona'); T.important = q('important');
T.knows = q('knows'); T.instead = q('instead'); T.leans = q('leans');
T.proposition = q('proposition'); T.notPaying = q('paying'); T.luxury2 = q('luxury'); T.wantToGo = q('go'); T.fortune = q('fortune');
T.paidAdvertising = q('advertising');
T.creatives = q('creatives'); T.facebook = q('Facebook'); T.instagram = q('Instagram'); T.gift = q('gift'); T.offers = q('offers');
T.nothingWrong = q('wrong'); T.clear = q('clear'); T.functional = q('functional'); T.communicate = q('communicate');
T.opportunity = q('opportunity'); T.organic = q('organic'); T.personality = q('personality'); T.tested = q('tested');
T.leanRight = q('lean'); T.knownFor = q('known');
T.example = q('example'); T.land = q('land'); T.arrives = q('arrives');
T.memes = q('memes'); T.create = q('create'); T.armrest = q('armrest'); T.coffee = q('coffee'); T.headline2 = q('headline');
T.underneath = q('underneath'); T.barcelona2 = q('Barcelona'); T.book = q('book');
T.joke = q('joke'); T.attention = q('attention'); T.price = q('price'); T.click = q('click');
T.another = q('Another'); T.never = q('never'); T.anyway = q('Anyway'); T.friday = q('Friday');
T.complaint = q('complaint'); T.boarding = q('boarding');
T.cheeky = q('cheeky'); T.selfAware = q('self'); T.line = q('line');
T.everyAdvert = q('advert'); T.benefit = q('benefit');
T.spendLess = q('Spend'); T.more = q('More'); T.arrive = q('arrive');
T.aircraft = q('aircraft'); T.money = q('money');
T.restaurants = q('restaurants'); T.experiences = q('experiences'); T.beachBars = q('beach'); T.activities = q('activities');
T.actualReason = q('reason');
T.comparison = q('comparison'); T.traditional = q('traditional');
T.same = q('Same'); T.different = q('different');
T.oneAirline = q('One'); T.luxury3 = q('luxury'); T.ryanair3 = q('Ryanair'); T.enjoy = q('enjoy');
T.test = q('test'); T.existing = q('existing'); T.bookings = q('bookings'); T.likes = q('likes');
T.point = q('point'); T.laugh = q('laugh'); T.sales = q('sales');
T.suddenly = q('suddenly'); T.reasonChoose = q('reason');
T.nobody = q('nobody'); T.legroom = q('legroom'); T.going = q('going');
T.exactly = q('exactly'); T.leanInto = q('lean');

const VOICE_END = META.duration;
const OUTRO = VOICE_END + 0.3;
const T_FOL = {at: OUTRO + 0.04, fill: OUTRO + 0.31, button: OUTRO + 0.71, cursorIn: OUTRO + 0.85, click: OUTRO + 1.31, handle: OUTRO + 1.77};
const END = OUTRO + 3.9;

// ---------- building blocks ----------
const Glow = ({x, y, r, a = 0.16, color = NAVY}) => (
  <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: `radial-gradient(circle, ${hexA(color, a)} 0%, ${hexA(color, 0)} 68%)`}}/>
);
const RyMark = ({size = 60, color = NAVY}) => (
  <div style={{width: size, height: size, background: color, WebkitMaskImage: `url(${staticFile('logos/ryanair.svg')})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center', flex: 'none'}}/>
);
const Mark = ({src, size = 60, color}) => (
  <div style={{width: size, height: size, background: color, WebkitMaskImage: `url(${staticFile(src)})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center', flex: 'none'}}/>
);
const Tile = ({t, at, x, y, size = 220, children, dark = false}) => {
  if (t < at) return null;
  return (
    <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: size * 0.22, background: 'white', border: `2px solid ${C.edge}`,
      boxShadow: dark ? `0 0 90px ${hexA(YEL, 0.35)}` : '0 22px 60px rgba(0,0,0,.10)', display: 'grid', placeItems: 'center', transform: `scale(${pop(t, at, 0.3)})`}}>{children}</div>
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
      filter: 'drop-shadow(6px 0 0 #fff) drop-shadow(-6px 0 0 #fff) drop-shadow(0 6px 0 #fff) drop-shadow(0 -6px 0 #fff) drop-shadow(10px 16px 0 rgba(6,39,107,.25))'}}>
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
      {label && <div style={{position: 'absolute', left: 22, bottom: 22}}><Chip color="white" bg={NAVY} style={{font: `700 26px ${SANS}`, padding: '8px 18px'}}>{label}</Chip></div>}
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
            return <span key={k} style={{display: 'inline-block', marginRight: size * 0.22, padding: isHi ? '0 14px' : 0, background: isHi ? YEL : 'transparent', color: isHi ? NAVY : undefined,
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
      borderRadius: 999, background: ck ? YEL : bg, border: `2.5px solid ${ck ? NAVY : border}`, boxShadow: '0 14px 34px rgba(6,39,107,.12)', font: `700 ${size}px ${SANS}`, color: ck ? NAVY : color, whiteSpace: 'nowrap'}}>
      {ck && <span style={{font: `900 ${size}px ${SANS}`, transform: `scale(${pop(t, checkAt)})`}}>✓</span>}
      <span style={{position: 'relative', opacity: 1 - 0.5 * st}}>{children}<span style={{position: 'absolute', left: -4, right: -4, top: '52%', height: 5, background: C.red, transformOrigin: 'left', transform: `scaleX(${st})`}}/></span>
    </div>
  );
};
const PayStamp = ({t, at, x, y, rot = -8}) => {
  if (t < at) return null;
  const s = prog(t, at, 0.2, Easing.out(Easing.back(2)));
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${lerp(1.8, 1, s)})`, opacity: clamp(s * 2), padding: '6px 26px',
    border: `6px solid ${NAVY}`, borderRadius: 14, color: NAVY, background: YEL, font: `900 60px ${SANS}`, letterSpacing: 4}}>PAY</div>;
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
          <div style={{width: 54, height: 54, borderRadius: 27, background: '#F2F5FB', border: `2px solid ${C.edge}`, display: 'grid', placeItems: 'center'}}><RyMark size={34}/></div>
          <div><div style={{font: `700 25px ${SANS}`}}>Ryanair</div><div style={{font: `500 19px ${SANS}`, color: C.inkDim}}>Sponsored</div></div>
          <span style={{marginLeft: 'auto'}}><Chip style={{font: `700 18px ${SANS}`}}>{tag}</Chip></span>
        </div>
        <div style={{position: 'relative', height: W * 0.78, background: imgBg, overflow: 'hidden'}}>
          {img && <Img src={staticFile(img)} style={{width: '100%', height: '100%', objectFit: imgFit}}/>}
          {headline && t >= (headAt ?? at) && (
            <div style={{position: 'absolute', left: 26, right: 26, top: 26, ...enter(t, headAt ?? at, 0.3, 14)}}>
              <span style={{background: YEL, color: NAVY, font: `900 ${W * 0.072}px/1.18 ${SANS}`, padding: '2px 14px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone', letterSpacing: -1}}>{headline}</span>
            </div>
          )}
        </div>
        <div style={{display: 'flex', alignItems: 'center', padding: '20px 26px', gap: 16}}>
          <div style={{font: `700 30px/1.2 ${SANS}`, color: C.ink, flex: 1, opacity: subAt === undefined || t >= subAt ? 1 : 0}}>{sub}</div>
          {(ctaAt === undefined || t >= ctaAt) && <div style={{transform: `scale(${ctaAt !== undefined ? pop(t, ctaAt) : 1})`, background: NAVY, color: 'white', font: `800 26px ${SANS}`, padding: '14px 24px', borderRadius: 14}}>{cta}</div>}
        </div>
      </Card>
    </div>
  );
};

// ---------- scenes ----------
const S_HOOK = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Glow x={540} y={880} r={640} a={0.14}/>
      <Statement t={t} at={0.05} y={430} size={128} lines={['WHAT I’D DO', 'IF I RAN', 'RYANAIR’S', 'PAID ADS']} hi={['RYANAIR’S']} color={NAVY}/>
      <Sticker t={t} at={T.ryanair0 - 0.1} src={P('cut/plane-landing.png')} x={40} y={1180} w={1000} h={430} rot={-7} drift={-18}/>
    </AbsoluteFill>
  );
};
const S_1984 = () => {
  const t = useT();
  const n = Math.round(lerp(1950, 1984, prog(t, T.y1984 - 0.1, 0.7, Easing.out(Easing.cubic))));
  return (
    <AbsoluteFill>
      <Tile t={t} at={T.founded - 0.25} x={540} y={620} size={230}><RyMark size={150}/></Tile>
      <Pill t={t} at={T.ireland} x={540} y={850} bg={NAVY} color="white" border={NAVY}>Founded in Ireland</Pill>
      {t >= T.y1984 - 0.1 && <div style={{position: 'absolute', left: 0, right: 0, top: 960, textAlign: 'center', font: `800 300px/1 ${SANS}`, color: NAVY, letterSpacing: -14, fontVariantNumeric: 'tabular-nums', ...enter(t, T.y1984 - 0.1)}}>{n}</div>}
    </AbsoluteFill>
  );
};
const S_OLEARY = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Statement t={t} at={T.oneMan - 0.6} y={420} size={92} lines={['ONE MAN.']} color={NAVY} out={T.michael - 0.1}/>
      {t >= T.michael - 0.05 && (
        <Card t={t} at={T.michael - 0.05} x={140} y={440} w={800} h={820}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 54}}>
            <div style={{width: 360, height: 360, borderRadius: 180, overflow: 'hidden', border: `8px solid ${NAVY}`, boxShadow: `0 0 0 14px ${YEL}`, transform: `scale(${pop(t, T.michael, 0.32)})`}}>
              <Img src={staticFile(P('oleary.jpg'))} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 20%'}}/>
            </div>
            <div style={{marginTop: 40, font: `800 64px ${SANS}`, color: NAVY, letterSpacing: -1.5, ...enter(t, T.michael + 0.15)}}>Michael O’Leary</div>
            <div style={{marginTop: 8, font: `500 32px ${SANS}`, color: C.inkDim, ...enter(t, T.michael + 0.3)}}>Group CEO · Ryanair</div>
          </div>
        </Card>
      )}
      <Pill t={t} at={T.genius} x={540} y={1180} bg={YEL} color={NAVY} border={NAVY} size={46} rot={-2}>Marketing genius</Pill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1290, textAlign: 'center', font: `500 20px ${SANS}`, color: C.inkDim, opacity: t >= T.michael ? 0.8 : 0}}>Photo: Wikimedia Commons, CC BY 2.0</div>
    </AbsoluteFill>
  );
};
const S_SOUTHWEST = () => {
  const t = useT();
  const line = prog(t, T.southwest - 0.4, 0.5);
  return (
    <AbsoluteFill>
      <Card t={t} at={T.nineties - 0.2} x={90} y={600} w={900} h={560}>
        <div style={{position: 'absolute', left: 60, right: 60, top: 270, height: 6, background: C.line}}/>
        <div style={{position: 'absolute', left: 60, top: 270, height: 6, width: 780 * line, background: NAVY}}/>
        {[['1984', 'Founded', 60, T.nineties - 0.2], ['Early ’90s', 'Rethink', 840, T.nineties]].map(([yr, lab, x, at], i) => t >= at && (
          <div key={i} style={{position: 'absolute', left: x - 90, top: 160, width: 180, textAlign: 'center', transform: `scale(${pop(t, at)})`}}>
            <div style={{font: `800 40px ${SANS}`, color: NAVY}}>{yr}</div>
            <div style={{margin: '24px auto 0', width: 34, height: 34, borderRadius: 17, background: i ? YEL : NAVY, border: `5px solid ${NAVY}`}}/>
            <div style={{marginTop: 20, font: `600 28px ${SANS}`, color: C.inkDim}}>{lab}</div>
          </div>
        ))}
      </Card>
      <Tile t={t} at={T.southwest} x={540} y={1330} size={200}><Mark src="logos/southwestairlines.svg" size={130} color="#304CB2"/></Tile>
      <Pill t={t} at={T.southwest + 0.15} x={540} y={1490} size={34}>Southwest Airlines · inspiration</Pill>
    </AbsoluteFill>
  );
};
const S_IDEA = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Statement t={t} at={T.simple - 0.3} y={380} size={84} lines={['THE IDEA']} color={NAVY}/>
      <Pill t={t} at={T.luxury} x={540} y={680} size={54} strikeAt={T.luxury + 0.35}>Luxury</Pill>
      <Pill t={t} at={T.fancy} x={540} y={820} size={54} strikeAt={T.fancy + 0.35}>Fancy service</Pill>
      <Pill t={t} at={T.aToB} x={540} y={980} size={58} checkAt={T.cheaply}>A → B, as cheaply as possible</Pill>
    </AbsoluteFill>
  );
};
const S_SERIOUS = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Glow x={540} y={980} r={600} a={0.18}/>
      <Sticker t={t} at={T.boy - 0.1} src={P('cut/planeface.png')} x={110} y={660} w={860} h={600} rot={-4}/>
      <Statement t={t} at={T.seriously - 0.2} y={1300} size={70} lines={['SERIOUSLY.']} hi={['SERIOUSLY.']}/>
    </AbsoluteFill>
  );
};
const PayRow = ({t, at, payAt, y, children, img}) => (
  <>
    {t >= at && <div style={{position: 'absolute', left: 90, top: y, width: 900, height: 220, borderRadius: 26, background: 'white', border: `2px solid ${C.edge}`, boxShadow: '0 18px 44px rgba(6,39,107,.10)', ...enter(t, at, 0.3, 20)}}>
      <div style={{position: 'absolute', left: 230, top: 0, bottom: 0, display: 'flex', alignItems: 'center', font: `700 46px ${SANS}`, color: C.ink}}>{children}</div>
    </div>}
    {img && t >= at && <Sticker t={t} at={at + 0.05} src={img} x={110} y={y + 20} w={180} h={180}/>}
    {img === null && t >= at && <div style={{position: 'absolute', left: 130, top: y + 50, width: 120, height: 120, borderRadius: 20, background: NAVY, display: 'grid', placeItems: 'center', font: `800 46px ${SANS}`, color: YEL, ...enter(t, at)}}>{children[1]}</div>}
    <PayStamp t={t} at={payAt} x={850} y={y + 110}/>
  </>
);
const S_PAY = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <PayRow t={t} at={T.bag - 0.4} payAt={T.pay1} y={480} img={P('cut/bag.png')}>Bigger bag?</PayRow>
      <PayRow t={t} at={T.seat - 0.4} payAt={T.pay2} y={760} img={P('cut/suitcase.png')}>Choose your seat?</PayRow>
      <PayRow t={t} at={T.priority - 0.3} payAt={T.pay3} y={1040} img={P('cut/plane-landing.png')}>Priority boarding?</PayRow>
    </AbsoluteFill>
  );
};
const Door = ({t, at}) => (
  <Card t={t} at={at} x={300} y={460} w={480} h={760}>
    <div style={{position: 'absolute', left: 40, right: 40, top: 40, bottom: 40, borderRadius: 18, background: '#F2F5FB', border: `3px solid ${C.edge}`}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', font: `900 120px ${SANS}`, color: NAVY}}>WC</div>
      <div style={{position: 'absolute', right: 34, top: 330, width: 26, height: 110, borderRadius: 13, background: NAVY}}/>
      {t >= T.convinced - 0.2 && <div style={{position: 'absolute', left: 130, top: 420, width: 140, height: 140, borderRadius: 18, background: YEL, border: `5px solid ${NAVY}`, transform: `scale(${pop(t, T.convinced - 0.2)})`, display: 'grid', placeItems: 'center'}}>
        <div style={{width: 12, height: 70, borderRadius: 6, background: NAVY}}/>
        <div style={{position: 'absolute', bottom: -52, font: `800 28px ${SANS}`, color: NAVY, whiteSpace: 'nowrap'}}>insert coin</div>
      </div>}
    </div>
  </Card>
);
const S_TOILET = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Door t={t} at={T.toilet - 0.3}/>
      <Pill t={t} at={T.y2009} x={540} y={1320} bg={NAVY} color="white" border={NAVY} size={42}>2009 · O’Leary floats a toilet charge</Pill>
      <Stamp t={t} at={T.stunt} x={540} y={1450} text="LATER: “A PUBLICITY STUNT”" color={C.red} size={40} rot={-3}/>
    </AbsoluteFill>
  );
};
const News = ({t, at, x, y, rot, big}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 640, height: 360, transform: `rotate(${rot}deg)`, ...enter(t, at, 0.3, 30)}}>
    <div style={{width: '100%', height: '100%', borderRadius: 18, background: 'white', border: `2px solid ${C.edge}`, boxShadow: '0 18px 44px rgba(0,0,0,.12)', padding: 30, boxSizing: 'border-box'}}>
      <div style={{width: 160, height: 14, borderRadius: 7, background: C.line}}/>
      <div style={{marginTop: 22, font: `900 54px/1.05 ${SANS}`, color: C.ink, letterSpacing: -1}}>{big}</div>
      {[0, 1, 2].map((i) => <div key={i} style={{marginTop: 16, height: 12, borderRadius: 6, background: C.line, width: `${90 - i * 18}%`}}/>)}
    </div>
  </div>
);
const S_HEADLINES = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      {t >= T.headlines - 0.2 && <News t={t} at={T.headlines - 0.2} x={80} y={480} rot={-5} big={<>Airline boss: pay to use the <span style={{background: YEL, padding: '0 8px'}}>toilet</span>?</>}/>}
      {t >= T.headlines + 0.25 && <News t={t} at={T.headlines + 0.25} x={360} y={820} rot={4} big={<>The <span style={{background: YEL, padding: '0 8px'}}>€1 loo</span> row</>}/>}
      {t >= T.airlineToilet - 0.1 && <News t={t} at={T.airlineToilet - 0.1} x={120} y={1120} rot={-2} big={<>Coin slots on <span style={{background: YEL, padding: '0 8px'}}>toilets</span>?</>}/>}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1530, textAlign: 'center', font: `500 22px ${SANS}`, color: C.inkDim, opacity: t >= T.headlines && t < T.brilliant - 0.4 ? 0.8 : 0}}>Illustrative headlines</div>
      {t >= T.brilliant - 0.4 && <AbsoluteFill style={{background: 'rgba(255,255,255,.92)', opacity: prog(t, T.brilliant - 0.4, 0.25)}}/>}
      <Statement t={t} at={T.brilliant - 0.2} y={720} size={110} lines={['THAT’S THE', 'BRILLIANT', 'PART.']} hi={['BRILLIANT']} color={NAVY}/>
    </AbsoluteFill>
  );
};
const S_EXPECT = () => {
  const t = useT();
  const knob = lerp(0.88, 0.08, prog(t, T.lower, 0.7, Easing.inOut(Easing.cubic)));
  return (
    <AbsoluteFill>
      <Card t={t} at={T.mostBrands - 0.2} x={90} y={430} w={900} h={360}>
        <div style={{padding: '34px 40px', font: `600 30px ${SANS}`, color: C.inkDim}}>Most brands</div>
        <div style={{padding: '0 40px', font: `800 54px/1.15 ${SANS}`, color: C.ink, ...enter(t, T.amazing - 0.2)}}>“An <span style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 400, color: C.inkDim}}>amazing</span> customer experience.”</div>
        <div style={{position: 'absolute', right: 40, top: 34, font: `800 30px ${SANS}`, color: C.inkDim, opacity: t >= T.millions ? 1 : 0}}>€€€ millions</div>
      </Card>
      {t >= T.ryanair2 - 0.2 && (
        <Card t={t} at={T.ryanair2 - 0.2} x={90} y={860} w={900} h={460}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '34px 40px'}}><RyMark size={50}/><span style={{font: `800 40px ${SANS}`, color: NAVY}}>Ryanair</span></div>
          <div style={{padding: '0 40px', font: `700 34px ${SANS}`, color: C.ink}}>Your expectations</div>
          <div style={{position: 'absolute', left: 40, right: 40, top: 280, height: 16, borderRadius: 8, background: C.line}}/>
          <div style={{position: 'absolute', left: 40, top: 280, height: 16, borderRadius: 8, width: 820 * knob, background: NAVY}}/>
          <div style={{position: 'absolute', left: 40 + 820 * knob - 30, top: 258, width: 60, height: 60, borderRadius: 30, background: YEL, border: `5px solid ${NAVY}`}}/>
          <div style={{position: 'absolute', left: 40, right: 40, top: 360, display: 'flex', justifyContent: 'space-between', font: `600 24px ${SANS}`, color: C.inkDim}}><span>low</span><span>sky-high</span></div>
        </Card>
      )}
      <HeadCursor t={t} from={T.lower - 0.5} path={[[1000, 1700, T.lower - 0.5], [40 + 820 * 0.88 + 90, 1138 + 30, T.lower - 0.05], [40 + 820 * 0.08 + 90, 1138 + 30, T.lower + 0.7]]} clicks={[T.lower]} size={120}/>
    </AbsoluteFill>
  );
};
// dark navy chapter
const S_UNHINGED = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Glow x={540} y={900} r={620} a={0.35} color={YEL}/>
      <PhotoCard t={t} at={T.unhinged - 0.3} src={P('img/poster-nofilter.png')} x={190} y={430} w={700} h={930} rot={-3}/>
      <Pill t={t} at={T.roast} x={310} y={1270} bg={YEL} color={NAVY} border={NAVY} size={36} rot={-5}>Roasts its own customers</Pill>
      <Pill t={t} at={T.controversial} x={740} y={1380} bg="white" color={NAVY} border={NAVY} size={36} rot={4}>Controversial jokes</Pill>
      <Pill t={t} at={T.negative} x={470} y={1500} bg={YEL} color={NAVY} border={NAVY} size={36} rot={-2} checkAt={T.entertainment}>Bad press → entertainment</Pill>
    </AbsoluteFill>
  );
};
const S_MEME = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Card t={t} at={T.mostCompanies - 0.2} x={70} y={520} w={450} h={600}>
        <div style={{padding: 30, font: `700 26px ${SANS}`, color: C.inkDim}}>Most companies</div>
        <div style={{margin: '0 30px', borderRadius: 18, background: '#FDECEA', border: `2px solid #F4C2BE`, padding: 24, ...enter(t, T.emergency - 0.1)}}>
          <div style={{font: `800 22px ${SANS}`, color: C.red, letterSpacing: 1}}>CALENDAR · 09:00</div>
          <div style={{marginTop: 10, font: `800 40px/1.1 ${SANS}`, color: C.ink}}>EMERGENCY PR MEETING</div>
        </div>
      </Card>
      <Card t={t} at={T.meme - 0.6} x={560} y={520} w={450} h={600}>
        <div style={{padding: 30, display: 'flex', alignItems: 'center', gap: 12}}><RyMark size={36}/><span style={{font: `700 26px ${SANS}`, color: NAVY}}>Ryanair social</span></div>
        <div style={{position: 'absolute', left: 30, right: 30, top: 110, bottom: 30, borderRadius: 18, background: '#EAF0FB', overflow: 'hidden'}}>
          <Sticker t={t} at={T.meme - 0.3} src={P('cut/planeface.png')} x={10} y={60} w={370} h={260} rot={-4}/>
          {t >= T.meme && <div style={{position: 'absolute', left: 0, right: 0, bottom: 24, textAlign: 'center', font: `800 26px ${SANS}`, color: NAVY}}>meme in progress{'.'.repeat(1 + (Math.floor(t * 4) % 3))}</div>}
        </div>
      </Card>
    </AbsoluteFill>
  );
};
const COMPLAINTS = [['Hidden fees', 330, 560, -4], ['Tight legroom', 720, 680, 3], ['My bag didn’t fit', 360, 820, 2], ['Delayed again', 740, 950, -3], ['Airport miles away', 420, 1080, 4]];
const S_COMPLAIN = () => {
  const t = useT();
  const fade = prog(t, T.important - 0.6, 0.5);
  return (
    <AbsoluteFill>
      {COMPLAINTS.map(([txt, x, y, r], i) => {
        const at = T.complain + i * 0.18;
        if (t < at) return null;
        return <div key={i} style={{position: 'absolute', inset: 0, opacity: 1 - 0.75 * fade, filter: `blur(${fade * 6}px)`}}><Pill t={t} at={at} x={x} y={y} rot={r} size={40}>{txt}</Pill></div>;
      })}
      {t >= T.barcelona1 - 0.3 && (
        <div style={{position: 'absolute', left: 130, top: 1180, width: 820, ...enter(t, T.barcelona1 - 0.3, 0.32, 40)}}>
          <div style={{borderRadius: 28, background: NAVY, padding: '30px 40px', display: 'flex', alignItems: 'center', gap: 28, boxShadow: '0 26px 60px rgba(6,39,107,.35)'}}>
            <RyMark size={70} color={YEL}/>
            <div style={{flex: 1}}><div style={{font: `600 26px ${SANS}`, color: '#C9D6F2'}}>DUB → BCN</div><div style={{font: `800 56px ${SANS}`, color: 'white'}}>Barcelona</div></div>
            <div style={{background: YEL, color: NAVY, font: `900 40px ${SANS}`, padding: '12px 22px', borderRadius: 14}}>cheap</div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
const S_LEANS = () => {
  const t = useT();
  const own = (i) => t >= T.leans + i * 0.12;
  return (
    <AbsoluteFill>
      <Statement t={t} at={T.knows - 0.2} y={380} size={70} lines={['THE BRAND KNOWS', 'WHAT YOU THINK']} color={NAVY}/>
      {['Cheap', 'No frills', 'Fees for everything', 'Rough landings'].map((s, i) => (
        <Pill key={i} t={t} at={T.knows + 0.3 + i * 0.2} x={540} y={720 + i * 150} size={46} checkAt={own(i) ? T.leans + i * 0.12 : undefined}>{s}</Pill>
      ))}
      <Stamp t={t} at={T.leans + 0.6} x={800} y={1360} text="LEANING IN" color={NAVY} rot={-6}/>
    </AbsoluteFill>
  );
};
const S_PROPOSITION = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Statement t={t} at={T.proposition - 0.3} y={340} size={70} lines={['THE PROPOSITION']} color={NAVY}/>
      <Pill t={t} at={T.notPaying} x={540} y={560} size={44} strikeAt={T.luxury2}>A luxury flying experience</Pill>
      <PhotoCard t={t} at={T.wantToGo - 0.3} src={P('photos/01-park-g-ell-02.jpg')} x={140} y={680} w={800} h={600} rot={-2} label="Where you want to go"/>
      <Pill t={t} at={T.fortune} x={540} y={1380} bg={YEL} color={NAVY} border={NAVY} size={44} rot={-2}>…without spending a fortune</Pill>
    </AbsoluteFill>
  );
};
const S_PAIDTITLE = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Glow x={540} y={900} r={640} a={0.4} color={YEL}/>
      <Statement t={t} at={T.paidAdvertising - 0.6} y={720} size={150} lines={['PAID', 'ADS.']} hi={['ADS.']} dark/>
    </AbsoluteFill>
  );
};
const S_CURRENT = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Tile t={t} at={T.facebook} x={360} y={470} size={170}><Mark src="logos/facebook.svg" size={110} color="#0866FF"/></Tile>
      <Tile t={t} at={T.instagram} x={720} y={470} size={170}><Mark src="logos/instagram.svg" size={110} color="#FF0069"/></Tile>
      <AdCard t={t} at={T.creatives - 0.2} x={90} y={650} w={430} h={560} imgBg={NAVY} headline="Give the gift of travel" headAt={T.gift} sub="Gift cards" cta="Buy" tag="Illustration"/>
      <AdCard t={t} at={T.offers - 0.4} x={560} y={650} w={430} h={560} imgBg="#8EC5F7" headline="Fares from €—" headAt={T.offers} sub="Limited offer" cta="Book" tag="Illustration"/>
      <Pill t={t} at={T.clear} x={250} y={1340} size={38} checkAt={T.clear}>Clear</Pill>
      <Pill t={t} at={T.functional} x={540} y={1340} size={38} checkAt={T.functional}>Functional</Pill>
      <Pill t={t} at={T.communicate} x={850} y={1340} size={38} checkAt={T.communicate}>Communicates</Pill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1240, textAlign: 'center', font: `500 22px ${SANS}`, color: C.inkDim, opacity: t >= T.gift ? 0.8 : 0}}>Illustrations of the formats — real ads to be added from Meta Ad Library</div>
    </AbsoluteFill>
  );
};
const Meter = ({t, at, label, to, x, y, color = NAVY}) => {
  const p = prog(t, at, 0.6, Easing.out(Easing.cubic));
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 380}}>
      <div style={{font: `700 26px ${SANS}`, color: C.inkDim}}>{label}</div>
      <div style={{marginTop: 12, height: 22, borderRadius: 11, background: C.line, overflow: 'hidden'}}><div style={{height: '100%', width: `${to * p * 100}%`, background: color, borderRadius: 11}}/></div>
    </div>
  );
};
const S_OPPORTUNITY = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Statement t={t} at={T.opportunity - 0.4} y={330} size={76} lines={['THE OPPORTUNITY']} hi={['OPPORTUNITY']} color={NAVY}/>
      <Card t={t} at={T.organic - 0.2} x={70} y={540} w={450} h={700}>
        <div style={{padding: 30, font: `800 34px ${SANS}`, color: NAVY}}>Organic</div>
        <Sticker t={t} at={T.organic} src={P('cut/planeface.png')} x={30} y={110} w={390} h={280} rot={-4}/>
        <Meter t={t} at={T.personality} label="Personality" to={0.95} x={35} y={480}/>
      </Card>
      <Card t={t} at={T.tested - 0.4} x={560} y={540} w={450} h={700}>
        <div style={{padding: 30, font: `800 34px ${SANS}`, color: NAVY}}>Paid</div>
        <div style={{position: 'absolute', left: 30, right: 30, top: 110, height: 290, borderRadius: 18, background: '#8EC5F7', display: 'grid', placeItems: 'center', font: `900 44px ${SANS}`, color: NAVY}}>Offer</div>
        <Meter t={t} at={T.tested} label="Personality" to={0.25} x={35} y={480}/>
      </Card>
      {t >= T.tested + 0.4 && <div style={{position: 'absolute', left: 470, top: 830, width: 140, height: 140, borderRadius: 70, background: YEL, border: `6px solid ${NAVY}`, display: 'grid', placeItems: 'center', font: `900 70px ${SANS}`, color: NAVY, transform: `scale(${pop(t, T.tested + 0.4)})`}}>→</div>}
      <Pill t={t} at={T.knownFor} x={540} y={1380} bg={YEL} color={NAVY} border={NAVY} size={40}>Lean into what Ryanair is known for</Pill>
    </AbsoluteFill>
  );
};
const S_CONCEPT1 = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Pill t={t} at={T.example - 0.3} x={540} y={400} bg={NAVY} color="white" border={NAVY} size={34}>Test 1 · Humour</Pill>
      <AdCard t={t} at={T.example} x={140} y={470} w={800} img={P('img/plane-landing.png')} headline={t >= T.arrives ? 'Ryanair doesn’t land. It arrives.' : 'Ryanair doesn’t land.'} headAt={T.land}
        sub={<>Barcelona, cheap.<br/><span style={{font: `500 24px ${SANS}`, color: C.inkDim}}>{t >= T.armrest ? 'Grip the armrest. Save the coffee.' : ' '}</span></>} subAt={T.barcelona2 - 0.2} ctaAt={T.book} cta="Book now"/>
      <Pill t={t} at={T.attention} x={330} y={1490} size={36} checkAt={T.attention}>Joke → attention</Pill>
      <Pill t={t} at={T.click} x={760} y={1490} size={36} checkAt={T.click}>Price → click</Pill>
    </AbsoluteFill>
  );
};
const BoardingPass = ({t, at}) => (
  <div style={{position: 'absolute', left: 300, top: 900, width: 680, height: 330, transform: `rotate(4deg)`, ...enter(t, at, 0.32, 40)}}>
    <div style={{width: '100%', height: '100%', borderRadius: 24, background: 'white', border: `2px solid ${C.edge}`, boxShadow: '0 22px 60px rgba(6,39,107,.18)', overflow: 'hidden', display: 'flex'}}>
      <div style={{width: 24, background: NAVY}}/>
      <div style={{flex: 1, padding: '28px 34px'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}><RyMark size={40}/><span style={{font: `800 26px ${SANS}`, color: NAVY, letterSpacing: 3}}>BOARDING PASS</span></div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 26, marginTop: 24}}>
          <span style={{font: `900 84px ${SANS}`, color: C.ink}}>DUB</span><span style={{font: `700 40px ${SANS}`, color: NAVY}}>→</span><span style={{font: `900 84px ${SANS}`, color: C.ink}}>BCN</span>
        </div>
        <div style={{marginTop: 10, font: `700 30px ${SANS}`, color: C.inkDim}}>FRIDAY · Seat 33F</div>
      </div>
      <div style={{width: 150, borderLeft: `3px dashed ${C.line}`, display: 'grid', placeItems: 'center', background: YEL}}><span style={{font: `900 34px ${SANS}`, color: NAVY, transform: 'rotate(-90deg)'}}>FRI</span></div>
    </div>
  </div>
);
const S_CONCEPT2 = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Pill t={t} at={T.another - 0.3} x={540} y={400} bg={NAVY} color="white" border={NAVY} size={34}>Test 2 · Self-aware</Pill>
      {t >= T.another + 0.4 && (
        <Card t={t} at={T.another + 0.4} x={90} y={500} w={700} h={360} style={{transform: 'rotate(-3deg)'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '26px 30px'}}>
            <div style={{width: 64, height: 64, borderRadius: 32, background: C.line}}/><div><div style={{font: `700 26px ${SANS}`}}>A customer</div><div style={{font: `500 20px ${SANS}`, color: C.inkDim}}>2h</div></div>
          </div>
          <div style={{padding: '0 30px', font: `800 48px/1.15 ${SANS}`, color: C.ink}}>“I’m <span style={{background: '#FDECEA', color: C.red, padding: '0 8px'}}>NEVER</span> flying Ryanair again.”</div>
        </Card>
      )}
      <BoardingPass t={t} at={T.anyway - 0.1}/>
      <Statement t={t} at={T.anyway} y={1290} size={66} lines={['Anyway, see you Friday.']} serifWords={['Friday.']} color={NAVY}/>
      <Pill t={t} at={T.cheeky} x={250} y={1480} size={34} checkAt={T.cheeky}>Cheeky</Pill>
      <Pill t={t} at={T.selfAware} x={540} y={1480} size={34} checkAt={T.selfAware}>Self-aware</Pill>
      <Pill t={t} at={T.line} x={840} y={1480} size={34} checkAt={T.line}>On brand</Pill>
    </AbsoluteFill>
  );
};
const S_BENEFIT = () => {
  const t = useT();
  const on = t >= T.benefit;
  return (
    <AbsoluteFill>
      <Card t={t} at={T.everyAdvert - 0.4} x={190} y={700} w={700} h={300}>
        <div style={{display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'space-around', font: `800 46px ${SANS}`}}>
          <span style={{color: on ? C.inkDim : NAVY}}>Joke</span>
          <div style={{width: 200, height: 100, borderRadius: 50, background: on ? NAVY : C.line, position: 'relative'}}>
            <div style={{position: 'absolute', top: 10, left: on ? 110 : 10, width: 80, height: 80, borderRadius: 40, background: on ? YEL : 'white', boxShadow: '0 4px 10px rgba(0,0,0,.2)'}}/>
          </div>
          <span style={{color: on ? NAVY : C.inkDim}}>Benefit</span>
        </div>
      </Card>
      <Statement t={t} at={T.everyAdvert - 0.2} y={480} size={64} lines={['NOT EVERY AD', 'IS A JOKE']} color={NAVY}/>
    </AbsoluteFill>
  );
};
const S_CONCEPT3 = () => {
  const t = useT();
  const photos = [[P('photos/03-2017-letreiro-do-mes-n-o-tapas-sarria-ga.jpg'), T.restaurants, 'Restaurants', 70, 1090, -4], [P('photos/01-park-g-ell-02.jpg'), T.experiences, 'Experiences', 560, 1060, 3],
    [P('photos/04-bar-beach-facilities.jpg'), T.beachBars, 'Beach bars', 90, 1420, 2], [P('photos/02-beach-barcelona-p1170713.jpg'), T.activities, 'Activities', 570, 1400, -3]];
  const shrink = prog(t, T.restaurants - 0.4, 0.4);
  return (
    <AbsoluteFill>
      <Pill t={t} at={T.spendLess - 0.4} x={540} y={400} bg={NAVY} color="white" border={NAVY} size={34}>Test 3 · Benefit</Pill>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${-shrink * 40}px) scale(${1 - shrink * 0.28})`, transformOrigin: '540px 470px'}}>
        <AdCard t={t} at={T.spendLess - 0.2} x={140} y={470} w={800} img={P('photos/02-beach-barcelona-p1170713.jpg')} headline={t >= T.more ? 'Spend less getting there. More when you arrive.' : 'Spend less getting there.'}
          headAt={T.spendLess} sub="Flights to Barcelona" cta="Book now" ctaAt={T.arrive}/>
      </div>
      {photos.map(([src, at, label, x, y, r], i) => <PhotoCard key={i} t={t} at={at} src={src} x={x} y={y} w={420} h={290} rot={r} label={label}/>)}
    </AbsoluteFill>
  );
};
const S_COMPARE = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Statement t={t} at={T.comparison - 0.2} y={760} size={110} lines={['COMPARISON', 'ADS']} hi={['ADS']} color={NAVY} out={T.same - 0.45}/>
      <Statement t={t} at={T.same - 0.3} y={380} size={64} lines={['SAME DESTINATION.', 'TWO EXPERIENCES.']} color={NAVY}/>
      <Card t={t} at={T.oneAirline - 0.2} x={70} y={640} w={450} h={680}>
        <div style={{padding: 34, font: `800 34px ${SANS}`, color: C.inkDim}}>Traditional airline</div>
        <div style={{padding: '0 34px', font: `italic 400 64px/1.05 ${SERIF}`, color: C.ink, ...enter(t, T.luxury3 - 0.1)}}>Sells you the luxury of getting there.</div>
      </Card>
      <Card t={t} at={T.ryanair3 - 0.2} x={560} y={640} w={450} h={680} style={{border: `4px solid ${NAVY}`}}>
        <div style={{padding: 34, display: 'flex', alignItems: 'center', gap: 12}}><RyMark size={46}/><span style={{font: `800 34px ${SANS}`, color: NAVY}}>Ryanair</span></div>
        <div style={{padding: '0 34px', font: `800 52px/1.1 ${SANS}`, color: C.ink, ...enter(t, T.ryanair3 + 0.2)}}>Gets you there.</div>
        {t >= T.enjoy - 0.6 && <div style={{margin: '24px 34px 0', ...enter(t, T.enjoy - 0.6)}}><span style={{background: YEL, color: NAVY, font: `900 44px/1.25 ${SANS}`, padding: '2px 10px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>+ more money to enjoy it</span></div>}
      </Card>
    </AbsoluteFill>
  );
};
const S_TEST = () => {
  const t = useT();
  const bars = [['Offer-led (current)', 0.45, T.existing], ['Humour', 0.6, T.existing + 0.25], ['Self-aware', 0.55, T.existing + 0.45], ['Benefit', 0.7, T.existing + 0.65]];
  return (
    <AbsoluteFill>
      <Card t={t} at={T.test - 0.3} x={90} y={480} w={900} h={760}>
        <div style={{padding: '34px 40px', display: 'flex', alignItems: 'center', gap: 14}}>
          <span style={{font: `800 36px ${SANS}`, color: NAVY}}>Creative test</span>
          <span style={{marginLeft: 'auto'}}><Chip color="white" bg={NAVY} style={{font: `800 24px ${SANS}`, padding: '8px 16px'}}>Metric: Bookings</Chip></span>
        </div>
        {bars.map(([lab, v, at], i) => (
          <div key={i} style={{padding: '14px 40px', opacity: t >= at ? 1 : 0}}>
            <div style={{font: `700 28px ${SANS}`, color: C.ink}}>{lab}</div>
            <div style={{marginTop: 10, height: 30, borderRadius: 15, background: C.line}}><div style={{height: '100%', borderRadius: 15, background: i ? NAVY : C.inkDim, width: `${v * prog(t, at, 0.6, Easing.out(Easing.cubic)) * 100}%`}}/></div>
          </div>
        ))}
        <div style={{position: 'absolute', left: 40, bottom: 26, font: `500 22px ${SANS}`, color: C.inkDim}}>Illustration — bars show the test set-up, not results</div>
      </Card>
      <Pill t={t} at={T.bookings} x={330} y={1370} bg={YEL} color={NAVY} border={NAVY} size={40} checkAt={T.bookings}>Bookings</Pill>
      <Pill t={t} at={T.likes} x={760} y={1370} size={40} strikeAt={T.likes + 0.2}>Likes &amp; comments</Pill>
    </AbsoluteFill>
  );
};
const S_SALES = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Pill t={t} at={T.laugh - 0.2} x={540} y={620} size={50} strikeAt={T.laugh + 0.4}>Make people laugh</Pill>
      {t >= T.sales - 0.5 && <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', font: `900 120px ${SANS}`, color: NAVY, ...enter(t, T.sales - 0.5)}}>↓</div>}
      <Statement t={t} at={T.sales - 0.6} y={930} size={96} lines={['ATTENTION', '→ SALES']} hi={['SALES']} color={NAVY}/>
    </AbsoluteFill>
  );
};
const S_FLIP = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      {['Hidden fees', 'Tight legroom', 'Rough landings'].map((s, i) => (
        <Pill key={i} t={t} at={T.suddenly + i * 0.2} x={540} y={600 + i * 170} size={50} checkAt={T.reasonChoose + i * 0.12}>{t >= T.reasonChoose + i * 0.12 ? ['Lower fares', 'More to spend there', 'You arrive. Fast.'][i] : s}</Pill>
      ))}
      <Statement t={t} at={T.reasonChoose + 0.5} y={1150} size={60} lines={['COMPLAINTS → REASONS']} color={NAVY}/>
    </AbsoluteFill>
  );
};
const S_LEGROOM = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Glow x={540} y={900} r={640} a={0.4} color={YEL}/>
      <Statement t={t} at={T.nobody - 0.2} y={420} size={86} lines={['NOBODY BOOKS', 'RYANAIR FOR THE', 'LEGROOM.']} hi={['LEGROOM.']} dark/>
      <PhotoCard t={t} at={T.going - 0.3} src={P('photos/02-beach-barcelona-p1170713.jpg')} x={140} y={900} w={800} h={560} rot={-2} label="They book it for where they’re going"/>
    </AbsoluteFill>
  );
};
const S_CLOSE = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Glow x={540} y={880} r={640} a={0.14}/>
      <Tile t={t} at={T.exactly - 0.2} x={540} y={560} size={240}><RyMark size={160}/></Tile>
      <Statement t={t} at={T.leanInto - 0.2} y={790} size={96} lines={['THAT’S WHAT', 'I’D LEAN INTO.']} hi={['LEAN']} color={NAVY}/>
      <Sticker t={t} at={T.leanInto} src={P('cut/plane-landing.png')} x={60} y={1150} w={960} h={410} rot={-6} drift={-14}/>
    </AbsoluteFill>
  );
};
const S_OUTRO = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Glow x={540} y={900} r={640} a={0.16 * prog(t, OUTRO, 0.4)}/>
      <FollowOutro t={t} T={T_FOL}/>
      <Actor t={t} appear={T_FOL.at + 0.04} size={210} badge={1} ring={NAVY} boil={0.4} trail={false} boops={[T_FOL.click + 0.04, T_FOL.handle]} path={[{t: 0, x: 540, y: 700}]}
        states={[{from: T_FOL.at, to: T_FOL.click, look: [540, 1170]}, {from: T_FOL.click, to: T_FOL.handle + 0.5, mood: 'happy'}, {from: T_FOL.handle + 0.5, to: END, look: [540, 1450]}]}/>
    </AbsoluteFill>
  );
};

const SCENES = [
  {from: 0, theme: 'white', Comp: S_HOOK},
  {from: T.founded - 0.4, theme: 'white', enter: 'swap', Comp: S_1984},
  {from: T.oneMan - 0.8, theme: 'white', enter: 'swap', Comp: S_OLEARY},
  {from: T.nineties - 0.4, theme: 'white', enter: 'swap', Comp: S_SOUTHWEST},
  {from: T.simple - 0.5, theme: 'white', enter: 'swap', Comp: S_IDEA},
  {from: T.boy - 0.3, theme: 'white', enter: 'swap', Comp: S_SERIOUS},
  {from: T.bag - 0.6, theme: 'white', enter: 'swap', Comp: S_PAY},
  {from: T.toilet - 0.5, theme: 'white', enter: 'swap', Comp: S_TOILET},
  {from: T.headlines - 0.5, theme: 'white', enter: 'swap', Comp: S_HEADLINES},
  {from: T.mostBrands - 0.5, theme: 'white', enter: 'swap', Comp: S_EXPECT},
  {from: T.social - 0.4, theme: 'dark', enter: 'sphere', Comp: S_UNHINGED},
  {from: T.mostCompanies - 0.4, theme: 'white', enter: 'bloom', Comp: S_MEME},
  {from: T.complain - 0.6, theme: 'white', enter: 'swap', Comp: S_COMPLAIN},
  {from: T.knows - 0.5, theme: 'white', enter: 'swap', Comp: S_LEANS},
  {from: T.proposition - 0.5, theme: 'white', enter: 'swap', Comp: S_PROPOSITION},
  {from: T.paidAdvertising - 0.9, theme: 'dark', enter: 'sphere', Comp: S_PAIDTITLE},
  {from: T.creatives - 0.5, theme: 'white', enter: 'bloom', Comp: S_CURRENT},
  {from: T.opportunity - 0.6, theme: 'white', enter: 'swap', Comp: S_OPPORTUNITY},
  {from: T.example - 0.6, theme: 'white', enter: 'swap', Comp: S_CONCEPT1},
  {from: T.another - 0.5, theme: 'white', enter: 'swap', Comp: S_CONCEPT2},
  {from: T.everyAdvert - 0.6, theme: 'white', enter: 'swap', Comp: S_BENEFIT},
  {from: T.spendLess - 0.6, theme: 'white', enter: 'swap', Comp: S_CONCEPT3},
  {from: T.comparison - 0.4, theme: 'white', enter: 'swap', Comp: S_COMPARE},
  {from: T.test - 0.5, theme: 'white', enter: 'swap', Comp: S_TEST},
  {from: T.point - 0.4, theme: 'white', enter: 'swap', Comp: S_SALES},
  {from: T.suddenly - 0.4, theme: 'white', enter: 'swap', Comp: S_FLIP},
  {from: T.nobody - 0.5, theme: 'dark', enter: 'sphere', Comp: S_LEGROOM},
  {from: T.exactly - 0.6, theme: 'white', enter: 'bloom', Comp: S_CLOSE},
  {from: OUTRO, theme: 'white', enter: 'swap', Comp: S_OUTRO},
];

const CUES = [
  ...stageCues(SCENES),
  c('pop_3', T.ryanair0 - 0.1), c('pop_2', T.ireland), ...ticks(T.y1984 - 0.1, T.y1984 + 0.6, 10, 'out', 'tick_a', 0.4),
  c('pop_3', T.michael), c('success', T.genius, 0.6), c('pop_2', T.southwest),
  c('strike', T.luxury + 0.35), c('strike', T.fancy + 0.35), c('success', T.cheaply, 0.6), c('pop_4', T.boy),
  c('strike', T.pay1), c('strike', T.pay2), c('strike', T.pay3), c('pop_3', T.convinced - 0.2), c('pop_2', T.y2009), c('alert', T.stunt, 0.6),
  c('whoosh_soft', T.headlines - 0.2, 0.6), c('whoosh_soft', T.headlines + 0.25, 0.6), c('whoosh_soft', T.airlineToilet - 0.1, 0.6),
  c('click', T.lower), c('pop_1', T.roast), c('pop_2', T.controversial), c('pop_3', T.negative), c('success', T.entertainment, 0.6),
  c('alert', T.emergency, 0.5), c('pop_4', T.meme - 0.3), c('whoosh_soft', T.barcelona1 - 0.3, 0.7), c('toggle', T.leans), c('strike', T.leans + 0.6),
  c('strike', T.luxury2), c('pop_3', T.fortune), c('pop_2', T.facebook), c('pop_3', T.instagram), c('success', T.clear, 0.4), c('success', T.functional, 0.4), c('success', T.communicate, 0.4),
  c('pop_2', T.land), c('pop_3', T.arrives), c('pop_4', T.book), c('success', T.attention, 0.4), c('success', T.click, 0.5),
  c('pop_2', T.never), c('whoosh_soft', T.anyway - 0.1, 0.7), c('toggle', T.benefit), c('pop_3', T.more),
  c('pop_1', T.restaurants), c('pop_2', T.experiences), c('pop_3', T.beachBars), c('pop_4', T.activities),
  c('pop_2', T.oneAirline), c('pop_3', T.ryanair3), c('success', T.enjoy, 0.5), c('success', T.bookings, 0.5), c('strike', T.likes + 0.2),
  c('strike', T.laugh + 0.4), c('success', T.sales, 0.6), c('toggle', T.reasonChoose), c('pop_4', T.going), c('pop_3', T.exactly),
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
