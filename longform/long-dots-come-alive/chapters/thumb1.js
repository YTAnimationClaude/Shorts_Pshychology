// Thumbnail 1 "12 DOTS. 1 PERSON?": a big walker of 12 dots on the right with faint motion trails (earlier phases),
// the text left, Lobe at the bottom right with wide eyes. Rendered with: LF_VIDEO=long-dots-come-alive node tools/render.cjs --still thumb1:0 --out <dir>
import { C, el } from '/engine/js/core.js';
import { place, Lobe, canvas2d } from '/engine/js/kit.js';
import { pose, project, drawDots } from './lib/walker.js';

export default function build(ctx) {
  const L = ctx.layer('t', 1);
  L.style.background = `radial-gradient(1300px 900px at 68% 46%, #1C2550 0%, #131A3A 45%, ${C.ink} 100%)`;
  const { g } = canvas2d(L);
  const view = { cx: 1300, cy: 1000, scale: 500, yaw: 38 };
  for (let k = 6; k >= 1; k--) drawDots(g, project(pose(0.02 - k * 0.035), view), { r: 18, alpha: 0.07 + 0.03 * (6 - k), glow: false, color: C.sun });
  drawDots(g, project(pose(0.02), view), { r: 20, color: C.paper });
  const t = el('div', 't-display', { fontSize: '200px', lineHeight: '0.88', color: C.paper, letterSpacing: '-0.03em', whiteSpace: 'pre', textAlign: 'left' }, `12 DOTS.\n<span style="color:${C.sun}">1 PERSON?</span>`);
  L.appendChild(t); place(t, 520, 470);
  const lobe = Lobe(L, { x: 1760, y: 840, size: 250 }); lobe.look(-0.8, -0.6); lobe.wide(1);
}
