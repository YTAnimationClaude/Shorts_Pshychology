// Chapter 4: man or woman? (w4: six object faces, the tap first), the 2022 study (256 faces, 3,800+ adults, about 4x male),
// controls, children, "try to see a woman", one idea (the fourth hidden face: two jars on a shelf), bridge to the eyes.
import { C, el } from '/engine/js/core.js';
import { background, label, keyPhrase, headline, fx, Lobe, figure, tag } from '/engine/js/kit.js';
import { thing, hidden, tray } from './lib/common.js';
import { noMouth } from './lib/common.js';

export const SIX = [['tap', { c: '#E8C77A', d: '#B08A3E' }], ['kettle', { c: '#C9574A', d: '#9C3F35' }], ['cupboard', { c: '#5FA37A', d: '#437A59' }], ['radio', { c: '#8B5E9E', d: '#674477' }], ['house', { c: '#BFD8B8', c2: '#D6E6CF', r: '#2F8F8A', r2: '#226C68' }], ['mailbox', { c: '#4F7BD9', d: '#3559A8' }]];
export const JARS = { x: 470, y: 560, s: 1.0 };

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const back = ctx.layer('back', 8), world = ctx.layer('world', 10), stim = ctx.layer('stim', 30), ui = ctx.layer('ui', 40);
  for (const l of [back, world, stim, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const W4 = cue('w4'), W4E = ctx.beat('w4').e;

  // ---------------------------------------------------------------- g1 / w4: six faces, man or woman
  const tg = tag(ui, 'Test: man or woman?'); fx.fadeIn(tl, tg, 0.2, 0.3); fx.fadeOut(tl, tg, cue('g3') - 0.2, 0.25);
  const hd = headline(ui, 'MAN OR *WOMAN*?', { x: 960, y: 200, size: 140 }); fx.words(tl, hd, 0.3);
  const lFirst = label(ui, 'FIRST ANSWER', { x: 960, y: 420, size: 60, color: C.paper }); fx.in(tl, lFirst, cue('g1:first') - 0.15);
  const lCount = label(ui, 'COUNT THE MEN', { x: 960, y: 560, size: 64, color: C.cyan, cls: 't-mono' }); fx.in(tl, lCount, cue('g1:count') - 0.1);
  for (const n of [lFirst, lCount]) fx.out(tl, n, W4 - 0.3);
  tl.to(hd, { y: 110, scale: 0.6, duration: 0.4, ease: 'power3.inOut' }, W4 - 0.4);
  const tr = tray(world, { x: 960, y: 560, w: 820, h: 640 }); fx.fadeIn(tl, tr, W4 - 0.3, 0.25);
  const cnt = label(ui, '1 / 6', { x: 960, y: 960, size: 48, color: C.cyan, cls: 't-mono' }); gsap.set(cnt, { autoAlpha: 0 });
  const STEP = 1.4;
  SIX.forEach(([k, o], i) => {
    const n = thing(stim, k, 960, 560, 470, o), a = W4 + i * STEP; gsap.set(n, { autoAlpha: 0 });
    tl.fromTo(n, { autoAlpha: 0, scale: 0.86 }, { autoAlpha: 1, scale: 1, duration: 0.16, ease: 'back.out(2)', immediateRender: false }, a);
    if (i < 5) tl.to(n, { autoAlpha: 0, duration: 0.12 }, a + STEP - 0.14); else tl.to(n, { autoAlpha: 0, duration: 0.2 }, W4E - 0.2);
    tl.set(cnt, { autoAlpha: 1, textContent: `${i + 1} / 6` }, a); ctx.sfx('tick', a, { gain: 0.35 });
  });
  tl.to([tr, cnt, hd], { autoAlpha: 0, duration: 0.2 }, W4E - 0.2);

  // ---------------------------------------------------------------- g2: the six in a grid, most of them men
  const G2 = cue('g2');
  const grid = el('div', 'abs', { left: 0, top: 0, width: '1920px', height: '1080px' }); world.appendChild(grid);
  const cells = SIX.map(([k, o], i) => { const n = thing(grid, k, 560 + (i % 3) * 400, 320 + Math.floor(i / 3) * 330, 250, o); fx.in(tl, n, G2 + 0.05 + i * 0.06, { dur: 0.3 }); return n; });
  const kpHow = keyPhrase(ui, 'How many *men*?', { x: 960, y: 900 }); fx.in(tl, kpHow, G2 + 0.1); fx.out(tl, kpHow, cue('g2:most') - 0.45);
  const kpMost = keyPhrase(ui, 'Most say *man*', { x: 960, y: 900 }); fx.in(tl, kpMost, cue('g2:most') - 0.1); fx.out(tl, kpMost, cue('g2:nothing') - 0.55);
  fx.pulse(tl, cells[0], cue('g2:tap') - 0.15);
  const kpTap = keyPhrase(ui, 'Nothing male about a *tap*', { x: 960, y: 900, size: 76 }); fx.in(tl, kpTap, cue('g2:nothing') - 0.1);
  tl.to(grid, { autoAlpha: 0, duration: 0.3 }, cue('g3') - 0.1); fx.out(tl, kpTap, cue('g3') - 0.1);

  // ---------------------------------------------------------------- g3: the study
  const lOne = label(ui, 'ONE STUDY', { x: 960, y: 150, size: 56, color: C.cyan, cls: 't-mono' }); fx.in(tl, lOne, cue('g3') + 0.1); fx.out(tl, lOne, cue('g3:called') - 0.25);
  const n256 = label(ui, '256', { x: 520, y: 330, size: 190, color: C.sun, cls: 't-display' }), l256 = label(ui, 'OBJECT FACES', { x: 520, y: 450, size: 52, color: C.paper });
  fx.in(tl, n256, cue('g3:two') - 0.1); fx.in(tl, l256, cue('g3:object') - 0.1);
  const n38 = label(ui, '3,800+', { x: 1400, y: 330, size: 190, color: C.sun, cls: 't-display' }), l38 = label(ui, 'ADULTS ONLINE', { x: 1400, y: 450, size: 52, color: C.paper });
  fx.in(tl, n38, cue('g3:thousand') - 0.25); fx.in(tl, l38, cue('g3:adults') - 0.1);
  const opts = ['MAN', 'WOMAN', 'NEITHER'].map((t, i) => { const n = label(ui, t, { x: 620 + i * 340, y: 640, size: 64, color: C.cyan, cls: 't-display' }); fx.in(tl, n, cue(`g3:${t.toLowerCase()}`) - 0.1); return n; });
  for (const n of [n256, l256, n38, l38, ...opts]) fx.out(tl, n, cue('g3:called') - 0.25);
  // bars: male about 4x female
  const base = 820, unit = 110;
  const mkBar = (x, h, col, txt) => { const b = el('div', 'abs', { left: x - 110 + 'px', top: base + 'px', width: '220px', height: '0px', borderRadius: '24px 24px 0 0', background: col }); world.appendChild(b); const l = label(world, txt, { x, y: base + 60, size: 56, color: C.paper, cls: 't-display' }); return { b, l, h }; };
  const bm = mkBar(760, unit * 4, C.cyan, 'MALE'), bf = mkBar(1160, unit, C.paper, 'FEMALE');
  for (const { b, l, h } of [bm, bf]) { fx.in(tl, l, cue('g3:called') - 0.1); tl.to(b, { height: h + 'px', top: base - h + 'px', duration: 0.8, ease: 'power3.out' }, cue('g3:four') - 0.3); }
  const l4 = label(ui, 'ABOUT 4\u00d7', { x: 760, y: base - unit * 4 - 70, size: 88, color: C.sun, cls: 't-display' }); fx.in(tl, l4, cue('g3:four') + 0.2);
  for (const n of [bm.b, bm.l, bf.b, bf.l, l4]) fx.out(tl, n, cue('g4') - 0.1);

  // ---------------------------------------------------------------- g4: not the objects, not who was looking
  const G4 = cue('g4');
  const kpNo = keyPhrase(ui, 'Not the *objects*', { x: 960, y: 900 }); fx.in(tl, kpNo, G4 + 0.1); fx.out(tl, kpNo, cue('g4:looking') - 0.5);
  const kpWho = keyPhrase(ui, 'Not *who* looked', { x: 960, y: 900 }); fx.in(tl, kpWho, cue('g4:looking') - 0.2); fx.out(tl, kpWho, cue('g5') - 0.1);
  const plainA = thing(world, 'toaster', 560, 360, 300, { plain: true }); fx.in(tl, plainA, cue('g4:pictures') - 0.2);
  const lNoFace = label(ui, 'NO FACE', { x: 560, y: 560, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, lNoFace, cue('g4:no') - 0.1);
  const lEq = label(ui, 'MALE = FEMALE', { x: 560, y: 660, size: 64, color: C.paper, cls: 't-display' }); fx.in(tl, lEq, cue('g4:equally') - 0.2);
  const pW = figure(world, { x: 1240, y: 400, size: 230, color: C.coral }), pM = figure(world, { x: 1540, y: 400, size: 230, color: C.cyan });
  fx.in(tl, pW, cue('g4:Women') - 0.15); fx.in(tl, pM, cue('g4:men') - 0.15);
  const lW = label(ui, 'WOMEN', { x: 1240, y: 580, size: 52, color: C.paper, cls: 't-mono' }), lM = label(ui, 'MEN', { x: 1540, y: 580, size: 52, color: C.paper, cls: 't-mono' });
  fx.in(tl, lW, cue('g4:Women')); fx.in(tl, lM, cue('g4:men'));
  const lBias = label(ui, 'SAME BIAS', { x: 1390, y: 680, size: 64, color: C.sun, cls: 't-display' }); fx.in(tl, lBias, cue('g4:bias') - 0.15);
  for (const n of [plainA, lNoFace, lEq, pW, pM, lW, lM, lBias]) fx.out(tl, n, cue('g5') - 0.1);

  // ---------------------------------------------------------------- g5: children
  const kid = figure(world, { x: 960, y: 470, size: 260, color: '#E9C9A8' }); fx.in(tl, kid, cue('g5:children') - 0.2);
  const l5 = label(ui, 'CHILDREN, ABOUT 5', { x: 960, y: 700, size: 72, color: C.sun, cls: 't-display' }); fx.in(tl, l5, cue('g5:five') - 0.2);
  fx.out(tl, kid, cue('g5b') - 0.1); fx.out(tl, l5, cue('g5b') - 0.1);

  // ---------------------------------------------------------------- g5b: look again, try "woman"
  const G5b = cue('g5b');
  const grid2 = el('div', 'abs', { left: 0, top: 0, width: '1920px', height: '1080px' }); world.appendChild(grid2);
  SIX.forEach(([k, o], i) => { const n = thing(grid2, k, 560 + (i % 3) * 400, 320 + Math.floor(i / 3) * 330, 250, o); fx.in(tl, n, G5b + 0.05 + i * 0.05, { dur: 0.3 }); });
  const kpTry = keyPhrase(ui, 'Try: *woman*', { x: 960, y: 900 }); fx.in(tl, kpTry, cue('g5b:woman') - 0.15); fx.out(tl, kpTry, cue('g5b:effort') - 0.45);
  const kpEff = keyPhrase(ui, 'Takes *effort*', { x: 960, y: 900 }); fx.in(tl, kpEff, cue('g5b:effort') - 0.15);
  tl.to(grid2, { autoAlpha: 0, duration: 0.3 }, cue('g6') - 0.1); fx.out(tl, kpEff, cue('g6') - 0.1);

  // ---------------------------------------------------------------- g6: one idea (hidden face 4: two jars on a shelf)
  const G6 = cue('g6');
  const jars = hidden(back, 'jars', JARS.x, JARS.y, JARS.s, 0.6); fx.fadeIn(tl, jars, G6 - 0.1, 0.6);
  const lobe = noMouth(Lobe(world, { x: 1420, y: 600, size: 300 })); lobe.idle(ctx); fx.in(tl, lobe, G6 + 0.1);
  lobe.squint(tl, cue('g6:knows') - 0.2, 0.7);
  const kpD = keyPhrase(ui, 'A *default* label?', { x: 1420, y: 900, size: 80 }); fx.in(tl, kpD, cue('g6:default') - 0.2); fx.out(tl, kpD, cue('g6:yours') - 0.2);
  const lLittle = label(ui, 'VERY LITTLE DETAIL', { x: 1420, y: 220, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, lLittle, cue('g6:little') - 0.1);
  const lMale = label(ui, 'DEFAULT: MALE?', { x: 1420, y: 310, size: 64, color: C.paper, cls: 't-display' }); fx.in(tl, lMale, cue('g6:male') - 0.15);
  for (const n of [lLittle, lMale]) fx.out(tl, n, cue('g6:average') - 0.3);
  const lAvg = label(ui, 'AN AVERAGE, NOT A RULE', { x: 1420, y: 260, size: 60, color: C.sun, cls: 't-display' }); fx.in(tl, lAvg, cue('g6:average') - 0.15);
  lobe.lookTo(tl, cue('g6:yours'), 0, 0.3); lobe.blink(tl, cue('g6:fine'));
  fx.out(tl, lAvg, cue('g7') - 0.1);

  // ---------------------------------------------------------------- g7: bridge: it's going to look at you
  const kp7 = keyPhrase(ui, 'Watching *you*', { x: 1420, y: 900, size: 84 }); fx.in(tl, kp7, cue('g7:look') - 0.2);
  lobe.lookTo(tl, cue('g7:look'), 0, 0); lobe.surprise(tl, cue('g7:stop') - 0.2, 0.6);
}
