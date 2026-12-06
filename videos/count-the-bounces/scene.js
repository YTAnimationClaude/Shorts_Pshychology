// Inattentional blindness: while you count the white shapes' bounces, a dark cross slides across the box unseen
// Read docs/SCENE_API.md and docs/STYLE.md first. Worked example: videos/motion-induced-blindness/scene.js
import { background, headline, label, kicker, chip, fx, canvas, arrow, ring, Lobe, place, C, SAFE, el, svg } from '/engine/js/kit.js';

export const tail = 0.3;                 // breath after the last word, before the loop restarts
export const thumbAt = 0;                // the thumbnail is the hook frame
export const thumb = { line: 'THE PROMISE\nIN *FIVE* WORDS' };

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx);
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // --- frame 0: the hook. Elements created here are visible at t = 0 (no entrance tween).
  const h1 = headline(L, 'THE HOOK IN *FEW* WORDS', { y: 262, size: 88 });

  // --- the name + the citation chip (mandatory)
  const h2 = headline(L, 'EFFECT\n*NAME*', { y: 760, size: 122 });
  const c1 = chip(L, 'Author &amp; Author · Journal · 1999', { y: 1172 });
  fx.out(tl, h1, cue('name') - 0.2);
  fx.words(tl, h2, cue('name') - 0.1);
  fx.in(tl, c1, cue('name:described') - 0.15);
  ctx.sfx('tick', cue('name:described') - 0.15);

  // --- the mechanism: Lobe is "your brain"
  const lobe = Lobe(L, { x: 540, y: 620, size: 260 }); lobe.idle(ctx);
  for (const n of [h2, c1]) fx.out(tl, n, cue('why') - 0.2);
  fx.in(tl, lobe, cue('why'));

  // --- loop: return everything to the frame-0 state before END
  fx.out(tl, lobe, cue('loop') - 0.1);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 262, duration: 0.3 }, END - 0.4);
}
