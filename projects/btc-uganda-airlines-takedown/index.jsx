// Beyond the Clicks · Uganda Airlines, Part 1 of 2: "the takedown".
// Voice: ElevenLabs "Innocent British" (eleven_v4, mood tags), gentle dead-air cut. Every cue time comes from words.json.
// Rivals' taglines are their own lines (SOURCES.md). Ends on the "Part 2" card (no follow outro on Beyond the Clicks reels).
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Audio, Img, staticFile, Easing} from 'remotion';
import {useT, prog, lerp, enter, clamp, Stage, Captions} from '../../kit/kit.jsx';
import {SoundLayer, MUSIC, c, ticks, typing, stageCues} from '../../kit/audio.jsx';
import {Shine} from '../../kit/premium.jsx';
import {geoNaturalEarth1, geoPath, geoInterpolate} from 'd3-geo';
import {feature} from 'topojson-client';
import WORLD from 'world-atlas/countries-110m.json';
import {INK, RED, GOLD, MINT, GREY, spr, SOFT, BOUNCY, shake, typed, win, cueFinder, Logo, Tail, Mask, Check, Cross, Plane, FloorShadow, Stamp, Tag, Strike, FlagStrip,
  C, SANS, SERIF, MONO, hexA} from './ua-kit.jsx';
import {CAPS} from './caps.js';
import WORDS from './words.json';
import META from './meta.json';

const {q, endOf} = cueFinder(WORDS);
const T = {};
T.ua0 = q('Uganda'); T.em0 = q('Emirates'); T.doesnt = q('doesn');
T.real = q('real'); T.adv = q('advantage'); T.dont = q('don'); T.selling = q('selling'); T.properly = q('properly');
T.come = q('Come'); T.think = q('think');
T.em = q('Emirates'); T.flyB = q('fly'); T.trans = q('Translation'); T.exp = q('experience');
T.qa = q('Qatar'); T.going = q('going'); T.conn = q('Connection');
T.et = q('Ethiopian'); T.spirit = q('the'); T.connty = q('Connectivity');
T.and1 = q('and'); T.ua1 = q('Uganda'); T.flyC = q('fly'); T.pearl = q('pearl'); T.africaEnd = endOf(q('Africa'));
T.okay = q('Okay'); T.andQ = q('and');
T.youve = q('You'); T.only = q('only'); T.nonstop = q('non'); T.london = q('London'); T.ebb = q('Entebbe'); T.ebbEnd = endOf(T.ebb);
T.conv = q('convenience'); T.thats2 = q('That'); T.sellP = q('selling'); T.point = q('point');
T.buying = q('buying'); T.flight = q('flight'); T.not = q('not'); T.flag = q('flag');
T.give = q('Give'); T.reason = q('reason'); T.choose = q('choose');
T.inP = q('In'); T.part = q('part'); T.two = q('two'); T.show = q('show'); T.exactly = q('exactly'); T.change = q('change');

const VOICE_END = META.duration;
const END = VOICE_END + 1.7;
const SH = {rivals: T.come - 0.1, dark: T.okay - 0.12, map: T.youve - 0.12, flag: T.buying - 0.25, part2: T.inP - 0.12};

// ---------- 1 · hook: what Uganda Airlines has that Emirates doesn't ----------
const Tile = ({t, at, x, y, children, label, sub, out}) => {
  const s = spr(t, at, BOUNCY);
  if (t < at) return null;
  return (
    <div style={{position: 'absolute', left: x - 190, top: y - 190, width: 380, transform: `scale(${s * (1 - out * 0.3)}) translateY(${-out * 200}px)`, opacity: 1 - out, textAlign: 'center'}}>
      <div style={{width: 380, height: 380, borderRadius: 60, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 34px 70px rgba(19,23,24,.2)', display: 'grid', placeItems: 'center', position: 'relative', overflow: 'hidden'}}>
        {children}
        <Shine t={t} at={at} period={3} strength={0.2} radius={54}/>
      </div>
      <div style={{marginTop: 18, font: `900 40px ${SANS}`, color: INK, letterSpacing: -1}}>{label}</div>
      {sub && <div style={{font: `700 20px ${MONO}`, color: GREY, letterSpacing: 2, marginTop: 4}}>{sub}</div>}
    </div>
  );
};
const S_HOOK = () => {
  const t = useT();
  const out = prog(t, SH.rivals - 0.05, 0.35, Easing.in(Easing.cubic));
  const [sx, sy] = shake(t, [T.properly + 0.05], 10);
  // the mystery card: "?" → flips to the advantage → gets stamped UNDERSOLD
  const cardIn = spr(t, T.doesnt - 0.05, BOUNCY);
  const flip = spr(t, T.real - 0.1, {damping: 13, stiffness: 120, mass: 0.8});
  const ry = t >= T.real - 0.1 ? flip * 180 : 0;
  const dust = prog(t, T.dont, 1.2);
  const face = {position: 'absolute', inset: 0, borderRadius: 40, backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', border: `6px solid ${INK}`, display: 'grid', placeItems: 'center', overflow: 'hidden'};
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <Tile t={t} at={T.ua0 - 0.1} x={290} y={760} label="Uganda Airlines" sub="ENTEBBE · EBB" out={out}><Tail h={210}/></Tile>
      <Tile t={t} at={T.em0 - 0.1} x={790} y={760} label="Emirates" sub="DUBAI · DXB" out={out}><Mask src="logos/emirates.svg" size={230} color="#D71921"/></Tile>
      {t >= T.em0 - 0.1 && <div style={{position: 'absolute', left: 540, top: 740, transform: `translate(-50%, -50%) scale(${spr(t, T.em0 + 0.1, BOUNCY) * (1 - out)})`, width: 110, height: 110, borderRadius: 55, background: GOLD, border: `6px solid ${INK}`,
        display: 'grid', placeItems: 'center', font: `900 40px ${SANS}`, color: INK, zIndex: 5}}>VS</div>}
      {t >= T.doesnt - 0.05 && (
        <div style={{position: 'absolute', left: 140, top: 1120, width: 800, height: 400, perspective: 1800, transform: `translateY(${(1 - cardIn) * 400 - out * 300}px) scale(${lerp(0.7, 1, cardIn)})`, opacity: clamp(cardIn * 2) * (1 - out)}}>
          <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateX(${ry}deg)`}}>
            <div style={{...face, background: GOLD}}>
              <div style={{font: `900 230px ${SANS}`, color: INK, transform: `rotate(${Math.sin(t * 6) * 4}deg)`}}>?</div>
            </div>
            <div style={{...face, background: 'white', transform: 'rotateX(180deg)'}}>
              <div style={{position: 'absolute', left: 36, top: 30, font: `800 22px ${MONO}`, color: GREY, letterSpacing: 3}}>WHAT THEY'VE GOT</div>
              <div style={{textAlign: 'center', marginTop: 30}}>
                <div style={{font: `italic 400 92px/1 ${SERIF}`, color: INK}}>A real</div>
                <div style={{font: `900 74px/1.05 ${SANS}`, color: INK, letterSpacing: -2}}>competitive<br/>advantage</div>
              </div>
              {/* dust: it's sat on the shelf */}
              <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 70% 20%, rgba(150,140,120,${0.35 * dust}), rgba(150,140,120,${0.18 * dust}) 60%)`, mixBlendMode: 'multiply'}}/>
              {t >= T.dont && [0, 1, 2, 3, 4, 5].map((k) => <div key={k} style={{position: 'absolute', left: 120 + k * 110, top: 40 + (k % 3) * 90, width: 70 + (k % 2) * 40, height: 3, background: hexA('#8A7F6A', 0.5 * dust), transform: `rotate(${-20 + k * 9}deg)`}}/>)}
            </div>
          </div>
          <Stamp t={t} at={T.properly - 0.05} x={560} y={350} text="UNDERSOLD" color={RED} rot={-7} size={66}/>
        </div>
      )}
      <Tag t={t} at={T.selling - 0.1} x={70} y={1590} rot={-3} bg="white" size={34} until={SH.rivals}>Their ads: <span style={{color: GREY}}>barely mention it</span></Tag>
    </AbsoluteFill>
  );
};

// ---------- 2 · the rivals' lines, translated · then Uganda Airlines' line ----------
const RIVALS = [
  {k: 'em', name: 'Emirates', color: '#D71921', logo: <Mask src="logos/emirates.svg" size={96} color="#D71921"/>, line: 'Fly Better.', lineAt: 'flyB', trans: 'Experience', transAt: 'exp'},
  {k: 'qa', name: 'Qatar Airways', color: '#5C0632', logo: <Mask src="logos/qatarairways.svg" size={96} w={150} color="#5C0632"/>, line: 'Going Places Together.', lineAt: 'going', trans: 'Connection', transAt: 'conn'},
  {k: 'et', name: 'Ethiopian', color: '#2F6B3A', logo: <Img src={staticFile('logos/ethiopian-airlines.svg')} style={{width: 170, height: 72, objectFit: 'contain'}}/>, line: 'The New Spirit of Africa.', lineAt: 'spirit', trans: 'Connectivity', transAt: 'connty'},
];
const RW = 300, RH = 560, RX = [60, 390, 720], RY = 520;
const RivalCard = ({t, r, i}) => {
  const at = T[r.k] - 0.12;
  const slot = spr(t, SH.rivals + i * 0.08, SOFT);
  const filled = t >= at;
  const s = spr(t, at, BOUNCY);
  const shrink = spr(t, T.and1 - 0.15, SOFT);
  const lineT0 = T[r.lineAt] - 0.08, lineT1 = lineT0 + Math.min(0.9, 0.06 * r.line.length);
  const x = RX[i], y = lerp(RY, 470, shrink);
  const sc = lerp(1, 0.62, shrink);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: RW, height: RH, transform: `scale(${sc}) translateY(${(1 - slot) * 300}px)`, transformOrigin: '50% 0%', opacity: clamp(slot * 2) * lerp(1, 0.75, shrink)}}>
      {!filled && <div style={{position: 'absolute', inset: 0, borderRadius: 34, border: `5px dashed ${hexA(INK, 0.35)}`, background: hexA(INK, 0.03), display: 'grid', placeItems: 'center', font: `900 120px ${SANS}`, color: hexA(INK, 0.15)}}>?</div>}
      {filled && (
        <div style={{position: 'absolute', inset: 0, borderRadius: 34, overflow: 'hidden', background: `linear-gradient(165deg, ${r.color}, ${hexA('#000000', 0.6)} 170%)`, border: `5px solid ${INK}`, boxShadow: '0 30px 60px rgba(19,23,24,.28)',
          transform: `scale(${lerp(0.7, 1, s)})`, opacity: clamp(s * 2)}}>
          <div style={{position: 'absolute', left: 30, right: 30, top: 34, height: 140, borderRadius: 26, background: 'white', display: 'grid', placeItems: 'center'}}>{r.logo}</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 196, textAlign: 'center', font: `800 22px ${MONO}`, color: 'rgba(255,255,255,.85)', letterSpacing: 2}}>{r.name.toUpperCase()}</div>
          <div style={{position: 'absolute', left: 24, right: 24, top: 250, font: `900 48px/1.04 ${SANS}`, color: 'white', letterSpacing: -1.5}}>
            {typed(t, lineT0, lineT1, r.line)}{t >= lineT0 && t < lineT1 + 0.3 && <span style={{opacity: Math.floor(t * 4) % 2 ? 0 : 1}}>|</span>}
          </div>
          <Shine t={t} at={at} period={3.2} strength={0.18} radius={30}/>
        </div>
      )}
      {t >= T[r.transAt] - 0.1 && (
        <div style={{position: 'absolute', left: RW / 2, top: RH - 30, transform: `translateX(-50%) rotate(${i % 2 ? 3 : -3}deg) scale(${spr(t, T[r.transAt] - 0.1, BOUNCY)})`, padding: '10px 22px', borderRadius: 16, background: GOLD, border: `5px solid ${INK}`,
          whiteSpace: 'nowrap', boxShadow: '0 16px 34px rgba(19,23,24,.3)'}}>
          <div style={{font: `800 14px ${MONO}`, color: INK, letterSpacing: 2}}>TRANSLATION</div>
          <div style={{font: `900 36px ${SANS}`, color: INK, letterSpacing: -1}}>{r.trans}</div>
        </div>
      )}
    </div>
  );
};
const UACard = ({t}) => {
  const at = T.ua1 - 0.15;
  if (t < at) return null;
  const s = spr(t, at, SOFT);
  const line = 'Fly the Crane to the Pearl of Africa.';
  const l0 = T.flyC - 0.05, l1 = T.africaEnd;
  return (
    <div style={{position: 'absolute', left: 90, top: 980, width: 900, height: 640, transform: `translateY(${(1 - s) * 600}px) scale(${lerp(0.85, 1, s)})`, opacity: clamp(s * 2)}}>
      <FloorShadow x={450} y={680} w={860}/>
      <div style={{position: 'absolute', inset: 0, borderRadius: 44, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.22)', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 0}}><FlagStrip w={900} h={30}/></div>
        <div style={{position: 'absolute', left: 50, top: 80}}><Logo w={560}/></div>
        <div style={{position: 'absolute', left: 50, top: 230, font: `800 22px ${MONO}`, color: GREY, letterSpacing: 3}}>THEIR LINE</div>
        <div style={{position: 'absolute', left: 50, right: 50, top: 270, font: `italic 400 84px/1.02 ${SERIF}`, color: INK}}>
          <span style={{position: 'relative'}}>{typed(t, l0, l1, line)}</span>
        </div>
        {/* the translation chip: nothing to translate */}
        {t >= T.okay - 0.15 && (
          <div style={{position: 'absolute', left: 50, bottom: 46, display: 'flex', alignItems: 'center', gap: 18, ...enter(t, T.okay - 0.15, 0.25)}}>
            <div style={{padding: '10px 22px', borderRadius: 16, background: hexA(GOLD, 0.25), border: `5px dashed ${INK}`}}>
              <div style={{font: `800 14px ${MONO}`, color: INK, letterSpacing: 2}}>TRANSLATION</div>
              <div style={{font: `900 36px ${SANS}`, color: INK, minWidth: 220}}>{t >= T.andQ - 0.05 ? '…national pride?' : ''}<span style={{opacity: Math.floor(t * 3) % 2 ? 0 : 1}}>|</span></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
const S_RIVALS = () => {
  const t = useT();
  const [sx, sy] = shake(t, [T.ua1 + 0.05], 8);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      {RIVALS.map((r, i) => <RivalCard key={r.k} t={t} r={r} i={i}/>)}
      <UACard t={t}/>
    </AbsoluteFill>
  );
};

// ---------- 3 · dark beat: "Okay… and?" ----------
const S_AND = () => {
  const t = useT();
  const a = spr(t, T.okay - 0.05, SOFT), b = spr(t, T.andQ - 0.05, BOUNCY);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', opacity: clamp(a * 2), transform: `scale(${lerp(0.8, 1, a)})`}}>
        <div style={{font: `italic 400 170px/1 ${SERIF}`, color: 'white'}}>Okay…</div>
      </div>
      {t >= T.andQ - 0.05 && <div style={{position: 'absolute', left: 540, top: 1120, transform: `translate(-50%, -50%) rotate(-4deg) scale(${lerp(2.2, 1, b)})`, opacity: clamp(b * 3), padding: '14px 60px', borderRadius: 30, background: GOLD, border: `8px solid white`,
        font: `900 150px ${SANS}`, color: INK, letterSpacing: -4}}>and?</div>}
      <div style={{position: 'absolute', left: 540, top: 1420, transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: 14, opacity: 0.8 * clamp(a * 2)}}>
        <Tail h={44} style={{filter: 'brightness(0) invert(1)'}}/>
        <div style={{font: `700 26px ${MONO}`, color: 'rgba(255,255,255,.75)', letterSpacing: 3}}>FLY THE CRANE TO THE PEARL OF AFRICA</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 4 · the only nonstop: London ↔ Entebbe ----------
const MAP_W = 880, MAP_H = 980;
const EBB = [32.44, 0.04], LGW = [-0.19, 51.15], DXB = [55.36, 25.25], DOH = [51.61, 25.27], ADD = [38.8, 8.98];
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
const DIRECT = arc(LGW, EBB);
const HUBS = [
  {ll: DXB, code: 'DXB', name: 'via Dubai', dx: 16, dy: -16},
  {ll: DOH, code: 'DOH', name: 'via Doha', dx: -150, dy: -40},
  {ll: ADD, code: 'ADD', name: 'via Addis Ababa', dx: 18, dy: 6},
].map((h) => ({...h, pts: [...arc(LGW, h.ll), ...arc(h.ll, EBB).slice(1)]}));
const S_MAP = () => {
  const t = useT();
  const inS = spr(t, SH.map, SOFT);
  const out = prog(t, SH.flag - 0.25, 0.3, Easing.in(Easing.cubic));
  const viaP = prog(t, T.youve - 0.05, 0.6);
  const viaDim = prog(t, T.only, 0.3);
  const routeP = prog(t, T.london - 0.15, T.ebbEnd - T.london + 0.15, Easing.inOut(Easing.cubic));
  const [px, py, ang] = along(DIRECT, routeP);
  const [ex, ey] = PROJ(EBB), [lx, ly] = PROJ(LGW);
  const [sx, sy] = shake(t, [T.only + 0.05, T.point], 9);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`, opacity: 1 - out}}>
      <FloorShadow x={540} y={1690} w={900} a={0.2 * inS}/>
      <div style={{position: 'absolute', left: 70, top: 520, width: 940, height: 1130, transform: `translateY(${(1 - inS) * 500}px) rotateX(${(1 - inS) * 18}deg)`, opacity: clamp(inS * 2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 44, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.18)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 30, right: 30, top: 30, bottom: 120, borderRadius: 30, overflow: 'hidden', background: '#EEF3F8', border: `3px solid ${C.edge}`}}>
            <svg width={MAP_W} height={MAP_H} style={{position: 'absolute', left: 0, top: 0}}>
              {COUNTRIES.map((cc) => <path key={cc.id} d={cc.d} fill={cc.id === '800' ? GOLD : cc.id === '826' ? '#FFD9DB' : '#D9DFE7'} stroke={cc.id === '800' ? INK : '#FFFFFF'} strokeWidth={cc.id === '800' ? 2.5 : 1}/>)}
              {HUBS.map((h) => <path key={h.code} d={ptsToD(h.pts)} fill="none" stroke="#8A93A3" strokeWidth={5} strokeDasharray="12 12" pathLength={1}
                style={{strokeDasharray: `${viaP * 1} 1`}} opacity={1 - viaDim * 0.55}/>)}
              {routeP > 0 && <path d={ptsToD(DIRECT)} fill="none" stroke={RED} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - routeP}/>}
            </svg>
            {HUBS.map((h, k) => {
              const [hx, hy] = PROJ(h.ll);
              const s = spr(t, T.youve + 0.1 + k * 0.12, BOUNCY);
              return (
                <React.Fragment key={h.code}>
                  <div style={{position: 'absolute', left: hx - 10, top: hy - 10, width: 20, height: 20, borderRadius: 10, background: '#8A93A3', border: '4px solid white', transform: `scale(${s})`, opacity: 1 - viaDim * 0.4}}/>
                  <div style={{position: 'absolute', left: hx + h.dx, top: hy + h.dy, padding: '4px 10px', borderRadius: 10, background: 'white', border: `3px solid ${C.edge}`, font: `800 18px ${MONO}`, color: '#5A6475', whiteSpace: 'nowrap',
                    transform: `scale(${s})`, opacity: 1 - viaDim * 0.4}}>1 STOP · {h.code}</div>
                </React.Fragment>
              );
            })}
            <div style={{position: 'absolute', left: lx - 16, top: ly - 16, width: 32, height: 32, borderRadius: 16, background: RED, border: '6px solid white', boxShadow: '0 6px 14px rgba(19,23,24,.3)', transform: `scale(${spr(t, T.london - 0.15, BOUNCY) || 1})`}}/>
            <div style={{position: 'absolute', left: lx - 40, top: ly - 76, whiteSpace: 'nowrap', padding: '6px 14px', borderRadius: 12, background: 'white', border: `4px solid ${INK}`, font: `900 30px ${SANS}`, color: INK,
              transform: `scale(${t >= T.london - 0.15 ? spr(t, T.london - 0.15, BOUNCY) : 0})`}}>London <span style={{font: `700 18px ${MONO}`, color: GREY}}>LGW</span></div>
            {routeP > 0 && routeP < 1 && <div style={{position: 'absolute', left: px, top: py, transform: `translate(-50%, -50%) rotate(${ang}deg)`}}><Plane size={60} color={INK}/></div>}
            <div style={{position: 'absolute', left: ex - 26, top: ey - 26, width: 52, height: 52, borderRadius: 26, background: GOLD, border: `6px solid ${INK}`, boxShadow: `0 0 0 ${8 + Math.sin(t * 5) * 5}px ${hexA(GOLD, 0.45)}`}}/>
            {t >= T.ebb - 0.1 && <div style={{position: 'absolute', left: ex - 300, top: ey - 24, display: 'flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 12, background: INK, color: 'white', font: `900 30px ${SANS}`, whiteSpace: 'nowrap',
              transform: `scale(${spr(t, T.ebb - 0.1, BOUNCY)})`}}><Tail h={32}/>Entebbe</div>}
            <div style={{position: 'absolute', right: 16, bottom: 12, font: `600 14px ${MONO}`, color: '#9AA1AD'}}>Map: Natural Earth</div>
          </div>
          <div style={{position: 'absolute', left: 40, right: 40, bottom: 28, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <Logo w={330}/>
            <div style={{font: `700 20px ${MONO}`, color: GREY, letterSpacing: 2}}>LONDON GATWICK ↔ ENTEBBE</div>
          </div>
        </div>
      </div>
      {t >= T.only - 0.1 && <div style={{position: 'absolute', left: 540, top: 470, transform: `translate(-50%, -50%) scale(${spr(t, T.only - 0.1, BOUNCY)})`, padding: '16px 44px', borderRadius: 999, background: 'white', border: `7px solid ${INK}`,
        boxShadow: '0 18px 40px rgba(19,23,24,.2)', font: `900 54px ${SANS}`, color: INK, display: 'flex', alignItems: 'center', gap: 16, whiteSpace: 'nowrap'}}>
        <span style={{background: RED, color: 'white', padding: '2px 18px', borderRadius: 14}}>ONLY</span> nonstop <Plane size={44} rot={90} color={RED}/></div>}
      <Tag t={t} at={T.conv - 0.12} x={110} y={1300} rot={-5} bg={GOLD} size={50}><Check size={46}/> Convenience</Tag>
      <Stamp t={t} at={T.sellP - 0.1} x={700} y={1500} text="SELLING POINT" color={MINT} rot={6} size={62}/>
    </AbsoluteFill>
  );
};

// ---------- 5 · a flight, not a flag → give me a reason ----------
const S_FLAG = () => {
  const t = useT();
  const toSearch = spr(t, T.give - 0.15, SOFT);
  const passS = spr(t, T.buying - 0.15, BOUNCY), flagS = spr(t, T.not - 0.12, BOUNCY);
  const [sx, sy] = shake(t, [T.flag + 0.1], 10);
  const RES = [
    {mark: <Tail h={46}/>, name: 'Uganda Airlines', stops: 'Nonstop', best: true},
    {mark: null, name: 'Another airline', stops: '1 stop · via Dubai'},
    {mark: null, name: 'Another airline', stops: '1 stop · via Addis Ababa'},
  ];
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - toSearch, transform: `translateY(${-toSearch * 300}px)`}}>
        {/* the flight: a boarding pass */}
        <div style={{position: 'absolute', left: 70, top: 560, width: 440, height: 560, transform: `rotate(-4deg) translateY(${(1 - passS) * 600}px)`, opacity: clamp(passS * 2)}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 36, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 30px 60px rgba(19,23,24,.25)', overflow: 'hidden', padding: 30, boxSizing: 'border-box'}}>
            <Logo w={330}/>
            <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 40}}>
              <div style={{font: `900 70px ${SANS}`, color: INK, letterSpacing: -3}}>LGW</div><Plane size={44} rot={90} color={RED}/><div style={{font: `900 70px ${SANS}`, color: INK, letterSpacing: -3}}>EBB</div>
            </div>
            <div style={{font: `700 20px ${MONO}`, color: GREY, letterSpacing: 2, marginTop: 10}}>NONSTOP</div>
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 130, borderTop: `4px dashed ${hexA(INK, 0.3)}`}}/>
            <div style={{position: 'absolute', left: 30, bottom: 34, display: 'flex', gap: 5}}>{Array.from({length: 26}, (_, k) => <div key={k} style={{width: k % 3 ? 6 : 10, height: 70, background: INK}}/>)}</div>
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: -64, textAlign: 'center', font: `900 46px ${SANS}`, color: INK}}>A flight</div>
          {t >= T.flight && <div style={{position: 'absolute', right: -20, top: -20, transform: `scale(${spr(t, T.flight, BOUNCY)})`}}><Check size={92}/></div>}
        </div>
        {/* not a flag */}
        <div style={{position: 'absolute', left: 570, top: 600, width: 440, height: 300, transform: `rotate(4deg) translateY(${(1 - flagS) * 600}px)`, opacity: clamp(flagS * 2) * (t >= T.flag + 0.1 ? 0.55 : 1)}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 26, overflow: 'hidden', border: `6px solid ${INK}`, boxShadow: '0 30px 60px rgba(19,23,24,.25)'}}>
            <Img src={staticFile('projects/btc-uganda-airlines-takedown/img/flag-uganda.svg')} style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}}/>
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: -64, textAlign: 'center', font: `900 46px ${SANS}`, color: INK}}>Not a flag</div>
          {t >= T.flag + 0.1 && <div style={{position: 'absolute', right: -20, top: -20, transform: `scale(${spr(t, T.flag + 0.1, BOUNCY)})`}}><Cross size={92}/></div>}
        </div>
        <Tag t={t} at={T.flag + 0.15} x={600} y={990} rot={3} bg="white" size={32}>Pride ≠ a reason to book</Tag>
      </div>
      {/* the customer's screen: London → Entebbe results */}
      {t >= T.give - 0.15 && (
        <div style={{position: 'absolute', left: 110, top: 560, width: 860, transform: `translateY(${(1 - toSearch) * 700}px)`, opacity: clamp(toSearch * 2)}}>
          <div style={{borderRadius: 40, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 40px 90px rgba(19,23,24,.22)', padding: 34, boxSizing: 'border-box'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '18px 24px', borderRadius: 22, background: C.soft, border: `3px solid ${C.edge}`}}>
              <div style={{font: `900 40px ${SANS}`, color: INK}}>London</div><Plane size={36} rot={90} color={RED}/><div style={{font: `900 40px ${SANS}`, color: INK}}>Entebbe</div>
              <div style={{marginLeft: 'auto', font: `700 20px ${MONO}`, color: GREY}}>1 ADULT</div>
            </div>
            {RES.map((r, k) => {
              const s = spr(t, T.give + 0.05 + k * 0.1, BOUNCY);
              const hl = r.best && t >= T.choose - 0.05;
              return (
                <div key={k} style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 20, padding: '22px 24px', borderRadius: 24, border: `4px solid ${hl ? RED : C.edge}`, background: hl ? '#FFF6F6' : 'white',
                  transform: `translateX(${(1 - s) * 200}px)`, opacity: clamp(s * 2)}}>
                  <div style={{width: 72, height: 72, borderRadius: 18, background: r.mark ? 'white' : C.soft, border: `2px solid ${C.edge}`, display: 'grid', placeItems: 'center'}}>{r.mark}</div>
                  <div style={{flex: 1}}>
                    <div style={{font: `800 32px ${SANS}`, color: INK}}>{r.name}</div>
                    <div style={{font: `700 24px ${SANS}`, color: r.best ? MINT : GREY, marginTop: 2}}>{r.stops}</div>
                  </div>
                  <div style={{padding: '12px 22px', borderRadius: 999, background: hl ? RED : C.soft, color: hl ? 'white' : GREY, font: `800 24px ${SANS}`, border: hl ? 'none' : `2px solid ${C.edge}`}}>Select</div>
                </div>
              );
            })}
          </div>
          {t >= T.reason - 0.1 && <div style={{position: 'absolute', right: -10, top: -70, transform: `rotate(5deg) scale(${spr(t, T.reason - 0.1, BOUNCY)})`, padding: '14px 28px', borderRadius: '26px 26px 4px 26px', background: INK, color: 'white',
            font: `900 44px ${SANS}`, boxShadow: '0 20px 40px rgba(19,23,24,.3)', whiteSpace: 'nowrap'}}>Why should I pick you?</div>}
          {/* cursor */}
          {t >= T.reason && (() => {
            const p = prog(t, T.reason, T.choose - T.reason, Easing.inOut(Easing.cubic));
            const x = lerp(760, 690, p), y = lerp(760, 205, p);
            return <svg width="70" height="70" viewBox="0 0 24 24" style={{position: 'absolute', left: x, top: y, transform: `scale(${t >= T.choose ? 0.9 : 1})`, filter: 'drop-shadow(0 6px 10px rgba(0,0,0,.3))'}}>
              <path d="M5 3l14 8-6 1.6L10 19z" fill={INK} stroke="white" strokeWidth="1.6" strokeLinejoin="round"/></svg>;
          })()}
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- 6 · Part 2 card ----------
const S_PART2 = () => {
  const t = useT();
  const a = spr(t, T.part - 0.1, BOUNCY);
  const load = prog(t, T.show - 0.1, END - 0.6 - T.show, Easing.inOut(Easing.cubic));
  const swap = t >= T.change - 0.1;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 140, top: 640, width: 800, transform: `rotate(-3deg) scale(${lerp(0.6, 1, a)})`, opacity: clamp(a * 2)}}>
        <div style={{borderRadius: 48, background: GOLD, border: `8px solid white`, padding: '44px 50px', boxShadow: '0 40px 90px rgba(0,0,0,.45)'}}>
          <div style={{font: `800 26px ${MONO}`, color: INK, letterSpacing: 4}}>NEXT</div>
          <div style={{font: `900 180px/0.95 ${SANS}`, color: INK, letterSpacing: -8}}>Part 2</div>
          <div style={{marginTop: 18, font: `italic 400 76px/1 ${SERIF}`, color: INK}}>{swap ? 'What I\'d change.' : typed(t, T.show - 0.05, T.exactly + 0.3, 'Exactly what I\'d…')}</div>
          <div style={{marginTop: 34, height: 22, borderRadius: 11, background: hexA(INK, 0.15), overflow: 'hidden'}}><div style={{width: `${load * 100}%`, height: '100%', background: INK}}/></div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 540, top: 1390, transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: 16, ...enter(t, T.two, 0.3)}}>
        <Tail h={52} style={{filter: 'brightness(0) invert(1)'}}/>
        <div style={{font: `700 28px ${MONO}`, color: 'rgba(255,255,255,.8)', letterSpacing: 3}}>UGANDA AIRLINES · THE REBUILD</div>
      </div>
    </AbsoluteFill>
  );
};

const SCENES = [
  {from: 0, theme: 'white', Comp: S_HOOK},
  {from: SH.rivals, theme: 'white', enter: 'swap', Comp: S_RIVALS},
  {from: SH.dark, theme: 'brand', enter: 'sphere', Comp: S_AND},
  {from: SH.map, theme: 'white', enter: 'bloom', Comp: S_MAP},
  {from: SH.flag, theme: 'white', enter: 'swap', Comp: S_FLAG},
  {from: SH.part2, theme: 'brand', enter: 'sphere', Comp: S_PART2},
];
const DARK = [[SH.dark + 0.2, SH.map + 0.15], [SH.part2 + 0.2, 1e9]];

const CUES = [
  ...stageCues(SCENES),
  // hook
  c('pop_2', T.ua0 - 0.1, 0.7), c('pop_3', T.em0 - 0.1, 0.7), c('pop_1', T.em0 + 0.1, 0.5), c('whoosh_soft', T.doesnt - 0.05, 0.6), c('pop_4', T.doesnt + 0.05, 0.6),
  c('whoosh', T.real - 0.1, 0.6), c('success', T.adv, 0.5), c('pop_1', T.selling - 0.1, 0.5), c('strike', T.properly - 0.05, 0.8),
  // rivals
  ...[0, 1, 2].map((i) => c('pop_1', SH.rivals + i * 0.08, 0.35)),
  ...RIVALS.flatMap((r) => [c('pop_3', T[r.k] - 0.12, 0.6), ...typing(T[r.lineAt] - 0.08, r.line, r.line.length / Math.min(0.9, 0.06 * r.line.length), 0.3), c('marker', T[r.transAt] - 0.1, 0.55)]),
  c('whoosh', T.ua1 - 0.15, 0.6), c('pop_4', T.ua1, 0.6), ...typing(T.flyC - 0.05, 'Fly the Crane to the Pearl of Africa.', 37 / (T.africaEnd - T.flyC + 0.05), 0.3),
  // okay… and?
  c('pop_4', T.andQ - 0.05, 0.8),
  // map
  ...[0, 1, 2].map((k) => c('tick_b', T.youve + 0.1 + k * 0.12, 0.4)), c('pop_4', T.only - 0.1, 0.8), c('pop_2', T.london - 0.15, 0.5), c('whoosh', T.london, 0.6), c('success', T.ebbEnd - 0.05, 0.6),
  c('pop_3', T.conv - 0.12, 0.7), c('strike', T.sellP - 0.1, 0.8),
  // flight / flag / search
  c('whoosh_soft', T.buying - 0.15, 0.6), c('success', T.flight, 0.6), c('whoosh_soft', T.not - 0.12, 0.5), c('alert', T.flag + 0.1, 0.5), c('pop_1', T.flag + 0.15, 0.5),
  c('whoosh', T.give - 0.15, 0.6), ...[0, 1, 2].map((k) => c('pop_1', T.give + 0.05 + k * 0.1, 0.4)), c('pop_3', T.reason - 0.1, 0.6), c('click', T.choose, 0.7),
  // part 2
  c('pop_4', T.part - 0.1, 0.8), ...ticks(T.show, T.change, 10, 'linear', 'tick_a', 0.3), c('success', T.change - 0.1, 0.6),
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
