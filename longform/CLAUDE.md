# Lobe & Behold long-form: rules for this folder

Long-form videos (about 10 minutes, 16:9, 1080p) for the same YouTube channel as the Shorts. Everything for them lives in `longform/` on a `longform/<slug>` branch. The root `CLAUDE.md` describes the Shorts; its format rules do not apply here, but its policy rules do. The first video is `video/`: **"This Video Will Plant a False Memory in Your Brain"**.

## Limits (owner, 2026-12-08)

1. **Never touch** `main`, the Shorts pipeline (`short`, `tools/`, `engine/`, `videos/`), `publish/`, `.github/`, `ideas/` or the idea board. Copy from them into `longform/` if useful.
2. **Voice: the free local voice** (Kokoro `af_heart`) unless the owner says yes in chat to a paid take. The owner said yes to one ElevenLabs take for the first video (2026-12-09, Nichalia Schwartz, about 7,440 credits); it is cached in `video/build/elevenlabs/` (committed), so `tools/tts.py --engine elevenlabs` re-cuts and re-times it for free as long as the script text is unchanged. Changing narration text costs credits: never without a new yes. Subagents never call a paid voice.
3. **No paid AI image or video service** without a key from the owner.
4. **Nothing is published or scheduled** without the owner's yes in chat for that video; no accounts are changed. The first video was posted and this folder merged to `main` on the owner's "post it and merge to main" (2026-12-09): through the Shorts publishing hub, with `videos/false-memory/post.json` (YouTube only) and the file on `media/false-memory`. The hub itself (`publish/`, `.github/`) is still never edited.
5. **No YouTube downloads**, no other creators' footage or scripts.
6. **Policy:** explain how the mind works; never diagnose, treat or advise; nothing that could harm viewers; no flashes above 3 per second; hedged, quantified wording ("in one study of 24", "about a third").
7. **Subagents run on Opus 5.5 at high effort.**
8. **Files:** nothing over 90 MB in git. Finished video, thumbnail and voice track go on `longform-media/<slug>` (never on `main` or a `media/` branch, which the Shorts hub reads).

## What a long-form video is (evidence in `research/`)

- **One concrete, testable promise** in the title, kept in the video ("plant a false memory"); the big idea ("your brain guesses") is the explanation, not the title (`research/01`).
- **Confirm the click in 7 seconds, first payoff inside the first minute**, an open loop planted early and paid off at the end, a re-hook near 3:00 and 6:00, an abrupt ending that echoes the opening (`research/02`).
- **Experiments the viewer runs on themselves**, each: setup, run, reveal, mechanism, bridge. Say what most people get, hedged, and give one line to viewers it did not work on.
- **Real studies shown as they happened**, with sample sizes; every factual sentence maps to a row in `video/sources.md`. Researchers may be named in the narration; no citations on screen.
- **Brand look kept** (ink stage, paper type, sun / coral / cyan with their fixed jobs, Lobe), with added depth for 16:9. **No burned-in word-by-word captions**: 1 to 4 word key phrases next to their object, plus `build/captions.srt` for YouTube (`research/03`).
- **60 fps master**, text at least 48 px, essentials inside x 96 to 1824 and y 72 to 936 (TV overscan, progress bar).
- **Sound:** score and effects synthesised in `tools/` (nothing third-party), master at -14 LUFS, music far under the voice, silence before a reveal.

## Pipeline (all commands from `longform/`)

```
../.venv/bin/python tools/tts.py            # script.json -> build/voice.wav, timing.json, captions.srt (free voice, cached per line)
node tools/render.cjs --sheet <chapter>     # contact sheet of one chapter (look at it before rendering)
node tools/render.cjs --still <chapter>:<t or cue>
node tools/render.cjs --fps 60              # every chapter -> build/seg/<id>.mp4 (or --chapters a,b)
node tools/render.cjs --concat              # -> build/video.mp4
node tools/render.cjs --sfx                 # collect sound-effect cues -> build/sfx.json
../.venv/bin/python tools/mix.py            # voice + score + effects, mastered, muxed -> out/<slug>.mp4
../.venv/bin/python tools/qa.py             # frames sheet, loudness, flash check, transcript check
```

- `video/script.json` is the single source for narration: chapters, beats (`say`, optional `tts` respelling, `pause`, `hold`), and `music` moods.
- One file per chapter in `video/chapters/<id>.js`; all times inside a chapter are local; visuals are timed from narration cues (`cue('beat:word')`), so changing the voice re-times everything.
- `engine/` is the 16:9 engine (ported from the Shorts engine). Change the look only in `engine/` and here, never per chapter. `docs/AUTHORING.md` is the guide for writing a chapter.
- `video/build/` and `video/out/` are not committed; everything in them is rebuilt by the commands above.

## Checks before anything is shown

- Contact sheet of every chapter looked at; no overlapping text, nothing outside the safe area, nothing dead for more than 4 s outside deliberate holds.
- `tools/stray_check.py` clean on the voice track (run by `tts.py`); transcript of the final audio compared with the script.
- Every number on screen and in the narration found in `video/sources.md`.
- Flash check on the final file.
