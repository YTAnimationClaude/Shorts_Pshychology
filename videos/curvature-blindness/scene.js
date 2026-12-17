// Curvature blindness. Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1300):
//  1 hook        frame 0: "YOUR EYES CAN'T TELL A WAVE FROM A ZIGZAG"; a big mid-grey field with six identical
//                gentle waves, each made of alternating light and dark pieces. On three rows the colour flips at
//                the peaks (they look like zigzags), on three it flips mid-slope (they look like waves).
//  2 look        "SOME ARE WAVES. SOME ARE ZIGZAGS." (captions quiet).
//  3 pick/hold1  "FIND THE ZIGZAGS"; nothing moves while the viewer looks.
//  4 answer      sun markers pop in beside the three "zigzag" rows: "THESE THREE?"
//  5 follow/hold2 "FOLLOW THE DOT": a sun dot rides one "zigzag" row, a thin cyan trace drawn behind it: a smooth curve.
//  6 corner      "IT NEVER HITS A CORNER" (captions off).
//  7 paint/hold3 every row turns one colour (sun), top to bottom: six identical smooth waves.
//  8 same        "EVERY LINE IS THE SAME WAVE" (captions off).
//  9 name        colours flip back, field shrinks up; kicker + "CURVATURE BLINDNESS" (captions off).
// 10 why         field goes; two zoomed panels of the same wave: WAVE (flip mid-slope) and ZIGZAG (flip at the bend).
// 11 mid / top   rings mark the flip points: halfway up the slope (WAVE), right at each bend (ZIGZAG).
// 12 idea        "ONE LEADING IDEA": two detector cards, CURVE (cyan arc) and CORNER (coral angle); Lobe below.
// 13 win         meters fill: CORNER high, CURVE low; "WINS" pill on CORNER; Lobe surprised.
// 14 line        Lobe + "A SMOOTH CURVE." / "YOUR BRAIN DRAWS A CORNER." (captions off).
// 15 loop        back to frame 0.
import { background, headline, label, kicker, fx, canvas, panel, Lobe, place, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'WAVE OR\n*ZIGZAG*?' };
export const captionPos = { y: 1300, yQuiet: 1292 };

const CX = 540, CY = 765;           // field centre
const FW = 900, FH = 740;           // field size
const GREY = '#7F8392';             // between the light and the dark pieces: the illusion needs it
const LIGHT = '#F4F1EA', DARK = '#04060F';
const XS = 150, XE = 930;           // wave start / end (stage px)
const LAM = 195, AMP = 16, SW = 20; // wavelength, amplitude, stroke width
const ROWS = [450, 576, 702, 828, 954, 1080];
const ZIG = [true, false, false, true, false, true];   // colour flips at the peaks on these rows
const f = (v) => v.toFixed(2);
const smooth = (x) => { const c = clamp(x); return c * c * (3 - 2 * c); };

// points of a sine wave y = yc - a*sin(2*pi*(x - x0)/lam), from xa to xb
function wavePath(xa, xb, yc, a, lam, x0) {
  const pts = [];
  const n = Math.max(2, Math.ceil((xb - xa) / 3));
  for (let i = 0; i <= n; i++) {
    const x = xa + (xb - xa) * i / n;
    pts.push(`${f(x)} ${f(yc - a * Math.sin(2 * Math.PI * (x - x0) / lam))}`);
  }
  return 'M' + pts.join(' L');
}

// one striped wave: pieces alternate light/dark; boundaries at the peaks (zig) or at the zero crossings
function stripedWave(g, xa, xb, yc, a, lam, zig, w) {
  const off = zig ? lam / 4 : 0;
  const bounds = [xa];
  for (let k = -2; k < 200; k++) { const b = xa + off + k * lam / 2; if (b > xa + 0.5 && b < xb - 0.5) bounds.push(b); }
  bounds.push(xb);
  bounds.sort((p, q) => p - q);
  for (let i = 0; i < bounds.length - 1; i++) {
    g.appendChild(svg('path', { d: wavePath(bounds[i], bounds[i + 1], yc, a, lam, xa), fill: 'none', stroke: i % 2 ? DARK : LIGHT, 'stroke-width': w, 'stroke-linecap': 'butt' }));
  }
  return bounds;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- the field (frame 0)
  const field = svg('svg', { width: 1080, height: 1920, viewBox: '0 0 1080 1920' });
  field.style.overflow = 'visible';
  field.appendChild(svg('rect', { x: CX - FW / 2 - 14, y: CY - FH / 2 - 14, width: FW + 28, height: FH + 28, rx: 54, fill: 'rgba(84,104,255,.18)' }));
  field.appendChild(svg('rect', { x: CX - FW / 2, y: CY - FH / 2, width: FW, height: FH, rx: 42, fill: GREY }));
  const yellow = [];
  for (let r = 0; r < ROWS.length; r++) {
    const g = svg('g', {});
    stripedWave(g, XS, XE, ROWS[r], AMP, LAM, ZIG[r], SW);
    field.appendChild(g);
    const y = svg('path', { d: wavePath(XS, XE, ROWS[r], AMP, LAM, XS), fill: 'none', stroke: C.sun, 'stroke-width': SW, opacity: 0 });
    field.appendChild(y); yellow.push(y);
  }
  // the dot's trace (row 3, a "zigzag" row) and the dot
  const DR = 3;
  const trace = svg('path', { d: wavePath(XS, XE, ROWS[DR], AMP, LAM, XS), fill: 'none', stroke: C.cyan, 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0 });
  field.appendChild(trace);
  const dot = svg('g', { opacity: 0 }, [
    svg('circle', { cx: 0, cy: 0, r: 21, fill: DARK }),
    svg('circle', { cx: 0, cy: 0, r: 15, fill: C.sun }),
  ]);
  field.appendChild(dot);
  // markers beside the "zigzag" rows
  const marks = ROWS.map((y, r) => ZIG[r] ? svg('path', { d: `M${XS - 52} ${y - 18} L${XS - 22} ${y} L${XS - 52} ${y + 18} Z`, fill: C.sun, stroke: DARK, 'stroke-width': 4, 'stroke-linejoin': 'round', opacity: 0 }) : null).filter(Boolean);
  for (const m of marks) field.appendChild(m);
  field.appendChild(svg('rect', { x: CX - FW / 2, y: CY - FH / 2, width: FW, height: FH, rx: 42, fill: 'none', stroke: C.line, 'stroke-width': 5 }));
  const stim = document.createElement('div');
  stim.style.width = '1080px'; stim.style.height = '1920px';
  stim.appendChild(field);
  L.appendChild(stim); place(stim, 540, 960);
  gsap.set(stim, { transformOrigin: `${CX}px ${CY}px` });

  const h0 = headline(L, "YOUR EYES CAN'T TELL A\n*WAVE* FROM A *ZIGZAG*", { y: 262, size: 72 });

  // ---------------------------------------------------------- phase 2: some waves, some zigzags
  const tLk = cue('look') - 0.1;
  const h1 = headline(L, 'SOME ARE WAVES.\nSOME ARE *ZIGZAGS.*', { y: 262, size: 76 });
  gsap.set(h1, { autoAlpha: 0 });
  fx.out(tl, h0, tLk - 0.12);
  fx.words(tl, h1, tLk, { stagger: 0.09 });
  ctx.sfx('pop', cue('look:zigzags') - 0.1, { gain: 0.4 });

  // ---------------------------------------------------------- phase 3: find the zigzags
  const tPk = cue('pick') - 0.1;
  const h2 = headline(L, 'FIND THE *ZIGZAGS*', { y: 270, size: 96 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.out(tl, h1, tPk - 0.12);
  fx.words(tl, h2, tPk);
  ctx.sfx('tick', cue('pick') + 0.1, { gain: 0.4 });

  // ---------------------------------------------------------- phase 4: these three?
  const tAn = cue('answer') - 0.1;
  const h3 = headline(L, 'THESE *THREE?*', { y: 270, size: 100 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.out(tl, h2, tAn - 0.12);
  fx.words(tl, h3, tAn);
  marks.forEach((m, i) => tl.fromTo(m, { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: false }, cue('answer:three') - 0.15 + i * 0.12));
  marks.forEach((_, i) => ctx.sfx('pop', cue('answer:three') - 0.15 + i * 0.12, { gain: 0.4, pitch: 1 + i * 0.12 }));

  // ---------------------------------------------------------- phase 5: follow the dot
  const tFo = cue('follow') - 0.1;
  const h4 = headline(L, 'FOLLOW THE *DOT*', { y: 270, size: 100 });
  gsap.set(h4, { autoAlpha: 0 });
  fx.out(tl, h3, tFo - 0.12);
  fx.words(tl, h4, tFo);
  const tD0 = cue('follow:dot') - 0.05, tD1 = cue('corner:corner') + 0.1;
  tl.to(dot, { opacity: 1, duration: 0.2 }, tD0 - 0.2);
  tl.to(trace, { opacity: 1, duration: 0.01 }, tD0);
  ctx.sfx('rise', tD0, { gain: 0.35 });
  tl.to(marks, { opacity: 0.35, duration: 0.3 }, tD0);

  // ---------------------------------------------------------- phase 6: it never hits a corner
  const tCo = cue('corner');
  const h5 = headline(L, 'IT NEVER HITS\nA *CORNER*', { y: 262, size: 84 });
  gsap.set(h5, { autoAlpha: 0 });
  fx.out(tl, h4, tCo - 0.2);
  fx.words(tl, h5, tCo - 0.08, { stagger: 0.08 });
  ctx.sfx('ding', cue('corner:corner') - 0.05, { gain: 0.7 });

  // ---------------------------------------------------------- phase 7: one colour
  const tPa = cue('paint') - 0.1;
  const h6 = headline(L, 'NOW ONE *COLOR*', { y: 270, size: 100 });
  gsap.set(h6, { autoAlpha: 0 });
  fx.out(tl, h5, tPa - 0.12);
  fx.words(tl, h6, tPa);
  tl.to([dot, trace, ...marks], { opacity: 0, duration: 0.25 }, tPa);
  const tY = cue('paint:color') - 0.1;
  yellow.forEach((y, i) => tl.to(y, { opacity: 1, duration: 0.25 }, tY + i * 0.1));
  ctx.sfx('swish', tY, { gain: 0.55 });
  ctx.sfx('shimmer', tY + 0.3, { gain: 0.4 });

  // ---------------------------------------------------------- phase 8: the same wave
  const tSa = cue('same');
  const h7 = headline(L, 'EVERY LINE IS\nTHE *SAME* WAVE', { y: 262, size: 84 });
  gsap.set(h7, { autoAlpha: 0 });
  fx.out(tl, h6, tSa - 0.2);
  fx.words(tl, h7, tSa - 0.08, { stagger: 0.08 });
  ctx.sfx('thud', cue('same:same') - 0.05, { gain: 0.8 });
  // the yellow waves pulse once, together
  tl.to(yellow, { attr: { 'stroke-width': SW + 7 }, duration: 0.16, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('same:wave') - 0.1);

  // ---------------------------------------------------------- phase 9: the name
  const tN = cue('name');
  fx.out(tl, h7, tN - 0.2);
  tl.to(yellow, { opacity: 0, duration: 0.35 }, tN - 0.1);
  tl.to(stim, { scale: 0.56, y: 960 + (590 - CY), duration: 0.65, ease: ctx.EASE.move }, tN - 0.15);
  ctx.sfx('whoosh', tN - 0.15, { gain: 0.7 });
  const k1 = kicker(L, 'IT HAS A NAME', { y: 900 });
  const hN = headline(L, 'CURVATURE\n*BLINDNESS*', { y: 1050, size: 120 });
  gsap.set([k1, hN], { autoAlpha: 0 });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, hN, cue('name:curvature') - 0.1, { stagger: 0.16 });
  ctx.sfx('thud', cue('name:blindness') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 10: two zoomed waves
  const tWy = cue('why');
  fx.out(tl, k1, tWy - 0.22); fx.out(tl, hN, tWy - 0.22);
  tl.to(stim, { autoAlpha: 0, scale: 0.45, duration: 0.3, ease: 'power2.in' }, tWy - 0.25);
  const PL = 140, PR = 940, BL = 400, BA = 52, BW = 28;
  const P1 = 600, P2 = 980;
  const pan1 = panel(L, { x: 540, y: P1, w: 880, h: 250, fill: GREY, radius: 36 });
  const pan2 = panel(L, { x: 540, y: P2, w: 880, h: 250, fill: GREY, radius: 36 });
  const zoom = svg('g', {});
  over.appendChild(zoom);
  const b1 = stripedWave(zoom, PL, PR, P1, BA, BL, false, BW);
  const b2 = stripedWave(zoom, PL, PR, P2, BA, BL, true, BW);
  const lw = kicker(L, 'LOOKS LIKE A WAVE', { y: P1 - 160 });
  const lz = kicker(L, 'LOOKS LIKE A ZIGZAG', { y: P2 - 160 });
  gsap.set([pan1, pan2, lw, lz], { autoAlpha: 0 });
  gsap.set(zoom, { opacity: 0 });
  fx.in(tl, pan1, tWy - 0.05); fx.in(tl, pan2, tWy + 0.07);
  tl.to(zoom, { opacity: 1, duration: 0.25 }, tWy + 0.15);
  fx.in(tl, lw, tWy + 0.2); fx.in(tl, lz, tWy + 0.3);
  ctx.sfx('whoosh', tWy - 0.1, { gain: 0.55 });
  ctx.sfx('pop', cue('why:flips') - 0.1, { gain: 0.45 });

  // ---------------------------------------------------------- phase 11: where it flips
  const yAt = (x, yc, x0) => yc - BA * Math.sin(2 * Math.PI * (x - x0) / BL);
  const ringAt = (pts) => pts.map(([x, y]) => {
    const c = svg('circle', { cx: x, cy: y, r: 30, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 });
    const c2 = svg('circle', { cx: x, cy: y, r: 30, fill: 'none', stroke: DARK, 'stroke-width': 13, opacity: 0 });
    over.appendChild(c2); over.appendChild(c); return [c2, c];
  }).flat();
  const r1 = ringAt(b1.slice(1, -1).map((x) => [x, yAt(x, P1, PL)]));
  const r2 = ringAt(b2.slice(1, -1).map((x) => [x, yAt(x, P2, PL)]));
  const tMid = cue('mid:halfway') - 0.15;
  r1.forEach((c, i) => tl.to(c, { opacity: 1, duration: 0.15 }, tMid + Math.floor(i / 2) * 0.08));
  ctx.sfx('pop', tMid, { gain: 0.5 });
  const tTop = cue('top:bend') - 0.2;
  tl.to(r1, { opacity: 0.25, duration: 0.2 }, cue('top') - 0.1);
  r2.forEach((c, i) => tl.to(c, { opacity: 1, duration: 0.15 }, tTop + Math.floor(i / 2) * 0.08));
  ctx.sfx('pop', tTop, { gain: 0.5, pitch: 1.15 });

  // ---------------------------------------------------------- phase 12: curve and corner detectors
  const tId = cue('idea');
  for (const n of [pan1, pan2, lw, lz]) fx.out(tl, n, tId - 0.25);
  tl.to([zoom, ...r1, ...r2], { opacity: 0, duration: 0.2 }, tId - 0.25);
  const k2 = kicker(L, 'ONE LEADING IDEA', { y: 330 });
  gsap.set(k2, { autoAlpha: 0 });
  fx.in(tl, k2, tId + 0.05);
  const CY2 = 690, CL = 290, CR = 790, CW = 420, CH = 500;
  const cardL = panel(L, { x: CL, y: CY2, w: CW, h: CH, radius: 40 });
  const cardR = panel(L, { x: CR, y: CY2, w: CW, h: CH, radius: 40 });
  const det = svg('g', {});
  over.appendChild(det);
  const icL = svg('path', { d: `M${CL - 110} ${CY2 - 40} Q${CL} ${CY2 - 230} ${CL + 110} ${CY2 - 40}`, fill: 'none', stroke: C.cyan, 'stroke-width': 22, 'stroke-linecap': 'round' });
  const icR = svg('path', { d: `M${CR - 110} ${CY2 - 40} L${CR} ${CY2 - 170} L${CR + 110} ${CY2 - 40}`, fill: 'none', stroke: C.coral, 'stroke-width': 22, 'stroke-linecap': 'round', 'stroke-linejoin': 'miter' });
  const MW = 300, MY = CY2 + 170;
  const trL = svg('rect', { x: CL - MW / 2, y: MY - 16, width: MW, height: 32, rx: 16, fill: C.line });
  const trR = svg('rect', { x: CR - MW / 2, y: MY - 16, width: MW, height: 32, rx: 16, fill: C.line });
  const mL = svg('rect', { x: CL - MW / 2, y: MY - 16, width: 0, height: 32, rx: 16, fill: C.cyan });
  const mR = svg('rect', { x: CR - MW / 2, y: MY - 16, width: 0, height: 32, rx: 16, fill: C.coral });
  for (const n of [icL, icR, trL, trR, mL, mR]) det.appendChild(n);
  const dL = label(L, 'CURVE\nDETECTOR', { x: CL, y: CY2 + 60, size: 46, color: C.paper, cls: 't-display', width: 380 });
  const dR = label(L, 'CORNER\nDETECTOR', { x: CR, y: CY2 + 60, size: 46, color: C.paper, cls: 't-display', width: 380 });
  gsap.set([cardL, cardR, dL, dR], { autoAlpha: 0 });
  gsap.set(det, { opacity: 0 });
  fx.in(tl, cardL, tId + 0.1);
  fx.in(tl, dL, tId + 0.2);
  tl.to(det, { opacity: 1, duration: 0.2 }, tId + 0.2);
  fx.pulse(tl, cardL, cue('idea:curve') - 0.1, { scale: 1.05 });
  gsap.set(icR, { opacity: 0 }); gsap.set([trR], { opacity: 0 });
  fx.in(tl, cardR, tId + 0.22);
  fx.in(tl, dR, tId + 0.32);
  tl.to([icR, trR], { opacity: 1, duration: 0.2 }, tId + 0.32);
  fx.pulse(tl, cardR, cue('idea:corner') - 0.1, { scale: 1.05 });
  gsap.set(icL, { opacity: 1 });
  ctx.sfx('pop', cue('idea:curve') - 0.1, { gain: 0.5 });
  ctx.sfx('pop', cue('idea:corner') - 0.1, { gain: 0.5, pitch: 1.15 });
  const lobe = Lobe(L, { x: 540, y: 1100, size: 150 });
  gsap.set(lobe, { autoAlpha: 0 });
  lobe.idle(ctx);
  lobe.look(-0.6, -0.8);
  fx.in(tl, lobe, cue('idea:brain') - 0.1, { from: 0.4 });

  // ---------------------------------------------------------- phase 13: the corner detectors win
  const tWn = cue('win');
  tl.to(mL, { attr: { width: MW * 0.45 }, duration: 0.5, ease: 'power3.out' }, cue('win:flip') - 0.1);
  tl.to(mR, { attr: { width: MW * 0.3 }, duration: 0.4, ease: 'power3.out' }, cue('win:flip') - 0.1);
  tl.to(mR, { attr: { width: MW }, duration: 0.6, ease: 'power3.out' }, cue('win:fires') - 0.1);
  tl.to(mL, { attr: { width: MW * 0.18 }, duration: 0.6, ease: 'power3.out' }, cue('win:fires') - 0.1);
  ctx.sfx('rise', cue('win:fires') - 0.15, { gain: 0.45 });
  lobe.lookTo(tl, cue('win:corner') - 0.1, 0.7, -0.8, 0.3);
  const pW = label(L, 'WINS', { x: CR, y: CY2 - CH / 2 - 10, size: 54, color: C.ink, cls: 't-display' });
  Object.assign(pW.style, { background: C.coral, padding: '4px 26px 8px', borderRadius: '30px' });
  gsap.set(pW, { autoAlpha: 0 });
  fx.in(tl, pW, cue('win:win') - 0.1);
  ctx.sfx('thud', cue('win:win') - 0.05, { gain: 0.8 });
  fx.pulse(tl, cardR, cue('win:win') - 0.1, { scale: 1.05 });
  tl.to([cardL, dL], { autoAlpha: 0.45, duration: 0.3 }, cue('win:win'));
  tl.to(icL, { opacity: 0.45, duration: 0.3 }, cue('win:win'));
  lobe.surprise(tl, cue('win:win'), 0.5);

  // ---------------------------------------------------------- phase 14: the line
  const tLn = cue('line');
  for (const n of [k2, cardL, cardR, dL, dR, pW]) fx.out(tl, n, tLn - 0.22);
  tl.to(det, { opacity: 0, duration: 0.2 }, tLn - 0.22);
  tl.to(lobe, { x: 540, y: 560, scale: 1.7, duration: 0.55, ease: ctx.EASE.move }, tLn - 0.2);
  lobe.lookTo(tl, tLn, 0, 0.7, 0.3);
  ctx.sfx('swish', tLn - 0.2, { gain: 0.6 });
  const hL1 = headline(L, 'A SMOOTH\n~CURVE.~', { y: 830, size: 104 });
  const hL2 = headline(L, 'YOUR BRAIN DRAWS\nA _CORNER._', { y: 1080, size: 100 });
  gsap.set([hL1, hL2], { autoAlpha: 0 });
  fx.words(tl, hL1, tLn, { stagger: 0.08 });
  fx.words(tl, hL2, cue('line:your') - 0.08, { stagger: 0.09 });
  ctx.sfx('thud', cue('line:corner') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('line:corner') + 0.3);

  // ---------------------------------------------------------- loop back to frame 0
  const tLoop = cue('loop');
  for (const n of [hL1, hL2, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.set(stim, { y: 960, scale: 0.6 }, tLoop - 0.05);
  tl.to(stim, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tLoop);
  tl.fromTo(h0, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, y: 262, duration: 0.35, immediateRender: false }, tLoop + 0.2);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- per-frame: the dot rides the wave
  trace.setAttribute('pathLength', 1);
  trace.style.strokeDasharray = 1;
  ctx.onFrame((t) => {
    const p = smooth((t - tD0) / (tD1 - tD0));
    const x = XS + (XE - XS) * p;
    const y = ROWS[DR] - AMP * Math.sin(2 * Math.PI * (x - XS) / LAM);
    dot.setAttribute('transform', `translate(${f(x)} ${f(y)})`);
    trace.style.strokeDashoffset = f(1 - p);
  });
}
