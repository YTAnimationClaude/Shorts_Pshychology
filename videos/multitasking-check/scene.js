// Multitasking: real or myth? (task switching; switch costs). Format "myth-or-real", opened as a try-it.
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook     frame 0: "COUNT 1 TO 10 OUT LOUD"; ten tiles 1–10 (sun digits) in two rows; two empty time tracks below:
//             ONE BY ONE / MIXED.
//  2 count    a highlight steps through 1–10; the ONE BY ONE track fills with sun segments.
//  3 letters  headline "NOW A TO J"; the tiles flip to A–J (cyan).
//  4 say      highlight steps A–J; the same track keeps filling (cyan segments).
//  5 mix      headline "NOW MIX THEM"; ten tiles out, twenty in: 1 A 2 B … 10 J in four rows; the first four follow the voice.
//  6 mixing   highlight steps on, hesitating at each switch; the MIXED track fills with segments split by coral gaps.
//  7 slow     the MIXED track pulses, a coral bracket marks the extra; Lobe drops in at the top and squints at it.
//  8 claim    kicker "PEOPLE SAY"; headline "MULTITASKING IS A MYTH", then "YOUR BRAIN CAN'T DO TWO THINGS AT ONCE";
//             Lobe centre with a "1" card and an "A" card bobbing on either side.
//  9 guess    "REAL OR MYTH?" + countdown ring during the 1 s think hold.
// 10 lab      kicker "IN THE LAB"; a screen panel that switches between a NUMBER task (7) and a LETTER task (E); a participant.
// 11 cost     a time line of task blocks A B A B…; coral SWITCH gaps open between them; label "+ A FRACTION OF A SECOND";
//             coral X marks on "mistakes".
// 12 harder   headline "HARDER TASKS, BIGGER COST"; the gaps widen.
// 13 verdict  "MOSTLY" + REAL stamp (mint); Lobe bottom-left, surprised.
// 14 catch    kicker "ONE CATCH"; two lanes running at the same time: WALK (steps) and TALK (a sound wave); "SIDE BY SIDE".
// 15 attend   kicker "NEEDS ATTENTION?"; a big toggle switch 1 | A; Lobe below it.
// 16 toggle   headline "IT TOGGLES"; the knob flips back and forth.
// 17 loop     toggle and Lobe out; the ten tiles 1–10 and the empty tracks come back; frame-0 headline returns.
import { background, headline, label, kicker, fx, canvas, ring, Lobe, figure, panel, stamp, place, C, svg, clamp, lerp } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'NOW *MIX* THEM' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const FONT = 'font-family:Bricolage;font-weight:800;font-stretch:85%;';
const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, k) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
const RGB = { ink3: hex(C.ink3), ink2: hex(C.ink2), sun: hex(C.sun), cyan: hex(C.cyan), ink: hex(C.ink), mute: hex(C.mute) };

function box(parent, w, h, x, y) {                 // an SVG centred on (x, y) with its origin in the middle
  const s = svg('svg', { width: w, height: h, viewBox: `${-w / 2} ${-h / 2} ${w} ${h}` });
  s.style.overflow = 'visible';
  parent.appendChild(s); place(s, x, y);
  return s;
}

// A tile: rounded square + one character. state(t) is driven per frame.
function tile(root, x, y, ch, colorKey, size = 140) {
  const g = svg('g', { transform: `translate(${x} ${y})` });
  const inner = svg('g', {});
  const r = svg('rect', { x: -size / 2, y: -size / 2, width: size, height: size, rx: 30, fill: C.ink3 });
  const t = svg('text', { x: 0, y: size * 0.27, 'text-anchor': 'middle', style: `${FONT}font-size:${size * 0.66}px;`, fill: C[colorKey] });
  t.textContent = ch;
  inner.append(r, t); g.appendChild(inner); root.appendChild(g);
  gsap.set(g, { transformOrigin: '50% 50%' });
  return { g, inner, r, t, col: colorKey, x, y };
}
// v: -1 = not reached yet, 0..1 = active glow, 2 = done
function paintTile(T, act, done) {
  const base = done ? RGB.ink2 : RGB.ink3;
  T.r.setAttribute('fill', mix(base, RGB[T.col], act));
  T.t.setAttribute('fill', mix(done ? mix(RGB[T.col], RGB.ink2, 0.55).match(/\d+/g).map(Number) : RGB[T.col], RGB.ink, act));
  T.inner.setAttribute('transform', `scale(${(1 + 0.08 * act).toFixed(3)})`);
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: '#5468FF' });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- tiles
  const GRID = box(L, 1080, 1000, 540, 700);       // origin at (540, 700)
  const STEP = 180;
  const set1 = [];
  for (let i = 0; i < 10; i++) set1.push(tile(GRID, (i % 5 - 2) * STEP, (Math.floor(i / 5) - 0.5) * STEP - 30, String(i + 1), 'sun', 160));
  const LET = 'ABCDEFGHIJ';
  const set2 = [];
  for (let i = 0; i < 20; i++) {
    const isNum = i % 2 === 0, k = Math.floor(i / 2);
    set2.push(tile(GRID, (i % 5 - 2) * STEP, (Math.floor(i / 5) - 1.5) * STEP - 30, isNum ? String(k + 1) : LET[k], isNum ? 'sun' : 'cyan', 158));
  }
  set2.forEach((T) => gsap.set(T.g, { autoAlpha: 0 }));

  // highlight times
  const tCount = cue('count'), tCountE = cue('count.end'), tSay = cue('say'), tSayE = cue('say.end');
  const tLetters = cue('letters'), tMix = cue('mix'), tMixing = cue('mixing'), tSlow = cue('slow');
  const tC = set1.map((_, i) => tCount + 0.05 + i * (tCountE - tCount - 0.15) / 10);
  const tA = set1.map((_, i) => tSay + 0.05 + i * (tSayE - tSay - 0.15) / 10);
  // mixed: first four on the spoken words, the rest over the hold, hesitating at each switch
  const tM = [cue('mix:One') - 0.05, cue('mix:A') - 0.05, cue('mix:two') - 0.05, cue('mix:B') - 0.05];
  { const t0 = tMixing + 0.05, t1 = tSlow - 0.2; const w = []; for (let i = 4; i < 20; i++) w.push(i % 2 ? 1.25 : 0.8);
    const sum = w.reduce((a, b) => a + b, 0); let acc = t0; w.forEach((x) => { tM.push(acc); acc += (t1 - t0) * x / sum; }); }
  const HL = 0.32;                                // how long a tile stays lit
  const glow = (t, at) => (t < at ? -1 : t < at + HL ? Math.sin(clamp((t - at) / HL) * Math.PI) : 2);

  // the tiles' faces are a pure function of time (A–J between the flips)
  const tFlip1 = cue('letters:A') - 0.25, tLoopBack = cue('loop:count') - 0.4;
  ctx.onFrame((t) => {
    const letters = t >= tFlip1 + 0.09 && t < tLoopBack;
    set1.forEach((T, i) => {
      const l = t >= tFlip1 + i * 0.03 + 0.09 && t < tLoopBack;
      T.t.textContent = l ? LET[i] : String(i + 1); T.col = l ? 'cyan' : 'sun';
      let act = 0, done = false;
      if (t < tLetters - 0.3) { const g = glow(t, tC[i]); act = g > 0 && g <= 1 ? g : 0; done = g === 2; }
      else if (letters) { const g = glow(t, tA[i]); act = g > 0 && g <= 1 ? g : 0; done = g === 2; }
      paintTile(T, act, done);
    });
    set2.forEach((T, i) => { const g = glow(t, tM[i]); paintTile(T, g > 0 && g <= 1 ? g : 0, g === 2); });
  });
  set1.forEach((T, i) => {
    const a = tFlip1 + i * 0.03;
    tl.fromTo(T.g, { scaleY: 1 }, { scaleY: 0, duration: 0.09, ease: 'power2.in', immediateRender: false }, a);
    tl.to(T.g, { scaleY: 1, duration: 0.12, ease: 'power2.out' }, a + 0.09);
  });
  ctx.sfx('swish', tFlip1, { gain: 0.45 });

  // ---------------------------------------------------------- time tracks (frame 0, empty)
  const TR = box(L, 1000, 200, 540, 1125);        // origin (540, 1125)
  const TX0 = -230, TY = [-38, 42];
  const trackLbl = [label(L, 'ONE BY ONE', { x: 190, y: 1125 + TY[0], size: 30, color: C.mute, cls: 't-mono' }),
                    label(L, 'MIXED', { x: 190, y: 1125 + TY[1], size: 30, color: C.mute, cls: 't-mono' })];
  TY.forEach((y) => TR.appendChild(svg('rect', { x: TX0, y: y - 15, width: 690, height: 30, rx: 15, fill: 'rgba(244,241,234,.10)' })));
  const seg1 = [], seg2 = [];
  for (let i = 0; i < 20; i++) {                  // 10 digits then 10 letters, no gaps
    const r = svg('rect', { x: TX0 + i * 15, y: TY[0] - 15, width: 15, height: 30, fill: i < 10 ? C.sun : C.cyan, opacity: 0 });
    TR.appendChild(r); seg1.push(r);
  }
  for (let i = 0; i < 20; i++) {                  // alternating, with coral switch gaps
    const x = TX0 + i * 24;
    const r = svg('rect', { x, y: TY[1] - 15, width: 18, height: 30, fill: i % 2 ? C.cyan : C.sun, opacity: 0 });
    TR.appendChild(r); seg2.push(r);
    if (i) { const g = svg('rect', { x: x - 6, y: TY[1] - 15, width: 6, height: 30, fill: C.coral, opacity: 0 }); TR.appendChild(g); r.gap = g; }
  }
  const tTrackOut = cue('claim') - 0.22, tTrackBack = cue('loop:count') - 0.3;
  ctx.onFrame((t) => {
    const live = t < tTrackOut + 0.3;
    seg1.forEach((r, i) => r.setAttribute('opacity', live && t >= (i < 10 ? tC[i] : tA[i - 10]) ? 1 : 0));
    seg2.forEach((r, i) => { const on = live && t >= tM[i] ? 1 : 0; r.setAttribute('opacity', on); if (r.gap) r.gap.setAttribute('opacity', on); });
  });

  // ---------------------------------------------------------- 1 hook (frame 0)
  const h1 = headline(L, 'COUNT *1* *TO* *10*\nOUT LOUD', { y: 236, size: 92 });
  fx.pulse(tl, h1, cue('hook:Go') - 0.05, { scale: 1.06 });
  ctx.sfx('pop', cue('hook:Go') - 0.05, { gain: 0.55 });

  // ---------------------------------------------------------- 3 letters
  fx.out(tl, h1, tLetters - 0.2);
  const h2 = headline(L, 'NOW *A* *TO* *J*', { y: 236, size: 108 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tLetters + 0.04, { stagger: 0.09 });

  // ---------------------------------------------------------- 5 mix
  fx.out(tl, h2, tMix - 0.2);
  const h3 = headline(L, 'NOW *MIX* THEM', { y: 236, size: 108 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.words(tl, h3, tMix + 0.04, { stagger: 0.09 });
  ctx.sfx('whoosh', tMix - 0.1, { gain: 0.55 });
  set1.forEach((T, i) => tl.to(T.g, { autoAlpha: 0, scale: 0.8, duration: 0.2, ease: 'power2.in' }, tMix - 0.15 + i * 0.012));
  set2.forEach((T, i) => tl.fromTo(T.g, { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: ctx.EASE.in, immediateRender: false }, tMix + i * 0.018));

  // ---------------------------------------------------------- 7 slow
  fx.out(tl, h3, tSlow - 0.2);
  const brk = svg('path', { d: '', fill: 'none', stroke: C.coral, 'stroke-width': 7, 'stroke-linecap': 'round' });
  over.appendChild(brk);
  { const x0 = 540 + TX0 + 300, x1 = 540 + TX0 + 20 * 24 - 6, y = 1125 + TY[1] + 30;
    brk.setAttribute('d', `M${x0} ${y - 10} L${x0} ${y} L${x1} ${y} L${x1} ${y - 10}`); }
  gsap.set(brk, { autoAlpha: 0 });
  const extra = label(L, 'EXTRA', { x: 540 + TX0 + 390, y: 1125 + TY[1] + 62, size: 32, color: C.coral, cls: 't-mono' });
  fx.in(tl, brk, cue('slow:Slower') - 0.05, { from: 1, y: 0 }); fx.in(tl, extra, cue('slow:Slower'));
  fx.pulse(tl, trackLbl[1], cue('slow:Slower'), { scale: 1.15 });
  ctx.sfx('brake', cue('slow:Slower') - 0.1, { gain: 0.55 });
  const lobe = Lobe(L, { x: 540, y: 205, size: 150 });
  lobe.idle(ctx, { amp: 6 });
  fx.in(tl, lobe, tSlow - 0.1);
  lobe.look(0, 1);
  lobe.squint(tl, cue('slow:right') - 0.1, 0.6);

  // ---------------------------------------------------------- 8 claim
  const tCl = cue('claim');
  for (const n of [GRID, TR, ...trackLbl, brk, extra]) fx.out(tl, n, tCl - 0.22);
  ctx.sfx('swish', tCl - 0.2, { gain: 0.55 });
  tl.to(lobe, { x: 540, y: 860, scale: 1.7, duration: 0.6, ease: ctx.EASE.move }, tCl - 0.15);
  lobe.lookTo(tl, tCl, 0, -1, 0.3);
  const k1 = kicker(L, 'PEOPLE SAY', { y: 330 });
  fx.in(tl, k1, tCl);
  const hc1 = headline(L, 'MULTITASKING\nIS A _MYTH_', { y: 500, size: 100 });
  gsap.set(hc1, { autoAlpha: 0 });
  fx.words(tl, hc1, cue('claim:multitasking') - 0.1, { stagger: 0.1 });
  const tYour = cue('claim:Your') - 0.15;
  fx.out(tl, hc1, tYour - 0.2);
  const hc2 = headline(L, "YOUR BRAIN CAN'T DO\n*TWO* *THINGS* AT ONCE", { y: 500, size: 84 });
  gsap.set(hc2, { autoAlpha: 0 });
  fx.words(tl, hc2, tYour + 0.06, { stagger: 0.06 });
  // two task cards beside Lobe
  const card = (ch, col, x) => { const s = box(L, 170, 170, x, 880); s.appendChild(svg('rect', { x: -70, y: -70, width: 140, height: 140, rx: 30, fill: C.ink3, stroke: col, 'stroke-width': 6 }));
    const t = svg('text', { x: 0, y: 32, 'text-anchor': 'middle', style: `${FONT}font-size:96px;`, fill: col }); t.textContent = ch; s.appendChild(t); return s; };
  const cardN = card('1', C.sun, 230), cardL = card('A', C.cyan, 850);
  fx.in(tl, cardN, cue('claim:two') - 0.15); fx.in(tl, cardL, cue('claim:things') - 0.15);
  ctx.sfx('pop', cue('claim:two') - 0.15, { gain: 0.5 }); ctx.sfx('pop', cue('claim:things') - 0.15, { gain: 0.5, pitch: 3 });
  ctx.onFrame((t) => { const b = Math.sin(t * 3.4) * 14; gsap.set(cardN, { y: 880 + b }); gsap.set(cardL, { y: 880 - b }); });
  lobe.lookTo(tl, cue('claim:two') - 0.1, -1, 0.2, 0.2);
  lobe.lookTo(tl, cue('claim:things') - 0.1, 1, 0.2, 0.2);
  lobe.lookTo(tl, cue('claim:once') - 0.1, -1, 0.2, 0.2);

  // ---------------------------------------------------------- 9 guess
  const tG = cue('guess');
  fx.out(tl, hc2, tG - 0.2); fx.out(tl, k1, tG - 0.2);
  const hg = headline(L, 'REAL OR *MYTH?*', { y: 236, size: 112 });
  gsap.set(hg, { autoAlpha: 0 });
  fx.words(tl, hg, tG - 0.06, { stagger: 0.12 });
  ctx.sfx('whoosh', tG - 0.1, { gain: 0.6 });
  const cd = box(L, 200, 200, 540, 520);
  const cdr = ring(cd, 0, 0, 62, { width: 12 });
  const qm = label(L, '?', { x: 540, y: 524, size: 84, color: C.sun, cls: 't-display' });
  fx.in(tl, cd, tG + 0.1); fx.in(tl, qm, tG + 0.1);
  const tTh0 = cue('think'), tTh1 = cue('think.end');
  ctx.onFrame((t) => cdr.set((t - tTh0) / (tTh1 - tTh0)));
  ctx.sfx('rise', tTh0, { gain: 0.45 });
  lobe.lookTo(tl, tG, 0, -1, 0.25);

  // ---------------------------------------------------------- 10 lab
  const tL = cue('lab');
  for (const n of [hg, cd, qm, cardN, cardL, lobe]) fx.out(tl, n, tL - 0.22);
  ctx.sfx('swish', tL - 0.2, { gain: 0.55 });
  const k2 = kicker(L, 'IN THE LAB', { y: 330 });
  fx.in(tl, k2, tL);
  const scr = panel(L, { x: 540, y: 580, w: 760, h: 380 });
  fx.in(tl, scr, tL + 0.05, { from: 0.9 });
  const taskA = [label(L, 'ODD OR EVEN?', { y: 470, size: 34, color: C.sun, cls: 't-mono' }), label(L, '7', { y: 610, size: 190, color: C.sun, cls: 't-display' })];
  const taskB = [label(L, 'VOWEL?', { y: 470, size: 34, color: C.cyan, cls: 't-mono' }), label(L, 'E', { y: 610, size: 190, color: C.cyan, cls: 't-display' })];
  taskA.forEach((n) => fx.in(tl, n, tL + 0.15));
  gsap.set(taskB, { autoAlpha: 0 });
  const swaps = [cue('lab:switch') - 0.05, cue('lab:two') - 0.05, cue('lab:tasks') + 0.1, cue('cost:switch') - 0.05, cue('cost:second') - 0.05, cue('cost:mistakes') - 0.05];
  swaps.forEach((at, i) => {
    const [from, to] = i % 2 ? [taskB, taskA] : [taskA, taskB];
    tl.to(from, { autoAlpha: 0, duration: 0.08 }, at);
    tl.fromTo(to, { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 0.18, ease: ctx.EASE.in, immediateRender: false }, at + 0.08);
  });
  ctx.sfx('tick', swaps[0], { gain: 0.6 }); ctx.sfx('tick', swaps[1], { gain: 0.6, pitch: 3 });
  const who = figure(L, { x: 540, y: 950, size: 170 });
  fx.in(tl, who, tL + 0.25);

  // ---------------------------------------------------------- 11 cost: the time line
  const tCo = cue('cost');
  fx.out(tl, who, tCo - 0.2);
  const TL = box(L, 1000, 160, 540, 960);
  const NB = 6, blocks = [], gaps = [];
  for (let i = 0; i < NB; i++) {
    const b = svg('rect', { y: -38, height: 76, rx: 16, fill: i % 2 ? C.cyan : C.sun }); TL.appendChild(b); blocks.push(b);
    const tx = svg('text', { y: 18, 'text-anchor': 'middle', style: `${FONT}font-size:52px;`, fill: C.ink }); tx.textContent = i % 2 ? 'B' : 'A'; TL.appendChild(tx); b.tx = tx;
    if (i) { const g = svg('rect', { y: -38, height: 76, rx: 8, fill: C.coral }); TL.appendChild(g); gaps.push(g); }
  }
  const tOpen = cue('cost:switch') - 0.1, tWide = cue('harder:bigger') - 0.15;
  const layout = (gw) => {
    const bw = 96, total = NB * bw + (NB - 1) * gw; let x = -total / 2;
    blocks.forEach((b, i) => { b.setAttribute('x', x); b.setAttribute('width', bw); b.tx.setAttribute('x', x + bw / 2); x += bw;
      if (i < NB - 1) { gaps[i].setAttribute('x', x + 3); gaps[i].setAttribute('width', Math.max(0, gw - 6)); x += gw; } });
  };
  ctx.onFrame((t) => layout(lerp(lerp(0, 40, smooth((t - tOpen) / 0.4)), 72, smooth((t - tWide) / 0.45))));
  fx.in(tl, TL, tCo - 0.1, { from: 0.9 });
  ctx.sfx('pop', tOpen, { gain: 0.5 });
  const kSw = label(L, 'SWITCH', { x: 540, y: 875, size: 32, color: C.coral, cls: 't-mono' });
  fx.in(tl, kSw, tOpen + 0.1);
  const frac = label(L, '+ A FRACTION OF A SECOND', { y: 1060, size: 40, color: C.coral });
  fx.in(tl, frac, cue('cost:fraction') - 0.1);
  const xs = [1, 4].map((i) => { const x = label(L, '×', { x: 0, y: 0, size: 90, color: C.coral, cls: 't-display' }); return { x, i }; });
  const xPos = (i, gw) => { const bw = 96, total = NB * bw + (NB - 1) * gw; return 540 - total / 2 + i * (bw + gw) + bw / 2; };
  xs.forEach(({ x, i }, k) => { place(x, xPos(i, 40), 890); gsap.set(x, { autoAlpha: 0 }); fx.in(tl, x, cue('cost:mistakes') - 0.05 + k * 0.15, { from: 1.6, y: 0 }); });
  ctx.onFrame((t) => xs.forEach(({ x, i }) => gsap.set(x, { x: xPos(i, lerp(40, 72, smooth((t - tWide) / 0.45))) })));
  ctx.sfx('thud', cue('cost:mistakes') - 0.05, { gain: 0.5 });

  // ---------------------------------------------------------- 12 harder
  const tH = cue('harder');
  fx.out(tl, k2, tH - 0.2);
  const hh = headline(L, 'HARDER TASKS,\nBIGGER *COST*', { y: 236, size: 92 });
  gsap.set(hh, { autoAlpha: 0 });
  fx.words(tl, hh, tH - 0.05, { stagger: 0.08 });
  ctx.sfx('thud', tWide, { gain: 0.6 });
  fx.pulse(tl, frac, tWide + 0.1, { scale: 1.1 });

  // ---------------------------------------------------------- 13 verdict
  const tV = cue('verdict');
  for (const n of [hh, scr, ...taskA, ...taskB, TL, kSw, frac, ...xs.map((o) => o.x)]) fx.out(tl, n, tV - 0.22);
  const kM = label(L, 'MOSTLY', { y: 500, size: 64, color: C.mint, cls: 't-display' });
  fx.in(tl, kM, cue('verdict:mostly') - 0.1);
  const st = stamp(L, 'REAL', { y: 680, size: 190, color: C.mint });
  fx.stamp(tl, st, cue('verdict:real') - 0.12);
  ctx.sfx('thud', cue('verdict:real') - 0.02, { gain: 1 });
  const LB = { x: 170, y: 1040 };
  tl.fromTo(lobe, { autoAlpha: 0, x: LB.x, y: LB.y + 26, scale: 0.9 }, { autoAlpha: 1, y: LB.y, scale: 1.27, duration: 0.38, ease: ctx.EASE.in, immediateRender: false }, tV - 0.05);
  lobe.lookTo(tl, tV + 0.05, 1, -1, 0.2);
  lobe.surprise(tl, cue('verdict:real'), 0.5);

  // ---------------------------------------------------------- 14 catch: practiced habits side by side
  const tK = cue('catch');
  fx.out(tl, st, tK - 0.2); fx.out(tl, kM, tK - 0.2);
  ctx.sfx('swish', tK - 0.2, { gain: 0.5 });
  const k3 = kicker(L, 'ONE CATCH', { y: 330 });
  fx.in(tl, k3, tK);
  const lanes = box(L, 940, 400, 540, 650);
  const laneY = [-90, 90];
  laneY.forEach((y) => lanes.appendChild(svg('rect', { x: -440, y: y - 62, width: 880, height: 124, rx: 30, fill: C.ink3 })));
  const walkL = label(L, 'WALK', { x: 200, y: 650 + laneY[0], size: 46, color: C.sun, cls: 't-display' });
  const talkL = label(L, 'TALK', { x: 200, y: 650 + laneY[1], size: 46, color: C.cyan, cls: 't-display' });
  const steps = [], wave = [];
  for (let i = 0; i < 9; i++) { const c = svg('ellipse', { cx: -150 + i * 64, cy: laneY[0] + (i % 2 ? 20 : -20), rx: 17, ry: 11, fill: C.sun }); lanes.appendChild(c); steps.push(c); }
  for (let i = 0; i < 26; i++) { const r = svg('rect', { x: -160 + i * 22, width: 10, rx: 5, fill: C.cyan }); lanes.appendChild(r); wave.push(r); }
  const tLanes = tK + 0.1, tLanesOut = cue('attend') - 0.22;
  ctx.onFrame((t) => {
    const p = t - tLanes;
    steps.forEach((c, i) => { const ph = ((p * 2.2 - i * 0.25) % 2.25 + 2.25) % 2.25; c.setAttribute('opacity', p > 0 ? clamp(1 - ph / 1.6) * 0.9 + 0.1 : 0); });
    wave.forEach((r, i) => { const a = p > 0 ? 10 + 34 * Math.abs(Math.sin(p * 5.1 + i * 0.7) * Math.sin(p * 1.7 + i * 0.31)) : 0; r.setAttribute('y', laneY[1] - a); r.setAttribute('height', 2 * a); });
  });
  for (const n of [lanes, walkL, talkL]) fx.in(tl, n, tLanes, { from: 0.9 });
  const tw = label(L, 'WELL-PRACTICED', { x: 600, y: 920, size: 40, color: C.paper, cls: 't-mono' });
  fx.in(tl, tw, cue('catch:well-practiced') - 0.1);
  const sbs = label(L, 'SIDE BY SIDE', { x: 600, y: 1000, size: 60, color: C.mint, cls: 't-display' });
  fx.in(tl, sbs, cue('catch:side') - 0.1);
  ctx.sfx('ding', cue('catch:side') - 0.1, { gain: 0.5 });
  lobe.lookTo(tl, tK + 0.1, 1, -0.6, 0.3);

  // ---------------------------------------------------------- 15 attend: one switch
  const tAt = cue('attend');
  for (const n of [k3, lanes, walkL, talkL, tw, sbs]) fx.out(tl, n, tLanesOut);
  ctx.sfx('swish', tLanesOut, { gain: 0.5 });
  const k4 = kicker(L, 'NEEDS YOUR ATTENTION?', { y: 330, color: C.coral });
  fx.in(tl, k4, cue('attend:attention') - 0.15);
  const SW = box(L, 600, 260, 540, 680);
  SW.appendChild(svg('rect', { x: -250, y: -100, width: 500, height: 200, rx: 100, fill: C.ink3, stroke: C.line, 'stroke-width': 6 }));
  const knob = svg('circle', { cx: -150, cy: 0, r: 82, fill: C.sun }); SW.appendChild(knob);
  const kt = svg('text', { x: -150, y: 30, 'text-anchor': 'middle', style: `${FONT}font-size:90px;`, fill: C.ink }); kt.textContent = '1'; SW.appendChild(kt);
  fx.in(tl, SW, tAt + 0.05, { from: 0.85 });
  const flips = [cue('attend:split') - 0.1, cue('toggle:toggles') - 0.1, cue('toggle:toggles') + 0.3, cue('toggle.end') + 0.2, cue('loop:toggle') - 0.1];
  ctx.onFrame((t) => {
    let side = 0, k = 0;
    flips.forEach((f) => { if (t >= f) { side = 1 - side; } });
    const last = flips.filter((f) => t >= f).pop();
    k = last === undefined ? 1 : smooth((t - last) / 0.18);
    const from = side ? -150 : 150, to = side ? 150 : -150;
    const x = last === undefined ? -150 : lerp(from, to, k);
    knob.setAttribute('cx', x.toFixed(1)); kt.setAttribute('x', x.toFixed(1));
    const right = x > 0; knob.setAttribute('fill', right ? C.cyan : C.sun); kt.textContent = right ? 'A' : '1';
  });
  flips.forEach((f, i) => ctx.sfx('tick', f, { gain: 0.6, pitch: i % 2 ? 3 : 0 }));
  tl.to(lobe, { x: 540, y: 1010, duration: 0.55, ease: ctx.EASE.move }, tAt);
  lobe.lookTo(tl, tAt + 0.2, 0, -1, 0.3);

  // ---------------------------------------------------------- 16 it toggles
  const tT = cue('toggle');
  fx.out(tl, k4, tT - 0.2);
  const ht = headline(L, 'IT *TOGGLES*', { y: 236, size: 124 });
  gsap.set(ht, { autoAlpha: 0 });
  fx.words(tl, ht, tT - 0.05, { stagger: 0.1 });
  ctx.sfx('thud', cue('toggle:toggles') - 0.05, { gain: 0.6 });
  lobe.blink(tl, cue('toggle:toggles') + 0.3);
  lobe.lookTo(tl, flips[1], 0.7, -0.8, 0.15); lobe.lookTo(tl, flips[2], -0.7, -0.8, 0.15); lobe.lookTo(tl, flips[3], 0.7, -0.8, 0.15);

  // ---------------------------------------------------------- 17 loop: back to frame 0
  const tLp = cue('loop');
  fx.out(tl, ht, tLp - 0.1);
  lobe.lookTo(tl, flips[4], -0.7, -0.8, 0.15);
  for (const n of [SW, lobe]) fx.out(tl, n, tTrackBack - 0.25);
  ctx.sfx('swish', tTrackBack - 0.2, { gain: 0.45 });
  // grid back with set1 (digits), tracks back empty
  set2.forEach((T) => tl.set(T.g, { autoAlpha: 0 }, tTrackBack - 0.3));
  set1.forEach((T, i) => tl.fromTo(T.g, { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: ctx.EASE.in, immediateRender: false }, tTrackBack + i * 0.02));
  tl.set(GRID, { y: 700, scale: 1 }, tTrackBack - 0.3);
  tl.set(TR, { y: 1125, scale: 1 }, tTrackBack - 0.3);
  for (const n of [GRID, TR, ...trackLbl]) tl.fromTo(n, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, tTrackBack);
  tl.set(trackLbl, { y: (i, n) => 1125 + TY[i], scale: 1 }, tTrackBack - 0.3);
  tl.set(h1, { y: 236, scale: 0.9 }, END - 0.6);
  tl.to(h1, { autoAlpha: 1, scale: 1, duration: 0.35, ease: ctx.EASE.in }, END - 0.55);
}
