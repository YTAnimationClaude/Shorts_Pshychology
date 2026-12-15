// Color constancy: a bowl of strawberries under a strong cyan cast, with no red pixel, still looks red.
// Format "try-it". Our own drawing (flat shapes), tinted in code: every pixel = 0.6 x true color + 0.4 x cyan
// rgb(0,255,250). Red exceeds green only if true R-G > 170, blue only if R-B > 166 (no color used does), so no tinted pixel has red above green or blue.
// Storyboard (stage x 70-1010, y 290-1200; captions ~1300):
//  1 hook    frame 0: headline "ZERO RED PIXELS. / YOU STILL SEE RED." + the tinted bowl of strawberries (captions off).
//  2 ask     headline "WHAT COLOR ARE THEY?", a thin progress bar under the picture through the guess hold (captions off).
//  3 most    headline out; rings on two berries on "red" (captions normal).
//  4 pick    a loupe with a crosshair lands on one berry; a line runs out to a swatch of the exact pixel color.
//  5 gray    headline "GRAY." + hex label "#707E7F" under the swatch (captions off).
//  6 scan    swatch out; a scan line sweeps the whole picture; headline "RED PIXELS: 0" on "Not".
//  7 peel    the tint wipes off the right half: true red berries beside the tinted ones; labels AS SHOWN / TRUE COLORS.
//  8 name    tint back over all of it, the picture shrinks to the top; kicker + "COLOR CONSTANCY" (captions off).
//  9 light   picture out; Lobe = your brain; tile 1: the gray that reaches your eye.
// 10 guess2  "-" the light: a cyan tile.
// 11 minus   Lobe squints (takes it out).
// 12 under   "=" red tile: what you see.
// 13 banana  two panels: a banana in daylight and under a lamp, both read as yellow.
// 14 line    Lobe top; "YOU DON'T SEE THE LIGHT. / YOU SEE THE STRAWBERRY." (captions off).
// 15 loop    back to frame 0: the last frame equals the first.
import { background, headline, label, kicker, fx, canvas, Lobe, place, C, el, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'NOT ONE PIXEL\nHERE IS *RED*' };
export const captionPos = { y: 1300, yQuiet: 1285 };

// ------------------------------------------------------------ the picture (local px, 900 x 820)
const PW = 900, PH = 820, PCX = 540, PCY = 760;            // centred on the stage
const PX0 = PCX - PW / 2, PY0 = PCY - PH / 2;               // screen = local + (90, 350)
const TINT = 'rgb(0,255,250)', TINT_A = 0.4;
const RED = '#FA5F69', RED_SHADE = '#C83C48', RED_HI = '#FFA0A5', SEED = '#F3D67E';
const LEAF1 = '#3F9C3E', LEAF2 = '#2E7A31', STEM = '#5A8A2E';
const SWATCH = '#969FA3';                                   // 0.6 * (250,95,105) + 0.4 * (0,255,250) = (150,159,163)
const SAMPLE_BERRY = 6, SAMPLE_OFF = [-22, 14];             // the berry the loupe samples, and where on it

// berries: [x, y, scale, rotation]; drawn in order (back first)
const BERRIES = [
  [450, 318, 1.0, 4], [310, 330, 0.9, -14], [592, 335, 0.9, 16],
  [250, 400, 0.95, -20], [382, 372, 1.0, -5], [520, 374, 1.0, 8], [655, 402, 0.95, 22],
  [190, 470, 0.9, -30], [320, 452, 1.05, -12], [455, 446, 1.1, 0], [592, 454, 1.05, 12], [716, 472, 0.9, 28],
  [96, 728, 0.9, -40], [826, 706, 0.95, 34],
];
// the sampled berry is index 9 (front centre)
const SB = 9;

const BODY = 'M0 -60 C40 -66 68 -50 66 -14 C64 26 30 62 0 78 C-30 62 -64 26 -66 -14 C-68 -50 -40 -66 0 -60 Z';

function berry(i, [x, y, s, r], prng) {
  const id = `sb${i}`;
  const g = svg('g', { transform: `translate(${x} ${y}) rotate(${r}) scale(${s})` });
  g.appendChild(svg('clipPath', { id }, [svg('path', { d: BODY })]));
  g.appendChild(svg('path', { d: BODY, fill: RED }));
  g.appendChild(svg('g', { 'clip-path': `url(#${id})` }, [
    svg('ellipse', { cx: 40, cy: 20, rx: 44, ry: 74, fill: RED_SHADE }),
  ]));
  g.appendChild(svg('ellipse', { cx: -30, cy: -26, rx: 10, ry: 19, fill: RED_HI, transform: 'rotate(-24 -30 -26)' }));
  // seeds on a jittered lattice inside the body
  for (const sy of [-38, -14, 10, 34, 56]) {
    const half = 60 * Math.pow(1 - Math.max(0, sy + 14) / 94, 0.85) - 14;
    for (let sx = -half; sx <= half + 0.1; sx += 24) {
      const jx = sx + (prng() - 0.5) * 8, jy = sy + (prng() - 0.5) * 6;
      if (i === SB && Math.hypot(jx - SAMPLE_OFF[0], jy - SAMPLE_OFF[1]) < 22) continue;   // keep the sample spot clean
      if (Math.hypot(jx + 30, jy + 26) < 20) continue;                                       // not on the highlight
      g.appendChild(svg('ellipse', { cx: jx.toFixed(1), cy: jy.toFixed(1), rx: 3.2, ry: 5, fill: SEED, transform: `rotate(${(sx * 0.4).toFixed(1)} ${jx.toFixed(1)} ${jy.toFixed(1)})` }));
    }
  }
  // calyx: five leaves and a stem
  const leaf = 'M0 0 C11 -12 9 -34 0 -46 C-9 -34 -11 -12 0 0 Z';
  [-84, -42, 0, 42, 84].forEach((a, k) => {
    g.appendChild(svg('path', { d: leaf, fill: k % 2 ? LEAF2 : LEAF1, transform: `translate(0 -56) rotate(${a})` }));
  });
  g.appendChild(svg('rect', { x: -4, y: -80, width: 8, height: 24, rx: 4, fill: STEM }));
  return g;
}

function picture(parent, prng) {
  const s = svg('svg', { width: PW, height: PH, viewBox: `0 0 ${PW} ${PH}` });
  s.style.overflow = 'visible';
  const defs = svg('defs', {}, [
    svg('clipPath', { id: 'pic-clip' }, [svg('rect', { x: 0, y: 0, width: PW, height: PH, rx: 40 })]),
    svg('linearGradient', { id: 'bowl-wall', x1: 0, x2: 1, y1: 0, y2: 0 }, [
      svg('stop', { offset: '0%', 'stop-color': '#FAF8F3' }),
      svg('stop', { offset: '55%', 'stop-color': '#F0ECE4' }),
      svg('stop', { offset: '100%', 'stop-color': '#D3CBBF' }),
    ]),
  ]);
  s.appendChild(defs);
  const g = svg('g', { 'clip-path': 'url(#pic-clip)' });
  // gingham cloth
  g.appendChild(svg('rect', { x: 0, y: 0, width: PW, height: PH, fill: '#EFE7D8' }));
  for (let k = 0; k < 8; k++) {
    g.appendChild(svg('rect', { x: 30 + k * 120, y: 0, width: 60, height: PH, fill: '#E2D6C1' }));
    g.appendChild(svg('rect', { x: 0, y: 40 + k * 120, width: PW, height: 60, fill: '#E2D6C1' }));
  }
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    g.appendChild(svg('rect', { x: 30 + i * 120, y: 40 + j * 120, width: 60, height: 60, fill: '#D4C4A8' }));
  }
  // bowl shadow, inside of the bowl, berries, front wall, rim
  g.appendChild(svg('ellipse', { cx: 470, cy: 760, rx: 300, ry: 42, fill: '#C6B596' }));
  g.appendChild(svg('ellipse', { cx: 450, cy: 470, rx: 330, ry: 90, fill: '#DDD6CB' }));
  const bs = BERRIES.map((b, i) => berry(i, b, prng));
  bs.slice(0, 12).forEach((n) => g.appendChild(n));
  g.appendChild(svg('path', { d: 'M120 470 A330 90 0 0 0 780 470 C772 620 640 744 450 752 C260 744 128 620 120 470 Z', fill: 'url(#bowl-wall)' }));
  g.appendChild(svg('path', { d: 'M120 470 A330 90 0 0 0 780 470', fill: 'none', stroke: '#FCFBF8', 'stroke-width': 12 }));
  bs.slice(12).forEach((n) => g.appendChild(n));
  // the cast: one flat cyan layer at 50 %
  const tint = svg('rect', { x: 0, y: 0, width: PW, height: PH, fill: TINT, opacity: TINT_A });
  g.appendChild(tint);
  // split line (peel phase) and scan line
  const split = svg('rect', { x: PW / 2 - 4, y: 0, width: 8, height: PH, fill: C.paper, opacity: 0 });
  const band = svg('rect', { x: 0, y: 0, width: 0, height: PH, fill: C.paper, opacity: 0 });
  const scan = svg('rect', { x: -6, y: 0, width: 12, height: PH, fill: C.paper, opacity: 0 });
  g.append(split, band, scan);
  s.appendChild(g);
  parent.appendChild(s); place(s, PCX, PCY);
  Object.assign(s, { tint, split, band, scan });
  return s;
}

function tile(parent, x, y, fill, size = 190) {
  const n = el('div', '', { width: size + 'px', height: size + 'px', background: fill, borderRadius: '26px' });
  parent.appendChild(n); place(n, x, y); return n;
}
function pulseRing(svgRoot, x, y, color = C.sun) {
  const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: color, 'stroke-width': 8, opacity: 0 });
  svgRoot.appendChild(c); return c;
}
function ringPulse(tl, c, at, { r1 = 80, r2 = 135, dur = 0.6 } = {}) {
  tl.fromTo(c, { attr: { r: r1 }, opacity: 0.95 }, { attr: { r: r2 }, opacity: 0, duration: dur, ease: 'power2.out', immediateRender: false }, at);
}
// screen position of a point on a berry (local berry offset -> screen)
function onBerry(i, [ox, oy]) {
  const [x, y, s, r] = BERRIES[i];
  const a = r * Math.PI / 180;
  return [PX0 + x + s * (ox * Math.cos(a) - oy * Math.sin(a)), PY0 + y + s * (ox * Math.sin(a) + oy * Math.cos(a))];
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: frame 0
  const pic = picture(L, ctx.rng(7));
  const h1 = headline(L, 'ZERO RED PIXELS.\nYOU STILL SEE *RED.*', { y: 238, size: 84 });

  // ---------------------------------------------------------- phase 2: ask + guess
  const tA = cue('ask');
  fx.out(tl, h1, cue('ask:What') - 0.25);
  const h2 = headline(L, 'WHAT *COLOR*\nARE THEY?', { y: 238, size: 88 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, cue('ask:What') - 0.1, { stagger: 0.08 });
  ctx.sfx('pop', cue('ask:What') - 0.1, { gain: 0.5 });
  const barW = 320;
  const track = el('div', '', { width: barW + 'px', height: '10px', borderRadius: '5px', background: 'rgba(244,241,234,.14)' });
  const fill = el('div', 'abs', { left: 0, top: 0, width: barW + 'px', height: '10px', borderRadius: '5px', background: C.paper, transformOrigin: '0 50%', opacity: 0.6 });
  track.appendChild(fill); L.appendChild(track); place(track, 540, 1200);
  gsap.set(track, { autoAlpha: 0 });
  const tG0 = cue('ask:they'), tG1 = cue('most');
  ctx.onFrame((t) => { fill.style.transform = `scaleX(${clamp((t - tG0) / (tG1 - tG0)).toFixed(4)})`; });
  fx.fadeIn(tl, track, tG0 - 0.1, 0.2);
  fx.fadeOut(tl, track, tG1 - 0.1, 0.2);
  ctx.sfx('rise', tG1 - 1.4, { gain: 0.45 });

  // most people: red
  fx.out(tl, h2, tG1 - 0.15);
  const rb1 = onBerry(4, [0, 4]), rb2 = onBerry(10, [0, 4]);
  const r1 = pulseRing(over, rb1[0], rb1[1]), r2 = pulseRing(over, rb2[0], rb2[1]);
  ringPulse(tl, r1, cue('most:red') - 0.08);
  ringPulse(tl, r2, cue('most:red') + 0.05);
  ctx.sfx('thud', cue('most:red') - 0.05, { gain: 0.6 });
  const r3 = pulseRing(over, onBerry(0, [0, 4])[0], onBerry(0, [0, 4])[1]);
  ringPulse(tl, r3, cue('most:red#2') - 0.08);
  ctx.sfx('pop', cue('most:red#2') - 0.08, { gain: 0.5, pitch: 3 });

  // ---------------------------------------------------------- phase 3: the eyedropper
  const [sx, sy] = onBerry(SB, SAMPLE_OFF);
  const SWX = 815, SWY = 520;
  const loupe = svg('g', { opacity: 0 }, [
    svg('circle', { cx: sx, cy: sy, r: 46, fill: 'none', stroke: C.ink, 'stroke-width': 16 }),
    svg('circle', { cx: sx, cy: sy, r: 46, fill: 'none', stroke: C.paper, 'stroke-width': 7 }),
    svg('line', { x1: sx - 30, y1: sy, x2: sx - 10, y2: sy, stroke: C.paper, 'stroke-width': 5, 'stroke-linecap': 'round' }),
    svg('line', { x1: sx + 10, y1: sy, x2: sx + 30, y2: sy, stroke: C.paper, 'stroke-width': 5, 'stroke-linecap': 'round' }),
    svg('line', { x1: sx, y1: sy - 30, x2: sx, y2: sy - 10, stroke: C.paper, 'stroke-width': 5, 'stroke-linecap': 'round' }),
    svg('line', { x1: sx, y1: sy + 10, x2: sx, y2: sy + 30, stroke: C.paper, 'stroke-width': 5, 'stroke-linecap': 'round' }),
  ]);
  over.appendChild(loupe);
  const lead = svg('path', { d: `M${sx + 34} ${sy - 34} L${SWX - 70} ${SWY + 70}`, fill: 'none', stroke: C.paper, 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0 });
  over.appendChild(lead);
  const swatch = el('div', '', { width: '200px', height: '200px', background: SWATCH, borderRadius: '28px', boxShadow: `0 0 0 9px ${C.paper}, 0 0 0 17px ${C.ink}` });
  L.appendChild(swatch); place(swatch, SWX, SWY); gsap.set(swatch, { autoAlpha: 0 });
  const hex = label(L, SWATCH.toUpperCase(), { x: SWX, y: SWY + 150, size: 44, color: C.paper, cls: 't-mono' });
  Object.assign(hex.style, { background: C.ink, padding: '6px 18px', borderRadius: '14px' });
  gsap.set(hex, { autoAlpha: 0 });

  const tP = cue('pick:grab') - 0.1;
  tl.fromTo(loupe, { opacity: 0, scale: 1.6, transformOrigin: `${sx}px ${sy}px` }, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, tP);
  ctx.sfx('pop', tP, { gain: 0.7 });
  const tLead = cue('pick:berry') - 0.15;
  tl.set(lead, { opacity: 1 }, tLead);
  fx.draw(tl, lead, tLead, 0.3);
  fx.in(tl, swatch, tLead + 0.25);
  ctx.sfx('swish', tLead, { gain: 0.5 });
  ctx.sfx('pop', tLead + 0.25, { gain: 0.7, pitch: 2 });

  // gray
  const h3 = headline(L, 'GRAY.', { y: 238, size: 120, color: C.paper });
  gsap.set(h3, { autoAlpha: 0 });
  fx.words(tl, h3, cue('gray') - 0.1);
  ctx.sfx('thud', cue('gray') - 0.05, { gain: 0.8 });
  fx.in(tl, hex, cue('gray:bluish') - 0.15);
  ctx.sfx('tick', cue('gray:bluish') - 0.15, { gain: 0.7 });
  const rs = pulseRing(over, SWX, SWY);
  ringPulse(tl, rs, cue('gray:bluish') - 0.1, { r1: 150, r2: 200 });

  // ---------------------------------------------------------- phase 4: scan every pixel
  const tS = cue('scan');
  for (const n of [h3, swatch, hex]) fx.out(tl, n, tS - 0.2);
  tl.to([loupe, lead], { opacity: 0, duration: 0.2 }, tS - 0.2);
  const tS0 = cue('scan:Scan') - 0.05, tS1 = cue('scan:Not') - 0.1;
  ctx.onFrame((t) => {
    const p = clamp((t - tS0) / (tS1 - tS0));
    const on = t >= tS0 && t < tS1 + 0.35;
    const fade = t < tS1 ? 1 : clamp(1 - (t - tS1) / 0.35);
    pic.scan.setAttribute('x', (p * PW - 6).toFixed(1));
    pic.scan.setAttribute('opacity', on ? (0.95 * fade).toFixed(3) : 0);
    pic.band.setAttribute('width', (p * PW).toFixed(1));
    pic.band.setAttribute('opacity', on ? (0.1 * fade).toFixed(3) : 0);
  });
  ctx.sfx('wipe', tS0, { gain: 0.5 });
  const k0 = kicker(L, 'SCANNING EVERY PIXEL', { y: 238 });
  fx.in(tl, k0, tS0);
  fx.out(tl, k0, tS1 - 0.1);
  const h4 = headline(L, 'RED PIXELS: *0*', { y: 238, size: 104 });
  gsap.set(h4, { autoAlpha: 0 });
  fx.words(tl, h4, tS1, { stagger: 0.1 });
  ctx.sfx('ding', tS1 + 0.1, { gain: 0.7 });

  // ---------------------------------------------------------- phase 5: peel the tint off half
  const tPe = cue('peel');
  fx.out(tl, h4, tPe - 0.2);
  const tW = cue('peel:without') - 0.1;
  tl.to(pic.tint, { attr: { width: PW / 2 }, duration: 0.7, ease: 'power3.inOut' }, tW);
  tl.to(pic.split, { attr: { opacity: 1 }, duration: 0.2 }, tW + 0.5);
  ctx.sfx('wipe', tW, { gain: 0.6 });
  const la = label(L, 'AS SHOWN', { x: 315, y: 300, size: 46, color: C.cyan, cls: 't-display' });
  const lb = label(L, 'TRUE COLORS', { x: 765, y: 300, size: 46, color: C.paper, cls: 't-display' });
  fx.in(tl, la, tW + 0.3);
  fx.in(tl, lb, tW + 0.5);
  ctx.sfx('ding', tW + 0.7, { gain: 0.6 });

  // ---------------------------------------------------------- phase 6: the name
  const tN = cue('name');
  fx.out(tl, la, tN - 0.3); fx.out(tl, lb, tN - 0.3);
  tl.to(pic.split, { attr: { opacity: 0 }, duration: 0.2 }, tN - 0.3);
  tl.to(pic.tint, { attr: { width: PW }, duration: 0.45, ease: 'power3.inOut' }, tN - 0.3);
  tl.to(pic, { scale: 0.58, y: 590, duration: 0.65, ease: ctx.EASE.move }, tN - 0.15);
  ctx.sfx('whoosh', tN - 0.15, { gain: 0.6 });
  const k1 = kicker(L, 'IT HAS A NAME', { y: 900 });
  const h5 = headline(L, 'COLOR\n*CONSTANCY*', { y: 1040, size: 120 });
  fx.in(tl, k1, cue('name:color') - 0.3);
  fx.words(tl, h5, cue('name:color') - 0.1, { stagger: 0.14 });
  ctx.sfx('thud', cue('name:constancy') - 0.05, { gain: 0.7 });

  // ---------------------------------------------------------- phase 7: eye - light = what you see
  const tL = cue('light');
  for (const n of [k1, h5, pic]) fx.out(tl, n, tL - 0.25);
  ctx.sfx('swish', tL - 0.2, { gain: 0.6 });
  const k2 = kicker(L, 'WHAT YOUR BRAIN DOES', { y: 400 });
  const TY = 640;
  const t1 = tile(L, 200, TY, SWATCH), t2 = tile(L, 540, TY, TINT), t3 = tile(L, 880, TY, RED);
  const op1 = headline(L, '−', { x: 370, y: TY - 8, size: 170, color: C.coral });
  const op2 = headline(L, '=', { x: 710, y: TY - 8, size: 170, color: C.coral });
  const l1 = label(L, 'hits your eye', { x: 200, y: TY + 140, size: 40, color: C.paper });
  const l2 = label(L, 'the light', { x: 540, y: TY + 140, size: 40, color: C.paper });
  const l3 = label(L, 'you see', { x: 880, y: TY + 140, size: 40, color: C.sun });
  const eqSet = [k2, t1, t2, t3, op1, op2, l1, l2, l3];
  for (const n of eqSet) gsap.set(n, { autoAlpha: 0 });
  const lobe = Lobe(L, { x: 540, y: 990, size: 230 });
  lobe.idle(ctx);
  gsap.set(lobe, { autoAlpha: 0 });
  fx.in(tl, k2, tL - 0.05);
  fx.in(tl, lobe, tL + 0.05, { from: 0.4 });
  ctx.sfx('pop', tL + 0.05, { gain: 0.6, pitch: 4 });
  lobe.look(0, -0.6);
  fx.in(tl, t1, cue('light:light') - 0.1); fx.in(tl, l1, cue('light:light') + 0.05);
  ctx.sfx('pop', cue('light:light') - 0.1, { gain: 0.7 });
  lobe.lookTo(tl, cue('light:light'), -0.9, -0.7, 0.3);
  fx.in(tl, op1, cue('guess2:guesses') - 0.1);
  fx.in(tl, t2, cue('guess2:light') - 0.1); fx.in(tl, l2, cue('guess2:light') + 0.05);
  ctx.sfx('pop', cue('guess2:light') - 0.1, { gain: 0.7, pitch: -2 });
  lobe.lookTo(tl, cue('guess2:light'), 0, -0.9, 0.3);
  fx.pulse(tl, t2, cue('guess2:blue') - 0.1);
  lobe.squint(tl, cue('minus:out') - 0.1, 0.5);
  tl.to(t2, { scale: 0.86, duration: 0.25, ease: 'power2.inOut', yoyo: true, repeat: 1 }, cue('minus:takes') - 0.05);
  ctx.sfx('swish', cue('minus:takes') - 0.05, { gain: 0.5 });
  fx.in(tl, op2, cue('under:must') - 0.1);
  fx.in(tl, t3, cue('under:red') - 0.1); fx.in(tl, l3, cue('under:red') + 0.05);
  ctx.sfx('ding', cue('under:red') - 0.1, { gain: 0.7 });
  lobe.lookTo(tl, cue('under:red'), 0.9, -0.7, 0.3);
  fx.pulse(tl, t3, cue('under:red#2') - 0.1);
  lobe.blink(tl, cue('under:see') + 0.1);

  // ---------------------------------------------------------- phase 8: a banana under any light
  const tB = cue('banana');
  for (const n of eqSet) fx.out(tl, n, tB - 0.25);
  tl.to(lobe, { x: 190, y: 1030, scale: 0.7, duration: 0.55, ease: ctx.EASE.move }, tB - 0.2);
  ctx.sfx('whoosh', tB - 0.2, { gain: 0.6 });
  const BW = 430, BH = 540, BY = 690;
  const day = el('div', '', { width: BW + 'px', height: BH + 'px', borderRadius: '36px 0 0 36px', background: 'linear-gradient(180deg, #3A4486 0%, #2A3268 100%)' });
  const lamp = el('div', '', { width: BW + 'px', height: BH + 'px', borderRadius: '0 36px 36px 0', background: 'linear-gradient(180deg, #3A2A1C 0%, #22170F 100%)' });
  L.append(day, lamp); place(day, 540 - BW / 2, BY); place(lamp, 540 + BW / 2, BY);
  const icons = svg('svg', { width: 1080, height: 1920, viewBox: '0 0 1080 1920' });
  icons.style.overflow = 'visible';
  const sunG = svg('g', {}, [svg('circle', { cx: 210, cy: 500, r: 46, fill: C.sun })]);
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; sunG.appendChild(svg('line', { x1: 210 + Math.cos(a) * 62, y1: 500 + Math.sin(a) * 62, x2: 210 + Math.cos(a) * 82, y2: 500 + Math.sin(a) * 82, stroke: C.sun, 'stroke-width': 9, 'stroke-linecap': 'round' })); }
  const lampG = svg('g', {}, [
    svg('path', { d: 'M820 452 L900 452 L930 520 L790 520 Z', fill: '#C9A13A' }),
    svg('rect', { x: 855, y: 520, width: 10, height: 18, fill: '#6B6F8E' }),
    svg('ellipse', { cx: 860, cy: 530, rx: 20, ry: 10, fill: '#FFE9A8', opacity: 0.8 }),
  ]);
  // bananas: a crescent with dark tips
  const BAN = 'M-130 -30 C-90 50 70 70 135 -40 C140 -50 128 -58 120 -50 C60 20 -60 22 -112 -44 C-118 -52 -134 -42 -130 -30 Z';
  const banana = (cx, cy, fillC, shadeC) => svg('g', { transform: `translate(${cx} ${cy}) rotate(-8) scale(1.35)` }, [
    svg('path', { d: BAN, fill: fillC }),
    svg('path', { d: 'M-120 -36 C-70 34 60 44 124 -44', fill: 'none', stroke: shadeC, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0.7 }),
    svg('circle', { cx: 128, cy: -48, r: 8, fill: '#4A3A20' }),
    svg('circle', { cx: -126, cy: -38, r: 7, fill: '#4A3A20' }),
  ]);
  const banA = banana(540 - BW / 2, BY + 60, '#E6DA6A', '#B9B04E');
  const banB = banana(540 + BW / 2, BY + 60, '#F2B23C', '#C4862A');
  icons.append(sunG, lampG); L.appendChild(icons); place(icons, 540, 960);
  const banSvg = svg('svg', { width: 1080, height: 1920, viewBox: '0 0 1080 1920' });
  banSvg.style.overflow = 'visible';
  const bA = svg('g', {}, [banA]), bB = svg('g', {}, [banB]);
  banSvg.append(bA, bB); L.appendChild(banSvg); place(banSvg, 540, 960);
  const sA = label(L, 'daylight', { x: 540 - BW / 2 + 40, y: BY - 210, size: 40, color: C.paper });
  const sB = label(L, 'a lamp', { x: 540 + BW / 2 - 50, y: BY - 210, size: 40, color: C.mute });
  const banSet = [day, lamp, icons, banSvg, sA, sB];
  for (const n of banSet) gsap.set(n, { autoAlpha: 0 });
  fx.in(tl, day, tB); fx.in(tl, lamp, tB + 0.06);
  fx.in(tl, icons, tB + 0.12, { from: 0.9 });
  gsap.set(banSvg, { autoAlpha: 1 }); gsap.set([bA, bB], { autoAlpha: 0 });
  tl.fromTo(bA, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, cue('banana:banana') - 0.1);
  tl.fromTo(bB, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, cue('banana:banana') + 0.08);
  ctx.sfx('pop', cue('banana:banana') - 0.1, { gain: 0.6 });
  fx.in(tl, sA, cue('banana:yellow') - 0.1); fx.in(tl, sB, cue('banana:any') - 0.1);
  ctx.sfx('thud', cue('banana:yellow') - 0.05, { gain: 0.6 });
  lobe.lookTo(tl, tB + 0.2, 0.6, -0.8, 0.3);
  lobe.lookTo(tl, cue('banana:any') - 0.1, 1, -0.5, 0.3);

  // ---------------------------------------------------------- phase 9: the line
  const tE = cue('line');
  for (const n of banSet) fx.out(tl, n, tE - 0.25);
  tl.to(lobe, { x: 540, y: 520, scale: 1.05, duration: 0.55, ease: ctx.EASE.move }, tE - 0.2);
  lobe.lookTo(tl, tE, 0, 0.7, 0.3);
  ctx.sfx('swish', tE - 0.2, { gain: 0.6 });
  const h6 = headline(L, "YOU DON'T SEE\nTHE LIGHT.", { y: 800, size: 100, color: C.mute });
  const h7 = headline(L, 'YOU SEE THE\n*STRAWBERRY.*', { y: 1062, size: 112 });
  gsap.set([h6, h7], { autoAlpha: 0 });
  fx.words(tl, h6, tE, { stagger: 0.09 });
  fx.words(tl, h7, cue('line:You#2') - 0.08, { stagger: 0.1 });
  ctx.sfx('thud', cue('line:strawberry') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('line:strawberry') + 0.3);

  // ---------------------------------------------------------- loop back to frame 0
  const tLoop = cue('loop');
  for (const n of [h6, h7, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.set(pic, { x: PCX, y: PCY, scale: 0.6 }, tLoop - 0.05);
  tl.to(pic, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tLoop);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 238, duration: 0.3 }, tLoop + 0.2);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
}
