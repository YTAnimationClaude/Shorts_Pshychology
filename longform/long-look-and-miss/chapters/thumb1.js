// Thumbnail 1 "FIND THE YELLOW T": a crowded letter field on the left two thirds (yellow Ls, cyan Ts at ~90 px, one
// yellow T low in the middle, not obvious), Lobe peeking in from the right with wide eyes, the hook top-left on a dark band.
// No clock, no key.
import { C, el } from '/engine/js/core.js';
import { place, Lobe, stageColors } from '/engine/js/kit.js';
import { drawItem, prng } from './lib/search.js';

export default function build(ctx) {
  const L = ctx.layer('t', 1);
  const sc = stageColors(0);
  L.style.background = `radial-gradient(1300px 900px at 40% 55%, ${sc.ink3} 0%, ${sc.ink2} 45%, ${C.ink} 100%)`;
  const cv = document.createElement('canvas'); cv.width = 1920; cv.height = 1080; cv.className = 'abs'; L.appendChild(cv);
  const g = cv.getContext('2d');
  // the field card
  g.fillStyle = '#141B38'; g.beginPath(); g.roundRect(-40, 300, 1460, 820, 40); g.fill();
  // letters: jittered grid, 9 columns x 5 rows inside x 40-1300, y 360-1060
  const R = prng('thumb1'), ROT = [0, 90, 180, 270];
  const cols = 9, rows = 5, x0 = 70, x1 = 1290, y0 = 380, y1 = 1040;
  const TC = 5, TR = 3;   // the yellow T: row 4 of 5, column 6 of 9
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = x0 + (c + 0.5) * ((x1 - x0) / cols) + (R() - 0.5) * 34, y = y0 + (r + 0.5) * ((y1 - y0) / rows) + (R() - 0.5) * 30;
    const rot = ROT[Math.floor(R() * 4)];
    const isT = c === TC && r === TR, yellow = isT || R() < 0.5;
    drawItem(g, { kind: isT ? 'T' : yellow ? 'L' : 'T', x, y, rot: isT ? 90 : rot, color: yellow ? C.sun : C.cyan, size: 90 });
  }
  // dark band behind the text (top-left)
  const band = el('div', 'abs', { left: '0px', top: '0px', width: '1920px', height: '340px', background: 'linear-gradient(180deg, rgba(7,11,28,.96) 0%, rgba(7,11,28,.9) 82%, rgba(7,11,28,0) 100%)' });
  L.appendChild(band);
  const t = el('div', 't-display', { fontSize: '168px', lineHeight: '0.9', color: C.paper, letterSpacing: '-0.02em', whiteSpace: 'pre', textAlign: 'left' },
    `FIND THE\n<span style="color:${C.sun}">YELLOW T</span>`);
  L.appendChild(t); place(t, 90, 168, { xPercent: 0 });
  const lobe = Lobe(L, { x: 1690, y: 700, size: 600, shadow: false }); lobe.wide(1); lobe.look(-1, 0.3); gsap.set(lobe, { rotation: -14 });
  // the field card's edge in front of Lobe's lower left, so Lobe peeks out from behind it
  const edge = el('div', 'abs', { left: '1300px', top: '300px', width: '120px', height: '820px', borderRadius: '0 40px 40px 0', background: '#141B38' }); L.appendChild(edge);
}
