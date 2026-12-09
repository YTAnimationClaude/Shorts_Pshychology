// The goldfish attention span myth. Format "myth-or-real". No references on screen (sources in sources.md).
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook     frame 0: headline "YOUR ATTENTION SPAN IS SHORTER THAN A GOLDFISH'S?"; a stopwatch (left) and a goldfish bowl
//             (right), the fish swimming, the stopwatch hand sweeping.
//  2 rest     "YOU 8 SEC" under the stopwatch, "GOLDFISH 9 SEC" under the bowl, popping on each number.
//  3 guess    headline "REAL OR MYTH?", a countdown ring fills during the 1 s think hold.
//  4 origin   stopwatch and bowl out; kicker "WHERE IT CAME FROM"; a report card with "8 SEC".
//  5 trace    an arrow down to a website card with the same "8 SEC"; another arrow to an empty dashed box "NO STUDY".
//  6 verdict  MYTH stamp; Lobe arrives bottom-left and looks at it.
//  7 nospan   a big "8 SEC" struck through in coral on "single"; on "focus" two rows appear: a list icon and a book icon.
//  8 task     the list's focus bar stops short and turns coral ("fast"); the book's bar runs long ("longer").
//  9 fish     the bowl returns, centre, larger, with a lever; the fish swims to the lever, presses, a pellet drops.
// 10 hour     a clock top-right with a one-hour wedge in yellow; the hand moves into it; the fish presses again.
// 11 months   a calendar top-left flips its months; the fish presses again; Lobe surprised.
// 12 loop     "Nobody timed you": stopwatch back left with a coral "?"; "nobody timed the fish": bowl back right with a "?";
//             the question marks fade and the frame-0 headline returns.
import { background, headline, label, kicker, fx, canvas, ring, Lobe, arrow, stamp, place, C, svg, clamp, lerp } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'REAL OR *MYTH?*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const SW = { x: 300, y: 740 };   // stopwatch, frame 0
const BW = { x: 760, y: 740 };   // bowl, frame 0

function box(parent, w, h, x, y) {                 // an SVG centred on (x, y) with its origin in the middle
  const s = svg('svg', { width: w, height: h, viewBox: `${-w / 2} ${-h / 2} ${w} ${h}` });
  s.style.overflow = 'visible';
  parent.appendChild(s); place(s, x, y);
  return s;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.cyan, glowB: '#5468FF' });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- the stopwatch
  const sw = box(L, 360, 420, SW.x, SW.y);
  sw.appendChild(svg('rect', { x: -50, y: -222, width: 100, height: 30, rx: 15, fill: C.paper }));
  sw.appendChild(svg('rect', { x: -20, y: -200, width: 40, height: 50, rx: 8, fill: C.paper }));
  sw.appendChild(svg('rect', { x: -16, y: -14, width: 32, height: 46, rx: 8, fill: C.paper, transform: 'rotate(45) translate(0 -160)' }));
  sw.appendChild(svg('circle', { cx: 0, cy: 0, r: 150, fill: C.paper }));
  sw.appendChild(svg('circle', { cx: 0, cy: 0, r: 124, fill: C.ink2 }));
  for (let i = 0; i < 12; i++) sw.appendChild(svg('rect', { x: -4, y: -116, width: 8, height: i % 3 ? 14 : 24, rx: 4, fill: i % 3 ? C.mute : C.paper, transform: `rotate(${i * 30})` }));
  const hand = svg('g', {}, [svg('line', { x1: 0, y1: 16, x2: 0, y2: -100, stroke: C.coral, 'stroke-width': 10, 'stroke-linecap': 'round' }), svg('circle', { cx: 0, cy: 0, r: 15, fill: C.coral })]);
  sw.appendChild(hand);
  const kH = Math.max(1, Math.round(END / 5));
  ctx.onFrame((t) => hand.setAttribute('transform', `rotate(${(360 * kH * t / END).toFixed(2)})`));

  // ---------------------------------------------------------- the bowl, the fish, the lever
  const bowl = box(L, 560, 620, BW.x, BW.y);
  bowl.appendChild(svg('path', { d: 'M-120 -160 A200 200 0 1 0 120 -160 Z', fill: 'rgba(244,241,234,.07)' }));
  bowl.appendChild(svg('path', { d: 'M-167 -110 A200 200 0 1 0 167 -110 Z', fill: 'rgba(61,220,255,.22)' }));
  bowl.appendChild(svg('ellipse', { cx: 0, cy: -110, rx: 167, ry: 14, fill: 'rgba(61,220,255,.32)' }));
  bowl.appendChild(svg('ellipse', { cx: 0, cy: 168, rx: 112, ry: 24, fill: C.line }));
  bowl.appendChild(svg('ellipse', { cx: 0, cy: -160, rx: 124, ry: 14, fill: 'rgba(244,241,234,.16)' }));
  bowl.appendChild(svg('path', { d: 'M-150 -60 A170 170 0 0 0 -120 100', fill: 'none', stroke: 'rgba(244,241,234,.35)', 'stroke-width': 10, 'stroke-linecap': 'round' }));
  // lever: pivot above the rim, knob in the water (hidden until the fish phase)
  const leverArm = svg('g', {}, [
    svg('line', { x1: 140, y1: -250, x2: 118, y2: -40, stroke: C.paper, 'stroke-width': 12, 'stroke-linecap': 'round' }),
    svg('circle', { cx: 118, cy: -40, r: 20, fill: C.coral }),
  ]);
  const lever = svg('g', {}, [svg('rect', { x: 100, y: -272, width: 80, height: 26, rx: 10, fill: C.mute }), leverArm]);
  bowl.appendChild(lever);
  const pellet = svg('circle', { cx: 60, cy: -240, r: 11, fill: C.sun, opacity: 0 });
  bowl.appendChild(pellet);
  const fish = svg('g', {}, [
    svg('path', { d: 'M-34 0 L-82 -32 L-72 0 L-82 32 Z', fill: C.coral }),
    svg('path', { d: 'M-6 -24 L14 -46 L24 -22 Z', fill: C.coral }),
    svg('ellipse', { cx: 0, cy: 0, rx: 50, ry: 30, fill: C.sun }),
    svg('circle', { cx: 26, cy: -7, r: 6, fill: C.ink }),
  ]);
  bowl.appendChild(fish);
  gsap.set(lever, { autoAlpha: 0 });

  const PRESS = [cue('fish:lever') - 0.3, cue('hour:hour') - 0.35, cue('months:remember') - 0.2];
  const kF = Math.max(1, Math.round(END / 6));
  ctx.onFrame((t) => {
    const ph = 2 * Math.PI * kF * t / END;
    let x = 92 * Math.sin(ph), y = 40 + 16 * Math.sin(2 * ph), face = clamp(Math.cos(ph) * 4, -1, 1);
    let w = 0, push = 0, drop = -1;
    for (const e of PRESS) {
      w = Math.max(w, smooth((t - e + 0.6) / 0.5) * (1 - smooth((t - e - 1.2) / 0.5)));
      const d = t - e;
      if (d > 0 && d < 0.5) push = Math.max(push, Math.sin((d / 0.5) * Math.PI));
      if (d > 0.2 && d < 1.2) drop = d - 0.2;
    }
    x = lerp(x, 44 + 14 * push, w); y = lerp(y, -36, w); face = lerp(face, 1, w);
    fish.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(face || 0.02).toFixed(3)} 1)`);
    leverArm.setAttribute('transform', `rotate(${(-7 * push).toFixed(2)} 140 -250)`);
    if (drop >= 0) {
      const p = clamp(drop / 0.55);
      pellet.setAttribute('cy', (-240 + 170 * p * p).toFixed(1));
      pellet.setAttribute('opacity', (drop < 0.85 ? 1 : 1 - (drop - 0.85) / 0.15).toFixed(2));
    } else pellet.setAttribute('opacity', 0);
  });

  // ---------------------------------------------------------- 1 hook (frame 0)
  const H1Y = 262;
  const h1 = headline(L, "YOUR ATTENTION SPAN IS\nSHORTER THAN A *GOLDFISH'S?*", { y: H1Y, size: 84 });
  fx.pulse(tl, bowl, cue("hook:goldfish's") - 0.05, { scale: 1.05 });
  ctx.sfx('pop', cue("hook:goldfish's") - 0.05, { gain: 0.45 });

  // ---------------------------------------------------------- 2 eight for you, nine for the fish
  const youL = label(L, 'YOU', { x: SW.x, y: 975, size: 34, color: C.mute, cls: 't-mono' });
  const youN = label(L, '8 SEC', { x: SW.x, y: 1050, size: 96, color: C.coral, cls: 't-display' });
  const fishL = label(L, 'GOLDFISH', { x: BW.x, y: 975, size: 34, color: C.mute, cls: 't-mono' });
  const fishN = label(L, '9 SEC', { x: BW.x, y: 1050, size: 96, color: C.sun, cls: 't-display' });
  const tE = cue('rest:Eight') - 0.08, tN = cue('rest:Nine') - 0.08;
  fx.in(tl, youL, tE); fx.in(tl, youN, tE + 0.05); fx.pulse(tl, sw, tE, { scale: 1.05 });
  fx.in(tl, fishL, tN); fx.in(tl, fishN, tN + 0.05);
  ctx.sfx('pop', tE, { gain: 0.55 });
  ctx.sfx('pop', tN, { gain: 0.55, pitch: 2 });

  // ---------------------------------------------------------- 3 real or myth?
  const tG = cue('guess');
  for (const n of [h1, youL, youN, fishL, fishN]) fx.out(tl, n, tG - 0.2);
  const h2 = headline(L, 'REAL OR *MYTH?*', { y: H1Y, size: 112 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tG - 0.06, { stagger: 0.12 });
  ctx.sfx('whoosh', tG - 0.1, { gain: 0.6 });
  const cd = box(L, 200, 200, 540, 1080);
  const cdr = ring(cd, 0, 0, 62, { width: 12 });
  const qm = label(L, '?', { x: 540, y: 1084, size: 84, color: C.sun, cls: 't-display' });
  fx.in(tl, cd, tG + 0.1); fx.in(tl, qm, tG + 0.1);
  const tTh0 = cue('think'), tTh1 = cue('think.end');
  ctx.onFrame((t) => cdr.set((t - tTh0) / (tTh1 - tTh0)));
  ctx.sfx('rise', tTh0, { gain: 0.45 });

  // ---------------------------------------------------------- 4 origin: a marketing report
  const tO = cue('origin');
  for (const n of [h2, cd, qm, sw, bowl]) fx.out(tl, n, tO - 0.22);
  ctx.sfx('swish', tO - 0.2, { gain: 0.6 });
  const k1 = kicker(L, 'WHERE IT CAME FROM', { y: 330 });
  fx.in(tl, k1, tO);
  // report card
  const rep = box(L, 560, 240, 540, 540);
  rep.appendChild(svg('rect', { x: -260, y: -105, width: 520, height: 210, rx: 28, fill: C.ink3 }));
  rep.appendChild(svg('rect', { x: -260, y: -105, width: 520, height: 44, rx: 22, fill: C.line }));
  rep.appendChild(svg('rect', { x: -260, y: -83, width: 520, height: 22, fill: C.line }));
  [[-205, 40], [-160, 70], [-115, 25]].forEach(([x, hh]) => rep.appendChild(svg('rect', { x, y: 80 - hh * 1.4, width: 30, height: hh * 1.4, rx: 6, fill: C.cyan })));
  const repT = label(L, 'REPORT', { x: 540, y: 457, size: 28, color: C.paper, cls: 't-mono' });
  const repN = label(L, '8 SEC', { x: 620, y: 560, size: 104, color: C.coral, cls: 't-display' });
  const tRep = cue('origin:marketing') - 0.15;
  fx.in(tl, rep, tRep); fx.in(tl, repT, tRep + 0.05); fx.in(tl, repN, tRep + 0.12);
  ctx.sfx('pop', tRep, { gain: 0.6 });

  // ---------------------------------------------------------- 5 trace: a website, then nothing
  const a1 = arrow(over, 540, 662, 540, 740, { color: C.cyan, bend: 0 });
  const a2 = arrow(over, 540, 962, 540, 1030, { color: C.cyan, bend: 0 });
  gsap.set([a1.head, a2.head], { autoAlpha: 0 });
  const web = box(L, 560, 220, 540, 850);
  web.appendChild(svg('rect', { x: -260, y: -95, width: 520, height: 190, rx: 24, fill: C.ink3 }));
  web.appendChild(svg('rect', { x: -260, y: -95, width: 520, height: 44, rx: 22, fill: C.line }));
  web.appendChild(svg('rect', { x: -260, y: -73, width: 520, height: 22, fill: C.line }));
  [[-228, C.coral], [-200, C.sun], [-172, C.mint]].forEach(([cx, fill]) => web.appendChild(svg('circle', { cx, cy: -73, r: 9, fill })));
  const webT = label(L, 'WEBSITE', { x: 560, y: 777, size: 28, color: C.paper, cls: 't-mono' });
  const webN = label(L, '8 SEC', { x: 540, y: 875, size: 104, color: C.coral, cls: 't-display' });
  const tWeb = cue('trace:website') - 0.25;
  fx.draw(tl, a1.path, tWeb - 0.25, 0.3); tl.to(a1.head, { autoAlpha: 1, duration: 0.1 }, tWeb + 0.02);
  fx.in(tl, web, tWeb); fx.in(tl, webT, tWeb + 0.05); fx.in(tl, webN, tWeb + 0.12);
  ctx.sfx('swish', tWeb - 0.25, { gain: 0.45 });
  ctx.sfx('pop', tWeb + 0.05, { gain: 0.55, pitch: 2 });
  const empty = box(L, 460, 160, 540, 1112);
  empty.appendChild(svg('rect', { x: -210, y: -62, width: 420, height: 124, rx: 22, fill: 'rgba(255,90,78,.08)', stroke: C.coral, 'stroke-width': 6, 'stroke-dasharray': '18 14' }));
  const emptyT = label(L, 'NO STUDY', { x: 540, y: 1116, size: 72, color: C.coral, cls: 't-display' });
  const tNo = cue('trace:no') - 0.3;
  fx.draw(tl, a2.path, tNo - 0.2, 0.25); tl.to(a2.head, { autoAlpha: 1, duration: 0.1 }, tNo + 0.02);
  fx.in(tl, empty, tNo); fx.in(tl, emptyT, tNo + 0.15);
  ctx.sfx('thud', tNo + 0.15, { gain: 0.6 });

  // ---------------------------------------------------------- 6 verdict: myth
  const tV = cue('verdict');
  for (const n of [k1, rep, repT, repN, web, webT, webN, empty, emptyT, a1, a2]) fx.out(tl, n, tV - 0.22);
  const st = stamp(L, 'MYTH', { y: 640, size: 190 });
  fx.stamp(tl, st, cue('verdict:myth') - 0.12);
  ctx.sfx('thud', cue('verdict:myth') - 0.02, { gain: 1 });
  const lobe = Lobe(L, { x: 165, y: 1065, size: 180 });
  lobe.idle(ctx, { amp: 6 });
  fx.in(tl, lobe, tV - 0.05);
  lobe.lookTo(tl, tV + 0.1, 1, -1, 0.3);
  lobe.surprise(tl, cue('verdict:myth'), 0.5);

  // ---------------------------------------------------------- 7 no single span
  const tS = cue('nospan');
  fx.out(tl, st, tS - 0.2);
  const big = label(L, '8 SEC', { x: 540, y: 560, size: 230, color: C.paper, cls: 't-display' });
  fx.in(tl, big, tS - 0.05);
  ctx.sfx('pop', tS - 0.05, { gain: 0.5 });
  const strike = svg('line', { x1: 250, y1: 590, x2: 830, y2: 530, stroke: C.coral, 'stroke-width': 24, 'stroke-linecap': 'round' });
  over.appendChild(strike);
  fx.draw(tl, strike, cue('nospan:single') - 0.1, 0.3);
  ctx.sfx('swish', cue('nospan:single') - 0.1, { gain: 0.6 });
  lobe.lookTo(tl, tS, 1, -0.8, 0.3);

  // the two tasks: a list (attention runs out fast) and a story (it holds)
  const tF = cue('nospan:focus') - 0.15;
  tl.to([big, strike], { autoAlpha: 0, duration: 0.22, ease: 'power2.in' }, tF - 0.2);
  const ROWS = [600, 860];
  const icList = box(L, 140, 170, 175, ROWS[0]);
  icList.appendChild(svg('rect', { x: -55, y: -72, width: 110, height: 144, rx: 14, fill: C.paper }));
  icList.appendChild(svg('rect', { x: -26, y: -84, width: 52, height: 24, rx: 8, fill: C.mute }));
  for (let i = 0; i < 4; i++) icList.appendChild(svg('rect', { x: -34, y: -36 + i * 26, width: i % 2 ? 50 : 68, height: 10, rx: 5, fill: C.ink3 }));
  const icBook = box(L, 180, 150, 175, ROWS[1]);
  icBook.appendChild(svg('path', { d: 'M0 -46 C-30 -62 -62 -62 -82 -54 L-82 56 C-62 48 -30 48 0 62 Z', fill: C.paper }));
  icBook.appendChild(svg('path', { d: 'M0 -46 C30 -62 62 -62 82 -54 L82 56 C62 48 30 48 0 62 Z', fill: '#DCD8CF' }));
  for (let i = 0; i < 3; i++) icBook.appendChild(svg('rect', { x: -66, y: -30 + i * 22, width: 50, height: 8, rx: 4, fill: C.ink3 }));
  const BX0 = 290, BX1 = 990;
  const tracks = ROWS.map((y) => { const r = svg('rect', { x: BX0, y: y - 22, width: BX1 - BX0, height: 44, rx: 22, fill: 'rgba(244,241,234,.12)' }); over.appendChild(r); return r; });
  const fills = ROWS.map((y) => { const r = svg('rect', { x: BX0, y: y - 22, width: 44, height: 44, rx: 22, fill: C.sun }); over.appendChild(r); return r; });
  const focusK = label(L, 'FOCUS', { x: 640, y: 450, size: 40, color: C.cyan, cls: 't-mono' });
  for (const n of [icList, icBook, ...tracks, ...fills]) gsap.set(n, { autoAlpha: 0 });
  fx.in(tl, icList, tF); fx.in(tl, icBook, tF + 0.1); fx.in(tl, focusK, tF + 0.15);
  tl.to([...tracks, ...fills], { autoAlpha: 1, duration: 0.25 }, tF + 0.1);
  ctx.sfx('pop', tF, { gain: 0.5 });

  // ---------------------------------------------------------- 8 the list loses you, the story holds you
  const tT = cue('task');
  const g1 = { w: 44 }, g2 = { w: 44 };
  const tFast = cue('task:fast');
  tl.to(g1, { w: 170, duration: Math.max(0.3, tFast - tT), ease: 'power1.out', onUpdate: () => fills[0].setAttribute('width', g1.w.toFixed(1)) }, tT);
  tl.to(fills[0], { attr: { fill: C.coral }, duration: 0.15 }, tFast - 0.05);
  ctx.sfx('drop', tFast - 0.05, { gain: 0.5 });
  const tSt = cue('task:story') - 0.2, tLg = cue('task:longer.end');
  tl.to(g2, { w: BX1 - BX0, duration: Math.max(0.6, tLg - tSt), ease: 'power1.inOut', onUpdate: () => fills[1].setAttribute('width', g2.w.toFixed(1)) }, tSt);
  ctx.sfx('rise', tSt, { gain: 0.45 });
  ctx.sfx('ding', tLg - 0.1, { gain: 0.5 });
  lobe.lookTo(tl, tT, 1, -0.9, 0.3);
  lobe.lookTo(tl, tSt, 1, -0.3, 0.3);

  // ---------------------------------------------------------- 9 the goldfish and the lever
  const tFi = cue('fish');
  for (const n of [icList, icBook, focusK, ...tracks, ...fills]) fx.out(tl, n, tFi - 0.22);
  tl.set(lever, { autoAlpha: 1 }, tFi - 0.15);
  tl.fromTo(bowl, { autoAlpha: 0, x: 560, y: 735, scale: 1.0 }, { autoAlpha: 1, x: 560, y: 735, scale: 1.18, duration: 0.4, ease: ctx.EASE.in, immediateRender: false }, tFi - 0.15);
  ctx.sfx('whoosh', tFi - 0.15, { gain: 0.6 });
  ctx.sfx('pop', PRESS[0] + 0.05, { gain: 0.5 });
  ctx.sfx('drop', PRESS[0] + 0.3, { gain: 0.5 });
  lobe.lookTo(tl, tFi, 1, -0.5, 0.3);

  // ---------------------------------------------------------- 10 at one set hour
  const tHr = cue('hour');
  const clk = box(L, 220, 220, 880, 395);
  clk.appendChild(svg('circle', { cx: 0, cy: 0, r: 92, fill: C.paper }));
  clk.appendChild(svg('circle', { cx: 0, cy: 0, r: 80, fill: C.ink2 }));
  const wa = (a) => [Math.sin(a * Math.PI / 180) * 74, -Math.cos(a * Math.PI / 180) * 74];
  const [w1x, w1y] = wa(60), [w2x, w2y] = wa(90);
  clk.appendChild(svg('path', { d: `M0 0 L${w1x.toFixed(1)} ${w1y.toFixed(1)} A74 74 0 0 1 ${w2x.toFixed(1)} ${w2y.toFixed(1)} Z`, fill: C.sun }));
  for (let i = 0; i < 12; i++) clk.appendChild(svg('rect', { x: -3, y: -76, width: 6, height: 12, rx: 3, fill: C.mute, transform: `rotate(${i * 30})` }));
  const chand = svg('g', {}, [svg('line', { x1: 0, y1: 0, x2: 0, y2: -62, stroke: C.coral, 'stroke-width': 9, 'stroke-linecap': 'round' }), svg('circle', { cx: 0, cy: 0, r: 10, fill: C.coral })]);
  clk.appendChild(chand);
  const ca = { a: -40 };
  const setCh = () => chand.setAttribute('transform', `rotate(${ca.a.toFixed(2)})`);
  setCh();
  fx.in(tl, clk, tHr - 0.15);
  ctx.sfx('pop', tHr - 0.15, { gain: 0.5, pitch: 3 });
  tl.to(ca, { a: 75, duration: 0.7, ease: 'power2.inOut', onUpdate: setCh }, tHr);
  fx.pulse(tl, clk, cue('hour:hour') - 0.05, { scale: 1.1 });
  ctx.sfx('ding', cue('hour:hour') - 0.05, { gain: 0.5 });
  lobe.lookTo(tl, tHr, 1, -1, 0.3);

  // ---------------------------------------------------------- 11 and remember it for months
  const tM = cue('months');
  const cal = box(L, 200, 210, 200, 395);
  cal.appendChild(svg('rect', { x: -80, y: -80, width: 160, height: 170, rx: 18, fill: C.paper }));
  cal.appendChild(svg('rect', { x: -80, y: -80, width: 160, height: 48, rx: 18, fill: C.coral }));
  cal.appendChild(svg('rect', { x: -80, y: -50, width: 160, height: 18, fill: C.coral }));
  [-40, 40].forEach((x) => cal.appendChild(svg('rect', { x: x - 6, y: -96, width: 12, height: 32, rx: 6, fill: C.mute })));
  const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY'];
  const calT = label(L, MON[0], { x: 200, y: 428, size: 66, color: C.ink, cls: 't-display' });
  fx.in(tl, cal, tM - 0.15); fx.in(tl, calT, tM - 0.1);
  ctx.sfx('pop', tM - 0.15, { gain: 0.5, pitch: -2 });
  const tC0 = cue('months:remember'), tC1 = cue('months:months.end');
  ctx.onFrame((t) => { const i = Math.min(MON.length - 1, Math.max(0, Math.floor(((t - tC0) / Math.max(0.4, tC1 - tC0)) * MON.length))); if (calT.textContent !== MON[i]) calT.textContent = MON[i]; });
  ctx.sfx('shimmer', tC0, { gain: 0.45 });
  ctx.sfx('drop', PRESS[2] + 0.3, { gain: 0.5 });
  lobe.lookTo(tl, tM, -0.2, -1, 0.3);
  lobe.surprise(tl, cue('months:months') - 0.05, 0.4);

  // ---------------------------------------------------------- 12 loop: nobody timed you, nobody timed the fish
  const tL = cue('loop');
  for (const n of [clk, cal, calT]) fx.out(tl, n, tL - 0.2);
  fx.out(tl, lobe, tL - 0.1);
  tl.to(bowl, { x: BW.x, y: BW.y, scale: 1, duration: 0.45, ease: 'power3.inOut' }, tL - 0.2);
  tl.set(lever, { autoAlpha: 0 }, tL - 0.2);
  ctx.sfx('swish', tL - 0.2, { gain: 0.5 });
  const tYou = cue('loop:you') - 0.25;
  tl.fromTo(sw, { autoAlpha: 0, x: SW.x, y: SW.y, scale: 0.7 }, { autoAlpha: 1, x: SW.x, y: SW.y, scale: 1, duration: 0.38, ease: ctx.EASE.in, immediateRender: false }, tYou);
  ctx.sfx('pop', tYou, { gain: 0.5 });
  const q1 = label(L, '?', { x: SW.x, y: SW.y + 6, size: 200, color: C.coral, cls: 't-display' });
  const q2 = label(L, '?', { x: BW.x, y: BW.y - 10, size: 200, color: C.coral, cls: 't-display' });
  fx.in(tl, q1, cue('loop:timed') - 0.05);
  fx.in(tl, q2, cue('loop:timed#2') - 0.05);
  ctx.sfx('thud', cue('loop:timed') - 0.05, { gain: 0.55 });
  ctx.sfx('thud', cue('loop:timed#2') - 0.05, { gain: 0.55, pitch: 2 });
  tl.to([q1, q2], { autoAlpha: 0, duration: 0.3, ease: 'power2.in' }, END - 0.75);
  tl.set(h1, { y: H1Y, scale: 0.9 }, END - 0.6);
  tl.to(h1, { autoAlpha: 1, scale: 1, duration: 0.35, ease: ctx.EASE.in }, END - 0.55);
}
