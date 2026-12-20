# Brief: "Memory Test: Your Mind Can Hold About Four Things" (slug `long-working-memory`)

Written by the build session, which also wrote every chapter (no chapter-writer subagents since 2026-12-19). All commands run from `longform/` with `LF_VIDEO=long-working-memory`.

## The video in one paragraph
Lobe (the narrator) proves to the viewer that their short-term memory holds about four things, and that the popular "seven" is what you get with two tricks (chunking and the inner voice). Warm-up (the open loop): three letters K F R, count backwards by threes from 389 for 18 s, recall: most people get it. Test 1: digit span, strings of 5, 7 and 9 digits, one per second. Test 2: twelve letters badly grouped (FB IDN AU SAC IA) vs the same letters grouped (FBI DNA USA CIA): four chunks; then the runner SF (230+ hours, 7 to 79 digits; letters stayed ordinary). Test 3: colored squares (change detection) at 2, 4, 6 and 8 squares; the real experiment and the about-four estimate (3 to 5 chunks). Test 4: the inner voice: rhyming letters B G V P T D vs F K Y W R Q, then H M X L S J while saying "the, the, the"; the loop; short vs long words. Ending: two more counting rounds (R K T from 572, F T K from 461), the second is harder for many people; Peterson & Peterson (about 1 in 10 at 18 s), Keppel & Underwood (the first round barely forgets: interference, not time); brain training as a myth-check; the last frame repeats frame 0.

## The look
- `background(ctx)` first; ink stage, paper type; sun = the thing to look at and the true answer; coral = Lobe, warnings, the wrong/old thing; cyan = labels; mint only for "correct/easier".
- Viewer holds (`lets1-3`, `count1-3`, `dig5/7/9`, `ltr1-2`, `sq2-8`, `bg6`, `fk6`, `th6`) sit on a calm still panel (no motes), with only the stimulus, a progress bar or pips, and at most one small label.
- Shared pieces in `chapters/lib/wm.js`: letter tiles, the four "places" (dashed cyan slots), the counting panel (start number, −3, OUT LOUD, an 18 s bar), the frame-0 picture (7, K, a cyan square, CAT in four places; a coral 9 tipping out).
- Text ≥ 48 px; essentials inside x 96–1824, y 72–936; numbers on screen only those narrated: 4, 7, 7 ± 2, 6 TO 8, 3 TO 5, 5/7/9 DIGITS, the digit strings, 12 LETTERS, 4 SECONDS, 18 SECONDS, 389/572/461, −3, 230+ HOURS, 79, 3:49.2 (and 3 4 9 2), 0.1 SECONDS, 0.5 SECONDS, 2/4/6/8 SQUARES (axis 1-8), ABOUT 1 IN 10, 6 LETTERS. Names on screen only when narrated (GEORGE MILLER, S F). No citations, years or journals on screen.

## Flash safety
- Digits: one pop-in per second (0.12 s fade in, 0.12 s fade out), small card.
- Squares: per trial one onset (memory, 0.5 s), one offset, one onset (test) 1.0 s later; 0.08 s ramps; 110 px squares; the only coral square in a trial is small; never more than 2 luminance changes per second.
- The "the, the, the" bubble pulses in scale (±4 %, 1.5 Hz), not in brightness.
- No full-screen flashes anywhere.

## Every "you will see X" claim
- Squares trial 1: the left square changes cyan → orange; trial 2: no change; trial 3: the top-right square changes coral → blue; trial 4: the bottom-right square changes blue → coral. Checked on stills.
- The thumbnail (`chapters/thumb1.js`): "MEMORY TEST: ONLY 4 FIT" over the four filled places and a coral 9 tipping out; backed in the first 15 s (h1).

## After the paid take (2026-12-20)
`tools/tts.py --engine elevenlabs` (free, cached) must be followed by `python3 fix_voice.py` (venv python) and `python3 fix_timing.py`:
beat ids w1..w5 triggered tts.py's DRM word-list cutting, and e3/e4 had no silence between them, so the answers
"K, F, R" and "R, K, T" came right after the question with the recall pause after them. fix_voice.py moves each answer
after its silence (track length unchanged); fix_timing.py re-times w1-w5 and e4 from the paid alignment. Lesson for
the next video: never name beats w1, w2, ... (reserved for word lists in longform/tools/tts.py).
