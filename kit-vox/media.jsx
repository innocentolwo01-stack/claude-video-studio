// Media: photo cutouts, cover-cropped images, layered parallax images, logo tiles.
import React from 'react';
import {Img, staticFile} from 'remotion';
import {onTwos, stepProg, popStep, boil} from './tokens.js';
import {paperIn, tornPolygon} from './surfaces.jsx';

const src_ = (s) => (/^https?:/.test(s) ? s : staticFile(s));

// object-fit: cover — never stretched, whatever the source aspect.
export const CoverImage = ({src, w, h, position = 'center', style}) => (
  <Img src={src_(src)} style={{width: w, height: h, objectFit: 'cover', objectPosition: position, display: 'block', ...style}}/>
);

// Photo with a torn paper border + hard shadow, drifting slowly (stepped). cutout=true for transparent PNGs (no border box).
export const Cutout = ({t, at, src, x, y, w, h, border = 14, rotate = 0, drift = 12, seed = 2, cutout = false, position}) => {
  const tt = onTwos(t);
  const dx = Math.sin(tt * 0.6 + seed) * drift, dy = Math.cos(tt * 0.5 + seed) * drift * 0.6;
  const inn = paperIn(t, at, {dy: 80, rot: rotate * 2});
  const [bx, by, br] = boil(t, seed, 0.5);
  if (cutout) {
    return (
      <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...inn, transform: `${inn.transform ?? ''} translate(${dx + bx}px, ${dy + by}px) rotate(${rotate + br}deg)`,
        filter: 'drop-shadow(0 0 0 #fff) drop-shadow(6px 0 0 #fff) drop-shadow(-6px 0 0 #fff) drop-shadow(0 6px 0 #fff) drop-shadow(0 -6px 0 #fff) drop-shadow(10px 12px 0 rgba(17,17,17,.3))'}}>
        <Img src={src_(src)} style={{width: '100%', height: '100%', objectFit: 'contain'}}/>
      </div>
    );
  }
  const clip = tornPolygon(w, h, seed, 10, 14);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, ...inn, transform: `${inn.transform ?? ''} translate(${dx + bx}px, ${dy + by}px) rotate(${rotate + br}deg)`}}>
      <div style={{position: 'absolute', inset: 0, transform: 'translate(10px, 12px)', background: 'rgba(17,17,17,.3)', clipPath: clip}}/>
      <div style={{position: 'absolute', inset: 0, background: '#FBF7EE', clipPath: clip, padding: border, boxSizing: 'border-box'}}>
        <CoverImage src={src} w={w - border * 2} h={h - border * 2} position={position} style={{filter: 'contrast(1.05) saturate(1.05)'}}/>
      </div>
    </div>
  );
};

// One image split into `layers` horizontal bands that drift at different rates (fake depth / parallax).
export const LayeredImage = ({t, at = 0, src, layers = 3, x = 0, y = 0, w = 1080, h = 1920, strength = 26, zoom = 1.08, position}) => {
  const tt = onTwos(t) - at;
  const p = stepProg(t, at, 0.4);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', opacity: p > 0 ? 1 : 0}}>
      {Array.from({length: layers}, (_, i) => {
        const top = (i / layers) * 100, bottom = 100 - ((i + 1) / layers) * 100;
        const depth = (i + 1) / layers;  // lower bands = closer = move more
        const s = zoom + 0.03 * depth + 0.02 * Math.max(0, tt);
        return (
          <div key={i} style={{position: 'absolute', inset: 0, clipPath: `inset(${Math.max(0, top - 0.5)}% 0 ${Math.max(0, bottom - 0.5)}% 0)`,
            transform: `translate(${Math.sin(tt * 0.4) * strength * depth}px, ${-tt * 4 * depth}px) scale(${s})`}}>
            <CoverImage src={src} w={w} h={h} position={position}/>
          </div>
        );
      })}
    </div>
  );
};

// Real logo filling ≥ 70% of a paper tile; pops in.
export const LogoTile = ({t, at = 0, src, x, y, size = 220, bg = '#FBF7EE', seed = 5, rotate = -3}) => {
  const s = popStep(t, at);
  if (!s) return null;
  return (
    <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, transform: `scale(${s}) rotate(${rotate}deg)`}}>
      <div style={{position: 'absolute', inset: 0, transform: 'translate(8px, 10px)', background: 'rgba(17,17,17,.3)', clipPath: tornPolygon(size, size, seed, 8, 12)}}/>
      <div style={{position: 'absolute', inset: 0, background: bg, clipPath: tornPolygon(size, size, seed, 8, 12), display: 'grid', placeItems: 'center'}}>
        <Img src={src_(src)} style={{width: size * 0.74, height: size * 0.74, objectFit: 'contain'}}/>
      </div>
    </div>
  );
};
