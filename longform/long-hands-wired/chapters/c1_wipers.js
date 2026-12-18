// Chapter 1 (Test 1 / 5): hook + the finger switch.
// Frame 0 = the thumbnail moment: two flat hands on the right wagging their index fingers in parallel under a gliding
// sun dot, "YOUR BODY WON'T LET YOU" on the left, Lobe small at bottom right squinting at the fingers.
// The test: the metronome (lib/metro.js) starts on "wag" at 0.8 Hz, ramps to 2.8 Hz across the hold wip2, runs on
// through f4, then eases to a stop on its left end. f5: the hands come back fast and slide into the mirror pattern.
// f6-wip3: two mirror dots (the reverse try). f7: one-way diagram. f8: Lobe, "try it faster later".
import { C, el, svg } from '/engine/js/core.js';
import { background, headline, label, keyPhrase, tag, card, figure, Lobe, fx, stamp, svgLayer, arrow, stageColors, stageProgress, canvas2d } from '/engine/js/kit.js';
import { M, schedule, ticks, dotX, drawTrack, drawDot, drawHand, drawSwingArc, tilts, smooth } from './lib/metro.js';

const HOOK = { cx: 1320, gap: 160, y: 850, s: 0.82, ty: 410, A: 230, ds: 0.85 };   // frame-0 layout (right half)
const MID = { cx: 960, gap: 200, y: 885, s: 1 };                                   // centred hands under the track

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const calm = ctx.layer('calm', 5), stim = ctx.layer('stim', 8), world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  for (const l of [calm, stim, world, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const show = (n, at, d = 0.3) => tl.fromTo(n, { autoAlpha: 0 }, { autoAlpha: 1, duration: d, ease: 'none', immediateRender: false }, at);
  const hide = (n, at, d = 0.3) => tl.fromTo(n, { autoAlpha: 1 }, { autoAlpha: 0, duration: d, ease: 'none', immediateRender: false }, at);

  // ------------------------------------------------------------ anchors (all from cues)
  const F1 = cue('f1'), F5 = cue('f5'), F6 = cue('f6'), F7 = cue('f7'), F8 = cue('f8');
  const W1 = ctx.beat('wip1'), W2 = ctx.beat('wip2'), W3 = ctx.beat('wip3'), B3 = ctx.beat('f3'), B4 = ctx.beat('f4');
  const MS = cue('f2:wag') - 0.2;                                  // the metronome starts (dot on its left end)
  const FLIP = cue('f5:flip'), MIRS = cue('f6:mirror') - 0.1;

  // phase schedules
  const SM = schedule(MS).to(0.8, MS).hold(Math.max(B3.e, W2.s)).to(2.8, W2.e).stopAt(B4.e);
  const SH = (t) => 2 * Math.PI * 0.55 * t + 0.18 * Math.PI;      // hook: slow parallel wag (no ticks)
  const SD = schedule(F5 - 0.6).to(1.7, F5 - 0.6).hold(cue('f5:Both') - 0.5).to(1.1, cue('f5:Both') + 0.3).hold(MIRS);
  const SR = schedule(MIRS).to(2.4, MIRS + 0.6).hold(W3.e - 0.1).stopAt(W3.e - 0.1);
  ticks(ctx, SM); ticks(ctx, SR, { pitch: [1, 1] });

  // ------------------------------------------------------------ still panels (the holds)
  const mkStill = (tIn, tOut) => {
    const sc = stageColors(stageProgress(ctx, ctx.T0 + tIn));
    const p = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
    p.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
    calm.appendChild(p); gsap.set(p, { autoAlpha: 0 }); show(p, tIn, 0.6); hide(p, tOut, 0.6);
  };
  mkStill(W1.s - 0.6, F5 - 0.5);
  mkStill(W3.s - 0.6, F7 - 0.3);
  const bar = (s, e) => {
    const pb = el('div', 'abs', { left: '760px', top: '1004px', width: '400px', height: '6px', borderRadius: '3px', background: 'rgba(244,241,234,.12)' });
    const pf = el('div', 'abs', { left: 0, top: 0, width: '400px', height: '6px', borderRadius: '3px', background: 'rgba(255,210,63,.55)', transformOrigin: '0 50%' });
    pb.appendChild(pf); ui.appendChild(pb); gsap.set(pb, { autoAlpha: 0 }); gsap.set(pf, { scaleX: 0 });
    show(pb, s - 0.3); tl.to(pf, { scaleX: 1, duration: e - s, ease: 'none' }, s); hide(pb, e + 0.1);
  };
  bar(W1.s, W1.e); bar(W2.s, W2.e); bar(W3.s, W3.e);

  // ------------------------------------------------------------ the stimulus canvas
  const { g } = canvas2d(stim);
  const HV = { a: 1 };                       // hook hands + hook dot
  const CH = { a: 0, dy: 160 };              // centred guide hands (f1-f3)
  const DT = { a: 0, k: 1 };                 // the metronome dot + track
  const DH = { a: 0, dy: 120, arc: 0 };      // f5 hands (parallel -> mirror)
  const MD = { a: 0 };                       // f6-wip3 mirror dots
  const pair = (L, rots, a, dy = 0) => {
    drawHand(g, L.cx - L.gap, L.y + dy, { s: L.s, rot: rots[0], side: 'L', alpha: a });
    drawHand(g, L.cx + L.gap, L.y + dy, { s: L.s, rot: rots[1], side: 'R', alpha: a });
  };
  ctx.onFrame((t) => {
    g.clearRect(0, 0, 1920, 1080);
    if (HV.a > 0.001) {
      const p = SH(t);
      drawTrack(g, { cx: HOOK.cx, cy: HOOK.ty, A: HOOK.A, s: HOOK.ds, alpha: HV.a });
      pair(HOOK, tilts(p), HV.a);
      drawDot(g, dotX(p, HOOK.cx, HOOK.A), HOOK.ty, { s: HOOK.ds, alpha: HV.a });
    }
    if (DT.a > 0.001) drawTrack(g, { alpha: DT.a });
    if (CH.a > 0.001) pair(MID, t < MS - 0.6 ? [0, 0] : tilts(SM.phi(t), { amp: smooth(t, MS - 0.6, MS) }), CH.a, CH.dy);
    if (DT.a > 0.001) drawDot(g, dotX(SM.phi(t)), M.CY, { s: DT.k, alpha: DT.a });
    if (DH.a > 0.001) {
      const shift = Math.PI * smooth(t, FLIP - 0.1, FLIP + 0.5);
      if (DH.arc > 0) for (const [x, side] of [[MID.cx - MID.gap, 'L'], [MID.cx + MID.gap, 'R']]) drawSwingArc(g, x, MID.y + DH.dy, { s: MID.s, side, alpha: DH.a * DH.arc });
      pair(MID, tilts(SD.phi(t), { shift }), DH.a, DH.dy);
    }
    if (MD.a > 0.001) {
      const p = SR.phi(t);
      drawTrack(g, { cx: 730, A: 170, alpha: MD.a }); drawTrack(g, { cx: 1190, A: 170, alpha: MD.a });
      drawDot(g, 730 - 170 * Math.cos(p), M.CY, { alpha: MD.a }); drawDot(g, 1190 + 170 * Math.cos(p), M.CY, { alpha: MD.a });
    }
  });

  // ------------------------------------------------------------ hook (frame 0 already complete)
  const lobe = Lobe(world, { x: 1745, y: 830, size: 170 }); lobe.idle(ctx, { amp: 5 }); lobe.look(-0.85, -0.55); lobe.lid(0.38);
  ctx.onFrame((t) => { if (t < cue('h2:pen') - 0.3) { const u = Math.max(-1, Math.min(1, -Math.cos(SH(t)))); lobe.state.dx = -0.75 + 0.2 * u; lobe.apply(); } });
  tl.to(lobe.state, { lid: 0, duration: 0.2, onUpdate: lobe.apply }, cue('h1:Not') - 0.1);
  lobe.squint(tl, cue('h1:brain'), 1.0, 0.4); lobe.blink(tl, cue('h2:minutes')); lobe.surprise(tl, cue('h2:five'), 0.5);
  lobe.lookTo(tl, cue('h2:pen') - 0.2, -1, -0.5); lobe.blink(tl, cue('h2:soon'));
  lobe.lookTo(tl, cue('h3') - 0.1, -0.9, -0.4); lobe.surprise(tl, cue('h3:rare'), 0.6); lobe.blink(tl, cue('h3:yours'));
  fx.out(tl, lobe, F1 - 0.35);

  const HX = 540, HY = 470;
  const hA = headline(world, "Your body\n*won't*\nlet you", { x: HX, y: HY, size: 150, width: 860, align: 'left' });
  fx.out(tl, hA, cue('h1:Not') - 0.3);
  const seq = [
    ["Not *fast*,\nanyway", 'h1:Not', 'h1:And'],
    ["It's not\nbecause it's\n*hard*", 'h1:And', 'h1:Your#2'],
    ['_Your_ _brain_\npulls you\n*out*', 'h1:Your#2', 'h2'],
    ['Next *10*\nminutes', 'h2:ten', 'h2:five'],
  ];
  for (const [txt, a, b] of seq) {
    const h = headline(world, txt, { x: HX, y: HY, size: 140, width: 860, align: 'left' });
    fx.words(tl, h, cue(a) - 0.2, { stagger: 0.08 }); fx.out(tl, h, cue(b) - 0.3);
  }
  ctx.sfx('whoosh', cue('h2:ten') - 0.3, { gain: 0.35 });
  const h5 = headline(world, '*5* tests\non your hands', { x: HX, y: HY - 60, size: 130, width: 860, align: 'left' });
  fx.words(tl, h5, cue('h2:five') - 0.2, { stagger: 0.08 }); fx.out(tl, h5, cue('h2:Keep') - 0.3);
  for (let i = 0; i < 5; i++) {
    const p = el('div', 'abs', { left: 110 + i * 92 + 'px', top: '640px', width: '60px', height: '60px', borderRadius: '50%', background: C.sun, boxShadow: '0 8px 14px rgba(2,4,14,.45)' });
    world.appendChild(p); fx.in(tl, p, cue('h2:times') - 0.15 + i * 0.09, { dur: 0.3 }); fx.out(tl, p, cue('h2:Keep') - 0.3);
    ctx.sfx('pop', cue('h2:times') - 0.15 + i * 0.09, { pitch: i * 2, gain: 0.4 });
  }
  tl.to(HV, { a: 0, duration: 0.35, ease: 'power2.in' }, cue('h2:Keep') - 0.25);

  // pen + paper card
  const pc = card(world, { x: 960, y: 450, w: 640, h: 440, fill: C.ink3, rim: 'rgba(120,140,255,.35)', rotate: -2 });
  const ps = svgLayer(pc, { w: 640, h: 440 });
  ps.appendChild(svg('rect', { x: 150, y: 70, width: 300, height: 320, rx: 10, fill: 'rgba(2,4,14,.35)', transform: 'rotate(-7 320 230) translate(12 16)' }));
  ps.appendChild(svg('rect', { x: 150, y: 70, width: 300, height: 320, rx: 10, fill: C.paper, transform: 'rotate(-7 320 230)' }));
  for (let i = 0; i < 6; i++) ps.appendChild(svg('line', { x1: 185, y1: 130 + i * 42, x2: 415, y2: 130 + i * 42, stroke: '#CFC9BC', 'stroke-width': 4, transform: 'rotate(-7 320 230)' }));
  const pen = svg('g', { transform: 'translate(330 250) rotate(-38)' }, [
    svg('rect', { x: -170, y: -8, width: 300, height: 34, rx: 17, fill: 'rgba(2,4,14,.35)' }),
    svg('rect', { x: -180, y: -22, width: 300, height: 34, rx: 17, fill: C.cyan }),
    svg('rect', { x: -180, y: -5, width: 300, height: 17, rx: 8, fill: '#1C9CC4' }),
    svg('path', { d: 'M120 -22 L172 -5 L120 12 Z', fill: C.paper }),
    svg('path', { d: 'M158 -9 L172 -5 L158 -1 Z', fill: C.ink }),
    svg('rect', { x: -150, y: -30, width: 90, height: 12, rx: 6, fill: '#A3EFFF' }),
  ]);
  ps.appendChild(pen);
  const pl = headline(world, 'Pen *+* paper', { x: 960, y: 790, size: 96, width: 900 });
  fx.in(tl, pc, cue('h2:pen') - 0.2); fx.in(tl, pl, cue('h2:paper') - 0.15); ctx.sfx('swish', cue('h2:pen') - 0.2, { gain: 0.45 });
  fx.out(tl, pc, cue('h3') - 0.3); fx.out(tl, pl, cue('h3') - 0.3);

  // h3: a rare group of people (revealed at the end)
  const grp = el('div', 'layer'); world.appendChild(grp);
  [[1180, 0.9], [1330, 1], [1480, 0.9]].forEach(([x, k], i) => figure(grp, { x, y: 470 + (1 - k) * 60, size: 220 * k, color: i === 1 ? C.paper : '#CFC9BC' }));
  const qc = card(grp, { x: 1330, y: 640, w: 360, h: 250, fill: C.ink3, rim: 'rgba(120,140,255,.35)', rotate: 3 });
  qc.appendChild(el('div', 't-display', { position: 'absolute', left: 0, top: '18px', width: '360px', textAlign: 'center', fontSize: '200px', lineHeight: '1', color: C.sun }, '?'));
  const atEnd = label(world, 'AT THE END', { x: 1330, y: 230, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, grp, cue('h3') - 0.1); ctx.sfx('pop', cue('h3'), { gain: 0.4 });
  fx.in(tl, atEnd, cue('h3:end') - 0.15);
  const r1 = headline(world, 'A *rare*\ngroup', { x: HX, y: HY, size: 140, width: 860, align: 'left' });
  fx.words(tl, r1, cue('h3:rare') - 0.2, { stagger: 0.08 }); fx.out(tl, r1, cue("h3:don't") - 0.35);
  const r2 = headline(world, "Hands that\ndon't *pull*", { x: HX, y: HY, size: 140, width: 860, align: 'left' });
  fx.words(tl, r2, cue("h3:don't") - 0.2, { stagger: 0.08 }); fx.out(tl, r2, F1 - 0.35);
  tl.to(qc, { rotation: -3, duration: 0.25, ease: 'back.out(3)' }, cue("h3:don't"));
  fx.out(tl, grp, F1 - 0.35); fx.out(tl, atEnd, F1 - 0.35);

  // ------------------------------------------------------------ the test
  const t1 = tag(ui, 'Test 1 / 5'); gsap.set(t1, { autoAlpha: 0 });
  show(t1, F1 - 0.1, 0.4); hide(t1, W1.s - 0.5); show(t1, F5); hide(t1, W3.s - 0.5); show(t1, F7);
  const first = keyPhrase(world, '*First* one', { x: 960, y: 210, size: 100 });
  fx.in(tl, first, F1 - 0.1); fx.out(tl, first, cue('f1:index') - 0.3); ctx.sfx('whoosh', F1 - 0.3, { gain: 0.35 });
  tl.fromTo(CH, { a: 0, dy: 160 }, { a: 1, dy: 0, duration: 0.5, ease: 'back.out(1.4)', immediateRender: false }, cue('f1:Hold') - 0.15);
  ctx.sfx('swish', cue('f1:Hold') - 0.1, { gain: 0.4 });
  const lUp = label(world, 'INDEX FINGERS UP', { x: 960, y: 210, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lUp, cue('f1:index') - 0.15); fx.out(tl, lUp, cue('f2:together') - 0.3);
  tl.fromTo(DT, { a: 0 }, { a: 1, duration: 0.4, ease: 'none', immediateRender: false }, MS - 0.8);
  const same = label(world, 'SAME WAY', { x: 960, y: 210, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, same, cue('f2:together') - 0.1); fx.out(tl, same, W2.s - 0.4);
  tl.to(DT, { k: 1.2, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('f2:yellow') - 0.05);
  tl.to(CH, { a: 0, dy: 80, duration: 0.45, ease: 'power2.in' }, B3.s + 0.2);
  const faster = label(world, 'FASTER', { x: 960, y: 210, size: 56, color: C.cyan, cls: 't-mono' });
  gsap.set(faster, { autoAlpha: 0 }); show(faster, W2.s + 4, 0.8); hide(faster, W2.e - 0.4, 0.4);
  const doing = label(world, 'What are your fingers doing?', { x: 960, y: 210, size: 58, color: C.paper });
  gsap.set(doing, { autoAlpha: 0 }); show(doing, B4.s - 0.1, 0.3); hide(doing, F5 - 0.4, 0.3);
  ctx.sfx('brake', B4.e, { gain: 0.3 });
  tl.to(DT, { a: 0, duration: 0.35, ease: 'none' }, F5 - 0.55);

  // ------------------------------------------------------------ f5: the reveal, the mirror pattern
  tl.fromTo(DH, { a: 0, dy: 120 }, { a: 1, dy: 0, duration: 0.5, ease: 'back.out(1.4)', immediateRender: false }, F5 - 0.35);
  tl.to(DH, { arc: 1, duration: 0.4 }, cue('f5:mirror') - 0.15); ctx.sfx('ding', FLIP + 0.1, { gain: 0.4 });
  const k1 = keyPhrase(world, '*Most* people', { x: 960, y: 210, size: 100 });
  fx.in(tl, k1, cue('f5:most') - 0.15); fx.out(tl, k1, cue('f5:stop') - 0.3);
  const k2 = keyPhrase(world, 'Not the *same* way', { x: 960, y: 210, size: 100 });
  fx.in(tl, k2, cue('f5:stop') - 0.15); fx.out(tl, k2, cue('f5:mirror') - 0.35);
  const k3 = keyPhrase(world, '*Mirror* pattern', { x: 960, y: 210, size: 110 });
  fx.in(tl, k3, cue('f5:mirror') - 0.15); fx.out(tl, k3, cue('f5:Nobody') - 0.3);
  const nob = stamp(world, 'Nobody decided', { x: 960, y: 230, size: 96, color: C.coral, rotate: -5 });
  fx.stamp(tl, nob, cue('f5:Nobody') - 0.05); ctx.sfx('thud', cue('f5:Nobody') + 0.12, { gain: 0.5 });
  fx.out(tl, nob, cue('f5:feels') - 0.3);
  const k4 = keyPhrase(world, 'Less choice, more *slip*', { x: 960, y: 210, size: 100 });
  fx.in(tl, k4, cue('f5:feels') - 0.1); fx.out(tl, k4, F6 - 0.25);
  const lobe2 = Lobe(world, { x: 1640, y: 620, size: 220 }); lobe2.idle(ctx, { amp: 6 }); lobe2.look(-0.9, 0.3);
  fx.in(tl, lobe2, cue('f5:Nobody') - 0.3); lobe2.surprise(tl, cue('f5:Nobody'), 0.7); lobe2.blink(tl, cue('f5:happened'));
  lobe2.squint(tl, cue('f5:slip') - 0.1, 0.7, 0.4); lobe2.lookTo(tl, F6, -0.9, 0.2); fx.out(tl, lobe2, MIRS - 0.3);

  // ------------------------------------------------------------ f6 - wip3: the reverse try (two mirror dots)
  const k5 = keyPhrase(world, 'Try the *reverse*', { x: 960, y: 210, size: 100 });
  fx.in(tl, k5, cue('f6:reverse') - 0.15); fx.out(tl, k5, MIRS - 0.35);
  tl.to(DH, { a: 0, dy: 80, duration: 0.4, ease: 'power2.in' }, MIRS - 0.35);
  tl.fromTo(MD, { a: 0 }, { a: 1, duration: 0.35, ease: 'none', immediateRender: false }, MIRS - 0.3);
  const sm = label(world, 'START IN MIRROR', { x: 960, y: 210, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, sm, MIRS - 0.1); fx.out(tl, sm, F7 - 0.3);
  tl.to(MD, { a: 0, duration: 0.3, ease: 'none' }, F7 - 0.3);

  // ------------------------------------------------------------ f7: the switch only goes one way
  const dia = svgLayer(world);
  const txt = (s, x, y, color = C.paper) => label(world, s, { x, y, size: 100, color, cls: 't-display' });
  const a1 = txt('PARALLEL', 500, 380), b1 = txt('MIRROR', 1420, 380);
  const ar1 = arrow(dia, 790, 380, 1180, 380, { color: C.sun, width: 12, bend: 0 });
  const a2 = txt('MIRROR', 500, 640), b2 = txt('PARALLEL', 1420, 640);
  const ar2 = arrow(dia, 790, 640, 1150, 640, { color: 'rgba(244,241,234,.55)', width: 10, bend: 0 });
  ar2.path.setAttribute('stroke-dasharray', '26 22');
  const X = svg('g', { stroke: C.coral, 'stroke-width': 16, 'stroke-linecap': 'round' }, [svg('line', { x1: 920, y1: 580, x2: 1040, y2: 700 }), svg('line', { x1: 1040, y1: 580, x2: 920, y2: 700 })]);
  dia.appendChild(X);
  for (const n of [a1, b1, ar1, a2, b2, ar2, X]) gsap.set(n, { autoAlpha: 0 });
  fx.in(tl, a1, F7 - 0.1); tl.to(ar1, { autoAlpha: 1, duration: 0.01 }, F7 + 0.1); fx.draw(tl, ar1.path, F7 + 0.1, 0.4); fx.in(tl, b1, F7 + 0.35);
  ctx.sfx('swish', F7, { gain: 0.4 });
  fx.in(tl, a2, cue('f7:mirror') - 0.15); tl.to(ar2, { autoAlpha: 1, duration: 0.3 }, cue('f7:flip') - 0.25); fx.in(tl, b2, cue('f7:flip') - 0.1);
  tl.fromTo(X, { autoAlpha: 0, scale: 1.8, svgOrigin: '980 640' }, { autoAlpha: 1, scale: 1, duration: 0.2, ease: 'power4.in', immediateRender: false }, cue('f7:back') - 0.1);
  ctx.sfx('thud', cue('f7:back') + 0.08, { gain: 0.5 });
  const one = keyPhrase(world, '*One* way', { x: 960, y: 860, size: 100 });
  fx.in(tl, one, cue('f7:one') - 0.15); ctx.sfx('pop', cue('f7:one') - 0.1, { gain: 0.4 });
  for (const n of [a1, b1, ar1, a2, b2, ar2, X, one]) fx.out(tl, n, F8 - 0.3);

  // ------------------------------------------------------------ f8: try it faster later
  const lobe3 = Lobe(world, { x: 620, y: 520, size: 380 }); lobe3.idle(ctx, { amp: 8 }); lobe3.look(0.7, -0.2);
  fx.in(tl, lobe3, F8 - 0.1); ctx.sfx('pop', F8, { gain: 0.4 });
  lobe3.blink(tl, cue('f8:flipped')); lobe3.lookTo(tl, cue('f8:try') - 0.1, 0.9, -0.1);
  const tf = headline(world, 'Try it *faster*\nlater', { x: 1300, y: 420, size: 140, width: 900 });
  fx.words(tl, tf, cue('f8:try') - 0.2, { stagger: 0.08 });
  const nd = svgLayer(world);
  const ndG = svg('g', {}, [
    svg('circle', { cx: 1150, cy: 740, r: 40, fill: C.sun }),
    svg('line', { x1: 1105, y1: 785, x2: 1195, y2: 695, stroke: C.coral, 'stroke-width': 12, 'stroke-linecap': 'round' }),
  ]);
  nd.appendChild(ndG); gsap.set(ndG, { autoAlpha: 0 });
  const ndl = label(world, 'NO DOT', { x: 1340, y: 742, size: 56, color: C.cyan, cls: 't-mono' });
  tl.to(ndG, { autoAlpha: 1, duration: 0.25 }, cue('f8:without') - 0.15); fx.in(tl, ndl, cue('f8:without') - 0.1);
  lobe3.surprise(tl, cue('f8:Most'), 0.5); lobe3.blink(tl, cue('f8:there') + 0.3);
}
