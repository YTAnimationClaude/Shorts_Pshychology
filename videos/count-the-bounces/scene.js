// Count the bounces: inattentional blindness (sustained-inattentional-blindness paradigm).
// Format "try-it": the viewer counts the white shapes' bounces while a dark cross slides through the box.
//
// Storyboard
//   hook/promise/keep  box of 4 white + 4 dark shapes bouncing, headline "COUNT THE WHITE BOUNCES"
//   stare              silent count, progress line under the box, the dark cross crosses the middle
//   count              shapes freeze, "HOW MANY?", then the true count (computed from the animation)
//   reveal             "DID YOU SEE THE CROSS?", Lobe peeks in at the box corner
//   replay             shapes dim, the cross slides across again on a yellow track
//   name               box shrinks up, "INATTENTIONAL BLINDNESS"
//   study              two small boxes: black cross -> most missed it, white cross -> most saw it
//   tuned / filter     the world in a gray panel above a yellow filter; white falls through to Lobe,
//                      dark stays; the cross drops in and sticks on the filter
//   edit               Lobe up top, "YOU SEE WHAT YOU'RE LOOKING FOR."
//   loop               the box returns, shapes land exactly on their frame-0 positions
import { background, headline, label, kicker, fx, canvas, Lobe, place, bigNumber, C, svg, clamp, ease } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'HOW MANY\n*BOUNCES*?' };
export const captionPos = { y: 1300, yQuiet: 1290 };

const BX = 540, BY = 760, BW = 860, BH = 780;
const GRAY = '#6E7389', DARK = '#0B0E1A', WHITE = C.paper;
const HS = 46;                                       // half-size of a shape (for wall contact)
const XL = BW / 2 - HS, YL = BH / 2 - HS;            // movement limits in box coordinates

// [x0, y0, vx, vy] in box coordinates, px and px/s
const WHITES = [[-250, -200, 150, 112], [205, -130, -122, 158], [-110, 215, 168, -94], [285, 250, -138, -128]];
const DARKS = [[10, -285, -132, 118], [-300, 55, 112, -150], [150, 70, -160, -102], [-55, -60, 124, 140]];

const tri = (u, L) => { const m = ((u + L) % (4 * L) + 4 * L) % (4 * L); return m <= 2 * L ? m - L : 3 * L - m; };
const bouncesAxis = (p0, v, L, s0, s1) => { const f = (s) => Math.floor((p0 + v * s + L) / (2 * L)); return Math.abs(f(s1) - f(s0)); };

const shapeD = (kind) => kind === 'L' ? 'M-28 -36 V34 H32' : 'M-36 -32 H36 M0 -32 V36';
const crossD = (a) => `M${-a} 0 H${a} M0 ${-a} V${a}`;

function stimBox(parent) {
  const s = svg('svg', { width: BW, height: BH, viewBox: `${-BW / 2} ${-BH / 2} ${BW} ${BH}` });
  s.style.overflow = 'visible';
  s.appendChild(svg('defs', {}, [svg('clipPath', { id: 'boxclip' }, [svg('rect', { x: -BW / 2, y: -BH / 2, width: BW, height: BH, rx: 34 })])]));
  s.appendChild(svg('rect', { x: -BW / 2 - 14, y: -BH / 2 - 14, width: BW + 28, height: BH + 28, rx: 46, fill: C.ink3 }));
  s.appendChild(svg('rect', { x: -BW / 2, y: -BH / 2, width: BW, height: BH, rx: 34, fill: GRAY }));
  const inner = svg('g', { 'clip-path': 'url(#boxclip)' });
  s.appendChild(inner);
  const track = svg('path', { d: `M${-BW / 2 + 20} 0 H${BW / 2 - 20}`, stroke: C.sun, 'stroke-width': 8, 'stroke-dasharray': '26 20', 'stroke-linecap': 'round', fill: 'none', opacity: 0 });
  inner.appendChild(track);
  const mk = (spec, color, i) => {
    const g = svg('g', {}, [svg('path', { d: shapeD(i % 2 ? 'T' : 'L'), stroke: color, 'stroke-width': 20, 'stroke-linecap': 'square', fill: 'none', transform: `rotate(${(i * 90) % 360})` })]);
    g.spec = spec; inner.appendChild(g); return g;
  };
  const darks = DARKS.map((d, i) => mk(d, DARK, i + 1));
  const whites = WHITES.map((w, i) => mk(w, WHITE, i));
  const cross = svg('path', { d: crossD(56), stroke: DARK, 'stroke-width': 26, 'stroke-linecap': 'square', fill: 'none', opacity: 0 });
  inner.appendChild(cross);
  parent.appendChild(s); place(s, BX, BY);
  s.whites = whites; s.darks = darks; s.cross = cross; s.track = track;
  s.setS = (sv) => [...whites, ...darks].forEach((g) => {
    const [x0, y0, vx, vy] = g.spec;
    g.setAttribute('transform', `translate(${tri(x0 + vx * sv, XL).toFixed(2)} ${tri(y0 + vy * sv, YL).toFixed(2)})`);
  });
  return s;
}

// small static version of the display for the study comparison
function miniBox(parent, x, y, crossColor) {
  const w = 400, h = 340, sc = 0.42;
  const s = svg('svg', { width: w, height: h, viewBox: `${-w / 2} ${-h / 2} ${w} ${h}` });
  s.style.overflow = 'visible';
  s.appendChild(svg('rect', { x: -w / 2 - 10, y: -h / 2 - 10, width: w + 20, height: h + 20, rx: 30, fill: C.ink3 }));
  s.appendChild(svg('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: GRAY }));
  const pts = [[-130, -100], [120, -95], [-60, 105], [140, 100], [10, -120], [-150, 40], [70, 40], [-20, 30]];
  pts.forEach(([px, py], i) => s.appendChild(svg('path', { d: shapeD(i % 2 ? 'T' : 'L'), transform: `translate(${px} ${py}) scale(${sc}) rotate(${(i * 90) % 360})`, stroke: i < 4 ? WHITE : DARK, 'stroke-width': 20, 'stroke-linecap': 'square', fill: 'none' })));
  const cr = svg('path', { d: crossD(36), stroke: crossColor, 'stroke-width': 17, 'stroke-linecap': 'square', fill: 'none' });
  s.appendChild(cr);
  parent.appendChild(s); place(s, x, y); s.cross = cr; return s;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- timing of the shapes' motion s(t)
  const tGo = cue('keep:Go'), tStop = cue('count:Stop');
  const tReplay = cue('replay') - 0.1, tHide = cue('study') - 0.22, tLoop = cue('loop');
  const sOf = (t) => t < tStop ? t : t < tReplay ? tStop : t < tHide ? tStop + (t - tReplay) : t - END;
  let N = 0;
  for (const [x0, y0, vx, vy] of WHITES) N += bouncesAxis(x0, vx, XL, tGo, tStop) + bouncesAxis(y0, vy, YL, tGo, tStop);

  // cross path: during the silent count, then a quicker replay
  const tC0 = cue('stare') + 0.4, tC1 = tStop - 0.5;
  const tR0 = cue('replay') + 0.05, tR1 = tR0 + 1.7;
  const crossX = (t) => {
    const a = -BW / 2 - 70, b = BW / 2 + 70;
    if (t >= tC0 && t <= tC1) return a + (b - a) * (t - tC0) / (tC1 - tC0);
    if (t >= tR0 && t <= tR1) return a + (b - a) * ease.inOut((t - tR0) / (tR1 - tR0));
    return null;
  };

  // ---------------------------------------------------------- phase 1: the test
  const box = stimBox(L);
  const h1 = headline(L, 'COUNT THE *WHITE* BOUNCES', { y: 262, size: 86 });
  const PY = BY + BH / 2 + 34, PW = BW - 40;
  const prog = svg('path', { d: `M${BX - PW / 2} ${PY} H${BX + PW / 2}`, stroke: C.paper, 'stroke-width': 7, 'stroke-linecap': 'round', fill: 'none', opacity: 0 });
  prog.setAttribute('pathLength', 1); prog.style.strokeDasharray = 1;
  over.appendChild(prog);

  ctx.onFrame((t) => {
    box.setS(sOf(t));
    const cx = crossX(t);
    if (cx === null) box.cross.setAttribute('opacity', 0);
    else { box.cross.setAttribute('opacity', 1); box.cross.setAttribute('transform', `translate(${cx.toFixed(2)} 0)`); }
    const p = clamp((t - tGo) / (tStop - tGo));
    prog.style.strokeDashoffset = (1 - p).toFixed(4);
    prog.setAttribute('opacity', (0.5 * clamp((t - tGo + 0.3) * 4) * clamp((tStop + 0.4 - t) * 3)).toFixed(3));
  });

  // point out the white shapes, then the black ones
  const tW = cue('promise:white') - 0.08;
  box.whites.forEach((g, i) => tl.fromTo(g.firstChild, { scale: 1 }, { scale: 1.35, duration: 0.16, yoyo: true, repeat: 1, ease: 'power2.out', immediateRender: false }, tW + i * 0.06));
  ctx.sfx('pop', tW, { gain: 0.6 });
  const tB = cue('promise:black') - 0.08;
  tl.to(box.darks.map((g) => g.firstChild), { opacity: 0.55, duration: 0.2, yoyo: true, repeat: 1 }, tB);
  ctx.sfx('pop', cue('keep:Go') - 0.05, { gain: 0.7, pitch: 4 });
  ctx.sfx('rise', tStop - 3.0, { gain: 0.7 });

  // ---------------------------------------------------------- phase 2: the count
  const hHow = headline(L, 'HOW *MANY?*', { y: 262, size: 104 });
  gsap.set(hHow, { autoAlpha: 0 });
  fx.out(tl, h1, tStop - 0.1);
  fx.words(tl, hHow, tStop + 0.05);
  ctx.sfx('brake', tStop - 0.1, { gain: 0.7 });
  const tAns = cue('count.end') + 0.15;
  const num = bigNumber(L, { y: 262, size: 140, to: N, suffix: ' BOUNCES' });
  gsap.set(num, { autoAlpha: 0 });
  fx.out(tl, hHow, tAns - 0.2);
  fx.in(tl, num, tAns);
  num.count(tl, tAns, 0.55);
  ctx.sfx('ding', tAns + 0.5, { gain: 0.7 });

  // ---------------------------------------------------------- phase 3: did you see it?
  const tRev = cue('reveal');
  const h3 = headline(L, 'DID YOU SEE\nTHE *CROSS?*', { y: 236, size: 92 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.out(tl, num, tRev - 0.15);
  fx.words(tl, h3, cue('reveal:did') - 0.1, { stagger: 0.1 });
  ctx.sfx('thud', cue('reveal:cross') - 0.05, { gain: 0.8 });
  const lobe = Lobe(L, { x: 905, y: 1150, size: 170 });
  lobe.idle(ctx);
  gsap.set(lobe, { autoAlpha: 0 });
  fx.in(tl, lobe, cue('reveal:see') - 0.1, { from: 0.4 });
  ctx.sfx('pop', cue('reveal:see') - 0.1, { gain: 0.6 });
  lobe.look(-0.6, -0.9);
  lobe.surprise(tl, cue('reveal:cross'), 0.6);

  // ---------------------------------------------------------- phase 4: the replay
  tl.to([...box.whites, ...box.darks], { opacity: 0.3, duration: 0.3 }, cue('replay') - 0.2);
  tl.to(box.track, { opacity: 0.85, duration: 0.3 }, cue('replay') - 0.2);
  ctx.sfx('whoosh', tR0, { gain: 0.7 });
  lobe.lookTo(tl, tR0, -1, -0.2, 0.3);
  lobe.lookTo(tl, tR0 + 0.9, 0.2, -0.6, 0.6);
  const cr = rings(over, [[BX, BY]]);
  fx.rings(tl, cr, tR0 + 0.85, { r1: 70, r2: 150, dur: 0.6 });
  ctx.sfx('ding', tR0 + 0.85, { gain: 0.6 });

  // ---------------------------------------------------------- phase 5: the name
  const tName = cue('name');
  fx.out(tl, h3, tName - 0.2);
  fx.out(tl, lobe, tName - 0.2);
  tl.to(box.track, { opacity: 0, duration: 0.3 }, tName - 0.2);
  tl.to([...box.whites, ...box.darks], { opacity: 1, duration: 0.3 }, tName - 0.1);
  tl.to(box, { scale: 0.5, y: 540, duration: 0.65, ease: ctx.EASE.move }, tName - 0.15);
  ctx.sfx('whoosh', tName - 0.15, { gain: 0.7 });
  const k1 = kicker(L, 'IT HAS A NAME', { y: 846 });
  const hName = headline(L, 'INATTENTIONAL\n*BLINDNESS*', { y: 990, size: 116 });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, hName, cue('name:inattentional') - 0.1, { stagger: 0.18 });
  ctx.sfx('pop', cue('name:inattentional') - 0.1, { gain: 0.6 });
  ctx.sfx('thud', cue('name:blindness') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 6: the study
  const tStudy = cue('study');
  for (const n of [k1, hName, box]) fx.out(tl, n, tHide);
  ctx.sfx('swish', tHide, { gain: 0.6 });
  const k2 = kicker(L, 'IN ONE STUDY', { y: 372 });
  const mA = miniBox(L, 300, 720, DARK), mB = miniBox(L, 780, 720, WHITE);
  const lA = label(L, 'BLACK CROSS', { x: 300, y: 500, size: 50, cls: 't-display', color: C.paper });
  const lB = label(L, 'WHITE CROSS', { x: 780, y: 500, size: 50, cls: 't-display', color: C.paper });
  const rA = headline(L, 'MOST\n_MISSED_ IT', { x: 300, y: 1010, size: 74, width: 440 });
  const rB = headline(L, 'MOST\n*SAW* IT', { x: 780, y: 1010, size: 74, width: 440 });
  for (const n of [k2, mA, mB, lA, lB, rA, rB]) gsap.set(n, { autoAlpha: 0 });
  fx.in(tl, k2, tStudy + 0.05);
  fx.in(tl, mA, tStudy + 0.15); fx.in(tl, lA, cue('study:black') - 0.1);
  ctx.sfx('pop', tStudy + 0.15, { gain: 0.6 });
  fx.words(tl, rA, cue('study:missed') - 0.1, { stagger: 0.08 });
  ctx.sfx('drop', cue('study:missed'), { gain: 0.6 });
  const tWB = cue('study:white#2') - 0.15;
  fx.in(tl, mB, tWB); fx.in(tl, lB, tWB + 0.08);
  ctx.sfx('pop', tWB, { gain: 0.6, pitch: 3 });
  fx.words(tl, rB, cue('study:saw') - 0.1, { stagger: 0.08 });
  ctx.sfx('ding', cue('study:saw') - 0.05, { gain: 0.6 });
  ctx.onFrame((t) => {
    const k = Math.sin((t - tStudy) * 1.4) * 70;
    mA.cross.setAttribute('transform', `translate(${k.toFixed(2)} 0)`);
    mB.cross.setAttribute('transform', `translate(${(-k).toFixed(2)} 0)`);
  });

  // ---------------------------------------------------------- phase 7: the filter
  const tTuned = cue('tuned');
  for (const n of [k2, mA, mB, lA, lB, rA, rB]) fx.out(tl, n, tTuned - 0.22);
  ctx.sfx('whoosh', tTuned - 0.2, { gain: 0.6 });
  const DL = ctx.layer('diagram', 12);
  const dg = canvas(DL);
  const PX0 = 150, PX1 = 930, PY0 = 380, PY1 = 700, GY = 716;
  dg.appendChild(svg('rect', { x: PX0 - 12, y: PY0 - 12, width: PX1 - PX0 + 24, height: PY1 - PY0 + 24, rx: 40, fill: C.ink3 }));
  dg.appendChild(svg('rect', { x: PX0, y: PY0, width: PX1 - PX0, height: PY1 - PY0, rx: 30, fill: GRAY }));
  const grate = svg('path', { d: `M${PX0 - 10} ${GY} H${PX1 + 10}`, stroke: C.sun, 'stroke-width': 16, 'stroke-dasharray': '46 26', fill: 'none', opacity: 0 });
  dg.appendChild(grate);
  const kF = headline(L, 'TUNED TO *WHITE*', { y: 800, size: 64 });
  const lobe2 = Lobe(L, { x: 540, y: 1075, size: 230 });
  lobe2.idle(ctx, { phase: 1 });
  const items = [-300, -180, -60, 60, 180, 300].map((x, i) => {
    const white = i % 2 === 0;
    const g = svg('g', {}, [svg('path', { d: shapeD(i % 3 ? 'T' : 'L'), stroke: white ? WHITE : DARK, 'stroke-width': 20, 'stroke-linecap': 'square', fill: 'none', transform: `scale(0.75) rotate(${i * 90})` })]);
    dg.appendChild(g); g.x = 540 + x; g.white = white; g.ph = i * 1.3; return g;
  });
  const dCross = svg('path', { d: crossD(44), stroke: DARK, 'stroke-width': 22, 'stroke-linecap': 'square', fill: 'none', opacity: 0 });
  dg.appendChild(dCross);
  gsap.set([DL, kF, lobe2], { autoAlpha: 0 });
  fx.fadeIn(tl, DL, tTuned - 0.05, 0.3);
  fx.in(tl, lobe2, tTuned + 0.1, { from: 0.5 });
  lobe2.look(0, -0.9);
  const tGr = cue('tuned:white') - 0.1;
  tl.to(grate, { opacity: 1, duration: 0.25 }, tGr);
  fx.in(tl, kF, tGr + 0.05);
  ctx.sfx('pop', tGr, { gain: 0.6 });
  const tFall = cue('tuned:through') - 0.2, tStuck = cue('tuned:filtered') - 0.15;
  ctx.sfx('drop', tFall + 0.1, { gain: 0.6 });
  ctx.sfx('thud', tStuck + 0.2, { gain: 0.5 });
  lobe2.blink(tl, tFall + 0.8);
  // the cross: drops into the world, then lands on the filter and stays there
  const tX0 = cue('filter') - 0.1, tX1 = cue('filter:never') - 0.15;
  ctx.sfx('pop', tX0, { gain: 0.6 });
  ctx.sfx('thud', tX1 + 0.3, { gain: 0.8 });
  lobe2.lookTo(tl, cue('filter:eyes') - 0.2, 0, -1, 0.25);
  lobe2.lookTo(tl, cue('filter:never'), 0, 0.3, 0.3);
  lobe2.squint(tl, cue('filter:filter') - 0.1, 0.6, 0.35);
  const crossRing = rings(dg, [[540, GY - 34]], { color: C.coral });
  fx.rings(tl, crossRing, tX1 + 0.3, { r1: 50, r2: 110 });
  ctx.onFrame((t) => {
    items.forEach((g, i) => {
      const bob = Math.sin(t * 2.2 + g.ph) * 10;
      let y = 470 + (i % 2) * 90 + bob, o = 1, sc = 1, x = g.x;
      if (g.white) {
        const p = clamp((t - tFall - i * 0.07) / 0.6);
        const q = ease.inCubic(p);
        y = y + (1000 - y) * q; x = x + (540 - x) * q; sc = 1 - 0.6 * q; o = 1 - clamp((p - 0.75) * 4);
      } else {
        const p = ease.outCubic(clamp((t - tStuck - i * 0.05) / 0.35));
        y = y + (GY - 36 - y) * p; o = 1 - 0.55 * clamp((t - tStuck - 0.6) / 0.4);
      }
      g.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${sc.toFixed(3)})`);
      g.setAttribute('opacity', o.toFixed(3));
    });
    const a = ease.outCubic(clamp((t - tX0) / 0.4)), b = ease.inCubic(clamp((t - tX1) / 0.3));
    const cy = 300 + (520 - 300) * a + (GY - 38 - 520) * b;
    dCross.setAttribute('transform', `translate(540 ${cy.toFixed(2)})`);
    dCross.setAttribute('opacity', (t < tX0 ? 0 : clamp((t - tX0) * 6)).toFixed(3));
  });

  // ---------------------------------------------------------- phase 8: the line
  const tEdit = cue('edit');
  fx.fadeOut(tl, DL, tEdit - 0.22, 0.22);
  fx.out(tl, kF, tEdit - 0.22);
  tl.to(lobe2, { y: 500, scale: 1.05, duration: 0.55, ease: ctx.EASE.move }, tEdit - 0.2);
  lobe2.lookTo(tl, tEdit, 0, 0.7, 0.3);
  ctx.sfx('swish', tEdit - 0.2, { gain: 0.6 });
  const h4 = headline(L, "YOU DON'T SEE WHAT'S\nIN FRONT OF YOU.", { y: 800, size: 90, color: C.mute });
  const h5 = headline(L, "YOU SEE WHAT YOU'RE\n*LOOKING* *FOR.*", { y: 1060, size: 108 });
  gsap.set([h4, h5], { autoAlpha: 0 });
  fx.words(tl, h4, tEdit, { stagger: 0.08 });
  fx.words(tl, h5, cue('edit:You#3') - 0.08, { stagger: 0.09 });
  ctx.sfx('thud', cue('edit:looking') - 0.05, { gain: 0.9 });
  lobe2.blink(tl, cue('edit:for') + 0.3);

  // ---------------------------------------------------------- loop back to frame 0
  for (const n of [h4, h5, lobe2]) fx.out(tl, n, tLoop - 0.1);
  tl.set(box, { x: BX, y: BY, scale: 0.6 }, tLoop - 0.05);
  tl.to(box, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tLoop);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 262, duration: 0.3 }, tLoop + 0.2);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
}

function rings(svgRoot, points, { color = C.sun, width = 7 } = {}) {
  return points.map(([x, y]) => { const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: color, 'stroke-width': width, opacity: 0 }); svgRoot.appendChild(c); return c; });
}
