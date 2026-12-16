// The tongue map myth. Format "myth-or-real".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook     frame 0: headline "YOUR TONGUE SUPPOSEDLY TASTES / SWEET ONLY ON THE TIP"; the school tongue map:
//             a pink tongue with a sun tip (SWEET), cyan front sides (SALTY), mint back sides (SOUR), violet back
//             (BITTER); Lobe bottom-left looking up at it. The tip pulses on "sweet" / "tip".
//  2 map      the side and back zones pulse on "salty", "sour", "bitter".
//  3 guess    headline "REAL OR MYTH?"; a countdown ring with "?" on the middle of the tongue during the 1 s hold.
//  4 test     a sugar cube drops onto the back of the tongue; the back zone pulses on "back".
//  5 still    the back turns sun, rings + ding, label "STILL SWEET".
//  6 verdict  the zones dim; MYTH stamp (captions off); Lobe widens.
//  7 origin   the map leaves; a panel: a small tongue outline with measuring dots popping round its edge,
//             label "TINY DIFFERENCES" on "tiny".
//  8 graph    the outline gives way to a graph: four gentle bumps drawn TIP -> BACK; a coral "?" on the empty y axis.
//  9 copied   the bumps dim; four hard coloured blocks with thick borders take their place.
// 10 buds     the panel leaves; the plain tongue returns; taste buds pop at the tip, then the sides, then the back.
// 11 cells    one big taste bud: five cells fan out, a label on each taste word (SWEET ... UMAMI).
// 12 brain    Lobe rises above the bud; signals travel from each cell to Lobe; rings on "sorts".
// 13 edges    the bud leaves; the tongue returns all sun, the rim slightly brighter, pulse on "slightly".
// 14 loop     headline "EVERY PART TASTES SWEET" (captions off), then back to frame 0.
import { background, headline, label, fx, canvas, ring, Lobe, stamp, panel, place, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.45;
export const thumbAt = 0;
export const thumb = { line: 'IS SWEET ONLY\nON THE *TIP?*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const PINK = '#FF8A78', PINK_D = '#D93F3A', BLUE = '#5468FF';
const TP = 'M300 470 C380 430 700 430 780 470 C800 600 800 760 770 880 C740 1000 650 1075 540 1075 C430 1075 340 1000 310 880 C280 760 280 600 300 470 Z';
const OX = '540px 760px';

function box(parent, w, h, x, y) {
  const s = svg('svg', { width: w, height: h, viewBox: `${-w / 2} ${-h / 2} ${w} ${h}` });
  s.style.overflow = 'visible';
  parent.appendChild(s); place(s, x, y);
  return s;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);

  // ---------------------------------------------------------- 1 hook (frame 0): the school tongue map
  const tg = canvas(L);
  gsap.set(tg, { transformOrigin: OX });
  tg.appendChild(svg('defs', {}, [svg('clipPath', { id: 'tclip' }, [svg('path', { d: TP })])]));
  tg.appendChild(svg('path', { d: TP, fill: PINK }));
  const clip = svg('g', { 'clip-path': 'url(#tclip)' });
  tg.appendChild(clip);
  const zg = svg('g', { opacity: 1 }); clip.appendChild(zg);
  const Z = {
    bitter: svg('g', { fill: C.violet }, [svg('rect', { x: 260, y: 410, width: 560, height: 185 })]),
    sour: svg('g', { fill: C.mint }, [svg('rect', { x: 260, y: 595, width: 125, height: 215 }), svg('rect', { x: 695, y: 595, width: 125, height: 215 })]),
    salty: svg('g', { fill: C.cyan }, [svg('rect', { x: 260, y: 810, width: 135, height: 160 }), svg('rect', { x: 685, y: 810, width: 135, height: 160 })]),
    sweet: svg('g', { fill: C.sun }, [svg('ellipse', { cx: 540, cy: 1040, rx: 215, ry: 125 })]),
  };
  Object.values(Z).forEach((g) => { g.setAttribute('opacity', 0.9); zg.appendChild(g); });
  // the back turning sweet (test), and the whole tongue sweet (edges, loop)
  const backSun = svg('rect', { x: 260, y: 410, width: 560, height: 185, fill: C.sun, opacity: 0 });
  const allSun = svg('rect', { x: 260, y: 410, width: 560, height: 680, fill: C.sun, opacity: 0 });
  const rim = svg('path', { d: TP, fill: 'none', stroke: '#FFF1B0', 'stroke-width': 60, opacity: 0 });
  clip.appendChild(backSun); clip.appendChild(allSun); clip.appendChild(rim);
  const budsG = svg('g', {}); clip.appendChild(budsG);
  tg.appendChild(svg('path', { d: 'M540 480 V940', stroke: PINK_D, 'stroke-width': 10, 'stroke-linecap': 'round', opacity: 0.45 }));

  const LAB = [
    label(L, 'BITTER', { x: 540, y: 490, size: 48, color: C.paper, cls: 't-display' }),
    label(L, 'SOUR', { x: 168, y: 700, size: 44, color: C.mint, cls: 't-display' }),
    label(L, 'SOUR', { x: 912, y: 700, size: 44, color: C.mint, cls: 't-display' }),
    label(L, 'SALTY', { x: 168, y: 888, size: 44, color: C.cyan, cls: 't-display' }),
    label(L, 'SALTY', { x: 912, y: 888, size: 44, color: C.cyan, cls: 't-display' }),
    label(L, 'SWEET', { x: 540, y: 1012, size: 52, color: C.ink, cls: 't-display' }),
  ];
  const LAB_Y = LAB.map((n) => gsap.getProperty(n, 'y'));
  const h1 = headline(L, 'YOUR TONGUE SUPPOSEDLY TASTES\n*SWEET* ONLY ON THE TIP', { y: 255, size: 68, width: 1000 });
  const lobe = Lobe(L, { x: 165, y: 1150, size: 160 });
  lobe.idle(ctx, { amp: 5 });
  lobe.look(1, -0.6);

  fx.pulse(tl, LAB[5], cue('hook:sweet') - 0.1, { scale: 1.18 });
  tl.to(Z.sweet, { attr: { opacity: 1 }, duration: 0.15, yoyo: true, repeat: 1 }, cue('hook:tip') - 0.1);
  fx.pulse(tl, LAB[5], cue('hook:tip') - 0.1, { scale: 1.12 });

  // ---------------------------------------------------------- 2 map: sides and back
  const zpulse = (g, labs, at, pitch) => {
    tl.fromTo(g, { attr: { opacity: 0.9 } }, { attr: { opacity: 0.35 }, duration: 0.14, yoyo: true, repeat: 1, immediateRender: false }, at);
    labs.forEach((n) => fx.pulse(tl, n, at, { scale: 1.2 }));
    ctx.sfx('pop', at, { gain: 0.42, pitch });
  };
  zpulse(Z.salty, [LAB[3], LAB[4]], cue('map:Salty') - 0.08, 0);
  zpulse(Z.sour, [LAB[1], LAB[2]], cue('map:sour') - 0.08, 2);
  zpulse(Z.bitter, [LAB[0]], cue('map:bitter') - 0.08, 4);
  lobe.lookTo(tl, cue('map:Salty') - 0.1, 0.9, 0.1, 0.15);
  lobe.lookTo(tl, cue('map:bitter') - 0.1, 0.7, -1, 0.15);

  // ---------------------------------------------------------- 3 real or myth?
  const tG = cue('guess');
  fx.out(tl, h1, tG - 0.2);
  const h2 = headline(L, 'REAL OR *MYTH?*', { y: 270, size: 112 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tG - 0.06, { stagger: 0.12 });
  ctx.sfx('whoosh', tG - 0.1, { gain: 0.6 });
  const cd = box(L, 220, 220, 540, 760);
  cd.appendChild(svg('circle', { cx: 0, cy: 0, r: 92, fill: C.ink2 }));
  const cdr = ring(cd, 0, 0, 68, { width: 12 });
  const qm = label(L, '?', { x: 540, y: 764, size: 92, color: C.sun, cls: 't-display' });
  fx.in(tl, cd, tG + 0.05); fx.in(tl, qm, tG + 0.05);
  const tTh0 = cue('think'), tTh1 = cue('think.end');
  ctx.onFrame((t) => cdr.set((t - tTh0) / (tTh1 - tTh0)));
  ctx.sfx('rise', tTh0, { gain: 0.45 });
  lobe.lookTo(tl, tG + 0.1, 1, -0.3, 0.25);

  // ---------------------------------------------------------- 4 test: sugar on the back
  const tT = cue('test');
  for (const n of [h2, cd, qm]) fx.out(tl, n, tT - 0.2);
  ctx.sfx('swish', tT - 0.2, { gain: 0.45 });
  const cube = box(L, 160, 160, 540, 330);
  gsap.set(cube, { autoAlpha: 0 });
  cube.appendChild(svg('rect', { x: -48, y: -48, width: 96, height: 96, rx: 14, fill: C.paper }));
  cube.appendChild(svg('rect', { x: -48, y: -48, width: 96, height: 26, rx: 12, fill: '#FFFFFF', opacity: 0.8 }));
  [[-22, -6], [8, 14], [24, -14], [-12, 24]].forEach(([x, y]) => cube.appendChild(svg('circle', { cx: x, cy: y, r: 5, fill: C.line, opacity: 0.35 })));
  const tSug = cue('test:sugar') - 0.12;
  tl.fromTo(cube, { autoAlpha: 0, y: 300, scale: 0.7 }, { autoAlpha: 1, y: 360, scale: 1, duration: 0.3, ease: ctx.EASE.in, immediateRender: false }, tSug);
  tl.to(cube, { y: 565, scale: 0.8, rotation: 12, duration: 0.42, ease: 'power2.in' }, cue('test:back') - 0.3);
  ctx.sfx('pop', tSug, { gain: 0.5 });
  ctx.sfx('drop', cue('test:back') - 0.05, { gain: 0.45 });
  zpulse(Z.bitter, [LAB[0]], cue('test:back') + 0.08, 1);
  lobe.lookTo(tl, tSug, 0.8, -1, 0.2);

  // ---------------------------------------------------------- 5 still sweet
  const tS = cue('still');
  const sw = cue('still:sweet') - 0.1;
  tl.to(backSun, { attr: { opacity: 1 }, duration: 0.25 }, sw);
  tl.to(LAB[0], { color: C.ink, duration: 0.2 }, sw);
  const stLab = headline(L, 'STILL *SWEET*', { y: 340, size: 84 });
  gsap.set(stLab, { autoAlpha: 0 });
  fx.in(tl, stLab, tS - 0.05);
  const fxc = canvas(L);
  const rr = [[540, 530]].map(([x, y]) => { const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 8, opacity: 0 }); fxc.appendChild(c); return c; });
  fx.rings(tl, rr, sw, { r1: 60, r2: 170 });
  ctx.sfx('ding', sw, { gain: 0.55 });
  lobe.blink(tl, sw + 0.15);

  // ---------------------------------------------------------- 6 verdict: myth
  const tV = cue('verdict');
  fx.out(tl, stLab, tV - 0.2); fx.out(tl, cube, tV - 0.2);
  tl.to([zg, backSun], { attr: { opacity: 0.3 }, duration: 0.25 }, tV - 0.1);
  tl.to(LAB, { autoAlpha: 0.3, duration: 0.25 }, tV - 0.1);
  const st = stamp(L, 'MYTH', { y: 740, size: 190 });
  fx.stamp(tl, st, cue('verdict:myth') - 0.12);
  ctx.sfx('thud', cue('verdict:myth') - 0.02, { gain: 1 });
  lobe.surprise(tl, cue('verdict:myth'), 0.5);

  // ---------------------------------------------------------- 7 origin: tiny differences round the edge
  const tO = cue('origin');
  fx.out(tl, st, tO - 0.22);
  tl.to(tg, { autoAlpha: 0, scale: 0.85, duration: 0.25, ease: 'power2.in' }, tO - 0.22);
  LAB.forEach((n) => tl.to(n, { autoAlpha: 0, duration: 0.2 }, tO - 0.22));
  ctx.sfx('whoosh', tO - 0.2, { gain: 0.5 });
  const pn = panel(L, { y: 720, w: 880, h: 660 });
  gsap.set(pn, { autoAlpha: 0 });
  fx.in(tl, pn, tO - 0.05);
  const og = canvas(L);
  gsap.set(og, { autoAlpha: 0 });
  tl.to(og, { autoAlpha: 1, duration: 0.2 }, tO + 0.05);
  const small = svg('g', { transform: 'translate(540 690) scale(.56) translate(-540 -752)' });
  og.appendChild(small);
  const outl = svg('path', { d: TP, fill: 'none', stroke: C.paper, 'stroke-width': 9, opacity: 0.85 });
  small.appendChild(outl);
  fx.draw(tl, outl, tO, 0.6);
  // measuring dots round the edge, almost the same size (the differences were small)
  const tmp = svg('path', { d: TP }); og.appendChild(tmp);
  const LEN = tmp.getTotalLength();
  const NDOT = 16;
  const dotCols = [C.sun, C.cyan, C.mint, C.violet];
  const mdots = Array.from({ length: NDOT }, (_, i) => {
    const p = tmp.getPointAtLength(((i + 0.5) / NDOT) * LEN);
    const c = svg('circle', { cx: p.x, cy: p.y, r: 22 + (i % 3) * 3, fill: dotCols[i % 4], opacity: 0 });
    small.appendChild(c); return c;
  });
  tmp.remove();
  const tMe = cue('origin:measured') - 0.1;
  mdots.forEach((c, i) => tl.fromTo(c, { attr: { opacity: 0, r: 4 } }, { attr: { opacity: 1, r: +c.getAttribute('r') }, duration: 0.2, immediateRender: false }, tMe + i * 0.06));
  ctx.sfx('pop', tMe, { gain: 0.4 });
  const tiny = label(L, 'TINY DIFFERENCES', { x: 540, y: 990, size: 56, color: C.sun, cls: 't-display' });
  gsap.set(tiny, { autoAlpha: 0 });
  fx.in(tl, tiny, cue('origin:tiny') - 0.12);
  ctx.sfx('pop', cue('origin:tiny') - 0.12, { gain: 0.45, pitch: 3 });
  lobe.lookTo(tl, tO, 1, -0.5, 0.25);

  // ---------------------------------------------------------- 8 graph: bumps with no scale
  const tGr = cue('graph');
  tl.to(small, { autoAlpha: 0, duration: 0.22 }, tGr - 0.2);
  fx.out(tl, tiny, tGr - 0.2);
  const gg = canvas(L);
  gsap.set(gg, { autoAlpha: 0 });
  tl.to(gg, { autoAlpha: 1, duration: 0.2 }, tGr - 0.05);
  const AX = { x0: 190, x1: 890, y0: 960, yTop: 450 };
  const axes = svg('path', { d: `M${AX.x0} ${AX.yTop} V${AX.y0} H${AX.x1}`, fill: 'none', stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  gg.appendChild(axes);
  fx.draw(tl, axes, tGr - 0.05, 0.45);
  const tipL = label(L, 'TIP', { x: 250, y: 1005, size: 40, color: C.mute, cls: 't-display' });
  const backL = label(L, 'BACK', { x: 830, y: 1005, size: 40, color: C.mute, cls: 't-display' });
  for (const n of [tipL, backL]) { gsap.set(n, { autoAlpha: 0 }); fx.in(tl, n, tGr + 0.1); }
  const MU = [300, 470, 640, 800], CC = [C.sun, C.cyan, C.mint, C.violet];
  const curves = MU.map((mu, k) => {
    let d = '';
    for (let x = AX.x0 + 10; x <= AX.x1; x += 10) {
      const y = 780 - 190 * Math.exp(-(((x - mu) / 120) ** 2)) + k * 18;
      d += (d ? ' L' : 'M') + x + ' ' + y.toFixed(1);
    }
    const p = svg('path', { d, fill: 'none', stroke: CC[k], 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    gg.appendChild(p); return p;
  });
  const tGraph = cue('graph:graph') - 0.15;
  curves.forEach((p, k) => fx.draw(tl, p, tGraph + k * 0.12, 0.55));
  ctx.sfx('swish', tGraph, { gain: 0.45 });
  const yq = label(L, '?', { x: 140, y: 540, size: 110, color: C.coral, cls: 't-display' });
  gsap.set(yq, { autoAlpha: 0 });
  fx.in(tl, yq, cue('graph:scale') - 0.15);
  ctx.sfx('pop', cue('graph:scale') - 0.15, { gain: 0.5, pitch: -2 });
  lobe.squint(tl, cue('graph:scale'));

  // ---------------------------------------------------------- 9 copied: hard borders
  const tCp = cue('copied');
  tl.to(curves, { attr: { opacity: 0.25 }, duration: 0.25 }, tCp - 0.1);
  fx.out(tl, yq, tCp - 0.1);
  const blocks = svg('g', {}); gg.appendChild(blocks);
  const XS = [AX.x0 + 6, 360, 530, 710, AX.x1];
  const blk = CC.map((c, k) => {
    const r = svg('rect', { x: XS[k], y: 540, width: XS[k + 1] - XS[k], height: AX.y0 - 6 - 540, fill: c, opacity: 0 });
    blocks.appendChild(r); return r;
  });
  const tTurn = cue('copied:turned') - 0.1;
  blk.forEach((r, k) => tl.to(r, { attr: { opacity: 0.85 }, duration: 0.18 }, tTurn + k * 0.1));
  ctx.sfx('pop', tTurn, { gain: 0.45 });
  const walls = [XS[1], XS[2], XS[3]].map((x) => {
    const l = svg('line', { x1: x, y1: 510, x2: x, y2: AX.y0, stroke: C.paper, 'stroke-width': 14, 'stroke-linecap': 'round' });
    gg.appendChild(l); return l;
  });
  const tBor = cue('copied:borders') - 0.12;
  walls.forEach((l, k) => fx.draw(tl, l, tBor + k * 0.07, 0.25));
  ctx.sfx('thud', tBor + 0.1, { gain: 0.7 });
  lobe.lookTo(tl, tCp, 1, -0.2, 0.25);

  // ---------------------------------------------------------- 10 buds: tip, sides, back
  const tB = cue('buds');
  for (const n of [pn, tipL, backL]) fx.out(tl, n, tB - 0.22);
  tl.to([gg, og], { autoAlpha: 0, duration: 0.2 }, tB - 0.22);
  ctx.sfx('whoosh', tB - 0.2, { gain: 0.5 });
  tl.set(zg, { attr: { opacity: 0 } }, tB - 0.2);
  tl.set(backSun, { attr: { opacity: 0 } }, tB - 0.2);
  tl.to(tg, { autoAlpha: 1, scale: 1, duration: 0.35, ease: ctx.EASE.in }, tB - 0.05);
  const rnd = ctx.rng(7);
  const tipBuds = Array.from({ length: 22 }, () => {
    const a = rnd() * Math.PI, r = 40 + rnd() * 150;
    return [540 + Math.cos(a) * r * 1.2, 1050 - Math.sin(a) * r * 0.75 + 10];
  }).filter(([x, y]) => y < 1060);
  const sideBuds = [];
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) sideBuds.push([540 + s * (222 + (i % 2) * 6), 690 + i * 48]);
  const backBuds = [[400, 545], [455, 575], [510, 600], [570, 600], [625, 575], [680, 545]];
  const mk = (pts, r, fill, stroke) => pts.map(([x, y]) => {
    const c = svg('circle', { cx: x, cy: y, r, fill, stroke: stroke || 'none', 'stroke-width': stroke ? 7 : 0, opacity: 0 });
    budsG.appendChild(c); return c;
  });
  const bTip = mk(tipBuds, 10, C.paper), bSide = mk(sideBuds, 14, C.paper), bBack = mk(backBuds, 20, 'none', C.paper);
  const popAll = (list, at) => list.forEach((c, i) => tl.to(c, { attr: { opacity: 0.95 }, duration: 0.12 }, at + (i % 8) * 0.03));
  popAll(bTip, cue('buds:tip') - 0.12);
  popAll(bSide, cue('buds:sides') - 0.12);
  popAll(bBack, cue('buds:back') - 0.12);
  ctx.sfx('pop', cue('buds:tip') - 0.12, { gain: 0.45 });
  ctx.sfx('pop', cue('buds:sides') - 0.12, { gain: 0.45, pitch: 2 });
  ctx.sfx('pop', cue('buds:back') - 0.12, { gain: 0.45, pitch: 4 });
  lobe.lookTo(tl, cue('buds:tip') - 0.1, 1, 0.1, 0.2);
  lobe.lookTo(tl, cue('buds:back') - 0.1, 0.8, -1, 0.2);

  // ---------------------------------------------------------- 11 cells: one taste bud, five tastes
  const tC = cue('cells');
  tl.to(tg, { autoAlpha: 0, scale: 1.6, duration: 0.3, ease: 'power2.in' }, tC - 0.25);
  ctx.sfx('whoosh', tC - 0.25, { gain: 0.45 });
  const PIV = { x: 540, y: 1010 };
  const bud = canvas(L);
  gsap.set(bud, { autoAlpha: 0, transformOrigin: `${PIV.x}px ${PIV.y}px` });
  tl.fromTo(bud, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: ctx.EASE.in, immediateRender: false }, tC - 0.05);
  bud.appendChild(svg('ellipse', { cx: PIV.x, cy: PIV.y - 130, rx: 330, ry: 250, fill: C.ink3, stroke: C.line, 'stroke-width': 5 }));
  const ANG = [-60, -30, 0, 30, 60];
  const CELLC = [C.sun, C.cyan, C.mint, C.violet, BLUE];
  const TASTE = [['SWEET', 'sweet'], ['SALTY', 'salty'], ['SOUR', 'sour'], ['BITTER', 'bitter'], ['UMAMI', 'umami']];
  const cells = ANG.map((a, k) => {
    const c = svg('ellipse', { cx: PIV.x, cy: PIV.y - 130, rx: 32, ry: 125, fill: CELLC[k], transform: `rotate(${a} ${PIV.x} ${PIV.y})`, opacity: 0.35 });
    bud.appendChild(c); return c;
  });
  const tipPt = (a, r) => ({ x: PIV.x + r * Math.sin(a * Math.PI / 180), y: PIV.y - r * Math.cos(a * Math.PI / 180) });
  const tlabs = TASTE.map(([w, word], k) => {
    const p = tipPt(ANG[k], 340);
    const n = label(L, w, { x: p.x, y: p.y - 22, size: 46, color: CELLC[k] === BLUE ? '#8FA0FF' : CELLC[k], cls: 't-display' });
    gsap.set(n, { autoAlpha: 0 });
    const at = cue(`cells:${word}`) - 0.1;
    fx.in(tl, n, at);
    tl.to(cells[k], { attr: { opacity: 1 }, duration: 0.15 }, at);
    ctx.sfx('pop', at, { gain: 0.38, pitch: k });
    return n;
  });
  lobe.lookTo(tl, tC, 1, -0.4, 0.25);

  // ---------------------------------------------------------- 12 brain: each cell reports, the brain sorts
  const tBr = cue('brain');
  tlabs.forEach((n) => fx.out(tl, n, tBr - 0.15));
  tl.to(lobe, { x: 540, y: 400, scale: 1.35, duration: 0.55, ease: 'power3.inOut' }, tBr - 0.2);
  lobe.lookTo(tl, tBr + 0.2, 0, 1, 0.25);
  const sig = canvas(L);
  const TARGET = { x: 540, y: 500 };
  const tSig0 = cue('brain:reports') - 0.15, tSig1 = cue('edges') - 0.25;
  const lines = ANG.map((a, k) => {
    const p = tipPt(a, 255);
    const ln = svg('line', { x1: p.x, y1: p.y, x2: TARGET.x, y2: TARGET.y, stroke: CELLC[k], 'stroke-width': 5, 'stroke-dasharray': '6 14', opacity: 0 });
    sig.appendChild(ln);
    const dots = [0, 0.5].map(() => { const c = svg('circle', { cx: p.x, cy: p.y, r: 13, fill: CELLC[k], opacity: 0 }); sig.appendChild(c); return c; });
    return { ln, dots, p };
  });
  lines.forEach((o, k) => tl.to(o.ln, { attr: { opacity: 0.7 }, duration: 0.2 }, tSig0 + k * 0.05));
  ctx.onFrame((t) => {
    const on = t > tSig0 && t < tSig1;
    lines.forEach((o, k) => o.dots.forEach((c, j) => {
      const ph = (((t - tSig0) * 1.1 + j * 0.5 + k * 0.13) % 1 + 1) % 1;
      c.setAttribute('cx', (o.p.x + (TARGET.x - o.p.x) * ph).toFixed(1));
      c.setAttribute('cy', (o.p.y + (TARGET.y - o.p.y) * ph).toFixed(1));
      c.setAttribute('opacity', on ? (Math.sin(ph * Math.PI) * 0.95).toFixed(2) : 0);
    }));
  });
  ctx.sfx('rise', tSig0, { gain: 0.35 });
  const rr2 = [[540, 400]].map(([x, y]) => { const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 8, opacity: 0 }); sig.appendChild(c); return c; });
  fx.rings(tl, rr2, cue('brain:sorts') - 0.1, { r1: 120, r2: 210 });
  ctx.sfx('ding', cue('brain:sorts') - 0.1, { gain: 0.5 });
  lobe.blink(tl, cue('brain:signals'));

  // ---------------------------------------------------------- 13 edges: all sweet, rim a touch brighter
  const tE = cue('edges');
  tl.to([bud, sig], { autoAlpha: 0, duration: 0.22 }, tE - 0.22);
  tl.to(lobe, { x: 165, y: 1150, scale: 1, duration: 0.5, ease: 'power3.inOut' }, tE - 0.2);
  lobe.lookTo(tl, tE + 0.1, 1, -0.6, 0.25);
  tl.set(budsG, { autoAlpha: 0 }, tE - 0.2);
  tl.set(allSun, { attr: { opacity: 0.8 } }, tE - 0.2);
  tl.to(tg, { autoAlpha: 1, scale: 1, duration: 0.35, ease: ctx.EASE.in }, tE - 0.05);
  ctx.sfx('swish', tE - 0.1, { gain: 0.45 });
  const tSl = cue('edges:slightly') - 0.1;
  tl.to(rim, { attr: { opacity: 0.55 }, duration: 0.3 }, tSl);
  tl.to(rim, { attr: { opacity: 0.25 }, duration: 0.4 }, tSl + 0.45);
  ctx.sfx('shimmer', tSl, { gain: 0.4 });

  // ---------------------------------------------------------- 14 loop
  const tL = cue('loop');
  const h5 = headline(L, 'EVERY PART TASTES *SWEET*', { y: 270, size: 84, width: 1000 });
  gsap.set(h5, { autoAlpha: 0 });
  fx.words(tl, h5, tL - 0.05, { stagger: 0.08 });
  tl.to(allSun, { attr: { opacity: 0.95 }, duration: 0.3 }, cue('loop:sweet') - 0.1);
  ctx.sfx('swish', tL - 0.1, { gain: 0.45 });
  // back to frame 0
  const tR = END - 0.55;
  fx.out(tl, h5, tR);
  tl.to([allSun, rim], { attr: { opacity: 0 }, duration: 0.3 }, tR);
  tl.to(zg, { attr: { opacity: 1 }, duration: 0.3 }, tR);
  tl.set(LAB[0], { color: C.paper }, tR);
  LAB.forEach((n, i) => { tl.set(n, { y: LAB_Y[i], scale: 0.9 }, tR); tl.to(n, { autoAlpha: 1, scale: 1, duration: 0.3 }, tR + 0.05); });
  tl.set(h1, { y: 255, scale: 0.9 }, END - 0.45);
  tl.to(h1, { autoAlpha: 1, scale: 1, duration: 0.3, ease: ctx.EASE.in }, END - 0.42);
  lobe.lookTo(tl, END - 0.4, 1, -0.6, 0.25);
}
