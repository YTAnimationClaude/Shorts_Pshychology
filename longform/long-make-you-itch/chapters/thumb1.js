// Thumbnail 1 "TRY NOT TO SCRATCH": the flat arm, big, with 4 ants walking up it and faint motion lines (no marks on
// the skin); Lobe at the side squinting at the ants. Clean ink stage, flat look.
// Rendered with: LF_VIDEO=long-make-you-itch node tools/render.cjs --still thumb1:0 --free --out <dir>
import { C, el } from '/engine/js/core.js';
import { place, Lobe, canvas2d } from '/engine/js/kit.js';
import { drawArm, armPoint, drawAnt } from './lib/body.js';

export default function build(ctx) {
  const L = ctx.layer('t', 1);
  L.style.background = `radial-gradient(1300px 900px at 68% 50%, #1C2550 0%, #131A3A 45%, ${C.ink} 100%)`;
  const { g } = canvas2d(L);
  const A = { x: 1130, y: 640, s: 1.02, rot: -0.24 };
  // faint itch motion lines above and below the forearm (paper shade, no marks on the skin)
  g.strokeStyle = 'rgba(207,201,188,.55)'; g.lineWidth = 9; g.lineCap = 'round';
  for (const [u, v, r, a0, a1] of [[0.38, -1.9, 46, 3.6, 4.6], [0.38, -2.5, 80, 3.75, 4.5], [0.62, -1.9, 46, 4.8, 5.8], [0.62, -2.5, 80, 4.9, 5.7]]) {
    const p = armPoint(A.x, A.y, u, { s: A.s, rot: A.rot, v: 0 }), off = armPoint(A.x, A.y, u, { s: A.s, rot: A.rot, v });
    g.beginPath(); g.arc(off.x, off.y + r * 0.2, r, a0, a1); g.stroke();
    void p;
  }
  drawArm(g, A.x, A.y, { s: A.s, rot: A.rot });
  [[0.2, -0.35, 0.15], [0.4, 0.3, -0.1], [0.58, -0.15, 0.2], [0.78, 0.25, -0.12]].forEach(([u, v, d], i) => {
    const p = armPoint(A.x, A.y, u, { s: A.s, rot: A.rot, v });
    drawAnt(g, p.x, p.y, { s: 2.3, dir: p.a + d, t: 0.13 * i + 0.05 });
  });
  const t = el('div', 't-display', { fontSize: '200px', lineHeight: '0.86', color: C.paper, letterSpacing: '-0.03em', whiteSpace: 'pre', textAlign: 'left' }, `TRY NOT\nTO\n<span style="color:${C.sun}">SCRATCH</span>`);
  L.appendChild(t); place(t, 440, 420);
  const lobe = Lobe(L, { x: 1560, y: 860, size: 230 }); lobe.look(-0.6, -0.85); lobe.lid(0.45);
}
