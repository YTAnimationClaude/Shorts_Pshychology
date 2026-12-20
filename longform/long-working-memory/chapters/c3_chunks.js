// Chapter 3 (Test 2 / 4): chunking. k1 rules; ltr1 FB IDN AU SAC IA for 4 s; k2 think ring; k3 most lose the end or
// middle; ltr2 FBI DNA USA CIA; k4 the groups light up as spoken and drop into four places (4 not 12); k5 chunks: a
// word, a date, a phone number; k6 729 / 518 / 4; k7 SF the runner: 3 4 9 2 -> 3:49.2, near a world-record mile;
// k8 230+ hours, 7 -> 79 digits; k9 letters: ordinary; the places did not grow, the chunks did.
import { C, el, svg } from '/engine/js/core.js';
import { background, headline, label, keyPhrase, tag, stamp, card, Lobe, fx, svgLayer, figure, bigNumber } from '/engine/js/kit.js';
import { kit, tileRow, popTiles, places, chip } from './lib/wm.js';

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const calm = ctx.layer('calm', 5), world = ctx.layer('world', 10), top = ctx.layer('top', 14), ui = ctx.layer('ui', 20);
  for (const l of [calm, world, top, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const { show, hide, still, think } = kit(ctx);
  const H1 = ctx.beat('ltr1'), H2 = ctx.beat('ltr2');

  const tg = tag(ui, 'Test 2 / 4 · Letters'); gsap.set(tg, { autoAlpha: 0 });
  show(tg, cue('k1') - 0.1, 0.3); hide(tg, cue('k5') - 0.3, 0.2);

  // ------------------------------------------------------------ k1: rules
  const t2 = headline(top, 'Test *2*', { x: 960, y: 380, size: 210, width: 1200 });
  fx.in(tl, t2, cue('k1') - 0.15); fx.out(tl, t2, cue('k1:Twelve') - 0.3); ctx.sfx('whoosh', cue('k1') - 0.2, { gain: 0.35 });
  const c12 = chip(top, '12 LETTERS', { x: 960, y: 420, size: 96, color: C.sun });
  fx.in(tl, c12, cue('k1:Twelve') - 0.15); ctx.sfx('pop', cue('k1:Twelve') - 0.1, { gain: 0.4 });
  const c4s = label(top, '4 SECONDS', { x: 960, y: 600, size: 64, color: C.cyan, weight: 800 });
  fx.in(tl, c4s, cue('k1:four') - 0.15);
  const ka = keyPhrase(top, 'Keep *all* of them', { x: 960, y: 800, size: 88 });
  fx.in(tl, ka, cue('k1:keep') - 0.2);
  for (const n of [c12, c4s, ka]) fx.out(tl, n, H1.s - 0.35);

  // ------------------------------------------------------------ ltr1: the badly grouped letters
  still(calm, H1.s - 0.4, H1.e + 0.1, 0.35, 0.3);
  const A = tileRow(world, ['FB', 'IDN', 'AU', 'SAC', 'IA'], { cx: 960, y: 520, s: 112, gap: 10, groupGap: 50 });
  gsap.set(A, { autoAlpha: 0 });
  A.forEach((n) => { tl.fromTo(n, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15, ease: 'none', immediateRender: false }, H1.s); tl.to(n, { autoAlpha: 0, duration: 0.15, ease: 'none' }, H1.e - 0.15); });
  ctx.sfx('pop', H1.s, { gain: 0.4 });
  // k2: gone. how many?
  const gone = label(top, 'GONE', { x: 960, y: 300, size: 110, color: C.coral, cls: 't-display' });
  fx.in(tl, gone, cue('k2:Gone') - 0.1); fx.out(tl, gone, cue('k3') - 0.3);
  const hm = keyPhrase(top, 'How many can you *say* *back*?', { x: 960, y: 520, size: 92 });
  fx.in(tl, hm, cue('k2:How') - 0.2); fx.out(tl, hm, cue('k3') - 0.3);
  think(top, ctx.beat('k2').e, cue('k3') - 0.15, { x: 960, y: 720 });

  // k3: most people lose the end or the middle
  const A2 = tileRow(world, ['FB', 'IDN', 'AU', 'SAC', 'IA'], { cx: 960, y: 480, s: 112, gap: 10, groupGap: 50 });
  gsap.set(A2, { autoAlpha: 0 }); popTiles(ctx, A2, cue('k3') - 0.2, 0.03);
  A2.forEach((n, i) => { if (i >= 4) tl.to(n, { autoAlpha: 0.22, duration: 0.3 }, cue('k3:lose') + (i >= 9 ? 0.4 : 0.9)); });
  const lm = label(top, 'THE END, OR THE MIDDLE', { x: 960, y: 700, size: 60, color: C.coral, weight: 800 });
  fx.in(tl, lm, cue('k3:end') - 0.15); fx.out(tl, lm, cue('k3:Now') - 0.3);
  const sp = keyPhrase(top, 'Same letters. Spaced *differently*.', { x: 960, y: 760, size: 84 });
  fx.in(tl, sp, cue('k3:same') - 0.2); fx.out(tl, sp, H2.s - 0.35);
  A2.forEach((n) => fx.out(tl, n, H2.s - 0.35));

  // ------------------------------------------------------------ ltr2: the same letters, grouped
  still(calm, H2.s - 0.4, H2.e + 0.3, 0.35, 0.5);
  const B = tileRow(world, ['FBI', 'DNA', 'USA', 'CIA'], { cx: 960, y: 520, s: 112, gap: 10, groupGap: 90 });
  gsap.set(B, { autoAlpha: 0 });
  B.forEach((n) => tl.fromTo(n, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15, ease: 'none', immediateRender: false }, H2.s));
  ctx.sfx('pop', H2.s, { gain: 0.4 });
  // k4: groups light up as spoken, then drop into four places
  const grp = (g) => B.slice(g * 3, g * 3 + 3);
  [['k4:F', 0], ['k4:D', 1], ['k4:U', 2], ['k4:C', 3]].forEach(([cu, g]) => {
    grp(g).forEach((n) => tl.to(n, { background: C.sun, duration: 0.15 }, cue(cu) - 0.08));
    ctx.sfx('tick', cue(cu), { gain: 0.35, pitch: g * 2 });
  });
  const P = places(world, { cx: 960, cy: 560, s: 300, gap: 40 });
  world.prepend(P.root);
  gsap.set(P.root, { autoAlpha: 0 }); show(P.root, cue('k4:now') - 0.5, 0.3);
  [0, 1, 2, 3].forEach((g) => grp(g).forEach((n, i) => tl.to(n, { x: P.slots[g].x - 56 + (i - 1) * 82, y: 560 - 63, scale: 0.72, duration: 0.55, ease: 'power3.inOut' }, cue('k4:now') - 0.3 + g * 0.06)));
  ctx.sfx('swish', cue('k4:now') - 0.3, { gain: 0.4 });
  const n4 = keyPhrase(top, '*4* things, not _12_', { x: 960, y: 850, size: 96 });
  fx.in(tl, n4, cue('k4:four') - 0.1);
  for (const n of [n4, P.root, ...B]) fx.out(tl, n, cue('k5') - 0.3);

  // ------------------------------------------------------------ k5: chunks
  const ck = headline(top, '*Chunks*', { x: 960, y: 300, size: 200, width: 1200 });
  fx.in(tl, ck, cue('k5:chunks') - 0.2); ctx.sfx('ding', cue('k5:chunks'), { gain: 0.4 });
  const nc = label(top, 'NOT LETTERS OR DIGITS', { x: 960, y: 470, size: 60, color: C.cyan, weight: 800 });
  fx.in(tl, nc, cue("k5:doesn't") - 0.15); fx.out(tl, nc, cue('k5:anything') - 0.3);
  tl.to(ck, { y: '-=110', scale: 0.6, duration: 0.5, ease: 'power3.inOut' }, cue('k5:anything') - 0.3);
  const ex = [['A WORD', 'k5:word'], ['A DATE', 'k5:date'], ['A PHONE NUMBER', 'k5:phone']];
  const exN = [];
  ex.forEach(([txt, cu], i) => {
    const x = 420 + i * 540;
    const cd = card(world, { x, y: 560, w: 420, h: 300, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 30 });
    const s = svgLayer(cd, { w: 420, h: 300 });
    if (i === 0) cd.appendChild(el('div', 't-display abs', { left: '0px', top: '70px', width: '420px', textAlign: 'center', fontSize: '150px', lineHeight: '1', color: C.sun }, 'CAT'));
    if (i === 1) { s.appendChild(svg('rect', { x: 130, y: 60, width: 160, height: 170, rx: 18, fill: C.paper })); s.appendChild(svg('rect', { x: 130, y: 60, width: 160, height: 46, rx: 18, fill: C.coral })); s.appendChild(svg('rect', { x: 130, y: 86, width: 160, height: 20, fill: C.coral })); for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) s.appendChild(svg('rect', { x: 146 + c * 36, y: 122 + r * 34, width: 24, height: 22, rx: 5, fill: r === 1 && c === 2 ? C.sun : '#CFC9BC' })); }
    if (i === 2) { s.appendChild(svg('rect', { x: 160, y: 40, width: 100, height: 200, rx: 20, fill: C.paper })); s.appendChild(svg('rect', { x: 172, y: 62, width: 76, height: 136, rx: 8, fill: C.cyan })); s.appendChild(svg('circle', { cx: 210, cy: 220, r: 9, fill: '#CFC9BC' })); }
    const l = label(world, txt, { x, y: 770, size: 52, color: C.cyan, weight: 800 });
    fx.in(tl, cd, cue(cu) - 0.2); fx.in(tl, l, cue(cu) - 0.1); ctx.sfx('pop', cue(cu) - 0.1, { gain: 0.4, pitch: i * 2 });
    exN.push(cd, l);
  });
  for (const n of [ck, ...exN]) fx.out(tl, n, cue('k6') - 0.3);

  // ------------------------------------------------------------ k6: 729 / 518 / 4
  const D7 = tileRow(world, ['729', '518', '4'], { cx: 960, y: 480, s: 140, gap: 12, groupGap: 90, font: 0.8 });
  gsap.set(D7, { autoAlpha: 0 }); popTiles(ctx, D7, cue('k6') - 0.2, 0.04);
  D7.slice(0, 3).forEach((n) => tl.to(n, { background: C.sun, duration: 0.15 }, cue('k6:Seven#2') - 0.1));
  D7.slice(3, 6).forEach((n) => tl.to(n, { background: C.cyan, duration: 0.15 }, cue('k6:five') - 0.1));
  ctx.sfx('tick', cue('k6:Seven#2'), { gain: 0.35 }); ctx.sfx('tick', cue('k6:five'), { gain: 0.35, pitch: 3 });
  const wt = keyPhrase(top, 'Without *trying*', { x: 960, y: 760, size: 92 });
  fx.in(tl, wt, cue('k6:without') - 0.2); fx.out(tl, wt, cue('k6:Seven#2') - 0.3);
  const rh = keyPhrase(top, 'One *rhythm* each', { x: 960, y: 760, size: 92 });
  fx.in(tl, rh, cue('k6:rhythm') - 0.2);
  for (const n of [rh, ...D7]) fx.out(tl, n, cue('k7') - 0.3);

  // ------------------------------------------------------------ k7: SF, the runner
  const hf = keyPhrase(top, 'How far can it *go*?', { x: 960, y: 520, size: 110 });
  fx.in(tl, hf, cue('k7') - 0.15); fx.out(tl, hf, cue('k7:one') - 0.3); ctx.sfx('whoosh', cue('k7') - 0.2, { gain: 0.35 });
  const ios = label(top, 'IN ONE STUDY', { x: 960, y: 150, size: 56, color: C.cyan, weight: 800 });
  fx.in(tl, ios, cue('k7:one') - 0.2); fx.out(tl, ios, cue('k7:Three') - 0.3);
  const fg = figure(world, { x: 520, y: 560, size: 280 });
  fx.in(tl, fg, cue('k7:student') - 0.2);
  const sfl = label(world, 'S F', { x: 520, y: 760, size: 72, color: C.paper, cls: 't-display' });
  fx.in(tl, sfl, cue('k7:S') - 0.15);
  const hr = chip(top, 'ABOUT 1 HOUR, A FEW TIMES A WEEK', { x: 1260, y: 440, size: 50, color: C.cyan });
  fx.in(tl, hr, cue('k7:hour') - 0.2); fx.out(tl, hr, cue('k7:keen') - 0.3);
  // running track behind him
  const trk = svgLayer(world);
  for (let i = 0; i < 3; i++) trk.appendChild(svg('path', { d: `M120 ${780 + i * 40} L1800 ${780 + i * 40}`, stroke: i === 1 ? 'rgba(255,90,78,.55)' : 'rgba(244,241,234,.28)', 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-dasharray': i === 1 ? '50 30' : 'none' }));
  gsap.set(trk, { autoAlpha: 0 }); show(trk, cue('k7:runner') - 0.2, 0.3);
  const run = label(top, 'A RUNNER', { x: 1260, y: 440, size: 64, color: C.coral, weight: 800 });
  fx.in(tl, run, cue('k7:runner') - 0.15); fx.out(tl, run, cue('k7:started') - 0.3);
  tl.to([fg, sfl], { x: '+=-200', duration: 0.6, ease: 'power3.inOut' }, cue('k7:started') - 0.3);
  const DG = tileRow(world, ['3', '4', '9', '2'], { cx: 1150, y: 360, s: 140, gap: 14 });
  gsap.set(DG, { autoAlpha: 0 });
  [['k7:Three', 0], ['k7:four', 1], ['k7:nine', 2], ['k7:two', 3]].forEach(([cu, i]) => { fx.in(tl, DG[i], cue(cu) - 0.12, { dur: 0.25 }); ctx.sfx('tick', cue(cu), { gain: 0.35, pitch: i }); });
  // stopwatch 3:49.2
  const sw = el('div', 'layer'); world.appendChild(sw);
  const sws = svgLayer(sw);
  sws.appendChild(svg('rect', { x: 1132, y: 520, width: 36, height: 30, rx: 8, fill: '#CFC9BC' }));
  sws.appendChild(svg('circle', { cx: 1158, cy: 676, r: 120, fill: 'rgba(2,4,14,.4)' }));
  sws.appendChild(svg('circle', { cx: 1150, cy: 668, r: 120, fill: C.paper }));
  sws.appendChild(svg('circle', { cx: 1150, cy: 668, r: 98, fill: C.ink }));
  const swt = el('div', 't-display abs', { left: '0px', top: '0px', width: '400px', textAlign: 'center', fontSize: '86px', lineHeight: '1', color: C.sun }, '3:49.2');
  sw.appendChild(swt); gsap.set(swt, { x: 1150 - 200, y: 668 - 43 });
  gsap.set(sw, { autoAlpha: 0 }); show(sw, cue('k7:minutes') - 0.5, 0.25); ctx.sfx('ding', cue('k7:minutes'), { gain: 0.4 });
  tl.to(DG, { y: '-=40', scale: 0.8, duration: 0.4, ease: 'power3.inOut' }, cue('k7:minutes') - 0.5);
  const wr = label(top, 'NEAR A WORLD-RECORD MILE', { x: 1150, y: 870, size: 54, color: C.cyan, weight: 800 });
  fx.in(tl, wr, cue('k7:world') - 0.2);
  const lobe = Lobe(world, { x: 1700, y: 300, size: 170 }); lobe.idle(ctx, { amp: 5 }); lobe.look(-1, 0.2);
  fx.in(tl, lobe, cue('k7:started') - 0.2); lobe.surprise(tl, cue('k7:minutes'), 0.5); lobe.blink(tl, cue('k7:mile'));
  for (const n of [wr, ...DG, lobe]) fx.out(tl, n, cue('k8') - 0.3);
  hide(sw, cue('k8') - 0.3, 0.25); hide(trk, cue('k8') - 0.3, 0.25);

  // ------------------------------------------------------------ k8: 230+ hours, 7 -> 79
  const hrs = chip(top, '230+ HOURS OF PRACTICE', { x: 960, y: 140, size: 64, color: C.cyan });
  fx.in(tl, hrs, cue('k8:two') - 0.2);
  const BASE = 850;
  const bar = (x, h, col) => { const b = el('div', 'abs', { left: x - 110 + 'px', top: BASE - h + 'px', width: '220px', height: h + 'px', background: col, borderRadius: '20px 20px 0 0', transformOrigin: '50% 100%', boxShadow: '0 20px 40px rgba(2,4,14,.35)' }); world.appendChild(b); gsap.set(b, { scaleY: 0 }); return b; };
  const b7 = bar(900, 48, C.paper), b79 = bar(1420, 500, C.sun);
  tl.to(b7, { scaleY: 1, duration: 0.4, ease: 'power3.out' }, cue('k8:seven') - 0.2);
  const l7 = label(world, '7', { x: 900, y: BASE - 110, size: 110, color: C.paper, cls: 't-display' });
  fx.in(tl, l7, cue('k8:seven') - 0.15);
  const n79 = bigNumber(world, { x: 1420, y: BASE - 580, size: 150, from: 7, to: 79 });
  fx.in(tl, n79, cue('k8:seventy-nine') - 0.4, { dur: 0.25 });
  tl.to(b79, { scaleY: 1, duration: 0.8, ease: 'power2.out' }, cue('k8:seventy-nine') - 0.4);
  n79.count(tl, cue('k8:seventy-nine') - 0.4, 0.8); ctx.sfx('rise', cue('k8:seventy-nine') - 0.4, { gain: 0.4 });
  const dl = label(world, 'DIGITS', { x: 1160, y: BASE + 60, size: 56, color: C.cyan, weight: 800 });
  fx.in(tl, dl, cue('k8:digits') - 0.15);
  tl.to([fg, sfl], { x: '+=-60', duration: 0.4 }, cue('k8') - 0.3);
  for (const n of [hrs, l7, n79, dl]) fx.out(tl, n, cue('k9') - 0.3);
  tl.to([b7, b79], { autoAlpha: 0, duration: 0.25 }, cue('k9') - 0.3);

  // ------------------------------------------------------------ k9: letters ordinary; the places did not grow
  const lt = chip(top, 'LETTERS: ORDINARY AGAIN', { x: 1180, y: 300, size: 64, color: C.coral });
  fx.in(tl, lt, cue('k9:letters') - 0.2); ctx.sfx('thud', cue('k9:ordinary'), { gain: 0.4 });
  fx.out(tl, lt, cue("k9:hadn't") - 0.4);
  for (const n of [fg, sfl]) fx.out(tl, n, cue("k9:hadn't") - 0.4);
  const P2 = places(world, { cx: 960, cy: 520, s: 260, gap: 50 });
  gsap.set(P2.root, { autoAlpha: 0 }); show(P2.root, cue('k9:space') - 0.3, 0.3);
  const sg = keyPhrase(top, 'Same _space_', { x: 960, y: 820, size: 92 });
  fx.in(tl, sg, cue('k9:space') - 0.2); fx.out(tl, sg, cue('k9:pack') - 0.3);
  P2.slots.forEach((p, i) => {
    let n;
    if (i === 0) { n = el('div', 't-display abs', { left: '0px', top: '0px', width: '260px', textAlign: 'center', fontSize: '74px', lineHeight: '1', color: C.sun }, '3:49.2'); world.appendChild(n); gsap.set(n, { x: p.x - 130, y: p.y - 38 }); }
    else { n = svg('svg', { width: 160, height: 180, viewBox: '-80 -100 160 180' }); n.style.overflow = 'visible'; Object.assign(n.style, { position: 'absolute', left: '0px', top: '0px' }); n.appendChild(svg('rect', { x: -16, y: -96, width: 32, height: 26, rx: 7, fill: '#CFC9BC' })); n.appendChild(svg('circle', { r: 66, fill: C.sun })); n.appendChild(svg('circle', { r: 50, fill: C.ink })); n.appendChild(svg('line', { x1: 0, y1: 0, x2: 22 * Math.sin(i * 2), y2: -34 * Math.cos(i * 2) - 4, stroke: C.sun, 'stroke-width': 9, 'stroke-linecap': 'round' })); world.appendChild(n); gsap.set(n, { x: p.x - 80, y: p.y - 80 }); }
    fx.in(tl, n, cue('k9:pack') - 0.1 + i * 0.1); ctx.sfx('pop', cue('k9:pack') + i * 0.1, { gain: 0.35, pitch: i * 2 });
  });
  const bc = keyPhrase(top, 'Bigger *chunks*', { x: 960, y: 820, size: 96 });
  fx.in(tl, bc, cue('k9:bigger') - 0.2);
}
