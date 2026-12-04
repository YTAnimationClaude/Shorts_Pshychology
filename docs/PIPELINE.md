# Pipeline — from a one-line topic to a finished Short

Everything runs from the repository root with `./short <stage>`. No stage needs a person; the two owner checkpoints (approve the free-voice draft, approve ElevenLabs credits) happen in chat between stages.

## 0. Setup (once per fresh container)

```
./short setup
```

Creates `.venv` (Python 3.12; Kokoro does not install on 3.13), installs Kokoro, Whisper and audio libraries, `npm install` (GSAP), and warms the Kokoro model cache. Needs `ffmpeg`, Node 20+, and Playwright with Chromium (pre-installed in Claude cloud sessions). Hugging Face downloads use plain HTTPS (`HF_HUB_DISABLE_XET=1`, set by the tools).

## 1. Topic → sources

```
./short new <slug> "<one-line topic>"
```

Scaffolds `videos/<slug>/` with `script.json`, `scene.js`, `sources.md`, `post.md`. Then:

1. Pick the format (`try-it`, `experiment`, `myth-or-real`, `why-you`); not the same as the previous upload.
2. Check the finding's status in `research/04-policy-and-accuracy.md` (B6 table of shaky "facts", B7 list of robust demos).
3. Fill `sources.md` first (`docs/FACTCHECK.md`): the claims you will make, each with a citation and DOI. If you cannot source a claim, it does not go in the script.

## 2. Script

Write `script.json` following `docs/SCRIPT_GUIDE.md`, and `post.md` (title, description with sources, hashtags). Then:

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

Look at the sheet. Check: frame 0 has the hook; nothing important outside the safe zone; a citation chip appears; the last frame matches the first.

## 4. Free-voice draft

```
./short draft <slug>
```

Runs `check` → Kokoro narration (`build/voice.wav`, `build/timing.json`) → 30 fps render → mix (voice + synthesised SFX + music bed, −14 LUFS) → `out/draft.mp4` → QA (`out/qa-draft.json`, `out/qa-draft.png`). About 6 minutes on 4 CPU cores.

Review before sending it to anyone: open the contact sheet, read the QA report (the Whisper transcript diff is the "listen to it" check: any word listed there was mispronounced or mis-timed; fix with a `tts` respelling on that beat). Send `out/draft.mp4` to the owner and wait for approval or changes.

## 5. Final render

After the owner approves the draft **and** says yes to the ElevenLabs credits (quote the estimate from `./short cost <slug>`; about 1 credit per character, ~700 per Short):

```
./short final <slug> --owner-approved "<the owner's yes, quoted>"
```

ElevenLabs narration with character-level timestamps → 60 fps render → mix → `out/final.mp4` → QA (about 12 minutes). Because every visual is timed from narration cues, the new voice re-times the whole video automatically; still check the QA sheet, since a slower or faster read can crowd a beat.

`./short final <slug> --free-voice` makes the same 60 fps render with Kokoro (used for the pilot; spends nothing).

## 6. Thumbnail

```
./short thumb <slug>          # out/thumb.png, 1080x1920
```

## 7. Post texts

`videos/<slug>/post.md` already holds the title (no emojis), description, hashtags and the pinned comment (validated by `check`). Copy them as they are.

## 8. Publish the files for other sessions

Source goes to `main`. Finished media goes to a `media/<name>` branch (never `main`), each file under 95 MB:

```
tools/publish-media.sh <slug> [branch]     # default branch: media/<slug>
```

The script builds the branch in a temporary git worktree (your checkout of `main` is never touched), copies `out/final.mp4` (or `out/draft.mp4`), `out/thumb.png` and the QA sheet into `media/`, commits and pushes.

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

## Troubleshooting

- `scene failed to build`: the error names the bad cue (unknown beat or word). Cue words must match `script.json` exactly.
- Kokoro mispronounces a word: add `"tts": "..."` to that beat with a respelling and the same number of words.
- Render is slow: CSS `filter: blur()`, `backdrop-filter` and full-frame blend modes make frame capture several times slower. Use gradients instead.
- Loop jumps: QA reports `loop_seam_diff`; make the last beat tween everything back to the frame-0 state.
