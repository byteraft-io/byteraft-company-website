/* Drawings inside the pages. Colours by class: i ice, h hot, k ink, w white; with an l after it, a line of that colour. */
import { box, disc, n } from './objects.mjs';
import { figure } from './numerals.mjs';

const range = (k, f) => [...Array(k)].map((_, i) => f(i));
const line = (c, w, d, more = '') => `<path class="${c}" stroke-width="${w}" d="${d}"${more}/>`;
const fill = (c, d) => `<path class="${c}" d="${d}"/>`;
const word = (t, x, y, size, c = 'r9', anchor = '') => `<text class="${c}" x="${n(x)}" y="${n(y)}" font-size="${size}"${anchor ? ` text-anchor="${anchor}"` : ''}>${t}</text>`;
const svg = (cls, w, h, body, alt) => `<svg class="${cls}" viewBox="0 0 ${n(w)} ${n(h)}" ${alt ? `role="img" aria-label="${alt}"` : 'aria-hidden="true"'} focusable="false">${body}</svg>`;
const seeded = (s) => () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
const badge = (k, x, y, r = 19) => { const f = figure(String(k), 0, 0, r * 1.02); return `${fill('k', disc(x, y, r))}${figure(String(k), x - f.w / 2, y + r * .51, r * 1.02, 'wl').svg}`; };
const pipe = (d, w = 22) => line('kl', w, d) + line('w-l', +(w * .36).toFixed(1), d);
const drop = (x, y, r) => `M${n(x)} ${n(y - r * 1.9)}C${n(x + r * .5)} ${n(y - r)} ${n(x + r)} ${n(y - r * .5)} ${n(x + r)} ${n(y + r * .1)}A${r} ${r} 0 0 1 ${n(x - r)} ${n(y + r * .1)}C${n(x - r)} ${n(y - r * .5)} ${n(x - r * .5)} ${n(y - r)} ${n(x)} ${n(y - r * 1.9)}Z`;

/* ---------- a wall unit from the side ---------- */
const machine = () => {
  const fan = { x: 262, y: 262, r: 86 };
  const blades = range(22, (i) => { const a = i / 22 * 2 * Math.PI, b = a + .36; const p = (r, t) => `${n(fan.x + r * Math.cos(t))} ${n(fan.y + r * Math.sin(t))}`; return `M${p(60, a)}Q${p(76, a + .08)} ${p(fan.r - 2, b)}`; }).join('');
  // a slab of the coil: from one end to the other, with fins across it and two rows of pipe
  const slab = (x1, y1, x2, y2, t) => { const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, k = Math.round(L / 9); let fins = '', pipes = '';
    for (let i = 1; i < k; i++) { const c = i / k * L; fins += `M${n(x1 + ux * c - uy * t / 2)} ${n(y1 + uy * c + ux * t / 2)}L${n(x1 + ux * c + uy * t / 2)} ${n(y1 + uy * c - ux * t / 2)}`; }
    const m = Math.floor(L / 34); for (let i = 0; i < m; i++) for (const side of [-1, 1]) { const c = (i + .5 + side * .22) / m * L; pipes += disc(x1 + ux * c - uy * t * .24 * side, y1 + uy * c + ux * t * .24 * side, 6.5); }
    return line('i-l', t, `M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}`) + line('kl', 2.4, fins) + fill('h', pipes); };
  return `<path class="w" d="M478 0H158C82 0 34 34 26 104L12 306C10 346 22 372 46 392L128 446H478z"/>`
    + slab(262, 78, 118, 206, 50) + slab(262, 78, 420, 214, 50) + slab(106, 222, 92, 330, 50)
    + line('kl', 9, 'M452 34H172C108 34 70 60 62 116L46 330', ' stroke-dasharray="1 15"') // filter
    + line('kl', 9, 'M50 350V372H134V350') + line('kl', 9, 'M396 252V274H458V252') // trays
    + fill('i', disc(fan.x, fan.y, fan.r)) + line('kl', 7, blades) + line('kl', 7, `M${fan.x - 14} ${fan.y}h28M${fan.x} ${fan.y - 14}v28`)
    + line('kl', 9, 'M372 240C392 352 300 410 150 452') + line('kl', 9, 'M160 344C150 372 112 396 70 408') // the way out
    + line('kl', 13, 'M78 424L104 448M104 408L130 432')
    + line('kl', 12, 'M478 0H158C82 0 34 34 26 104L12 306C10 346 22 372 46 392M128 450H478')
    + line('w-l', 14, range(9, (i) => `M${206 + i * 29} -7V7`).join(''));
};
const wallAndPipe = `${fill('k', 'M478 -400h34V900h-34z')}${pipe('M458 288H470C520 288 566 292 566 340V470')}${fill('i', drop(566, 520, 11) + drop(566, 574, 11))}`;
const marks = badge(1, 84, 74) + badge(2, 176, 148) + badge(3, 262, 262, 21) + badge(4, 92, 372) + badge(5, 566, 392);
/** Wide: warm lines come in along the top, cold lines leave the mouth and run on under the five names. */
export function unitWide(alt) {
  const X = 810, Y = 196; const cold = [606, 694, 782, 870, 958].map((y, i) => { const mx = X + 74 + i * 11, my = Y + 414 + i * 8; const end = 560 - i * 22;
    return line('w-l', [7, 11, 15, 19, 23][i], `M${mx} ${my}C${mx - 74 - i * 8} ${my + 62 + i * 14} ${end + 170 - i * 10} ${y} ${end} ${y}H-2600`); }).join('');
  const warm = range(5, (i) => { const y = 34 + i * 26, x = X + 226 + (4 - i) * 52; return line('hl', [5, 8, 11, 14, 17][i], `M-2600 ${y}H${x - 120}C${x - 40} ${y} ${x} ${y + 20} ${x} ${y + 70 - i * 2}V${Y - 14}`); }).join('');
  return svg('art wide', 1440, 1010, `${warm}${cold}<g transform="translate(${X} ${Y})">${wallAndPipe}${machine()}${marks}</g>`, alt);
}
/** Tall: the same under a ceiling, because the words stand above it here. */
export function unitTall(alt) {
  const s = .56, X = 34, Y = 122; const warm = range(4, (i) => { const y = 38 + i * 15, x = X + 254 - i * 34; return line('hl', [3.5, 5, 6.5, 8][i], `M-900 ${y}H${x - 60}C${x - 20} ${y} ${x} ${y + 10} ${x} ${y + 36}V${Y - 8}`); }).join('');
  const cold = range(5, (i) => { const mx = X + 42 + i * 6, my = Y + 232 + i * 4.5, y = 382 + i * 19; return line('w-l', [4, 6, 8, 10, 12][i], `M${mx} ${my}C${mx - 30} ${my + 34} ${mx - 20 + i * 4} ${y} ${-20} ${y}H-900`); }).join('');
  return svg('art tall', 390, 474, `${fill('k', 'M-900 0H320.700V19H-900z')}${warm}${cold}<g transform="translate(${X} ${Y}) scale(${s})">${wallAndPipe}${machine()}${marks}</g>`, alt);
}

/* ---------- a filter: small holes where it is clogged, large where it is clean ---------- */
export function filter(alt) {
  const rnd = seeded(24), P = 25, C = 29, R = 17; let d = '';
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const t = Math.min(1, Math.max(0, (c - 9.5) / 8)), k = t * t * (3 - 2 * t); const dirty = 2.5 + rnd() * 9, s = +(dirty + (19.5 - dirty) * k).toFixed(1); d += box(28 + c * P + (P - s) / 2, 28 + r * P + (P - s) / 2, s, s, +(s * .28).toFixed(1)); }
  return svg('fig-filter', 781, 481, fill('k', box(0, 0, 781, 481, 30)) + fill('i', d), alt);
}

/* ---------- rooms to scale, one inside the other ---------- */
export function rooms(list, ft, alt) {
  const K = 38, max = Math.sqrt(list.at(-1)[0]) * K; const cls = ['w', 'i', 'c3', 'h'];
  const body = [...list].reverse().map(([a, hp], i) => { const side = Math.sqrt(a) * K, y = max - side;
    return fill(cls[list.length - 1 - i], box(0, y, side, side, 26)) + word(`${a} ${ft}`, 24, y + 42, 28) + word(hp, side - 24, y + 42, 28, 'r9', 'end'); }).join('');
  return svg('fig-rooms', max, max, body, alt);
}

/* ---------- what to measure at the window: a box with its width, height and depth ---------- */
export function measure([width, height, depth], alt) {
  const long = height.length > 1, size = long ? 28 : 26, X = long ? 156 : 118, Y = 84, W = 268, Hh = 158, dx = 92, dy = -58; const p = (a, b, c) => `${X + a * W + c * dx} ${Y + b * Hh + c * dy}`;
  const arrow = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = 13; const head = (x, y, s) => `M${n(x + s * h * ux - h * uy)} ${n(y + s * h * uy + h * ux)}L${n(x)} ${n(y)}L${n(x + s * h * ux + h * uy)} ${n(y + s * h * uy - h * ux)}`; const d = `M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}${head(x1, y1, 1)}${head(x2, y2, -1)}`; return line('kl', 16, d) + line('hl', 7, d); };
  return svg('fig-opening', long ? 604 : 500, 312, fill('i', `M${p(0, 0, 0)}L${p(0, 0, 1)}L${p(1, 0, 1)}L${p(1, 1, 1)}L${p(1, 1, 0)}L${p(0, 1, 0)}z`) + fill('w', `M${p(0, 0, 0)}L${p(1, 0, 0)}L${p(1, 1, 0)}L${p(0, 1, 0)}z`)
    + line('kl', 10, `M${p(0, 0, 0)}L${p(0, 0, 1)}L${p(1, 0, 1)}L${p(1, 1, 1)}L${p(1, 1, 0)}M${p(1, 0, 0)}L${p(1, 0, 1)}M${p(0, 0, 0)}L${p(1, 0, 0)}L${p(1, 1, 0)}L${p(0, 1, 0)}z`)
    + arrow(X + 4, Y + Hh + 28, X + W - 4, Y + Hh + 28) + arrow(X - 28, Y + 4, X - 28, Y + Hh - 4) + arrow(X + W + 22, Y + Hh + 14, X + W + dx + 16, Y + Hh + dy + 18)
    + word(width, X + W / 2, Y + Hh + 66, size, 'r9', 'middle') + word(height, X - 48, Y + Hh / 2 + 9, size, 'r9', 'end') + word(depth, X + W + dx * .62 + 32, Y + Hh + dy * .5 + 42, size), alt);
}

/* ---------- the year in Hong Kong, month by month ---------- */
export const TEMPS = [16.5, 17.1, 19.5, 23.0, 26.3, 28.3, 28.9, 28.7, 27.9, 25.7, 22.2, 18.2]; // Hong Kong Observatory, 1991 to 2020
export function year(c, tall) {
  const W = tall ? 354 : 1312, foot = tall ? 252 : 430, step = W / 12, bw = tall ? 23 : 78, k = tall ? 12.6 : 20.6, y = (t) => foot - (t - 10) * k, at = y(24), size = tall ? 14 : 36;
  const bars = TEMPS.map((t, i) => { const x = step * (i + .5), v = String(Math.round(t));
    return line(t > 24 ? 'hl' : 'i-l', bw, `M${n(x)} ${n(y(t) + bw / 2)}V${foot + 80}`) + figure(v, x - figure(v, 0, 0, size).w / 2, foot - (tall ? 10 : 22), size).svg; }).join('');
  const long = c.visit.length > 2; const visits = [3, 9].map((i) => { const x = step * (i + .5);
    if (!tall) return fill('w', box(x - 34, at + 36, 68, 38, 19)) + word(c.visit, x, at + (long ? 61 : 64), long ? 20 : 25, 'r9', 'middle');
    const h = long ? 56 : 45; return fill('w', box(x - 10, at + 21, 20, h, 10)) + (long ? `<g transform="translate(${n(x + 5.5)} ${n(at + 21 + h / 2)}) rotate(-90)">${word(c.visit, 0, 0, 15.5, 'r9', 'middle')}</g>` : [...c.visit].map((z, j) => word(z, x, at + 40.5 + j * 17.5, 15.5, 'r9', 'middle')).join('')); }).join('');
  const month = (m) => (tall ? (/\d/.test(m) ? m.replace('月', '') : m[0]) : m);
  return svg(`fig-year ${tall ? 'tall' : 'wide'}`, W, foot + (tall ? 26 : 50),
    bars + line('w-l', tall ? 2 : 4, `M2 ${n(at)}H${W - 2}`, ' stroke-dasharray="1 9"') + figure('24°', 0, at - (tall ? 9 : 16), tall ? 17 : 38, 'wl').svg + visits
    + `<path class="cut" d="M0 ${foot}H${W}V${foot + 200}H0z"/>` + c.months.map((m, i) => word(month(m), step * (i + .5), foot + (tall ? 21 : 38), tall ? 15.5 : 23, 'r7 c-w', 'middle')).join(''), c.alt);
}

/* ---------- follow the line: breaker, filter, pipe ----------
   Side by side the line runs along the foot of the three pictures. On a phone it runs down the left, past the words (see pages.css). */
const TH = 11;
const breaker = (x, y, w, h) => { const d = (w - 52) / 6; return fill('w', box(x, y, w, h, 22)) + line('kl', TH, box(x, y, w, h, 22)) + range(6, (k) => { const a = x + 26 + k * d + (d - 38) / 2, off = k === 3; return fill(off ? 'h' : 'i', box(a, y + 30, 38, h - 60, 8)) + line('kl', 5, box(a, y + 30, 38, h - 60, 8)) + fill('k', box(a + 9, off ? y + h - 84 : y + 44, 20, 40, 6)); }).join(''); };
const unit = (x, y, w) => fill('w', box(x, y, w, 188, 26)) + line('kl', TH, box(x, y, w, 188, 26)) + line('kl', 9, range(5, (k) => `M${x + 30} ${y + 38 + k * 28}H${x + 226}`).join('')) + fill('k', disc(x + w - 66, y + 58, 24) + disc(x + w - 66, y + 128, 24)) + line('w-l', 7, `M${x + w - 66} ${y + 58}l12 -14M${x + w - 66} ${y + 128}h-16`);
const mesh = (x, y) => fill('k', box(x, y, 190, 190, 14)) + fill('w', range(7, (r) => range(7, (c) => box(x + 13 + c * 24, y + 13 + r * 24, 18, 18, 4)).join('')).join('')) + line('kl', 9, `M${x + 62} ${y + 190}v16h66v-16`);
export function step(i) {
  const wide = [
    () => line('kl', TH, 'M210 206V268C210 288 222 300 242 300H430') + breaker(40, 40, 340, 176),
    () => line('kl', TH, 'M-10 300H20C44 300 56 288 56 264V200M364 200V264C364 288 376 300 400 300H430') + unit(24, 24, 372) + mesh(78, 112),
    () => fill('k', 'M156 0h38V330h-38z') + line('kl', TH, 'M-10 300H20C58 300 56 150 96 150') + pipe('M100 150H240C268 150 280 164 280 190V214') + fill('h', drop(280, 262, 13) + drop(280, 314, 13)),
  ][i]();
  const tall = [
    [172, () => breaker(6, 6, 342, 160)],
    [256, () => unit(6, 6, 342) + mesh(50, 56)],
    [236, () => fill('k', 'M170 0h34V236h-34z') + line('kl', TH, 'M26.5 -4V50C26.5 76 40.5 90 66.5 90H90') + pipe('M92 90H262C284 90 296 102 296 124V144') + fill('h', drop(296, 184, 11) + drop(296, 228, 11))],
  ][i];
  return svg('fig-step wide', 420, 330, wide) + svg('fig-step tall', 354, tall[0], tall[1]());
}
