// Chapter 4: the trick cards (Experiment 3 / 5).
// k1 a fanned deck; k2 the still panel fades in, the fan leaves; deal: five cards one at a time in the same place
// (9 clubs, 3 hearts, 6 of SPADES IN RED, 8 diamonds, 2 spades), each 0.72 s, 0.18 s gaps, 0.9 s period
// (1.11 onsets per second). k3 five face-down slots, the third outlined sun. k4 the guesses, then the real card.
// k5 "red six of spades", NOT IN ANY DECK. k6 Lobe approves. k7 1949, Bruner and Postman, 28 students, the viewing
// box with a shutter opening longer and longer. k8 30 ms vs 4x, then 1 in 10 still missed at 1 s. k9 named a
// normal card, 27 of 28, the purple six. k9b "is it even a card?". k10 MIXED vs SORTED, expectation first. k11 bridge.
import { C, el, svg } from '/engine/js/core.js';
import { background, headline, label, keyPhrase, tag, thinkRing, Lobe, fx, svgLayer, stamp, figure, arrow } from '/engine/js/kit.js';
import { playingCard, cardBack, stillPanel, bubble, eyeIcon, PURPLE } from './lib/cards.js';

const DEAL = [['9', 'C'], ['3', 'H'], ['6', 'S', C.coral], ['8', 'D'], ['2', 'S']];

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const calm = ctx.layer('calm', 5), world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  for (const l of [calm, world, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const B = (id) => ctx.beat(id);
  const frame = (t) => Math.round((ctx.T0 + t) * 60) / 60 - ctx.T0;           // snap to a whole 60 fps frame
  const sw = svgLayer(world);

  // ------------------------------------------------------------ k1: the deck
  const t3 = tag(ui, 'Experiment 3 / 5'); fx.fadeIn(tl, t3, cue('k1') - 0.2, 0.4); fx.fadeOut(tl, t3, cue('k2') - 0.1, 0.3);
  const lobe = Lobe(world, { x: 1540, y: 560, size: 300 }); lobe.idle(ctx, { amp: 7 }); lobe.look(-0.8, 0.1);
  fx.in(tl, lobe, 0.25); lobe.blink(tl, 2.2); lobe.surprise(tl, cue('k1:faster') - 0.05, 0.5); lobe.blink(tl, 5.2); lobe.blink(tl, 7.6);
  fx.out(tl, lobe, cue('k2') - 0.05);
  const faster = keyPhrase(world, '*Faster*', { x: 760, y: 540, size: 150 });
  fx.in(tl, faster, cue('k1:faster') - 0.12); fx.out(tl, faster, cue('k1:five') - 0.3);
  const fan = [0, 1, 2, 3, 4].map((i) => {
    const d = i - 2;
    const c = cardBack(world, { x: 760 + d * 105, y: 520 + d * d * 10, w: 200, rotate: d * 8 });
    fx.in(tl, c, cue('k1:five') - 0.15, { dur: 0.32 });
    tl.to(c, { y: '-=26', duration: 0.14, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('k1:one') - 0.05 + i * 0.12);
    return c;
  });
  ctx.sfx('swish', cue('k1:five') - 0.15, { gain: 0.45 });
  const k5c = keyPhrase(world, '*5* cards', { x: 760, y: 870, size: 88 });
  fx.in(tl, k5c, cue('k1:five') - 0.1); fx.out(tl, k5c, cue('k1:Name') - 0.25);
  const loud = keyPhrase(world, 'Name them *out* *loud*', { x: 760, y: 870, size: 88 });
  fx.in(tl, loud, cue('k1:Name') - 0.1); fx.out(tl, loud, cue('k2') - 0.15);
  lobe.lookTo(tl, cue('k1:Name'), -0.6, 0.5);

  // ------------------------------------------------------------ k2: still panel, the fan leaves
  const panel = stillPanel(ctx, calm, cue('k2') - 0.05, 0.6);
  fan.forEach((c, i) => fx.out(tl, c, cue('k2:Here') - 0.1 + i * 0.05));
  const ready = keyPhrase(world, 'Ready?', { x: 960, y: 540, size: 110 });
  fx.in(tl, ready, cue('k2') - 0.05); fx.out(tl, ready, cue('deal') - 0.45);

  // ------------------------------------------------------------ deal: five cards, one at a time, same place
  const D0 = cue('deal') + 0.1;
  DEAL.forEach(([r, s, col], i) => {
    const c = playingCard(world, { rank: r, suit: s, color: col || null, x: 960, y: 540, w: 300 });
    gsap.set(c, { autoAlpha: 0 });
    const on = frame(D0 + i * 0.9), off = frame(D0 + i * 0.9 + 0.72);
    tl.fromTo(c, { autoAlpha: 0, scale: 0.96 }, { autoAlpha: 1, scale: 1, duration: 0.06, ease: 'none', immediateRender: false }, on);
    tl.set(c, { autoAlpha: 0 }, off);
  });

  // ------------------------------------------------------------ k3: which was the third?
  const slots = [0, 1, 2, 3, 4].map((i) => {
    const c = cardBack(world, { x: 960 + (i - 2) * 200, y: 500, w: 160, shadow: true });
    fx.in(tl, c, cue('k3') - 0.1, { dur: 0.3, y: 0 });
    fx.out(tl, c, cue('k4') - 0.15);
    return c;
  });
  const hiRect = svg('rect', { x: 960 - 96, y: 500 - 128, width: 192, height: 256, rx: 22, fill: 'none', stroke: C.sun, 'stroke-width': 9, opacity: 0 });
  sw.appendChild(hiRect);
  tl.to(hiRect, { opacity: 1, duration: 0.2 }, cue('k3:third') - 0.1); tl.to(hiRect, { opacity: 0, duration: 0.2 }, cue('k4') - 0.15);
  tl.to(slots[2], { y: '-=24', duration: 0.3, ease: 'back.out(2)' }, cue('k3:third') - 0.1);
  tl.to(hiRect, { attr: { y: 500 - 128 - 24 }, duration: 0.3, ease: 'back.out(2)' }, cue('k3:third') - 0.1);
  const q3 = headline(world, '*?*', { x: 960, y: 476, size: 150, width: 200 });
  fx.in(tl, q3, cue('k3:third') + 0.05); fx.out(tl, q3, cue('k4') - 0.15);
  const ring3 = thinkRing(world, { x: 960, y: 770, r: 36, width: 9 }); gsap.set(ring3, { autoAlpha: 0 });
  const kEnd = B('k3').e;
  tl.to(ring3, { autoAlpha: 1, duration: 0.15 }, kEnd); ring3.run(tl, kEnd + 0.05, cue('k4') - kEnd - 0.2); tl.to(ring3, { autoAlpha: 0, duration: 0.15 }, cue('k4') - 0.15);
  fx.fadeOut(tl, panel, cue('k4') - 0.1, 0.7);

  // ------------------------------------------------------------ k4: the guesses, then the real card
  const t3b = tag(ui, 'Experiment 3 / 5'); fx.fadeIn(tl, t3b, cue('k4') + 0.3, 0.4); fx.fadeOut(tl, t3b, cue('k11') - 0.3, 0.3);
  const g1 = playingCard(world, { rank: '6', suit: 'H', x: 420, y: 520, w: 200, rotate: -4 });
  const g2 = playingCard(world, { rank: '6', suit: 'S', x: 1500, y: 520, w: 200, rotate: 4 });
  fx.in(tl, g1, cue('k4:hearts') - 0.15); fx.in(tl, g2, cue('k4:spades') - 0.15);
  ctx.sfx('pop', cue('k4:hearts') - 0.1, { gain: 0.45 }); ctx.sfx('pop', cue('k4:spades') - 0.1, { gain: 0.45, pitch: 3 });
  const qa = headline(world, '~?~', { x: 420, y: 760, size: 90, width: 200 }), qb = headline(world, '~?~', { x: 1500, y: 760, size: 90, width: 200 });
  fx.in(tl, qa, cue('k4:hearts')); fx.in(tl, qb, cue('k4:spades'));
  for (const n of [g1, g2, qa, qb]) fx.out(tl, n, cue('k5') - 0.2);
  const real = playingCard(world, { rank: '6', suit: 'S', color: C.coral, x: 960, y: 500, w: 300 });
  fx.in(tl, real, cue('k4:Here') - 0.12, { from: 0.85 }); ctx.sfx('swish', cue('k4:Here') - 0.15, { gain: 0.5 });

  // ------------------------------------------------------------ k5: red six of spades, not in any deck
  const lab5 = label(world, 'RED SIX OF SPADES', { x: 960, y: 800, size: 56, color: C.cyan, cls: 't-mono', weight: 700 });
  fx.in(tl, lab5, cue('k5:spades') - 0.1);
  fx.pulse(tl, real, cue('k5:red') - 0.05, { scale: 1.08, dur: 0.4 });
  const st5 = stamp(world, 'Not in any deck', { x: 1450, y: 330, size: 74, color: C.coral, rotate: 8 });
  fx.stamp(tl, st5, cue('k5:exist') - 0.05); ctx.sfx('thud', cue('k5:exist') + 0.12, { gain: 0.5 });
  fx.out(tl, st5, cue('k6:Plenty') - 0.2);

  // ------------------------------------------------------------ k6: Lobe approves
  const lobe6 = Lobe(world, { x: 420, y: 540, size: 300 }); lobe6.idle(ctx, { amp: 7, phase: 1 }); lobe6.look(0.8, -0.1);
  fx.in(tl, lobe6, cue('k6:caught') - 0.3);
  lobe6.squint(tl, cue('k6:well') - 0.05, 0.9, 0.4); lobe6.blink(tl, cue('k6:Plenty') + 0.4);
  const chk = svg('path', { d: 'M350 270 L395 315 L490 210', fill: 'none', stroke: C.mint, 'stroke-width': 18, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  sw.appendChild(chk); fx.draw(tl, chk, cue('k6:done') - 0.15, 0.35); tl.to(chk, { opacity: 0, duration: 0.2 }, cue('k6:Plenty') - 0.2);
  ctx.sfx('ding', cue('k6:done') - 0.05, { gain: 0.4 });
  const plenty = keyPhrase(world, '*Plenty* miss it', { x: 960, y: 900, size: 76 });
  fx.out(tl, lab5, cue('k6:Plenty') - 0.25);
  fx.in(tl, plenty, cue('k6:Plenty') - 0.1);
  for (const n of [real, lobe6, plenty]) fx.out(tl, n, cue('k7') - 0.3);

  // ------------------------------------------------------------ k7: 1949, Bruner and Postman, 28 students, the box
  const y49 = headline(world, '*1949*', { x: 960, y: 450, size: 220, width: 900 });
  fx.in(tl, y49, cue('k7:nineteen') - 0.15); ctx.sfx('pop', cue('k7:nineteen') - 0.1, { gain: 0.5 });
  tl.to(y49, { y: 160, scale: 0.5, duration: 0.6, ease: 'power3.inOut' }, cue('k7:Two') - 0.3);
  const res = [[640, 'JEROME BRUNER', 'k7:Jerome'], [1280, 'LEO POSTMAN', 'k7:Leo']].map(([x, name, c]) => {
    const f = figure(world, { x, y: 470, size: 230, color: C.cyan });
    fx.in(tl, f, cue('k7:psychologists') - 0.15 + (x > 900 ? 0.12 : 0));
    const n = label(world, name, { x, y: 660, size: 54, color: C.cyan, cls: 't-mono', weight: 700 });
    fx.in(tl, n, cue(c) - 0.1);
    fx.out(tl, f, cue('k7:showed') - 0.3); fx.out(tl, n, cue('k7:showed') - 0.3);
    return f;
  });
  // 28 students (pawns, 7 x 4) on the left
  const pawns28 = [];
  for (let i = 0; i < 28; i++) {
    const p = figure(world, { x: 230 + (i % 7) * 82, y: 380 + Math.floor(i / 7) * 100, size: 74, color: C.paper });
    fx.in(tl, p, cue('k7:twenty-eight') - 0.2 + i * 0.012, { dur: 0.26, y: 10 }); pawns28.push(p);
  }
  const n28 = headline(world, '*28*', { x: 476, y: 820, size: 120, width: 300 });
  fx.in(tl, n28, cue('k7:twenty-eight') - 0.1);
  // a card "like this" in the middle, then the viewing box on the right
  const like = playingCard(world, { rank: '6', suit: 'S', color: C.coral, x: 960, y: 520, w: 150 });
  fx.in(tl, like, cue('k7:cards') - 0.1);
  tl.to(like, { x: 1380, y: 500, scale: 0.6, autoAlpha: 0, duration: 0.45, ease: 'power3.in' }, cue('k7:flashes') - 0.55);
  const BX = 1380, BY = 500;
  const box = el('div', '', { width: '520px', height: '400px', background: '#060A1C', borderRadius: '34px', boxShadow: '0 30px 56px rgba(2,4,14,.55), inset 3px 3px 0 rgba(120,140,255,.28)' });
  world.appendChild(box); gsap.set(box, { x: BX - 260, y: BY - 200 }); box.classList.add('abs');
  const win = el('div', 'abs', { left: '150px', top: '60px', width: '220px', height: '280px', borderRadius: '18px', background: '#141B3E', overflow: 'hidden' });
  box.appendChild(win);
  const inCard = playingCard(win, { rank: '6', suit: 'S', color: C.coral, x: 110, y: 140, w: 150, shadow: false });
  const shL = el('div', 'abs', { left: 0, top: 0, width: '110px', height: '280px', background: '#2A3468' });
  const shR = el('div', 'abs', { left: '110px', top: 0, width: '110px', height: '280px', background: '#2A3468' });
  win.append(shL, shR);
  box.appendChild(el('div', 'abs', { left: '236px', top: '18px', width: '48px', height: '24px', borderRadius: '12px', background: C.sun, opacity: 0.85 }));
  fx.in(tl, box, cue('k7:in') - 0.15, { y: 0, from: 0.85 });
  // shutter openings: 1/100 s first, then longer and longer (period 0.85 s: at most 1.18 card onsets per second)
  const opens = [0.02, 0.09, 0.18, 0.3, 0.46];
  const lens = [];
  opens.forEach((d, i) => {
    const on = frame(cue('k7:flashes') + i * 0.85), dd = Math.max(2 / 60, frame(on + d) - on);
    tl.set(shL, { x: -110 }, on); tl.set(shR, { x: 110 }, on);
    tl.set(shL, { x: 0 }, on + dd); tl.set(shR, { x: 0 }, on + dd);
  });
  const lb = label(world, '1/100 s', { x: BX, y: 770, size: 56, color: C.cyan, cls: 't-mono', weight: 700 });
  fx.in(tl, lb, cue('k7:hundredth') - 0.15);
  const barTrack = el('div', 'abs', { left: BX - 220 + 'px', top: '840px', width: '440px', height: '16px', borderRadius: '8px', background: 'rgba(244,241,234,.14)' });
  const barFill = el('div', 'abs', { left: 0, top: 0, width: '440px', height: '16px', borderRadius: '8px', background: C.sun, transformOrigin: '0 50%' });
  barTrack.appendChild(barFill); world.appendChild(barTrack); gsap.set(barFill, { scaleX: 0.03 });
  fx.fadeIn(tl, barTrack, cue('k7:hundredth') - 0.1, 0.3);
  opens.forEach((d, i) => tl.to(barFill, { scaleX: 0.03 + (d / 0.46) * 0.97, duration: 0.25, ease: 'power2.out' }, cue('k7:flashes') + i * 0.85));
  const k7out = cue('k8') - 0.3;
  for (const n of [y49, box, lb, barTrack, n28, ...pawns28]) fx.out(tl, n, k7out);

  // ------------------------------------------------------------ k8: 30 ms vs 4x, then 1 in 10 at 1 s
  const BX0 = 470, U = 300;
  const rowN = label(world, 'NORMAL', { x: 280, y: 400, size: 60, cls: 't-display' });
  const rowT = label(world, 'TRICK', { x: 280, y: 590, size: 60, cls: 't-display', color: C.coral });
  const barN = el('div', 'abs', { left: BX0 + 'px', top: '362px', width: U + 'px', height: '76px', borderRadius: '14px', background: C.cyan, transformOrigin: '0 50%' });
  world.appendChild(barN);
  const segs = [0, 1, 2, 3].map((k) => { const s = el('div', 'abs', { left: BX0 + k * U + 'px', top: '552px', width: U - 8 + 'px', height: '76px', borderRadius: '14px', background: C.coral, transformOrigin: '0 50%' }); world.appendChild(s); return s; });
  const vN = label(world, 'about 30 ms', { x: BX0 + U + 40, y: 400, size: 56, cls: 't-body' }); gsap.set(vN, { xPercent: 0 });
  const v4 = headline(world, '_4×_', { x: BX0 + 4 * U + 90, y: 594, size: 110, width: 200 });
  fx.fadeIn(tl, rowN, cue('k8') - 0.1, 0.25); gsap.set(barN, { scaleX: 0 }); tl.to(barN, { scaleX: 1, duration: 0.5, ease: 'power3.out' }, cue('k8:Normal'));
  fx.in(tl, vN, cue('k8:thirty') - 0.1);
  fx.fadeIn(tl, rowT, cue('k8:Trick') - 0.1, 0.25);
  segs.forEach((s, k) => { gsap.set(s, { scaleX: 0 }); tl.to(s, { scaleX: 1, duration: 0.3, ease: 'power2.out' }, cue('k8:took') - 0.1 + k * ((cue('k8:four') - cue('k8:took') + 0.3) / 3)); });
  fx.in(tl, v4, cue('k8:four') + 0.25);
  ctx.sfx('rise', cue('k8:four') - 0.1, { gain: 0.3 });
  const k8b = cue('k8:full') - 0.15;
  for (const n of [rowN, rowT, barN, ...segs, vN, v4]) fx.out(tl, n, k8b);
  const ten = [];
  for (let i = 0; i < 10; i++) {
    const c = playingCard(world, { rank: '6', suit: 'S', color: C.coral, x: 960 + (i - 4.5) * 150, y: 430, w: 120 });
    fx.in(tl, c, cue('k8:full') + 0.1, { dur: 0.3 }); ten.push(c);
  }
  const at1 = label(world, 'AT 1 S', { x: 960, y: 190, size: 56, color: C.cyan, cls: 't-mono', weight: 700 });
  fx.in(tl, at1, cue('k8:second') - 0.15);
  const miss = cardBack(world, { x: 960 + (6 - 4.5) * 150, y: 430, w: 120 }); gsap.set(miss, { autoAlpha: 0 });
  tl.to(ten[6], { autoAlpha: 0, duration: 0.2 }, cue('k8:one') - 0.05); tl.to(miss, { autoAlpha: 1, duration: 0.2 }, cue('k8:one') - 0.05);
  const mRing = svg('rect', { x: 960 + 1.5 * 150 - 74, y: 430 - 98, width: 148, height: 196, rx: 18, fill: 'none', stroke: C.coral, 'stroke-width': 8, opacity: 0 });
  sw.appendChild(mRing); tl.to(mRing, { opacity: 1, duration: 0.2 }, cue('k8:one') - 0.05);
  const in10 = headline(world, '*1* in 10', { x: 960, y: 700, size: 130, width: 900 });
  fx.in(tl, in10, cue('k8:one') - 0.1);
  const still = label(world, 'still missed', { x: 960, y: 830, size: 56, color: C.coral, cls: 't-body' });
  fx.in(tl, still, cue('k8:missed') - 0.15);
  const k9o = cue('k9') - 0.3;
  for (const n of [...ten, miss, at1, in10, still]) fx.out(tl, n, k9o);
  tl.to(mRing, { opacity: 0, duration: 0.2 }, k9o);

  // ------------------------------------------------------------ k9: named a normal card; 27 of 28; purple
  const seen = playingCard(world, { rank: '6', suit: 'S', color: C.coral, x: 620, y: 470, w: 230 });
  fx.in(tl, seen, cue('k9') - 0.05);
  const seenL = label(world, 'SHOWN', { x: 620, y: 700, size: 52, color: C.cyan, cls: 't-mono', weight: 700 });
  fx.in(tl, seenL, cue('k9:waited') - 0.1);
  const wring = thinkRing(world, { x: 960, y: 470, r: 34, width: 9 }); gsap.set(wring, { autoAlpha: 0 });
  tl.to(wring, { autoAlpha: 1, duration: 0.15 }, cue('k9:waited') - 0.1); wring.run(tl, cue('k9:waited'), cue('k9:named') - cue('k9:waited')); tl.to(wring, { autoAlpha: 0, duration: 0.15 }, cue('k9:named') - 0.05);
  const arr9 = arrow(sw, 790, 470, 1120, 470, { color: C.paper, width: 9, bend: 0.1 }); fx.draw(tl, arr9.path, cue('k9:named') - 0.1, 0.35); gsap.set(arr9.head, { opacity: 0 }); tl.to(arr9.head, { opacity: 1, duration: 0.1 }, cue('k9:named') + 0.2);
  const said = playingCard(world, { rank: '6', suit: 'S', x: 1300, y: 470, w: 230 });
  fx.in(tl, said, cue('k9:normal') - 0.15);
  const saidL = label(world, 'NAMED', { x: 1300, y: 700, size: 52, color: C.cyan, cls: 't-mono', weight: 700 });
  fx.in(tl, saidL, cue('k9:normal') - 0.05);
  const k9b1 = cue('k9:Twenty-seven') - 0.35;
  for (const n of [seen, seenL, said, saidL]) fx.out(tl, n, k9b1);
  tl.to(arr9, { opacity: 0, duration: 0.2 }, k9b1);
  const p28 = [];
  for (let i = 0; i < 28; i++) {
    const p = figure(world, { x: 960 + ((i % 14) - 6.5) * 104, y: 380 + Math.floor(i / 14) * 130, size: 92, color: C.paper });
    fx.in(tl, p, cue('k9:Twenty-seven') - 0.15 + i * 0.01, { dur: 0.26, y: 10 }); p28.push(p);
    if (i !== 19) { const sv = p.querySelectorAll('path,circle'); tl.to(sv, { attr: { fill: C.sun }, duration: 0.15 }, cue('k9:Twenty-seven') + 0.25 + i * 0.025); }
  }
  const n27 = headline(world, '*27* of 28', { x: 960, y: 720, size: 140, width: 1000 });
  fx.in(tl, n27, cue('k9:Twenty-seven') - 0.1);
  const once = label(world, 'at least once', { x: 960, y: 850, size: 54, cls: 't-body' });
  fx.in(tl, once, cue('k9:least') - 0.1);
  const k9c = cue('k9:Some') - 0.3;
  for (const n of [...p28, n27, once]) fx.out(tl, n, k9c);
  const cr = playingCard(world, { rank: '6', suit: 'S', color: C.coral, x: 520, y: 480, w: 200, rotate: -5 });
  const cb = playingCard(world, { rank: '6', suit: 'S', x: 1400, y: 480, w: 200, rotate: 5 });
  const cp = playingCard(world, { rank: '6', suit: 'S', color: PURPLE, x: 960, y: 470, w: 270 });
  fx.in(tl, cr, cue('k9:in-between') - 0.15); fx.in(tl, cb, cue('k9:in-between') - 0.15);
  fx.in(tl, cp, cue('k9:purple') - 0.15); ctx.sfx('pop', cue('k9:purple') - 0.1, { gain: 0.45, pitch: 2 });
  const pl = label(world, 'purple?', { x: 960, y: 790, size: 60, color: C.cyan, cls: 't-mono', weight: 700 });
  fx.in(tl, pl, cue('k9:purple') + 0.05);
  const k9bo = cue('k9b') - 0.3;
  for (const n of [cr, cb, cp, pl]) fx.out(tl, n, k9bo);

  // ------------------------------------------------------------ k9b: "is it even a card?"
  const stu = figure(world, { x: 660, y: 640, size: 320, color: C.paper });
  fx.in(tl, stu, cue('k9b:student') - 0.2);
  const tc = playingCard(world, { rank: '6', suit: 'S', color: C.coral, x: 1320, y: 520, w: 240, rotate: 3 });
  fx.in(tl, tc, cue('k9b:trick') - 0.15);
  const bub = bubble(world, { x: 880, y: 290, w: 280, h: 200, tx: 720, ty: 470, kind: 'speech' });
  const bq = headline(world, '?', { x: 880, y: 300, size: 170, width: 260, color: C.ink });
  fx.in(tl, bub, cue('k9b:gave') - 0.15); fx.in(tl, bq, cue('k9b:gave') - 0.05);
  tl.to(tc, { opacity: 0.22, scale: 0.94, rotation: -4, duration: 0.8, ease: 'power2.inOut' }, cue('k9b:whether') - 0.1);
  const tq = headline(world, '_?_', { x: 1320, y: 520, size: 200, width: 300 });
  fx.in(tl, tq, cue('k9b:anymore') - 0.2);
  const k10o = cue('k10') - 0.3;
  for (const n of [stu, tc, bub, bq, tq]) fx.out(tl, n, k10o);

  // ------------------------------------------------------------ k10: mixed vs sorted, expectation first
  const pile = (cx, list, startAt) => list.map(([r, s, col], i) => {
    const c = playingCard(world, { rank: r, suit: s, color: col || null, x: cx - 60 + i * 30, y: 430 - i * 14, w: 170, rotate: -6 + i * 3 });
    fx.in(tl, c, startAt, { dur: 0.3 }); return c;
  });
  const mixed = pile(560, [['9', 'C'], ['6', 'S', C.coral], ['3', 'H'], ['6', 'S', C.coral], ['8', 'D']], cue('k10:slowdown') - 0.2);
  const sorted = pile(1360, [['9', 'C'], ['3', 'H'], ['8', 'D'], ['2', 'S'], ['6', 'S']], cue('k10:slowdown') - 0.2);
  const lM = label(world, 'MIXED', { x: 560, y: 700, size: 64, color: C.coral, cls: 't-display' });
  const lS = label(world, 'SORTED', { x: 1360, y: 700, size: 64, color: C.cyan, cls: 't-display' });
  fx.in(tl, lM, cue('k10:mixed') - 0.1); fx.in(tl, lS, cue('k10:normal') - 0.1);
  const slow = label(world, 'slower', { x: 560, y: 780, size: 54, color: C.coral, cls: 't-body' });
  fx.in(tl, slow, cue('k10:mixed') + 0.3);
  mixed.forEach((c, i) => tl.to(c, { y: '-=18', duration: 0.16, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('k10:mixed') + 0.1 + i * 0.1));
  const first = keyPhrase(world, 'Expectation gets there *first*', { x: 960, y: 890, size: 80 });
  fx.in(tl, first, cue('k10:What') - 0.1); ctx.sfx('pop', cue('k10:first') - 0.05, { gain: 0.4 });
  const k11o = cue('k11') - 0.3;
  for (const n of [...mixed, ...sorted, lM, lS, slow]) fx.out(tl, n, k11o);
  fx.out(tl, first, cue('k11:change') - 0.2);

  // ------------------------------------------------------------ k11: what other people can see (bridge)
  const lobe11 = Lobe(world, { x: 560, y: 560, size: 300 }); lobe11.idle(ctx, { amp: 7, phase: 2 }); lobe11.look(0.3, 0.1);
  fx.in(tl, lobe11, cue('k11') - 0.15);
  lobe11.blink(tl, cue('k11:see') + 0.2); lobe11.lookTo(tl, cue('k11:other') - 0.2, 0.9, 0.2);
  const eye = eyeIcon(world, { x: 560, y: 250, size: 180 });
  fx.in(tl, eye, cue('k11:see') - 0.15); fx.out(tl, eye, cue('k11:It') - 0.1);
  const other = figure(world, { x: 1320, y: 660, size: 300, color: C.paper });
  fx.in(tl, other, cue('k11:other') - 0.2);
  const tb = bubble(world, { x: 1560, y: 330, w: 270, h: 190, tx: 1390, ty: 540, kind: 'thought' });
  fx.in(tl, tb, cue('k11:think') - 0.15);
  const eye2 = eyeIcon(world, { x: 1560, y: 330, size: 170, white: '#E3DFD5' });
  fx.in(tl, eye2, cue('k11:can') - 0.15);
}
