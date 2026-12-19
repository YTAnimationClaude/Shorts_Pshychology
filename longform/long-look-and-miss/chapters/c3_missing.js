// Chapter 3 (Test 3 / 6): search asymmetry, the re-hook.
// a1 sample "circle with a line" card; s1 CIRC_LINE + stopwatch on a still panel; a2 ring, "circle without a line"
// card; s2 CIRC_PLAIN + stopwatch; a3 ring, two mini displays FAST / SLOW, a time-vs-circles chart; a4 Treisman, two
// rows (POPS OUT / SEARCH); a5 the signal meter; a6 re-hook: SMALL / HIDDEN crossed, RARE, six checks -> empty slots.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, stageColors, label, keyPhrase, tag, card, Lobe, fx, svgLayer, canvas2d, stamp } from '/engine/js/kit.js';
import { FIELD, drawField, drawDisplay, drawItem, drawClock, CIRC_LINE, CIRC_PLAIN } from './lib/search.js';

const FCX = FIELD.x + FIELD.w / 2, FCY = FIELD.y + FIELD.h / 2;
const win = (t, a, b, fi = 0.2, fo = 0.2) => (t < a || t > b + fo ? 0 : Math.min(clamp((t - a) / fi), clamp((b + fo - t) / fo)));
const backOut = (u) => 1 + 2.70158 * Math.pow(u - 1, 3) + 1.70158 * Math.pow(u - 1, 2);
const popS = (t, at, d = 0.3) => { const u = clamp((t - at) / d); return 0.6 + 0.4 * backOut(u); };
const target = (items) => items.find((i) => i.target);

function stillPanel(layer) {
  const sc = stageColors(0);
  const still = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
  still.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
  layer.appendChild(still); gsap.set(still, { autoAlpha: 0 }); return still;
}
// A circle glyph in SVG (same proportions as drawItem 'circ').
function circGlyph(root, x, y, size, { line = false, color = C.paper } = {}) {
  const g = svg('g', {});
  g.appendChild(svg('circle', { cx: x, cy: y, r: size / 2, fill: 'none', stroke: color, 'stroke-width': size * 0.13 }));
  let ln = null;
  if (line) { ln = svg('line', { x1: x, y1: y - size * 0.1, x2: x, y2: y - size * 0.78, stroke: color, 'stroke-width': size * 0.13, 'stroke-linecap': 'round' }); g.appendChild(ln); }
  gsap.set(g, { svgOrigin: `${x} ${y}` }); root.appendChild(g); g.ln = ln; return g;
}
function sampleCard(parent, text, line) {
  const c = card(parent, { x: 960, y: 520, w: 560, h: 520, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 34 });
  c.appendChild(el('div', 't-mono abs', { left: 0, top: '44px', width: '560px', textAlign: 'center', fontSize: '52px', color: C.cyan, letterSpacing: '.08em' }, text));
  const s = svgLayer(c, { w: 560, h: 520 }); circGlyph(s, 280, 330, 190, { line });
  return c;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), calm = ctx.layer('calm', 25), stim = ctx.layer('stim', 30), top = ctx.layer('top', 35), ui = ctx.layer('ui', 40);
  for (const l of [world, lobeL, calm, stim, top, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  // ------------------------------------------------------------ anchors
  const S1 = cue('s1') - 0.15, E1 = ctx.beat('s1').e, R1 = cue('a2') - 0.1;
  const S2 = cue('s2') - 0.15, E2 = ctx.beat('s2').e, R2 = cue('a3:Here') - 0.1;
  const OUT1 = cue('a2:Now') - 0.2, OUT2 = cue('a3:Same') - 0.35;
  const M0 = cue('a3:Same') - 0.15, M1 = cue('a3:In') - 0.25;   // the two mini displays

  // ------------------------------------------------------------ tag (hidden during the searches)
  const tg = tag(ui, 'Test 3 / 6'); gsap.set(tg, { autoAlpha: 0 });
  tl.to(tg, { autoAlpha: 1, duration: 0.3 }, 0.2); tl.to(tg, { autoAlpha: 0, duration: 0.2 }, S1 - 0.3);
  tl.to(tg, { autoAlpha: 1, duration: 0.3 }, R1); tl.to(tg, { autoAlpha: 0, duration: 0.2 }, S2 - 0.3);
  tl.to(tg, { autoAlpha: 1, duration: 0.3 }, R2); tl.to(tg, { autoAlpha: 0, duration: 0.3 }, cue('a4') - 0.4);

  // ------------------------------------------------------------ sample cards
  const card1 = sampleCard(top, 'FIND THIS', true);
  fx.in(tl, card1, cue('a1:Find') - 0.15); fx.out(tl, card1, S1 - 0.35);
  ctx.sfx('pop', cue('a1:Find') - 0.1, { gain: 0.5 });
  const card2 = sampleCard(top, 'NOW THIS', false);
  fx.in(tl, card2, cue('a2:circle') - 0.2); fx.out(tl, card2, S2 - 0.35);
  ctx.sfx('pop', cue('a2:circle') - 0.15, { gain: 0.5, pitch: 3 });

  // ------------------------------------------------------------ still panel: from before s1 until the minis
  const still = stillPanel(calm);
  tl.to(still, { autoAlpha: 1, duration: 0.3, ease: 'none' }, S1 - 0.5);
  tl.to(still, { autoAlpha: 0, duration: 0.5, ease: 'none' }, OUT2 + 0.1);

  // ------------------------------------------------------------ the displays, stopwatch, reveals, minis (canvas)
  const cv = canvas2d(stim); const g = cv.g;
  const T1 = target(CIRC_LINE), T2 = target(CIRC_PLAIN);
  const revealRing = (t, at, x, y, r = 60, w = 9) => {
    if (t < at) return; const u = clamp((t - at) / 0.25), k = 1 - (1 - u) * (1 - u);
    g.save(); g.globalAlpha *= u > 0 ? Math.min(1, 0.3 + u) : 0; g.strokeStyle = C.sun; g.lineWidth = w; g.beginPath(); g.arc(x, y, r * (1.3 - 0.3 * k), 0, Math.PI * 2); g.stroke(); g.restore();
  };
  const showDisplay = (t, items, S, E, R, OUT) => {
    const a = win(t, S, OUT, 0.12, 0.25); if (!a) return;
    g.save(); g.globalAlpha = a;
    drawField(g);
    const dim = t >= R ? 1 - 0.65 * clamp((t - R) / 0.25) : 1;
    for (const it of items) drawItem(g, it, { alpha: it.target ? 1 : dim });
    revealRing(t, R, target(items).x, target(items).y);
    drawClock(g, Math.min(t, E) - S);
    g.restore();
  };
  const miniAt = (t, cx, items, lab) => {
    const a = win(t, M0, M1, 0.25, 0.25); if (!a) return;
    const k = popS(t, M0, 0.35) * 0.45;
    g.save(); g.globalAlpha = a; g.translate(cx, 450); g.scale(k, k); g.translate(-FCX, -FCY);
    drawField(g); drawDisplay(g, items, { alpha: 0.4 }); drawItem(g, target(items));
    g.strokeStyle = C.sun; g.lineWidth = 14; g.beginPath(); g.arc(target(items).x, target(items).y, 66, 0, Math.PI * 2); g.stroke();
    g.restore();
  };
  ctx.onFrame((t) => {
    g.clearRect(0, 0, 1920, 1080);
    showDisplay(t, CIRC_LINE, S1, E1, R1, OUT1);
    showDisplay(t, CIRC_PLAIN, S2, E2, R2, OUT2);
    miniAt(t, 560, CIRC_LINE); miniAt(t, 1360, CIRC_PLAIN);
  });
  ctx.sfx('tick', S1, { gain: 0.4 }); ctx.sfx('ding', R1, { gain: 0.45 });
  ctx.sfx('tick', S2, { gain: 0.4 }); ctx.sfx('ding', R2, { gain: 0.45 });

  // mini labels + "you're quick"
  const lFast = label(top, 'FAST', { x: 560, y: 690, size: 80, color: C.sun, cls: 't-display' });
  const lSlow = label(top, 'SLOW', { x: 1360, y: 690, size: 80, color: C.coral, cls: 't-display' });
  fx.in(tl, lFast, cue('a3:Same') + 0.1); fx.in(tl, lSlow, cue('a3:swapped') - 0.1);
  fx.out(tl, lFast, M1); fx.out(tl, lSlow, M1);
  const quick = svgLayer(top);
  const qk = svg('g', {}, [svg('circle', { cx: 960, cy: 450, r: 52, fill: C.mint }), svg('path', { d: 'M936 452 L954 470 L986 432', fill: 'none', stroke: C.ink, 'stroke-width': 12, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })]);
  quick.appendChild(qk); gsap.set(qk, { svgOrigin: '960 450' });
  fx.in(tl, qk, cue('a3:quick') - 0.15, { y: 0 }); fx.out(tl, qk, M1, { y: 0 });
  ctx.sfx('pop', cue('a3:quick') - 0.1, { gain: 0.4, pitch: 5 });

  // ------------------------------------------------------------ a3: the chart (time vs number of circles)
  const CH = el('div', 'layer'); world.appendChild(CH);
  const ch = svgLayer(CH);
  const OX = 520, OY = 800, XE = 1420, YT = 230;
  const axY = svg('path', { d: `M${OX} ${YT} L${OX} ${OY} L${XE} ${OY}`, fill: 'none', stroke: C.paper, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  ch.appendChild(axY); fx.draw(tl, axY, cue('a3:In') - 0.1, 0.5);
  const lTime = label(CH, 'TIME', { x: OX + 90, y: YT + 10, size: 48, color: C.cyan, cls: 't-mono' });
  const lCirc = label(CH, 'CIRCLES', { x: XE - 60, y: OY + 60, size: 48, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lTime, cue('a3:lab') - 0.1); fx.in(tl, lCirc, cue('a3:lab'));
  const flat = svg('path', { d: `M${OX + 30} 720 L${XE - 60} 705`, fill: 'none', stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round' });
  const rise = svg('path', { d: `M${OX + 30} 700 L${XE - 60} 300`, fill: 'none', stroke: C.coral, 'stroke-width': 10, 'stroke-linecap': 'round' });
  ch.append(flat, rise);
  gsap.set([flat, rise], { opacity: 0 });
  tl.set(flat, { opacity: 1 }, cue('a3:gap') - 0.15); fx.draw(tl, flat, cue('a3:gap') - 0.15, 0.6);
  const tR = cue('a3:grows') - 0.1, tRe = cue('a3:add.end');
  tl.set(rise, { opacity: 1 }, tR); fx.draw(tl, rise, tR, Math.max(0.6, tRe - tR));
  const iFlat = circGlyph(ch, XE + 20, 690, 56, { line: true, color: C.sun }), iRise = circGlyph(ch, XE + 20, 300, 56, { color: C.coral });
  fx.in(tl, iFlat, cue('a3:gap') + 0.35, { y: 0 }); fx.in(tl, iRise, tRe - 0.1, { y: 0 });
  // circles being added along the x axis
  for (let k = 0; k < 6; k++) {
    const x = OX + 110 + k * 140, at = tR + k * ((tRe - tR) / 6);
    const c = circGlyph(ch, x, OY + 2, 30, { line: true, color: 'rgba(244,241,234,.55)' }); fx.in(tl, c, at, { y: 0, dur: 0.25 });
  }
  ctx.sfx('rise', tR, { gain: 0.3 });
  fx.out(tl, CH, cue('a4') - 0.35, { y: 0 });

  // ------------------------------------------------------------ a4: Treisman, two rows
  const A4 = el('div', 'layer'); world.appendChild(A4);
  const lTr = label(A4, 'TREISMAN', { x: 960, y: 130, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, lTr, cue('a4:Treisman') - 0.1);
  const rows = svgLayer(A4);
  const RX = (i) => 300 + i * 135, Y1 = 390, Y2 = 720, odd1 = 4, odd2 = 5;
  const r1 = [], r2 = [];
  for (let i = 0; i < 7; i++) {
    r1.push(circGlyph(rows, RX(i), Y1, 84, { line: i === odd1 }));
    r2.push(circGlyph(rows, RX(i), Y2, 84, { line: i !== odd2 }));
  }
  r1.forEach((c, i) => fx.in(tl, c, cue('a4:A') - 0.1 + i * 0.05, { y: 0, dur: 0.3 }));
  r2.forEach((c, i) => fx.in(tl, c, cue('a4:A#2') - 0.1 + i * 0.05, { y: 0, dur: 0.3 }));
  const ring1 = svg('circle', { cx: RX(odd1), cy: Y1 - 20, r: 80, fill: 'none', stroke: C.sun, 'stroke-width': 9 }); rows.appendChild(ring1);
  gsap.set(ring1, { svgOrigin: `${RX(odd1)} ${Y1 - 20}` }); fx.in(tl, ring1, cue('a4:pops') - 0.15, { y: 0 });
  const lPop = label(A4, 'POPS OUT', { x: 1520, y: Y1, size: 80, color: C.sun, cls: 't-display' }); fx.in(tl, lPop, cue('a4:pops') - 0.1);
  ctx.sfx('pop', cue('a4:pops') - 0.1, { gain: 0.5, pitch: 4 });
  // a spotlight hopping item to item until it lands on the plain circle (2.5 hops a second at most)
  const spot = svg('circle', { cx: RX(0), cy: Y2 - 20, r: 76, fill: 'rgba(255,210,63,.16)', stroke: 'rgba(255,210,63,.6)', 'stroke-width': 5 }); rows.insertBefore(spot, rows.firstChild);
  gsap.set(spot, { opacity: 0 });
  const h0 = cue('a4:circles#2') - 0.1, h1 = cue('a4:searched') - 0.05, step = (h1 - h0) / odd2;
  tl.to(spot, { opacity: 1, duration: 0.2 }, h0 - 0.2);
  for (let i = 1; i <= odd2; i++) tl.to(spot, { attr: { cx: RX(i) }, duration: 0.18, ease: 'power2.inOut' }, h0 + (i - 1) * step + step - 0.18);
  const lSearch = label(A4, 'SEARCH', { x: 1520, y: Y2, size: 80, color: C.coral, cls: 't-display' }); fx.in(tl, lSearch, cue('a4:searched') - 0.1);
  fx.out(tl, A4, cue('a5') - 0.35, { y: 0 });

  // ------------------------------------------------------------ a5: signal meter
  const A5 = el('div', 'layer'); world.appendChild(A5);
  const m = svgLayer(A5);
  const GL = 620, GR = 1300, GY = 620, MY = 280;
  const meter = (x) => {
    const c = svg('g', {}, [svg('rect', { x: x - 230, y: MY - 95, width: 460, height: 190, rx: 26, fill: C.ink3 }), svg('line', { x1: x - 190, y1: MY + 50, x2: x + 190, y2: MY + 50, stroke: 'rgba(244,241,234,.45)', 'stroke-width': 6, 'stroke-linecap': 'round' })]);
    gsap.set(c, { svgOrigin: `${x} ${MY}` }); m.appendChild(c); return c;
  };
  const gL = circGlyph(m, GL, GY, 210, { line: true }), gR = circGlyph(m, GR, GY, 210, {});
  fx.in(tl, gL, cue('a5:Your') - 0.1, { y: 0 }); fx.pulse(tl, gL, cue('a5:there') - 0.05, { scale: 1.1 });
  const mL = meter(GL); fx.in(tl, mL, cue('a5:The') - 0.1, { y: 0 });
  tl.to(gL.ln, { attr: { stroke: C.sun }, duration: 0.2 }, cue('a5:extra') - 0.05);
  const spike = svg('path', { d: `M${GL - 190} ${MY + 50} L${GL - 40} ${MY + 50} L${GL} ${MY - 70} L${GL + 40} ${MY + 50} L${GL + 190} ${MY + 50}`, fill: 'none', stroke: C.sun, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  m.appendChild(spike); gsap.set(spike, { opacity: 0 }); tl.set(spike, { opacity: 1 }, cue('a5:signal') - 0.15); fx.draw(tl, spike, cue('a5:signal') - 0.15, 0.4);
  ctx.sfx('ding', cue('a5:signal') - 0.05, { gain: 0.4, pitch: 3 });
  const lSig = label(A5, 'SIGNAL', { x: GL, y: 800, size: 56, color: C.sun, cls: 't-mono' }); fx.in(tl, lSig, cue('a5:signal') - 0.05);
  fx.in(tl, gR, cue('a5:But') - 0.1, { y: 0 });
  const mR = meter(GR); fx.in(tl, mR, cue('a5:But') + 0.05, { y: 0 });
  const ghost = svg('line', { x1: GR, y1: GY - 21, x2: GR, y2: GY - 164, stroke: C.coral, 'stroke-width': 10, 'stroke-dasharray': '14 12', 'stroke-linecap': 'round', opacity: 0 });
  m.appendChild(ghost); tl.to(ghost, { opacity: 0.9, duration: 0.3 }, cue('a5:missing') - 0.1);
  const lNo = label(A5, 'NO SIGNAL', { x: GR, y: 800, size: 56, color: C.coral, cls: 't-mono' }); fx.in(tl, lNo, cue('a5:no') - 0.1);
  const kNothing = keyPhrase(A5, '*Nothing* to pop out', { x: 960, y: 888, size: 80 }); fx.in(tl, kNothing, cue('a5:Nothing#2') - 0.15);
  fx.out(tl, A5, cue('a6') - 0.35, { y: 0 });

  // ------------------------------------------------------------ a6: the re-hook
  const lobe = Lobe(lobeL, { x: 0, y: 0, size: 300 }); gsap.set(lobe, { x: 1540, y: 560 }); lobe.idle(ctx); lobe.look(-0.8, -0.2);
  fx.in(tl, lobe, cue('a6') - 0.2, { dur: 0.4 });
  const A6 = el('div', 'layer'); world.appendChild(A6);
  const chip = (text, x, at, crossAt) => {
    const c = card(A6, { x, y: 330, w: 340, h: 140, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 28 });
    c.appendChild(el('div', 't-display abs', { left: 0, top: '34px', width: '340px', textAlign: 'center', fontSize: '80px', color: C.paper }, text));
    const x1 = el('div', 'abs', { left: '24px', top: '64px', width: '292px', height: '12px', borderRadius: '6px', background: C.coral, transformOrigin: '0 50%' }); c.appendChild(x1);
    fx.in(tl, c, at); gsap.set(x1, { scaleX: 0, rotation: -8 }); tl.to(x1, { scaleX: 1, duration: 0.25, ease: 'power2.out' }, crossAt);
    ctx.sfx('swish', crossAt, { gain: 0.3 }); return c;
  };
  const cS = chip('SMALL', 520, cue('a6:small') - 0.2, cue('a6:or') - 0.05);
  const cH = chip('HIDDEN', 920, cue('a6:hidden') - 0.2, cue("a6:It's") - 0.15);
  const rare = stamp(A6, 'RARE', { x: 720, y: 600, size: 190, color: C.sun, rotate: -6 }); fx.stamp(tl, rare, cue('a6:rare') - 0.1);
  ctx.sfx('thud', cue('a6:rare') + 0.05, { gain: 0.6 });
  lobe.lookTo(tl, cue('a6:small') - 0.2, -1, -0.6); lobe.lookTo(tl, cue('a6:rare') - 0.1, -0.9, 0.1); lobe.surprise(tl, cue('a6:rare'), 0.6);
  for (const n of [cS, cH, rare]) fx.out(tl, n, cue('a6:everything') - 0.45);
  // six checks: one per search so far; most turn into empty slots on "usually isn't"
  const ck = svgLayer(A6);
  const CX = (i) => 720 + (i - 2.5) * 160, CY = 540;
  for (let i = 0; i < 6; i++) {
    const x = CX(i);
    const slot = svg('circle', { cx: x, cy: CY, r: 52, fill: 'none', stroke: 'rgba(244,241,234,.4)', 'stroke-width': 6, 'stroke-dasharray': '12 10' });
    const chk = svg('g', {}, [svg('circle', { cx: x, cy: CY, r: 56, fill: C.mint }), svg('path', { d: `M${x - 24} ${CY + 2} L${x - 6} ${CY + 20} L${x + 26} ${CY - 18}`, fill: 'none', stroke: C.ink, 'stroke-width': 12, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })]);
    ck.append(slot, chk); gsap.set(chk, { svgOrigin: `${x} ${CY}` }); gsap.set(slot, { opacity: 0 });
    const at = cue('a6:everything') - 0.1 + i * 0.22;
    fx.in(tl, chk, at, { y: 0, dur: 0.3 }); ctx.sfx('pop', at, { gain: 0.3, pitch: i });
    if (i !== 3) {
      const off = cue('a6:usually') - 0.1 + [0, 0.1, 0.2, 0, 0.3, 0.4][i];
      tl.to(slot, { opacity: 1, duration: 0.2 }, off); tl.to(chk, { autoAlpha: 0, scale: 0.6, duration: 0.25, ease: 'power2.in' }, off);
    }
  }
  ctx.sfx('drop', cue('a6:usually'), { gain: 0.5 });
  lobe.lookTo(tl, cue('a6:everything'), -1, 0); lobe.blink(tl, cue('a6:time') + 0.2);
  lobe.squint(tl, cue('a6:world') - 0.1, 2.2, 0.45); lobe.lookTo(tl, cue('a6:usually') - 0.1, -1, 0.1);
}
