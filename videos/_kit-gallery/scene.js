// Kit gallery: every standard component on one timeline, for visual checks after engine changes.
//   ./short preview _kit-gallery        (never rendered as a video, never published: it has no post.json)
import { background, headline, label, kicker, chip, fx, canvas, arrow, ring, rings, panel, figure, bigNumber, bars, stamp, Lobe, C, SAFE } from '/engine/js/kit.js';

export const thumbAt = 0;

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const L = ctx.layer('main', 10), over = canvas(ctx.layer('overlay', 20));

  // people (experiment format)
  const k1 = kicker(L, 'THE SETUP', { y: 340 });
  const h1 = headline(L, 'ONE OF THEM IS *DIFFERENT*', { y: 262, size: 76 });
  const pn = panel(L, { y: 760, w: 900, h: 640 });
  const people = [figure(L, { x: 290, y: 760, color: C.paper }), figure(L, { x: 540, y: 760, color: C.paper }), figure(L, { x: 790, y: 760, color: C.coral })];
  const rg = rings(over, [[790, 700]]);
  const ar = arrow(over, 930, 480, 830, 620, { color: C.sun });
  const lb = label(L, 'the actor', { x: 900, y: 440, size: 46, color: C.sun, cls: 't-display' });
  fx.rings(tl, rg, cue('people:One'));
  const c1 = chip(L, 'Asch · Scientific American · 1955', { y: 1172 });
  const group1 = [k1, h1, pn, ...people, ar, lb, c1];

  // chart
  const k2 = kicker(L, 'WHO AGREED', { y: 340 });
  const bc = bars(L, { y: 760, items: [{ label: 'alone', value: 32, color: C.cyan }, { label: 'with the\ngroup', value: 75, color: C.sun }], unit: '%', max: 100 });
  for (const n of group1) fx.out(tl, n, cue('chart') - 0.2);
  fx.in(tl, k2, cue('chart')); fx.in(tl, bc, cue('chart'));
  bc.growOne(tl, 0, cue('chart:32') - 0.3); bc.growOne(tl, 1, cue('chart:75') - 0.3);

  // number + Lobe
  const num = bigNumber(L, { y: 640, to: 66, suffix: ' days' });
  const lobe = Lobe(L, { x: 540, y: 980, size: 240 }); lobe.idle(ctx);
  for (const n of [k2, bc]) fx.out(tl, n, cue('number') - 0.2);
  fx.in(tl, num, cue('number')); fx.in(tl, lobe, cue('number') + 0.1);
  num.count(tl, cue('number:66') - 0.4); lobe.surprise(tl, cue('number:66'));

  // verdict
  const st = stamp(L, 'MYTH', { y: 700 });
  const tm = canvas(L), rr = ring(tm, 540, 1040, 60); ctx.onFrame((t) => rr.set((t - cue('verdict')) / 1.2));
  fx.out(tl, num, cue('verdict') - 0.2); tl.to(lobe, { y: 420, duration: 0.5, ease: ctx.EASE.move }, cue('verdict') - 0.2);
  gsap.set(tm, { autoAlpha: 0 }); tl.to(tm, { autoAlpha: 1, duration: 0.2 }, cue('verdict')).to(tm, { autoAlpha: 0, duration: 0.2 }, cue('verdict:myth') - 0.3);
  fx.stamp(tl, st, cue('verdict:myth') - 0.1);
}
