# Brief: "Test Your Brain: Your First Answer Will Be Wrong" (slug `long-logic-traps`)

For the people writing chapters. Read first: `longform/CLAUDE.md`, `longform/docs/AUTHORING.md`, the style reference `longform/video/chapters/c1_words.js`, and one chapter of video 4 (`longform/video4/chapters/c2_delay.js`, a diagram chapter). All commands run from `longform/` with `LF_VIDEO=long-logic-traps` in front, e.g.
`LF_VIDEO=long-logic-traps node tools/render.cjs --sheet c1_look --every 2 --cols 6 --out /tmp/c1.png` (and `--still c1_look:m4` for one full-size frame). Do not run git, do not edit `engine/`, `tools/`, `script.json`, `mkscript.py`, `sources.md` or other writers' chapters. Never call ElevenLabs or any paid service.

Narration: `long-logic-traps/script.json` (built by `mkscript.py`). Timing: `long-logic-traps/build/timing.json` (print a chapter's beats with the command in AUTHORING.md, with `video/` replaced by `long-logic-traps/`). The timing is the free voice; the final voice is swapped in later, so **every visual is timed from cues** (`cue('beat:word')`, `cue('beat')`, `ctx.beat(id).e`), never from hard seconds. Hold beats (`think1` … `think7`) are silent thinking pauses of fixed length: cue them by id (`cue('think2')`, `ctx.beat('think2').e`).

**Time is short (the video publishes in a few hours).** Hand back clean chapters in about 60 minutes. Keep things simple and robust; do not over-build. Render only contact sheets (`--every 2` or `--every 3`, narrowed with `--from/--to`) and a few stills: the 4-core CPU is shared with two other writers.

## The look

- `background(ctx)` first in every chapter (the default slow hue drift is fine). Content fades out in the chapter's last 0.3 s.
- The narrator is Lobe ("I", "me"): the coral brain with eyes (`Lobe()` in the kit). Lobe appears in the hook, the explanations and the bridges, small and to the side, looking at what is discussed, blinking, reacting (squint while "thinking", surprise at reveals).
- Brand colors keep their jobs: **sun `#FFD23F`** = the thing to look at (the selected card, the key number); **coral `#FF5A4E`** = Lobe, "your brain", the wrong/fast answer, "WRONG"; **cyan `#3DDCFF`** = labels and names; **mint `#35E0A1`** = correct/true only ("YES", ticks, the right answer). Paper `#F4F1EA` for cards and text.
- Puzzles live on **paper cards** (`card()` in the kit, or `puzzleCard()` from `chapters/lib/cards.js` for the playing-card style cards). Dark ink text on paper cards (`#0A0F24`), Bricolage uppercase (`t-display`) for card words, Inter (`t-body`) for sentences.
- Each puzzle has a tag top-left: `tag(ui, 'Puzzle 1 / 7')` (c1 m1), `'Puzzle 2 / 7'` (c2), `'Puzzle 3 / 7'` (c3), `'Puzzle 4 / 7'` (c4 b1), `'Puzzle 5 / 7'` (c4 b8), `'Puzzle 6 / 7'` (c5), `'Puzzle 7 / 7'` (c6).
- **Thinking pauses** (`think1`…`think7`, also from the question's last words): the puzzle stays fully readable; a `thinkRing` (sun, r 54) runs from `cue('thinkN')` to `ctx.beat('thinkN').e`, placed where it overlaps nothing (e.g. bottom right near (1700, 880)), with the small label "ANSWER OUT LOUD" (Inter 48, mute/paper) next to it for think1, and nothing for the others. No answer, no hint, no Lobe reaction that gives the answer away during a pause.
- People are `figure()` pawns (never faces). No logos, brands or real products: "BEER" and "COLA" are words on cards plus simple flat glasses (amber with a white foam top / dark brown with bubbles), no labels.
- Safe area: essentials inside x 96–1824, y 72–936. Text at least 48 px. At most one key phrase plus three labels on screen. A visual change every 2–4 s; nothing dead for more than 4 s except the thinking pauses (where only the ring moves; that is deliberate).
- Never transcribe the narration; show its key words, numbers and objects. **Every number on screen must match the narration exactly** (listed per chapter below). No authors, years, journals or citations on screen (the narration names no researcher; it says "the classic version", "in one study").
- No flashing: nothing blinks more than 3 times a second; no full-screen flashes; reveals are pop-ins or quick wipes.
- **Never give away the four-card answer before c6.** In c2 the right pair is never shown or hinted (no marks on E and 7, no "E + 7").

## Shared component: `chapters/lib/cards.js` (written, use it as is)

`puzzleCard(parent, { x, y, w = 250, h = 350, text, size = 170, color = ink, fill = paper })` → a paper card with a big centred face; `node.markIn(tl, at)` / `node.markOut(tl, at)` draws / removes a sun ring around the card (= "selected"); `flipTo(tl, node, at, text, { color, size, dur = 0.5 })` flips the card (scaleX 1 → 0 → 1) and changes the face at the edge-on moment. **The four cards** (c2, c6, thumb1) are always: w 250, h 350, centres x = 540, 820, 1100, 1380, y = 560, faces `E`, `K`, `4`, `7` in ink, size 170. A face-down card ("back") is the same card with fill `#2A3468` (line) and a small sun "?" (size 120) — make it with `puzzleCard(..., { fill: '#2A3468', text: '?', color: '#FFD23F', size: 120 })` or by `flipTo(..., '?', { color: C.sun })` on a card whose body you recolour.

## Chapter specs

### c1_look (writer A): hook + Jack, Anne and George. Frame 0 is the video's first impression.
- **Frame 0 complete (no entrance animation at t = 0):** headline "YOUR FIRST ANSWER WILL BE _WRONG_" (coral on WRONG), size ~130, top area (y ~210); below it, the three pawns of puzzle 1 already standing (small, dim 60%), and Lobe small at the right (x ~1650, y ~760) squinting at them.
- h2: "NOT A FLAW. *FAST.*" or a key phrase "Your brain is *fast*" at "fast"; then "*7* PUZZLES" with seven small paper cards dealt in a row (numbered 1–7 in ink), then "ANSWER OUT LOUD" (label) on "loud". Headline leaves before m1.
- m1 (tag 'Puzzle 1 / 7'): three pawns (`figure`, size ~200) at x 480, 960, 1440, y ~560, cyan name labels below (JACK, ANNE, GEORGE, y ~720). On "looking" a sun arrow from Jack's head to Anne's, then (second sentence) from Anne to George.
- m2: small badges above the heads: Jack "MARRIED" (paper pill with a small ring icon), George "NOT MARRIED"; Anne gets a big "?" (sun) on m3/m4 later.
- m3: question card at the top (y ~170): "Is a MARRIED person looking at an UNMARRIED person?" (Inter 52), and three answer chips at y ~880: YES · NO · CAN'T TELL (paper pills). think1: thinkRing + "ANSWER OUT LOUD".
- m4: the CAN'T TELL chip turns coral, small label "MOST PEOPLE" above it; Anne's "?" pulses once.
- m5 "Try both": the row duplicates into two rows (top y ~360, bottom y ~700, pawns size ~150); in the top row Anne's badge "MARRIED", in the bottom row "NOT MARRIED". Chips leave.
- m6: top row: the Anne → George arrow lights mint, "YES" (mint) at the right end. m7: bottom row: the Jack → Anne arrow lights mint, "YES". m8: a mint stamp "YES, EITHER WAY" in the middle; key phrase "Try *both*".
- m9: rows leave; Lobe centre-left; two cards: "FAST ANSWER" (sun, pops up by itself on "shows up") and "CHECK IT" (paper, with a small weight icon, on "effort"); on "don't check" the check card dims/crosses out (coral).

### c2_cards (writer A): the four cards. The open loop: NO answer here.
- w1 (tag 'Puzzle 2 / 7'): key phrase "*Remember* this one" (on "remember"); Lobe looks at where the cards will come.
- w2: the four cards dealt in from the top (stagger 0.15) on "Four cards". On "letter on one side" a small demo card (left, x ~250, scale 0.6) flips: letter side "A" → number side "3" and back (a demo only; never one of E K 4 7). Then E, K, four, seven each pulse as named.
- w3: rule banner at the top (y ~180, paper card w ~1500 h ~140): "IF A *VOWEL* IS ON ONE SIDE → AN *EVEN* NUMBER IS ON THE OTHER" (size ~56, sun on VOWEL and EVEN; one or two lines).
- w4: question label under the cards (y ~860): "WHICH CARDS MUST YOU TURN OVER?" (Inter 52). think2: thinkRing.
- w5: key phrase "Lock it *in*" + a small flat padlock icon closing.
- w6: the cards shrink and move up (y ~380, scale 0.6); below, two answer rows as horizontal bars: row 1 cards "E + 4" (mini cards) with a bar labelled "ALMOST HALF"; row 2 "E" alone with a shorter bar "ABOUT A THIRD". (Bars in paper; no % numbers: the narration says only "almost half" and "about a third".)
- w7: row 3: two face-down mini cards "? + ?" with a tiny sun bar "4 IN 100".
- w8: row 1 gets the coral stamp "BIGGEST CROWD" then the word "WRONG" (coral) on "wrong".
- w9: the rows leave; the four cards come back big and **flip face-down** one by one (to the "?" backs) and stay as a neat row; label "REMEMBER YOUR CARDS" (cyan) and a small "ANSWER: AT THE END" (paper). Tension music: a slow push-in (camera drift) is fine.
- w10: the cards slide off to the left; Lobe centre-right, key phrase "What do you *test*?".

### c3_rule (writer B): the secret rule (2-4-6).
- r1 (tag 'Puzzle 3 / 7'): a sealed paper envelope "SECRET RULE" with Lobe beside it; three number tiles (paper squares ~170 px, Bricolage ink digits) "2 4 6" with a mint tick and label "FOLLOWS MY RULE".
- r2: three empty dashed tiles "_ _ _" with the label "YOUR TEST?"; think3: thinkRing.
- r3: tiles fill with "10 12 14", then "1 3 5"; a coral thought bubble near Lobe: "UP BY 2?"
- r4: "10 12 14" ✓ (mint) and "8 10 12" ✓ stack up as a list on the right; a small confidence meter (sun) rising with each yes.
- r5: the envelope opens: card "ANY 3 NUMBERS THAT GO UP" (sun on GO UP); ticks for "1 2 3" and "5 50 500".
- r6: two test rows: "1 2 3" → ✓ YES (your "up by 2" said no: shows the guess was wrong), "6 4 2" → ✗ NO (coral). Key phrase "Test what could *fail*".
- r7: 29 pawns in a grid (e.g. 10 × 3 minus one; small), 6 of them light up sun; labels "29 PEOPLE", "6 FIRST TRY". Exactly 29 and 6.
- r8: a column of ticks ✓ ✓ ✓ grows, then "WRONG" (coral) stamp on "Wrong".
- r9: a two-circle diagram: big circle "GOING UP" (cyan label) containing a small circle "UP BY 2" (coral); sample triples as dots: tests inside the small circle all say YES (mint), so you never see the big circle; a dot outside the small but inside the big one ("1 2 3") reveals it. Labels: "LOOK FOR *YES*" and "SENSIBLE… UNTIL THE RULE IS BIGGER".
- r10: two question cards: "DOES MY IDEA WORK?" (fades to dim) and "HOW COULD IT *FAIL*?" (sun, stays); at "four cards" the four face-down "?" cards slide in small at the bottom.

### c4_story (writer B): Sam the baker (conjunction) + roses (belief bias).
- b1 (tag 'Puzzle 4 / 7'): a night scene card: a pawn "SAM" (cyan label) under a flat starry sky with one meteor streak (slow, single, no flashing); labels appear as named: "34", "STAR MAPS", "METEOR SHOWERS".
- b2: two option cards side by side: "A: SAM IS A BAKER" and "B: SAM IS A BAKER WHO OWNS A TELESCOPE" (Bricolage ink on paper; a tiny flat telescope icon on B). think4: thinkRing.
- b3: card B glows (sun ring), label "FEELS RIGHT" (coral).
- b4: Euler diagram: big circle "ALL BAKERS" (cyan label), inside it a small circle "BAKERS WITH A TELESCOPE"; key phrase "B can't beat *A*".
- b5: "THE CLASSIC VERSION" (cyan kicker); a pawn "LINDA"; two small cards "BANK TELLER" and "BANK TELLER + FEMINIST" (the second word exactly "FEMINIST"); then a bar or dot field "85%" with the label "OF 142 STUDENTS" on the second card. Only those numbers.
- b6: a question card "HOW LIKELY?" gets crossed out (coral) and replaced by "HOW WELL DOES IT FIT?" (coral).
- b7: "OUT OF 100 PEOPLE LIKE SAM": a 10 × 10 grid of small pawns/dots; a group lights cyan ("BAKERS"), a smaller group inside lights sun ("+ TELESCOPE"); label "FAR FEWER FALL FOR IT".
- b8 (tag 'Puzzle 5 / 7'): a paper argument card, three lines: "ALL FLOWERS NEED WATER." / "ROSES NEED WATER." / "SO, ROSES ARE FLOWERS." (lines appear as spoken), then "VALID?" (sun). think5: thinkRing.
- b9: stamp "MOST SAY: VALID" (coral). The card slides left.
- b10: a second card on the right, same layout: "ALL INSECTS NEED AIR." / "MICE NEED AIR." / "SO, MICE ARE INSECTS." then "BROKEN" (coral) stamp; then (on "Needing water") an Euler sketch: big circle "NEEDS WATER" with two separate small circles inside, "FLOWERS" and "ROSES"? — no: draw "FLOWERS" inside it and a "ROSES" circle also inside "NEEDS WATER" with a "?" where it meets FLOWERS: the premises don't put roses inside flowers.
- b11: two bars: "BELIEVABLE" → "ABOUT 7 IN 10" (tall) and "UNBELIEVABLE" → "ABOUT 1 IN 10" (short), title "BROKEN ARGUMENTS ACCEPTED". Key phrase "Judging the *conclusion*".
- b12: recap of three traps as three icons lighting in turn: "STOPPED AT A GAP", "TESTED WHAT FITS", "TRUSTED WHAT SOUNDS RIGHT"; Lobe surprised on "almost everyone".

### c5_spam (writer C): the spam filter.
- s1 (tag 'Puzzle 6 / 7'): a 10 × 10 grid of small flat envelopes (paper); one is coral ("SPAM"); label "1 IN 100".
- s2: a filter (a flat funnel or shield, cyan) with two labels: "CATCHES 90% OF SPAM" and "FLAGS 9% OF NORMAL MAIL" (the second on "by mistake").
- s3: one big envelope with a small red-coral flag on it; label "FLAGGED. SPAM?" think6: thinkRing.
- s4: "90%?" big in coral, small label "MOST PEOPLE'S GUESS".
- s5: "ABOUT 9%" in sun replaces it (on "nine percent"); then on "thousand" a grid of 1,000 tiny envelopes (canvas, e.g. 40 × 25, ~26 × 18 px each) fills the stage; label "1,000 EMAILS".
- s6: 10 envelopes turn coral ("10 SPAM"), 9 of them get a flag ("9 CAUGHT").
- s7: the other envelopes are "990 NORMAL"; 89 of them (chosen with `ctx.rng`) get a flag ("89 FLAGGED") — the flags appear in a quick wave, not a blink.
- s8: all flagged envelopes fly into one pile on the right (98: 9 coral + 89 paper); label "9 OF 98" and "UNDER 1 IN 10".
- s9: "90%" (big, sun) grabbed by Lobe's eye-line while "1 IN 100" fades; key phrase "Base rate *neglect*".
- s10: two bars: "PERCENTAGES" → "ABOUT 4%" and "COUNTS" → "ABOUT 24%", with "× 6" between (on "six times").
- s11: "%" symbol vs a row of counted envelopes (1 2 3 …); then at "cards" the four face-down "?" cards slide in (bridge).

### c6_bar (writer C): Lobe's bar, the twist, the ending.
- x1 (tag 'Puzzle 7 / 7'): a flat bar: a counter (wood brown is not in the palette; use ink3/line shades with a paper top edge), Lobe behind the counter (coral blob, eyes), a chalkboard sign at the top: "RULE: IF *BEER* → OVER 18".
- x2: four `puzzleCard`s at the standard positions (x 540, 820, 1100, 1380, y 560): faces "BEER" (size ~74, with a small flat amber glass above the word), "COLA" (dark glass), "25", "16" (size 170), dealt on "Four customers", pulsing as named.
- x3: label "WHOSE CARD MUST YOU CHECK?" under the cards. think7: thinkRing.
- x4: BEER and 16 get the sun mark ring (`markIn`); COLA and 25 dim to 45% with small labels "CAN'T BREAK IT".
- x5: label "ABOUT 3 IN 4 GET IT RIGHT" (mint 3 IN 4).
- **x6 "Now watch the cards" (the twist):** the bar scene (counter, Lobe, chalkboard) fades away; from about `cue('x6:cards') + 0.25`, the four cards flip one by one (stagger 0.3) with `flipTo`: BEER → "E", COLA → "K", 25 → "4", 16 → "7" (ink, size 170). The marks stay on the first and last card (now E and 7). Undim all four.
- x7: the rule banner of c2 returns at the top: "IF A *VOWEL* IS ON ONE SIDE → AN *EVEN* NUMBER IS ON THE OTHER"; small cyan labels under the cards: "= BEER" under E, "= 16" under 7.
- x8: the 4 card flips to show a consonant on its back ("K"-style: use "B"), label "BREAKS NOTHING", then flips back to 4.
- x9: two small bars: "LETTERS: 4 IN 100" (short) vs "BAR: IN SECONDS" (a stopwatch icon, mint).
- x10: Lobe centre; two idea cards: "RULES ABOUT WHO'S ALLOWED" (with a flat ID-card icon) and "FAMILIAR SITUATIONS"; key phrase "Not a logic *machine*" on "logic machine".
- x11: key phrase "How could this be *wrong*?" (finale).
- **x12 ending (echo of frame 0):** the four cards E K 4 7 in the standard row (marks on E and 7, sun), the headline at the top: "YOUR FIRST ANSWER WAS _WRONG_" on "first answer was wrong", replaced on "second" by "LOOK HOW FAST YOUR *SECOND* ONE WAS" (or keep it to one line: "YOUR SECOND ONE WASN'T"); Lobe small at the right, pleased eyes. Last 0.3 s fade.

## Thumbnail (writer A): `chapters/thumb1.js`
Like `longform/video4/chapters/thumb2.js`. A single still at t = 0 (render with `--still thumb1:0`), readable at 320 × 180: the four cards E K 4 7 big (no marks, no hint of the answer), a short headline "ONLY *4 IN 100* GET THIS" (Bricolage, ~150 px; the number comes from the narration), Lobe at the right, squinting at the cards. Check how video 4's `thumb*.js` are built and registered (they are chapters not in `script.json`; look at `tools/render.cjs` for how `--still thumbN:0` finds them).
