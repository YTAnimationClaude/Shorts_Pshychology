// Chapter 2 (explanation + Test 2 / 5): why a million feels halfway.
// k1 the study (8 pawns with mini number lines), k2 the word-ladder (THOUSAND MILLION BILLION evenly spaced) and the
// staircase of a later study, k3-k4 the 1-to-10 dot line (Test 2, hold2), k5 the Amazon and "3 OR 4", k6 the ratio
// scale (log ticks, x3 / x3, crammed right end), k7 second vs sixth graders on a 0-1,000 line, k8 the ruler that slips.
import { C, el, svg } from '/engine/js/core.js';
import { background, label, headline, keyPhrase, tag, figure, card, Lobe, fx, svgLayer, thinkRing } from '/engine/js/kit.js';
import { kitB, pin, bar, cluster, check, chip } from './lib/b_kit.js';

const LX0 = 300, LX1 = 1620, LL = LX1 - LX0;
const LY = 560;            // the ladder line (k1-k2)
const DY = 600;            // the dot line (k3-k6)
const evenX = (n) => LX0 + ((n - 1) / 9) * LL;
const logX = (n) => LX0 + Math.log10(n) * LL;
const lerp = (a, b, t) => a + (b - a) * t;

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const calm = ctx.layer('calm', 5), world = ctx.layer('world', 10), ui = ctx.layer('ui', 20);
  for (const l of [calm, world, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const { show, hide, still, labL } = kitB(ctx);
  const grow = (node, at, ox, oy, dur = 0.6) => tl.fromTo(node, { autoAlpha: 0, scaleX: 0, svgOrigin: `${ox} ${oy}` }, { autoAlpha: 1, scaleX: 1, duration: dur, ease: 'power3.out', immediateRender: false }, at);
  const drop = (p, at, y, from = 110) => { gsap.set(p, { autoAlpha: 0 }); return tl.fromTo(p, { autoAlpha: 0, y: y - from }, { autoAlpha: 1, y, duration: 0.45, ease: 'bounce.out', immediateRender: false }, at); };
  const H2 = ctx.beat('hold2');

  // ================================================================ k1: the study
  const K1 = el('div', 'layer'); world.appendChild(K1);
  const TOP = el('div', 'layer'); world.appendChild(TOP); gsap.set(TOP, { y: -230 });
  const ts = svgLayer(TOP);
  const topBar = bar(ts, LX0, LX1, LY); gsap.set(topBar, { autoAlpha: 0 });
  grow(topBar, cue('k1:line') - 0.25, LX0, LY, 0.7); ctx.sfx('swish', cue('k1:line') - 0.25, { gain: 0.4 });
  const lT = label(TOP, 'THOUSAND', { x: LX0, y: LY + 82, size: 52, color: C.cyan, weight: 700 });
  const lB = label(TOP, 'BILLION', { x: LX1, y: LY + 82, size: 52, color: C.cyan, weight: 700 });
  fx.in(tl, lT, cue('k1:thousand') - 0.12); fx.in(tl, lB, cue('k1:billion') - 0.12);

  const study = label(world, 'IN ONE STUDY', { x: 960, y: 150, size: 52, color: C.cyan, weight: 700 });
  fx.in(tl, study, cue('k1:In') - 0.1); fx.out(tl, study, cue('k1:Nearly') - 0.25);

  const PX = (i) => 960 + (i - 3.5) * 190, PY = 690;
  const FATE = ['ok', 'mid', 'ok', 'mid', 'far', 'ok', 'ok', 'mid'];   // 4 correct, 3 halfway, 1 elsewhere ("nearly all of the rest")
  const pawns = FATE.map((fate, i) => {
    const f = figure(K1, { x: PX(i), y: PY, size: 150, color: C.paper });
    const cd = card(K1, { x: PX(i), y: 822, w: 150, h: 64, fill: C.ink3, radius: 14, rim: 'rgba(120,140,255,.35)' });
    const cs = svgLayer(cd, { w: 150, h: 64 });
    cs.appendChild(svg('rect', { x: 16, y: 40, width: 118, height: 6, rx: 3, fill: 'rgba(244,241,234,.8)' }));
    const px = fate === 'ok' ? 18 : fate === 'mid' ? 75 : 112;
    const pp = pin(cs, { x: px, y: 42, color: fate === 'ok' ? C.mint : fate === 'mid' ? C.coral : C.paper, s: 0.62, hole: false });
    fx.in(tl, f, cue('k1') + 0.1 + i * 0.08, { dur: 0.32 }); fx.in(tl, cd, cue('k1:American') - 0.15 + i * 0.07, { dur: 0.32 });
    return { f, cd, pp, fate };
  });
  ctx.sfx('pop', cue('k1') + 0.1, { gain: 0.4 }); ctx.sfx('pop', cue('k1:American') - 0.1, { gain: 0.3, pitch: 3 });
  const paint = (f, color, at) => tl.to([f.children[1], f.children[2]], { attr: { fill: color }, duration: 0.25 }, at);
  let k = 0;
  for (const p of pawns.filter((p) => p.fate === 'ok')) { const at = cue('k1:half') - 0.1 + k++ * 0.12; paint(p.f, C.mint, at); drop(p.pp, at, 42, 24); }
  ctx.sfx('ding', cue('k1:correctly'), { gain: 0.35 });
  k = 0;
  for (const p of pawns.filter((p) => p.fate !== 'ok')) {
    const at = cue('k1:rest') - 0.1 + k++ * 0.12;
    if (p.fate === 'mid') paint(p.f, C.coral, at);
    drop(p.pp, cue('k1:put') - 0.1 + k * 0.08, 42, 24);
  }
  // the big line: MILLION at the halfway mark
  const midPin = pin(ts, { x: 960, y: LY - 8, color: C.coral, s: 1.2 });
  drop(midPin, cue('k1:million') - 0.1, LY - 8); ctx.sfx('drop', cue('k1:million'), { gain: 0.5 });
  const lM = label(TOP, 'MILLION', { x: 960, y: LY - 122, size: 52, color: C.coral, weight: 700 });
  fx.in(tl, lM, cue('k1:million') - 0.05);
  tl.to(midPin, { scale: 1.15, duration: 0.15, yoyo: true, repeat: 1, svgOrigin: `960 ${LY}` }, cue('k1:halfway'));

  // ================================================================ k2: the word ladder
  for (const p of pawns) { fx.out(tl, p.f, cue('k2') - 0.45); fx.out(tl, p.cd, cue('k2') - 0.4); }
  tl.to(TOP, { y: 0, duration: 0.8, ease: 'power3.inOut' }, cue('k2') - 0.3); ctx.sfx('whoosh', cue('k2') - 0.3, { gain: 0.35 });
  const sunPin = pin(ts, { x: LX0 + LL * 0.001, y: LY - 8, color: C.sun, s: 1.1 });
  drop(sunPin, cue('k2:size') - 0.15, LY - 8); ctx.sfx('pop', cue('k2:size'), { gain: 0.4, pitch: 3 });
  const kw = keyPhrase(world, 'They followed the *words*', { x: 960, y: 860, size: 84 });
  fx.in(tl, kw, cue('k2:followed') - 0.2); fx.out(tl, kw, cue('k2:Three') - 0.2);

  for (const n of [sunPin, lT, lB]) fx.out(tl, n, cue('k2:Thousand') - 0.3);
  fx.out(tl, lM, cue('k2:million') - 0.2); fx.out(tl, midPin, cue('k2:million') - 0.2);
  const rungs = [['THOUSAND', LX0, 'k2:Thousand'], ['MILLION', 960, 'k2:million'], ['BILLION', LX1, 'k2:billion']].map(([w, x, c], i) => {
    const t = svg('rect', { x: x - 6, y: LY - 40, width: 12, height: 80, rx: 6, fill: C.coral }); ts.appendChild(t);
    const lab = label(TOP, w, { x, y: LY - 120, size: 84, color: C.coral, cls: 't-display' });
    fx.in(tl, t, cue(c) - 0.15, { dur: 0.3 }); fx.in(tl, lab, cue(c) - 0.12); ctx.sfx('pop', cue(c) - 0.1, { pitch: i * 3, gain: 0.45 });
    return [t, lab];
  });
  // evenly spaced: two equal cyan spans
  const spans = [[LX0 + 20, 940], [980, LX1 - 20]].map(([a, b], i) => {
    const y = LY + 92, hd = 18;
    const g = svg('g', { stroke: C.cyan, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, [
      svg('line', { x1: a, y1: y, x2: b, y2: y }),
      svg('path', { d: `M${a + hd} ${y - hd} L${a} ${y} L${a + hd} ${y + hd}` }),
      svg('path', { d: `M${b - hd} ${y - hd} L${b} ${y} L${b - hd} ${y + hd}` }),
    ]);
    ts.appendChild(g); gsap.set(g, { autoAlpha: 0 });
    tl.fromTo(g, { autoAlpha: 0, scaleX: 0, svgOrigin: `${(a + b) / 2} ${y}` }, { autoAlpha: 1, scaleX: 1, duration: 0.45, ease: 'power3.out', immediateRender: false }, cue('k2:spaced') - 0.1 + i * 0.3);
    return g;
  });
  ctx.sfx('swish', cue('k2:spaced'), { gain: 0.35 });
  hide(TOP, cue('k2:like') - 0.15, 0.3);

  // the ladder
  const LAD = el('div', 'layer'); world.appendChild(LAD);
  const ls = svgLayer(LAD);
  ls.appendChild(svg('rect', { x: 748, y: 190, width: 22, height: 720, rx: 11, fill: '#CFC9BC' }));
  ls.appendChild(svg('rect', { x: 950, y: 190, width: 22, height: 720, rx: 11, fill: '#CFC9BC' }));
  [['BILLION', 300], ['MILLION', 550], ['THOUSAND', 800]].forEach(([w, y]) => {
    ls.appendChild(svg('rect', { x: 760, y: y - 9, width: 200, height: 18, rx: 9, fill: C.coral }));
    labL(LAD, w, { x: 1020, y, size: 84, color: C.coral, cls: 't-display' });
  });
  gsap.set(LAD, { autoAlpha: 0 });
  tl.fromTo(LAD, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, cue('k2:rungs') - 0.2);
  ctx.sfx('pop', cue('k2:rungs') - 0.15, { gain: 0.4 });
  hide(LAD, cue('k2:A') - 0.25, 0.25);

  // the staircase of the later study
  const ST = el('div', 'layer'); world.appendChild(ST);
  const ss = svgLayer(ST);
  const AX0 = 420, AX1 = 1600, AY0 = 800, XT = [620, 1010, 1400];
  ss.appendChild(svg('path', { d: `M${AX0} 250 L${AX0} ${AY0} L${AX1} ${AY0}`, fill: 'none', stroke: 'rgba(244,241,234,.55)', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  XT.forEach((x) => ss.appendChild(svg('line', { x1: x, y1: AY0 - 14, x2: x, y2: AY0 + 14, stroke: 'rgba(244,241,234,.55)', 'stroke-width': 6, 'stroke-linecap': 'round' })));
  const xl = ['THOUSAND', 'MILLION', 'BILLION'].map((w, i) => label(ST, w, { x: XT[i], y: AY0 + 62, size: 48, color: C.cyan, weight: 700 }));
  const UT = XT.map((x) => (x - 440) / 1140);
  const sig = (z) => 1 / (1 + Math.exp(-z));
  const J = { j: 1 };
  const stair = svg('path', { fill: 'none', stroke: C.coral, 'stroke-width': 11, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); ss.appendChild(stair);
  const yOf = (u) => { const s = (UT.reduce((a, ut) => a + sig((u - ut) / 0.007), 0) + 0.9 * u) / 3.9; return AY0 - 20 - 470 * ((1 - J.j) * u + J.j * s); };
  const drawStair = () => { let d = ''; for (let i = 0; i <= 240; i++) { const u = i / 240; d += (i ? 'L' : 'M') + (440 + u * 1140).toFixed(1) + ' ' + yOf(u).toFixed(1); } stair.setAttribute('d', d); };
  drawStair();
  gsap.set(ST, { autoAlpha: 0 });
  show(ST, cue('k2:A') - 0.1, 0.3); fx.draw(tl, stair, cue('k2:A') + 0.1, 1.1); ctx.sfx('rise', cue('k2:A'), { gain: 0.3 });
  const jl = label(ST, 'JUMPS AT THE WORDS', { x: 1010, y: 175, size: 56, color: C.coral, weight: 700 });
  fx.in(tl, jl, cue('k2:jumps') - 0.15);
  const jr = UT.map((u) => { const c = svg('circle', { cx: 440 + u * 1140, cy: 0, r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 }); ss.appendChild(c); return c; });
  const ringAt = (at) => jr.forEach((c, i) => tl.fromTo(c, { attr: { r: 22, cy: yOf(UT[i]) }, opacity: 0.95 }, { attr: { r: 70 }, opacity: 0, duration: 0.6, ease: 'power2.out', immediateRender: false }, at + i * 0.12));
  ringAt(cue('k2:words#2') - 0.1);
  tl.to(J, { j: 0.42, duration: 0.8, ease: 'power3.inOut', onUpdate: drawStair }, cue('k2:even') - 0.1);
  const jr2 = UT.map((u) => { const c = svg('circle', { cx: 440 + u * 1140, cy: 0, r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 }); ss.appendChild(c); return c; });
  J.j = 0.42; jr2.forEach((c, i) => tl.fromTo(c, { attr: { r: 22, cy: yOf(UT[i]) }, opacity: 0.95 }, { attr: { r: 70 }, opacity: 0, duration: 0.6, ease: 'power2.out', immediateRender: false }, cue('k2:close') - 0.1 + i * 0.12)); J.j = 1; drawStair();
  hide(ST, cue('k3') - 0.3, 0.3);

  // ================================================================ k3-k4: Test 2, the dot line
  const deep = keyPhrase(world, 'Deeper than *words*', { x: 960, y: 520, size: 110 });
  fx.in(tl, deep, cue('k3:deeper') - 0.25); fx.out(tl, deep, cue('k3:Test') - 0.25);
  const t2 = tag(ui, 'Test 2 / 5'); gsap.set(t2, { autoAlpha: 0 });
  show(t2, cue('k3:Test') - 0.1, 0.35); hide(t2, H2.s - 0.4); show(t2, cue('k4') - 0.1); hide(t2, cue('k7') - 0.35);
  const big2 = headline(world, 'Test *2*', { x: 960, y: 520, size: 210, width: 1000 });
  fx.in(tl, big2, cue('k3:Test') - 0.1); fx.out(tl, big2, cue('k3:line') - 0.45); ctx.sfx('whoosh', cue('k3:Test') - 0.2, { gain: 0.35 });

  const DL = el('div', 'layer'); world.appendChild(DL);
  const ds = svgLayer(DL);
  const dBar = bar(ds, LX0, LX1, DY); gsap.set(dBar, { autoAlpha: 0 });
  grow(dBar, cue('k3:line') - 0.25, LX0, DY, 0.6); ctx.sfx('swish', cue('k3:line') - 0.25, { gain: 0.4 });
  const midTick = svg('rect', { x: 957, y: DY - 20, width: 6, height: 40, rx: 3, fill: 'rgba(244,241,234,.6)' }); ds.appendChild(midTick);
  gsap.set(midTick, { autoAlpha: 0 });
  const one = cluster(ds, LX0, 478, 1, { r: 16 });
  const ten = cluster(ds, LX1, 470, 10, { r: 14 });
  const l1 = label(DL, '1', { x: LX0, y: DY + 82, size: 64, color: C.cyan, weight: 700 });
  const l10 = label(DL, '10', { x: LX1, y: DY + 82, size: 64, color: C.cyan, weight: 700 });
  fx.in(tl, one, cue('k3:One') - 0.12); fx.in(tl, l1, cue('k3:One') - 0.05); ctx.sfx('pop', cue('k3:One') - 0.1, { gain: 0.45 });
  fx.in(tl, ten, cue('k3:ten') - 0.12); fx.in(tl, l10, cue('k3:ten') - 0.05); ctx.sfx('pop', cue('k3:ten') - 0.1, { gain: 0.45, pitch: 4 });
  const calc = label(world, "DON'T CALCULATE", { x: 960, y: 860, size: 52, color: C.coral, weight: 700 });
  fx.in(tl, calc, cue("k3:Don't") - 0.1); fx.out(tl, calc, H2.s - 0.4);
  const qq = headline(world, 'Which amount goes in the *middle*?', { x: 960, y: 250, size: 64, width: 1600 });
  fx.words(tl, qq, cue('k3:Which') - 0.15, { stagger: 0.06 });
  show(midTick, cue('k3:middle') - 0.2, 0.2);
  const q1 = label(world, '?', { x: 960, y: 470, size: 130, color: C.coral, cls: 't-display' });
  fx.in(tl, q1, cue('k3:middle') - 0.1); ctx.sfx('pop', cue('k3:middle'), { gain: 0.4, pitch: 2 });
  // hold2: calm panel, the stimulus and a think ring only
  still(calm, H2.s - 0.4, H2.e + 0.1, 0.4, 0.5);
  const ring = thinkRing(world, { x: 960, y: 860, r: 40, width: 10 }); gsap.set(ring, { autoAlpha: 0 });
  show(ring, H2.s - 0.2, 0.2); ring.run(tl, H2.s, H2.e - H2.s); hide(ring, H2.e, 0.2);

  // k4: five or six, the even ruler
  fx.out(tl, q1, cue('k4:five') - 0.25); fx.out(tl, qq, cue('k4:five') - 0.25);
  const p56 = pin(ds, { x: 960, y: DY - 8, color: C.paper, s: 1.2 });
  drop(p56, cue('k4:five') - 0.15, DY - 8); ctx.sfx('drop', cue('k4:five'), { gain: 0.45 });
  const l56 = label(DL, '5–6', { x: 960, y: 430, size: 104, color: C.paper, cls: 't-display' });
  fx.in(tl, l56, cue('k4:five') - 0.05);
  const RUL = svg('g', {}); ds.appendChild(RUL);
  RUL.appendChild(svg('rect', { x: LX0, y: 722, width: LL, height: 6, rx: 3, fill: C.mint }));
  const rlabs = [];
  for (let n = 1; n <= 10; n++) {
    RUL.appendChild(svg('rect', { x: evenX(n) - 3, y: 702, width: 6, height: 46, rx: 3, fill: C.mint }));
    rlabs.push(label(DL, String(n), { x: evenX(n), y: 792, size: 52, color: C.mint, weight: 700 }));
  }
  gsap.set(RUL, { autoAlpha: 0 });
  grow(RUL, cue('k4:evenly') - 0.2, LX0, 725, 0.6);
  rlabs.forEach((n, i) => fx.in(tl, n, cue('k4:evenly') - 0.1 + i * 0.05, { dur: 0.28 }));
  ctx.sfx('swish', cue('k4:evenly') - 0.2, { gain: 0.35 });
  fx.out(tl, l1, cue('k4:evenly') - 0.3); fx.out(tl, l10, cue('k4:evenly') - 0.3);
  const ok = check(ds, 1110, 430, { s: 0.9 }); gsap.set(ok, { autoAlpha: 0 });
  fx.draw(tl, ok, cue('k4:right') - 0.15, 0.3); tl.set(ok, { autoAlpha: 1 }, cue('k4:right') - 0.15); ctx.sfx('ding', cue('k4:right'), { gain: 0.4 });
  const learned = keyPhrase(world, 'Maybe *learned*', { x: 960, y: 230, size: 92 });
  fx.in(tl, learned, cue('k4:learned') - 0.25); fx.out(tl, learned, cue('k5') - 0.35);

  // ================================================================ k5: the Amazon, "3 OR 4"
  const k5o = cue('k5') - 0.35;
  hide(DL, k5o, 0.3); hide(ok, k5o, 0.3);
  // after the Amazon the line returns without the ruler or the 5-6 marker
  for (const n of [RUL, p56, l56, ...rlabs]) tl.set(n, { autoAlpha: 0 }, k5o + 0.35);
  tl.set([l1, l10], { autoAlpha: 1, scale: 1, y: DY + 82 }, k5o + 0.35);
  show(DL, cue('k5:They') - 0.1, 0.35);

  const AM = el('div', 'layer'); world.appendChild(AM);
  const am = svgLayer(AM);
  const river = 'M650 80 C520 250 780 380 580 540 S360 800 520 1000';
  am.appendChild(svg('path', { d: river, fill: 'none', stroke: '#1C9CC4', 'stroke-width': 92, 'stroke-linecap': 'round', opacity: 0.85 }));
  const rv = svg('path', { d: river, fill: 'none', stroke: C.cyan, 'stroke-width': 62, 'stroke-linecap': 'round', opacity: 0.9 }); am.appendChild(rv);
  am.appendChild(svg('path', { d: river, fill: 'none', stroke: '#A3EFFF', 'stroke-width': 10, 'stroke-dasharray': '40 70', 'stroke-linecap': 'round', opacity: 0.55 }));
  const tree = (x, y, s) => {
    const inner = svg('g', {}, [
      svg('ellipse', { cx: 0, cy: 4, rx: 46, ry: 9, fill: 'rgba(2,4,14,.45)' }),
      svg('rect', { x: -9, y: -60, width: 18, height: 64, rx: 6, fill: '#8C6A4A' }),
      svg('circle', { cx: 0, cy: -100, r: 58, fill: '#2E8B6E' }),
      svg('circle', { cx: -30, cy: -72, r: 38, fill: '#256F59' }),
      svg('circle', { cx: 26, cy: -120, r: 30, fill: '#3FA683' }),
    ]);
    am.appendChild(svg('g', { transform: `translate(${x} ${y}) scale(${s})` }, [inner])); return inner;
  };
  const trees = [[230, 330, 1], [360, 520, 0.8], [880, 300, 0.95], [830, 560, 0.75], [250, 900, 0.9], [900, 880, 1.05], [140, 640, 0.7]].map(([x, y, s]) => tree(x, y, s));
  gsap.set(AM, { autoAlpha: 0 });
  show(AM, cue('k5') - 0.1, 0.3); ctx.sfx('whoosh', cue('k5') - 0.15, { gain: 0.35 });
  trees.forEach((t, i) => tl.fromTo(t, { autoAlpha: 0, scale: 0.6, svgOrigin: '0 0' }, { autoAlpha: 1, scale: 1, svgOrigin: '0 0', duration: 0.35, ease: 'back.out(2)', immediateRender: false }, cue('k5') + 0.1 + i * 0.1));
  const ppl = [[300, 700], [440, 760], [770, 720]].map(([x, y], i) => { const f = figure(AM, { x, y, size: 110, color: i === 1 ? '#CFC9BC' : C.paper }); fx.in(tl, f, cue('k5:people') - 0.15 + i * 0.1, { dur: 0.3 }); return f; });
  const amz = label(AM, 'AMAZON', { x: 330, y: 150, size: 56, color: C.cyan, weight: 700 });
  fx.in(tl, amz, cue('k5:Amazon') - 0.15);
  const nums = [1, 2, 3, 4, 5].map((n, i) => { const l = label(AM, String(n), { x: 1100 + i * 115, y: 470, size: 130, color: C.paper, cls: 't-display' }); fx.in(tl, l, cue('k5:number') - 0.15 + i * 0.38, { dur: 0.3 }); ctx.sfx('tick', cue('k5:number') - 0.1 + i * 0.38, { gain: 0.4, pitch: i }); return l; });
  const more = svg('g', {}, [0, 1, 2].map((i) => svg('circle', { cx: 1680 + i * 44, cy: 492, r: 10, fill: 'rgba(244,241,234,.28)' }))); am.appendChild(more);
  gsap.set(more, { autoAlpha: 0 }); show(more, cue('k5:five') + 0.05, 0.4);
  const exact = label(AM, 'NUMBER WORDS: UP TO ABOUT 5', { x: 1340, y: 640, size: 50, color: C.cyan, weight: 700 });
  fx.in(tl, exact, cue('k5:only') - 0.1);
  hide(AM, cue('k5:They') - 0.35, 0.3);

  const q2 = label(world, '?', { x: 960, y: 470, size: 130, color: C.paper, cls: 't-display' });
  fx.in(tl, q2, cue('k5:asked') - 0.1); fx.out(tl, q2, cue('k5:three') - 0.25);
  show(midTick, cue('k5:asked') - 0.2, 0.01);
  const p34 = pin(ds, { x: 960, y: DY - 8, color: C.coral, s: 1.2 });
  drop(p34, cue('k5:three') - 0.15, DY - 8); ctx.sfx('drop', cue('k5:three'), { gain: 0.5 });
  const l34 = label(DL, '3 OR 4', { x: 960, y: 430, size: 104, color: C.coral, cls: 't-display' });
  fx.in(tl, l34, cue('k5:three') - 0.05);
  const g56 = label(world, '5–6', { x: 960, y: 290, size: 80, color: C.paper, cls: 't-display' });
  gsap.set(g56, { autoAlpha: 0 }); tl.to(g56, { autoAlpha: 0.38, duration: 0.3 }, cue('k5:not') - 0.1);
  const strike = el('div', 'abs', { left: '880px', top: '286px', width: '160px', height: '10px', borderRadius: '5px', background: C.coral, transformOrigin: '0 50%' });
  world.appendChild(strike); gsap.set(strike, { scaleX: 0, autoAlpha: 0 });
  tl.to(strike, { scaleX: 1, autoAlpha: 1, duration: 0.25, ease: 'power2.out' }, cue('k5:six') - 0.1);
  fx.out(tl, g56, cue('k6') - 0.25); fx.out(tl, strike, cue('k6') - 0.25);

  // ================================================================ k6: the ratio scale
  const gut = keyPhrase(world, 'Your _gut_ measures *ratios*', { x: 960, y: 230, size: 84 });
  fx.in(tl, gut, cue('k6:gut') - 0.3); fx.out(tl, gut, cue('k6:From') - 0.3);
  const M = { m: 0, sq: 0, a: 0 };
  const TK = []; const TL = [];
  for (let n = 1; n <= 10; n++) {
    const r = svg('rect', { x: evenX(n) - 3, y: DY - 24, width: 6, height: 48, rx: 3, fill: C.paper, opacity: 0 }); ds.appendChild(r); TK.push(r);
    const l = label(DL, String(n), { x: evenX(n), y: DY + 82, size: 52, color: C.paper, weight: 700 }); gsap.set(l, { autoAlpha: 0 }); TL.push(l);
  }
  const tickX = (n) => { const x = lerp(evenX(n), logX(n), M.m); return n >= 6 ? LX1 + (x - LX1) * (1 - 0.1 * M.sq) : x; };
  ctx.onFrame(() => {
    for (let n = 1; n <= 10; n++) { const x = tickX(n); TK[n - 1].setAttribute('x', (x - 3).toFixed(1)); TK[n - 1].setAttribute('opacity', M.a); gsap.set(TL[n - 1], { x, autoAlpha: M.a }); }
  });
  fx.out(tl, l1, cue('k6:middle') - 0.3); fx.out(tl, l10, cue('k6:middle') - 0.3);
  tl.to(midTick, { autoAlpha: 0, duration: 0.2 }, cue('k6:middle') - 0.3);
  tl.to(M, { a: 1, duration: 0.3, ease: 'none' }, cue('k6:middle') - 0.2);
  tl.to(M, { m: 1, duration: 1.0, ease: 'power3.inOut' }, cue('k6:measures') - 0.1); ctx.sfx('swish', cue('k6:measures'), { gain: 0.4 });
  fx.out(tl, one, cue('k6:From') - 0.35); fx.out(tl, ten, cue('k6:From') - 0.35);
  const arcs = [[LX0 + 8, 954, 630], [966, LX1 - 8, 1290]].map(([a, b, mx], i) => {
    const p = svg('path', { d: `M${a} ${DY - 16} Q${mx} 330 ${b} ${DY - 16}`, fill: 'none', stroke: C.sun, 'stroke-width': 9, 'stroke-linecap': 'round' }); ds.appendChild(p);
    const x3 = label(DL, '×3', { x: mx, y: 392, size: 88, color: C.sun, cls: 't-display' });
    const at = i ? cue('k6:From#2') : cue('k6:From');
    gsap.set(p, { autoAlpha: 0 }); tl.set(p, { autoAlpha: 1 }, at - 0.1); fx.draw(tl, p, at - 0.1, 0.9);
    fx.in(tl, x3, cue(i ? 'k6:times#2' : 'k6:times') - 0.15); ctx.sfx('pop', cue(i ? 'k6:times#2' : 'k6:times') - 0.1, { gain: 0.45, pitch: 2 + i * 3 });
    return [p, x3];
  });
  const brk = (a, b, color) => { const y = DY + 128; const p = svg('path', { d: `M${a} ${y - 22} L${a} ${y} L${b} ${y} L${b} ${y - 22}`, fill: 'none', stroke: color, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); ds.appendChild(p); gsap.set(p, { autoAlpha: 0 }); return p; };
  const room = brk(LX0, logX(3), C.sun);
  tl.fromTo(room, { autoAlpha: 0, scaleX: 0, svgOrigin: `${LX0} ${DY + 128}` }, { autoAlpha: 1, scaleX: 1, duration: 0.5, ease: 'power3.out', immediateRender: false }, cue('k6:small') - 0.1);
  const cram = brk(logX(6) - 14, LX1 + 10, C.coral);
  tl.fromTo(cram, { autoAlpha: 0, scaleX: 0, svgOrigin: `${LX1} ${DY + 128}` }, { autoAlpha: 1, scaleX: 1, duration: 0.4, ease: 'power3.out', immediateRender: false }, cue('k6:big') - 0.1);
  for (let n = 6; n <= 10; n++) { tl.to(TK[n - 1], { attr: { fill: C.coral }, duration: 0.2 }, cue('k6:crammed') - 0.15); tl.to(TL[n - 1], { color: C.coral, duration: 0.2 }, cue('k6:crammed') - 0.15); }
  tl.to(M, { sq: 1, duration: 0.3, ease: 'power2.inOut', yoyo: true, repeat: 1 }, cue('k6:crammed') - 0.05); ctx.sfx('thud', cue('k6:crammed'), { gain: 0.4 });
  hide(DL, cue('k7') - 0.35, 0.3);

  // ================================================================ k7: second graders vs sixth graders
  const K7 = el('div', 'layer'); world.appendChild(K7);
  const k7s = svgLayer(K7);
  const AX = 560, BX = 1680, AL = BX - AX, YA = 420, YB = 760;
  const child = figure(K7, { x: 300, y: YA + 10, size: 150, color: C.paper });
  fx.in(tl, child, cue('k7:children') - 0.2); ctx.sfx('pop', cue('k7:children') - 0.15, { gain: 0.4 });
  const st7 = label(world, 'IN ONE STUDY', { x: 960, y: 150, size: 52, color: C.cyan, weight: 700 });
  fx.in(tl, st7, cue('k7:In') - 0.1); fx.out(tl, st7, cue('k7:By') - 0.3);
  const VALS = [5, 20, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
  const mkLine = (y, gradeTxt, cueGrade, cueLine, cueZero, cueK, marks, color, cueMarks, step) => {
    const g = bar(k7s, AX, BX, y, { h: 12 }); gsap.set(g, { autoAlpha: 0 }); grow(g, cue(cueLine) - 0.3, AX, y, 0.6);
    const gl = labL(K7, gradeTxt, { x: AX, y: y - 92, size: 52, color: C.paper, weight: 700 }); fx.in(tl, gl, cue(cueGrade) - 0.15);
    const z = label(K7, '0', { x: AX, y: y + 72, size: 52, color: C.cyan, weight: 700 }); fx.in(tl, z, cue(cueZero) - 0.1);
    const th = label(K7, '1,000', { x: BX, y: y + 72, size: 52, color: C.cyan, weight: 700 }); fx.in(tl, th, cue(cueK) - 0.1);
    const ms = marks.map((p, i) => { const r = svg('rect', { x: AX + p * AL - 4, y: y - 34, width: 8, height: 68, rx: 4, fill: color }); k7s.appendChild(r); fx.in(tl, r, cueMarks + i * step, { dur: 0.25, y: -14 }); return r; });
    ctx.sfx('tick', cueMarks, { gain: 0.35 });
    return ms;
  };
  const marksA = mkLine(YA, '2ND GRADE', 'k7:second', 'k7:line', 'k7:zero', 'k7:thousand', VALS.map((v) => Math.log10(1 + v) / Math.log10(1001)), C.coral, cue('k7:gave') - 0.1, 0.11);
  const sq = svg('path', { d: `M${AX + 0.81 * AL} ${YA - 52} L${AX + 0.81 * AL} ${YA - 66} L${BX + 6} ${YA - 66} L${BX + 6} ${YA - 52}`, fill: 'none', stroke: C.coral, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  k7s.appendChild(sq); gsap.set(sq, { autoAlpha: 0 });
  tl.fromTo(sq, { autoAlpha: 0, scaleX: 0, svgOrigin: `${BX} ${YA - 60}` }, { autoAlpha: 1, scaleX: 1, duration: 0.4, ease: 'power3.out', immediateRender: false }, cue('k7:squashed') - 0.1);
  marksA.forEach((r, i) => tl.to(r, { scaleY: 1.25, svgOrigin: `${+r.getAttribute('x') + 4} ${YA}`, duration: 0.14, yoyo: true, repeat: 1 }, cue('k7:squashed') + i * 0.03));
  tl.to(child, { y: YB + 10, scale: 1.18, duration: 0.7, ease: 'power3.inOut' }, cue('k7:By') - 0.2);
  mkLine(YB, '6TH GRADE', 'k7:sixth', 'k7:grade', 'k7:grade', 'k7:most', VALS.map((v) => v / 1000), C.mint, cue('k7:spaced') - 0.15, 0.07);
  ctx.sfx('ding', cue('k7:evenly'), { gain: 0.35 });
  hide(K7, cue('k8') - 0.35, 0.3);

  // ================================================================ k8: the ruler over the ratio scale
  const K8 = el('div', 'layer'); world.appendChild(K8);
  const k8s = svgLayer(K8);
  const RY = 640;
  const idea = label(world, 'ONE LEADING IDEA', { x: 960, y: 150, size: 52, color: C.cyan, weight: 700 });
  fx.in(tl, idea, cue('k8:One') - 0.1); fx.out(tl, idea, cue('k8:But') - 0.25);
  const cbar = bar(k8s, LX0, LX1, RY, { color: C.coral, caps: false }); gsap.set(cbar, { autoAlpha: 0 });
  grow(cbar, cue('k8:ratio') - 0.2, LX0, RY, 0.6);
  const NS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
  const ct = NS.map((n, i) => { const x = LX0 + (Math.log10(n) / 2) * LL; const r = svg('rect', { x: x - 3.5, y: RY - 2, width: 7, height: 52, rx: 3.5, fill: C.coral }); k8s.appendChild(r); fx.in(tl, r, cue('k8:ratio') + 0.1 + i * 0.03, { dur: 0.22, y: -10 }); return r; });
  ctx.sfx('swish', cue('k8:ratio') - 0.2, { gain: 0.35 });
  const first = label(world, 'FIRST SENSE OF NUMBER', { x: 960, y: 760, size: 52, color: C.coral, weight: 700 });
  fx.in(tl, first, cue('k8:first') - 0.1); fx.out(tl, first, cue('k8:But') - 0.25);
  // the ruler: two halves so the right one can slip
  const SPLIT = 1000;
  const half = (x0, x1) => {
    const g = svg('g', {}); k8s.appendChild(g);
    g.appendChild(svg('rect', { x: x0, y: RY - 70 + 10, width: x1 - x0, height: 52, fill: 'rgba(2,4,14,.35)' }));
    g.appendChild(svg('rect', { x: x0, y: RY - 70, width: x1 - x0, height: 52, fill: C.sun }));
    g.appendChild(svg('rect', { x: x0, y: RY - 70, width: x1 - x0, height: 9, fill: '#FFE38A' }));
    for (let i = 0; i <= 20; i++) { const x = LX0 + (i * LL) / 20; if (x < x0 - 1 || x > x1 + 1) continue; g.appendChild(svg('rect', { x: Math.min(Math.max(x - 2.5, x0), x1 - 5), y: RY - 70 + 52 - (i % 2 ? 18 : 30), width: 5, height: i % 2 ? 18 : 30, fill: C.ink })); }
    return g;
  };
  const rL = half(LX0, SPLIT), rR = half(SPLIT, LX1);
  gsap.set(rL, { autoAlpha: 0 }); gsap.set(rR, { autoAlpha: 0 });
  for (const r of [rL, rR]) tl.fromTo(r, { autoAlpha: 0, y: -260 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'back.out(1.3)', immediateRender: false }, cue('k8:lays') - 0.2);
  ctx.sfx('thud', cue('k8:ruler') + 0.15, { gain: 0.45 });
  const deb = chip(world, 'DEBATED', { x: 960, y: 260, size: 52, color: C.cyan });
  fx.in(tl, deb, cue('k8:Not') - 0.1); fx.out(tl, deb, cue('k8:But') - 0.25); ctx.sfx('pop', cue('k8:Not'), { gain: 0.35 });
  const every = label(world, 'EVERYDAY NUMBERS', { x: 640, y: 480, size: 50, color: C.cyan, weight: 700 });
  fx.in(tl, every, cue('k8:every') - 0.15);
  const ok8 = check(k8s, 945, 480, { s: 0.8 }); gsap.set(ok8, { autoAlpha: 0 });
  tl.set(ok8, { autoAlpha: 1 }, cue('k8:holds') - 0.15); fx.draw(tl, ok8, cue('k8:holds') - 0.15, 0.3); ctx.sfx('ding', cue('k8:holds'), { gain: 0.35 });
  const mb = label(world, 'MILLIONS AND BILLIONS', { x: 1330, y: 480, size: 50, color: C.cyan, weight: 700 });
  fx.in(tl, mb, cue('k8:millions') - 0.15);
  tl.to(rR, { x: 70, y: 120, rotation: 6, svgOrigin: `${SPLIT} ${RY}`, autoAlpha: 0.45, duration: 0.6, ease: 'power2.in' }, cue('k8:slips') - 0.3);
  ctx.sfx('drop', cue('k8:slips') - 0.1, { gain: 0.5 });
  ct.forEach((r, i) => { if (NS[i] >= 20) tl.to(r, { attr: { fill: '#FF8F85' }, duration: 0.15, yoyo: true, repeat: 1 }, cue('k8:slips') + 0.15 + (i - 10) * 0.03); });
  const slips = keyPhrase(world, 'The ruler *slips*', { x: 960, y: 880, size: 88 });
  fx.in(tl, slips, cue('k8:it#2') - 0.15);
  const lobe = Lobe(world, { x: 1740, y: 300, size: 150 }); lobe.idle(ctx, { amp: 5 }); lobe.look(-0.6, 0.6);
  fx.in(tl, lobe, cue('k8:For') - 0.2); lobe.lookTo(tl, cue('k8:slips') - 0.2, -0.3, 0.9, 0.3); lobe.surprise(tl, cue('k8:slips'), 0.5);
}
