// Chapter 6 (puzzle 7 / 7): Lobe's bar, the twist, the ending.
// x1 a flat bar: chalkboard "RULE: IF BEER -> OVER 18", counter, Lobe behind it, a beer glass. x2 four customer cards
// BEER (amber glass), COLA (dark glass), 25, 16 dealt in, DRINK / AGE labels, each pulses as named. x3 the question,
// think7. x4 BEER and 16 marked (sun), COLA and 25 dim "CAN'T BREAK IT". x5 "NEARLY 3 IN 4 GET IT RIGHT".
// x6 the bar fades; the four cards flip one by one into E K 4 7 (marks stay on E and 7). x7 the c2 rule banner,
// "= BEER" under E, "= 16" under 7. x8 the 4 flips to a consonant "B" ("BREAKS NOTHING") and back, "= 25".
// x9 LETTERS: 4 IN 100 vs BAR: IN SECONDS. x10 why: two ideas (rules about who's allowed / it's familiar), "Not a logic
// machine". x11 not a flaw, fast, stop and ask, "How could this be wrong?". x12 the four cards again, E and 7 marked:
// "YOUR FIRST ANSWER WAS WRONG" -> "LOOK HOW FAST YOUR SECOND ONE WAS".
import { C, el, svg } from '/engine/js/core.js';
import { background, label, keyPhrase, headline, tag, thinkRing, Lobe, fx, svgLayer, card } from '/engine/js/kit.js';
import { glass, idCard, house, stopwatch, ruleBanner, SHADE } from './lib/c_parts.js';
import { puzzleCard, flipTo } from './lib/cards.js';

const XS = [540, 820, 1100, 1380], CY = 560;

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const back = ctx.layer('back', 8), lobeL = ctx.layer('lobe', 9), front = ctx.layer('front', 10), cardsL = ctx.layer('cards', 12), ui = ctx.layer('ui', 20);
  for (const l of [back, lobeL, front, cardsL, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  const t7 = tag(ui, 'Puzzle 7 / 7'); fx.fadeIn(tl, t7, 0.2, 0.4); fx.fadeOut(tl, t7, cue('x10') - 0.4);

  // ================================================================ x1: the bar
  const tBarOut = cue('x6') - 0.05;
  const board = el('div', '', { width: '1240px', height: '170px', background: C.ink2, borderRadius: '24px', border: `12px solid ${C.line}`, boxSizing: 'border-box',
    boxShadow: '0 30px 50px rgba(2,4,14,.5)' });
  back.appendChild(board); gsap.set(board, { x: 960, y: 205, xPercent: -50, yPercent: -50 }); board.classList.add('abs');
  const rule = headline(back, 'RULE: IF *BEER* → OVER 18', { x: 960, y: 211, size: 84, width: 1200 });
  gsap.set([board, rule], { autoAlpha: 0 });
  tl.fromTo(board, { autoAlpha: 0, y: 135 }, { autoAlpha: 1, y: 205, duration: 0.45, ease: 'back.out(1.4)', immediateRender: false }, cue('x1:rule') - 0.25);
  fx.words(tl, rule, cue('x1:rule') - 0.05, { stagger: 0.2 });
  ctx.sfx('swish', cue('x1:rule') - 0.25, { gain: 0.45 });
  tl.to(rule.words[2], { scale: 1.15, duration: 0.15, yoyo: true, repeat: 1 }, cue('x1:beer'));
  tl.to(rule.words[5], { scale: 1.15, duration: 0.15, yoyo: true, repeat: 1 }, cue('x1:eighteen'));

  // counter: ink shades with a paper top edge; Lobe stands behind it
  const counter = el('div', 'abs', { left: '110px', top: '700px', width: '1700px', height: '400px' });
  counter.append(
    el('div', 'abs', { left: 0, top: '24px', width: '1700px', height: '376px', background: C.ink3 }),
    ...[0, 1, 2, 3, 4, 5].map((k) => el('div', 'abs', { left: 40 + k * 280 + 'px', top: '62px', width: '240px', height: '330px', background: C.ink2, borderRadius: '14px' })),
    el('div', 'abs', { left: '-14px', top: 0, width: '1728px', height: '26px', background: C.paper, borderRadius: '10px', boxShadow: 'inset 0 -8px 0 #CFC9BC, 0 10px 18px rgba(2,4,14,.45)' }),
  );
  front.appendChild(counter); gsap.set(counter, { autoAlpha: 0 });
  tl.fromTo(counter, { autoAlpha: 0, y: 120 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out', immediateRender: false }, 0.15);

  const lobe = Lobe(lobeL, { x: 0, y: 0, size: 240 }); gsap.set(lobe, { x: 1680, y: 600 }); lobe.idle(ctx, { amp: 6 }); lobe.look(-0.6, 0);
  gsap.set(lobe, { autoAlpha: 0 });
  tl.fromTo(lobe, { autoAlpha: 0, y: 760 }, { autoAlpha: 1, y: 600, duration: 0.45, ease: 'back.out(1.6)', immediateRender: false }, cue('x1:I') - 0.1);
  ctx.sfx('pop', cue('x1:I'), { pitch: 2, gain: 0.5 });
  lobe.blink(tl, cue('x1:bar')); lobe.lookTo(tl, cue('x1:rule'), -0.6, -0.8);

  const sv = svgLayer(front);
  const beer = glass(sv, 430, 610, 150, 'beer'); gsap.set(beer, { autoAlpha: 0 });
  tl.fromTo(beer, { autoAlpha: 0, y: -60 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'back.out(2)', immediateRender: false }, cue('x1:beer') - 0.15);
  ctx.sfx('pop', cue('x1:beer') - 0.1, { pitch: -3, gain: 0.5 });
  lobe.lookTo(tl, cue('x1:beer'), -1, 0.2); lobe.lookTo(tl, cue('x1:over'), -0.6, -0.8);
  tl.to(beer, { autoAlpha: 0, x: -60, duration: 0.25 }, cue('x2') - 0.3);

  // ================================================================ x2: four customer cards
  const cards = XS.map((x, i) => {
    const word = i === 0 ? 'BEER' : i === 1 ? 'COLA' : i === 2 ? '25' : '16';
    const c = puzzleCard(cardsL, { x, y: CY, text: word, size: i < 2 ? 74 : 170 });
    if (i < 2) {
      c.face.style.paddingTop = '150px'; c.face.style.boxSizing = 'border-box';
      const gs = svg('svg', { width: 250, height: 350, viewBox: '0 0 250 350' }); gs.classList.add('abs'); gs.style.left = '0px'; gs.style.top = '0px'; gs.style.overflow = 'visible';
      c.appendChild(gs); c.icon = glass(gs, 125, 128, 130, i === 0 ? 'beer' : 'cola');
    }
    return c;
  });
  const tDeal = cue('x2:Four') - 0.15;
  cards.forEach((c, i) => {
    gsap.set(c, { autoAlpha: 0 });
    tl.fromTo(c, { autoAlpha: 0, y: CY - 520, rotation: -12 + i * 6 }, { autoAlpha: 1, y: CY, rotation: 0, duration: 0.55, ease: 'back.out(1.3)', immediateRender: false }, tDeal + i * 0.15);
    ctx.sfx('swish', tDeal + i * 0.15, { gain: 0.35, pitch: i });
  });
  lobe.lookTo(tl, tDeal, -1, 0);
  const lDrink = label(cardsL, 'DRINK', { x: 680, y: 330, size: 48, color: C.cyan, cls: 't-display' });
  const lAge = label(cardsL, 'AGE', { x: 1240, y: 330, size: 48, color: C.cyan, cls: 't-display' });
  fx.in(tl, lDrink, cue('x2:drink') - 0.15); fx.in(tl, lAge, cue('x2:age') - 0.15);
  lobe.blink(tl, cue('x2:Each'));
  [['Beer', 0], ['Cola', 1], ['Twenty-five', 2], ['Sixteen', 3]].forEach(([w, i]) => {
    fx.pulse(tl, cards[i], cue('x2:' + w) - 0.05, { scale: 1.08, dur: 0.36 }); ctx.sfx('tick', cue('x2:' + w), { gain: 0.35, pitch: i * 2 });
    lobe.lookTo(tl, cue('x2:' + w) - 0.1, -1 + i * 0.25, 0.1, 0.2);
  });
  for (const n of [lDrink, lAge]) fx.out(tl, n, cue('x4') - 0.15);

  // ================================================================ x3 + think7
  const q = label(front, 'WHOSE CARD MUST YOU CHECK?', { x: 900, y: 845, size: 52 });
  fx.in(tl, q, cue('x3') - 0.1);
  const ring = thinkRing(front, { x: 1700, y: 860, r: 54 }); gsap.set(ring, { autoAlpha: 0 });
  const th = ctx.beat('think7');
  tl.to(ring, { autoAlpha: 1, duration: 0.2 }, th.s - 0.1); ring.run(tl, th.s, th.e - th.s); tl.to(ring, { autoAlpha: 0, duration: 0.2 }, th.e);
  lobe.lookTo(tl, cue('x3'), -0.3, 0.6); lobe.blink(tl, th.s + 1.8);
  fx.out(tl, q, cue('x4') - 0.1);

  // ================================================================ x4: the answer in the bar
  cards[0].markIn(tl, cue('x4:beer') - 0.05); ctx.sfx('ding', cue('x4:beer'), { gain: 0.4 });
  cards[3].markIn(tl, cue('x4:sixteen-year-old') - 0.05); ctx.sfx('ding', cue('x4:sixteen-year-old'), { gain: 0.4, pitch: 3 });
  lobe.lookTo(tl, cue('x4:beer'), -1, 0); lobe.lookTo(tl, cue('x4:sixteen-year-old'), -0.4, 0);
  const cant = [1, 2].map((i) => label(front, "CAN'T\nBREAK IT", { x: XS[i], y: 820, size: 48, color: C.paper, width: 260 }));
  for (const [i, w] of [[1, 'x4:cola'], [2, 'x4:twenty-five-year-old']]) {
    tl.to(cards[i], { opacity: 0.45, duration: 0.3 }, cue(w));
    fx.in(tl, cant[i - 1], cue(w) + 0.1);
  }
  lobe.lookTo(tl, cue('x4:cola'), -0.9, 0.3);
  // x5
  for (const n of cant) fx.out(tl, n, cue('x5:In') - 0.15);
  lobe.squint(tl, cue('x5:Easy'), 0.9, 0.35); lobe.lookTo(tl, cue('x5:Easy'), 0, 0.2);
  const most = label(front, `NEARLY <span style="color:${C.mint}">3 IN 4</span> GET IT RIGHT`, { x: 900, y: 840, size: 56 });
  fx.in(tl, most, cue('x5:three') - 0.2); ctx.sfx('pop', cue('x5:three'), { pitch: 4, gain: 0.5 });

  // ================================================================ x6: the twist
  for (const n of [board, rule, counter, most]) tl.to(n, { autoAlpha: 0, duration: 0.4, ease: 'power2.in' }, tBarOut);
  tl.to(lobe, { autoAlpha: 0, y: 760, duration: 0.4, ease: 'power2.in' }, tBarOut);
  ctx.sfx('whoosh', tBarOut, { gain: 0.5 });
  tl.to([cards[1], cards[2]], { opacity: 1, duration: 0.3 }, tBarOut + 0.1);
  const tFlip = cue('x6:cards') + 0.25;
  ['E', 'K', '4', '7'].forEach((f, i) => {
    const at = tFlip + i * 0.3, c = cards[i];
    const f2 = flipTo(tl, c, at, f, { color: C.ink, size: 170, dur: 0.5 });
    f2.style.paddingTop = '0px';
    if (c.icon) tl.set(c.icon, { autoAlpha: 0 }, at + 0.25);
    tl.to(c, { y: CY - 34, duration: 0.25, ease: 'power2.out' }, at);
    tl.to(c, { y: CY, duration: 0.35, ease: 'back.out(2.4)' }, at + 0.25);
    ctx.sfx('swish', at, { gain: 0.4, pitch: i * 2 });
  });
  ctx.sfx('ding', tFlip + 0.9 + 0.3, { gain: 0.5, pitch: 5 });

  // ================================================================ x7: same puzzle
  const banner = ruleBanner(cardsL, { x: 960, y: 200 });
  fx.in(tl, banner, cue('x7') - 0.1); ctx.sfx('swish', cue('x7') - 0.1, { gain: 0.4 });
  tl.set(lobe, { x: 1700, y: 790, scale: 0.6 }, cue('x7') - 0.4);
  tl.to(lobe, { autoAlpha: 1, duration: 0.3 }, cue('x7') - 0.3);
  lobe.lookTo(tl, cue('x7') - 0.3, -1, -0.4);
  const eqB = label(cardsL, '= BEER', { x: XS[0], y: 800, size: 56, color: C.cyan, cls: 't-display' });
  const eq16 = label(cardsL, '= 16', { x: XS[3], y: 800, size: 56, color: C.cyan, cls: 't-display' });
  fx.in(tl, eqB, cue('x7:beer') - 0.15); fx.in(tl, eq16, cue('x7:sixteen-year-old') - 0.15);
  fx.pulse(tl, cards[0], cue('x7:E') - 0.05, { scale: 1.08 }); fx.pulse(tl, cards[3], cue('x7:Seven') - 0.05, { scale: 1.08 });
  fx.pulse(tl, cards[0], cue('x7:E#2') - 0.05, { scale: 1.1 }); fx.pulse(tl, cards[3], cue('x7:seven#2') - 0.05, { scale: 1.1 });
  ctx.sfx('tick', cue('x7:E#2'), { gain: 0.4 }); ctx.sfx('tick', cue('x7:seven#2'), { gain: 0.4, pitch: 3 });
  lobe.blink(tl, cue('x7:only'));

  // ================================================================ x8: not four
  const c4 = cards[2];
  tl.to(c4, { rotation: -5, duration: 0.08, yoyo: true, repeat: 3, ease: 'sine.inOut' }, cue('x8:Not'));
  lobe.lookTo(tl, cue('x8:Not'), -0.7, -0.3);
  flipTo(tl, c4, cue('x8:consonant') - 0.15, 'B', { color: C.ink, size: 170, dur: 0.5 });
  ctx.sfx('swish', cue('x8:consonant') - 0.15, { gain: 0.4 });
  const nothing = label(cardsL, 'BREAKS NOTHING', { x: XS[2], y: 330, size: 48, color: C.paper, cls: 't-display' });
  fx.in(tl, nothing, cue('x8:breaks') - 0.1);
  flipTo(tl, c4, cue('x8:Just') - 0.1, '4', { color: C.ink, size: 170, dur: 0.5 });
  ctx.sfx('swish', cue('x8:Just') - 0.1, { gain: 0.4 });
  const eq25 = label(cardsL, '= 25', { x: XS[2], y: 800, size: 56, color: C.cyan, cls: 't-display' });
  fx.in(tl, eq25, cue('x8:twenty-five-year-old') - 0.1);
  tl.to(cards[1], { opacity: 0.5, duration: 0.3 }, cue('x8:cola') - 0.1);
  lobe.squint(tl, cue('x8:Just'), 0.8, 0.3);
  for (const n of [banner, eqB, eq16, eq25, nothing, ...cards]) fx.out(tl, n, cue('x9') - 0.3);

  // ================================================================ x9: letters vs bar
  const same = keyPhrase(ui, 'Same *logic*', { x: 900, y: 200, size: 96 });
  fx.in(tl, same, cue('x9:Same') - 0.1);
  const R9 = el('div', 'layer'); cardsL.appendChild(R9);
  const rowL = label(R9, 'LETTERS', { x: 400, y: 440, size: 72, cls: 't-display', color: C.paper });
  const rowB = label(R9, 'BAR', { x: 400, y: 640, size: 72, cls: 't-display', color: C.paper });
  const bar1 = el('div', 'abs', { left: '580px', top: '400px', width: '40px', height: '80px', background: C.coral, borderRadius: '0 12px 12px 0', transformOrigin: '0 50%' });
  const bar2 = el('div', 'abs', { left: '580px', top: '600px', width: '760px', height: '80px', background: C.mint, borderRadius: '0 16px 16px 0', transformOrigin: '0 50%', boxShadow: 'inset 0 -14px 0 #22B07D' });
  R9.append(bar1, bar2);
  const v1 = headline(R9, '*4* IN 100', { x: 800, y: 444, size: 80, width: 500 });
  const v2 = label(R9, 'IN SECONDS', { x: 940, y: 644, size: 60, cls: 't-display', color: C.ink });
  const swS = svgLayer(R9); const sw = stopwatch(swS, 1440, 650, 50, C.mint);
  gsap.set([bar1, bar2], { scaleX: 0 });
  fx.in(tl, rowL, cue('x9:letters') - 0.15); tl.to(bar1, { scaleX: 1, duration: 0.4, ease: 'power3.out' }, cue('x9:numbers'));
  fx.in(tl, v1, cue('x9:four') - 0.12); ctx.sfx('pop', cue('x9:four'), { pitch: -2, gain: 0.5 });
  fx.in(tl, rowB, cue('x9:bar') - 0.15); tl.to(bar2, { scaleX: 1, duration: 0.6, ease: 'power3.out' }, cue('x9:bar'));
  ctx.sfx('rise', cue('x9:bar'), { gain: 0.3 });
  fx.in(tl, v2, cue('x9:found#2') - 0.05); fx.in(tl, sw, cue('x9:found#2'));
  const swst = { p: 0 }; tl.to(swst, { p: 1, duration: 0.7, ease: 'power1.inOut', onUpdate: () => sw.set(swst.p) }, cue('x9:seconds') - 0.15);
  ctx.sfx('ding', cue('x9:seconds') + 0.5, { gain: 0.45, pitch: 5 });
  lobe.lookTo(tl, cue('x9:letters'), -1, -0.6); lobe.lookTo(tl, cue('x9:bar'), -1, -0.2); lobe.surprise(tl, cue('x9:seconds'), 0.6);
  for (const n of [same, R9]) fx.out(tl, n, cue('x10') - 0.3, { y: 0 });

  // ================================================================ x10: why
  tl.to(lobe, { x: 960, y: 300, scale: 1, duration: 0.6, ease: 'power3.inOut' }, cue('x10') - 0.35);
  lobe.lookTo(tl, cue('x10') - 0.1, 0, 0.2);
  const why = headline(ui, '*WHY?*', { x: 960, y: 590, size: 170, width: 800 });
  fx.in(tl, why, cue('x10:Why') - 0.1); ctx.sfx('pop', cue('x10:Why'), { pitch: 2 });
  const nob = label(ui, 'NOBODY KNOWS FOR SURE', { x: 960, y: 750, size: 52, color: C.mute });
  fx.in(tl, nob, cue('x10:Nobody') - 0.1);
  lobe.squint(tl, cue('x10:Nobody'), 0.8, 0.3);
  fx.out(tl, why, cue('x10:One') - 0.15); fx.out(tl, nob, cue('x10:One') - 0.15);
  const idea = (x, text, icon) => {
    const c = card(ui, { x, y: 650, w: 720, h: 290, fill: C.paper, radius: 30 });
    const s = svg('svg', { width: 720, height: 290, viewBox: '0 0 720 290' }); s.classList.add('abs'); s.style.left = '0px'; s.style.top = '0px'; c.appendChild(s);
    const ic = icon(s); c.ic = ic;
    c.appendChild(el('div', 't-display abs', { left: '230px', top: 0, width: '460px', height: '290px', display: 'flex', alignItems: 'center', fontSize: '66px', color: C.ink, lineHeight: 1.0, whiteSpace: 'pre-line' }, text));
    return c;
  };
  const i1 = idea(530, "RULES ABOUT\nWHO'S ALLOWED", (s) => idCard(s, 125, 145, 170));
  const i2 = idea(1390, "IT'S\nFAMILIAR", (s) => house(s, 125, 140, 160));
  fx.in(tl, i1, cue('x10:rules') - 0.2); ctx.sfx('swish', cue('x10:rules') - 0.2, { gain: 0.4 });
  lobe.lookTo(tl, cue('x10:rules'), -0.9, 0.7);
  fx.pulse(tl, i1, cue('x10:catching') - 0.05, { scale: 1.05 });
  fx.in(tl, i2, cue('x10:Another') - 0.1); ctx.sfx('swish', cue('x10:Another') - 0.1, { gain: 0.4 });
  lobe.lookTo(tl, cue('x10:Another'), 0.9, 0.7);
  lobe.blink(tl, cue('x10:familiar') + 0.3);
  lobe.lookTo(tl, cue('x10:Either'), 0, 0.2);
  const mach = keyPhrase(ui, 'Not a logic *machine*', { x: 960, y: 880, size: 84 });
  fx.in(tl, mach, cue('x10:logic') - 0.2); ctx.sfx('ding', cue('x10:machine'), { gain: 0.4 });
  fx.pulse(tl, i1, cue('x10:situations') - 0.1, { scale: 1.04 }); fx.pulse(tl, i2, cue('x10:situations') + 0.05, { scale: 1.04 });
  for (const n of [i1, i2, mach]) fx.out(tl, n, cue('x11') - 0.3);

  // ================================================================ x11: not a flaw
  tl.to(lobe, { y: 360, scale: 1.15, duration: 0.6, ease: 'power3.inOut' }, cue('x11') - 0.3);
  lobe.lookTo(tl, cue('x11'), 0, 0.1);
  const seq = [['Not a *flaw*', 'x11:not', 'x11:Fast'], ['*Fast* answers', 'x11:Fast', 'x11:trick'], ['Stop and *ask*', 'x11:stop', 'x11:how#2']];
  const flawWrong = keyPhrase(ui, 'First answers _wrong?_', { x: 960, y: 720, size: 92 });
  fx.in(tl, flawWrong, cue('x11:wrong') - 0.2); fx.out(tl, flawWrong, cue('x11:not') - 0.2);
  for (const [txt, a, b] of seq) { const k = keyPhrase(ui, txt, { x: 960, y: 720, size: 100 }); fx.in(tl, k, cue(a) - 0.15); fx.out(tl, k, cue(b) - 0.2); }
  lobe.blink(tl, cue('x11:day')); lobe.squint(tl, cue('x11:stop'), 0.8, 0.35);
  const fin = headline(ui, 'How could this\nbe *wrong?*', { x: 960, y: 730, size: 130, width: 1400 });
  fx.words(tl, fin, cue('x11:how#2') - 0.15, { stagger: 0.11 }); ctx.sfx('pop', cue('x11:wrong#2'), { pitch: 3 });
  lobe.surprise(tl, cue('x11:wrong#2'), 0.5);
  fx.out(tl, fin, cue('x12') - 0.35);

  // ================================================================ x12: the ending (echo of frame 0)
  tl.to(lobe, { x: 1690, y: 790, scale: 0.7, duration: 0.6, ease: 'power3.inOut' }, cue('x12') - 0.4);
  lobe.lookTo(tl, cue('x12') - 0.2, -1, -0.3);
  const end = ['E', 'K', '4', '7'].map((f, i) => puzzleCard(cardsL, { x: XS[i], y: CY, text: f }));
  ['x12:E', 'x12:K', 'x12:four', 'x12:seven'].forEach((w, i) => { fx.in(tl, end[i], cue(w) - 0.15, { dur: 0.35 }); ctx.sfx('pop', cue(w) - 0.1, { pitch: i * 2, gain: 0.45 }); });
  end[0].markIn(tl, cue('x12:E#2') - 0.05); end[3].markIn(tl, cue('x12:seven#2') - 0.05);
  ctx.sfx('ding', cue('x12:E#2'), { gain: 0.4 }); ctx.sfx('ding', cue('x12:seven#2'), { gain: 0.4, pitch: 3 });
  const h1 = headline(ui, 'YOUR FIRST ANSWER WAS _WRONG_', { x: 960, y: 205, size: 120, width: 1720 });
  fx.words(tl, h1, cue('x12:Your') - 0.1, { stagger: 0.09 });
  fx.out(tl, h1, cue('x12:Look') - 0.15);
  const h2 = headline(ui, 'LOOK HOW FAST YOUR\n*SECOND* ONE WAS', { x: 960, y: 200, size: 104, width: 1720 });
  fx.words(tl, h2, cue('x12:Look') - 0.05, { stagger: 0.08 });
  ctx.sfx('ding', cue('x12:second'), { gain: 0.5, pitch: 5 });
  lobe.lookTo(tl, cue('x12:Look'), 0, 0);
  tl.to(lobe.state, { lid: 0.32, duration: 0.25, onUpdate: lobe.apply }, cue('x12:second'));
}
