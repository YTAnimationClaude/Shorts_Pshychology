// Chapter 1: the hook. Frame 0 = 12 frozen dots + the headline; they start walking (walk1); freeze and resume (h3-h4);
// "no lines" (h5) and three preview cards; the Lobe scene (scene, the open loop); Johansson's lights (j1) and the glimpse
// timings (j2).
import { C, el, svg, clamp } from '/engine/js/core.js';
import { background, label, keyPhrase, tag, card, headline, Lobe, fx, svgLayer, canvas2d } from '/engine/js/kit.js';
import { pose, project, drawDots, STYLE, sstep, triangle } from './lib/walker.js';
import { LOBE_T, LOBE_SIZE, lobeEyes, drawRect, drawTri } from './lib/scene.js';

// frame-0 look (shared with c6's ending and the thumbnail)
export const C1_VIEW = { cx: 960, cy: 930, scale: 330, yaw: 28 };
export const C1_PHASE0 = 0.36;
export const C1_HEAD = { text: 'These *12* dots become a *person*', x: 960, y: 140, size: 104, width: 1700 };

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx);
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), stim = ctx.layer('stim', 20), front = ctx.layer('front', 25), ui = ctx.layer('ui', 40);
  for (const l of [world, lobeL, stim, front, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  // ------------------------------------------------------------ the walker clock: frozen until walk1, frozen again h3:freeze -> h4:move
  const GO = cue('walk1') - 0.25, FR = cue('h3:freeze') + 0.05, RES = cue('h4:move') - 0.05;
  const JF = cue('j2:still') - 0.1, JR = cue('j2:ran') - 0.05;           // j2: frozen "still frame", runs again on "ran"
  const walkTime = (t) => {
    let w = 0;
    const seg = (a, b) => Math.max(0, Math.min(t, b) - a);
    w += seg(GO, FR) + seg(RES, JF) + seg(JR, 1e9);
    return w;
  };
  const SC_IN = cue('h6') - 0.2, SC0 = cue('scene'), SC_OUT = cue('j1') - 0.5;
  // walker view per section
  const view = (t) => {
    // h5 previews: walker moves left and shrinks; back for j1
    const a = sstep((t - (cue('h5:far') - 0.4)) / 0.7) * (1 - sstep((t - (cue('h6') - 0.6)) / 0.5));
    const b = sstep((t - (cue('j1') - 0.2)) / 0.6);
    return { cx: 960 - 560 * a - 330 * b, cy: 930 - 40 * a, scale: 330 - 110 * a - 20 * b, yaw: 28 };
  };
  const dotsAlpha = (t) => {
    const out = 1 - sstep((t - SC_IN) / 0.3), back = sstep((t - (SC_OUT + 0.2)) / 0.4);
    return t < SC_IN + 0.3 ? out : back;
  };
  const cv = canvas2d(stim);
  // stick lines (h5 "No lines"): coral, drawn then struck off
  const BONES = [[0, 1], [0, 2], [1, 3], [3, 5], [2, 4], [4, 6], [1, 7], [2, 7], [7, 8], [8, 10], [7, 9], [9, 11]];
  const LN0 = cue('h5:lines') - 0.15, LN1 = cue('h5:head') + 0.1;
  // j1: the dark suit (body drawn as thick ink limbs) behind the lights
  const SU0 = cue('j1:dressed') - 0.2, SU1 = cue('j2:still') - 0.2;
  ctx.onFrame((t) => {
    const g = cv.g; g.clearRect(0, 0, 1920, 1080);
    const a = dotsAlpha(t); if (a <= 0) return;
    const pts = project(pose(C1_PHASE0 + walkTime(t) * STYLE.normal.hz), view(t));
    const suit = sstep((t - SU0) / 0.5) * (1 - sstep((t - SU1) / 0.5));
    if (suit > 0) {
      g.save(); g.globalAlpha = a * suit; g.strokeStyle = '#2A3468'; g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 46;
      for (const [i, j] of BONES) { if (i === 0) continue; g.beginPath(); g.moveTo(pts[i][0], pts[i][1]); g.lineTo(pts[j][0], pts[j][1]); g.stroke(); }
      g.fillStyle = '#2A3468'; g.beginPath(); g.arc(pts[0][0], pts[0][1] + 4, 40, 0, Math.PI * 2); g.fill(); g.restore();
    }
    const ln = sstep((t - LN0) / 0.5) * (1 - sstep((t - LN1) / 0.35));
    if (ln > 0) {
      g.save(); g.globalAlpha = a * ln * 0.9; g.strokeStyle = C.coral; g.lineWidth = 7; g.setLineDash([16, 12]); g.lineCap = 'round';
      for (const [i, j] of BONES) { g.beginPath(); g.moveTo(pts[i][0], pts[i][1]); g.lineTo(pts[j][0], pts[j][1]); g.stroke(); }
      g.restore();
    }
    drawDots(g, pts, { r: 12, color: C.paper, alpha: a });
    // j1: rings on the joints as they are named
    for (const [w, idx] of RING) {
      const s = t - w; if (s < 0 || s > 0.9) continue;
      for (const i of idx) { const r = 18 + 40 * sstep(s / 0.6); g.globalAlpha = (1 - s / 0.9) * a; g.strokeStyle = C.sun; g.lineWidth = 5; g.beginPath(); g.arc(pts[i][0], pts[i][1], r, 0, Math.PI * 2); g.stroke(); }
      g.globalAlpha = 1;
    }
  });
  const RING = [['j1:Head', [0]], ['j1:shoulders', [1, 2]], ['j1:elbows', [3, 4]], ['j1:wrists', [5, 6]], ['j1:hips', [7]], ['j1:knees', [8, 9]], ['j1:ankles', [10, 11]]].map(([c, i]) => [cue(c) - 0.05, i]);

  // ------------------------------------------------------------ h1-h2: headline, "12 DOTS", key phrase
  const head = headline(ui, C1_HEAD.text, { x: C1_HEAD.x, y: C1_HEAD.y, size: C1_HEAD.size, width: C1_HEAD.width });
  fx.out(tl, head, cue('h2') + 0.6);
  const kPerson = keyPhrase(ui, 'A *person*', { x: 960, y: 150, size: 110 });
  fx.in(tl, kPerson, cue('h2:person') - 0.15); fx.out(tl, kPerson, cue('h3') - 0.2);
  ctx.sfx('rise', GO - 0.4, { gain: 0.35 }); ctx.sfx('shimmer', cue('h2:person') - 0.1, { gain: 0.35 });

  // h3-h4: freeze / move labels
  const frozen = label(ui, '❚❚  FROZEN', { x: 960, y: 150, size: 64, color: C.cyan, cls: 't-display' });
  fx.in(tl, frozen, FR - 0.05); fx.out(tl, frozen, RES - 0.1);
  const twelve = label(ui, '12 DOTS', { x: 1560, y: 520, size: 72, color: C.paper, cls: 't-display' });
  fx.in(tl, twelve, cue('h4:twelve') - 0.15); fx.out(tl, twelve, RES);
  const moving = label(ui, '▶  MOVING', { x: 960, y: 150, size: 64, color: C.sun, cls: 't-display' });
  fx.in(tl, moving, RES); fx.out(tl, moving, cue('h5') - 0.2);
  ctx.sfx('brake', FR, { gain: 0.3 }); ctx.sfx('pop', RES, { gain: 0.35, pitch: 3 });

  // h5: no lines / no head / no legs (coral crosses), "built from motion", three preview cards
  const NO = ['NO LINES', 'NO HEAD', 'NO LEGS'];
  const noL = NO.map((txt, i) => label(ui, txt, { x: 1500, y: 360 + i * 110, size: 64, color: C.coral, cls: 't-display' }));
  ['h5:lines', 'h5:head', 'h5:legs'].forEach((c, i) => { fx.in(tl, noL[i], cue(c) - 0.12); ctx.sfx('tick', cue(c) - 0.1, { gain: 0.35 }); });
  noL.forEach((n, i) => fx.out(tl, n, cue('h5:builds') - 0.3 + i * 0.05));
  const kBuilt = keyPhrase(ui, 'Built from *motion*', { x: 1440, y: 470, size: 92 });
  fx.in(tl, kBuilt, cue('h5:builds') - 0.1); fx.out(tl, kBuilt, cue('h5:far') - 0.35);
  // preview cards
  const P = [['h5:moods', 'MOODS'], ['h5:push', 'A PUSH'], ['h5:story', 'A STORY']];
  const cards = P.map(([c, name], i) => {
    const x = 860 + i * 380, y = 500;
    const k = card(world, { x, y, w: 330, h: 330, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 30 });
    const s = svgLayer(k, { w: 330, h: 330 });
    if (i === 0) { // two tiny walkers: bouncy and slumped
      const draw = (pts, col) => pts.forEach(([x, y]) => s.appendChild(svg('circle', { cx: x, cy: y, r: 6, fill: col })));
      draw(project(pose(0.1, STYLE.happy), { cx: 105, cy: 280, scale: 120 }), C.sun);
      draw(project(pose(0.6, STYLE.sad), { cx: 225, cy: 280, scale: 120 }), C.paper);
    } else if (i === 1) {
      s.append(svg('circle', { cx: 120, cy: 175, r: 46, fill: C.sun }), svg('circle', { cx: 216, cy: 175, r: 46, fill: C.paper }),
        svg('path', { d: 'M40 120 L80 120 M30 175 L64 175 M40 230 L80 230', stroke: C.sun, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0.6 }));
    } else {
      s.append(svg('rect', { x: 150, y: 90, width: 140, height: 160, rx: 10, fill: 'none', stroke: C.paper, 'stroke-width': 9 }),
        svg('path', { d: 'M60 120 L120 150 L60 180 Z', fill: C.paper }), svg('path', { d: 'M70 210 L104 228 L70 246 Z', fill: C.sun }), svg('circle', { cx: 120, cy: 260, r: 20, fill: C.cyan }));
    }
    const l = label(world, name, { x, y: 720, size: 60, color: C.paper, cls: 't-display' });
    fx.in(tl, k, cue(c) - 0.15); fx.in(tl, l, cue(c) - 0.05); ctx.sfx('pop', cue(c) - 0.12, { gain: 0.4, pitch: i * 2 });
    return [k, l];
  }).flat();
  cards.forEach((n, i) => fx.out(tl, n, cue('h6') - 0.45 + (i >> 1) * 0.05));

  // ------------------------------------------------------------ h6-h7: the Lobe scene
  const sc = canvas2d(stim), fr = canvas2d(front);
  const lobe = Lobe(lobeL, { x: 1000, y: 640, size: 250 });
  gsap.set(lobe, { autoAlpha: 0 });
  tl.to(lobe, { autoAlpha: 1, duration: 0.3 }, SC_IN);
  const LOBE_OUT = cue('j1') - 0.4;
  tl.to(lobe, { autoAlpha: 0, duration: 0.3 }, LOBE_OUT);
  // after the scene (h7) Lobe comes out from behind the rectangle to the centre-right
  const H7 = cue('h7') + 0.3;
  ctx.onFrame((t) => {
    const g = sc.g; g.clearRect(0, 0, 1920, 1080);
    const f = fr.g; f.clearRect(0, 0, 1920, 1080);
    if (t < SC_IN - 0.1 || t > LOBE_OUT + 0.4) return;
    const u = clamp(t - SC0, 0, 7);
    let [x, y] = LOBE_T.at(u);
    const outP = sstep((t - H7) / 0.9);
    x = x + (1080 - x) * outP; y = y + (600 - y) * outP;
    gsap.set(lobe, { x, y });
    const e = lobeEyes(u);
    if (t > H7) { lobe.state.dx = -0.4 * outP + e.dx * (1 - outP); lobe.state.wide = e.wide * (1 - outP); lobe.state.dy = 0; lobe.state.lid = 0; lobe.apply(); }
    else { lobe.state.dx = e.dx; lobe.state.dy = e.dy; lobe.state.wide = e.wide; lobe.state.lid = 0; lobe.apply(); }
    const al = sstep((t - SC_IN) / 0.3) * (1 - sstep((t - LOBE_OUT) / 0.3));
    drawTri(g, u, al);
    drawRect(f, al * (1 - sstep((t - H7) / 0.5)));
  });
  ctx.sfx('whoosh', SC0 + 1.1, { gain: 0.5 }); ctx.sfx('pop', SC0 + 1.9, { gain: 0.5, pitch: 7 }); ctx.sfx('swish', SC0 + 2.4, { gain: 0.45 });
  ctx.sfx('tick', SC0 + 4.7, { gain: 0.3 }); ctx.sfx('whoosh', SC0 + 6.0, { gain: 0.35 });
  const remember = keyPhrase(ui, '*Remember* this', { x: 960, y: 170, size: 100 });
  fx.in(tl, remember, cue('h7') - 0.1); fx.out(tl, remember, cue('h7:end') - 0.2);
  const atEnd = label(ui, 'AGAIN AT THE END', { x: 960, y: 170, size: 64, color: C.cyan, cls: 't-display' });
  fx.in(tl, atEnd, cue('h7:end') - 0.05); fx.out(tl, atEnd, cue('j1') - 0.4);

  // ------------------------------------------------------------ j1-j2: Johansson
  const kPL = keyPhrase(ui, '*Point-light* display', { x: 1250, y: 200, size: 96 });
  fx.in(tl, kPL, cue('j1:pointlight') - 0.15); fx.out(tl, kPL, cue('j1:Swedish') - 0.3);
  const who = label(ui, 'GUNNAR JOHANSSON', { x: 1250, y: 200, size: 72, color: C.paper, cls: 't-display' });
  const when = label(ui, 'EARLY 1970s', { x: 1250, y: 290, size: 56, color: C.cyan, cls: 't-body' });
  fx.in(tl, who, cue('j1:Gunnar') - 0.15); fx.in(tl, when, cue('j1:early') - 0.1);
  fx.out(tl, who, cue('j1:lights') - 0.2); fx.out(tl, when, cue('j1:lights') - 0.15);
  const dark = label(ui, 'LIGHTS ON THE JOINTS\nFILMED IN THE DARK', { x: 1250, y: 240, size: 56, color: C.cyan, cls: 't-body', width: 900 });
  fx.in(tl, dark, cue('j1:lights') - 0.1); fx.out(tl, dark, cue('j1:Head') - 0.3);
  const JN = [['j1:Head', 'HEAD'], ['j1:shoulders', 'SHOULDERS'], ['j1:elbows', 'ELBOWS'], ['j1:wrists', 'WRISTS'], ['j1:hips', 'HIPS'], ['j1:knees', 'KNEES'], ['j1:ankles', 'ANKLES']];
  const jl = JN.map(([c, n], i) => { const l = label(ui, n, { x: 1060 + (i % 2) * 400, y: 260 + Math.floor(i / 2) * 100, size: 56, color: C.sun, cls: 't-display' }); fx.in(tl, l, cue(c) - 0.1); return l; });
  jl.forEach((l, i) => fx.out(tl, l, cue('j2') - 0.3 + i * 0.03));
  const still = label(ui, 'A STILL FRAME', { x: 1250, y: 220, size: 72, color: C.paper, cls: 't-display' });
  fx.in(tl, still, cue('j2:still') - 0.1); fx.out(tl, still, cue('j2:ran') - 0.15);
  const film = label(ui, '▶  THE FILM RUNS', { x: 1250, y: 220, size: 72, color: C.sun, cls: 't-display' });
  fx.in(tl, film, cue('j2:ran') - 0.05); fx.out(tl, film, cue('j2:later') - 0.2);
  // glimpse timeline: 0 to 1 s, the first fifth then the first tenth lit
  const TL = el('div', 'abs', { left: '960px', top: '330px', width: '760px', height: '360px' }); ui.appendChild(TL);
  const s = svgLayer(TL, { w: 760, h: 360 });
  s.append(svg('rect', { x: 0, y: 150, width: 760, height: 26, rx: 13, fill: 'rgba(244,241,234,.18)' }));
  const fifth = svg('rect', { x: 0, y: 150, width: 152, height: 26, rx: 13, fill: C.sun }); s.append(fifth);
  const tenth = svg('rect', { x: 0, y: 150, width: 76, height: 26, rx: 13, fill: C.cyan, opacity: 0 }); s.append(tenth);
  const l0 = label(TL, '0 s', { x: 0, y: 225, size: 48, color: C.mute }), l1 = label(TL, '1 s', { x: 760, y: 225, size: 48, color: C.mute });
  const f1 = label(TL, '1/5 SECOND', { x: 140, y: 80, size: 64, color: C.sun, cls: 't-display' });
  const f1b = label(TL, 'EVERY VIEWER', { x: 140, y: 300, size: 52, color: C.paper });
  const f2 = label(TL, '1/10 SECOND', { x: 600, y: 80, size: 64, color: C.cyan, cls: 't-display' });
  const f2b = label(TL, 'ABOUT 4 IN 10', { x: 610, y: 300, size: 52, color: C.paper });
  gsap.set(TL, { autoAlpha: 0 }); tl.to(TL, { autoAlpha: 1, duration: 0.3 }, cue('j2:later') - 0.1);
  gsap.set([f1, f1b, f2, f2b], { autoAlpha: 0 });
  tl.fromTo(fifth, { attr: { width: 0 } }, { attr: { width: 152 }, duration: 0.5, ease: 'power2.out', immediateRender: false }, cue('j2:fifth') - 0.2);
  fx.in(tl, f1, cue('j2:fifth') - 0.1); fx.in(tl, f1b, cue('j2:every') - 0.05);
  tl.to(tenth, { opacity: 1, duration: 0.3 }, cue('j2:tenth') - 0.25); fx.in(tl, f2, cue('j2:tenth') - 0.15); fx.in(tl, f2b, cue('j2:four') - 0.1);
  ctx.sfx('tick', cue('j2:fifth') - 0.1, { gain: 0.4 }); ctx.sfx('tick', cue('j2:tenth') - 0.1, { gain: 0.4, pitch: 4 });
}
