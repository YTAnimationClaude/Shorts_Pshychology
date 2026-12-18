// Chapter 3: the secret rule (2-4-6). Writer B.
// r1 envelope + "2 4 6" follows my rule; r2 empty slots "YOUR TEST?" + think3; r3 10 12 14 / 1 3 5, bubble "UP BY 2?";
// r4 list of yeses + confidence meter; r5 envelope opens: "ANY 3 NUMBERS THAT GO UP", 1 2 3 / 5 50 500 fit;
// r6 1 2 3 -> YES, 6 4 2 -> NO, "Test what could fail"; r7 29 pawns, 6 right first time; r8 ticks pile up, WRONG;
// r9 two circles (UP BY 2 inside GOING UP), 1 2 3 outside the small one; r10 two questions, the four cards come back.
import { C, el, svg } from '/engine/js/core.js';
import { background, label, keyPhrase, headline, tag, thinkRing, Lobe, fx, svgLayer, stamp, figure } from '/engine/js/kit.js';
import { puzzleCard } from './lib/cards.js';
import { safeCue, tile, slot, badge, envelope, textCard, bubble } from './lib/b_parts.js';

export default function build(ctx) {
  const { tl } = ctx; const cue = safeCue(ctx);
  background(ctx);
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), ui = ctx.layer('ui', 20);
  for (const l of [world, lobeL, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const out = (nodes, at) => [].concat(nodes).forEach((n) => fx.out(tl, n, at));

  const tg = tag(ui, 'Puzzle 3 / 7'); fx.fadeIn(tl, tg, 0.25, 0.4);

  const lobe = Lobe(lobeL, { x: 1680, y: 430, size: 230 }); lobe.idle(ctx); lobe.look(-0.9, 0);
  fx.in(tl, lobe, 0.3, { dur: 0.45 });
  [3.0, 8.4, 13.6, 19.2, 26.0, 33.0, 40.5, 46.0, 55.0, 60.5, 67.5, 75.5, 82.0, 90.0, 95.5].forEach((t) => { if (t < ctx.dur - 0.5) lobe.blink(tl, t); });

  // ================================================================ r1: the envelope and 2 4 6
  const env = envelope(world, { x: 400, y: 380 });
  fx.in(tl, env, cue('r1:secret', 0.3) - 0.25); ctx.sfx('swish', cue('r1:secret', 0.3) - 0.25, { gain: 0.5 });
  lobe.lookTo(tl, cue('r1:secret', 0.3), -1, 0);
  const TX = [830, 1020, 1210];
  const t246 = ['2', '4', '6'].map((d, i) => tile(world, d, { x: TX[i], y: 380 }));
  ['r1:Two', 'r1:four', 'r1:six'].forEach((r, i) => { const a = cue(r, 0.6 + i * 0.07) - 0.12; fx.in(tl, t246[i], a); ctx.sfx('pop', a, { pitch: i * 2, gain: 0.5 }); });
  lobe.lookTo(tl, cue('r1:Two', 0.6), -0.8, -0.2);
  const tk1 = badge(world, 'tick', { x: 1375, y: 380 });
  const follows = label(world, 'FOLLOWS MY RULE', { x: 1020, y: 535, size: 52, color: C.cyan });
  fx.in(tl, tk1, cue('r1:follows', 0.85) - 0.05); fx.in(tl, follows, cue('r1:follows', 0.85)); ctx.sfx('ding', cue('r1:follows', 0.85), { gain: 0.45 });

  // ================================================================ r2: your test + think3
  const slots = TX.map((x) => slot(world, { x, y: 720 }));
  slots.forEach((s, i) => fx.in(tl, s, cue('r2:test', 0.3) - 0.15 + i * 0.1));
  lobe.lookTo(tl, cue('r2'), -0.3, 0.3); lobe.lookTo(tl, cue('r2:test', 0.3), -0.8, 0.6);
  const yourTest = label(world, 'YOUR TEST?', { x: 1020, y: 872, size: 56, cls: 't-display', color: C.sun });
  fx.in(tl, yourTest, cue('r2:Which', 0.65) - 0.1);
  const T3s = cue('think3'), T3e = ctx.beat('think3').e;
  const ring3 = thinkRing(world, { x: 1700, y: 860, r: 54 }); gsap.set(ring3, { autoAlpha: 0 });
  tl.to(ring3, { autoAlpha: 1, duration: 0.2 }, T3s); ring3.run(tl, T3s, T3e - T3s); tl.to(ring3, { autoAlpha: 0, duration: 0.2 }, T3e);
  lobe.lookTo(tl, T3s, -0.6, 0.7); lobe.squint(tl, T3s + 0.3, 3.2, 0.35);

  // ================================================================ r3: 10 12 14, then 1 3 5, "UP BY 2?"
  const tA = ['10', '12', '14'].map((d, i) => tile(world, d, { x: TX[i], y: 720 }));
  ['r3:ten', 'r3:twelve', 'r3:fourteen'].forEach((r, i) => { const a = cue(r, 0.05 + i * 0.05) - 0.1; fx.in(tl, tA[i], a); ctx.sfx('pop', a, { pitch: i * 2, gain: 0.45 }); });
  out(tA, cue('r3:Or', 0.27) - 0.15);
  const tB = ['1', '3', '5'].map((d, i) => tile(world, d, { x: TX[i], y: 720 }));
  ['r3:one', 'r3:three', 'r3:five'].forEach((r, i) => { const a = cue(r, 0.3 + i * 0.03) - 0.1; fx.in(tl, tB[i], a); ctx.sfx('pop', a, { pitch: i * 2, gain: 0.45 }); });
  tB.forEach((n, i) => fx.pulse(tl, n, cue('r3:fits', 0.6) + i * 0.08, { scale: 1.08 }));
  const bub = bubble(world, 'UP BY 2?', { x: 1600, y: 160 });
  fx.in(tl, bub, cue('r3:suspect', 0.75) - 0.1); ctx.sfx('pop', cue('r3:suspect', 0.75), { pitch: -2, gain: 0.5 });
  lobe.lookTo(tl, cue('r3:suspect', 0.75), -0.2, -0.8); lobe.squint(tl, cue('r3:Up', 0.88), 0.9, 0.3);

  // ================================================================ r4: yes after yes, confidence rises
  const r4 = cue('r4');
  out([...t246, tk1, follows, ...slots, ...tB, yourTest], r4 - 0.3);
  const LX = [760, 900, 1040];
  const row = (nums, y, at, kind = 'tick') => {
    const ts = nums.map((d, i) => tile(world, d, { x: LX[i], y, w: 130, h: 120, size: 76 }));
    ts.forEach((t, i) => fx.in(tl, t, at + i * 0.08, { dur: 0.3 }));
    const b = badge(world, kind, { x: 1180, y, r: 40 }); fx.in(tl, b, at + 0.35);
    return [...ts, b];
  };
  const rowA = row(['10', '12', '14'], 330, cue('r4:yes', 0.05) - 0.15);
  ctx.sfx('ding', cue('r4:yes', 0.05) + 0.2, { gain: 0.4 });
  const rowB = row(['8', '10', '12'], 490, cue('r4:eight', 0.4) - 0.15);
  ctx.sfx('ding', cue('r4:eight', 0.4) + 0.2, { gain: 0.4, pitch: 2 });
  // confidence meter (sun), rising with each yes
  const meter = el('div', '', { width: '64px', height: '380px' }); world.appendChild(meter);
  const track = el('div', 'abs', { left: 0, top: 0, width: '64px', height: '380px', borderRadius: '32px', background: 'rgba(244,241,234,.14)' });
  const fill = el('div', 'abs', { left: 0, bottom: 0, top: 'auto', width: '64px', height: '380px', borderRadius: '32px', background: C.sun, transformOrigin: '50% 100%' });
  meter.append(track, fill); gsap.set(meter, { x: 1360, y: 230 }); meter.classList.add('abs'); gsap.set(fill, { scaleY: 0.08 });
  const sure = label(world, 'HOW SURE', { x: 1392, y: 668, size: 48, color: C.cyan });
  fx.fadeIn(tl, meter, r4 + 0.1, 0.3); fx.in(tl, sure, r4 + 0.15);
  tl.to(fill, { scaleY: 0.42, duration: 0.5, ease: 'back.out(1.6)' }, cue('r4:yes', 0.05) + 0.2);
  tl.to(fill, { scaleY: 0.7, duration: 0.5, ease: 'back.out(1.6)' }, cue('r4:eight', 0.4) + 0.2);
  tl.to(fill, { scaleY: 0.96, duration: 0.6, ease: 'back.out(1.6)' }, cue('r4:sure', 0.88) - 0.2);
  lobe.lookTo(tl, r4, -1, 0.1);

  // ================================================================ r5: the envelope opens
  const r5 = cue('r5');
  out([...rowA, ...rowB, bub, sure], r5 - 0.2); fx.fadeOut(tl, meter, r5 - 0.2, 0.2);
  const opn = cue('r5:simpler', 0.1);
  tl.to(env.seal, { autoAlpha: 0, duration: 0.15 }, opn - 0.2);
  tl.to(env.flap, { scaleY: -1, duration: 0.35, ease: 'power2.inOut' }, opn - 0.15);
  tl.to(env.letter, { y: -150, duration: 0.45, ease: 'back.out(1.4)' }, opn + 0.15);
  ctx.sfx('swish', opn - 0.15, { gain: 0.5 }); lobe.surprise(tl, opn, 0.8); lobe.lookTo(tl, opn, -1, 0);
  const anyAt = cue('r5:Any', 0.19) - 0.15;
  fx.out(tl, env, anyAt - 0.05);
  const rule = textCard(world, `ANY 3 NUMBERS THAT <span style="background:${C.sun};border-radius:14px;padding:4px 16px 0;margin-left:14px">GO UP</span>`, { x: 960, y: 220, w: 1200, h: 150, size: 74 });
  fx.in(tl, rule, anyAt); ctx.sfx('pop', anyAt, { gain: 0.6 });
  lobe.lookTo(tl, anyAt + 0.2, -1, -0.6);
  const FX = [740, 950, 1160];
  const fitRow = (nums, y, at, tickAt) => {
    const ts = nums.map((d, i) => tile(world, d, { x: FX[i], y, w: 190, h: 150, size: 96 }));
    ts.forEach((t, i) => fx.in(tl, t, at + i * 0.35, { dur: 0.3 }));
    const b = badge(world, 'tick', { x: 1340, y }); fx.in(tl, b, tickAt); ctx.sfx('ding', tickAt, { gain: 0.4 });
    return [...ts, b];
  };
  const fit1 = fitRow(['1', '2', '3'], 470, cue('r5:One', 0.45) - 0.12, cue('r5:fits', 0.6) - 0.05);
  const fit2 = fitRow(['5', '50', '500'], 680, cue('r5:Five', 0.7) - 0.12, cue('r5:fits#2', 0.93) - 0.05);
  lobe.lookTo(tl, cue('r5:One', 0.45), -1, 0.2);

  // ================================================================ r6: test what could fail
  const r6 = cue('r6');
  out([...fit1, ...fit2], r6 - 0.1);
  const fail = keyPhrase(world, 'Test what could *fail*', { x: 900, y: 880, size: 88 });
  fx.in(tl, fail, cue('r6:expected', 0.33) - 0.15); ctx.sfx('whoosh', cue('r6:expected', 0.33) - 0.2, { gain: 0.4 });
  const GX = [560, 750, 940];
  const testRow = (nums, y, at, kind, word, wordAt) => {
    const ts = nums.map((d, i) => tile(world, d, { x: GX[i], y, w: 170, h: 150, size: 96 }));
    ts.forEach((t, i) => fx.in(tl, t, at[i] - 0.1, { dur: 0.3 }));
    const ar = svgLayer(world); ar.appendChild(svg('path', { d: `M1060 ${y} L1150 ${y} M1125 ${y - 22} L1152 ${y} L1125 ${y + 22}`, stroke: C.paper, 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
    fx.fadeIn(tl, ar, wordAt - 0.25, 0.2);
    const b = badge(world, kind, { x: 1230, y }); const w = label(world, word, { x: 1390, y: y + 4, size: 96, cls: 't-display', color: kind === 'tick' ? C.mint : C.coral });
    fx.in(tl, b, wordAt); fx.in(tl, w, wordAt + 0.08);
    return [...ts, ar, b, w];
  };
  const yesAt = cue('r6:three', 0.7) + 0.35;
  const test1 = testRow(['1', '2', '3'], 440, [cue('r6:one', 0.56), cue('r6:two', 0.62), cue('r6:three', 0.68)], 'tick', 'YES', yesAt);
  ctx.sfx('ding', yesAt, { gain: 0.5 });
  const noAt = cue('r6:two#2', 0.92) + 0.12;
  const test2 = testRow(['6', '4', '2'], 640, [cue('r6:six', 0.82), cue('r6:four', 0.87), cue('r6:two#2', 0.92)], 'cross', 'NO', noAt);
  ctx.sfx('thud', noAt, { gain: 0.45 });
  lobe.lookTo(tl, cue('r6:one', 0.56), -1, 0); lobe.lookTo(tl, cue('r6:six', 0.82), -1, 0.5);

  // ================================================================ r7: 29 people, 6 right first time
  const r7 = cue('r7');
  out([rule, fail, ...test1, ...test2], r7 + 0.25);
  tl.to(lobe, { x: 1690, y: 790, scale: 0.85, duration: 0.6, ease: 'power3.inOut' }, r7 + 0.2);
  const pawns = [];
  for (let i = 0; i < 29; i++) {
    const c = i % 10, r = Math.floor(i / 10);
    pawns.push(figure(world, { x: 960 + (c - 4.5) * 98, y: 420 + r * 125, size: 76 }));
  }
  const pAt = Math.max(cue('r7:experiment', 0.03), r7 + 0.55);
  pawns.forEach((p, i) => fx.in(tl, p, pAt + i * 0.025, { dur: 0.3 }));
  ctx.sfx('shimmer', pAt, { gain: 0.3 });
  lobe.lookTo(tl, pAt, -1, -0.5);
  const noLimit = label(world, 'ANNOUNCE WHEN SURE', { x: 960, y: 790, size: 52, color: C.cyan });
  fx.in(tl, noLimit, cue('r7:felt', 0.6) - 0.1); fx.out(tl, noLimit, cue('r7:twenty-nine', 0.66) - 0.45);
  // they announce: a small hop through the crowd
  const annAt = cue('r7:announced', 0.45);
  const tsAt = cue('r7:tested', 0.18);
  pawns.forEach((p, i) => tl.to(p, { scale: 1.15, duration: 0.15, ease: 'power2.out', yoyo: true, repeat: 1 }, tsAt + (i % 10) * 0.05 + Math.floor(i / 10) * 0.05));
  pawns.forEach((p, i) => tl.to(p, { y: '-=18', duration: 0.14, ease: 'power2.out', yoyo: true, repeat: 1 }, annAt + (i % 10) * 0.04 + Math.floor(i / 10) * 0.06));
  const n29 = headline(world, '*29* people', { x: 960, y: 230, size: 110, width: 1000 });
  fx.in(tl, n29, cue('r7:twenty-nine', 0.66) - 0.15); ctx.sfx('pop', cue('r7:twenty-nine', 0.66) - 0.1, { gain: 0.6 });
  const SIX = [2, 7, 11, 16, 23, 27];
  const sixAt = cue('r7:six', 0.78) - 0.05;
  pawns.forEach((p, i) => {
    if (SIX.includes(i)) { tl.to(p.querySelectorAll('path, circle'), { attr: { fill: C.sun }, duration: 0.25 }, sixAt); fx.pulse(tl, p, sixAt, { scale: 1.2 }); }
    else tl.to(p, { opacity: 0.38, duration: 0.3 }, sixAt + 0.1);
  });
  ctx.sfx('ding', sixAt, { gain: 0.5 });
  const right6 = headline(world, '*6* right first time', { x: 960, y: 795, size: 76, width: 1200 });
  fx.in(tl, right6, cue('r7:right', 0.83) - 0.1);
  lobe.surprise(tl, sixAt + 0.1, 0.7);

  // ================================================================ r8: yes after yes ... WRONG
  const r8 = cue('r8');
  out([...pawns, n29, right6], r8 - 0.25);
  const tAt = cue('r8:testing', 0.1), yAt = cue('r8:yes#2', 0.58);
  const ticks = [0, 1, 2, 3, 4].map((i) => badge(world, 'tick', { x: 640, y: 730 - i * 118, r: 46 }));
  ticks.forEach((b, i) => { const a = tAt + (yAt - tAt) * (i / 4); fx.in(tl, b, a, { dur: 0.3 }); ctx.sfx('tick', a, { gain: 0.4, pitch: i * 2 }); });
  const yesLab = label(world, 'YES, YES, YES…', { x: 640, y: 850, size: 52, color: C.mint, cls: 't-display' });
  fx.in(tl, yesLab, cue('r8:yes', 0.5) - 0.1);
  const bub2 = bubble(world, 'UP BY 2!', { x: 1130, y: 330, w: 380 });
  fx.in(tl, bub2, cue('r8:announced', 0.67) - 0.1); ctx.sfx('pop', cue('r8:announced', 0.67), { gain: 0.5 });
  const wrong = stamp(world, 'WRONG', { x: 1130, y: 590, size: 150, color: C.coral, rotate: -8 });
  const wAt = cue('r8:Wrong', 0.87) - 0.05; fx.stamp(tl, wrong, wAt); ctx.sfx('thud', wAt + 0.18, { gain: 0.6 });
  lobe.lookTo(tl, r8, -1, -0.3); lobe.surprise(tl, wAt + 0.1, 0.6);

  // ================================================================ r9: two circles
  const r9 = cue('r9');
  out([...ticks, yesLab, bub2, wrong], r9 - 0.25);
  const D = svgLayer(world);
  const BIG = { x: 720, y: 530, r: 340 }, SM = { x: 650, y: 600, r: 165 };
  const big = svg('circle', { cx: BIG.x, cy: BIG.y, r: BIG.r, fill: 'rgba(61,220,255,0)', stroke: 'rgba(244,241,234,.22)', 'stroke-width': 7, 'stroke-dasharray': '18 16' });
  const small = svg('circle', { cx: SM.x, cy: SM.y, r: SM.r, fill: 'rgba(255,90,78,.16)', stroke: C.coral, 'stroke-width': 9 });
  D.append(big, small); gsap.set(D, { autoAlpha: 0 }); tl.to(D, { autoAlpha: 1, duration: 0.2 }, r9);
  gsap.set(big, { opacity: 0 }); tl.to(big, { opacity: 1, duration: 0.4 }, r9 + 0.1);
  fx.draw(tl, small, r9 + 0.2, 0.6);
  const upBy2 = label(world, 'UP BY 2', { x: SM.x, y: SM.y - 100, size: 60, color: C.coral, cls: 't-display' });
  fx.in(tl, upBy2, r9 + 0.5);
  const DOTS = [[590, 610], [690, 660], [715, 575], [610, 690]];
  const dots = DOTS.map(([x, y]) => badge(world, 'tick', { x, y, r: 24 }));
  const dT = [cue('r9:still', 0.06), cue('r9:argue', 0.08), cue('r9:shows', 0.14), cue('r9:right', 0.38)];
  dots.forEach((d, i) => { fx.in(tl, d, dT[i], { dur: 0.3 }); ctx.sfx('tick', dT[i], { gain: 0.35, pitch: i * 2 }); });
  const lookYes = keyPhrase(world, 'Look for *yes*', { x: 1400, y: 330, size: 88 });
  fx.in(tl, lookYes, cue('r9:look', 0.3) - 0.15); fx.out(tl, lookYes, cue('r9:Another', 0.52) - 0.1);
  lobe.lookTo(tl, r9, -1, -0.4);
  const goAt = cue('r9:Another', 0.52);
  tl.to(big, { attr: { stroke: C.cyan, 'stroke-dasharray': '18 0' }, duration: 0.5 }, goAt);
  const goingUp = label(world, 'GOING UP', { x: BIG.x, y: BIG.y - BIG.r + 70, size: 60, color: C.cyan, cls: 't-display' });
  fx.in(tl, goingUp, goAt + 0.05); ctx.sfx('swish', goAt, { gain: 0.4 });
  const sensible = label(world, 'SENSIBLE…\nUNTIL THE RULE\nIS BIGGER', { x: 1410, y: 400, size: 52, width: 560, color: C.paper });
  fx.in(tl, sensible, cue('r9:sensible', 0.71) - 0.1);
  const brAt = cue('r9:broader', 0.9) - 0.1;
  const outDot = svg('circle', { cx: 895, cy: 415, r: 26, fill: C.sun }); D.appendChild(outDot);
  gsap.set(outDot, { opacity: 0 }); tl.fromTo(outDot, { opacity: 0, attr: { r: 6 } }, { opacity: 1, attr: { r: 26 }, duration: 0.35, ease: 'back.out(2)', immediateRender: false }, brAt);
  const pr = svg('circle', { cx: 895, cy: 415, r: 26, fill: 'none', stroke: C.sun, 'stroke-width': 6, opacity: 0 }); D.appendChild(pr);
  tl.fromTo(pr, { attr: { r: 26 }, opacity: 0.9 }, { attr: { r: 90 }, opacity: 0, duration: 0.7, ease: 'power2.out', immediateRender: false }, brAt + 0.15);
  const l123 = label(world, '1, 2, 3', { x: 880, y: 350, size: 60, color: C.sun, cls: 't-display' });
  fx.in(tl, l123, brAt + 0.05);
  tl.to(big, { attr: { fill: 'rgba(61,220,255,.08)' }, duration: 0.5 }, brAt + 0.2);
  ctx.sfx('ding', brAt + 0.05, { gain: 0.5 });
  lobe.lookTo(tl, brAt, -1, -0.6);

  // ================================================================ r10: the question that matters
  const r10 = cue('r10');
  out([upBy2, goingUp, sensible, l123, ...dots], r10 - 0.25); fx.fadeOut(tl, D, r10 - 0.25, 0.25);
  tl.to(lobe, { x: 1660, y: 520, scale: 1, duration: 0.6, ease: 'power3.inOut' }, r10 - 0.3);
  fx.pulse(tl, lobe, cue('r10:brain', 0.08), { scale: 1.08 });
  const q1 = textCard(world, 'DOES MY IDEA WORK?', { x: 800, y: 300, w: 1060, h: 160, size: 80 });
  fx.in(tl, q1, cue('r10:does', 0.21) - 0.15); ctx.sfx('pop', cue('r10:does', 0.21) - 0.1, { gain: 0.5 });
  lobe.lookTo(tl, cue('r10:does', 0.21), -1, -0.5);
  tl.to(q1, { opacity: 0.35, duration: 0.4 }, cue('r10:never', 0.37));
  const q2 = textCard(world, 'HOW COULD IT FAIL?', { x: 800, y: 520, w: 1060, h: 160, size: 80, fill: C.sun });
  fx.in(tl, q2, cue('r10:how', 0.47) - 0.15); ctx.sfx('ding', cue('r10:how', 0.47), { gain: 0.5 });
  lobe.lookTo(tl, cue('r10:how', 0.47), -1, -0.1);
  fx.pulse(tl, q2, cue('r10:Hold', 0.6), { scale: 1.05 });
  const cAt = cue('r10:four', 0.88) - 0.35;
  const minis = [0, 1, 2, 3].map((i) => puzzleCard(world, { x: 800 + (i - 1.5) * 150, y: 790, w: 110, h: 154, text: '?', size: 70, color: C.sun, fill: '#2A3468', radius: 16 }));
  minis.forEach((m, i) => { const x0 = +gsap.getProperty(m, 'x'); gsap.set(m, { autoAlpha: 0 }); tl.fromTo(m, { autoAlpha: 0, x: x0 - 260 }, { autoAlpha: 1, x: x0, duration: 0.5, ease: 'power3.out', immediateRender: false }, cAt + i * 0.1); });
  ctx.sfx('swish', cAt, { gain: 0.5 });
  lobe.lookTo(tl, cAt + 0.2, -1, 0.7);
}
