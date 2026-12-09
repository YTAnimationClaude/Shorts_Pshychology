// Contagious yawning (Provine 1986; Massen & Gallup 2017 review). Format "experiment".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook/yawn/jaw  frame 0: "WATCH LOBE. DON'T YAWN." over a big Lobe looking at you. During the silent hold Lobe yawns:
//                   eyes squeeze shut, the body stretches tall and tilts back, stretch lines, then it sags back. "jaw": Lobe peeks.
//  2 lab/smile      "ONE STUDY": two screens. Left: a man (blue figure) on video, stretching in a yawn again and again,
//                   label YAWNING, a participant (paper figure) watching. Right, on "Another group": the same man, SMILING.
//  3 half/fifth     "YAWNED WITHIN 5 MINUTES": two bars, YAWN VIDEO 55 %, SMILE VIDEO 21 %, each grows on its words.
//  4 read/now       A page of grey text lines; the word YAWN types itself in sun on "Reading"; on "right now" rings around it,
//                   Lobe's eyes go heavy.
//  5 name           "CONTAGIOUS YAWNING" (captions off), Lobe surprised.
//  6 why/empathy    "STILL DEBATED" + a big "?"; then "EMPATHY?" with a MIXED stamp.
//  7 clear          FACES (figure), SOUNDS (sound arcs), WORDS ("Aa"), each with a coral arrow into Lobe.
//  8 edit           Lobe big: "YOU DON'T DECIDE." / "YOUR BRAIN DOES." (captions off), slow heavy blink.
//  9 loop           back to frame 0.
import { background, headline, label, kicker, fx, canvas, arrow, rings, Lobe, figure, panel, bars, stamp, place, C, svg, clamp, ease } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'TRY NOT\nTO *YAWN*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const MAN = '#5468FF';
const LX = 540, LY = 840;                 // Lobe's home (frame 0)

// A figure whose body can stretch (a yawn) from its feet: returns the svg with .pose(sy, tilt)
function stretchy(parent, opts) {
  const s = figure(parent, opts);
  const g = svg('g', {});
  [...s.children].slice(1).forEach((c) => g.appendChild(c));
  s.appendChild(g);
  s.pose = (k) => {   // k: 0 = rest, 1 = full yawn
    const sy = 1 + 0.22 * k, sx = 1 - 0.08 * k;
    g.setAttribute('transform', `translate(50 98) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(-50 -98)`);
    const head = g.querySelector('circle');
    head.setAttribute('cy', (27 - 6 * k).toFixed(2));
  };
  return s;
}
// one yawn cycle, 0..1 -> stretch amount (slow up, short hold, quick sag)
const yawnCurve = (p) => (p <= 0 || p >= 1) ? 0 : p < 0.5 ? ease.inOut(p / 0.5) : p < 0.72 ? 1 : 1 - ease.inOut((p - 0.72) / 0.28);

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.coral });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: frame 0, the test
  const h1 = headline(L, "WATCH LOBE.\nDON'T *YAWN.*", { y: 330, size: 110 });
  const lobe = Lobe(L, { x: LX, y: LY, size: 480 });
  lobe.idle(ctx); lobe.look(0, 0.15);
  gsap.set(lobe, { transformOrigin: '50% 88%' });

  // stretch lines around Lobe during the yawn
  const lines = svg('g', { opacity: 0 });
  for (const [x1, y1, x2, y2] of [[270, 620, 215, 575], [810, 620, 865, 575], [235, 820, 170, 820], [845, 820, 910, 820]]) {
    lines.appendChild(svg('line', { x1, y1, x2, y2, stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round' }));
  }
  over.appendChild(lines);

  const tY0 = cue('yawn'), tY1 = cue('jaw');
  const yd = tY1 - tY0;
  tl.to(lobe, { scaleY: 1.16, scaleX: 0.9, rotation: -3, duration: yd * 0.45, ease: 'power2.inOut' }, tY0 + 0.05);
  tl.to(lobe.state, { lid: 0.8, duration: yd * 0.3, ease: 'power2.in', onUpdate: lobe.apply }, tY0 + 0.15);
  const yaw = label(L, 'yaaawn…', { x: LX, y: 1160, size: 60, color: C.mute, cls: 't-display' });
  gsap.set(yaw, { autoAlpha: 0 });
  fx.in(tl, yaw, tY0 + yd * 0.3);
  fx.out(tl, yaw, tY0 + yd * 0.85);
  tl.to(lobe.state, { dy: -0.6, duration: yd * 0.3, onUpdate: lobe.apply }, tY0 + 0.15);
  tl.fromTo(lines, { opacity: 0, scale: 0.85, transformOrigin: `${LX}px 680px` }, { opacity: 1, scale: 1.05, duration: 0.4, immediateRender: false }, tY0 + yd * 0.35);
  tl.to(lines, { opacity: 0, duration: 0.25 }, tY0 + yd * 0.72);
  tl.to(lobe, { scaleY: 0.96, scaleX: 1.04, rotation: 0, duration: yd * 0.25, ease: 'power2.out' }, tY0 + yd * 0.7);
  tl.to(lobe, { scaleY: 1, scaleX: 1, duration: 0.3, ease: 'power2.out' }, tY0 + yd * 0.7 + yd * 0.25);
  ctx.sfx('rise', tY0 + 0.05, { gain: 0.45 });
  ctx.sfx('drop', tY0 + yd * 0.7, { gain: 0.5 });
  // jaw: Lobe opens its eyes and looks at you, a little heavy-lidded
  tl.to(lobe.state, { lid: 0.3, dy: 0.15, duration: 0.3, onUpdate: lobe.apply }, tY1 - 0.15);
  fx.out(tl, h1, tY1 - 0.1);
  lobe.blink(tl, cue('jaw:jaw') + 0.1);
  tl.to(lobe.state, { lid: 0, duration: 0.2, onUpdate: lobe.apply }, cue('jaw:jaw') + 0.3);

  // ---------------------------------------------------------- phase 2: the study
  const tLab = cue('lab');
  tl.to(lobe, { x: 870, y: 1080, scale: 0.34, duration: 0.55, ease: ctx.EASE.move }, tLab - 0.25);
  lobe.lookTo(tl, tLab + 0.2, -0.9, -0.5, 0.3);
  ctx.sfx('whoosh', tLab - 0.25, { gain: 0.6 });
  const kLab = kicker(L, 'ONE STUDY', { y: 330 });
  const scr = [310, 770].map((x) => panel(L, { x, y: 600, w: 400, h: 330, fill: C.ink3, radius: 36 }));
  const men = [310, 770].map((x) => stretchy(L, { x, y: 640, size: 190, color: MAN }));
  const viewers = [310, 770].map((x) => figure(L, { x, y: 980, size: 180, color: C.paper }));
  const lYawn = label(L, 'YAWNING', { x: 310, y: 820, size: 52, color: C.sun, cls: 't-display' });
  const lSmile = label(L, 'SMILING', { x: 770, y: 820, size: 52, color: C.cyan, cls: 't-display' });
  const group = [kLab, ...scr, ...men, ...viewers, lYawn, lSmile];
  gsap.set(group, { autoAlpha: 0 });
  fx.in(tl, kLab, tLab + 0.05);
  fx.in(tl, viewers[0], cue('lab:people') - 0.1);
  ctx.sfx('pop', cue('lab:people') - 0.1, { gain: 0.5 });
  fx.in(tl, scr[0], cue('lab:watched') - 0.15);
  fx.in(tl, men[0], cue('lab:video') - 0.1);
  ctx.sfx('pop', cue('lab:video') - 0.1, { gain: 0.5, pitch: 3 });
  fx.in(tl, lYawn, cue('lab:yawning') - 0.1);
  const tSm = cue('smile');
  fx.in(tl, viewers[1], tSm - 0.05);
  fx.in(tl, scr[1], cue('smile:watched') - 0.15);
  fx.in(tl, men[1], cue('smile:him') - 0.1);
  ctx.sfx('pop', cue('smile:him') - 0.1, { gain: 0.5, pitch: 5 });
  fx.in(tl, lSmile, cue('smile:smile') - 0.1);
  lobe.lookTo(tl, tSm, 0.4, -0.5, 0.3);

  const tHalf = cue('half');
  const tYs = cue('lab:yawning') - 0.2;
  ctx.onFrame((t) => {
    if (t > tHalf + 0.3) return;
    // the man on the left yawns again and again (1.6 s cycle, slow, no flashing)
    const p = t < tYs ? 0 : ((t - tYs) % 1.6) / 1.6;
    men[0].pose(yawnCurve(p));
    // the man on the right "smiles": a small happy bob
    const b = t < tSm ? 0 : 0.5 + 0.5 * Math.sin((t - tSm) * 5.2 - Math.PI / 2);
    men[1].pose(-0.12 * b);
  });

  // ---------------------------------------------------------- phase 3: the result
  for (const n of group) fx.out(tl, n, tHalf - 0.22);
  ctx.sfx('whoosh', tHalf - 0.2, { gain: 0.6 });
  const kRes = kicker(L, 'YAWNED WITHIN 5 MINUTES', { y: 330 });
  const b = bars(L, { y: 720, w: 720, h: 640, max: 60, unit: '%', items: [
    { label: 'WATCHED\nYAWNS', value: 55, color: C.sun },
    { label: 'WATCHED\nSMILES', value: 21, color: C.cyan },
  ] });
  gsap.set([kRes, b], { autoAlpha: 0 });
  fx.in(tl, kRes, tHalf + 0.05);
  tl.to(b, { autoAlpha: 1, duration: 0.25 }, tHalf + 0.1);
  b.growOne(tl, 0, cue('half:half') - 0.25, 0.8);
  ctx.sfx('rise', cue('half:half') - 0.3, { gain: 0.6 });
  ctx.sfx('thud', cue('half:half') + 0.3, { gain: 0.6 });
  b.growOne(tl, 1, cue('fifth:one') - 0.2, 0.7);
  ctx.sfx('pop', cue('fifth:one') - 0.2, { gain: 0.6 });
  lobe.lookTo(tl, tHalf + 0.2, -1, -0.6, 0.3);
  lobe.lookTo(tl, cue('fifth') , -0.3, -0.6, 0.3);

  // ---------------------------------------------------------- phase 4: reading about it
  const tRead = cue('read');
  fx.out(tl, kRes, tRead - 0.22); fx.out(tl, b, tRead - 0.22);
  ctx.sfx('swish', tRead - 0.2, { gain: 0.6 });
  const page = panel(L, { x: 500, y: 690, w: 640, h: 640, fill: C.ink3, radius: 30 });
  const pageLines = svg('g', {});
  const widths = [520, 470, 500, 0, 430, 510, 380];
  widths.forEach((w, i) => {
    if (!w) return;
    pageLines.appendChild(svg('rect', { x: 240, y: 450 + i * 70, width: w, height: 22, rx: 11, fill: C.line }));
  });
  over.appendChild(pageLines);
  // the word, typed in the empty line
  const word = label(L, '', { x: 500, y: 662, size: 120, color: C.sun, cls: 't-display' });
  gsap.set([page, pageLines, word], { autoAlpha: 0 });
  fx.in(tl, page, tRead - 0.05);
  tl.to(pageLines, { autoAlpha: 1, duration: 0.3 }, tRead + 0.1);
  const tType = cue('read:Reading') - 0.1;
  tl.set(word, { autoAlpha: 1 }, tType);
  ctx.onFrame((t) => { const n = clamp(Math.floor((t - tType) / 0.12) + 1, 0, 4); word.textContent = 'YAWN'.slice(0, n); });
  ctx.sfx('tick', tType, { gain: 0.5 });
  ctx.sfx('tick', tType + 0.24, { gain: 0.5 });
  lobe.lookTo(tl, tRead + 0.2, -1, -0.9, 0.3);
  // right now: rings around the word, Lobe's eyes go heavy
  const tNow = cue('now');
  const rr = rings(over, [[500, 662]], { color: C.sun });
  fx.rings(tl, rr, tNow - 0.05, { r1: 60, r2: 260, dur: 0.7 });
  fx.pulse(tl, word, tNow, { scale: 1.15 });
  ctx.sfx('ding', tNow - 0.05, { gain: 0.6 });
  tl.to(lobe.state, { lid: 0.5, duration: 0.4, onUpdate: lobe.apply }, tNow + 0.1);
  lobe.lookTo(tl, tNow + 0.1, -0.2, 0.2, 0.3);

  // ---------------------------------------------------------- phase 5: the name
  const tName = cue('name');
  for (const n of [page, pageLines, word]) fx.out(tl, n, tName - 0.22);
  const h2 = headline(L, 'CONTAGIOUS\n*YAWNING*', { y: 640, size: 140 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, cue('name:contagious') - 0.1, { stagger: 0.14 });
  ctx.sfx('thud', cue('name:yawning') - 0.05, { gain: 0.8 });
  tl.to(lobe.state, { lid: 0, duration: 0.15, onUpdate: lobe.apply }, cue('name:yawning') - 0.1);
  lobe.surprise(tl, cue('name:yawning') - 0.05, 0.5);
  lobe.lookTo(tl, cue('name:yawning'), -0.7, -0.9, 0.3);

  // ---------------------------------------------------------- phase 6: why? empathy? mixed
  const tWhy = cue('why');
  fx.out(tl, h2, tWhy - 0.2);
  const kWhy = kicker(L, 'STILL DEBATED', { y: 330 });
  const q = headline(L, '*?*', { y: 660, size: 360 });
  gsap.set([kWhy, q], { autoAlpha: 0 });
  fx.in(tl, q, tWhy - 0.05);
  fx.in(tl, kWhy, cue('why:debated') - 0.1);
  ctx.sfx('pop', tWhy - 0.05, { gain: 0.6 });
  lobe.lookTo(tl, tWhy + 0.1, -0.9, -0.8, 0.3);
  lobe.squint(tl, cue('why:debated'), 0.5);
  const tEmp = cue('empathy');
  fx.out(tl, q, cue('empathy:empathy') - 0.25);
  const hEmp = headline(L, 'EMPATHY?', { y: 560, size: 130, color: C.paper });
  const st = stamp(L, 'MIXED', { y: 800, size: 150, color: C.sun });
  gsap.set([hEmp, st], { autoAlpha: 0 });
  fx.in(tl, hEmp, cue('empathy:empathy') - 0.1);
  ctx.sfx('pop', cue('empathy:empathy') - 0.1, { gain: 0.6 });
  fx.stamp(tl, st, cue('empathy:mixed') - 0.15);
  ctx.sfx('thud', cue('empathy:mixed') - 0.05, { gain: 0.8 });
  lobe.lookTo(tl, tEmp + 0.2, -0.8, -0.4, 0.3);

  // ---------------------------------------------------------- phase 7: faces, sounds, words
  const tClear = cue('clear');
  for (const n of [kWhy, hEmp, st]) fx.out(tl, n, tClear - 0.22);
  ctx.sfx('swish', tClear - 0.2, { gain: 0.6 });
  tl.to(lobe, { x: 540, y: 1060, scale: 0.42, duration: 0.55, ease: ctx.EASE.move }, tClear - 0.2);
  const kClear = kicker(L, "WHAT'S CLEAR", { y: 330 });
  const IY = 560, XS = [230, 540, 850];
  const iFace = figure(L, { x: XS[0], y: IY, size: 190, color: MAN });
  const iSound = svg('svg', { width: 220, height: 220, viewBox: '-110 -110 220 220' });
  iSound.style.overflow = 'visible';
  iSound.appendChild(svg('circle', { cx: -50, cy: 0, r: 20, fill: C.paper }));
  for (const r of [45, 80, 115]) iSound.appendChild(svg('path', { d: `M${-50 + r * 0.7} ${-r * 0.7} A${r} ${r} 0 0 1 ${-50 + r * 0.7} ${r * 0.7}`, fill: 'none', stroke: C.paper, 'stroke-width': 13, 'stroke-linecap': 'round' }));
  L.appendChild(iSound); place(iSound, XS[1], IY);
  const iWord = label(L, 'Aa', { x: XS[2], y: IY, size: 160, color: C.paper, cls: 't-display' });
  const lbls = ['FACES', 'SOUNDS', 'WORDS'].map((t, i) => label(L, t, { x: XS[i], y: IY + 150, size: 48, color: C.cyan, cls: 't-display' }));
  const arrows = XS.map((x) => { const a = arrow(over, x, IY + 210, 540 + (x - 540) * 0.25, 960, { color: C.coral, bend: x === 540 ? 0 : (x < 540 ? -0.2 : 0.2) }); return a; });
  const icons = [iFace, iSound, iWord];
  gsap.set([kClear, ...icons, ...lbls, ...arrows], { autoAlpha: 0 });
  fx.in(tl, kClear, tClear + 0.05);
  ['faces', 'sounds', 'words'].forEach((w, i) => {
    const at = cue(`clear:${w}`) - 0.12;
    fx.in(tl, icons[i], at); fx.in(tl, lbls[i], at + 0.05);
    tl.set(arrows[i], { autoAlpha: 1 }, at + 0.1);
    fx.draw(tl, arrows[i].path, at + 0.1, 0.35);
    ctx.sfx('pop', at, { gain: 0.55, pitch: i * 2 });
  });
  lobe.lookTo(tl, tClear + 0.1, 0, -1, 0.3);
  lobe.surprise(tl, cue('clear:words') + 0.2, 0.4);

  // ---------------------------------------------------------- phase 8: the line
  const tEdit = cue('edit');
  for (const n of [kClear, ...icons, ...lbls, ...arrows]) fx.out(tl, n, tEdit - 0.22);
  tl.to(lobe, { x: 540, y: 600, scale: 0.72, duration: 0.55, ease: ctx.EASE.move }, tEdit - 0.2);
  lobe.lookTo(tl, tEdit, 0, 0.3, 0.3);
  ctx.sfx('swish', tEdit - 0.2, { gain: 0.6 });
  const h4 = headline(L, "YOU DON'T DECIDE.", { y: 950, size: 86, color: C.mute });
  const h5 = headline(L, 'YOUR BRAIN *DOES.*', { y: 1090, size: 116 });
  gsap.set([h4, h5], { autoAlpha: 0 });
  fx.words(tl, h4, tEdit, { stagger: 0.08 });
  fx.words(tl, h5, cue('edit:Your') - 0.08, { stagger: 0.1 });
  ctx.sfx('thud', cue('edit:does') - 0.05, { gain: 0.9 });
  tl.to(lobe.state, { lid: 0.45, duration: 0.5, onUpdate: lobe.apply }, cue('edit:does') + 0.1);

  // ---------------------------------------------------------- loop back to frame 0
  const tLoop = cue('loop');
  fx.out(tl, h4, tLoop - 0.1); fx.out(tl, h5, tLoop - 0.1);
  tl.to(lobe, { x: LX, y: LY, scale: 1, scaleX: 1, scaleY: 1, rotation: 0, duration: 0.55, ease: ctx.EASE.move }, tLoop - 0.05);
  tl.to(lobe.state, { lid: 0, dx: 0, dy: 0.15, wide: 0, duration: 0.3, onUpdate: lobe.apply }, tLoop + 0.2);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 330, duration: 0.35 }, tLoop + 0.25);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
  void END;
}
