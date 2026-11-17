// SPIKE (throwaway): one hook poster aiming at the user's reference look. Not part of the kit yet.
import React from 'react';
import {Composition, registerRoot, AbsoluteFill, Img, staticFile, continueRender, delayRender} from 'remotion';
import {useT} from '../../kit-vox/time.js';
import {onTwos, stepProg, popStep, rng, boil} from '../../kit-vox/tokens.js';
import {tornPolygon} from '../../kit-vox/surfaces.jsx';

if (typeof window !== 'undefined' && !window.__spikeFont) {
  window.__spikeFont = true;
  const h = delayRender('font');
  new FontFace('MontBlackItalic', `url(${staticFile('fonts/vox/Montserrat-BlackItalic.woff2')})`).load().then((f) => { document.fonts.add(f); continueRender(h); });
}

const NAVY = '#13235B', YELLOW = '#F5C518', CREAM = '#F3EBDD', RED = '#D21F26', GREEN = '#1E5B3A', BLACK = '#141414';
const PH = 'projects/vox-spike/photos/';

// ---------- textures ----------
const Crumple = ({id, freq = 0.011, scale = 4, opacity = 0.55, seed = 3}) => (
  <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, opacity, mixBlendMode: 'soft-light'}}>
    <filter id={id} x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves="5" seed={seed} result="n"/>
      <feDiffuseLighting in="n" lightingColor="#fff" surfaceScale={scale} result="l"><feDistantLight azimuth="225" elevation="38"/></feDiffuseLighting>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <rect width="100%" height="100%" filter={`url(#${id})`}/>
  </svg>
);
const Fibers = ({id, opacity = 0.35, seed = 1}) => (
  <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, opacity, mixBlendMode: 'multiply'}}>
    <filter id={id}><feTurbulence type="fractalNoise" baseFrequency="0.75 0.06" numOctaves="2" seed={seed}/><feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.4  0 0 0 0 0.35  0 0 0 -1.1 1"/></filter>
    <rect width="100%" height="100%" filter={`url(#${id})`}/>
  </svg>
);
const Dots = ({color = '#000', size = 9, opacity = 0.35, style}) => (
  <div style={{position: 'absolute', inset: 0, opacity, mixBlendMode: 'multiply', backgroundImage: `radial-gradient(circle, ${color} ${size * 0.28}px, transparent ${size * 0.32}px)`, backgroundSize: `${size}px ${size}px`, ...style}}/>
);

// Torn paper piece with a white fibrous rim (two stacked torn polygons) + crumple + fibers.
const Paper = ({t, at, x, y, w, h, color = CREAM, rot = 0, seed = 1, rim = true, shadow = true, from = [0, 80], children, z}) => {
  const p = stepProg(t, at, 0.27);
  if (p <= 0) return null;
  const [bx, by, br] = boil(t, seed, 0.7);
  const outer = tornPolygon(w, h, seed, 16, 11), inner = tornPolygon(w - 18, h - 18, seed + 9, 10, 9);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, zIndex: z,
      transform: `translate(${(1 - p) * from[0] + bx}px, ${(1 - p) * from[1] + by}px) rotate(${rot + br}deg) scale(${0.92 + 0.08 * p})`}}>
      {shadow && <div style={{position: 'absolute', inset: 0, transform: 'translate(9px, 12px)', background: 'rgba(0,0,0,.35)', clipPath: outer, filter: 'blur(2px)'}}/>}
      {rim && <div style={{position: 'absolute', inset: 0, background: '#FAF6EC', clipPath: outer}}><Fibers id={`fr${seed}`} opacity={0.25} seed={seed}/></div>}
      <div style={{position: 'absolute', left: rim ? 9 : 0, top: rim ? 9 : 0, width: rim ? w - 18 : w, height: rim ? h - 18 : h, background: color, clipPath: rim ? inner : outer, overflow: 'hidden'}}>
        <Crumple id={`cr${seed}`} freq={0.02} scale={3} opacity={0.6} seed={seed}/>
        <Fibers id={`fi${seed}`} opacity={0.18} seed={seed + 2}/>
        {children}
      </div>
    </div>
  );
};

// Photo cutout with a white sticker border, print look (contrast + halftone), drifting.
const Sticker = ({t, at, src, x, y, w, h, rot = 0, drift = [0, 0], seed = 2, from = [0, 120], z, dots = 0.18}) => {
  const p = stepProg(t, at, 0.3);
  if (p <= 0) return null;
  const tt = onTwos(t) - at;
  const [bx, by, br] = boil(t, seed, 0.6);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, zIndex: z,
      transform: `translate(${(1 - p) * from[0] + drift[0] * tt + bx}px, ${(1 - p) * from[1] + drift[1] * tt + by}px) rotate(${rot + br}deg)`,
      filter: 'drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(10px 14px 2px rgba(0,0,0,.4))'}}>
      <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'contain', filter: 'contrast(1.18) saturate(1.15) brightness(1.03)'}}/>
      <div style={{position: 'absolute', inset: 0, WebkitMaskImage: `url(${staticFile(src)})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center'}}>
        <Dots size={7} opacity={dots} style={{WebkitMaskImage: 'linear-gradient(160deg, transparent 35%, #000 90%)'}}/>
      </div>
    </div>
  );
};

// Paper cloud: overlapping circles, white with halftone shading underneath.
const Cloud = ({t, at, x, y, w, seed = 5, z, drift = 6}) => {
  const p = stepProg(t, at, 0.3);
  if (p <= 0) return null;
  const r = rng(seed);
  const h = w * 0.55;
  const blobs = [[0.2, 0.68, 0.17], [0.36, 0.48, 0.22], [0.56, 0.38, 0.26], [0.75, 0.55, 0.2], [0.86, 0.72, 0.13], [0.47, 0.74, 0.2]]
    .map(([cx, cy, rr]) => ({cx: w * (cx + (r() - 0.5) * 0.04), cy: h * cy, rr: w * rr * (0.92 + r() * 0.16) * 0.55 / 0.45 * 0.45}));
  const id = `cl${seed}`;
  return (
    <div style={{position: 'absolute', left: x + Math.sin(onTwos(t) * 0.5 + seed) * drift, top: y, width: w, height: h, zIndex: z, opacity: p, transform: `scale(${0.9 + 0.1 * p})`,
      filter: 'drop-shadow(0 0 0 #fff) drop-shadow(6px 8px 0 rgba(0,0,0,.18))'}}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
        <defs>
          <pattern id={`${id}d`} width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="2.4" fill="#9AA6B8"/></pattern>
          <clipPath id={`${id}c`}>{blobs.map((b, i) => <circle key={i} cx={b.cx} cy={b.cy} r={b.rr}/>)}<rect x={w * 0.14} y={h * 0.62} width={w * 0.74} height={h * 0.26} rx={h * 0.13}/></clipPath>
          <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0.45" stopColor="#000" stopOpacity="0"/><stop offset="1" stopColor="#000" stopOpacity="1"/></linearGradient>
          <mask id={`${id}m`}><rect width={w} height={h} fill={`url(#${id}g)`}/></mask>
        </defs>
        <g clipPath={`url(#${id}c)`}>
          <rect width={w} height={h} fill="#FBFBF8"/>
          <rect width={w} height={h} fill={`url(#${id}d)`} mask={`url(#${id}m)`}/>
        </g>
      </svg>
    </div>
  );
};

const scallop = (W, H, r = 7) => {
  const n = (L) => Math.round(L / (r * 2.6));
  let d = 'M 0 0 ';
  const edge = (x0, y0, x1, y1) => { const k = n(Math.hypot(x1 - x0, y1 - y0)); for (let i = 1; i <= k; i++) { const x = x0 + (x1 - x0) * i / k, y = y0 + (y1 - y0) * i / k; d += `A ${r} ${r} 0 0 0 ${x.toFixed(1)} ${y.toFixed(1)} `; } };
  edge(0, 0, W, 0); edge(W, 0, W, H); edge(W, H, 0, H); edge(0, H, 0, 0);
  return `path('${d}Z')`;
};
const Stamp = ({t, at, x, y, rot = 8, z}) => {
  const s = popStep(t, at);
  if (!s) return null;
  const W = 150, H = 180;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: W, height: H, zIndex: z, transform: `rotate(${rot}deg) scale(${s})`, filter: 'drop-shadow(5px 7px 0 rgba(0,0,0,.3))'}}>
      <div style={{position: 'absolute', inset: 0, background: '#FAF6EC', clipPath: scallop(W, H), padding: 16, boxSizing: 'border-box'}}>
        <div style={{position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column'}}>
          {[BLACK, YELLOW, RED, BLACK, YELLOW, RED].map((c, i) => <div key={i} style={{flex: 1, background: c}}/>)}
          <div style={{position: 'absolute', left: '50%', top: '50%', width: 46, height: 46, marginLeft: -23, marginTop: -23, borderRadius: 23, background: '#fff'}}/>
          <Dots size={5} opacity={0.2}/>
        </div>
      </div>
    </div>
  );
};

const Tri = ({t, at, x, y, s = 40, color = YELLOW, rot = 0, z}) => {
  const k = popStep(t, at);
  if (!k) return null;
  return <div style={{position: 'absolute', left: x, top: y, width: s, height: s, zIndex: z, background: color, clipPath: 'polygon(0 0, 100% 50%, 0 100%)', transform: `rotate(${rot}deg) scale(${k})`, filter: 'drop-shadow(3px 4px 0 rgba(0,0,0,.25))'}}/>;
};

const Scene = () => {
  const t = useT();
  const hp = stepProg(t, 0.35, 0.27);
  const ul = stepProg(t, 0.9, 0.3);
  const path = stepProg(t, 1.0, 0.5);
  return (
    <AbsoluteFill style={{background: GREEN, overflow: 'hidden'}}>
      {/* crumpled brand-colour paper field */}
      <Crumple id="bg" freq={0.005} scale={9} opacity={0.95} seed={11}/>
      <Fibers id="bgf" opacity={0.2} seed={4}/>
      <Dots size={12} opacity={0.18} style={{WebkitMaskImage: 'radial-gradient(ellipse at 15% 85%, #000 0%, transparent 45%)'}}/>
      {/* flag-colour torn strips at the edges */}
      <Paper t={t} at={0} x={-120} y={1460} w={560} h={120} color={YELLOW} rot={-14} seed={31} rim={false} from={[-200, 0]}/>
      <Paper t={t} at={0} x={-140} y={1540} w={620} h={110} color={RED} rot={-14} seed={32} rim={false} from={[-200, 0]}/>
      <Paper t={t} at={0.05} x={760} y={-60} w={420} h={260} color={RED} rot={9} seed={33} rim={false} from={[200, 0]}/>
      {/* newspaper scrap */}
      <Paper t={t} at={0.1} x={-40} y={600} w={170} h={520} color="#E9E3D6" rot={3} seed={34} from={[-150, 0]}>
        {Array.from({length: 26}, (_, i) => <div key={i} style={{margin: '10px 14px 0', height: 7, background: '#8d877c', opacity: 0.6, width: `${60 + (i * 37) % 35}%`}}/>)}
      </Paper>
      {/* clouds behind the plane */}
      <Cloud t={t} at={0.5} x={40} y={640} w={380} seed={5}/>
      <Cloud t={t} at={0.6} x={640} y={560} w={420} seed={8}/>
      <Cloud t={t} at={0.7} x={520} y={1000} w={300} seed={13}/>
      {/* airport: torn photo panel + tower sticker */}
      <Paper t={t} at={0.45} x={-40} y={1340} w={1160} h={640} color="#ddd" rot={-3} seed={41} from={[0, 200]}>
        <Img src={staticFile(PH + '02-entebbe-international-airport-2009-001.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 40%', filter: 'contrast(1.25) saturate(1.1) sepia(.15)'}}/>
        <Dots size={8} opacity={0.3}/>
      </Paper>
      <Sticker t={t} at={0.55} src={PH + '01-entebbe-international-airport-2009-003.cut.png'} x={700} y={1080} w={360} h={420} rot={4} seed={7} drift={[0, -4]}/>
      {/* hero plane */}
      <Sticker t={t} at={0.75} src={PH + '09-uganda-airlines-5x-equ-bombardier-crj-90.cut.png'} x={-60} y={640} w={1220} h={560} rot={-12} seed={3} drift={[14, -10]} from={[-300, 160]} dots={0.12}/>
      {/* dashed flight path doodle */}
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>
        <path d="M 640 470 Q 780 420 860 330" fill="none" stroke={NAVY} strokeWidth="7" strokeDasharray="18 14" strokeLinecap="round" pathLength="1"
          style={{strokeDasharray: path < 1 ? `${path} 1` : undefined}}/>
      </svg>
      {path >= 1 && <div style={{position: 'absolute', left: 852, top: 280, font: '64px sans-serif', color: NAVY, transform: 'rotate(-35deg)'}}>✈</div>}
      {/* headline on yellow torn paper with white fibrous rim */}
      <Paper t={t} at={0.25} x={40} y={120} w={900} h={420} color={YELLOW} rot={-3} seed={21} from={[0, -120]}>
        <div style={{position: 'absolute', left: 44, top: 44, font: `900 100px/1.0 MontBlackItalic`, color: NAVY, letterSpacing: -2, opacity: hp,
          transform: `translateY(${(1 - hp) * 20}px)`, textShadow: '0 1px 0 rgba(255,255,255,.25)'}}>IF I RAN<br/>UGANDA<br/>AIRLINES' ADS</div>
      </Paper>
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>
        <path d="M 110 560 Q 420 584 800 548" fill="none" stroke={YELLOW} strokeWidth="14" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - ul}
          style={{filter: 'drop-shadow(3px 4px 0 rgba(0,0,0,.3))'}}/>
      </svg>
      <Stamp t={t} at={0.95} x={880} y={110}/>
      <Tri t={t} at={1.1} x={70} y={1700} s={56} color={YELLOW} rot={-10}/>
      <Tri t={t} at={1.2} x={960} y={1770} s={46} color={YELLOW} rot={20}/>
      <Tri t={t} at={1.15} x={30} y={560} s={36} color="#2F6FE0" rot={160}/>
      {/* whole-frame print grain + vignette */}
      <Fibers id="top" opacity={0.12} seed={9}/>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, transparent 60%, rgba(0,0,0,.35) 100%)'}}/>
    </AbsoluteFill>
  );
};

registerRoot(() => <Composition id="Reel" component={Scene} durationInFrames={120} fps={30} width={1080} height={1920}/>);
