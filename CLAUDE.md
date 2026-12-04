# Lobe & Behold — channel rules for every session

YouTube Shorts channel about psychology and the brain. **Promise: every Short is an experiment you can run on your own brain, or a real experiment shown as it happened, ending on the mechanism, with the study named on screen.** Code-rendered 2D motion graphics, one mascot (Lobe), one voice. This file is the law; the `docs/` files hold the detail and `research/` holds the evidence behind each rule.

## Owner's standing rules (never break these)

1. **Free voice first.** Every narration is made with the local Kokoro voice (`./short draft`) until the owner gives final approval of the draft.
2. **No ElevenLabs credits without the owner's yes in chat** for that specific use. Say what it is for and roughly how many credits first (`./short cost <slug>`). Free calls (listing voices or models, previews, balance) are fine. Subagents never call ElevenLabs. `./short final` refuses to run ElevenLabs without `--owner-approved "<the owner's words>"`.
3. **Subagents run on Opus 5.5 at high effort** (`model: "opus"`, `effort: "high"`), always.
4. **The channel name is not kept on screen during videos.** No persistent wordmark, logo bug or watermark in the frame (owner, 2026-12-03). YouTube's own watermark and channel label do that job. Lobe appearing as a character is fine.
5. **No emojis in video titles** (owner, 2026-12-04). Every video's `post.md` also carries a pinned comment for the owner to post.
6. **Do not launch or publish anything** unless the owner asks: no account changes, uploads, scheduled tasks or automation from a production session.
7. Nothing from the owner's other channels applies here. Do not copy their styles, voices or rules.

## What a video is

- **Length 35–50 s, hard cap 59 s.** 100–135 spoken words. Vertical 1080×1920, H.264, 60 fps final (30 fps drafts).
- **One effect or one study per Short.** Four formats, rotated so no two consecutive uploads share one (YouTube demonetises templated channels): `try-it`, `experiment`, `myth-or-real`, `why-you`. Structures in `docs/SCRIPT_GUIDE.md`.
- **Frame 0 is the hook and the thumbnail:** the stimulus or scene is already on screen with a short text hook. No title card, no intro, no "hey guys".
- **First line is a scene or a "you" moment, never the concept's name.** The name of the effect arrives after the viewer has felt it.
- **Ends on the payoff line, then loops.** The last frame matches the first; the last spoken line leads back into the first. No outro, no "like and subscribe", no call to action.
- **Citation chip on screen** (authors · journal · year) when the core claim is made. Hedged, quantified wording: "most people", "on average", "in one study of N", "one leading idea".
- **Visual change roughly every 1–1.5 s** (except deliberate "stare" holds in try-it demos, where the narration carries the instructions and captions go quiet so the eyes stay on the stimulus).

## Style in one paragraph (full spec: `docs/STYLE.md`)

Deep ink-navy stage (`#0A0F24`), warm off-white type (`#F4F1EA`), three accents with fixed jobs: **sun yellow `#FFD23F`** = the thing to look at and the active caption word, **coral `#FF5A4E`** = Lobe and warnings/"your brain", **cyan `#3DDCFF`** = labels and sources. Type: Bricolage Grotesque ExtraBold condensed, uppercase, for headlines and captions; Inter for body; JetBrains Mono for citations. Flat vector shapes, no outlines, no stock footage, no AI images, no photos of real people. Lobe is a flat coral brain-blob whose only expression is its eyes. Motion: pop-ins with a small overshoot, quick exits, nothing linear. Captions: 1–3 words, bold white with ink stroke, active word in yellow. Stage x 70–1010, y 290–1200; captions near y 1300; nothing that matters below y 1400 (Shorts UI safe zone).

## Voice (full spec: `docs/VOICE.md`, config: `channel/voice.json`)

- **Draft:** Kokoro `af_heart`, speed 1.05 (free, local).
- **Final:** ElevenLabs **Nichalia Schwartz – Bright and Friendly**, voice id `XfNU2rGpBa01ckF309OY`, model `eleven_v4`, stability 0.45, similarity 0.75, about 1 credit per character (~700 credits per Short). It is saved in the ElevenLabs account as "Nichalia Schwartz (Lobe & Behold)" (added with the owner's yes on 2026-12-03). Paid audio is cached per video, so re-rendering an unchanged script costs nothing.
- Narrator persona: a curious, quick, friendly guide. Second person, present tense, short sentences, American spelling. **Never claims to be a doctor, psychologist or any expert**, never gives advice.

## Accuracy and policy (full spec: `docs/FACTCHECK.md`)

- Explain how the mind works. **Never diagnose, treat, cure or advise.** No "you have X if…", no "signs of…", nothing that discourages professional care.
- Every factual sentence maps to a row in the video's `sources.md`; at least 2 sources with DOIs; the headline claim needs a replication, review or meta-analysis behind it, or the script says "in one study".
- Before using any classic finding, check its status in `research/04-policy-and-accuracy.md` (section B6). Debunked or shaky findings may only be used as a myth-check.
- Avoid: dark psychology and manipulation how-tos, attraction "signs", diagnosis-style lists, supplements and "brain hacks", self-harm and eating-disorder detail.
- Flicker or rapid alternation: at most 3 flashes per second, no large red flashes.
- Description always carries the sources with DOIs and the line "Educational psychology content, not medical advice." Audience setting: not made for kids. All music and sound effects are synthesised in this repo; never add third-party audio.

## Pipeline (full guide: `docs/PIPELINE.md`)

One command per stage, no manual steps:

```
./short setup                       # once per fresh container (venv, Kokoro, npm)
./short new <slug> "<topic>"        # scaffold videos/<slug>/
#   write sources.md -> script.json -> scene.js -> post.md   (docs/SCRIPT_GUIDE.md, docs/SCENE_API.md)
./short check <slug>                # rules gate
./short preview <slug>              # stills contact sheet, seconds
./short draft <slug>                # FREE voice -> out/draft.mp4 + QA  (send to the owner for approval)
./short cost <slug>                 # ElevenLabs credit estimate, spends nothing
./short final <slug> --owner-approved "<the owner's yes, quoted>"   # out/final.mp4 + QA
./short thumb <slug>                # out/thumb.png
```

After any render, look at `out/qa-*.png` (contact sheet) and read `out/qa-*.json` before showing anyone. Visuals are timed from narration cues, so swapping the voice re-times everything automatically.

## Repository map

- `engine/` render engine (HTML + GSAP, seeked frame by frame): `js/core.js` tokens and cues, `js/kit.js` components, `js/captions.js`, `css/base.css`, `fonts/`.
- `tools/` stage scripts: `tts.py`, `render.cjs`, `mix.py` + `sfx.py`, `check.py`, `qa.py`, `preview.cjs`, `new.cjs`, `assets.cjs`, `setup.sh`.
- `videos/<slug>/` one folder per Short: `script.json`, `scene.js`, `sources.md`, `post.md`; `build/` and `out/` are git-ignored.
- `channel/` YouTube assets, texts, `voice.json`. `docs/` rules in detail. `research/` the four research reports.
- Finished MP4s and thumbnails go on a **`media/<name>` branch**, never on `main` (keep each file under 95 MB).

## Working habits

- Commit and push to `main` as you go; other sessions read from GitHub, not from chat.
- Change the look only by changing `engine/` tokens and `docs/STYLE.md` together, never per video.
- If a rule here blocks a good idea, raise it with the owner; do not quietly work around it.
