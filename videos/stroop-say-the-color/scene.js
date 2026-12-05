// The Stroop effect (Stroop 1935; MacLeod 1991 review). Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1300):
//  1 hook        frame 0: "SAY THE COLOR" + "out loud · not the word"; two dark cards of six colour words:
//                top = word and ink match (warm-up), bottom = word and ink clash; a stopwatch under them.
//  2 warm/go1    top card lit (sun frame), bottom dimmed; stopwatch runs. Captions quiet.
//  3 clash/go2   bottom card lit, top dimmed; stopwatch restarts and runs. Captions quiet.
//  4 slower/most headline "SLOWER? STUMBLED?" -> "MOST PEOPLE DO." (captions off); rings on the bottom card.
//  5 name        cards out; kicker + "STROOP EFFECT" + chip (Stroop 1935).
//  6 result      bars: time to name 100 colours, plain patches 63 s vs clashing words 110 s; "+74%".
//  7 auto        mini card "RED" in blue ink (left), Lobe (right); fast arrow "READING", "AUTOMATIC";
//                an ON switch that will not flip off.
//  8 hold        the word flies along the arrow, a coral wall stops it, Lobe squints, "BLUE" reaches Lobe;
//                chip (MacLeod 1991, review).
//  9 cost        stopwatch ring fills: "+ TIME".
// 10 line        Lobe centre; "YOU READ SO WELL, / YOU CAN'T STOP READING." (captions off).
// 11 loop        back to frame 0.
import { background, headline, label, kicker, chip, fx, canvas, arrow, ring, bars, Lobe, place, C, el, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'THE BOTTOM HALF\nWILL *TRIP* YOU UP' };
export const captionPos = { y: 1300, yQuiet: 1285 };

const INK = { red: '#FF4545', blue: '#5B8CFF', green: '#2FD36B', yellow: '#FFD23F' };
const CW = 940, CH = 300;                 // card size
const CXS = [-300, 0, 300], RYS = [-66, 66];
const WARM = [['RED', 'red'], ['BLUE', 'blue'], ['GREEN', 'green'], ['YELLOW', 'yellow'], ['GREEN', 'green'], ['RED', 'red']];
const CLASH = [['BLUE', 'red'], ['GREEN', 'yellow'], ['RED', 'blue'], ['YELLOW', 'green'], ['RED', 'yellow'], ['GREEN', 'red']];
const AY = 590, BY = 940, TY = 1135;      // card centres and stopwatch

function card(parent, words, y) {
  const n = el('div', '', { width: CW + 'px', height: CH + 'px', background: '#04060F', border: `5px solid ${C.line}`, borderRadius: '40px', boxShadow: '0 0 0 12px rgba(84,104,255,.14)' });
  parent.appendChild(n); place(n, 540, y);
  const frame = el('div', 'abs', { left: '-9px', top: '-9px', width: CW + 8 + 'px', height: CH + 8 + 'px', border: `9px solid ${C.sun}`, borderRadius: '44px', opacity: 0 });
  n.appendChild(frame);
  words.forEach(([w, ink], i) => {
    const t = el('div', 't-display abs', { fontSize: '98px', color: INK[ink], whiteSpace: 'nowrap' }, w);
    n.appendChild(t); place(t, CW / 2 + CXS[i % 3], CH / 2 + RYS[Math.floor(i / 3)] + 6);
  });
  n.frame = frame;
  return n;
}

function pulseRing(svgRoot, x, y, color = C.sun) {
  const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: color, 'stroke-width': 7, opacity: 0 });
  svgRoot.appendChild(c); return c;
}
function ringPulse(tl, c, at, { r1 = 40, r2 = 110, dur = 0.55 } = {}) {
  tl.fromTo(c, { attr: { r: r1 }, opacity: 0.95 }, { attr: { r: r2 }, opacity: 0, duration: dur, ease: 'power2.out', immediateRender: false }, at);
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- phase 1: frame 0
  const h1 = headline(L, 'SAY THE *COLOR*', { y: 250, size: 108 });
  const sub = label(L, 'out loud · not the word', { y: 352, size: 46, color: C.mute });
  const cA = card(L, WARM, AY);
  const cB = card(L, CLASH, BY);
  const watch = label(L, '0.0 s', { y: TY, size: 58, color: C.paper, cls: 't-mono' });
  gsap.set(watch, { opacity: 0.7 });

  // stopwatch: runs during each "Go" hold
  const s1 = cue('warm:Go') + 0.1, e1 = cue('clash');
  const s2 = cue('clash:Go') + 0.1, e2 = cue('slower') - 0.05;
  const tLoop = cue('loop');
  ctx.onFrame((t) => {
    let v = 0;
    if (t >= s1 && t < e1) v = Math.min(t, e1) - s1;
    else if (t >= e1 && t < s2) v = 0;
    else if (t >= s2 && t < tLoop) v = Math.min(t, e2) - s2;
    watch.textContent = Math.max(0, v).toFixed(1) + ' s';
  });

  // warm-up: top card lit, bottom dimmed
  const tW = cue('warm:Go') - 0.1;
  fx.out(tl, sub, cue('warm') - 0.1);
  tl.to(cA.frame, { opacity: 1, duration: 0.2 }, cue('warm:Top') - 0.1);
  tl.to(cB, { autoAlpha: 0.22, duration: 0.25 }, cue('warm:Top') - 0.1);
  ctx.sfx('pop', cue('warm:Top') - 0.1, { gain: 0.6 });
  tl.to(watch, { opacity: 1, duration: 0.15 }, tW);
  fx.pulse(tl, watch, tW, { scale: 1.15 });
  ctx.sfx('tick', tW + 0.1, { gain: 0.9 });

  // clash: bottom card lit, top dimmed
  const tC = cue('clash:bottom') - 0.1;
  tl.to(cA.frame, { opacity: 0, duration: 0.2 }, tC);
  tl.to(cA, { autoAlpha: 0.22, duration: 0.25 }, tC);
  tl.to(cB, { autoAlpha: 1, duration: 0.25 }, tC);
  tl.to(cB.frame, { opacity: 1, duration: 0.2 }, tC);
  ctx.sfx('swish', tC, { gain: 0.6 });
  fx.pulse(tl, watch, cue('clash:Go') - 0.05, { scale: 1.15 });
  ctx.sfx('tick', cue('clash:Go') + 0.1, { gain: 0.9 });
  ctx.sfx('rise', cue('slower') - 2.4, { gain: 0.7 });

  // ---------------------------------------------------------- phase 4: slower? most people do
  const h2 = headline(L, 'SLOWER? *STUMBLED?*', { y: 250, size: 100 });
  const h3 = headline(L, 'MOST PEOPLE *DO.*', { y: 250, size: 108 });
  gsap.set([h2, h3], { autoAlpha: 0 });
  const tS = cue('slower');
  fx.out(tl, h1, tS - 0.2);
  fx.words(tl, h2, tS - 0.1, { stagger: 0.25 });
  tl.to(watch, { color: C.sun, duration: 0.15 }, tS - 0.05);
  ctx.sfx('brake', tS - 0.05, { gain: 0.6 });
  const rB = [pulseRing(over, 540 + CXS[0], BY + RYS[0]), pulseRing(over, 540 + CXS[1], BY + RYS[1]), pulseRing(over, 540 + CXS[2], BY + RYS[0])];
  rB.forEach((r, i) => ringPulse(tl, r, cue('slower:stumble') - 0.1 + i * 0.15, { r1: 60, r2: 170 }));
  fx.out(tl, h2, cue('most') - 0.15);
  fx.words(tl, h3, cue('most') - 0.05, { stagger: 0.12 });
  ctx.sfx('thud', cue('most:do') - 0.05, { gain: 0.8 });

  // ---------------------------------------------------------- phase 5: the name
  const tN = cue('name');
  for (const n of [h3, cA, cB, watch]) fx.out(tl, n, tN - 0.22);
  ctx.sfx('whoosh', tN - 0.2, { gain: 0.7 });
  const k1 = kicker(L, "IT'S CALLED THE", { y: 560 });
  const h4 = headline(L, 'STROOP\n*EFFECT*', { y: 740, size: 160 });
  const ex = el('div', 't-display', { fontSize: '86px', color: INK.blue, background: '#04060F', padding: '18px 44px 10px', borderRadius: '28px', border: `4px solid ${C.line}` }, 'RED');
  L.appendChild(ex); place(ex, 540, 980);
  const c1 = chip(L, 'Stroop · J. Exp. Psychology · 1935', { y: 1172 });
  fx.in(tl, k1, tN - 0.05);
  fx.words(tl, h4, cue('name:Stroop') - 0.1, { stagger: 0.16 });
  ctx.sfx('thud', cue('name:Stroop') - 0.05, { gain: 0.6 });
  fx.in(tl, ex, cue('name:first') - 0.15);
  ctx.sfx('pop', cue('name:first') - 0.15, { gain: 0.5 });
  fx.in(tl, c1, cue('name:1935') - 0.2);
  ctx.sfx('tick', cue('name:1935') - 0.2, { gain: 0.8 });

  // ---------------------------------------------------------- phase 6: the result
  const tR = cue('result');
  for (const n of [k1, h4, ex]) fx.out(tl, n, tR - 0.22);
  const k2 = kicker(L, 'TIME TO NAME 100 COLORS', { y: 372 });
  const bc = bars(L, { y: 740, h: 640, items: [{ label: 'plain\ncolor patches', value: 63, color: C.cyan }, { label: 'clashing\nwords', value: 110, color: C.sun }], unit: ' s' });
  const pct = headline(L, '_+74%_', { x: 540, y: 560, size: 88, width: 260 });
  gsap.set(pct, { autoAlpha: 0 });
  fx.in(tl, k2, tR - 0.05);
  fx.in(tl, bc, tR - 0.05, { from: 0.9 });
  bc.growOne(tl, 1, cue('result:clashing') - 0.15);
  ctx.sfx('rise', cue('result:clashing') - 0.15, { gain: 0.5 });
  fx.in(tl, pct, cue('result:74') - 0.1);
  ctx.sfx('ding', cue('result:74') - 0.1, { gain: 0.7 });
  bc.growOne(tl, 0, cue('result:plain') - 0.15);
  ctx.sfx('pop', cue('result:plain') - 0.15, { gain: 0.5 });

  // ---------------------------------------------------------- phase 7: reading is automatic
  const tA = cue('auto');
  for (const n of [k2, bc, pct, c1]) fx.out(tl, n, tA - 0.22);
  ctx.sfx('swish', tA - 0.2, { gain: 0.6 });
  const k3 = kicker(L, 'INSIDE YOUR HEAD', { y: 372 });
  const WX = 270, WY = 640;                                   // the word card
  const mini = el('div', '', { width: '330px', height: '200px', background: '#04060F', border: `5px solid ${C.line}`, borderRadius: '32px' });
  L.appendChild(mini); place(mini, WX, WY);
  const miniWord = el('div', 't-display abs', { fontSize: '104px', color: INK.blue }, 'RED');
  mini.appendChild(miniWord); place(miniWord, 165, 106);
  const LX = 790, LY = 690;
  const lobe = Lobe(L, { x: LX, y: LY, size: 250 });
  lobe.idle(ctx);
  lobe.look(-0.9, 0);
  const rArrow = arrow(over, WX + 175, WY - 40, LX - 140, LY - 40, { color: C.coral, width: 12, bend: -0.18 });
  const rLbl = label(L, 'READING', { x: 525, y: 525, size: 48, color: C.coral, cls: 't-display' });
  const autoLbl = label(L, 'AUTOMATIC', { x: 525, y: 470, size: 40, color: C.sun, cls: 't-mono' });
  // the switch that won't turn off
  const SWX = 270, SWY = 930;
  const sw = svg('svg', { width: 220, height: 120, viewBox: '0 0 220 120' });
  const swTrack = svg('rect', { x: 10, y: 10, width: 200, height: 100, rx: 50, fill: C.coral });
  const swKnob = svg('circle', { cx: 160, cy: 60, r: 38, fill: C.paper });
  sw.appendChild(swTrack); sw.appendChild(swKnob);
  L.appendChild(sw); place(sw, SWX, SWY);
  const swLbl = label(L, 'ON', { x: SWX, y: SWY + 100, size: 44, color: C.coral, cls: 't-display' });
  fx.in(tl, k3, tA);
  fx.in(tl, mini, tA + 0.05, { from: 0.85 });
  fx.in(tl, lobe, tA + 0.15, { from: 0.4 });
  ctx.sfx('pop', tA + 0.15, { gain: 0.6 });
  gsap.set(rArrow.head, { autoAlpha: 0 });
  fx.fadeIn(tl, rArrow, cue('auto:Reading') - 0.1, 0.05);
  fx.draw(tl, rArrow.path, cue('auto:Reading') - 0.1, 0.3);
  tl.to(rArrow.head, { autoAlpha: 1, duration: 0.1 }, cue('auto:Reading') + 0.15);
  fx.in(tl, rLbl, cue('auto:Reading') - 0.05);
  ctx.sfx('whoosh', cue('auto:Reading') - 0.1, { gain: 0.5 });
  fx.in(tl, autoLbl, cue('auto:automatic') - 0.1);
  lobe.surprise(tl, cue('auto:automatic'), 0.4);
  const tSw = cue('auto:switch') - 0.15;
  fx.in(tl, sw, tSw - 0.25, { from: 0.8 }); fx.in(tl, swLbl, tSw - 0.2);
  ctx.sfx('pop', tSw - 0.25, { gain: 0.5 });
  tl.to(swKnob, { attr: { cx: 110 }, duration: 0.18, ease: 'power2.out' }, tSw + 0.25);
  tl.to(swKnob, { attr: { cx: 160 }, duration: 0.3, ease: 'back.out(3)' }, tSw + 0.45);
  fx.pulse(tl, swLbl, tSw + 0.55, { scale: 1.2 });
  ctx.sfx('drop', tSw + 0.45, { gain: 0.5 });

  // ---------------------------------------------------------- phase 8: the brain holds the word back
  const tH = cue('hold');
  const token = el('div', 't-display', { fontSize: '64px', color: C.paper, whiteSpace: 'nowrap' }, 'RED');
  L.appendChild(token); place(token, WX + 150, WY - 60);
  gsap.set(token, { autoAlpha: 0 });
  const wall = el('div', '', { width: '26px', height: '260px', background: C.coral, borderRadius: '13px' });
  L.appendChild(wall); place(wall, LX - 185, LY - 10);
  gsap.set(wall, { autoAlpha: 0, scaleY: 0.2 });
  const holdLbl = label(L, 'HOLD IT BACK', { x: LX - 185, y: LY + 175, size: 42, color: C.coral, cls: 't-display' });
  gsap.set(holdLbl, { autoAlpha: 0 });
  const ans = headline(L, 'BLUE', { x: LX, y: LY - 200, size: 96, color: INK.blue, width: 300 });
  gsap.set(ans, { autoAlpha: 0 });
  const c2 = chip(L, 'MacLeod · Psychological Bulletin · 1991', { y: 1172, tag: 'REVIEW' });
  for (const n of [sw, swLbl, autoLbl]) fx.out(tl, n, tH - 0.15);
  const tTok = cue('hold:arrives') - 0.2;
  tl.set(token, { autoAlpha: 1 }, tTok);
  tl.fromTo(token, { x: WX + 150, y: WY - 60, scale: 0.6 }, { x: LX - 250, y: LY - 50, scale: 1, duration: 0.55, ease: 'power3.out', immediateRender: false }, tTok);
  ctx.sfx('swish', tTok, { gain: 0.6 });
  lobe.lookTo(tl, tTok + 0.2, -1, -0.2, 0.2);
  const tWall = cue('hold:brain') - 0.15;
  tl.to(wall, { autoAlpha: 1, scaleY: 1, duration: 0.28, ease: 'back.out(2)' }, tWall);
  fx.in(tl, holdLbl, tWall + 0.1);
  ctx.sfx('thud', tWall + 0.05, { gain: 0.7 });
  tl.to(token, { x: LX - 290, duration: 0.08, yoyo: true, repeat: 3, ease: 'sine.inOut' }, cue('hold:hold') - 0.05);
  lobe.squint(tl, cue('hold:hold'), 0.9);
  tl.to(token, { autoAlpha: 0.25, duration: 0.3 }, cue('hold:back'));
  fx.in(tl, ans, cue('hold:back') + 0.05);
  ctx.sfx('ding', cue('hold:back') + 0.05, { gain: 0.6 });
  lobe.lookTo(tl, cue('hold:back') + 0.05, 0, -1, 0.2);
  fx.in(tl, c2, cue('hold:ink') - 0.15);
  ctx.sfx('tick', cue('hold:ink') - 0.15, { gain: 0.8 });

  // ---------------------------------------------------------- phase 9: it costs time
  const tCo = cue('cost');
  const clk = canvas(L);
  const cr = ring(clk, 270, 960, 92, { color: C.sun, width: 16 });
  const costLbl = label(L, '+ TIME', { x: 270, y: 960, size: 60, color: C.sun, cls: 't-display' });
  gsap.set([clk, costLbl], { autoAlpha: 0 });
  const tClk = cue('cost:costs') - 0.2;
  ctx.onFrame((t) => cr.set((t - tClk) / 0.9));
  tl.to(clk, { autoAlpha: 1, duration: 0.2 }, tCo - 0.05);
  fx.in(tl, costLbl, tClk + 0.2);
  ctx.sfx('rise', tClk, { gain: 0.5 });
  fx.pulse(tl, costLbl, cue('cost:time') - 0.05, { scale: 1.18 });
  ctx.sfx('thud', cue('cost:time') - 0.05, { gain: 0.7 });
  lobe.blink(tl, cue('cost:time') + 0.2);

  // ---------------------------------------------------------- phase 10: the line
  const tL = cue('line');
  for (const n of [k3, mini, rLbl, token, wall, holdLbl, ans, c2, clk, costLbl]) fx.out(tl, n, tL - 0.22);
  fx.fadeOut(tl, rArrow, tL - 0.22, 0.2);
  tl.to(lobe, { x: 540, y: 540, scale: 1.2, duration: 0.55, ease: ctx.EASE.move }, tL - 0.2);
  lobe.lookTo(tl, tL, 0, 0.7, 0.3);
  ctx.sfx('swish', tL - 0.2, { gain: 0.6 });
  const h5 = headline(L, 'YOU READ SO WELL,', { y: 830, size: 92, color: C.mute });
  const h6 = headline(L, "YOU CAN'T *STOP*\nREADING.", { y: 1030, size: 124 });
  gsap.set([h5, h6], { autoAlpha: 0 });
  fx.words(tl, h5, tL, { stagger: 0.08 });
  fx.words(tl, h6, cue('line:you#2') - 0.08, { stagger: 0.1 });
  ctx.sfx('thud', cue('line:stop') - 0.05, { gain: 0.9 });

  // ---------------------------------------------------------- loop back to frame 0
  for (const n of [h5, h6, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.set([cA, cB], { autoAlpha: 0, scale: 0.85, y: (i) => [AY, BY][i] }, tLoop - 0.05);
  tl.set([cA.frame, cB.frame], { opacity: 0 }, tLoop - 0.05);
  tl.set(watch, { color: C.paper, scale: 1, y: TY }, tLoop - 0.05);
  tl.to([cA, cB], { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'power3.out', stagger: 0.08 }, tLoop);
  tl.to(watch, { autoAlpha: 0.7, duration: 0.3 }, tLoop + 0.2);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 250, duration: 0.3 }, tLoop + 0.25);
  tl.to(sub, { autoAlpha: 1, scale: 1, y: 352, duration: 0.3 }, tLoop + 0.3);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
}
