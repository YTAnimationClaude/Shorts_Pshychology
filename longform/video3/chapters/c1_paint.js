// Chapter 1 (Color 1 / 6): the gray picture.
// Frame 0 = the thumbnail moment: the strange-colored landscape (the ADAPTING image) with its dot, the headline, Lobe.
// Hook h1-h3 beside the picture; before k1 everything else leaves, the picture grows to centre on a still ink panel
// (no motes, no grid, no drift) and from then until k8 nothing moves except a thin progress bar under the picture.
// k5 "Now.": instant cut (one frame) to the TEST image: the same picture, every region a neutral gray equal to the
// Rec.709 luma of its true color (R = G = B exactly), same edges, same dot. k8: the gray picture shrinks left, the
// true colors appear right, a picker proves the sky is gray. k9-k10: Lobe, "stay on the dot", a 6-slot tally.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, place, headline, label, keyPhrase, tag, Lobe, fx, svgLayer, rings, stageColors } from '/engine/js/kit.js';
import { PIC_W, PIC_H, DOT, landscapeCanvas, drawDot, grayOf } from './lib/landscape.js';

const CX = 960, CY = 515;                 // the picture's centre during the stare (dot at the same place)

// The picture: a rounded card holding the three canvases and the dot (all in picture px, card = 1500 x 830).
function pictureCard(parent, kinds, { shadow = true } = {}) {
  const n = el('div', '', { width: PIC_W + 'px', height: PIC_H + 'px', borderRadius: '36px', boxShadow: shadow ? '0 34px 60px rgba(2,4,14,.55), 0 6px 0 rgba(2,4,14,.35)' : 'none' });
  parent.appendChild(n); place(n, CX, CY);
  n.cv = {};
  for (const k of kinds) { const cv = landscapeCanvas(k); cv.className = 'abs'; n.appendChild(cv); n.cv[k] = cv; }
  const d = document.createElement('canvas'); d.width = 40; d.height = 40; d.className = 'abs';
  d.style.left = DOT.x - 20 + 'px'; d.style.top = DOT.y - 20 + 'px'; drawDot(d.getContext('2d'), 20, 20); n.appendChild(d); n.dot = d;
  return n;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const calm = ctx.layer('calm', 5), world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), ui = ctx.layer('ui', 20);
  for (const l of [world, lobeL, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  // ------------------------------------------------------------ timing anchors (all from cues)
  const K1 = cue('k1'), MOVE = K1 - 1.0, K5 = cue('k5'), K7 = cue('k7'), K8 = cue('k8'), K9 = cue('k9'), K10 = cue('k10');
  const h3 = ctx.beat('h3'), h3at = (f) => h3.s + f * (h3.e - h3.s);

  // ------------------------------------------------------------ the still stage for the stare (covers grid, motes, glows)
  const sc = stageColors(0);
  const still = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
  still.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
  calm.appendChild(still); gsap.set(still, { autoAlpha: 0 });
  tl.to(still, { autoAlpha: 1, duration: 0.7, ease: 'none' }, MOVE);
  tl.to(still, { autoAlpha: 0, duration: 0.8, ease: 'none' }, K8 + 0.1);

  // ------------------------------------------------------------ the picture (adapting image from frame 0)
  const pic = pictureCard(world, ['adapt', 'gray', 'true']);
  gsap.set(pic.cv.gray, { autoAlpha: 0 }); gsap.set(pic.cv.true, { autoAlpha: 0 });
  gsap.set(pic, { x: 1330, y: 500, scale: 0.6 });
  tl.to(pic, { x: CX, y: CY, scale: 1, duration: 0.8, ease: 'power3.inOut' }, MOVE);
  ctx.sfx('whoosh', MOVE + 0.05, { gain: 0.4 });

  // ------------------------------------------------------------ hook (frame 0 already complete: no entrance at t = 0)
  const lobe = Lobe(lobeL, { x: 330, y: 800, size: 230 }); lobe.look(0.9, -0.5);
  // Lobe idles only in the hook and after the stare (from k9), never while the picture is being stared at
  ctx.onFrame((t) => {
    const env = t < MOVE || t > cue('k9') - 0.4 ? 1 : 0, k = Math.sin(t * 1.6) * env;
    lobe.inner.setAttribute('transform', `translate(0 ${(k * 8).toFixed(2)})`); lobe.shadow.setAttribute('rx', (58 - k * 4).toFixed(2));
  });
  const hA = headline(world, "Colors that\n*aren't* on\nyour screen", { x: 480, y: 430, size: 124, width: 760, align: 'left' });
  fx.pulse(tl, hA.words[2], cue('h1:not') - 0.05, { scale: 1.15, dur: 0.4 });
  lobe.blink(tl, 1.4); lobe.lookTo(tl, cue('h1:not'), 0.9, -0.3);
  ctx.sfx('pop', cue('h1:not') - 0.05, { gain: 0.4, pitch: 3 });
  fx.out(tl, hA, cue('h2') - 0.12);

  const t1 = tag(ui, 'Color 1 / 6'); fx.fadeIn(tl, t1, cue('h2'), 0.4); fx.fadeOut(tl, t1, MOVE - 0.1, 0.3);
  const hB = headline(world, 'No filters.\nNo tricks.', { x: 480, y: 430, size: 124, width: 760, align: 'left' });
  fx.words(tl, hB, cue('h2') - 0.1, { stagger: 0.28 });
  fx.out(tl, hB, cue('h2:brain') - 0.45);
  const hC = headline(world, 'Your *brain*\nmakes them', { x: 480, y: 430, size: 124, width: 760, align: 'left' });
  fx.words(tl, hC, cue('h2:brain') - 0.3, { stagger: 0.1 });
  lobe.lookTo(tl, cue('h2:brain') - 0.2, 0, 0); lobe.surprise(tl, cue('h2:brain'), 0.9);
  ctx.sfx('pop', cue('h2:brain') - 0.1, { gain: 0.4, pitch: 5 });
  fx.out(tl, hC, cue('h3') - 0.15);

  const kk = label(world, 'AT THE VERY END', { x: 480, y: 250, size: 48, cls: 't-mono', color: C.cyan }); gsap.set(kk, { xPercent: 0, x: 100 });
  fx.in(tl, kk, cue('h3') - 0.05);
  const hD = headline(world, 'One color\n*brighter*\nthan itself', { x: 480, y: 470, size: 124, width: 760, align: 'left' });
  fx.words(tl, hD, h3at(0.42), { stagger: 0.12 });
  lobe.lookTo(tl, cue('h3'), 0.2, -0.6); lobe.blink(tl, h3at(0.3)); lobe.lookTo(tl, h3at(0.75), 0.9, -0.4);
  fx.out(tl, kk, MOVE); fx.out(tl, hD, MOVE);
  tl.to(lobe, { autoAlpha: 0, scale: 0.8, y: '+=30', duration: 0.3, ease: 'power2.in' }, MOVE);

  // ------------------------------------------------------------ the stare: only the progress bar moves
  const bar = el('div', '', { width: '480px', height: '10px', borderRadius: '5px', background: 'rgba(244,241,234,.13)', overflow: 'hidden' });
  const fill = el('div', 'abs', { width: '480px', height: '10px', borderRadius: '5px', background: 'rgba(244,241,234,.55)', transformOrigin: '0 50%', transform: 'scaleX(0)' });
  bar.appendChild(fill); ui.appendChild(bar); place(bar, CX, 990);
  gsap.set(bar, { autoAlpha: 0 }); tl.to(bar, { autoAlpha: 1, duration: 0.4, ease: 'none' }, MOVE + 0.4);
  const pA = cue('k1:dot'), pB = K5;
  ctx.onFrame((t) => { fill.style.transform = `scaleX(${clamp((t - pA) / (pB - pA)).toFixed(4)})`; });
  tl.to(bar, { autoAlpha: 0, duration: 0.5, ease: 'none' }, K8 - 0.1);
  ctx.sfx('rise', K5 - 2.6, { gain: 0.25 });

  // k5 "Now.": instant cut, one frame, nothing else changes
  tl.set(pic.cv.adapt, { autoAlpha: 0 }, K5); tl.set(pic.cv.gray, { autoAlpha: 1 }, K5);

  // ------------------------------------------------------------ k8: it was gray; next to the real colors
  const S2 = 0.52, LX = 520, RX = 1400, PY = 430;
  tl.to(pic.dot, { autoAlpha: 0, duration: 0.25, ease: 'none' }, K8 - 0.1);
  tl.to(pic, { x: LX, y: PY, scale: S2, duration: 0.8, ease: 'power3.inOut' }, K8);
  ctx.sfx('whoosh', K8 + 0.05, { gain: 0.4 });
  const t2 = tag(ui, 'Color 1 / 6'); fx.fadeIn(tl, t2, K8 + 0.4, 0.4);
  const wasL = label(world, 'WHAT WAS ON SCREEN', { x: LX, y: 710, size: 48, cls: 't-mono', color: C.mute });
  fx.in(tl, wasL, K8 + 0.5);
  const gray = grayOf('sky');
  // picker on a sky pixel
  const pk = { x: 230, y: 150 };
  const sx = LX + (pk.x - PIC_W / 2) * S2, sy = PY + (pk.y - PIC_H / 2) * S2;
  const pickL = svgLayer(world);
  const cross = svg('g', {}, [
    svg('circle', { cx: sx, cy: sy, r: 34, fill: `rgb(${gray},${gray},${gray})`, stroke: C.ink, 'stroke-width': 14 }),
    svg('circle', { cx: sx, cy: sy, r: 34, fill: 'none', stroke: C.paper, 'stroke-width': 7 }),
    svg('path', { d: `M${sx + 26} ${sy + 26} L${sx + 58} ${sy + 58}`, stroke: C.paper, 'stroke-width': 10, 'stroke-linecap': 'round' }),
  ]);
  pickL.appendChild(cross); gsap.set(cross, { transformOrigin: `${sx}px ${sy}px`, autoAlpha: 0 });
  const chip = el('div', '', { display: 'flex', alignItems: 'center', gap: '18px', padding: '14px 26px 14px 16px', background: C.ink, borderRadius: '20px', boxShadow: '0 16px 30px rgba(2,4,14,.5)' });
  chip.append(el('div', '', { width: '64px', height: '64px', borderRadius: '12px', background: `rgb(${gray},${gray},${gray})` }),
    el('div', 't-mono', { fontSize: '48px', color: C.paper, whiteSpace: 'nowrap', fontWeight: 700 }, `R ${gray} G ${gray} B ${gray}`));
  world.appendChild(chip); place(chip, LX, 830);
  const pickAt = cue('k8:Every') - 0.15;
  fx.in(tl, cross, pickAt, { from: 1.6, y: 0 }); fx.in(tl, chip, pickAt + 0.15, { y: 14 });
  ctx.sfx('tick', pickAt + 0.05, { gain: 0.5 }); ctx.sfx('pop', pickAt + 0.2, { gain: 0.35 });

  const truePic = pictureCard(world, ['true']); gsap.set(truePic, { x: RX, y: PY, scale: S2 }); gsap.set(truePic.dot, { autoAlpha: 0 });
  fx.in(tl, truePic, cue('k8:Here') - 0.1, { from: 0.85 });
  ctx.sfx('swish', cue('k8:Here') - 0.1, { gain: 0.4 });
  const sawL = label(world, 'WHAT YOU SAW', { x: RX, y: 710, size: 48, cls: 't-mono', color: C.cyan });
  fx.in(tl, sawL, cue('k8:real') - 0.1);

  // ------------------------------------------------------------ k9: if you saw it / stay on the dot
  const k9a = K9 - 0.25;
  for (const n of [truePic, sawL, wasL, chip, cross]) fx.out(tl, n, k9a);
  const S3 = 0.62, GX = 1230, GY = 430;
  tl.to(pic, { x: GX, y: GY, scale: S3, duration: 0.75, ease: 'power3.inOut' }, k9a + 0.05);
  tl.to(pic.dot, { autoAlpha: 1, duration: 0.25 }, k9a + 0.5);
  tl.fromTo(lobe, { autoAlpha: 0, x: 470, scale: 1.1, y: 600 }, { autoAlpha: 1, x: 470, scale: 1.45, y: 560, duration: 0.45, ease: 'back.out(1.6)', immediateRender: false }, k9a + 0.15);
  lobe.lookTo(tl, k9a + 0.3, 0.9, -0.2);
  // a faint tint that comes and goes over the gray picture: "for a few seconds"
  const saw = cue('k9:saw');
  tl.fromTo(pic.cv.true, { autoAlpha: 0 }, { autoAlpha: 0.42, duration: 0.5, ease: 'power2.out', immediateRender: false }, saw);
  tl.to(pic.cv.true, { autoAlpha: 0, duration: 2.6, ease: 'power1.in' }, saw + 0.7);
  const few = keyPhrase(world, 'A *few* seconds', { x: GX, y: 830, size: 88 });
  fx.in(tl, few, cue('k9:seconds') - 0.5); fx.out(tl, few, cue("k9:didn't") - 0.2);
  lobe.blink(tl, saw + 1.2);
  // didn't? your eyes moved: Lobe's eyes dart
  const dd = cue("k9:didn't");
  const moved = keyPhrase(world, 'Eyes *moved?*', { x: GX, y: 830, size: 88 });
  fx.in(tl, moved, dd - 0.05); fx.out(tl, moved, cue('k9:works') - 0.35);
  [[-0.9, -0.1], [0.9, -0.5], [-0.6, 0.6], [0.9, -0.2]].forEach(([x, y], i) => lobe.lookTo(tl, cue('k9:moved') - 0.4 + i * 0.22, x, y, 0.08));
  ctx.sfx('tick', cue('k9:moved') - 0.4, { gain: 0.3 }); ctx.sfx('tick', cue('k9:moved') - 0.18, { gain: 0.3, pitch: 2 });
  // stay on the dot
  const stay = keyPhrase(world, '*Stay* on the dot', { x: GX, y: 830, size: 88 });
  fx.in(tl, stay, cue('k9:works') - 0.2); fx.out(tl, stay, K10 - 0.2);
  const dotX = GX, dotY = GY;
  const rr = rings(pickL, [[dotX, dotY], [dotX, dotY]], { color: C.sun, width: 7 });
  fx.rings(tl, rr, cue('k9:stay') - 0.05, { stagger: 0.18, r1: 20, r2: 90, dur: 0.7 });
  ctx.sfx('ding', cue('k9:stay'), { gain: 0.35 });
  lobe.lookTo(tl, cue('k9:works'), 0.9, -0.3);

  // ------------------------------------------------------------ k10: the first color; five more (6-slot tally)
  fx.out(tl, pic, K10 - 0.25, { to: 0.9 });
  tl.to(lobe, { x: 1660, y: 800, scale: 0.9, duration: 0.6, ease: 'power3.inOut' }, K10 - 0.2);
  const slots = [];
  const SW = 210, GAP = 40, x0 = 960 - (6 * SW + 5 * GAP) / 2 + SW / 2, SY = 430;
  for (let i = 0; i < 6; i++) {
    const x = x0 + i * (SW + GAP);
    const s = el('div', '', { width: SW + 'px', height: SW + 'px', borderRadius: '30px', background: C.ink3, boxShadow: '0 18px 30px rgba(2,4,14,.45), inset 3px 3px 0 rgba(120,140,255,.35)', overflow: 'hidden' });
    if (i === 0) { const m = landscapeCanvas('gray', { w: 380, h: 210, radius: 0 }); Object.assign(m.style, { position: 'absolute', left: '-75px', top: '0px', width: '380px', height: '210px' }); s.appendChild(m); }
    else s.appendChild(el('div', 't-display abs', { left: '0px', top: '42px', width: SW + 'px', textAlign: 'center', fontSize: '140px', lineHeight: '1', color: C.mute }, '?'));
    world.appendChild(s); place(s, x, SY); slots.push(s);
    fx.in(tl, s, K10 - 0.05 + i * 0.07, { dur: 0.34 });
  }
  ctx.sfx('pop', K10, { gain: 0.35 });
  const ringS = el('div', '', { width: SW + 24 + 'px', height: SW + 24 + 'px', borderRadius: '38px', border: `8px solid ${C.sun}` });
  world.appendChild(ringS); place(ringS, x0, SY); fx.in(tl, ringS, cue('k10:first') - 0.1, { from: 1.3, y: 0 });
  ctx.sfx('ding', cue('k10:first'), { gain: 0.4 });
  const num = label(world, '1', { x: x0, y: SY + 175, size: 64, cls: 't-display', color: C.sun }); fx.in(tl, num, cue('k10:first'));
  const five = keyPhrase(world, '*5* more', { x: 860, y: 790, size: 104 });
  fx.in(tl, five, cue('k10:Five') - 0.15); fx.out(tl, five, cue('k10:brain') - 0.55);
  const how = keyPhrase(world, 'How your *brain* makes color', { x: 860, y: 790, size: 96 });
  fx.in(tl, how, cue('k10:brain') - 0.4);
  slots.slice(1).forEach((s, i) => tl.to(s, { y: '-=16', duration: 0.16, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('k10:Five') + 0.1 + i * 0.08));
  lobe.lookTo(tl, K10, -0.9, -0.5); lobe.lookTo(tl, cue('k10:brain') - 0.1, -0.2, -0.2); lobe.blink(tl, cue('k10:brain') + 0.5);
  lobe.surprise(tl, cue('k10:color') - 0.05, 0.6);
}
