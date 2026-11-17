# Kit reference

Generated from `kit/*.jsx`. Every component takes `t` (seconds, from `useT()`) and timing props in seconds.
Read the source of a component before using it: the props below are the signature only.

## kit.jsx

Core: tokens (C, fonts), time helpers, Background, Captions, SelectionBox, Card, Chip, Head rig, Stage transitions

- `C`
- `SANS`
- `SERIF`
- `MONO`
- `EASE`
- `clamp` `(v, a = 0, b = 1)`
- `prog` `(t, start, dur, easing = EASE)`
- `useT` `()`
- `lerp` `(a, b, p)`
- `pop` `(t, at, dur = 0.28)` — gentle pop: 0.6 -> 1.06 -> 1
- `enter` `(t, at, dur = 0.3, dy = 14)` — entrance: blur 10 -> 0, y 14 -> 0, opacity
- `Background` `{theme = 'white'}` — keeps 45% instead of fading to nothing.
- `SelectionBox` `{p = 1, theme = 'white', children, pad = '2px 12px'}`
- `Captions` `{phrases, theme = 'white', y = 320}`
- `Card` `{theme = 'white', at = 0, t, x = 90, y, w = 900, h, style, children}`
- `Chip` `{children, color = '#666', bg = C.soft, border, style}` — Neutral chips get a border so they never melt into white; colored chips (custom bg) don't need one.
- `Spinner` `{t, size = 30, color = C.amber}`
- `CheckDot` `{s = 1, size = 32, color = C.green}`
- `Roll` `{t, at, from, to, dur = 0.35}` — Rolling number: old value rolls up and out, new value rolls in.
- `mouthFromNoise` `(t)`
- `Head` `{t, x, y, size, talk = 0, opening, gaze = [0, 0], cursor = 0, tilt = 0, mood = null, pointer = true, ring = C.blue}` — cursor: 0..1 badge amount; pointer=false draws the badge as a plain ring (Notion-style round character).
- `cursorTip` `(size)` — Tip of the badge pointer relative to the head center, for a given size (cursor = 1).
- `Ripple` `{t, at, x, y, color = C.blue}`
- `Stage` `{scenes}`

## character.jsx

Actor: the character that moves, thinks, works, talks (CHARACTER-MOTION.md)

- `poseAt` `(t, {path, appear, exit, boops = [], float = 1, boil: boilAmt = 1})` — cfg: {path, appear?, exit?, boops?: [t], float?: 0..1, boil?: 0..1 (lower it for big heads)}
- `SpeedLines` `{t, pose, size, color = C.blue}` — Dashed speed lines trailing behind (Custom Agents). Dashes re-shuffle on twos.
- `ThinkDots` `{t, x, y, label, size = 18, theme = 'white'}` — "Thinking" — three dots (yellow, red, blue) bouncing in a wave, optional label.
- `WorkScribble` `{t, x, y, scale = 1, color = C.blue}`
- `Stamp` `{t, at, x, y, label = '1 reply', theme = 'white'}` — A small trace the character leaves behind as it passes items ("1 reply" in the Notion film).
- `lipSync` `(t, env)` — envelope: per-frame voice levels (scripts/envelope.py) — drives the mouth while mood is 'talk'.
- `Actor` `{t, path, states = [], appear, exit, boops = [], size = 200, badge = 1, ring = C.ink, trail = C.blue, theme = 'white', float = 1, boil = 1, envelope}`

## audio.jsx

SoundLayer (music + SFX cues) and cue helpers

- `MUSIC` — ≈ −34.8 LUFS, the level the user approved in Prompt-Libraries-Video (final master, voice at −14 LUFS).
- `MUSIC_UNDER_VOICE`
- `MUSIC_SYNTH` — Synthesized fallback bed (−12.8 LUFS file): use volume 0.058 for about the same level.
- `c` `(s, t, v = 1)`
- `typing` `(t0, text, cps, v = 0.7)` — (the kit's typers show character i at t0 + (i + 1) / cps). Cycles three key variants.
- `ticks` `(t0, t1, n, curve = 'linear', s = 'tick_a', v = 0.7)` — Tick runs for counters and sequential fills. curve 'out' = decelerating, 'in' = accelerating.
- `pops` `(times, v = 0.9)` — Staggered pops that climb in pitch (pop_1 → pop_4).
- `stageCues` `(scenes)` — Transition sounds for a <Stage> scene list.
- `ctaCues` `(at, keyword = 'VIDEO', o = {follow: 0.88, comment: 1.05, type: 1.4, send: 2.02, reply: 2.5, dm: 2.95})` — Matches CTAStack's default offsets.
- `MUSIC_LEN` — usable length of the music track (`BRAND.musicLen`)
- `REF_VOICE_LUFS` — Pass the tight voice's loudness as `voiceLufs` and the music keeps that same distance under any voice.
- `REF_MUSIC_FILE_LUFS`
- `SoundLayer` `{cues = [], music, musicVolume: mv, voiceLufs, fadeIn = 0.8, fadeOut = 1.2, musicLen = MUSIC_LEN, loopFrom = BRAND.musicLoopFrom, xfade = 2.5}`

## components.jsx

The 17 base UI components + HeadCursor (style guide §8)

- `tone` `(theme)`
- `Bot` `{size = 40, color = 'white'}`
- `Avatar` `{t, size = 108}`
- `Logo` `{src, label = '?', color = C.blue, size = 56, radius = 14}` — Logo slot: pass `src` (file in public/) for real brand logos; otherwise a monogram tile.
- `HeadCursor` `{t, path, clicks = [], size = 150, from}` — Head as cursor that walks a path of [x, y, time] waypoints (pointer tip lands on x, y) and clicks.
- `Phone` `{t, at, x = 540, y = 960, w = 460, video, clips = [], views, viewsAt, viewsDur = 0.9, handle = BRAND.handle.replace(/^@/, ''), ring = C.blue, badge, children}`
- `RepoCard` `{t, at, y = 500, theme = 'white', owner, name, desc, stars, starsTo, starAt, forks, license = 'MIT license', icon}` — ---------- 1 · GitHub repo card ----------
- `StatCounter` `{t, at, to, from = 0, dur = 1.3, suffix = '+', label = 'GITHUB STARS', theme = 'white', color = '#E2A93B', cx = 540, cy = 930, r = 230, icon = '★', solid = false}` — solid: fill the dial with `color` and draw the numbers in white (for brand-color moments).
- `SeriesCard` `{t, at, day, total = 7, series = 'TOOLS YOU SHOULD KNOW', handle = BRAND.handle, nextAt, theme = 'white', y = 520}` — ---------- 3 · Series card ("Day 07") ----------
- `ChatWindow` `{t, at, name = 'Assistant', logo, prompt, typeAt, sendAt, skill, skillAt, reply, replyAt, theme = 'white', y = 500, h = 620, cps = 26, wps = 14}` — ---------- 4 · Chat window ----------
- `Terminal` `{t, at, title = 'terminal', lines, theme = 'dark', y = 640, h = 420}` — lines: [{kind: 'cmd' | 'ok' | 'out', text, at, cps?}]
- `Orbit` `{t, at, cx = 540, cy = 1000, R = 330, label = 'your-app', nodes = 5, theme = 'dark'}` — ---------- 6 · Orbit / agent diagram ----------
- `Stepper` `{t, at, steps, title = 'render this reel', tag = 'style-kit', theme = 'white', y = 1395}` — ---------- 7 · Persistent stepper ----------
- `StatusList` `{t, at, title = 'Phase 2 · Coverage-led hunting', badge = 'isolated agents', rows, theme = 'dark', y = 540}`
- `ReportBoard` `{t, at, tabs = ['REPORT.md', 'FINDINGS.md', 'NEEDS-CHECK.md'], groups, theme = 'white', y = 500}` — groups: [{label, color, at, items: [{text, badge, strikeAt?}]}]
- `BarChart` `{t, at, title = 'Found per run', note = 'unique, across runs', bars, max, theme = 'white', y = 480, h = 400}` — bars: [{label, value, add?, at}] — `add` is the newly found part drawn in blue on top.
- `LineChart` `{t, at, title = 'Stars', value, values, dur = 1.2, color = '#E2A93B', theme = 'white', y = 900, h = 360}`
- `toggleAt` `(y, i)`
- `ToggleList` `{t, at, title = 'WORKS IN', items, theme = 'white', y = 520}`
- `tileAt` `(y, i)`
- `ConnectorGrid` `{t, at, title = 'Add connector', tiles, selected = [], more = '+40', pill = '50+ apps', pillAt, theme = 'white', y = 520}`
- `BatchGrid` `{t, at, n = 25, cols = 5, fillAt, fillDur = 0.9, checkAt, checkDur = 1.0, title = 'Batch', doneLabel = 'all transcripts ready', theme = 'white', y = 500}`
- `Highlighter` `{t, at, file = 'README.md', title, parts, hlAt, theme = 'white', y = 520, h = 500}` — parts: [{text, hl?: true}] — highlighted parts get a yellow sweep at hlAt, the rest dims.
- `TimerCard` `{t, at, dur = 2.0, toSeconds = 7664, tasks = 12, title = 'Autonomous run', theme = 'dark', y = 560}`
- `CTAStack` `({t, at, handle = BRAND.handle.replace(/^@/, ''), bio = BRAND.bio, bio2 = 'Short videos about tools you should know', keyword = 'VIDEO', link, theme = 'white',` — All times are offsets from `at`. Defaults reproduce the reference rhythm (~4 s).

## notion-ui.jsx

Notion-style motions: TypeLine, PillTag, CheckList, Kanban, ReactionPop, AvatarStack, TaskSwarm

- `TypeLine` `{t, at, text, cps = 14, y = 900, size = 76, weight = 700, theme = 'white', hideCaretAt}` — Typewriter line on blank white with a tall blinking caret ("Notion is……").
- `PillTag` `{t, at, label, icon = '', tone = 'blue', crossAt, size = 34}`
- `CheckList` `{t, at, items, x = 150, y = 700, size = 44, theme = 'white'}` — Checklist: boxes fill blue, the check draws, the text strikes through and dims, staggered.
- `ReactionPop` `{t, at, emoji = '🔥', from = 1, to = 6, x = 540, y = 960, size = 1}` — Big emoji reaction counter that pops and counts up ("🔥 6").
- `AvatarStack` `{t, at, x = 540, y = 960, count = 5, more = 2, size = 96}` — Overlapping avatar row with a "+N" count. First avatar is our head.
- `TaskSwarm` `{t, at, sweepAt, tasks, area = [60, 520, 960, 900], theme = 'white'}` — "Busywork" swarm: scattered, rotated task chips drifting; swept away at sweepAt.
- `kanbanSlot` `(x, y, col, row)`
- `Kanban` `{t, at, x = 90, y = 560, columns, carry, pose}`

## ui-v2.jsx

Editor/creator UIs: NLE card, prompt bar, track panel, feed conveyor, style orbit

- `NLECard` `{t, at, stopAt, dropAt, x = 140, y = 520, w = 800, h = 250, stampText = '❚❚ STOPPED', hoursAt, hoursTo = 252, hoursDur = 0.8}` — hoursAt/hoursTo: an amber clock chip racing from 0 to `hoursTo` minutes ("spending hours on a timeline").
- `EditorPanel` `{t, at, x = 90, y = 520, w = 900, rows, title = 'Claude', subtitle = 'Editing your videos', logoSlot = true}` — rows: [{thumb, name, landAt, from, to}] — progress fills between from..to, check at `to`.
- `InsightsSheet` `{t, at, views = 200000, countAt, countDur = 1.0, chartAt, chartDur = 0.8, chipAt, igLogo, x = 90, y = 1060, w = 900, h = 560}`
- `LogoTile` `{t, at, xAt, flickAt, x, y, size = 230, logo, name, dir = [0, -1]}` — ---------- LogoTile: real-logo tile that pops, gets ✕, and flicks away ----------
- `PromptBar` `{t, at, text, typeAt, cps = 40, sendAt, x = 90, y = 800, w = 900, placeholder = 'Ask Claude to edit…', chips = ['+ Add clips', '200K style', 'All sources']}` — ---------- PromptBar: wide "ask to edit" bar; avatar slot on the left for the actor ----------
- `TrackPanel` `{t, at, steps, x = 90, y = 1250, w = 900}`
- `FeedConveyor` `{t, at, freezeAt, markAt, x = 105, y = 470, w = 870, h = 1080, cols = 3}` — ---------- FeedConveyor: identical template videos scrolling, freezing on "same" ----------
- `StyleOrbit` `{t, cx = 540, cy = 1040, rx = 410, ry = 330, chips, spin = 22, start = -90, layer = 'front'}` — Render twice around the head: layer="back" (upper half of the orbit, behind) and layer="front".

## ui-v3.jsx

Footage (head in 5 looks), style preview, role card, upload zone, customizer, CommentCTA, GuideBook

- `STYLE_LABEL` — style: 'raw' | 'futuristic' | 'collage' | 'motion' | 'cinematic'
- `Footage` `{t, style = 'raw', w, h, env, accent = C.blue, caption, captionFont = 'sans', float = 1}`
- `StylePreview` `{t, at, x, y, w, h, styles, env, file = 'talking-head.mp4'}` — styles: [{from, style}] in time order.
- `roleSlot` `(x, y, w = 560)` — Fixed width so a badge can fly into the logo slot: slot center = (x − w/2 + 62, y + 60).
- `RoleCard` `{t, at, x = 540, y, w = 560, logo, title, subtitle}`
- `uploadFilePos` `(t, {start, end, grabAt, dropAt})` — ---------- UploadZone: drag a file in, upload, done ----------
- `UploadZone` `{t, at, x = 90, y = 560, w = 900, h = 470, file, path, doneAt}`
- `PromptLine` `{t, at, x = 90, y = 410, w = 900, entries, logo}` — entries: [{text, at, cps, sendAt}]
- `SWATCHES` — ---------- Customizer: font / color / motion / pace controls ----------
- `Customizer` `{t, at, x = 90, y = 1080, w = 900, font, color, motion, pace}`
- `customizerTarget` `(x, y, w, rowIdx, frac)`
- `GuideBook` `{t, w = 380, h = 500, handle = BRAND.handle}` — ---------- Guide booklet ----------
- `CommentCTA` `{t, at, keyword = 'EDIT', typeAt, sendAt, guideAt, head = [540, 700], igLogo, barY = 1330}` — ---------- CommentCTA: comment bar types the keyword, comment flies to the head, guide pops out ----------

## ui-v4.jsx

ID badge, confirm dialog, dock, clock, gallery, share sheet, cover flow, checklist, radial menu, clone grid, toast

- `badgePose` `(t, at, exitAt)` — ---------- IDBadge: staff badge swinging on a lanyard ----------
- `badgePoint` `(t, at, exitAt, x, top, w, lx, ly)` — local point (lx from badge left, ly from `top`) → screen, following the swing (pivot at the lanyard top)
- `IDBadge` `{t, at, exitAt, x = 540, top = 470, w = 460, h = 640, photo, name, role, owner = BRAND.handle}`
- `dialogBtn` `(x, y, w, i)`
- `DialogIcon` `()`
- `ConfirmDialog` `{t, at, pressAt, x = 540, y = 700, w = 860, title, body, buttons = ['Go back', 'Keep Claude']}`
- `DOCK` — items: [{node, label, liftAt?, poofAt?, running?}]
- `dockSlot` `(cx, n, i)`
- `Dock` `{t, at, items, cx = 540, y = 1560}`
- `RushClock` `{t, at, spinFrom, spinTo, hours = 6, rewindAt, x = 540, y = 860, r = 250}` — ---------- RushClock: hours fly by, then rewind to zero ----------
- `galleryThumb` `(i)`
- `GalleryGrid` `{t, at, selectAt, select = 1, dimAt}`
- `shareTile` `(i)`
- `ShareSheet` `{t, at, tiles, tapAt, chatAt, sendAt, env, chatLogo}` — tiles[0] is the target (real logo). chatAt: the sheet turns into a chat that records a voice note driven by `env`.
- `CoverFlow` `{t, at, items, env, cx = 540, cy = 1010, w = 520, h = 740, spacing = 380, fanAt, labelAt}`
- `checkTarget` `(i)`
- `toggleTarget` `(n)`
- `AutoChecklist` `{t, at, rows, autoAt, title = 'Edit checklist'}`
- `RADIAL` — chips: [{kind: 'color'|'font', value}]; taps: [{at, chip}] — each tap beams into the center and applies.
- `chipPos` `(t, i, n)`
- `radialState` `(t, chips, taps, base = {color: C.blue, font: 'sans'})`
- `RadialBackdrop` `{t, at, color, r = 290}`
- `RadialMenu` `{t, at, chips, taps, label = 'Your style.', labelY = 1580}`
- `CloneGrid` `{t, steps, sleepAt, tagAt}`
- `CopyToast` `{t, steps, y = 1650}` — ⌘C ⌘V keycap toast that flashes on each copy step

## ui-v5.jsx

Course/game UIs: windows, prompt card, HUD countdown, level banner, achievements, tool inventory, taste gauge, recap

- `panel`
- `LOGOS` — ---------- shared: logos, tools, icons ----------
- `TOOLS`
- `ToolMark` `{k, size = 100}`
- `FolderIcon` `{size = 160, open = 0, glyph, tint = C.blue}`
- `tabCenter` `(x, y, i)` — Desktop window. Tabs have fixed 120 px slots starting 110 px from the left: tabCenter() gives click targets.
- `Win` `{x, y, w, h, title, tabs, active = -1, children, style}`
- `PromptCard` `{n, title, text, w = 760, sent = 0}`
- `Kbd` `{k, on = 0}`
- `LEVELS` — ---------- A: footer HUD, level ribbon, achievement ----------
- `HUD_POS`
- `CountdownHUD` `{t, at, start, end, outAt, dark = false, levels = LEVELS}`
- `LevelBanner` `{t, at, n, name, y = 980}`
- `Achievement` `{t, at, text, sub, hold = 1.3}`
- `HookCourse` `{t, T, env}` — T: {reels, box, suck, lockDrop, lock, price, watch, unlock, free, out}
- `DL_TARGETS`
- `DownloadOpen` `{t, T}` — T: {at, dl, done, open, code, browser, cross}
- `FOLDER_TARGETS`
- `SUBS` — T: {at, menu, click, folder, type, enter, open, subs: [t, t, t]}
- `FolderSetup` `{t, T, name = 'AI Video Editor'}`
- `CC_TARGETS`
- `CodeChatSetup` `{t, T}` — T: {at, newChat, env, local, pick, folder, see, seeEye, use, files}
- `slotPos` `(i)`
- `ToolInventory` `{t, T}` — T: {at, five, fills: [t×5], roles: [t×5], done}
- `NoInstall` `{t, T}` — T: {at, cross, card, paste, send}
- `tasteValue` `(t, T)`
- `TasteGauge` `{t, T, x = 540, y = 1100, r = 290}` — T: {at, refs: [t×5], style, links, paste, full, shrink}
- `RefPick` `{t, T, env}`
- `TemplateCard` `{w, h, t, dim = 0, same}` — ---------- A L3 (dark): ours stands out of identical templates ----------
- `StandOutGrid` `{t, T, env}` — T: {at, ours, dim}
- `RD` — ---------- A L4: film → drag clip into Raw Footage → PROMPT 03 ----------
- `RecordDrop` `{t, T, env}` — T: {at, rec, file, grab, drop, prompt, send}
- `HookFix` `{t, T, msg = 'make the hook bigger'}` — T: {at, off, type, send, fix}
- `FinishRecap` `{t, T, env}` — T: {at, path, reel}
- `ToolsVsTaste` `{t, T}` — T: {tools, cut, taste}
- `PromptPackCTA` `{t, T, keyword = 'EDITOR', igLogo}` — T: {at, type, send, env, seal, fly}
- `NextEpisode` `{t, at, unlockAt, y = 1400, title = 'My editing style'}` — ---------- follow-up teaser: next episode card that unlocks ----------

## ui-v6.jsx

Metro-line map: rail, stops, live counter, split taste

- `STOP_GAP`
- `stopY` `(i)`
- `camAt` `(t, stops)`
- `MapGrid` `{camY}` — grid that scrolls with the camera (replaces the fixed background in the map scene)
- `RAIL_X`
- `MetroRail` `{t, camY, stops, headY}`
- `CheckoutRip` `{t, T}`
- `LiveCounter` `{t, at, outAt}`
- `MapTitle` `{t, at}`
- `StopApp` `{t, T}` — T: {at, get, done, open, code, crossIn, cross}
- `StopTree` `{t, T, name = 'AI Video Editor'}`
- `StopLocal` `{t, T, path = '~/Desktop/AI Video Editor'}`
- `StopHub` `{t, T}`
- `StopPrompt` `{t, T}` — T: {at, sweep, sticker, paste, drop}
- `StopMood` `{t, T, env}`
- `StopKey` `{t, T}`
- `StopLineup` `{t, T, env, ours = 3}` — T: {at, scan, ours, dim}
- `StopFilm` `{t, T, env}` — T: {at, rec, shrink, drop, prompt, send}
- `StopLayers` `{t, T, env}` — T: {at, video, cuts, captions, music, collapse, ready}
- `StopVoice` `{t, T, env}` — T: {at, off, rec, send, fix}
- `Overview` `{t, T, stops, env}` — T: {at, checks, end}
- `SplitTaste` `{t, T}` — T: {at, cut, taste}

## ui-v7.jsx

Rebuilt Instagram screens: IGSheet, Toggle, SwitchTracker, line icons (Ico), Redact

- `Ico` `{name, size = 44, color = C.ink, sw = 1.9, fill = 'none', style}`
- `FbLogo` `{size = 40}`
- `GoogleG` `{size = 48}`
- `IgLogo` `{size = 40, radius}`
- `Redact` `{w = 280, size = 32, dark}` — Private info is never rendered: a frosted placeholder stands in for it.
- `BlurAvatar` `{size = 84}`
- `InitialAvatar` `{size = 84, initials, color = C.blue}`
- `togP` `(t, onAt, offAt, init = 0)` — onAt/offAt animate it; init = starting state (0 off, 1 on).
- `Toggle` `{p, w = 96, h = 56, dark, color = C.blue}`
- `SelRect` `{t, at, outAt, x, y, w, h, color = C.blue, r = 14}` — ---------- selection rectangle (absolute) ----------
- `SHEET` — ---------- IGSheet ----------
- `layoutRows` `(rows, t)`
- `scrollAt` `(t, moves = [])`
- `rowRect` `(sc, id, t, B = SHEET)`
- `togglePt` `(sc, id, t, B = SHEET)`
- `reqBtn` `(sc, id, which, t, B = SHEET)` — buttons of a follow-request row
- `IGSheet` `{t, at, exitAt, screens, taps = [], B = SHEET, overlay}` — taps: [{t, id}] — the row (on the screen showing at t) gets a press highlight.
- `PILL` — ---------- six-switch tracker ----------
- `slotPos` `(i)`
- `MiniToggle` `{p, s = 1, dark}`
- `HOOK_SW` — T: {pop, flip, fly} — pop/flip staggered per toggle; fly = take-off of the first.
- `swLand` `(T, i)`
- `HookSwitches` `{t, T}`
- `SwitchTracker` `{t, at, lands = [], outAt, active = [], done = [], dark}` — active: [[t, n]] (n = 1..6); done: [{t, from: [x, y]}] in order — a spark flies to the slot, then it flips on.

## cta-v3.jsx

CTA A: MorphCTA (caret → comment → sent → notification) + FollowOutro (follow card + cylinder handle)

- `withDividers` `(s)` — "A | B" bios: Manrope's "|" reads like a capital I, so draw it as a light, thin divider.
- `kf` `(t, keys, ease = EASE)` — keyframed value: keys = [[time, value], …], eased between neighbours
- `RingPulse` `{t, at, x, y, r0 = 40, r1 = 200, color = C.blue, dur = 0.55, width = 6}`
- `Sparkles` `{t, at, x, y, n = 5, spread = 140, color = C.blue, size = 26}`
- `MorphCTA` `{t, T, keyword = 'EDIT', cx = 540, cy = 1250, igLogo, sender = BRAND.handle.replace(/^@/, ''), guideY = 1640}` — T: {caret, expand, input, type, send, card, guide, exit}
- `CylinderText` `{t, at, text, x = 540, y, size = 96, color = C.ink, dur = 0.7}`
- `cylinderWidth` `(text, size = 96)`
- `FollowOutro` `{t, T, handle = BRAND.handle, name = BRAND.handle.replace(/^@/, ''), bio = BRAND.bio, followers = BRAND.followers, posts = BRAND.posts, following = BRAND.following, igLogo, cx = 540, cardY = 700, w = 800, h = 600}`

## cta-v4.jsx

CTA B: KeyCTA (keycaps → DM plane) + StoryFollow

- `SkyWash` `{t, at, dur = 0.6}` — Soft blue sky wash with twinkling 4-point stars (from "Building From Zero"), laid over the white grid.
- `spline` `(pts, u)` — Catmull-Rom spline through points, u in [0, 1].
- `PLANE_PTS`
- `planeAt` `(t, T)`
- `KeyCTA` `{t, T, keyword = 'EDIT', igLogo, cardLogo, sender = BRAND.handle.replace(/^@/, ''), cx = 540, keysY = 1370, bubbleY = 1180, size = 160, gap = 28, bubbleW = 620, message, thumb}` — bubbleW: comment bubble width (widen for longer keywords); message / thumb: DM card text and right-side thumbnail.
- `StoryFollow` `({t, T, handle = BRAND.handle, name = BRAND.bio, posts = BRAND.posts, followers = BRAND.followers, following = BRAND.following,`
