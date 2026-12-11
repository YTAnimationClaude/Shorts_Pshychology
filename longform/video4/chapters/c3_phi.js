// Chapter 3 (Past 2 / 4): color phi, the cutaneous rabbit, sound-induced flashes.
// p1 the two dots shown once, labelled; p2 a still panel, the fixation cross, then the stimulus (a pure function of
// the 60 fps frame number): yellow at (760, 520) 9 frames, blank 3, cyan at (1160, 520) 9 frames, blank 60, repeat,
// from p2 + 0.6 s through the end of phi2 (only whole cycles). Two onsets per 1.35 s. Nothing else moves; the p3
// question fades in at the top. p4 "WHAT MANY PEOPLE SEE": a drawn dot sliding and turning yellow to cyan halfway.
// p5 every frame: three film cells (150 / 50 / 150 ms). p6-p7 a time arrow: the blue dot arrives last, an arrow goes
// back to the middle, "WRITTEN AFTERWARDS". p8 a forearm: taps at wrist and elbow, felt hops between. p9 one flash
// + two beeps -> "2 flashes?". p10 Lobe: it waits; several times a second it hides something bigger.
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, stageColors, stageProgress, label, keyPhrase, tag, card, Lobe, fx, svgLayer, arrow, canvas2d, thinkRing } from '/engine/js/kit.js';
import { scene, crossSvg, crossCanvas, discCanvas } from './lib/c23_parts.js';

// ---------------------------------------------------------------- stimulus (BRIEF: color phi)
export const PHI = { cx: 960, cy: 520, yx: 760, bx: 1160, r: 44, yOn: 9, gap: 3, bOn: 9, off: 60 };
PHI.cycle = PHI.yOn + PHI.gap + PHI.bOn + PHI.off;   // 81 frames = 1.35 s
// Which dot (if any) is on in a given frame of the stimulus: f = frames since the stimulus started.
export function phiState(f) {
  if (f < 0) return null;
  const c = f % PHI.cycle;
  if (c < PHI.yOn) return 'yellow';
  if (c >= PHI.yOn + PHI.gap && c < PHI.yOn + PHI.gap + PHI.bOn) return 'cyan';
  return null;
}

const sstep = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };
const mix = (a, b, u) => { const h = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); const A = h(a), B = h(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * u)).join(',')})`; };

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), calm = ctx.layer('calm', 25), stim = ctx.layer('stim', 30), ui = ctx.layer('ui', 40);
  for (const l of [world, lobeL, calm, stim, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  // ------------------------------------------------------------ timing anchors
  const P2 = cue('p2'), S = P2 + 0.6, E = ctx.beat('phi2').e;
  const FPS = 60, gf = (t) => Math.round((t + ctx.T0) * FPS);
  const f0 = gf(S), fEnd = gf(E);
  // only whole cycles: the last cycle drawn is one whose cyan dot ends at or before E
  const lastCycle = Math.floor((fEnd - f0 - (PHI.yOn + PHI.gap + PHI.bOn)) / PHI.cycle);
  const stimFrame = (t) => { const f = gf(t) - f0; if (f < 0 || Math.floor(f / PHI.cycle) > lastCycle) return -1; return f; };

  const t1 = tag(ui, 'Past 2 / 4'); fx.fadeIn(tl, t1, 0.3, 0.4); fx.fadeOut(tl, t1, P2 - 0.5, 0.3);
  const t2 = tag(ui, 'Past 2 / 4'); fx.fadeIn(tl, t2, E + 0.9, 0.4);

  // ------------------------------------------------------------ p1: the two dots, once, labelled
  const S1 = scene(world);
  const d1 = svgLayer(S1);
  const yDot = svg('circle', { cx: PHI.yx, cy: PHI.cy, r: PHI.r, fill: C.sun }), bDot = svg('circle', { cx: PHI.bx, cy: PHI.cy, r: PHI.r, fill: C.cyan });
  const yG = svg('g', {}, [yDot]), bG = svg('g', {}, [bDot]);
  for (const [g, x] of [[yG, PHI.yx], [bG, PHI.bx]]) { gsap.set(g, { svgOrigin: `${x} ${PHI.cy}` }); d1.appendChild(g); }
  const gapBox = svg('rect', { x: PHI.yx + 80, y: PHI.cy - 90, width: PHI.bx - PHI.yx - 160, height: 180, rx: 24, fill: 'none', stroke: 'rgba(244,241,234,.45)', 'stroke-width': 5, 'stroke-dasharray': '16 12', opacity: 0 });
  d1.appendChild(gapBox);
  gsap.set([yG, bG], { autoAlpha: 0 });
  tl.fromTo(yG, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, cue('p1:yellow') - 0.15);
  tl.fromTo(bG, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, cue('p1:blue') - 0.15);
  const lY = label(S1, 'YELLOW', { x: PHI.yx, y: 650, size: 48, color: C.sun, cls: 't-mono' }), lB = label(S1, 'BLUE', { x: PHI.bx, y: 650, size: 48, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lY, cue('p1:yellow')); fx.in(tl, lB, cue('p1:blue'));
  ctx.sfx('pop', cue('p1:yellow') - 0.1, { gain: 0.4 }); ctx.sfx('pop', cue('p1:blue') - 0.1, { gain: 0.4, pitch: 4 });
  // "one after the other": a slow, gentle pulse each (illustration only, no on/off flashing)
  tl.to(yG, { scale: 1.18, duration: 0.2, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('p1:flash') - 0.05);
  tl.to(bG, { scale: 1.18, duration: 0.2, ease: 'power2.out', yoyo: true, repeat: 1 }, cue('p1:after'));
  tl.to(gapBox, { opacity: 1, duration: 0.3 }, cue('p1:nothing') - 0.1);
  const lNo = label(S1, 'NOTHING', { x: PHI.cx, y: 390, size: 48, color: C.paper, cls: 't-mono' }); fx.in(tl, lNo, cue('p1:nothing') - 0.05);
  const lobe = Lobe(lobeL, { x: 0, y: 0, size: 230 }); gsap.set(lobe, { x: 1620, y: 760 }); lobe.idle(ctx); lobe.look(-0.9, -0.5);
  fx.in(tl, lobe, cue('p1') - 0.1, { dur: 0.4 });
  lobe.lookTo(tl, cue('p1:yellow'), -1, -0.6); lobe.lookTo(tl, cue('p1:blue'), -0.5, -0.6); lobe.blink(tl, cue('p1:They\'ll')); lobe.lookTo(tl, cue('p1:nothing'), -0.8, -0.6);
  fx.out(tl, lobe, P2 - 0.6);
  fx.out(tl, S1, P2 - 0.45, { y: 0 });

  // ------------------------------------------------------------ p2-phi2: the still panel and the stimulus
  const sc = stageColors(stageProgress(ctx, ctx.T0 + P2));
  const still = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
  still.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
  calm.appendChild(still); gsap.set(still, { autoAlpha: 0 });
  tl.to(still, { autoAlpha: 1, duration: 0.5, ease: 'none' }, P2 - 0.4);
  tl.to(still, { autoAlpha: 0, duration: 0.6, ease: 'none' }, E + 0.05);
  const crossL = svgLayer(stim); crossSvg(crossL, PHI.cx, PHI.cy);
  gsap.set(crossL, { autoAlpha: 0 }); tl.to(crossL, { autoAlpha: 1, duration: 0.2, ease: 'none' }, cue('p2:cross') - 0.15); tl.to(crossL, { autoAlpha: 0, duration: 0.3, ease: 'none' }, E + 0.05);
  const sv = canvas2d(stim);
  let lastState = 'x';
  ctx.onFrame((t) => {
    const f = stimFrame(t), s = f < 0 ? null : phiState(f);
    if (s === lastState) return; lastState = s;
    const g = sv.g; g.clearRect(0, 0, 1920, 1080);
    if (!s) return;
    g.fillStyle = s === 'yellow' ? C.sun : C.cyan;
    g.beginPath(); g.arc(s === 'yellow' ? PHI.yx : PHI.bx, PHI.cy, PHI.r, 0, Math.PI * 2); g.fill();
  });
  // the question (p3): small, top, no motion (fades only)
  const q1 = label(stim, 'ONE DOT, JUMPING ACROSS?', { x: PHI.cx, y: 150, size: 52, color: C.paper, cls: 't-mono' });
  const q2 = label(stim, 'WHERE DID IT CHANGE COLOR?', { x: PHI.cx, y: 150, size: 52, color: C.paper, cls: 't-mono' });
  fx.fadeIn(tl, q1, cue('p3') - 0.05, 0.3); fx.fadeOut(tl, q1, cue('p3:Where') - 0.3, 0.25);
  fx.fadeIn(tl, q2, cue('p3:Where') - 0.05, 0.3); fx.fadeOut(tl, q2, E + 0.05, 0.3);

  // ------------------------------------------------------------ p4: what many people see (a drawn diagram)
  const S4 = scene(world);
  const head4 = label(S4, 'WHAT MANY PEOPLE SEE', { x: 960, y: 200, size: 52, color: C.coral, cls: 't-mono' });
  fx.in(tl, head4, cue('p4:many') - 0.1);
  const CW = 1240, CH = 420;
  const c4 = card(S4, { x: 960, y: 520, w: CW, h: CH, fill: C.ink3, radius: 30, rim: 'rgba(120,140,255,.35)' });
  fx.in(tl, c4, cue('p4:many') - 0.05, { dur: 0.45 });
  const cv4 = canvas2d(c4, { w: CW, h: CH });
  const AX = CW / 2 - 200, BX = CW / 2 + 200, CY = CH / 2;
  const tS1 = cue('p4:slides') - 0.1, tS2 = cue('p4:switches') - 0.1, DS = 0.9;
  ctx.onFrame((t) => {
    const g = cv4.g; g.clearRect(0, 0, CW, CH);
    if (t < cue('p4') - 0.3 || t > cue('p5') + 0.3) return;
    crossCanvas(g, CW / 2, CY, { len: 34, w: 6 });
    const u = t < tS2 - 0.2 ? sstep((t - tS1) / DS) : sstep((t - tS2) / DS);
    const x = AX + (BX - AX) * u;
    const col = (xx) => mix(C.sun, C.cyan, sstep((xx - (CW / 2 - 40)) / 80));
    // motion trail: a fading band from the start to the dot
    if (u > 0.01) {
      const n = 40;
      for (let i = 0; i < n; i++) {
        const xx = AX + ((x - AX) * i) / n; g.globalAlpha = 0.08 + 0.3 * (i / n);
        g.fillStyle = col(xx); g.beginPath(); g.arc(xx, CY, 34 * (0.55 + 0.45 * (i / n)), 0, 6.2832); g.fill();
      }
      g.globalAlpha = 1;
    }
    discCanvas(g, x, CY, 44, col(x));
  });
  ctx.sfx('whoosh', tS1, { gain: 0.35 }); ctx.sfx('whoosh', tS2, { gain: 0.35, pitch: 2 });
  const kSw = keyPhrase(S4, 'Switches in the *middle*', { x: 960, y: 860, size: 88 }); fx.in(tl, kSw, cue('p4:switches') - 0.1);
  fx.out(tl, S4, cue('p5') - 0.3, { y: 0 });

  // ------------------------------------------------------------ p5: every frame
  const S5 = scene(world);
  const kNo = keyPhrase(S5, 'Nothing in the *middle*', { x: 960, y: 520, size: 110 });
  fx.in(tl, kNo, cue('p5:nothing') - 0.1); fx.out(tl, kNo, cue('p5:every') - 0.3);
  const strip = el('div', 'abs', { left: '200px', top: '290px', width: '1520px', height: '360px', borderRadius: '22px', background: '#070B1C', boxShadow: '0 30px 50px rgba(2,4,14,.5)' });
  for (let i = 0; i < 24; i++) for (const top of [14, 322]) strip.appendChild(el('div', 'abs', { left: 24 + i * 62.5 + 'px', top: top + 'px', width: '30px', height: '22px', borderRadius: '5px', background: 'rgba(244,241,234,.16)' }));
  S5.appendChild(strip); fx.in(tl, strip, cue('p5:every') - 0.15, { from: 0.9 });
  const CELLS = [[470, 'yellow', '150 ms', 'p5:yellow'], [960, null, '50 ms', 'p5:blank'], [1450, 'cyan', '150 ms', 'p5:blue']];
  const KF = 0.62;   // cell scale (stage -> cell)
  CELLS.forEach(([x, dot, lab, at], i) => {
    const c = el('div', 'abs', { left: x - 220 - 200 + 'px', top: 320 - 290 + 'px', width: '440px', height: '300px', borderRadius: '12px', background: C.ink, boxShadow: `inset 0 0 0 4px ${C.line}` });
    strip.appendChild(c);
    const s = svgLayer(c, { w: 440, h: 300 }); crossSvg(s, 220, 150, { len: 44 * KF, w: 8 * KF });
    let d = null;
    if (dot) { d = svg('circle', { cx: 220 + (dot === 'yellow' ? -200 : 200) * KF, cy: 150, r: PHI.r * KF, fill: dot === 'yellow' ? C.sun : C.cyan }); s.appendChild(d); gsap.set(d, { opacity: 0 }); tl.to(d, { opacity: 1, duration: 0.25 }, cue(at) - 0.1); }
    tl.to(c, { boxShadow: `inset 0 0 0 6px ${C.paper}`, duration: 0.2 }, cue(at) - 0.1); tl.to(c, { boxShadow: `inset 0 0 0 4px ${C.line}`, duration: 0.3 }, cue(at) + 0.6);
    const l = label(S5, lab, { x, y: 720, size: 56, color: C.cyan, cls: 't-mono' }); fx.in(tl, l, cue(at) - 0.05);
    ctx.sfx('tick', cue(at) - 0.1, { gain: 0.4, pitch: i * 2 });
  });
  const kAll = keyPhrase(S5, "That's *all*", { x: 960, y: 860, size: 96 }); fx.in(tl, kAll, cue('p5:That\'s') - 0.1);
  fx.out(tl, S5, cue('p6') - 0.3, { y: 0 });

  // ------------------------------------------------------------ p6-p7: the order; written afterwards
  const S6 = scene(world);
  const TY = 600, TX0 = 220, TX1 = 1700, YX6 = 420, MX6 = 860, BX6 = 1300, DY = 520;
  const ax = svgLayer(S6);
  const axLine = svg('line', { x1: TX0, y1: TY, x2: TX1, y2: TY, stroke: C.paper, 'stroke-width': 6, 'stroke-linecap': 'round' });
  const axHead = svg('path', { d: `M${TX1 - 28} ${TY - 20} L${TX1} ${TY} L${TX1 - 28} ${TY + 20}`, fill: 'none', stroke: C.paper, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  ax.append(axLine, axHead);
  fx.draw(tl, axLine, cue('p6') - 0.1, 0.6); gsap.set(axHead, { opacity: 0 }); tl.to(axHead, { opacity: 1, duration: 0.15 }, cue('p6') + 0.45);
  const lTime = label(S6, 'TIME', { x: TX1 - 50, y: TY + 60, size: 48, color: C.cyan, cls: 't-mono' }); fx.in(tl, lTime, cue('p6') + 0.4);
  const ev = (x, fill) => { const g = svg('g', {}, [svg('line', { x1: x, y1: DY + 40, x2: x, y2: TY + 14, stroke: 'rgba(244,241,234,.5)', 'stroke-width': 5 }), svg('circle', { cx: x, cy: DY, r: 40, fill })]); gsap.set(g, { svgOrigin: `${x} ${DY}` }); ax.appendChild(g); return g; };
  const eY = ev(YX6, C.sun); fx.in(tl, eY, cue('p6:order') - 0.1, { y: 0 }); ctx.sfx('pop', cue('p6:order'), { gain: 0.4 });
  // the blue slot: empty (dashed, "?") until the blue dot appears
  const slot = svg('g', {}, [svg('circle', { cx: BX6, cy: DY, r: 40, fill: 'none', stroke: 'rgba(244,241,234,.45)', 'stroke-width': 5, 'stroke-dasharray': '10 8' })]);
  ax.appendChild(slot); gsap.set(slot, { opacity: 0 }); tl.to(slot, { opacity: 1, duration: 0.3 }, cue('p6:order') + 0.2);
  const slotQ = label(S6, '?', { x: BX6, y: DY + 4, size: 64, color: C.mute, cls: 't-display' }); gsap.set(slotQ, { autoAlpha: 0 }); tl.to(slotQ, { autoAlpha: 1, duration: 0.3 }, cue('p6:order') + 0.2);
  tl.to(slotQ, { color: C.coral, duration: 0.2 }, cue('p6:blue') - 0.1); fx.pulse(tl, slotQ, cue('p6:blue') - 0.1, { scale: 1.3 });
  // the middle: a ghost (half yellow, half cyan) that becomes real only at "written afterwards"
  const mid = svg('g', {}, [
    svg('path', { d: `M${MX6} ${DY - 40} A 40 40 0 0 0 ${MX6} ${DY + 40} Z`, fill: C.sun }),
    svg('path', { d: `M${MX6} ${DY - 40} A 40 40 0 0 1 ${MX6} ${DY + 40} Z`, fill: C.cyan }),
  ]);
  const midRing = svg('circle', { cx: MX6, cy: DY, r: 50, fill: 'none', stroke: C.coral, 'stroke-width': 5, 'stroke-dasharray': '10 8' });
  const trail = svg('rect', { x: YX6 + 40, y: DY - 18, width: BX6 - YX6 - 80, height: 36, rx: 18, fill: 'url(#c3trail)', opacity: 0 });
  ax.appendChild(svg('defs', {}, [svg('linearGradient', { id: 'c3trail', x1: 0, x2: 1, y1: 0, y2: 0 }, [svg('stop', { offset: '0%', 'stop-color': C.sun, 'stop-opacity': 0.05 }), svg('stop', { offset: '50%', 'stop-color': C.sun, 'stop-opacity': 0.45 }), svg('stop', { offset: '50.5%', 'stop-color': C.cyan, 'stop-opacity': 0.45 }), svg('stop', { offset: '100%', 'stop-color': C.cyan, 'stop-opacity': 0.05 })])]));
  ax.insertBefore(trail, axLine);
  ax.append(mid, midRing);
  gsap.set(mid, { opacity: 0 }); gsap.set(midRing, { opacity: 0 });
  tl.to(mid, { opacity: 0.3, duration: 0.3 }, cue('p6:halfway') - 0.2); tl.to(midRing, { opacity: 1, duration: 0.3 }, cue('p6:halfway') - 0.2);
  ctx.sfx('tick', cue('p6:halfway') - 0.2, { gain: 0.35 });
  // the playhead: the brain can't know until the blue dot appears
  const tPH0 = cue('p6:couldn\'t') - 0.1, tPH1 = cue('p6:appeared');
  const ph = svg('g', {}, [svg('line', { x1: 0, y1: DY - 90, x2: 0, y2: TY + 30, stroke: C.coral, 'stroke-width': 7, 'stroke-linecap': 'round' }), svg('path', { d: 'M-16 -112 L16 -112 L0 -88 Z', transform: `translate(0 ${DY})`, fill: C.coral })]);
  ax.appendChild(ph); gsap.set(ph, { x: YX6, opacity: 0 });
  tl.to(ph, { opacity: 1, duration: 0.2 }, tPH0 - 0.2); tl.to(ph, { x: BX6, duration: tPH1 - tPH0, ease: 'none' }, tPH0);
  tl.to(ph, { opacity: 0, duration: 0.3 }, cue('p7:written') - 0.4);
  const eB = ev(BX6, C.cyan); fx.in(tl, eB, tPH1 - 0.05, { y: 0 }); tl.to([slot, slotQ], { autoAlpha: 0, duration: 0.15 }, tPH1 - 0.05);
  ctx.sfx('pop', tPH1, { gain: 0.5, pitch: 5 });
  // p7: the arrow back, the middle filled in
  const back = arrow(ax, BX6 - 30, DY - 60, MX6 + 30, DY - 66, { color: C.coral, width: 10, bend: 0.35 });
  gsap.set(back, { autoAlpha: 0 }); tl.to(back, { autoAlpha: 1, duration: 0.1 }, cue('p7:written') - 0.15); fx.draw(tl, back.path, cue('p7:written') - 0.15, 0.5);
  gsap.set(back.head, { opacity: 0 }); tl.to(back.head, { opacity: 1, duration: 0.1 }, cue('p7:written') + 0.3);
  const lWr = label(S6, 'WRITTEN AFTERWARDS', { x: (MX6 + BX6) / 2, y: 300, size: 52, color: C.coral, cls: 't-mono' }); fx.in(tl, lWr, cue('p7:written') - 0.1);
  tl.to(mid, { opacity: 1, duration: 0.3 }, cue('p7:afterwards')); tl.to(trail, { opacity: 1, duration: 0.4 }, cue('p7:afterwards'));
  tl.to(midRing, { opacity: 0, duration: 0.3 }, cue('p7:afterwards') + 0.2);
  ctx.sfx('swish', cue('p7:written') - 0.1, { gain: 0.4 });
  const kPast = keyPhrase(S6, 'Slipped into your *past*', { x: 960, y: 860, size: 88 }); fx.in(tl, kPast, cue('p7:slipped') - 0.1);
  const lobe6 = Lobe(lobeL, { x: 0, y: 0, size: 190 }); gsap.set(lobe6, { x: 1660, y: 250 }); lobe6.idle(ctx, { phase: 1 }); lobe6.look(-1, 0.4);
  fx.in(tl, lobe6, cue('p6:brain') - 0.2, { dur: 0.4 });
  lobe6.lookTo(tl, cue('p6:brain'), -1, 0.8); lobe6.lookTo(tl, cue('p6:blue') - 0.1, -0.5, 0.8); lobe6.surprise(tl, tPH1, 0.5); lobe6.blink(tl, cue('p7:So') + 0.2);
  lobe6.lookTo(tl, cue('p7:written'), -0.8, 0.7); lobe6.squint(tl, cue('p7:slipped'), 0.8, 0.35);
  fx.out(tl, lobe6, cue('p8') - 0.3);
  fx.out(tl, S6, cue('p8') - 0.3, { y: 0 });

  // ------------------------------------------------------------ p8: the cutaneous rabbit
  const S8 = scene(world);
  const arm = svgLayer(S8);
  const AY = 540, WR = 430, EL = 1380;
  const armG = svg('g', {}, [
    svg('ellipse', { cx: 900, cy: AY + 120, rx: 760, ry: 18, fill: 'rgba(3,5,16,.35)' }),
    // upper arm going up-right from the elbow
    svg('line', { x1: EL + 10, y1: AY, x2: 1690, y2: AY - 290, stroke: '#CFC9BC', 'stroke-width': 160, 'stroke-linecap': 'round' }),
    svg('line', { x1: EL - 10, y1: AY - 40, x2: 1650, y2: AY - 320, stroke: '#E6E1D6', 'stroke-width': 60, 'stroke-linecap': 'round' }),
    // forearm (tapers to the wrist), shade on its lower edge
    svg('path', { d: `M${WR - 40} ${AY - 52} C${800} ${AY - 66} ${1100} ${AY - 84} ${EL} ${AY - 80} C${EL + 70} ${AY - 78} ${EL + 92} ${AY + 70} ${EL} ${AY + 76} C${1100} ${AY + 78} ${800} ${AY + 58} ${WR - 40} ${AY + 48} Z`, fill: C.paper }),
    svg('path', { d: `M${WR - 40} ${AY + 30} C${800} ${AY + 42} ${1100} ${AY + 60} ${EL} ${AY + 58} C${EL + 50} ${AY + 56} ${EL + 70} ${AY + 40} ${EL + 76} ${AY + 20} C${EL + 80} ${AY + 60} ${EL + 50} ${AY + 74} ${EL} ${AY + 76} C${1100} ${AY + 78} ${800} ${AY + 58} ${WR - 40} ${AY + 48} Z`, fill: '#CFC9BC' }),
    // a simple mitten hand
    svg('rect', { x: 170, y: AY - 62, width: 240, height: 118, rx: 56, fill: C.paper }),
    svg('rect', { x: 240, y: AY - 104, width: 120, height: 60, rx: 30, fill: C.paper, transform: `rotate(-24 300 ${AY - 74})` }),
    svg('path', { d: `M180 ${AY + 20} C220 ${AY + 54} 330 ${AY + 58} 400 ${AY + 40} L400 ${AY + 56} L210 ${AY + 56} Z`, fill: '#CFC9BC' }),
  ]);
  arm.appendChild(armG); gsap.set(armG, { autoAlpha: 0 });
  tl.fromTo(armG, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power2.out', immediateRender: false }, cue('p8') - 0.1);
  const kSkin = keyPhrase(S8, 'Your *skin* too', { x: 960, y: 860, size: 88 }); fx.in(tl, kSkin, cue('p8:skin') - 0.15); fx.out(tl, kSkin, cue('p8:quick') - 0.3);
  const tap = (x, at, color, ring = true) => {
    const d = svg('circle', { cx: x, cy: AY - 4, r: 22, fill: color }); arm.appendChild(d); gsap.set(d, { svgOrigin: `${x} ${AY - 4}` });
    gsap.set(d, { autoAlpha: 0 }); tl.fromTo(d, { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: 0.22, ease: 'back.out(2)', immediateRender: false }, at);
    if (ring) { const r = svg('circle', { cx: x, cy: AY - 4, r: 24, fill: 'none', stroke: color, 'stroke-width': 6, opacity: 0 }); arm.appendChild(r); tl.fromTo(r, { attr: { r: 24 }, opacity: 0.9 }, { attr: { r: 80 }, opacity: 0, duration: 0.5, ease: 'power2.out', immediateRender: false }, at); }
    return d;
  };
  const tW = cue('p8:wrist'), tE = cue('p8:elbow');
  [[WR + 20, tW - 0.35], [WR + 70, tW + 0.15], [EL - 110, tE - 0.25], [EL - 60, tE + 0.25]].forEach(([x, at], i) => { tap(x, at, C.sun); ctx.sfx('tick', at, { gain: 0.45, pitch: i }); });
  const lTap1 = label(S8, 'TAP', { x: WR + 45, y: 390, size: 48, color: C.sun, cls: 't-mono' }), lTap2 = label(S8, 'TAP', { x: EL - 85, y: 390, size: 48, color: C.sun, cls: 't-mono' });
  fx.in(tl, lTap1, tW - 0.3); fx.in(tl, lTap2, tE - 0.2);
  // felt: hops up the arm, in between (coral ghosts, one every 0.36 s)
  const HX = [640, 790, 940, 1090, 1220], tH = cue('p8:felt') - 0.1;
  const hops = svgLayer(S8);
  HX.forEach((x, i) => {
    const x0 = i ? HX[i - 1] : WR + 70;
    const arc = svg('path', { d: `M${x0} ${AY - 30} Q${(x0 + x) / 2} ${AY - 120} ${x} ${AY - 30}`, fill: 'none', stroke: C.coral, 'stroke-width': 5, 'stroke-dasharray': '10 8', 'stroke-linecap': 'round', opacity: 0 });
    hops.appendChild(arc); tl.to(arc, { opacity: 0.85, duration: 0.2 }, tH + i * 0.36);
    const d = svg('circle', { cx: x, cy: AY - 4, r: 20, fill: 'none', stroke: C.coral, 'stroke-width': 7 }); gsap.set(d, { svgOrigin: `${x} ${AY - 4}` }); hops.appendChild(d);
    gsap.set(d, { autoAlpha: 0 }); tl.fromTo(d, { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: 0.22, ease: 'back.out(2)', immediateRender: false }, tH + i * 0.36 + 0.12);
    ctx.sfx('pop', tH + i * 0.36 + 0.12, { gain: 0.25, pitch: 3 + i });
  });
  const lFelt = label(S8, 'FELT', { x: 930, y: 390, size: 56, color: C.coral, cls: 't-mono' }); fx.in(tl, lFelt, cue('p8:felt') - 0.05);
  const kTouch = keyPhrase(S8, 'Nothing *touched* here', { x: 930, y: 760, size: 84 }); fx.in(tl, kTouch, cue('p8:nothing') - 0.15);
  fx.out(tl, S8, cue('p9') - 0.3, { y: 0 });

  // ------------------------------------------------------------ p9: one flash + two beeps -> two flashes?
  const S9 = scene(world);
  const scr = (x, title, color) => { const c = card(S9, { x, y: 430, w: 480, h: 360, fill: C.ink3, radius: 28, rim: 'rgba(120,140,255,.35)' }); c.appendChild(el('div', 't-mono abs', { left: 0, top: '22px', width: '480px', textAlign: 'center', fontSize: '48px', color }, title)); return c; };
  const shown = scr(560, 'SHOWN', C.cyan), seenC = scr(1360, 'SEEN', C.coral);
  fx.in(tl, shown, cue('p9') - 0.1); ctx.sfx('swish', cue('p9') - 0.1, { gain: 0.35 });
  const disc = (parent, x, dashed) => { const s = svgLayer(parent, { w: 480, h: 360 }); const g = svg('g', {}, [svg('circle', { cx: x, cy: 210, r: 66, fill: C.cyan, opacity: dashed ? 0.55 : 1 })]); if (dashed) g.appendChild(svg('circle', { cx: x, cy: 210, r: 76, fill: 'none', stroke: C.coral, 'stroke-width': 6, 'stroke-dasharray': '12 9' })); gsap.set(g, { svgOrigin: `${x} 210` }); s.appendChild(g); return g; };
  const dS = disc(shown, 240, false);
  gsap.set(dS, { autoAlpha: 0 }); tl.fromTo(dS, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, cue('p9:flash') - 0.15);
  ctx.sfx('pop', cue('p9:flash') - 0.1, { gain: 0.4 });
  // speaker + two beeps
  const sp = svgLayer(S9);
  const spk = svg('g', {}, [svg('rect', { x: 430, y: 720, width: 46, height: 64, rx: 8, fill: C.paper }), svg('path', { d: 'M470 724 L530 684 L530 820 L470 780 Z', fill: C.paper })]);
  sp.appendChild(spk); gsap.set(spk, { svgOrigin: '480 752' }); fx.in(tl, spk, cue('p9:sound') - 0.15, { y: 0 });
  const wave = (i) => { const r = 50 + i * 40, k = Math.cos(0.75), q = Math.sin(0.75); const p = svg('path', { d: `M${(520 + r * k).toFixed(1)} ${(752 - r * q).toFixed(1)} A ${r} ${r} 0 0 1 ${(520 + r * k).toFixed(1)} ${(752 + r * q).toFixed(1)}`, fill: 'none', stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round' }); sp.appendChild(p); return p; };
  const kSnd = keyPhrase(S9, 'Sound does it *too*', { x: 960, y: 880, size: 88 }); fx.in(tl, kSnd, cue('p9:sound') - 0.1); fx.out(tl, kSnd, cue('p9:single') - 0.25);
  const w1 = wave(0), w2 = wave(1);
  [[w1, cue('p9:two') - 0.1], [w2, cue('p9:beeps') - 0.1]].forEach(([w, at], i) => { gsap.set(w, { opacity: 0 }); tl.to(w, { opacity: 1, duration: 0.15 }, at); ctx.sfx('ding', at, { gain: 0.3, pitch: 7 }); });
  const lBeep = label(S9, 'BEEP  BEEP', { x: 690, y: 752, size: 48, color: C.sun, cls: 't-mono', align: 'left' }); gsap.set(lBeep, { xPercent: 0 });
  fx.in(tl, lBeep, cue('p9:beeps') - 0.05);
  const arr = svgLayer(S9); const a9 = arrow(arr, 840, 430, 1080, 430, { color: C.paper, width: 9, bend: 0 });
  gsap.set(a9, { autoAlpha: 0 }); tl.to(a9, { autoAlpha: 1, duration: 0.1 }, cue('p9:seen') - 0.4); fx.draw(tl, a9.path, cue('p9:seen') - 0.4, 0.35);
  fx.in(tl, seenC, cue('p9:was') - 0.1);
  const s1 = disc(seenC, 150, false), s2 = disc(seenC, 330, true);
  for (const [d, at] of [[s1, cue('p9:seen') - 0.05], [s2, cue('p9:flashes') - 0.1]]) { gsap.set(d, { autoAlpha: 0 }); tl.fromTo(d, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, at); }
  ctx.sfx('pop', cue('p9:flashes') - 0.1, { gain: 0.45, pitch: 4 });
  const k2 = keyPhrase(S9, '*2* flashes?', { x: 1360, y: 720, size: 96 }); fx.in(tl, k2, cue('p9:two#2') - 0.1);
  fx.out(tl, S9, cue('p10') - 0.3, { y: 0 });

  // ------------------------------------------------------------ p10: Lobe, the bridge
  const lobeX = Lobe(lobeL, { x: 0, y: 0, size: 300 }); gsap.set(lobeX, { x: 960, y: 420 }); lobeX.idle(ctx, { phase: 2 }); lobeX.look(0, 0.2);
  fx.in(tl, lobeX, cue('p10') - 0.2, { dur: 0.45 });
  const S10 = scene(world);
  const kLive = keyPhrase(S10, 'Not *live*', { x: 960, y: 800, size: 96 }); fx.in(tl, kLive, cue('p10:report') - 0.15); fx.out(tl, kLive, cue('p10:waits') - 0.3);
  const kWait = keyPhrase(S10, 'It *waits*', { x: 960, y: 800, size: 96 }); fx.in(tl, kWait, cue('p10:waits') - 0.1); fx.out(tl, kWait, cue('p10:change') - 0.3);
  const tr = thinkRing(S10, { x: 1250, y: 400, r: 46, width: 11 }); gsap.set(tr, { autoAlpha: 0 });
  tl.to(tr, { autoAlpha: 1, duration: 0.2 }, cue('p10:waits') - 0.1); tr.run(tl, cue('p10:waits'), 1.0); tl.to(tr, { autoAlpha: 0, duration: 0.2 }, cue('p10:waits') + 1.1);
  lobeX.squint(tl, cue('p10:waits'), 0.9, 0.4);
  const bs = svgLayer(S10); const b10 = arrow(bs, 1300, 300, 620, 300, { color: C.coral, width: 10, bend: 0.3 });
  gsap.set(b10, { autoAlpha: 0 }); tl.to(b10, { autoAlpha: 1, duration: 0.1 }, cue('p10:change') - 0.2); fx.draw(tl, b10.path, cue('p10:change') - 0.2, 0.5);
  gsap.set(b10.head, { opacity: 0 }); tl.to(b10.head, { opacity: 1, duration: 0.1 }, cue('p10:change') + 0.25); tl.to(b10, { autoAlpha: 0, duration: 0.25 }, cue('p10:several') - 0.3);
  ctx.sfx('swish', cue('p10:change') - 0.2, { gain: 0.35 });
  const kSaw = keyPhrase(S10, 'Changes what you *saw*', { x: 960, y: 800, size: 96 }); fx.in(tl, kSaw, cue('p10:change') - 0.1); fx.out(tl, kSaw, cue('p10:several') - 0.3);
  lobeX.lookTo(tl, cue('p10:change'), 0.8, -0.6); lobeX.lookTo(tl, cue('p10:saw'), -0.8, -0.6);
  const kSec = keyPhrase(S10, 'Several times a *second*', { x: 960, y: 800, size: 96 }); fx.in(tl, kSec, cue('p10:several') - 0.1); fx.out(tl, kSec, cue('p10:hides') - 0.25);
  // eye jumps: Lobe's pupils jump left/right a few times (about 2.5 jumps a second)
  const tj = cue('p10:several');
  [[-0.9, 0], [0.9, 0], [-0.9, 0.1], [0.9, 0.1]].forEach(([dx, dy], i) => lobeX.lookTo(tl, tj + i * 0.4, dx, dy, 0.06));
  ctx.sfx('tick', tj, { gain: 0.25 });
  lobeX.lookTo(tl, cue('p10:hides') - 0.1, 0, 0.1, 0.2); lobeX.squint(tl, cue('p10:something'), 1.0, 0.3);
  const kBig = keyPhrase(S10, 'Something *bigger*', { x: 960, y: 800, size: 96 }); fx.in(tl, kBig, cue('p10:hides') - 0.05);
  ctx.sfx('rise', cue('p10:hides') - 0.2, { gain: 0.3 });
}
