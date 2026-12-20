// Chapter 1: the socket (frame 0), the line-up of twelve objects (p1), the payoff grid, the promise (no face drawn),
// pareidolia, the first hidden face (two lamps over a sofa), the question "how fast?".
import { C, el } from '/engine/js/core.js';
import { background, label, keyPhrase, headline, fx, Lobe, stamp, svgLayer } from '/engine/js/kit.js';
import { thing, hidden, tray } from './lib/common.js';
import { noMouth } from './lib/common.js';

export const PARADE = ['car', 'house', 'grater', 'backpack', 'box', 'washer', 'purse', 'tap', 'switchplate', 'speaker', 'mailbox', 'radio'];
export const LAMPS = { x: 470, y: 560, s: 1.0 };

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const back = ctx.layer('back', 8), world = ctx.layer('world', 10), stim = ctx.layer('stim', 30), ui = ctx.layer('ui', 40);
  for (const l of [back, world, stim, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const P1 = cue('p1'), P1E = ctx.beat('p1').e;

  // ---------------------------------------------------------------- h1: the socket, complete at frame 0
  const sock = thing(world, 'socket', 960, 470, 520);
  const lSock = label(ui, 'WALL SOCKET', { x: 960, y: 108, size: 52, color: C.cyan, cls: 't-mono' });
  const kp1 = keyPhrase(ui, 'You saw a *face*', { x: 960, y: 900 });
  fx.in(tl, kp1, cue('h1:face') - 0.15); ctx.sfx('pop', cue('h1:face') - 0.12, { gain: 0.45 });
  const sv = svgLayer(ui);
  const ringsAt = [[960 - 76, 470 - 52, 62], [960 + 76, 470 - 52, 62], [960, 470 + 85, 58]];
  const rr = ringsAt.map(([x, y, r]) => { const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', r); c.setAttribute('fill', 'none'); c.setAttribute('stroke', C.sun); c.setAttribute('stroke-width', 8); sv.appendChild(c); gsap.set(c, { opacity: 0 }); return c; });
  tl.to(rr.slice(0, 2), { opacity: 1, duration: 0.2 }, cue('h1:slots') - 0.1);
  tl.to(rr[2], { opacity: 1, duration: 0.2 }, cue('h1:hole') - 0.1);
  tl.to(rr, { opacity: 0, duration: 0.25 }, cue('h2') - 0.05);
  fx.out(tl, kp1, cue('h2') + 0.1); fx.out(tl, lSock, cue('h2') + 0.1);

  // h2: the socket steps aside; COUNT THE FACES, 12 OBJECTS, READY
  tl.to(sock, { x: 300, y: 300, scale: 0.42, duration: 0.6, ease: 'power3.inOut' }, cue('h2:count') - 0.3);
  const hd = headline(ui, 'COUNT THE *FACES*', { x: 1060, y: 360, size: 150 }); fx.words(tl, hd, cue('h2:count') - 0.1);
  const lFinger = label(ui, 'ONE FINGER PER FACE', { x: 1060, y: 520, size: 56, color: C.paper }); fx.in(tl, lFinger, cue('h2:finger') - 0.3);
  const l12 = label(ui, '12 OBJECTS', { x: 1060, y: 640, size: 64, color: C.cyan, cls: 't-mono' }); fx.in(tl, l12, cue('h2:Twelve') - 0.1);
  const lReady = label(ui, 'READY?', { x: 1060, y: 760, size: 72, color: C.sun, cls: 't-display' }); fx.in(tl, lReady, cue('h2:Ready') - 0.1);
  for (const n of [hd, lFinger, l12, lReady]) fx.out(tl, n, P1 - 0.35);
  fx.out(tl, sock, P1 - 0.35);

  // ---------------------------------------------------------------- p1: the line-up, one object per second
  const tr = tray(stim, { x: 960, y: 500, w: 1100, h: 760 }); fx.fadeIn(tl, tr, P1 - 0.3, 0.25);
  const cnt = label(stim, '1 / 12', { x: 960, y: 960, size: 48, color: C.cyan, cls: 't-mono' }); gsap.set(cnt, { autoAlpha: 0 });
  PARADE.forEach((k, i) => {
    const n = thing(stim, k, 960, 500, 520); const a = P1 + i * 1.0;
    gsap.set(n, { autoAlpha: 0 });
    tl.fromTo(n, { autoAlpha: 0, scale: 0.86 }, { autoAlpha: 1, scale: 1, duration: 0.14, ease: 'back.out(2)', immediateRender: false }, a);
    tl.to(n, { autoAlpha: 0, scale: 0.94, duration: 0.1, ease: 'power2.in' }, a + 0.88);
    tl.set(cnt, { autoAlpha: 1, textContent: `${i + 1} / 12` }, a);
    ctx.sfx('tick', a, { gain: 0.35 });
  });
  tl.to([tr, cnt], { autoAlpha: 0, duration: 0.25 }, P1E - 0.25);

  // ---------------------------------------------------------------- h3: the twelve in a grid
  const grid = el('div', 'abs', { left: 0, top: 0, width: '1920px', height: '1080px' }); world.appendChild(grid);
  const cells = PARADE.map((k, i) => {
    const x = 330 + (i % 6) * 252, y = 300 + Math.floor(i / 6) * 330;
    const n = thing(grid, k, x, y, 210); fx.in(tl, n, cue('h3') + 0.05 + i * 0.06, { dur: 0.3 }); return n;
  });
  const kp3 = keyPhrase(ui, 'Nearly *all* *twelve*', { x: 960, y: 900 }); fx.in(tl, kp3, cue('h3:nearly') - 0.15);
  fx.pulse(tl, cells[0], cue('h3:car') - 0.1); fx.pulse(tl, cells[1], cue('h3:house') - 0.1); fx.pulse(tl, cells[2], cue('h3:grater') - 0.1);
  fx.out(tl, kp3, cue('h3:Every') - 0.2);
  const kp3b = keyPhrase(ui, 'Some work *better*', { x: 960, y: 900, size: 76 }); fx.in(tl, kp3b, cue('h3:fewer') - 0.2); fx.out(tl, kp3b, cue('h4') - 0.1);

  // ---------------------------------------------------------------- h4: none of those was a face; the promise
  const st = stamp(ui, 'NOT ONE FACE', { x: 960, y: 470, size: 130 }); fx.stamp(tl, st, cue('h4:Not') - 0.05); ctx.sfx('thud', cue('h4:Not') - 0.02, { gain: 0.5 });
  tl.to(grid, { opacity: 0.25, duration: 0.3 }, cue('h4:None') - 0.1);
  fx.out(tl, st, cue('h4:stays') - 0.1);
  tl.to(grid, { autoAlpha: 0, duration: 0.3 }, cue('h4:stays') - 0.1);
  const lamps = hidden(back, 'lamps', LAMPS.x, LAMPS.y, LAMPS.s, 0.6); fx.fadeIn(tl, lamps, cue('h4:stays'), 0.6);
  const lobe = noMouth(Lobe(world, { x: 1420, y: 560, size: 330 })); lobe.idle(ctx); fx.in(tl, lobe, cue('h4:stays') + 0.1);
  lobe.blink(tl, cue('h4:never') - 0.3); lobe.lookTo(tl, cue('h4:never'), 0, 0.2);
  const hp = headline(ui, 'I WILL NEVER DRAW\nA SINGLE *FACE*', { x: 1420, y: 210, size: 84, width: 900 }); fx.words(tl, hp, cue('h4:never') - 0.15, { stagger: 0.05 });
  fx.out(tl, hp, cue('h4:counting') - 0.25);
  const kpCount = keyPhrase(ui, 'Keep *counting*', { x: 1420, y: 900, size: 80 }); fx.in(tl, kpCount, cue('h4:counting') - 0.15);
  const lEnd = label(ui, 'AT THE END', { x: 1420, y: 210, size: 56, color: C.cyan, cls: 't-mono' }); fx.in(tl, lEnd, cue('h4:end') - 0.15);
  lobe.lookTo(tl, cue('h4:end'), -0.6, 0); lobe.blink(tl, cue('h4:found') - 0.2);
  fx.out(tl, kpCount, cue('h5') - 0.1); fx.out(tl, lEnd, cue('h5') - 0.1);

  // ---------------------------------------------------------------- h5: pareidolia, the face detector, what is coming
  const hPar = headline(ui, '*PAREIDOLIA*', { x: 1420, y: 190, size: 120, width: 900 }); fx.in(tl, hPar, cue('h5:Pareidolia') - 0.15);
  const lPar = label(ui, 'seeing faces in things', { x: 1420, y: 285, size: 50, color: C.cyan }); fx.in(tl, lPar, cue('h5:Pareidolia') + 0.25);
  lobe.surprise(tl, cue('h5:Pareidolia'), 0.6);
  fx.out(tl, hPar, cue('h5:glitch') - 0.1); fx.out(tl, lPar, cue('h5:glitch') - 0.1);
  const kpGl = keyPhrase(ui, 'Not a *glitch*', { x: 1420, y: 900, size: 76 }); fx.in(tl, kpGl, cue('h5:glitch') - 0.2); fx.out(tl, kpGl, cue('h5:detector') - 0.35);
  const kpDet = keyPhrase(ui, 'Your *face* *detector*', { x: 1420, y: 900, size: 76 }); fx.in(tl, kpDet, cue('h5:detector') - 0.2);
  fx.out(tl, kpDet, cue('h5:next') - 0.1);
  lobe.lookTo(tl, cue('h5:next'), 0, -0.4);
  const chips = [['MOODS', 'h5:moods'], ['A GENDER', 'h5:gender'], ['EYES THAT FOLLOW', 'h5:eyes']].map(([t, c], i) => {
    const n = label(ui, t, { x: 1420, y: 150 + i * 92, size: 60, color: i === 2 ? C.sun : C.paper, cls: 't-display' }); fx.in(tl, n, cue(c) - 0.15); return n;
  });
  ctx.sfx('pop', cue('h5:moods') - 0.1, { gain: 0.4 }); ctx.sfx('pop', cue('h5:gender') - 0.1, { gain: 0.4, pitch: 2 }); ctx.sfx('pop', cue('h5:eyes') - 0.1, { gain: 0.4, pitch: 4 });
  for (const n of chips) fx.out(tl, n, cue('h6') - 0.1);
  lobe.blink(tl, cue('h5:room') + 0.3);

  // ---------------------------------------------------------------- h6: how fast?
  const s2 = thing(world, 'socket', 1420, 200, 200); fx.in(tl, s2, cue('h6:fast') - 0.25);
  const kpFast = keyPhrase(ui, 'How *fast*?', { x: 1420, y: 900, size: 88 }); fx.in(tl, kpFast, cue('h6:fast') - 0.15);
  lobe.lookTo(tl, cue('h6:fast'), 0, -0.7); lobe.squint(tl, cue('h6:decide'), 0.8);
}
