#!/usr/bin/env node
// Deterministic frame renderer: headless Chromium seeks the player to each frame
// time, captures PNG frames in parallel workers, ffmpeg encodes H.264.
//
//   node tools/render.cjs <slug> [--fps 30] [--workers 4] [--out file.mp4]
//                                [--from s] [--to s]          partial render
//                                [--still t[,t...]] [--still-out dir]   PNG stills only
//                                [--thumb]                    render the scene's thumbnail frame
//                                [--info]                     print timeline info JSON and exit
const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn, spawnSync } = require('child_process');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.wav': 'audio/wav' };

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
      const p = path.normalize(path.join(ROOT, decodeURIComponent(req.url.split('?')[0])));
      if (!p.startsWith(ROOT)) { rsp.writeHead(403); return rsp.end(); }
      fs.readFile(p, (err, buf) => {
        if (err) { rsp.writeHead(404); return rsp.end('not found'); }
        rsp.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
        rsp.end(buf);
      });
    });
    srv.listen(0, '127.0.0.1', () => res(srv));
  });
}

async function openPage(browser, url, { width = 1080, height = 1920, scale = 1 } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale });
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') console.error('[page]', m.text()); });
  page.on('pageerror', (e) => console.error('[pageerror]', e.message));
  await page.goto(url);
  await page.waitForFunction(() => window.__ready || window.__error, null, { timeout: 60000 });
  const err = await page.evaluate(() => window.__error);
  if (err) throw new Error('scene failed to build:\n' + err);
  return page;
}

async function shoot(page, t, file) {
  await page.evaluate((tt) => window.__seek(tt), t);
  const cdp = page.__cdp || (page.__cdp = await page.context().newCDPSession(page));
  const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true });
  fs.writeFileSync(file, Buffer.from(data, 'base64'));
}

(async () => {
  const o = args();
  const slug = o._[0];
  if (!slug) { console.error('usage: render.cjs <slug> [options]'); process.exit(2); }
  const dir = path.join(ROOT, 'videos', slug);
  if (!fs.existsSync(path.join(dir, 'scene.js'))) { console.error(`no scene.js in ${dir}`); process.exit(2); }
  const build = path.join(dir, 'build'); fs.mkdirSync(build, { recursive: true });
  const fps = +(o.fps || 30);
  const srv = await serve();
  const port = srv.address().port;
  const mode = o.thumb ? 'thumb' : 'video';
  const url = `http://127.0.0.1:${port}/engine/player.html?video=${encodeURIComponent(slug)}&mode=${mode}`;
  const LAUNCH_ARGS = ['--font-render-hinting=none', '--force-color-profile=srgb', '--disable-lcd-text', '--hide-scrollbars'];
  const browser = await chromium.launch({ args: LAUNCH_ARGS });
  const browsers = [browser];
  try {
    const first = await openPage(browser, url, { scale: o.scale ? +o.scale : 1 });
    const info = await first.evaluate(() => window.__info);
    fs.writeFileSync(path.join(build, 'sfx.json'), JSON.stringify({ duration: info.duration, sfx: info.sfx }, null, 1));
    if (o.info) { console.log(JSON.stringify(info, null, 1)); return; }

    if (o.thumb || o.still != null) {
      const times = o.thumb ? [info.thumbAt] : String(o.still).split(',').map(Number);
      const outDir = o['still-out'] ? path.resolve(o['still-out']) : path.join(build, 'stills'); fs.mkdirSync(outDir, { recursive: true });
      for (const t of times) {
        const f = o.thumb ? (o.out ? path.resolve(o.out) : path.join(dir, 'out', 'thumb.png')) : path.join(outDir, `t${t.toFixed(2).padStart(6, '0')}.png`);
        fs.mkdirSync(path.dirname(f), { recursive: true });
        await shoot(first, t, f); console.log('still', f);
      }
      return;
    }

    const t0 = o.from ? +o.from : 0, t1 = o.to ? Math.min(+o.to, info.duration) : info.duration;
    const f0 = Math.round(t0 * fps), f1 = Math.ceil(t1 * fps);
    const total = f1 - f0;
    const frames = path.join(build, 'frames'); fs.rmSync(frames, { recursive: true, force: true }); fs.mkdirSync(frames, { recursive: true });
    const nW = Math.max(1, Math.min(+(o.workers || 4), total));
    // one browser *process* per worker: pages inside a single browser share one compositor and do not parallelise
    const extra = await Promise.all(Array.from({ length: nW - 1 }, () => chromium.launch({ args: LAUNCH_ARGS })));
    browsers.push(...extra);
    const pages = [first, ...(await Promise.all(extra.map((b) => openPage(b, url))))];
    let next = 0, done = 0; const started = Date.now();
    const CH = 12;                                   // frames per claimed chunk (keeps seeks mostly sequential)
    await Promise.all(pages.map(async (page) => {
      for (;;) {
        const a = next; next += CH; if (a >= total) break;
        for (let i = a; i < Math.min(a + CH, total); i++) {
          await shoot(page, (f0 + i) / fps, path.join(frames, String(i).padStart(6, '0') + '.png'));
          done++;
          if (done % 60 === 0 || done === total) process.stderr.write(`\rframes ${done}/${total}  ${(done / ((Date.now() - started) / 1000)).toFixed(1)} fps   `);
        }
      }
    }));
    process.stderr.write('\n');
    const out = o.out ? path.resolve(o.out) : path.join(build, 'video.mp4');
    const crf = o.crf || '17';       // capped at 12 Mbps: keeps a 59 s Short under ~90 MB
    const ff = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(fps), '-i', path.join(frames, '%06d.png'),
      '-vf', `scale=out_color_matrix=bt709:out_range=tv,format=yuv420p${o['no-grain'] ? '' : ',noise=c0s=3:c0f=t+u'}`,
      '-c:v', 'libx264', '-preset', 'medium', '-crf', String(crf), '-maxrate', '12M', '-bufsize', '24M', '-profile:v', 'high', '-level', '4.2',
      '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv',
      '-movflags', '+faststart', '-an', out], { stdio: 'inherit' });
    if (ff.status !== 0) throw new Error('ffmpeg encode failed');
    if (!o['keep-frames']) fs.rmSync(frames, { recursive: true, force: true });
    console.log(JSON.stringify({ out, frames: total, fps, duration: +(total / fps).toFixed(3), seconds: +((Date.now() - started) / 1000).toFixed(1) }));
  } finally {
    await Promise.all(browsers.map((b) => b.close().catch(() => {}))); srv.close();
  }
})().catch((e) => { console.error(e.message || e); process.exit(1); });
