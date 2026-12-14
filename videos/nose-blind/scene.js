// Olfactory adaptation: you can't smell your own home, guests can. Format "why-you".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook    frame 0: "YOUR BRAIN CAN'T SMELL YOUR OWN *HOME*. GUESTS CAN." (captions off). A flat house in cross-section,
//            yellow smell squiggles drifting through the room, Lobe ("you") inside on the left, a paper pawn (the guest)
//            in the open doorway on the right.
//  2 friend  headline out; the guest steps in; a sun "!" over the guest on "notices"; a GUEST smell meter fills high on "smell".
//  3 you     Lobe looks left and right ("sniff"), a "?" over Lobe; the YOU meter sits empty, a coral "0" on "Nothing".
//  4 why     house out; headline "SO WHY DOES THIS *HAPPEN?*" (captions off); Lobe to the middle, looking up.
//  5 change  graph panel: a sun step line "THE SMELL" switches on and stays flat (time runs right).
//  6 fire    a coral line "YOUR NOSE" spikes at the step and sinks; down arrow on "less".
//  7 tune    the coral line runs flat along the bottom; "TUNED OUT" + a muted speaker; Lobe's lids droop.
//  8 name    headline "OLFACTORY ADAPTATION" (captions off) above the graph.
//  9 minutes graph out; a mug with sun steam, a clock ring that fills; the steam fades; "MINUTES".
// 10 smoke   grey smoke puffs rise on the right; coral "NEW" + rings; Lobe surprised, looks at it.
// 11 study   kicker "IN ONE STUDY"; a small house with a scent bottle; 14 day tiles pop; "2 WEEKS".
// 12 less    two bars: "THAT SMELL" drops (coral arrow), "OTHER SMELLS" stays full.
// 13 back    "DAYS": the dropped bar slowly grows back, ticks.
// 14 trip    the big house returns; Lobe comes in at the door with a cyan suitcase; squiggles flare, Lobe surprised.
// 15 line1   squiggles pulse: "still there".
// 16 line2   headline "YOUR BRAIN JUST STOPPED *TELLING* YOU" (captions off). Then back to the opening frame for the loop.
import { background, headline, label, kicker, fx, canvas, Lobe, place, rings, figure, C, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.6;
export const thumbAt = 0;
export const thumb = { line: 'WHY YOU CAN\'T\n*SMELL* IT' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const LB = { x: 330, y: 992 };        // Lobe in the room
const GU = { x: 832, y: 1012 };       // guest in the doorway
const FLOOR = 1110;

function box(parent, w, h, x, y) {      // an SVG centred on (x, y) with its origin in the middle
  const s = svg('svg', { width: w, height: h, viewBox: `${-w / 2} ${-h / 2} ${w} ${h}` });
  s.style.overflow = 'visible';
  parent.appendChild(s); place(s, x, y);
  return s;
}

function pill(parent, txt, x, y, color = C.coral, size = 58) {
  const n = label(parent, txt, { x, y, size, color, cls: 't-display' });
  n.style.padding = '8px 30px'; n.style.borderRadius = '60px'; n.style.border = `5px solid ${color}`;
  return n;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.mint });
  const back = canvas(ctx.layer('back', 5));
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---- squiggles: wavy smell lines; the wave phase completes a whole number of cycles by END (seamless loop)
  const squigs = [];
  const CYC = Math.max(1, Math.round(END * 0.75));
  const W0 = (CYC * 2 * Math.PI) / END;
  function squiggle(root, x, y, h, { color = C.sun, width = 9, amp = 12, off = 0 } = {}) {
    const p = svg('path', { fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round' });
    root.appendChild(p);
    const q = { p, x, y, h, amp, off, root };
    squigs.push(q);
    return p;
  }
  ctx.onFrame((t) => {
    const ph = W0 * t;
    for (const q of squigs) {
      let d = '';
      for (let i = 0; i <= 10; i++) {
        const f = i / 10, yy = q.y - f * q.h;
        const xx = q.x + Math.sin(f * 5.2 - ph + q.off) * q.amp * (0.4 + 0.6 * f);
        d += (i ? ' L' : 'M') + xx.toFixed(1) + ' ' + yy.toFixed(1);
      }
      q.p.setAttribute('d', d);
    }
  });

  // ---- the house (cross-section)
  function house(root) {
    const g = svg('g', {});
    g.appendChild(svg('path', { d: 'M100 740 L540 585 L980 740 Z', fill: C.line }));
    g.appendChild(svg('rect', { x: 140, y: 730, width: 800, height: FLOOR - 730, rx: 10, fill: C.ink3 }));
    g.appendChild(svg('rect', { x: 120, y: FLOOR - 6, width: 840, height: 16, rx: 8, fill: C.line }));
    g.appendChild(svg('rect', { x: 200, y: 790, width: 150, height: 120, rx: 10, fill: C.ink2 }));           // window
    g.appendChild(svg('line', { x1: 275, y1: 790, x2: 275, y2: 910, stroke: C.line, 'stroke-width': 8 }));
    g.appendChild(svg('rect', { x: 760, y: 870, width: 150, height: FLOOR - 870, rx: 8, fill: C.ink }));     // open door
    g.appendChild(svg('rect', { x: 528, y: 1000, width: 64, height: 104, rx: 10, fill: C.line }));           // plant pot
    g.appendChild(svg('ellipse', { cx: 545, cy: 975, rx: 26, ry: 44, fill: C.mint, opacity: 0.8, transform: 'rotate(-18 545 975)' }));
    g.appendChild(svg('ellipse', { cx: 578, cy: 970, rx: 22, ry: 40, fill: C.mint, opacity: 0.65, transform: 'rotate(20 578 970)' }));
    root.appendChild(g);
    return g;
  }
  const hs = house(back);
  const roomSm = svg('g', {}); back.appendChild(roomSm);
  const SQ = [[230, 1060, 150, 0], [450, 940, 130, 1.3], [640, 1070, 150, 2.6], [700, 880, 110, 3.9], [420, 1080, 110, 5.1], [250, 900, 90, 0.7], [610, 850, 90, 4.4]];
  const roomSq = SQ.map(([x, y, h, o]) => squiggle(roomSm, x, y, h, { off: o, width: 8, amp: 11 }));
  gsap.set(roomSm, { opacity: 0.85 });

  // ---------------------------------------------------------- phase 1: frame 0
  const lobe = Lobe(L, { x: LB.x, y: LB.y, size: 200 });
  lobe.idle(ctx, { amp: 5, speed: 1.4 });
  lobe.look(1, 0);
  const guest = figure(L, { x: GU.x, y: GU.y, size: 190, color: C.paper });
  const h1 = headline(L, 'YOUR BRAIN CAN\'T SMELL\nYOUR OWN *HOME*.\n_GUESTS_ _CAN._', { y: 400, size: 78 });

  // ---------------------------------------------------------- phase 2: a friend walks in and notices
  const tF = cue('friend');
  fx.out(tl, h1, tF - 0.18);
  ctx.sfx('swish', tF - 0.15, { gain: 0.45 });
  tl.to(guest, { x: 730, duration: 0.6, ease: ctx.EASE.move }, tF + 0.05);
  const tN = cue('friend:notices') - 0.1;
  const bang = label(L, '!', { x: 730, y: 840, size: 130, color: C.sun, cls: 't-display' });
  fx.in(tl, bang, tN, { from: 0.4 });
  ctx.sfx('pop', tN, { gain: 0.5 });
  const rr0 = rings(over, [[730, 930]], { color: C.sun, width: 7 });
  fx.rings(tl, rr0, tN + 0.05, { r1: 40, r2: 130, dur: 0.6 });
  // meters: vertical bars at the edges of the stage, above each character
  function vmeter(x, color) {
    const m = box(L, 90, 340, x, 470);
    m.appendChild(svg('rect', { x: -28, y: -120, width: 56, height: 240, rx: 28, fill: C.ink3 }));
    const f = svg('rect', { x: -28, y: 92, width: 56, height: 28, rx: 28, fill: color });
    m.appendChild(f); m.fillBar = f;
    return m;
  }
  const mG = vmeter(730, C.sun), mY = vmeter(330, C.coral);
  const lG = label(L, 'GUEST', { x: 730, y: 640, size: 44, color: C.sun, cls: 't-display' });
  const lY = label(L, 'YOU', { x: 330, y: 640, size: 44, color: C.coral, cls: 't-display' });
  const nose = label(L, 'SMELL', { x: 530, y: 470, size: 40, color: C.mute, cls: 't-display' });
  fx.in(tl, mG, tF + 0.1); fx.in(tl, lG, tF + 0.15); fx.in(tl, nose, tF + 0.2);
  const tSm = cue('friend:smell') - 0.12;
  tl.to(mG.fillBar, { attr: { y: -110, height: 230 }, duration: 0.6, ease: 'power3.out' }, tSm);
  ctx.sfx('rise', tSm, { gain: 0.45 });
  tl.to(roomSm, { opacity: 1, duration: 0.3 }, tSm);

  // ---------------------------------------------------------- phase 3: you sniff. nothing.
  const tY = cue('you');
  fx.out(tl, bang, tY - 0.1);
  fx.in(tl, mY, tY - 0.05); fx.in(tl, lY, tY);
  ctx.sfx('pop', tY - 0.05, { gain: 0.4 });
  const tSn = cue('you:sniff') - 0.05;
  lobe.lookTo(tl, tSn, -1, -0.3, 0.2);
  lobe.lookTo(tl, tSn + 0.3, 1, -0.3, 0.2);
  const qm = label(L, '?', { x: LB.x + 20, y: 830, size: 110, color: C.coral, cls: 't-display' });
  fx.in(tl, qm, tSn + 0.1, { from: 0.4 });
  const tNo = cue('you:Nothing') - 0.1;
  const zero = label(L, '0', { x: 420, y: 560, size: 120, color: C.coral, cls: 't-display' });
  fx.in(tl, zero, tNo, { from: 1.6, y: 0, dur: 0.25 });
  ctx.sfx('thud', tNo, { gain: 0.5 });
  lobe.squint(tl, tNo + 0.05, 0.5, 0.4);

  // ---------------------------------------------------------- phase 4: so why does this happen?
  const tW = cue('why');
  for (const n of [guest, mG, mY, lG, lY, nose, qm, zero]) fx.out(tl, n, tW - 0.2);
  tl.to([hs, roomSm], { opacity: 0, duration: 0.25 }, tW - 0.2);
  ctx.sfx('whoosh', tW - 0.18, { gain: 0.5 });
  const h2 = headline(L, 'SO WHY DOES\nTHIS *HAPPEN?*', { y: 420, size: 104 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tW - 0.06, { stagger: 0.09 });
  tl.to(lobe, { x: 540, y: 860, scale: 1.5, duration: 0.6, ease: ctx.EASE.move }, tW - 0.15);
  lobe.lookTo(tl, tW + 0.1, 0, -1, 0.3);

  // ---------------------------------------------------------- phase 5: built to notice change (the graph)
  const tC = cue('change');
  fx.out(tl, h2, tC - 0.2);
  ctx.sfx('swish', tC - 0.18, { gain: 0.5 });
  tl.to(lobe, { x: 915, y: 1165, scale: 0.55, duration: 0.6, ease: ctx.EASE.move }, tC - 0.2);
  lobe.lookTo(tl, tC + 0.3, -1, -0.6, 0.3);
  const G = { x0: 170, x1: 930, base: 1000, top: 690, step: 290 };
  const graph = svg('g', { opacity: 0 }); back.appendChild(graph);
  graph.appendChild(svg('rect', { x: 110, y: 540, width: 860, height: 540, rx: 40, fill: C.ink3 }));
  graph.appendChild(svg('line', { x1: G.x0, y1: G.base + 30, x2: G.x1, y2: G.base + 30, stroke: C.line, 'stroke-width': 6, 'stroke-linecap': 'round' }));
  graph.appendChild(svg('path', { d: `M${G.x1 - 22} ${G.base + 14} L${G.x1} ${G.base + 30} L${G.x1 - 22} ${G.base + 46}`, fill: 'none', stroke: C.line, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  tl.to(graph, { opacity: 1, duration: 0.25 }, tC - 0.05);
  const lTime = label(L, 'TIME', { x: 860, y: 1062, size: 34, color: C.mute, cls: 't-display' });
  fx.in(tl, lTime, tC);
  const smellLine = svg('path', { d: `M${G.x0} ${G.base} L${G.step} ${G.base} L${G.step} ${G.top} L${G.x1} ${G.top}`, fill: 'none', stroke: C.sun, 'stroke-width': 12, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  over.appendChild(smellLine);
  gsap.set(smellLine, { opacity: 0 });
  const tCh = cue('change:smell') - 0.1;
  tl.set(smellLine, { opacity: 1 }, tCh);
  fx.draw(tl, smellLine, tCh, 1.0);
  ctx.sfx('rise', tCh, { gain: 0.4 });
  const lSmell = label(L, 'THE SMELL', { x: 700, y: 640, size: 46, color: C.sun, cls: 't-display' });
  fx.in(tl, lSmell, tCh + 0.35);
  const rrS = rings(over, [[G.step, G.top]], { color: C.sun, width: 7 });
  fx.rings(tl, rrS, cue('change:change') - 0.1, { r1: 20, r2: 90, dur: 0.55 });
  ctx.sfx('ding', cue('change:change') - 0.1, { gain: 0.4 });

  // ---------------------------------------------------------- phase 6: the cells respond less
  const tFi = cue('fire');
  const nosePath = svg('path', { d: `M${G.x0} ${G.base} L${G.step} ${G.base} L${G.step + 14} ${G.top + 40} C${G.step + 70} ${G.top + 150} ${G.step + 150} ${G.base - 60} ${G.step + 260} ${G.base - 18}`, fill: 'none', stroke: C.coral, 'stroke-width': 12, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  over.appendChild(nosePath);
  gsap.set(nosePath, { opacity: 0 });
  const tCe = cue('fire:cells') - 0.15;
  tl.set(nosePath, { opacity: 1 }, tCe);
  fx.draw(tl, nosePath, tCe, 0.9);
  ctx.sfx('drop', tCe + 0.3, { gain: 0.45 });
  const lNose = label(L, 'YOUR NOSE', { x: G.step + 210, y: 800, size: 46, color: C.coral, cls: 't-display' });
  fx.in(tl, lNose, cue('fire:nose') - 0.12);
  const dn = box(L, 110, 150, G.step + 150, 900);
  dn.appendChild(svg('path', { d: 'M0 -44 L0 44', stroke: C.coral, 'stroke-width': 14, 'stroke-linecap': 'round' }));
  dn.appendChild(svg('path', { d: 'M-30 14 L0 46 L30 14', fill: 'none', stroke: C.coral, 'stroke-width': 14, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  const tLe = cue('fire:less') - 0.12;
  fx.in(tl, dn, tLe, { from: 0.5, y: -24 });
  ctx.sfx('thud', tLe, { gain: 0.45 });

  // ---------------------------------------------------------- phase 7: your brain tunes it out
  const tT = cue('tune');
  fx.out(tl, dn, tT - 0.1);
  const flat = svg('path', { d: `M${G.step + 260} ${G.base - 18} L${G.x1} ${G.base - 14}`, fill: 'none', stroke: C.coral, 'stroke-width': 12, 'stroke-linecap': 'round' });
  over.appendChild(flat);
  gsap.set(flat, { opacity: 0 });
  tl.set(flat, { opacity: 1 }, tT);
  fx.draw(tl, flat, tT, 0.6);
  const tOut = cue('tune:out') - 0.12;
  const mute = box(L, 200, 140, 700, 850);
  mute.appendChild(svg('path', { d: 'M-70 -20 L-46 -20 L-14 -50 L-14 50 L-46 20 L-70 20 Z', fill: C.coral }));
  mute.appendChild(svg('path', { d: 'M12 -26 L64 26 M64 -26 L12 26', stroke: C.coral, 'stroke-width': 13, 'stroke-linecap': 'round' }));
  const lTuned = label(L, 'TUNED OUT', { x: 700, y: 935, size: 46, color: C.coral, cls: 't-display' });
  fx.in(tl, mute, tOut, { from: 0.5 });
  fx.in(tl, lTuned, tOut + 0.08);
  ctx.sfx('thud', tOut, { gain: 0.5 });
  tl.to(lobe.state, { lid: 0.5, duration: 0.25, onUpdate: lobe.apply }, tOut + 0.05);

  // ---------------------------------------------------------- phase 8: olfactory adaptation
  const tNa = cue('name');
  const h3 = headline(L, 'OLFACTORY\n*ADAPTATION*', { y: 400, size: 96 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.words(tl, h3, tNa - 0.05, { stagger: 0.12 });
  ctx.sfx('ding', cue('name:adaptation') - 0.1, { gain: 0.5 });
  tl.to(lobe.state, { lid: 0, duration: 0.2, onUpdate: lobe.apply }, tNa + 0.1);
  lobe.lookTo(tl, tNa + 0.1, -0.6, -1, 0.3);

  // ---------------------------------------------------------- phase 9: fades within minutes (mug + clock)
  const tM = cue('minutes');
  tl.to([graph, smellLine, nosePath, flat], { opacity: 0, duration: 0.22 }, tM - 0.2);
  for (const n of [lTime, lSmell, lNose, mute, lTuned, h3]) fx.out(tl, n, tM - 0.2);
  ctx.sfx('whoosh', tM - 0.18, { gain: 0.5 });
  tl.to(lobe, { x: 250, y: 985, scale: 1, duration: 0.6, ease: ctx.EASE.move }, tM - 0.2);
  lobe.lookTo(tl, tM + 0.25, 1, 0.2, 0.3);
  const MUG = { x: 560, y: 1040 };
  const mug = box(L, 220, 160, MUG.x, MUG.y);
  mug.appendChild(svg('path', { d: 'M40 -30 C90 -30 90 40 40 40', fill: 'none', stroke: C.paper, 'stroke-width': 16 }));
  mug.appendChild(svg('rect', { x: -60, y: -60, width: 110, height: 120, rx: 18, fill: C.paper }));
  mug.appendChild(svg('rect', { x: -60, y: 68, width: 110, height: 10, rx: 5, fill: 'rgba(3,5,16,.45)' }));
  const steam = svg('g', { opacity: 0 }); back.appendChild(steam);
  [[520, 940, 150, 0.4], [560, 950, 180, 2.0], [600, 940, 150, 3.5]].forEach(([x, y, h, o]) => squiggle(steam, x, y, h, { off: o, width: 10, amp: 13 }));
  fx.in(tl, mug, tM, { from: 0.6 });
  ctx.sfx('pop', tM, { gain: 0.45 });
  tl.to(steam, { opacity: 1, duration: 0.3 }, tM + 0.1);
  const CK = { x: 540, y: 540, r: 105 };
  const ck = svg('g', { opacity: 0 }); over.appendChild(ck);
  ck.appendChild(svg('circle', { cx: CK.x, cy: CK.y, r: CK.r, fill: 'none', stroke: C.ink3, 'stroke-width': 18 }));
  const CIRC = 2 * Math.PI * CK.r;
  const ckf = svg('circle', { cx: CK.x, cy: CK.y, r: CK.r, fill: 'none', stroke: C.sun, 'stroke-width': 18, 'stroke-linecap': 'round', transform: `rotate(-90 ${CK.x} ${CK.y})`, 'stroke-dasharray': CIRC.toFixed(1), 'stroke-dashoffset': CIRC.toFixed(1) });
  const hand = svg('line', { x1: CK.x, y1: CK.y, x2: CK.x, y2: CK.y - CK.r + 30, stroke: C.paper, 'stroke-width': 10, 'stroke-linecap': 'round' });
  ck.append(ckf, hand, svg('circle', { cx: CK.x, cy: CK.y, r: 12, fill: C.paper }));
  const tFa = cue('minutes:fade') - 0.15, tMi = cue('minutes:minutes') - 0.1, tSk = cue('smoke');
  tl.to(ck, { opacity: 1, duration: 0.25 }, tFa - 0.1);
  ctx.onFrame((t) => {
    const p = clamp((t - tFa) / Math.max(0.6, tSk - tFa));
    ckf.setAttribute('stroke-dashoffset', (CIRC * (1 - p * 0.999)).toFixed(1));
    hand.setAttribute('transform', `rotate(${(p * 360).toFixed(1)} ${CK.x} ${CK.y})`);
  });
  tl.to(steam, { opacity: 0.12, duration: Math.max(0.6, tSk - tFa), ease: 'power1.in' }, tFa);
  ctx.sfx('tick', tFa, { gain: 0.45 });
  const lMin = label(L, 'MINUTES', { x: CK.x, y: CK.y + CK.r + 70, size: 56, color: C.sun, cls: 't-display' });
  fx.in(tl, lMin, tMi);
  ctx.sfx('tick', tMi, { gain: 0.45, pitch: 3 });
  lobe.squint(tl, tMi + 0.1, 0.5, 0.35);

  // ---------------------------------------------------------- phase 10: a new smell, like smoke, stands out
  tl.to(ck, { opacity: 0, duration: 0.22 }, tSk - 0.15);
  fx.out(tl, lMin, tSk - 0.15);
  const smoke = svg('g', { opacity: 0 }); back.appendChild(smoke);
  const PUFF = [[850, 960, 46], [820, 880, 56], [870, 790, 64], [830, 700, 72], [880, 610, 60]];
  const puffs = PUFF.map(([x, y, r]) => { const c = svg('circle', { cx: x, cy: y, r, fill: C.mute, opacity: 0.75 }); smoke.appendChild(c); return c; });
  const pan = box(L, 200, 80, 850, 1060);
  pan.appendChild(svg('rect', { x: -70, y: -20, width: 140, height: 44, rx: 12, fill: C.mute }));
  pan.appendChild(svg('rect', { x: -120, y: -8, width: 60, height: 14, rx: 7, fill: C.mute }));
  const tSo = cue('smoke:smoke') - 0.15;
  fx.in(tl, pan, tSk + 0.05, { from: 0.6 });
  tl.to(smoke, { opacity: 1, duration: 0.3 }, tSo);
  puffs.forEach((c, i) => tl.fromTo(c, { attr: { r: 8 } }, { attr: { r: PUFF[i][2] }, duration: 0.5, ease: 'back.out(1.6)', immediateRender: false }, tSo + i * 0.08));
  ctx.onFrame((t) => { if (t < tSo) return; puffs.forEach((c, i) => c.setAttribute('cy', (PUFF[i][1] - ((t - tSo) * 26 % 1000)).toFixed(1))); });
  ctx.sfx('swish', tSo, { gain: 0.45 });
  lobe.lookTo(tl, tSo + 0.1, 1, -0.6, 0.2);
  const tSt = cue('smoke:stands') - 0.12;
  const pNew = pill(L, 'NEW', 690, 560, C.coral, 64);
  fx.in(tl, pNew, tSt, { from: 0.5 });
  ctx.sfx('ding', tSt, { gain: 0.5 });
  const rrN = rings(over, [[850, 760]], { color: C.coral, width: 8 });
  fx.rings(tl, rrN, tSt + 0.05, { r1: 60, r2: 220, dur: 0.7 });
  lobe.surprise(tl, tSt, 0.6);

  // ---------------------------------------------------------- phase 11: the two-week study
  const tSd = cue('study');
  tl.to([smoke, steam], { opacity: 0, duration: 0.22 }, tSd - 0.2);
  for (const n of [pan, pNew, mug]) fx.out(tl, n, tSd - 0.2);
  ctx.sfx('whoosh', tSd - 0.18, { gain: 0.55 });
  tl.to(lobe, { x: 915, y: 1165, scale: 0.55, duration: 0.6, ease: ctx.EASE.move }, tSd - 0.2);
  lobe.lookTo(tl, tSd + 0.3, -1, -0.6, 0.3);
  const k1 = kicker(L, 'IN ONE STUDY', { y: 340 });
  fx.in(tl, k1, tSd);
  const sh = box(L, 440, 360, 540, 620);
  sh.appendChild(svg('path', { d: 'M-200 -40 L0 -150 L200 -40 Z', fill: C.line }));
  sh.appendChild(svg('rect', { x: -170, y: -50, width: 340, height: 210, rx: 12, fill: C.ink3 }));
  sh.appendChild(svg('rect', { x: 80, y: 40, width: 60, height: 120, rx: 6, fill: C.ink }));
  fx.in(tl, sh, tSd + 0.05, { from: 0.7 });
  ctx.sfx('pop', tSd + 0.05, { gain: 0.45 });
  const bottle = box(L, 120, 180, 470, 690);
  bottle.appendChild(svg('rect', { x: -34, y: -20, width: 68, height: 90, rx: 14, fill: C.sun }));
  bottle.appendChild(svg('rect', { x: -14, y: -46, width: 28, height: 30, rx: 6, fill: C.paper }));
  const bsm = svg('g', { opacity: 0 }); over.appendChild(bsm);
  [[440, 640, 70, 0.3], [500, 640, 80, 2.2]].forEach(([x, y, h, o]) => squiggle(bsm, x, y, h, { off: o, width: 7, amp: 8 }));
  const tSc = cue('study:scent') - 0.12;
  fx.in(tl, bottle, tSc, { from: 0.5 });
  tl.to(bsm, { opacity: 1, duration: 0.3 }, tSc + 0.15);
  ctx.sfx('pop', tSc, { gain: 0.5, pitch: 3 });
  const tiles = [];
  const tTw = cue('study:two') - 0.25, tWk = cue('study:weeks') + 0.25;
  for (let i = 0; i < 14; i++) {
    const r = Math.floor(i / 7), c = i % 7;
    const tb = box(L, 100, 100, 240 + c * 100, 900 + r * 100);
    tb.appendChild(svg('rect', { x: -40, y: -40, width: 80, height: 80, rx: 14, fill: C.ink3 }));
    tb.appendChild(svg('rect', { x: -40, y: -40, width: 80, height: 20, rx: 8, fill: C.cyan }));
    tiles.push(tb);
    const at = tTw + i * ((tWk - tTw) / 14);
    fx.in(tl, tb, at, { from: 0.5, dur: 0.25 });
    if (i % 2 === 0) ctx.sfx('tick', at, { gain: 0.3, pitch: i / 2 });
  }
  const l2w = label(L, '2 WEEKS', { x: 540, y: 1112, size: 56, color: C.cyan, cls: 't-display' });
  fx.in(tl, l2w, cue('study:weeks') - 0.1);

  // ---------------------------------------------------------- phase 12: less sensitive to that one smell
  const tLs = cue('less');
  for (const n of [sh, bottle, l2w, ...tiles]) fx.out(tl, n, tLs - 0.2);
  tl.to(bsm, { opacity: 0, duration: 0.2 }, tLs - 0.2);
  ctx.sfx('swish', tLs - 0.18, { gain: 0.5 });
  const BASE = 1040, BH = 520, BW = 200, BX = [360, 720];
  const chart = svg('g', { opacity: 0 }); back.appendChild(chart);
  chart.appendChild(svg('line', { x1: 170, y1: BASE, x2: 910, y2: BASE, stroke: C.line, 'stroke-width': 8, 'stroke-linecap': 'round' }));
  const barT = svg('rect', { x: BX[0] - BW / 2, y: BASE - BH, width: BW, height: BH, rx: 18, fill: C.sun });
  const barO = svg('rect', { x: BX[1] - BW / 2, y: BASE - BH, width: BW, height: BH, rx: 18, fill: C.sun, opacity: 0.55 });
  chart.append(barT, barO);
  tl.to(chart, { opacity: 1, duration: 0.25 }, tLs - 0.05);
  const kS = label(L, 'SENSITIVITY', { x: 540, y: 440, size: 52, color: C.paper, cls: 't-display' });
  fx.in(tl, kS, tLs);
  const lT = label(L, 'THAT SMELL', { x: BX[0], y: BASE + 50, size: 44, color: C.sun, cls: 't-display' });
  const lO = label(L, 'OTHER SMELLS', { x: BX[1], y: BASE + 50, size: 44, color: C.mute, cls: 't-display' });
  fx.in(tl, lT, tLs + 0.05); fx.in(tl, lO, tLs + 0.15);
  const LOW = 0.3;
  const tLe2 = cue('less:less') - 0.12;
  tl.to(barT, { attr: { y: BASE - BH * LOW, height: BH * LOW }, fill: C.coral, duration: 0.6, ease: 'power3.in' }, tLe2);
  ctx.sfx('drop', tLe2, { gain: 0.5 });
  const dn2 = box(L, 120, 160, BX[0], BASE - BH * LOW - 120);
  dn2.appendChild(svg('path', { d: 'M0 -50 L0 50', stroke: C.coral, 'stroke-width': 16, 'stroke-linecap': 'round' }));
  dn2.appendChild(svg('path', { d: 'M-34 18 L0 54 L34 18', fill: 'none', stroke: C.coral, 'stroke-width': 16, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  fx.in(tl, dn2, tLe2 + 0.45, { from: 0.5, y: -30 });
  const tOne = cue('less:one') - 0.1;
  fx.pulse(tl, lT, tOne, { scale: 1.15 });
  lobe.squint(tl, tLe2 + 0.1, 0.5, 0.45);

  // ---------------------------------------------------------- phase 13: and it took days to come back
  const tB = cue('back');
  fx.out(tl, dn2, tB - 0.1);
  const tDa = cue('back:days') - 0.12, tBk = cue('back:back');
  const lDays = label(L, 'DAYS', { x: BX[0], y: 600, size: 64, color: C.sun, cls: 't-display' });
  fx.in(tl, lDays, tDa);
  tl.to(barT, { attr: { y: BASE - BH * 0.9, height: BH * 0.9 }, fill: C.sun, duration: Math.max(0.8, tBk - tDa + 0.4), ease: 'power1.inOut' }, tDa + 0.05);
  for (let i = 0; i < 4; i++) ctx.sfx('tick', tDa + 0.05 + i * 0.25, { gain: 0.35, pitch: i * 2 });
  lobe.lookTo(tl, tDa, -1, -0.9, 0.3);

  // ---------------------------------------------------------- phase 14: home smells strange after a trip
  const tTr = cue('trip');
  tl.to(chart, { opacity: 0, duration: 0.22 }, tTr - 0.2);
  for (const n of [kS, lT, lO, lDays, k1]) fx.out(tl, n, tTr - 0.2);
  ctx.sfx('whoosh', tTr - 0.18, { gain: 0.55 });
  tl.to(hs, { opacity: 1, duration: 0.3 }, tTr - 0.1);
  tl.to(roomSm, { opacity: 0.85, duration: 0.3 }, tTr);
  // Lobe comes in at the door with a suitcase
  tl.set(lobe, { x: 835, y: LB.y, scale: 1 }, tTr - 0.05);
  tl.to(lobe, { x: LB.x, duration: 0.9, ease: ctx.EASE.move }, tTr + 0.15);
  lobe.lookTo(tl, tTr, -1, 0, 0.2);
  const case_ = box(L, 160, 140, 900, 1050);
  case_.appendChild(svg('path', { d: 'M-24 -36 L-24 -54 L24 -54 L24 -36', fill: 'none', stroke: C.cyan, 'stroke-width': 10, 'stroke-linejoin': 'round' }));
  case_.appendChild(svg('rect', { x: -56, y: -38, width: 112, height: 90, rx: 14, fill: C.cyan }));
  fx.in(tl, case_, tTr + 0.1, { from: 0.6 });
  tl.to(case_, { x: LB.x + 150, duration: 0.9, ease: ctx.EASE.move }, tTr + 0.15);
  const tStr = cue('trip:strange') - 0.12;
  tl.to(roomSm, { opacity: 1, duration: 0.15 }, tStr);
  const lStr = label(L, '!', { x: LB.x, y: 820, size: 130, color: C.sun, cls: 't-display' });
  fx.in(tl, lStr, tStr, { from: 0.4 });
  lobe.surprise(tl, tStr, 0.7);
  ctx.sfx('ding', tStr, { gain: 0.5 });
  const rrH = rings(over, [[LB.x, 930]], { color: C.sun, width: 7 });
  fx.rings(tl, rrH, tStr + 0.05, { r1: 40, r2: 150, dur: 0.6 });
  lobe.lookTo(tl, tStr + 0.2, 0.6, -0.7, 0.3);

  // ---------------------------------------------------------- phase 15: your home still has a smell
  const tL1 = cue('line1');
  fx.out(tl, lStr, tL1 - 0.1);
  fx.out(tl, case_, tL1 + 0.1);
  const tStill = cue('line1:still') - 0.1;
  roomSq.forEach((p, i) => tl.to(p, { attr: { 'stroke-width': 12 }, duration: 0.2, yoyo: true, repeat: 1 }, tStill + i * 0.04));
  ctx.sfx('shimmer', tStill, { gain: 0.4 });

  // ---------------------------------------------------------- phase 16: your brain just stopped telling you
  const tL2 = cue('line2');
  const h4 = headline(L, 'YOUR BRAIN JUST\nSTOPPED *TELLING* YOU', { y: 400, size: 84 });
  gsap.set(h4, { autoAlpha: 0 });
  fx.words(tl, h4, tL2 - 0.05, { stagger: 0.08 });
  const tTe = cue('line2:telling') - 0.1;
  ctx.sfx('thud', tTe, { gain: 0.5 });
  tl.to(lobe.state, { lid: 0.45, duration: 0.25, onUpdate: lobe.apply }, tTe);

  // ---------------------------------------------------------- loop: back to the opening frame
  const tLp = Math.min(cue('line2.end') + 0.05, END - 0.5);
  fx.out(tl, h4, tLp);
  ctx.sfx('swish', tLp, { gain: 0.45 });
  tl.to(lobe.state, { lid: 0, dx: 1, dy: 0, duration: 0.3, onUpdate: lobe.apply }, tLp);
  tl.to(roomSm, { opacity: 0.85, duration: 0.3 }, tLp);
  for (const p of roomSq) tl.set(p, { attr: { 'stroke-width': 8 } }, tLp);
  for (const [n, x, y] of [[guest, GU.x, GU.y], [h1, 540, 400]]) {
    tl.set(n, { x, y: y + 18, scale: 0.92 }, tLp + 0.05);
    tl.to(n, { autoAlpha: 1, scale: 1, y, duration: 0.35, ease: 'power3.out' }, tLp + 0.1);
  }
}
