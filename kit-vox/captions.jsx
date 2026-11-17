// Vox captions: word-timed, condensed uppercase on an ink strip; current word in accent colour; `box` words highlighted.
// Phrase format matches projects/*/caps.js: {words: [{w, t, serif?, b?, box?}], end?, y?}
import React from 'react';
import {onTwos, FONTS_VOX, INK} from './tokens.js';
import {useT} from './time.js';
import {fitLines} from './type.jsx';

export const VoxCaptions = ({phrases, y = 1500, accent = '#F2C230', ink = INK, size = 66, maxW = 940}) => {
  const t = onTwos(useT());
  const i = phrases.findIndex((ph, k) => t >= ph.words[0].t && t < (ph.end ?? phrases[k + 1]?.words[0].t ?? 1e9));
  if (i < 0) return null;
  const ph = phrases[i];
  const vis = ph.words.filter((w) => t >= w.t);
  const cur = vis[vis.length - 1];
  const fit = fitLines([ph.words.map((w) => w.w).join(' ')], maxW - 60, size, 44);
  const py = ph.y === 'center' ? 900 : y;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: py, display: 'flex', justifyContent: 'center'}}>
      <div style={{maxWidth: maxW, padding: '10px 26px 14px', background: ink, transform: 'rotate(-1deg)', boxShadow: '8px 10px 0 rgba(0,0,0,.25)', textAlign: 'center'}}>
        {ph.words.map((w, k) => {
          const shown = t >= w.t;
          const isCur = w === cur;
          return (
            <span key={k} style={{font: `400 ${fit.size}px/1.15 ${FONTS_VOX.display}`, textTransform: 'uppercase', letterSpacing: 1,
              color: !shown ? 'transparent' : w.box ? ink : isCur ? accent : '#FBF7EE', background: shown && w.box ? accent : 'transparent',
              padding: w.box ? '0 8px' : 0, marginRight: 14, display: 'inline-block'}}>{w.w}</span>
          );
        })}
      </div>
    </div>
  );
};
