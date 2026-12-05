# Scene API

A scene is an ES module at `videos/<slug>/scene.js`. The engine loads it in headless Chromium, builds one paused GSAP timeline, then seeks to each frame time and screenshots. **Scenes must be deterministic**: no `Math.random`, `Date`, timers, CSS animations or transitions. Use `ctx.rng()`, the timeline and `ctx.onFrame`.

```js
import { background, headline, label, kicker, chip, fx, canvas, arrow, ring, Lobe, place, C, SAFE, el, svg } from '/engine/js/kit.js';

export const tail = 0.3;                        // seconds after the last word before the loop restarts
export const thumbAt = 0;                       // time (or cue string) of the thumbnail frame
export const thumb = { line: 'THE YELLOW DOTS\nWILL *VANISH*' };
export const captionPos = { y: 1240, yQuiet: 1222 };   // optional

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const L = ctx.layer('main', 10);
  const h = headline(L, 'STARE AT THE *WHITE* *DOT*', { y: 246, size: 86 });
  const c = chip(L, 'Bonneh, Cooperman &amp; Sagi · Nature · 2001', { y: 1086 });
  fx.in(tl, c, cue('name:Nature') - 0.15);
  ctx.sfx('tick', cue('name:Nature') - 0.15);
}
```

## Cues: timing from the narration

`cue(ref)` returns seconds. Never hard-code times; the voice changes between draft and final.

| Ref | Meaning |
|---|---|
| `'hook'` / `'hook.end'` | start / end of beat `hook` |
| `'name:blindness'` | start of the word "blindness" in beat `name` (case and punctuation ignored) |
| `'eyes:Your#2'` | second occurrence of the word in that beat |
| `'name:Nature.end'` | end of that word |
| `'stop:stops+0.12'`, `cue('gone') - 0.05` | offsets |
| `'END'` | end of narration (`ctx.dur`); the video ends at `ctx.dur + tail` |

## Context

- `ctx.tl` — the master GSAP timeline. Add tweens at absolute times: `tl.to(node, {...}, cue('x'))`.
- `ctx.layer(name, z)` — a full-frame `<div>` layer.
- `ctx.onFrame((t) => {...})` — per-frame procedural animation (rotations, drifts, counters) computed from `t`.
- `ctx.sfx(name, at, { gain, pitch, pan })` — schedule a sound (names in `docs/STYLE.md`).
- `ctx.rng(seed)` — seeded random generator. `ctx.beat(id)`, `ctx.dur`, `ctx.mode` (`video` | `thumb`).

## Kit (`engine/js/kit.js`)

- `background(ctx, { glowA, glowB, grid })` — always first.
- `headline(parent, text, { x, y, size, color, width })` — display type; `*sun*`, `_coral_`, `~cyan~` markup; `.words` for `fx.words`.
- `label(parent, text, { x, y, size, color, cls })`, `kicker(parent, text, { x, y, color })`.
- `chip(parent, 'Authors · Journal · Year', { y, tag })` — the citation chip (`tag`: `STUDY`, `THEORY`, `REPLICATION`, `REVIEW`).
- `canvas(parent)` — full-frame SVG; `svg(tag, attrs, children)` builds SVG nodes; `arrow(svgRoot, x1, y1, x2, y2, { color, bend })`; `ring(svgRoot, cx, cy, r)` with `.set(p)`.
- `Lobe(parent, { x, y, size })` — mascot; `.look(dx, dy)`, `.lookTo(tl, at, dx, dy)`, `.blink(tl, at)`, `.surprise(tl, at)`, `.squint(tl, at)`, `.idle(ctx)`.
- `rings(svgRoot, [[x, y], ...])` + `fx.rings(tl, list, at)` — expanding "look here" rings that never cover the target.
- `panel(parent, { x, y, w, h })` — quiet rounded container for a diagram or a "screen".
- `figure(parent, { x, y, size, color })` — **the only way people are drawn**: a flat faceless pawn. Roles by colour: paper = participant, cyan = researcher, coral = the odd one out.
- `bigNumber(parent, { to, suffix, decimals })` with `.count(tl, at)` — a statistic that counts up as it is spoken.
- `bars(parent, { items: [{ label, value, color }], unit, max })` with `.grow(tl, at)` / `.growOne(tl, i, at)` — 2–4 bar comparison; grow each bar on the word that names it.
- `stamp(parent, 'MYTH', { color })` + `fx.stamp(tl, node, at)` — the verdict in `myth-or-real` videos (`MYTH`, `REAL`, `MIXED`, `OVERSTATED`); pair it with a `thud`.
- `place(node, x, y)` — centre any node on a point (required before tweening `x`/`y`/`scale`).
- `fx.in`, `fx.out`, `fx.fadeIn`, `fx.fadeOut`, `fx.words`, `fx.pulse`, `fx.draw` — the only entrance and exit motions the channel uses.

## Patterns

- **Frame 0 is the hook:** create the opening elements without an entrance tween so they are visible at `t = 0`.
- **Loop:** in the last beat, tween every opening element back to its frame-0 state by `ctx.dur + tail`. For continuous motion (a rotating stimulus), make the phase at the end match the start (see the pilot's `theta` correction).
- **Stare phases:** freeze everything except the stimulus; beats use `"captions": "quiet"`.
- **Performance:** no CSS `filter: blur`, `backdrop-filter` or blend modes; prefer SVG shapes and gradients.
- Worked example of a full video: `videos/motion-induced-blindness/scene.js` (try-it).
- Every component on one test card: `videos/_kit-gallery/scene.js`; `./short preview _kit-gallery` shows them. Run it after any change to `engine/`.

## Which pieces each format usually needs

| Format | Typical build |
|---|---|
| `try-it` | a custom stimulus drawn in SVG (inside a dark aperture), `rings`, a progress arc, then `headline` + `chip` + Lobe for the mechanism |
| `experiment` | `panel` as the "lab", `figure`s for the people, `arrow` + `label` for who is who, `bars` or `bigNumber` for the result, `chip` |
| `myth-or-real` | the claim as a `headline`, a short `ring` countdown while the viewer guesses, `stamp` for the verdict, `bigNumber` or `bars` for what the evidence says, `chip` |
| `why-you` | Lobe as the main actor with simple SVG props, `headline` for the question, one diagram in a `panel`, `chip` |

A new kind of picture (a new stimulus, a new diagram) is drawn in the video's own `scene.js` with `svg()`; anything that will be reused by other videos moves into `engine/js/kit.js`, gets a line here and a place on the gallery card.
