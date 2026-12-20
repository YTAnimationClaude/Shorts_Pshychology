// Shared helpers for long-working-memory: letter tiles, the four "places", the counting panel (Brown-Peterson rounds),
// the calm still panel for viewer holds, and small marks. Used by c1, c3, c5, c6 and the thumbnail.
import { C, el, svg } from '/engine/js/core.js';
import { stageColors, stageProgress, label, headline, thinkRing, fx, svgLayer } from '/engine/js/kit.js';

export function kit(ctx) {
  const { tl } = ctx;
  const show = (n, at, d = 0.3) => tl.fromTo(n, { autoAlpha: 0 }, { autoAlpha: 1, duration: d, ease: 'none', immediateRender: false }, at);
  const hide = (n, at, d = 0.3) => tl.to(n, { autoAlpha: 0, duration: d, ease: 'none' }, at);
  // calm still panel for the viewer's holds (covers the drifting grid and motes)
  const still = (parent, tIn, tOut, dIn = 0.5, dOut = 0.5) => {
    const sc = stageColors(stageProgress(ctx, ctx.T0 + tIn));
    const p = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
    p.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
    parent.appendChild(p); gsap.set(p, { autoAlpha: 0 }); show(p, tIn, dIn); hide(p, tOut, dOut);
    return p;
  };
  // a think ring that runs from a to b (shown just before, hidden just after)
  const think = (parent, a, b, { x = 960, y = 860, r = 44 } = {}) => {
    const ring = thinkRing(parent, { x, y, r, width: 11 }); gsap.set(ring, { autoAlpha: 0 });
    show(ring, a - 0.15, 0.15); ring.run(tl, a, b - a); hide(ring, b, 0.15);
    return ring;
  };
  return { show, hide, still, think };
}

// One letter tile (paper card, ink letter) or a "?" tile. Returns the div (centre-placed with gsap x/y).
export function tile(parent, ch, { x, y, s = 180, fill = C.paper, color = C.ink, font = 0.72 } = {}) {
  const n = el('div', 't-display abs', {
    left: '0px', top: '0px', width: s + 'px', height: s * 1.12 + 'px', borderRadius: Math.round(s * 0.16) + 'px', background: fill, color,
    fontSize: Math.round(s * font) + 'px', lineHeight: s * 1.12 + 'px', textAlign: 'center',
    boxShadow: `0 ${Math.round(s * 0.12)}px ${Math.round(s * 0.2)}px rgba(2,4,14,.5), 0 ${Math.round(s * 0.035)}px 0 rgba(2,4,14,.35), inset 3px 3px 0 rgba(255,255,255,.55)`,
  }, ch);
  parent.appendChild(n); gsap.set(n, { x: x - s / 2, y: y - s * 0.56 });
  return n;
}

// A row of tiles centred on (cx, y). groups: array of strings (each string = letters packed together; a gap between groups).
export function tileRow(parent, groups, { cx = 960, y = 520, s = 150, gap = 18, groupGap = 70, fill = C.paper, color = C.ink, font = 0.72 } = {}) {
  const n = groups.reduce((a, g) => a + g.length, 0);
  const width = n * s + (n - groups.length) * gap + (groups.length - 1) * groupGap;
  let x = cx - width / 2 + s / 2; const tiles = [];
  groups.forEach((g, gi) => {
    for (let i = 0; i < g.length; i++) { tiles.push(tile(parent, g[i], { x, y, s, fill, color, font })); x += s + (i < g.length - 1 ? gap : 0); }
    x += groupGap;
  });
  return tiles;
}

// pop a set of tiles in, staggered
export function popTiles(ctx, tiles, at, stagger = 0.08) {
  tiles.forEach((t, i) => fx.in(ctx.tl, t, at + i * stagger, { dur: 0.3 }));
}

// The four "places": four rounded slots (svg) centred on (cx, cy); returns {root, slots:[{x,y}], frames:[svg rect]}
export function places(parent, { cx = 960, cy = 560, s = 210, gap = 46, color = 'rgba(61,220,255,.85)', n = 4 } = {}) {
  const root = svgLayer(parent);
  const width = n * s + (n - 1) * gap;
  const slots = [], frames = [];
  for (let i = 0; i < n; i++) {
    const x = cx - width / 2 + s / 2 + i * (s + gap);
    root.appendChild(svg('rect', { x: x - s / 2 + 6, y: cy - s / 2 + 10, width: s, height: s, rx: 34, fill: 'rgba(2,4,14,.35)' }));
    const f = svg('rect', { x: x - s / 2, y: cy - s / 2, width: s, height: s, rx: 34, fill: 'rgba(20,28,64,.85)', stroke: color, 'stroke-width': 8, 'stroke-dasharray': '26 16' });
    root.appendChild(f); frames.push(f); slots.push({ x, y: cy });
  }
  return { root, slots, frames, s };
}

// An item that sits in a place: a digit/letter/word (text) or a colored square ({sq: color}).
export function item(parent, spec, { x, y, s = 150 } = {}) {
  let n;
  if (spec.sq) n = el('div', 'abs', { left: '0px', top: '0px', width: s * 0.72 + 'px', height: s * 0.72 + 'px', borderRadius: '14px', background: spec.sq, boxShadow: '0 12px 20px rgba(2,4,14,.45)' });
  else n = el('div', 't-display abs', { left: '0px', top: '0px', width: s + 'px', textAlign: 'center', fontSize: (spec.size || s * 0.8) + 'px', lineHeight: '1', color: spec.color || C.paper, whiteSpace: 'nowrap' }, spec.t);
  parent.appendChild(n);
  const w = spec.sq ? s * 0.72 : s, h = spec.sq ? s * 0.72 : (spec.size || s * 0.8);
  gsap.set(n, { x: x - w / 2, y: y - h / 2 - (spec.sq ? 0 : h * 0.06) });
  return n;
}

// The counting panel for a Brown-Peterson round: "COUNT BACK BY 3s" + the start number + "OUT LOUD", and a progress
// bar that runs through the hold. Shown from `a` (the start-number cue), the bar runs over hold {s, e}, hidden at `z`.
export function countPanel(ctx, parent, { start, a, hold, z }) {
  const { tl } = ctx;
  const root = el('div', 'layer'); parent.appendChild(root);
  const head = label(root, 'COUNT BACKWARDS BY 3s', { x: 960, y: 230, size: 64, color: C.cyan, weight: 800 });
  const num = el('div', 't-display abs', { left: '0px', top: '0px', width: '1000px', textAlign: 'center', fontSize: '300px', lineHeight: '1', color: C.sun }, String(start));
  root.appendChild(num); gsap.set(num, { x: 960 - 500, y: 330 });
  const step = el('div', 't-display abs', { left: '0px', top: '0px', fontSize: '120px', lineHeight: '1', color: C.cyan }, '−3');
  root.appendChild(step); gsap.set(step, { x: 1420, y: 420 });
  const loud = label(root, 'OUT LOUD', { x: 960, y: 700, size: 60, color: C.paper, weight: 800 });
  // progress bar
  const BX = 560, BW = 800, BY = 820;
  root.appendChild(el('div', 'abs', { left: BX + 'px', top: BY + 'px', width: BW + 'px', height: '16px', borderRadius: '8px', background: 'rgba(244,241,234,.16)' }));
  const fill = el('div', 'abs', { left: BX + 'px', top: BY + 'px', width: BW + 'px', height: '16px', borderRadius: '8px', background: C.sun, transformOrigin: '0 50%' });
  root.appendChild(fill); gsap.set(fill, { scaleX: 0 });
  const secs = label(root, '18 SECONDS', { x: 960, y: 890, size: 50, color: C.cyan, weight: 700 });
  gsap.set([head, num, step, loud, secs], { autoAlpha: 0 }); gsap.set(root, { autoAlpha: 0 });
  tl.fromTo(root, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, ease: 'none', immediateRender: false }, a - 0.55);
  fx.in(tl, head, a - 0.5); fx.in(tl, num, a - 0.1, { dur: 0.4 }); fx.in(tl, step, a + 0.5); fx.in(tl, loud, a + 0.9);
  fx.in(tl, secs, hold.s - 0.3);
  tl.fromTo(fill, { scaleX: 0 }, { scaleX: 1, duration: hold.e - hold.s, ease: 'none', immediateRender: false }, hold.s);
  ctx.sfx('pop', a - 0.05, { gain: 0.4 });
  tl.to(root, { autoAlpha: 0, duration: 0.3, ease: 'none' }, z);
  return { root, num, fill };
}

// mint check / coral cross (svg paths on a given svg root)
export function check(root, x, y, { s = 1, color = C.mint, width = 14 } = {}) {
  const p = svg('path', { d: `M${x - 34 * s} ${y + 2 * s} L${x - 10 * s} ${y + 26 * s} L${x + 36 * s} ${y - 26 * s}`, fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  root.appendChild(p); return p;
}
export function cross(root, x, y, { s = 1, color = C.coral, width = 14 } = {}) {
  const p = svg('path', { d: `M${x - 30 * s} ${y - 30 * s} L${x + 30 * s} ${y + 30 * s} M${x + 30 * s} ${y - 30 * s} L${x - 30 * s} ${y + 30 * s}`, fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round' });
  root.appendChild(p); return p;
}

// a chip: rounded outline box with text
export function chip(parent, text, { x, y, size = 48, color = C.cyan } = {}) {
  const n = el('div', 't-body', { fontSize: size + 'px', color, border: `4px solid ${color}`, borderRadius: '18px', padding: '4px 26px 6px', whiteSpace: 'nowrap', fontWeight: 700, letterSpacing: '.04em' }, text);
  parent.appendChild(n); gsap.set(n, { x, y, xPercent: -50, yPercent: -50 }); n.classList.add('abs'); return n;
}

// The frame-0 / ending picture: the four places filled with a digit, a letter, a colored square and a word, a fifth item
// (coral) tipping out at the right. Returns nodes so a chapter can animate them.
export const FOUR = [{ t: '7' }, { t: 'K' }, { sq: '#3DDCFF' }, { t: 'CAT', size: 92 }];
export function fourPicture(parent, { cx = 900, cy = 600, s = 200 } = {}) {
  const P = places(parent, { cx, cy, s, gap: 40 });
  const items = P.slots.map((p, i) => item(parent, FOUR[i], { x: p.x, y: p.y, s: s * 0.8 }));
  const extra = item(parent, { t: '9', color: C.coral }, { x: P.slots[3].x + s * 0.95, y: cy - s * 0.85, s: s * 0.7 });
  gsap.set(extra, { rotation: 18 });
  return { P, items, extra };
}
