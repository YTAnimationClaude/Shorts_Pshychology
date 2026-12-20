# Brief: "Can You Read This? Your Brain Will Get It Wrong" (slug `long-reading-blindness`)

Chapters written by the build session itself (no chapter writers since 2026-12-19). Read with: `longform/CLAUDE.md`, `longform/docs/AUTHORING.md`. All commands from `longform/` with `LF_VIDEO=long-reading-blindness`. Narration: `script.json` (built by `mkscript.py`). Every visual is timed from cues.

## The video in one paragraph
Six reading tests on the viewer: three triangle signs with a doubled word ("Paris in the the spring"), counting every T in a 55-word passage (33 T's, 12 in "the"), the jumbled "Cambridge" paragraph and the same with first letters swapped, a fixation test (read the last word of a line while looking at a dot), three garden-path sentences ("The old man the boat", "The horse raced past the barn fell", "While Anna dressed the baby played in the crib" + "Did Anna dress the baby?"), and a background test: in the few minutes after the signs, the on-screen text hides six mistakes (the open loop, revealed in c6). Mechanism: eyes jump and skip short words, the brain previews the next word, codes letters loosely, commits to a parse early and keeps a "good-enough" meaning. Lobe is the narrator ("I").

## The look
- `background(ctx, { fixed: 0 })` first in every chapter. During every viewer test (hold beats `r1 r2 q1 u1 u2 v1 v2 e1 e2 e3`), an opaque still panel (`stillPanel`, `lib/parts.js`) covers the stage; only the test text (and in c2 a quiet countdown ring) is shown. No Lobe, no tag, no key phrase during a test.
- Colors keep their jobs: sun = the thing to look at (the signs, the fixation dot, highlighted letters), coral = Lobe, "your brain", errors and misses, cyan = labels. Mint only for "correct".
- Test text: signs in Bricolage (ink on sun triangles); passages in Inter 600 on paper cards (ink text) at ≥ 52 px; single test lines (c4) Inter 48–52 px paper on ink.
- Tags top-left: 'Test 1 / 6' (c1 signs), 'Test 2 / 6' (c2), 'Test 3 / 6' (c3), 'Test 4 / 6' (c4), 'Test 5 / 6' (c5), 'Test 6 / 6' (c6), hidden during the tests.
- Safe area x 96–1824, y 72–936; text ≥ 48 px; no overlaps; a visual change every 2–4 s outside tests; nothing flashes (no element changes brightness more than 3 times per second; highlights fade in over ≥ 0.2 s; the c4 window demo moves in gaze jumps at most 3 per second).
- No numbers on screen that the narration does not say; names only when narrated (Alice Healy, Keith Rayner, George McConkie, Lyn Frazier, Fernanda Ferreira). Years only when narrated (2003, 2016). No journals, no citations.
- Policy: no reading-level score, no "test your reading speed", no mention of reading difficulties or disorders.

## The six hidden mistakes (`lib/errors.js`, the open loop)
Shown as normal headlines, never pointed at, each on screen ≥ 3 s, each doubled word starting a new line (the classic layout). **No other doubled or missing word anywhere in c1–c2** (no doubled-word examples as text in h5–t7: the study is drawn with blank word blocks).
1. E1 (c1, h5 "about half the time"): `THEY MISSED IT / ABOUT HALF THE / THE TIME`
2. E2 (c1, h6 "It reads what it expects"): `YOUR BRAIN READS WHAT IT / IT EXPECTS`
3. E3 (c2, t1): `COUNT EVERY T IN / IN THIS TEXT` (hidden before the passage appears at q1)
4. E4 (c2, t4 "the more common a word was"): `LETTERS SLIP BY IN A / A COMMON WORD`
5. E6 (c2, t5 "They jump"): `YOUR EYES JUMP ACROSS PAGE` (missing THE)
6. E5 (c2, t5 "from the corner of your eye"): `PICKED UP OUT OF / OF THE CORNER OF YOUR EYE`
c6 s2 replays them in the narration's order (E1, E2, E3, E4, E6, E5) with the same text and size, the doubled pair turning coral, the missing THE inserted in sun.

## Chapter specs (short)
- **c1_signs:** frame 0 complete: still panel, headline `CAN YOU *READ* THIS?` (y 150), three sun triangle signs (`lib/parts.js` `signs`). h2: each sign pulses as it is read. h3: the doubled words turn coral one sign at a time; the second copies pulse on "start of a line". h4: Lobe, big "6" + "MISTAKES", five "doubled" chips + one "missing" chip, "KEEP COUNT" tally, "AT THE END" (cyan). h5: 51 pawns ("51 STUDENTS"), a sentence of blank word blocks with two small sun blocks side by side, half-pie "SMALL WORD" vs mostly-full "BIG WORD", E1; gaze dots landing on both small blocks. h6: E2; "5 MORE TESTS".
- **c2_tees:** t1 tag + E3 + "20 SECONDS". q1: passage card (`PASSAGE`) + countdown ring. t2–t3: every T turns sun, the 12 in "the" coral; "33". t4: "ALICE HEALY"; E4; a rising word-frequency chart. t5: E6, a line of word blocks with fixation dots and saccade arcs (skipping a small block), "7–9 LETTERS", "¼ SECOND"; E5. t6: two strips of blocks, a THE block fitting / not fitting, both skipped: "SKIPPED EITHER WAY". t7: Lobe, a big word split into letters "?", the paragraph card teaser.
- **c3_jumble:** u1 jumbled paragraph (`JUMBLE_MID`), u2 first-letter version (`JUMBLE_START`), both on paper cards. j2: email icon, "2003", "CAMBRIDGE STUDY?". j4: "NO STUDY" stamp. j5: "KEITH RAYNER"; three bars with example words (PROBELM / PROBLME / RPOBLEM) "ABOUT A TENTH", "ABOUT A QUARTER", "OVER A THIRD". j6: letter tiles of READING loose, first and last pinned; the short unjumbled words in the paragraph light cyan. j7: Lobe, yellow dot.
- **c4_window:** v1–v2 one line of text with a sun fixation dot; w3 sharp zone bracket "SHARP" and blurred rest. w4: names, moving-window demo (real window over x-ed text, gaze jumps ≤ 3/s). w5: window widening, "15" right, "4" left. w6: "ENGLISH →" / "HEBREW ←" mirrored windows (blocks, no Hebrew text). w7: page + phone. w8: "2016", "2× OR 3×?" crossed, scale SPEED vs UNDERSTANDING, "SKIMMING". w9: Lobe.
- **c5_garden:** e1 `THE OLD MAN THE BOAT.`; g2 brackets ("A PERSON?", then "OLD PEOPLE" + "CREW"). e2 `THE HORSE RACED PAST THE BARN FELL.`; g4 ghost "(THAT WAS)", winding path, key phrase. g5 names, fixation dots with a regression arc. e3 `WHILE ANNA DRESSED THE BABY PLAYED IN THE CRIB.` + `DID ANNA DRESS THE BABY?`; g7 a sun comma after DRESSED. g8 name, key phrase "Good-*enough* reading". g9 Lobe.
- **c6_six:** s1 Lobe, "6", "?". s2 replay of the six. s3 four chips. s4 a slow letter-by-letter bar vs a fast one; checks with one coral. s5 frame 0 again (headline + signs), held to the end; last 0.3 s fade.

## Thumbnail (`chapters/thumb1.js`)
The three signs large (or two signs + Lobe), headline "CAN YOU READ THIS?"; no reveal (doubled words not marked).
