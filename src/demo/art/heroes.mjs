/* The first screen of every page: something cold stands in a hot room and the air runs over it.
   Every line is one degree. Home starts at 33 degrees with nine lines; each page after it is two degrees cooler. */
import { readFileSync, existsSync } from 'node:fs';
import { place, drawStrokes, figure, row } from './numerals.mjs';
import { windowUnit, wallUnit, ceilingUnit, floorUnit, street, box, n } from './objects.mjs';

/** Bands between ground (0) and ceiling (1): thick and cold below, thin and warm above. */
const bands = (count, thick, thin, low = .02) => [...Array(count)].map((_, i) => {
  const step = (1 - low) / count, mid = low + step * (i + .5), t = step * (thick + (thin - thick) * (count > 1 ? i / (count - 1) : 0) ** .9) / 2;
  return [+(mid - t).toFixed(4), +(mid + t).toFixed(4)];
});
const stand = (o, x, ground, s) => ({ cold: [{ d: o.outline, s, at: [x, ground - o.h * s] }], art: `<g transform="translate(${n(x)} ${n(ground - o.h * s)}) scale(${n(s)})">${o.draw}</g>` });
const figures = (text, left, right, ground, gap) => { const p = place(text, left, right, ground, gap); return { cold: p.strokes, art: `<g class="fig">${drawStrokes(p.strokes)}</g>`, height: p.height }; };
const join = (...a) => ({ cold: a.flatMap((o) => o.cold), art: a.map((o) => o.art).join('') });
/** The heading is a hot body: lines pass under it and rise beside it. */
const heading = (right, bottom, r = 90) => [{ d: `M-3000 -400H${right - r * .4}C${right} -400 ${right} -200 ${right} 0V${bottom - r * 1.6}C${right} ${bottom - r * .3} ${right - r * .5} ${bottom} ${right - r * 1.7} ${bottom}H-3000Z` }];

const lineup = (xs, ground, k) => join(...[windowUnit, wallUnit, ceilingUnit, floorUnit].map((f, i) => { const o = f(), s = k[i]; return stand(o, xs[i] - o.w * s / 2, ground, s); }));

/** The number on the home page, with the nine warmer ones waiting under the ground line for the count down (see site.css). */
function countdown(left, right, ground, step) {
  const last = figures('24°', left, right, ground), [two, four, ring] = last.cold;
  const at = (c, slot) => { const g = row(c).strokes[0]; const wide = slot.width - g.width * slot.s; return { ...g, s: slot.s, at: [slot.at[0] - (slot.stroke / 2 + (slot === four ? 58 : 0)) * slot.s + wide / 2 + g.x * slot.s, slot.at[1]] }; };
  const frames = [33, 32, 31, 30, 29, 28, 27, 26, 25].map((t, i) => `<g transform="translate(0 ${step * (9 - i)})">${drawStrokes([at(String(t)[0], two), at(String(t)[1], four)])}</g>`).join('');
  return { ...last, art: `<g class="fig">${drawStrokes([ring])}<g class="roll">${drawStrokes([two, four])}<g class="warm">${frames}</g></g></g>` };
}

/* after: what stands there once the form is sent */
export const SCENES = {
  home: { lines: 9, wide: { w: 1440, ground: 700, ...countdown(706, 1400, 700, 760), hot: heading(604, 474) }, tall: { w: 390, ground: 300, ...countdown(18, 372, 300, 760) } },
  services: { lines: 7, wide: { w: 1440, ground: 610, ...stand(windowUnit(), 772, 610, .944), hot: heading(640, 420) }, tall: { w: 390, ground: 288, ...stand(windowUnit(), 62, 288, .484) } },
  prices: { lines: 5, wide: { w: 1440, ground: 560, ...lineup([461, 722, 984, 1245], 560, [.34, .39, .62, .66]), hot: heading(500, 330) }, tall: { w: 390, ground: 206, ...lineup([62, 151, 239, 328], 206, [.128, .146, .236, .245]) } },
  about: { lines: 3, wide: { w: 1440, ground: 620, ...stand(street(), 470, 620, .863), hot: heading(700, 330) }, tall: { w: 390, ground: 300, ...stand(street(1, 4), 18, 300, .5315) } },
  contact: { lines: 1, wide: { w: 1440, ground: 400, ...figures('0000 0000', 600, 1376, 400, 40), hot: heading(560, 250), after: figures('24°', 840, 1376, 400) }, tall: { w: 390, ground: 130, ...figures('0000 0000', 18, 372, 130, 40), after: figures('24°', 18, 192, 130) } },
};
/** How high a line runs at x: follows its upper edge from the left. */
function edge(d, at) {
  let x = 0, y = 0;
  for (const [, c, rest] of d.matchAll(/([MHVcz])([^MHVcz]*)/g)) {
    const v = (rest.match(/-?[\d.]+/g) || []).map(Number);
    if (c === 'M') [x, y] = v;
    else if (c === 'H') { if (v[0] >= at) return y; x = v[0]; }
    else if (c === 'c') {
      const [a, b, e, f, g, h] = v, on = (p, q, r, t) => 3 * p * t * (1 - t) ** 2 + 3 * q * t * t * (1 - t) + r * t ** 3;
      if (x + g >= at) { let lo = 0, hi = 1; for (let i = 0; i < 20; i++) { const t = (lo + hi) / 2; if (x + on(a, e, g, t) < at) lo = t; else hi = t; } return y + on(b, f, h, lo); }
      x += g; y += h;
    }
  }
  return y;
}
/* Hong Kong as cold land in a hot sea, for the districts on the home page. */
const HK = JSON.parse(readFileSync(new URL('./hongkong.json', import.meta.url), 'utf8'));
const land = (x, y, s) => HK.land.map((p) => ({ d: `M${p.map((q) => q.join(' ')).join('L')}z`, s, at: [x, y], round: 7 * s ** .5 }));
export const MAP = { wide: { w: 1440, h: 860, x: 560, y: 120, s: .905 }, tall: { w: 390, h: 330, x: 22, y: 38, s: .38 } };
const PEN = { 9: [.8, .1], 7: [.8, .14], 5: [.8, .2], 3: [.78, .3], 1: [.38, .38] };
/** What the line calculator needs for all drawings. */
export function jobs() {
  const out = {};
  for (const [name, s] of Object.entries(SCENES)) for (const view of ['wide', 'tall']) {
    const v = s[view], wide = view === 'wide';
    out[`${name}-${view}`] = { domain: wide ? [-700, -30, 3100, v.ground + 45] : [-300, -10, 1000, v.ground + 25], cell: wide ? 3 : 1.25, ground: v.ground, ceiling: wide ? -14 : 4, cold: v.cold, hot: v.hot || [],
      bands: bands(s.lines, ...PEN[s.lines]), digits: wide ? 0 : 1, error: wide ? .6 : .3 };
  }
  for (const [view, m] of Object.entries(MAP)) { const wide = view === 'wide';
    out[`map-${view}`] = { domain: wide ? [-100, -60, 1960, 1180] : [-130, 3, 660, 327], // on a phone all lines stay between the upper and the lower edge
 cell: wide ? 2.5 : 1, frame: true, trace: true, cold: land(m.x, m.y, m.s), hot: wide ? [{ d: 'M-100 -60H480V790H-100Z' }] : [], bands: bands(6, .74, .14, .05), digits: wide ? 0 : 1, error: wide ? .6 : .3, shortest: 60 }; }
  return out;
}
const FILE = new URL('./lines.json', import.meta.url);
const LINES = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : {};
/** The drawing, and on the top line its temperature: at the left margin, on a phone at the right. */
export function hero(name, view) {
  const s = SCENES[name], v = s[view], wide = view === 'wide'; const L = LINES[`${name}-${view}`] || [];
  const size = wide ? 24 : 13, x = wide ? 64 : 340, label = (x, y, c) => figure(`${24 + s.lines}°`, x, y, size, c), top = L.at(-1) || 'M0 0', { w } = label(0, 0);
  const foot = Math.min(edge(top, x), edge(top, x + w)) - size * .46;
  return `<svg class="art ${view}" viewBox="0 0 ${v.w} ${v.ground}" aria-hidden="true" focusable="false"><g class="i air">${L.map((d) => `<path d="${d}"/>`).join('')}</g>${v.art}${v.after ? v.after.art.replace('"fig"', '"fig after"') : ''}<path class="i" d="M-3000 ${v.ground - .5}H5000v60H-3000z"/>${wide ? '' : label(x, foot, 'kl mark').svg}</svg>${wide ? `<svg class="mark wide" style="--y:${n(v.ground - foot)}" viewBox="0 0 ${n(w)} ${size}" aria-hidden="true" focusable="false">${label(0, size).svg}</svg>` : ''}`;
}
export function map(view, alt, names) {
  const m = MAP[view], L = LINES[`map-${view}`] || [], at = (x, y) => [n(m.x + x * m.s), n(m.y + y * m.s)]; const size = view === 'wide' ? 38 : 21;
  const word = (t, x, y) => { const [a, b] = at(x, y); return `<text class="r9" x="${a}" y="${b}" font-size="${size}" text-anchor="middle">${t}</text>`; };
  return `<svg class="map ${view}" viewBox="0 0 ${m.w} ${m.h}" role="img" aria-label="${alt}" focusable="false"><g class="i" fill-rule="evenodd">${L.map((d) => `<path d="${d}"/>`).join('')}</g><path class="i" d="${(LINES[`map-${view}-shape`] || [''])[0]}"/>${names.map(([t, x, y]) => word(t, x, y)).join('')}</svg>`;
}
