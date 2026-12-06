// The first-night effect (Agnew, Webb & Williams 1966; Tamaki et al. 2016; Rattenborg et al. 2000). Format "why-you".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook     frame 0: "FIRST NIGHT IN A *HOTEL*", a hotel room: window with moon, bed, Lobe tucked in with
//             tired half-open eyes, a door with room number 214 and light under it.
//  2 creak    sound arcs ripple out of the door twice; Lobe's eyes snap open, it looks at the door.
//  3 home     the hotel door swaps for a small house; arcs ripple again but Lobe's eyes close, Z's drift up.
//  4 why      headline "SO WHY DOES THIS HAPPEN?" (captions off); Lobe wakes and looks up.
//  5 name     room out; three night tiles (1, 2, 3) with sleep lines: night 1 choppy coral, the others calm.
//  6 effect   headline "THE *FIRST NIGHT* EFFECT" (captions off); tile 1 pulses.
//  7 study    a top-down brain: LEFT and RIGHT halves, both sleeping (navy), a slow deep-sleep wave under each.
//  8 halves   the left half lights up sun-yellow, its wave goes small and quick: "LIGHTER" vs "DEEP".
//  9 sounds   a speaker pops in and sends arcs; the left half pulses with rings; a coral "!" on "faster".
// 10 second   kicker "NIGHT 2": the left half goes back to navy, both waves deep again.
// 11 animals  a bird and a dolphin, each with a small two-half brain above, one half lit; halves pulse on "half".
// 12 same     back to the hotel room: Lobe in bed, one eye shut, one eye open on the door, a soft glow on that side.
// 13 watch    headline "ONE HALF STAYS ON *NIGHT WATCH*" (captions off).
// 14 loop     the headline swaps back to frame 0's; both eyes half-open again; the last frame equals the first.
import { background, headline, label, kicker, fx, canvas, Lobe, place, rings, C, svg, clamp, lerp } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'WHY YOU SLEEP\n*BADLY* AWAY' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const BLUE = '#5468FF', NAVY = '#3A4680';
const BED = { x: 420, y: 930 }, BLANKET = { x: 455, y: 930 }, LB = { x: 270, y: 818 };
const DOOR = { x: 880, y: 780 }, WIN = { x: 200, y: 565 };
const LID0 = 0.5;                       // frame-0 eyelids: tired

function box(parent, w, h, x, y) {      // an SVG centred on (x, y) with its origin in the middle
  const s = svg('svg', { width: w, height: h, viewBox: `${-w / 2} ${-h / 2} ${w} ${h}` });
  s.style.overflow = 'visible';
  parent.appendChild(s); place(s, x, y);
  return s;
}

function keyed(keys, t) {               // piecewise-linear value from [[t, v], ...]
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1] = keys[i], [t0, v0] = keys[i - 1];
    if (t <= t1) return t1 === t0 ? v1 : lerp(v0, v1, (t - t0) / (t1 - t0));
  }
  return keys[keys.length - 1][1];
}

// expanding sound arcs from (cx, cy), opening to the left (dir -1) or right (dir 1), one burst per time in `times`
function soundArcs(ctx, root, cx, cy, dir, times, { color = C.paper, r0 = 30, r1 = 230, width = 9 } = {}) {
  const arcs = [];
  for (const t0 of times) for (let k = 0; k < 3; k++) {
    const p = svg('path', { d: '', fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round', opacity: 0 });
    root.appendChild(p); arcs.push({ p, t0: t0 + k * 0.16 });
  }
  ctx.onFrame((t) => {
    for (const a of arcs) {
      const u = (t - a.t0) / 0.75;
      if (u <= 0 || u >= 1) { a.p.setAttribute('opacity', 0); continue; }
      const r = lerp(r0, r1, u), sx = cx + dir * r * 0.5, dy = r * 0.8;
      a.p.setAttribute('d', `M${sx.toFixed(1)} ${(cy - dy).toFixed(1)} A${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${dir < 0 ? 0 : 1} ${sx.toFixed(1)} ${(cy + dy).toFixed(1)}`);
      a.p.setAttribute('opacity', (0.85 * (1 - u)).toFixed(3));
    }
  });
}

// a small top-down brain: two halves; returns { node, lit } where lit is the sun-coloured left-half overlay
function miniBrain(parent, x, y, s) {
  const b = box(parent, 200 * s, 220 * s, x, y);
  const half = (side, fill) => svg('path', { d: side < 0 ? 'M-7 -95 C-70 -95 -88 -40 -88 5 C-88 60 -60 95 -7 95 Z' : 'M7 -95 C70 -95 88 -40 88 5 C88 60 60 95 7 95 Z', fill, transform: `scale(${s})` });
  b.appendChild(half(-1, NAVY)); b.appendChild(half(1, NAVY));
  const lit = half(-1, C.sun); b.appendChild(lit);
  return { node: b, lit };
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: BLUE });
  const back = canvas(ctx.layer('back', 5));
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: the hotel room (frame 0)
  const floor = svg('rect', { x: 70, y: 1040, width: 940, height: 8, rx: 4, fill: C.line });
  back.appendChild(floor);
  const win = box(L, 230, 230, WIN.x, WIN.y);
  win.appendChild(svg('rect', { x: -100, y: -100, width: 200, height: 200, rx: 18, fill: C.ink2, stroke: C.ink3, 'stroke-width': 14 }));
  win.appendChild(svg('defs', {}, [svg('mask', { id: 'moonmask' }, [
    svg('rect', { x: -100, y: -100, width: 200, height: 200, fill: '#fff' }),
    svg('circle', { cx: 18, cy: -26, r: 38, fill: '#000' })])]));
  win.appendChild(svg('circle', { cx: -4, cy: -14, r: 44, fill: C.paper, opacity: 0.85, mask: 'url(#moonmask)' }));
  win.appendChild(svg('line', { x1: 0, y1: -93, x2: 0, y2: 93, stroke: C.ink3, 'stroke-width': 10 }));

  const glow = svg('circle', { cx: LB.x + 60, cy: LB.y - 10, r: 190, fill: 'url(#watchglow)', opacity: 0 });
  back.appendChild(svg('defs', {}, [svg('radialGradient', { id: 'watchglow' }, [
    svg('stop', { offset: '0%', 'stop-color': C.sun, 'stop-opacity': 0.42 }),
    svg('stop', { offset: '100%', 'stop-color': C.sun, 'stop-opacity': 0 })])]));
  back.appendChild(glow);

  const bed = box(L, 760, 400, BED.x, BED.y);
  bed.appendChild(svg('rect', { x: -352, y: -212, width: 44, height: 320, rx: 18, fill: C.ink3 }));         // headboard
  bed.appendChild(svg('rect', { x: 300, y: -100, width: 32, height: 208, rx: 14, fill: C.ink3 }));          // footboard
  bed.appendChild(svg('rect', { x: -326, y: 40, width: 22, height: 70, rx: 6, fill: C.ink3 }));              // legs
  bed.appendChild(svg('rect', { x: 274, y: 40, width: 22, height: 70, rx: 6, fill: C.ink3 }));
  bed.appendChild(svg('rect', { x: -334, y: -32, width: 650, height: 84, rx: 26, fill: NAVY }));            // mattress
  bed.appendChild(svg('ellipse', { cx: -200, cy: -48, rx: 112, ry: 42, fill: C.paper, opacity: 0.92 }));   // pillow

  const lobe = Lobe(L, { x: LB.x, y: LB.y, size: 210, shadow: false });
  lobe.idle(ctx, { amp: 4, speed: 1.2 });
  const [lidL, lidR] = lobe.querySelectorAll('rect');

  const blanket = box(L, 660, 240, BLANKET.x, BLANKET.y);
  blanket.appendChild(svg('path', { d: 'M-300 58 L-300 -36 C-250 -78 -140 -62 -70 -44 C40 -16 180 -44 296 -30 L296 58 Q296 74 280 74 L-284 74 Q-300 74 -300 58 Z', fill: BLUE }));
  blanket.appendChild(svg('path', { d: 'M-300 -6 C-220 -40 -120 -28 -70 -16 C40 10 180 -16 296 -2', fill: 'none', stroke: '#7385FF', 'stroke-width': 8, 'stroke-linecap': 'round' }));

  const door = box(L, 200, 420, DOOR.x, DOOR.y);
  door.appendChild(svg('rect', { x: -92, y: -200, width: 184, height: 400, rx: 12, fill: C.ink3, stroke: C.line, 'stroke-width': 8 }));
  door.appendChild(svg('rect', { x: -60, y: -150, width: 120, height: 120, rx: 10, fill: 'none', stroke: C.line, 'stroke-width': 6 }));
  door.appendChild(svg('rect', { x: -60, y: 10, width: 120, height: 140, rx: 10, fill: 'none', stroke: C.line, 'stroke-width': 6 }));
  door.appendChild(svg('circle', { cx: -62, cy: -6, r: 11, fill: C.sun }));
  door.appendChild(svg('rect', { x: -86, y: 198, width: 172, height: 8, rx: 4, fill: C.sun, opacity: 0.8 }));   // light under the door
  const plate = label(L, '214', { x: DOOR.x, y: DOOR.y - 90, size: 46, color: C.sun, cls: 't-display' });

  const h1 = headline(L, 'FIRST NIGHT\nIN A *HOTEL*', { y: 330, size: 100 });

  // ---------------------------------------------------------- phase 2: every creak
  const tC1 = cue('creak:creak') - 0.1, tC2 = cue('creak:wakes') - 0.1;
  fx.out(tl, h1, cue('creak') - 0.15);
  soundArcs(ctx, over, DOOR.x - 100, DOOR.y - 20, -1, [tC1, tC2]);
  ctx.sfx('brake', tC1, { gain: 0.35, pitch: -7, pan: 0.5 });
  ctx.sfx('brake', tC2, { gain: 0.3, pitch: -5, pan: 0.5 });
  lobe.lookTo(tl, tC1 + 0.05, 1, -0.2, 0.2);
  lobe.surprise(tl, tC2 + 0.05, 0.9);
  ctx.sfx('pop', tC2 + 0.05, { gain: 0.5 });
  tl.to(lobe, { y: LB.y - 40, duration: 0.14, ease: 'expo.out' }, tC2 + 0.05);
  tl.to(lobe, { y: LB.y, duration: 0.35, ease: 'bounce.out' }, tC2 + 0.22);

  // ---------------------------------------------------------- phase 3: at home you'd sleep through it
  const tH = cue('home');
  for (const n of [door, plate]) fx.out(tl, n, tH - 0.2);
  ctx.sfx('swish', tH - 0.18, { gain: 0.5 });
  const house = box(L, 260, 260, DOOR.x, DOOR.y + 60);
  house.appendChild(svg('path', { d: 'M-110 -10 L0 -112 L110 -10 Z', fill: C.coral }));
  house.appendChild(svg('rect', { x: -88, y: -14, width: 176, height: 140, rx: 10, fill: C.ink3, stroke: C.line, 'stroke-width': 6 }));
  house.appendChild(svg('rect', { x: -60, y: 14, width: 48, height: 48, rx: 6, fill: C.sun, opacity: 0.85 }));
  house.appendChild(svg('rect', { x: 18, y: 30, width: 44, height: 96, rx: 6, fill: C.line }));
  fx.in(tl, house, tH - 0.05);
  const tHz = cue('home:sleep') - 0.1;
  soundArcs(ctx, over, DOOR.x - 120, DOOR.y + 40, -1, [tHz], { r1: 200 });
  ctx.sfx('brake', tHz, { gain: 0.25, pitch: -7, pan: 0.5 });
  lobe.lookTo(tl, tH, 0, 0.3, 0.4);

  // Z's while asleep at home
  const zs = [0, 1, 2].map((i) => label(L, 'Z', { x: 0, y: 0, size: 54 + i * 10, color: C.mute, cls: 't-display' }));
  const zVis = [[0, 0], [cue('home:sleep'), 0], [cue('home:sleep') + 0.3, 1], [cue('why') - 0.15, 1], [cue('why'), 0]];
  ctx.onFrame((t) => {
    const vis = keyed(zVis, t);
    zs.forEach((z, i) => {
      const p = ((t / 2.4) + i / 3) % 1;
      gsap.set(z, { x: LB.x + 100 + p * 60 + i * 6, y: LB.y - 90 - p * 140, autoAlpha: Math.sin(p * Math.PI) * 0.9 * vis, rotation: -12 });
    });
  });

  // ---------------------------------------------------------- phase 4: why
  const tW = cue('why');
  const h2 = headline(L, 'SO WHY DOES\nTHIS *HAPPEN?*', { y: 330, size: 96 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tW - 0.08, { stagger: 0.09 });
  ctx.sfx('pop', tW - 0.05, { gain: 0.6 });
  lobe.lookTo(tl, tW + 0.1, 0.3, -1, 0.3);
  fx.out(tl, house, tW - 0.1);

  // ---------------------------------------------------------- phase 5: sleep labs have a name for it
  const tN = cue('name');
  for (const n of [h2, bed, blanket, win]) fx.out(tl, n, tN - 0.22);
  tl.to(floor, { opacity: 0, duration: 0.22 }, tN - 0.22);
  ctx.sfx('whoosh', tN - 0.2, { gain: 0.7 });
  tl.to(lobe, { x: 540, y: 1085, scale: 0.6, duration: 0.6, ease: ctx.EASE.move }, tN - 0.2);
  lobe.lookTo(tl, tN + 0.2, 0, -1, 0.3);
  const TILE_Y = 780, tiles = [], tileWaves = [];
  [210, 540, 870].forEach((x, i) => {
    const tile = box(L, 290, 330, x, TILE_Y);
    tile.appendChild(svg('rect', { x: -135, y: -160, width: 270, height: 320, rx: 34, fill: C.ink3, stroke: i === 0 ? C.coral : C.line, 'stroke-width': 6 }));
    tile.appendChild(svg('circle', { cx: 0, cy: -80, r: 40, fill: C.paper, opacity: 0.8 }));
    tile.appendChild(svg('circle', { cx: 18, cy: -94, r: 34, fill: C.ink3 }));
    const w = svg('path', { d: '', fill: 'none', stroke: i === 0 ? C.coral : C.cyan, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    tile.appendChild(w); tileWaves.push(w);
    tiles.push(tile);
  });
  const tLbl = ['NIGHT 1', 'NIGHT 2', 'NIGHT 3'].map((s, i) => label(L, s, { x: [210, 540, 870][i], y: TILE_Y + 110, size: 40, color: i === 0 ? C.coral : C.mute, cls: 't-display' }));
  const jag = ctx.rng('jag'); const JG = Array.from({ length: 40 }, () => jag() * 2 - 1);
  ctx.onFrame((t) => {
    tileWaves.forEach((w, i) => {
      let d = '';
      for (let n = 0; n <= 22; n++) {
        const x = -110 + n * 10;
        const y = i === 0 ? 10 + Math.sin(n * 0.5 + t * 3) * 10 + JG[(n + Math.floor(t * 8)) % 40] * 26
                          : 10 + Math.sin(n * 0.42 + t * 1.6) * 26;
        d += (n ? 'L' : 'M') + x + ' ' + y.toFixed(1);
      }
      w.setAttribute('d', d);
    });
  });
  tiles.forEach((n, i) => fx.in(tl, n, tN + 0.05 + i * 0.12));
  tLbl.forEach((n, i) => fx.in(tl, n, tN + 0.15 + i * 0.12));
  ctx.sfx('pop', tN + 0.05, { gain: 0.55 });
  const k0 = kicker(L, 'SLEEP LABS', { y: 400 });
  fx.in(tl, k0, cue('name:labs') - 0.1);
  ctx.sfx('tick', cue('name:labs') - 0.1, { gain: 0.6 });

  // ---------------------------------------------------------- phase 6: the first night effect
  const tE = cue('effect');
  fx.out(tl, k0, tE - 0.2);
  const h3 = headline(L, 'THE *FIRST* *NIGHT*\nEFFECT', { y: 420, size: 112 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.words(tl, h3, tE - 0.05, { stagger: 0.12 });
  ctx.sfx('thud', cue('effect:effect') - 0.05, { gain: 0.7 });
  fx.pulse(tl, tiles[0], cue('effect:first') - 0.05, { scale: 1.1 });
  lobe.lookTo(tl, tE, -0.8, -0.8, 0.3);

  // ---------------------------------------------------------- phase 7: the study, a brain from above
  const tS = cue('study');
  for (const n of [h3, ...tiles, ...tLbl]) fx.out(tl, n, tS - 0.22);
  ctx.sfx('swish', tS - 0.2, { gain: 0.6 });
  const k1 = kicker(L, 'IN ONE STUDY', { y: 360 });
  fx.in(tl, k1, tS + 0.02);
  tl.to(lobe, { autoAlpha: 0, duration: 0.22 }, tS - 0.22);                  // the wave panels need the space
  const BR = { x: 540, y: 660 };
  const brain = box(L, 600, 460, BR.x, BR.y);
  const halfD = (side) => side < 0 ? 'M-12 -200 C-150 -200 -230 -110 -230 0 C-230 120 -150 200 -12 200 Z' : 'M12 -200 C150 -200 230 -110 230 0 C230 120 150 200 12 200 Z';
  brain.appendChild(svg('path', { d: halfD(-1), fill: NAVY }));
  brain.appendChild(svg('path', { d: halfD(1), fill: NAVY }));
  const litL = svg('path', { d: halfD(-1), fill: C.sun, opacity: 0 });
  brain.appendChild(litL);
  const folds = svg('g', { fill: 'none', stroke: C.ink, 'stroke-width': 9, 'stroke-linecap': 'round', opacity: 0.35 });
  for (const s of [-1, 1]) {
    folds.appendChild(svg('path', { d: `M${s * 60} -150 C${s * 110} -120 ${s * 90} -70 ${s * 150} -50` }));
    folds.appendChild(svg('path', { d: `M${s * 40} -30 C${s * 100} -10 ${s * 120} 30 ${s * 190} 30` }));
    folds.appendChild(svg('path', { d: `M${s * 70} 90 C${s * 110} 120 ${s * 140} 110 ${s * 160} 150` }));
  }
  brain.appendChild(folds);
  const lblL = label(L, 'LEFT', { x: 330, y: 400, size: 46, color: C.mute, cls: 't-display' });
  const lblR = label(L, 'RIGHT', { x: 750, y: 400, size: 46, color: C.mute, cls: 't-display' });
  fx.in(tl, brain, tS + 0.1, { from: 0.85 });
  fx.in(tl, lblL, cue('study:brains') - 0.1); fx.in(tl, lblR, cue('study:brains'));
  ctx.sfx('pop', tS + 0.1, { gain: 0.6 });

  // brain waves under each half
  const WY = 990, WL = { x0: 130, x1: 510 }, WR = { x0: 570, x1: 950 };
  const wavePanel = svg('g', {}); back.appendChild(wavePanel);
  wavePanel.appendChild(svg('rect', { x: 110, y: 920, width: 420, height: 140, rx: 30, fill: C.ink3 }));
  wavePanel.appendChild(svg('rect', { x: 550, y: 920, width: 420, height: 140, rx: 30, fill: C.ink3 }));
  const wvL = svg('path', { d: '', fill: 'none', stroke: C.cyan, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const wvR = svg('path', { d: '', fill: 'none', stroke: C.cyan, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  wavePanel.appendChild(wvL); wavePanel.appendChild(wvR);
  gsap.set(wavePanel, { autoAlpha: 0 });
  tl.to(wavePanel, { autoAlpha: 1, duration: 0.3 }, cue('study:sleeping') - 0.1);
  ctx.sfx('rise', cue('study:sleeping') - 0.1, { gain: 0.4 });
  const tHl = cue('halves:lightly') - 0.15, t2 = cue('second:second') - 0.1;
  const lightK = [[0, 0], [tHl, 0], [tHl + 0.4, 1], [t2, 1], [t2 + 0.6, 0]];
  const tO = cue('sounds:odd') - 0.1, tRe = cue('sounds:reacted') - 0.1, tFa = cue('sounds:faster') - 0.1;
  const spikes = [tRe, tFa];
  ctx.onFrame((t) => {
    const l = keyed(lightK, t);
    const draw = (W, amp, freq, spk) => {
      let d = '';
      for (let x = W.x0, n = 0; x <= W.x1; x += 8, n++) {
        let y = WY + Math.sin((x - W.x0) * freq - t * 4) * amp;
        if (spk) for (const s of spikes) { const u = (x - W.x0 - (t - s) * 420); y += Math.exp(-(u * u) / 300) * -48 * clamp((t - s) * 5) * clamp(1.4 - (t - s)); }
        d += (n ? 'L' : 'M') + x + ' ' + y.toFixed(1);
      }
      return d;
    };
    wvL.setAttribute('d', draw(WL, lerp(42, 12, l), lerp(0.022, 0.09, l), true));
    wvR.setAttribute('d', draw(WR, 42, 0.022, false));
    wvL.setAttribute('stroke', l > 0.5 ? C.sun : C.cyan);
    litL.setAttribute('opacity', (0.9 * l).toFixed(3));
  });

  // ---------------------------------------------------------- phase 8: one half slept more lightly
  const tag = (txt, x, color) => label(L, txt, { x, y: 1110, size: 44, color, cls: 't-display' });
  const tgL = tag('LIGHTER', 320, C.sun), tgR = tag('DEEP', 760, C.cyan), tgL2 = tag('DEEP', 320, C.cyan);
  gsap.set(tgL2, { autoAlpha: 0 });
  lobe.lookTo(tl, cue('halves') - 0.1, 0, 1, 0.3);
  fx.in(tl, tgL, tHl + 0.1); fx.in(tl, tgR, cue('halves:other') - 0.1);
  ctx.sfx('shimmer', tHl, { gain: 0.6 });
  tl.to(lblL, { color: C.sun, duration: 0.3 }, tHl);

  // ---------------------------------------------------------- phase 9: odd sounds
  fx.out(tl, k1, tO - 0.25);
  const spk = box(L, 200, 160, 150, 330);
  spk.appendChild(svg('path', { d: 'M-50 -26 L-20 -26 L16 -60 L16 60 L-20 26 L-50 26 Z', fill: C.paper }));
  fx.in(tl, spk, tO - 0.1);
  ctx.sfx('pop', tO - 0.1, { gain: 0.6 });
  soundArcs(ctx, over, 180, 330, 1, [tO + 0.1, tRe], { r0: 30, r1: 160, width: 8 });
  const rr = rings(over, [[300, 660]], { color: C.sun, width: 8 });
  fx.rings(tl, rr, tRe, { r1: 120, r2: 280, dur: 0.7 });
  fx.pulse(tl, brain, tRe, { scale: 1.05 });
  ctx.sfx('thud', tRe, { gain: 0.6 });
  const bang = box(L, 140, 140, 300, 660);
  bang.appendChild(svg('circle', { cx: 0, cy: 0, r: 58, fill: C.coral }));
  bang.appendChild(svg('rect', { x: -9, y: -36, width: 18, height: 46, rx: 9, fill: C.paper }));
  bang.appendChild(svg('circle', { cx: 0, cy: 28, r: 10, fill: C.paper }));
  fx.in(tl, bang, tFa, { from: 0.4, y: 0, dur: 0.25 });
  ctx.sfx('ding', tFa, { gain: 0.55 });

  // ---------------------------------------------------------- phase 10: the second night
  const tN2 = cue('second');
  for (const n of [spk, bang]) fx.out(tl, n, tN2 - 0.2);
  const k2 = kicker(L, 'NIGHT 2', { y: 360 });
  fx.in(tl, k2, t2 - 0.1);
  ctx.sfx('swish', t2, { gain: 0.45, pitch: -3 });
  tl.to(lblL, { color: C.mute, duration: 0.4 }, t2 + 0.1);
  fx.out(tl, tgL, cue('second:difference') - 0.1);
  fx.in(tl, tgL2, cue('second:faded') - 0.1);

  // ---------------------------------------------------------- phase 11: birds and dolphins
  const tA = cue('animals');
  for (const n of [k2, brain, lblL, lblR, tgL2, tgR]) fx.out(tl, n, tA - 0.22);
  tl.to(wavePanel, { autoAlpha: 0, duration: 0.22 }, tA - 0.22);
  ctx.sfx('whoosh', tA - 0.2, { gain: 0.6 });
  const AY = 760;
  const bird = box(L, 340, 300, 300, AY);
  bird.appendChild(svg('path', { d: 'M-120 40 L-40 10 L-60 60 Z', fill: '#7385FF' }));                                   // tail
  bird.appendChild(svg('ellipse', { cx: 0, cy: 20, rx: 90, ry: 62, fill: C.cyan }));                                     // body
  bird.appendChild(svg('path', { d: 'M-50 0 C-10 -30 40 -10 50 30 C10 40 -30 34 -50 0 Z', fill: '#25A9CC' }));          // wing
  bird.appendChild(svg('circle', { cx: 70, cy: -46, r: 46, fill: C.cyan }));                                              // head
  bird.appendChild(svg('path', { d: 'M110 -52 L150 -40 L110 -30 Z', fill: C.sun }));                                     // beak
  bird.appendChild(svg('circle', { cx: 84, cy: -54, r: 11, fill: C.ink }));                                               // open eye
  bird.appendChild(svg('circle', { cx: 87, cy: -57, r: 3.5, fill: C.paper }));
  bird.appendChild(svg('path', { d: 'M-20 80 L-20 116 M20 80 L20 116', stroke: C.sun, 'stroke-width': 8, 'stroke-linecap': 'round' }));
  const dol = box(L, 400, 300, 780, AY);
  dol.appendChild(svg('path', { d: 'M-170 10 C-120 -70 30 -90 120 -30 C150 -10 170 0 190 6 C170 16 140 18 120 20 C40 60 -80 60 -150 30 L-190 60 L-180 14 L-200 -20 Z', fill: '#8D94B8' }));
  dol.appendChild(svg('path', { d: 'M-10 -66 L10 -120 L50 -58 Z', fill: '#8D94B8' }));                                   // fin
  dol.appendChild(svg('path', { d: 'M-160 30 C-80 56 40 54 120 20 C60 34 -60 40 -160 30 Z', fill: C.paper, opacity: 0.35 })); // belly
  dol.appendChild(svg('circle', { cx: 105, cy: -12, r: 9, fill: C.ink }));
  dol.appendChild(svg('path', { d: 'M-30 50 C-20 80 10 84 20 70', fill: 'none', stroke: '#8D94B8', 'stroke-width': 12, 'stroke-linecap': 'round' })); // flipper
  tl.set(lobe, { x: 540, y: 1110, scale: 0.45 }, tA - 0.05);
  tl.fromTo(lobe, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, tA + 0.1);
  lobe.lookTo(tl, tA, -0.8, -1, 0.01);
  lobe.lookTo(tl, cue('animals:dolphins'), 0.8, -1, 0.3);
  const bB = miniBrain(L, 300, 470, 0.9), bD = miniBrain(L, 780, 470, 0.9);
  const lbB = label(L, 'BIRDS', { x: 300, y: 980, size: 48, color: C.cyan, cls: 't-display' });
  const lbD = label(L, 'DOLPHINS', { x: 780, y: 980, size: 48, color: C.cyan, cls: 't-display' });
  fx.in(tl, bird, cue('animals:birds') - 0.15); fx.in(tl, lbB, cue('animals:birds') - 0.05);
  fx.in(tl, dol, cue('animals:dolphins') - 0.15); fx.in(tl, lbD, cue('animals:dolphins') - 0.05);
  ctx.sfx('pop', cue('animals:birds') - 0.15, { gain: 0.55 });
  ctx.sfx('pop', cue('animals:dolphins') - 0.15, { gain: 0.55, pitch: -2 });
  for (const m of [bB, bD]) gsap.set(m.lit, { opacity: 0 });
  fx.in(tl, bB.node, cue('animals:sleep') - 0.1); fx.in(tl, bD.node, cue('animals:sleep'));
  tl.to([bB.lit, bD.lit], { opacity: 0.9, duration: 0.25 }, cue('animals:half') - 0.1);
  fx.pulse(tl, bB.node, cue('animals:half') - 0.05); fx.pulse(tl, bD.node, cue('animals:half') + 0.05);
  ctx.sfx('shimmer', cue('animals:half') - 0.1, { gain: 0.55 });

  // ---------------------------------------------------------- phase 12: back in the hotel bed, one eye open
  const tSm = cue('same');
  for (const n of [bird, dol, bB.node, bD.node, lbB, lbD]) fx.out(tl, n, tSm - 0.22);
  ctx.sfx('whoosh', tSm - 0.2, { gain: 0.6 });
  for (const [n, y] of [[bed, BED.y], [blanket, BLANKET.y], [win, WIN.y], [door, DOOR.y], [plate, DOOR.y - 90]]) tl.set(n, { scale: 0.92, y: y + 18 }, tSm - 0.05);
  const roomIn = (n, y, at) => tl.to(n, { autoAlpha: 1, scale: 1, y, duration: 0.45, ease: 'power3.out' }, at);
  roomIn(bed, BED.y, tSm); roomIn(blanket, BLANKET.y, tSm); roomIn(win, WIN.y, tSm + 0.1);
  roomIn(door, DOOR.y, tSm + 0.15); roomIn(plate, DOOR.y - 90, tSm + 0.15);
  tl.to(floor, { opacity: 1, duration: 0.3 }, tSm);
  tl.set(lobe, { x: LB.x, y: LB.y + 20, scale: 0.92 }, tSm - 0.05);
  tl.to(lobe, { autoAlpha: 1, y: LB.y, scale: 1, duration: 0.45, ease: 'power3.out' }, tSm);
  lobe.lookTo(tl, tSm, 1, -0.2, 0.01);
  tl.to(glow, { opacity: 1, duration: 0.5 }, cue('same:same') - 0.1);
  ctx.sfx('shimmer', cue('same:same') - 0.1, { gain: 0.45 });

  // ---------------------------------------------------------- phase 13: night watch
  const tWa = cue('watch');
  const h4 = headline(L, 'ONE HALF STAYS ON\n*NIGHT* *WATCH*', { y: 330, size: 92 });
  gsap.set(h4, { autoAlpha: 0 });
  fx.words(tl, h4, tWa - 0.05, { stagger: 0.09 });
  ctx.sfx('thud', cue('watch:watch') - 0.05, { gain: 0.8 });

  // ---------------------------------------------------------- phase 14: loop back to frame 0
  const tL = cue('loop');
  fx.out(tl, h4, tL - 0.1);
  tl.to(glow, { opacity: 0, duration: 0.4 }, tL);
  lobe.lookTo(tl, tL + 0.2, 0, 0, 0.4);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 330, duration: 0.35 }, END - 0.55);

  // eyelids: tired at frame 0, snap open on the creaks, shut at home, open for the explanation,
  // then one eye shut and one on watch, back to tired for the loop
  const tSO = cue('same:new');
  const lidLK = [[0, LID0], [tC1 - 0.02, LID0], [tC1 + 0.06, 0.15], [tC2 - 0.02, 0.15], [tC2 + 0.05, 0],
    [cue('home:sleep') - 0.1, 0], [cue('home:through'), 0.9], [tW - 0.05, 0.9], [tW + 0.1, 0],
    [tSm, 0], [tSO, 0.9], [tL + 0.2, 0.9], [END - 0.3, LID0], [END, LID0]];
  const lidRK = [[0, LID0], [tC1 - 0.02, LID0], [tC1 + 0.06, 0.15], [tC2 - 0.02, 0.15], [tC2 + 0.05, 0],
    [cue('home:sleep') - 0.1, 0], [cue('home:through'), 0.9], [tW - 0.05, 0.9], [tW + 0.1, 0],
    [tL + 0.2, 0], [END - 0.3, LID0], [END, LID0]];
  const blinks = [cue('name:labs') + 0.2, cue('effect:effect') + 0.4, cue('same:place') + 0.1];
  ctx.onFrame((t) => {
    let a = keyed(lidLK, t), b = keyed(lidRK, t);
    for (const k of blinks) { const v = 1 - Math.abs(t - k) / 0.09; a = Math.max(a, v); b = Math.max(b, v); }
    lidL.setAttribute('height', (56 * clamp(a)).toFixed(2));
    lidR.setAttribute('height', (56 * clamp(b)).toFixed(2));
  });
}
