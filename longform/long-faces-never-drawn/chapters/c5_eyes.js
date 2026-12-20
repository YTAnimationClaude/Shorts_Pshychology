// Chapter 5: eyes that follow you: the pizza looking straight out (w5), the pizza looking aside (w6), why (a flat
// picture is only squeezed), portraits, the Mona Lisa as a myth-check (24 people, about 15 degrees right; the effect
// within about 5 degrees). The fifth hidden face: an oven behind the pizza.
import { C, el, svg } from '/engine/js/core.js';
import { background, label, keyPhrase, headline, fx, Lobe, figure, svgLayer, arrow, tag } from '/engine/js/kit.js';
import { thing, hidden } from './lib/common.js';
import { noMouth } from './lib/common.js';

export const OVEN = { x: 1480, y: 560, s: 1.1 };

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const back = ctx.layer('back', 8), world = ctx.layer('world', 10), stim = ctx.layer('stim', 30), ui = ctx.layer('ui', 40);
  for (const l of [back, world, stim, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const sv = svgLayer(ui);

  // ---------------------------------------------------------------- e1 / e2 / w5 / e3: the pizza looking straight out
  const tg = tag(ui, 'Test: eyes that follow'); fx.fadeIn(tl, tg, 0.2, 0.3); fx.fadeOut(tl, tg, cue('e6') - 0.2, 0.25);
  const oven = hidden(back, 'oven', OVEN.x, OVEN.y, OVEN.s, 0.55); fx.fadeIn(tl, oven, 0.1, 0.4);
  const pz = thing(stim, 'pizza', 720, 540, 560); fx.in(tl, pz, 0.35);
  const lOl = label(ui, 'OLIVE SLICES', { x: 720, y: 150, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, lOl, cue('e1:olive') - 0.1);
  const lPe = label(ui, 'A PEPPER', { x: 720, y: 950, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, lPe, cue('e1:pepper') - 0.1);
  fx.out(tl, lOl, cue('e1:Look') - 0.1); fx.out(tl, lPe, cue('e1:Look') - 0.1);
  const kpL = keyPhrase(ui, "It's *looking* at you", { x: 720, y: 950, size: 76 }); fx.in(tl, kpL, cue('e1:looking') - 0.15); fx.out(tl, kpL, cue('e2') - 0.1);
  const aL = label(ui, '\u2190 LEAN LEFT', { x: 260, y: 150, size: 56, color: C.sun, cls: 't-display' }), aR = label(ui, 'LEAN RIGHT \u2192', { x: 1180, y: 150, size: 56, color: C.sun, cls: 't-display' });
  fx.in(tl, aL, cue('e2:left') - 0.15); fx.in(tl, aR, cue('e2:right') - 0.15);
  const lTilt = label(ui, 'OR TILT YOUR PHONE', { x: 720, y: 950, size: 52, color: C.paper, cls: 't-mono' }); fx.in(tl, lTilt, cue('e2:tilt') - 0.1);
  for (const n of [aL, aR, lTilt]) fx.out(tl, n, ctx.beat('w5').e - 0.1);
  const kpF = keyPhrase(ui, 'It *followed* you', { x: 720, y: 950, size: 80 }); fx.in(tl, kpF, cue('e3:followed') - 0.15); fx.out(tl, kpF, cue('e4') - 0.1);

  // ---------------------------------------------------------------- e4 / w6 / e5: the pizza looking aside
  const pz2 = thing(stim, 'pizza', 720, 540, 560, { look: 1 }); gsap.set(pz2, { autoAlpha: 0 });
  tl.to(pz, { autoAlpha: 0, duration: 0.25 }, cue('e4:one') - 0.1); tl.to(pz2, { autoAlpha: 1, duration: 0.25 }, cue('e4:one') - 0.1);
  const lSide = label(ui, 'HOLES TO ONE SIDE', { x: 720, y: 150, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, lSide, cue('e4:holes') - 0.1);
  const lMove = label(ui, 'MOVE AGAIN', { x: 720, y: 950, size: 60, color: C.sun, cls: 't-display' }); fx.in(tl, lMove, cue('e4:Move') - 0.1);
  for (const n of [lSide, lMove]) fx.out(tl, n, ctx.beat('w6').e - 0.1);
  const kpN = keyPhrase(ui, 'Never *meets* you', { x: 720, y: 950, size: 80 }); fx.in(tl, kpN, cue('e5:never') - 0.15);
  tl.to(oven, { autoAlpha: 0, duration: 0.4 }, cue('e6') - 0.2); fx.out(tl, kpN, cue('e6') - 0.1);

  // ---------------------------------------------------------------- e6: why: a flat picture is only squeezed
  const E6 = cue('e6');
  tl.to(pz2, { autoAlpha: 0, duration: 0.25 }, E6 - 0.1);
  const pzA = thing(stim, 'pizza', 960, 420, 440); fx.in(tl, pzA, E6 + 0.1);
  tl.to(pzA, { scaleX: 0.5, duration: 0.8, ease: 'power2.inOut' }, cue('e6:squeezed') - 0.5);
  tl.to(pzA, { scaleX: 1, duration: 0.6, ease: 'power2.inOut' }, cue('e6:straight') - 0.5);
  const lFlat = label(ui, "A FLAT PICTURE DOESN'T TURN", { x: 960, y: 120, size: 56, color: C.cyan, cls: 't-mono' }); fx.in(tl, lFlat, cue('e6:flat') - 0.1);
  fx.out(tl, lFlat, cue('e6:squeezed') - 0.6);
  const lSq = label(ui, 'SEEN FROM THE SIDE: SQUEEZED', { x: 960, y: 120, size: 56, color: C.cyan, cls: 't-mono' }); fx.in(tl, lSq, cue('e6:squeezed') - 0.3); fx.out(tl, lSq, cue('e6:straight') - 0.3);
  // three viewers, a sun arrow to each
  const vx = [460, 960, 1460], viewers = vx.map((x) => figure(world, { x, y: 850, size: 170, color: '#C9C2B4' }));
  viewers.forEach((v, i) => fx.in(tl, v, cue('e6:straight') - 0.3 + i * 0.1));
  const arrs = vx.map((x, i) => { const a = arrow(sv, 960 + (x - 960) * 0.25, 640, x, 760, { color: C.sun, width: 9, bend: 0 }); gsap.set(a, { autoAlpha: 0 }); tl.to(a, { autoAlpha: 1, duration: 0.2 }, cue('e6:anywhere') - 0.4 + i * 0.12); return a; });
  const lAny = label(ui, 'AT YOU, FROM ANYWHERE', { x: 960, y: 120, size: 60, color: C.sun, cls: 't-display' }); fx.in(tl, lAny, cue('e6:anywhere') - 0.2);
  for (const n of [lAny, ...arrs]) fx.out(tl, n, cue('e6:Painters') - 0.2);
  tl.to(pzA, { autoAlpha: 0, duration: 0.25 }, cue('e6:Painters') - 0.2);
  // a portrait (an empty frame with a face-less pawn)
  const frame = el('div', 'abs', { left: '810px', top: '200px', width: '300px', height: '380px', background: '#3B467A', border: '22px solid #B88A3E', borderRadius: '8px', boxShadow: '0 30px 60px rgba(2,4,14,.45)' }); world.appendChild(frame);
  const sitter = figure(world, { x: 960, y: 470, size: 240, color: '#C9C2B4' });
  fx.in(tl, frame, cue('e6:portrait') - 0.3); fx.in(tl, sitter, cue('e6:portrait') - 0.2);
  const lPort = label(ui, 'LOOKING STRAIGHT OUT', { x: 960, y: 120, size: 56, color: C.cyan, cls: 't-mono' }); fx.in(tl, lPort, cue('e6:straight#3') - 0.1);
  const arrs2 = vx.map((x, i) => { const a = arrow(sv, 960 + (x - 960) * 0.25, 640, x, 760, { color: C.sun, width: 9, bend: 0 }); gsap.set(a, { autoAlpha: 0 }); tl.to(a, { autoAlpha: 1, duration: 0.2 }, cue('e6:every') - 0.2 + i * 0.12); return a; });
  for (const n of [frame, sitter, lPort, ...arrs2, ...viewers]) fx.out(tl, n, cue('e7') - 0.1);

  // ---------------------------------------------------------------- e7: the Mona Lisa effect, 24 people, about 15 degrees right
  const E7 = cue('e7');
  const hd = headline(ui, 'THE *MONA* *LISA* EFFECT', { x: 960, y: 140, size: 110 }); fx.words(tl, hd, cue('e7:Mona') - 0.3);
  fx.out(tl, hd, cue('e7:Two') - 0.2);
  const pp = Array.from({ length: 24 }, (_, i) => { const n = figure(world, { x: 560 + (i % 8) * 115, y: 430 + Math.floor(i / 8) * 150, size: 100, color: '#C9C2B4' }); fx.in(tl, n, cue('e7:Twenty-four') - 0.3 + i * 0.02, { dur: 0.25 }); return n; });
  const l24 = label(ui, '24 PEOPLE', { x: 960, y: 140, size: 80, color: C.sun, cls: 't-display' }); fx.in(tl, l24, cue('e7:Twenty-four') - 0.1);
  for (const n of [...pp, l24]) fx.out(tl, n, cue('e7:average') - 0.4);
  // top-down: the painting at the top, the viewer at the bottom
  const PX = 960, PY = 250, VY = 820, D = VY - PY;
  const paint = el('div', 'abs', { left: PX - 170 + 'px', top: PY - 22 + 'px', width: '340px', height: '44px', background: '#B88A3E', borderRadius: '8px' }); world.appendChild(paint);
  const lPaint = label(ui, 'MONA LISA', { x: PX, y: PY - 70, size: 48, color: C.paper, cls: 't-mono' });
  const you = figure(world, { x: PX, y: VY + 40, size: 150, color: '#C9C2B4' });
  const lYou = label(ui, 'YOU', { x: PX, y: VY + 150, size: 48, color: C.cyan, cls: 't-mono' });
  for (const n of [paint, lPaint, you, lYou]) fx.in(tl, n, cue('e7:average') - 0.3);
  const dx15 = D * Math.tan(15 * Math.PI / 180), dx5 = D * Math.tan(5 * Math.PI / 180);
  const gaze = arrow(sv, PX, PY + 30, PX + dx15, VY - 30, { color: C.coral, width: 10, bend: 0 }); gsap.set(gaze, { autoAlpha: 0 });
  tl.to(gaze, { autoAlpha: 1, duration: 0.25 }, cue('e7:fifteen') - 0.2);
  const l15 = label(ui, 'ABOUT 15\u00b0 TO THE RIGHT', { x: PX + dx15 + 330, y: 560, size: 52, color: C.coral, cls: 't-display' }); fx.in(tl, l15, cue('e7:fifteen') - 0.1);
  const lPast = keyPhrase(ui, 'Past *you*', { x: 520, y: 560, size: 80 }); fx.in(tl, lPast, cue('e7:Past') - 0.15); fx.out(tl, lPast, cue('e8') - 0.1);

  // ---------------------------------------------------------------- e8: the effect is real within about 5 degrees
  const cone = svg('path', { d: `M${PX} ${PY + 26} L${PX - dx5} ${VY - 20} L${PX + dx5} ${VY - 20} Z`, fill: C.sun, opacity: 0 }); sv.insertBefore(cone, sv.firstChild);
  tl.to(cone, { opacity: 0.55, duration: 0.3 }, cue('e8:five') - 0.3);
  const l5 = label(ui, 'WITHIN ABOUT 5\u00b0', { x: PX - dx5 - 280, y: 560, size: 52, color: C.sun, cls: 't-display' }); fx.in(tl, l5, cue('e8:five') - 0.1);
  const kpR = keyPhrase(ui, 'The effect is *real*', { x: 520, y: 740, size: 64 });
  fx.in(tl, kpR, cue('e8:real') - 0.15); fx.out(tl, kpR, cue('e8:painting') - 0.5);
  const kpW = keyPhrase(ui, 'Not the *Mona* *Lisa*', { x: 520, y: 740, size: 64 });
  fx.in(tl, kpW, cue('e8:painting') - 0.15);
  for (const n of [paint, lPaint, you, lYou, gaze, l15, cone, l5, kpW]) fx.out(tl, n, cue('e9') - 0.1);

  // ---------------------------------------------------------------- e9: one last count
  const lobe = noMouth(Lobe(world, { x: 960, y: 520, size: 320 })); lobe.idle(ctx); fx.in(tl, lobe, cue('e9') + 0.05);
  const kp9 = keyPhrase(ui, 'One last *count*', { x: 960, y: 880, size: 84 }); fx.in(tl, kp9, cue('e9:count') - 0.15);
  lobe.lookTo(tl, cue('e9:Yours') - 0.1, 0, 0.2); lobe.blink(tl, cue('e9:Yours') + 0.2);
}
