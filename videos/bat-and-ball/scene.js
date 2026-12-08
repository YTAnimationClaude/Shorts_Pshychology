// The bat-and-ball problem (Cognitive Reflection Test). Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1300):
//  1 hook/more   frame 0: "HOW MUCH IS THE BALL?"; a flat bat and a yellow ball with labels; a dark card with
//                the two facts ("BAT + BALL = $1.10", "BAT = BALL + $1.00"); a countdown ring showing 3.
//                Each fact is framed in sun as it is spoken. Captions quiet.
//  2 ask/count   the ring and the 3 pop; during the 3 s hold the ring drains 3-2-1 with a tick each second.
//  3 heard       everything out; "MOST PEOPLE SAY" + a huge "10¢" (captions off).
//  4 check       two price tags: BALL 10¢, an arrow "+ $1.00", BAT $1.10.
//  5 total       a sum line, "= $1.20" in coral, stamp "TOO MUCH".
//  6 real        tags change to 5¢ and $1.05; the total turns to "= $1.10" in mint.
//  7 study       "IN ONE STUDY", ten pawns (students at top universities); the top five turn coral, "SAID 10¢".
//  8 fast        Lobe right, card "BALL = ?" left; a fast sun arrow carries "10¢" to Lobe; "FEELS RIGHT".
//  9 skip        a slow cyan dashed path to a "CHECK" box ("SLOW · EFFORT"); it never arrives, the box is crossed out.
// 10 line        Lobe centre; "THE ANSWER THAT FEELS RIGHT / IS THE ONE YOU NEVER CHECK." (captions off).
// 11 loop        back to frame 0 ("Like this one." leads into "A bat and a ball cost a dollar ten.").
import { background, headline, label, kicker, fx, canvas, arrow, ring, Lobe, figure, stamp, place, C, el, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'MOST PEOPLE\nGET THIS *WRONG*' };
export const captionPos = { y: 1300, yQuiet: 1290 };

const DARK = '#04060F';
const H1Y = 255, PROPY = 520, LBLY = 668, CARDY = 890, L1Y = 820, L2Y = 960, RX = 540, RY = 1122, RR = 62;

function batSvg(parent, x, y, w) {
  const s = svg('svg', { width: w, height: w * 0.25, viewBox: '0 0 400 100' });
  s.style.overflow = 'visible';
  s.appendChild(svg('path', { d: 'M30 43 L168 41 C228 30 300 24 374 24 A26 26 0 0 1 374 76 C300 76 228 70 168 59 L30 57 Z', fill: '#E9D9B8' }));
  s.appendChild(svg('rect', { x: 34, y: 41, width: 92, height: 18, rx: 6, fill: C.mute }));
  s.appendChild(svg('ellipse', { cx: 24, cy: 50, rx: 11, ry: 17, fill: '#E9D9B8' }));
  parent.appendChild(s); place(s, x, y, { rotation: -16 });
  return s;
}

function ballSvg(parent, x, y, d) {
  const s = svg('svg', { width: d, height: d, viewBox: '0 0 100 100' });
  s.style.overflow = 'visible';
  s.appendChild(svg('circle', { cx: 50, cy: 50, r: 48, fill: C.sun }));
  const seam = { fill: 'none', stroke: '#C99A12', 'stroke-width': 4.5, 'stroke-linecap': 'round' };
  s.appendChild(svg('path', { d: 'M24 12 C40 32 40 68 24 88', ...seam }));
  s.appendChild(svg('path', { d: 'M76 12 C60 32 60 68 76 88', ...seam }));
  parent.appendChild(s); place(s, x, y);
  return s;
}

function box(parent, x, y, w, h, r = 36) {
  const n = el('div', '', { width: w + 'px', height: h + 'px', background: DARK, border: `5px solid ${C.line}`, borderRadius: r + 'px', boxShadow: '0 0 0 12px rgba(84,104,255,.12)' });
  parent.appendChild(n); place(n, x, y);
  return n;
}

// a price tag: dark card, a small icon on top, the price below; .price is swappable
function tag(parent, x, y, kind, price, color) {
  const n = box(parent, x, y, 380, 300);
  const name = el('div', 't-mono abs', { fontSize: '30px', color: C.mute, letterSpacing: '.18em' }, kind === 'ball' ? 'BALL' : 'BAT');
  n.appendChild(name); place(name, 190, 46);
  const icon = kind === 'ball' ? ballSvg(n, 190, 112, 74) : batSvg(n, 190, 112, 220);
  if (kind === 'bat') gsap.set(icon, { rotation: 0 });
  const p = el('div', 't-display abs', { fontSize: '108px', color, whiteSpace: 'nowrap' }, price);
  n.appendChild(p); place(p, 190, 222);
  n.price = p;
  return n;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: frame 0
  const h1 = headline(L, 'HOW MUCH IS\nTHE *BALL?*', { y: H1Y, size: 104 });
  const bat = batSvg(L, 330, PROPY, 440);
  const ball = ballSvg(L, 820, PROPY + 10, 150);
  const bL = label(L, 'BAT', { x: 330, y: LBLY, size: 34, color: C.mute, cls: 't-mono' });
  const kL = label(L, 'BALL', { x: 820, y: LBLY, size: 34, color: C.mute, cls: 't-mono' });
  const card = box(L, 540, CARDY, 940, 330, 40);
  const mk = (y) => {
    const m = el('div', '', { width: '880px', height: '124px', border: `7px solid ${C.sun}`, borderRadius: '30px', opacity: 0 });
    L.appendChild(m); place(m, 540, y); return m;
  };
  const m1 = mk(L1Y), m2 = mk(L2Y);
  const f1 = headline(L, 'BAT + *BALL* = $1.10', { y: L1Y + 4, size: 92 });
  const f2 = headline(L, 'BAT = *BALL* + $1.00', { y: L2Y + 4, size: 92 });
  const rc = canvas(L);
  const cr = ring(rc, RX, RY, RR, { color: C.sun, width: 12 });
  const num = el('div', 't-display', { fontSize: '86px', color: C.paper }, '3');
  L.appendChild(num); place(num, RX, RY + 6);
  const sec = label(L, 's', { x: RX + 34, y: RY + 26, size: 30, color: C.mute, cls: 't-mono' });

  // countdown: full ring and "3" until the hold, drains 3-2-1, back to full at the loop
  const s0 = cue('count'), tLoop = cue('loop');
  ctx.onFrame((t) => {
    let p = 1, n = 3;
    if (t >= s0 && t < tLoop) { p = 1 - (t - s0) / 3; n = Math.max(0, 3 - Math.floor(t - s0)); }
    cr.set(clamp(p));
    num.textContent = String(n);
  });

  // hook: the bat, then the ball, then the first fact
  fx.pulse(tl, bat, cue('hook:bat') - 0.05, { scale: 1.08 });
  ctx.sfx('pop', cue('hook:bat') - 0.05, { gain: 0.5 });
  fx.pulse(tl, ball, cue('hook:ball') - 0.05, { scale: 1.15 });
  ctx.sfx('pop', cue('hook:ball') - 0.05, { gain: 0.5, pitch: 1.2 });
  tl.to(m1, { opacity: 1, duration: 0.18 }, cue('hook:cost') - 0.1);
  fx.pulse(tl, f1, cue('hook:dollar') - 0.05, { scale: 1.05 });
  // more: the second fact
  tl.to(m1, { opacity: 0, duration: 0.18 }, cue('more') - 0.1);
  tl.to(m2, { opacity: 1, duration: 0.18 }, cue('more') - 0.1);
  ctx.sfx('swish', cue('more') - 0.1, { gain: 0.45 });
  fx.pulse(tl, f2, cue('more:more') - 0.05, { scale: 1.05 });
  // ask: the question and the clock
  tl.to(m2, { opacity: 0, duration: 0.18 }, cue('ask') - 0.05);
  fx.pulse(tl, h1, cue('ask:ball') - 0.1, { scale: 1.06 });
  const rr = svg('circle', { cx: 820, cy: PROPY + 10, r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 });
  over.appendChild(rr);
  tl.fromTo(rr, { attr: { r: 84 }, opacity: 0.9 }, { attr: { r: 150 }, opacity: 0, duration: 0.55, ease: 'power2.out', immediateRender: false }, cue('ask:ball') - 0.05);
  fx.pulse(tl, num, cue('ask:Three') - 0.05, { scale: 1.3 });
  ctx.sfx('pop', cue('ask:Three') - 0.05, { gain: 0.6 });
  for (let i = 0; i < 3; i++) {
    ctx.sfx('tick', s0 + i, { gain: 0.9 });
    if (i > 0) fx.pulse(tl, num, s0 + i - 0.02, { scale: 1.2 });
  }
  ctx.sfx('rise', s0 + 0.6, { gain: 0.45 });

  // ---------------------------------------------------------- phase 3: ten cents?
  const tH = cue('heard');
  const opening = [h1, bat, ball, bL, kL, card, f1, f2, num, sec];
  for (const n of opening) fx.out(tl, n, tH - 0.25);
  fx.fadeOut(tl, rc, tH - 0.25, 0.2);
  ctx.sfx('whoosh', tH - 0.25, { gain: 0.6 });
  const ten = headline(L, '10¢', { y: 690, size: 330, color: C.sun });
  const kq = kicker(L, 'MOST PEOPLE SAY', { y: 440 });
  const tq = headline(L, '_?_', { x: 860, y: 560, size: 150 });
  gsap.set([ten, kq, tq], { autoAlpha: 0 });
  fx.in(tl, ten, tH - 0.05, { from: 0.5 });
  ctx.sfx('thud', tH, { gain: 0.8 });
  fx.in(tl, tq, cue('heard:right') - 0.1);
  fx.in(tl, kq, cue('heard:Most') - 0.1);
  fx.out(tl, tq, cue('heard:Most') - 0.1);
  fx.pulse(tl, ten, cue('heard:say') - 0.05, { scale: 1.06 });

  // ---------------------------------------------------------- phase 4: check it
  const tC = cue('check');
  fx.out(tl, ten, tC - 0.2); fx.out(tl, kq, tC - 0.2);
  const kc = kicker(L, 'CHECK IT', { y: 330 });
  const TY = 690;
  const tBall = tag(L, 290, TY, 'ball', '10¢', C.sun);
  const tBat = tag(L, 790, TY, 'bat', '$1.10', C.paper);
  gsap.set(tBat.price, { autoAlpha: 0 });
  const pArrow = arrow(over, 360, 520, 720, 520, { color: C.cyan, width: 10, bend: -0.22 });
  const plusLbl = label(L, '+ $1.00', { x: 540, y: 400, size: 62, color: C.cyan, cls: 't-display' });
  gsap.set(pArrow.head, { autoAlpha: 0 });
  fx.in(tl, kc, tC - 0.05);
  fx.in(tl, tBall, cue('check:ball') - 0.15, { from: 0.8 });
  ctx.sfx('pop', cue('check:ball') - 0.15, { gain: 0.6 });
  const tA = cue('check:bat') - 0.15;
  fx.fadeIn(tl, pArrow, tA, 0.05);
  fx.draw(tl, pArrow.path, tA, 0.3);
  tl.to(pArrow.head, { autoAlpha: 1, duration: 0.1 }, tA + 0.25);
  fx.in(tl, plusLbl, tA + 0.05);
  fx.in(tl, tBat, tA + 0.15, { from: 0.8 });
  ctx.sfx('swish', tA, { gain: 0.5 });
  fx.in(tl, tBat.price, cue('check:dollar') - 0.1);
  ctx.sfx('pop', cue('check:dollar') - 0.1, { gain: 0.6 });

  // ---------------------------------------------------------- phase 5: a dollar twenty, too much
  const tT = cue('total');
  const plus = headline(L, '+', { x: 540, y: TY + 10, size: 110, color: C.mute, width: 120 });
  const sumLine = el('div', '', { width: '860px', height: '6px', background: C.line, borderRadius: '3px' });
  L.appendChild(sumLine); place(sumLine, 540, 890);
  const tot = headline(L, '= $1.20', { y: 1000, size: 150, color: C.coral });
  const stp = stamp(L, 'TOO MUCH', { y: 1140, size: 76, color: C.coral, rotate: -6 });
  gsap.set([plus, sumLine, tot], { autoAlpha: 0 });
  fx.in(tl, plus, tT - 0.05);
  tl.fromTo(sumLine, { autoAlpha: 0, scaleX: 0 }, { autoAlpha: 1, scaleX: 1, duration: 0.3, ease: 'power3.out', immediateRender: false }, tT + 0.05);
  ctx.sfx('wipe', tT + 0.05, { gain: 0.4 });
  fx.in(tl, tot, cue('total:twenty') - 0.15, { from: 0.6 });
  ctx.sfx('thud', cue('total:twenty') - 0.1, { gain: 0.7 });
  fx.stamp(tl, stp, cue('total:much') - 0.1);
  ctx.sfx('brake', cue('total:much') - 0.1, { gain: 0.6 });

  // ---------------------------------------------------------- phase 6: five cents
  const tR = cue('real');
  fx.out(tl, stp, tR - 0.2);
  const p5 = el('div', 't-display', { fontSize: '108px', color: C.sun, whiteSpace: 'nowrap' }, '5¢');
  tBall.appendChild(p5); place(p5, 190, 222); gsap.set(p5, { autoAlpha: 0 });
  const p105 = el('div', 't-display', { fontSize: '108px', color: C.paper, whiteSpace: 'nowrap' }, '$1.05');
  tBat.appendChild(p105); place(p105, 190, 222); gsap.set(p105, { autoAlpha: 0 });
  const tot2 = headline(L, '= $1.10', { y: 1000, size: 150, color: C.mint });
  gsap.set(tot2, { autoAlpha: 0 });
  const t5 = cue('real:five') - 0.15;
  fx.out(tl, tBall.price, t5);
  fx.in(tl, p5, t5 + 0.05, { from: 0.5 });
  ctx.sfx('pop', t5 + 0.05, { gain: 0.6, pitch: 1.2 });
  const t105 = cue('real:five#2') - 0.15;
  fx.out(tl, tBat.price, t105);
  fx.in(tl, p105, t105 + 0.05, { from: 0.5 });
  ctx.sfx('pop', t105 + 0.05, { gain: 0.6 });
  const tOk = cue('real.end') + 0.05;
  fx.out(tl, tot, tOk - 0.1);
  fx.in(tl, tot2, tOk, { from: 0.6 });
  ctx.sfx('ding', tOk, { gain: 0.7 });

  // ---------------------------------------------------------- phase 7: half of top students
  const tS = cue('study');
  for (const n of [kc, tBall, tBat, plusLbl, plus, sumLine, tot2]) fx.out(tl, n, tS - 0.22);
  fx.fadeOut(tl, pArrow, tS - 0.22, 0.2);
  ctx.sfx('swish', tS - 0.2, { gain: 0.6 });
  const ks = kicker(L, 'IN ONE STUDY', { y: 360 });
  const kt = label(L, 'students at top universities', { y: 432, size: 40, color: C.mute });
  const figs = [];
  for (let i = 0; i < 10; i++) {
    const f = figure(L, { x: 540 + ((i % 5) - 2) * 172, y: i < 5 ? 640 : 860, size: 150, color: C.paper });
    gsap.set(f, { autoAlpha: 0 }); figs.push(f);
  }
  const said = headline(L, 'SAID _10¢_', { y: 1080, size: 96 });
  gsap.set(said, { autoAlpha: 0 });
  fx.in(tl, ks, tS - 0.05);
  fx.in(tl, kt, cue('study:students') - 0.1);
  figs.forEach((f, i) => fx.in(tl, f, tS + 0.05 + i * 0.05, { from: 0.6 }));
  ctx.sfx('pop', tS + 0.05, { gain: 0.5 });
  const tHalf = cue('study:half') - 0.1;
  figs.slice(0, 5).forEach((f, i) => {
    tl.set([...f.children].slice(1), { attr: { fill: C.coral } }, tHalf + i * 0.07);
    fx.pulse(tl, f, tHalf + i * 0.07, { scale: 1.12 });
  });
  ctx.sfx('thud', tHalf, { gain: 0.7 });
  fx.in(tl, said, cue('study:wrong') - 0.15);
  ctx.sfx('pop', cue('study:wrong') - 0.15, { gain: 0.5 });

  // ---------------------------------------------------------- phase 8: the fast answer
  const tF = cue('fast');
  for (const n of [ks, kt, said, ...figs]) fx.out(tl, n, tF - 0.22);
  ctx.sfx('whoosh', tF - 0.2, { gain: 0.6 });
  const kf = kicker(L, 'INSIDE YOUR HEAD', { y: 360 });
  const LX = 800, LY = 650;
  const lobe = Lobe(L, { x: LX, y: LY, size: 250 });
  lobe.idle(ctx);
  lobe.look(-0.9, -0.2);
  const qc = box(L, 260, 600, 320, 170, 32);
  const qt = el('div', 't-display abs', { fontSize: '74px', color: C.paper, whiteSpace: 'nowrap' }, 'BALL = ?');
  qc.appendChild(qt); place(qt, 160, 92);
  const fArrow = arrow(over, 430, 560, 655, 590, { color: C.sun, width: 12, bend: -0.25 });
  gsap.set(fArrow.head, { autoAlpha: 0 });
  const fastLbl = label(L, 'FAST', { x: 545, y: 470, size: 56, color: C.sun, cls: 't-display' });
  const token = el('div', 't-display', { fontSize: '70px', color: C.sun, whiteSpace: 'nowrap' }, '10¢');
  L.appendChild(token); place(token, 300, 600); gsap.set(token, { autoAlpha: 0 });
  const right = label(L, 'FEELS RIGHT', { x: LX, y: LY + 190, size: 50, color: C.paper, cls: 't-display' });
  gsap.set(right, { autoAlpha: 0 });
  fx.in(tl, kf, tF - 0.05);
  fx.in(tl, qc, tF, { from: 0.85 });
  fx.in(tl, lobe, tF + 0.1, { from: 0.4 });
  ctx.sfx('pop', tF + 0.1, { gain: 0.6 });
  const tFa = cue('fast:fast') - 0.15;
  fx.fadeIn(tl, fArrow, tFa, 0.05);
  fx.draw(tl, fArrow.path, tFa, 0.2);
  tl.to(fArrow.head, { autoAlpha: 1, duration: 0.08 }, tFa + 0.18);
  fx.in(tl, fastLbl, tFa);
  tl.set(token, { autoAlpha: 1 }, tFa + 0.05);
  tl.fromTo(token, { x: 300, y: 600, scale: 0.6 }, { x: LX, y: LY - 205, scale: 1.25, duration: 0.35, ease: 'power3.out', immediateRender: false }, tFa + 0.05);
  ctx.sfx('whoosh', tFa, { gain: 0.5 });
  lobe.lookTo(tl, tFa + 0.2, -0.6, -0.8, 0.2);
  fx.in(tl, right, cue('fast:right') - 0.1);
  lobe.surprise(tl, cue('fast:right') - 0.05, 0.5);
  ctx.sfx('ding', cue('fast:right') - 0.05, { gain: 0.5 });

  // ---------------------------------------------------------- phase 9: the slow check is skipped
  const tK = cue('skip');
  const cb = box(L, 260, 980, 320, 150, 32);
  const ct = el('div', 't-display abs', { fontSize: '70px', color: C.cyan }, 'CHECK');
  cb.appendChild(ct); place(ct, 160, 80);
  const slowLbl = label(L, 'SLOW · EFFORT', { x: 260, y: 1100, size: 32, color: C.mute, cls: 't-mono' });
  const sPath = svg('path', { d: `M${LX - 60} ${LY + 140} Q ${LX - 120} ${LY + 330} 440 975`, fill: 'none', stroke: C.cyan, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-dasharray': '4 22' });
  over.appendChild(sPath);
  // reveal the dashed path with a mask-like trim: draw it in by growing a clip rectangle
  const clipId = 'slowclip';
  const clipR = svg('rect', { x: 400, y: LY + 120, width: 500, height: 0 });
  over.appendChild(svg('clipPath', { id: clipId }, [clipR]));
  sPath.setAttribute('clip-path', `url(#${clipId})`);
  const strike = el('div', '', { width: '380px', height: '12px', background: C.coral, borderRadius: '6px' });
  L.appendChild(strike); place(strike, 260, 980, { rotation: -14 });
  gsap.set([cb, slowLbl, strike], { autoAlpha: 0 });
  fx.out(tl, right, tK - 0.1);
  fx.in(tl, cb, cue('skip:checking') - 0.15, { from: 0.85 });
  ctx.sfx('pop', cue('skip:checking') - 0.15, { gain: 0.5 });
  lobe.lookTo(tl, cue('skip:checking'), -0.7, 0.8, 0.3);
  tl.to(clipR, { attr: { height: 140 }, duration: 0.9, ease: 'none' }, cue('skip:checking'));
  fx.in(tl, slowLbl, cue('skip:effort') - 0.15);
  fx.pulse(tl, slowLbl, cue('skip:effort') + 0.15, { scale: 1.15 });
  tl.to(sPath, { opacity: 0.3, duration: 0.3 }, cue('skip:sure') - 0.1);
  lobe.lookTo(tl, cue('skip:sure') - 0.1, -0.6, -0.8, 0.25);
  const tSk = cue('skip:skip') - 0.1;
  tl.to(cb, { autoAlpha: 0.35, duration: 0.2 }, tSk);
  tl.fromTo(strike, { autoAlpha: 1, scaleX: 0 }, { autoAlpha: 1, scaleX: 1, duration: 0.22, ease: 'power3.out', immediateRender: false }, tSk);
  ctx.sfx('brake', tSk, { gain: 0.5 });
  lobe.squint(tl, tSk + 0.1, 0.6);

  // ---------------------------------------------------------- phase 10: the line
  const tL = cue('line');
  for (const n of [kf, qc, fastLbl, token, cb, slowLbl, strike]) fx.out(tl, n, tL - 0.22);
  fx.fadeOut(tl, fArrow, tL - 0.22, 0.2);
  fx.fadeOut(tl, sPath, tL - 0.22, 0.2);
  tl.to(lobe, { x: 540, y: 560, scale: 1.15, duration: 0.55, ease: ctx.EASE.move }, tL - 0.2);
  lobe.lookTo(tl, tL, 0, 0.7, 0.3);
  ctx.sfx('swish', tL - 0.2, { gain: 0.6 });
  const h5 = headline(L, 'THE ANSWER THAT FEELS RIGHT', { y: 850, size: 78, color: C.mute, width: 960 });
  const h6 = headline(L, 'IS THE ONE YOU\n*NEVER* *CHECK.*', { y: 1030, size: 118 });
  gsap.set([h5, h6], { autoAlpha: 0 });
  fx.words(tl, h5, tL, { stagger: 0.08 });
  fx.words(tl, h6, cue('line:is') - 0.08, { stagger: 0.1 });
  ctx.sfx('thud', cue('line:never') - 0.05, { gain: 0.9 });

  // ---------------------------------------------------------- loop back to frame 0
  for (const n of [h5, h6, lobe]) fx.out(tl, n, tLoop - 0.1);
  const home = [[h1, 540, H1Y], [bat, 330, PROPY], [ball, 820, PROPY + 10], [bL, 330, LBLY], [kL, 820, LBLY],
    [card, 540, CARDY], [f1, 540, L1Y + 4], [f2, 540, L2Y + 4], [num, RX, RY + 6], [sec, RX + 34, RY + 26]];
  home.forEach(([n, x, y], i) => {
    tl.set(n, { autoAlpha: 0, scale: 0.88, x, y }, tLoop - 0.05);
    tl.to(n, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'power3.out' }, tLoop + Math.min(i, 6) * 0.04);
  });
  tl.to(rc, { autoAlpha: 1, duration: 0.3 }, tLoop + 0.1);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
}
