// Shared helpers for long-faces-never-drawn chapters: objects as DOM nodes (a canvas each) so GSAP can pop, move and
// scale them; the hidden-face background pieces; a small speech bubble; a counter chip.
import { C, el } from '/engine/js/core.js';
import { place } from '/engine/js/kit.js';
import { drawThing, drawHidden } from './things.js';

// An object face as its own canvas node, centred on (x, y), `size` px wide (the object's 300-px box scaled to size).
export function thing(parent, kind, x, y, size = 300, opt = {}) {
  const pad = 1.3, W = Math.round(size * pad), H = Math.round(size * pad * (opt.tall || 1.12));
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; cv.className = 'abs';
  const g = cv.getContext('2d');
  const s = size / 300;
  drawThing(g, kind, W / 2, H / 2, s, opt);
  parent.appendChild(cv); place(cv, x, y);
  cv.redraw = (o2) => { g.clearRect(0, 0, W, H); drawThing(g, kind, W / 2, H / 2, s, { ...opt, ...o2 }); };
  return cv;
}

// A hidden-face background piece as a canvas node (about 560 x 460 at s = 1), muted by `alpha`.
export function hidden(parent, which, x, y, s = 1, alpha = 0.55) {
  const W = Math.round(600 * s), H = Math.round(480 * s);
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; cv.className = 'abs';
  drawHidden(cv.getContext('2d'), which, W / 2, H / 2, s, alpha);
  parent.appendChild(cv); place(cv, x, y); return cv;
}

// A rounded speech bubble (ink fill, paper or sun text).
export function bubble(parent, text, { x, y, size = 64, color = C.sun, fill = '#141B38' } = {}) {
  const n = el('div', 't-display', { fontSize: size + 'px', color, background: fill, padding: `${size * 0.22}px ${size * 0.42}px ${size * 0.1}px`, borderRadius: size * 0.5 + 'px', whiteSpace: 'nowrap', boxShadow: '0 18px 40px rgba(2,4,14,.45)' }, text);
  parent.appendChild(n); place(n, x, y); return n;
}

// A dark rounded card behind a group of objects (the "stage" a test sits on).
export function tray(parent, { x = 960, y = 520, w = 1500, h = 760, fill = '#141B38', radius = 40 } = {}) {
  const n = el('div', '', { width: w + 'px', height: h + 'px', background: fill, borderRadius: radius + 'px', boxShadow: '0 30px 60px rgba(2,4,14,.45), inset 3px 3px 0 rgba(120,140,255,.18)' });
  parent.appendChild(n); place(n, x, y); return n;
}

// Lobe without the lowest brain fold, which reads as a smile: the video says Lobe has "no nose, no mouth".
export function noMouth(lobe) { const folds = lobe.inner && lobe.inner.children[1]; if (folds && folds.lastChild) folds.lastChild.remove(); return lobe; }
