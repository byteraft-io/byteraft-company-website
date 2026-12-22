// Reads one article file: front matter, text, sources. Then turns it into page parts: links in the page's language,
// tables in their own scrolling frame, a contents list, drawings in place of {{fig:name}} and {{calc}}.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROUTES, hasRoute, href } from '../config.mjs';
import { br, strip } from './html.mjs';

/** Printed quotation marks for the straight ones in English text; tags and code stay as they are. */
const quotes = (html) => { let code = 0; return html.split(/(<[^>]+>)/).map((s) => { if (s[0] === '<') { if (/^<(pre|code)\b/.test(s)) code++; if (/^<\/(pre|code)>/.test(s)) code--; return s; }
  return code ? s : s.replace(/(\w|[.,;:!?)])'/g, '$1’').replace(/'/g, '‘').replace(/(^|[\s(\[])"/g, '$1“').replace(/"/g, '”'); }).join(''); };

export function readPost(dir, no, key) {
  const f = join(dir, String(no).padStart(2, '0'), key + '.html'); if (!existsSync(f)) return null;
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(readFileSync(f, 'utf8')); if (!m) throw new Error(f + ': no front matter');
  const meta = Object.fromEntries(m[1].split('\n').filter((l) => l.includes(':')).map((l) => [l.slice(0, l.indexOf(':')).trim(), l.slice(l.indexOf(':') + 1).trim()]));
  const [body, sources = ''] = m[2].split('<!-- sources -->');
  if (key === 'en') for (const n of ['title', 'seo', 'description', 'short']) if (meta[n]) meta[n] = quotes(meta[n]);
  return { ...meta, body: key === 'en' ? quotes(body.trim()) : body.trim(), sources: key === 'en' ? quotes(sources.trim()) : sources.trim() };
}
const byPath = Object.fromEntries(Object.entries(ROUTES).map(([r, p]) => ['/' + p, r]));
/** /order-management-system/#demo -> the same page in this language. */
export const localLinks = (html, key) => html.replace(/href="(?:\/en|\/zh-hans)?(\/[^"#]*)(#[^"]*)?"/g, (all, path, hash = '') => { const r = byPath[path]; if (!r) { if (path.startsWith('/blog/')) return `href="${href(key, 'blog')}${path.slice(6)}${hash}"`; throw new Error('article links to an unknown page: ' + path); } return hasRoute(key, r) ? `href="${href(key, r)}${hash}"` : all; });

export function postParts(p, key, art, label) {
  let body = localLinks(p.body, key).replace(/<a href="(https?:)/g, '<a class="tx" rel="noopener" href="$1').replace(/<a href="\//g, '<a class="tx" href="/');
  const toc = [...body.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)].map((m) => [m[1], strip(m[2])]);
  body = body.replace(/<(h[23])([^>]*)>([\s\S]*?)<\/\1>/g, (_, h, at, s) => `<${h}${at}>${br(s)}</${h}>`);
  // a table wider than a phone scrolls inside its own frame; the frame can be reached with the keyboard
  let n = 0; body = body.replace(/<table>([\s\S]*?)<\/table>/g, (_, s) => { const cols = (/<tr>([\s\S]*?)<\/tr>/.exec(s)[1].match(/<t[hd]\b/g) || []).length; n++;
    const cap = strip((/<th[^>]*>([\s\S]*?)<\/th>/.exec(s) || [])[1] || ''); return `<div class="tw c${cols}" tabindex="0" role="region" aria-label="${label.table} ${n}${cap ? `：${cap}` : ''}"><table>${s}</table></div>`; });
  body = body.replace(/<pre>([\s\S]*?)<\/pre>/g, (_, s) => `<div class="print"><pre tabindex="0" role="region" aria-label="${label.code}">${s}</pre></div>`);
  body = body.replace(/\{\{fig:([\w-]+)\}\}/g, (_, name) => { const f = art && art.fig(name); if (!f) throw new Error(`article ${p.no}: no drawing "${name}"`); return f; });
  body = body.replace(/\{\{calc\}\}/g, () => { const f = art && art.calc(); if (!f) throw new Error(`article ${p.no}: no calculator`); return f; });
  return { body, toc, sources: p.sources.replace(/<a href=/g, '<a class="tx" rel="noopener" href=') };
}
