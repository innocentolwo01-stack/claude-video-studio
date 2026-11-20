// Brand profile: ryanair
// Your style. Filled in by the first-run setup of the edit-reel skill; edit any value at any time.
// Files you add (mascot, music) go in public/styles/my-style/.
export const BRAND = {
  setupDone: true,
  // follow outro + every component that shows an account
  handle: '@lets.pitchit',
  bio: 'What I\'d do if I ran their ads',
  followers: 10000, posts: 50, following: 300,
  // main accent (selection boxes, buttons, active states)
  accent: '#073590',
  // episode palette (subject = Ryanair; colours from Ryanair's media centre via Simple Icons): navy chapters, yellow highlights
  dark: '#06276B', darkCard: '#0B3A8F', darkCardLine: '#1D4FA8', highlight: '#F1C933', secondary: '#F1C933', brandBg: '#073590',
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
