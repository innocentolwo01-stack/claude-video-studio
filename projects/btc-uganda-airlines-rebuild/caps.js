// Caption phrases (draft from scripts/prep.py). Fix whisper slips by hand, then style keywords:
// {serif: 1} = Instrument Serif italic, {b: 1} = bold, box: 'id' = blue selection box (same id = one box).
const W = (w, t, o = {}) => ({w, t, ...o});

export const CAPS = [
  {words: [W("If", 0.005), W("I", 0.26), W("ran", 0.3), W("marketing", 0.48, {b: 1}), W("for", 1.265)]},
  {words: [W("Uganda", 1.525, {b: 1}), W("Airlines,", 1.98, {b: 1})]},
  {words: [W("I'd", 2.62), W("stop", 2.77), W("making", 3.045), W("national", 3.345, {serif: 1})]},
  {words: [W("pride", 3.88, {serif: 1}), W("the", 4.32), W("main", 4.36), W("selling", 4.65), W("point.", 5.16)]},
  {words: [W("Because", 6.295), W("patriotism", 6.485, {serif: 1}), W("isn't", 6.935)]},
  {words: [W("a", 7.305), W("competitive", 7.345, {b: 1, box: 'a'}), W("advantage.", 8.13, {b: 1, box: 'a'})]},
  {words: [W("I'd", 8.76), W("sell", 8.915), W("convenience,", 9.215, {b: 1})]},
  {words: [W("connection", 10.36, {b: 1}), W("and", 11.25), W("getting", 11.49, {serif: 1}), W("home.", 11.915, {serif: 1})]},
  {words: [W("My", 12.43), W("value", 12.61), W("proposition?", 12.85, {b: 1})]},
  {words: [W("Less", 13.69, {b: 1}), W("travelling.", 13.985, {b: 1})]},
  {words: [W("More", 14.695, {serif: 1}), W("living.", 15.04, {serif: 1})]},
  {words: [W("I'd", 15.635), W("go", 15.765), W("after", 15.985), W("Ugandans", 16.295, {b: 1}), W("abroad,", 16.91, {b: 1})]},
  {words: [W("business", 17.355, {b: 1}), W("travellers", 18.045, {b: 1}), W("and", 18.61), W("tourists.", 18.735, {b: 1})]},
  {words: [W("Different", 19.565), W("people.", 20.06, {serif: 1})]},
  {words: [W("Different", 20.565), W("reasons", 21.12, {b: 1, box: 'r'}), W("to", 21.615), W("book.", 21.665, {b: 1, box: 'r'})]},
  {words: [W("My", 22.12), W("London", 22.405, {b: 1}), W("campaign?", 22.545)]},
  {words: [W("Straight", 23.29, {b: 1, box: 's'}), W("Home.", 23.885, {serif: 1, box: 's'})]},
  {words: [W("Now,", 24.355)]},
  {words: [W("imagine", 24.93), W("this.", 25.43)]},
  {words: [W("A", 26.02), W("mum", 26.06, {serif: 1}), W("in", 26.27), W("Kampala,", 26.46, {b: 1}), W("waiting", 27.315)]},
  {words: [W("for", 27.715), W("her", 27.825), W("son…", 28.17, {serif: 1}), W("while", 28.445), W("he's", 28.67)]},
  {words: [W("stuck", 28.895, {b: 1}), W("at", 29.15), W("a", 29.245), W("connecting", 29.32), W("airport.", 29.855)]},
  {words: [W("The", 30.39), W("message?", 30.69)]},
  {words: [W("Skip", 31.46, {b: 1}), W("the", 31.635, {b: 1}), W("stopover.", 31.96, {b: 1})]},
  {words: [W("Not", 32.825), W("the", 32.865), W("moments", 32.905, {serif: 1}), W("that", 33.235, {serif: 1}), W("matter.", 33.535, {serif: 1})]},
  {words: [W("That's", 34.395), W("what", 34.51), W("I'd", 34.81), W("sell.", 34.9, {serif: 1})]},
  {words: [W("Share", 35.25, {b: 1}), W("this", 35.46), W("with", 35.55), W("someone", 35.885), W("at", 36.08)]},
  {words: [W("Uganda", 36.2, {b: 1}), W("Airlines.", 36.54, {b: 1})], end: 37.23},
];
