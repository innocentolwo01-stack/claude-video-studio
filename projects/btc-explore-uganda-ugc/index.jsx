// Beyond the Clicks · Explore Uganda, Part 2 of 2: "let Uganda speak for itself" (the UGC plan).
// Told as a story: the Ghetto Kids (real, free, viral), then one visitor, Sarah (a PERSONA, labelled), whose clips become campaigns.
// Campaigns are labelled CONCEPT · NOT A REAL AD. Voice: ElevenLabs "Innocent British" (eleven_v4). Cue times from words.json.
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Audio, Img, staticFile, Easing} from 'remotion';
import {useT, prog, lerp, enter, clamp, Stage, Captions} from '../../kit/kit.jsx';
import {SoundLayer, MUSIC, c, ticks, typing, stageCues} from '../../kit/audio.jsx';
import {Shine} from '../../kit/premium.jsx';
import {geoNaturalEarth1, geoPath} from 'd3-geo';
import {feature} from 'topojson-client';
import WORLD from 'world-atlas/countries-110m.json';
import {INK, RED, GOLD, MINT, GREY, GREEN, spr, SOFT, BOUNCY, shake, typed, cueFinder, Check, Cross, Plane, FloorShadow, Stamp, Tag, ConceptTag,
  C, SANS, SERIF, MONO, hexA, PHOTO, UgandaShape, Photo, Phone, Pin, Sticker} from '../btc-explore-uganda-celebs/eu-kit.jsx';
import {CAPS} from './caps.js';
import WORDS from './words.json';
import META from './meta.json';

const {q, endOf} = cueFinder(WORDS);
const T = {};
T.explore = q('Explore'); T.rent = q('rent'); T.celeb = q('celebrity');
T.ug1 = q('Uganda'); T.viral = q('viral'); T.free = q('free');
T.ghetto = q('ghetto'); T.kampala = q('Kampala'); T.dancing = q('dancing'); T.eddy = q('Eddie', 'Eddy'); T.millions = q('Millions'); T.views = q('views');
T.golden = q('golden'); T.buzzer = q('buzzer'); T.bgt = q('Britain'); T.talent = q('Talent'); T.nobody = q('Nobody'); T.paid = q('paid'); T.and = q('and');
T.visitors = q('visitors'); T.filming = q('filming'); T.rest = q('rest');
T.picture = q('Picture'); T.sarah = q('Sarah'); T.manchester = q('Manchester'); T.day1 = q('Day'); T.rolex = q('Rolex'); T.stall = q('stall'); T.films = q('films');
T.that1 = q('That'); T.campaign = q('campaign'); T.my = q('My'); T.rolexEnd = endOf(q('Rolex'));
T.day4 = q('Day'); T.bwindi = q('Bawindi', 'Bwindi'); T.gorilla = q('gorilla'); T.looks = q('looks'); T.straight = q('straight');
T.that2 = q('That'); T.another = q('another'); T.moment = q('Moment'); T.momentEnd = endOf(T.moment);
T.every = q('every'); T.clip = q('clip'); T.music = q('music'); T.artists = q('artists'); T.travel = q('travel');
T.repost = q('Repost'); T.best = q('best'); T.put = q('Put'); T.money = q('money'); T.london = q('London'); T.nairobi = q('Nairobi'); T.ny = q('New');
T.real1 = q('Real'); T.real2 = q('real'); T.nobody2 = q('Nobody'); T.smile = q('smile');
T.let = q('Let'); T.speak = q('speak'); T.itselfEnd = endOf(q('itself'));
T.share = q('Share'); T.someone = q('someone'); T.utb = q('Uganda'); T.boardEnd = endOf(q('Board'));

const VOICE_END = META.duration;
const END = VOICE_END + 1.1;
const SH = {viral: T.ug1 - 0.12, ghetto: T.ghetto - 0.15, wall: T.and - 0.1, sarah: T.picture - 0.12, camp1: T.that1 - 0.12, gorilla: T.day4 - 0.12, camp2: T.that2 - 0.1,
  music: T.every - 0.25, boost: T.repost - 0.12, real: T.real1 - 0.12, line: T.let - 0.12, share: T.share - 0.2};

// ---------- 1 · Explore Uganda, you don't need to rent a celebrity ----------
const S_RENT = () => {
  const t = useT();
  const note = spr(t, 0.05, BOUNCY);
  const card = spr(t, 0.4, SOFT);
  const out = prog(t, T.celeb + 0.25, 0.4, Easing.in(Easing.cubic));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 120, top: 480, transform: `rotate(-3deg) scale(${note})`, padding: '22px 34px', background: GOLD, border: `6px solid ${INK}`, borderRadius: 10, boxShadow: '0 20px 40px rgba(19,23,24,.25)'}}>
        <div style={{font: `italic 400 76px/1 ${SERIF}`, color: INK}}>Dear Explore Uganda,</div>
      </div>
      <div style={{position: 'absolute', left: 190, top: 760, width: 700, transform: `translateX(${-out * 1300}px) rotate(${3 - out * 20}deg) translateY(${(1 - card) * 700}px)`, opacity: clamp(card * 2)}}>
        <div style={{borderRadius: 36, overflow: 'hidden', background: 'white', border: `7px solid ${INK}`, boxShadow: '0 36px 80px rgba(19,23,24,.28)'}}>
          <div style={{background: INK, color: 'white', padding: '18px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div style={{font: `800 24px ${MONO}`, letterSpacing: 3}}>CELEBRITY ENDORSER</div>
            <div style={{width: 70, height: 70, borderRadius: 35, background: GOLD, display: 'grid', placeItems: 'center', font: `900 28px ${SANS}`, color: INK}}>VIP</div>
          </div>
          <div style={{padding: '30px 34px'}}>
            {[['Visits', '1'], ['Posts', '3'], ['Fee', 'Undisclosed'], ['Contract', '12 months']].map(([k, v]) => (
              <div key={k} style={{display: 'flex', justifyContent: 'space-between', padding: '14px 0', borderBottom: `3px solid ${C.line}`, font: `800 40px ${SANS}`, color: INK}}><span style={{color: GREY}}>{k}</span><span>{v}</span></div>
            ))}
          </div>
        </div>
        <Stamp t={t} at={T.rent - 0.05} x={430} y={250} text="FOR RENT" color={RED} rot={8} size={62}/>
      </div>
      <div style={{position: 'absolute', left: 540, top: 1150, transform: `translate(-50%, -50%) scale(${spr(t, T.celeb + 0.3, BOUNCY)})`, font: `900 64px ${SANS}`, color: INK, whiteSpace: 'nowrap', letterSpacing: -2}}>
        Not needed.</div>
    </AbsoluteFill>
  );
};

// ---------- 2 · Uganda already went viral. For free. ----------
const S_VIRAL = () => {
  const t = useT();
  const s = spr(t, SH.viral, SOFT);
  const p = prog(t, T.viral - 0.2, 1.1, Easing.out(Easing.cubic));
  const pts = Array.from({length: 40}, (_, i) => { const u = i / 39; return [u * 820, 420 - 400 * Math.pow(u, 2.6) * clamp(p * 1.2 - u * 0.2 + 0.2)]; });
  const d = 'M ' + pts.slice(0, Math.max(2, Math.round(40 * p))).map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ');
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 90, top: 520, width: 900, transform: `translateY(${(1 - s) * 800}px)`, opacity: clamp(s * 2)}}>
        <div style={{borderRadius: 36, background: 'white', border: `6px solid ${INK}`, padding: '30px 40px', boxShadow: '0 36px 80px rgba(19,23,24,.2)'}}>
          <div style={{font: `800 22px ${MONO}`, color: GREY, letterSpacing: 3}}>VIEWS</div>
          <div style={{font: `900 130px/1 ${SANS}`, color: INK, letterSpacing: -5}}>{(Math.round(8e6 * p / 1000) * 1000).toLocaleString('en-GB')}{p > 0.98 ? '+' : ''}</div>
          <svg width={820} height={440} style={{marginTop: 20, display: 'block'}}>
            {[0, 1, 2, 3].map((k) => <line key={k} x1={0} x2={820} y1={20 + k * 133} y2={20 + k * 133} stroke={C.line} strokeWidth={2}/>)}
            <path d={d} fill="none" stroke={RED} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
      <div style={{position: 'absolute', left: 540, top: 1420, transform: `translate(-50%, -50%) rotate(-5deg) scale(${spr(t, T.free - 0.1, BOUNCY)})`, padding: '18px 44px', borderRadius: 26, background: MINT, border: `7px solid ${INK}`,
        boxShadow: '0 22px 50px rgba(19,23,24,.3)', whiteSpace: 'nowrap', textAlign: 'center'}}>
        <div style={{font: `800 22px ${MONO}`, color: INK, letterSpacing: 4}}>AD SPEND</div>
        <div style={{font: `900 110px/1 ${SANS}`, color: INK, letterSpacing: -4}}>Shs 0</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 3 · the Ghetto Kids: Eddy Kenzo, millions of views, a golden buzzer · nobody paid them ----------
const S_GHETTO = () => {
  const t = useT();
  const s = spr(t, SH.ghetto, SOFT);
  const up = spr(t, T.golden - 0.2, SOFT);
  const buzz = spr(t, T.buzzer - 0.05, {damping: 8, stiffness: 260, mass: 0.6});
  const press = t >= T.buzzer && t < T.buzzer + 0.18 ? 12 : 0;
  const confetti = prog(t, T.buzzer, 1.6);
  const [sx, sy] = shake(t, [T.buzzer + 0.05], 12);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <div style={{position: 'absolute', left: 90, top: lerp(500, 470, up), width: 900, transform: `translateY(${(1 - s) * 900}px) scale(${lerp(1, 0.8, up)}) rotate(-1.5deg)`, transformOrigin: '50% 0%', opacity: clamp(s * 2)}}>
        <div style={{position: 'relative', height: 620, borderRadius: 40, overflow: 'hidden', border: `7px solid ${INK}`, boxShadow: '0 36px 80px rgba(19,23,24,.3)', background: INK}}>
          <Photo src={PHOTO.ghetto} pos="50% 35%"/>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 200, background: 'linear-gradient(transparent, rgba(0,0,0,.75))'}}/>
          <div style={{position: 'absolute', left: 32, bottom: 26}}>
            <div style={{font: `900 66px/1 ${SANS}`, color: 'white', letterSpacing: -2}}>The Ghetto Kids</div>
            <div style={{font: `800 22px ${MONO}`, color: GOLD, letterSpacing: 3, marginTop: 8, opacity: t >= T.kampala - 0.1 ? 1 : 0}}>KAMPALA · UGANDA</div>
          </div>
          <div style={{position: 'absolute', right: 14, top: 12, font: `600 13px ${MONO}`, color: 'rgba(255,255,255,.7)'}}>Photo: FCDO / Felipe Pagani · CC BY 2.0</div>
        </div>
      </div>
      <Sticker t={t} at={T.eddy - 0.1} x={70} y={1110} rot={-4} size={40} bg="white" until={T.golden - 0.2}>♪ “Sitya Loss” · Eddy Kenzo</Sticker>
      <Sticker t={t} at={T.millions - 0.1} x={520} y={1230} rot={4} size={44} bg={GOLD} until={T.golden - 0.2}>8M+ views</Sticker>
      {/* the golden buzzer */}
      {t >= T.golden - 0.2 && (
        <div style={{position: 'absolute', left: 540, top: 1310, transform: `translate(-50%, -50%) scale(${spr(t, T.golden - 0.2, BOUNCY)})`}}>
          <div style={{position: 'relative', width: 360, height: 300}}>
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 120, borderRadius: '50%', background: '#2A2F33', border: `7px solid ${INK}`}}/>
            <div style={{position: 'absolute', left: 40, right: 40, bottom: 50 - press, height: 200, borderRadius: '50%', background: `radial-gradient(circle at 40% 30%, #FFF3B0, ${GOLD} 45%, #C99A00)`, border: `7px solid ${INK}`,
              boxShadow: buzz > 0.5 ? `0 0 ${60 * confetti + 20}px ${hexA(GOLD, 0.8)}` : 'none'}}/>
          </div>
          {t >= T.buzzer && Array.from({length: 26}, (_, k) => {
            const a = k * 2.399, r = 120 + confetti * (360 + (k % 5) * 60);
            return <div key={k} style={{position: 'absolute', left: 180 + Math.cos(a) * r, top: 150 + Math.sin(a) * r * 0.8 + confetti * confetti * 260, width: 18, height: 30, background: k % 3 ? GOLD : '#FFE680', transform: `rotate(${a * 60 + t * 400}deg)`,
              opacity: 1 - confetti}}/>;
          })}
        </div>
      )}
      {t >= T.bgt - 0.1 && <div style={{position: 'absolute', left: 540, top: 1590, transform: `translate(-50%, -50%) scale(${spr(t, T.bgt - 0.1, BOUNCY)})`, display: 'flex', alignItems: 'center', gap: 20, padding: '14px 26px', borderRadius: 24,
        background: INK, border: `5px solid ${INK}`, boxShadow: '0 18px 40px rgba(19,23,24,.25)', whiteSpace: 'nowrap'}}>
        <Img src={staticFile('logos/britains-got-talent.png')} style={{height: 90, width: 232, objectFit: 'contain'}}/>
        <div style={{font: `900 34px ${SANS}`, color: GOLD}}>Golden buzzer · 2023</div>
      </div>}
      <Stamp t={t} at={T.paid - 0.05} x={760} y={760} text="PAID: Shs 0" color={MINT} rot={-8} size={64}/>
    </AbsoluteFill>
  );
};

// ---------- 4 · and your visitors are filming the rest ----------
const WALL = [[PHOTO.rafting, '50% 50%'], [PHOTO.drummers, '50% 60%'], [PHOTO.market, '50% 50%'], [PHOTO.falls, '50% 50%'], [PHOTO.bodas, '50% 50%'], [PHOTO.gorilla, '50% 40%']];
const S_WALL = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      {WALL.map(([src, pos], k) => {
        const at = SH.wall + 0.05 + k * 0.12;
        const s = spr(t, at, BOUNCY);
        const col = k % 3, row = Math.floor(k / 3);
        return (
          <div key={k} style={{position: 'absolute', left: 60 + col * 330, top: 520 + row * 590, transform: `rotate(${(k % 2 ? 3 : -3)}deg) scale(${s})`}}>
            <Phone w={300} rec={t >= T.filming - 0.1} t={t + k * 0.13}><Photo src={src} pos={pos}/></Phone>
          </div>
        );
      })}
      <Sticker t={t} at={T.visitors - 0.1} x={540} y={1120} rot={-3} size={48} bg={GOLD} center>Your visitors</Sticker>
    </AbsoluteFill>
  );
};

// ---------- 5 · picture Sarah, from Manchester · day one: her first rolex · she films it ----------
const Persona = ({t, at}) => {
  const s = spr(t, at, BOUNCY);
  return (
    <div style={{width: 440, borderRadius: 34, overflow: 'hidden', background: 'white', border: `6px solid ${INK}`, boxShadow: '0 28px 60px rgba(19,23,24,.22)', transform: `scale(${s}) rotate(-3deg)`}}>
      <div style={{background: GOLD, padding: '16px 24px', font: `800 18px ${MONO}`, color: INK, letterSpacing: 2}}>PERSONA · NOT A REAL PERSON</div>
      <div style={{padding: '22px 26px'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{width: 96, height: 96, borderRadius: 48, background: '#F3C9A8', border: `5px solid ${INK}`, display: 'grid', placeItems: 'center', font: `900 46px ${SANS}`, color: INK}}>S</div>
          <div style={{font: `900 60px ${SANS}`, color: INK, letterSpacing: -2}}>Sarah</div>
        </div>
        {[['FROM', 'Manchester', T.manchester], ['TRIP', '10 days, Uganda', T.day1], ['PHONE', 'Always filming', T.films]].map(([k, v, a]) => (
          <div key={k} style={{display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderTop: `3px solid ${C.line}`, marginTop: 10, opacity: t >= a - 0.15 ? 1 : 0.15}}>
            <span style={{font: `800 18px ${MONO}`, color: GREY, letterSpacing: 2}}>{k}</span><span style={{font: `800 30px ${SANS}`, color: INK}}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
const DayChip = ({t, at, text}) => (
  <div style={{position: 'absolute', left: 24, top: 90, padding: '8px 18px', borderRadius: 999, background: GOLD, border: `4px solid ${INK}`, font: `900 28px ${SANS}`, color: INK, transform: `scale(${spr(t, at, BOUNCY)})`}}>{text}</div>
);
const S_SARAH = () => {
  const t = useT();
  const ph = spr(t, T.day1 - 0.15, SOFT);
  const zoom = lerp(1.25, 1.05, prog(t, T.rolex - 0.1, 2.5));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 60, top: 560}}><Persona t={t} at={SH.sarah}/></div>
      <div style={{position: 'absolute', left: 560, top: 520, transform: `translateY(${(1 - ph) * 1000}px) rotate(3deg)`}}>
        <Phone w={450} rec={t >= T.films - 0.1} t={t}>
          {t >= T.rolex - 0.15 ? <Photo src={PHOTO.rolexStall} pos="30% 50%" style={{transform: `scale(${zoom})`}}/> : <Photo src={PHOTO.kampala} pos="50% 50%"/>}
          <DayChip t={t} at={T.day1 - 0.05} text="DAY 1"/>
          {t >= T.rolex - 0.15 && <div style={{position: 'absolute', left: 20, right: 20, bottom: 30, padding: '14px 18px', borderRadius: 18, background: 'rgba(0,0,0,.6)', font: `800 30px/1.15 ${SANS}`, color: 'white', ...enter(t, T.rolex - 0.1, 0.25)}}>
            first ever rolex at a roadside stall</div>}
        </Phone>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 6 · that's a campaign: "My First Rolex" / "The Moment" ----------
const Campaign = ({t, at, n, title, titleAt, titleEnd, img, pos, lines}) => {
  const s = spr(t, at, SOFT);
  return (
    <div style={{position: 'absolute', left: 90, top: 500, width: 900, transform: `translateY(${(1 - s) * 900}px) rotate(-1deg)`, opacity: clamp(s * 2)}}>
      <div style={{borderRadius: 40, overflow: 'hidden', background: 'white', border: `7px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.25)'}}>
        <div style={{position: 'relative', height: 560, background: INK}}>
          <Photo src={img} pos={pos} style={{transform: `scale(${lerp(1.12, 1, prog(t, at, 3))})`}}/>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(transparent 40%, rgba(0,0,0,.7))'}}/>
          <ConceptTag style={{left: 26, top: 24}}/>
          <div style={{position: 'absolute', left: 30, top: 70, padding: '8px 18px', borderRadius: 999, background: RED, font: `800 22px ${MONO}`, color: 'white', letterSpacing: 3}}>CAMPAIGN {n}</div>
          <div style={{position: 'absolute', left: 32, right: 32, bottom: 26, minHeight: 100, font: `900 96px/1 ${SANS}`, color: 'white', letterSpacing: -3}}>{typed(t, titleAt, titleEnd, title)}</div>
          <Shine t={t} at={at + 0.3} period={3} strength={0.18} radius={0}/>
        </div>
        <div style={{padding: '22px 34px 28px'}}>
          {lines.map(([k, v], i) => (
            <div key={k} style={{display: 'flex', gap: 18, alignItems: 'baseline', padding: '10px 0', borderTop: i ? `3px solid ${C.line}` : 'none', ...enter(t, at + 0.35 + i * 0.15, 0.25)}}>
              <span style={{width: 150, flex: 'none', font: `800 18px ${MONO}`, color: GREY, letterSpacing: 2}}>{k}</span><span style={{font: `800 32px/1.2 ${SANS}`, color: INK}}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
const S_CAMP1 = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Campaign t={t} at={SH.camp1} n="01" title="“My First Rolex”" titleAt={T.my - 0.05} titleEnd={T.rolexEnd} img={PHOTO.rolexEgg} pos="50% 40%"
        lines={[['THE CLIP', 'Visitors film their first rolex'], ['WE DO', 'Repost it, credit them, add the stall'], ['IT SELLS', 'Ugandan food, Ugandan people']]}/>
    </AbsoluteFill>
  );
};
const S_GORILLA = () => {
  const t = useT();
  const ph = spr(t, SH.gorilla, SOFT);
  const zoom = lerp(1.05, 1.45, prog(t, T.looks - 0.1, 1.6, Easing.inOut(Easing.cubic)));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 540, top: 520, transform: `translateX(-50%) translateY(${(1 - ph) * 1000}px) rotate(-2deg)`}}>
        <Phone w={520} rec t={t}>
          <Photo src={PHOTO.gorillaEyes} pos="50% 42%" style={{transform: `scale(${zoom})`, transformOrigin: '50% 45%'}}/>
          <DayChip t={t} at={T.day4 - 0.05} text="DAY 4 · BWINDI"/>
        </Phone>
      </div>
      <Sticker t={t} at={T.straight - 0.1} x={70} y={1330} rot={-5} size={44} bg="white">Eye contact.</Sticker>
    </AbsoluteFill>
  );
};
const S_CAMP2 = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Campaign t={t} at={SH.camp2} n="02" title="“The Moment”" titleAt={T.the2 ?? T.moment - 0.25} titleEnd={T.momentEnd} img={PHOTO.gorillaEyes} pos="50% 40%"
        lines={[['THE CLIP', 'The second Uganda stops you cold'], ['WE DO', 'One clip a week, never staged'], ['IT SELLS', 'Experiences only Uganda has']]}/>
    </AbsoluteFill>
  );
};

// ---------- 7 · every clip plays Ugandan music, so the artists travel too ----------
const CLIPS = [[PHOTO.rolexEgg, '50% 40%', '“Sitya Loss” · Eddy Kenzo'], [PHOTO.gorillaEyes, '50% 40%', 'Ugandan artist · credited'], [PHOTO.rafting, '50% 50%', 'Ugandan artist · credited']];
const S_MUSIC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      {CLIPS.map(([src, pos, track], k) => {
        const s = spr(t, SH.music + 0.05 + k * 0.12, BOUNCY);
        const on = t >= T.music - 0.1 + k * 0.12;
        return (
          <div key={k} style={{position: 'absolute', left: 50 + k * 335, top: 560 + (k % 2) * 60, transform: `rotate(${(k - 1) * 4}deg) scale(${s})`}}>
            <Phone w={310} t={t}>
              <Photo src={src} pos={pos}/>
              <div style={{position: 'absolute', left: 12, right: 12, bottom: 22, padding: '10px 12px', borderRadius: 16, background: 'rgba(0,0,0,.65)', display: 'flex', alignItems: 'center', gap: 10, opacity: on ? 1 : 0,
                transform: `translateY(${on ? (1 - spr(t, T.music - 0.1 + k * 0.12, BOUNCY)) * 40 : 40}px)`}}>
                <div style={{display: 'flex', alignItems: 'flex-end', gap: 3, height: 26}}>{[0, 1, 2, 3].map((b) => <div key={b} style={{width: 5, borderRadius: 2, background: GOLD, height: 8 + Math.abs(Math.sin(t * 9 + b * 1.7 + k)) * 18}}/>)}</div>
                <div style={{font: `800 17px/1.15 ${SANS}`, color: 'white'}}>{track}</div>
              </div>
            </Phone>
          </div>
        );
      })}
      <Sticker t={t} at={T.artists - 0.1} x={540} y={1440} rot={-3} size={44} bg={GOLD} center>Every clip credits the artist</Sticker>
      {t >= T.travel - 0.1 && [0, 1, 2].map((k) => {
        const p = prog(t, T.travel - 0.1 + k * 0.1, 1.2, Easing.out(Easing.cubic));
        return <div key={k} style={{position: 'absolute', left: 200 + k * 330 + p * 120, top: 1580 - p * 120, font: `900 64px ${SANS}`, color: INK, opacity: 1 - p, transform: `rotate(${p * 30}deg)`}}>♪</div>;
      })}
    </AbsoluteFill>
  );
};

// ---------- 8 · repost the best · put money behind them in London, Nairobi, New York ----------
const MAP_W = 900, MAP_H = 560;
const CITIES = [['London', [-0.13, 51.5], 'london'], ['Nairobi', [36.82, -1.29], 'nairobi'], ['New York', [-74.0, 40.7], 'ny']];
const PROJ = geoNaturalEarth1().fitExtent([[20, 20], [MAP_W - 20, MAP_H - 20]], {type: 'MultiPoint', coordinates: [[-95, 58], [55, 58], [55, -15], [-95, -15]]});
const GEO = geoPath(PROJ);
const COUNTRIES = feature(WORLD, WORLD.objects.countries).features.map((f) => ({id: f.id, d: GEO(f)})).filter((f) => f.d);
const S_BOOST = () => {
  const t = useT();
  const s = spr(t, SH.boost, BOUNCY);
  const mapIn = spr(t, T.put - 0.15, SOFT);
  const [kx, ky] = PROJ([32.58, 0.35]);
  return (
    <AbsoluteFill>
      {/* the reposted clip */}
      <div style={{position: 'absolute', left: 90, top: 480, width: 900, transform: `scale(${s})`, display: 'flex', alignItems: 'center', gap: 26, padding: 22, borderRadius: 30, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 26px 60px rgba(19,23,24,.2)', boxSizing: 'border-box'}}>
        <div style={{width: 150, height: 190, borderRadius: 20, overflow: 'hidden', border: `4px solid ${INK}`, flex: 'none'}}><Photo src={PHOTO.rolexEgg}/></div>
        <div style={{flex: 1}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, font: `800 20px ${MONO}`, color: GREEN, letterSpacing: 2}}>
            <svg width="34" height="34" viewBox="0 0 24 24"><path d="M7 7h10v3l4-4-4-4v3H5v6h2zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2z" fill={GREEN}/></svg>REPOSTED BY EXPLORE UGANDA</div>
          <div style={{font: `900 46px/1.05 ${SANS}`, color: INK, marginTop: 8}}>“My First Rolex” · Sarah</div>
          <div style={{font: `700 22px ${MONO}`, color: GREY, marginTop: 6}}>Creator credited · CONCEPT</div>
        </div>
        <div style={{padding: '14px 22px', borderRadius: 18, background: t >= T.money - 0.1 ? RED : C.soft, color: t >= T.money - 0.1 ? 'white' : GREY, font: `900 32px ${SANS}`, border: t >= T.money - 0.1 ? 'none' : `3px solid ${C.edge}`,
          transform: `scale(${t >= T.money - 0.1 ? lerp(1.25, 1, prog(t, T.money - 0.1, 0.25)) : 1})`}}>Boost</div>
      </div>
      {/* where the money goes */}
      <div style={{position: 'absolute', left: 90, top: 820, width: MAP_W, height: MAP_H, transform: `translateY(${(1 - mapIn) * 800}px)`, opacity: clamp(mapIn * 2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 34, background: '#EEF3F8', border: `6px solid ${INK}`, overflow: 'hidden', boxShadow: '0 30px 70px rgba(19,23,24,.2)'}}>
          <svg width={MAP_W} height={MAP_H} style={{position: 'absolute', left: -6, top: -6}}>
            {COUNTRIES.map((cc) => <path key={cc.id} d={cc.d} fill={cc.id === '800' ? GOLD : '#D9DFE7'} stroke={cc.id === '800' ? INK : '#FFFFFF'} strokeWidth={cc.id === '800' ? 2.5 : 1}/>)}
            {CITIES.map(([name, ll, k]) => {
              const [x, y] = PROJ(ll); const p = prog(t, T[k] - 0.1, 0.5, Easing.out(Easing.cubic));
              return p > 0 && <line key={name} x1={kx} y1={ky} x2={lerp(kx, x, p)} y2={lerp(ky, y, p)} stroke={RED} strokeWidth={5} strokeDasharray="12 10" strokeLinecap="round"/>;
            })}
          </svg>
          <Pin x={kx - 6} y={ky - 6} color={GOLD} size={36}/>
          {CITIES.map(([name, ll, k]) => {
            const [x, y] = PROJ(ll); if (t < T[k] - 0.1) return null;
            const ps = spr(t, T[k] - 0.1, BOUNCY);
            return (
              <React.Fragment key={name}>
                <Pin x={x - 6} y={y - 6} color={RED} size={36} t={t} pulse/>
                <div style={{position: 'absolute', left: x - 6 + (k === 'nairobi' ? -120 : -80), top: y - 6 + (k === 'nairobi' ? 36 : -82), transform: `scale(${ps})`, padding: '6px 14px', borderRadius: 14, background: INK, color: 'white', font: `900 30px ${SANS}`, whiteSpace: 'nowrap'}}>
                  {name} <span style={{color: GOLD, font: `800 16px ${MONO}`, letterSpacing: 2}}>BOOSTED</span></div>
              </React.Fragment>
            );
          })}
          <div style={{position: 'absolute', right: 14, bottom: 8, font: `600 13px ${MONO}`, color: '#9AA1AD'}}>Map: Natural Earth</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 9 · real visitors, real Uganda, nobody's paid to smile ----------
const REAL = [PHOTO.rolexStall, PHOTO.gorillaEyes, PHOTO.rafting, PHOTO.drummers, PHOTO.market, PHOTO.falls];
const S_REAL = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      {REAL.map((src, k) => {
        const s = spr(t, SH.real + 0.04 + k * 0.07, BOUNCY);
        const col = k % 3, row = Math.floor(k / 3);
        const ok = t >= T.real2 - 0.1 + k * 0.08;
        return (
          <div key={k} style={{position: 'absolute', left: 70 + col * 320, top: 520 + row * 470, width: 300, height: 430, transform: `rotate(${(k % 2 ? 2 : -2)}deg) scale(${s})`}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 28, overflow: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 20px 44px rgba(19,23,24,.22)'}}><Photo src={src}/></div>
            {ok && <div style={{position: 'absolute', right: -14, top: -14, transform: `scale(${spr(t, T.real2 - 0.1 + k * 0.08, BOUNCY)})`}}><Check size={70}/></div>}
          </div>
        );
      })}
      <Stamp t={t} at={T.smile - 0.1} x={540} y={1500} text="PAID TO SMILE: 0" color={RED} rot={-5} size={66}/>
    </AbsoluteFill>
  );
};

// ---------- 10 · let Uganda speak for itself ----------
const S_LINE = () => {
  const t = useT();
  const u = spr(t, SH.line, BOUNCY);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 540, top: 1330, transform: `translate(-50%, -50%) scale(${u})`}}>
        <UgandaShape w={560} h={560} fill={GOLD} sw={8}/>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 700, textAlign: 'center'}}>
        <div style={{font: `900 110px/1 ${SANS}`, color: INK, letterSpacing: -4, ...enter(t, T.let - 0.05, 0.3)}}>Let Uganda</div>
        <div style={{font: `italic 400 150px/1.05 ${SERIF}`, color: INK, ...enter(t, T.speak - 0.1, 0.3)}}>speak for itself.</div>
      </div>
      <ConceptTag style={{left: 540, top: 1660, transform: 'translateX(-50%)', fontSize: 20}}/>
    </AbsoluteFill>
  );
};

// ---------- 11 · share it with someone at the Uganda Tourism Board ----------
const PEOPLE = [['Mum', '#F3C9A8'], ['Work chat', '#C9D8F3'], ['Someone at the Uganda Tourism Board', null], ['Bestie', '#D7F0DD']];
const S_SHARE = () => {
  const t = useT();
  const s = spr(t, T.share - 0.1, SOFT);
  const pick = T.utb - 0.05;
  const sendAt = T.boardEnd + 0.15;
  const fly = prog(t, sendAt, 0.6, Easing.in(Easing.cubic));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 90, top: 600, width: 900, transform: `translateY(${(1 - s) * 800}px)`, opacity: clamp(s * 2)}}>
        <div style={{borderRadius: 44, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.22)', padding: '30px 34px', boxSizing: 'border-box'}}>
          <div style={{width: 90, height: 8, borderRadius: 4, background: C.line, margin: '0 auto 22px'}}/>
          <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: 18, borderRadius: 24, background: C.soft, border: `3px solid ${C.edge}`}}>
            <div style={{width: 120, height: 150, borderRadius: 18, overflow: 'hidden', border: `3px solid ${INK}`, background: INK, flex: 'none'}}><Photo src={PHOTO.ghetto} pos="50% 35%"/></div>
            <div>
              <div style={{font: `900 34px/1.1 ${SANS}`, color: INK}}>Let Uganda speak for itself</div>
              <div style={{font: `700 22px ${MONO}`, color: GREY, marginTop: 8}}>Beyond the Clicks · Part 2</div>
            </div>
          </div>
          <div style={{font: `800 22px ${MONO}`, color: GREY, letterSpacing: 3, marginTop: 30}}>SEND TO</div>
          <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 20}}>
            {PEOPLE.map(([name, col], k) => {
              const hl = !col && t >= pick;
              const ps = spr(t, T.share + 0.1 + k * 0.08, BOUNCY);
              return (
                <div key={name} style={{width: 200, textAlign: 'center', transform: `scale(${ps * (hl ? 1 + 0.08 * spr(t, pick, BOUNCY) : 1)})`}}>
                  <div style={{width: 150, height: 150, margin: '0 auto', borderRadius: 75, background: col ?? 'white', border: `${hl ? 8 : 4}px solid ${hl ? RED : INK}`, display: 'grid', placeItems: 'center', position: 'relative'}}>
                    {col ? <div style={{font: `900 56px ${SANS}`, color: INK}}>{name[0]}</div> : <UgandaShape w={84} h={84} fill={GOLD} sw={4}/>}
                    {hl && <div style={{position: 'absolute', right: -6, bottom: -6}}><Check size={52} color={RED}/></div>}
                  </div>
                  <div style={{font: `${hl ? 900 : 700} 23px/1.15 ${SANS}`, color: hl ? INK : '#555', marginTop: 12}}>{name}</div>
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
  {from: 0, theme: 'white', Comp: S_RENT},
  {from: SH.viral, theme: 'white', enter: 'swap', Comp: S_VIRAL},
  {from: SH.ghetto, theme: 'white', enter: 'bloom', Comp: S_GHETTO},
  {from: SH.wall, theme: 'white', enter: 'swap', Comp: S_WALL},
  {from: SH.sarah, theme: 'white', enter: 'swap', Comp: S_SARAH},
  {from: SH.camp1, theme: 'white', enter: 'bloom', Comp: S_CAMP1},
  {from: SH.gorilla, theme: 'white', enter: 'swap', Comp: S_GORILLA},
  {from: SH.camp2, theme: 'white', enter: 'bloom', Comp: S_CAMP2},
  {from: SH.music, theme: 'white', enter: 'swap', Comp: S_MUSIC},
  {from: SH.boost, theme: 'white', enter: 'swap', Comp: S_BOOST},
  {from: SH.real, theme: 'white', enter: 'swap', Comp: S_REAL},
  {from: SH.line, theme: 'white', enter: 'bloom', Comp: S_LINE},
  {from: SH.share, theme: 'white', enter: 'swap', Comp: S_SHARE},
];
const DARK = [];

const CUES = [
  ...stageCues(SCENES),
  c('pop_2', 0.05, 0.6), c('whoosh_soft', 0.4, 0.5), c('strike', T.rent - 0.05, 0.8), c('whoosh', T.celeb + 0.25, 0.6), c('pop_1', T.celeb + 0.3, 0.5),
  ...ticks(T.viral - 0.2, T.viral + 0.9, 10, 'out', 'tick_b', 0.3), c('success', T.free - 0.1, 0.7),
  c('pop_2', T.eddy - 0.1, 0.5), c('pop_3', T.millions - 0.1, 0.6), c('pop_4', T.golden - 0.2, 0.6), c('alert', T.buzzer, 0.8), c('success', T.buzzer + 0.05, 0.6), c('pop_1', T.bgt - 0.1, 0.5), c('marker', T.paid - 0.05, 0.7),
  ...WALL.map((_, k) => c('pop_1', SH.wall + 0.05 + k * 0.12, 0.35)), c('pop_3', T.visitors - 0.1, 0.5), c('toggle', T.filming - 0.1, 0.5),
  c('pop_2', SH.sarah, 0.6), c('whoosh_soft', T.day1 - 0.15, 0.5), c('pop_1', T.day1 - 0.05, 0.5), c('pop_3', T.rolex - 0.15, 0.5), c('toggle', T.films - 0.1, 0.6),
  c('whoosh', SH.camp1, 0.5), ...typing(T.my - 0.05, '“My First Rolex”', 16 / (T.rolexEnd - T.my + 0.05), 0.3),
  c('whoosh_soft', SH.gorilla, 0.5), c('pop_1', T.day4 - 0.05, 0.5), c('pop_2', T.straight - 0.1, 0.5),
  c('whoosh', SH.camp2, 0.5), ...typing(T.moment - 0.25, '“The Moment”', 12 / (T.momentEnd - T.moment + 0.25), 0.3),
  ...CLIPS.map((_, k) => c('pop_1', SH.music + 0.05 + k * 0.12, 0.35)), ...CLIPS.map((_, k) => c('tick_a', T.music - 0.1 + k * 0.12, 0.35)), c('pop_3', T.artists - 0.1, 0.5),
  c('pop_4', SH.boost, 0.5), c('click', T.money - 0.1, 0.7), c('whoosh_soft', T.put - 0.15, 0.4), ...CITIES.map(([, , k]) => c('pop_2', T[k] - 0.1, 0.5)),
  ...REAL.map((_, k) => c('pop_1', SH.real + 0.04 + k * 0.07, 0.3)), ...REAL.map((_, k) => c('tick_b', T.real2 - 0.1 + k * 0.08, 0.35)), c('strike', T.smile - 0.1, 0.8),
  c('pop_4', SH.line, 0.5), c('success', T.speak, 0.6),
  ...[0, 1, 2, 3].map((k) => c('pop_1', T.share + 0.1 + k * 0.08, 0.4)), c('click', T.utb - 0.05, 0.7), c('pop_4', T.utb, 0.5), c('send', T.boardEnd + 0.15, 0.8), c('success', T.boardEnd + 0.25, 0.6),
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
