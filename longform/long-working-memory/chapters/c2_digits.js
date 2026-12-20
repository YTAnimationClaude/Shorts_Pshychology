// Chapter 2 (Test 1 / 4): digit span. d1 the rules; dig5 / dig7 / dig9 one digit per second on a still panel;
// "Go" = empty slots + think ring; "Check" = the string in sun. d7 five easy / seven wobble / nine lost, MOST ADULTS 6-8;
// d8 NOT A SCORE; d9 George Miller's "magical number seven" paper, 7 ± 2; d10 seven crossed, "what you get when you
// cheat", TRICK 1 / TRICK 2.
import { C, el, svg } from '/engine/js/core.js';
import { background, headline, label, keyPhrase, tag, stamp, card, Lobe, fx, svgLayer } from '/engine/js/kit.js';
import { kit, tileRow, popTiles, chip, cross } from './lib/wm.js';

const STR = { 5: '48163', 7: '7295184', 9: '361947285' };

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const calm = ctx.layer('calm', 5), world = ctx.layer('world', 10), top = ctx.layer('top', 14), ui = ctx.layer('ui', 20);
  for (const l of [calm, world, top, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const { show, hide, still, think } = kit(ctx);

  const tg = tag(ui, 'Test 1 / 4 · Digits'); gsap.set(tg, { autoAlpha: 0 });
  show(tg, cue('d1') - 0.1, 0.3);

  // ------------------------------------------------------------ d1: the rules
  const t1 = headline(top, 'Test *1*', { x: 960, y: 330, size: 210, width: 1200 });
  fx.in(tl, t1, cue('d1') - 0.15); fx.out(tl, t1, cue('d1:Digits') + 0.6);
  ctx.sfx('whoosh', cue('d1') - 0.2, { gain: 0.35 });
  const dg = keyPhrase(top, '*Digits*', { x: 960, y: 560, size: 150 });
  fx.in(tl, dg, cue('d1:Digits') - 0.15); fx.out(tl, dg, cue('d1:one#2') - 0.3);
  const demo = tileRow(world, ['4'], { cx: 960, y: 480, s: 230, font: 0.8 });
  fx.in(tl, demo[0], cue('d1:one#2') - 0.15); ctx.sfx('pop', cue('d1:one#2') - 0.1, { gain: 0.4 });
  const oat = label(top, 'ONE AT A TIME', { x: 960, y: 700, size: 60, color: C.cyan, weight: 800 });
  fx.in(tl, oat, cue('d1:one#2') - 0.1); fx.out(tl, oat, cue("d1:they're") - 0.3);
  const sb = label(top, 'THEN SAY THEM BACK, IN ORDER', { x: 960, y: 700, size: 60, color: C.cyan, weight: 800 });
  fx.in(tl, sb, cue('d1:say') - 0.15); fx.out(tl, sb, cue('d1:First') - 0.3);
  fx.out(tl, demo[0], cue('d1:First') - 0.3);
  const lobe = Lobe(world, { x: 1640, y: 760, size: 210 }); lobe.idle(ctx, { amp: 5 }); lobe.look(-0.9, -0.3);
  fx.in(tl, lobe, cue('d1:one#2') - 0.3); lobe.blink(tl, cue('d1:gone')); lobe.lookTo(tl, cue('d1:First'), -0.6, 0.2);
  fx.out(tl, lobe, ctx.beat('dig5').s - 0.4);

  // ------------------------------------------------------------ the three rounds
  const round = (n, holdId, goId, checkId, nextCue, introCue) => {
    const HD = ctx.beat(holdId);
    // intro chip "5 DIGITS"
    const ch = chip(top, `${n} DIGITS`, { x: 960, y: 820, size: 84, color: C.sun });
    fx.in(tl, ch, introCue - 0.15); fx.out(tl, ch, HD.s - 0.35); ctx.sfx('pop', introCue - 0.1, { gain: 0.4 });
    still(calm, HD.s - 0.4, ctx.beat(goId).e + 0.1, 0.35, 0.4);
    // one digit per second, in a card at the centre; small progress pips below
    const box = el('div', 'layer'); world.appendChild(box);
    const cd = card(box, { x: 960, y: 480, w: 340, h: 380, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 40 });
    gsap.set(box, { autoAlpha: 0 }); show(box, HD.s - 0.25, 0.25); hide(box, HD.e - 0.05, 0.2);
    const pipW = 40, gap = 22, px0 = 960 - (n * pipW + (n - 1) * gap) / 2;
    const pips = [];
    for (let i = 0; i < n; i++) { const p = el('div', 'abs', { left: px0 + i * (pipW + gap) + 'px', top: '740px', width: pipW + 'px', height: pipW + 'px', borderRadius: '50%', background: 'rgba(244,241,234,.18)' }); box.appendChild(p); pips.push(p); }
    for (let i = 0; i < n; i++) {
      const at = HD.s + 0.3 + i * 1.0;
      const d = el('div', 't-display abs', { left: '0px', top: '0px', width: '340px', textAlign: 'center', fontSize: '300px', lineHeight: '1', color: C.paper }, STR[n][i]);
      box.appendChild(d); gsap.set(d, { x: 960 - 170, y: 480 - 150 - 10, autoAlpha: 0 });
      tl.fromTo(d, { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.12, ease: 'back.out(2)', immediateRender: false }, at);
      tl.to(d, { autoAlpha: 0, duration: 0.12, ease: 'none' }, at + 0.78);
      tl.to(pips[i], { background: C.sun, duration: 0.1 }, at);
      ctx.sfx('tick', at, { gain: 0.3, pitch: i % 3 });
    }
    // Go: empty slots + think ring
    const G = ctx.beat(goId);
    const go = label(top, 'GO', { x: 960, y: 250, size: 130, color: C.sun, cls: 't-display' });
    fx.in(tl, go, G.s - 0.1); ctx.sfx('ding', G.s, { gain: 0.4 });
    const s = n === 9 ? 136 : 160;
    const slots = tileRow(world, Array.from({ length: n }, () => ' '), { cx: 960, y: 520, s, gap: 16, fill: 'rgba(244,241,234,.10)', color: C.paper, font: 0.8 });
    slots.forEach((t) => { t.style.border = '4px dashed rgba(244,241,234,.45)'; t.style.boxShadow = 'none'; });
    gsap.set(slots, { autoAlpha: 0 }); popTiles(ctx, slots, G.s, 0.04);
    think(top, G.e, cue(checkId) - 0.15, { x: 960, y: 780 });
    // Check: the string in sun
    const C0 = cue(checkId), Z = nextCue - 0.3;
    fx.out(tl, go, C0 - 0.25);
    const full = tileRow(world, STR[n].split(''), { cx: 960, y: 520, s, gap: 16, fill: C.sun, color: C.ink, font: 0.8 });
    full.forEach((t, i) => { gsap.set(t, { autoAlpha: 0 }); tl.fromTo(t, { autoAlpha: 0, scaleX: 0.2 }, { autoAlpha: 1, scaleX: 1, duration: 0.16, immediateRender: false }, C0 - 0.05 + i * 0.05); });
    for (const t of slots) tl.to(t, { autoAlpha: 0, duration: 0.15 }, C0 + 0.3);
    ctx.sfx('swish', C0 - 0.05, { gain: 0.35 });
    const ck = label(top, 'CHECK', { x: 960, y: 250, size: 80, color: C.cyan, cls: 't-display' });
    fx.in(tl, ck, C0 - 0.1);
    for (const t of full) fx.out(tl, t, Z);
    fx.out(tl, ck, Z);
    return slots;
  };
  round(5, 'dig5', 'd2', 'd3', ctx.beat('dig7').s - 0.1, cue('d1:five'));
  round(7, 'dig7', 'd4', 'd5', ctx.beat('dig9').s - 0.1, cue('d3:seven'));
  round(9, 'dig9', 'd6', 'd7', cue('d7:five') - 0.3, cue('d5:nine'));

  // ------------------------------------------------------------ d7: easy / wobble / lost
  const rows = [[5, 'EASY', C.mint, 'd7:five'], [7, 'WOBBLE', C.sun, 'd7:wobble'], [9, 'LOST', C.coral, 'd7:lose']];
  const RW = el('div', 'layer'); world.appendChild(RW);
  rows.forEach(([n, word, col, cu], i) => {
    const y = 300 + i * 170;
    const num = el('div', 't-display abs', { left: '0px', top: '0px', width: '760px', fontSize: '130px', lineHeight: '1', color: C.paper, whiteSpace: 'nowrap', letterSpacing: '.04em' }, STR[n]);
    RW.appendChild(num); gsap.set(num, { x: 300, y: y - 65 });
    const w = chip(RW, word, { x: 1340, y, size: 64, color: col });
    fx.in(tl, num, cue(cu) - 0.25); fx.in(tl, w, cue(cu) - 0.1); ctx.sfx('pop', cue(cu) - 0.1, { gain: 0.4, pitch: i * 2 });
  });
  // most adults: 6-8
  const band = el('div', 'abs', { left: '230px', top: '222px', width: '1460px', height: '500px', borderRadius: '30px', border: `5px dashed ${C.cyan}` });
  RW.appendChild(band); gsap.set(band, { autoAlpha: 0 });
  hide(RW, cue('d7:For') - 0.35, 0.25);
  const ma = el('div', 'layer'); world.appendChild(ma);
  const scale = svgLayer(ma);
  const X = (k) => 360 + (k - 3) * 170;
  scale.appendChild(svg('rect', { x: X(3) - 20, y: 527, width: X(11) - X(3) + 40, height: 14, rx: 7, fill: 'rgba(244,241,234,.5)' }));
  const bandR = svg('rect', { x: X(6) - 30, y: 440, width: X(8) - X(6) + 60, height: 190, rx: 30, fill: 'rgba(61,220,255,.18)', stroke: C.cyan, 'stroke-width': 6 });
  scale.appendChild(bandR);
  for (let k = 3; k <= 11; k++) { scale.appendChild(svg('rect', { x: X(k) - 4, y: 510, width: 8, height: 48, rx: 4, fill: C.paper })); label(ma, String(k), { x: X(k), y: 610, size: 56, color: k >= 6 && k <= 8 ? C.sun : C.paper, weight: 800 }); }
  const mal = label(ma, 'MOST ADULTS: ABOUT 6 TO 8 DIGITS', { x: 960, y: 360, size: 60, color: C.cyan, weight: 800 });
  gsap.set(ma, { autoAlpha: 0 }); show(ma, cue('d7:For') - 0.2, 0.3);
  tl.fromTo(bandR, { scaleX: 0, svgOrigin: `${X(7)} 535` }, { scaleX: 1, duration: 0.5, ease: 'back.out(1.6)', immediateRender: false }, cue('d7:six') - 0.15);
  ctx.sfx('swish', cue('d7:six') - 0.15, { gain: 0.35 });
  hide(ma, cue('d7:If') - 0.3, 0.25);
  const lobe2 = Lobe(world, { x: 960, y: 470, size: 260 }); lobe2.idle(ctx, { amp: 6 }); lobe2.look(0, 0.2);
  fx.in(tl, lobe2, cue('d7:If') - 0.15); lobe2.squint(tl, cue('d7:hold'), 0.8, 0.5); lobe2.surprise(tl, cue('d7:trick'), 0.4);
  const tq = keyPhrase(top, 'Already using a *trick*?', { x: 960, y: 820, size: 92 });
  fx.in(tl, tq, cue('d7:already') - 0.2); fx.out(tl, tq, cue('d8') - 0.3);
  fx.out(tl, lobe2, cue('d8') - 0.3);

  // ------------------------------------------------------------ d8: not a score
  const nas = stamp(top, 'Not a score', { x: 960, y: 420, size: 140, color: C.cyan, rotate: -5 });
  fx.stamp(tl, nas, cue('d8:score') - 0.25); ctx.sfx('thud', cue('d8:score') - 0.1, { gain: 0.4 });
  const c1 = chip(top, 'THE KIND OF ITEMS', { x: 640, y: 720, size: 56, color: C.paper });
  const c2 = chip(top, 'THE TRICKS YOU USE', { x: 1300, y: 720, size: 56, color: C.paper });
  fx.in(tl, c1, cue('d8:kind') - 0.15); fx.in(tl, c2, cue('d8:tricks') - 0.15);
  for (const n of [nas, c1, c2]) fx.out(tl, n, cue('d9') - 0.3);

  // ------------------------------------------------------------ d9: George Miller, 7 ± 2
  const pap = card(world, { x: 700, y: 500, w: 640, h: 760, fill: C.paper, radius: 22, rotate: -3 });
  const pt = el('div', 't-display abs', { left: '50px', top: '60px', width: '540px', fontSize: '62px', lineHeight: '1.02', color: C.ink }, 'THE MAGICAL NUMBER SEVEN, PLUS OR MINUS TWO');
  pap.appendChild(pt);
  for (let i = 0; i < 7; i++) pap.appendChild(el('div', 'abs', { left: '50px', top: 380 + i * 46 + 'px', width: (i % 3 === 2 ? 360 : 540) + 'px', height: '16px', borderRadius: '8px', background: '#CFC9BC' }));
  fx.in(tl, pap, cue('d9:famous') - 0.25); ctx.sfx('swish', cue('d9:famous') - 0.2, { gain: 0.4 });
  const gm = label(top, 'GEORGE MILLER', { x: 700, y: 950, size: 56, color: C.cyan, weight: 800 });
  fx.in(tl, gm, cue('d9:George') - 0.15);
  const seven = el('div', 't-display abs', { left: '0px', top: '0px', width: '700px', textAlign: 'center', fontSize: '300px', lineHeight: '1', color: C.sun }, '7 ± 2');
  world.appendChild(seven); gsap.set(seven, { x: 1400 - 350, y: 330 });
  fx.in(tl, seven, cue('d9:seven') - 0.15); ctx.sfx('ding', cue('d9:seven'), { gain: 0.4 });
  const stk = keyPhrase(top, 'And *seven* stuck', { x: 1400, y: 760, size: 92 });
  fx.in(tl, stk, cue('d9:stuck') - 0.25);
  // books
  const bk = svgLayer(world);
  const books = [];
  [[1180, 0, C.cyan], [1300, 1, C.coral], [1420, 2, C.mint], [1540, 3, '#8B7BFF']].forEach(([x, i, col]) => {
    const g = svg('g', {}, [svg('rect', { x: x + 6, y: 640 + 10, width: 100, height: 250, rx: 10, fill: 'rgba(2,4,14,.4)' }), svg('rect', { x, y: 640, width: 100, height: 250, rx: 10, fill: col }), svg('rect', { x: x + 18, y: 680, width: 64, height: 64, rx: 8, fill: 'rgba(10,15,36,.35)' }), svg('text', { x: x + 50, y: 730, 'text-anchor': 'middle', 'font-family': 'Bricolage Grotesque', 'font-weight': 800, 'font-size': 56, fill: C.paper }, [])]);
    g.lastChild.textContent = '7';
    bk.appendChild(g); books.push(g); gsap.set(g, { autoAlpha: 0 });
    tl.fromTo(g, { autoAlpha: 0, y: -60 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: 'back.out(1.6)', immediateRender: false }, cue('d9:textbooks') - 0.2 + i * 0.1);
  });
  fx.out(tl, stk, cue('d9:textbooks') - 0.3);
  for (const n of [pap, gm, stk]) fx.out(tl, n, cue('d10') - 0.3);
  books.forEach((b) => tl.to(b, { autoAlpha: 0, duration: 0.25 }, cue('d10') - 0.3));
  tl.to(seven, { x: 960 - 350, y: 260, duration: 0.5, ease: 'power3.inOut' }, cue('d10') - 0.3);

  // ------------------------------------------------------------ d10: seven is what you get when you cheat
  const xs = svgLayer(top);
  const xx = cross(xs, 960, 410, { s: 3.2, width: 26 }); gsap.set(xx, { autoAlpha: 0 });
  tl.set(xx, { autoAlpha: 1 }, cue("d10:isn't") - 0.1); fx.draw(tl, xx, cue("d10:isn't") - 0.1, 0.35); ctx.sfx('thud', cue("d10:isn't") + 0.1, { gain: 0.45 });
  const rf = label(top, 'A ROUGH FIGURE, NOT A LIMIT', { x: 960, y: 700, size: 60, color: C.cyan, weight: 800 });
  fx.in(tl, rf, cue('d10:rough') - 0.2); fx.out(tl, rf, cue('d10:Seven#2') - 0.3);
  const ch = keyPhrase(top, 'What you get when you _cheat_', { x: 960, y: 700, size: 92 });
  fx.in(tl, ch, cue('d10:cheat') - 0.3); fx.out(tl, ch, cue('d10:twice') - 0.35);
  tl.to([seven, xx], { autoAlpha: 0, duration: 0.25 }, cue('d10:twice') - 0.35);
  const tr1 = chip(top, 'TRICK 1', { x: 700, y: 480, size: 90, color: C.coral }), tr2 = chip(top, 'TRICK 2', { x: 1220, y: 480, size: 90, color: C.coral });
  fx.in(tl, tr1, cue('d10:twice') - 0.2); fx.in(tl, tr2, cue('d10:twice') - 0.05); ctx.sfx('pop', cue('d10:twice') - 0.15, { gain: 0.4 });
  const lobe3 = Lobe(world, { x: 960, y: 760, size: 200 }); lobe3.idle(ctx, { amp: 5 }); lobe3.look(-0.5, -0.8);
  fx.in(tl, lobe3, cue('d10:without') - 0.2); lobe3.surprise(tl, cue('d10:noticing'), 0.4);
  tl.to(tr2, { autoAlpha: 0.3, duration: 0.3 }, cue('d10:first') - 0.2);
  tl.to(tr1, { scale: 1.2, x: 960, duration: 0.5, ease: 'power3.inOut' }, cue('d10:first') - 0.2);
  lobe3.lookTo(tl, cue('d10:first'), 0, -1);
}
