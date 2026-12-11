// Helpers shared by c4_jump and c5_clock (video 4): the still test panel, the fixation-free star, Lobe-style eyes,
// the Libet clock dial. Everything is deterministic (no Math.random, no Date).
import { C, el, svg } from '/engine/js/core.js';
import { place, stageColors, stageProgress } from '/engine/js/kit.js';

// Opaque still panel over the moving stage (no motes, grid or glows move behind a test).
// Its colors are the stage colors at the moment it is fully in, so the fade in is seamless.
export function stillPanel(ctx, layer, tIn, tOut, { fadeIn = 0.6, fadeOut = 0.6 } = {}) {
  const sc = stageColors(stageProgress(ctx, ctx.T0 + tIn + fadeIn));
  const still = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
  still.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
  layer.appendChild(still); gsap.set(still, { autoAlpha: 0 });
  ctx.tl.to(still, { autoAlpha: 1, duration: fadeIn, ease: 'none' }, tIn);
  ctx.tl.to(still, { autoAlpha: 0, duration: fadeOut, ease: 'none' }, tOut);
  return still;
}

// Five-point star path centred on (cx, cy), outer radius r.
export function starPath(cx, cy, r, inner = 0.45) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * inner : r;
    d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1) + ' ';
  }
  return d + 'Z';
}
// A flat sun star as its own small svg, centred on (x, y): returns the svg (tween scale / opacity on it).
export function star(parent, { x, y, r = 60, color = C.sun } = {}) {
  const s = svg('svg', { width: r * 2.6, height: r * 2.6, viewBox: `${-r * 1.3} ${-r * 1.3} ${r * 2.6} ${r * 2.6}` }); s.style.overflow = 'visible';
  const body = svg('path', { d: starPath(0, 0, r), fill: color, 'stroke-linejoin': 'round' });
  s.appendChild(body); parent.appendChild(s); place(s, x, y); s.body = body; return s;
}

// A pair of Lobe-style eyes (white ellipses, ink pupils, glint). eyes.look(dx, dy) with -1..1.
export function eyePair(parent, { x, y, size = 1, gap = 120, color = null } = {}) {
  const w = (gap + 120) * size, h = 150 * size;
  const s = svg('svg', { width: w, height: h, viewBox: `${-(gap + 120) / 2} -75 ${gap + 120} 150` }); s.style.overflow = 'visible';
  const st = { dx: 0, dy: 0 };
  const eyes = [-gap / 2, gap / 2].map((cx) => {
    const g = svg('g');
    if (color) g.appendChild(svg('ellipse', { cx, cy: 0, rx: 56, ry: 64, fill: color }));
    const white = svg('ellipse', { cx, cy: 0, rx: 42, ry: 50, fill: C.paper });
    const pupil = svg('circle', { cx, cy: 0, r: 21, fill: C.ink });
    const glint = svg('circle', { cx: cx + 8, cy: -10, r: 6.4, fill: C.paper });
    g.append(white, pupil, glint); s.appendChild(g); return { cx, pupil, glint };
  });
  const apply = () => { for (const e of eyes) { e.pupil.setAttribute('cx', e.cx + st.dx * 17); e.pupil.setAttribute('cy', st.dy * 22); e.glint.setAttribute('cx', e.cx + 8 + st.dx * 17); e.glint.setAttribute('cy', -10 + st.dy * 22); } };
  apply(); parent.appendChild(s); place(s, x, y);
  s.state = st; s.apply = apply;
  s.look = (dx, dy) => { st.dx = dx; st.dy = dy; apply(); };
  s.lookTo = (tl, at, dx, dy, dur = 0.05, ease = 'power2.inOut') => tl.to(st, { dx, dy, duration: dur, ease, onUpdate: apply }, at);
  return s;
}

// The fixation cross (paper, two bars 44 x 8, centred) as an svg group.
export function cross(root, x, y, color = C.paper) {
  const g = svg('g', {}, [svg('rect', { x: x - 22, y: y - 4, width: 44, height: 8, rx: 2, fill: color }), svg('rect', { x: x - 4, y: y - 22, width: 8, height: 44, rx: 2, fill: color })]);
  root.appendChild(g); return g;
}

// ---------------------------------------------------------------- the Libet clock
// Dial radius 300 (in dial units), 60 ticks (every 5th longer, numbered 0..55 outside the rim), one sun dot near
// the rim. clock.setPhase(p) with p in turns (0 = top, clockwise). Built in an svg centred on (x, y) at `scale`.
export const LAP = 2.56;
export function libetClock(parent, { x = 960, y = 520, scale = 1, numerals = true, numSize = 48 } = {}) {
  const V = 400, s = svg('svg', { width: 2 * V * scale, height: 2 * V * scale, viewBox: `${-V} ${-V} ${2 * V} ${2 * V}` }); s.style.overflow = 'visible';
  s.appendChild(svg('circle', { cx: 10, cy: 16, r: 304, fill: 'rgba(3,5,16,.4)' }));
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: 300, fill: '#141B3C' }));
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: 300, fill: 'none', stroke: '#2E3A72', 'stroke-width': 8 }));
  s.appendChild(svg('path', { d: 'M -250 -150 A 292 292 0 0 1 -60 -286', fill: 'none', stroke: 'rgba(255,255,255,.18)', 'stroke-width': 6, 'stroke-linecap': 'round' }));
  for (let i = 0; i < 60; i++) {
    const a = (i * Math.PI) / 30, long = i % 5 === 0, r0 = long ? 250 : 270, r1 = 290;
    const sx = Math.sin(a), cy = -Math.cos(a);
    s.appendChild(svg('line', { x1: (r0 * sx).toFixed(1), y1: (r0 * cy).toFixed(1), x2: (r1 * sx).toFixed(1), y2: (r1 * cy).toFixed(1), stroke: long ? C.paper : 'rgba(244,241,234,.5)', 'stroke-width': long ? 7 : 4, 'stroke-linecap': 'round' }));
    if (long && numerals) {
      const t = svg('text', { x: (348 * sx).toFixed(1), y: (348 * cy).toFixed(1), fill: C.paper, 'font-family': 'InterV', 'font-weight': 600, 'font-size': numSize, 'text-anchor': 'middle', 'dominant-baseline': 'central' });
      t.textContent = String(i); s.appendChild(t);
    }
  }
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: 9, fill: '#5A638F' }));
  const dot = svg('circle', { cx: 0, cy: -222, r: 19, fill: C.sun }); s.appendChild(dot);
  const q = svg('text', { x: 0, y: -222, fill: C.sun, 'font-family': 'Bricolage', 'font-weight': 800, 'font-size': 110, 'text-anchor': 'middle', 'dominant-baseline': 'central', opacity: 0 }); q.textContent = '?'; s.appendChild(q);
  parent.appendChild(s); place(s, x, y);
  s.dot = dot; s.q = q;
  s.setPhase = (p) => { const a = 2 * Math.PI * (p - Math.floor(p)); dot.setAttribute('cx', (222 * Math.sin(a)).toFixed(2)); dot.setAttribute('cy', (-222 * Math.cos(a)).toFixed(2)); };
  // q mark at a given phase
  s.placeQ = (p) => { const a = 2 * Math.PI * p; q.setAttribute('x', (215 * Math.sin(a)).toFixed(1)); q.setAttribute('y', (-215 * Math.cos(a)).toFixed(1)); };
  return s;
}

// A noise table for scrolling traces: smooth value noise from a seeded rng.
export function noise1d(R, n = 512) {
  const v = Array.from({ length: n }, () => R() * 2 - 1);
  return (x) => { const i = Math.floor(x), f = x - i, a = v[((i % n) + n) % n], b = v[(((i + 1) % n) + n) % n], s = f * f * (3 - 2 * f); return a + (b - a) * s; };
}
