// Chapter 3 (Test 3 / 5): too many dots to count.
// d1 the rules (2 SECONDS card, DON'T COUNT), d2 the still panel, dots1 exactly 240 dots for the hold (lib/b_dots.js),
// d3 HOW MANY? + think ring, d4 240 counts up, d5 guesses fall short (bars, then a real-vs-guess chart that a single
// TRUE COUNT display pulls up), d6-d7 three dots at a glance and subitizing (UP TO ABOUT 4), d8 10 vs 20 / 100 vs 110,
// d9 number neurons in monkeys: tuning curves that widen on a linear axis and become equal on a squashed (log) axis.
import { C, el, svg } from '/engine/js/core.js';
import { background, place, label, headline, keyPhrase, tag, card, stamp, bigNumber, Lobe, fx, svgLayer, thinkRing, canvas2d } from '/engine/js/kit.js';
import { kitB, cluster, check } from './lib/b_kit.js';
import { makeDots, drawDots, DOT_COUNT } from './lib/b_dots.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const calm = ctx.layer('calm', 5), stim = ctx.layer('stim', 8), world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  for (const l of [calm, stim, world, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const { show, hide, still } = kitB(ctx);
  const D1 = ctx.beat('dots1');

  // ------------------------------------------------------------ the stimulus: exactly 240 dots (computed once, checked)
  const DOTS = makeDots(ctx.rng('dots240'));
  if (DOTS.length !== DOT_COUNT || DOT_COUNT !== 240) throw new Error('c3_dots: the dot picture must hold exactly 240 dots, has ' + DOTS.length);
  window.__c3DotCount = DOTS.length;
  const { g } = canvas2d(stim);
  const DA = { a: 0 };
  ctx.onFrame(() => { g.clearRect(0, 0, 1920, 1080); drawDots(g, DOTS, DA.a); });
  tl.fromTo(DA, { a: 0 }, { a: 1, duration: 0.2, ease: 'none', immediateRender: false }, D1.s);
  tl.to(DA, { a: 0, duration: 0.2, ease: 'none' }, D1.e - 0.2);
  // d4: the picture returns faded behind the number
  tl.to(DA, { a: 0.2, duration: 0.4, ease: 'none' }, cue('d4') - 0.2);
  tl.to(DA, { a: 0, duration: 0.4, ease: 'none' }, cue('d5') - 0.3);
  still(calm, cue('d2') - 0.3, cue('d4') - 0.4, 0.5, 0.5);

  // ------------------------------------------------------------ d1: the rules
  const t3 = tag(ui, 'Test 3 / 5'); gsap.set(t3, { autoAlpha: 0 });
  show(t3, cue('d1:Test') - 0.1, 0.35); hide(t3, cue('d2') - 0.35); show(t3, cue('d4') - 0.1); hide(t3, cue('d8') - 0.35);
  const lobe = Lobe(world, { x: 480, y: 560, size: 320 }); lobe.idle(ctx, { amp: 7 }); lobe.look(0.8, -0.1);
  fx.in(tl, lobe, cue('d1') - 0.2); ctx.sfx('pop', cue('d1') - 0.15, { gain: 0.4 });
  lobe.blink(tl, cue('d1:show')); lobe.squint(tl, cue("d1:won't"), 0.6, 0.4); lobe.lookTo(tl, cue('d1:guess'), 0.6, 0.4);
  fx.out(tl, lobe, cue('d2') - 0.35);
  const big3 = headline(world, 'Test *3*', { x: 1250, y: 470, size: 210, width: 900 });
  fx.in(tl, big3, cue('d1:Test') - 0.1); fx.out(tl, big3, cue('d1:two') - 0.45); ctx.sfx('whoosh', cue('d1:Test') - 0.2, { gain: 0.35 });
  const sc = card(world, { x: 1250, y: 450, w: 820, h: 300, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 34 });
  const ss = svgLayer(sc, { w: 820, h: 300 });
  ss.appendChild(svg('rect', { x: 132, y: 24, width: 36, height: 30, rx: 8, fill: '#CFC9BC' }));
  ss.appendChild(svg('rect', { x: 120, y: 14, width: 60, height: 18, rx: 9, fill: C.paper }));
  ss.appendChild(svg('circle', { cx: 158, cy: 172, r: 104, fill: 'rgba(2,4,14,.4)' }));
  ss.appendChild(svg('circle', { cx: 150, cy: 164, r: 104, fill: C.paper }));
  ss.appendChild(svg('circle', { cx: 150, cy: 164, r: 82, fill: C.ink }));
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; ss.appendChild(svg('line', { x1: 150 + 66 * Math.sin(a), y1: 164 - 66 * Math.cos(a), x2: 150 + 74 * Math.sin(a), y2: 164 - 74 * Math.cos(a), stroke: 'rgba(244,241,234,.5)', 'stroke-width': 4, 'stroke-linecap': 'round' })); }
  const hand = svg('line', { x1: 150, y1: 164, x2: 150, y2: 98, stroke: C.sun, 'stroke-width': 9, 'stroke-linecap': 'round' }); ss.appendChild(hand);
  ss.appendChild(svg('circle', { cx: 150, cy: 164, r: 10, fill: C.sun }));
  sc.appendChild(el('div', 't-display abs', { left: '290px', top: '92px', fontSize: '110px', color: C.sun, whiteSpace: 'nowrap' }, '2 SECONDS'));
  fx.in(tl, sc, cue('d1:two') - 0.2); ctx.sfx('swish', cue('d1:two') - 0.2, { gain: 0.45 });
  tl.fromTo(hand, { rotation: 0, svgOrigin: '150 164' }, { rotation: 360, svgOrigin: '150 164', duration: 2, ease: 'none', immediateRender: false }, cue('d1:two'));
  const dc = stamp(world, "Don't count", { x: 1250, y: 770, size: 84, color: C.coral, rotate: -5 });
  fx.stamp(tl, dc, cue("d1:Don't") - 0.05); ctx.sfx('thud', cue("d1:Don't") + 0.12, { gain: 0.45 }); fx.out(tl, dc, cue('d1:Just') - 0.3);
  const jg = keyPhrase(world, 'Just *guess*', { x: 1250, y: 770, size: 100 });
  fx.in(tl, jg, cue('d1:guess') - 0.2);
  for (const n of [sc, jg]) fx.out(tl, n, cue('d2') - 0.35);

  // ------------------------------------------------------------ d2: ready (the still panel)
  const rdy = label(world, 'READY?', { x: 960, y: 520, size: 110, color: C.paper, cls: 't-display' });
  fx.in(tl, rdy, cue('d2:Ready') - 0.1); fx.out(tl, rdy, cue('d2:Now') - 0.05);

  // ------------------------------------------------------------ d3: how many?
  const hm = headline(world, 'How *many*?', { x: 960, y: 470, size: 170, width: 1200 });
  fx.in(tl, hm, cue('d3:How') - 0.1); fx.out(tl, hm, cue('d4') - 0.3); ctx.sfx('pop', cue('d3:How') - 0.05, { gain: 0.4 });
  const ring = thinkRing(world, { x: 960, y: 690, r: 46, width: 11 }); gsap.set(ring, { autoAlpha: 0 });
  const RS = ctx.beat('d3').e, RE = cue('d4') - 0.2;
  show(ring, RS - 0.15, 0.15); ring.run(tl, RS, RE - RS); hide(ring, RE, 0.15);

  // ------------------------------------------------------------ d4: 240
  const n240 = bigNumber(world, { x: 960, y: 520, size: 320, from: 0, to: 240 });
  fx.in(tl, n240, cue('d4:two') - 0.2, { dur: 0.25 });
  const C0 = cue('d4:two') - 0.1, C1 = cue('d4:forty.end');
  n240.count(tl, C0, C1 - C0); ctx.sfx('ding', C1, { gain: 0.5 });
  tl.to(n240, { scale: 1.08, duration: 0.14, yoyo: true, repeat: 1 }, C1);

  // ------------------------------------------------------------ d5: guesses fall short
  const BASE = 700;
  const B5 = el('div', 'layer'); world.appendChild(B5);
  const mkBar = (x, h, color, txt) => {
    const b = el('div', 'abs', { left: x - 100 + 'px', top: BASE - h + 'px', width: '200px', height: h + 'px', background: color, borderRadius: '20px 20px 0 0', transformOrigin: '50% 100%', boxShadow: '0 20px 40px rgba(2,4,14,.35)' });
    B5.appendChild(b); gsap.set(b, { scaleY: 0 });
    const l = label(B5, txt, { x, y: BASE + 58, size: 52, color, weight: 700 });
    return { b, l };
  };
  B5.appendChild(el('div', 'abs', { left: '560px', top: BASE + 'px', width: '800px', height: '6px', borderRadius: '3px', background: C.line }));
  const guess = mkBar(760, 220, C.coral, 'TYPICAL GUESS'), real = mkBar(1160, 380, C.sun, 'REAL');
  gsap.set(B5, { autoAlpha: 0 }); show(B5, cue('d5') - 0.3, 0.25);
  tl.to(n240, { x: 1160, y: 245, scale: 0.36, duration: 0.7, ease: 'power3.inOut' }, cue('d5') - 0.35);
  tl.to(real.b, { scaleY: 1, duration: 0.6, ease: 'power3.out' }, cue('d5') - 0.2);
  fx.in(tl, real.l, cue('d5') - 0.1);
  tl.to(guess.b, { scaleY: 1, duration: 0.6, ease: 'power3.out' }, cue('d5:lower') - 0.25);
  fx.in(tl, guess.l, cue('d5:lower') - 0.15); ctx.sfx('swish', cue('d5:lower') - 0.2, { gain: 0.35 });
  const lab5 = label(world, 'IN LAB STUDIES', { x: 960, y: 140, size: 52, color: C.cyan, weight: 700 });
  fx.in(tl, lab5, cue('d5:lab') - 0.15); fx.out(tl, lab5, cue('d5:bigger') - 0.35);
  tl.to(real.b, { scaleY: 1.04, duration: 0.18, yoyo: true, repeat: 1 }, cue('d5:big') - 0.05);
  tl.to(guess.b, { scaleY: 0.92, duration: 0.2, yoyo: true, repeat: 1 }, cue('d5:guess') - 0.05);
  const low = keyPhrase(world, 'Mostly _too_ _low_', { x: 960, y: 870, size: 88 });
  fx.in(tl, low, cue('d5:too') - 0.2); fx.out(tl, low, cue('d5:bigger') - 0.35);
  hide(B5, cue('d5:bigger') - 0.4, 0.3); fx.out(tl, n240, cue('d5:bigger') - 0.4);

  // the chart: real (x) vs guess (y)
  const CH = el('div', 'layer'); world.appendChild(CH);
  const cs = svgLayer(CH);
  const X0 = 620, X1 = 1420, Y0 = 820, Y1 = 260;
  cs.appendChild(svg('path', { d: `M${X0} ${Y1 - 20} L${X0} ${Y0} L${X1 + 20} ${Y0}`, fill: 'none', stroke: 'rgba(244,241,234,.55)', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  const diag = svg('line', { x1: X0, y1: Y0, x2: X1, y2: Y1, stroke: C.sun, 'stroke-width': 9, 'stroke-linecap': 'round' }); cs.appendChild(diag);
  const K = { k: 0.45 };
  const curve = svg('path', { fill: 'none', stroke: C.coral, 'stroke-width': 11, 'stroke-linecap': 'round' }); cs.appendChild(curve);
  const gapL = svg('line', { x1: X1, x2: X1, y1: Y1 + 26, y2: 0, stroke: C.coral, 'stroke-width': 6, 'stroke-dasharray': '14 12', 'stroke-linecap': 'round', opacity: 0 }); cs.appendChild(gapL);
  const gy = (u) => Y0 - (Y0 - Y1) * (u - K.k * u * u);
  const drawCurve = () => { let d = ''; for (let i = 0; i <= 80; i++) { const u = i / 80; d += (i ? 'L' : 'M') + (X0 + u * (X1 - X0)).toFixed(1) + ' ' + gy(u).toFixed(1); } curve.setAttribute('d', d); gapL.setAttribute('y2', (gy(1) - 22).toFixed(1)); };
  drawCurve();
  const xr = label(CH, 'REAL', { x: X1 - 40, y: Y0 + 56, size: 52, color: C.cyan, weight: 700 });
  const yg = label(CH, 'GUESS', { x: X0, y: Y1 - 72, size: 52, color: C.cyan, weight: 700 });
  gsap.set(CH, { autoAlpha: 0 }); show(CH, cue('d5:bigger') - 0.2, 0.3);
  fx.draw(tl, diag, cue('d5:bigger') - 0.1, 0.6); fx.draw(tl, curve, cue('d5:set') - 0.1, 0.9); ctx.sfx('swish', cue('d5:set') - 0.1, { gain: 0.35 });
  tl.to(gapL, { attr: { opacity: 1 }, duration: 0.3 }, cue('d5:further') - 0.1);
  // a single display with its true count
  const tc = card(world, { x: 330, y: 420, w: 280, h: 230, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 26 });
  const tcs = svgLayer(tc, { w: 280, h: 230 });
  cluster(tcs, 140, 115, 24, { r: 9 });
  const tcl = label(world, 'TRUE COUNT', { x: 330, y: 590, size: 50, color: C.cyan, weight: 700 });
  fx.in(tl, tc, cue('d5:single') - 0.2); fx.in(tl, tcl, cue('d5:true') - 0.15); ctx.sfx('pop', cue('d5:single') - 0.15, { gain: 0.4 });
  tl.to(K, { k: 0.13, duration: 1.1, ease: 'power3.inOut', onUpdate: drawCurve }, cue('d5:pull') - 0.1); ctx.sfx('rise', cue('d5:pull') - 0.1, { gain: 0.3 });
  tl.to(gapL, { attr: { opacity: 0 }, duration: 0.3 }, cue('d5:across'));
  for (const n of [CH, tc, tcl]) hide(n, cue('d6') - 0.35, 0.3);

  // ------------------------------------------------------------ d6-d7: three dots, subitizing
  const D3 = el('div', 'layer'); world.appendChild(D3);
  const d3s = svgLayer(D3);
  [[830, 420], [1090, 420], [960, 620]].forEach(([x, y]) => { d3s.appendChild(svg('circle', { cx: x + 6, cy: y + 10, r: 66, fill: 'rgba(2,4,14,.4)' })); d3s.appendChild(svg('circle', { cx: x, cy: y, r: 66, fill: C.sun })); });
  gsap.set(D3, { autoAlpha: 0 }); show(D3, cue('d6:one') - 0.05, 0.08); ctx.sfx('pop', cue('d6:one') - 0.05, { gain: 0.45 });
  const l3 = label(world, '3', { x: 960, y: 820, size: 170, color: C.sun, cls: 't-display' });
  fx.in(tl, l3, cue('d7:Three') - 0.12); ctx.sfx('ding', cue('d7:Three'), { gain: 0.4 });
  hide(D3, cue('d7:Up') - 0.35, 0.25); fx.out(tl, l3, cue('d7:Up') - 0.35);
  const lobe2 = Lobe(world, { x: 1660, y: 600, size: 240 }); lobe2.idle(ctx, { amp: 6 }); lobe2.look(-0.8, -0.2);
  fx.in(tl, lobe2, cue('d7:You') - 0.2); lobe2.surprise(tl, cue('d7:knew') - 0.05, 0.6); lobe2.blink(tl, cue('d7:most')); lobe2.lookTo(tl, cue('d7:glance'), -0.8, 0.3);
  fx.out(tl, lobe2, cue('d8') - 0.35);
  const GP = { 1: [[0, 0]], 2: [[-38, 0], [38, 0]], 3: [[-40, 26], [40, 26], [0, -42]], 4: [[-38, -38], [38, -38], [-38, 38], [38, 38]] };
  const groups = [1, 2, 3, 4].map((n, i) => {
    const gx = 400 + i * 300, gy2 = 440;
    const gg = svg('g', {}, GP[n].map(([dx, dy]) => svg('circle', { cx: gx + dx, cy: gy2 + dy, r: 26, fill: C.paper }))); d3s.appendChild(gg);
    return gg;
  });
  const GR = el('div', 'layer'); world.appendChild(GR);
  const grs = svgLayer(GR);
  groups.forEach((gg) => grs.appendChild(gg));
  groups.forEach((gg, i) => { const at = cue('d7:Up') - 0.15 + i * 0.2; tl.fromTo(gg, { autoAlpha: 0, scale: 0.5, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, at); gsap.set(gg, { autoAlpha: 0 }); ctx.sfx('pop', at + 0.05, { pitch: i * 2, gain: 0.4 }); });
  const brk = svg('path', { d: 'M330 528 L330 552 L1370 552 L1370 528', fill: 'none', stroke: C.cyan, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); grs.appendChild(brk);
  gsap.set(brk, { autoAlpha: 0 }); tl.fromTo(brk, { autoAlpha: 0, scaleX: 0, svgOrigin: '850 552' }, { autoAlpha: 1, scaleX: 1, duration: 0.4, ease: 'power3.out', immediateRender: false }, cue('d7:about') - 0.1);
  const up4 = label(GR, 'UP TO ABOUT 4', { x: 850, y: 615, size: 56, color: C.cyan, weight: 700 });
  fx.in(tl, up4, cue('d7:four') - 0.1);
  const glance = keyPhrase(world, 'At a *glance*', { x: 850, y: 820, size: 100 });
  fx.in(tl, glance, cue('d7:at') - 0.15);
  const sub = label(GR, 'SUBITIZING', { x: 850, y: 290, size: 64, color: C.cyan, weight: 700 });
  fx.in(tl, sub, cue('d7:subitizing') - 0.1); ctx.sfx('pop', cue('d7:subitizing'), { gain: 0.4, pitch: 4 });
  hide(GR, cue('d8') - 0.35, 0.3); fx.out(tl, glance, cue('d8') - 0.35);

  // ------------------------------------------------------------ d8: rough sense of amount, works by ratio
  const lobe3 = Lobe(world, { x: 470, y: 520, size: 300 }); lobe3.idle(ctx, { amp: 7 }); lobe3.look(0.9, 0);
  fx.in(tl, lobe3, cue('d8') - 0.15); lobe3.squint(tl, cue('d8:rough'), 0.8, 0.35); lobe3.blink(tl, cue('d8:ratio'));
  fx.out(tl, lobe3, cue('d8:Ten') - 0.35);
  const CL = el('div', 'layer'); world.appendChild(CL);
  const cls = svgLayer(CL);
  const cr = ctx.rng('cloud'); const cp = [];
  for (let t = 0; cp.length < 80 && t < 20000; t++) { const a = cr() * Math.PI * 2, rr = 250 * Math.sqrt(cr()); const x = 1220 + rr * Math.cos(a), y = 500 + rr * Math.sin(a) * 0.85; if (cp.every(([px, py]) => (px - x) ** 2 + (py - y) ** 2 > 26 * 26)) cp.push([x, y]); }
  cls.appendChild(svg('ellipse', { cx: 1220, cy: 500, rx: 300, ry: 260, fill: 'rgba(255,90,78,.10)' }));
  for (const [x, y] of cp) cls.appendChild(svg('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 9, fill: C.paper }));
  gsap.set(CL, { autoAlpha: 0 }); show(CL, cue('d8:switches') - 0.2, 0.35); ctx.sfx('shimmer', cue('d8:switches') - 0.2, { gain: 0.3 });
  tl.to(CL, { scale: 1.05, transformOrigin: '1220px 500px', duration: 0.6, yoyo: true, repeat: 1, ease: 'sine.inOut' }, cue('d8:amount') - 0.1);
  const rough = keyPhrase(world, 'Rough sense of *amount*', { x: 960, y: 880, size: 84 });
  fx.in(tl, rough, cue('d8:rough') - 0.2); fx.out(tl, rough, cue('d8:works') - 0.3);
  const ratio = keyPhrase(world, 'It works by *ratio*', { x: 960, y: 880, size: 84 });
  fx.in(tl, ratio, cue('d8:works') - 0.15); fx.out(tl, ratio, cue('d8:Ten') - 0.35);
  hide(CL, cue('d8:Ten') - 0.35, 0.3);

  const pairCard = (cx, a, b, cueA, cueB) => {
    const c = card(world, { x: cx, y: 470, w: 720, h: 470, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 34 });
    const s = svgLayer(c, { w: 720, h: 470 });
    const ga = cluster(s, 190, 200, a, { r: 7 }), gb = cluster(s, 530, 200, b, { r: 7 });
    const la = label(world, String(a), { x: cx - 170, y: 640, size: 60, color: C.cyan, weight: 700 });
    const lb = label(world, String(b), { x: cx + 170, y: 640, size: 60, color: C.cyan, weight: 700 });
    fx.in(tl, c, cue(cueA) - 0.3);
    gsap.set([ga, gb], { autoAlpha: 0 }); show(ga, cue(cueA) - 0.1, 0.2); show(gb, cue(cueB) - 0.1, 0.2);
    fx.in(tl, la, cue(cueA) - 0.05); fx.in(tl, lb, cue(cueB) - 0.05);
    ctx.sfx('pop', cue(cueA) - 0.05, { gain: 0.4 }); ctx.sfx('pop', cue(cueB) - 0.05, { gain: 0.4, pitch: 3 });
    return { c, ga, gb, la, lb };
  };
  const L = pairCard(560, 10, 20, 'd8:Ten', 'd8:twenty');
  const R = pairCard(1360, 100, 110, 'd8:hundred', 'd8:hundred#2');
  const ms = svgLayer(world);
  const ok = check(ms, 850, 300, { s: 0.75 }); gsap.set(ok, { autoAlpha: 0 });
  tl.set(ok, { autoAlpha: 1 }, cue('d8:easy') - 0.1); fx.draw(tl, ok, cue('d8:easy') - 0.1, 0.3); ctx.sfx('ding', cue('d8:easy'), { gain: 0.4 });
  const qm = label(world, '?', { x: 1665, y: 300, size: 120, color: C.coral, cls: 't-display' });
  fx.in(tl, qm, cue('d8:hard') - 0.1); ctx.sfx('thud', cue('d8:hard'), { gain: 0.4 });
  tl.to([L.lb, R.lb], { scale: 1.2, duration: 0.15, yoyo: true, repeat: 1 }, cue('d8:difference') - 0.05);
  const gap = label(world, 'SAME GAP: 10', { x: 960, y: 820, size: 60, color: C.cyan, weight: 700 });
  fx.in(tl, gap, cue('d8:same') - 0.15);
  for (const n of [L.c, L.la, L.lb, R.c, R.la, R.lb, ms, qm, gap]) fx.out(tl, n, cue('d9') - 0.35);

  // ------------------------------------------------------------ d9: number neurons (tuning curves)
  const mk = label(world, 'IN MONKEYS', { x: 300, y: 230, size: 56, color: C.cyan, weight: 700 });
  fx.in(tl, mk, cue('d9:monkeys') - 0.15);
  const nsv = svg('svg', { width: 340, height: 420, viewBox: '-170 -170 340 420' }); nsv.style.overflow = 'visible';
  const st = { stroke: C.cyan, 'stroke-width': 12, 'stroke-linecap': 'round', fill: 'none' };
  for (const a of [-150, -112, -70, -30, 196]) {
    const r = (a * Math.PI) / 180, ex = Math.cos(r) * 118, ey = Math.sin(r) * 118;
    nsv.appendChild(svg('path', { d: `M0 0 L${ex.toFixed(1)} ${ey.toFixed(1)}`, ...st }));
    for (const s of [-0.5, 0.5]) nsv.appendChild(svg('path', { d: `M${(ex * 0.7).toFixed(1)} ${(ey * 0.7).toFixed(1)} L${(ex + Math.cos(r + s) * 40).toFixed(1)} ${(ey + Math.sin(r + s) * 40).toFixed(1)}`, ...st, 'stroke-width': 8 }));
  }
  nsv.appendChild(svg('path', { d: 'M18 30 C40 100 10 150 60 220', ...st, 'stroke-width': 10 }));
  for (const s of [-30, 0, 30]) nsv.appendChild(svg('path', { d: `M60 220 L${60 + s} 250`, ...st, 'stroke-width': 7 }));
  nsv.appendChild(svg('circle', { cx: 5, cy: 8, r: 52, fill: 'rgba(2,4,14,.4)' }));
  nsv.appendChild(svg('circle', { cx: 0, cy: 0, r: 52, fill: C.cyan }));
  nsv.appendChild(svg('circle', { cx: -4, cy: -4, r: 18, fill: '#1C9CC4' }));
  world.appendChild(nsv); place(nsv, 300, 520);
  fx.in(tl, nsv, cue('d9:single') - 0.25); ctx.sfx('pop', cue('d9:single') - 0.2, { gain: 0.4 });
  tl.to(nsv, { scale: 1.1, duration: 0.16, yoyo: true, repeat: 1 }, cue('d9:cells') - 0.05);

  const { g: tg } = canvas2d(world);
  const AXL = 560, AXR = 1700, AY = 740, HH = 330;
  const Xl = (x) => AXL + ((x - 0.4) / 7.0) * (AXR - AXL);
  const Xg = (x) => AXL + ((Math.log(x) - Math.log(0.55)) / (Math.log(8) - Math.log(0.55))) * (AXR - AXL);
  const TC = { rev: 0, m: 0, hi3: 0, hi4: 0, w1: 0, w2: 0, ax: 0 };
  const fL = (x, n) => Math.exp(-((x - n) ** 2) / (2 * (0.2 * n) ** 2));
  const fG = (x, n) => Math.exp(-((Math.log(x) - Math.log(n)) ** 2) / (2 * 0.2 ** 2));
  const XX = (x) => lerp(Xl(x), Xg(x), TC.m);
  const ticks = [1, 2, 3, 4, 5].map((n) => { const l = label(world, String(n), { x: Xl(n), y: AY + 60, size: 52, color: C.paper, weight: 700 }); return l; });
  const curvePath = (n) => { tg.beginPath(); for (let i = 0; i <= 320; i++) { const x = 0.4 + (i / 320) * 7.6; const X = XX(x), y = AY - HH * lerp(fL(x, n), fG(x, n), TC.m); i ? tg.lineTo(X, y) : tg.moveTo(X, y); } };
  const warrow = (n, a) => {
    if (a <= 0.001) return;
    const s = lerp(0.2 * n * 1.1774, 0, TC.m);           // half width at half height on the linear axis
    const xa = lerp(Xl(n - s), Xg(n * Math.exp(-0.2 * 1.1774)), TC.m), xb = lerp(Xl(n + s), Xg(n * Math.exp(0.2 * 1.1774)), TC.m), y = AY - HH / 2;
    tg.save(); tg.globalAlpha = a; tg.strokeStyle = C.cyan; tg.lineWidth = 6; tg.lineCap = 'round'; tg.lineJoin = 'round';
    tg.beginPath(); tg.moveTo(xa, y); tg.lineTo(xb, y); tg.moveTo(xa + 14, y - 14); tg.lineTo(xa, y); tg.lineTo(xa + 14, y + 14); tg.moveTo(xb - 14, y - 14); tg.lineTo(xb, y); tg.lineTo(xb - 14, y + 14); tg.stroke(); tg.restore();
  };
  ctx.onFrame(() => {
    tg.clearRect(0, 0, 1920, 1080);
    if (TC.ax > 0.001) {
      tg.save(); tg.globalAlpha = TC.ax; tg.fillStyle = 'rgba(244,241,234,.6)'; tg.beginPath(); tg.roundRect(AXL - 10, AY - 3, AXR - AXL + 20, 6, 3); tg.fill();
      for (let n = 1; n <= 5; n++) { tg.beginPath(); tg.roundRect(XX(n) - 3, AY - 14, 6, 28, 3); tg.fill(); }
      tg.restore();
    }
    for (let n = 1; n <= 5; n++) gsap.set(ticks[n - 1], { x: XX(n), autoAlpha: TC.ax });
    tg.save(); tg.beginPath(); tg.rect(AXL - 10, 150, AXR - AXL + 20, AY - 150); tg.clip();
    for (let n = 1; n <= 5; n++) {
      const a = clamp(TC.rev - (n - 1)); if (a <= 0.001) continue;
      const hi = n === 3 ? TC.hi3 : n === 4 ? TC.hi4 : 0;
      tg.lineCap = 'round'; tg.lineJoin = 'round';
      curvePath(n); tg.globalAlpha = a * (0.7 - 0.4 * hi); tg.strokeStyle = C.paper; tg.lineWidth = 6; tg.stroke();
      if (hi > 0.001) { curvePath(n); tg.globalAlpha = a * hi; tg.strokeStyle = C.sun; tg.lineWidth = 10; tg.stroke(); }
    }
    tg.restore();
    warrow(1, TC.w1); warrow(5, TC.w1); warrow(1, TC.w2); warrow(5, TC.w2);
  });
  tl.to(TC, { ax: 1, duration: 0.3, ease: 'none' }, cue('d9:tuned') - 0.3);
  tl.to(TC, { rev: 5, duration: 1.3, ease: 'none' }, cue('d9:tuned') - 0.1); ctx.sfx('shimmer', cue('d9:tuned'), { gain: 0.3 });
  const pk = (n) => AY - HH - 52;
  const p3 = label(world, 'PREFERS 3', { x: Xl(3), y: pk(3), size: 52, color: C.sun, weight: 700 });
  const p4 = label(world, 'PREFERS 4', { x: Xl(4), y: pk(4), size: 52, color: C.sun, weight: 700 });
  tl.to(TC, { hi3: 1, duration: 0.25 }, cue('d9:three') - 0.15); fx.in(tl, p3, cue('d9:three') - 0.1); ctx.sfx('ding', cue('d9:three'), { gain: 0.35 });
  tl.to(TC, { hi3: 0, hi4: 1, duration: 0.25 }, cue('d9:four') - 0.15); fx.out(tl, p3, cue('d9:four') - 0.25); fx.in(tl, p4, cue('d9:four') - 0.1); ctx.sfx('ding', cue('d9:four'), { gain: 0.35, pitch: 2 });
  tl.to(TC, { hi4: 0, duration: 0.3 }, cue('d9:The') - 0.1); fx.out(tl, p4, cue('d9:The') - 0.2);
  tl.to(TC, { w1: 1, duration: 0.3 }, cue('d9:less') - 0.15);
  const lp = label(world, 'LESS PRECISE', { x: Xl(5) - 20, y: pk(5), size: 52, color: C.cyan, weight: 700 });
  fx.in(tl, lp, cue('d9:precise') - 0.2);
  tl.to(TC, { w1: 0, duration: 0.25 }, cue('d9:tuning') - 0.2); fx.out(tl, lp, cue('d9:tuning') - 0.2);
  tl.to(TC, { m: 1, duration: 1.2, ease: 'power3.inOut' }, cue('d9:squashed') - 0.2); ctx.sfx('swish', cue('d9:squashed') - 0.2, { gain: 0.4 });
  tl.to(TC, { w2: 1, duration: 0.3 }, cue('d9:squashed') + 1.05);
  const gut = keyPhrase(world, 'Like _your_ _gut_', { x: 1130, y: 885, size: 76 });
  fx.in(tl, gut, cue('d9:like') - 0.2);
  const lobe4 = Lobe(world, { x: 300, y: 860, size: 120 }); lobe4.idle(ctx, { amp: 4 }); lobe4.look(0.9, -0.3); gsap.set(lobe4, { autoAlpha: 0 });
  fx.in(tl, lobe4, cue('d9:your') - 0.2); lobe4.blink(tl, cue('d9:used'));
}
