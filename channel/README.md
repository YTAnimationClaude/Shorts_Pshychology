# Channel assets — Lobe & Behold

Everything here is ready to upload by hand in YouTube Studio. Nothing in this repo creates or changes an account.

## Name and handle

| | Name | Handle | Notes |
|---|---|---|---|
| **Chosen** | **Lobe & Behold** | `@lobeandbehold` | A pun on "lo and behold": *lobe* says brain without the worn-out "Brain/Mind/Psych + noun" pattern, *behold* says "look, try it". Names the mascot too. |
| Alternative 1 | Trick of the Lobe | `@trickofthelobe` | Pun on "trick of the light"; leans toward illusions. |
| Alternative 2 | The Odd Lobe | `@theoddlobe` | Short and friendly; `@oddlobe` itself is taken. |
| Alternative 3 | The Pocket Experiment | `@thepocketexperiment` | Describes the format (an experiment on your phone); no mascot tie-in. |

All four handles returned "not found" on youtube.com on 2026-12-03 (so they were free then). Handles can be claimed at any time, and the same name should be checked on TikTok and Instagram before committing.

## Files and where they go

| File | Size | YouTube Studio location |
|---|---|---|
| `profile-800.png` | 800 × 800 | Customisation → Branding → Picture. Shown as a circle; Lobe is centred with room to spare. |
| `banner-2560x1440.png` | 2560 × 1440 | Customisation → Branding → Banner image. The name and tagline sit inside the 1546 × 423 centre area that phones show (`src/banner-safe-area-guide.png` shows the box). |
| `watermark-150.png` | 150 × 150, transparent | Customisation → Branding → Video watermark. Display time: "Entire video". This is YouTube's own subscribe watermark, the only place the brand appears over a video; nothing is burned into the videos themselves. |
| `thumbnail-template.png` | 1080 × 1920 | Example of the Shorts thumbnail template (hook frame + promise line + Lobe). Each video's own thumbnail is made by `./short thumb <slug>`. On upload, set it as the Short's thumbnail in the mobile app or pick the first frame. |
| `channel-texts.md` | — | Customisation → Basic info (name, handle, description) and Settings → Channel → Basic info (keywords). |
| `voice.json` | — | Not for YouTube: the narration settings the pipeline reads. |

## Settings to choose when the channel is created

- Settings → Channel → Advanced settings → Audience: **"No, set this channel as not made for kids"**.
- Country of residence and currency as the owner prefers; language English.
- Upload defaults → Category: Education. No default tags needed.
- AI disclosure ("altered content") stays off for these videos: animation with a synthetic narrator needs no label. Turn it on for any video that ever shows something realistic that was synthesised.

## Re-rendering the art

`./short assets` rebuilds the PNGs from `src/assets.js`, which uses the same colours, fonts and mascot code as the videos.
