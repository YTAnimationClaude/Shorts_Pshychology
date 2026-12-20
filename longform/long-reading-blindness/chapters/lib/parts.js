// Shared parts for long-reading-blindness: still panel, signs, the six hidden mistakes, passages, word-block strips.
// Pure building / drawing; timing lives in the chapters.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { stageColors, place, headline, card } from '/engine/js/kit.js';

export const sstep = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };
export const outCubic = (u) => { u = clamp(u); return 1 - Math.pow(1 - u, 3); };

// Opaque still panel (stage colours at hue 0, no motes, no grid). Starts hidden unless visible.
export function stillPanel(parent, { visible = false } = {}) {
  const sc = stageColors(0);
  const n = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
  n.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
  parent.appendChild(n); gsap.set(n, { autoAlpha: visible ? 1 : 0 }); return n;
}

// A fixed-size box centred on (x, y).
export function box(parent, x, y, w, h) {
  const n = el('div', 'abs', { width: w + 'px', height: h + 'px' }); parent.appendChild(n);
  gsap.set(n, { x, y, xPercent: -50, yPercent: -50 }); return n;
}

// ---------------------------------------------------------------- frame 0: the headline and the three signs
export const HEAD0 = { text: 'Can you *read* this?', x: 960, y: 150, size: 120, width: 1700 };
export const SIGNS = [
  { x: 390, lines: ['PARIS', 'IN THE', 'THE SPRING'], dup: [[1, 1], [2, 0]] },
  { x: 960, lines: ['ONCE', 'IN A', 'A LIFETIME'], dup: [[1, 1], [2, 0]] },
  { x: 1530, lines: ['A BIRD', 'IN THE', 'THE HAND'], dup: [[1, 1], [2, 0]] },
];
export const SIGN_Y = 600;
// One triangle sign: sun triangle (rounded), ink text in three lines. Returns the node; node.words[line][word] spans.
export function sign(parent, spec, { y = SIGN_Y, scale = 1 } = {}) {
  const W = 500, Hh = 440;
  const n = el('div', 'abs', { width: W + 'px', height: Hh + 'px' }); parent.appendChild(n);
  gsap.set(n, { x: spec.x, y, xPercent: -50, yPercent: -50, scale });
  const s = svg('svg', { width: W, height: Hh, viewBox: `0 0 ${W} ${Hh}` }); s.style.overflow = 'visible'; n.appendChild(s);
  s.appendChild(svg('ellipse', { cx: 250, cy: 432, rx: 210, ry: 14, fill: 'rgba(3,5,16,.45)' }));
  s.appendChild(svg('path', { d: 'M250 14 Q262 14 270 28 L486 392 Q494 408 476 410 L24 410 Q6 408 14 392 L230 28 Q238 14 250 14 Z', fill: '#D9A514', transform: 'translate(6 8)' }));
  s.appendChild(svg('path', { d: 'M250 14 Q262 14 270 28 L486 392 Q494 408 476 410 L24 410 Q6 408 14 392 L230 28 Q238 14 250 14 Z', fill: C.sun }));
  s.appendChild(svg('path', { d: 'M250 44 L460 396 L40 396 Z', fill: 'none', stroke: C.ink, 'stroke-width': 7, 'stroke-linejoin': 'round', opacity: 0.85 }));
  const LY = [190, 262, 334], SZ = [54, 54, 54];
  n.words = spec.lines.map((ln, i) => {
    const row = el('div', 't-display abs', { left: '0px', top: LY[i] - SZ[i] * 0.55 + 'px', width: W + 'px', textAlign: 'center', fontSize: SZ[i] + 'px', color: C.ink, whiteSpace: 'nowrap', lineHeight: 1.1 });
    const spans = ln.split(' ').map((w) => el('span', '', { display: 'inline-block', margin: '0 .13em' }, w));
    spans.forEach((sp) => row.appendChild(sp)); n.appendChild(row); return spans;
  });
  return n;
}
export function signs(parent, opts = {}) { return SIGNS.map((s) => sign(parent, s, opts)); }

// ---------------------------------------------------------------- the six hidden mistakes (open loop)
// Each: headline text (kit markup, '\n' = line break), position and size; dup = indices of the doubled pair in
// headline .words (0-based over all words), missingAt = index of the word BEFORE which THE is missing.
export const ERR = {
  E1: { text: 'They missed it\nabout half the\nthe time', x: 960, y: 250, size: 96, width: 1300, dup: [5, 6] },
  E2: { text: '_Your_ _brain_ reads what it\nit expects', x: 960, y: 250, size: 104, width: 1700, dup: [4, 5] },
  E3: { text: 'Count every T in\nin this text', x: 960, y: 300, size: 110, width: 1500, dup: [3, 4] },
  E4: { text: 'Letters slip by in a\na common word', x: 960, y: 200, size: 96, width: 1500, dup: [4, 5] },
  E6: { text: 'Your eyes jump across page', x: 960, y: 170, size: 96, width: 1750, missingAt: 4 },
  E5: { text: 'Picked up out of\nof the corner of your eye', x: 960, y: 200, size: 92, width: 1500, dup: [3, 4] },
};
export function errHead(parent, key, over = {}) {
  const e = { ...ERR[key], ...over };
  const h = headline(parent, e.text, { x: e.x, y: e.y, size: e.size, width: e.width });
  h.spec = e; return h;
}

// ---------------------------------------------------------------- text helpers
// A paper card with Inter text; every letter t/T wrapped in a span (.tees), words in spans (.wordSpans).
export const PASSAGE = 'The best time to visit the old harbor is just after the storm, when the boats rest at the edge of the water and the gulls start to come back. Most of the town is still asleep, but the bakery on the corner is open, and the smell of bread drifts out to the sea.';
export function textCard(parent, text, { x = 960, y = 520, w = 1560, h = 600, size = 54, pad = 56, lh = 1.42, color = C.ink, fill = C.paper, align = 'left', markT = false } = {}) {
  const c = card(parent, { x, y, w, h, fill, radius: 30 });
  const body = el('div', 't-body abs', { left: pad + 'px', top: pad + 'px', width: w - pad * 2 + 'px', fontSize: size + 'px', lineHeight: lh, color, textAlign: align, fontWeight: 600 });
  c.appendChild(body);
  c.tees = []; c.theTees = []; c.wordSpans = [];
  text.split(' ').forEach((w, i) => {
    const ws = el('span', '', { whiteSpace: 'nowrap' });
    const isThe = w.toLowerCase().replace(/[^a-z]/g, '') === 'the';
    for (const ch of w) {
      if (markT && (ch === 't' || ch === 'T')) { const sp = el('span', '', { borderRadius: '6px' }, ch); ws.appendChild(sp); c.tees.push(sp); if (isThe) c.theTees.push(sp); }
      else ws.appendChild(document.createTextNode(ch));
    }
    ws.isThe = isThe; ws.word = w;
    body.appendChild(ws); c.wordSpans.push(ws);
    body.appendChild(document.createTextNode(' '));
  });
  return c;
}

// Jumbled versions of the "famous email" sentence (deterministic).
export const EMAIL = 'According to a famous email, it does not matter in what order the letters in a word are. The only important thing is that the first and last letter are in the right place.';
function shuffleMid(w, seed) {
  const m = /^([A-Za-z]+)([^A-Za-z]*)$/.exec(w); if (!m || m[1].length < 4) return w;
  const a = m[1], mid = a.slice(1, -1).split('');
  let s = seed; const R = () => ((s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  for (let k = 0; k < 6; k++) { for (let i = mid.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [mid[i], mid[j]] = [mid[j], mid[i]]; } if (mid.join('') !== a.slice(1, -1) || new Set(mid).size === 1) break; }
  return a[0] + mid.join('') + a[a.length - 1] + m[2];
}
function swapStart(w) {
  const m = /^([A-Za-z]+)([^A-Za-z]*)$/.exec(w); if (!m || m[1].length < 4) return w;
  const a = m[1]; let b = a[1] + a[0] + a.slice(2);
  if (a[0] === a[0].toUpperCase()) b = b[0].toUpperCase() + b[1].toLowerCase() + b.slice(2);
  return b + m[2];
}
export const JUMBLE_MID = EMAIL.split(' ').map((w, i) => shuffleMid(w, 7 + i * 31)).join(' ');
export const JUMBLE_START = EMAIL.split(' ').map(swapStart).join(' ');

// ---------------------------------------------------------------- word blocks (a sentence drawn without words)
// widths in px; returns {node, blocks:[{el,x,w}], y}. Blocks are rounded rects (paper at 85%); `sun` indices sun.
export function blockStrip(parent, widths, { x = 960, y = 600, h = 46, gap = 26, color = 'rgba(244,241,234,.82)', sun = [], labels = {} } = {}) {
  const total = widths.reduce((a, b) => a + b, 0) + gap * (widths.length - 1);
  const n = el('div', 'abs', { width: total + 'px', height: h + 'px' }); parent.appendChild(n);
  gsap.set(n, { x, y, xPercent: -50, yPercent: -50 });
  let cx = 0; const blocks = widths.map((w, i) => {
    const b = el('div', 'abs', { left: cx + 'px', top: '0px', width: w + 'px', height: h + 'px', borderRadius: h / 2 + 'px', background: sun.includes(i) ? C.sun : color });
    if (labels[i]) b.appendChild(el('div', 't-display abs', { left: 0, top: (h - 40) / 2 - 2 + 'px', width: w + 'px', textAlign: 'center', fontSize: '40px', color: C.ink, lineHeight: 1.1 }, labels[i]));
    n.appendChild(b); const r = { el: b, x: x - total / 2 + cx + w / 2, w }; cx += w + gap; return r;
  });
  return { node: n, blocks, y, total };
}

// Chip: rounded pill with display text.
export function chip(parent, text, { x, y, w = 360, h = 110, color = C.cyan, fill = C.ink3, size = 60 } = {}) {
  const c = card(parent, { x, y, w, h, fill, rim: 'rgba(120,140,255,.35)', radius: h / 2 });
  c.appendChild(el('div', 't-display abs', { left: 0, top: (h - size) / 2 - 2 + 'px', width: w + 'px', textAlign: 'center', fontSize: size + 'px', color, lineHeight: 1.05, whiteSpace: 'nowrap' }, text));
  return c;
}

// Canvas ring that pops in at t0 and fades from t1.
export function drawRing(g, x, y, t, t0, { r = 60, color = C.sun, w = 9, t1 = Infinity, rx = null, ry = null } = {}) {
  if (t < t0 || t > t1 + 0.25) return;
  const u = clamp((t - t0) / 0.3), a = Math.min(u * 1.5, 1) * (1 - clamp((t - t1) / 0.25)), k = 1.5 - 0.5 * outCubic(u);
  g.save(); g.globalAlpha = a; g.strokeStyle = color; g.lineWidth = w;
  g.beginPath(); g.ellipse(x, y, (rx || r) * k, (ry || r) * k, 0, 0, Math.PI * 2); g.stroke(); g.restore();
}
