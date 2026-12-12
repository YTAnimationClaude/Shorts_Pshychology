// Alone with your thoughts, or a shock. Format "experiment".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310).
//  1 hook    frame 0 (captions off): "YOUR BRAIN MAY PICK / A SHOCK OVER / 15 QUIET MINUTES" on top; below, the
//            bare room: a wall clock, one seated figure on a chair, a small table with a yellow shock button.
//  2 room    headline out; kicker "ONE STUDY"; the figure gets a pulse, "ALONE" tag over it.
//  3 rules   a phone and a book pop above the room and get coral crosses; on "thoughts" a thought cloud
//            rises over the figure.
//  4 button  rings on the button; "MILD SHOCK" tag above it; a spark on the button.
//  5 felt    small yellow sparks around the figure ("felt it"); on "pay" a coral "WOULD PAY TO AVOID IT".
//  6 start   tags out; a big "15:00" counts down above the room; the clock hand sweeps.
//  7 men     room out; 18 small figures; on "12" twelve of them turn yellow; "12 OF 18 MEN".
//  8 women   24 more below; on "6" six turn yellow; "6 OF 24 WOMEN".
//  9 max     grids out; a big 190 counts up, "PRESSES. ONE MAN."; one yellow figure and the button pulsing.
// 10 why     "ONE LEADING IDEA"; Lobe centre with thought clouds circling it; "HARD WORK" on "hard", Lobe squints.
// 11 later   Lobe out; "11 COUNTRIES" with 11 dots; a seesaw "DOING" vs "JUST THINKING" tips to DOING.
// 12 line    (captions off) "BEING ALONE WITH / YOUR THOUGHTS IS / HARDER THAN IT SOUNDS"; Lobe blinks.
// 13 loop    (captions off) "So, would you press it?": the room and the hook headline return: frame 0.
import { background, headline, label, kicker, fx, canvas, rings, Lobe, place, C, svg, el } from '/engine/js/kit.js';

export const tail = 0.35;
export const thumbAt = 0;
export const thumb = { line: 'WOULD YOU\n*PRESS* IT?', lobe: false };
export const captionPos = { y: 1310, yQuiet: 1290 };

// small pill tag (display type on ink)
function tag(parent, text, { x, y, color, size = 44 }) {
  const n = el('div', 't-display', { padding: '8px 20px', borderRadius: '18px', background: C.ink, color, fontSize: size + 'px', whiteSpace: 'nowrap' }, text);
  parent.appendChild(n); place(n, x, y); return n;
}

// a pawn (same shape as the kit's figure) drawn straight into an SVG group, so its colour can be tweened
function pawn(parent, x, y, s, color) {
  const g = svg('g', { transform: `translate(${x - 50 * s} ${y - 50 * s}) scale(${s})` });
  const body = svg('path', { d: 'M12 98 C12 66 28 50 50 50 C72 50 88 66 88 98 Z', fill: color });
  const head = svg('circle', { cx: 50, cy: 27, r: 19, fill: color });
  g.appendChild(svg('ellipse', { cx: 50, cy: 99, rx: 34, ry: 4.5, fill: 'rgba(3,5,16,.45)' }));
  g.append(body, head);
  parent.appendChild(g);
  g.parts = [body, head];
  return g;
}

// the shock button: a yellow dome with an ink lightning bolt, centre (x, y)
function shockButton(parent, x, y, s = 1) {
  const g = svg('g', { transform: `translate(${x} ${y}) scale(${s})` });
  g.appendChild(svg('rect', { x: -62, y: 10, width: 124, height: 30, rx: 10, fill: C.mute }));
  g.appendChild(svg('ellipse', { cx: 0, cy: 12, rx: 50, ry: 40, fill: C.sun }));
  g.appendChild(svg('path', { d: 'M6 -16 L-14 16 H0 L-6 40 L16 4 H2 Z', fill: C.ink, transform: 'translate(0 -6) scale(0.95)' }));
  parent.appendChild(g);
  return g;
}

// a thought cloud with its two trailing bubbles; tail points down-left to (x0, y0)
function cloud(parent, x, y, s = 1, fill = C.paper) {
  const g = svg('g', { transform: `translate(${x} ${y}) scale(${s})` });
  for (const [cx, cy, r] of [[-40, 6, 36], [0, -14, 44], [44, 4, 36], [6, 22, 36]]) g.appendChild(svg('circle', { cx, cy, r, fill }));
  g.appendChild(svg('circle', { cx: -64, cy: 62, r: 13, fill }));
  g.appendChild(svg('circle', { cx: -86, cy: 92, r: 8, fill }));
  parent.appendChild(g);
  return g;
}

// a small zigzag spark centred on (x, y), angle in degrees
function spark(parent, x, y, ang, s = 1) {
  const p = svg('path', { d: 'M0 0 L14 -10 L8 4 L24 -4', fill: 'none', stroke: C.sun, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    transform: `translate(${x} ${y}) rotate(${ang}) scale(${s})` });
  parent.appendChild(p);
  return p;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { glowA: C.violet, glowB: C.sun });
  const roomL = canvas(ctx.layer('room', 5));
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- the room (frame 0)
  const R = svg('g', {});
  roomL.appendChild(R);
  R.appendChild(svg('rect', { x: 100, y: 590, width: 880, height: 590, rx: 44, fill: C.ink3, stroke: C.line, 'stroke-width': 4 }));
  R.appendChild(svg('path', { d: 'M104 1040 H976', stroke: C.line, 'stroke-width': 5 }));
  // clock
  const CX = 790, CY = 735;
  R.appendChild(svg('circle', { cx: CX, cy: CY, r: 84, fill: C.paper }));
  R.appendChild(svg('circle', { cx: CX, cy: CY, r: 72, fill: C.ink2 }));
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2, r1 = i % 3 === 0 ? 50 : 58;
    R.appendChild(svg('path', { d: `M${(CX + r1 * Math.sin(a)).toFixed(1)} ${(CY - r1 * Math.cos(a)).toFixed(1)} L${(CX + 66 * Math.sin(a)).toFixed(1)} ${(CY - 66 * Math.cos(a)).toFixed(1)}`, stroke: C.mute, 'stroke-width': i % 3 === 0 ? 7 : 4, 'stroke-linecap': 'round' }));
  }
  const hand = svg('path', { d: `M${CX} ${CY + 10} L${CX} ${CY - 58}`, stroke: C.sun, 'stroke-width': 8, 'stroke-linecap': 'round' });
  R.appendChild(hand);
  R.appendChild(svg('circle', { cx: CX, cy: CY, r: 9, fill: C.sun }));
  // chair + participant
  const PX = 380, PY = 905;
  R.appendChild(svg('rect', { x: PX - 110, y: 820, width: 26, height: 220, rx: 10, fill: C.line }));
  R.appendChild(svg('rect', { x: PX - 110, y: 960, width: 210, height: 26, rx: 10, fill: C.line }));
  R.appendChild(svg('rect', { x: PX + 74, y: 975, width: 22, height: 65, rx: 8, fill: C.line }));
  const person = svg('g', {}); R.appendChild(person); pawn(person, PX, PY, 1.9, C.paper);
  // table + button
  const BX = 700, BY = 935;
  R.appendChild(svg('rect', { x: BX - 110, y: 975, width: 220, height: 22, rx: 8, fill: C.mute }));
  R.appendChild(svg('rect', { x: BX - 12, y: 995, width: 24, height: 45, fill: C.mute }));
  shockButton(R, BX, BY);

  const h1 = headline(L, 'YOUR BRAIN MAY PICK\nA *SHOCK* OVER\n15 QUIET MINUTES', { y: 410, size: 92 });

  // clock hand: still at 12, sweeps while "the clock started" and the counter runs, back at 12 for the loop
  const tSt = cue('start'), tMen = cue('men');
  ctx.onFrame((t) => {
    const p = t > tSt - 0.1 && t < tMen ? (t - (tSt - 0.1)) * 300 : 0;
    hand.setAttribute('transform', `rotate(${(p % 360).toFixed(1)} ${CX} ${CY})`);
  });

  // ---------------------------------------------------------- 2 room
  const tRo = cue('room');
  fx.out(tl, h1, tRo - 0.2);
  ctx.sfx('swish', tRo - 0.2, { gain: 0.45 });
  const kRo = kicker(L, 'ONE STUDY', { y: 340 });
  fx.in(tl, kRo, tRo - 0.05);
  const tAl = cue('room:alone') - 0.1;
  const alone = tag(L, 'ALONE', { x: PX, y: 650, color: C.cyan });
  fx.in(tl, alone, tAl);
  ctx.sfx('pop', tAl, { gain: 0.5 });
  const tBare = cue('room:bare') - 0.1;
  fx.rings(tl, rings(over, [[CX, CY], [BX, BY - 10]]), tBare, { r2: 110 });

  // ---------------------------------------------------------- 3 rules: no phone, no book, just thoughts
  const tRu = cue('rules');
  fx.out(tl, alone, tRu - 0.2);
  const phone = svg('g', {}, [
    svg('rect', { x: 260, y: 400, width: 90, height: 150, rx: 16, fill: C.paper }),
    svg('rect', { x: 270, y: 418, width: 70, height: 112, rx: 6, fill: C.ink2 }),
  ]);
  const book = svg('g', {}, [
    svg('path', { d: 'M680 420 Q735 400 790 420 V545 Q735 525 680 545 Z', fill: C.paper }),
    svg('path', { d: 'M790 420 Q845 400 900 420 V545 Q845 525 790 545 Z', fill: '#D9D4C8' }),
  ]);
  const xs = [[305, 475], [790, 480]].map(([x, y]) => {
    const g = svg('g', { stroke: C.coral, 'stroke-width': 14, 'stroke-linecap': 'round' }, [
      svg('path', { d: `M${x - 62} ${y - 62} L${x + 62} ${y + 62}` }), svg('path', { d: `M${x + 62} ${y - 62} L${x - 62} ${y + 62}` }),
    ]);
    return g;
  });
  for (const n of [phone, book, ...xs]) { over.appendChild(n); gsap.set(n, { autoAlpha: 0 }); }
  const popIn = (n, at, ox, oy) => tl.fromTo(n, { autoAlpha: 0, scale: 0.6, svgOrigin: `${ox} ${oy}` }, { autoAlpha: 1, scale: 1, svgOrigin: `${ox} ${oy}`, duration: 0.32, ease: ctx.EASE.in, immediateRender: false }, at);
  const tPh = cue('rules:phone') - 0.12, tBk = cue('rules:book') - 0.12;
  fx.out(tl, kRo, tPh - 0.1);
  popIn(phone, tPh, 305, 475); popIn(xs[0], tPh + 0.15, 305, 475);
  popIn(book, tBk, 790, 480); popIn(xs[1], tBk + 0.15, 790, 480);
  ctx.sfx('pop', tPh, { gain: 0.5 });
  ctx.sfx('thud', tPh + 0.15, { gain: 0.4 });
  ctx.sfx('pop', tBk, { gain: 0.5, pitch: 2 });
  ctx.sfx('thud', tBk + 0.15, { gain: 0.4 });
  const tTh = cue('rules:thoughts') - 0.15;
  for (const n of [phone, book, ...xs]) fx.fadeOut(tl, n, tTh - 0.1, 0.2);
  const thought = cloud(over, PX + 60, 690, 1.15, C.paper);
  const dots = [0, 1, 2].map((i) => { const d = svg('circle', { cx: PX + 20 + i * 40, cy: 685, r: 9, fill: C.ink2 }); over.appendChild(d); return d; });
  gsap.set([thought, ...dots], { autoAlpha: 0 });
  popIn(thought, tTh, PX - 20, 760);
  dots.forEach((d, i) => fx.fadeIn(tl, d, tTh + 0.3 + i * 0.15, 0.12));
  ctx.sfx('shimmer', tTh, { gain: 0.4 });

  // ---------------------------------------------------------- 4 button: a mild shock
  const tBu = cue('button');
  fx.rings(tl, rings(over, [[BX, BY], [BX, BY]]), cue('button:button') - 0.1, { r2: 120 });
  ctx.sfx('ding', cue('button:button') - 0.1, { gain: 0.5 });
  const shockTag = tag(L, 'MILD SHOCK', { x: BX, y: 1105, color: C.sun });
  fx.in(tl, shockTag, cue('button:shock') - 0.15);
  const bSparks = [[-70, -50, -30], [60, -55, 20], [0, -75, -80]].map(([dx, dy, a]) => spark(over, BX + dx, BY + dy, a, 1.3));
  gsap.set(bSparks, { autoAlpha: 0 });
  const tBs = cue('button:shock') - 0.1;
  bSparks.forEach((s) => tl.to(s, { autoAlpha: 1, duration: 0.08 }, tBs).to(s, { autoAlpha: 0, duration: 0.3 }, tBs + 0.45));
  ctx.sfx('brake', tBs, { gain: 0.3, pitch: 7 });

  // ---------------------------------------------------------- 5 felt: they felt it, they'd pay to avoid it
  const tFe = cue('felt');
  for (const n of [thought, ...dots]) fx.fadeOut(tl, n, tFe - 0.2, 0.2);
  const pSparks = [[-120, -40, 200], [110, -60, -20], [-100, 60, 160], [115, 40, 10]].map(([dx, dy, a]) => spark(over, PX + dx, PY + dy, a, 1.4));
  gsap.set(pSparks, { autoAlpha: 0 });
  const tFl = cue('felt:felt') - 0.1;
  pSparks.forEach((s, i) => tl.to(s, { autoAlpha: 1, duration: 0.08 }, tFl + i * 0.04).to(s, { autoAlpha: 0, duration: 0.3 }, tFl + 0.5));
  tl.to(person, { x: 6, duration: 0.05, yoyo: true, repeat: 5, ease: 'none' }, tFl);
  ctx.sfx('brake', tFl, { gain: 0.35, pitch: 5 });
  const pay = tag(L, 'WOULD PAY TO AVOID IT', { x: 540, y: 470, color: C.coral, size: 56 });
  fx.in(tl, pay, cue('felt:pay') - 0.15);
  ctx.sfx('thud', cue('felt:pay') - 0.1, { gain: 0.55 });

  // ---------------------------------------------------------- 6 start: the 15 minutes run
  fx.out(tl, pay, tSt - 0.25); fx.out(tl, shockTag, tSt - 0.25);
  const timer = el('div', 't-display', { fontSize: '170px', color: C.sun, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }, '15:00');
  L.appendChild(timer); place(timer, 540, 445);
  const tm = { v: 900 };
  const showT = () => { const s = Math.max(0, Math.round(tm.v)); timer.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
  fx.in(tl, timer, tSt - 0.1);
  tl.to(tm, { v: 0, duration: Math.max(1.0, tMen - tSt - 0.35), ease: 'none', onUpdate: showT }, tSt + 0.15);
  ctx.sfx('rise', tSt, { gain: 0.4 });
  fx.rings(tl, rings(over, [[CX, CY]]), tSt, { r2: 130 });

  // ---------------------------------------------------------- 7 men: 12 of 18
  fx.out(tl, timer, tMen - 0.22);
  fx.fadeOut(tl, R, tMen - 0.22, 0.22);
  ctx.sfx('whoosh', tMen - 0.2, { gain: 0.45 });
  const G = svg('g', {});
  over.appendChild(G);
  const grid = (n, cols, x0, step, y0, rowStep, s) => Array.from({ length: n }, (_, i) => pawn(G, x0 + (i % cols) * step, y0 + Math.floor(i / cols) * rowStep, s, C.mute));
  const men = grid(18, 6, 315, 90, 505, 90, 0.74);
  const women = grid(24, 8, 225, 90, 905, 90, 0.74);
  gsap.set([...men, ...women], { autoAlpha: 0 });
  men.forEach((m, i) => tl.to(m, { autoAlpha: 1, duration: 0.15 }, tMen - 0.1 + i * 0.012));
  const menLab = headline(L, '*12* OF 18 MEN', { y: 400, size: 96 });
  gsap.set(menLab, { autoAlpha: 0 });
  const t12 = cue('men:12') - 0.1;
  fx.in(tl, menLab, t12);
  const tPr = cue('men:pressed') - 0.15;
  men.slice(0, 12).forEach((m, i) => tl.to(m.parts, { attr: { fill: C.sun }, duration: 0.12 }, tPr + i * 0.04));
  ctx.sfx('rise', tPr - 0.05, { gain: 0.4 });

  // ---------------------------------------------------------- 8 women: 6 of 24
  const tWo = cue('women');
  women.forEach((m, i) => tl.to(m, { autoAlpha: 1, duration: 0.15 }, tWo - 0.15 + i * 0.01));
  const womenLab = headline(L, '*6* OF 24 WOMEN', { y: 800, size: 96 });
  gsap.set(womenLab, { autoAlpha: 0 });
  fx.in(tl, womenLab, cue('women:6') - 0.1);
  const tToo = cue('women:did') - 0.1;
  [0, 3, 9, 12, 18, 21].forEach((k, i) => tl.to(women[k].parts, { attr: { fill: C.sun }, duration: 0.12 }, tToo + i * 0.05));
  ctx.sfx('pop', tToo, { gain: 0.5 });

  // ---------------------------------------------------------- 9 max: one man, 190 presses
  const tMx = cue('max');
  fx.out(tl, menLab, tMx - 0.22); fx.out(tl, womenLab, tMx - 0.22);
  fx.fadeOut(tl, G, tMx - 0.22, 0.22);
  ctx.sfx('swish', tMx - 0.2, { gain: 0.45 });
  const M = svg('g', {});
  over.appendChild(M);
  pawn(M, 400, 960, 1.9, C.sun);
  M.appendChild(svg('rect', { x: 590, y: 1005, width: 220, height: 22, rx: 8, fill: C.mute }));
  const btn2 = svg('g', {}); M.appendChild(btn2); shockButton(btn2, 700, 965);
  gsap.set(M, { autoAlpha: 0 });
  fx.fadeIn(tl, M, tMx - 0.05, 0.2);
  const oneLab = tag(L, 'ONE MAN', { x: 400, y: 790, color: C.cyan });
  fx.in(tl, oneLab, cue('max:man') - 0.1);
  const n190 = el('div', 't-display', { fontSize: '260px', color: C.sun, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }, '0');
  L.appendChild(n190); place(n190, 540, 470);
  gsap.set(n190, { autoAlpha: 0 });
  const nn = { v: 0 };
  const t190 = cue('max:190') - 0.25;
  tl.to(n190, { autoAlpha: 1, duration: 0.15 }, t190);
  tl.to(nn, { v: 190, duration: 1.0, ease: 'power2.out', onUpdate: () => { n190.textContent = String(Math.round(nn.v)); } }, t190);
  const pressLab = label(L, 'PRESSES', { x: 540, y: 615, size: 60, color: C.paper, cls: 't-display' });
  fx.in(tl, pressLab, cue('max:times') - 0.1);
  // the button gets pressed (squash), about twice a second: no flashing
  for (let i = 0; i < 4; i++) tl.to(btn2, { scaleY: 0.82, svgOrigin: '700 1005', duration: 0.12, yoyo: true, repeat: 1, ease: 'power1.inOut' }, t190 + i * 0.45);
  ctx.sfx('thud', cue('max:190') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- 10 why: steering your thoughts is hard work
  const tWh = cue('why');
  for (const n of [oneLab, n190, pressLab]) fx.out(tl, n, tWh - 0.22);
  fx.fadeOut(tl, M, tWh - 0.22, 0.22);
  ctx.sfx('whoosh', tWh - 0.2, { gain: 0.45 });
  const kW = kicker(L, 'ONE LEADING IDEA', { y: 340 });
  fx.in(tl, kW, tWh - 0.05);
  const lobe = Lobe(L, { x: 540, y: 770, size: 300 });
  lobe.idle(ctx);
  gsap.set(lobe, { autoAlpha: 0 });
  tl.fromTo(lobe, { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.38, ease: ctx.EASE.in, immediateRender: false }, tWh + 0.05);
  // thought clouds circling Lobe, drifting where they like
  const orbit = [0, 1, 2, 3].map((i) => { const c = cloud(over, 0, 0, 0.55, i % 2 ? C.cyan : C.paper); gsap.set(c, { autoAlpha: 0 }); return c; });
  const tStr = cue('why:steering') - 0.15;
  orbit.forEach((c, i) => fx.fadeIn(tl, c, tStr + i * 0.08, 0.2));
  ctx.onFrame((t) => {
    orbit.forEach((c, i) => {
      const a = t * (0.9 + 0.35 * i) + i * 1.7;
      const r = 300 + 25 * Math.sin(t * 1.3 + i);
      c.setAttribute('transform', `translate(${(540 + r * Math.cos(a)).toFixed(1)} ${(760 + 0.6 * r * Math.sin(a)).toFixed(1)}) scale(0.55)`);
    });
  });
  for (let i = 0; i < 3; i++) lobe.lookTo(tl, tStr + 0.1 + i * 0.5, [-0.8, 0.8, 0][i], [-0.5, 0.3, 0.8][i], 0.18);
  const hard = headline(L, '*HARD* WORK', { y: 1110, size: 110 });
  gsap.set(hard, { autoAlpha: 0 });
  const tHd = cue('why:hard') - 0.12;
  fx.in(tl, hard, tHd);
  lobe.squint(tl, tHd, 0.9, 0.55);
  ctx.sfx('thud', tHd + 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- 11 later: 11 countries prefer doing
  const tLa = cue('later');
  for (const n of [kW, hard, lobe]) fx.out(tl, n, tLa - 0.22);
  for (const c of orbit) fx.fadeOut(tl, c, tLa - 0.22, 0.2);
  ctx.sfx('swish', tLa - 0.2, { gain: 0.45 });
  const kLa = kicker(L, 'LATER STUDIES', { y: 330 });
  fx.in(tl, kLa, tLa - 0.05);
  const k11 = headline(L, '*11* COUNTRIES', { y: 445, size: 100 });
  gsap.set(k11, { autoAlpha: 0 });
  const t11 = cue('later:11') - 0.12;
  fx.in(tl, k11, t11);
  const cdots = Array.from({ length: 11 }, (_, i) => { const d = svg('circle', { cx: 190 + i * 70, cy: 560, r: 20, fill: C.cyan }); over.appendChild(d); return d; });
  gsap.set(cdots, { autoAlpha: 0 });
  cdots.forEach((d, i) => tl.fromTo(d, { autoAlpha: 0, attr: { r: 6 } }, { autoAlpha: 1, attr: { r: 20 }, duration: 0.2, ease: ctx.EASE.in, immediateRender: false }, t11 + 0.05 + i * 0.05));
  ctx.sfx('pop', t11, { gain: 0.5 });
  // seesaw: DOING on the left, JUST THINKING on the right
  const SW = svg('g', {});
  over.appendChild(SW);
  SW.appendChild(svg('path', { d: 'M540 1000 L600 1110 H480 Z', fill: C.line }));
  const beam = svg('g', {});
  SW.appendChild(beam);
  beam.appendChild(svg('rect', { x: 150, y: 982, width: 780, height: 22, rx: 11, fill: C.mute }));
  const panBox = (cx, w, fill, text, color, fs) => {
    beam.appendChild(svg('rect', { x: cx - w / 2, y: 852, width: w, height: 124, rx: 26, fill }));
    const tx = svg('text', { x: cx, y: 936, fill: color, 'font-size': fs, 'text-anchor': 'middle', 'font-family': 'Bricolage Grotesque, sans-serif', 'font-weight': 800 });
    tx.textContent = text; beam.appendChild(tx);
  };
  panBox(290, 270, C.sun, 'DOING', C.ink, 66);
  panBox(790, 270, C.ink3, 'JUST THINK', C.paper, 46);
  gsap.set(SW, { autoAlpha: 0 });
  fx.fadeIn(tl, SW, cue('later:found') - 0.15, 0.2);
  const tDo = cue('later:doing') - 0.15;
  tl.to(beam, { rotation: -9, svgOrigin: '540 993', duration: 0.6, ease: 'back.out(1.8)' }, tDo);
  ctx.sfx('thud', tDo + 0.2, { gain: 0.55 });

  // ---------------------------------------------------------- 12 line (captions off)
  const tLn = cue('line');
  fx.out(tl, k11, tLn - 0.22); fx.out(tl, kLa, tLn - 0.22);
  for (const n of [SW, ...cdots]) fx.fadeOut(tl, n, tLn - 0.22, 0.2);
  ctx.sfx('whoosh', tLn - 0.2, { gain: 0.45 });
  const hL = headline(L, 'BEING ALONE WITH\nYOUR THOUGHTS IS\n*HARDER* THAN\nIT SOUNDS', { y: 560, size: 100 });
  gsap.set(hL, { autoAlpha: 0 });
  fx.words(tl, hL, tLn - 0.05, { stagger: 0.09 });
  const lobe2 = Lobe(L, { x: 540, y: 1010, size: 230 });
  lobe2.idle(ctx, { phase: 1 });
  gsap.set(lobe2, { autoAlpha: 0 });
  tl.fromTo(lobe2, { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.38, ease: ctx.EASE.in, immediateRender: false }, tLn + 0.2);
  lobe2.lookTo(tl, tLn + 0.2, 0, -0.8, 0.2);
  ctx.sfx('ding', cue('line:harder') - 0.05, { gain: 0.55 });
  lobe2.blink(tl, cue('line:sounds'));

  // ---------------------------------------------------------- 13 loop back to frame 0 (captions off)
  const tLoop = cue('loop');
  for (const n of [hL, lobe2]) fx.out(tl, n, tLoop - 0.22);
  ctx.sfx('whoosh', tLoop - 0.15, { gain: 0.45 });
  tl.set(person, { x: 0 }, tLoop - 0.25);
  tl.to(R, { autoAlpha: 1, duration: 0.3, ease: 'none' }, tLoop - 0.05);
  fx.rings(tl, rings(over, [[BX, BY - 10]]), cue('loop:press') - 0.1, { r2: 110 });
  tl.set(h1, { y: 410, scale: 1 }, tLoop - 0.1);
  tl.to(h1, { autoAlpha: 1, duration: 0.25 }, cue('loop:would') - 0.1);
}
