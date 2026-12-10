// Chapter 6: a reading, just for you. READ 6 / 7, then the study as it happened (Forer).
// Lobe scans the viewer, a profile card fills line by line, a 0-5 rating with a think hold, then the camera
// pulls back: the same card on every screen. The study (a researcher, 39 students, a test, a week, identical
// profiles taken from a horoscope book, an average of 4.3 out of 5), then the mechanism: vague, kind statements
// are hollow frames that the viewer's own memories fill. Lobe hands over an empty frame.
import { W, H, C, el, svg, clamp } from '/engine/js/core.js';
import { background, place, label, keyPhrase, tag, card, thinkRing, Lobe, fx, svgLayer, camera, figure, headline, bigNumber } from '/engine/js/kit.js';
import { readsTally } from './lib/cards.js';

const INK = '#151B38';
const LINES = [
  { t: 'Outgoing… but needs alone time', beat: 'r2', at: 'r2:outgoing' },
  { t: 'Untapped ability', beat: 'r3', at: 'r3:lot' },
  { t: 'Hard on yourself', beat: 'r4', at: 'r4:hard' },
  { t: 'Likes change and variety', beat: 'r5', at: 'r5:change' },
  { t: 'Thinks for yourself', beat: 'r6', at: 'r6:proud' },
];
const CW = 1100, CH = 720, LY = (i) => 178 + i * 104;

function checkIcon(size, color = C.sun) {
  const s = svg('svg', { width: size, height: size, viewBox: '-50 -50 100 100', style: 'overflow:visible' });
  s.append(svg('circle', { r: 46, fill: color }), svg('path', { d: 'M-22 2 L-6 18 L24 -16', stroke: C.ink, 'stroke-width': 13, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  return s;
}
function pawnIcon(size, color) {
  const s = svg('svg', { width: size, height: size, viewBox: '0 0 100 100' });
  s.append(svg('path', { d: 'M14 98 C14 68 30 54 50 54 C70 54 86 68 86 98 Z', fill: color }), svg('circle', { cx: 50, cy: 30, r: 19, fill: color }));
  return s;
}
// The profile card. done=true builds the finished card (for the copies on every screen).
function profileCard(parent, x, y, done) {
  const c = card(parent, { x, y, w: CW, h: CH, fill: C.ink3, rim: 'rgba(120,140,255,.35)' });
  const av = el('div', 'abs', { left: '48px', top: '34px', width: '92px', height: '92px', borderRadius: '50%', background: 'rgba(61,220,255,.16)', overflow: 'hidden' });
  const pi = pawnIcon(92, C.cyan); pi.style.position = 'absolute'; pi.style.top = '10px'; av.appendChild(pi);
  const head = el('div', 't-display abs', { left: '166px', top: '44px', fontSize: '68px', color: C.cyan, whiteSpace: 'nowrap' }, 'Your profile');
  const rule = el('div', 'abs', { left: '48px', top: '146px', width: CW - 96 + 'px', height: '4px', background: 'rgba(141,148,184,.3)', borderRadius: '2px' });
  c.append(av, head, rule);
  c.lines = LINES.map((L, i) => {
    const ph = el('div', 'abs', { left: '136px', top: LY(i) + 30 + 'px', width: [700, 420, 460, 560, 480][i] + 'px', height: '24px', borderRadius: '12px', background: 'rgba(244,241,234,.09)' });
    const tx = el('div', 't-body abs', { left: '136px', top: LY(i) + 12 + 'px', fontSize: '54px', color: C.paper, whiteSpace: 'nowrap', lineHeight: 1.1 }, L.t);
    const ck = el('div', 'abs', { left: '46px', top: LY(i) + 14 + 'px', width: '60px', height: '60px' }); ck.appendChild(checkIcon(60));
    const bar = el('div', 'abs', { left: '0px', top: LY(i) + 10 + 'px', width: '10px', height: '68px', borderRadius: '0 6px 6px 0', background: C.sun });
    c.append(ph, tx, ck, bar);
    if (done) { gsap.set([ph, bar], { autoAlpha: 0 }); } else { gsap.set([tx, ck, bar], { autoAlpha: 0 }); }
    return { ph, tx, ck, bar };
  });
  c.parts = [av, head, rule];
  return c;
}
const STAR = (() => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 21 : 50; d += (i ? 'L' : 'M') + (50 + r * Math.cos(a)).toFixed(2) + ' ' + (54 + r * Math.sin(a)).toFixed(2) + ' '; } return d + 'Z'; })();

function horoscopeBook(w) {
  const h = w * 1.3;
  const s = svg('svg', { width: w, height: h, viewBox: '0 0 100 130', style: 'overflow:visible' });
  s.append(svg('rect', { x: 4, y: 6, width: 96, height: 124, rx: 6, fill: 'rgba(2,4,14,.45)' }),
    svg('rect', { x: 8, y: 4, width: 90, height: 122, rx: 5, fill: '#E6E1D6' }),
    svg('rect', { x: 0, y: 0, width: 92, height: 124, rx: 6, fill: '#3B2F86' }),
    svg('rect', { x: 0, y: 0, width: 12, height: 124, rx: 4, fill: '#2A2163' }),
    svg('path', { d: 'M2 2 H88', stroke: '#6E62C9', 'stroke-width': 2, 'stroke-linecap': 'round' }),
    svg('circle', { cx: 56, cy: 50, r: 22, fill: C.sun }), svg('circle', { cx: 66, cy: 43, r: 19, fill: '#3B2F86' }));
  for (const [x, y, r] of [[28, 30, 6], [80, 84, 7], [34, 94, 4.5], [76, 22, 4], [50, 104, 5]]) s.appendChild(svg('path', { d: STAR, fill: C.sun, transform: `translate(${x - r} ${y - r * 1.08}) scale(${(r * 2) / 100})` }));
  s.appendChild(svg('rect', { x: 24, y: 112, width: 56, height: 4, rx: 2, fill: '#6E62C9' }));
  return s;
}
// three memories: a party, a quiet room, a to-do list
function memParty(size) {
  const s = svg('svg', { width: size, height: size, viewBox: '0 0 100 100', style: 'overflow:visible' });
  s.append(svg('path', { d: 'M34 58 C30 72 40 80 36 96', stroke: C.paper, 'stroke-width': 2.5, fill: 'none' }), svg('path', { d: 'M64 52 C68 68 58 80 64 96', stroke: C.paper, 'stroke-width': 2.5, fill: 'none' }),
    svg('ellipse', { cx: 34, cy: 36, rx: 19, ry: 23, fill: C.coral }), svg('ellipse', { cx: 64, cy: 30, rx: 18, ry: 22, fill: C.cyan }),
    svg('path', { d: 'M24 26 C26 20 30 17 34 16', stroke: '#FF8F85', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }),
    svg('path', { d: 'M55 20 C57 14 61 11 65 10', stroke: '#A3EFFF', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }));
  for (const [x, y, r, c] of [[12, 62, 20, C.sun], [86, 60, -25, C.sun], [18, 84, 40, C.cyan], [84, 82, 10, C.coral], [50, 70, -10, C.sun]]) s.appendChild(svg('rect', { x: x - 4, y: y - 2, width: 9, height: 5, rx: 1.5, fill: c, transform: `rotate(${r} ${x} ${y})` }));
  return s;
}
function memQuiet(size) {
  const s = svg('svg', { width: size, height: size, viewBox: '0 0 100 100', style: 'overflow:visible' });
  s.append(svg('rect', { x: 8, y: 8, width: 40, height: 46, rx: 4, fill: '#1C9CC4' }), svg('rect', { x: 12, y: 12, width: 32, height: 38, rx: 2, fill: '#A3EFFF' }),
    svg('path', { d: 'M28 12 V50 M12 31 H44', stroke: '#1C9CC4', 'stroke-width': 3 }),
    svg('path', { d: 'M76 22 L90 22 L95 40 L71 40 Z', fill: C.sun }), svg('rect', { x: 81.5, y: 40, width: 3, height: 50, fill: C.mute }), svg('rect', { x: 74, y: 88, width: 18, height: 5, rx: 2, fill: C.mute }),
    svg('path', { d: 'M20 66 C20 56 30 54 38 56 C46 54 56 56 56 66 L56 92 L20 92 Z', fill: C.coral }), svg('rect', { x: 14, y: 70, width: 48, height: 18, rx: 7, fill: '#C93A31' }),
    svg('rect', { x: 18, y: 66, width: 40, height: 14, rx: 6, fill: '#FF8F85' }));
  return s;
}
function memTodo(size) {
  const s = svg('svg', { width: size, height: size, viewBox: '0 0 100 100', style: 'overflow:visible' });
  s.append(svg('rect', { x: 18, y: 8, width: 64, height: 88, rx: 6, fill: '#CFC9BC' }), svg('rect', { x: 18, y: 8, width: 62, height: 86, rx: 6, fill: C.paper }),
    svg('rect', { x: 36, y: 3, width: 28, height: 11, rx: 4, fill: C.mute }));
  [30, 50, 70].forEach((y, i) => {
    s.append(svg('rect', { x: 27, y: y - 6, width: 12, height: 12, rx: 2.5, fill: 'none', stroke: INK, 'stroke-width': 2.5 }), svg('rect', { x: 45, y: y - 2.5, width: 26 - i * 4, height: 5, rx: 2.5, fill: C.mute }));
    if (i === 0) s.appendChild(svg('path', { d: `M28 ${y} L32 ${y + 4} L40 ${y - 6}`, stroke: C.coral, 'stroke-width': 3.5, fill: 'none', 'stroke-linecap': 'round' }));
  });
  return s;
}
const wrapSVG = (parent, s, x, y) => { const w = el('div', '', { width: s.getAttribute('width') + 'px', height: s.getAttribute('height') + 'px' }); w.appendChild(s); parent.appendChild(w); place(w, x, y); return w; };

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const wall = ctx.layer('wall', 10), world = ctx.layer('world', 12), ui = ctx.layer('ui', 20);
  const cam = camera(wall);
  for (const l of [wall, world, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  const reads = readsTally(ui); reads.set(5);
  const tag6 = tag(ui, 'READ 6 / 7'); fx.fadeIn(tl, tag6, 0.3, 0.4); fx.fadeOut(tl, tag6, cue('r9') - 0.45, 0.3);
  const tagS = tag(ui, 'A REAL STUDY'); fx.fadeIn(tl, tagS, cue('r9') - 0.1, 0.4); fx.fadeOut(tl, tagS, cue('r12') - 0.4, 0.3);

  // ------------------------------------------------------------ Lobe
  const lobe = Lobe(world, { x: 1320, y: 500, size: 320 }); lobe.idle(ctx); lobe.look(-0.6, 0);
  gsap.set(lobe, { autoAlpha: 0 }); fx.in(tl, lobe, 0.25, { dur: 0.45 });
  [2.6, 9.4, 14.6, 19.0, 24.2, 29.0, 38.0, 42.2, 48.0, 52.4, 57.0, 62.8, 66.0, 70.6, 75.0, 80.4].forEach((b) => lobe.blink(tl, b));

  // ------------------------------------------------------------ r1: read six is personal; the scan
  const h6 = headline(world, 'Read *6*', { x: 620, y: 420, size: 220, width: 900 });
  fx.words(tl, h6, cue('r1') - 0.15, { stagger: 0.14 }); ctx.sfx('pop', cue('r1:six') - 0.05, { pitch: 7, gain: 0.5 });
  const kPers = keyPhrase(world, 'Personal', { x: 620, y: 640, size: 96, color: C.sun }); fx.in(tl, kPers, cue('r1:personal') - 0.15);
  fx.out(tl, h6, cue("r1:I've") - 0.3); fx.out(tl, kPers, cue("r1:I've") - 0.28);
  lobe.lookTo(tl, 0.6, -0.9, -0.2); lobe.lookTo(tl, cue('r1:personal'), -0.6, 0.3);
  // scan: Lobe centre, a sun line sweeps the viewer twice
  const scanAt = cue("r1:I've") - 0.15;
  tl.to(lobe, { x: 960, y: 470, scale: 1.05, duration: 0.6, ease: 'power3.inOut' }, scanAt - 0.2);
  const scan = svgLayer(world); world.insertBefore(scan, lobe);
  const band = svg('rect', { x: 120, y: 0, width: 1680, height: 120, fill: 'rgba(255,210,63,.10)' });
  const sl = svg('rect', { x: 120, y: 0, width: 1680, height: 6, rx: 3, fill: C.sun });
  scan.append(band, sl); gsap.set(scan, { autoAlpha: 0 });
  const sA = scanAt + 0.25, sB = cue('r1:So') - 0.1;
  tl.to(scan, { autoAlpha: 1, duration: 0.2 }, sA); tl.to(scan, { autoAlpha: 0, duration: 0.25 }, sB);
  ctx.onFrame((t) => {
    if (t < sA || t > sB + 0.3) return;
    const p = (t - sA) / (sB - sA), ph = (p * 2) % 1, down = Math.floor(p * 2) % 2 === 0;
    const k = ph < 0.5 ? 4 * ph * ph * ph : 1 - Math.pow(-2 * ph + 2, 3) / 2;
    const y = down ? 150 + k * 780 : 930 - k * 780;
    sl.setAttribute('y', y.toFixed(1)); band.setAttribute('y', (down ? y - 120 : y + 6).toFixed(1));
  });
  ctx.sfx('rise', sA, { gain: 0.3 }); ctx.sfx('shimmer', sA + 0.8, { gain: 0.25 });
  tl.to(lobe.state, { lid: 0.45, dy: 0.2, dx: 0, duration: 0.25, onUpdate: lobe.apply }, sA);
  tl.to(lobe.state, { dy: -0.4, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 1, onUpdate: lobe.apply }, sA + 0.3);
  tl.to(lobe.state, { lid: 0, duration: 0.2, onUpdate: lobe.apply }, sB);
  const kWatch = keyPhrase(world, 'Watching *you*', { x: 960, y: 880, size: 88 }); fx.in(tl, kWatch, cue('r1:watching') - 0.1); fx.out(tl, kWatch, sB);

  // ------------------------------------------------------------ r1 end – r6: the profile card fills
  const PX = 1130, PY = 500;
  const prof = profileCard(wall, PX, PY, false);
  const pIn = cue('r1:tell') - 0.2;
  tl.to(lobe, { x: 330, y: 620, scale: 0.85, duration: 0.7, ease: 'power3.inOut' }, pIn - 0.4);
  fx.in(tl, prof, pIn, { from: 0.85 }); ctx.sfx('swish', pIn, { gain: 0.45 });
  prof.parts.forEach((n, i) => fx.in(tl, n, pIn + 0.15 + i * 0.08, { dur: 0.3, y: 10 }));
  prof.lines.forEach((L, i) => { gsap.set(L.ph, { autoAlpha: 0 }); tl.fromTo(L.ph, { autoAlpha: 0, scaleX: 0, transformOrigin: '0% 50%' }, { autoAlpha: 1, scaleX: 1, duration: 0.3, ease: 'power2.out', immediateRender: false }, pIn + 0.35 + i * 0.07); });
  lobe.lookTo(tl, pIn, 1, -0.3);
  LINES.forEach((L, i) => {
    const P = prof.lines[i], at = cue(L.at) - 0.2, end = ctx.beat(L.beat).e;
    tl.to(P.ph, { autoAlpha: 0, duration: 0.15 }, at);
    tl.fromTo(P.tx, { autoAlpha: 0, x: -20 }, { autoAlpha: 1, x: 0, duration: 0.35, ease: 'power3.out', immediateRender: false }, at);
    tl.to(P.bar, { autoAlpha: 1, duration: 0.15 }, at); tl.to(P.bar, { autoAlpha: 0, duration: 0.2 }, end + 0.25);
    tl.fromTo(P.ck, { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2.5)', immediateRender: false }, end - 0.05);
    ctx.sfx('swish', at, { gain: 0.25 }); ctx.sfx('tick', end, { gain: 0.4, pitch: i * 2 });
    lobe.lookTo(tl, at, 1, -0.75 + i * 0.22); lobe.squint(tl, at + 0.1, 0.9, 0.38);
  });
  cam.to(tl, pIn + 0.5, { scale: 1.03, x: 975, y: 545 }, ctx.beat('r6').e - pIn - 0.5, 'sine.inOut');

  // ------------------------------------------------------------ r7: rate it, 0 to 5, think hold
  const r7 = cue('r7');
  // camera: card shrinks up so the scale fits under it (screen (1130, 372) at 0.72)
  const S7 = 0.72; cam.to(tl, r7 - 0.35, { scale: S7, x: (960 + PX * S7 - PX) / S7, y: (540 + PY * S7 - 372) / S7 }, 0.7, 'power3.inOut');
  const SC = { x0: 760, x1: 1500, y: 820 };
  const scale = el('div', 'layer'); world.appendChild(scale);
  const sTrack = el('div', 'abs', { left: SC.x0 + 'px', top: SC.y - 7 + 'px', width: SC.x1 - SC.x0 + 'px', height: '14px', borderRadius: '7px', background: 'rgba(244,241,234,.22)' }); scale.appendChild(sTrack);
  const nums = [0, 1, 2, 3, 4, 5].map((v) => {
    const x = SC.x0 + (v / 5) * (SC.x1 - SC.x0);
    scale.appendChild(el('div', 'abs', { left: x - 4 + 'px', top: SC.y - 22 + 'px', width: '8px', height: '44px', borderRadius: '4px', background: 'rgba(244,241,234,.5)' }));
    return label(scale, String(v), { x, y: SC.y + 66, size: 56, cls: 't-display', color: C.paper });
  });
  const knob = el('div', 'abs', { left: '0px', top: '0px', width: '56px', height: '56px', borderRadius: '50%', background: C.sun, boxShadow: '0 8px 0 #D9A514, 0 16px 28px rgba(2,4,14,.45)' }); scale.appendChild(knob);
  gsap.set(scale, { autoAlpha: 0 }); tl.fromTo(scale, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'back.out(1.5)', immediateRender: false }, cue('r7:scale') - 0.2);
  ctx.sfx('pop', cue('r7:zero') - 0.05, { gain: 0.4 }); ctx.sfx('pop', cue('r7:five') - 0.05, { gain: 0.4, pitch: 5 });
  const kA = cue('r7:how') - 0.1, scaleOut = cue('r8') - 0.35;
  ctx.onFrame((t) => {
    const k = clamp((t - kA) / 0.8), v = k * (2.5 + 1.1 * Math.sin((t - kA) * 1.1 - 0.4) * clamp((t - kA - 0.8) / 1.0) + 0 * k);
    const x = SC.x0 + (clamp(v, 0, 5) / 5) * (SC.x1 - SC.x0);
    knob.style.transform = `translate(${(x - 28).toFixed(1)}px, ${(SC.y - 28).toFixed(1)}px)`;
  });
  const r7e = ctx.beat('r7').e;
  const ring = thinkRing(world, { x: 1680, y: 820, r: 40, width: 11 }); gsap.set(ring, { autoAlpha: 0 });
  tl.to(ring, { autoAlpha: 1, duration: 0.2 }, r7e); ring.run(tl, r7e + 0.1, cue('r8') - r7e - 0.4); tl.to(ring, { autoAlpha: 0, duration: 0.2 }, cue('r8') - 0.25);
  lobe.lookTo(tl, r7, 1, 0.5); lobe.lookTo(tl, r7e, 0, 0.1, 0.4);
  tl.to(lobe.state, { lid: 0.4, duration: 0.3, onUpdate: lobe.apply }, r7e + 0.3); tl.to(lobe.state, { lid: 0, duration: 0.15, onUpdate: lobe.apply }, cue('r8') - 0.15);
  tl.to(scale, { autoAlpha: 0, y: 30, duration: 0.25, ease: 'power2.in' }, scaleOut);

  // ------------------------------------------------------------ r8: everyone got the same reading (pull back)
  const r8 = cue('r8');
  const GX = 1300, GY = 1180, copies = [], pawns = [];
  for (let j = -2; j <= 2; j++) for (let i = -3; i <= 3; i++) {
    if (i || j) { const c = profileCard(wall, PX + i * GX, PY + j * GY, true); copies.push(c); }
    const p = figure(wall, { x: PX + i * GX, y: PY + j * GY + 540, size: 300, color: (i + j) % 2 ? C.paper : '#CFC9BC' }); pawns.push(p);
  }
  wall.appendChild(prof);   // the viewer's own card stays on top
  gsap.set([...copies, ...pawns], { autoAlpha: 0 });
  cam.to(tl, r8 - 0.3, { scale: 1, x: 960 + (PX - 960), y: 540 + (PY - 540) }, 0.6, 'power3.inOut');
  const pull = cue('r8:Everyone') - 0.2;
  tl.to([...copies, ...pawns], { autoAlpha: 1, duration: 0.3 }, pull);
  cam.to(tl, pull, { scale: 0.3, x: PX, y: PY + 200 }, 2.4, 'power3.inOut');
  ctx.sfx('whoosh', pull, { gain: 0.55 }); ctx.sfx('rise', pull + 0.2, { gain: 0.3 });
  reads.mark(tl, cue('r8:Everyone'), 6); ctx.sfx('ding', cue('r8:Everyone') + 0.1, { gain: 0.4 });
  tl.to(lobe, { x: 1700, y: 850, scale: 0.5, duration: 0.7, ease: 'power3.inOut' }, r8 - 0.2);
  lobe.lookTo(tl, r8, -0.8, -0.6); lobe.surprise(tl, cue('r8:same') - 0.1, 0.8);
  const kSame = keyPhrase(world, 'The *same* reading', { x: 960, y: 890, size: 92 }); fx.in(tl, kSame, cue('r8:same') - 0.15); fx.out(tl, kSame, cue('r8:Word') - 0.2);
  const kWord = keyPhrase(world, 'Word for *word*', { x: 960, y: 890, size: 92 }); fx.in(tl, kWord, cue('r8:Word') - 0.05); fx.out(tl, kWord, cue('r9') - 0.3);
  const allTx = [prof, ...copies].flatMap((c) => c.lines.map((L) => L.tx));
  tl.to(allTx, { color: C.sun, duration: 0.25 }, cue('r8:word#2') - 0.1); ctx.sfx('shimmer', cue('r8:word#2') - 0.1, { gain: 0.4 });
  tl.to(wall, { autoAlpha: 0, duration: 0.4, ease: 'none' }, cue('r9') - 0.35);
  const shade = el('div', 'abs', { left: 0, top: 0, width: W + 'px', height: '230px', background: 'linear-gradient(180deg, rgba(10,15,36,.94) 0%, rgba(10,15,36,.8) 45%, rgba(10,15,36,0) 100%)' });
  world.insertBefore(shade, world.firstChild); gsap.set(shade, { autoAlpha: 0 });
  tl.to(shade, { autoAlpha: 1, duration: 0.6 }, pull + 0.3); tl.to(shade, { autoAlpha: 0, duration: 0.4 }, cue('r9') - 0.35);

  // ------------------------------------------------------------ r9: the study as it happened
  const r9 = cue('r9');
  lobe.lookTo(tl, r9, -1, -0.5);
  const res = figure(world, { x: 300, y: 560, size: 230, color: C.cyan });
  fx.in(tl, res, cue('r9:psychologist') - 0.2); ctx.sfx('pop', cue('r9:psychologist') - 0.15, { gain: 0.45 });
  const name = label(world, 'Bertram Forer', { x: 300, y: 730, size: 52, color: C.paper }); fx.in(tl, name, cue('r9:Bertram') - 0.1);
  const studs = [], minis = [], profs = [];
  const sAt = cue('r9:thirty-nine') - 0.2;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 13; c++) {
    const x = 720 + c * 80, y = 360 + r * 110;
    const f = figure(world, { x, y, size: 78, color: C.paper }); gsap.set(f, { autoAlpha: 0 }); fx.in(tl, f, sAt + (c + r * 2) * 0.018, { dur: 0.28, y: 12 }); studs.push(f);
    const mini = el('div', '', { width: '34px', height: '42px', borderRadius: '4px', background: C.paper, boxShadow: '2px 3px 0 rgba(2,4,14,.4)' });
    mini.append(...[0, 1, 2].map((k) => el('div', 'abs', { left: '6px', top: 8 + k * 10 + 'px', width: k === 2 ? '12px' : '22px', height: '4px', background: C.mute, borderRadius: '2px' })));
    world.appendChild(mini); place(mini, x + 26, y - 50); gsap.set(mini, { autoAlpha: 0 }); minis.push(mini);
    const pr = el('div', '', { width: '40px', height: '48px', borderRadius: '5px', background: C.ink3, boxShadow: '2px 3px 0 rgba(2,4,14,.45), inset 2px 2px 0 rgba(120,140,255,.4)' });
    const prH = el('div', 'abs', { left: '5px', top: '6px', width: '30px', height: '8px', borderRadius: '3px', background: C.cyan }); pr.appendChild(prH); pr.head = prH;
    pr.append(...[0, 1, 2].map((k) => el('div', 'abs', { left: '5px', top: 20 + k * 8 + 'px', width: k === 2 ? '16px' : '30px', height: '4px', background: 'rgba(244,241,234,.55)', borderRadius: '2px' })));
    world.appendChild(pr); place(pr, x + 26, y - 52); gsap.set(pr, { autoAlpha: 0 }); profs.push(pr);
  }
  ctx.sfx('pop', sAt, { gain: 0.4 }); ctx.sfx('pop', sAt + 0.25, { gain: 0.35, pitch: 3 });
  const l39 = label(world, '39 students', { x: 1200, y: 660, size: 56, color: C.cyan }); fx.in(tl, l39, cue('r9:students') - 0.15);
  lobe.lookTo(tl, sAt, -0.8, -0.7);
  // the test
  const test = el('div', '', { width: '150px', height: '196px', borderRadius: '10px', background: C.paper, boxShadow: '0 14px 28px rgba(2,4,14,.45), inset 3px 3px 0 #fff' });
  test.append(...[0, 1, 2, 3, 4].map((k) => el('div', 'abs', { left: '18px', top: 26 + k * 32 + 'px', width: '18px', height: '18px', borderRadius: '4px', boxShadow: `inset 0 0 0 3px ${INK}` })),
    ...[0, 1, 2, 3, 4].map((k) => el('div', 'abs', { left: '48px', top: 31 + k * 32 + 'px', width: [80, 60, 74, 50, 66][k] + 'px', height: '8px', borderRadius: '4px', background: '#CFC9BC' })));
  world.appendChild(test); place(test, 500, 430);
  fx.in(tl, test, cue('r9:personality') - 0.2, { from: 0.5 }); ctx.sfx('swish', cue('r9:personality') - 0.2, { gain: 0.4 });
  const tL = label(world, 'Test', { x: 500, y: 570, size: 52, color: C.cyan }); fx.in(tl, tL, cue('r9:test') - 0.15);
  const deal = cue('r9:test') + 0.35;
  minis.forEach((m, i) => fx.in(tl, m, deal + (i % 13) * 0.02 + Math.floor(i / 13) * 0.05, { dur: 0.22, y: 8 }));
  ctx.sfx('tick', deal, { gain: 0.3 }); ctx.sfx('tick', deal + 0.2, { gain: 0.3, pitch: 3 });
  // a week later
  const cal = el('div', '', { width: '250px', height: '200px', borderRadius: '18px', background: C.paper, overflow: 'hidden', boxShadow: '0 16px 30px rgba(2,4,14,.45)' });
  cal.appendChild(el('div', 't-display abs', { left: 0, top: 0, width: '250px', height: '64px', background: C.coral, color: C.paper, fontSize: '48px', textAlign: 'center', paddingTop: '9px' }, '1 week'));
  const days = [0, 1, 2, 3, 4, 5, 6].map((k) => { const d = el('div', 'abs', { left: 18 + (k % 4) * 56 + 'px', top: 84 + Math.floor(k / 4) * 56 + 'px', width: '44px', height: '44px', borderRadius: '8px', background: '#E3DED2' }); cal.appendChild(d); return d; });
  world.appendChild(cal); place(cal, 300, 230);
  const wkAt = cue('r9:week') - 0.35;
  tl.to([test, tL], { autoAlpha: 0, duration: 0.25 }, wkAt - 0.1);
  fx.in(tl, cal, wkAt); ctx.sfx('pop', wkAt, { gain: 0.4 });
  days.forEach((d, k) => tl.to(d, { background: C.sun, duration: 0.1 }, wkAt + 0.3 + k * 0.09));
  ctx.sfx('tick', wkAt + 0.3, { gain: 0.25 }); ctx.sfx('tick', wkAt + 0.6, { gain: 0.25, pitch: 2 }); ctx.sfx('tick', wkAt + 0.9, { gain: 0.25, pitch: 4 });
  const prAt = cue('r9:each') - 0.1;
  minis.forEach((m, i) => tl.to(m, { autoAlpha: 0, duration: 0.15 }, prAt + (i % 13) * 0.02));
  profs.forEach((p, i) => fx.in(tl, p, prAt + 0.05 + (i % 13) * 0.025 + Math.floor(i / 13) * 0.06, { dur: 0.25, y: 10 }));
  const lProf = label(world, 'A personal profile', { x: 1200, y: 660, size: 56, color: C.cyan });
  fx.out(tl, l39, prAt); fx.in(tl, lProf, prAt + 0.15);
  ctx.sfx('pop', prAt + 0.1, { gain: 0.4, pitch: 2 }); ctx.sfx('pop', prAt + 0.4, { gain: 0.35, pitch: 5 });
  lobe.lookTo(tl, wkAt, -1, -0.9); lobe.lookTo(tl, prAt, -0.8, -0.8);

  // ------------------------------------------------------------ r10: the same text, from a horoscope book
  const sameAt = cue('r10:same') - 0.1;
  profs.forEach((p) => { tl.to(p.head, { background: C.sun, duration: 0.2 }, sameAt); tl.to(p, { y: '-=12', duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, sameAt); });
  ctx.sfx('ding', sameAt, { gain: 0.4 });
  fx.out(tl, lProf, sameAt - 0.1);
  const kText = keyPhrase(world, 'The *same* text', { x: 1200, y: 690, size: 88 }); fx.in(tl, kText, sameAt);
  lobe.surprise(tl, sameAt, 0.4);
  const bkOut = cue("r10:He'd") - 0.3;
  [res, name, cal, kText, ...studs, ...profs].forEach((n, i) => tl.to(n, { autoAlpha: 0, y: '-=14', duration: 0.22, ease: 'power2.in' }, bkOut + (i % 13) * 0.01));
  const book = wrapSVG(world, horoscopeBook(300), 620, 470); gsap.set(book, { rotation: -6 });
  fx.in(tl, book, cue('r10:book') - 0.25, { from: 0.5 }); ctx.sfx('thud', cue('r10:book') - 0.1, { gain: 0.45 });
  const sheet = card(world, { x: 1260, y: 470, w: 420, h: 500, fill: C.ink3, rim: 'rgba(120,140,255,.35)' });
  sheet.appendChild(el('div', 't-display abs', { left: '34px', top: '28px', fontSize: '56px', color: C.cyan, whiteSpace: 'nowrap' }, 'Profile'));
  const sLines = [0, 1, 2, 3, 4].map((k) => { const d = el('div', 'abs', { left: '34px', top: 120 + k * 70 + 'px', width: [330, 260, 300, 220, 280][k] + 'px', height: '24px', borderRadius: '12px', background: 'rgba(244,241,234,.12)' }); sheet.appendChild(d); return d; });
  fx.in(tl, sheet, cue("r10:He'd") - 0.05);
  const strips = [0, 1, 2, 3, 4].map((k) => { const s = el('div', '', { width: '120px', height: '28px', borderRadius: '8px', background: C.paper, boxShadow: '0 6px 14px rgba(2,4,14,.4)' }); world.appendChild(s); place(s, 660, 470); gsap.set(s, { autoAlpha: 0 }); return s; });
  strips.forEach((s, k) => {
    const at = cue('r10:together') - 0.15 + k * 0.22;
    tl.fromTo(s, { autoAlpha: 0, x: 680, y: 440, rotation: -20 }, { autoAlpha: 1, x: 1060 + [165, 130, 150, 110, 140][k] - 60, y: 120 + k * 70 + 12 + 220, rotation: 0, duration: 0.5, ease: 'power2.inOut', immediateRender: false }, at);
    tl.to(s, { autoAlpha: 0, duration: 0.12 }, at + 0.5); tl.to(sLines[k], { background: C.paper, duration: 0.12 }, at + 0.48);
    ctx.sfx('swish', at, { gain: 0.2, pitch: k });
  });
  const kHoro = keyPhrase(world, 'A book of *horoscopes*', { x: 960, y: 860, size: 84 }); fx.in(tl, kHoro, cue('r10:horoscopes') - 0.2);
  lobe.lookTo(tl, cue('r10:book') - 0.2, -1, -0.6); lobe.lookTo(tl, cue('r10:together'), -0.8, -0.7);

  // ------------------------------------------------------------ r11: how well it fit: 4.3 out of 5
  const r11 = cue('r11');
  [book, sheet, kHoro].forEach((n) => fx.out(tl, n, r11 - 0.3));
  const SX = (i) => 600 + i * 180, SY = 400;
  const stars = svgLayer(world); const fills = [];
  for (let i = 0; i < 5; i++) {
    const g = svg('g', { transform: `translate(${SX(i) - 80} ${SY - 80}) scale(1.6)` });
    const id = 'stc' + i;
    g.append(svg('path', { d: STAR, fill: 'rgba(2,4,14,.4)', transform: 'translate(2 4)' }), svg('path', { d: STAR, fill: 'rgba(244,241,234,.18)' }),
      svg('clipPath', { id }, [svg('rect', { x: 0, y: 0, width: 0, height: 110 })]), svg('path', { d: STAR, fill: C.sun, 'clip-path': `url(#${id})` }));
    stars.appendChild(g); fills.push(g.querySelector('clipPath rect'));
    gsap.set(g, { opacity: 0 }); tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.25, immediateRender: false }, cue('r11:fit') - 0.3 + i * 0.07);
  }
  ctx.sfx('pop', cue('r11:fit') - 0.25, { gain: 0.4 });
  const l0 = label(world, '0', { x: 460, y: SY + 6, size: 64, cls: 't-display', color: C.mute }); fx.in(tl, l0, cue('r11:zero') - 0.1);
  const l5 = label(world, '5', { x: 1460, y: SY + 6, size: 64, cls: 't-display', color: C.mute }); fx.in(tl, l5, cue('r11:five') - 0.1);
  const avg = label(world, 'Average', { x: 960, y: 580, size: 56, color: C.cyan }); fx.in(tl, avg, cue('r11:average') - 0.15);
  const num = bigNumber(world, { x: 960, y: 720, size: 180, from: 0, to: 4.3, decimals: 1, suffix: ' / 5', color: C.sun });
  gsap.set(num, { autoAlpha: 0 }); tl.to(num, { autoAlpha: 1, duration: 0.2 }, cue('r11:four') - 0.5);
  const fv = { v: 0 }; const setF = () => { num.setValue(fv.v); fills.forEach((r, i) => r.setAttribute('width', (clamp(fv.v - i) * 100).toFixed(2))); };
  tl.to(fv, { v: 4.3, duration: 1.3, ease: 'power2.out', onUpdate: setF }, cue('r11:four') - 0.45);
  ctx.sfx('rise', cue('r11:four') - 0.5, { gain: 0.3 }); ctx.sfx('ding', cue('r11:three'), { gain: 0.45 });
  lobe.lookTo(tl, r11, -1, -0.7); lobe.lookTo(tl, cue('r11:four'), -1, -0.4); lobe.surprise(tl, cue('r11:three'), 0.5);

  // ------------------------------------------------------------ r12: vague, kind, and filled with your own life
  const r12 = cue('r12');
  [stars, l0, l5, avg, num].forEach((n) => fx.out(tl, n, r12 - 0.3));
  const BX = [420, 960, 1500], BY = 360;
  const BOXES = ['Outgoing', 'Needs alone time', 'Hard on yourself'];
  const boxes = BOXES.map((t, i) => {
    const b = el('div', '', { width: '490px', height: '320px', borderRadius: '30px', border: '6px dashed rgba(244,241,234,.55)', background: 'rgba(28,37,80,.35)' });
    const tx = el('div', 't-body abs', { left: 0, top: '22px', width: '478px', textAlign: 'center', fontSize: '52px', color: C.paper, whiteSpace: 'nowrap' }, t);
    const solid = el('div', 'abs', { left: '-6px', top: '-6px', width: '490px', height: '320px', borderRadius: '30px', boxShadow: `inset 0 0 0 6px ${C.sun}`, background: 'rgba(255,210,63,.10)', opacity: 0 });
    b.append(solid, tx); b.tx = tx; b.solid = solid;
    world.appendChild(b); place(b, BX[i], BY);
    fx.in(tl, b, cue('r12:statements') - 0.15 + i * 0.12); ctx.sfx('pop', cue('r12:statements') - 0.1 + i * 0.12, { gain: 0.35, pitch: i * 2 });
    return b;
  });
  tl.to(boxes.map((b) => b.tx), { color: C.mute, duration: 0.3 }, cue('r12:vague') - 0.1);
  boxes.forEach((b, i) => tl.to(b, { rotation: i % 2 ? 2 : -2, duration: 0.2, yoyo: true, repeat: 1, ease: 'sine.inOut' }, cue('r12:vague') + i * 0.08));
  const kVague = keyPhrase(world, 'Vague. Mostly *kind.*', { x: 960, y: 890, size: 88 });
  fx.in(tl, kVague, cue('r12:vague') - 0.1); fx.out(tl, kVague, cue('r12:Your') - 0.2);
  // your life: a strip of moments, searched
  const strip = el('div', '', { width: '1340px', height: '150px', borderRadius: '75px', background: 'rgba(28,37,80,.85)', boxShadow: 'inset 3px 3px 0 rgba(120,140,255,.3), 0 18px 34px rgba(2,4,14,.4)' });
  world.appendChild(strip); place(strip, 860, 700);
  const lLife = label(world, 'Your life', { x: 260, y: 588, size: 52, color: C.cyan }); gsap.set(lLife, { xPercent: 0 });
  const R = ctx.rng('life'); const dots = [];
  const MEM = { 2: memParty, 6: memQuiet, 9: memTodo };
  const memEls = {};
  for (let k = 0; k < 12; k++) {
    const x = 270 + k * 108, y = 700;
    if (MEM[k]) { const w = wrapSVG(world, MEM[k](104), x, y); memEls[k] = w; dots.push({ n: w, x }); }
    else { const sz = 40 + R() * 26; const d = el('div', '', { width: sz + 'px', height: sz + 'px', borderRadius: R() < 0.5 ? '50%' : '10px', background: 'rgba(141,148,184,.45)' }); world.appendChild(d); place(d, x, y, { rotation: R() * 40 - 20 }); dots.push({ n: d, x }); }
  }
  const lifeAt = cue('r12:Your') - 0.15;
  fx.in(tl, strip, lifeAt, { from: 0.9 }); fx.in(tl, lLife, lifeAt + 0.1);
  dots.forEach((d, k) => fx.in(tl, d.n, lifeAt + 0.15 + k * 0.04, { dur: 0.28, y: 10 }));
  ctx.sfx('whoosh', lifeAt, { gain: 0.4 });
  const kRest = keyPhrase(world, 'Your brain does *the* *rest*', { x: 960, y: 890, size: 84 }); fx.in(tl, kRest, cue('r12:brain') - 0.1); fx.out(tl, kRest, cue('r12:searches') - 0.15);
  // search beam
  const beam = el('div', '', { width: '150px', height: '230px', borderRadius: '40px', background: 'linear-gradient(180deg, rgba(255,210,63,0), rgba(255,210,63,.28) 30%, rgba(255,210,63,.28) 70%, rgba(255,210,63,0))', boxShadow: `inset 0 0 0 5px rgba(255,210,63,.6)` });
  world.appendChild(beam); place(beam, 200, 700); gsap.set(beam, { autoAlpha: 0 });
  const bA = cue('r12:searches') - 0.1, bB = cue('r12:finds') - 0.1;
  tl.to(beam, { autoAlpha: 1, duration: 0.2 }, bA);
  tl.fromTo(beam, { x: 200 }, { x: 1500, duration: bB - bA, ease: 'sine.inOut', immediateRender: false }, bA);
  tl.to(beam, { autoAlpha: 0, duration: 0.25 }, bB + 0.05);
  dots.forEach((d) => { const at = bA + ((d.x - 200) / 1300) * (bB - bA); if (!MEM[(d.x - 270) / 108]) tl.to(d.n, { opacity: 0.35, duration: 0.3 }, at + 0.1); else { tl.to(d.n, { scale: 1.25, duration: 0.2, ease: 'back.out(2)' }, at - 0.05); ctx.sfx('tick', at, { gain: 0.35, pitch: 3 }); } });
  const kSearch = keyPhrase(world, 'Moments that *fit*', { x: 960, y: 890, size: 84 }); fx.in(tl, kSearch, cue('r12:moments') - 0.15); fx.out(tl, kSearch, cue('r12:sentence') - 0.25);
  lobe.lookTo(tl, cue('r12:searches'), -1, -0.2); lobe.lookTo(tl, cue('r12:fit') + 0.4, 0, -0.3, 0.6);
  // finds them: the memories fly up into the frames
  const fA = cue('r12:finds') - 0.05;
  [[2, 0], [6, 1], [9, 2]].forEach(([k, bi], i) => {
    const w = memEls[k], at = fA + i * 0.18;
    tl.to(w, { x: BX[bi], y: BY + 40, scale: 1.8, duration: 0.55, ease: 'power3.inOut' }, at);
    tl.to(boxes[bi].solid, { opacity: 1, duration: 0.25 }, at + 0.45);
    tl.to(boxes[bi].tx, { color: C.paper, duration: 0.25 }, at + 0.45);
    ctx.sfx('pop', at + 0.5, { gain: 0.45, pitch: i * 3 });
  });
  const lifeOut = cue('r12:sentence') - 0.2;
  [strip, lLife].forEach((n) => fx.out(tl, n, lifeOut)); dots.forEach((d, k) => { if (!MEM[k]) tl.to(d.n, { autoAlpha: 0, duration: 0.2 }, lifeOut); });
  const feelAt = cue('r12:feel') - 0.1;
  boxes.forEach((b, i) => tl.to(b, { scale: 1.06, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out' }, feelAt + i * 0.1));
  ctx.sfx('shimmer', feelAt, { gain: 0.4 });
  const kFor = keyPhrase(world, 'Feels *written* for you', { x: 960, y: 760, size: 92 }); fx.in(tl, kFor, cue('r12:starts') - 0.1); fx.out(tl, kFor, cue('r13') - 0.2);
  lobe.lookTo(tl, fA, -0.9, -0.8);

  // ------------------------------------------------------------ r13: you did; Lobe hands over an empty frame
  const r13 = cue('r13');
  const kYou = keyPhrase(world, '*You* did', { x: 960, y: 760, size: 110 }); fx.in(tl, kYou, cue('r13:You') - 0.12); fx.out(tl, kYou, cue('r13:handed') - 0.3);
  ctx.sfx('pop', cue('r13:You') - 0.05, { gain: 0.45, pitch: 4 });
  boxes.forEach((b, i) => tl.to(b, { scale: 1.08, duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('r13:You') + i * 0.06));
  lobe.lookTo(tl, r13, -0.4, -0.2); lobe.lookTo(tl, cue('r13:You'), -0.9, -0.1);
  const hand = cue('r13:handed') - 0.45;
  boxes.forEach((b, i) => fx.out(tl, b, hand - 0.1 + i * 0.05));
  [2, 6, 9].forEach((k) => fx.out(tl, memEls[k], hand - 0.1));
  tl.to(lobe, { x: 960, y: 720, scale: 0.7, duration: 0.6, ease: 'power3.inOut' }, hand - 0.1);
  const frame = el('div', '', { width: '360px', height: '260px', borderRadius: '30px', border: `8px dashed ${C.sun}`, background: 'rgba(255,210,63,.06)' });
  world.appendChild(frame); place(frame, 960, 640); gsap.set(frame, { autoAlpha: 0 });
  tl.fromTo(frame, { autoAlpha: 0, scale: 0.25, y: 650 }, { autoAlpha: 1, scale: 0.6, y: 450, duration: 0.5, ease: 'back.out(1.6)', immediateRender: false }, cue('r13:handed') - 0.05);
  tl.to(frame, { scale: 1.4, y: 360, duration: ctx.dur - cue('r13:handed') - 0.6, ease: 'power2.inOut' }, cue('r13:handed') + 0.45);
  ctx.sfx('swish', cue('r13:handed') - 0.05, { gain: 0.45 });
  lobe.lookTo(tl, cue('r13:handed'), 0, -0.9); lobe.lookTo(tl, cue('r13:fill'), 0, 0, 0.4);
  const kFill = keyPhrase(world, 'Something to *fill* *in*', { x: 960, y: 905, size: 80 });
  fx.in(tl, kFill, cue('r13:something') - 0.1);
}
