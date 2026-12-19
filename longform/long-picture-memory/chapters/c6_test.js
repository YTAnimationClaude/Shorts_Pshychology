// Chapter 6: the test (20 pairs) and the ending.
// g1 tag "The test", the two empty test cards, "20 PAIRS" -> "1 SEEN + 1 NEW", a hand + "0" on "Keep score".
// g2 a sneaky pair with a NON-test object (a cardboard box closed | open), "SAME OBJECT, NEW STATE", "First feeling".
// t1-g3-t2 the pairs (BRIEF): still panel; cards 600 at x 590 / 1330, y 470; pair k of a half starts at Tn + 3.3 k
// (T1 = cue('t1') + 0.15, T2 = cue('t2') + 0.15): both objects (0.12 s crossfade) for 2.5 s, then 0.8 s answer: the old
// card's border turns sun, the other dims to 40 %. Counter "k / 20". g3 keeps pair 10's answer + "HALFWAY".
// g4 "HOW MANY?" + two hands. g5 a 20-slot strip fills to 18 (two sneaky slots stay empty), "Most of them".
// g6 "NAMING" (coral cross) vs "KNOWING" (40 card backs, sun check), "< 2 s". g7 the strip again, "normal", other
// pictures fly past (abstract shapes). g8 lock and key, "Give it the key". g9 echo of frame 0 + "PASSED".
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, stageColors, stageProgress, headline, label, keyPhrase, tag, card, stamp, Lobe, fx, svgLayer, canvas2d } from '/engine/js/kit.js';
import { drawObject, drawCard, PAIRS } from './lib/objects.js';

const PAD = 70, PADB = 110;
const objCache = new Map();
function objImg(id, state, size) {
  const k = `${id}|${state}|${size}`;
  if (objCache.has(k)) return objCache.get(k);
  const S = Math.ceil(size * 1.16); const cv = document.createElement('canvas'); cv.width = S; cv.height = S;
  drawObject(cv.getContext('2d'), id, S / 2, S / 2, size, state);
  const v = { cv, S }; objCache.set(k, v); return v;
}
function cardImg(w, h) {
  const cv = document.createElement('canvas'); cv.width = w + 2 * PAD; cv.height = h + PAD + PADB;
  drawCard(cv.getContext('2d'), PAD + w / 2, PAD + h / 2, w, h); return cv;
}
function backImg(w, h) {
  const cv = cardImg(w, h); const g = cv.getContext('2d');
  const x = PAD, y = PAD, m = Math.round(w * 0.075), r = Math.round(w * 0.06);
  g.save(); g.strokeStyle = 'rgba(28,156,196,.55)'; g.lineWidth = Math.max(3, w * 0.016);
  g.beginPath(); g.roundRect(x + m, y + m, w - 2 * m, h - 2 * m, r); g.stroke();
  g.fillStyle = 'rgba(61,220,255,.13)';
  for (let i = 0; i < 4; i++) { const cx = i % 2 ? x + w - m * 2.1 : x + m * 2.1, cy = i < 2 ? y + m * 2.1 : y + h - m * 2.1; g.beginPath(); g.arc(cx, cy, w * 0.035, 0, 6.2832); g.fill(); }
  g.fillStyle = '#1C9CC4'; g.font = `800 ${Math.round(h * 0.5)}px Bricolage`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('?', x + w / 2, y + h / 2 + h * 0.03);
  g.restore(); return cv;
}
function stillPanel(parent, p) {
  const sc = stageColors(p);
  const still = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
  still.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
  parent.appendChild(still); gsap.set(still, { autoAlpha: 0 }); return still;
}
// a cardboard box (not a test object): closed, or open with its flaps out
function drawBox(g, cx, cy, s, open) {
  const w = s, h = s * 0.62, x = cx - w / 2, y = cy - h / 2 + s * 0.12;
  g.save();
  g.fillStyle = 'rgba(60,40,20,.18)'; g.beginPath(); g.ellipse(cx + 8, y + h + 10, w * 0.56, 16, 0, 0, 6.2832); g.fill();
  if (open) {
    // back flaps and the dark inside
    g.fillStyle = '#8A5A2B'; g.beginPath(); g.moveTo(x + 10, y); g.lineTo(x + w * 0.16, y - h * 0.42); g.lineTo(x + w * 0.84, y - h * 0.42); g.lineTo(x + w - 10, y); g.closePath(); g.fill();
    g.fillStyle = '#4A2F16'; g.beginPath(); g.roundRect(x + 10, y - 14, w - 20, 40, 10); g.fill();
    // side flaps opened outwards
    g.fillStyle = '#D9A066'; g.beginPath(); g.moveTo(x, y); g.lineTo(x - w * 0.2, y - h * 0.3); g.lineTo(x + w * 0.12, y - h * 0.3); g.lineTo(x + w * 0.22, y); g.closePath(); g.fill();
    g.fillStyle = '#B97E45'; g.beginPath(); g.moveTo(x + w, y); g.lineTo(x + w * 1.2, y - h * 0.3); g.lineTo(x + w * 0.88, y - h * 0.3); g.lineTo(x + w * 0.78, y); g.closePath(); g.fill();
  }
  g.fillStyle = '#C68B4E'; g.beginPath(); g.roundRect(x, y, w, h, 12); g.fill();
  g.fillStyle = '#A8723D'; g.beginPath(); g.roundRect(x + w * 0.62, y, w * 0.38, h, [0, 12, 12, 0]); g.fill();
  g.fillStyle = 'rgba(255,230,190,.35)'; g.fillRect(x + 8, y + 8, w * 0.5, 10);
  if (!open) {
    g.fillStyle = '#D9A066'; g.beginPath(); g.roundRect(x - 8, y - h * 0.16, w + 16, h * 0.2, 10); g.fill();
    g.fillStyle = '#B97E45'; g.beginPath(); g.roundRect(x + w * 0.62, y - h * 0.16, w * 0.38 + 8, h * 0.2, [0, 10, 10, 0]); g.fill();
    g.fillStyle = 'rgba(244,241,234,.7)'; g.fillRect(cx - w * 0.07, y - h * 0.16, w * 0.14, h * 0.62);
  }
  g.restore();
}
// a flat hand (paper) with five fingers up
function hand(parent, x, y, size, mirror = false) {
  const s = svg('svg', { width: size, height: size, viewBox: '0 0 100 100' }); s.style.overflow = 'visible';
  const f = (fx_, fy, w, h, r = 0) => svg('rect', { x: fx_, y: fy, width: w, height: h, rx: w / 2, fill: C.paper, transform: `rotate(${r} ${fx_ + w / 2} ${fy + h})` });
  const g = svg('g', { transform: mirror ? 'translate(100 0) scale(-1 1)' : '' }, [
    f(28, 14, 13, 44), f(43, 6, 13, 50), f(58, 10, 13, 46), f(73, 22, 12, 36),
    f(20, 54, 14, 36, -34),
    svg('rect', { x: 27, y: 50, width: 61, height: 47, rx: 20, fill: '#CFC9BC' }),
    svg('rect', { x: 24, y: 46, width: 60, height: 46, rx: 20, fill: C.paper }),
  ]);
  s.appendChild(g); parent.appendChild(s); s.classList.add('abs'); gsap.set(s, { x, y, xPercent: -50, yPercent: -50 }); return s;
}
const outBack = (x) => { x = clamp(x); const s = 1.9; return 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); };
function check(g, x, y, s, color, lw) {
  g.strokeStyle = color; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(x - 0.42 * s, y + 0.02 * s); g.lineTo(x - 0.12 * s, y + 0.3 * s); g.lineTo(x + 0.45 * s, y - 0.32 * s); g.stroke();
}
const checkPath = (x, y, s) => `M${x - 0.42 * s} ${y + 0.02 * s} L${x - 0.12 * s} ${y + 0.3 * s} L${x + 0.45 * s} ${y - 0.32 * s}`;
const crossPath = (x, y, s) => `M${x - s / 2} ${y - s / 2} L${x + s / 2} ${y + s / 2} M${x + s / 2} ${y - s / 2} L${x - s / 2} ${y + s / 2}`;

export default function build(ctx) {
  const { tl, cue } = ctx;
  const B = (id) => ctx.beat(id);
  background(ctx);
  const world = ctx.layer('world', 10), calm = ctx.layer('calm', 25), stim = ctx.layer('stim', 30), top = ctx.layer('top', 35), ui = ctx.layer('ui', 40);
  for (const l of [world, calm, stim, top, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const ov = svgLayer(top);

  // tag: g1-g2 only (hidden during the pairs)
  const tg = tag(ui, 'The test'); fx.fadeIn(tl, tg, 0.3, 0.35); fx.fadeOut(tl, tg, cue('t1') - 0.75, 0.3);

  // ------------------------------------------------------------ the two test cards (g1 -> g4)
  const CW = 600, CY = 470, OBJ = 460, CX = [590, 1330];
  const CV = { x: CX[0] - CW / 2 - PAD, y: CY - CW / 2 - PAD, w: CX[1] - CX[0] + CW + 2 * PAD, h: CW + PAD + PADB };
  const tcv = canvas2d(stim, CV);
  const CARD = cardImg(CW, CW);
  const loc = (i) => ({ x: CX[i] - CV.x, y: CY - CV.y });   // card centre in canvas px
  for (const p of PAIRS) { objImg(p.left[0], p.left[1], OBJ); objImg(p.right[0], p.right[1], OBJ); }
  const T1 = cue('t1') + 0.15, T2 = cue('t2') + 0.15, STEP = 3.3, SHOW = 2.5;
  const START = PAIRS.map((_, j) => (j < 10 ? T1 : T2) + STEP * (j % 10));
  const pairAt = (t) => { let j = -1; for (let i = 0; i < 20; i++) if (START[i] <= t) j = i; return j; };
  const BOX0 = cue('g2:sneaky') - 0.15, BOX1 = cue('t1') - 0.55;
  let tKey = '';
  ctx.onFrame((t) => {
    if (t > cue('g4') + 0.6) return;
    const j = pairAt(t), u = j >= 0 ? t - START[j] : 0;
    const p = j >= 0 ? clamp(u / 0.12) : 0;
    const ans = j >= 0 ? clamp((u - SHOW) / 0.15) : 0;
    const bx = clamp((t - BOX0) / 0.25) * (1 - clamp((t - BOX1) / 0.25));
    const key = `${j}|${p.toFixed(2)}|${ans.toFixed(2)}|${bx.toFixed(2)}`;
    if (key === tKey) return; tKey = key;
    const g = tcv.g; g.clearRect(0, 0, CV.w, CV.h);
    for (let s = 0; s < 2; s++) {
      const side = s ? 'R' : 'L', { x, y } = loc(s);
      // dim (the new side during the answer) and ring (the old side); during a crossfade the previous pair's answer fades out
      let dim = 0, ring = 0;
      if (j >= 0) {
        const cur = PAIRS[j], prev = PAIRS[j - 1];
        if (u < 0.12 && prev) { dim = (1 - p) * (prev.old !== side); ring = (1 - p) * (prev.old === side); }
        if (u >= 0.12) { dim = ans * (cur.old !== side); ring = ans * (cur.old === side); }
      }
      const a = 1 - 0.6 * dim;
      g.globalAlpha = a; g.drawImage(CARD, x - CW / 2 - PAD, y - CW / 2 - PAD);
      const put = (o, al) => { if (al <= 0) return; g.globalAlpha = a * al; g.drawImage(o.cv, x - o.S / 2, y - o.S / 2); };
      if (j >= 0) {
        const cur = PAIRS[j], prev = PAIRS[j - 1];
        if (prev && p < 1) put(objImg(...(s ? prev.right : prev.left), OBJ), 1 - p);
        put(objImg(...(s ? cur.right : cur.left), OBJ), p);
      }
      g.globalAlpha = 1;
      if (bx > 0 && j < 0) {
        g.save(); g.globalAlpha = bx; drawBox(g, x, y, 330, s === 1); g.restore();
      }
      if (ring > 0) {
        g.save(); g.globalAlpha = ring; g.strokeStyle = C.sun; g.lineWidth = 8;
        g.beginPath(); g.roundRect(x - CW / 2 - 2, y - CW / 2 - 2, CW + 4, CW + 4, 30); g.stroke(); g.restore();
      }
    }
  });
  gsap.set(tcv.cv, { transformOrigin: `${CV.w / 2}px ${CW / 2 + PAD}px` });
  fx.in(tl, tcv.cv, cue('g1:test') - 0.2, { dur: 0.45, from: 0.85 }); ctx.sfx('swish', cue('g1:test') - 0.2, { gain: 0.4 });

  const l20 = label(top, '20 PAIRS', { x: 960, y: 862, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, l20, cue('g1:Twenty') - 0.1); fx.out(tl, l20, cue('g1:forty') - 0.25);
  ctx.sfx('pop', cue('g1:Twenty') - 0.1, { gain: 0.35 });
  const lSN = label(top, '1 SEEN + 1 NEW', { x: 960, y: 862, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lSN, cue('g1:forty') - 0.05); fx.out(tl, lSN, cue('g1:Keep') - 0.2);
  // "Pick the one you saw": a sun pointer ring hops left -> right
  const pick = svg('circle', { cx: 0, cy: 0, r: 60, fill: 'none', stroke: C.sun, 'stroke-width': 10 }); ov.appendChild(pick);
  gsap.set(pick, { autoAlpha: 0, x: CX[0], y: CY });
  tl.fromTo(pick, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.25, ease: 'back.out(2)', immediateRender: false }, cue('g1:Pick') - 0.1);
  tl.to(pick, { x: CX[1], duration: 0.4, ease: 'power3.inOut' }, cue('g1:saw') - 0.1);
  tl.to(pick, { autoAlpha: 0, duration: 0.2 }, cue('g1:Keep') - 0.2);
  // "Keep score on your fingers": a hand and a cyan 0
  const hd = hand(top, 890, 860, 118); const l0 = label(top, '0', { x: 1010, y: 862, size: 96, color: C.cyan, cls: 't-display' });
  fx.in(tl, hd, cue('g1:Keep') - 0.05); fx.in(tl, l0, cue('g1:score') - 0.05); ctx.sfx('pop', cue('g1:score') - 0.05, { gain: 0.35 });
  fx.out(tl, hd, cue('g2') - 0.1); fx.out(tl, l0, cue('g2') - 0.1);
  // g2: the box pair
  ctx.sfx('pop', BOX0, { gain: 0.35 });
  const lSt = label(top, 'SAME OBJECT, NEW STATE', { x: 960, y: 862, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lSt, cue('g2:same') - 0.1); fx.out(tl, lSt, cue('g2:Trust') - 0.2);
  const kF = keyPhrase(top, 'First *feeling*', { x: 960, y: 858, size: 92 });
  fx.in(tl, kF, cue('g2:first') - 0.12); fx.out(tl, kF, cue('t1') - 0.75);

  // ------------------------------------------------------------ t1-g3-t2: the pairs on the still panel
  const still = stillPanel(calm, stageProgress(ctx, ctx.T0 + cue('t1')));
  tl.to(still, { autoAlpha: 1, duration: 0.5, ease: 'none' }, cue('t1') - 0.75);
  tl.to(still, { autoAlpha: 0, duration: 0.5, ease: 'none' }, cue('g4') - 0.05);
  const cnt = label(top, '1 / 20', { x: 960, y: 862, size: 48, color: C.cyan, cls: 't-body' });
  gsap.set(cnt, { autoAlpha: 0 }); tl.to(cnt, { autoAlpha: 1, duration: 0.15, ease: 'none' }, T1);
  ctx.onFrame((t) => { const s = `${Math.max(0, pairAt(t)) + 1} / 20`; if (cnt.textContent !== s) cnt.textContent = s; });
  tl.to(cnt, { autoAlpha: 0, duration: 0.2, ease: 'none' }, cue('g4') - 0.1);
  for (const at of START) ctx.sfx('tick', at, { gain: 0.25 });
  const lHalf = label(top, 'HALFWAY', { x: 960, y: 98, size: 48, color: C.cyan, cls: 't-mono' });
  fx.fadeIn(tl, lHalf, cue('g3') - 0.1, 0.3); fx.fadeOut(tl, lHalf, T2 - 0.35, 0.25);
  tl.to(tcv.cv, { autoAlpha: 0, scale: 0.94, duration: 0.3, ease: 'power2.in' }, cue('g4') - 0.1);

  // ------------------------------------------------------------ g4: how many?
  const qHM = label(world, 'HOW MANY?', { x: 960, y: 360, size: 150, color: C.cyan, cls: 't-display' });
  fx.in(tl, qHM, cue('g4:many') - 0.15); ctx.sfx('pop', cue('g4:many') - 0.15, { gain: 0.4 });
  const h1 = hand(world, 800, 640, 230, true), h2 = hand(world, 1120, 640, 230);
  fx.in(tl, h1, cue('g4:did') - 0.1); fx.in(tl, h2, cue('g4:you') - 0.05);
  tl.to([h1, h2], { rotation: 6, duration: 0.25, ease: 'power2.inOut', yoyo: true, repeat: 3 }, cue('g4:get') + 0.3);
  for (const n of [qHM, h1, h2]) fx.out(tl, n, cue('g5') - 0.2);
  const lobe = Lobe(world, { x: 1700, y: 830, size: 190 }); lobe.idle(ctx, { phase: 0.4 }); lobe.look(-0.9, -0.6);
  fx.in(tl, lobe, cue('g4') + 0.2, { dur: 0.4 });
  lobe.blink(tl, cue('g4:get') + 0.3);

  // ------------------------------------------------------------ g5 / g7: the 20-slot strip
  const SL = 60, SG = 14, SX0 = 960 - (20 * SL + 19 * SG) / 2 + SL / 2, SY = 470;
  const EMPTY = new Set([5, 14]);               // two sneaky (state) pairs stay empty
  const strip = svg('g', {}); ov.appendChild(strip);
  const slots = PAIRS.map((P, i) => {
    const x = SX0 + i * (SL + SG);
    const g = svg('g', {});
    g.append(svg('rect', { x: x - SL / 2, y: SY - SL / 2, width: SL, height: SL, rx: 12, fill: 'rgba(10,15,36,.55)', stroke: 'rgba(244,241,234,.4)', 'stroke-width': 4 }));
    const tk = svg('g', {}, [svg('rect', { x: x - SL / 2, y: SY - SL / 2, width: SL, height: SL, rx: 12, fill: C.sun }),
      svg('path', { d: checkPath(x, SY + 2, 36), fill: 'none', stroke: C.ink, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })]);
    g.append(tk);
    const mk = P.kind === 'state' ? svg('rect', { x: x - SL / 2 + 6, y: SY + SL / 2 + 12, width: SL - 12, height: 8, rx: 4, fill: C.cyan }) : null;
    if (mk) g.append(mk);
    strip.appendChild(g); gsap.set(tk, { autoAlpha: 0, svgOrigin: `${x} ${SY}` }); if (mk) gsap.set(mk, { autoAlpha: 0 });
    return { g, tk, mk, x };
  });
  gsap.set(strip, { autoAlpha: 0 });
  tl.to(strip, { autoAlpha: 1, duration: 0.3, ease: 'none' }, cue('g5') - 0.05);
  let n = 0; const F0 = cue('g5:got') - 0.1, FS = (cue('g5:all') - F0) / 18;
  slots.forEach((s, i) => { if (EMPTY.has(i)) return; const at = F0 + n * FS; n++; tl.fromTo(s.tk, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.22, ease: 'back.out(2)', immediateRender: false }, at); });
  ctx.sfx('shimmer', F0, { gain: 0.35 });
  const kM = keyPhrase(world, 'Most of *them*', { x: 960, y: 760, size: 100 }); fx.in(tl, kM, cue('g5:most#2') - 0.1); fx.out(tl, kM, cue('g6') - 0.2);
  const marks = slots.filter((s) => s.mk).map((s) => s.mk);
  tl.to(marks, { autoAlpha: 1, duration: 0.2, stagger: 0.07 }, cue('g5:sneaky') - 0.1);
  lobe.lookTo(tl, cue('g5:got'), -1, -0.8); lobe.surprise(tl, cue('g5:all') - 0.1, 0.6);
  tl.to(strip, { autoAlpha: 0, duration: 0.25, ease: 'none' }, cue('g6') - 0.2);

  // ------------------------------------------------------------ g6: naming vs knowing
  const tN = card(world, { x: 600, y: 440, w: 520, h: 440, fill: C.coral, radius: 44, rim: 'rgba(255,143,133,.8)' });
  const sN = svgLayer(tN, { w: 520, h: 440 });
  sN.append(svg('path', { d: crossPath(266, 176, 150), stroke: '#C93A31', 'stroke-width': 34, 'stroke-linecap': 'round' }),
    svg('path', { d: crossPath(260, 170, 150), stroke: C.paper, 'stroke-width': 34, 'stroke-linecap': 'round' }));
  tN.appendChild(el('div', 't-display abs', { left: 0, top: '320px', width: '520px', textAlign: 'center', fontSize: '72px', color: C.paper }, 'NAMING'));
  fx.in(tl, tN, cue('g6:name') - 0.12); ctx.sfx('thud', cue('g6:name') - 0.1, { gain: 0.4 });
  const tK = card(world, { x: 1260, y: 440, w: 560, h: 440, fill: '#1C2550', radius: 44, rim: 'rgba(255,210,63,.9)' });
  tK.style.boxShadow += `, inset 0 0 0 6px ${C.sun}`;
  const gcv = document.createElement('canvas'); gcv.width = 560; gcv.height = 440; gcv.className = 'abs'; gcv.style.left = '0px'; gcv.style.top = '0px'; tK.appendChild(gcv);
  { const g = gcv.getContext('2d'); const bk = backImg(260, 340);
    for (let i = 0; i < 40; i++) { const x = 73 + (i % 8) * 59, y = 92 + Math.floor(i / 8) * 64; g.drawImage(bk, x - (PAD + 130) * 0.17, y - (PAD + 170) * 0.17, bk.width * 0.17, bk.height * 0.17); } }
  const kchk = svg('g', {}); ov.appendChild(kchk);
  kchk.append(svg('circle', { cx: 1540, cy: 226, r: 50, fill: C.sun }), svg('path', { d: checkPath(1540, 229, 52), fill: 'none', stroke: C.ink, 'stroke-width': 12, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  gsap.set(kchk, { autoAlpha: 0, svgOrigin: '1540 226' });
  const lKn = label(world, 'KNOWING', { x: 1260, y: 730, size: 72, color: C.sun, cls: 't-display' });
  fx.in(tl, tK, cue('g6:still') - 0.12); ctx.sfx('swish', cue('g6:still') - 0.12, { gain: 0.4 });
  tl.fromTo(kchk, { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(2)', immediateRender: false }, cue('g6:knew') - 0.1);
  fx.in(tl, lKn, cue('g6:knew') - 0.05); ctx.sfx('ding', cue('g6:knew') - 0.1, { gain: 0.45 });
  const l2s = label(world, '< 2 s', { x: 1260, y: 440, size: 120, color: C.cyan, cls: 't-body', weight: 800 });
  fx.in(tl, l2s, cue('g6:less') - 0.1); fx.out(tl, l2s, cue('g6:still') - 0.3);
  const lAgo = label(world, 'minutes ago', { x: 1260, y: 560, size: 56, color: C.cyan, cls: 't-body' });
  fx.in(tl, lAgo, cue('g6:minutes') - 0.1); fx.out(tl, lAgo, cue('g6:still') - 0.3);
  lobe.lookTo(tl, cue('g6:name'), -1, -0.6); lobe.squint(tl, cue('g6:without') - 0.1, 0.7, 0.4); lobe.lookTo(tl, cue('g6:still'), -0.6, -0.8);
  for (const nd of [tN, tK, lKn]) fx.out(tl, nd, cue('g7') - 0.2); tl.to(kchk, { autoAlpha: 0, duration: 0.2 }, cue('g7') - 0.2);

  // ------------------------------------------------------------ g7: misses are normal; plenty of other pictures in between
  tl.to(strip, { autoAlpha: 1, duration: 0.3, ease: 'none' }, cue('g7') - 0.05);
  const empt = slots.filter((_, i) => EMPTY.has(i)).map((s) => s.g);
  empt.forEach((e, i) => { const x = slots[[...EMPTY][i]].x; gsap.set(e, { svgOrigin: `${x} ${SY}` }); });
  tl.to(empt, { scale: 1.18, duration: 0.22, ease: 'power2.out', yoyo: true, repeat: 3 }, cue('g7:missed') - 0.05);
  const lNo = label(world, 'most people miss a few', { x: 960, y: 640, size: 64, color: C.cyan, cls: 't-body' });
  fx.in(tl, lNo, cue('g7:most') - 0.1); fx.out(tl, lNo, cue('g7:threw') - 0.3);
  tl.to(marks, { y: -8, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1, stagger: 0.06 }, cue('g7:sneaky') - 0.05);
  // abstract "other pictures" (shapes only, none of the test objects) fly past
  const fly = document.createElement('canvas'); fly.width = 1920; fly.height = 260; fly.className = 'abs'; fly.style.top = '515px'; world.insertBefore(fly, lobe);
  const R = ctx.rng('fly'); const SHP = Array.from({ length: 12 }, (_, i) => ({ k: i % 4, c: ['#3D7BD9', '#35B07A', '#E08A3C', '#9A6BD8', '#D94F7A', '#2FA6A0'][Math.floor(R() * 6)], dy: (R() - 0.5) * 70, rot: (R() - 0.5) * 0.5, d: i * 0.17 }));
  const FB = cue('g7:threw') - 0.2, FD = 2.2;
  let fKey = '';
  ctx.onFrame((t) => {
    const u = t - FB; const k = u < 0 || u > FD + 12 * 0.17 + 0.1 ? 'off' : t.toFixed(3);
    if (k === fKey) return; fKey = k; const g = fly.getContext('2d'); g.clearRect(0, 0, 1920, 260); if (k === 'off') return;
    for (const s of SHP) {
      const q = (u - s.d) / FD; if (q <= 0 || q >= 1) continue;
      const x = 2050 - q * 2300, y = 130 + s.dy;
      g.save(); g.translate(x, y); g.rotate(s.rot);
      g.fillStyle = 'rgba(2,4,14,.35)'; g.beginPath(); g.roundRect(-58, -50, 116, 116, 18); g.fill();
      g.fillStyle = '#F4F1EA'; g.beginPath(); g.roundRect(-58, -58, 116, 116, 18); g.fill();
      g.fillStyle = s.c; g.beginPath();
      if (s.k === 0) g.arc(0, 0, 34, 0, 6.2832); else if (s.k === 1) { g.moveTo(0, -36); g.lineTo(36, 30); g.lineTo(-36, 30); g.closePath(); } else if (s.k === 2) g.roundRect(-32, -32, 64, 64, 8); else { g.moveTo(0, -38); g.lineTo(38, 0); g.lineTo(0, 38); g.lineTo(-38, 0); g.closePath(); }
      g.fill(); g.restore();
    }
  });
  ctx.sfx('whoosh', FB, { gain: 0.4 });
  lobe.lookTo(tl, cue('g7:missed'), -1, -0.8); lobe.blink(tl, cue('g7:most') + 0.3); lobe.lookTo(tl, FB + 0.2, 1, 0.1); lobe.lookTo(tl, FB + 1.4, -1, 0.1); lobe.lookTo(tl, cue('g8') - 0.2, -0.6, -0.4);
  tl.to(strip, { autoAlpha: 0, duration: 0.25, ease: 'none' }, cue('g8') - 0.25);

  // ------------------------------------------------------------ g8: give it the key
  const LX = 900, LY = 470;
  const lockG = svg('g', {}); ov.appendChild(lockG);
  const cards = svg('g', {});
  for (let i = 0; i < 5; i++) { const x = LX - 150 + i * 75, r = (i - 2) * 9; cards.append(svg('rect', { x: x - 48, y: LY - 250, width: 96, height: 126, rx: 14, fill: C.paper, transform: `rotate(${r} ${x} ${LY - 120})` }), svg('rect', { x: x - 36, y: LY - 238, width: 72, height: 102, rx: 10, fill: 'none', stroke: 'rgba(28,156,196,.55)', 'stroke-width': 3, transform: `rotate(${r} ${x} ${LY - 120})` })); }
  const shackle = svg('path', { d: `M${LX - 78} ${LY - 40} V${LY - 112} a78 78 0 0 1 156 0 V${LY - 40}`, fill: 'none', stroke: '#8D94B8', 'stroke-width': 34, 'stroke-linecap': 'round' });
  const body = svg('g', {}, [
    svg('rect', { x: LX - 140, y: LY - 56, width: 280, height: 220, rx: 36, fill: '#CFC9BC' }),
    svg('rect', { x: LX - 140, y: LY - 62, width: 270, height: 210, rx: 36, fill: C.paper }),
    svg('circle', { cx: LX - 5, cy: LY + 28, r: 26, fill: C.ink }),
    svg('rect', { x: LX - 17, y: LY + 34, width: 24, height: 66, rx: 10, fill: C.ink })]);
  lockG.append(cards, shackle, body);
  gsap.set(cards, { autoAlpha: 0, y: 40 });
  gsap.set(lockG, { autoAlpha: 0, svgOrigin: `${LX} ${LY}` });
  tl.fromTo(lockG, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, cue('g8') - 0.05);
  ctx.sfx('pop', cue('g8') - 0.05, { gain: 0.4 });
  tl.to(cards, { autoAlpha: 0.45, y: 0, duration: 0.45, ease: 'power3.out' }, cue('g8:full') - 0.1);
  const key = svg('g', {}, [
    svg('circle', { cx: 0, cy: 0, r: 52, fill: '#D9A514' }), svg('circle', { cx: -4, cy: -4, r: 50, fill: C.sun }), svg('circle', { cx: -4, cy: -4, r: 20, fill: '#1C2550' }),
    svg('rect', { x: 40, y: -14, width: 210, height: 28, rx: 10, fill: C.sun }),
    svg('rect', { x: 186, y: 10, width: 22, height: 40, rx: 6, fill: '#D9A514' }), svg('rect', { x: 222, y: 10, width: 22, height: 30, rx: 6, fill: '#D9A514' })]);
  ov.appendChild(key);
  // the key enters pointing left (rotated 180), tip into the keyhole
  gsap.set(key, { autoAlpha: 0, x: LX + 560, y: LY + 30, rotation: 180, svgOrigin: '0 0' });
  tl.to(key, { autoAlpha: 1, duration: 0.2 }, cue('g8:Give') - 0.15);
  tl.to(key, { x: LX + 250, duration: 0.6, ease: 'power3.out' }, cue('g8:right') - 0.3);
  tl.to(key, { scaleY: 0.45, duration: 0.25, ease: 'power2.inOut' }, cue('g8:and') - 0.05);
  tl.to(shackle, { y: -56, duration: 0.3, ease: 'back.out(2)' }, cue('g8:opens') - 0.05);
  tl.to(cards, { autoAlpha: 1, y: -30, duration: 0.45, ease: 'back.out(1.6)' }, cue('g8:opens'));
  ctx.sfx('tick', cue('g8:and') - 0.05, { gain: 0.45 }); ctx.sfx('ding', cue('g8:opens') - 0.05, { gain: 0.5 });
  const kG = keyPhrase(world, 'Give it the *key*', { x: 960, y: 830, size: 100 }); fx.in(tl, kG, cue('g8:Give') - 0.1);
  const lW = label(world, 'not weak', { x: 1400, y: 300, size: 56, color: C.cyan, cls: 't-body' });
  fx.in(tl, lW, cue('g8:weak') - 0.1); fx.out(tl, lW, cue('g8:Give') - 0.25);
  lobe.lookTo(tl, cue('g8') + 0.1, -1, -0.5); lobe.surprise(tl, cue('g8:opens'), 0.5);
  for (const nd of [kG, lockG, key]) fx.out(tl, nd, cue('g9') - 0.25);

  // ------------------------------------------------------------ g9: echo of frame 0, passed
  const hl = headline(world, 'MEMORY\n*TEST*', { x: 560, y: 390, size: 196, align: 'left', width: 860 });
  fx.words(tl, hl, cue('g9:memory') - 0.2, { stagger: 0.12 });
  const st = stamp(world, 'KEPT', { x: 450, y: 680, size: 110, color: C.sun, rotate: -6 });
  fx.stamp(tl, st, cue('g9:kept') - 0.08); ctx.sfx('thud', cue('g9:kept') - 0.02, { gain: 0.5 });
  const fanCv = canvas2d(world); const BK = backImg(260, 340);
  for (let k = 0; k < 6; k++) { const d = k - 2.5; const g = fanCv.g; g.save(); g.translate(1330 + d * 40, 452 + d * d * 5); g.rotate(d * 0.13); g.drawImage(BK, -PAD - 130, -PAD - 170); g.restore(); }
  // sun tick on the top card
  { const g = fanCv.g; g.save(); g.translate(1330 + 2.5 * 40 + 40, 452 + 31 - 120); g.fillStyle = C.sun; g.beginPath(); g.arc(0, 0, 44, 0, 6.2832); g.fill(); check(g, 0, 2, 46, C.ink, 11); g.restore(); }
  gsap.set(fanCv.cv, { autoAlpha: 0 }); tl.to(fanCv.cv, { autoAlpha: 1, duration: 0.3, ease: 'none' }, cue('g9') - 0.1);
  tl.fromTo(fanCv.cv, { y: 40 }, { y: 0, duration: 0.45, ease: 'power3.out', immediateRender: false }, cue('g9') - 0.1);
  tl.to(lobe, { x: 1720, y: 836, duration: 0.4, ease: 'power3.inOut' }, cue('g9') - 0.1);
  lobe.lookTo(tl, cue('g9') + 0.1, -0.75, -0.55); lobe.surprise(tl, cue('g9:kept'), 0.9);
}
