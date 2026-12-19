// Chapter 2 (Task 1 / 4): name the 40 from memory, then category hints (availability vs accessibility).
// b1 pen + paper, a hand ("fingers"), "Name as many as you can", a cyan 15 ring. rh: still panel, only a 15 s cyan
// countdown (ring + whole seconds). b2 "TIME" stamp, squiggle list, sun "?". b3 a 40-slot grid, 5 sun dots, "Recall
// is hard". b4 ghost dots in the empty slots ("didn't lose the rest"), a hint stack with a key. c1-c8 one hint card per
// category (words only, never the objects) with "HINT k / 8". c9 word chips. c10 grid again, 5 -> 11 dots, sun "+".
// c11 the classic study: speaker, a class of pawns, a list card with category headers, then NO HINTS vs WITH HINTS
// bars (close to twice as tall). c12 AVAILABLE (full box) vs ACCESSIBLE (narrow door), "In there all along". c13 Lobe
// with a pen. Nothing of the 40 objects is drawn here.
import { C, el, svg, clamp } from '/engine/js/core.js';
import {
  background, label, keyPhrase, tag, card, Lobe, fx, svgLayer, ring, figure, stamp, stageColors, stageProgress,
} from '/engine/js/kit.js';

const PAPER_SH = '#CFC9BC', INKT = '#1A2142';

// opaque still panel in the stage colours of the given moment (nothing moves behind a test)
function stillPanel(parent, ctx, at) {
  const sc = stageColors(stageProgress(ctx, ctx.T0 + at));
  const still = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
  still.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
  parent.appendChild(still); gsap.set(still, { autoAlpha: 0 });
  return still;
}

// cyan countdown: ring + whole seconds, a pure function of t
function countdown(parent, ctx, { x, y, r, width, size, t0, dur }) {
  const box = el('div', 'layer'); parent.appendChild(box);
  const s = svgLayer(box);
  const rg = ring(s, x, y, r, { color: C.cyan, width, track: 'rgba(61,220,255,.16)' });
  const num = label(box, String(dur), { x, y: y + size * 0.04, size, color: C.cyan, cls: 't-display' });
  num.style.fontVariantNumeric = 'tabular-nums';
  ctx.onFrame((t) => {
    const e = clamp((t - t0) / dur);
    rg.set(1 - e);
    num.textContent = String(Math.min(dur, Math.max(0, Math.ceil(dur - (t - t0) - 1e-6))));
  });
  return box;
}

// a flat pen (horizontal, tip to the right), returned as an svg node placed at (x, y)
function pen(parent, { x, y, len = 300, rot = 0 }) {
  const s = svg('svg', { width: len + 20, height: 60, viewBox: `-10 -30 ${len + 20} 60` }); s.style.overflow = 'visible';
  const L = len;
  s.append(
    svg('ellipse', { cx: L * 0.5, cy: 26, rx: L * 0.45, ry: 6, fill: 'rgba(3,5,16,.35)' }),
    svg('rect', { x: 0, y: -14, width: L * 0.78, height: 28, rx: 12, fill: '#2D5DA8' }),
    svg('rect', { x: 4, y: 3, width: L * 0.76, height: 10, rx: 5, fill: '#1F4380' }),
    svg('rect', { x: 10, y: -10, width: L * 0.6, height: 6, rx: 3, fill: '#5E8BD6' }),
    svg('rect', { x: L * 0.06, y: -20, width: L * 0.3, height: 8, rx: 4, fill: '#1F4380' }),
    svg('rect', { x: L * 0.74, y: -12, width: L * 0.08, height: 24, rx: 4, fill: '#B9B3A6' }),
    svg('path', { d: `M${L * 0.81} -11 L${L} 0 L${L * 0.81} 11 Z`, fill: '#E8E2D4' }),
    svg('path', { d: `M${L * 0.95} -3 L${L} 0 L${L * 0.95} 3 Z`, fill: INKT }),
  );
  parent.appendChild(s);
  gsap.set(s, { x, y, xPercent: -50, yPercent: -50, rotation: rot }); s.classList.add('abs');
  return s;
}

// paper sheet (a card) with faint ruled lines
function paperSheet(parent, { x, y, w = 500, h = 620, rot = -3 }) {
  const c = card(parent, { x, y, w, h, fill: C.paper, radius: 28, rotate: rot });
  for (let i = 0; i < 8; i++) c.appendChild(el('div', 'abs', { left: '46px', top: 120 + i * 62 + 'px', width: w - 92 + 'px', height: '3px', background: 'rgba(28,156,196,.22)', borderRadius: '2px' }));
  c.appendChild(el('div', 'abs', { left: '86px', top: '30px', width: '3px', height: h - 60 + 'px', background: 'rgba(255,90,78,.25)' }));
  return c;
}

// a flat open hand (fingers up)
function hand(parent, { x, y, size = 240 }) {
  const s = svg('svg', { width: size, height: size, viewBox: '0 0 200 200' }); s.style.overflow = 'visible';
  const fill = C.paper, sh = PAPER_SH;
  s.append(
    svg('ellipse', { cx: 100, cy: 194, rx: 60, ry: 7, fill: 'rgba(3,5,16,.4)' }),
    svg('rect', { x: 52, y: 18, width: 26, height: 96, rx: 13, fill }),
    svg('rect', { x: 82, y: 6, width: 26, height: 106, rx: 13, fill }),
    svg('rect', { x: 112, y: 14, width: 26, height: 98, rx: 13, fill }),
    svg('rect', { x: 142, y: 34, width: 24, height: 82, rx: 12, fill }),
    svg('rect', { x: 8, y: 92, width: 26, height: 78, rx: 13, fill, transform: 'rotate(-38 21 131)' }),
    svg('path', { d: 'M48 90 L170 90 L166 150 C160 178 140 192 108 192 C76 192 56 178 50 150 Z', fill }),
    svg('path', { d: 'M166 104 L166 150 C160 178 140 192 108 192 C130 180 150 160 156 104 Z', fill: sh }),
    svg('path', { d: 'M64 30 L64 80', stroke: '#FFFFFF', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.6 }),
  );
  parent.appendChild(s);
  gsap.set(s, { x, y, xPercent: -50, yPercent: -50 }); s.classList.add('abs');
  return s;
}

// a flat key (sun)
function keyIcon(root, x, y, s = 1) {
  const g = svg('g', { transform: `translate(${x} ${y}) scale(${s})` });
  g.append(
    svg('circle', { cx: -60, cy: 0, r: 34, fill: C.sun }), svg('circle', { cx: -60, cy: 0, r: 13, fill: '#D9A514' }),
    svg('rect', { x: -30, y: -9, width: 110, height: 18, rx: 6, fill: C.sun }),
    svg('rect', { x: 50, y: 6, width: 14, height: 26, rx: 4, fill: C.sun }), svg('rect', { x: 72, y: 6, width: 12, height: 18, rx: 4, fill: C.sun }),
    svg('path', { d: 'M-80 -20 C-74 -28 -64 -30 -56 -28', fill: 'none', stroke: '#FFE38A', 'stroke-width': 6, 'stroke-linecap': 'round' }),
  );
  root.appendChild(g); return g;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), calm = ctx.layer('calm', 25), stim = ctx.layer('stim', 30), top = ctx.layer('top', 35), ui = ctx.layer('ui', 40);
  for (const l of [world, calm, stim, top, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const B = (id) => ctx.beat(id);
  const RH0 = cue('rh'), RH1 = B('rh').e;

  // tag: hidden during the hold
  const tagSpan = (a, b) => { const n = tag(ui, 'Task 1 / 4'); fx.fadeIn(tl, n, a, 0.35); fx.fadeOut(tl, n, b, 0.3); };
  tagSpan(0.3, RH0 - 0.7);
  tagSpan(RH1 + 0.3, cue('c11') - 0.35);

  // ------------------------------------------------------------ b1: pen, paper, fingers, 15 s
  const lobe = Lobe(world, { x: 1610, y: 600, size: 260 }); lobe.idle(ctx); lobe.look(-0.8, 0.1);
  fx.in(tl, lobe, 0.2, { dur: 0.4 });
  const sheet = paperSheet(world, { x: 760, y: 470 });
  fx.in(tl, sheet, cue('b1:start') - 0.15); ctx.sfx('swish', cue('b1:start') - 0.15, { gain: 0.4 });
  const pn = pen(world, { x: 960, y: 640, rot: -32 });
  fx.in(tl, pn, cue('b1:pen') - 0.12); ctx.sfx('pop', cue('b1:pen') - 0.1, { gain: 0.4 });
  const hd = hand(world, { x: 1230, y: 470, size: 230 });
  fx.in(tl, hd, cue('b1:fingers') - 0.15); ctx.sfx('pop', cue('b1:fingers') - 0.1, { gain: 0.35, pitch: 2 });
  lobe.lookTo(tl, cue('b1:fingers') - 0.1, -0.6, -0.2); lobe.blink(tl, cue('b1:count'));
  fx.out(tl, hd, cue('b1:Fifteen') - 0.3);
  const lName = label(world, 'Name as many as you can', { x: 760, y: 880, size: 56 });
  fx.in(tl, lName, cue('b1:Name') - 0.1);
  lobe.lookTo(tl, cue('b1:Name'), -0.9, 0.2);
  // the small "15" ring
  const r15 = el('div', 'layer'); world.appendChild(r15);
  const r15s = svgLayer(r15); const r15r = ring(r15s, 1230, 470, 86, { color: C.cyan, width: 12, track: 'rgba(61,220,255,.16)' }); r15r.set(1);
  label(r15, '15', { x: 1230, y: 474, size: 96, color: C.cyan, cls: 't-display' });
  gsap.set(r15, { autoAlpha: 0, transformOrigin: '1230px 470px' });
  tl.fromTo(r15, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.38, ease: 'back.out(1.6)', immediateRender: false }, cue('b1:Fifteen') - 0.12);
  ctx.sfx('tick', cue('b1:Fifteen') - 0.05, { gain: 0.5 });
  tl.to(r15, { scale: 1.12, duration: 0.14, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('b1:Go') - 0.05);
  lobe.lookTo(tl, cue('b1:Fifteen'), -0.5, -0.1); lobe.surprise(tl, cue('b1:Go'), 0.4);
  for (const n of [lName, r15, pn]) fx.out(tl, n, RH0 - 0.5);

  // ------------------------------------------------------------ rh: the still panel and the 15 s countdown
  const still = stillPanel(calm, ctx, RH0);
  tl.to(still, { autoAlpha: 1, duration: 0.45, ease: 'none' }, RH0 - 0.5);
  tl.to(still, { autoAlpha: 0, duration: 0.4, ease: 'none' }, RH1 + 0.05);
  const cd = countdown(stim, ctx, { x: 960, y: 500, r: 190, width: 22, size: 230, t0: RH0, dur: 15 });
  gsap.set(cd, { autoAlpha: 0 }); tl.to(cd, { autoAlpha: 1, duration: 0.3, ease: 'none' }, RH0 - 0.35);
  tl.to(cd, { autoAlpha: 0, duration: 0.3, ease: 'none' }, RH1 + 0.05);
  ctx.sfx('tick', RH0, { gain: 0.4 });

  // ------------------------------------------------------------ b2: TIME, the list, "?"
  const sq = svgLayer(sheet, { w: 500, h: 620 });
  const sqPaths = [
    'M110 140 C140 120 160 160 190 138 C214 122 232 150 262 136',
    'M110 202 C134 184 150 222 176 200 C196 186 214 214 236 198 C252 188 270 206 300 196',
    'M110 264 C130 248 150 282 172 262 C190 248 206 274 220 262',
    'M110 326 C138 308 154 344 184 322 C206 306 230 340 256 322 C270 312 286 330 306 320',
  ].map((d) => { const p = svg('path', { d, fill: 'none', stroke: INKT, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); sq.appendChild(p); gsap.set(p, { opacity: 0 }); return p; });
  sqPaths.forEach((p, i) => { const at = cue('b2:How') - 0.2 + i * 0.22; tl.set(p, { opacity: 1 }, at); fx.draw(tl, p, at, 0.3); });
  const sTime = stamp(world, 'Time', { x: 1200, y: 250, size: 110, color: C.cyan, rotate: -8 });
  fx.stamp(tl, sTime, cue('b2:Time') - 0.05); ctx.sfx('thud', cue('b2:Time') + 0.12, { gain: 0.5 });
  const qm = label(world, '?', { x: 1200, y: 560, size: 220, color: C.sun, cls: 't-display' });
  fx.in(tl, qm, cue('b2:get') - 0.1); ctx.sfx('pop', cue('b2:get'), { gain: 0.4 });
  lobe.lookTo(tl, cue('b2'), -0.7, -0.3); lobe.blink(tl, cue('b2:many'));
  for (const n of [sheet, sTime, qm]) fx.out(tl, n, cue('b3') - 0.3);

  // ------------------------------------------------------------ b3-b4: the 40-slot grid
  const gridBox = el('div', 'layer'); world.appendChild(gridBox);
  const gs = svgLayer(gridBox);
  const GX0 = 820 - 424, GY0 = 440 - 262, SL = 92, GP = 16;
  const slotC = (i) => [GX0 + (i % 8) * (SL + GP) + SL / 2, GY0 + Math.floor(i / 8) * (SL + GP) + SL / 2];
  const ghostG = svg('g', {}); const dotG = svg('g', {});
  for (let i = 0; i < 40; i++) {
    const [cx, cy] = slotC(i);
    gs.appendChild(svg('rect', { x: cx - SL / 2, y: cy - SL / 2, width: SL, height: SL, rx: 18, fill: 'rgba(244,241,234,.07)', stroke: 'rgba(244,241,234,.22)', 'stroke-width': 3 }));
  }
  gs.append(ghostG, dotG);
  const FIRST = [2, 9, 15, 26, 33], MORE = [6, 12, 20, 23, 30, 37];
  const dots = {};
  for (let i = 0; i < 40; i++) {
    const [cx, cy] = slotC(i);
    if (FIRST.includes(i) || MORE.includes(i)) { const d = svg('circle', { cx, cy, r: 0, fill: C.sun }); dotG.appendChild(d); dots[i] = d; }
    if (!FIRST.includes(i)) ghostG.appendChild(svg('circle', { cx, cy, r: 24, fill: 'rgba(244,241,234,.16)' }));
  }
  gsap.set(ghostG, { opacity: 0 });
  gsap.set(gridBox, { autoAlpha: 0 });
  tl.fromTo(gridBox, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power3.out', immediateRender: false }, cue('b3') - 0.1);
  ctx.sfx('swish', cue('b3') - 0.1, { gain: 0.4 });
  FIRST.forEach((i, k) => { tl.to(dots[i], { attr: { r: 28 }, duration: 0.3, ease: 'back.out(2.2)' }, cue('b3:handful') - 0.1 + k * 0.13); ctx.sfx('pop', cue('b3:handful') - 0.1 + k * 0.13, { gain: 0.3, pitch: k }); });
  lobe.lookTo(tl, cue('b3:only'), -0.9, -0.2);
  // "good company": a few pawns beside Lobe
  const pals = [1430, 1560, 1690].map((x) => figure(world, { x, y: 860, size: 110, color: C.paper }));
  pals.forEach((p, k) => fx.in(tl, p, cue('b3:good') - 0.1 + k * 0.1));
  lobe.lookTo(tl, cue('b3:company'), 0, 0.6); lobe.blink(tl, cue('b3:company') + 0.4);
  const kHard = keyPhrase(world, 'Recall is *hard*', { x: 820, y: 880, size: 96 });
  fx.in(tl, kHard, cue('b3:hard') - 0.15); ctx.sfx('thud', cue('b3:hard'), { gain: 0.35 });
  lobe.lookTo(tl, cue('b3:Pulling'), -0.8, 0.1);
  FIRST.forEach((i, k) => tl.to(dots[i], { attr: { r: 34 }, duration: 0.14, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('b3:part') - 0.1 + k * 0.06));
  for (const p of pals) fx.out(tl, p, cue('b4') - 0.25);
  fx.out(tl, kHard, cue('b4') - 0.2);
  // b4: the rest is still there (ghost dots)
  lobe.surprise(tl, cue('b4:brain'), 0.6);
  tl.to(ghostG, { opacity: 1, duration: 0.5, ease: 'power2.out' }, cue('b4:lose') - 0.1);
  ctx.sfx('shimmer', cue('b4:lose'), { gain: 0.35 });
  const kLost = keyPhrase(world, 'Not *lost*', { x: 820, y: 880, size: 96 });
  fx.in(tl, kLost, cue('b4:rest') - 0.15);
  tl.to(gridBox, { autoAlpha: 0, y: -20, duration: 0.25, ease: 'power2.in' }, cue('b4:Let') - 0.15);
  fx.out(tl, kLost, cue('b4:Let') - 0.15);
  // the hint stack with a key
  const stack = el('div', 'layer'); world.appendChild(stack);
  [[-9, -40], [5, 34], [-2, 0]].forEach(([r, dx]) => card(stack, { x: 860 + dx, y: 500, w: 560, h: 380, fill: C.ink3, radius: 28, rim: 'rgba(120,140,255,.35)', rotate: r }));
  const ks = svgLayer(stack); keyIcon(ks, 880, 500, 1.6);
  gsap.set(stack, { autoAlpha: 0, transformOrigin: '860px 500px' });
  tl.fromTo(stack, { autoAlpha: 0, scale: 0.7, y: 30 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, cue('b4:give') - 0.15);
  ctx.sfx('swish', cue('b4:give') - 0.15, { gain: 0.45 });
  tl.to(lobe, { x: 1700, y: 800, scale: 0.72, duration: 0.6, ease: 'power3.inOut' }, cue('b4:Let') - 0.1);
  lobe.lookTo(tl, cue('b4:give'), -0.9, -0.5);
  tl.to(stack, { autoAlpha: 0, scale: 0.9, duration: 0.25, ease: 'power2.in' }, cue('c1') - 0.3);

  // ------------------------------------------------------------ c1-c8: the hint cards
  const HINTS = ['Kitchen', 'Wheels', 'Animals', 'Things you eat', 'Music', 'Things you wear', 'Outdoors', 'Around the house'];
  const hintCards = HINTS.map((w, k) => {
    const id = `c${k + 1}`;
    const c = card(world, { x: 860, y: 520, w: 1160, h: 400, fill: C.paper, radius: 28, rotate: k % 2 ? 1.5 : -1.5 });
    c.append(
      el('div', 't-display abs', { left: 0, top: '128px', width: '1160px', textAlign: 'center', fontSize: (w.length > 12 ? 124 : 140) + 'px', color: INKT, whiteSpace: 'nowrap' }, w),
      el('div', 'abs', { left: '510px', top: '296px', width: '140px', height: '14px', borderRadius: '7px', background: C.sun }),
      el('div', 'abs', { left: '40px', top: '40px', width: '26px', height: '26px', borderRadius: '13px', background: 'rgba(28,156,196,.35)' }),
      el('div', 'abs', { left: '1094px', top: '334px', width: '26px', height: '26px', borderRadius: '13px', background: 'rgba(28,156,196,.35)' }),
    );
    const n = label(world, `HINT ${k + 1} / 8`, { x: 860, y: 222, size: 48, color: C.cyan, cls: 't-mono' });
    const a = cue(id) - 0.18;
    const r0 = k % 2 ? 1.5 : -1.5;
    gsap.set(c, { autoAlpha: 0 });
    tl.fromTo(c, { autoAlpha: 0, x: 860 + 260, rotation: r0 + 6 }, { autoAlpha: 1, x: 860, rotation: r0, duration: 0.4, ease: 'back.out(1.4)', immediateRender: false }, a);
    gsap.set(n, { autoAlpha: 0 }); tl.to(n, { autoAlpha: 1, duration: 0.15, ease: 'none' }, a + 0.05);
    ctx.sfx('swish', a, { gain: 0.4, pitch: k % 3 });
    const outAt = k < 7 ? cue(`c${k + 2}`) - 0.45 : cue('c9') - 0.3;
    tl.to(c, { autoAlpha: 0, x: 860 - 260, rotation: r0 - 6, duration: 0.25, ease: 'power2.in' }, outAt);
    tl.to(n, { autoAlpha: 0, duration: 0.12, ease: 'none' }, outAt + 0.1);
    lobe.lookTo(tl, a + 0.1, -0.9, -0.6, 0.2);
    lobe.blink(tl, cue(id) + 1.4);
    return c;
  });

  // ------------------------------------------------------------ c9: word chips
  const chip = (w, x) => {
    const n = el('div', 't-display', { fontSize: '96px', color: C.paper, background: C.ink3, border: `6px solid ${C.cyan}`, borderRadius: '28px', padding: '18px 44px 8px', whiteSpace: 'nowrap', boxShadow: '0 24px 40px rgba(2,4,14,.45)' }, w + '?');
    world.appendChild(n); gsap.set(n, { x, y: 480, xPercent: -50, yPercent: -50 }); n.classList.add('abs'); return n;
  };
  const chips = [['Frog', 'c9:frog', 500], ['Drum', 'c9:drum', 900], ['Kite', 'c9:kite', 1300]].map(([w, c, x], k) => {
    const n = chip(w, x); fx.in(tl, n, cue(c) - 0.15); ctx.sfx('pop', cue(c) - 0.1, { gain: 0.4, pitch: 2 + k * 2 }); return n;
  });
  const kMore = keyPhrase(world, 'More *come* *back*', { x: 900, y: 760, size: 92 });
  fx.in(tl, kMore, cue('c9:more') - 0.15);
  lobe.lookTo(tl, cue('c9'), -0.7, -0.4); lobe.surprise(tl, cue('c9:frog'), 0.4);
  for (const n of [...chips, kMore]) fx.out(tl, n, cue('c10') - 0.25);

  // ------------------------------------------------------------ c10: grid again, more dots, a sun "+"
  tl.set(gridBox, { x: 140, y: 0, autoAlpha: 0 }, cue('c10') - 0.3);
  tl.to(gridBox, { autoAlpha: 1, duration: 0.35, ease: 'none' }, cue('c10') - 0.2);
  const plus = el('div', 'abs', { width: '150px', height: '150px', borderRadius: '75px', background: C.sun, boxShadow: '0 16px 30px rgba(2,4,14,.45)' });
  plus.append(el('div', 'abs', { left: '33px', top: '63px', width: '84px', height: '24px', borderRadius: '12px', background: INKT }), el('div', 'abs', { left: '63px', top: '33px', width: '24px', height: '84px', borderRadius: '12px', background: INKT }));
  world.appendChild(plus); gsap.set(plus, { x: 1500, y: 190, xPercent: -50, yPercent: -50 });
  fx.in(tl, plus, cue('c10:hint') - 0.15); ctx.sfx('ding', cue('c10:hint'), { gain: 0.4 });
  const t0m = cue('c10:brings'), t1m = cue('c10:gone');
  MORE.forEach((i, k) => { const at = t0m + (t1m - t0m) * (k / (MORE.length - 1)) - 0.1; tl.to(dots[i], { attr: { r: 28 }, duration: 0.3, ease: 'back.out(2.2)' }, at); ctx.sfx('pop', at, { gain: 0.3, pitch: 3 + k }); });
  lobe.lookTo(tl, cue('c10'), -0.9, -0.5); lobe.blink(tl, cue('c10:people'));
  fx.out(tl, gridBox, cue('c11') - 0.3, { y: -20 }); fx.out(tl, plus, cue('c11') - 0.3);
  fx.out(tl, lobe, cue('c11') - 0.3);

  // ------------------------------------------------------------ c11: the classic study
  const study = el('div', 'layer'); world.appendChild(study);
  const ss = svgLayer(study);
  // speaker
  const spk = svg('g', { transform: 'translate(580 210)' });
  spk.append(svg('rect', { x: -60, y: -26, width: 36, height: 52, rx: 8, fill: C.cyan }), svg('path', { d: 'M-28 -24 L18 -60 L18 60 L-28 24 Z', fill: C.cyan }), svg('path', { d: 'M6 -48 L18 -60 L18 60 L6 48 Z', fill: '#1C9CC4' }));
  const waves = [0, 1, 2].map((k) => { const p = svg('path', { d: `M${44 + k * 30} -${30 + k * 16} Q${66 + k * 36} 0 ${44 + k * 30} ${30 + k * 16}`, fill: 'none', stroke: C.cyan, 'stroke-width': 9, 'stroke-linecap': 'round', opacity: 0.25 }); spk.appendChild(p); return p; });
  ss.appendChild(spk); gsap.set(spk, { opacity: 0 });
  tl.fromTo(spk, { opacity: 0, scale: 0.6, svgOrigin: '580 210' }, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(2)', immediateRender: false }, cue('c11:study') - 0.2);
  ['c11:heard', 'c11:words', 'c11:categories', 'c11:animals', 'c11:weapons'].forEach((w) => waves.forEach((p, k) => tl.fromTo(p, { opacity: 1 }, { opacity: 0.25, duration: 0.5, ease: 'power2.out', immediateRender: false }, cue(w) + k * 0.08)));
  // the class
  const pawns = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) pawns.push(figure(study, { x: 300 + c * 80 + (r % 2) * 40, y: 420 + r * 100, size: 78, color: C.paper }));
  pawns.forEach((p, k) => fx.in(tl, p, cue('c11:hundreds') - 0.25 + k * 0.025, { dur: 0.3 }));
  ctx.sfx('rise', cue('c11:hundreds') - 0.2, { gain: 0.3 });
  // the list card with category headers
  const lc = card(study, { x: 1340, y: 520, w: 560, h: 640, fill: C.paper, radius: 28, rotate: 2 });
  const lcs = svgLayer(lc, { w: 560, h: 640 });
  const hdrA = el('div', 't-display abs', { left: '56px', top: '52px', fontSize: '64px', color: '#1C9CC4' }, 'Animals');
  const hdrW = el('div', 't-display abs', { left: '56px', top: '338px', fontSize: '64px', color: '#1C9CC4' }, 'Weapons');
  lc.append(hdrA, hdrW);
  const sqA = [[150, 230], [210, 170], [270, 250]], sqW = [[436, 210], [496, 260], [556, 180]];
  for (const [y, w] of [...sqA, ...sqW]) lcs.appendChild(svg('path', { d: `M60 ${y - 14} C${60 + w * 0.25} ${y - 28} ${60 + w * 0.45} ${y + 4} ${60 + w * 0.7} ${y - 16} S${60 + w * 0.9} ${y - 4} ${60 + w} ${y - 14}`, fill: 'none', stroke: '#6F6A60', 'stroke-width': 7, 'stroke-linecap': 'round' }));
  fx.in(tl, lc, cue('c11:lists') - 0.15); ctx.sfx('swish', cue('c11:lists') - 0.15, { gain: 0.4 });
  tl.fromTo(hdrA, { scale: 1 }, { scale: 1.12, duration: 0.16, yoyo: true, repeat: 1, ease: 'power2.out', immediateRender: false }, cue('c11:animals') - 0.05);
  tl.fromTo(hdrW, { scale: 1 }, { scale: 1.12, duration: 0.16, yoyo: true, repeat: 1, ease: 'power2.out', immediateRender: false }, cue('c11:weapons') - 0.05);
  gsap.set([hdrA, hdrW], { transformOrigin: '0% 50%' });
  tl.to(study, { autoAlpha: 0, y: -20, duration: 0.25, ease: 'power2.in' }, cue('c11:Asked') - 0.3);
  // the bars
  const bars = el('div', 'layer'); world.appendChild(bars);
  const BASE = 780, H1 = 220, H2 = 410;
  bars.appendChild(el('div', 'abs', { left: '520px', top: BASE + 'px', width: '880px', height: '6px', borderRadius: '3px', background: 'rgba(244,241,234,.35)' }));
  const bar1 = el('div', 'abs', { left: '640px', top: BASE - H1 + 'px', width: '220px', height: H1 + 'px', borderRadius: '20px 20px 0 0', background: C.paper });
  const bar2 = el('div', 'abs', { left: '1060px', top: BASE - H2 + 'px', width: '220px', height: H2 + 'px', borderRadius: '20px 20px 0 0', background: C.sun });
  const ghost = el('div', 'abs', { left: '1046px', top: BASE - 2 * H1 + 'px', width: '248px', height: 2 * H1 + 'px', borderRadius: '24px 24px 0 0', border: '5px dashed rgba(244,241,234,.6)', boxSizing: 'border-box' });
  const mid = el('div', 'abs', { left: '1046px', top: BASE - H1 - 2 + 'px', width: '248px', height: '0', borderTop: '5px dashed rgba(244,241,234,.6)' });
  bars.append(bar1, bar2, ghost, mid);
  gsap.set([bar1, bar2], { scaleY: 0, transformOrigin: '50% 100%' }); gsap.set([ghost, mid], { autoAlpha: 0 });
  const lNo = label(bars, 'NO HINTS', { x: 750, y: 836, size: 52, color: C.paper });
  const lWi = label(bars, 'WITH HINTS', { x: 1170, y: 836, size: 52, color: C.sun });
  gsap.set(bars, { autoAlpha: 0 });
  tl.to(bars, { autoAlpha: 1, duration: 0.3, ease: 'none' }, cue('c11:Asked') - 0.05);
  fx.in(tl, lNo, cue('c11:recall') - 0.1);
  tl.to(bar1, { scaleY: 1, duration: 1.3, ease: 'power3.out' }, cue('c11:freely') - 0.1); ctx.sfx('rise', cue('c11:freely') - 0.1, { gain: 0.3 });
  fx.in(tl, lWi, cue('c11:given') - 0.1);
  tl.to(bar2, { scaleY: 1, duration: 0.9, ease: 'power3.out' }, cue('c11:remembered') - 0.1); ctx.sfx('rise', cue('c11:remembered') - 0.1, { gain: 0.4, pitch: 3 });
  tl.to([ghost, mid], { autoAlpha: 1, duration: 0.3, ease: 'none' }, cue('c11:twice') - 0.2); ctx.sfx('ding', cue('c11:twice'), { gain: 0.4 });
  tl.to(bar2, { scaleX: 1.06, duration: 0.16, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('c11:twice') - 0.05);
  tl.to(bars, { autoAlpha: 0, y: -20, duration: 0.25, ease: 'power2.in' }, cue('c12') - 0.3);

  // ------------------------------------------------------------ c12: available vs accessible
  const av = el('div', 'layer'); world.appendChild(av);
  const avs = svgLayer(av);
  // left: the full box (sun)
  const boxL = svg('g', {});
  boxL.append(svg('rect', { x: 400, y: 250, width: 440, height: 360, rx: 30, fill: C.ink3, stroke: C.sun, 'stroke-width': 10 }));
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) boxL.appendChild(svg('circle', { cx: 466 + c * 77, cy: 310 + r * 80, r: 24, fill: C.sun }));
  avs.appendChild(boxL);
  // right: a closed box with a narrow door, one dot at the door
  const boxR = svg('g', {});
  const bumpDot = svg('circle', { cx: 1310, cy: 470, r: 24, fill: C.sun });
  boxR.append(
    svg('rect', { x: 1080, y: 250, width: 440, height: 360, rx: 30, fill: C.ink2, stroke: C.paper, 'stroke-width': 8 }),
    svg('rect', { x: 1360, y: 400, width: 62, height: 210, rx: 6, fill: '#090D20' }),
    svg('rect', { x: 1360, y: 400, width: 10, height: 210, fill: C.sun, opacity: 0.85 }),
    bumpDot,
    svg('rect', { x: 1370, y: 400, width: 52, height: 210, rx: 6, fill: C.cyan }),
    svg('rect', { x: 1406, y: 400, width: 16, height: 210, rx: 6, fill: '#1C9CC4' }),
    svg('circle', { cx: 1384, cy: 510, r: 7, fill: '#0A0F24' }),
  );
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) if (!(r === 2 && c === 2)) boxR.insertBefore(svg('circle', { cx: 1150 + c * 66, cy: 310 + r * 80, r: 22, fill: 'rgba(255,210,63,.22)' }), bumpDot);
  avs.appendChild(boxR);
  const bumpT0 = cue('c12:They');
  ctx.onFrame((t) => { const k = Math.max(0, t - bumpT0); const ph = (k * 1.1) % 1; const push = ph < 0.25 ? Math.sin(ph / 0.25 * Math.PI) : 0; bumpDot.setAttribute('cx', (1306 + push * 14).toFixed(1)); });
  gsap.set([boxL, boxR], { opacity: 0 });
  tl.fromTo(boxL, { opacity: 0, scale: 0.7, svgOrigin: '620 430' }, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, cue('c12:words') - 0.15);
  ctx.sfx('pop', cue('c12:words') - 0.1, { gain: 0.4 });
  const kAll = keyPhrase(world, 'In there *all* *along*', { x: 960, y: 880, size: 96 });
  fx.in(tl, kAll, cue('c12:there') - 0.15);
  tl.fromTo(boxR, { opacity: 0, scale: 0.7, svgOrigin: '1300 430' }, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, cue('c12:They') - 0.15);
  ctx.sfx('pop', cue('c12:They') - 0.1, { gain: 0.4, pitch: -2 });
  const lAv = label(av, 'AVAILABLE', { x: 620, y: 690, size: 64, color: C.sun, cls: 't-display' });
  const lAc = label(av, 'ACCESSIBLE', { x: 1300, y: 690, size: 64, color: C.cyan, cls: 't-display' });
  fx.in(tl, lAv, cue('c12:available') - 0.15); fx.in(tl, lAc, cue('c12:accessible') - 0.15);
  ctx.sfx('tick', cue('c12:available') - 0.1, { gain: 0.4 }); ctx.sfx('tick', cue('c12:accessible') - 0.1, { gain: 0.4, pitch: 3 });
  tl.to(av, { autoAlpha: 0, y: -20, duration: 0.25, ease: 'power2.in' }, cue('c13') - 0.3); fx.out(tl, kAll, cue('c13') - 0.3);

  // ------------------------------------------------------------ c13: Lobe with a pen
  const lobe2 = Lobe(world, { x: 860, y: 500, size: 330 }); lobe2.idle(ctx, { phase: 1 }); lobe2.look(0, 0);
  fx.in(tl, lobe2, cue('c13:Keep') - 0.15, { dur: 0.45 }); lobe2.blink(tl, cue('c13:mind'));
  const pen2 = pen(world, { x: 1240, y: 520, rot: -50 });
  fx.in(tl, pen2, cue('c13:draw') - 0.2); ctx.sfx('pop', cue('c13:draw') - 0.15, { gain: 0.4 });
  lobe2.lookTo(tl, cue('c13:draw') - 0.1, 0.9, 0.1); lobe2.surprise(tl, cue('c13:thousands'), 0.5);
  const kNext = keyPhrase(world, 'Next: *draw*', { x: 960, y: 880, size: 92 });
  fx.in(tl, kNext, cue('c13:next') - 0.1);
}
