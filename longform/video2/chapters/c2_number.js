// Chapter 2: pick a digit. Read 2 (seven), the study (about 1,800 people, 28% said seven, nearly three times
// chance), why seven feels random (not an end, not the middle, not even), the least random answer, and a coin
// spinning in as the teaser for read 3.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, place, headline, label, keyPhrase, tag, card, thinkRing, Lobe, fx, svgLayer, stamp, camera, figure } from '/engine/js/kit.js';
import { readsTally } from './lib/cards.js';

const TX = (i) => 960 + (i - 4.5) * 165;
const TY = 430, BASE = 760, PER = 440 / 28;          // bar px per percent
// the other nine bars are schematic (not data): low, roughly level, unlabeled
const LOW = [7.5, 8.5, 8, 9, 8.5, 8, 9, 0, 8.5, 7.5];

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  const cam = camera(world);
  tl.to(world, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3); tl.to(ui, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  const reads = readsTally(ui); reads.set(1); reads.mark(tl, cue('n2'), 2);
  const t2 = tag(ui, 'Read 2 / 7'); fx.fadeIn(tl, t2, 0.25, 0.4);
  const slot2 = svgLayer(ui); const s2r = svg('circle', { cx: 1824 - 6 * 44 + 22, cy: 96, r: 18, fill: 'none', stroke: C.sun, 'stroke-width': 5, opacity: 0 }); slot2.appendChild(s2r);
  tl.fromTo(s2r, { opacity: 0.95, attr: { r: 18 } }, { opacity: 0, attr: { r: 56 }, duration: 0.6, ease: 'power2.out', immediateRender: false }, cue('n1:two'));

  // ------------------------------------------------------------ Lobe
  const lobe = Lobe(world, { x: 1640, y: 790, size: 250 }); lobe.idle(ctx); lobe.look(-0.8, -0.3);
  gsap.set(lobe, { autoAlpha: 0 }); fx.in(tl, lobe, 0.15, { dur: 0.45 });
  [2.0, 8.3, 11.0, 14.8, 18.6, 24.2, 27.0, 31.7, 36.2, 39.2].forEach((b) => lobe.blink(tl, b));

  // ------------------------------------------------------------ n1: read number two; a single digit, zero to nine. Quick.
  const r2 = headline(world, 'Read *2*', { x: 960, y: 430, size: 220, width: 1200 });
  fx.words(tl, r2, 0.3, { stagger: 0.35 }); fx.out(tl, r2, cue('n1:Think') - 0.1);
  ctx.sfx('pop', cue('n1:two') - 0.05, { gain: 0.5, pitch: 3 });
  lobe.lookTo(tl, 0.6, -0.9, -0.5);
  const tiles = Array.from({ length: 10 }, (_, i) => {
    const w = el('div', 'abs'); world.appendChild(w);
    const c = card(w, { x: 0, y: 0, w: 150, h: 190, fill: C.ink3, radius: 26, rim: 'rgba(120,140,255,.4)' });
    const d = el('div', 't-display', { position: 'absolute', left: 0, top: '22px', width: '150px', textAlign: 'center', fontSize: '150px', color: C.paper, lineHeight: 1 }, String(i));
    c.appendChild(d);
    gsap.set(w, { x: TX(i), y: TY, autoAlpha: 0 }); w.c = c; w.d = d; return w;
  });
  const tileIn = cue('n1:single') - 0.15;
  tiles.forEach((w, i) => {
    tl.fromTo(w, { autoAlpha: 0, y: TY + 40, scale: 0.6 }, { autoAlpha: 1, y: TY, scale: 1, duration: 0.36, ease: 'back.out(1.8)', immediateRender: false }, tileIn + i * 0.07);
    ctx.sfx('tick', tileIn + i * 0.07, { gain: 0.22, pitch: i });
  });
  const bump = (i, at, s = 1.12) => tl.to(tiles[i], { scale: s, duration: 0.14, ease: 'power2.out', yoyo: true, repeat: 1 }, at);
  bump(0, cue('n1:zero') - 0.05); bump(9, cue('n1:nine') - 0.05);
  lobe.lookTo(tl, cue('n1:zero') - 0.1, -1, -0.6); lobe.lookTo(tl, cue('n1:nine') - 0.1, -0.4, -0.7);
  const quick = keyPhrase(world, '*Quick.*', { x: 960, y: 720, size: 110 });
  fx.in(tl, quick, cue('n1:Quick') - 0.12); fx.out(tl, quick, cue('n1.end') + 0.05);
  ctx.sfx('pop', cue('n1:Quick') - 0.1, { gain: 0.45, pitch: 5 });
  const ring = thinkRing(world, { x: 960, y: 720, r: 46, width: 12 }); gsap.set(ring, { autoAlpha: 0 });
  const rA = cue('n1.end') + 0.15, rB = cue('n2') - 0.1;
  tl.to(ring, { autoAlpha: 1, duration: 0.15 }, rA - 0.1); ring.run(tl, rA, rB - rA); tl.to(ring, { autoAlpha: 0, duration: 0.15 }, rB);
  tl.to(lobe.state, { lid: 0.55, dx: -0.5, dy: -0.3, duration: 0.3, onUpdate: lobe.apply }, rA);
  tl.to(lobe.state, { lid: 0, duration: 0.15, onUpdate: lobe.apply }, cue('n2:seven') - 0.1);

  // ------------------------------------------------------------ n2: is it seven?
  const s7 = cue('n2:seven') - 0.08;
  tl.to(tiles[7], { y: TY - 50, scale: 1.12, duration: 0.35, ease: 'back.out(2)' }, s7);
  tl.to(tiles[7].c, { background: C.sun, duration: 0.2 }, s7); tl.to(tiles[7].d, { color: C.ink, duration: 0.2 }, s7);
  tiles.forEach((w, i) => { if (i !== 7) tl.to(w, { opacity: 0.45, duration: 0.3 }, s7); });
  const burst = svgLayer(world); world.insertBefore(burst, tiles[0]);
  [0, 1].forEach((k) => { const c = svg('circle', { cx: TX(7), cy: TY - 50, r: 120, fill: 'none', stroke: C.sun, 'stroke-width': 8, opacity: 0 }); burst.appendChild(c);
    tl.fromTo(c, { opacity: 0.85, attr: { r: 120 } }, { opacity: 0, attr: { r: 300 }, duration: 0.8, ease: 'power2.out', immediateRender: false }, s7 + 0.1 + k * 0.16); });
  ctx.sfx('ding', s7 + 0.05, { gain: 0.55 }); ctx.sfx('shimmer', s7 + 0.1, { gain: 0.3 });
  lobe.lookTo(tl, s7, -0.7, -0.6); lobe.surprise(tl, s7 + 0.05, 0.8);

  // ------------------------------------------------------------ n3: the bar chart (about 1,800 people; 28% said seven; nearly 3x chance)
  const n3 = cue('n3');
  const axisAt = n3 - 0.35;
  tiles.forEach((w, i) => {
    tl.to(w, { y: 840, scale: 0.5, opacity: 1, duration: 0.6, ease: 'power3.inOut' }, axisAt + i * 0.02);
  });
  tl.to(tiles[7].c, { background: C.ink3, duration: 0.3 }, axisAt); tl.to(tiles[7].d, { color: C.sun, duration: 0.3 }, axisAt);
  ctx.sfx('swish', axisAt, { gain: 0.4 });
  tl.to(lobe, { x: 1700, y: 400, scale: 0.85, duration: 0.7, ease: 'power3.inOut' }, axisAt);
  const chart = el('div', 'layer'); world.insertBefore(chart, tiles[0]);
  chart.appendChild(el('div', 'abs', { left: (TX(0) - 80) + 'px', top: (BASE) + 'px', width: (TX(9) - TX(0) + 160) + 'px', height: '6px', borderRadius: '3px', background: C.line }));
  const bars = Array.from({ length: 10 }, (_, i) => {
    const b = el('div', 'abs', { left: (TX(i) - 52) + 'px', top: BASE + 'px', width: '104px', height: '0px', borderRadius: '16px 16px 0 0',
      background: i === 7 ? C.sun : 'rgba(244,241,234,.42)', boxShadow: i === 7 ? 'inset 4px 4px 0 rgba(255,255,255,.35)' : 'none' });
    chart.appendChild(b); return b;
  });
  gsap.set(chart, { autoAlpha: 0 }); tl.to(chart, { autoAlpha: 1, duration: 0.2 }, axisAt + 0.3);
  const lowAt = cue('n3:eighteen') + 0.2;
  bars.forEach((b, i) => { if (i !== 7) { const hh = LOW[i] * PER; tl.to(b, { height: hh, top: BASE - hh, duration: 0.6, ease: 'power3.out' }, lowAt + i * 0.04); } });
  // the people
  const crowd = el('div', 'layer'); world.appendChild(crowd);
  const pAt = cue('n3:eighteen') - 0.25;
  for (let i = 0; i < 22; i++) {
    const x = 900 + (i - 10.5) * 52, f = figure(crowd, { x, y: 300, size: 54, color: i % 3 === 1 ? '#CFC9BC' : C.paper });
    gsap.set(f, { autoAlpha: 0 }); tl.fromTo(f, { autoAlpha: 0, y: 320 }, { autoAlpha: 1, y: 300, duration: 0.28, ease: 'back.out(2)', immediateRender: false }, pAt + Math.abs(i - 10.5) * 0.02);
  }
  const ppl = label(crowd, 'About 1,800 people', { x: 900, y: 200, size: 56, color: C.cyan });
  fx.in(tl, ppl, cue('n3:people') - 0.2);
  ctx.sfx('pop', pAt, { gain: 0.4 }); ctx.sfx('pop', pAt + 0.2, { gain: 0.3, pitch: 3 });
  tl.to(crowd, { autoAlpha: 0, y: -20, duration: 0.3, ease: 'power2.in' }, cue('n3:twenty-eight') - 0.45);
  lobe.lookTo(tl, pAt, -1, -0.8);
  // seven: 28%
  const sevAt = cue('n3:twenty-eight') - 0.2, H7 = 28 * PER;
  tl.to(bars[7], { height: H7, top: BASE - H7, duration: 0.9, ease: 'power3.out' }, sevAt);
  const pct = el('div', 't-display', { fontSize: '110px', color: C.sun, whiteSpace: 'nowrap' }); world.appendChild(pct); place(pct, TX(7), BASE - H7 - 70);
  const pv = { v: 0 }; const showP = () => { pct.textContent = Math.round(pv.v) + '%'; }; showP();
  gsap.set(pct, { autoAlpha: 0 }); tl.to(pct, { autoAlpha: 1, duration: 0.2 }, sevAt + 0.1);
  tl.to(pv, { v: 28, duration: 0.9, ease: 'power3.out', onUpdate: showP }, sevAt);
  ctx.sfx('rise', sevAt - 0.1, { gain: 0.35 }); ctx.sfx('pop', sevAt + 0.8, { gain: 0.45, pitch: 4 });
  tl.to(tiles[7], { scale: 0.62, duration: 0.15, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('n3:seven') - 0.05);
  lobe.lookTo(tl, sevAt, -0.6, -0.7);
  // chance line, nearly three times
  const chL = svgLayer(world); world.insertBefore(chL, tiles[0]);
  const yC = BASE - 10 * PER;
  const chLine = svg('line', { x1: TX(0) - 80, y1: yC, x2: TX(9) + 80, y2: yC, stroke: C.cyan, 'stroke-width': 6, 'stroke-dasharray': '18 14' }); chL.appendChild(chLine);
  gsap.set(chLine, { opacity: 0 }); tl.to(chLine, { opacity: 1, duration: 0.1 }, cue('n3:Nearly') - 0.2);
  tl.fromTo(chLine, { attr: { x2: TX(0) - 80 } }, { attr: { x2: TX(9) + 80 }, duration: 0.6, ease: 'power2.inOut', immediateRender: false }, cue('n3:Nearly') - 0.2);
  const chLab = label(world, 'Chance', { x: TX(0) + 10, y: yC - 46, size: 52, color: C.cyan }); fx.in(tl, chLab, cue('n3:chance') - 0.2);
  ctx.sfx('swish', cue('n3:Nearly') - 0.2, { gain: 0.3 });
  // three chance-sized steps marked on the 7 bar
  const steps = svgLayer(world);
  const stepLines = [1, 2].map((k) => { const y = BASE - k * 10 * PER; const l = svg('line', { x1: TX(7) - 52, y1: y, x2: TX(7) + 52, y2: y, stroke: C.ink, 'stroke-width': 6, opacity: 0 }); steps.appendChild(l); return l; });
  stepLines.forEach((l, k) => tl.to(l, { opacity: 0.85, duration: 0.15 }, cue('n3:three') - 0.05 + k * 0.18));
  const x3 = keyPhrase(world, 'Nearly *3x* chance', { x: 640, y: 200, size: 96 });
  fx.in(tl, x3, cue('n3:three') - 0.15);
  ctx.sfx('tick', cue('n3:three'), { gain: 0.4, pitch: 3 }); ctx.sfx('tick', cue('n3:three') + 0.18, { gain: 0.4, pitch: 6 });
  lobe.lookTo(tl, cue('n3:chance'), -1, -0.3);
  // chart out, tiles back up
  const n4 = cue('n4');
  const chartOut = n4 - 0.35;
  [x3, chLab, pct].forEach((n) => fx.out(tl, n, chartOut));
  tl.to([chart, chL, steps], { autoAlpha: 0, duration: 0.3 }, chartOut);
  tiles.forEach((w, i) => tl.to(w, { y: TY, scale: 1, duration: 0.6, ease: 'power3.inOut' }, chartOut + 0.1 + i * 0.02));
  tl.to(tiles[7].d, { color: C.paper, duration: 0.3 }, chartOut);
  ctx.sfx('swish', chartOut + 0.1, { gain: 0.4 });
  tl.to(lobe, { x: 1640, y: 790, scale: 1, duration: 0.7, ease: 'power3.inOut' }, chartOut);

  // ------------------------------------------------------------ n4: why? seven feels the most random
  const why = keyPhrase(world, 'Why *7?*', { x: 960, y: 720, size: 110 });
  fx.in(tl, why, cue('n4:explanation') - 0.2); fx.out(tl, why, cue('n4:Seven') - 0.25);
  lobe.lookTo(tl, cue('n4:explanation'), -0.9, -0.5); lobe.squint(tl, cue('n4:interesting') - 0.1, 0.7, 0.4);
  tl.to(tiles, { y: TY - 14, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1, stagger: 0.05 }, cue('n4:interesting') - 0.2);
  ctx.sfx('swish', cue('n4:interesting') - 0.2, { gain: 0.25 });
  const feelsAt = cue('n4:Seven') - 0.1;
  tl.to(tiles[7], { y: TY - 40, scale: 1.08, duration: 0.35, ease: 'back.out(2)' }, feelsAt);
  tl.to(tiles[7].d, { color: C.sun, duration: 0.2 }, feelsAt);
  ctx.sfx('pop', feelsAt, { gain: 0.45, pitch: 4 });
  const feels = keyPhrase(world, 'Feels most *random*', { x: 960, y: 720, size: 100 });
  fx.in(tl, feels, cue('n4:feels') - 0.15); fx.out(tl, feels, cue('n5') - 0.2);
  lobe.lookTo(tl, feelsAt, -0.7, -0.7);

  // ------------------------------------------------------------ n5: not at an end, not in the middle, not even -> you reach for seven
  const kill = (idx, at) => idx.forEach((i, k) => { tl.to(tiles[i], { opacity: 0.22, y: TY + 30, duration: 0.35, ease: 'power2.out' }, at + k * 0.06); });
  const tagAbove = (text, x, at, out) => { const l = label(world, text, { x, y: TY - 172, size: 52, cls: 't-mono', color: C.cyan }); fx.in(tl, l, at, { dur: 0.3 }); fx.out(tl, l, out); return l; };
  const endAt = cue('n5:end') - 0.2;
  tagAbove('END', TX(0), endAt, cue('n5:It#2') - 0.15); tagAbove('END', TX(9), endAt + 0.05, cue('n5:It#2') - 0.15);
  kill([0, 9], endAt + 0.1);
  const kEnd = keyPhrase(world, 'Not an *end*', { x: 960, y: 720, size: 100 }); fx.in(tl, kEnd, endAt); fx.out(tl, kEnd, cue('n5:It#2') - 0.15);
  ctx.sfx('drop', endAt + 0.1, { gain: 0.4 });
  const midAt = cue('n5:middle') - 0.2;
  tagAbove('MIDDLE', 960, midAt, cue('n5:It#3') - 0.15);
  kill([4, 5], midAt + 0.1);
  const kMid = keyPhrase(world, 'Not the *middle*', { x: 960, y: 720, size: 100 }); fx.in(tl, kMid, midAt); fx.out(tl, kMid, cue('n5:It#3') - 0.15);
  ctx.sfx('drop', midAt + 0.1, { gain: 0.4, pitch: 2 });
  const evAt = cue('n5:even') - 0.2;
  [2, 6, 8].forEach((i, k) => tagAbove('EVEN', TX(i), evAt + k * 0.05, cue('n5:So') - 0.2));
  kill([2, 6, 8], evAt + 0.1);
  const kEv = keyPhrase(world, 'Not *even*', { x: 960, y: 720, size: 100 }); fx.in(tl, kEv, evAt); fx.out(tl, kEv, cue('n5:So') - 0.2);
  ctx.sfx('drop', evAt + 0.1, { gain: 0.4, pitch: 4 });
  lobe.lookTo(tl, endAt, -1, -0.6); lobe.lookTo(tl, midAt, -0.8, -0.6); lobe.lookTo(tl, evAt, -0.9, -0.5);
  // the reach: a sun ring hops along what's left (1, 3) and lands on 7
  const hop = svgLayer(world);
  const hr = svg('circle', { cx: TX(1), cy: TY, r: 118, fill: 'none', stroke: C.sun, 'stroke-width': 9, opacity: 0 }); hop.appendChild(hr);
  const reachAt = cue('n5:reach') - 0.1;
  tl.to(hr, { opacity: 0.9, duration: 0.2 }, reachAt);
  tl.to(hr, { attr: { cx: TX(3) }, duration: 0.45, ease: 'power3.inOut' }, cue('n5:something') - 0.1);
  tl.to(hr, { attr: { cx: TX(7), cy: TY - 40 }, duration: 0.6, ease: 'power3.inOut' }, cue('n5:seven') - 0.55);
  ctx.sfx('tick', reachAt, { gain: 0.35 }); ctx.sfx('tick', cue('n5:something') - 0.1, { gain: 0.35, pitch: 3 });
  const landAt = cue('n5:seven') - 0.05;
  tl.to(hr, { attr: { r: 160 }, opacity: 0, duration: 0.5, ease: 'power2.out' }, landAt);
  tl.to(tiles[7].c, { background: C.sun, duration: 0.2 }, landAt); tl.to(tiles[7].d, { color: C.ink, duration: 0.2 }, landAt);
  tl.to(tiles[7], { y: TY - 60, scale: 1.18, duration: 0.35, ease: 'back.out(2)' }, landAt);
  [1, 3].forEach((i) => tl.to(tiles[i], { opacity: 0.4, duration: 0.3 }, landAt));
  ctx.sfx('ding', landAt, { gain: 0.5 });
  const reach = keyPhrase(world, 'You reach for *7*', { x: 960, y: 720, size: 100 });
  fx.in(tl, reach, cue('n5:reach') - 0.15); fx.out(tl, reach, cue('n6') - 0.2);
  lobe.lookTo(tl, reachAt, -1, -0.5); lobe.lookTo(tl, landAt, -0.6, -0.7);

  // ------------------------------------------------------------ n6: the least random answer there is
  const n6 = cue('n6');
  tiles.forEach((w, i) => { if (i !== 7) tl.to(w, { autoAlpha: 0, duration: 0.3 }, n6 - 0.2 + Math.abs(i - 7) * 0.02); });
  tl.to(tiles[7], { x: 960, y: 420, scale: 1.7, duration: 0.7, ease: 'power3.inOut' }, n6 - 0.15);
  ctx.sfx('whoosh', n6 - 0.15, { gain: 0.4 });
  const least = stamp(world, 'Least random', { x: 960, y: 640, size: 112, color: C.coral, rotate: -7 });
  fx.stamp(tl, least, cue('n6:least') - 0.12); ctx.sfx('thud', cue('n6:least') + 0.05, { gain: 0.6 });
  tl.to(lobe, { x: 1620, y: 520, scale: 1.15, duration: 0.7, ease: 'power3.inOut' }, n6 - 0.1);
  lobe.lookTo(tl, n6 + 0.3, -1, -0.2); lobe.surprise(tl, cue('n6:least') + 0.05, 0.6);
  cam.to(tl, n6 - 0.1, { x: 960, y: 520, scale: 1.04 }, cue('n7') - n6, 'power1.inOut');

  // ------------------------------------------------------------ n7: if you know this one, it didn't get you. Being random gets harder.
  const n7 = cue('n7');
  fx.out(tl, least, n7 - 0.2);
  tl.to(tiles[7], { x: 420, y: 430, scale: 0.9, duration: 0.7, ease: 'power3.inOut' }, n7 - 0.1);
  tl.to(tiles[7].c, { background: C.ink3, duration: 0.4 }, n7); tl.to(tiles[7].d, { color: C.sun, duration: 0.4 }, n7);
  cam.to(tl, n7 - 0.1, { x: 960, y: 540, scale: 1 }, 0.8, 'power2.inOut');
  tl.to(lobe, { x: 960, y: 470, scale: 1.4, duration: 0.8, ease: 'power3.inOut' }, n7 - 0.1);
  lobe.lookTo(tl, n7 + 0.3, -0.9, -0.1);
  // the shrug: eyes roll up and aside, a half-lid, the body tilts
  const shAt = cue("n7:didn't") - 0.15;
  tl.to(lobe.state, { dx: 0.7, dy: -0.9, lid: 0.35, duration: 0.3, onUpdate: lobe.apply }, shAt);
  tl.to(lobe.state, { dx: -0.7, dy: -0.9, duration: 0.35, onUpdate: lobe.apply }, shAt + 0.45);
  tl.to(lobe.state, { dx: 0, dy: 0.1, lid: 0, duration: 0.3, onUpdate: lobe.apply }, cue('n7:fine') + 0.1);
  tl.to(lobe, { rotation: -7, duration: 0.3, ease: 'power2.out' }, shAt).to(lobe, { rotation: 6, duration: 0.4, ease: 'power2.inOut' }, shAt + 0.4).to(lobe, { rotation: 0, duration: 0.35, ease: 'power2.inOut' }, shAt + 0.9);
  ctx.sfx('swish', shAt, { gain: 0.25 });
  const fine = keyPhrase(world, 'Knew it? *Fine.*', { x: 960, y: 800, size: 100 });
  fx.in(tl, fine, shAt + 0.1); fx.out(tl, fine, cue('n7:Being') - 0.2);
  // the coin spins in (teaser for read 3)
  const coinAt = cue('n7:Being') - 0.2, CS = 260;
  const coinW = el('div', '', { width: CS + 'px', height: CS + 'px' }); world.appendChild(coinW); place(coinW, 1520, 430);
  const cSh = el('div', 'abs', { left: CS * 0.14 + 'px', top: CS * 0.98 + 'px', width: CS * 0.72 + 'px', height: CS * 0.14 + 'px', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(2,4,14,.6), rgba(2,4,14,0))' });
  const edge = el('div', 'abs', { width: CS + 'px', height: CS + 'px', borderRadius: '50%', background: '#5E6573' });
  const face = svg('svg', { width: CS, height: CS, viewBox: '0 0 200 200', style: 'position:absolute;left:0;top:0;overflow:visible' });
  face.append(svg('circle', { cx: 100, cy: 100, r: 99, fill: '#5E6573' }), svg('circle', { cx: 98, cy: 98, r: 96, fill: '#F7F9FC' }), svg('circle', { cx: 100, cy: 100, r: 91, fill: '#B9BFCB' }),
    svg('circle', { cx: 100, cy: 100, r: 80, fill: '#8E96A6' }), svg('circle', { cx: 101.5, cy: 101.5, r: 78, fill: '#B3BAC7' }),
    svg('path', { d: 'M100 52 L112 86 L148 86 L119 107 L130 142 L100 121 L70 142 L81 107 L52 86 L88 86 Z', fill: '#E2E6EE', transform: 'translate(-2 -2)' }),
    svg('path', { d: 'M100 52 L112 86 L148 86 L119 107 L130 142 L100 121 L70 142 L81 107 L52 86 L88 86 Z', fill: '#8E96A6', transform: 'translate(2.5 2.5)', opacity: 0.6 }));
  const spinB = el('div', 'abs', { width: CS + 'px', height: CS + 'px' }); spinB.append(edge, face);
  coinW.append(cSh, spinB);
  gsap.set(coinW, { autoAlpha: 0 });
  const cmv = { x: 700, a: 0 };
  tl.set(coinW, { autoAlpha: 1 }, coinAt);
  tl.fromTo(cmv, { x: 700 }, { x: 0, duration: 0.9, ease: 'power3.out', immediateRender: false }, coinAt);
  ctx.onFrame((t) => {
    const a = Math.max(0, t - coinAt) * 7.5, sx = Math.cos(a), s = Math.max(Math.abs(sx), 0.05), off = 12 * Math.sin(a);
    face.style.transform = `scaleX(${s.toFixed(4)})`;
    edge.style.transform = `translateX(${off.toFixed(2)}px) scaleX(${s.toFixed(4)})`;
    spinB.style.transform = `translateX(${cmv.x.toFixed(1)}px)`;
    cSh.style.transform = `translateX(${cmv.x.toFixed(1)}px)`;
  });
  ctx.sfx('whoosh', coinAt, { gain: 0.45 }); ctx.sfx('shimmer', coinAt + 0.4, { gain: 0.3 });
  tl.to(lobe, { x: 860, y: 520, scale: 1.1, duration: 0.6, ease: 'power3.inOut' }, coinAt);
  tl.to(tiles[7], { autoAlpha: 0, x: 300, duration: 0.35, ease: 'power2.in' }, coinAt);
  lobe.lookTo(tl, coinAt + 0.2, 1, -0.2);
  const harder = keyPhrase(world, 'Random gets *harder*', { x: 960, y: 820, size: 100 });
  fx.in(tl, harder, cue('n7:random') - 0.1);
  lobe.surprise(tl, cue('n7:harder') - 0.05, 0.6);
}
