// Thumbnail 1 "YOU'RE SEEING THE PAST": the flash-lag ring, the cyan flash drawn clearly BEHIND the yellow dot
// (thumbnail only: in the video the two are always lined up), a motion trail on the yellow dot.
import { C, el } from '/engine/js/core.js';
import { place } from '/engine/js/kit.js';
import { FL, onRing, dot, cross } from './lib/flashlag.js';
export default function build(ctx) {
  const L = ctx.layer('t', 1);
  L.style.background = `radial-gradient(1300px 900px at 70% 46%, #1C2550 0%, #131A3A 45%, ${C.ink} 100%)`;
  const cv = document.createElement('canvas'); cv.width = 1920; cv.height = 1080; cv.className = 'abs'; L.appendChild(cv);
  const g = cv.getContext('2d'), cx = 1340, cy = 540, s = 1.12, a = (58 * Math.PI) / 180, R = FL.R * s;
  g.strokeStyle = 'rgba(244,241,234,0.16)'; g.lineWidth = 6; g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke();
  for (let i = 0; i < 40; i++) {           // motion trail behind the yellow dot
    const aa = a - (i / 40) * 0.9; g.strokeStyle = `rgba(255,210,63,${(0.55 * (1 - i / 40)).toFixed(3)})`; g.lineWidth = 2 * FL.DOT * s * (1 - i / 60);
    g.beginPath(); g.arc(cx, cy, R, aa - 0.03 - Math.PI / 2, aa - Math.PI / 2); g.stroke();
  }
  cross(g, cx, cy, 1.6);
  dot(g, ...onRing(a - 0.62, FL.RF * s, cx, cy), C.cyan, s * 1.15);
  dot(g, ...onRing(a, R, cx, cy), C.sun, s * 1.15);
  const t = el('div', 't-display', { fontSize: '215px', lineHeight: '0.86', color: C.paper, letterSpacing: '-0.03em', whiteSpace: 'pre', textAlign: 'left' }, `YOU'RE\nSEEING\nTHE <span style="color:${C.sun}">PAST</span>`);
  L.appendChild(t); place(t, 430, 540);
}
