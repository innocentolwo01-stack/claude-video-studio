// Captions, checked against script.txt. {serif: 1} = Instrument Serif italic, {b: 1} = bold, box: 'id' = blue selection box.
const W = (w, t, o = {}) => ({w, t, ...o});
const s = (box) => ({serif: 1, box}), b = (box) => ({b: 1, box});

// beat 1 · hook (white)
export const CAPS_HOOK = [
  {words: [W('Your', 0.005), W('AI', 0.3, {b: 1}), W('answers', 0.45), W('are', 0.995), W('bad', 1.175, s('a'))]},
  {words: [W('because', 1.49), W('your', 1.895), W('prompts', 2.145, {b: 1}), W('are', 2.44), W('lazy.', 2.645, s('b'))], end: 2.85},
];
// beat 2 · dark
export const CAPS_FIX = [
  {y: 'center', words: [W("Here's", 2.9), W('the', 3.115), W('fix.', 3.26, s('c'))], end: 3.62},
];
// beats 3–5 · white
export const CAPS_MAIN = [
  {words: [W('First,', 3.65, {b: 1}), W('give', 4.07), W('it', 4.29), W('a', 4.37), W('role.', 4.51, s('d'))]},
  {words: [W('Second,', 4.925, {b: 1}), W('show', 5.54), W('it', 5.91), W('one', 5.95), W('example', 6.22, s('e'))]},
  {words: [W('of', 6.905), W('what', 6.945), W('good', 7.085, {serif: 1}), W('looks', 7.37), W('like.', 7.615)]},
  {words: [W('Third,', 8.115, {b: 1}), W('ask', 8.555), W('it', 8.635), W('to', 8.81), W('critique', 8.93, s('f'))]},
  {words: [W('its', 9.43), W('own', 9.615), W('answer,', 9.93)]},
  {words: [W('then', 10.39), W('rewrite.', 10.62, s('g'))]},
  {words: [W('Do', 11.225), W('that,', 11.35), W('and', 11.63), W('ChatGPT', 11.92, {b: 1})]},
  {words: [W('goes', 12.44), W('from', 12.695), W('average', 13.0, {serif: 1}), W('to', 13.565), W('expert.', 13.78, s('h'))]},
  {words: [W('Follow', 14.445, s('i')), W('for', 14.875), W('more,', 15.165)]},
  {words: [W('and', 15.42), W('comment', 15.58), W('PROMPT', 16.005, b('j'))]},
  {words: [W('for', 16.345), W('my', 16.46), W('templates.', 16.635, {serif: 1})], end: 17.29},
];
