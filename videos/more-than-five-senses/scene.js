// The five-senses myth. Format "myth-or-real".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook     frame 0: headline "YOUR BRAIN SUPPOSEDLY RUNS / ON JUST FIVE SENSES"; the school chart: five icon tiles
//             in a row (eye, ear, nose, mouth, hand) with SIGHT ... TOUCH; Lobe bottom-left looking up at them.
//  2 list     each tile pulses and its label turns sun on its word.
//  3 guess    headline "REAL OR MYTH?"; countdown ring with "?" during the 1 s think hold.
//  4 test     the chart leaves; a big eye tile (top) shuts on "eyes", Lobe shuts its eyes too; a big nose tile and a hand
//             tile appear; a dotted path waits between them.
//  5 doit     (silent hold) the hand travels along the dotted arc to the nose, dots light up behind it.
//  6 found    rings on the contact point, ding; Lobe opens its eyes.
//  7 which    the five tiles come back in their row; a big sun "?" above them; pulse on "five".
//  8 verdict  tiles dim; MYTH stamp over them (captions off); Lobe widens.
//  9 origin   headline "A LIST OVER / 2,000 YEARS OLD" (captions off); a scroll frame drawn around the row.
// 10 muscles  the old five shrink into a header row; the new chart grows: BODY POSITION (a jointed limb).
// 11 thats    rings + ding on the BODY POSITION tile; a tiny nose and hand pop beside it.
// 12 balance  BALANCE (a level whose bubble rocks).
// 13 inside   INSIDE SIGNALS (a beating heart).
// 14 heat     TEMPERATURE (thermometer) and PAIN (bolt).
// 15 count    "20+" counts up under the new chart.
// 16 loop     headline "FIVE WAS ONLY / WHERE THE COUNTING STARTED" (captions off), then back to frame 0.
import { background, headline, label, fx, canvas, ring, Lobe, stamp, bigNumber, place, C, svg, clamp, lerp } from '/engine/js/kit.js';

export const tail = 0.45;
export const thumbAt = 0;
export const thumb = { line: 'HOW MANY SENSES\nDO YOU *REALLY* HAVE?' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };

function box(parent, w, h, x, y) {                 // an SVG centred on (x, y) with its origin in the middle
  const s = svg('svg', { width: w, height: h, viewBox: `${-w / 2} ${-h / 2} ${w} ${h}` });
  s.style.overflow = 'visible';
  parent.appendChild(s); place(s, x, y);
  return s;
}

// ------------------------------------------------------------------ icons (local -50..50)
const ICON = {
  eye: (c) => svg('g', {}, [
    svg('path', { d: 'M-50 0 Q0 -44 50 0 Q0 44 -50 0 Z', fill: c }),
    svg('circle', { cx: 0, cy: 0, r: 19, fill: C.ink }),
    svg('circle', { cx: 6, cy: -6, r: 6, fill: c }),
  ]),
  eyeShut: (c) => svg('g', { fill: 'none', stroke: c, 'stroke-width': 9, 'stroke-linecap': 'round' }, [
    svg('path', { d: 'M-46 -6 Q0 30 46 -6' }),
    svg('path', { d: 'M-26 12 L-34 28' }), svg('path', { d: 'M0 18 L0 35' }), svg('path', { d: 'M26 12 L34 28' }),
  ]),
  ear: (c) => svg('g', { fill: 'none', stroke: c, 'stroke-linecap': 'round' }, [
    svg('path', { d: 'M-20 26 C-32 6 -34 -20 -14 -38 C4 -54 38 -44 36 -12 C35 8 20 14 16 28 C12 42 -2 50 -14 42', 'stroke-width': 11 }),
    svg('path', { d: 'M-4 -14 C0 -28 22 -26 20 -10 C18 0 8 2 8 12', 'stroke-width': 8 }),
  ]),
  nose: (c) => svg('g', {}, [
    svg('path', { d: 'M0 -46 C10 -20 30 10 34 24 C36 36 24 42 14 38 C8 44 -8 44 -14 38 C-24 42 -36 36 -34 24 C-30 10 -10 -20 0 -46 Z', fill: c }),
    svg('ellipse', { cx: -12, cy: 30, rx: 6, ry: 4, fill: C.ink }),
    svg('ellipse', { cx: 12, cy: 30, rx: 6, ry: 4, fill: C.ink }),
  ]),
  mouth: (c) => svg('g', {}, [
    svg('path', { d: 'M-46 -14 Q0 -28 46 -14 Q42 38 0 40 Q-42 38 -46 -14 Z', fill: c }),
    svg('path', { d: 'M-34 -6 Q0 -14 34 -6 Q30 28 0 30 Q-30 28 -34 -6 Z', fill: C.ink }),
    svg('ellipse', { cx: 0, cy: 20, rx: 20, ry: 10, fill: C.coral }),
  ]),
  hand: (c) => svg('g', { fill: c }, [
    svg('rect', { x: -30, y: -8, width: 58, height: 52, rx: 16 }),
    svg('rect', { x: -30, y: -50, width: 13, height: 52, rx: 6.5 }),
    svg('rect', { x: -15, y: -58, width: 13, height: 60, rx: 6.5 }),
    svg('rect', { x: 0, y: -54, width: 13, height: 56, rx: 6.5 }),
    svg('rect', { x: 15, y: -44, width: 13, height: 46, rx: 6.5 }),
    svg('rect', { x: 18, y: -4, width: 14, height: 42, rx: 7, transform: 'rotate(-38 25 30)' }),
  ]),
  limb: (c) => svg('g', {}, [
    svg('polyline', { points: '-40,40 -4,-4 42,-26', fill: 'none', stroke: c, 'stroke-width': 17, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
    svg('circle', { cx: -40, cy: 40, r: 11, fill: C.ink, stroke: c, 'stroke-width': 6 }),
    svg('circle', { cx: -4, cy: -4, r: 12, fill: C.ink, stroke: c, 'stroke-width': 6 }),
    svg('circle', { cx: 42, cy: -26, r: 11, fill: c }),
  ]),
  level: (c) => {
    const bub = svg('circle', { cx: 0, cy: 0, r: 10, fill: c });
    const g = svg('g', {}, [
      svg('rect', { x: -50, y: -17, width: 100, height: 34, rx: 17, fill: 'none', stroke: c, 'stroke-width': 8 }),
      svg('line', { x1: -15, y1: -11, x2: -15, y2: 11, stroke: c, 'stroke-width': 4 }),
      svg('line', { x1: 15, y1: -11, x2: 15, y2: 11, stroke: c, 'stroke-width': 4 }),
      bub,
    ]);
    g.bub = bub; return g;
  },
  heart: (c) => {
    const p = svg('path', { d: 'M0 40 C-52 6 -48 -36 -19 -38 C-6 -39 0 -28 0 -22 C0 -28 6 -39 19 -38 C48 -36 52 6 0 40 Z', fill: c });
    const g = svg('g', {}, [p]); g.beat = p; return g;
  },
  thermo: (c) => svg('g', {}, [
    svg('rect', { x: -11, y: -48, width: 22, height: 74, rx: 11, fill: 'none', stroke: c, 'stroke-width': 7 }),
    svg('circle', { cx: 0, cy: 34, r: 17, fill: c }),
    svg('rect', { x: -4, y: -14, width: 8, height: 44, fill: c }),
    svg('line', { x1: 18, y1: -30, x2: 30, y2: -30, stroke: c, 'stroke-width': 5, 'stroke-linecap': 'round' }),
    svg('line', { x1: 18, y1: -14, x2: 30, y2: -14, stroke: c, 'stroke-width': 5, 'stroke-linecap': 'round' }),
  ]),
  bolt: (c) => svg('g', {}, [svg('path', { d: 'M10 -50 L-28 6 L-3 6 L-14 50 L28 -10 L3 -10 Z', fill: c })]),
};

// a round tile with one icon; size = diameter in px
function tile(parent, kind, x, y, size, col = C.paper) {
  const s = box(parent, size, size, x, y);
  const k = size / 150;
  const g = svg('g', { transform: `scale(${k})` });
  g.appendChild(svg('circle', { cx: 0, cy: 0, r: 72, fill: C.ink3, stroke: C.line, 'stroke-width': 5 }));
  const icon = ICON[kind](col);
  g.appendChild(icon);
  s.appendChild(g); s.icon = icon; s.g = g;
  return s;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- 1 hook (frame 0): the school chart
  const ROW_Y = 640, LAB_Y = 765;
  const XS = [160, 350, 540, 730, 920];
  const FIVE = [['eye', 'SIGHT', 'Sight'], ['ear', 'HEARING', 'hearing'], ['nose', 'SMELL', 'smell'], ['mouth', 'TASTE', 'taste'], ['hand', 'TOUCH', 'touch']];
  const tiles = FIVE.map(([k], i) => tile(L, k, XS[i], ROW_Y, 170));
  const labs = FIVE.map(([, w], i) => label(L, w, { x: XS[i], y: LAB_Y, size: 40, color: C.mute, cls: 't-display' }));
  const h1 = headline(L, 'YOUR BRAIN SUPPOSEDLY RUNS\nON JUST *FIVE* SENSES', { y: 250, size: 76, width: 980 });
  const lobe = Lobe(L, { x: 190, y: 1080, size: 180 });
  lobe.idle(ctx, { amp: 5 });
  lobe.look(0.5, -1);

  // ---------------------------------------------------------- 2 list: each sense on its word
  FIVE.forEach(([, , word], i) => {
    const t = cue(`list:${word}`) - 0.08;
    fx.pulse(tl, tiles[i], t, { scale: 1.12 });
    tl.to(labs[i], { color: C.sun, duration: 0.15 }, t);
  });
  ctx.sfx('pop', cue('list:Sight') - 0.08, { gain: 0.45 });
  ctx.sfx('pop', cue('list:touch') - 0.08, { gain: 0.45, pitch: 3 });
  [0, 1, 2, 3, 4].forEach((i) => lobe.lookTo(tl, cue(`list:${FIVE[i][2]}`) - 0.1, -0.2 + i * 0.3, -1, 0.15));

  // ---------------------------------------------------------- 3 real or myth?
  const tG = cue('guess');
  fx.out(tl, h1, tG - 0.2);
  tl.to(labs, { color: C.mute, duration: 0.2 }, tG - 0.2);
  const h2 = headline(L, 'REAL OR *MYTH?*', { y: 250, size: 112 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tG - 0.06, { stagger: 0.12 });
  ctx.sfx('whoosh', tG - 0.1, { gain: 0.6 });
  const cd = box(L, 200, 200, 540, 1000);
  const cdr = ring(cd, 0, 0, 62, { width: 12 });
  const qm = label(L, '?', { x: 540, y: 1004, size: 84, color: C.sun, cls: 't-display' });
  fx.in(tl, cd, tG + 0.1); fx.in(tl, qm, tG + 0.1);
  const tTh0 = cue('think'), tTh1 = cue('think.end');
  ctx.onFrame((t) => cdr.set((t - tTh0) / (tTh1 - tTh0)));
  ctx.sfx('rise', tTh0, { gain: 0.45 });
  lobe.lookTo(tl, tG + 0.1, 1, -0.3, 0.25);

  // ---------------------------------------------------------- 4 test: eyes shut, nose, hand
  const tT = cue('test');
  for (const n of [h2, cd, qm]) fx.out(tl, n, tT - 0.22);
  tiles.forEach((n, i) => fx.out(tl, n, tT - 0.22 + i * 0.03));
  labs.forEach((n, i) => fx.out(tl, n, tT - 0.22 + i * 0.03));
  ctx.sfx('swish', tT - 0.2, { gain: 0.5 });
  const EYE = { x: 540, y: 430 }, NOSE = { x: 380, y: 760 }, H0 = { x: 790, y: 1075 }, H1 = { x: 540, y: 860 }, HC = { x: 800, y: 800 };
  const bigEye = tile(L, 'eye', EYE.x, EYE.y, 200);
  const shut = ICON.eyeShut(C.paper); shut.setAttribute('opacity', 0); bigEye.g.appendChild(shut);
  const bigNose = tile(L, 'nose', NOSE.x, NOSE.y, 260);
  const hand = tile(L, 'hand', H0.x, H0.y, 210);
  fx.in(tl, bigEye, tT - 0.05, { y: 0 });
  const tEyes = cue('test:eyes') - 0.05;
  tl.to(bigEye.icon, { attr: { opacity: 0 }, duration: 0.15 }, tEyes);
  tl.to(shut, { attr: { opacity: 1 }, duration: 0.15 }, tEyes);
  tl.to(lobe.state, { lid: 1, duration: 0.18, onUpdate: lobe.apply }, tEyes);
  ctx.sfx('swish', tEyes, { gain: 0.35, pitch: 4 });
  fx.in(tl, bigNose, cue('test:nose') - 0.15, { y: 0 });
  fx.in(tl, hand, cue('test:touch') - 0.15, { y: 0 });
  ctx.sfx('pop', cue('test:nose') - 0.15, { gain: 0.5 });
  // dotted arc from the hand to the nose
  const bez = (p) => ({ x: (1 - p) * (1 - p) * H0.x + 2 * (1 - p) * p * HC.x + p * p * H1.x, y: (1 - p) * (1 - p) * H0.y + 2 * (1 - p) * p * HC.y + p * p * H1.y });
  const ND = 13;
  const dots = Array.from({ length: ND }, (_, i) => { const q = bez((i + 0.5) / ND); const c = svg('circle', { cx: q.x, cy: q.y - 70, r: 7, fill: C.sun, opacity: 0 }); over.appendChild(c); return { c, p: (i + 0.5) / ND }; });
  // ---------------------------------------------------------- 5 doit: the hand travels
  const tD0 = cue('doit') - 0.05, tD1 = cue('found') - 0.1, tW = cue('which');
  ctx.onFrame((t) => {
    const p = smooth((t - tD0) / (tD1 - tD0));
    const q = bez(p);
    gsap.set(hand, { x: q.x, y: q.y });
    const vis = t > cue('test:touch') && t < tW - 0.2;
    for (const d of dots) {
      const ahead = d.p > p + 0.02;
      d.c.setAttribute('opacity', vis ? (ahead ? 0.35 : 0.95) : 0);
    }
  });
  ctx.sfx('rise', tD0, { gain: 0.35 });

  // ---------------------------------------------------------- 6 found
  const tF = cue('found');
  const hit = canvas(L);
  const rr = [[455, 835]].map(([x, y]) => { const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 8, opacity: 0 }); hit.appendChild(c); return c; });
  fx.rings(tl, rr, tF - 0.12);
  fx.rings(tl, rr, cue('found:dark') - 0.1);
  ctx.sfx('ding', tF - 0.1, { gain: 0.55 });
  fx.pulse(tl, bigNose, tF - 0.1, { scale: 1.06 });
  tl.to(lobe.state, { lid: 0, duration: 0.2, onUpdate: lobe.apply }, cue('found:dark') - 0.05);
  lobe.lookTo(tl, cue('found:dark') - 0.05, 1, -0.6, 0.2);

  // ---------------------------------------------------------- 7 which of the five?
  for (const n of [bigEye, bigNose, hand]) fx.out(tl, n, tW - 0.22);
  ctx.sfx('whoosh', tW - 0.15, { gain: 0.5 });
  // re-entrance without fx.in (fx.in hides the node at build time, and these tiles are frame 0)
  const back = (n, y, at) => tl.fromTo(n, { autoAlpha: 0, scale: 0.7, y: y + 26 }, { autoAlpha: 1, scale: 1, y, duration: 0.3, ease: ctx.EASE.in, immediateRender: false }, at);
  tiles.forEach((n, i) => back(n, ROW_Y, tW - 0.05 + i * 0.06));
  labs.forEach((n, i) => back(n, LAB_Y, tW - 0.05 + i * 0.06));
  const big = label(L, '?', { x: 540, y: 420, size: 230, color: C.sun, cls: 't-display' });
  fx.in(tl, big, cue('which:guided') - 0.15);
  ctx.sfx('pop', cue('which:guided') - 0.15, { gain: 0.5 });
  tiles.forEach((n, i) => fx.pulse(tl, n, cue('which:five') - 0.08 + i * 0.05, { scale: 1.1 }));
  lobe.lookTo(tl, tW, 0.7, -1, 0.25);

  // ---------------------------------------------------------- 8 verdict: myth
  const tV = cue('verdict');
  fx.out(tl, big, tV - 0.2);
  tl.to([...tiles, ...labs], { autoAlpha: 0.25, duration: 0.25 }, tV - 0.1);
  const st = stamp(L, 'MYTH', { y: 660, size: 190 });
  fx.stamp(tl, st, cue('verdict:myth') - 0.12);
  ctx.sfx('thud', cue('verdict:myth') - 0.02, { gain: 1 });
  lobe.surprise(tl, cue('verdict:myth'), 0.5);
  lobe.lookTo(tl, tV, 1, -0.6, 0.2);

  // ---------------------------------------------------------- 9 origin: an ancient list
  const tO = cue('origin');
  fx.out(tl, st, tO - 0.2);
  tl.to([...tiles, ...labs], { autoAlpha: 1, duration: 0.25 }, tO - 0.15);
  const h3 = headline(L, 'A LIST OVER\n*2,000* YEARS OLD', { y: 390, size: 88 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.words(tl, h3, tO - 0.05, { stagger: 0.08 });
  ctx.sfx('swish', tO - 0.1, { gain: 0.5 });
  const scroll = canvas(L);
  const sc = svg('path', { d: 'M110 540 H970 M110 840 H970 M110 540 C60 540 60 600 110 600 M110 840 C60 840 60 780 110 780 M970 540 C1020 540 1020 600 970 600 M970 840 C1020 840 1020 780 970 780', fill: 'none', stroke: C.cyan, 'stroke-width': 7, 'stroke-linecap': 'round', opacity: 0.8 });
  scroll.appendChild(sc);
  fx.draw(tl, sc, cue('origin:list') - 0.1, 0.6);
  ctx.sfx('pop', cue('origin:2000') - 0.1, { gain: 0.45 });

  // ---------------------------------------------------------- 10 muscles: the new chart begins
  const tM = cue('muscles');
  fx.out(tl, h3, tM - 0.22);
  tl.to(scroll, { autoAlpha: 0, duration: 0.2 }, tM - 0.22);
  labs.forEach((n) => fx.out(tl, n, tM - 0.22));
  const TOP_Y = 385, MINI = 0.55;
  tiles.forEach((n, i) => tl.to(n, { y: TOP_Y, scale: MINI, duration: 0.4, ease: 'power3.inOut' }, tM - 0.2 + i * 0.03));
  ctx.sfx('whoosh', tM - 0.2, { gain: 0.5 });
  const NEW = [
    ['limb', 'BODY POSITION', 230, 590, 'muscles:muscles'],
    ['level', 'BALANCE', 540, 590, 'balance:balance'],
    ['heart', 'INSIDE SIGNALS', 850, 590, 'inside:inside'],
    ['thermo', 'TEMPERATURE', 385, 850, 'heat:Heat'],
    ['bolt', 'PAIN', 695, 850, 'heat:pain'],
  ];
  const nt = NEW.map(([k, w, x, y, c]) => {
    const tt = tile(L, k, x, y, 190, C.sun);
    const lb = label(L, w, { x, y: y + 125, size: 40, color: C.cyan, cls: 't-display' });
    const at = cue(c) - 0.15;
    fx.in(tl, tt, at); fx.in(tl, lb, at + 0.12);
    return { tt, lb, at };
  });
  ctx.sfx('pop', nt[0].at, { gain: 0.5 });
  fx.pulse(tl, nt[0].tt, cue('muscles:where') - 0.08, { scale: 1.1 });
  lobe.lookTo(tl, tM, 0.4, -1, 0.25);

  // ---------------------------------------------------------- 11 that's what found your nose
  const tTh = cue('thats');
  const hit2 = canvas(L);
  const rr2 = [[230, 590]].map(([x, y]) => { const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 8, opacity: 0 }); hit2.appendChild(c); return c; });
  fx.rings(tl, rr2, cue('thats:found') - 0.1, { r1: 80, r2: 140 });
  ctx.sfx('ding', cue('thats:found') - 0.1, { gain: 0.5 });
  const mNose = tile(L, 'nose', 330, 470, 80);
  const mHand = tile(L, 'hand', 120, 470, 80);
  gsap.set([mNose, mHand], { autoAlpha: 0 });
  fx.in(tl, mHand, cue('thats:found') - 0.05, { y: 0 });
  fx.in(tl, mNose, cue('thats:nose') - 0.1, { y: 0 });
  fx.out(tl, mNose, cue('balance') - 0.2); fx.out(tl, mHand, cue('balance') - 0.2);
  lobe.blink(tl, tTh + 0.2);

  // ---------------------------------------------------------- 12 balance, 13 inside, 14 heat & pain
  ctx.sfx('pop', nt[1].at, { gain: 0.5, pitch: 2 });
  ctx.sfx('pop', nt[2].at, { gain: 0.5, pitch: 4 });
  ctx.sfx('pop', nt[3].at, { gain: 0.45, pitch: 1 });
  ctx.sfx('pop', nt[4].at, { gain: 0.5, pitch: 5 });
  const tB = nt[1].at, tIn = nt[2].at;
  const bub = nt[1].tt.icon.bub, heart = nt[2].tt.icon.beat;
  ctx.onFrame((t) => {
    const b = t > tB ? Math.sin((t - tB) * 3.2) * 24 * smooth((t - tB) / 0.4) : 0;
    bub.setAttribute('cx', b.toFixed(2));
    const ph = ((t - tIn) * 1.3) % 1;
    const k = t > tIn ? 1 + 0.12 * Math.exp(-ph * 9) : 1;
    heart.setAttribute('transform', `scale(${k.toFixed(3)})`);
  });
  lobe.lookTo(tl, cue('balance'), 0.6, -1, 0.25);
  lobe.lookTo(tl, cue('inside'), 1, -1, 0.25);
  lobe.lookTo(tl, cue('heat'), 0.6, -0.5, 0.25);
  fx.pulse(tl, nt[4].tt, cue('heat:pain') + 0.15, { scale: 1.1 });

  // ---------------------------------------------------------- 15 count: over 20
  const tC = cue('count');
  const num = bigNumber(L, { y: 1105, size: 170, from: 5, to: 20, suffix: '+' });
  fx.in(tl, num, cue('count:count') - 0.25);
  num.count(tl, cue('count:count') - 0.1, 0.8);
  ctx.sfx('rise', cue('count:count') - 0.2, { gain: 0.4 });
  ctx.sfx('thud', cue('count:20') - 0.02, { gain: 0.7 });
  nt.forEach((o, i) => fx.pulse(tl, o.tt, tC + 0.1 + i * 0.08, { scale: 1.06 }));
  lobe.lookTo(tl, tC, 1, 0.2, 0.25);

  // ---------------------------------------------------------- 16 loop
  const tL = cue('loop');
  const h4 = headline(L, 'FIVE WAS ONLY WHERE\nTHE COUNTING *STARTED*', { y: 228, size: 70, width: 980 });
  gsap.set(h4, { autoAlpha: 0 });
  fx.words(tl, h4, tL - 0.05, { stagger: 0.06 });
  ctx.sfx('swish', tL - 0.1, { gain: 0.45 });
  lobe.lookTo(tl, tL, 0.5, -1, 0.25);
  // back to frame 0
  const tR = END - 0.62;
  nt.forEach((o) => { fx.out(tl, o.tt, tR); fx.out(tl, o.lb, tR); });
  fx.out(tl, num, tR); fx.out(tl, h4, tR);
  tiles.forEach((n) => tl.to(n, { y: ROW_Y, scale: 1, duration: 0.35, ease: 'power3.inOut' }, END - 0.5));
  labs.forEach((n) => { tl.set(n, { y: LAB_Y, scale: 0.9, color: C.mute }, END - 0.45); tl.to(n, { autoAlpha: 1, scale: 1, duration: 0.3 }, END - 0.42); });
  tl.set(h1, { y: 250, scale: 0.9 }, END - 0.45);
  tl.to(h1, { autoAlpha: 1, scale: 1, duration: 0.3, ease: ctx.EASE.in }, END - 0.42);
  lobe.lookTo(tl, END - 0.4, 0.5, -1, 0.25);
}
