# Learner log (Lobe & Behold)

One dated section per run of the `learn` job (`ideas/AUTOMATION.md`; it keeps the name of the `optimize` job it replaced on 2026-12-17). Newest at the bottom.

## 2026-12-18 (first run)

**Data.** GitHub Actions has refused every hub run since 2026-12-17 20:17 UTC ("recent account payments have failed or your spending limit needs to be increased"), so `ideas/youtube_uploads.sh` failed. Used the last successful uploads run (2026-12-17 18:39 UTC) as the snapshot, `research/metrics/2026-12-17.tsv`, and the 115 earlier uploads runs still in the Actions logs for views at the same age, `research/metrics/2026-12-17-views-by-age.tsv` (new tool: `ideas/metrics_history.py`). Public counts only: no retention, swipe-away, impressions or click-through (they need the YouTube Analytics scope, which the owner would add when reconnecting the channel in the hub).

**The shape of the channel.** 49 Shorts public by the snapshot, 40 of them 1.5 days or older. No Short has passed about 1,420 views: each either gets YouTube's test audience (about 1,000 to 1,400, almost all of it within 24 hours, then flat) or is cut off early (under 600, often under 250). So the useful question is what gets the test audience at all.
- Top (all near the ceiling): count-the-bounces 1,416, motion-induced-blindness 1,370, pinna-rings-rotate 1,320, blind-spot 1,262, first-night-effect 1,255, troxler-fading 1,212, stroop 1,210. Fastest so far: shepard-tone 945 in 6 hours, dominant-eye-test 1,131 in 22 hours.
- Bottom: think-alone-shock 34, anchoring-rigged-wheel 49, deja-vu-layout 58, count-the-fs 62, ten-percent-brain-myth 121, music-chills 128, broken-escalator 192, cute-aggression 195, choice-blindness-jam 238, sonic-chips 243, lost-wallets-money 256.

**What the data say (every Short 1.5 days or older):**
| Format | n | Median views | Under 600 |
|---|---|---|---|
| try-it | 19 | 1,066 | 1 (count-the-fs) |
| why-you | 8 | 898 | 3 (all 3 made since 2026-12-12) |
| myth-or-real | 4 | 737 | 2 |
| experiment | 9 | 256 | 7 |
Confidence: high that try-it beats experiment (19 vs 9, almost no overlap); medium on why-you (early five all reached 734 to 1,255, the last five all under 250 including the 2 younger than 1.5 days); low on myth-or-real (4). Within the "other" formats, the ones the viewer could do live did well: experiments self-tickle 1,030 and rubber-hand 1,107 (the other 7 experiments 34 to 596); myths with a live test, multitasking 1,056 and memory span 957, against 10 percent 121 and goldfish 516.
- Earlier changes: the "Your brain…" hook rule (2026-12-12) shows no gain: Shorts from 2026-12-12 on have a median of 839 against 1,070 before, but that is mostly the mix (more experiments and why-you among them); within try-it, 1,028 after against 1,211 before (n=11 and 8). Kept, as the owner's own rule. "Aggressive hooks" (2026-12-16): too new to judge.
- Slots: 14:00 and 22:00 medians lower (n=4 each, confounded with format): not enough to act on. Length: no effect within try-it (42 to 55 s).
- Likes per 100 views are about 1 everywhere (mirror-face 2.2 the best); too thin to rank on.

**The owner's points** (all of them, first run; `ideas/FEEDBACK_LOG.md`): one board note (goldfish, 2026-12-09, "The hook should be actually the title!!") became a rule; the chat rules of 2026-12-12, 12-16 and 12-17 were already written down.

**The agents' record.** No build failed or was restarted; no card has an `error`. The round of 2026-12-18 started no builds because the uploads list failed (Actions billing), correctly; the buffer holds Shorts on YouTube up to 2026-12-21 14:00 CET. A build finishing while Actions is blocked would have waited 90 minutes for nothing.

**Changes made:**
1. The format mix (`CLAUDE.md` "What a video is"; `docs/SCRIPT_GUIDE.md` "The four formats"): two uploads in three are try-it, in the order try-it, try-it, other; the other alternates why-you and myth-or-real; an experiment only when the viewer runs it live. Replaces the strict rotation. Plus "a live test in every Short" where the topic allows.
2. The title is the spoken hook word for word (owner's note), in `CLAUDE.md` and `docs/SCRIPT_GUIDE.md` (and the old title patterns "Why you ___", "The ___ experiment" removed).
3. `ideas/AUTOMATION.md`: refill's five areas now give about two thirds try-it ideas and drop "classic experiments shown as they happened"; refill's ranking and the automatic keep follow the mix; the round does not re-rank over a learner's ranking younger than 3 days; build step 8 closes at once (slot kept, `upload_note`) when Actions is blocked by billing; the round names the billing block first in its summary; learn step 2 uses the last good uploads run and `ideas/metrics_history.py`.
4. `ideas/youtube_uploads.sh` prints GitHub's reason when a run is refused (e.g. billing).
5. The board: all 83 `new` ideas re-ranked in the mix's order (try-it, try-it, other), visual and body illusions first, others with a live test next (tip-of-the-tongue, scrambled words, thousands-of-pictures, 30 fps, moon illusion ...), experiments without a live test last. None dropped.

**Next run should check:** whether Actions billing was fixed and the held videos went up; whether try-its keep getting the test audience and whether the "other" videos with a live test do better than those without; the aggressive-hooks videos (2026-12-16 on) at 2 days and older, try-it against try-it; the 14:00 and 22:00 slots with more data; whether titles now equal the hook; whether any Short breaks past about 1,400 (then study what it did differently).

## 2026-12-20

**Data.** GitHub Actions works again: `ideas/youtube_uploads.sh` ran at 02:25 UTC. Snapshot `research/metrics/2026-12-20.tsv` (58 public Shorts, 15 scheduled), views at the same age `research/metrics/2026-12-20-views-by-age.tsv` (`ideas/metrics_history.py`). Still public counts only (no retention, swipe-away, impressions or click-through: the owner would add the YouTube Analytics scope when reconnecting the channel).

**The shape is unchanged.** Still no Short above about 1,420 views (count-the-bounces 1,416): each gets YouTube's test audience (about 900 to 1,400, almost all within 24 hours) or is cut off early. Top since the last run: dominant-eye-test 1,152, shepard-tone 1,019, smile-feel-happier 992, aristotle-illusion 982, hand-twist-wrong-finger 938 (1 day old), more-than-five-senses 913 (9 hours). Bottom: upside-down-glasses 7, deja-vu-layout 67, swearing-ice-water 97, liking-gap 124, train-window-moving 164 (1 hour), peripheral-drift-wheels 174, funny-bone-pinky 293. Likes are about 1 per 100 views (wake-before-alarm 2.5, nose-blind 3.0 the best); comments 0 to 5. Not enough to rank on.

**What the data say (Shorts 1.5 days or older unless noted):**
| Since 2026-12-12 | n | Median views | 600 or more |
|---|---|---|---|
| try-it | 17 | about 1,000 | 14 |
| myth-or-real with a live test (all time) | 4 | 975 | 4 (multitasking 1,056, memory span 957, pen in the teeth 992, touch your nose 913) |
| myth-or-real without one (all time) | 3 | 434 | 0 (10 percent 121, left-right 434, goldfish 529) |
| why-you | 9 | 195 | 1 (wake-before-alarm 895) |
| experiment | 7 | 238 | 1 (rubber hand 1,107, which the viewer can feel) |
Before 2026-12-12 why-you was 5 of 5 over 700, so the collapse is new (it began with the "Your brain…" hooks and 5 uploads a day on the same day, so the cause cannot be separated); experiments were weak from the start. Confidence: high that why-you and experiments without a live test now miss the test audience; medium that myth-or-real with a live test matches try-it (n=4, all 4 in the band).
- **Titles.** Try-its titled with what to do ("Stare at the white dot. The yellow dots vanish", "Count how often the white shapes bounce"): 16 Shorts, median about 1,080, none under 828. Try-its titled with the "Your brain/eyes…" claim alone: 13, median 938, 4 under 600 (count-the-fs 62, peripheral-drift 174, kohnstamm 552, head-shake 582). In the same weeks (12-12 to 12-15) instruction titles 1,044 (n=7, lowest 828) against claim titles 938 (n=4, one at 62). Medium-low confidence (small n, dates overlap with the 5-a-day change), but one direction throughout; the change keeps the owner's claim first.
- Try-it views at the same age fell from a median of 1,209 at 72 hours (to 2026-12-11, n=9) to about 1,024 (since, n=11): the test audience per Short is about 15 percent smaller since 5 uploads a day and the claim-only hooks began (2026-12-12). Not separable; daily total views are higher with 5 a day.
- "Aggressive hooks" (2026-12-16): try-its since then 552 to 1,152, like the week before; no visible gain or loss. Hedges ("can", "may", "probably") made no visible difference.
- Slots: try-it medians 18:00 1,163 (n=6), 22:00 1,085, 02:00 1,078, 10:00 1,044, 14:00 1,000 (pulled down by kohnstamm): no change.
- Length: every Short so far 41 to 55 s; nothing to compare. Replays count as Short views, and nothing has broken the ceiling in 58 tries, so length is the one untested lever.
- Long videos on the same channel show 0 to 104 views (`longform/`, its own learner); noted, not acted on here.

**The owner's points.** No new owner note, feedback, keep or drop on the board since 2026-12-18 (the only note is still the goldfish one, "The hook should be actually the title!!"); no chat rule for Shorts since then (the 2026-12-18 one moved the learner to every 2 days and is in force). Sharpened the goldfish rule: the title is still the spoken hook word for word, now the claim plus the first instruction (`ideas/FEEDBACK_LOG.md`).

**The agents' record.** No build failed, restarted or left an `error` since 2026-12-18; 8 builds on 2026-12-19 and 5 started 2026-12-20 02:25. All slots to 2026-12-23 02:00 hold a video. Every custom thumbnail since the start is refused (the channel is not phone-verified); that needs the owner, not the agents. The round's summary started a why-you build (stubbed-toe-rub) this morning under the old mix; it is left to finish.

**Changes made:**
1. **The mix** (`CLAUDE.md` "What a video is"; `docs/SCRIPT_GUIDE.md` "The four formats"; `ideas/AUTOMATION.md` check step 4, refill steps 3 and 4, build step 3): three in four try-it; the fourth a myth-or-real answered by a live test in the video, or a why-you or experiment rebuilt as a live test (then built as try-it); why-you and experiment without a live test are not made (a build of one closes as "cannot be made"). Replaces the 2026-12-18 two-in-three mix.
2. **Claim, then the action** (`CLAUDE.md` hook bullet; `docs/SCRIPT_GUIDE.md` "Hooks", "Titles and post texts"; `ideas/AUTOMATION.md` build steps 3 and 6, refill step 3; `ideas/IDEA_BOARD.md` `title`): in a try-it or a myth with a live test, the second spoken line is the first instruction (2 to 6 words) and the title is both lines word for word, under 60 characters.
3. **Length test** (`CLAUDE.md` length bullet; `docs/SCRIPT_GUIDE.md` "Targets"; `ideas/IDEA_BOARD.md` `length_test`; `tools/check.py` checks 70–90 words when `"length_test": "short"`; self-test passed): cards marked `length_test: "short"` (every other try-it, 10 marked) are made at 28–36 s.
4. **The board:** 14 experiment cards without a live test dropped (`dropped_by: "learn"`, reason written); thousands-of-pictures and hand-map-stubby rebuilt as try-it; all 56 waiting ideas re-ranked: 22 try-its with the one myth that has a live test (photographic-memory-check) at rank 4, then the 33 why-you and myth cards without a live test (kept, ranked last, `why` says so); claim-plus-action titles written on the top 10. With 56 waiting, refill (at 50 or fewer) comes within about two days and writes the new mix.

**Next run should check:** the short Shorts (`length_test` in `script.json`) against the normal ones at the same age: views at 24 and 72 hours and likes per 100 views; if a short one passes 1,420, study it; the claim-plus-action titles against claim-only titles in try-it; photographic-memory-check and any new myth with a live test; whether refill wrote about three in four try-its; whether the dropped formats should come back (only with new evidence, e.g. retention data).
