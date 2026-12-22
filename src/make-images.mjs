#!/usr/bin/env node
// Dev-only: makes the pictures that appear when a page is shared (assets/share/, 1200 x 630) from the same drawings the
// pages use. Run it after changing a cover:   node src/make-images.mjs [--all]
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
writeFileSync(MEMO, JSON.stringify(now, null, 0).replace(/,"/g, ',\n"') + '\n');
