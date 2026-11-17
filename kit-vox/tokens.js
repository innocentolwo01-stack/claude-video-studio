// Vox kit tokens: palette resolution and stepped ("on twos") timing. Pure JS (no Remotion import) so node can test it.

export const DEFAULT_PALETTE = {red: '#B8312A', cream: '#F1E6D0', paper: '#FBF7EE', navy: '#14213D', yellow: '#F2C230'};
export const INK = '#111111';

const HEX = /^#[0-9a-fA-F]{6}$/;
const ok = (c) => typeof c === 'string' && HEX.test(c);

// subject: the company the episode is about ({primary, secondary}); brandVox: the posting brand's own vox palette.
// Any missing or invalid colour falls back to the next source, then to the default palette.
export const palette = (subject = null, brandVox = null) => {
  const pick = (key, dflt) => [subject?.[key], brandVox?.[key]].find(ok) ?? dflt;
  return {
    primary: pick('primary', DEFAULT_PALETTE.red),
    secondary: pick('secondary', DEFAULT_PALETTE.navy),
    paper: pick('paper', DEFAULT_PALETTE.paper),
    ink: pick('ink', INK),
    accent: pick('accent', DEFAULT_PALETTE.yellow),
    cream: DEFAULT_PALETTE.cream,
    red: DEFAULT_PALETTE.red,
  };
};

export const FPS_TWOS = 15;
export const onTwos = (t) => Math.floor(t * FPS_TWOS + 1e-6) / FPS_TWOS;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, p) => a + (b - a) * p;
const easeOut = (u) => 1 - (1 - u) ** 3;

// Stepped progress 0..1 (eased out, no overshoot).
export const stepProg = (t, start, dur) => easeOut(clamp((onTwos(t) - start) / dur));

// Stepped pop scale: 0 before `at`, then 0.6 -> 1.08 -> 1 over `dur`.
export const popStep = (t, at, dur = 0.27) => {
  const u = (onTwos(t) - at) / dur;
  if (u < 0) return 0;
  if (u >= 1) return 1;
  return u < 0.6 ? lerp(0.6, 1.08, u / 0.6) : lerp(1.08, 1, (u - 0.6) / 0.4);
};

// Deterministic PRNG (mulberry32) for torn edges, jitter, rotations.
export const rng = (seed) => {
  let a = (seed * 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let x = Math.imul(a ^ (a >>> 15), 1 | a);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
};

// Tiny hand-held jitter that changes on twos (the "boil" of paper animation).
export const boil = (t, seed = 1, amp = 1) => {
  const r = rng(Math.floor(onTwos(t) * FPS_TWOS) * 31 + seed);
  return [(r() - 0.5) * 2 * amp, (r() - 0.5) * 2 * amp, (r() - 0.5) * amp * 0.6];
};

export const FONTS_VOX = {display: 'Anton, Impact, sans-serif', body: 'Manrope, Inter, system-ui, sans-serif', marker: '"Caveat Brush", cursive'};
