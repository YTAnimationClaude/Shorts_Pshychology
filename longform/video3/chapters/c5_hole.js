// Chapter 5 (Color 4 / 6): the blind spot.
// The hole in each eye, the eye in cross-section (the nerve leaves, no sensors there), which eye to close, the test
// itself on an opaque flat panel (a cross on the left, Lobe on the right, nothing moves), the line through Lobe
// (and, after the test, proof that there is no line under Lobe), Mariotte, why there is no hole (the other eye covers
// it; one eye alone fills it with more of the same), and the bridge to the lilac chaser.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, label, keyPhrase, headline, tag, card, Lobe, fx, svgLayer, figure } from '/engine/js/kit.js';

// Lobe's body outline (viewBox 0 0 200 224 of kit.js Lobe), used to cut the bar and to draw where Lobe was.
const LOBE_BODY = 'M100 14 C132 6 166 22 176 52 C196 66 198 104 180 124 C178 152 152 172 124 166 C112 180 84 182 72 168 C44 172 20 152 22 124 C2 106 4 66 26 52 C34 22 68 6 100 14 Z';

// Test geometry (brief + research/05 section 8: cross at 0.15 W, target at 0.85 W).
const CROSS = { x: 288, y: 540 }, TARGET = { x: 1632, y: 540 }, LOBE_SIZE = 150;

// ---------------------------------------------------------------- eye in cross-section (side view, light from the left)
// Group centred on (0, 0); the nerve leaves the back at NERVE_A degrees (below the horizontal, to the right).
const EYE_R = 230, NERVE_A = 20;
function eyeSection(parent) {
  const g = svg('g');
  const rad = (a) => (a * Math.PI) / 180;
  const at = (r, a) => [r * Math.cos(rad(a)), r * Math.sin(rad(a))];
  // the optic nerve (under the eyeball so it emerges from the back)
  const nerveG = svg('g', { transform: `rotate(${NERVE_A})` });
  const nerve = svg('rect', { x: 150, y: -38, width: 0, height: 76, rx: 26, fill: '#CFC9BC' });
  const nerveCore = svg('rect', { x: 150, y: -14, width: 0, height: 28, rx: 12, fill: '#B9B2A3' });
  nerveG.append(nerve, nerveCore);
  // cornea bulge, sclera, inside
  const cornea = svg('ellipse', { cx: -205, cy: 0, rx: 62, ry: 128, fill: '#E8F9FF' });
  const sclera = svg('circle', { r: EYE_R, fill: C.paper });
  const inside = svg('circle', { r: EYE_R - 22, fill: '#E4DED0' });
  // retina: a coral band on the back half, with a gap where the nerve leaves
  const arc = (a0, a1, r0, r1) => {
    const [x0, y0] = at(r1, a0), [x1, y1] = at(r1, a1), [x2, y2] = at(r0, a1), [x3, y3] = at(r0, a0);
    return `M${x0} ${y0} A${r1} ${r1} 0 0 1 ${x1} ${y1} L${x2} ${y2} A${r0} ${r0} 0 0 0 ${x3} ${y3} Z`;
  };
  const retina = svg('path', { d: arc(-78, NERVE_A - 9, EYE_R - 40, EYE_R - 22) + ' ' + arc(NERVE_A + 9, 78, EYE_R - 40, EYE_R - 22), fill: '#FF8F85' });
  // nerve head (the blind spot): a pale disc in the gap
  const [hx, hy] = at(EYE_R - 30, NERVE_A);
  const head = svg('ellipse', { cx: hx, cy: hy, rx: 16, ry: 26, fill: '#CFC9BC', transform: `rotate(${NERVE_A} ${hx} ${hy})` });
  // lens and iris
  const lens = svg('ellipse', { cx: -150, cy: 0, rx: 34, ry: 86, fill: '#A3EFFF' });
  const iris1 = svg('rect', { x: -196, y: -128, width: 18, height: 62, rx: 8, fill: '#1C9CC4' });
  const iris2 = svg('rect', { x: -196, y: 66, width: 18, height: 62, rx: 8, fill: '#1C9CC4' });
  // light sensors: sun dots along the retina, none where the nerve leaves
  const sensors = svg('g');
  for (let a = -72; a <= 72.1; a += 6) {
    if (Math.abs(a - NERVE_A) < 9) continue;
    const [x, y] = at(EYE_R - 52, a);
    sensors.appendChild(svg('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 7, fill: C.sun }));
  }
  // the spot, marked
  const spot = svg('circle', { cx: hx, cy: hy, r: 44, fill: 'none', stroke: C.coral, 'stroke-width': 8, 'stroke-dasharray': '14 10', 'stroke-linecap': 'round' });
  g.append(nerveG, cornea, sclera, inside, retina, head, lens, iris1, iris2, sensors, spot);
  parent.appendChild(g);
  g.nerve = [nerve, nerveCore]; g.sensors = [...sensors.children]; g.spot = spot; g.spotAt = [hx, hy];
  g.nerveEnd = at(EYE_R + 250, NERVE_A);
  return g;
}

// ---------------------------------------------------------------- face-less head: LEFT eye closed (mirror view)
function headIcon(parent, x, y) {
  const s = svg('svg', { width: 520, height: 560, viewBox: '-260 -280 520 560' }); s.style.overflow = 'visible';
  s.append(
    svg('ellipse', { cx: 0, cy: 262, rx: 190, ry: 16, fill: 'rgba(3,5,16,.45)' }),
    svg('path', { d: 'M-210 262 C-210 160 -120 110 0 110 C120 110 210 160 210 262 Z', fill: '#CFC9BC' }),
    svg('circle', { cx: 0, cy: -60, r: 175, fill: C.paper }),
  );
  // viewer's LEFT eye drawn on the screen's left (as in a mirror): closed
  const closed = svg('path', { d: 'M-118 -58 Q-75 -22 -32 -58', fill: 'none', stroke: C.ink, 'stroke-width': 13, 'stroke-linecap': 'round' });
  const open = svg('g', {}, [svg('ellipse', { cx: 75, cy: -62, rx: 30, ry: 37, fill: C.ink }), svg('circle', { cx: 84, cy: -73, r: 9, fill: C.paper })]);
  s.append(closed, open);
  const wrap = el('div', 'abs'); wrap.appendChild(s); parent.appendChild(wrap);
  s.classList.add('abs'); s.style.left = '-260px'; s.style.top = '-280px';
  gsap.set(wrap, { x, y });
  wrap.closed = closed; wrap.open = open;
  return wrap;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), test = ctx.layer('test', 30), ui = ctx.layer('ui', 40);
  for (const l of [world, lobeL, test, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  // test window (the stare): from the panel being opaque to the end of b7's pause
  const testIn = cue('b3:cross') + 0.15, testOut = cue('b9') - 0.45;

  const t4 = tag(ui, 'Color 4 / 6'); fx.fadeIn(tl, t4, 0.2, 0.4); fx.fadeOut(tl, t4, testIn - 0.3, 0.3);
  const t4b = tag(ui, 'Color 4 / 6'); fx.fadeIn(tl, t4b, testOut + 0.6, 0.4);

  // ------------------------------------------------------------ Lobe (own idle; hidden under the test panel)
  const lobe = Lobe(lobeL, { x: 1480, y: 580, size: 320 }); lobe.look(-0.7, -0.2);
  lobe.idle(ctx);
  fx.in(tl, lobe, 0.15, { dur: 0.45 });
  [2.1, 5.0, 9.2, 12.6, 15.0].forEach((b) => lobe.blink(tl, b));

  // ------------------------------------------------------------ b1: a hole in your vision, in each eye
  const h1 = headline(world, 'A *hole* in\nyour vision', { x: 700, y: 400, size: 170, width: 1100, align: 'left' });
  fx.words(tl, h1, cue('b1') - 0.15, { stagger: 0.12 });
  ctx.sfx('whoosh', cue('b1') - 0.15, { gain: 0.4 });
  const each = keyPhrase(world, 'In *each* eye', { x: 560, y: 720, size: 92 });
  fx.in(tl, each, cue('b1:each') - 0.15); fx.out(tl, each, cue('b1:never') - 0.2);
  ctx.sfx('pop', cue('b1:each') - 0.1, { gain: 0.4 });
  const never = keyPhrase(world, '*Never* seen it', { x: 560, y: 720, size: 92 });
  fx.in(tl, never, cue('b1:never') - 0.1); fx.out(tl, never, cue('b2') - 0.2);
  fx.out(tl, h1, cue('b2') - 0.25);
  lobe.lookTo(tl, cue('b1:each'), -0.9, 0.5); lobe.squint(tl, cue('b1:never'), 0.7, 0.4);

  // ------------------------------------------------------------ b2: where the nerve leaves (eye in cross-section)
  const eyeL = svgLayer(world);
  const eye = eyeSection(eyeL);
  const EYE1 = { x: 680, y: 470 };
  eye.setAttribute('transform', `translate(${EYE1.x} ${EYE1.y})`);
  gsap.set(eyeL, { autoAlpha: 0 });
  tl.fromTo(eyeL, { autoAlpha: 0, scale: 0.85, transformOrigin: `${EYE1.x}px ${EYE1.y}px` }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'back.out(1.5)', immediateRender: false }, cue('b2') - 0.2);
  ctx.sfx('swish', cue('b2') - 0.2, { gain: 0.4 });
  gsap.set(eye.sensors, { autoAlpha: 0 }); gsap.set(eye.spot, { autoAlpha: 0 });
  eye.nerve.forEach((n) => tl.to(n, { attr: { width: 330 }, duration: 0.6, ease: 'power3.out' }, cue('b2:nerve') - 0.1));
  const brain = label(world, 'TO THE BRAIN', { x: 1210, y: 800, size: 48, color: C.cyan, cls: 't-mono' });
  fx.in(tl, brain, cue('b2:brain') - 0.15);
  eye.sensors.forEach((d, i) => tl.fromTo(d, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12, immediateRender: false }, cue('b2:light') - 0.45 + i * 0.018));
  ctx.sfx('tick', cue('b2:light') - 0.4, { gain: 0.3 });
  tl.fromTo(eye.spot, { autoAlpha: 0, scale: 1.6, transformOrigin: 'center' }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, cue('b2:no') - 0.1);
  ctx.sfx('pop', cue('b2:no'), { gain: 0.45, pitch: -2 });
  const none = keyPhrase(world, '*No* light sensors', { x: 680, y: 860, size: 88 });
  fx.in(tl, none, cue('b2:no') - 0.05);
  tl.to(lobe, { x: 1640, y: 380, scale: 0.6, duration: 0.6, ease: 'power3.inOut' }, cue('b2') - 0.3);
  lobe.lookTo(tl, cue('b2'), -1, 0.6);
  for (const n of [eyeL]) tl.to(n, { autoAlpha: 0, duration: 0.25, ease: 'power2.in' }, cue('b3') - 0.25);
  fx.out(tl, brain, cue('b3') - 0.25); fx.out(tl, none, cue('b3') - 0.25);

  // ------------------------------------------------------------ b3: close your LEFT eye (mirror pictogram)
  tl.to(lobe, { x: 1560, y: 560, scale: 0.75, duration: 0.6, ease: 'power3.inOut' }, cue('b3') - 0.2);
  lobe.lookTo(tl, cue('b3'), -0.9, 0);
  const head = headIcon(world, 860, 450); gsap.set(head, { autoAlpha: 0 });
  tl.fromTo(head, { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, cue('b3:Close') - 0.35);
  ctx.sfx('pop', cue('b3:Close') - 0.3, { gain: 0.45 });
  // the closed eye starts open and closes on "Close"
  gsap.set(head.closed, { autoAlpha: 0 });
  const startOpen = svg('g', {}, [svg('ellipse', { cx: -75, cy: -62, rx: 30, ry: 37, fill: C.ink }), svg('circle', { cx: -66, cy: -73, r: 9, fill: C.paper })]);
  head.firstChild.appendChild(startOpen);
  tl.to(startOpen, { scaleY: 0.05, svgOrigin: '-75 -62', duration: 0.14, ease: 'power2.in' }, cue('b3:left') - 0.05);
  tl.set(startOpen, { autoAlpha: 0 }, cue('b3:left') + 0.1); tl.set(head.closed, { autoAlpha: 1 }, cue('b3:left') + 0.1);
  const lClosed = label(world, 'LEFT: CLOSED', { x: 400, y: 390, size: 48, color: C.coral, cls: 't-mono' });
  const rOpen = label(world, 'RIGHT: OPEN', { x: 1300, y: 390, size: 48, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lClosed, cue('b3:left') - 0.1); fx.in(tl, rOpen, cue('b3:right') - 0.15);
  const close = keyPhrase(world, 'Close your *left* eye', { x: 860, y: 860, size: 92 });
  fx.in(tl, close, cue('b3:Close') - 0.15);
  lobe.lookTo(tl, cue('b3:right'), -0.9, -0.3);
  // Lobe walks into the target's place, so the swap to the static test Lobe is seamless
  tl.to(lobe, { x: TARGET.x, y: TARGET.y + 13.5, scale: LOBE_SIZE / 320, duration: 0.6, ease: 'power3.inOut' }, cue('b3:look') - 0.2);
  lobe.lookTo(tl, cue('b3:look'), -1, 0);

  // ------------------------------------------------------------ the test: opaque flat panel, nothing moves
  const panel = el('div', 'layer', { background: C.ink }); test.appendChild(panel);
  gsap.set(test, { autoAlpha: 0 });
  tl.to(test, { autoAlpha: 1, duration: 0.5, ease: 'none' }, testIn - 0.5);
  tl.to(test, { autoAlpha: 0, duration: 0.6, ease: 'none' }, testOut);
  for (const n of [head, lClosed, rOpen, close]) tl.set(n, { autoAlpha: 0 }, testIn + 0.05);
  tl.to(lobe, { autoAlpha: 0, duration: 0.3 }, testIn - 0.5);

  const quiet = label(test, 'LEFT EYE CLOSED  ·  LOOK AT THE +', { x: 960, y: 130, size: 48, color: C.mute, cls: 't-mono' });
  // the bar (b7): an SVG rect with Lobe's body cut out of it, so no bar pixels exist under Lobe
  const tL = svgLayer(test);
  const lobeLeft = TARGET.x - LOBE_SIZE / 2, lobeTop = TARGET.y + 13.5 - (LOBE_SIZE * 1.12) / 2, k = LOBE_SIZE / 200;
  const bodyT = `translate(${lobeLeft} ${lobeTop}) scale(${k})`;
  const mask = svg('mask', { id: 'c5barmask', maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 1920, height: 1080 }, [
    svg('rect', { x: 0, y: 0, width: 1920, height: 1080, fill: '#fff' }),
    svg('path', { d: LOBE_BODY, transform: bodyT, fill: '#000', stroke: '#000', 'stroke-width': 10 }),
  ]);
  const BAR_X = 980, BAR_H = 26;
  const bar = svg('rect', { x: BAR_X, y: TARGET.y - BAR_H / 2, width: 0, height: BAR_H, fill: C.cyan, mask: 'url(#c5barmask)' });
  tL.append(svg('defs', {}, [mask]), bar);
  // the cross: paper on ink, 70 px, thick
  tL.append(svg('path', { d: `M${CROSS.x - 35} ${CROSS.y} H${CROSS.x + 35} M${CROSS.x} ${CROSS.y - 35} V${CROSS.y + 35}`, stroke: C.paper, 'stroke-width': 16, 'stroke-linecap': 'butt' }));
  // where Lobe was (shown only after the test, b8)
  const ghost = svg('path', { d: LOBE_BODY, transform: bodyT, fill: 'none', stroke: C.coral, 'stroke-width': 6 / k, 'stroke-dasharray': `${14 / k} ${10 / k}`, opacity: 0 });
  tL.appendChild(ghost);
  // static Lobe: no idle, no blink, eyes on the cross
  const target = Lobe(test, { x: TARGET.x, y: TARGET.y + 13.5, size: LOBE_SIZE, shadow: false }); target.look(-1, 0);

  // b7: the bar wipes in (before the second search starts)
  tl.to(bar, { attr: { width: 1920 - BAR_X }, duration: 0.45, ease: 'power3.out' }, cue('b7:line') - 0.1);
  ctx.sfx('wipe', cue('b7:line') - 0.1, { gain: 0.35 });

  // b8 (after the search): "Unbroken", then show there is no line under Lobe
  const unb = keyPhrase(test, '*Unbroken*', { x: 1450, y: 780, size: 100 });
  fx.in(tl, unb, cue('b8:unbroken') - 0.15); ctx.sfx('pop', cue('b8:unbroken') - 0.1, { gain: 0.4 });
  fx.out(tl, unb, cue('b8:even') - 0.2);
  tl.to(target, { autoAlpha: 0, duration: 0.4, ease: 'none' }, cue('b8:no') - 0.3);
  tl.to(ghost, { opacity: 1, duration: 0.3 }, cue('b8:no') - 0.1);
  const noLine = keyPhrase(test, 'No *line* here', { x: 1450, y: 780, size: 88 });
  fx.in(tl, noLine, cue('b8:no') - 0.05); ctx.sfx('drop', cue('b8:no'), { gain: 0.35 });

  // ------------------------------------------------------------ b9: Mariotte, 1660s
  const EYE2 = { x: 600, y: 500 };
  tl.set(eye, { attr: { transform: `translate(${EYE2.x} ${EYE2.y}) scale(0.92)` } }, testOut);
  tl.set(eye.nerve, { attr: { width: 330 } }, testOut); tl.set(eye.sensors, { autoAlpha: 1 }, testOut); tl.set(eye.spot, { autoAlpha: 1 }, testOut);
  tl.fromTo(eyeL, { autoAlpha: 0, scale: 1 }, { autoAlpha: 1, duration: 0.45, ease: 'power2.out', immediateRender: false }, testOut + 0.5);
  const year = label(world, '1660s', { x: 1380, y: 300, size: 64, color: C.cyan, cls: 't-mono' });
  const name = label(world, 'Mariotte', { x: 1380, y: 410, size: 150, color: C.paper, cls: 't-display' });
  fx.in(tl, name, cue('b9:Mariotte') - 0.2); ctx.sfx('pop', cue('b9:Mariotte') - 0.15, { gain: 0.45 });
  fx.in(tl, year, cue('b9:sixteen') - 0.15); ctx.sfx('tick', cue('b9:sixteen') - 0.1, { gain: 0.35 });
  fx.pulse(tl, eye.spot, cue('b9:blind') - 0.05, { scale: 1.25, dur: 0.4 });
  const spotK = keyPhrase(world, 'The *blind* spot', { x: 600, y: 860, size: 88 });
  fx.in(tl, spotK, cue('b9:blind') - 0.15);
  const pawns = [0, 1, 2, 3, 4].map((i) => figure(world, { x: 1140 + i * 120, y: 680, size: 120, color: i === 2 ? C.paper : '#AFA99D' }));
  pawns.forEach((p, i) => { fx.in(tl, p, cue('b9:People') - 0.1 + i * 0.08, { dur: 0.3 }); });
  ctx.sfx('pop', cue('b9:People') - 0.05, { gain: 0.3, pitch: 3 });
  const forever = keyPhrase(world, 'Never *noticed*', { x: 1380, y: 860, size: 88 });
  fx.in(tl, forever, cue('b9:without') - 0.15);
  const b9out = cue('b10') - 0.3;
  for (const n of [year, name, spotK, forever, ...pawns]) fx.out(tl, n, b9out);
  tl.to(eyeL, { autoAlpha: 0, duration: 0.25, ease: 'power2.in' }, b9out);

  // ------------------------------------------------------------ b10: why no hole (two fields), the best guess
  const F = svgLayer(world);
  const R = 330, FY = 470, AX = 790, BX = 1130, HY = 530, HRX = 42, HRY = 58;
  const holeA = { x: 870 }, holeB = { x: 1050 };
  const ell = (cx, cy, rx, ry) => `M${cx - rx} ${cy} A${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`;
  const circ = (cx, cy, r) => ell(cx, cy, r, r);
  const FILL = '#26306A';
  // right eye's field (the one the viewer just used), with its hole cut out
  const fieldB = svg('g');
  fieldB.appendChild(svg('path', { d: circ(BX, FY, R) + ' ' + ell(holeB.x, HY, HRX, HRY), fill: FILL, 'fill-rule': 'evenodd' }));
  fieldB.appendChild(svg('circle', { cx: BX, cy: FY, r: R, fill: 'none', stroke: C.cyan, 'stroke-width': 6, opacity: 0.8 }));
  // "more of the same colour": a patch of the field's colour slides into the hole
  const clipB = svg('clipPath', { id: 'c5holeB' }, [svg('path', { d: ell(holeB.x, HY, HRX, HRY) })]);
  const patch = svg('rect', { x: holeB.x - HRX - 2 * HRX - 4, y: HY - HRY - 2, width: 2 * HRX + 4, height: 2 * HRY + 4, fill: FILL, 'clip-path': 'url(#c5holeB)' });
  // "lines that keep going": a sun line through the field with a gap at the hole, then the gap closes
  const LX0 = BX - 250, LX1 = BX + 300, LW = 16;
  const lineA = svg('path', { d: `M${LX0} ${HY} H${holeB.x - HRX}`, stroke: C.sun, 'stroke-width': LW, 'stroke-linecap': 'round' });
  const lineB = svg('path', { d: `M${holeB.x + HRX} ${HY} H${LX1}`, stroke: C.sun, 'stroke-width': LW, 'stroke-linecap': 'round' });
  const lineFill = svg('rect', { x: holeB.x - HRX - 1, y: HY - LW / 2, width: 0, height: LW, fill: C.sun });
  fieldB.append(svg('defs', {}, [clipB]), patch, lineA, lineB, lineFill);
  // left eye's field, drawn above (its fill covers the right eye's hole; its own hole shows the right field below)
  const fieldA = svg('g');
  fieldA.appendChild(svg('path', { d: circ(AX, FY, R) + ' ' + ell(holeA.x, HY, HRX, HRY), fill: FILL, 'fill-rule': 'evenodd' }));
  fieldA.appendChild(svg('circle', { cx: AX, cy: FY, r: R, fill: 'none', stroke: C.paper, 'stroke-width': 6, opacity: 0.55, 'stroke-dasharray': '18 14' }));
  fieldA.appendChild(svg('path', { d: ell(holeA.x, HY, HRX + 8, HRY + 8), fill: 'none', stroke: C.coral, 'stroke-width': 6, 'stroke-dasharray': '12 9', opacity: 0.85 }));
  const ringB = svg('path', { d: ell(holeB.x, HY, HRX + 8, HRY + 8), fill: 'none', stroke: C.coral, 'stroke-width': 6, 'stroke-dasharray': '12 9' });
  const fix = svg('path', { d: `M940 ${FY - 50} H980 M960 ${FY - 70} V${FY - 30}`, stroke: C.paper, 'stroke-width': 9, 'stroke-linecap': 'round' });
  F.append(fieldB, fieldA, ringB, fix);
  const labB = label(world, 'RIGHT EYE', { x: 1250, y: 330, size: 48, color: C.cyan, cls: 't-mono' });
  const labA = label(world, 'LEFT EYE', { x: 610, y: 330, size: 48, color: C.paper, cls: 't-mono' });
  gsap.set([fieldA, fieldB, ringB, fix], { autoAlpha: 0 });
  const b10 = cue('b10');
  tl.fromTo([fieldB, ringB, fix], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, immediateRender: false }, b10 - 0.15);
  fx.in(tl, labB, b10 - 0.05);
  ctx.sfx('swish', b10 - 0.15, { gain: 0.4 });
  const why = keyPhrase(world, 'Why no *hole*?', { x: 960, y: 880, size: 92 });
  fx.in(tl, why, b10 - 0.05); fx.out(tl, why, cue('b10:other') - 0.2);
  // the other eye slides in and covers it
  const slideIn = cue('b10:other') - 0.2;
  tl.fromTo(fieldA, { autoAlpha: 0, x: -360 }, { autoAlpha: 1, x: 0, duration: 0.6, ease: 'power3.out', immediateRender: false }, slideIn);
  fx.in(tl, labA, slideIn + 0.2);
  ctx.sfx('whoosh', slideIn, { gain: 0.4 });
  const covers = keyPhrase(world, 'The other eye *covers* it', { x: 960, y: 880, size: 88 });
  fx.in(tl, covers, cue('b10:covers') - 0.15); fx.out(tl, covers, cue('b10:But') - 0.15);
  // one eye closed again: the hole is back
  tl.to(fieldA, { autoAlpha: 0, x: -360, duration: 0.45, ease: 'power3.in' }, cue('b10:closed') - 0.35);
  fx.out(tl, labA, cue('b10:closed') - 0.35);
  const guess = keyPhrase(world, 'A best *guess*', { x: 960, y: 880, size: 92 });
  fx.in(tl, guess, cue('b10:best') - 0.15); fx.out(tl, guess, cue('b10:More') - 0.4);
  tl.to(patch, { attr: { x: holeB.x - HRX - 2 }, duration: 0.6, ease: 'power2.inOut' }, cue('b10:same') - 0.2);
  ctx.sfx('swish', cue('b10:same') - 0.2, { gain: 0.3 });
  const same = keyPhrase(world, 'More of the *same*', { x: 960, y: 880, size: 92 });
  fx.in(tl, same, cue('b10:More') - 0.1); fx.out(tl, same, cue('b10:Lines') - 0.35);
  gsap.set([lineA, lineB], { autoAlpha: 0 });
  tl.to([lineA, lineB], { autoAlpha: 1, duration: 0.2 }, cue('b10:Lines') - 0.15);
  tl.to(lineFill, { attr: { width: 2 * HRX + 2 }, duration: 0.45, ease: 'power2.inOut' }, cue('b10:keep') - 0.1);
  const keep = keyPhrase(world, 'Lines keep *going*', { x: 960, y: 880, size: 92 });
  fx.in(tl, keep, cue('b10:Lines') - 0.05);
  const b10out = cue('b11') - 0.3;
  for (const n of [keep, labB]) fx.out(tl, n, b10out);
  tl.to(F, { autoAlpha: 0, duration: 0.25, ease: 'power2.in' }, b10out);

  // Lobe returns for b9 end / b10 (small, bottom right) and b11
  tl.set(lobe, { x: 1700, y: 800, scale: 0.5 }, testOut);
  tl.to(lobe, { autoAlpha: 1, duration: 0.3 }, cue('b10') - 0.1);
  lobe.lookTo(tl, cue('b10'), -1, -0.6);
  [cue('b10') + 1.6, cue('b10:closed'), cue('b10:Lines') - 0.4].forEach((b) => lobe.blink(tl, b));
  lobe.surprise(tl, cue('b10:covers'), 0.5);

  // ------------------------------------------------------------ b11: fills in what's missing; next, a colour removed
  tl.to(lobe, { x: 1440, y: 520, scale: 0.95, duration: 0.6, ease: 'power3.inOut' }, cue('b11') - 0.3);
  lobe.lookTo(tl, cue('b11'), 0, 0);
  const fills = keyPhrase(world, "Fills in what's *missing*", { x: 960, y: 880, size: 92 });
  fx.in(tl, fills, cue('b11:fills') - 0.15); fx.out(tl, fills, cue('b11:Next') - 0.2);
  // a quiet preview of the next stimulus: soft pink discs on gray (static)
  const pv = card(world, { x: 640, y: 470, w: 460, h: 460, fill: '#B4B4B4', radius: 34, rim: 'rgba(255,255,255,.4)' });
  const pvs = svg('svg', { width: 460, height: 460, viewBox: '-230 -230 460 460' }); pvs.style.position = 'absolute'; pvs.style.left = '0'; pvs.style.top = '0';
  pvs.appendChild(svg('defs', {}, [svg('radialGradient', { id: 'c5lil' }, [svg('stop', { offset: '0', 'stop-color': '#D88FD8', 'stop-opacity': 1 }), svg('stop', { offset: '0.55', 'stop-color': '#D88FD8', 'stop-opacity': 0.85 }), svg('stop', { offset: '1', 'stop-color': '#D88FD8', 'stop-opacity': 0 })])]));
  for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; pvs.appendChild(svg('circle', { cx: (160 * Math.sin(a)).toFixed(1), cy: (-160 * Math.cos(a)).toFixed(1), r: 40, fill: 'url(#c5lil)' })); }
  pvs.appendChild(svg('path', { d: 'M-12 0 H12 M0 -12 V12', stroke: '#000', 'stroke-width': 5 }));
  pv.appendChild(pvs);
  fx.in(tl, pv, cue('b11:Next') - 0.15); ctx.sfx('pop', cue('b11:Next') - 0.1, { gain: 0.4 });
  lobe.lookTo(tl, cue('b11:Next'), -1, -0.2);
  const remove = keyPhrase(world, '*Remove* a color', { x: 960, y: 880, size: 92 });
  fx.in(tl, remove, cue('b11:remove') - 0.15); fx.out(tl, remove, cue('b11:replace') - 0.2);
  const add = keyPhrase(world, "Add one that *isn't*", { x: 960, y: 880, size: 92 });
  fx.in(tl, add, cue('b11:replace') - 0.1);
  lobe.blink(tl, cue('b11:remove') + 0.4); lobe.squint(tl, cue('b11:isn\'t'), 0.6, 0.35);
}
