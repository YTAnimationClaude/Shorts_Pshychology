// The liking gap (Boothby, Cooney, Sandstrom & Clark 2018; Mastroianni et al. 2021). Format "why-you".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook    frame 0: "AFTER MOST CHATS, YOUR BRAIN *MISJUDGES* THE OTHER PERSON" (captions off). Lobe ("you", left)
//            and a blue pawn ("them", right) chatting: two speech bubbles with typing dots. Labels YOU / THEM.
//  2 walk    hook, partner and bubbles go; a thought cloud opens over Lobe: a replayed speech bubble with a
//            rewind icon and a looping replay bar; on "awkward" the bubble's dots turn into a coral "UM...".
//  3 sure    the cloud now holds a small "them" and a liking meter that drops to almost nothing on "boring".
//  4 why     cloud out; headline "SO WHY DOES THIS *HAPPEN?*" (captions off); Lobe to the middle, looking up.
//  5 study   kicker "IN ONE STUDY"; two strangers (paper + blue pawns) chatting; a 5-minute ring fills; "5 MIN".
//  6 rate    a sun meter under each stranger fills on "liked" ("LIKED THEM").
//  7 guess   a coral thought cloud over each with a short coral meter and "?" on "guessed".
//  8 result  strangers out; two bars: GUESSED (coral) grows short, a coral down arrow on "low".
//  9 gap     ACTUAL (sun) grows taller on "liked"; a bracket between the tops; headline "THE *LIKING* GAP".
// 10 rooms   bars out; kicker "NEW ROOMMATES"; two pawns in a room; five month tiles pop, each with the same
//            small gap (coral short, sun tall); "STILL THERE" on "months".
// 11 idea    kicker "ONE LEADING IDEA"; Lobe big in the middle; a report card with a coral "D" on "grade";
//            a cyan magnifier over Lobe's eye on "critic", Lobe squints.
// 12 notice  coral pills "UM...", "...", "UH" pop around Lobe on "stumble", "silence", "noticed".
// 13 saw     Lobe to the left; the partner appears on the right with a thought cloud: a small Lobe and a sun
//            meter that fills high on "enjoyed"; kicker "WHAT THEY SAW".
// 14 line    headline "THEY LIKED YOU *MORE* THAN YOU THINK" (captions off); the meter pulses; Lobe blinks.
//            Then everything returns to the opening chat for the loop.
import { background, headline, label, kicker, fx, canvas, Lobe, place, rings, figure, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.6;
export const thumbAt = 0;
export const thumb = { line: 'THEY LIKED YOU\n*MORE* THAN YOU THINK' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const BLUE = '#5468FF';
const LB = { x: 280, y: 930 }, TH = { x: 800, y: 935 };

function box(parent, w, h, x, y) {      // an SVG centred on (x, y) with its origin in the middle
  const s = svg('svg', { width: w, height: h, viewBox: `${-w / 2} ${-h / 2} ${w} ${h}` });
  s.style.overflow = 'visible';
  parent.appendChild(s); place(s, x, y);
  return s;
}

// a speech bubble with three typing dots; tail toward (tx, ty) in local px
function bubble(parent, x, y, { w = 210, h = 120, fill = C.paper, dot = C.ink, tx = -70, ty = 90 } = {}) {
  const b = box(parent, w + 60, h + 80, x, y);
  b.appendChild(svg('path', { d: `M${-w * 0.22} ${h / 2 - 4} L${tx} ${ty} L${-w * 0.02} ${h / 2 - 4} Z`, fill }));
  b.appendChild(svg('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: h / 2, fill }));
  b.dots = [-1, 0, 1].map((k) => { const c = svg('circle', { cx: k * 44, cy: 0, r: 15, fill: dot }); b.appendChild(c); return c; });
  return b;
}

// a thought cloud: a merged cluster of circles plus two trailing puffs toward (tx, ty)
function cloud(parent, x, y, r, { tx = -1, ty = 1, fill = C.line } = {}) {
  const s = box(parent, r * 3, r * 3, x, y);
  s.appendChild(svg('circle', { cx: 0, cy: 0, r, fill }));
  for (let k = 0; k < 8; k++) {
    const a = k / 8 * Math.PI * 2 + 0.2;
    s.appendChild(svg('circle', { cx: Math.cos(a) * r * 0.82, cy: Math.sin(a) * r * 0.82, r: r * 0.36, fill }));
  }
  const n = Math.hypot(tx, ty);
  s.appendChild(svg('circle', { cx: tx / n * r * 1.32, cy: ty / n * r * 1.32, r: r * 0.16, fill }));
  s.appendChild(svg('circle', { cx: tx / n * r * 1.6, cy: ty / n * r * 1.6, r: r * 0.09, fill }));
  return s;
}

// a horizontal meter (track + fill) centred on (x, y); m.fill(tl, at, p, dur)
function hmeter(parent, x, y, { w = 280, h = 34, color = C.sun } = {}) {
  const s = box(parent, w + 20, h + 20, x, y);
  s.appendChild(svg('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: h / 2, fill: C.ink3 }));
  const f = svg('rect', { x: -w / 2, y: -h / 2, width: h, height: h, rx: h / 2, fill: color, opacity: 0 });
  s.appendChild(f);
  s.fillTo = (tl, at, p, dur = 0.6) => {
    tl.to(f, { opacity: 1, duration: 0.1 }, at);
    return tl.to(f, { attr: { width: Math.max(h, w * p) }, duration: dur, ease: 'power3.out' }, at);
  };
  s.bar = f;
  return s;
}

function heart(color, s = 1) {
  return svg('path', { d: 'M0 10 C-14 -2 -24 -8 -24 -18 C-24 -28 -12 -32 0 -22 C12 -32 24 -28 24 -18 C24 -8 14 -2 0 10 Z', fill: color, transform: `scale(${s})` });
}

function pill(parent, txt, x, y, color = C.coral, size = 58) {
  const n = label(parent, txt, { x, y, size, color, cls: 't-display' });
  n.style.padding = '10px 34px'; n.style.borderRadius = '60px'; n.style.border = `5px solid ${color}`;
  return n;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: BLUE });
  const back = canvas(ctx.layer('back', 5));
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // typing dots: every bubble registered here bounces its dots while visible
  const typing = [];
  ctx.onFrame((t) => {
    for (const { b, phase, on } of typing) {
      if (!on(t)) continue;
      b.dots.forEach((d, i) => d.setAttribute('cy', (-Math.max(0, Math.sin(t * 7 + phase - i * 0.9)) * 14).toFixed(2)));
    }
  });

  // ---------------------------------------------------------- phase 1: the chat (frame 0)
  const lobe = Lobe(L, { x: LB.x, y: LB.y, size: 250 });
  lobe.idle(ctx, { amp: 5, speed: 1.4 });
  lobe.look(1, -0.3);
  const them = figure(L, { x: TH.x, y: TH.y, size: 290, color: BLUE });
  const youLbl = label(L, 'YOU', { x: LB.x, y: 1125, size: 46, color: C.coral, cls: 't-display' });
  const themLbl = label(L, 'THEM', { x: TH.x, y: 1125, size: 46, color: C.mute, cls: 't-display' });
  const bubA = bubble(L, 420, 670, { fill: C.paper, dot: C.ink, tx: -80, ty: 100 });
  const bubB = bubble(L, 680, 590, { fill: BLUE, dot: C.paper, tx: 70, ty: 110 });
  typing.push({ b: bubA, phase: 0, on: () => true }, { b: bubB, phase: 2.4, on: () => true });
  const h1 = headline(L, 'AFTER MOST CHATS,\nYOUR BRAIN *MISJUDGES*\nTHE OTHER PERSON', { y: 395, size: 84 });
  const opening = [[them, TH.x, TH.y], [youLbl, LB.x, 1125], [themLbl, TH.x, 1125], [bubA, 420, 670], [bubB, 680, 590], [h1, 540, 395]];

  // ---------------------------------------------------------- phase 2: replaying every awkward pause
  const tW = cue('walk');
  for (const n of [h1, them, themLbl, bubB, bubA]) fx.out(tl, n, tW - 0.18);
  fx.out(tl, youLbl, tW - 0.18);
  ctx.sfx('swish', tW - 0.15, { gain: 0.45 });
  const CL = { x: 640, y: 560 };
  const cl1 = cloud(L, CL.x, CL.y, 190, { tx: -1, ty: 1.1 });
  fx.in(tl, cl1, tW - 0.05, { from: 0.6 });
  ctx.sfx('pop', tW - 0.05, { gain: 0.5 });
  lobe.lookTo(tl, tW, 0.8, -0.9, 0.3);
  const rep = bubble(L, CL.x - 40, CL.y - 50, { w: 200, h: 110, fill: C.paper, dot: C.mute, tx: -60, ty: 80 });
  const tRep = cue('walk:replaying') - 0.1, tAw = cue('walk:awkward') - 0.1;
  typing.push({ b: rep, phase: 1, on: (t) => t < tAw });
  fx.in(tl, rep, tW + 0.12, { from: 0.6 });
  const rew = box(L, 90, 60, CL.x + 110, CL.y - 120);
  rew.appendChild(svg('path', { d: 'M0 -24 L-36 0 L0 24 Z M36 -24 L0 0 L36 24 Z', fill: C.coral }));
  fx.in(tl, rew, tRep, { from: 0.5 });
  ctx.sfx('tick', tRep, { gain: 0.5 });
  // replay bar with a looping playhead
  const RB = { x0: CL.x - 150, x1: CL.x + 150, y: CL.y + 95 };
  const rbar = svg('g', { opacity: 0 }, [
    svg('line', { x1: RB.x0, y1: RB.y, x2: RB.x1, y2: RB.y, stroke: C.ink3, 'stroke-width': 12, 'stroke-linecap': 'round' }),
  ]);
  const rprog = svg('line', { x1: RB.x0, y1: RB.y, x2: RB.x0, y2: RB.y, stroke: C.coral, 'stroke-width': 12, 'stroke-linecap': 'round' });
  const rhead = svg('circle', { cx: RB.x0, cy: RB.y, r: 14, fill: C.paper });
  rbar.append(rprog, rhead); over.appendChild(rbar);
  tl.to(rbar, { opacity: 1, duration: 0.25 }, tRep);
  ctx.onFrame((t) => {
    const p = ((Math.max(0, t - tRep)) / 1.3) % 1, x = RB.x0 + p * (RB.x1 - RB.x0);
    rprog.setAttribute('x2', x.toFixed(1)); rhead.setAttribute('cx', x.toFixed(1));
  });
  // "awkward": the dots become a coral "UM..."
  const um = label(L, 'UM...', { x: CL.x - 40, y: CL.y - 52, size: 64, color: C.coral, cls: 't-display' });
  for (const d of rep.dots) tl.to(d, { opacity: 0, duration: 0.12 }, tAw);
  fx.in(tl, um, tAw, { from: 0.5, y: 0 });
  ctx.sfx('thud', tAw, { gain: 0.45 });
  lobe.squint(tl, tAw + 0.05, 0.6, 0.4);

  // ---------------------------------------------------------- phase 3: sure they found you boring
  const tS = cue('sure');
  for (const n of [rep, um, rew]) fx.out(tl, n, tS - 0.15);
  tl.to(rbar, { opacity: 0, duration: 0.2 }, tS - 0.15);
  const mini = figure(L, { x: CL.x - 80, y: CL.y + 10, size: 170, color: BLUE });
  fx.in(tl, mini, tS - 0.02, { from: 0.6 });
  const vm = box(L, 100, 300, CL.x + 110, CL.y + 10);
  vm.appendChild(svg('rect', { x: -26, y: -110, width: 52, height: 220, rx: 26, fill: C.ink3 }));
  const vmf = svg('rect', { x: -26, y: -110, width: 52, height: 220, rx: 26, fill: C.coral });
  vm.appendChild(vmf);
  vm.appendChild(svg('g', { transform: 'translate(0 -150)' }, [heart(C.coral, 1.3)]));
  fx.in(tl, vm, tS + 0.05, { from: 0.6 });
  ctx.sfx('pop', tS, { gain: 0.45 });
  const tB = cue('sure:boring') - 0.1;
  tl.to(vmf, { attr: { y: 70, height: 40 }, duration: 0.55, ease: 'power3.in' }, tB);
  ctx.sfx('drop', tB, { gain: 0.5 });
  lobe.squint(tl, tB + 0.1, 0.5, 0.55);

  // ---------------------------------------------------------- phase 4: so why does this happen?
  const tY = cue('why');
  for (const n of [cl1, mini, vm]) fx.out(tl, n, tY - 0.18);
  ctx.sfx('whoosh', tY - 0.15, { gain: 0.5 });
  const h2 = headline(L, 'SO WHY DOES\nTHIS *HAPPEN?*', { y: 380, size: 104 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tY - 0.08, { stagger: 0.09 });
  tl.to(lobe, { x: 540, y: 830, scale: 1.25, duration: 0.6, ease: ctx.EASE.move }, tY - 0.15);
  lobe.lookTo(tl, tY + 0.1, 0, -1, 0.3);

  // ---------------------------------------------------------- phase 5: strangers chat for 5 minutes
  const tSt = cue('study');
  fx.out(tl, h2, tSt - 0.2);
  ctx.sfx('whoosh', tSt - 0.18, { gain: 0.55 });
  tl.to(lobe, { x: 905, y: 1150, scale: 0.42, duration: 0.6, ease: ctx.EASE.move }, tSt - 0.2);
  lobe.lookTo(tl, tSt + 0.25, -1, -0.6, 0.3);
  const k1 = kicker(L, 'IN ONE STUDY', { y: 340 });
  fx.in(tl, k1, tSt);
  const SA = { x: 300, y: 790 }, SB = { x: 780, y: 790 };
  const sA = figure(L, { x: SA.x, y: SA.y, size: 230, color: C.paper });
  const sB = figure(L, { x: SB.x, y: SB.y, size: 230, color: BLUE });
  fx.in(tl, sA, tSt + 0.05);
  fx.in(tl, sB, tSt + 0.17);
  ctx.sfx('pop', tSt + 0.05, { gain: 0.5 });
  for (const n of [sA, sB]) fx.pulse(tl, n, cue('study:strangers') - 0.08, { scale: 1.08 });
  const tCh = cue('study:chatted') - 0.1;
  const bA = bubble(L, 410, 600, { w: 170, h: 96, fill: C.paper, dot: C.ink, tx: -70, ty: 80 });
  const bB = bubble(L, 670, 600, { w: 170, h: 96, fill: BLUE, dot: C.paper, tx: 70, ty: 80 });
  bA.dots.forEach((d) => d.setAttribute('r', 12)); bB.dots.forEach((d) => d.setAttribute('r', 12));
  bA.dots.forEach((d, i) => d.setAttribute('cx', (i - 1) * 36)); bB.dots.forEach((d, i) => d.setAttribute('cx', (i - 1) * 36));
  typing.push({ b: bA, phase: 0.5, on: () => true }, { b: bB, phase: 2.9, on: () => true });
  fx.in(tl, bA, tCh, { from: 0.5 });
  fx.in(tl, bB, tCh + 0.25, { from: 0.5 });
  ctx.sfx('pop', tCh + 0.25, { gain: 0.4, pitch: 3 });
  const RG = { x: 540, y: 470, r: 70 };
  const rg = svg('g', { opacity: 0 }); over.appendChild(rg);
  rg.appendChild(svg('circle', { cx: RG.x, cy: RG.y, r: RG.r, fill: 'none', stroke: C.ink3, 'stroke-width': 14 }));
  const rgf = svg('circle', { cx: RG.x, cy: RG.y, r: RG.r, fill: 'none', stroke: C.sun, 'stroke-width': 14, 'stroke-linecap': 'round', transform: `rotate(-90 ${RG.x} ${RG.y})`, 'stroke-dasharray': (2 * Math.PI * RG.r).toFixed(1), 'stroke-dashoffset': (2 * Math.PI * RG.r).toFixed(1) });
  rg.appendChild(rgf);
  const t5 = cue('study:5') - 0.12, tR = cue('rate');
  const rgTxt = label(L, '5 MIN', { x: RG.x, y: RG.y + 2, size: 46, color: C.sun, cls: 't-display' });
  tl.to(rg, { opacity: 1, duration: 0.2 }, t5);
  fx.in(tl, rgTxt, t5, { from: 0.5, y: 0 });
  ctx.sfx('tick', t5, { gain: 0.55 });
  const CIRC = 2 * Math.PI * RG.r;
  ctx.onFrame((t) => { const p = clamp((t - t5) / Math.max(0.5, tR - t5 - 0.1)); rgf.setAttribute('stroke-dashoffset', (CIRC * (1 - p * 0.999)).toFixed(1)); });

  // ---------------------------------------------------------- phase 6: each rated how much they liked the partner
  for (const n of [bA, bB, rgTxt]) fx.out(tl, n, tR - 0.15);
  tl.to(rg, { opacity: 0, duration: 0.2 }, tR - 0.15);
  const mA = hmeter(L, SA.x, 990, { w: 300 }), mB = hmeter(L, SB.x, 990, { w: 300 });
  fx.in(tl, mA, tR - 0.02); fx.in(tl, mB, tR + 0.06);
  const tLk = cue('rate:liked') - 0.12;
  mA.fillTo(tl, tLk, 0.78); mB.fillTo(tl, tLk + 0.1, 0.74);
  ctx.sfx('rise', tLk, { gain: 0.4 });
  const lkA = label(L, 'LIKED THEM', { x: SA.x, y: 1060, size: 40, color: C.sun, cls: 't-display' });
  const lkB = label(L, 'LIKED THEM', { x: SB.x, y: 1060, size: 40, color: C.sun, cls: 't-display' });
  fx.in(tl, lkA, tLk); fx.in(tl, lkB, tLk + 0.1);
  for (const n of [sA, sB]) fx.pulse(tl, n, tLk + 0.05, { scale: 1.06 });

  // ---------------------------------------------------------- phase 7: and guessed how much the partner liked them
  const tG = cue('guess'), tGu = cue('guess:guessed') - 0.12;
  const gA = cloud(L, SA.x + 30, 500, 105, { tx: -0.3, ty: 1 });
  const gB = cloud(L, SB.x - 30, 500, 105, { tx: 0.3, ty: 1 });
  fx.in(tl, gA, tG - 0.02, { from: 0.6 }); fx.in(tl, gB, tG + 0.08, { from: 0.6 });
  ctx.sfx('pop', tG, { gain: 0.45 });
  const qA = label(L, '?', { x: SA.x + 30, y: 460, size: 80, color: C.coral, cls: 't-display' });
  const qB = label(L, '?', { x: SB.x - 30, y: 460, size: 80, color: C.coral, cls: 't-display' });
  fx.in(tl, qA, tG + 0.1, { from: 0.4 }); fx.in(tl, qB, tG + 0.18, { from: 0.4 });
  const gmA = hmeter(L, SA.x + 30, 540, { w: 150, h: 26, color: C.coral }), gmB = hmeter(L, SB.x - 30, 540, { w: 150, h: 26, color: C.coral });
  fx.in(tl, gmA, tGu - 0.05); fx.in(tl, gmB, tGu);
  gmA.fillTo(tl, tGu + 0.05, 0.42); gmB.fillTo(tl, tGu + 0.12, 0.4);
  ctx.sfx('tick', tGu, { gain: 0.5, pitch: -2 });

  // ---------------------------------------------------------- phase 8: most people guessed too low
  const tRe = cue('result');
  for (const n of [sA, sB, mA, mB, lkA, lkB, gA, gB, qA, qB, gmA, gmB, k1]) fx.out(tl, n, tRe - 0.2);
  ctx.sfx('whoosh', tRe - 0.18, { gain: 0.55 });
  const BASE = 1030, BH = 560, BW = 220, BX = [360, 720];
  const chart = svg('g', { opacity: 0 }); back.appendChild(chart);
  chart.appendChild(svg('line', { x1: 170, y1: BASE, x2: 910, y2: BASE, stroke: C.line, 'stroke-width': 8, 'stroke-linecap': 'round' }));
  const barG = svg('rect', { x: BX[0] - BW / 2, y: BASE, width: BW, height: 0, rx: 18, fill: C.coral });
  const barA = svg('rect', { x: BX[1] - BW / 2, y: BASE, width: BW, height: 0, rx: 18, fill: C.sun });
  chart.append(barG, barA);
  tl.to(chart, { opacity: 1, duration: 0.25 }, tRe - 0.05);
  const lG = label(L, 'GUESSED', { x: BX[0], y: BASE + 55, size: 50, color: C.coral, cls: 't-display' });
  const lA = label(L, 'ACTUAL', { x: BX[1], y: BASE + 55, size: 50, color: C.sun, cls: 't-display' });
  fx.in(tl, lG, tRe);
  const hG = BH * 0.42, hA = BH * 0.8;
  const tGs = cue('result:guessed') - 0.15;
  tl.to(barG, { attr: { y: BASE - hG, height: hG }, duration: 0.6, ease: 'power3.out' }, tGs);
  ctx.sfx('pop', tGs, { gain: 0.45 });
  const tLo = cue('result:low') - 0.12;
  const dn = box(L, 120, 160, BX[0], BASE - hG - 110);
  dn.appendChild(svg('path', { d: 'M0 50 L0 -50', stroke: C.coral, 'stroke-width': 16, 'stroke-linecap': 'round' }));
  dn.appendChild(svg('path', { d: 'M-34 18 L0 54 L34 18', fill: 'none', stroke: C.coral, 'stroke-width': 16, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  fx.in(tl, dn, tLo, { from: 0.5, y: -30 });
  ctx.sfx('drop', tLo, { gain: 0.5 });

  // ---------------------------------------------------------- phase 9: partners liked them more; the liking gap
  const tGp = cue('gap');
  fx.out(tl, dn, tGp - 0.1);
  fx.in(tl, lA, tGp);
  const tLd = cue('gap:liked') - 0.15;
  tl.to(barA, { attr: { y: BASE - hA, height: hA }, duration: 0.7, ease: 'power3.out' }, tLd);
  ctx.sfx('rise', tLd, { gain: 0.45 });
  const tMo = cue('gap:more') - 0.1;
  const gapY0 = BASE - hA, gapY1 = BASE - hG;
  const brk = svg('g', { opacity: 0 }, [
    svg('line', { x1: BX[0] - BW / 2, y1: gapY1, x2: BX[1] + BW / 2, y2: gapY1, stroke: C.paper, 'stroke-width': 5, 'stroke-dasharray': '14 12', opacity: 0.6 }),
    svg('path', { d: `M${BX[1] + BW / 2 + 30} ${gapY0 + 6} L${BX[1] + BW / 2 + 52} ${gapY0 + 6} L${BX[1] + BW / 2 + 52} ${gapY1 - 6} L${BX[1] + BW / 2 + 30} ${gapY1 - 6}`, fill: 'none', stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
  ]);
  over.appendChild(brk);
  tl.to(brk, { opacity: 1, duration: 0.3 }, tMo);
  ctx.sfx('ding', tMo, { gain: 0.5 });
  const rr = rings(over, [[BX[1], gapY0]], { color: C.sun, width: 8 });
  fx.rings(tl, rr, tMo, { r1: 40, r2: 170, dur: 0.7 });
  const h3 = headline(L, 'THE *LIKING* GAP', { y: 345, size: 104 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.words(tl, h3, cue('gap:thought') - 0.1, { stagger: 0.1 });
  ctx.sfx('thud', cue('gap:thought') - 0.1, { gain: 0.5 });

  // ---------------------------------------------------------- phase 10: new roommates, gap lasted for months
  const tRo = cue('rooms');
  tl.to([chart, brk], { opacity: 0, duration: 0.22 }, tRo - 0.2);
  for (const n of [lG, lA]) fx.out(tl, n, tRo - 0.2);
  tl.to(h3, { y: 330, scale: 0.8, duration: 0.5, ease: ctx.EASE.move }, tRo - 0.2);
  ctx.sfx('swish', tRo - 0.18, { gain: 0.5 });
  const room = box(back, 720, 400, 540, 640);
  room.appendChild(svg('rect', { x: -330, y: -170, width: 660, height: 340, rx: 34, fill: C.ink3 }));
  room.appendChild(svg('rect', { x: -250, y: -110, width: 120, height: 180, rx: 12, fill: C.ink2 }));      // door
  room.appendChild(svg('circle', { cx: -150, cy: -10, r: 8, fill: C.line }));
  room.appendChild(svg('rect', { x: 160, y: -120, width: 120, height: 100, rx: 10, fill: C.ink2 }));      // window
  fx.in(tl, room, tRo, { from: 0.85 });
  const rA = figure(L, { x: 430, y: 690, size: 170, color: C.paper });
  const rB = figure(L, { x: 650, y: 690, size: 170, color: BLUE });
  fx.in(tl, rA, cue('rooms:roommates') - 0.15); fx.in(tl, rB, cue('rooms:roommates') - 0.05);
  ctx.sfx('pop', cue('rooms:roommates') - 0.15, { gain: 0.45 });
  const k2 = kicker(L, 'NEW ROOMMATES', { y: 432 });
  fx.in(tl, k2, cue('rooms:college') - 0.1);
  const tiles = [];
  const tG0 = cue('rooms:gap') - 0.15, tMn = cue('rooms:months') - 0.1;
  for (let i = 0; i < 5; i++) {
    const x = 190 + i * 175;
    const tb = box(L, 160, 160, x, 960);
    tb.appendChild(svg('rect', { x: -70, y: -70, width: 140, height: 140, rx: 22, fill: C.ink3 }));
    tb.appendChild(svg('rect', { x: -70, y: -70, width: 140, height: 30, rx: 12, fill: C.line }));
    tb.appendChild(svg('rect', { x: -40, y: 50 - 34, width: 30, height: 34, rx: 6, fill: C.coral }));
    tb.appendChild(svg('rect', { x: 10, y: 50 - 66, width: 30, height: 66, rx: 6, fill: C.sun }));
    tiles.push(tb);
    fx.in(tl, tb, tG0 + i * ((tMn - tG0) / 5), { from: 0.5 });
    ctx.sfx('tick', tG0 + i * ((tMn - tG0) / 5), { gain: 0.35, pitch: i });
  }
  const still = label(L, 'STILL THERE', { x: 540, y: 1105, size: 54, color: C.sun, cls: 't-display' });
  fx.in(tl, still, tMn);
  ctx.sfx('ding', tMn, { gain: 0.45 });

  // ---------------------------------------------------------- phase 11: one leading idea: your inner critic grades it
  const tI = cue('idea');
  for (const n of [h3, room, rA, rB, k2, still, ...tiles]) fx.out(tl, n, tI - 0.2);
  ctx.sfx('whoosh', tI - 0.18, { gain: 0.55 });
  const k3 = kicker(L, 'ONE LEADING IDEA', { y: 340 });
  fx.in(tl, k3, tI);
  const LC = { x: 470, y: 800 };
  tl.to(lobe, { x: LC.x, y: LC.y, scale: 1.55, duration: 0.6, ease: ctx.EASE.move }, tI - 0.2);
  lobe.lookTo(tl, tI + 0.3, 1, 0.3, 0.3);
  const card = box(L, 240, 300, 830, 860);
  card.appendChild(svg('rect', { x: -105, y: -135, width: 210, height: 270, rx: 18, fill: C.paper }));
  card.appendChild(svg('rect', { x: -75, y: 48, width: 150, height: 12, rx: 6, fill: '#D9D4C8' }));
  card.appendChild(svg('rect', { x: -75, y: 76, width: 110, height: 12, rx: 6, fill: '#D9D4C8' }));
  const grade = label(L, 'D', { x: 830, y: 805, size: 150, color: C.coral, cls: 't-display' });
  const tGr = cue('idea:grade') - 0.12;
  fx.in(tl, card, tGr, { from: 0.6 });
  fx.in(tl, grade, tGr + 0.12, { from: 1.8, y: 0, dur: 0.25 });
  ctx.sfx('thud', tGr + 0.12, { gain: 0.5 });
  // magnifier over Lobe's right eye
  const mag = box(L, 260, 260, LC.x + 40, LC.y - 30);
  mag.appendChild(svg('circle', { cx: 0, cy: 0, r: 62, fill: C.cyan, opacity: 0.12 }));
  mag.appendChild(svg('circle', { cx: 0, cy: 0, r: 62, fill: 'none', stroke: C.cyan, 'stroke-width': 14 }));
  mag.appendChild(svg('path', { d: 'M46 46 L104 104', stroke: C.cyan, 'stroke-width': 22, 'stroke-linecap': 'round' }));
  const tCr = cue('idea:critic') - 0.12;
  fx.in(tl, mag, tCr, { from: 0.5 });
  ctx.sfx('pop', tCr, { gain: 0.5 });
  lobe.squint(tl, tCr + 0.05, 1.0, 0.45);

  // ---------------------------------------------------------- phase 12: every stumble, every silence you noticed
  const tN = cue('notice');
  fx.out(tl, mag, tN - 0.12);
  const p1 = pill(L, 'UM...', 200, 520), p2 = pill(L, '. . .', 760, 520), p3 = pill(L, 'UH', 190, 1120);
  fx.in(tl, p1, cue('notice:stumble') - 0.12, { from: 0.5 });
  ctx.sfx('pop', cue('notice:stumble') - 0.12, { gain: 0.5 });
  lobe.lookTo(tl, cue('notice:stumble') - 0.1, -1, -0.8, 0.2);
  fx.in(tl, p2, cue('notice:silence') - 0.12, { from: 0.5 });
  ctx.sfx('pop', cue('notice:silence') - 0.12, { gain: 0.5, pitch: 2 });
  lobe.lookTo(tl, cue('notice:silence') - 0.1, 1, -0.8, 0.2);
  fx.in(tl, p3, cue('notice:noticed') - 0.12, { from: 0.5 });
  ctx.sfx('pop', cue('notice:noticed') - 0.12, { gain: 0.5, pitch: 4 });
  lobe.lookTo(tl, cue('notice:noticed') - 0.1, -1, 0.8, 0.2);

  // ---------------------------------------------------------- phase 13: they saw someone they enjoyed talking to
  const tSa = cue('saw');
  for (const n of [p1, p2, p3, card, grade, k3]) fx.out(tl, n, tSa - 0.2);
  ctx.sfx('whoosh', tSa - 0.18, { gain: 0.55 });
  tl.to(lobe, { x: LB.x, y: LB.y + 20, scale: 1, duration: 0.6, ease: ctx.EASE.move }, tSa - 0.2);
  lobe.lookTo(tl, tSa + 0.3, 1, -0.4, 0.3);
  const k4 = kicker(L, 'WHAT THEY SAW', { y: 340 });
  fx.in(tl, k4, tSa + 0.05);
  const them2 = figure(L, { x: TH.x, y: TH.y + 10, size: 290, color: BLUE });
  fx.in(tl, them2, tSa);
  const C2 = { x: 650, y: 640 };
  const cl2 = cloud(L, C2.x, C2.y, 165, { tx: 0.6, ty: 1 });
  const tSw = cue('saw:saw') - 0.12;
  fx.in(tl, cl2, tSw, { from: 0.6 });
  ctx.sfx('pop', tSw, { gain: 0.5 });
  const miniLobe = Lobe(L, { x: C2.x - 55, y: C2.y + 5, size: 130, shadow: false });
  miniLobe.look(0.6, 0);
  fx.in(tl, miniLobe, tSw + 0.1, { from: 0.5 });
  const sm = box(L, 90, 260, C2.x + 85, C2.y + 15);
  sm.appendChild(svg('rect', { x: -22, y: -90, width: 44, height: 180, rx: 22, fill: C.ink3 }));
  const smf = svg('rect', { x: -22, y: 70, width: 44, height: 20, rx: 22, fill: C.sun });
  sm.appendChild(smf);
  const hrt = svg('g', { transform: 'translate(0 -118)' }, [heart(C.sun, 1.1)]);
  sm.appendChild(hrt);
  fx.in(tl, sm, tSw + 0.15, { from: 0.5 });
  const tEn = cue('saw:enjoyed') - 0.12;
  tl.to(smf, { attr: { y: -90 + 180 * 0.14, height: 180 * 0.86 }, duration: 0.7, ease: 'power3.out' }, tEn);
  ctx.sfx('rise', tEn, { gain: 0.45 });
  const rr2 = rings(over, [[C2.x + 85, C2.y - 103]], { color: C.sun, width: 7 });
  fx.rings(tl, rr2, tEn + 0.4, { r1: 30, r2: 110, dur: 0.6 });
  lobe.surprise(tl, tEn + 0.3, 0.5);

  // ---------------------------------------------------------- phase 14: they liked you more than you think
  const tLn = cue('line');
  fx.out(tl, k4, tLn - 0.15);
  const h4 = headline(L, 'THEY LIKED YOU\n*MORE* THAN YOU THINK', { y: 360, size: 92 });
  gsap.set(h4, { autoAlpha: 0 });
  fx.words(tl, h4, tLn - 0.05, { stagger: 0.08 });
  fx.pulse(tl, sm, cue('line:more') - 0.1, { scale: 1.18 });
  ctx.sfx('ding', cue('line:more') - 0.1, { gain: 0.55 });
  ctx.sfx('thud', cue('line:more') - 0.1, { gain: 0.45 });
  lobe.blink(tl, cue('line:think'));

  // ---------------------------------------------------------- loop: back to the opening chat
  const tLp = Math.min(cue('line.end') + 0.02, END - 0.5);
  for (const n of [h4, them2, cl2, miniLobe, sm]) fx.out(tl, n, tLp);
  ctx.sfx('whoosh', tLp, { gain: 0.5 });
  tl.to(lobe, { x: LB.x, y: LB.y, duration: 0.35, ease: ctx.EASE.move }, tLp);
  lobe.lookTo(tl, tLp, 1, -0.3, 0.3);
  for (const [n, x, y] of opening) {
    tl.set(n, { x, y: y + 18, scale: 0.92 }, tLp + 0.05);
    tl.to(n, { autoAlpha: 1, scale: 1, y, duration: 0.35, ease: 'power3.out' }, tLp + 0.08);
  }
  for (const d of [...bubA.dots, ...bubB.dots]) tl.set(d, { opacity: 1 }, tLp);
}
