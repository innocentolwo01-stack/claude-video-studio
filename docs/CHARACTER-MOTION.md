# Character motion

Inspiration: the round characters in two Notion films:
- *What is Notion*: the round Notion AI face.
- *Meet Custom Agents*: round coloured agent badges.


Direction: borrow the round characters' movement, function, animation, motion and details, and apply them to **our head**. Notion UI motions that suit us may also be borrowed.

Implementation: `kit/character.jsx` (`Actor`, `poseAt`, `SpeedLines`, `ThinkDots`, `WorkScribble`, `Stamp`) and `kit/notion-ui.jsx`.

## 1. What the Notion characters do (observed)

| Behaviour | Seen in | Detail |
|---|---|---|
| Lives in a ring | both | Face drawn inside a circle with a black outline (AI face) or a coloured badge (agents). |
| Thinking | WiN 0:28 | Face looks up-right, with the label "Thinking" and three dots (yellow, red, blue) bouncing in a wave. |
| Working | WiN 0:29–0:31 | The facial features turn into cursive loops (ℓℓ, ω) that change roughly every 2 frames at 24 fps, then re-form into the face. |
| Rides the work | WiN 0:30–0:35, 0:45 | Sits on the top-left/right corner of the card it is working on and moves with it. |
| Travels with intent | both | Arcs between targets, tilts into the direction of travel, and looks where it is going. |
| Speed lines | CA 0:19–0:23, 0:54 | 2–3 dashed lines in the agent's colour trail behind; dashes flicker on twos. |
| Pop-in / boop | CA 0:17–0:19 | Appears with overshoot and rotation. A finger poke squashes it, then it springs back. |
| Landing | CA 0:25–0:31 | Squash, wobble and a small rock as it settles on a card. |
| Carries things | CA 0:24–0:33, 0:44–0:47 | Drags a kanban card (the card lifts and tilts) or delivers a page, then drops it into place. |
| Leaves a trace | WiN 1:01–1:02 | Passes a list of questions and drops a "1 reply" mini-avatar under each one. |
| Hand-drawn life | WiN | Slight line "boil": tiny jitter on twos, never fully still. |
| Accessory | WiN 0:36 | Headphones while transcribing. **Not adopted**, because the 30 Oct direction says no character accessories. |

## 2. How our head does it (`Actor`)

The mascot stays itself (its PNG + rigged eyes and mouth, or its own face when `face: false`). It sits in a white ring with a black outline (`badge=1`, `ring=C.ink`); on dark, the ring is white.

| Behaviour | Implementation |
|---|---|
| Path | Waypoints `{t, x, y, s?, arc?}`. Each segment is a quadratic arc (default bend 0.18), eased quick-out / soft-in. A repeated point is a hold. |
| Anticipation | 0.12 s crouch (squash 10%) before any move longer than 0.25 s. |
| Stretch | Along the direction of travel, up to 16% at about 2600 px/s. |
| Tilt | Lean into horizontal velocity, ±15°. |
| Landing | Damped squash `0.14·e^(−7u)·cos(18u)` plus a rock of ±9°, over 0.45 s. |
| Boop | Same spring at 0.2 amplitude, for clicks and pokes. |
| Idle float | ±6 px bob at 2.3 rad/s and ±2.2° sway, only while resting. |
| Boil | ±0.7° rotation and ±0.7% scale jitter, changing 12×/s (on twos). |
| Gaze | Looks at `look: [x, y]` if given, otherwise toward travel, up-right when thinking, and in a scanning step pattern when working. |
| Appear / exit | Pop 0 → 1.18 → 1 with −28° spin-in over 0.42 s. Exit is a slight swell, then a shrink with a spin, over 0.3 s. |
| Speed lines | 3 dashed lines behind, in blue (or the given colour), above ~250 px/s; dashes reshuffle on twos. |

### States (`states: [{from, to, mood, look?, label?}]`)
| mood | Face | Extra |
|---|---|---|
| `think` | Gaze up-right, head tilt 8° | `ThinkDots` (yellow/red/blue wave) + optional label |
| `work` | Eyes narrowed (`focus`), scanning gaze, 5 Hz micro-nod | `WorkScribble`: a blue cursive ℓℓℓ line writing itself beside the head (our version of the scribble face) |
| `happy` | ^^ eyes, open smile | Use after a success or on landing |
| `wide` | Big eyes, small "o" mouth | Surprise or reveal |
| `talk` | Lip-sync mouth | Will use the voice envelope in real productions |

### Interactions
- **Carry:** `poseAt(t, cfg)` returns the pose, so an object can ride the actor. `Kanban` uses it: the card eases onto the actor in 0.15 s, lifts with a blue border, tilts with the actor, and drops with a "tag" pop.
- **Stamp:** `Stamp` pops a mini head and "1 reply" where the actor has passed.
- **Cursor role:** the pointer badge from the style kit (`HeadCursor`) is still used for click/type interactions. `Actor` is for the character *acting*.

## 3. Rules
1. The character always has a job on screen: thinking, working, carrying, answering, ticking. It is never decoration.
2. One move at a time. Every move has anticipation → travel → landing.
3. It rests on the object it is working on (a corner of the card), not floating in empty space.
4. Speed lines only on real travel; never on a resting head.
5. Head only. No body, hands or accessories.

## 4. Notion UI motions adopted (`notion-ui.jsx`)
| Component | From | Use |
|---|---|---|
| `TypeLine` | WiN 0:00–0:06 | Typewriter headline on blank white with a tall blinking caret, for hooks |
| `PillTag` | WiN 0:08–0:15 | "It's not a [✕ Task tracker]" pills that pop and get crossed out |
| `CheckList` | WiN 1:18–1:24 | Boxes fill blue, the check draws, text strikes through and dims, staggered |
| `Kanban` + carry | CA 0:24–0:33 | The actor moves a card between columns; the columns reflow |
| `ReactionPop` | WiN 1:04 | Big "🔥 6" reaction pill that pops and counts up |
| `AvatarStack` | CA 0:51 | Overlapping avatars + "+2" |
| `TaskSwarm` | CA 0:08–0:14 | Scattered "busywork" chips that drift, then get swept off by a fly-through |

Not yet adopted (candidates): the task conveyor belt (CA 0:00–0:07), night "rocket" agents carrying vertical labels (CA 0:55–1:00), the comment-thread reply sweep as a full component, and logo walls.
