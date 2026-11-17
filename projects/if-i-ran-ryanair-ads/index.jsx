// If I Ran Ryanair's Ads — Vox collage reel. Cue times come from the spoken words (words.json) via `w()`.
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Audio, Img, staticFile} from 'remotion';
import {useT} from '../../kit-vox/time.js';
import {onTwos, stepProg, popStep, boil, lerp, clamp} from '../../kit-vox/tokens.js';
import {PaperBg, Stamp, tornPolygon} from '../../kit-vox/surfaces.jsx';
import {TapeHeadline, Subhead, MarkerNote} from '../../kit-vox/type.jsx';
import {VoxCaptions} from '../../kit-vox/captions.jsx';
import {Counter} from '../../kit-vox/info.jsx';
import {CoverImage} from '../../kit-vox/media.jsx';
import {SoundLayer, MUSIC, c, ticks} from '../../kit/audio.jsx';
import {CAPS} from './caps.js';
import WORDS from './words.json';
import META from './meta.json';

const NAVY = '#073590', YELLOW = '#F1C933', INK = '#111111', CREAM = '#F3EBDD', RED = '#D21F26';
const IMG = (f) => `projects/if-i-ran-ryanair-ads/img/${f}`;
const PHOTO = 'projects/if-i-ran-ryanair-ads/photos/01-michael-o-leary-2015-cropped.cut.png';

// time of the first spoken word starting with `word` (case/punctuation-insensitive) at or after `after`
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9']/g, '');
export const w = (word, after = 0) => {
  const hit = WORDS.find((x) => x.t >= after - 1e-6 && norm(x.w).startsWith(norm(word)));
  if (!hit) throw new Error(`cue word not found: ${word} after ${after}`);
  return hit.t;
};

const VOICE_END = META.duration;

// ---------- cue sheet (all from the voice) ----------
const T = {};
T.hook = 0;
T.this = w('This');
T.biggest = w('biggest', T.this);
T.two = w('Two', T.this);
T.known = w('Known');
T.meals = w('meals', T.known);
T.frills = w('frills', T.known);
T.sizer = w('sizer', T.known);
T.ruined = w('ruined', T.sizer);
T.man = w('man', T.sizer);
T.michael = w('Michael', T.man);
T.boss = w('boss', T.michael);
T.genius = w('genius', T.boss);
T.knows = w('knows', T.genius);
T.play = w('play', T.knows);
T.bag = w('bag', T.play);
T.joke = w('joke', T.bag);
T.makes = w('makes', T.joke);
T.favourite = w('favourite', T.makes);
T.words = w('words', T.favourite);
T.paid = w('paid', T.words);
T.price = w('Price', T.paid);
T.dest = w('Destination', T.paid);
T.sale = w('Sale', T.dest);
T.so = w('So', T.sale);
T.own = w('Own', T.so);
T.sell = w('Sell', T.own);
T.click = w('Price', T.sell);
T.comeback = w('comeback', T.click);
T.follow = w('Follow', T.comeback);
T.comment = w('comment', T.follow);
const END = VOICE_END + 1.6;

// ---------- building blocks ----------
// Poster card: the image on a torn cream rim, slight rotation, stepped push-in, enters on twos.
const Poster = ({t, at, src, x = 60, y = 230, w: W = 960, h, rot = -2, seed = 3, push = 0.04, until}) => {
  const p = stepProg(t, at, 0.27);
  if (p <= 0) return null;
  const [bx, by, br] = boil(t, seed, 0.6);
  const z = 1 + push * clamp((onTwos(t) - at) / Math.max(0.5, (until ?? at + 4) - at));
  const clip = tornPolygon(W, h, seed, 12, 12);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: h, transform: `translate(${bx}px, ${(1 - p) * 140 + by}px) rotate(${rot + br + (1 - p) * 4}deg) scale(${z})`}}>
      <div style={{position: 'absolute', inset: 0, transform: 'translate(12px, 16px)', background: 'rgba(0,0,0,.4)', clipPath: clip, filter: 'blur(2px)'}}/>
      <div style={{position: 'absolute', inset: 0, background: '#FAF6EC', clipPath: clip, padding: 14, boxSizing: 'border-box'}}>
        <CoverImage src={src} w={W - 28} h={h - 28}/>
      </div>
    </div>
  );
};

// Full-bleed image with a stepped Ken Burns push.
const Bleed = ({t, at, src, dur = 6, from = 1.04, to = 1.12, origin = '50% 40%'}) => {
  const z = lerp(from, to, clamp((onTwos(t) - at) / dur));
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: origin}}><CoverImage src={src} w={1080} h={1920}/></div>
    </AbsoluteFill>
  );
};

// Scene stage: each scene enters as a torn paper sheet sliding up over the previous one (0.3 s, on twos).
const Stage = ({scenes}) => {
  const t = useT();
  return scenes.map((s, i) => {
    const next = scenes[i + 1];
    if (t < s.from - 0.01 || (next && t >= next.from + 0.31)) return null;
    const p = i === 0 ? 1 : stepProg(t, s.from, 0.3);
    const clip = i === 0 ? undefined : tornPolygon(1080, 2200, 70 + i, 26, 22);
    return (
      <div key={i} style={{position: 'absolute', left: 0, top: (1 - p) * 1920 - (i === 0 ? 0 : 140), width: 1080, height: i === 0 ? 1920 : 2200, clipPath: clip, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: i === 0 ? 0 : 140, width: 1080, height: 1920}}><s.Comp t={t}/></div>
      </div>
    );
  });
};

// ---------- scenes ----------
const S_Hook = ({t}) => (
  <AbsoluteFill>
    <PaperBg t={t} color={NAVY}/>
    <Poster t={t} at={0.0} src={IMG('poster-hook.png')} y={170} h={1280} until={T.this}/>
  </AbsoluteFill>
);

const S_Biggest = ({t}) => (
  <AbsoluteFill>
    <Bleed t={t} at={T.this} src={IMG('plane-landing.png')} dur={T.known - T.this}/>
    <TapeHeadline t={t} at={T.biggest} y={1180} lines={["EUROPE'S BIGGEST", 'AIRLINE']} color={YELLOW} ink={NAVY} size={104}/>
    <Counter t={t} at={T.two} to={208} suffix="M" dur={0.8} x={540} y={1530} size={150} bg={CREAM} color={NAVY}/>
    <Subhead t={t} at={T.two + 0.6} y={1640} x={240} w={600} align="center" text="passengers last year (FY26)" bg="transparent" color={CREAM} size={34}/>
  </AbsoluteFill>
);

const S_Known = ({t}) => (
  <AbsoluteFill>
    <PaperBg t={t} color={NAVY}/>
    <Poster t={t} at={T.known} src={IMG('formula.png')} x={70} y={150} w={940} h={1110} rot={-2} seed={5} until={T.sizer}/>
    <Poster t={t} at={T.meals - 0.1} src={IMG('checklist.png')} x={110} y={820} w={860} h={700} rot={3} seed={7} until={T.sizer}/>
  </AbsoluteFill>
);

const S_Sizer = ({t}) => (
  <AbsoluteFill>
    <Bleed t={t} at={T.sizer} src={IMG('suitcase-sizer.png')} dur={T.man - T.sizer} origin="50% 45%"/>
    <Stamp t={t} at={T.ruined} x={700} y={1560} text="TOO BIG" size={84} color={RED} rotate={-10}/>
  </AbsoluteFill>
);

const S_OLeary = ({t}) => {
  const p = stepProg(t, T.michael, 0.3);
  return (
    <AbsoluteFill>
      <PaperBg t={t} color={YELLOW}/>
      {p > 0 && (
        <div style={{position: 'absolute', left: 90, top: 560, width: 900, height: 900, transform: `translateY(${(1 - p) * 220}px) rotate(-2deg)`,
          filter: 'drop-shadow(7px 0 0 #fff) drop-shadow(-7px 0 0 #fff) drop-shadow(0 7px 0 #fff) drop-shadow(0 -7px 0 #fff) drop-shadow(14px 18px 0 rgba(0,0,0,.35))'}}>
          <Img src={staticFile(PHOTO)} style={{width: '100%', height: '100%', objectFit: 'contain', filter: 'grayscale(1) contrast(1.25)'}}/>
        </div>
      )}
      <TapeHeadline t={t} at={T.michael} y={230} lines={["MICHAEL", "O'LEARY"]} color={CREAM} ink={NAVY} size={130}/>
      <MarkerNote t={t} at={T.boss} kind="arrow" x={760} y={600} w={-140} h={170} color={RED} label="" />
      <Subhead t={t} at={T.boss} y={1500} x={140} w={800} align="center" text="Group CEO · turned 'no frills' into a business model" bg={NAVY} color={CREAM} size={38}/>
      <div style={{position: 'absolute', right: 30, bottom: 360, font: '500 20px Manrope', color: INK, opacity: 0.6}}>Photo: Wikimedia Commons, CC BY 2.0</div>
    </AbsoluteFill>
  );
};

const S_Genius = ({t}) => (
  <AbsoluteFill>
    <PaperBg t={t} color={RED}/>
    <Poster t={t} at={T.genius} src={IMG('poster-nofilter.png')} y={200} h={1280} rot={2} seed={9} until={T.bag}/>
    <MarkerNote t={t} at={T.play} kind="circle" x={150} y={240} w={790} h={300} color={YELLOW} stroke={11}/>
  </AbsoluteFill>
);

// bag sizer sequence: quick cuts on the spoken beats
const S_Bag = ({t}) => {
  const k = t < T.joke - 0.25 ? 1 : t < T.joke + 0.35 ? 2 : 3;
  return (
    <AbsoluteFill>
      <Bleed t={t} at={T.bag} src={IMG(`sizer-${k}.png`)} dur={3} from={1.02} to={1.08}/>
    </AbsoluteFill>
  );
};

const S_Favourite = ({t}) => (
  <AbsoluteFill>
    <PaperBg t={t} color={NAVY}/>
    <Poster t={t} at={T.makes} src={IMG('poster-hook.png')} x={140} y={520} w={800} h={1066} rot={-4} seed={13} until={T.paid}/>
    <TapeHeadline t={t} at={T.favourite} y={220} lines={["EUROPE'S FAVOURITE", 'AIRLINE*']} color={YELLOW} ink={NAVY} size={100}/>
    {t >= T.words && <div style={{position: 'absolute', left: 620, top: 470, font: '400 64px "Caveat Brush"', color: CREAM, transform: `rotate(-6deg) scale(${popStep(t, T.words)})`}}>*their words</div>}
  </AbsoluteFill>
);

// their paid ads: the frames on the user's board get the three beats of the narration (placeholder until real ads arrive)
const Note = ({t, at, text, x, y, rot}) => {
  const s = popStep(t, at);
  if (!s) return null;
  return <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${s})`, background: INK, color: YELLOW, padding: '8px 22px', font: '400 72px Anton', letterSpacing: 1}}>{text}</div>;
};
const S_Paid = ({t}) => (
  <AbsoluteFill>
    <PaperBg t={t} color={YELLOW}/>
    <Poster t={t} at={T.paid - 0.1} src={IMG('poster-paidsocial.png')} y={180} h={1280} rot={-1} seed={17} until={T.so}/>
    <Note t={t} at={T.price} text="PRICE." x={150} y={700} rot={-4}/>
    <Note t={t} at={T.dest} text="DESTINATION." x={330} y={880} rot={3}/>
    <Note t={t} at={T.sale} text="SALE ENDS TONIGHT." x={130} y={1070} rot={-2}/>
    <Stamp t={t} at={T.sale + 0.5} x={760} y={1300} text="REPEAT" color={RED} size={70}/>
  </AbsoluteFill>
);

const S_Do = ({t}) => (
  <AbsoluteFill>
    <PaperBg t={t} color={NAVY}/>
    <Poster t={t} at={T.so} src={IMG('poster-smallprice.png')} y={170} h={1280} rot={-2} seed={19} until={T.click}/>
    <TapeHeadline t={t} at={T.own} y={1180} lines={['OWN THE JOKE.']} color={YELLOW} ink={NAVY} size={96}/>
    <TapeHeadline t={t} at={T.sell} y={1320} lines={['SELL THE SEAT.']} color={CREAM} ink={NAVY} size={96} rotate={2}/>
  </AbsoluteFill>
);

const S_Click = ({t}) => (
  <AbsoluteFill>
    <PaperBg t={t} color={YELLOW}/>
    <TapeHeadline t={t} at={T.click} y={420} lines={['PRICE GETS', 'THE CLICK.']} color={CREAM} ink={NAVY} size={124}/>
    <TapeHeadline t={t} at={T.comeback - 0.6} y={900} lines={['PERSONALITY GETS', 'THE COMEBACK.']} color={NAVY} ink={YELLOW} size={112} rotate={2}/>
    <MarkerNote t={t} at={T.comeback} kind="underline" x={150} y={1190} w={780} h={30} color={RED} stroke={12}/>
  </AbsoluteFill>
);

const S_CTA = ({t}) => (
  <AbsoluteFill>
    <PaperBg t={t} color={NAVY}/>
    <TapeHeadline t={t} at={T.follow} y={360} lines={['EPISODE 2', 'COMING SOON']} color={CREAM} ink={NAVY} size={110}/>
    <TapeHeadline t={t} at={T.comment} y={820} lines={["COMMENT", "'RYANAIR'"]} color={YELLOW} ink={NAVY} size={140} rotate={2}/>
  </AbsoluteFill>
);

const SCENES = [
  {from: 0, Comp: S_Hook},
  {from: T.this - 0.1, Comp: S_Biggest},
  {from: T.known - 0.1, Comp: S_Known},
  {from: T.sizer - 0.15, Comp: S_Sizer},
  {from: T.man - 0.1, Comp: S_OLeary},
  {from: T.genius - 0.15, Comp: S_Genius},
  {from: T.bag - 0.1, Comp: S_Bag},
  {from: T.makes - 0.1, Comp: S_Favourite},
  {from: T.paid - 0.2, Comp: S_Paid},
  {from: T.so - 0.1, Comp: S_Do},
  {from: T.click - 0.1, Comp: S_Click},
  {from: T.follow - 0.1, Comp: S_CTA},
];

const CUES = [
  ...SCENES.slice(1).map((s) => c('whoosh', s.from, 0.55)),
  ...ticks(T.two, T.two + 0.8, 8, 'out', 'tick_a', 0.4), c('pop_3', T.two + 0.8),
  c('strike', T.ruined), c('pop_2', T.michael), c('marker', T.play, 0.7),
  c('pop_1', T.price), c('pop_2', T.dest), c('pop_3', T.sale), c('strike', T.sale + 0.5),
  c('pop_4', T.own), c('pop_4', T.sell), c('marker', T.comeback, 0.7), c('pop_3', T.comment), c('success', T.comment + 0.4, 0.6),
];

const Video = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: NAVY}}>
      <Stage scenes={SCENES}/>
      <VoxCaptions phrases={CAPS} y={1620} accent={YELLOW}/>
      <Audio src={staticFile(META.voice)}/>
      <SoundLayer cues={CUES} music={MUSIC} voiceLufs={META.voiceLufs}/>
    </AbsoluteFill>
  );
};

registerRoot(() => <Composition id="Reel" component={Video} durationInFrames={Math.round(END * 30)} fps={30} width={1080} height={1920}/>);
