// Chapter 5 (Past 4 / 4): the Libet clock, then the myth-check.
// l1 the clock (dial r 300 at (960, 520), 60 ticks, numerals 0..55, one sun dot, one lap every 2.56 s from cue('l1')).
// l2-clk1-l3 TEST on a still panel: only the dot moves (a small "tap when you feel the urge" note during l2).
// l4 Lobe: surprisingly hard. l5 the experiment as it happened (a pawn at a table, a dial, a hand, electrodes, a
// scrolling trace, BENJAMIN LIBET, 1980s). l6 the time axis: urge at -0.2 s, build-up from -0.5 s, MOVE at 0.
// l7 "your brain decides before you do?" and a scan predicting LEFT / RIGHT. l8 MYTH OR REAL?: timing real,
// meaning ?. l9 6 / 10 vs a coin 5 / 10. l10 2012: noisy traces crossing a threshold, aligned and averaged into a
// ramp. l11 $1,000 donations: the build-up absent. l12 the clock again, a "?" where the dot was. l13 now is assembled.
import { C, el, svg } from '/engine/js/core.js';
import { background, place, headline, label, keyPhrase, tag, card, Lobe, fx, svgLayer, figure, arrow, stamp } from '/engine/js/kit.js';
import { stillPanel, libetClock, LAP, noise1d } from './lib/c45_common.js';

function lab(parent, text, x, y, { size = 52, color = C.paper, cls = 't-display', upper = true, align = 'center' } = {}) {
  const n = el('div', cls, { fontSize: size + 'px', color, whiteSpace: 'pre', ...(upper ? {} : { textTransform: 'none' }) }, text);
  parent.appendChild(n); place(n, x, y); if (align === 'left') gsap.set(n, { xPercent: 0 }); return n;
}
// A flat hand seen from above (fingers up), centred on (0, 0) of its own svg.
function hand(parent, x, y, s = 1) {
  const g = svg('svg', { width: 200 * s, height: 220 * s, viewBox: '-100 -120 200 220' }); g.style.overflow = 'visible';
  const col = '#CFC9BC';
  g.appendChild(svg('ellipse', { cx: 6, cy: 92, rx: 70, ry: 10, fill: 'rgba(3,5,16,.4)' }));
  g.appendChild(svg('rect', { x: -55, y: -10, width: 110, height: 95, rx: 40, fill: col }));
  [[-44, -78, 62], [-17, -98, 82], [10, -94, 78], [37, -74, 60]].forEach(([fx_, fy, h]) => g.appendChild(svg('rect', { x: fx_ - 12, y: fy, width: 24, height: h + 20, rx: 12, fill: col })));
  g.appendChild(svg('rect', { x: 40, y: 0, width: 24, height: 64, rx: 12, fill: col, transform: 'rotate(-38 52 40)' }));
  parent.appendChild(g); place(g, x, y); return g;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const calm = ctx.layer('calm', 5), world = ctx.layer('world', 10), stim = ctx.layer('stim', 30), ui = ctx.layer('ui', 40);
  for (const l of [world, stim, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  const L1 = cue('l1'), L2 = cue('l2'), L3e = ctx.beat('l3').e, L4 = cue('l4'), L5 = cue('l5');
  const Pin = L2 - 0.7, Pout = L3e + 0.35;

  // ------------------------------------------------------------ tag (hidden during the test)
  const tg = tag(ui, 'Past 4 / 4');
  tl.to(tg, { autoAlpha: 0, duration: 0.3 }, Pin - 0.2); tl.to(tg, { autoAlpha: 1, duration: 0.3 }, Pout + 0.5);
  stillPanel(ctx, calm, Pin, Pout, { fadeIn: 0.6, fadeOut: 0.6 });

  // ============================================================ the clock (runs from l1, one lap every 2.56 s)
  const clock = libetClock(stim, { x: 960, y: 520 });
  const phase = (t) => Math.max(0, t - L1) / LAP;
  ctx.onFrame((t) => clock.setPhase(phase(t)));
  fx.in(tl, clock, L1 - 0.25, { from: 0.85, y: 0 }); ctx.sfx('pop', L1 - 0.2, { gain: 0.5 });

  const lobe = Lobe(world, { x: 260, y: 720, size: 220 }); lobe.idle(ctx, { amp: 7 }); gsap.set(lobe, { autoAlpha: 0 });
  fx.in(tl, lobe, cue('l1:single') - 0.2); lobe.look(0.9, -0.4); lobe.blink(tl, cue('l1:around'));
  const lap = el('div', 't-display', { fontSize: '96px', color: C.paper, textAlign: 'center', lineHeight: '1.05' }, `ONE LAP<br><span style="color:${C.sun};text-transform:none">2.5 s</span>`);
  world.appendChild(lap); place(lap, 1610, 520);
  fx.in(tl, lap, cue('l1:One') - 0.12); ctx.sfx('tick', cue('l1:half'), { gain: 0.4 });
  fx.out(tl, lap, Pin - 0.1); fx.out(tl, lobe, Pin - 0.1);

  // l2: the instruction note (top left, l2 only)
  const note = lab(ui, 'Tap when you feel the urge', 96, 118, { size: 48, cls: 't-body', upper: false, align: 'left', color: 'rgba(244,241,234,.8)' });
  gsap.set(note, { autoAlpha: 0 }); tl.to(note, { autoAlpha: 1, duration: 0.4, ease: 'none' }, cue('l2:tap') - 0.1);
  tl.to(note, { autoAlpha: 0, duration: 0.4, ease: 'none' }, ctx.beat('l2').e);

  // ============================================================ l4: surprisingly hard
  tl.to(clock, { x: 560, scale: 0.8, autoAlpha: 0.45, duration: 0.7, ease: 'power3.inOut' }, Pout + 0.2);
  const lobe2 = Lobe(world, { x: 1390, y: 470, size: 300 }); lobe2.idle(ctx, { amp: 8, phase: 2 }); gsap.set(lobe2, { autoAlpha: 0 });
  fx.in(tl, lobe2, L4 - 0.3); lobe2.look(-0.9, 0); ctx.sfx('pop', L4 - 0.25, { gain: 0.45 });
  lobe2.lookTo(tl, cue('l4:Most'), -0.2, 0.2);
  const hard = keyPhrase(world, 'Surprisingly *hard*', { x: 1390, y: 790, size: 92 });
  fx.in(tl, hard, cue('l4:surprisingly') - 0.1); lobe2.squint(tl, cue('l4:hard'), 0.8, 0.4);
  lobe2.blink(tl, cue('l4:Hold') + 0.1); lobe2.lookTo(tl, cue('l4:Hold'), -0.9, -0.2);
  const hold = keyPhrase(world, 'Hold on to *that*', { x: 1390, y: 790, size: 92 });
  fx.out(tl, hard, cue('l4:Hold') - 0.25); fx.in(tl, hold, cue('l4:Hold') - 0.1);
  fx.out(tl, hold, L5 - 0.3); fx.out(tl, lobe2, L5 - 0.3);
  tl.to(clock, { autoAlpha: 0, duration: 0.3 }, L5 - 0.3);

  // ============================================================ l5: the experiment as it happened
  const yr = lab(world, '1980s', 960, 120, { size: 60, color: C.cyan, upper: false });
  const who = lab(world, 'BENJAMIN LIBET', 960, 210, { size: 100 });
  fx.in(tl, yr, cue('l5:nineteen') - 0.15); fx.in(tl, who, cue('l5:Benjamin') - 0.15); ctx.sfx('pop', cue('l5:Benjamin') - 0.1, { gain: 0.45 });
  const scene = el('div', 'layer'); world.appendChild(scene); gsap.set(scene, { autoAlpha: 0 });
  const ss = svgLayer(scene);
  // table
  ss.appendChild(svg('rect', { x: 290, y: 800, width: 1340, height: 26, rx: 13, fill: '#3A4A8C' }));
  ss.appendChild(svg('rect', { x: 330, y: 826, width: 1260, height: 18, rx: 9, fill: '#26306A' }));
  const pawn = figure(scene, { x: 520, y: 650, size: 300, color: C.paper });
  // monitor with the mini dial
  const mon = card(scene, { x: 1000, y: 610, w: 330, h: 290, fill: '#101634', radius: 26, rim: 'rgba(120,140,255,.35)' });
  ss.appendChild(svg('rect', { x: 985, y: 755, width: 30, height: 45, fill: '#26306A' }));
  const mini = libetClock(scene, { x: 1000, y: 610, scale: 0.33, numerals: false });
  const mark = svg('circle', { cx: 0, cy: -222, r: 42, fill: 'none', stroke: C.coral, 'stroke-width': 14, opacity: 0 }); mini.appendChild(mark);
  // hand
  const hnd = hand(scene, 740, 770, 0.8);
  // EEG panel with a scrolling trace
  const eegC = card(scene, { x: 1440, y: 600, w: 380, h: 240, fill: '#101634', radius: 24, rim: 'rgba(120,140,255,.35)' });
  const eeg = document.createElement('canvas'); eeg.width = 380; eeg.height = 240; eeg.className = 'abs'; eegC.appendChild(eeg); const eg = eeg.getContext('2d');
  const eegL = lab(scene, 'BRAIN ACTIVITY', 1440, 430, { size: 48, color: C.cyan });
  // electrodes + wire
  const head = { x: 520, y: 650 - 150 + 0.27 * 300 };
  const elec = [-0.9, -0.45, 0, 0.45, 0.9].map((a) => svg('circle', { cx: head.x + 58 * Math.sin(a), cy: head.y - 58 * Math.cos(a), r: 10, fill: C.cyan, opacity: 0 }));
  const wire = svg('path', { d: `M${head.x} ${head.y - 60} C${head.x + 120} ${head.y - 210} 1150 360 1250 560`, fill: 'none', stroke: C.cyan, 'stroke-width': 5, opacity: 0.0, 'stroke-linecap': 'round' });
  const top = svgLayer(scene); top.appendChild(wire); elec.forEach((e) => top.appendChild(e));
  tl.to(scene, { autoAlpha: 1, duration: 0.35 }, cue('l5:scientist'));
  fx.in(tl, pawn, cue('l5:People') - 0.2); fx.in(tl, mon, cue('l5:watched') - 0.1); fx.in(tl, mini, cue('l5:watched') - 0.05);
  gsap.set(pawn, { autoAlpha: 0 }); gsap.set([mon, mini, hnd, eegC, eegL], { autoAlpha: 0 });
  fx.in(tl, hnd, cue('l5:hand') - 0.25);
  tl.to(hnd, { y: '-=22', duration: 0.12, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('l5:wanted')); ctx.sfx('tick', cue('l5:wanted') + 0.12, { gain: 0.5 });
  // the report: a coral ring where the dot was when the urge was felt
  const tRep = cue('l5:urge') - 0.1, pRep = phase(tRep);
  { const a = 2 * Math.PI * (pRep - Math.floor(pRep)); mark.setAttribute('cx', (222 * Math.sin(a)).toFixed(1)); mark.setAttribute('cy', (-222 * Math.cos(a)).toFixed(1)); }
  tl.to(mark, { opacity: 1, duration: 0.2 }, tRep); ctx.sfx('pop', tRep, { gain: 0.4, pitch: 4 });
  elec.forEach((e, i) => tl.to(e, { opacity: 1, duration: 0.15 }, cue('l5:electrodes') - 0.1 + i * 0.07));
  tl.to(wire, { opacity: 0.7, duration: 0.3 }, cue('l5:scalp'));
  fx.in(tl, eegC, cue('l5:recorded') - 0.3); fx.in(tl, eegL, cue('l5:recorded') - 0.2);
  const nz = noise1d(ctx.rng('eeg')), nz2 = noise1d(ctx.rng('eeg2'));
  const tE0 = cue('l5:recorded') - 0.3, tE1 = cue('l6');
  ctx.onFrame((t) => {
    mini.setPhase(phase(t));
    if (t < tE0 - 0.05 || t > tE1 + 0.1) return;
    eg.clearRect(0, 0, 380, 240);
    eg.strokeStyle = C.cyan; eg.lineWidth = 4; eg.lineJoin = 'round'; eg.beginPath();
    for (let x = 20; x <= 360; x += 3) {
      const u = x + (t - tE0) * 140;
      const y = 120 + 42 * nz(u * 0.03) + 18 * nz2(u * 0.11);
      x === 20 ? eg.moveTo(x, y) : eg.lineTo(x, y);
    }
    eg.stroke();
  });
  const l5out = cue('l6') - 0.3;
  fx.out(tl, yr, l5out); fx.out(tl, who, l5out); tl.to(scene, { autoAlpha: 0, duration: 0.25 }, l5out);

  // ============================================================ l6: the time axis
  const TX = (tau) => 1500 + tau * 1700, AY = 720;
  const ax = svgLayer(world);
  const axArr = arrow(ax, 280, AY, 1680, AY, { color: 'rgba(244,241,234,.6)', width: 6, bend: 0 });
  const moveLine = svg('line', { x1: TX(0), y1: 360, x2: TX(0), y2: AY, stroke: C.paper, 'stroke-width': 6, 'stroke-linecap': 'round' }); ax.appendChild(moveLine);
  const moveL = lab(world, 'MOVE', TX(0), 310, { size: 72 });
  const urgeLine = svg('line', { x1: TX(-0.2), y1: 420, x2: TX(-0.2), y2: AY, stroke: C.sun, 'stroke-width': 6, 'stroke-dasharray': '14 12', 'stroke-linecap': 'round' }); ax.appendChild(urgeLine);
  const urgeL = lab(world, 'URGE', TX(-0.2), 370, { size: 64, color: C.sun });
  const m02 = lab(world, '−0.2 s', TX(-0.2), 780, { size: 56, color: C.sun, upper: false });
  const m05 = lab(world, '−0.5 s', TX(-0.5), 780, { size: 56, color: C.coral, upper: false });
  const ramp = svg('path', { d: `M${TX(-0.75)} 660 L${TX(-0.5)} 660 C${TX(-0.3)} 655 ${TX(-0.12)} 560 ${TX(0)} 430`, fill: 'none', stroke: C.coral, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); ax.appendChild(ramp);
  const rampDot = svg('circle', { cx: TX(-0.5), cy: 660, r: 14, fill: C.coral, opacity: 0 }); ax.appendChild(rampDot);
  const brainL = lab(world, 'BRAIN ACTIVITY', TX(-0.5) - 40, 600, { size: 52, color: C.coral });
  gsap.set([ax, moveL, urgeL, m02, m05, brainL], { autoAlpha: 0 }); gsap.set([urgeLine], { opacity: 0 });
  tl.to(ax, { autoAlpha: 1, duration: 0.3 }, cue('l6') - 0.1); gsap.set(ramp, { opacity: 0 });
  fx.in(tl, moveL, cue('l6:moved') - 0.4);
  tl.to(urgeLine, { opacity: 1, duration: 0.25 }, cue('l6:urge') - 0.1); fx.in(tl, urgeL, cue('l6:urge') - 0.1); ctx.sfx('pop', cue('l6:urge') - 0.05, { gain: 0.45 });
  fx.in(tl, m02, cue('l6:fifth') - 0.1);
  tl.set(ramp, { opacity: 1 }, cue('l6:build-up') - 0.15); fx.draw(tl, ramp, cue('l6:build-up') - 0.15, 1.6); ctx.sfx('rise', cue('l6:build-up') - 0.1, { gain: 0.35 });
  fx.in(tl, brainL, cue('l6:brain') - 0.1);
  tl.to(rampDot, { opacity: 1, duration: 0.2 }, cue('l6:half') - 0.1); fx.in(tl, m05, cue('l6:half') - 0.1); ctx.sfx('pop', cue('l6:half') - 0.05, { gain: 0.45, pitch: -2 });
  const first = keyPhrase(world, '*Brain* first, feeling second', { x: 960, y: 890, size: 76 });
  fx.in(tl, first, cue('l7') - 0.1);
  const l6out = cue('l7:For') - 0.2;
  for (const n of [ax, moveL, urgeL, m02, m05, brainL, first]) fx.out(tl, n, l6out);

  // ============================================================ l7: the story, then the scanner
  const quote = headline(world, '“Your brain decides\nbefore you do”', { x: 820, y: 470, size: 120, width: 1300, color: C.coral });
  fx.words(tl, quote, cue('l7:told') - 0.1, { stagger: 0.16 });
  const bigQ = el('div', 't-display', { fontSize: '340px', color: C.sun }, '?'); world.appendChild(bigQ); place(bigQ, 1640, 470);
  fx.in(tl, bigQ, cue('l7:do') + 0.05); ctx.sfx('pop', cue('l7:do') + 0.05, { gain: 0.5, pitch: -3 });
  fx.out(tl, quote, cue('l7:Later') - 0.25); fx.out(tl, bigQ, cue('l7:Later') - 0.25);
  // flat brain-scan grid
  const grid = el('div', 'layer'); world.appendChild(grid); gsap.set(grid, { autoAlpha: 0 });
  const gs = svgLayer(grid); const RG = ctx.rng('scan'); const cells = [];
  gs.appendChild(svg('rect', { x: 200, y: 230, width: 640, height: 520, rx: 34, fill: '#101634' }));
  for (let r = 0; r < 6; r++) for (let c = 0; c < 7; c++) {
    const d = Math.hypot((c - 3) / 3.4, (r - 2.5) / 2.9); if (d > 1.05) continue;
    const cell = svg('rect', { x: 240 + c * 82, y: 265 + r * 78, width: 70, height: 66, rx: 12, fill: C.ink3 }); gs.appendChild(cell); cells.push({ cell, v: RG() });
  }
  const scanL = lab(grid, 'BRAIN SCAN', 520, 820, { size: 52, color: C.cyan });
  const btn = (x, text) => { const b = card(world, { x, y: 490, w: 320, h: 170, fill: C.ink3, radius: 30, rim: 'rgba(120,140,255,.35)' }); b.appendChild(el('div', 't-display abs', { left: 0, top: '45px', width: '320px', textAlign: 'center', fontSize: '84px', color: C.paper }, text)); return b; };
  const bL = btn(1180, 'LEFT'), bR = btn(1580, 'RIGHT');
  const gArr = svgLayer(world); const pArr = arrow(gArr, 860, 420, 1030, 440, { color: C.sun, width: 9, bend: -0.2 });
  tl.to(grid, { autoAlpha: 1, duration: 0.3 }, cue('l7:brain#3') - 0.2);
  cells.forEach(({ cell, v }) => { if (v > 0.55) tl.to(cell, { attr: { fill: v > 0.8 ? C.coral : '#C93A31' }, duration: 0.3 }, cue('l7:scans') + v * 0.8); });
  fx.in(tl, bL, cue('l7:predict') - 0.2); fx.in(tl, bR, cue('l7:predict') - 0.1);
  gsap.set(gArr, { autoAlpha: 0 }); tl.to(gArr, { autoAlpha: 1, duration: 0.01 }, cue('l7:predict')); fx.draw(tl, pArr.path, cue('l7:predict'), 0.35);
  tl.to(bL, { backgroundColor: C.sun, duration: 0.2 }, cue('l7:left') - 0.05); tl.to(bL.lastChild, { color: C.ink, duration: 0.2 }, cue('l7:left') - 0.05);
  const adv = keyPhrase(world, 'Seconds in *advance*', { x: 960, y: 900, size: 76 });
  fx.in(tl, adv, cue('l7:seconds') - 0.1);
  const l7out = cue('l8') - 0.3;
  for (const n of [grid, bL, bR, gArr, adv]) fx.out(tl, n, l7out);

  // ============================================================ l8: myth or real
  const mor = stamp(world, 'Myth or real?', { x: 960, y: 250, size: 120, color: C.coral, rotate: -5 });
  fx.stamp(tl, mor, cue('l8:Myth') - 0.05); ctx.sfx('thud', cue('l8:Myth') + 0.12, { gain: 0.55 });
  const split = (x, top, bottom, color) => {
    const c = card(world, { x, y: 640, w: 640, h: 340, fill: C.ink3, radius: 34, rim: 'rgba(120,140,255,.35)' });
    const a = el('div', 't-display abs', { left: 0, top: '50px', width: '640px', textAlign: 'center', fontSize: '76px', color: C.paper }, top);
    const b = el('div', 't-display abs', { left: 0, top: '150px', width: '640px', textAlign: 'center', fontSize: '130px', color }, bottom);
    c.append(a, b); return { c, b };
  };
  const sT = split(560, 'TIMING', 'REAL', C.mint), sM = split(1360, 'MEANING', '?', C.coral);
  fx.in(tl, sT.c, cue('l8:timing') - 0.15); gsap.set(sT.b, { autoAlpha: 0 }); fx.in(tl, sT.b, cue('l8:real#2') - 0.1); ctx.sfx('ding', cue('l8:real#2'), { gain: 0.4 });
  const again = lab(world, 'found again', 560, 880, { size: 52, color: C.mint, cls: 't-body', upper: false });
  fx.in(tl, again, cue('l8:again') - 0.15);
  fx.in(tl, sM.c, cue('l8:means') - 0.15); gsap.set(sM.b, { autoAlpha: 0 }); fx.in(tl, sM.b, cue('l8:story') - 0.25); ctx.sfx('pop', cue('l8:story') - 0.2, { gain: 0.45, pitch: -2 });
  const l8out = cue('l9') - 0.3;
  for (const n of [mor, sT.c, sM.c, again]) fx.out(tl, n, l8out);

  // ============================================================ l9: 6 / 10 vs a coin's 5 / 10
  const kFirst = lab(world, 'FIRST', 960, 140, { size: 64, color: C.cyan });
  fx.in(tl, kFirst, cue('l9') - 0.1);
  const tiles = [];
  for (let i = 0; i < 10; i++) {
    const t = el('div', '', { width: '104px', height: '104px', borderRadius: '20px', background: C.ink3 });
    world.appendChild(t); place(t, 330 + (i % 5) * 122, 420 + Math.floor(i / 5) * 122); tiles.push(t);
    fx.in(tl, t, cue('l9:scans') - 0.2 + i * 0.03, { dur: 0.3 });
  }
  const scanL2 = lab(world, 'BRAIN SCAN', 574, 290, { size: 52, color: C.cyan }); fx.in(tl, scanL2, cue('l9:scans') - 0.2);
  [0, 2, 3, 5, 7, 9].forEach((i, k) => tl.to(tiles[i], { backgroundColor: C.sun, duration: 0.15 }, cue('l9:six') - 0.25 + k * 0.07));
  ctx.sfx('pop', cue('l9:six') - 0.2, { gain: 0.45 });
  const six = lab(world, '6 / 10', 574, 760, { size: 120, color: C.sun }); fx.in(tl, six, cue('l9:six') - 0.1);
  const coin = svg('svg', { width: 300, height: 300, viewBox: '-150 -150 300 300' }); coin.style.overflow = 'visible';
  coin.append(svg('circle', { r: 140, fill: '#B9B2A3' }), svg('circle', { r: 112, fill: '#CFC9BC' }), svg('path', { d: 'M-60 -70 A 92 92 0 0 1 60 -70', fill: 'none', stroke: '#E8E3D8', 'stroke-width': 10, 'stroke-linecap': 'round' }));
  world.appendChild(coin); place(coin, 1380, 480);
  const coinL = lab(world, 'COIN FLIP', 1380, 290, { size: 52, color: C.cyan });
  fx.in(tl, coin, cue('l9:coin') - 0.2); fx.in(tl, coinL, cue('l9:coin') - 0.15);
  tl.to(coin, { scaleX: -1, duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: 1 }, cue('l9:flip') - 0.1); ctx.sfx('tick', cue('l9:flip'), { gain: 0.4 });
  const five = lab(world, '5 / 10', 1380, 760, { size: 120 }); fx.in(tl, five, cue('l9:five') - 0.1);
  const l9out = cue('l10') - 0.3;
  for (const n of [kFirst, ...tiles, scanL2, six, coin, coinL, five]) fx.out(tl, n, l9out);

  // ============================================================ l10: 2012, noise crossing a threshold
  const kSecond = lab(world, 'SECOND', 960, 140, { size: 64, color: C.cyan }); fx.in(tl, kSecond, cue('l10') - 0.1);
  const team = [0, 1, 2].map((i) => figure(world, { x: 840 + i * 120, y: 520, size: 150, color: '#A3EFFF' }));
  team.forEach((f, i) => { fx.in(tl, f, cue('l10:team') - 0.2 + i * 0.08); fx.out(tl, f, cue('l10:random') - 0.4); });
  const y2012 = lab(world, '2012', 1650, 140, { size: 72, color: C.paper, upper: false }); fx.in(tl, y2012, cue('l10:two') - 0.1);
  // leaky accumulator with noise: the last N steps before the first crossing of the threshold
  const RN = ctx.rng('walk'); const gauss = () => { const u = Math.max(1e-9, RN()), v = RN(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * v); };
  const N = 260, TH = 1;
  const walk = () => {
    for (;;) {
      let v = 0.5, hist = [];
      for (let i = 0; i < 40000; i++) {
        v += (0.5 - v) * 0.02 + 0.046 * gauss(); hist.push(v);
        if (v >= TH && hist.length > N + 50) return hist.slice(-N);
        if (v >= TH) { v = 0.5; hist = []; }
      }
    }
  };
  const traces = Array.from({ length: 60 }, walk);
  const PX0 = 300, PX1 = 1500, YV = (v) => Math.max(250, Math.min(800, 780 - v * 420));
  const path = (tr) => tr.map((v, i) => (i ? 'L' : 'M') + (PX0 + (i / (N - 1)) * (PX1 - PX0)).toFixed(1) + ' ' + YV(v).toFixed(1)).join(' ');
  const pl = svgLayer(world);
  const thLine = svg('line', { x1: 260, y1: YV(TH), x2: 1560, y2: YV(TH), stroke: C.paper, 'stroke-width': 5, 'stroke-dasharray': '18 14', opacity: 0 }); pl.appendChild(thLine);
  const thL = lab(world, 'THRESHOLD', 420, YV(TH) - 50, { size: 52, color: C.paper });
  const many = svg('g', { opacity: 0 }); pl.appendChild(many);
  traces.slice(1, 16).forEach((tr) => many.appendChild(svg('path', { d: path(tr), fill: 'none', stroke: 'rgba(61,220,255,.32)', 'stroke-width': 3, 'stroke-linejoin': 'round' })));
  const one = svg('path', { d: path(traces[0]), fill: 'none', stroke: C.cyan, 'stroke-width': 5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }); pl.appendChild(one);
  const avg = traces[0].map((_, i) => traces.reduce((s, tr) => s + tr[i], 0) / traces.length);
  // light smoothing of the average (moving mean over 9 steps)
  const avgS = avg.map((_, i) => { let s = 0, n = 0; for (let k = -4; k <= 4; k++) { const j = i + k; if (j >= 0 && j < N) { s += avg[j]; n++; } } return s / n; });
  const avgP = svg('path', { d: path(avgS), fill: 'none', stroke: C.coral, 'stroke-width': 11, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', opacity: 0 }); pl.appendChild(avgP);
  const cross = svg('circle', { cx: PX1, cy: YV(TH), r: 22, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 }); pl.appendChild(cross);
  const mv = lab(world, 'MOVE', PX1 + 120, YV(TH), { size: 72, color: C.sun });
  const noiseL = lab(world, 'RANDOM NOISE', 900, 860, { size: 52, color: C.cyan });
  tl.to(thLine, { opacity: 0.7, duration: 0.3 }, cue('l10:random') - 0.3); gsap.set(thL, { autoAlpha: 0 });
  one.setAttribute('pathLength', 1); one.style.strokeDasharray = 1; gsap.set(one, { strokeDashoffset: 1 });
  const dA = cue('l10:random') - 0.2, dB = cue('l10:cross') + 0.25;
  tl.to(one, { strokeDashoffset: 0, duration: dB - dA, ease: 'none' }, dA);
  fx.in(tl, noiseL, cue('l10:random') - 0.1); fx.out(tl, noiseL, cue('l10:Line') - 0.3);
  fx.in(tl, thL, cue('l10:threshold') - 0.15);
  tl.to(cross, { opacity: 1, duration: 0.2 }, dB - 0.05); fx.in(tl, mv, cue('l10:move') - 0.15); ctx.sfx('pop', cue('l10:move') - 0.1, { gain: 0.5 });
  tl.to(one, { opacity: 0.35, strokeWidth: 3, duration: 0.3 }, cue('l10:Line') - 0.1);
  tl.to(many, { opacity: 1, duration: 0.8, ease: 'power1.inOut' }, cue('l10:Line'));
  ctx.sfx('shimmer', cue('l10:Line'), { gain: 0.3 });
  tl.set(avgP, { opacity: 1 }, cue('l10:average') - 0.1); fx.draw(tl, avgP, cue('l10:average') - 0.1, 1.3);
  tl.to([many, one], { opacity: 0.18, duration: 0.5 }, cue('l10:noise'));
  const rampK = keyPhrase(world, 'Noise looks like a *ramp*', { x: 900, y: 880, size: 80 });
  fx.in(tl, rampK, cue('l10:noise') - 0.1);
  const l10out = cue('l11') - 0.3;
  for (const n of [kSecond, y2012, pl, thL, mv, rampK]) fx.out(tl, n, l10out);

  // ============================================================ l11: $1,000 donations, build-up absent
  const kThird = lab(world, 'THIRD', 960, 140, { size: 64, color: C.cyan }); fx.in(tl, kThird, cue('l11') - 0.1);
  const money = lab(world, '$1,000', 960, 270, { size: 150, color: C.sun }); fx.in(tl, money, cue('l11:thousand') - 0.15); ctx.sfx('ding', cue('l11:thousand'), { gain: 0.4 });
  const box = (x) => {
    const b = svg('svg', { width: 260, height: 230, viewBox: '0 0 260 230' }); b.style.overflow = 'visible';
    b.append(svg('ellipse', { cx: 130, cy: 222, rx: 120, ry: 10, fill: 'rgba(3,5,16,.45)' }), svg('rect', { x: 10, y: 40, width: 240, height: 180, rx: 24, fill: '#CFC9BC' }), svg('rect', { x: 10, y: 40, width: 240, height: 36, rx: 18, fill: '#E8E3D8' }),
      svg('rect', { x: 80, y: 52, width: 100, height: 12, rx: 6, fill: '#3A4A8C' }),
      svg('path', { d: 'M130 190 C 60 145 82 100 112 108 C 122 110 128 118 130 124 C 132 118 138 110 148 108 C 178 100 200 145 130 190 Z', fill: C.cyan }));
    world.appendChild(b); place(b, x, 520); return b;
  };
  const bxA = box(720), bxB = box(1200);
  fx.in(tl, bxA, cue('l11:choices') - 0.2); fx.in(tl, bxB, cue('l11:choices') - 0.05); ctx.sfx('pop', cue('l11:choices') - 0.15, { gain: 0.4 });
  fx.pulse(tl, bxA, cue('l11:one#2') - 0.05); fx.pulse(tl, bxB, cue('l11:another') - 0.05);
  const fl = svgLayer(world);
  const ghost = svg('path', { d: 'M560 780 L960 780 C1120 778 1260 730 1360 640', fill: 'none', stroke: C.coral, 'stroke-width': 7, 'stroke-dasharray': '16 14', 'stroke-linecap': 'round', opacity: 0 }); fl.appendChild(ghost);
  const flat = svg('path', { d: 'M560 780 L1360 780', fill: 'none', stroke: C.paper, 'stroke-width': 9, 'stroke-linecap': 'round' }); fl.appendChild(flat);
  const bu = lab(world, 'BUILD-UP', 440, 700, { size: 52, color: C.coral });
  tl.to(ghost, { opacity: 0.45, duration: 0.3 }, cue('l11:build-up') - 0.2); fx.in(tl, bu, cue('l11:build-up') - 0.2);
  gsap.set(flat, { opacity: 0 }); tl.set(flat, { opacity: 1 }, cue('l11:build-up')); fx.draw(tl, flat, cue('l11:build-up'), 0.6);
  const absent = keyPhrase(world, 'Strikingly *absent*', { x: 960, y: 890, size: 80 });
  fx.in(tl, absent, cue('l11:absent') - 0.15); ctx.sfx('drop', cue('l11:absent'), { gain: 0.45 });
  const l11out = cue('l12') - 0.3;
  for (const n of [kThird, money, bxA, bxB, fl, bu, absent]) fx.out(tl, n, l11out);

  // ============================================================ l12: back to the clock, a "?" where the dot was
  const pQ = 0.62;
  clock.placeQ(pQ);
  tl.set(clock, { x: 640, y: 520, scale: 0.86 }, cue('l12') - 0.4);
  tl.set(clock.dot, { opacity: 0 }, cue('l12') - 0.4);
  tl.to(clock, { autoAlpha: 1, duration: 0.35 }, cue('l12') - 0.15); ctx.sfx('whoosh', cue('l12') - 0.15, { gain: 0.4 });
  tl.to(clock.q, { opacity: 1, duration: 0.25 }, cue('l12:dot') - 0.15); ctx.sfx('pop', cue('l12:dot') - 0.1, { gain: 0.45 });
  const rests = headline(world, 'It rests on\nthat *report*', { x: 1440, y: 330, size: 100, width: 760 });
  fx.words(tl, rests, cue('l12:rests') - 0.15, { stagger: 0.08 });
  const when = headline(world, 'Your sense\nof *when*', { x: 1440, y: 680, size: 100, width: 760 });
  fx.words(tl, when, cue('l12:sense') - 0.2, { stagger: 0.08 });
  tl.to(when.words[3], { color: C.coral, duration: 0.25 }, cue('l12:puts') - 0.1);
  const l12out = cue('l13') - 0.3;
  for (const n of [rests, when]) fx.out(tl, n, l12out); tl.to(clock, { autoAlpha: 0, duration: 0.25 }, l12out);

  // ============================================================ l13: now is assembled
  const lobe3 = Lobe(world, { x: 960, y: 720, size: 280 }); lobe3.idle(ctx, { amp: 8, phase: 4 }); gsap.set(lobe3, { autoAlpha: 0 });
  fx.in(tl, lobe3, cue('l13') - 0.15); lobe3.lookTo(tl, cue('l13'), 0, -0.6);
  const before = headline(world, 'Decided *before* you?', { x: 960, y: 300, size: 130, width: 1700 });
  fx.words(tl, before, cue('l13:decide') - 0.2, { stagger: 0.09 });
  const cant = stamp(world, "Can't tell", { x: 1500, y: 560, size: 90, color: C.coral, rotate: -8 });
  fx.stamp(tl, cant, cue("l13:can't") - 0.05); ctx.sfx('thud', cue("l13:can't") + 0.12, { gain: 0.5 }); lobe3.squint(tl, cue("l13:can't"), 0.7, 0.35);
  fx.out(tl, before, cue('l13:What') - 0.25); fx.out(tl, cant, cue('l13:What') - 0.25);
  lobe3.blink(tl, cue('l13:What')); lobe3.lookTo(tl, cue('l13:feeling'), 0, -0.7);
  const now = headline(world, '*Now* is\nassembled', { x: 960, y: 320, size: 150, width: 1400 });
  fx.words(tl, now, cue('l13:now') - 0.2, { stagger: 0.1 }); ctx.sfx('pop', cue('l13:now') - 0.15, { gain: 0.5, pitch: 2 });
  const after = lab(world, 'after the fact', 960, 520, { size: 56, color: C.cyan, cls: 't-body', upper: false });
  fx.in(tl, after, cue('l13:after') - 0.1); lobe3.surprise(tl, cue('l13:assembled'), 0.9);
}
