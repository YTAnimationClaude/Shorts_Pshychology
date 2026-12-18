// Chapter 2: the four cards (Wason selection task). The open loop: the answer is NEVER shown or hinted here.
// w1 "Puzzle 2", remember this one. w2 four cards dealt, a demo card (R / 5, not one of the four) shows letter + number,
// E K 4 7 pulse as named. w3 the rule banner. w4 the question, think2. w5 lock it in (padlock). w6-w8 what people
// chose: E + 4 "almost half", E "about a third", ? + ? "4 in 100"; E + 4 is the biggest crowd and wrong.
// w9 the cards come back and turn face-down: remember your cards. w10 the cards slide off: what do you test?
import { C, el, svg } from '/engine/js/core.js';
import { background, place, headline, label, keyPhrase, tag, thinkRing, Lobe, fx, svgLayer, stamp, card, camera } from '/engine/js/kit.js';
import { puzzleCard, flipTo } from './lib/cards.js';

const CX = [540, 820, 1100, 1380], CY = 560, FACES = ['E', 'K', '4', '7'];
const BACK = '#2A3468';

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), ui = ctx.layer('ui', 20);
  for (const l of [world, lobeL, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const cam = camera(world);

  const lobe = Lobe(lobeL, { x: 0, y: 0, size: 240 }); gsap.set(lobe, { x: 1690, y: 600 }); lobe.idle(ctx); lobe.look(-0.9, -0.3);
  fx.in(tl, lobe, 0.15, { dur: 0.4 });

  // ================================================================ w1
  const t2 = tag(ui, 'Puzzle 2 / 7'); fx.fadeIn(tl, t2, cue('w1'), 0.4); fx.fadeOut(tl, t2, cue('w10') - 0.2);
  const p2 = headline(world, 'Puzzle *2*', { x: 860, y: 450, size: 170, width: 1200 });
  fx.words(tl, p2, cue('w1') - 0.15, { stagger: 0.12 }); ctx.sfx('whoosh', cue('w1') - 0.2, { gain: 0.5 });
  const famous = label(world, 'A FAMOUS LOGIC TEST', { x: 860, y: 610, size: 56, color: C.cyan, cls: 't-display' });
  fx.in(tl, famous, cue('w1:famous') - 0.15);
  lobe.lookTo(tl, cue('w1'), -0.9, -0.2); lobe.blink(tl, cue('w1:And') - 0.1);
  fx.out(tl, p2, cue('w1:remember') - 0.45); fx.out(tl, famous, cue('w1:remember') - 0.4);
  const rem = keyPhrase(world, '*Remember* this one', { x: 860, y: 540, size: 120 });
  fx.in(tl, rem, cue('w1:remember') - 0.2); ctx.sfx('pop', cue('w1:remember') - 0.1, { gain: 0.5 });
  lobe.lookTo(tl, cue('w1:remember') + 0.3, -0.7, -0.9);
  fx.out(tl, rem, cue('w2') - 0.25);

  // ================================================================ w2: the four cards
  const cards = FACES.map((f, i) => puzzleCard(world, { x: CX[i], y: CY, text: f }));
  cards.forEach((c, i) => {
    gsap.set(c, { autoAlpha: 0 });
    const at = cue('w2:Four') - 0.1 + i * 0.15;
    tl.fromTo(c, { autoAlpha: 0, y: -260, rotation: -10 + i * 5 }, { autoAlpha: 1, y: CY, rotation: 0, duration: 0.5, ease: 'back.out(1.3)', immediateRender: false }, at);
    ctx.sfx('swish', at, { gain: 0.35, pitch: i });
  });
  lobe.lookTo(tl, cue('w2:Four'), -1, 0);
  // demo card (not one of the four): a letter on one side, a number on the other
  const demo = puzzleCard(world, { x: 230, y: CY, text: 'R', w: 150, h: 210, size: 110, radius: 20 });
  const dL = label(world, 'LETTER', { x: 230, y: 715, size: 48, color: C.cyan, cls: 't-display' });
  const dN = label(world, 'NUMBER', { x: 230, y: 715, size: 48, color: C.cyan, cls: 't-display' });
  fx.in(tl, demo, cue('w2:letter') - 0.25); fx.in(tl, dL, cue('w2:letter') - 0.15);
  flipTo(tl, demo, cue('w2:number') - 0.25, '5'); fx.out(tl, dL, cue('w2:number') - 0.05, { y: 0 }); fx.in(tl, dN, cue('w2:number') - 0.02);
  flipTo(tl, demo, cue('w2:other') + 0.35, 'R'); fx.out(tl, dN, cue('w2:other') + 0.55, { y: 0 }); fx.in(tl, dL, cue('w2:other') + 0.6);
  fx.out(tl, demo, cue('w2:see') - 0.1); fx.out(tl, dL, cue('w2:see') - 0.1);
  lobe.lookTo(tl, cue('w2:letter'), -1, 0.1); lobe.lookTo(tl, cue('w2:see'), -0.8, 0);
  ['E', 'K', 'four#2', 'seven'].forEach((w, i) => {
    fx.pulse(tl, cards[i], cue('w2:' + w) - 0.08, { scale: 1.1, dur: 0.36 }); ctx.sfx('tick', cue('w2:' + w) - 0.05, { gain: 0.5, pitch: i });
  });

  // ================================================================ w3: the rule
  const banner = card(world, { x: 960, y: 185, w: 1500, h: 170, radius: 30 });
  const hl = (t) => `<span class="hlw" style="background:${C.sun};border-radius:12px;padding:2px 12px 0;display:inline-block">${t}</span>`;
  banner.append(el('div', 't-display abs', { left: 0, top: 0, width: '1500px', height: '170px', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontSize: '58px', lineHeight: 1.12, color: C.ink },
    `<span>IF A ${hl('VOWEL')} IS ON ONE SIDE →<br>AN ${hl('EVEN')} NUMBER IS ON THE OTHER</span>`));
  const [hVowel, hEven] = banner.querySelectorAll('.hlw');
  fx.in(tl, banner, cue('w3:rule') - 0.2); ctx.sfx('swish', cue('w3:rule') - 0.2, { gain: 0.5 });
  fx.pulse(tl, hVowel, cue('w3:vowel') - 0.05, { scale: 1.15 }); fx.pulse(tl, hEven, cue('w3:even') - 0.05, { scale: 1.15 });
  lobe.lookTo(tl, cue('w3'), -0.8, -0.9);

  // ================================================================ w4: the question + think2
  const qn = label(world, 'WHICH CARDS MUST YOU TURN OVER?', { x: 960, y: 855, size: 56, color: C.paper, cls: 't-body', weight: 800 });
  fx.in(tl, qn, cue('w4:Which') - 0.15);
  lobe.lookTo(tl, cue('w4'), -1, 0.1);
  const th = ctx.beat('think2');
  const ring2 = thinkRing(ui, { x: 1720, y: 870, r: 54 }); gsap.set(ring2, { autoAlpha: 0 });
  tl.to(ring2, { autoAlpha: 1, duration: 0.2 }, th.s - 0.1); ring2.run(tl, th.s, th.e - th.s); tl.to(ring2, { autoAlpha: 0, duration: 0.2 }, th.e + 0.02);
  lobe.squint(tl, th.s + 0.3, 5.5, 0.4); lobe.blink(tl, th.s + 3.2);

  // ================================================================ w5: lock it in
  fx.out(tl, qn, cue('w5') - 0.2);
  const lockPh = keyPhrase(world, 'Lock it *in*', { x: 1000, y: 860, size: 96 });
  fx.in(tl, lockPh, cue('w5:Lock') - 0.15);
  const ls = svgLayer(world);
  const shackle = svg('path', { d: 'M-26 0 V-30 A26 26 0 0 1 26 -30 V0', fill: 'none', stroke: C.paper, 'stroke-width': 13, 'stroke-linecap': 'round' });
  const lbody = svg('rect', { x: -44, y: -4, width: 88, height: 70, rx: 14, fill: C.sun });
  const khole = svg('circle', { cx: 0, cy: 26, r: 9, fill: C.ink });
  const lockG = svg('g', { transform: 'translate(745 840)' }, [shackle, lbody, khole]); ls.appendChild(lockG);
  gsap.set(lockG, { autoAlpha: 0 }); gsap.set(shackle, { y: -26 });
  tl.to(lockG, { autoAlpha: 1, duration: 0.2 }, cue('w5:Lock') - 0.15);
  tl.to(shackle, { y: 0, duration: 0.25, ease: 'power3.in' }, cue('w5:in') - 0.15);
  ctx.sfx('thud', cue('w5:in') + 0.05, { gain: 0.5 });
  lobe.lookTo(tl, cue('w5'), -0.5, 0.8); lobe.blink(tl, cue('w5:Remember'));

  // ================================================================ w6-w8: what people chose
  const w6 = cue('w6') - 0.2;
  fx.out(tl, lockPh, w6 - 0.1); tl.to(lockG, { autoAlpha: 0, duration: 0.2 }, w6 - 0.1); fx.out(tl, banner, w6);
  const SX = [690, 870, 1050, 1230];
  cards.forEach((c, i) => tl.to(c, { x: SX[i], y: 285, scale: 0.6, duration: 0.6, ease: 'power3.inOut' }, w6 + i * 0.04));
  tl.to(lobe, { x: 1730, y: 260, scale: 0.75, duration: 0.6, ease: 'power3.inOut' }, w6);
  const mini = (parent, x, y, text, back = false) => puzzleCard(parent, { x, y, w: 100, h: 140, text, size: back ? 72 : 84, radius: 14,
    fill: back ? BACK : C.paper, color: back ? C.sun : C.ink });
  const ROWY = [520, 670, 820], BX = 500;
  const mkRow = (y, faces, back) => {
    const g = el('div', 'abs', { left: 0, top: 0, width: '1920px', height: '1080px' }); world.appendChild(g);
    const m = faces.map((f, i) => mini(g, faces.length === 1 ? 310 : 230 + i * 160, y, f, back));
    if (faces.length === 2) label(g, '+', { x: 310, y, size: 72, color: C.paper, cls: 't-display' });
    return { g, m };
  };
  const bar = (y, w, text, fill, color) => {
    const b = el('div', 't-display abs', { left: BX + 'px', top: (y - 50) + 'px', width: w + 'px', height: '100px', background: fill, borderRadius: '0 22px 22px 0',
      fontSize: '58px', color, display: 'flex', alignItems: 'center', paddingLeft: '28px', boxSizing: 'border-box', whiteSpace: 'nowrap', overflow: 'hidden',
      boxShadow: '0 14px 26px rgba(2,4,14,.45)', transformOrigin: '0 50%' }, text);
    world.appendChild(b); gsap.set(b, { scaleX: 0 }); return b;
  };
  const r1 = mkRow(ROWY[0], ['E', '4']);
  const b1 = bar(ROWY[0], 820, 'ALMOST HALF', C.paper, C.ink);
  gsap.set(r1.g, { autoAlpha: 0 });
  tl.to(r1.g, { autoAlpha: 1, duration: 0.3 }, cue('w6:popular') - 0.2);
  fx.pulse(tl, r1.m[0], cue('w6:E') - 0.05); fx.pulse(tl, r1.m[1], cue('w6:four') - 0.05);
  tl.to(b1, { scaleX: 1, duration: 0.7, ease: 'power3.out' }, cue('w6:Almost') - 0.1); ctx.sfx('rise', cue('w6:Almost') - 0.1, { gain: 0.3 });
  lobe.lookTo(tl, cue('w6:popular'), -1, 0.8);
  const r2 = mkRow(ROWY[1], ['E']);
  const b2 = bar(ROWY[1], 560, 'ABOUT A THIRD', C.paper, C.ink);
  gsap.set(r2.g, { autoAlpha: 0 });
  tl.to(r2.g, { autoAlpha: 1, duration: 0.3 }, cue('w6:About') - 0.2);
  tl.to(b2, { scaleX: 1, duration: 0.6, ease: 'power3.out' }, cue('w6:third') - 0.1);
  // w7: the right pair, as face-down cards
  const r3 = mkRow(ROWY[2], ['?', '?'], true);
  const b3 = bar(ROWY[2], 30, '', C.sun, C.ink); b3.style.paddingLeft = '0';
  const l3 = label(world, '4 IN 100', { x: BX + 60, y: ROWY[2] + 4, size: 72, color: C.sun, cls: 't-display', align: 'left' }); gsap.set(l3, { xPercent: 0 });
  gsap.set(r3.g, { autoAlpha: 0 });
  tl.to(r3.g, { autoAlpha: 1, duration: 0.3 }, cue('w7:right') - 0.2); ctx.sfx('pop', cue('w7:right') - 0.15, { gain: 0.45 });
  tl.to(b3, { scaleX: 1, duration: 0.4, ease: 'power3.out' }, cue('w7:four') - 0.15); fx.in(tl, l3, cue('w7:four') - 0.1);
  lobe.lookTo(tl, cue('w7'), -1, 1); lobe.surprise(tl, cue('w7:hundred'), 0.6);
  // w8: E + 4 is the biggest crowd, and wrong
  fx.pulse(tl, r1.g, cue('w8:picked') - 0.05, { scale: 1.02 });
  const crowd = stamp(world, 'Biggest crowd', { x: 1560, y: ROWY[0], size: 50, color: C.coral, rotate: -6 });
  fx.stamp(tl, crowd, cue('w8:biggest') - 0.05); ctx.sfx('thud', cue('w8:biggest') + 0.12, { gain: 0.45 });
  lobe.lookTo(tl, cue('w8:biggest'), -0.4, 1);
  fx.out(tl, crowd, cue('w8:wrong') - 0.25);
  const wrong = stamp(world, 'Wrong', { x: 1560, y: ROWY[0], size: 96, color: C.coral, rotate: -7 });
  fx.stamp(tl, wrong, cue('w8:wrong') - 0.05); ctx.sfx('thud', cue('w8:wrong') + 0.12, { gain: 0.6 });
  tl.to(b1, { backgroundColor: C.coral, color: C.paper, duration: 0.2 }, cue('w8:wrong'));
  lobe.surprise(tl, cue('w8:wrong'), 0.7);

  // ================================================================ w9: cards back, face-down: remember your cards
  const w9 = cue('w9') - 0.8;
  for (const n of [r1.g, r2.g, r3.g, b1, b2, b3, l3, wrong]) fx.out(tl, n, w9, { y: 0 });
  cards.forEach((c, i) => tl.to(c, { x: CX[i], y: CY, scale: 1, duration: 0.6, ease: 'power3.inOut' }, w9 + 0.1 + i * 0.04));
  tl.to(lobe, { x: 1690, y: 600, scale: 1, duration: 0.6, ease: 'power3.inOut' }, w9 + 0.1);
  cards.forEach((c, i) => {
    const at = cue('w9:telling') - 0.1 + i * 0.3;
    flipTo(tl, c, at, '?', { color: C.sun, size: 150 });
    tl.set(c.body, { backgroundColor: BACK }, at + 0.25);
    ctx.sfx('swish', at, { gain: 0.35, pitch: i });
  });
  lobe.lookTo(tl, cue('w9:telling'), -1, 0); lobe.squint(tl, cue('w9:yet') - 0.1, 0.7, 0.35);
  const ansEnd = label(world, 'ANSWER: AT THE END', { x: 960, y: 250, size: 52, color: C.paper, cls: 't-mono' });
  fx.in(tl, ansEnd, cue('w9:end') - 0.2);
  const twoSec = label(world, 'IN ABOUT 2 SECONDS', { x: 960, y: 855, size: 60, color: C.sun, cls: 't-display' });
  fx.in(tl, twoSec, cue('w9:two') - 0.15); ctx.sfx('tick', cue('w9:two') - 0.1, { gain: 0.5 });
  fx.out(tl, twoSec, cue('w9:Keep') - 0.3);
  const keep = label(world, 'REMEMBER YOUR CARDS', { x: 960, y: 855, size: 64, color: C.cyan, cls: 't-display' });
  fx.in(tl, keep, cue('w9:Keep') - 0.1);
  lobe.blink(tl, cue('w9:seconds') + 0.3);
  cam.drift(tl, cue('w9'), cue('w10') - cue('w9'), 0.035);

  // ================================================================ w10: the cards slide off; what do you test?
  const w10 = cue('w10') - 0.1;
  fx.out(tl, ansEnd, w10); fx.out(tl, keep, w10);
  cards.forEach((c, i) => tl.to(c, { x: -320, duration: 0.6, ease: 'power3.in' }, w10 + i * 0.07));
  ctx.sfx('whoosh', w10 + 0.1, { gain: 0.5 });
  tl.to(lobe, { x: 1300, y: 560, scale: 1.45, duration: 0.8, ease: 'power3.inOut' }, w10 + 0.2);
  lobe.lookTo(tl, w10 + 0.3, -0.3, 0.2); lobe.squint(tl, cue('w10:trap') - 0.1, 0.8, 0.4);
  const test = keyPhrase(world, 'What do you *test*?', { x: 640, y: 560, size: 112 });
  fx.in(tl, test, cue('w10:what') - 0.2); ctx.sfx('pop', cue('w10:test') - 0.05, { gain: 0.5 });
  lobe.lookTo(tl, cue('w10:what'), -1, 0); lobe.blink(tl, cue('w10:test') + 0.4);
}
