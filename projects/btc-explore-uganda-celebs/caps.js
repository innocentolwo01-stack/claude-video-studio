// Caption phrases (draft from scripts/prep.py). Fix whisper slips by hand, then style keywords:
// {serif: 1} = Instrument Serif italic, {b: 1} = bold, box: 'id' = blue selection box (same id = one box).
const W = (w, t, o = {}) => ({w, t, ...o});

export const CAPS = [
  {words: [W("Do", 0.005), W("you", 0.12), W("know", 0.37), W("who's", 0.55), W("selling", 0.805)]},
  {words: [W("Uganda", 1.25, {b: 1}), W("to", 1.485), W("the", 1.58), W("world", 1.72), W("right", 2.035)]},
  {words: [W("now?", 2.34)]},
  {words: [W("DJ", 2.745, {b: 1, box: 'dj'}), W("Khaled.", 3.08, {b: 1, box: 'dj'})]},
  {words: [W("Officially.", 3.915, {serif: 1})]},
  {words: [W("“Friend", 4.83, {serif: 1}), W("of", 5.34, {serif: 1}), W("Uganda.”", 5.555, {serif: 1})]},
  {words: [W("Twelve", 6.21, {b: 1}), W("months.", 6.665)]},
  {words: [W("Announced…", 7.16), W("in", 8.01), W("Miami.", 8.07, {b: 1, box: 'mi'})]},
  {words: [W("How", 8.66), W("much", 8.945), W("did", 9.045), W("it", 9.235), W("cost?", 9.555, {b: 1})]},
  {words: [W("Nobody's", 9.925, {serif: 1}), W("saying.", 10.445, {serif: 1})]},
  {words: [W("And", 10.925), W("it's", 11.12), W("not", 11.31), W("new.", 11.525)]},
  {words: [W("Kanye", 11.925, {b: 1}), W("in", 12.42), W("2018.", 12.7)]},
  {words: [W("Barcelona", 13.925, {b: 1, box: 'bl'}), W("legends", 14.74, {b: 1, box: 'bl'}), W("in", 15.25), W("2016.", 15.365)]},
  {words: [W("Next", 16.67), W("year,", 16.96)]},
  {words: [W("the", 17.42), W("Tourism", 17.58), W("Board", 18.015), W("wants", 18.315), W("almost", 18.59)]},
  {words: [W("two", 18.88, {b: 1, box: 'bn'}), W("billion", 19.12, {b: 1, box: 'bn'}), W("shillings", 19.56, {b: 1, box: 'bn'}), W("for", 20.185), W("influencers", 20.33, {serif: 1})]},
  {words: [W("and", 20.995), W("foreign", 21.07), W("TV.", 21.55)]},
  {words: [W("Here's", 22.615, {serif: 1}), W("the", 23.01), W("thing.", 23.225, {serif: 1})]},
  {words: [W("A", 23.675), W("celebrity", 23.715), W("visits", 24.35), W("once.", 24.645, {b: 1})]},
  {words: [W("Posts", 25.085), W("three", 25.54, {b: 1}), W("photos.", 25.68), W("And", 26.055), W("leaves.", 26.27, {b: 1, serif: 1})]},
  {words: [W("Meanwhile,", 26.97)]},
  {words: [W("the", 27.86), W("best", 27.99), W("ad", 28.3, {b: 1}), W("Uganda", 28.545), W("ever", 28.955)]},
  {words: [W("had…", 29.33)]},
  {words: [W("didn't", 29.67), W("cost", 30.05, {b: 1, box: 'sh'}), W("a", 30.315, {b: 1, box: 'sh'}), W("shilling.", 30.44, {b: 1, box: 'sh'})]},
  {words: [W("Part", 31.155), W("2:", 31.495, {b: 1}), W("let", 32.0), W("Uganda", 32.29)]},
  {words: [W("speak", 32.54, {serif: 1}), W("for", 33.02, {serif: 1}), W("itself.", 33.135, {serif: 1})], end: 33.79},
];
