// Helpers shared by c3_lines and c4_light (video 3): pixel maths on canvases and the colour picker.
//
//   luma(r, g, b)                      Rec.709 luma of sRGB values, rounded (the "gray version" of a colour)
//   boxBlur(arr, w, h, r, passes)      in-place separable box blur of one Float32 channel
//   picker(parent, { x, y, sx, sy, rgb }) a ring on a pixel, a leader line, a swatch card with the pixel's RGB in mono
//     p.show(tl, at) / p.hide(tl, at)
import { C, el, svg } from '/engine/js/core.js';
import { place, svgLayer } from '/engine/js/kit.js';

export const luma = (r, g, b) => Math.round(0.2126 * r + 0.7152 * g + 0.0722 * b);
export const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const rgbStr = ([r, g, b]) => `rgb(${r},${g},${b})`;

export function boxBlur(a, w, h, r, passes = 3) {
  const tmp = new Float32Array(a.length);
  for (let p = 0; p < passes; p++) {
    // horizontal a -> tmp
    for (let y = 0; y < h; y++) {
      const o = y * w; let acc = 0, n = 0;
      for (let x = -r; x <= r; x++) if (x >= 0 && x < w) { acc += a[o + x]; n++; }
      for (let x = 0; x < w; x++) {
        tmp[o + x] = acc / n;
        const xo = x - r, xi = x + r + 1;
        if (xo >= 0) { acc -= a[o + xo]; n--; }
        if (xi < w) { acc += a[o + xi]; n++; }
      }
    }
    // vertical tmp -> a
    for (let x = 0; x < w; x++) {
      let acc = 0, n = 0;
      for (let y = -r; y <= r; y++) if (y >= 0 && y < h) { acc += tmp[y * w + x]; n++; }
      for (let y = 0; y < h; y++) {
        a[y * w + x] = acc / n;
        const yo = y - r, yi = y + r + 1;
        if (yo >= 0) { acc -= tmp[yo * w + x]; n--; }
        if (yi < h) { acc += tmp[yi * w + x]; n++; }
      }
    }
  }
  return a;
}

export function mkCanvas(w, h) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  return { cv, g: cv.getContext('2d', { willReadFrequently: true }) };
}

// A picker: ring on (x, y), a line to the swatch card centred on (sx, sy). Text colour can be overridden (c4 keeps
// every pixel on screen free of red-dominant colours during its claim, so it uses a cool white there).
export function picker(parent, { x, y, sx, sy, rgb, ring = C.paper, text = C.paper, w = null, label = null }) {
  const root = el('div', 'layer'); parent.appendChild(root);
  const s = svgLayer(root);
  const circ = svg('circle', { cx: x, cy: y, r: 30, fill: 'none', stroke: ring, 'stroke-width': 7 });
  const dot = svg('circle', { cx: x, cy: y, r: 5, fill: ring });
  const dx = sx - x, dy = sy - y, d = Math.hypot(dx, dy);
  const x1 = x + (dx / d) * 34, y1 = y + (dy / d) * 34;
  const ln = svg('line', { x1, y1, x2: sx, y2: sy, stroke: ring, 'stroke-width': 6, 'stroke-linecap': 'round' });
  s.append(ln, circ, dot);
  const txt = `R ${rgb[0]}  G ${rgb[1]}  B ${rgb[2]}`;
  if (w == null) w = Math.round(152 + txt.length * 30.2 + 34);
  const card = el('div', '', { width: w + 'px', height: '150px', background: C.ink2, borderRadius: '28px', boxShadow: '0 24px 44px rgba(2,4,14,.55), inset 3px 3px 0 rgba(120,140,255,.3)' });
  const sw = el('div', 'abs', { left: '24px', top: '24px', width: '102px', height: '102px', borderRadius: '18px', background: rgbStr(rgb) });
  const tx = el('div', 't-mono abs', { left: '152px', top: '0px', height: '150px', lineHeight: '150px', fontSize: '50px', fontWeight: 700, color: text, whiteSpace: 'pre' },
    txt);
  card.append(sw, tx);
  if (label) card.append(el('div', 't-mono abs', { left: '24px', top: '-52px', fontSize: '34px', fontWeight: 700, letterSpacing: '.16em', color: C.cyan, whiteSpace: 'nowrap' }, label));
  root.appendChild(card); place(card, sx, sy);
  gsap.set(root, { autoAlpha: 0 });
  root.card = card; root.line = ln; root.circ = circ;
  root.show = (tl, at) => {
    tl.set(root, { autoAlpha: 1 }, at);
    tl.fromTo(circ, { attr: { r: 70 }, opacity: 0 }, { attr: { r: 30 }, opacity: 1, duration: 0.3, ease: 'power3.out', immediateRender: false }, at);
    tl.fromTo(dot, { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, at + 0.1);
    ln.setAttribute('pathLength', 1); ln.style.strokeDasharray = 1;
    tl.fromTo(ln, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.3, ease: 'power2.inOut', immediateRender: false }, at + 0.15);
    tl.fromTo(card, { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, at + 0.3);
    return tl;
  };
  root.hide = (tl, at) => tl.to(root, { autoAlpha: 0, duration: 0.22, ease: 'power2.in' }, at);
  return root;
}
