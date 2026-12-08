// The magical number seven (Miller 1956; Cowan 2001, 2010). Format "myth-or-real".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook     frame 0: "HOLD THESE 7 DIGITS" + seven big digit tiles 7 2 9 4 1 8 3; each tile flashes as it is read.
//  2 hold     the digits flip to "?" (the viewer must keep them); headline "HOLD THEM IN YOUR HEAD".
//  3 claim    tiles leave; headline "YOUR MEMORY HOLDS 7 THINGS"; a big sun 7 and "±2".
//  4 guess    "REAL OR MYTH?" with a 1 s countdown ring.
//  5 origin   kicker "WHERE IT CAME FROM"; a paper icon (no reference); then a researcher (cyan) reads,
//             a participant repeats, "ABOUT 7 DIGITS" counts up.
//  6 trick    the hidden tiles come back; Lobe arrives and squints at them.
//  7 chunks   each digit reappears as it is spoken; 7-2-9 slides together into CHUNK 1, 4-1-8-3 into CHUNK 2.
//  8 verdict  OVERSTATED stamp (sun); Lobe surprised.
//  9 blocked  "NO GROUPING" / "NO REPEATING"; seven empty slots, four light up, three fall away; a big 4.
// 10 unit     slot 1 takes "7", slot 2 takes "CAT".
// 11 real     headline "THE LIMIT IS REAL, CLOSER TO 4".
// 12 loop     "Now, what were those seven digits?": the hidden tiles return, then the digits and the frame-0
//             headline come back (the answer is the first line).
import { background, headline, label, kicker, fx, canvas, arrow, ring, Lobe, figure, bigNumber, stamp, place, C, el, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'CAN YOU HOLD\n*ALL SEVEN?*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const DIGITS = ['7', '2', '9', '4', '1', '8', '3'];
const WORDS = ['seven', 'two', 'nine', 'four', 'one', 'eight', 'three'];
const TW = 118, TH = 170, TY = 700;
const X0 = DIGITS.map((_, i) => 138 + i * 134);                       // spread out (frame 0)
const XG = [141, 263, 385, 573, 695, 817, 939];                       // grouped: 7-2-9 | 4-1-8-3

function box(parent, w, h, x, y) {                 // an SVG centred on (x, y) with its origin in the middle
  const s = svg('svg', { width: w, height: h, viewBox: `${-w / 2} ${-h / 2} ${w} ${h}` });
  s.style.overflow = 'visible';
  parent.appendChild(s); place(s, x, y);
  return s;
}

function tile(parent, x, y, text, { w = TW, h = TH, size = 128 } = {}) {
  const n = el('div', '', { width: w + 'px', height: h + 'px', background: C.ink3, border: `5px solid ${C.line}`, borderRadius: '26px' });
  const center = { position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '10px' };
  const d = el('div', 't-display', { ...center, fontSize: size + 'px', color: C.paper }, text);
  const q = el('div', 't-display', { ...center, fontSize: Math.round(size * 0.8) + 'px', color: C.mute }, '?');
  n.append(d, q); parent.appendChild(n); place(n, x, y);
  n.d = d; n.q = q;
  return n;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: '#5468FF' });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // explicit in/out for elements that are also on screen at frame 0 (no build-time gsap.set)
  const back = (n, at, dur = 0.35) => tl.fromTo(n, { autoAlpha: 0, scale: 0.82 }, { autoAlpha: 1, scale: 1, duration: dur, ease: ctx.EASE.in, immediateRender: false }, at);
  const away = (n, at) => tl.to(n, { autoAlpha: 0, scale: 0.9, duration: 0.22, ease: ctx.EASE.out }, at);
  const hideDigit = (t, at) => { tl.to(t.d, { autoAlpha: 0, duration: 0.14 }, at); tl.fromTo(t.q, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.25, ease: ctx.EASE.in, immediateRender: false }, at + 0.08); };
  const showDigit = (t, at) => { tl.to(t.q, { autoAlpha: 0, duration: 0.12 }, at); tl.fromTo(t.d, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: ctx.EASE.in, immediateRender: false }, at + 0.05); };
  const flash = (t, at) => {
    tl.fromTo(t, { borderColor: C.sun }, { borderColor: C.line, duration: 0.7, ease: 'power2.out', immediateRender: false }, at);
    tl.fromTo(t.d, { color: C.sun }, { color: C.paper, duration: 0.7, ease: 'power2.out', immediateRender: false }, at);
    fx.pulse(tl, t, at, { scale: 1.1 });
  };

  // ---------------------------------------------------------- 1 hook (frame 0)
  const h1 = headline(L, 'HOLD THESE\n*7* DIGITS', { y: 250, size: 104 });
  const tiles = DIGITS.map((d, i) => tile(L, X0[i], TY, d));
  tiles.forEach((t) => gsap.set(t.q, { autoAlpha: 0 }));
  tiles.forEach((t, i) => { const at = cue(`hook:${WORDS[i]}`) - 0.06; flash(t, at); ctx.sfx('pop', at, { gain: 0.35, pitch: i }); });
  const prog = box(L, 700, 40, 540, 930);                     // "memorise" bar under the row
  prog.appendChild(svg('rect', { x: -300, y: -6, width: 600, height: 12, rx: 6, fill: 'rgba(244,241,234,.14)' }));
  const progFill = svg('rect', { x: -300, y: -6, width: 0, height: 12, rx: 6, fill: C.sun }); prog.appendChild(progFill);
  const tH0 = cue('hook'), tH1 = cue('hook.end') + 0.1;
  ctx.onFrame((t) => progFill.setAttribute('width', (t > END - 0.7 ? 0 : 600 * clamp((t - tH0) / (tH1 - tH0))).toFixed(1)));

  // ---------------------------------------------------------- 2 hold
  const tHold = cue('hold');
  away(h1, tHold - 0.2); away(prog, tHold - 0.1);
  const h1b = headline(L, 'HOLD THEM IN\nYOUR *HEAD*', { y: 250, size: 104 });
  gsap.set(h1b, { autoAlpha: 0 });
  fx.words(tl, h1b, tHold - 0.05, { stagger: 0.08 });
  tiles.forEach((t, i) => hideDigit(t, cue('hold:hold') + i * 0.07));
  ctx.sfx('swish', cue('hold:hold'), { gain: 0.5 });
  const lock = label(L, 'KEEP THEM UNTIL THE END', { y: 950, size: 30, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lock, cue('hold:head') - 0.1);

  // ---------------------------------------------------------- 3 claim: 7 ± 2
  const tC = cue('claim');
  away(h1b, tC - 0.22); fx.out(tl, lock, tC - 0.22);
  tiles.forEach((t, i) => away(t, tC - 0.22 + i * 0.02));
  ctx.sfx('whoosh', tC - 0.2, { gain: 0.55 });
  const h2 = headline(L, 'YOUR MEMORY\nHOLDS *7* THINGS', { y: 250, size: 98 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tC - 0.05, { stagger: 0.09 });
  const seven = label(L, '7', { x: 470, y: 720, size: 400, color: C.sun, cls: 't-display' });
  fx.in(tl, seven, cue('claim:seven') - 0.1);
  ctx.sfx('thud', cue('claim:seven') - 0.05, { gain: 0.55 });
  const pm = label(L, '±2', { x: 730, y: 640, size: 170, color: C.paper, cls: 't-display' });
  fx.in(tl, pm, cue('claim:plus') - 0.1);
  ctx.sfx('pop', cue('claim:plus') - 0.1, { gain: 0.5 });
  const shared = label(L, 'THE FAMOUS RULE', { y: 1060, size: 30, color: C.cyan, cls: 't-mono' });
  fx.in(tl, shared, cue('claim:heard') - 0.05);

  // ---------------------------------------------------------- 4 guess
  const tG = cue('guess');
  for (const n of [h2, seven, pm, shared]) fx.out(tl, n, tG - 0.2);
  const h3 = headline(L, 'REAL OR *MYTH?*', { y: 250, size: 112 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.words(tl, h3, tG - 0.06, { stagger: 0.12 });
  ctx.sfx('whoosh', tG - 0.1, { gain: 0.6 });
  const cd = box(L, 300, 300, 540, 720);
  const cdr = ring(cd, 0, 0, 110, { width: 16 });
  const qm = label(L, '?', { x: 540, y: 726, size: 150, color: C.sun, cls: 't-display' });
  fx.in(tl, cd, tG + 0.1); fx.in(tl, qm, tG + 0.1);
  const tTh0 = cue('think'), tTh1 = cue('think.end');
  ctx.onFrame((t) => cdr.set((t - tTh0) / (tTh1 - tTh0)));
  ctx.sfx('rise', tTh0, { gain: 0.45 });

  // ---------------------------------------------------------- 5 origin
  const tO = cue('origin');
  for (const n of [h3, cd, qm]) fx.out(tl, n, tO - 0.22);
  ctx.sfx('swish', tO - 0.2, { gain: 0.6 });
  const k1 = kicker(L, 'WHERE IT CAME FROM', { y: 330 });
  fx.in(tl, k1, tO);
  const paper = box(L, 380, 480, 540, 720);
  paper.appendChild(svg('rect', { x: -170, y: -220, width: 340, height: 440, rx: 22, fill: C.paper }));
  paper.appendChild(svg('path', { d: 'M110 -220 L170 -160 L110 -160 Z', fill: '#D8D3C6' }));
  paper.appendChild(svg('rect', { x: -120, y: -160, width: 180, height: 22, rx: 8, fill: C.ink }));
  [[-110, 240], [-70, 240], [-30, 200], [10, 240], [50, 160], [90, 220], [130, 120]].forEach(([y, w]) => paper.appendChild(svg('rect', { x: -120, y, width: w, height: 14, rx: 7, fill: '#B9B5AB' })));
  paper.appendChild(svg('text', { x: 75, y: 170, 'font-family': 'Bricolage', 'font-weight': 800, 'font-size': 120, fill: C.sun, 'text-anchor': 'middle' })).textContent = '7';
  const tP = cue('origin:famous') - 0.1;
  fx.in(tl, paper, tP);
  ctx.sfx('pop', tP, { gain: 0.55 });
  fx.pulse(tl, paper, cue('origin:memory') - 0.05, { scale: 1.05 });
  // people repeat back about seven digits
  const tPe = cue('origin:people') - 0.15;
  tl.to(paper, { autoAlpha: 0, scale: 0.85, duration: 0.22, ease: ctx.EASE.out }, tPe);
  ctx.sfx('swish', tPe, { gain: 0.45 });
  const fR = figure(L, { x: 260, y: 1010, size: 190, color: C.cyan });
  const fP = figure(L, { x: 820, y: 1010, size: 190, color: C.paper });
  const lR = label(L, 'READS', { x: 260, y: 1150, size: 32, color: C.cyan, cls: 't-mono' });
  const lP = label(L, 'REPEATS', { x: 820, y: 1150, size: 32, color: C.paper, cls: 't-mono' });
  fx.in(tl, fR, tPe + 0.12); fx.in(tl, lR, tPe + 0.18);
  fx.in(tl, fP, cue('origin:repeat') - 0.12); fx.in(tl, lP, cue('origin:repeat') - 0.06);
  const arr = arrow(over, 380, 960, 700, 960, { color: C.sun, bend: 0.18 });
  gsap.set(arr, { autoAlpha: 0 });
  tl.set(arr, { autoAlpha: 1 }, cue('origin:repeat') - 0.1);
  fx.draw(tl, arr.path, cue('origin:repeat') - 0.1, 0.4);
  tl.fromTo(arr.head, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1, immediateRender: false }, cue('origin:repeat') + 0.25);
  const about = label(L, 'ABOUT', { y: 470, size: 34, color: C.mute, cls: 't-mono' });
  const num = bigNumber(L, { y: 640, size: 300, from: 0, to: 7, suffix: ' DIGITS' });
  fx.in(tl, about, cue('origin:about') - 0.1);
  fx.in(tl, num, cue('origin:about') - 0.05);
  num.count(tl, cue('origin:about'), 0.7);
  ctx.sfx('rise', cue('origin:about') - 0.1, { gain: 0.45 });

  // ---------------------------------------------------------- 6 trick: people group things
  const tT = cue('trick');
  for (const n of [k1, fR, fP, lR, lP, arr, about, num]) fx.out(tl, n, tT - 0.22);
  ctx.sfx('whoosh', tT - 0.15, { gain: 0.55 });
  tiles.forEach((t, i) => back(t, cue('trick:group') - 0.15 + i * 0.05));
  const k2 = kicker(L, 'YOUR SEVEN DIGITS', { y: 470 });
  fx.in(tl, k2, cue('trick:group') - 0.1);
  const lobe = Lobe(L, { x: 170, y: 1060, size: 190 });
  lobe.idle(ctx, { amp: 6 });
  fx.in(tl, lobe, cue('trick:you') - 0.15);
  lobe.lookTo(tl, cue('trick:you'), 0.8, -1, 0.3);
  lobe.squint(tl, cue('trick:too') - 0.1, 0.6);

  // ---------------------------------------------------------- 7 chunks
  const tK = cue('chunks');
  tiles.forEach((t, i) => { const at = cue(`chunks:${WORDS[i]}`) - 0.08; showDigit(t, at); ctx.sfx('pop', at, { gain: 0.3, pitch: i }); });
  const tA = cue('chunks:nine.end') + 0.02, tB = cue('chunks:three.end') + 0.02;
  [0, 1, 2].forEach((i) => tl.to(tiles[i], { x: XG[i], duration: 0.4, ease: ctx.EASE.move }, tA));
  [3, 4, 5, 6].forEach((i) => tl.to(tiles[i], { x: XG[i], duration: 0.4, ease: ctx.EASE.move }, tA));
  const grp = (cx, w, txt) => {
    const o = el('div', '', { width: w + 'px', height: TH + 34 + 'px', border: `7px solid ${C.sun}`, borderRadius: '38px' });
    L.appendChild(o); place(o, cx, TY);
    const lb = label(L, txt, { x: cx, y: TY + 160, size: 52, color: C.sun, cls: 't-display' });
    return [o, lb];
  };
  const [gA, gAl] = grp(263, 392, 'CHUNK 1');
  const [gB, gBl] = grp(756, 514, 'CHUNK 2');
  fx.in(tl, gA, tA + 0.3, { from: 0.9, y: 0 }); fx.in(tl, gAl, tA + 0.35);
  ctx.sfx('thud', tA + 0.3, { gain: 0.5 });
  fx.in(tl, gB, tB + 0.05, { from: 0.9, y: 0 }); fx.in(tl, gBl, tB + 0.1);
  ctx.sfx('thud', tB + 0.05, { gain: 0.5, pitch: 2 });
  fx.out(tl, k2, tK + 0.2);
  const two = cue('chunks:two#2') - 0.05;
  fx.pulse(tl, gA, two, { scale: 1.05 }); fx.pulse(tl, gB, two + 0.15, { scale: 1.05 });
  lobe.lookTo(tl, cue('chunks:four') - 0.1, 1, -0.6, 0.3);
  lobe.blink(tl, cue('chunks:chunks'));

  // ---------------------------------------------------------- 8 verdict: overstated
  const tV = cue('verdict');
  for (const n of [gA, gAl, gB, gBl]) fx.out(tl, n, tV - 0.22);
  tiles.forEach((t) => away(t, tV - 0.22));
  tiles.forEach((t, i) => { tl.set(t, { x: X0[i] }, tV + 0.2); tl.set(t.d, { autoAlpha: 0 }, tV + 0.2); tl.set(t.q, { autoAlpha: 1 }, tV + 0.2); });
  const st = stamp(L, 'OVERSTATED', { y: 700, size: 132, color: C.sun });
  fx.stamp(tl, st, cue('verdict:overstated') - 0.12);
  ctx.sfx('thud', cue('verdict:overstated') - 0.02, { gain: 1 });
  lobe.lookTo(tl, tV, 1, -0.7, 0.25);
  lobe.surprise(tl, cue('verdict:overstated'), 0.6);

  // ---------------------------------------------------------- 9 blocked: about four
  const tBl = cue('blocked');
  fx.out(tl, st, tBl - 0.2);
  const noG = label(L, 'NO GROUPING', { x: 300, y: 420, size: 58, color: C.coral, cls: 't-display' });
  const noR = label(L, 'NO REPEATING', { x: 780, y: 420, size: 58, color: C.coral, cls: 't-display' });
  fx.in(tl, noG, cue('blocked:grouping') - 0.12); ctx.sfx('pop', cue('blocked:grouping') - 0.12, { gain: 0.5 });
  fx.in(tl, noR, cue('blocked:repeating') - 0.12); ctx.sfx('pop', cue('blocked:repeating') - 0.12, { gain: 0.5, pitch: 2 });
  const SX7 = X0, SX4 = [210, 430, 650, 870];
  const slots = SX7.map((x, i) => {
    const s = el('div', '', { width: TW + 'px', height: TH + 'px', border: `5px dashed ${C.mute}`, borderRadius: '26px', background: 'rgba(28,37,80,.55)' });
    L.appendChild(s); place(s, x, 760);
    return s;
  });
  slots.forEach((s, i) => fx.in(tl, s, cue('blocked:researchers') - 0.1 + i * 0.05, { y: 0 }));
  const tHoldW = cue('blocked:hold') - 0.1;
  slots.forEach((s, i) => {
    if (i < 4) {
      tl.to(s, { x: SX4[i], width: 180, borderColor: C.sun, borderStyle: 'solid', duration: 0.5, ease: ctx.EASE.move }, tHoldW + i * 0.06);
    } else {
      tl.to(s, { autoAlpha: 0, y: '+=60', duration: 0.35, ease: 'power2.in' }, tHoldW + (i - 4) * 0.06);
    }
  });
  ctx.sfx('drop', tHoldW + 0.1, { gain: 0.4 });
  const four = label(L, '4', { x: 540, y: 1050, size: 200, color: C.sun, cls: 't-display' });
  fx.in(tl, four, cue('blocked:four') - 0.1);
  ctx.sfx('ding', cue('blocked:four') - 0.05, { gain: 0.6 });
  lobe.lookTo(tl, cue('blocked:four') - 0.1, 1, -0.2, 0.25);

  // ---------------------------------------------------------- 10 unit: a chunk can be a digit or a word
  const tU = cue('unit');
  fx.out(tl, noG, tU - 0.2); fx.out(tl, noR, tU - 0.2); fx.out(tl, four, tU - 0.2);
  const k3 = kicker(L, 'ONE CHUNK =', { y: 430 });
  fx.in(tl, k3, tU);
  const inA = label(L, '7', { x: SX4[0], y: 768, size: 128, color: C.paper, cls: 't-display' });
  const inB = label(L, 'CAT', { x: SX4[1], y: 768, size: 82, color: C.paper, cls: 't-display' });
  fx.in(tl, inA, cue('unit:digit') - 0.1); ctx.sfx('pop', cue('unit:digit') - 0.1, { gain: 0.5 });
  fx.in(tl, inB, cue('unit:word') - 0.1); ctx.sfx('pop', cue('unit:word') - 0.1, { gain: 0.5, pitch: 3 });
  lobe.lookTo(tl, cue('unit:word') - 0.1, 0.6, -0.4, 0.25);

  // ---------------------------------------------------------- 11 the limit is real, closer to four
  const tR = cue('real');
  fx.out(tl, k3, tR - 0.2);
  const h4 = headline(L, 'THE LIMIT IS REAL,\nCLOSER TO *4*', { y: 290, size: 92 });
  gsap.set(h4, { autoAlpha: 0 });
  fx.words(tl, h4, tR - 0.05, { stagger: 0.16 });
  ctx.sfx('thud', cue('real:four') - 0.05, { gain: 0.6 });
  slots.slice(0, 4).forEach((s, i) => fx.pulse(tl, s, cue('real:four') - 0.05 + i * 0.06, { scale: 1.08 }));
  lobe.lookTo(tl, tR, 0.6, -1, 0.3);
  lobe.blink(tl, cue('real:four') + 0.1);

  // ---------------------------------------------------------- 12 loop: what were the seven digits?
  const tL = cue('loop');
  for (const n of [h4, inA, inB, ...slots.slice(0, 4)]) fx.out(tl, n, tL - 0.22);
  ctx.sfx('swish', tL - 0.2, { gain: 0.5 });
  tiles.forEach((t, i) => back(t, tL - 0.05 + i * 0.05));
  lobe.lookTo(tl, tL + 0.1, 0.9, -0.9, 0.3);
  fx.out(tl, lobe, cue('loop:digits') + 0.1);
  // the answer: the digits and the frame-0 headline come back by END
  const tAns = END - 0.6;
  tiles.forEach((t, i) => { tl.to(t.q, { autoAlpha: 0, duration: 0.12 }, tAns + i * 0.03); tl.to(t.d, { autoAlpha: 1, duration: 0.2 }, tAns + 0.05 + i * 0.03); });
  tl.set(h1, { scale: 0.9 }, tAns - 0.05);
  tl.to(h1, { autoAlpha: 1, scale: 1, duration: 0.35, ease: ctx.EASE.in }, tAns);
  tl.set(prog, { scale: 1 }, tAns - 0.05);
  tl.to(prog, { autoAlpha: 1, duration: 0.3 }, tAns);
}
