#!/usr/bin/env node
// Builds the site into the repository root, which GitHub Pages serves.   node src/build.mjs
// Optional tools: `uv` (cuts the web fonts) and `opencc` (makes Simplified Chinese). Without them the last results are used.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, copyFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { LANGS, ROUTES, hasRoute, href } from './config.mjs';
import { head, header, footer } from './layout.mjs';
import { newPage } from './lib/pen.mjs';
import { fontBook } from './lib/fonts.mjs';
import { toHans } from './lib/hans.mjs';
import common from './copy/common.mjs';
import form from './copy/form.mjs';

const t0 = Date.now();
const SRC = dirname(fileURLToPath(import.meta.url)); const ROOT = join(SRC, '..');
const read = (p) => readFileSync(join(SRC, p), 'utf8');
const write = (p, s) => { const f = join(ROOT, p); if (existsSync(f) && readFileSync(f, 'utf8') === s) return; mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, s); };
const pages = await Promise.all(readdirSync(join(SRC, 'pages')).filter((f) => f.endsWith('.mjs')).map(async (f) => ({ name: f.slice(0, -4), ...(await import(pathToFileURL(join(SRC, 'pages', f)))) })));

/* ---------- words ---------- */
const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
const over = (a, b) => { if (!b) return a; const o = Array.isArray(a) ? [...a] : { ...a }; for (const [k, v] of Object.entries(b)) o[k] = isObj(v) && isObj(o[k]) ? over(o[k], v) : v; return o; };
const sources = { common, form, ...Object.fromEntries(pages.map((p) => [p.name, p.copy])) };
const hans = toHans(Object.fromEntries(Object.entries(sources).filter(([, c]) => c['zh-Hant']).map(([k, c]) => [k, c['zh-Hant']])), ROOT);
const words = (name, key) => (key === 'zh-Hans' ? over(hans[name], sources[name]['zh-Hans']) : sources[name][key]);

/* ---------- shared files ---------- */
const min = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '').replace(/;}/g, '}');
const site = { 'site.css': min(read('styles.css')), 'site.js': read('site.js'), 'form.js': read('form.js') };
const version = createHash('sha256').update(Object.values(site).join('')).digest('hex').slice(0, 10);
for (const [f, s] of Object.entries(site)) write('assets/' + f, s);
const fonts = fontBook(ROOT);

/* ---------- pages ---------- */
// What the form script shows later is not in the page, but its characters must be in the page's fonts.
const later = (html) => { const m = /data-enquiry='([^']*)'/.exec(html); if (!m) return ''; const d = JSON.parse(m[1].replace(/&#39;/g, "'"));
  return `<b>${d.ready}${d.sending}${d.sent}${d.failed}${d.errName}${d.errEmail}${d.errMessage}${d.edit}</b><p>${d.readyP}${d.sentP}${d.failedP}${d.none}</p><p class="sys">${d.copy}${d.copied}${d.gmail}${d.outlook}${d.mail}${d.sending}</p>`; };
let count = 0; const only = process.argv[2] && process.argv[2].split(',');
for (const L of LANGS) {
  const k = L.key; const c = words('common', k); const F = { form: words('form', k === 'zh-TW' && !form['zh-TW'] ? 'zh-Hant' : k) };
  newPage(); fonts.shared(k, header(c, L, '', {}) + footer(c, L, '', {}));
  for (const P of pages) {
    if (only && !only.includes(P.name)) continue;
    if (!P.copy[k] && !(k === 'zh-Hans' && P.copy['zh-Hant'])) continue; if (!hasRoute(k, P.route)) continue;
    if (P.ready && !P.ready.includes(k)) continue;
    newPage(); const p = P.render(words(P.name, k), { k, L, c, F });
    const inner = `${header(c, L, P.route, p)}\n<main id="main">\n${p.body}\n</main>\n${footer(c, L, P.route, p)}`;
    const f = fonts.page(k, inner + later(inner)); f.css += (P.css || []).map((n) => min(read(`css/${n}.css`))).join('');
    const js = ['site', ...(p.form ? ['form'] : []), ...(P.js || [])];
    write(L.prefix + ROUTES[P.route] + 'index.html', `${head(c, L, P.route, p, { ...f, version })}\n<body class="${p.paper || 'white'} p-${P.route}">\n${inner}\n${js.map((s) => `<script src="/assets/${s}.js?v=${version}" defer></script>`).join('\n')}\n</body>\n</html>\n`);
    count++;
  }
}
const note = fonts.finish();
console.log(`${count} pages, ${note}, ${((Date.now() - t0) / 1000).toFixed(1)} s`);
