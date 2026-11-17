// Vox kit gallery: every kit-vox component on one canvas. Tests render stills of it with --props.
// props: {subject?: {primary, secondary, name}, show?: string[] (default: everything), headline?: string[], caption?: string}
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, getInputProps} from 'remotion';
import {palette} from '../../kit-vox/tokens.js';
import {PaperBg, TornCard, Stamp, NewsprintClip} from '../../kit-vox/surfaces.jsx';
import {useT} from '../../kit-vox/time.js';

const P = getInputProps();
const ALL = ['bg', 'card', 'stamp', 'news'];
const show = (k) => (P.show ?? ALL).includes(k);

const Gallery = () => {
  const t = useT();
  const pal = palette(P.subject);
  return (
    <AbsoluteFill>
      {show('bg') && <PaperBg t={t} color={pal.primary}/>}
      {show('news') && <NewsprintClip t={t} at={0.1} x={80} y={1250} w={420} h={420} headline="EXTRA"/>}
      {show('card') && <TornCard t={t} at={0.2} x={240} y={760} w={600} h={400} color={pal.paper} tape/>}
      {show('stamp') && <Stamp t={t} at={0.5} x={760} y={1500} text="GROUNDED"/>}
    </AbsoluteFill>
  );
};

registerRoot(() => <Composition id="Reel" component={Gallery} durationInFrames={180} fps={30} width={1080} height={1920}/>);
