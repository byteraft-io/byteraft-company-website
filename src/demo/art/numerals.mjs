/* The company's own numerals: every figure is one or two strokes with round ends, 700 units high. */
import { readFileSync } from 'node:fs';
const N = JSON.parse(readFileSync(new URL('./numerals.json', import.meta.url), 'utf8'));
export const H = N.height;
/** Lays out figures in a row. Returns the strokes with their x, and the width of the whole. */
export function row(text, gap = 20) {
  let x = 0; const out = [];
  for (const c of text) {
    if (c === ' ') { x += 150; continue; }
    const g = N.glyphs[c]; const lead = g.x || 0;
    out.push({ c, d: g.d, stroke: g.s, x: x + g.s / 2 + lead }); x += g.w + g.s + gap;
  }
  return { strokes: out, width: x - gap };
}
/** The same row scaled and placed: left edge, right edge and the line it stands on. */
export function place(text, left, right, ground, gap) {
  const r = row(text, gap); const s = (right - left) / r.width;
  return { height: H * s, scale: s, strokes: r.strokes.map((g) => ({ c: g.c, d: g.d, stroke: g.stroke, s, at: [left + g.x * s, ground - H * s + 75 * s] })) };
}
const n = (v) => +v.toFixed(3);
export const drawStrokes = (strokes) => strokes.map((g) => `<path d="${g.d}" stroke-width="${g.stroke}" transform="translate(${n(g.at[0])} ${n(g.at[1])}) scale(${n(g.s)})"/>`).join('');
