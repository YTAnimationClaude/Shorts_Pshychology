// Thumbnail 3 "THERE'S NO GREEN": the c6 lilac ring on gray, with ONE green dot drawn in where the gap is
// (thumbnail only: in the chapter there is never a green pixel).
import { C, el, svg } from '/engine/js/core.js';
import { place } from '/engine/js/kit.js';
function soft(g, x, y, rgb, R = 54, sig = 20) {
  const ext = R + 3 * sig, gr = g.createRadialGradient(x, y, 0, x, y, ext);
  for (let i = 0; i <= 16; i++) { const d = (i / 16) * ext; const a = d < R - sig ? 1 : Math.exp(-((d - (R - sig)) ** 2) / (2 * sig * sig)); gr.addColorStop(i / 16, `rgba(${rgb},${a.toFixed(3)})`); }
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, ext, 0, Math.PI * 2); g.fill();
}
export default function build(ctx) {
  const L = ctx.layer('t', 1);
  L.style.background = `radial-gradient(1300px 900px at 25% 46%, #1C2550 0%, #131A3A 45%, ${C.ink} 100%)`;
  const PX = 840, cv = document.createElement('canvas'); cv.width = 1920 - PX; cv.height = 1080; cv.className = 'abs'; cv.style.left = PX + 'px';
  L.appendChild(cv); const g = cv.getContext('2d');
  g.fillStyle = '#B4B4B4'; g.beginPath(); g.roundRect(0, 0, cv.width + 60, 1080, [60, 0, 0, 60]); g.fill();
  const cx = (1920 - PX) / 2 + 10, cy = 540, r = 380;
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI * 2) / 12, x = cx + r * Math.sin(a), y = cy - r * Math.cos(a);
    if (i === 8) soft(g, x, y, '70,215,90', 62, 18); else soft(g, x, y, '216,143,216');
  }
  g.fillStyle = '#000'; g.fillRect(cx - 18, cy - 5, 36, 10); g.fillRect(cx - 5, cy - 18, 10, 36);
  const t = el('div', 't-display', { fontSize: '220px', lineHeight: '0.84', color: C.paper, letterSpacing: '-0.03em', whiteSpace: 'pre', textAlign: 'left' }, `THERE'S\nNO\n<span style="color:${C.sun}">GREEN</span>`);
  L.appendChild(t); place(t, 420, 540);
}
