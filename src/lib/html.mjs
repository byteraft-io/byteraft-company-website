// Small helpers for writing HTML, and the reader that works out which font each character is printed in.
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const strip = (s) => String(s).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
// "|" in a heading marks where a line may break. Every phrase between two marks is an inline block (class s), so a line breaks
// between phrases first and inside one only when it is too long: the same in Chrome, Safari and Firefox.
// Where Latin meets Chinese, or in English, the mark becomes an ordinary space.
const gaps = (s) => (/[\u3400-\u9fff]/.test(s) ? s.replace(/([\w%+)])\s*\|\s*(?=\S)/g, '$1 |').replace(/([^\x00-\x7f，、；：。？！」』）])\|(?=[A-Za-z0-9])/g, '$1 |') : s.replace(/\s*\|\s*/g, ' |'));
// A space between Chinese and a figure or an English word never breaks: "10 項" and "view 和 table" stay in one piece.
const hold = (s) => s.replace(/([\u3400-\u9fff]) (?=[\w$])/g, '$1\u00a0').replace(/([\w%+)]) (?=[\u3400-\u9fff])/g, '$1\u00a0');
export const br = (s) => { const t = gaps(hold(String(s))).split('|'); return t.length < 2 ? t[0] : t.map((x) => `<span class="s">${x.trimEnd()}</span>${/\s$/.test(x) ? ' ' : ''}`).join(''); };
/** The same text in one piece, without the marks. */
export const nobr = (s) => gaps(String(s)).split('|').join('');
/** The phrases of a heading with their width in Chinese characters, to find one that is too long for a phone. */
export const pieces = (s) => strip(gaps(hold(String(s)))).split(/[| ]/).filter(Boolean).map((x) => [x, [...x].reduce((n, c) => n + (c.codePointAt(0) < 0x250 ? .56 : 1), 0)]);

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr', 'path', 'circle', 'rect', 'line', 'use', 'ellipse', 'polyline']);
const SKIP = new Set(['script', 'style', 'title', 'template', 'textarea', 'option', 'desc']);
// The font of an element, by tag or class. styles.css sets the same fonts for the same names: change both together.
//   b  semibold: headings, buttons, links that stand alone      r  regular: everything else
//   n  the reader's own system font (nothing to load)
const TAG = { h1: 'b', h2: 'b', h3: 'b', h4: 'b', b: 'b', strong: 'b', summary: 'b', button: 'b', th: 'b', input: 'n', select: 'n', textarea: 'n', code: 'n', pre: 'n', kbd: 'n' };
const CLS = { b: 'b', r: 'r', n: 'n', btn: 'b', tl: 'b', wm: 'b', am: 'b', bd: 'b' };

export function fontText(html) {
  const out = { b: new Set(), r: new Set() }; const stack = [{ tag: 'body', role: 'r', skip: false }];
  const re = /<!--[\s\S]*?-->|<\/([a-z0-9-]+)\s*>|<([a-z][a-z0-9-]*)((?:\s+[^\s=>/]+(?:=(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>|([^<]+)/gi;
  for (let m; (m = re.exec(html));) {
    if (m[1]) { const tag = m[1].toLowerCase(); for (let i = stack.length - 1; i > 0; i--) if (stack[i].tag === tag) { stack.length = i; break; } continue; }
    const top = stack[stack.length - 1];
    if (m[2]) {
      const tag = m[2].toLowerCase(); if (VOID.has(tag) || m[4]) continue;
      const cls = (/\sclass="([^"]*)"/.exec(m[3] || '') || [])[1]; let role = TAG[tag] || top.role;
      for (const n of cls ? cls.split(/\s+/) : []) if (CLS[n]) role = CLS[n];
      stack.push({ tag, role, skip: top.skip || SKIP.has(tag) });
    } else if (m[5] && !top.skip && out[top.role]) {
      for (const c of m[5].replace(/&nbsp;/g, '\u00a0').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))) if (!/\s/.test(c) || c === '\u3000') out[top.role].add(c);
    }
  }
  return out;
}
