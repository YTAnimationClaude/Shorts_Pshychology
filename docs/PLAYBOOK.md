# Worker playbook — how a session makes a Lobe & Behold video

This is the method that produced the pilot (`videos/motion-induced-blindness/`), which the owner approved on 2026-12-05 as the quality bar: *"this video was great… this was perfect"*. Follow it and you will produce the same standard. `CLAUDE.md` holds the rules; this page holds the order of work, what "done" means at each stage, and the mistakes already made once.

## The reference

Before your first video, study the pilot: `script.json` (beats, pauses, caption modes), `scene.js` (how cues, the kit and the loop are used), `sources.md`, `post.md`, and the branch `review/motion-induced-blindness` (the approved video, thumbnail, both contact sheets and the QA report). `./short draft motion-induced-blindness` rebuilds it with the free voice in about 6 minutes if you want to watch the pipeline run.

## Stage 0 — container

A cloud session runs `.claude/hooks/session-start.sh`, which runs `tools/setup.sh` when needed. Every `./short` command also sets itself up if the tools are missing. Check with:

```
./short selftest          # about a minute; must end with "selftest passed"
```

## Stage 1 — from a one-line topic to an approved-quality draft (free voice)

Input: a slug and a one-line topic (from the idea board or the owner).

1. `./short new <slug> "<topic>"`.
2. **Pick the format** (`try-it`, `experiment`, `myth-or-real`, `why-you`), different from the previous upload. Look at the last folders in `videos/` to see what came before.
3. **Sources first.** Check the finding in `research/04-policy-and-accuracy.md` (B6: shaky classics; B7: robust demos). Find the original paper and one replication, review or second study. Verify each citation with a web search (PubMed or the publisher page: authors, year, journal, volume, pages, DOI) and fill `sources.md`, one row per claim, writing what you actually checked. `./short sources <slug>` resolves every DOI and prints the paper's real authors, year, title, journal and pages: compare them with what you wrote. Use a web search for anything it cannot resolve and to read what the study found. A claim you cannot source does not go in the script.
4. **Script** (`script.json`, `docs/SCRIPT_GUIDE.md`): 100–135 words. Write the hook line and the last line first and make sure the last leads back into the first. Put `"captions": "quiet"` on beats where the viewer must keep their eyes on a stimulus, `"captions": "off"` where a headline shows the same words, and a `hold` beat where the viewer needs silent time.
5. **Post texts** (`post.md`): title (no emojis, under 60 characters), description with sources and the disclaimer, hashtags, tags, pinned comment.
6. `./short check <slug>` until there are no errors.
7. **Storyboard before code.** Write, as comments at the top of `scene.js`, one line per phase: what is on screen, which beat it belongs to, where it sits (use the zones in `docs/STYLE.md`). The pilot's phases: test → reveal → name + citation → eyes vs brain → the idea → the line → loop.
8. **Scene** (`scene.js`, `docs/SCENE_API.md`). Build it phase by phase and run `./short preview <slug>` after each one (seconds, no audio needed). Look at the sheet every time.
9. `./short draft <slug>` (about 6 minutes). Then do the **self-review** below. Fix and re-run until it is clean.
10. `./short thumb <slug>`, look at `out/thumb.png`.
11. `./short share <slug>` puts the draft, thumbnail, contact sheets and QA report on `review/<slug>`. Send `out/draft.mp4` to the owner (as a download attachment; the owner is usually on a phone) with two or three sentences: what the video does, anything you are unsure about. Commit and push the video folder to `main`.

**Done when:** `./short check` and the draft QA report have no errors, you have looked at both contact sheets and the thumbnail, and the owner has the draft.

## Stage 2 — revision

The owner's feedback is specific; change exactly what was asked, keep everything else. Re-run `./short draft`, redo the self-review, share and send again. If feedback sets a new rule for all videos ("no emojis in titles"), write it into `CLAUDE.md` (owner's standing rules), the relevant doc and, where it can be checked mechanically, `tools/check.py`, in the same commit.

## Stage 3 — final voice (credits)

Only after the owner approves the draft **and** says yes to the credits.

1. `./short cost <slug>` → tell the owner the number (about 700 credits per Short) and wait for the yes.
2. `./short final <slug> --owner-approved "<their words, quoted>"` (about 12 minutes). It refuses unverified citations. Paid audio is cached; re-running with an unchanged script costs nothing.
3. Self-review again: the final voice reads at a different pace, and every visual re-times itself from the narration. Check the dense sheet for crowded or empty beats.
4. `./short thumb <slug>`, `./short kit <slug>` (writes `post.json`, `thumbnail.jpg`, `out/publish-kit.md`), `./short share <slug>`.
5. Send `out/final.mp4` and the thumbnail to the owner. Commit and push (`post.json` stays `"approved": false`).

**Done when:** final QA has no errors, the kit exists, the owner has the final video.

## Stage 4 — publish (only on the owner's "publish")

The publishing hub (`publish/README.md`) uploads and schedules. A session's only job is the hand-off:

```
./short publish <slug> --owner-approved "<their words>" --publish-at "YYYY-MM-DD HH:MM"     # add --dry-run to rehearse
```

`publish_at` is Central European time and comes from the owner or the idea board's posting slot; never guess it. The command stages the video on `media/<slug>`, sets `"approved": true`, and pushes; the hub does the rest and writes `published.json`. Tell the owner the pinned comment still has to be posted and pinned by hand (text in `out/publish-kit.md`).

## Self-review (do this after every render, before anyone sees it)

Open `out/qa-<name>.png` and `out/qa-<name>-dense.png` and read `out/qa-<name>.json`.

Picture
- Frame 0 shows the stimulus or scene and a short text hook. Nothing fades in from black.
- Nothing important outside the stage (x 70–1010, y 290–1200); captions around y 1300; nothing that matters below y 1400.
- No arrow, label or caption covers the thing the viewer must look at. (The pilot's first arrow crossed one of the yellow dots.)
- A headline and the captions never show the same words at once: set that beat's captions to `off`. (Happened twice in the pilot.)
- Small elements are big enough on a phone: a stimulus shrunk below about 45 % of the frame width reads as a thumbnail.
- No references on screen: no citation chip, authors, journal or year (owner, 2026-12-06).
- Lobe is looking at whatever the narration is about.
- The last frame equals the first (`loop_seam_diff` under about 3).
- `frame_flashes_at` is empty.

Sound (you cannot hear it; the report is your ears)
- `transcript_match` 1.0, or every listed difference explained. A real mismatch means a mispronounced word: reword it or add a `tts` respelling. (Kokoro slurred "brain's edit"; the line became "brain's version of it".)
- `lufs` −14 ± 1.5, `true_peak_db` ≤ −1.
- `audio_balance`: music and effects 15–25 dB under the voice; music in silent holds about 10–14 dB under.
- `overall_wpm` 150–185.

Words
- Every factual sentence has a row in `sources.md`, and no row says "from memory".
- The description cites the DOIs and carries the disclaimer; the title has no emoji; there is a pinned comment.

## What to tell the owner, and what not to hide

Say plainly what you could not check. For the pilot that was: whether the illusion works on a phone screen, how the voice and synthesised music sound to a human ear, and (at first) two citations written from memory. The owner then knew exactly what to look at. Never present measured-only audio as "sounds good".

## Lessons already paid for

Rendering
- CSS `filter: blur()`, `backdrop-filter` and full-frame blend modes cut capture speed by about 5×. Use radial gradients. Film grain is added by ffmpeg, not CSS.
- Several pages in one Chromium share a compositor and do not render in parallel; `render.cjs` starts one browser process per worker.
- Heavy grain or a low CRF triples the file size. The encoder is capped at 12 Mbps; a 50 s Short is about 30 MB.
- Mux with `apad` so the audio reaches the last video frame; otherwise the tail is trimmed and the loop jumps.
- Scenes must be deterministic. A GSAP entrance that depends on another tween's end state can flash for one frame when a worker seeks into the middle; QA scans every frame for that.

Audio
- Phone speakers reproduce almost nothing under 150 Hz: a music bed whose level is set by a sub-bass drone is inaudible on phones.
- Broadband sweeps sound much louder than tones at the same peak; each effect is normalised to its own level in `tools/sfx.py`.
- Envelope followers computed per block need per-block coefficients (a wrong constant made the ducking 64× too slow).
- ElevenLabs character timings are loose at word edges: beats are cut at the quietest point between words, never at the midpoint.
- Final-voice narration is slower than the Kokoro draft (the pilot grew from 47 s to 50 s). Leave headroom under the 59 s cap.

Environment
- Kokoro needs Python 3.10–3.12; the container's default is 3.13, so everything Python runs from `.venv`.
- espeak-ng (Kokoro's fallback pronouncer) cannot handle a data path longer than 160 characters. In a deep checkout it prints a misleading "phontab" line and exits with no traceback. `tools/kokoro_env.py` copies the data to a short path when needed; import it before `kokoro` in any new tool. This was found by testing from a fresh clone in a deep directory: **test setup changes from a fresh clone with empty caches, not in the container you built them in.**
- Kokoro needs spaCy's `en_core_web_sm`; it is pinned in `requirements.txt` so nothing is fetched in the middle of a render. Setup and `./short selftest` fail loudly if the voice cannot speak.
- `requirements.lock` is the exact set of versions the pilot was made with. Setup installs it first.
- Hugging Face downloads need `HF_HUB_DISABLE_XET=1` (set by the tools).
- The environment's network list is short: `doi.org` and `api.crossref.org` are allowed (added 2026-12-05 for citation checks); PubMed's API and most publisher sites are not, so use web search for abstracts. Web search has a per-turn budget shared with subagents, so verify citations early, not last.
- `www.youtube.com/@handle` is reachable and returns 404 for a free handle.
- Do not write into another agent's scratch files: give each subagent its own directory.

Process
- Research subagents (Opus 5.5, high effort) write their report to a file and return a short summary; they never call ElevenLabs.
- Commit and push after each stage. Another session may push to `main` at the same time (the publishing hub does): `git pull --rebase` and continue.
- Never edit `publish/` or `.github/workflows/` from a production session; they belong to the publishing hub.
