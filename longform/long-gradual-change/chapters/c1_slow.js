// Chapter 1 (Test 1 / 5): the hook on Lobe's shelf, the promise, then a gradual change on a still landscape.
// Frame 0 is the hook: shelf (state from shelfP), Lobe looking at it, "SOMETHING HERE IS CHANGING". h3 puts a sun
// ring on the mug (the only thing ever ringed before c6). g1-gh: still panel, landscape card; the far hill goes from
// green to purple (OKLab, smoothstep) from g1 + 0.3 to the end of gh; nothing else moves (a quiet progress bar).
// g3 start / now side by side; g4 searching; g5 the study (slow vs instant); g5b the centre-patch study; g6 the jolt.
import { C, el, svg, clamp, lerp } from '/engine/js/core.js';
import { background, headline, label, keyPhrase, tag, card, Lobe, fx, svgLayer, arrow, canvas2d, thinkRing } from '/engine/js/kit.js';
import { drawShelf, shelfP, SHELF, mugAt } from './lib/shelf.js';
import { stillPanel, pictureCard, drawLandscape, PIC, HILL_RING, sm, ramp, scene, pawn, eye, magnifier, check, cross, rr } from './lib/c16_parts.js';

const TAU = Math.PI * 2;

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const world = ctx.layer('world', 10), calm = ctx.layer('calm', 25), stim = ctx.layer('stim', 30), dia = ctx.layer('dia', 35), ui = ctx.layer('ui', 50);
  for (const l of [world, calm, stim, dia, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  // ------------------------------------------------------------ anchors
  const G1 = cue('g1'), HS = G1 + 0.3, HE = ctx.beat('gh').e;            // the hill changes from HS to HE
  const hillU = (t) => sm(ramp(t, HS, HE - HS));
  const SH_OUT = cue('h4') - 0.15;                                       // shelf + Lobe fade out (0.5 s)

  // ------------------------------------------------------------ the shelf (frame 0 -> start of h4)
  const shelfCv = canvas2d(world);
  ctx.onFrame((t) => {
    const g = shelfCv.g; g.clearRect(0, 0, 1920, 1080);
    const a = 1 - ramp(t, SH_OUT, 0.5);
    if (a <= 0) return;
    drawShelf(g, shelfP(ctx, t), { x: SHELF.X, y: SHELF.Y, s: SHELF.S, alpha: a });
  });
  const M = mugAt();
  const ringL = svgLayer(world);
  const mugRing = svg('circle', { cx: M.x, cy: M.y + 4, r: 112, fill: 'none', stroke: C.sun, 'stroke-width': 9, 'stroke-linecap': 'round', transform: `rotate(-90 ${M.x} ${M.y + 4})` });
  ringL.appendChild(mugRing); gsap.set(mugRing, { opacity: 0 });
  tl.to(mugRing, { opacity: 1, duration: 0.05 }, cue('h3:mug') - 0.15); fx.draw(tl, mugRing, cue('h3:mug') - 0.15, 0.5);
  tl.to(mugRing, { opacity: 0, duration: 0.4, ease: 'none' }, SH_OUT);
  ctx.sfx('swish', cue('h3:mug') - 0.15, { gain: 0.35 });

  const lobe = Lobe(world, { x: 520, y: 690, size: 300 }); lobe.idle(ctx); lobe.look(1, -0.1);
  // eyes: on the shelf at frame 0, at the viewer for "I bet", back to the shelf, the mug in h3
  lobe.blink(tl, 1.6); lobe.lookTo(tl, cue('h1:bet') - 0.1, 0.1, 0.05); lobe.squint(tl, cue('h1:see'), 0.7, 0.4);
  lobe.lookTo(tl, cue('h2') + 0.2, 1, -0.2); lobe.blink(tl, cue('h2:plain')); lobe.lookTo(tl, cue('h2:proof') - 0.1, 0.2, 0);
  lobe.lookTo(tl, cue('h3:shelf') - 0.1, 1, -0.4); lobe.blink(tl, cue('h3:favor'));
  lobe.lookTo(tl, cue('h3:mug') - 0.1, 1, 0.05); lobe.blink(tl, cue('h3:ask') + 0.3);
  tl.to(lobe, { autoAlpha: 0, duration: 0.45, ease: 'none' }, SH_OUT);

  // ------------------------------------------------------------ h1-h3: the words (left area, x 96-860)
  const TX = 492, TY = 285;
  const hook = headline(world, 'Something\nhere is\n*changing*', { x: TX, y: TY, size: 124, width: 760, align: 'left' });
  tl.to(hook.words[3], { scale: 1.08, duration: 0.2, ease: 'power2.out', yoyo: true, repeat: 1, transformOrigin: '0% 50%' }, cue('h1:now') - 0.05);
  fx.out(tl, hook, cue('h2') - 0.25);
  const kp = (text, at, out, opts = {}) => { const n = keyPhrase(world, text, { x: TX, y: TY, size: 96, ...opts }); fx.in(tl, n, at); if (out != null) fx.out(tl, n, out); return n; };
  kp('No *tricks*', cue('h2:No') - 0.12, cue('h2:It') - 0.15);
  ctx.sfx('pop', cue('h2:No') - 0.1, { gain: 0.4 });
  kp('In plain *sight*', cue('h2:plain') - 0.15, cue('h2:and') + 0.1);
  kp('Proof at the *end*', cue('h2:proof') - 0.35, cue('h3') - 0.2, { size: 88 });
  kp('My *shelf*', cue('h3:my') - 0.12, cue('h3:Keep') - 0.25);
  kp('*Watch* the mug', cue('h3:Keep') - 0.1, SH_OUT);
  const ask = label(world, "I'll ask at the end", { x: TX, y: TY + 120, size: 52, color: C.cyan, cls: 't-body' });
  fx.in(tl, ask, cue('h3:end') - 0.15); fx.out(tl, ask, SH_OUT);
  ctx.sfx('pop', cue('h3:Keep') - 0.1, { gain: 0.4, pitch: 2 });

  // ------------------------------------------------------------ h4: five tests
  const tiles = [1, 2, 3, 4, 5].map((n, i) => {
    const c = card(world, { x: 960 + (i - 2) * 270, y: 500, w: 220, h: 220, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 30 });
    c.append(el('div', 't-display', { position: 'absolute', left: 0, top: '52px', width: '220px', textAlign: 'center', fontSize: '130px', color: C.paper }, String(n)));
    fx.in(tl, c, cue('h4:five') - 0.2 + i * 0.1); ctx.sfx('pop', cue('h4:five') - 0.15 + i * 0.1, { gain: 0.35, pitch: i * 2 });
    tl.to(c, { boxShadow: `0 34px 60px rgba(2,4,14,.5), inset 0 0 0 6px ${C.sun}`, duration: 0.15 }, cue('h4:five') + 0.05 + i * 0.1);
    tl.to(c, { boxShadow: '0 34px 60px rgba(2,4,14,.5), inset 3px 3px 0 rgba(120,140,255,.35)', duration: 0.3 }, cue('h4:five') + 0.35 + i * 0.1);
    return c;
  });
  const k4a = keyPhrase(world, 'Your own *eyes*', { x: 960, y: 820, size: 92 }); fx.in(tl, k4a, cue('h4:own') - 0.15); fx.out(tl, k4a, cue('h4:Each') - 0.15);
  // "each one hides a change": each tile hides a little "?"
  const qs = tiles.map((c, i) => { const q = el('div', 't-display', { position: 'absolute', right: '16px', top: '10px', fontSize: '56px', color: C.sun }, '?'); c.appendChild(q); gsap.set(q, { autoAlpha: 0 }); tl.to(q, { autoAlpha: 1, duration: 0.2 }, cue('h4:hides') - 0.1 + i * 0.12); return q; });
  ctx.sfx('tick', cue('h4:hides') - 0.1, { gain: 0.3 });
  const k4b = keyPhrase(world, 'Each hides a *change*', { x: 960, y: 820, size: 92 }); fx.in(tl, k4b, cue('h4:hides') - 0.1); fx.out(tl, k4b, cue('h4:your#2') - 0.2);
  // "how your brain decides": Lobe pops above the tiles
  const lobe2 = Lobe(world, { x: 960, y: 230, size: 190 }); lobe2.idle(ctx, { phase: 1 }); lobe2.look(0, 0.6);
  fx.in(tl, lobe2, cue('h4:your#2') - 0.2); lobe2.blink(tl, cue('h4:decides') + 0.3); lobe2.lookTo(tl, cue("h4:Here's"), -0.8, 0.8);
  const k4c = keyPhrase(world, 'How _your_ _brain_ *decides*', { x: 960, y: 820, size: 92 }); fx.in(tl, k4c, cue('h4:your#2') - 0.1); fx.out(tl, k4c, cue("h4:Here's") - 0.15);
  // "here's the first": tile 1 lights, the others dim
  tl.to(tiles[0], { scale: 1.14, boxShadow: `0 34px 60px rgba(2,4,14,.5), inset 0 0 0 7px ${C.sun}`, duration: 0.3, ease: 'back.out(2)' }, cue("h4:Here's") - 0.1);
  tl.to(tiles.slice(1), { opacity: 0.3, duration: 0.3 }, cue("h4:Here's") - 0.1);
  ctx.sfx('ding', cue('h4:first') - 0.1, { gain: 0.4 });
  for (const c of tiles) fx.out(tl, c, G1 - 0.5);
  fx.out(tl, lobe2, G1 - 0.5);

  const tg1 = tag(ui, 'Test 1 / 5'); fx.fadeIn(tl, tg1, cue("h4:Here's") - 0.1, 0.4); fx.fadeOut(tl, tg1, G1 - 0.5, 0.3);
  const tg2 = tag(ui, 'Test 1 / 5'); fx.fadeIn(tl, tg2, cue('g3') + 0.3, 0.4);

  // ------------------------------------------------------------ g1-gh: THE TEST (still panel, nothing moves but the hill)
  const still = stillPanel(calm); gsap.set(still, { autoAlpha: 0 });
  tl.to(still, { autoAlpha: 1, duration: 0.45, ease: 'none' }, G1 - 0.55);
  tl.to(still, { autoAlpha: 0, duration: 0.5, ease: 'none' }, cue('g3') - 0.1);
  const picB = pictureCard(stim, { x: 960, y: 500 }); gsap.set(picB, { autoAlpha: 0 });
  tl.to(picB, { autoAlpha: 1, duration: 0.35, ease: 'none' }, G1 - 0.4);
  ctx.onFrame((t) => { if (t > G1 - 0.6 && t < cue('g4') + 0.2) picB.draw(hillU(t)); });
  // quiet progress bar under the picture
  const bar = el('div', 'abs', { left: '660px', top: '902px', width: '600px', height: '8px', borderRadius: '4px', background: 'rgba(244,241,234,.14)' });
  const barFill = el('div', 'abs', { left: 0, top: 0, width: '600px', height: '8px', borderRadius: '4px', background: 'rgba(244,241,234,.5)', transformOrigin: '0 50%' });
  bar.appendChild(barFill); stim.appendChild(bar); gsap.set(bar, { autoAlpha: 0 }); gsap.set(barFill, { scaleX: 0 });
  tl.to(bar, { autoAlpha: 1, duration: 0.3, ease: 'none' }, G1 - 0.3);
  tl.to(barFill, { scaleX: 1, duration: HE - HS, ease: 'none' }, HS);
  tl.to(bar, { autoAlpha: 0, duration: 0.3, ease: 'none' }, cue('g3') - 0.2);
  ctx.sfx('tick', HE, { gain: 0.35 });

  // ------------------------------------------------------------ g3: start vs now
  const S3 = 0.62, Y3 = 525, XA = 520, XB = 1400;
  tl.to(picB, { x: XB, y: Y3, scale: S3, duration: 0.8, ease: 'power3.inOut' }, cue('g3') - 0.1);
  ctx.sfx('whoosh', cue('g3') - 0.1, { gain: 0.4 });
  const picA = pictureCard(stim, { x: XA, y: Y3, scale: S3 }); picA.draw(0);
  fx.in(tl, picA, cue('g3:start') - 0.25, { from: 0.85, y: 0 }); ctx.sfx('pop', cue('g3:start') - 0.2, { gain: 0.4 });
  const LY = Y3 - PIC.H * S3 / 2 - 52;
  const lA = label(stim, 'START', { x: XA, y: LY, size: 56, color: C.cyan, cls: 't-mono' }), lB = label(stim, 'NOW', { x: XB, y: LY, size: 56, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lA, cue('g3:start') - 0.1); fx.in(tl, lB, cue('g3:now') - 0.12);
  const ring3 = svgLayer(stim);
  const hillRing = (cx) => {
    const ox = cx - PIC.W * S3 / 2, oy = Y3 - PIC.H * S3 / 2;
    const e = svg('ellipse', { cx: ox + HILL_RING.x * S3 + 6, cy: oy + HILL_RING.y * S3, rx: 418, ry: 108, fill: 'none', stroke: C.sun, 'stroke-width': 9, 'stroke-linecap': 'round' });
    ring3.appendChild(e); gsap.set(e, { opacity: 0 }); return e;
  };
  [hillRing(XA), hillRing(XB)].forEach((e, i) => { tl.to(e, { opacity: 1, duration: 0.05 }, cue('g3:hill') - 0.2 + i * 0.15); fx.draw(tl, e, cue('g3:hill') - 0.2 + i * 0.15, 0.5); });
  ctx.sfx('swish', cue('g3:hill') - 0.2, { gain: 0.35 });
  const BY = Y3 + PIC.H * S3 / 2 + 62;
  const lG = label(stim, 'GREEN', { x: XA, y: BY, size: 60, color: '#74C886', cls: 't-display' }), lP = label(stim, 'PURPLE', { x: XB, y: BY, size: 60, color: '#B990E6', cls: 't-display' });
  fx.in(tl, lG, cue('g3:green') - 0.12); fx.in(tl, lP, cue('g3:purple') - 0.12);
  for (const n of [picA, picB, lA, lB, ring3, lG, lP]) fx.out(tl, n, cue('g4') - 0.3);

  // ------------------------------------------------------------ g4 + g5 (first part): a picture being searched
  const MX = 960, MY = 440, MS = 0.5;
  const mini = pictureCard(dia, { x: MX, y: MY, scale: MS });
  fx.in(tl, mini, cue('g4') - 0.05, { from: 0.85 });
  const G4 = cue('g4'), G4E = ctx.beat('g4').e, G5 = cue('g5'), G5B = cue('g5:For#2');
  const miniU = (t) => (t < G5 - 0.2 ? sm(ramp(t, G4 + 0.2, G4E - G4)) : 1 - sm(ramp(t, G5 + 0.3, G5B - G5 - 0.6)));
  ctx.onFrame((t) => { if (t > G4 - 0.3 && t < G5B + 0.2) mini.draw(miniU(t)); });
  tl.to(mini, { x: 900, duration: 0.6, ease: 'power3.inOut' }, G5 - 0.1);
  fx.out(tl, mini, G5B - 0.3);
  const ok = el('div', 'abs'); dia.appendChild(ok);
  const okS = svgLayer(ok); const okP = svg('path', { d: 'M 250 440 L 300 495 L 395 380', fill: 'none', stroke: C.mint, 'stroke-width': 22, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); okS.appendChild(okP);
  gsap.set(okP, { opacity: 0 }); tl.to(okP, { opacity: 1, duration: 0.05 }, cue('g4:nice') - 0.15); fx.draw(tl, okP, cue('g4:nice') - 0.15, 0.35); fx.out(tl, ok, cue('g4:hunting') - 0.1);
  ctx.sfx('ding', cue('g4:nice') - 0.1, { gain: 0.35 });
  const lobe4 = Lobe(dia, { x: 1560, y: 600, size: 230 }); lobe4.idle(ctx, { phase: 2 }); lobe4.look(-1, -0.4);
  fx.in(tl, lobe4, G4 + 0.1); lobe4.blink(tl, cue('g4:people')); fx.out(tl, lobe4, G5 - 0.2);
  const k4 = keyPhrase(dia, "Searching isn't *enough*", { x: 960, y: 850, size: 92 }); fx.in(tl, k4, cue('g4:search') - 0.15); fx.out(tl, k4, G5 - 0.25);
  // the magnifier: hunts over the house, trees, lake (never the hill) on "hunting" and on "searched"
  const magCv = canvas2d(dia);
  const PATH = [[950, 470], [600, 420], [330, 560], [150, 430], [1130, 400], [960, 470]];
  const magAt = (u) => { const n = PATH.length - 1, f = clamp(u) * n, i = Math.min(n - 1, Math.floor(f)), k = sm(f - i); return [lerp(PATH[i][0], PATH[i + 1][0], k), lerp(PATH[i][1], PATH[i + 1][1], k)]; };
  const magWins = [[cue('g4:hunting') - 0.2, G5 - 0.3], [cue('g5:searched') - 0.2, G5B - 0.35]];
  ctx.onFrame((t) => {
    const g = magCv.g; g.clearRect(0, 0, 1920, 1080);
    for (const [a, b] of magWins) {
      if (t < a || t > b) continue;
      const al = Math.min(ramp(t, a, 0.25), 1 - ramp(t, b - 0.25, 0.25));
      const cx = t < G5 ? MX : (t < G5 + 0.5 ? lerp(MX, 900, sm((t - G5 + 0.1) / 0.6)) : 900);
      const [px, py] = magAt((t - a) / (b - a));
      g.globalAlpha = al; magnifier(g, cx + (px - 640) * MS, MY + (py - 360) * MS, 52); g.globalAlpha = 1;
    }
  });
  // g5 first part: a person watching, twelve seconds, searching
  const P5 = scene(dia);
  const watcher = el('div', 'abs'); P5.appendChild(watcher);
  const fig = svgLayer(watcher); fig.appendChild(svg('ellipse', { cx: 360, cy: 610, rx: 70, ry: 10, fill: 'rgba(3,5,16,.45)' }));
  fig.appendChild(svg('path', { d: 'M 284 608 C 284 540 316 506 360 506 C 404 506 436 540 436 608 Z', fill: C.paper })); fig.appendChild(svg('circle', { cx: 360, cy: 462, r: 38, fill: C.paper }));
  fx.in(tl, watcher, cue('g5:people') - 0.15);
  const tm = thinkRing(P5, { x: 1500, y: 440, r: 92, width: 14 }); gsap.set(tm, { autoAlpha: 0 });
  const tmL = label(P5, '12 s', { x: 1500, y: 444, size: 64, color: C.paper, cls: 't-display' }); tmL.style.textTransform = 'none';
  fx.in(tl, tm, cue('g5:twelve') - 0.2); fx.in(tl, tmL, cue('g5:twelve') - 0.15);
  tm.run(tl, cue('g5:twelve'), G5B - 0.4 - cue('g5:twelve'));
  ctx.sfx('tick', cue('g5:twelve') - 0.1, { gain: 0.35 });
  const lPh = label(P5, 'SLOW CHANGE', { x: 900, y: 690, size: 52, color: C.cyan, cls: 't-mono' }); fx.in(tl, lPh, cue('g5:slowly') - 0.15);
  fx.out(tl, P5, G5B - 0.3);

  // ------------------------------------------------------------ g5 second part: slow vs instant rows
  const rowCv = canvas2d(dia);
  const FS = 0.234, FW = PIC.W * FS, FH = PIC.H * FS, FX = [370, 710, 1050], ROW = [330, 650];
  const tSlow = cue('g5:slow') - 0.2, tInst = cue('g5:instant'), tRowIn = cue('g5:same') - 0.2, G5E = ctx.beat('g5').e;
  const marks1 = [cue('g5:missed'), cue('g5:missed') + 0.35, cue('g5:three') - 0.05], marks2 = cue('g5:caught') - 0.1;
  ctx.onFrame((t) => {
    const g = rowCv.g; g.clearRect(0, 0, 1920, 1080);
    if (t < tSlow - 0.1 || t > G5E + 0.5) return;
    const out = 1 - ramp(t, G5E + 0.1, 0.3);
    const frame = (x, y, u, a, sc) => {
      if (a <= 0) return;
      g.save(); g.globalAlpha = a * out; g.translate(x, y); g.scale(sc, sc);
      g.fillStyle = 'rgba(2,4,14,.45)'; rr(g, -FW / 2 + 4, -FH / 2 + 10, FW, FH, 12); g.fill();
      g.save(); rr(g, -FW / 2, -FH / 2, FW, FH, 12); g.clip(); g.translate(-FW / 2, -FH / 2); g.scale(FS, FS); drawLandscape(g, u); g.restore();
      g.restore();
    };
    const pop = (t0) => { const k = ramp(t, t0, 0.35); return [k, 0.8 + 0.2 * (1 - (1 - k) ** 3) + 0.06 * Math.sin(Math.PI * k)]; };
    FX.forEach((x, i) => {
      const [a, s] = pop(tSlow + i * 0.12); frame(x, ROW[0], sm(ramp(t, tSlow + 0.3, 3.4)), a, s);
      const [a2, s2] = pop(tRowIn + i * 0.12); frame(x, ROW[1], t >= tInst + i * 0.08 ? 1 : 0, a2, s2);
    });
    g.globalAlpha = out;
    FX.forEach((x, i) => {
      const k = ramp(t, marks1[i], 0.3); if (k > 0) {
        g.fillStyle = 'rgba(10,15,36,.78)'; g.beginPath(); g.arc(x, ROW[0], 54, 0, TAU); g.fill();
        if (i < 2) cross(g, x, ROW[0], 80, C.coral, k); else check(g, x, ROW[0], 80, C.sun, k);
      }
      const k2 = ramp(t, marks2 + i * 0.12, 0.3); if (k2 > 0) {
        g.fillStyle = 'rgba(10,15,36,.78)'; g.beginPath(); g.arc(x, ROW[1], 54, 0, TAU); g.fill(); check(g, x, ROW[1], 80, C.sun, k2);
      }
    });
    g.globalAlpha = 1;
  });
  const rowLab = (html, y, at) => { const n = el('div', 't-body', { fontSize: '54px', lineHeight: 1.15, color: C.paper, whiteSpace: 'pre', textAlign: 'left', width: '560px' }, html); dia.appendChild(n); gsap.set(n, { x: 1260, y: y - 66 }); n.classList.add('abs'); fx.in(tl, n, at); fx.out(tl, n, G5E + 0.1); return n; };
  rowLab(`<span class="t-display" style="color:${C.cyan};font-size:64px">SLOW</span>\n<span style="color:${C.coral}">2 of 3</span> missed`, ROW[0], cue('g5:missed') - 0.1);
  rowLab(`<span class="t-display" style="color:${C.cyan};font-size:64px">INSTANT</span>\nover <span style="color:${C.sun}">9 in 10</span> caught`, ROW[1], cue('g5:nine') - 0.2);
  ctx.sfx('thud', cue('g5:missed'), { gain: 0.4 }); ctx.sfx('pop', tInst, { gain: 0.4 }); ctx.sfx('ding', marks2, { gain: 0.35 });

  // ------------------------------------------------------------ g5b: eyes on the centre, a big patch changes
  const G5b = cue('g5b'), ONLY = cue('g5b:Only'), G5bE = ctx.beat('g5b').e;
  const vid = card(dia, { x: 960, y: 480, w: 1000, h: 562, fill: '#141B3E', rim: 'rgba(120,140,255,.35)', radius: 26 });
  fx.in(tl, vid, G5b - 0.1, { from: 0.9 }); fx.out(tl, vid, ONLY - 0.3);
  const vidCv = canvas2d(vid, { w: 1000, h: 562 });
  const pStart = cue('g5b:big') - 0.1, pEnd = cue('g5b:Only') - 0.4;
  const patchCol = (u) => { const a = [47, 163, 154], b = [229, 138, 58]; return `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], u))).join(',')})`; };
  ctx.onFrame((t) => {
    if (t < G5b - 0.2 || t > ONLY + 0.1) return;
    const g = vidCv.g; g.clearRect(0, 0, 1000, 562);
    // a simple "video" scene: floor, two side shapes, the big central patch
    g.fillStyle = '#1F2A55'; g.fillRect(0, 380, 1000, 182);
    g.fillStyle = '#2A3A6E'; rr(g, 60, 150, 160, 230, 16); g.fill(); rr(g, 790, 190, 150, 190, 16); g.fill();
    const pa = ramp(t, cue('g5b:big') - 0.3, 0.3);
    if (pa > 0) { g.globalAlpha = pa; g.fillStyle = patchCol(sm(ramp(t, pStart, pEnd - pStart))); g.beginPath(); g.arc(500, 281, 180, 0, TAU); g.fill(); g.globalAlpha = 1; }
    // play bar
    g.fillStyle = 'rgba(244,241,234,.2)'; g.fillRect(40, 528, 920, 8); g.fillStyle = 'rgba(244,241,234,.6)'; g.fillRect(40, 528, 920 * ramp(t, G5b, ONLY - G5b), 8);
    // the fixation dot (eyes kept here)
    const fa = ramp(t, cue('g5b:eyes') - 0.2, 0.25);
    if (fa > 0) { g.globalAlpha = fa; g.fillStyle = C.paper; g.beginPath(); g.arc(500, 281, 13, 0, TAU); g.fill(); g.strokeStyle = C.sun; g.lineWidth = 6; g.beginPath(); g.arc(500, 281, 34, 0, TAU); g.stroke(); g.globalAlpha = 1; }
  });
  const l400 = label(dia, '400+ people', { x: 960, y: 125, size: 56, color: C.cyan, cls: 't-body' }); fx.in(tl, l400, cue('g5b:four') - 0.15); fx.out(tl, l400, ONLY - 0.3);
  const lEye = label(dia, 'eyes here', { x: 960, y: 855, size: 52, color: C.sun, cls: 't-body' }); fx.in(tl, lEye, cue('g5b:eyes') - 0.1); fx.out(tl, lEye, cue('g5b:big') - 0.2);
  const lPatch = label(dia, 'slow color change', { x: 960, y: 855, size: 52, color: C.cyan, cls: 't-body' }); fx.in(tl, lPatch, cue('g5b:slowly') - 0.15); fx.out(tl, lPatch, ONLY - 0.3);
  ctx.sfx('swish', G5b - 0.1, { gain: 0.35 });
  // 100 people, 3 noticed
  const crowdCv = canvas2d(dia);
  const R = ctx.rng('lit'); const lit = new Set(); while (lit.size < 3) lit.add(Math.floor(R() * 100));
  const tLit = cue('g5b:three') - 0.1;
  ctx.onFrame((t) => {
    const g = crowdCv.g; g.clearRect(0, 0, 1920, 1080);
    if (t < ONLY - 0.2 || t > ctx.dur) return;
    for (let i = 0; i < 100; i++) {
      const c = i % 10, r = Math.floor(i / 10), a = ramp(t, ONLY - 0.15 + (r + c) * 0.025, 0.2) * (1 - ramp(t, cue('g6') - 0.3, 0.25));
      if (a <= 0) continue;
      const on = lit.has(i) && t >= tLit + [...lit].indexOf(i) * 0.12;
      g.globalAlpha = a; pawn(g, 672 + c * 64, 190 + r * 62, 48, on ? C.sun : 'rgba(244,241,234,.28)');
    }
    g.globalAlpha = 1;
  });
  const l3 = label(dia, 'about 3 in 100 noticed', { x: 960, y: 880, size: 56, color: C.paper, cls: 't-body' }); fx.in(tl, l3, cue('g5b:three') - 0.1); fx.out(tl, l3, cue('g6') - 0.3);
  ctx.sfx('pop', tLit, { gain: 0.4 }); ctx.sfx('pop', tLit + 0.12, { gain: 0.4, pitch: 2 }); ctx.sfx('pop', tLit + 0.24, { gain: 0.4, pitch: 4 });

  // ------------------------------------------------------------ g6: the jolt
  const G6 = cue('g6'), G7 = cue('g7'), J1 = cue('g6:jolt'), J2 = cue('g6:jolt#2'), PULL = cue('g6:pulls') - 0.1, SLOW = cue('g6:slow') - 0.35;
  const PL = { x: 500, y: 500 }, PR = { x: 1420, y: 500 }, PW = 780, PH = 520;
  const pL = card(dia, { x: PL.x, y: PL.y, w: PW, h: PH, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 30 });
  const pR = card(dia, { x: PR.x, y: PR.y, w: PW, h: PH, fill: C.ink3, rim: 'rgba(120,140,255,.35)', radius: 30 });
  fx.in(tl, pL, G6 + 0.2); fx.in(tl, pR, SLOW, {}); fx.out(tl, pL, G7 - 0.3); fx.out(tl, pR, G7 - 0.3);
  const lN = label(dia, 'NORMAL CHANGE', { x: PL.x, y: 190, size: 52, color: C.cyan, cls: 't-mono' }), lS = label(dia, 'SLOW CHANGE', { x: PR.x, y: 190, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lN, G6 + 0.25); fx.in(tl, lS, SLOW + 0.05); fx.out(tl, lN, G7 - 0.3); fx.out(tl, lS, G7 - 0.3);
  const cvL = canvas2d(pL, { w: PW, h: PH }), cvR = canvas2d(pR, { w: PW, h: PH });
  const arrL = svgLayer(pL, { w: PW, h: PH }); const arr = arrow(arrL, 250, 360, 470, 210, { color: C.sun, width: 10, bend: -0.2 }); gsap.set(arr, { autoAlpha: 0 });
  tl.to(arr, { autoAlpha: 1, duration: 0.05 }, PULL); fx.draw(tl, arr.path, PULL, 0.3); gsap.set(arr.head, { opacity: 0 }); tl.to(arr.head, { opacity: 1, duration: 0.1 }, PULL + 0.25);
  ctx.sfx('thud', J1, { gain: 0.45 }); ctx.sfx('thud', J2, { gain: 0.4, pitch: 2 }); ctx.sfx('whoosh', PULL, { gain: 0.35 });
  const box = (g, x, y, col) => { g.fillStyle = 'rgba(2,4,14,.4)'; rr(g, x - 66 + 6, y - 66 + 12, 132, 132, 22); g.fill(); g.fillStyle = col; rr(g, x - 66, y - 66, 132, 132, 22); g.fill(); };
  ctx.onFrame((t) => {
    if (t < G6 - 0.2 || t > G7 + 0.1) return;
    // left: two abrupt changes, each with motion lines; the eye snaps to it
    let g = cvL.g; g.clearRect(0, 0, PW, PH);
    const n = t >= J2 ? 2 : t >= J1 ? 1 : 0, bx = 560 + (n === 1 ? 26 : 0), by = 170 + (n === 1 ? -14 : 0);
    box(g, bx, by, n === 1 ? C.sun : C.cyan);
    const lastJ = n === 2 ? J2 : J1, lk = n > 0 ? 1 - ramp(t, lastJ, 0.6) : 0;
    if (lk > 0) { g.strokeStyle = `rgba(244,241,234,${(0.9 * lk).toFixed(3)})`; g.lineWidth = 8; g.lineCap = 'round'; for (const [a, r1, r2] of [[-2.6, 92, 132], [-2.2, 96, 140], [2.8, 92, 130], [-0.4, 96, 128]]) { g.beginPath(); g.moveTo(bx + Math.cos(a) * r1, by + Math.sin(a) * r1); g.lineTo(bx + Math.cos(a) * r2, by + Math.sin(a) * r2); g.stroke(); } }
    const snap = t >= PULL ? 1 : 0, wob = 0.5 * Math.sin(t * 1.7);
    eye(g, 190, 380, 190, snap ? 0.9 : wob * (n ? 0 : 1), snap ? -0.8 : 0.1);
    // right: a slow colour change, no lines; the eye wanders
    g = cvR.g; g.clearRect(0, 0, PW, PH);
    if (t < SLOW - 0.1) return;
    const u = sm(ramp(t, SLOW + 0.3, G7 - SLOW - 0.6));
    const a = [61, 220, 255], b = [138, 91, 176];
    box(g, 560, 170, `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], u))).join(',')})`);
    const wx = 0.8 * Math.sin(t * 1.1), wy = 0.6 * Math.sin(t * 1.7 + 1);
    eye(g, 190, 380, 190, wx, wy);
    const qa = ramp(t, cue('g6:Nothing') - 0.1, 0.25);
    if (qa > 0) { g.globalAlpha = qa; g.fillStyle = C.coral; g.font = '800 96px Bricolage'; g.textAlign = 'center'; g.fillText('?', 350, 300); g.globalAlpha = 1; }
  });
  const k6 = keyPhrase(dia, 'No *jolt*', { x: PR.x, y: 860, size: 92 }); fx.in(tl, k6, cue('g6:never') - 0.12); fx.out(tl, k6, G7 - 0.3);
  const k6a = keyPhrase(dia, 'A tiny *jolt*', { x: PL.x, y: 860, size: 92 }); fx.in(tl, k6a, J1 - 0.1); fx.out(tl, k6a, cue('g6:never') - 0.3);

  // ------------------------------------------------------------ g7: so what if...
  const lobe7 = Lobe(dia, { x: 900, y: 560, size: 330 }); lobe7.idle(ctx, { phase: 3 }); lobe7.look(0.7, -0.6);
  fx.in(tl, lobe7, G7 - 0.1); lobe7.squint(tl, G7 + 0.4, 0.9, 0.4); lobe7.blink(tl, cue('g7:fast'));
  const q7 = headline(dia, '*?*', { x: 1170, y: 330, size: 220, width: 300 }); fx.in(tl, q7, cue('g7:take') - 0.1);
  ctx.sfx('pop', cue('g7:take') - 0.1, { gain: 0.4, pitch: 3 });
}
