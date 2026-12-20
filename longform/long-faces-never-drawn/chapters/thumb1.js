import { canvas2d } from '/engine/js/kit.js';
import { drawThing } from './lib/things.js';
export default function build(ctx) {
  const L = ctx.layer('t', 1); L.style.background = '#0A0F24';
  const { g } = canvas2d(L);
  [0, 0.35, -0.35].forEach((t, i) => drawThing(g, 'socket', 300 + i * 420, 300, 1, { tilt: t }));
  drawThing(g, 'box', 300, 800, 0.9, { o: true }); drawThing(g, 'backpack', 700, 800, 0.9, {}); drawThing(g, 'toaster', 1100, 800, 0.9, { angry: true }); drawThing(g, 'cupboard', 1500, 800, 0.9, { frown: 1 });
}
