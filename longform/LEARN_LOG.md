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
