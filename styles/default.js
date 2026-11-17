// MR Motion style defaults: white grid, blue accent, synthesized music bed, no mascot.
// styles/my-style.js starts as a copy of this and is filled in during the first-run setup.
export const BRAND = {
  setupDone: false,
  // follow outro + every component that shows an account
  handle: '@yourhandle',
  bio: 'Your short bio here',
  followers: 10000, posts: 50, following: 300,
  // main accent (selection boxes, buttons, active states)
  accent: '#3B72E5',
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
