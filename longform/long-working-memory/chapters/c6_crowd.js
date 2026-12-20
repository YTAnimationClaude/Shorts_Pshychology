// Chapter 6: the warm-up, again (the open loop paid off). e1 the picture so far (4 places + chunks + inner voice),
// the warm-up recalled; lets2 R K T, count2 from 572; e3 stop + think; e4 R K T; lets3 F T K, count3 from 461;
// e6 stop + think (silence); e7 F T K, old letters (K F R, R K T) crowd in, the R intrudes; e8 two researchers, recall
// falls to about 1 in 10 at 18 s ("memories fade?"); e9 another team: round 1 has almost no forgetting, later rounds
// drop; not time alone: crowding; e10 nothing old at try 1, old letters in the way by round 3; e11 brain training:
// better at the game, little evidence it spreads; SF 79 digits / letters ordinary; bigger chunks, same 4 places;
// e12 the ending = frame 0 (four places, "Your mind holds about 4 things", the coral 9 tipping out).
import { C, el, svg } from '/engine/js/core.js';
import { background, headline, label, keyPhrase, tag, stamp, card, Lobe, fx, svgLayer } from '/engine/js/kit.js';
import { kit, tileRow, popTiles, countPanel, places, item, fourPicture, chip, check, cross } from './lib/wm.js';

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const calm = ctx.layer('calm', 5), world = ctx.layer('world', 10), top = ctx.layer('top', 14), ui = ctx.layer('ui', 20);
  for (const l of [calm, world, top, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const { show, hide, still, think } = kit(ctx);
  const L2 = ctx.beat('lets2'), C2 = ctx.beat('count2'), L3 = ctx.beat('lets3'), C3 = ctx.beat('count3');

  // ------------------------------------------------------------ e1: the picture so far; the warm-up again
  const P0 = places(world, { cx: 960, cy: 430, s: 200, gap: 40 });
  gsap.set(P0.root, { autoAlpha: 0 }); show(P0.root, cue('e1') - 0.1, 0.3);
  const a4 = keyPhrase(top, 'About *4*, without tricks', { x: 960, y: 170, size: 96 });
  fx.in(tl, a4, cue('e1:About') - 0.15);
  const cc = chip(top, '+ CHUNKS', { x: 700, y: 700, size: 70, color: C.sun }), cv = chip(top, '+ INNER VOICE', { x: 1220, y: 700, size: 70, color: C.sun });
  fx.in(tl, cc, cue('e1:chunks') - 0.15); fx.in(tl, cv, cue('e1:inner') - 0.15); ctx.sfx('pop', cue('e1:chunks'), { gain: 0.4 }); ctx.sfx('pop', cue('e1:inner'), { gain: 0.4, pitch: 3 });
  for (const n of [a4, cc, cv]) fx.out(tl, n, cue('e1:And#2') - 0.3); hide(P0.root, cue('e1:And#2') - 0.3, 0.25);
  const wu = tag(ui, 'Warm-up, again'); gsap.set(wu, { autoAlpha: 0 }); show(wu, cue('e1:warm-up') - 0.2, 0.3);
  hide(wu, L2.s - 0.3, 0.2); show(wu, cue('e3') - 0.1, 0.3); hide(wu, L3.s - 0.3, 0.2); show(wu, cue('e6') - 0.1, 0.3); hide(wu, cue('e8') - 0.3, 0.2);
  const W1 = tileRow(world, ['KFR'], { cx: 960, y: 450, s: 160, gap: 30, fill: C.sun });
  gsap.set(W1, { autoAlpha: 0 }); popTiles(ctx, W1, cue('e1:held') - 0.2);
  const s18 = keyPhrase(top, '*18* seconds. Easy.', { x: 960, y: 720, size: 92 });
  fx.in(tl, s18, cue('e1:eighteen') - 0.15); fx.out(tl, s18, cue('e1:again') - 0.3);
  const ag = keyPhrase(top, 'Again. Same rules.', { x: 960, y: 720, size: 92 });
  fx.in(tl, ag, cue('e1:again') - 0.15); fx.out(tl, ag, L2.s - 0.35);
  for (const n of W1) fx.out(tl, n, L2.s - 0.35);

  // ------------------------------------------------------------ a round: letters, count, stop, reveal
  const rnd = (letters, LH, start, CH, startCue, stopBeat, revCue, endCue) => {
    still(calm, LH.s - 0.4, CH.e + 0.1, 0.35, 0.4);
    const T = tileRow(world, [letters], { cx: 960, y: 540, s: 230, gap: 40 });
    gsap.set(T, { autoAlpha: 0 });
    T.forEach((n) => { tl.fromTo(n, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15, ease: 'none', immediateRender: false }, LH.s); tl.to(n, { autoAlpha: 0, duration: 0.2, ease: 'none' }, LH.e); });
    ctx.sfx('pop', LH.s, { gain: 0.4 });
    countPanel(ctx, world, { start, a: startCue, hold: CH, z: CH.e + 0.05 });
    const go = label(top, 'GO', { x: 960, y: 120, size: 90, color: C.sun, cls: 't-display' });
    fx.in(tl, go, CH.s - 0.3); fx.out(tl, go, CH.s + 1.2); ctx.sfx('ding', CH.s - 0.2, { gain: 0.4 });
    const SB = ctx.beat(stopBeat);
    const stop = stamp(top, 'Stop', { x: 960, y: 250, size: 130, color: C.coral, rotate: -6 });
    fx.stamp(tl, stop, SB.s - 0.05); ctx.sfx('thud', SB.s + 0.12, { gain: 0.45 }); fx.out(tl, stop, revCue - 0.3);
    const Q = tileRow(world, ['???'], { cx: 960, y: 540, s: 230, gap: 40, fill: C.ink3, color: C.paper });
    gsap.set(Q, { autoAlpha: 0 }); popTiles(ctx, Q, SB.s + 0.3);
    think(top, SB.e, revCue - 0.15, { x: 960, y: 860 });
    const R = tileRow(world, [letters], { cx: 960, y: 540, s: 230, gap: 40, fill: C.sun });
    gsap.set(R, { autoAlpha: 0 });
    Q.forEach((n, i) => tl.to(n, { scaleX: 0, duration: 0.14, ease: 'power2.in' }, revCue - 0.25 + i * 0.25));
    R.forEach((n, i) => { gsap.set(n, { scaleX: 0 }); tl.set(n, { autoAlpha: 1 }, revCue - 0.11 + i * 0.25); tl.to(n, { scaleX: 1, duration: 0.18, ease: 'power2.out' }, revCue - 0.11 + i * 0.25); ctx.sfx('tick', revCue - 0.1 + i * 0.25, { gain: 0.4, pitch: i * 2 }); });
    return R;
  };
  const R2 = rnd('RKT', L2, 572, C2, cue('e2:five') - 0.05, 'e3', cue('e4'), cue('e4:One'));
  for (const n of R2) fx.out(tl, n, L3.s - 0.35);
  const r3 = chip(top, 'ONE MORE ROUND', { x: 960, y: 830, size: 64, color: C.cyan });
  fx.in(tl, r3, cue('e4:One') - 0.15); fx.out(tl, r3, L3.s - 0.35);
  const R3 = rnd('FTK', L3, 461, C3, cue('e5:four') - 0.05, 'e6', cue('e7'), cue('e8'));

  // ------------------------------------------------------------ e7: harder? old letters crowd in; the R intrudes
  const hd = keyPhrase(top, 'Harder this *time*?', { x: 960, y: 250, size: 104 });
  fx.in(tl, hd, cue('e7:Harder') - 0.15); fx.out(tl, hd, cue('e7:For') - 0.3);
  R3.forEach((n) => tl.to(n, { y: '-=60', scale: 0.8, duration: 0.5, ease: 'power3.inOut' }, cue('e7:For') - 0.3));
  const OLD = el('div', 'layer'); world.appendChild(OLD);
  const ghosts = 'KFRRKT'.split('').map((ch, i) => {
    const x = [300, 470, 1450, 1620, 380, 1540][i], y = [300, 700, 260, 720, 880, 880][i];
    const n = el('div', 't-display abs', { left: '0px', top: '0px', width: '140px', height: '150px', lineHeight: '150px', textAlign: 'center', fontSize: '100px', color: C.paper, background: 'rgba(255,90,78,.35)', borderRadius: '22px' }, ch);
    OLD.appendChild(n); gsap.set(n, { x: x - 70, y: y - 75, autoAlpha: 0 });
    return n;
  });
  ghosts.forEach((n, i) => { tl.to(n, { autoAlpha: 1, duration: 0.3 }, cue('e7:earlier') - 0.2 + i * 0.08); tl.to(n, { x: `+=${(960 - [300, 470, 1450, 1620, 380, 1540][i]) * 0.35}`, duration: 1.4, ease: 'power2.inOut' }, cue('e7:way') - 0.4); });
  ctx.sfx('shimmer', cue('e7:earlier'), { gain: 0.3 });
  const gw = label(top, 'EARLIER ROUNDS GET IN THE WAY', { x: 960, y: 140, size: 56, color: C.coral, weight: 800 });
  fx.in(tl, gw, cue('e7:earlier') - 0.1);
  tl.to(ghosts[2], { x: 960 - 70 + 480, y: 540 - 75 - 110, scale: 1.25, background: C.coral, duration: 0.5, ease: 'power3.inOut' }, cue('e7:R') - 0.3);
  ctx.sfx('thud', cue('e7:R'), { gain: 0.4 });
  for (const n of [gw, ...R3]) fx.out(tl, n, cue('e8') - 0.3); hide(OLD, cue('e8') - 0.3, 0.25);

  // ------------------------------------------------------------ e8: two researchers, about 1 in 10, fade?
  const tr = label(top, 'TWO RESEARCHERS, ROUND AFTER ROUND', { x: 960, y: 150, size: 56, color: C.cyan, weight: 800 });
  fx.in(tl, tr, cue('e8:two') - 0.15); fx.out(tl, tr, cue('e8:After#2') - 0.3);
  const CHT = el('div', 'layer'); world.appendChild(CHT);
  const cs = svgLayer(CHT);
  const X0 = 480, X1 = 1440, Y0 = 800, YT = 260;
  cs.appendChild(svg('path', { d: `M${X0} ${YT - 40} L${X0} ${Y0} L${X1 + 40} ${Y0}`, fill: 'none', stroke: 'rgba(244,241,234,.55)', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  const fall = (u) => Y0 - (Y0 - YT) * (0.08 + 0.92 * Math.exp(-u * 2.6));
  let d = ''; for (let i = 0; i <= 60; i++) { const u = i / 60; d += (i ? 'L' : 'M') + (X0 + u * (X1 - X0)).toFixed(1) + ' ' + fall(u).toFixed(1); }
  const crv = svg('path', { d, fill: 'none', stroke: C.coral, 'stroke-width': 12, 'stroke-linecap': 'round' }); cs.appendChild(crv);
  const dot = svg('circle', { cx: X1, cy: fall(1), r: 20, fill: C.sun }); cs.appendChild(dot);
  label(CHT, 'RECALLED', { x: X0 + 40, y: YT - 80, size: 50, color: C.cyan, weight: 800 });
  label(CHT, '0', { x: X0, y: Y0 + 56, size: 50, color: C.paper, weight: 800 });
  label(CHT, '18 SECONDS', { x: X1, y: Y0 + 56, size: 50, color: C.paper, weight: 800 });
  const oneTen = label(CHT, 'ABOUT 1 IN 10', { x: X1 + 40, y: fall(1) - 80, size: 60, color: C.sun, weight: 800 });
  gsap.set(CHT, { autoAlpha: 0 }); show(CHT, cue('e8:After#2') - 0.3, 0.3);
  gsap.set([dot, oneTen], { autoAlpha: 0 });
  fx.draw(tl, crv, cue('e8:counting') - 0.2, 1.4); ctx.sfx('swish', cue('e8:counting'), { gain: 0.35 });
  tl.to(dot, { autoAlpha: 1, duration: 0.2 }, cue('e8:one') - 0.2); fx.in(tl, oneTen, cue('e8:one') - 0.15); ctx.sfx('ding', cue('e8:ten'), { gain: 0.4 });
  const fd = keyPhrase(top, 'Memories just _fade_?', { x: 960, y: 950, size: 76 });
  fx.in(tl, fd, cue('e8:fade') - 0.25);
  fx.out(tl, fd, cue('e9') - 0.3); hide(CHT, cue('e9') - 0.3, 0.25);

  // ------------------------------------------------------------ e9: the first round alone; later rounds drop; crowding
  const at = label(top, 'ANOTHER TEAM: THE FIRST ROUND ALONE', { x: 960, y: 150, size: 56, color: C.cyan, weight: 800 });
  fx.in(tl, at, cue('e9:another') - 0.15); fx.out(tl, at, cue('e9:Time') - 0.3);
  const BASE = 800, HS = [470, 330, 250, 210, 190];
  const BR = el('div', 'layer'); world.appendChild(BR);
  const bars = HS.map((h, i) => { const x = 620 + i * 170; const b = el('div', 'abs', { left: x - 60 + 'px', top: BASE - h + 'px', width: '120px', height: h + 'px', background: i === 0 ? C.mint : C.coral, borderRadius: '18px 18px 0 0', transformOrigin: '50% 100%' }); BR.appendChild(b); gsap.set(b, { scaleY: 0 }); return b; });
  BR.appendChild(el('div', 'abs', { left: '520px', top: BASE + 'px', width: '880px', height: '6px', borderRadius: '3px', background: C.line }));
  const lr1 = label(BR, 'ROUND 1', { x: 620, y: BASE + 56, size: 50, color: C.mint, weight: 800 });
  const lrl = label(BR, 'LATER ROUNDS', { x: 1130, y: BASE + 56, size: 50, color: C.coral, weight: 800 });
  gsap.set([lr1, lrl], { autoAlpha: 0 });
  gsap.set(BR, { autoAlpha: 0 }); show(BR, cue('e9:first') - 0.35, 0.25);
  tl.to(bars[0], { scaleY: 1, duration: 0.5, ease: 'power3.out' }, cue('e9:first') - 0.2); fx.in(tl, lr1, cue('e9:first') - 0.1);
  const nf = label(BR, 'ALMOST NO FORGETTING', { x: 620, y: BASE - 540, size: 50, color: C.mint, weight: 800 }); fx.in(tl, nf, cue('e9:Almost') - 0.15);
  bars.slice(1).forEach((b, i) => tl.to(b, { scaleY: 1, duration: 0.4, ease: 'power3.out' }, cue('e9:later') - 0.2 + i * 0.12));
  fx.in(tl, lrl, cue('e9:later') - 0.1); ctx.sfx('swish', cue('e9:later'), { gain: 0.35 });
  hide(BR, cue('e9:Time') - 0.3, 0.25);
  // not time; crowding
  const ck = svgLayer(world);
  const clk = svg('g', {}, [svg('circle', { cx: 960, cy: 420, r: 150, fill: C.paper }), svg('circle', { cx: 960, cy: 420, r: 126, fill: C.ink3 }), svg('line', { x1: 960, y1: 420, x2: 960, y2: 330, stroke: C.paper, 'stroke-width': 14, 'stroke-linecap': 'round' }), svg('line', { x1: 960, y1: 420, x2: 1025, y2: 450, stroke: C.paper, 'stroke-width': 14, 'stroke-linecap': 'round' })]);
  ck.appendChild(clk); gsap.set(clk, { autoAlpha: 0 }); tl.to(clk, { autoAlpha: 1, duration: 0.25 }, cue('e9:Time') - 0.2);
  const xx = cross(ck, 960, 420, { s: 3.2, width: 24 }); gsap.set(xx, { autoAlpha: 0 });
  tl.set(xx, { autoAlpha: 1 }, cue("e9:wasn't") - 0.05); fx.draw(tl, xx, cue("e9:wasn't") - 0.05, 0.3); ctx.sfx('thud', cue("e9:wasn't") + 0.15, { gain: 0.4 });
  const nt = keyPhrase(top, 'Not _time_', { x: 960, y: 700, size: 100 });
  fx.in(tl, nt, cue("e9:wasn't") - 0.1); fx.out(tl, nt, cue('e9:Old') - 0.3);
  tl.to([clk, xx], { autoAlpha: 0, duration: 0.25 }, cue('e9:Old') - 0.3);
  const cr = keyPhrase(top, 'Old letters _crowd_ out new ones', { x: 960, y: 820, size: 88 });
  fx.in(tl, cr, cue('e9:crowding') - 0.25); fx.out(tl, cr, cue('e10') - 0.3);
  // old letters as loose tiles (interference, not full slots); a new Q is knocked away
  const oldPos = [[620, 420, -10], [820, 520, 8], [1100, 430, -6], [1300, 530, 12]];
  const oldL = ['K', 'F', 'R', 'T'].map((ch, i) => { const [x, y, r] = oldPos[i]; const n = item(world, { t: ch, color: C.coral }, { x, y, s: 160 }); gsap.set(n, { autoAlpha: 0, rotation: r }); return n; });
  oldL.forEach((n, i) => fx.in(tl, n, cue('e9:Old') + i * 0.12, { dur: 0.3 }));
  const nw = item(world, { t: 'Q', color: C.sun }, { x: 960, y: 170, s: 150 }); gsap.set(nw, { autoAlpha: 0 });
  tl.to(nw, { autoAlpha: 1, duration: 0.2 }, cue('e9:new') - 0.3);
  tl.to(nw, { y: '+=150', duration: 0.35, ease: 'power2.in' }, cue('e9:new') - 0.1);
  tl.to(nw, { y: '-=110', x: '+=420', rotation: 30, autoAlpha: 0, duration: 0.6, ease: 'power2.out' }, cue('e9:new') + 0.25);
  ctx.sfx('pop', cue('e9:new') + 0.25, { gain: 0.4 });
  oldL.forEach((n) => tl.to(n, { autoAlpha: 0, duration: 0.2 }, cue('e10') - 0.3));

  // ------------------------------------------------------------ e10: try 1, nothing old in the way; round 3, old letters compete
  const A1 = tileRow(world, ['KFR'], { cx: 960, y: 470, s: 170, gap: 26, fill: C.sun });
  gsap.set(A1, { autoAlpha: 0 }); popTiles(ctx, A1, cue('e10') - 0.1, 0.06);
  const t1 = chip(top, 'TRY 1: NOTHING OLD', { x: 960, y: 760, size: 64, color: C.mint });
  fx.in(tl, t1, cue('e10:Nothing') - 0.2);
  const ms = svgLayer(top); const ok = check(ms, 1420, 300, { s: 1.0 }); gsap.set(ok, { autoAlpha: 0 });
  tl.set(ok, { autoAlpha: 1 }, cue('e10:easy') - 0.1); fx.draw(tl, ok, cue('e10:easy') - 0.1, 0.3);
  for (const n of [t1, ok, ...A1]) tl.to(n, { autoAlpha: 0, duration: 0.2 }, cue('e10:By') - 0.3);
  const A3 = tileRow(world, ['FTK'], { cx: 960, y: 470, s: 170, gap: 26, fill: C.sun });
  gsap.set(A3, { autoAlpha: 0 }); popTiles(ctx, A3, cue('e10:third') - 0.2, 0.06);
  const r3c = chip(top, 'ROUND 3: OLD LETTERS IN THE WAY', { x: 960, y: 800, size: 60, color: C.coral });
  fx.in(tl, r3c, cue('e10:third') - 0.1);
  const crowd = 'KFRRKT'.split('').map((ch, i) => {
    const x = [470, 640, 1290, 1460, 380, 1540][i], y = [290, 630, 280, 630, 540, 500][i];
    const n = el('div', 't-display abs', { left: '0px', top: '0px', width: '120px', height: '130px', lineHeight: '130px', textAlign: 'center', fontSize: '86px', color: C.paper, background: 'rgba(255,90,78,.45)', borderRadius: '20px' }, ch);
    world.appendChild(n); gsap.set(n, { x: x - 60, y: y - 65, autoAlpha: 0, rotation: [-12, 9, 7, -10, 14, -8][i] });
    tl.to(n, { autoAlpha: 1, duration: 0.25 }, cue('e10:competing') - 0.2 + i * 0.07);
    tl.to(n, { x: `+=${(960 - x) * 0.08}`, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: 1 }, cue('e10:competing') + 0.1);
    return n;
  });
  ctx.sfx('shimmer', cue('e10:competing'), { gain: 0.3 });
  for (const n of [r3c, ...A3, ...crowd]) fx.out(tl, n, cue('e11') - 0.3);

  // ------------------------------------------------------------ e11: brain training myth-check; SF; bigger chunks
  const q47 = keyPhrase(top, 'Train *4* into _7_?', { x: 960, y: 250, size: 120 });
  fx.in(tl, q47, cue('e11:train') - 0.2); fx.out(tl, q47, cue('e11:Brain') - 0.3);
  const ph = card(world, { x: 560, y: 480, w: 300, h: 520, fill: C.paper, radius: 40 });
  const phs = svgLayer(ph, { w: 300, h: 520 });
  phs.appendChild(svg('rect', { x: 24, y: 40, width: 252, height: 420, rx: 16, fill: C.ink }));
  ['#FFD23F', '#3DDCFF', '#FF5A4E', '#35E0A1', '#8B7BFF', '#FFD23F', '#3DDCFF', '#FF5A4E', '#35E0A1'].forEach((c, i) => phs.appendChild(svg('rect', { x: 46 + (i % 3) * 74, y: 120 + Math.floor(i / 3) * 74, width: 60, height: 60, rx: 10, fill: c })));
  fx.in(tl, ph, cue('e11:Brain') - 0.2); ctx.sfx('pop', cue('e11:Brain'), { gain: 0.4 });
  const bg = label(world, 'BETTER AT THE GAME', { x: 560, y: 800, size: 54, color: C.mint, weight: 800 }); fx.in(tl, bg, cue('e11:better') - 0.15);
  const as = svgLayer(world); const arw = svg('path', { d: 'M780 480 L1150 480 M1110 450 L1150 480 L1110 510', fill: 'none', stroke: 'rgba(244,241,234,.5)', 'stroke-width': 10, 'stroke-dasharray': '22 16', 'stroke-linecap': 'round' }); as.appendChild(arw);
  gsap.set(arw, { autoAlpha: 0 }); tl.to(arw, { autoAlpha: 1, duration: 0.3 }, cue('e11:spreads') - 0.3);
  const ev = label(world, 'EVERYDAY THINKING', { x: 1440, y: 480, size: 60, color: C.paper, weight: 800 }); fx.in(tl, ev, cue('e11:everyday') - 0.15);
  const le = chip(world, 'LITTLE EVIDENCE', { x: 1440, y: 620, size: 56, color: C.coral }); fx.in(tl, le, cue('e11:little') - 0.15);
  const lr = label(top, 'A LARGE REVIEW', { x: 960, y: 170, size: 56, color: C.cyan, weight: 800 }); fx.in(tl, lr, cue('e11:large') - 0.15);
  for (const n of [ph, bg, ev, le, lr]) fx.out(tl, n, cue('e11:Even') - 0.3); tl.to(arw, { autoAlpha: 0, duration: 0.2 }, cue('e11:Even') - 0.3);
  const sf1 = chip(top, 'S F: 79 DIGITS', { x: 960, y: 380, size: 84, color: C.sun });
  const sf2 = chip(top, 'LETTERS: ORDINARY', { x: 960, y: 560, size: 84, color: C.coral });
  fx.in(tl, sf1, cue('e11:seventy-nine') - 0.2); fx.in(tl, sf2, cue('e11:ordinary') - 0.2);
  for (const n of [sf1, sf2]) fx.out(tl, n, cue('e11:What') - 0.3);
  const P2 = places(world, { cx: 960, cy: 470, s: 230, gap: 40 });
  gsap.set(P2.root, { autoAlpha: 0 }); show(P2.root, cue('e11:What') - 0.2, 0.3);
  const grow = ['7', 'K', 'FBI', '3:49.2'].map((t, i) => { const n = item(world, { t, color: C.sun, size: t.length > 3 ? 60 : t.length > 1 ? 90 : 130 }, { x: P2.slots[i].x, y: 470, s: 210 }); gsap.set(n, { autoAlpha: 0 }); return n; });
  grow.forEach((n, i) => fx.in(tl, n, cue('e11:size') - 0.2 + i * 0.12, { dur: 0.3 }));
  const sz = keyPhrase(top, 'Bigger *chunks*. Still _4_ places.', { x: 960, y: 800, size: 84 });
  fx.in(tl, sz, cue('e11:chunks') - 0.2);
  for (const n of [sz, ...grow]) fx.out(tl, n, cue('e12') - 0.3); hide(P2.root, cue('e12') - 0.3, 0.25);

  // ------------------------------------------------------------ e12: the ending = frame 0 of chapter 1
  const F = el('div', 'layer'); world.appendChild(F);
  const { items, extra } = fourPicture(F, { cx: 860, cy: 660, s: 210 });
  gsap.set(F, { autoAlpha: 0 }); show(F, cue('e12') - 0.2, 0.35);
  const fhd = headline(top, 'Your mind holds\nabout *4* things', { x: 96 + 760, y: 265, size: 132, width: 1600, align: 'left' });
  fx.words(tl, fhd, cue('e12:mind') - 0.2, { stagger: 0.07 });
  const mt = tag(ui, 'Memory test'); gsap.set(mt, { autoAlpha: 0 }); show(mt, cue('e12') - 0.1, 0.3);
  const n7 = stamp(top, 'Not 7', { x: 1600, y: 230, size: 110, color: C.coral, rotate: -8 });
  fx.stamp(tl, n7, cue('e12:Not') - 0.05); ctx.sfx('thud', cue('e12:Not') + 0.1, { gain: 0.45 });
  fx.pulse(tl, fhd.words[2], cue('e12:About#2') - 0.05, { scale: 1.25, dur: 0.4 });
  const lobe = Lobe(world, { x: 1650, y: 800, size: 200 }); lobe.idle(ctx, { amp: 5 }); lobe.look(-0.6, -0.9); lobe.lid(0.3);
  fx.in(tl, lobe, cue('e12') - 0.1); lobe.blink(tl, cue('e12:estimate')); lobe.lookTo(tl, cue('e12:trick') - 0.1, -0.9, 0.1);
  ctx.onFrame((t) => gsap.set(extra, { rotation: 18 + Math.sin(t * 2.4) * 7 }));
  const ea = keyPhrase(top, 'What you put in *each* *one*', { x: 860, y: 905, size: 88 });
  fx.in(tl, ea, cue('e12:trick') - 0.2);
  items.forEach((n, i) => fx.pulse(tl, n, cue('e12:each') + i * 0.1, { scale: 1.15 }));
  fx.out(tl, n7, cue('e12:trick') - 0.3);
}
