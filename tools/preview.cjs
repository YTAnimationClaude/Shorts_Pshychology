#!/usr/bin/env node
// Fast layout check: stills at the start of every beat (or at given times) tiled into one sheet.
//   node tools/preview.cjs <slug> [t,t,...]   -> videos/<slug>/build/preview.png
// Uses build/timing.json when present, otherwise an estimate from script.json (no audio needed).
const { spawnSync } = require('child_process'); const fs = require('fs'); const path = require('path');
const ROOT = path.resolve(__dirname, '..'); const [slug, times] = process.argv.slice(2);
const dir = path.join(ROOT, 'videos', slug), build = path.join(dir, 'build'), st = path.join(build, 'preview-stills');
fs.rmSync(st, { recursive: true, force: true });
let ts = times;
if (!ts) {
  const info = JSON.parse(spawnSync('node', [path.join(__dirname, 'render.cjs'), slug, '--info'], { encoding: 'utf8' }).stdout || '{}');
  const tp = path.join(build, 'timing.json'); const list = [0];
  if (fs.existsSync(tp)) for (const b of JSON.parse(fs.readFileSync(tp)).beats) { list.push(b.start + 0.6); if (b.end - b.start > 3) list.push((b.start + b.end) / 2, b.end - 0.1); }
  else for (let t = 1.5; t < info.duration; t += 2.5) list.push(t);
  list.push(info.duration - 0.02);
  ts = [...new Set(list.map((t) => Math.max(0, Math.min(info.duration, t)).toFixed(2)))].sort((a, b) => a - b).join(',');
}
const r = spawnSync('node', [path.join(__dirname, 'render.cjs'), slug, '--still', ts, '--still-out', st], { stdio: ['ignore', 'ignore', 'inherit'] });
if (r.status !== 0) process.exit(1);
const n = fs.readdirSync(st).length, cols = Math.min(7, n), rows = Math.ceil(n / cols), out = path.join(build, 'preview.png');
spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-pattern_type', 'glob', '-i', path.join(st, '*.png'), '-vf', `scale=324:-1,tile=${cols}x${rows}:padding=6:color=white`, '-frames:v', '1', out], { stdio: 'inherit' });
console.log(JSON.stringify({ preview: out, stills: st, times: ts }));
