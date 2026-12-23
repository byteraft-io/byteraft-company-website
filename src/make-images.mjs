#!/usr/bin/env node
// Dev-only: makes every picture that is drawn by the site itself. Run it after a build, when a cover, the top of a page or
// the sample website has changed:   node src/build.mjs && node src/make-images.mjs [--all]
//   assets/share/      the picture shown when a page is shared, 1200 x 630: the cover of an article, the top of any other page
//   assets/work/demo-* the sample website, for the pages that link to it
//   favicon-32.png, apple-touch-icon.png   from favicon.svg, and assets/logo.png, the name in the type of the site
// Needs Playwright (PLAYWRIGHT=/path/to/node_modules/playwright) and ImageMagick. Only changed pictures are made again;
// src/share.json remembers what each one was made from. --all makes everything again, for a change in the shared styles.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { join, extname } from 'node:path';
import { cpus } from 'node:os';
import { LANGS, hasRoute, href } from './config.mjs';
import { ROOT, read, pages, postsIn, coverOf } from './lib/site.mjs';
import { fontBook } from './lib/fonts.mjs';

const OUT = join(ROOT, 'assets/share'); const MEMO = join(ROOT, 'src/share.json'); const TMP = join(ROOT, 'src/fonts/.cache/share');
mkdirSync(OUT, { recursive: true }); mkdirSync(TMP, { recursive: true });
const ALL = process.argv.includes('--all'); const was = existsSync(MEMO) ? JSON.parse(readFileSync(MEMO, 'utf8')) : {}; const now = {};
const sum = (s) => createHash('sha256').update(s).digest('hex').slice(0, 12);
/** Notes what a picture is made from; true when it has to be made (again). */
const due = (name, from, files = [join(OUT, name)]) => { now[name] = sum(from); return ALL || was[name] !== now[name] || !files.every(existsSync); };
const magick = (...a) => execFileSync('magick', a);
const small = (file) => magick(file, '+dither', '-colors', '64', '-strip', '-define', 'png:compression-level=9', 'PNG8:' + file);
const jpg = (from, to, ...more) => magick(from, ...more, '-strip', '-interlace', 'Plane', '-sampling-factor', '4:4:4', '-quality', '86', to);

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

/* ---------- covers of articles, with the name of the site above the words ---------- */
const book = fontBook(ROOT, TMP); const covers = []; const CV = read('css/blog.css').match(/^\.cv[^\n]*$/gm).join('');
const drawing = (L, html, w, h, css = '') => `<!DOCTYPE html><html lang="${L.html}"><meta charset="utf-8"><link rel="stylesheet" href="/assets/site.css"><style>${book.page(L.key, html).css}body{margin:0;width:${w}px;height:${h}px;overflow:hidden}${css}</style><body>${html}</body></html>`;
for (const L of LANGS) for (const p of postsIn(L.key)) if (!p.soon) { const html = coverOf(p, L.key).replace(/^(<div[^>]*>)/, '$1<p class="wm">Byteraft</p>'); const name = `blog-${p.slug}-${L.key.toLowerCase()}.jpg`; if (due(name, html + CV)) covers.push({ name, html: drawing(L, html, 1200, 630, CV + '.cv{border-radius:0;height:630px;position:relative}.cv .wm{position:absolute;left:84px;top:62px;font-size:42px}.cv .b{transform:scale(.86);transform-origin:84px 100%}') }); }
if (covers.length) { book.finish(false); await each(covers, async (page, j, html) => { html.now = j.html; await page.goto('http://site.local/drawing'); await settle(page); const shot = join(TMP, j.name.replace('.jpg', '.png')); await page.screenshot({ path: shot }); jpg(shot, join(OUT, j.name)); }); }

/* ---------- the top of every other page, as on a 1440 px screen, with only the name left in the header ---------- */
const tops = [];
for (const L of LANGS) for (const P of pages) {
  const f = P.file || !hasRoute(L.key, P.route) ? '' : join(ROOT, href(L.key, P.route), 'index.html'); if (!f || !existsSync(f) || (P.ready && !P.ready.includes(L.key))) continue;
  const name = `${P.route}-${L.key.toLowerCase()}.jpg`; const main = readFileSync(f, 'utf8').replace(/\?v=\w+/g, '').replace(/<footer[\s\S]*/, '').replace(/^[\s\S]*?<style>/, '');
  if (due(name, main)) tops.push({ name, path: href(L.key, P.route) });
}
await each(tops, async (page, j) => {
  await page.setViewportSize({ width: 1440, height: 756 }); await page.goto('http://site.local' + j.path); await page.addStyleTag({ content: '.hd .nav,.hd .hr{visibility:hidden!important}' });
  await page.evaluate(() => Promise.all([...document.images].filter((i) => i.getBoundingClientRect().top < 800).map((i) => { i.loading = 'eager'; return i.decode().catch(() => 0); }))); await settle(page);
  const shot = join(TMP, j.name.replace('.jpg', '.full.png')); await page.screenshot({ path: shot }); jpg(shot, join(OUT, j.name), '-resize', '1200x630!');
});
for (const f of readdirSync(OUT)) if (!now[f]) { rmSync(join(OUT, f)); console.log('removed', f); }

/* ---------- the icon and the logo ---------- */
const mark = readFileSync(join(ROOT, 'favicon.svg'), 'utf8'); const LOGO = '<p class="wm" style="font-size:118px;margin:0;height:600px;display:grid;place-items:center;background:#0d1016;color:#fff">Byteraft</p>'; const icons = [['favicon-32.png', 32], ['apple-touch-icon.png', 180]];
if (due('icons', mark + LOGO, [...icons.map(([f]) => join(ROOT, f)), join(ROOT, 'assets/logo.png')])) {
  const html = {}; const page = await open(600, 600, 1, html); const en = LANGS.find((l) => l.key === 'en');
  const shoot = async (what, size, f) => { html.now = drawing(en, what, size, size, 'html,body{background:none!important}svg{width:100%;height:100%}'); await page.setViewportSize({ width: size, height: size }); await page.goto('http://site.local/drawing'); await settle(page); await page.screenshot({ path: f, omitBackground: true }); small(f); };
  await shoot(mark, 32, join(ROOT, 'favicon-32.png')); await shoot(mark.replace('rx="7"', ''), 180, join(ROOT, 'apple-touch-icon.png')); // the phone rounds its own corners
  await shoot(LOGO, 600, join(ROOT, 'assets/logo.png')); await page.close(); console.log('icons drawn');
}

/* ---------- the sample website: its home page on a desktop and its five pages on a phone, in both languages ---------- */
{ const PAGES = ['home', 'services', 'prices', 'about', 'contact']; const at = (l, p) => `/demo/${l === 'en' ? 'en/' : ''}${p === 'home' ? '' : p + '/'}`; const out = (l, n) => join(ROOT, `assets/work/demo-${l}-${n}.webp`);
  const from = ['en', 'zh'].flatMap((l) => PAGES.map((p) => at(l, p) + 'index.html')).concat('demo/assets/site.css').map((f) => join(ROOT, f));
  if (from.every(existsSync) && due('demo', from.map((f) => readFileSync(f)).join(''), ['zh', 'en'].flatMap((l) => ['home', ...PAGES.map((p) => 'm-' + p)].map((n) => out(l, n))))) {
    for (const l of ['zh', 'en']) for (const [name, path, w, h, zoom, width] of [['home', at(l, 'home'), 1440, 936, 1, 1200], ...PAGES.map((p) => ['m-' + p, at(l, p), 390, 677, 2, 500])]) {
      // on a phone the button at the foot of the screen stays below the part that is cut out
      const page = await open(w, w < 500 ? h + 110 : h, zoom); await page.goto('http://site.local' + path); await settle(page); const png = join(TMP, `demo-${l}-${name}.png`); await page.screenshot({ path: png, clip: { x: 0, y: 0, width: w, height: h } });
      magick(png, '-resize', `${width}x`, '-quality', width > 500 ? '86' : '74', '-define', 'webp:method=6', '-define', 'webp:use-sharp-yuv=1', out(l, name)); await page.close(); }
    console.log('sample website photographed'); } }
if (started) await (await started).close();
writeFileSync(MEMO, JSON.stringify(now, null, 0).replace(/,"/g, ',\n"') + '\n');
console.log(`${covers.length} covers and ${tops.length} page tops drawn`);
