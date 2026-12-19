// Footsteps illusion. Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1300):
//  1 hook        frame 0: "YOUR EYES ARE FAKING EVERY STEP THESE BLOCKS TAKE"; a wide field of black and white
//                vertical stripes; a yellow block (top) and a dark blue block (bottom), one stripe-cycle long,
//                slide right together at one constant speed (wrapping at the field's edge). Captions off.
//  2 look        "WATCH BOTH BLOCKS" (captions quiet).
//  3 turns/hold1 "THEY TAKE TURNS": nothing but the stimulus moves.
//  4 feet        "LIKE TWO FEET?"
//  5 fade/hold2  "WATCH THE STRIPES GO": the stripes fade to an even grey; the blocks glide on.
//  6 same        "SAME SPEED. THE WHOLE TIME." a cyan line joins the two blocks' front edges (captions off).
//  7 back        "STRIPES BACK": the stripes fade back in; the blocks walk again.
//  8 name        field shrinks up; kicker + "FOOTSTEPS ILLUSION" (captions off).
//  9 why/edge    field goes; two panels: a yellow block sliding ON BLACK and ON WHITE; pills LOOKS FAST / LOOKS SLOW.
// 10 yellow      pulse "pops" (on black), "fades" (on white).
// 11 blue        both blocks turn blue; the pills swap: on black LOOKS SLOW, on white LOOKS FAST.
// 12 swap        panels go; the field returns; FAST / SLOW tags ride on the blocks and flip with the stripes.
// 13 idea        "ONE LEADING IDEA": two cards, SHARP EDGE (meter full) and FAINT EDGE (meter low) + SLOW pill; Lobe.
// 14 line        Lobe + "TWO STEADY BLOCKS." / "YOUR BRAIN ADDS THE FOOTSTEPS." (captions off).
// 15 loop        back to frame 0 (the blocks' motion is periodic over the whole video, so the seam matches).
import { background, headline, label, kicker, fx, canvas, panel, Lobe, place, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'YOUR EYES\nFAKE THE *STEPS*' };
export const captionPos = { y: 1300, yQuiet: 1292 };

const CX = 540, CY = 800;              // field centre
const P = 115;                         // stripe period (one black + one white stripe)
const FW = 8 * P, FH = 700;            // field size (a whole number of periods, so the wrap is seamless)
const XL = CX - FW / 2, YT = CY - FH / 2;
const BL = P, BH = 90;                 // block size: one period long, so both edges always sit on the same colour
const YY = CY - 112, YB = CY + 112;      // block centres (yellow, blue)
const BLACK = '#04060F', WHITE = '#F4F1EA', GREY = '#7F8392', BLUE = '#1D2F96';
const f = (v) => v.toFixed(2);
const DISPLAY = 'font-family:Bricolage;font-weight:800;font-stretch:85%';

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // speed: a whole number of field-widths over the whole video, so the last frame equals the first
  const TOT = ctx.dur + tail;
  const laps = Math.max(1, Math.round(88 * TOT / FW));
  const V = laps * FW / TOT;
  // start position of the blocks' left edge (from the field's left edge): chosen so the blocks sit mid-field
  // while "same speed" is said, and are whole (not split by the wrap) at frame 0, the thumbnail
  const mod = (v) => ((v % FW) + FW) % FW;
  const tSame = cue('same:speed');
  let U0 = mod(0.32 * FW - V * tSame);
  for (let k = 0; k <= 20; k++) {
    const u = mod((0.22 + 0.01 * k) * FW - V * tSame);
    if (u > 60 && u < FW - BL - 60) { U0 = u; break; }
  }

  // ---------------------------------------------------------- the field (frame 0)
  const field = svg('svg', { width: 1080, height: 1920, viewBox: '0 0 1080 1920' });
  field.style.overflow = 'visible';
  const clip = svg('clipPath', { id: 'fclip' }, [svg('rect', { x: XL, y: YT, width: FW, height: FH, rx: 40 })]);
  field.appendChild(svg('defs', {}, [clip]));
  field.appendChild(svg('rect', { x: XL - 14, y: YT - 14, width: FW + 28, height: FH + 28, rx: 52, fill: 'rgba(84,104,255,.18)' }));
  const inner = svg('g', { 'clip-path': 'url(#fclip)' });
  field.appendChild(inner);
  inner.appendChild(svg('rect', { x: XL, y: YT, width: FW, height: FH, fill: BLACK }));
  for (let i = 0; i < FW / P; i++) inner.appendChild(svg('rect', { x: XL + i * P + P / 2, y: YT, width: P / 2, height: FH, fill: WHITE }));
  const veil = svg('rect', { x: XL, y: YT, width: FW, height: FH, fill: GREY, opacity: 0 });
  inner.appendChild(veil);
  // blocks: each drawn twice (x and x - FW) so it wraps through the field's edge
  const mk = (y, fill) => [0, 1].map(() => { const r = svg('rect', { x: 0, y: y - BH / 2, width: BL, height: BH, fill }); inner.appendChild(r); return r; });
  const yel = mk(YY, C.sun), blu = mk(YB, BLUE);
  // the "same speed" line joining both front edges
  const join = svg('line', { x1: 0, y1: YY - BH / 2 - 26, x2: 0, y2: YB + BH / 2 + 26, stroke: C.cyan, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0 });
  inner.appendChild(join);
  // FAST / SLOW tags riding on the blocks (phase 12)
  const tagY = svg('text', { x: 0, y: YY - BH / 2 - 22, 'text-anchor': 'middle', 'font-size': 52, fill: C.sun, style: DISPLAY, opacity: 0 });
  const tagB = svg('text', { x: 0, y: YB + BH / 2 + 60, 'text-anchor': 'middle', 'font-size': 52, fill: C.cyan, style: DISPLAY, opacity: 0 });
  for (const t of [tagY, tagB]) { t.setAttribute('stroke', BLACK); t.setAttribute('stroke-width', 10); t.setAttribute('paint-order', 'stroke'); inner.appendChild(t); }
  field.appendChild(svg('rect', { x: XL, y: YT, width: FW, height: FH, rx: 40, fill: 'none', stroke: C.line, 'stroke-width': 5 }));
  const stim = document.createElement('div');
  stim.style.width = '1080px'; stim.style.height = '1920px';
  stim.appendChild(field);
  L.appendChild(stim); place(stim, 540, 960);
  gsap.set(stim, { transformOrigin: `${CX}px ${CY}px` });

  const h0 = headline(L, 'YOUR EYES ARE *FAKING*\nEVERY STEP THESE\nBLOCKS TAKE', { y: 296, size: 80 });
  const h0x = gsap.getProperty(h0, 'x'), h0y = gsap.getProperty(h0, 'y');

  // ---------------------------------------------------------- phase 2: watch both
  const swapHead = (from, to, at, opts = {}) => { fx.out(tl, from, at - 0.12); fx.words(tl, to, at, opts); };
  const H = (text, size = 96, y = 312) => { const h = headline(L, text, { y, size }); gsap.set(h, { autoAlpha: 0 }); return h; };
  const h1 = H('WATCH *BOTH* BLOCKS');
  swapHead(h0, h1, cue('look') - 0.1);
  ctx.sfx('tick', cue('look:both') - 0.05, { gain: 0.4 });

  // ---------------------------------------------------------- phase 3: they take turns
  const h2 = H('THEY TAKE *TURNS*', 100);
  swapHead(h1, h2, cue('turns') - 0.1);
  ctx.sfx('pop', cue('turns:turns') - 0.05, { gain: 0.35 });

  // ---------------------------------------------------------- phase 4: like two feet
  const h3 = H('LIKE TWO *FEET?*', 104);
  swapHead(h2, h3, cue('feet') - 0.1);
  ctx.sfx('pop', cue('feet:feet') - 0.05, { gain: 0.4, pitch: 1.15 });

  // ---------------------------------------------------------- phase 5: the stripes go
  const h4 = H('WATCH THE\nSTRIPES *GO*', 92, 300);
  swapHead(h3, h4, cue('fade') - 0.1, { stagger: 0.08 });
  const tFd = cue('fade:disappear') - 0.1;
  tl.to(veil, { opacity: 1, duration: 0.9, ease: 'power1.inOut' }, tFd);
  ctx.sfx('swish', tFd, { gain: 0.5 });

  // ---------------------------------------------------------- phase 6: same speed
  const tSa = cue('same');
  const h5 = H('*SAME* SPEED.\nTHE WHOLE TIME.', 88, 300);
  swapHead(h4, h5, tSa - 0.05, { stagger: 0.08 });
  ctx.sfx('thud', cue('same:speed') - 0.05, { gain: 0.8 });
  tl.to(join, { opacity: 1, duration: 0.2 }, cue('same:speed') - 0.1);
  tl.to(join, { opacity: 0, duration: 0.25 }, cue('back') - 0.1);

  // ---------------------------------------------------------- phase 7: stripes back
  const h6 = H('STRIPES *BACK*', 104);
  swapHead(h5, h6, cue('back') - 0.1);
  tl.to(veil, { opacity: 0, duration: 0.8, ease: 'power1.inOut' }, cue('back') - 0.05);
  ctx.sfx('swish', cue('back') - 0.05, { gain: 0.5, pitch: 1.1 });

  // ---------------------------------------------------------- phase 8: the name
  const tN = cue('name');
  fx.out(tl, h6, tN - 0.2);
  tl.to(stim, { scale: 0.55, y: 960 + (600 - CY), duration: 0.65, ease: ctx.EASE.move }, tN - 0.15);
  ctx.sfx('whoosh', tN - 0.15, { gain: 0.7 });
  const k1 = kicker(L, 'IT HAS A NAME', { y: 900 });
  const hN = headline(L, 'FOOTSTEPS\n*ILLUSION*', { y: 1060, size: 124 });
  gsap.set([k1, hN], { autoAlpha: 0 });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, hN, cue('name:footsteps') - 0.1, { stagger: 0.16 });
  ctx.sfx('thud', cue('name:illusion') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 9: on black / on white
  const tWy = cue('why');
  fx.out(tl, k1, tWy - 0.22); fx.out(tl, hN, tWy - 0.22);
  tl.to(stim, { autoAlpha: 0, scale: 0.5, duration: 0.3, ease: 'power2.in' }, tWy - 0.25);
  const P1 = 600, P2 = 990, PW = 860, PH = 230;
  const pan1 = panel(L, { x: 540, y: P1, w: PW, h: PH, fill: BLACK, radius: 36 });
  const pan2 = panel(L, { x: 540, y: P2, w: PW, h: PH, fill: WHITE, radius: 36 });
  const lb = kicker(L, 'ON BLACK', { y: P1 - PH / 2 - 44 });
  const lw = kicker(L, 'ON WHITE', { y: P2 - PH / 2 - 44 });
  const zoom = svg('g', { opacity: 0 });
  over.appendChild(zoom);
  const ZW = 200, ZH = 110;
  const zY = [P1, P2].map((y) => { const r = svg('rect', { x: 0, y: y - ZH / 2, width: ZW, height: ZH, fill: C.sun }); zoom.appendChild(r); return r; });
  const zB = [P1, P2].map((y) => { const r = svg('rect', { x: 0, y: y - ZH / 2, width: ZW, height: ZH, fill: BLUE, opacity: 0 }); zoom.appendChild(r); return r; });
  gsap.set([pan1, pan2, lb, lw], { autoAlpha: 0 });
  fx.in(tl, pan1, tWy - 0.05); fx.in(tl, pan2, tWy + 0.07);
  fx.in(tl, lb, tWy + 0.15); fx.in(tl, lw, tWy + 0.25);
  tl.to(zoom, { opacity: 1, duration: 0.25 }, tWy + 0.15);
  ctx.sfx('whoosh', tWy - 0.1, { gain: 0.55 });
  ctx.sfx('pop', cue('why:contrast') - 0.1, { gain: 0.45 });
  const pill = (text, y, bg) => {
    const n = label(L, text, { x: 540, y, size: 50, color: C.ink, cls: 't-display' });
    Object.assign(n.style, { background: bg, padding: '4px 28px 8px', borderRadius: '30px' });
    gsap.set(n, { autoAlpha: 0 }); return n;
  };
  const PY1 = P1 + PH / 2 + 6, PY2 = P2 + PH / 2 + 6;   // pills sit on each panel's lower edge
  const fast1 = pill('LOOKS FAST', PY1, C.sun), slow2 = pill('LOOKS SLOW', PY2, C.cyan);
  const slow1 = pill('LOOKS SLOW', PY1, C.cyan), fast2 = pill('LOOKS FAST', PY2, C.sun);
  fx.in(tl, fast1, cue('edge:fast') - 0.1);
  fx.in(tl, slow2, cue('edge:slow') - 0.1);
  ctx.sfx('pop', cue('edge:fast') - 0.1, { gain: 0.5, pitch: 1.15 });
  ctx.sfx('pop', cue('edge:slow') - 0.1, { gain: 0.5, pitch: 0.9 });

  // ---------------------------------------------------------- phase 10: yellow pops / fades
  fx.pulse(tl, pan1, cue('yellow:pops') - 0.1, { scale: 1.04 });
  fx.pulse(tl, pan2, cue('yellow:fades') - 0.1, { scale: 1.04 });
  ctx.sfx('tick', cue('yellow:pops') - 0.05, { gain: 0.45 });
  ctx.sfx('tick', cue('yellow:fades') - 0.05, { gain: 0.45, pitch: 0.85 });

  // ---------------------------------------------------------- phase 11: blue does the opposite
  const tBl = cue('blue') - 0.05;
  tl.to(zY, { opacity: 0, duration: 0.3 }, tBl);
  tl.to(zB, { opacity: 1, duration: 0.3 }, tBl);
  fx.out(tl, fast1, cue('blue:opposite') - 0.2); fx.out(tl, slow2, cue('blue:opposite') - 0.2);
  fx.in(tl, slow1, cue('blue:opposite') - 0.05); fx.in(tl, fast2, cue('blue:opposite') + 0.05);
  ctx.sfx('swish', tBl, { gain: 0.5 });
  ctx.sfx('pop', cue('blue:opposite') - 0.05, { gain: 0.5 });

  // ---------------------------------------------------------- phase 12: the stripes keep swapping
  const tSw = cue('swap');
  for (const n of [pan1, pan2, lb, lw, slow1, fast2]) fx.out(tl, n, tSw - 0.22);
  tl.to(zoom, { opacity: 0, duration: 0.2 }, tSw - 0.22);
  tl.set(stim, { y: 960, scale: 0.7 }, tSw - 0.1);
  tl.to(stim, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'power3.out' }, tSw - 0.05);
  tl.to([tagY, tagB], { opacity: 1, duration: 0.2 }, tSw + 0.25);
  ctx.sfx('whoosh', tSw - 0.1, { gain: 0.55 });

  // ---------------------------------------------------------- phase 13: one leading idea
  const tId = cue('idea');
  tl.to(stim, { autoAlpha: 0, scale: 0.6, duration: 0.3, ease: 'power2.in' }, tId - 0.25);
  tl.to([tagY, tagB], { opacity: 0, duration: 0.2 }, tId - 0.25);
  const k2 = kicker(L, 'ONE LEADING IDEA', { y: 330 });
  gsap.set(k2, { autoAlpha: 0 });
  fx.in(tl, k2, tId + 0.05);
  const CY2 = 690, CL = 290, CR = 790, CW = 420, CH = 500;
  const cardL = panel(L, { x: CL, y: CY2, w: CW, h: CH, radius: 40 });
  const cardR = panel(L, { x: CR, y: CY2, w: CW, h: CH, radius: 40 });
  const det = svg('g', { opacity: 0 });
  over.appendChild(det);
  const icon = (cx, bg) => [
    svg('rect', { x: cx - 120, y: CY2 - 200, width: 240, height: 130, rx: 18, fill: bg }),
    svg('rect', { x: cx - 60, y: CY2 - 170, width: 120, height: 70, fill: C.sun }),
  ];
  const MW = 300, MY = CY2 + 170;
  const trL = svg('rect', { x: CL - MW / 2, y: MY - 16, width: MW, height: 32, rx: 16, fill: C.line });
  const trR = svg('rect', { x: CR - MW / 2, y: MY - 16, width: MW, height: 32, rx: 16, fill: C.line });
  const mL = svg('rect', { x: CL - MW / 2, y: MY - 16, width: 0, height: 32, rx: 16, fill: C.sun });
  const mR = svg('rect', { x: CR - MW / 2, y: MY - 16, width: 0, height: 32, rx: 16, fill: C.cyan });
  for (const n of [...icon(CL, BLACK), ...icon(CR, WHITE), trL, trR, mL, mR]) det.appendChild(n);
  const dL = label(L, 'SHARP\nEDGE', { x: CL, y: CY2 + 40, size: 50, color: C.paper, cls: 't-display', width: 380 });
  const dR = label(L, 'FAINT\nEDGE', { x: CR, y: CY2 + 40, size: 50, color: C.paper, cls: 't-display', width: 380 });
  const mt = label(L, 'MOTION SIGNAL', { x: 540, y: MY + 72, size: 30, color: C.mute, cls: 't-mono' });
  gsap.set([cardL, cardR, dL, dR, mt], { autoAlpha: 0 });
  fx.in(tl, cardL, tId + 0.1); fx.in(tl, dL, tId + 0.2);
  fx.in(tl, cardR, tId + 0.22); fx.in(tl, dR, tId + 0.32);
  tl.to(det, { opacity: 1, duration: 0.2 }, tId + 0.25);
  fx.in(tl, mt, cue('idea:motion') - 0.1);
  tl.to(mL, { attr: { width: MW }, duration: 0.6, ease: 'power3.out' }, cue('idea:sensors') - 0.1);
  tl.to(mR, { attr: { width: MW }, duration: 0.6, ease: 'power3.out' }, cue('idea:sensors') - 0.1);
  tl.to(mR, { attr: { width: MW * 0.28 }, duration: 0.5, ease: 'power3.out' }, cue('idea:less') - 0.1);
  fx.pulse(tl, cardR, cue('idea:faint') - 0.1, { scale: 1.05 });
  ctx.sfx('rise', cue('idea:sensors') - 0.15, { gain: 0.4 });
  ctx.sfx('pop', cue('idea:less') - 0.05, { gain: 0.5, pitch: 0.85 });
  const lobe = Lobe(L, { x: 540, y: 1110, size: 150 });
  gsap.set(lobe, { autoAlpha: 0 });
  lobe.idle(ctx);
  lobe.look(0.6, -0.8);
  fx.in(tl, lobe, cue('idea:brain') - 0.1, { from: 0.4 });
  const pS = label(L, 'SLOW', { x: CR, y: CY2 - CH / 2 - 10, size: 54, color: C.ink, cls: 't-display' });
  Object.assign(pS.style, { background: C.cyan, padding: '4px 26px 8px', borderRadius: '30px' });
  gsap.set(pS, { autoAlpha: 0 });
  fx.in(tl, pS, cue('idea:slow') - 0.1);
  ctx.sfx('thud', cue('idea:slow') - 0.05, { gain: 0.8 });
  lobe.surprise(tl, cue('idea:slow'), 0.5);

  // ---------------------------------------------------------- phase 14: the line
  const tLn = cue('line');
  for (const n of [k2, cardL, cardR, dL, dR, mt, pS]) fx.out(tl, n, tLn - 0.22);
  tl.to(det, { opacity: 0, duration: 0.2 }, tLn - 0.22);
  tl.to(lobe, { x: 540, y: 560, scale: 1.7, duration: 0.55, ease: ctx.EASE.move }, tLn - 0.2);
  lobe.lookTo(tl, tLn, 0, 0.7, 0.3);
  ctx.sfx('swish', tLn - 0.2, { gain: 0.6 });
  const hL1 = headline(L, 'TWO STEADY\n*BLOCKS.*', { y: 830, size: 104 });
  const hL2 = headline(L, 'YOUR BRAIN ADDS\nTHE _FOOTSTEPS._', { y: 1080, size: 100 });
  gsap.set([hL1, hL2], { autoAlpha: 0 });
  fx.words(tl, hL1, tLn, { stagger: 0.08 });
  fx.words(tl, hL2, cue('line:your') - 0.08, { stagger: 0.09 });
  ctx.sfx('thud', cue('line:footsteps') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('line:footsteps') + 0.3);

  // ---------------------------------------------------------- loop back to frame 0
  const tLoop = cue('loop');
  for (const n of [hL1, hL2, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.set(stim, { y: 960, scale: 0.6 }, tLoop - 0.05);
  tl.to(stim, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tLoop);
  tl.fromTo(h0, { autoAlpha: 0, scale: 0.9, x: h0x, y: h0y }, { autoAlpha: 1, scale: 1, x: h0x, y: h0y, duration: 0.35, immediateRender: false }, tLoop + 0.2);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- per-frame: steady motion
  const tZ0 = tWy, tZ1 = cue('swap');
  ctx.onFrame((t) => {
    const u = (((U0 + V * t) % FW) + FW) % FW;          // left edge of both blocks, from the field's left edge
    for (const [r0, r1] of [yel, blu]) { r0.setAttribute('x', f(XL + u)); r1.setAttribute('x', f(XL + u - FW)); }
    // the cyan line on the front edge of whichever copy is inside the field
    const front = XL + ((u + BL) % FW);
    join.setAttribute('x1', f(front)); join.setAttribute('x2', f(front));
    // tags: both edges sit on black when the phase is in the first half of a period
    const onBlack = (u % P) < P / 2;
    const mid = XL + ((u + BL / 2) % FW);
    tagY.setAttribute('x', f(clamp(mid, XL + 90, XL + FW - 90)));
    tagB.setAttribute('x', f(clamp(mid, XL + 90, XL + FW - 90)));
    tagY.textContent = onBlack ? 'FAST' : 'SLOW';
    tagB.textContent = onBlack ? 'SLOW' : 'FAST';
    // the zoomed blocks slide at one steady speed too
    const zp = clamp((t - tZ0) / Math.max(0.1, tZ1 - tZ0));
    const zx = 540 - PW / 2 + 40 + (PW - 80 - ZW) * zp;
    for (const r of [...zY, ...zB]) r.setAttribute('x', f(zx));
  });
}
