// Vox kit gallery: every kit-vox component on one canvas. Tests render stills of it with --props.
// props: {subject?: {primary, secondary, name}, show?: string[] (default: everything), headline?: string[], caption?: string}
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, getInputProps} from 'remotion';
import {palette} from '../../kit-vox/tokens.js';
import {PaperBg, TornCard, Stamp, NewsprintClip} from '../../kit-vox/surfaces.jsx';
import {useT} from '../../kit-vox/time.js';
import {TapeHeadline, Subhead, MarkerNote} from '../../kit-vox/type.jsx';
import {VoxCaptions} from '../../kit-vox/captions.jsx';
import {CoverImage} from '../../kit-vox/media.jsx';
import {YearCards, Counter} from '../../kit-vox/info.jsx';
import {PosterMockup} from '../../kit-vox/mockups.jsx';

const P = getInputProps();
const ALL = ['bg', 'card', 'stamp', 'news', 'headline', 'sub', 'marker', 'captions', 'years', 'counter', 'poster'];
const show = (k) => (P.show ?? ALL).includes(k);

const Gallery = () => {
  const t = useT();
  const pal = palette(P.subject);
  return (
    <AbsoluteFill>
      {show('bg') && <PaperBg t={t} color={pal.primary}/>}
      {show('news') && <NewsprintClip t={t} at={0.1} x={80} y={1250} w={420} h={420} headline="EXTRA"/>}
      {show('card') && <TornCard t={t} at={0.2} x={240} y={760} w={600} h={400} color={pal.paper} tape/>}
      {show('headline') && <TapeHeadline t={t} at={0.3} y={420} lines={P.headline ?? ['IF I RAN', "UGANDA AIRLINES' ADS"]} color={pal.accent}/>}
      {show('sub') && <Subhead t={t} at={0.8} y={820} x={290} w={520} text="Founded 1976 · grounded 2001 · back 2019"/>}
      {show('marker') && <MarkerNote t={t} at={1.0} kind="circle" x={260} y={790} w={560} h={120} label="quite a comeback"/>}
      {show('captions') && <VoxCaptions phrases={[{words: (P.caption ?? "Uganda Airlines' comeback story").split(' ').map((w, i) => ({w, t: 0.2 + i * 0.25, box: i === 2 ? 'a' : undefined}))}]}/>}
      {show('cover') && P.coverSrc && <div style={{position: 'absolute', left: 90, top: 160}}><CoverImage src={P.coverSrc} w={900} h={1600}/></div>}
      {show('years') && <YearCards t={t} y={1000} items={[{year: 1976, label: 'Founded', at: 0.2}, {year: 2001, label: 'Shut down', at: 0.5, stamp: 'GROUNDED'}, {year: 2019, label: 'Back in the skies', at: 0.8}]}/>}
      {show('counter') && <Counter t={t} at={0.3} to={18} suffix=" YEARS" x={540} y={1700} size={110}/>}
      {show('poster') && <PosterMockup t={t} at={0.2} x={540} y={960} w={560} headline="This one takes you home" subject={P.subject ?? {name: 'Uganda Airlines'}}/>}
      {show('stamp') && <Stamp t={t} at={0.5} x={760} y={1500} text="GROUNDED"/>}
    </AbsoluteFill>
  );
};

registerRoot(() => <Composition id="Reel" component={Gallery} durationInFrames={180} fps={30} width={1080} height={1920}/>);
