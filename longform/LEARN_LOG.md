# Long-form learner log

One dated section per run of the `learn` job (`AUTOMATION.md`, every 2 days): the best and worst long videos with their numbers, what was found and how sure, every change and the file it is in, and what the next run should check. Newest last.

## 2026-12-18 (first run)

**Data.** Four long videos, all made by hand before the automatic pipeline; no automatic long video exists yet (`long_ideas` was empty; the first refill runs alongside this learn). `ideas/youtube_uploads.sh` could not run (GitHub Actions refused for billing since 2026-12-17 20:17 UTC), so the numbers are the latest STATS per video from the hub's past uploads-run logs (`ideas/metrics_history.py --cache`), 2026-12-16 to 2026-12-17. Snapshot: `research/metrics/2026-12-18.tsv`.

| Video | Released (CET) | Length | Age | Views | 24 h | 72 h | Likes | Comments |
|---|---|---|---|---|---|---|---|---|
| This Video Will Read Your Mind | Thu 12:05 | 10:36 | 7.2 d | 104 | 8 | 68 | 0 | 1 |
| This Video Will Plant a False Memory in Your Brain | Wed 12:45 | 9:49 | 6.7 d | 0 | 0 | 0 | 0 | 0 |
| This Video Will Make You See Colors That Aren't There | Fri 00:57 | 11:27 | 6.7 d | 0 | 0 | 0 | 0 | 0 |
| You're Seeing the Past Right Now. I Can Prove It | Fri 19:00 | 9:40 | 6.0 d | 0 | 0 | 0 | 0 | 0 |

The channel's Shorts in the same week: about 1,000 to 1,400 views each.

**Findings (confidence: low; 1 video against 3, no retention or click-through data).**
- The Shorts audience does not carry over to long videos by itself.
- The only long video with views has a title that is a common search phrase ("read your mind"); its views grew over days 1 to 4 and then stopped, the shape of search traffic, not of notifications. `research/04` already said search carries a new channel's long videos.
- Exactly 0 views on three public videos for a week is unusual even for a new channel (normally a few views come from subscribers or the owner's own checks). It may be a restriction YouTube applied; the hub cannot see it. Raised to the owner.
- Each long video costs about 8,000 ElevenLabs credits; at 2 a day that is about 16,000 a day for videos that, so far, get almost no views. Raised to the owner; cadence kept, since the owner set it the day before (2026-12-17) knowing the numbers.

**The agents.** The first round (2026-12-18) read the hub's failure as a timeout. While GitHub refuses the hub for billing, builds would pay for takes that cannot be uploaded and the round would keep starting more (passed slots stop counting as supply).

**Changes.**
- `longform/tools/hub_blocked.sh` (new, read-only): prints `BLOCKED: <GitHub's words>` when the latest hub run was refused for billing; run once now: BLOCKED.
- `AUTOMATION.md`: round step 1 runs it and puts the owner line first in `last_summary`; round step 5 starts no new builds while blocked; build step 8 checks it before the paid take and, if blocked, pauses the topic back to `new` without paying (branch kept, resumed later); build step 13 does not wait 90 minutes when the hub is refused for billing.
- `longform/CLAUDE.md`, "What a long-form video is": titles built on phrases people search, the searched phrase first; refill step 4 ranks such topics up.
- `longform/CLAUDE.md`, "Lessons from the learner": the two lessons above.

**Next learn should check.**
- Whether billing is fixed and the automatic videos uploaded; re-slotted ones (`needs_new_slot`).
- The first automatic long videos' views at 24 h and 72 h against the four above, and whether searched-phrase titles beat the others.
- If the first four automatic long videos are also under 50 views at 72 hours, cut to one long video a day (keep 20:00) to stop spending about 8,000 credits a day on unwatched videos, and say so in `last_summary`.
- Whether the owner found a restriction on the three 0-view videos.

## 2026-12-20 (second run)

**Data.** `ideas/youtube_uploads.sh` ran (the hub works again; `hub_blocked.sh` said OK in today's round). Eight long videos, the first four made by the automatic pipeline. Snapshot: `research/metrics/2026-12-20.tsv`.

| Video | Made | Released (CET) | Area | Age | Views | Likes | Comments |
|---|---|---|---|---|---|---|---|
| This Video Will Read Your Mind | hand | Thu 10 Dec 12:05 | decisions | 10.0 d | 105 (8 at 24 h, 68 at 72 h) | 0 | 1 |
| Your Body Won't Let You Do This. Try It | auto | Fri 18 Dec 20:00 | body | 41 h | 8 | 0 | 0 |
| How Big Is a Billion? You Can't Imagine It. I'll Prove It | auto | Sat 19 Dec 20:00 | decisions | 17 h | 5 | 0 | 0 |
| This Video Will Make You See Colors That Aren't There | hand | Fri 11 Dec 00:57 | perception | 9.5 d | 4 | 0 | 0 |
| Attention Test: This Video Changes While You Watch | auto | Sat 19 Dec 08:00 | attention | 29 h | 0 | 0 | 0 |
| Find the Odd One Out. Your Eyes Will Miss It | auto | Sun 20 Dec 08:00 | attention | 5 h | 0 | 0 | 0 |
| This Video Will Plant a False Memory in Your Brain | hand | Wed 9 Dec 12:45 | memory | 11.0 d | 0 | 0 | 0 |
| You're Seeing the Past Right Now. I Can Prove It | hand | Fri 11 Dec 19:00 | time/perception | 8.7 d | 0 | 0 | 0 |

Top: Read Your Mind (searched phrase, the only one past 10 views). Bottom: false memory, seeing the past, gradual change, odd one out (0). Shorts in the same days: about 1,000 each, a few to several thousand.

**Findings (confidence: low; 8 videos, 4 of them under 2 days old, public counts only).**
- Long videos still get almost no views; the automatic ones are not ahead of the hand-made ones. Nothing yet separates titles, areas or lengths.
- 20:00 releases 8 and 5 views, 08:00 releases 0 and 0 (two each: a hint, not proof; 20:00 CET is 14:00 in New York, the 08:00 slot is 02:00 there).
- Two hand-made videos are still at exactly 0 after 9 to 11 days, and two automatic ones are at 0; the owner has not answered the request to check for a restriction.

**The agents.**
- 8 automatic builds so far: 4 published (all on time, one paid take each, 3,150 to 3,500 credits by the balance), 4 stopped by build step 6 after two gate rounds, every point small and fixed on the branch afterwards (unhedged lines about the viewer's own result: picture memory, logic traps, can't unsee; scope of a number on the thumbnail and pinned comment: logic traps; details stronger than the source: can't unsee, logic traps; a picture contradicting the narration: make you itch). Half of the builds' Opus hours produced nothing.
- No billing block, no missed slot, no Kokoro fallback since the last learn.
- The credit estimate in build step 8 (about 8,000 per take) was twice the real cost.

**Changes.**
- Cadence: one long video a day at 20:00 CET (`AUTOMATION.md` intro, round step 5: 2 slots in 48 h, at most 2 builds per round and 4 in production; build step 11: 20:00 only; "What blocks publishing"; `longform/CLAUDE.md` intro and lessons). The four builds the round started today read the old rule and take 20 Dec 20:00, 21 Dec 08:00 and 20:00, 22 Dec 08:00; from then on 20:00 only.
- Gate (`AUTOMATION.md` build step 6): up to three rounds with the same reviewer (SendMessage, still one subagent); a video stops only for a failure that cannot be fixed or one left after round three. New self-check before the gate (end of build step 5) for the five kinds of points that stopped builds.
- `learn_note` topic field (`AUTOMATION.md`, topic fields and build step 0): the learner's instruction for a topic; build step 0 reads it; a topic put back after a failed gate goes straight to the gate after its open fixes.
- Topics: long-logic-traps, long-picture-memory, long-cant-unsee-yet, long-make-you-itch put back from `failed` to `new` at ranks 0.1 to 0.4 (nearly made: script, chapters, free voice, thumbnail on their branches), each with a `learn_note`; make-you-itch's y6 fix is still open on its branch and is named in its note.
- Build step 8: real credit cost (3,150 to 3,500 per take).

**Next learn should check.**
- 72-hour views of the four automatic videos and the next ones; back to two a day (08:00 included) if any long video reaches 100 views within 72 hours.
- Whether the four restored topics passed the gate and published, and how many gate rounds they needed.
- 20:00 vs 08:00 once there are more of each; searched-phrase titles vs the rest.
- Whether the owner answered about the 0-view videos.
