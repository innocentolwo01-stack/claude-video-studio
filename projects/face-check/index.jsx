// Face check — renders the active character in its four moods with guide marks, so you can tune
// BRAND.face (eye and mouth positions) for a custom mascot:
//   npx remotion still projects/face-check/index.jsx Reel Exports/face-check.png --frame=20
import React from 'react';
import {Composition, registerRoot, AbsoluteFill} from 'remotion';
import {C, SANS, useT, Head, Background} from '../../kit/kit.jsx';
import {BRAND} from '../../brand.js';

const F = BRAND.character && BRAND.face !== false ? {eyes: [[465, 712], [752, 712]], mouth: [615, 940], ...BRAND.face} : null;
const MODE = !BRAND.character ? 'no mascot: brand badge' : F ? `eyes ${JSON.stringify(F.eyes)} · mouth ${JSON.stringify(F.mouth)}` : 'mascot with its own face (no rig)';
const MOODS = [[null, 'talk', 1], ['happy', 'happy', 0], ['wide', 'wide', 0], ['focus', 'focus (work)', 0]];
const SIZE = 470;

const Mark = ({x, y, color}) => (
  <>
    <div style={{position: 'absolute', left: x - 14, top: y - 1, width: 28, height: 2, background: color}}/>
    <div style={{position: 'absolute', left: x - 1, top: y - 14, width: 2, height: 28, background: color}}/>
  </>
);

const FaceCheck = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <Background/>
      <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', font: `800 54px ${SANS}`, color: C.ink}}>Face check</div>
      <div style={{position: 'absolute', top: 196, width: '100%', textAlign: 'center', font: `500 28px ${SANS}`, color: C.inkDim}}>
        {MODE}
      </div>
      {MOODS.map(([mood, label, talk], i) => {
        const cx = i % 2 ? 790 : 290, cy = i < 2 ? 640 : 1300;
        const k = SIZE / 1280;
        return (
          <React.Fragment key={label}>
            <div style={{position: 'absolute', left: cx - 245, top: cy - 290, width: 490, height: 600, borderRadius: 26, background: 'white', border: `2px solid ${C.edge}`}}/>
            <Head t={t} x={cx} y={cy} size={SIZE} talk={talk} mood={mood} opening={talk ? 0.5 : undefined}/>
            {i === 0 && F && <>
              {F.eyes.map(([ex, ey]) => <Mark key={ex} x={cx + (ex - 640) * k} y={cy + (ey - 640) * k} color={C.red}/>)}
              <Mark x={cx + (F.mouth[0] - 640) * k} y={cy + (F.mouth[1] - 640) * k} color={C.red}/>
            </>}
            <div style={{position: 'absolute', left: cx - 245, top: cy + 250, width: 490, textAlign: 'center', font: `700 32px ${SANS}`, color: C.ink}}>{label}</div>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

registerRoot(() => <Composition id="Reel" component={FaceCheck} durationInFrames={60} fps={30} width={1080} height={1920}/>);
