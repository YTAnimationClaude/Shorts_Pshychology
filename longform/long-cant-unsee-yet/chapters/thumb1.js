// Thumbnail 1 "CAN YOU SEE IT?": picture A two-tone big on the right on its card (never in colour, never named),
// huge text left, Lobe squinting at the picture. Render: LF_VIDEO=long-cant-unsee-yet node tools/render.cjs --still thumb1:0 --free
import { C, el } from '/engine/js/core.js';
import { place, Lobe } from '/engine/js/kit.js';
import { drawTwoTone } from './lib/twotone.js';

export default function build(ctx) {
  const L = ctx.layer('t', 1);
  L.style.background = `radial-gradient(1300px 900px at 68% 46%, #1C2550 0%, #131A3A 45%, ${C.ink} 100%)`;
  const S = 820, X = 1010, Y = 128;
  const wrap = el('div', 'abs', { left: X - 8 + 'px', top: Y - 8 + 'px', width: S + 16 + 'px', height: S + 16 + 'px', background: '#CFC9BC', borderRadius: '14px',
    boxShadow: '0 40px 70px rgba(2,4,14,.6), 0 8px 0 rgba(2,4,14,.35)' });
  const cv = document.createElement('canvas'); cv.width = S; cv.height = S;
  Object.assign(cv.style, { position: 'absolute', left: '8px', top: '8px', display: 'block', borderRadius: '6px' });
  wrap.appendChild(cv); L.appendChild(wrap);
  drawTwoTone(cv.getContext('2d'), 'A', { x: 0, y: 0, size: S });
  gsap.set(wrap, { rotation: 2, transformOrigin: '50% 50%' });
  const t = el('div', 't-display', { fontSize: '230px', lineHeight: '0.86', color: C.paper, letterSpacing: '-0.03em', whiteSpace: 'pre', textAlign: 'left' },
    `CAN YOU\n<span style="color:${C.sun}">SEE</span> IT?`);
  L.appendChild(t); place(t, 500, 360);
  const lobe = Lobe(L, { x: 330, y: 790, size: 300 }); lobe.look(1, -0.35); lobe.lid(0.45);
}
