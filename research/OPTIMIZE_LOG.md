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
