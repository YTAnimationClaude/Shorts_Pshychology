// Chapter 3 (Task 2 / 4): draw a bicycle, then pick the one of four that could work.
// d1 pen + paper, cyan FRAME / PEDALS / CHAIN, a 15 ring. dh: still panel, a 15 s cyan countdown and an empty sheet
// outline. d2 four bikes on cards A-D (identical except one part each; C is the working one), a cyan think ring in the
// pause. d3 sun frame around C + mint check, the chain drawn in sun from the pedals to the back wheel, the frame and its
// three joints (seat, pedals, handlebars), the front wheel turning under a curved arrow. d4 coral on the faulty part of
// A (chain round both wheels), B (tube hub to hub), D (chain to the front hub) with short coral labels. d5 the viewer's
// sketch, "Far from alone". d6 the study: a pawn drawing, the choice card, a row of pawns with 5 of 12 coral ("close to
// half: chain wrong"), the choice card again with a coral cross ("more than a third: wrong chain"). d7 a crowd of bike
// silhouettes, a sun eye vs a gear with a coral "?", "Two different jobs". d8 the scoreboard "YOUR MEMORY".
import { C, el, svg, clamp } from '/engine/js/core.js';
import {
  background, label, keyPhrase, tag, card, Lobe, fx, svgLayer, ring, figure, thinkRing, stageColors, stageProgress,
} from '/engine/js/kit.js';

const INKT = '#1A2142', TAU = Math.PI * 2;

// ---------------------------------------------------------------- shared bits (same as c2)
function stillPanel(parent, ctx, at) {
  const sc = stageColors(stageProgress(ctx, ctx.T0 + at));
  const still = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
  still.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
  parent.appendChild(still); gsap.set(still, { autoAlpha: 0 });
  return still;
}
function countdown(parent, ctx, { x, y, r, width, size, t0, dur }) {
  const box = el('div', 'layer'); parent.appendChild(box);
  const s = svgLayer(box);
  const rg = ring(s, x, y, r, { color: C.cyan, width, track: 'rgba(61,220,255,.16)' });
  const num = label(box, String(dur), { x, y: y + size * 0.04, size, color: C.cyan, cls: 't-display' });
  ctx.onFrame((t) => { rg.set(1 - clamp((t - t0) / dur)); num.textContent = String(Math.min(dur, Math.max(0, Math.ceil(dur - (t - t0) - 1e-6)))); });
  return box;
}
function pen(parent, { x, y, len = 300, rot = 0 }) {
  const s = svg('svg', { width: len + 20, height: 60, viewBox: `-10 -30 ${len + 20} 60` }); s.style.overflow = 'visible';
  const L = len;
  s.append(
    svg('ellipse', { cx: L * 0.5, cy: 26, rx: L * 0.45, ry: 6, fill: 'rgba(3,5,16,.35)' }),
    svg('rect', { x: 0, y: -14, width: L * 0.78, height: 28, rx: 12, fill: '#2D5DA8' }),
    svg('rect', { x: 4, y: 3, width: L * 0.76, height: 10, rx: 5, fill: '#1F4380' }),
    svg('rect', { x: 10, y: -10, width: L * 0.6, height: 6, rx: 3, fill: '#5E8BD6' }),
    svg('rect', { x: L * 0.06, y: -20, width: L * 0.3, height: 8, rx: 4, fill: '#1F4380' }),
    svg('rect', { x: L * 0.74, y: -12, width: L * 0.08, height: 24, rx: 4, fill: '#B9B3A6' }),
    svg('path', { d: `M${L * 0.81} -11 L${L} 0 L${L * 0.81} 11 Z`, fill: '#E8E2D4' }),
    svg('path', { d: `M${L * 0.95} -3 L${L} 0 L${L * 0.95} 3 Z`, fill: INKT }),
  );
  parent.appendChild(s); gsap.set(s, { x, y, xPercent: -50, yPercent: -50, rotation: rot }); s.classList.add('abs');
  return s;
}
function paperSheet(parent, { x, y, w = 500, h = 620, rot = -3, lines = true }) {
  const c = card(parent, { x, y, w, h, fill: C.paper, radius: 28, rotate: rot });
  if (lines) for (let i = 0; i < Math.floor((h - 160) / 62) + 1; i++) c.appendChild(el('div', 'abs', { left: '46px', top: 120 + i * 62 + 'px', width: w - 92 + 'px', height: '3px', background: 'rgba(28,156,196,.18)', borderRadius: '2px' }));
  return c;
}

// ---------------------------------------------------------------- the bicycle
// Side view, facing right, in bike units (about 360 x 190), drawn around (0, 0). Light from the top-left.
const RH = [-110, 40], FH = [104, 40], BB = [-12, 50], SC = [-40, -40], HTT = [64, -46], HTB = [73, -16];
const WR = 64, CR = 17, SR = 8;
const COL = { frame: '#2E6FB7', frameSh: '#1F4E86', frameHi: '#6FA2E0', tyre: '#2B2F3A', rim: '#B9BEC9', spoke: '#9AA0AE', hub: '#5E6372', metal: '#8B92A3', metalSh: '#5E6372', dark: '#2B2F3A', chain: '#3B3F4C' };

// external tangent loop around two circles (c1, r1) and (c2, r2), as a list of points (for drawing and lengths)
function beltPts(c1, r1, c2, r2, n = 28) {
  const dx = c2[0] - c1[0], dy = c2[1] - c1[1], L = Math.hypot(dx, dy), th = Math.atan2(dy, dx), ph = Math.acos((r1 - r2) / L);
  const pts = [];
  // start on c1's upper tangent point, go to c2, round c2's far side, back along the lower run, round c1's far side
  const a1 = th - ph, a2 = th + ph;   // upper (smaller y) is th - ph when facing right
  for (let i = 0; i <= n; i++) { const a = a1 + ((a2 - a1) * i) / n; pts.push([c2[0] + r2 * Math.cos(a), c2[1] + r2 * Math.sin(a)]); }
  const b1 = a2, b2 = a1 + TAU;
  for (let i = 0; i <= n; i++) { const a = b1 + ((b2 - b1) * i) / n; pts.push([c1[0] + r1 * Math.cos(a), c1[1] + r1 * Math.sin(a)]); }
  pts.push(pts[0]);
  // rotate so the path starts at c1's upper tangent point (the pedals end) and runs toward c2
  const k = n + 1 + n; const out = [pts[k], ...pts.slice(0, k)];
  return out;
}
function polyLen(p) { let s = 0; for (let i = 1; i < p.length; i++) s += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return s; }
function strokePts(g, pts, upTo = 1) {
  const total = polyLen(pts), lim = total * upTo; let s = 0;
  g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (s + d >= lim) { const f = d ? (lim - s) / d : 0; g.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f); break; }
    g.lineTo(pts[i][0], pts[i][1]); s += d;
  }
  g.stroke();
}
const CHAIN_OK = beltPts(BB, CR, RH, SR);
const CHAIN_A = beltPts([RH[0], RH[1]], WR + 7, [FH[0], FH[1]], WR + 7, 40);
const CHAIN_D = beltPts(BB, CR, FH, SR);
const FRAME = [[SC, HTT], [BB, HTB], [BB, SC], [SC, RH], [BB, RH]];

function line(g, a, b, w, c) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
function wheel(g, c, spin, mono) {
  if (mono) { g.strokeStyle = mono; g.lineWidth = 11; g.beginPath(); g.arc(c[0], c[1], WR, 0, TAU); g.stroke(); return; }
  g.strokeStyle = COL.spoke; g.lineWidth = 1.8;
  for (let i = 0; i < 12; i++) { const a = spin + (i / 12) * TAU; g.beginPath(); g.moveTo(c[0] + 5 * Math.cos(a), c[1] + 5 * Math.sin(a)); g.lineTo(c[0] + (WR - 7) * Math.cos(a + 0.18), c[1] + (WR - 7) * Math.sin(a + 0.18)); g.stroke(); }
  g.strokeStyle = COL.rim; g.lineWidth = 4; g.beginPath(); g.arc(c[0], c[1], WR - 6, 0, TAU); g.stroke();
  g.strokeStyle = COL.tyre; g.lineWidth = 10; g.beginPath(); g.arc(c[0], c[1], WR, 0, TAU); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = 3; g.beginPath(); g.arc(c[0], c[1], WR + 2, Math.PI * 1.05, Math.PI * 1.45); g.stroke();
  g.fillStyle = COL.hub; g.beginPath(); g.arc(c[0], c[1], 6, 0, TAU); g.fill();
}
function sprocket(g, c, r, mono) {
  g.fillStyle = mono || COL.metal; g.beginPath(); g.arc(c[0], c[1], r + 2, 0, TAU); g.fill();
  if (!mono) { g.fillStyle = COL.metalSh; g.beginPath(); g.arc(c[0], c[1], r * 0.45, 0, TAU); g.fill(); }
}
function tubes(g, segs, w, mono) {
  if (!mono) for (const [a, b] of segs) line(g, [a[0] + 1.6, a[1] + 1.6], [b[0] + 1.6, b[1] + 1.6], w, COL.frameSh);
  for (const [a, b] of segs) line(g, a, b, w, mono || COL.frame);
  if (!mono) for (const [a, b] of segs) line(g, [a[0] - 1.4, a[1] - 1.6], [b[0] - 1.4, b[1] - 1.6], 2, COL.frameHi);
}
function fork(g, w, c) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(HTB[0], HTB[1]); g.quadraticCurveTo(90, 20, FH[0], FH[1]); g.stroke(); }

// fault: 'A' chain round both wheels, 'B' tube hub to hub, 'C' correct, 'D' chain to the front hub
// hl: { chain (sun draw-on 0..1), frame (sun 0..1), joints [3], arrow, fault (coral 0..1) }; spin: front wheel angle
export function drawBike(g, fault, { hl = {}, spin = 0, mono = null } = {}) {
  const m = mono;
  // contact shadows
  if (!m) { g.fillStyle = 'rgba(10,15,36,.12)'; for (const c of [RH, FH]) { g.beginPath(); g.ellipse(c[0], c[1] + WR + 8, WR * 0.85, 7, 0, 0, TAU); g.fill(); } }
  wheel(g, RH, 0.3, m); wheel(g, FH, 0.3 + spin, m);
  sprocket(g, RH, SR, m);
  if (fault === 'D') sprocket(g, FH, SR, m);
  const chainPts = fault === 'A' ? null : fault === 'D' ? CHAIN_D : CHAIN_OK;
  g.lineJoin = 'round';
  // frame
  if (fault === 'B') tubes(g, [[RH, FH]], 9, m);
  tubes(g, FRAME, 9, m);
  if (chainPts) { g.strokeStyle = m || COL.chain; g.lineWidth = 5; strokePts(g, chainPts); }
  line(g, HTT, HTB, 12, m || COL.frame);
  if (!m) line(g, [HTB[0] + 1.6, HTB[1] + 1.6], [HTB[0] + 1.6, HTB[1] + 1.6], 8, COL.frameSh);
  fork(g, 8, m || COL.frameSh); fork(g, 6, m || COL.frame);
  // seat post + saddle
  line(g, SC, [-46, -62], 6, m || COL.metal);
  g.fillStyle = m || COL.dark; g.beginPath(); g.moveTo(-74, -64); g.quadraticCurveTo(-52, -78, -20, -68); g.lineTo(-22, -61); g.quadraticCurveTo(-50, -62, -74, -57); g.closePath(); g.fill();
  // stem + handlebar + grip
  g.strokeStyle = m || COL.metal; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(HTT[0], HTT[1]); g.lineTo(60, -64); g.quadraticCurveTo(48, -70, 38, -66); g.stroke();
  g.strokeStyle = m || COL.dark; g.lineWidth = 9; g.beginPath(); g.moveTo(40, -66); g.quadraticCurveTo(28, -64, 30, -54); g.stroke();
  // chainring + crank + pedals
  sprocket(g, BB, CR, m);
  if (!m) { g.strokeStyle = COL.metalSh; g.lineWidth = 2.5; g.beginPath(); g.arc(BB[0], BB[1], CR - 4, 0, TAU); g.stroke(); }
  const ca = 1.05, P1 = [BB[0] + 30 * Math.cos(ca), BB[1] + 30 * Math.sin(ca)], P2 = [BB[0] - 30 * Math.cos(ca), BB[1] - 30 * Math.sin(ca)];
  line(g, P2, BB, 6, m || COL.metalSh); line(g, BB, P1, 7, m || COL.dark);
  g.fillStyle = m || COL.dark; for (const p of [P1, P2]) { g.beginPath(); g.roundRect(p[0] - 10, p[1] - 3.5, 20, 7, 3); g.fill(); }
  g.fillStyle = m || COL.metal; g.beginPath(); g.arc(BB[0], BB[1], 5, 0, TAU); g.fill();
  if (fault === 'A') { g.strokeStyle = m || COL.chain; g.lineWidth = 4.5; strokePts(g, CHAIN_A); }
  if (m) return;

  // ---- highlights
  const sun = C.sun, coral = C.coral;
  if (hl.chain > 0) { g.save(); g.strokeStyle = sun; g.lineWidth = 6.5; g.lineCap = 'round'; strokePts(g, CHAIN_OK, clamp(hl.chain)); g.restore(); }
  if (hl.frame > 0) {
    g.save(); g.globalAlpha = clamp(hl.frame);
    for (const [a, b] of FRAME) line(g, a, b, 10, sun);
    line(g, HTT, HTB, 12, sun);
    g.restore();
  }
  const J = [[-46, -66], BB, [44, -66]];
  (hl.joints || []).forEach((p, i) => { if (p > 0) { g.save(); g.globalAlpha = clamp(p); g.strokeStyle = sun; g.lineWidth = 5; g.beginPath(); g.arc(J[i][0], J[i][1], 18 + 6 * (1 - clamp(p)), 0, TAU); g.stroke(); g.restore(); } });
  if (hl.arrow > 0) {
    g.save(); g.globalAlpha = clamp(hl.arrow); g.strokeStyle = sun; g.fillStyle = sun; g.lineWidth = 7; g.lineCap = 'round';
    const r = WR + 22, a0 = -Math.PI * 0.8, a1 = -Math.PI * 0.12;
    g.beginPath(); g.arc(FH[0], FH[1], r, a0, a1); g.stroke();
    const ex = FH[0] + r * Math.cos(a1), ey = FH[1] + r * Math.sin(a1), tx = -Math.sin(a1), ty = Math.cos(a1);
    g.beginPath(); g.moveTo(ex + tx * 16, ey + ty * 16); g.lineTo(ex - ty * 12 - tx * 4, ey + tx * 12 - ty * 4); g.lineTo(ex + ty * 12 - tx * 4, ey - tx * 12 - ty * 4); g.closePath(); g.fill();
    g.restore();
  }
  if (hl.fault > 0) {
    g.save(); g.globalAlpha = clamp(hl.fault); g.strokeStyle = coral; g.lineCap = 'round'; g.lineJoin = 'round';
    if (fault === 'A') { g.lineWidth = 8; strokePts(g, CHAIN_A); }
    if (fault === 'B') { line(g, RH, FH, 12, coral); }
    if (fault === 'D') { g.lineWidth = 8; strokePts(g, CHAIN_D); g.fillStyle = coral; g.beginPath(); g.arc(FH[0], FH[1], SR + 4, 0, TAU); g.fill(); }
    g.restore();
  }
}

// a card with a bike on it; redraw(hl, spin) repaints
function bikeCard(parent, fault, { x, y, w = 404, h = 320, scale = 1.08 }) {
  const c = card(parent, { x, y, w, h, fill: C.paper, radius: 28 });
  const cv = document.createElement('canvas'); cv.width = w * 2; cv.height = h * 2; cv.className = 'abs';
  Object.assign(cv.style, { left: 0, top: 0, width: w + 'px', height: h + 'px' }); c.appendChild(cv);
  const g = cv.getContext('2d');
  c.redraw = (opts = {}) => { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.setTransform(2 * scale, 0, 0, 2 * scale, w, h - 2 * scale * 16 + (h - h)); drawBike(g, fault, opts); };
  c.redraw();
  return c;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), calm = ctx.layer('calm', 25), stim = ctx.layer('stim', 30), top = ctx.layer('top', 35), ui = ctx.layer('ui', 40);
  for (const l of [world, calm, stim, top, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const B = (id) => ctx.beat(id);
  const DH0 = cue('dh'), DH1 = B('dh').e;
  const prog = (t, a, d) => clamp((t - a) / d);

  const tagSpan = (a, b) => { const n = tag(ui, 'Task 2 / 4'); fx.fadeIn(tl, n, a, 0.35); fx.fadeOut(tl, n, b, 0.3); };
  tagSpan(0.3, DH0 - 0.7);
  tagSpan(DH1 + 0.3, cue('d6') - 0.35);

  // ------------------------------------------------------------ d1: pen and paper, the parts that matter
  const lobe = Lobe(world, { x: 1640, y: 620, size: 240 }); lobe.idle(ctx); lobe.look(-0.8, 0);
  fx.in(tl, lobe, 0.2, { dur: 0.4 });
  const sheet = paperSheet(world, { x: 640, y: 470, w: 620, h: 560, rot: -2 });
  fx.in(tl, sheet, cue('d1:Pen') - 0.15); ctx.sfx('swish', cue('d1:Pen') - 0.15, { gain: 0.4 });
  const pn = pen(world, { x: 900, y: 620, rot: -34 });
  fx.in(tl, pn, cue('d1:again') - 0.1); ctx.sfx('pop', cue('d1:again'), { gain: 0.35 });
  // the pen scribbles a loose loop on the sheet (abstract, no bike)
  const scr = svgLayer(sheet, { w: 620, h: 560 });
  const scrP = svg('path', { d: 'M150 300 C170 220 260 210 280 280 C300 350 220 390 190 330 C170 280 250 230 330 250 C410 270 440 340 400 370 C360 400 320 330 380 300 C430 276 470 300 480 330', fill: 'none', stroke: INKT, 'stroke-width': 7, 'stroke-linecap': 'round', opacity: 0.85 });
  scr.appendChild(scrP); fx.draw(tl, scrP, cue('d1:Draw') - 0.1, 2.4);
  tl.to(pn, { x: '+=-60', y: '+=-30', duration: 2.4, ease: 'sine.inOut' }, cue('d1:Draw') - 0.1);
  tl.to(scrP, { opacity: 0, duration: 0.3 }, cue('d1:frame') - 0.6);
  lobe.lookTo(tl, cue('d1:Draw'), -0.9, 0.1); lobe.blink(tl, cue('d1:art'));
  const parts = [['FRAME', 'd1:frame', 1190, 250], ['PEDALS', 'd1:pedals', 1190, 370], ['CHAIN', 'd1:chain', 1190, 490]].map(([w, c, x, y], k) => {
    const n = label(world, w, { x, y, size: 64, color: C.cyan, cls: 't-display' });
    fx.in(tl, n, cue(c) - 0.12); ctx.sfx('pop', cue(c) - 0.1, { gain: 0.35, pitch: k * 2 }); return n;
  });
  const qm = label(world, '?', { x: 1190, y: 680, size: 160, color: C.sun, cls: 't-display' });
  fx.in(tl, qm, cue('d1:Where') - 0.1);
  lobe.squint(tl, cue('d1:Where'), 0.8, 0.35);
  // 15 ring
  const r15 = el('div', 'layer'); world.appendChild(r15);
  const r15s = svgLayer(r15); ring(r15s, 1190, 680, 80, { color: C.cyan, width: 12, track: 'rgba(61,220,255,.16)' }).set(1);
  label(r15, '15', { x: 1190, y: 684, size: 92, color: C.cyan, cls: 't-display' });
  gsap.set(r15, { autoAlpha: 0, transformOrigin: '1190px 680px' });
  tl.fromTo(r15, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.38, ease: 'back.out(1.6)', immediateRender: false }, cue('d1:Fifteen') - 0.12);
  ctx.sfx('tick', cue('d1:Fifteen') - 0.05, { gain: 0.5 });
  fx.out(tl, qm, cue('d1:Fifteen') - 0.25);
  // "pause the video": a small cyan pause sign
  const pz = el('div', 'abs', { width: '84px', height: '84px', borderRadius: '20px', border: `6px solid ${C.cyan}`, boxSizing: 'border-box' });
  pz.append(el('div', 'abs', { left: '20px', top: '18px', width: '12px', height: '36px', borderRadius: '4px', background: C.cyan }), el('div', 'abs', { left: '40px', top: '18px', width: '12px', height: '36px', borderRadius: '4px', background: C.cyan }));
  world.appendChild(pz); gsap.set(pz, { x: 1190, y: 840, xPercent: -50, yPercent: -50 });
  fx.in(tl, pz, cue('d1:pause') - 0.1); ctx.sfx('tick', cue('d1:pause'), { gain: 0.35, pitch: 4 });
  lobe.lookTo(tl, cue('d1:Fifteen'), -0.6, -0.1);
  for (const n of [...parts, r15, pz, pn]) fx.out(tl, n, DH0 - 0.5);
  fx.out(tl, sheet, DH0 - 0.5); fx.out(tl, lobe, DH0 - 0.5);

  // ------------------------------------------------------------ dh: still panel, empty sheet outline, countdown
  const still = stillPanel(calm, ctx, DH0);
  tl.to(still, { autoAlpha: 1, duration: 0.45, ease: 'none' }, DH0 - 0.5);
  tl.to(still, { autoAlpha: 0, duration: 0.4, ease: 'none' }, DH1 + 0.05);
  const hold = el('div', 'layer'); stim.appendChild(hold);
  const outline = el('div', 'abs', { left: '230px', top: '170px', width: '1000px', height: '660px', borderRadius: '28px', border: '5px solid rgba(244,241,234,.38)', boxSizing: 'border-box' });
  hold.appendChild(outline);
  countdown(hold, ctx, { x: 1530, y: 500, r: 130, width: 18, size: 150, t0: DH0, dur: 15 });
  gsap.set(hold, { autoAlpha: 0 }); tl.to(hold, { autoAlpha: 1, duration: 0.3, ease: 'none' }, DH0 - 0.35);
  tl.to(hold, { autoAlpha: 0, duration: 0.3, ease: 'none' }, DH1 + 0.05);
  ctx.sfx('tick', DH0, { gain: 0.4 });

  // ------------------------------------------------------------ d2-d4: the four bikes
  const XS = [318, 746, 1174, 1602], CY = 470, FAULTS = ['A', 'B', 'C', 'D'];
  const bikes = FAULTS.map((f, i) => bikeCard(world, f, { x: XS[i], y: CY }));
  const letters = FAULTS.map((f, i) => label(world, f, { x: XS[i], y: 252, size: 72, color: C.cyan, cls: 't-display' }));
  bikes.forEach((b, i) => { fx.in(tl, b, cue('d2:four') - 0.3 + i * 0.12); fx.in(tl, letters[i], cue('d2:four') - 0.2 + i * 0.12); ctx.sfx('pop', cue('d2:four') - 0.25 + i * 0.12, { gain: 0.35, pitch: i * 2 }); });
  const tr = thinkRing(world, { x: 960, y: 820, r: 44, color: C.cyan, width: 10 }); gsap.set(tr, { autoAlpha: 0 });
  const thinkA = B('d2').e + 0.05, thinkD = Math.max(0.6, cue('d3') - thinkA - 0.25);
  tl.to(tr, { autoAlpha: 1, duration: 0.15 }, thinkA); tr.run(tl, thinkA + 0.05, thinkD); tl.to(tr, { autoAlpha: 0, duration: 0.15 }, thinkA + 0.05 + thinkD);
  const kWhich = keyPhrase(world, 'Which one *works*?', { x: 960, y: 820, size: 88 });
  fx.in(tl, kWhich, cue('d2:actually') - 0.1); fx.out(tl, kWhich, thinkA - 0.15);
  // d3: C is right
  const ov = svgLayer(top);
  const cR = svg('rect', { x: XS[2] - 218, y: CY - 176, width: 436, height: 352, rx: 40, fill: 'none', stroke: C.sun, 'stroke-width': 10 }); ov.appendChild(cR);
  cR.setAttribute('pathLength', 1); cR.style.strokeDasharray = 1; gsap.set(cR, { strokeDashoffset: 1, opacity: 0 });
  tl.to(cR, { opacity: 1, duration: 0.05 }, cue('d3:this') - 0.15); tl.to(cR, { strokeDashoffset: 0, duration: 0.45, ease: 'power2.inOut' }, cue('d3:this') - 0.15);
  ctx.sfx('ding', cue('d3:this'), { gain: 0.5 });
  const chk = svg('g', {}); chk.append(svg('circle', { cx: XS[2] + 166, cy: CY - 168, r: 36, fill: C.mint }), svg('path', { d: `M${XS[2] + 148} ${CY - 168} L${XS[2] + 161} ${CY - 154} L${XS[2] + 185} ${CY - 182}`, fill: 'none', stroke: '#0A0F24', 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  ov.appendChild(chk); gsap.set(chk, { opacity: 0 });
  tl.fromTo(chk, { opacity: 0, scale: 0.4, svgOrigin: `${XS[2] + 166} ${CY - 168}` }, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(2.4)', immediateRender: false }, cue('d3:one'));
  for (const i of [0, 1, 3]) { tl.to(bikes[i], { opacity: 0.35, duration: 0.3 }, cue('d3:this')); tl.to(letters[i], { opacity: 0.35, duration: 0.3 }, cue('d3:this')); }
  lobe.lookTo(tl, cue('d3'), -0.5, -0.4);
  // per-frame highlights on C (and the faults in d4)
  const tChain = cue('d3:chain') - 0.1, tFrame = cue('d3:frame') - 0.1, tJ = [cue('d3:seat') - 0.1, cue('d3:pedals#2') - 0.1, cue('d3:handlebars') - 0.1], tArrow = cue('d3:front') - 0.15;
  const tOff = cue('d4') - 0.2;
  const tFault = { A: cue('d4:here') - 0.1, B: cue('d4:here#2') - 0.1, D: cue('d4:here#3') - 0.1 };
  const tEnd = cue('d5') - 0.3;
  ctx.onFrame((t) => {
    const off = 1 - prog(t, tOff, 0.3);
    const spinA = Math.max(0, Math.min(t, tOff + 0.3) - tArrow);
    bikes[2].redraw({
      hl: { chain: prog(t, tChain, 1.6) * off, frame: prog(t, tFrame, 0.35) * 0.9 * off, joints: tJ.map((a) => prog(t, a, 0.3) * off), arrow: prog(t, tArrow, 0.3) * off },
      spin: spinA * 2.4,
    });
    for (const [i, f] of [[0, 'A'], [1, 'B'], [3, 'D']]) bikes[i].redraw({ hl: { fault: prog(t, tFault[f], 0.25) * (1 - prog(t, tEnd - 0.2, 0.2)) } });
  });
  ctx.sfx('swish', tChain, { gain: 0.3 }); ctx.sfx('pop', tFrame, { gain: 0.3 });
  tJ.forEach((a, k) => ctx.sfx('tick', a + 0.05, { gain: 0.3, pitch: k * 2 }));
  ctx.sfx('whoosh', tArrow, { gain: 0.3 });
  // d4: the others
  tl.to(cR, { opacity: 0, duration: 0.25 }, tOff);
  for (const i of [0, 1, 3]) { tl.to(bikes[i], { opacity: 1, duration: 0.3 }, cue('d4:others') - 0.1); }
  tl.to(bikes[2], { opacity: 0.55, duration: 0.3 }, cue('d4:But') - 0.1);
  tl.to(letters, { opacity: 0, duration: 0.25 }, cue('d4:But') - 0.25);
  const fl = [['Chain on\nboth wheels', 0, 'A'], ["Can't steer", 1, 'B'], ['Pulls the\nfront wheel', 3, 'D']].map(([w, i, f]) => {
    const n = label(world, w.toUpperCase(), { x: XS[i], y: 730, size: 48, color: C.coral, width: 400, weight: 800 });
    n.style.lineHeight = '1.1';
    fx.in(tl, n, tFault[f] + 0.05); ctx.sfx('thud', tFault[f] + 0.05, { gain: 0.35 });
    return n;
  });
  lobe.lookTo(tl, tFault.A, -1, -0.3);
  for (const n of [...bikes, ...fl, chk]) fx.out(tl, n, tEnd);

  // ------------------------------------------------------------ d5: your drawing
  const lobe2 = Lobe(world, { x: 1460, y: 540, size: 280 }); lobe2.idle(ctx, { phase: 2 }); lobe2.look(-0.9, 0.3);
  fx.in(tl, lobe2, cue('d5') - 0.1, { dur: 0.4 });
  const sk = paperSheet(world, { x: 720, y: 450, w: 640, h: 460, rot: -2, lines: false });
  const skc = svgLayer(sk, { w: 640, h: 460 });
  const R = ctx.rng('sketch');
  const wob = (cx, cy, r) => { let d = ''; for (let i = 0; i <= 40; i++) { const a = (i / 40) * TAU + 0.3, rr = r * (1 + 0.05 * Math.sin(a * 3 + 1) + (R() - 0.5) * 0.03); d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1); } return d; };
  const skPaths = [wob(180, 300, 90), wob(470, 300, 90), 'M180 300 L300 310 L430 190 L250 190 L180 300', 'M300 310 L250 170 M230 165 L280 162', 'M430 190 L470 300 M420 180 L450 150 L480 158'];
  const skEls = skPaths.map((d) => { const p = svg('path', { d, fill: 'none', stroke: '#3A3F55', 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); skc.appendChild(p); return p; });
  const skChain = svg('path', { d: 'M300 310 C340 330 420 320 470 300', fill: 'none', stroke: C.coral, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-dasharray': '14 12' }); skc.appendChild(skChain);
  fx.in(tl, sk, cue('d5:look') - 0.15); ctx.sfx('swish', cue('d5:look') - 0.15, { gain: 0.4 });
  gsap.set(skChain, { opacity: 0 }); tl.to(skChain, { opacity: 1, duration: 0.2 }, cue('d5:wrong') - 0.1);
  const skQ = label(world, '?', { x: 1110, y: 560, size: 150, color: C.coral, cls: 't-display' });
  fx.in(tl, skQ, cue('d5:wrong') - 0.05); ctx.sfx('pop', cue('d5:wrong'), { gain: 0.35 });
  lobe2.lookTo(tl, cue('d5:wrong'), -0.9, 0.5); lobe2.blink(tl, cue('d5:ways'));
  const kAlone = keyPhrase(world, 'Far from *alone*', { x: 960, y: 860, size: 96 });
  fx.in(tl, kAlone, cue('d5:far') - 0.15);
  lobe2.lookTo(tl, cue('d5:far'), 0, 0.2);
  for (const n of [sk, skQ, kAlone]) fx.out(tl, n, cue('d6') - 0.3);
  fx.out(tl, lobe2, cue('d6') - 0.3);

  // ------------------------------------------------------------ d6: the study
  // a pawn drawing at a table
  const scene = el('div', 'layer'); world.appendChild(scene);
  const ssv = svgLayer(scene);
  ssv.append(
    svg('ellipse', { cx: 600, cy: 760, rx: 330, ry: 18, fill: 'rgba(3,5,16,.4)' }),
    svg('rect', { x: 300, y: 600, width: 600, height: 34, rx: 10, fill: '#8A6A4C' }),
    svg('rect', { x: 300, y: 624, width: 600, height: 10, rx: 4, fill: '#6B4F37' }),
    svg('rect', { x: 340, y: 634, width: 24, height: 120, rx: 8, fill: '#6B4F37' }), svg('rect', { x: 836, y: 634, width: 24, height: 120, rx: 8, fill: '#6B4F37' }),
    svg('rect', { x: 620, y: 584, width: 200, height: 18, rx: 4, fill: C.paper }),
  );
  const pw = figure(scene, { x: 500, y: 520, size: 230, color: C.paper });
  const pencil = svg('g', {}); pencil.append(svg('rect', { x: -6, y: -70, width: 12, height: 64, rx: 5, fill: '#2D5DA8' }), svg('path', { d: 'M-6 -6 L6 -6 L0 6 Z', fill: INKT }));
  ssv.appendChild(pencil);
  const tPen = cue('d6:drew');
  ctx.onFrame((t) => { const k = Math.max(0, t - tPen); pencil.setAttribute('transform', `translate(${(700 + 40 * Math.sin(k * 5.2)).toFixed(1)} ${(580 + 4 * Math.sin(k * 9.1)).toFixed(1)}) rotate(20)`); });
  gsap.set(scene, { autoAlpha: 0 });
  tl.fromTo(scene, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power3.out', immediateRender: false }, cue('d6:study') - 0.15);
  ctx.sfx('swish', cue('d6:study') - 0.15, { gain: 0.4 });
  // the choice card: four mini bikes, 2 x 2
  const choice = card(world, { x: 1300, y: 470, w: 640, h: 500, fill: C.paper, radius: 28 });
  const chv = document.createElement('canvas'); chv.width = 1280; chv.height = 1000; chv.className = 'abs'; Object.assign(chv.style, { left: 0, top: 0, width: '640px', height: '500px' }); choice.appendChild(chv);
  const cg = chv.getContext('2d');
  const MINI = [[165, 135, 'B'], [475, 135, 'C'], [165, 375, 'D'], [475, 375, 'A']];
  cg.scale(2, 2);
  for (const [x, y, f] of MINI) {
    cg.fillStyle = 'rgba(26,33,66,.06)'; cg.beginPath(); cg.roundRect(x - 145, y - 108, 290, 216, 18); cg.fill();
    cg.save(); cg.translate(x, y - 10); cg.scale(0.72, 0.72); drawBike(cg, f); cg.restore();
  }
  fx.in(tl, choice, cue('d6:picked') - 0.15); ctx.sfx('pop', cue('d6:picked') - 0.1, { gain: 0.4 });
  const kChoices = label(world, 'CHOICES', { x: 1300, y: 780, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, kChoices, cue('d6:choices') - 0.15);
  tl.to(scene, { autoAlpha: 0, y: -20, duration: 0.25, ease: 'power2.in' }, cue('d6:Among') - 0.3);
  tl.to(choice, { autoAlpha: 0, duration: 0.25, ease: 'power2.in' }, cue('d6:Among') - 0.3);
  fx.out(tl, kChoices, cue('d6:Among') - 0.3);
  // a row of pawns, 5 of 12 marked coral
  const row = []; const CORAL = [1, 3, 6, 8, 10];
  for (let i = 0; i < 12; i++) row.push(figure(world, { x: 300 + i * 120, y: 470, size: 120, color: C.paper }));
  row.forEach((p, i) => fx.in(tl, p, cue('d6:Among') - 0.05 + i * 0.04, { dur: 0.3 }));
  ctx.sfx('rise', cue('d6:Among'), { gain: 0.3 });
  CORAL.forEach((i, k) => { const fillEls = [...row[i].querySelectorAll('path, circle')]; tl.to(fillEls, { attr: { fill: C.coral }, duration: 0.2 }, cue('d6:half') - 0.1 + k * 0.12); ctx.sfx('tick', cue('d6:half') - 0.1 + k * 0.12, { gain: 0.25, pitch: k }); });
  const lHalf = el('div', 't-body', { fontSize: '56px', color: C.paper, whiteSpace: 'nowrap' }, `close to half: <span style="color:${C.coral}">chain wrong</span>`);
  world.appendChild(lHalf); gsap.set(lHalf, { x: 960, y: 680, xPercent: -50, yPercent: -50 }); lHalf.classList.add('abs');
  fx.in(tl, lHalf, cue('d6:chain') - 0.15);
  // a tiny wrong chain above each coral pawn
  const wv = svgLayer(world);
  const minis = CORAL.map((i) => { const p = svg('path', { d: `M${300 + i * 120 - 26} 380 C${300 + i * 120 - 8} 364 ${300 + i * 120 + 10} 396 ${300 + i * 120 + 28} 376`, fill: 'none', stroke: C.coral, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-dasharray': '10 8' }); wv.appendChild(p); gsap.set(p, { opacity: 0 }); return p; });
  minis.forEach((p, k) => tl.to(p, { opacity: 1, duration: 0.2 }, cue('d6:chain') + k * 0.08));
  for (const n of [...row, lHalf]) fx.out(tl, n, cue('d6:even') - 0.3);
  tl.to(minis, { opacity: 0, duration: 0.2 }, cue('d6:even') - 0.3);
  // the choice card again, a coral cross on a wrong pick
  tl.set(choice, { x: 960, y: 450 }, cue('d6:even') - 0.3);
  tl.fromTo(choice, { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, cue('d6:even') - 0.15);
  ctx.sfx('swish', cue('d6:even') - 0.15, { gain: 0.4 });
  const xg = svgLayer(top);
  const PX = 960 - 320 + 165, PY = 450 - 250 + 375;   // the D mini (chain to the front wheel)
  const pick = svg('rect', { x: PX - 150, y: PY - 113, width: 300, height: 226, rx: 22, fill: 'none', stroke: C.coral, 'stroke-width': 8 });
  const cross = svg('g', {}); cross.append(svg('path', { d: `M${PX - 50} ${PY - 50} L${PX + 50} ${PY + 50} M${PX + 50} ${PY - 50} L${PX - 50} ${PY + 50}`, stroke: C.coral, 'stroke-width': 22, 'stroke-linecap': 'round' }));
  xg.append(pick, cross); gsap.set([pick, cross], { opacity: 0 });
  tl.to(pick, { opacity: 1, duration: 0.2 }, cue('d6:picked#2') - 0.15);
  tl.fromTo(cross, { opacity: 0, scale: 1.6, svgOrigin: `${PX} ${PY}` }, { opacity: 1, scale: 1, duration: 0.22, ease: 'power4.in', immediateRender: false }, cue('d6:wrong#2') - 0.1);
  ctx.sfx('thud', cue('d6:wrong#2') + 0.05, { gain: 0.5 });
  const lThird = el('div', 't-body', { fontSize: '56px', color: C.paper, whiteSpace: 'nowrap' }, `more than a third: <span style="color:${C.coral}">wrong chain</span>`);
  world.appendChild(lThird); gsap.set(lThird, { x: 960, y: 830, xPercent: -50, yPercent: -50 }); lThird.classList.add('abs');
  fx.in(tl, lThird, cue('d6:more') - 0.15);
  for (const n of [choice, lThird, pick, cross]) fx.out(tl, n, cue('d7') - 0.3);

  // ------------------------------------------------------------ d7: thousands of bikes; seeing vs building
  const crowd = document.createElement('canvas'); crowd.width = 1920; crowd.height = 1080; crowd.className = 'abs'; Object.assign(crowd.style, { left: 0, top: 0 });
  world.appendChild(crowd); const kg = crowd.getContext('2d');
  // pre-render one silhouette
  const sil = document.createElement('canvas'); sil.width = 400; sil.height = 240; const sg = sil.getContext('2d');
  sg.translate(200, 110); drawBike(sg, 'C', { mono: '#F4F1EA' });
  const RC = ctx.rng('crowd'); const crowdPts = [];
  for (let r = 0; r < 7; r++) for (let c = 0; c < 11; c++) crowdPts.push({ x: 170 + c * 158 + (r % 2) * 70 + (RC() - 0.5) * 30, y: 180 + r * 100 + (RC() - 0.5) * 16, s: 0.34 + RC() * 0.08, d: RC() * 0.9, a: 0.35 + RC() * 0.45 });
  const tCrowd = cue('d7:thousands') - 0.4, tCrowdOut = cue('d7:know') - 0.3;
  ctx.onFrame((t) => {
    kg.clearRect(0, 0, 1920, 1080);
    const out = prog(t, tCrowdOut, 0.35);
    if (t < tCrowd || out >= 1) return;
    for (const p of crowdPts) {
      const a = prog(t, tCrowd + p.d, 0.3); if (a <= 0) continue;
      kg.globalAlpha = a * p.a * (1 - out); const s = p.s * (0.8 + 0.2 * a);
      kg.drawImage(sil, p.x - 200 * s, p.y - 120 * s, 400 * s, 240 * s);
    }
    kg.globalAlpha = 1;
  });
  ctx.sfx('rise', tCrowd, { gain: 0.35 });
  // left: one bike + a sun eye; right: a gear with a coral "?"
  const jobs = el('div', 'layer'); world.appendChild(jobs);
  const jL = bikeCard(jobs, 'C', { x: 560, y: 470, w: 480, h: 340, scale: 1.12 });
  const jv = svgLayer(jobs);
  const eye = svg('g', { transform: 'translate(560 210)' });
  eye.append(svg('path', { d: 'M-90 0 Q0 -70 90 0 Q0 70 -90 0 Z', fill: C.sun }), svg('circle', { r: 30, fill: INKT }), svg('circle', { cx: 10, cy: -10, r: 9, fill: C.paper }));
  jv.appendChild(eye);
  const gear = svg('g', { transform: 'translate(1360 470)' });
  const teeth = 10; let gd = '';
  for (let i = 0; i < teeth * 2; i++) { const a = (i / (teeth * 2)) * TAU, a2 = ((i + 1) / (teeth * 2)) * TAU, r = i % 2 ? 120 : 150; gd += `${i ? 'L' : 'M'}${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)} L${(r * Math.cos(a2)).toFixed(1)} ${(r * Math.sin(a2)).toFixed(1)} `; }
  gear.append(svg('path', { d: gd + 'Z', fill: '#4A5378' }), svg('circle', { r: 60, fill: C.ink2 }));
  jv.appendChild(gear);
  const gq = label(jobs, '?', { x: 1360, y: 478, size: 150, color: C.coral, cls: 't-display' });
  const tSpin = cue('d7:how');
  ctx.onFrame((t) => { const k = Math.max(0, t - tSpin); gear.setAttribute('transform', `translate(1360 470) rotate(${(k * 18).toFixed(2)})`); });
  for (const n of [jL, eye, gear, gq]) gsap.set(n, { opacity: 0 });
  tl.fromTo(jL, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, cue('d7:know') - 0.1);
  tl.fromTo(eye, { opacity: 0, scale: 0.4, svgOrigin: '560 210' }, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(2)', immediateRender: false }, cue('d7:instant') - 0.15);
  ctx.sfx('ding', cue('d7:instant') - 0.1, { gain: 0.45 });
  tl.fromTo(eye, { scaleY: 1, svgOrigin: '560 210' }, { scaleY: 0.1, duration: 0.07, yoyo: true, repeat: 1, ease: 'none', immediateRender: false }, cue('d7:see') - 0.05);
  tl.fromTo(gear, { opacity: 0 }, { opacity: 1, duration: 0.35, immediateRender: false }, cue('d7:knowing#2') - 0.15);
  fx.in(tl, gq, cue('d7:how') - 0.1); ctx.sfx('pop', cue('d7:how'), { gain: 0.4, pitch: -2 });
  gsap.set(gq, { autoAlpha: 0 });
  const kJobs = keyPhrase(world, 'Two different *jobs*', { x: 960, y: 860, size: 96 });
  fx.in(tl, kJobs, cue('d7:different') - 0.15);
  for (const n of [jobs, kJobs]) fx.out(tl, n, cue('d8') - 0.3);

  // ------------------------------------------------------------ d8: the scoreboard
  const board = card(world, { x: 860, y: 470, w: 940, h: 640, fill: C.ink3, radius: 36, rim: 'rgba(120,140,255,.35)' });
  board.appendChild(el('div', 't-display abs', { left: 0, top: '54px', width: '940px', textAlign: 'center', fontSize: '96px', color: C.paper }, 'Your <span style="color:' + C.coral + '">memory</span>'));
  const rows = [['Names', 'x'], ['Bike', 'x'], ['Word', '…']].map(([w, m], k) => {
    const y = 220 + k * 130;
    const r = el('div', 'abs', { left: '90px', top: y + 'px', width: '760px', height: '104px', borderRadius: '22px', background: 'rgba(244,241,234,.07)' });
    const t = el('div', 't-display abs', { left: '44px', top: '22px', fontSize: '76px', color: C.mute }, w);
    let mk;
    if (m === 'x') {
      mk = svg('svg', { width: 72, height: 72, viewBox: '-36 -36 72 72' }); mk.classList.add('abs'); Object.assign(mk.style, { left: '650px', top: '16px' });
      mk.appendChild(svg('path', { d: 'M-24 -24 L24 24 M24 -24 L-24 24', stroke: C.coral, 'stroke-width': 13, 'stroke-linecap': 'round' }));
    } else mk = el('div', 't-display abs', { left: '640px', top: '6px', fontSize: '84px', color: C.coral }, '…');
    r.append(t, mk); board.appendChild(r);
    gsap.set(mk, { opacity: 0 });
    return { r, t, mk };
  });
  fx.in(tl, board, cue('d8:memory') - 0.2); ctx.sfx('swish', cue('d8:memory') - 0.2, { gain: 0.4 });
  const lit = (k, at) => { tl.to(rows[k].t, { color: C.paper, duration: 0.2 }, at); tl.to(rows[k].r, { background: 'rgba(255,90,78,.22)', duration: 0.2 }, at); tl.fromTo(rows[k].mk, { opacity: 0, scale: 1.8 }, { opacity: 1, scale: 1, duration: 0.22, ease: 'power4.in', immediateRender: false }, at); ctx.sfx('thud', at + 0.15, { gain: 0.4 }); };
  lit(0, cue('d8:name') - 0.1); lit(1, cue('d8:draw') - 0.1); lit(2, cue('d8:word') - 0.15);
  // the third row pulses as a teaser (about once a second, a scale pulse, no flashing)
  const tP = cue('d8:word') + 0.2;
  ctx.onFrame((t) => { if (t < tP) return; const k = 1 + 0.04 * Math.max(0, Math.sin((t - tP) * Math.PI * 1.6)); rows[2].r.style.transform = `scale(${k.toFixed(4)})`; });
  const lobe3 = Lobe(world, { x: 1560, y: 600, size: 240 }); lobe3.idle(ctx, { phase: 3 }); lobe3.look(-0.9, -0.2);
  fx.in(tl, lobe3, cue('d8') - 0.1, { dur: 0.4 });
  lobe3.lookTo(tl, cue('d8:name'), -0.9, -0.3); lobe3.squint(tl, cue('d8:draw'), 0.6, 0.4); lobe3.lookTo(tl, cue('d8:word'), -0.9, 0.4); lobe3.surprise(tl, cue('d8:find'), 0.6);
}
