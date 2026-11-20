// Brand profile: uganda-airlines
// Your style. Filled in by the first-run setup of the edit-reel skill; edit any value at any time.
// Files you add (mascot, music) go in public/styles/my-style/.
export const BRAND = {
  setupDone: true,
  // follow outro + every component that shows an account
  handle: '@lets.pitchit',
  bio: 'What I\'d do if I ran their ads',
  followers: 10000, posts: 50, following: 300,
  // main accent (selection boxes, buttons, active states)
  accent: '#E91D26',
  // episode palette (subject = Uganda Airlines): flag colours black / yellow / red; colours sampled from the official logo SVG (Wikipedia): black #131718, red #E91D26, yellow #FFD42A
  dark: '#131718', darkCard: '#22262A', darkCardLine: '#34393E', highlight: '#FFD42A', secondary: '#FFD42A', brandBg: '#131718',
  // mascot: null = no mascot (a round brand badge with your initial stands in for it),
  // or a 1280×1280 transparent PNG path inside public/, e.g. 'styles/my-style/head.png'
  character: null,
  // face: where the rig draws eyes and mouth on the mascot (pixels on the 1280×1280 image),
  // or false when the mascot already has its own face (it then moves and bounces but has no lip-sync)
  face: {eyes: [[465, 712], [752, 712]], mouth: [615, 940], eyeScale: 1, mouthScale: 1},
  // music bed: file, usable length (s), loop restart point (s), integrated loudness of the file
  music: 'sounds/alt/music/synth-bed-01.mp3', musicLen: 58, musicLoopFrom: 0, musicFileLufs: -13,
  // SFX folder inside public/
  sfx: 'sfx',
};
