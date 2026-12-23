// Small helpers for writing HTML, and the reader that works out which font each character is printed in.
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const strip = (s) => String(s).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
// "|" in a heading marks where a line may break; nothing else in it can be split, so no line ends in one lost character.
// Safari does not break after Chinese punctuation when words are kept whole, so those places are marked too.
// Where Latin meets Chinese, or in English, the mark becomes an ordinary space.
const gaps = (s) => s.replace(/([\x21-\x7e])\s*\|\s*(?=\S)/g, '$1 |').replace(/([^\x00-\x7f，、；：。？！」』）])\|(?=[A-Za-z0-9])/g, '$1 |');
// A space between Chinese and a figure or an English word never breaks: "10 項" and "view 和 table" stay in one piece.
const hold = (s) => s.replace(/([\u3400-\u9fff]) (?=[\w$№])/g, '$1\u00a0').replace(/([\w%+)]) (?=[\u3400-\u9fff])/g, '$1\u00a0');
export const br = (s) => gaps(hold(String(s))).split('|').join('<wbr>').replace(/([，、；：。？！])(?=[^\s<」』）”])/g, '$1<wbr>');
/** The same for a title with marks in it: it breaks at the marks and nowhere else. */
export const marks = (s) => (String(s).includes('|') ? gaps(hold(String(s))).split('|').join('<wbr>') : br(s));
export const titled = (s) => (String(s).includes('|') ? `<span class="mk">${marks(s)}</span>` : br(s));
/** Every part between marks on a line of its own (class ln in the style sheet). A forced break that every browser keeps. */
export const lines = (s) => gaps(hold(String(s))).split('|').map((x) => `<span class="ln">${x}</span>`).join('');
/** The pieces of a heading that cannot be broken, with their width in Chinese characters. */
export const pieces = (s) => strip(br(s).replace(/<wbr>/g, '\n')).split(/[\n ]/).filter(Boolean).map((x) => [x, [...x].reduce((n, c) => n + (c.codePointAt(0) < 0x250 ? .52 : 1), 0)]);
// Short texts: every clause stays in one piece while it fits, so a line ends at a comma and never inside a word.
export const kp = (s) => String(s).split(/(?<=[，、；：。？！])(?=[^\s<」』）”])/).map((x) => `<span class="k">${x}</span>`).join('');
export const nobr = (s) => gaps(String(s)).split('|').join('');

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr', 'path', 'circle', 'rect', 'line', 'use', 'ellipse', 'polyline']);
const SKIP = new Set(['script', 'style', 'title', 'template', 'textarea', 'option', 'desc']);
// The font of an element, by tag or class. styles.css sets the same fonts for the same names: change both together.
//   d  headings, Ming 900      t  text, Ming 600      s  system rows and buttons, Hei 700
//   p  handwriting             m  code printout       n  the reader's own system font (nothing to load)
const TAG = { h1: 'd', h2: 'd', h3: 'd', h4: 'd', b: 'd', strong: 'd', summary: 'd', button: 't', input: 'n', select: 'n', code: 'n', pre: 'n', kbd: 'n' };
const CLS = { d: 'd', t: 't', ttl: 'd', lab: 'd', lbl: 'd', v: 'd', amt: 'd', sys: 's', pen: 'p', mono: 'm', n: 'n' };
const INSIDE_SYS = { small: 'n' }; // in a system row only the main words are in Hei; b stays Hei
const INSIDE_N = { b: 'n', strong: 'n' };

export function fontText(html) {
  const out = { d: new Set(), t: new Set(), s: new Set(), p: new Set(), m: new Set(), alts: {} };
  const stack = [{ tag: 'body', role: 't', skip: false }];
  const re = /<!--[\s\S]*?-->|<\/([a-z0-9-]+)\s*>|<([a-z][a-z0-9-]*)((?:\s+[^\s=>/]+(?:=(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>|([^<]+)/gi;
  for (let m; (m = re.exec(html));) {
    if (m[1]) { const tag = m[1].toLowerCase(); for (let i = stack.length - 1; i > 0; i--) if (stack[i].tag === tag) { stack.length = i; break; } continue; }
    const top = stack[stack.length - 1];
    if (m[2]) {
      const tag = m[2].toLowerCase(); if (VOID.has(tag) || m[4]) continue;
      const cls = (/\sclass="([^"]*)"/.exec(m[3] || '') || [])[1]; const names = cls ? cls.split(/\s+/) : [];
      let role = top.role;
      if (role === 's' && INSIDE_SYS[tag]) role = INSIDE_SYS[tag]; else if (role === 's' && (TAG[tag] === 'd' || tag === 'button')) role = 's';
      else if (role === 'n' && INSIDE_N[tag]) role = 'n'; else if (role === 'p') role = 'p'; else if (TAG[tag]) role = TAG[tag];
      for (const n of names) if (CLS[n]) role = CLS[n];
      const v = names.find((n) => /^v[1-5]$/.test(n));
      stack.push({ tag, role, skip: top.skip || SKIP.has(tag), alt: v ? +v[1] : 0 });
    } else if (m[5] && !top.skip && out[top.role]) {
      for (const c of m[5].replace(/&nbsp;/g, '\u00a0').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))) {
        if (/\s/.test(c) && c !== '\u3000') continue;
        out[top.role].add(c); if (top.role === 'p' && top.alt) out.alts[c] = Math.max(out.alts[c] || 0, top.alt);
      }
    }
  }
  return out;
}
