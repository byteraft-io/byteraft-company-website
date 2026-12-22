/* Builds the sample website: ten pages and their files under <root>/demo/.
   Run it alone (node src/demo/build.mjs) or call buildDemo(root). Plain Node, no packages.
   The fonts and the lines of the drawings are ready-made. tools/fonts.mjs and tools/lines.mjs make them again.
   share/ holds the pictures for passed-on links: photographs of the two home pages at 1200 x 630. */
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import zh from './copy/zh.mjs';
import en from './copy/en.mjs';
import { document } from './parts.mjs';
import { PAGES } from './pages.mjs';
import { missing } from './fonts/fonts.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const read = (path, as) => readFileSync(join(HERE, path), as);
const hash = (b) => createHash('sha256').update(b).digest('hex').slice(0, 8);
const min = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '').replace(/;}/g, '}').trim();

/** All pages as [language, path, html]. v holds the short hashes that go behind the file names. */
export function render(v) {
  const out = [];
  for (const [l, c, o] of [['zh', zh, en], ['en', en, zh]]) for (const [name, make] of Object.entries(PAGES))
    out.push([l, `${c.base.replace(/^\/demo\//, '')}${name === 'home' ? '' : `${name}/`}index.html`, document(c, o, name, make(c), v)]);
  return out;
}

export function buildDemo(root) {
  let written = 0;
  const put = (path, data) => {
    const file = join(root, 'demo', path), b = Buffer.from(data);
    if (existsSync(file) && readFileSync(file).equals(b)) return;
    mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, b); written++;
  };
  const fonts = readdirSync(join(HERE, 'fonts')).filter((f) => f.endsWith('.woff2')).sort().map((f) => [f, read(`fonts/${f}`)]);
  const pictures = ['zh', 'en'].map((l) => [`share-${l}.png`, read(`share/${l}.png`)]);
  const js = read('form.js'), v = { fonts: hash(Buffer.concat(fonts.map((f) => f[1]))), js: hash(js), share: hash(Buffer.concat(pictures.map((p) => p[1]))) };
  const css = min(read('site.css', 'utf8') + read('pages.css', 'utf8')).replace(/(\.woff2)\?v/g, `$1?v=${v.fonts}`); v.css = hash(css);
  for (const [f, data] of [...fonts, ...pictures]) put(`assets/${f}`, data);
  put('assets/OFL.txt', read('fonts/OFL.txt')); put('assets/site.css', css); put('assets/form.js', js); put('assets/icon.svg', read('art/icon.svg'));

  const pages = render(v);
  for (const [, path, html] of pages) put(path, html);
  const lost = missing(pages);
  if (lost.length) console.warn(`demo: not in the fonts, run src/demo/tools/fonts.mjs: ${lost.join('  ')}`);
  return { pages: pages.length, written };
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const r = buildDemo(resolve(HERE, '../..')); console.log(`demo: ${r.pages} pages, ${r.written} files changed`);
}
