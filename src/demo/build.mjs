/* Builds the sample website: ten pages and their files under <root>/demo/.
   Run it alone (node src/demo/build.mjs) or call buildDemo(root). Plain Node, no packages.
   The fonts and the lines of the drawings are ready-made; see README.md for the two tools that make them. */
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import zh from './copy/zh.mjs';
import en from './copy/en.mjs';
import { document } from './parts.mjs';
import { PAGES } from './pages.mjs';
import { missing, wanted } from './fonts/fonts.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const hash = (b) => createHash('sha256').update(b).digest('hex').slice(0, 8);
const min = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '').replace(/;}/g, '}').trim();

export function buildDemo(root) {
  const out = join(root, 'demo'); let written = 0;
  const put = (path, data) => { const f = join(out, path); const b = Buffer.from(data); if (existsSync(f) && readFileSync(f).equals(b)) return; mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, b); written++; };

  const fonts = readdirSync(join(HERE, 'fonts')).filter((f) => f.endsWith('.woff2')).sort(); const files = fonts.map((f) => readFileSync(join(HERE, 'fonts', f)));
  const v = { fonts: hash(Buffer.concat(files)), js: hash(readFileSync(join(HERE, 'form.js'))) };
  const css = min(readFileSync(join(HERE, 'site.css'), 'utf8')).replace(/(\.woff2)\?v/g, `$1?v=${v.fonts}`); v.css = hash(css);
  fonts.forEach((f, i) => put(`assets/${f}`, files[i]));
  put('assets/OFL.txt', readFileSync(join(HERE, 'fonts/OFL.txt'))); put('assets/site.css', css); put('assets/form.js', readFileSync(join(HERE, 'form.js'))); put('assets/icon.svg', readFileSync(join(HERE, 'art/icon.svg')));

  const pages = [];
  for (const [c, o] of [[zh, en], [en, zh]]) for (const [name, make] of Object.entries(PAGES)) {
    const html = document(c, o, name, make(c, o), v);
    put(`${c.base.replace(/^\/demo\//, '')}${name === 'home' ? '' : `${name}/`}index.html`, html); pages.push([c === zh ? 'zh' : 'en', html]);
  }
  const lost = missing(pages); if (lost.length) console.warn(`demo: not in the fonts, run src/demo/tools/fonts.sh: ${lost.join('  ')}`);
  return { pages: pages.length, written, wanted: wanted(pages) };
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const r = buildDemo(resolve(HERE, '../..')); console.log(`demo: ${r.pages} pages, ${r.written} files changed`);
}
