// Chapter 2: how fast (the brain scan, about a sixth of a second), the face comes first, the dots test (w1),
// newborns, five monkeys, why (the second hidden face: two clocks over a drawer), bridge to moods.
import { C, el, svg } from '/engine/js/core.js';
import { background, label, keyPhrase, headline, fx, Lobe, figure, svgLayer, arrow, card } from '/engine/js/kit.js';
import { thing, hidden, tray } from './lib/common.js';
import { noMouth } from './lib/common.js';
import { P } from './lib/things.js';

export const SCAN = [['car', { c: '#C9574A', d: '#9C3F35' }], ['house', { c2: '#BFD4E8', c: '#94AFC9', r: '#4F7BD9', r2: '#3559A8' }], ['toaster', {}], ['kettle', {}]];
export const CLOCKS = { x: 470, y: 560, s: 1.0 };

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const back = ctx.layer('back', 8), world = ctx.layer('world', 10), stim = ctx.layer('stim', 30), ui = ctx.layer('ui', 40);
  for (const l of [back, world, stim, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const sv = svgLayer(ui);

  // ---------------------------------------------------------------- f1: the four objects + a head under sensors
  const objs = SCAN.map(([k, o], i) => { const n = thing(world, k, 330 + (i % 2) * 300, 330 + Math.floor(i / 2) * 330, 240, o); fx.in(tl, n, 0.35 + i * 0.12); return n; });
  ctx.sfx('pop', cue('f1:objects') - 0.25, { gain: 0.4 });
  const head = figure(world, { x: 1380, y: 600, size: 420, color: '#C9C2B4' }); fx.in(tl, head, cue('f1:people') - 0.2);
  const helm = svgLayer(world);
  const dome = svg('path', { d: 'M1290 470 C1290 360 1470 360 1470 470 Z', fill: C.cyan, opacity: 0.85 }); helm.appendChild(dome);
  const sens = [[1310, 455], [1340, 410], [1380, 392], [1420, 410], [1450, 455]].map(([x, y]) => { const c = svg('circle', { cx: x, cy: y, r: 9, fill: '#0A0F24' }); helm.appendChild(c); return c; });
  gsap.set(helm, { autoAlpha: 0 }); tl.to(helm, { autoAlpha: 1, duration: 0.3 }, cue('f1:sensors') - 0.1);
  const lSens = label(ui, 'SENSORS', { x: 1380, y: 300, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, lSens, cue('f1:sensors') - 0.05);
  ctx.onFrame((t) => { const a = t > cue('f1:activity') ? 0.5 + 0.5 * Math.sin((t - cue('f1:activity')) * 4) : 0; sens.forEach((c, i) => c.setAttribute('fill', a > 0.5 && i % 2 === Math.floor(t * 2) % 2 ? C.sun : '#0A0F24')); });
  fx.out(tl, lSens, cue('f2') - 0.2);

  // ---------------------------------------------------------------- f2: a time line, about a sixth of a second
  const F2 = cue('f2');
  tl.to([head, helm], { autoAlpha: 0, duration: 0.3 }, F2 - 0.1);
  objs.forEach((n, i) => tl.to(n, { x: 200 + i * 150, y: 270, scale: 0.5, duration: 0.6, ease: 'power3.inOut' }, F2 - 0.1));
  const axis = el('div', 'abs', { left: '200px', top: '640px', width: '1500px', height: '8px', borderRadius: '4px', background: C.line }); world.appendChild(axis); fx.fadeIn(tl, axis, F2 + 0.1, 0.3);
  const l0 = label(world, '0 s', { x: 200, y: 700, size: 48, color: C.mute, cls: 't-mono' }); fx.in(tl, l0, F2 + 0.2);
  const l1 = label(world, '1 s', { x: 1700, y: 700, size: 48, color: C.mute, cls: 't-mono' }); fx.in(tl, l1, F2 + 0.3);
  const mx = 200 + 1500 / 6;
  const bar = el('div', 'abs', { left: '200px', top: '626px', width: '0px', height: '36px', borderRadius: '18px', background: C.sun }); world.appendChild(bar);
  tl.to(bar, { width: (mx - 200) + 'px', duration: 0.9, ease: 'power2.out' }, cue('f2:sixth') - 0.6);
  const l6 = label(ui, 'ABOUT 1/6 SECOND', { x: mx + 60, y: 560, size: 56, color: C.sun, cls: 't-display' }); fx.in(tl, l6, cue('f2:sixth') - 0.1);
  ctx.sfx('ding', cue('f2:sixth'), { gain: 0.4 });
  const lFA = label(ui, 'FACE AREA ACTIVE', { x: mx + 120, y: 790, size: 52, color: C.paper }); fx.in(tl, lFA, cue('f2:area') - 0.1);
  const lReal = label(ui, 'REAL FACES: ABOUT THE SAME', { x: 960, y: 900, size: 52, color: C.cyan, cls: 't-body' }); fx.in(tl, lReal, cue('f2:real') - 0.2);
  const f2out = [axis, l0, l1, bar, l6, lFA, lReal, ...objs];
  for (const n of f2out) fx.out(tl, n, cue('f3') - 0.1);

  // ---------------------------------------------------------------- f3: face first, then "socket"
  const F3 = cue('f3');
  const sock = thing(world, 'socket', 560, 470, 380); fx.in(tl, sock, F3 + 0.05);
  const cF = label(ui, 'FACE', { x: 1200, y: 360, size: 120, color: C.sun, cls: 't-display' }); fx.in(tl, cF, cue('f3:face') - 0.1);
  const cS = label(ui, 'SOCKET', { x: 1200, y: 600, size: 100, color: C.cyan, cls: 't-display' }); fx.in(tl, cS, cue('f3:socket') - 0.15);
  const ar = arrow(sv, 1200, 430, 1200, 530, { color: C.paper, width: 8, bend: 0 }); gsap.set(ar, { autoAlpha: 0 }); tl.to(ar, { autoAlpha: 1, duration: 0.2 }, cue('f3:socket') - 0.35);
  const l1st = label(ui, '1ST', { x: 1460, y: 360, size: 48, color: C.mute, cls: 't-mono' }); fx.in(tl, l1st, cue('f3:first') - 0.1);
  const l2nd = label(ui, 'THEN', { x: 1460, y: 600, size: 48, color: C.mute, cls: 't-mono' }); fx.in(tl, l2nd, cue('f3:later') - 0.1);
  const kpU = keyPhrase(ui, "Can't *unsee* it", { x: 960, y: 900 }); fx.in(tl, kpU, cue('f3:unsee') - 0.2);
  for (const n of [sock, cF, cS, ar, l1st, l2nd, kpU]) fx.out(tl, n, cue('f4') - 0.15);

  // ---------------------------------------------------------------- f4 / w1 / f5: the dots test
  const F4 = cue('f4');
  const dA = thing(stim, 'dots', 640, 500, 420), dB = thing(stim, 'dots', 1280, 500, 420, { inv: true });
  fx.in(tl, dA, cue('f4:these') - 0.3); fx.in(tl, dB, cue('f4:these') - 0.2); ctx.sfx('pop', cue('f4:these') - 0.25, { gain: 0.4 });
  const qA = label(ui, 'A', { x: 640, y: 800, size: 72, color: C.cyan, cls: 't-display' }), qB = label(ui, 'B', { x: 1280, y: 800, size: 72, color: C.cyan, cls: 't-display' });
  fx.in(tl, qA, cue('f4:face') - 0.1); fx.in(tl, qB, cue('f4:face'));
  const rg = svg('circle', { cx: 640, cy: 500, r: 290, fill: 'none', stroke: C.sun, 'stroke-width': 10, opacity: 0 }); sv.appendChild(rg);
  tl.to(rg, { opacity: 1, duration: 0.25 }, cue('f5:left') - 0.1);
  const lRec = label(ui, '2 ON TOP, 1 BELOW', { x: 960, y: 900, size: 64, color: C.sun, cls: 't-display' }); fx.in(tl, lRec, cue('f5:Two') - 0.1);
  fx.out(tl, lRec, cue('f5:both') - 0.2);
  const lSame = label(ui, 'SAME THREE DOTS', { x: 960, y: 900, size: 60, color: C.cyan, cls: 't-mono' }); fx.in(tl, lSame, cue('f5:same') - 0.15);
  for (const n of [dA, dB, qA, qB, lSame]) fx.out(tl, n, cue('f6') - 0.1); tl.to(rg, { opacity: 0, duration: 0.2 }, cue('f6') - 0.1);

  // ---------------------------------------------------------------- f6: newborns: tracked further
  const F6 = cue('f6');
  const baby = figure(world, { x: 300, y: 560, size: 230, color: '#E9C9A8' }); fx.in(tl, baby, cue('f6') + 0.1);
  const lDays = label(ui, 'FROM YOUR FIRST DAYS?', { x: 960, y: 900, size: 64, color: C.paper, cls: 't-display' }); fx.in(tl, lDays, cue('f6:first') - 0.1); fx.out(tl, lDays, cue('f6:studies') - 0.1);
  const lBaby = label(ui, 'NEWBORNS', { x: 300, y: 720, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, lBaby, cue('f6:newborn'));
  const arcs = svgLayer(world);
  const mkArc = (y, ang, col) => { const r = 300, a = ang * Math.PI / 180; const p = svg('path', { d: `M${960 - r * Math.sin(a)} ${y - r * Math.cos(a) + r} A ${r} ${r} 0 0 1 ${960 + r * Math.sin(a)} ${y - r * Math.cos(a) + r}`, fill: 'none', stroke: col, 'stroke-width': 12, 'stroke-linecap': 'round' }); arcs.appendChild(p); return p; };
  const aFace = mkArc(250, 70, C.sun), aScr = mkArc(560, 32, C.cyan);
  const pFace = thing(world, 'dots', 1500, 330, 170), pScr = el('div', 'abs', {}); world.appendChild(pScr);
  const scrCv = document.createElement('canvas'); scrCv.width = 230; scrCv.height = 230; const sg = scrCv.getContext('2d');
  sg.fillStyle = P.paper; sg.beginPath(); sg.roundRect(15, 15, 200, 200, 28); sg.fill(); sg.fillStyle = P.ink; for (const [x, y] of [[60, 150], [160, 90], [115, 180]]) { sg.beginPath(); sg.arc(x, y, 20, 0, 7); sg.fill(); }
  scrCv.className = 'abs'; world.appendChild(scrCv); gsap.set(scrCv, { x: 1385, y: 545 });
  fx.in(tl, pFace, cue('f6:pattern') - 0.3); fx.in(tl, scrCv, cue('f6:scrambled') - 0.3);
  fx.draw(tl, aFace, cue('f6:pattern') - 0.1, 0.8); fx.draw(tl, aScr, cue('f6:scrambled') - 0.1, 0.5);
  const lFar = label(ui, 'FURTHER', { x: 960, y: 210, size: 52, color: C.sun, cls: 't-mono' }); fx.in(tl, lFar, cue('f6:further') - 0.1);
  for (const n of [baby, lBaby, arcs, pFace, scrCv, lFar]) fx.out(tl, n, cue('f7') - 0.1);

  // ---------------------------------------------------------------- f7: five monkeys looked longer
  const mk = [0, 1, 2, 3, 4].map((i) => { const n = figure(world, { x: 250 + i * 120, y: 330, size: 130, color: '#A9744B' }); fx.in(tl, n, cue('f7') + 0.1 + i * 0.06); return n; });
  const lMk = label(ui, '5 MONKEYS', { x: 490, y: 450, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, lMk, cue('f7:rhesus') - 0.1);
  const tA = thing(world, 'toaster', 1040, 420, 300), tB = thing(world, 'toaster', 1500, 420, 300, { plain: true });
  fx.in(tl, tA, cue('f7:five') - 0.2); fx.in(tl, tB, cue('f7:five'));
  const bA = el('div', 'abs', { left: '900px', top: '640px', width: '0px', height: '40px', borderRadius: '20px', background: C.sun }); world.appendChild(bA);
  const bB = el('div', 'abs', { left: '1360px', top: '640px', width: '0px', height: '40px', borderRadius: '20px', background: C.cyan }); world.appendChild(bB);
  tl.to(bA, { width: '290px', duration: 0.7, ease: 'power2.out' }, cue('f7:longer') - 0.2); tl.to(bB, { width: '170px', duration: 0.7, ease: 'power2.out' }, cue('f7:similar') - 0.1);
  const lLong = label(ui, 'LOOKED LONGER', { x: 1045, y: 730, size: 48, color: C.sun, cls: 't-mono' }); fx.in(tl, lLong, cue('f7:longer'));
  // gaze dots on the eye-like and mouth-like parts
  const gz = svgLayer(ui); const spots = [[980, 400], [1100, 400], [1040, 475], [980, 400], [1100, 400]];
  const gd = svg('circle', { cx: 980, cy: 400, r: 16, fill: C.sun, opacity: 0 }); gz.appendChild(gd);
  const G0 = cue('f7:eyes') - 0.2;
  tl.to(gd, { opacity: 0.9, duration: 0.15 }, G0);
  spots.forEach(([x, y], i) => tl.to(gd, { attr: { cx: x, cy: y }, duration: 0.18, ease: 'power2.inOut' }, G0 + 0.2 + i * 0.55));
  const lEM = label(ui, 'EYES AND MOUTH', { x: 1040, y: 900, size: 56, color: C.paper }); fx.in(tl, lEM, cue('f7:eyes'));
  for (const n of [...mk, lMk, tA, tB, bA, bB, lLong, gz, lEM]) fx.out(tl, n, cue('f8') - 0.1);

  // ---------------------------------------------------------------- f8: why (hidden face 2: two clocks over a drawer)
  const F8 = cue('f8');
  const clocks = hidden(back, 'clocks', CLOCKS.x, CLOCKS.y, CLOCKS.s, 0.6); fx.fadeIn(tl, clocks, F8 - 0.1, 0.6);
  const lobe = noMouth(Lobe(world, { x: 1420, y: 600, size: 300 })); lobe.idle(ctx); fx.in(tl, lobe, F8 + 0.1);
  lobe.squint(tl, cue('f8:mistake') - 0.2, 0.6);
  const cost = [['MISS A REAL FACE', 'f8:missing', C.coral, 420], ['SEE ONE IN A SOCKET', 'f8:Seeing', C.cyan, 70]].map(([t, c, col, w], i) => {
    const y = 170 + i * 150;
    const lb = label(ui, t, { x: 1420, y, size: 48, color: C.paper }); fx.in(tl, lb, cue(c) - 0.1);
    const b = el('div', 'abs', { left: '1210px', top: y + 36 + 'px', width: '0px', height: '30px', borderRadius: '15px', background: col }); ui.appendChild(b);
    tl.to(b, { width: w + 'px', duration: 0.6, ease: 'power2.out' }, cue(c) + 0.2);
    return [lb, b];
  }).flat();
  const lCost = label(ui, 'COSTLY', { x: 1720, y: 221, size: 44, color: C.coral, cls: 't-mono' }); fx.in(tl, lCost, cue('f8:lot') - 0.1);
  const lCheap = label(ui, 'CHEAP', { x: 1370, y: 371, size: 44, color: C.cyan, cls: 't-mono' }); fx.in(tl, lCheap, cue('f8:nothing') - 0.1);
  lobe.lookTo(tl, cue('f8:missing'), 0, -0.6);
  for (const n of [...cost, lCost, lCheap]) fx.out(tl, n, cue('f8:detector') - 0.25);
  const kpE = keyPhrase(ui, 'Fire *early*', { x: 1420, y: 900, size: 84 }); fx.in(tl, kpE, cue('f8:early') - 0.15);
  fx.out(tl, kpE, cue('f8:wrong') - 0.3);
  const kpS = keyPhrase(ui, 'Wrong, *but* *safe*', { x: 1420, y: 900, size: 76 }); fx.in(tl, kpS, cue('f8:wrong') - 0.1); fx.out(tl, kpS, cue('f9') - 0.1);
  lobe.blink(tl, cue('f8:fire') + 0.3); lobe.lookTo(tl, cue('f8:safe'), 0, 0);

  // ---------------------------------------------------------------- f9: bridge to moods
  const kpM = keyPhrase(ui, 'What is it *feeling*?', { x: 1420, y: 900, size: 76 }); fx.in(tl, kpM, cue('f9') + 0.3);
  lobe.surprise(tl, cue('f9:feeling'), 0.6);
}
