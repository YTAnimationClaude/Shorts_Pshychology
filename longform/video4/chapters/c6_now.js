// Chapter 6: the ending. n1 four recap tiles light up as named; n2 three streams of signals leave together and arrive
// at Lobe at different times; n3 "predicts / waits / edits" light in turn; n4 "Now = a best guess"; n5 a strip of four
// frames whose seams close into one smooth picture; n6 the flash-lag ring again (no flashes) where c1's frame 0 had it,
// Lobe following the dot, "It's already moved on." Echoes c1's opening frame.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, headline, keyPhrase, card, Lobe, fx, svgLayer, canvas2d } from '/engine/js/kit.js';
import { FL, yellowAngle, onRing, drawRing, dot } from './lib/flashlag.js';

const TAU = Math.PI * 2;
const HOOK = { cx: 1240, cy: 520, s: 0.78 };      // same placement as c1 frame 0

// ---------------------------------------------------------------- tile icons (flat SVG, 340 x 340 card px)
function star(cx, cy, r, fill) {
  const p = []; for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5 - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; p.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`); }
  return svg('polygon', { points: p.join(' '), fill });
}
function iconRing() {
  const a = (40 * Math.PI) / 180, c = 170, R = 92, RF = 124;
  return [
    svg('circle', { cx: c, cy: c, r: R, fill: 'none', stroke: 'rgba(244,241,234,.16)', 'stroke-width': 4 }),
    svg('rect', { x: c - 14, y: c - 3, width: 28, height: 6, fill: C.paper }), svg('rect', { x: c - 3, y: c - 14, width: 6, height: 28, fill: C.paper }),
    svg('line', { x1: c + 20 * Math.sin(a), y1: c - 20 * Math.cos(a), x2: c + 150 * Math.sin(a), y2: c - 150 * Math.cos(a), stroke: C.sun, 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.7 }),
    svg('circle', { cx: c + R * Math.sin(a), cy: c - R * Math.cos(a), r: 18, fill: C.sun }),
    svg('circle', { cx: c + RF * Math.sin(a), cy: c - RF * Math.cos(a), r: 18, fill: C.cyan }),
  ];
}
function iconPhi() {
  return [
    svg('rect', { x: 156, y: 164, width: 28, height: 6, fill: C.paper }), svg('rect', { x: 167, y: 153, width: 6, height: 28, fill: C.paper }),
    svg('circle', { cx: 80, cy: 167, r: 30, fill: C.sun }), svg('circle', { cx: 260, cy: 167, r: 30, fill: C.cyan }),
    svg('path', { d: 'M92 108 C140 70 200 70 248 108', fill: 'none', stroke: C.paper, 'stroke-width': 7, 'stroke-linecap': 'round', opacity: 0.8 }),
    svg('path', { d: 'M232 92 L252 112 L226 118 Z', fill: C.paper, opacity: 0.8 }),
  ];
}
function iconJump(bar) {
  return [
    star(80, 140, 40, C.sun), star(260, 140, 40, C.sun),
    svg('path', { d: 'M100 92 C140 40 200 40 240 92', fill: 'none', stroke: C.paper, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-dasharray': '2 14', opacity: 0.85 }),
    svg('rect', { x: 70, y: 236, width: 200, height: 10, rx: 5, fill: 'rgba(244,241,234,.16)' }), bar,
  ];
}
function iconDial() {
  const c = 170, R = 110, out = [svg('circle', { cx: c, cy: c, r: R + 14, fill: C.ink2 })];
  for (let i = 0; i < 60; i += 5) { const a = (i / 60) * TAU, l = i % 15 === 0 ? 22 : 12; out.push(svg('line', { x1: c + R * Math.sin(a), y1: c - R * Math.cos(a), x2: c + (R - l) * Math.sin(a), y2: c - (R - l) * Math.cos(a), stroke: C.paper, 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.75 })); }
  const a = (17 / 60) * TAU; out.push(svg('circle', { cx: c + (R - 34) * Math.sin(a), cy: c - (R - 34) * Math.cos(a), r: 16, fill: C.sun }));
  return out;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), stim = ctx.layer('stim', 12), ui = ctx.layer('ui', 20);
  for (const l of [world, stim, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const N2 = cue('n2'), N3 = cue('n3'), N4 = cue('n4'), N5 = cue('n5'), N6 = cue('n6');

  // ------------------------------------------------------------ n1: four tiles, lit as named
  const four = keyPhrase(world, '*4* experiments', { x: 960, y: 190, size: 96 });
  fx.in(tl, four, cue('n1:Four') - 0.15); fx.out(tl, four, N2 - 0.3);
  const jumpBar = svg('rect', { x: 70, y: 236, width: 100, height: 10, rx: 5, fill: C.sun });
  const icons = [iconRing(), iconPhi(), iconJump(jumpBar), iconDial()];
  const lit = [cue('n1:flash') - 0.15, cue('n1:color') - 0.15, cue('n1:second') - 0.15, cue('n1:moment') - 0.15];
  const tiles = icons.map((parts, i) => {
    const c = card(world, { x: 960 + (i - 1.5) * 410, y: 560, w: 340, h: 340, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 34 });
    const s = svgLayer(c, { w: 340, h: 340 }); parts.forEach((p) => s.appendChild(p));
    c.hl = el('div', 'abs', { left: '-10px', top: '-10px', width: '360px', height: '360px', borderRadius: '42px', border: `8px solid ${C.sun}`, boxSizing: 'border-box', opacity: 0 }); c.appendChild(c.hl);
    fx.in(tl, c, cue('n1:experiments') - 0.25 + i * 0.1, { dur: 0.35 });
    ctx.sfx('pop', cue('n1:experiments') - 0.2 + i * 0.1, { pitch: i * 2, gain: 0.4 });
    gsap.set(c, { opacity: 0.55 });
    return c;
  });
  tiles.forEach((c, i) => {
    tl.to(c, { scale: 1.1, opacity: 1, duration: 0.3, ease: 'back.out(2)' }, lit[i]); tl.to(c.hl, { opacity: 1, duration: 0.2 }, lit[i]);
    if (i < 3) { tl.to(c, { scale: 1, opacity: 0.75, duration: 0.3 }, lit[i + 1] - 0.05); tl.to(c.hl, { opacity: 0, duration: 0.2 }, lit[i + 1] - 0.05); }
    ctx.sfx('tick', lit[i], { gain: 0.35, pitch: i });
  });
  tl.to(jumpBar, { attr: { width: 200 }, duration: 0.7, ease: 'power2.inOut' }, cue('n1:stretched') - 0.1);
  tiles.forEach((c, i) => fx.out(tl, c, N2 - 0.35 + i * 0.04));

  // ------------------------------------------------------------ n2: signals arrive late and not together
  const lobe = Lobe(world, { x: 1560, y: 540, size: 340 }); lobe.idle(ctx, { amp: 8 }); lobe.look(-0.9, 0);
  fx.in(tl, lobe, N2 - 0.1);
  const LANES = [{ y: 380, v: 980, c: C.sun }, { y: 540, v: 640, c: C.cyan }, { y: 700, v: 430, c: C.paper }];
  const X0 = 230, X1 = 1350, EVERY = 1.7;
  const lanes = svgLayer(world); world.insertBefore(lanes, lobe);
  LANES.forEach((L) => {
    lanes.appendChild(svg('line', { x1: X0, y1: L.y, x2: X1, y2: L.y, stroke: 'rgba(244,241,234,.14)', 'stroke-width': 6, 'stroke-linecap': 'round' }));
    lanes.appendChild(svg('circle', { cx: X0, cy: L.y, r: 26, fill: C.ink3, stroke: L.c, 'stroke-width': 6 }));
  });
  lanes.appendChild(svg('line', { x1: X0, y1: 300, x2: X0, y2: 780, stroke: C.paper, 'stroke-width': 4, 'stroke-dasharray': '10 12', opacity: 0.5 }));
  fx.fadeIn(tl, lanes, N2 - 0.1, 0.35); fx.fadeOut(tl, lanes, N3 - 0.35, 0.25);
  const pcv = canvas2d(world); world.insertBefore(pcv.cv, lobe);
  const tP0 = cue('n2:share') - 0.2, tPend = N3 - 0.35;
  ctx.onFrame((t) => {
    const g = pcv.g; g.clearRect(0, 0, 1920, 1080);
    if (t < tP0 || t > tPend + 0.3) return;
    const fade = clamp((tPend + 0.3 - t) / 0.3);
    for (let k = 0; ; k++) {
      const e = tP0 + k * EVERY; if (e > t) break;
      LANES.forEach((L) => {
        const x = X0 + L.v * (t - e); if (x > X1 + 20) return;
        const a = clamp((X1 + 20 - x) / 80) * fade;
        g.globalAlpha = 0.25 * a; g.fillStyle = L.c; g.beginPath(); g.ellipse(x - 34, L.y, 40, 9, 0, 0, TAU); g.fill();
        g.globalAlpha = a; g.beginPath(); g.arc(x, L.y, 17, 0, TAU); g.fill();
      });
    }
    g.globalAlpha = 1;
  });
  const live = keyPhrase(world, 'Never *live*', { x: 790, y: 880, size: 92 });
  fx.in(tl, live, cue('n2:never') - 0.15); fx.out(tl, live, cue('n2:Its') - 0.2);
  const same = keyPhrase(world, 'Not at the *same* *time*', { x: 790, y: 880, size: 92 });
  fx.in(tl, same, cue('n2:late') - 0.1); fx.out(tl, same, N3 - 0.35);
  lobe.blink(tl, cue('n2:brain')); lobe.squint(tl, cue('n2:late'), 0.6, 0.3);

  // ------------------------------------------------------------ n3: predicts / waits / edits
  tl.to(lobe, { x: 1500, duration: 0.5, ease: 'power3.inOut' }, N3 - 0.3);
  const words = [['Predicts', 330], ['Waits', 540], ['Edits', 750]].map(([w, y]) => {
    const n = headline(world, w, { x: 760, y, size: 170, width: 1100, color: C.mute });
    fx.in(tl, n, N3 - 0.15 + (y - 330) / 2100, { dur: 0.35 }); fx.out(tl, n, N4 - 0.3); return n;
  });
  [['n3:predicts', -0.35], ['n3:waits', 0], ['n3:edits', 0.35]].forEach(([c, dy], i) => {
    tl.to(words[i], { color: C.sun, scale: 1.08, duration: 0.25, ease: 'back.out(2)' }, cue(c) - 0.12);
    if (i < 2) tl.to(words[i], { color: C.paper, scale: 1, duration: 0.25 }, cue(['n3:waits', 'n3:edits'][i]) - 0.15);
    lobe.lookTo(tl, cue(c) - 0.1, -0.9, dy * 2);
    ctx.sfx('pop', cue(c) - 0.1, { pitch: i * 2, gain: 0.45 });
  });
  tl.to(words, { color: C.sun, scale: 1, duration: 0.3 }, cue('n3:lines') - 0.1);
  lobe.lookTo(tl, cue('n3:lines'), 0, 0);

  // ------------------------------------------------------------ n4: now = a best guess
  tl.to(lobe, { x: 1640, y: 760, scale: 0.65, duration: 0.6, ease: 'power3.inOut' }, N4 - 0.35);
  const guess = headline(world, 'Now =\na *best* *guess*', { x: 820, y: 440, size: 190, width: 1300 });
  fx.words(tl, guess, cue('n4:now') - 0.2, { stagger: 0.1 }); fx.out(tl, guess, N5 - 0.3);
  lobe.lookTo(tl, cue('n4:best') - 0.1, -0.9, -0.5); lobe.squint(tl, cue('n4:guess'), 0.7, 0.3);
  const passed = keyPhrase(world, 'Already *passed*', { x: 820, y: 820, size: 92 });
  fx.in(tl, passed, cue('n4:already') - 0.15); fx.out(tl, passed, N5 - 0.3);
  ctx.sfx('ding', cue('n4:best') - 0.05, { gain: 0.4 });
  fx.out(tl, lobe, N5 - 0.3);

  // ------------------------------------------------------------ n5: seams hidden
  const TW = 340, TH = 300, GAP = 70, SY = 500;
  const wave = (x) => TH / 2 + 80 * Math.sin((x / (TW * 4)) * TAU * 1.5 + 0.6);
  const strip = [0, 1, 2, 3].map((i) => {
    const radius = i === 0 ? '34px 0 0 34px' : i === 3 ? '0 34px 34px 0' : '0';
    const n = el('div', 'abs', { width: TW + 'px', height: TH + 'px', background: C.ink3, borderRadius: radius, boxShadow: '0 30px 50px rgba(2,4,14,.45)', overflow: 'hidden' });
    const s = svgLayer(n, { w: TW, h: TH });
    let d = ''; for (let x = 0; x <= TW; x += 10) d += (x ? 'L' : 'M') + x + ' ' + wave(i * TW + x).toFixed(1) + ' ';
    s.appendChild(svg('path', { d, fill: 'none', stroke: C.sun, 'stroke-width': 12, 'stroke-linecap': 'butt' }));
    world.appendChild(n);
    gsap.set(n, { x: 960 - 2 * TW - 1.5 * GAP + i * (TW + GAP), y: SY - TH / 2 });
    fx.in(tl, n, N5 - 0.2 + i * 0.08, { dur: 0.35 }); fx.out(tl, n, N6 - 0.35);
    tl.to(n, { x: 960 - 2 * TW + i * TW, duration: 0.8, ease: 'power3.inOut' }, cue('n5:hiding') - 0.15);
    return n;
  });
  // stitches in the three gaps (coral), gone as the gaps close
  const stitches = svgLayer(world);
  for (let k = 0; k < 3; k++) {
    const gx = 960 - 2 * TW - 1.5 * GAP + (k + 1) * (TW + GAP) - GAP / 2;
    for (let j = 0; j < 4; j++) { const y = SY - 105 + j * 70; stitches.appendChild(svg('path', { d: `M${gx - 20} ${y - 14} L${gx + 20} ${y + 14} M${gx + 20} ${y - 14} L${gx - 20} ${y + 14}`, stroke: C.coral, 'stroke-width': 7, 'stroke-linecap': 'round' })); }
  }
  fx.fadeIn(tl, stitches, N5 + 0.1, 0.25); fx.fadeOut(tl, stitches, cue('n5:hiding') - 0.15, 0.3);
  ctx.sfx('whoosh', cue('n5:hiding') - 0.1, { gain: 0.4 });
  // after the seams close, one dot travels the now-continuous wave
  const rider = canvas2d(world); const tR = cue('n5:feels') - 0.3, tRend = N6 - 0.35;
  ctx.onFrame((t) => {
    rider.g.clearRect(0, 0, 1920, 1080);
    if (t < tR || t > tRend + 0.25) return;
    const p = clamp((t - tR) / (tRend - tR)), x = p * TW * 4;
    dot(rider.g, 960 - 2 * TW + x, SY - TH / 2 + wave(x), C.sun, 0.75, { alpha: clamp((tRend + 0.25 - t) / 0.25) });
  });
  const seams = keyPhrase(world, 'No *seams*', { x: 960, y: 840, size: 96 });
  fx.in(tl, seams, cue('n5:seams') - 0.1); fx.out(tl, seams, N6 - 0.35);

  // ------------------------------------------------------------ n6: the ring again (as c1 frame 0), no flashes
  const ring = canvas2d(stim); const tRing = N6 - 0.3;
  ctx.onFrame((t) => {
    ring.g.clearRect(0, 0, 1920, 1080);
    if (t < tRing) return;
    drawRing(ring.g, { ...HOOK, ang: yellowAngle(t - tRing), alpha: clamp((t - tRing) / 0.4) });
  });
  const lobe2 = Lobe(world, { x: 1700, y: 800, size: 230 }); lobe2.idle(ctx, { amp: 6 });
  fx.in(tl, lobe2, N6 - 0.1);
  ctx.onFrame((t) => {
    if (t < tRing) return;
    const [x, y] = onRing(yellowAngle(t - tRing), FL.R * HOOK.s, HOOK.cx, HOOK.cy);
    const vx = x - 1700, vy = y - 770, n = Math.hypot(vx, vy) || 1;
    lobe2.look((vx / n) * 0.95, (vy / n) * 0.85);
  });
  lobe2.blink(tl, cue('n6:time') + 0.2);
  const one = headline(world, 'One more\n*time*', { x: 530, y: 520, size: 150, width: 840, align: 'left' });
  fx.words(tl, one, cue('n6:one') - 0.2, { stagger: 0.1 }); fx.out(tl, one, cue('n6:already') - 0.35);
  const moved = headline(world, "It's already\n*moved* *on*", { x: 530, y: 520, size: 150, width: 840, align: 'left' });
  fx.words(tl, moved, cue('n6:already') - 0.2, { stagger: 0.1 });
  ctx.sfx('swish', cue('n6:already') - 0.2, { gain: 0.35 });
}
