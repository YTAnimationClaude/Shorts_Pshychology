// The little Lobe scene (c1, beat `scene`) and its replay as plain shapes (c6, beat `replay`). Same tracks in both.
// Local scene time u = 0..7 s. The rectangle is in front of the circle (Lobe hides behind it).
import { C, clamp } from '/engine/js/core.js';
import { track, headingAt, triangle, sstep } from './walker.js';

export const RECT = { x: 470, y: 420, w: 250, h: 400, color: '#CFC9BC', shade: '#B4AD9F' };   // top-left corner, size
export const LOBE_SIZE = 250;          // kit Lobe size in c1; the plain circle uses radius CIRC_R
export const CIRC_R = 112;
export const TRI_SIZE = 230;
// Lobe / circle centre
export const LOBE_T = track([
  [0, 1000, 640], [1.85, 1000, 640], [2.05, 950, 560], [2.3, 880, 600], [2.75, 680, 640], [3.05, 600, 650], [4.5, 600, 650],
  [5.4, 690, 650], [6.1, 720, 650], [7, 725, 650],
]);
// triangle centre (enters from the right)
export const TRI_T = track([
  [0, 2150, 640], [1.0, 2100, 640], [1.75, 1350, 640], [2.2, 1290, 645], [3.2, 1300, 640], [3.9, 1200, 640], [4.6, 1190, 640],
  [5.8, 1210, 640], [6.3, 1380, 640], [7.0, 2250, 620],
]);
// eye behaviour for the kit Lobe in c1: look (dx, dy) and wide (0..1)
export function lobeEyes(u) {
  const tx = TRI_T.at(u)[0];
  let dx = 0.9, dy = 0, wide = 0;
  if (u < 1.2) { dx = 0.2 + 0.1 * Math.sin(u * 3); dy = 0.1; }
  if (u > 1.5) dx = 1;
  if (u > 1.9 && u < 3.0) wide = sstep((u - 1.9) / 0.12);
  if (u >= 3.0) wide = 1 - sstep((u - 4.8) / 0.6) * 0.6;
  if (u > 6.3) { dx = 1; dy = -0.1; wide = 0.4 - 0.4 * sstep((u - 6.4) / 0.4); }
  if (tx > 1900 && u > 6.6) dx = 0.8;
  return { dx, dy, wide };
}
// triangle heading: faces left (toward the circle) while approaching, turns to leave
export function triAngle(u) {
  if (u < 5.9) return Math.PI;
  return Math.PI - Math.PI * sstep((u - 5.9) / 0.45);
}
export function drawRect(g, alpha = 1) {
  g.save(); g.globalAlpha = alpha;
  g.fillStyle = 'rgba(3,5,16,.4)'; g.beginPath(); g.ellipse(RECT.x + RECT.w / 2 + 10, RECT.y + RECT.h + 8, RECT.w * 0.6, 16, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = RECT.color; g.beginPath(); g.roundRect(RECT.x, RECT.y, RECT.w, RECT.h, 18); g.fill();
  g.fillStyle = RECT.shade; g.beginPath(); g.roundRect(RECT.x + RECT.w - 22, RECT.y, 22, RECT.h, [0, 18, 18, 0]); g.fill();
  g.restore();
}
export function drawTri(g, u, alpha = 1, color = C.paper) {
  const [x, y] = TRI_T.at(u);
  g.save(); g.globalAlpha = alpha * 0.4; g.fillStyle = '#030510'; g.beginPath(); g.ellipse(x, y + TRI_SIZE * 0.48, TRI_SIZE * 0.42, 12, 0, 0, Math.PI * 2); g.fill(); g.restore();
  triangle(g, x, y, TRI_SIZE, triAngle(u), color, alpha);
}
// the replay circle: coral disc with two plain paper dots (no pupils, no lids)
export function drawCircle(g, u, alpha = 1) {
  const [x, y] = LOBE_T.at(u);
  g.save(); g.globalAlpha = alpha;
  g.fillStyle = 'rgba(3,5,16,.4)'; g.beginPath(); g.ellipse(x, y + CIRC_R + 8, CIRC_R * 0.6, 12, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = C.coral; g.beginPath(); g.arc(x, y, CIRC_R, 0, Math.PI * 2); g.fill();
  g.fillStyle = C.paper; g.beginPath(); g.arc(x - 30, y - 12, 14, 0, Math.PI * 2); g.arc(x + 30, y - 12, 14, 0, Math.PI * 2); g.fill();
  g.restore();
}
export { clamp };
