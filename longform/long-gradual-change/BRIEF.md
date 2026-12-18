# Brief: "Attention Test: This Video Changes While You Watch" (slug `long-gradual-change`)

For the people writing chapters. Read first: `longform/CLAUDE.md`, `longform/docs/AUTHORING.md`, the style reference `longform/video/chapters/c1_words.js`, one chapter of video 4 (`longform/video4/chapters/c3_phi.js`: a test on a still panel with a time-driven canvas stimulus) and **`long-gradual-change/chapters/lib/shelf.js`** (the shared shelf; do not edit it). All commands run from `longform/` with `LF_VIDEO=long-gradual-change` in front, e.g. `LF_VIDEO=long-gradual-change node tools/render.cjs --sheet c2_flicker --every 2 --cols 6 --out /tmp/c2.png`.

Narration: `long-gradual-change/script.json` (built by `mkscript.py`; never edit either). Timing: `long-gradual-change/build/timing.json` (free voice now; the final voice replaces it later, so **time every visual from cues** (`cue('beat:word')`, `cue('beat')`, `ctx.beat(id).e`), never hard seconds). Hold beats (`gh`, `fh1`, `fh2`, `fh3`, `fh4`, `mh`, `kh`, `rh`) are silent beats of fixed length: cue them by id. Print a chapter's beats and words with the command in AUTHORING.md (replace `video` by `long-gradual-change`).

Keep it simple and robust; aim to hand back clean chapters within about 60–75 minutes. Render only contact sheets (`--every 2`, narrowed with `--from/--to` when iterating) and a few full-size stills; the CPU is shared with other writers. Do not run git. Do not edit `engine/`, `tools/`, `script.json`, `mkscript.py`, `lib/shelf.js` or other writers' chapters.

## The look for this video

- **Stage:** `background(ctx, { fixed: 0 })` first in every chapter (no hue drift: this video is about change, so nothing may drift except what the script says). During every viewer test (a picture or stimulus on screen while the viewer searches or counts), cover the stage with an opaque still panel (as `video4/chapters/c3_phi.js` does with `still`) so no motes, grid or glows move: nothing moves except the stimulus itself. No tag or Lobe on screen during a test.
- Brand colors keep their jobs: sun yellow `#FFD23F` = the thing to look at (the mug, the counted shapes, highlight rings at reveals), coral `#FF5A4E` = Lobe / "your brain" / the false thing, cyan `#3DDCFF` = labels. **The narration calls cyan "blue"** (the "blue" shapes and the "blue cross" in test 5 are cyan `#3DDCFF`). Mint only for "correct". Inside test pictures (landscape, street, harbor, house, café), natural flat colors are fine (muted greens, teal, navy, warm browns) as long as they are flat vector, no outlines, no gradients beyond a simple sky.
- The narrator is Lobe ("I", "me", "my shelf"). Lobe = `Lobe()` from the kit. Lobe looks toward what is discussed, blinks every few seconds, reacts with its eyes.
- Tag top-left for each test: `tag(ui, 'Test 1 / 5')` (c1, gradual change), `'Test 2 / 5'` (c2 flicker), `'Test 3 / 5'` (c2 splashes), `'Test 4 / 5'` (c3 the café swap), `'Test 5 / 5'` (c4 counting). Hide the tag during the test windows.
- Essentials inside x 96–1824, y 72–936; text ≥ 48 px; no overlapping text; a visual change every 2–4 s outside tests; nothing dead for more than 4 s outside the tests. Key phrases 1–4 words; at most one key phrase plus three labels on screen. Never transcribe the narration.
- **Flash safety:** at most 3 flashes per second for ANY element; no full-screen flashes; no red flashes. Stimulus timings below are already safe; keep them exactly.
- Every stimulus is a pure function of time (`ctx.onFrame((t)=>...)` on a `canvas2d`), computed from cues; whole 60 fps frames for anything time-critical (`Math.floor((t + ctx.T0) * 60 + 1e-4)`). Use `ctx.rng('seed')` for pseudo-randomness, never `Math.random`.
- No numbers on screen the narration does not say; no authors' names (none are narrated); no years; no citations.
- **The pictures are drawn, flat vector.** Build each test picture once in a function `(g, variant)` drawing into a canvas (or pre-rendered offscreen canvases A and B, then `drawImage` per frame: much faster). Picture card for tests: 1280 × 720, centered at (960, 500) (so x 320–1600, y 140–860), corner radius 24, soft shadow. The picture must be readable and busy enough to search (6–12 objects), and the changed thing must be **big** (about 4–8 % of the picture area) but not the obvious center of interest.

## The shelf (the spine): `lib/shelf.js`

`drawShelf(g, shelfP(ctx, t), { x, y, s, alpha })` draws Lobe's shelf: a wall picture (mountains under a sky), a plant in a pot, three books, **the yellow mug** and a small clock. Its state follows GLOBAL video time: three things change slowly all video long (the plant grows, the picture's sky turns to sunset, the clock fades out); the mug never changes. **Always pass `shelfP(ctx, t)`** (never a constant) whenever the shelf is shown before c6's reveal, at the **default placement** `SHELF` (x 1290, y 700, s 1) unless this brief says otherwise, so every appearance looks like the same shelf. **Never** highlight, ring, label, zoom on or mention the plant, the picture or the clock before c6. Rings, arrows, Lobe's gaze go to **the mug** only (`mugAt()` gives its screen centre). When the shelf is on screen, Lobe stands to its left (about x 520, y 600, size ~300) looking at the mug. Fade the shelf in and out with `alpha` (0.4–0.6 s), never a cut.

Shelf appearances: c1 frame 0 → end of h4 (then out before g1); c2 beat m4; c4 beat k0; c5 beats w1–w3 and w7 (fade out by the start of w2b); c6 everything (see c6).

## Chapter specs

### c1_slow (Test 1 / 5): hook, the shelf, a gradual change. Frame 0 is the hook.
- **Frame 0:** the shelf at default placement (state from `shelfP`), Lobe at left looking at it, a headline top-left area "SOMETHING HERE IS *CHANGING*" (sun on CHANGING), ≈110–130 px, inside x 96–860 so it does not cover the shelf (two or three lines are fine). Everything already on screen at t = 0 (no pop-in at frame 0).
- h1–h2: headline holds then gives way to key phrases ("In plain sight", "Proof at the end"). Keep the shelf on screen and calm (no extra motion near it).
- h3: on "mug", a sun ring (`ring()`) draws around the mug; Lobe looks at the mug; key phrase "*Watch* the mug" (sun on Watch). On "end", a small cyan label "I'll ask at the end".
- h4: shelf + Lobe fade out; a row of five small numbered tiles "1 2 3 4 5" lights up as "five tests" is said (no other numbers).
- **g1–gh (the test):** still panel in before g1 ends; tag hidden. Landscape picture card at (960, 500): sky, a sun, a big far hill (the changing region, about 20–25 % of the picture, spanning most of the width behind the middle ground), a lake, a small house with a roof, two or three trees, a path, a fence. **The far hill changes color continuously from green `#4E9A5E` to purple `#8A5BB0`** (interpolate in linear RGB or OKLab; smoothstep ease), starting 0.3 s after `cue('g1')` and finishing at the end of `gh` (≈15 s). Nothing else changes or moves. A thin quiet progress bar under the picture is fine.
- g2: picture holds (final state).
- g3: picture shrinks to two cards side by side: left = the start state, right = the end state, labels "START" / "NOW" (cyan) above; on "hill" a sun ring around the hill in both; "green" / "purple" small labels may appear under on the words.
- g4: key phrase "Searching isn't enough".
- g5: one-study illustration: a photo-frame with a slow color sweep and a "12 s" timer (narration: twelve seconds), a magnifier (searching); then three slow-change frames with two coral "missed" crosses and one sun check ("about 2 out of 3 missed"), then an instant-change row with sun checks ("more than 9 in 10 caught"). Labels exactly "slow: 2 of 3 missed" and "instant: 9 in 10 caught" or similar wording of the narration's numbers. Keep it diagrammatic.
- g5b: a video frame with a fixation dot in the center and a big central patch slowly changing color; then a grid of 100 small figures with 3 lit (sun): label "about 3 in 100 noticed" ("400+ people" may appear on "four hundred").
- g6: "jolt": a small object changing abruptly with motion lines and an eye snapping to it (sun arrow); vs a slow change with no lines and the eye wandering. Key phrase "No *jolt*" on the second half.
- g7: Lobe curious, "?"; last 0.3 s fade.

### c2_flicker (Test 2 / 5 and Test 3 / 5) + a shelf check
- **f1–fh2 (flicker test):** still panel in by `cue('fh1')`. Picture B: a street with three houses, windows, a car, a lamp post, bushes, clouds; the change: **a big tree standing behind the houses on the right** (present in version A, absent in A′; big: about 5–6 % of the picture area). Start the cycle at `cue('fh1')` and run through the end of `fh2` (and through f2's words): **A for 0.56 s (34 frames), mid-gray blank for 0.24 s (14 frames), A′ for 0.56 s, blank 0.24 s, repeat** (1.6 s per full cycle; 1.25 blanks per second). The blank covers **only the picture card** (not the whole screen) and its color is the picture's average color (about `#3E4A66`; check it on a still so the luminance step is small). Count in whole frames.
- f3: the flicker stops on A; a sun ring around the tree; then A′ next to A (two smaller cards, "WITH" / "WITHOUT"? use "A" / "B" in cyan) so the difference is plain.
- f4–fh3: the same two pictures alternate **without** the blank (A 0.8 s, A′ 0.8 s; 0.625 changes per second) from `cue('fh3')` through the end of `fh3`; the tree visibly pops.
- f5: key phrase "The blink hides the *jolt*" next to a small diagram: frame | gray | frame.
- **f5b–fh4 (the hint test):** a harbor picture: water, a pier, two boats, gulls (static), a lighthouse; the change: **the big sail of the boat on the left switches color, paper `#F4F1EA` ↔ sun `#FFD23F`**. On "Watch the boat" a sun arrow points at the boat for ~1 s, then the still panel holds and the same flicker cycle runs (A 34 frames, blank 14, A′ 34, blank 14) from `cue('fh4')` through the end of `fh4`.
- f5c: stop on A′; sun ring on the sail; key phrase "Attention *compares*".
- f6: a strip of many small flicker cycles (a row of 10–14 alternating thumbnail frames, gray gaps between) with a stopwatch: "≈ 11 s" on "eleven seconds" (label "things nobody cared about"), "up to ~1 min" on "close to a minute", then a one-frame strip "< 1 s" ("without the blink").
- **f7–mh–m1 (mudsplash test):** Tag 'Test 3 / 5'. Picture C: a house front with a door, steps, a balcony, flowers, **a big window on the left** (present in A, absent in A′; the wall is plain where it was). From `cue('mh')` through the end of `m1`: A and A′ alternate every 1.0 s with **no blank**; at each switch, 6 small "splashes" (irregular flat blobs, radius 18–34 px, ink `#141A38` or paper `#E4DED2` at 85 % alpha) appear at once at rng positions **away from the window** (never overlapping it, ≥ 60 px from it), stay 0.35 s, vanish. One event per second: safe.
- m2: stop; sun ring on the window, A / A′ side by side.
- m3: diagram: splashes with sun arrows showing the eye pulled to them; label "never touched the window"; then a stopwatch "40 s" on "forty seconds" with a coral "still unseen".
- **m4 (shelf check):** shelf at default placement fades in with Lobe; sun ring around the mug; Lobe looks at it; key phrase "Mug: same". Shelf state from `shelfP`. Fade out at the end of the chapter.

### c3_swap (Test 4 / 5) + the films
- s1: a little film strip / screen frame with a pawn `figure` in shot 1, a cut marker, a "?" pawn in shot 2; key phrase "Would you notice?".
- s2: a big tick vs cross poll: most people "YES" (sun) bar rising; no numbers.
- **s3 (the café scene, narrated, no hold):** still panel; tag 'Test 4 / 5' hidden during the scene. Three shots with **hard cuts** timed to the words: shot 1 (from `cue('s3')`) wide: a café table, Lobe on the left, a pawn person on the right with **short dark hair, a blue shirt `#2F7FC0`**, coffee cups, a window behind; small speech bubbles with icons (a wave, a coffee cup) on "hello". Shot 2 (from `cue('s3:menu') - 0.1`): close-up of a menu card filling the frame (flat lines, a coffee icon, prices as dots: no text needed). Shot 3 (from `cue('s3:And')`): the same wide shot, but the person is **a different person: a bun of hair on top, a slightly taller and rounder head, a dark-teal shirt `#1F6E6A`**, same pose and place; speech bubbles keep going. Hold shot 3 through the pause after s3 and s4.
- s5: shot 1 and shot 3 side by side, labels "BEFORE THE CUT" / "AFTER THE CUT"; sun rings on the shirt and the hair on the words "shirt" and "hair".
- s5b: the same diagram as f5 (frame | cut | frame) with "no jolt".
- s6: Lobe, small nod; key phrase "Now imagine you didn't".
- s7 (the film study as it happened, drawn with pawns, no faces): wide shot of an empty classroom (rows of desks); a pawn walks in and starts to sit down at a desk; a cut marker; a closer view, and a **different** pawn (different color, different hair shape) finishes sitting down. Then "40" with a grid of 40 small figures, and "a third" with 13 of them lit (label "1 in 3 noticed").
- s8: two pawns at a lunch table, a cut marker between two shots: a plate changes color (on "Plates"), a scarf on one pawn disappears (on "scarf"); then 10 small figures, none lit, "0 of 10" (sun) on "not one".
- s9: a lecture hall of small figures with raised hands; two bars for the scarf: "said they'd notice: ~9 in 10" tall (sun) vs "noticed: 0 of 10" (coral, empty); key phrase "Change blindness *blindness*".
- s10: Lobe, a raised eyebrow-squint; fade.

### c4_count (Test 5 / 5)
- **k0 (shelf check):** shelf at default placement with Lobe, sun ring on the mug, key phrase "Mug: same as ever". Fade out by the end of k0 + its pause.
- k1: instructions as a small diagram: one sun square with a "touch!" spark at the box edge (+1), one cyan circle with "ignore" (cyan label). Then the still panel and the box.
- **kh (the counting test):** a box (rounded rect, thin paper line 4 px at 40 % alpha) 1200 × 660 centred at (960, 500). **4 sun-yellow squares (side 64, rounded 10) and 4 cyan circles (diameter 64)** move in straight lines at constant speeds (about 240–380 px/s), bouncing off the box's inner edges (perfect reflection, computed analytically from time, e.g. triangle-wave position), and may pass over each other. **The number of times a yellow square touches an edge during `kh` (from `cue('kh')` to `ctx.beat('kh').e`) must be exactly 12** (a corner hit counts as one; choose speeds/starting phases so there are no corner hits and no hits within 0.15 s of the window edges; write a small checker in the file that counts them and `console.warn`s if it is not 12). The shapes appear (still, in their start positions) on `cue('k1:Ready')` - 0.3, move only from `cue('kh')` to `ctx.beat('kh').e`, and stop there.
- **The unexpected object:** a cyan cross (plus sign, arms 120 × 34 px, cyan `#3DDCFF`, the same color as the ignored circles) enters from the right edge of the box at `cue('kh') + 5.0`, moves left in a straight horizontal line through the middle (y 500) at constant speed, and leaves at the left edge at `cue('kh') + 10.0`. It moves behind/among the shapes (draw it under the squares).
- k2: shapes frozen; "12" (sun, bigNumber) on "twelve".
- k3: on "blue cross", the cross reappears at its mid-path position with a sun ring.
- k4: replay at half speed of `kh` + 4.0 → `kh` + 11.0 (the same pure function at half speed) with the cross ringed (sun) and the counted squares dimmed; label "slowed down".
- k5: two bars: "cross = color counted" → "94%" saw it (sun, tall, on "ninety-four percent"), "cross = color ignored" → "almost nobody" (coral, a sliver, no number).
- k6: diagram: a spotlight cone on a place vs a filter (sieve) letting only yellow through; key phrase "A *filter*, not just a spotlight" (≤ 4 words: "Attention filters").
- k7: a ball game with pawns passing a ball and a dark round gorilla-suit figure walking through (flat, simple; no real footage); a group of figures, a bit under half dimmed (label "close to half missed it").

### c5_keep: the mechanism
- w1: five mini tiles recapping the tests (hill, tree, window, café, cross) lighting up.
- w2–w3: **the shelf** at default placement (state from `shelfP`!) with Lobe; on "full, sharp picture" a camera-frame bracket around the whole scene; on "keeps much less" the scene dims to a sketchy "gist" overlay (simple boxes over each object: you may draw translucent rectangles OVER the shelf, all objects equally, none singled out) while the mug stays bright (attention = mug); labels "gist", "layout", "what you attend". On "the world is right there" the dim lifts. Shelf fades out by the end of w3.
- w2b: a magic-trick hand with a coin, an eye gaze dot ON the coin the whole time, the coin swapped (different size/color) after a hand pass; "26" figures, 23 dimmed: label "23 of 26 missed it".
- w4: compare diagram: snapshot "before" → attention ring → snapshot "after" → "=?" ; a missing ring on one side → the change slips through (coral arrow passing).
- w4b: many arrows flooding into Lobe from the eye, a small gate that lets only one through; key phrase "Check what matters".
- w5: four tiles lighting as named: "blink", "splash", "cut", "slow" (the narration says blink, splash, cut, slow enough); motion lines as the default case first.
- w5b: a magician's table (flat): a hand holds a small white stick (cigarette), drops it (it falls in plain view); then 20 small figures, 2 lit (sun): "2 of 20 saw it"; an eye-gaze dot that wanders, with label "not about where the eyes pointed" (≤ 5 words ok here).
- w6: an eye moving over a blurred-then-sharp scene: wherever the gaze dot lands, a sharp patch appears ("detail on demand"). Pre-render blur on a canvas (no CSS filter).
- w7: the shelf fades back in at default placement, Lobe looking at the mug; it stays to the end of the chapter (fade only in the last 0.3 s).

### c6_shelf: the reveal (pays off the open loop) and the ending
- r1: the shelf at default placement (state from `shelfP`, which is ~0.99 here), Lobe looking at the mug, sun ring on the mug; "?" near Lobe.
- r2: "It didn't" → small key phrase "Mug: never changed" (mint check allowed: it is the correct answer). On "first second" the scene slides left and shrinks (s ≈ 0.86, x ≈ 520, y ≈ 650) and **shows p = 0** (the very first frame's state) with a cyan label "SECOND 1"; on "now" a second copy at p = 1 appears on the right (x ≈ 1400, y ≈ 650, s ≈ 0.86) with label "NOW". (From the moment the two copies are side by side, draw the left one with p = 0 and the right one with p = 1 exactly.)
- r3: sun rings on both copies in turn: the plant ("plant grew"), the picture's sky ("sunset"), the clock spot ("clock is gone": a dashed sun outline where the clock was on the right copy).
- r4 → rh: the side-by-side merges back into one shelf at default placement; during `rh` (5 s) the shelf plays its whole change sped up: p goes 0 → 1 smoothly across the hold (power1.inOut), with a small cyan "×100" or "sped up" label at the top-right (no other numbers).
- r5–r6: Lobe looks at the mug, then at the viewer; key phrases "You watched the mug", "Seeing is *checking*".
- r7: the shelf at p = 1, Lobe looking at the mug, sun ring around the mug again; this should echo frame 0 of c1 (same placement, headline not needed). Last 0.3 s fade (the chapter `tail` gives 1.3 s).

## Thumbnail (`chapters/thumb1.js`, the c1/c6 writer)
1280×720 readable: the shelf (p ≈ 0.4) large on the right, a big sun ring on the mug, Lobe peeking from the left with wide eyes, text "SOMETHING HERE IS *CHANGING*" (2–3 lines, huge, left). Render with `--still thumb1:0 --free`. Spoiler-free: no side-by-side, no sunset sky (p ≤ 0.4).
