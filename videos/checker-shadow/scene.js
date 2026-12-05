// Checker shadow illusion (Adelson 1995; lightness constancy). Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1300):
//  1 hook    frame 0: "WHICH SQUARE IS DARKER?" + a flat checkerboard (diamond view), a blue cylinder
//            and its soft shadow; square A (dark, in the light) and B (light, in the shadow) lettered.
//            Rings on A, then B. Captions quiet.
//  2 ask     guess hold, a thin progress bar under the board (captions off: the headline asks).
//  3 most    headline "MOST PEOPLE SAY A" (captions off).
//  4 strip   a strip of A's exact gray grows out of A ...
//  5 reach   ... and reaches B.
//  6 alone   the board, shadow and cylinder fade: A, strip, B remain, one flat gray shape.
//  7 same    headline "SAME GRAY." + the same hex code next to both (captions off).
//  8 name    board back, shrinks to the top; kicker + "CHECKER SHADOW ILLUSION" + chip (Adelson, MIT, 1995).
//  9 light   Lobe = your brain; tile 1: the gray that reaches your eye.
// 10 minus   "−" shadow tile.
// 11 under   "=" light tile: what you see; chip (Gilchrist et al. 1999, theory).
// 12 paper   panel: paper in sunlight / paper by a lamp, both "WHITE"; chip (Kingdom 2011, review).
// 13 edit    Lobe top; "YOU DON'T SEE LIGHT. / YOU SEE SURFACES." (captions off).
// 14 loop    back to frame 0.
import { background, headline, label, kicker, chip, fx, canvas, Lobe, place, C, el, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'WHICH ONE IS\n*DARKER*?' };
export const captionPos = { y: 1300, yQuiet: 1285 };

// ------------------------------------------------------------ board geometry (screen px)
const N = 5, W2 = 92, H2 = 55, OX = 540, OY = 515;       // diamond: top vertex at (OX, OY)
const P = (u, v) => [OX + (u - v) * W2, OY + (u + v) * H2];
const LIGHT = '#C8C8C8', DARK = '#787878', SAME = '#787878';   // A and B are both SAME (= DARK)
const SHADE = 0.4;                                        // shadow core: black at 40 % (200 * 0.6 = 120 = 0x78)
const A_CELL = [0, 1], B_CELL = [3, 3], CYL_CELL = [3, 1];
const VB = { x: 60, y: 440, w: 960, h: 700 };             // board svg viewBox (screen coordinates)
const BCX = VB.x + VB.w / 2, BCY = VB.y + VB.h / 2;       // = (540, 790)
const SIDE = 30;

function board(parent) {
  const s = svg('svg', { width: VB.w, height: VB.h, viewBox: `${VB.x} ${VB.y} ${VB.w} ${VB.h}` });
  s.style.overflow = 'visible';
  s.appendChild(svg('defs', {}, [
    svg('radialGradient', { id: 'cs-shadow' }, [
      svg('stop', { offset: '0%', 'stop-color': '#000', 'stop-opacity': SHADE }),
      svg('stop', { offset: '58%', 'stop-color': '#000', 'stop-opacity': SHADE }),
      svg('stop', { offset: '74%', 'stop-color': '#000', 'stop-opacity': SHADE * 0.72 }),
      svg('stop', { offset: '88%', 'stop-color': '#000', 'stop-opacity': SHADE * 0.3 }),
      svg('stop', { offset: '100%', 'stop-color': '#000', 'stop-opacity': 0 }),
    ]),
    svg('clipPath', { id: 'cs-clip' }, [svg('rect', { x: 0, y: 0, width: N, height: N })]),
    svg('linearGradient', { id: 'cs-cyl', x1: 0, x2: 1, y1: 0, y2: 0 }, [
      svg('stop', { offset: '0%', 'stop-color': '#2E3DB8' }),
      svg('stop', { offset: '55%', 'stop-color': '#5468FF' }),
      svg('stop', { offset: '100%', 'stop-color': '#8C9AFF' }),
    ]),
    svg('radialGradient', { id: 'cs-halo' }, [
      svg('stop', { offset: '70%', 'stop-color': '#5468FF', 'stop-opacity': 0.22 }),
      svg('stop', { offset: '100%', 'stop-color': '#5468FF', 'stop-opacity': 0 }),
    ]),
  ]));
  // soft halo behind the board, part of "the board" (fades with it)
  const rest = svg('g');
  rest.appendChild(svg('ellipse', { cx: OX, cy: OY + N * H2, rx: N * W2 + 90, ry: N * H2 + 90, fill: 'url(#cs-halo)' }));
  // side faces (thickness)
  const [l, b, r] = [P(0, N), P(N, N), P(N, 0)];
  rest.appendChild(svg('path', { d: `M${l[0]} ${l[1]}L${b[0]} ${b[1]}L${b[0]} ${b[1] + SIDE}L${l[0]} ${l[1] + SIDE}Z`, fill: '#3C3C3C' }));
  rest.appendChild(svg('path', { d: `M${b[0]} ${b[1]}L${r[0]} ${r[1]}L${r[0]} ${r[1] + SIDE}L${b[0]} ${b[1] + SIDE}Z`, fill: '#5A5A5A' }));
  // the squares + shadow, drawn in board units through an affine matrix
  const M = `matrix(${W2} ${H2} ${-W2} ${H2} ${OX} ${OY})`;
  const cells = svg('g', { transform: M });
  cells.appendChild(svg('rect', { x: 0, y: 0, width: N, height: N, fill: '#A0A0A0' }));
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    cells.appendChild(svg('rect', { x: i, y: j, width: 1, height: 1, fill: (i + j) % 2 ? DARK : LIGHT }));
  }
  cells.appendChild(svg('g', { 'clip-path': 'url(#cs-clip)' }, [
    svg('ellipse', { cx: 3.5, cy: 3.3, rx: 1.9, ry: 2.2, fill: 'url(#cs-shadow)' }),
  ]));
  rest.appendChild(cells);
  // cylinder standing on its square, light from the back right
  const [cx, cy] = P(CYL_CELL[0] + 0.5, CYL_CELL[1] + 0.5);
  const RX = 76, RY = 46, HT = 255;
  const cyl = svg('g');
  cyl.appendChild(svg('path', { d: `M${cx - RX} ${cy - HT}L${cx - RX} ${cy}A${RX} ${RY} 0 0 0 ${cx + RX} ${cy}L${cx + RX} ${cy - HT}Z`, fill: 'url(#cs-cyl)' }));
  cyl.appendChild(svg('ellipse', { cx, cy: cy - HT, rx: RX, ry: RY, fill: '#A9B3FF' }));
  rest.appendChild(cyl);
  s.appendChild(rest);
  // A and B: drawn explicitly with the one same fill, on top of the board
  const ab = svg('g', { transform: M });
  const sq = ([i, j]) => svg('rect', { x: i, y: j, width: 1, height: 1, fill: SAME });
  const aSq = sq(A_CELL), bSq = sq(B_CELL);
  ab.append(aSq, bSq);
  s.appendChild(ab);
  // the strip (screen space), from A's centre towards B's centre
  const A = P(A_CELL[0] + 0.5, A_CELL[1] + 0.5), B = P(B_CELL[0] + 0.5, B_CELL[1] + 0.5);
  const len = Math.hypot(B[0] - A[0], B[1] - A[1]);
  const ang = Math.atan2(B[1] - A[1], B[0] - A[0]) * 180 / Math.PI - 90;
  const strip = svg('rect', { x: -26, y: 0, width: 52, height: 0, rx: 6, fill: SAME });
  s.appendChild(svg('g', { transform: `translate(${A[0]} ${A[1]}) rotate(${ang.toFixed(3)})` }, [strip]));
  // letters
  const letter = ([x, y], t) => svg('text', { x, y: y + 22, 'text-anchor': 'middle', 'font-family': 'Bricolage', 'font-weight': 800, 'font-size': 66, fill: C.paper, stroke: '#04060F', 'stroke-width': 10, 'paint-order': 'stroke', 'stroke-linejoin': 'round' }, []);
  const la = letter(A, 'A'), lb = letter(B, 'B');
  la.textContent = 'A'; lb.textContent = 'B';
  s.append(la, lb);
  parent.appendChild(s); place(s, BCX, BCY);
  Object.assign(s, { rest, strip, len, A, B, aSq, bSq });
  return s;
}

// a flat swatch tile for the "eye − shadow = surface" line
function tile(parent, x, y, fill, size = 190) {
  const n = el('div', '', { width: size + 'px', height: size + 'px', background: fill, borderRadius: '26px' });
  parent.appendChild(n); place(n, x, y); return n;
}

function pulseRing(svgRoot, x, y, color = C.sun) {
  const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: color, 'stroke-width': 8, opacity: 0 });
  svgRoot.appendChild(c); return c;
}
function ringPulse(tl, c, at, { r1 = 92, r2 = 150, dur = 0.6 } = {}) {
  tl.fromTo(c, { attr: { r: r1 }, opacity: 0.95 }, { attr: { r: r2 }, opacity: 0, duration: dur, ease: 'power2.out', immediateRender: false }, at);
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: frame 0
  const bd = board(L);
  const h1 = headline(L, 'WHICH SQUARE IS *DARKER*?', { y: 262, size: 86 });
  // screen positions of A and B while the board is at rest (svg viewBox = screen px)
  const rA = pulseRing(over, bd.A[0], bd.A[1]), rB = pulseRing(over, bd.B[0], bd.B[1]);
  ringPulse(tl, rA, cue('hook:A') - 0.05);
  ringPulse(tl, rB, cue('hook:B') - 0.05);
  ctx.sfx('pop', cue('hook:A') - 0.05, { gain: 0.6 });
  ctx.sfx('pop', cue('hook:B') - 0.05, { gain: 0.6, pitch: 3 });

  // guess: thin progress bar under the board
  const barW = 320;
  const track = el('div', '', { width: barW + 'px', height: '10px', borderRadius: '5px', background: 'rgba(244,241,234,.14)' });
  const fill = el('div', 'abs', { left: 0, top: 0, width: barW + 'px', height: '10px', borderRadius: '5px', background: C.paper, transformOrigin: '0 50%', opacity: 0.6 });
  track.appendChild(fill); L.appendChild(track); place(track, 540, 1185);
  gsap.set(track, { autoAlpha: 0 });
  const tG0 = cue('ask:darker'), tG1 = cue('most');
  ctx.onFrame((t) => { fill.style.transform = `scaleX(${clamp((t - tG0) / (tG1 - tG0)).toFixed(4)})`; });
  fx.fadeIn(tl, track, tG0 - 0.1, 0.2);
  fx.fadeOut(tl, track, tG1 - 0.1, 0.2);
  ctx.sfx('rise', tG1 - 1.6, { gain: 0.5 });

  // most people say A
  const h2 = headline(L, 'MOST PEOPLE SAY *A*', { y: 262, size: 92 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.out(tl, h1, cue('most') - 0.15);
  fx.words(tl, h2, cue('most') - 0.05, { stagger: 0.08 });
  ringPulse(tl, rA, cue('most:A') - 0.05);
  ctx.sfx('thud', cue('most:A') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 2: the strip
  fx.out(tl, h2, cue('strip') - 0.15);
  const tS = cue('strip:strip') - 0.1;
  tl.fromTo(bd.strip, { attr: { height: 0 } }, { attr: { height: 92 }, duration: 0.45, ease: 'back.out(1.6)', immediateRender: false }, tS);
  ctx.sfx('pop', tS, { gain: 0.7 });
  const tagA = label(L, "A's gray", { x: bd.A[0] - 200, y: bd.A[1] - 70, size: 46, color: C.sun, cls: 't-display' });
  fx.in(tl, tagA, cue('strip:exact') - 0.1);
  const tR = cue('reach:Slide') - 0.05;
  tl.to(bd.strip, { attr: { height: bd.len }, duration: 0.9, ease: 'power3.inOut' }, tR);
  ctx.sfx('swish', tR, { gain: 0.6 });
  ctx.sfx('ding', tR + 0.9, { gain: 0.7 });
  ringPulse(tl, rB, tR + 0.9);
  fx.out(tl, tagA, cue('alone') - 0.15);

  // the board goes away: A, strip and B remain
  const tAl = cue('alone:board') - 0.1;
  tl.to(bd.rest, { autoAlpha: 0, duration: 0.6, ease: 'power2.inOut' }, tAl);
  ctx.sfx('whoosh', tAl, { gain: 0.6 });

  // same gray
  const h3 = headline(L, 'SAME *GRAY.*', { y: 262, size: 110 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.words(tl, h3, cue('same') - 0.1, { stagger: 0.1 });
  ctx.sfx('thud', cue('same') - 0.05, { gain: 0.8 });
  const hexA = label(L, SAME.toUpperCase(), { x: bd.A[0] - 215, y: bd.A[1], size: 42, color: C.cyan, cls: 't-mono' });
  const hexB = label(L, SAME.toUpperCase(), { x: bd.B[0] + 225, y: bd.B[1], size: 42, color: C.cyan, cls: 't-mono' });
  fx.in(tl, hexA, cue('same:Pixel') - 0.1);
  fx.in(tl, hexB, cue('same:pixel#2') - 0.1);
  ctx.sfx('tick', cue('same:Pixel') - 0.1, { gain: 0.6 });
  ctx.sfx('tick', cue('same:pixel#2') - 0.1, { gain: 0.6, pitch: 3 });

  // ---------------------------------------------------------- phase 3: the name
  const tName = cue('name');
  for (const n of [h3, hexA, hexB]) fx.out(tl, n, tName - 0.25);
  tl.to(bd.strip, { autoAlpha: 0, duration: 0.25 }, tName - 0.25);
  tl.to(bd.rest, { autoAlpha: 1, duration: 0.35, ease: 'power2.out' }, tName - 0.2);
  tl.to(bd, { scale: 0.62, y: 560, duration: 0.65, ease: ctx.EASE.move }, tName - 0.15);
  ctx.sfx('whoosh', tName - 0.15, { gain: 0.6 });
  const k1 = kicker(L, 'IT HAS A NAME', { y: 846 });
  const h4 = headline(L, 'CHECKER SHADOW\n*ILLUSION*', { y: 982, size: 116 });
  const c1 = chip(L, 'E. H. Adelson · MIT · 1995', { y: 1172 });
  fx.in(tl, k1, cue('name:checker') - 0.3);
  fx.words(tl, h4, cue('name:checker') - 0.1, { stagger: 0.14 });
  fx.in(tl, c1, cue('name:Adelson') - 0.3);
  ctx.sfx('thud', cue('name:illusion') - 0.05, { gain: 0.6 });
  ctx.sfx('tick', cue('name:Adelson') - 0.3, { gain: 0.8 });

  // ---------------------------------------------------------- phase 4: eye − shadow = surface
  const tL = cue('light');
  for (const n of [k1, h4, c1, bd]) fx.out(tl, n, tL - 0.25);
  ctx.sfx('swish', tL - 0.2, { gain: 0.6 });
  const k2 = kicker(L, 'WHAT YOUR BRAIN DOES', { y: 400 });
  const TY = 640;
  const t1 = tile(L, 200, TY, SAME), t2 = tile(L, 540, TY, 'linear-gradient(135deg, #0B0B0B 0%, #2C2C2C 100%)'), t3 = tile(L, 880, TY, LIGHT);
  t2.style.boxShadow = 'inset 0 0 0 4px rgba(244,241,234,.18)';
  const op1 = headline(L, '−', { x: 370, y: TY, size: 110, color: C.coral });
  const op2 = headline(L, '=', { x: 710, y: TY, size: 110, color: C.coral });
  const l1 = label(L, 'hits your eye', { x: 200, y: TY + 140, size: 40, color: C.paper });
  const l2 = label(L, 'shadow', { x: 540, y: TY + 140, size: 40, color: C.paper });
  const l3 = label(L, 'you see', { x: 880, y: TY + 140, size: 40, color: C.sun });
  const lobe = Lobe(L, { x: 540, y: 990, size: 230 });
  lobe.idle(ctx);
  fx.in(tl, k2, tL - 0.05);
  fx.in(tl, lobe, tL + 0.05, { from: 0.4 });
  ctx.sfx('pop', tL + 0.05, { gain: 0.6, pitch: 4 });
  lobe.look(0, -0.6);
  fx.in(tl, t1, cue('light:light') - 0.1); fx.in(tl, l1, cue('light:light') + 0.05);
  ctx.sfx('pop', cue('light:light') - 0.1, { gain: 0.7 });
  lobe.lookTo(tl, cue('light:light'), -0.9, -0.7, 0.3);
  fx.in(tl, op1, cue('minus:spots') - 0.1);
  fx.in(tl, t2, cue('minus:shadow') - 0.1); fx.in(tl, l2, cue('minus:shadow') + 0.05);
  ctx.sfx('pop', cue('minus:shadow') - 0.1, { gain: 0.7, pitch: -2 });
  lobe.lookTo(tl, cue('minus:shadow'), 0, -0.9, 0.3);
  lobe.squint(tl, cue('minus:out'), 0.5);
  fx.in(tl, op2, cue('under:must') - 0.1);
  fx.in(tl, t3, cue('under:light') - 0.1); fx.in(tl, l3, cue('under:light') + 0.05);
  ctx.sfx('ding', cue('under:light') - 0.1, { gain: 0.7 });
  lobe.lookTo(tl, cue('under:light'), 0.9, -0.7, 0.3);
  const c2 = chip(L, 'Gilchrist et al. · Psychological Review · 1999', { y: 1172, tag: 'THEORY' });
  fx.in(tl, c2, cue('under:underneath') - 0.1);
  ctx.sfx('tick', cue('under:underneath') - 0.1, { gain: 0.8 });
  fx.pulse(tl, t3, cue('under:see') - 0.1);
  lobe.blink(tl, cue('under:see') + 0.1);

  // ---------------------------------------------------------- phase 5: paper in any light
  const tP = cue('paper');
  for (const n of [k2, t1, t2, t3, op1, op2, l1, l2, l3, c2]) fx.out(tl, n, tP - 0.25);
  tl.to(lobe, { x: 190, y: 1030, scale: 0.7, duration: 0.55, ease: ctx.EASE.move }, tP - 0.2);
  ctx.sfx('whoosh', tP - 0.2, { gain: 0.6 });
  const PW = 430, PH = 540, PY = 690;
  const sun = el('div', '', { width: PW + 'px', height: PH + 'px', borderRadius: '36px 0 0 36px', background: 'linear-gradient(180deg, #3A4486 0%, #2A3268 100%)' });
  const lamp = el('div', '', { width: PW + 'px', height: PH + 'px', borderRadius: '0 36px 36px 0', background: 'linear-gradient(180deg, #121733 0%, #0B0F24 100%)' });
  L.append(sun, lamp); place(sun, 540 - PW / 2, PY); place(lamp, 540 + PW / 2, PY);
  // sun disc and a lamp, flat icons
  const icons = svg('svg', { width: 1080, height: 1920, viewBox: '0 0 1080 1920' });
  icons.style.overflow = 'visible';
  const sunG = svg('g', {}, [svg('circle', { cx: 210, cy: 500, r: 46, fill: C.sun })]);
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; sunG.appendChild(svg('line', { x1: 210 + Math.cos(a) * 62, y1: 500 + Math.sin(a) * 62, x2: 210 + Math.cos(a) * 82, y2: 500 + Math.sin(a) * 82, stroke: C.sun, 'stroke-width': 9, 'stroke-linecap': 'round' })); }
  const lampG = svg('g', {}, [
    svg('path', { d: 'M820 452 L900 452 L930 520 L790 520 Z', fill: '#C9A13A' }),
    svg('rect', { x: 855, y: 520, width: 10, height: 18, fill: '#6B6F8E' }),
    svg('ellipse', { cx: 860, cy: 530, rx: 20, ry: 10, fill: '#FFE9A8', opacity: 0.8 }),
  ]);
  icons.append(sunG, lampG); L.appendChild(icons); place(icons, 540, 960);
  const paperA = el('div', '', { width: '230px', height: '290px', borderRadius: '10px', background: C.paper });
  const paperB = el('div', '', { width: '230px', height: '290px', borderRadius: '10px', background: '#77746E' });
  L.append(paperA, paperB); place(paperA, 540 - PW / 2, PY + 50); place(paperB, 540 + PW / 2, PY + 50);
  const wA = label(L, 'WHITE', { x: 540 - PW / 2, y: PY + 50, size: 48, color: C.ink, cls: 't-display' });
  const wB = label(L, 'WHITE', { x: 540 + PW / 2, y: PY + 50, size: 48, color: C.ink, cls: 't-display' });
  const sA = label(L, 'sunlight', { x: 540 - PW / 2 + 40, y: PY - 210, size: 40, color: C.paper });
  const sB = label(L, 'a lamp', { x: 540 + PW / 2 - 50, y: PY - 210, size: 40, color: C.mute });
  const c3 = chip(L, 'Kingdom · Vision Research · 2011', { y: 1172, tag: 'REVIEW' });
  const paperSet = [sun, lamp, icons, paperA, paperB, wA, wB, sA, sB];
  fx.in(tl, sun, tP); fx.in(tl, lamp, tP + 0.06);
  fx.in(tl, icons, tP + 0.12, { from: 0.9 });
  fx.in(tl, paperA, cue('paper:paper') - 0.1);
  fx.in(tl, paperB, cue('paper:paper') + 0.05);
  ctx.sfx('pop', cue('paper:paper') - 0.1, { gain: 0.6 });
  fx.in(tl, wA, cue('paper:white#2') - 0.1); fx.in(tl, wB, cue('paper:white#2') + 0.05);
  ctx.sfx('thud', cue('paper:white#2') - 0.05, { gain: 0.6 });
  fx.in(tl, sA, cue('paper:sunlight') - 0.1); fx.in(tl, sB, cue('paper:lamp') - 0.1);
  fx.in(tl, c3, cue('paper:sunlight') - 0.1);
  ctx.sfx('tick', cue('paper:sunlight') - 0.1, { gain: 0.8 });
  lobe.lookTo(tl, tP + 0.2, 0.6, -0.8, 0.3);
  lobe.lookTo(tl, cue('paper:lamp') - 0.1, 1, -0.5, 0.3);

  // ---------------------------------------------------------- phase 6: the line
  const tE = cue('edit');
  for (const n of [...paperSet, c3]) fx.out(tl, n, tE - 0.25);
  tl.to(lobe, { x: 540, y: 520, scale: 1.05, duration: 0.55, ease: ctx.EASE.move }, tE - 0.2);
  lobe.lookTo(tl, tE, 0, 0.7, 0.3);
  ctx.sfx('swish', tE - 0.2, { gain: 0.6 });
  const h5 = headline(L, "YOU DON'T\nSEE LIGHT.", { y: 800, size: 108, color: C.mute });
  const h6 = headline(L, 'YOU SEE\n*SURFACES.*', { y: 1062, size: 124 });
  fx.words(tl, h5, tE, { stagger: 0.09 });
  fx.words(tl, h6, cue('edit:You#2') - 0.08, { stagger: 0.1 });
  ctx.sfx('thud', cue('edit:surfaces') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('edit:surfaces') + 0.3);

  // ---------------------------------------------------------- loop back to frame 0
  const tLoop = cue('loop');
  for (const n of [h5, h6, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.set(bd, { x: BCX, y: BCY, scale: 0.6 }, tLoop - 0.05);
  tl.to(bd, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tLoop);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 262, duration: 0.3 }, tLoop + 0.2);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
  void END;
}
