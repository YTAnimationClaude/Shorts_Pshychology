// Parts shared by c4_looks and c5_rhythm (long-hands-wired): the still test panel, a flat hand seen from above
// (canvas), a simple metronome phase function, a dashed ghost-hand outline. Deterministic: no Math.random, no Date.
import { C, el, svg } from '/engine/js/core.js';
import { stageColors, stageProgress } from '/engine/js/kit.js';

const TAU = Math.PI * 2;

// Opaque still panel over the moving stage (the grid, motes and glows stop behind a test).
// Colours are the stage colours at the moment it is fully in, so the fade is seamless.
export function stillPanel(ctx, layer, tIn, tOut, { fadeIn = 0.5, fadeOut = 0.5 } = {}) {
  const sc = stageColors(stageProgress(ctx, ctx.T0 + tIn + fadeIn));
  const still = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
  still.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
  layer.appendChild(still); gsap.set(still, { autoAlpha: 0 });
  ctx.tl.to(still, { autoAlpha: 1, duration: fadeIn, ease: 'none' }, tIn);
  ctx.tl.to(still, { autoAlpha: 0, duration: fadeOut, ease: 'none' }, tOut);
  return still;
}

// Thin progress bar far below the stimulus (y 1004), filling linearly from t0 to t1.
export function progressBar(ctx, layer, t0, t1, { x = 760, w = 400 } = {}) {
  const pb = el('div', 'abs', { left: x + 'px', top: '1004px', width: w + 'px', height: '6px', borderRadius: '3px', background: 'rgba(244,241,234,.12)' });
  const pf = el('div', 'abs', { left: 0, top: 0, width: w + 'px', height: '6px', borderRadius: '3px', background: 'rgba(255,210,63,.55)', transformOrigin: '0 50%' });
  pb.appendChild(pf); layer.appendChild(pb);
  gsap.set(pb, { autoAlpha: 0 }); gsap.set(pf, { scaleX: 0 });
  ctx.tl.to(pb, { autoAlpha: 1, duration: 0.3, ease: 'none' }, t0 - 0.3);
  ctx.tl.to(pf, { scaleX: 1, duration: t1 - t0, ease: 'none' }, t0);
  ctx.tl.to(pb, { autoAlpha: 0, duration: 0.3, ease: 'none' }, t1 + 0.05);
  return pb;
}

// ---------------------------------------------------------------- the hand, seen from above
// Local frame: palm centre at (0,0), fingers point up (-y), thumb on +x. sx = -1 mirrors it (thumb on -x).
// o: { x, y, s, sx, palmUp, ang (index finger tilt in SCREEN radians, + = to the right), len (0 curled .. 1 straight),
//      alpha, band: [left, right] muscle-band glow 0..1 (screen sides), bandColor }
const PAL = {
  down: { base: '#DCD5C6', shade: '#BCB4A4', rim: '#ECE7DC' },
  up: { base: '#F4F1EA', shade: '#CFC9BC', rim: '#FFFFFF', inner: '#FFFDF7' },
};
function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
// a shape filled with base colour and a bottom-right shade edge (shade below, base shifted up-left, clipped)
function shaded(g, pathFn, base, shade, d = 9) {
  g.save(); pathFn(); g.fillStyle = shade; g.fill(); g.clip();
  g.translate(-d, -d); pathFn(); g.fillStyle = base; g.fill(); g.restore();
}
export function drawHandTop(g, o) {
  const { x, y, s = 1, sx = 1, palmUp = false, ang = 0, len = 1, alpha = 1, band = null, bandColor = C.coral, shadow = true } = o;
  if (alpha <= 0.001) return;
  const P = palmUp ? PAL.up : PAL.down;
  g.save(); g.globalAlpha = alpha; g.translate(x, y); g.scale(s * sx, s);
  // soft contact shadow (offset bottom-right in SCREEN terms: flip x offset back when mirrored)
  if (shadow) {
    g.fillStyle = 'rgba(3,5,16,.30)';
    g.beginPath(); g.ellipse(14 * sx, 70, 118, 200, 0, 0, TAU); g.fill();
  }
  // forearm
  shaded(g, () => rr(g, -64, 40, 128, 230, 40), P.base, P.shade);
  if (band) {
    // muscle bands along the forearm, given in SCREEN sides: band[0] = screen-left side, band[1] = screen-right side
    const sides = sx > 0 ? [-1, 1] : [1, -1];
    for (let i = 0; i < 2; i++) {
      const xx = sides[i] * 36;
      g.fillStyle = `rgba(255,90,78,${0.16 + 0.84 * band[i]})`;
      if (bandColor !== C.coral) g.fillStyle = bandColor;
      rr(g, xx - 16, 110, 32, 140, 16); g.fill();
    }
  }
  // palm
  shaded(g, () => rr(g, -96, -92, 192, 190, 56), P.base, P.shade);
  if (palmUp) {
    g.fillStyle = P.inner; g.beginPath(); g.ellipse(-6, 10, 62, 58, 0, 0, TAU); g.fill();
    g.strokeStyle = P.shade; g.lineWidth = 6; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-70, -22); g.quadraticCurveTo(-10, -42, 48, -30); g.stroke();
    g.beginPath(); g.moveTo(52, 56); g.quadraticCurveTo(20, 10, 44, -20); g.stroke();
    // curled finger tips folded onto the palm (middle, ring, little)
    for (const fx of [-66, -26, 14]) { g.fillStyle = P.shade; rr(g, fx - 19, -86, 38, 46, 19); g.fill(); g.fillStyle = P.base; rr(g, fx - 21, -90, 38, 44, 19); g.fill(); }
  } else {
    // back of the hand: folded knuckles along the top edge and faint tendons
    for (const fx of [-66, -26, 14]) shaded(g, () => { g.beginPath(); g.arc(fx, -92, 24, 0, TAU); }, P.base, P.shade, 6);
    g.strokeStyle = P.shade; g.lineWidth = 5; g.lineCap = 'round';
    for (const fx of [-54, -20, 14]) { g.beginPath(); g.moveTo(fx, -60); g.lineTo(fx * 0.5, 50); g.stroke(); }
  }
  // thumb (on +x)
  g.save(); g.translate(84, 22); g.rotate(0.62);
  shaded(g, () => rr(g, -24, -118, 48, 140, 24), P.base, P.shade, 7);
  g.restore();
  // index finger (on the thumb side), tilting about its base
  const L = 34 + 190 * len;
  g.save(); g.translate(52, -78); g.rotate(ang * sx);
  shaded(g, () => rr(g, -26, -L, 52, L + 26, 26), P.base, P.shade, 7);
  if (!palmUp) { g.fillStyle = P.rim; g.globalAlpha *= 0.6; rr(g, -14, -L + 12, 10, Math.max(0, L - 40), 5); g.fill(); }
  g.restore();
  g.restore();
}
// the screen position of the index fingertip (for arrows and arcs)
export function fingerTip(o) {
  const { x, y, s = 1, sx = 1, ang = 0, len = 1 } = o, L = 34 + 190 * len;
  const bx = x + 52 * s * sx, by = y - 78 * s;
  return [bx + Math.sin(ang) * L * s, by - Math.cos(ang) * L * s];
}

// ---------------------------------------------------------------- metronome phase (pure, analytic)
// Constant f0 from S, linear ramp to f1 over [R, R + D], constant f1 after; at E it finishes the current cycle and
// stops at the LEFT end (phase a multiple of 2π, where the speed is zero). Ticks at every end of the swing (φ = kπ).
export function makeMetro({ S, E, f0, f1 = f0, R = Infinity, D = 1 }) {
  const raw = (t) => {
    const tau = t - S; if (tau <= 0) return 0;
    if (t <= R) return TAU * f0 * tau;
    const pR = TAU * f0 * (R - S);
    if (t <= R + D) { const u = t - R; return pR + TAU * (f0 * u + ((f1 - f0) * u * u) / (2 * D)); }
    return pR + TAU * ((f0 + f1) / 2) * D + TAU * f1 * (t - R - D);
  };
  const solve = (target, lo, hi) => { for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (raw(m) < target) lo = m; else hi = m; } return (lo + hi) / 2; };
  const pE = raw(E), stopPhase = TAU * Math.ceil(pE / TAU - 1e-6), T1 = solve(stopPhase, S, E + 3);
  const phase = (t) => (t >= T1 ? stopPhase : raw(t));
  const ticks = [];
  for (let k = 0; k * Math.PI <= stopPhase + 1e-6; k++) ticks.push(k === 0 ? S : solve(k * Math.PI, S, T1 + 0.01));
  return { phase, ticks, stop: T1, S };
}

// ---------------------------------------------------------------- dashed ghost hand (open hand, fingers up)
// One outline path (no inner lines), centred on the palm; size about 400 x 460 at scale 1.
export const GHOST_HAND = 'M-65 200 L-98 90 L-96 -40 L-94 -150 A22 22 0 0 1 -50 -150 L-50 -45 L-46 -45 L-46 -200 A22 22 0 0 1 -2 -200 L-2 -45 L2 -45 L2 -212 A22 22 0 0 1 46 -212 L46 -45 L50 -45 L50 -182 A22 22 0 0 1 94 -182 L94 -8 L158 -70 A24 24 0 0 1 192 -36 L112 84 L70 200 Z';
export function ghostHand(root, x, y, s = 1, color = C.cyan) {
  const g = svg('g', { transform: `translate(${x} ${y}) scale(${s})` }, [
    svg('path', { d: GHOST_HAND, fill: 'rgba(61,220,255,.07)', stroke: color, 'stroke-width': 7 / s, 'stroke-dasharray': `${18 / s} ${14 / s}`, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }),
  ]);
  root.appendChild(g); return g;
}

// Expanding ring "look here" (svg), one shot.
export function ping(tl, root, x, y, at, { color = C.paper, r0 = 40, r1 = 96, width = 6, dur = 0.6 } = {}) {
  const c = svg('circle', { cx: x, cy: y, r: r0, fill: 'none', stroke: color, 'stroke-width': width, opacity: 0 }); root.appendChild(c);
  tl.fromTo(c, { attr: { r: r0 }, opacity: 0.95 }, { attr: { r: r1 }, opacity: 0, duration: dur, ease: 'power2.out', immediateRender: false }, at);
  return c;
}
