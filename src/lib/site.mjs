// Loads everything the site is made of: the page modules, the articles with their drawings, and the words in each language.
// Used by build.mjs (pages) and make-images.mjs (share pictures).
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import common from '../copy/common.mjs';
import form from '../copy/form.mjs';
import blog from '../copy/blog.mjs';
import { POSTS } from '../posts/index.mjs';
import { readPost } from './post.mjs';
import { toHans } from './hans.mjs';
import { blank } from '../art/kit.mjs';

export const SRC = dirname(dirname(fileURLToPath(import.meta.url))); export const ROOT = dirname(SRC);
export const read = (f) => readFileSync(join(SRC, f), 'utf8');
const nn = (no) => String(no).padStart(2, '0');

export const pages = [];
for (const f of readdirSync(join(SRC, 'pages')).sort()) if (f.endsWith('.mjs')) pages.push({ name: f.slice(0, -4), ...(await import(pathToFileURL(join(SRC, 'pages', f)))) });

// Articles are written by hand in Traditional Chinese and in English, one file each. art.mjs holds the cover, the drawings
// and their words. BLOG_PREVIEW=<json of titles> also lists articles that are still to be written.
const DIR = join(SRC, 'posts'); const written = { 'zh-Hant': {}, en: {} }; const arts = {}; const artWords = { 'zh-Hant': {}, en: {}, 'zh-Hans': {} };
for (const p of POSTS) {
  for (const k of ['zh-Hant', 'en']) { const x = readPost(DIR, p.no, k); if (x) written[k][p.no] = x; }
  const f = join(DIR, nn(p.no), 'art.mjs'); if (!existsSync(f)) continue;
  arts[p.no] = await import(pathToFileURL(f)); for (const k of Object.keys(artWords)) if (arts[p.no].words[k]) artWords[k][p.no] = arts[p.no].words[k];
}
const soon = process.env.BLOG_PREVIEW ? JSON.parse(readFileSync(process.env.BLOG_PREVIEW, 'utf8')) : {};

const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
const over = (a, b) => { if (!b) return a; const o = Array.isArray(a) ? [...a] : { ...a }; for (const [k, v] of Object.entries(b)) o[k] = isObj(v) && (isObj(o[k]) || Array.isArray(o[k])) ? over(o[k], v) : v; return o; };
const sources = { common, form, blog, posts: written, art: artWords, ...Object.fromEntries(pages.map((p) => [p.name, p.copy])) };
const hans = toHans(Object.fromEntries(Object.entries(sources).filter(([, c]) => c['zh-Hant']).map(([k, c]) => [k, c['zh-Hant']])), ROOT);
/** The words of one part of the site in one language. Simplified is made from the Hong Kong text; a 'zh-Hans' block corrects it. */
export const words = (name, key) => (key === 'zh-Hans' ? over(hans[name], sources[name]['zh-Hans']) : sources[name][key]);

const cache = {};
export const postsIn = (k) => (cache[k] ||= (() => { const w = k === 'zh-TW' ? {} : words('posts', k) || {}; return POSTS.filter((p) => w[p.no] || (soon[p.no] && k === 'zh-Hant')).map((p) => (w[p.no] ? { ...p, ...w[p.no] } : { ...p, ...soon[p.no], soon: true })); })());
/** The drawings of one article in one language. */
export const artOf = (no, k) => { const a = arts[no]; const t = a && (words('art', k) || {})[no]; if (!t) return null; return { cover: () => a.cover(t.cover, k), fig: (name) => a.figs && a.figs[name] && a.figs[name](t.figs[name], k), calc: () => a.calc && a.calc(t.calc, k), css: a.css || '', js: a.js || [] }; };
export const coverOf = (no, k) => { const a = artOf(no, k); return a ? a.cover() : blank; };
