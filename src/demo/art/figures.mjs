/* Drawings inside the pages. Colours by class: i ice, h hot, k ink, w white; with an l after it, a line of that colour. */
import { readFileSync } from 'node:fs';
import { box, disc, n } from './objects.mjs';
import { row, H } from './numerals.mjs';

const range = (k, f) => [...Array(k)].map((_, i) => f(i));
const line = (c, w, d, more = '') => `<path class="${c}" stroke-width="${w}" d="${d}"${more}/>`;
const fill = (c, d) => `<path class="${c}" d="${d}"/>`;
const svg = (cls, w, h, body, alt) => `<svg class="${cls}" viewBox="0 0 ${w} ${h}" ${alt ? `role="img" aria-label="${alt}"` : 'aria-hidden="true"'} focusable="false">${body}</svg>`;
const seeded = (s) => () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
/** Figures as strokes, x is the left edge, y the foot. */
export const figure = (text, x, y, size, c = 'kl') => { const r = row(text, 26), s = size / H; return { w: r.width * s, svg: `<g class="${c}" transform="translate(${n(x)} ${n(y - size + 75 * s)}) scale(${n(s * 1000) / 1000})">${r.strokes.map((g) => `<path stroke-width="${g.stroke}" d="${g.d}" transform="translate(${n(g.x)} 0)"/>`).join('')}</g>` }; };
const badge = (k, x, y, r = 19) => { const f = figure(String(k), 0, 0, r * 1.02); return `${fill('k', disc(x, y, r))}${figure(String(k), x - f.w / 2, y + r * .51, r * 1.02, 'wl').svg}`; };

/* ---------- a wall unit from the side ---------- */
const machine = () => {
  const fan = { x: 262, y: 262, r: 86 };
  const blades = range(22, (i) => { const a = i / 22 * 2 * Math.PI, b = a + .36; const p = (r, t) => `${n(fan.x + r * Math.cos(t))} ${n(fan.y + r * Math.sin(t))}`; return `M${p(60, a)}Q${p(76, a + .08)} ${p(fan.r - 2, b)}`; }).join('');
  // a slab of the coil: from one end to the other, with fins across it and two rows of pipe
  const slab = (x1, y1, x2, y2, t) => { const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, k = Math.round(L / 9); let fins = '', pipes = '';
    for (let i = 1; i < k; i++) { const c = i / k * L; fins += `M${n(x1 + ux * c - uy * t / 2)} ${n(y1 + uy * c + ux * t / 2)}L${n(x1 + ux * c + uy * t / 2)} ${n(y1 + uy * c - ux * t / 2)}`; }
    const m = Math.floor(L / 34); for (let i = 0; i < m; i++) for (const side of [-1, 1]) { const c = (i + .5 + side * .22) / m * L; pipes += disc(x1 + ux * c - uy * t * .24 * side, y1 + uy * c + ux * t * .24 * side, 6.5); }
    return line('i-l', t, `M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}`, ' stroke-linecap="butt"') + line('kl', 2.4, fins, ' stroke-linecap="butt"') + fill('h', pipes); };
  return `<path class="w" d="M478 0H158C82 0 34 34 26 104L12 306C10 346 22 372 46 392L128 446H478z"/>`
    + slab(262, 78, 118, 206, 50) + slab(262, 78, 420, 214, 50) + slab(106, 222, 92, 330, 50)
    + line('kl', 9, 'M452 34H172C108 34 70 60 62 116L46 330', ' stroke-dasharray="1 15"') // filter
    + line('kl', 9, 'M50 350V372H134V350') + line('kl', 9, 'M396 252V274H458V252') // trays
    + fill('i', disc(fan.x, fan.y, fan.r)) + line('kl', 7, blades) + line('kl', 7, `M${fan.x - 14} ${fan.y}h28M${fan.x} ${fan.y - 14}v28`)
    + line('kl', 9, 'M372 240C392 352 300 410 150 452') + line('kl', 9, 'M160 344C150 372 112 396 70 408') // the way out
    + line('kl', 13, 'M78 424L104 448M104 408L130 432')
    + line('kl', 12, 'M478 0H158C82 0 34 34 26 104L12 306C10 346 22 372 46 392M128 450H478')
    + line('w-l', 14, range(9, (i) => `M${206 + i * 29} -7V7`).join(''), ' stroke-linecap="butt"');
};
const pipe = (d) => line('kl', 22, d) + line('w-l', 8, d);
const drop = (x, y, r) => `M${n(x)} ${n(y - r * 1.9)}C${n(x + r * .5)} ${n(y - r)} ${n(x + r)} ${n(y - r * .5)} ${n(x + r)} ${n(y + r * .1)}A${r} ${r} 0 0 1 ${n(x - r)} ${n(y + r * .1)}C${n(x - r)} ${n(y - r * .5)} ${n(x - r * .5)} ${n(y - r)} ${n(x)} ${n(y - r * 1.9)}Z`;
const wallAndPipe = `${fill('k', 'M478 -200h34V900h-34z')}${pipe('M458 288H470C520 288 566 292 566 340V470')}${fill('i', drop(566, 520, 11) + drop(566, 574, 11))}`;
const marks = badge(1, 84, 74) + badge(2, 176, 148) + badge(3, 262, 262, 21) + badge(4, 92, 372) + badge(5, 566, 392);
/** Wide: warm lines come in along the top, cold lines leave the mouth and run on under the five names. */
export const UNIT = { w: 1440, h: 1010, rows: [606, 694, 782, 870, 958] };
export function unitWide(alt) {
  const X = 810, Y = 196; const cold = UNIT.rows.map((y, i) => { const mx = X + 74 + i * 11, my = Y + 414 + i * 8; const end = 560 - i * 22;
    return line('w-l', [7, 11, 15, 19, 23][i], `M${mx} ${my}C${mx - 74 - i * 8} ${my + 62 + i * 14} ${end + 170 - i * 10} ${y} ${end} ${y}H-2600`); }).join('');
  const warm = range(5, (i) => { const y = 34 + i * 26, x = X + 226 + (4 - i) * 52; return line('hl', [5, 8, 11, 14, 17][i], `M-2600 ${y}H${x - 120}C${x - 40} ${y} ${x} ${y + 20} ${x} ${y + 70 - i * 2}V${Y - 14}`); }).join('');
  return svg('art wide', UNIT.w, UNIT.h, `${warm}${cold}<g transform="translate(${X} ${Y})">${wallAndPipe}${machine()}${marks}</g>`, alt);
}
export function unitTall(alt) {
  const s = .56, X = 34, Y = 92; const warm = range(4, (i) => { const y = 10 + i * 15, x = X + 268 - i * 34; return line('hl', [3.5, 5, 6.5, 8][i], `M-900 ${y}H${x - 60}C${x - 20} ${y} ${x} ${y + 10} ${x} ${y + 36}V${Y - 8}`); }).join('');
  const cold = range(5, (i) => { const mx = X + 42 + i * 6, my = Y + 232 + i * 4.5, y = 352 + i * 19; return line('w-l', [4, 6, 8, 10, 12][i], `M${mx} ${my}C${mx - 30} ${my + 34} ${mx - 20 + i * 4} ${y} ${-20} ${y}H-900M${mx} ${my}`); }).join('');
  return svg('art tall', 390, 448, `${warm}${cold}<g transform="translate(${X} ${Y}) scale(${s})">${wallAndPipe}${machine()}${marks}</g>`, alt);
}

/* ---------- a filter: small holes where it is clogged, large where it is clean ---------- */
export function filter(alt) {
  const rnd = seeded(24), P = 25, C = 29, R = 17; let d = '';
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const t = Math.min(1, Math.max(0, (c - 9.5) / 8)), k = t * t * (3 - 2 * t); const dirty = 2.5 + rnd() * 9, s = dirty + (19.5 - dirty) * k; d += box(28 + c * P + (P - s) / 2, 28 + r * P + (P - s) / 2, s, s, +(s * .28).toFixed(1)); }
  return svg('fig-filter', 781, 481, fill('k', box(0, 0, 781, 481, 30)) + fill('i', d), alt);
}

/* ---------- rooms to scale, one inside the other ---------- */
export function rooms(list, ft, alt) {
  const K = 38, S = 560, max = Math.sqrt(list.at(-1)[0]) * K; const cls = ['w', 'i', 'c3', 'h'];
  const body = [...list].reverse().map(([a, hp], i) => { const side = Math.sqrt(a) * K, y = max - side; const c = cls[list.length - 1 - i]; const big = i === list.length - 1;
    return `<path class="${c}" d="${box(0, y, side, side, 26)}"/>` + `<text class="r9" x="24" y="${n(y + 40)}" font-size="27">${a} ${ft}</text><text class="r9" x="${n(side - 24)}" y="${n(y + 40)}" font-size="27" text-anchor="end">${hp}</text>`; }).join('');
  return svg('fig-rooms', S - 20, max, body, alt);
}

/* ---------- the year in Hong Kong, month by month ---------- */
export const TEMPS = [16.5, 17.1, 19.5, 23.0, 26.3, 28.3, 28.9, 28.7, 27.9, 25.7, 22.2, 18.2]; // Hong Kong Observatory, 1991 to 2020
export function year(c, tall) {
  const W = tall ? 360 : 1200, foot = tall ? 268 : 430, step = W / 12, bw = tall ? 21 : 66, k = tall ? 12.6 : 20.4, y = (t) => foot - (t - 10) * k;
  const bars = TEMPS.map((t, i) => { const x = step * (i + .5), top = y(t); const hot = t > 24; const v = figure(String(Math.round(t)), 0, 0, tall ? 13 : 32);
    return line(hot ? 'hl' : 'i-l', bw, `M${n(x)} ${n(top + bw / 2)}V${foot + 80}`, hot ? '' : ' stroke-linecap="round"') + figure(String(Math.round(t)), x - v.w / 2, top + (tall ? 25 : 68), tall ? 13 : 32, 'kl').svg; }).join('');
  const visits = [3, 9].map((i) => { const x = step * (i + .5), t = y(TEMPS[i]) - (tall ? 14 : 26); return `<text class="r9 c-w" x="${n(x)}" y="${n(t)}" font-size="${tall ? 15 : 28}" text-anchor="middle">${c.visit}</text>`; }).join('');
  const at = y(24); const f = figure('24°', 0, 0, tall ? 14 : 30);
  return svg(`fig-year ${tall ? 'tall' : 'wide'}`, W, foot + (tall ? 30 : 56),
    `${bars}<path class="cut" d="M0 ${foot}H${W}V${foot + 200}H0z"/>` + line('w-l', tall ? 2 : 4, `M0 ${n(at)}H${W}`, ' stroke-dasharray="1 9"') + visits
    + c.months.map((m, i) => `<text class="r7 c-w" x="${n(step * (i + .5))}" y="${foot + (tall ? 20 : 36)}" font-size="${tall ? 12.5 : 22}" text-anchor="middle">${tall ? m.replace('月', '').slice(0, 3) : m}</text>`).join(''), c.alt);
}

/* ---------- follow the line: breaker, filter, pipe ---------- */
const TH = 11;
export function step(i) {
  const W = 420, Hh = 330; let b = '';
  if (i === 0) {
    b = line('kl', TH, 'M210 206V262', ' data-in="1"') + `<g class="wide">${line('kl', TH, 'M210 250V268C210 288 222 300 242 300H430')}</g><g class="tall">${line('kl', TH, 'M210 250V340')}</g>`
      + fill('w', box(40, 40, 340, 176, 22)) + line('kl', TH, box(40, 40, 340, 176, 22)) + range(6, (k) => { const x = 66 + k * 50, off = k === 3; return fill(off ? 'h' : 'i', box(x, 70, 38, 116, 8)) + line('kl', 5, box(x, 70, 38, 116, 8)) + fill('k', box(x + 9, off ? 132 : 84, 20, 40, 6)); }).join('');
  } else if (i === 1) {
    b = `<g class="wide">${line('kl', TH, 'M-10 300H20C44 300 56 288 56 264V200M364 200V264C364 288 376 300 400 300H430')}</g><g class="tall">${line('kl', TH, 'M210 -10V30M210 200V340')}</g>`
      + fill('w', box(24, 24, 372, 188, 26)) + line('kl', TH, box(24, 24, 372, 188, 26)) + line('kl', 9, range(5, (k) => `M54 ${62 + k * 28}H250`).join('')) + fill('k', disc(330, 82, 24)) + fill('k', disc(330, 152, 24)) + line('w-l', 7, 'M330 82L342 68M330 152H314')
      + fill('k', box(78, 112, 190, 190, 14)) + fill('w', range(7, (r) => range(7, (c) => box(91 + c * 24, 125 + r * 24, 18, 18, 4)).join('')).join('')) + line('kl', 9, 'M140 302V318H206V302');
  } else {
    b = fill('k', 'M150 -20h40V360h-40z') + `<g class="wide">${line('kl', 22, 'M-10 300H20C60 300 60 150 100 150H240C268 150 280 164 280 190V214')}${line('w-l', 8, 'M60 220C70 180 76 150 100 150H240C268 150 280 164 280 190V214')}</g><g class="tall">${line('kl', TH, 'M210 -10V20', ' opacity="0"')}${line('kl', 22, 'M20 -10V100C20 136 40 150 76 150H240C268 150 280 164 280 190V214')}${line('w-l', 8, 'M20 60V100C20 136 40 150 76 150H240C268 150 280 164 280 190V214')}</g>`
      + fill('h', drop(280, 262, 13) + drop(280, 314, 13));
  }
  return svg('fig-step', W, Hh, b);
}
