// Shepard tone: a note that seems to climb forever. Format "try-it".
// Storyboard (one line per phase):
//  hook/sound   : frame 0 = hook headline + a dark aperture with an endless staircase, a yellow dot on a step,
//                 "STEP 1" counter. sound: speaker icon + SOUND ON kicker; headline out.
//  listen/still/listen2 : the Shepard tone plays one step every 0.45 s (music off); on every step the dot hops
//                 and the stair scrolls down-left one step, so the dot climbs forever; the counter counts up.
//  never        : stair out, headline BUT IT NEVER GOT ANY HIGHER (captions off).
//  first/again  : a ring of 12 steps; the dot on step 1 (tone 0 in the pause), then round the ring to
//                 step 13 = the same place (tone 12, sample-identical, in the pause). Centre counter 1 -> 13.
//  same/name    : THE EXACT SAME SOUND, then IT HAS A NAME / THE SHEPARD TONE (captions off).
//  stack/fade   : a panel of octave bars, loudest in the middle; on "fade" the stack scrolls up: the top fades out,
//                 new low bars fade in. Labels FADES OUT / FADES IN.
//  brain        : the ring returns with Lobe in the middle; a short arrow one step clockwise = UP.
//  line         : THE STAIRS GO IN A CIRCLE / BUT YOUR BRAIN ONLY HEARS UP; the dot keeps stepping round.
//  loop         : everything back to frame 0.
import { background, headline, label, kicker, fx, canvas, arrow, Lobe, place, C, el, svg, clamp, ease } from '/engine/js/kit.js';

export const tail = 0.5;
export const thumbAt = 0;
export const thumb = { line: 'THIS NOTE\nNEVER *STOPS* RISING' };
export const captionPos = { y: 1300, yQuiet: 1290 };

const BLUE = '#5468FF';
const AP = { x: 90, y: 400, w: 900, h: 780 };           // the stimulus aperture
const SW = 120, SH = 84;                                // one step: run, rise
const DX = 540, TREAD = 880;                            // the dot stands on the tread at y TREAD
const RC = [540, 740], RR = 250;                        // the ring of 12 steps
const STEP = 0.45, HOP = 0.28;

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: BLUE });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- the tone schedule
  const steps = [];                                     // {t, k}
  for (const id of ['listen', 'listen2']) {
    const a = cue(id), b = cue(id + '.end');
    for (let t = a + 0.12; t < b - 0.3; t += STEP) steps.push({ t, k: steps.length });
  }
  for (const s of steps) ctx.sfx('shepard', s.t, { pitch: s.k, gain: 1.0 });
  const hops = (t) => { let s = 0; for (const x of steps) if (x.k > 0) s += ease.inOut(clamp((t - x.t) / HOP)); return s; };
  const started = (t) => { let n = 0; for (const x of steps) if (x.k > 0 && t >= x.t) n++; return n; };

  const tBackC = Math.min(cue('line.end') + 0.05, END - 0.55);
  // ---------------------------------------------------------- phase 1: the endless staircase (frame 0)
  const stim = svg('svg', { width: 1080, height: 1920, viewBox: '0 0 1080 1920' });
  stim.classList.add('abs'); stim.style.left = '0px'; stim.style.top = '0px';
  L.appendChild(stim);
  stim.appendChild(svg('defs', {}, [
    svg('clipPath', { id: 'ap' }, [svg('rect', { x: AP.x, y: AP.y, width: AP.w, height: AP.h, rx: 44 })]),
    svg('linearGradient', { id: 'stepg', x1: 0, y1: 0, x2: 0, y2: 1 }, [svg('stop', { offset: '0%', 'stop-color': '#2A3A9E' }), svg('stop', { offset: '100%', 'stop-color': '#121A4A' })]),
  ]));
  const aperture = svg('g');
  aperture.appendChild(svg('rect', { x: AP.x, y: AP.y, width: AP.w, height: AP.h, rx: 44, fill: '#04060F' }));
  const inner = svg('g', { 'clip-path': 'url(#ap)' });
  const stair = svg('g');
  for (let k = -6; k <= 6; k++) {
    const x = DX - SW / 2 + k * SW, y = TREAD - k * SH;
    stair.appendChild(svg('rect', { x, y, width: SW + 1, height: 1400, fill: 'url(#stepg)' }));
    stair.appendChild(svg('rect', { x: x + 4, y: y, width: SW - 8, height: 9, rx: 4, fill: k === 0 ? BLUE : '#3A4CC8' }));
  }
  inner.appendChild(stair);
  const dot = svg('g', {}, [svg('circle', { cx: 0, cy: 0, r: 52, fill: 'rgba(255,210,63,.14)' }), svg('circle', { cx: 0, cy: 0, r: 30, fill: C.sun })]);
  inner.appendChild(dot);
  aperture.appendChild(inner);
  aperture.appendChild(svg('rect', { x: AP.x, y: AP.y, width: AP.w, height: AP.h, rx: 44, fill: 'none', stroke: C.line, 'stroke-width': 5 }));
  stim.appendChild(aperture);
  const counter = label(L, 'STEP 1', { x: 250, y: 470, size: 54, color: C.sun, cls: 't-display' });
  const h1 = headline(L, 'YOUR EARS WILL HEAR THIS NOTE\n*CLIMB* AND NEVER TOP OUT', { y: 262, size: 70 });

  ctx.onFrame((t) => {
    const s = hops(t), f = s - Math.floor(s);
    stair.setAttribute('transform', `translate(${(-f * SW).toFixed(2)} ${(f * SH).toFixed(2)})`);
    const lift = Math.sin(Math.PI * f) * 70;
    dot.setAttribute('transform', `translate(${DX} ${(TREAD - 34 - lift).toFixed(2)})`);
    counter.textContent = 'STEP ' + (t >= tBackC ? 1 : started(t) + 1);
  });

  // sound: speaker icon + SOUND ON
  const spk = svg('g', { transform: 'translate(800 470)' }, [
    svg('path', { d: 'M-46 -16 H-26 L0 -40 V40 L-26 16 H-46 Z', fill: C.paper }),
    svg('path', { d: 'M16 -20 Q30 0 16 20', fill: 'none', stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round' }),
    svg('path', { d: 'M30 -36 Q56 0 30 36', fill: 'none', stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round' }),
  ]);
  over.appendChild(spk);
  const sOn = kicker(L, 'SOUND ON', { x: 800, y: 545, color: C.cyan });
  gsap.set([spk, sOn], { autoAlpha: 0 });
  fx.out(tl, h1, cue('sound') - 0.15);
  tl.to(spk, { autoAlpha: 1, duration: 0.2 }, cue('sound') - 0.1);
  fx.in(tl, sOn, cue('sound') - 0.05);
  ctx.sfx('pop', cue('sound') - 0.1, { gain: 0.6 });
  const fol = label(L, 'FOLLOW THE DOT', { x: 540, y: 1100, size: 48, color: C.paper, cls: 't-display' });
  gsap.set(fol, { autoAlpha: 0 });
  fx.in(tl, fol, cue('sound:Follow') - 0.1);
  fx.out(tl, fol, cue('listen') + 0.05);
  tl.to([spk, sOn], { autoAlpha: 0, duration: 0.25 }, cue('listen') + 0.05);

  // ---------------------------------------------------------- phase 2: it never got higher
  const tNev = cue('never');
  tl.to([stim, counter], { autoAlpha: 0, duration: 0.25, ease: 'power2.in' }, tNev - 0.15);
  ctx.sfx('whoosh', tNev - 0.15, { gain: 0.6 });
  const h2 = headline(L, 'BUT IT NEVER GOT\nANY *HIGHER*', { y: 760, size: 112 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tNev - 0.05, { stagger: 0.08 });
  ctx.sfx('thud', cue('never:higher') - 0.05, { gain: 0.8 });

  // ---------------------------------------------------------- phase 3: the ring, step 1 = step 13
  const tFirst = cue('first');
  fx.out(tl, h2, tFirst - 0.2);
  const ringG = svg('g'); over.appendChild(ringG);
  ringG.appendChild(svg('circle', { cx: RC[0], cy: RC[1], r: RR, fill: 'none', stroke: C.line, 'stroke-width': 10 }));
  const nodes = [];
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 - 90) * Math.PI / 180;
    const n = svg('circle', { cx: RC[0] + RR * Math.cos(a), cy: RC[1] + RR * Math.sin(a), r: 26, fill: C.ink3, stroke: '#3A4CC8', 'stroke-width': 6 });
    ringG.appendChild(n); nodes.push(n);
  }
  const rdot = svg('g', {}, [svg('circle', { cx: 0, cy: 0, r: 50, fill: 'rgba(255,210,63,.16)' }), svg('circle', { cx: 0, cy: 0, r: 30, fill: C.sun })]);
  ringG.appendChild(rdot);
  gsap.set(ringG, { autoAlpha: 0, svgOrigin: `${RC[0]} ${RC[1]}` });
  tl.fromTo(ringG, { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, tFirst - 0.1);
  ctx.sfx('pop', tFirst - 0.1, { gain: 0.6 });
  const cNum = headline(L, '1', { x: RC[0], y: RC[1] + 20, size: 220, color: C.sun });
  const cLbl = kicker(L, 'STEP', { x: RC[0], y: RC[1] - 95, color: C.cyan });
  gsap.set([cNum, cLbl], { autoAlpha: 0 });
  fx.in(tl, cLbl, cue('first:first') - 0.1);
  fx.in(tl, cNum, cue('first:first') - 0.05);
  const tTone1 = cue('first.end') + 0.08, tTone2 = cue('again.end') + 0.08;
  ctx.sfx('shepard', tTone1, { pitch: 0, gain: 1.0 });
  ctx.sfx('shepard', tTone2, { pitch: 12, gain: 1.0 });
  // the dot goes once round the ring during "And here's the", landing back on step 1 for "thirteenth"
  const tR0 = cue('again') - 0.05, tR1 = Math.max(tR0 + 0.6, cue('again:thirteenth') - 0.05);
  const tB0 = cue('brain:closest') - 0.1;
  const tC0 = cue('line') + 0.2;
  const ringAngle = (t) => {                           // in steps (0..12 per turn)
    let a = 12 * ease.inOut(clamp((t - tR0) / (tR1 - tR0)));
    a += ease.inOut(clamp((t - tB0) / 0.4));            // one step up on "closest"
    if (t > tC0) { const u = (t - tC0) / STEP, k = Math.floor(u); a += k + ease.inOut(clamp((u - k) / (HOP / STEP))); }
    return a;
  };
  let lastN = -1;
  ctx.onFrame((t) => {
    const a = ringAngle(t), ang = (a * 30 - 90) * Math.PI / 180;
    rdot.setAttribute('transform', `translate(${(RC[0] + RR * Math.cos(ang)).toFixed(2)} ${(RC[1] + RR * Math.sin(ang)).toFixed(2)})`);
    const n = t < tR0 + 0.05 ? 1 : 1 + Math.min(12, Math.floor(12 * ease.inOut(clamp((t - tR0) / (tR1 - tR0))) + 0.5));
    if (n !== lastN) { cNum.words[0].textContent = String(n); lastN = n; }
    const passed = t >= tR0 && t < tB0 - 0.3 ? 12 * ease.inOut(clamp((t - tR0) / (tR1 - tR0))) : -1;
    nodes.forEach((nd, i) => nd.setAttribute('fill', passed >= i && i > 0 ? '#3A4CC8' : C.ink3));
  });
  const pulse = (at) => {
    const r = svg('circle', { cx: RC[0], cy: RC[1] - RR, r: 30, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 });
    over.appendChild(r);
    tl.fromTo(r, { attr: { r: 30 }, opacity: 0.9 }, { attr: { r: 110 }, opacity: 0, duration: 0.7, ease: 'power2.out', immediateRender: false }, at);
  };
  pulse(tTone1); pulse(tTone2);
  ctx.sfx('swish', tR0, { gain: 0.45 });

  // same: THE EXACT SAME SOUND
  const tSame = cue('same');
  const h3 = headline(L, 'THE EXACT *SAME* SOUND', { y: 300, size: 92 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.words(tl, h3, tSame - 0.1);
  const eq = label(L, '13 = 1', { x: RC[0], y: RC[1] + RR + 120, size: 70, color: C.paper, cls: 't-display' });
  gsap.set(eq, { autoAlpha: 0 });
  fx.in(tl, eq, cue('same:same') - 0.1);
  ctx.sfx('ding', cue('same:same') - 0.05, { gain: 0.6 });

  // ---------------------------------------------------------- phase 4: the name
  const tName = cue('name');
  for (const n of [h3, eq, cNum, cLbl]) fx.out(tl, n, tName - 0.2);
  tl.to(ringG, { autoAlpha: 0, scale: 0.85, duration: 0.25, ease: 'power2.in' }, tName - 0.2);
  ctx.sfx('whoosh', tName - 0.2, { gain: 0.6 });
  const k1 = kicker(L, 'IT HAS A NAME', { y: 640 });
  const h4 = headline(L, 'THE *SHEPARD*\n*TONE*', { y: 790, size: 150 });
  gsap.set([k1, h4], { autoAlpha: 0 });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, h4, cue('name:Shepard') - 0.1, { stagger: 0.1 });
  ctx.sfx('thud', cue('name:Shepard') - 0.05, { gain: 0.7 });

  // ---------------------------------------------------------- phase 5: the octave stack
  const tStack = cue('stack');
  fx.out(tl, k1, tStack - 0.2); fx.out(tl, h4, tStack - 0.2);
  const PY0 = 380, PH = 800, PC = PY0 + PH / 2, OCT = 104;
  const pan = el('div', 'abs', { left: '120px', top: PY0 + 'px', width: '840px', height: PH + 'px', background: C.ink3, borderRadius: '44px' });
  L.appendChild(pan);
  const k2 = kicker(L, 'ONE NOTE, EVERY OCTAVE', { y: 330 });
  const hiL = label(L, 'HIGH', { x: 205, y: PY0 + 70, size: 40, color: C.mute, cls: 't-display' });
  const loL = label(L, 'LOW', { x: 205, y: PY0 + PH - 70, size: 40, color: C.mute, cls: 't-display' });
  const stackSvg = svg('svg', { width: 1080, height: 1920, viewBox: '0 0 1080 1920' });
  stackSvg.classList.add('abs'); stackSvg.style.left = '0px'; stackSvg.style.top = '0px'; L.appendChild(stackSvg);
  stackSvg.appendChild(svg('defs', {}, [svg('clipPath', { id: 'pc' }, [svg('rect', { x: 120, y: PY0 + 20, width: 840, height: PH - 40, rx: 30 })])]));
  const barsG = svg('g', { 'clip-path': 'url(#pc)' }); stackSvg.appendChild(barsG);
  const NB = 9, bars = [];
  for (let i = 0; i < NB; i++) { const r = svg('rect', { x: 0, y: 0, width: 10, height: 30, rx: 15, fill: C.sun }); barsG.appendChild(r); bars.push(r); }
  const tF0 = cue('fade') - 0.05, tF1 = cue('brain') - 0.3, SPEED = OCT / 1.5;
  const scroll = (t) => SPEED * (clamp(t, tF0, tF1) - tF0);
  const tAppear = cue('stack:same') - 0.15;
  ctx.onFrame((t) => {
    const off = scroll(t) % OCT;
    for (let i = 0; i < NB; i++) {
      const y = PY0 + PH + OCT - (i * OCT + off) - OCT / 2;     // bottom to top, drifting up
      const g = Math.exp(-0.5 * ((y - PC) / 165) ** 2);
      const w = 120 + 520 * g;
      const ap = clamp((t - tAppear - Math.abs(i - 4) * 0.12) / 0.25);
      bars[i].setAttribute('x', (540 - w / 2).toFixed(1));
      bars[i].setAttribute('y', (y - 15).toFixed(1));
      bars[i].setAttribute('width', w.toFixed(1));
      bars[i].setAttribute('opacity', ((0.08 + 0.92 * g) * ap).toFixed(3));
    }
  });
  gsap.set([pan, k2, hiL, loL, stackSvg], { autoAlpha: 0 });
  tl.to([pan, stackSvg], { autoAlpha: 1, duration: 0.3 }, tStack - 0.1);
  fx.in(tl, k2, cue('stack:same') - 0.1);
  fx.in(tl, hiL, cue('stack:octave') - 0.2); fx.in(tl, loL, cue('stack:octave') - 0.1);
  ctx.sfx('pop', cue('stack:same') - 0.1, { gain: 0.6 });
  ctx.sfx('shimmer', cue('stack:octave') - 0.3, { gain: 0.5 });
  // fade: labels for the two ends
  const outL = label(L, 'FADES OUT', { x: 790, y: PY0 + 120, size: 46, color: C.coral, cls: 't-display' });
  const inL = label(L, 'FADES IN', { x: 790, y: PY0 + PH - 120, size: 46, color: C.cyan, cls: 't-display' });
  const upA = arrow(over, 925, 1000, 925, 560, { color: C.paper, width: 8, bend: 0 });
  gsap.set([outL, inL, upA], { autoAlpha: 0 });
  tl.to(upA, { autoAlpha: 0.8, duration: 0.3 }, cue('fade:rises') - 0.15);
  fx.in(tl, outL, cue('fade:out') - 0.15);
  fx.in(tl, inL, cue('fade:in') - 0.15);
  ctx.sfx('swish', cue('fade:out') - 0.15, { gain: 0.5 });
  ctx.sfx('pop', cue('fade:in') - 0.15, { gain: 0.5, pitch: -3 });

  // ---------------------------------------------------------- phase 6: your brain takes the short way
  const tBrain = cue('brain');
  for (const n of [k2, hiL, loL, outL, inL]) fx.out(tl, n, tBrain - 0.22);
  tl.to([pan, stackSvg, upA], { autoAlpha: 0, duration: 0.22, ease: 'power2.in' }, tBrain - 0.22);
  tl.fromTo(ringG, { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, tBrain - 0.05);
  ctx.sfx('whoosh', tBrain - 0.2, { gain: 0.6 });
  const lobe = Lobe(L, { x: RC[0], y: RC[1] + 10, size: 210 });
  lobe.idle(ctx);
  gsap.set(lobe, { autoAlpha: 0 });
  fx.in(tl, lobe, tBrain + 0.1, { from: 0.4 });
  ctx.sfx('pop', tBrain + 0.1, { gain: 0.5, pitch: 3 });
  lobe.look(0, -0.9);
  lobe.lookTo(tl, tB0 + 0.2, 0.6, -0.8, 0.3);
  // the short way: an arc just outside the ring from step 1 to step 2
  const RA = RR + 70, a0 = -90 * Math.PI / 180 + 0.12, a1 = -60 * Math.PI / 180 - 0.02;
  const pA = [RC[0] + RA * Math.cos(a0), RC[1] + RA * Math.sin(a0)], pB = [RC[0] + RA * Math.cos(a1), RC[1] + RA * Math.sin(a1)];
  const shortA = arrow(over, pA[0], pA[1], pB[0], pB[1], { color: C.sun, width: 10, bend: -0.18 });
  const upLbl = label(L, 'UP', { x: RC[0] + 250, y: RC[1] - RR - 70, size: 76, color: C.sun, cls: 't-display' });
  gsap.set([shortA, upLbl], { autoAlpha: 0 });
  tl.to(shortA, { autoAlpha: 1, duration: 0.01 }, tB0 - 0.05);
  fx.draw(tl, shortA.path, tB0 - 0.05, 0.35);
  fx.in(tl, upLbl, cue('brain:up') - 0.1);
  ctx.sfx('ding', cue('brain:up') - 0.05, { gain: 0.5 });
  lobe.surprise(tl, cue('brain:up'), 0.5);

  // ---------------------------------------------------------- phase 7: the line
  const tLine = cue('line');
  fx.out(tl, shortA, tLine - 0.15); fx.out(tl, upLbl, tLine - 0.15);
  const h5 = headline(L, 'THE STAIRS GO\nIN A *CIRCLE*', { y: 300, size: 92 });
  const h6 = headline(L, 'BUT YOUR BRAIN\nONLY HEARS _UP_', { y: 1130, size: 92 });
  gsap.set([h5, h6], { autoAlpha: 0 });
  fx.words(tl, h5, tLine - 0.05, { stagger: 0.08 });
  fx.words(tl, h6, cue('line:your') - 0.1, { stagger: 0.08 });
  ctx.sfx('thud', cue('line:up') - 0.05, { gain: 0.8 });
  lobe.lookTo(tl, tLine + 0.2, 0, -0.9, 0.3);
  lobe.blink(tl, cue('line:up') + 0.15);

  // ---------------------------------------------------------- loop back to frame 0
  const tBack = Math.min(cue('line.end') + 0.05, END - 0.55);
  for (const n of [h5, h6, lobe]) fx.out(tl, n, tBack);
  tl.to(ringG, { autoAlpha: 0, duration: 0.22, ease: 'power2.in' }, tBack);
  tl.to([stim, counter], { autoAlpha: 1, duration: 0.3 }, tBack + 0.12);
  tl.fromTo(h1, { autoAlpha: 0, y: 262 + 26, scale: 0.85 }, { autoAlpha: 1, y: 262, scale: 1, duration: 0.3, ease: 'back.out(1.6)', immediateRender: false }, Math.min(tBack + 0.15, END - 0.32));
  ctx.sfx('whoosh', tBack, { gain: 0.5 });
}
