// Chapter 7: the face you didn't pick (choice blindness, told as it happened).
// s1 "surely you know why", the table (researcher, participant, two portrait photos), the chosen photo slides
// across, the sleight of hand shown slowly (the turned-down photo is marked with a small coral dot), 3 swaps in 4
// went through, "I liked her earrings" (the handed-over face has earrings, the chosen one has none), the jam stand
// and the two-ended jar, no more than half caught, the mechanism (choice first, story after; the made-up reason looks
// exactly like the true one), and the sealed envelope comes back.
// Portraits are flat silhouettes: head-and-shoulders shapes, hair and background colours, never facial features.
import { C, el, svg } from '/engine/js/core.js';
import { background, label, keyPhrase, tag, card, Lobe, fx, svgLayer, camera, figure, arrow } from '/engine/js/kit.js';
import { envelope, readsTally } from './lib/cards.js';

// ------------------------------------------------------------------ portrait "photos" (no faces, by rule)
let PID = 0;
const PORTRAIT = {
  A: { bg: '#BFE3F0', shade: '#A6D2E3', body: '#243170', hair: '#0F1538' },   // the CHOSEN face: short hair, no earrings
  B: { bg: '#F5D6C0', shade: '#E8C1A6', body: '#5E2A4A', hair: '#24101E' },   // the TURNED-DOWN face: hair in a bun, earrings
};
// A 0-size wrapper at the photo's centre (move / scale it), an inner flipper (scaleX for turning over).
// .ears: the two ear points in px from the centre (earrings on B, bare on A).
export function portrait(parent, { kind = 'A', x = 960, y = 540, w = 200, faceUp = true, mark = true } = {}) {
  const P = PORTRAIT[kind], h = Math.round(w * 1.3), id = 'pt' + (++PID);
  const wrap = el('div', 'abs', { width: '0px', height: '0px' }); parent.appendChild(wrap); gsap.set(wrap, { x, y });
  const flipper = el('div', 'abs', { width: w + 'px', height: h + 'px', left: -w / 2 + 'px', top: -h / 2 + 'px' }); wrap.appendChild(flipper);
  const mk = () => svg('svg', { width: w, height: h, viewBox: '0 0 100 130', style: 'position:absolute;left:0;top:0;overflow:visible' });
  const frame = (s) => {
    s.appendChild(svg('rect', { x: 3, y: 5, width: 100, height: 130, rx: 5, fill: 'rgba(2,4,14,.42)' }));
    s.appendChild(svg('rect', { x: 0, y: 0, width: 100, height: 130, rx: 5, fill: C.paper }));
    s.appendChild(svg('path', { d: 'M5 0.9 H95 M0.9 5 V125', stroke: '#FFFFFF', 'stroke-width': 1.8, fill: 'none', opacity: 0.9 }));
    s.appendChild(svg('path', { d: 'M99.2 8 V125 Q99.2 129.2 95 129.2 H8', stroke: '#CFC9BC', 'stroke-width': 2, fill: 'none' }));
    if (kind === 'B' && mark) s.appendChild(svg('circle', { cx: 50, cy: 117, r: 3.8, fill: C.coral }));
  };
  const face = mk(); frame(face);
  const clip = svg('clipPath', { id }); clip.appendChild(svg('rect', { x: 7, y: 7, width: 86, height: 96, rx: 2 })); face.appendChild(clip);
  const g = svg('g', { 'clip-path': `url(#${id})` });
  g.appendChild(svg('rect', { x: 7, y: 7, width: 86, height: 96, fill: P.bg }));
  g.appendChild(svg('path', { d: 'M93 30 V103 H40 Z', fill: P.shade, opacity: 0.7 }));
  if (kind === 'A') g.appendChild(svg('path', { d: 'M31 48 C29 26 38 20 50 20 C62 20 71 26 69 48 L73 88 C64 92 36 92 27 88 Z', fill: P.hair }));   // long hair, behind
  g.appendChild(svg('path', { d: 'M12 104 C14 85 30 77 50 77 C70 77 86 85 88 104 Z', fill: P.body }));
  g.appendChild(svg('rect', { x: 43.5, y: 56, width: 13, height: 24, rx: 4, fill: P.body }));
  if (kind === 'A') {
    g.appendChild(svg('ellipse', { cx: 50, cy: 46, rx: 15, ry: 19, fill: P.body }));
    g.appendChild(svg('path', { d: 'M34 48 C30 29 40 22 51 22 C63 22 70 30 66 46 C64 39 61 35 57 34 C51 39 42 41 36 40 C35 43 34.5 45 34 48 Z', fill: P.hair }));
  } else {
    g.appendChild(svg('ellipse', { cx: 50, cy: 47, rx: 14, ry: 19, fill: P.body }));
    g.appendChild(svg('circle', { cx: 50, cy: 21, r: 9.5, fill: P.hair }));
    g.appendChild(svg('path', { d: 'M35.5 46 C34 32 41 27 50 27 C59 27 66 32 64.5 46 C61 38 39 38 35.5 46 Z', fill: P.hair }));
    g.appendChild(svg('circle', { cx: 37.6, cy: 60, r: 3.4, fill: C.sun }));
    g.appendChild(svg('circle', { cx: 62.4, cy: 60, r: 3.4, fill: C.sun }));
  }
  face.appendChild(g);
  const back = mk(); frame(back);
  const clipB = svg('clipPath', { id: id + 'b' }); clipB.appendChild(svg('rect', { x: 7, y: 7, width: 86, height: 96, rx: 2 })); back.appendChild(clipB);
  const gb = svg('g', { 'clip-path': `url(#${id}b)` }, [svg('rect', { x: 7, y: 7, width: 86, height: 96, fill: '#2A3468' })]);
  for (let i = -8; i < 10; i++) gb.appendChild(svg('path', { d: `M${i * 12} 7 L${i * 12 + 96} 103`, stroke: '#3A4682', 'stroke-width': 3 }));
  back.appendChild(gb);
  flipper.append(back, face);
  gsap.set(faceUp ? back : face, { display: 'none' });
  wrap.face = face; wrap.back = back; wrap.flipper = flipper; wrap.w = w; wrap.h = h; wrap.kind = kind;
  const ex = kind === 'A' ? 10 : 12.4;
  wrap.ears = [[-ex / 100 * w, (60 - 65) / 130 * h], [ex / 100 * w, (60 - 65) / 130 * h]];
  wrap.flip = (tl, at, toFace, dur = 0.36) => {
    tl.to(flipper, { scaleX: 0, duration: dur / 2, ease: 'power2.in' }, at);
    tl.set(toFace ? back : face, { display: 'none' }, at + dur / 2);
    tl.set(toFace ? face : back, { display: 'block' }, at + dur / 2);
    tl.to(flipper, { scaleX: 1, duration: dur / 2, ease: 'power2.out' }, at + dur / 2);
    return tl;
  };
  return wrap;
}

// Speech bubble (paper, Inter), tail pointing down at fraction tx of its width (negative = no tail).
export function bubble(parent, text, { x = 960, y = 300, size = 52, tx = 0.25, fill = C.paper, ink = C.ink, minW = 0 } = {}) {
  const n = el('div', 't-body', { padding: `${Math.round(size * 0.42)}px ${Math.round(size * 0.66)}px`, background: fill, color: ink, borderRadius: Math.round(size * 0.7) + 'px', fontSize: size + 'px',
    fontWeight: 800, whiteSpace: 'nowrap', textAlign: 'center', minWidth: minW + 'px', boxShadow: '0 16px 30px rgba(2,4,14,.45), inset 3px 3px 0 rgba(255,255,255,.7)' }, text);
  if (tx >= 0) n.appendChild(el('div', 'abs', { left: `calc(${tx * 100}% - 20px)`, top: 'calc(100% - 2px)', width: '0px', height: '0px', borderLeft: '20px solid transparent', borderRight: '20px solid transparent', borderTop: `32px solid ${fill}` }));
  parent.appendChild(n); n.classList.add('abs'); gsap.set(n, { x, y, xPercent: -50, yPercent: -50, transformOrigin: `${tx * 100}% 100%` });
  return n;
}

// ------------------------------------------------------------------ jam jars
const JAM = { cin: '#9A4A22', cinL: '#B8693A', gra: '#E8708A', graL: '#F49AAE' };
function jar(parent, { x, y, w = 150, top = 'cin', bottom = null } = {}) {
  const h = Math.round(w * 1.4);
  const wrap = el('div', 'abs', { width: '0px', height: '0px' }); parent.appendChild(wrap); gsap.set(wrap, { x, y });
  const s = svg('svg', { width: w, height: h, viewBox: '0 0 100 140', style: `position:absolute;left:${-w / 2}px;top:${-h / 2}px;overflow:visible` });
  const two = !!bottom, bodyY = 11, bodyH = two ? 118 : 126;
  s.appendChild(svg('rect', { x: 5, y: bodyY + 5, width: 92, height: bodyH, rx: 14, fill: 'rgba(2,4,14,.42)' }));
  s.appendChild(svg('rect', { x: 2, y: bodyY, width: 96, height: bodyH, rx: 14, fill: '#3B4675' }));
  const jamG = svg('g', {});
  if (two) {
    const half = (bodyH - 16) / 2;
    jamG.appendChild(svg('rect', { x: 8, y: bodyY + 6, width: 84, height: half, rx: 8, fill: JAM[top] }));
    jamG.appendChild(svg('rect', { x: 8, y: bodyY + 6, width: 84, height: 7, rx: 3, fill: JAM[top + 'L'] }));
    jamG.appendChild(svg('rect', { x: 8, y: bodyY + 10 + half, width: 84, height: half, rx: 8, fill: JAM[bottom] }));
    jamG.appendChild(svg('rect', { x: 8, y: bodyY + 10 + half, width: 84, height: 7, rx: 3, fill: JAM[bottom + 'L'] }));
    jamG.appendChild(svg('rect', { x: 2, y: bodyY + 6 + half, width: 96, height: 4, fill: C.paper, opacity: 0.85 }));
  } else {
    jamG.appendChild(svg('rect', { x: 8, y: bodyY + 16, width: 84, height: bodyH - 22, rx: 10, fill: JAM[top] }));
    jamG.appendChild(svg('rect', { x: 8, y: bodyY + 16, width: 84, height: 8, rx: 4, fill: JAM[top + 'L'] }));
  }
  s.appendChild(jamG);
  s.appendChild(svg('rect', { x: 78, y: bodyY + 6, width: 14, height: bodyH - 12, rx: 6, fill: 'rgba(2,4,14,.18)' }));
  s.appendChild(svg('rect', { x: 11, y: bodyY + 12, width: 6, height: bodyH - 28, rx: 3, fill: 'rgba(255,255,255,.55)' }));
  if (!two) {
    s.appendChild(svg('rect', { x: 18, y: 64, width: 64, height: 36, rx: 5, fill: C.paper }));
    s.appendChild(svg('circle', { cx: 50, cy: 82, r: 10, fill: JAM[top] }));
    s.appendChild(svg('path', { d: 'M50 72 Q54 66 59 67', stroke: '#3E7A3A', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }));
  }
  const lid = (y0) => svg('g', {}, [svg('rect', { x: 0, y: y0, width: 100, height: 16, rx: 4, fill: '#D9A514' }), svg('rect', { x: 0, y: y0, width: 100, height: 5, rx: 2.5, fill: '#FFE38A' }),
    ...[16, 30, 44, 58, 72, 86].map((lx) => svg('rect', { x: lx, y: y0 + 7, width: 3, height: 7, fill: '#B88A0E', opacity: 0.6 }))]);
  const topLid = lid(0); s.appendChild(topLid);
  let botLid = null; if (two) { botLid = lid(124); s.appendChild(botLid); }
  wrap.appendChild(s);
  wrap.topLid = topLid; wrap.botLid = botLid; wrap.w = w; wrap.h = h;
  return wrap;
}
// = or ≠ as flat strokes (sun), with the keyPhrase ink edge
function sign(parent, neq, x, y, size = 150) {
  const s = svg('svg', { width: size, height: size, viewBox: '-50 -50 100 100' }); s.style.overflow = 'visible';
  const d = 'M-34 -14 H34 M-34 14 H34' + (neq ? ' M16 -38 L-16 38' : '');
  s.append(svg('path', { d, stroke: '#070B1C', 'stroke-width': 22, 'stroke-linecap': 'round', fill: 'none', transform: 'translate(0 4)' }),
    svg('path', { d, stroke: C.sun, 'stroke-width': 12, 'stroke-linecap': 'round', fill: 'none' }));
  parent.appendChild(s); s.classList.add('abs'); gsap.set(s, { x, y, xPercent: -50, yPercent: -50 }); return s;
}
function spoon(parent, { x, y, color = JAM.gra, size = 220 } = {}) {
  const s = svg('svg', { width: size, height: size * 0.36, viewBox: '-60 -22 120 44' }); s.style.overflow = 'visible';
  s.appendChild(svg('path', { d: 'M-56 4 L8 0', stroke: '#CFC9BC', 'stroke-width': 8, 'stroke-linecap': 'round' }));
  s.appendChild(svg('path', { d: 'M-56 2 L8 -2', stroke: C.paper, 'stroke-width': 6, 'stroke-linecap': 'round' }));
  s.appendChild(svg('ellipse', { cx: 30, cy: 0, rx: 24, ry: 14, fill: C.paper }));
  const blob = svg('ellipse', { cx: 30, cy: -2, rx: 16, ry: 9, fill: color, opacity: 0 }); s.appendChild(blob);
  parent.appendChild(s); s.classList.add('abs'); gsap.set(s, { x, y, xPercent: -50, yPercent: -50 });
  s.blob = blob; return s;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), ui = ctx.layer('ui', 20);
  const cam = camera(world);
  for (const l of [world, lobeL, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  const reads = readsTally(ui); reads.set(6);
  const study = tag(ui, 'A real study'); fx.fadeIn(tl, study, cue('s2') - 0.2, 0.4); fx.fadeOut(tl, study, cue('s10') - 0.4, 0.3);

  // ------------------------------------------------------------ Lobe (own layer, never zoomed)
  const lobe = Lobe(lobeL, { x: 1300, y: 500, size: 300 }); lobe.idle(ctx, { amp: 8 });
  gsap.set(lobe, { scale: 1.25 }); fx.in(tl, lobe, 0.3, { dur: 0.45 }); lobe.look(-0.2, 0.1);
  [2.6, 9.4, 13.0, 17.2, 22.8, 30.6, 34.4, 39.4, 44.9, 48.9, 53.0, 57.0, 62.0, 66.0, 70.3, 75.3, 79.0].forEach((b) => lobe.blink(tl, b));
  const CORNER = { x: 1740, y: 880, scale: 0.5 };

  // ------------------------------------------------------------ s1: surely you know why
  tl.to(lobe.state, { lid: 0.28, duration: 0.3, onUpdate: lobe.apply }, 0.9);   // relaxed, confident
  const why = keyPhrase(world, '*WHY?*', { x: 600, y: 470, size: 220 });
  fx.in(tl, why, cue('s1:why') - 0.15, { dur: 0.42 }); ctx.sfx('pop', cue('s1:why') - 0.1, { gain: 0.5 });
  lobe.lookTo(tl, cue('s1:why'), -0.8, -0.2);
  tl.to(why, { rotation: -4, duration: 0.3, ease: 'power2.out' }, cue('s1:choose') - 0.1);
  tl.to(why, { rotation: 3, duration: 0.3, ease: 'power2.out' }, cue('s1:choose#2') - 0.1);
  fx.out(tl, why, cue('s1:That') - 0.15);
  const yours = keyPhrase(world, 'All *yours*', { x: 600, y: 470, size: 150 });
  fx.in(tl, yours, cue('s1:yours') - 0.25); fx.out(tl, yours, cue('s1:Right') - 0.15);
  lobe.lookTo(tl, cue('s1:yours') - 0.2, -0.1, 0.1);
  const right = keyPhrase(world, '*Right?*', { x: 600, y: 470, size: 180 });
  fx.in(tl, right, cue('s1:Right') - 0.1); fx.out(tl, right, cue('s2') - 0.35);
  tl.to(lobe.state, { lid: 0, duration: 0.15, onUpdate: lobe.apply }, cue('s1:Right') - 0.1);
  lobe.lookTo(tl, cue('s1:Right'), 0.7, -0.4, 0.18); lobe.lookTo(tl, cue('s1:Right') + 0.45, -0.7, -0.4, 0.18);
  ctx.sfx('tick', cue('s1:Right'), { gain: 0.4 });
  tl.to(lobe, { ...CORNER, duration: 0.7, ease: 'power3.inOut' }, cue('s2') - 0.5);

  // ------------------------------------------------------------ s2: the table, 120 people, two photos
  const crowd = el('div', 'layer'); world.appendChild(crowd);
  const ghosts = [[250, 500, 200], [175, 520, 180], [320, 470, 180], [110, 540, 160], [380, 445, 150]].map(([x, y, s]) => {
    const f = figure(crowd, { x, y, size: s, color: '#8D94B8' }); gsap.set(f, { opacity: 0.0 }); return f; });
  const part = figure(world, { x: 430, y: 545, size: 300, color: C.paper });
  const res = figure(world, { x: 1490, y: 545, size: 300, color: C.cyan });
  const tab = svgLayer(world);
  tab.append(
    svg('ellipse', { cx: 960, cy: 905, rx: 700, ry: 20, fill: 'rgba(2,4,14,.5)' }),
    svg('rect', { x: 360, y: 790, width: 40, height: 110, rx: 8, fill: '#3E2C21' }), svg('rect', { x: 1520, y: 790, width: 40, height: 110, rx: 8, fill: '#3E2C21' }),
    svg('rect', { x: 300, y: 760, width: 1320, height: 46, rx: 12, fill: '#4E3829' }),
    svg('rect', { x: 300, y: 600, width: 1320, height: 176, rx: 16, fill: '#6B4E3D' }),
    svg('path', { d: 'M316 602.5 H1604', stroke: '#8E6D57', 'stroke-width': 5, 'stroke-linecap': 'round' }),
  );
  const s2 = cue('s2');
  gsap.set([part, res], { autoAlpha: 0 });
  tl.fromTo(tab, { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out', immediateRender: false }, s2 - 0.1); gsap.set(tab, { autoAlpha: 0 });
  fx.in(tl, part, s2 + 0.25); fx.in(tl, res, cue('s2:researchers') - 0.2);
  ctx.sfx('swish', s2 - 0.1, { gain: 0.45 }); ctx.sfx('pop', s2 + 0.3, { gain: 0.4 }); ctx.sfx('pop', cue('s2:researchers') - 0.15, { gain: 0.4, pitch: 3 });
  const resL = label(world, 'Researcher', { x: 1490, y: 330, size: 48, color: C.cyan }); fx.in(tl, resL, cue('s2:researchers') - 0.05); fx.out(tl, resL, cue('s3') - 0.2);
  const pplL = label(world, '120 people', { x: 330, y: 330, size: 52, color: C.cyan, cls: 't-display' }); fx.in(tl, pplL, cue('s2:hundred') - 0.15); fx.out(tl, pplL, cue('s3') - 0.2);
  ghosts.forEach((f, i) => { tl.to(f, { opacity: 0.55 - i * 0.06, duration: 0.3 }, cue('s2:hundred') - 0.1 + i * 0.07); tl.to(f, { opacity: 0, duration: 0.3 }, cue('s3') - 0.3); });
  ctx.sfx('tick', cue('s2:hundred'), { gain: 0.3 });
  lobe.lookTo(tl, s2 + 0.2, -0.8, -0.5); lobe.lookTo(tl, cue('s2:researchers'), -0.4, -0.7); lobe.lookTo(tl, cue('s2:hundred'), -1, -0.6);
  // the pair, held up
  const HA = { x: 820, y: 400 }, HB = { x: 1100, y: 400 };
  const pA = portrait(world, { kind: 'A', ...HA, w: 200 }), pB = portrait(world, { kind: 'B', ...HB, w: 200 });
  gsap.set(pA, { zIndex: 3 }); gsap.set(pB, { zIndex: 2 });
  fx.in(tl, pA, cue('s2:photos') - 0.25); fx.in(tl, pB, cue('s2:photos') - 0.12);
  ctx.sfx('pop', cue('s2:photos') - 0.2, { gain: 0.45, pitch: 2 }); ctx.sfx('pop', cue('s2:photos') - 0.07, { gain: 0.45, pitch: 5 });
  const attr = keyPhrase(ui, 'More *attractive?*', { x: 960, y: 880, size: 88 });
  fx.in(tl, attr, cue('s2:more') - 0.2); fx.out(tl, attr, cue('s3') + 0.4);
  lobe.lookTo(tl, cue('s2:photos'), -0.6, -0.8); lobe.lookTo(tl, cue('s2:which'), -0.9, -0.8, 0.2); lobe.lookTo(tl, cue('s2:face') + 0.1, -0.5, -0.8, 0.2);
  tl.to(pA, { rotation: -3, duration: 0.25, yoyo: true, repeat: 1 }, cue('s2:which')); tl.to(pB, { rotation: 3, duration: 0.25, yoyo: true, repeat: 1 }, cue('s2:face'));

  // ------------------------------------------------------------ s3: the choice, slid across, "why this one?"
  // sun outline that follows A while it is chosen
  const selA = el('div', 'abs', { width: 236 + 'px', height: 296 + 'px', left: '-118px', top: '-148px', border: `9px solid ${C.sun}`, borderRadius: '22px' });
  pA.appendChild(selA); gsap.set(selA, { autoAlpha: 0 });
  const pickAt = cue('s3:choice') - 0.1;
  tl.fromTo(selA, { autoAlpha: 0, scale: 1.25 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, pickAt);
  tl.to(part, { y: '-=16', duration: 0.15, yoyo: true, repeat: 1, ease: 'power2.out' }, pickAt - 0.1);
  tl.to(pB, { opacity: 0.55, duration: 0.3 }, pickAt);
  ctx.sfx('ding', pickAt + 0.05, { gain: 0.35 });
  const TBL = { p: { x: 640, y: 690 }, r: { x: 1290, y: 690 }, s: 0.65 };
  // B goes face down to the researcher's side; A goes to the researcher and is slid across
  pB.flip(tl, cue('s3:researcher') - 0.2, false);
  tl.to(pB, { x: TBL.r.x + 40, y: TBL.r.y, scale: TBL.s, opacity: 1, duration: 0.55, ease: 'power3.inOut' }, cue('s3:researcher') - 0.05);
  tl.to(selA, { autoAlpha: 0, duration: 0.2 }, cue('s3:slid') - 0.3);
  tl.to(pA, { x: TBL.r.x - 110, y: TBL.r.y, scale: TBL.s, duration: 0.5, ease: 'power3.inOut' }, cue('s3:slid') - 0.25);
  tl.to(pA, { x: TBL.p.x, duration: 0.8, ease: 'power3.inOut' }, cue('s3:across') - 0.25);
  ctx.sfx('swish', cue('s3:across') - 0.2, { gain: 0.5 });
  tl.to(selA, { autoAlpha: 1, duration: 0.25 }, cue('s3:table'));
  const whyB = bubble(world, 'Why this one?', { x: 1390, y: 290, size: 54, tx: 0.72 });
  fx.in(tl, whyB, cue('s3:why') - 0.2, { y: 10 }); ctx.sfx('pop', cue('s3:why') - 0.15, { gain: 0.45, pitch: 4 });
  fx.out(tl, whyB, cue('s4') - 0.2);
  lobe.lookTo(tl, pickAt, -0.9, -0.7); lobe.lookTo(tl, cue('s3:across'), -1, -0.3, 0.6); lobe.lookTo(tl, cue('s3:why'), -0.5, -0.8);

  // ------------------------------------------------------------ s4: the sleight of hand, slowly
  const s4 = cue('s4');
  tl.to(selA, { autoAlpha: 0, duration: 0.2 }, s4 - 0.1);
  tl.to(pA, { x: HA.x, y: HA.y, scale: 1, duration: 0.55, ease: 'power3.inOut' }, s4);
  tl.to(pB, { x: HB.x, y: HB.y, scale: 1, duration: 0.55, ease: 'power3.inOut' }, s4 + 0.05);
  pB.flip(tl, s4 + 0.35, true);
  ctx.sfx('swish', s4, { gain: 0.35 });
  tl.to(selA, { autoAlpha: 1, duration: 0.25 }, cue('s4:turns') - 0.05); ctx.sfx('tick', cue('s4:turns'), { gain: 0.35 });
  // the hand (researcher's: cyan sleeve), under the cards
  const HX = 1262, HY = 700;
  const hand = svg('svg', { width: 420, height: 220, viewBox: '0 0 420 220' }); hand.style.overflow = 'visible';
  hand.append(svg('ellipse', { cx: 200, cy: 196, rx: 170, ry: 14, fill: 'rgba(2,4,14,.35)' }),
    svg('rect', { x: 290, y: 70, width: 200, height: 110, rx: 30, fill: '#1C9CC4' }),
    svg('rect', { x: 290, y: 70, width: 200, height: 18, rx: 9, fill: C.cyan, opacity: 0.8 }),
    svg('path', { d: 'M300 80 C250 64 160 62 110 82 C84 92 84 128 110 140 C160 160 250 162 300 160 Z', fill: '#A3EFFF' }),
    svg('path', { d: 'M150 82 C130 76 110 80 110 92', stroke: '#E6FBFF', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }));
  world.appendChild(hand); hand.classList.add('abs'); gsap.set(hand, { x: HX + 40, y: HY + 10, xPercent: -50, yPercent: -50, zIndex: 1, autoAlpha: 0 });
  const thumb = svg('svg', { width: 120, height: 80, viewBox: '0 0 120 80' }); thumb.style.overflow = 'visible';
  thumb.append(svg('path', { d: 'M110 40 C90 18 50 14 24 24 C8 30 8 50 24 56 C50 66 90 62 110 40 Z', fill: '#A3EFFF' }), svg('path', { d: 'M40 24 C30 26 22 30 20 38', stroke: '#E6FBFF', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }));
  world.appendChild(thumb); thumb.classList.add('abs'); gsap.set(thumb, { x: HX + 55, y: HY + 52, xPercent: -50, yPercent: -50, zIndex: 9, autoAlpha: 0 });
  const downAt = cue('s4:with') - 0.15;
  pA.flip(tl, downAt, false); pB.flip(tl, downAt + 0.08, false);
  ctx.sfx('swish', downAt, { gain: 0.35, pitch: 2 });
  tl.to(selA, { autoAlpha: 0, duration: 0.2 }, downAt);
  const stackAt = downAt + 0.35;
  tl.to(pA, { x: HX - 14, y: HY - 14, scale: TBL.s, duration: 0.5, ease: 'power3.inOut' }, stackAt);
  tl.to(pB, { x: HX + 14, y: HY + 8, scale: TBL.s, duration: 0.5, ease: 'power3.inOut' }, stackAt + 0.04);
  tl.fromTo(hand, { autoAlpha: 0, x: HX + 260 }, { autoAlpha: 1, x: HX + 40, duration: 0.45, ease: 'power3.out', immediateRender: false }, stackAt + 0.1);
  tl.fromTo(thumb, { autoAlpha: 0, x: HX + 275 }, { autoAlpha: 1, x: HX + 55, duration: 0.45, ease: 'power3.out', immediateRender: false }, stackAt + 0.12);
  const zoomAt = stackAt + 0.2;
  cam.to(tl, zoomAt, { x: 1200, y: 640, scale: 1.65 }, 0.9);
  // the cross: A (the chosen one) slips down and away, B (coral dot) slides up into its place
  const crossAt = cue('s4:sleight') - 0.1;
  tl.set(pB, { zIndex: 4 }, crossAt);
  tl.set(pA, { zIndex: 0 }, crossAt);
  tl.to(pA, { x: HX + 150, y: HY + 20, rotation: 6, duration: 1.1, ease: 'power2.inOut' }, crossAt);
  tl.to(pA, { autoAlpha: 0, duration: 0.35 }, crossAt + 0.8);
  tl.to(pB, { x: HX - 14, y: HY - 14, duration: 1.1, ease: 'power2.inOut' }, crossAt + 0.05);
  ctx.sfx('swish', crossAt, { gain: 0.4, pitch: -2 }); ctx.sfx('swish', crossAt + 0.55, { gain: 0.3, pitch: 1 });
  const sleight = keyPhrase(ui, 'Sleight of *hand*', { x: 960, y: 890, size: 88 });
  fx.in(tl, sleight, cue('s4:sleight') - 0.2); fx.out(tl, sleight, cue('s4:handed') - 0.1);
  // back out; B slides across and turns over: the face they turned down
  const outAt = cue('s4:they') - 0.15;
  cam.to(tl, outAt, { x: 960, y: 540, scale: 1 }, 0.8);
  tl.to([hand, thumb], { x: '+=300', autoAlpha: 0, duration: 0.45, ease: 'power2.in' }, outAt + 0.1);
  tl.to(pB, { x: TBL.p.x, y: TBL.p.y, rotation: 0, duration: 0.8, ease: 'power3.inOut' }, cue('s4:handed') - 0.05);
  ctx.sfx('swish', cue('s4:handed'), { gain: 0.5 });
  pB.flip(tl, cue('s4:other') - 0.15, true);
  tl.to(pB, { y: 650, scale: 0.85, duration: 0.4, ease: 'back.out(1.6)' }, cue('s4:other') + 0.15);
  const selB = el('div', 'abs', { width: 236 + 'px', height: 296 + 'px', left: '-118px', top: '-148px', border: `9px solid ${C.coral}`, borderRadius: '22px' });
  pB.appendChild(selB); gsap.set(selB, { autoAlpha: 0 });
  tl.fromTo(selB, { autoAlpha: 0, scale: 1.25 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, cue('s4:photo') - 0.05);
  ctx.sfx('thud', cue('s4:photo'), { gain: 0.45 });
  const down = label(world, 'Turned down', { x: 930, y: 520, size: 56, color: C.coral, cls: 't-display' });
  fx.in(tl, down, cue('s4:turned') - 0.25);
  lobe.lookTo(tl, downAt, -0.5, -0.5); lobe.lookTo(tl, crossAt, -0.6, -0.3); lobe.squint(tl, crossAt + 0.1, 0.9, 0.4);
  lobe.lookTo(tl, cue('s4:handed'), -1, -0.4, 0.5); lobe.surprise(tl, cue('s4:photo'), 0.7);

  // ------------------------------------------------------------ s5: 3 swaps in 4 went straight through
  const s5 = cue('s5');
  const tableOut = s5 - 0.3;
  [tab, part, res, pB, down].forEach((n) => tl.to(n, { autoAlpha: 0, duration: 0.3 }, tableOut));
  const IX = [390, 770, 1150, 1530], IY = 430;
  const icons = IX.map((x, i) => {
    const c = card(world, { x, y: IY, w: 300, h: 300, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 30 });
    const a = portrait(c, { kind: 'A', x: 82, y: 168, w: 100 }); const b = portrait(c, { kind: 'B', x: 218, y: 168, w: 100 });
    const sw = svg('svg', { width: 300, height: 300, viewBox: '0 0 300 300', style: 'position:absolute;left:0;top:0;overflow:visible' });
    sw.append(svg('path', { d: 'M96 76 Q150 28 204 76', fill: 'none', stroke: C.sun, 'stroke-width': 8, 'stroke-linecap': 'round' }),
      svg('path', { d: 'M186 58 L206 78 L180 86', fill: 'none', stroke: C.sun, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
    c.appendChild(sw);
    const at = s5 + 0.05 + i * 0.12; fx.in(tl, c, at, { dur: 0.35 }); ctx.sfx('pop', at + 0.05, { gain: 0.35, pitch: i * 2 });
    return c;
  });
  const noticeAt = cue('s5:noticed') - 0.1;
  const outlines = icons.map((c, i) => { const o = el('div', 'abs', { left: '-10px', top: '-10px', width: '320px', height: '320px', borderRadius: '36px', border: `8px solid ${i < 3 ? C.coral : C.mint}` }); c.appendChild(o); gsap.set(o, { autoAlpha: 0 }); tl.to(o, { autoAlpha: 1, duration: 0.2 }, noticeAt + i * 0.1); return o; });
  const brk = svgLayer(world); brk.appendChild(svg('path', { d: 'M250 640 V660 H1290 V640', fill: 'none', stroke: C.coral, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  gsap.set(brk, { autoAlpha: 0 }); tl.to(brk, { autoAlpha: 1, duration: 0.25 }, noticeAt + 0.1);
  const unn = label(world, 'Unnoticed', { x: 770, y: 712, size: 56, color: C.coral, cls: 't-display' }); fx.in(tl, unn, noticeAt + 0.1);
  const caught = label(world, 'Caught', { x: 1530, y: 712, size: 56, color: C.mint, cls: 't-display' }); fx.in(tl, caught, noticeAt + 0.4);
  ctx.sfx('tick', noticeAt, { gain: 0.35 });
  const r34 = keyPhrase(world, '*3* in 4', { x: 960, y: 860, size: 110 }); fx.in(tl, r34, cue('s5:three') - 0.2); fx.out(tl, r34, cue('s6') - 0.25);
  // "straight through": a sun streak passes through each of the three
  const streaks = svgLayer(world);
  IX.slice(0, 3).forEach((x, i) => {
    const p = svg('path', { d: `M${x - 170} ${IY + 168} L${x + 170} ${IY + 168}`, stroke: C.sun, 'stroke-width': 8, 'stroke-linecap': 'round', fill: 'none' });
    const hd = svg('path', { d: `M${x + 146} ${IY + 150} L${x + 172} ${IY + 168} L${x + 146} ${IY + 186}`, stroke: C.sun, 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' });
    streaks.append(p, hd); gsap.set(hd, { autoAlpha: 0 });
    const at = cue('s5:straight') - 0.15 + i * 0.16; fx.draw(tl, p, at, 0.3); tl.to(hd, { autoAlpha: 1, duration: 0.1 }, at + 0.25);
  });
  ctx.sfx('whoosh', cue('s5:straight') - 0.1, { gain: 0.4 });
  lobe.lookTo(tl, s5, -0.9, -0.6); lobe.lookTo(tl, noticeAt + 0.3, -0.2, -0.8); lobe.squint(tl, cue('s5:three'), 0.6, 0.35);
  const iconsOut = cue('s6') - 0.25;
  [...icons, brk, unn, caught, streaks].forEach((n) => fx.out(tl, n, iconsOut));

  // ------------------------------------------------------------ s6: "I liked her earrings!"
  const s6 = cue('s6');
  const man = figure(world, { x: 330, y: 610, size: 300, color: C.paper }); gsap.set(man, { autoAlpha: 0 }); fx.in(tl, man, s6 + 0.05);
  const gB = portrait(world, { kind: 'B', x: 790, y: 520, w: 240 }); fx.in(tl, gB, s6 + 0.15);
  const gBo = el('div', 'abs', { width: 276 + 'px', height: 348 + 'px', left: '-138px', top: '-174px', border: `9px solid ${C.coral}`, borderRadius: '24px' }); gB.appendChild(gBo);
  const handed = label(world, 'Handed over', { x: 790, y: 735, size: 52, color: C.coral, cls: 't-display' }); fx.in(tl, handed, s6 + 0.3);
  ctx.sfx('pop', s6 + 0.1, { gain: 0.4 });
  const anyway = keyPhrase(world, 'Explained it *anyway*', { x: 960, y: 900, size: 80 }); fx.in(tl, anyway, cue('s6:explained') - 0.15); fx.out(tl, anyway, cue('s6:One') - 0.2);
  const said = bubble(world, 'I liked her earrings!', { x: 690, y: 240, size: 54, tx: 0.16 });
  fx.in(tl, said, cue('s6:said') - 0.15, { y: 12 }); ctx.sfx('pop', cue('s6:said') - 0.1, { gain: 0.45, pitch: 3 });
  const earL = svgLayer(world);
  const earRings = gB.ears.map(([dx, dy]) => { const c = svg('circle', { cx: 790 + dx, cy: 520 + dy, r: 20, fill: 'none', stroke: C.sun, 'stroke-width': 6 }); earL.appendChild(c); gsap.set(c, { autoAlpha: 0 }); return c; });
  earRings.forEach((c, i) => tl.fromTo(c, { autoAlpha: 0, attr: { r: 40 } }, { autoAlpha: 1, attr: { r: 20 }, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, cue('s6:earrings') - 0.05 + i * 0.08));
  ctx.sfx('shimmer', cue('s6:earrings'), { gain: 0.35 });
  const gA = portrait(world, { kind: 'A', x: 1330, y: 520, w: 240 }); fx.in(tl, gA, cue('s6:woman') - 0.15);
  world.appendChild(earL);   // rings above both photos
  const gAo = el('div', 'abs', { width: 276 + 'px', height: 348 + 'px', left: '-138px', top: '-174px', border: `9px solid ${C.sun}`, borderRadius: '24px' }); gA.appendChild(gAo);
  const picked = label(world, 'Actually picked', { x: 1330, y: 735, size: 52, color: C.sun, cls: 't-display' }); fx.in(tl, picked, cue('s6:actually') - 0.15);
  ctx.sfx('pop', cue('s6:woman') - 0.1, { gain: 0.45, pitch: 6 });
  const noneAt = cue('s6:wasn\'t') - 0.1;
  const bare = gA.ears.map(([dx, dy]) => { const c = svg('circle', { cx: 1330 + dx, cy: 520 + dy, r: 20, fill: 'none', stroke: C.coral, 'stroke-width': 7, 'stroke-dasharray': '9 6' }); earL.appendChild(c); gsap.set(c, { autoAlpha: 0 }); return c; });
  bare.forEach((c, i) => tl.fromTo(c, { autoAlpha: 0, attr: { r: 40 } }, { autoAlpha: 1, attr: { r: 20 }, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, noneAt + i * 0.08));
  const lines = svg('path', { d: `M1330 268 L${1330 + gA.ears[0][0]} ${520 + gA.ears[0][1] - 22} M1330 268 L${1330 + gA.ears[1][0]} ${520 + gA.ears[1][1] - 22}`, stroke: C.coral, 'stroke-width': 4, 'stroke-linecap': 'round', fill: 'none', opacity: 0.85 });
  earL.appendChild(lines); gsap.set(lines, { autoAlpha: 0 }); tl.to(lines, { autoAlpha: 1, duration: 0.2 }, noneAt + 0.15);
  const noE = label(world, 'No earrings', { x: 1330, y: 238, size: 56, color: C.coral, cls: 't-display' }); fx.in(tl, noE, noneAt);
  ctx.sfx('thud', noneAt + 0.1, { gain: 0.4 });
  lobe.lookTo(tl, s6 + 0.2, -1, -0.5); lobe.lookTo(tl, cue('s6:earrings'), -1, -0.7); lobe.lookTo(tl, cue('s6:woman'), -0.6, -0.7); lobe.surprise(tl, noneAt + 0.1, 0.7);
  const s6out = cue('s7') - 0.3;
  [man, gB, handed, said, earL, gA, picked, noE].forEach((n) => fx.out(tl, n, s6out));

  // ------------------------------------------------------------ s7: the jam stand
  const s7 = cue('s7');
  const shelves = svgLayer(world);
  const shelf = (x0) => { const g = svg('g', {}); g.appendChild(svg('rect', { x: x0, y: 300, width: 230, height: 470, rx: 10, fill: '#161E44' }));
    for (let r = 0; r < 4; r++) { g.appendChild(svg('rect', { x: x0, y: 400 + r * 110, width: 230, height: 10, fill: '#2A3468' }));
      for (let k = 0; k < 4; k++) g.appendChild(svg('rect', { x: x0 + 18 + k * 52, y: 356 + r * 110, width: 38, height: 44, rx: 6, fill: ['#2F3B70', '#3A2E5C', '#2A4A5E', '#4A3A4E'][(r + k) % 4] })); }
    return g; };
  shelves.append(shelf(110), shelf(1580));
  gsap.set(shelves, { autoAlpha: 0 }); tl.to(shelves, { autoAlpha: 0.75, duration: 0.5 }, cue('s7:supermarket') - 0.3);
  const seller = figure(world, { x: 960, y: 525, size: 230, color: C.cyan }); gsap.set(seller, { autoAlpha: 0 });
  const stand = svgLayer(world);
  stand.append(svg('rect', { x: 500, y: 250, width: 18, height: 400, fill: '#3E2C21' }), svg('rect', { x: 1402, y: 250, width: 18, height: 400, fill: '#3E2C21' }));
  for (let i = 0; i < 8; i++) stand.appendChild(svg('rect', { x: 470 + i * 122.5, y: 200, width: 122.5, height: 80, fill: i % 2 ? C.paper : '#1C9CC4' }));
  for (let i = 0; i < 8; i++) stand.appendChild(svg('path', { d: `M${470 + i * 122.5} 279 a61.25 30 0 0 0 122.5 0 Z`, fill: i % 2 ? C.paper : '#1C9CC4' }));
  stand.appendChild(svg('rect', { x: 470, y: 192, width: 980, height: 14, rx: 7, fill: '#D9A514' }));
  stand.append(svg('ellipse', { cx: 960, cy: 846, rx: 520, ry: 16, fill: 'rgba(2,4,14,.5)' }),
    svg('rect', { x: 480, y: 655, width: 960, height: 180, rx: 12, fill: '#4E3829' }),
    svg('rect', { x: 460, y: 618, width: 1000, height: 44, rx: 12, fill: '#6B4E3D' }),
    svg('path', { d: 'M474 621 H1446', stroke: '#8E6D57', 'stroke-width': 5, 'stroke-linecap': 'round' }));
  gsap.set(stand, { autoAlpha: 0 });
  tl.fromTo(stand, { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out', immediateRender: false }, s7 - 0.1);
  fx.in(tl, seller, cue('s7:team') - 0.1);
  ctx.sfx('swish', s7 - 0.1, { gain: 0.45 });
  const J1 = { x: 760, y: 512 }, J2 = { x: 1160, y: 512 };
  const jar1 = jar(world, { ...J1, w: 150, top: 'cin' }), jar2 = jar(world, { ...J2, w: 150, top: 'gra' });
  fx.in(tl, jar1, cue('s7:jam-tasting') - 0.15); fx.in(tl, jar2, cue('s7:jam-tasting') + 0.0);
  ctx.sfx('pop', cue('s7:jam-tasting') - 0.1, { gain: 0.45, pitch: 2 }); ctx.sfx('pop', cue('s7:jam-tasting') + 0.05, { gain: 0.45, pitch: 5 });
  const lCin = label(world, 'Cinnamon apple', { x: 760, y: 745, size: 48, color: C.cyan }); fx.in(tl, lCin, cue('s7:stand') - 0.1);
  const lGra = label(world, 'Grapefruit', { x: 1160, y: 745, size: 48, color: C.cyan }); fx.in(tl, lGra, cue('s7:stand') + 0.05);
  const taster = figure(world, { x: 300, y: 560, size: 280, color: C.paper }); gsap.set(taster, { autoAlpha: 0 }); fx.in(tl, taster, cue('s7:supermarket') + 0.3);
  // taste two, pick one, taste again
  tl.to(jar1, { y: J1.y - 26, duration: 0.15, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('s7:two') - 0.05);
  tl.to(jar2, { y: J2.y - 26, duration: 0.15, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('s7:jams') - 0.05);
  ctx.sfx('tick', cue('s7:two'), { gain: 0.35 }); ctx.sfx('tick', cue('s7:jams'), { gain: 0.35, pitch: 3 });
  const fav = el('div', 'abs', { width: '210px', height: '262px', left: '-105px', top: '-131px', border: `9px solid ${C.sun}`, borderRadius: '26px' }); jar1.appendChild(fav); gsap.set(fav, { autoAlpha: 0 });
  tl.fromTo(fav, { autoAlpha: 0, scale: 1.25 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, cue('s7:favorite') - 0.1);
  tl.to(jar2, { opacity: 0.5, duration: 0.3 }, cue('s7:favorite'));
  ctx.sfx('ding', cue('s7:favorite'), { gain: 0.35 });
  const sp1 = spoon(world, { x: 620, y: 420, color: JAM.cin, size: 200 }); gsap.set(sp1, { autoAlpha: 0, rotation: 20 });
  const tAgain = cue('s7:taste#2') - 0.2;
  tl.to(sp1, { autoAlpha: 1, duration: 0.15 }, tAgain);
  tl.fromTo(sp1, { x: 640, y: 380 }, { x: 742, y: 430, duration: 0.35, ease: 'power2.inOut', immediateRender: false }, tAgain);
  tl.to(sp1.blob, { opacity: 1, duration: 0.1 }, tAgain + 0.35);
  tl.to(sp1, { x: 430, y: 470, rotation: 0, duration: 0.5, ease: 'power2.inOut' }, tAgain + 0.45);
  tl.to(sp1, { autoAlpha: 0, duration: 0.2 }, tAgain + 0.95);
  tl.to(taster, { y: 545, duration: 0.15, yoyo: true, repeat: 1, ease: 'power2.out' }, tAgain + 0.9);
  const because = bubble(world, 'Because…', { x: 380, y: 300, size: 54, tx: 0.3 });
  fx.in(tl, because, cue('s7:why') - 0.2, { y: 10 }); ctx.sfx('pop', cue('s7:why') - 0.15, { gain: 0.4, pitch: 4 });
  lobe.lookTo(tl, s7 + 0.3, -0.8, -0.8); lobe.lookTo(tl, cue('s7:Taste'), -1, -0.5); lobe.lookTo(tl, cue('s7:favorite'), -1, -0.6); lobe.lookTo(tl, cue('s7:why'), -1, -0.8);

  // ------------------------------------------------------------ s8: a lid at both ends
  const s8 = cue('s8');
  fx.out(tl, because, s8 - 0.2);
  const dimAt = s8 - 0.1;
  [stand, shelves, seller, taster, jar1, jar2, lCin, lGra].forEach((n) => tl.to(n, { autoAlpha: 0, duration: 0.3 }, dimAt));
  const BJ = { x: 860, y: 480 };
  const big = jar(world, { ...BJ, w: 250, top: 'cin', bottom: 'gra' });   // 250 x 350: top half centre ~ y 405, bottom ~ 565
  fx.in(tl, big, s8 + 0.05, { from: 0.6 }); ctx.sfx('whoosh', s8, { gain: 0.45 });
  const topY = BJ.y - 75, botY = BJ.y + 80;
  const bCin = label(world, 'Cinnamon apple', { x: 1310, y: topY, size: 52, color: C.cyan }); fx.in(tl, bCin, s8 + 0.3);
  const bGra = label(world, 'Grapefruit', { x: 1310, y: botY, size: 52, color: C.cyan }); fx.in(tl, bGra, s8 + 0.4);
  const lidR = svgLayer(world);
  const lidRing = (yy, at) => { const r = svg('rect', { x: BJ.x - 150, y: yy - 30, width: 300, height: 60, rx: 22, fill: 'none', stroke: C.sun, 'stroke-width': 7 }); lidR.appendChild(r); gsap.set(r, { autoAlpha: 0 });
    tl.fromTo(r, { autoAlpha: 0, scale: 1.2, transformOrigin: `${BJ.x}px ${yy}px` }, { autoAlpha: 1, scale: 1, duration: 0.25, ease: 'back.out(2)', immediateRender: false }, at); tl.to(r, { autoAlpha: 0, duration: 0.25 }, cue('s8:and') - 0.25); };
  lidRing(BJ.y - 175 + 11, cue('s8:lid') - 0.1); lidRing(BJ.y + 175 - 11, cue('s8:both') - 0.05);
  ctx.sfx('tick', cue('s8:lid'), { gain: 0.4 }); ctx.sfx('tick', cue('s8:both'), { gain: 0.4, pitch: 3 });
  const both = keyPhrase(world, 'A lid at *both* ends', { x: 960, y: 900, size: 84 }); fx.in(tl, both, cue('s8:lid') - 0.2); fx.out(tl, both, cue('s8:second') - 0.1);
  // turn it over: the other jam is on top now
  const turnAt = cue('s8:and') - 0.05;
  tl.to(big, { rotation: 180, duration: 0.9, ease: 'power3.inOut' }, turnAt);
  tl.to(bCin, { y: botY, duration: 0.9, ease: 'power3.inOut' }, turnAt); tl.to(bGra, { y: topY, duration: 0.9, ease: 'power3.inOut' }, turnAt);
  ctx.sfx('swish', turnAt, { gain: 0.5 });
  // second taste from the top (the grapefruit half): the lid on top (originally the bottom one) comes off, a spoon dips in
  const lidOff = cue('s8:came') - 0.25;
  tl.to(big.botLid, { y: 60, opacity: 0, duration: 0.35, ease: 'power2.in' }, lidOff);
  const sp2 = spoon(world, { x: 560, y: 240, color: JAM.gra, size: 230 }); gsap.set(sp2, { autoAlpha: 0, rotation: 35 });
  tl.to(sp2, { autoAlpha: 1, duration: 0.15 }, lidOff + 0.2);
  tl.to(sp2, { x: 790, y: 300, duration: 0.4, ease: 'power2.inOut' }, lidOff + 0.2);
  tl.to(sp2.blob, { opacity: 1, duration: 0.1 }, lidOff + 0.6);
  tl.to(sp2, { x: 520, y: 260, rotation: 10, duration: 0.5, ease: 'power2.inOut' }, lidOff + 0.7);
  ctx.sfx('tick', lidOff + 0.55, { gain: 0.35, pitch: 5 });
  const graRing = el('div', 'abs', { width: '266px', height: '150px', left: '-133px', top: '-4px', border: `8px solid ${C.coral}`, borderRadius: '24px' });
  big.appendChild(graRing); gsap.set(graRing, { autoAlpha: 0 });   // drawn in the jar's (rotated) frame: sits on the half now at the top
  tl.fromTo(graRing, { autoAlpha: 0, scale: 1.2 }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, cue('s8:turned') - 0.15);
  const tdown = label(world, 'Turned down', { x: 1310, y: topY + 75, size: 52, color: C.coral, cls: 't-display' }); fx.in(tl, tdown, cue('s8:turned') - 0.1);
  ctx.sfx('thud', cue('s8:turned'), { gain: 0.4 });
  lobe.lookTo(tl, s8 + 0.1, -1, -0.6); lobe.lookTo(tl, turnAt, -1, -0.7); lobe.surprise(tl, cue('s8:turned'), 0.6);

  // ------------------------------------------------------------ s9: different flavours, no more than half caught
  const s9 = cue('s9');
  [big, bCin, bGra, sp2, tdown, lidR].forEach((n) => fx.out(tl, n, s9 - 0.25));
  const K1 = { x: 620, y: 330 }, K2 = { x: 1300, y: 330 };
  const kj1 = jar(world, { ...K1, w: 150, top: 'cin' }), kj2 = jar(world, { ...K2, w: 150, top: 'gra' });
  fx.in(tl, kj1, cue('s9:flavors') - 0.15); fx.in(tl, kj2, cue('s9:flavors') + 0.0);
  ctx.sfx('pop', cue('s9:flavors') - 0.1, { gain: 0.4, pitch: 2 }); ctx.sfx('pop', cue('s9:flavors') + 0.05, { gain: 0.4, pitch: 5 });
  const neq = sign(world, true, 960, 330); fx.in(tl, neq, cue('s9:different') - 0.15);
  const k1L = label(world, 'Cinnamon apple', { x: 620, y: 500, size: 52, color: C.cyan }); fx.in(tl, k1L, cue('s9:cinnamon') - 0.15);
  const k2L = label(world, 'Grapefruit', { x: 1300, y: 500, size: 52, color: C.cyan }); fx.in(tl, k2L, cue('s9:grapefruit') - 0.15);
  tl.to(kj2, { rotation: -6, duration: 0.08, yoyo: true, repeat: 3, ease: 'sine.inOut' }, cue('s9:bitter'));
  // the half bar
  const barAt = cue('s9:no') - 0.15;
  const BX = 460, BW = 1000, BY = 680;
  const bar = el('div', 'abs', { left: BX + 'px', top: BY - 30 + 'px', width: BW + 'px', height: '60px', borderRadius: '30px', background: 'rgba(244,241,234,.14)' });
  const fill = el('div', 'abs', { left: '0px', top: '0px', width: BW / 2 + 'px', height: '60px', borderRadius: '30px', background: C.sun, transformOrigin: '0% 50%' });
  const mid = el('div', 'abs', { left: BW / 2 - 4 + 'px', top: '-22px', width: '8px', height: '104px', borderRadius: '4px', background: C.paper });
  bar.append(fill, mid); world.appendChild(bar);
  gsap.set(bar, { autoAlpha: 0 }); tl.to(bar, { autoAlpha: 1, duration: 0.25 }, barAt);
  gsap.set(fill, { scaleX: 0 }); tl.to(fill, { scaleX: 1, duration: 0.6, ease: 'power3.out' }, cue('s9:half') - 0.2);
  ctx.sfx('rise', barAt, { gain: 0.3 }); ctx.sfx('tick', cue('s9:half'), { gain: 0.45 });
  const half = keyPhrase(world, 'No more than *half*', { x: 960, y: 850, size: 88 }); fx.in(tl, half, cue('s9:half') - 0.2);
  const capt = label(world, 'Caught', { x: BX + BW / 4, y: BY - 74, size: 48, color: C.sun, cls: 't-display' }); fx.in(tl, capt, cue('s9:caught') - 0.15);
  lobe.lookTo(tl, cue('s9:flavors'), -0.8, -0.9); lobe.lookTo(tl, cue('s9:half'), -0.9, -0.4); lobe.squint(tl, cue('s9:caught'), 0.5, 0.35);
  const s9out = cue('s10') - 0.3;
  [kj1, kj2, neq, k1L, k2L, bar, half, capt].forEach((n) => fx.out(tl, n, s9out));

  // ------------------------------------------------------------ s10: choice first, the story afterward
  const s10 = cue('s10');
  const AX = 300, AX2 = 1620, AY = 720, P1 = 560, P2 = 1340;
  const axis = svgLayer(world);
  const axLine = svg('path', { d: `M${AX} ${AY} H${AX2}`, stroke: 'rgba(244,241,234,.45)', 'stroke-width': 6, 'stroke-linecap': 'round', fill: 'none' });
  const axHead = svg('path', { d: `M${AX2 - 22} ${AY - 16} L${AX2} ${AY} L${AX2 - 22} ${AY + 16}`, stroke: 'rgba(244,241,234,.45)', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' });
  axis.append(axLine, axHead); gsap.set(axHead, { autoAlpha: 0 });
  const dot = (x, n) => { const g = svg('g', { transform: `translate(${x} ${AY})` }, [svg('circle', { r: 30, fill: C.sun })]); const t = svg('text', { x: 0, y: 14, 'text-anchor': 'middle', 'font-family': 'Bricolage', 'font-weight': 800, 'font-size': 40, fill: C.ink }); t.textContent = n; g.appendChild(t); axis.appendChild(g); gsap.set(g, { autoAlpha: 0 }); return g; };
  const d1 = dot(P1, '1'), d2 = dot(P2, '2');
  // the scroll (the reason)
  const scroll = card(world, { x: P2, y: 420, w: 330, h: 380, fill: C.paper, radius: 18 });
  scroll.append(el('div', 'abs', { left: '-14px', top: '-14px', width: '358px', height: '30px', borderRadius: '15px', background: '#CFC9BC' }),
    el('div', 'abs', { left: '-14px', top: '364px', width: '358px', height: '30px', borderRadius: '15px', background: '#CFC9BC' }));
  const sSvg = svg('svg', { width: 330, height: 380, viewBox: '0 0 330 380', style: 'position:absolute;left:0;top:0;overflow:visible' }); scroll.appendChild(sSvg);
  const R = ctx.rng('scroll');
  const mkLines = (seed) => [0, 1, 2, 3, 4, 5].map((i) => { const len = 160 + Math.round(R() * 90) - (i === 5 ? 90 : 0); let d = `M40 ${70 + i * 46}`; for (let k = 1; k <= 8; k++) d += ` L${40 + (len * k) / 8} ${70 + i * 46 + (k % 2 ? -5 : 4)}`; const p = svg('path', { d, stroke: '#5A6390', 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }); sSvg.appendChild(p); return p; });
  const linesA = mkLines(1);
  fx.in(tl, scroll, cue('s10:reasons') - 0.2); ctx.sfx('swish', cue('s10:reasons') - 0.2, { gain: 0.4 });
  const reasonL = label(world, 'Reason', { x: P2, y: 790, size: 56, color: C.cyan, cls: 't-display' });
  // the hand with the card (the choice)
  const handG = el('div', 'abs', { width: '0px', height: '0px' }); world.appendChild(handG); gsap.set(handG, { x: P1, y: 400 });
  const palm = svg('svg', { width: 300, height: 260, viewBox: '0 0 300 260', style: 'position:absolute;left:-150px;top:40px;overflow:visible' });
  palm.append(svg('rect', { x: 100, y: 150, width: 120, height: 80, rx: 30, fill: '#2A3468' }), svg('ellipse', { cx: 160, cy: 120, rx: 110, ry: 62, fill: '#CFC9BC' }), svg('path', { d: 'M70 96 C96 72 150 66 190 70', stroke: '#E6E1D6', 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round' }));
  handG.appendChild(palm);
  const inHand = portrait(handG, { kind: 'B', x: 0, y: 0, w: 200 }); gsap.set(inHand, { rotation: -5 });
  const thumb2 = svg('svg', { width: 120, height: 90, viewBox: '0 0 120 90', style: 'position:absolute;left:-120px;top:72px;overflow:visible' });
  thumb2.append(svg('path', { d: 'M10 70 C10 40 40 20 80 22 C104 24 110 46 92 56 C70 66 40 80 10 70 Z', fill: '#CFC9BC' }), svg('path', { d: 'M40 36 C52 28 70 26 84 28', stroke: '#E6E1D6', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }));
  handG.appendChild(thumb2);
  fx.in(tl, handG, cue('s10:how') - 0.2); ctx.sfx('pop', cue('s10:how') - 0.15, { gain: 0.4 });
  const choiceL = label(world, 'Choice', { x: P1, y: 790, size: 56, color: C.cyan, cls: 't-display' });
  // "aren't always a record": a dashed link with a coral break
  const link = svgLayer(world);
  const dash = svg('path', { d: `M${P1 + 140} 420 H${P2 - 190}`, stroke: C.cyan, 'stroke-width': 6, 'stroke-dasharray': '4 16', 'stroke-linecap': 'round', fill: 'none' });
  const xm = (P1 + P2) / 2 - 20;
  const brkX = svg('path', { d: `M${xm - 26} 394 L${xm + 26} 446 M${xm + 26} 394 L${xm - 26} 446`, stroke: C.coral, 'stroke-width': 10, 'stroke-linecap': 'round', fill: 'none' });
  link.append(dash, brkX); gsap.set(link, { autoAlpha: 0 }); gsap.set(brkX, { autoAlpha: 0 });
  tl.to(link, { autoAlpha: 1, duration: 0.25 }, cue('s10:record') - 0.2);
  tl.fromTo(brkX, { autoAlpha: 0, scale: 1.6, transformOrigin: `${xm}px 420px` }, { autoAlpha: 1, scale: 1, duration: 0.25, ease: 'back.out(2)', immediateRender: false }, cue('s10:chose') - 0.1);
  ctx.sfx('thud', cue('s10:chose'), { gain: 0.35 });
  tl.to(link, { autoAlpha: 0, duration: 0.25 }, cue('s10:Sometimes') - 0.2);
  // "a story your brain writes afterward": timeline 1 then 2, the scroll writes itself
  const storyAt = cue('s10:Sometimes') - 0.1;
  tl.to(linesA, { opacity: 0, duration: 0.3 }, storyAt);
  ctx.sfx('wipe', storyAt, { gain: 0.35 });
  fx.draw(tl, axLine, storyAt + 0.1, 0.6); tl.to(axHead, { autoAlpha: 1, duration: 0.15 }, storyAt + 0.6);
  tl.fromTo(d1, { autoAlpha: 0, scale: 0.4, transformOrigin: `${P1}px ${AY}px` }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, storyAt + 0.3);
  fx.in(tl, choiceL, storyAt + 0.35);
  const linesB = mkLines(2); linesB.forEach((p) => gsap.set(p, { autoAlpha: 0 }));
  const writeAt = cue('s10:writes') - 0.1;
  tl.fromTo(d2, { autoAlpha: 0, scale: 0.4, transformOrigin: `${P2}px ${AY}px` }, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, writeAt);
  fx.in(tl, reasonL, writeAt + 0.05);
  linesB.forEach((p, i) => { tl.set(p, { autoAlpha: 1 }, writeAt + 0.2 + i * 0.28); fx.draw(tl, p, writeAt + 0.2 + i * 0.28, 0.3); });
  for (let i = 0; i < 6; i += 2) ctx.sfx('tick', writeAt + 0.25 + i * 0.28, { gain: 0.2, pitch: i });
  const arr = arrow(axis, P1 + 120, AY - 55, P2 - 70, AY - 55, { color: C.sun, width: 9, bend: -0.12 }); gsap.set(arr.head, { autoAlpha: 0 });
  fx.draw(tl, arr.path, cue('s10:afterward') - 0.2, 0.5); tl.to(arr.head, { autoAlpha: 1, duration: 0.1 }, cue('s10:afterward') + 0.25);
  const after = keyPhrase(world, 'Written *afterward*', { x: 960, y: 890, size: 80 }); fx.in(tl, after, cue('s10:afterward') - 0.1); fx.out(tl, after, cue('s11') - 0.25);
  fx.pulse(tl, handG, cue('s10:hand') - 0.15, { scale: 1.08, dur: 0.4 });
  lobe.lookTo(tl, s10, -0.6, -0.8); lobe.lookTo(tl, cue('s10:how'), -1, -0.7); lobe.lookTo(tl, writeAt, -0.4, -0.8); lobe.lookTo(tl, cue('s10:hand'), -1, -0.6);
  const s10out = cue('s11') - 0.3;
  [scroll, handG, axis, choiceL, reasonL].forEach((n) => fx.out(tl, n, s10out));

  // ------------------------------------------------------------ s11: it feels exactly the same as the truth
  const s11 = cue('s11');
  const mkReason = (x) => {
    const b = bubble(world, '', { x, y: 440, size: 52, tx: 0.5, minW: 440 });
    b.style.height = '230px';
    const sv = svg('svg', { width: 440, height: 230, viewBox: '0 0 440 230', style: 'position:absolute;left:0;top:0' });
    [[60, 70, 330], [60, 120, 290], [60, 170, 200]].forEach(([x0, y0, len]) => sv.appendChild(svg('path', { d: `M${x0} ${y0} H${x0 + len}`, stroke: '#5A6390', 'stroke-width': 12, 'stroke-linecap': 'round' })));
    b.appendChild(sv); return b;
  };
  const tb = mkReason(620), fb = mkReason(1300);
  fx.in(tl, tb, s11 - 0.1); fx.in(tl, fb, s11 + 0.05); ctx.sfx('pop', s11 - 0.05, { gain: 0.4, pitch: 2 }); ctx.sfx('pop', s11 + 0.1, { gain: 0.4, pitch: 2 });
  const tL = label(world, 'True reason', { x: 620, y: 650, size: 52, color: C.cyan, cls: 't-display' }); fx.in(tl, tL, cue('s11:story') - 0.1);
  const fL = label(world, 'Made-up reason', { x: 1300, y: 650, size: 52, color: C.cyan, cls: 't-display' }); fx.in(tl, fL, cue('s11:story') + 0.05);
  const eq = sign(world, false, 960, 440); fx.in(tl, eq, cue('s11:exactly') - 0.15);
  const same = keyPhrase(world, 'Exactly the *same*', { x: 960, y: 860, size: 88 }); fx.in(tl, same, cue('s11:exactly') - 0.15);
  tl.to([tb, fb], { y: 425, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('s11:same') - 0.1);
  ctx.sfx('ding', cue('s11:same'), { gain: 0.3 });
  lobe.lookTo(tl, s11, -0.9, -0.8); lobe.lookTo(tl, cue('s11:exactly'), -0.5, -0.9); lobe.squint(tl, cue('s11:truth'), 0.4, 0.3);
  const s11out = cue('s12') - 0.05;
  [tb, fb, tL, fL, eq, same].forEach((n) => fx.out(tl, n, s11out));

  // ------------------------------------------------------------ s12: which brings us to the envelope
  const s12 = cue('s12');
  const env = envelope(world, { x: 860, y: 520, w: 460, note: 'YOUR CARD\nIS GONE.' });
  const glow = el('div', '', { width: '820px', height: '620px', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(255,210,63,.32), rgba(255,210,63,.08) 60%, rgba(255,210,63,0))' });
  world.insertBefore(glow, env); glow.classList.add('abs'); gsap.set(glow, { x: 860, y: 530, xPercent: -50, yPercent: -50, autoAlpha: 0 });
  fx.in(tl, env, s12 + 0.1, { from: 0.5, y: 60, dur: 0.5 }); ctx.sfx('whoosh', s12 + 0.05, { gain: 0.5 });
  tl.to(glow, { autoAlpha: 1, duration: 0.6 }, s12 + 0.3);
  tl.to(env, { rotation: -3, duration: 0.5, ease: 'power2.inOut' }, cue('s12:brings'));
  tl.to(env, { rotation: 0, duration: 0.5, ease: 'power2.inOut' }, cue('s12:envelope'));
  tl.to(lobe, { x: 1420, y: 560, scale: 0.85, duration: 0.8, ease: 'power3.inOut' }, s12 + 0.2);
  lobe.lookTo(tl, s12 + 0.3, -1, 0); lobe.surprise(tl, cue('s12:envelope'), 0.6);
  ctx.sfx('shimmer', cue('s12:envelope'), { gain: 0.35 });
}
