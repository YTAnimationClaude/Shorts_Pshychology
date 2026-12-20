// Chapter 4: test 4, the launching effect. launch1: no pause (a push); launch2: a 0.5 s pause (two movements).
// p3 two timelines; p4 pixels, Michotte, "< 1/10 SECOND"; p5 six-month-olds and the reversed push; p6 "a mind".
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, label, keyPhrase, tag, headline, Lobe, fx, svgLayer, canvas2d, card } from '/engine/js/kit.js';
import { sstep } from './lib/walker.js';

const MOVE = 0.75;       // each disc moves for 0.75 s at constant speed
// One launching event starting at t0: A slides in and stops at contact; after `delay` B slides off at the same speed.
// Geometry in a box: A from x0 to xc - 2r, B from xc to xc + dist. Returns [ax, bx].
export function launchPos(t, t0, delay, { x0 = 380, xc = 1020, r = 70, dist = 520 } = {}) {
  const ax = x0 + (xc - 2 * r - x0) * clamp((t - t0) / MOVE);
  const bx = xc + dist * clamp((t - t0 - MOVE - delay) / MOVE);
  return [ax, bx];
}
function disc(g, x, y, r, color, alpha = 1) {
  g.globalAlpha = alpha * 0.4; g.fillStyle = '#030510'; g.beginPath(); g.ellipse(x + 6, y + r + 10, r * 0.8, 10, 0, 0, Math.PI * 2); g.fill();
  g.globalAlpha = alpha; g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), stim = ctx.layer('stim', 20), lobeL = ctx.layer('lobe', 30), ui = ctx.layer('ui', 40);
  for (const l of [world, stim, lobeL, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const cv = canvas2d(stim);
  const Y = 600;
  const L1 = cue('launch1') - 0.1, L2 = cue('launch2') - 0.05;
  const BIG_OUT = cue('p3:yellow') - 0.3;            // the big stage stays through p3's first sentence
  // replay of the no-pause event during p2 ("It hits"), and a no-pause / pause pair during p4 ("Michotte")
  const RP = cue('p2:hits') - 0.75;
  const M1 = cue('p4:Michotte') - 0.5;
  ctx.onFrame((t) => {
    const g = cv.g; g.clearRect(0, 0, 1920, 1080);
    const a = sstep((t - (cue('p1') - 0.1)) / 0.3) * (1 - sstep((t - BIG_OUT) / 0.3));
    if (a > 0) {
      let ev = [L1, 0];
      if (t >= RP - 0.4 && t < L2 - 0.6) ev = [RP, 0];
      if (t >= L2 - 0.6) ev = [L2, 0.5];
      // reset to the start pose between events (A back at x0, B at xc) with a quick fade
      const [ax, bx] = launchPos(t, ev[0], ev[1]);
      const resetFade = (t > RP - 0.4 && t < RP) || (t > L2 - 0.6 && t < L2) ? sstep(Math.min(Math.abs(t - (ev[0] - 0.2)) / 0.2, 1)) : 1;
      disc(g, bx, Y, 70, C.paper, a * resetFade);
      disc(g, ax, Y, 70, C.sun, a * resetFade);
    }
  });
  const tg = tag(ui, 'TEST 4 / 6');
  fx.fadeIn(tl, tg, 0.1, 0.3); fx.fadeOut(tl, tg, BIG_OUT, 0.25);
  const watch = headline(ui, 'Watch the *yellow* one', { x: 960, y: 200, size: 96 });
  fx.in(tl, watch, cue('p1:Watch') - 0.15); fx.out(tl, watch, L1 - 0.1);
  const q1 = headline(ui, 'Did it *push*?', { x: 960, y: 200, size: 110 });
  fx.in(tl, q1, cue('p2:push') - 0.2); fx.out(tl, q1, cue('p2:Most') - 0.2);
  const yes = headline(ui, 'Most say *yes*', { x: 960, y: 200, size: 110 });
  fx.in(tl, yes, cue('p2:yes') - 0.15); fx.out(tl, yes, cue('p2:again') - 0.3);
  const ch = label(ui, 'ONE SMALL CHANGE', { x: 960, y: 200, size: 72, color: C.cyan, cls: 't-display' });
  fx.in(tl, ch, cue('p2:small') - 0.15); fx.out(tl, ch, L2 - 0.1);
  const q2 = headline(ui, 'Push, or *not*?', { x: 960, y: 200, size: 110 });
  fx.in(tl, q2, cue('p3:Push') - 0.15); fx.out(tl, q2, cue('p3:separate') - 0.25);
  const two = headline(ui, 'Two *separate* movements', { x: 960, y: 200, size: 100 });
  fx.in(tl, two, cue('p3:separate') - 0.15); fx.out(tl, two, BIG_OUT);
  ctx.sfx('thud', L1 + MOVE, { gain: 0.45 }); ctx.sfx('thud', RP + MOVE, { gain: 0.35 }); ctx.sfx('tick', L2 + MOVE, { gain: 0.3 }); ctx.sfx('tick', L2 + MOVE + 0.5, { gain: 0.3 });

  // ------------------------------------------------------------ p3: the two timelines
  const TLX = 520, TLW = 900;
  const tlNode = el('div', 'layer'); world.appendChild(tlNode);
  const s = svgLayer(tlNode);
  const row = (y, gap, col) => {
    const w = (TLW - gap) / 2;
    s.append(svg('rect', { x: TLX, y, width: w, height: 40, rx: 20, fill: C.sun }), svg('rect', { x: TLX + w + gap, y, width: w, height: 40, rx: 20, fill: C.paper }));
    if (gap > 0) s.append(svg('rect', { x: TLX + w + 8, y: y + 14, width: gap - 16, height: 12, rx: 6, fill: col }));
  };
  row(380, 0); row(660, 200, C.coral);
  const r1 = label(tlNode, 'NO PAUSE  →  A PUSH', { x: 970, y: 330, size: 56, color: C.paper, cls: 't-display' });
  const r2 = label(tlNode, 'PAUSE  →  TWO MOVES', { x: 970, y: 610, size: 56, color: C.paper, cls: 't-display' });
  const half = label(tlNode, '1/2 SECOND', { x: 970, y: 770, size: 56, color: C.coral, cls: 't-display' });
  gsap.set(tlNode, { autoAlpha: 0 }); tl.to(tlNode, { autoAlpha: 1, duration: 0.3 }, BIG_OUT + 0.15);
  gsap.set(half, { autoAlpha: 0 }); fx.in(tl, half, cue('p3:half') - 0.15);
  tl.to(tlNode, { autoAlpha: 0, duration: 0.3 }, cue('p4') - 0.3);
  const lw = label(ui, 'YELLOW', { x: 300, y: 400, size: 48, color: C.sun, cls: 't-display' }), lwh = label(ui, 'WHITE', { x: 1640, y: 400, size: 48, color: C.paper, cls: 't-display' });
  gsap.set([lw, lwh], { autoAlpha: 0 }); tl.to([lw, lwh], { autoAlpha: 1, duration: 0.3 }, BIG_OUT + 0.2); tl.to([lw, lwh], { autoAlpha: 0, duration: 0.3 }, cue('p4') - 0.3);

  // ------------------------------------------------------------ p4: pixels, seen directly, Michotte
  const pix = el('div', 'layer'); world.appendChild(pix);
  const ps = canvas2d(pix);
  { // a big pixelated disc pair: blocks of 40 px
    const g = ps.g, B = 40;
    for (let y = 360; y < 840; y += B) for (let x = 400; x < 1520; x += B) {
      const d1 = Math.hypot(x + B / 2 - 720, y + B / 2 - 600), d2 = Math.hypot(x + B / 2 - 1200, y + B / 2 - 600);
      if (d1 < 200) { g.fillStyle = C.sun; g.fillRect(x + 2, y + 2, B - 4, B - 4); }
      else if (d2 < 200) { g.fillStyle = C.paper; g.fillRect(x + 2, y + 2, B - 4, B - 4); }
    }
  }
  const lpx = label(pix, 'JUST PIXELS', { x: 960, y: 200, size: 96, color: C.paper, cls: 't-display' });
  gsap.set(pix, { autoAlpha: 0 }); tl.to(pix, { autoAlpha: 1, duration: 0.3 }, cue('p4:pixels') - 0.3); tl.to(pix, { autoAlpha: 0, duration: 0.3 }, cue('p4:sees') - 0.3);
  const nt = headline(ui, 'Nothing *touched*', { x: 960, y: 200, size: 100 });
  fx.in(tl, nt, cue('p4') - 0.1); fx.out(tl, nt, cue('p4:pixels') - 0.35);
  const seen = keyPhrase(ui, 'Seen, not *worked* *out*', { x: 960, y: 520, size: 110 });
  fx.in(tl, seen, cue('p4:sees') - 0.15); fx.out(tl, seen, M1 - 0.1);
  // color swatch on "color"
  const sw = el('div', 'abs', { left: '880px', top: '660px', width: '160px', height: '160px', borderRadius: '24px', background: C.cyan, boxShadow: '0 20px 40px rgba(2,4,14,.5)' });
  world.appendChild(sw); fx.in(tl, sw, cue('p4:color') - 0.15); fx.out(tl, sw, M1 - 0.1);
  // Michotte: name + small stage with a no-pause push, then the short pause
  const who = label(ui, 'ALBERT MICHOTTE', { x: 960, y: 170, size: 80, color: C.paper, cls: 't-display' });
  const when = label(ui, 'BELGIUM, 1940s', { x: 960, y: 260, size: 56, color: C.cyan });
  fx.in(tl, who, cue('p4:Albert') - 0.15); fx.in(tl, when, cue('p4:nineteen') - 0.1);
  fx.out(tl, who, cue('p4:studies') - 0.3); fx.out(tl, when, cue('p4:studies') - 0.3);
  const mini = canvas2d(stim);
  const W1 = cue('p4:weakened') - 0.85, MOUT = cue('p5') - 0.4;
  ctx.onFrame((t) => {
    const g = mini.g; g.clearRect(0, 0, 1920, 1080);
    const a = sstep((t - M1) / 0.3) * (1 - sstep((t - MOUT) / 0.3));
    if (a <= 0) return;
    const ev = t < W1 - 0.3 ? [M1 + 0.3, 0] : [W1, 0.09];
    const fade = t > W1 - 0.3 && t < W1 ? sstep(Math.abs(t - (W1 - 0.15)) / 0.15) : 1;
    const [ax, bx] = launchPos(t, ev[0], ev[1], { x0: 520, xc: 960, r: 50, dist: 380 });
    disc(g, bx, 620, 50, C.paper, a * fade); disc(g, ax, 620, 50, C.sun, a * fade);
  });
  const tenth = label(ui, 'PAUSE: < 1/10 SECOND', { x: 960, y: 200, size: 72, color: C.coral, cls: 't-display' });
  fx.in(tl, tenth, cue('p4:tenth') - 0.2); fx.out(tl, tenth, cue('p4:Later#2') - 0.3);
  const weak = label(ui, 'THE PUSH WEAKENS', { x: 960, y: 820, size: 60, color: C.paper, cls: 't-display' });
  fx.in(tl, weak, cue('p4:weakened') - 0.1); fx.out(tl, weak, cue('p4:Later#2') - 0.3);
  const dis = label(ui, 'EXACT LIMIT: DEBATED', { x: 960, y: 200, size: 72, color: C.cyan, cls: 't-display' });
  fx.in(tl, dis, cue('p4:disagree') - 0.15); fx.out(tl, dis, cue('p4:breaks') - 0.3);
  const brk = keyPhrase(ui, 'A long pause *breaks* it', { x: 960, y: 200, size: 96 });
  fx.in(tl, brk, cue('p4:long#2') - 0.15); fx.out(tl, brk, MOUT);
  ctx.sfx('thud', M1 + 0.3 + MOVE, { gain: 0.3 });

  // ------------------------------------------------------------ p5: babies
  const baby = el('div', 'layer'); world.appendChild(baby);
  const bs = svgLayer(baby);
  bs.append(svg('ellipse', { cx: 300, cy: 760, rx: 150, ry: 26, fill: 'rgba(3,5,16,.45)' }),
    svg('path', { d: 'M170 740 Q170 600 300 600 Q430 600 430 740 Z', fill: '#A3EFFF' }), svg('circle', { cx: 300, cy: 560, r: 74, fill: C.paper }),
    svg('path', { d: 'M226 560 Q236 478 300 478 Q364 478 374 560 Q340 520 300 522 Q260 520 226 560 Z', fill: '#A3EFFF' }));
  const bl = label(baby, '6 MONTHS OLD', { x: 300, y: 850, size: 60, color: C.cyan, cls: 't-display' });
  gsap.set(baby, { autoAlpha: 0 }); tl.to(baby, { autoAlpha: 1, duration: 0.35 }, cue('p5') - 0.2);
  gsap.set(bl, { autoAlpha: 0 }); fx.in(tl, bl, cue('p5:sixmontholds') - 0.1);
  const cA = card(world, { x: 900, y: 560, w: 520, h: 360, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 30 });
  const cB = card(world, { x: 1480, y: 560, w: 520, h: 360, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 30 });
  fx.in(tl, cA, cue('p5:push') - 0.2); fx.in(tl, cB, cue('p5:backwards') - 0.3);
  const lA = label(world, 'A PUSH', { x: 900, y: 320, size: 56, color: C.paper, cls: 't-display' });
  const lB = label(world, 'PLAYED BACKWARDS', { x: 1480, y: 320, size: 56, color: C.paper, cls: 't-display' });
  fx.in(tl, lA, cue('p5:push') - 0.1); fx.in(tl, lB, cue('p5:backwards') - 0.2);
  const bc = canvas2d(stim);
  const PA = cue('p5:push') - 0.1, PB = cue('p5:backwards') - 0.1, LG = cue('p5:longer') - 0.15, P5OUT = cue('p6') - 0.4;
  ctx.onFrame((t) => {
    const g = bc.g; g.clearRect(0, 0, 1920, 1080);
    const a = sstep((t - PA) / 0.3) * (1 - sstep((t - P5OUT) / 0.3));
    if (a > 0) { // loop every 2.6 s
      const k = ((t - PA) % 2.6 + 2.6) % 2.6;
      const [ax, bx] = launchPos(k, 0.3, 0, { x0: 720, xc: 920, r: 32, dist: 140 });
      disc(g, bx, 600, 32, C.paper, a); disc(g, ax, 600, 32, C.sun, a);
    }
    const b = sstep((t - PB) / 0.3) * (1 - sstep((t - P5OUT) / 0.3));
    if (b > 0) { // the same film reversed: white comes back, yellow leaves
      const k = ((t - PB) % 2.6 + 2.6) % 2.6, kr = 2.6 - k;
      const [ax, bx] = launchPos(kr, 0.3, 0, { x0: 1300, xc: 1500, r: 32, dist: 140 });
      disc(g, bx, 600, 32, C.paper, b); disc(g, ax, 600, 32, C.sun, b);
    }
    const gz = sstep((t - LG) / 0.4) * (1 - sstep((t - P5OUT) / 0.3));
    if (gz > 0) { g.globalAlpha = gz; g.strokeStyle = C.sun; g.lineWidth = 7; g.setLineDash([14, 14]); g.beginPath(); g.moveTo(400, 540); g.quadraticCurveTo(900, 300, 1220, 470); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }
  });
  const lLong = label(world, 'LOOKED LONGER', { x: 1480, y: 800, size: 56, color: C.sun, cls: 't-display' });
  fx.in(tl, lLong, LG + 0.1); ctx.sfx('ding', LG, { gain: 0.35 });
  const lSw = label(world, 'ROLES SWAPPED?', { x: 1480, y: 880, size: 48, color: C.mute, cls: 't-body' });
  fx.in(tl, lSw, cue('p5:swapped') - 0.15);
  const lLess = label(ui, 'WITH A PAUSE: LESS', { x: 960, y: 170, size: 64, color: C.cyan, cls: 't-display' });
  fx.in(tl, lLess, cue('p5:pause') - 0.15);
  [baby, cA, cB, lA, lB, lLong, lSw, lLess].forEach((n, i) => fx.out(tl, n, P5OUT + i * 0.02));

  // ------------------------------------------------------------ p6
  const k1 = keyPhrase(ui, 'Motion → *causes*', { x: 960, y: 420, size: 110 });
  fx.in(tl, k1, cue('p6:causes') - 0.15); fx.out(tl, k1, cue('p6:bigger') - 0.1);
  const k2 = keyPhrase(ui, 'Motion → a *mind*', { x: 960, y: 420, size: 130 });
  fx.in(tl, k2, cue('p6:mind') - 0.2);
  const lobe = Lobe(lobeL, { x: 960, y: 720, size: 230 }); lobe.idle(ctx); lobe.look(0, -0.6);
  fx.in(tl, lobe, cue('p6') - 0.1); lobe.surprise(tl, cue('p6:mind') - 0.05, 0.8);
  ctx.sfx('rise', cue('p6:bigger') - 0.3, { gain: 0.35 });
}
