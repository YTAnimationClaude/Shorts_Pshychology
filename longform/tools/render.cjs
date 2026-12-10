#!/usr/bin/env node
// Long-form frame renderer. Each chapter is its own page; headless Chromium seeks to every frame time,
// PNG frames are piped straight into ffmpeg (no frame files on disk), one H.264 segment per chapter,
// then the segments are joined without re-encoding.
//
//   node tools/render.cjs [--chapters a,b] [--fps 30] [--workers 4]      render segments (build/seg/<id>.mp4)
//   node tools/render.cjs --concat                                       join all segments -> build/video.mp4
//   node tools/render.cjs --still <chapter>:<t>[,<chapter>:<t>...] [--out dir]   PNG stills (t = local seconds or a cue ref)
//   node tools/render.cjs --sheet <chapter> [--every 2] [--out file.png]         contact sheet of one chapter
//   node tools/render.cjs --sfx                                          collect every chapter's sfx -> build/sfx.json
const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn, spawnSync } = require('child_process');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const VDIR = process.env.LF_VIDEO || 'video';
const VID = path.join(ROOT, VDIR);
const BUILD = path.join(VID, 'build');
const GSAP = path.resolve(ROOT, '..', 'node_modules', 'gsap', 'dist', 'gsap.min.js');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.ttf': 'font/ttf', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
const W = 1920, H = 1080;

function args() {
  const a = process.argv.slice(2); const o = { _: [] };
  for (let i = 0; i < a.length; i++) {
    if (a[i].startsWith('--')) { const k = a[i].slice(2); const v = a[i + 1] && !a[i + 1].startsWith('--') ? a[++i] : true; o[k] = v; } else o._.push(a[i]);
  }
  return o;
}
function serve() {
  return new Promise((res) => {
    const srv = http.createServer((req, rsp) => {
      const u = decodeURIComponent(req.url.split('?')[0]);
      const p = u === '/gsap.min.js' ? GSAP : path.normalize(path.join(ROOT, u));
      if (p !== GSAP && !p.startsWith(ROOT)) { rsp.writeHead(403); return rsp.end(); }
      fs.readFile(p, (err, buf) => {
        if (err) { rsp.writeHead(404); return rsp.end('not found'); }
        rsp.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
        rsp.end(buf);
      });
    });
    srv.listen(0, '127.0.0.1', () => res(srv));
  });
}
const LAUNCH_ARGS = ['--font-render-hinting=none', '--force-color-profile=srgb', '--disable-lcd-text', '--hide-scrollbars'];
async function openPage(browser, url) {
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') console.error('[page]', m.text()); });
  page.on('pageerror', (e) => console.error('[pageerror]', e.message));
  await page.goto(url);
  await page.waitForFunction(() => window.__ready || window.__error, null, { timeout: 60000 });
  const err = await page.evaluate(() => window.__error);
  if (err) throw new Error('chapter failed to build:\n' + err);
  page.__cdp = await page.context().newCDPSession(page);
  return page;
}
async function grab(page, t) {
  await page.evaluate((tt) => window.__seek(tt), t);
  const { data } = await page.__cdp.send('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true });
  return Buffer.from(data, 'base64');
}
function encodeArgs(fps, out, crf) {
  return ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'png', '-framerate', String(fps), '-i', '-',
    '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', String(crf), '-maxrate', '16M', '-bufsize', '32M', '-profile:v', 'high', '-level', '4.2',
    '-g', String(fps * 2), '-bf', '2', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv',
    '-video_track_timescale', '15360', '-an', out];
}

(async () => {
  const o = args();
  const timing = JSON.parse(fs.readFileSync(path.join(BUILD, 'timing.json')));
  const fps = +(o.fps || 30);
  const segDir = path.join(BUILD, 'seg'); fs.mkdirSync(segDir, { recursive: true });
  const all = timing.chapters.map((c) => c.id);

  if (o.concat) {
    const list = path.join(BUILD, 'concat.txt');
    fs.writeFileSync(list, all.map((id) => `file '${path.join(segDir, id + '.mp4')}'`).join('\n'));
    const out = path.join(BUILD, 'video.mp4');
    const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', '-movflags', '+faststart', out], { stdio: 'inherit' });
    if (r.status !== 0) throw new Error('concat failed');
    console.log(JSON.stringify({ out })); return;
  }

  const srv = await serve(); const port = srv.address().port;
  const url = (id, mode = 'video') => `http://127.0.0.1:${port}/engine/player.html?chapter=${encodeURIComponent(id)}&mode=${mode}&base=/${VDIR}${o.free ? '&free=1' : ''}`;
  const browsers = [];
  const launch = async () => { const b = await chromium.launch({ args: LAUNCH_ARGS }); browsers.push(b); return b; };
  try {
    if (o.sfx) {
      const b = await launch(); const sfx = [];
      for (const id of all) { const p = await openPage(b, url(id)); sfx.push(...(await p.evaluate(() => window.__info.sfx))); await p.context().close(); }
      sfx.sort((x, y) => x.t - y.t);
      fs.writeFileSync(path.join(BUILD, 'sfx.json'), JSON.stringify({ duration: timing.duration, sfx }, null, 1));
      console.log(JSON.stringify({ sfx: sfx.length })); return;
    }
    if (o.still) {
      const b = await launch(); const outDir = path.resolve(o.out || path.join(BUILD, 'stills')); fs.mkdirSync(outDir, { recursive: true });
      const pages = {};
      for (const spec of String(o.still).split(',')) {
        const k = spec.indexOf(':'); const id = spec.slice(0, k); const tt = spec.slice(k + 1);
        const p = pages[id] || (pages[id] = await openPage(b, url(id, 'still')));
        const t = isNaN(+tt) ? await p.evaluate((ref) => window.__cue(ref), tt) : +tt;
        const f = path.join(outDir, `${id}-${t.toFixed(2).padStart(7, '0')}.png`);
        fs.writeFileSync(f, await grab(p, t)); console.log(f);
      }
      return;
    }
    if (o.sheet) {
      const id = String(o.sheet); const b = await launch(); const p = await openPage(b, url(id, 'still'));
      const info = await p.evaluate(() => window.__info); const every = +(o.every || 2);
      const from = +(o.from || 0), to = Math.min(+(o.to || info.duration), info.duration);
      const tmp = fs.mkdtempSync(path.join(BUILD, 'sheet-')); let n = 0;
      for (let t = from; t < to; t += every) fs.writeFileSync(path.join(tmp, String(n++).padStart(5, '0') + '.png'), await grab(p, t));
      const cols = +(o.cols || 5); const rows = Math.ceil(n / cols);
      const out = path.resolve(o.out || path.join(BUILD, `sheet-${id}.png`));
      const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '1', '-i', path.join(tmp, '%05d.png'), '-vf',
        `scale=${o.tw || 480}:-1,drawtext=text='%{eif\\:${from}+n*${every}\\:d}s':x=8:y=8:fontsize=22:fontcolor=white:box=1:boxcolor=black@0.6,tile=${cols}x${rows}:padding=4:color=0x333333`, '-frames:v', '1', out], { stdio: 'inherit' });
      fs.rmSync(tmp, { recursive: true, force: true });
      if (r.status !== 0) throw new Error('sheet failed');
      console.log(out); return;
    }

    const ids = o.chapters ? String(o.chapters).split(',') : all;
    const nW = +(o.workers || 4);
    const pool = await Promise.all(Array.from({ length: nW }, launch));
    for (const id of ids) {
      const ch = timing.chapters.find((c) => c.id === id); if (!ch) throw new Error('unknown chapter ' + id);
      const f0 = Math.round(ch.start * fps), f1 = Math.round(ch.end * fps), total = f1 - f0;
      const pages = await Promise.all(pool.map((b) => openPage(b, url(id))));
      const out = path.join(segDir, id + '.mp4');
      const ff = spawn('ffmpeg', encodeArgs(fps, out, o.crf || 16), { stdio: ['pipe', 'inherit', 'inherit'] });
      const done = new Promise((res, rej) => ff.on('close', (c) => (c === 0 ? res() : rej(new Error('ffmpeg exit ' + c)))));
      // workers grab frames out of order; a small reorder buffer writes them to ffmpeg in order
      const buf = new Map(); let nextWrite = 0, next = 0; const started = Date.now(); const WINDOW = nW * 6;
      const flush = async () => {
        while (buf.has(nextWrite)) {
          const b = buf.get(nextWrite); buf.delete(nextWrite); nextWrite++;
          if (!ff.stdin.write(b)) await new Promise((r) => ff.stdin.once('drain', r));
        }
      };
      let flushing = Promise.resolve();
      await Promise.all(pages.map(async (page) => {
        for (;;) {
          const i = next++; if (i >= total) break;
          while (i - nextWrite > WINDOW) await new Promise((r) => setTimeout(r, 5));
          const png = await grab(page, (f0 + i) / fps - ch.start);
          buf.set(i, png); flushing = flushing.then(flush); await flushing;
          if (i % 90 === 0) process.stderr.write(`\r${id}: ${i}/${total}  ${(i / ((Date.now() - started) / 1000)).toFixed(1)} fps   `);
        }
      }));
      await flushing; ff.stdin.end(); await done;
      await Promise.all(pages.map((p) => p.context().close()));
      process.stderr.write(`\r${id}: ${total} frames in ${((Date.now() - started) / 1000).toFixed(0)} s (${(total / ((Date.now() - started) / 1000)).toFixed(1)} fps)\n`);
    }
  } finally {
    await Promise.all(browsers.map((b) => b.close().catch(() => {}))); srv.close();
  }
})().catch((e) => { console.error(e.message || e); process.exit(1); });
