// Chapter 1: the claim and the warm-up round (the open loop).
// Frame 0 = the thumbnail moment: "Your mind holds about 4 things" over four places filled with a digit, a letter, a
// colored square and a word; a coral fifth item tips out; Lobe squints at it. h1 "Not seven" stamp, "spills".
// w1-lets1: three letters K F R (3 s). w2-count1: count backwards by threes from 389, 18 s bar. w3: "?" tiles + think
// ring. w4: K F R revealed, TRY 1 check, 18 SECONDS. w5: the bookmark "AGAIN AT THE END".
import { C, el, svg } from '/engine/js/core.js';
import { background, headline, label, keyPhrase, tag, stamp, Lobe, fx, svgLayer } from '/engine/js/kit.js';
import { kit, tile, tileRow, popTiles, countPanel, fourPicture, check, chip } from './lib/wm.js';

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const calm = ctx.layer('calm', 5), world = ctx.layer('world', 10), top = ctx.layer('top', 14), ui = ctx.layer('ui', 20);
  for (const l of [calm, world, top, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const { show, hide, still, think } = kit(ctx);
  const L1 = ctx.beat('lets1'), C1 = ctx.beat('count1');

  // ------------------------------------------------------------ frame 0: the claim (already complete at t = 0)
  const F = el('div', 'layer'); world.appendChild(F);
  const { P, items, extra } = fourPicture(F, { cx: 860, cy: 660, s: 210 });
  const hd = headline(top, 'Your mind holds\nabout *4* things', { x: 96 + 760, y: 265, size: 132, width: 1600, align: 'left' });
  const lobe = Lobe(world, { x: 1650, y: 800, size: 200 }); lobe.idle(ctx, { amp: 5 }); lobe.look(-0.6, -0.9); lobe.lid(0.3);
  // the fifth item bobs, tipping out of the row
  ctx.onFrame((t) => { if (t < cue('h1:spills') - 0.2) gsap.set(extra, { rotation: 18 + Math.sin(t * 2.4) * 7 }); });
  const mt = tag(ui, 'Memory test'); gsap.set(mt, { autoAlpha: 1 });
  lobe.blink(tl, 1.6);
  // "about four things at once": the places pulse one by one
  P.frames.forEach((f, i) => tl.to(f, { attr: { stroke: C.sun }, duration: 0.12, yoyo: true, repeat: 1 }, cue('h1:four') + i * 0.12));
  items.forEach((n, i) => fx.pulse(tl, n, cue('h1:four') + i * 0.12, { scale: 1.15 }));
  ctx.sfx('tick', cue('h1:four'), { gain: 0.35 });
  // "Not seven."
  const not7 = stamp(top, 'Not 7', { x: 1600, y: 230, size: 110, color: C.coral, rotate: -8 });
  fx.stamp(tl, not7, cue('h1:Not') - 0.05); ctx.sfx('thud', cue('h1:Not') + 0.12, { gain: 0.45 });
  lobe.surprise(tl, cue('h1:Not'), 0.4);
  fx.pulse(tl, hd.words[2], cue('h1:About#2') - 0.05, { scale: 1.25, dur: 0.4 });
  fx.out(tl, not7, cue('h1:In') - 0.3);
  // "fill it up until it spills": the fifth item falls out
  tl.to(extra, { y: '+=520', rotation: 70, autoAlpha: 0, duration: 0.7, ease: 'power2.in' }, cue('h1:spills') - 0.1);
  ctx.sfx('drop', cue('h1:spills'), { gain: 0.4 });
  lobe.lookTo(tl, cue('h1:spills'), 0.2, 1); lobe.squint(tl, cue('h1:prove') - 0.1, 0.9, 0.5);
  const pv = keyPhrase(top, 'On _your_ brain', { x: 860, y: 905, size: 92 });
  fx.in(tl, pv, cue('h1:own') - 0.2);
  for (const n of [hd, pv, lobe]) fx.out(tl, n, cue('w1') - 0.35);
  tl.to(F, { autoAlpha: 0, scale: 0.94, duration: 0.3, ease: 'power2.in' }, cue('w1') - 0.35);
  hide(mt, cue('w1') - 0.35, 0.2);

  // ------------------------------------------------------------ w1 + lets1: three letters
  const wu = tag(ui, 'Warm-up'); gsap.set(wu, { autoAlpha: 0 }); show(wu, cue('w1') - 0.1, 0.3);
  hide(wu, L1.s - 0.3, 0.2); show(wu, cue('w2') + 0.1, 0.3); hide(wu, C1.s - 0.4, 0.2); show(wu, cue('w3') - 0.1, 0.3);
  const wk = keyPhrase(top, 'Warm-*up*', { x: 960, y: 300, size: 120 });
  fx.in(tl, wk, cue('w1:warm-up') - 0.2); fx.out(tl, wk, cue('w1:Three') - 0.3);
  const t3 = label(top, 'THREE LETTERS', { x: 960, y: 300, size: 64, color: C.cyan, weight: 800 });
  fx.in(tl, t3, cue('w1:Three') - 0.15); fx.out(tl, t3, L1.s - 0.3);
  still(calm, L1.s - 0.45, L1.e + 0.1, 0.4, 0.4);
  const LET = tileRow(world, ['K', 'F', 'R'], { cx: 960, y: 540, s: 230, gap: 40 });
  gsap.set(LET, { autoAlpha: 0 });
  LET.forEach((n) => tl.fromTo(n, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15, ease: 'none', immediateRender: false }, L1.s));
  ctx.sfx('pop', L1.s, { gain: 0.4 });
  // w2: the letters hide (flip to blank)
  LET.forEach((n, i) => tl.to(n, { scaleX: 0, duration: 0.18, ease: 'power2.in' }, L1.e + 0.05 + i * 0.05));
  const BL = tileRow(world, ['?', '?', '?'], { cx: 960, y: 540, s: 230, gap: 40, fill: C.ink3, color: 'rgba(244,241,234,.35)' });
  BL.forEach((n, i) => { gsap.set(n, { scaleX: 0 }); tl.to(n, { scaleX: 1, duration: 0.2, ease: 'power2.out' }, L1.e + 0.23 + i * 0.05); });
  ctx.sfx('swish', L1.e + 0.05, { gain: 0.35 });
  const kh = keyPhrase(top, 'Keep them in your *head*', { x: 960, y: 860, size: 88 });
  fx.in(tl, kh, cue('w2:keep') - 0.2); fx.out(tl, kh, cue('w2:count') - 0.3);
  BL.forEach((n, i) => tl.to(n, { y: '-=60', scale: 0.4, autoAlpha: 0, duration: 0.35, ease: 'power3.in' }, cue('w2:count') - 0.4 + i * 0.05));

  // ------------------------------------------------------------ w2 + count1: count backwards from 389
  still(calm, C1.s - 0.6, C1.e + 0.1, 0.6, 0.4);
  const cp = countPanel(ctx, world, { start: 389, a: cue('w2:three') - 0.05, hold: C1, z: C1.e + 0.05 });
  const go = label(top, 'GO', { x: 960, y: 120, size: 90, color: C.sun, cls: 't-display' });
  fx.in(tl, go, cue('w2:Go') - 0.1); fx.out(tl, go, C1.s + 1.2);
  ctx.sfx('ding', cue('w2:Go'), { gain: 0.4 });

  // ------------------------------------------------------------ w3: stop, what were they?
  const stop = stamp(top, 'Stop', { x: 960, y: 250, size: 130, color: C.coral, rotate: -6 });
  fx.stamp(tl, stop, cue('w3:Stop') - 0.05); ctx.sfx('thud', cue('w3:Stop') + 0.12, { gain: 0.45 }); fx.out(tl, stop, cue('w4') - 0.3);
  const Q = tileRow(world, ['?', '?', '?'], { cx: 960, y: 540, s: 230, gap: 40, fill: C.ink3, color: C.paper });
  gsap.set(Q, { autoAlpha: 0 }); popTiles(ctx, Q, cue('w3:What') - 0.1);
  const W3E = ctx.beat('w3').e;
  think(top, W3E, cue('w4') - 0.15, { x: 960, y: 860 });

  // ------------------------------------------------------------ w4: the reveal
  const R = tileRow(world, ['K', 'F', 'R'], { cx: 960, y: 540, s: 230, gap: 40, fill: C.sun, color: C.ink });
  gsap.set(R, { autoAlpha: 0 });
  Q.forEach((n, i) => tl.to(n, { scaleX: 0, duration: 0.14, ease: 'power2.in' }, cue('w4') - 0.25 + i * 0.25));
  R.forEach((n, i) => { gsap.set(n, { scaleX: 0 }); tl.set(n, { autoAlpha: 1 }, cue('w4') - 0.11 + i * 0.25); tl.to(n, { scaleX: 1, duration: 0.18, ease: 'power2.out' }, cue('w4') - 0.11 + i * 0.25); ctx.sfx('tick', cue('w4') - 0.1 + i * 0.25, { gain: 0.4, pitch: i * 2 }); });
  const ms = svgLayer(top);
  const ok = check(ms, 1440, 300, { s: 1.1 }); gsap.set(ok, { autoAlpha: 0 });
  tl.set(ok, { autoAlpha: 1 }, cue('w4:most') - 0.1); fx.draw(tl, ok, cue('w4:most') - 0.1, 0.3); ctx.sfx('ding', cue('w4:most'), { gain: 0.4 });
  const try1 = chip(top, 'TRY 1', { x: 1440, y: 410, size: 56, color: C.mint });
  fx.in(tl, try1, cue('w4:first') - 0.15);
  const s18 = keyPhrase(top, '*18* seconds. Still there.', { x: 960, y: 860, size: 88 });
  fx.in(tl, s18, cue('w4:Eighteen') - 0.15);
  const lobe2 = Lobe(world, { x: 360, y: 300, size: 190 }); lobe2.idle(ctx, { amp: 5 }); lobe2.look(0.9, 0.5);
  fx.in(tl, lobe2, cue('w4:If') - 0.2); lobe2.blink(tl, cue('w4:Eighteen')); lobe2.surprise(tl, cue('w4:still'), 0.5);
  for (const n of [s18, try1]) fx.out(tl, n, cue('w5') - 0.3); hide(ok, cue('w5') - 0.3, 0.2);
  R.forEach((n, i) => tl.to(n, { x: `+=${(i - 1) * -60}`, scale: 0.62, y: '-=80', duration: 0.5, ease: 'power3.inOut' }, cue('w5') - 0.2));

  // ------------------------------------------------------------ w5: remember the feeling; again at the end
  const ez = keyPhrase(top, 'Remember how *easy*', { x: 960, y: 700, size: 92 });
  fx.in(tl, ez, cue('w5:Remember') - 0.2); fx.out(tl, ez, cue("w5:We'll") - 0.3);
  lobe2.lookTo(tl, cue('w5:Remember'), 0.9, 0.2); lobe2.blink(tl, cue('w5:felt'));
  const bm = el('div', 'abs', { left: '0px', top: '0px' }); top.appendChild(bm);
  const bmCard = el('div', 't-display', { fontSize: '76px', color: C.ink, background: C.cyan, borderRadius: '20px', padding: '14px 40px 8px', whiteSpace: 'nowrap', boxShadow: '0 18px 34px rgba(2,4,14,.5)' }, 'Again at the end');
  bm.appendChild(bmCard); gsap.set(bm, { x: 960, y: 740, xPercent: -50, yPercent: -50 });
  fx.in(tl, bm, cue('w5:again') - 0.15); ctx.sfx('swish', cue('w5:again') - 0.15, { gain: 0.4 });
  const qm = label(top, '?', { x: 1420, y: 700, size: 150, color: C.coral, cls: 't-display' });
  fx.in(tl, qm, cue('w5:differently') - 0.15); ctx.sfx('pop', cue('w5:differently'), { gain: 0.4 });
  lobe2.squint(tl, cue('w5:differently'), 0.8, 0.5);
}
