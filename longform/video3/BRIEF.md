# Video 3 brief: "This Video Will Make You See Colors That Aren't There" (slug `see-colors`)

For the people writing chapters. Read `longform/CLAUDE.md`, `longform/docs/AUTHORING.md`, the style reference `longform/video/chapters/c1_words.js`, and one chapter of video 2 (`longform/video2/chapters/c8_vanish.js`) first. All commands run from `longform/` with `LF_VIDEO=video3` in front (e.g. `LF_VIDEO=video3 node tools/render.cjs --sheet c1_paint --every 2 --cols 6 --out /tmp/c1.png`).

Narration: `video3/script.json` (built by `video3/mkscript.py`; never edit either). Timing: `video3/build/timing.json`. The timing is the free voice now; the final voice will be swapped in later and **every visual must be timed from cues** (`cue('beat:word')`, `cue('beat')`, `ctx.beat(id).e`), never from hard seconds, so it re-times itself. Hold beats (`stare1`, `chase1`, `adapt1`, ...) are silent beats of fixed length: cue them by id.

## The look for this video

- **Stage:** call `background(ctx, { fixed: 0 })` first in every chapter. Colors are the subject of this video, so the stage stays plain ink navy all video (no slow hue drift).
- Brand colors keep their jobs (sun = look here, coral = Lobe, cyan = labels, mint = correct). **Stimulus colors are exempt**: inside a stimulus use whatever the science needs.
- **During every stare / test (stimulus on screen and the viewer told to hold their eyes still):** nothing moves on screen except the stimulus itself. No Lobe idle, no key phrases popping, no camera drift, no motes or grid (cover the stage with an opaque stimulus panel, or build that part on a layer above an opaque full-frame panel). A small, quiet progress bar *far* from the fixation point is fine.
- The narrator is Lobe ("I", "me"). Lobe is the coral brain with eyes (`Lobe()` in the kit).
- Tag top-left for each experiment: `tag(ui, 'Color 1 / 6')` ... `'Color 6 / 6'` (c1 = 1, c3 = 2, c4 = 3, c5 = 4, c6 = 5, c8 = 6). Hide the tag during stares.
- Fixation dot (everywhere it's used): white `#FFFFFF` disc 22 px diameter with a 5 px ink `#0A0F24` ring, exactly the same position in the adapting image and the test image.
- **Instant cuts** where the script says "Now." (k5, x4): the adapting image is replaced by the test image on one frame (`tl.set`), no dissolve, no movement, nothing else changes on that frame.
- Pixel-exact claims must be true in the rendered frame: "every pixel is gray" (c1 test image, c3 picture between the lines), "not a single red pixel" (c4), "no green" (c6), "same pixels" (c8). Sample your own rendered still to check (e.g. a small node/Python script reading the PNG). Remember the final file is H.264 4:2:0: keep colored lines at least 8 px wide and avoid 1-px detail in color.
- No text overlapping, essentials inside x 96–1824 and y 72–936, text ≥ 48 px, nothing dead for more than 4 s outside the stares.
- Flash safety: at most 3 flashes per second, no large sudden bright/dark changes except the deliberate instant cuts (which are same-luminance gray-for-color swaps), no full-screen white. When a light-gray full-frame panel comes in (c6), fade it in over ≥ 0.5 s.

## Chapter specs

### c1_paint (Color 1 / 6): the gray picture. Frame 0 is the thumbnail moment.
- A flat vector landscape picture (no thin lines, large flat regions): sky, a sun, three overlapping hills, maybe a small path or lake. Picture card about 1500 × 840 centered (y ≈ 520), rounded corners, on the ink stage.
- **True colors** (shown only at the reveal, k8): sky blue (≈ `#4E9BE8`), sun yellow (`#FFD23F`), hills three greens (≈ `#3DAA5C`, `#2E8F4E`, `#5CC46F`), lake a lighter blue. Keep it to blue / yellow / green (works for most color-blind viewers too).
- **Adapting image** (shown from frame 0 through the stare): the same picture with every region in a saturated complementary color: sky orange `#FF9A1F`, sun blue `#2E5BFF`, hills magentas (≈ `#E03CC8`, `#C2309F`, `#F05FD8`). Fixation dot at the picture's center.
- **Test image** (instant cut at `cue('k5')`): the same picture, each region a neutral gray equal to the Rec.709 luma of its TRUE color (R = G = B exactly), same edges, same dot. Hold it through k6 untouched.
- Hook beats h1–h3 play over the adapting picture with a big headline ("Colors that *aren't* on your screen"), Lobe looking at it; clear the text before k1 so the picture alone is on screen for the stare. Stare beats k1–k5: nothing moves except a thin progress bar under the picture. k7 "look anywhere": quiet. k8: the gray picture shrinks left, the true-color picture appears right, labels "WHAT WAS ON SCREEN" / "WHAT YOU SAW" (mute/cyan), plus a picker swatch showing that a sky pixel is gray (e.g. `R 148 G 148 B 148` in mono). k9–k10: Lobe back, key phrases ("*Stay* on the dot", "*5* more"), a 6-slot tally (one lit).

### c2_tired: where the colors came from (diagrams)
- Three cone shapes (reddish, greenish, bluish fills) with a key phrase "*3* kinds of cones"; "comparing three signals" as three bars feeding a little brain/Lobe.
- Adaptation: orange light hitting the reddish cones repeatedly; their glow turns down (a dimmer); "gray minus orange = blue" as color chips with − and = (paper text).
- t6–t8: the faint, blurry afterimage blob vs the sharp sky; a tint spreading until it hits an outline (animate a fill flooding inside a drawn shape). The "one study" (t7): one colored pattern, then two different outlines on gray giving two different colors (schematic, labeled "SAME STARE" / "DIFFERENT LINES").
- t9 bridges: "just give your brain a little color, and the edges".

### c3_lines (Color 2 / 6): color lines on a gray picture
- A flat still life: a bowl with red apples, an orange, a mug, a small potted plant, on a table. Build the TRUE color version on a canvas, then make the **gray version** (each pixel R = G = B = its Rec.709 luma).
- **The lines:** a grid of thin lines (8–10 px wide, every ~44 px, horizontal plus vertical, or diagonal) drawn on top of the gray version, where each line pixel takes the TRUE color of the picture under it, saturated a bit more (boost chroma ~1.3×). Everything between the lines stays exactly gray. Lines appear at g2 (draw on over ~1.2 s).
- g4: camera zooms into one apple so the gray gaps between the lines are obvious; a picker swatch proves a gap is gray. g5: lines fade away → gray again.
- g6–g7: brightness in fine detail vs color in broad strokes (e.g. split a small image into a sharp gray layer plus a blurry color layer that combine into a normal-looking picture); "1 color sample for every 4 pixels" as a 2 × 2 pixel block diagram.
- g8 bridge.

### c4_light (Color 3 / 6): no red pixels, then the dress
- A small scene: Lobe sitting on a table with a few objects (a white mug, a yellow lemon or banana, a green plant, a blue book), drawn on a canvas in TRUE colors, then filtered into a **blue-green cast** so that **no pixel is red-dominant** (for every pixel, R ≤ max(G, B); aim for R noticeably below G). One working recipe: out.R = 0.35·R, out.G = 0.72·G + 55, out.B = 0.72·B + 60 (Lobe's coral becomes a gray-teal that still reads as red in context). Check it on the rendered still.
- l1 the filtered scene appears (big, centered); Lobe here is part of the picture (no separate live Lobe). l3: a picker on Lobe's body shows its swatch alone on the stage (gray-teal), with its RGB in mono; maybe a few more samples. l4: "Your brain put it there".
- l5–l6: light × surface diagram (a lamp color times an object color = light at the eye; the brain divides the lamp back out); a white shirt under a yellow lamp and in blue shade.
- l7–l9: **the dress**: never show the real photo. Draw a simple plain striped dress silhouette of our own; two groups of pawn figures (`figure()`); "*Most*: blue & black" and "*3 in 10*: white & gold"; then the two assumptions: a bluish-shade version and a warm-light version. Numbers on screen only "3 in 10" (the narration's words).
- l10 bridges to the blind spot ("covers a gap. Literally.").

### c5_hole (Color 4 / 6): the blind spot
- Pictogram first: a face-less head icon with the LEFT eye closed (paper shapes), key phrase "Close your *left* eye".
- Test layout (from b3): a black-on-paper or paper-on-ink **cross** at x = 288, y = 540 (size ~70 px, thick), Lobe (size ~150) at x = 1632, y = 540. Nothing else on screen except a quiet label at the top; no motion at all in the test (no Lobe idle, no motes: put the test on an opaque flat panel). b5: no animation (Lobe really stays; the viewer makes it vanish).
- b7: a horizontal cyan bar (height ~26 px) across the right part of the screen through Lobe's center, with Lobe drawn on top so no bar pixels exist under Lobe. b8 key phrase "*Unbroken*".
- b9: an eye cross-section with the nerve leaving (flat vector), the spot with no sensors marked, label "1660s" / "MARIOTTE" (the narration says the name).
- b10: two eyes' fields overlapping (the other eye covers the gap) and "best guess" filling (background color sliding into the hole).

### c6_chase (Color 5 / 6): the green dot (lilac chaser)
- A light-gray stimulus panel `#B4B4B4` covering the full frame, faded in over ≥ 0.6 s at p1 (no sudden full-screen change).
- 12 lilac discs `#D88FD8`, soft Gaussian edges (pre-render ONE blurred disc to a canvas: diameter ~100 px core, σ ≈ 20 px; no CSS blur), evenly spaced on a ring of radius 400 px around the center (960, 540). Small black cross (~22 px, 5 px thick) at the center.
- From p1 on: one disc is missing at a time, the gap stepping clockwise every 0.125 s (one full lap = 1.5 s). Purely a function of time (`ctx.onFrame`). Every individual disc blinks off once per 1.5 s (well under 3 per second) and the discs are close to the gray's luminance: flash-safe.
- p2 through p5: nothing else on screen moves; text only before p2 (top, small) and quietly after p5.
- p6 "no green": freeze the ring (stop the gap), a picker on the gap's place shows gray, on a disc shows lilac. Then fade the panel back out to the ink stage (≥ 0.6 s).
- p7: one gap leaving a green ghost (draw a faint green disc only as a labeled diagram, clearly marked "WHAT YOUR EYE ADDS"); ghosts stitching into one dot. p8: "responds to change". p9: "1804" / "TROXLER", an eye with a tiny jittering trace ("tiny jumps"). p10 bridge "only five people".

### c7_olo: a color no one had seen (study as it happened)
- o1: two heavily overlapping sensitivity curves (reddish, greenish) and a separate bluish one over a wavelength axis (no numbers needed); a light beam that always lights both reddish and greenish.
- o2: "greenish cones, firing alone" as a lone lit greenish cone.
- o3–o5: Berkeley (label "2025", "UC BERKELEY"), a cone mosaic (hex grid of small discs in three tints) being mapped one by one; the mosaic jitters (the eye moves) and a tracking crosshair follows; a thin laser beam hitting only greenish cones.
- o6: 5 pawn figures; "OLO" as a label. Never show a swatch claiming to be olo; show an empty frame with "?" or a swatch clearly marked "NOT OLO". o8: adding white to match (a swatch + white = washed-out swatch). o9: an RGB pixel (three subpixels) with "ordinary light".
- o10 bridge to the last experiment.

### c8_beyond (Color 6 / 6): the color brighter than itself, then the ending
- x1: a full-frame mid-gray panel `#808080` (fade in ≥ 0.5 s) with a saturated red disc (`#E8202A`, diameter 560 px) centered, fixation dot at the center. Stare x1 → x4 (~20 s): nothing moves except a thin progress bar near the bottom.
- x4 "Now.": instant cut: the WHOLE frame (disc and surround) becomes one uniform blue-green `#00C8B4` (same value everywhere), fixation dot stays. Hold untouched through x5's pause.
- x5–x6: after the pause a picker shows the circle and the background give the same RGB (`0 200 180`); a faint dashed outline where the circle was may appear only AFTER x6 starts.
- x7: three cone bars, the reddish one turned down; "Change the balance → change the color".
- e1: six little tiles recapping the six colors (gray landscape, lined fruit, teal Lobe, Lobe with a line, the chaser ring, the blue-green circle), lighting up as named.
- e2–e3: "Light has *wavelengths*" / "Color is *made*"; three signals → adjust for light → fill in.
- e4–e5: end on the gray picture from c1 with its dot (echo of the opening), Lobe's eyes, then the last 0.3 s fade.

## Thumbnails (c8's author also writes these)
`video3/chapters/thumb1.js`, `thumb2.js`, `thumb3.js`, rendered with `--free` stills (see `longform/video2/chapters/thumb1.js` and how it was rendered). 1280×720 readability: 2–4 huge words, one strong image.
1. Lobe in gray-teal (the c4 filtered look) glowing, text "THIS IS *GRAY*".
2. The c1 adapting landscape with its dot, text "STARE AT THE *DOT*".
3. The c6 ring on gray with ONE green dot drawn in (thumbnail only), text "THERE'S NO *GREEN*".
