// Channel art, rendered by `node tools/assets.cjs`. Same tokens and mascot as the videos.
import { Lobe, C, el, svg, place, rng } from '/engine/js/kit.js';

const q = new URLSearchParams(location.search);
const asset = q.get('asset');
const root = document.getElementById('a');
const size = (w, h) => { root.style.width = w + 'px'; root.style.height = h + 'px'; document.documentElement.style.width = w + 'px'; };
const ink = (w, h, cx = 50, cy = 40) => `radial-gradient(${Math.max(w, h) * 0.75}px ${Math.max(w, h) * 0.7}px at ${cx}% ${cy}%, ${C.ink3} 0%, ${C.ink2} 42%, ${C.ink} 85%)`;
const glow = (c, d, x, y, o) => { const g = el('div', 'abs', { width: d + 'px', height: d + 'px', left: x - d / 2 + 'px', top: y - d / 2 + 'px', opacity: o, background: `radial-gradient(closest-side, ${c} 0%, ${c}99 22%, ${c}33 55%, ${c}00 100%)` }); root.appendChild(g); return g; };
const dots = (w, h, step = 54, o = 0.5) => { const d = el('div', 'abs', { width: w + 'px', height: h + 'px', opacity: o, backgroundImage: `radial-gradient(${C.line} ${step * 0.04}px, transparent ${step * 0.048}px)`, backgroundSize: `${step}px ${step}px` }); root.appendChild(d); return d; };
function grain(w, h, o = 0.07) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 256; const c2 = cv.getContext('2d'); const img = c2.createImageData(256, 256); const r = rng(7);
  for (let i = 0; i < img.data.length; i += 4) { const v = 90 + r() * 165; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
  c2.putImageData(img, 0, 0);
  root.appendChild(el('div', 'abs', { width: w + 'px', height: h + 'px', backgroundImage: `url(${cv.toDataURL()})`, mixBlendMode: 'overlay', opacity: o }));
}
// scattered blue crosses + a few sun dots: the channel's "stimulus" motif
function motif(w, h, { n = 60, seed = 3, keepOut = null, scale = 1 } = {}) {
  const s = svg('svg', { width: w, height: h, viewBox: `0 0 ${w} ${h}` }); s.classList.add('abs'); const r = rng(seed);
  const step = 150 * scale;
  for (let y = step / 2; y < h; y += step) for (let x = step / 2 + ((Math.round(y / step) % 2) * step) / 2; x < w; x += step) {
    const px = x + (r() - 0.5) * 20 * scale, py = y + (r() - 0.5) * 20 * scale;
    if (keepOut && keepOut(px, py)) continue;
    const a = 22 * scale, rot = 0;
    const isDot = r() < 0.07;
    if (isDot) s.appendChild(svg('circle', { cx: px, cy: py, r: 14 * scale, fill: C.sun }));
    else s.appendChild(svg('path', { d: `M${px - a} ${py}H${px + a}M${px} ${py - a}V${py + a}`, stroke: '#5468FF', 'stroke-width': 9 * scale, 'stroke-linecap': 'round', fill: 'none', opacity: 0.6, transform: `rotate(${rot} ${px} ${py})` }));
  }
  root.appendChild(s); return s;
}
const wordmark = (sizePx, x, y) => { const n = el('div', 't-display', { fontSize: sizePx + 'px', color: C.paper, whiteSpace: 'nowrap', letterSpacing: '-0.01em' }, `LOBE <span style="color:${C.coral}">&amp;</span> BEHOLD`); root.appendChild(n); place(n, x, y); return n; };

if (asset === 'profile') {
  size(800, 800); root.style.background = ink(800, 800, 50, 45);
  glow(C.violet, 900, 250, 250, 0.28); glow(C.cyan, 800, 620, 640, 0.16);
  dots(800, 800, 50, 0.45);
  const l = Lobe(root, { x: 400, y: 426, size: 590, shadow: false }); l.look(0.35, -0.45);
  grain(800, 800, 0.06);
} else if (asset === 'watermark') {
  size(150, 150); root.style.background = 'transparent'; document.body.style.background = 'transparent';
  const l = Lobe(root, { x: 75, y: 79, size: 142, shadow: false }); l.look(0.3, -0.3);
} else if (asset === 'banner') {
  const Wd = 2560, Ht = 1440; size(Wd, Ht); root.style.background = ink(Wd, Ht, 50, 50);
  glow(C.violet, 2200, 700, 500, 0.3); glow(C.cyan, 1900, 2000, 950, 0.16);
  dots(Wd, Ht, 64, 0.45);
  // safe area (always visible, phones): 1546 x 423 centred -> x 507..2053, y 508.5..931.5
  motif(Wd, Ht, { seed: 5, scale: 1.25, keepOut: (x, y) => x > 440 && x < 2120 && y > 450 && y < 990 });
  const l = Lobe(root, { x: 700, y: 728, size: 330, shadow: false }); l.look(0.75, -0.2);
  wordmark(168, 1400, 668);
  const tag = el('div', 't-body', { fontSize: '56px', color: C.paper, whiteSpace: 'nowrap', opacity: 0.92 }, `Experiments you can run on <span style="color:${C.sun}">your own brain</span>.`);
  root.appendChild(tag); place(tag, 1400, 806);
  grain(Wd, Ht, 0.06);
  if (q.get('guides')) { const g = el('div', 'abs', { left: '507px', top: '508.5px', width: '1546px', height: '423px', border: '4px dashed #35E0A1' }); root.appendChild(g); }
}
document.fonts.ready.then(() => { window.__ready = true; });
