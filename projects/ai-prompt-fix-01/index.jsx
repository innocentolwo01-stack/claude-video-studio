// ai-prompt-fix-01 — "Your AI answers are bad because your prompts are lazy." See TREATMENT.md.
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Audio, staticFile, Easing} from 'remotion';
import {C, SANS, SERIF, MONO, useT, prog, lerp, pop, enter, clamp, Stage, Captions, Card, Chip} from '../../kit/kit.jsx';
import {ChatWindow, Logo} from '../../kit/components.jsx';
import {CheckList} from '../../kit/notion-ui.jsx';
import {CommentCTA} from '../../kit/ui-v3.jsx';
import {Actor} from '../../kit/character.jsx';
import {FollowOutro} from '../../kit/cta-v3.jsx';
import {SoundLayer, MUSIC, c, ticks, typing, stageCues} from '../../kit/audio.jsx';
import {CAPS_HOOK, CAPS_FIX, CAPS_MAIN} from './caps.js';
import ENV from './envelope.json';
import META from './meta.json';

const VOICE_END = META.duration;
const OUTRO = VOICE_END + 0.1;
const T_FOL = {at: OUTRO + 0.04, fill: OUTRO + 0.31, button: OUTRO + 0.71, cursorIn: OUTRO + 0.85, click: OUTRO + 1.31, handle: OUTRO + 1.77};
const END = OUTRO + 3.9;

const GPT = <div style={{width: 40, height: 40, borderRadius: 10, border: `1.5px solid ${C.line}`, display: 'grid', placeItems: 'center', background: 'white'}}><Logo src="logos/openai.svg" size={28} radius={0}/></div>;
const Glow = ({x, y, r, a = 0.16, color = C.blue}) => (
  <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: `radial-gradient(circle, ${color}${Math.round(a * 255).toString(16).padStart(2, '0')} 0%, ${color}00 68%)`}}/>
);

// ---------- 1 · hook: lazy prompt, bland answer ----------
const LAZY = 'write a caption';
const T1 = {chat: 0.15, type: 0.35, send: 1.2, reply: 1.5, stamp: 2.645};
const S_HOOK = () => {
  const t = useT();
  const st = prog(t, T1.stamp, 0.22, Easing.out(Easing.back(2)));
  return (
    <AbsoluteFill>
      <Captions phrases={CAPS_HOOK}/>
      <ChatWindow t={t} at={T1.chat} y={480} h={600} name="ChatGPT" logo={GPT} prompt={LAZY} typeAt={T1.type} sendAt={T1.send} cps={22}
        reply="Sure! Here is an engaging caption for your amazing post… ✨" replyAt={T1.reply} wps={12}/>
      {t >= T1.stamp && (
        <div style={{position: 'absolute', left: 300, top: 760, transform: `rotate(-6deg) scale(${lerp(1.8, 1, st)})`, opacity: clamp(st * 2),
          padding: '10px 22px', border: `5px solid ${C.red}`, borderRadius: 14, color: C.red, background: 'rgba(255,255,255,.92)', font: `900 64px ${SANS}`, letterSpacing: 4}}>LAZY PROMPT</div>
      )}
      <Glow x={540} y={1400} r={420} a={0.12}/>
      <Actor t={t} appear={0.05} size={300} badge={1} ring={C.blue} boil={0.4} trail={false} envelope={ENV} path={[{t: 0, x: 540, y: 1400}]}
        states={[{from: 0, to: T1.stamp, mood: 'talk', look: [540, 800]}, {from: T1.stamp, to: 3, mood: 'wide', look: [700, 600]}]}/>
    </AbsoluteFill>
  );
};

// ---------- 2 · dark: "Here's the fix." ----------
const S_FIX = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Captions phrases={CAPS_FIX} theme="dark"/>
      <Glow x={540} y={1250} r={360} a={0.3}/>
      <Actor t={t} appear={2.95} size={240} badge={1} ring={C.blue} theme="dark" boil={0.4} trail={false} envelope={ENV} path={[{t: 0, x: 540, y: 1250}]}
        states={[{from: 2.9, to: 4, mood: 'happy'}]}/>
    </AbsoluteFill>
  );
};

// ---------- 3–5 · one prompt card that upgrades, checklist, meter, CTA ----------
const T3 = {card: 3.7, role: 4.07, ex: 5.95, crit: 8.93, done1: 4.51, done2: 7.615, done3: 10.62, out: 11.05};
const LINES = [
  {at: T3.role, tag: 'ROLE', text: 'You are a senior social-media copywriter.'},
  {at: T3.ex, tag: 'EXAMPLE', text: 'Good looks like: “3 hooks, 1 line each, no emojis.”'},
  {at: T3.crit, tag: 'CHECK', text: 'Critique your answer, then rewrite it.'},
];
const CPS = 34;
const PromptCard = ({t}) => {
  const outP = prog(t, T3.out, 0.3, Easing.in(Easing.cubic));
  if (outP >= 1) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - outP, filter: `blur(${outP * 12}px)`}}>
      <Card t={t} at={T3.card} y={470} h={680}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '22px 30px', borderBottom: `1.5px solid ${C.line}`}}>
          {GPT}<span style={{font: `700 26px ${SANS}`}}>Your prompt</span>
          <span style={{marginLeft: 'auto'}}><Chip>v{1 + LINES.filter((l) => t >= l.at).length}</Chip></span>
        </div>
        <div style={{padding: '26px 30px'}}>
          <div style={{font: `500 30px ${MONO}`, color: C.inkDim, textDecoration: t > T3.role ? 'line-through' : 'none', opacity: t > T3.role ? 0.55 : 1}}>{LAZY}</div>
          {LINES.map((l, i) => {
            if (t < l.at) return null;
            const n = Math.floor(clamp((t - l.at) * CPS, 0, l.text.length));
            return (
              <div key={i} style={{display: 'flex', gap: 16, alignItems: 'flex-start', marginTop: 30, ...enter(t, l.at, 0.25, 10)}}>
                <span style={{flex: 'none', padding: '4px 12px', borderRadius: 8, background: `${C.blue}1F`, border: `2px solid ${C.blue}`, color: C.blue, font: `800 22px ${SANS}`, letterSpacing: 1.5, transform: `scale(${pop(t, l.at)})`}}>{l.tag}</span>
                <span style={{font: `600 38px/1.3 ${SANS}`, color: C.ink}}>{l.text.slice(0, n)}{n < l.text.length && <span style={{color: C.blue}}>|</span>}</span>
              </div>
            );
          })}
        </div>
      </Card>
      <CheckList t={t} at={T3.card + 0.2} x={150} y={1250} size={56} items={[
        {text: 'Give it a role', checkAt: T3.done1},
        {text: 'Show one example', checkAt: T3.done2},
        {text: 'Make it self-critique', checkAt: T3.done3},
      ]}/>
    </div>
  );
};

const T4 = {logo: 11.92, meter: 12.0, avg: 13.0, exp: 13.78, out: 14.3};
const Meter = ({t}) => {
  if (t < T4.logo - 0.05) return null;
  const outP = prog(t, T4.out, 0.3, Easing.in(Easing.cubic));
  const fill = lerp(0.32, 1, prog(t, T4.avg + 0.1, T4.exp - T4.avg - 0.05, Easing.inOut(Easing.cubic)));
  const done = t >= T4.exp;
  const ls = pop(t, T4.logo, 0.32);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - outP, filter: `blur(${outP * 12}px)`}}>
      <Glow x={540} y={760} r={380} a={0.14} color="#10A37F"/>
      <div style={{position: 'absolute', left: 540 - 110, top: 650, width: 220, height: 220, borderRadius: 48, background: 'white', border: `2px solid ${C.edge}`,
        boxShadow: '0 22px 60px rgba(0,0,0,.10)', display: 'grid', placeItems: 'center', transform: `scale(${ls})`}}>
        <Logo src="logos/openai.svg" size={130} radius={0}/>
      </div>
      <div style={{position: 'absolute', left: 540, top: 905, transform: 'translateX(-50%)', font: `700 34px ${SANS}`, color: C.ink, ...enter(t, T4.logo + 0.1, 0.25, 8)}}>ChatGPT</div>
      <Card t={t} at={T4.meter} x={120} y={1060} w={840} h={260}>
        <div style={{padding: '30px 36px'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', font: `600 24px ${SANS}`, color: C.inkDim}}>
            <span style={{color: t >= T4.avg && !done ? C.ink : C.inkDim}}>Average</span>
            <span style={{font: `italic 400 40px ${SERIF}`, color: done ? C.blue : C.inkDim, transform: `scale(${done ? pop(t, T4.exp) : 1})`}}>Expert</span>
          </div>
          <div style={{position: 'relative', marginTop: 26, height: 28, borderRadius: 14, background: C.soft, border: `1.5px solid ${C.line}`, overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${fill * 100}%`, borderRadius: 14, background: done ? C.green : C.blue}}/>
          </div>
          <div style={{marginTop: 22, font: `800 46px ${SANS}`, color: done ? C.green : C.ink, fontVariantNumeric: 'tabular-nums'}}>{Math.round(fill * 100)}<span style={{font: `600 24px ${SANS}`, color: C.inkDim}}> / 100 answer quality</span></div>
        </div>
      </Card>
    </div>
  );
};

const T5 = {at: 15.4, type: 16.0, send: 16.62, guide: 16.95};
const HEAD = [540, 760];
const S_MAIN = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Captions phrases={CAPS_MAIN}/>
      <PromptCard t={t}/>
      <Meter t={t}/>
      {t >= T5.at - 0.2 && <CommentCTA t={t} at={T5.at} keyword="PROMPT" typeAt={T5.type} sendAt={T5.send} guideAt={T5.guide} head={HEAD}/>}
      {/* badge: rides the prompt card corner while it works, then flies to center for the CTA */}
      <Actor t={t} appear={3.75} exit={T4.logo - 0.4} size={130} badge={1} ring={C.blue} boil={0.5} trail={C.blue} envelope={ENV}
        path={[{t: 3.75, x: 985, y: 462}, {t: 10.95, x: 985, y: 462}, {t: 11.4, x: 1000, y: 300}]}
        states={[{from: 3.7, to: T3.done3, mood: 'work'}, {from: T3.done3, to: 11.5, mood: 'happy'}]}/>
      <Actor t={t} appear={14.45} size={260} badge={1} ring={C.blue} boil={0.4} trail={false} envelope={ENV} boops={[T5.send + 0.4]}
        path={[{t: 0, x: HEAD[0], y: HEAD[1]}]}
        states={[{from: 14.4, to: T5.send + 0.35, mood: 'talk', look: [540, 1350]}, {from: T5.send + 0.35, to: 18, mood: 'happy'}]}/>
    </AbsoluteFill>
  );
};

// ---------- 6 · follow outro ----------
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
  {from: 2.82, theme: 'dark', enter: 'sphere', Comp: S_FIX},
  {from: 3.6, theme: 'white', enter: 'bloom', Comp: S_MAIN},
  {from: OUTRO, theme: 'white', enter: 'swap', Comp: S_OUTRO},
];

const CUES = [
  ...stageCues(SCENES),
  c('whoosh_soft', T1.chat, 0.7), ...typing(T1.type, LAZY, 22, 0.5), c('send', T1.send, 0.7), c('pop_1', T1.reply, 0.5),
  c('strike', T1.stamp), c('alert', T1.stamp + 0.02, 0.6),
  c('whoosh_soft', T3.card, 0.7),
  ...LINES.flatMap((l, i) => [c(`pop_${i + 1}`, l.at), ...typing(l.at, l.text, CPS, 0.35)]),
  c('success', T3.done1, 0.6), c('success', T3.done2, 0.6), c('success', T3.done3, 0.7),
  c('pop_4', T4.logo), c('whoosh_soft', T4.meter, 0.6), ...ticks(T4.avg + 0.1, T4.exp, 10, 'out', 'tick_a', 0.4), c('success', T4.exp),
  c('whoosh_soft', T5.at, 0.7), ...typing(T5.type, 'PROMPT', 20, 0.6), c('send', T5.send), c('pop_3', T5.guide), c('notify', T5.guide + 0.5, 0.7),
  ...ticks(T_FOL.fill + 0.07, T_FOL.fill + 0.47, 10, 'out', 'tick_a', 0.35), c('pop_3', T_FOL.button), c('whoosh_soft', T_FOL.cursorIn, 0.7),
  c('click', T_FOL.click), c('success', T_FOL.click + 0.06), c('pop_4', T_FOL.click + 0.2, 0.6), c('whoosh', T_FOL.handle, 0.6), c('marker', T_FOL.handle + 0.6, 0.6),
];

const Video = () => (
  <>
    <Stage scenes={SCENES}/>
    <Audio src={staticFile(META.voice)}/>
    <SoundLayer cues={CUES} music={MUSIC} voiceLufs={META.voiceLufs}/>
  </>
);

registerRoot(() => <Composition id="Reel" component={Video} durationInFrames={Math.round(END * 30)} fps={30} width={1080} height={1920}/>);
