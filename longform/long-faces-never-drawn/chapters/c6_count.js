// Chapter 6: your room (w7, ten seconds), then the count: every object face of the video replayed as a thumbnail with a
// counter (1 socket, 12 line-up, 4 scan, 1 dot pattern, 4 moods, 6 man/woman, 2 pizzas = 30; 5 hidden = 35), "I drew none",
// Lobe (two eyes, no nose, no mouth), the detector, and the socket again (the opening frame).
import { C, el } from '/engine/js/core.js';
import { background, label, keyPhrase, headline, fx, Lobe, tag, thinkRing, stamp, bigNumber } from '/engine/js/kit.js';
import { thing, hidden } from './lib/common.js';
import { noMouth } from './lib/common.js';
import { PARADE } from './c1_count.js';
import { SCAN } from './c2_fast.js';
import { MOODS } from './c3_mood.js';
import { SIX } from './c4_gender.js';

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), stim = ctx.layer('stim', 30), ui = ctx.layer('ui', 40);
  for (const l of [world, stim, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  // ---------------------------------------------------------------- r1 / w7 / r2: your room
  const tg = tag(ui, 'Test: your room'); fx.fadeIn(tl, tg, 0.2, 0.3); fx.fadeOut(tl, tg, cue('k1') - 0.2, 0.25);
  const lobe = noMouth(Lobe(world, { x: 960, y: 470, size: 300 })); lobe.idle(ctx); fx.in(tl, lobe, 0.3);
  lobe.lookTo(tl, cue('r1:away') - 0.1, -0.9, 0); lobe.lookTo(tl, cue('r1:room') - 0.1, 0.9, -0.2);
  const kpA = keyPhrase(ui, 'Look *around* you', { x: 960, y: 880, size: 80 }); fx.in(tl, kpA, cue('r1:Look') - 0.15); fx.out(tl, kpA, cue('r1:Find') - 0.4);
  const kpF = keyPhrase(ui, 'Find *one* face', { x: 960, y: 880, size: 80 }); fx.in(tl, kpF, cue('r1:Find') - 0.1);
  const R0 = cue('r1:seconds'), RE = ctx.beat('w7').e;
  const ring = thinkRing(ui, { x: 960, y: 180, r: 70 }); fx.in(tl, ring, R0 - 0.2); ring.run(tl, R0, RE - R0);
  const l10 = label(ui, '10 SECONDS', { x: 960, y: 300, size: 48, color: C.cyan, cls: 't-mono' }); fx.in(tl, l10, R0 - 0.1);
  lobe.lookTo(tl, cue('w7') + 1.5, -0.8, 0.2, 0.6); lobe.lookTo(tl, cue('w7') + 4, 0.7, -0.3, 0.6); lobe.blink(tl, cue('w7') + 5.5); lobe.lookTo(tl, RE - 0.6, 0, 0);
  for (const n of [ring, l10, kpF]) fx.out(tl, n, RE);
  const kpFound = keyPhrase(ui, 'Found *one*?', { x: 960, y: 880, size: 80 }); fx.in(tl, kpFound, cue('r2:Found') - 0.15); fx.out(tl, kpFound, cue('r2:light') - 0.2);
  lobe.surprise(tl, cue('r2:Found'), 0.5);
  const ex = [['A LIGHT SWITCH', 'r2:light'], ['A BAG', 'r2:bag'], ['A CUPBOARD', 'r2:cupboard']].map(([t, c], i) => { const n = label(ui, t, { x: 420 + i * 540, y: 880, size: 60, color: C.paper, cls: 't-display' }); fx.in(tl, n, cue(c) - 0.1); return n; });
  for (const n of ex) fx.out(tl, n, cue('r2:Once') - 0.1);
  const kpE = keyPhrase(ui, 'They\u2019re *everywhere*', { x: 960, y: 880, size: 80 }); fx.in(tl, kpE, cue('r2:everywhere') - 0.2); fx.out(tl, kpE, cue('k1') - 0.1);

  // ---------------------------------------------------------------- k1: the promise
  const K1 = cue('k1');
  tl.to(lobe, { x: 1740, y: 870, scale: 0.55, duration: 0.6, ease: 'power3.inOut' }, K1 - 0.1);
  const kpS = keyPhrase(ui, 'And on *this* screen?', { x: 960, y: 880, size: 80 }); fx.in(tl, kpS, K1 + 0.1); fx.out(tl, kpS, cue('k1:never') - 0.3);
  const hp = headline(ui, 'I WILL NEVER DRAW\nA SINGLE *FACE*', { x: 960, y: 420, size: 110, width: 1400 }); fx.words(tl, hp, cue('k1:never') - 0.15, { stagger: 0.05 });
  fx.out(tl, hp, cue('k1:count') - 0.2);

  // ---------------------------------------------------------------- k2 / k3: the count
  const counter = label(ui, '0', { x: 960, y: 120, size: 140, color: C.sun, cls: 't-display' });
  const cLab = label(ui, 'FACES', { x: 1130, y: 135, size: 52, color: C.paper, cls: 't-mono' });
  fx.in(tl, counter, cue('k1:count') - 0.1); fx.in(tl, cLab, cue('k1:count'));
  const items = [['socket', {}], ...PARADE.map((k) => [k, {}]), ...SCAN, ['dots', {}], ...MOODS.map(([k, o]) => [k, o]), ...SIX, ['pizza', {}], ['pizza', { look: 1 }]];
  const groups = [[0, 1, 'k2:socket'], [1, 13, 'k2:twelve'], [13, 17, 'k2:four'], [17, 18, 'k2:dots'], [18, 22, 'k2:four#2'], [22, 28, 'k2:Six'], [28, 30, 'k2:Two']];
  const nodes = items.map(([k, o], i) => thing(stim, k, 285 + (i % 10) * 150, 300 + Math.floor(i / 10) * 150, 118, o));
  for (const [a, b, c] of groups) {
    const at = cue(c) - 0.1;
    for (let i = a; i < b; i++) fx.in(tl, nodes[i], at + (i - a) * Math.min(0.06, 0.6 / (b - a)), { dur: 0.25 });
    tl.set(counter, { textContent: String(b) }, at + 0.1); ctx.sfx('pop', at, { gain: 0.35, pitch: groups.findIndex((g) => g[2] === c) });
  }
  const hid = [['lamps', 'k3:lamps'], ['clocks', 'k3:clocks'], ['frames', 'k3:frames'], ['jars', 'k3:jars'], ['oven', 'k3:oven']].map(([w, c], i) => {
    const n = hidden(stim, w, 330 + i * 280, 840, 0.42, 1); const at = cue(c) - 0.15;
    fx.in(tl, n, at, { dur: 0.3 }); tl.set(counter, { textContent: String(31 + i) }, at + 0.1); ctx.sfx('ding', at, { gain: 0.35, pitch: i });
    return n;
  });
  const lNever = label(ui, 'THE ONES YOU NEVER COUNTED', { x: 900, y: 700, size: 48, color: C.cyan, cls: 't-mono' }); fx.in(tl, lNever, cue('k3:never') - 0.15);
  tl.to(nodes, { opacity: 0.35, duration: 0.3 }, cue('k3') - 0.1);

  // ---------------------------------------------------------------- k4: thirty-five faces, none drawn
  const K4 = cue('k4');
  tl.to([...nodes, ...hid], { autoAlpha: 0.18, duration: 0.3 }, K4 - 0.2); tl.to(lNever, { autoAlpha: 0, duration: 0.2 }, K4 - 0.2);
  tl.to(counter, { y: 430, scale: 2.2, duration: 0.5, ease: 'power3.inOut' }, K4 - 0.2); tl.to(cLab, { autoAlpha: 0, duration: 0.2 }, K4 - 0.2);
  const lF = label(ui, 'FACES YOU SAW', { x: 960, y: 640, size: 64, color: C.paper, cls: 't-display' }); fx.in(tl, lF, cue('k4:faces') - 0.1);
  const st = stamp(ui, 'DRAWN: 0', { x: 960, y: 820, size: 110 }); fx.stamp(tl, st, cue('k4:none') - 0.1); ctx.sfx('thud', cue('k4:none') - 0.05, { gain: 0.5 });
  const kpR = keyPhrase(ui, 'Your brain did the *rest*', { x: 960, y: 960, size: 64 }); fx.in(tl, kpR, cue('k4:rest') - 0.25);
  for (const n of [...nodes, ...hid, lNever, counter, lF, st, kpR]) fx.out(tl, n, cue('k5') - 0.1);

  // ---------------------------------------------------------------- k5: even me
  const K5 = cue('k5');
  tl.to(lobe, { x: 760, y: 520, scale: 1.6, duration: 0.7, ease: 'power3.inOut' }, K5 - 0.1);
  lobe.surprise(tl, cue('k5:me') - 0.1, 0.5);
  const chk = [['TWO EYES', 'k5:eyes', C.sun], ['NO NOSE', 'k5:nose', C.coral], ['NO MOUTH', 'k5:mouth', C.coral]].map(([t, c, col], i) => { const n = label(ui, t, { x: 1420, y: 330 + i * 130, size: 84, color: col, cls: 't-display' }); fx.in(tl, n, cue(c) - 0.15); return n; });
  lobe.blink(tl, cue('k5:reading') - 0.3); lobe.lookTo(tl, cue('k5:face') - 0.2, 0, 0.1);
  for (const n of chk) fx.out(tl, n, cue('k6') - 0.1);

  // ---------------------------------------------------------------- k6: the detector
  const kd = [['FAST', 'k6:Fast'], ['SURE OF ITSELF', 'k6:sure'], ['HAPPY TO BE WRONG', 'k6:happy']].map(([t, c], i) => { const n = label(ui, t, { x: 1420, y: 300 + i * 130, size: 72, color: i === 2 ? C.sun : C.paper, cls: 't-display' }); fx.in(tl, n, cue(c) - 0.15); return n; });
  for (const n of kd) fx.out(tl, n, cue('k6:Better') - 0.4);
  const kpB = keyPhrase(ui, 'Better *safe*', { x: 1420, y: 520, size: 96 }); fx.in(tl, kpB, cue('k6:Better') - 0.1);
  lobe.squint(tl, cue('k6:wrong') - 0.1, 0.6);
  fx.out(tl, kpB, cue('k7') - 0.1); tl.to(lobe, { autoAlpha: 0, duration: 0.25 }, cue('k7') - 0.15);

  // ---------------------------------------------------------------- k7: the socket again (the opening frame)
  const sock = thing(world, 'socket', 960, 470, 520); gsap.set(sock, { autoAlpha: 0 }); tl.to(sock, { autoAlpha: 1, duration: 0.25 }, cue('k7') - 0.1);
  const lS = label(ui, 'WALL SOCKET', { x: 960, y: 108, size: 52, color: C.cyan, cls: 't-mono' }); fx.fadeIn(tl, lS, cue('k7') - 0.1, 0.25);
}
