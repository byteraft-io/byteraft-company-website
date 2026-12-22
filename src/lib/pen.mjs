// Ballpoint handwriting. Every character is a real one in the handwriting font, moved, turned and sized a little.
// The amount comes from the words themselves, so a word is always written the same way. A character that comes back on
// the same page is drawn again (see fonts/subset.py), as it would be by hand. All of it is done here, in the build.
let seen = new Map();
export const newPage = () => { seen = new Map(); };
const dice = (text) => { let s = 7; for (const c of text) s = (s * 31 + c.codePointAt(0)) % 2147483647; const r = () => (s = (s * 16807) % 2147483647) / 2147483647 - .5; r(); return r; };
const drawing = (c, copy) => { if (copy !== undefined) return copy; const n = seen.get(c) || 0; seen.set(c, n + 1); return n % 6; };
const safe = (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c] || c);

/** Handwriting in HTML. cls 'r' is the red correcting pen. `copy` fixes the drawing, for carbon copies of one line. */
export function pen(text, { cls = '', tag = 'span', copy } = {}) {
  const r = dice(text);
  const out = [...String(text)].map((c) => {
    if (c === ' ') return '<i>&nbsp;</i>';
    const v = drawing(c, copy);
    return `<i class="w${Math.floor((r() + .5) * 12)}${v ? ' v' + v : ''}">${safe(c)}</i>`;
  }).join('');
  return `<${tag} class="pen${cls ? ' ' + cls : ''}">${out}</${tag}>`;
}
/** The same for a drawing (SVG): x, y and size are in the drawing's own units. */
export function penSvg(x, y, size, text, { cls = '', end = false, copy, w = 0 } = {}) {
  const chars = [...String(text)]; const r = dice(text);
  const turn = chars.map(() => (r() * 5).toFixed(1)); let was = 0;
  const dy = chars.map(() => { const at = r() * .07 * size; const d = (at - was).toFixed(1); was = at; return d; });
  const body = chars.map((c) => { const v = c === ' ' ? 0 : drawing(c, copy); return v ? `<tspan class="v${v}">${safe(c)}</tspan>` : safe(c); }).join('');
  return `<text class="pen${cls ? ' ' + cls : ''}" x="${x}" y="${y}" font-size="${size}" rotate="${turn.join(' ')}" dy="${dy.join(' ')}"${end ? ' text-anchor="end"' : ''}${w ? ` textLength="${w}"` : ''}>${body}</text>`;
}
/** A pen tick. Drawn in one stroke; .tick is animated by the stylesheet when its box is pointed at. */
export const tick = (cls = '') => `<svg class="tick${cls ? ' ' + cls : ''}" viewBox="0 0 48 48" aria-hidden="true"><path pathLength="1" d="M7 25C11 28 15 33 18 40C23 26 31 14 44 5"/></svg>`;
