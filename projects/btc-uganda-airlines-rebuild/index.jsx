// Beyond the Clicks · Uganda Airlines, Part 2 of 2: "the rebuild" (what I'd change), told as a story · v03.
// Creator's note on v02: no numbered list ("One… Two…"), tell it as a story. So the changes happen to one traveller, Daniel (a persona).
// Voice: ElevenLabs "Innocent British" (eleven_v4), take B of flow k0ZPWbQcMoLXj0ml79xj. Every cue time comes from words.json.
// Emirates' US$6.6 bn profit: Emirates Group annual results 2025-26 (SOURCES.md). "Straight Home" and its ad are my concept,
// labelled CONCEPT · NOT A REAL AD. Daniel is a persona, labelled. The dinner image is AI-generated. Ends on the share line.
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Audio, Img, staticFile, Easing} from 'remotion';
import {useT, prog, lerp, enter, clamp, Stage, Captions} from '../../kit/kit.jsx';
import {SoundLayer, MUSIC, c, ticks, typing, stageCues} from '../../kit/audio.jsx';
import {Shine} from '../../kit/premium.jsx';
import {geoNaturalEarth1, geoPath, geoInterpolate} from 'd3-geo';
import {feature} from 'topojson-client';
import WORLD from 'world-atlas/countries-110m.json';
import {INK, RED, GOLD, MINT, GREY, spr, SOFT, BOUNCY, shake, typed, cueFinder, Logo, Tail, Mask, Check, Cross, Plane, FloorShadow, Stamp, Tag, Strike, FlagStrip, ConceptTag,
  C, SANS, SERIF, MONO, hexA} from '../btc-uganda-airlines-takedown/ua-kit.jsx';
import {CAPS} from './caps.js';
import WORDS from './words.json';
import META from './meta.json';

const {q, endOf} = cueFinder(WORDS);
const T = {};
T.ua0 = q('Uganda'); T.youll = q('you'); T.lux = q('out'); T.em1 = q('Emirates'); T.mkt = q('out'); T.them = q('them');
T.made = q('made'); T.six = q('6', 'six'); T.billion = q('billion'); T.profit = q('profit'); T.year = q('year'); T.yearEnd = endOf(T.year);
T.crane = q('crane'); T.winning = q('winning'); T.fight = q('fight');
T.andD = q('And'); T.need = q('need'); T.because = q('because'); T.story = q('story'); T.flag = q('flag'); T.its = q('it'); T.daniel = q('Daniel');
T.daniel2 = q('Daniel'); T.london = q('London'); T.mumL = q('mum'); T.kampala = q('Kampala'); T.christmas = q('Christmas'); T.long = q('long'); T.way = q('way');
T.change = q('change'); T.dubai = q('Dubai'); T.silly = q('silly'); T.sandwich = q('sandwich'); T.sandwichEnd = endOf(T.sandwich);
T.what = q('What'); T.know = q('know'); T.flight = q('flight'); T.straight = q('straight'); T.there = q('there'); T.nonstop = q('non'); T.yours = q('yours');
T.show = q('show'); T.mum = q('mum'); T.setting = q('setting'); T.table = q('table'); T.while = q('while'); T.stuck = q('stuck'); T.connecting = q('connecting'); T.airport = q('airport');
T.then = q('Then'); T.other = q('other'); T.straight2 = q('straight'); T.home2 = q('home');
T.skip = q('Skip'); T.stopover = q('stopover'); T.notW = q('not'); T.moments = q('moments'); T.matter = q('matter'); T.matterEnd = endOf(T.matter);
T.more = q('Then'); T.business = q('business'); T.tourists = q('tourists');
T.share = q('Share'); T.someone = q('someone'); T.ua9 = q('Uganda'); T.airlinesEnd = endOf(q('Airlines'));

const VOICE_END = META.duration;
const END = VOICE_END + 1.1;
const SH = {daniel: T.because - 0.12, map: T.christmas - 0.15, story: T.show - 0.12, ad: T.then - 0.12, more: T.more - 0.12, share: T.share - 0.2};
const IMG = {
  dinner: 'projects/uganda-airlines-10/hero/ai-home-dinner.png',
  gatwick: 'projects/uganda-airlines-01/photos/04-parked-aircraft-at-london-gatwick-airpor.jpg',
  gorilla: 'projects/uganda-airlines-10/hero/gorila-de-monta-a-gorilla-beringei-berin-1.jpg',
  flag: 'projects/btc-uganda-airlines-takedown/img/flag-uganda.svg',
};

// ---------- 1 · the fight the Crane can't win (and doesn't need to) ----------
const S_FIGHT = () => {
  const t = useT();
  const em = spr(t, T.em1 - 0.12, BOUNCY);
  const cr = spr(t, T.ua0 - 0.1, BOUNCY);
  const grow = spr(t, T.yearEnd - 0.05, BOUNCY);
  const count = prog(t, T.six - 0.05, T.billion + 0.5 - T.six, Easing.out(Easing.cubic));
  const tagsOut = prog(t, T.crane - 0.2, 0.25);
  const slide = prog(t, T.fight - 0.1, 0.5, Easing.in(Easing.cubic));
  const back = spr(t, T.andD - 0.1, SOFT);
  const dimEm = prog(t, T.andD - 0.1, 0.35);
  const [sx, sy] = shake(t, [T.yearEnd + 0.05], 14);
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
        <Stamp t={t} at={T.yearEnd - 0.05} x={330} y={720} text="PROFIT!" color={MINT} rot={-8} size={96} until={T.crane - 0.1}/>
      </div>
      {/* the Crane */}
      {t >= T.ua0 - 0.1 && (
        <div style={{position: 'absolute', left: crX, top: crY, width: 280, height: 320, transform: `scale(${cr * crS}) rotate(${wob + slide * 30 * (t < T.andD - 0.1 ? 1 : 0)}deg)`, transformOrigin: '50% 100%'}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 34, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 24px 50px rgba(19,23,24,.25)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16}}>
            <Tail h={150}/>
            <div style={{font: `900 28px/1.05 ${SANS}`, color: INK, textAlign: 'center'}}>Uganda<br/>Airlines</div>
          </div>
          {t >= T.need - 0.1 && <div style={{position: 'absolute', left: 140, top: 340, transform: `translateX(-50%) rotate(-3deg) scale(${spr(t, T.need - 0.1, BOUNCY) / crS})`, transformOrigin: '50% 0%', padding: '12px 26px', borderRadius: 18,
            background: GOLD, border: `5px solid ${INK}`, font: `italic 400 52px ${SERIF}`, color: INK, whiteSpace: 'nowrap', boxShadow: '0 16px 34px rgba(19,23,24,.3)'}}>It doesn't need to.</div>}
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

// ---------- 2 · your best story isn't a flag. It's Daniel ----------
const S_DANIEL = () => {
  const t = useT();
  const inS = spr(t, SH.daniel + 0.02, SOFT);
  const flipAt = T.its - 0.15;
  const flip = t >= flipAt ? spr(t, flipAt, {damping: 14, stiffness: 110, mass: 0.9}) : 0;
  const face = {position: 'absolute', inset: 0, borderRadius: 44, border: `6px solid ${INK}`, overflow: 'hidden', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', boxShadow: '0 40px 90px rgba(19,23,24,.22)'};
  const ROWS = [
    {at: T.london, k: 'LIVES IN', v: 'London', icon: <Plane size={40} rot={90} color={RED}/>},
    {at: T.kampala, k: "MUM'S IN", v: 'Kampala', icon: <Tail h={40}/>},
  ];
  return (
    <AbsoluteFill>
      <FloorShadow x={540} y={1640} w={860} a={0.2 * inS}/>
      <div style={{position: 'absolute', left: 90, top: 520, width: 900, height: 1080, perspective: 2400, transform: `translateY(${(1 - inS) * 700}px)`, opacity: clamp(inS * 2)}}>
        <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${flip * 180}deg)`}}>
          {/* front: the flag they keep selling */}
          <div style={{...face, background: 'white'}}>
            <div style={{position: 'absolute', left: 50, top: 50, font: `800 24px ${MONO}`, color: GREY, letterSpacing: 3}}>THE STORY THEY TELL</div>
            <div style={{position: 'absolute', left: 50, right: 50, top: 110, height: 520, borderRadius: 24, overflow: 'hidden', border: `5px solid ${INK}`}}>
              <Img src={staticFile(IMG.flag)} style={{width: '100%', height: '100%', objectFit: 'cover'}}/></div>
            <div style={{position: 'absolute', left: 50, top: 680, font: `italic 400 110px/1 ${SERIF}`, color: INK}}>
              <span style={{position: 'relative'}}>A flag.<Strike p={prog(t, T.flag + 0.25, 0.3)} h={14}/></span></div>
            <div style={{position: 'absolute', left: 50, bottom: 50}}><Logo w={420}/></div>
          </div>
          {/* back: Daniel */}
          <div style={{...face, background: 'white', transform: 'rotateY(180deg)'}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 470, overflow: 'hidden', borderBottom: `5px solid ${INK}`}}>
              <Img src={staticFile(IMG.dinner)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 62%', transform: `scale(${1.1 - 0.06 * prog(t, flipAt, 5)})`}}/>
              <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,.3), rgba(0,0,0,0) 40%)'}}/>
              <div style={{position: 'absolute', left: 26, top: 22, padding: '8px 16px', borderRadius: 999, background: 'rgba(19,23,24,.75)', font: `800 20px ${MONO}`, color: 'white', letterSpacing: 3}}>PERSONA · NOT A REAL PERSON</div>
              <div style={{position: 'absolute', right: 14, bottom: 10, font: `600 14px ${MONO}`, color: 'rgba(255,255,255,.8)'}}>AI-generated illustration</div>
            </div>
            <div style={{position: 'absolute', left: 50, top: 500, font: `800 24px ${MONO}`, color: GREY, letterSpacing: 3}}>THE STORY TO TELL</div>
            <div style={{position: 'absolute', left: 50, top: 540, font: `italic 400 150px/1 ${SERIF}`, color: INK}}>Daniel.</div>
            {ROWS.map((r, k) => t >= r.at - 0.1 && (
              <div key={k} style={{position: 'absolute', left: 50, right: 50, top: 730 + k * 140, height: 116, display: 'flex', alignItems: 'center', gap: 24, padding: '0 28px', borderRadius: 26,
                background: k ? hexA(GOLD, 0.3) : '#FFF1F1', border: `4px solid ${INK}`, ...enter(t, r.at - 0.1, 0.25, 40)}}>
                <div style={{width: 70, height: 70, borderRadius: 35, background: 'white', border: `3px solid ${INK}`, display: 'grid', placeItems: 'center'}}>{r.icon}</div>
                <div style={{font: `800 22px ${MONO}`, color: GREY, letterSpacing: 3, width: 170}}>{r.k}</div>
                <div style={{font: `900 64px ${SANS}`, color: INK, letterSpacing: -2}}>{r.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 3 · every Christmas, the long way · what he doesn't know: nonstop, yours ----------
const MAP_W = 880, MAP_H = 980;
const KLA = [32.58, 0.35], LGW = [-0.19, 51.15], DXB = [55.36, 25.25];
const PROJ = geoNaturalEarth1().fitExtent([[30, 40], [MAP_W - 30, MAP_H - 40]], {type: 'MultiPoint', coordinates: [[-14, 56], [62, 56], [62, -12], [-14, -12]]});
const GEO = geoPath(PROJ);
const COUNTRIES = feature(WORLD, WORLD.objects.countries).features.map((f) => ({id: f.id, d: GEO(f)})).filter((f) => f.d);
const arc = (a, b, n = 48) => { const ip = geoInterpolate(a, b); return Array.from({length: n + 1}, (_, i) => PROJ(ip(i / n))); };
const ptsToD = (pts) => 'M ' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ');
const along = (pts, p) => {
  const f = clamp(p) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f)), u = f - i;
  const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
  return [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI + 90];
};
const DIRECT = arc(LGW, KLA);
const VIA = [...arc(LGW, DXB), ...arc(DXB, KLA).slice(1)];
const MX = 70 + 30 + 6, MY = 520 + 30 + 6; // map origin on the page (card + inset + border)
const S_MAP = () => {
  const t = useT();
  const inS = spr(t, SH.map, SOFT);
  const viaP = prog(t, T.long - 0.1, T.dubai + 0.3 - T.long, Easing.inOut(Easing.cubic));
  const viaDim = prog(t, T.flight - 0.1, 0.4);
  const routeP = prog(t, T.straight - 0.1, T.nonstop + 0.2 - T.straight, Easing.inOut(Easing.cubic));
  const [vx, vy, va] = along(VIA, viaP);
  const [px, py, ang] = along(DIRECT, routeP);
  const [kx, ky] = PROJ(KLA), [lx, ly] = PROJ(LGW), [dx, dy] = PROJ(DXB);
  const [sx, sy] = shake(t, [T.nonstop + 0.05, T.yours + 0.05], 9);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <FloorShadow x={540} y={1690} w={900} a={0.2 * inS}/>
      <div style={{position: 'absolute', left: 70, top: 520, width: 940, height: 1130, transform: `translateY(${(1 - inS) * 500}px)`, opacity: clamp(inS * 2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 44, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.18)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 30, right: 30, top: 30, bottom: 120, borderRadius: 30, overflow: 'hidden', background: '#EEF3F8', border: `3px solid ${C.edge}`}}>
            <svg width={MAP_W} height={MAP_H} style={{position: 'absolute', left: 0, top: 0}}>
              {COUNTRIES.map((cc) => <path key={cc.id} d={cc.d} fill={cc.id === '800' ? GOLD : cc.id === '826' ? '#FFD9DB' : '#D9DFE7'} stroke={cc.id === '800' ? INK : '#FFFFFF'} strokeWidth={cc.id === '800' ? 2.5 : 1}/>)}
              {viaP > 0 && <path d={ptsToD(VIA)} fill="none" stroke="#6F7A8C" strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - viaP} opacity={1 - viaDim * 0.65}/>}
              {routeP > 0 && <path d={ptsToD(DIRECT)} fill="none" stroke={RED} strokeWidth={11} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - routeP}/>}
            </svg>
            {/* Dubai: change planes */}
            {t >= T.change - 0.1 && <>
              <div style={{position: 'absolute', left: dx - 14, top: dy - 14, width: 28, height: 28, borderRadius: 14, background: '#6F7A8C', border: '5px solid white', transform: `scale(${spr(t, T.change - 0.1, BOUNCY)})`, opacity: 1 - viaDim * 0.5}}/>
              <div style={{position: 'absolute', left: dx - 250, top: dy - 70, padding: '6px 14px', borderRadius: 12, background: 'white', border: `4px solid ${INK}`, font: `900 28px ${SANS}`, color: INK, whiteSpace: 'nowrap',
                transform: `scale(${spr(t, T.change - 0.1, BOUNCY)})`, opacity: 1 - viaDim * 0.5}}>Change in Dubai</div>
            </>}
            {viaP > 0 && viaP < 1 && <div style={{position: 'absolute', left: vx, top: vy, transform: `translate(-50%, -50%) rotate(${va}deg)`}}><Plane size={56} color="#4A5466"/></div>}
            {routeP > 0 && routeP < 1 && <div style={{position: 'absolute', left: px, top: py, transform: `translate(-50%, -50%) rotate(${ang}deg)`}}><Plane size={62} color={INK}/></div>}
            {/* London, Kampala */}
            <div style={{position: 'absolute', left: lx - 16, top: ly - 16, width: 32, height: 32, borderRadius: 16, background: RED, border: '6px solid white', boxShadow: '0 6px 14px rgba(19,23,24,.3)'}}/>
            <div style={{position: 'absolute', left: lx - 40, top: ly - 80, whiteSpace: 'nowrap', padding: '6px 14px', borderRadius: 12, background: 'white', border: `4px solid ${INK}`, font: `900 30px ${SANS}`, color: INK}}>Daniel <span style={{font: `700 18px ${MONO}`, color: GREY}}>LONDON</span></div>
            <div style={{position: 'absolute', left: kx - 26, top: ky - 26, width: 52, height: 52, borderRadius: 26, background: GOLD, border: `6px solid ${INK}`, boxShadow: `0 0 0 ${8 + Math.sin(t * 5) * 5}px ${hexA(GOLD, 0.45)}`}}/>
            <div style={{position: 'absolute', left: kx - 290, top: ky - 26, whiteSpace: 'nowrap', padding: '6px 14px', borderRadius: 12, background: INK, color: 'white', font: `900 30px ${SANS}`}}>Mum · Kampala</div>
            {t >= T.yours - 0.1 && <div style={{position: 'absolute', left: kx + 30, top: ky - 60, transform: `rotate(-6deg) scale(${spr(t, T.yours - 0.1, BOUNCY)})`, padding: '8px 18px', borderRadius: 16, background: 'white', border: `5px solid ${RED}`,
              boxShadow: '0 12px 26px rgba(19,23,24,.3)'}}><Tail h={70}/></div>}
            <div style={{position: 'absolute', right: 16, bottom: 12, font: `600 14px ${MONO}`, color: '#9AA1AD'}}>Map: Natural Earth</div>
          </div>
          <div style={{position: 'absolute', left: 40, right: 40, bottom: 28, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <Logo w={330} style={{opacity: t >= T.yours - 0.1 ? 1 : 0.35}}/>
            <div style={{font: `700 20px ${MONO}`, color: GREY, letterSpacing: 2}}>LONDON → KAMPALA (EBB)</div>
          </div>
        </div>
      </div>
      {/* every Christmas */}
      <div style={{position: 'absolute', right: 100, top: 470, transform: `rotate(4deg) scale(${spr(t, T.christmas - 0.1, BOUNCY)})`, width: 190, borderRadius: 22, overflow: 'hidden', border: `5px solid ${INK}`, background: 'white', boxShadow: '0 16px 34px rgba(19,23,24,.25)'}}>
        <div style={{background: RED, color: 'white', textAlign: 'center', font: `800 24px ${MONO}`, letterSpacing: 3, padding: '6px 0'}}>DEC</div>
        <div style={{textAlign: 'center', font: `900 90px/1.1 ${SANS}`, color: INK}}>25</div>
        <div style={{textAlign: 'center', font: `700 16px ${MONO}`, color: GREY, letterSpacing: 2, paddingBottom: 10}}>EVERY YEAR</div>
      </div>
      {/* silly expensive sandwich */}
      {t >= T.silly - 0.1 && (
        <div style={{position: 'absolute', left: 100, top: 1010, transform: `rotate(-5deg) scale(${spr(t, T.silly - 0.1, BOUNCY)})`, padding: '16px 28px', borderRadius: 22, background: GOLD, border: `6px solid ${INK}`,
          boxShadow: '0 20px 40px rgba(19,23,24,.3)', whiteSpace: 'nowrap', opacity: 1 - viaDim}}>
          <div style={{font: `800 18px ${MONO}`, color: INK, letterSpacing: 3}}>MEANWHILE, AT THE AIRPORT</div>
          <div style={{font: `900 52px ${SANS}`, color: INK, letterSpacing: -1}}>Sandwich · £££</div>
        </div>
      )}
      {/* what he doesn't know? */}
      {t >= T.what - 0.1 && t < T.straight + 0.3 && <div style={{position: 'absolute', left: 110, top: 1430, transform: `rotate(-4deg) scale(${spr(t, T.what - 0.1, BOUNCY)})`, padding: '14px 30px', borderRadius: '26px 26px 26px 4px', background: INK, color: 'white',
        font: `900 50px ${SANS}`, boxShadow: '0 20px 40px rgba(19,23,24,.3)', whiteSpace: 'nowrap'}}>What he doesn't know…</div>}
      {t >= T.nonstop - 0.1 && <div style={{position: 'absolute', left: 540, top: 1500, transform: `translate(-50%, -50%) scale(${spr(t, T.nonstop - 0.1, BOUNCY)})`, padding: '16px 44px', borderRadius: 999, background: 'white', border: `7px solid ${INK}`,
        boxShadow: '0 18px 40px rgba(19,23,24,.2)', font: `900 54px ${SANS}`, color: INK, display: 'flex', alignItems: 'center', gap: 16, whiteSpace: 'nowrap'}}>
        <span style={{background: RED, color: 'white', padding: '2px 18px', borderRadius: 14}}>NONSTOP</span> and it's yours</div>}
    </AbsoluteFill>
  );
};

// ---------- 5 · show him his mum's table… while he's stuck at a connecting airport ----------
const BOARD = [
  ['18:05', 'ACCRA', 'BOARDING', MINT], ['18:20', 'NAIROBI', 'ON TIME', '#C9D1DC'], ['18:40', 'ENTEBBE', 'DELAYED', RED], ['19:10', 'LAGOS', 'ON TIME', '#C9D1DC'],
];
const S_STORY = () => {
  const t = useT();
  const top = spr(t, T.mum - 0.15, SOFT);
  const bot = spr(t, T.while - 0.3, SOFT);
  const clockMin = Math.floor(lerp(40, 58, prog(t, T.setting, 3, Easing.linear)));
  const blink = Math.floor(t * 3) % 2 === 0;
  return (
    <AbsoluteFill>
      {/* Kampala: a seat waiting */}
      <div style={{position: 'absolute', left: 90, top: 470, width: 900, height: 620, transform: `translateY(${(1 - top) * -700}px)`, opacity: clamp(top * 2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 40, overflow: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 30px 70px rgba(19,23,24,.25)'}}>
          <Img src={staticFile(IMG.dinner)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 62%', transform: `scale(${1.1 - 0.06 * prog(t, T.mum, 5)})`}}/>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,.35), rgba(0,0,0,0) 35%, rgba(0,0,0,0) 70%, rgba(0,0,0,.35))'}}/>
          <div style={{position: 'absolute', left: 26, top: 22, padding: '8px 16px', borderRadius: 999, background: 'rgba(19,23,24,.7)', font: `800 22px ${MONO}`, color: 'white', letterSpacing: 3}}>KAMPALA</div>
          <div style={{position: 'absolute', right: 26, top: 18, padding: '6px 18px', borderRadius: 16, background: 'white', border: `4px solid ${INK}`, font: `900 44px ${MONO}`, color: INK}}>19:{String(clockMin).padStart(2, '0')}</div>
          <div style={{position: 'absolute', right: 14, bottom: 10, font: `600 14px ${MONO}`, color: 'rgba(255,255,255,.75)'}}>AI-generated illustration</div>
        </div>
        {t >= T.while - 0.1 && <div style={{position: 'absolute', left: 560, top: 380, transform: `rotate(4deg) scale(${spr(t, T.while - 0.1, BOUNCY)})`, padding: '10px 22px', borderRadius: 16, background: GOLD, border: `5px solid ${INK}`, font: `900 34px ${SANS}`, color: INK, whiteSpace: 'nowrap',
          boxShadow: '0 14px 30px rgba(0,0,0,.3)'}}>His seat. Still empty.</div>}
        {t >= T.table - 0.1 && <div style={{position: 'absolute', left: 30, bottom: 30, transform: `rotate(-3deg) scale(${spr(t, T.table - 0.1, BOUNCY)})`, padding: '10px 22px', borderRadius: 16, background: 'white', border: `5px solid ${INK}`, font: `900 34px ${SANS}`, color: INK}}>Mum's waiting</div>}
      </div>
      {/* the connecting airport */}
      <div style={{position: 'absolute', left: 90, top: 1130, width: 900, height: 520, transform: `translateY(${(1 - bot) * 800}px)`, opacity: clamp(bot * 2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 40, overflow: 'hidden', background: '#0E1114', border: `6px solid ${INK}`, boxShadow: '0 30px 70px rgba(19,23,24,.3)', padding: '26px 32px', boxSizing: 'border-box'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', font: `800 22px ${MONO}`, color: GOLD, letterSpacing: 3}}><span>CONNECTING AIRPORT · DEPARTURES</span><span>19:{String(clockMin).padStart(2, '0')}</span></div>
          {BOARD.map(([tm, city, st, col], k) => {
            const on = t >= T.while - 0.2 + k * 0.08;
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

// ---------- 6 · the other way: the concept ad ----------
const S_AD = () => {
  const t = useT();
  const s = spr(t, SH.ad + 0.05, SOFT);
  const l1 = typed(t, T.skip - 0.05, T.stopover + 0.45, 'Skip the stopover.');
  const l2 = typed(t, T.notW - 0.05, T.matterEnd, 'Not the moments that matter.');
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 460, textAlign: 'center', ...enter(t, SH.ad, 0.3)}}>
        <span style={{padding: '10px 26px', borderRadius: 999, background: INK, color: 'white', font: `800 28px ${MONO}`, letterSpacing: 3}}>THE OTHER WAY</span>
      </div>
      <FloorShadow x={540} y={1660} w={820} a={0.22 * s}/>
      <div style={{position: 'absolute', left: 150, top: 540, width: 780, height: 1080, transform: `translateY(${(1 - s) * 700}px) rotate(${lerp(-6, -1.5, s)}deg)`, opacity: clamp(s * 2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 40, overflow: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.3)', background: INK}}>
          <Img src={staticFile(IMG.dinner)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 50%', transform: `scale(${1.08 - 0.05 * prog(t, SH.ad, 5)})`}}/>
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,10,12,.82) 0%, rgba(10,10,12,.35) 42%, rgba(10,10,12,0) 60%, rgba(10,10,12,.85) 100%)'}}/>
          <div style={{position: 'absolute', left: 44, right: 44, top: 60}}>
            <div style={{font: `italic 400 110px/1 ${SERIF}`, color: GOLD, minHeight: 112, ...(t >= T.straight2 - 0.08 ? {} : {opacity: 0})}}>{t >= T.straight2 - 0.08 ? 'Straight Home.' : ''}</div>
            <div style={{font: `900 76px/0.98 ${SANS}`, color: 'white', letterSpacing: -3, minHeight: 150, marginTop: 18}}>{l1}</div>
            <div style={{font: `italic 400 66px/1 ${SERIF}`, color: 'white', marginTop: 10}}>{l2}</div>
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

// ---------- 7 · then the business traveller's story, and the tourist's: one story per audience ----------
const AUD = [
  {k: 'more', want: 'more', img: IMG.dinner, pos: '50% 62%', name: 'Daniel', reason: 'Home', bg: GOLD},
  {k: 'business', want: 'business', img: IMG.gatwick, pos: '50% 50%', name: 'The business traveller', reason: 'Time', bg: '#FFE3E4'},
  {k: 'tourists', want: 'tourists', img: IMG.gorilla, pos: '50% 35%', name: 'The tourist', reason: 'Uganda', bg: '#E3F4EA'},
];
const S_AUD = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 478, textAlign: 'center', ...enter(t, SH.more + 0.05, 0.3)}}>
        <span style={{padding: '10px 26px', borderRadius: 999, background: INK, color: 'white', font: `800 28px ${MONO}`, letterSpacing: 3}}>ONE STORY PER TRAVELLER</span></div>
      {AUD.map((a, i) => {
        const s = spr(t, T[a.k] - 0.12, BOUNCY);
        const rAt = T[a.want] + 0.3;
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
                  <div style={{font: `800 20px ${MONO}`, color: GREY, letterSpacing: 3}}>{i ? 'STORY ' + (i + 1) : 'STORY 1 · PERSONA'}</div>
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

const SCENES = [
  {from: 0, theme: 'white', Comp: S_FIGHT},
  {from: SH.daniel, theme: 'white', enter: 'swap', Comp: S_DANIEL},
  {from: SH.map, theme: 'white', enter: 'bloom', Comp: S_MAP},
  {from: SH.story, theme: 'white', enter: 'swap', Comp: S_STORY},
  {from: SH.ad, theme: 'white', enter: 'swap', Comp: S_AD},
  {from: SH.more, theme: 'white', enter: 'swap', Comp: S_AUD},
  {from: SH.share, theme: 'white', enter: 'swap', Comp: S_SHARE},
];
const DARK = [];

const sendAt = T.airlinesEnd + 0.15;
const CUES = [
  ...stageCues(SCENES),
  // fight
  c('pop_2', T.ua0 - 0.1, 0.5), c('pop_4', T.em1 - 0.12, 0.7), c('pop_3', T.lux - 0.1, 0.5), c('strike', T.lux + 0.35, 0.5), c('pop_3', T.mkt - 0.1, 0.5), c('strike', T.mkt + 0.35, 0.5),
  c('whoosh', T.six - 0.05, 0.5), ...ticks(T.six - 0.05, T.billion + 0.45, 12, 'out', 'tick_a', 0.3), c('strike', T.yearEnd - 0.05, 0.9),
  c('alert', T.crane, 0.4), c('whoosh', T.fight - 0.1, 0.6), c('whoosh_soft', T.andD - 0.1, 0.6), c('pop_4', T.need - 0.1, 0.7),
  // Daniel
  c('whoosh_soft', SH.daniel + 0.02, 0.5), c('strike', T.flag + 0.25, 0.6), c('whoosh', T.its - 0.15, 0.7), c('success', T.daniel, 0.5),
  c('pop_3', T.london - 0.1, 0.55), c('pop_3', T.kampala - 0.1, 0.55),
  // the long way → nonstop
  c('pop_4', T.christmas - 0.1, 0.6), c('whoosh_soft', T.long - 0.1, 0.5), c('pop_2', T.change - 0.1, 0.55), c('pop_3', T.silly - 0.1, 0.55),
  c('pop_1', T.what - 0.1, 0.5), c('whoosh', T.straight - 0.1, 0.6), c('pop_4', T.nonstop - 0.1, 0.8), c('success', T.yours - 0.1, 0.7),
  // story
  c('whoosh_soft', T.mum - 0.15, 0.6), c('pop_2', T.table - 0.1, 0.5), c('pop_3', T.while - 0.1, 0.55), c('whoosh_soft', T.while - 0.3, 0.5),
  ...[0, 1, 2, 3].map((k) => c('tick_b', T.while - 0.2 + k * 0.08, 0.4)), c('notify', T.connecting - 0.05, 0.7), c('alert', T.stuck, 0.4),
  // the other way
  c('whoosh', SH.ad + 0.05, 0.6), c('pop_4', T.straight2 - 0.08, 0.7), ...typing(T.skip - 0.05, 'Skip the stopover.', 18 / (T.stopover + 0.5 - T.skip), 0.35),
  ...typing(T.notW - 0.05, 'Not the moments that matter.', 28 / (T.matterEnd - T.notW + 0.05), 0.3),
  // one story per traveller
  ...AUD.map((a) => c('whoosh_soft', T[a.k] - 0.12, 0.55)), ...AUD.map((a) => c('marker', T[a.want] + 0.3, 0.55)),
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
