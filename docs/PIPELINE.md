# Pipeline — from a one-line topic to a finished Short

Everything runs from the repository root with `./short <stage>`. No stage needs a person; the three owner checkpoints (approve the free-voice draft, approve ElevenLabs credits, say "publish") happen in chat between stages. The order of work and the self-review are in `docs/PLAYBOOK.md`.

## 0. Setup (automatic)

In a Claude cloud session the SessionStart hook (`.claude/hooks/session-start.sh`) runs `tools/setup.sh` whenever the toolchain is missing or its manifests changed, and every `./short` command sets itself up if needed. To check a container:

```
./short selftest      # about a minute; ends with "selftest passed"
```

`tools/setup.sh` creates `.venv` (Python 3.12; Kokoro does not install on 3.13), installs Kokoro, Whisper and the audio libraries, runs `npm install` (GSAP) and warms the Kokoro and Whisper model caches. It needs `ffmpeg`, Node 20+, and Playwright with Chromium (pre-installed in Claude cloud sessions). Hugging Face downloads use plain HTTPS (`HF_HUB_DISABLE_XET=1`, set by the tools). A cold install downloads several GB and takes a few minutes.

## 1. Topic → sources

```
./short new <slug> "<one-line topic>"
```

Scaffolds `videos/<slug>/` with `script.json`, `scene.js`, `sources.md`, `post.md`. Then:

1. Pick the format (`try-it`, `experiment`, `myth-or-real`, `why-you`); not the same as the previous upload.
2. Check the finding's status in `research/04-policy-and-accuracy.md` (B6 table of shaky "facts", B7 list of robust demos).
3. Fill `sources.md` first (`docs/FACTCHECK.md`): the claims you will make, each with a citation and DOI. If you cannot source a claim, it does not go in the script.

## 2. Script

Write `script.json` following `docs/SCRIPT_GUIDE.md`, and `post.md` (title, description with sources, hashtags, tags, pinned comment). Then:

```
./short check <slug>
```

Fix every ERROR. Read the warnings.

## 3. Scene

Write `scene.js` with the kit (`docs/SCENE_API.md`). Iterate quickly without audio:

```
./short preview <slug>            # stills at every beat -> videos/<slug>/build/preview.png
./short preview <slug> 0,3.5,12   # stills at chosen times
```

Look at the sheet. Check: frame 0 has the hook; nothing important outside the safe zone; no reference is on screen; the last frame matches the first.

## 4. Free-voice draft

```
./short draft <slug>
```

Runs `check` → Kokoro narration (`build/voice.wav`, `build/timing.json`) → 30 fps render → mix (voice + synthesised SFX + music bed, −14 LUFS) → `out/draft.mp4` → QA (`out/qa-draft.json`, `out/qa-draft.png`, `out/qa-draft-dense.png`). About 6 minutes on 4 CPU cores.

Review before sending it to anyone: open the contact sheet, read the QA report (the Whisper transcript diff is the "listen to it" check: any word listed there was mispronounced or mis-timed; fix with a `tts` respelling on that beat). Send `out/draft.mp4` to the owner and wait for approval or changes.

## 5. Final render

After the owner approves the draft **and** says yes to the ElevenLabs credits (quote the estimate from `./short cost <slug>`; about 1 credit per character, ~700 per Short):

```
./short final <slug> --owner-approved "<the owner's yes, quoted>"
```

ElevenLabs narration with character-level timestamps → 60 fps render → mix → `out/final.mp4` → QA (about 12 minutes). Because every visual is timed from narration cues, the new voice re-times the whole video automatically; still check the QA sheet, since a slower or faster read can crowd a beat.

`./short final <slug> --free-voice` makes the same 60 fps render with Kokoro (used for the pilot; spends nothing).

## 6. Thumbnail and publish kit

```
./short thumb <slug>          # out/thumb.png, 1080x1920
./short kit <slug>            # videos/<slug>/post.json + thumbnail.jpg (for the hub), out/publish-kit.md (for people)
```

`post.json` is generated from `post.md` (edit `post.md`, then re-run `kit`). It is written with `"approved": false` and no `publish_at`; `kit` never approves and never invents a posting time. `python3 publish/publish.py check` shows how the hub reads it.

## 7. Share for review

```
./short share <slug>          # branch review/<slug>: video (final, else draft), thumbnail, both QA sheets, QA report, kit, paid narration
```

Also send the MP4 to the owner as a download attachment. Commit and push the video folder to `main`.

## 8. Publish (only on the owner's "publish")

```
./short publish <slug> --owner-approved "<their words>" --publish-at "YYYY-MM-DD HH:MM" --dry-run    # rehearse
./short publish <slug> --owner-approved "<their words>" --publish-at "YYYY-MM-DD HH:MM"
```

It re-runs the final rules gate and the kit, updates `review/<slug>`, stages the video on `media/<slug>` with `publish/stage_media.sh`, sets `"approved": true` and `publish_at` in `post.json`, and pushes `main`. From there the publishing hub (`publish/README.md`) uploads and schedules, sets the thumbnail and writes `videos/<slug>/published.json`. Pinning the comment is done by hand.

If a file is over 95 MB: `ffmpeg -i in.mp4 -c:v libx264 -crf 20 -preset slow -c:a copy out.mp4`.

## Files per video

| File | Made by | Purpose |
|---|---|---|
| `script.json` | session | beats: narration, pauses, caption modes |
| `scene.js` | session | visuals, timed with cues |
| `sources.md` | session | every claim with its citation and DOI |
| `post.md` | session | title, description, hashtags |
| `build/voice.wav`, `build/timing.json` | `tts.py` | narration and word timings |
| `build/video.mp4`, `build/sfx.json` | `render.cjs` | silent video, SFX cue list |
| `build/mix.wav` | `mix.py` | mastered audio |
| `out/draft.mp4`, `out/final.mp4`, `out/thumb.png`, `out/qa-*` | pipeline | deliverables and QA |
| `post.json`, `thumbnail.jpg` | `kit.py` | what the publishing hub posts (committed on `main`) |
| `published.json` | the hub | what has been posted; never edit by hand |

## Troubleshooting

- `scene failed to build`: the error names the bad cue (unknown beat or word). Cue words must match `script.json` exactly.
- Kokoro mispronounces a word: add `"tts": "..."` to that beat with a respelling and the same number of words.
- Render is slow: CSS `filter: blur()`, `backdrop-filter` and full-frame blend modes make frame capture several times slower. Use gradients instead.
- A fresh container needs the paid narration of an earlier final: `./short restore-narration <slug>` (the `final` stage does it by itself).
- Loop jumps: QA reports `loop_seam_diff`; make the last beat tween everything back to the frame-0 state.
