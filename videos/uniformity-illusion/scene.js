// Uniformity illusion (Otten et al. 2017). Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1300):
//  1 hook        frame 0: "YOUR BRAIN WILL REPAINT THE EDGES OF THIS PICTURE"; a dark square field of white shapes:
//                neat equal circles in the middle, wobbly mixed shapes of every size around them; a yellow dot in the
//                centre. Nothing in the field ever changes while the viewer stares.
//  2 look/hold1  "STARE AT THE YELLOW DOT"; look-here rings on the dot; a thin progress ring round the dot.
//  3 keep/hold2  "DON'T CHECK THE EDGES"; captions quiet; stimulus untouched.
//  4 same        "ALL NEAT CIRCLES?" (captions quiet).
//  5 now         "NOW LOOK AT A CORNER"; small rings pulse at the four corners.
//  6 never       "THE EDGES NEVER CHANGED"; the edge shapes flash cyan, rings round the oddest ones (captions off).
//  7 name        field shrinks up; kicker + "UNIFORMITY ILLUSION" (captions off).
//  8 fuzzy       field back to mid size: edge shapes turn into soft blurs (what side vision gets); dashed ring round the
//                sharp middle; SHARP / FUZZY pills; Lobe enters bottom-left.
//  9 guess       arrows out from the middle; neat circles spread outward in a wave over the blurs: "BEST GUESS".
// 10 study       field small inside a timer ring that fills: "A FEW SECONDS".
// 11 idea        the neat pattern keeps going past the frame, outward on every side; Lobe looks around.
// 12 line        Lobe + "YOU SEE THE MIDDLE." / "YOUR BRAIN PAINTS IN THE REST." (captions off).
// 13 loop        back to frame 0.
import { background, headline, label, kicker, fx, canvas, arrow, rings, ring, Lobe, place, C, svg, clamp, lerp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'WATCH THE\nEDGES *CHANGE*' };
export const captionPos = { y: 1300, yQuiet: 1292 };

const CX = 540, CY = 780;          // field centre (the fixation dot)
const AS = 840;                    // field size (square)
const N = 14, S = 58;              // grid: N x N elements, spacing S
const R0 = 178;                    // radius of the neat middle
const RC = 15;                     // neat circle radius
const f = (v) => v.toFixed(1);

// one wobbly shape centred on (x, y), "size" r, from a seeded generator
function oddShape(x, y, r, kind, rnd) {
  const rot = rnd() * Math.PI * 2;
  if (kind === 0) {                                // wobbly blob
    const n = 7, pts = [];
    for (let i = 0; i < n; i++) {
      const a = rot + i * 2 * Math.PI / n, rr = r * (0.62 + rnd() * 0.7);
      pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]);
    }
    let d = '';
    for (let i = 0; i < n; i++) {
      const p = pts[i], q = pts[(i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
      d += (i === 0 ? `M${f((pts[n - 1][0] + p[0]) / 2)} ${f((pts[n - 1][1] + p[1]) / 2)}` : '') + ` Q${f(p[0])} ${f(p[1])} ${f(m[0])} ${f(m[1])}`;
    }
    return svg('path', { d: d + 'Z' });
  }
  if (kind === 1) {                                // square / diamond
    const pts = [0, 1, 2, 3].map((i) => { const a = rot + i * Math.PI / 2; return `${f(x + Math.cos(a) * r * 1.2)} ${f(y + Math.sin(a) * r * 1.2)}`; });
    return svg('path', { d: `M${pts.join(' L')}Z`, 'stroke-linejoin': 'round' });
  }
  if (kind === 2) {                                // triangle
    const pts = [0, 1, 2].map((i) => { const a = rot + i * 2 * Math.PI / 3; return `${f(x + Math.cos(a) * r * 1.3)} ${f(y + Math.sin(a) * r * 1.3)}`; });
    return svg('path', { d: `M${pts.join(' L')}Z` });
  }
  if (kind === 3) {                                // squashed ellipse
    return svg('ellipse', { cx: f(x), cy: f(y), rx: f(r * 1.25), ry: f(r * (0.45 + rnd() * 0.25)), transform: `rotate(${f(rot * 57.3)} ${f(x)} ${f(y)})` });
  }
  return svg('circle', { cx: f(x), cy: f(y), r: f(r) });   // a circle of the wrong size
}

function field(parent, rng) {
  const s = svg('svg', { width: AS, height: AS, viewBox: `${-AS / 2} ${-AS / 2} ${AS} ${AS}` });
  s.style.overflow = 'visible';
  const H2 = AS / 2;
  s.appendChild(svg('defs', {}, [
    svg('clipPath', { id: 'uclip' }, [svg('rect', { x: -H2, y: -H2, width: AS, height: AS, rx: 44 })]),
    svg('radialGradient', { id: 'ufz' }, [
      svg('stop', { offset: '0%', 'stop-color': C.paper, 'stop-opacity': 0.62 }),
      svg('stop', { offset: '45%', 'stop-color': C.paper, 'stop-opacity': 0.38 }),
      svg('stop', { offset: '100%', 'stop-color': C.paper, 'stop-opacity': 0 }),
    ]),
  ]));
  s.appendChild(svg('rect', { x: -H2 - 14, y: -H2 - 14, width: AS + 28, height: AS + 28, rx: 56, fill: 'rgba(84,104,255,.18)' }));
  // the pattern carried on past the frame (only for the "same all over" beat)
  const beyond = svg('g', { fill: C.paper, opacity: 0 });
  for (let j = -9; j < N + 9; j++) for (let i = -9; i < N + 9; i++) {
    if (i >= 0 && i < N && j >= 0 && j < N) continue;
    const x = (i - (N - 1) / 2) * S, y = (j - (N - 1) / 2) * S;
    const d = Math.hypot(x, y), o = clamp(1 - (d - 430) / 520);
    if (o > 0.04) beyond.appendChild(svg('circle', { cx: f(x), cy: f(y), r: RC, opacity: o.toFixed(2) }));
  }
  s.appendChild(beyond);
  const inner = svg('g', { 'clip-path': 'url(#uclip)' });
  inner.appendChild(svg('rect', { x: -H2, y: -H2, width: AS, height: AS, fill: '#04060F' }));
  const centreG = svg('g', { fill: C.paper });
  const outerG = svg('g', { fill: C.paper });
  const fuzzyG = svg('g', { opacity: 0 });
  const copyG = svg('g', { fill: C.paper, opacity: 0 });
  const outer = [];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = (i - (N - 1) / 2) * S, y = (j - (N - 1) / 2) * S, d = Math.hypot(x, y);
    if (d < R0) { centreG.appendChild(svg('circle', { cx: f(x), cy: f(y), r: RC })); continue; }
    const jx = x + (rng() - 0.5) * 12, jy = y + (rng() - 0.5) * 12;
    const r = 7 + rng() * 16, kind = Math.floor(rng() * 5);
    const shp = oddShape(jx, jy, r, kind, rng);
    outerG.appendChild(shp);
    const fz = svg('circle', { cx: f(jx), cy: f(jy), r: f(r * 1.7 + 6), fill: 'url(#ufz)' });
    fuzzyG.appendChild(fz);
    const cp = svg('circle', { cx: f(x), cy: f(y), r: RC, opacity: 0 });
    copyG.appendChild(cp);
    outer.push({ x: jx, y: jy, d, r, kind, shp, fz, cp });
  }
  inner.append(centreG, outerG, fuzzyG, copyG);
  s.appendChild(inner);
  s.appendChild(svg('rect', { x: -H2, y: -H2, width: AS, height: AS, rx: 44, fill: 'none', stroke: C.line, 'stroke-width': 5 }));
  // fixation dot
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: 17, fill: '#04060F' }));
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: 12, fill: C.sun }));
  parent.appendChild(s); place(s, CX, CY);
  Object.assign(s, { centreG, outerG, fuzzyG, copyG, beyond, outer });
  return s;
}

function pill(parent, text, x, y, color = C.paper, size = 44) {
  const n = label(parent, text, { x, y, size, color, cls: 't-display' });
  Object.assign(n.style, { background: C.ink, padding: '4px 22px 8px', borderRadius: '30px' });
  return n;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));
  const rnd = ctx.rng(23);

  // ---------------------------------------------------------- phase 1: hook (frame 0)
  const stim = field(L, rnd);
  const h0 = headline(L, 'YOUR BRAIN WILL REPAINT\nTHE *EDGES* OF THIS PICTURE', { y: 258, size: 72 });

  // ---------------------------------------------------------- phase 2: stare at the dot
  const tLook = cue('look') - 0.1;
  const h1 = headline(L, 'STARE AT THE *YELLOW* *DOT*', { y: 268, size: 86 });
  gsap.set(h1, { autoAlpha: 0 });
  fx.out(tl, h0, tLook - 0.12);
  fx.words(tl, h1, tLook);
  const dotRings = rings(over, [[CX, CY]], { color: C.sun, width: 6 });
  fx.rings(tl, dotRings, cue('look:dot') - 0.1, { r1: 22, r2: 80 });
  ctx.sfx('pop', cue('look:dot') - 0.1, { gain: 0.5 });

  // thin progress ring round the dot while the viewer stares
  const PR = 40, circ = 2 * Math.PI * PR;
  const arc = svg('circle', { cx: CX, cy: CY, r: PR, fill: 'none', stroke: C.paper, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-dasharray': circ, 'stroke-dashoffset': circ, opacity: 0, transform: `rotate(-90 ${CX} ${CY})` });
  over.appendChild(arc);
  const tArc0 = cue('hold1'), tArc1 = cue('now') - 0.1;

  // ---------------------------------------------------------- phase 3: keep your eyes there
  const tKeep = cue('keep') - 0.1;
  const h2 = headline(L, "DON'T CHECK THE *EDGES*", { y: 268, size: 88 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.out(tl, h1, tKeep - 0.12);
  fx.words(tl, h2, tKeep);

  // ---------------------------------------------------------- phase 4: all neat circles?
  const tSame = cue('same') - 0.1;
  const h3 = headline(L, 'ALL NEAT *CIRCLES?*', { y: 268, size: 96 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.out(tl, h2, tSame - 0.12);
  fx.words(tl, h3, tSame);
  ctx.sfx('rise', tArc1 - 2.6, { gain: 0.5 });

  // ---------------------------------------------------------- phase 5: now look at a corner
  const tNow = cue('now') - 0.1;
  const h4 = headline(L, 'NOW LOOK AT A *CORNER*', { y: 268, size: 92 });
  gsap.set(h4, { autoAlpha: 0 });
  fx.out(tl, h3, tNow - 0.12);
  fx.words(tl, h4, tNow);
  const K = AS / 2 - 70;
  const cornerRings = rings(over, [[CX - K, CY - K], [CX + K, CY - K], [CX + K, CY + K], [CX - K, CY + K]], { color: C.sun, width: 6 });
  fx.rings(tl, cornerRings, cue('now:corner') - 0.1, { r1: 30, r2: 95, stagger: 0.1 });
  ctx.sfx('pop', cue('now:corner') - 0.1, { gain: 0.5 });

  // ---------------------------------------------------------- phase 6: the edges never changed
  const tNv = cue('never');
  const h5 = headline(L, 'THE EDGES NEVER *CHANGED*', { y: 268, size: 86 });
  gsap.set(h5, { autoAlpha: 0 });
  fx.out(tl, h4, tNv - 0.2);
  fx.words(tl, h5, tNv - 0.08, { stagger: 0.08 });
  ctx.sfx('ding', tNv, { gain: 0.8 });
  ctx.sfx('thud', cue('never:changed') - 0.05, { gain: 0.75 });
  const tW = cue('never:Wobbly') - 0.1;
  tl.to(stim.outerG, { fill: C.cyan, duration: 0.25, ease: 'power2.out' }, tW);
  tl.to(stim.outerG, { fill: C.paper, duration: 0.35, ease: 'power2.inOut' }, cue('never.end') + 0.05);
  ctx.sfx('shimmer', tW, { gain: 0.5 });
  // rings round a few of the oddest edge shapes (big non-circles, one per corner area)
  const picks = [];
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, -1], [0, 1]]) {
    const cand = stim.outer.filter((o) => o.kind !== 4 && o.r > 14 && Math.sign(Math.round(o.x / 150)) === sx && Math.sign(Math.round(o.y / 150)) === sy);
    if (cand.length) picks.push(cand[Math.floor(cand.length / 2)]);
  }
  const oddRings = rings(over, picks.map((o) => [CX + o.x, CY + o.y]), { color: C.sun, width: 6 });
  fx.rings(tl, oddRings, cue('never:every') - 0.15, { r1: 26, r2: 80, stagger: 0.07 });
  ctx.sfx('tick', cue('never:every') - 0.15, { gain: 0.5 });

  ctx.onFrame((t) => {
    arc.setAttribute('stroke-dashoffset', (circ * (1 - clamp((t - tArc0) / (tArc1 - tArc0)))).toFixed(1));
    arc.setAttribute('opacity', (0.55 * clamp((t - tArc0) * 4) * clamp((tArc1 + 0.25 - t) * 4)).toFixed(3));
  });

  // ---------------------------------------------------------- phase 7: the name
  const tN = cue('name');
  fx.out(tl, h5, tN - 0.2);
  tl.to(stim, { scale: 0.55, y: 560, duration: 0.65, ease: ctx.EASE.move }, tN - 0.15);
  ctx.sfx('whoosh', tN - 0.15, { gain: 0.7 });
  const k1 = kicker(L, 'IT HAS A NAME', { y: 860 });
  const hN = headline(L, 'UNIFORMITY\n*ILLUSION*', { y: 1000, size: 124 });
  gsap.set([k1, hN], { autoAlpha: 0 });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, hN, cue('name:uniformity') - 0.1, { stagger: 0.16 });
  ctx.sfx('thud', cue('name:illusion') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 8: side vision is fuzzy
  const tF = cue('fuzzy');
  const SM = 0.78, SY = 700;
  fx.out(tl, k1, tF - 0.22); fx.out(tl, hN, tF - 0.22);
  tl.to(stim, { scale: SM, y: SY, duration: 0.6, ease: ctx.EASE.move }, tF - 0.2);
  ctx.sfx('swish', tF - 0.2, { gain: 0.6 });
  const k2 = kicker(L, 'WHAT YOUR EYES ACTUALLY GET', { y: 318 });
  gsap.set(k2, { autoAlpha: 0 });
  fx.in(tl, k2, tF + 0.05);
  const sharpRing = svg('circle', { cx: CX, cy: SY, r: f(R0 * SM), fill: 'none', stroke: C.sun, 'stroke-width': 6, 'stroke-dasharray': '16 12', opacity: 0 });
  over.appendChild(sharpRing);
  const sharpL = pill(L, 'SHARP', CX, SY - R0 * SM - 4, C.sun, 42);
  const fuzzyL = pill(L, 'FUZZY', CX + 250, SY - 260, C.paper, 46);
  const fuzzyL2 = pill(L, 'FUZZY', CX - 250, SY + 260, C.paper, 46);
  gsap.set([sharpL, fuzzyL, fuzzyL2], { autoAlpha: 0 });
  const tCen = cue('fuzzy:center') - 0.15;
  tl.to(sharpRing, { opacity: 1, duration: 0.25 }, tCen);
  fx.in(tl, sharpL, tCen + 0.05);
  ctx.sfx('pop', tCen, { gain: 0.5 });
  const tFz = cue('fuzzy:fuzzy') - 0.25;
  tl.to(stim.outerG, { opacity: 0, duration: 0.45, ease: 'power1.inOut' }, tFz);
  tl.to(stim.fuzzyG, { opacity: 1, duration: 0.45, ease: 'power1.inOut' }, tFz);
  fx.in(tl, fuzzyL, tFz + 0.1); fx.in(tl, fuzzyL2, tFz + 0.2);
  ctx.sfx('wipe', tFz, { gain: 0.5 });
  const lobe = Lobe(L, { x: 170, y: 1125, size: 170 });
  gsap.set(lobe, { autoAlpha: 0 });
  lobe.idle(ctx);
  lobe.look(0.9, -0.9);
  fx.in(tl, lobe, cue('fuzzy:vision') - 0.1, { from: 0.4 });
  lobe.squint(tl, cue('fuzzy:fuzzy') + 0.1, 0.7);

  // ---------------------------------------------------------- phase 9: best guess, copied from the middle
  const tG = cue('guess');
  fx.out(tl, k2, tG - 0.2);
  for (const n of [fuzzyL, fuzzyL2]) fx.out(tl, n, cue('guess:fills') - 0.15);
  const k3 = kicker(L, "YOUR BRAIN'S BEST GUESS", { y: 318 });
  gsap.set(k3, { autoAlpha: 0 });
  fx.in(tl, k3, cue('guess:best') - 0.1);
  const arrs = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([dx, dy]) => {
    const a = arrow(over, CX + dx * 150, SY + dy * 150, CX + dx * 285, SY + dy * 285, { color: C.coral, width: 10, bend: 0 });
    gsap.set(a, { autoAlpha: 0 }); return a;
  });
  const tCopy = cue('guess:copied') - 0.15;
  arrs.forEach((a, i) => { tl.set(a, { autoAlpha: 1 }, tCopy + i * 0.06); fx.draw(tl, a.path, tCopy + i * 0.06, 0.35); fx.draw(tl, a.head, tCopy + i * 0.06 + 0.25, 0.15); });
  ctx.sfx('swish', tCopy, { gain: 0.5 });
  const tW0 = cue('guess:fills') - 0.05, tW1 = cue('guess.end') + 0.1;
  tl.set(stim.copyG, { opacity: 1 }, tW0);
  ctx.sfx('rise', tW0, { gain: 0.45 });
  lobe.lookTo(tl, tW0, 0.9, -1, 0.3);
  lobe.surprise(tl, cue('guess:middle'), 0.5);
  ctx.onFrame((t) => {
    const R = lerp(R0 - 30, 640, clamp((t - tW0) / (tW1 - tW0)));
    for (const o of stim.outer) {
      const c = clamp((R - o.d) / 70);
      o.cp.setAttribute('opacity', c.toFixed(3));
      o.fz.setAttribute('opacity', (1 - c).toFixed(3));
    }
  });

  // ---------------------------------------------------------- phase 10: in one study, a few seconds
  const tS = cue('study');
  for (const n of [k3, sharpL]) fx.out(tl, n, tS - 0.2);
  for (const a of arrs) fx.fadeOut(tl, a, tS - 0.2, 0.2);
  fx.fadeOut(tl, sharpRing, tS - 0.2, 0.2);
  const SS = 0.5, STY = 660;
  tl.to(stim, { scale: SS, y: STY, duration: 0.55, ease: ctx.EASE.move }, tS - 0.15);
  ctx.sfx('whoosh', tS - 0.15, { gain: 0.55 });
  const k4 = kicker(L, 'IN ONE STUDY', { y: 318 });
  gsap.set(k4, { autoAlpha: 0 });
  fx.in(tl, k4, tS + 0.02);
  const timer = ring(over, CX, STY, 300, { color: C.sun, width: 12 });
  gsap.set(timer, { autoAlpha: 0 });
  fx.fadeIn(tl, timer, tS + 0.05, 0.25);
  const tT0 = cue('study:kicked') - 0.1, tT1 = cue('study:seconds.end');
  const fewL = headline(L, 'A FEW *SECONDS*', { y: 1060, size: 96 });
  gsap.set(fewL, { autoAlpha: 0 });
  fx.in(tl, fewL, cue('study:few') - 0.1);
  ctx.sfx('tick', cue('study:few') - 0.1, { gain: 0.6 });
  lobe.lookTo(tl, tS + 0.1, 1, -0.6, 0.3);
  ctx.onFrame((t) => timer.set(clamp((t - tT0) / (tT1 - tT0))));

  // ---------------------------------------------------------- phase 11: one leading idea, the same all over
  const tI = cue('idea');
  fx.out(tl, k4, tI - 0.2); fx.out(tl, fewL, tI - 0.2);
  fx.fadeOut(tl, timer, tI - 0.2, 0.2);
  tl.to(stim, { scale: 0.62, y: 700, duration: 0.6, ease: ctx.EASE.move }, tI - 0.15);
  ctx.sfx('swish', tI - 0.15, { gain: 0.55 });
  tl.to(stim.beyond, { opacity: 1, duration: 0.8, ease: 'power1.inOut' }, cue('idea:world') - 0.2);
  ctx.sfx('shimmer', cue('idea:world') - 0.2, { gain: 0.45 });
  const outArr = [[0, -1], [1, 0], [0, 1], [-1, 0]].map(([dx, dy]) => {
    const a = arrow(over, CX + dx * 300, 700 + dy * 300, CX + dx * 430, 700 + dy * 430, { color: C.sun, width: 9, bend: 0 });
    gsap.set(a, { autoAlpha: 0 }); return a;
  });
  const tAll = cue('idea:same') - 0.1;
  outArr.forEach((a, i) => { tl.set(a, { autoAlpha: 1 }, tAll + i * 0.05); fx.draw(tl, a.path, tAll + i * 0.05, 0.3); fx.draw(tl, a.head, tAll + i * 0.05 + 0.2, 0.15); });
  lobe.lookTo(tl, cue('idea:bets') - 0.1, -1, -0.4, 0.25);
  lobe.lookTo(tl, cue('idea:world'), 1, -0.4, 0.3);
  lobe.lookTo(tl, cue('idea:over'), 0, -1, 0.25);

  // ---------------------------------------------------------- phase 12: the line
  const tLn = cue('line');
  for (const a of outArr) fx.fadeOut(tl, a, tLn - 0.2, 0.2);
  fx.out(tl, stim, tLn - 0.22);
  tl.to(lobe, { x: 540, y: 520, scale: 1.6, duration: 0.55, ease: ctx.EASE.move }, tLn - 0.2);
  lobe.lookTo(tl, tLn, 0, 0.7, 0.3);
  ctx.sfx('swish', tLn - 0.2, { gain: 0.6 });
  const hL1 = headline(L, 'YOU SEE\nTHE MIDDLE.', { y: 800, size: 104, color: C.mute });
  const hL2 = headline(L, 'YOUR BRAIN PAINTS\nIN THE *REST.*', { y: 1060, size: 104 });
  gsap.set([hL1, hL2], { autoAlpha: 0 });
  fx.words(tl, hL1, tLn, { stagger: 0.08 });
  fx.words(tl, hL2, cue('line:Your') - 0.08, { stagger: 0.09 });
  ctx.sfx('thud', cue('line:rest') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('line:rest') + 0.3);

  // ---------------------------------------------------------- loop back to frame 0
  const tLoop = cue('loop');
  for (const n of [hL1, hL2, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.set(stim.beyond, { opacity: 0 }, tLoop - 0.05);
  tl.set(stim.copyG, { opacity: 0 }, tLoop - 0.05);
  tl.set(stim.fuzzyG, { opacity: 0 }, tLoop - 0.05);
  tl.set(stim.outerG, { opacity: 1 }, tLoop - 0.05);
  tl.set(stim, { x: CX, y: CY, scale: 0.6 }, tLoop - 0.05);
  tl.to(stim, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tLoop);
  tl.fromTo(h0, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1, y: 258, duration: 0.35, immediateRender: false }, tLoop + 0.2);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
}
