#!/usr/bin/env node
// Dev-only: makes every picture that is drawn by the site itself. Run it after a build, when a cover, the top of a page or
// the sample website has changed:   node src/build.mjs && node src/make-images.mjs [--all]
//   assets/share/      the picture shown when a page is shared, 1200 x 630: the cover of an article, the top of any other page
//   assets/work/demo-* the sample website, for the pages that link to it
//   favicon-32.png, apple-touch-icon.png, assets/logo.png   from favicon.svg
// Needs Playwright (PLAYWRIGHT=/path/to/node_modules/playwright) and ImageMagick. Only changed pictures are made again;
// src/share.json remembers what each one was made from. --all makes everything again, for a change in the shared styles.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { join, extname } from 'node:path';
import { cpus } from 'node:os';
import { LANGS, PHOTO_TOPS, hasRoute, href } from './config.mjs';
import { ROOT, read, pages, postsIn, coverOf } from './lib/site.mjs';
import { fontBook } from './lib/fonts.mjs';
import { newPage } from './lib/pen.mjs';

const OUT = join(ROOT, 'assets/share'); const MEMO = join(ROOT, 'src/share.json'); const TMP = join(ROOT, 'src/fonts/.cache/share');
mkdirSync(OUT, { recursive: true }); mkdirSync(TMP, { recursive: true });
const ALL = process.argv.includes('--all'); const was = existsSync(MEMO) ? JSON.parse(readFileSync(MEMO, 'utf8')) : {}; const now = {};
const sum = (s) => createHash('sha256').update(s).digest('hex').slice(0, 12);
/** Notes what a picture is made from; true when it has to be made (again). */
const due = (name, from, files = [join(OUT, name)]) => { now[name] = sum(from); return ALL || was[name] !== now[name] || !files.every(existsSync); };
const magick = (...a) => execFileSync('magick', a);
const small = (file) => magick(file, '+dither', '-colors', '160', '-strip', '-define', 'png:compression-level=9', 'PNG8:' + file);

/* ---------- one browser for everything, and only when there is something to do ---------- */
let started; const TYPE = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp' };
const open = async (width, height, zoom = 1, html = {}) => {
  started ||= createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright').chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
  const page = await (await started).newPage({ viewport: { width, height }, deviceScaleFactor: zoom, reducedMotion: 'reduce' });
  await page.route('**/*', (r) => { // the site from the disk; html.now stands for a drawing that is not a page
    const u = new URL(r.request().url()).pathname; if (u === '/drawing') return r.fulfill({ contentType: TYPE['.html'], body: html.now });
    const f = [join(ROOT, u.endsWith('/') ? u + 'index.html' : u), join(TMP, u.split('/').pop())].find((x) => existsSync(x)); return f ? r.fulfill({ contentType: TYPE[extname(f)] || 'application/octet-stream', body: readFileSync(f) }) : r.abort(); });
  return page;
};
const each = async (list, make) => { const left = [...list]; await Promise.all(Array.from({ length: Math.min(8, cpus().length, left.length) }, async () => { const html = {}; const page = await open(1200, 630, 1, html); for (let j; (j = left.shift());) await make(page, j, html); await page.close(); })); };
const settle = async (page) => { await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(120); };

/* ---------- covers of articles ---------- */
const book = fontBook(ROOT, TMP); const covers = [];
const drawing = (L, svg, w, h) => `<!DOCTYPE html><html lang="${L.html}"><meta charset="utf-8"><link rel="stylesheet" href="/assets/site.css"><style>${book.page(L.key, svg).css}body{margin:0;width:${w}px;height:${h}px;overflow:hidden}svg{display:block;width:${w}px;height:${h}px}</style><body>${svg}</body></html>`;
for (const L of LANGS) for (const p of postsIn(L.key)) if (!p.soon) { newPage(); const svg = coverOf(p.no, L.key); const name = `blog-${p.slug}-${L.key.toLowerCase()}.png`; if (due(name, svg)) covers.push({ name, html: drawing(L, svg, 1200, 630) }); }
if (covers.length) { book.finish(false); await each(covers, async (page, j, html) => { html.now = j.html; await page.goto('http://site.local/drawing'); await settle(page); const f = join(OUT, j.name); await page.screenshot({ path: f }); small(f); }); }

/* ---------- the top of every other page, as on a 1440 px screen, with only the name left in the header ---------- */
const tops = [];
for (const L of LANGS) for (const P of pages) {
  const f = P.file || !hasRoute(L.key, P.route) ? '' : join(ROOT, href(L.key, P.route), 'index.html'); if (!f || !existsSync(f) || (P.ready && !P.ready.includes(L.key))) continue;
  const name = `${P.route}-${L.key.toLowerCase()}.${PHOTO_TOPS.includes(P.route) ? 'jpg' : 'png'}`; const main = readFileSync(f, 'utf8').replace(/\?v=\w+/g, '').replace(/<footer[\s\S]*/, '').replace(/^[\s\S]*?<style>/, '');
  if (due(name, main)) tops.push({ name, path: href(L.key, P.route) });
}
const HIDE = '.stub>:not(.name){visibility:hidden!important}.stub .name{border:0!important}.pbar{display:none!important}';
await each(tops, async (page, j) => {
  await page.setViewportSize({ width: 1440, height: 756 }); await page.goto('http://site.local' + j.path); await page.addStyleTag({ content: HIDE }); await settle(page);
  const shot = join(TMP, j.name.replace(/\.\w+$/, '.full.png')); const f = join(OUT, j.name); await page.screenshot({ path: shot });
  if (f.endsWith('.jpg')) magick(shot, '-resize', '1200x630!', '-strip', '-quality', '82', f); else { magick(shot, '-resize', '1200x630!', f); small(f); }
});
for (const f of readdirSync(OUT)) if (!now[f]) { rmSync(join(OUT, f)); console.log('removed', f); }

/* ---------- the icon and the logo: a line written by hand, and the same line in the system ---------- */
const mark = readFileSync(join(ROOT, 'favicon.svg'), 'utf8'); const icons = [['favicon-32.png', 32], ['apple-touch-icon.png', 180]];
if (due('icons', mark, [...icons.map(([f]) => join(ROOT, f)), join(ROOT, 'assets/logo.png')])) {
  const html = {}; const page = await open(600, 600, 1, html); const en = LANGS.find((l) => l.key === 'en');
  const shoot = async (svg, size, f) => { html.now = drawing(en, svg, size, size); await page.setViewportSize({ width: size, height: size }); await page.goto('http://site.local/drawing'); await settle(page); await page.screenshot({ path: f }); small(f); };
  for (const [f, size] of icons) await shoot(mark, size, join(ROOT, f));
  const name = '<text x="16" y="26.500" font-size="7.600" text-anchor="middle" fill="#fff" class="d" letter-spacing="-.1">Byteraft</text>'; // in the logo the white line is the name
  await shoot(mark.replace(/<path d="M4 24h24"[^>]*>/, name), 600, join(ROOT, 'assets/logo.png')); await page.close(); console.log('icons drawn');
}

/* ---------- the sample website: its five pages on a desktop and on a phone, in both languages ---------- */
{ const PAGES = ['home', 'services', 'prices', 'about', 'contact']; const at = (l, p) => `/demo/${l === 'en' ? 'en/' : ''}${p === 'home' ? '' : p + '/'}`; const out = (l, n) => join(ROOT, `assets/work/demo-${l}-${n}.webp`);
  const from = ['en', 'zh'].flatMap((l) => PAGES.map((p) => at(l, p) + 'index.html')).concat('demo/assets/site.css').map((f) => join(ROOT, f));
  if (from.every(existsSync) && due('demo', from.map((f) => readFileSync(f)).join(''), ['zh', 'en'].flatMap((l) => [...PAGES, ...PAGES.map((p) => 'm-' + p)].map((n) => out(l, n))))) {
    for (const l of ['zh', 'en']) for (const [name, path, w, h, zoom, width] of [...PAGES.map((p) => [p, at(l, p), 1440, 936, 1, p === 'home' ? 1200 : 720]), ...PAGES.map((p) => ['m-' + p, at(l, p), 390, 677, 2, 500])]) {
      // on a phone the button at the foot of the screen stays below the part that is cut out
      const page = await open(w, w < 500 ? h + 110 : h, zoom); await page.goto('http://site.local' + path); await settle(page); const png = join(TMP, `demo-${l}-${name}.png`); await page.screenshot({ path: png, clip: { x: 0, y: 0, width: w, height: h } });
      magick(png, '-resize', `${width}x`, '-quality', width > 500 ? '86' : '74', '-define', 'webp:method=6', '-define', 'webp:use-sharp-yuv=1', out(l, name)); await page.close(); }
    console.log('sample website photographed'); } }
if (started) await (await started).close();
writeFileSync(MEMO, JSON.stringify(now, null, 0).replace(/,"/g, ',\n"') + '\n');
console.log(`${covers.length} covers and ${tops.length} page tops drawn`);
