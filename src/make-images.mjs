#!/usr/bin/env node
// Dev-only: makes the pictures that appear when a page is shared (assets/share/, 1200 x 630) from the same drawings the
// pages use, and pictures of the sample website for the pages that link to it (assets/work/demo-*.webp). Run it after
// changing a cover, the top of a page or the sample website:   node src/build.mjs && node src/make-images.mjs [--all]
// Needs Playwright (PLAYWRIGHT=/path/to/node_modules/playwright) and, for small files, ImageMagick. Only changed pictures
// are drawn again; src/share.json remembers what each one was made from.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { join, extname } from 'node:path';
import { cpus } from 'node:os';
import { LANGS, ROUTES, hasRoute } from './config.mjs';
import { ROOT, read, pages, words, postsIn, coverOf } from './lib/site.mjs';
import { fontBook } from './lib/fonts.mjs';
import { newPage } from './lib/pen.mjs';

const OUT = join(ROOT, 'assets/share'); const MEMO = join(ROOT, 'src/share.json'); const TMP = join(ROOT, 'src/fonts/.cache/share');
mkdirSync(OUT, { recursive: true }); mkdirSync(TMP, { recursive: true });
const was = existsSync(MEMO) ? JSON.parse(readFileSync(MEMO, 'utf8')) : {}; const now = {};
const book = fontBook(ROOT, TMP); const css = read('styles.css'); const jobs = [];
const add = (name, L, svg) => {
  const hash = createHash('sha256').update(svg).digest('hex').slice(0, 12); now[name] = hash;
  if (was[name] === hash && existsSync(join(OUT, name)) && !process.argv.includes('--all')) return;
  jobs.push({ name, html: `<!DOCTYPE html><html lang="${L.html}"><meta charset="utf-8"><link rel="stylesheet" href="/assets/site.css"><style>${book.page(L.key, svg).css}body{margin:0;width:1200px;height:630px;overflow:hidden}svg{width:1200px;height:630px}</style><body>${svg}</body></html>` });
};
for (const L of LANGS) {
  const k = L.key; const low = k.toLowerCase();
  for (const P of pages) if (P.share && P.copy[k === 'zh-Hans' ? 'zh-Hant' : k] && hasRoute(k, P.route)) { newPage(); add(`${P.route}-${low}.png`, L, P.share(words(P.name, k), k, words('common', k))); }
  for (const p of postsIn(k)) if (!p.soon) { newPage(); add(`blog-${p.slug}-${low}.png`, L, coverOf(p.no, k)); }
}
for (const f of readdirSync(OUT)) if (f.endsWith('.png') && !now[f]) { rmSync(join(OUT, f)); console.log('removed', f); }
if (jobs.length) {
  book.finish(false);
  const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright');
  const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {}); const TYPE = { '.woff2': 'font/woff2', '.css': 'text/css' };
  let done = 0; const list = [...jobs];
  const worker = async () => {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } }); let html = '';
    await page.route('**/*', (r) => { const u = new URL(r.request().url()).pathname; if (u === '/') return r.fulfill({ contentType: 'text/html', body: html }); if (u === '/assets/site.css') return r.fulfill({ contentType: 'text/css', body: css });
      const name = u.split('/').pop(); const f = [join(TMP, name), join(ROOT, 'assets/fonts', name)].find(existsSync); return f ? r.fulfill({ contentType: TYPE[extname(f)] || 'application/octet-stream', body: readFileSync(f) }) : r.abort(); });
    for (let j; (j = list.shift());) {
      html = j.html; await page.goto('http://share.local/'); await page.evaluate(() => document.fonts.ready);
      const file = join(OUT, j.name); await page.screenshot({ path: file });
      try { execFileSync('magick', [file, '+dither', '-colors', '64', '-strip', '-define', 'png:compression-level=9', 'PNG8:' + file]); } catch { /* larger file, same picture */ }
      done++;
    }
    await page.close();
  };
  await Promise.all(Array.from({ length: Math.min(12, cpus().length, jobs.length) }, worker)); await browser.close(); console.log(`${done} share pictures drawn`);
} else console.log('share pictures are up to date');

/* The sample website, photographed: its five pages on a desktop and the home page on a phone, in both languages. */
{ const PAGES = ['home', 'services', 'prices', 'about', 'contact']; const at = (l, p) => `/demo/${l === 'en' ? 'en/' : ''}${p === 'home' ? '' : p + '/'}`;
  const from = ['en', 'zh'].flatMap((l) => PAGES.map((p) => at(l, p) + 'index.html')).concat('demo/assets/site.css').map((f) => join(ROOT, f)); const all = ['zh', 'en'].flatMap((l) => [...PAGES, 'phone'].map((n) => join(ROOT, `assets/work/demo-${l}-${n}.webp`)));
  if (from.every(existsSync)) { now.demo = createHash('sha256').update(from.map((f) => readFileSync(f)).join('')).digest('hex').slice(0, 12);
    if (was.demo !== now.demo || !all.every(existsSync) || process.argv.includes('--all')) {
      const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright'); const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
      const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png' };
      for (const l of ['zh', 'en']) for (const [name, path, w, h, zoom, width] of [...PAGES.map((p) => [p, at(l, p), 1440, 936, 1, p === 'home' ? 1200 : 720]), ['phone', at(l, 'home'), 390, 780, 2, 520]]) {
        const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: zoom, reducedMotion: 'reduce' });
        await page.route('**/*', (r) => { const u = new URL(r.request().url()).pathname; const f = join(ROOT, u.endsWith('/') ? u + 'index.html' : u); return existsSync(f) ? r.fulfill({ contentType: TYPES[extname(f)] || 'application/octet-stream', body: readFileSync(f) }) : r.abort(); });
        await page.goto('http://sample.local' + path); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(300); const png = join(TMP, `demo-${l}-${name}.png`); await page.screenshot({ path: png });
        execFileSync('magick', [png, '-resize', `${width}x`, '-quality', '86', '-define', 'webp:method=6', '-define', 'webp:use-sharp-yuv=1', join(ROOT, `assets/work/demo-${l}-${name}.webp`)]); await page.close(); }
      await browser.close(); console.log('sample website photographed'); } } }
writeFileSync(MEMO, JSON.stringify(now, null, 0).replace(/,"/g, ',\n"') + '\n');
