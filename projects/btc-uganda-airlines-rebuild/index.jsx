// Beyond the Clicks · Uganda Airlines, Part 2 of 2: "the rebuild" (what I'd do differently).
// Voice: ElevenLabs "Innocent British" (eleven_v4, mood tags), gentle dead-air cut. Every cue time comes from words.json.
// "Straight Home" and its ad are my concept, labelled CONCEPT · NOT A REAL AD. The dinner image is AI-generated (SOURCES.md).
// Ends on the share line (no follow outro on Beyond the Clicks reels).
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Audio, Img, staticFile, Easing} from 'remotion';
import {useT, prog, lerp, enter, clamp, Stage, Captions} from '../../kit/kit.jsx';
import {SoundLayer, MUSIC, c, ticks, typing, stageCues} from '../../kit/audio.jsx';
import {Shine} from '../../kit/premium.jsx';
import {INK, RED, GOLD, MINT, GREY, spr, SOFT, BOUNCY, shake, typed, cueFinder, Logo, Tail, Check, Cross, Plane, FloorShadow, Stamp, Tag, Strike, FlagStrip, ConceptTag,
  C, SANS, SERIF, MONO, hexA} from '../btc-uganda-airlines-takedown/ua-kit.jsx';
import {CAPS} from './caps.js';
import WORDS from './words.json';
import META from './meta.json';

const {q, endOf} = cueFinder(WORDS);
const T = {};
T.ua0 = q('Uganda'); T.stop = q('stop'); T.national = q('national'); T.pride = q('pride'); T.point = q('point'); T.pointEnd = endOf(T.point);
T.because = q('Because'); T.patriotism = q('patriotism'); T.adv = q('advantage');
T.sell = q('sell'); T.conv = q('convenience'); T.conn = q('connection'); T.getting = q('getting'); T.home = q('home');
T.my = q('My'); T.value = q('value'); T.less = q('Less'); T.more = q('more'); T.living = q('living');
T.go = q('go'); T.ugandans = q('Ugandans'); T.business = q('business'); T.tourists = q('tourists');
T.diff1 = q('Different'); T.diff2 = q('different'); T.reasons = q('reasons'); T.book = q('book');
T.my2 = q('My'); T.london = q('London'); T.campaign = q('campaign'); T.straight = q('Straight'); T.home2 = q('home');
T.now = q('Now'); T.imagine = q('imagine'); T.mum = q('mum'); T.kampala = q('Kampala'); T.waiting = q('waiting'); T.son = q('son'); T.stuck = q('stuck'); T.connecting = q('connecting'); T.airport = q('airport');
T.message = q('message'); T.skip = q('Skip'); T.stopover = q('stopover'); T.notW = q('Not'); T.moments = q('moments'); T.matter = q('matter'); T.matterEnd = endOf(T.matter);
T.thats = q('That'); T.sell2 = q('sell'); T.share = q('Share'); T.someone = q('someone'); T.ua9 = q('Uganda'); T.airlinesEnd = endOf(q('Airlines'));

const VOICE_END = META.duration;
const END = VOICE_END + 1.8;
const SH = {vp: T.my - 0.12, aud: T.go - 0.25, camp: T.my2 - 0.12, story: T.now - 0.1, ad: T.message - 0.15, share: T.share - 0.2};
const IMG = {
  dinner: 'projects/uganda-airlines-10/hero/ai-home-dinner.png',
  rolex: 'projects/uganda-airlines-01/photos/02-changing-the-rolex-egg-1.jpg',
  gatwick: 'projects/uganda-airlines-01/photos/04-parked-aircraft-at-london-gatwick-airpor.jpg',
  gorilla: 'projects/uganda-airlines-10/hero/gorila-de-monta-a-gorilla-beringei-berin-1.jpg',
  flag: 'projects/btc-uganda-airlines-takedown/img/flag-uganda.svg',
};

// ---------- icons ----------
const IconPlane = ({s = 64, c0 = INK}) => <Plane size={s} rot={90} color={c0}/>;
const IconLink = ({s = 64, c0 = INK}) => (
  <svg width={s} height={s} viewBox="0 0 24 24"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2" fill="none" stroke={c0} strokeWidth="2.6" strokeLinecap="round"/></svg>
);
const IconHome = ({s = 64, c0 = INK}) => (
  <svg width={s} height={s} viewBox="0 0 24 24"><path d="M3 11.5 12 4l9 7.5M5.5 9.5V20h5v-5.5h3V20h5V9.5" fill="none" stroke={c0} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
);

// ---------- 1 · the plan: stop selling pride → sell convenience, connection, getting home ----------
const PILLARS = [
  {k: 'conv', label: 'Convenience', icon: IconPlane, bg: GOLD},
  {k: 'conn', label: 'Connection', icon: IconLink, bg: '#FFE3E4'},
  {k: 'getting', label: 'Getting home', icon: IconHome, bg: '#E3F4EA'},
];
const S_PLAN = () => {
  const t = useT();
  const inS = spr(t, 0.05, SOFT);
  const [sx, sy] = shake(t, [T.pointEnd - 0.1, T.adv + 0.1], 10);
  const strikeP = prog(t, T.point - 0.05, 0.4);
  const fade = prog(t, T.sell - 0.2, 0.3);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <FloorShadow x={540} y={1560} w={880} a={0.2 * inS}/>
      <div style={{position: 'absolute', left: 90, top: 500, width: 900, height: 1010, transform: `translateY(${(1 - inS) * 600}px) rotate(${(1 - inS) * -4}deg)`, opacity: clamp(inS * 2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 44, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.2)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0}}><FlagStrip w={900} h={30}/></div>
          <div style={{position: 'absolute', left: 50, top: 70}}><Logo w={440}/></div>
          <div style={{position: 'absolute', right: 50, top: 82, padding: '8px 16px', borderRadius: 12, border: `3px solid ${INK}`, font: `800 20px ${MONO}`, color: INK, letterSpacing: 2}}>MY PLAN</div>
          <div style={{position: 'absolute', left: 50, top: 230, font: `900 64px/1 ${SANS}`, color: INK, letterSpacing: -2}}>{typed(t, 0.3, T.ua0 + 0.6, 'Marketing, if I ran it')}</div>
          {/* row 1: the current main selling point */}
          <div style={{position: 'absolute', left: 50, right: 50, top: 360, opacity: 1 - fade * 0.55, ...enter(t, T.stop - 0.1, 0.3)}}>
            <div style={{font: `800 22px ${MONO}`, color: GREY, letterSpacing: 3}}>MAIN SELLING POINT TODAY</div>
            <div style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 14}}>
              <div style={{width: 150, height: 100, borderRadius: 14, overflow: 'hidden', border: `4px solid ${INK}`, flex: 'none', transform: `scale(${spr(t, T.national - 0.1, BOUNCY)})`}}>
                <Img src={staticFile(IMG.flag)} style={{width: '100%', height: '100%', objectFit: 'cover'}}/></div>
              <div style={{position: 'relative', font: `italic 400 96px/1 ${SERIF}`, color: INK}}>{typed(t, T.national - 0.05, T.pride + 0.35, 'National pride')}<Strike p={strikeP} h={12}/></div>
            </div>
          </div>
          {/* row 2: what I'd sell */}
          {t >= T.sell - 0.15 && (
            <div style={{position: 'absolute', left: 50, right: 50, top: 640, ...enter(t, T.sell - 0.15, 0.3)}}>
              <div style={{font: `800 22px ${MONO}`, color: GREY, letterSpacing: 3}}>WHAT I'D SELL INSTEAD</div>
              <div style={{display: 'flex', gap: 20, marginTop: 18}}>
                {PILLARS.map((p, i) => {
                  const s = spr(t, T[p.k] - 0.1, BOUNCY);
                  const Ic = p.icon;
                  return (
                    <div key={p.k} style={{flex: 1, height: 300, borderRadius: 30, background: p.bg, border: `5px solid ${INK}`, transform: `translateY(${(1 - s) * 120}px) scale(${lerp(0.6, 1, s)}) rotate(${(i - 1) * 2}deg)`, opacity: clamp(s * 2),
                      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, boxShadow: '0 18px 36px rgba(19,23,24,.18)'}}>
                      <div style={{width: 110, height: 110, borderRadius: 55, background: 'white', border: `4px solid ${INK}`, display: 'grid', placeItems: 'center'}}><Ic s={62}/></div>
                      <div style={{font: `900 34px/1.05 ${SANS}`, color: INK, textAlign: 'center', letterSpacing: -1}}>{p.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
      <Stamp t={t} at={T.adv - 0.05} x={640} y={890} text="NOT AN ADVANTAGE" color={RED} rot={-6} size={54} until={T.sell - 0.1}/>
      <Tag t={t} at={T.patriotism - 0.1} x={110} y={1080} rot={-3} bg="white" size={34} until={T.sell - 0.1}>Every airline has a flag</Tag>
    </AbsoluteFill>
  );
};

// ---------- 2 · dark beat: the value proposition ----------
const S_VP = () => {
  const t = useT();
  const a = spr(t, T.value - 0.1, SOFT), b = spr(t, T.less - 0.08, BOUNCY), d = spr(t, T.more - 0.08, BOUNCY);
  const lessStrike = prog(t, T.more - 0.1, 0.3);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', font: `800 30px ${MONO}`, color: 'rgba(255,255,255,.7)', letterSpacing: 5, opacity: clamp(a * 2)}}>MY VALUE PROPOSITION</div>
      {t >= T.less - 0.08 && <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', transform: `scale(${lerp(1.5, 1, b)})`, opacity: clamp(b * 2) * lerp(1, 0.55, lessStrike)}}>
        <span style={{position: 'relative', font: `900 130px/1 ${SANS}`, color: 'white', letterSpacing: -5}}>Less travelling.</span></div>}
      {t >= T.more - 0.08 && <div style={{position: 'absolute', left: 0, right: 0, top: 960, textAlign: 'center', transform: `scale(${lerp(1.8, 1, d)}) rotate(-2deg)`, opacity: clamp(d * 2)}}>
        <span style={{display: 'inline-block', padding: '6px 40px 18px', borderRadius: 30, background: GOLD, font: `italic 400 170px/1 ${SERIF}`, color: INK}}>More living.</span></div>}
      <div style={{position: 'absolute', left: 540, top: 1360, transform: 'translateX(-50%)', opacity: 0.85 * clamp(a * 2)}}><Tail h={70} style={{filter: 'brightness(0) invert(1)'}}/></div>
    </AbsoluteFill>
  );
};

// ---------- 3 · three audiences, three reasons to book ----------
const AUD = [
  {k: 'ugandans', img: IMG.rolex, pos: '50% 50%', name: 'Ugandans abroad', reason: 'Home', bg: GOLD},
  {k: 'business', img: IMG.gatwick, pos: '50% 50%', name: 'Business travellers', reason: 'Time', bg: '#FFE3E4'},
  {k: 'tourists', img: IMG.gorilla, pos: '50% 35%', name: 'Tourists', reason: 'Adventure', bg: '#E3F4EA'},
];
const S_AUD = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      {AUD.map((a, i) => {
        const s = spr(t, T[a.k] - 0.12, BOUNCY);
        const rAt = T.diff1 + 0.05 + i * 0.5;
        const r = spr(t, rAt, BOUNCY);
        const y = 500 + i * 380;
        return (
          <div key={a.k} style={{position: 'absolute', left: 90, top: y, width: 900, height: 340, transform: `translateX(${(1 - s) * (i % 2 ? 900 : -900)}px) rotate(${(i - 1) * 1.5}deg)`, opacity: clamp(s * 2)}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 36, overflow: 'hidden', border: `6px solid ${INK}`, background: 'white', boxShadow: '0 30px 60px rgba(19,23,24,.2)', display: 'flex'}}>
              <div style={{width: 430, height: '100%', position: 'relative', flex: 'none', overflow: 'hidden'}}>
                <Img src={staticFile(a.img)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: a.pos, transform: `scale(${1.12 - 0.06 * prog(t, T[a.k], 4)})`}}/>
              </div>
              <div style={{flex: 1, padding: '34px 30px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderLeft: `5px solid ${INK}`}}>
                <div>
                  <div style={{font: `800 20px ${MONO}`, color: GREY, letterSpacing: 3}}>AUDIENCE {i + 1}</div>
                  <div style={{font: `900 46px/1.02 ${SANS}`, color: INK, letterSpacing: -1.5, marginTop: 8}}>{a.name}</div>
                </div>
                {t >= rAt && <div style={{alignSelf: 'flex-start', padding: '10px 22px', borderRadius: 16, background: a.bg, border: `4px solid ${INK}`, transform: `scale(${r}) rotate(-3deg)`}}>
                  <div style={{font: `800 14px ${MONO}`, color: INK, letterSpacing: 2}}>REASON TO BOOK</div>
                  <div style={{font: `900 40px ${SANS}`, color: INK}}>{a.reason}</div>
                </div>}
              </div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- 4 · the London campaign: Straight Home ----------
const S_CAMP = () => {
  const t = useT();
  const s = spr(t, T.my2 - 0.05, SOFT);
  const h = spr(t, T.straight - 0.08, BOUNCY);
  const route = prog(t, T.straight, 0.9, Easing.inOut(Easing.cubic));
  const [sx, sy] = shake(t, [T.home2], 10);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', ...enter(t, T.london - 0.1, 0.3)}}>
        <span style={{padding: '10px 26px', borderRadius: 999, background: INK, color: 'white', font: `800 28px ${MONO}`, letterSpacing: 3}}>MY LONDON CAMPAIGN</span>
      </div>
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

// ---------- 5 · imagine this: mum's table in Kampala vs a connecting airport ----------
const BOARD = [
  ['18:05', 'ACCRA', 'BOARDING', MINT], ['18:20', 'NAIROBI', 'ON TIME', '#C9D1DC'], ['18:40', 'ENTEBBE', 'DELAYED', RED], ['19:10', 'LAGOS', 'ON TIME', '#C9D1DC'],
];
const S_STORY = () => {
  const t = useT();
  const top = spr(t, T.mum - 0.15, SOFT);
  const bot = spr(t, T.stuck - 0.2, SOFT);
  const clockMin = Math.floor(lerp(40, 58, prog(t, T.waiting, 3, Easing.linear)));
  const blink = Math.floor(t * 3) % 2 === 0;
  return (
    <AbsoluteFill>
      {t < T.mum - 0.1 && <div style={{position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', font: `italic 400 150px ${SERIF}`, color: INK, ...enter(t, T.imagine - 0.1, 0.35)}}>Imagine this.</div>}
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
        {t >= T.waiting - 0.1 && <div style={{position: 'absolute', left: 30, bottom: 30, transform: `rotate(-3deg) scale(${spr(t, T.waiting - 0.1, BOUNCY)})`, padding: '10px 22px', borderRadius: 16, background: 'white', border: `5px solid ${INK}`, font: `900 34px ${SANS}`, color: INK}}>Mum's waiting</div>}
      </div>
      {/* the connecting airport */}
      <div style={{position: 'absolute', left: 90, top: 1130, width: 900, height: 520, transform: `translateY(${(1 - bot) * 800}px)`, opacity: clamp(bot * 2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 40, overflow: 'hidden', background: '#0E1114', border: `6px solid ${INK}`, boxShadow: '0 30px 70px rgba(19,23,24,.3)', padding: '26px 32px', boxSizing: 'border-box'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', font: `800 22px ${MONO}`, color: GOLD, letterSpacing: 3}}><span>CONNECTING AIRPORT · DEPARTURES</span><span>19:{String(clockMin).padStart(2, '0')}</span></div>
          {BOARD.map(([tm, city, st, col], k) => {
            const on = t >= T.stuck - 0.1 + k * 0.08;
            const hl = city === 'ENTEBBE';
            return (
              <div key={city} style={{display: 'flex', alignItems: 'center', gap: 28, marginTop: 18, padding: '14px 18px', borderRadius: 14, background: hl ? hexA(RED, 0.18) : 'rgba(255,255,255,.05)', opacity: on ? 1 : 0,
                border: hl ? `3px solid ${RED}` : '3px solid transparent'}}>
                <div style={{font: `700 34px ${MONO}`, color: '#E9EDF2', width: 120}}>{tm}</div>
                <div style={{font: `800 38px ${MONO}`, color: '#E9EDF2', flex: 1, letterSpacing: 2}}>{city}</div>
                <div style={{font: `800 30px ${MONO}`, color: col, opacity: hl && !blink && t >= T.connecting ? 0.25 : 1}}>{st}</div>
              </div>
            );
          })}
        </div>
        {t >= T.airport - 0.05 && <div style={{position: 'absolute', right: -10, top: 530, width: 480, transform: `rotate(3deg) scale(${spr(t, T.airport - 0.05, BOUNCY)})`, padding: '14px 18px', borderRadius: 22, background: 'rgba(248,249,252,.98)', boxShadow: '0 18px 40px rgba(0,0,0,.35)', border: `3px solid ${C.edge}`}}>
          <div style={{display: 'flex', justifyContent: 'space-between', font: `700 18px ${SANS}`, color: '#555'}}><span>Messages · to Mum</span><span>now</span></div>
          <div style={{font: `700 26px/1.25 ${SANS}`, color: '#111', marginTop: 4}}>Missed the connection. Don't wait up x</div>
        </div>}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 6 · the message: the concept ad ----------
const S_AD = () => {
  const t = useT();
  const s = spr(t, SH.ad + 0.05, SOFT);
  const l1 = typed(t, T.skip - 0.05, T.stopover + 0.45, 'Skip the stopover.');
  const l2 = typed(t, T.notW - 0.05, T.matterEnd, 'Not the moments that matter.');
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 460, textAlign: 'center', ...enter(t, T.message - 0.1, 0.3)}}>
        <span style={{padding: '10px 26px', borderRadius: 999, background: INK, color: 'white', font: `800 28px ${MONO}`, letterSpacing: 3}}>THE MESSAGE</span>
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
      <Stamp t={t} at={T.sell2 - 0.1} x={560} y={1470} text="THAT'S WHAT I'D SELL" color={MINT} rot={-5} size={54}/>
    </AbsoluteFill>
  );
};

// ---------- 7 · share it with someone at Uganda Airlines ----------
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
  {from: 0, theme: 'white', Comp: S_PLAN},
  {from: SH.vp, theme: 'brand', enter: 'sphere', Comp: S_VP},
  {from: SH.aud, theme: 'white', enter: 'bloom', Comp: S_AUD},
  {from: SH.camp, theme: 'white', enter: 'swap', Comp: S_CAMP},
  {from: SH.story, theme: 'white', enter: 'swap', Comp: S_STORY},
  {from: SH.ad, theme: 'white', enter: 'swap', Comp: S_AD},
  {from: SH.share, theme: 'white', enter: 'swap', Comp: S_SHARE},
];
const DARK = [[SH.vp + 0.2, SH.aud + 0.15]];

const sendAt = T.airlinesEnd + 0.15;
const CUES = [
  ...stageCues(SCENES),
  // plan
  c('whoosh_soft', 0.05, 0.6), ...typing(0.3, 'Marketing, if I ran it', 22 / (T.ua0 + 0.3), 0.3), c('pop_2', T.stop - 0.1, 0.5), c('pop_3', T.national - 0.1, 0.6),
  ...typing(T.national - 0.05, 'National pride', 14 / (T.pride + 0.4 - T.national), 0.3), c('strike', T.point - 0.05, 0.8),
  c('pop_1', T.patriotism - 0.1, 0.5), c('alert', T.adv - 0.05, 0.4), c('strike', T.adv, 0.7),
  c('whoosh_soft', T.sell - 0.15, 0.5), ...PILLARS.map((p, i) => c(`pop_${i + 2}`, T[p.k] - 0.1, 0.7)),
  // value proposition
  c('pop_4', T.less - 0.08, 0.7), c('pop_4', T.more - 0.08, 0.8), c('success', T.living, 0.6),
  // audiences
  ...AUD.map((a) => c('whoosh_soft', T[a.k] - 0.12, 0.55)), ...AUD.map((a, i) => c('marker', T.diff1 + 0.05 + i * 0.5, 0.55)),
  // campaign
  c('pop_2', T.london - 0.1, 0.5), c('pop_4', T.straight - 0.08, 0.8), c('whoosh', T.straight, 0.6), c('success', T.home2, 0.7),
  // story
  c('whoosh_soft', T.mum - 0.15, 0.6), c('pop_2', T.waiting - 0.1, 0.5), c('pop_3', T.son - 0.1, 0.55), c('whoosh_soft', T.stuck - 0.2, 0.6),
  ...[0, 1, 2, 3].map((k) => c('tick_b', T.stuck - 0.1 + k * 0.08, 0.4)), c('alert', T.connecting, 0.5), c('notify', T.airport - 0.05, 0.7),
  // ad
  c('whoosh', SH.ad + 0.05, 0.6), ...typing(T.skip - 0.05, 'Skip the stopover.', 18 / (T.stopover + 0.5 - T.skip), 0.35),
  ...typing(T.notW - 0.05, 'Not the moments that matter.', 28 / (T.matterEnd - T.notW + 0.05), 0.3), c('strike', T.sell2 - 0.1, 0.8),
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
