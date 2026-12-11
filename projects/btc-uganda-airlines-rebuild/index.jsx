// Beyond the Clicks · Uganda Airlines, Part 2 of 2: "the rebuild" (what I'd change).
// Voice: ElevenLabs "Innocent British" (eleven_v4, mood tags), dead-air cut. Every cue time comes from words.json.
// Emirates' US$6.6 bn profit: Emirates Group annual results 2025-26 (SOURCES.md). "Straight Home" and its ad are my concept,
// labelled CONCEPT · NOT A REAL AD. The dinner image is AI-generated (SOURCES.md). Ends on the share line (no follow outro).
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Audio, Img, staticFile, Easing} from 'remotion';
import {useT, prog, lerp, enter, clamp, Stage, Captions} from '../../kit/kit.jsx';
import {SoundLayer, MUSIC, c, ticks, typing, stageCues} from '../../kit/audio.jsx';
import {Shine} from '../../kit/premium.jsx';
import {INK, RED, GOLD, MINT, GREY, spr, SOFT, BOUNCY, shake, typed, cueFinder, Logo, Tail, Mask, Check, Cross, Plane, FloorShadow, Stamp, Tag, Strike, FlagStrip, ConceptTag,
  C, SANS, SERIF, MONO, hexA} from '../btc-uganda-airlines-takedown/ua-kit.jsx';
import {CAPS} from './caps.js';
import WORDS from './words.json';
import META from './meta.json';

const {q, endOf} = cueFinder(WORDS);
const T = {};
T.ua0 = q('Uganda'); T.heres = q('here'); T.change = q('change'); T.changeEnd = endOf(T.change);
T.youre = q('You'); T.lux = q('outlux', 'out'); T.em1 = q('Emirates'); T.mkt = q('outmark', 'out'); T.them = q('them');
T.em2 = q('Emirates'); T.made = q('made'); T.six = q('6', 'six'); T.billion = q('billion'); T.profit = q('profit'); T.year = q('year'); T.profit2 = q('profit');
T.crane = q('crane'); T.winning = q('winning'); T.fight = q('fight');
T.andD = q('And'); T.need = q('need');
T.one = q('One'); T.stop1 = q('stop'); T.national = q('national'); T.pride = q('pride'); T.prideEnd = endOf(T.pride); T.every = q('Every'); T.flag = q('flag');
T.two = q('Two'); T.sell = q('sell'); T.nobody = q('nobody'); T.can = q('can'); T.canEnd = endOf(T.can); T.nonstop = q('non'); T.less = q('Less'); T.more = q('more'); T.living = q('living');
T.three = q('Three'); T.stop3 = q('stop'); T.everyone = q('everyone'); T.everyoneEnd = endOf(T.everyone);
T.ugandans = q('Ugandans'); T.home = q('home'); T.business = q('Business'); T.time = q('time'); T.tourists = q('Tourists'); T.uganda = q('Uganda');
T.four = q('Four'); T.give = q('give'); T.london = q('London'); T.campaign = q('campaign'); T.straight = q('Straight'); T.home2 = q('home');
T.picture = q('Picture'); T.mum = q('mum'); T.kampala = q('Kampala'); T.setting = q('setting'); T.table = q('table'); T.son = q('son'); T.stuck = q('stuck'); T.connecting = q('connecting'); T.airport = q('airport');
T.skip = q('Skip'); T.stopover = q('stopover'); T.notW = q('not'); T.moments = q('moments'); T.matter = q('matter'); T.matterEnd = endOf(T.matter);
T.share = q('Share'); T.someone = q('someone'); T.ua9 = q('Uganda'); T.airlinesEnd = endOf(q('Airlines'));

const VOICE_END = META.duration;
const END = VOICE_END + 1.1;
const SH = {fight: T.youre - 0.15, one: T.one - 0.12, two: T.two - 0.12, three: T.three - 0.12, four: T.four - 0.12, story: T.picture - 0.1, ad: T.skip - 0.15, share: T.share - 0.2};
const IMG = {
  dinner: 'projects/uganda-airlines-10/hero/ai-home-dinner.png',
  rolex: 'projects/uganda-airlines-01/photos/02-changing-the-rolex-egg-1.jpg',
  gatwick: 'projects/uganda-airlines-01/photos/04-parked-aircraft-at-london-gatwick-airpor.jpg',
  gorilla: 'projects/uganda-airlines-10/hero/gorila-de-monta-a-gorilla-beringei-berin-1.jpg',
};
const FLAG = (k) => `projects/btc-uganda-airlines-takedown/img/flag-${k}.svg`;

// "CHANGE n / 4" chip at the top of each chapter
const Chip = ({t, at, n, dark}) => (
  <div style={{position: 'absolute', left: 90, top: 470, display: 'flex', alignItems: 'center', gap: 16, ...enter(t, at, 0.3)}}>
    <div style={{width: 84, height: 84, borderRadius: 42, background: GOLD, border: `6px solid ${dark ? 'white' : INK}`, display: 'grid', placeItems: 'center', font: `900 46px ${SANS}`, color: INK,
      transform: `scale(${spr(t, at, BOUNCY)})`}}>{n}</div>
    <div style={{font: `800 26px ${MONO}`, color: dark ? 'rgba(255,255,255,.8)' : INK, letterSpacing: 4}}>CHANGE {n} / 4</div>
  </div>
);

// ---------- 0 · "here's what I'd change": four slots ----------
const S_INTRO = () => {
  const t = useT();
  const inS = spr(t, 0.02, SOFT);
  return (
    <AbsoluteFill>
      <FloorShadow x={540} y={1500} w={860} a={0.2 * inS}/>
      <div style={{position: 'absolute', left: 90, top: 560, width: 900, height: 900, transform: `translateY(${(1 - inS) * 500}px)`, opacity: clamp(inS * 2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 44, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.2)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0}}><FlagStrip w={900} h={30}/></div>
          <div style={{position: 'absolute', left: 50, top: 80}}><Logo w={480}/></div>
          <div style={{position: 'absolute', left: 50, top: 230, minHeight: 90, font: `italic 400 92px/1 ${SERIF}`, color: INK}}>{typed(t, T.heres - 0.05, T.changeEnd, 'Here\'s what I\'d change.')}</div>
          {[1, 2, 3, 4].map((n, k) => {
            const s = spr(t, T.change - 0.1 + k * 0.09, BOUNCY);
            return (
              <div key={n} style={{position: 'absolute', left: 50, right: 50, top: 380 + k * 120, display: 'flex', alignItems: 'center', gap: 24, transform: `translateX(${(1 - s) * -300}px)`, opacity: clamp(s * 2)}}>
                <div style={{width: 84, height: 84, borderRadius: 42, background: GOLD, border: `5px solid ${INK}`, display: 'grid', placeItems: 'center', font: `900 44px ${SANS}`, color: INK, flex: 'none'}}>{n}</div>
                <div style={{flex: 1, height: 64, borderRadius: 18, border: `4px dashed ${hexA(INK, 0.3)}`, background: hexA(INK, 0.03)}}/>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 1 · the fight the Crane can't win ----------
const S_FIGHT = () => {
  const t = useT();
  const em = spr(t, T.em1 - 0.12, BOUNCY);
  const cr = spr(t, SH.fight + 0.05, BOUNCY);
  const grow = spr(t, T.profit2 - 0.05, BOUNCY);
  const count = prog(t, T.six - 0.05, T.billion + 0.5 - T.six, Easing.out(Easing.cubic));
  const tagsOut = prog(t, T.crane - 0.2, 0.25);
  const slide = prog(t, T.fight - 0.1, 0.5, Easing.in(Easing.cubic));
  const back = spr(t, T.andD - 0.1, SOFT);
  const dimEm = prog(t, T.andD - 0.1, 0.35);
  const [sx, sy] = shake(t, [T.profit2 + 0.05], 14);
  const wob = t >= T.crane && t < T.fight ? Math.sin((t - T.crane) * 22) * 4 : 0;
  // the Crane: small, in the corner → slides off → comes back centre stage
  const crX = t < T.andD - 0.1 ? 720 + slide * 600 : lerp(1300, 400, back);
  const crY = t < T.andD - 0.1 ? 960 : 1060;
  const crS = t < T.andD - 0.1 ? 1 : lerp(1, 1.5, back);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      {/* Emirates: the giant */}
      <div style={{position: 'absolute', left: 70, top: 540, width: 620, height: 820, transform: `scale(${lerp(0.6, 1, em) * lerp(1, 1.05, grow) * lerp(1, 0.86, dimEm)})`, transformOrigin: '30% 40%',
        opacity: clamp(em * 2) * lerp(1, 0.15, dimEm), filter: dimEm > 0 ? `grayscale(${dimEm})` : undefined}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 44, overflow: 'hidden', background: 'linear-gradient(165deg, #D71921, #6E0B10)', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.3)'}}>
          <div style={{position: 'absolute', left: 40, right: 40, top: 40, height: 230, borderRadius: 30, background: 'white', display: 'grid', placeItems: 'center'}}><Mask src="logos/emirates.svg" size={170} color="#D71921"/></div>
          <div style={{position: 'absolute', left: 44, top: 300, font: `800 24px ${MONO}`, color: 'rgba(255,255,255,.85)', letterSpacing: 3}}>EMIRATES GROUP</div>
          {t >= T.six - 0.05 && <div style={{position: 'absolute', left: 40, right: 40, top: 360, borderRadius: 30, background: 'white', padding: '24px 30px', ...enter(t, T.six - 0.05, 0.2, 30)}}>
            <div style={{font: `800 22px ${MONO}`, color: GREY, letterSpacing: 3}}>PROFIT · 2025-26</div>
            <div style={{font: `900 150px/1 ${SANS}`, color: INK, letterSpacing: -6, marginTop: 6}}>${(6.6 * count).toFixed(1)}<span style={{fontSize: 70, letterSpacing: -2}}> BN</span></div>
          </div>}
          <div style={{position: 'absolute', left: 44, bottom: 30, font: `600 16px ${MONO}`, color: 'rgba(255,255,255,.7)'}}>Source: Emirates Group annual results</div>
          <Shine t={t} at={T.em1} period={3} strength={0.2} radius={40}/>
        </div>
        <Stamp t={t} at={T.profit2 - 0.05} x={330} y={720} text="PROFIT!" color={MINT} rot={-8} size={96} until={T.crane - 0.1}/>
      </div>
      {/* the Crane */}
      {t >= SH.fight + 0.05 && (
        <div style={{position: 'absolute', left: crX, top: crY, width: 280, height: 320, transform: `scale(${cr * crS}) rotate(${wob + slide * 30 * (t < T.andD - 0.1 ? 1 : 0)}deg)`, transformOrigin: '50% 100%'}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 34, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 24px 50px rgba(19,23,24,.25)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16}}>
            <Tail h={150}/>
            <div style={{font: `900 28px/1.05 ${SANS}`, color: INK, textAlign: 'center'}}>Uganda<br/>Airlines</div>
          </div>
          {t >= T.need - 0.1 && <div style={{position: 'absolute', left: 140, top: 340, transform: `translateX(-50%) rotate(-3deg) scale(${spr(t, T.need - 0.1, BOUNCY) / crS})`, transformOrigin: '50% 0%', padding: '12px 26px', borderRadius: 18,
            background: GOLD, border: `5px solid ${INK}`, font: `italic 400 52px ${SERIF}`, color: INK, whiteSpace: 'nowrap', boxShadow: '0 16px 34px rgba(19,23,24,.3)'}}>You don't need to.</div>}
        </div>
      )}
      {/* can't out-luxury, can't out-market */}
      {[[T.lux, 'Out-luxury them'], [T.mkt, 'Out-market them']].map(([at, txt], k) => t >= at - 0.1 && (
        <div key={k} style={{position: 'absolute', left: 90 + k * 40, top: 1400 + k * 100, display: 'flex', alignItems: 'center', gap: 14, padding: '12px 26px', borderRadius: 20, background: 'white', border: `5px solid ${INK}`,
          boxShadow: '0 16px 34px rgba(19,23,24,.2)', transform: `rotate(${k ? 2 : -2}deg) scale(${spr(t, at - 0.1, BOUNCY)})`, opacity: 1 - tagsOut, whiteSpace: 'nowrap'}}>
          <span style={{position: 'relative', font: `900 44px ${SANS}`, color: INK}}>{txt}<Strike p={prog(t, at + 0.35, 0.25)} h={9}/></span><Cross size={52}/>
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ---------- 2 · change 1: stop selling national pride. Every airline has a flag ----------
const FLAGS = [
  {k: 'uganda', logo: <Tail h={60}/>, name: 'Uganda Airlines'},
  {k: 'uae', logo: <Mask src="logos/emirates.svg" size={60} color="#D71921"/>, name: 'Emirates'},
  {k: 'qatar', logo: <Mask src="logos/qatarairways.svg" size={60} w={92} color="#5C0632"/>, name: 'Qatar Airways'},
  {k: 'ethiopia', logo: <Img src={staticFile('logos/ethiopian-airlines.svg')} style={{width: 110, height: 50, objectFit: 'contain'}}/>, name: 'Ethiopian'},
];
const S_ONE = () => {
  const t = useT();
  const s = spr(t, T.stop1 - 0.15, SOFT);
  const [sx, sy] = shake(t, [T.prideEnd], 10);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <Chip t={t} at={SH.one + 0.05} n={1}/>
      <div style={{position: 'absolute', left: 90, top: 600, width: 900, height: 400, transform: `translateY(${(1 - s) * 600}px)`, opacity: clamp(s * 2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 44, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.2)', padding: '40px 50px', boxSizing: 'border-box'}}>
          <div style={{font: `800 24px ${MONO}`, color: GREY, letterSpacing: 3}}>STOP SELLING</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 30, marginTop: 30}}>
            <div style={{width: 180, height: 120, borderRadius: 16, overflow: 'hidden', border: `5px solid ${INK}`, flex: 'none', transform: `scale(${spr(t, T.national - 0.1, BOUNCY)})`}}>
              <Img src={staticFile(FLAG('uganda'))} style={{width: '100%', height: '100%', objectFit: 'cover'}}/></div>
            <div style={{position: 'relative', font: `italic 400 92px/1 ${SERIF}`, color: INK, whiteSpace: 'nowrap'}}>{typed(t, T.national - 0.05, T.prideEnd, 'National pride')}<Strike p={prog(t, T.prideEnd - 0.1, 0.3)} h={14}/></div>
          </div>
        </div>
      </div>
      {/* every airline has a flag */}
      <div style={{position: 'absolute', left: 90, top: 1080, width: 900, display: 'flex', justifyContent: 'space-between'}}>
        {FLAGS.map((f, k) => {
          const fs = spr(t, T.every - 0.1 + k * 0.12, BOUNCY);
          return (
            <div key={f.k} style={{width: 205, transform: `translateY(${(1 - fs) * 300}px) rotate(${(k - 1.5) * 3}deg)`, opacity: clamp(fs * 2)}}>
              <div style={{height: 136, borderRadius: 16, overflow: 'hidden', border: `5px solid ${INK}`, boxShadow: '0 16px 30px rgba(19,23,24,.2)'}}>
                <Img src={staticFile(FLAG(f.k))} style={{width: '100%', height: '100%', objectFit: 'cover'}}/></div>
              <div style={{marginTop: 14, height: 100, borderRadius: 18, background: 'white', border: `4px solid ${C.edge}`, display: 'grid', placeItems: 'center'}}>{f.logo}</div>
            </div>
          );
        })}
      </div>
      <Tag t={t} at={T.flag - 0.05} x={250} y={1440} rot={-3} bg={GOLD} size={44}>Not a reason to book</Tag>
    </AbsoluteFill>
  );
};

// ---------- 3 · change 2 (dark): sell the nonstop. Less travelling, more living ----------
const S_TWO = () => {
  const t = useT();
  const n = spr(t, T.nonstop - 0.1, BOUNCY), b = spr(t, T.less - 0.08, BOUNCY), d = spr(t, T.more - 0.08, BOUNCY);
  return (
    <AbsoluteFill>
      <Chip t={t} at={SH.two + 0.05} n={2} dark/>
      <div style={{position: 'absolute', left: 90, right: 90, top: 600, minHeight: 160, font: `italic 400 76px/1.02 ${SERIF}`, color: 'white'}}>{typed(t, T.sell - 0.05, T.canEnd, 'Sell what nobody else on the route can.')}</div>
      {t >= T.nonstop - 0.1 && <div style={{position: 'absolute', left: 540, top: 880, transform: `translate(-50%, 0) rotate(-3deg) scale(${lerp(1.8, 1, n)})`, opacity: clamp(n * 3), display: 'flex', alignItems: 'center', gap: 22, padding: '14px 44px', borderRadius: 999,
        background: RED, border: '7px solid white', font: `900 96px ${SANS}`, color: 'white', letterSpacing: -3, whiteSpace: 'nowrap'}}>Nonstop <Plane size={76} rot={90} color="white"/></div>}
      {t >= T.less - 0.08 && <div style={{position: 'absolute', left: 0, right: 0, top: 1090, textAlign: 'center', transform: `scale(${lerp(1.5, 1, b)})`, opacity: clamp(b * 2)}}>
        <span style={{font: `900 110px/1 ${SANS}`, color: 'white', letterSpacing: -4}}>Less travelling.</span></div>}
      {t >= T.more - 0.08 && <div style={{position: 'absolute', left: 0, right: 0, top: 1240, textAlign: 'center', transform: `scale(${lerp(1.8, 1, d)}) rotate(-2deg)`, opacity: clamp(d * 2)}}>
        <span style={{display: 'inline-block', padding: '6px 40px 18px', borderRadius: 30, background: GOLD, font: `italic 400 150px/1 ${SERIF}`, color: INK}}>More living.</span></div>}
    </AbsoluteFill>
  );
};

// ---------- 4 · change 3: stop talking to everyone. Three audiences, three wants ----------
const AUD = [
  {k: 'ugandans', want: 'home', img: IMG.rolex, pos: '50% 50%', name: 'Ugandans abroad', reason: 'Home', bg: GOLD},
  {k: 'business', want: 'time', img: IMG.gatwick, pos: '50% 50%', name: 'Business travellers', reason: 'Time', bg: '#FFE3E4'},
  {k: 'tourists', want: 'uganda', img: IMG.gorilla, pos: '50% 35%', name: 'Tourists', reason: 'Uganda', bg: '#E3F4EA'},
];
const S_AUD = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Chip t={t} at={SH.three + 0.05} n={3}/>
      {t >= T.everyone - 0.1 && <div style={{position: 'absolute', right: 90, top: 478, padding: '8px 26px', borderRadius: 999, background: 'white', border: `5px solid ${INK}`, transform: `rotate(3deg) scale(${spr(t, T.everyone - 0.1, BOUNCY)})`}}>
        <span style={{position: 'relative', font: `900 48px ${SANS}`, color: INK}}>Everyone<Strike p={prog(t, T.everyoneEnd, 0.25)} h={10}/></span></div>}
      {AUD.map((a, i) => {
        const s = spr(t, T[a.k] - 0.12, BOUNCY);
        const rAt = T[a.want] - 0.08;
        const r = spr(t, rAt, BOUNCY);
        const y = 600 + i * 345;
        return (
          <div key={a.k} style={{position: 'absolute', left: 90, top: y, width: 900, height: 315, transform: `translateX(${(1 - s) * (i % 2 ? 900 : -900)}px) rotate(${(i - 1) * 1.5}deg)`, opacity: clamp(s * 2)}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 36, overflow: 'hidden', border: `6px solid ${INK}`, background: 'white', boxShadow: '0 30px 60px rgba(19,23,24,.2)', display: 'flex'}}>
              <div style={{width: 400, height: '100%', position: 'relative', flex: 'none', overflow: 'hidden'}}>
                <Img src={staticFile(a.img)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: a.pos, transform: `scale(${1.12 - 0.06 * prog(t, T[a.k], 4)})`}}/>
              </div>
              <div style={{flex: 1, padding: '30px 30px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderLeft: `5px solid ${INK}`}}>
                <div>
                  <div style={{font: `800 20px ${MONO}`, color: GREY, letterSpacing: 3}}>AUDIENCE {i + 1}</div>
                  <div style={{font: `900 46px/1.02 ${SANS}`, color: INK, letterSpacing: -1.5, marginTop: 8}}>{a.name}</div>
                </div>
                {t >= rAt && <div style={{alignSelf: 'flex-start', padding: '10px 22px', borderRadius: 16, background: a.bg, border: `4px solid ${INK}`, transform: `scale(${r}) rotate(-3deg)`}}>
                  <div style={{font: `800 14px ${MONO}`, color: INK, letterSpacing: 2}}>WANTS</div>
                  <div style={{font: `900 44px ${SANS}`, color: INK}}>{a.reason}</div>
                </div>}
              </div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- 5 · change 4: the London campaign: Straight Home ----------
const S_CAMP = () => {
  const t = useT();
  const s = spr(t, SH.four + 0.05, SOFT);
  const h = spr(t, T.straight - 0.08, BOUNCY);
  const route = prog(t, T.straight, 0.9, Easing.inOut(Easing.cubic));
  const [sx, sy] = shake(t, [T.home2], 10);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <Chip t={t} at={SH.four + 0.05} n={4}/>
      <FloorShadow x={540} y={1530} w={880} a={0.22 * s}/>
      <div style={{position: 'absolute', left: 90, top: 580, width: 900, height: 900, transform: `translateY(${(1 - s) * 600}px) scale(${lerp(0.85, 1, s)})`, opacity: clamp(s * 2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 44, overflow: 'hidden', background: RED, border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.3)'}}>
          <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 30% 20%, ${hexA('#FFFFFF', 0.18)}, transparent 60%)`}}/>
          <div style={{position: 'absolute', left: 56, top: 70, font: `800 26px ${MONO}`, color: 'rgba(255,255,255,.85)', letterSpacing: 4}}>LONDON GATWICK → ENTEBBE</div>
          {t >= T.straight - 0.08 && <div style={{position: 'absolute', left: 50, top: 170, transform: `scale(${lerp(1.4, 1, h)})`, transformOrigin: 'left center', opacity: clamp(h * 2)}}>
            <div style={{font: `900 170px/0.9 ${SANS}`, color: 'white', letterSpacing: -8}}>Straight</div>
            <div style={{font: `italic 400 210px/0.9 ${SERIF}`, color: GOLD}}>{t >= T.home2 - 0.05 ? 'Home.' : ''}</div>
          </div>}
          {/* the line: one stroke, no stops */}
          <svg width="800" height="140" style={{position: 'absolute', left: 50, top: 640}}>
            <circle cx="30" cy="70" r="18" fill="white"/>
            <line x1="30" y1="70" x2={30 + route * 720} y2="70" stroke="white" strokeWidth="10" strokeLinecap="round"/>
            <circle cx="750" cy="70" r="24" fill={GOLD} stroke={INK} strokeWidth="6" opacity={route > 0.95 ? 1 : 0.3}/>
          </svg>
          <div style={{position: 'absolute', left: 50 + 30 + route * 690, top: 680, transform: 'translate(-50%, -50%)'}}><Plane size={64} rot={90} color="white"/></div>
          <div style={{position: 'absolute', left: 56, bottom: 46, font: `800 22px ${MONO}`, color: 'white', letterSpacing: 2}}>LGW</div>
          <div style={{position: 'absolute', right: 70, bottom: 46, font: `800 22px ${MONO}`, color: 'white', letterSpacing: 2}}>EBB</div>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 46, textAlign: 'center', font: `800 22px ${MONO}`, color: 'rgba(255,255,255,.85)', letterSpacing: 4}}>0 STOPS</div>
          <ConceptTag style={{right: 36, top: 30}}/>
          <Shine t={t} at={T.straight} period={2.8} strength={0.22} radius={40}/>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 6 · picture the ad: mum's table in Kampala vs a connecting airport ----------
const BOARD = [
  ['18:05', 'ACCRA', 'BOARDING', MINT], ['18:20', 'NAIROBI', 'ON TIME', '#C9D1DC'], ['18:40', 'ENTEBBE', 'DELAYED', RED], ['19:10', 'LAGOS', 'ON TIME', '#C9D1DC'],
];
const S_STORY = () => {
  const t = useT();
  const top = spr(t, T.mum - 0.15, SOFT);
  const bot = spr(t, T.son - 0.3, SOFT);
  const clockMin = Math.floor(lerp(40, 58, prog(t, T.setting, 3, Easing.linear)));
  const blink = Math.floor(t * 3) % 2 === 0;
  return (
    <AbsoluteFill>
      {t < T.mum - 0.1 && <div style={{position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', font: `italic 400 150px ${SERIF}`, color: INK, ...enter(t, T.picture - 0.1, 0.3)}}>Picture the ad.</div>}
      {/* Kampala: a seat waiting */}
      <div style={{position: 'absolute', left: 90, top: 470, width: 900, height: 620, transform: `translateY(${(1 - top) * -700}px)`, opacity: clamp(top * 2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 40, overflow: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 30px 70px rgba(19,23,24,.25)'}}>
          <Img src={staticFile(IMG.dinner)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 62%', transform: `scale(${1.1 - 0.06 * prog(t, T.mum, 5)})`}}/>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,.35), rgba(0,0,0,0) 35%, rgba(0,0,0,0) 70%, rgba(0,0,0,.35))'}}/>
          <div style={{position: 'absolute', left: 26, top: 22, padding: '8px 16px', borderRadius: 999, background: 'rgba(19,23,24,.7)', font: `800 22px ${MONO}`, color: 'white', letterSpacing: 3}}>KAMPALA</div>
          <div style={{position: 'absolute', right: 26, top: 18, padding: '6px 18px', borderRadius: 16, background: 'white', border: `4px solid ${INK}`, font: `900 44px ${MONO}`, color: INK}}>19:{String(clockMin).padStart(2, '0')}</div>
          <div style={{position: 'absolute', right: 14, bottom: 10, font: `600 14px ${MONO}`, color: 'rgba(255,255,255,.75)'}}>AI-generated illustration</div>
        </div>
        {t >= T.son - 0.1 && <div style={{position: 'absolute', left: 560, top: 380, transform: `rotate(4deg) scale(${spr(t, T.son - 0.1, BOUNCY)})`, padding: '10px 22px', borderRadius: 16, background: GOLD, border: `5px solid ${INK}`, font: `900 34px ${SANS}`, color: INK, whiteSpace: 'nowrap',
          boxShadow: '0 14px 30px rgba(0,0,0,.3)'}}>His seat. Still empty.</div>}
        {t >= T.table - 0.1 && <div style={{position: 'absolute', left: 30, bottom: 30, transform: `rotate(-3deg) scale(${spr(t, T.table - 0.1, BOUNCY)})`, padding: '10px 22px', borderRadius: 16, background: 'white', border: `5px solid ${INK}`, font: `900 34px ${SANS}`, color: INK}}>Mum's waiting</div>}
      </div>
      {/* the connecting airport */}
      <div style={{position: 'absolute', left: 90, top: 1130, width: 900, height: 520, transform: `translateY(${(1 - bot) * 800}px)`, opacity: clamp(bot * 2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 40, overflow: 'hidden', background: '#0E1114', border: `6px solid ${INK}`, boxShadow: '0 30px 70px rgba(19,23,24,.3)', padding: '26px 32px', boxSizing: 'border-box'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', font: `800 22px ${MONO}`, color: GOLD, letterSpacing: 3}}><span>CONNECTING AIRPORT · DEPARTURES</span><span>19:{String(clockMin).padStart(2, '0')}</span></div>
          {BOARD.map(([tm, city, st, col], k) => {
            const on = t >= T.son - 0.2 + k * 0.08;
            const hl = city === 'ENTEBBE';
            return (
              <div key={city} style={{display: 'flex', alignItems: 'center', gap: 28, marginTop: 18, padding: '14px 18px', borderRadius: 14, background: hl ? hexA(RED, 0.18) : 'rgba(255,255,255,.05)', opacity: on ? 1 : 0,
                border: hl ? `3px solid ${RED}` : '3px solid transparent'}}>
                <div style={{font: `700 34px ${MONO}`, color: '#E9EDF2', width: 120}}>{tm}</div>
                <div style={{font: `800 38px ${MONO}`, color: '#E9EDF2', flex: 1, letterSpacing: 2}}>{city}</div>
                <div style={{font: `800 30px ${MONO}`, color: col, opacity: hl && !blink && t >= T.stuck ? 0.25 : 1}}>{st}</div>
              </div>
            );
          })}
        </div>
        {t >= T.connecting - 0.05 && <div style={{position: 'absolute', right: -10, top: 530, width: 480, transform: `rotate(3deg) scale(${spr(t, T.connecting - 0.05, BOUNCY)})`, padding: '14px 18px', borderRadius: 22, background: 'rgba(248,249,252,.98)', boxShadow: '0 18px 40px rgba(0,0,0,.35)', border: `3px solid ${C.edge}`}}>
          <div style={{display: 'flex', justifyContent: 'space-between', font: `700 18px ${SANS}`, color: '#555'}}><span>Messages · to Mum</span><span>now</span></div>
          <div style={{font: `700 26px/1.25 ${SANS}`, color: '#111', marginTop: 4}}>Missed the connection. Don't wait up x</div>
        </div>}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 7 · the concept ad ----------
const S_AD = () => {
  const t = useT();
  const s = spr(t, SH.ad + 0.05, SOFT);
  const l1 = typed(t, T.skip - 0.05, T.stopover + 0.45, 'Skip the stopover.');
  const l2 = typed(t, T.notW - 0.05, T.matterEnd, 'Not the moments that matter.');
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 460, textAlign: 'center', ...enter(t, SH.ad, 0.3)}}>
        <span style={{padding: '10px 26px', borderRadius: 999, background: INK, color: 'white', font: `800 28px ${MONO}`, letterSpacing: 3}}>THE AD · STRAIGHT HOME</span>
      </div>
      <FloorShadow x={540} y={1660} w={820} a={0.22 * s}/>
      <div style={{position: 'absolute', left: 150, top: 540, width: 780, height: 1080, transform: `translateY(${(1 - s) * 700}px) rotate(${lerp(-6, -1.5, s)}deg)`, opacity: clamp(s * 2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 40, overflow: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.3)', background: INK}}>
          <Img src={staticFile(IMG.dinner)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 50%', transform: `scale(${1.08 - 0.05 * prog(t, SH.ad, 5)})`}}/>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,10,12,.82) 0%, rgba(10,10,12,.35) 42%, rgba(10,10,12,0) 60%, rgba(10,10,12,.85) 100%)'}}/>
          <div style={{position: 'absolute', left: 44, right: 44, top: 60}}>
            <div style={{font: `900 84px/0.98 ${SANS}`, color: 'white', letterSpacing: -3, minHeight: 170}}>{l1}</div>
            <div style={{font: `italic 400 76px/1 ${SERIF}`, color: GOLD, marginTop: 14}}>{l2}</div>
          </div>
          <div style={{position: 'absolute', left: 34, right: 34, bottom: 34, borderRadius: 26, background: 'white', padding: '20px 26px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: clamp(prog(t, T.skip, 0.4) * 2)}}>
            <Logo w={300}/>
            <div style={{textAlign: 'right'}}>
              <div style={{font: `900 30px ${SANS}`, color: INK}}>Straight Home</div>
              <div style={{font: `700 18px ${MONO}`, color: GREY, letterSpacing: 1}}>NONSTOP · LGW → EBB</div>
            </div>
          </div>
          <ConceptTag style={{right: 30, top: 470}}/>
          <Shine t={t} at={T.skip} period={3} strength={0.2} radius={34}/>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 8 · share it with someone at Uganda Airlines ----------
const PEOPLE = [['Mum', '#F3C9A8'], ['Work chat', '#C9D8F3'], ['Someone at Uganda Airlines', null], ['Sis', '#D7F0DD']];
const S_SHARE = () => {
  const t = useT();
  const s = spr(t, T.share - 0.1, SOFT);
  const pick = T.ua9 - 0.05;
  const sendAt = T.airlinesEnd + 0.15;
  const fly = prog(t, sendAt, 0.6, Easing.in(Easing.cubic));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 90, top: 640, width: 900, transform: `translateY(${(1 - s) * 800}px)`, opacity: clamp(s * 2)}}>
        <div style={{borderRadius: 44, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.22)', padding: '30px 34px', boxSizing: 'border-box'}}>
          <div style={{width: 90, height: 8, borderRadius: 4, background: C.line, margin: '0 auto 22px'}}/>
          <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: 18, borderRadius: 24, background: C.soft, border: `3px solid ${C.edge}`}}>
            <div style={{width: 120, height: 150, borderRadius: 18, overflow: 'hidden', border: `3px solid ${INK}`, background: INK, flex: 'none'}}><Img src={staticFile(IMG.dinner)} style={{width: '100%', height: '100%', objectFit: 'cover'}}/></div>
            <div>
              <div style={{font: `900 34px/1.1 ${SANS}`, color: INK}}>If I ran Uganda Airlines' marketing</div>
              <div style={{font: `700 22px ${MONO}`, color: GREY, marginTop: 8}}>Beyond the Clicks · Part 2</div>
            </div>
          </div>
          <div style={{font: `800 22px ${MONO}`, color: GREY, letterSpacing: 3, marginTop: 30}}>SEND TO</div>
          <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 20}}>
            {PEOPLE.map(([name, col], k) => {
              const hl = !col && t >= pick;
              const ps = spr(t, T.share + 0.1 + k * 0.08, BOUNCY);
              return (
                <div key={name} style={{width: 190, textAlign: 'center', transform: `scale(${ps * (hl ? 1 + 0.08 * spr(t, pick, BOUNCY) : 1)})`}}>
                  <div style={{width: 150, height: 150, margin: '0 auto', borderRadius: 75, background: col ?? 'white', border: `${hl ? 8 : 4}px solid ${hl ? RED : INK}`, display: 'grid', placeItems: 'center', position: 'relative'}}>
                    {col ? <div style={{font: `900 56px ${SANS}`, color: INK}}>{name[0]}</div> : <Tail h={80}/>}
                    {hl && <div style={{position: 'absolute', right: -6, bottom: -6}}><Check size={52} color={RED}/></div>}
                  </div>
                  <div style={{font: `${hl ? 900 : 700} 24px/1.15 ${SANS}`, color: hl ? INK : '#555', marginTop: 12}}>{name}</div>
                </div>
              );
            })}
          </div>
          <div style={{marginTop: 34, height: 100, borderRadius: 50, background: t >= sendAt ? MINT : t >= pick ? RED : C.soft, border: t >= pick ? 'none' : `3px solid ${C.edge}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16,
            font: `900 40px ${SANS}`, color: t >= pick ? 'white' : GREY, transform: `scale(${t >= sendAt ? lerp(0.94, 1, prog(t, sendAt, 0.2)) : 1})`}}>
            {t >= sendAt ? <><Check size={46} color="white" stroke={MINT}/> Sent</> : 'Send'}
          </div>
        </div>
      </div>
      {t >= sendAt && fly < 1 && <svg width="120" height="120" viewBox="0 0 24 24" style={{position: 'absolute', left: lerp(470, 980, fly), top: lerp(1450, 380, fly), transform: `rotate(${-30 + fly * 10}deg)`, opacity: 1 - fly}}>
        <path d="M3 20.5 21 12 3 3.5l2.6 7L14 12l-8.4 1.5z" fill={RED}/></svg>}
    </AbsoluteFill>
  );
};

const SCENES = [
  {from: 0, theme: 'white', Comp: S_INTRO},
  {from: SH.fight, theme: 'white', enter: 'swap', Comp: S_FIGHT},
  {from: SH.one, theme: 'white', enter: 'bloom', Comp: S_ONE},
  {from: SH.two, theme: 'brand', enter: 'sphere', Comp: S_TWO},
  {from: SH.three, theme: 'white', enter: 'bloom', Comp: S_AUD},
  {from: SH.four, theme: 'white', enter: 'swap', Comp: S_CAMP},
  {from: SH.story, theme: 'white', enter: 'swap', Comp: S_STORY},
  {from: SH.ad, theme: 'white', enter: 'swap', Comp: S_AD},
  {from: SH.share, theme: 'white', enter: 'swap', Comp: S_SHARE},
];
const DARK = [[SH.two + 0.2, SH.three + 0.15]];

const sendAt = T.airlinesEnd + 0.15;
const CUES = [
  ...stageCues(SCENES),
  // intro
  c('whoosh_soft', 0.02, 0.6), ...typing(T.heres - 0.05, 'Here\'s what I\'d change.', 24 / (T.changeEnd - T.heres + 0.05), 0.3), ...[0, 1, 2, 3].map((k) => c('pop_1', T.change - 0.1 + k * 0.09, 0.4)),
  // fight
  c('pop_2', SH.fight + 0.05, 0.5), c('pop_4', T.em1 - 0.12, 0.7), c('pop_3', T.lux - 0.1, 0.5), c('strike', T.lux + 0.35, 0.5), c('pop_3', T.mkt - 0.1, 0.5), c('strike', T.mkt + 0.35, 0.5),
  c('whoosh', T.six - 0.05, 0.5), ...ticks(T.six - 0.05, T.billion + 0.45, 12, 'out', 'tick_a', 0.3), c('strike', T.profit2 - 0.05, 0.9),
  c('alert', T.crane, 0.4), c('whoosh', T.fight - 0.1, 0.6), c('whoosh_soft', T.andD - 0.1, 0.6), c('pop_4', T.need - 0.1, 0.7),
  // 1
  c('pop_4', SH.one + 0.05, 0.6), c('whoosh_soft', T.stop1 - 0.15, 0.5), c('pop_3', T.national - 0.1, 0.5), ...typing(T.national - 0.05, 'National pride', 14 / (T.prideEnd - T.national + 0.05), 0.3), c('strike', T.prideEnd - 0.1, 0.8),
  ...FLAGS.map((f, k) => c('pop_1', T.every - 0.1 + k * 0.12, 0.45)), c('pop_3', T.flag - 0.05, 0.55),
  // 2
  c('pop_4', SH.two + 0.05, 0.6), ...typing(T.sell - 0.05, 'Sell what nobody else on the route can.', 39 / (T.canEnd - T.sell + 0.05), 0.25), c('pop_4', T.nonstop - 0.1, 0.8), c('whoosh', T.nonstop, 0.5),
  c('pop_3', T.less - 0.08, 0.7), c('pop_4', T.more - 0.08, 0.8), c('success', T.living, 0.6),
  // 3
  c('pop_4', SH.three + 0.05, 0.6), c('pop_2', T.everyone - 0.1, 0.5), c('strike', T.everyoneEnd, 0.6),
  ...AUD.map((a) => c('whoosh_soft', T[a.k] - 0.12, 0.55)), ...AUD.map((a) => c('marker', T[a.want] - 0.08, 0.55)),
  // 4
  c('pop_4', SH.four + 0.05, 0.6), c('pop_4', T.straight - 0.08, 0.8), c('whoosh', T.straight, 0.6), c('success', T.home2, 0.7),
  // story
  c('whoosh_soft', T.mum - 0.15, 0.6), c('pop_2', T.table - 0.1, 0.5), c('pop_3', T.son - 0.1, 0.55), c('whoosh_soft', T.son - 0.3, 0.5),
  ...[0, 1, 2, 3].map((k) => c('tick_b', T.son - 0.2 + k * 0.08, 0.4)), c('notify', T.connecting - 0.05, 0.7), c('alert', T.stuck, 0.4),
  // ad
  c('whoosh', SH.ad + 0.05, 0.6), ...typing(T.skip - 0.05, 'Skip the stopover.', 18 / (T.stopover + 0.5 - T.skip), 0.35),
  ...typing(T.notW - 0.05, 'Not the moments that matter.', 28 / (T.matterEnd - T.notW + 0.05), 0.3),
  // share
  ...[0, 1, 2, 3].map((k) => c('pop_1', T.share + 0.1 + k * 0.08, 0.4)), c('click', T.ua9 - 0.05, 0.7), c('pop_4', T.ua9, 0.5), c('send', sendAt, 0.8), c('success', sendAt + 0.1, 0.6),
];

const CapLayer = () => {
  const t = useT();
  const dark = DARK.some(([a, b]) => t >= a && t < b);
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
