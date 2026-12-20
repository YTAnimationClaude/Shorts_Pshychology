// Chapter 5 (Test 4 / 4): the inner voice. v1 seven digits vs four squares, TRICK 2: your inner voice (a looping
// speech bubble); bg6 B G V P T D, fk6 F K Y W R Q (4 s each, "Go" + think ring); v6 the rhyming set is harder;
// v7 eyes -> sounds, the loop (letters circling); v8-th6 jam the loop: H M X L S J while saying "the" (a slow
// pulsing coral bubble); v10 the reveal, recall drops, picturing = a different small store; v11 short vs long words.
import { C, el, svg } from '/engine/js/core.js';
import { background, headline, label, keyPhrase, tag, stamp, card, Lobe, fx, svgLayer } from '/engine/js/kit.js';
import { kit, tileRow, popTiles, places, chip, item } from './lib/wm.js';

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const calm = ctx.layer('calm', 5), world = ctx.layer('world', 10), top = ctx.layer('top', 14), ui = ctx.layer('ui', 20);
  for (const l of [calm, world, top, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const { show, hide, still, think } = kit(ctx);

  const tg = tag(ui, 'Test 4 / 4 · Inner voice'); gsap.set(tg, { autoAlpha: 0 });
  show(tg, cue('v1:Test') - 0.1, 0.3); hide(tg, cue('v11') - 0.3, 0.2);

  // ------------------------------------------------------------ v1: 7 digits vs 4 squares; trick 2
  const L7 = tileRow(world, ['7295184'], { cx: 620, y: 420, s: 90, gap: 8, font: 0.8 });
  gsap.set(L7, { autoAlpha: 0 }); popTiles(ctx, L7, cue('v1:seven') - 0.2, 0.03);
  const l7 = label(world, '7 DIGITS: FINE', { x: 620, y: 560, size: 56, color: C.mint, weight: 800 }); fx.in(tl, l7, cue('v1:digits') - 0.1);
  const sqs = svgLayer(world);
  ['#FFD23F', '#3DDCFF', '#FF5A4E', '#35E0A1'].forEach((c, i) => { const r = svg('rect', { x: 1180 + i * 105, y: 375, width: 84, height: 84, rx: 12, fill: c }); sqs.appendChild(r); });
  gsap.set(sqs, { autoAlpha: 0 }); show(sqs, cue('v1:squares') - 0.2, 0.25);
  const l4 = label(world, 'SQUARES: NEAR 4', { x: 1340, y: 560, size: 56, color: C.sun, weight: 800 }); fx.in(tl, l4, cue('v1:squares') - 0.1);
  for (const n of [...L7, l7, l4]) fx.out(tl, n, cue('v1:second') - 0.35); hide(sqs, cue('v1:second') - 0.35, 0.2);
  const t2 = chip(top, 'TRICK 2', { x: 960, y: 200, size: 90, color: C.coral });
  fx.in(tl, t2, cue('v1:second') - 0.15); ctx.sfx('pop', cue('v1:second'), { gain: 0.4 });
  const iv = keyPhrase(top, 'Your *inner* *voice*', { x: 960, y: 860, size: 104 });
  fx.in(tl, iv, cue('v1:inner') - 0.2); fx.out(tl, iv, cue('v1:Test') - 0.3);
  const lobe = Lobe(world, { x: 760, y: 560, size: 260 }); lobe.idle(ctx, { amp: 6 }); lobe.look(0.8, -0.3);
  fx.in(tl, lobe, cue('v1:inner') - 0.25);
  // looping speech bubble with the digits
  const bub = el('div', 'layer'); world.appendChild(bub);
  const bs = svgLayer(bub);
  bs.appendChild(svg('path', { d: 'M960 470 C960 380 1040 330 1180 330 L1400 330 C1530 330 1600 390 1600 470 C1600 550 1530 610 1400 610 L1180 610 C1110 610 1060 600 1020 580 L930 630 L965 540 C960 520 960 500 960 470 Z', fill: C.paper }));
  const bt = el('div', 't-display abs', { left: '0px', top: '0px', width: '620px', textAlign: 'center', fontSize: '86px', lineHeight: '1', color: C.ink, whiteSpace: 'nowrap' }, '7 2 9 5 1 8 4');
  bub.appendChild(bt); gsap.set(bt, { x: 1280 - 310, y: 427 });
  const loopA = svg('path', { d: 'M1420 640 A70 40 0 1 1 1300 650', fill: 'none', stroke: C.cyan, 'stroke-width': 10, 'stroke-linecap': 'round' }); bs.appendChild(loopA);
  bs.appendChild(svg('path', { d: 'M1300 650 l26 -22 M1300 650 l30 14', fill: 'none', stroke: C.cyan, 'stroke-width': 10, 'stroke-linecap': 'round' }));
  gsap.set(bub, { autoAlpha: 0 }); fx.in(tl, bub, cue('v1:saying') - 0.2); ctx.sfx('swish', cue('v1:saying') - 0.2, { gain: 0.35 });
  tl.to(bt, { scale: 1.06, duration: 0.35, yoyo: true, repeat: 3, ease: 'sine.inOut' }, cue('v1:over') - 0.1);
  lobe.blink(tl, cue('v1:yourself'));
  fx.out(tl, bub, cue('v1:Test') - 0.3); fx.out(tl, t2, cue('v1:Test') - 0.3);
  tl.to(lobe, { x: '-=420', duration: 0.5, ease: 'power3.inOut' }, cue('v1:Test') - 0.3);
  const t4 = headline(top, 'Test *4*', { x: 1100, y: 470, size: 200, width: 1000 });
  fx.in(tl, t4, cue('v1:Test') - 0.15); ctx.sfx('whoosh', cue('v1:Test') - 0.2, { gain: 0.35 });
  const ta = label(top, 'NO INNER VOICE', { x: 1100, y: 640, size: 64, color: C.coral, weight: 800 });
  fx.in(tl, ta, cue('v1:away') - 0.2);
  lobe.squint(tl, cue('v1:away'), 0.5, 0.5);
  for (const n of [t4, ta, lobe]) fx.out(tl, n, cue('v2') - 0.3);

  // ------------------------------------------------------------ two letter rounds
  const lround = (letters, introCue, holdId, goId, endCue) => {
    const HD = ctx.beat(holdId), G = ctx.beat(goId);
    const ch = chip(top, '6 LETTERS', { x: 960, y: 520, size: 90, color: C.sun });
    fx.in(tl, ch, introCue - 0.15); fx.out(tl, ch, HD.s - 0.35); ctx.sfx('pop', introCue - 0.1, { gain: 0.4 });
    still(calm, HD.s - 0.4, G.e + 0.2, 0.35, 0.4);
    const R = tileRow(world, [letters], { cx: 960, y: 520, s: 170, gap: 22 });
    gsap.set(R, { autoAlpha: 0 });
    R.forEach((n) => { tl.fromTo(n, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15, ease: 'none', immediateRender: false }, HD.s); tl.to(n, { autoAlpha: 0, duration: 0.15, ease: 'none' }, HD.e - 0.15); });
    ctx.sfx('pop', HD.s, { gain: 0.4 });
    const go = label(top, 'GO', { x: 960, y: 300, size: 130, color: C.sun, cls: 't-display' });
    fx.in(tl, go, G.s - 0.1); fx.out(tl, go, endCue - 0.3); ctx.sfx('ding', G.s, { gain: 0.4 });
    const Q = tileRow(world, ['??????'], { cx: 960, y: 560, s: 140, gap: 18, fill: C.ink3, color: 'rgba(244,241,234,.5)' });
    gsap.set(Q, { autoAlpha: 0 }); popTiles(ctx, Q, G.s, 0.04); Q.forEach((n) => fx.out(tl, n, endCue - 0.3));
    think(top, G.e, endCue - 0.2, { x: 960, y: 800 });
  };
  lround('BGVPTD', cue('v2:six'), 'bg6', 'v3', cue('v4'));
  lround('FKYWRQ', cue('v4:six'), 'fk6', 'v5', cue('v6'));

  // ------------------------------------------------------------ v6: the rhyming set is harder
  const R1 = tileRow(world, ['BGVPTD'], { cx: 760, y: 330, s: 120, gap: 16 }), R2 = tileRow(world, ['FKYWRQ'], { cx: 760, y: 620, s: 120, gap: 16 });
  gsap.set([...R1, ...R2], { autoAlpha: 0 });
  popTiles(ctx, R1, cue('v6') - 0.2, 0.03); popTiles(ctx, R2, cue('v6') - 0.05, 0.03);
  const ez = chip(world, 'EASIER', { x: 1500, y: 620, size: 64, color: C.mint });
  fx.in(tl, ez, cue('v6:easier') - 0.15); ctx.sfx('ding', cue('v6:easier'), { gain: 0.35 });
  ['B', 'G', 'V', 'P', 'T', 'D'].forEach((L, i) => { tl.to(R1[i], { background: C.coral, color: C.paper, duration: 0.12 }, cue('v6:' + L) - 0.06); ctx.sfx('tick', cue('v6:' + L), { gain: 0.3, pitch: i }); });
  const rh = chip(world, 'THEY ALL RHYME', { x: 1500, y: 330, size: 56, color: C.coral });
  fx.in(tl, rh, cue('v6:rhyme') - 0.15);
  tl.to(R2, { autoAlpha: 0.35, duration: 0.3 }, cue("v6:doesn't") - 0.1);
  const sa = keyPhrase(top, 'Sound alike? _Harder_ to hold', { x: 960, y: 860, size: 84 });
  fx.in(tl, sa, cue('v6:sound') - 0.2);
  const lobe2 = Lobe(world, { x: 1700, y: 140, size: 130 }); lobe2.idle(ctx, { amp: 4 }); lobe2.look(-0.8, 0.6);
  fx.in(tl, lobe2, cue('v6:Researchers') - 0.2); lobe2.blink(tl, cue('v6:see'));
  for (const n of [...R1, ...R2, ez, rh, sa, lobe2]) fx.out(tl, n, cue('v7') - 0.3);

  // ------------------------------------------------------------ v7: eyes -> sounds; the loop
  const es = svgLayer(world);
  const eye = svg('g', {}, [svg('path', { d: 'M380 470 C450 390 590 390 660 470 C590 550 450 550 380 470 Z', fill: C.paper }), svg('circle', { cx: 520, cy: 470, r: 50, fill: C.cyan }), svg('circle', { cx: 520, cy: 470, r: 22, fill: C.ink })]);
  const wave = svg('g', {}, [0, 1, 2, 3, 4, 5, 6].map((i) => svg('rect', { x: 1230 + i * 50, y: 470 - [30, 70, 110, 80, 120, 60, 30][i], width: 26, height: [30, 70, 110, 80, 120, 60, 30][i] * 2, rx: 13, fill: C.sun })));
  const ar = svg('path', { d: 'M720 470 L1150 470 M1110 440 L1150 470 L1110 500', fill: 'none', stroke: C.paper, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  es.appendChild(eye); es.appendChild(ar); es.appendChild(wave);
  gsap.set([eye, ar, wave], { autoAlpha: 0 });
  tl.to(eye, { autoAlpha: 1, duration: 0.25 }, cue('v7:eyes') - 0.2);
  tl.to(ar, { autoAlpha: 1, duration: 0.25 }, cue('v7:hold') - 0.2);
  tl.to(wave, { autoAlpha: 1, duration: 0.25 }, cue('v7:sounds') - 0.2); ctx.sfx('shimmer', cue('v7:sounds'), { gain: 0.3 });
  const le = label(world, 'YOU SEE', { x: 520, y: 640, size: 56, color: C.cyan, weight: 800 }), ls = label(world, 'YOU HOLD SOUNDS', { x: 1380, y: 640, size: 56, color: C.cyan, weight: 800 });
  fx.in(tl, le, cue('v7:eyes') - 0.1); fx.in(tl, ls, cue('v7:sounds') - 0.1);
  for (const n of [eye, ar, wave]) tl.to(n, { autoAlpha: 0, duration: 0.25 }, cue('v7:One') - 0.3);
  for (const n of [le, ls]) fx.out(tl, n, cue('v7:One') - 0.3);
  // the loop: a ring with letters travelling round it
  const LOOP = el('div', 'layer'); world.appendChild(LOOP);
  const lsv = svgLayer(LOOP);
  const LX = 960, LY = 480, LR = 230;
  lsv.appendChild(svg('circle', { cx: LX, cy: LY, r: LR, fill: 'none', stroke: 'rgba(61,220,255,.35)', 'stroke-width': 26 }));
  lsv.appendChild(svg('path', { d: `M${LX + LR} ${LY - 40} l-26 40 l44 6 Z`, fill: C.cyan }));
  const LL = ['F', 'K', 'Y', 'W', 'R', 'Q'].map((ch) => { const n = el('div', 't-display abs', { left: '0px', top: '0px', width: '100px', textAlign: 'center', fontSize: '86px', lineHeight: '1', color: C.sun }, ch); LOOP.appendChild(n); return n; });
  const jam = { v: 0 };
  ctx.onFrame((t) => LL.forEach((n, i) => { const a = -t * 0.9 * (1 - jam.v) + (i / 6) * Math.PI * 2; gsap.set(n, { x: LX + LR * Math.cos(a) - 50, y: LY + LR * Math.sin(a) - 43 }); }));
  const lp = label(LOOP, 'A LOOP OF INNER SPEECH', { x: LX, y: 820, size: 60, color: C.cyan, weight: 800 });
  const lm = label(LOOP, 'ONE LEADING MODEL', { x: LX, y: 175, size: 52, color: C.paper, weight: 800 });
  gsap.set(LOOP, { autoAlpha: 0 }); show(LOOP, cue('v7:One') - 0.2, 0.3);
  gsap.set([lp], { autoAlpha: 0 }); fx.in(tl, lp, cue('v7:loop') - 0.15); ctx.sfx('swish', cue('v7:loop'), { gain: 0.35 });
  const lobe3 = Lobe(LOOP, { x: LX, y: LY + 10, size: 200 }); lobe3.idle(ctx, { amp: 4 }); lobe3.look(0.4, -0.2);
  lobe3.blink(tl, cue('v7:repeating'));

  // ------------------------------------------------------------ v8: jam the loop
  const jk = keyPhrase(top, '_Jam_ the loop', { x: 960, y: 820, size: 104 });
  fx.out(tl, lp, cue('v8') - 0.3); fx.in(tl, jk, cue('v8:jam') - 0.15); ctx.sfx('brake', cue('v8:jam'), { gain: 0.4 });
  tl.to(jam, { v: 1, duration: 0.6, ease: 'power3.out' }, cue('v8:jam') - 0.1);
  lobe3.surprise(tl, cue('v8:jam'), 0.6);
  fx.out(tl, lm, cue('v8:Six') - 0.3);
  hide(LOOP, cue('v8:Six') - 0.3, 0.25); fx.out(tl, jk, cue('v8:Six') - 0.3);
  const c6 = chip(top, '6 MORE LETTERS', { x: 960, y: 300, size: 84, color: C.sun });
  fx.in(tl, c6, cue('v8:Six') - 0.15); fx.out(tl, c6, cue('v8:say') - 0.3);
  const say = (parent, x, y, size) => {
    const b = el('div', 'abs', { left: '0px', top: '0px' }); parent.appendChild(b);
    const inner = el('div', 't-display', { fontSize: size + 'px', color: C.ink, background: C.coral, borderRadius: '40px', padding: `${size * 0.18}px ${size * 0.45}px ${size * 0.08}px`, whiteSpace: 'nowrap', boxShadow: '0 18px 34px rgba(2,4,14,.5)' }, 'SAY: THE, THE, THE…');
    b.appendChild(inner); gsap.set(b, { x, y, xPercent: -50, yPercent: -50 }); return b;
  };
  const sb = say(top, 960, 520, 110);
  fx.in(tl, sb, cue('v8:say') - 0.15); ctx.sfx('pop', cue('v8:say'), { gain: 0.4 });
  const ol = label(top, 'OUT LOUD, UNTIL "GO"', { x: 960, y: 700, size: 60, color: C.paper, weight: 800 });
  fx.in(tl, ol, cue('v8:loud') - 0.15);
  const TH = ctx.beat('th6');
  fx.out(tl, sb, TH.s - 0.35); fx.out(tl, ol, TH.s - 0.35);
  // th6: the letters, with a small pulsing reminder bubble above
  still(calm, TH.s - 0.4, ctx.beat('v9').e + 0.2, 0.35, 0.4);
  const R3 = tileRow(world, ['HMXLSJ'], { cx: 960, y: 560, s: 170, gap: 22 });
  gsap.set(R3, { autoAlpha: 0 });
  R3.forEach((n) => { tl.fromTo(n, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15, ease: 'none', immediateRender: false }, TH.s); tl.to(n, { autoAlpha: 0, duration: 0.15, ease: 'none' }, TH.s + 4.0); });
  ctx.sfx('pop', TH.s, { gain: 0.4 });
  const sb2 = say(top, 960, 230, 64);
  gsap.set(sb2, { autoAlpha: 0 }); tl.to(sb2, { autoAlpha: 1, duration: 0.2 }, TH.s - 0.2);
  ctx.onFrame((t) => { if (t > TH.s - 0.3 && t < TH.e + 0.5) gsap.set(sb2.firstChild, { scale: 1 + 0.04 * Math.sin((t - TH.s) * Math.PI * 2 * 1.5) }); });
  fx.out(tl, sb2, cue('v9') - 0.1);
  // v9: go, what were they?
  const go = label(top, 'GO', { x: 960, y: 300, size: 130, color: C.sun, cls: 't-display' });
  fx.in(tl, go, cue('v9') - 0.1); fx.out(tl, go, cue('v10') - 0.3); ctx.sfx('ding', cue('v9'), { gain: 0.4 });
  const Q = tileRow(world, ['??????'], { cx: 960, y: 560, s: 140, gap: 18, fill: C.ink3, color: 'rgba(244,241,234,.5)' });
  gsap.set(Q, { autoAlpha: 0 }); popTiles(ctx, Q, cue('v9:What') - 0.1, 0.04); Q.forEach((n) => fx.out(tl, n, cue('v10') - 0.25));
  think(top, ctx.beat('v9').e, cue('v10') - 0.2, { x: 960, y: 800 });

  // ------------------------------------------------------------ v10: the reveal; recall drops; picturing
  const RV = tileRow(world, ['HMXLSJ'], { cx: 960, y: 420, s: 150, gap: 20, fill: C.sun });
  gsap.set(RV, { autoAlpha: 0 });
  ['H', 'M', 'X', 'L', 'S', 'J'].forEach((L, i) => { fx.in(tl, RV[i], cue('v10:' + L) - 0.12, { dur: 0.25 }); ctx.sfx('tick', cue('v10:' + L), { gain: 0.3, pitch: i }); });
  RV.forEach((n, i) => tl.to(n, { y: `+=${[60, -20, 90, 10, 70, -10][i]}`, rotation: [-14, 9, -6, 16, -10, 12][i], duration: 0.5, ease: 'power2.in' }, cue('v10:harder') - 0.1));
  ctx.sfx('drop', cue('v10:harder'), { gain: 0.4 });
  for (const n of RV) fx.out(tl, n, cue('v10:In') - 0.3);
  const BASE = 820;
  const bar = (x, h, col, txt) => { const b = el('div', 'abs', { left: x - 130 + 'px', top: BASE - h + 'px', width: '260px', height: h + 'px', background: col, borderRadius: '20px 20px 0 0', transformOrigin: '50% 100%' }); world.appendChild(b); gsap.set(b, { scaleY: 0 }); const l = label(world, txt, { x, y: BASE + 56, size: 50, color: col, weight: 800 }); gsap.set(l, { autoAlpha: 0 }); return [b, l]; };
  const [bn, ln] = bar(720, 420, C.paper, 'QUIET'), [bt2, lt] = bar(1200, 300, C.coral, 'SAYING "THE"');
  tl.to(bn, { scaleY: 1, duration: 0.5, ease: 'power3.out' }, cue('v10:experiments') - 0.2); fx.in(tl, ln, cue('v10:experiments') - 0.1);
  tl.to(bt2, { scaleY: 1, duration: 0.5, ease: 'power3.out' }, cue('v10:cuts') - 0.2); fx.in(tl, lt, cue('v10:cuts') - 0.1); ctx.sfx('thud', cue('v10:cuts'), { gain: 0.4 });
  const ho = label(top, 'HOW MUCH PEOPLE CAN HOLD', { x: 960, y: 200, size: 56, color: C.cyan, weight: 800 });
  fx.in(tl, ho, cue('v10:how') - 0.15);
  for (const n of [bn, bt2]) tl.to(n, { autoAlpha: 0, duration: 0.25 }, cue('v10:If') - 0.3);
  for (const n of [ln, lt, ho]) fx.out(tl, n, cue('v10:If') - 0.3);
  // picturing: a frame with letters, then a small store of four
  const fr = card(world, { x: 700, y: 470, w: 520, h: 360, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 30 });
  fr.appendChild(el('div', 't-display abs', { left: '0px', top: '120px', width: '520px', textAlign: 'center', fontSize: '110px', lineHeight: '1', color: C.sun, letterSpacing: '.06em' }, 'HMX LSJ'));
  fx.in(tl, fr, cue('v10:pictured') - 0.2); ctx.sfx('pop', cue('v10:pictured'), { gain: 0.4 });
  const pl = label(world, 'PICTURED', { x: 700, y: 720, size: 56, color: C.cyan, weight: 800 }); fx.in(tl, pl, cue('v10:pictured') - 0.1);
  const P = places(world, { cx: 1380, cy: 470, s: 120, gap: 22 });
  gsap.set(P.root, { autoAlpha: 0 }); show(P.root, cue('v10:different') - 0.2, 0.3);
  const ds = label(world, 'A DIFFERENT STORE', { x: 1380, y: 600, size: 52, color: C.cyan, weight: 800 }); fx.in(tl, ds, cue('v10:store') - 0.15);
  const st = keyPhrase(top, 'Small _too_', { x: 1380, y: 760, size: 92 }); fx.in(tl, st, cue('v10:small') - 0.2);
  for (const n of [fr, pl, ds, st]) fx.out(tl, n, cue('v11') - 0.3); hide(P.root, cue('v11') - 0.3, 0.25);

  // ------------------------------------------------------------ v11: short words vs long words
  const lst = (x, words, col, ttl) => {
    const cd = card(world, { x, y: 470, w: 720, h: 520, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 32 });
    words.forEach((w, i) => cd.appendChild(el('div', 't-display abs', { left: '0px', top: 40 + i * 92 + 'px', width: '720px', textAlign: 'center', fontSize: '72px', lineHeight: '1', color: col }, w)));
    const l = label(world, ttl, { x, y: 790, size: 56, color: C.cyan, weight: 800 });
    return [cd, l];
  };
  const S1 = lst(560, ['SUN', 'CUP', 'PEN', 'MAP', 'DOG'], C.paper, 'SHORT WORDS');
  const S2 = lst(1360, ['UNIVERSITY', 'HELICOPTER', 'TELEVISION', 'CALCULATOR', 'AVOCADO'], C.paper, 'LONG WORDS');
  const ocs = label(top, 'IN ONE CLASSIC STUDY', { x: 960, y: 120, size: 56, color: C.cyan, weight: 800 });
  fx.in(tl, ocs, cue('v11:classic') - 0.2); fx.out(tl, ocs, cue('v11:Long#2') - 0.3);
  S1.forEach((n) => fx.in(tl, n, cue('v11') - 0.1)); S2.forEach((n) => fx.in(tl, n, cue('v11') + 0.2));
  tl.to(S1[0], { scale: 1.05, duration: 0.2, yoyo: true, repeat: 1 }, cue('v11:short') - 0.1); tl.to(S2[0], { scale: 1.05, duration: 0.2, yoyo: true, repeat: 1 }, cue('v11:long') - 0.1);
  ctx.sfx('pop', cue('v11:short') - 0.1, { gain: 0.4 }); ctx.sfx('pop', cue('v11:long') - 0.1, { gain: 0.4, pitch: 3 });
  const ss = chip(top, 'SAME SIZE LISTS', { x: 960, y: 900, size: 56, color: C.paper });
  fx.in(tl, ss, cue('v11:same') - 0.15); fx.out(tl, ss, cue('v11:Long#2') - 0.3);
  const mr = label(top, 'REMEMBERED MORE', { x: 560, y: 900, size: 56, color: C.mint, weight: 800 });
  fx.in(tl, mr, cue('v11:Long#2') - 0.1);
  const fw = keyPhrase(top, 'Fewer fit in the *loop*', { x: 1360, y: 900, size: 76 });
  fx.in(tl, fw, cue('v11:fewer') - 0.2);
  tl.to(S2[0], { opacity: 0.55, duration: 0.3 }, cue('v11:longer') - 0.1);
}
