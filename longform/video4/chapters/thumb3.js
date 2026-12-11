// Thumbnail 3 "THEY'RE LINED UP": the flash-lag ring with the yellow and cyan dots and a dashed line from the
// cross through both (what was really on screen in every flash frame).
import { C, el } from '/engine/js/core.js';
import { place } from '/engine/js/kit.js';
import { FL, onRing, dot, cross } from './lib/flashlag.js';
export default function build(ctx) {
  const L = ctx.layer('t', 1);
  L.style.background = `radial-gradient(1300px 900px at 70% 46%, #1C2550 0%, #131A3A 45%, ${C.ink} 100%)`;
  const cv = document.createElement('canvas'); cv.width = 1920; cv.height = 1080; cv.className = 'abs'; L.appendChild(cv);
  const g = cv.getContext('2d'), cx = 1340, cy = 560, s = 1.08, a = (42 * Math.PI) / 180, R = FL.R * s;
  g.strokeStyle = 'rgba(244,241,234,0.16)'; g.lineWidth = 6; g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
  cross(g, cx, cy, 1.6);
  const [x1, y1] = onRing(a, 50, cx, cy), [x2, y2] = onRing(a, (FL.RF + 110) * s, cx, cy);
  g.strokeStyle = C.sun; g.lineWidth = 10; g.lineCap = 'round'; g.setLineDash([26, 22]);
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.setLineDash([]);
  dot(g, ...onRing(a, R, cx, cy), C.sun, s * 1.2);
  dot(g, ...onRing(a, FL.RF * s, cx, cy), C.cyan, s * 1.2);
  const t = el('div', 't-display', { fontSize: '230px', lineHeight: '0.86', color: C.paper, letterSpacing: '-0.03em', whiteSpace: 'pre', textAlign: 'left' }, `THEY'RE\n<span style="color:${C.sun}">LINED\nUP</span>`);
  L.appendChild(t); place(t, 420, 540);
}
