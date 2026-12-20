// Object "faces" for long-faces-never-drawn: every face in this video is an arrangement of things (two "eyes" above one
// "mouth"), never a drawn face. drawThing(g, kind, x, y, s, opt) draws one object centred on (x, y), about 300*s px wide.
// Flat vector, light from the top-left (shade bottom-right), a soft contact shadow. Pure functions (no randomness).
const P = { paper: '#F4F1EA', paper2: '#CFC9BC', ink: '#0A0F24', hole: '#141A33', steel: '#A9B4C6', steel2: '#7F8BA0', steelL: '#D5DCE8',
  teal: '#2F8F8A', teal2: '#226C68', wood: '#B9774A', wood2: '#8E5733', blue: '#4F7BD9', blue2: '#3559A8', cream: '#EADFC8', cream2: '#C9BB9C',
  green: '#5FA37A', green2: '#437A59', plum: '#8B5E9E', plum2: '#674477', sand: '#D9B98A', sand2: '#B39062', red: '#C9574A', red2: '#9C3F35', glass: '#9FD6E8' };
export { P };

function rr(g, x, y, w, h, r, fill) { g.fillStyle = fill; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); }
function circ(g, x, y, r, fill) { g.fillStyle = fill; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
function ell(g, x, y, rx, ry, fill, rot = 0) { g.fillStyle = fill; g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fill(); }
function shadow(g, y, w) { ell(g, 0, y, w, w * 0.12, 'rgba(3,5,16,.38)'); }
function poly(g, pts, fill) { g.fillStyle = fill; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); }
function arcStroke(g, x, y, r, a0, a1, w, col) { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.arc(x, y, r, a0, a1); g.stroke(); }
function line(g, x1, y1, x2, y2, w, col) { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }
// a slot rotated by `rot` radians about its centre
function slot(g, x, y, w, h, rot, fill) { g.save(); g.translate(x, y); g.rotate(rot); rr(g, -w / 2, -h / 2, w, h, Math.min(w, h) / 2, fill); g.restore(); }

const K = {
  // the hook: a wall socket. opt.tilt (radians, + = inner ends down = angry, - = worried)
  socket(g, o) {
    const t = o.tilt || 0;
    rr(g, -150, -150, 300, 300, 46, P.paper2); rr(g, -150, -150, 292, 292, 44, P.paper);
    rr(g, -104, -104, 214, 214, 30, '#E4DED2'); rr(g, -104, -104, 208, 208, 28, '#ECE7DD');
    slot(g, -44, -30, 22, 68, t, P.hole); slot(g, 44, -30, 22, 68, -t, P.hole);
    if (o.round) { ell(g, 0, 52, 26, 30, P.hole); } else { rr(g, -18, 34, 36, 40, 18, P.hole); }
    circ(g, -122, -122, 6, P.paper2); circ(g, 122, 122, 6, P.paper2);
  },
  car(g, o) {
    const b = o.c || P.blue, d = o.d || P.blue2;
    shadow(g, 112, 160);
    rr(g, -150, -20, 300, 120, 34, d); rr(g, -150, -26, 296, 118, 34, b);
    poly(g, [[-104, -26], [-76, -112], [76, -112], [104, -26]], d); poly(g, [[-96, -30], [-70, -104], [70, -104], [96, -30]], P.glass);
    circ(g, -92, 20, 28, P.steelL); circ(g, -92, 20, 19, '#FFF6D8'); circ(g, 92, 20, 28, P.steelL); circ(g, 92, 20, 19, '#FFF6D8');
    rr(g, -54, 44, 108, 30, 14, P.hole); line(g, -40, 59, 40, 59, 4, '#2A3152');
    rr(g, -132, 98, 46, 26, 8, P.hole); rr(g, 86, 98, 46, 26, 8, P.hole);
  },
  house(g, o) {
    shadow(g, 140, 150);
    rr(g, -120, -40, 240, 180, 8, o.c || P.cream2); rr(g, -120, -40, 234, 176, 8, o.c2 || P.cream);
    poly(g, [[-150, -34], [0, -150], [150, -34]], o.r2 || P.red2); poly(g, [[-140, -40], [0, -146], [140, -40]], o.r || P.red);
    rr(g, -86, -14, 58, 54, 6, P.wood2); rr(g, -82, -10, 50, 46, 4, P.glass);
    rr(g, 28, -14, 58, 54, 6, P.wood2); rr(g, 32, -10, 50, 46, 4, P.glass);
    rr(g, -28, 64, 56, 76, 10, P.wood2); rr(g, -25, 67, 50, 73, 9, P.wood);
  },
  grater(g, o) {
    shadow(g, 146, 110);
    poly(g, [[-80, -120], [80, -120], [112, 140], [-112, 140]], P.steel2); poly(g, [[-80, -124], [76, -124], [106, 136], [-110, 136]], P.steel);
    rr(g, -40, -160, 80, 44, 20, P.hole); rr(g, -26, -150, 52, 28, 12, P.steel);
    circ(g, -38, -40, 20, P.hole); circ(g, 38, -40, 20, P.hole);
    rr(g, -44, 30, 88, 22, 11, P.hole);
    for (let r = 0; r < 3; r++) for (let c = -3; c <= 3; c++) circ(g, c * 22, 82 + r * 18, 3.2, P.steel2);
  },
  backpack(g, o) {
    const b = o.c || P.green, d = o.d || P.green2;
    shadow(g, 146, 130);
    rr(g, -60, -160, 120, 60, 30, d); rr(g, -40, -148, 80, 40, 20, P.ink);
    rr(g, -130, -120, 260, 264, 70, d); rr(g, -130, -120, 254, 258, 68, b);
    circ(g, -50, -44, 22, d); circ(g, -50, -44, 13, P.steelL); circ(g, 50, -44, 22, d); circ(g, 50, -44, 13, P.steelL);
    const up = o.smile ?? 1;
    g.strokeStyle = d; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(-70, 40); g.quadraticCurveTo(0, 40 + 70 * up, 70, 40); g.stroke();
    rr(g, 62, 30, 18, 30, 6, P.steelL);
  },
  box(g, o) {
    shadow(g, 140, 150);
    rr(g, -150, -120, 300, 260, 10, P.sand2); rr(g, -150, -120, 294, 254, 10, P.sand);
    rr(g, -150, -120, 294, 34, 6, '#C9A56F');
    circ(g, -56, -20, 22, P.hole); circ(g, 56, -20, 22, P.hole);
    if (o.o) ell(g, 0, 64, 30, 38, P.hole); else rr(g, -60, 50, 120, 24, 12, P.hole);
  },
  washer(g, o) {
    shadow(g, 150, 140);
    rr(g, -140, -150, 280, 300, 26, P.paper2); rr(g, -140, -150, 274, 294, 26, P.paper);
    rr(g, -140, -150, 274, 64, 22, '#E2DCD0');
    circ(g, -70, -118, 20, P.steel2); circ(g, -70, -118, 13, P.steelL); circ(g, 70, -118, 20, P.steel2); circ(g, 70, -118, 13, P.steelL);
    circ(g, 0, 30, 86, P.steel2); circ(g, 0, 30, 70, '#3E5A7A'); ell(g, -20, 10, 30, 22, 'rgba(255,255,255,.18)', -0.6);
  },
  purse(g, o) {
    const b = o.c || P.plum, d = o.d || P.plum2;
    shadow(g, 120, 140);
    arcStroke(g, 0, -60, 80, Math.PI, 0, 16, d);
    rr(g, -140, -70, 280, 190, 40, d); rr(g, -140, -70, 274, 184, 38, b);
    rr(g, -140, -70, 274, 70, 30, d);
    rr(g, -76, -10, 34, 28, 6, P.steelL); rr(g, 42, -10, 34, 28, 6, P.steelL);
    rr(g, -24, 56, 48, 26, 13, P.steelL);
  },
  tap(g, o) {
    const L = o.c || P.steelL, D = o.d || P.steel2;
    shadow(g, 146, 150);
    rr(g, -150, 30, 300, 116, 30, D); rr(g, -150, 30, 294, 110, 30, L);
    ell(g, 0, 88, 96, 28, D); ell(g, 0, 92, 84, 20, '#5E6A82');
    rr(g, -130, -60, 260, 40, 16, D);
    circ(g, -86, -96, 34, D); circ(g, -86, -100, 27, L); circ(g, -86, -100, 9, P.blue);
    circ(g, 86, -96, 34, D); circ(g, 86, -100, 27, L); circ(g, 86, -100, 9, P.red);
    rr(g, -16, -96, 32, 64, 12, D); rr(g, -14, -40, 28, 36, 10, D);
  },
  switchplate(g, o) {
    rr(g, -110, -150, 220, 300, 26, P.paper2); rr(g, -110, -150, 214, 294, 26, P.paper);
    circ(g, -44, -90, 12, P.steel2); line(g, -51, -90, -37, -90, 4, P.steelL);
    circ(g, 44, -90, 12, P.steel2); line(g, 44, -97, 44, -83, 4, P.steelL);
    rr(g, -44, -20, 88, 120, 16, P.paper2); rr(g, -38, -14, 76, 70, 12, '#FFFFFF');
  },
  speaker(g, o) {
    shadow(g, 150, 120);
    rr(g, -120, -150, 240, 300, 20, '#2A3152'); rr(g, -120, -150, 236, 296, 20, '#39416A');
    circ(g, -50, -80, 30, P.ink); circ(g, -50, -80, 14, P.steel2); circ(g, 50, -80, 30, P.ink); circ(g, 50, -80, 14, P.steel2);
    circ(g, 0, 50, 74, P.ink); circ(g, 0, 50, 56, '#232A48'); circ(g, 0, 50, 22, P.steel2);
  },
  mailbox(g, o) {
    shadow(g, 140, 120);
    rr(g, -18, 60, 36, 80, 6, P.wood2);
    rr(g, -130, -130, 260, 200, 40, o.d || P.red2); rr(g, -130, -130, 254, 194, 40, o.c || P.red);
    circ(g, -56, -60, 16, P.steelL); circ(g, 56, -60, 16, P.steelL);
    rr(g, -70, 0, 140, 22, 11, P.hole);
  },
  radio(g, o) {
    shadow(g, 120, 150);
    arcStroke(g, 0, -90, 90, Math.PI * 1.08, Math.PI * 1.92, 12, P.steel2);
    rr(g, -150, -90, 300, 200, 30, o.d || P.teal2); rr(g, -150, -90, 294, 194, 30, o.c || P.teal);
    circ(g, -70, -30, 30, P.cream2); circ(g, -70, -30, 22, P.cream); line(g, -70, -30, -70, -48, 6, P.teal2);
    circ(g, 70, -30, 30, P.cream2); circ(g, 70, -30, 22, P.cream); line(g, 70, -30, 70, -48, 6, P.teal2);
    rr(g, -90, 34, 180, 46, 16, P.cream2); for (let i = -3; i <= 3; i++) line(g, i * 22, 42, i * 22, 72, 5, P.teal2);
  },
  kettle(g, o) {
    shadow(g, 140, 140);
    arcStroke(g, 0, -60, 90, Math.PI * 1.1, Math.PI * 1.9, 18, P.ink);
    g.strokeStyle = (o.d || P.steel2); g.lineWidth = 26; g.beginPath(); g.moveTo(120, 40); g.quadraticCurveTo(150, 0, 170, -30); g.stroke();
    poly(g, [[-100, -70], [100, -70], [130, 140], [-130, 140]], (o.d || P.steel2)); poly(g, [[-100, -74], [96, -74], [124, 136], [-130, 136]], (o.c || P.steel));
    rr(g, -40, -96, 80, 30, 14, P.ink);
    circ(g, -44, -10, 16, P.ink); circ(g, 44, -10, 16, P.ink);
    rr(g, -40, 60, 80, 20, 10, P.ink);
  },
  cupboard(g, o) {
    shadow(g, 150, 150);
    rr(g, -150, -150, 300, 300, 10, o.d || P.wood2); rr(g, -150, -150, 294, 294, 10, o.c || P.wood);
    line(g, 0, -150, 0, 20, 5, P.wood2); line(g, -150, 20, 150, 20, 5, P.wood2);
    circ(g, -30, -70, 14, P.steelL); circ(g, 30, -70, 14, P.steelL);
    const down = o.frown || 0;
    g.strokeStyle = P.steelL; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(-60, 84 + 20 * down); g.quadraticCurveTo(0, 84 - 40 * down, 60, 84 + 20 * down); g.stroke();
  },
  toaster(g, o) {
    shadow(g, 120, 150);
    rr(g, -150, -100, 300, 220, 50, P.steel2); rr(g, -150, -100, 294, 214, 50, P.steelL);
    rr(g, -100, -112, 70, 20, 8, P.hole); rr(g, 30, -112, 70, 20, 8, P.hole);
    if (o.plain) { rr(g, -90, 40, 180, 14, 7, P.steel2); return; }
    if (o.angry) { slot(g, -58, -24, 74, 20, 0.42, P.hole); slot(g, 58, -24, 74, 20, -0.42, P.hole); }
    else { circ(g, -60, -20, 18, P.hole); circ(g, 60, -20, 18, P.hole); }
    rr(g, -50, 50, 100, 18, 9, P.hole);
  },
  // pizza: two olive rings (eyes) and a pepper smile; opt.look = -1..1 shifts the olive holes sideways
  pizza(g, o) {
    const lk = o.look || 0;
    circ(g, 0, 0, 150, '#C98B3E'); circ(g, -4, -4, 138, '#E8B95A'); circ(g, -4, -4, 126, '#F2CF7A');
    for (const [x, y, r] of [[-80, 60, 14], [70, 78, 12], [-20, -110, 12], [100, -50, 10], [-110, -30, 10], [30, 110, 11]]) circ(g, x, y, r, '#C94A3A');
    for (const ex of [-52, 52]) { circ(g, ex, -32, 30, '#2A2A30'); circ(g, ex + lk * 14, -32, 12, '#F2CF7A'); }
    g.strokeStyle = '#4F9A4A'; g.lineWidth = 18; g.lineCap = 'round'; g.beginPath(); g.arc(0, 18, 62, Math.PI * 0.2, Math.PI * 0.8); g.stroke();
  },
  // the face-like dot pattern (two above one) or its upside-down twin
  dots(g, o) {
    rr(g, -150, -150, 300, 300, 40, P.paper);
    const up = o.inv ? -1 : 1;
    circ(g, -56, -40 * up, 30, P.ink); circ(g, 56, -40 * up, 30, P.ink); circ(g, 0, 60 * up, 30, P.ink);
  },
};

export function drawThing(g, kind, x, y, s = 1, opt = {}) {
  g.save(); g.translate(x, y); g.scale(s, s); if (opt.rot) g.rotate(opt.rot); K[kind](g, opt); g.restore();
}

// ---------------------------------------------------------------- the five hidden faces (background furniture)
// Each fills about 520 x 420 px centred on (x, y); drawn muted so it sits in the background.
export function drawHidden(g, which, x, y, s = 1, alpha = 1) {
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= alpha;
  if (which === 'lamps') {            // two wall lamps over a sofa
    for (const lx of [-150, 150]) { line(g, lx, -200, lx, -150, 6, '#4B5585'); poly(g, [[lx - 50, -70], [lx - 30, -150], [lx + 30, -150], [lx + 50, -70]], '#E9D48A'); }
    rr(g, -250, 60, 500, 150, 40, '#3B467A'); rr(g, -250, 30, 500, 80, 36, '#4A5690'); rr(g, -270, 60, 60, 140, 26, '#3B467A'); rr(g, 210, 60, 60, 140, 26, '#3B467A');
  } else if (which === 'clocks') {    // two round clocks over a drawer
    for (const cx of [-140, 140]) { circ(g, cx, -110, 70, '#3B467A'); circ(g, cx, -110, 58, '#D9D3C4'); line(g, cx, -110, cx, -150, 6, '#28305A'); line(g, cx, -110, cx + 26, -110, 6, '#28305A'); }
    rr(g, -230, 40, 460, 170, 14, '#6E4A35'); rr(g, -210, 70, 420, 110, 10, '#7D563F'); rr(g, -60, 115, 120, 20, 10, '#C9BB9C');
  } else if (which === 'frames') {    // two frames over a radiator
    for (const fx of [-140, 140]) { rr(g, fx - 70, -200, 140, 160, 8, '#6E4A35'); rr(g, fx - 54, -184, 108, 128, 4, '#5E7FA8'); poly(g, [[fx - 54, -56], [fx - 10, -120], [fx + 20, -80], [fx + 54, -110], [fx + 54, -56]], '#3E6A5A'); }
    rr(g, -200, 60, 400, 140, 18, '#9AA3B8'); for (let i = -4; i <= 4; i++) rr(g, i * 42 - 12, 72, 24, 116, 10, '#B5BDCF');
  } else if (which === 'jars') {      // two jars on a shelf, a book lying below
    rr(g, -260, -40, 520, 18, 4, '#6E4A35'); rr(g, -260, 160, 520, 18, 4, '#6E4A35');
    for (const jx of [-130, 130]) { rr(g, jx - 52, -170, 104, 130, 22, '#8FB7C9'); rr(g, jx - 56, -186, 112, 26, 8, '#C9574A'); rr(g, jx - 36, -130, 72, 50, 8, '#D9D3C4'); }
    rr(g, -150, 100, 300, 60, 8, '#C9574A'); rr(g, -150, 112, 300, 10, 2, '#E7C9A0');
  } else if (which === 'oven') {      // an oven: two knobs over the door handle
    rr(g, -260, -220, 520, 440, 26, '#3B467A'); rr(g, -260, -220, 520, 90, 22, '#2E3866');
    circ(g, -110, -175, 30, '#C9CFDD'); circ(g, 110, -175, 30, '#C9CFDD'); line(g, -110, -175, -110, -200, 7, '#2E3866'); line(g, 110, -175, 110, -200, 7, '#2E3866');
    rr(g, -180, -50, 360, 22, 11, '#C9CFDD'); rr(g, -200, -10, 400, 190, 18, '#1E2547'); rr(g, -170, 20, 340, 130, 12, '#2B3460');
  }
  g.restore();
}
