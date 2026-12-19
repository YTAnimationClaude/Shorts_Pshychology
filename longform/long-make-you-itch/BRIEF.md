# Brief: "This Video Will Make You Itch. Try Not to Scratch" (slug `long-make-you-itch`)

For the people writing chapters. Read `longform/CLAUDE.md`, `longform/docs/AUTHORING.md`, the style reference `longform/video/chapters/c1_words.js`, and one chapter of the newest video (`longform/long-hands-wired/chapters/c1_wipers.js`: still panels during holds, a progress bar, a `canvas2d` drawn in `ctx.onFrame`, hands drawn in code in `long-hands-wired/chapters/lib/metro.js`) first. All commands run from `longform/` with `LF_VIDEO=long-make-you-itch` in front, e.g. `LF_VIDEO=long-make-you-itch node tools/render.cjs --sheet c1_count --every 2 --cols 6 --out /tmp/claude-0/c1.png`.

Narration: `long-make-you-itch/script.json` (built by `long-make-you-itch/mkscript.py`; never edit either; if a line does not fit the picture, say so in your reply). Timing: `long-make-you-itch/build/timing.json` (print a chapter's beats with the command in AUTHORING.md, `video` replaced by `long-make-you-itch`). The timing is the free voice now; the final voice will be swapped in later and **every visual must be timed from cues** (`cue('beat:word')`, `cue('beat')`, `ctx.beat(id).e`), never from hard seconds. Hold beats (`feel1`, `scratch1`, `ants1`, `dot1`, `look1`, `pin1`, `buzz1`, `yawn1`, `tickle1`) are silent beats of fixed length: cue them by id (`ctx.beat('scratch1')`). Small wording changes in the script may still come before the voice is locked; cue by beat id and by distinctive words.

**Time is short.** Hand back clean chapters within about 60 to 75 minutes. Keep things simple and robust. Render only contact sheets (`--every 2` or `--every 3`, narrowed with `--from/--to` when iterating) and a few stills: the CPU is shared with two other writers. Do not run git. Do not edit `engine/`, `tools/`, the script or other writers' chapters.

## The video in one paragraph
Without touching the viewer, the video makes most people itch, tingle, wince or yawn, and the viewer keeps two counts (scratches, yawns). Tests: notice your skin for 10 s; watch an arm being scratched and ants walking up a wrist; look at a dot, then at your own palms (spontaneous tingling in the hands); a pin approaching a fingertip, cut away before contact (the wince); "did your phone just buzz?"; yawns; try to tickle yourself. The twist: the video copied a real experiment, a public lecture about itching where the audience scratched more during the itchy half. The mechanism: the brain predicts what the skin will feel; prediction can turn a feeling up (a scratch you only saw) or down (your own finger cannot tickle you). The narrator is Lobe ("I").

## The look
- **Stage:** `background(ctx)` first in every chapter (default hue drift is fine). During every hold beat (a viewer test), keep the screen calm: an opaque still panel (as `mkStill` in `long-hands-wired/chapters/c1_wipers.js`), only the stimulus plus at most one small label and a thin progress bar at the bottom (y ≈ 1004), no Lobe, no tag.
- Colors keep their jobs: sun yellow `#FFD23F` = the thing to look at (glow points where a feeling appears, the dot, the pin's head), coral `#FF5A4E` = Lobe, "your brain", the itch/the feeling, warnings; cyan `#3DDCFF` = labels. Mint only for "correct".
- **Skin and hands:** flat vector, no outlines, paper `#F4F1EA` with shade `#CFC9BC` (bottom-right) and a soft contact shadow; simple rounded shapes. **Never** red marks, rashes, bumps, wounds, blood, bugs on a face, or anything that looks like a skin condition. Scratching is shown only by the moving hand and faint paper-shade motion lines. Ants: small, dark ink `#151A33`-ish on the paper arm (three body blobs, six thin legs that alternate), cute rather than gross, at most 5.
- People: face-less `figure` pawns only (no faces, no mouths). Animals may have simple cartoon faces (the yawning cat and dog in c5).
- Tag top-left for each test: `tag(ui, 'Test 1 / 6')` (c1 notice your skin), `'Test 2 / 6'` (c2 scratching arm and ants), `'Test 3 / 6'` (c3 hands), `'Test 4 / 6'` (c4 pin; the phone buzz is part of it), `'Test 5 / 6'` (c5 yawns), `'Test 6 / 6'` (c6 tickle). Hide the tag during the hold beats.
- No text overlapping, essentials inside x 96–1824 and y 72–936, text ≥ 48 px, a visual change every 2–4 s outside the holds, nothing dead for more than 4 s outside the holds.
- **Flash safety:** at most 3 flashes per second for ANY element; no full-screen flashes; nothing large changing brightness suddenly. Glow points pulse slowly (≤ 1 Hz). The pin "cut" is a quick fade to the dark still panel (0.15 s), never to white. The phone "buzz" is a small sideways shake (position only, no brightness change).
- Every stimulus that moves on its own is a pure function of time (`ctx.onFrame((t)=>...)` drawing to a `canvas2d`, or GSAP tweens). Use `ctx.rng('seed')` for pseudo-randomness, never `Math.random`.
- **Numbers and names on screen only if narrated** (the exact list is in each chapter spec below). No years, no citations, no journals, no researchers' names (the narration names none).
- **Policy:** nothing that scores the viewer or hints at a condition: no "itch test results", no skin conditions, no "if you itch a lot you…". The count card is the viewer's own count, never a grade.

## Shared drawing library: `long-make-you-itch/chapters/lib/body.js` (written FIRST by the c1/c2 writer, within ~15 minutes, so the others can import it; others may import it but never edit it)
Pure canvas drawing functions (ctx2d `g`, positions in stage px), each a pure function of its arguments:
- `drawArm(g, x, y, { s = 1, rot = 0, alpha = 1 })`: a flat forearm lying horizontally, wrist + flat hand (palm down, fingers together) on the LEFT end at (x, y), elbow on the right (length ≈ 760 px at s = 1, thickness ≈ 130 px, slightly tapered toward the wrist); paper with shade underside; soft contact shadow under it. Export the arm's centre line as `armPoint(x, y, u, { s })` → {x, y} for u in 0 (wrist) … 1 (elbow), so ants and the scratching hand can follow it.
- `drawScratchHand(g, x, y, { s = 1, phase = 0, alpha = 1 })`: a second flat hand seen from above, fingers curled like a claw, fingertips at (x, y); `phase` (0…1) bends the fingers slightly (a scratch stroke). Moved along the arm by the caller.
- `drawAnt(g, x, y, { s = 1, dir = 0, t = 0, alpha = 1 })`: a small ant (≈ 34 px long at s = 1) heading in direction `dir` (radians), legs alternating with `t`.
- `drawHead(g, x, y, { s = 1, alpha = 1 })`: a face-less head-and-shoulders silhouette (paper at ~18% alpha on ink, a soft rim), seen from the front, about 520 px tall at s = 1; export anchor points `HEAD.scalp`, `HEAD.nose`, `HEAD.neck` (offsets from x, y) for the glow points (neck = side of the neck, below the ear).
- `glowSprite(color)`: returns a pre-rendered canvas of a soft round glow (for `g.drawImage`).
- `countCard(parent, { x, y })` (DOM, not canvas): a small card (≈ 420 × 220) with two rows, "SCRATCHES" and "YAWNS" (Inter 48, cyan), each with an empty tally box; returns `{ node, mark(row, at), highlight(row, at) }` where `mark` pops in one sun tally stroke (`tl` passed in or `ctx` passed in: choose a clean signature) and `highlight` pulses the row. It is the viewer's count, so the video only ever adds "?" marks or highlights, never a real number.

## Second library: `long-make-you-itch/chapters/lib/hands.js` (written FIRST by the c3/c4 writer, within ~15 minutes)
- `drawPalms(g, cx, y, { s = 1, alpha = 1, glow = [] })`: two flat hands palm up, side by side (left at cx − 230, right at cx + 230), fingers pointing up the screen and slightly apart, lighter inner palm `#FBF8F1`; `glow` = list of {x, y, r, a} soft sun glows drawn on top (radial gradients pre-rendered once, not CSS blur).
- `drawFinger(g, x, y, { s = 1, alpha = 1 })`: one upright index finger seen from the side, fingertip at (x, y), knuckles and the rest of the hand below-left (for the pin test, c4).

The c5/c6 writer starts with c5 (independent) and imports both libraries for c6 (tickle: `drawPalms`; ending: `drawArm`, `drawAnt`, `drawHead`) and the thumbnail. If a library is not there yet, wait for it rather than duplicating it.

## Chapter specs

### c1_count (Test 1 / 6) — frame 0 is the thumbnail moment (writer A)
- **Frame 0 (h1):** already complete: headline left "This video will make you *itch*" (sun on ITCH, 150–180 px, 3 lines), the arm (`drawArm`) on the right half, slightly tilted, with 3 ants already walking slowly up it; Lobe small at bottom right squinting at the ants.
- h1 "I won't touch you" → small chip "NO TOUCHING"; "anything gross" → chip "NOTHING GROSS"; "your own brain" → Lobe pulses, label "YOUR BRAIN" (coral).
- h2: the count card (`countCard`) pops in center-right: "SCRATCHES" row highlighted on "scratch", "YAWNS" row on "yawns"; a flat pen and two raised fingers icons beside it ("fingers, or a pen").
- h3: a sealed envelope card with a coral seal and "MY GUESS" label (cyan), plus "AT THE END" (mono kicker).
- h4 → feel1: on "notice your skin" the still panel fades in; `drawHead` centered; sun glow points fade in on "scalp", "nose", "neck" (cue those words), pulsing slowly; during feel1 only the head, the three soft glows breathing (≤ 0.5 Hz), and the progress bar.
- h5: panel out; key phrase "Nothing *touched* you"; small labels pop on "tickle", "prickle".
- h6: the count card again with a "?" mark popping in the SCRATCHES row; Lobe nods (squint→open).
- h7: an eye icon → arrow → the arm; key phrase "Your skin *copies* your eyes".

### c2_watch (Test 2 / 6) — writer A
- w1 → scratch1: still panel; the arm large and centered (s ≈ 1.25, wrist left); the scratch hand strokes back and forth along the forearm middle (u 0.3 … 0.65) at about one stroke per 0.9 s (smooth, eased at the turns), fingers flexing with each stroke; faint paper-shade motion lines next to the hand. One soft `ctx.sfx('swish', at, { gain: 0.18 })` per stroke (sound only). Runs from `cue('w1:scratching')` − 0.3 through the end of scratch1; the hand lifts away at the end.
- w2 → ants1: 5 ants appear at the wrist on "ants" and walk slowly (≈ 70 px/s) up the arm toward the elbow, slightly wandering (deterministic), legs alternating; through the end of ants1. Still panel stays on through ants1, then fades out at w3.
- w3: count card, SCRATCHES row highlighted, label "COUNT IT".
- w4: the study: a face-less pawn on a chair facing two small screens side by side: left screen shows a mini arm being scratched (label "SCRATCHING", cyan), right screen a mini arm being tapped by one finger (label "TAPPING"); two itch bars under them grow, scratching taller (coral) than tapping (paper, short); then on "two in three" the pawn's hand moves to its own head with small motion lines; label "2 IN 3 SCRATCHED".
- w4b: the pawn again: a faint arm icon (what it saw) crossed out with a small cyan cross, and the pawn's hand scratching its own HEAD/HAIR with motion lines; labels "NOT THE ARM" and "HEAD AND HAIR". Narration says "In one study in England": a small "ENGLAND" kicker is allowed.
- w5: "30 PEOPLE" kicker; two picture cards: "ANTS ON A HAND" (a flat hand with 3 ants) vs "BUTTERFLIES" (a flat butterfly); itch bars and a small scratch counter: ants high, butterflies low (no numbers).
- w6: a simple side-view brain (flat coral two-tone shape, or Lobe large) with two glowing regions popping on "touch" and "plan movements": labels "TOUCH" and "MOVEMENT PLANNING" (cyan); on "the itchier people said they felt" a small itch meter beside it rises together with the glow; key phrase "A small *rehearsal*" on "small version".
- w7: the count card with the SCRATCHES box empty, small label "STILL ZERO?"; Lobe shrugs (eyes). w8: the palms (`drawPalms`, small) pop in, Lobe looks at them.

### c3_hands (Test 3 / 6) — writer B
- s1: `drawPalms` large on a table card, label "PALMS UP". Tag "Test 3 / 6".
- s2 → dot1: still panel; a single sun dot (radius 34, soft shadow) in the center, perfectly still except a very slow 4% breathing scale (0.25 Hz); small label "LOOK AT THE DOT" (fades after 2 s); progress bar.
- s2b → look1: on "look down at your hands" the dot fades, the palms (static, s ≈ 1.1) fade in centered lower (y ≈ 620); small label "ONLY YOUR HANDS" (fades after 2 s); progress bar. Nothing else moves.
- s3: panel out; on "tingle" small sun glows at the fingertips; on "pulse" a slow pulsing ring at one fingertip (≤ 1 Hz); on "warmth" a soft coral glow in the palms; on "itch" a small coral spark at one palm. On "different from when you looked at the dot" two mini panels "DOT" vs "HANDS" with a "?" (labels only, no numbers).
- s4: key phrase "Almost everyone feels *something*"; on "mapped" a hand outline fills with a density map of small sun dots, densest toward the fingertips; label "FINGERTIPS"; on "touch sensors" tiny cyan receptor dots, densest at the fingertips. No numbers.
- s5: a hand on the left, a line (nerve) running to Lobe on the right; small sun dots travel along it all the time; a gate in the middle lets only a few through ("IGNORED"); on "Point your attention" a sun spotlight cone from Lobe to the hand opens the gate and many dots pass; key phrase "Always *there*" on "there before you looked".
- s6: an eye icon looking at a hand; the hand's glow first grows ("STRONGER"), then on "or make them fade" fades ("OR WEAKER"): two labels, no numbers.
- s7: label "SOME PEOPLE RARELY FEEL THEM", Lobe calm.
- s8: key phrase "Attention *changes* what you feel"; then a flat pin icon pops in at the end (bridge), Lobe looks at it.

### c4_wince (Test 4 / 6) — writer B
- p1: a card "NOTHING WILL TOUCH YOU" (paper) + "Look away if you like" (cyan, Inter 48). Lobe calm.
- p2 → pin1: still panel; a big upright index finger seen from the side (paper, rounded tip at about (960, 470), the hand below out of frame bottom-left), a flat sewing pin (shaft paper-shade `#CFC9BC`, 10 px, round sun head) approaching the fingertip from the right horizontally, slowly then a bit faster (power2.in), from `cue('p2:pin')` to the end of pin1; **cut before contact**: at about 40 px from the skin (pin1.e − 0.15 s) everything fades to the empty dark panel in 0.15 s. No contact, no blood, no puncture, no red. Small sfx: none at the cut (silence is the effect); optional very soft 'rise' under the approach (gain ≤ 0.2).
- p3: the finger back, untouched, the pin gone; label "FLINCH?"; Lobe relieved.
- p4: a small picture card "PICTURES OF PEOPLE GETTING HURT" (a bandaged pawn icon, bloodless) first; then a grid of 108 small pawns (12 × 9); on "Nearly a third" 31 of them turn coral (a deterministic scattered set); label "108 PEOPLE" and big "NEARLY 1/3"; on "same part of the body" a small body outline with a matching spot.
- p5: two simple brain outlines side by side: "10 WHO FELT IT" (regions glow coral) vs "10 WHO DIDN'T" (dim, almost nothing). Key phrase none or "*Pain* areas".
- p6: key phrase "Ready on *your* body"; Lobe squints.
- p7 → buzz1: still panel; a flat phone outline (rounded rectangle, paper at 30% + dark screen) in the center; at the start of buzz1 it does two short sideways shakes (±8 px, 0.25 s each, position only) with small arc lines beside it; label "BZZ?" — the narration asks "did your phone just buzz?".
- p8: "NEARLY 9 IN 10" (students: 10 pawns, 9 coral), then "ABOUT 2 IN 3" (hospital staff: pawns, 2 of 3 coral, a small cross badge on a card is NOT allowed: just the label "HOSPITAL STAFF"); on "One idea" a thought bubble from Lobe with a phone icon ("EXPECTS IT").
- p9: key phrase "Expect it, *feel* it"; the count card with the YAWNS row highlighted at "second count".

### c5_yawn (Test 5 / 6) — writer C
- y1 → yawn1: still panel; a flat cartoon cat (sitting, side view or 3/4) does one slow, big yawn across yawn1 (mouth opens wide over ~2 s, eyes squeeze shut, head tilts up, holds 1.5 s, closes, blinks); no sound. Calm.
- y2: "And another one": a flat cartoon dog beside it yawns the same way, slower. (Animals may have simple faces; no human faces.)
- y3: a small screen with a looping simple yawn icon (an open oval mouth shape, no face) and "5 MIN" label; 20 pawns, 11 turn coral on "more than half" (key "MORE THAN HALF"); on "smiles" a second small screen (a smile curve icon) with 20 pawns, 4 coral ("1 IN 5").
- y4: big number "328" (sun) with pawn crowd; "3 MIN" label; two thirds of the crowd turns coral on "two thirds" (label "2 IN 3").
- y5: a myth chip "YAWNS = CARING?" with a cross stamp "NOT IN THIS STUDY" (coral, `stamp`); then "AGE: A LITTLE" with an older pawn (cane) yawning less (smaller mark).
- y6: on "hid the yawning mouth" the yawning cat again with a flat card covering its mouth (eyes squeezed, head tilted), label "MOUTH HIDDEN", "STILL SPREADS"; on "read about yawning" an open book/page with lines of text where the word "YAWN" is highlighted (sun): "3 IN 10" vs a second page "HICCUPS" with "1 IN 10"; on "heard the word yawn" a small counter of the word.
- y7: the count card, YAWNS row highlighted; label "ABOUT 1 IN 3 DIDN'T".
- y8: two arrows: "SEE IT / HEAR IT" → "DO IT", with small icons of a scratch hand and a yawn oval; key phrase none.

### c6_lecture (Test 6 / 6 for the tickle) — writer C
- l1: the sealed "MY GUESS" envelope from c1 returns (rebuild it in this chapter; same look).
- l2: a lecture hall from the back: rows of face-less pawns (≈ 30) facing a stage with a big screen; a speaker pawn; on "itchy pictures" the screen shows a flat beetle and ants; label "FIRST HALF: ITCHY"; on "second half" the screen shows calm pictures (a smooth hand with a small flower), label "SECOND HALF: RELAXING"; on "cameras" a small TV camera on a tripod at the side, label "\"FOR TV\"" (cyan).
- l3: during "the itchy half" the pawns get small scratch motion marks (many, staggered), during the calm half fewer; two bars "ITCHY HALF" (tall, coral) vs "RELAXING HALF" (short) — no numbers; on "Afterwards" a questionnaire card with an itch scale ticked high; label "NOBODY TOUCHED THEM".
- l4: the hall's screen becomes this video: four small tiles in sequence on "scratching arm", "ants", "pin", "itch": the arm being scratched, ants, the pin, the word ITCH.
- l5: the envelope opens: "AT LEAST 1 SCRATCH", "MAYBE MORE", "PROBABLY A YAWN" (lines pop in with the words) next to the count card ("YOUR COUNT"); on "Did I get you?" Lobe squints, playful.
- t1 → tickle1: tag "Test 6 / 6"; still panel during tickle1: one palm up (one hand of `drawPalms` or your own drawing) and a second hand's index finger slowly stroking across the palm, back and forth (one stroke per ~1.2 s); label "TICKLE YOURSELF" (fades after 2 s).
- t2: two panels: "YOUR FINGER" (a tickle meter low) vs "A MACHINE" (a simple flat robot arm with a soft tip; meter high); on "turned the feeling down" a prediction arrow from Lobe to the palm with a "−" dial.
- t3: a timeline: hand moves → gap labeled "1/5 SECOND" → touch; the tickle meter rises to the machine's level; label "DELAY".
- l6: the key diagram: Lobe (the brain) at top sends a prediction arrow down to an arm/skin; small sun signal dots rise from the skin; a sun attention spotlight on the skin; key phrase "Your brain *predicts* your skin".
- l6b: two dials: "YOUR OWN FINGER" turned down (cyan) and "A SCRATCH YOU SAW" turned up (coral).
- l7: a hand travels toward the head with a motion arc ("already on its way").
- l8: **the ending echoes frame 0**: the arm with the ants walking (as frame 0), headline "This video made you *itch*", then the head silhouette's glow points on "scalp", "nose", "neck"; Lobe small bottom right squinting; last 0.3 s fade.

## Thumbnail (writer C): `long-make-you-itch/chapters/thumb1.js`
Pattern: `longform/long-hands-wired/chapters/thumb1.js`, rendered with `node tools/render.cjs --still thumb1:0`. 1280×720 readability: 2–4 huge words, one strong image. Text "TRY NOT TO *SCRATCH*" (sun on SCRATCH). The flat arm, big, with 4 ants walking up it, faint motion lines suggesting an itch (no marks on the skin); Lobe's eyes squinting at the side. Clean adult look (ink stage, flat), not a kids' challenge; nothing gross.
