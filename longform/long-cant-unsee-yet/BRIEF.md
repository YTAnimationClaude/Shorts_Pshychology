# Brief: "Once You See This, You Can't Unsee It" (slug `long-cant-unsee-yet`)

For the people writing chapters. Read `longform/CLAUDE.md`, `longform/docs/AUTHORING.md`, the style reference `longform/video/chapters/c1_words.js`, and one chapter of video 4 (`longform/video4/chapters/c1_lag.js`: a test chapter with a still panel) first. All commands run from `longform/` with `LF_VIDEO=long-cant-unsee-yet` in front, e.g.
`LF_VIDEO=long-cant-unsee-yet node tools/render.cjs --sheet c1_blobs --every 2 --cols 6 --out /tmp/c1.png`.

Narration: `long-cant-unsee-yet/script.json` (built by `mkscript.py`; never edit either). Timing: `long-cant-unsee-yet/build/timing.json` (the free voice now; a different final voice will be swapped in later, so **every visual is timed from cues**: `cue('beat:word')`, `cue('beat')`, `ctx.beat(id).e`; never hard seconds from the chapter start). Hold beats (`bhold`, `borig`, `sws1`, `sws2`, `brk`, `deal`, `knock1`, `knock2`, `zhold`) are silent beats of fixed length: cue them by id. Print a chapter's beats with the command in `docs/AUTHORING.md` (replace `video/` with `long-cant-unsee-yet/`).

Keep it simple and robust; the CPU is shared with two other writers: render contact sheets with `--every 2` or `--every 3`, narrowed with `--from/--to` when iterating, and a few full-size stills. Do not run the full video render. Do not edit `engine/`, `tools/`, `script.json`, `mkscript.py`, `make_audio.py`, `audio/`, `chapters/lib/twotone.js`, `chapters/lib/sws_tracks.js`, or another writer's chapters. Do not run git. Never call any paid voice or service.

## The look

- `background(ctx)` first in every chapter (the default slow hue drift is fine). **During every viewer test** (a two-tone picture the viewer studies, the cards, the broken sentence, the sine-wave lines, the knocking), cover the stage with an opaque still panel (as `video4/chapters/c1_lag.js` / `video3/chapters/c1_paint.js` do with `still`), so no motes, grid or glows move: nothing moves except the stimulus.
- Brand colors keep their jobs: sun `#FFD23F` = the thing to look at; coral `#FF5A4E` = Lobe, "your brain", the false thing; cyan `#3DDCFF` = labels; mint only for "correct". Card red = coral `#FF5A4E`; card black = ink `#0A0F24`; card face paper `#F4F1EA`.
- The narrator is Lobe ("I", "me"): the coral brain with eyes (`Lobe()` in the kit). Lobe looks toward what is discussed, blinks, reacts with its eyes; Lobe is NOT on screen during the tests (it may peek small during the break in c3).
- Tag top-left per experiment: c1 `tag(ui, 'Experiment 1 / 5')` (picture B part only), c3 `'Experiment 2 / 5'`, c4 `'Experiment 3 / 5'`, c5 `'Experiment 4 / 5'` (broken sentence) then `'Experiment 5 / 5'` (the song). Hide tags during the tests themselves.
- Text ≥ 48 px; essentials inside x 96–1824, y 72–936; at most one key phrase plus three labels at once; never transcribe the narration (key words, numbers, objects only); a visual change every 2–4 s outside the tests; nothing dead for more than 4 s outside the tests and holds.
- **Flash safety:** at most 3 onsets per second for any element; no full-screen flashes; nothing large changing brightness suddenly. Every reveal of a two-tone picture is a cross-fade of at least 0.5 s (never a cut, never through white).
- No numbers, names or years on screen that the narration does not say. Allowed (narrated): "4%", "83%", "13%", "87%", "1950s", "Craig Mooney", "1 in 10", "1 week", "about half", "5 people", "5 months", "1981", "1949", "Jerome Bruner", "Leo Postman", "28", "about 30 ms", "4×", "1 in 10", "27 of 28", "1990", "Stanford", "about half", "3 of 120", "1975". No citations, journals or authors otherwise.
- Every chapter fades its own content out in the last 0.3 s.

## The two-tone pictures: `chapters/lib/twotone.js` (shared, read-only)

```js
import { drawTwoTone, drawColour, drawMix } from './lib/twotone.js';
// name 'A' = the elephant (the picture the video NEVER names until c6), 'B' = the teddy bear (solved in c1)
drawTwoTone(g, 'A', { x, y, size: 760 });          // ink/paper two-tone, square
drawColour(g, 'A', { x, y, size: 760 });           // the colour original, same framing
drawMix(g, 'B', { x, y, size: 760, mix });          // 0 = two-tone, 1 = colour; cross-fade, never via white
```
- Draw into a `canvas2d` layer inside `ctx.onFrame((t) => …)` (pure function of t). The first call for a name renders the 3D scene (about 4–5 s, once per page) and each size is cached; **always use size 760** (one cache; the thumbnail may use other sizes). 
- **Picture placement:** a square 760 × 760, its top-left at (x, y); put it on a card with a 6 px paper-shade rim and a soft shadow. Default spot: centred (x 580, y 140) during tests; beside text (x 1000, y 150) during the hook.
- **Picture A must look the same every time** (two-tone at c1 and c6, colour in c3): same size 760, same framing; no crop, no rotation beyond ±3°.
- In picture A (760 px square, relative to its top-left) the elephant's head and trunk are at the left: head about (130–300, 180–330), trunk running down about (95–170, 260–540); ear the vertical strip near x 300–360; body to the right, legs below to about y 600. Use this only in c6 (z7: a sun arrow toward the trunk).

## The sounds (made in code, `make_audio.py`)

- `ctx.sfx('clip:sws', at, { gain: 1 })` plays `audio/sws.wav` (2.0 s): the sentence "Where were you a year ago?" as three whistling sine tones. `chapters/lib/sws_tracks.js` exports `SWS = { dur, t: [...], f: [[F1...],[F2...],[F3...]], a: [[...],[...],[...]] }` (time s, frequency Hz, amplitude 0–1, every 10 ms) for drawing the three tones.
- `ctx.sfx('clip:knock', at, { gain: 1 })` plays `audio/knock.wav` (4.75 s): "Happy Birthday" knocked on a table, 12 knocks. Knock onsets in seconds from the clip start: `[0, 0.326, 0.435, 0.870, 1.304, 1.739, 2.609, 2.935, 3.043, 3.478, 3.913, 4.348]`; the syllables on them: `Hap py birth day to you Hap py birth day to you`.
- The music is silent during these beats (script `music: "silence"`). Put no other sfx within the clips' play time.

## Chapter specs

### c1_blobs (writer 1): cold open on picture A, then picture B solved. Frame 0 is the thumbnail moment.
- **Frame 0:** picture A two-tone (x 1000, y 150, on its card), headline left "WHAT IS *THIS*?" (sun on THIS, ~150 px), Lobe small at the lower left, squinting at the picture. No motion needed on frame 0 except Lobe's eyes.
- a1–a2: Lobe looks, squints; key phrase "Just *blobs*?" near a2. a3: a coral stamp "NOT YET" over the picture's corner at "Not yet"; then picture A **shrinks away and leaves** (it must not stay on screen into b1). "You won't be able to stop seeing it": a small eye icon or Lobe wide-eyed.
- b1: still panel fades in; tag "Experiment 1 / 5"; picture B two-tone appears centred (x 580, y 140) by a 0.5 s fade. bhold: nothing moves but a quiet thinkRing timer (small, far from the picture, e.g. right side x 1600) counting the hold; tag hidden during the hold.
- b2 "Here's the original": cross-fade B to colour (0.6 s, `drawMix`) starting at `cue('b2:original') - 0.1`; it stays colour through `borig`. b3 "And now, the same blobs again": cross-fade back to two-tone (0.6 s) at `cue('b3:blobs') - 0.2`; then hold the two-tone untouched through b4's pause.
- b4: label "TEDDY BEAR" (cyan, below or beside the picture, not on it) at "teddy bear". "Now try to see only blobs": nothing added to the picture.
- b5: key phrase "Not one *pixel* changed" (the picture stays); "your brain" moment: Lobe pops in beside the picture.
- b6: the picture moves aside; two bars: "BEFORE 4%" (coral) and "AFTER 83%" (sun), label "after one look at the original".
- b7: three quick icons appear in turn as named: an ear with sound waves ("ears"), a playing card ("a playing card"), a hand knocking on a table / a music note ("a song"); then a small two-tone thumbnail of picture A (size 760 drawn and scaled down with CSS transform on its card is fine) with a "?" at "first picture".

### c2_guess (writer 2): why. Diagrams, Lobe present.
- w1: "1950s" kicker, "CRAIG MOONEY" label, a card with picture B two-tone small (scaled card), and figures (`figure`) of two sizes: children and adults.
- w2: an eye (flat vector) receiving light and dark patches. Then a simple flat sphere on a floor with its cast shadow, shown in colour, then as two-tone: label the two edges "SHADOW EDGE" and "OBJECT EDGE", which look the same in two-tone.
- w3: two-way traffic: cyan arrows from eye up to Lobe ("SIGNALS"), coral arrows from Lobe back down ("GUESSES").
- w4: "RELAY STATION" box between an eye and a "VISUAL CORTEX" box; ten input lines into it: 1 from the eye (sun), 9 from the brain (coral); label "1 in 10 from the eyes".
- w5: a single neuron (flat cell with branches) and two spike trains (rows of ticks) "BEFORE" / "AFTER" that differ for the same blob picture. w5b: bars "BEFORE 13%" / "AFTER 87%" (label "objects, older study"), then a few brain-area nodes linking up with lines.
- w6: a calendar "1 week" and a half-filled circle "about half".
- w7: five figures "5 people"; a photo frame fading (memory) beside an eye that still sees picture B; "5 months+" calendar strip.
- w7b: a phone with a broken waveform → "repeated" clean waveform; a crowd of figures with one sun-highlighted.
- w8: an ear icon and "?" (bridge to sound).

### c3_whistles (writer 2): sine-wave speech + the break (picture A in colour, never named).
- e1: tag "Experiment 2 / 5"; a "player" panel: three tone lines drawn from `SWS` (x = time across ~1300 px, y = frequency, F1 sun, F2 coral, F3 cyan, thickness ∝ amplitude). Still panel during sws1/sws2.
- sws1: `ctx.sfx('clip:sws', cue('sws1') + 0.6)`; a playhead sweeps the lines in sync (2.0 s from `cue('sws1') + 0.6`), the lines drawing in behind it. e2: icons "birds? robot?" (small flat bird, small robot head) with "?"s.
- e3: the sentence "WHERE WERE YOU A YEAR AGO?" appears word by word on the narrated words (paper, sun on nothing; big). e4/sws2: the lines play again (`ctx.sfx('clip:sws', cue('sws2') + 0.6)`), the sentence stays under the lines, each word lighting sun as the playhead passes its share of the 2.0 s (evenly spaced is fine).
- e5: key phrase "The whistles *talk*". e6: small speaker/phone and headphones icons with "varies". e7: "1981"; two groups of figures: "TOLD NOTHING" → "whistles, bleeps" / "TOLD: IT'S SPEECH" → "words". e8: the lines again, static, label "same sound". e8b: a music note and lyric lines being corrected.
- e9 + brk (the twist, keep it innocent): "a short break": Lobe stretches/yawns; then **picture A in colour** (`drawColour`, size 760) appears as a calm postcard (rounded card, tilt at most 3°, centred), visible from `cue('brk') - 0.4` to the end of `brk` (about 4.5 s), Lobe small at the side looking at it happily. **No text, no label, no word anywhere near it.** It fades out in the last 0.3 s of the chapter.

### c4_cards (writer 3): the trick cards.
- k1: tag "Experiment 3 / 5"; a deck, five face-down cards fanned. k2: still panel fades in, the fan leaves.
- deal: five cards appear one at a time in the same place (centre, card 300 × 420, radius 22, paper face): starting `cue('deal') + 0.1`, each visible 0.72 s, a 0.18 s gap between (each appears by a 0.06 s scale-up from 96%, no slide); then nothing. Cards in order: **9 of clubs (black), 3 of hearts (red), 6 of SPADES in RED (coral), 8 of diamonds (red), 2 of spades (black)**. Draw real pip layouts (corner index + suit, standard pip positions) with flat suit shapes (heart, diamond, spade, club) in SVG or canvas; no logos. Card onsets ≤ 1.2 per second.
- k3: five face-down slots, the third outlined sun with a "?" and a small thinkRing.
- k4: "a six of hearts" → a red 6♥ small left; "a six of spades" → a black 6♠ small right; "Here it is again" → the real card (red 6♠) big in the middle.
- k5: label "RED SIX OF SPADES"; coral stamp "NOT IN ANY DECK" (or similar, short). k6: Lobe, approving eyes.
- k7: "1949", names "JEROME BRUNER" and "LEO POSTMAN" (cyan labels), "28" figures (small pawns in rows), a dark viewing box with a shutter opening longer and longer (1/100 s growing).
- k8: two bars: "NORMAL about 30 ms" and "TRICK 4×" (four times as long); then "1 in 10 still missed at 1 s".
- k9: "27 of 28" with figures; a purple six of spades (purple `#9B6BD6` is fine for this one card) labelled "purple?". k9b: a figure with a big "?" speech bubble.
- k10: two piles: "MIXED" (trick cards slower, coral) vs "SORTED"; key phrase "Expectation gets there *first*". k11: Lobe looking at a figure with a thought bubble (bridge).

### c5_knock (writer 3): the broken sentence and the knocked song.
- r1: tag "Experiment 4 / 5"; still panel; the sentence "YOU CAN READ THIS NOW" (Bricolage, paper, ~120 px, two lines OK) **degraded**: draw it to a canvas, erase about half of it with large soft-edged blobs (deterministic `ctx.rng`), and add a few short stray strokes, so it is hard to read cold. It stays exactly the same through r1–r3 (the point: same marks).
- r2: when the narrator says the words, the clean sentence appears small below (cyan, 56 px) for about 2 s, then leaves. r3: the degraded one alone again; key phrase "Same *marks*".
- r4: tag "Experiment 5 / 5"; a flat table edge and a flat fist/knuckle; still panel during knock1/knock2.
- knock1: `ctx.sfx('clip:knock', cue('knock1') + 0.3)`; the fist taps down on each onset (fast down 0.05 s, up 0.15 s) with a small ring on the table per knock. Nothing else.
- r5: "?" marks. r6: "HAPPY BIRTHDAY" headline at its words.
- knock2: `ctx.sfx('clip:knock', cue('knock2') + 0.3)`; same tapping, and the syllables "HAP PY BIRTH DAY TO YOU / HAP PY BIRTH DAY TO YOU" pop in sun above the table, one per knock, in sync.
- r7: key phrase "Now it's *obvious*". r8: "Stanford 1990": tappers (figures with fists) and listeners (figures with ear marks); "expected: about half" vs "3 of 120" (sun). r9: key phrase "The curse of *knowledge*"; a tapper with a music-note thought bubble, a listener hearing only knocks. r9b: "1975"; a history card with four possible endings, one marked; stamp "OBVIOUS!" (coral); label "HINDSIGHT BIAS". r10: three small icons (a blob, three tone lines, a red card) flowing into Lobe.

### c6_unsee (writer 1): the ending: picture A returns.
- z1: Lobe; an eye and an ear feeding into Lobe, plus a "memory" shelf (books/boxes) feeding in: "builds it". z2: a dark street with a figure recognised; a noisy room with one word bubble clear. z3: key phrase "You can't *unsee* it". z3b: the three earlier things (blob, lines, knocks) and an arrow to Lobe: "the new part was in you".
- z4: still panel; picture A two-tone returns at exactly the frame-0 framing (x 1000, y 150? or centred x 580, y 140: pick centred) by a 0.6 s fade at "first picture"; zhold: nothing moves.
- z5: label "ELEPHANT" at "elephant" (beside, not on, the picture). z6: a small colour inset of picture A (the postcard from the break, scaled, tilted the same) appears beside the two-tone at "in color", then leaves. Text "one look" may appear.
- z7: a sun arrow pointing at the trunk (from the left, not covering it) at "trunk", gone by z8.
- z8: only the two-tone picture A, and at the end the headline "WHAT IS *THIS*?" may return briefly, echoing frame 0. Last 0.3 s fade.

## Thumbnail (writer 1): `chapters/thumb1.js`
See `longform/video4/chapters/thumb1.js` (and how video 4 rendered it with `--still thumb1:0 --free`). 1280 × 720 readability: picture A two-tone big on the right on its card; huge text left "CAN YOU *SEE* IT?" (or "WHAT IS *THIS*?"); Lobe wide-eyed or squinting at it. Never shows the elephant in colour or names it.
