// Chapter 3: what the brain needs. Test 3: a walker hidden in a cloud of copied joint motions (u1-u2), then the same,
// upside down (u3-u4); the scrambled walker (u5-u6); newborns and a point-light hen (n1); chicks (n2).
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, label, keyPhrase, tag, headline, Lobe, fx, svgLayer, canvas2d, thinkRing, card } from '/engine/js/kit.js';
import { pose, project, drawDots, STYLE, sstep, makeCloud, prng, drawHen, henScramble } from './lib/walker.js';

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), stim = ctx.layer('stim', 20), lobeL = ctx.layer('lobe', 30), ui = ctx.layer('ui', 40);
  for (const l of [world, stim, lobeL, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const cv = canvas2d(stim);
  const hz = STYLE.normal.hz;
  const BOX = [300, 240, 1620, 900];
  const W1 = { wx: 1210, wy: 840, scale: 220 }, W2 = { wx: 700, wy: 840, scale: 220 };
  const cloudUp = makeCloud('cloud-up', { n: 44, box: BOX, ...W1 });
  const cloudDn = makeCloud('cloud-dn', { n: 44, box: BOX, ...W2, invert: true });
  // where the inverted walker ends up on screen (flip about the box middle): its body spans y from about 300 to 680
  const midY = (BOX[1] + BOX[3]) / 2;
  const C1 = cue('u1') - 0.25, H1 = cue('u2:Here') - 0.1, C1OUT = cue('u3') - 0.35;
  const C2 = cue('u3') - 0.05, H2 = cue('u4:Here') - 0.1, C2OUT = cue('u4:Even') - 0.3;
  const SOLO = cue('u4:Even') - 0.1, SOLO_OUT = cue('u5') - 0.3;
  const SC0 = cue('u5') - 0.1, SCR = cue('u5:random') - 0.2, UNS = cue('u6:whole') - 0.2, SC_OUT = cue('n1') - 0.4;
  const R = prng('scramble');
  const SCR_POS = Array.from({ length: 12 }, () => [520 + R() * 880, 300 + R() * 520]);
  // mean joint positions for the scramble (body space -> screen offsets)
  const MEAN = (() => { const m = Array.from({ length: 12 }, () => [0, 0]); for (let k = 0; k < 40; k++) project(pose(k / 40), { cx: 960, cy: 860, scale: 320, yaw: 28 }).forEach(([x, y], i) => { m[i][0] += x / 40; m[i][1] += y / 40; }); return m; })();

  ctx.onFrame((t) => {
    const g = cv.g; g.clearRect(0, 0, 1920, 1080);
    const tw = t + ctx.T0;
    // cloud 1
    const a1 = sstep((t - C1) / 0.35) * (1 - sstep((t - C1OUT) / 0.3));
    if (a1 > 0) {
      const c = cloudUp(tw);
      const hl = sstep((t - H1) / 0.25);
      drawDots(g, c.mask, { r: 9, alpha: a1 * (1 - 0.55 * hl), glow: false });
      drawDots(g, c.walker, { r: 9, alpha: a1, color: hl > 0.5 ? C.sun : C.paper, glow: false });
      if (hl > 0) { g.globalAlpha = a1 * hl; g.strokeStyle = C.sun; g.lineWidth = 6; g.beginPath(); g.ellipse(W1.wx, W1.wy - 190, 140, 250, 0, 0, Math.PI * 2); g.stroke(); g.globalAlpha = 1; }
    }
    const a2 = sstep((t - C2) / 0.35) * (1 - sstep((t - C2OUT) / 0.3));
    if (a2 > 0) {
      const c = cloudDn(tw);
      const hl = sstep((t - H2) / 0.25);
      drawDots(g, c.mask, { r: 9, alpha: a2 * (1 - 0.55 * hl), glow: false });
      drawDots(g, c.walker, { r: 9, alpha: a2, color: hl > 0.5 ? C.sun : C.paper, glow: false });
      if (hl > 0) { g.globalAlpha = a2 * hl; g.strokeStyle = C.sun; g.lineWidth = 6; g.beginPath(); g.ellipse(W2.wx, 2 * midY - (W2.wy - 190), 140, 250, 0, 0, Math.PI * 2); g.stroke(); g.globalAlpha = 1; }
    }
    // a lone upside-down walker
    const a3 = sstep((t - SOLO) / 0.35) * (1 - sstep((t - SOLO_OUT) / 0.3));
    if (a3 > 0) drawDots(g, project(pose(tw * hz), { cx: 960, cy: 800, scale: 300, yaw: 28, invert: true }), { r: 11, alpha: a3 });
    // scramble
    const a4 = sstep((t - SC0) / 0.35) * (1 - sstep((t - SC_OUT) / 0.3));
    if (a4 > 0) {
      const s = sstep((t - SCR) / 1.1) * (1 - sstep((t - UNS) / 1.1));
      const pts = project(pose(tw * hz), { cx: 960, cy: 860, scale: 320, yaw: 28 });
      const out = pts.map(([x, y], i) => [x + (SCR_POS[i][0] - MEAN[i][0]) * s, y + (SCR_POS[i][1] - MEAN[i][1]) * s]);
      drawDots(g, out, { r: 12, alpha: a4 });
    }
  });

  // ------------------------------------------------------------ test 3 UI
  const tg = tag(ui, 'TEST 3 / 6');
  fx.fadeIn(tl, tg, 0.1, 0.3); fx.fadeOut(tl, tg, cue('hold3') - 0.2, 0.2); fx.fadeIn(tl, tg, cue('u2') - 0.1, 0.2);
  fx.fadeOut(tl, tg, cue('hold4') - 0.2, 0.2); fx.fadeIn(tl, tg, cue('u4') - 0.1, 0.2); fx.fadeOut(tl, tg, SC0, 0.25);
  const q1 = headline(ui, 'Find the *person*', { x: 960, y: 130, size: 100 });
  fx.in(tl, q1, cue('u1:person') - 0.2); fx.out(tl, q1, cue('hold3') - 0.1);
  const ring1 = thinkRing(ui, { x: 1760, y: 140, r: 46, width: 10 });
  gsap.set(ring1, { autoAlpha: 0 }); tl.to(ring1, { autoAlpha: 1, duration: 0.2 }, cue('hold3') - 0.1); ring1.run(tl, cue('hold3'), 5); tl.to(ring1, { autoAlpha: 0, duration: 0.2 }, ctx.beat('hold3').e);
  ctx.sfx('ding', H1 + 0.05, { gain: 0.4 });
  const same = label(ui, 'SAME MOTIONS', { x: 760, y: 130, size: 64, color: C.cyan, cls: 't-display' });
  const places = label(ui, 'RIGHT PLACES', { x: 1210, y: 130, size: 64, color: C.sun, cls: 't-display' });
  fx.in(tl, same, cue('u2:Every') - 0.1); fx.in(tl, places, cue('u2:places') - 0.15);
  fx.out(tl, same, C1OUT); fx.out(tl, places, C1OUT);
  const q2 = headline(ui, 'Upside down. Find the *person*', { x: 960, y: 130, size: 92, width: 1750 });
  fx.in(tl, q2, cue('u3') - 0.05); fx.out(tl, q2, cue('hold4') - 0.1);
  const ring2 = thinkRing(ui, { x: 1760, y: 140, r: 46, width: 10 });
  gsap.set(ring2, { autoAlpha: 0 }); tl.to(ring2, { autoAlpha: 1, duration: 0.2 }, cue('hold4') - 0.1); ring2.run(tl, cue('hold4'), 5); tl.to(ring2, { autoAlpha: 0, duration: 0.2 }, ctx.beat('hold4').e);
  ctx.sfx('ding', H2 + 0.05, { gain: 0.4, pitch: -2 }); ctx.sfx('swish', C2, { gain: 0.35 });
  const harder = keyPhrase(ui, 'Much *harder*', { x: 960, y: 130, size: 96 });
  fx.in(tl, harder, cue('u4:harder') - 0.15); fx.out(tl, harder, cue('u4:studies') - 0.2);
  // upright vs upside down: two plain bars (no numbers)
  const bars = el('div', 'abs', { left: '1220px', top: '60px', width: '600px', height: '170px' }); ui.appendChild(bars);
  const b1 = el('div', 'abs', { left: '0px', top: '20px', width: '520px', height: '44px', borderRadius: '22px', background: C.sun, transformOrigin: '0 50%' });
  const b2 = el('div', 'abs', { left: '0px', top: '104px', width: '150px', height: '44px', borderRadius: '22px', background: C.coral, transformOrigin: '0 50%' });
  bars.append(b1, b2);
  const lb1 = label(ui, 'UPRIGHT', { x: 1060, y: 102, size: 52, color: C.sun, cls: 't-display' });
  const lb2 = label(ui, 'UPSIDE DOWN', { x: 1020, y: 186, size: 52, color: C.coral, cls: 't-display' });
  gsap.set([bars, lb1, lb2], { autoAlpha: 0 });
  tl.to([bars, lb1, lb2], { autoAlpha: 1, duration: 0.25 }, cue('u4:upright') - 0.2);
  tl.fromTo(b1, { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: 'power3.out', immediateRender: false }, cue('u4:upright') - 0.1);
  tl.fromTo(b2, { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: 'power3.out', immediateRender: false }, cue('u4:upsidedown') - 0.1);
  tl.to([bars, lb1, lb2], { autoAlpha: 0, duration: 0.25 }, SOLO - 0.1);
  const alone = label(ui, 'ON ITS OWN, UPSIDE DOWN', { x: 960, y: 130, size: 64, color: C.coral, cls: 't-display' });
  fx.in(tl, alone, cue('u4:own') - 0.15); fx.out(tl, alone, SOLO_OUT);

  // ------------------------------------------------------------ u5-u6 scramble
  const kNew = label(ui, 'SAME MOTIONS, NEW PLACES', { x: 960, y: 130, size: 68, color: C.cyan, cls: 't-display' });
  fx.in(tl, kNew, cue('u5:random') - 0.15); fx.out(tl, kNew, cue('u6:gone') - 0.3);
  ctx.sfx('whoosh', SCR, { gain: 0.45 });
  const gone = keyPhrase(ui, 'The person is *gone*', { x: 960, y: 130, size: 96 });
  fx.in(tl, gone, cue('u6:gone') - 0.2); fx.out(tl, gone, cue('u6:whole') - 0.3);
  const NEED = [['u6:whole', 'WHOLE PATTERN'], ['u6:places', 'RIGHT PLACES'], ['u6:way', 'RIGHT WAY UP']];
  const nl = NEED.map(([c, n], i) => { const l = label(ui, '✓  ' + n, { x: 1560, y: 380 + i * 110, size: 56, color: C.sun, cls: 't-display' }); fx.in(tl, l, cue(c) - 0.12); ctx.sfx('tick', cue(c) - 0.1, { gain: 0.3 }); return l; });
  nl.forEach((l, i) => fx.out(tl, l, SC_OUT + i * 0.04));
  ctx.sfx('rise', UNS, { gain: 0.3 });

  // ------------------------------------------------------------ n1: newborns and the hen
  const N0 = cue('n1') - 0.2;
  const baby = el('div', 'layer'); world.appendChild(baby);
  const bs = svgLayer(baby);
  bs.append(svg('ellipse', { cx: 300, cy: 760, rx: 150, ry: 26, fill: 'rgba(3,5,16,.45)' }),
    svg('path', { d: 'M170 740 Q170 600 300 600 Q430 600 430 740 Z', fill: '#A3EFFF' }),
    svg('circle', { cx: 300, cy: 560, r: 74, fill: C.paper }),
    svg('path', { d: 'M226 560 Q236 478 300 478 Q364 478 374 560 Q340 520 300 522 Q260 520 226 560 Z', fill: '#A3EFFF' }));
  const bl = label(baby, '2 DAYS OLD', { x: 300, y: 850, size: 60, color: C.cyan, cls: 't-display' });
  gsap.set(baby, { autoAlpha: 0 }); tl.to(baby, { autoAlpha: 1, duration: 0.35 }, cue('n1:babies') - 0.2);
  const whence = headline(ui, 'Where does it *come from*?', { x: 960, y: 130, size: 96 });
  fx.in(tl, whence, cue('n1') - 0.1); fx.out(tl, whence, cue('n1:animations') - 0.3); gsap.set(bl, { autoAlpha: 0 }); fx.in(tl, bl, cue('n1:two') - 0.1);
  const cardA = card(world, { x: 900, y: 520, w: 520, h: 460, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 30 });
  const cardB = card(world, { x: 1490, y: 520, w: 520, h: 460, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 30 });
  fx.in(tl, cardA, cue('n1:animations') - 0.2); fx.in(tl, cardB, cue('n1:animations') - 0.05);
  const hc = canvas2d(stim);
  const SCR_H = henScramble('hen-random');
  const HEN_IN = cue('n1:hen') - 0.2, RAND_IN = cue('n1:other') - 0.1, LONG = cue('n1:longer') - 0.15, UP = cue('n1:upright') - 0.2, N_OUT = cue('n2:chicks') - 0.4;
  ctx.onFrame((t) => {
    const g = hc.g; g.clearRect(0, 0, 1920, 1080);
    const tw = t + ctx.T0;
    const a = sstep((t - HEN_IN) / 0.3) * (1 - sstep((t - N_OUT) / 0.3));
    const flip = sstep((t - UP) / 0.4);
    if (a > 0) drawHen(g, tw, { cx: 900, cy: 690, scale: 1.3, alpha: a, color: t > LONG ? C.sun : C.paper });
    const b = sstep((t - RAND_IN) / 0.3) * (1 - sstep((t - N_OUT) / 0.3));
    if (b > 0) drawHen(g, tw, { cx: 1490, cy: 690, scale: 1.3, alpha: b * (1 - flip), scramble: SCR_H });
    if (flip > 0) drawHen(g, tw, { cx: 1490, cy: 690, scale: 1.3, alpha: b * flip, invert: true });
    // gaze line from the baby to the hen card
    const gz = sstep((t - LONG) / 0.4) * (1 - sstep((t - N_OUT) / 0.3));
    if (gz > 0) { g.globalAlpha = gz; g.strokeStyle = C.sun; g.lineWidth = 7; g.setLineDash([14, 14]); g.beginPath(); g.moveTo(400, 540); g.lineTo(620, 520); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }
  });
  const lHen = label(world, 'A WALKING HEN', { x: 900, y: 230, size: 56, color: C.paper, cls: 't-display' });
  const lRnd = label(world, 'RANDOM', { x: 1490, y: 230, size: 56, color: C.paper, cls: 't-display' });
  const lUp = label(world, 'UPSIDE DOWN', { x: 1490, y: 230, size: 56, color: C.coral, cls: 't-display' });
  fx.in(tl, lHen, HEN_IN); fx.in(tl, lRnd, RAND_IN); fx.out(tl, lRnd, UP - 0.1); fx.in(tl, lUp, UP);
  const lLong = label(world, 'LOOKED LONGER', { x: 900, y: 820, size: 56, color: C.sun, cls: 't-display' });
  fx.in(tl, lLong, LONG + 0.1); ctx.sfx('ding', LONG, { gain: 0.4 });
  const lUp2 = label(world, 'UPRIGHT', { x: 900, y: 230, size: 56, color: C.sun, cls: 't-display' });
  fx.out(tl, lHen, UP - 0.1); fx.in(tl, lUp2, UP);
  [baby, cardA, cardB, lLong, lUp, lUp2].forEach((n, i) => fx.out(tl, n, N_OUT + i * 0.03));

  // ------------------------------------------------------------ n2: chicks, the head start
  const chick = el('div', 'layer'); world.appendChild(chick);
  const cs = svgLayer(chick);
  cs.append(svg('ellipse', { cx: 520, cy: 760, rx: 140, ry: 22, fill: 'rgba(3,5,16,.45)' }),
    svg('circle', { cx: 520, cy: 640, r: 120, fill: C.sun }), svg('circle', { cx: 590, cy: 540, r: 70, fill: C.sun }),
    svg('path', { d: 'M650 540 L700 556 L650 572 Z', fill: C.coral }), svg('circle', { cx: 606, cy: 528, r: 10, fill: C.ink }),
    svg('path', { d: 'M440 620 Q500 680 560 640', stroke: '#D9A514', 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round' }));
  gsap.set(chick, { autoAlpha: 0 }); tl.to(chick, { autoAlpha: 1, duration: 0.35 }, cue('n2:chicks') - 0.3);
  tl.from(chick, { y: 60, duration: 0.5, ease: 'back.out(2)' }, cue('n2:chicks') - 0.3);
  const lch = label(world, 'NEWLY HATCHED', { x: 520, y: 860, size: 60, color: C.cyan, cls: 't-display' });
  fx.in(tl, lch, cue('n2:hatched') - 0.15);
  const c2 = card(world, { x: 1290, y: 520, w: 560, h: 460, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 30 });
  fx.in(tl, c2, cue('n2:prefer') - 0.25);
  const hc2 = canvas2d(stim);
  const P2 = cue('n2:prefer') - 0.1, N2OUT = cue('n2:head') - 0.4;
  ctx.onFrame((t) => {
    const g = hc2.g; g.clearRect(0, 0, 1920, 1080);
    const a = sstep((t - P2) / 0.3) * (1 - sstep((t - N2OUT) / 0.3));
    if (a > 0) drawHen(g, t + ctx.T0, { cx: 1290, cy: 690, scale: 1.3, alpha: a, color: C.sun });
  });
  [chick, lch, c2].forEach((n, i) => fx.out(tl, n, N2OUT + i * 0.03));
  const lobe = Lobe(lobeL, { x: 1450, y: 600, size: 300 }); lobe.idle(ctx); lobe.look(-0.7, 0);
  fx.in(tl, lobe, cue('n2:head') - 0.2); lobe.blink(tl, cue('n2:spotting')); lobe.lookTo(tl, cue('n2:move') - 0.1, 0, -0.5);
  const hs = keyPhrase(ui, 'A *head* *start*', { x: 760, y: 520, size: 120 });
  fx.in(tl, hs, cue('n2:head') - 0.15);
  ctx.sfx('shimmer', cue('n2:head') - 0.1, { gain: 0.35 });
}
