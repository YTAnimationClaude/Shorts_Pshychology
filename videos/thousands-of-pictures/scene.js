// Visual long-term memory: one look at an object leaves a detailed memory. Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1300):
//  1 hook    frame 0: "YOUR MEMORY SECRETLY SAVES / EVERYTHING YOU SEE" (captions off); a dark aperture with an apple;
//            eight progress dots under it, the first lit.
//  1b instr  "WATCH THESE." joins under the claim (captions off; learn 2026-12-20: claim, then the action).
//  2 stream  silent hold: eight objects flick through the aperture, about 0.58 s each (apple, open umbrella, key,
//            full glass, clock, locked padlock, fish, lit bulb); a dot lights per object. Nothing else moves.
//  3 ask/p1-p3 "WHICH ONE DID YOU SEE?" (captions quiet): two tiles side by side, one pair per hold with a sun
//            progress bar under them: umbrella open|closed, glass empty|full, padlock locked|open.
//  4 reveal  "3 FOR 3": the three pairs stacked as rows; the seen version of each gets a sun frame and a check,
//            the other dims.
//  5 state   "SAME OBJECTS. YOU KNEW THE VERSION." (captions off); the seen tiles pulse.
//  6 study   kicker "ONE STUDY", a screen with objects cycling (3 a second, no flashes) and a paper pawn watching;
//            "2,500 OBJECTS" on the number, "ONCE EACH · 3 SECONDS" on "once" (captions off).
//  7 hours   a small clock ring beside the screen fills: "5 H".
//  8 test    the screen stops on two bulbs, lit and unlit; a sun ring on the lit (old) one, the unlit pulses on "state".
//  9 result  "9 IN 10" and a row of ten marks: nine sun checks, one grey cross (captions off).
// 10 mech    kicker "PICTURE MEMORY"; Lobe in the middle; 24 little object tiles pop in around it; Lobe goes wide.
// 11 recall  two panels: an empty frame with "?" (NAME IT, coral) and the umbrella with a check (SPOT IT, sun);
//            Lobe below squints on "hard", blinks on "easy".
// 12 line    "YOU COULD NEVER LIST THEM ALL" (captions off); a 5x5 wall of the tiles fills the stage.
// 13 loop    "And still,": back to frame 0 (headline, aperture with the apple, first dot lit).
import { background, headline, kicker, label, fx, Lobe, figure, bigNumber, place, C, svg, clamp, canvas, EASE } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'YOU SAW IT\n*ONCE*' };
export const captionPos = { y: 1300, yQuiet: 1292 };

const BLACK = '#04060F';
const BLUE = '#5468FF';
const MINT = '#35E0A1';
const STEEL = '#B9BED6';
const smooth = (x) => { const c = clamp(x); return c * c * (3 - 2 * c); };

// ---------------------------------------------------------------- the objects (local coords, about ±150)
function apple() {
  const g = svg('g', {});
  g.appendChild(svg('rect', { x: -7, y: -128, width: 14, height: 56, rx: 7, fill: '#8A5A3C' }));
  g.appendChild(svg('ellipse', { cx: 40, cy: -110, rx: 44, ry: 18, fill: MINT, transform: 'rotate(-25 40 -110)' }));
  g.appendChild(svg('circle', { cx: -46, cy: 22, r: 106, fill: C.coral }));
  g.appendChild(svg('circle', { cx: 46, cy: 22, r: 106, fill: C.coral }));
  g.appendChild(svg('ellipse', { cx: -62, cy: -18, rx: 20, ry: 32, fill: 'rgba(244,241,234,.28)', transform: 'rotate(20 -62 -18)' }));
  return g;
}
function umbrellaHandle(g) {
  g.appendChild(svg('path', { d: 'M0 118 Q0 152 -28 152 Q-52 152 -52 126', fill: 'none', stroke: C.paper, 'stroke-width': 13, 'stroke-linecap': 'round' }));
}
function umbrellaOpen() {
  const g = svg('g', {});
  g.appendChild(svg('rect', { x: -6, y: -150, width: 12, height: 272, rx: 6, fill: C.paper }));
  g.appendChild(svg('path', { d: 'M-155 0 Q-152 -128 0 -132 Q152 -128 155 0 Q116 -24 78 0 Q39 -24 0 0 Q-39 -24 -78 0 Q-116 -24 -155 0 Z', fill: C.cyan }));
  g.appendChild(svg('path', { d: 'M0 -132 Q-40 -70 -78 0 M0 -132 Q40 -70 78 0', fill: 'none', stroke: '#1F9BC0', 'stroke-width': 6 }));
  umbrellaHandle(g);
  return g;
}
function umbrellaClosed() {
  const g = svg('g', {});
  g.appendChild(svg('rect', { x: -6, y: -150, width: 12, height: 272, rx: 6, fill: C.paper }));
  g.appendChild(svg('path', { d: 'M0 -138 L30 70 Q0 86 -30 70 Z', fill: C.cyan }));
  g.appendChild(svg('path', { d: 'M0 -138 L8 76', fill: 'none', stroke: '#1F9BC0', 'stroke-width': 6 }));
  g.appendChild(svg('rect', { x: -22, y: -6, width: 44, height: 14, rx: 6, fill: '#1F9BC0' }));
  umbrellaHandle(g);
  return g;
}
function key() {
  const g = svg('g', { transform: 'rotate(-24)' });
  g.appendChild(svg('rect', { x: -40, y: -15, width: 200, height: 30, rx: 8, fill: C.sun }));
  g.appendChild(svg('rect', { x: 104, y: 10, width: 20, height: 42, rx: 4, fill: C.sun }));
  g.appendChild(svg('rect', { x: 136, y: 10, width: 20, height: 30, rx: 4, fill: C.sun }));
  g.appendChild(svg('circle', { cx: -86, cy: 0, r: 64, fill: C.sun }));
  g.appendChild(svg('circle', { cx: -96, cy: 0, r: 24, fill: BLACK }));
  return g;
}
function glass(full) {
  const g = svg('g', {});
  g.appendChild(svg('path', { d: 'M-88 -136 L88 -136 L66 136 L-66 136 Z', fill: 'rgba(244,241,234,.16)' }));
  if (full) {
    g.appendChild(svg('path', { d: 'M-82 -100 L82 -100 L66 132 L-66 132 Z', fill: C.cyan }));
    g.appendChild(svg('ellipse', { cx: 0, cy: -100, rx: 82, ry: 10, fill: '#8FEBFF' }));
  }
  g.appendChild(svg('rect', { x: -66, y: 116, width: 132, height: 20, rx: 4, fill: 'rgba(244,241,234,.32)' }));
  g.appendChild(svg('rect', { x: -94, y: -144, width: 188, height: 12, rx: 6, fill: 'rgba(244,241,234,.6)' }));
  g.appendChild(svg('rect', { x: -58, y: -118, width: 14, height: 210, rx: 7, fill: 'rgba(244,241,234,.28)' }));
  return g;
}
function clock() {
  const g = svg('g', {});
  g.appendChild(svg('circle', { cx: 0, cy: 0, r: 146, fill: C.paper }));
  g.appendChild(svg('circle', { cx: 0, cy: 0, r: 146, fill: 'none', stroke: C.coral, 'stroke-width': 14 }));
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2, r1 = 112, r2 = k % 3 === 0 ? 88 : 100;
    g.appendChild(svg('line', { x1: Math.sin(a) * r1, y1: -Math.cos(a) * r1, x2: Math.sin(a) * r2, y2: -Math.cos(a) * r2, stroke: C.ink, 'stroke-width': k % 3 === 0 ? 10 : 6, 'stroke-linecap': 'round' }));
  }
  g.appendChild(svg('line', { x1: 0, y1: 0, x2: -62, y2: -36, stroke: C.ink, 'stroke-width': 16, 'stroke-linecap': 'round' }));
  g.appendChild(svg('line', { x1: 0, y1: 0, x2: 88, y2: -52, stroke: C.ink, 'stroke-width': 11, 'stroke-linecap': 'round' }));
  g.appendChild(svg('circle', { cx: 0, cy: 0, r: 13, fill: C.coral }));
  return g;
}
function padlock(open) {
  const g = svg('g', {});
  const d = open ? 'M-70 -20 L-70 -150 A70 70 0 0 1 70 -150 L70 -112' : 'M-70 -20 L-70 -92 A70 70 0 0 1 70 -92 L70 -20';
  g.appendChild(svg('path', { d, fill: 'none', stroke: STEEL, 'stroke-width': 30, 'stroke-linecap': open ? 'round' : 'butt' }));
  g.appendChild(svg('rect', { x: -112, y: -34, width: 224, height: 176, rx: 28, fill: C.sun }));
  g.appendChild(svg('circle', { cx: 0, cy: 36, r: 22, fill: BLACK }));
  g.appendChild(svg('rect', { x: -9, y: 40, width: 18, height: 52, rx: 6, fill: BLACK }));
  return g;
}
function fish() {
  const g = svg('g', {});
  g.appendChild(svg('path', { d: 'M88 0 L156 -66 L150 66 Z', fill: BLUE }));
  g.appendChild(svg('path', { d: 'M-20 -62 Q16 -118 58 -56 Z', fill: '#3D4FE0' }));
  g.appendChild(svg('ellipse', { cx: -14, cy: 0, rx: 122, ry: 74, fill: BLUE }));
  g.appendChild(svg('path', { d: 'M-40 -50 Q-10 0 -40 50', fill: 'none', stroke: '#3D4FE0', 'stroke-width': 8, 'stroke-linecap': 'round' }));
  g.appendChild(svg('circle', { cx: -78, cy: -16, r: 17, fill: C.paper }));
  g.appendChild(svg('circle', { cx: -82, cy: -16, r: 8, fill: BLACK }));
  return g;
}
function bulb(lit) {
  const g = svg('g', {});
  const glassFill = lit ? C.sun : '#39406A';
  if (lit) {
    for (const deg of [-90, -45, -135, 0, 180]) {
      const a = deg * Math.PI / 180;
      g.appendChild(svg('line', { x1: Math.cos(a) * 118, y1: -44 + Math.sin(a) * 118, x2: Math.cos(a) * 150, y2: -44 + Math.sin(a) * 150, stroke: C.sun, 'stroke-width': 12, 'stroke-linecap': 'round' }));
    }
  }
  g.appendChild(svg('circle', { cx: 0, cy: -44, r: 96, fill: glassFill }));
  g.appendChild(svg('path', { d: 'M-54 30 L54 30 L42 72 L-42 72 Z', fill: glassFill }));
  g.appendChild(svg('path', { d: 'M-26 34 L-26 -30 Q0 -62 26 -30 L26 34', fill: 'none', stroke: lit ? '#FFF3B8' : STEEL, 'stroke-width': 7, 'stroke-linejoin': 'round' }));
  g.appendChild(svg('rect', { x: -44, y: 72, width: 88, height: 62, rx: 10, fill: STEEL }));
  for (const yy of [90, 112]) g.appendChild(svg('rect', { x: -44, y: yy, width: 88, height: 6, fill: '#7E86A8' }));
  return g;
}

const STREAM = [apple, umbrellaOpen, key, () => glass(true), clock, () => padlock(false), fish, () => bulb(true)];
// the three test pairs: [left, right, which side was seen (0 left, 1 right)]
const PAIRS = [
  [umbrellaOpen, umbrellaClosed, 0],
  [() => glass(false), () => glass(true), 1],
  [() => padlock(false), () => padlock(true), 0],
];
const MINI = [apple, umbrellaOpen, key, () => glass(true), clock, () => padlock(false), fish, () => bulb(true), umbrellaClosed, () => bulb(false), () => glass(false), () => padlock(true)];

// A dark rounded tile (its own <svg>, placed so fx.in / fx.out work) holding objects at a given scale.
function tile(parent, x, y, w, h, { fill = BLACK, radius = 34, stroke = C.line } = {}) {
  const s = svg('svg', { width: w, height: h, viewBox: `${-w / 2} ${-h / 2} ${w} ${h}` });
  s.style.overflow = 'visible';
  s.appendChild(svg('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: radius, fill, stroke, 'stroke-width': 5 }));
  parent.appendChild(s); place(s, x, y);
  s.add = (drawFn, sc = 1, dx = 0, dy = 0) => { const holder = svg('g', { transform: `translate(${dx} ${dy}) scale(${sc})` }); holder.appendChild(drawFn()); s.appendChild(holder); return holder; };
  s.frame = () => { const r = svg('rect', { x: -w / 2 + 2, y: -h / 2 + 2, width: w - 4, height: h - 4, rx: radius, fill: 'none', stroke: C.sun, 'stroke-width': 12, opacity: 0 }); s.appendChild(r); return r; };
  return s;
}
function checkBadge(root, x, y, r = 34) {
  const g = svg('g', { transform: `translate(${x} ${y})`, opacity: 0 });
  g.appendChild(svg('circle', { cx: 0, cy: 0, r, fill: C.sun }));
  g.appendChild(svg('path', { d: `M${-r * 0.45} 0 L${-r * 0.1} ${r * 0.35} L${r * 0.5} ${-r * 0.35}`, fill: 'none', stroke: C.ink, 'stroke-width': r * 0.24, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  root.appendChild(g);
  return g;
}
// fade back to full visibility (for frame-0 elements returning at the loop; fx.in would hide them at t = 0)
const back = (tl, node, at, dur = 0.35) => tl.to(node, { autoAlpha: 1, duration: dur, ease: 'power2.out' }, at);
const hide = (tl, node, at, dur = 0.22) => tl.to(node, { autoAlpha: 0, duration: dur, ease: EASE.out }, at);

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const T = ctx.layer('text', 20);
  const END = ctx.dur + tail;

  // ------------------------------------------------------------ times
  const tI = cue('instr') - 0.1;
  const tS0 = cue('stream'), tS1 = cue('stream.end');
  const tAsk = cue('ask') - 0.1;
  const tA2 = cue('ask2') - 0.1, tA3 = cue('ask3') - 0.1;
  const holds = [[cue('p1'), cue('p1.end')], [cue('p2'), cue('p2.end')], [cue('p3'), cue('p3.end')]];
  const tRev = cue('reveal') - 0.1;
  const tState = cue('state') - 0.1;
  const tStudy = cue('study') - 0.1;
  const tHours = cue('hours') - 0.1;
  const tTest = cue('test') - 0.1;
  const tRes = cue('result') - 0.1;
  const tMech = cue('mech') - 0.1;
  const tRecall = cue('recall') - 0.1;
  const tLine = cue('line') - 0.1;
  const tLoop = cue('loop') - 0.1;

  // ------------------------------------------------------------ frame 0: hook, aperture, dots
  const h0 = headline(T, 'YOUR MEMORY SECRETLY SAVES\n*EVERYTHING* YOU SEE', { y: 250, size: 68 });
  const hI = headline(T, 'WATCH *THESE.*', { y: 378, size: 62 });
  gsap.set(hI, { autoAlpha: 0 });
  fx.words(tl, hI, tI, { stagger: 0.1 });
  ctx.sfx('pop', tI, { gain: 0.35 });

  const ap = tile(L, 540, 770, 640, 640, { radius: 48 });
  const streamObjs = STREAM.map((f) => ap.add(f, 1.55));
  const N = STREAM.length;
  const step = (tS1 - tS0) / N;
  const dotSvg = canvas(L);
  const dots = STREAM.map((_, i) => { const c = svg('circle', { cx: 540 + (i - (N - 1) / 2) * 50, cy: 1138, r: 12, fill: C.line }); dotSvg.appendChild(c); return c; });
  const dotG = svg('g', {}); dots.forEach((d) => dotG.appendChild(d)); dotSvg.appendChild(dotG);
  const idxAt = (t) => (t < tS0 || t >= tLoop - 0.2 ? 0 : Math.min(N - 1, Math.floor((t - tS0) / step)));
  let lastIdx = -1;
  ctx.onFrame((t) => {
    const i = idxAt(t);
    if (i !== lastIdx) {
      streamObjs.forEach((o, k) => o.setAttribute('display', k === i ? 'inline' : 'none'));
      dots.forEach((d, k) => d.setAttribute('fill', k <= i ? C.sun : C.line));
      lastIdx = i;
    }
    // a small settle on each switch (no blank frames, no flash)
    const t0 = tS0 + i * step;
    const p = t >= tS0 && t < tS1 ? clamp((t - t0) / 0.14) : 1;
    streamObjs[i].setAttribute('transform', `scale(${(1.55 * (0.94 + 0.06 * smooth(p))).toFixed(4)})`);
  });
  for (let i = 1; i < N; i++) ctx.sfx('tick', tS0 + i * step, { gain: 0.22, pitch: (i % 3) });
  hide(tl, h0, tAsk - 0.1); hide(tl, hI, tAsk - 0.1); hide(tl, ap, tAsk - 0.1); hide(tl, dotSvg, tAsk - 0.1);
  ctx.sfx('swish', tAsk - 0.05, { gain: 0.45 });

  // ------------------------------------------------------------ the test: three pairs
  const hQ = headline(T, 'WHICH ONE\nDID YOU *SEE?*', { y: 260, size: 86 });
  gsap.set(hQ, { autoAlpha: 0 });
  fx.words(tl, hQ, tAsk, { stagger: 0.08 });
  const tl0 = tile(L, 300, 720, 430, 470);
  const tr0 = tile(L, 780, 720, 430, 470);
  const pairObjs = PAIRS.map(([a, b]) => [tl0.add(a, 1.15), tr0.add(b, 1.15)]);
  [tl0, tr0].forEach((n, k) => fx.in(tl, n, tAsk + 0.05 + k * 0.08));
  const barSvg = canvas(L);
  barSvg.appendChild(svg('rect', { x: 240, y: 1010, width: 600, height: 16, rx: 8, fill: C.line }));
  const barFg = svg('rect', { x: 240, y: 1010, width: 0, height: 16, rx: 8, fill: C.sun });
  barSvg.appendChild(barFg);
  gsap.set(barSvg, { autoAlpha: 0 });
  tl.to(barSvg, { autoAlpha: 1, duration: 0.2 }, tAsk + 0.1);
  const pairAt = (t) => (t < tA2 ? 0 : t < tA3 ? 1 : 2);
  let lastPair = -1;
  ctx.onFrame((t) => {
    const k = pairAt(t);
    if (k !== lastPair) { pairObjs.forEach((pr, j) => pr.forEach((o) => o.setAttribute('display', j === k ? 'inline' : 'none'))); lastPair = k; }
    const [h0t, h1t] = holds[k];
    const start = k === 0 ? cue('ask.end') : k === 1 ? cue('ask2') : cue('ask3');
    barFg.setAttribute('width', (600 * clamp((t - start) / (h1t - start))).toFixed(1));
  });
  [tA2, tA3].forEach((t) => { fx.pulse(tl, tl0, t, { scale: 1.05 }); fx.pulse(tl, tr0, t + 0.05, { scale: 1.05 }); ctx.sfx('pop', t, { gain: 0.4, pitch: 1 }); });
  ctx.sfx('pop', tAsk + 0.05, { gain: 0.4 });
  holds.forEach(([a, b]) => ctx.sfx('tick', b - 0.25, { gain: 0.25 }));
  hide(tl, hQ, tRev - 0.12); hide(tl, tl0, tRev - 0.12); hide(tl, tr0, tRev - 0.12); hide(tl, barSvg, tRev - 0.12);

  // ------------------------------------------------------------ reveal: the three pairs as rows
  const hR = headline(T, '3 FOR *3*', { y: 250, size: 112 });
  gsap.set(hR, { autoAlpha: 0 });
  fx.words(tl, hR, tRev, { stagger: 0.1 });
  const ROWY = [500, 745, 990];
  const rows = PAIRS.map(([a, b, seen], r) => {
    const left = tile(L, 370, ROWY[r], 300, 220, { radius: 28 });
    const right = tile(L, 710, ROWY[r], 300, 220, { radius: 28 });
    left.add(a, 0.6); right.add(b, 0.6);
    const seenT = seen === 0 ? left : right, otherT = seen === 0 ? right : left;
    const fr = seenT.frame();
    const ck = checkBadge(seenT, 128, -88, 30);
    return { left, right, seenT, otherT, fr, ck };
  });
  rows.forEach((rw, r) => { fx.in(tl, rw.left, tRev + r * 0.1); fx.in(tl, rw.right, tRev + 0.05 + r * 0.1); });
  const tMark = cue('reveal:right') - 0.15;
  rows.forEach((rw, r) => {
    tl.to([rw.fr, rw.ck], { opacity: 1, duration: 0.2 }, tMark + r * 0.12);
    tl.to(rw.otherT, { autoAlpha: 0.28, duration: 0.25 }, tMark + r * 0.12);
    ctx.sfx('ding', tMark + r * 0.12, { gain: 0.35, pitch: r * 2 });
  });
  hide(tl, hR, tState - 0.1);
  const hS = headline(T, 'SAME OBJECTS.\nYOU KNEW THE *VERSION.*', { y: 260, size: 74 });
  gsap.set(hS, { autoAlpha: 0 });
  fx.words(tl, hS, tState, { stagger: 0.08 });
  rows.forEach((rw, r) => fx.pulse(tl, rw.seenT, cue('state:version') - 0.15 + r * 0.08, { scale: 1.07 }));
  ctx.sfx('thud', cue('state:version') - 0.05, { gain: 0.5 });
  hide(tl, hS, tStudy - 0.12);
  rows.forEach((rw) => { hide(tl, rw.left, tStudy - 0.12); hide(tl, rw.right, tStudy - 0.12); });
  ctx.sfx('whoosh', tStudy - 0.05, { gain: 0.45 });

  // ------------------------------------------------------------ the study
  const kS = kicker(T, 'ONE STUDY', { y: 340 });
  gsap.set(kS, { autoAlpha: 0 });
  fx.in(tl, kS, tStudy);
  const scr = tile(L, 540, 650, 560, 420, { fill: C.ink3, radius: 36 });
  const cyc = MINI.slice(0, 8).map((f) => scr.add(f, 0.95));
  const cmp = [scr.add(() => bulb(true), 0.75, -130, 10), scr.add(() => bulb(false), 0.75, 130, 10)];
  const cmpRing = svg('circle', { cx: -130, cy: 0, r: 150, fill: 'none', stroke: C.sun, 'stroke-width': 10, opacity: 0 });
  scr.appendChild(cmpRing);
  fx.in(tl, scr, tStudy + 0.05);
  const pawn = figure(L, { x: 540, y: 1010, size: 190 });
  fx.in(tl, pawn, tStudy + 0.15);
  const tCyc0 = cue('study:saw') - 0.1, tCyc1 = tTest + 0.1, cStep = 0.34;
  let lastC = '';
  ctx.onFrame((t) => {
    const showCmp = t >= tCyc1;
    const ci = t < tCyc0 ? 0 : Math.floor((t - tCyc0) / cStep) % cyc.length;
    const key2 = showCmp ? 'c' : String(ci);
    if (key2 !== lastC) {
      cyc.forEach((o, k) => o.setAttribute('display', !showCmp && k === ci ? 'inline' : 'none'));
      cmp.forEach((o) => o.setAttribute('display', showCmp ? 'inline' : 'none'));
      lastC = key2;
    }
  });
  const hN = headline(T, '*2,500* OBJECTS', { y: 250, size: 98 });
  gsap.set(hN, { autoAlpha: 0 });
  fx.words(tl, hN, cue('study:2500') - 0.12, { stagger: 0.1 });
  ctx.sfx('pop', cue('study:2500') - 0.1, { gain: 0.45 });
  fx.out(tl, kS, cue('study:once') - 0.2);
  const kS2 = kicker(T, 'ONCE EACH · 3 SECONDS', { y: 345 });
  gsap.set(kS2, { autoAlpha: 0 });
  fx.in(tl, kS2, cue('study:once') - 0.1);
  ctx.sfx('tick', cue('study:three') - 0.1, { gain: 0.3 });
  // hours: a clock ring beside the screen
  const clk = canvas(L);
  const hrsR = 52;
  const circ = 2 * Math.PI * hrsR;
  clk.appendChild(svg('circle', { cx: 905, cy: 400, r: hrsR + 14, fill: C.ink }));
  clk.appendChild(svg('circle', { cx: 905, cy: 400, r: hrsR, fill: 'none', stroke: 'rgba(244,241,234,.14)', 'stroke-width': 12 }));
  const hrsFg = svg('circle', { cx: 905, cy: 400, r: hrsR, fill: 'none', stroke: C.cyan, 'stroke-width': 12, 'stroke-linecap': 'round', 'stroke-dasharray': circ, 'stroke-dashoffset': circ, transform: 'rotate(-90 905 400)' });
  clk.appendChild(hrsFg);
  const hrsTxt = label(T, '5 H', { x: 905, y: 402, size: 40, cls: 't-display', color: C.paper });
  gsap.set([clk, hrsTxt], { autoAlpha: 0 });
  fx.in(tl, hrsTxt, tHours);
  tl.to(clk, { autoAlpha: 1, duration: 0.2 }, tHours);
  const tH1 = cue('hours.end') + 0.2;
  ctx.onFrame((t) => hrsFg.setAttribute('stroke-dashoffset', (circ * (1 - smooth((t - tHours) / (tH1 - tHours)))).toFixed(2)));
  ctx.sfx('rise', tHours, { gain: 0.3 });
  // test: the screen stops on two bulbs
  fx.pulse(tl, scr, tCyc1, { scale: 1.04 });
  ctx.sfx('pop', tCyc1, { gain: 0.4 });
  tl.to(cmpRing, { opacity: 1, duration: 0.2 }, cue('test:old') - 0.1);
  fx.draw(tl, cmpRing, cue('test:old') - 0.1, 0.4);
  ctx.sfx('ding', cue('test:old') - 0.1, { gain: 0.4 });
  tl.to(cmp[1], { opacity: 0.45, duration: 0.15, yoyo: true, repeat: 1 }, cue('test:state') - 0.1);
  // result
  [hN, kS2, scr, pawn, clk, hrsTxt].forEach((n) => hide(tl, n, tRes - 0.12));
  const num = bigNumber(T, { x: 540, y: 560, size: 250, from: 9, to: 9, suffix: ' IN 10' });
  gsap.set(num, { autoAlpha: 0 });
  fx.in(tl, num, tRes);
  const mk = canvas(L);
  const marks = [];
  for (let i = 0; i < 10; i++) {
    const x = 540 + (i - 4.5) * 86, y = 850, ok = i !== 6;
    const g = svg('g', { transform: `translate(${x} ${y})`, opacity: 0 });
    g.appendChild(svg('circle', { cx: 0, cy: 0, r: 34, fill: ok ? C.sun : C.line }));
    g.appendChild(ok
      ? svg('path', { d: 'M-15 0 L-3 12 L16 -12', fill: 'none', stroke: C.ink, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
      : svg('path', { d: 'M-11 -11 L11 11 M11 -11 L-11 11', fill: 'none', stroke: C.mute, 'stroke-width': 8, 'stroke-linecap': 'round' }));
    mk.appendChild(g); marks.push(g);
  }
  const tMk = cue('result:nine') - 0.1;
  marks.forEach((g, i) => tl.to(g, { opacity: 1, duration: 0.12 }, tMk + i * 0.07));
  ctx.sfx('thud', cue('result:right') - 0.05, { gain: 0.6 });
  hide(tl, num, tMech - 0.12); hide(tl, mk, tMech - 0.12);

  // ------------------------------------------------------------ mechanism: Lobe and the wall of pictures
  const kM = kicker(T, 'PICTURE MEMORY', { y: 290 });
  gsap.set(kM, { autoAlpha: 0 });
  fx.in(tl, kM, tMech);
  const lobe = Lobe(L, { x: 540, y: 720, size: 210 });
  fx.in(tl, lobe, tMech + 0.05);
  const GX = [140, 340, 540, 740, 940], GY = [380, 550, 720, 890, 1060];
  const cells = [];
  GY.forEach((y, r) => GX.forEach((x, c) => cells.push([x, y, r, c])));
  const minisM = [];
  cells.forEach(([x, y, r, c], i) => {
    if (r === 2 && c === 2) return;
    if (x > 900 && y > 960) return;            // keep the right rail clear
    const m = tile(L, x, y, 150, 150, { radius: 22, fill: C.ink3 });
    m.add(MINI[i % MINI.length], 0.36);
    minisM.push(m);
  });
  const tM0 = cue('mech:holds') - 0.1;
  minisM.forEach((m, i) => fx.in(tl, m, tM0 + i * 0.045, { dur: 0.3 }));
  for (let i = 0; i < 6; i++) ctx.sfx('pop', tM0 + i * 0.18, { gain: 0.25, pitch: i });
  lobe.lookTo(tl, tM0, -0.8, -0.6); lobe.lookTo(tl, tM0 + 0.6, 0.8, -0.4); lobe.lookTo(tl, tM0 + 1.2, 0, 0.3);
  lobe.surprise(tl, cue('mech:detail') - 0.1, 0.6);
  ctx.sfx('shimmer', cue('mech:detail') - 0.1, { gain: 0.35 });

  // ------------------------------------------------------------ recall vs recognise
  minisM.forEach((m, i) => hide(tl, m, tRecall - 0.15 + (i % 5) * 0.01));
  hide(tl, kM, tRecall - 0.15);
  tl.to(lobe, { y: 1070, scale: 0.75, duration: 0.55, ease: EASE.move }, tRecall - 0.15);
  const pL = tile(L, 300, 640, 400, 420, { fill: C.ink3, radius: 36 });
  pL.appendChild(svg('rect', { x: -110, y: -120, width: 220, height: 220, rx: 22, fill: 'none', stroke: C.mute, 'stroke-width': 8, 'stroke-dasharray': '22 16' }));
  const qm = headline(T, '?', { x: 300, y: 620, size: 190, color: C.mute });
  const lL = label(T, 'NAME IT', { x: 300, y: 905, size: 58, cls: 't-display', color: C.coral });
  const pR = tile(L, 780, 640, 400, 420, { fill: C.ink3, radius: 36 });
  pR.add(umbrellaOpen, 0.85, 0, 10);
  const ckR = checkBadge(pR, 140, -150, 36);
  const lR = label(T, 'SPOT IT', { x: 780, y: 905, size: 58, cls: 't-display', color: C.sun });
  [pL, qm, lL, pR, lR].forEach((n) => gsap.set(n, { autoAlpha: 0 }));
  fx.in(tl, pL, tRecall); fx.in(tl, qm, tRecall + 0.1); fx.in(tl, lL, cue('recall:hard') - 0.15);
  const tSp = cue('recall:spotting') - 0.1;
  fx.in(tl, pR, tSp); fx.in(tl, lR, cue('recall:easy') - 0.15);
  tl.to(ckR, { opacity: 1, duration: 0.2 }, cue('recall:easy') - 0.1);
  ctx.sfx('pop', tRecall, { gain: 0.35 }); ctx.sfx('pop', tSp, { gain: 0.4, pitch: 2 });
  ctx.sfx('ding', cue('recall:easy') - 0.1, { gain: 0.45 });
  lobe.lookTo(tl, tRecall + 0.2, -0.8, -0.5);
  lobe.squint(tl, cue('recall:hard') - 0.1, 0.5);
  lobe.lookTo(tl, tSp, 0.8, -0.5);
  lobe.blink(tl, cue('recall:easy'));

  // ------------------------------------------------------------ the line: a wall of pictures
  [pL, qm, lL, pR, lR, lobe].forEach((n) => hide(tl, n, tLine - 0.12));
  const hL = headline(T, 'YOU COULD NEVER\n*LIST* THEM ALL', { y: 215, size: 78 });
  gsap.set(hL, { autoAlpha: 0 });
  fx.words(tl, hL, tLine, { stagger: 0.08 });
  const minisL = cells.filter(([x, y]) => !(x > 900 && y > 960)).map(([x, y], i) => {
    const m = tile(L, x, y + 20, 150, 150, { radius: 22, fill: C.ink3 });
    m.add(MINI[(i * 5) % MINI.length], 0.36);
    gsap.set(m, { autoAlpha: 0 });
    return m;
  });
  minisL.forEach((m, i) => tl.fromTo(m, { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 0.75, scale: 1, duration: 0.3, ease: EASE.in, immediateRender: false }, tLine + 0.05 + i * 0.03));
  ctx.sfx('rise', tLine + 0.05, { gain: 0.3 });

  // ------------------------------------------------------------ loop: back to frame 0
  hide(tl, hL, tLoop - 0.1);
  minisL.forEach((m) => hide(tl, m, tLoop - 0.1));
  ctx.sfx('swish', tLoop - 0.05, { gain: 0.45 });
  const tBack = Math.min(tLoop + 0.15, END - 0.45);
  back(tl, h0, tBack); back(tl, ap, tBack); back(tl, dotSvg, tBack);
}
