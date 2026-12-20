// Chapter 6: the mechanism (e1-e2), the Lobe scene replayed as plain shapes (e3, replay, e4: the twist), what the viewer
// added (e5), and the ending that echoes frame 0: twelve frozen dots that walk again (e6-e7).
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, label, keyPhrase, headline, Lobe, fx, svgLayer, canvas2d } from '/engine/js/kit.js';
import { pose, project, drawDots, STYLE, sstep } from './lib/walker.js';
import { LOBE_T, drawRect, drawTri, drawCircle } from './lib/scene.js';
import { C1_VIEW, C1_PHASE0, C1_HEAD } from './c1_dots.js';

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), stim = ctx.layer('stim', 20), lobeL = ctx.layer('lobe', 22), front = ctx.layer('front', 25), ui = ctx.layer('ui', 40);
  for (const l of [world, stim, lobeL, front, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const hz = STYLE.normal.hz;

  // ------------------------------------------------------------ e1: two kinds of motion
  const idea = label(ui, 'ONE LEADING IDEA', { x: 960, y: 140, size: 56, color: C.cyan, cls: 't-display' });
  fx.in(tl, idea, cue('e1:idea') - 0.15); fx.out(tl, idea, cue('e1:kinds') - 0.35);
  const what = headline(ui, "What's *going* *on*?", { x: 960, y: 420, size: 120 });
  fx.in(tl, what, 0.3); fx.out(tl, what, cue('e1:idea') - 0.3);
  const two = headline(ui, 'Two kinds of *motion*', { x: 960, y: 140, size: 100 });
  fx.in(tl, two, cue('e1:kinds') - 0.2); fx.out(tl, two, cue('e1:Whatever') - 0.3);
  const lP = label(world, 'GETS PUSHED', { x: 560, y: 300, size: 64, color: C.paper, cls: 't-display' });
  const lS = label(world, 'MOVES BY ITSELF', { x: 1360, y: 300, size: 64, color: C.sun, cls: 't-display' });
  fx.in(tl, lP, cue('e1:pushed') - 0.15); fx.in(tl, lS, cue('e1:themselves') - 0.25);
  const ec = canvas2d(stim);
  const P0 = cue('e1:pushed') - 0.15, S0 = cue('e1:themselves') - 0.25, E1OUT = cue('e2') - 0.4;
  ctx.onFrame((t) => {
    const g = ec.g; g.clearRect(0, 0, 1920, 1080);
    const a = sstep((t - P0) / 0.3) * (1 - sstep((t - E1OUT) / 0.3));
    if (a > 0) { // loop: yellow hits white, white slides (pushed)
      const k = ((t - P0) % 2.4 + 2.4) % 2.4;
      const ax = 380 + 140 * clamp(k / 0.6), bx = 600 + 180 * clamp((k - 0.6) / 0.6);
      g.globalAlpha = a; g.fillStyle = C.paper; g.beginPath(); g.arc(bx, 520, 40, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(244,241,234,.5)'; g.beginPath(); g.arc(ax, 520, 40, 0, Math.PI * 2); g.fill();
    }
    const b = sstep((t - S0) / 0.3) * (1 - sstep((t - E1OUT) / 0.3));
    if (b > 0) { // a dot that starts, speeds, turns by itself
      const k = (t - S0) % 4, p = sstep(clamp((k - 0.5) / 3));
      const x = 1180 + 360 * p + 40 * Math.sin(p * 11), y = 540 + 90 * Math.sin(p * 6.3);
      g.globalAlpha = b; g.fillStyle = C.sun; g.beginPath(); g.arc(x, y, 40, 0, Math.PI * 2); g.fill();
    }
    g.globalAlpha = 1;
  });
  const alive = keyPhrase(ui, '= *alive*', { x: 1360, y: 720, size: 110 });
  fx.in(tl, alive, cue('e1:alive') - 0.15);
  const GMP = [['e1:goals', 'GOALS'], ['e1:moods', 'MOODS'], ['e1:plans', 'PLANS']];
  const gl = GMP.map(([c, n], i) => { const l = label(world, n, { x: 1100 + i * 260, y: 880, size: 60, color: C.coral, cls: 't-display' }); fx.in(tl, l, cue(c) - 0.12); ctx.sfx('pop', cue(c) - 0.1, { gain: 0.35, pitch: i * 2 }); return l; });
  [lP, lS, alive, ...gl].forEach((n, i) => fx.out(tl, n, E1OUT + i * 0.02));

  // ------------------------------------------------------------ e2: you know, you still see
  const wc = canvas2d(stim);
  const W0 = cue('e2') - 0.2, WOUT = cue('e3') - 0.4;
  ctx.onFrame((t) => {
    const g = wc.g; g.clearRect(0, 0, 1920, 1080);
    const a = sstep((t - W0) / 0.35) * (1 - sstep((t - WOUT) / 0.3));
    if (a > 0) drawDots(g, project(pose((t + ctx.T0) * hz), { cx: 1360, cy: 900, scale: 320, yaw: 28 }), { r: 12, alpha: a });
  });
  const fa = label(ui, 'FAST', { x: 560, y: 360, size: 80, color: C.paper, cls: 't-display' });
  const au = label(ui, 'AUTOMATIC', { x: 560, y: 470, size: 80, color: C.paper, cls: 't-display' });
  fx.in(tl, fa, cue('e2:fast') - 0.15); fx.in(tl, au, cue('e2:automatic') - 0.15);
  const off = label(ui, "KNOWING DOESN'T\nSWITCH IT OFF", { x: 560, y: 640, size: 64, color: C.coral, cls: 't-display', width: 800 });
  fx.in(tl, off, cue('e2:knowing') - 0.15);
  const kk = keyPhrase(ui, 'You *know*. You still *see*.', { x: 960, y: 150, size: 96 });
  fx.in(tl, kk, cue('e2:know') - 0.15);
  [fa, au, off, kk].forEach((n, i) => fx.out(tl, n, WOUT + i * 0.03));

  // ------------------------------------------------------------ e3-e4: the scene again, as plain shapes
  const lobe = Lobe(lobeL, { x: 1000, y: 640, size: 250 }); lobe.look(0.2, 0.1);
  fx.in(tl, lobe, cue('e3:scene') - 0.2); lobe.blink(tl, cue('e3:again') - 0.1); lobe.lookTo(tl, cue('e3:take') - 0.1, -0.3, 0.2);
  const MORPH = cue('e3:away') - 0.1;
  tl.to(lobe, { autoAlpha: 0, duration: 0.45, ease: 'none' }, MORPH);
  const sc = canvas2d(stim), fr = canvas2d(front);
  const RP = cue('replay'), J = cue('e4:jumps') - 0.15, SC_OUT = cue('e5') + 0.3;
  const sceneU = (t) => {
    if (t < RP) return 0;
    if (t < J) return Math.min(7, t - RP) < 7 ? t - RP : 7;   // the replay plays once (0..7 s)...
    return 1.8 + Math.min(4.6, (t - J) * 1.0);                  // ...then once more from the startle, for "jumps back, slides behind, edges out"
  };
  ctx.onFrame((t) => {
    const g = sc.g, f = fr.g; g.clearRect(0, 0, 1920, 1080); f.clearRect(0, 0, 1920, 1080);
    const a = sstep((t - (cue('e3:scene') - 0.2)) / 0.35) * (1 - sstep((t - SC_OUT) / 0.3));
    if (a <= 0) return;
    let u = sceneU(t);
    // between the end of the replay and "jumps", hold on the startle moment (both shapes in view) for the naming
    if (t >= RP + 7 && t < J) u = 1.8;
    const circ = sstep((t - MORPH) / 0.45);
    // the triangle cross-fades in when the scene jumps back to 1.8
    const triA = t >= RP + 7 && t < RP + 7.4 ? sstep((t - (RP + 7)) / 0.4) : 1;
    drawTri(g, u, a * triA);
    if (circ > 0) drawCircle(g, u, a * circ);
    drawRect(f, a);
  });
  const plain = label(ui, 'NO LOBE. JUST SHAPES.', { x: 960, y: 170, size: 72, color: C.cyan, cls: 't-display' });
  fx.in(tl, plain, MORPH + 0.2); fx.out(tl, plain, RP - 0.1);
  const NAMES = [['e4:circle', 'A CIRCLE', 1000, 470], ['e4:triangle', 'A TRIANGLE', 1350, 450], ['e4:rectangle', 'A RECTANGLE', 595, 340]];
  const nl = NAMES.map(([c, n, x, y]) => { const l = label(ui, n, { x, y, size: 56, color: C.cyan, cls: 't-display' }); fx.in(tl, l, cue(c) - 0.12); return l; });
  nl.forEach((l, i) => fx.out(tl, l, J - 0.2 + i * 0.03));
  const SHP = [['e4:scared', 'SCARED'], ['e4:hide', 'HIDE'], ['e4:peek', 'PEEK']];
  const sl = SHP.map(([c, n], i) => { const l = label(ui, n, { x: 640 + i * 320, y: 170, size: 88, color: C.coral, cls: 't-display' }); fx.in(tl, l, cue(c) - 0.12); ctx.sfx('pop', cue(c) - 0.1, { gain: 0.4, pitch: i * 2 }); return l; });
  sl.forEach((l, i) => fx.out(tl, l, SC_OUT + i * 0.03));
  ctx.sfx('whoosh', RP + 1.1, { gain: 0.45 }); ctx.sfx('pop', RP + 1.9, { gain: 0.45, pitch: 7 }); ctx.sfx('swish', RP + 2.4, { gain: 0.4 });

  // ------------------------------------------------------------ e5: what the viewer added
  const lobe2 = Lobe(lobeL, { x: 960, y: 560, size: 360 }); lobe2.idle(ctx); lobe2.look(0, 0);
  fx.in(tl, lobe2, cue('e5') + 0.45, { dur: 0.45 });
  const nf = label(ui, 'NO FACE', { x: 960, y: 170, size: 80, color: C.paper, cls: 't-display' });
  fx.in(tl, nf, cue('e5:face') - 0.15); fx.out(tl, nf, cue('e5:dots') - 0.3);
  const eyes = svgLayer(ui);
  const er = svg('ellipse', { cx: 960, cy: 545, rx: 120, ry: 66, fill: 'none', stroke: C.sun, 'stroke-width': 8 }); eyes.append(er);
  gsap.set(er, { opacity: 0 }); tl.to(er, { opacity: 1, duration: 0.25 }, cue('e5:dots') - 0.15); tl.to(er, { opacity: 0, duration: 0.25 }, cue('e5:move') + 0.3);
  const td = label(ui, 'TWO DOTS + MOTION', { x: 960, y: 170, size: 80, color: C.sun, cls: 't-display' });
  fx.in(tl, td, cue('e5:dots') - 0.1); fx.out(tl, td, cue('e5:Everything') - 0.3);
  const ADD = [['e5:nerves', 'NERVES', 470, 400], ['e5:curiosity', 'CURIOSITY', 1460, 400], ['e5:mood', 'MOOD', 1460, 740]];
  const al = ADD.map(([c, n, x, y], i) => { const l = label(ui, n, { x, y, size: 72, color: C.coral, cls: 't-display' }); fx.in(tl, l, cue(c) - 0.12); ctx.sfx('pop', cue(c) - 0.1, { gain: 0.35, pitch: i * 2 }); return l; });
  const you = keyPhrase(ui, '*You* added it', { x: 960, y: 170, size: 96 });
  fx.in(tl, you, cue('e5:adding') - 0.2);
  lobe2.lookTo(tl, cue('e5:nerves') - 0.1, -0.9, -0.3); lobe2.lookTo(tl, cue('e5:curiosity') - 0.1, 0.9, -0.3); lobe2.lookTo(tl, cue('e5:mood') - 0.1, 0.9, 0.5);
  lobe2.lookTo(tl, cue('e5:adding') - 0.1, 0, 0.2); lobe2.blink(tl, cue('e5:video'));
  const E5OUT = cue('e6') - 0.45;
  [lobe2, you, ...al].forEach((n, i) => fx.out(tl, n, E5OUT + i * 0.02));
  // "the same way it did it to the dots": a small walker next to Lobe
  const dc = canvas2d(stim);
  const D0 = cue('e5:dots#2') - 0.2;
  ctx.onFrame((t) => {
    const g = dc.g; g.clearRect(0, 0, 1920, 1080);
    const a = sstep((t - D0) / 0.3) * (1 - sstep((t - E5OUT) / 0.3));
    if (a > 0) drawDots(g, project(pose((t + ctx.T0) * hz), { cx: 470, cy: 900, scale: 190, yaw: 28 }), { r: 9, alpha: a });
  });

  // ------------------------------------------------------------ e6-e7: the ending echoes frame 0
  const fc = canvas2d(stim);
  const F0 = cue('e6') - 0.3, GO = cue('e7:move') - 0.1;
  ctx.onFrame((t) => {
    const g = fc.g; g.clearRect(0, 0, 1920, 1080);
    const a = sstep((t - F0) / 0.35);
    if (a <= 0) return;
    const w = Math.max(0, t - GO);
    drawDots(g, project(pose(C1_PHASE0 + w * hz), C1_VIEW), { r: 12, alpha: a });
  });
  const tw = label(ui, '12 DOTS', { x: 1560, y: 520, size: 72, color: C.paper, cls: 't-display' });
  fx.in(tl, tw, cue('e6:Twelve') - 0.1); fx.out(tl, tw, GO - 0.2);
  const fz = label(ui, '❚❚  FROZEN', { x: 960, y: 140, size: 64, color: C.cyan, cls: 't-display' });
  fx.in(tl, fz, cue('e6:Freeze') - 0.1); fx.out(tl, fz, GO - 0.15);
  const head = headline(ui, C1_HEAD.text, { x: C1_HEAD.x, y: C1_HEAD.y, size: C1_HEAD.size, width: C1_HEAD.width });
  fx.in(tl, head, cue('e7:someone') - 0.2);
  ctx.sfx('brake', cue('e6:Freeze'), { gain: 0.3 }); ctx.sfx('rise', GO - 0.3, { gain: 0.35 });
}
