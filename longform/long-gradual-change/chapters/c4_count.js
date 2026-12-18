// Chapter 4 (Test 5 / 5): counting touches, the cyan cross (inattentional blindness), attention as a filter.
// k0 the shelf (shelfP), sun ring on the mug, "Mug: same as ever". k1 the rule as a diagram (a sun square touching the
// edge: "+1"; a cyan circle: "ignore"). kh (15 s hold) on a still panel: 4 sun squares + 4 cyan circles bounce in the box
// (pure functions of time, lib/c24_motion.js: exactly 12 yellow edge touches, checked below); the cyan cross crosses the
// middle from kh + 5 to kh + 10, drawn under the shapes. k2 frozen, "12". k3 the cross at mid-path, ringed. k4-k5 replay
// of kh + 4 .. kh + 11 at half speed (squares dimmed, cross ringed), then the box steps left for two bars (94% / almost
// nobody). k6 spotlight vs filter. k7 the ball game with a gorilla-suit figure; close to half missed it.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, label, keyPhrase, tag, card, Lobe, fx, svgLayer, arrow, canvas2d, figure } from '/engine/js/kit.js';
import { drawShelf, shelfP, mugAt } from './lib/shelf.js';
import { stillPanel, sunRing, ringIn } from './lib/c24_pics.js';
import { BOX, HOLD, SQUARES, CIRCLES, CROSS, posAt, crossX, countTouches } from './lib/c24_motion.js';

const TAU = Math.PI * 2;
function sq(g, x, y, a = 1) { g.globalAlpha = a; g.fillStyle = C.sun; g.beginPath(); g.roundRect(x - 32, y - 32, 64, 64, 10); g.fill(); g.fillStyle = '#D9A514'; g.beginPath(); g.roundRect(x - 32, y + 20, 64, 12, [0, 0, 10, 10]); g.fill(); g.globalAlpha = 1; }
function ci(g, x, y, a = 1) { g.globalAlpha = a; g.fillStyle = C.cyan; g.beginPath(); g.arc(x, y, 32, 0, TAU); g.fill(); g.globalAlpha = 1; }
function cross(g, x, y, a = 1, color = C.cyan) { g.globalAlpha = a; g.fillStyle = color; g.beginPath(); g.roundRect(x - CROSS.arm / 2, y - CROSS.bar / 2, CROSS.arm, CROSS.bar, 6); g.fill(); g.beginPath(); g.roundRect(x - CROSS.bar / 2, y - CROSS.arm / 2, CROSS.bar, CROSS.arm, 6); g.fill(); g.globalAlpha = 1; }

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const world = ctx.layer('world', 10), calm = ctx.layer('calm', 25), stim = ctx.layer('stim', 30), top = ctx.layer('top', 35), ui = ctx.layer('ui', 40);
  for (const l of [world, calm, stim, top, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const ov = svgLayer(top);

  // the checker (BRIEF: exactly 12 yellow edge touches during kh, no corner hits)
  const KH = cue('kh'), KE = ctx.beat('kh').e;
  const nTouch = countTouches();
  if (nTouch !== 12) console.warn(`[c4_count] yellow edge touches in kh = ${nTouch}, expected 12`);
  if (Math.abs(KE - KH - HOLD) > 0.02) console.warn(`[c4_count] kh lasts ${(KE - KH).toFixed(2)} s, the motion was checked for ${HOLD} s`);

  // ------------------------------------------------------------ k0: the shelf
  const shelfC = canvas2d(world); const SA = 0.1, SZ = cue('k1') - 0.55;
  ctx.onFrame((t) => { const a = Math.min(clamp((t - SA) / 0.5), 1 - clamp((t - SZ) / 0.5)); shelfC.g.clearRect(0, 0, 1920, 1080); if (a > 0) drawShelf(shelfC.g, shelfP(ctx, t), { alpha: a }); });
  const lobe = Lobe(world, { x: 520, y: 600, size: 300 }); lobe.idle(ctx); lobe.look(1, 0.15);
  fx.in(tl, lobe, 0.15, { dur: 0.45 });
  const mg = mugAt();
  const rM = sunRing(ov, mg.x, mg.y, mg.r + 26); ringIn(tl, rM, cue('k0:mug') - 0.15); ctx.sfx('ding', cue('k0:mug') - 0.1, { gain: 0.45 });
  lobe.blink(tl, cue('k0:shelf')); lobe.lookTo(tl, cue('k0:mug') - 0.2, 1, 0.15);
  const kM = keyPhrase(top, 'Mug: *same* as ever', { x: 560, y: 870, size: 88 }); fx.in(tl, kM, cue('k0:Same') - 0.1);
  lobe.blink(tl, cue('k0:Good'));
  tl.to(rM, { opacity: 0, duration: 0.25 }, SZ); fx.out(tl, kM, SZ); fx.out(tl, lobe, SZ + 0.1);

  // ------------------------------------------------------------ k1: the rule
  const t5 = tag(ui, 'Test 5 / 5'); fx.fadeIn(tl, t5, cue('k1') - 0.1, 0.35); fx.fadeOut(tl, t5, cue('k1:Ready') - 0.9, 0.3);
  const t5b = tag(ui, 'Test 5 / 5'); fx.fadeIn(tl, t5b, KE + 0.4, 0.35); fx.fadeOut(tl, t5b, cue('k6') - 0.3, 0.3);
  const D = svgLayer(world);
  const mb = svg('rect', { x: 380, y: 270, width: 780, height: 420, rx: 22, fill: 'none', stroke: 'rgba(244,241,234,.4)', 'stroke-width': 4 }); D.appendChild(mb);
  gsap.set(mb, { opacity: 0 }); tl.to(mb, { opacity: 1, duration: 0.3 }, cue('k1:box') - 0.4);
  const dS = svg('g', {}, [svg('rect', { x: -32, y: -32, width: 64, height: 64, rx: 10, fill: C.sun }), svg('rect', { x: -32, y: 20, width: 64, height: 12, rx: 6, fill: '#D9A514' })]);
  const dC = svg('circle', { cx: 0, cy: 0, r: 32, fill: C.cyan });
  D.append(dS, dC);
  gsap.set(dS, { x: 600, y: 420, autoAlpha: 0 }); gsap.set(dC, { x: 760, y: 600, autoAlpha: 0 });
  tl.fromTo(dS, { autoAlpha: 0, scale: 0.5 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(1.8)', immediateRender: false }, cue('k1:Shapes') - 0.1);
  tl.fromTo(dC, { autoAlpha: 0, scale: 0.5 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(1.8)', immediateRender: false }, cue('k1:Shapes') + 0.05);
  ctx.sfx('pop', cue('k1:Shapes') - 0.1, { gain: 0.4 }); ctx.sfx('pop', cue('k1:Shapes') + 0.05, { gain: 0.4, pitch: 4 });
  // bounce around: the square drifts, then runs into the right edge on "hit"
  tl.to(dS, { x: 820, y: 380, duration: cue('k1:Count') - cue('k1:bounce'), ease: 'none' }, cue('k1:bounce'));
  tl.to(dS, { x: 1126, y: 330, duration: cue('k1:hit') - cue('k1:Count'), ease: 'power1.in' }, cue('k1:Count'));
  tl.to(dS, { x: 960, y: 300, duration: 1.4, ease: 'power2.out' }, cue('k1:hit'));
  tl.to(dC, { x: 560, y: 560, duration: cue('k1:Ready') - cue('k1:bounce'), ease: 'none' }, cue('k1:bounce'));
  const spark = svg('g', {}); D.appendChild(spark);
  for (let k = 0; k < 7; k++) { const a = Math.PI + (k - 3) * 0.42; spark.appendChild(svg('line', { x1: 1160 + 30 * Math.cos(a + Math.PI), y1: 330 + 30 * Math.sin(a + Math.PI), x2: 1160 + 62 * Math.cos(a + Math.PI), y2: 330 + 62 * Math.sin(a + Math.PI), stroke: C.sun, 'stroke-width': 7, 'stroke-linecap': 'round' })); }
  gsap.set(spark, { autoAlpha: 0, svgOrigin: '1160 330' });
  tl.fromTo(spark, { autoAlpha: 1, scale: 0.6 }, { autoAlpha: 0, scale: 1.3, duration: 0.6, ease: 'power2.out', immediateRender: false }, cue('k1:hit'));
  ctx.sfx('tick', cue('k1:hit'), { gain: 0.5 });
  const p1 = label(world, 'HIT', { x: 1290, y: 300, size: 96, color: C.sun, cls: 't-display' }); fx.in(tl, p1, cue('k1:hit'));
  const lT = label(world, 'touch!', { x: 1290, y: 390, size: 48, color: C.sun, cls: 't-mono' }); fx.in(tl, lT, cue('k1:edge') - 0.05);
  const lI = label(world, 'ignore', { x: 560, y: 640, size: 48, color: C.cyan, cls: 't-mono' }); fx.in(tl, lI, cue('k1:Ignore') - 0.1);
  tl.to(dC, { autoAlpha: 0.45, duration: 0.3 }, cue('k1:Ignore'));
  const lobe1 = Lobe(world, { x: 1620, y: 600, size: 230 }); lobe1.idle(ctx, { phase: 2 }); lobe1.look(-0.9, -0.2);
  fx.in(tl, lobe1, cue('k1') + 0.1, { dur: 0.4 });
  lobe1.lookTo(tl, cue('k1:hit') - 0.3, -0.5, -0.6); lobe1.lookTo(tl, cue('k1:Ignore'), -1, 0.3); lobe1.blink(tl, cue('k1:box'));
  for (const n of [p1, lT, lI, lobe1]) fx.out(tl, n, cue('k1:Ready') - 0.9);
  tl.to([mb, dS, dC], { autoAlpha: 0, duration: 0.25 }, cue('k1:Ready') - 0.9);

  // ------------------------------------------------------------ kh .. k5: the box
  const still = stillPanel(calm);
  tl.to(still, { autoAlpha: 1, duration: 0.5, ease: 'none' }, cue('k1:Ready') - 0.85);
  tl.to(still, { autoAlpha: 0, duration: 0.5, ease: 'none' }, cue('k5') - 0.2);
  const wrap = el('div', 'layer'); stim.appendChild(wrap); gsap.set(wrap, { transformOrigin: `${BOX.cx}px ${BOX.cy}px` });
  const bc = canvas2d(wrap);
  const A0 = cue('k1:Ready') - 0.3, BX0 = cue('k1:Ready') - 0.6;
  const R0 = cue('k4') + 0.1, RE = R0 + 14;                 // replay kh + 4 .. kh + 11 at half speed
  const DIM0 = KE + 0.35, XS0 = cue('k3:cross') - 0.15;      // k2/k3: shapes dimmed; the cross shown at mid-path
  const sOf = (t) => (t < R0 - 0.2 ? clamp(t - KH, 0, HOLD) : 4 + clamp((t - R0) / 2, 0, 7));
  ctx.onFrame((t) => {
    const g = bc.g; g.clearRect(0, 0, 1920, 1080);
    const aBox = clamp((t - BX0) / 0.3); if (aBox <= 0) return;
    g.globalAlpha = aBox; g.strokeStyle = 'rgba(244,241,234,.4)'; g.lineWidth = BOX.line;
    g.beginPath(); g.roundRect(BOX.cx - BOX.w / 2, BOX.cy - BOX.h / 2, BOX.w, BOX.h, 18); g.stroke(); g.globalAlpha = 1;
    const aIn = clamp((t - A0) / 0.25); if (aIn <= 0) return;
    const s = sOf(t), replay = t >= R0 - 0.2;
    const dim = replay ? 0 : clamp((t - DIM0) / 0.3) - clamp((t - (R0 - 0.5)) / 0.3);
    const aSq = aIn * (replay ? 0.32 : 1 - 0.7 * dim), aCi = aIn * (replay ? 0.85 : 1 - 0.7 * dim);
    // the cross: under the shapes, clipped to the box's inside
    if (s > CROSS.t0 && s < CROSS.t1) {
      g.save(); g.beginPath(); g.rect(BOX.cx - BOX.w / 2 + 2, BOX.cy - BOX.h / 2 + 2, BOX.w - 4, BOX.h - 4); g.clip();
      cross(g, crossX(s), CROSS.y, aIn); g.restore();
    }
    for (const c of CIRCLES) { const [x, y] = posAt(c, s); ci(g, x, y, aCi); }
    for (const q of SQUARES) { const [x, y] = posAt(q, s); sq(g, x, y, aSq); }
    // k3: the cross at mid-path, ringed
    if (!replay && t >= XS0) { const a = clamp((t - XS0) / 0.3); cross(g, BOX.cx, CROSS.y, a); }
    // replay: a sun ring follows the cross while it is inside the box
    if (replay) { const x = crossX(s), inside = x > BOX.cx - BOX.w / 2 + 40 && x < BOX.cx + BOX.w / 2 - 40; if (s > CROSS.t0 && s < CROSS.t1 && inside) { g.strokeStyle = C.sun; g.lineWidth = 8; g.beginPath(); g.arc(x, CROSS.y, 100, 0, TAU); g.stroke(); } }
  });
  ctx.sfx('pop', A0, { gain: 0.35 });
  // k2: twelve
  const n12 = label(top, '12', { x: 960, y: 500, size: 320, color: C.sun, cls: 't-display' });
  n12.style.webkitTextStroke = '28px #070B1C'; n12.style.paintOrder = 'stroke fill';
  fx.in(tl, n12, cue('k2:twelve') - 0.12); ctx.sfx('ding', cue('k2:twelve') - 0.1, { gain: 0.5 });
  fx.out(tl, n12, cue('k3') - 0.3);
  const kQ = keyPhrase(top, 'Anything *else*?', { x: 960, y: 900, size: 80 }); fx.in(tl, kQ, cue('k3:anything') - 0.1); fx.out(tl, kQ, cue('k3:cross') - 0.3);
  // k3: the ring on the cross
  const rX = sunRing(ov, BOX.cx, CROSS.y, 110); ringIn(tl, rX, cue('k3:cross')); ctx.sfx('ding', cue('k3:cross'), { gain: 0.45, pitch: 3 });
  const lX = label(top, 'blue cross', { x: 960, y: 900, size: 56, color: C.cyan, cls: 't-mono' }); fx.in(tl, lX, cue('k3:cross') + 0.1);
  tl.to(rX, { opacity: 0, duration: 0.2 }, R0 - 0.35); fx.out(tl, lX, R0 - 0.35);
  // k4: slowed down
  const lSl = label(top, 'SLOWED DOWN', { x: 960, y: 118, size: 48, color: C.cyan, cls: 't-mono' }); fx.in(tl, lSl, cue('k4:slowed') - 0.1); fx.out(tl, lSl, cue('k5') - 0.3);
  ctx.sfx('whoosh', R0, { gain: 0.3 });
  // k5: the box steps left, two bars on the right
  tl.to(wrap, { x: 560 - BOX.cx, y: 470 - BOX.cy, scale: 0.55, duration: 0.7, ease: 'power3.inOut' }, cue('k5') - 0.15);
  const BASE = 690, BH = 400, BW = 150, X1 = 1180, X2 = 1600;
  const bars = svgLayer(world);
  bars.appendChild(svg('rect', { x: X1 - 210, y: BASE, width: X2 - X1 + 420, height: 5, rx: 2.5, fill: C.line }));
  const b1 = svg('rect', { x: X1 - BW / 2, y: BASE, width: BW, height: 0, rx: 14, fill: C.sun }), b2 = svg('rect', { x: X2 - BW / 2, y: BASE, width: BW, height: 0, rx: 6, fill: C.coral });
  bars.append(b1, b2);
  gsap.set(bars, { autoAlpha: 0 }); tl.to(bars, { autoAlpha: 1, duration: 0.3 }, cue('k5:study') - 0.2);
  const icon = (x, color) => { const g = svg('g', {}, [svg('rect', { x: x - 30, y: BASE + 46 - 9, width: 60, height: 18, rx: 4, fill: color }), svg('rect', { x: x - 9, y: BASE + 46 - 30, width: 18, height: 60, rx: 4, fill: color })]); bars.appendChild(g); gsap.set(g, { autoAlpha: 0 }); return g; };
  const ic1 = icon(X1, C.sun), ic2 = icon(X2, C.cyan);
  const l1 = label(world, 'cross = color\ncounted', { x: X1, y: BASE + 150, size: 48, color: C.paper, width: 400 }), l2 = label(world, 'cross = color\nignored', { x: X2, y: BASE + 150, size: 48, color: C.paper, width: 400 });
  tl.to(ic1, { autoAlpha: 1, duration: 0.25 }, cue('k5:matched') - 0.1); fx.in(tl, l1, cue('k5:matched') - 0.1);
  const g1 = { p: 0 }, h1 = BH * 0.94;
  const v1 = label(world, '0%', { x: X1, y: BASE - h1 - 60, size: 80, color: C.sun, cls: 't-display' }); gsap.set(v1, { autoAlpha: 0 });
  tl.to(g1, { p: 1, duration: 0.8, ease: 'power3.out', onUpdate: () => { b1.setAttribute('y', BASE - h1 * g1.p); b1.setAttribute('height', h1 * g1.p); v1.textContent = Math.round(94 * g1.p) + '%'; } }, cue('k5:ninety-four') - 0.15);
  tl.to(v1, { autoAlpha: 1, duration: 0.2 }, cue('k5:ninety-four') - 0.15);
  ctx.sfx('rise', cue('k5:ninety-four') - 0.2, { gain: 0.3 });
  tl.to(ic2, { autoAlpha: 1, duration: 0.25 }, cue('k5:matched#2') - 0.1); fx.in(tl, l2, cue('k5:matched#2') - 0.1);
  const g2 = { p: 0 }, h2 = 14;
  tl.to(g2, { p: 1, duration: 0.5, ease: 'power3.out', onUpdate: () => { b2.setAttribute('y', BASE - h2 * g2.p); b2.setAttribute('height', h2 * g2.p); } }, cue('k5:almost') - 0.1);
  const v2 = label(world, 'almost nobody', { x: X2, y: BASE - 70, size: 56, color: C.coral, cls: 't-display' }); fx.in(tl, v2, cue('k5:almost') - 0.05);
  ctx.sfx('drop', cue('k5:almost'), { gain: 0.35 });
  for (const n of [l1, l2, v1, v2]) fx.out(tl, n, cue('k6') - 0.3);
  tl.to([bars, wrap], { autoAlpha: 0, duration: 0.25 }, cue('k6') - 0.3);

  // ------------------------------------------------------------ k6: spotlight vs filter
  const K6 = svgLayer(world);
  // left: a lamp and its cone on a patch of mixed shapes
  const lamp = svg('g', {}, [svg('rect', { x: 400, y: 150, width: 16, height: 60, fill: '#CFC9BC' }), svg('path', { d: 'M350 260 L466 260 L438 200 L378 200 Z', fill: C.paper })]);
  const cone = svg('path', { d: 'M368 260 L448 260 L640 640 L176 640 Z', fill: C.sun, opacity: 0.22 });
  const spot = svg('ellipse', { cx: 408, cy: 640, rx: 232, ry: 48, fill: C.sun, opacity: 0.3 });
  const mixL = svg('g', {}, [
    svg('rect', { x: 300, y: 590, width: 56, height: 56, rx: 9, fill: C.sun }), svg('circle', { cx: 410, cy: 616, r: 28, fill: C.cyan }),
    svg('rect', { x: 460, y: 594, width: 56, height: 56, rx: 9, fill: C.sun }), svg('circle', { cx: 760, cy: 618, r: 28, fill: C.cyan, opacity: 0.5 }), svg('rect', { x: 830, y: 590, width: 56, height: 56, rx: 9, fill: C.sun, opacity: 0.5 }),
  ]);
  const beam = svg('g', {}, [cone, spot]);
  K6.append(beam, lamp, mixL);
  gsap.set([lamp, mixL, beam], { autoAlpha: 0 });
  tl.to(mixL, { autoAlpha: 1, duration: 0.3 }, cue('k6') - 0.05); tl.to(lamp, { autoAlpha: 1, duration: 0.3 }, cue('k6:only') - 0.1);
  tl.to(beam, { autoAlpha: 1, duration: 0.35 }, cue('k6:spotlight') - 0.1);
  ctx.sfx('swish', cue('k6:spotlight') - 0.1, { gain: 0.4 });
  const lSp = label(world, 'SPOTLIGHT', { x: 408, y: 740, size: 48, color: C.cyan, cls: 't-mono' }); fx.in(tl, lSp, cue('k6:spotlight'));
  // right: the filter (a sieve): yellow is caught, cyan passes right through
  const FX = 1360, FY = 520;
  const sieve = svg('g', {}, [svg('rect', { x: FX - 260, y: FY, width: 520, height: 22, rx: 11, fill: C.paper })]);
  for (let k = 0; k < 6; k++) sieve.appendChild(svg('rect', { x: FX - 220 + k * 80, y: FY + 4, width: 40, height: 14, rx: 7, fill: C.ink }));
  K6.appendChild(sieve); gsap.set(sieve, { autoAlpha: 0 }); fx.in(tl, sieve, cue('k6:filter') - 0.1, { y: 0 });
  const lFi = label(world, 'FILTER', { x: FX, y: 740, size: 48, color: C.cyan, cls: 't-mono' }); fx.in(tl, lFi, cue('k6:filter'));
  const drop = (shape, x, at, caught) => {
    K6.appendChild(shape); gsap.set(shape, { x, y: 200, autoAlpha: 0 });
    tl.to(shape, { autoAlpha: 1, duration: 0.15 }, at);
    if (caught) { tl.to(shape, { y: FY - 30, duration: 0.55, ease: 'power2.in' }, at); tl.to(shape, { scale: 1.15, duration: 0.12, yoyo: true, repeat: 1, ease: 'power2.out' }, at + 0.55); ctx.sfx('tick', at + 0.55, { gain: 0.4 }); }
    else { tl.to(shape, { y: 880, duration: 1.0, ease: 'power1.in' }, at); tl.to(shape, { autoAlpha: 0, duration: 0.25 }, at + 0.8); }
  };
  const mkS = () => svg('rect', { x: -28, y: -28, width: 56, height: 56, rx: 9, fill: C.sun }), mkC = () => svg('circle', { cx: 0, cy: 0, r: 28, fill: C.cyan });
  drop(mkS(), FX - 140, cue('k6:looking') - 0.4, true); drop(mkS(), FX + 120, cue('k6:looking') + 0.1, true);
  drop(mkC(), FX - 20, cue('k6:pass') - 0.2, false); drop(mkC(), FX + 60, cue('k6:through') - 0.3, false);
  const lSeen = label(world, 'seen', { x: FX, y: 380, size: 48, color: C.sun, cls: 't-mono' }); fx.in(tl, lSeen, cue('k6:for#2') - 0.1);
  const kF = keyPhrase(top, 'Attention *filters*', { x: 960, y: 880, size: 96 }); fx.in(tl, kF, cue('k6:also') - 0.1);
  tl.to(K6, { autoAlpha: 0, duration: 0.25 }, cue('k7') - 0.3);
  for (const n of [lSp, lFi, lSeen, kF]) fx.out(tl, n, cue('k7') - 0.3);

  // ------------------------------------------------------------ k7: the ball game and the gorilla suit
  const court = card(world, { x: 960, y: 470, w: 1360, h: 560, fill: '#3E5A7A', radius: 30, rim: 'rgba(255,255,255,.18)' });
  court.style.overflow = 'hidden';
  const CS = svgLayer(court, { w: 1360, h: 560 });
  CS.append(svg('rect', { x: 0, y: 380, width: 1360, height: 180, fill: '#36506E' }), svg('line', { x1: 680, y1: 380, x2: 680, y2: 560, stroke: 'rgba(244,241,234,.35)', 'stroke-width': 5 }));
  fx.in(tl, court, cue('k7') - 0.15, { from: 0.94 }); ctx.sfx('swish', cue('k7') - 0.15, { gain: 0.35 });
  const P = [[300, 330], [680, 270], [1060, 330]];
  const pawns = P.map(([x, y]) => { const f = svg('g', {}, [svg('ellipse', { cx: x, cy: y + 120, rx: 60, ry: 10, fill: 'rgba(3,5,16,.35)' }), svg('path', { d: `M${x - 64} ${y + 118} C${x - 64} ${y + 40} ${x - 34} ${y + 10} ${x} ${y + 10} C${x + 34} ${y + 10} ${x + 64} ${y + 40} ${x + 64} ${y + 118} Z`, fill: C.paper }), svg('circle', { cx: x, cy: y - 30, r: 38, fill: C.paper })]); CS.appendChild(f); return f; });
  // the gorilla suit: a dark round figure walking right to left through the game (behind the ball)
  const GY = 300;
  const gor = svg('g', {}, [
    svg('ellipse', { cx: 0, cy: GY + 150, rx: 84, ry: 12, fill: 'rgba(3,5,16,.4)' }),
    svg('rect', { x: -98, y: GY + 10, width: 40, height: 120, rx: 20, fill: '#151A2C' }), svg('rect', { x: 58, y: GY + 10, width: 40, height: 120, rx: 20, fill: '#151A2C' }),
    svg('ellipse', { cx: 0, cy: GY + 60, rx: 80, ry: 92, fill: '#1B2136' }),
    svg('circle', { cx: 0, cy: GY - 60, r: 46, fill: '#1B2136' }),
    svg('path', { d: `M-52 ${GY + 10} C-40 ${GY - 20} -10 ${GY - 30} 10 ${GY - 30}`, fill: 'none', stroke: '#39425F', 'stroke-width': 10, 'stroke-linecap': 'round' }),
    svg('ellipse', { cx: 0, cy: GY - 52, rx: 26, ry: 20, fill: '#39425F' }),
  ]);
  CS.insertBefore(gor, pawns[1]);
  const G0 = cue('k7:gorilla') - 0.3, G1 = cue('k7:original') + 0.2;
  gsap.set(gor, { x: 1480 });
  tl.to(gor, { x: 760, duration: G1 - G0, ease: 'none' }, G0);
  // the ball: passes between the pawns, one pass every 0.9 s (an arc), pure function of time
  const ball = svg('circle', { cx: 0, cy: 0, r: 20, fill: C.sun }); CS.appendChild(ball);
  const order = [0, 1, 2, 1, 0, 2];
  ctx.onFrame((t) => {
    const u = Math.max(0, t - cue('k7')) / 0.9, k = Math.floor(u), f = u - k;
    const a = P[order[k % 6]], b = P[order[(k + 1) % 6]];
    const x = a[0] + (b[0] - a[0]) * f + 44, y = a[1] + (b[1] - a[1]) * f + 30 - Math.sin(f * Math.PI) * 120;
    ball.setAttribute('cx', x.toFixed(1)); ball.setAttribute('cy', y.toFixed(1));
  });
  const lG = label(world, 'gorilla suit', { x: 960, y: 820, size: 48, color: C.cyan, cls: 't-mono' }); fx.in(tl, lG, cue('k7:gorilla') - 0.05); fx.out(tl, lG, cue('k7:original') - 0.3);
  fx.out(tl, court, cue('k7:original') + 0.1, { to: 0.94, y: 0 });
  // the viewers: 20 figures, 9 dimmed (close to half missed it)
  const crowd = el('div', 'layer'); world.appendChild(crowd);
  const figs = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 10; c++) figs.push(figure(crowd, { x: 960 + (c - 4.5) * 140, y: 380 + r * 190, size: 120, color: C.paper }));
  gsap.set(crowd, { autoAlpha: 0 }); tl.to(crowd, { autoAlpha: 1, duration: 0.3 }, cue('k7:study') - 0.1);
  figs.forEach((f, i) => tl.fromTo(f, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, immediateRender: false }, cue('k7:study') - 0.1 + i * 0.02));
  const missed = [1, 3, 4, 6, 8, 10, 13, 15, 18];
  missed.forEach((i, k) => tl.to(figs[i], { opacity: 0.22, duration: 0.25 }, cue('k7:half') - 0.1 + k * 0.03));
  const lH = label(world, 'close to half missed it', { x: 960, y: 760, size: 56, color: C.coral }); fx.in(tl, lH, cue('k7:half') - 0.05);
  ctx.sfx('drop', cue('k7:half'), { gain: 0.35 });
}
