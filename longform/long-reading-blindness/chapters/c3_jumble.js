// Chapter 3 (Test 3 / 6): the jumbled "Cambridge" paragraph (middle letters), then first letters swapped; the myth;
// Rayner's eye-tracking costs; loose letter coding; the short words that were never jumbled.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, label, keyPhrase, tag, Lobe, fx, svgLayer, canvas2d, card, stamp, figure } from '/engine/js/kit.js';
import { stillPanel, textCard, JUMBLE_MID, JUMBLE_START, chip, box } from './lib/parts.js';

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), calm = ctx.layer('calm', 25), stim = ctx.layer('stim', 30), ui = ctx.layer('ui', 40);
  for (const l of [world, lobeL, calm, stim, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  const tg = tag(ui, 'Test 3 / 6'); fx.fadeIn(tl, tg, 0.15, 0.3); fx.fadeOut(tl, tg, cue('u1') - 0.3);
  tl.to(tg, { autoAlpha: 1, duration: 0.3 }, cue('j2') + 0.2); fx.fadeOut(tl, tg, cue('u2') - 0.3);
  const lRead = label(world, 'READ THIS', { x: 960, y: 480, size: 72, color: C.cyan, cls: 't-display' });
  fx.in(tl, lRead, cue('j1:read') - 0.15); fx.out(tl, lRead, cue('u1') - 0.45);

  // ------------------------------------------------------------ u1: the middle-jumbled paragraph
  const panel = stillPanel(calm);
  tl.to(panel, { autoAlpha: 1, duration: 0.35, ease: 'none' }, cue('u1') - 0.4);
  tl.to(panel, { autoAlpha: 0, duration: 0.4, ease: 'none' }, cue('j2') + 0.2);
  tl.to(panel, { autoAlpha: 1, duration: 0.35, ease: 'none' }, cue('u2') - 0.45);
  tl.to(panel, { autoAlpha: 0, duration: 0.4, ease: 'none' }, cue('j4:crack') - 0.2);
  const S = el('div', 'layer'); stim.appendChild(S);
  const c1 = textCard(S, JUMBLE_MID, { x: 960, y: 520, w: 1640, h: 420, size: 64 });
  gsap.set(c1, { autoAlpha: 0 }); tl.to(c1, { autoAlpha: 1, duration: 0.2, ease: 'none' }, cue('u1') - 0.15);
  // j2: card shrinks up; email, 2003, "CAMBRIDGE STUDY"
  tl.to(c1, { y: 330, scale: 0.62, duration: 0.6, ease: 'power3.inOut' }, cue('j2:version') - 0.3);
  const env = box(world, 520, 740, 300, 210); const es = svgLayer(env, { w: 300, h: 210 });
  es.append(svg('rect', { x: 10, y: 10, width: 280, height: 190, rx: 18, fill: C.paper }), svg('path', { d: 'M18 26 L150 120 L282 26', fill: 'none', stroke: '#CFC9BC', 'stroke-width': 12, 'stroke-linejoin': 'round' }));
  fx.in(tl, env, cue('j2:email') - 0.15); ctx.sfx('whoosh', cue('j2:email') - 0.15, { gain: 0.35 });
  const l03 = label(world, '2003', { x: 520, y: 890, size: 64, color: C.cyan, cls: 't-mono' }); fx.in(tl, l03, cue('j2:thousand') - 0.15);
  const camb = chip(world, 'A CAMBRIDGE STUDY', { x: 1240, y: 740, w: 760, h: 130, size: 70, color: C.paper });
  fx.in(tl, camb, cue('j2:cambridge') - 0.15); ctx.sfx('pop', cue('j2:cambridge') - 0.15, { gain: 0.4 });
  const ord = label(world, 'ORDER DOESN’T MATTER?', { x: 1240, y: 880, size: 52, color: C.sun, cls: 't-display' });
  fx.in(tl, ord, cue('j2:order') - 0.1);
  const J3 = cue('j3') - 0.35;
  [c1, env, l03, camb, ord].forEach((n) => fx.out(tl, n, J3));

  // ------------------------------------------------------------ u2: first letters swapped
  const lRead2 = label(world, 'NOW THIS ONE', { x: 960, y: 480, size: 72, color: C.cyan, cls: 't-display' });
  fx.in(tl, lRead2, cue('j3') - 0.1); fx.out(tl, lRead2, cue('u2') - 0.45);
  const c2 = textCard(S, JUMBLE_START, { x: 960, y: 520, w: 1640, h: 420, size: 64 });
  gsap.set(c2, { autoAlpha: 0 }); tl.to(c2, { autoAlpha: 1, duration: 0.2, ease: 'none' }, cue('u2') - 0.15);
  const kHard = keyPhrase(S, 'Much _harder_', { x: 960, y: 880, size: 110 });
  fx.in(tl, kHard, cue('j4:much') - 0.15); fx.out(tl, kHard, cue('j4:crack') - 0.3);
  ctx.sfx('thud', cue('j4:much') - 0.1, { gain: 0.35 });
  tl.to(c2, { y: 330, scale: 0.62, duration: 0.6, ease: 'power3.inOut' }, cue('j4:first') - 0.3);
  const lFirst = label(world, 'FIRST LETTERS MOVED', { x: 960, y: 560, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lFirst, cue('j4:first') - 0.1); fx.out(tl, lFirst, cue('j4:second') - 0.3);
  fx.out(tl, c2, cue('j4:second') - 0.35);
  // "there was no Cambridge study": the chip again, stamped; a researcher searching, finding nothing
  const camb2 = chip(world, 'A CAMBRIDGE STUDY', { x: 960, y: 330, w: 760, h: 130, size: 70, color: C.paper });
  fx.in(tl, camb2, cue('j4:second') - 0.1);
  const st = stamp(world, 'NEVER EXISTED', { x: 960, y: 480, size: 100 }); fx.stamp(tl, st, cue('j4:no') - 0.05);
  ctx.sfx('thud', cue('j4:no') - 0.05, { gain: 0.5 });
  const res = figure(world, { x: 760, y: 740, size: 220, color: C.cyan }); fx.in(tl, res, cue('j4:researcher') - 0.15);
  const mg = box(world, 1040, 700, 220, 220); const ms = svgLayer(mg, { w: 260, h: 260 });
  ms.append(svg('circle', { cx: 110, cy: 110, r: 70, fill: 'rgba(163,239,255,.18)', stroke: C.paper, 'stroke-width': 16 }), svg('line', { x1: 160, y1: 160, x2: 235, y2: 235, stroke: C.paper, 'stroke-width': 22, 'stroke-linecap': 'round' }));
  fx.in(tl, mg, cue('j4:looking') - 0.15);
  tl.to(mg, { x: '+=60', y: '-=30', duration: 0.6, yoyo: true, repeat: 3, ease: 'power1.inOut' }, cue('j4:looking'));
  const nothing = label(world, 'NOTHING', { x: 1300, y: 700, size: 64, color: C.coral, cls: 't-display' }); fx.in(tl, nothing, cue('j4:nothing') - 0.1);
  const J5 = cue('j5') - 0.35;
  [camb2, st, res, mg, nothing].forEach((n) => fx.out(tl, n, J5));

  // ------------------------------------------------------------ j5: Rayner: the cost of jumbling
  const kOrd = keyPhrase(world, 'Order *matters*', { x: 960, y: 200, size: 120 });
  fx.in(tl, kOrd, cue('j5:order') - 0.15); fx.out(tl, kOrd, cue('j5:keith') - 0.4);
  const lKR = label(world, 'KEITH RAYNER', { x: 960, y: 150, size: 56, color: C.cyan, cls: 't-mono' }); fx.in(tl, lKR, cue('j5:keith') - 0.1);
  // an eye icon tracking
  const eye = box(world, 960, 300, 220, 140); const eyS = svgLayer(eye, { w: 220, h: 140 });
  eyS.append(svg('path', { d: 'M10 70 Q110 0 210 70 Q110 140 10 70 Z', fill: C.paper }), svg('circle', { cx: 110, cy: 70, r: 34, fill: '#1C9CC4' }), svg('circle', { cx: 110, cy: 70, r: 15, fill: C.ink }));
  fx.in(tl, eye, cue('j5:tracked') - 0.15); fx.out(tl, eye, cue('j5:middle') - 0.4);
  const ROWS = [
    ['j5:middle', 'PROBELM', 'MIDDLE', 11, 'ABOUT A TENTH'],
    ['j5:last', 'PROBLME', 'END', 26, 'ABOUT A QUARTER'],
    ['j5:first', 'RPOBLEM', 'START', 36, 'OVER A THIRD'],
  ];
  const rowsL = el('div', 'layer'); world.appendChild(rowsL);
  const slow = label(rowsL, 'SLOWER READING', { x: 1100, y: 290, size: 48, color: C.coral, cls: 't-mono' }); fx.in(tl, slow, cue('j5:slowed') - 0.1);
  ROWS.forEach(([at, w, name, pct, txt], i) => {
    const y = 420 + i * 170;
    const word = label(rowsL, w, { x: 480, y, size: 72, color: C.paper, cls: 't-display' });
    const nm = label(rowsL, name, { x: 480, y: y + 62, size: 48, color: C.cyan, cls: 't-mono' });
    const bar = el('div', 'abs', { left: '760px', top: y - 34 + 'px', width: pct * 19 + 'px', height: '68px', background: C.coral, borderRadius: '0 34px 34px 0', transformOrigin: '0 50%' });
    rowsL.appendChild(bar); gsap.set(bar, { scaleX: 0 });
    const tx = label(rowsL, txt, { x: 760 + pct * 19 + 30, y, size: 52, color: C.paper, cls: 't-display', align: 'left' }); gsap.set(tx, { xPercent: 0 });
    fx.in(tl, word, cue(at) - 0.2); fx.in(tl, nm, cue(at) - 0.1);
    tl.to(bar, { scaleX: 1, duration: 0.7, ease: 'power3.out' }, cue(at) + 0.2); fx.in(tl, tx, cue(at) + 0.6);
    ctx.sfx('rise', cue(at) + 0.2, { gain: 0.3, pitch: i * 2 });
  });
  const J6 = cue('j6') - 0.35;
  fx.out(tl, rowsL, J6); fx.out(tl, lKR, J6);

  // ------------------------------------------------------------ j6: loose letters, outer ones pinned, context fills in
  const WORD = 'PROBLEM'.split(''), TX = (i) => 960 + (i - 3) * 150;
  const tiles = WORD.map((ch, i) => {
    const outer = i === 0 || i === WORD.length - 1;
    const c = chip(world, ch, { x: TX(i), y: 420, w: 130, h: 150, size: 104, color: outer ? C.ink : C.paper, fill: outer ? C.sun : C.ink3 });
    c.style.borderRadius = '22px'; fx.in(tl, c, cue('j6') - 0.15 + i * 0.05); return c;
  });
  ctx.sfx('tick', cue('j6') - 0.15, { gain: 0.3 });
  // "rough sense of which letters are there": the middle letters drift and swap places (slow)
  const mids = tiles.slice(1, -1);
  const SW = cue('j6:rough') - 0.1;
  const PERM = [3, 5, 1, 4, 2], JY = [400, 445, 395, 440, 410];
  mids.forEach((m, k) => {
    tl.to(m, { x: TX(PERM[k]), y: JY[k], duration: 0.7, ease: 'power3.inOut' }, SW + k * 0.12);
    tl.to(m, { x: TX(k + 1), y: 420, duration: 0.7, ease: 'power3.inOut' }, cue('j6:sentence') - 0.2 + k * 0.08);
  });
  ctx.sfx('swish', SW, { gain: 0.3 }); ctx.sfx('swish', cue('j6:sentence') - 0.2, { gain: 0.3, pitch: 3 });
  const lRough = label(world, 'ROUGHLY WHICH LETTERS', { x: 960, y: 600, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lRough, cue('j6:rough') - 0.1); fx.out(tl, lRough, cue('j6:first') - 0.3);
  tl.to([tiles[0], tiles[6]], { scale: 1.15, duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('j6:first') - 0.1);
  const lW = label(world, 'FIRST + LAST: EXTRA WEIGHT', { x: 960, y: 600, size: 52, color: C.sun, cls: 't-mono' });
  fx.in(tl, lW, cue('j6:first') - 0.1); fx.out(tl, lW, cue('j6:sentence') - 0.3);
  const kFill = keyPhrase(world, 'The sentence *fills* *in*', { x: 960, y: 760, size: 110 });
  fx.in(tl, kFill, cue('j6:sentence') - 0.15); fx.out(tl, kFill, cue('j6:look') - 0.35);
  ctx.sfx('shimmer', cue('j6:sentence') - 0.1, { gain: 0.35 });
  tiles.forEach((n, i) => fx.out(tl, n, cue('j6:look') - 0.4 + i * 0.03));
  // the jumbled paragraph again: short words light cyan
  const c3 = textCard(world, JUMBLE_MID, { x: 960, y: 500, w: 1640, h: 420, size: 64 });
  fx.in(tl, c3, cue('j6:look') - 0.2, { from: 0.92 });
  const shorts = c3.wordSpans.filter((w) => w.word.replace(/[^A-Za-z]/g, '').length < 4);
  tl.to(shorts, { color: '#1C9CC4', duration: 0.3, stagger: 0.05 }, cue('j6:short') - 0.1);
  const lNot = label(world, 'NEVER JUMBLED', { x: 960, y: 830, size: 60, color: C.cyan, cls: 't-display' }); fx.in(tl, lNot, cue('j6:jumbled') - 0.1);
  fx.out(tl, c3, cue('j7') - 0.35); fx.out(tl, lNot, cue('j7') - 0.35);

  // ------------------------------------------------------------ j7: Lobe; the spot your eyes point at
  const lobe = Lobe(lobeL, { x: 1500, y: 600, size: 320 }); lobe.idle(ctx); lobe.look(-0.7, 0);
  fx.in(tl, lobe, cue('j7') - 0.2, { dur: 0.45 });
  const kWork = keyPhrase(world, '*Hidden* work', { x: 700, y: 450, size: 120 });
  fx.in(tl, kWork, cue('j7:hides') - 0.15); fx.out(tl, kWork, cue('j7:stranger') - 0.35);
  lobe.blink(tl, cue('j7:work'));
  const dotC = canvas2d(world); const D0 = cue('j7:spot') - 0.15;
  ctx.onFrame((t) => {
    const g = dotC.g; g.clearRect(0, 0, 1920, 1080); if (t < D0) return;
    const u = clamp((t - D0) / 0.3);
    g.fillStyle = C.sun; g.beginPath(); g.arc(700, 520, 26 * u, 0, Math.PI * 2); g.fill();
    const ph = ((t - D0) % 1.4) / 1.4; g.strokeStyle = `rgba(255,210,63,${0.6 * (1 - ph)})`; g.lineWidth = 5; g.beginPath(); g.arc(700, 520, 30 + 60 * ph, 0, Math.PI * 2); g.stroke();
  });
  ctx.sfx('pop', D0, { gain: 0.4, pitch: 6 });
  lobe.lookTo(tl, D0, -1, 0); lobe.surprise(tl, cue('j7:right') - 0.1, 0.4);
}
