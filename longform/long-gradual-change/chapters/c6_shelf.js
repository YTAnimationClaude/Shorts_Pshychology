// Chapter 6: the reveal and the ending. r1 the shelf (state from shelfP, ~0.98), the mug ringed: "did it change?";
// r2 "it didn't" (mint), then the shelf slides left and shows p = 0 ("SECOND 1"); on "now" a copy at p = 1 appears on
// the right ("NOW"). r3 rings on the plant, the sky, the clock spot (dashed where the clock was). r4 the two merge into
// one shelf at the default placement; rh plays p 0 -> 1 sped up (power1.inOut). r5-r6 Lobe: you watched the mug;
// seeing is checking. r7 echoes frame 0 of c1: the shelf at p = 1, Lobe looking at the ringed mug.
import { C, el, svg, lerp } from '/engine/js/core.js';
import { background, headline, label, keyPhrase, Lobe, fx, svgLayer, canvas2d } from '/engine/js/kit.js';
import { drawShelf, shelfP, SHELF, mugAt } from './lib/shelf.js';
import { sm, ramp } from './lib/c16_parts.js';

const S2 = 0.86, LX = 520, RX = 1400, Y2 = 650;    // the side-by-side placement

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const world = ctx.layer('world', 10), over = ctx.layer('over', 20), ui = ctx.layer('ui', 40);
  for (const l of [world, over, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  // ------------------------------------------------------------ anchors
  const SL = cue('r2:first') - 0.2, SLD = 0.85;               // slide to the left copy (p -> 0)
  const NOW = cue('r2:now') - 0.2;                             // right copy (p = 1) appears
  const MG = cue("r4:Here's") - 0.2, MGD = 0.85;               // merge back to one shelf
  const RH = cue('rh'), RHE = ctx.beat('rh').e;                // sped-up replay

  // ------------------------------------------------------------ the shelf(s): one pure function of t
  const cv = canvas2d(world);
  const io = (u) => (1 - Math.cos(Math.PI * u)) / 2;          // power1.inOut-like
  ctx.onFrame((t) => {
    const g = cv.g; g.clearRect(0, 0, 1920, 1080);
    if (t < SL) {                                              // one shelf, the live state
      drawShelf(g, shelfP(ctx, t), { alpha: ramp(t, 0, 0.35) });
      return;
    }
    if (t < MG) {
      // left copy: slides from the default placement to the left, its state cross-fades to p = 0
      const k = sm(ramp(t, SL, SLD)), e = io(ramp(t, SL, SLD));
      const L = { x: lerp(SHELF.X, LX, e), y: lerp(SHELF.Y, Y2, e), s: lerp(SHELF.S, S2, e) };
      drawShelf(g, 0, L);
      if (k < 1) drawShelf(g, shelfP(ctx, t), { ...L, alpha: 1 - k });
      // right copy (p = 1)
      const a = ramp(t, NOW, 0.45);
      if (a > 0) { const s = S2 * (0.9 + 0.1 * sm(a)); drawShelf(g, 1, { x: RX, y: Y2 + 20 * (1 - sm(a)), s, alpha: a }); }
      return;
    }
    // merge: the left copy (p = 0) moves back to the default placement, the right one (p = 1) joins it and fades
    const e = io(ramp(t, MG, MGD)), k = ramp(t, MG + 0.1, MGD);
    const p = t < RH ? 0 : t < RHE ? io(ramp(t, RH, RHE - RH)) : 1;
    drawShelf(g, p, { x: lerp(LX, SHELF.X, e), y: lerp(Y2, SHELF.Y, e), s: lerp(S2, SHELF.S, e) });
    if (k < 1) drawShelf(g, 1, { x: lerp(RX, SHELF.X, e), y: lerp(Y2, SHELF.Y, e), s: lerp(S2, SHELF.S, e), alpha: 1 - k });
  });

  // ------------------------------------------------------------ rings (svg, over the shelf)
  const rs = svgLayer(over);
  const M = mugAt();
  const mugRing = (at, out) => {
    const c = svg('circle', { cx: M.x, cy: M.y + 4, r: 112, fill: 'none', stroke: C.sun, 'stroke-width': 9, 'stroke-linecap': 'round', transform: `rotate(-90 ${M.x} ${M.y + 4})` });
    rs.appendChild(c); gsap.set(c, { opacity: 0 }); tl.to(c, { opacity: 1, duration: 0.05 }, at); fx.draw(tl, c, at, 0.5);
    if (out != null) tl.to(c, { opacity: 0, duration: 0.25 }, out);
    ctx.sfx('swish', at, { gain: 0.3 });
    return c;
  };
  mugRing(cue('r1:mug') - 0.25, SL - 0.25);
  // r3: plant, sky, clock on both copies (scene units -> screen)
  const at = (X, sx, sy) => [X + sx * S2, Y2 + sy * S2];
  const ell = (X, sx, sy, rx, ry, when, { dash = false } = {}) => {
    const [cx, cy] = at(X, sx, sy);
    const e = svg('ellipse', { cx, cy, rx: rx * S2, ry: ry * S2, fill: 'none', stroke: C.sun, 'stroke-width': dash ? 7 : 9, 'stroke-linecap': 'round', ...(dash ? { 'stroke-dasharray': '18 14' } : {}) });
    rs.appendChild(e); gsap.set(e, { opacity: 0 });
    if (dash) tl.to(e, { opacity: 1, duration: 0.35 }, when); else { tl.to(e, { opacity: 1, duration: 0.05 }, when); fx.draw(tl, e, when, 0.45); }
    tl.to(e, { opacity: 0, duration: 0.3 }, MG - 0.3);
    return e;
  };
  const tP = cue('r3:plant') - 0.15, tS = cue('r3:sky') - 0.15, tC = cue('r3:clock') - 0.15;
  ell(LX, -342, -118, 120, 140, tP); ell(RX, -338, -190, 150, 215, tP + 0.15);
  ell(LX, -75, -324, 190, 135, tS); ell(RX, -75, -324, 190, 135, tS + 0.15);
  ell(LX, 326, -86, 92, 92, tC); ell(RX, 326, -86, 70, 70, tC + 0.15, { dash: true });
  ctx.sfx('swish', tP, { gain: 0.3 }); ctx.sfx('swish', tS, { gain: 0.3, pitch: 2 }); ctx.sfx('swish', tC, { gain: 0.3, pitch: 4 });

  // ------------------------------------------------------------ Lobe
  const lobe = Lobe(world, { x: 520, y: 650, size: 300 }); lobe.idle(ctx); lobe.look(1, -0.1);
  gsap.set(lobe, { autoAlpha: 0 }); tl.to(lobe, { autoAlpha: 1, duration: 0.35, ease: 'none' }, 0);
  lobe.blink(tl, 1.0); lobe.lookTo(tl, cue('r1:Did') - 0.1, 0.1, 0); lobe.surprise(tl, cue('r1:change'), 0.6);
  lobe.lookTo(tl, cue('r2') - 0.1, 1, 0.05); lobe.blink(tl, cue('r2:once'));
  tl.to(lobe, { autoAlpha: 0, duration: 0.3, ease: 'none' }, SL - 0.1);
  tl.to(lobe, { autoAlpha: 1, duration: 0.4, ease: 'none' }, MG + MGD - 0.2);
  lobe.lookTo(tl, MG + 0.5, 1, -0.4); lobe.blink(tl, RH + 1.5); lobe.lookTo(tl, RH + 2.5, 1, -0.1); lobe.blink(tl, RHE - 0.6);
  lobe.lookTo(tl, cue('r5:didn\'t') - 0.1, 0, 0.05); lobe.blink(tl, cue('r5:asked'));
  lobe.lookTo(tl, cue('r5:watched') - 0.1, 1, 0.05); lobe.squint(tl, cue('r5:filled'), 1.0, 0.35);
  lobe.lookTo(tl, cue('r6') - 0.1, 0, 0); lobe.blink(tl, cue('r6:checking') + 0.4);
  lobe.lookTo(tl, cue('r6:only') - 0.1, 1, 0.05); lobe.blink(tl, cue('r7') + 0.2);

  // ------------------------------------------------------------ r1-r2: did it change? it didn't
  const q = headline(world, '*?*', { x: 760, y: 420, size: 180, width: 200 }); fx.in(tl, q, cue('r1:Did') - 0.1); fx.out(tl, q, cue('r2') - 0.1);
  ctx.sfx('pop', cue('r1:Did') - 0.1, { gain: 0.4, pitch: 3 });
  const never = el('div', 'layer'); ui.appendChild(never);
  const kN = keyPhrase(never, 'Mug: never *changed*', { x: 1010, y: 150, size: 84 });
  const ck = svgLayer(never); const ckP = svg('path', { d: 'M 520 150 L 556 188 L 622 110', fill: 'none', stroke: C.mint, 'stroke-width': 18, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); ck.appendChild(ckP);
  fx.in(tl, kN, cue("r2:didn't") - 0.15); gsap.set(ckP, { opacity: 0 }); tl.to(ckP, { opacity: 1, duration: 0.05 }, cue("r2:didn't") - 0.05); fx.draw(tl, ckP, cue("r2:didn't") - 0.05, 0.3);
  fx.out(tl, never, SL - 0.2); ctx.sfx('ding', cue("r2:didn't"), { gain: 0.35 });
  // the two labels
  const lA = label(ui, 'SECOND 1', { x: LX, y: 205, size: 56, color: C.cyan, cls: 't-mono' }), lB = label(ui, 'NOW', { x: RX, y: 205, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lA, cue('r2:second') - 0.1); fx.in(tl, lB, NOW + 0.05); fx.out(tl, lA, MG - 0.2); fx.out(tl, lB, MG - 0.2);
  ctx.sfx('whoosh', SL, { gain: 0.35 }); ctx.sfx('pop', NOW, { gain: 0.4 });

  // ------------------------------------------------------------ r3-r4: what changed, the whole video
  const KY = 900;
  const kp = (text, a, b) => { const n = keyPhrase(ui, text, { x: 960, y: KY, size: 88 }); fx.in(tl, n, a); fx.out(tl, n, b); return n; };
  kp('Plant *grew*', tP, tS - 0.15);
  kp('*Sunset*', tS + 0.05, tC - 0.15);
  kp('Clock *gone*', tC + 0.05, cue('r4') - 0.15);
  kp('The *whole* video', cue('r4:whole') - 0.15, cue('r4:every') - 0.15);
  kp('Every time you *looked*', cue('r4:every') - 0.1, MG - 0.15);
  const sped = label(ui, 'SPED UP', { x: 1700, y: 120, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, sped, cue('r4:sped') - 0.15); fx.out(tl, sped, RHE + 0.2);
  ctx.sfx('whoosh', MG, { gain: 0.4 }); ctx.sfx('rise', RH, { gain: 0.3 }); ctx.sfx('ding', RHE - 0.05, { gain: 0.3 });

  // ------------------------------------------------------------ r5-r6: you watched the mug; seeing is checking
  const br = svg('rect', { x: 840, y: 230, width: 900, height: 590, rx: 28, fill: 'none', stroke: C.cyan, 'stroke-width': 6, 'stroke-dasharray': '22 16', opacity: 0 }); rs.appendChild(br);
  tl.to(br, { opacity: 0.9, duration: 0.3 }, cue('r5:whole') - 0.15); tl.to(br, { opacity: 0, duration: 0.25 }, cue("r5:didn't") - 0.1);
  const lW = label(ui, 'the whole shelf', { x: 1290, y: 880, size: 52, color: C.cyan, cls: 't-body' }); fx.in(tl, lW, cue('r5:whole') - 0.1); fx.out(tl, lW, cue("r5:didn't") - 0.1);
  mugRing(cue('r5:watched') - 0.2, cue('r6') - 0.2);
  kp('You watched the *mug*', cue('r5:watched') - 0.1, cue('r5:filled') - 0.2);
  kp('Filled in the *rest*', cue('r5:filled') - 0.1, cue('r6') - 0.2);
  const rec = el('div', 'abs'); ui.appendChild(rec);
  const recT = label(rec, 'REC', { x: 556, y: 300, size: 64, color: C.coral, cls: 't-mono' });
  const recS = svgLayer(rec); recS.appendChild(svg('circle', { cx: 450, cy: 300, r: 20, fill: C.coral }));
  const strike = svg('line', { x1: 410, y1: 340, x2: 640, y2: 258, stroke: C.paper, 'stroke-width': 10, 'stroke-linecap': 'round' }); recS.appendChild(strike);
  fx.in(tl, rec, cue('r6:recording') - 0.15); gsap.set(strike, { opacity: 0 }); tl.to(strike, { opacity: 1, duration: 0.05 }, cue("r6:It's") - 0.2); fx.draw(tl, strike, cue("r6:It's") - 0.2, 0.25);
  fx.out(tl, rec, cue('r7') - 0.2);
  kp('Seeing is *checking*', cue('r6:checking') - 0.12, cue('r7') - 0.2);
  ctx.sfx('thud', cue("r6:It's") - 0.15, { gain: 0.35 });
  mugRing(cue('r6:only') - 0.15, cue('r7') - 0.25);

  // ------------------------------------------------------------ r7: the echo of frame 0
  mugRing(cue('r7:mug') - 0.35, null);
}
