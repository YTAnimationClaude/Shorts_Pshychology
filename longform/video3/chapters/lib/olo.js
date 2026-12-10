// Helpers for c7_olo, c8_beyond and the three thumbnails (written by the c7/c8 author).
//
//   CONE        the three cone tints used in the diagrams (reddish / greenish / bluish)
//   cone(parent, { x, y, size, color })        a flat cone-cell icon (0-size wrapper; .glow, .body for tweening)
//   unknown(parent, { x, y, w, h, label })     an EMPTY dashed frame with "?" (olo is never shown as a swatch)
//   picker(parent, { x, y, cx, cy, hex, title }) a sample ring at (x, y) and a callout card at (cx, cy) with the
//                                               swatch and its RGB in mono
//   fixDot(parent, x, y)                       the video's fixation dot (white 22 px disc, 5 px ink ring)
//   rgbOf(hex)                                 [r, g, b]
import { C, el, svg } from '/engine/js/core.js';
import { place, svgLayer } from '/engine/js/kit.js';

export const CONE = { L: '#EE6A55', M: '#5CC46F', S: '#5A82F0' };
export const CONE_DARK = { L: '#B9473A', M: '#3C9551', S: '#3B5FC2' };
export const rgbOf = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

// A cone photoreceptor: tapered outer segment on top, round inner segment, a short foot. Flat, lit from top-left.
export function cone(parent, { x = 960, y = 540, size = 200, color = CONE.L, dark = '#00000040', glowColor = null } = {}) {
  const wrap = el('div', 'abs', { width: '0px', height: '0px' }); parent.appendChild(wrap); gsap.set(wrap, { x, y });
  const gc = glowColor || color;
  const glow = el('div', 'abs', { left: -size * 1.1 + 'px', top: -size * 1.25 + 'px', width: size * 2.2 + 'px', height: size * 2.5 + 'px', borderRadius: '50%',
    background: `radial-gradient(closest-side, ${gc}cc 0%, ${gc}55 45%, ${gc}00 100%)` });
  wrap.appendChild(glow); gsap.set(glow, { autoAlpha: 0 });
  const h = size * 1.5;
  const s = svg('svg', { width: size, height: h, viewBox: '0 0 100 150' }); s.style.overflow = 'visible'; s.classList.add('abs');
  s.style.left = -size / 2 + 'px'; s.style.top = -h / 2 + 'px';
  s.appendChild(svg('ellipse', { cx: 50, cy: 147, rx: 30, ry: 4.5, fill: 'rgba(3,5,16,.45)' }));
  const body = svg('g', {});
  body.appendChild(svg('path', { d: 'M50 6 C56 6 74 52 78 74 L22 74 C26 52 44 6 50 6 Z', fill: color }));       // outer segment
  body.appendChild(svg('path', { d: 'M50 6 C56 6 74 52 78 74 L62 74 C60 50 54 20 50 6 Z', fill: dark }));         // its shade
  body.appendChild(svg('ellipse', { cx: 50, cy: 98, rx: 34, ry: 30, fill: color }));                               // inner segment
  body.appendChild(svg('path', { d: 'M84 98 A34 30 0 0 1 50 128 A40 34 0 0 0 76 84 Z', fill: dark }));
  body.appendChild(svg('rect', { x: 43, y: 122, width: 14, height: 22, rx: 7, fill: color }));                     // foot
  body.appendChild(svg('path', { d: 'M28 86 C32 78 40 73 48 72', stroke: 'rgba(255,255,255,.45)', 'stroke-width': 5, 'stroke-linecap': 'round', fill: 'none' }));
  s.appendChild(body); wrap.appendChild(s);
  wrap.glow = glow; wrap.body = body; wrap.svg = s; wrap.size = size;
  return wrap;
}

// An empty dashed frame with "?": the stand-in for olo (no swatch ever claims to be olo).
export function unknown(parent, { x = 960, y = 540, w = 300, h = 220, label = null, size = 150 } = {}) {
  const n = el('div', '', { width: w + 'px', height: h + 'px', borderRadius: '28px', border: `8px dashed ${C.paper}`, background: 'rgba(244,241,234,.04)' });
  const q = el('div', 't-display abs', { left: '0px', top: '0px', width: w - 16 + 'px', height: h - 16 + 'px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size + 'px', color: C.paper, lineHeight: '1' }, '?');
  n.appendChild(q); parent.appendChild(n); place(n, x, y); n.q = q;
  if (label) {
    const lb = el('div', 't-display abs', { left: '0px', top: -h * 0.5 - 30 + 'px', width: w - 16 + 'px', textAlign: 'center', fontSize: '72px', color: C.cyan, letterSpacing: '0.04em' }, label);
    n.appendChild(lb); n.lab = lb;
  }
  return n;
}

// Picker: a ring on the sampled pixel and a callout card with that pixel's swatch and RGB.
export function picker(parent, { x, y, cx, cy, hex, title = '', w = 430 } = {}) {
  const g = el('div', 'layer'); parent.appendChild(g);
  const sl = svgLayer(g);
  const [r, gg, b] = rgbOf(hex);
  const dl = Math.hypot(x - cx, y - cy), ex = x - (x - cx) / dl * 30, ey = y - (y - cy) / dl * 30;
  const line = svg('path', { d: `M${cx} ${cy} L${ex.toFixed(1)} ${ey.toFixed(1)}`, stroke: C.paper, 'stroke-width': 5, 'stroke-linecap': 'round', fill: 'none' });
  const ringO = svg('circle', { cx: x, cy: y, r: 26, fill: 'none', stroke: C.ink, 'stroke-width': 11 });
  const ringI = svg('circle', { cx: x, cy: y, r: 26, fill: 'none', stroke: C.paper, 'stroke-width': 5 });
  sl.append(line, ringO, ringI);
  const h = title ? 290 : 220;
  const c = el('div', '', { width: w + 'px', height: h + 'px', borderRadius: '26px', background: C.ink2, boxShadow: '0 24px 44px rgba(2,4,14,.5), inset 3px 3px 0 rgba(120,140,255,.3)' });
  g.appendChild(c); place(c, cx, cy);
  let top = 28;
  if (title) { c.appendChild(el('div', 't-mono abs', { left: '30px', top: top + 'px', fontSize: '48px', fontWeight: 700, color: C.cyan, letterSpacing: '.08em' }, title)); top += 70; }
  c.appendChild(el('div', 'abs', { left: '30px', top: top + 'px', width: '112px', height: '112px', borderRadius: '18px', background: hex, boxShadow: 'inset 0 0 0 4px rgba(244,241,234,.5)' }));
  c.appendChild(el('div', 't-mono abs', { left: '166px', top: top + 4 + 'px', fontSize: '48px', lineHeight: '1.06', color: C.paper, whiteSpace: 'pre' },
    `R ${String(r).padStart(3, ' ')}\nG ${String(gg).padStart(3, ' ')}\nB ${String(b).padStart(3, ' ')}`.replace(/\n/g, '<br>')));
  g.card = c; g.ring = [ringO, ringI]; g.line = line;
  return g;
}

export function fixDot(parent, x, y) {
  const s = svgLayer(parent);
  s.appendChild(svg('circle', { cx: x, cy: y, r: 16, fill: '#0A0F24' }));
  s.appendChild(svg('circle', { cx: x, cy: y, r: 11, fill: '#FFFFFF' }));
  return s;
}
