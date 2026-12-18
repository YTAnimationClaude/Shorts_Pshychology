// Chapter 5: the broken sentence (Experiment 4 / 5) and the knocked song (Experiment 5 / 5).
// A still panel covers the stage from the start to r7 (no motes, grid or glows move during the tests).
// r1 the degraded sentence "YOU CAN READ THIS NOW" (drawn once to a canvas, half erased with soft blobs, a few stray
// strokes; deterministic) stays exactly the same through r1-r3. r2 the clean sentence small below for about 2 s.
// r4 a table and a fist. knock1: clip:knock at cue('knock1') + 0.3, the fist taps on each of the 12 onsets (down
// 0.05 s, up 0.15 s) with a small ring on the table. r6 HAPPY BIRTHDAY. knock2: the same, plus the syllables popping
// in sun one per knock. r7 obvious. r8 Stanford 1990: tappers and listeners, expected about half vs 3 of 120.
// r9 the curse of knowledge. r9b 1975, a history card with four endings, TOLD vs NOT TOLD, HINDSIGHT BIAS, OBVIOUS!.
// r10 a blob, three tone lines and a red card flow into Lobe.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, headline, label, keyPhrase, tag, Lobe, fx, svgLayer, stamp, figure, canvas2d, place } from '/engine/js/kit.js';
import { playingCard, stillPanel, bubble, suitIcon } from './lib/cards.js';

const KNOCKS = [0, 0.326, 0.435, 0.870, 1.304, 1.739, 2.609, 2.935, 3.043, 3.478, 3.913, 4.348];
const SYL = ['HAP', 'PY', 'BIRTH', 'DAY', 'TO', 'YOU', 'HAP', 'PY', 'BIRTH', 'DAY', 'TO', 'YOU'];
const PAPER2 = '#CFC9BC';

// The degraded sentence: text drawn once, about half erased with soft-edged blobs, plus short stray strokes.
function degradedSentence(rand) {
  const w = 1500, h = 380, cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const g = cv.getContext('2d');
  g.fillStyle = C.paper; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  g.font = '800 150px Bricolage'; try { g.fontStretch = 'semi-condensed'; } catch (e) { /* older canvas */ }
  g.fillText('YOU CAN READ', w / 2, 160); g.fillText('THIS NOW', w / 2, 330);
  // erase: soft-edged blobs at random spots on the letters until about half of the ink is gone
  const ink = () => { const d = g.getImageData(0, 0, w, h).data; let s = 0; for (let i = 3; i < d.length; i += 16) s += d[i]; return s; };
  const full = ink();
  g.globalCompositeOperation = 'destination-out';
  for (let k = 0; k < 400; k++) {
    const cx = 250 + rand() * (w - 500), cy = 30 + rand() * (h - 50), r = 44 + rand() * 40;
    const gr = g.createRadialGradient(cx, cy, 0, cx, cy, r);
    gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(0.55, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
    if (k % 2 === 1 && ink() < full * 0.52) break;
  }
  // stray strokes: short letter-like bars and arcs, inside the text block, as thick as a letter stem
  g.globalCompositeOperation = 'source-over';
  g.strokeStyle = C.paper; g.lineCap = 'butt';
  for (let i = 0; i < 20; i++) {
    const x = 340 + rand() * (w - 680), y = 50 + rand() * (h - 90), a = [0, Math.PI / 2, Math.PI / 2, 0.35, -0.35][Math.floor(rand() * 5)], L = 30 + rand() * 40;
    g.lineWidth = 24 + rand() * 6;
    g.beginPath();
    if (rand() < 0.3) g.arc(x, y, 20 + rand() * 10, rand() * 6, rand() * 6 + 1.4);
    else { g.moveTo(x - Math.cos(a) * L / 2, y - Math.sin(a) * L / 2); g.lineTo(x + Math.cos(a) * L / 2, y + Math.sin(a) * L / 2); }
    g.stroke();
  }
  cv.className = 'abs';
  return cv;
}

// A flat fist seen from the front (knuckles down). Local box 220 x 200, knuckle bottom at y 192.
function fistSVG(parent, { x, y, size = 220 }) {
  const s = svg('svg', { width: size, height: size * 200 / 220, viewBox: '0 0 220 200' }); s.style.overflow = 'visible';
  s.append(
    svg('rect', { x: 66, y: 0, width: 96, height: 60, rx: 22, fill: PAPER2 }),
    svg('rect', { x: 18, y: 36, width: 186, height: 136, rx: 44, fill: C.paper }),
    ...[52, 94, 136, 178].map((cx) => svg('ellipse', { cx: cx - 8, cy: 166, rx: 25, ry: 26, fill: C.paper })),
    ...[65, 107, 149].map((cx) => svg('path', { d: `M${cx} 132 L${cx} 186`, stroke: PAPER2, 'stroke-width': 5, 'stroke-linecap': 'round' })),
    svg('rect', { x: 24, y: 84, width: 118, height: 40, rx: 20, fill: '#E6E1D6' }),
    svg('path', { d: 'M40 50 Q70 40 110 44', stroke: '#FFFFFF', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round', opacity: 0.8 }),
  );
  parent.appendChild(s); place(s, x, y); return s;
}

// Small ear mark: an ear shape with sound arcs (cyan), centred on (x, y).
function earMark(parent, { x, y, size = 90 }) {
  const s = svg('svg', { width: size, height: size, viewBox: '0 0 100 100' }); s.style.overflow = 'visible';
  s.append(
    svg('path', { d: 'M38 20 C58 8 82 24 76 48 C72 62 60 62 58 76 C56 90 40 92 34 82', fill: 'none', stroke: C.paper, 'stroke-width': 11, 'stroke-linecap': 'round' }),
    svg('path', { d: 'M50 40 C58 36 64 44 58 52', fill: 'none', stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round' }),
    svg('path', { d: 'M12 34 Q2 50 12 66', fill: 'none', stroke: C.cyan, 'stroke-width': 7, 'stroke-linecap': 'round' }),
    svg('path', { d: 'M-6 24 Q-20 50 -6 76', fill: 'none', stroke: C.cyan, 'stroke-width': 7, 'stroke-linecap': 'round' }));
  parent.appendChild(s); place(s, x, y); return s;
}

// Music note (eighth pair), centred on (x, y).
function noteIcon(parent, { x, y, size = 90, color = C.sun }) {
  const s = svg('svg', { width: size, height: size, viewBox: '0 0 100 100' }); s.style.overflow = 'visible';
  s.append(svg('ellipse', { cx: 26, cy: 78, rx: 16, ry: 12, fill: color, transform: 'rotate(-20 26 78)' }),
    svg('ellipse', { cx: 78, cy: 68, rx: 16, ry: 12, fill: color, transform: 'rotate(-20 78 68)' }),
    svg('rect', { x: 36, y: 18, width: 8, height: 60, fill: color }), svg('rect', { x: 88, y: 8, width: 8, height: 60, fill: color }),
    svg('path', { d: 'M36 18 L96 8 L96 24 L36 34 Z', fill: color }));
  parent.appendChild(s); place(s, x, y); return s;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const calm = ctx.layer('calm', 5), world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  for (const l of [calm, world, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const sw = svgLayer(world);

  // ------------------------------------------------------------ the still panel (r1 .. r7)
  const panel = stillPanel(ctx, calm, 0, 0.4);
  fx.fadeOut(tl, panel, cue('r7') + 0.4, 0.9);

  // ------------------------------------------------------------ r1-r3: the broken sentence
  const deg = degradedSentence(ctx.rng('degrade'));
  const degWrap = el('div', 'abs', { width: '1500px', height: '380px' }); degWrap.appendChild(deg);
  world.appendChild(degWrap); place(degWrap, 960, 430);
  fx.fadeIn(tl, degWrap, cue('r1') - 0.3, 0.4);
  fx.fadeOut(tl, degWrap, cue('r4') - 0.3, 0.3);
  const t4 = tag(ui, 'Experiment 4 / 5'); fx.fadeIn(tl, t4, cue('r2') - 0.1, 0.4); fx.fadeOut(tl, t4, cue('r4') - 0.3, 0.3);
  const clean = label(world, 'YOU CAN READ THIS NOW', { x: 960, y: 790, size: 56, color: C.cyan, cls: 't-display' });
  fx.in(tl, clean, cue('r2:you') - 0.1, { y: 12 }); fx.out(tl, clean, cue('r2:you') + 2.0);
  const same = keyPhrase(world, 'Same *marks*', { x: 960, y: 820, size: 96 });
  fx.in(tl, same, cue('r3:Same') - 0.1); fx.out(tl, same, cue('r4') - 0.3);

  // ------------------------------------------------------------ r4: the table and the fist
  const t5 = tag(ui, 'Experiment 5 / 5'); fx.fadeIn(tl, t5, cue('r4') + 0.1, 0.4); fx.fadeOut(tl, t5, cue('knock1') - 0.3, 0.3);
  fx.fadeIn(tl, t5, cue('r5') + 0.1, 0.4); fx.fadeOut(tl, t5, cue('knock2') - 0.3, 0.3);
  fx.fadeIn(tl, t5, cue('r7') + 0.2, 0.4); fx.fadeOut(tl, t5, cue('r8') - 0.3, 0.3);
  const TABLE_Y = 700;
  const table = svgLayer(world);
  table.append(
    svg('ellipse', { cx: 960, cy: 820, rx: 700, ry: 26, fill: 'rgba(2,4,14,.35)' }),
    svg('path', { d: `M330 ${TABLE_Y} L1590 ${TABLE_Y} L1650 ${TABLE_Y + 44} L270 ${TABLE_Y + 44} Z`, fill: '#B9B2A4' }),
    svg('rect', { x: 270, y: TABLE_Y + 44, width: 1380, height: 52, rx: 6, fill: '#8F887B' }),
    svg('path', { d: `M332 ${TABLE_Y + 2} L1588 ${TABLE_Y + 2}`, stroke: '#E6E1D6', 'stroke-width': 4 }));
  fx.in(tl, table, cue('r4:table') - 0.15, { from: 0.96, y: 20 });
  const RW = canvas2d(world);
  const fistWrap = el('div', 'abs', { left: 0, top: 0 }); world.appendChild(fistWrap);
  const FIST_SIZE = 230, LIFT = 84;
  const fist = fistSVG(fistWrap, { x: 960, y: TABLE_Y + 14 - FIST_SIZE * 192 / 220 + FIST_SIZE * 100 / 220 - LIFT, size: FIST_SIZE });
  fx.in(tl, fistWrap, cue('r4:knock') - 0.15, { y: -30 });
  const nameIt = keyPhrase(world, 'Name the *song*', { x: 960, y: 900, size: 84 });
  fx.in(tl, nameIt, cue('r4:Try') - 0.1); fx.out(tl, nameIt, cue('knock1') - 0.25);
  const rhythm = noteIcon(world, { x: 1500, y: 300, size: 110 });
  fx.in(tl, rhythm, cue('r4:song') - 0.1); fx.out(tl, rhythm, cue('r4:Try') - 0.1);

  // the two knocked plays (the clip, registered exactly twice)
  const S1 = cue('knock1') + 0.3, S2 = cue('knock2') + 0.3;
  ctx.sfx('clip:knock', cue('knock1') + 0.3, { gain: 1 });
  ctx.sfx('clip:knock', cue('knock2') + 0.3, { gain: 1 });
  const hits = [...KNOCKS.map((k) => S1 + k), ...KNOCKS.map((k) => S2 + k)];
  const rg = RW.g;
  ctx.onFrame((t) => {
    // fist depth: down over 0.05 s into each onset, back up over 0.15 s
    let d = 0;
    for (const o of hits) {
      if (t >= o - 0.05 && t < o) d = Math.max(d, 1 - (o - t) / 0.05);
      else if (t >= o && t < o + 0.15) d = Math.max(d, 1 - (t - o) / 0.15);
    }
    fist.style.translate = `0px ${(d * LIFT).toFixed(2)}px`;
    // a small ring on the table per knock
    rg.clearRect(0, 0, 1920, 1080);
    for (const o of hits) {
      const p = (t - o) / 0.45; if (p < 0 || p > 1) continue;
      const e = 1 - Math.pow(1 - p, 2);
      rg.globalAlpha = 0.85 * (1 - p); rg.strokeStyle = C.sun; rg.lineWidth = 6;
      rg.beginPath(); rg.ellipse(960, TABLE_Y + 20, 110 + 120 * e, 12 + 14 * e, 0, 0, Math.PI * 2); rg.stroke();
    }
    rg.globalAlpha = 1;
  });

  // ------------------------------------------------------------ r5: no idea; r6: Happy Birthday
  const qs = [[640, 330, -8], [960, 270, 0], [1280, 330, 8]].map(([x, y, r], i) => {
    const q = headline(world, '~?~', { x, y, size: 150, width: 200 }); gsap.set(q, { rotation: r });
    fx.in(tl, q, cue('r5:idea') - 0.15 + i * 0.14); fx.out(tl, q, cue('r6') - 0.2); return q;
  });
  const hb = headline(world, 'Happy *Birthday*', { x: 960, y: 300, size: 140, width: 1500 });
  fx.words(tl, hb, cue('r6:happy') - 0.12, { stagger: 0.3 }); fx.out(tl, hb, cue('knock2') - 0.25);
  ctx.sfx('ding', cue('r6:happy') - 0.05, { gain: 0.4 });

  // ------------------------------------------------------------ knock2: syllables, one per knock
  const syl = SYL.map((s, i) => {
    const row = i < 6 ? 0 : 1, j = i % 6;
    const n = headline(world, `*${s}*`, { x: 960 + (j - 2.5) * 250, y: row ? 315 : 190, size: 96, width: 260 });
    fx.in(tl, n, S2 + KNOCKS[i] - 0.03, { dur: 0.16, from: 0.6, y: 14 });
    fx.out(tl, n, cue('r7:obvious') - 0.35);
    return n;
  });
  const obv = keyPhrase(world, "Now it's *obvious*", { x: 960, y: 330, size: 110 });
  fx.in(tl, obv, cue('r7:obvious') - 0.12);
  const ago = label(world, 'a minute ago: ?', { x: 960, y: 900, size: 56, color: C.cyan, cls: 't-mono', weight: 700 });
  fx.in(tl, ago, cue('r7:minute') - 0.1);
  for (const n of [obv, ago, table, fistWrap]) fx.out(tl, n, cue('r8') - 0.3);
  tl.to(RW.cv, { opacity: 0, duration: 0.2 }, cue('r8') - 0.3);

  // ------------------------------------------------------------ r8: Stanford 1990
  const st = headline(world, 'Stanford *1990*', { x: 960, y: 170, size: 110, width: 1400 });
  fx.in(tl, st, cue('r8:Stanford') - 0.12);
  const tappers = [420, 580, 740].map((x, i) => {
    const f = figure(world, { x, y: 470, size: 150, color: C.paper });
    const fi = fistSVG(world, { x: x + 40, y: 560, size: 70 });
    fx.in(tl, f, cue('r8:tapped') - 0.25 + i * 0.08); fx.in(tl, fi, cue('r8:tapped') - 0.1 + i * 0.08);
    tl.to(fi, { y: '+=12', duration: 0.06, yoyo: true, repeat: 1 }, cue('r8:songs') + i * 0.2);
    return [f, fi];
  }).flat();
  const listeners = [1180, 1340, 1500].map((x, i) => {
    const f = figure(world, { x, y: 470, size: 150, color: C.paper });
    const e = earMark(world, { x: x + 62, y: 436, size: 50 }); gsap.set(e, { scaleX: -1 });
    fx.in(tl, f, cue('r8:other') - 0.2 + i * 0.08); fx.in(tl, e, cue('r8:tried') - 0.1 + i * 0.08);
    return [f, e];
  }).flat();
  const lT = label(world, 'TAPPERS', { x: 580, y: 660, size: 56, color: C.cyan, cls: 't-mono', weight: 700 });
  const lL = label(world, 'LISTENERS', { x: 1340, y: 660, size: 56, color: C.cyan, cls: 't-mono', weight: 700 });
  fx.in(tl, lT, cue('r8:tapped') - 0.05); fx.in(tl, lL, cue('r8:other') + 0.1);
  const r8b = cue('r8:expected') - 0.3;
  for (const n of [...tappers, ...listeners, lT, lL]) fx.out(tl, n, r8b);
  // expected about half vs 3 of 120
  const half = svgLayer(world);
  half.append(svg('circle', { cx: 560, cy: 520, r: 140, fill: 'rgba(244,241,234,.12)' }),
    svg('path', { d: 'M560 380 A140 140 0 0 1 560 660 Z', fill: C.coral }));
  fx.in(tl, half, cue('r8:half') - 0.15, { y: 0, from: 0.96 });
  const lE = label(world, 'EXPECTED', { x: 560, y: 320, size: 56, color: C.cyan, cls: 't-mono', weight: 700 });
  fx.in(tl, lE, cue('r8:expected') - 0.1);
  const lH = headline(world, '_about_ _half_', { x: 560, y: 760, size: 96, width: 700 });
  fx.in(tl, lH, cue('r8:half') - 0.05);
  const dots = svgLayer(world); const dotEls = [];
  for (let i = 0; i < 120; i++) {
    const cx = 1360 + ((i % 12) - 5.5) * 38, cy = 520 + (Math.floor(i / 12) - 4.5) * 30;
    const c = svg('circle', { cx, cy, r: 11, fill: 'rgba(244,241,234,.35)' }); dots.appendChild(c); dotEls.push(c);
  }
  fx.fadeIn(tl, dots, cue('r8:hundred') - 0.1, 0.4);
  [17, 62, 101].forEach((k, i) => { tl.to(dotEls[k], { attr: { fill: C.sun, r: 14 }, duration: 0.2 }, cue('r8:three') - 0.05 + i * 0.12); });
  const n3 = headline(world, '*3* of 120', { x: 1360, y: 760, size: 110, width: 700 });
  fx.in(tl, n3, cue('r8:three') - 0.1); ctx.sfx('pop', cue('r8:three') - 0.05, { gain: 0.45 });
  const r9o = cue('r9') - 0.3;
  for (const n of [st, half, lE, lH, dots, n3]) fx.out(tl, n, r9o);

  // ------------------------------------------------------------ r9: the curse of knowledge
  const tapper = figure(world, { x: 520, y: 640, size: 280, color: C.paper });
  const tFist = fistSVG(world, { x: 610, y: 760, size: 110 });
  const tb = bubble(world, { x: 760, y: 300, w: 300, h: 200, tx: 560, ty: 520, kind: 'thought' });
  const n1 = noteIcon(world, { x: 710, y: 300, size: 90 }), n2 = noteIcon(world, { x: 820, y: 290, size: 70 });
  fx.in(tl, tapper, cue('r9:tappers') - 0.2); fx.in(tl, tFist, cue('r9:tappers') - 0.05);
  fx.in(tl, tb, cue('r9:tune') - 0.2); fx.in(tl, n1, cue('r9:tune') - 0.05); fx.in(tl, n2, cue('r9:tune') + 0.1);
  const listener = figure(world, { x: 1400, y: 640, size: 280, color: C.paper });
  const lEar = earMark(world, { x: 1316, y: 576, size: 72 });
  const lb = bubble(world, { x: 1180, y: 300, w: 300, h: 200, tx: 1400, ty: 510, kind: 'thought' });
  const ticks = svgLayer(world);
  [1110, 1180, 1250].forEach((x) => ticks.appendChild(svg('path', { d: `M${x} 270 L${x} 330`, stroke: C.ink, 'stroke-width': 14, 'stroke-linecap': 'round' })));
  fx.in(tl, listener, cue('r9:couldn\'t') - 0.2); fx.in(tl, lEar, cue('r9:hearing') - 0.1);
  fx.in(tl, lb, cue('r9:knocks') - 0.25); fx.fadeIn(tl, ticks, cue('r9:knocks') - 0.05, 0.2);
  const curse = keyPhrase(world, 'The curse of *knowledge*', { x: 960, y: 900, size: 86 });
  fx.in(tl, curse, cue('r9:curse') - 0.15);
  fx.pulse(tl, tb, cue('r9:know') - 0.05, { scale: 1.1, dur: 0.4 }); fx.pulse(tl, n1, cue('r9:know') - 0.05, { scale: 1.15, dur: 0.4 });
  fx.pulse(tl, lb, cue('r9:knowing') - 0.05, { scale: 1.1, dur: 0.4 });
  const r9bo = cue('r9b') - 0.3;
  for (const n of [tapper, tFist, tb, n1, n2, listener, lEar, lb, ticks, curse]) fx.out(tl, n, r9bo);

  // ------------------------------------------------------------ r9b: hindsight bias
  const hc = el('div', '', { width: '560px', height: '520px', background: C.paper, borderRadius: '30px', boxShadow: '0 34px 60px rgba(2,4,14,.5), 0 6px 0 rgba(2,4,14,.35), inset 3px 3px 0 rgba(255,255,255,.6)' });
  hc.appendChild(el('div', 'abs', { left: '40px', top: '40px', width: '300px', height: '30px', borderRadius: '15px', background: '#1C2550' }));
  hc.appendChild(el('div', 'abs', { left: '360px', top: '40px', width: '120px', height: '30px', borderRadius: '15px', background: PAPER2 }));
  const rows = [0, 1, 2, 3].map((i) => {
    const y = 130 + i * 92;
    const c = el('div', 'abs', { left: '44px', top: y + 'px', width: '56px', height: '56px', borderRadius: '50%', border: `8px solid ${PAPER2}` });
    const ln = el('div', 'abs', { left: '130px', top: y + 14 + 'px', width: [300, 360, 260, 330][i] + 'px', height: '28px', borderRadius: '14px', background: PAPER2 });
    hc.append(c, ln); return { c, ln };
  });
  world.appendChild(hc); place(hc, 560, 500);
  fx.in(tl, hc, cue('r9b:events') - 0.2);
  const y75 = headline(world, '*1975*', { x: 560, y: 150, size: 110, width: 600 });
  fx.in(tl, y75, cue('r9b:nineteen') - 0.15);
  tl.to(rows[2].c, { background: C.sun, borderColor: '#D9A514', duration: 0.2 }, cue('r9b:out') - 0.1);
  tl.to(rows[2].ln, { background: '#1C2550', duration: 0.2 }, cue('r9b:out') - 0.1);
  const told = el('div', 'abs', { left: '1180px', top: '760px', width: '170px', height: '0px', borderRadius: '18px 18px 0 0', background: C.sun });
  const nott = el('div', 'abs', { left: '1460px', top: '760px', width: '170px', height: '0px', borderRadius: '18px 18px 0 0', background: 'rgba(244,241,234,.45)' });
  const base = el('div', 'abs', { left: '1120px', top: '758px', width: '570px', height: '5px', borderRadius: '3px', background: 'rgba(244,241,234,.3)' });
  world.append(base, told, nott);
  fx.fadeIn(tl, base, cue('r9b:judged') - 0.1, 0.3);
  tl.to(told, { height: 420, top: 340, duration: 0.6, ease: 'power3.out' }, cue('r9b:likely') - 0.25);
  tl.to(nott, { height: 230, top: 530, duration: 0.6, ease: 'power3.out' }, cue('r9b:weren\'t') - 0.15);
  const lTold = label(world, 'TOLD', { x: 1265, y: 815, size: 52, color: C.cyan, cls: 't-mono', weight: 700 });
  const lNot = label(world, 'NOT TOLD', { x: 1545, y: 815, size: 52, color: C.cyan, cls: 't-mono', weight: 700 });
  fx.in(tl, lTold, cue('r9b:likely') - 0.2); fx.in(tl, lNot, cue('r9b:weren\'t') - 0.1);
  const realize = keyPhrase(world, "Didn't *realize*", { x: 960, y: 900, size: 84 });
  fx.in(tl, realize, cue('r9b:realize') - 0.15); fx.out(tl, realize, cue('r9b:hindsight') - 0.3);
  const hbOut = cue('r9b:hindsight') - 0.3;
  for (const n of [told, nott, base, lTold, lNot, y75]) fx.out(tl, n, hbOut);
  tl.to(hc, { x: 960, y: 470, duration: 0.6, ease: 'power3.inOut' }, hbOut + 0.1);
  const hbl = label(world, 'HINDSIGHT BIAS', { x: 960, y: 850, size: 64, color: C.cyan, cls: 't-mono', weight: 700 });
  fx.in(tl, hbl, cue('r9b:hindsight') - 0.05);
  const ob = stamp(world, 'Obvious!', { x: 1080, y: 560, size: 120, color: C.coral, rotate: -9 });
  fx.stamp(tl, ob, cue('r9b:obvious') - 0.05); ctx.sfx('thud', cue('r9b:obvious') + 0.12, { gain: 0.5 });
  const r10o = cue('r10') - 0.3;
  for (const n of [hc, hbl, ob]) fx.out(tl, n, r10o);

  // ------------------------------------------------------------ r10: blob, lines, card flow into Lobe
  const lobe = Lobe(world, { x: 960, y: 640, size: 320 }); lobe.idle(ctx, { amp: 8 }); lobe.look(0, -0.4);
  fx.in(tl, lobe, cue('r10') - 0.1);
  const icon = (x, y) => { const c = el('div', '', { width: '220px', height: '220px', borderRadius: '30px', background: '#1C2550', boxShadow: '0 20px 40px rgba(2,4,14,.45), inset 3px 3px 0 rgba(120,140,255,.3)' }); world.appendChild(c); place(c, x, y); return c; };
  const iBlob = icon(420, 280);
  const bs = svg('svg', { width: 220, height: 220, viewBox: '0 0 220 220', style: 'position:absolute;left:0;top:0' });
  bs.append(svg('rect', { x: 30, y: 30, width: 160, height: 160, rx: 14, fill: C.paper }),
    svg('path', { d: 'M50 70 C70 40 120 50 110 90 C100 120 140 120 150 150 C160 180 110 185 90 160 C70 140 40 150 45 120 C50 100 35 90 50 70 Z', fill: C.ink }),
    svg('path', { d: 'M140 50 C165 55 170 85 150 95 C135 100 125 70 140 50 Z', fill: C.ink }));
  iBlob.appendChild(bs);
  const iSws = icon(960, 230);
  const ss = svg('svg', { width: 220, height: 220, viewBox: '0 0 220 220', style: 'position:absolute;left:0;top:0' });
  [[C.cyan, 70], [C.coral, 115], [C.sun, 160]].forEach(([col, y], k) => ss.appendChild(svg('path', { d: `M30 ${y} C60 ${y - 26 + k * 6} 90 ${y + 20} 120 ${y - 8} S170 ${y - 24} 190 ${y + 4}`, fill: 'none', stroke: col, 'stroke-width': 12, 'stroke-linecap': 'round' })));
  iSws.appendChild(ss);
  const iCard = icon(1500, 280);
  const mini = playingCard(iCard, { rank: '6', suit: 'S', color: C.coral, x: 110, y: 110, w: 120, shadow: false });
  fx.in(tl, iBlob, cue('r10:blobs') - 0.15); fx.in(tl, iSws, cue('r10:whistles') - 0.15); fx.in(tl, iCard, cue('r10:card') - 0.15);
  lobe.lookTo(tl, cue('r10:blobs') - 0.1, -0.9, -0.7); lobe.lookTo(tl, cue('r10:whistles') - 0.1, 0, -1); lobe.lookTo(tl, cue('r10:card') - 0.1, 0.9, -0.7);
  lobe.lookTo(tl, cue('r10:What'), 0, 0); lobe.blink(tl, cue('r10:know') + 0.1);
  [iBlob, iSws, iCard].forEach((n, i) => fx.pulse(tl, n, cue('r10:sense') - 0.1 + i * 0.1, { scale: 1.08, dur: 0.3 }));
  [iBlob, iSws, iCard].forEach((n, i) => tl.to(n, { x: 960, y: 640, scale: 0.15, autoAlpha: 0, duration: 0.55, ease: 'power3.in' }, cue('r10:goes') - 0.2 + i * 0.08));
  lobe.surprise(tl, cue('r10:goes') + 0.4, 0.4);
  tl.to(lobe, { scale: 1.08, duration: 0.15, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('r10:goes') + 0.35);
  const into = keyPhrase(world, 'It goes *into* it', { x: 960, y: 940 - 40, size: 76 });
  fx.in(tl, into, cue('r10:goes') - 0.1);
  ctx.sfx('whoosh', cue('r10:goes') - 0.2, { gain: 0.4 });
}
