/* Which characters each font file must hold. Class r9 and headings are the heavy cut, r7 the bold one, num the numerals.
   Text for screen readers only (sr) is never drawn. */
import { readFileSync, existsSync } from 'node:fs';
const HAVE = new URL('./have.json', import.meta.url);
const VOID = /^(area|br|col|hr|img|input|link|meta|source|wbr|path)$/;
const cutOf = (tag, cls, now) => (cls.includes('sr') ? '' : cls.includes('num') ? 'num' : cls.includes('r9') ? '900' : cls.includes('r7') ? '700' : cls.includes('opt') ? '' : /^h[123]$/.test(tag) ? '900' : now);

export function wanted(pages) {
  const need = {};
  const add = (key, s) => { const set = need[key] ??= new Set(); for (const ch of s) if (ch.trim()) set.add(ch); };
  for (const [lang, , html] of pages) {
    const stack = ['']; const body = html.slice(html.indexOf('<body')).replace(/<script[\s\S]*?<\/script>/g, '');
    for (const m of body.matchAll(/<(\/?)([a-z][a-z0-9]*)([^>]*?)(\/?)>|([^<]+)/g)) {
      const [, close, tag, attrs, self, text] = m;
      if (text) { const cut = stack.at(-1); if (cut) add(cut === 'num' ? 'num' : `${lang}-${cut}`, text.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')); }
      else if (close) { if (stack.length > 1) stack.pop(); }
      else if (!self && !VOID.test(tag)) stack.push(cutOf(tag, (/class="([^"]*)"/.exec(attrs)?.[1] || '').split(' '), stack.at(-1)));
    }
  }
  return Object.fromEntries(Object.entries(need).map(([k, s]) => [k, [...s].sort().join('')]));
}
export function missing(pages) {
  const have = existsSync(HAVE) ? JSON.parse(readFileSync(HAVE, 'utf8')) : {}; const out = [];
  for (const [k, s] of Object.entries(wanted(pages))) { const lost = [...s].filter((ch) => !(have[k] || '').includes(ch)); if (lost.length) out.push(`${k}: ${lost.join('')}`); }
  return out;
}
