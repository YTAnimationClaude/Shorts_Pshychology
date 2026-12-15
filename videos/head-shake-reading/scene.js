// Reading through a head shake (the vestibulo-ocular reflex). Format "try-it".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook     frame 0: headline "YOUR EYES CAN READ THIS / WHILE YOUR HEAD SHAKES"; a phone outline below with one big
//             sun word, STEADY. Captions off (the headline says the hook).
//  2 setup    headline "SHAKE YOUR HEAD NO"; the phone pulses on "still"; a small Lobe pops in above the phone and
//             shakes its head "no" from "Shake" to the end of the hold; its pupils counter-swing, the word never moves.
//  3 sharp    headline "STILL SHARP"; rings on the word (captions off).
//  4 swap     headline "SHAKE THE PHONE"; Lobe holds still; from "shake" the phone jiggles left-right (3 per second, motion
//             only, no brightness change) and the word smears into ghost copies. Hold: same.
//  5 blur     headline "SAME SPEED. MUSH." (captions off); Lobe squints.
//  6 name     kicker "IT'S CALLED THE" + "VESTIBULO-OCULAR REFLEX" (captions off).
//  7 loops    big Lobe left; an inset on the right: three loops of the inner ear, with a sun "fluid" mark in each;
//             label INNER EAR; on "turn" Lobe turns its head and the fluid slides.
//  8 swing    Lobe shakes its head, pupils swing the opposite way; labels HEAD / EYES with arrows; "1/100 SECOND".
//  9 still    the inset gives way to a small phone with STEADY; Lobe keeps shaking, the word stays put ("STAYS PUT").
// 10 phone    Lobe stops; the small phone jiggles and smears; headline "EARS FEEL NOTHING".
// 11 chase    Lobe's pupils chase the phone a beat late; then a 2-bar comparison EAR TO EYES 10 MS vs SEE, THEN CHASE
//             100 MS and the headline "10× SLOWER".
// 12 line     Lobe centre, shakes its head while its pupils stay put: "YOUR HEAD SHAKES." / "YOUR EYES STAY PUT."
// 13 loop     back to frame 0.
import { background, headline, label, kicker, fx, canvas, arrow, Lobe, bars, place, C, el, svg, clamp } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'SHAKE YOUR HEAD\nAND *READ*' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const TAU = Math.PI * 2;
const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const ramp = (t, t0, t1) => smooth((t - t0) / (t1 - t0));
const env = (t, t0, t1, f = 0.15) => (t < t0 || t > t1) ? 0 : ramp(t, t0, t0 + f) * (1 - ramp(t, t1 - f, t1));
const HZ = 3;                       // shakes per second (motion only)

// A phone outline holding one word, with ghost copies for the smear. .smear(p) 0 sharp .. 1 mush
function phone(parent, { x, y, w, h, size }) {
  const ph = el('div', '', { width: w + 'px', height: h + 'px', borderRadius: Math.round(w * 0.13) + 'px', background: C.ink2, border: `${Math.round(w * 0.022)}px solid ${C.paper}`, boxSizing: 'border-box', overflow: 'hidden' });
  ph.appendChild(el('div', 'abs', { left: (w / 2 - w * 0.12) + 'px', top: Math.round(h * 0.03) + 'px', width: Math.round(w * 0.24) + 'px', height: Math.round(w * 0.04) + 'px', borderRadius: '20px', background: C.line }));
  const mk = (dx) => el('div', 't-display abs', { left: dx + 'px', top: '0px', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size + 'px', color: C.sun, letterSpacing: '0.01em' }, 'STEADY');
  const offs = [-0.11, -0.066, -0.022, 0.022, 0.066, 0.11].map((k) => k * w);
  const ghosts = offs.map((o) => { const g = mk(o); g.style.opacity = 0; ph.appendChild(g); return g; });
  const main = mk(0); ph.appendChild(main);
  parent.appendChild(ph); place(ph, x, y);
  ph.smear = (p) => { main.style.opacity = (1 - 0.72 * p).toFixed(3); for (const g of ghosts) g.style.opacity = (0.24 * p).toFixed(3); };
  ph.word = main;
  return ph;
}

// Lobe driven per frame: head shake (x + rotation), pupils = base look + counter-swing
function driven(lobe, size) {
  const look = { dx: 0, dy: 0 };
  let bob = 0;
  const set = (t, { shake = 0, counter = 0, extraDx = 0 } = {}) => {
    const s = Math.sin(TAU * HZ * t);
    const r = 11 * s * shake, x = 14 * s * shake;
    lobe.inner.setAttribute('transform', `translate(${x.toFixed(2)} ${bob.toFixed(2)}) rotate(${r.toFixed(2)} 100 112)`);
    lobe.state.dx = clamp(look.dx - 0.85 * s * shake * counter + extraDx, -1, 1);
    lobe.state.dy = look.dy;
    lobe.apply();
    return s;
  };
  return { look, set, setBob: (b) => { bob = b; } };
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));
  const ringsAt = (x, y, n = 2, w = 7, color = C.sun) => Array.from({ length: n }, () => { const c = svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: color, 'stroke-width': w, opacity: 0 }); over.appendChild(c); return c; });

  const PX = 540, PY = 850;
  // ---------------------------------------------------------- phase 1: frame 0
  const P = phone(L, { x: PX, y: PY, w: 520, h: 600, size: 140 });
  const h1 = headline(L, 'YOUR EYES CAN READ THIS\nWHILE YOUR HEAD *SHAKES*', { y: 345, size: 80, width: 960 });

  const tSetup = cue('setup'), tSharp = cue('sharp'), tSwap = cue('swap'), tBlur = cue('blur'), tName = cue('name');
  const tLoops = cue('loops'), tSwing = cue('swing'), tStill = cue('still'), tPhone = cue('phone'), tChase = cue('chase');
  const tLine = cue('line'), tLoop = cue('loop');
  const tShake0 = cue('setup:Shake') - 0.05, tShake1 = tSharp - 0.05;
  const tJig0 = cue('swap:shake') - 0.05, tJig1 = tName - 0.2;

  fx.rings(tl, ringsAt(PX, PY, 2), cue('hook:word') - 0.1, { r1: 120, r2: 300 });
  ctx.sfx('pop', cue('hook:word') - 0.1, { gain: 0.4 });

  // small Lobe above the phone (the viewer's head)
  const lobeS = Lobe(L, { x: PX, y: 452, size: 150 });
  const dS = driven(lobeS, 150);
  dS.look.dy = 0.8;
  gsap.set(lobeS, { autoAlpha: 0 });

  // phone jiggle + smear, Lobe shake: pure functions of t
  ctx.onFrame((t) => {
    const ej = env(t, tJig0, tJig1, 0.2);
    const sj = Math.sin(TAU * HZ * (t - tJig0));
    gsap.set(P, { x: PX + 56 * sj * ej });
    P.smear(ej);
    const es = env(t, tShake0, tShake1, 0.2);
    dS.set(t - tShake0, { shake: es, counter: 1 });
  });

  // ---------------------------------------------------------- phase 2: setup
  fx.out(tl, h1, tSetup - 0.15);
  const h2 = headline(L, 'SHAKE YOUR HEAD *NO*', { y: 300, size: 86 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, cue('setup:Shake') - 0.15, { stagger: 0.08 });
  const h2a = headline(L, 'HOLD YOUR PHONE *STILL*', { y: 300, size: 86 });
  gsap.set(h2a, { autoAlpha: 0 });
  fx.words(tl, h2a, tSetup - 0.05, { stagger: 0.06 });
  fx.out(tl, h2a, cue('setup:Shake') - 0.3);
  ctx.sfx('swish', tSetup - 0.15, { gain: 0.5 });
  fx.pulse(tl, P, cue('setup:still') - 0.1, { scale: 1.05 });
  fx.in(tl, lobeS, cue('setup:Shake') - 0.25, { from: 0.4 });
  ctx.sfx('pop', cue('setup:Shake') - 0.2, { gain: 0.5 });

  // ---------------------------------------------------------- phase 3: still sharp
  fx.out(tl, h2, tSharp - 0.15);
  const h3 = headline(L, 'STILL *SHARP*', { y: 300, size: 100 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.words(tl, h3, tSharp - 0.05, { stagger: 0.1 });
  fx.rings(tl, ringsAt(PX, PY, 2), tSharp + 0.05, { r1: 120, r2: 300 });
  ctx.sfx('ding', tSharp, { gain: 0.5 });
  tl.to(dS.look, { dy: 0.8, duration: 0.1 }, tSharp);
  lobeS.blink(tl, tSharp + 0.35);

  // ---------------------------------------------------------- phase 4: shake the phone
  fx.out(tl, h3, tSwap - 0.15);
  const h4 = headline(L, 'NOW SHAKE THE *PHONE*', { y: 300, size: 86 });
  gsap.set(h4, { autoAlpha: 0 });
  fx.words(tl, h4, tSwap - 0.05, { stagger: 0.08 });
  ctx.sfx('swish', tSwap - 0.15, { gain: 0.5 });
  ctx.sfx('whoosh', tJig0, { gain: 0.35 });

  // ---------------------------------------------------------- phase 5: mush
  fx.out(tl, h4, tBlur - 0.15);
  const h5 = headline(L, 'SAME SPEED. *MUSH.*', { y: 300, size: 92 });
  gsap.set(h5, { autoAlpha: 0 });
  fx.words(tl, h5, tBlur - 0.05, { stagger: 0.09 });
  ctx.sfx('drop', cue('blur:smears') - 0.05, { gain: 0.5 });
  lobeS.squint(tl, cue('blur:smears') - 0.05, 0.9, 0.5);

  // ---------------------------------------------------------- phase 6: the name
  for (const n of [h5, lobeS]) fx.out(tl, n, tName - 0.2);
  tl.to(P, { autoAlpha: 0, duration: 0.2 }, tName - 0.2);
  ctx.sfx('whoosh', tName - 0.2, { gain: 0.5 });
  const k1 = kicker(L, "IT'S CALLED THE", { y: 560 });
  const h6 = headline(L, 'VESTIBULO-OCULAR\n*REFLEX*', { y: 760, size: 104, width: 960 });
  gsap.set(h6, { autoAlpha: 0 });
  fx.in(tl, k1, tName);
  fx.words(tl, h6, cue('name:vestibulo-ocular') - 0.1, { stagger: 0.14 });
  ctx.sfx('thud', cue('name:reflex') - 0.05, { gain: 0.8 });

  // ---------------------------------------------------------- phase 7: the inner ear
  for (const n of [k1, h6]) fx.out(tl, n, tLoops - 0.2);
  ctx.sfx('whoosh', tLoops - 0.2, { gain: 0.5 });
  const LX = 300, LY = 760, LS = 300;
  const lobe = Lobe(L, { x: LX, y: LY, size: LS });
  const dB = driven(lobe, LS);
  dB.look.dx = 0.4;
  fx.in(tl, lobe, tLoops - 0.05, { from: 0.5 });
  const hE = headline(L, 'YOUR *INNER* *EAR*', { y: 330, size: 92 });
  gsap.set(hE, { autoAlpha: 0 });
  fx.words(tl, hE, tLoops, { stagger: 0.08 });

  // inset: three loops of fluid (stage svg, centred on IX, IY)
  const IX = 790, IY = 700;
  const inset = svg('g', { transform: `translate(${IX} ${IY})` });
  inset.appendChild(svg('circle', { cx: 0, cy: 0, r: 190, fill: C.ink3 }));
  const loopsDef = [
    { rx: 120, ry: 44, rot: 0, cx: 0, cy: 40 },
    { rx: 46, ry: 118, rot: -24, cx: -46, cy: -24 },
    { rx: 46, ry: 118, rot: 56, cx: 50, cy: -26 },
  ];
  const fluids = [];
  for (const d of loopsDef) {
    const tr = `translate(${d.cx} ${d.cy}) rotate(${d.rot})`;
    inset.appendChild(svg('ellipse', { cx: 0, cy: 0, rx: d.rx, ry: d.ry, fill: 'none', stroke: C.cyan, 'stroke-width': 22, transform: tr, opacity: 0.9 }));
    const f = svg('ellipse', { cx: 0, cy: 0, rx: d.rx, ry: d.ry, fill: 'none', stroke: C.sun, 'stroke-width': 12, 'stroke-linecap': 'round', transform: tr, pathLength: 1, 'stroke-dasharray': '0.16 0.84', 'stroke-dashoffset': 0 });
    inset.appendChild(f); fluids.push(f);
  }
  inset.appendChild(svg('circle', { cx: 0, cy: 40, r: 34, fill: C.cyan }));
  over.appendChild(inset);
  gsap.set(inset, { autoAlpha: 0 });
  const earL = label(L, 'INNER EAR', { x: IX, y: IY + 236, size: 46, color: C.cyan, cls: 't-display' });
  const link = svg('line', { x1: LX + 150, y1: LY - 10, x2: IX - 190, y2: IY + 20, stroke: 'rgba(244,241,234,.35)', 'stroke-width': 6, 'stroke-dasharray': '14 12', 'stroke-linecap': 'round' });
  over.insertBefore(link, inset);
  gsap.set(link, { autoAlpha: 0 });
  tl.fromTo(inset, { autoAlpha: 0, scale: 0.6, svgOrigin: `${IX} ${IY}` }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, cue('loops:ear') - 0.15);
  tl.to(link, { autoAlpha: 1, duration: 0.25 }, cue('loops:ear') - 0.05);
  fx.in(tl, earL, cue('loops:ear'));
  ctx.sfx('pop', cue('loops:ear') - 0.15, { gain: 0.5 });
  fx.rings(tl, ringsAt(IX, IY, 2, 7, C.sun), cue('loops:fluid') - 0.1, { r1: 120, r2: 250 });
  ctx.sfx('shimmer', cue('loops:fluid') - 0.1, { gain: 0.4 });

  // head turns: one slow turn on "turn", then the shake of "swing" through "still"; fluid slides with the head
  const tTurn = cue('loops:turn') - 0.1;
  const tSw0 = cue('swing:swing') - 0.1, tSw1 = tPhone - 0.1;
  const tLn0 = cue('line:shakes') - 0.25, tLn1 = cue('line:Your#2') + 0.2;
  const tCh0 = cue('chase:chase') - 0.45, tCh1 = cue('chase:That\'s') - 0.25;
  const tJ20 = cue('phone:phone') - 0.1, tJ21 = cue('chase:That\'s') - 0.2;
  ctx.onFrame((t) => {
    // one slow turn (half a shake cycle, longer)
    const turn = (t >= tTurn && t < tTurn + 0.9) ? Math.sin(Math.PI * (t - tTurn) / 0.9) : 0;
    const es = env(t, tSw0, tSw1, 0.2);
    const el2 = env(t, tLn0, tLn1, 0.2);
    let extra = 0;
    // pupils chase the jiggling small phone a beat late
    const ec = env(t, tCh0, tCh1, 0.2);
    if (ec > 0) extra = 0.9 * ec * Math.sin(TAU * HZ * (t - tJ20 - 0.12));
    const sh = Math.max(es, el2);
    const s = dB.set(t - tSw0, { shake: sh, counter: 1, extraDx: extra });
    // the slow turn rides on top of the shake
    if (turn) {
      lobe.inner.setAttribute('transform', `translate(${(10 * turn).toFixed(2)} 0) rotate(${(12 * turn).toFixed(2)} 100 112)`);
      lobe.state.dx = clamp(dB.look.dx - 0.9 * turn, -1, 1); lobe.apply();
    }
    const head = turn || s * sh;
    fluids.forEach((f, i) => f.setAttribute('stroke-dashoffset', (-0.1 * head * (i % 2 ? -1 : 1)).toFixed(4)));
  });
  ctx.sfx('swish', tTurn, { gain: 0.4 });

  // ---------------------------------------------------------- phase 8: swing the other way
  fx.out(tl, hE, tSwing - 0.15);
  const hS = headline(L, '*OPPOSITE* WAY', { y: 330, size: 96 });
  gsap.set(hS, { autoAlpha: 0 });
  fx.words(tl, hS, cue('swing:opposite') - 0.1, { stagger: 0.08 });
  const aS = canvas(L);
  const aHead = arrow(aS, LX - 120, LY - 260, LX + 120, LY - 260, { color: C.coral, bend: 0.12 });
  const aEyes = arrow(aS, LX + 120, LY + 250, LX - 120, LY + 250, { color: C.sun, bend: 0.12 });
  const lHead = label(L, 'HEAD', { x: LX, y: LY - 320, size: 46, color: C.coral, cls: 't-display' });
  const lEyes = label(L, 'EYES', { x: LX, y: LY + 310, size: 46, color: C.sun, cls: 't-display' });
  gsap.set([aHead, aEyes], { autoAlpha: 0 });
  tl.set(aHead, { autoAlpha: 1 }, tSw0); fx.draw(tl, aHead.path, tSw0, 0.3); fx.in(tl, lHead, tSw0);
  tl.set(aEyes, { autoAlpha: 1 }, cue('swing:opposite') - 0.1); fx.draw(tl, aEyes.path, cue('swing:opposite') - 0.1, 0.3); fx.in(tl, lEyes, cue('swing:opposite') - 0.1);
  ctx.sfx('pop', tSw0, { gain: 0.4 });
  ctx.sfx('pop', cue('swing:opposite') - 0.1, { gain: 0.4, pitch: 2 });
  const fast = headline(L, '*1/100* SECOND', { y: 1170, size: 84 });
  gsap.set(fast, { autoAlpha: 0 });
  fx.words(tl, fast, cue('swing:hundredth') - 0.15, { stagger: 0.08 });
  ctx.sfx('ding', cue('swing:hundredth') - 0.1, { gain: 0.5 });

  // ---------------------------------------------------------- phase 9: the word stays put
  for (const n of [inset, link, earL, fast]) fx.out(tl, n, tStill - 0.2);
  const SX = 790, SY = 720;
  const P2 = phone(L, { x: SX, y: SY, w: 300, h: 380, size: 76 });
  gsap.set(P2, { autoAlpha: 0 });
  tl.to(P2, { autoAlpha: 1, duration: 0.25 }, tStill - 0.05);
  ctx.sfx('pop', tStill - 0.05, { gain: 0.5 });
  tl.to(dB.look, { dx: 0.7, dy: -0.2, duration: 0.2 }, tStill - 0.05);
  fx.out(tl, hS, tStill - 0.15);
  const hP = headline(L, 'THE WORD *STAYS* *PUT*', { y: 330, size: 92 });
  gsap.set(hP, { autoAlpha: 0 });
  fx.words(tl, hP, cue('still:stays') - 0.1, { stagger: 0.08 });
  fx.rings(tl, ringsAt(SX, SY, 2), cue('still:put') - 0.05, { r1: 90, r2: 230 });

  // the small phone jiggles in "phone" and "chase"
  ctx.onFrame((t) => {
    const ej = env(t, tJ20, tJ21, 0.2);
    gsap.set(P2, { x: SX + 34 * ej * Math.sin(TAU * HZ * (t - tJ20)) });
    P2.smear(ej);
  });

  // ---------------------------------------------------------- phase 10: ears feel nothing
  for (const n of [hP, aHead, aEyes, lHead, lEyes]) fx.out(tl, n, tPhone - 0.15);
  const hN = headline(L, 'EARS FEEL *NOTHING*', { y: 330, size: 92 });
  gsap.set(hN, { autoAlpha: 0 });
  fx.words(tl, hN, cue('phone:can\'t') - 0.1, { stagger: 0.08 });
  ctx.sfx('thud', cue('phone:can\'t') - 0.05, { gain: 0.5 });
  lobe.squint(tl, cue('phone:feel'), 0.5, 0.35);

  // ---------------------------------------------------------- phase 11: chase it, ten times slower
  fx.out(tl, hN, tChase - 0.15);
  const hC = headline(L, 'SEE IT. *CHASE* IT.', { y: 330, size: 92 });
  gsap.set(hC, { autoAlpha: 0 });
  fx.words(tl, hC, cue('chase:see') - 0.1, { stagger: 0.08 });
  const tBars = tJ21;
  for (const n of [hC, lobe, P2]) fx.out(tl, n, tBars);
  ctx.sfx('whoosh', tBars, { gain: 0.5 });
  const B = bars(L, { x: 540, y: 800, w: 820, h: 640, unit: ' MS', items: [
    { label: 'EAR\nTO EYES', value: 10, color: C.sun },
    { label: 'SEE,\nTHEN CHASE', value: 100, color: C.coral },
  ] });
  gsap.set(B, { autoAlpha: 0 });
  tl.to(B, { autoAlpha: 1, duration: 0.2 }, tBars + 0.15);
  B.growOne(tl, 0, tBars + 0.2, 0.4);
  B.growOne(tl, 1, cue('chase:ten') - 0.25, 0.8);
  ctx.sfx('rise', cue('chase:ten') - 0.25, { gain: 0.5 });
  const hX = headline(L, '*10×* SLOWER', { y: 330, size: 110 });
  gsap.set(hX, { autoAlpha: 0 });
  fx.words(tl, hX, cue('chase:ten') - 0.1, { stagger: 0.1 });
  ctx.sfx('thud', cue('chase:slower') - 0.05, { gain: 0.7 });

  // ---------------------------------------------------------- phase 12: the line
  for (const n of [hX, B]) fx.out(tl, n, tLine - 0.25);
  ctx.sfx('swish', tLine - 0.2, { gain: 0.6 });
  tl.set(dB.look, { dx: 0, dy: 0.2 }, tLine - 0.3);
  tl.set(lobe, { x: 540, y: 600, scale: 1 }, tLine - 0.25);
  tl.to(lobe, { autoAlpha: 1, duration: 0.3 }, tLine - 0.2);
  const h8 = headline(L, 'YOUR HEAD SHAKES.', { y: 900, size: 92, color: C.paper });
  const h9 = headline(L, 'YOUR EYES *STAY* *PUT*.', { y: 1040, size: 104 });
  gsap.set([h8, h9], { autoAlpha: 0 });
  fx.words(tl, h8, tLine - 0.05, { stagger: 0.08 });
  fx.words(tl, h9, cue('line:Your#2') - 0.05, { stagger: 0.1 });
  ctx.sfx('thud', cue('line:put') - 0.05, { gain: 0.9 });

  // ---------------------------------------------------------- loop back to frame 0
  for (const n of [h8, h9, lobe]) fx.out(tl, n, tLoop - 0.1);
  tl.set(P, { scale: 1 }, tLoop - 0.06);
  tl.fromTo(P, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, immediateRender: false }, tLoop);
  tl.to(h1, { autoAlpha: 1, scale: 1, y: 345, duration: 0.3 }, tLoop + 0.25);
  ctx.sfx('whoosh', tLoop - 0.05, { gain: 0.6 });
}
