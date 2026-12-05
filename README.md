# Lobe & Behold

Production repository for **Lobe & Behold**, a YouTube Shorts channel about psychology and the brain: *experiments you can run on your own brain*. Every video is rendered from code (HTML/SVG + GSAP, captured frame by frame), narrated by one voice, and backed by named sources.

- **Rules for every session:** [`CLAUDE.md`](CLAUDE.md)
- **How to make a video:** [`docs/PLAYBOOK.md`](docs/PLAYBOOK.md) (order of work, self-review, lessons) and [`docs/PIPELINE.md`](docs/PIPELINE.md) (every command)
- **How videos get posted:** [`publish/README.md`](publish/README.md)
- **Look, sound, script, voice, fact-check rules:** [`docs/STYLE.md`](docs/STYLE.md), [`docs/SCRIPT_GUIDE.md`](docs/SCRIPT_GUIDE.md), [`docs/SCENE_API.md`](docs/SCENE_API.md), [`docs/VOICE.md`](docs/VOICE.md), [`docs/FACTCHECK.md`](docs/FACTCHECK.md)
- **Why the channel is built this way:** [`research/`](research/) (viral formats and the Shorts algorithm, competitive landscape, voice and audio, YouTube policy and scientific accuracy) and [`docs/DECISIONS.md`](docs/DECISIONS.md)
- **YouTube channel assets:** [`channel/`](channel/README.md)

## Quick start

```
./short selftest
./short new blind-spot "Your eye has a hole in it and your brain hides it"
#  write videos/blind-spot/{sources.md, script.json, post.md, scene.js}
./short check blind-spot
./short preview blind-spot
./short draft blind-spot          # free local voice -> videos/blind-spot/out/draft.mp4
./short share blind-spot          # -> branch review/blind-spot
```

Videos are not stored on `main`: `review/<slug>` holds what is being reviewed, `media/<slug>` what the hub posts. The approved pilot is on `review/motion-induced-blindness`.
