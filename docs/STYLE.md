# Style guide — Lobe & Behold

Why this look: the niche is full of stock footage, AI image slideshows and pastel cartoons (`research/02`). The best-performing educational Shorts use a consistent, ownable visual language with constant motion. A code-rendered flat 2D style gives us that at near-zero cost per video and makes precise perceptual stimuli possible, which is the core of the channel.

## Canvas and safe zones (1080 × 1920)

| Zone | Pixels | Use |
|---|---|---|
| Hook headline | y 200–320 | one short line, visible on frame 0 |
| Stage | x 70–1010, y 290–1200 | the stimulus, diagrams, Lobe |
| Citation chip | removed (owner, 2026-12-06) | no references on screen |
| Captions | centre y ≈ 1300 | 1–3 words, generated automatically |
| Below y 1400 | — | background only: the Shorts title, channel name and buttons cover it |
| Right rail | x > 900 below y 960 | keep clear of anything important |

There is no official YouTube spec and third-party guides disagree; this box is the conservative overlap.

Constants live in `engine/js/core.js` (`SAFE`). A video may move its caption band with `export const captionPos = { y, yQuiet }` when the stage needs the room.

## Colour (tokens `C` in `engine/js/core.js`)

| Token | Hex | Job |
|---|---|---|
| ink / ink2 / ink3 | `#0A0F24` `#131A3A` `#1C2550` | background gradient, panels |
| line | `#2A3468` | dot grid, hairlines |
| paper | `#F4F1EA` | all text |
| mute | `#8D94B8` | secondary text, the "wrong" half of a contrast |
| **sun** | `#FFD23F` | the thing to look at; active caption word; highlight words |
| **coral** | `#FF5A4E` | Lobe; "your brain"; warnings and arrows that point |
| **cyan** | `#3DDCFF` | kickers, labels, the STUDY tag |
| stimulus blue | `#5468FF` | neutral "world" elements in demos |
| stimulus black | `#04060F` | the inside of demo apertures |

Never more than these on screen. A stimulus that needs exact colours (Stroop, afterimages) may use them inside its aperture only.

## Type

- **Bricolage Grotesque** 800, width 82–85 %, uppercase: headlines (80–125 px) and captions (92 px, ink stroke 14 px).
- **Inter** 600: small explanatory labels (40–50 px).
- **JetBrains Mono** 600–700: kickers (30 px, letter-spaced, cyan) (citation chips are retired: no references on screen, owner 2026-12-06).
- Highlight words inside headlines with `*sun*`, `_coral_`, `~cyan~`. At most one highlighted phrase per headline.
- Minimum text size 30 px. Nothing important smaller than 44 px.

## Lobe (the mascot)

A flat coral brain-blob with two eyes and no mouth line beyond its lower fold. It reacts; it does not present. Use it in the explanation half as "your brain": it looks at things, squints at flaws, widens at surprises, blinks on payoffs. It never talks, never wears props, never appears in the first 2 seconds of a try-it demo (the stimulus owns the frame). Size 200–320 px. API: `Lobe()` in `engine/js/kit.js` (`look`, `lookTo`, `blink`, `surprise`, `squint`, `idle`).

Keep the overall look adult: dark palette, restrained mascot, no childish props or sounds. YouTube classes cute cartoon channels as "made for kids", which removes comments and personalised reach.

## People, numbers, verdicts

- People are only ever the kit's `figure()`: a flat, faceless pawn. No faces, no hands, no outlines, no photos. Tell roles apart by colour (paper = participant, cyan = researcher, coral = the odd one out) and by a small label.
- A statistic is a `bigNumber` that counts up as it is spoken, or `bars` with 2–4 bars; never a table, never more than four values on screen.
- A `myth-or-real` verdict is a `stamp`: coral for MYTH, mint (`#35E0A1`) for REAL, sun for MIXED or OVERSTATED.

## Motion

- Enter: `fx.in` (scale 0.7→1, small overshoot, 0.38 s) or `fx.words` (word stagger 0.07–0.16 s). Exit: `fx.out` (0.22 s). Moves: `power3.inOut`, 0.55–0.65 s.
- Start every entrance about 0.1 s **before** the word it illustrates (`cue('beat:word') - 0.1`).
- Something changes every 1–1.5 s: a new element, a move, a highlight ring, Lobe's eyes. The background drifts constantly so no frame is ever dead.
- Try-it demos are the exception: during the stare, keep everything except the stimulus still and switch the captions to `quiet`.
- Frame 0 = final frame. Tween the scene back to its opening state during the last beat.

## Captions

Generated from the narration timing by `engine/js/captions.js`: 1–3 words (max 15 characters) per chunk, uppercase, pop-in, active word turns sun yellow, `emph` words are coral. Modes per beat in `script.json`: `normal`, `quiet` (small, grey, for stare phases), `off` (when a headline already shows the same words).

## Sound

All synthesised in `tools/sfx.py`; nothing licensed, nothing Content ID can claim.

- Music bed: a calm D-minor pulse at 100 bpm (pad, plucked arpeggio with dotted echo, sub, soft shaker), about 12 dB under the voice in silences and ducked a further 10 dB while it speaks (so roughly 22 dB under the narration).
- SFX on visual beats only, 1–2 per beat at most: `pop` (element appears), `whoosh` / `swish` (scene change), `thud` (payoff word), `ding` (reveal), `rise` (builds into a reveal), `brake`, `drop`, `wipe`, `shimmer`, `crunch` (a bite into something crisp; `pitch` below 0 muffles it, above 0 brightens it), `shepard` (one step of a Shepard tone: the same note in every octave under a fixed loudness curve; `pitch` = step number, and only `pitch % 12` matters, so steps 0, 1, 2, ... climb forever; first used in `videos/shepard-tone/`), `harm` (a 0.85 s A2 note, 110 Hz, built from harmonics `pitch` to 10 only: `pitch` 4 leaves out the three lowest, the missing fundamental), `sine` (a 0.85 s pure tone at 440 Hz shifted by `pitch` semitones); both first used in `videos/missing-fundamental/`.
- Master: −14 LUFS integrated, true peak ≤ −1.5 dBTP.

## Thumbnail

The thumbnail is the hook frame (frame 0 by default) plus one promise line and Lobe peeking in, built by `./short thumb` (`out/thumb.png`); `./short kit` converts it to the `thumbnail.jpg` the publishing hub uploads. Scenes set `export const thumb = { line: 'TWO LINES\nWITH *ONE* HIGHLIGHT' }`. No faces, no fake doctors, no brain-scan imagery, nothing the video does not deliver. The channel name is not on it.

## Never

Stock footage, AI-generated images, photos of real people, text-only slides held longer than 2 s, more than two type families in one frame, a persistent logo or channel name in the frame, flashing faster than 3 Hz.
