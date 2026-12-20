// Thumbnail: "COUNT THE FACES" over a big wall socket and a row of object faces (car, house, pizza, grater),
// Lobe peeking from the right. Big shapes: it is scaled to 1280 x 720. No reveal (the count stays in the video).
import { noMouth } from './lib/common.js';
import { C, el } from '/engine/js/core.js';
import { place, Lobe, stageColors, canvas2d } from '/engine/js/kit.js';
import { drawThing } from './lib/things.js';

export default function build(ctx) {
  const L = ctx.layer('t', 1);
  const sc = stageColors(0);
  L.style.background = `radial-gradient(1300px 900px at 35% 60%, ${sc.ink3} 0%, ${sc.ink2} 45%, ${C.ink} 100%)`;
  const { g } = canvas2d(L);
  drawThing(g, 'socket', 420, 650, 2.0);
  drawThing(g, 'car', 1010, 520, 0.95);
  drawThing(g, 'house', 1010, 860, 0.95);
  drawThing(g, 'pizza', 1390, 860, 0.9);
  drawThing(g, 'grater', 1390, 520, 0.9);
  const t = el('div', 't-display', { fontSize: '176px', lineHeight: '0.9', color: C.paper, letterSpacing: '-0.02em', whiteSpace: 'pre', textAlign: 'left', WebkitTextStroke: '20px #070B1C', paintOrder: 'stroke fill' },
    `COUNT THE <span style="color:${C.sun}">FACES</span>`);
  L.appendChild(t); place(t, 80, 150, { xPercent: 0 });
  const lobe = noMouth(Lobe(L, { x: 1760, y: 700, size: 380, shadow: false })); lobe.wide(1); lobe.look(-1, 0.2); gsap.set(lobe, { rotation: -12 });
}
