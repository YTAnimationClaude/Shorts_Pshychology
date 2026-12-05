// Troxler fading (Troxler 1804; Martinez-Conde et al. 2004, 2006). Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook/promise/keep/stare  frame 0: "STARE AT THE CROSS", grey aperture with six soft pastel blobs around a small
//                             dark cross, "eyes here" arrow; progress bar under the aperture. Nothing moves on the stimulus.
//  2 gone                     "GOING GRAY?" then "NOW BLINK" (captions quiet).
//  3 back                     "THEY NEVER CHANGED" + rings around every blob (captions off).
//  4 name                     stimulus shrinks up; kicker + "TROXLER FADING" + chip (Troxler 1804).
//  5 quiet                    one nerve cell's spike trace: fast, slower, then flat ("QUIET"); Lobe enters bottom-left.
//  6 jumps                    an eye whose iris makes tiny jumps; each jump brings a burst back on the trace.
//  7 study                    schematic: eye-jump rate dips before the faded period and rises before it ends; chip (Neuron 2006).
//  8 blur                     sharp disc vs soft blob, both jump; the sharp edge changes, the soft one fades first.
//  9 edit                     Lobe + "YOU DON'T SEE WHAT'S THERE." / "YOU SEE WHAT CHANGES." (captions off).
// 10 loop                     back to frame 0.
import { background, headline, label, kicker, chip, fx, canvas, arrow, Lobe, place, C, svg, clamp, lerp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'THE COLORS\nWILL *FADE*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const CX = 540, CY = 790;               // aperture centre
const AW = 900, AH = 800;               // aperture size
const GREY = '#9397A2';
const CROSS = '#1B1F30';
const BLUE = '#5468FF';
// pastel blobs, close to the grey's lightness so they fade easily
const BLOBS = [
  { a: -90, c: '#C9A2D8' }, { a: -30, c: '#E6A6A0' }, { a: 30, c: '#D6C38A' },
  { a: 90, c: '#8FC7B0' }, { a: 150, c: '#93B6E2' }, { a: 210, c: '#E3A9C6' },
];
const BRX = 290, BRY = 262, BR = 175;   // blob ring radii and blob radius

function defs() {
  const grads = BLOBS.map((b, i) => svg('radialGradient', { id: 'tb' + i }, [
    svg('stop', { offset: '0%', 'stop-color': b.c, 'stop-opacity': 1 }),
    svg('stop', { offset: '35%', 'stop-color': b.c, 'stop-opacity': 0.85 }),
    svg('stop', { offset: '70%', 'stop-color': b.c, 'stop-opacity': 0.3 }),
    svg('stop', { offset: '100%', 'stop-color': b.c, 'stop-opacity': 0 }),
  ]));
  document.body.appendChild(svg('svg', { width: 0, height: 0, style: 'position:absolute' }, [svg('defs', {}, grads)]));
}

function stimulus(parent) {
  const s = svg('svg', { width: AW, height: AH, viewBox: `${-AW / 2} ${-AH / 2} ${AW} ${AH}` });
  s.style.overflow = 'visible';
  s.appendChild(svg('defs', {}, [svg('clipPath', { id: 'apclip' }, [svg('rect', { x: -AW / 2, y: -AH / 2, width: AW, height: AH, rx: 46 })])]));
  s.appendChild(svg('rect', { x: -AW / 2 - 14, y: -AH / 2 - 14, width: AW + 28, height: AH + 28, rx: 58, fill: 'rgba(84,104,255,.18)' }));
  const inner = svg('g', { 'clip-path': 'url(#apclip)' });
  inner.appendChild(svg('rect', { x: -AW / 2, y: -AH / 2, width: AW, height: AH, fill: GREY }));
  const pts = [];
  const blobs = BLOBS.map((b, i) => {
    const r = b.a * Math.PI / 180, x = Math.cos(r) * BRX, y = Math.sin(r) * BRY;
    pts.push([x, y]);
    const n = svg('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: BR, fill: `url(#tb${i})` });
    inner.appendChild(n); return n;
  });
  s.appendChild(inner);
  s.appendChild(svg('rect', { x: -AW / 2, y: -AH / 2, width: AW, height: AH, rx: 46, fill: 'none', stroke: C.line, 'stroke-width': 5 }));
  s.appendChild(svg('path', { d: 'M-26 0H26M0 -26V26', stroke: CROSS, 'stroke-width': 9, 'stroke-linecap': 'round', fill: 'none' }));
  parent.appendChild(s); place(s, CX, CY);
  s.blobs = blobs; s.pts = pts;
  return s;
}

function pulseRing(svgRoot, x, y, color = C.sun) {
  const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: color, 'stroke-width': 7, opacity: 0 });
  svgRoot.appendChild(c); return c;
}
function ringPulse(tl, c, at, { r1 = 40, r2 = 110, dur = 0.55 } = {}) {
  tl.fromTo(c, { attr: { r: r1 }, opacity: 0.95 }, { attr: { r: r2 }, opacity: 0, duration: dur, ease: 'power2.out', immediateRender: false }, at);
}
// spike-train path along y from x0 to x1; spikes = [[x, height], ...]
function spikePath(x0, x1, y, spikes) {
  let d = `M${x0} ${y}`;
  for (const [x, h] of spikes) d += ` L${x - 7} ${y} L${x - 2} ${y - h} L${x + 3} ${y + h * 0.28} L${x + 7} ${y}`;
  return d + ` L${x1} ${y}`;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  defs();
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: the test (frame 0)
  const stim = stimulus(L);
  const h1 = headline(L, 'STARE AT THE *CROSS*', { y: 250, size: 96 });
  const sub = label(L, "don't move your eyes", { y: 340, size: 42, color: C.mute });
  const eyesLbl = label(L, 'eyes here', { x: 815, y: 455, size: 44, color: C.coral, cls: 't-display' });
  Object.assign(eyesLbl.style, { background: C.ink, padding: '4px 22px 8px', borderRadius: '30px' });
  const eyesArrow = arrow(over, 760, 500, CX + 34, CY - 34, { color: C.coral, width: 11, bend: 0.18 });
  const blobRings = stim.pts.map(([x, y]) => pulseRing(over, CX + x, CY + y));

  // progress bar while the viewer stares
  const BX0 = CX - AW / 2 + 40, BX1 = CX + AW / 2 - 40, BY = CY + AH / 2 + 36;
  const track = svg('line', { x1: BX0, y1: BY, x2: BX1, y2: BY, stroke: 'rgba(244,241,234,.14)', 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0 });
  const bar = svg('line', { x1: BX0, y1: BY, x2: BX0, y2: BY, stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0 });
  over.appendChild(track); over.appendChild(bar);
  const tBar0 = cue('promise:drain'), tBar1 = cue('gone:blink');
  ctx.onFrame((t) => {
    const p = clamp((t - tBar0) / (tBar1 - tBar0));
    const o = (clamp((t - tBar0) * 4) * clamp((tBar1 + 0.4 - t) * 3)).toFixed(3);
    bar.setAttribute('x2', (BX0 + (BX1 - BX0) * p).toFixed(1));
    bar.setAttribute('opacity', (0.55 * o).toFixed(3)); track.setAttribute('opacity', o);
  });
  tl.to([eyesArrow, eyesLbl], { autoAlpha: 0, duration: 0.3 }, cue('promise') - 0.15);
  ctx.sfx('rise', cue('gone') - 3.0, { gain: 0.8 });

  // ---------------------------------------------------------- phase 2: going gray? now blink
  const hG = headline(L, 'GOING *GRAY?*', { y: 250, size: 100 });
  const hB = headline(L, 'NOW *BLINK*', { y: 250, size: 108 });
  gsap.set([hG, hB], { autoAlpha: 0 });
  fx.out(tl, h1, cue('gone') - 0.12); fx.out(tl, sub, cue('gone') - 0.12);
  fx.words(tl, hG, cue('gone') - 0.05);
  ctx.sfx('swish', cue('gone') - 0.1, { gain: 0.5 });
  fx.out(tl, hG, cue('gone:Now') - 0.15);
  fx.words(tl, hB, cue('gone:Now') - 0.08);
  ctx.sfx('pop', cue('gone:blink') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 3: they never changed
  const hN = headline(L, 'THEY NEVER *CHANGED*', { y: 250, size: 96 });
  gsap.set(hN, { autoAlpha: 0 });
  fx.out(tl, hB, cue('back') - 0.15);
  fx.words(tl, hN, cue('back') - 0.05);
  blobRings.forEach((c, i) => ringPulse(tl, c, cue('back') + i * 0.08, { r1: 60, r2: 190 }));
  ctx.sfx('ding', cue('back'), { gain: 0.8 });
  ctx.sfx('thud', cue('back:changed') - 0.05, { gain: 0.8 });

  // ---------------------------------------------------------- phase 4: the name
  const tName = cue('name');
  fx.out(tl, hN, tName - 0.2);
  tl.to(stim, { scale: 0.55, y: 560, duration: 0.65, ease: ctx.EASE.move }, tName - 0.15);
  ctx.sfx('whoosh', tName - 0.15, { gain: 0.7 });
  const k1 = kicker(L, 'IT HAS A NAME', { y: 850 });
  const h3 = headline(L, 'TROXLER\n*FADING*', { y: 985, size: 128 });
  const c1 = chip(L, 'Troxler · Ophthalmologische Bibliothek · 1804', { y: 1172 });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, h3, cue('name:Troxler') - 0.1, { stagger: 0.16 });
  fx.in(tl, c1, cue('name:1804') - 0.15);
  ctx.sfx('thud', cue('name:fading') - 0.05, { gain: 0.6 });
  ctx.sfx('tick', cue('name:1804') - 0.15, { gain: 0.8 });

  // ---------------------------------------------------------- phase 5: cells go quiet
  const tQ = cue('quiet');
  for (const n of [k1, h3, c1, stim]) fx.out(tl, n, tQ - 0.22);
  ctx.sfx('swish', tQ - 0.2, { gain: 0.6 });
  const TX0 = 150, TX1 = 930, TY = 700;
  const k2 = kicker(L, 'ONE NERVE CELL, SAME IMAGE', { y: 420 });
  const qSpikes = []; for (let x = 170, g = 24; x < 720; x += g, g *= 1.17) qSpikes.push([Math.round(x), 150]);
  const qBase = svg('line', { x1: TX0, y1: TY, x2: TX1, y2: TY, stroke: 'rgba(244,241,234,.12)', 'stroke-width': 4 });
  const qTrace = svg('path', { d: spikePath(TX0, TX1, TY, qSpikes), stroke: C.sun, 'stroke-width': 7, 'stroke-linejoin': 'round', fill: 'none' });
  const qClipRect = svg('rect', { x: TX0 - 10, y: TY - 200, width: 0, height: 320 });
  over.appendChild(svg('defs', {}, [svg('clipPath', { id: 'qclip' }, [qClipRect])]));
  const qG = svg('g', {}, [qBase, svg('g', { 'clip-path': 'url(#qclip)' }, [qTrace])]);
  over.appendChild(qG);
  const firing = label(L, 'FIRING', { x: 250, y: 500, size: 50, color: C.sun, cls: 't-display' });
  const quietL = label(L, 'QUIET', { x: 830, y: 600, size: 56, color: C.coral, cls: 't-display' });
  const lobe = Lobe(L, { x: 190, y: 1030, size: 200 });
  lobe.idle(ctx);
  const tQ0 = cue('quiet:Nerve') - 0.05, tQ1 = cue('quiet:changes.end');
  fx.in(tl, k2, tQ + 0.02);
  fx.fadeIn(tl, qG, tQ + 0.05, 0.2);
  fx.in(tl, firing, cue('quiet:Nerve'));
  fx.in(tl, lobe, cue('quiet:vision') - 0.1, { from: 0.4 });
  ctx.sfx('pop', cue('quiet:vision') - 0.1, { gain: 0.6 });
  lobe.look(0.8, -0.8);
  fx.in(tl, quietL, cue('quiet:quiet') - 0.1);
  lobe.squint(tl, cue('quiet:quiet'), 0.8);
  ctx.sfx('drop', cue('quiet:quiet') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 6: tiny jumps refresh the image
  const tJ = cue('jumps');
  for (const n of [k2, firing, quietL]) fx.out(tl, n, tJ - 0.22);
  fx.fadeOut(tl, qG, tJ - 0.22, 0.2);
  ctx.sfx('whoosh', tJ - 0.2, { gain: 0.6 });
  const EX = 540, EY = 540;
  const eye = svg('svg', { width: 420, height: 260, viewBox: '-210 -130 420 260' });
  eye.style.overflow = 'visible';
  eye.appendChild(svg('defs', {}, [svg('clipPath', { id: 'eyeclip' }, [svg('ellipse', { cx: 0, cy: 0, rx: 180, ry: 100 })])]));
  const iris = svg('g', {}, [svg('circle', { cx: 0, cy: 0, r: 64, fill: BLUE }), svg('circle', { cx: 0, cy: 0, r: 30, fill: C.ink }), svg('circle', { cx: 16, cy: -18, r: 10, fill: C.paper, opacity: 0.85 })]);
  eye.appendChild(svg('ellipse', { cx: 0, cy: 0, rx: 180, ry: 100, fill: C.paper }));
  eye.appendChild(svg('g', { 'clip-path': 'url(#eyeclip)' }, [iris]));
  L.appendChild(eye); place(eye, EX, EY);
  const jumpsL = label(L, 'TINY JUMPS', { x: 540, y: 400, size: 54, color: C.sun, cls: 't-display' });
  // jump times and iris offsets (seeded, so every worker draws the same)
  const r = ctx.rng(11);
  const tJs = cue('jumps:tiny') - 0.05, tJe = cue('jumps.end') + 0.1;
  const jumps = []; for (let t = tJs; t < tJe - 0.15; t += 0.5 + r() * 0.16) jumps.push({ t, dx: (r() - 0.5) * 34, dy: (r() - 0.5) * 20 });
  const tTr0 = tJ + 0.05, tTr1 = tJe;
  const xAt = (t) => TX0 + (TX1 - TX0) * clamp((t - tTr0) / (tTr1 - tTr0));
  const jSpikes = []; for (const j of jumps) { const x = xAt(j.t); jSpikes.push([x + 10, 150], [x + 30, 115], [x + 52, 80]); }
  const JY = 860;
  const jBase = svg('line', { x1: TX0, y1: JY, x2: TX1, y2: JY, stroke: 'rgba(244,241,234,.12)', 'stroke-width': 4 });
  const jTrace = svg('path', { d: spikePath(TX0, TX1, JY, jSpikes.filter(([x]) => x < TX1 - 10)), stroke: C.sun, 'stroke-width': 7, 'stroke-linejoin': 'round', fill: 'none' });
  const jClipRect = svg('rect', { x: TX0 - 10, y: JY - 200, width: 0, height: 320 });
  over.appendChild(svg('defs', {}, [svg('clipPath', { id: 'jclip' }, [jClipRect])]));
  const jG = svg('g', {}, [jBase, svg('g', { 'clip-path': 'url(#jclip)' }, [jTrace])]);
  over.appendChild(jG);
  const fires = label(L, 'FIRES AGAIN', { x: 540, y: 1010, size: 50, color: C.sun, cls: 't-display' });
  ctx.onFrame((t) => {
    qClipRect.setAttribute('width', (20 + (TX1 - TX0) * clamp((t - tQ0) / (tQ1 - tQ0))).toFixed(1));
    jClipRect.setAttribute('width', (xAt(t) - TX0 + 20).toFixed(1));
    let px = 0, py = 0;
    for (let i = 0; i < jumps.length; i++) {
      const j = jumps[i]; if (t < j.t) break;
      const k = clamp((t - j.t) / 0.06), p0 = i ? jumps[i - 1] : { dx: 0, dy: 0 };
      px = lerp(p0.dx, j.dx, k); py = lerp(p0.dy, j.dy, k);
    }
    iris.setAttribute('transform', `translate(${px.toFixed(2)} ${py.toFixed(2)})`);
  });
  fx.in(tl, eye, tJ + 0.02, { from: 0.8 });
  fx.fadeIn(tl, jG, tJ + 0.1, 0.2);
  ctx.sfx('pop', tJ + 0.02, { gain: 0.6 });
  fx.in(tl, jumpsL, cue('jumps:jumps') - 0.1);
  lobe.lookTo(tl, cue('jumps:eyes') - 0.1, 0.9, -0.9, 0.3);
  fx.in(tl, fires, cue('jumps:refreshes') - 0.1);
  ctx.sfx('tick', cue('jumps:refreshes') - 0.1, { gain: 0.7 });
  lobe.blink(tl, cue('jumps:image'));

  // ---------------------------------------------------------- phase 7: the study (schematic)
  const tS = cue('study');
  for (const n of [eye, jumpsL, fires]) fx.out(tl, n, tS - 0.22);
  fx.fadeOut(tl, jG, tS - 0.22, 0.2);
  ctx.sfx('swish', tS - 0.2, { gain: 0.6 });
  const k3 = kicker(L, 'EYE JUMPS PER SECOND', { y: 420 });
  const GX0 = 170, GX1 = 920, GHI = 560, GLO = 820, GB = 880;
  const band = svg('rect', { x: 470, y: 500, width: 240, height: GB - 500, rx: 18, fill: 'rgba(255,90,78,.16)', opacity: 0 });
  const axis = svg('line', { x1: GX0, y1: GB, x2: GX1, y2: GB, stroke: 'rgba(244,241,234,.3)', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0 });
  const lineA = svg('path', { d: `M${GX0} ${GHI + 10} C260 ${GHI - 20} 330 ${GHI + 20} 380 ${GHI + 10} C420 ${GHI} 430 ${GLO} 470 ${GLO} C520 ${GLO + 10} 560 ${GLO - 10} 605 ${GLO}`, stroke: C.sun, 'stroke-width': 9, 'stroke-linecap': 'round', fill: 'none' });
  const lineB = svg('path', { d: `M605 ${GLO} C640 ${GLO} 650 ${GHI} 690 ${GHI} C760 ${GHI - 15} 840 ${GHI + 20} ${GX1} ${GHI}`, stroke: C.sun, 'stroke-width': 9, 'stroke-linecap': 'round', fill: 'none' });
  over.append(band, axis, lineA, lineB);
  gsap.set([lineA, lineB], { autoAlpha: 0 });
  const fadedL = label(L, 'FADED', { x: 590, y: 540, size: 48, color: C.coral, cls: 't-display' });
  const slowL = label(L, 'SLOWER', { x: 330, y: 760, size: 44, color: C.paper, cls: 't-display' });
  const fastL = label(L, 'FASTER', { x: 820, y: 640, size: 44, color: C.paper, cls: 't-display' });
  const c2 = chip(L, 'Martinez-Conde et al. · Neuron · 2006', { y: 1172 });
  fx.in(tl, k3, tS + 0.02); fx.fadeIn(tl, axis, tS + 0.05, 0.2);
  fx.in(tl, c2, cue('study:study') - 0.15); ctx.sfx('tick', cue('study:study') - 0.15, { gain: 0.8 });
  tl.set(lineA, { autoAlpha: 1 }, cue('study:jumps') - 0.1);
  fx.draw(tl, lineA, cue('study:jumps') - 0.1, 1.2);
  fx.in(tl, slowL, cue('study:slowed') - 0.05);
  tl.to(band, { opacity: 1, duration: 0.3 }, cue('study:faded') - 0.1);
  fx.in(tl, fadedL, cue('study:faded') - 0.1);
  ctx.sfx('drop', cue('study:faded') - 0.1, { gain: 0.6 });
  tl.set(lineB, { autoAlpha: 1 }, cue('study:sped') - 0.1);
  fx.draw(tl, lineB, cue('study:sped') - 0.1, 0.8);
  fx.in(tl, fastL, cue('study:up') - 0.05);
  ctx.sfx('rise', cue('study:sped') - 0.1, { gain: 0.5 });
  lobe.lookTo(tl, cue('study:slowed'), 0.6, -0.9, 0.3);
  lobe.surprise(tl, cue('study:sped'), 0.4);

  // ---------------------------------------------------------- phase 8: why blurry blobs
  const tB = cue('blur');
  for (const n of [k3, fadedL, slowL, fastL, c2]) fx.out(tl, n, tB - 0.22);
  fx.fadeOut(tl, [band, axis, lineA, lineB], tB - 0.22, 0.2);
  ctx.sfx('whoosh', tB - 0.2, { gain: 0.6 });
  const mini = (x, soft) => {
    const s = svg('svg', { width: 380, height: 380, viewBox: '-190 -190 380 380' });
    s.style.overflow = 'visible';
    const id = soft ? 'msoft' : 'msharp';
    s.appendChild(svg('defs', {}, [svg('clipPath', { id }, [svg('rect', { x: -190, y: -190, width: 380, height: 380, rx: 36 })])]));
    const g = svg('g', {});
    const shape = soft ? svg('circle', { cx: 0, cy: 0, r: 160, fill: 'url(#tb4)' }) : svg('circle', { cx: 0, cy: 0, r: 100, fill: BLOBS[4].c });
    const edge = svg('circle', { cx: 0, cy: 0, r: 100, fill: 'none', stroke: C.sun, 'stroke-width': 8, opacity: 0 });
    g.appendChild(shape); if (!soft) g.appendChild(edge);
    s.appendChild(svg('g', { 'clip-path': `url(#${id})` }, [svg('rect', { x: -190, y: -190, width: 380, height: 380, fill: GREY }), g]));
    s.appendChild(svg('path', { d: 'M-16 0H16M0 -16V16', stroke: CROSS, 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0 }));
    L.appendChild(s); place(s, x, 680);
    s.g = g; s.shape = shape; s.edge = edge; return s;
  };
  const mS = mini(300, false), mB = mini(780, true);
  const k4 = kicker(L, 'WHY BLURRY BLOBS?', { y: 420 });
  const sharpL = label(L, 'SHARP', { x: 300, y: 920, size: 50, color: C.paper, cls: 't-display' });
  const softL = label(L, 'SOFT', { x: 780, y: 920, size: 50, color: C.paper, cls: 't-display' });
  const fadesL = label(L, 'FADES FIRST', { x: 780, y: 990, size: 46, color: C.coral, cls: 't-display' });
  fx.in(tl, k4, tB + 0.02);
  fx.in(tl, mS, cue('blur:Soft') - 0.05, { from: 0.85 }); fx.in(tl, sharpL, cue('blur:Soft'));
  fx.in(tl, mB, cue('blur:blurry') - 0.1, { from: 0.85 }); fx.in(tl, softL, cue('blur:blurry') - 0.05);
  ctx.sfx('pop', cue('blur:Soft') - 0.05, { gain: 0.5 }); ctx.sfx('pop', cue('blur:blurry') - 0.1, { gain: 0.5, pitch: 3 });
  tl.to(lobe, { x: 540, y: 1060, scale: 0.85, duration: 0.5, ease: ctx.EASE.move }, tB);
  lobe.lookTo(tl, tB + 0.3, 0, -0.9, 0.3);
  const tJump = cue('blur:jump') - 0.08;
  for (const [dt, dx] of [[0, 22], [0.45, -6]]) {
    tl.to([mS.g, mB.g], { x: dx, duration: 0.06, ease: 'power2.out' }, tJump + dt);
  }
  tl.fromTo(mS.edge, { opacity: 1 }, { opacity: 0, duration: 0.4, immediateRender: false }, tJump);
  tl.fromTo(mS.edge, { opacity: 0.8 }, { opacity: 0, duration: 0.35, immediateRender: false }, tJump + 0.45);
  ctx.sfx('tick', tJump, { gain: 0.5 });
  const tFade = cue('blur:fade') - 0.1;
  tl.to(mB.shape, { opacity: 0.12, duration: 1.0, ease: 'power1.inOut' }, tFade);
  fx.in(tl, fadesL, tFade);
  lobe.lookTo(tl, tFade, 0.9, -0.6, 0.3);
  lobe.squint(tl, tFade + 0.2, 0.6);
  ctx.sfx('drop', tFade, { gain: 0.6 });

  // ---------------------------------------------------------- phase 9: the line
  const tEdit = cue('edit');
  for (const n of [k4, mS, mB, sharpL, softL, fadesL]) fx.out(tl, n, tEdit - 0.22);
  tl.to(lobe, { x: 540, y: 520, scale: 1.25, duration: 0.55, ease: ctx.EASE.move }, tEdit - 0.2);
  lobe.lookTo(tl, tEdit, 0, 0.7, 0.3);
  ctx.sfx('swish', tEdit - 0.2, { gain: 0.6 });
  const h4 = headline(L, "YOU DON'T SEE\nWHAT'S THERE.", { y: 800, size: 100, color: C.mute });
  const h5 = headline(L, 'YOU SEE WHAT\n*CHANGES.*', { y: 1060, size: 122 });
  fx.words(tl, h4, tEdit, { stagger: 0.08 });
  fx.words(tl, h5, cue('edit:You#2') - 0.08, { stagger: 0.1 });
  ctx.sfx('thud', cue('edit:changes') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('edit:changes') + 0.3);

  // ---------------------------------------------------------- loop back to frame 0
  const tLoop = cue('loop');
  for (const n of [h4, h5, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.set(stim, { x: CX, y: CY, scale: 0.6 }, tLoop - 0.05);
  tl.to(stim, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tLoop);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 250, duration: 0.3 }, tLoop + 0.2);
  tl.to(sub, { autoAlpha: 1, scale: 1, y: 340, duration: 0.3 }, tLoop + 0.25);
  tl.to([eyesArrow, eyesLbl], { autoAlpha: 1, duration: 0.25 }, END - 0.32);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
}
