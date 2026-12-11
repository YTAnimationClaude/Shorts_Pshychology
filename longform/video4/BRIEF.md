# Video 4 brief: "You're Seeing the Past Right Now. I Can Prove It" (slug `see-the-past`)

For the people writing chapters. Read `longform/CLAUDE.md`, `longform/docs/AUTHORING.md`, the style reference `longform/video/chapters/c1_words.js`, and one chapter of video 3 (`longform/video3/chapters/c6_chase.js`, a stare chapter with a time-driven stimulus) first. All commands run from `longform/` with `LF_VIDEO=video4` in front (e.g. `LF_VIDEO=video4 node tools/render.cjs --sheet c1_lag --every 2 --cols 6 --out /tmp/c1.png`).

Narration: `video4/script.json` (built by `video4/mkscript.py`; never edit either). Timing: `video4/build/timing.json`. The timing is the free voice now; the final voice will be swapped in later and **every visual must be timed from cues** (`cue('beat:word')`, `cue('beat')`, `ctx.beat(id).e`), never from hard seconds, so it re-times itself. Hold beats (`lag1`, `lag2`, `phi1`, `phi2`, `clk1`) are silent beats of fixed length: cue them by id.

**Time is short (the video publishes tonight).** Aim to hand back clean chapters within about 60 minutes. Keep things simple and robust; do not over-build. Render only contact sheets and a few stills (the CPU is shared with other writers): `--every 2` or `--every 3` sheets, narrowed with `--from/--to` when iterating.

## The look for this video

- **Stage:** `background(ctx)` first in every chapter (the default slow hue drift is fine here). During every viewer test (stimulus on screen and the viewer told to keep their eyes still), cover the stage with an opaque still panel (as `video3/chapters/c1_paint.js` does with `still`) so no motes, grid or glows move; nothing moves except the stimulus itself. A small quiet progress bar far from the fixation point is fine.
- Brand colors keep their jobs: sun yellow `#FFD23F` = the thing to look at (the moving dot), coral = Lobe / "your brain", cyan `#3DDCFF` = labels. The narration calls the cyan flash dot **"blue"**: use cyan `#3DDCFF` for "the blue dot" (it reads as light blue). Mint only for "correct".
- The narrator is Lobe ("I", "me"). Lobe is the coral brain with eyes (`Lobe()` in the kit). Lobe looks toward what is discussed, blinks, reacts; Lobe is NOT on screen during the tests.
- Tag top-left for each experiment: `tag(ui, 'Past 1 / 4')` (c1), `'Past 2 / 4'` (c3), `'Past 3 / 4'` (c4), `'Past 4 / 4'` (c5). Hide the tag during the tests.
- Fixation cross (everywhere): paper `#F4F1EA`, two bars 44 × 8 px, centered.
- No text overlapping, essentials inside x 96–1824 and y 72–936, text ≥ 48 px, a visual change every 2–4 s outside the tests, nothing dead for more than 4 s outside the tests.
- **Flash safety (critical for this video):** at most 3 flashes in any one second for ANY element; no full-screen flashes; nothing large changing brightness suddenly. Every stimulus here is a small dot on the dark stage. Count your onsets per second.
- Every stimulus is a pure function of time (`ctx.onFrame((t)=>...)` drawing to a `canvas2d`), so any frame can be rendered in any order. Use `ctx.rng('seed')` for any pseudo-randomness, never `Math.random`.
- No numbers on screen that the narration does not say. No authors' names except "Benjamin Libet" (the narration says it). No years except those narrated ("2012" may appear as a label with l10; "1980s" with l5).

## Shared stimulus: the flash-lag ring (c1, c6, thumbnails)
Put it in `video4/chapters/lib/flashlag.js` so c1, c6 and the thumbnails share it.
- Center (960, 520). The yellow dot (sun `#FFD23F`, radius 34, with a small soft shadow is fine) circles on radius 290, clockwise, **one lap every 1.2 s** (constant speed, a pure function of the time since the stimulus started).
- A faint track ring (paper at ~10% alpha, 4 px) on radius 290 may be drawn; keep it very quiet.
- **The flash:** a cyan `#3DDCFF` dot, radius 34, on radius 380 (just outside the yellow dot, radially aligned). It is visible for exactly **2 frames at 60 fps (1/30 s)**. During those 2 frames it is drawn at **the yellow dot's angle in that same frame** (so in every frame where it exists it is perfectly radially aligned with the yellow dot: the reveal "lined up perfectly, in every frame" must be literally true). Implement as: flash windows [T_k, T_k + 1/30); inside a window, flash angle = yellow angle(t).
- Flash schedule: one flash every 1.2–1.6 s (deterministic pseudo-random gaps from `ctx.rng`), at different places around the ring; never two within 1.0 s. That is ≤ 1 flash per second. Safe.
- The fixation cross at the ring center.
- Make the 60 fps frame boundaries safe: compute the window in frame numbers (`Math.floor(t * 60 + 1e-6)`), so a flash covers whole frames.

## Chapter specs

### c1_lag (Past 1 / 4): hook + flash-lag. Frame 0 is the thumbnail moment.
- Frame 0: the ring with the yellow dot moving already, a big headline left or top: "You're seeing the *past*" (sun on PAST), Lobe small at the right looking at the dot. During h1–h3 the ring keeps running (no flashes yet) with key phrases ("A fraction of a second", "*4* experiments").
- Before k1: text and Lobe leave, the still panel fades in (≥ 0.6 s), the ring centered alone. From k1 the ring runs; **flashes start at `cue('k2:flash')`** and continue through lag1, k3, lag2, and stop at k4. Nothing else on screen during k1 → end of lag2 (a thin progress bar at the bottom far from the center is fine).
- k4: the motion keeps going for ~0.5 s then the stimulus freezes. k4 label: an illustration of what people see: on a small inset (or the frozen ring with an annotation) show a ghost cyan dot "behind" with the label "WHAT MOST PEOPLE SEE" — clearly a diagram.
- k5 "frozen": show the exact frozen frame of one flash: yellow and cyan dots, with a thin sun line from the center through both dots (radial) proving alignment; label "WHAT WAS ON SCREEN". Optional: step through 2–3 frames ("frame 1", "frame 2") showing both frames aligned.
- k6: key phrase "Your brain moved the *dot*" (coral on brain or sun on dot). k7: small eye icon following vs still. k8: Lobe back, curious; "Why?".

### c2_delay: why your brain runs late (diagrams)
- d1: an eye (flat vector, side view) with light rays entering; signals (sun pulses) leaving along the nerve.
- d2: the signal hopping through a chain of 4–5 stations (circles) toward Lobe; a timer counting up to "~0.1 s" ("a tenth of a second" key phrase: "*1/10* of a second").
- d3: a photo card (flat vector, e.g. a simple flat bird or deer silhouette on a card, NOT a real photo) that appears for an instant, "20 ms" label; then two signal traces that split apart at "150 ms" on a time axis (labels "ANIMAL" / "NO ANIMAL").
- d4: a tennis ball (flat) flying right; a ghost ball where it was when the light left it, and the real ball "about 15 feet" ahead; label "100 mph".
- d5: "PREDICT": the yellow dot with a forward arrow pushing it ahead; the flash has no arrow ("left behind").
- d6: "WAIT": the dot reversing direction at the flash; a time axis with an "80 ms" window after the flash highlighted. d7 key phrase "*Postdiction*". d8: the two ideas side by side, a "?" between, "maybe both".

### c3_phi (Past 2 / 4): color phi, the rabbit, sound + flashes
- p1: introduce the two dots (shown statically once, labeled "YELLOW" / "BLUE"), then the still panel.
- **Stimulus (from `cue('p2')` + 0.6 s through the end of phi2, a pure function of time):** fixation cross at (960, 520); a sun-yellow dot (radius 44) at (760, 520) for 150 ms, blank 50 ms, a cyan dot (radius 44) at (1160, 520) for 150 ms, then blank 1.0 s; the cycle repeats (1.35 s). Two onsets per 1.35 s: safe. Compute in whole 60 fps frames (9 frames yellow, 3 blank, 9 cyan, 60 blank). Nothing else moves.
- p3: the question as small text at the top (after the stimulus has been running), stimulus keeps going through phi2.
- p4: stimulus stops; an illustration "WHAT MANY PEOPLE SEE": a dot sliding from left to right, turning from yellow to cyan halfway (a drawn diagram with motion trail, clearly labeled).
- p5: "every frame": a film strip of 3 cells: yellow-left / blank / blue-right, labeled "150 ms", "50 ms", "150 ms". Mid area of each cell empty.
- p6–p7: a time arrow; the blue dot arrives at the end, an arrow curving BACK in time to the middle, "written afterwards". 
- p8: a forearm (flat vector, simple shapes), tap marks at the wrist and near the elbow (sun), then felt hops in between (coral ghosts), label "FELT".
- p9: one flash (cyan disc) with two beep icons (sound waves) → "2 flashes?" Keep any illustrative flash slow (no real flashing).
- p10: Lobe, bridge "several times a second".

### c4_jump (Past 3 / 4): eye jumps, the stopped clock, the selfie camera
- j1: a pair of flat eyes (Lobe-style white eyes) jumping between points on a page; "*3* jumps a second".
- j2: the "smear" diagram: an image strip smeared during a jump (pre-rendered motion streaks, no CSS blur).
- **j3 test:** still panel; two stars (sun, ~60 px) at (360, 520) and (1560, 520). As the narration says "left" / "right" (cue each word: `j3:left`, `j3:right`, `j3:Left`, `j3:Right`, `j3:Left#2`... check the exact words in timing.json), the named star grows slightly and brightens; the other dims (smooth 0.25 s changes, no blinking).
- j4–j5: "one clean view, then the next": two frames side by side with a black gap between them, "?" in the gap.
- **j6–j8 test (the stopped clock):** still panel; star at (300, 520); a big seconds counter on the right at (1560, 520) (digits Bricolage ~260 px, paper), counting 1, 2, 3, … one step per second from `cue('j6')`, wrapping 9 → 1. A digit change is a small region: fine. Keep counting through j7 "Now." and its pause, stop at j8.
- j9: "*30* people" with figures; a bar of the first digit "≈ 0.8–0.9 s" vs "1 s" — narration says "about eight or nine tenths of a second": label exactly "0.8–0.9 s" and "1 s".
- j10: a timeline showing the jump gap filled backward by the landing view (an arrow back in time).
- j11: a mirror (flat rounded rect, cyan sheen) with a pawn-like face-less head silhouette; "you never see your eyes move". j12: a phone with a selfie view and a "delay" clock icon; eyes shown moving late. Never a real face: Lobe's eyes or a face-less head only.
- j13 bridge: "predicts · waits · edits" (three words lighting up), then "what you decide?".

### c5_clock (Past 4 / 4): the Libet clock, myth-check
- **The clock:** a dial (radius 300, center (960, 520)), 60 small ticks with every 5th longer and numbered 0, 5, 10 … 55 (Inter 40–48 px is fine for the numerals around the dial... use ≥ 44 px), one sun dot circling near the rim **one lap every 2.56 s**, clockwise, starting at 0. Runs from `cue('l1')` through the end of l3 (and may run behind later beats, dimmed, without being the focus).
- l2–clk1–l3: still panel; nothing else moves. A small "tap when you feel the urge" label near the top during l2 only is fine.
- l4: Lobe back; "Surprisingly *hard*".
- l5: a flat scene: a pawn figure at a table watching a dial, a hand icon, an EEG cap suggested by a few electrode dots on the head (face-less pawn), a scrolling trace. Label "BENJAMIN LIBET" may appear (narrated); "1980s" ok.
- l6: a time axis ending at "MOVE" (0): the urge marker at "−0.2 s" (narration: "about a fifth of a second") and the build-up starting at "−0.5 s" ("about half a second"); a ramp trace rising from −0.5 s. Labels only "about 1/5 s" and "about 1/2 s" or "−0.2 s" / "−0.5 s".
- l7: "Your brain decides before you do?" as a quote in coral with a big "?"; a brain-scan-ish grid (flat) with "LEFT / RIGHT" buttons.
- l8: a stamp-ish "MYTH OR REAL?" then a split: "TIMING: real" (mint) / "MEANING: ?" (coral).
- l9: 10 tiles, 6 lit ("6 / 10") vs a coin "5 / 10".
- l10: noisy random traces (pre-computed with rng) wandering, crossing a threshold line → "move"; then many traces aligned at the crossing and averaged into a smooth ramp. Label "2012".
- l11: "$1,000" donation: two charity boxes (generic, no logos), the trace flat ("strikingly absent").
- l12: back to the clock, with a "?" where the dot was. l13: "*Now* is assembled" key phrase.

### c6_now: ending
- n1: four tiles recapping (the ring with a flash, the two dots, the clock-counter, the Libet dial), lighting up as named.
- n2: signals arriving at different times (three streams of pulses with different delays) into Lobe. n3: "predicts · waits · edits" lighting in turn. n4: key phrase "Now = a *best guess*". n5: seams being hidden (a stitched strip whose seams close).
- n6: end on the flash-lag ring (yellow dot circling, NO flashes needed, or one flash), the cross, Lobe's eyes small at the side looking at the dot; text "It's already moved on." may appear briefly; last 0.3 s fade. The ending should echo frame 0 of c1.

## Thumbnails (c1/c6 author)
`video4/chapters/thumb1.js`, `thumb2.js`, `thumb3.js` (see `longform/video3/chapters/thumb3.js` and `longform/video2/chapters/thumb1.js`, rendered with `--still thumbN:0 --free` or the way video 3 did it). 1280×720 readability: 2–4 huge words, one strong image.
1. The ring with the yellow dot and a cyan flash drawn clearly BEHIND it (thumbnail only), text "YOU'RE SEEING THE *PAST*".
2. Lobe with wide eyes next to a clock dial, text "THIS ALREADY *HAPPENED*".
3. The ring with yellow + cyan dots and a dashed alignment line, text "THEY'RE *LINED UP*".
