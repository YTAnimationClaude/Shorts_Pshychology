// Chapter 3: what mood is it in (w2: four objects), the socket whose slots turn (w3, m4), the serial-dependence study
// (m5-m6, the third hidden face: two frames over a radiator), car fronts (m6b), bridge: man or woman? (the tap).
import { C, el, svg } from '/engine/js/core.js';
import { background, label, keyPhrase, headline, fx, Lobe, figure, svgLayer, arrow, card, tag } from '/engine/js/kit.js';
import { thing, hidden, tray } from './lib/common.js';
import { noMouth } from './lib/common.js';

export const MOODS = [['box', { o: true }, 'SURPRISED'], ['backpack', {}, 'HAPPY'], ['toaster', { angry: true }, 'ANGRY'], ['cupboard', { frown: 1 }, 'SAD']];
export const FRAMES = { x: 470, y: 560, s: 1.0 };
const ANGRY = -0.45, WORRIED = 0.45;

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const back = ctx.layer('back', 8), world = ctx.layer('world', 10), stim = ctx.layer('stim', 30), ui = ctx.layer('ui', 40);
  for (const l of [back, world, stim, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const sv = svgLayer(ui);
  const W2 = cue('w2');

  // ---------------------------------------------------------------- m1 / w2 / m2: four moods
  const tg = tag(ui, 'Test: what mood?'); fx.fadeIn(tl, tg, 0.2, 0.3); fx.fadeOut(tl, tg, cue('m3') - 0.2, 0.25);
  const hd = headline(ui, 'WHAT *MOOD*?', { x: 960, y: 170, size: 130 }); fx.words(tl, hd, cue('m1:mood') - 0.3);
  const tr = tray(world, { x: 960, y: 560, w: 1660, h: 520 }); fx.fadeIn(tl, tr, W2 - 0.6, 0.3);
  const ms = MOODS.map(([k, o, t], i) => {
    const x = 330 + i * 420, n = thing(stim, k, x, 540, 330, o); const a = W2 + i * 1.5;
    fx.in(tl, n, a, { dur: 0.3 }); ctx.sfx('pop', a, { gain: 0.4, pitch: i });
    const lb = label(ui, t, { x, y: 790, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, lb, cue(`m2:${t[0] + t.slice(1).toLowerCase()}`) - 0.1);
    return [n, lb];
  }).flat();
  const kp2 = keyPhrase(ui, 'Read like *faces*', { x: 960, y: 920 }); fx.in(tl, kp2, cue('m2:objects') - 0.2);
  for (const n of [hd, tr, ...ms, kp2]) fx.out(tl, n, cue('m3') - 0.15);

  // ---------------------------------------------------------------- m3 / w3 / m4: the same socket, slots turn
  const M3 = cue('m3'), W3 = cue('w3');
  const sock = thing(stim, 'socket', 760, 520, 520); fx.in(tl, sock, M3 + 0.05);
  const st = { t: 0 }; let last = null;
  ctx.onFrame(() => { if (last !== st.t) { sock.redraw({ tilt: st.t }); last = st.t; } });
  tl.to(st, { t: ANGRY, duration: 0.7, ease: 'power2.inOut' }, W3 + 0.2);
  tl.to(st, { t: WORRIED, duration: 0.9, ease: 'power2.inOut' }, W3 + 1.9);
  tl.to(st, { t: 0, duration: 0.5, ease: 'power2.inOut' }, cue('m4:eyebrows') - 0.6);
  tl.to(st, { t: ANGRY, duration: 0.5, ease: 'power2.inOut' }, cue('m4:in') - 0.2);
  tl.to(st, { t: WORRIED, duration: 0.6, ease: 'power2.inOut' }, cue('m4:up') - 0.2);
  const lA = label(ui, 'ANGRY', { x: 1400, y: 420, size: 80, color: C.paper, cls: 't-display' }), lW = label(ui, 'WORRIED', { x: 1400, y: 560, size: 80, color: C.paper, cls: 't-display' });
  fx.in(tl, lA, W3 + 0.5); fx.in(tl, lW, W3 + 2.2);
  const k2 = keyPhrase(ui, '2 small *turns*', { x: 960, y: 900 }); fx.in(tl, k2, cue('m4:Two') - 0.15); fx.out(tl, k2, cue('m4:slots') - 0.2);
  const kB = keyPhrase(ui, 'Like *eyebrows*', { x: 960, y: 900 }); fx.in(tl, kB, cue('m4:eyebrows') - 0.15);
  tl.to([lA, lW], { color: C.mute, duration: 0.2 }, cue('m4:eyebrows') - 0.6);
  tl.to(lA, { color: C.sun, duration: 0.2 }, cue('m4:angry') - 0.1); tl.to(lA, { color: C.mute, duration: 0.2 }, cue('m4:up') - 0.2);
  tl.to(lW, { color: C.sun, duration: 0.2 }, cue('m4:worried') - 0.1);
  for (const n of [sock, lA, lW, kB]) fx.out(tl, n, cue('m5') - 0.1);

  // ---------------------------------------------------------------- m5 / m6: the pull between faces (hidden face 3)
  const M5 = cue('m5');
  const frames = hidden(back, 'frames', FRAMES.x, FRAMES.y, FRAMES.s, 0.6); fx.fadeIn(tl, frames, M5 - 0.1, 0.6);
  const cA = card(world, { x: 1130, y: 380, w: 340, h: 340, fill: '#141B38', rim: 'rgba(120,140,255,.25)' });
  const cB = card(world, { x: 1610, y: 380, w: 340, h: 340, fill: '#141B38', rim: 'rgba(120,140,255,.25)' });
  const bp = thing(world, 'backpack', 1130, 380, 240), pawn = figure(world, { x: 1610, y: 400, size: 230, color: '#C9C2B4' });
  fx.in(tl, cA, cue('m5:moods') - 0.3); fx.in(tl, bp, cue('m5:moods') - 0.25);
  const kpReal = keyPhrase(ui, 'Like *real* ones?', { x: 1370, y: 880, size: 76 }); fx.in(tl, kpReal, cue('m5:real') - 0.2); fx.out(tl, kpReal, cue('m5:judge') - 0.1);
  fx.in(tl, cB, cue('m5:real') - 0.1); fx.in(tl, pawn, cue('m5:real') - 0.05);
  const lBefore = label(ui, 'JUST BEFORE', { x: 1130, y: 600, size: 44, color: C.cyan, cls: 't-mono' }); fx.in(tl, lBefore, cue('m5:before') - 0.1);
  const lNow = label(ui, 'NOW', { x: 1610, y: 600, size: 44, color: C.cyan, cls: 't-mono' }); fx.in(tl, lNow, cue('m5:judge'));
  const ar = arrow(sv, 1320, 330, 1440, 330, { color: C.sun, width: 9, bend: -0.3 }); fx.draw(tl, ar.path, cue('m5:pulls') - 0.1, 0.4); gsap.set(ar.head, { opacity: 0 }); tl.to(ar.head, { opacity: 1, duration: 0.1 }, cue('m5:pulls') + 0.25);
  const lPull = label(ui, 'PULLS', { x: 1380, y: 240, size: 52, color: C.sun, cls: 't-display' }); fx.in(tl, lPull, cue('m5:pulls'));
  const ar2 = arrow(sv, 1440, 450, 1320, 450, { color: C.sun, width: 9, bend: -0.3 }); fx.draw(tl, ar2.path, cue('m5:directions') - 0.3, 0.4); gsap.set(ar2.head, { opacity: 0 }); tl.to(ar2.head, { opacity: 1, duration: 0.1 }, cue('m5:directions') + 0.05);
  const lObj = label(ui, 'OBJECT FACES', { x: 1130, y: 680, size: 48, color: C.paper }), lHum = label(ui, 'HUMAN FACES', { x: 1610, y: 680, size: 48, color: C.paper });
  fx.in(tl, lObj, cue('m5:object') - 0.1); fx.in(tl, lHum, cue('m5:human') - 0.1);
  const kpBoth = keyPhrase(ui, 'Both *directions*', { x: 1370, y: 880, size: 76 }); fx.in(tl, kpBoth, cue('m5:directions') - 0.1);
  fx.out(tl, kpBoth, cue('m6') - 0.1);
  const kpSame = keyPhrase(ui, 'Same *machinery*', { x: 1370, y: 880, size: 80 }); fx.in(tl, kpSame, cue('m6:machinery') - 0.2);
  const lNot = label(ui, 'NOT THROWN OUT', { x: 1370, y: 780, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, lNot, cue('m6:throw') - 0.1);
  for (const n of [cA, cB, bp, pawn, lBefore, lNow, ar, ar2, lPull, lObj, lHum, kpSame, lNot]) fx.out(tl, n, cue('m6b') - 0.1);

  // ---------------------------------------------------------------- m6b: car fronts
  const car = thing(world, 'car', 1300, 430, 560); fx.in(tl, car, cue('m6b') + 0.1);
  const rg = (x, y, r, at, txt, lx, ly) => {
    const c = svg('circle', { cx: x, cy: y, r, fill: 'none', stroke: C.sun, 'stroke-width': 8, opacity: 0 }); sv.appendChild(c);
    tl.to(c, { opacity: 1, duration: 0.2 }, at); const l = label(ui, txt, { x: lx, y: ly, size: 48, color: C.sun, cls: 't-mono' }); fx.in(tl, l, at); return [c, l];
  };
  // car at (1300, 430), size 560 -> scale 1.867; headlights at (+-92, 20), grille at (0, 59)
  const marks = [...rg(1300 - 172, 467, 66, cue('m6b:eyes') - 0.1, 'EYES', 1300, 170), ...rg(1300 + 172, 467, 66, cue('m6b:eyes') - 0.05, '', 0, -200), ...rg(1300, 540, 70, cue('m6b:mouth') - 0.1, 'MOUTH', 1300, 690)];
  for (const n of marks) fx.out(tl, n, cue('m6b:third') - 0.4);
  const pw = [0, 1, 2].map((i) => { const n = figure(world, { x: 1150 + i * 150, y: 790, size: 120, color: i === 0 ? C.sun : '#5A6390' }); fx.in(tl, n, cue('m6b:third') - 0.2 + i * 0.07); return n; });
  const l13 = label(ui, 'ABOUT 1 IN 3', { x: 1300, y: 920, size: 56, color: C.sun, cls: 't-display' }); fx.in(tl, l13, cue('m6b:third'));
  const l910 = label(ui, 'A FACE IN 9 CARS OF 10', { x: 1300, y: 170, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, l910, cue('m6b:nine') - 0.1);
  for (const n of [...pw, l13, l910]) fx.out(tl, n, cue('m6b:rated') - 0.2);
  const lAng = label(ui, 'ANGRY?', { x: 1000, y: 820, size: 64, color: C.paper, cls: 't-display' }), lFr = label(ui, 'FRIENDLY?', { x: 1600, y: 820, size: 64, color: C.paper, cls: 't-display' });
  fx.in(tl, lAng, cue('m6b:angry') - 0.1); fx.in(tl, lFr, cue('m6b:friendly') - 0.1);
  const lShape = label(ui, 'SHAPE PREDICTED IT', { x: 1300, y: 170, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, lShape, cue('m6b:predicted') - 0.2);
  for (const n of [car, lAng, lFr, lShape]) fx.out(tl, n, cue('m7') - 0.1);

  // ---------------------------------------------------------------- m7: bridge: man or woman? (the tap)
  const lobe = noMouth(Lobe(world, { x: 1500, y: 620, size: 280 })); lobe.idle(ctx); fx.in(tl, lobe, cue('m7') + 0.05);
  const kpN = keyPhrase(ui, 'A face. A *mood*.', { x: 1300, y: 900, size: 76 }); fx.in(tl, kpN, cue('m7:face') - 0.15); fx.out(tl, kpN, cue('m7:Next') - 0.15);
  lobe.lookTo(tl, cue('m7:Next'), -0.8, 0.1);
  const tap = thing(world, 'tap', 1050, 480, 380, { c: '#E8C77A', d: '#B08A3E' }); fx.in(tl, tap, cue('m7:this') - 0.25); ctx.sfx('pop', cue('m7:this') - 0.2, { gain: 0.45 });
  const lMan = label(ui, 'MAN?', { x: 880, y: 170, size: 88, color: C.paper, cls: 't-display' }), lWoman = label(ui, 'WOMAN?', { x: 1240, y: 170, size: 88, color: C.paper, cls: 't-display' });
  fx.in(tl, lMan, cue('m7:man') - 0.1); fx.in(tl, lWoman, cue('m7:woman') - 0.1);
  lobe.surprise(tl, cue('m7:woman'), 0.5);
}
