// Does time slow down in a frightening fall? Volunteers free-fell 31 m backwards into a net. Format "experiment".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook    frame 0: "FALLING BACKWARDS / 15 STORIES"; a 15-floor tower on the left, an arm at the top, a volunteer
//            (paper figure) hanging face-up from it, a net far below. Floors light up on "15", rings on the net. (captions off)
//  2 ask     headline "DOES TIME SLOW DOWN?"; a clock pops at right, its hand slowing during the think beat;
//            Lobe peeks in below it. (captions off)
//  3 setup   the volunteer drops (accelerating) into the net; "31 M" measure line; a stopwatch counts to 2.5 s.
//  4 after   tower out; the volunteer, big, with a thought bubble: a stopwatch with "?". Kicker "THE GUESS".
//  5 longer  bars "HOW LONG IT FELT": others' falls 100 %, own fall 136 % (grows on "third").
//  6 test    a clock with "?" ; then a forearm with a wrist screen showing a 7.
//  7 device  zoom on the screen: the digit gently crossfades with its negative, then settles to even gray (no flashing).
//  8 logic   screen moves left; a dashed coral "prediction" screen with a clear 7 on the right.
//  9 result  "MID-FALL" under the gray screen; a coral X over the prediction on "no"; "ON THE GROUND" gray screen; "=".
// 10 why     "ONE LEADING IDEA": Lobe, big, startled on "fear"; memory snapshots pop around it, then twice as many.
// 11 line    a steady clock; two memory strips, "A NORMAL MOMENT" vs "THE FALL": the fall strip fills with frames on
//            "thicker" and stretches on "longer".
// 12 loop    "Now, back on the tower.": tower, net, volunteer at the top and headline 1 return: frame 0.
import { background, headline, label, kicker, fx, canvas, rings, Lobe, place, figure, bars, C, svg, el, clamp, lerp } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'DOES TIME\n*SLOW* *DOWN?*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const GRAY = '#7F8087';          // ink and paper mixed half and half: what a fast digit/negative alternation fuses into

function clock(parent, { x, y, r = 95 }) {
  const P = r + 12;
  const s = svg('svg', { width: 2 * P, height: 2 * P, viewBox: `${-P} ${-P} ${2 * P} ${2 * P}` });
  s.style.overflow = 'visible';
  s.appendChild(svg('circle', { cx: 0, cy: 0, r, fill: C.paper }));
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: r - 13, fill: C.ink3 }));
  for (let i = 0; i < 12; i++) s.appendChild(svg('rect', { x: -4, y: -r + 22, width: 8, height: i % 3 ? 12 : 22, rx: 4, fill: C.mute, transform: `rotate(${i * 30})` }));
  const hand = svg('line', { x1: 0, y1: 10, x2: 0, y2: -r * 0.68, stroke: C.sun, 'stroke-width': 12, 'stroke-linecap': 'round' });
  s.appendChild(hand);
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: 12, fill: C.sun }));
  parent.appendChild(s); place(s, x, y);
  s.setAngle = (a) => hand.setAttribute('transform', `rotate(${a.toFixed(2)})`);
  return s;
}

function stopwatch(parent, { x, y, r = 92, ink = false }) {
  const P = r + 40;
  const s = svg('svg', { width: 2 * P, height: 2 * P, viewBox: `${-P} ${-P} ${2 * P} ${2 * P}` });
  s.style.overflow = 'visible';
  const body = ink ? C.ink : C.paper;
  s.appendChild(svg('rect', { x: -20, y: -r - 34, width: 40, height: 30, rx: 8, fill: body }));
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: r + 10, fill: body }));
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: r - 4, fill: C.ink3 }));
  const circ = 2 * Math.PI * (r - 22);
  const arc = svg('circle', { cx: 0, cy: 0, r: r - 22, fill: 'none', stroke: C.sun, 'stroke-width': 12, 'stroke-linecap': 'round', 'stroke-dasharray': circ, 'stroke-dashoffset': circ, transform: 'rotate(-90)' });
  s.appendChild(arc);
  const txt = svg('text', { x: 0, y: 4, 'text-anchor': 'middle', 'dominant-baseline': 'middle', fill: C.paper, 'font-family': 'Bricolage', 'font-weight': 800, 'font-size': r * 0.62 });
  txt.textContent = '0.0';
  s.appendChild(txt);
  parent.appendChild(s); place(s, x, y);
  s.set = (sec, p) => { txt.textContent = sec; arc.setAttribute('stroke-dashoffset', (circ * (1 - clamp(p))).toFixed(2)); };
  return s;
}

// a memory snapshot: a small flat "photo" (paper card, dark picture, a sun dot)
function snap(root, x, y, w = 86, h = 70, rot = 0) {
  const g = svg('g', { transform: `translate(${x} ${y}) rotate(${rot})` });
  const inner = svg('g', {});
  inner.appendChild(svg('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 10, fill: C.paper }));
  inner.appendChild(svg('rect', { x: -w / 2 + 8, y: -h / 2 + 8, width: w - 16, height: h - 22, rx: 6, fill: C.ink3 }));
  inner.appendChild(svg('circle', { cx: w * 0.16, cy: -h * 0.12, r: h * 0.12, fill: C.sun }));
  inner.appendChild(svg('path', { d: `M${-w / 2 + 8} ${h / 2 - 14} L${-w * 0.12} ${-h * 0.05} L${w * 0.06} ${h * 0.12} L${w / 2 - 8} ${h / 2 - 14} Z`, fill: C.line }));
  g.appendChild(inner); root.appendChild(g);
  gsap.set(inner, { autoAlpha: 0, transformOrigin: '50% 50%' });
  g.inner = inner;
  return g;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- 1 hook (frame 0): the tower, the volunteer, the net
  const towerBox = el('div', 'abs', { left: '0px', top: '0px', width: '1080px', height: '1920px' });
  L.appendChild(towerBox);
  const T = canvas(towerBox);
  const TX = 110, TW = 190, TTOP = 520, TBOT = 1190, FH = (TBOT - TTOP) / 15;
  T.appendChild(svg('rect', { x: TX, y: TTOP, width: TW, height: TBOT - TTOP, rx: 10, fill: C.ink3 }));
  const floorGlow = [];
  for (let f = 0; f < 15; f++) {
    const fy = TBOT - (f + 1) * FH;
    for (let c = 0; c < 3; c++) T.appendChild(svg('rect', { x: TX + 24 + c * 54, y: fy + 12, width: 34, height: FH - 22, rx: 4, fill: C.line }));
    const gl = svg('rect', { x: TX + 14, y: fy + 6, width: TW - 28, height: FH - 10, rx: 6, fill: C.sun, opacity: 0 });
    T.appendChild(gl); floorGlow.push(gl);
  }
  const FX = 600;                                    // fall line
  T.appendChild(svg('rect', { x: TX - 10, y: TTOP - 26, width: FX + 50 - TX, height: 26, rx: 8, fill: C.mute }));
  T.appendChild(svg('line', { x1: TX + TW, y1: TTOP + 110, x2: TX + TW + 170, y2: TTOP - 14, stroke: C.mute, 'stroke-width': 12, 'stroke-linecap': 'round' }));
  T.appendChild(svg('line', { x1: FX, y1: TTOP - 2, x2: FX, y2: 562, stroke: C.mute, 'stroke-width': 5 }));
  // the net: two posts, a rim and a sagging mesh (sag animated on impact)
  const NL = 420, NR = 780, NY = 1112;
  T.appendChild(svg('rect', { x: NL - 14, y: NY - 10, width: 14, height: 98, rx: 5, fill: C.mute }));
  T.appendChild(svg('rect', { x: NR, y: NY - 10, width: 14, height: 98, rx: 5, fill: C.mute }));
  const netMesh = svg('g', { fill: 'none', stroke: C.paper, 'stroke-width': 4, opacity: 0.75, 'stroke-linecap': 'round' });
  T.appendChild(netMesh);
  const meshLines = Array.from({ length: 9 }, () => { const p = svg('line', {}); netMesh.appendChild(p); return p; });
  const netMid = svg('path', {}); netMesh.appendChild(netMid);
  const netLow = svg('path', { 'stroke-width': 7 }); netMesh.appendChild(netLow);
  const netRim = svg('line', { x1: NL, y1: NY, x2: NR, y2: NY, 'stroke-width': 7 }); netMesh.appendChild(netRim);
  const drawNet = (sag) => {
    const qy = (k) => NY + 2 * k * sag;           // quadratic control y for depth k
    netLow.setAttribute('d', `M${NL} ${NY} Q${(NL + NR) / 2} ${qy(1)} ${NR} ${NY}`);
    netMid.setAttribute('d', `M${NL} ${NY} Q${(NL + NR) / 2} ${qy(0.5)} ${NR} ${NY}`);
    meshLines.forEach((ln, i) => {
      const u = (i + 1) / 10, x = lerp(NL, NR, u), y = NY + 2 * u * (1 - u) * 2 * sag;
      ln.setAttribute('x1', x); ln.setAttribute('y1', NY); ln.setAttribute('x2', x); ln.setAttribute('y2', y.toFixed(1));
    });
  };
  drawNet(34);
  const FY0 = 600, FY1 = 1072;
  const vol = figure(towerBox, { x: FX, y: FY0, size: 140, color: C.paper });
  gsap.set(vol, { rotation: -84 });
  const h1 = headline(L, 'FALLING *BACKWARDS*\n*15* STORIES', { y: 372, size: 90 });

  const tFloors = cue('hook:15') - 0.1;
  floorGlow.forEach((g, i) => tl.fromTo(g, { opacity: 0 }, { opacity: 0.9, duration: 0.12, yoyo: true, repeat: 1, ease: 'none', immediateRender: false }, tFloors + i * 0.045));
  ctx.sfx('rise', tFloors, { gain: 0.4 });
  const netRing = rings(over, [[(NL + NR) / 2, NY + 30]]);
  fx.rings(tl, netRing, cue('hook:net') - 0.05);
  ctx.sfx('pop', cue('hook:net') - 0.05, { gain: 0.5 });

  // ---------------------------------------------------------- 2 ask + think: does time slow down?
  const tAsk = cue('ask');
  fx.out(tl, h1, tAsk - 0.2);
  const h2 = headline(L, 'DOES *TIME*\nSLOW DOWN?', { y: 372, size: 96 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tAsk - 0.05, { stagger: 0.07 });
  ctx.sfx('swish', tAsk - 0.15, { gain: 0.45 });
  const ck = clock(L, { x: 850, y: 720, r: 95 });
  fx.in(tl, ck, cue('ask:time') - 0.1);
  ctx.sfx('pop', cue('ask:time') - 0.1, { gain: 0.5 });
  const lobe = Lobe(L, { x: 880, y: 1085, size: 165 });
  lobe.idle(ctx);
  fx.in(tl, lobe, tAsk + 0.25, { from: 0.4 });
  lobe.look(-0.4, -0.9);
  const tThink = cue('think');
  lobe.lookTo(tl, tThink - 0.1, -0.1, -1, 0.25);
  lobe.lookTo(tl, tThink + 0.5, -1, -0.8, 0.25);
  lobe.blink(tl, tThink + 0.3);

  // ---------------------------------------------------------- 3 setup + fall: the drop, 31 m, under 3 seconds
  const tSet = cue('setup');
  fx.out(tl, h2, tSet - 0.2);
  fx.out(tl, ck, tSet - 0.1);
  ctx.sfx('whoosh', tSet - 0.2, { gain: 0.4 });
  const tF0 = cue('setup:free') - 0.15, tF1 = Math.max(cue('fall.end'), tF0 + 1.6);
  // measure line, between tower and fall line
  const MX = 400;
  const meas = svg('g', { stroke: C.cyan, 'stroke-width': 6, 'stroke-linecap': 'round' }, [
    svg('line', { x1: MX, y1: FY0 - 30, x2: MX, y2: NY, 'stroke-dasharray': '16 14' }),
    svg('line', { x1: MX - 22, y1: FY0 - 30, x2: MX + 22, y2: FY0 - 30 }),
    svg('line', { x1: MX - 22, y1: NY, x2: MX + 22, y2: NY }),
  ]);
  T.appendChild(meas);
  const mLbl = label(towerBox, '31 M', { x: MX, y: 840, size: 64, color: C.cyan, cls: 't-display' });
  mLbl.style.background = C.ink; mLbl.style.padding = '6px 10px'; mLbl.style.borderRadius = '14px';
  const tM = cue('setup:31') - 0.15;
  gsap.set(meas, { autoAlpha: 0 });
  tl.to(meas, { autoAlpha: 1, duration: 0.2 }, tM);
  fx.in(tl, mLbl, tM + 0.05);
  ctx.sfx('pop', tM, { gain: 0.5 });
  const sw = stopwatch(L, { x: 850, y: 720, r: 92 });
  fx.in(tl, sw, tF0 - 0.25);
  ctx.sfx('drop', tF0, { gain: 0.6 });
  ctx.sfx('thud', tF1, { gain: 0.8 });
  lobe.lookTo(tl, tSet, -1, -0.7, 0.3);
  lobe.lookTo(tl, tF0 + 0.3, -1, 0.1, 0.6);
  lobe.lookTo(tl, tF1 - 0.2, -1, 0.7, 0.3);
  lobe.surprise(tl, tF1, 0.4);
  const tAfter = cue('after');
  ctx.onFrame((t) => {
    const p = clamp((t - tF0) / (tF1 - tF0));
    const falling = t >= tF0 && t < tAfter + 0.05;
    const y = falling ? FY0 + (FY1 - FY0) * p * p : FY0;
    gsap.set(vol, { y });
    let sag = 34;
    if (falling && t >= tF1) { const d = t - tF1; sag = 34 + 44 * Math.exp(-d * 3.2) * Math.cos(d * 14) + 22 * (1 - Math.exp(-d * 6)); }
    if (falling && t >= tF1) gsap.set(vol, { y: FY1 + (sag - 34) * 0.9 });
    drawNet(sag);
    const sec = 2.5 * p;
    sw.set(sec.toFixed(1), p);
  });

  // ---------------------------------------------------------- 4 after: each one guesses their own fall
  fx.out(tl, towerBox, tAfter - 0.22);
  fx.out(tl, sw, tAfter - 0.22);
  fx.out(tl, lobe, tAfter - 0.22);
  ctx.sfx('whoosh', tAfter - 0.2, { gain: 0.45 });
  tl.set([meas, mLbl], { autoAlpha: 0 }, tAfter + 0.1);   // frame 0 has no measure: hide it before the tower returns
  const kG = kicker(L, 'THE GUESS', { y: 330 });
  fx.in(tl, kG, tAfter - 0.05);
  const me = figure(L, { x: 400, y: 960, size: 330, color: C.paper });
  fx.in(tl, me, tAfter);
  const bubs = [[560, 760, 26], [615, 700, 38]].map(([x, y, r]) => { const b = el('div', '', { width: 2 * r + 'px', height: 2 * r + 'px', borderRadius: '50%', background: C.paper }); L.appendChild(b); place(b, x, y); return b; });
  const bubble = el('div', '', { width: '360px', height: '330px', borderRadius: '50%', background: C.paper });
  L.appendChild(bubble); place(bubble, 760, 530);
  const sw2 = stopwatch(L, { x: 760, y: 545, r: 82, ink: true });
  sw2.set('?', 0);
  sw2.querySelector('text').setAttribute('font-size', 90);
  const tB = cue('after:guessed') - 0.15;
  bubs.forEach((b, i) => fx.in(tl, b, tB - 0.25 + i * 0.08));
  fx.in(tl, bubble, tB - 0.05); fx.in(tl, sw2, tB + 0.05);
  ctx.sfx('pop', tB - 0.05, { gain: 0.6 });
  tl.to(sw2, { rotation: 8, duration: 0.18, yoyo: true, repeat: 3, ease: 'sine.inOut' }, cue('after:long'));

  // ---------------------------------------------------------- 5 longer: about a third longer than falls they watched
  const tLo = cue('longer');
  for (const n of [kG, me, ...bubs, bubble, sw2]) fx.out(tl, n, tLo - 0.22);
  ctx.sfx('swish', tLo - 0.2, { gain: 0.45 });
  const kL = kicker(L, 'HOW LONG IT FELT', { y: 330 });
  fx.in(tl, kL, tLo - 0.05);
  const b = bars(L, { y: 790, h: 760, items: [{ label: "OTHERS'\nFALLS", value: 100, color: C.cyan }, { label: 'THEIR\nOWN FALL', value: 136, color: C.sun }], max: 145, unit: '%' });
  gsap.set(b, { autoAlpha: 0 });
  tl.set(b, { autoAlpha: 1 }, tLo - 0.05);
  b.growOne(tl, 0, tLo);
  b.growOne(tl, 1, cue('longer:third') - 0.3);
  ctx.sfx('pop', tLo, { gain: 0.5 });
  ctx.sfx('thud', cue('longer:third') - 0.05, { gain: 0.8 });

  // ---------------------------------------------------------- 6 test: was time slower? the wrist screen
  const tT = cue('test');
  for (const n of [kL, b]) fx.out(tl, n, tT - 0.22);
  ctx.sfx('whoosh', tT - 0.2, { gain: 0.45 });
  const ck2 = clock(L, { x: 540, y: 740, r: 150 });
  const qm = label(L, '?', { x: 760, y: 560, size: 170, color: C.sun, cls: 't-display' });
  fx.in(tl, ck2, tT - 0.05);
  fx.in(tl, qm, cue('test:slower') - 0.1);
  ctx.sfx('pop', tT - 0.05, { gain: 0.5 });
  const tWr = cue('test:test') - 0.15;
  fx.out(tl, ck2, tWr - 0.2); fx.out(tl, qm, tWr - 0.2);
  const armBox = el('div', 'abs', { left: '0px', top: '0px', width: '1080px', height: '1920px' });
  L.appendChild(armBox);
  const arm = el('div', '', { width: '1000px', height: '190px', borderRadius: '95px', background: C.paper });
  armBox.appendChild(arm); place(arm, 280, 820);
  const fist = el('div', '', { width: '230px', height: '230px', borderRadius: '46%', background: '#E2DCCF' });
  armBox.appendChild(fist); place(fist, 820, 820);
  const strap = el('div', '', { width: '170px', height: '232px', borderRadius: '22px', background: C.ink3 });
  armBox.appendChild(strap); place(strap, 540, 820);
  const dev = el('div', '', { width: '380px', height: '296px', borderRadius: '40px', background: C.ink2, border: `6px solid ${C.line}` });
  armBox.appendChild(dev); place(dev, 540, 820);
  const mkScreen = (bg, fg) => { const s = el('div', 't-display', { width: '300px', height: '212px', borderRadius: '20px', background: bg, color: fg, fontSize: '180px', lineHeight: '212px', textAlign: 'center' }, '7'); armBox.appendChild(s); place(s, 540, 820); return s; };
  mkScreen(C.ink, C.paper);
  const scrB = mkScreen(C.paper, C.ink);
  gsap.set(scrB, { opacity: 0 });
  fx.in(tl, armBox, tWr, { from: 0.85, y: 40 });
  ctx.sfx('swish', tWr, { gain: 0.5 });
  const wrRing = rings(over, [[540, 820]]);
  fx.rings(tl, wrRing, cue('test:wrist') - 0.05, { r1: 60, r2: 260 });

  // ---------------------------------------------------------- 7 device: numbers just too fast to read (gentle crossfade, then even gray)
  const tD = cue('device');
  tl.to(armBox, { scale: 1.22, duration: 0.45, ease: ctx.EASE.move }, tD - 0.15);
  const tOsc0 = tD, tToo = cue('device:too') - 0.05, tGray = cue('device:read.end');
  ctx.onFrame((t) => {
    if (t < tOsc0) { scrB.style.opacity = 0; return; }
    const amp = t < tToo ? 1 : clamp(1 - (t - tToo) / Math.max(0.3, tGray - tToo));
    const ph = Math.cos(2 * Math.PI * 1.1 * (t - tOsc0));   // 1.1 cycles per second: a slow, smooth crossfade
    scrB.style.opacity = (0.5 - 0.5 * amp * ph).toFixed(3);
  });
  ctx.sfx('shimmer', tToo, { gain: 0.35 });

  // ---------------------------------------------------------- 8 logic: if time slowed, they could read it
  const tLg = cue('logic');
  tl.to(armBox, { x: -230, scale: 0.75, duration: 0.5, ease: ctx.EASE.move }, tLg - 0.2);
  ctx.sfx('swish', tLg - 0.2, { gain: 0.45 });
  const ghost = el('div', 't-display', { width: '240px', height: '170px', borderRadius: '18px', background: C.ink, color: C.paper, fontSize: '140px', lineHeight: '170px', textAlign: 'center', border: `7px dashed ${C.coral}` }, '7');
  L.appendChild(ghost); place(ghost, 790, 855);
  const pLbl = label(L, 'PREDICTION', { x: 790, y: 1010, size: 46, color: C.coral, cls: 't-display' });
  const pArr = svg('g', { stroke: C.coral, 'stroke-width': 9, 'stroke-linecap': 'round', fill: 'none' }, [
    svg('path', { d: 'M500 855 L630 855', 'stroke-dasharray': '18 14' }), svg('path', { d: 'M606 832 L632 855 L606 878' }),
  ]);
  over.appendChild(pArr); gsap.set(pArr, { autoAlpha: 0 });
  const tPred = cue('logic:could') - 0.15;
  tl.to(pArr, { autoAlpha: 1, duration: 0.2 }, tPred - 0.15);
  fx.in(tl, ghost, tPred); fx.in(tl, pLbl, tPred + 0.1);
  ctx.sfx('pop', tPred, { gain: 0.5 });

  // ---------------------------------------------------------- 9 result: no better than on the ground
  const tR = cue('result');
  const mfLbl = label(L, 'MID-FALL', { x: 310, y: 1010, size: 46, color: C.paper, cls: 't-display' });
  fx.in(tl, mfLbl, tR - 0.05);
  for (const n of [arm, fist]) fx.fadeOut(tl, n, tR - 0.15, 0.25);   // leave the screen alone, room for the '='
  const X = svg('g', { stroke: C.coral, 'stroke-width': 18, 'stroke-linecap': 'round' }, [svg('line', { x1: 680, y1: 765, x2: 900, y2: 945 }), svg('line', { x1: 900, y1: 765, x2: 680, y2: 945 })]);
  over.appendChild(X); gsap.set(X, { autoAlpha: 0, svgOrigin: '790 855' });
  const tNo = cue('result:no') - 0.1;
  tl.fromTo(X, { autoAlpha: 0, scale: 1.6, svgOrigin: '790 855' }, { autoAlpha: 1, scale: 1, svgOrigin: '790 855', duration: 0.2, ease: 'power4.in', immediateRender: false }, tNo);
  ctx.sfx('thud', tNo + 0.1, { gain: 0.8 });
  const tGr = cue('result:ground') - 0.25;
  for (const n of [ghost, pLbl, X, pArr]) fx.out(tl, n, tGr - 0.2);
  const gDev = el('div', '', { width: '285px', height: '222px', borderRadius: '30px', background: C.ink2, border: `5px solid ${C.line}` });
  L.appendChild(gDev); place(gDev, 790, 855);
  const gScr = el('div', '', { width: '225px', height: '159px', borderRadius: '15px', background: GRAY });
  L.appendChild(gScr); place(gScr, 790, 855);
  const gLbl = label(L, 'ON THE GROUND', { x: 790, y: 1010, size: 46, color: C.paper, cls: 't-display' });
  fx.in(tl, gDev, tGr); fx.in(tl, gScr, tGr); fx.in(tl, gLbl, tGr + 0.08);
  ctx.sfx('pop', tGr, { gain: 0.5 });
  const eq = label(L, '=', { x: 550, y: 850, size: 170, color: C.sun, cls: 't-display' });
  fx.in(tl, eq, cue('result:ground.end'), { from: 0.4 });
  ctx.sfx('ding', cue('result:ground.end'), { gain: 0.55 });

  // ---------------------------------------------------------- 10 why: fear makes the brain record far more detail
  const tW = cue('why');
  for (const n of [armBox, mfLbl, gDev, gScr, gLbl, eq]) fx.out(tl, n, tW - 0.22);
  ctx.sfx('whoosh', tW - 0.2, { gain: 0.45 });
  const kW = kicker(L, 'ONE LEADING IDEA', { y: 330 });
  fx.in(tl, kW, tW - 0.05);
  tl.set(lobe, { x: 540, y: 790, scale: 1.75, autoAlpha: 0 }, tW - 0.12);
  tl.to(lobe, { autoAlpha: 1, duration: 0.25 }, tW);
  lobe.lookTo(tl, tW, 0, 0, 0.2);
  const tFear = cue('why:fear') - 0.08;
  lobe.surprise(tl, tFear, 0.9);
  tl.to(lobe, { x: '-=12', duration: 0.06, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tFear + 0.05);
  ctx.sfx('thud', tFear, { gain: 0.6 });
  const snaps = [];
  const nS = 20;
  for (let i = 0; i < nS; i++) {
    const outer = i % 2 === 0;
    const a = (i / nS) * Math.PI * 2 + (outer ? 0 : 0.16) - Math.PI / 2;
    const rx = outer ? 400 : 330, ry = outer ? 340 : 270;
    snaps.push(snap(over, 540 + Math.cos(a) * rx, 800 + Math.sin(a) * ry, 92, 74, ((i * 37) % 24) - 12));
  }
  const tRec = cue('why:record') - 0.1, tMore = cue('why:more') - 0.1;
  snaps.forEach((s, i) => {
    const at = i % 2 === 0 ? tRec + (i / 2) * 0.05 : tMore + ((i - 1) / 2) * 0.04;
    tl.fromTo(s.inner, { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: 0.25, ease: 'back.out(2)', immediateRender: false }, at);
  });
  ctx.sfx('pop', tRec, { gain: 0.5 });
  ctx.sfx('shimmer', tMore, { gain: 0.45 });
  lobe.lookTo(tl, tRec + 0.2, -0.8, -0.6, 0.25);
  lobe.lookTo(tl, tMore + 0.2, 0.8, 0.5, 0.25);

  // ---------------------------------------------------------- 11 line: same time, thicker memory, feels longer
  const tLn = cue('line');
  fx.out(tl, kW, tLn - 0.22);
  snaps.forEach((s) => tl.to(s.inner, { autoAlpha: 0, scale: 0.6, duration: 0.2, ease: 'power2.in' }, tLn - 0.22));
  tl.to(lobe, { x: 900, y: 1110, scale: 0.85, duration: 0.45, ease: ctx.EASE.move }, tLn - 0.2);
  ctx.sfx('swish', tLn - 0.2, { gain: 0.45 });
  const ck3 = clock(L, { x: 540, y: 455, r: 95 });
  fx.in(tl, ck3, tLn - 0.05);
  // two memory strips
  const SW = 700, S1Y = 700, S2Y = 935;
  const s1Lbl = label(L, 'A NORMAL MOMENT', { x: 540, y: S1Y - 92, size: 42, color: C.cyan, cls: 't-display' });
  const s2Lbl = label(L, 'THE FALL', { x: 540, y: S2Y - 92, size: 42, color: C.coral, cls: 't-display' });
  const strip1 = svg('rect', { x: 540 - SW / 2, y: S1Y - 52, width: SW, height: 104, rx: 18, fill: C.ink3 });
  const strip2 = svg('rect', { x: 540 - SW / 2, y: S2Y - 52, width: SW, height: 104, rx: 18, fill: C.ink3 });
  over.append(strip1, strip2);
  const f1 = Array.from({ length: 5 }, (_, i) => snap(over, 540 - SW / 2 + (i + 0.5) * SW / 5, S1Y, 86, 74, 0));
  const N2 = 14, base2 = [0, 3, 7, 10, 13];
  const f2 = Array.from({ length: N2 }, () => snap(over, 0, S2Y, 54, 74, 0));
  gsap.set([strip1, strip2], { autoAlpha: 0 });
  const tStr = cue('line:memory') - 0.25;
  tl.to(strip1, { autoAlpha: 1, duration: 0.2 }, tStr - 0.1);
  tl.to(strip2, { autoAlpha: 1, duration: 0.2 }, tStr);
  fx.in(tl, s1Lbl, tStr - 0.1); fx.in(tl, s2Lbl, tStr);
  f1.forEach((s, i) => tl.fromTo(s.inner, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.22, ease: 'back.out(2)', immediateRender: false }, tStr - 0.05 + i * 0.04));
  base2.forEach((k, i) => tl.fromTo(f2[k].inner, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.22, ease: 'back.out(2)', immediateRender: false }, tStr + 0.05 + i * 0.04));
  const tThick = cue('line:thicker') - 0.15;
  let j = 0;
  f2.forEach((s, k) => { if (!base2.includes(k)) tl.fromTo(s.inner, { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: 0.2, ease: 'back.out(2)', immediateRender: false }, tThick + (j++) * 0.03); });
  ctx.sfx('pop', tThick, { gain: 0.5 });
  const tLong0 = cue('line:longer') - 0.2, tLong1 = tLong0 + 0.55;
  ctx.sfx('rise', tLong0 - 0.1, { gain: 0.45 });
  ctx.sfx('thud', cue('line:longer'), { gain: 0.7 });
  const tLoop = cue('loop');
  ctx.onFrame((t) => {
    // clocks: the ask clock slows down during the question; the line clock ticks steadily
    const tk = t - (tAsk - 0.1);
    ck.setAngle(tk < 0 ? 0 : 340 * (1 - Math.exp(-tk * 1.1)));
    ck2.setAngle(((t - tT) * 120) % 360);
    ck3.setAngle(t < tLn ? 0 : ((t - tLn) * 120) % 360);
    // the fall strip stretches on "longer"
    const p = clamp((t - tLong0) / (tLong1 - tLong0));
    const w = SW + 230 * (1 - Math.pow(1 - p, 3));
    strip2.setAttribute('x', (540 - w / 2).toFixed(1)); strip2.setAttribute('width', w.toFixed(1));
    f2.forEach((s, k) => s.setAttribute('transform', `translate(${(540 - w / 2 + (k + 0.5) * w / N2).toFixed(1)} ${S2Y})`));
  });
  lobe.lookTo(tl, tLn + 0.2, -0.9, -0.6, 0.3);
  lobe.lookTo(tl, tLong0, -0.9, -0.1, 0.25);

  // ---------------------------------------------------------- 12 loop back to frame 0
  const tOut = tLoop - 0.15;
  for (const n of [ck3, s1Lbl, s2Lbl, lobe]) fx.out(tl, n, tOut);
  tl.to([strip1, strip2], { autoAlpha: 0, duration: 0.2 }, tOut);
  [...f1, ...f2].forEach((s) => tl.to(s.inner, { autoAlpha: 0, duration: 0.18 }, tOut));
  ctx.sfx('whoosh', tOut, { gain: 0.45 });
  tl.fromTo(towerBox, { autoAlpha: 0, scale: 0.96, y: 0 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.4, ease: ctx.EASE.soft, immediateRender: false }, tLoop + 0.05);
  tl.fromTo(h1, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, y: 372, duration: 0.3, immediateRender: false }, tLoop + 0.3);
}
