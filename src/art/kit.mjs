// The kit the article covers are drawn with. A cover is a form about its article's subject, 1200 x 630. The same drawing is
// the picture at the top of the article, the small picture in lists and, as a PNG, the picture people see when they share it.
// On a phone it is 390 px wide, so nothing in it is smaller than 40 units.
import { penSvg } from '../lib/pen.mjs';

export const pen = penSvg;
export const END = { 'text-anchor': 'end' }; export const MID = { 'text-anchor': 'middle' };
const attr = (o = {}) => Object.entries(o).map(([k, v]) => ` ${k}="${v}"`).join('');
/** Printed words: D heavy, T normal. o: any SVG attribute, for example END or { 'letter-spacing': 10 }. */
export const D = (x, y, size, s, o) => `<text class="d" x="${x}" y="${y}" font-size="${size}"${attr(o)}>${s}</text>`;
export const T = (x, y, size, s, o) => `<text x="${x}" y="${y}" font-size="${size}"${attr(o)}>${s}</text>`;
export const M = (x, y, size, s, o) => `<text class="mono" x="${x}" y="${y}" font-size="${size}"${attr(o)}>${s}</text>`;
export const N = (x, y, size, s, o) => `<text class="d" x="${x}" y="${y}" font-size="${size}" style="fill:var(--red);font-weight:700"${attr(o)}>${s}</text>`;
export const thin = (d) => `<path class="l" style="stroke-width:2.6" d="${d}"/>`;
export const thick = (d) => `<path class="L" style="stroke-width:7" d="${d}"/>`;
export const red = (d, w = 9) => `<path class="rl" style="stroke-width:${w}" d="${d}"/>`;
export const blue = (d, w = 8) => `<path class="bl" style="stroke-width:${w}" d="${d}"/>`;
export const fill = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
/** A ring drawn with the red pen: it overshoots its own start, as by hand. */
export const ring = (x, y, w, h, s = 9) => { const a = w / 2, b = h / 2, X = x + a, Y = y + b; const f = (n) => +n.toFixed(1);
  return red(`M${f(X + a * .72)} ${f(Y - b * .86)}C${f(X + a * .1)} ${f(Y - b * 1.2)} ${f(X - a * .98)} ${f(Y - b * 1.02)} ${f(X - a)} ${f(Y + b * .06)}C${f(X - a * 1.02)} ${f(Y + b * 1.12)} ${f(X + a * .98)} ${f(Y + b * 1.14)} ${f(X + a)} ${f(Y - b * .04)}C${f(X + a * 1.01)} ${f(Y - b * .82)} ${f(X + a * .3)} ${f(Y - b * .98)} ${f(X - a * .2)} ${f(Y - b * .96)}`, s); };
/** A stroke through a handwritten word, from x to x+w at height y. */
export const strike = (x, y, w, c = blue, s = 8) => c(`M${x} ${y + 6}C${x + w * .3} ${y - 8} ${x + w * .62} ${y + 9} ${x + w} ${y - 5}`, s);
export const underline = (x, y, w, s = 8) => red(`M${x} ${y}C${x + w * .3} ${y - 7} ${x + w * .7} ${y + 5} ${x + w} ${y - 4}`, s);
const PAPER = { white: '#fff', pink: '#ffb0c2', yellow: '#ffe873' };
export const sheet = (paper, inner, says) => `<svg class="cov" viewBox="0 0 1200 630" ${says ? `role="img" aria-label="${says}"` : 'aria-hidden="true"'}>${fill(0, 0, 1200, 630, PAPER[paper])}${inner}</svg>`;
export const blank = sheet('white', '');
