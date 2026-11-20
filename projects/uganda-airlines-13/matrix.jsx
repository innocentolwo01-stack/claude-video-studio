// Test-matrix stills: every creative × message for both audiences (concepts, not real ads).
import React from 'react';
import {Composition, registerRoot, AbsoluteFill} from 'remotion';
import {MatrixAd, MATRIX} from './admock.jsx';
const Still = ({kind, ci, mi}) => <AbsoluteFill><MatrixAd kind={kind} ci={ci} mi={mi} tag={`${MATRIX[kind].creatives[ci].id} × ${MATRIX[kind].messages[mi].id}`}/></AbsoluteFill>;
const Root = () => (
  <>
    {['tourist', 'home'].flatMap((kind) => [0, 1, 2].flatMap((ci) => [0, 1, 2].map((mi) => (
      <Composition key={`${kind}-${ci}-${mi}`} id={`${kind}-${ci}${mi}`} component={Still} defaultProps={{kind, ci, mi}} durationInFrames={1} fps={30} width={1080} height={1350}/>
    ))))}
  </>
);
registerRoot(Root);
