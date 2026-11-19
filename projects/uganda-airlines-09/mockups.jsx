// Concept ad mockups for the two Uganda Airlines campaigns (rendered as stills; also reused inside the reel).
// Campaign 1 (tourists): sell the destination. Campaign 2 (Ugandans abroad): sell home.
// Real logo (public/logos); licensed photos (credits in projects/uganda-airlines-0{1,3}/SOURCES.md). Concepts only, not real ads.
import React from 'react';
import {Composition, registerRoot, AbsoluteFill} from 'remotion';
import {AdMock} from './admock.jsx';

const SIZES = {feed: [1080, 1350], story: [1080, 1920], banner: [3000, 1000]};
const Still = ({kind, size}) => <AbsoluteFill><AdMock kind={kind} w={SIZES[size][0]} h={SIZES[size][1]}/></AbsoluteFill>;
const Root = () => (
  <>
    {['tourist', 'home'].flatMap((kind) => Object.entries(SIZES).map(([size, [w, h]]) => (
      <Composition key={kind + size} id={`${kind}-${size}`} component={Still} defaultProps={{kind, size}} durationInFrames={1} fps={30} width={w} height={h}/>
    )))}
  </>
);
registerRoot(Root);
