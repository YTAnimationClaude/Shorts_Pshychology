# Brief: "Memory Test: You'll Remember 40 Pictures Seen Once" (slug `long-picture-memory`)

For the people writing chapters. Read first: `longform/CLAUDE.md`, `longform/docs/AUTHORING.md`, the style reference `longform/video/chapters/c1_words.js`, and one chapter of the previous automatic video (`longform/long-gradual-change/chapters/c2_flicker.js`: test pictures drawn on a `canvas2d`, an opaque still panel during tests, pre-rendered offscreen canvases). All commands run from `longform/` with `LF_VIDEO=long-picture-memory` in front, e.g. `LF_VIDEO=long-picture-memory node tools/render.cjs --sheet c3_bike --every 2 --cols 6 --out /tmp/claude-0/c3.png`.

Narration: `long-picture-memory/script.json` (built by `mkscript.py`; never edit either; if a line does not fit the picture, say so in your reply). Timing: `long-picture-memory/build/timing.json` (free voice now; the final voice replaces it later, so **time every visual from cues**: `cue('beat:word')`, `cue('beat')`, `ctx.beat(id).e`, never hard seconds). Hold beats (`ph`, `st1`, `st2`, `rh`, `dh`, `t1`, `t2`) are silent beats of fixed length: cue them by id. Print a chapter's beats and words with the command in AUTHORING.md (`video` replaced by `long-picture-memory`).

**Time is short.** Hand back clean chapters within about 60–75 minutes. Keep things simple and robust. Render only contact sheets (`--every 2` or `--every 3`, narrowed with `--from/--to` when iterating) and a few full-size stills: the machine has 4 cores shared by three writers. Do not run git. Do not edit `engine/`, `tools/`, `script.json`, `mkscript.py`, other writers' chapters, or `lib/objects.js` (unless you are its writer).

## The video in one paragraph
A memory test the viewer takes on their own brain. In the first two minutes the viewer watches 40 drawn everyday objects, 1.75 s each, "just watch, don't memorize". Then three tasks where memory seems to fail: naming the 40 from memory (free recall: few come back), category hints bring more back (availability vs accessibility), drawing a bicycle from memory and picking the one bike of four that could work, tip-of-the-tongue definitions. Then the explanation (recall vs recognition; the picture-memory studies: 612 pictures 97%, 10,000 pictures 83%, 2,500 objects 87% even for same-object-different-state pairs). The last chapter is the test: 20 two-choice pairs (old vs new; 6 of them the same object in two states); most viewers get most of them. The narrator is Lobe ("I", "me").

## The look
- **Stage:** `background(ctx)` first in every chapter (default hue drift is fine). During every viewer test (the stream `st1`–`st2`, the practice `ph`, the recall `rh`, the drawing `dh`, the pairs `t1`–`t2`) cover the stage with an opaque still panel (as `long-gradual-change/chapters/c2_flicker.js` does) so nothing else moves: no Lobe, no tag, no motes; only the stimulus plus at most a small counter or timer.
- **Picture cards:** every object of the memory test is shown on a **paper card** (`#F4F1EA`, corner radius 28, soft contact shadow under it, a very light inner rim top-left), the object drawn in flat natural colors on it. The same card look in c1, c6 and the thumbnail, so the test feels like the stream.
- Brand colors keep their jobs: sun yellow `#FFD23F` = the thing to look at and the right answer's ring, coral `#FF5A4E` = Lobe, "your brain", wrong / failure marks, cyan `#3DDCFF` = labels, counters, timers. Mint only for "correct".
- Tag top-left for each task: `tag(ui, 'Task 1 / 4')` (c2 naming), `'Task 2 / 4'` (c3 bike), `'Task 3 / 4'` (c4 words), `'The test'` (c6). c1 has none. Hide the tag during holds.
- Essentials inside x 96–1824, y 72–936; text ≥ 48 px; no overlapping text; a visual change every 2–4 s outside the holds; nothing dead for more than 4 s outside the holds. Key phrases 1–4 words; at most one key phrase plus three labels on screen. Never transcribe the narration.
- **Flash safety:** at most 3 flashes per second for any element; no full-screen flashes; no red flashes. Object swaps in the stream and the test are a 0.12 s crossfade on the card, never a blank.
- Everything that moves is a pure function of time; use `ctx.rng('seed')`, never `Math.random`.
- **Numbers on screen only if narrated**; no authors' names (none are narrated), no years, no citations, no journals. **Never frame this as a health, age or dementia test**: no "normal score", no "if you scored under X", no brain-age wording; the only scoring is the viewer counting on their fingers.
- **Never show any of the 40 objects, their foils or their state variants outside c1's stream and c6's test** (the thumbnail may show a few objects of the 40 in their stream state, small, in a grid). Elsewhere use other objects or abstract shapes.

## The shared object library: `chapters/lib/objects.js` (writer 1)
```js
// all drawing on a CanvasRenderingContext2D, flat vector, no outlines, light from top-left
export function drawObject(g, id, cx, cy, size, state = 'a')   // fits inside a size×size box centred at (cx, cy)
export function drawCard(g, cx, cy, w, h, { alpha = 1 } = {})   // the paper card with shadow
export const STREAM   // the 40 ids in stream order (below)
export const PAIRS    // the 20 test pairs (below): { left: [id, state], right: [id, state], old: 'L'|'R', kind: 'novel'|'state' }
export const PRACTICE // { stream: ['paperplane','apple','pencil'], pair: { left: ['pear','a'], right: ['apple','a'], old: 'R' } }
export const CATEGORIES // { kitchen: [...], wheels: [...], ... } (below)
```
Every object must be recognisable at a glance at 300 px and good-looking at 600 px: a clear silhouette, 2–4 flat colors plus a darker shade on the bottom-right side and a lighter highlight top-left, no text, no logos or brand marks. Colors natural and varied (browns, greens, reds, blues, the brand sun and coral are fine), dark enough to read on the paper card. Distinct objects must not look alike; the two states of one object must be the **same drawing** with only the state changed.

**The 40 (category → ids):**
- kitchen: `mug` (state a: full of coffee with a little steam; b: empty, inside visible), `teapot`, `pan` (frying pan), `whisk`, `toaster` (a: two slices of toast popped up; b: no toast)
- wheels: `car`, `skateboard`, `wheelbarrow`, `scooter` (kick scooter), `cart` (shopping cart)
- animals: `cat` (sitting), `fish`, `owl`, `snail`, `frog`
- food: `banana` (a: whole, unpeeled; b: half-peeled, peel hanging down), `pineapple`, `pizza` (slice), `carrot`, `cherries`
- music: `guitar`, `drum`, `trumpet`, `maracas`, `xylophone`
- wear: `cap` (baseball cap), `sock`, `boot`, `glove`, `tie` (necktie)
- outdoors: `umbrella` (a: open; b: closed and furled), `wateringcan`, `tent`, `kite`, `shovel`
- house: `lamp` (table lamp), `chair`, `clock` (wall clock), `book` (a: closed, standing slightly turned; b: open, pages visible), `candle` (a: lit, flame; b: unlit, a black wick, no flame)

**Foils (never in the stream):** `anchor`, `rocket`, `cactus`, `lightbulb`, `sailboat`, `robot` (a toy robot, boxy), `mushroom`, `crown`, `trophy`, `balloon`, `hourglass`, `snowman`, `envelope`, `camera`. **Practice:** `paperplane`, `apple`, `pencil`, foil `pear`.

**STREAM** (in this order): mug, car, owl, guitar, sock, umbrella, lamp, banana, teapot, skateboard, frog, drum, boot, kite, chair, pineapple, pan, wheelbarrow, cat, trumpet, glove, tent, clock, pizza, whisk, scooter, fish, maracas, cap, wateringcan, book, carrot, toaster, cart, snail, xylophone, tie, shovel, candle, cherries. (All in state `a`.)

**PAIRS** (in this order; "old" is the side that was in the stream):
1. teapot | anchor (old L) 2. rocket | car (R) 3. book a | book b (L, state) 4. cactus | owl (R) 5. guitar | crown (L) 6. umbrella b | umbrella a (R, state) 7. sock | lightbulb (L) 8. trophy | skateboard (R) 9. candle a | candle b (L, state) 10. mushroom | lamp (R) 11. pineapple | sailboat (L) 12. mug b | mug a (R, state) 13. robot | cat (R) 14. boot | balloon (L) 15. banana a | banana b (L, state) 16. hourglass | trumpet (R) 17. tent | snowman (L) 18. toaster b | toaster a (R, state) 19. envelope | wateringcan (R) 20. chair | camera (L).

## Chapter specs

### c1_stream (writer 2): hook, practice, the stream. Frame 0 is the hook.
- **Frame 0 (a1):** already complete at t = 0 (no pop-in): headline left "MEMORY *TEST*" (sun on TEST, ~170 px) with under it "40 pictures. Seen once." (Inter 56, paper); on the right a fanned stack of 5–6 paper cards seen from the back (card backs: paper with a cyan "?" or a simple pattern, no objects); Lobe small at bottom right (size ~200), eyes on the stack.
- a1: on "forty pictures" the stack deals out into a 8 × 5 grid of small card backs (right half) as a cyan label "40" appears; on "end of this video" a cyan label "TEST AT THE END"; on "Almost all" the grid cards get a sun tick one by one (quick ripple, no flashing).
- a2: key phrase "Just *watch*" (sun on watch), Lobe's eyes relaxed (blink).
- a3 → ph: still panel; one card (560 × 560 at 960, 480) shows `paperplane`, `apple`, `pencil` for 1.5 s each from `cue('ph') + 0.2` (0.12 s crossfade), then the card empties (plain card) until a4.
- a4: two cards side by side (440 × 440 at x 610 and 1310, y 480): left `pear`, right `apple`; cyan labels "LEFT" / "RIGHT" under them.
- a5: on "The apple" a sun ring around the right card and a mint check; the left card dims. Then key phrase "Now: *40*".
- a6: two short key phrases in turn: "Don't name them" → "Look, then let go" (a card sliding away).
- a7: still panel back; one empty card at the stream position; a small cyan "Ready?" label.
- **st1 → a8 → st2 (the stream):** card 640 × 640 centred at (960, 470); object size ~470. Picture `i` (0–39) shown from `T0 + 1.75·i` to `T0 + 1.75·(i+1)` where `T0 = cue('st1') + 0.15`, with a 0.12 s crossfade into the next; after picture 40, the card stays empty. A small cyan counter "i / 40" (Inter 48) under the card at y ≈ 860. Nothing else on screen. During a8 ("Halfway") a small cyan label "HALFWAY" fades in above the card (y ≈ 100) for about 1.5 s; the stream does not pause.
- a9: the card flips away; a padlock-like flat icon with a cyan label "TEST AT THE END"; Lobe back.
- a10: three coral tiles with "✕"-like crosses (draw them) appear one by one ("three ways"), then a fourth tile with a sun "?" ("the whole story"). Fade in the last 0.3 s.

### c2_recall (writer 3): Task 1 / 4 naming, then hints
- b1: tag 'Task 1 / 4'; a flat pen and paper sheet on a card, label "Name as many as you can"; on "Fifteen seconds" a cyan timer ring (`thinkRing` style). **rh:** still panel with only a 15 s cyan countdown ring + number (15 → 0, whole seconds) in the centre; nothing else.
- b2: "TIME" stamp-like label; a hand-written list on the paper card with a few lines (squiggles, not words) and a "?" count.
- b3: a big 40-slot grid of empty slots, a handful (5) filled with sun dots ("only part"); key phrase "Recall is *hard*".
- b4: Lobe, a key icon or a lightbulb-less "hint" card stack (no objects of the 40!).
- **c1–c8 (the hints):** one big hint card per category, centered, Bricolage uppercase 110–140 px, the category words exactly as narrated ("KITCHEN", "WHEELS", "ANIMALS", "THINGS YOU EAT", "MUSIC", "THINGS YOU WEAR", "OUTDOORS", "AROUND THE HOUSE"), with a small cyan "HINT 1 / 8" counter. Each card replaces the previous on its beat (cue the beat). **No object drawings here**, only the words (and abstract decoration).
- c9: three small word chips "FROG?", "DRUM?", "KITE?" (paper on ink, cyan border) popping in on the words; no drawings of them.
- c10: a sun "+" over the 40-slot grid: a few more slots fill (from 5 to ~11).
- c11 (the study as it happened, Tulving & Pearlstone style; do not show names or years): a classroom of small pawn `figure`s ("hundreds of students"), a speaker icon; a word list card with category headers (cyan) and words in paper (use their kind of words: "ANIMALS: cow, horse…" may be shown as lines/squiggles rather than words); then two bars: "NO HINTS" (short, paper) vs "WITH HINTS" (about twice as tall, sun) on "about twice as many"; label "×2" allowed (narrated "twice").
- c12: two labelled boxes: "AVAILABLE" (a big full box, sun) vs "ACCESSIBLE" (a narrow door in it, mostly closed); key phrase "In there all along".
- c13: Lobe with a pen; fade.

### c3_bike (writer 3): Task 2 / 4 the bicycle
- d1: tag 'Task 2 / 4'; pen and paper; three small cyan labels on the narrated words "FRAME", "PEDALS", "CHAIN". **dh:** still panel; a 15 s cyan countdown ring (as `rh`) and an empty paper sheet outline; nothing else.
- d2: **four bicycles** on four cards (2 × 2 grid or a row of four, each ≥ 380 px wide), labelled "A", "B", "C", "D" (cyan). Flat vector side views (wheels with spokes as a few lines, a saddle, handlebars, pedals on a crank, a chain as a dark loop). Exactly one works: **the correct bike (put it at C)**: diamond frame (top tube, down tube, seat tube from saddle to the crank, seat stays and chain stays to the back hub), a fork from the head tube to the front hub, the chain loop from the front chainring at the pedals to the small rear sprocket. **A:** the chain loops around both wheels' rims (one long loop). **B:** the frame has a tube running straight from the front hub to the back hub (front wheel locked). **D:** the pedals and chainring sit at the frame, but the chain goes to the front hub. Keep everything else identical so only the faulty part differs.
- d3: on "this one" sun ring around C, mint check; then sun highlights along the chain (pedals → back wheel) and the frame, and a small curved arrow at the front wheel ("free to turn").
- d4: on each "here", a coral highlight on the faulty part of A, B, D in turn, small coral labels "CHAIN ON BOTH WHEELS", "CAN'T STEER", "PULLS THE FRONT WHEEL" (Inter 48; or shorter).
- d5: Lobe looks at the paper; key phrase "Far from alone".
- d6 (the study, drawn): a pawn drawing at a table, then a row of pawns where close to half are marked coral (label "close to half: chain wrong"; do not show a percentage); then a multiple-choice card with four mini bikes and a coral cross on a wrong pick (label "even with choices").
- d7: many small bike silhouettes (a crowd, "thousands", no number) → a sun eye ("know one in an instant") vs a gear/chain icon with a coral "?" ("how it goes together"); key phrase "Two different jobs".
- d8: a scoreboard "YOUR MEMORY" with three coral marks lighting: "NAMES ✕", "BIKE ✕", "WORD …" (draw the crosses), the third pulsing as a teaser. Fade.

### c4_tongue (writer 4): Task 3 / 4 the tip of the tongue (re-hook near 6:00)
- e1: tag 'Task 3 / 4'; Lobe with a speech bubble "?".
- e2: a flat drawing of a **sextant** (brass-colored arc frame with a small telescope and mirror, a sun and a few stars above a horizon line) appears only **after** the word is said (on e4); during e2 and e3 show the definition as an illustration: a ship on a sea horizon, a sun and stars, an angle arc (sun) between the horizon and the sun; a small cyan counter of the pause (a draining bar). No text of the word before e4.
- e3: letter slots: "_ _ _ _ _ _ _" (7 slots, for SEXTANT), with "1st letter?" label.
- e4: the slots fill "SEXTANT" (sun on S), the sextant drawing pops in.
- e5–e6: a shoelace end close up (a sneaker lace with its plastic tip, sun ring around the tip) during e5; slots "_ _ _ _ _" (5); on e6 "AGLET".
- e7–e8: two arrows pointing at each other over slots "_ _ _ _ _ _ _ _ _ _" (10); on e8 "PALINDROME", and maybe "LEVEL" mirrored as a small example only after the word.
- e9: a word floating just out of reach above a pawn head (or Lobe), with its first letter visible; key phrase "You knew that you knew".
- e10 (the study): a lecture-room of pawns, a definition card, then two chips: "1st letter" and "syllables" lighting with sun ticks; label "far better than chance".
- e11: a calendar week strip with one sun dot ("about once a week").
- e12: a door/keyhole motif: the word behind a closed door; key phrase "The way in". Fade.

### c5_key (writer 4): recall vs recognition, the studies
- f1: three small tiles recap (a pen list, a bike, a word in slots) under the cyan label "RECALL"; an empty search beam.
- f2: a big flat key (sun) turning in a lock: label "RECOGNITION"; a single abstract shape (not one of the 40) with a sun tick "seen it?".
- f3: key phrase "Recognition is *huge*".
- f4: a stack of cards riffling (backs only), label "612 PICTURES" on "six hundred and twelve"; then a pair of abstract cards (old/new, e.g. two different landscapes as simple shapes) and a big sun "97%" (bigNumber) on "ninety-seven percent".
- f5: a much taller stack / wall of tiny cards, "10,000" on "ten thousand", "5 s each" and "5 days" labels on their words; "83%" on "eighty-three percent".
- f6: "14 people" (row of 14 pawns), "2,500 objects", "5½ hours"; then three pair types as abstract mini pairs labelled "NEW OBJECT", "SAME KIND", "SAME OBJECT, NEW STATE" (use a door open vs closed, or a box open vs closed: NOT any object of the test); "87%" on "eighty-seven percent" next to the third.
- f7: a magnifier over a mini card showing fine detail; key phrase "One look. *Detail.*"
- f8: a stack of 40 card backs slides in (the stream's cards); Lobe looks at it. Fade.

### c6_test (writer 2): the test and the ending
- g1: tag 'The test'; two empty cards side by side; label "20 PAIRS"; on "Keep score" a hand with fingers (simple) or a cyan tally "0".
- g2: an example of a "sneaky" pair using **non-test** objects (a box closed vs open, or a door) with a cyan label "SAME OBJECT, NEW STATE"; then still panel.
- **t1 → g3 → t2 (the pairs):** still panel; two cards 600 × 600 at x 590 and 1330, y 470; objects ~460. Pairs 1–10 from `T1 = cue('t1') + 0.15`, pairs 11–20 from `T2 = cue('t2') + 0.15`; pair `k` within its half starts at `Tn + 3.3·k`: both objects shown (crossfade 0.12 s) for 2.5 s, then for 0.8 s the old one gets a sun ring (the card border thickens to sun, 8 px) and the other card dims to 40 %. Counter "k / 20" cyan at y ≈ 860 centred. During g3 ("Halfway") keep the last pair's answer on screen and show a small cyan "HALFWAY" label.
- g4: the last pair fades; a cyan question "HOW MANY?" with ten-finger tally icon.
- g5: a 20-slot strip filling with sun ticks to about 18 (no number on screen), key phrase "Most of them".
- g6: a side-by-side: left a coral "✕ NAMING" tile (from task 1), right a sun "✓ KNOWING" tile with a small grid of the 40 card backs. "less than two seconds" → a small cyan "< 2 s" label is allowed (narrated).
- g7: a gentle line: some tiles in the strip stay empty; cyan label "normal".
- g8: the key turns in a lock (as c5), the lock opens; key phrase "Give it the *key*".
- g9: **echo of frame 0**: headline "MEMORY *TEST*" returns with "PASSED" in sun under it (or a sun stamp), the fanned card stack and Lobe, eyes happy. Last 0.3 s fade (the chapter `tail` gives 1.3 s).

## Thumbnail (writer 1): `chapters/thumb1.js`
Look at `longform/long-gradual-change/chapters/thumb1.js` for the pattern; render with `node tools/render.cjs --still thumb1:0`. 1280×720 readability: on the right a grid of 9–12 paper cards with objects from the stream (e.g. owl, guitar, umbrella, teapot, cat, kite, clock, pineapple, boot; stream state only), one card in the middle bigger with a sun ring; huge text left "MEMORY *TEST*" (sun on TEST) and under it "40 PICTURES" (paper, Bricolage); Lobe peeking at the bottom left with wide eyes. Spoiler-free: no pairs, no states.
