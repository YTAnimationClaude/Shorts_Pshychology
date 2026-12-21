// "Your memory gets 2 seconds to photograph this." Format "myth-or-real", with a live test. No references on screen.
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook     frame 0: headline "YOUR MEMORY GETS 2 SECONDS TO PHOTOGRAPH THIS"; a dark page with a 5 × 5 grid of letters,
//             sun viewfinder corners around it (the "camera"). The corners pulse on "photograph".
//  2 go       "MEMORIZE IT." pops under the page.
//  3 look     2 s hold: a progress ring fills beside it. At the end the corners snap (shutter) and the letters fade away.
//  4 claim    kicker "PHOTOGRAPHIC MEMORY"; a camera icon pops onto the blank page on "photo".
//  5 guess    headline "REAL OR MYTH?"; a short ring while the viewer guesses.
//  6 test     headline "WHICH LETTER WAS HERE?"; the centre cell lights up with a "?"; captions quiet.
//  7 recall   1.5 s hold with a ring.
//  8 answer   "K" pops into the centre cell.
//  9 readoff  on "photo" every letter comes back: that's what a photo would let you do.
// 10 verdict  page out; MYTH stamp; Lobe arrives bottom-left.
// 11 case     kicker "THE FAMOUS CASE"; two random-dot squares merge beside one coral figure; "NO RETEST".
// 12 kids     three small figures; the middle one has a thought bubble holding a little page of letters ("EIDETIC IMAGE").
// 13 fuzzy    the bubble's letters fade and smear (ghost copies); "CAN'T READ IT".
// 14 adults   a big "0" and "CONFIRMED ADULTS"; Lobe squints.
// 15 champs   a cyan champion figure; a route drawn through four places, a letter parked at each ("THE TRICK").
// 16 scans    two brains side by side, "CHAMPION" and "YOU", an equals sign on "ordinary".
// 17 real     headline "YOUR MEMORY KEEPS THE MEANING, NOT THE PIXELS"; Lobe blinks.
// 18 loop     everything clears; the page, its letters, the corners and the frame-0 headline return.
// Nothing flashes: the letters only fade.
import { background, headline, label, kicker, fx, canvas, ring, Lobe, stamp, figure, place, C, svg } from '/engine/js/kit.js';

export const tail = 0.4;
export const thumbAt = 0;
export const thumb = { line: 'CAN YOU *PHOTOGRAPH*\nTHIS PAGE?' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const GRID = ['RFTBW', 'MQHZD', 'PXKSG', 'VLCNJ', 'YEAUO'];   // centre letter: K
const CELL = 118;
const PAGE = { x: 540, y: 795 };

function box(parent, w, h, x, y, k = 1) {          // an SVG centred on (x, y) with its origin in the middle, drawn k times larger
  const s = svg('svg', { width: w * k, height: h * k, viewBox: `${-w / 2} ${-h / 2} ${w} ${h}` });
  s.style.overflow = 'visible';
  parent.appendChild(s); place(s, x, y);
  return s;
}
function txt(parent, s, x, y, size, fill, extra = {}) {
  const t = svg('text', { x, y, 'text-anchor': 'middle', 'dominant-baseline': 'central', fill, 'font-family': 'Bricolage', 'font-weight': 800, 'font-size': size, ...extra });
  t.textContent = s; parent.appendChild(t); return t;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.cyan, glowB: C.violet });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- frame 0: the page, the letters, the viewfinder
  const page = box(L, 760, 760, PAGE.x, PAGE.y);
  page.appendChild(svg('rect', { x: -325, y: -325, width: 650, height: 650, rx: 32, fill: C.ink2 }));
  const cells = [], letters = [];
  GRID.forEach((row, r) => [...row].forEach((ch, c) => {
    const x = (c - 2) * CELL, y = (r - 2) * CELL;
    cells.push(page.appendChild(svg('rect', { x: x - 50, y: y - 50, width: 100, height: 100, rx: 15, fill: 'rgba(244,241,234,.06)' })));
    letters.push(txt(page, ch, x, y + 4, 86, C.paper));
  }));
  const hiCell = svg('rect', { x: -54, y: -54, width: 108, height: 108, rx: 17, fill: 'none', stroke: C.sun, 'stroke-width': 8 });
  page.appendChild(hiCell);
  const qMark = txt(page, '?', 0, 4, 96, C.sun);
  const kAns = txt(page, 'K', 0, 4, 100, C.sun);
  gsap.set([hiCell, qMark, kAns], { autoAlpha: 0 });

  const vf = box(L, 840, 840, PAGE.x, PAGE.y);
  const R = 362, A = 76;
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]) => {
    vf.appendChild(svg('path', { d: `M${sx * R} ${sy * (R - A)} L${sx * R} ${sy * R} L${sx * (R - A)} ${sy * R}`, fill: 'none', stroke: C.sun, 'stroke-width': 12, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  });

  const H1Y = 268;
  const h1 = headline(L, 'YOUR MEMORY GETS\n*2* *SECONDS* TO\nPHOTOGRAPH THIS', { y: H1Y, size: 82 });
  fx.pulse(tl, vf, cue('hook:photograph') - 0.08, { scale: 1.05 });
  ctx.sfx('pop', cue('hook:photograph') - 0.08, { gain: 0.4 });

  // ---------------------------------------------------------- 2 go: memorize it
  const memo = label(L, 'MEMORIZE IT.', { x: 480, y: 1222, size: 72, color: C.sun, cls: 't-display' });
  gsap.set(memo, { autoAlpha: 0 });
  fx.in(tl, memo, cue('go') - 0.1);
  ctx.sfx('pop', cue('go') - 0.1, { gain: 0.5, pitch: 2 });

  // ---------------------------------------------------------- 3 look: 2-second ring, then the shutter
  const tL0 = cue('look'), tL1 = cue('look.end');
  const cd1 = box(L, 120, 120, 800, 1220);
  const cdr1 = ring(cd1, 0, 0, 36, { width: 10 });
  gsap.set(cd1, { autoAlpha: 0 });
  fx.in(tl, cd1, cue('go') + 0.05);
  ctx.onFrame((t) => cdr1.set((t - tL0) / (tL1 - tL0)));
  const tShut = tL1 - 0.05;
  tl.to(vf, { scale: 0.94, duration: 0.09, ease: 'power2.in', yoyo: true, repeat: 1 }, tShut);
  ctx.sfx('swish', tShut, { gain: 0.6 });
  tl.to(letters, { autoAlpha: 0, duration: 0.3, ease: 'power1.in', stagger: 0.008 }, tShut + 0.08);
  fx.out(tl, memo, tShut + 0.1); fx.out(tl, cd1, tShut + 0.1);

  // ---------------------------------------------------------- 4 claim: photographic memory
  const tC = cue('claim');
  fx.out(tl, h1, tC - 0.2);
  const k1 = kicker(L, 'PHOTOGRAPHIC MEMORY', { y: 300 });
  gsap.set(k1, { autoAlpha: 0 });
  fx.in(tl, k1, tC - 0.05);
  const cam = box(L, 300, 220, PAGE.x, PAGE.y, 1.3);
  cam.appendChild(svg('rect', { x: -130, y: -70, width: 260, height: 170, rx: 26, fill: C.paper }));
  cam.appendChild(svg('rect', { x: -60, y: -100, width: 100, height: 44, rx: 12, fill: C.paper }));
  cam.appendChild(svg('circle', { cx: 0, cy: 15, r: 58, fill: C.ink }));
  cam.appendChild(svg('circle', { cx: 0, cy: 15, r: 38, fill: C.cyan }));
  cam.appendChild(svg('circle', { cx: 14, cy: 1, r: 11, fill: C.paper }));
  cam.appendChild(svg('circle', { cx: 96, cy: -40, r: 12, fill: C.coral }));
  gsap.set(cam, { autoAlpha: 0 });
  fx.in(tl, cam, cue('claim:photo') - 0.12);
  ctx.sfx('pop', cue('claim:photo') - 0.12, { gain: 0.55 });

  // ---------------------------------------------------------- 5 guess: real or myth?
  const tG = cue('guess');
  fx.out(tl, k1, tG - 0.2); fx.out(tl, cam, tG - 0.15);
  const h2 = headline(L, 'REAL OR *MYTH?*', { y: H1Y, size: 112 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tG - 0.06, { stagger: 0.12 });
  ctx.sfx('whoosh', tG - 0.1, { gain: 0.55 });
  const tT0 = cue('think'), tT1 = cue('think.end');
  const cd2 = box(L, 120, 120, 540, 1222);
  const cdr2 = ring(cd2, 0, 0, 36, { width: 10, color: C.cyan });
  gsap.set(cd2, { autoAlpha: 0 });
  fx.in(tl, cd2, tT0 - 0.2);
  ctx.onFrame((t) => cdr2.set((t - tT0) / (tT1 - tT0)));
  fx.out(tl, cd2, tT1 + 0.02);

  // ---------------------------------------------------------- 6 test: which letter was here?
  const tTe = cue('test');
  fx.out(tl, h2, tTe - 0.2);
  const h3 = headline(L, 'WHICH LETTER\nWAS *HERE?*', { y: H1Y, size: 92 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.words(tl, h3, cue('test:what') - 0.1, { stagger: 0.08 });
  const tCe = cue('test:center') - 0.12;
  tl.to(hiCell, { autoAlpha: 1, duration: 0.2 }, tCe);
  fx.in(tl, qMark, tCe + 0.05);
  ctx.sfx('pop', tCe, { gain: 0.55, pitch: 3 });

  // ---------------------------------------------------------- 7 recall: ring
  const tR0 = cue('recall'), tR1 = cue('recall.end');
  const cd3 = box(L, 120, 120, 540, 1222);
  const cdr3 = ring(cd3, 0, 0, 36, { width: 10 });
  gsap.set(cd3, { autoAlpha: 0 });
  fx.in(tl, cd3, tR0 - 0.25);
  ctx.onFrame((t) => cdr3.set((t - tR0) / (tR1 - tR0)));
  fx.out(tl, cd3, tR1 + 0.02);

  // ---------------------------------------------------------- 8 answer: K
  const tK = cue('answer:k') - 0.12;
  tl.to(qMark, { autoAlpha: 0, duration: 0.12 }, tK - 0.05);
  fx.in(tl, kAns, tK);
  ctx.sfx('ding', tK, { gain: 0.55 });

  // ---------------------------------------------------------- 9 read off: the whole page comes back
  const tRo = cue('readoff');
  fx.out(tl, h3, tRo - 0.2);
  const tPh = cue('readoff:photo') - 0.1;
  tl.to(letters, { autoAlpha: 1, duration: 0.3, ease: 'power1.out', stagger: 0.012 }, tPh);
  tl.to([kAns, hiCell], { autoAlpha: 0, duration: 0.2 }, tPh);
  fx.pulse(tl, vf, tPh, { scale: 1.04 });
  ctx.sfx('shimmer', tPh, { gain: 0.5 });

  // ---------------------------------------------------------- 10 verdict: myth
  const tV = cue('verdict');
  fx.out(tl, page, tV - 0.22); fx.out(tl, vf, tV - 0.22);
  const st = stamp(L, 'MYTH', { y: 700, size: 220 });
  fx.stamp(tl, st, cue('verdict:myth') - 0.12);
  ctx.sfx('thud', cue('verdict:myth') - 0.02, { gain: 1 });
  const lobe = Lobe(L, { x: 165, y: 1075, size: 180 });
  lobe.idle(ctx, { amp: 6 });
  gsap.set(lobe, { autoAlpha: 0 });
  fx.in(tl, lobe, tV - 0.05);
  lobe.lookTo(tl, tV + 0.1, 1, -1, 0.3);
  lobe.surprise(tl, cue('verdict:myth'), 0.5);

  // ---------------------------------------------------------- 11 case: one woman, two dot pictures, no retest
  const tCa = cue('case');
  fx.out(tl, st, tCa - 0.2);
  const k2 = kicker(L, 'THE FAMOUS CASE', { y: 330 });
  gsap.set(k2, { autoAlpha: 0 });
  fx.in(tl, k2, tCa - 0.05);
  ctx.sfx('swish', tCa - 0.1, { gain: 0.45 });
  const rnd = ctx.rng(7);
  const dotSquare = (x, y) => {
    const s = box(L, 260, 260, x, y);
    s.appendChild(svg('rect', { x: -125, y: -125, width: 250, height: 250, rx: 20, fill: C.ink3 }));
    for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) if (rnd() < 0.5) s.appendChild(svg('rect', { x: -110 + i * 22, y: -110 + j * 22, width: 18, height: 18, rx: 3, fill: C.paper }));
    return s;
  };
  const dA = dotSquare(700, 560), dB = dotSquare(700, 860);
  gsap.set([dA, dB], { autoAlpha: 0 });
  fx.in(tl, dA, cue('case:famous') - 0.05);
  fx.in(tl, dB, cue('case:famous') + 0.15);
  ctx.sfx('pop', cue('case:famous') - 0.05, { gain: 0.45 });
  const woman = figure(L, { x: 330, y: 700, size: 280, color: C.coral });
  gsap.set(woman, { autoAlpha: 0 });
  fx.in(tl, woman, cue('case:woman') - 0.1);
  ctx.sfx('pop', cue('case:woman') - 0.1, { gain: 0.5, pitch: 2 });
  const yA = +gsap.getProperty(dA, 'y'), yB = +gsap.getProperty(dB, 'y');
  tl.to(dA, { y: yA + 150, duration: 0.6, ease: 'power3.inOut' }, cue('case:woman') + 0.15);
  tl.to(dB, { y: yB - 150, autoAlpha: 0.55, duration: 0.6, ease: 'power3.inOut' }, cue('case:woman') + 0.15);
  const noRe = label(L, 'NO RETEST', { x: 540, y: 1000, size: 92, color: C.coral, cls: 't-display' });
  gsap.set(noRe, { autoAlpha: 0 });
  fx.in(tl, noRe, cue('case:never') - 0.1);
  ctx.sfx('thud', cue('case:never') - 0.05, { gain: 0.6 });
  lobe.lookTo(tl, tCa, 1, -0.5, 0.3);
  lobe.squint(tl, cue('case:never'), 0.6);

  // ---------------------------------------------------------- 12 kids: a vivid image after it's gone
  const tKi = cue('kids');
  for (const n of [k2, dA, dB, woman, noRe]) fx.out(tl, n, tKi - 0.2);
  const kids = [420, 620, 820].map((x, i) => figure(L, { x, y: 935, size: 160, color: i === 1 ? C.paper : C.mute }));
  kids.forEach((k, i) => { gsap.set(k, { autoAlpha: 0 }); fx.in(tl, k, cue('kids:kids') - 0.12 + i * 0.07); });
  ctx.sfx('pop', cue('kids:kids') - 0.12, { gain: 0.45 });
  const bub = box(L, 460, 420, 600, 560);
  bub.appendChild(svg('circle', { cx: -40, cy: 200, r: 16, fill: C.ink3 }));
  bub.appendChild(svg('circle', { cx: -10, cy: 165, r: 24, fill: C.ink3 }));
  bub.appendChild(svg('rect', { x: -210, y: -190, width: 420, height: 340, rx: 60, fill: C.ink3 }));
  const bubLetters = [], ghosts = [];
  ['RFT', 'MQH', 'PXK'].forEach((row, r) => [...row].forEach((ch, c) => {
    const x = (c - 1) * 100, y = (r - 1) * 95 - 20;
    ghosts.push(txt(bub, ch, x - 9, y + 6, 76, C.sun, { opacity: 0 }));
    ghosts.push(txt(bub, ch, x + 10, y - 4, 76, C.sun, { opacity: 0 }));
    bubLetters.push(txt(bub, ch, x, y, 76, C.sun));
  }));
  gsap.set(bub, { autoAlpha: 0 });
  fx.in(tl, bub, cue('kids:vivid') - 0.12);
  ctx.sfx('shimmer', cue('kids:vivid') - 0.12, { gain: 0.45 });
  const eid = label(L, 'EIDETIC IMAGE', { x: 600, y: 1100, size: 42, color: C.cyan, cls: 't-mono' });
  gsap.set(eid, { autoAlpha: 0 });
  fx.in(tl, eid, cue('kids:image') - 0.1);
  lobe.lookTo(tl, tKi, 1, -0.6, 0.3);

  // ---------------------------------------------------------- 13 fuzzy: it fades and smears
  const tFa = cue('fuzzy:fades') - 0.1;
  tl.to(bubLetters, { opacity: 0.45, duration: 0.5, ease: 'power1.out' }, tFa);
  ctx.sfx('wipe', tFa, { gain: 0.4 });
  const tFz = cue('fuzzy:fuzzy') - 0.1;
  tl.to(ghosts, { opacity: 0.32, duration: 0.3 }, tFz);
  tl.to(bubLetters, { opacity: 0.3, duration: 0.3 }, tFz);
  fx.out(tl, eid, tFz - 0.1);
  const cant = label(L, "CAN'T READ IT", { x: 600, y: 1100, size: 80, color: C.coral, cls: 't-display' });
  gsap.set(cant, { autoAlpha: 0 });
  fx.in(tl, cant, cue('fuzzy:read') - 0.1);
  ctx.sfx('brake', cue('fuzzy:read') - 0.1, { gain: 0.4 });
  lobe.squint(tl, cue('fuzzy:fuzzy'), 0.6);

  // ---------------------------------------------------------- 14 adults: zero
  const tAd = cue('adults');
  for (const n of [...kids, bub, cant]) fx.out(tl, n, tAd - 0.2);
  const zero = label(L, '0', { x: 540, y: 620, size: 380, color: C.sun, cls: 't-display' });
  gsap.set(zero, { autoAlpha: 0 });
  fx.in(tl, zero, cue('adults:no') - 0.1);
  ctx.sfx('thud', cue('adults:no') - 0.05, { gain: 0.7 });
  const conf = label(L, 'CONFIRMED ADULTS', { x: 540, y: 860, size: 46, color: C.cyan, cls: 't-mono' });
  gsap.set(conf, { autoAlpha: 0 });
  fx.in(tl, conf, cue('adults:adult') - 0.05);
  const strict = label(L, 'UNDER A STRICT TEST', { x: 540, y: 930, size: 38, color: C.mute, cls: 't-mono' });
  gsap.set(strict, { autoAlpha: 0 });
  fx.in(tl, strict, cue('adults:strict') - 0.1);
  lobe.lookTo(tl, tAd, 1, -0.8, 0.3);
  lobe.blink(tl, cue('adults:test'));

  // ---------------------------------------------------------- 15 champs: a route in their head
  const tCh = cue('champs');
  for (const n of [zero, conf, strict]) fx.out(tl, n, tCh - 0.2);
  const k3 = kicker(L, 'THE TRICK', { y: 330 });
  gsap.set(k3, { autoAlpha: 0 });
  fx.in(tl, k3, tCh - 0.05);
  const champ = figure(L, { x: 230, y: 560, size: 200, color: C.cyan });
  gsap.set(champ, { autoAlpha: 0 });
  fx.in(tl, champ, cue('champs:champions') - 0.1);
  ctx.sfx('pop', cue('champs:champions') - 0.1, { gain: 0.5 });
  const LOCI = [[420, 520, 'R'], [760, 600, 'F'], [520, 820, 'T'], [840, 1000, 'B']];
  const routeCv = canvas(L);
  const route = svg('path', { d: 'M300 600 C360 480 380 500 420 520 C540 580 680 470 760 600 C820 700 560 720 520 820 C480 920 760 880 840 1000', fill: 'none', stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round' });
  routeCv.appendChild(route);
  gsap.set(route, { autoAlpha: 0 });
  const tRt = cue('champs:route') - 0.15;
  tl.set(route, { autoAlpha: 1 }, tRt);
  fx.draw(tl, route, tRt, 0.8);
  ctx.sfx('rise', tRt, { gain: 0.4 });
  const loci = LOCI.map(([x, y, ch], i) => {
    const g = box(L, 130, 130, x, y);
    g.appendChild(svg('circle', { cx: 0, cy: 0, r: 52, fill: C.ink3, stroke: C.sun, 'stroke-width': 6 }));
    txt(g, ch, 0, 3, 64, C.paper);
    gsap.set(g, { autoAlpha: 0 });
    fx.in(tl, g, tRt + 0.12 + i * 0.17);
    return g;
  });
  ctx.sfx('pop', cue('champs:head') - 0.1, { gain: 0.4, pitch: 4 });
  lobe.lookTo(tl, tCh, 1, -0.7, 0.3);

  // ---------------------------------------------------------- 16 scans: ordinary brains
  const tSc = cue('scans');
  for (const n of [k3, champ, ...loci]) fx.out(tl, n, tSc - 0.2);
  tl.to(route, { autoAlpha: 0, duration: 0.2 }, tSc - 0.2);
  fx.out(tl, lobe, tSc - 0.2);
  const k4 = kicker(L, 'BRAIN SCANS', { y: 330 });
  gsap.set(k4, { autoAlpha: 0 });
  fx.in(tl, k4, tSc - 0.05);
  ctx.sfx('swish', tSc - 0.1, { gain: 0.45 });
  const bA = Lobe(L, { x: 300, y: 660, size: 260 }), bB = Lobe(L, { x: 780, y: 660, size: 260 });
  bA.look(1, 0); bB.look(-1, 0);
  gsap.set([bA, bB], { autoAlpha: 0 });
  fx.in(tl, bA, cue('scans:brains') - 0.15);
  fx.in(tl, bB, cue('scans:brains') - 0.02);
  ctx.sfx('pop', cue('scans:brains') - 0.15, { gain: 0.5 });
  const lA = label(L, 'CHAMPION', { x: 300, y: 880, size: 44, color: C.cyan, cls: 't-mono' });
  const lB = label(L, 'YOU', { x: 780, y: 880, size: 44, color: C.paper, cls: 't-mono' });
  gsap.set([lA, lB], { autoAlpha: 0 });
  fx.in(tl, lA, cue('scans:brains') - 0.05); fx.in(tl, lB, cue('scans:brains') + 0.08);
  const eq = label(L, '=', { x: 540, y: 650, size: 200, color: C.sun, cls: 't-display' });
  gsap.set(eq, { autoAlpha: 0 });
  fx.in(tl, eq, cue('scans:ordinary') - 0.1);
  ctx.sfx('ding', cue('scans:ordinary') - 0.1, { gain: 0.5 });
  bA.blink(tl, cue('scans:ordinary') + 0.1); bB.blink(tl, cue('scans:ordinary') + 0.15);

  // ---------------------------------------------------------- 17 real: meaning, not pixels
  const tRe = cue('real');
  for (const n of [k4, bA, bB, lA, lB, eq]) fx.out(tl, n, tRe - 0.2);
  const h4 = headline(L, 'YOUR MEMORY KEEPS\nTHE *MEANING*,\nNOT THE PIXELS', { y: 640, size: 104 });
  gsap.set(h4, { autoAlpha: 0 });
  fx.words(tl, h4, tRe - 0.05, { stagger: 0.1 });
  ctx.sfx('whoosh', tRe - 0.1, { gain: 0.5 });
  const lobe2Y = +gsap.getProperty(lobe, 'y');
  tl.set(lobe, { y: lobe2Y, scale: 1 }, tRe - 0.1);
  fx.in(tl, lobe, tRe - 0.05);
  lobe.lookTo(tl, tRe, 1, -1, 0.3);
  lobe.blink(tl, cue('real:pixels'));

  // ---------------------------------------------------------- 18 loop: the page comes back
  const tLp = cue('loop');
  fx.out(tl, h4, tLp - 0.15); fx.out(tl, lobe, tLp - 0.1);
  ctx.sfx('swish', tLp - 0.15, { gain: 0.5 });
  const tBack = cue('loop:second') - 0.25;
  for (const n of [page, vf]) {
    tl.fromTo(n, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, y: +gsap.getProperty(n, 'y') || 0, duration: 0.35, ease: 'power2.out', immediateRender: false }, tBack);
  }
  tl.set(h1, { y: +gsap.getProperty(h1, 'y') || 0, scale: 0.9 }, END - 0.6);
  tl.to(h1, { autoAlpha: 1, scale: 1, duration: 0.35, ease: ctx.EASE.in }, END - 0.55);
}
