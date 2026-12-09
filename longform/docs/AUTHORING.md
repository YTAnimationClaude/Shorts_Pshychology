# Writing a chapter

A chapter is one ES module, `video/chapters/<id>.js`, with `export default function build(ctx)`. **Read `video/chapters/c1_words.js` first: it is the style reference.** All commands run from `longform/`.

## The loop

1. Read your chapter's beats in `video/script.json` and their times: `node -e "const t=require('./video/build/timing.json');const c=t.chapters.find(c=>c.id==='<id>');for(const b of t.beats.filter(b=>b.chapter==='<id>'))console.log((b.start-c.start).toFixed(2),(b.end-c.start).toFixed(2),b.id,b.words.map(w=>w.w).join(' '))"`
2. Write the chapter. Time everything from narration cues: `cue('beatId')` (start of a beat), `cue('beatId:word')` (start of a word, `#2` for its second use, `.end` for its end), plus offsets `cue('k2:smashed') - 0.15`. Entrances land 0.1 to 0.2 s before their word.
3. `node tools/render.cjs --sheet <id> --every 2 --cols 6 --out /tmp/<id>.png` and LOOK at the sheet (Read tool). `--from` / `--to` narrow it; `--still <id>:<seconds or cue>` gives one full-size frame.
4. Fix and repeat until every frame is clean.

## ctx

`ctx.tl` (GSAP timeline, local time), `ctx.cue(ref)`, `ctx.dur`, `ctx.beat(id)` -> `{s, e}` local start/end, `ctx.layer(name, z)`, `ctx.onFrame((t) => ...)` for per-frame drawing (must be a pure function of `t`: the renderer seeks frames in any order, in parallel; no `Math.random`, no `Date`, no CSS animations; use `ctx.rng('seed')`), `ctx.sfx(name, at, { gain, pan, pitch })` with names `pop tick whoosh swish rise thud brake ding drop wipe shimmer`.

## Kit (`engine/js/kit.js`), tokens (`engine/js/core.js`)

`background(ctx)` (always first; it carries the video's slow colour change, never restyle it), `place(node, x, y)`, `headline(parent, 'text with *sun* _coral_ ~cyan~ words', { x, y, size, width, align })`, `label`, `keyPhrase` (1 to 4 words, the long-form caption), `tag` (top-left "EXPERIMENT 2 / 5"), `card` (panel with depth), `thinkRing` (answer timer), `stamp` + `fx.stamp`, `bigNumber`, `bars`, `figure` (people: flat pawns, never faces), `Lobe` (eyes only: `look`, `lookTo`, `blink`, `surprise`, `squint`, `idle`), `svgLayer` + `svg()`, `arrow`, `ring`, `rings`, `canvas2d`, `camera(layer)`, `fx.in / out / fadeIn / fadeOut / words / pulse / draw`.

Colours `C`: ink `#0A0F24`, ink2, ink3, line, paper `#F4F1EA`, mute, **sun `#FFD23F` = the thing to look at**, **coral `#FF5A4E` = Lobe, warnings, "your brain", the false thing**, **cyan `#3DDCFF` = labels**, mint = correct/true only. Shades allowed for flat 3D shading: sun `#D9A514`/`#FFE38A`, coral `#C93A31`/`#FF8F85`, cyan `#1C9CC4`/`#A3EFFF`, paper shade `#CFC9BC`.

## Rules

- 1920 x 1080. Essentials inside x 96 to 1824, y 72 to 936. Essential text at least 48 px; headlines 110 to 220 px, uppercase Bricolage (`t-display`); labels Inter (`t-body`) 48 to 56; `t-mono` for kickers.
- A meaningful visual change every 2 to 4 s; nothing fully dead except deliberate holds. At most one key phrase plus three labels on screen; never transcribe the narration, show its key words, numbers and objects.
- Flat vector shapes, no outlines, one light direction (top-left: shade bottom-right, rim top-left), soft contact shadows, objects on cards or in a simple world. No photos, no real people's faces (people are `figure` pawns), no logos or trademarks, no citations, authors' names may appear only if the narration says them.
- Motion: pop in with overshoot (`fx.in`), quick exits (`fx.out`), moves `power3.inOut`, nothing linear except timers. Lobe looks toward the thing being discussed, blinks every few seconds, reacts with its eyes.
- Every number on screen must match the narration exactly. Do not add facts that are not in the script.
- No flashing: no element blinking more than 3 times per second, no full-screen flashes.
- The chapter must fade its own content out in the last 0.3 s (the background stays), and may assume the stage is empty at t = 0.
- Performance: avoid CSS `filter: blur`, `backdrop-filter`, SVG filters and big `mix-blend-mode` layers (software rendering); pre-render blurs to a canvas once.
- Do not edit `engine/`, `tools/`, `script.json` or other chapters. If the kit lacks something, build it inside your chapter file. Do not run git.
