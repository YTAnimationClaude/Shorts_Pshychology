// Chapter 2: reading the walker. Test 1 (r1-r4): a frontal walker, toward or away (depth-ambiguous by construction);
// two identical small walkers labelled TOWARD / AWAY. Test 2 (m1-m3): a happy and a sad walker. m4: man or woman, about 2 in 3.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, label, keyPhrase, tag, headline, Lobe, fx, svgLayer, canvas2d, thinkRing, figure } from '/engine/js/kit.js';
import { pose, project, drawDots, STYLE, sstep } from './lib/walker.js';

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), stim = ctx.layer('stim', 20), lobeL = ctx.layer('lobe', 30), ui = ctx.layer('ui', 40);
  for (const l of [world, stim, lobeL, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const cv = canvas2d(stim);
  const hz = STYLE.normal.hz;

  // ------------------------------------------------------------ timeline of what is drawn
  const R3 = cue('r3:closely') - 0.2, PAIR0 = cue('r3:coming') - 0.3, PAIR1 = cue('r3:Try') - 0.3, M0 = cue('m1') - 0.3, M4 = cue('m4') - 0.4;
  const big = (t) => (sstep((t - 0.0) / 0.35)) * (1 - sstep((t - PAIR0) / 0.3) + sstep((t - PAIR1) / 0.3)) * (1 - sstep((t - M0) / 0.3));
  const pair = (t) => sstep((t - PAIR0) / 0.3) * (1 - sstep((t - PAIR1) / 0.3));
  const emo = (t) => sstep((t - M0) / 0.35) * (1 - sstep((t - M4) / 0.35));
  const late = (t) => sstep((t - (M4 + 0.2)) / 0.4);
  ctx.onFrame((t) => {
    const g = cv.g; g.clearRect(0, 0, 1920, 1080);
    const tw = t + ctx.T0;
    // big frontal walker (r1-r4): moves to the left in r4 for the icons
    const sh = sstep((t - (cue('r4') - 0.3)) / 0.6);
    const a = big(t);
    if (a > 0) drawDots(g, project(pose(tw * hz), { cx: 960 - 420 * sh, cy: 900, scale: 350 - 60 * sh, yaw: 90 }), { r: 12, alpha: a });
    const p = pair(t);
    if (p > 0) {
      const pts = project(pose(tw * hz), { cx: 0, cy: 0, scale: 270, yaw: 90 });      // the SAME picture twice
      drawDots(g, pts.map(([x, y]) => [x + 560, y + 840]), { r: 10, alpha: p });
      drawDots(g, pts.map(([x, y]) => [x + 1360, y + 840]), { r: 10, alpha: p });
    }
    const e = emo(t);
    if (e > 0) {
      drawDots(g, project(pose(tw * STYLE.happy.hz, STYLE.happy), { cx: 600, cy: 880, scale: 300, yaw: 28 }), { r: 11, alpha: e });
      drawDots(g, project(pose(0.4 + tw * STYLE.sad.hz, STYLE.sad), { cx: 1320, cy: 880, scale: 300, yaw: 28 }), { r: 11, alpha: e });
    }
    const l = late(t);
    if (l > 0) drawDots(g, project(pose(0.2 + tw * hz), { cx: 960, cy: 900, scale: 330, yaw: 90 }), { r: 12, alpha: l });
  });

  // ------------------------------------------------------------ Test 1: toward or away
  const tag1 = tag(ui, 'TEST 1 / 6');
  fx.fadeIn(tl, tag1, 0.1, 0.3); fx.fadeOut(tl, tag1, cue('hold1') - 0.2, 0.2); fx.fadeIn(tl, tag1, cue('r2') - 0.1, 0.2); fx.fadeOut(tl, tag1, M0, 0.25);
  const front = label(ui, 'SEEN FROM THE FRONT', { x: 960, y: 150, size: 56, color: C.cyan });
  fx.in(tl, front, cue('r1:front') - 0.15); fx.out(tl, front, cue('r1:toward') - 0.3);
  const q = headline(ui, '*Toward* you, or *away*?', { x: 960, y: 140, size: 100 });
  fx.in(tl, q, cue('r1:toward') - 0.15); fx.out(tl, q, cue('r2') + 0.1);
  const ring = thinkRing(ui, { x: 1600, y: 560, r: 60 });
  gsap.set(ring, { autoAlpha: 0 }); tl.to(ring, { autoAlpha: 1, duration: 0.2 }, cue('hold1') - 0.1); ring.run(tl, cue('hold1'), ctx.beat('hold1').e - ctx.beat('hold1').s);
  tl.to(ring, { autoAlpha: 0, duration: 0.2 }, ctx.beat('hold1').e);
  ctx.sfx('tick', cue('hold1'), { gain: 0.3 });
  const most = headline(ui, 'Most say *toward*', { x: 960, y: 140, size: 100 });
  fx.in(tl, most, cue('r2:toward') - 0.15); fx.out(tl, most, cue('r2:studies') - 0.2);
  const tq = headline(ui, 'About *3* in *4*', { x: 960, y: 140, size: 100 });
  fx.in(tl, tq, cue('r2:three') - 0.15); fx.out(tl, tq, R3);
  ctx.sfx('ding', cue('r2:toward') - 0.1, { gain: 0.35 });
  // r3: no front, no back, no depth; the same picture twice
  const nf = label(ui, 'NO FRONT. NO BACK. NO DEPTH.', { x: 960, y: 140, size: 72, color: C.coral, cls: 't-display' });
  fx.in(tl, nf, cue('r3:front') - 0.15); fx.out(tl, nf, PAIR0);
  const lT = label(ui, 'TOWARD YOU', { x: 560, y: 260, size: 60, color: C.paper, cls: 't-display' });
  const lA = label(ui, 'AWAY FROM YOU', { x: 1360, y: 260, size: 60, color: C.paper, cls: 't-display' });
  const eq = label(ui, '=', { x: 960, y: 640, size: 180, color: C.sun, cls: 't-display' });
  const same = label(ui, 'SAME PICTURE', { x: 960, y: 140, size: 72, color: C.sun, cls: 't-display' });
  fx.in(tl, lT, cue('r3:toward') - 0.15); fx.in(tl, lA, cue('r3:away') - 0.15); fx.in(tl, eq, cue('r3:same') - 0.2); fx.in(tl, same, cue('r3:same') - 0.1);
  ctx.sfx('pop', cue('r3:toward') - 0.12, { gain: 0.35 }); ctx.sfx('pop', cue('r3:away') - 0.12, { gain: 0.35, pitch: 3 }); ctx.sfx('ding', cue('r3:same') - 0.1, { gain: 0.35 });
  [lT, lA, eq, same].forEach((n, i) => fx.out(tl, n, PAIR1 + i * 0.03));
  const tryA = headline(ui, 'Try: *away*', { x: 960, y: 140, size: 100 });
  fx.in(tl, tryA, cue('r3:Try') - 0.1); fx.out(tl, tryA, cue('r3:flips') - 0.2);
  const flip = headline(ui, 'For some, it *flips*', { x: 960, y: 140, size: 100 });
  fx.in(tl, flip, cue('r3:flips') - 0.15); fx.out(tl, flip, cue('r4') - 0.3);
  // r4: Lobe + why toward might be the safer guess
  const lobe = Lobe(lobeL, { x: 1560, y: 330, size: 210 }); lobe.idle(ctx); lobe.look(-0.8, 0.3);
  fx.in(tl, lobe, cue('r4') - 0.2); lobe.blink(tl, cue('r4:answer')); lobe.lookTo(tl, cue('r4:coming') - 0.2, 0, 0.8); lobe.squint(tl, cue('r4:safer'), 0.6, 0.35);
  fx.out(tl, lobe, cue('m1') - 0.4);
  const kP = keyPhrase(ui, 'Your brain *picked*', { x: 960, y: 140, size: 96 });
  fx.in(tl, kP, cue('r4:picked') - 0.15); fx.out(tl, kP, cue('r4:idea') - 0.2);
  // two pawns: one coming (big, arrow down), one leaving (small, arrow up)
  const icons = el('div', 'layer'); world.appendChild(icons);
  const s = svgLayer(icons);
  const pc = figure(icons, { x: 1060, y: 640, size: 220, color: C.sun });
  const pl = figure(icons, { x: 1500, y: 600, size: 130, color: 'rgba(244,241,234,.55)' });
  s.append(svg('path', { d: 'M1060 450 L1060 520 M1030 495 L1060 525 L1090 495', stroke: C.sun, 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  s.append(svg('path', { d: 'M1500 525 L1500 455 M1475 478 L1500 452 L1525 478', stroke: 'rgba(244,241,234,.55)', 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  const lc = label(icons, 'COMING', { x: 1060, y: 800, size: 56, color: C.sun, cls: 't-display' });
  const ll = label(icons, 'LEAVING', { x: 1500, y: 720, size: 52, color: C.mute, cls: 't-display' });
  gsap.set(icons, { autoAlpha: 0 }); tl.to(icons, { autoAlpha: 1, duration: 0.3 }, cue('r4:coming') - 0.2);
  const safer = keyPhrase(ui, 'The *safer* guess', { x: 1280, y: 140, size: 96 });
  fx.in(tl, safer, cue('r4:safer') - 0.15); fx.out(tl, safer, M0); tl.to(icons, { autoAlpha: 0, duration: 0.25 }, M0);
  ctx.sfx('whoosh', cue('r4:coming') - 0.2, { gain: 0.35 });

  // ------------------------------------------------------------ Test 2: happy or sad
  const tag2 = tag(ui, 'TEST 2 / 6');
  fx.fadeIn(tl, tag2, cue('m1') - 0.1, 0.3); fx.fadeOut(tl, tag2, cue('hold2') - 0.2, 0.2); fx.fadeIn(tl, tag2, cue('m2') - 0.1, 0.2); fx.fadeOut(tl, tag2, M4, 0.25);
  const hq = headline(ui, '*Happy*, or *sad*?', { x: 960, y: 140, size: 100 });
  fx.in(tl, hq, cue('m1:happy') - 0.2); fx.out(tl, hq, cue('m2:happy') - 0.2);
  const ring2 = thinkRing(ui, { x: 960, y: 560, r: 54 });
  gsap.set(ring2, { autoAlpha: 0 }); tl.to(ring2, { autoAlpha: 1, duration: 0.2 }, cue('hold2') - 0.1); ring2.run(tl, cue('hold2'), ctx.beat('hold2').e - ctx.beat('hold2').s);
  tl.to(ring2, { autoAlpha: 0, duration: 0.2 }, ctx.beat('hold2').e);
  const lH = label(ui, 'HAPPY', { x: 600, y: 230, size: 88, color: C.sun, cls: 't-display' });
  const lS = label(ui, 'SAD', { x: 1320, y: 230, size: 88, color: C.cyan, cls: 't-display' });
  fx.in(tl, lH, cue('m2:happy') - 0.15); fx.in(tl, lS, cue('m2:sad') - 0.15);
  ctx.sfx('pop', cue('m2:happy') - 0.12, { gain: 0.4, pitch: 5 }); ctx.sfx('pop', cue('m2:sad') - 0.12, { gain: 0.35, pitch: -3 });
  const nofaces = label(ui, 'NO FACES', { x: 960, y: 140, size: 64, color: C.coral, cls: 't-display' });
  fx.in(tl, nofaces, cue('m2:faces') - 0.15); fx.out(tl, nofaces, cue('m2:bounce') - 0.2);
  const CUES = [['m2:bounce', 'BOUNCE'], ['m2:arms', 'ARM SWING'], ['m2:speed', 'SPEED']];
  const cl = CUES.map(([c, n], i) => { const l = label(ui, n, { x: 960, y: 420 + i * 110, size: 56, color: C.cyan, cls: 't-display' }); fx.in(tl, l, cue(c) - 0.12); ctx.sfx('tick', cue(c) - 0.1, { gain: 0.3 }); return l; });
  cl.forEach((l, i) => fx.out(tl, l, cue('m3') - 0.2 + i * 0.04));
  // m3: real studies
  const kS = label(ui, 'WALKERS AND DANCERS', { x: 960, y: 140, size: 64, color: C.paper, cls: 't-display' });
  fx.in(tl, kS, cue('m3:walkers') - 0.15); fx.out(tl, kS, cue('m3:happiness') - 0.25);
  const EM = [['m3:happiness', 'HAPPINESS', C.sun], ['m3:sadness', 'SADNESS', C.cyan], ['m3:anger', 'ANGER', C.coral]];
  const eml = EM.map(([c, n, col], i) => { const l = label(ui, n, { x: 560 + i * 400, y: 140, size: 64, color: col, cls: 't-display' }); fx.in(tl, l, cue(c) - 0.12); return l; });
  [lH, lS].forEach((n) => fx.out(tl, n, cue('m3:happiness') - 0.25));
  eml.forEach((l, i) => fx.out(tl, l, cue('m3:well') - 0.25 + i * 0.03));
  const chance = keyPhrase(ui, 'Well above *chance*', { x: 960, y: 140, size: 96 });
  fx.in(tl, chance, cue('m3:well') - 0.15); fx.out(tl, chance, M4);
  ctx.sfx('ding', cue('m3:well') - 0.1, { gain: 0.35 });

  // ------------------------------------------------------------ m4: man or woman, 2 in 3
  const mw = headline(ui, 'Man or woman?', { x: 960, y: 140, size: 100 });
  fx.in(tl, mw, cue('m4:man') - 0.2); fx.out(tl, mw, cue('m4:coin') - 0.25);
  // coin
  const coin = el('div', 'abs', { left: '1400px', top: '420px', width: '200px', height: '200px', borderRadius: '50%', background: C.sun, boxShadow: 'inset -14px -14px 0 #D9A514, 0 20px 40px rgba(2,4,14,.5)' });
  world.appendChild(coin); coin.appendChild(el('div', 't-display abs', { left: 0, top: '42px', width: '200px', textAlign: 'center', fontSize: '110px', color: '#A07A0A' }, '?'));
  fx.in(tl, coin, cue('m4:coin') - 0.15); fx.pulse(tl, coin, cue('m4:flip') - 0.1, { scale: 1.15, dur: 0.4 });
  fx.out(tl, coin, cue('m4:two') - 0.3);
  const lc2 = label(ui, 'BETTER THAN A COIN FLIP', { x: 960, y: 140, size: 64, color: C.paper, cls: 't-display' });
  fx.in(tl, lc2, cue('m4:coin') - 0.1); fx.out(tl, lc2, cue('m4:two') - 0.25);
  const pawns = [0, 1, 2].map((i) => figure(world, { x: 1360 + i * 170, y: 560, size: 150, color: i < 2 ? '#6FE3B4' : C.coral }));
  pawns.forEach((pn, i) => fx.in(tl, pn, cue('m4:two') - 0.15 + i * 0.12));
  const two3 = headline(ui, 'About *2* in *3*', { x: 960, y: 140, size: 100 });
  fx.in(tl, two3, cue('m4:two') - 0.15); fx.out(tl, two3, cue('m4:far') - 0.2);
  const lab23 = label(world, 'RIGHT    RIGHT    WRONG', { x: 1530, y: 700, size: 48, color: C.mute });
  fx.in(tl, lab23, cue('m4:times') - 0.1);
  const perf = keyPhrase(ui, 'Far from *perfect*', { x: 960, y: 140, size: 96 });
  fx.in(tl, perf, cue('m4:far') - 0.15); fx.out(tl, perf, cue('m4:Your') - 0.2);
  const always = keyPhrase(ui, 'Not always *right*', { x: 960, y: 140, size: 96 });
  fx.in(tl, always, cue('m4:isn\'t') - 0.15);
  [...pawns, lab23].forEach((n, i) => fx.out(tl, n, cue('m4:Your') - 0.2 + i * 0.04));
  ctx.sfx('pop', cue('m4:two') - 0.1, { gain: 0.35 });
}
