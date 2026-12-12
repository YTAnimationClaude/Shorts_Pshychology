// Sonic chips: the sound of your own crunch changes how crisp and fresh a chip tastes. Format "experiment".
// Storyboard (stage x 70–1010, y 290–1200; captions ~1310):
//  1 hook         frame 0: headline "YOUR BRAIN CAN MAKE THE SAME CHIP TASTE FRESHER", one big golden chip with sound
//                 arcs either side, Lobe small at the lower right looking at it. Sparkle on "fresher".
//  2 lab/same     the big chip shrinks into the volunteer's hand inside a booth panel (a paper pawn); kicker "SOUND BOOTH";
//                 crunch + crumbs on "bit"; a row of five identical chips pops in above the booth on "identical".
//  3 mic/phones   the microphone pops in, sound arcs from mouth to mic on "crunch"; a cyan wire draws to a mixer and on
//                 to the headphones; a yellow pulse runs the wire on "came"; the headphones ring on "headphones".
//  4 twist        a cyan researcher and the mixer (VOL, HIGHS sliders); a big waveform appears above the booth.
//  5 loud/crack/  each mode: sliders move, the waveform changes (tall / spiky yellow / small grey), a crunch (bright or
//    muff         muffled) runs the wire to the headphones.
//  6 rate/result  booth out; "HOW CRISP? HOW FRESH?" over two rating scales with chip markers in the middle (captions off);
//    num/dull     markers slide right and glow on the louder, brighter crunch; "+15%" counts up (captions off);
//                 then markers slide left and the chips go pale on "muffled ... stale".
//  7 why/mech     Lobe grows to the centre; tongue icon on "mouth"; tooth, tongue, ear icons with arrows into Lobe on
//                 "touch, taste, sound"; "CRISP!" pops over Lobe on "verdict".
//  8 line         headline "PART OF EVERY CRUNCH YOU TASTE, YOU HEAR" (captions off), the ear pulses.
//  9 loop         "Turn up the crunch, and": everything clears, the big chip, its arcs, Lobe and headline 1 return: frame 0.
import { background, headline, label, kicker, fx, canvas, arrow, Lobe, place, C, svg, clamp, ease, lerp, rng as mkRng } from '/engine/js/kit.js';

export const tail = 0.3;
export const thumbAt = 0;
export const thumb = { line: 'SAME CHIP.\n*FRESHER*?' };
export const captionPos = { y: 1310, yQuiet: 1290 };

const FRESH = { body: '#F4B942', ridge: '#D9922B', hi: '#FFE08A', spot: '#C9782A' };
const STALE = { body: '#9C977E', ridge: '#7F7A63', hi: '#B9B296', spot: '#6E6A55' };
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; };

// A flat potato chip: rippled oval, ridges, a few toasted spots. viewBox centred on 0,0; w = rendered width.
function chipSVG(parent, { x, y, w }) {
  const s = svg('svg', { width: w, height: w * 0.8, viewBox: '-150 -120 300 240' });
  s.style.overflow = 'visible';
  const pts = [];
  for (let i = 0; i < 90; i++) {
    const a = (i / 90) * Math.PI * 2;
    const r = 1 + 0.035 * Math.sin(7 * a) + 0.022 * Math.sin(13 * a + 1);
    pts.push(`${(140 * r * Math.cos(a)).toFixed(1)} ${(100 * r * Math.sin(a) + 8 * Math.sin(2 * a)).toFixed(1)}`);
  }
  const shadow = svg('ellipse', { cx: 6, cy: 112, rx: 120, ry: 12, fill: 'rgba(3,5,16,.45)' });
  const body = svg('path', { d: `M${pts.join(' L')} Z`, fill: FRESH.body });
  const hi = svg('path', { d: 'M-98 -46 C-70 -82 -10 -96 52 -84', fill: 'none', stroke: FRESH.hi, 'stroke-width': 14, 'stroke-linecap': 'round' });
  const ridges = svg('g', { fill: 'none', stroke: FRESH.ridge, 'stroke-width': 7, 'stroke-linecap': 'round' }, [
    svg('path', { d: 'M-112 -6 C-70 -30 -30 18 12 -6 S 90 -30 118 -8' }),
    svg('path', { d: 'M-100 34 C-60 10 -20 58 22 34 S 92 12 112 30' }),
    svg('path', { d: 'M-70 70 C-40 52 -6 86 30 68 S 70 52 84 62' }),
  ]);
  const spots = svg('g', { fill: FRESH.spot }, [
    svg('circle', { cx: -60, cy: 12, r: 7 }), svg('circle', { cx: 48, cy: -40, r: 6 }), svg('circle', { cx: 70, cy: 46, r: 8 }),
    svg('circle', { cx: -20, cy: 52, r: 5 }), svg('circle', { cx: 4, cy: -58, r: 4 }),
  ]);
  const salt = svg('g', { fill: '#FFF6DC', opacity: 0.85 }, [[-90, -20], [-36, -34], [30, 8], [92, -16], [-8, 92 - 70], [60, 80 - 6], [-74, 52]].map(([a, b]) => svg('rect', { x: a, y: b, width: 7, height: 7, rx: 2 })));
  [shadow, body, ridges, hi, spots, salt].forEach((n) => s.appendChild(n));
  parent.appendChild(s); place(s, x, y);
  s.setStale = (k) => {
    body.setAttribute('fill', mix(FRESH.body, STALE.body, k));
    hi.setAttribute('stroke', mix(FRESH.hi, STALE.hi, k));
    ridges.setAttribute('stroke', mix(FRESH.ridge, STALE.ridge, k));
    spots.setAttribute('fill', mix(FRESH.spot, STALE.spot, k));
    salt.setAttribute('opacity', (0.85 * (1 - k)).toFixed(2));
  };
  return s;
}

// ")))" sound arcs at (x, y) facing dir (+1 right, -1 left); returns the three paths.
function soundArcs(root, x, y, dir, { color = C.cyan, scale = 1, width = 9 } = {}) {
  return [0, 1, 2].map((i) => {
    const r = (34 + i * 30) * scale, a = 0.75;
    const x1 = x + dir * r * Math.cos(a), y1 = y - r * Math.sin(a), y2 = y + r * Math.sin(a);
    const p = svg('path', { d: `M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 ${dir > 0 ? 1 : 0} ${x1.toFixed(1)} ${y2.toFixed(1)}`, fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linecap': 'round' });
    root.appendChild(p); return p;
  });
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.sun });
  const back = canvas(ctx.layer('back', 5));
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));
  const R = mkRng(7);

  // crumbs that burst from a point at time `at` (per-frame, deterministic)
  const bursts = [];
  const crumbLayer = svg('g', {}); over.appendChild(crumbLayer);
  const crumbs = (x, y, at, { n = 9, spread = 1 } = {}) => {
    const list = [];
    for (let i = 0; i < n; i++) {
      const a = -Math.PI * (0.1 + 0.8 * R()) - (R() < 0.3 ? Math.PI * 0.5 : 0), v = (90 + 130 * R()) * spread, sz = 7 + 9 * R();
      const p = svg('polygon', { points: `0 ${-sz} ${sz * 0.9} ${sz * 0.4} ${-sz * 0.7} ${sz * 0.6}`, fill: i % 3 ? FRESH.body : FRESH.hi, opacity: 0 });
      crumbLayer.appendChild(p); list.push({ p, a, v, rot: 360 * R() });
    }
    bursts.push({ x, y, at, list });
  };
  const SPARK = [];
  const tCrumb = (t) => {
    for (const b of bursts) {
      const u = (t - b.at) / 0.7;
      for (const c of b.list) {
        if (u < 0 || u > 1) { c.p.setAttribute('opacity', 0); continue; }
        const px = b.x + Math.cos(c.a) * c.v * u, py = b.y + Math.sin(c.a) * c.v * u + 260 * u * u;
        c.p.setAttribute('transform', `translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${(c.rot + 300 * u).toFixed(1)})`);
        c.p.setAttribute('opacity', (1 - u * u).toFixed(2));
      }
    }
  };

  // ---------------------------------------------------------- 1 hook (frame 0)
  const CX = 540, CY = 820, CW = 620;
  const chip = chipSVG(L, { x: CX, y: CY, w: CW });
  const h1 = headline(L, 'YOUR BRAIN CAN MAKE THE\nSAME CHIP TASTE *FRESHER*', { y: 410, size: 84, width: 960 });
  const arcsG = svg('g', {}); over.appendChild(arcsG);
  const arcL = soundArcs(arcsG, 205, CY, -1, { color: C.sun, scale: 0.9 });
  const arcR = soundArcs(arcsG, 875, CY, 1, { color: C.sun, scale: 0.9 });
  const lobe = Lobe(L, { x: 890, y: 1110, size: 170 });
  lobe.idle(ctx);
  lobe.look(-0.8, -0.7);
  if (ctx.mode === 'thumb') lobe.style.visibility = 'hidden';   // the thumbnail adds its own Lobe
  const tH = cue('hook:fresher');
  fx.pulse(tl, chip, tH - 0.05, { scale: 1.08, dur: 0.4 });
  const sparkRings = [[300, 700], [770, 690], [690, 960]].map(([x, y]) => svg('circle', { cx: x, cy: y, r: 10, fill: 'none', stroke: C.sun, 'stroke-width': 6, opacity: 0 }));
  sparkRings.forEach((c) => over.appendChild(c));
  sparkRings.forEach((c, i) => tl.fromTo(c, { attr: { r: 10 }, opacity: 0.95 }, { attr: { r: 52 }, opacity: 0, duration: 0.5, ease: 'power2.out', immediateRender: false }, tH + i * 0.1));
  ctx.sfx('shimmer', tH - 0.05, { gain: 0.6 });
  lobe.blink(tl, tH + 0.4);

  // ---------------------------------------------------------- 2 the booth
  const tLab = cue('lab');
  const PX = 300, PY = 900;                     // volunteer (pawn centre)
  const HX = PX, HY = 831;                      // head centre
  const MX = 470, MY = 850;                     // mic head
  const HAND = [392, 882];                      // the chip in the hand
  const booth = svg('rect', { x: 90, y: 560, width: 900, height: 600, rx: 44, fill: C.ink3, stroke: C.line, 'stroke-width': 4 });
  back.appendChild(booth);
  const kLab = label(L, 'SOUND BOOTH', { y: 400, size: 56, color: C.cyan, cls: 't-display' });
  const person = svg('g', { transform: `translate(${PX - 150} ${PY - 150}) scale(3)` }, [
    svg('path', { d: 'M12 98 C12 66 28 50 50 50 C72 50 88 66 88 98 Z', fill: C.paper }),
    svg('circle', { cx: 50, cy: 27, r: 19, fill: C.paper }),
  ]);
  const personG = svg('g', {}, [person]); over.appendChild(personG);
  const phones = svg('g', {}, [
    svg('path', { d: `M${HX - 70} ${HY + 6} A70 70 0 0 1 ${HX + 70} ${HY + 6}`, fill: 'none', stroke: C.cyan, 'stroke-width': 14, 'stroke-linecap': 'round' }),
    svg('rect', { x: HX - 86, y: HY - 20, width: 30, height: 58, rx: 13, fill: C.cyan }),
    svg('rect', { x: HX + 56, y: HY - 20, width: 30, height: 58, rx: 13, fill: C.cyan }),
  ]);
  over.appendChild(phones);
  const mic = svg('g', {}, [
    svg('line', { x1: MX, y1: MY + 20, x2: MX, y2: 1084, stroke: C.line, 'stroke-width': 10, 'stroke-linecap': 'round' }),
    svg('ellipse', { cx: MX, cy: 1088, rx: 46, ry: 10, fill: C.line }),
    svg('rect', { x: MX - 24, y: MY - 34, width: 48, height: 68, rx: 24, fill: C.mute }),
    svg('path', { d: `M${MX - 18} ${MY - 12} H${MX + 18} M${MX - 18} ${MY + 2} H${MX + 18} M${MX - 18} ${MY + 16} H${MX + 18}`, stroke: C.ink3, 'stroke-width': 4 }),
  ]);
  over.appendChild(mic);
  // the researchers' mixer
  const BX = 800, BY = 930;
  const mixer = svg('g', {}, [
    svg('rect', { x: BX - 125, y: BY - 140, width: 250, height: 280, rx: 26, fill: C.ink2, stroke: C.cyan, 'stroke-width': 5 }),
    svg('line', { x1: BX - 45, y1: BY - 100, x2: BX - 45, y2: BY + 70, stroke: C.line, 'stroke-width': 12, 'stroke-linecap': 'round' }),
    svg('line', { x1: BX + 45, y1: BY - 100, x2: BX + 45, y2: BY + 70, stroke: C.line, 'stroke-width': 12, 'stroke-linecap': 'round' }),
  ]);
  const knobV = svg('circle', { cx: BX - 45, cy: BY - 15, r: 21, fill: C.paper });
  const knobH = svg('circle', { cx: BX + 45, cy: BY - 15, r: 21, fill: C.sun });
  mixer.appendChild(knobV); mixer.appendChild(knobH);
  over.appendChild(mixer);
  const lVol = label(L, 'VOL', { x: BX - 45, y: BY + 108, size: 30, color: C.cyan, cls: 't-display' });
  const lHi = label(L, 'HIGHS', { x: BX + 45, y: BY + 108, size: 30, color: C.cyan, cls: 't-display' });
  const researcher = svg('g', { transform: `translate(${BX - 80} ${690 - 80}) scale(1.6)` }, [
    svg('path', { d: 'M12 98 C12 66 28 50 50 50 C72 50 88 66 88 98 Z', fill: C.cyan }),
    svg('circle', { cx: 50, cy: 27, r: 19, fill: C.cyan }),
  ]);
  const resG = svg('g', {}, [researcher]); over.appendChild(resG);
  // wires: mic -> mixer, mixer -> headphones
  const w1 = svg('path', { d: `M${MX} 1096 V1116 H${BX} V${BY + 140}`, fill: 'none', stroke: C.cyan, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const w2 = svg('path', { d: `M${BX - 125} ${BY - 70} C${BX - 220} ${BY - 70} 560 ${HY - 130} 420 ${HY - 130} H${HX} V${HY - 64}`, fill: 'none', stroke: C.cyan, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  back.appendChild(w1); back.appendChild(w2);
  const pulseDot = svg('circle', { cx: 0, cy: 0, r: 14, fill: C.sun, opacity: 0 }); over.appendChild(pulseDot);
  const mouthArcs = soundArcs(over, HX + 66, HY + 20, 1, { color: C.sun, scale: 0.5, width: 6 });
  const mouthG = svg('g', {}, mouthArcs); over.appendChild(mouthG);
  const row = [];
  for (let i = 0; i < 5; i++) row.push(chipSVG(L, { x: 180 + i * 180, y: 470, w: 130 }));
  for (const n of [booth, kLab, personG, phones, mic, mixer, lVol, lHi, resG, w1, w2, ...row]) gsap.set(n, { autoAlpha: 0 });
  gsap.set(mouthG, { opacity: 0 });

  // chip shrinks into the volunteer's hand
  fx.out(tl, h1, tLab - 0.2);
  for (const p of [...arcL, ...arcR]) tl.to(p, { opacity: 0, duration: 0.2 }, tLab - 0.2);
  fx.out(tl, lobe, tLab - 0.2);
  tl.to(chip, { x: HAND[0], y: HAND[1], scale: 0.15, duration: 0.55, ease: ctx.EASE.move }, tLab - 0.15);
  ctx.sfx('whoosh', tLab - 0.15, { gain: 0.6 });
  fx.fadeIn(tl, booth, tLab - 0.05, 0.3);
  fx.in(tl, kLab, tLab + 0.05);
  tl.fromTo(personG, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.38, ease: ctx.EASE.in, immediateRender: false }, cue('lab:volunteers') - 0.1);
  ctx.sfx('pop', cue('lab:volunteers') - 0.1, { gain: 0.5 });
  const tBit = cue('lab:bit');
  crumbs(HAND[0] + 10, HAND[1] - 10, tBit, { n: 8, spread: 0.7 });
  ctx.sfx('crunch', tBit, { gain: 0.9 });
  tl.to(chip, { rotation: -8, duration: 0.08, yoyo: true, repeat: 1 }, tBit);
  // identical chips
  const tSame = cue('same:identical') - 0.15;
  fx.out(tl, kLab, tSame - 0.1);
  row.forEach((c, i) => fx.in(tl, c, tSame + i * 0.07, { from: 0.5 }));
  ctx.sfx('pop', tSame, { gain: 0.45 }); ctx.sfx('pop', tSame + 0.21, { gain: 0.45, pitch: 2 });

  // ---------------------------------------------------------- 3 mic and headphones
  const tMic = cue('mic');
  row.forEach((c, i) => fx.out(tl, c, tMic - 0.05 + i * 0.03));
  const tCr = cue('mic:crunch');
  crumbs(HAND[0] + 10, HAND[1] - 10, tCr - 0.05, { n: 7, spread: 0.6 });
  ctx.sfx('crunch', tCr - 0.05, { gain: 0.9, pitch: 2 });
  tl.to(mouthG, { opacity: 1, duration: 0.12 }, tCr - 0.05).to(mouthG, { opacity: 0, duration: 0.3 }, tCr + 0.6);
  tl.fromTo(mic, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: ctx.EASE.in, immediateRender: false }, cue('mic:microphone') - 0.15);
  ctx.sfx('pop', cue('mic:microphone') - 0.15, { gain: 0.5, pitch: -2 });
  gsap.set(w1, { autoAlpha: 1 }); fx.draw(tl, w1, cue('mic:microphone') + 0.15, 0.5);
  gsap.set(w2, { autoAlpha: 1 }); fx.draw(tl, w2, cue('phones') + 0.05, 0.55);
  const tPh = cue('phones:headphones') - 0.1;
  fx.in(tl, phones, tPh, { from: 0.6, y: 0 });
  ctx.sfx('pop', tPh, { gain: 0.5, pitch: 3 });
  const phRings = [[HX - 71, HY + 9], [HX + 71, HY + 9]].map(([x, y]) => svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 6, opacity: 0 }));
  phRings.forEach((c) => over.appendChild(c));
  const ringPh = (at) => phRings.forEach((c) => tl.fromTo(c, { attr: { r: 22 }, opacity: 0.95 }, { attr: { r: 70 }, opacity: 0, duration: 0.5, ease: 'power2.out', immediateRender: false }, at));
  // the pulse running the wire: [start time]
  const runs = [cue('phones:came') - 0.1];
  ringPh(cue('phones:came') + 0.7);

  // ---------------------------------------------------------- 4 twist: the researchers' mixer
  const tTw = cue('twist');
  tl.fromTo(resG, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.38, ease: ctx.EASE.in, immediateRender: false }, cue('twist:researchers') - 0.1);
  ctx.sfx('pop', cue('twist:researchers') - 0.1, { gain: 0.5 });
  fx.fadeIn(tl, mixer, cue('twist:secretly') - 0.1, 0.25);
  fx.in(tl, lVol, cue('twist:secretly')); fx.in(tl, lHi, cue('twist:secretly') + 0.07);
  ctx.sfx('swish', cue('twist:secretly') - 0.1, { gain: 0.45 });
  lobe.lookTo(tl, tTw, 0, 0, 0.01);

  // the big waveform above the booth
  const NB = 41, WX0 = 130, WSTEP = 20.5, WY = 440;
  const wave = svg('g', { opacity: 0 }); over.appendChild(wave);
  const barsW = [], nz = [];
  for (let i = 0; i < NB; i++) {
    const b = svg('rect', { x: WX0 + i * WSTEP - 6, y: WY - 10, width: 12, height: 20, rx: 6, fill: C.paper });
    wave.appendChild(b); barsW.push(b); nz.push(R());
  }
  const tWave = cue('twist:sound') - 0.1;
  tl.to(wave, { opacity: 1, duration: 0.3 }, tWave);
  const tLoud = cue('loud:louder') - 0.12, tCrack = cue('crack:crackly') - 0.12, tMuff = cue('muff:muffled') - 0.12, tRate = cue('rate');
  // modes: [time, amp, spike, colour, vol, highs]
  const modes = [[tWave, 0.45, 0.2, C.paper, 0.5, 0.5], [tLoud, 0.95, 0.25, C.paper, 0.95, 0.5], [tCrack, 0.6, 1.0, C.sun, 0.5, 0.95], [tMuff, 0.2, 0.0, C.mute, 0.12, 0.08]];
  const modeAt = (t) => {
    let a = modes[0];
    let k = 1, prev = modes[0];
    for (let i = 1; i < modes.length; i++) if (t >= modes[i][0]) { prev = modes[i - 1]; a = modes[i]; }
    k = a === modes[0] ? 1 : ease.outCubic(clamp((t - a[0]) / 0.3));
    return { amp: lerp(prev[1], a[1], k), spike: lerp(prev[2], a[2], k), color: a[3], vol: lerp(prev[4], a[4], k), hi: lerp(prev[5], a[5], k) };
  };
  for (const [tm, g, p] of [[tLoud, 1.15, 0], [tCrack, 0.95, 9], [tMuff, 0.55, -14]]) {
    ctx.sfx('crunch', tm, { gain: g, pitch: p });
    crumbs(HAND[0] + 10, HAND[1] - 10, tm, { n: p < 0 ? 4 : 8, spread: p < 0 ? 0.4 : 0.8 });
    runs.push(tm + 0.05);
    ringPh(tm + 0.75);
  }
  ctx.sfx('pop', tLoud + 0.05, { gain: 0.3, pitch: 5 });
  // knock the waveform out at "rate"
  tl.to(wave, { opacity: 0, duration: 0.2 }, tRate - 0.2);

  // ---------------------------------------------------------- 6 rating scales
  const boothSet = [booth, personG, phones, mic, mixer, lVol, lHi, resG, w1, w2, chip];
  for (const n of boothSet) fx.fadeOut(tl, n, tRate - 0.2, 0.2);
  ctx.sfx('whoosh', tRate - 0.2, { gain: 0.6 });
  const h2 = headline(L, 'HOW *CRISP*?\nHOW *FRESH*?', { y: 400, size: 100 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tRate - 0.05, { stagger: 0.09 });
  const S1 = 690, S2 = 900, SX0 = 190, SX1 = 890, MID = 540;
  const scales = svg('g', {}, [S1, S2].flatMap((y) => [
    svg('line', { x1: SX0, y1: y, x2: SX1, y2: y, stroke: C.line, 'stroke-width': 16, 'stroke-linecap': 'round' }),
    ...[0, 1, 2, 3, 4].map((i) => svg('line', { x1: SX0 + i * 175, y1: y - 22, x2: SX0 + i * 175, y2: y + 22, stroke: C.line, 'stroke-width': 6, 'stroke-linecap': 'round' })),
  ]));
  back.appendChild(scales);
  const lCr = label(L, 'CRISP', { x: 120 + 70, y: S1 - 78, size: 52, color: C.cyan, cls: 't-display', align: 'left' });
  const lFr = label(L, 'FRESH', { x: 120 + 70, y: S2 - 78, size: 52, color: C.cyan, cls: 't-display', align: 'left' });
  gsap.set(lCr, { xPercent: 0 }); gsap.set(lFr, { xPercent: 0 });
  const m1 = chipSVG(L, { x: MID, y: S1, w: 120 }), m2 = chipSVG(L, { x: MID, y: S2, w: 120 });
  for (const n of [scales, lCr, lFr, m1, m2]) gsap.set(n, { autoAlpha: 0 });
  fx.fadeIn(tl, scales, tRate + 0.1, 0.25);
  fx.in(tl, lCr, cue('rate:crisp') - 0.1); fx.in(tl, m1, cue('rate:crisp'));
  fx.in(tl, lFr, cue('rate:fresh') - 0.1); fx.in(tl, m2, cue('rate:fresh'));
  ctx.sfx('pop', cue('rate:crisp'), { gain: 0.45 }); ctx.sfx('pop', cue('rate:fresh'), { gain: 0.45, pitch: 2 });

  const tRes = cue('result');
  fx.out(tl, h2, tRes - 0.15);
  const tUp = cue('result:brighter') - 0.1;
  tl.to(m1, { x: 820, duration: 0.6, ease: 'back.out(1.4)' }, tUp);
  tl.to(m2, { x: 790, duration: 0.6, ease: 'back.out(1.4)' }, tUp + 0.15);
  ctx.sfx('crunch', tUp - 0.05, { gain: 0.7, pitch: 6 });
  ctx.sfx('rise', cue('result:crisper') - 1.2, { gain: 0.3 });
  const upRings = [[820, S1], [790, S2]].map(([x, y]) => svg('circle', { cx: x, cy: y, r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 7, opacity: 0 }));
  upRings.forEach((c) => over.appendChild(c));
  fx.rings(tl, [upRings[0]], cue('result:crisper') - 0.05);
  fx.rings(tl, [upRings[1]], cue('result:fresher') - 0.05);
  ctx.sfx('ding', cue('result:fresher') - 0.05, { gain: 0.45 });
  // +15%
  const num = cue('num');
  const big = label(L, '+15%', { x: 540, y: 1075, size: 190, color: C.sun, cls: 't-display' });
  const bigL = label(L, 'CRISPER', { x: 540, y: 1185, size: 48, color: C.paper, cls: 't-display' });
  gsap.set([big, bigL], { autoAlpha: 0 });
  const cnt = { v: 0 };
  fx.in(tl, big, cue('num:15') - 0.25);
  tl.fromTo(cnt, { v: 0 }, { v: 15, immediateRender: false, duration: 0.7, ease: 'power2.out', onUpdate: () => { big.textContent = `+${Math.round(cnt.v)}%`; } }, cue('num:15') - 0.25);
  fx.in(tl, bigL, cue('num:crisper') - 0.1);
  ctx.sfx('thud', cue('num:15') - 0.05, { gain: 0.7 });
  // muffled -> stale
  const tDull = cue('dull');
  fx.out(tl, big, tDull - 0.15); fx.out(tl, bigL, tDull - 0.15);
  tl.to(m1, { x: 300, duration: 0.6, ease: 'power3.inOut' }, tDull - 0.05);
  tl.to(m2, { x: 270, duration: 0.6, ease: 'power3.inOut' }, tDull + 0.1);
  ctx.sfx('crunch', tDull - 0.05, { gain: 0.5, pitch: -14 });
  const stale = { k: 0 };
  tl.to(stale, { k: 1, duration: 0.6, ease: 'power2.out', onUpdate: () => { m1.setStale(stale.k); m2.setStale(stale.k); } }, cue('dull:stale') - 0.25);
  tl.to([m1, m2], { scaleY: 0.82, duration: 0.4, ease: 'power2.out' }, cue('dull:stale') - 0.2);
  ctx.sfx('drop', cue('dull:stale') - 0.1, { gain: 0.55 });

  // ---------------------------------------------------------- 7 why: Lobe blends the senses
  const tWhy = cue('why');
  for (const n of [scales, lCr, lFr, m1, m2]) fx.out(tl, n, tWhy - 0.2);
  ctx.sfx('swish', tWhy - 0.2, { gain: 0.5 });
  const LX = 540, LY = 700;
  tl.set(lobe, { x: LX, y: LY + 30, scale: 1.75 }, tWhy - 0.05);
  tl.fromTo(lobe, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, immediateRender: false }, tWhy);
  tl.to(lobe, { y: LY, duration: 0.4, ease: 'back.out(1.6)' }, tWhy);
  lobe.lookTo(tl, tWhy + 0.05, 0, 0.6, 0.2);
  const icons = svg('g', {}); over.appendChild(icons);
  const IY = 1040;
  const tooth = svg('g', {}, [svg('g', { transform: `translate(240 ${IY}) scale(1.25)` }, [
    svg('path', { d: 'M-40 -36 C-40 -60 -12 -60 0 -48 C12 -60 40 -60 40 -36 C40 -6 30 14 26 40 C22 62 8 62 5 32 C3 18 -3 18 -5 32 C-8 62 -22 62 -26 40 C-30 14 -40 -6 -40 -36 Z', fill: C.paper }),
  ])]);
  const tongue = svg('g', {}, [svg('g', { transform: `translate(540 ${IY}) scale(1.25)` }, [
    svg('path', { d: 'M-50 -40 H50 V0 C50 40 22 58 0 58 C-22 58 -50 40 -50 0 Z', fill: '#FF8A78' }),
    svg('path', { d: 'M0 -30 V24', stroke: '#D93F3A', 'stroke-width': 7, 'stroke-linecap': 'round' }),
  ])]);
  const ear = svg('g', {}, [svg('g', { transform: `translate(830 ${IY}) scale(1.25)` }, [
    svg('path', { d: 'M-30 20 C-40 -10 -36 -52 2 -56 C36 -58 46 -26 34 -4 C24 14 6 14 8 34 C10 52 -16 58 -26 40', fill: 'none', stroke: C.paper, 'stroke-width': 16, 'stroke-linecap': 'round' }),
    svg('path', { d: 'M-6 -10 C-6 -30 22 -30 18 -10', fill: 'none', stroke: C.paper, 'stroke-width': 9, 'stroke-linecap': 'round' }),
  ])]);
  const earArcs = soundArcs(icons, 892, IY, 1, { color: C.sun, scale: 0.45, width: 6 });
  const earArcG = svg('g', {}, earArcs); icons.appendChild(earArcG);
  [tooth, tongue, ear].forEach((n) => icons.appendChild(n));
  const lT = label(L, 'TOUCH', { x: 240, y: IY + 105, size: 38, color: C.cyan, cls: 't-display' });
  const lTa = label(L, 'TASTE', { x: 540, y: IY + 105, size: 38, color: C.cyan, cls: 't-display' });
  const lS = label(L, 'SOUND', { x: 830, y: IY + 105, size: 38, color: C.cyan, cls: 't-display' });
  const a1 = arrow(over, 270, 960, 420, 850, { color: C.cyan, width: 8, bend: -0.2 });
  const a2 = arrow(over, 540, 965, 540, 905, { color: C.cyan, width: 8, bend: 0 });
  const a3 = arrow(over, 810, 960, 660, 850, { color: C.cyan, width: 8, bend: 0.2 });
  for (const n of [tooth, tongue, ear, earArcG, lT, lTa, lS]) gsap.set(n, { autoAlpha: 0 });
  for (const a of [a1, a2, a3]) { gsap.set(a.head, { opacity: 0 }); a.path.setAttribute('pathLength', 1); a.path.style.strokeDasharray = 1; gsap.set(a.path, { strokeDashoffset: 1 }); }
  const popSvg = (n, at) => tl.fromTo(n, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: ctx.EASE.in, immediateRender: false }, at);
  popSvg(tongue, cue('why:mouth') - 0.1);
  ctx.sfx('pop', cue('why:mouth') - 0.1, { gain: 0.5 });
  lobe.squint(tl, cue('why:alone') - 0.05, 0.5, 0.4);
  const tTouch = cue('mech:touch') - 0.1, tTaste = cue('mech:taste') - 0.1, tSound = cue('mech:sound') - 0.1;
  popSvg(tooth, tTouch); fx.in(tl, lT, tTouch); fx.draw(tl, a1.path, tTouch + 0.05, 0.3); tl.fromTo(a1.head, { opacity: 0 }, { opacity: 1, duration: 0.1, immediateRender: false }, tTouch + 0.3);
  fx.in(tl, lTa, tTaste); fx.draw(tl, a2.path, tTaste + 0.05, 0.25); tl.fromTo(a2.head, { opacity: 0 }, { opacity: 1, duration: 0.1, immediateRender: false }, tTaste + 0.25);
  popSvg(ear, tSound); popSvg(earArcG, tSound + 0.1); fx.in(tl, lS, tSound); fx.draw(tl, a3.path, tSound + 0.05, 0.3); tl.fromTo(a3.head, { opacity: 0 }, { opacity: 1, duration: 0.1, immediateRender: false }, tSound + 0.3);
  ctx.sfx('pop', tTouch, { gain: 0.45 }); ctx.sfx('pop', tTaste, { gain: 0.45, pitch: 2 }); ctx.sfx('pop', tSound, { gain: 0.45, pitch: 4 });
  lobe.lookTo(tl, tTouch, -0.8, 0.7, 0.2); lobe.lookTo(tl, tTaste, 0, 0.9, 0.2); lobe.lookTo(tl, tSound, 0.8, 0.7, 0.2);
  const verdict = label(L, 'CRISP!', { x: 540, y: 470, size: 120, color: C.sun, cls: 't-display' });
  gsap.set(verdict, { autoAlpha: 0 });
  const tV = cue('mech:verdict') - 0.1;
  fx.in(tl, verdict, tV, { from: 0.4 });
  ctx.sfx('thud', tV, { gain: 0.8 });
  lobe.lookTo(tl, tV, 0, -0.9, 0.2);
  lobe.surprise(tl, tV, 0.5);

  // ---------------------------------------------------------- 8 the line
  const tLine = cue('line');
  fx.out(tl, verdict, tLine - 0.2);
  for (const n of [tooth, tongue, lT, lTa, a1, a2]) tl.to(n, { opacity: 0.25, duration: 0.3 }, tLine);
  const h3 = headline(L, 'PART OF EVERY *CRUNCH*\nYOU TASTE, YOU _HEAR_', { y: 410, size: 82, width: 960 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.words(tl, h3, tLine - 0.05, { stagger: 0.12 });
  const tHear = cue('line:hear') - 0.1;
  gsap.set(ear, { transformOrigin: '50% 50%' });
  fx.pulse(tl, ear, tHear, { scale: 1.2, dur: 0.4 });
  ctx.sfx('ding', tHear, { gain: 0.45 });
  lobe.lookTo(tl, tHear, 0.9, 0.7, 0.2);

  // ---------------------------------------------------------- 9 loop back to frame 0
  const tLoop = cue('loop');
  for (const n of [h3, lS, a3, ear, earArcG, tooth, tongue, lT, lTa, a1, a2]) fx.fadeOut(tl, n, tLoop - 0.15, 0.2);
  tl.to(lobe, { x: 890, y: 1110, scale: 1, duration: 0.55, ease: ctx.EASE.move }, tLoop - 0.1);
  lobe.lookTo(tl, tLoop + 0.3, -0.8, -0.7, 0.25);
  tl.set(chip, { x: CX, y: CY, scale: 0.6, rotation: 0 }, tLoop - 0.12);
  tl.to(chip, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'back.out(1.5)' }, tLoop - 0.1);
  ctx.sfx('whoosh', tLoop - 0.12, { gain: 0.45 });
  const tLc = cue('loop:crunch');
  crumbs(CX + 160, CY - 60, tLc - 0.05, { n: 10, spread: 1.2 });
  ctx.sfx('crunch', tLc - 0.05, { gain: 1.0, pitch: 4 });
  for (const p of [...arcL, ...arcR]) tl.to(p, { opacity: 1, duration: 0.25 }, tLc);
  tl.fromTo(h1, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, y: 410, duration: 0.3, immediateRender: false }, Math.min(tLc + 0.1, END - 0.35));

  // ---------------------------------------------------------- per-frame
  let LEN = null;
  const bob = (t) => 2.2 * Math.sin((2 * Math.PI * 3 * t) / END);
  ctx.onFrame((t) => {
    tCrumb(t);
    // the big chip's gentle bob (only while it is big)
    if (t < tLab - 0.15 || t > tLoop - 0.12) gsap.set(chip, { rotation: bob(t) });
    // frame-0 sound arcs breathe
    const br = 0.55 + 0.45 * Math.sin((2 * Math.PI * 4 * t) / END);
    [...arcL, ...arcR].forEach((p, i) => p.setAttribute('stroke-width', (7 + 3 * br * (i % 3 === 1 ? 1 : 0.7)).toFixed(2)));
    // wire pulse
    if (!LEN) LEN = [w1.getTotalLength(), w2.getTotalLength()];
    let shown = false;
    for (const ts of runs) {
      const u = (t - ts) / 0.75;
      if (u < 0 || u > 1) continue;
      const s = u * (LEN[0] + LEN[1]);
      const pt = s < LEN[0] ? w1.getPointAtLength(s) : w2.getPointAtLength(s - LEN[0]);
      pulseDot.setAttribute('cx', pt.x.toFixed(1)); pulseDot.setAttribute('cy', pt.y.toFixed(1));
      shown = true;
    }
    pulseDot.setAttribute('opacity', shown ? 1 : 0);
    // the waveform and the sliders
    if (t >= tWave - 0.1 && t <= tRate + 0.1) {
      const m = modeAt(t);
      for (let i = 0; i < NB; i++) {
        const u = (i - (NB - 1) / 2) / ((NB - 1) / 2);
        const env = Math.exp(-u * u * 2.2) * 0.85 + 0.15;
        const jag = m.spike * (i % 2 ? 1 : 0.35) * (0.4 + nz[i]);
        const shimmer = 0.85 + 0.15 * Math.sin(t * 11 + i * 1.7);
        const hgt = Math.max(12, 190 * m.amp * env * (1 + jag) * shimmer);
        barsW[i].setAttribute('height', hgt.toFixed(1));
        barsW[i].setAttribute('y', (WY - hgt / 2).toFixed(1));
        barsW[i].setAttribute('fill', m.color);
      }
      knobV.setAttribute('cy', (BY + 70 - 170 * m.vol).toFixed(1));
      knobH.setAttribute('cy', (BY + 70 - 170 * m.hi).toFixed(1));
    }
  });
}
