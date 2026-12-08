// Choice blindness at the jam stand. Format "experiment".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook    frame 0: "WHICH JAM / DO YOU LIKE?"; two jars (amber left, pink right), Lobe below looking up.
//            On "pick": a yellow check and rings on the amber jar.
//  2 again   the pink jar fades back, the amber jar moves to centre: "YOUR PICK"; headline "NOW SAY WHY".
//  3 setup   "SUPERMARKET JAM STAND"; "180" counts up, "SHOPPERS"; a counter with a researcher (cyan),
//            a shopper (paper) and two small jars.
//  4 trick   (captions off) headline "A LID AT BOTH ENDS"; one big jar; on "lid" rings on the top lid,
//            on "both" a second lid pops at the bottom; on "ends" the label band clears: the jar is split,
//            amber on top, pink below.
//  5 swap    "YOUR PICK" points at the amber top; on "flip" the jar turns over; on "rejected" the label
//            becomes "THE ONE YOU REJECTED" (coral).
//  6 pairs   apple + amber jar "CINNAMON APPLE"  ≠  grapefruit slice + pink jar "BITTER GRAPEFRUIT".
//  7 result  "2 IN 3" counts; three swapped jars, two "MISSED" (yellow), one "CAUGHT" (mute).
//  8 reasons shopper with a bubble "I PICKED IT. IT'S SO SWEET!" beside the bitter-grapefruit jar; "REJECTED".
//  9 name    (captions off) headline "CHOICE BLINDNESS"; Lobe returns, surprised.
// 10 faces   "EARLIER STUDY: FACES": two faceless portrait cards, a check on the left one; the cards swap
//            places, the check stays: now it sits on the face that was not picked.
// 11 why     "ONE LEADING IDEA": boxes REASONS → CHOICE; on "after" they swap: CHOICE → REASONS.
// 12 line    (captions off) "THE CHOICE COMES FIRST. / THE STORY COMES SECOND." above the boxes.
// 13 loop    (captions off) "So, which jam do you like?": the two jars and the headline return: frame 0.
import { background, headline, label, kicker, fx, canvas, arrow, rings, Lobe, place, figure, bigNumber, C, svg, el } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'PICK ONE.\nTHEN *EXPLAIN* IT.', lobe: false };
export const captionPos = { y: 1310, yQuiet: 1290 };

const AMBER = '#E39A35', AMBER2 = '#B8701F';   // cinnamon apple
const PINK = '#F2709A', PINK2 = '#C24B74';     // bitter grapefruit
const GLASS = 'rgba(244,241,234,0.16)';

// A jam jar. Local viewBox 0 0 200 280: glass body 10..190 x 36..244, lids at the top (and, for the trick
// jar, the bottom). Top half and bottom half of the jam are separate shapes so the trick jar can show its
// hidden divider. A paper label band hides the middle. Returns the <svg> with .lidBot, .band, .divider,
// .fillTop, .fillBot.
function jar(parent, { x, y, w = 260, top = AMBER, bottom = null, twoLids = false } = {}) {
  const s = svg('svg', { width: w, height: w * 280 / 200, viewBox: '0 0 200 280' });
  s.style.overflow = 'visible';
  s.appendChild(svg('rect', { x: 10, y: 34, width: 180, height: 212, rx: 30, fill: GLASS }));
  const fillTop = svg('path', { d: 'M20 66 H180 V140 H20 Z', fill: top });
  const fillBot = svg('path', { d: 'M20 140 H180 V206 Q180 234 152 234 H48 Q20 234 20 206 Z', fill: bottom || top });
  s.appendChild(fillTop); s.appendChild(fillBot);
  // highlight on the glass
  s.appendChild(svg('rect', { x: 30, y: 74, width: 16, height: 130, rx: 8, fill: 'rgba(255,255,255,0.28)' }));
  const divider = svg('rect', { x: 14, y: 134, width: 172, height: 12, rx: 6, fill: C.paper, opacity: 0 });
  s.appendChild(divider);
  const band = svg('g', {});
  band.appendChild(svg('rect', { x: 10, y: 106, width: 180, height: 68, fill: C.paper }));
  band.appendChild(svg('rect', { x: 56, y: 124, width: 88, height: 12, rx: 6, fill: C.mute }));
  band.appendChild(svg('rect', { x: 72, y: 146, width: 56, height: 10, rx: 5, fill: C.mute }));
  s.appendChild(band);
  const lid = (yy) => svg('rect', { x: 0, y: yy, width: 200, height: 40, rx: 12, fill: C.cyan });
  s.appendChild(lid(0));
  const lidBot = lid(240);
  if (!twoLids) lidBot.setAttribute('opacity', 0);
  s.appendChild(lidBot);
  parent.appendChild(s); place(s, x, y);
  Object.assign(s, { lidBot, band, divider, fillTop, fillBot });
  return s;
}

function check(parent, { x, y, size = 110, color = C.sun } = {}) {
  const s = svg('svg', { width: size, height: size, viewBox: '0 0 100 100' });
  s.appendChild(svg('circle', { cx: 50, cy: 50, r: 48, fill: color }));
  s.appendChild(svg('path', { d: 'M28 52 L44 67 L73 35', fill: 'none', stroke: C.ink, 'stroke-width': 12, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  parent.appendChild(s); place(s, x, y); return s;
}

function apple(parent, { x, y, size = 150 }) {
  const s = svg('svg', { width: size, height: size, viewBox: '0 0 100 100' }); s.style.overflow = 'visible';
  s.appendChild(svg('path', { d: 'M50 30 C30 18 8 30 12 56 C16 82 34 96 50 88 C66 96 84 82 88 56 C92 30 70 18 50 30 Z', fill: AMBER }));
  s.appendChild(svg('path', { d: 'M50 30 L54 10', stroke: AMBER2, 'stroke-width': 7, 'stroke-linecap': 'round' }));
  s.appendChild(svg('path', { d: 'M55 16 C64 4 80 6 82 12 C72 20 62 20 55 16 Z', fill: C.mint }));
  // two cinnamon sticks
  s.appendChild(svg('rect', { x: 66, y: 70, width: 44, height: 11, rx: 5, fill: AMBER2, transform: 'rotate(-20 88 75)' }));
  s.appendChild(svg('rect', { x: 70, y: 84, width: 44, height: 11, rx: 5, fill: '#8F5418', transform: 'rotate(-20 92 89)' }));
  parent.appendChild(s); place(s, x, y); return s;
}

function grapefruit(parent, { x, y, size = 150 }) {
  const s = svg('svg', { width: size, height: size, viewBox: '0 0 100 100' });
  s.appendChild(svg('circle', { cx: 50, cy: 50, r: 46, fill: '#F7B267' }));
  s.appendChild(svg('circle', { cx: 50, cy: 50, r: 39, fill: '#FDE3D0' }));
  for (let i = 0; i < 8; i++) {
    const a0 = (i / 8) * Math.PI * 2 + 0.07, a1 = ((i + 1) / 8) * Math.PI * 2 - 0.07, r = 35;
    const p = `M${50 + 4 * Math.cos((a0 + a1) / 2)} ${50 + 4 * Math.sin((a0 + a1) / 2)} L${50 + r * Math.cos(a0)} ${50 + r * Math.sin(a0)} A${r} ${r} 0 0 1 ${50 + r * Math.cos(a1)} ${50 + r * Math.sin(a1)} Z`;
    s.appendChild(svg('path', { d: p, fill: PINK }));
  }
  parent.appendChild(s); place(s, x, y); return s;
}

// A faceless portrait card (no real people): head and shoulders in flat colours.
function portrait(parent, { x, y, hair, shirt }) {
  const n = el('div', '', { width: '280px', height: '360px', borderRadius: '32px', background: C.ink3, border: `6px solid ${C.line}`, overflow: 'hidden' });
  const s = svg('svg', { width: 280, height: 360, viewBox: '0 0 280 360' });
  s.appendChild(svg('path', { d: 'M30 360 C30 270 80 240 140 240 C200 240 250 270 250 360 Z', fill: shirt }));
  s.appendChild(svg('rect', { x: 118, y: 200, width: 44, height: 50, rx: 14, fill: '#E9C7A6' }));
  s.appendChild(svg('ellipse', { cx: 140, cy: 150, rx: 66, ry: 78, fill: '#E9C7A6' }));
  s.appendChild(svg('path', { d: hair, fill: shirt === C.violet ? '#3B2A1E' : '#C98B3A' }));
  n.appendChild(s); parent.appendChild(n); place(n, x, y); return n;
}

function box(parent, text, { x, y, color }) {
  const n = el('div', 't-display', { width: '330px', padding: '34px 0', borderRadius: '30px', background: color, color: C.ink, fontSize: '64px', textAlign: 'center' }, text);
  parent.appendChild(n); place(n, x, y); return n;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { glowA: C.violet, glowB: C.sun });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- 1 hook (frame 0)
  const AX = 290, BX = 790, JY = 790;
  const jA = jar(L, { x: AX, y: JY, w: 320, top: AMBER });
  const jB = jar(L, { x: BX, y: JY, w: 320, top: PINK });
  const h1 = headline(L, 'WHICH JAM\nDO YOU *LIKE*?', { y: 390, size: 104 });
  const lobe = Lobe(L, { x: 540, y: 1120, size: 170 });
  lobe.idle(ctx);
  lobe.look(0, -0.7);
  const tPick = cue('hook:pick') - 0.05;
  const ck = check(L, { x: AX + 140, y: JY - 210, size: 110 });
  gsap.set(ck, { autoAlpha: 0 });
  fx.in(tl, ck, tPick);
  fx.pulse(tl, jA, tPick);
  fx.rings(tl, rings(over, [[AX, JY]]), tPick);
  ctx.sfx('pop', tPick, { gain: 0.6 });
  lobe.lookTo(tl, cue('hook:jams') - 0.1, 0.8, -0.6, 0.25);
  lobe.lookTo(tl, tPick - 0.1, -0.8, -0.6, 0.25);

  // ---------------------------------------------------------- 2 again: taste your pick, say why
  const tAg = cue('again');
  fx.out(tl, h1, tAg - 0.2);
  tl.to(jB, { autoAlpha: 0, x: BX + 120, duration: 0.3, ease: 'power2.in' }, tAg - 0.15);
  tl.to(jA, { x: 540, y: 760, scale: 1.15, duration: 0.5, ease: ctx.EASE.move }, tAg - 0.15);
  tl.to(ck, { x: 540 + 170, y: 760 - 250, duration: 0.5, ease: ctx.EASE.move }, tAg - 0.15);
  ctx.sfx('swish', tAg - 0.15, { gain: 0.5 });
  const h2 = headline(L, 'NOW SAY *WHY*', { y: 390, size: 110 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, cue('again:say') - 0.15, { stagger: 0.07 });
  const yp = label(L, 'YOUR PICK', { x: 540, y: 1075, size: 56, color: C.sun, cls: 't-display' });
  fx.in(tl, yp, cue('again:pick') - 0.1);
  tl.to(lobe, { x: 890, y: 1110, scale: 0.85, duration: 0.5, ease: ctx.EASE.move }, tAg - 0.15);
  lobe.lookTo(tl, tAg, -0.9, -0.6, 0.3);
  lobe.blink(tl, cue('again:why'));

  // ---------------------------------------------------------- 3 setup: supermarket stand, 180 shoppers
  const tSet = cue('setup');
  for (const n of [h2, jA, ck, yp, lobe]) fx.out(tl, n, tSet - 0.2);
  ctx.sfx('whoosh', tSet - 0.2, { gain: 0.5 });
  const kS = kicker(L, 'SUPERMARKET JAM STAND', { y: 330 });
  fx.in(tl, kS, tSet - 0.05);
  // canopy
  const can = svg('g', {});
  for (let i = 0; i < 8; i++) can.appendChild(svg('path', { d: `M${120 + i * 105} 690 h105 v40 a52.5 40 0 0 1 -105 0 Z`, fill: i % 2 ? C.paper : C.coral }));
  over.appendChild(can);
  gsap.set(can, { autoAlpha: 0 });
  fx.fadeIn(tl, can, tSet + 0.05, 0.2);
  const desk = el('div', '', { width: '860px', height: '170px', background: C.ink3, border: `4px solid ${C.line}`, borderRadius: '28px' });
  const res = figure(L, { x: 760, y: 900, size: 230, color: C.cyan });
  L.appendChild(desk); place(desk, 540, 1110);
  const shop = figure(L, { x: 250, y: 990, size: 260, color: C.paper });
  const sj1 = jar(L, { x: 500, y: 965, w: 100, top: AMBER });
  const sj2 = jar(L, { x: 620, y: 965, w: 100, top: PINK });
  const tStand = Math.min(cue('setup:jam') - 0.1, tSet + 0.2);
  for (const [n, d] of [[desk, 0], [res, 0.05], [sj1, 0.12], [sj2, 0.18]]) fx.in(tl, n, tStand + d);
  ctx.sfx('pop', tStand, { gain: 0.5 });
  const big = bigNumber(L, { x: 540, y: 500, size: 170, to: 180 });
  gsap.set(big, { autoAlpha: 0 });
  const t180 = cue('setup:180') - 0.15;
  fx.in(tl, big, t180);
  big.count(tl, t180, 0.6);
  const sl = label(L, 'SHOPPERS', { x: 540, y: 610, size: 50, color: C.paper, cls: 't-display' });
  fx.in(tl, sl, cue('setup:shoppers') - 0.1);
  fx.in(tl, shop, cue('setup:shoppers') - 0.1);
  ctx.sfx('rise', t180 - 0.1, { gain: 0.45 });

  // ---------------------------------------------------------- 4 trick: a lid at both ends (captions off)
  const tTr = cue('trick');
  for (const n of [kS, desk, res, shop, sj1, sj2, big, sl]) fx.out(tl, n, tTr - 0.22);
  fx.fadeOut(tl, can, tTr - 0.22, 0.2);
  ctx.sfx('whoosh', tTr - 0.2, { gain: 0.5 });
  const TX = 540, TY = 800;
  const jT = jar(L, { x: TX, y: TY, w: 300, top: AMBER, bottom: PINK, twoLids: true });
  gsap.set(jT.lidBot, { opacity: 0 });
  gsap.set(jT.fillBot, { attr: { fill: AMBER } });
  fx.in(tl, jT, tTr - 0.08);
  const h4 = headline(L, 'A LID AT *BOTH* ENDS', { y: 390, size: 96 });
  gsap.set(h4, { autoAlpha: 0 });
  fx.words(tl, h4, tTr - 0.02, { stagger: 0.09 });
  // jar is 300 x 420: top lid centre y = TY - 210 + 30, bottom lid centre y = TY + 210 - 30
  fx.rings(tl, rings(over, [[TX, TY - 180]]), cue('trick:lid') - 0.05);
  ctx.sfx('pop', cue('trick:lid') - 0.05, { gain: 0.5 });
  const tBoth = cue('trick:both') - 0.08;
  tl.fromTo(jT.lidBot, { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: false }, tBoth);
  fx.rings(tl, rings(over, [[TX, TY + 180]]), tBoth);
  ctx.sfx('ding', tBoth, { gain: 0.6 });
  const tEnds = cue('trick:ends') - 0.05;
  tl.to(jT.band, { opacity: 0, duration: 0.25 }, tEnds);
  tl.to(jT.divider, { opacity: 1, duration: 0.2 }, tEnds);
  tl.to(jT.fillBot, { attr: { fill: PINK }, duration: 0.3 }, tEnds);
  ctx.sfx('shimmer', tEnds, { gain: 0.45 });

  // ---------------------------------------------------------- 5 swap: one flip
  const tSw = cue('swap');
  fx.out(tl, h4, tSw - 0.2);
  const lp = label(L, 'YOUR PICK', { x: 540, y: 400, size: 70, color: C.sun, cls: 't-display' });
  fx.in(tl, lp, tSw - 0.05);
  const pArr = arrow(over, 540, 460, 540, 560, { color: C.sun, width: 10, bend: 0 });
  gsap.set(pArr, { autoAlpha: 0 });
  fx.fadeIn(tl, pArr, tSw + 0.05, 0.15);
  const tFlip = cue('swap:flip') - 0.1;
  tl.to(jT, { rotation: 180, duration: 0.5, ease: 'back.inOut(1.4)' }, tFlip);
  ctx.sfx('swish', tFlip, { gain: 0.6 });
  fx.out(tl, lp, cue('swap:became') - 0.1);
  const lr = headline(L, 'THE ONE YOU\n_REJECTED_', { y: 395, size: 84 });
  gsap.set(lr, { autoAlpha: 0 });
  fx.in(tl, lr, cue('swap:rejected') - 0.15);
  tl.to(pArr, { autoAlpha: 0, duration: 0.15 }, cue('swap:became') - 0.1);
  ctx.sfx('thud', cue('swap:rejected') - 0.05, { gain: 0.8 });

  // ---------------------------------------------------------- 6 pairs: nothing alike
  const tP = cue('pairs');
  for (const n of [lr, jT]) fx.out(tl, n, tP - 0.22);
  ctx.sfx('whoosh', tP - 0.2, { gain: 0.5 });
  const pa = jar(L, { x: 290, y: 870, w: 220, top: AMBER });
  const pb = jar(L, { x: 790, y: 870, w: 220, top: PINK });
  const ap = apple(L, { x: 290, y: 560, size: 170 });
  const gf = grapefruit(L, { x: 790, y: 560, size: 170 });
  const la = label(L, 'CINNAMON\nAPPLE', { x: 290, y: 1110, size: 50, color: AMBER, cls: 't-display', width: 400 });
  const lb = label(L, 'BITTER\nGRAPEFRUIT', { x: 790, y: 1110, size: 50, color: PINK, cls: 't-display', width: 400 });
  fx.in(tl, pa, tP - 0.05); fx.in(tl, pb, tP + 0.08);
  const ne = label(L, '≠', { x: 540, y: 820, size: 200, color: C.sun, cls: 't-display' });
  fx.in(tl, ne, cue('pairs:nothing') - 0.1);
  ctx.sfx('pop', cue('pairs:nothing') - 0.1, { gain: 0.5 });
  fx.in(tl, ap, cue('pairs:cinnamon') - 0.1); fx.in(tl, la, cue('pairs:cinnamon') - 0.05);
  fx.in(tl, gf, cue('pairs:bitter') - 0.1); fx.in(tl, lb, cue('pairs:bitter') - 0.05);
  ctx.sfx('pop', cue('pairs:cinnamon') - 0.1, { gain: 0.5, pitch: 2 });
  ctx.sfx('pop', cue('pairs:bitter') - 0.1, { gain: 0.5, pitch: 4 });

  // ---------------------------------------------------------- 7 result: two thirds unnoticed
  const tR = cue('result');
  for (const n of [pa, pb, ap, gf, la, lb, ne]) fx.out(tl, n, tR - 0.22);
  ctx.sfx('whoosh', tR - 0.2, { gain: 0.5 });
  const kR = kicker(L, 'SWAPPED JARS', { y: 330 });
  fx.in(tl, kR, tR - 0.05);
  const n23 = bigNumber(L, { x: 540, y: 500, size: 180, from: 0, to: 2, suffix: ' IN 3' });
  gsap.set(n23, { autoAlpha: 0 });
  fx.in(tl, n23, cue('result:two') - 0.15);
  n23.count(tl, cue('result:two') - 0.15, 0.4);
  ctx.sfx('thud', cue('result:two') - 0.05, { gain: 0.7 });
  const trio = [210, 540, 870].map((x, i) => {
    const j = jar(L, { x, y: 860, w: 180, top: PINK, bottom: AMBER, twoLids: true });
    const lbl = label(L, i < 2 ? 'MISSED' : 'CAUGHT', { x, y: 1065, size: 52, color: i < 2 ? C.sun : C.mute, cls: 't-display' });
    fx.in(tl, j, tR + 0.05 + i * 0.1);
    return { j, lbl };
  });
  const tUn = cue('result:unnoticed') - 0.15;
  trio.forEach((p, i) => fx.in(tl, p.lbl, tUn + i * 0.1));
  tl.to(trio[2].j, { autoAlpha: 0.4, duration: 0.2 }, tUn + 0.2);
  ctx.sfx('ding', tUn, { gain: 0.6 });

  // ---------------------------------------------------------- 8 reasons: explaining the rejected jam
  const tRe = cue('reasons');
  for (const n of [kR, n23, ...trio.flatMap((p) => [p.j, p.lbl])]) fx.out(tl, n, tRe - 0.22);
  ctx.sfx('swish', tRe - 0.2, { gain: 0.5 });
  const sh2 = figure(L, { x: 270, y: 980, size: 280, color: C.paper });
  const rj = jar(L, { x: 790, y: 900, w: 240, top: PINK });
  fx.in(tl, sh2, tRe - 0.05); fx.in(tl, rj, tRe + 0.05);
  const bub = el('div', 't-display', { width: '640px', padding: '30px 36px', background: C.paper, color: C.ink, borderRadius: '36px', fontSize: '64px', textAlign: 'center', lineHeight: 1.0 }, 'I LOVE IT.<br><span style="color:#C24B74">IT\'S SO SWEET!</span>');
  L.appendChild(bub); place(bub, 470, 500);
  const bt = svg('path', { d: 'M270 640 L250 720 L350 645 Z', fill: C.paper });
  over.appendChild(bt);
  const bl = bub.querySelector('span');
  gsap.set(bl, { autoAlpha: 0 });
  const tEx = cue('reasons:explained') - 0.1;
  fx.in(tl, bub, tEx); fx.fadeIn(tl, bt, tEx, 0.15);
  tl.to(bl, { autoAlpha: 1, duration: 0.2 }, cue('reasons:loved') - 0.05);
  ctx.sfx('pop', tEx, { gain: 0.6 });
  const bit = label(L, 'BITTER\nGRAPEFRUIT', { x: 790, y: 1125, size: 46, color: PINK, cls: 't-display', width: 400 });
  fx.in(tl, bit, cue('reasons:jam') - 0.1);
  const rej = label(L, 'REJECTED', { x: 790, y: 650, size: 58, color: C.coral, cls: 't-display' });
  fx.in(tl, rej, cue('reasons:turned') - 0.1);
  ctx.sfx('thud', cue('reasons:turned') - 0.05, { gain: 0.7 });

  // ---------------------------------------------------------- 9 name: choice blindness (captions off)
  const tN = cue('name');
  for (const n of [sh2, rj, bub, bit, rej]) fx.out(tl, n, tN - 0.22);
  fx.fadeOut(tl, bt, tN - 0.22, 0.15);
  ctx.sfx('whoosh', tN - 0.2, { gain: 0.5 });
  const hN = headline(L, 'CHOICE\n*BLINDNESS*', { y: 640, size: 150 });
  gsap.set(hN, { autoAlpha: 0 });
  fx.words(tl, hN, Math.min(cue('name:choice') - 0.1, tN), { stagger: 0.18 });
  ctx.sfx('ding', cue('name:blindness') - 0.05, { gain: 0.6 });
  tl.fromTo(lobe, { autoAlpha: 0, scale: 0.7, y: 1146 }, { autoAlpha: 1, scale: 1, y: 1120, duration: 0.38, ease: ctx.EASE.in, immediateRender: false }, tN);
  lobe.lookTo(tl, tN, 0, -0.9, 0.2);
  lobe.surprise(tl, cue('name:blindness'), 0.6);

  // ---------------------------------------------------------- 10 faces: the same with portraits
  const tF = cue('faces');
  fx.out(tl, hN, tF - 0.22);
  ctx.sfx('swish', tF - 0.2, { gain: 0.5 });
  const kF = kicker(L, 'EARLIER STUDY: FACES', { y: 330 });
  fx.in(tl, kF, tF - 0.05);
  const HAIR_A = 'M72 130 C70 70 110 58 140 58 C176 58 212 72 210 130 C200 100 180 92 140 92 C102 92 84 104 72 130 Z';
  const HAIR_B = 'M66 160 C56 80 100 52 140 52 C184 52 226 80 214 160 C206 210 196 230 196 230 L190 120 C170 100 110 100 90 120 L84 230 C84 230 72 210 66 160 Z';
  const fA = portrait(L, { x: 300, y: 690, hair: HAIR_A, shirt: C.violet });
  const fB = portrait(L, { x: 780, y: 690, hair: HAIR_B, shirt: C.cyan });
  fx.in(tl, fA, tF); fx.in(tl, fB, tF + 0.1);
  const ck2 = check(L, { x: 300, y: 930, size: 100 });
  gsap.set(ck2, { autoAlpha: 0 });
  fx.in(tl, ck2, cue('faces:same') - 0.15);
  ctx.sfx('pop', cue('faces:same') - 0.15, { gain: 0.5 });
  const tX = cue('faces:photos') - 0.1;
  tl.to(fA, { x: 780, duration: 0.55, ease: ctx.EASE.move }, tX);
  tl.to(fB, { x: 300, duration: 0.55, ease: ctx.EASE.move }, tX);
  tl.to(fB, { y: 650, duration: 0.275, ease: 'sine.out', yoyo: true, repeat: 1 }, tX);
  tl.to(fA, { y: 730, duration: 0.275, ease: 'sine.out', yoyo: true, repeat: 1 }, tX);
  ctx.sfx('swish', tX, { gain: 0.55 });
  fx.pulse(tl, ck2, cue('faces:faces') - 0.05);
  lobe.lookTo(tl, tF, -0.7, -0.7, 0.25);
  lobe.lookTo(tl, tX + 0.2, 0.7, -0.7, 0.3);
  lobe.lookTo(tl, tX + 0.6, -0.7, -0.6, 0.25);

  // ---------------------------------------------------------- 11 why: reasons come after the choice
  const tW = cue('why');
  for (const n of [kF, fA, fB, ck2]) fx.out(tl, n, tW - 0.22);
  ctx.sfx('whoosh', tW - 0.2, { gain: 0.5 });
  const kW = kicker(L, 'ONE LEADING IDEA', { y: 330 });
  fx.in(tl, kW, tW - 0.05);
  const BY = 760, X1 = 280, X2 = 800;
  const bR = box(L, 'REASONS', { x: X1, y: BY, color: C.cyan });
  const bC = box(L, 'CHOICE', { x: X2, y: BY, color: C.sun });
  const mid = svg('path', { d: `M${X1 + 190} ${BY} L${X2 - 190} ${BY} M${X2 - 210} ${BY - 22} L${X2 - 188} ${BY} L${X2 - 210} ${BY + 22}`, fill: 'none', stroke: C.paper, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  over.appendChild(mid);
  gsap.set(mid, { autoAlpha: 0 });
  const tBx = Math.min(cue('why:reasons') - 0.1, tW + 0.1);
  fx.in(tl, bR, tBx);
  fx.in(tl, bC, tBx + 0.15);
  fx.fadeIn(tl, mid, tBx + 0.2, 0.2);
  ctx.sfx('pop', tBx, { gain: 0.5 });
  const tAf = cue('why:after') - 0.15;
  tl.to(bR, { x: X2, duration: 0.5, ease: ctx.EASE.move }, tAf);
  tl.to(bC, { x: X1, duration: 0.5, ease: ctx.EASE.move }, tAf);
  tl.to(bR, { y: BY + 130, duration: 0.25, ease: 'sine.out', yoyo: true, repeat: 1 }, tAf);
  tl.to(bC, { y: BY - 130, duration: 0.25, ease: 'sine.out', yoyo: true, repeat: 1 }, tAf);
  ctx.sfx('swish', tAf, { gain: 0.6 });
  const wr = label(L, 'WRITTEN AFTER', { x: X2, y: BY + 140, size: 44, color: C.cyan, cls: 't-display' });
  fx.in(tl, wr, cue('why:choice') - 0.05);
  lobe.lookTo(tl, tW, 0, -0.8, 0.25);
  lobe.lookTo(tl, tAf + 0.1, -0.6, -0.8, 0.25);
  lobe.lookTo(tl, tAf + 0.5, 0.7, -0.8, 0.25);

  // ---------------------------------------------------------- 12 line (captions off)
  const tLn = cue('line');
  fx.out(tl, kW, tLn - 0.2);
  const hL1 = headline(L, 'THE CHOICE COMES *FIRST.*', { y: 420, size: 72, width: 960 });
  const hL2 = headline(L, 'THE STORY COMES *SECOND.*', { y: 1030, size: 72, width: 960 });
  gsap.set([hL1, hL2], { autoAlpha: 0 });
  fx.out(tl, wr, tLn - 0.2);
  fx.words(tl, hL1, tLn - 0.05, { stagger: 0.08 });
  fx.words(tl, hL2, cue('line:story') - 0.25, { stagger: 0.08 });
  fx.pulse(tl, bC, cue('line:first') - 0.05);
  fx.pulse(tl, bR, cue('line:second') - 0.05);
  ctx.sfx('thud', cue('line:first') - 0.05, { gain: 0.6 });
  ctx.sfx('thud', cue('line:second') - 0.05, { gain: 0.8 });
  tl.to(lobe, { autoAlpha: 0, duration: 0.2 }, tLn - 0.15);

  // ---------------------------------------------------------- 13 loop back to frame 0 (captions off)
  const tLoop = cue('loop');
  for (const n of [hL1, hL2, bR, bC]) fx.out(tl, n, tLoop - 0.2);
  fx.fadeOut(tl, mid, tLoop - 0.2, 0.15);
  ctx.sfx('whoosh', tLoop - 0.15, { gain: 0.45 });
  tl.set(jA, { x: AX, y: JY, scale: 1, rotation: 0 }, tLoop - 0.1);
  tl.set(jB, { x: BX, y: JY, scale: 1 }, tLoop - 0.1);
  tl.to([jA, jB], { autoAlpha: 1, duration: 0.25 }, tLoop - 0.05);
  tl.set(lobe, { x: 540, y: 1120, scale: 1 }, tLoop - 0.1);
  tl.to(lobe, { autoAlpha: 1, duration: 0.25 }, tLoop);
  lobe.lookTo(tl, tLoop, 0, -0.7, 0.2);
  tl.set(h1, { y: 390, scale: 1 }, tLoop - 0.1);
  tl.to(h1, { autoAlpha: 1, duration: 0.25 }, cue('loop:which') - 0.1);
}
