// Reads one article file: front matter, text, sources. Then turns it into page parts: links in the page's language,
// tables in their own scrolling frame, a contents list, drawings in place of {{fig:name}} and {{calc}}.
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROUTES, hasRoute, href } from '../config.mjs';
import { br, strip } from './html.mjs';

const ROOT = dirname(dirname(dirname(fileURLToPath(import.meta.url)))); // site.mjs reads this file, so it cannot be asked

/** Printed quotation marks for the straight ones in English text; tags and code stay as they are. */
const quotes = (html) => { let code = 0; return html.split(/(<[^>]+>)/).map((s) => { if (s[0] === '<') { if (/^<(pre|code)\b/.test(s)) code++; if (/^<\/(pre|code)>/.test(s)) code--; return s; }
  return code ? s : s.replace(/'(?=(?:s|re|ll|ve|t|d|m)\b)/g, '’').replace(/(\w|[.,;:!?)])'/g, '$1’').replace(/'/g, '‘').replace(/(^|[\s(\[])"/g, '$1“').replace(/"/g, '”'); }).join(''); };

export function readPost(dir, no, key) {
  const f = join(dir, String(no).padStart(2, '0'), key + '.html'); if (!existsSync(f)) return null;
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(readFileSync(f, 'utf8')); if (!m) throw new Error(f + ': no front matter');
  const meta = Object.fromEntries(m[1].split('\n').filter((l) => l.includes(':')).map((l) => [l.slice(0, l.indexOf(':')).trim(), l.slice(l.indexOf(':') + 1).trim()]));
  const [body, sources = ''] = m[2].split('<!-- sources -->');
  if (key === 'en') for (const n of ['title', 'seo', 'description', 'short', 'ask', 'askp']) if (meta[n]) meta[n] = quotes(meta[n]);
  return { ...meta, body: key === 'en' ? quotes(body.trim()) : body.trim(), sources: key === 'en' ? quotes(sources.trim()) : sources.trim() };
}
const byPath = Object.fromEntries(Object.entries(ROUTES).map(([r, p]) => ['/' + p, r]));
/** /order-management-system/#demo -> the same page in this language. */
export const localLinks = (html, key) => html.replace(/href="(?:\/en|\/zh-hans)?(\/[^"#]*)(#[^"]*)?"/g, (all, path, hash = '') => { const r = byPath[path]; if (path.startsWith('/files/')) { if (!existsSync(join(ROOT, path))) throw new Error('article offers a file that is not there: ' + path); return `href="${path}" download`; } if (!r) { if (path.startsWith('/blog/')) return `href="${href(key, 'blog')}${path.slice(6)}${hash}"`; throw new Error('article links to an unknown page: ' + path); } return hasRoute(key, r) ? `href="${href(key, r)}${hash}"` : all; });

export function postParts(p, key, art, label) {
  let body = localLinks(p.body, key).replace(/<a href="(https?:)/g, '<a class="tx" rel="noopener" href="$1').replace(/<a href="\//g, '<a class="tx" href="/');
  const toc = [...body.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)].map((m) => [m[1], br(strip(m[2]))]);
  body = body.replace(/<(h[23])([^>]*)>([\s\S]*?)<\/\1>/g, (_, h, at, s) => `<${h}${at}>${br(s)}</${h}>`);
  // A table made of words becomes stacked rows on a phone: the first cell is the title, the others follow with their column
  // heading as the label. A table of short figures stays a table. With four columns it is too wide for a phone, so there the
  // row's name gets its own line and the figures stand in straight columns below it (article.css); the roles keep it a table
  // for a screen reader. A wider one scrolls inside its own frame, and the frame can be reached with the keyboard.
  const wide = (s) => [...strip(s)].reduce((a, c) => a + (c.codePointAt(0) < 0x250 ? .52 : 1), 0);
  // "about HK$900" stays on one line on a wide screen (article.css, .nw).
  const amounts = (s) => s.replace(/<td>([\s\S]*?)<\/td>/g, (x, c) => `<td>${c.replace(/(約|约|about) (?:HK|US|A)\$[\d,.]*\d/g, '<span class="nw">$&</span>')}</td>`);
  let n = 0; body = body.replace(/<table>([\s\S]*?)<\/table>/g, (_, bare) => { n++; const raw = amounts(bare).replace(/<thead>[\s\S]*?<\/thead>/, (h) => h.replace(/<th>/g, '<th scope="col">')); const s = raw.replace(/(<th\b[^>]*>)((?:[^<]|<wbr>)*\|(?:[^<]|<wbr>)*)(<\/th>)/g, (x, a, t, z) => a + br(t) + z);
    const heads = [.../<tr>([\s\S]*?)<\/tr>/.exec(s)[1].matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/g)].map((m) => strip(m[1]).trim());
    const cells = [...s.slice(s.indexOf('<tbody')).matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/g)].map((m) => wide(m[1]));
    if (heads.length > 2 && cells.filter((w) => w > 11).length * 4 >= cells.length) {
      const rows = s.replace(/<tr>([\s\S]*?)<\/tr>/g, (tr, r) => { let i = -1; return tr.includes('<td') ? `<tr>${r.replace(/<t([hd])\b/g, (x, h) => { i++; return h === 'd' ? `<td data-h="${heads[i].replace(/"/g, '&quot;')}"` : x; }).replace(/(<td\b[^>]*>)([\s\S]*?)(<\/td>)/g, '$1<span>$2</span>$3')}</tr>` : tr; });
      // Labels stand beside their text when the longest of them is short (up to about six characters), above it otherwise.
      const em = (t) => [...t].reduce((w, c) => w + (/[ ,.’'?!iljt]/.test(c) ? .34 : c.codePointAt(0) > 0x24f || /[MW]/.test(c) ? 1 : /[A-Z]/.test(c) ? .72 : /[mw]/.test(c) ? .86 : .6), 0);
      const lab = Math.max(...heads.slice(1).map(em)), side = lab <= 7.1;
      return `<div class="tw words c${heads.length}${side ? ' side' : ''}"${side ? ` style="--lab:${(lab + .25).toFixed(1)}em"` : ''}><table>${rows}</table></div>`; }
    return `<div class="tw c${heads.length}" tabindex="0" role="region" aria-label="${label.table} ${n}${heads[0] ? `：${heads[0]}` : ''}"><table role="table">${s.replace(/<(thead|tbody)>/g, '<$1 role="rowgroup">').replace(/<tr>/g, '<tr role="row">').replace(/<th scope="(col|row)"/g, '<th role="$1umnheader" scope="$1"').replace(/role="rowumnheader"/g, 'role="rowheader"').replace(/<td\b/g, '<td role="cell"')}</table></div>`; });
  body = body.replace(/<pre>([\s\S]*?)<\/pre>/g, (_, s) => `<div class="print"><pre tabindex="0" role="region" aria-label="${label.code}">${s}</pre></div>`);
  body = body.replace(/\{\{fig:([\w-]+)\}\}/g, (_, name) => { const f = art && art.fig(name); if (!f) throw new Error(`article ${p.no}: no drawing "${name}"`); return f; });
  // a drawing before the first section heading: its own heading follows the page's title directly, so readers of the outline must hear level 2
  { const i = body.search(/<h2\b/), n = i < 0 ? body.length : i; body = body.slice(0, n).replace(/<h3(?=[ >])/g, '<h3 aria-level="2"') + body.slice(n); }
  body = body.replace(/\{\{calc\}\}/g, () => { const f = art && art.calc(); if (!f) throw new Error(`article ${p.no}: no calculator`); return f; });
  return { body, toc, sources: p.sources.replace(/<a href=/g, '<a class="tx" rel="noopener" href=') };
}
