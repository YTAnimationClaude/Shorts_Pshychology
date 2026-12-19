// Chapter 4 (Task 3 / 4): the tip of the tongue. Three definitions, each built as a picture while it is read
// (a ship measuring the sun's angle; a shoelace tip; two arrows facing each other), then empty letter slots and a
// draining cyan bar for the pause; the word fills the slots only when the narrator says it (SEXTANT 7, AGLET 5,
// PALINDROME 10). e9 the word just out of reach (first letter showing), e10 the study (a lecture room, two chips),
// e11 a week strip with one sun dot, e12 the word behind a closed door: "The way in". No objects of the test.
import { C, el, svg } from '/engine/js/core.js';
import { background, label, keyPhrase, tag, card, Lobe, fx, svgLayer, figure } from '/engine/js/kit.js';

// the definitions' card (stage px)
const SC = { x: 900, y: 370, w: 1160, h: 460 };
const SLOT_Y = 780;          // centre of the letters
const BAR = { x: 900, y: 915, w: 420 };

export default function build(ctx) {
  const { tl, cue } = ctx;
  const B = (id) => ctx.beat(id);
  background(ctx);
  const world = ctx.layer('world', 10), top = ctx.layer('top', 20), ui = ctx.layer('ui', 30);
  for (const l of [world, top, ui]) tl.to(l, { opacity: 0, duration: 0.3, ease: 'none' }, ctx.dur - 0.3);

  const t1 = tag(ui, 'Task 3 / 4'); fx.fadeIn(tl, t1, 0.2, 0.35); fx.fadeOut(tl, t1, cue('e9:tip') - 0.4, 0.3);

  // ------------------------------------------------------------ Lobe + bubble (e1)
  const lobe = Lobe(top, { x: 960, y: 600, size: 300 }); lobe.idle(ctx); lobe.look(0.3, -0.4);
  fx.in(tl, lobe, 0.1, { dur: 0.4 });
  const bub = el('div', '', { width: '220px', height: '190px' }); top.appendChild(bub);
  const bs = svgLayer(bub, { w: 220, h: 190 });
  bs.append(svg('path', { d: 'M40 0 H180 Q220 0 220 40 V110 Q220 150 180 150 H90 L40 190 L56 150 H40 Q0 150 0 110 V40 Q0 0 40 0 Z', fill: C.paper }));
  bub.appendChild(el('div', 't-display abs', { left: 0, top: '8px', width: '220px', textAlign: 'center', fontSize: '130px', color: C.ink3 }, '?'));
  gsap.set(bub, { x: 1110, y: 250 }); bub.classList.add('abs');
  fx.in(tl, bub, cue('e1:word') - 0.15); ctx.sfx('pop', cue('e1:word') - 0.1, { gain: 0.5 });
  tl.to(bub, { rotation: -6, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('e1:Try'));
  lobe.blink(tl, 1.4); lobe.lookTo(tl, cue('e1:Try'), 0, 0.1); lobe.squint(tl, cue('e1:before'), 0.5, 0.3);
  fx.out(tl, bub, cue('e2') - 0.35);
  // Lobe to the bottom right for the definitions
  tl.to(lobe, { x: 1700, y: 805, scale: 0.6, duration: 0.6, ease: 'power3.inOut' }, cue('e2') - 0.4);
  lobe.lookTo(tl, cue('e2'), -1, -0.6);

  // ------------------------------------------------------------ shared pieces
  const bar = el('div', '', { width: BAR.w + 'px', height: '14px', borderRadius: '7px', background: 'rgba(244,241,234,.16)' });
  const barFill = el('div', 'abs', { left: 0, top: 0, width: BAR.w + 'px', height: '14px', borderRadius: '7px', background: C.cyan, transformOrigin: '0 50%' });
  bar.appendChild(barFill); world.appendChild(bar);
  gsap.set(bar, { x: BAR.x - BAR.w / 2, y: BAR.y - 7, autoAlpha: 0 }); bar.classList.add('abs');
  const drain = (a, b) => {
    tl.set(barFill, { scaleX: 1 }, a - 0.25);
    tl.to(bar, { autoAlpha: 1, duration: 0.2, ease: 'none' }, a - 0.25);
    tl.to(barFill, { scaleX: 0, duration: b - a, ease: 'none' }, a);
    tl.to(bar, { autoAlpha: 0, duration: 0.2, ease: 'none' }, b);
  };

  // ------------------------------------------------------------ e2: the ship measuring the sun (no word yet)
  const sea = card(world, { ...SC, fill: '#1B2552', radius: 28, rim: 'rgba(255,255,255,.18)' }); sea.style.overflow = 'hidden';
  const ss = svgLayer(sea, { w: SC.w, h: SC.h });
  const HZ = 330;
  ss.append(
    svg('rect', { x: 0, y: 190, width: SC.w, height: HZ - 190, fill: '#2A3370' }),
    svg('rect', { x: 0, y: 260, width: SC.w, height: HZ - 260, fill: '#3B3C7A' }),
    svg('rect', { x: 0, y: HZ, width: SC.w, height: SC.h - HZ, fill: '#17466A' }),
    svg('rect', { x: 0, y: HZ + 52, width: SC.w, height: SC.h - HZ - 52, fill: '#123A5A' }),
  );
  const waves = svg('g', { stroke: '#2E6F94', 'stroke-width': 6, 'stroke-linecap': 'round' }); ss.appendChild(waves);
  [[120, 372, 80], [430, 400, 110], [760, 366, 70], [980, 420, 90], [250, 430, 60], [640, 440, 90]].forEach(([x, y, w]) => waves.appendChild(svg('line', { x1: x, y1: y, x2: x + w, y2: y })));
  // the sun, low over the sea
  const SUN = [880, 150];
  const sunG = svg('g', {}); ss.appendChild(sunG);
  sunG.append(svg('circle', { cx: SUN[0], cy: SUN[1], r: 62, fill: 'rgba(255,210,63,.16)' }), svg('circle', { cx: SUN[0], cy: SUN[1], r: 46, fill: C.sun }), svg('circle', { cx: SUN[0] - 12, cy: SUN[1] - 12, r: 14, fill: '#FFE38A' }));
  // stars
  const stars = [[150, 70], [300, 120], [470, 56], [620, 110], [1040, 70], [1100, 160], [760, 40], [220, 190]].map(([x, y], i) => {
    const r = i % 3 === 0 ? 16 : 11;
    const p = svg('path', { d: `M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r} Z`, fill: C.paper });
    ss.appendChild(p); return p;
  });
  // the ship (a small motor ship, no sails), on the horizon at the left
  const ship = svg('g', {}); ss.appendChild(ship);
  ship.append(
    svg('path', { d: 'M150 300 L330 300 L312 334 L172 334 Z', fill: '#5A3A2A' }),
    svg('path', { d: 'M250 300 L330 300 L312 334 L262 334 Z', fill: '#432A1E' }),
    svg('rect', { x: 190, y: 262, width: 70, height: 38, rx: 4, fill: '#E4DCCB' }),
    svg('rect', { x: 236, y: 262, width: 24, height: 38, fill: '#C4BBA8' }),
    svg('rect', { x: 202, y: 272, width: 14, height: 12, fill: '#2A3370' }), svg('rect', { x: 224, y: 272, width: 10, height: 12, fill: '#2A3370' }),
    svg('rect', { x: 276, y: 226, width: 7, height: 74, fill: '#C4BBA8' }),
    svg('path', { d: 'M283 228 L316 238 L283 248 Z', fill: C.coral }),
  );
  // the angle: from the ship along the horizon, and up to the sun
  const P0 = [340, HZ - 4];
  const angG = svg('g', {}); ss.appendChild(angG);
  const lnH = svg('line', { x1: P0[0], y1: P0[1], x2: 1120, y2: P0[1], stroke: C.paper, 'stroke-width': 6, 'stroke-dasharray': '18 14', 'stroke-linecap': 'round', opacity: 0.8 });
  const lnS = svg('line', { x1: P0[0], y1: P0[1], x2: SUN[0] - 40, y2: SUN[1] + 12, stroke: C.paper, 'stroke-width': 6, 'stroke-dasharray': '18 14', 'stroke-linecap': 'round', opacity: 0.8 });
  const ang = Math.atan2(P0[1] - SUN[1], SUN[0] - P0[0]), R = 230;
  const ax = P0[0] + R * Math.cos(ang), ay = P0[1] - R * Math.sin(ang);
  const wedge = svg('path', { d: `M${P0[0]} ${P0[1]} L${P0[0] + R} ${P0[1]} A${R} ${R} 0 0 0 ${ax.toFixed(1)} ${ay.toFixed(1)} Z`, fill: 'rgba(255,210,63,.22)' });
  const arc = svg('path', { d: `M${P0[0] + R} ${P0[1]} A${R} ${R} 0 0 0 ${ax.toFixed(1)} ${ay.toFixed(1)}`, fill: 'none', stroke: C.sun, 'stroke-width': 10, 'stroke-linecap': 'round' });
  angG.append(wedge, lnH, lnS, arc);

  fx.in(tl, sea, cue('e2:instrument') - 0.2); ctx.sfx('swish', cue('e2:instrument') - 0.2, { gain: 0.45 });
  gsap.set(ship, { opacity: 0, x: -120 });
  tl.to(ship, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' }, cue('e2:sailors') - 0.15);
  tl.to(ship, { y: 3, rotation: 1.2, svgOrigin: '240 320', duration: 1.1, ease: 'sine.inOut', yoyo: true, repeat: 7 }, cue('e2:sailors') + 0.5);
  gsap.set([lnH, lnS, wedge, arc], { opacity: 0 });
  tl.to(lnH, { opacity: 0.8, duration: 0.3 }, cue('e2:measure') - 0.1);
  tl.to(lnS, { opacity: 0.8, duration: 0.3 }, cue('e2:angle') - 0.15);
  tl.to(wedge, { opacity: 1, duration: 0.3 }, cue('e2:angle'));
  tl.set(arc, { opacity: 1 }, cue('e2:angle')); fx.draw(tl, arc, cue('e2:angle'), 0.45);
  ctx.sfx('pop', cue('e2:angle'), { gain: 0.4, pitch: 2 });
  gsap.set(sunG, { svgOrigin: `${SUN[0]} ${SUN[1]}` });
  tl.fromTo(sunG, { scale: 0.6 }, { scale: 1, duration: 0.4, ease: 'back.out(2)', immediateRender: false }, cue('e2:sun') - 0.1);
  tl.to(sunG, { scale: 1.12, duration: 0.2, yoyo: true, repeat: 1 }, cue('e2:sun') + 0.35);
  stars.forEach((s, i) => { gsap.set(s, { opacity: 0 }); tl.to(s, { opacity: 0.9, duration: 0.25 }, cue('e2:stars') - 0.1 + i * 0.06); });
  tl.to(lnH, { opacity: 1, strokeWidth: 9, duration: 0.25, yoyo: true, repeat: 1 }, cue('e2:horizon') - 0.05);
  // the pause: stars twinkle slowly (pure function of time)
  ctx.onFrame((t) => { if (t < cue('e2') || t > cue('e5')) return; stars.forEach((s, i) => { if (t > cue('e2:stars') + 1) s.setAttribute('opacity', (0.65 + 0.3 * Math.sin(t * 1.3 + i * 1.7)).toFixed(3)); }); });
  drain(B('e2').e, cue('e3'));
  lobe.lookTo(tl, cue('e2:sun'), -0.5, -0.8); lobe.blink(tl, cue('e2:horizon') + 0.6); lobe.squint(tl, B('e2').e + 0.6, 1.2, 0.35);

  // ------------------------------------------------------------ letter slots
  function makeSlots(word, { cx = SC.x, cy = SLOT_Y } = {}) {
    const n = word.length;
    const sw = n > 8 ? 92 : n > 6 ? 112 : 122, gap = n > 8 ? 18 : 22, size = n > 8 ? 100 : 116;
    const total = n * sw + (n - 1) * gap, x0 = cx - total / 2;
    const g = el('div', 'layer'); world.appendChild(g);
    const lines = [], letters = [];
    for (let i = 0; i < n; i++) {
      const x = x0 + i * (sw + gap);
      const ln = el('div', 'abs', { left: x + 'px', top: cy + 64 + 'px', width: sw + 'px', height: '10px', borderRadius: '5px', background: C.paper, opacity: 0.6, transformOrigin: '50% 50%' });
      const lt = el('div', 't-display abs', { left: x - 20 + 'px', top: cy - size * 0.5 + 'px', width: sw + 40 + 'px', textAlign: 'center', fontSize: size + 'px', lineHeight: 1, color: i === 0 ? C.sun : C.paper }, word[i]);
      g.append(ln, lt); lines.push(ln); letters.push(lt);
    }
    gsap.set(lines, { scaleX: 0 }); gsap.set(letters, { autoAlpha: 0 });
    return {
      g, lines, letters, firstX: x0 + sw / 2,
      show(at) { tl.to(lines, { scaleX: 1, duration: 0.3, ease: 'back.out(2)', stagger: 0.06 }, at); ctx.sfx('tick', at, { gain: 0.35 }); },
      fill(at) {
        letters.forEach((l, i) => tl.fromTo(l, { autoAlpha: 0, y: 30, scale: 0.7 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, at + i * 0.045));
        tl.to(lines[0], { background: C.sun, opacity: 1, duration: 0.2 }, at); ctx.sfx('ding', at + 0.05, { gain: 0.45 });
      },
      out(at) { fx.out(tl, g, at, { y: 0 }); },
    };
  }

  // e3: 7 slots, "1st letter?"
  const s1 = makeSlots('SEXTANT');
  s1.show(cue('e3:tip') - 0.1);
  const first = label(world, '1st letter?', { x: s1.firstX + 40, y: 680, size: 52, color: C.cyan });
  fx.in(tl, first, cue('e3:first') - 0.1); fx.out(tl, first, cue('e4:sextant') - 0.15);
  tl.to(s1.lines[0], { background: C.cyan, opacity: 1, duration: 0.2 }, cue('e3:first') - 0.1);
  tl.to(s1.lines, { scaleY: 1.8, duration: 0.14, yoyo: true, repeat: 1, stagger: 0.07 }, cue('e3:long') - 0.1);
  ctx.sfx('tick', cue('e3:long') - 0.1, { gain: 0.3 });
  drain(B('e3').e, cue('e4'));
  lobe.lookTo(tl, cue('e3'), -1, 0.2); lobe.squint(tl, cue('e3:tongue'), 0.9, 0.4); lobe.blink(tl, B('e3').e + 0.8);

  // e4: SEXTANT, the instrument itself
  s1.fill(cue('e4:sextant') - 0.05);
  tl.to(sea, { x: '-=290', scale: 0.62, duration: 0.55, ease: 'power3.inOut' }, cue('e4:sextant') - 0.2);
  const sxCard = card(world, { x: 1250, y: 360, w: 440, h: 420, fill: C.paper, radius: 28 });
  sxCard.appendChild(sextantSvg());
  fx.in(tl, sxCard, cue('e4:sextant') + 0.05); ctx.sfx('pop', cue('e4:sextant') + 0.05, { gain: 0.5 });
  lobe.surprise(tl, cue('e4:sextant'), 0.7);
  for (const n of [sea, sxCard]) fx.out(tl, n, cue('e5') - 0.3);
  s1.out(cue('e5') - 0.3);

  // ------------------------------------------------------------ e5-e6: the shoelace tip -> AGLET
  const lace = card(world, { ...SC, fill: C.paper, radius: 28 }); lace.style.overflow = 'hidden';
  const ls = svgLayer(lace, { w: SC.w, h: SC.h });
  // the sneaker, cut by the card's left edge
  ls.append(
    svg('path', { d: 'M-40 120 C80 90 240 110 330 170 C390 210 420 300 400 360 L-40 360 Z', fill: '#2F4A8A' }),
    svg('path', { d: 'M200 250 C280 250 360 280 400 360 L-40 360 L-40 300 Z', fill: '#22386C' }),
    svg('path', { d: 'M-40 132 C80 104 200 118 290 160', fill: 'none', stroke: '#5A78B8', 'stroke-width': 10, 'stroke-linecap': 'round' }),
    svg('rect', { x: -40, y: 352, width: 470, height: 50, rx: 22, fill: '#E2DACB' }),
    svg('rect', { x: -40, y: 382, width: 470, height: 26, rx: 12, fill: '#B9B1A2' }),
  );
  [[70, 150], [150, 150], [230, 176], [110, 205]].forEach(([x, y]) => ls.append(svg('circle', { cx: x, cy: y, r: 11, fill: '#14244A' })));
  // the lace: a bow loop and a loose end with its plastic tip
  ls.append(svg('path', { d: 'M150 150 C120 60 20 70 60 130 C80 160 130 160 150 150', fill: 'none', stroke: '#E07A3C', 'stroke-width': 18, 'stroke-linecap': 'round' }));
  const laceEnd = 'M150 150 C260 120 330 60 460 90 C590 120 600 260 720 290 C790 306 820 300 840 300';
  ls.append(svg('path', { d: laceEnd, fill: 'none', stroke: '#B85A26', 'stroke-width': 22, 'stroke-linecap': 'round' }));
  ls.append(svg('path', { d: laceEnd, fill: 'none', stroke: '#E07A3C', 'stroke-width': 16, 'stroke-linecap': 'round' }));
  ls.append(svg('path', { d: 'M300 102 C360 76 420 78 470 92', fill: 'none', stroke: '#F4A66E', 'stroke-width': 5, 'stroke-linecap': 'round' }));
  const TIP = [910, 300];
  ls.append(
    svg('rect', { x: 836, y: 286, width: 150, height: 30, rx: 15, fill: '#9FB0C2' }),
    svg('rect', { x: 836, y: 302, width: 150, height: 14, rx: 7, fill: '#7F92A6' }),
    svg('rect', { x: 852, y: 290, width: 110, height: 6, rx: 3, fill: '#DCE6EF' }),
  );
  const tipRing = svg('ellipse', { cx: TIP[0], cy: TIP[1], rx: 118, ry: 70, fill: 'none', stroke: C.sun, 'stroke-width': 9 }); ls.appendChild(tipRing);
  fx.in(tl, lace, cue('e5:The') - 0.15); ctx.sfx('swish', cue('e5:The') - 0.15, { gain: 0.45 });
  gsap.set(tipRing, { opacity: 0 });
  tl.fromTo(tipRing, { opacity: 0, attr: { rx: 180, ry: 110 } }, { opacity: 1, attr: { rx: 118, ry: 70 }, duration: 0.35, ease: 'back.out(2)', immediateRender: false }, cue('e5:tip') - 0.1);
  ctx.sfx('ding', cue('e5:tip') - 0.05, { gain: 0.4 });
  tl.to(tipRing, { attr: { rx: 126, ry: 76 }, duration: 0.25, yoyo: true, repeat: 1 }, cue('e5:shoelace'));
  // close-up: the card leans in toward the tip during the pause
  tl.to(lace, { scale: 1.04, duration: B('e5').e - cue('e5:The') + 3, ease: 'none' }, cue('e5:The'));
  const s2 = makeSlots('AGLET');
  s2.show(B('e5').e + 0.1);
  drain(B('e5').e + 0.1, cue('e6'));
  lobe.lookTo(tl, cue('e5'), -0.6, -0.4); lobe.blink(tl, cue('e5:shoelace') + 0.5); lobe.squint(tl, B('e5').e + 1.2, 0.9, 0.35);
  s2.fill(cue('e6:aglet') - 0.05);
  lobe.surprise(tl, cue('e6:aglet'), 0.6);
  tl.to(tipRing, { attr: { rx: 132, ry: 80 }, duration: 0.2, yoyo: true, repeat: 1 }, cue('e6:aglet') + 0.1);
  fx.out(tl, lace, cue('e7') - 0.3); s2.out(cue('e7') - 0.3);

  // ------------------------------------------------------------ e7-e8: backwards and forwards -> PALINDROME
  const mir = card(world, { ...SC, fill: C.ink3, radius: 28, rim: 'rgba(120,140,255,.35)' }); mir.style.overflow = 'hidden';
  const ms = svgLayer(mir, { w: SC.w, h: SC.h });
  const midX = SC.w / 2, midY = SC.h / 2;
  const mline = svg('line', { x1: midX, y1: 50, x2: midX, y2: SC.h - 50, stroke: C.paper, 'stroke-width': 6, 'stroke-dasharray': '16 16', 'stroke-linecap': 'round', opacity: 0.5 }); ms.appendChild(mline);
  const bigArrow = (dir) => {   // dir 1: points right (from the left), -1: points left (from the right)
    const x0 = midX - dir * 470, x1 = midX - dir * 70;
    const shaft = svg('path', { d: `M${x0} ${midY - 34} L${x1 - dir * 90} ${midY - 34} L${x1 - dir * 90} ${midY - 80} L${x1} ${midY} L${x1 - dir * 90} ${midY + 80} L${x1 - dir * 90} ${midY + 34} L${x0} ${midY + 34} Z`, fill: C.cyan });
    const shade = svg('path', { d: `M${x0} ${midY + 10} L${x1 - dir * 90} ${midY + 10} L${x1 - dir * 90} ${midY + 34} L${x0} ${midY + 34} Z`, fill: '#1C9CC4' });
    const g = svg('g', {}, [shaft, shade]); ms.appendChild(g); return g;
  };
  const aBack = bigArrow(-1), aFwd = bigArrow(1);
  fx.in(tl, mir, cue('e7:word') - 0.15); ctx.sfx('swish', cue('e7:word') - 0.15, { gain: 0.4 });
  gsap.set(mline, { opacity: 0 }); tl.to(mline, { opacity: 0.5, duration: 0.3 }, cue('e7:same') - 0.1);
  gsap.set([aBack, aFwd], { opacity: 0 });
  tl.fromTo(aBack, { opacity: 0, x: 120 }, { opacity: 1, x: 0, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, cue('e7:backwards') - 0.1);
  tl.fromTo(aFwd, { opacity: 0, x: -120 }, { opacity: 1, x: 0, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, cue('e7:forwards') - 0.1);
  ctx.sfx('whoosh', cue('e7:backwards') - 0.1, { gain: 0.35, pan: 0.3 }); ctx.sfx('whoosh', cue('e7:forwards') - 0.1, { gain: 0.35, pan: -0.3 });
  // the pause: the two arrows breathe toward the mirror line
  tl.to(aBack, { x: -24, duration: 0.8, ease: 'sine.inOut', yoyo: true, repeat: 3 }, B('e7').e + 0.1);
  tl.to(aFwd, { x: 24, duration: 0.8, ease: 'sine.inOut', yoyo: true, repeat: 3 }, B('e7').e + 0.1);
  const s3 = makeSlots('PALINDROME');
  s3.show(B('e7').e + 0.1);
  drain(B('e7').e + 0.1, cue('e8'));
  lobe.lookTo(tl, cue('e7'), -0.8, -0.3); lobe.squint(tl, B('e7').e + 0.8, 1.0, 0.35);
  s3.fill(cue('e8:palindrome') - 0.05);
  lobe.surprise(tl, cue('e8:palindrome') + 0.1, 0.6);
  // after the word: LEVEL as a small example, its middle on the mirror line
  tl.to([aBack, aFwd], { opacity: 0, duration: 0.25 }, B('e8').e - 0.1);
  const lvl = el('div', 't-display abs', { left: 0, top: midY - 80 + 'px', width: SC.w + 'px', textAlign: 'center', fontSize: '160px', lineHeight: 1, color: C.paper, letterSpacing: '0.06em' }, 'LEVEL');
  mir.appendChild(lvl); fx.in(tl, lvl, B('e8').e); ctx.sfx('pop', B('e8').e, { gain: 0.4 });
  tl.to(lvl, { color: C.sun, duration: 0.25 }, B('e8').e + 0.7);
  fx.out(tl, mir, cue('e9:tip') - 0.35); s3.out(cue('e9:tip') - 0.35);

  // ------------------------------------------------------------ e9: just out of reach
  const pawn = figure(world, { x: 900, y: 690, size: 280, color: C.paper });
  const chipW = el('div', '', { padding: '18px 40px 10px', borderRadius: '30px', background: C.ink3, boxShadow: '0 20px 40px rgba(2,4,14,.45), inset 3px 3px 0 rgba(120,140,255,.35)', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '22px' });
  chipW.appendChild(el('div', 't-display', { fontSize: '120px', lineHeight: 1, color: C.sun }, 'S'));
  for (let i = 0; i < 6; i++) chipW.appendChild(el('div', '', { width: '70px', height: '62px', borderRadius: '16px', background: 'rgba(244,241,234,.22)', marginTop: '6px' }));
  world.appendChild(chipW);
  gsap.set(chipW, { x: 900, y: 250, xPercent: -50, yPercent: -50 }); chipW.classList.add('abs');
  // the reach: a dotted line from the head that stops short of the word
  const reach = svgLayer(world);
  const dots = []; for (let k = 0; k < 5; k++) { const d = svg('circle', { cx: 900, cy: 540 - k * 34, r: 9, fill: C.cyan, opacity: 0 }); reach.appendChild(d); dots.push(d); }
  const AT9 = cue('e9:tip') - 0.1;
  fx.in(tl, pawn, AT9); fx.in(tl, chipW, AT9 + 0.15); ctx.sfx('pop', AT9 + 0.1, { gain: 0.45 });
  ctx.onFrame((t) => {   // the word bobs just out of reach
    if (t < AT9 || t > cue('e10')) return;
    gsap.set(chipW, { y: 250 + 14 * Math.sin((t - AT9) * 1.6) });
  });
  dots.forEach((d, k) => tl.to(d, { opacity: 0.9 - k * 0.12, duration: 0.15 }, cue('e9:felt') - 0.1 + k * 0.08));
  tl.to(chipW, { rotation: -3, duration: 0.2, yoyo: true, repeat: 3, ease: 'sine.inOut' }, cue('e9:strange') - 0.1);
  const kKnew = keyPhrase(world, 'Knew that you *knew*', { x: 900, y: 900, size: 88 });
  fx.in(tl, kKnew, cue('e9:knew') - 0.1); ctx.sfx('pop', cue('e9:knew'), { gain: 0.4, pitch: 3 });
  tl.to(chipW.firstChild, { scale: 1.25, duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.out' }, cue('e9:started') - 0.1);
  ctx.sfx('ding', cue('e9:started') - 0.05, { gain: 0.4 });
  lobe.lookTo(tl, cue('e9:tip'), -1, -0.9); lobe.blink(tl, cue('e9:knew') + 0.6); lobe.surprise(tl, cue('e9:started'), 0.5);
  for (const n of [pawn, chipW, kKnew]) fx.out(tl, n, cue('e10') - 0.3);
  tl.to(dots, { opacity: 0, duration: 0.2 }, cue('e10') - 0.3);
  fx.out(tl, lobe, cue('e10') - 0.3);

  // ------------------------------------------------------------ e10: the study
  const room = el('div', 'layer'); world.appendChild(room);
  const speaker = figure(room, { x: 520, y: 270, size: 130, color: C.cyan });
  const waveS = svgLayer(room);
  const waveArcs = [0, 1, 2].map((k) => { const p = svg('path', { d: `M${600 + k * 26} ${220 - k * 12} Q${626 + k * 34} 250 ${600 + k * 26} ${280 + k * 12}`, fill: 'none', stroke: C.cyan, 'stroke-width': 7, 'stroke-linecap': 'round', opacity: 0 }); waveS.appendChild(p); return p; });
  const pawns = [];
  const rows = [{ y: 470, s: 84, n: 7, dx: 100 }, { y: 600, s: 100, n: 6, dx: 118 }, { y: 750, s: 120, n: 5, dx: 140 }];
  rows.forEach((r) => { for (let i = 0; i < r.n; i++) pawns.push(figure(room, { x: 520 + (i - (r.n - 1) / 2) * r.dx, y: r.y, size: r.s, color: C.paper })); });
  pawns.forEach((p, i) => fx.in(tl, p, cue('e10:first') - 0.1 + i * 0.03, { dur: 0.3 }));
  ctx.sfx('pop', cue('e10:first'), { gain: 0.35 });
  fx.in(tl, speaker, cue('e10:students') - 0.1);
  waveArcs.forEach((w, k) => { for (const at of [cue('e10:heard'), cue('e10:rare'), cue('e10:like')]) tl.fromTo(w, { opacity: 0.95 }, { opacity: 0, duration: 0.6, immediateRender: false }, at + k * 0.1); });
  // the definition card
  const def = card(room, { x: 1300, y: 330, w: 640, h: 330, fill: C.paper, radius: 28 });
  const defS = svgLayer(def, { w: 640, h: 330 });
  [[60, 200, 520], [60, 245, 440], [60, 290, 300]].forEach(([x, y, w]) => defS.appendChild(svg('rect', { x, y: y - 9, width: w, height: 18, rx: 9, fill: '#B9B1A2' })));
  const word = el('div', 't-display abs', { left: '60px', top: '52px', fontSize: '96px', lineHeight: 1, color: C.ink3 }, 'SEXTANT');
  def.appendChild(word); gsap.set(word, { autoAlpha: 0 });
  fx.in(tl, def, cue('e10:definitions') - 0.15); ctx.sfx('swish', cue('e10:definitions') - 0.15, { gain: 0.4 });
  tl.fromTo(word, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, cue('e10:sextant') - 0.05);
  fx.out(tl, def, cue('e10:tip') - 0.3);
  // one student on the tip of the tongue
  const hero = pawns[pawns.length - 1];
  const think = el('div', '', { width: '120px', height: '110px', borderRadius: '50%', background: C.ink3, boxShadow: 'inset 3px 3px 0 rgba(120,140,255,.35)' });
  think.appendChild(el('div', 't-display abs', { left: 0, top: '10px', width: '120px', textAlign: 'center', fontSize: '90px', color: C.sun }, '?'));
  room.appendChild(think); gsap.set(think, { x: 870, y: 590 }); think.classList.add('abs');
  tl.to(hero.querySelectorAll('path, circle'), { attr: { fill: C.sun }, duration: 0.2 }, cue('e10:tip') - 0.1);
  fx.in(tl, think, cue('e10:tongue') - 0.1); ctx.sfx('pop', cue('e10:tongue') - 0.1, { gain: 0.4 });
  // two chips with sun ticks
  const chip = (text, y) => {
    const c = el('div', '', { width: '560px', height: '120px', borderRadius: '60px', background: C.ink3, boxShadow: '0 20px 40px rgba(2,4,14,.45), inset 3px 3px 0 rgba(120,140,255,.35)' });
    const tick = svgLayer(c, { w: 120, h: 120 });
    const disc = svg('circle', { cx: 64, cy: 60, r: 38, fill: 'rgba(244,241,234,.14)' });
    const mark = svg('path', { d: 'M46 61 L59 74 L84 46', fill: 'none', stroke: C.ink, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 });
    tick.append(disc, mark);
    c.appendChild(el('div', 't-body abs', { left: '130px', top: '30px', fontSize: '56px', lineHeight: 1.1, color: C.paper, whiteSpace: 'nowrap' }, text));
    room.appendChild(c); gsap.set(c, { x: 1300, y, xPercent: -50, yPercent: -50 }); c.classList.add('abs');
    c.lightAt = (at) => { tl.to(disc, { attr: { fill: C.sun }, duration: 0.2 }, at); tl.to(mark, { opacity: 1, duration: 0.15 }, at + 0.05); ctx.sfx('ding', at, { gain: 0.4 }); };
    return c;
  };
  const cL = chip('1st letter', 400), cY = chip('Syllables', 580);
  fx.in(tl, cL, cue('e10:guess') - 0.1); cL.lightAt(cue('e10:letter'));
  fx.in(tl, cY, cue('e10:roughly') - 0.1); cY.lightAt(cue('e10:syllables') + 0.05);
  fx.out(tl, room, cue('e11') - 0.3, { y: 0 });

  // ------------------------------------------------------------ e11: about once a week
  tl.fromTo(lobe, { x: 1700, y: 830, scale: 0.42, autoAlpha: 0 }, { x: 1700, y: 805, scale: 0.6, autoAlpha: 1, duration: 0.4, ease: 'back.out(1.6)', immediateRender: false }, cue('e11') - 0.2); lobe.lookTo(tl, cue('e11'), -1, -0.3);
  const kCommon = keyPhrase(world, "It's *common*", { x: 900, y: 300, size: 110 });
  fx.in(tl, kCommon, cue('e11:common') - 0.12); fx.out(tl, kCommon, cue('e11:average') - 0.25);
  const week = el('div', 'layer'); world.appendChild(week);
  const boxes = [];
  for (let i = 0; i < 7; i++) {
    const x = 900 + (i - 3) * 172;
    const b = card(week, { x, y: 470, w: 150, h: 190, fill: C.ink3, radius: 22, rim: 'rgba(120,140,255,.35)' });
    b.appendChild(el('div', 'abs', { left: 0, top: 0, width: '150px', height: '38px', borderRadius: '22px 22px 0 0', background: '#1C9CC4' }));
    boxes.push(b);
  }
  boxes.forEach((b, i) => fx.in(tl, b, cue('e11:average') - 0.1 + i * 0.05, { dur: 0.3 }));
  ctx.sfx('tick', cue('e11:average'), { gain: 0.3 });
  const people = el('div', 'layer'); world.appendChild(people);
  const fewPawns = [0, 1, 2, 3, 4].map((i) => figure(people, { x: 660 + i * 120, y: 720, size: 96, color: C.paper }));
  fewPawns.forEach((p, i) => fx.in(tl, p, cue('e11:people') - 0.1 + i * 0.04, { dur: 0.28 }));
  tl.to(boxes, { y: '+=-6', duration: 0.12, yoyo: true, repeat: 1, stagger: 0.04 }, cue('e11:stuck') - 0.05);
  const dot = el('div', '', { width: '74px', height: '74px', borderRadius: '50%', background: C.sun, boxShadow: '0 8px 0 #D9A514' });
  boxes[3].appendChild(dot); gsap.set(dot, { x: 38, y: 82 }); dot.classList.add('abs');
  gsap.set(dot, { autoAlpha: 0 });
  tl.fromTo(dot, { autoAlpha: 0, scale: 0.3 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(2.4)', immediateRender: false }, cue('e11:once') - 0.1);
  tl.to(boxes[3], { scale: 1.1, duration: 0.3, ease: 'back.out(2)' }, cue('e11:once') - 0.1);
  ctx.sfx('ding', cue('e11:once'), { gain: 0.45 });
  const kWeek = keyPhrase(world, 'About once a *week*', { x: 900, y: 870, size: 88 });
  fx.in(tl, kWeek, cue('e11:about') - 0.1);
  lobe.lookTo(tl, cue('e11:once'), -0.9, -0.5); lobe.blink(tl, cue('e11:people'));
  for (const n of [week, people, kWeek]) fx.out(tl, n, cue('e12') - 0.3, { y: 0 });

  // ------------------------------------------------------------ e12: the word behind a closed door
  const door = el('div', 'layer'); world.appendChild(door);
  const DX = 900, DY = 420, DW = 400, DH = 560;
  const frame = card(door, { x: DX, y: DY, w: DW + 60, h: DH + 40, fill: '#3B2A22', radius: 18, rim: 'rgba(255,255,255,.12)' });
  const inside = el('div', 'abs', { left: '30px', top: '30px', width: DW + 'px', height: DH + 10 + 'px', background: '#0E1430', borderRadius: '8px' });
  frame.appendChild(inside);
  // the word inside (seen through the door)
  const inWord = el('div', 'abs', { left: '30px', top: '330px', width: DW - 110 + 'px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' });
  inWord.appendChild(el('div', 't-display', { fontSize: '100px', lineHeight: 1, color: C.paper }, 'S'));
  for (let i = 0; i < 6; i++) inWord.appendChild(el('div', '', { width: '26px', height: '48px', borderRadius: '8px', background: 'rgba(244,241,234,.45)' }));
  inside.appendChild(inWord);
  const panelD = el('div', 'abs', { left: '30px', top: '30px', width: DW + 'px', height: DH + 10 + 'px', background: '#8A5A3A', borderRadius: '8px', boxShadow: 'inset 6px 6px 0 #A8734D, inset -10px -10px 0 #6E4630' });
  frame.appendChild(panelD);
  for (const [y, h] of [[60, 210], [310, 210]]) panelD.appendChild(el('div', 'abs', { left: '50px', top: y + 'px', width: DW - 100 + 'px', height: h + 'px', borderRadius: '10px', background: '#7A4E32', boxShadow: 'inset 4px 4px 0 #6A4229, inset -4px -4px 0 #9A6A47' }));
  // knob + keyhole
  const KX = DW - 60, KY = 300;
  const kn = svgLayer(panelD, { w: DW, h: DH });
  kn.append(svg('circle', { cx: KX, cy: KY - 50, r: 20, fill: '#D9A514' }), svg('circle', { cx: KX - 6, cy: KY - 56, r: 7, fill: '#FFE38A' }),
    svg('circle', { cx: KX, cy: KY, r: 14, fill: '#120B08' }), svg('path', { d: `M${KX - 8} ${KY + 4} L${KX + 8} ${KY + 4} L${KX + 5} ${KY + 34} L${KX - 5} ${KY + 34} Z`, fill: '#120B08' }));
  const khRing = svg('circle', { cx: KX, cy: KY + 12, r: 44, fill: 'none', stroke: C.coral, 'stroke-width': 8, opacity: 0 }); kn.appendChild(khRing);
  fx.in(tl, frame, cue('e12') - 0.05); ctx.sfx('thud', cue('e12'), { gain: 0.4 });
  // "the word was there": the door turns see-through; "its first letter": the S lights sun
  tl.to(panelD, { opacity: 0.3, duration: 0.4 }, cue('e12:word') - 0.1);
  tl.to(inWord.firstChild, { color: C.sun, scale: 1.18, duration: 0.3, ease: 'back.out(2)' }, cue('e12:first') - 0.1);
  ctx.sfx('ding', cue('e12:first'), { gain: 0.4 });
  // "what failed was the way in": the door shuts solid, the keyhole is ringed coral, the door rattles
  tl.to(panelD, { opacity: 1, duration: 0.3 }, cue('e12:failed') - 0.15);
  tl.fromTo(khRing, { opacity: 0, attr: { r: 70 } }, { opacity: 1, attr: { r: 44 }, duration: 0.3, ease: 'back.out(2)', immediateRender: false }, cue('e12:way') - 0.15);
  tl.to(frame, { x: '+=8', duration: 0.09, yoyo: true, repeat: 3, ease: 'sine.inOut' }, cue('e12:failed') + 0.1);
  ctx.sfx('thud', cue('e12:failed') + 0.1, { gain: 0.3, pitch: -3 });
  const kWay = keyPhrase(world, 'The way *in*', { x: 900, y: 860, size: 96 });
  fx.in(tl, kWay, cue('e12:way') - 0.1); fx.out(tl, kWay, cue('e12:pattern') - 0.25);
  lobe.lookTo(tl, cue('e12'), -1, -0.3); lobe.squint(tl, cue('e12:failed'), 0.8, 0.35);
  // "the pattern in everything you've done": the three tasks so far, each with a coral cross
  const tiles = [listIcon, bikeIcon, slotsIcon].map((fn, i) => {
    const c = card(world, { x: 900 + (i - 1) * 260, y: 860, w: 220, h: 150, fill: C.ink3, radius: 22, rim: 'rgba(120,140,255,.35)' });
    const s = svgLayer(c, { w: 220, h: 150 }); fn(s, 110, 75, 1);
    s.append(svg('circle', { cx: 196, cy: 24, r: 24, fill: C.coral }), svg('path', { d: 'M186 14 L206 34 M206 14 L186 34', stroke: C.paper, 'stroke-width': 6, 'stroke-linecap': 'round' }));
    return c;
  });
  tiles.forEach((c, i) => { fx.in(tl, c, cue('e12:pattern') - 0.1 + i * 0.22, { dur: 0.32 }); ctx.sfx('pop', cue('e12:pattern') - 0.1 + i * 0.22, { gain: 0.35, pitch: i * 2 }); });
  lobe.lookTo(tl, cue('e12:everything'), -0.9, 0.5); lobe.blink(tl, cue('e12:far'));
}

// ---------------------------------------------------------------- drawings
// A sextant: brass sector frame with a scale arc, index arm, two small mirrors, a telescope and a wooden handle.
function sextantSvg() {
  const s = svg('svg', { width: 440, height: 420, viewBox: '0 0 440 420' }); s.classList.add('abs'); s.style.left = '0'; s.style.top = '0';
  const brass = '#C9962E', dark = '#93691A', lite = '#EBC66A';
  const A = [220, 60], R = 290;
  const P = (deg) => [A[0] + R * Math.sin(deg * Math.PI / 180), A[1] + R * Math.cos(deg * Math.PI / 180)];
  const L = P(-32), Rr = P(32);
  s.append(
    svg('ellipse', { cx: 220, cy: 386, rx: 150, ry: 12, fill: 'rgba(10,15,36,.18)' }),
    // handle (behind)
    svg('rect', { x: 334, y: 130, width: 42, height: 150, rx: 20, fill: '#7A4A2A' }), svg('rect', { x: 356, y: 134, width: 18, height: 142, rx: 9, fill: '#5E3720' }),
    svg('rect', { x: 300, y: 150, width: 40, height: 14, fill: dark }), svg('rect', { x: 300, y: 250, width: 40, height: 14, fill: dark }),
    // frame: two radii and a brace
    svg('line', { x1: A[0], y1: A[1], x2: L[0], y2: L[1], stroke: brass, 'stroke-width': 22, 'stroke-linecap': 'round' }),
    svg('line', { x1: A[0], y1: A[1], x2: Rr[0], y2: Rr[1], stroke: dark, 'stroke-width': 22, 'stroke-linecap': 'round' }),
    svg('path', { d: `M${P(-20)[0] - 30} ${250} Q220 210 ${P(20)[0] + 30} 250`, fill: 'none', stroke: brass, 'stroke-width': 14, 'stroke-linecap': 'round' }),
    // the scale arc
    svg('path', { d: `M${L[0]} ${L[1]} A${R} ${R} 0 0 0 ${Rr[0]} ${Rr[1]}`, fill: 'none', stroke: brass, 'stroke-width': 40, 'stroke-linecap': 'round' }),
    svg('path', { d: `M${L[0]} ${L[1] + 14} A${R + 14} ${R + 14} 0 0 0 ${Rr[0]} ${Rr[1] + 14}`, fill: 'none', stroke: dark, 'stroke-width': 12, 'stroke-linecap': 'round' }),
    svg('path', { d: `M${L[0] + 4} ${L[1] - 16} A${R - 16} ${R - 16} 0 0 0 ${Rr[0] - 4} ${Rr[1] - 16}`, fill: 'none', stroke: lite, 'stroke-width': 5, 'stroke-linecap': 'round' }),
  );
  for (let d = -28; d <= 28; d += 4) { const [x1, y1] = P(d); const r2 = (R - 14) / R; s.appendChild(svg('line', { x1, y1, x2: A[0] + (x1 - A[0]) * r2, y2: A[1] + (y1 - A[1]) * r2, stroke: '#5E4210', 'stroke-width': 3 })); }
  // telescope across the frame, pointing at the horizon mirror
  s.append(
    svg('rect', { x: 110, y: 170, width: 190, height: 36, rx: 10, fill: '#3A4150' }), svg('rect', { x: 110, y: 190, width: 190, height: 16, rx: 6, fill: '#2A303C' }),
    svg('rect', { x: 120, y: 174, width: 170, height: 6, rx: 3, fill: '#66707F' }),
    svg('rect', { x: 150, y: 166, width: 14, height: 44, rx: 4, fill: brass }), svg('rect', { x: 250, y: 166, width: 14, height: 44, rx: 4, fill: brass }),
    svg('rect', { x: 290, y: 162, width: 22, height: 52, rx: 6, fill: '#2A303C' }),
  );
  // horizon mirror on the left radius
  s.append(svg('rect', { x: 64, y: 160, width: 34, height: 58, rx: 4, fill: '#AFC3D6' }), svg('rect', { x: 64, y: 160, width: 12, height: 58, rx: 4, fill: '#DCE8F2' }));
  // index arm from the pivot down to the arc, with the index mirror at the pivot
  const [ix, iy] = P(10);
  s.append(
    svg('line', { x1: A[0], y1: A[1], x2: ix, y2: iy + 4, stroke: '#B0841F', 'stroke-width': 16, 'stroke-linecap': 'round' }),
    svg('rect', { x: ix - 22, y: iy - 10, width: 44, height: 30, rx: 6, fill: dark }),
    svg('rect', { x: A[0] - 26, y: A[1] - 40, width: 52, height: 44, rx: 6, fill: '#AFC3D6' }), svg('rect', { x: A[0] - 26, y: A[1] - 40, width: 16, height: 44, rx: 5, fill: '#DCE8F2' }),
    svg('circle', { cx: A[0], cy: A[1] + 6, r: 14, fill: lite }), svg('circle', { cx: A[0] + 3, cy: A[1] + 9, r: 6, fill: dark }),
  );
  return s;
}

// small task icons (drawn into an svg root at centre cx, cy, scale k)
function listIcon(s, cx, cy, k = 1) {
  const g = svg('g', { transform: `translate(${cx} ${cy}) scale(${k})` }); s.appendChild(g);
  g.append(svg('rect', { x: -52, y: -56, width: 90, height: 112, rx: 10, fill: C.paper }));
  [-30, -8, 14, 36].forEach((y, i) => g.appendChild(svg('path', { d: `M-38 ${y} q10 -8 20 0 t20 0 t${i % 2 ? 10 : 20} 0`, fill: 'none', stroke: '#6E7690', 'stroke-width': 5, 'stroke-linecap': 'round' })));
  g.append(svg('path', { d: 'M40 40 L66 -40 L78 -36 L52 44 L42 50 Z', fill: C.sun }), svg('path', { d: 'M40 40 L52 44 L42 50 Z', fill: C.ink }));
}
function bikeIcon(s, cx, cy, k = 1) {
  const g = svg('g', { transform: `translate(${cx} ${cy}) scale(${k})` }); s.appendChild(g);
  const st = { fill: 'none', stroke: C.paper, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
  g.append(svg('circle', { cx: -46, cy: 18, r: 30, ...st }), svg('circle', { cx: 46, cy: 18, r: 30, ...st }),
    svg('path', { d: 'M-46 18 L-14 -22 L34 -22 L0 18 Z M0 18 L-20 -34 M46 18 L30 -34 L42 -40', ...st, stroke: C.cyan }),
    svg('path', { d: 'M-30 -36 L-8 -36', ...st, 'stroke-width': 8 }));
}
function slotsIcon(s, cx, cy, k = 1) {
  const g = svg('g', { transform: `translate(${cx} ${cy}) scale(${k})` }); s.appendChild(g);
  for (let i = 0; i < 5; i++) g.appendChild(svg('rect', { x: -78 + i * 32, y: 22, width: 24, height: 7, rx: 3, fill: C.paper, opacity: 0.8 }));
  g.appendChild(svg('text', { x: -66, y: 14, 'text-anchor': 'middle', 'font-family': 'Bricolage', 'font-weight': 800, 'font-size': 52, fill: C.sun }, []));
  g.lastChild.textContent = '?';
}
