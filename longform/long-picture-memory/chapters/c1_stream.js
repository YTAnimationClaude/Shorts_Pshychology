// Chapter 1: the hook, a practice round (3 pictures + 1 pair), the 40-picture stream, the promise.
// Frame 0: "MEMORY TEST / 40 pictures. Seen once." left, a fanned stack of card backs right, Lobe small bottom right.
// a1 the stack deals into an 8 x 5 grid ("40", "TEST AT THE END"), sun ticks ripple over it on "Almost all".
// a2 "Just watch". a3-ph practice: one card, paperplane / apple / pencil 1.5 s each. a4-a5 pear | apple, ring on the apple.
// a6 "Don't name them" -> "Look, then let go". a7 the stream card, "Ready?". st1-a8-st2 the stream (BRIEF): picture i
// from T0 + D*i, T0 = cue('st1') + 0.15, D = 1.75 s (shrunk only if a future voice makes st1+a8+st2 too short),
// 0.12 s crossfades, counter "i / 40". a9 the card flips away, a padlock over the stack, "TEST AT THE END".
// a10 three coral tiles with crosses, a fourth with a sun "?".
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, stageColors, stageProgress, headline, label, keyPhrase, card, Lobe, fx, svgLayer, canvas2d } from '/engine/js/kit.js';
import { drawObject, drawCard, STREAM, PRACTICE } from './lib/objects.js';

const PAD = 70, PADB = 110;   // room for the card's shadow in pre-rendered images

// ---------------------------------------------------------------- pre-rendered pieces (drawn once)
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
  drawCard(cv.getContext('2d'), PAD + w / 2, PAD + h / 2, w, h);
  return cv;
}
// card back: the paper card, a thin cyan inner frame and a cyan "?"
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
// a DOM canvas holding one pre-rendered image, centred on (x, y)
function imgNode(parent, src, x, y) {
  const cv = document.createElement('canvas'); cv.width = src.width; cv.height = src.height; cv.getContext('2d').drawImage(src, 0, 0);
  parent.appendChild(cv); cv.classList.add('abs');
  // centre on the card (not on the image incl. its shadow margin)
  gsap.set(cv, { x: x - src.width / 2, y: y - (src.height - PADB + PAD) / 2, transformOrigin: `${src.width / 2}px ${(src.height - PADB + PAD) / 2}px` });
  return cv;
}
// the still panel: an opaque copy of the stage, so nothing moves during the tests
function stillPanel(parent, p) {
  const sc = stageColors(p);
  const still = el('div', 'layer', { background: `radial-gradient(1500px 1000px at 50% 42%, ${sc.ink3} 0%, ${sc.ink2} 40%, ${sc.ink} 80%)` });
  still.appendChild(el('div', 'layer', { background: `radial-gradient(95% 95% at 50% 46%, transparent 52%, color-mix(in srgb, ${sc.ink0} 78%, transparent) 100%)` }));
  parent.appendChild(still); gsap.set(still, { autoAlpha: 0 }); return still;
}
const outCubic = (x) => 1 - Math.pow(1 - clamp(x), 3);
const outBack = (x) => { x = clamp(x); const s = 1.9; return 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); };
function check(g, x, y, s, color, lw) {
  g.strokeStyle = color; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(x - 0.42 * s, y + 0.02 * s); g.lineTo(x - 0.12 * s, y + 0.3 * s); g.lineTo(x + 0.45 * s, y - 0.32 * s); g.stroke();
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  const B = (id) => ctx.beat(id);
  background(ctx);
  const world = ctx.layer('world', 10), calm = ctx.layer('calm', 25), stim = ctx.layer('stim', 30), top = ctx.layer('top', 35), ui = ctx.layer('ui', 40);
  for (const l of [world, calm, stim, top, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);
  const ov = svgLayer(top);

  // pre-render every object of this chapter once
  for (const id of STREAM) objImg(id, 'a', 470);
  for (const id of PRACTICE.stream) objImg(id, 'a', 410);
  objImg(PRACTICE.pair.left[0], PRACTICE.pair.left[1], 320); objImg(PRACTICE.pair.right[0], PRACTICE.pair.right[1], 320);
  const BACK = backImg(260, 340);

  // ------------------------------------------------------------ frame 0 + a1: headline, fanned stack, the deal, the ticks
  const hl = headline(world, 'MEMORY\n*TEST*', { x: 560, y: 390, size: 196, align: 'left', width: 860 });
  const sub = label(world, '40 pictures. Seen once.', { x: 560, y: 650, size: 56, align: 'left', width: 860 });
  const lobe = Lobe(world, { x: 1720, y: 836, size: 200 }); lobe.idle(ctx, { phase: 0.6 }); lobe.look(-0.75, -0.55);

  const deck = canvas2d(world);
  const GX = 1330, GY = 420, GC = 96, GR = 118, SW = 80, SH = 104;   // grid of small backs
  const grid = Array.from({ length: 40 }, (_, i) => ({ x: GX + ((i % 8) - 3.5) * GC, y: GY + (Math.floor(i / 8) - 2) * GR, c: i % 8, r: Math.floor(i / 8) }));
  const FAN = [0, 1, 2, 3, 4, 5].map((k) => { const d = k - 2.5; return { x: GX + d * 40, y: 452 + d * d * 5, rot: d * 0.13 }; });
  const DEAL = cue('a1:forty') - 0.15, STAG = 0.028, FLY = 0.42;
  const TICK = cue('a1:Almost') - 0.12;
  const drawBack = (g, x, y, w, h, rot, a = 1) => {
    if (a <= 0) return;
    const sx = w / 260, sy = h / 340;
    g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(rot); g.scale(sx, sy);
    g.drawImage(BACK, -PAD - 130, -PAD - 170); g.restore();
  };
  let deckKey = '';
  ctx.onFrame((t) => {
    const g = deck.g;
    const gone = t > cue('a2') + 0.5; if (gone) { if (deckKey !== 'gone') { g.clearRect(0, 0, 1920, 1080); deckKey = 'gone'; } return; }
    const key = t < DEAL ? 'fan' : t > TICK + 1.4 && t < cue('a2') - 0.3 ? 'ticked' : t.toFixed(3);
    if (key === deckKey) return; deckKey = key;
    g.clearRect(0, 0, 1920, 1080);
    // cards 0..33 spawn on top of the stack; the 6 stack cards fly last (34..39)
    const posOf = (i, p) => {
      const src = i >= 34 ? FAN[i - 34] : FAN[5];
      const e = outCubic(p), G = grid[i];
      return { x: src.x + (G.x - src.x) * e, y: src.y + (G.y - src.y) * e, rot: src.rot * (1 - e), w: 260 + (SW - 260) * e, h: 340 + (SH - 340) * e };
    };
    const order = [];
    for (let i = 0; i < 40; i++) {
      const p = (t - DEAL - i * STAG) / FLY;
      if (i < 34 && p <= 0) continue;                         // not dealt yet (still inside the stack)
      order.push({ i, p: clamp(p) });
    }
    // landed first, then the stack, then cards in flight on top
    const landed = order.filter((o) => o.p >= 1), flying = order.filter((o) => o.p > 0 && o.p < 1), stack = order.filter((o) => o.p <= 0);
    for (const o of [...landed, ...stack.sort((a, b) => a.i - b.i), ...flying]) { const q = posOf(o.i, o.p); drawBack(g, q.x, q.y, q.w, q.h, q.rot); }
    // sun ticks ripple over the grid ("Almost all")
    if (t >= TICK) for (let i = 0; i < 40; i++) {
      if (i === 13 || i === 30) continue;   // "almost all": two stay unticked
      const G = grid[i]; const s = outBack((t - TICK - (G.c + G.r) * 0.06) / 0.22);
      if (s <= 0) continue;
      g.save(); g.translate(G.x + 22, G.y + 30); g.scale(s, s);
      g.fillStyle = C.sun; g.beginPath(); g.arc(0, 0, 25, 0, 6.2832); g.fill();
      check(g, 0, 1, 26, C.ink, 7); g.restore();
    }
  });
  const l40 = label(world, '40', { x: GX, y: 792, size: 120, color: C.cyan, cls: 't-display' });
  fx.in(tl, l40, cue('a1:forty') + 0.1); ctx.sfx('swish', DEAL, { gain: 0.45 }); ctx.sfx('pop', cue('a1:forty') + 0.1, { gain: 0.35 });
  const lEnd = label(world, 'TEST AT THE END', { x: GX, y: 890, size: 48, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lEnd, cue('a1:end') - 0.1); ctx.sfx('tick', cue('a1:end') - 0.1, { gain: 0.4 });
  ctx.sfx('shimmer', TICK, { gain: 0.35 });
  lobe.lookTo(tl, DEAL + 0.2, -0.95, -0.35); lobe.blink(tl, cue('a1:after')); lobe.lookTo(tl, cue('a1:end'), -0.9, 0.4);
  lobe.surprise(tl, TICK + 0.2, 0.7);
  // a2: everything clears, Lobe takes the middle, "Just watch"
  for (const n of [hl, sub, l40, lEnd]) fx.out(tl, n, cue('a2') - 0.05, { dur: 0.3 });
  tl.to(deck.cv, { opacity: 0, duration: 0.35, ease: 'none' }, cue('a2') - 0.05);
  tl.to(lobe, { x: 960, y: 450, scale: 1.65, duration: 0.7, ease: 'power3.inOut' }, cue('a2') + 0.05);
  lobe.lookTo(tl, cue('a2') + 0.1, 0, 0.1); lobe.blink(tl, cue('a2:lists')); lobe.squint(tl, cue('a2:watch') - 0.1, 1.0, 0.42);
  const kW = keyPhrase(world, 'Just *watch*', { x: 960, y: 820, size: 104 }); fx.in(tl, kW, cue('a2:Just') - 0.12);
  ctx.sfx('pop', cue('a2:Just') - 0.1, { gain: 0.35 });
  fx.out(tl, kW, cue('a3') - 0.15); fx.out(tl, lobe, cue('a3') - 0.15);

  // ------------------------------------------------------------ still panel windows
  const p0 = stageProgress(ctx, ctx.T0 + cue('ph')), p1 = stageProgress(ctx, ctx.T0 + cue('st1'));
  const stillA = stillPanel(calm, p0), stillB = stillPanel(calm, p1);
  tl.to(stillA, { autoAlpha: 1, duration: 0.5, ease: 'none' }, cue('ph') - 0.75);
  tl.to(stillA, { autoAlpha: 0, duration: 0.5, ease: 'none' }, cue('a5:Easy') - 0.2);
  tl.to(stillB, { autoAlpha: 1, duration: 0.5, ease: 'none' }, cue('a7') - 0.25);
  tl.to(stillB, { autoAlpha: 0, duration: 0.5, ease: 'none' }, cue('a9') + 0.15);

  // ------------------------------------------------------------ a3-ph: the practice card
  const PC = { x: 960, y: 480, w: 560 };
  const pcv = canvas2d(stim, { w: PC.w + 2 * PAD, h: PC.w + PAD + PADB, x: PC.x - PC.w / 2 - PAD, y: PC.y - PC.w / 2 - PAD });
  const PCARD = cardImg(PC.w, PC.w);
  gsap.set(pcv.cv, { transformOrigin: `${PAD + PC.w / 2}px ${PAD + PC.w / 2}px` });
  const P0 = cue('ph') + 0.2, PD = 1.5;
  const crossDraw = (g, list, t0, d, t, cx, cy, ids) => {
    // list of [id, state, size]; item k shown from t0 + d*k to t0 + d*(k+1); 0.12 s crossfade into the next, then empty
    const k = Math.floor((t - t0) / d), u = t - t0 - k * d;
    const draw = (j, a) => { if (j < 0 || j >= list.length || a <= 0) return; const o = objImg(...list[j]); g.globalAlpha = a; g.drawImage(o.cv, cx - o.S / 2, cy - o.S / 2); g.globalAlpha = 1; };
    if (t < t0) return 'e';
    const p = clamp(u / 0.12);
    draw(k - 1, 1 - p); draw(k, p);
    return `${k}:${p.toFixed(2)}`;
  };
  let pKey = '';
  const PLIST = PRACTICE.stream.map((id) => [id, 'a', 410]);
  ctx.onFrame((t) => {
    if (t < cue('a3') - 0.5 || t > cue('a4') + 0.5) return;
    const g = pcv.g; const k = t < P0 ? 'e' : `${Math.floor((t - P0) / PD)}:${clamp(((t - P0) % PD) / 0.12).toFixed(2)}`;
    if (k === pKey) return; pKey = k;
    g.clearRect(0, 0, pcv.cv.width, pcv.cv.height); g.drawImage(PCARD, 0, 0);
    crossDraw(g, PLIST, P0, PD, t, PAD + PC.w / 2, PAD + PC.w / 2);
  });
  fx.in(tl, pcv.cv, cue('a3:practice') - 0.1, { dur: 0.42 }); ctx.sfx('pop', cue('a3:practice') - 0.1, { gain: 0.4 });
  const lPr = label(top, 'PRACTICE', { x: 960, y: 110, size: 48, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lPr, cue('a3:practice') - 0.05); fx.fadeOut(tl, lPr, cue('ph') - 0.35, 0.25);
  const lP3 = label(top, '3 PICTURES', { x: 960, y: 850, size: 48, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lP3, cue('a3:Three') - 0.1); fx.fadeOut(tl, lP3, cue('ph') - 0.35, 0.25);
  // small counter 1 / 3 during ph
  const cP = label(top, '1 / 3', { x: 960, y: 850, size: 48, color: C.cyan, cls: 't-body' });
  gsap.set(cP, { autoAlpha: 0 }); tl.to(cP, { autoAlpha: 1, duration: 0.2, ease: 'none' }, P0);
  ctx.onFrame((t) => { const k = clamp(Math.floor((t - P0) / PD), 0, 2) + 1; const s = `${k} / 3`; if (cP.textContent !== s) cP.textContent = s; });
  tl.to([pcv.cv, cP], { autoAlpha: 0, duration: 0.2, ease: 'none' }, cue('a4') - 0.2);

  // ------------------------------------------------------------ a4-a5: the practice pair (pear | apple)
  const PP = [{ x: 610, side: 'L' }, { x: 1310, side: 'R' }], PY = 480, PW = 440;
  const qcv = canvas2d(stim, { w: 1440, h: PW + PAD + PADB + 40, x: 240, y: PY - PW / 2 - PAD - 20 });
  const QCARD = cardImg(PW, PW);
  const qL = objImg(PRACTICE.pair.left[0], PRACTICE.pair.left[1], 320), qR = objImg(PRACTICE.pair.right[0], PRACTICE.pair.right[1], 320);
  const OLD = PRACTICE.pair.old; const RING = cue('a5:apple') - 0.15;
  let qKey = '';
  ctx.onFrame((t) => {
    if (t < cue('a4') - 0.5 || t > cue('a5:Now') + 0.5) return;
    const r = clamp((t - RING) / 0.35), ck = outBack((t - RING - 0.25) / 0.3);
    const k = `${r.toFixed(3)}|${ck.toFixed(3)}`; if (k === qKey) return; qKey = k;
    const g = qcv.g; g.clearRect(0, 0, qcv.cv.width, qcv.cv.height);
    for (const P of PP) {
      const cx = P.x - 240, cy = PAD + 20 + PW / 2;
      const isOld = P.side === OLD;
      g.globalAlpha = isOld ? 1 : 1 - 0.6 * r;
      g.drawImage(QCARD, cx - PW / 2 - PAD, cy - PW / 2 - PAD);
      const o = P.side === 'L' ? qL : qR; g.drawImage(o.cv, cx - o.S / 2, cy - o.S / 2);
      g.globalAlpha = 1;
      if (isOld && r > 0) {
        g.save(); g.strokeStyle = C.sun; g.lineWidth = 10; g.globalAlpha = Math.min(1, r * 2);
        g.beginPath(); g.roundRect(cx - PW / 2 - 14, cy - PW / 2 - 14, PW + 28, PW + 28, 40); g.setLineDash([(PW + 28) * 4 * r, 99999]); g.stroke(); g.restore();
      }
      if (isOld && ck > 0) {
        g.save(); g.translate(cx + PW / 2 - 18, cy - PW / 2 + 18); g.scale(ck, ck);
        g.fillStyle = C.mint; g.beginPath(); g.arc(0, 0, 44, 0, 6.2832); g.fill(); check(g, 0, 2, 46, C.ink, 11); g.restore();
      }
    }
  });
  fx.in(tl, qcv.cv, cue('a4') - 0.1, { dur: 0.42 }); ctx.sfx('swish', cue('a4') - 0.1, { gain: 0.4 });
  const lL = label(top, 'LEFT', { x: 610, y: 790, size: 48, color: C.cyan, cls: 't-mono' }), lR = label(top, 'RIGHT', { x: 1310, y: 790, size: 48, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lL, cue('a4:Left') - 0.1); fx.in(tl, lR, cue('a4:right') - 0.1);
  ctx.sfx('ding', RING + 0.1, { gain: 0.45 });
  const lobe2 = Lobe(world, { x: 1700, y: 840, size: 190 }); lobe2.idle(ctx, { phase: 2 }); lobe2.look(-0.9, -0.5);
  fx.in(tl, lobe2, cue('a5:Easy') - 0.05, { dur: 0.4 }); lobe2.blink(tl, cue('a5:Three')); lobe2.lookTo(tl, cue('a5:seconds'), -0.4, -0.7);
  for (const n of [qcv.cv, lL, lR]) fx.out(tl, n, cue('a5:Now') - 0.2);
  fx.out(tl, lobe2, cue('a5:Now') - 0.2);
  const k40 = keyPhrase(world, 'Now: *40*', { x: 960, y: 500, size: 170 }); fx.in(tl, k40, cue('a5:forty') - 0.15);
  ctx.sfx('pop', cue('a5:forty') - 0.12, { gain: 0.45 });
  fx.out(tl, k40, cue('a6') + 0.25);

  // ------------------------------------------------------------ a6: the deal (don't name, let go)
  const cb = imgNode(world, backImg(300, 392), 960, 400);
  fx.in(tl, cb, cue('a6') + 0.3, { dur: 0.42 }); ctx.sfx('pop', cue('a6') + 0.3, { gain: 0.35 });
  const lobe3 = Lobe(world, { x: 1500, y: 620, size: 230 }); lobe3.idle(ctx, { phase: 4 }); lobe3.look(-0.9, -0.4);
  fx.in(tl, lobe3, cue('a6') + 0.4, { dur: 0.4 }); lobe3.blink(tl, cue('a6:head'));
  const kN = keyPhrase(world, "_Don't_ name them", { x: 960, y: 820, size: 96 }); fx.in(tl, kN, cue("a6:Don't") - 0.1); fx.out(tl, kN, cue('a6:Just') - 0.2);
  // a coral strike over a speech bubble next to the card: "don't name / don't repeat"
  const bub = svg('g', {}); ov.appendChild(bub);
  bub.append(svg('path', { d: 'M560 330 h170 a26 26 0 0 1 26 26 v70 a26 26 0 0 1 -26 26 h-110 l-38 34 l6 -34 h-28 a26 26 0 0 1 -26 -26 v-70 a26 26 0 0 1 26 -26 z', fill: C.ink3 }),
    svg('circle', { cx: 600, cy: 391, r: 10, fill: C.paper }), svg('circle', { cx: 645, cy: 391, r: 10, fill: C.paper }), svg('circle', { cx: 690, cy: 391, r: 10, fill: C.paper }),
    svg('line', { x1: 548, y1: 470, x2: 770, y2: 318, stroke: C.coral, 'stroke-width': 14, 'stroke-linecap': 'round' }));
  gsap.set(bub, { autoAlpha: 0, svgOrigin: '655 395' });
  tl.fromTo(bub, { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, cue('a6:name') - 0.1);
  fx.out(tl, bub, cue('a6:Just') - 0.2);
  lobe3.lookTo(tl, cue('a6:name'), -1, -0.5); lobe3.squint(tl, cue('a6:look') - 0.1, 0.9, 0.35);
  const kL = keyPhrase(world, 'Look, then *let* *go*', { x: 960, y: 820, size: 96 }); fx.in(tl, kL, cue('a6:Just') - 0.08);
  tl.to(cb, { x: '+=1200', rotation: 18, autoAlpha: 0, duration: 0.7, ease: 'power3.in' }, cue('a6:let') - 0.1);
  ctx.sfx('whoosh', cue('a6:let'), { gain: 0.4 });
  lobe3.lookTo(tl, cue('a6:let') + 0.1, 1, 0); lobe3.lookTo(tl, cue('a6:go') + 0.5, 0, 0);
  fx.out(tl, kL, cue('a7') - 0.25); fx.out(tl, lobe3, cue('a7') - 0.25);

  // ------------------------------------------------------------ a7, st1-a8-st2: the stream
  const SC = { x: 960, y: 470, w: 640 };
  const scv = canvas2d(stim, { w: SC.w + 2 * PAD, h: SC.w + PAD + PADB, x: SC.x - SC.w / 2 - PAD, y: SC.y - SC.w / 2 - PAD });
  gsap.set(scv.cv, { transformOrigin: `${PAD + SC.w / 2}px ${PAD + SC.w / 2}px` });
  const SCARD = cardImg(SC.w, SC.w);
  const T0 = cue('st1') + 0.15;
  const D = Math.min(1.75, (B('st2').e - 0.25 - T0) / 40);
  const SLIST = STREAM.map((id) => [id, 'a', 470]);
  let sKey = '';
  ctx.onFrame((t) => {
    if (t < cue('a7') - 0.5 || t > B('a9').s + 1) return;
    const k = Math.floor((t - T0) / D), u = t - T0 - k * D;
    const key = t < T0 ? 'e' : k > 40 ? 'end' : `${k}:${clamp(u / 0.12).toFixed(2)}`;
    if (key === sKey) return; sKey = key;
    const g = scv.g; g.clearRect(0, 0, scv.cv.width, scv.cv.height); g.drawImage(SCARD, 0, 0);
    if (t >= T0 && k <= 40) crossDraw(g, SLIST, T0, D, t, PAD + SC.w / 2, PAD + SC.w / 2);
  });
  fx.in(tl, scv.cv, cue('a7') - 0.05, { dur: 0.45 }); ctx.sfx('pop', cue('a7') - 0.05, { gain: 0.4 });
  const lRd = label(top, 'Ready?', { x: 960, y: 862, size: 52, color: C.cyan, cls: 't-body' });
  fx.in(tl, lRd, cue('a7') + 0.05); fx.fadeOut(tl, lRd, T0 - 0.2, 0.2);
  const cnt = label(top, '1 / 40', { x: 960, y: 862, size: 48, color: C.cyan, cls: 't-body' });
  gsap.set(cnt, { autoAlpha: 0 }); tl.to(cnt, { autoAlpha: 1, duration: 0.15, ease: 'none' }, T0);
  ctx.onFrame((t) => { const s = `${clamp(Math.floor((t - T0) / D), 0, 39) + 1} / 40`; if (cnt.textContent !== s) cnt.textContent = s; });
  const lHalf = label(top, 'HALFWAY', { x: 960, y: 98, size: 48, color: C.cyan, cls: 't-mono' });
  fx.fadeIn(tl, lHalf, cue('a8') - 0.1, 0.3); fx.fadeOut(tl, lHalf, cue('a8') + 1.5, 0.3);

  // ------------------------------------------------------------ a9: the card flips away, the stack is locked
  tl.to(scv.cv, { scaleX: 0, duration: 0.3, ease: 'power2.in' }, cue('a9') + 0.05);
  tl.set(scv.cv, { autoAlpha: 0 }, cue('a9') + 0.36);
  tl.to(cnt, { autoAlpha: 0, duration: 0.2, ease: 'none' }, cue('a9') + 0.05);
  ctx.sfx('swish', cue('a9') + 0.05, { gain: 0.4 });
  const SB = backImg(230, 300);
  const stk = [imgNode(world, SB, 930, 420), imgNode(world, SB, 960, 410), imgNode(world, SB, 990, 400)];
  gsap.set(stk[0], { rotation: -8 }); gsap.set(stk[2], { rotation: 7 });
  stk.forEach((n, i) => fx.in(tl, n, cue('a9:all') - 0.1 + i * 0.08, { dur: 0.36 }));
  // padlock (sun body, paper shackle, ink keyhole)
  const lock = svg('g', {}); ov.appendChild(lock);
  const LX = 960, LY = 560;
  const shackle = svg('path', { d: `M${LX - 62} ${LY - 30} V${LY - 92} a62 62 0 0 1 124 0 V${LY - 30}`, fill: 'none', stroke: '#CFC9BC', 'stroke-width': 30, 'stroke-linecap': 'round' });
  lock.append(shackle,
    svg('rect', { x: LX - 110, y: LY - 44, width: 220, height: 176, rx: 30, fill: '#D9A514' }),
    svg('rect', { x: LX - 110, y: LY - 50, width: 212, height: 166, rx: 30, fill: C.sun }),
    svg('path', { d: `M${LX - 86} ${LY - 30} h120`, stroke: '#FFE38A', 'stroke-width': 9, 'stroke-linecap': 'round' }),
    svg('circle', { cx: LX - 4, cy: LY + 22, r: 20, fill: C.ink }),
    svg('rect', { x: LX - 13, y: LY + 26, width: 18, height: 52, rx: 8, fill: C.ink }));
  gsap.set(lock, { autoAlpha: 0, svgOrigin: `${LX} ${LY}` });
  gsap.set(shackle, { y: -34 });
  tl.fromTo(lock, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.38, ease: 'back.out(1.6)', immediateRender: false }, cue('a9:forget') - 0.15);
  tl.to(shackle, { y: 0, duration: 0.2, ease: 'power3.in' }, cue('a9:them') - 0.1);
  ctx.sfx('pop', cue('a9:forget') - 0.15, { gain: 0.4 }); ctx.sfx('thud', cue('a9:them') + 0.1, { gain: 0.45 });
  const lTe = label(top, 'TEST AT THE END', { x: 960, y: 800, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lTe, cue('a9:test') - 0.1);
  const lobe4 = Lobe(world, { x: 1680, y: 770, size: 240 }); lobe4.idle(ctx, { phase: 1.3 }); lobe4.look(-0.9, -0.3);
  fx.in(tl, lobe4, cue('a9:all') + 0.1, { dur: 0.4 }); lobe4.blink(tl, cue('a9:forget') + 0.2); lobe4.lookTo(tl, cue('a9:test'), -0.8, 0.3);
  for (const n of [...stk, lTe]) fx.out(tl, n, cue('a10') - 0.25); fx.out(tl, lock, cue('a10') - 0.25);

  // ------------------------------------------------------------ a10: three ways memory seems to fail, and the whole story
  const TX = [450, 790, 1130, 1470], TY = 430, TS = 270;
  const tiles = TX.map((x, i) => {
    const c = card(world, { x, y: TY, w: TS, h: TS, fill: i < 3 ? C.coral : C.ink3, radius: 40, rim: i < 3 ? 'rgba(255,143,133,.8)' : 'rgba(120,140,255,.35)' });
    if (i < 3) {
      const s = svgLayer(c, { w: TS, h: TS });
      s.append(svg('path', { d: `M${TS * 0.3} ${TS * 0.3} L${TS * 0.7} ${TS * 0.7} M${TS * 0.7} ${TS * 0.3} L${TS * 0.3} ${TS * 0.7}`, stroke: '#C93A31', 'stroke-width': 34, 'stroke-linecap': 'round', transform: 'translate(5 6)' }),
        svg('path', { d: `M${TS * 0.3} ${TS * 0.3} L${TS * 0.7} ${TS * 0.7} M${TS * 0.7} ${TS * 0.3} L${TS * 0.3} ${TS * 0.7}`, stroke: C.paper, 'stroke-width': 34, 'stroke-linecap': 'round' }));
    } else {
      c.appendChild(el('div', 't-display abs', { left: 0, top: '22px', width: TS + 'px', textAlign: 'center', fontSize: '220px', color: C.sun, lineHeight: 1 }, '?'));
    }
    return c;
  });
  const tAt = [cue('a10:three') - 0.1, cue('a10:ways') - 0.05, cue('a10:ways') + 0.25, cue('a10:whole') - 0.15];
  tiles.forEach((n, i) => { fx.in(tl, n, tAt[i], { dur: 0.4 }); ctx.sfx('pop', tAt[i], { gain: 0.35, pitch: i < 3 ? -2 + i : 4 }); });
  tl.to(tiles.slice(0, 3), { y: '+=10', duration: 0.12, ease: 'power2.out', yoyo: true, repeat: 1, stagger: 0.08 }, cue('a10:down') - 0.1);
  const kS = keyPhrase(world, 'Not the *whole* story', { x: 960, y: 800, size: 92 }); fx.in(tl, kS, cue('a10:why') - 0.1);
  lobe4.lookTo(tl, cue('a10:three') - 0.1, -0.9, -0.5); lobe4.squint(tl, cue('a10:down') - 0.1, 0.6, 0.4);
  lobe4.lookTo(tl, cue('a10:whole') - 0.1, -0.5, -0.6); lobe4.blink(tl, cue('a10:none'));
}
