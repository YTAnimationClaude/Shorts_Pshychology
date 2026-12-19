// Light from above (shape from shading). Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1300):
//  1 hook        frame 0: "YOUR BRAIN IS FAKING EVERY BUMP ON THIS SCREEN"; a mid-grey field with a 4x4 grid of flat
//                shaded discs: 8 bright on top (bumps), 8 bright underneath (dents).
//  2 look        "SOME POP OUT. SOME SINK IN." (captions quiet); bumps pulse once, then dents.
//  3 turn/hold1  "TURN YOUR PHONE UPSIDE DOWN"; nothing else moves.
//  4 flip        an UPSIDE-DOWN headline (readable with the phone turned): "EVERY BUMP IS NOW A DENT".
//  5 back        upside-down "TURN IT BACK".
//  6 watch/hold2 "OR WATCH ME TURN IT": a sun ring marks one bump, then the whole field turns 180 degrees
//                (the ring turns with it and ends on a dent).
//  7 same        "SAME CIRCLES. JUST UPSIDE DOWN." (captions off).
//  8 name        field shrinks up; kicker + "SHAPE FROM SHADING" (captions off).
//  9 guess       field goes; a grey panel with two big discs (bright top / bright bottom); Lobe squints below.
// 10 above       a sun drops in above the panel, two light rays point down; Lobe looks up.
// 11 top         Lobe goes; under the left disc a side view: a shaded hump on a ground line, "BUMP".
// 12 bottom      under the right disc: a shaded pit, "DENT".
// 13 sky         kicker "SUN · SKY · CEILING LIGHTS" above; sun pulses.
// 14 over        both discs turn 180 degrees, both side views flip, the labels swap: DENT / BUMP.
// 15 line        Lobe + "NOTHING POPS OUT." / "YOUR BRAIN PAINTED THE DEPTH." (captions off).
// 16 loop        back to frame 0.
import { background, headline, label, kicker, fx, canvas, panel, Lobe, place, C, svg } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'BUMPS OR\n*DENTS*?' };
export const captionPos = { y: 1300, yQuiet: 1292 };

const CX = 540, CY = 785;              // field centre
const FW = 900, FH = 800;              // field size
const GREY = '#858795';                // the field: halfway between the light and the dark ends of each disc
const LIGHT = '#F1EEE6', DARK = '#1D2236';
const COLS = [225, 435, 645, 855];
const ROWS = [500, 690, 880, 1070];
const R = 78;
const BUMP = [                         // true = bright on top (reads as a bump)
  [true, false, true, true],
  [false, true, false, true],
  [true, true, false, false],
  [false, true, true, false],
];

function gradients(root) {
  const defs = svg('defs', {}, [
    svg('linearGradient', { id: 'gBump', x1: 0, y1: 0, x2: 0, y2: 1 }, [
      svg('stop', { offset: '0', 'stop-color': LIGHT }),
      svg('stop', { offset: '0.5', 'stop-color': GREY }),
      svg('stop', { offset: '1', 'stop-color': DARK }),
    ]),
    svg('linearGradient', { id: 'gDent', x1: 0, y1: 0, x2: 0, y2: 1 }, [
      svg('stop', { offset: '0', 'stop-color': DARK }),
      svg('stop', { offset: '0.5', 'stop-color': GREY }),
      svg('stop', { offset: '1', 'stop-color': LIGHT }),
    ]),
  ]);
  root.appendChild(defs);
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));
  gradients(over);

  // ---------------------------------------------------------- the field (frame 0)
  const field = svg('svg', { width: 1080, height: 1920, viewBox: '0 0 1080 1920' });
  field.style.overflow = 'visible';
  gradients(field);
  field.appendChild(svg('rect', { x: CX - FW / 2 - 14, y: CY - FH / 2 - 14, width: FW + 28, height: FH + 28, rx: 54, fill: 'rgba(84,104,255,.18)' }));
  field.appendChild(svg('rect', { x: CX - FW / 2, y: CY - FH / 2, width: FW, height: FH, rx: 42, fill: GREY }));
  const bumps = [], dents = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    const d = svg('circle', { cx: COLS[c], cy: ROWS[r], r: R, fill: BUMP[r][c] ? 'url(#gBump)' : 'url(#gDent)' });
    field.appendChild(d);
    (BUMP[r][c] ? bumps : dents).push(d);
  }
  // the marker ring (on the bump in row 0, column 0), drawn inside the field so it turns with it
  const mark = svg('g', { opacity: 0 }, [
    svg('circle', { cx: COLS[0], cy: ROWS[0], r: R + 16, fill: 'none', stroke: DARK, 'stroke-width': 14 }),
    svg('circle', { cx: COLS[0], cy: ROWS[0], r: R + 16, fill: 'none', stroke: C.sun, 'stroke-width': 8 }),
  ]);
  field.appendChild(mark);
  field.appendChild(svg('rect', { x: CX - FW / 2, y: CY - FH / 2, width: FW, height: FH, rx: 42, fill: 'none', stroke: C.line, 'stroke-width': 5 }));
  const stim = document.createElement('div');
  stim.style.width = '1080px'; stim.style.height = '1920px';
  stim.appendChild(field);
  L.appendChild(stim); place(stim, 540, 960);
  gsap.set(stim, { transformOrigin: `${CX}px ${CY}px` });

  const h0 = headline(L, 'YOUR BRAIN IS FAKING EVERY\n*BUMP* ON THIS SCREEN', { y: 262, size: 70 });

  // ---------------------------------------------------------- phase 2: some pop out, some sink in
  const tLk = cue('look') - 0.1;
  const h1 = headline(L, 'SOME POP *OUT.*\nSOME SINK *IN.*', { y: 262, size: 78 });
  gsap.set(h1, { autoAlpha: 0 });
  fx.out(tl, h0, tLk - 0.12);
  fx.words(tl, h1, tLk, { stagger: 0.08 });
  const pulseSet = (list, at) => list.forEach((d) => {
    tl.to(d, { attr: { r: R + 8 }, duration: 0.16, yoyo: true, repeat: 1, ease: 'power2.out' }, at);
  });
  pulseSet(bumps, cue('look:out') - 0.1);
  pulseSet(dents, cue('look:in') - 0.1);
  ctx.sfx('pop', cue('look:out') - 0.1, { gain: 0.4, pitch: 1.15 });
  ctx.sfx('pop', cue('look:in') - 0.1, { gain: 0.4, pitch: 0.85 });

  // ---------------------------------------------------------- phase 3: turn your phone
  const tTu = cue('turn') - 0.1;
  const h2 = headline(L, 'TURN YOUR PHONE\n*UPSIDE* *DOWN*', { y: 262, size: 80 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.out(tl, h1, tTu - 0.12);
  fx.words(tl, h2, tTu, { stagger: 0.08 });
  ctx.sfx('swish', cue('turn:upside') - 0.1, { gain: 0.45 });

  // ---------------------------------------------------------- phase 4/5: upside-down headlines
  const tFl = cue('flip') - 0.15;
  const h3 = headline(L, 'EVERY BUMP IS\nNOW A *DENT*', { y: 262, size: 84 });
  gsap.set(h3, { rotation: 180, autoAlpha: 0 });
  fx.out(tl, h2, tFl - 0.12);
  fx.words(tl, h3, tFl, { stagger: 0.08 });
  ctx.sfx('thud', cue('flip:dent') - 0.05, { gain: 0.7 });
  const tBk = cue('back') - 0.12;
  const h4 = headline(L, 'TURN IT *BACK*', { y: 262, size: 96 });
  gsap.set(h4, { rotation: 180, autoAlpha: 0 });
  fx.out(tl, h3, tBk - 0.12);
  fx.words(tl, h4, tBk);
  ctx.sfx('pop', cue('back:back') - 0.05, { gain: 0.4 });

  // ---------------------------------------------------------- phase 6: watch me turn it
  const tWa = cue('watch') - 0.1;
  const h5 = headline(L, 'OR WATCH ME\n*TURN* *IT*', { y: 262, size: 88 });
  gsap.set(h5, { autoAlpha: 0 });
  fx.out(tl, h4, tWa - 0.12);
  fx.words(tl, h5, tWa, { stagger: 0.08 });
  tl.to(mark, { opacity: 1, duration: 0.2 }, cue('watch:watch') - 0.1);
  ctx.sfx('pop', cue('watch:watch') - 0.1, { gain: 0.45 });
  const tR0 = cue('watch:it') + 0.1, tR1 = cue('same') - 0.1;
  tl.to(stim, { rotation: 180, duration: tR1 - tR0, ease: 'power2.inOut' }, tR0);
  ctx.sfx('rise', tR0, { gain: 0.35 });

  // ---------------------------------------------------------- phase 7: same circles
  const tSa = cue('same');
  const h6 = headline(L, 'SAME CIRCLES.\nJUST *UPSIDE* *DOWN.*', { y: 262, size: 78 });
  gsap.set(h6, { autoAlpha: 0 });
  fx.out(tl, h5, tSa - 0.2);
  fx.words(tl, h6, tSa - 0.08, { stagger: 0.08 });
  ctx.sfx('ding', cue('same:same') - 0.05, { gain: 0.7 });
  tl.to(mark, { scale: 1.12, svgOrigin: `${COLS[0]} ${ROWS[0]}`, duration: 0.16, yoyo: true, repeat: 1 }, cue('same:upside') - 0.1);

  // ---------------------------------------------------------- phase 8: the name
  const tN = cue('name');
  fx.out(tl, h6, tN - 0.2);
  tl.to(mark, { opacity: 0, duration: 0.25 }, tN - 0.1);
  tl.to(stim, { scale: 0.56, y: 960 + (590 - CY), duration: 0.65, ease: ctx.EASE.move }, tN - 0.15);
  ctx.sfx('whoosh', tN - 0.15, { gain: 0.7 });
  const k1 = kicker(L, 'IT HAS A NAME', { y: 880 });
  const hN = headline(L, 'SHAPE FROM\n*SHADING*', { y: 1060, size: 120 });
  gsap.set([k1, hN], { autoAlpha: 0 });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, hN, cue('name:shape') - 0.1, { stagger: 0.14 });
  ctx.sfx('thud', cue('name:shading') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 9: two big discs, the brain guesses
  const tGu = cue('guess');
  fx.out(tl, k1, tGu - 0.22); fx.out(tl, hN, tGu - 0.22);
  tl.to(stim, { autoAlpha: 0, scale: 0.45, duration: 0.3, ease: 'power2.in' }, tGu - 0.25);
  const PY = 660, DL = 300, DR = 780, BR = 140;
  const pan = panel(L, { x: 540, y: PY, w: 900, h: 400, fill: GREY, radius: 40 });
  gsap.set(pan, { autoAlpha: 0 });
  fx.in(tl, pan, tGu - 0.1);
  const big = svg('g', { opacity: 0 });
  over.appendChild(big);
  const discL = svg('circle', { cx: DL, cy: PY, r: BR, fill: 'url(#gBump)' });
  const discR = svg('circle', { cx: DR, cy: PY, r: BR, fill: 'url(#gDent)' });
  big.appendChild(discL); big.appendChild(discR);
  tl.to(big, { opacity: 1, duration: 0.25 }, tGu + 0.05);
  ctx.sfx('whoosh', tGu - 0.1, { gain: 0.55 });
  const lobe = Lobe(L, { x: 540, y: 1060, size: 170 });
  gsap.set(lobe, { autoAlpha: 0 });
  lobe.idle(ctx);
  lobe.look(0, -0.8);
  fx.in(tl, lobe, cue('guess:brain') - 0.1, { from: 0.4 });
  lobe.squint(tl, cue('guess:guesses'), 0.6);
  lobe.lookTo(tl, cue('guess:shape') - 0.1, -0.8, -0.6);
  lobe.lookTo(tl, cue('guess:light') - 0.1, 0.8, -0.6);
  ctx.sfx('pop', cue('guess:brain') - 0.1, { gain: 0.4 });

  // ---------------------------------------------------------- phase 10: light from above
  const tAb = cue('above');
  const sunG = svg('g', {});
  const SX = 540, SY = 380;
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    sunG.appendChild(svg('line', { x1: SX + Math.cos(a) * 56, y1: SY + Math.sin(a) * 56, x2: SX + Math.cos(a) * 80, y2: SY + Math.sin(a) * 80, stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round' }));
  }
  sunG.appendChild(svg('circle', { cx: SX, cy: SY, r: 42, fill: C.sun }));
  over.appendChild(sunG);
  const rayL = svg('path', { d: `M${SX - 90} ${SY + 40} L${DL + 10} ${PY - BR - 30}`, fill: 'none', stroke: C.sun, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-dasharray': '4 22', opacity: 0 });
  const rayR = svg('path', { d: `M${SX + 90} ${SY + 40} L${DR - 10} ${PY - BR - 30}`, fill: 'none', stroke: C.sun, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-dasharray': '4 22', opacity: 0 });
  over.appendChild(rayL); over.appendChild(rayR);
  gsap.set(sunG, { opacity: 0, y: -160, svgOrigin: `${SX} ${SY}` });
  const tSun = cue('above:above') - 0.25;
  tl.to(sunG, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.4)' }, tSun);
  tl.to([rayL, rayR], { opacity: 0.9, duration: 0.3 }, tSun + 0.35);
  ctx.sfx('shimmer', tSun, { gain: 0.45 });
  lobe.lookTo(tl, cue('above:light') - 0.1, 0, -1);
  lobe.surprise(tl, cue('above:above'), 0.4);

  // ---------------------------------------------------------- phase 11/12: side views
  const GY = 1010;                     // ground line of the side views
  const hump = (x) => `M${x - 120} ${GY} C${x - 100} ${GY - 120} ${x + 100} ${GY - 120} ${x + 120} ${GY} Z`;
  const pit = (x) => `M${x - 120} ${GY} C${x - 100} ${GY + 120} ${x + 100} ${GY + 120} ${x + 120} ${GY} Z`;
  const sideL = svg('g', { opacity: 0 }, [
    svg('path', { d: hump(DL), fill: 'url(#gBump)' }),
    svg('line', { x1: DL - 190, y1: GY, x2: DL + 190, y2: GY, stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round' }),
  ]);
  const sideR = svg('g', { opacity: 0 }, [
    svg('path', { d: pit(DR), fill: 'url(#gDent)' }),
    svg('line', { x1: DR - 190, y1: GY, x2: DR + 190, y2: GY, stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round' }),
  ]);
  over.appendChild(sideL); over.appendChild(sideR);
  const lbL = label(L, 'BUMP', { x: DL, y: 1150, size: 60, color: C.sun, cls: 't-display' });
  const lbR = label(L, 'DENT', { x: DR, y: 1150, size: 60, color: C.sun, cls: 't-display' });
  const lbL2 = label(L, 'DENT', { x: DL, y: 1150, size: 60, color: C.coral, cls: 't-display' });
  const lbR2 = label(L, 'BUMP', { x: DR, y: 1150, size: 60, color: C.coral, cls: 't-display' });
  gsap.set([lbL, lbR, lbL2, lbR2], { autoAlpha: 0 });
  const tTp = cue('top');
  fx.out(tl, lobe, tTp - 0.2);
  tl.to(discL, { attr: { r: BR + 10 }, duration: 0.16, yoyo: true, repeat: 1 }, cue('top:bright') - 0.1);
  tl.fromTo(sideL, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, cue('top:bump') - 0.15);
  fx.in(tl, lbL, cue('top:bump') - 0.1);
  ctx.sfx('pop', cue('top:bump') - 0.1, { gain: 0.5, pitch: 1.1 });
  tl.to(discR, { attr: { r: BR + 10 }, duration: 0.16, yoyo: true, repeat: 1 }, cue('bottom:bright') - 0.1);
  tl.fromTo(sideR, { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, cue('bottom:dent') - 0.15);
  fx.in(tl, lbR, cue('bottom:dent') - 0.1);
  ctx.sfx('pop', cue('bottom:dent') - 0.1, { gain: 0.5, pitch: 0.9 });

  // ---------------------------------------------------------- phase 13: most light comes from overhead
  const k2 = kicker(L, 'SUN · SKY · CEILING LIGHTS', { y: 262 });
  gsap.set(k2, { autoAlpha: 0 });
  fx.in(tl, k2, cue('sky:light') - 0.1);
  tl.to(sunG, { scale: 1.18, duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('sky:overhead') - 0.1);
  ctx.sfx('ding', cue('sky:overhead') - 0.05, { gain: 0.5 });

  // ---------------------------------------------------------- phase 14: turn it over, every shape flips
  const tOv = cue('over:over') - 0.15;
  tl.to(discL, { rotation: 180, svgOrigin: `${DL} ${PY}`, duration: 0.6, ease: ctx.EASE.move }, tOv);
  tl.to(discR, { rotation: 180, svgOrigin: `${DR} ${PY}`, duration: 0.6, ease: ctx.EASE.move }, tOv + 0.08);
  ctx.sfx('swish', tOv, { gain: 0.55 });
  const tFp = cue('over:flips') - 0.15;
  tl.to(sideL, { scaleY: -1, svgOrigin: `${DL} ${GY}`, duration: 0.4, ease: ctx.EASE.move }, tFp);
  tl.to(sideR, { scaleY: -1, svgOrigin: `${DR} ${GY}`, duration: 0.4, ease: ctx.EASE.move }, tFp);
  fx.out(tl, lbL, tFp); fx.out(tl, lbR, tFp);
  fx.in(tl, lbL2, tFp + 0.2); fx.in(tl, lbR2, tFp + 0.2);
  ctx.sfx('thud', cue('over:flips') - 0.05, { gain: 0.8 });

  // ---------------------------------------------------------- phase 15: the line
  const tLn = cue('line');
  for (const n of [pan, k2, lbL2, lbR2]) fx.out(tl, n, tLn - 0.22);
  tl.to([big, sideL, sideR, sunG, rayL, rayR], { opacity: 0, duration: 0.2 }, tLn - 0.22);
  tl.fromTo(lobe, { autoAlpha: 0, x: 540, y: 580, scale: 1.0 }, { autoAlpha: 1, scale: 1.7, y: 560, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, tLn - 0.2);
  lobe.lookTo(tl, tLn, 0, 0.7, 0.3);
  ctx.sfx('swish', tLn - 0.2, { gain: 0.6 });
  const hL1 = headline(L, 'NOTHING POPS\n~OUT.~', { y: 830, size: 104 });
  const hL2 = headline(L, 'YOUR BRAIN PAINTED\nTHE _DEPTH._', { y: 1080, size: 98 });
  gsap.set([hL1, hL2], { autoAlpha: 0 });
  fx.words(tl, hL1, tLn, { stagger: 0.08 });
  fx.words(tl, hL2, cue('line:your') - 0.08, { stagger: 0.09 });
  ctx.sfx('thud', cue('line:depth') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('line:depth') + 0.3);

  // ---------------------------------------------------------- loop back to frame 0
  const tLoop = cue('loop');
  for (const n of [hL1, hL2, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.set(stim, { y: 960, scale: 0.6, rotation: 0 }, tLoop - 0.05);
  tl.to(stim, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tLoop);
  tl.fromTo(h0, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, y: 262, duration: 0.35, immediateRender: false }, tLoop + 0.2);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
}
