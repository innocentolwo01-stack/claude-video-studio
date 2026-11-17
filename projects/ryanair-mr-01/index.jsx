// ryanair-mr-01 — If I Ran Ryanair's Ads, MR Motion style. Cue times come from the spoken words (words.json) via `w()`.
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Audio, Img, staticFile, Easing} from 'remotion';
import {C, SANS, SERIF, useT, prog, lerp, pop, enter, clamp, Stage, Captions, Card, Chip, Ripple} from '../../kit/kit.jsx';
import {StatCounter, Logo, HeadCursor} from '../../kit/components.jsx';
import {CheckList, ReactionPop} from '../../kit/notion-ui.jsx';
import {CommentCTA} from '../../kit/ui-v3.jsx';
import {Actor} from '../../kit/character.jsx';
import {FollowOutro} from '../../kit/cta-v3.jsx';
import {SoundLayer, MUSIC, c, ticks, typing, stageCues} from '../../kit/audio.jsx';
import {CAPS} from './caps.js';
import ENV from './envelope.json';
import WORDS from './words.json';
import META from './meta.json';

const RY = '#073590', RY_Y = '#F1C933';
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9']/g, '');
const w = (word, after = 0) => {
  const hit = WORDS.find((x) => x.t >= after - 1e-6 && norm(x.w).startsWith(norm(word)));
  if (!hit) throw new Error(`cue word not found: ${word} after ${after}`);
  return hit.t;
};

// ---------- cue sheet ----------
const T = {};
T.ry = w("Ryanair's"); T.prices = w('prices', T.ry); T.ads = w('ads', T.prices + 0.3);
T.this = w('This'); T.biggest = w('biggest', T.this); T.n208 = w('208', T.this); T.year = w('year', T.n208);
T.known = w('Known'); T.cheap = w('cheap', T.known); T.very = w('very', T.cheap); T.meals = w('meals', T.very); T.frills = w('frills', T.meals);
T.sizer = w('sizer', T.frills); T.ruined = w('ruined', T.sizer);
T.man = w('man', T.ruined); T.michael = w('Michael', T.man); T.boss = w('boss', T.michael); T.model = w('model', T.boss);
T.but = w('But', T.model); T.genius = w('genius', T.but); T.knows = w('knows', T.genius); T.think = w('think', T.knows); T.play = w('play', T.think);
T.your = w('Your', T.play); T.fit = w('fit', T.your); T.joke = w('joke', T.fit);
T.thats = w("That's", T.joke); T.ry2 = w('Ryanair', T.thats); T.fav = w('favourite', T.ry2); T.words = w('words', T.fav);
T.paid = w('paid', T.words); T.price = w('price', T.paid); T.dest = w('destination', T.price); T.sale = w('sale', T.dest);
T.so = w('So', T.sale); T.voice = w('voice', T.so); T.paid2 = w('paid', T.voice); T.own = w('Own', T.paid2); T.sell = w('sell', T.own);
T.click = w('price', T.sell); T.pers = w('personality', T.click); T.comeback = w('comeback', T.pers);
T.follow = w('Follow', T.comeback); T.comment = w('comment', T.follow); T.ryLast = w('Ryanair', T.comment);

const VOICE_END = META.duration;
const OUTRO = VOICE_END + 0.15;
const T_FOL = {at: OUTRO + 0.04, fill: OUTRO + 0.31, button: OUTRO + 0.71, cursorIn: OUTRO + 0.85, click: OUTRO + 1.31, handle: OUTRO + 1.77};
const END = OUTRO + 3.9;

const Glow = ({x, y, r, a = 0.16, color = '#3B72E5'}) => (
  <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: `radial-gradient(circle, ${color}${Math.round(a * 255).toString(16).padStart(2, '0')} 0%, ${color}00 68%)`}}/>
);
const RyLogo = ({size = 60}) => <Logo src="logos/ryanair.svg" size={size} radius={0}/>;
// Simple Icons are one colour (black): tint to Ryanair navy (or yellow on dark) with a CSS filter-free mask.
const RyMark = ({size = 60, color = RY}) => (
  <div style={{width: size, height: size, background: color, WebkitMaskImage: `url(${staticFile('logos/ryanair.svg')})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center', flex: 'none'}}/>
);
const LogoTile = ({t, at, x, y, size = 230, dark = false}) => {
  const s = pop(t, at, 0.3);
  if (t < at) return null;
  return (
    <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: size * 0.22, background: 'white', border: `2px solid ${C.edge}`,
      boxShadow: dark ? `0 0 80px ${RY}aa` : '0 22px 60px rgba(0,0,0,.10)', display: 'grid', placeItems: 'center', transform: `scale(${s})`}}>
      <RyMark size={size * 0.62}/>
    </div>
  );
};

// pill with optional lock / selection
const Pill = ({t, at, label, icon, selectAt, x, y, size = 46}) => {
  if (t < at) return null;
  const sel = selectAt !== undefined && t >= selectAt;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${pop(t, at)})`, display: 'flex', alignItems: 'center', gap: 14, padding: '18px 34px', borderRadius: 999,
      background: sel ? `${C.blue}18` : 'white', border: `2.5px solid ${sel ? C.blue : C.edge}`, boxShadow: '0 16px 40px rgba(0,0,0,.08)', font: `700 ${size}px ${SANS}`, color: C.ink}}>
      {icon && <span style={{fontSize: size * 0.85}}>{icon}</span>}{label}
      {sel && <>
        <span style={{position: 'absolute', left: -9, top: -9, width: 18, height: 18, borderRadius: 9, background: C.blue, border: '3px solid white'}}/>
        <span style={{position: 'absolute', right: -9, bottom: -9, width: 18, height: 18, borderRadius: 9, background: C.blue, border: '3px solid white'}}/>
      </>}
    </div>
  );
};

// ---------- 1 · hook ----------
const S_HOOK = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Glow x={540} y={760} r={520} a={0.12} color={RY}/>
      <LogoTile t={t} at={T.ry} x={540} y={720} size={260}/>
      <Pill t={t} at={T.prices - 0.05} label="Prices" icon="🔒" x={330} y={1080}/>
      <Pill t={t} at={T.ads - 0.6} label="Ads" icon="📣" selectAt={T.ads} x={760} y={1080}/>
      <HeadCursor t={t} from={T.ads - 0.55} path={[[1000, 1500, T.ads - 0.55], [800, 1095, T.ads - 0.05]]} clicks={[T.ads]} size={130}/>
      <Ripple t={t} at={T.ads} x={800} y={1095}/>
    </AbsoluteFill>
  );
};

// ---------- 2 · profile card → 208M ----------
const S_WHO = () => {
  const t = useT();
  const out = prog(t, T.n208 - 0.15, 0.25, Easing.in(Easing.cubic));
  return (
    <AbsoluteFill>
      {out < 1 && (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - out, filter: `blur(${out * 12}px)`}}>
          <Card t={t} at={T.this} x={140} y={560} w={800} h={420}>
            <div style={{display: 'flex', alignItems: 'center', gap: 28, padding: '44px 44px 26px'}}>
              <div style={{width: 132, height: 132, borderRadius: 66, background: '#F5F7FC', border: `2px solid ${C.edge}`, display: 'grid', placeItems: 'center'}}><RyMark size={84}/></div>
              <div>
                <div style={{font: `800 54px ${SANS}`, color: RY}}>Ryanair</div>
                <div style={{font: `500 26px ${SANS}`, color: C.inkDim}}>Airline group · Dublin</div>
              </div>
            </div>
            <div style={{padding: '0 44px', display: 'flex', gap: 14, flexWrap: 'wrap'}}>
              {t >= T.biggest && <span style={{transform: `scale(${pop(t, T.biggest)})`, display: 'inline-block'}}><Chip color="white" bg={RY} style={{font: `700 26px ${SANS}`, padding: '10px 20px'}}>🏆 Europe's biggest airline group</Chip></span>}
            </div>
          </Card>
        </div>
      )}
      <StatCounter t={t} at={T.n208 - 0.2} to={208} suffix="M" dur={0.9} label="PASSENGERS · FY26" color={RY} solid cy={900} r={250} icon="✈"/>
    </AbsoluteFill>
  );
};

// ---------- 3 · cheap → checklist ----------
const S_CHEAP = () => {
  const t = useT();
  const listAt = T.meals - 0.5;
  const stamp = prog(t, T.ruined, 0.22, Easing.out(Easing.back(2)));
  return (
    <AbsoluteFill>
      {t < listAt && t >= T.cheap && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center', transform: `scale(${pop(t, T.cheap)})`}}>
          <span style={{font: `800 190px ${SANS}`, color: C.ink, letterSpacing: -6}}>€</span>
          <span style={{font: `italic 400 210px ${SERIF}`, color: C.blue}}>{t >= T.very ? 'very cheap' : 'cheap'}</span>
        </div>
      )}
      {t >= listAt && (
        <Card t={t} at={listAt} x={110} y={600} w={860} h={520}>
          <div style={{padding: '30px 40px 0', font: `700 30px ${SANS}`, color: C.inkDim, display: 'flex', alignItems: 'center', gap: 14}}><RyMark size={40}/> Known for</div>
        </Card>
      )}
      {t >= listAt && <CheckList t={t} at={listAt + 0.1} x={170} y={720} size={56} items={[
        {text: 'No free meals', checkAt: T.meals},
        {text: 'No-frills seats', checkAt: T.frills},
        {text: 'The bag sizer', checkAt: T.sizer},
      ]}/>}
      {t >= T.ruined && (
        <div style={{position: 'absolute', left: 560, top: 980, transform: `rotate(-8deg) scale(${lerp(1.8, 1, stamp)})`, opacity: clamp(stamp * 2), padding: '8px 20px',
          border: `5px solid ${C.red}`, borderRadius: 12, color: C.red, background: 'rgba(255,255,255,.92)', font: `900 40px ${SANS}`, letterSpacing: 2}}>RUINED HOLIDAYS</div>
      )}
    </AbsoluteFill>
  );
};

// ---------- 4 · O'Leary ----------
const S_OLEARY = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Card t={t} at={T.man} x={140} y={520} w={800} h={700}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 50}}>
          <div style={{width: 300, height: 300, borderRadius: 150, overflow: 'hidden', border: `5px solid ${RY}`, boxShadow: `0 0 0 10px ${RY}18`, transform: `scale(${pop(t, T.michael, 0.32)})`}}>
            <Img src={staticFile('projects/ryanair-mr-01/oleary.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 20%'}}/>
          </div>
          <div style={{marginTop: 30, font: `800 56px ${SANS}`, color: C.ink, ...enter(t, T.michael + 0.1)}}>Michael O'Leary</div>
          <div style={{marginTop: 6, font: `500 30px ${SANS}`, color: C.inkDim, ...enter(t, T.michael + 0.2)}}>Group CEO · Ryanair</div>
          {t >= T.boss && <div style={{marginTop: 30, transform: `scale(${pop(t, T.boss)})`}}><Chip color={C.blue} bg={`${C.blue}14`} border={C.blue} style={{font: `700 28px ${SANS}`, padding: '12px 22px'}}>No frills → business model</Chip></div>}
        </div>
      </Card>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1240, textAlign: 'center', font: `500 20px ${SANS}`, color: C.inkDim}}>Photo: Wikimedia Commons, CC BY 2.0</div>
    </AbsoluteFill>
  );
};

// ---------- 5 · dark chapter: they know what you think ----------
const COMPLAINTS = [['💸', 'Hidden fees?', 360, 760], ['🦵', 'Tight legroom', 700, 930], ['🧳', 'My bag didn’t fit', 380, 1110], ['📍', 'Airport miles away', 690, 1290]];
const S_KNOW = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Glow x={540} y={1020} r={560} a={0.3} color={RY}/>
      {COMPLAINTS.map(([ic, txt, x, y], i) => {
        const at = T.knows + i * 0.22;
        if (t < at) return null;
        const own = t >= T.play + i * 0.08;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${pop(t, at)}) rotate(${own ? 0 : (i % 2 ? 3 : -3)}deg)`,
            display: 'flex', alignItems: 'center', gap: 14, padding: '18px 30px', borderRadius: 22, background: own ? `${C.blue}30` : C.card, border: `2px solid ${own ? C.blue : C.cardLine}`,
            font: `700 40px ${SANS}`, color: 'white', whiteSpace: 'nowrap'}}>
            <span>{ic}</span>{txt}{own && <span style={{marginLeft: 8, color: RY_Y, transform: `scale(${pop(t, T.play + i * 0.08)})`}}>✓ owned</span>}
          </div>
        );
      })}
      <LogoTile t={t} at={T.genius - 0.1} x={540} y={540} size={170} dark/>
    </AbsoluteFill>
  );
};

// ---------- 6 · bag sizer ----------
const S_BAG = () => {
  const t = useT();
  const drop = prog(t, T.your + 0.1, 0.45, Easing.in(Easing.cubic));
  const squish = t >= T.fit ? 1 + 0.06 * Math.sin((t - T.fit) * 30) * Math.exp(-(t - T.fit) * 4) : 1;
  return (
    <AbsoluteFill>
      <Card t={t} at={T.your - 0.15} x={190} y={640} w={700} h={760}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 26, textAlign: 'center', font: `700 28px ${SANS}`, color: C.inkDim}}>Bag sizer · 40 × 20 × 25</div>
      </Card>
      {/* sizer frame */}
      <div style={{position: 'absolute', left: 330, top: 900, width: 420, height: 380, border: `10px solid ${RY_Y}`, borderTop: 'none', borderRadius: '0 0 16px 16px', background: '#FFF8DC'}}/>
      {/* bag */}
      <div style={{position: 'absolute', left: 300, top: lerp(420, 760, drop), width: 480, height: 300, borderRadius: 40, background: RY, transform: `scaleY(${squish})`, transformOrigin: 'bottom',
        boxShadow: '0 20px 40px rgba(0,0,0,.2)', display: 'grid', placeItems: 'center'}}>
        <div style={{width: 160, height: 46, borderRadius: 23, border: '10px solid #0A2A6E', position: 'absolute', top: -38}}/>
        <RyMark size={110} color={RY_Y}/>
      </div>
      {t >= T.fit && <div style={{position: 'absolute', left: 760, top: 760, transform: `rotate(10deg) scale(${pop(t, T.fit)})`, font: `900 46px ${SANS}`, color: C.red}}>✕ too big</div>}
      <ReactionPop t={t} at={T.joke} emoji="😂" from={1} to={99} x={540} y={1500} size={0.9}/>
    </AbsoluteFill>
  );
};

// ---------- 7 · Europe's favourite ----------
const S_FAV = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Glow x={540} y={960} r={560} a={0.14} color={RY}/>
      <LogoTile t={t} at={T.ry2} x={540} y={700} size={240}/>
      {t >= T.fav && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 900, textAlign: 'center', ...enter(t, T.fav)}}>
          <div style={{font: `800 76px ${SANS}`, color: C.ink, letterSpacing: -1.5}}>Europe's</div>
          <div style={{font: `italic 400 120px ${SERIF}`, color: C.blue, marginTop: -10}}>favourite airline*</div>
        </div>
      )}
      {t >= T.words && <div style={{position: 'absolute', left: 0, right: 0, top: 1170, textAlign: 'center', transform: `scale(${pop(t, T.words)})`}}>
        <Chip style={{font: `600 28px ${SANS}`, padding: '10px 20px'}}>* their words, not mine</Chip></div>}
    </AbsoluteFill>
  );
};

// ---------- 8–9 · one ad card that morphs (illustration, not a real Ryanair ad) ----------
const AdCard = ({t, at, x = 190, y = 560, w: W = 700, mode, lines, scale = 1, shown = [0, 0, 0], tag}) => (
  <Card t={t} at={at} x={x} y={y} w={W} h={W * 0.98} style={{transform: `scale(${scale})`, transformOrigin: 'top center'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '20px 26px', borderBottom: `1.5px solid ${C.line}`}}>
      <div style={{width: 52, height: 52, borderRadius: 26, background: '#F5F7FC', border: `2px solid ${C.edge}`, display: 'grid', placeItems: 'center'}}><RyMark size={34}/></div>
      <div><div style={{font: `700 24px ${SANS}`}}>Ryanair</div><div style={{font: `500 18px ${SANS}`, color: C.inkDim}}>Sponsored</div></div>
      {tag && <span style={{marginLeft: 'auto'}}><Chip style={{font: `600 18px ${SANS}`}}>{tag}</Chip></span>}
    </div>
    <div style={{position: 'relative', height: W * 0.5, background: mode === 'new' ? `linear-gradient(160deg, ${RY} 0%, #0B4BC2 100%)` : 'linear-gradient(180deg, #8EC5F7 0%, #DCEFFE 100%)', display: 'grid', placeItems: 'center'}}>
      <span style={{fontSize: 120}}>{mode === 'new' ? '🧳' : '✈️'}</span>
    </div>
    <div style={{padding: '22px 30px'}}>
      {lines.map((l, i) => (
        <div key={i} style={{font: i === 0 ? `800 ${mode === 'new' ? 44 : 64}px ${mode === 'new' ? SANS : SANS}` : `600 30px ${SANS}`, color: i === 0 ? (mode === 'new' ? C.ink : RY) : C.inkDim,
          marginTop: i ? 8 : 0, opacity: shown[i] ? 1 : 0, filter: shown[i] ? 'none' : 'blur(8px)', lineHeight: 1.15}}>{l}</div>
      ))}
    </div>
  </Card>
);
const S_PAID = () => {
  const t = useT();
  const dup = prog(t, T.sale + 0.5, 0.35);
  return (
    <AbsoluteFill>
      {dup > 0 && [-1, 1].map((d) => (
        <div key={d} style={{position: 'absolute', inset: 0, transform: `translateX(${d * dup * 250}px) rotate(${d * dup * 6}deg) scale(0.86)`, opacity: dup}}>
          <AdCard t={t} at={0} lines={['Cheap flights', 'Somewhere sunny', 'Sale ends tonight']} shown={[1, 1, 1]}/>
        </div>
      ))}
      <AdCard t={t} at={T.paid - 0.2} lines={['Cheap flights', 'Somewhere sunny', 'Sale ends tonight']} shown={[t >= T.price, t >= T.dest, t >= T.sale]} tag="Illustration"/>
      {t >= T.sale + 0.55 && <div style={{position: 'absolute', left: 0, right: 0, top: 1420, textAlign: 'center', transform: `scale(${pop(t, T.sale + 0.55)})`}}>
        <Chip color="white" bg={C.ink} style={{font: `800 34px ${SANS}`, padding: '12px 26px'}}>🔁 REPEAT</Chip></div>}
    </AbsoluteFill>
  );
};
const NEW = ['Your bag won’t fit.', 'Your budget will.', 'Cheap flights. No apologies.'];
const S_DO = () => {
  const t = useT();
  const editAt = T.voice;
  return (
    <AbsoluteFill>
      <AdCard t={t} at={T.so - 0.15} mode={t >= editAt + 0.3 ? 'new' : 'old'} lines={t >= editAt + 0.3 ? NEW : ['Cheap flights', 'Somewhere sunny', 'Sale ends tonight']}
        shown={t >= editAt + 0.3 ? [t >= editAt + 0.3, t >= T.paid2, t >= T.own - 0.1] : [1, 1, 1]} tag="Concept"/>
      <HeadCursor t={t} from={editAt - 0.4} path={[[980, 1600, editAt - 0.4], [800, 880, editAt + 0.2]]} clicks={[editAt + 0.25]} size={120}/>
      <Ripple t={t} at={editAt + 0.25} x={800} y={880}/>
      {t >= T.own && <div style={{position: 'absolute', left: 140, top: 1420, transform: `rotate(-3deg) scale(${pop(t, T.own)})`}}><Chip color="white" bg={C.blue} style={{font: `800 36px ${SANS}`, padding: '14px 26px'}}>Own the joke</Chip></div>}
      {t >= T.sell && <div style={{position: 'absolute', left: 560, top: 1440, transform: `rotate(3deg) scale(${pop(t, T.sell)})`}}><Chip color={C.ink} bg={RY_Y} style={{font: `800 36px ${SANS}`, padding: '14px 26px'}}>Sell the seat</Chip></div>}
    </AbsoluteFill>
  );
};

// ---------- 10 · price vs personality ----------
const Duo = ({t, at, x, icon, top, bottom, accent}) => (
  <Card t={t} at={at} x={x} y={700} w={420} h={520}>
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 50}}>
      <div style={{fontSize: 110}}>{icon}</div>
      <div style={{marginTop: 20, font: `700 34px ${SANS}`, color: C.inkDim}}>{top}</div>
      <div style={{marginTop: 4, font: `italic 400 76px ${SERIF}`, color: accent}}>{bottom}</div>
    </div>
  </Card>
);
const S_CLICK = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Duo t={t} at={T.click} x={90} icon="💶" top="Price gets the" bottom="click" accent={C.ink}/>
      <Duo t={t} at={T.pers} x={570} icon="😏" top="Personality gets the" bottom="comeback" accent={C.blue}/>
    </AbsoluteFill>
  );
};

// ---------- 11 · CTA + follow outro ----------
const HEAD = [540, 760];
const S_CTA = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <CommentCTA t={t} at={T.follow} keyword="RYANAIR" typeAt={T.comment} sendAt={T.ryLast + 0.45} guideAt={T.ryLast + 0.75} head={HEAD}/>
      <Actor t={t} appear={T.follow} size={240} badge={1} ring={C.blue} boil={0.4} trail={false} envelope={ENV} boops={[T.ryLast + 0.85]} path={[{t: 0, x: HEAD[0], y: HEAD[1]}]}
        states={[{from: T.follow, to: T.ryLast + 0.8, mood: 'talk', look: [540, 1350]}, {from: T.ryLast + 0.8, to: END, mood: 'happy'}]}/>
    </AbsoluteFill>
  );
};
const S_OUTRO = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Glow x={540} y={900} r={640} a={0.16 * prog(t, OUTRO, 0.4)}/>
      <FollowOutro t={t} T={T_FOL}/>
      <Actor t={t} appear={T_FOL.at + 0.04} size={210} badge={1} ring={C.blue} boil={0.4} trail={false} boops={[T_FOL.click + 0.04, T_FOL.handle]} path={[{t: 0, x: 540, y: 700}]}
        states={[{from: T_FOL.at, to: T_FOL.click, look: [540, 1170]}, {from: T_FOL.click, to: T_FOL.handle + 0.5, mood: 'happy'}, {from: T_FOL.handle + 0.5, to: END, look: [540, 1450]}]}/>
    </AbsoluteFill>
  );
};

const SCENES = [
  {from: 0, theme: 'white', Comp: S_HOOK},
  {from: T.this - 0.1, theme: 'white', enter: 'swap', Comp: S_WHO},
  {from: T.known - 0.1, theme: 'white', enter: 'swap', Comp: S_CHEAP},
  {from: T.man - 0.1, theme: 'white', enter: 'swap', Comp: S_OLEARY},
  {from: T.but - 0.05, theme: 'dark', enter: 'sphere', Comp: S_KNOW},
  {from: T.your - 0.2, theme: 'white', enter: 'bloom', Comp: S_BAG},
  {from: T.thats - 0.1, theme: 'white', enter: 'swap', Comp: S_FAV},
  {from: T.paid - 0.3, theme: 'white', enter: 'swap', Comp: S_PAID},
  {from: T.so - 0.1, theme: 'white', enter: 'swap', Comp: S_DO},
  {from: T.click - 0.1, theme: 'white', enter: 'swap', Comp: S_CLICK},
  {from: T.follow - 0.15, theme: 'white', enter: 'swap', Comp: S_CTA},
  {from: OUTRO, theme: 'white', enter: 'swap', Comp: S_OUTRO},
];

const CUES = [
  ...stageCues(SCENES),
  c('pop_3', T.ry), c('pop_1', T.prices), c('pop_2', T.ads - 0.6), c('whoosh_soft', T.ads - 0.55, 0.6), c('click', T.ads), c('pop_4', T.ads + 0.05),
  c('whoosh_soft', T.this, 0.7), c('pop_2', T.biggest), ...ticks(T.n208 + 0.05, T.n208 + 0.95, 12, 'out', 'tick_a', 0.4), c('success', T.n208 + 0.95, 0.7),
  c('pop_3', T.cheap), c('pop_4', T.very), c('success', T.meals, 0.5), c('success', T.frills, 0.5), c('success', T.sizer, 0.5), c('strike', T.ruined), c('alert', T.ruined + 0.02, 0.5),
  c('whoosh_soft', T.man, 0.7), c('pop_3', T.michael), c('pop_2', T.boss),
  c('pop_1', T.knows), c('pop_2', T.knows + 0.22), c('pop_3', T.knows + 0.44), c('pop_4', T.knows + 0.66), c('toggle', T.play), c('toggle', T.play + 0.16, 0.7),
  c('whoosh_soft', T.your + 0.1, 0.7), c('strike', T.fit), c('pop_4', T.joke),
  c('pop_3', T.ry2), c('pop_2', T.fav), c('pop_1', T.words, 0.7),
  c('pop_1', T.price), c('pop_2', T.dest), c('pop_3', T.sale), c('whoosh', T.sale + 0.5, 0.6),
  c('whoosh_soft', T.voice - 0.4, 0.6), c('click', T.voice + 0.25), c('pop_2', T.own), c('pop_3', T.sell),
  c('pop_2', T.click), c('pop_4', T.pers),
  c('whoosh_soft', T.follow, 0.7), ...typing(T.comment, 'RYANAIR', 1 / 0.3 * 7 / 7 * 23, 0.6), c('send', T.ryLast + 0.45), c('pop_3', T.ryLast + 0.75), c('notify', T.ryLast + 1.25, 0.7),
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
