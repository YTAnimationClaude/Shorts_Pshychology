// Missing fundamental: the brain hears a low note that is not in the sound. Format "try-it".
// Storyboard (one line per phase):
//  hook         : frame 0 = hook headline + a dark aperture with a "tone ladder": ten wavy yellow rungs, the
//                 harmonics of one low note (lowest at the bottom, more waves = higher), a coral zone under the
//                 two lowest rungs: YOUR PHONE CAN'T PLAY.
//  sound/listen : headline out, speaker + SOUND ON; the full note plays twice (music off), every rung waves.
//  strip/stripped: counter 10 TONES; three notes, each with the lowest rung removed first (10 -> 9 -> 8 -> 7);
//                 a yellow pulse marks the LOW NOTE spot at the bottom on every note: the note you still hear.
//  gone         : headline IT'S NOT IN THE SOUND; the empty bottom spot becomes a dashed coral line.
//  proof/higher : the other rungs dim, rung 4 (the lowest left) alone plays as a pure tone; an arrow from the
//                 low spot up to it; WAY HIGHER.
//  name         : ladder out; IT HAS A NAME / THE MISSING FUNDAMENTAL (captions off).
//  stack/gap    : ladder back, full; cyan gap marks between rungs pop in; on "gap" one gap turns yellow and the
//                 same yellow gap appears between the floor and the low note: the gap IS the low note.
//  brain        : the low rung goes dashed again, the ladder slides right, Lobe looks at the gap and on "fills"
//                 the low rung lights up coral (the brain's own note).
//  cells        : a small ladder with no low note -> arrow -> a brain cell -> a spike train: FIRES ANYWAY.
//  bass         : a phone whose screen shows the ladder without its low rungs; on "bass" the coral low note appears.
//  line         : YOUR PHONE NEVER PLAYED THAT NOTE / YOUR BRAIN DID (captions off).
//  loop         : everything back to frame 0.
import { background, headline, label, kicker, fx, canvas, arrow, Lobe, place, C, el, svg, clamp, ease } from '/engine/js/kit.js';

export const tail = 0.5;
export const thumbAt = 0;
export const thumb = { line: "A NOTE YOUR PHONE\n*CAN'T* PLAY" };
export const captionPos = { y: 1300, yQuiet: 1290 };

const AP = { x: 90, y: 420, w: 900, h: 770 };            // aperture 420..1190
const RX0 = 250, RW = 560;                               // rungs from x 250 to 810
const RY = (i) => 1100 - (i - 1) * 72;                   // rung i (1..10): 1100 .. 452; the floor is at 1172
const TONE = 0.85;

export default function build(ctx) {
  const { tl, cue } = ctx;
  const END = ctx.dur + tail;
  background(ctx, { glowA: C.violet, glowB: C.cyan });
  const L = ctx.layer('main', 10);
  const over = canvas(ctx.layer('overlay', 20));

  // ---------------------------------------------------------- the tone schedule
  const tones = [];                                       // {t, lo, only}
  const tL = cue('listen');
  tones.push({ t: tL + 0.1, lo: 1 }, { t: tL + 1.2, lo: 1 });
  const tS = cue('stripped');
  const strip = [2, 3, 4].map((lo, j) => ({ t: tS + 0.1 + 1.1 * j, lo }));
  tones.push(...strip);
  for (const x of tones) ctx.sfx('harm', x.t, { pitch: x.lo, gain: 1.5 });
  const tProof = cue('proof.end') + 0.1;
  tones.push({ t: tProof, lo: 4, only: true });
  ctx.sfx('sine', tProof, { pitch: 0, gain: 1.5 });
  const env = (t, t0) => clamp((t - t0) / 0.05) * clamp((t0 + TONE - t) / 0.15);
  const sounding = (i, t) => { let e = 0; for (const x of tones) if (x.only ? i === x.lo : i >= x.lo) e = Math.max(e, env(t, x.t)); return e; };
  const phaseOf = (i, t) => { let p = 0; for (const x of tones) if (x.only ? i === x.lo : i >= x.lo) p += 3 * clamp((t - x.t) / TONE); return p * 2 * Math.PI; };

  // key times
  const tGone = cue('gone'), tName = cue('name'), tStack = cue('stack'), tGap = cue('gap'), tBrain = cue('brain');
  const tFill = cue('brain:fills') - 0.1, tCells = cue('cells'), tBass = cue('bass'), tLine = cue('line');
  const tBack = Math.min(cue('line.end') + 0.05, END - 0.55);
  const removedAt = { 1: strip[0].t - 0.12, 2: strip[1].t - 0.12, 3: strip[2].t - 0.12 };

  // ---------------------------------------------------------- phase 1: the tone ladder (frame 0)
  const box = el('div', 'abs', { left: '0px', top: '0px', width: '1080px', height: '1920px' });
  L.appendChild(box);
  const stim = svg('svg', { width: 1080, height: 1920, viewBox: '0 0 1080 1920' });
  stim.classList.add('abs'); stim.style.left = '0px'; stim.style.top = '0px';
  box.appendChild(stim);
  stim.appendChild(svg('rect', { x: AP.x, y: AP.y, width: AP.w, height: AP.h, rx: 44, fill: '#04060F' }));
  // the phone's dead zone under the two lowest rungs
  const zoneY = (RY(2) + RY(3)) / 2;
  const zone = svg('g', {}, [
    svg('rect', { x: AP.x + 4, y: zoneY, width: AP.w - 8, height: AP.y + AP.h - zoneY - 4, rx: 0, fill: 'rgba(255,90,78,.10)' }),
    svg('line', { x1: AP.x + 20, y1: zoneY, x2: AP.x + AP.w - 20, y2: zoneY, stroke: C.coral, 'stroke-width': 5, 'stroke-dasharray': '16 12' }),
  ]);
  stim.appendChild(zone);
  // the floor (zero), shown only for the gap explanation
  const floor = svg('line', { x1: RX0 - 10, y1: 1172, x2: RX0 + RW + 10, y2: 1172, stroke: C.mute, 'stroke-width': 4, 'stroke-dasharray': '4 10' });
  stim.appendChild(floor);
  const rungs = [];
  for (let i = 1; i <= 10; i++) {
    const p = svg('path', { d: '', fill: 'none', stroke: C.sun, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    stim.appendChild(p); rungs[i] = p;
  }
  stim.appendChild(svg('rect', { x: AP.x, y: AP.y, width: AP.w, height: AP.h, rx: 44, fill: 'none', stroke: C.line, 'stroke-width': 5 }));
  const zoneL = label(box, "YOUR PHONE\nCAN'T PLAY", { x: 900, y: 1095, size: 33, color: C.coral, cls: 't-display' });
  const lowL = label(box, 'LOW\nNOTE', { x: 168, y: RY(1), size: 34, color: C.cyan, cls: 't-display' });
  const highL = label(box, 'HIGH', { x: 168, y: RY(10), size: 34, color: C.mute, cls: 't-display' });
  const h1 = headline(L, "YOUR BRAIN *FAKES* A NOTE\nYOUR PHONE CAN'T PLAY", { y: 300, size: 66 });

  // rung state: present (1) / removed (0); colour; dim
  const present = (i, t) => {
    if (t >= tBack) return 1;
    if (i === 1 && t >= tBrain - 0.1) return t >= tFill ? 1 : 0;
    if (t >= tStack - 0.3) return 1;
    return removedAt[i] !== undefined && t >= removedAt[i] ? 0 : 1;
  };
  const tDim0 = cue('proof') - 0.1, tDim1 = tName - 0.2;
  ctx.onFrame((t) => {
    for (let i = 1; i <= 10; i++) {
      const on = present(i, t), s = sounding(i, t), ph = phaseOf(i, t);
      const amp = on ? 9 + 15 * s : 0, cyc = 1.5 * i, y0 = RY(i);
      let d = '';
      for (let k = 0; k <= 80; k++) {
        const x = RX0 + (RW * k) / 80;
        const y = y0 - amp * Math.sin(2 * Math.PI * cyc * (k / 80) + ph);
        d += (k ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
      }
      const r = rungs[i];
      r.setAttribute('d', d);
      const coral = i === 1 && t >= tFill && t < tBack;
      r.setAttribute('stroke', on ? (coral ? C.coral : C.sun) : (t >= tGone - 0.1 && i === 1 ? C.coral : C.mute));
      r.setAttribute('stroke-dasharray', on ? 'none' : '10 16');
      r.setAttribute('stroke-width', on ? 8 : 5);
      const dim = t >= tDim0 && t < tDim1 && on && i !== 4 ? 0.22 : 1;
      r.setAttribute('opacity', ((on ? 1 : (i === 1 && t >= tGone - 0.1 ? 0.95 : 0.35)) * dim).toFixed(3));
    }
  });

  // ---------------------------------------------------------- phase 2: sound on, the full note
  const spk = svg('g', { transform: 'translate(470 335)' }, [
    svg('path', { d: 'M-46 -16 H-26 L0 -40 V40 L-26 16 H-46 Z', fill: C.paper }),
    svg('path', { d: 'M16 -20 Q30 0 16 20', fill: 'none', stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round' }),
    svg('path', { d: 'M30 -36 Q56 0 30 36', fill: 'none', stroke: C.paper, 'stroke-width': 8, 'stroke-linecap': 'round' }),
  ]);
  over.appendChild(spk);
  const sOn = label(L, 'SOUND ON', { x: 640, y: 335, size: 58, color: C.cyan, cls: 't-display' });
  gsap.set([spk, sOn], { autoAlpha: 0 });
  fx.out(tl, h1, cue('sound') - 0.15);
  tl.to(spk, { autoAlpha: 1, duration: 0.2 }, cue('sound') - 0.1);
  fx.in(tl, sOn, cue('sound') - 0.05);
  ctx.sfx('pop', cue('sound') - 0.1, { gain: 0.6 });
  // a pulse on the low note's spot with every note
  const pulseAt = (at, color = C.sun) => {
    const r = svg('circle', { cx: 168, cy: RY(1), r: 40, fill: 'none', stroke: color, 'stroke-width': 7, opacity: 0 });
    over.appendChild(r);
    tl.fromTo(r, { attr: { r: 40 }, opacity: 0.9 }, { attr: { r: 105 }, opacity: 0, duration: 0.7, ease: 'power2.out', immediateRender: false }, at);
  };
  for (const x of tones) if (!x.only) pulseAt(x.t);
  fx.pulse(tl, lowL, tones[0].t);

  // ---------------------------------------------------------- phase 3: strip the lowest tones
  const tStrip = cue('strip');
  tl.to([spk, sOn], { autoAlpha: 0, duration: 0.22 }, tStrip - 0.15);
  const cnt = label(L, '10 TONES', { x: 540, y: 340, size: 72, color: C.sun, cls: 't-display' });
  gsap.set(cnt, { autoAlpha: 0 });
  fx.in(tl, cnt, tStrip - 0.05);
  ctx.onFrame((t) => {
    let n = 10; for (const k of [1, 2, 3]) if (t >= removedAt[k]) n--;
    cnt.textContent = n + ' TONES';
  });
  for (const k of [1, 2, 3]) ctx.sfx('swish', removedAt[k] - 0.18, { gain: 0.25 });
  tl.to(zone, { opacity: 0.35, duration: 0.3 }, removedAt[2] + 0.1);
  tl.to(zoneL, { autoAlpha: 0, duration: 0.25 }, tGone - 0.2);

  // ---------------------------------------------------------- phase 4: it's not in the sound
  fx.out(tl, cnt, tGone - 0.2);
  const h2 = headline(L, "IT'S *NOT* IN THE SOUND", { y: 335, size: 84 });
  gsap.set(h2, { autoAlpha: 0 });
  fx.words(tl, h2, tGone - 0.05, { stagger: 0.07 });
  ctx.sfx('thud', cue('gone:sound') - 0.05, { gain: 0.8 });
  tl.to(lowL, { color: C.coral, duration: 0.2 }, cue('gone:note') - 0.1);
  fx.pulse(tl, lowL, cue('gone:note') - 0.1);

  // proof: the lowest tone left, alone
  const tP = cue('proof');
  fx.out(tl, h2, tP - 0.15);
  const leftL = label(box, 'LOWEST\nLEFT', { x: 900, y: RY(4), size: 32, color: C.cyan, cls: 't-display' });
  gsap.set(leftL, { autoAlpha: 0 });
  fx.in(tl, leftL, cue('proof:lowest') - 0.1);
  ctx.sfx('pop', cue('proof:lowest') - 0.1, { gain: 0.5 });
  // higher: arrow from the low spot up to rung 4
  const tH = cue('higher');
  const upA = arrow(over, 168, RY(1) - 70, 168, RY(4) + 30, { color: C.sun, width: 9, bend: 0 });
  gsap.set(upA, { autoAlpha: 0 });
  tl.to(upA, { autoAlpha: 1, duration: 0.01 }, tH - 0.05);
  fx.draw(tl, upA.path, tH - 0.05, 0.35);
  ctx.sfx('rise', tH - 0.6, { gain: 0.25 });
  const h3 = headline(L, 'WAY *HIGHER*', { y: 335, size: 96 });
  gsap.set(h3, { autoAlpha: 0 });
  fx.in(tl, h3, cue('higher:higher') - 0.1);
  ctx.sfx('ding', cue('higher:higher') - 0.05, { gain: 0.5 });

  // ---------------------------------------------------------- phase 5: the name
  for (const n of [h3, leftL, upA]) fx.out(tl, n, tName - 0.2);
  tl.to(box, { autoAlpha: 0, duration: 0.25, ease: 'power2.in' }, tName - 0.2);
  ctx.sfx('whoosh', tName - 0.2, { gain: 0.6 });
  const k1 = kicker(L, 'IT HAS A NAME', { y: 600 });
  const h4 = headline(L, 'THE *MISSING*\n*FUNDAMENTAL*', { y: 800, size: 128 });
  gsap.set([k1, h4], { autoAlpha: 0 });
  fx.in(tl, k1, cue('name:called') - 0.1);
  fx.words(tl, h4, cue('name:missing') - 0.1, { stagger: 0.12 });
  ctx.sfx('thud', cue('name:fundamental') - 0.05, { gain: 0.7 });

  // ---------------------------------------------------------- phase 6: a stack of evenly spaced tones
  fx.out(tl, k1, tStack - 0.2); fx.out(tl, h4, tStack - 0.2);
  tl.set(zone, { opacity: 0 }, tStack - 0.3);
  tl.set([zoneL], { autoAlpha: 0 }, tStack - 0.3);
  tl.to(lowL, { color: C.cyan, duration: 0.01 }, tStack - 0.3);
  tl.to(box, { autoAlpha: 1, duration: 0.3 }, tStack - 0.1);
  ctx.sfx('pop', tStack - 0.1, { gain: 0.5 });
  const k2 = kicker(L, 'ONE NOTE = A STACK OF TONES', { y: 340 });
  gsap.set(k2, { autoAlpha: 0 });
  fx.in(tl, k2, tStack);
  // gap marks between rungs, at the right
  const gaps = [];
  const gapMark = (yTop, yBot, color) => {
    const g = svg('g', {}, [
      svg('line', { x1: 880, y1: yTop + 8, x2: 880, y2: yBot - 8, stroke: color, 'stroke-width': 6, 'stroke-linecap': 'round' }),
      svg('line', { x1: 862, y1: yTop + 8, x2: 898, y2: yTop + 8, stroke: color, 'stroke-width': 6, 'stroke-linecap': 'round' }),
      svg('line', { x1: 862, y1: yBot - 8, x2: 898, y2: yBot - 8, stroke: color, 'stroke-width': 6, 'stroke-linecap': 'round' }),
    ]);
    over.appendChild(g); return g;
  };
  for (let i = 1; i < 10; i++) gaps.push(gapMark(RY(i + 1), RY(i), C.cyan));
  gsap.set(gaps, { autoAlpha: 0 });
  const tEv = cue('stack:evenly') - 0.15;
  gaps.forEach((g, j) => tl.to(g, { autoAlpha: 1, duration: 0.15 }, tEv + 0.06 * (8 - j)));
  ctx.sfx('shimmer', tEv, { gain: 0.45 });
  // gap: one gap turns yellow, and the same gap sits between the floor and the low note
  tl.to(k2, { autoAlpha: 0, duration: 0.2 }, tGap - 0.2);
  const h5 = headline(L, 'THE GAP = THE *LOW* *NOTE*', { y: 340, size: 76 });
  gsap.set(h5, { autoAlpha: 0 });
  fx.words(tl, h5, cue('gap:gap') - 0.1, { stagger: 0.06 });
  const hiGap = gapMark(RY(6), RY(5), C.sun);
  const loGap = gapMark(RY(1), 1172, C.sun);
  gsap.set([hiGap, loGap, floor], { autoAlpha: 0 });
  tl.to(hiGap, { autoAlpha: 1, duration: 0.15 }, cue('gap:gap') - 0.1);
  tl.to(gaps, { autoAlpha: 0.35, duration: 0.2 }, cue('gap:gap') - 0.1);
  tl.to(floor, { autoAlpha: 1, duration: 0.2 }, cue('gap:low') - 0.35);
  tl.fromTo(loGap, { autoAlpha: 0, y: -(RY(5) - RY(1)) }, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power3.inOut', immediateRender: false }, cue('gap:low') - 0.3);
  ctx.sfx('ding', cue('gap:note') - 0.05, { gain: 0.5 });

  // ---------------------------------------------------------- phase 7: your brain fills it in
  for (const n of [h5, hiGap, loGap, floor, ...gaps]) tl.to(n, { autoAlpha: 0, duration: 0.2 }, tBrain - 0.2);
  tl.to(lowL, { autoAlpha: 0, duration: 0.2 }, tBrain - 0.2);
  gsap.set(box, { transformOrigin: '1000px 805px' });
  tl.to(box, { scale: 0.8, duration: 0.45, ease: 'power3.inOut' }, tBrain - 0.15);
  ctx.sfx('whoosh', tBrain - 0.2, { gain: 0.5 });
  const lobe = Lobe(L, { x: 160, y: 1030, size: 190 });
  lobe.idle(ctx);
  gsap.set(lobe, { autoAlpha: 0 });
  fx.in(tl, lobe, tBrain + 0.15, { from: 0.4 });
  ctx.sfx('pop', tBrain + 0.15, { gain: 0.5, pitch: 3 });
  lobe.look(0.4, -0.8);
  lobe.lookTo(tl, cue('brain:gaps') - 0.1, 0.95, 0.1, 0.25);
  lobe.surprise(tl, tFill, 0.5);
  ctx.sfx('ding', tFill, { gain: 0.55, pitch: -5 });
  const fillRing = svg('circle', { cx: 632, cy: 1041, r: 60, fill: 'none', stroke: C.coral, 'stroke-width': 8, opacity: 0 });
  over.appendChild(fillRing);
  tl.fromTo(fillRing, { attr: { r: 60 }, opacity: 0.9 }, { attr: { r: 330 }, opacity: 0, duration: 0.8, ease: 'power2.out', immediateRender: false }, tFill);

  // ---------------------------------------------------------- phase 8: brain cells fire anyway
  tl.to([box, lobe], { autoAlpha: 0, duration: 0.25, ease: 'power2.in' }, tCells - 0.2);
  ctx.sfx('whoosh', tCells - 0.2, { gain: 0.5 });
  const cellsG = svg('g'); over.appendChild(cellsG);
  const mini = (g, x0, y0, w, gap, ghostColor) => {    // a small ladder: rungs 4..10 lit, rung 1 dashed
    const parts = [];
    for (let i = 1; i <= 10; i++) {
      if (i > 1 && i < 4) continue;
      const y = y0 - (i - 1) * gap;
      if (i === 1) { parts.push(svg('line', { x1: x0, y1: y, x2: x0 + w, y2: y, stroke: ghostColor, 'stroke-width': 5, 'stroke-dasharray': '8 10' })); continue; }
      let d = ''; for (let k = 0; k <= 40; k++) d += (k ? 'L' : 'M') + (x0 + w * k / 40).toFixed(1) + ' ' + (y - 6 * Math.sin(2 * Math.PI * 1.5 * i * k / 40)).toFixed(1);
      parts.push(svg('path', { d, fill: 'none', stroke: C.sun, 'stroke-width': 6, 'stroke-linecap': 'round' }));
    }
    const m = svg('g', {}, parts); g.appendChild(m); return m;
  };
  cellsG.appendChild(svg('rect', { x: 100, y: 470, width: 300, height: 560, rx: 36, fill: C.ink3 }));
  mini(cellsG, 140, 960, 220, 50, C.coral);
  const cellA = arrow(over, 420, 750, 520, 750, { color: C.paper, width: 8, bend: 0 });
  // the brain cell: a coral body with branches, an axon to the right
  const cell = svg('g', {}, [
    svg('path', { d: 'M600 750 L548 690 M600 750 L540 800 M600 750 L590 668 M600 750 L586 836', stroke: C.coral, 'stroke-width': 10, 'stroke-linecap': 'round', fill: 'none' }),
    svg('line', { x1: 600, y1: 750, x2: 980, y2: 750, stroke: C.coral, 'stroke-width': 8, 'stroke-linecap': 'round' }),
    svg('circle', { cx: 600, cy: 750, r: 44, fill: C.coral }),
  ]);
  cellsG.appendChild(cell);
  const spikes = [];
  for (let j = 0; j < 8; j++) {
    const x = 680 + j * 38;
    const s = svg('line', { x1: x, y1: 750, x2: x, y2: 650, stroke: C.sun, 'stroke-width': 8, 'stroke-linecap': 'round' });
    cellsG.appendChild(s); spikes.push(s);
  }
  const goneL = label(L, 'LOW NOTE\nGONE', { x: 250, y: 1100, size: 40, color: C.coral, cls: 't-display' });
  const fireL = label(L, 'FIRES\nANYWAY', { x: 800, y: 900, size: 56, color: C.sun, cls: 't-display' });
  gsap.set([cellsG, cellA, goneL, fireL, ...spikes], { autoAlpha: 0 });
  tl.to(cellsG, { autoAlpha: 1, duration: 0.3 }, tCells - 0.05);
  fx.in(tl, goneL, tCells + 0.1);
  tl.to(cellA, { autoAlpha: 1, duration: 0.01 }, cue('cells:brain') - 0.2);
  fx.draw(tl, cellA.path, cue('cells:brain') - 0.2, 0.3);
  const tFire = cue('cells:fire') - 0.1;
  spikes.forEach((s, j) => tl.fromTo(s, { autoAlpha: 0, scaleY: 0.2, svgOrigin: `${680 + j * 38} 750` }, { autoAlpha: 1, scaleY: 1, duration: 0.12, ease: 'back.out(2)', immediateRender: false }, tFire + j * 0.11));
  for (let j = 0; j < 4; j++) ctx.sfx('tick', tFire + j * 0.22, { gain: 0.35 });
  fx.in(tl, fireL, cue('cells:gone') - 0.1);

  // ---------------------------------------------------------- phase 9: phone bass
  tl.to([cellsG, cellA, goneL, fireL], { autoAlpha: 0, duration: 0.22, ease: 'power2.in' }, tBass - 0.2);
  ctx.sfx('whoosh', tBass - 0.2, { gain: 0.5 });
  const phoneG = svg('g'); over.appendChild(phoneG);
  phoneG.appendChild(svg('rect', { x: 330, y: 420, width: 420, height: 720, rx: 60, fill: C.ink3, stroke: C.paper, 'stroke-width': 10 }));
  phoneG.appendChild(svg('rect', { x: 350, y: 440, width: 380, height: 680, rx: 44, fill: '#04060F' }));
  phoneG.appendChild(svg('rect', { x: 490, y: 458, width: 100, height: 14, rx: 7, fill: C.ink3 }));
  mini(phoneG, 420, 1010, 240, 54, C.line);
  const bassLine = svg('path', { d: '', fill: 'none', stroke: C.coral, 'stroke-width': 9, 'stroke-linecap': 'round' });
  phoneG.appendChild(bassLine);
  { let d = ''; for (let k = 0; k <= 40; k++) d += (k ? 'L' : 'M') + (420 + 240 * k / 40).toFixed(1) + ' ' + (1010 - 14 * Math.sin(2 * Math.PI * 1.5 * k / 40)).toFixed(1); bassLine.setAttribute('d', d); }
  const bassL = label(L, 'BASS', { x: 540, y: 1075, size: 60, color: C.coral, cls: 't-display' });
  gsap.set([phoneG, bassLine, bassL], { autoAlpha: 0 });
  tl.fromTo(phoneG, { autoAlpha: 0, scale: 0.85, svgOrigin: '540 780' }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, tBass - 0.05);
  ctx.sfx('pop', tBass, { gain: 0.5 });
  tl.to(bassLine, { autoAlpha: 1, duration: 0.2 }, cue('bass:bass') - 0.15);
  fx.in(tl, bassL, cue('bass:bass') - 0.1);
  ctx.sfx('thud', cue('bass:bass') - 0.05, { gain: 0.8 });

  // ---------------------------------------------------------- phase 10: the line
  tl.to(phoneG, { scale: 0.8, duration: 0.35, ease: 'power3.inOut' }, tLine - 0.1);
  fx.out(tl, bassL, tLine - 0.1);
  const h6 = headline(L, 'YOUR PHONE NEVER\nPLAYED THAT NOTE', { y: 330, size: 76 });
  const h7 = headline(L, 'YOUR BRAIN _DID_', { y: 1150, size: 100 });
  gsap.set([h6, h7], { autoAlpha: 0 });
  fx.words(tl, h6, tLine - 0.05, { stagger: 0.07 });
  fx.words(tl, h7, cue('line:your#2') - 0.1, { stagger: 0.08 });
  ctx.sfx('thud', cue('line:did') - 0.05, { gain: 0.8 });

  // ---------------------------------------------------------- loop back to frame 0
  tl.to([h6, h7, phoneG, bassLine], { autoAlpha: 0, duration: 0.22, ease: 'power2.in' }, tBack);
  tl.set(box, { scale: 1 }, tBack + 0.1);
  tl.set(zone, { opacity: 1 }, tBack + 0.1);
  tl.set(lowL, { color: C.cyan }, tBack + 0.1);
  tl.to(box, { autoAlpha: 1, duration: 0.3 }, tBack + 0.12);
  tl.to([lowL, zoneL], { autoAlpha: 1, duration: 0.3 }, tBack + 0.12);
  tl.fromTo(h1, { autoAlpha: 0, y: 300 + 26, scale: 0.85 }, { autoAlpha: 1, y: 300, scale: 1, duration: 0.3, ease: 'back.out(1.6)', immediateRender: false }, Math.min(tBack + 0.15, END - 0.32));
  ctx.sfx('whoosh', tBack, { gain: 0.5 });
}
