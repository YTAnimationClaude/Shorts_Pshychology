# Idea Board

**This channel's board:** [Idea Board Lobe & Behold](https://claude.ai/artifact/S1GGvLjPdA89ZgwnWacQMF) — `https://claude.ai/artifact/S1GGvLjPdA89ZgwnWacQMF`

The owner keeps or drops video ideas there; automatic sessions make every kept idea and schedule it on YouTube with no review (owner's decision, 2026-12-05). How the jobs run: `ideas/AUTOMATION.md`. Sessions read and write the board with the `ArtifactData` tool (ToolSearch `select:ArtifactData`).

## The data
Collection `ideas`, one document per idea, id = the idea's **slug** (lowercase letters, digits and dashes).

| Field | Who writes it | Meaning |
|---|---|---|
| `title` | Claude | Working title, as it could appear on YouTube: the hook's claim (2026-12-12) and, in a try-it or a myth-or-real with a live test, the first instruction after it, word for word as spoken (learn, 2026-12-20: "Your brain will move the wrong finger. Cross your arms."); under 60 characters; never gives away the reveal |
| `summary` | Claude | **Required.** 2 to 4 plain sentences that explain the idea on their own: the effect or experiment, what the viewer sees or does, and the mechanism it ends on |
| `hook` | Claude | The first spoken line: a "Your brain…" claim, one short, concrete, surprising claim about what the viewer's brain does, 6 to 12 words, never the reveal (owner, 2026-12-12; `docs/SCRIPT_GUIDE.md`, "Hooks") |
| `reveal` | Claude | The payoff (the mechanism or the result), held to the last line |
| `why` | Claude | Why it can work, in one line, from the channel's data where there is some |
| `format` | Claude | `try-it`, `experiment`, `myth-or-real` or `why-you` (`docs/SCRIPT_GUIDE.md`) |
| `seconds` | Claude | Expected length |
| `length_test` | the learner | `"short"`: make this video 28–36 s, 70–90 spoken words (the length test, learn 2026-12-20; `docs/SCRIPT_GUIDE.md`, "Targets"); absent: the usual 35–50 s |
| `rank` | Claude | 1 = most promising; the board shows To review in this order, and the automatic keep (from 2026-12-12) takes the lowest |
| `added`, `added_by` | Claude | ISO time; the session that added it |
| `status` | see below | `new`, `kept`, `dropped`, `in_production`, `published` |
| `priority` | owner | `true` when starred (built first) |
| `note` | owner | Free text for Claude: an angle, a change, why it was dropped. **Read it before making the video.** |
| `note_at` | page | When the owner last saved `note` |
| `kept_by` | Claude | `"auto"` when the automation kept it (from 2026-12-12; the `check` job until 2026-12-17, the daily round since); absent when the owner did |
| `decided`, `updated` | page / Claude | ISO times |
| `error` | Claude | Anything the owner must read or decide, in plain words (shown on the card) |
| `episode` | Claude | The video folder, the same as the slug (`videos/<slug>/`) |
| `job`, `job_requested`, `worker`, `worker_started`, `heartbeat`, `progress`, `restarts`, `queue_failed`, `voice_take_started` | board / Claude | The automatic job and the session doing it (`ideas/AUTOMATION.md`) |
| `publish_at`, `publish_at_utc` | Claude | When it goes public: Central European time ("YYYY-MM-DD HH:MM") and the same instant in UTC; the board shows the idea under **Scheduled** until then |
| `youtube_id`, `video_url`, `yt_title`, `thumbnail_note` | Claude | The YouTube video, its title, and what the hub said if the custom thumbnail was refused |

**Status flow:** `new` → owner: Keep (the consent for the video's one ElevenLabs take and the yes to publish it) or Drop → `kept` → automatic: `in_production` (made, voiced, handed to the hub) → `published` (shown as Scheduled until `publish_at_utc`).
- Only the owner keeps, stars, drops or restores ideas, except the automatic keep from 2026-12-12 (owner, 2026-12-05; done by the daily round since 2026-12-17) and the learner (job `learn`; owner, 2026-12-17: "whatever they want full power"), which may keep, drop with a written reason (`dropped_by: "learn"`, `drop_reason`), restore, rewrite, re-rank or add ideas; and the daily round, which drops a build that failed twice or an idea a worker found cannot be made, always with the reason (`dropped_by: "round"`, `drop_reason`; `ideas/AUTOMATION.md`, round step 3), or puts a build whose runs failed back to `kept` once. Never delete documents.
- If a video cannot be made, write the reason in `error` and set the idea back to `kept` without `job`.
- **Every idea is new:** check the board (dropped included), the videos made and `ideas/youtube_uploads.sh` before adding ideas and again before making one.
