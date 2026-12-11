// Beyond the Clicks · Explore Uganda, Part 1 of 2: "the celebrity bill".
// Voice: ElevenLabs "Innocent British" (eleven_v4, mood tags), gentle dead-air cut. Every cue time comes from words.json.
// Facts and their sources: SOURCES.md. No celebrity photos: the news is shown as text cards. Ends on the "Part 2" card.
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Audio, Img, staticFile, Easing} from 'remotion';
import {useT, prog, lerp, enter, clamp, Stage, Captions} from '../../kit/kit.jsx';
import {SoundLayer, MUSIC, c, ticks, typing, stageCues} from '../../kit/audio.jsx';
import {Shine} from '../../kit/premium.jsx';
import {geoNaturalEarth1, geoPath, geoInterpolate} from 'd3-geo';
import {feature} from 'topojson-client';
import WORLD from 'world-atlas/countries-110m.json';
import {INK, RED, GOLD, MINT, GREY, GREEN, spr, SOFT, BOUNCY, shake, typed, cueFinder, Check, Cross, Plane, FloorShadow, Stamp, Tag, Strike,
  C, SANS, SERIF, MONO, hexA, PHOTO, UgandaShape, Photo, Phone, shs, Pin, Sticker} from './eu-kit.jsx';
import {CAPS} from './caps.js';
import WORDS from './words.json';
import META from './meta.json';

const {q, endOf} = cueFinder(WORDS);
const T = {};
T.who = q('who'); T.selling = q('selling'); T.ug0 = q('Uganda'); T.world = q('world');
T.dj = q('DJ'); T.khaled = q('Khaled'); T.offic = q('officially'); T.friend = q('friend'); T.twelve = q('12'); T.announced = q('announced'); T.miami = q('Miami');
T.how = q('How'); T.cost = q('cost'); T.nobody = q('Nobody'); T.saying = q('saying');
T.and = q('And'); T.notNew = q('new'); T.kanye = q('Kanye'); T.y2018 = q('2018'); T.barca = q('Barcelona'); T.legends = q('legends'); T.y2016 = q('2016');
T.next = q('Next'); T.tourism = q('tourism'); T.two = q('2'); T.billion = q('billion'); T.shillings = q('shillings'); T.influ = q('influencers'); T.foreign = q('foreign'); T.tv = q('TV');
T.here = q('Here'); T.celeb = q('celebrity'); T.visits = q('visits'); T.once = q('once'); T.posts = q('posts'); T.three = q('3'); T.photos = q('photos'); T.leaves = q('leaves');
T.meanwhile = q('Meanwhile'); T.best = q('best'); T.ad = q('ad'); T.didnt = q('didn'); T.cost2 = q('cost'); T.shilling = q('shilling');
T.part = q('Part'); T.let = q('Let'); T.itselfEnd = endOf(q('Itself'));

const VOICE_END = META.duration;
const END = VOICE_END + 1.3;
const SH = {khaled: T.dj - 0.12, cost: T.how - 0.12, history: T.and - 0.1, budget: T.next - 0.12, celeb: T.here - 0.12, free: T.meanwhile - 0.12, part2: T.part - 0.12};

// ---------- 1 · who's selling Uganda to the world? a name badge with no name ----------
const Badge = ({t, name, nameAt}) => {
  const p = prog(t, nameAt, 0.55, Easing.out(Easing.cubic));
  return (
    <div style={{width: 640, borderRadius: 40, overflow: 'hidden', background: 'white', border: `7px solid ${INK}`, boxShadow: '0 36px 80px rgba(19,23,24,.28)'}}>
      <div style={{background: RED, color: 'white', textAlign: 'center', padding: '18px 0 14px'}}>
        <div style={{font: `900 84px/1 ${SANS}`, letterSpacing: -2}}>HELLO</div>
        <div style={{font: `800 26px ${MONO}`, letterSpacing: 4, marginTop: 4}}>I'M SELLING UGANDA</div>
      </div>
      <div style={{height: 230, display: 'grid', placeItems: 'center', position: 'relative'}}>
        {t < nameAt ? <div style={{font: `900 170px ${SANS}`, color: hexA(INK, 0.18), transform: `rotate(${Math.sin(t * 5) * 5}deg)`}}>?</div>
          : <div style={{font: `italic 400 120px/1 ${SERIF}`, color: INK, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`, whiteSpace: 'nowrap'}}>{name}</div>}
      </div>
    </div>
  );
};
const S_HOOK = () => {
  const t = useT();
  const ug = spr(t, T.ug0 - 0.15, BOUNCY), b = spr(t, T.who - 0.1, BOUNCY);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 540, top: 1230, transform: `translate(-50%, -50%) scale(${ug}) rotate(${(1 - ug) * -20}deg)`}}>
        <UgandaShape w={560} h={560} fill={GOLD} sw={7}/>
        <div style={{position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', font: `900 64px ${SANS}`, color: INK, letterSpacing: -2}}>UGANDA</div>
      </div>
      {/* to the world: little arrows flying out */}
      {t >= T.world - 0.1 && [0, 1, 2, 3, 4, 5].map((k) => {
        const a = (k / 6) * Math.PI * 2 + 0.4, p = prog(t, T.world - 0.1 + k * 0.04, 0.7, Easing.out(Easing.cubic));
        return <div key={k} style={{position: 'absolute', left: 540 + Math.cos(a) * lerp(260, 420, p), top: 1230 + Math.sin(a) * lerp(260, 420, p), transform: `translate(-50%, -50%) rotate(${a * 180 / Math.PI + 90}deg)`, opacity: clamp(p * 3)}}>
          <Plane size={54} color={INK}/></div>;
      })}
      <div style={{position: 'absolute', left: 220, top: 470, transform: `rotate(-4deg) translateY(${(1 - b) * -500}px)`, opacity: clamp(b * 2)}}><Badge t={t} name="" nameAt={1e9}/></div>
    </AbsoluteFill>
  );
};

// ---------- 2 · DJ Khaled. Officially. Friend of Uganda. 12 months. Announced… in Miami ----------
const MAP_W = 900, MAP_H = 560;
const MIA = [-80.19, 25.76], KLA = [32.58, 0.35];
const PROJ = geoNaturalEarth1().fitExtent([[20, 20], [MAP_W - 20, MAP_H - 20]], {type: 'MultiPoint', coordinates: [[-100, 45], [50, 45], [50, -12], [-100, -12]]});
const GEO = geoPath(PROJ);
const COUNTRIES = feature(WORLD, WORLD.objects.countries).features.map((f) => ({id: f.id, d: GEO(f)})).filter((f) => f.d);
const ARC = (() => { const ip = geoInterpolate(MIA, KLA); return Array.from({length: 61}, (_, i) => PROJ(ip(i / 60))); })();
const S_KHALED = () => {
  const t = useT();
  const bIn = spr(t, SH.khaled, SOFT);
  const news = spr(t, T.offic - 0.1, BOUNCY);
  const mapIn = spr(t, T.announced - 0.1, SOFT);
  const arcP = prog(t, T.miami - 0.05, 0.6, Easing.inOut(Easing.cubic));
  const [mx, my] = PROJ(MIA), [kx, ky] = PROJ(KLA);
  const up = spr(t, T.announced - 0.15, SOFT); // badge + news slide up to make room for the map
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 220, top: lerp(470, 420, up), transform: `rotate(-4deg) scale(${lerp(1, 0.72, up)})`, transformOrigin: '0% 0%', opacity: clamp(bIn * 2)}}>
        <Badge t={t} name="DJ Khaled" nameAt={T.dj}/>
      </div>
      {/* the news */}
      {t >= T.offic - 0.1 && (
        <div style={{position: 'absolute', left: 90, top: lerp(990, 720, up), width: 900, transform: `rotate(2deg) translateY(${(1 - news) * 600}px)`, opacity: clamp(news * 2)}}>
          <div style={{borderRadius: 30, background: 'white', border: `6px solid ${INK}`, padding: '26px 34px', boxShadow: '0 30px 70px rgba(19,23,24,.22)'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', font: `800 20px ${MONO}`, color: GREY, letterSpacing: 2}}><span>UGANDA TOURISM BOARD · NEWS</span><span>3 DEC 2026</span></div>
            <div style={{font: `900 58px/1.05 ${SANS}`, color: INK, letterSpacing: -1.5, marginTop: 14}}>Named <span style={{background: GOLD, padding: '0 10px', borderRadius: 10}}>“Friend of Uganda”</span></div>
            <div style={{display: 'flex', gap: 14, marginTop: 20}}>
              {[['DEAL', '12 months', T.twelve], ['BROKERED BY', 'Roc Nation', T.twelve + 0.25]].map(([k, v, at]) => (
                <div key={k} style={{padding: '10px 18px', borderRadius: 16, background: C.soft, border: `3px solid ${C.edge}`, transform: `scale(${spr(t, at - 0.1, BOUNCY)})`}}>
                  <div style={{font: `800 15px ${MONO}`, color: GREY, letterSpacing: 2}}>{k}</div>
                  <div style={{font: `900 34px ${SANS}`, color: INK}}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {/* announced… in Miami: 12,000 km from Kampala */}
      {t >= T.announced - 0.1 && (
        <div style={{position: 'absolute', left: 90, top: 1080, width: MAP_W, height: MAP_H, transform: `translateY(${(1 - mapIn) * 700}px)`, opacity: clamp(mapIn * 2)}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 34, background: '#EEF3F8', border: `6px solid ${INK}`, overflow: 'hidden', boxShadow: '0 30px 70px rgba(19,23,24,.2)'}}>
            <svg width={MAP_W} height={MAP_H} style={{position: 'absolute', left: -6, top: -6}}>
              {COUNTRIES.map((cc) => <path key={cc.id} d={cc.d} fill={cc.id === '800' ? GOLD : cc.id === '840' ? '#FFD9DB' : '#D9DFE7'} stroke={cc.id === '800' ? INK : '#FFFFFF'} strokeWidth={cc.id === '800' ? 2.5 : 1}/>)}
              {arcP > 0 && <path d={'M ' + ARC.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ')} fill="none" stroke={INK} strokeWidth={6} strokeDasharray="14 12" strokeLinecap="round"
                style={{clipPath: `inset(0 ${(1 - arcP) * 100}% 0 0)`}}/>}
            </svg>
            <Pin x={mx - 6} y={my - 6} color={RED} size={40} t={t} pulse/>
            <Pin x={kx - 6} y={ky - 6} color={GOLD} size={40}/>
            <div style={{position: 'absolute', left: mx - 120, top: my - 92, padding: '6px 16px', borderRadius: 14, background: RED, color: 'white', font: `900 36px ${SANS}`, transform: `scale(${spr(t, T.miami - 0.1, BOUNCY)})`}}>Miami</div>
            <div style={{position: 'absolute', left: kx - 110, top: ky + 34, padding: '6px 16px', borderRadius: 14, background: INK, color: 'white', font: `900 30px ${SANS}`}}>Kampala</div>
            <div style={{position: 'absolute', right: 14, bottom: 8, font: `600 13px ${MONO}`, color: '#9AA1AD'}}>Map: Natural Earth</div>
          </div>
          <Sticker t={t} at={T.miami + 0.35} x={430} y={250} rot={-5} size={38} bg="white">≈ 12,000 km from Uganda</Sticker>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- 3 · how much did it cost? nobody's saying ----------
const S_COST = () => {
  const t = useT();
  const s = spr(t, SH.cost, {damping: 7, stiffness: 120, mass: 0.8});
  const swing = Math.sin((t - SH.cost) * 3.2) * 9 * Math.exp(-(t - SH.cost) * 0.6);
  const digits = '0123456789';
  const scramble = t < T.nobody ? Array.from({length: 3}, (_, g) => Array.from({length: 3}, (_, k) => digits[Math.floor(t * 24 + (g * 3 + k) * 3.7) % 10]).join('')).join(',') : '???';
  const [sx, sy] = shake(t, [T.nobody + 0.05], 11);
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>
      {/* string */}
      <div style={{position: 'absolute', left: 538, top: 380, width: 5, height: 260 * s, background: INK, transformOrigin: '50% 0%', transform: `rotate(${swing}deg)`}}/>
      <div style={{position: 'absolute', left: 540, top: 600, transformOrigin: '50% -220px', transform: `translateX(-50%) rotate(${swing}deg) translateY(${(1 - s) * -900}px)`}}>
        <div style={{position: 'relative', width: 760, height: 760, background: GOLD, border: `8px solid ${INK}`, borderRadius: '60px 60px 60px 60px', clipPath: 'polygon(50% 0, 100% 16%, 100% 100%, 0 100%, 0 16%)',
          boxShadow: '0 40px 90px rgba(19,23,24,.3)'}}>
          <div style={{position: 'absolute', left: '50%', top: 70, width: 60, height: 60, borderRadius: 30, background: 'white', border: `8px solid ${INK}`, transform: 'translateX(-50%)'}}/>
          <div style={{position: 'absolute', left: 0, right: 0, top: 210, textAlign: 'center', font: `800 30px ${MONO}`, color: INK, letterSpacing: 4}}>THE FEE</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 270, textAlign: 'center', font: `900 120px/1 ${SANS}`, color: INK, letterSpacing: -4}}>Shs</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', font: `900 112px/1 ${SANS}`, color: INK, letterSpacing: -4, filter: t < T.nobody ? 'blur(3px)' : 'none'}}>{scramble}</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 600, textAlign: 'center', font: `700 26px ${MONO}`, color: hexA(INK, 0.7), letterSpacing: 2}}>NO FIGURE PUBLISHED</div>
        </div>
      </div>
      <Stamp t={t} at={T.nobody - 0.05} x={540} y={1430} text="NOT DISCLOSED" color={RED} rot={-8} size={88}/>
    </AbsoluteFill>
  );
};

// ---------- 4 · and it's not new: Kanye 2018, Barcelona legends 2016 ----------
const HIST = [
  {k: 'dj', year: '2026', who: 'DJ Khaled', what: '“Friend of Uganda”, 12 months', at: () => SH.history},
  {k: 'kanye', year: '2018', who: 'Kanye West', what: 'Kampala visit, State House, headlines', at: () => T.kanye - 0.12},
  {k: 'barca', year: '2016', who: 'Barcelona legends', what: 'Kampala match · ≈ Shs 1.5 bn event', at: () => T.barca - 0.12},
];
const S_HISTORY = () => {
  const t = useT();
  const lineP = prog(t, SH.history, T.y2016 + 0.4 - SH.history, Easing.inOut(Easing.cubic));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', ...enter(t, SH.history, 0.3)}}>
        <span style={{font: `900 64px ${SANS}`, color: INK, letterSpacing: -2, position: 'relative'}}>It's not <span style={{font: `italic 400 84px ${SERIF}`}}>new.</span></span>
      </div>
      {/* the rail */}
      <div style={{position: 'absolute', left: 150, top: 640, width: 8, height: 960 * lineP, borderRadius: 4, background: INK}}/>
      {HIST.map((h, i) => {
        const at = h.at(); if (t < at) return null;
        const s = spr(t, at, BOUNCY);
        const y = 640 + i * 330;
        const dim = i === 0 && t >= T.kanye - 0.12;
        return (
          <div key={h.k} style={{position: 'absolute', left: 104, top: y, display: 'flex', alignItems: 'center', gap: 34, opacity: dim ? 0.45 : 1}}>
            <div style={{width: 100, height: 100, borderRadius: 50, background: i === 0 ? RED : GOLD, border: `7px solid ${INK}`, transform: `scale(${s})`, flex: 'none', display: 'grid', placeItems: 'center'}}>
              <div style={{width: 26, height: 26, borderRadius: 13, background: INK}}/>
            </div>
            <div style={{position: 'relative', width: 700, borderRadius: 30, background: 'white', border: `6px solid ${INK}`, padding: '24px 32px', boxShadow: '0 24px 54px rgba(19,23,24,.2)', transform: `translateX(${(1 - s) * 500}px) rotate(${i % 2 ? 1.5 : -1.5}deg)`}}>
              <div style={{font: `900 34px ${MONO}`, color: i === 0 ? RED : GREY, letterSpacing: 2}}>{h.year}</div>
              <div style={{font: `900 ${h.k === 'barca' ? 56 : 64}px/1.05 ${SANS}`, color: INK, letterSpacing: -2}}>{h.who}</div>
              <div style={{font: `600 30px ${SANS}`, color: '#555', marginTop: 4}}>{h.what}</div>
              {h.k === 'barca' && <Img src={staticFile('logos/fc-barcelona.svg')} style={{position: 'absolute', right: 22, top: 18, width: 76, height: 76, objectFit: 'contain'}}/>}
            </div>
          </div>
        );
      })}
      <Sticker t={t} at={T.y2016 + 0.15} x={420} y={1620} rot={4} size={40} bg={GOLD}>Same playbook. 10 years.</Sticker>
    </AbsoluteFill>
  );
};

// ---------- 5 · next year: almost Shs 2 bn for influencers and foreign TV ----------
const ROWS = [['', 0.62], ['', 0.48], ['', 0.55], ['HIGHLIGHT'], ['', 0.4]]; // other lines shown as blank bars: only the highlighted line is quoted
const S_BUDGET = () => {
  const t = useT();
  const s = spr(t, SH.budget, SOFT);
  const v = lerp(0, 1.97e9, prog(t, T.two - 0.05, T.shillings + 0.3 - T.two, Easing.out(Easing.cubic)));
  const hl = prog(t, T.influ - 0.1, 0.5, Easing.out(Easing.cubic));
  return (
    <AbsoluteFill>
      <FloorShadow x={540} y={1680} w={860} a={0.18 * s}/>
      <div style={{position: 'absolute', left: 90, top: 500, width: 900, transform: `translateY(${(1 - s) * 900}px) rotate(-1.5deg)`, opacity: clamp(s * 2)}}>
        <div style={{borderRadius: 30, background: 'white', border: `6px solid ${INK}`, boxShadow: '0 36px 80px rgba(19,23,24,.22)', overflow: 'hidden'}}>
          <div style={{background: INK, color: 'white', padding: '22px 34px'}}>
            <div style={{font: `800 20px ${MONO}`, letterSpacing: 3, color: GOLD}}>BUDGET REQUEST · FY 2026/27</div>
            <div style={{font: `900 46px/1.1 ${SANS}`, letterSpacing: -1, marginTop: 6}}>Uganda Tourism Board</div>
          </div>
          <div style={{padding: '18px 34px 30px'}}>
            {ROWS.map(([name, w], i) => name === 'HIGHLIGHT' ? (
              <div key={i} style={{position: 'relative', margin: '10px -14px', padding: '18px 14px', borderRadius: 18}}>
                <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: GOLD, transformOrigin: '0% 50%', transform: `scaleX(${hl})`}}/>
                <div style={{position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20}}>
                  <div style={{font: `900 38px/1.1 ${SANS}`, color: INK, letterSpacing: -1}}>Influencers, opinion leaders<br/>&amp; international TV</div>
                  <div style={{font: `900 56px ${SANS}`, color: INK, whiteSpace: 'nowrap', letterSpacing: -2}}>{t >= T.two - 0.05 ? `Shs ${shs(v)}` : '—'}</div>
                </div>
              </div>
            ) : (
              <div key={i} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: `3px solid ${C.line}`, opacity: 0.5}}>
                <div style={{width: 520 * w, height: 22, borderRadius: 11, background: '#D9DFE7'}}/>
                <div style={{width: 150, height: 22, borderRadius: 11, background: '#D9DFE7'}}/>
              </div>
            ))}
            <div style={{font: `600 18px ${MONO}`, color: GREY, marginTop: 14}}>Ministerial policy statement, as reported by BBEG Media</div>
          </div>
        </div>
      </div>
      <Sticker t={t} at={T.foreign - 0.1} x={150} y={1420} rot={-4} size={40} bg="white">BBC · CNN · influencers</Sticker>
      <Sticker t={t} at={T.tv + 0.15} x={560} y={1530} rot={5} size={40} bg={RED} color="white" border={INK}>Renting attention</Sticker>
    </AbsoluteFill>
  );
};

// ---------- 6 · a celebrity visits once, posts three photos, and leaves ----------
const POSTS = [PHOTO.gorilla, PHOTO.falls, PHOTO.rafting];
const S_CELEB = () => {
  const t = useT();
  const s = spr(t, SH.celeb, SOFT);
  const leave = prog(t, T.leaves - 0.05, 0.9, Easing.in(Easing.cubic));
  const grey = prog(t, T.leaves + 0.2, 0.5);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 300, top: 500, transform: `translateY(${(1 - s) * 900}px)`, opacity: clamp(s * 2)}}>
        <Phone w={480}>
          <div style={{position: 'absolute', inset: 0, background: 'white'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '80px 26px 20px'}}>
              <div style={{width: 120, height: 120, borderRadius: 60, padding: 5, background: `conic-gradient(${GOLD}, ${RED}, ${GOLD})`, flex: 'none'}}>
                <div style={{width: '100%', height: '100%', borderRadius: '50%', background: '#2A2F33', border: '4px solid white', display: 'grid', placeItems: 'center', font: `900 34px ${SANS}`, color: GOLD}}>VIP</div>
              </div>
              <div>
                <div style={{font: `900 32px ${SANS}`, color: INK}}>celebrity</div>
                <div style={{font: `700 20px ${MONO}`, color: GREY}}>Posts: {t >= T.posts ? Math.min(3, 1 + Math.floor((t - T.posts) / 0.18)) : 0}</div>
              </div>
            </div>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 4, padding: 4}}>
              {POSTS.map((p, k) => {
                const at = T.posts + k * 0.18;
                return <div key={k} style={{height: 140, overflow: 'hidden', transform: `scale(${spr(t, at, BOUNCY)})`, filter: `grayscale(${grey})`}}><Photo src={p}/></div>;
              })}
              {Array.from({length: 9}, (_, k) => <div key={'e' + k} style={{height: 140, background: '#F0F2F5'}}/>)}
            </div>
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 40, textAlign: 'center', font: `800 22px ${MONO}`, color: GREY, letterSpacing: 2, opacity: grey}}>NOTHING SINCE</div>
          </div>
        </Phone>
      </div>
      <Sticker t={t} at={T.visits - 0.1} x={80} y={640} rot={-6} size={44} bg="white">Visits: <span style={{color: RED}}>1</span></Sticker>
      <Sticker t={t} at={T.three - 0.05} x={700} y={1180} rot={5} size={44} bg={GOLD}>3 photos</Sticker>
      {t >= T.leaves - 0.05 && leave < 1 && <div style={{position: 'absolute', left: lerp(540, 1200, leave), top: lerp(1560, 1100, leave), transform: `rotate(${60 - leave * 10}deg) scale(${lerp(1, 1.6, leave)})`}}><Plane size={110} color={INK}/></div>}
      <Sticker t={t} at={T.leaves + 0.25} x={90} y={1500} rot={-4} size={46} bg={INK} color="white">…and gone.</Sticker>
    </AbsoluteFill>
  );
};

// ---------- 7 · meanwhile, the best ad Uganda ever had… cost Shs 0 ----------
const S_FREE = () => {
  const t = useT();
  const s = spr(t, SH.free, BOUNCY);
  const play = 1 + Math.sin(t * 5) * 0.05;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 90, top: 560, width: 900, height: 620, transform: `rotate(-2deg) scale(${lerp(0.6, 1, s)})`, opacity: clamp(s * 2)}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 40, overflow: 'hidden', border: `7px solid ${INK}`, background: INK, boxShadow: '0 40px 90px rgba(19,23,24,.3)'}}>
          <Photo src={PHOTO.ghetto} pos="50% 40%" blur={26} style={{transform: 'scale(1.15)'}}/>
          <div style={{position: 'absolute', inset: 0, background: 'rgba(19,23,24,.25)'}}/>
          <div style={{position: 'absolute', left: '50%', top: '50%', width: 180, height: 180, borderRadius: 90, background: 'rgba(255,255,255,.92)', transform: `translate(-50%, -50%) scale(${play})`, display: 'grid', placeItems: 'center'}}>
            <svg width="80" height="80" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill={INK}/></svg>
          </div>
          <div style={{position: 'absolute', left: 30, bottom: 26, font: `800 24px ${MONO}`, color: 'white', letterSpacing: 3}}>THE BEST AD UGANDA EVER HAD</div>
          <div style={{position: 'absolute', right: 30, top: 26, padding: '6px 16px', borderRadius: 999, background: 'rgba(0,0,0,.55)', font: `800 22px ${MONO}`, color: 'white', letterSpacing: 2}}>REVEAL IN PART 2</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 540, top: 1390, transform: `translate(-50%, -50%) rotate(-5deg) scale(${spr(t, T.cost2 - 0.1, BOUNCY)})`, padding: '22px 50px', borderRadius: 28, background: MINT, border: `7px solid ${INK}`,
        boxShadow: '0 26px 54px rgba(19,23,24,.3)', whiteSpace: 'nowrap'}}>
        <div style={{font: `800 24px ${MONO}`, color: INK, letterSpacing: 4}}>COST</div>
        <div style={{font: `900 130px/1 ${SANS}`, color: INK, letterSpacing: -5}}>Shs 0</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 8 · Part 2 card ----------
const S_PART2 = () => {
  const t = useT();
  const a = spr(t, T.part - 0.1, BOUNCY);
  const load = prog(t, T.part, END - 0.3 - T.part, Easing.inOut(Easing.cubic));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 140, top: 640, width: 800, transform: `rotate(-3deg) scale(${lerp(0.6, 1, a)})`, opacity: clamp(a * 2)}}>
        <div style={{borderRadius: 48, background: GOLD, border: `8px solid white`, padding: '44px 50px', boxShadow: '0 40px 90px rgba(0,0,0,.45)'}}>
          <div style={{font: `800 26px ${MONO}`, color: INK, letterSpacing: 4}}>NEXT</div>
          <div style={{font: `900 180px/0.95 ${SANS}`, color: INK, letterSpacing: -8}}>Part 2</div>
          <div style={{marginTop: 18, minHeight: 160, font: `italic 400 76px/1 ${SERIF}`, color: INK}}>{typed(t, T.let - 0.05, T.itselfEnd, 'Let Uganda speak for itself.')}</div>
          <div style={{marginTop: 34, height: 22, borderRadius: 11, background: hexA(INK, 0.15), overflow: 'hidden'}}><div style={{width: `${load * 100}%`, height: '100%', background: INK}}/></div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 540, top: 1440, transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: 16, whiteSpace: 'nowrap', ...enter(t, T.let, 0.3)}}>
        <UgandaShape w={56} h={56} fill={GOLD} stroke="white" sw={3}/>
        <div style={{font: `700 28px ${MONO}`, color: 'rgba(255,255,255,.8)', letterSpacing: 3}}>EXPLORE UGANDA · THE UGC PLAN</div>
      </div>
    </AbsoluteFill>
  );
};

const SCENES = [
  {from: 0, theme: 'white', Comp: S_HOOK},
  {from: SH.khaled, theme: 'white', enter: 'swap', Comp: S_KHALED},
  {from: SH.cost, theme: 'white', enter: 'bloom', Comp: S_COST},
  {from: SH.history, theme: 'white', enter: 'swap', Comp: S_HISTORY},
  {from: SH.budget, theme: 'white', enter: 'swap', Comp: S_BUDGET},
  {from: SH.celeb, theme: 'white', enter: 'bloom', Comp: S_CELEB},
  {from: SH.free, theme: 'white', enter: 'swap', Comp: S_FREE},
  {from: SH.part2, theme: 'brand', enter: 'sphere', Comp: S_PART2},
];
const DARK = [[SH.part2 + 0.2, 1e9]];

const CUES = [
  ...stageCues(SCENES),
  c('whoosh_soft', T.who - 0.1, 0.6), c('pop_4', T.ug0 - 0.15, 0.7), ...[0, 1, 2].map((k) => c('whoosh_soft', T.world - 0.1 + k * 0.08, 0.3)),
  c('marker', T.dj, 0.7), c('pop_3', T.offic - 0.1, 0.6), c('pop_1', T.twelve - 0.1, 0.5), c('pop_1', T.twelve + 0.15, 0.5), c('whoosh', T.announced - 0.1, 0.5), c('pop_4', T.miami - 0.1, 0.7), c('pop_2', T.miami + 0.35, 0.5),
  c('whoosh', SH.cost, 0.5), ...ticks(SH.cost + 0.2, T.nobody - 0.05, 9, 'linear', 'tick_a', 0.25), c('strike', T.nobody - 0.05, 0.85),
  ...[0, 1, 2].map((k) => c('pop_3', [SH.history, T.kanye - 0.12, T.barca - 0.12][k], 0.6)), c('pop_1', T.y2016 + 0.15, 0.5),
  c('whoosh_soft', SH.budget, 0.5), ...ticks(T.two - 0.05, T.shillings + 0.3, 10, 'out', 'tick_b', 0.3), c('marker', T.influ - 0.1, 0.7), c('pop_2', T.foreign - 0.1, 0.5), c('alert', T.tv + 0.15, 0.5),
  c('pop_2', T.visits - 0.1, 0.5), ...[0, 1, 2].map((k) => c('pop_1', T.posts + k * 0.18, 0.45)), c('pop_3', T.three - 0.05, 0.5), c('whoosh', T.leaves - 0.05, 0.7), c('pop_1', T.leaves + 0.25, 0.5),
  c('pop_4', SH.free, 0.6), c('success', T.cost2 - 0.1, 0.7),
  c('pop_4', T.part - 0.1, 0.8), ...ticks(T.let, T.itselfEnd, 8, 'linear', 'tick_a', 0.3), c('success', T.itselfEnd, 0.6),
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
