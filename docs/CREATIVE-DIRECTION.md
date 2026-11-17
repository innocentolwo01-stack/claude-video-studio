<!-- Adapted from the user's MR Reels Autopilot add-on. -->
# Creative direction: motion-first marketing explainers

## Reference style
The supplied, licensed MR Motion Reels skill is the primary visual system. Do not imitate a single existing reel shot-for-shot. Make original storytelling and compositions using its visual grammar.

- Vertical 1080x1920, 30 fps. White or near-white opening frame, restrained visible grid, Manrope + Instrument Serif, legible 2px UI borders, one restrained accent.
- Large kinetic type, layered UI cards, charts that make an argument, morphing persistent objects, real product marks when correctly sourced, soft paper/ink sphere and light bloom transitions.
- Time motions to meaningful spoken words, not generic random animation. Change something visually roughly every 0.3-0.7 seconds where useful, but allow stillness for emphasis.
- Explain the marketing strategy visually: depict the competitive landscape, the company's position, mechanism, evidence, and recommendation. Avoid walls of text and default generic stock images.
- Narrator: the user's cloned voice with the persona in `docs/VOICE-AND-PERSONA.md` (comedy, sarcasm, charm), conversational, never movie-trailer.
- Use fully fact-checked claims. Search official sources when available; if unavailable, flag uncertain claims, do not invent metrics, quotes or logos.

## Timing model
Default 35–45 s (see AUTOPILOT.md). For a 60 s explainer: 0-3s hook, 3-10s setup, 10-40s 3-4 evidence beats, 40-52s payoff, 52-60s CTA. Adjust to narration duration rather than cutting speech.

## Defaults
- Mascot and accent come from the active brand profile (`styles/brands/<brand>.js`).
- No fabricated profile metrics: until the brand has real follower/post numbers, keep the outro numbers obviously placeholder or remove them.
- Use included synth bed and licensed SFX, not copyrighted popular audio.
- One primary font system and coherent accents. No generic AI imagery, blurry text, exploding captions on every word, or endless logo collages.
- The user's editorial scripts may include humour and criticism, but distinguish facts from opinions. No defamatory allegations presented as fact.
