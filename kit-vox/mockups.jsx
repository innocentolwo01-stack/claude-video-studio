// Ad-mockup reveals: phone (feed post / story), billboard, poster. Each carries the "Concept · not affiliated" tag.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {popStep, stepProg, FONTS_VOX, INK} from './tokens.js';
import {tornPolygon} from './surfaces.jsx';

export const conceptTag = (subject) => `Concept · not affiliated with ${subject?.name ?? 'the brand'}`;

const Tag = ({subject}) => (
  <div style={{position: 'absolute', left: 0, right: 0, bottom: -50, textAlign: 'center'}}>
    <span style={{background: '#FBF7EE', color: INK, padding: '4px 12px', font: `600 22px ${FONTS_VOX.body}`, letterSpacing: 0.5}}>{conceptTag(subject)}</span>
  </div>
);

const Visual = ({src, w, h, bg = '#14213D', children}) => (
  <div style={{position: 'relative', width: w, height: h, background: bg, overflow: 'hidden'}}>
    {src && <Img src={/^https?:/.test(src) ? src : staticFile(src)} style={{position: 'absolute', inset: 0, width: w, height: h, objectFit: 'cover'}}/>}
    {children}
  </div>
);

const Headline = ({text, size, color = '#F2C230', ink = INK}) => text ? (
  <div style={{position: 'absolute', left: 24, right: 24, bottom: 28, textAlign: 'center'}}>
    <span style={{background: color, padding: '2px 14px', font: `400 ${size}px/1.15 ${FONTS_VOX.display}`, color: ink, textTransform: 'uppercase', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>{text}</span>
  </div>
) : null;

export const PhoneMockup = ({t, at = 0, x = 540, y = 960, w = 460, src, headline, subject, children, bg}) => {
  const s = popStep(t, at, 0.3);
  if (!s) return null;
  const h = w * 2.05;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `scale(${s}) rotate(-3deg)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: w * 0.13, background: INK, boxShadow: '14px 16px 0 rgba(17,17,17,.3)'}}/>
      <div style={{position: 'absolute', inset: w * 0.035, borderRadius: w * 0.1, overflow: 'hidden'}}>
        <Visual src={src} w={w * 0.93} h={h - w * 0.07} bg={bg}>{children}<Headline text={headline} size={w * 0.11}/></Visual>
      </div>
      <Tag subject={subject}/>
    </div>
  );
};

export const BillboardMockup = ({t, at = 0, x = 540, y = 900, w = 960, src, headline, subject, bg}) => {
  const s = stepProg(t, at, 0.33);
  if (s <= 0) return null;
  const h = w * 0.5;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h + 260, transform: `translateY(${(1 - s) * 200}px)`, opacity: s}}>
      <div style={{position: 'absolute', left: w * 0.3, top: h, width: 22, height: 260, background: '#3A3A3A'}}/>
      <div style={{position: 'absolute', left: w * 0.68, top: h, width: 22, height: 260, background: '#3A3A3A'}}/>
      <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, border: `14px solid ${INK}`, boxSizing: 'border-box', boxShadow: '14px 16px 0 rgba(17,17,17,.3)'}}>
        <Visual src={src} w={w - 28} h={h - 28} bg={bg}><Headline text={headline} size={w * 0.07}/></Visual>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: h - 6}}><Tag subject={subject}/></div>
    </div>
  );
};

export const PosterMockup = ({t, at = 0, x = 540, y = 960, w = 640, src, headline, subject, bg, seed = 41}) => {
  const s = popStep(t, at, 0.3);
  if (!s) return null;
  const h = w * 1.4;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `scale(${s}) rotate(2deg)`}}>
      <div style={{position: 'absolute', inset: 0, transform: 'translate(12px, 14px)', background: 'rgba(17,17,17,.3)', clipPath: tornPolygon(w, h, seed, 6, 16)}}/>
      <div style={{position: 'absolute', inset: 0, clipPath: tornPolygon(w, h, seed, 6, 16), background: '#FBF7EE', padding: 18, boxSizing: 'border-box'}}>
        <Visual src={src} w={w - 36} h={h - 36} bg={bg}><Headline text={headline} size={w * 0.09}/></Visual>
      </div>
      <Tag subject={subject}/>
    </div>
  );
};
