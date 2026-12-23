#!/usr/bin/env node
// Builds the site into the repository root, which GitHub Pages serves.   node src/build.mjs
//   node src/build.mjs home,posts      only these page modules ("posts" = all articles, "demo" = the sample website)
// Optional tools: `uv` (cuts the web fonts) and `opencc` (makes Simplified Chinese). Without them the last results are used.
// Share pictures are made by make-images.mjs.
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createHash } from 'node:crypto';
import { ORIGIN, LANGS, ROUTES, hasRoute, href, abs } from './config.mjs';
import { ROOT, read, pages, words, postsIn, artOf, coverOf } from './lib/site.mjs';
import { head, header, footer, hreflangs } from './layout.mjs';
import { fontBook } from './lib/fonts.mjs';
import { article } from './article.mjs';
import { buildDemo } from './demo/build.mjs';
import form from './copy/form.mjs';

const t0 = Date.now();
const write = (p, s) => { const f = join(ROOT, p); if (existsSync(f) && readFileSync(f, 'utf8') === s) return; mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, s); };

/* ---------- shared files ---------- */
const min = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '').replace(/;}/g, '}');
// Modules that the build and the browser share become one plain script: imports and exports go, the order of the files stays.
const bundle = (...files) => `(() => {\n'use strict';\n${files.map((f) => read(f).replace(/^import .*\n/gm, '').replace(/^export /gm, '')).join('\n')}})();\n`;
const site = { 'site.css': min(read('styles.css')), 'site.js': read('site.js'), 'form.js': read('form.js'), 'budget.js': read('budget.js'), 'stamps.js': read('stamps.js'), 'demo.js': bundle('order/rules.mjs', 'order/view.mjs', 'order/demo.mjs') };
for (const n of readdirSync(join(ROOT, 'src/posts'))) if (existsSync(join(ROOT, 'src/posts', n, 'calc.mjs'))) site[`calc-${n}.js`] = bundle(`posts/${n}/calc.mjs`, 'calc/view.mjs', 'calc/run.mjs');
const version = createHash('sha256').update(Object.values(site).join('')).digest('hex').slice(0, 10);
for (const [f, s] of Object.entries(site)) write('assets/' + f, s);
const fonts = fontBook(ROOT);

/* ---------- pages ---------- */
// What the form and a calculator print later is not in the page, but its characters must be in the page's fonts.
const later = (html) => { const calc = /data-calc="([^"]*)"/.exec(html); if (calc) { const w = JSON.parse(calc[1].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')); return `<b>${JSON.stringify([w.rows, w.about, w.own, w.none])}</b><p>${JSON.stringify(w)}</p>`; }
  const m = /data-enquiry='([^']*)'/.exec(html); if (!m) return ''; const d = JSON.parse(m[1].replace(/&#39;/g, "'"));
  return `<b>${d.ready}${d.sending}${d.sent}${d.failed}${d.copy}${d.gmail}${d.outlook}${d.mail}</b><p>${d.readyP}${d.sentP}${d.failedP}${d.none}${d.copied}${d.edit}${d.errName}${d.errEmail}${d.errMessage}${d.subject}${d.lName}${d.lOrg}${d.lEmail}${d.lPhone}${d.lNeed}</p>`; };
const only = process.argv[2] && process.argv[2].split(','); const listed = []; let count = 0;
const page = (L, c, p, at, route, css, js, file = 'index.html') => {
  const inner = `${header(c, L, route, p)}\n<main id="main">\n${p.body}\n</main>\n${footer(c, L, route, p)}`;
  const f = fonts.page(L.key, inner + later(inner) + (p.fonts || '')); f.css += css.map((n) => min(read(`css/${n}.css`))).join('') + min(p.css || '');
  write(at + file, `${head(c, L, route, p, { ...f, version })}\n<body class="p-${route}">\n${inner}\n${['site', ...js].map((s) => `<script src="/assets/${s}.js?v=${version}" defer></script>`).join('\n')}\n</body>\n</html>\n`);
  if (!p.noindex) listed.push({ url: p.url ? ORIGIN + p.url : abs(L.key, route), hash: createHash('sha256').update(p.title + p.description + p.body).digest('hex').slice(0, 10), alts: hreflangs(L.key, route, p) }); count++;
};
for (const L of LANGS) {
  const k = L.key; const c = words('common', k); const F = { form: words('form', k === 'zh-TW' && !form['zh-TW'] ? 'zh-Hant' : k) };
  fonts.shared(k, header(c, L, '', {}) + footer(c, L, '', {}));
  const posts = postsIn(k); const cover = (p) => coverOf(p, k);
  for (const P of pages) {
    if (only && !only.includes(P.name)) continue;
    if (!P.copy[k] && !(k === 'zh-Hans' && P.copy['zh-Hant'])) continue; if (P.file ? k !== 'zh-Hant' : !hasRoute(k, P.route)) continue;
    if (P.ready && !P.ready.includes(k)) continue;
    const p = P.render(words(P.name, k), { k, L, c, F, posts, cover });
    page(L, c, p, P.file ? '' : L.prefix + ROUTES[P.route], P.route, P.css || [], [...(p.form ? ['form'] : []), ...(P.js || [])], P.file);
  }
  if (only && !only.includes('posts')) continue;
  for (const x of posts) {
    if (x.soon) continue;
    const alternates = LANGS.filter((l) => postsIn(l.key).some((y) => y.no === x.no && !y.soon)).map((l) => ({ l, url: ORIGIN + href(l.key, 'blog') + x.slug + '/' }));
    const p = article(x, { t: words('blog', k), k, L, c, posts, art: artOf(x.no, k), alternates }); page(L, c, p, p.url.slice(1), 'blog', ['article', ...(p.body.includes('data-calc') ? ['calc'] : [])], p.js);
  }
}
// The sample website of an invented company, shown on /web-design/. Its pages are noindex and stay out of the sitemap.
if (!only || only.includes('demo')) count += buildDemo(ROOT).pages;

/* ---------- sitemap ---------- */
// lastmod is the day the words or drawings of a page last changed; src/lastmod.json remembers it between builds.
if (!only) {
  const file = join(ROOT, 'src/lastmod.json'); const was = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {}; const now = {};
  const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Hong_Kong' });
  const rows = listed.sort((x, y) => (x.url < y.url ? -1 : 1)).map(({ url, hash, alts }) => {
    now[url] = was[url] && was[url][0] === hash ? was[url] : [hash, today];
    return `<url><loc>${url}</loc>${alts.map(([h, u]) => `<xhtml:link rel="alternate" hreflang="${h}" href="${u}"/>`).join('')}<lastmod>${now[url][1]}</lastmod></url>`;
  });
  write('src/lastmod.json', JSON.stringify(now, null, 0).replace(/\],"/g, '],\n"') + '\n');
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${rows.join('\n')}\n</urlset>\n`);
}
const note = fonts.finish(!only);
console.log(`${count} pages, ${note}, ${((Date.now() - t0) / 1000).toFixed(1)} s`);
