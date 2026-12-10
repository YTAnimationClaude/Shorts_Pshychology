// Chapter 8 (Color 6 / 6): the color brighter than itself, then the ending.
// x1: a full-frame mid-gray panel with a red disc and the fixation dot (faded in over 0.6 s); the stare x1 -> x4:
// nothing moves except a thin progress bar near the bottom. x4 "Now.": on ONE frame the whole frame becomes one
// uniform blue-green #00C8B4 (disc and surround), the dot stays; untouched until x5. x5: two pickers prove the circle
// and the background are the same pixels (0 200 180). x6: a faint dashed outline where the circle was. x7: three cones,
// the reddish one turned down; "nothing like olo"; change the balance, change the color. e1: six tiles recap the six
// colors. e2-e3: light has wavelengths, color is made (compare, adjust, fill in). e4-e5: the true picture as a window,
// then the gray picture of the opening with its dot, Lobe's eyes, fade.
import { C, W, H, el, svg, clamp, prog } from '/engine/js/core.js';
import { background, place, headline, label, keyPhrase, tag, Lobe, fx, svgLayer, canvas2d } from '/engine/js/kit.js';
import { CONE, cone, unknown, picker, fixDot } from './lib/olo.js';
import { PIC_W, PIC_H, DOT, landscapeCanvas, drawLandscape, drawDot } from './lib/landscape.js';
import { buildPictures, PW as FRUIT_W, PH as FRUIT_H, S as FRUIT_S } from './c3_lines.js';

const GRAY = '#808080', RED = '#E8202A', TEAL = '#00C8B4';
const CX = 960, CY = 540, DISC_R = 280;

// ---------------------------------------------------------------- recap tiles (each a 250 x 250 picture)
const TS = 250;
function tileCanvas() { const cv = document.createElement('canvas'); cv.width = TS; cv.height = TS; cv.className = 'abs'; return cv; }
function tileLandscape() {
  const cv = tileCanvas(), g = cv.getContext('2d'); const s = TS / PIC_H;
  g.save(); g.translate(TS / 2 - DOT.x * s, 0); g.scale(s, s); drawLandscape(g, 'gray', { radius: 0 }); g.restore();
  drawDot(g, TS / 2, TS / 2); return cv;
}
function tileFruit() {
  const cv = tileCanvas(), g = cv.getContext('2d');
  try {
    const P = buildPictures();
    // crop around the bowl (picture px 330..790 x 250..600), gray first, then the colored lines on top
    const sx = 330 * FRUIT_S, sy = 230 * FRUIT_S, sw = 440 * FRUIT_S, sh = 440 * FRUIT_S;
    g.drawImage(P.gray.cv, sx, sy, sw, sh, 0, 0, TS, TS); g.drawImage(P.lines.cv, sx, sy, sw, sh, 0, 0, TS, TS);
  } catch (e) { g.fillStyle = '#8C8C8C'; g.fillRect(0, 0, TS, TS); }
  return cv;
}
function tileChaser() {
  const cv = tileCanvas(), g = cv.getContext('2d');
  g.fillStyle = '#B4B4B4'; g.fillRect(0, 0, TS, TS);
  for (let i = 0; i < 12; i++) {
    if (i === 2) continue;
    const a = -Math.PI / 2 + i * Math.PI / 6, x = TS / 2 + 88 * Math.cos(a), y = TS / 2 + 88 * Math.sin(a);
    const gr = g.createRadialGradient(x, y, 0, x, y, 22); gr.addColorStop(0, 'rgba(216,143,216,1)'); gr.addColorStop(0.45, 'rgba(216,143,216,.9)'); gr.addColorStop(1, 'rgba(216,143,216,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, 22, 0, Math.PI * 2); g.fill();
  }
  g.fillStyle = '#000'; g.fillRect(TS / 2 - 9, TS / 2 - 2.5, 18, 5); g.fillRect(TS / 2 - 2.5, TS / 2 - 9, 5, 18);
  return cv;
}
function tileTeal() {
  const cv = tileCanvas(), g = cv.getContext('2d');
  g.fillStyle = TEAL; g.fillRect(0, 0, TS, TS);
  g.setLineDash([12, 10]); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 5; g.beginPath(); g.arc(TS / 2, TS / 2, 78, 0, Math.PI * 2); g.stroke(); g.setLineDash([]);
  drawDot(g, TS / 2, TS / 2); return cv;
}
// a Lobe in other colors (folds and highlight recolored)
function tintLobe(parent, { x, y, size, color, fold, lite }) {
  const l = Lobe(parent, { x, y, size, color, shadow: false });
  const kids = l.inner.children; kids[1].setAttribute('stroke', fold); kids[2].setAttribute('stroke', lite);
  return l;
}

export default function build(ctx) {
  const { tl, cue } = ctx;
  background(ctx, { fixed: 0 });
  const world = ctx.layer('world', 10), lobeL = ctx.layer('lobe', 15), ui = ctx.layer('ui', 20), stim = ctx.layer('stim', 30), stimUI = ctx.layer('stimui', 32);
  for (const l of [world, lobeL, ui, stim, stimUI]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  // ------------------------------------------------------------ anchors
  const PANEL_IN = cue('x1:Look') - 0.6, CUT = cue('x4'), X5 = cue('x5'), X6 = cue('x6'), X7 = cue('x7');
  const BAR0 = cue('x1:Hold'), BAR1 = CUT - 0.35;

  // ------------------------------------------------------------ x1 intro (before the panel covers the stage)
  const t6 = tag(ui, 'Color 6 / 6'); fx.fadeIn(tl, t6, 0.1, 0.3); fx.fadeOut(tl, t6, PANEL_IN, 0.3);
  const last = keyPhrase(world, 'Last *one*', { x: 960, y: 540, size: 170 });
  fx.in(tl, last, cue('x1:Last') - 0.15); fx.out(tl, last, PANEL_IN + 0.3);
  ctx.sfx('pop', cue('x1:Last') - 0.1, { gain: 0.4 });

  // ------------------------------------------------------------ the stimulus: gray panel + red disc, then one teal field
  const grayP = el('div', 'layer', { background: GRAY }); stim.appendChild(grayP);
  const disc = el('div', 'abs', { left: CX - DISC_R + 'px', top: CY - DISC_R + 'px', width: DISC_R * 2 + 'px', height: DISC_R * 2 + 'px', borderRadius: '50%', background: RED });
  grayP.appendChild(disc);
  const tealP = el('div', 'layer', { background: TEAL }); stim.appendChild(tealP);
  gsap.set(grayP, { autoAlpha: 0 }); gsap.set(tealP, { autoAlpha: 0 });
  // progress bar: far from the dot, low contrast
  const bar = svgLayer(stim);
  bar.appendChild(svg('rect', { x: 660, y: 986, width: 600, height: 10, rx: 5, fill: '#727272' }));
  const barF = svg('rect', { x: 660, y: 986, width: 0, height: 10, rx: 5, fill: '#A2A2A2' }); bar.appendChild(barF);
  gsap.set(bar, { autoAlpha: 0 });
  const dot = fixDot(stim, CX, CY); gsap.set(dot, { autoAlpha: 0 });
  tl.to([grayP, dot], { autoAlpha: 1, duration: 0.6, ease: 'none' }, PANEL_IN);
  tl.to(bar, { autoAlpha: 1, duration: 0.4, ease: 'none' }, BAR0 - 0.4);
  ctx.onFrame((t) => barF.setAttribute('width', (600 * prog(t, BAR0, BAR1)).toFixed(1)));
  tl.to(bar, { autoAlpha: 0, duration: 0.25, ease: 'none' }, BAR1 + 0.02);
  // THE CUT: one frame, gray + red -> one uniform blue-green; the dot stays where it is
  tl.set(tealP, { autoAlpha: 1 }, CUT); tl.set(grayP, { autoAlpha: 0 }, CUT);
  ctx.sfx('thud', CUT, { gain: 0.25 });

  // ------------------------------------------------------------ x5: the same pixels (pickers), x6: the outline
  const pkA = picker(stimUI, { x: 880, y: 640, cx: 380, cy: 720, hex: TEAL, title: 'CIRCLE' });
  const pkB = picker(stimUI, { x: 1430, y: 300, cx: 1540, cy: 720, hex: TEAL, title: 'AROUND IT' });
  const pA = cue('x5:circle#2') - 0.15, pB = cue('x5:background') - 0.1;
  for (const [pk, at] of [[pkA, pA], [pkB, pB]]) {
    gsap.set(pk, { autoAlpha: 0 }); tl.to(pk, { autoAlpha: 1, duration: 0.2 }, at);
    tl.fromTo(pk.card, { scale: 0.7 }, { scale: 1, duration: 0.35, ease: 'back.out(1.8)', immediateRender: false }, at);
    ctx.sfx('pop', at + 0.05, { gain: 0.4, pitch: pk === pkA ? 0 : 3 });
  }
  const same = keyPhrase(stimUI, 'Same *pixels*', { x: 960, y: 905, size: 92 });
  fx.in(tl, same, cue('x5:same#2') - 0.15);
  ctx.sfx('ding', cue('x5:same#2'), { gain: 0.4 });
  const x6out = X6 - 0.2;
  [pkA, pkB].forEach((n) => tl.to(n, { autoAlpha: 0, duration: 0.25 }, x6out)); fx.out(tl, same, x6out);
  const outline = svgLayer(stimUI);
  const oc = svg('circle', { cx: CX, cy: CY, r: DISC_R, fill: 'none', stroke: 'rgba(255,255,255,.5)', 'stroke-width': 7, 'stroke-dasharray': '26 20' }); outline.appendChild(oc);
  gsap.set(outline, { autoAlpha: 0 });
  tl.to(outline, { autoAlpha: 1, duration: 0.6, ease: 'none' }, cue('x6:circle') - 0.1);
  const glows = keyPhrase(stimUI, 'For *many*, it glows', { x: 960, y: 905, size: 92 });
  fx.in(tl, glows, cue('x6:glows') - 0.2); fx.out(tl, glows, X7 - 0.45);
  // back to the ink stage (slow fade: no sudden full-screen change)
  const panelOut = X7 - 0.5;
  tl.to([tealP, dot, outline], { autoAlpha: 0, duration: 0.8, ease: 'none' }, panelOut);

  // ------------------------------------------------------------ Lobe (after the experiment)
  const lobe = Lobe(lobeL, { x: 1720, y: 880, size: 240 }); lobe.idle(ctx, { amp: 7 }); gsap.set(lobe, { autoAlpha: 0 });
  fx.in(tl, lobe, X7 + 0.2);
  [52.4, 56.0, 60.6, 66.4, 70.0, 73.4, 77.0, 82.0, 85.3, 89.0, 93.5, 97.0, 100.4].forEach((b) => lobe.blink(tl, b));
  const t6b = tag(ui, 'Color 6 / 6'); fx.fadeIn(tl, t6b, X7 + 0.2, 0.4); fx.fadeOut(tl, t6b, cue('e1') - 0.3, 0.3);

  // ============================================================ x7: the reddish cones turned down in that spot
  const cx7 = [520, 760, 1000];
  const cones = ['L', 'M', 'S'].map((k, i) => cone(world, { x: cx7[i], y: 500, size: 170, color: CONE[k] }));
  cones.forEach((c, i) => { fx.in(tl, c, X7 + 0.1 + i * 0.08); tl.to(c.glow, { autoAlpha: 0.75, duration: 0.3 }, X7 + 0.3 + i * 0.08); });
  ctx.sfx('pop', X7 + 0.15, { gain: 0.35 });
  const downAt = cue('x7:turned') - 0.05;
  tl.to(cones[0].glow, { autoAlpha: 0, duration: 0.6 }, downAt); tl.to(cones[0], { opacity: 0.32, duration: 0.6 }, downAt);
  // a dimmer knob turning down above the reddish cone
  const knob = svgLayer(world);
  const kg = svg('g', { transform: 'translate(520 230)' });
  kg.append(svg('circle', { r: 56, fill: C.ink3 }), svg('path', { d: 'M-44 30 A54 54 0 1 1 44 30', fill: 'none', stroke: C.line, 'stroke-width': 8, 'stroke-linecap': 'round' }));
  const needle = svg('path', { d: 'M0 0 L0 -40', stroke: C.paper, 'stroke-width': 10, 'stroke-linecap': 'round' }); kg.append(needle, svg('circle', { r: 10, fill: C.paper }));
  knob.appendChild(kg); gsap.set(knob, { autoAlpha: 0 });
  const kn = { a: 50 }; needle.setAttribute('transform', 'rotate(50)');
  tl.to(knob, { autoAlpha: 1, duration: 0.25 }, downAt - 0.25);
  tl.to(kn, { a: -125, duration: 0.7, ease: 'power3.inOut', onUpdate: () => needle.setAttribute('transform', `rotate(${kn.a.toFixed(1)})`) }, downAt);
  ctx.sfx('swish', downAt, { gain: 0.35, pitch: -3 });
  const down = keyPhrase(world, 'Reddish, turned *down*', { x: 760, y: 880, size: 88 });
  fx.in(tl, down, cue('x7:reddish') - 0.2); fx.out(tl, down, cue('x7:So') - 0.2);
  // the same light, in the spot and around it: one teal swatch with the spot marked
  const sw = el('div', '', { width: '400px', height: '400px', borderRadius: '30px', background: TEAL, boxShadow: '0 30px 54px rgba(2,4,14,.5)' });
  world.appendChild(sw); place(sw, 1440, 470);
  const swO = svg('svg', { width: 400, height: 400, viewBox: '0 0 400 400', style: 'position:absolute;left:0;top:0' });
  swO.appendChild(svg('circle', { cx: 200, cy: 200, r: 110, fill: 'none', stroke: 'rgba(255,255,255,.6)', 'stroke-width': 7, 'stroke-dasharray': '18 14' })); sw.appendChild(swO);
  const swL = label(world, 'Same light', { x: 1440, y: 725, size: 52, color: C.cyan });
  fx.in(tl, sw, cue('x7:same') - 0.25); fx.in(tl, swL, cue('x7:light') - 0.15);
  ctx.sfx('pop', cue('x7:same') - 0.2, { gain: 0.35, pitch: 2 });
  const moreBG = keyPhrase(world, '*More* blue-green there', { x: 760, y: 880, size: 88 });
  fx.in(tl, moreBG, cue('x7:more') - 0.2); fx.out(tl, moreBG, cue("x7:It's") - 0.2);
  tl.to(swO.firstChild, { attr: { 'stroke-width': 12 }, duration: 0.3, yoyo: true, repeat: 1 }, cue('x7:there') - 0.1);
  lobe.lookTo(tl, X7 + 0.3, -1, -0.5); lobe.lookTo(tl, cue('x7:same'), -0.6, -0.8);
  // nothing like olo
  const nAt = cue("x7:It's") - 0.2;
  fx.out(tl, sw, nAt); fx.out(tl, swL, nAt);
  const q = unknown(world, { x: 1440, y: 470, w: 330, h: 250, size: 170, label: 'OLO' });
  fx.in(tl, q, nAt + 0.1);
  const neq = svgLayer(world); neq.appendChild(svg('path', { d: 'M1140 444 H1220 M1140 496 H1220 M1196 410 L1164 530', stroke: C.coral, 'stroke-width': 16, 'stroke-linecap': 'round', fill: 'none' }));
  gsap.set(neq, { autoAlpha: 0 }); tl.to(neq, { autoAlpha: 1, duration: 0.2 }, cue('x7:nothing'));
  const nothing = keyPhrase(world, 'Nothing like *olo*', { x: 760, y: 880, size: 88 });
  fx.in(tl, nothing, cue('x7:nothing') - 0.15); fx.out(tl, nothing, cue('x7:But') - 0.15);
  ctx.sfx('thud', cue('x7:nothing'), { gain: 0.3 });
  lobe.lookTo(tl, nAt, -0.5, -0.8);
  // the lesson
  const lesAt = cue('x7:But') - 0.15;
  [...cones, knob, q, neq].forEach((n) => fx.out(tl, n, lesAt));
  const lesson = headline(world, 'Change the *balance*\nchange the *color*', { x: 900, y: 460, size: 130, width: 1500 });
  gsap.set(lesson, { autoAlpha: 1 }); gsap.set(lesson.words, { autoAlpha: 0, y: 40, scale: 0.8 });
  const w1 = lesson.words.slice(0, 3), w2 = lesson.words.slice(3);
  tl.to(w1, { autoAlpha: 1, y: 0, scale: 1, duration: 0.34, ease: 'back.out(1.6)', stagger: 0.12 }, cue('x7:Change') - 0.15);
  tl.to(w2, { autoAlpha: 1, y: 0, scale: 1, duration: 0.34, ease: 'back.out(1.6)', stagger: 0.12 }, cue('x7:change#2') - 0.15);
  ctx.sfx('pop', cue('x7:balance') - 0.1, { gain: 0.4 }); ctx.sfx('pop', cue('x7:color') - 0.1, { gain: 0.4, pitch: 4 });
  const lessonSub = label(world, 'SAME LESSON', { x: 900, y: 250, size: 52, color: C.cyan, cls: 't-mono' });
  fx.in(tl, lessonSub, cue('x7:lesson') - 0.2);
  lobe.lookTo(tl, lesAt + 0.2, -1, -0.6); lobe.surprise(tl, cue('x7:color'), 0.5);
  fx.out(tl, lesson, cue('e1') - 0.25); fx.out(tl, lessonSub, cue('e1') - 0.25);

  // ============================================================ e1: six tiles, lit as they are named
  const E1 = cue('e1');
  const TX = (i) => 960 + (i - 2.5) * 290, TY = 450;
  const tiles = [];
  const mkTile = (i, fill) => { const c = el('div', '', { width: TS + 'px', height: TS + 'px', borderRadius: '28px', overflow: 'hidden', background: fill, boxShadow: '0 26px 46px rgba(2,4,14,.5)' }); world.appendChild(c); place(c, TX(i), TY); tiles.push(c); return c; };
  mkTile(0, '#888').appendChild(tileLandscape());
  mkTile(1, '#888').appendChild(tileFruit());
  const t3 = mkTile(2, '#57C9BE');           // the c4 look: a blue-green cast, Lobe gray-teal
  t3.appendChild(el('div', 'abs', { left: '0px', top: '170px', width: TS + 'px', height: '80px', background: '#3E8F7F' }));
  tintLobe(t3, { x: TS / 2, y: 120, size: 150, color: '#597874', fold: '#4A6460', lite: '#6E8C88' });
  const t4 = mkTile(3, C.ink3);
  t4.appendChild(el('div', 'abs', { left: '0px', top: TS / 2 - 8 + 'px', width: TS + 'px', height: '16px', background: C.cyan }));
  Lobe(t4, { x: TS / 2, y: TS / 2, size: 120, shadow: false });
  mkTile(4, '#B4B4B4').appendChild(tileChaser());
  mkTile(5, TEAL).appendChild(tileTeal());
  const rims = tiles.map((c) => { const r = el('div', 'abs', { left: '0px', top: '0px', width: TS + 'px', height: TS + 'px', borderRadius: '28px', boxShadow: `inset 0 0 0 8px ${C.sun}`, opacity: 0 }); c.appendChild(r); return r; });
  tiles.forEach((c, i) => { gsap.set(c, { autoAlpha: 0 }); tl.fromTo(c, { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 0.35, scale: 0.92, duration: 0.35, ease: 'back.out(1.6)', immediateRender: false }, cue('e1:six') - 0.25 + i * 0.07); });
  ctx.sfx('swish', cue('e1:six') - 0.2, { gain: 0.35 });
  const six = keyPhrase(world, '*6* colors', { x: 960, y: 800, size: 96 });
  fx.in(tl, six, cue('e1:six') - 0.1); fx.out(tl, six, cue('e1:painted') - 0.35);
  const NAMED = ['e1:painted', 'e1:Lines', 'e1:gray', 'e1:line', 'e1:green', 'e1:color'];
  NAMED.forEach((c, i) => {
    const at = cue(c) - 0.15;
    tl.to(tiles[i], { autoAlpha: 1, scale: 1.06, duration: 0.3, ease: 'back.out(2)' }, at);
    tl.to(rims[i], { opacity: 1, duration: 0.2 }, at);
    if (i > 0) { tl.to(tiles[i - 1], { scale: 1, duration: 0.3 }, at); tl.to(rims[i - 1], { opacity: 0, duration: 0.3 }, at); }
    ctx.sfx('pop', at + 0.05, { gain: 0.4, pitch: i * 2 });
    lobe.lookTo(tl, at, i < 4 ? -1 : -0.6, -0.8);
  });
  const nums = tiles.map((c, i) => { const n = label(world, String(i + 1), { x: TX(i), y: TY + 175, size: 56, color: C.mute, cls: 't-display' }); gsap.set(n, { autoAlpha: 0 }); tl.to(n, { autoAlpha: 1, duration: 0.2 }, cue(NAMED[i]) - 0.15); return n; });
  const glowK = keyPhrase(world, 'Brighter than *itself*', { x: 960, y: 800, size: 88 });
  fx.in(tl, glowK, cue('e1:brighter') - 0.2); fx.out(tl, glowK, cue('e2') - 0.2);

  // ============================================================ e2: light has wavelengths, not colors
  const E2 = cue('e2');
  tiles.forEach((c, i) => tl.to(c, { x: 960 + (i - 2.5) * 70, y: 470, scale: 0.5, rotation: (i - 2.5) * 4, duration: 0.6, ease: 'power3.inOut' }, E2 - 0.1 + i * 0.03));
  nums.forEach((n) => fx.out(tl, n, E2 - 0.15));
  tl.to(rims[5], { opacity: 0, duration: 0.3 }, E2);
  const share = keyPhrase(world, 'What they *share*', { x: 960, y: 760, size: 92 });
  fx.in(tl, share, cue('e2:share') - 0.25); fx.out(tl, share, cue('e2:Color') - 0.2);
  tiles.forEach((c) => fx.out(tl, c, cue('e2:Color') - 0.3));
  ctx.sfx('swish', E2, { gain: 0.35 });
  // a light wave travelling from a lamp to Lobe, drawn in paper only (no color)
  const wave = svgLayer(world); gsap.set(wave, { autoAlpha: 0 });
  const lamp = svg('g', { transform: 'translate(260 420)' });
  lamp.append(svg('circle', { r: 86, fill: 'rgba(244,241,234,.14)' }), svg('circle', { r: 54, fill: C.paper }));
  const wp = svg('path', { d: '', fill: 'none', stroke: C.paper, 'stroke-width': 10, 'stroke-linecap': 'round' });
  const lam = svg('g', {});
  lam.append(svg('path', { d: 'M0 0 V-30 M0 -15 H180 M180 0 V-30', stroke: C.sun, 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }));
  wave.append(lamp, wp, lam); gsap.set(lam, { autoAlpha: 0 });
  const WX0 = 380, WX1 = 1380, WY = 420, WL = 180;
  ctx.onFrame((t) => {
    if (t < E2 || t > cue('e3') + 0.5) return;
    let d = ''; const ph = t * 5.5;
    for (let x = WX0; x <= WX1; x += 6) { const env = Math.min(1, (x - WX0) / 60, (WX1 - x) / 60); d += (d ? ' L' : 'M') + x + ' ' + (WY + 50 * env * Math.sin((x - WX0) / WL * Math.PI * 2 - ph)).toFixed(1); }
    wp.setAttribute('d', d);
  });
  lam.setAttribute('transform', `translate(${WX0 + WL * 1.75 - 45 * 0} ${WY - 80})`);
  tl.to(wave, { autoAlpha: 1, duration: 0.4 }, cue('e2:Color') - 0.15);
  tl.to(lobe, { x: 1580, y: 430, scale: 1.2, duration: 0.7, ease: 'power3.inOut' }, cue('e2:Color') - 0.25);
  lobe.lookTo(tl, cue('e2:Color'), -1, 0);
  const notThere = keyPhrase(world, 'Not *out* *there*', { x: 880, y: 760, size: 92 });
  fx.in(tl, notThere, cue('e2:isn\'t') - 0.2); fx.out(tl, notThere, cue('e2:Light') - 0.2);
  tl.to(lam, { autoAlpha: 1, duration: 0.25 }, cue('e2:wavelengths') - 0.15);
  const waveK = keyPhrase(world, 'Light has *wavelengths*', { x: 880, y: 760, size: 92 });
  fx.in(tl, waveK, cue('e2:Light') - 0.15); fx.out(tl, waveK, cue('e2:It') - 0.2);
  ctx.sfx('shimmer', cue('e2:wavelengths') - 0.1, { gain: 0.3 });
  const noCol = keyPhrase(world, 'Not *colors*', { x: 880, y: 760, size: 92 });
  fx.in(tl, noCol, cue('e2:doesn\'t') - 0.15); fx.out(tl, noCol, cue('e3') - 0.2);

  // ============================================================ e3: color is made (compare, adjust, fill in)
  const E3 = cue('e3');
  tl.to(wave, { autoAlpha: 0, duration: 0.3 }, E3 - 0.25);
  tl.to(lobe, { x: 1720, y: 880, scale: 1, duration: 0.6, ease: 'power3.inOut' }, E3 - 0.2);
  const made = headline(world, 'Color is *made*', { x: 960, y: 200, size: 140, width: 1500 });
  fx.words(tl, made, cue('e3:Color') - 0.15, { stagger: 0.1 });
  tl.to(made.words[2], { scale: 1.12, duration: 0.18, yoyo: true, repeat: 1 }, cue('e3:makes') - 0.05);
  ctx.sfx('pop', cue('e3:makes') - 0.05, { gain: 0.4 });
  const SX = [480, 960, 1440], SY = 520;
  const stepCard = (i) => { const c = el('div', '', { width: '360px', height: '300px', borderRadius: '30px', background: C.ink3, boxShadow: '0 26px 46px rgba(2,4,14,.45), inset 3px 3px 0 rgba(120,140,255,.3)' }); world.appendChild(c); place(c, SX[i], SY); return c; };
  const s1 = stepCard(0), s2 = stepCard(1), s3 = stepCard(2);
  // 1 compare three signals
  const s1v = svg('svg', { width: 360, height: 300, viewBox: '0 0 360 300', style: 'position:absolute;left:0;top:0' });
  const sb = [['L', 0.7], ['M', 0.85], ['S', 0.45]].map(([k, v], i) => { const b = svg('rect', { x: 70 + i * 82, y: 250 - 190 * v, width: 58, height: 190 * v, rx: 14, fill: CONE[k] }); s1v.appendChild(b); return b; });
  s1.appendChild(s1v);
  // 2 adjust for the light: a lamp whose glow is divided back out
  const s2v = svg('svg', { width: 360, height: 300, viewBox: '0 0 360 300', style: 'position:absolute;left:0;top:0' });
  const lampG = svg('circle', { cx: 180, cy: 130, r: 92, fill: 'rgba(255,210,63,.22)' });
  s2v.append(lampG, svg('path', { d: 'M150 120 A30 30 0 1 1 210 120 C210 140 198 150 196 170 H164 C162 150 150 140 150 120 Z', fill: C.sun }), svg('rect', { x: 162, y: 176, width: 36, height: 26, rx: 6, fill: '#D9A514' }));
  s2.appendChild(s2v);
  // 3 fill in: a ring with a hole that floods
  const s3v = svg('svg', { width: 360, height: 300, viewBox: '0 0 360 300', style: 'position:absolute;left:0;top:0' });
  s3v.append(svg('rect', { x: 60, y: 40, width: 240, height: 220, rx: 24, fill: C.cyan }));
  const hole = svg('circle', { cx: 180, cy: 150, r: 64, fill: C.ink3 }); const holeO = svg('circle', { cx: 180, cy: 150, r: 64, fill: 'none', stroke: C.paper, 'stroke-width': 6, 'stroke-dasharray': '14 10' });
  s3v.append(hole, holeO); s3.appendChild(s3v);
  const SL = ['Compare', 'Adjust', 'Fill in'].map((t, i) => label(world, t, { x: SX[i], y: SY + 215, size: 56, color: C.cyan, cls: 't-display' }));
  [[s1, SL[0], 'e3:compares'], [s2, SL[1], 'e3:adjusts'], [s3, SL[2], 'e3:fills']].forEach(([c, l, cu], i) => {
    fx.in(tl, c, cue(cu) - 0.25); fx.in(tl, l, cue(cu) - 0.15); ctx.sfx('pop', cue(cu) - 0.2, { gain: 0.4, pitch: i * 3 });
  });
  sb.forEach((b, i) => tl.fromTo(b, { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, cue('e3:three') - 0.1 + i * 0.1));
  tl.fromTo(lampG, { attr: { r: 40 } }, { attr: { r: 120 }, duration: 0.5, ease: 'power2.out', immediateRender: false }, cue('e3:light') - 0.15);
  tl.to(lampG, { attr: { r: 70 }, duration: 0.5, ease: 'power2.inOut' }, cue('e3:thinks'));
  tl.to(hole, { attr: { r: 0 }, duration: 0.8, ease: 'power2.inOut' }, cue('e3:fills') + 0.1);
  tl.to(hole, { attr: { fill: C.cyan }, duration: 0.8, ease: 'power2.in' }, cue('e3:fills') + 0.1);
  lobe.lookTo(tl, cue('e3:compares'), -1, -0.8); lobe.lookTo(tl, cue('e3:fills'), -0.6, -0.8);
  const e3out = cue('e4') - 0.25;
  [made, s1, s2, s3, ...SL].forEach((n) => fx.out(tl, n, e3out));

  // ============================================================ e4: a window; e5: the gray picture of the opening
  const E4 = cue('e4'), E5 = cue('e5');
  const win = el('div', '', { width: PIC_W + 'px', height: PIC_H + 'px', borderRadius: '36px', boxShadow: '0 34px 60px rgba(2,4,14,.55), 0 6px 0 rgba(2,4,14,.35)' });
  world.appendChild(win); place(win, 960, 515);
  const frame = el('div', 'abs', { left: '-34px', top: '-34px', width: PIC_W + 68 + 'px', height: PIC_H + 68 + 'px', borderRadius: '52px', background: C.paper, boxShadow: 'inset 4px 4px 0 #FFFFFF, inset -6px -6px 0 #CFC9BC' });
  win.appendChild(frame);
  const cvT = landscapeCanvas('true'), cvG = landscapeCanvas('gray'); cvT.className = cvG.className = 'abs';
  win.append(cvG, cvT);
  const dd = document.createElement('canvas'); dd.width = 40; dd.height = 40; dd.className = 'abs'; dd.style.left = DOT.x - 20 + 'px'; dd.style.top = DOT.y - 20 + 'px';
  drawDot(dd.getContext('2d'), 20, 20); win.appendChild(dd); gsap.set(dd, { autoAlpha: 0 });
  gsap.set(win, { scale: 0.74, y: 470, autoAlpha: 0 });
  tl.fromTo(win, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 0.74, duration: 0.6, ease: 'back.out(1.4)', immediateRender: false }, E4 - 0.1);
  ctx.sfx('swish', E4 - 0.05, { gain: 0.4 }); ctx.sfx('shimmer', cue('e4:good'), { gain: 0.3 });
  tl.to(lobe, { x: 1720, y: 900, scale: 0.8, duration: 0.5, ease: 'power3.inOut' }, E4 - 0.1);
  lobe.lookTo(tl, E4 + 0.2, -0.9, -0.7);
  const winK = keyPhrase(world, 'Like a *window*', { x: 960, y: 905, size: 88 });
  fx.in(tl, winK, cue('e4:window') - 0.25); fx.out(tl, winK, E5 - 0.2);
  // e5: made right there -> the window frame goes, the picture returns to the opening's place, and it is gray again
  const madeAt = cue('e5:made') - 0.3;
  tl.to(frame, { autoAlpha: 0, duration: 0.4 }, E5 + 0.1);
  tl.to(win, { scale: 1, y: 515, duration: 0.9, ease: 'power3.inOut' }, E5 + 0.1);
  tl.to(cvT, { autoAlpha: 0, duration: 0.6, ease: 'none' }, madeAt);
  tl.to(dd, { autoAlpha: 1, duration: 0.25 }, madeAt + 0.4);
  ctx.sfx('drop', madeAt, { gain: 0.35 });
  tl.to(lobe, { x: 1700, y: 870, scale: 1, duration: 0.5, ease: 'power3.inOut' }, cue('e5:there') - 0.2);
  lobe.lookTo(tl, cue('e5:Behind') - 0.2, -0.2, -0.1);
  tl.to(lobe.state, { wide: 0.35, duration: 0.25, onUpdate: lobe.apply }, cue('e5:eyes') - 0.1);
  lobe.blink(tl, cue('e5:eyes') + 0.6);
}
