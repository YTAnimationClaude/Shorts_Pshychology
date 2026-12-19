// Thumbnail 1 "MEMORY TEST / 40 PICTURES": on the right a 3 x 3 grid of paper cards with stream objects (stream state
// only, spoiler-free: no pairs, no state variants), the middle card bigger with a sun ring; the hook text huge on the
// left; Lobe peeking in from the bottom left with wide eyes, looking at the cards.
import { C, el } from '/engine/js/core.js';
import { place, Lobe, stageColors, canvas2d } from '/engine/js/kit.js';
import { drawObject, drawCard } from './lib/objects.js';

export default function build(ctx) {
  const L = ctx.layer('t', 1);
  const sc = stageColors(0);
  L.style.background = `radial-gradient(1300px 900px at 70% 48%, ${sc.ink3} 0%, ${sc.ink2} 45%, ${C.ink} 100%)`;
  const { g } = canvas2d(L);
  // the grid: [id, column, row, tilt]
  const GX = 1405, GY = 530, STEP = 282, CARD = 244;
  const cells = [
    ['guitar', -1, -1, -0.05], ['umbrella', 0, -1, 0.03], ['teapot', 1, -1, 0.06],
    ['cat', -1, 0, 0.04], null, ['kite', 1, 0, -0.04],
    ['clock', -1, 1, -0.03], ['pineapple', 0, 1, 0.05], ['boot', 1, 1, -0.06],
  ];
  for (const c of cells) {
    if (!c) continue;
    const [id, i, j, rot] = c; const x = GX + i * STEP, y = GY + j * STEP;
    g.save(); g.translate(x, y); g.rotate(rot);
    drawCard(g, 0, 0, CARD, CARD); drawObject(g, id, 0, -2, CARD * 0.74);
    g.restore();
  }
  // the middle card: bigger, a sun ring around it
  const MC = 330;
  g.save(); g.translate(GX, GY);
  g.fillStyle = 'rgba(255,210,63,.18)'; g.beginPath(); g.roundRect(-MC / 2 - 30, -MC / 2 - 30, MC + 60, MC + 60, 50); g.fill();
  drawCard(g, 0, 0, MC, MC); drawObject(g, 'owl', 0, -2, MC * 0.76);
  g.lineWidth = 14; g.strokeStyle = C.sun; g.beginPath(); g.roundRect(-MC / 2 - 9, -MC / 2 - 9, MC + 18, MC + 18, 36); g.stroke();
  g.restore();

  const lobe = Lobe(L, { x: 250, y: 990, size: 400 }); lobe.wide(1); lobe.look(1, -0.55);
  const t = el('div', 't-display', { fontSize: '206px', lineHeight: '0.86', color: C.paper, letterSpacing: '-0.02em', whiteSpace: 'pre', textAlign: 'left',
    WebkitTextStroke: '20px #070B1C', paintOrder: 'stroke fill', textShadow: '0 8px 0 rgba(4,7,20,.55)' },
    `MEMORY\n<span style="color:${C.sun}">TEST</span>\n<span style="font-size:112px;line-height:1.5;letter-spacing:0.01em;-webkit-text-stroke:12px #070B1C">40 PICTURES</span>`);
  L.appendChild(t); place(t, 480, 400);
}
