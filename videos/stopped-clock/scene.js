// Chronostasis: the stopped clock illusion. Format "try-it".
// Storyboard (one line per phase):
//  hook/look/when/go : frame 0 = yellow dot top-left + big ticking clock bottom-right + hook headline.
//                      look: "eyes here" + rings on the dot; when: dashed jump path dot -> clock (gone before "Now").
//                      go:Now -> the dot disappears; the hand ticks silently once per second (first tick just after "Now").
//  watch/ask         : only the clock; quiet captions. ask:first -> ring pulse on the clock.
//  equal             : clock shrinks up; a 1-second timeline fills in sync with the hand: four equal segments "1 s".
//  name              : kicker IT HAS A NAME + CHRONOSTASIS + "the stopped clock illusion" (captions off).
//  blur/fill         : the jump as a timeline: smeared EYE JUMP segment -> HIDDEN -> the first second stretches
//                      back over it ("FEELS LONGER"). Lobe below watches, squints, widens.
//  study             : IN ONE STUDY: small jump -> small stretch, big jump -> big stretch.
//  line              : Lobe on top, payoff headline (captions off).
//  loop              : everything back to frame 0.
import { background, headline, label, kicker, fx, canvas, arrow, Lobe, place, C, el, svg, clamp, ease } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'YOUR BRAIN\nCAN *FREEZE* TIME' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const DOT = [190, 500];
const CX = 690, CY = 950, R = 245;
const BLUE = '#5468FF';
const A0 = -24;                       // hand angle (deg from 12 o'clock) at frame 0

function clockFace(parent, { x, y, r }) {
  const s = svg('svg', { width: 2 * r + 160, height: 2 * r + 160, viewBox: `${-r - 80} ${-r - 80} ${2 * r + 160} ${2 * r + 160}` });
  s.style.overflow = 'visible';
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: r + 70, fill: 'url(#halo)' }));
  s.appendChild(svg('circle', { cx: 0, cy: 0, r: r + 16, fill: C.ink3, stroke: C.line, 'stroke-width': 6 }));
  s.appendChild(svg('circle', { cx: 0, cy: 0, r, fill: '#04060F' }));
  const marks = svg('g', { stroke: C.paper, 'stroke-linecap': 'round' });
  for (let i = 0; i < 60; i++) {
    const a = i * 6 * Math.PI / 180, big = i % 5 === 0;
    const r1 = r - 18, r2 = big ? r - 58 : r - 34;
    marks.appendChild(svg('line', { x1: (Math.sin(a) * r1).toFixed(1), y1: (-Math.cos(a) * r1).toFixed(1), x2: (Math.sin(a) * r2).toFixed(1), y2: (-Math.cos(a) * r2).toFixed(1), 'stroke-width': big ? 11 : 5, opacity: big ? 0.95 : 0.45 }));
  }
  s.appendChild(marks);
  // hour + minute hands (still, muted) at 10:10
  s.appendChild(svg('line', { x1: 0, y1: 0, x2: 0, y2: -r * 0.5, stroke: C.mute, 'stroke-width': 18, 'stroke-linecap': 'round', transform: 'rotate(-55)' }));
  s.appendChild(svg('line', { x1: 0, y1: 0, x2: 0, y2: -r * 0.72, stroke: C.mute, 'stroke-width': 13, 'stroke-linecap': 'round', transform: 'rotate(60)' }));
  const hand = svg('g', {}, [
    svg('line', { x1: 0, y1: r * 0.2, x2: 0, y2: -(r - 30), stroke: C.sun, 'stroke-width': 8, 'stroke-linecap': 'round' }),
    svg('circle', { cx: 0, cy: 0, r: 17, fill: C.sun }),
    svg('circle', { cx: 0, cy: 0, r: 6, fill: '#04060F' }),
  ]);
  s.appendChild(hand);
  parent.appendChild(s); place(s, x, y);
  s.hand = hand;
  s.setAngle = (deg) => hand.setAttribute('transform', `rotate(${deg.toFixed(3)})`);
  return s;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  document.body.appendChild(svg('svg', { width: 0, height: 0, style: 'position:absolute' }, [svg('defs', {}, [
    svg('radialGradient', { id: 'halo' }, [svg('stop', { offset: '78%', 'stop-color': BLUE, 'stop-opacity': 0.32 }), svg('stop', { offset: '100%', 'stop-color': BLUE, 'stop-opacity': 0 })]),
    svg('pattern', { id: 'smear', width: 26, height: 26, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(-28)' }, [svg('rect', { x: 0, y: 0, width: 14, height: 26, fill: BLUE, opacity: 0.75 })]),
  ])]));
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- the tick schedule (silent, once per second)
  const tNow = cue('go:Now');
  const t0 = tNow + 0.3;                                   // first tick lands just after "Now"
  const ticks = (t) => { const u = t - t0, k = Math.floor(u), f = u - k; return k + ease.outBack(clamp(f / 0.09), 1.2); };
  const tLoop = cue('loop');
  const handAngle = (t) => t >= tLoop ? A0 : A0 + 6 * (ticks(t) - ticks(0));

  // ---------------------------------------------------------- phase 1: the test (frame 0)
  const clock = clockFace(L, { x: CX, y: CY, r: R });
  const dotG = svg('svg', { width: 200, height: 200, viewBox: '-100 -100 200 200' }); dotG.style.overflow = 'visible';
  const dotRing = svg('circle', { cx: 0, cy: 0, r: 46, fill: 'none', stroke: C.sun, 'stroke-width': 5, opacity: 0.45 });
  dotG.appendChild(svg('circle', { cx: 0, cy: 0, r: 58, fill: 'rgba(255,210,63,.10)' }));
  dotG.appendChild(dotRing);
  dotG.appendChild(svg('circle', { cx: 0, cy: 0, r: 26, fill: C.sun }));
  L.appendChild(dotG); place(dotG, DOT[0], DOT[1]);
  const h1 = headline(L, "YOUR BRAIN MAY *FREEZE*\nTHIS CLOCK'S SECOND HAND", { y: 262, size: 78 });

  ctx.onFrame((t) => {
    clock.setAngle(handAngle(t));
    dotRing.setAttribute('r', (44 + 6 * Math.sin(t * 3.4)).toFixed(2));
  });

  // look: eyes here
  const eyesLbl = label(L, 'eyes here', { x: 430, y: 470, size: 50, color: C.coral, cls: 't-display' });
  const eyesArrow = arrow(over, 360, 500, 262, 506, { color: C.coral, width: 10, bend: 0.12 });
  gsap.set([eyesLbl, eyesArrow], { autoAlpha: 0 });
  const dotRings = [svg('circle', { cx: DOT[0], cy: DOT[1], r: 30, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 })];
  over.appendChild(dotRings[0]);
  fx.out(tl, h1, cue('look') - 0.15);
  fx.in(tl, eyesLbl, cue('look:yellow') - 0.1);
  fx.fadeIn(tl, eyesArrow, cue('look:yellow') - 0.05, 0.2);
  fx.rings(tl, dotRings, cue('look:dot'), { r1: 30, r2: 96 });
  fx.rings(tl, dotRings, cue('look:eyes'), { r1: 30, r2: 96 });
  ctx.sfx('pop', cue('look:yellow') - 0.1, { gain: 0.6 });

  // when: the jump path, then gone before "Ready"
  const path = svg('path', { d: `M${DOT[0] + 40} ${DOT[1] + 40} Q${300} ${880} ${CX - R - 30} ${CY - 40}`, fill: 'none', stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-dasharray': '4 22', opacity: 0.8 });
  const pathHead = svg('path', { d: `M${CX - R - 62} ${CY - 70} L${CX - R - 30} ${CY - 40} L${CX - R - 72} ${CY - 28}`, fill: 'none', stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0.8 });
  over.append(path, pathHead);
  gsap.set([path, pathHead], { autoAlpha: 0 });
  fx.out(tl, eyesLbl, cue('when') - 0.1); fx.fadeOut(tl, eyesArrow, cue('when') - 0.1, 0.2);
  tl.to(path, { autoAlpha: 0.8, duration: 0.3 }, cue('when:jump') - 0.1);
  tl.to(pathHead, { autoAlpha: 0.8, duration: 0.2 }, cue('when:clock') - 0.1);
  ctx.sfx('swish', cue('when:jump') - 0.1, { gain: 0.5 });
  tl.to([path, pathHead], { autoAlpha: 0, duration: 0.3 }, cue('when.end') + 0.1);

  // go: the dot vanishes on "Now"
  tl.to(dotG, { autoAlpha: 0, scale: 0.4, duration: 0.18, ease: 'power2.in' }, tNow - 0.02);

  // ask: a soft ring around the clock on "first"
  const clockRing = svg('circle', { cx: CX, cy: CY, r: R + 30, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 });
  over.appendChild(clockRing);
  tl.fromTo(clockRing, { attr: { r: R + 24 }, opacity: 0.85 }, { attr: { r: R + 90 }, opacity: 0, duration: 0.7, ease: 'power2.out', immediateRender: false }, cue('ask:first') - 0.05);

  // ---------------------------------------------------------- phase 2: every tick is one second
  const tEq = cue('equal');
  const SC = 0.62, CY2 = 640;
  tl.to(clock, { x: 540, y: CY2, scale: SC, duration: 0.6, ease: ctx.EASE.move }, tEq - 0.25);
  ctx.sfx('whoosh', tEq - 0.25, { gain: 0.6 });
  const h2 = headline(L, 'EVERY TICK = *1* *SECOND*', { y: 262, size: 92 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, cue('equal:Every') - 0.1);
  ctx.sfx('ding', cue('equal:exactly'), { gain: 0.7 });

  // the 1-second timeline, filling in sync with the hand
  const TX0 = 130, TX1 = 950, TY = 1010, NS = 4, SW = (TX1 - TX0) / NS;
  const tl1 = el('div', 'abs', { left: 0, top: 0, width: '1080px', height: '1920px' }); L.appendChild(tl1);
  tl1.appendChild(el('div', 'abs', { left: TX0 + 'px', top: TY - 4 + 'px', width: TX1 - TX0 + 'px', height: '8px', background: C.line, borderRadius: '4px' }));
  const kFirst = Math.ceil(tEq - 0.1 - t0);                  // first tick after the beat starts
  const segs = [];
  for (let i = 0; i < NS; i++) {
    const bar = el('div', 'abs', { left: TX0 + i * SW + 6 + 'px', top: TY - 22 + 'px', width: '0px', height: '44px', background: i % 2 ? C.cyan : C.paper, borderRadius: '10px', opacity: 0.9 });
    const lab = el('div', 't-display abs', { left: TX0 + i * SW + 'px', top: TY + 40 + 'px', width: SW + 'px', textAlign: 'center', fontSize: '54px', color: C.paper, opacity: 0 }, '1 S');
    tl1.append(bar, lab); segs.push({ bar, lab, start: t0 + kFirst + i });
  }
  ctx.onFrame((t) => {
    for (const s of segs) {
      const p = clamp(t - s.start);
      s.bar.style.width = ((SW - 12) * p).toFixed(1) + 'px';
      s.lab.style.opacity = clamp((t - s.start - 0.7) * 4).toFixed(3);
    }
  });
  gsap.set(tl1, { autoAlpha: 0 });
  tl.to(tl1, { autoAlpha: 1, duration: 0.25 }, tEq - 0.1);

  // ---------------------------------------------------------- phase 3: the name
  const tName = cue('name');
  fx.out(tl, h2, tName - 0.2);
  fx.out(tl, tl1, tName - 0.2);
  tl.to(clock, { y: 560, duration: 0.5, ease: ctx.EASE.move }, tName - 0.2);
  const k1 = kicker(L, 'IT HAS A NAME', { y: 870 });
  const h3 = headline(L, '*CHRONOSTASIS*', { y: 980, size: 124 });
  const sub = label(L, 'the stopped clock illusion', { y: 1100, size: 50, color: C.cyan });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, h3, cue('name:chronostasis') - 0.1);
  fx.in(tl, sub, cue('name:stopped') - 0.1);
  ctx.sfx('pop', cue('name:chronostasis') - 0.1, { gain: 0.6 });
  ctx.sfx('thud', cue('name:stopped') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 4: the jump, hidden and back-dated
  const tBlur = cue('blur');
  for (const n of [k1, h3, sub]) fx.out(tl, n, tBlur - 0.22);
  tl.to(clock, { x: 840, y: 560, scale: 0.34, duration: 0.6, ease: ctx.EASE.move }, tBlur - 0.25);
  ctx.sfx('whoosh', tBlur - 0.25, { gain: 0.6 });
  const k2 = kicker(L, 'WHILE YOUR EYES JUMP', { y: 360 });
  fx.in(tl, k2, tBlur + 0.05);
  // a small dot on the left, the jump arc to the clock
  const dot2 = svg('circle', { cx: 230, cy: 560, r: 22, fill: C.sun });
  const jump = svg('path', { d: 'M262 540 Q520 400 745 540', fill: 'none', stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-dasharray': '4 20', opacity: 0.8 });
  const eye = svg('g', {}, [svg('ellipse', { cx: 0, cy: 0, rx: 34, ry: 22, fill: C.paper }), svg('circle', { cx: 6, cy: 0, r: 11, fill: C.ink })]);
  over.append(dot2, jump, eye);
  gsap.set([dot2, jump, eye], { autoAlpha: 0 });
  tl.to([dot2, jump], { autoAlpha: 1, duration: 0.25 }, tBlur + 0.1);
  const tJ0 = cue('blur:jump') - 0.1, tJ1 = tJ0 + 0.55;
  const eyePos = (p) => { const q = 1 - p; return [q * q * 262 + 2 * q * p * 520 + p * p * 745, q * q * 540 + 2 * q * p * 400 + p * p * 540]; };
  ctx.onFrame((t) => {
    const p = ease.inOut(clamp((t - tJ0) / (tJ1 - tJ0)));
    const [ex, ey] = eyePos(p);
    eye.setAttribute('transform', `translate(${ex.toFixed(1)} ${ey.toFixed(1)}) scale(${(1 + 0.6 * Math.sin(Math.PI * p)).toFixed(3)} 1)`);
  });
  tl.to(eye, { autoAlpha: 1, duration: 0.15 }, tJ0 - 0.1);

  // the timeline of the jump
  const BY = 820, BX0 = 120, JW = 220, IW = 200;
  const TL = svg('g'); over.appendChild(TL);
  TL.appendChild(svg('rect', { x: BX0, y: BY - 5, width: JW + 3 * IW, height: 10, rx: 5, fill: C.line }));
  const smear = svg('rect', { x: BX0, y: BY - 30, width: JW, height: 60, rx: 12, fill: 'url(#smear)' });
  const hidden = svg('rect', { x: BX0, y: BY - 34, width: JW, height: 68, rx: 12, fill: '#04060F', stroke: C.line, 'stroke-width': 4 });
  const iv = [0, 1, 2].map((i) => svg('rect', { x: BX0 + JW + i * IW + 6, y: BY - 22, width: IW - 12, height: 44, rx: 10, fill: i % 2 ? C.cyan : C.paper, opacity: 0.9 }));
  const stretch = svg('rect', { x: BX0 + 4, y: BY - 26, width: JW + IW - 10, height: 52, rx: 12, fill: C.sun });
  TL.append(smear, hidden, ...iv, stretch);
  const lJump = label(L, 'EYE JUMP', { x: BX0 + JW / 2, y: BY + 80, size: 40, color: C.mute, cls: 't-display' });
  const lHidden = label(L, 'HIDDEN', { x: BX0 + JW / 2, y: BY + 80, size: 40, color: C.coral, cls: 't-display' });
  const lOne = label(L, '1 S', { x: BX0 + JW + IW / 2, y: BY + 80, size: 40, color: C.paper, cls: 't-display' });
  const lLong = label(L, 'FEELS LONGER', { x: BX0 + (JW + IW) / 2, y: BY - 90, size: 56, color: C.sun, cls: 't-display' });
  const bracket = svg('path', { d: `M${BX0 + 4} ${BY - 44} V${BY - 56} H${BX0 + JW + IW - 6} V${BY - 44}`, fill: 'none', stroke: C.sun, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  over.appendChild(bracket);
  gsap.set([smear, hidden, ...iv, stretch, lJump, lHidden, lOne, lLong, bracket, TL], { autoAlpha: 0 });
  gsap.set(TL, { autoAlpha: 1 });
  const tlBase = TL.firstChild; gsap.set(tlBase, { autoAlpha: 0 });
  tl.to(tlBase, { autoAlpha: 1, duration: 0.25 }, tBlur + 0.2);
  tl.to(smear, { autoAlpha: 1, duration: 0.2 }, cue('blur:smear') - 0.12);
  fx.in(tl, lJump, cue('blur:smear') - 0.1);
  ctx.sfx('swish', cue('blur:smear') - 0.12, { gain: 0.6 });
  tl.to(hidden, { autoAlpha: 1, duration: 0.12 }, cue('blur:hides') - 0.05);
  fx.out(tl, lJump, cue('blur:hides') - 0.1);
  fx.in(tl, lHidden, cue('blur:hides') - 0.02);
  ctx.sfx('drop', cue('blur:hides') - 0.05, { gain: 0.7 });
  // fill: the intervals after the jump, then the first one stretches back
  iv.forEach((r, i) => tl.to(r, { autoAlpha: 0.9, duration: 0.18 }, cue('fill') + 0.05 + i * 0.12));
  fx.in(tl, lOne, cue('fill') + 0.1);
  ctx.sfx('pop', cue('fill:fills') - 0.1, { gain: 0.6 });
  gsap.set(stretch, { attr: { x: BX0 + JW + 6, width: IW - 12 } });
  tl.set(stretch, { autoAlpha: 1 }, cue('fill:landed') - 0.1);
  tl.to(stretch, { attr: { x: BX0 + 4, width: JW + IW - 10 }, duration: 0.55, ease: 'power3.inOut' }, cue('fill:back') - 0.15);
  fx.out(tl, lHidden, cue('fill:back') - 0.1);
  fx.in(tl, lLong, cue('fill:start') - 0.05);
  fx.fadeIn(tl, bracket, cue('fill:start') - 0.05, 0.2);
  ctx.sfx('rise', cue('fill:back') - 0.3, { gain: 0.6 });
  ctx.sfx('thud', cue('fill:start') - 0.05, { gain: 0.7 });

  // Lobe watches the jump
  const lobe = Lobe(L, { x: 540, y: 1090, size: 230 });
  lobe.idle(ctx);
  gsap.set(lobe, { autoAlpha: 0 });
  fx.in(tl, lobe, tBlur + 0.25, { from: 0.4 });
  ctx.sfx('pop', tBlur + 0.25, { gain: 0.5, pitch: 3 });
  lobe.look(-0.8, -0.9);
  lobe.lookTo(tl, tJ0, 0.9, -0.9, 0.5);
  lobe.squint(tl, cue('blur:hides'), 0.7);
  lobe.lookTo(tl, cue('fill') - 0.1, -0.2, -0.6, 0.3);
  lobe.surprise(tl, cue('fill:start'), 0.6);

  // ---------------------------------------------------------- phase 5: the study
  const tSt = cue('study');
  for (const n of [k2, lJump, lHidden, lOne, lLong, bracket, dot2, jump, eye, TL, clock]) fx.out(tl, n, tSt - 0.22);
  ctx.sfx('swish', tSt - 0.2, { gain: 0.6 });
  const k3 = kicker(L, 'IN ONE STUDY', { y: 360 });
  const h4 = headline(L, 'THE FIRST SECOND\n*FELT* *LONGER*', { y: 480, size: 84 });
  fx.in(tl, k3, tSt + 0.02);
  fx.words(tl, h4, cue('study:first') - 0.1);
  const rows = svg('g'); over.appendChild(rows);
  const mkRow = (y, jumpLen, extra, name) => {
    const g = svg('g');
    const d = svg('circle', { cx: 140, cy: y, r: 16, fill: C.sun });
    const a = svg('path', { d: `M168 ${y} H${168 + jumpLen}`, fill: 'none', stroke: C.paper, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-dasharray': '3 16' });
    const base = svg('rect', { x: 580, y: y - 24, width: 300, height: 48, rx: 10, fill: C.paper, opacity: 0.9 });
    const ext = svg('rect', { x: 580 - extra, y: y - 24, width: extra + 12, height: 48, rx: 10, fill: C.sun });
    g.append(d, a, base, ext); rows.appendChild(g);
    const lab = label(L, name, { x: 170 + jumpLen / 2 - 10, y: y - 58, size: 38, color: C.mute, cls: 't-display' });
    return { g, a, base, ext, lab, extra };
  };
  const r1 = mkRow(720, 90, 50, 'SMALL JUMP');
  const r2 = mkRow(900, 230, 150, 'BIG JUMP');
  const lSec = label(L, '1 SECOND', { x: 730, y: 660, size: 44, color: C.paper, cls: 't-display' });
  gsap.set([r1.g, r2.g, r1.lab, r2.lab, lSec], { autoAlpha: 0 });
  for (const r of [r1, r2]) gsap.set(r.ext, { attr: { x: 580, width: 12 } });
  fx.in(tl, r1.g, cue('study:longer') - 0.3); fx.in(tl, r1.lab, cue('study:longer') - 0.25);
  fx.in(tl, lSec, cue('study:longer') - 0.2);
  tl.to(r1.ext, { attr: { x: 580 - r1.extra, width: r1.extra + 12 }, duration: 0.45, ease: 'power3.out' }, cue('study:longer'));
  ctx.sfx('pop', cue('study:longer') - 0.3, { gain: 0.6 });
  fx.in(tl, r2.g, cue('study:bigger') - 0.15); fx.in(tl, r2.lab, cue('study:bigger') - 0.1);
  ctx.sfx('pop', cue('study:bigger') - 0.15, { gain: 0.6, pitch: 3 });
  tl.to(r2.ext, { attr: { x: 580 - r2.extra, width: r2.extra + 12 }, duration: 0.6, ease: 'power3.out' }, cue('study:longer#2') - 0.1);
  ctx.sfx('thud', cue('study:longer#2') - 0.05, { gain: 0.6 });
  tl.to(lobe, { x: 540, y: 1110, scale: 0.85, duration: 0.5, ease: ctx.EASE.move }, tSt - 0.2);
  lobe.lookTo(tl, cue('study:bigger'), -0.6, -0.8, 0.3);
  lobe.lookTo(tl, cue('study:longer#2'), 0.5, -0.8, 0.3);

  // ---------------------------------------------------------- phase 6: the line
  const tLine = cue('line');
  for (const n of [k3, h4, r1.g, r2.g, r1.lab, r2.lab, lSec]) fx.out(tl, n, tLine - 0.22);
  tl.to(lobe, { x: 540, y: 520, scale: 1.1, duration: 0.55, ease: ctx.EASE.move }, tLine - 0.2);
  lobe.lookTo(tl, tLine, 0, 0.7, 0.3);
  ctx.sfx('swish', tLine - 0.2, { gain: 0.6 });
  const h5 = headline(L, 'EVERY GLANCE\nSTARTS WITH', { y: 830, size: 100, color: C.mute });
  const h6 = headline(L, 'A MOMENT YOUR\nBRAIN *MADE* *UP*', { y: 1060, size: 112 });
  fx.words(tl, h5, tLine, { stagger: 0.09 });
  fx.words(tl, h6, cue('line:moment') - 0.15, { stagger: 0.1 });
  ctx.sfx('thud', cue('line:made') - 0.05, { gain: 0.9 });
  lobe.blink(tl, cue('line:up') + 0.2);

  // ---------------------------------------------------------- loop back to frame 0
  for (const n of [h5, h6, lobe]) fx.out(tl, n, tLoop - 0.12);
  tl.set(clock, { x: CX, y: CY, scale: 0.6 }, tLoop - 0.05);
  tl.to(clock, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, tLoop);
  tl.set(dotG, { scale: 0.4 }, tLoop - 0.05);
  tl.to(dotG, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(1.6)' }, tLoop + 0.15);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 262, duration: 0.3 }, Math.min(tLoop + 0.3, END - 0.32));
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
}
