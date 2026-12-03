#!/usr/bin/env node
// Scaffold a new video folder:  node tools/new.cjs <slug> "<one-line topic>"
const fs = require('fs'), path = require('path');
const [slug, ...rest] = process.argv.slice(2); const topic = rest.join(' ').trim();
if (!slug || !/^[a-z0-9-]+$/.test(slug) || !topic) { console.error('usage: ./short new <slug-in-kebab-case> "<one-line topic>"'); process.exit(2); }
const ROOT = path.resolve(__dirname, '..'), dir = path.join(ROOT, 'videos', slug), tpl = path.join(__dirname, 'templates');
if (fs.existsSync(dir)) { console.error(`videos/${slug} already exists`); process.exit(2); }
fs.mkdirSync(dir, { recursive: true });
for (const f of fs.readdirSync(tpl)) fs.writeFileSync(path.join(dir, f), fs.readFileSync(path.join(tpl, f), 'utf8').replaceAll('__SLUG__', slug).replaceAll('__TOPIC__', topic.replace(/"/g, '\\"')));
console.log(`created videos/${slug}/  ->  next: sources.md, script.json, scene.js, post.md, then ./short check ${slug}`);
