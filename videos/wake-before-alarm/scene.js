// Waking up just before the alarm (Born et al. 1999; Fries et al. 2009). Format "why-you".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook    frame 0: "YOUR BRAIN CAN WAKE YOU BEFORE YOUR *ALARM*" (captions off), a bedroom: window with moon,
//            bed, Lobe tucked in with eyes WIDE open looking at a bedside clock reading 5:58, alarm row "6:00".
//  2 set     the hook headline goes; the clock jumps back to 10:30 at night, the alarm row pops on "6",
//            Lobe's eyes close, Z's drift up.
//  3 open    the clock races from 10:30 to 5:58; Lobe's eyes snap open on "open"; rings around the clock and
//            a sun label "2 MIN EARLY" on "before".
//  4 why     headline "SO HOW DID YOUR BRAIN *KNOW?*" (captions off); Lobe looks up.
//  5 clock   the room goes; a big 24-hour body-clock dial (sun at the top, moon at the bottom) with a turning
//            hand; label "ABOUT 24 HOURS". Lobe small under it, looking at it.
//  6 rise    the dial goes; a chart (3 AM to 9 AM) with a coral "STRESS HORMONE" curve drawing upward
//            toward morning; kicker "NEAR MORNING".
//  7 study   chart out; kicker "IN ONE STUDY"; 15 sleepers (figures, 5 x 3), each with a small Z; a sun pill
//            "TOLD: WAKE AT 6" on "6".
//  8 other   the pill swaps to a cyan "TOLD: WAKE AT 9".
//  9 result  sleepers out; the chart again with a dashed 6:00 line; the sun curve flat, then climbing from
//            5 AM to 6 AM; a bracket "1 HOUR EARLY" on "early".
// 10 nine    a cyan curve stays flat all the way to 6:00 ("EXPECTING 9"); a coral "!" + "SURPRISE" at 6:00.
// 11 idea    chart out; Lobe big in the middle, asleep, with a thought bubble holding a small clock whose
//            ring counts down to 6:00; kicker "ONE LEADING IDEA".
// 12 ready   a "READY" meter beside Lobe fills from coral to sun; Lobe's eyes start to open.
// 13 line    headline "YOUR BRAIN SETS ITS *OWN* *ALARM*" (captions off); the bubble clock rings (shake + ding).
// 14 loop    back to the bedroom: clock 5:58, Lobe in bed, eyes wide open; the hook headline returns.
import { background, headline, label, kicker, fx, canvas, Lobe, place, rings, figure, C, svg, clamp, lerp } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'YOUR BRAIN HAS\nITS OWN *ALARM*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const BLUE = '#5468FF', NAVY = '#3A4680';
const BED = { x: 400, y: 930 }, LB = { x: 240, y: 818 };
const CLK = { x: 850, y: 790 }, WIN = { x: 190, y: 565 };

function box(parent, w, h, x, y) {      // an SVG centred on (x, y) with its origin in the middle
  const s = svg('svg', { width: w, height: h, viewBox: `${-w / 2} ${-h / 2} ${w} ${h}` });
  s.style.overflow = 'visible';
  parent.appendChild(s); place(s, x, y);
  return s;
}

function keyed(keys, t) {               // piecewise-linear value from [[t, v], ...]
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1] = keys[i], [t0, v0] = keys[i - 1];
    if (t <= t1) return t1 === t0 ? v1 : lerp(v0, v1, (t - t0) / (t1 - t0));
  }
  return keys[keys.length - 1][1];
}

const fmt = (m) => { m = ((Math.round(m) % 1440) + 1440) % 1440; const h = Math.floor(m / 60), mm = m % 60; return `${((h + 11) % 12) + 1}:${String(mm).padStart(2, '0')}`; };
const smooth = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };

function bell(color) {
  return svg('g', {}, [
    svg('path', { d: 'M-14 8 C-14 -6 -10 -16 0 -16 C10 -16 14 -6 14 8 L18 12 L-18 12 Z', fill: color }),
    svg('circle', { cx: 0, cy: 16, r: 4.5, fill: color }),
  ]);
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: BLUE });
  const back = canvas(ctx.layer('back', 5));
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: the bedroom (frame 0)
  const floor = svg('rect', { x: 70, y: 1040, width: 940, height: 8, rx: 4, fill: C.line });
  back.appendChild(floor);
  const win = box(L, 230, 230, WIN.x, WIN.y);
  win.appendChild(svg('rect', { x: -100, y: -100, width: 200, height: 200, rx: 18, fill: C.ink2, stroke: C.ink3, 'stroke-width': 14 }));
  win.appendChild(svg('defs', {}, [svg('mask', { id: 'moonmask' }, [
    svg('rect', { x: -100, y: -100, width: 200, height: 200, fill: '#fff' }),
    svg('circle', { cx: 18, cy: -26, r: 38, fill: '#000' })])]));
  win.appendChild(svg('circle', { cx: -4, cy: -14, r: 44, fill: C.paper, opacity: 0.85, mask: 'url(#moonmask)' }));
  win.appendChild(svg('line', { x1: 0, y1: -93, x2: 0, y2: 93, stroke: C.ink3, 'stroke-width': 10 }));

  const bed = box(L, 640, 400, BED.x, BED.y);
  bed.appendChild(svg('rect', { x: -312, y: -212, width: 44, height: 320, rx: 18, fill: C.ink3 }));         // headboard
  bed.appendChild(svg('rect', { x: 252, y: -100, width: 32, height: 208, rx: 14, fill: C.ink3 }));          // footboard
  bed.appendChild(svg('rect', { x: -286, y: 40, width: 22, height: 70, rx: 6, fill: C.ink3 }));              // legs
  bed.appendChild(svg('rect', { x: 226, y: 40, width: 22, height: 70, rx: 6, fill: C.ink3 }));
  bed.appendChild(svg('rect', { x: -294, y: -32, width: 562, height: 84, rx: 26, fill: NAVY }));            // mattress
  bed.appendChild(svg('ellipse', { cx: -165, cy: -48, rx: 100, ry: 40, fill: C.paper, opacity: 0.92 }));   // pillow

  const lobe = Lobe(L, { x: LB.x, y: LB.y, size: 210, shadow: false });
  lobe.idle(ctx, { amp: 4, speed: 1.2 });
  lobe.look(1, -0.15);
  const [lidL, lidR] = lobe.querySelectorAll('rect');

  const blanket = box(L, 580, 240, BED.x + 25, BED.y);
  blanket.appendChild(svg('path', { d: 'M-262 58 L-262 -36 C-215 -78 -120 -62 -60 -44 C40 -16 150 -44 252 -30 L252 58 Q252 74 236 74 L-246 74 Q-262 74 -262 58 Z', fill: BLUE }));
  blanket.appendChild(svg('path', { d: 'M-262 -6 C-190 -40 -110 -28 -60 -16 C40 10 150 -16 252 -2', fill: 'none', stroke: '#7385FF', 'stroke-width': 8, 'stroke-linecap': 'round' }));

  // nightstand + alarm clock
  const stand = box(L, 240, 180, CLK.x, 960);
  stand.appendChild(svg('rect', { x: -110, y: -80, width: 220, height: 160, rx: 14, fill: C.ink3 }));
  stand.appendChild(svg('rect', { x: -80, y: -30, width: 160, height: 10, rx: 5, fill: C.line }));
  const clock = box(L, 300, 190, CLK.x, CLK.y);
  clock.appendChild(svg('rect', { x: -138, y: -85, width: 276, height: 170, rx: 34, fill: C.ink2, stroke: C.line, 'stroke-width': 8 }));
  clock.appendChild(svg('rect', { x: -110, y: 85, width: 26, height: 12, rx: 4, fill: C.line }));
  clock.appendChild(svg('rect', { x: 84, y: 85, width: 26, height: 12, rx: 4, fill: C.line }));
  const almRow = svg('g', { transform: 'translate(-48 52)' }, [bell(C.cyan)]);
  clock.appendChild(almRow);
  const digits = label(L, '5:58', { x: CLK.x, y: CLK.y - 20, size: 100, color: C.sun, cls: 't-display' });
  const almTxt = label(L, '6:00', { x: CLK.x + 22, y: CLK.y + 52, size: 38, color: C.cyan, cls: 't-display' });
  const clockSet = [clock, digits, almTxt];

  const h1 = headline(L, 'YOUR BRAIN CAN WAKE YOU\nBEFORE YOUR *ALARM*', { y: 335, size: 84 });

  // ---------------------------------------------------------- phase 2: you set the alarm for 6
  const tS = cue('set'), tS6 = cue('set:6');
  fx.out(tl, h1, tS - 0.15);
  ctx.sfx('swish', tS - 0.12, { gain: 0.45 });
  fx.pulse(tl, almTxt, tS6 - 0.05, { scale: 1.35 });
  ctx.sfx('tick', tS6 - 0.05, { gain: 0.6 });
  const almLbl = label(L, 'ALARM SET', { x: CLK.x, y: CLK.y - 150, size: 44, color: C.cyan, cls: 't-display' });
  fx.in(tl, almLbl, tS6 - 0.05);
  lobe.lookTo(tl, tS + 0.1, 0.8, 0.1, 0.3);

  // the clock's minutes: 5:58 at frame 0, 10:30 PM while setting, then races to 5:58
  const tO = cue('open'), tOp = cue('open:open');
  const tRace0 = cue('set.end') + 0.05, tRace1 = tOp - 0.12;
  const minK = [[0, 358], [tS - 0.02, 358], [tS, 1350], [tRace0, 1350], [tRace1, 1440 + 358]];
  ctx.onFrame((t) => {
    let m = keyed(minK, t);
    if (t > tS && t < tRace1) m = Math.floor(m);
    const s = fmt(m);
    if (digits.textContent !== s) digits.textContent = s;
  });
  ctx.sfx('rise', tRace0, { gain: 0.35 });

  // Z's while asleep
  const zs = [0, 1, 2].map((i) => label(L, 'Z', { x: 0, y: 0, size: 54 + i * 10, color: C.mute, cls: 't-display' }));
  const tSleep = cue('set:alarm') + 0.1;
  const zVis = [[0, 0], [tSleep, 0], [tSleep + 0.3, 1], [tOp - 0.2, 1], [tOp, 0]];
  ctx.onFrame((t) => {
    const vis = keyed(zVis, t);
    zs.forEach((z, i) => {
      const p = ((t / 2.4) + i / 3) % 1;
      gsap.set(z, { x: LB.x + 100 + p * 60 + i * 6, y: LB.y - 90 - p * 140, autoAlpha: Math.sin(p * Math.PI) * 0.9 * vis, rotation: -12 });
    });
  });

  // ---------------------------------------------------------- phase 3: your eyes open, two minutes early
  fx.out(tl, almLbl, tRace0);
  lobe.surprise(tl, tOp, 0.9);
  lobe.lookTo(tl, tOp + 0.05, 1, -0.15, 0.2);
  ctx.sfx('pop', tOp, { gain: 0.55 });
  tl.to(lobe, { y: LB.y - 34, duration: 0.14, ease: 'expo.out' }, tOp);
  tl.to(lobe, { y: LB.y, duration: 0.35, ease: 'bounce.out' }, tOp + 0.16);
  const tBf = cue('open:before');
  const rr = rings(over, [[CLK.x, CLK.y - 20]], { color: C.sun, width: 8 });
  fx.rings(tl, rr, tBf - 0.1, { r1: 120, r2: 230, dur: 0.7 });
  const early = label(L, '2 MIN EARLY', { x: CLK.x - 10, y: CLK.y - 150, size: 50, color: C.sun, cls: 't-display' });
  fx.in(tl, early, tBf - 0.1);
  ctx.sfx('ding', tBf - 0.1, { gain: 0.5 });

  // ---------------------------------------------------------- phase 4: so how did your brain know?
  const tW = cue('why');
  fx.out(tl, early, tW - 0.15);
  const h2 = headline(L, 'SO HOW DID YOUR\nBRAIN *KNOW?*', { y: 335, size: 96 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tW - 0.08, { stagger: 0.09 });
  ctx.sfx('pop', tW - 0.05, { gain: 0.6 });
  lobe.lookTo(tl, tW + 0.1, 0.3, -1, 0.3);

  // ---------------------------------------------------------- phase 5: a body clock, about 24 hours
  const tC = cue('clock');
  const room = [h2, bed, blanket, win, stand, ...clockSet];
  for (const n of room) fx.out(tl, n, tC - 0.22);
  tl.to(floor, { opacity: 0, duration: 0.22 }, tC - 0.22);
  ctx.sfx('whoosh', tC - 0.2, { gain: 0.7 });
  tl.to(lobe, { x: 540, y: 1110, scale: 0.5, duration: 0.6, ease: ctx.EASE.move }, tC - 0.2);
  lobe.lookTo(tl, tC + 0.2, 0, -1, 0.3);
  const D = { x: 540, y: 690, r: 270 };
  const dial = box(L, 640, 640, D.x, D.y);
  dial.appendChild(svg('circle', { cx: 0, cy: 0, r: D.r, fill: C.ink3 }));
  dial.appendChild(svg('path', { d: `M${-D.r} 0 A${D.r} ${D.r} 0 0 0 ${D.r} 0 Z`, fill: NAVY, opacity: 0.8 }));   // night half (bottom)
  for (let k = 0; k < 24; k++) {
    const a = k / 24 * Math.PI * 2, r0 = k % 6 === 0 ? D.r - 46 : D.r - 30;
    dial.appendChild(svg('line', { x1: Math.sin(a) * r0, y1: -Math.cos(a) * r0, x2: Math.sin(a) * (D.r - 12), y2: -Math.cos(a) * (D.r - 12), stroke: C.paper, 'stroke-width': k % 6 === 0 ? 8 : 4, 'stroke-linecap': 'round', opacity: 0.55 }));
  }
  const sunG = svg('g', { transform: `translate(0 ${-D.r + 110})` }, [svg('circle', { cx: 0, cy: 0, r: 36, fill: C.sun })]);
  for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; sunG.appendChild(svg('line', { x1: Math.sin(a) * 48, y1: Math.cos(a) * 48, x2: Math.sin(a) * 62, y2: Math.cos(a) * 62, stroke: C.sun, 'stroke-width': 7, 'stroke-linecap': 'round' })); }
  dial.appendChild(sunG);
  dial.appendChild(svg('defs', {}, [svg('mask', { id: 'moonmask2' }, [
    svg('rect', { x: -60, y: -60, width: 120, height: 120, fill: '#fff' }),
    svg('circle', { cx: 16, cy: -12, r: 32, fill: '#000' })])]));
  dial.appendChild(svg('g', { transform: `translate(0 ${D.r - 110})` }, [svg('circle', { cx: 0, cy: 0, r: 38, fill: C.paper, opacity: 0.85, mask: 'url(#moonmask2)' })]));
  const hand = svg('line', { x1: 0, y1: 0, x2: 0, y2: -(D.r - 60), stroke: C.coral, 'stroke-width': 14, 'stroke-linecap': 'round' });
  dial.appendChild(hand);
  dial.appendChild(svg('circle', { cx: 0, cy: 0, r: 20, fill: C.coral }));
  ctx.onFrame((t) => { hand.setAttribute('transform', `rotate(${(150 + (t - tC) * 60).toFixed(2)})`); });
  fx.in(tl, dial, tC + 0.02, { from: 0.85 });
  ctx.sfx('pop', tC + 0.02, { gain: 0.55 });
  const k0 = kicker(L, 'YOUR BODY CLOCK', { y: 360 });
  fx.in(tl, k0, cue('clock:body') - 0.1);
  const dur24 = label(L, 'ABOUT 24 HOURS', { x: 540, y: 1000, size: 54, color: C.sun, cls: 't-display' });
  fx.in(tl, dur24, cue('clock:24') - 0.1);
  ctx.sfx('tick', cue('clock:24') - 0.1, { gain: 0.55 });

  // ---------------------------------------------------------- the chart (3 AM to 9 AM), used in phases 6, 9, 10
  const PX0 = 170, PX1 = 910, PY0 = 960, PH = 400;
  const X = (h) => PX0 + (h - 3) / 6 * (PX1 - PX0);
  const Y = (v) => PY0 - v * PH;
  const chart = svg('g', {}); back.appendChild(chart);
  chart.appendChild(svg('rect', { x: 110, y: 470, width: 860, height: 600, rx: 40, fill: C.ink3 }));
  chart.appendChild(svg('line', { x1: PX0, y1: PY0, x2: PX1, y2: PY0, stroke: C.line, 'stroke-width': 6, 'stroke-linecap': 'round' }));
  for (let h = 3; h <= 9; h++) chart.appendChild(svg('line', { x1: X(h), y1: PY0, x2: X(h), y2: PY0 + (h % 3 ? 10 : 18), stroke: C.line, 'stroke-width': 5, 'stroke-linecap': 'round' }));
  const tickLbl = [3, 6, 9].map((h) => label(L, `${h} AM`, { x: X(h), y: PY0 + 50, size: 36, color: C.mute, cls: 't-display' }));
  const yLbl = label(L, 'STRESS HORMONE', { x: 540, y: 515, size: 40, color: C.coral, cls: 't-display' });
  const chartSet = [chart, ...tickLbl, yLbl];
  for (const n of chartSet) gsap.set(n, { autoAlpha: 0 });
  const pathOf = (f, h0, h1, step = 0.05) => { let d = ''; for (let h = h0, n = 0; h <= h1 + 1e-6; h += step, n++) d += (n ? 'L' : 'M') + X(h).toFixed(1) + ' ' + Y(f(h)).toFixed(1); return d; };
  const curve = (d, color) => { const p = svg('path', { d, fill: 'none', stroke: color, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); chart.appendChild(p); return p; };
  const showChart = (at) => { for (const n of chartSet) tl.to(n, { autoAlpha: 1, duration: 0.3 }, at); };
  const hideChart = (at) => { for (const n of chartSet) tl.to(n, { autoAlpha: 0, duration: 0.22 }, at); };

  // ---------------------------------------------------------- phase 6: near morning, a stress hormone rises
  const tR = cue('rise');
  for (const n of [dial, k0, dur24]) fx.out(tl, n, tR - 0.22);
  ctx.sfx('swish', tR - 0.2, { gain: 0.55 });
  tl.to(lobe, { x: 900, y: 1140, scale: 0.4, duration: 0.5, ease: ctx.EASE.move }, tR - 0.2);
  lobe.lookTo(tl, tR + 0.2, -1, -0.6, 0.3);
  showChart(tR);
  const k1 = kicker(L, 'NEAR MORNING', { y: 360 });
  fx.in(tl, k1, cue('rise:morning') - 0.1);
  const gen = curve(pathOf((h) => 0.12 + 0.7 * smooth(3.2, 8.6, h), 3, 9), C.coral);
  fx.draw(tl, gen, cue('rise:raises') - 0.15, 1.1);
  ctx.sfx('rise', cue('rise:raises') - 0.15, { gain: 0.45 });

  // ---------------------------------------------------------- phase 7: 15 sleepers told "6"
  const tSt = cue('study');
  hideChart(tSt - 0.22); fx.out(tl, k1, tSt - 0.22);
  tl.to(gen, { opacity: 0, duration: 0.2 }, tSt - 0.22);
  ctx.sfx('whoosh', tSt - 0.2, { gain: 0.6 });
  const k2 = kicker(L, 'IN ONE STUDY', { y: 360 });
  fx.in(tl, k2, tSt + 0.02);
  lobe.lookTo(tl, tSt + 0.1, -1, -0.8, 0.3);
  const people = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
    const f = figure(L, { x: 220 + c * 160, y: 560 + r * 190, size: 130 });
    people.push(f);
  }
  const tP = cue('study:15');
  people.forEach((p, i) => fx.in(tl, p, tSt + 0.1 + i * 0.04, { dur: 0.3 }));
  ctx.sfx('pop', tSt + 0.1, { gain: 0.5 });
  people.forEach((p, i) => fx.pulse(tl, p, tP - 0.1 + (i % 5) * 0.03, { scale: 1.1 }));
  const n15 = label(L, '15 SLEEPERS', { x: 540, y: 455, size: 52, color: C.paper, cls: 't-display' });
  fx.in(tl, n15, tP - 0.05);
  const pill = (txt, color) => {
    const n = label(L, txt, { x: 540, y: 1100, size: 58, color, cls: 't-display' });
    n.style.padding = '10px 34px'; n.style.borderRadius = '60px'; n.style.border = `5px solid ${color}`;
    gsap.set(n, { autoAlpha: 0 }); return n;
  };
  const p6 = pill('TOLD: WAKE AT 6', C.sun), p9 = pill('TOLD: WAKE AT 9', C.cyan);
  fx.in(tl, p6, cue('study:6') - 0.12);
  ctx.sfx('tick', cue('study:6') - 0.12, { gain: 0.6 });

  // ---------------------------------------------------------- phase 8: another night, told "9"
  const tOt = cue('other');
  fx.out(tl, p6, cue('other:9') - 0.2);
  fx.in(tl, p9, cue('other:9') - 0.1);
  ctx.sfx('tick', cue('other:9') - 0.1, { gain: 0.6, pitch: -3 });
  const k2b = kicker(L, 'ANOTHER NIGHT', { y: 360 });
  fx.out(tl, k2, tOt - 0.15); fx.in(tl, k2b, tOt - 0.05);

  // ---------------------------------------------------------- phase 9: expecting 6, the hormone climbs an hour early
  const tRs = cue('result');
  for (const n of [...people, n15, p9, k2b]) fx.out(tl, n, tRs - 0.22);
  ctx.sfx('whoosh', tRs - 0.2, { gain: 0.6 });
  showChart(tRs - 0.05);
  const vline = svg('line', { x1: X(6), y1: PY0, x2: X(6), y2: 640, stroke: C.paper, 'stroke-width': 5, 'stroke-dasharray': '14 12', opacity: 0 });
  chart.appendChild(vline);
  tl.to(vline, { opacity: 0.6, duration: 0.3 }, tRs);
  const c6 = curve(pathOf((h) => 0.15 + 0.63 * smooth(5, 6.05, h), 3, 6.05), C.sun);
  fx.draw(tl, c6, cue('result:hormone') - 0.1, 1.0);
  ctx.sfx('rise', cue('result:climbing') - 0.2, { gain: 0.5 });
  const l6 = label(L, 'EXPECTING 6', { x: 720, y: Y(0.8), size: 44, color: C.sun, cls: 't-display' });
  fx.in(tl, l6, cue('result:Expecting') - 0.05);
  const brk = svg('rect', { x: X(5), y: 630, width: X(6) - X(5), height: PY0 - 630, fill: C.sun, opacity: 0 });
  chart.insertBefore(brk, chart.children[1]);
  const lEarly = label(L, '1 HOUR EARLY', { x: (X(5) + X(6)) / 2, y: 595, size: 46, color: C.sun, cls: 't-display' });
  const tE = cue('result:hour') - 0.1;
  tl.to(brk, { opacity: 0.16, duration: 0.25 }, tE);
  fx.in(tl, lEarly, tE);
  ctx.sfx('ding', tE, { gain: 0.5 });
  const k3 = kicker(L, 'TOLD 6 VS TOLD 9', { y: 360 });
  fx.in(tl, k3, tRs + 0.05);

  // ---------------------------------------------------------- phase 10: expecting 9, nothing, even when woken at 6
  const tN = cue('nine');
  fx.out(tl, lEarly, tN - 0.15);
  tl.to(brk, { opacity: 0, duration: 0.2 }, tN - 0.15);
  const c9 = curve(pathOf(() => 0.04, 3, 6), C.cyan);
  fx.draw(tl, c9, tN - 0.02, 0.9);
  const l9 = label(L, 'EXPECTING 9', { x: 760, y: Y(0.04), size: 44, color: C.cyan, cls: 't-display' });
  fx.in(tl, l9, tN);
  ctx.sfx('swish', tN, { gain: 0.4 });
  const tSu = cue('nine:surprise') - 0.12;
  const bang = box(L, 120, 120, X(6), Y(0.04));
  bang.appendChild(svg('circle', { cx: 0, cy: 0, r: 40, fill: C.coral }));
  bang.appendChild(svg('rect', { x: -7, y: -28, width: 14, height: 36, rx: 7, fill: C.paper }));
  bang.appendChild(svg('circle', { cx: 0, cy: 22, r: 8, fill: C.paper }));
  fx.in(tl, bang, tSu, { from: 0.4, y: 0, dur: 0.25 });
  const lSu = label(L, 'SURPRISE', { x: 700, y: 860, size: 44, color: C.coral, cls: 't-display' });
  fx.in(tl, lSu, tSu + 0.05);
  ctx.sfx('thud', tSu, { gain: 0.6 });
  lobe.surprise(tl, tSu, 0.5);

  // ---------------------------------------------------------- phase 11: one leading idea: the sleeping brain keeps time
  const tI = cue('idea');
  hideChart(tI - 0.22);
  for (const n of [c6, c9, vline]) tl.to(n, { opacity: 0, duration: 0.22 }, tI - 0.22);
  for (const n of [l6, l9, bang, lSu, k3]) fx.out(tl, n, tI - 0.22);
  ctx.sfx('whoosh', tI - 0.2, { gain: 0.6 });
  const k4 = kicker(L, 'ONE LEADING IDEA', { y: 360 });
  fx.in(tl, k4, tI + 0.02);
  const LC = { x: 470, y: 870 };
  tl.to(lobe, { x: LC.x, y: LC.y, scale: 1.45, duration: 0.6, ease: ctx.EASE.move }, tI - 0.2);
  lobe.lookTo(tl, tI + 0.2, 0, 0, 0.3);
  // thought bubble with a small clock counting down
  const bub = box(L, 360, 360, 780, 610);
  bub.appendChild(svg('circle', { cx: -150, cy: 150, r: 16, fill: C.paper, opacity: 0.9 }));
  bub.appendChild(svg('circle', { cx: -112, cy: 112, r: 24, fill: C.paper, opacity: 0.9 }));
  bub.appendChild(svg('circle', { cx: 10, cy: -10, r: 130, fill: C.paper }));
  const BR = 92;
  bub.appendChild(svg('circle', { cx: 10, cy: -10, r: BR, fill: 'none', stroke: '#D9D4C8', 'stroke-width': 18 }));
  const arc = svg('circle', { cx: 10, cy: -10, r: BR, fill: 'none', stroke: C.coral, 'stroke-width': 18, 'stroke-linecap': 'round', transform: 'rotate(-90 10 -10)', 'stroke-dasharray': `${(2 * Math.PI * BR).toFixed(1)}`, 'stroke-dashoffset': `${(2 * Math.PI * BR).toFixed(1)}` });
  bub.appendChild(arc);
  const bubTxt = label(L, '6:00', { x: 790, y: 600, size: 64, color: C.ink, cls: 't-display' });
  const bubAll = [bub, bubTxt];
  fx.in(tl, bub, cue('idea:brain') - 0.15, { from: 0.6 });
  fx.in(tl, bubTxt, cue('idea:brain') - 0.05);
  ctx.sfx('pop', cue('idea:brain') - 0.15, { gain: 0.55 });
  const tTr = cue('idea:tracks') - 0.1, tLn = cue('line');
  const CIRC = 2 * Math.PI * BR;
  ctx.onFrame((t) => { arc.setAttribute('stroke-dashoffset', (CIRC * (1 - smooth(tTr, tLn, t) * 0.999)).toFixed(1)); });
  ctx.sfx('shimmer', tTr, { gain: 0.45 });

  // ---------------------------------------------------------- phase 12: getting the body ready
  const tRd = cue('ready');
  const meter = box(L, 120, 480, 150, 860);
  meter.appendChild(svg('rect', { x: -40, y: -220, width: 80, height: 440, rx: 40, fill: C.ink3 }));
  meter.appendChild(svg('defs', {}, [svg('linearGradient', { id: 'readyg', x1: 0, y1: 1, x2: 0, y2: 0 }, [
    svg('stop', { offset: '0%', 'stop-color': C.coral }), svg('stop', { offset: '100%', 'stop-color': C.sun })])]));
  const fill = svg('rect', { x: -28, y: 208, width: 56, height: 0, rx: 28, fill: 'url(#readyg)' });
  meter.appendChild(fill);
  const mLbl = label(L, 'READY', { x: 150, y: 1140, size: 44, color: C.sun, cls: 't-display' });
  fx.in(tl, meter, tRd - 0.05);
  fx.in(tl, mLbl, cue('ready:ready') - 0.1);
  ctx.sfx('rise', tRd, { gain: 0.45 });
  const tFill0 = tRd + 0.1, tFill1 = tLn + 0.2;
  ctx.onFrame((t) => { const h = 416 * smooth(tFill0, tFill1, t); fill.setAttribute('height', h.toFixed(1)); fill.setAttribute('y', (208 - h).toFixed(1)); });

  // ---------------------------------------------------------- phase 13: your brain sets its own alarm
  fx.out(tl, k4, tLn - 0.15);
  const h3 = headline(L, 'YOUR BRAIN SETS\nITS *OWN* *ALARM*', { y: 335, size: 100 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.words(tl, h3, tLn - 0.05, { stagger: 0.09 });
  const tAl = cue('line:alarm') - 0.05;
  tl.to(bub, { rotation: 6, duration: 0.06, yoyo: true, repeat: 7, ease: 'none' }, tAl);
  tl.to(bub, { rotation: 0, duration: 0.06 }, tAl + 0.5);
  tl.to(bubTxt, { color: C.coral, duration: 0.1 }, tAl);
  ctx.sfx('ding', tAl, { gain: 0.6 });
  ctx.sfx('thud', tAl, { gain: 0.6 });
  lobe.lookTo(tl, tLn, 0.9, -0.9, 0.3);

  // ---------------------------------------------------------- phase 14: loop back to the bedroom
  const tL = cue('loop');
  for (const n of [h3, meter, mLbl, ...bubAll]) fx.out(tl, n, tL - 0.1);
  ctx.sfx('whoosh', tL - 0.08, { gain: 0.55 });
  tl.to(lobe, { autoAlpha: 0, duration: 0.2 }, tL - 0.1);
  for (const [n, y] of [[bed, BED.y], [blanket, BED.y], [win, WIN.y], [stand, 960], [clock, CLK.y], [digits, CLK.y - 20], [almTxt, CLK.y + 52]]) tl.set(n, { scale: 0.92, y: y + 18 }, tL + 0.1);
  const roomIn = (n, y, at) => tl.to(n, { autoAlpha: 1, scale: 1, y, duration: 0.45, ease: 'power3.out' }, at);
  roomIn(bed, BED.y, tL + 0.12); roomIn(blanket, BED.y, tL + 0.12); roomIn(win, WIN.y, tL + 0.2);
  roomIn(stand, 960, tL + 0.2); roomIn(clock, CLK.y, tL + 0.25); roomIn(digits, CLK.y - 20, tL + 0.25); roomIn(almTxt, CLK.y + 52, tL + 0.25);
  tl.to(floor, { opacity: 1, duration: 0.3 }, tL + 0.12);
  tl.set(lobe, { x: LB.x, y: LB.y + 20, scale: 0.92 }, tL + 0.1);
  tl.to(lobe, { autoAlpha: 1, y: LB.y, scale: 1, duration: 0.45, ease: 'power3.out' }, tL + 0.15);
  lobe.lookTo(tl, tL + 0.15, 1, -0.15, 0.3);
  tl.set(h1, { scale: 0.92, y: 335 + 18 }, tL + 0.1);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 335, duration: 0.4, ease: 'power3.out' }, Math.min(tL + 0.35, END - 0.5));

  // eyelids: wide open at frame 0, open while setting, close to sleep, snap open on "open", open through the
  // explanation, closed asleep in the "idea" phase, opening as the body gets ready, open for the loop
  const tIdC = cue('idea:sleeping') - 0.1;
  const lidK = [[0, 0], [tSleep - 0.3, 0], [tSleep + 0.2, 0.92], [tOp - 0.04, 0.92], [tOp + 0.04, 0],
    [tIdC, 0], [tIdC + 0.3, 0.92], [tRd + 0.1, 0.92], [Math.min(tLn + 0.3, tAl - 0.05), 0.25], [tAl, 0], [END, 0]];
  const blinks = [cue('clock:24') + 0.2, cue('other:night') + 0.1, cue('result:early') + 0.3];
  ctx.onFrame((t) => {
    let a = keyed(lidK, t);
    for (const k of blinks) { const v = 1 - Math.abs(t - k) / 0.09; a = Math.max(a, v); }
    lidL.setAttribute('height', (56 * clamp(a)).toFixed(2));
    lidR.setAttribute('height', (56 * clamp(a)).toFixed(2));
  });
}
