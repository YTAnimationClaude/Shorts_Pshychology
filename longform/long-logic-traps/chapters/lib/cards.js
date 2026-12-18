// Shared puzzle cards for long-logic-traps (c2_cards, c6_bar, thumb1).
// puzzleCard(parent, { x, y, w, h, text, size, color, fill }) -> a paper card (DOM) with a big centred face.
//   node.face  : the face element (text node); node.setFace(text, color) swaps it (use at a moment the card is edge-on).
//   node.mark  : a ring element around the card (sun), hidden; node.markIn(tl, at) / node.markOut(tl, at).
// flipTo(tl, node, at, text, { color, dur }) : a flip (scaleX 1 -> 0 -> 1) with the face changed at the edge-on moment.
// Sizes: default 250 x 350, face 170 px Bricolage. Colors: ink text on paper; E/7-style emphasis is the caller's job.
import { C, el } from '/engine/js/core.js';
import { place } from '/engine/js/kit.js';

export function puzzleCard(parent, { x = 960, y = 540, w = 250, h = 350, text = 'E', size = 170, color = C.ink, fill = C.paper, radius = 30 } = {}) {
  const n = el('div', '', { width: w + 'px', height: h + 'px' });
  const body = el('div', 'abs', { left: 0, top: 0, width: w + 'px', height: h + 'px', background: fill, borderRadius: radius + 'px',
    boxShadow: '0 30px 50px rgba(2,4,14,.5), 0 6px 0 rgba(2,4,14,.35), inset 3px 3px 0 rgba(255,255,255,.6), inset -6px -8px 0 rgba(160,150,130,.28)' });
  const face = el('div', 't-display abs', { left: 0, top: 0, width: w + 'px', height: h + 'px', display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: size + 'px', color, lineHeight: 1, textAlign: 'center', whiteSpace: 'pre-line' }, text);
  const mark = el('div', 'abs', { left: '-16px', top: '-16px', width: (w + 32) + 'px', height: (h + 32) + 'px', borderRadius: (radius + 14) + 'px',
    border: `10px solid ${C.sun}`, boxSizing: 'border-box', opacity: 0 });
  n.appendChild(mark); n.appendChild(body); n.appendChild(face);
  parent.appendChild(n); place(n, x, y);
  n.face = face; n.mark = mark; n.body = body;
  n.setFace = (t, c) => { face.textContent = t; if (c) face.style.color = c; };
  n.markIn = (tl, at) => tl.fromTo(mark, { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(1.6)', immediateRender: false }, at);
  n.markOut = (tl, at) => tl.to(mark, { opacity: 0, duration: 0.2, ease: 'none' }, at);
  return n;
}

// Flip with a face change at the edge-on moment. The face text/color changes are set through tl.call-free
// tweens (gsap.set at a time works when seeking: we use two text layers would be heavier; instead toggle via
// an onUpdate-free approach: a second face that crossfades exactly at the edge-on point).
export function flipTo(tl, node, at, text, { color = C.ink, size = null, dur = 0.5 } = {}) {
  const f2 = node.face.cloneNode(false);
  f2.textContent = text; f2.style.color = color; if (size) f2.style.fontSize = size + 'px';
  node.appendChild(f2); gsap.set(f2, { autoAlpha: 0 });
  const prev = node._top || node.face; node._top = f2;
  const half = dur / 2;
  tl.to(node, { scaleX: 0, duration: half, ease: 'power2.in' }, at);
  tl.set(prev, { autoAlpha: 0 }, at + half);
  tl.set(f2, { autoAlpha: 1 }, at + half);
  tl.to(node, { scaleX: 1, duration: half, ease: 'power2.out' }, at + half);
  return f2;
}
