/* Machines and houses in two colours: a cold shape with hot slots cut into it.
   Each returns its size, its outline (for the line calculator) and its drawing. */
export const n = (v) => String(+v.toFixed(2));
export const box = (x, y, w, h, r) => `M${n(x + r)} ${n(y)}h${n(w - 2 * r)}a${r} ${r} 0 0 1 ${r} ${r}v${n(h - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${r}h${n(2 * r - w)}a${r} ${r} 0 0 1 ${-r} ${-r}v${n(2 * r - h)}a${r} ${r} 0 0 1 ${r} ${-r}z`;
export const disc = (x, y, r) => `M${n(x - r)} ${n(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
/** Slots: parallel strokes with round ends. */
const slots = (w, list, c = 'hl') => `<path class="${c}" stroke-width="${w}" d="${list.map(([x1, y1, x2, y2]) => `M${n(x1)} ${n(y1)}${y1 === y2 ? `H${n(x2)}` : x1 === x2 ? `V${n(y2)}` : `L${n(x2)} ${n(y2)}`}`).join('')}"/>`;
const range = (k, f) => [...Array(k)].map((_, i) => f(i));
const polar = (x, y, r, deg) => [x + r * Math.sin(deg * Math.PI / 180), y - r * Math.cos(deg * Math.PI / 180)];

const knob = (x, y, r, deg, ticks) => {
  const [a, b] = polar(x, y, r * .1, deg); const [c, d] = polar(x, y, r * .74, deg);
  return `<path class="h" d="${disc(x, y, r)}"/>${slots(r * .3, [[a, b, c, d]], 'il')}<path class="h" d="${range(ticks, (i) => disc(...polar(x, y, r * 1.36, -130 + 260 * i / (ticks - 1)), +(r * .085).toFixed(1))).join('')}"/>`;
};

export function windowUnit() {
  const W = 640, Hh = 410;
  return { w: W, h: Hh, outline: box(0, 0, W, Hh, 34), draw:
    `<path class="i" d="${box(0, 0, W, Hh, 34)}"/>`
    + slots(12, range(17, (i) => [62 + i * 23.6, 46, 42 + i * 23.6, 112]))
    + slots(11, range(9, (i) => [44, 164 + i * 25, 420, 164 + i * 25]))
    + knob(540, 124, 46, 42, 9) + knob(540, 286, 46, -88, 5)
    + slots(12, [[520, 368, 560, 368]]) };
}
export function wallUnit() {
  const W = 560, Hh = 186;
  return { w: W, h: Hh, outline: box(0, 0, W, Hh, 40), draw:
    `<path class="i" d="${box(0, 0, W, Hh, 40)}"/>` + slots(9, [[44, 26, 516, 26]]) + slots(16, [[52, 142, 508, 142]]) + slots(9, [[52, 164, 508, 164]])
    + `<path class="h" d="${disc(486, 92, 9)}${disc(458, 92, 9)}"/>` };
}
export function ceilingUnit() {
  const W = 340;
  return { w: W, h: W, outline: box(0, 0, W, W, 36), draw:
    `<path class="i" d="${box(0, 0, W, W, 36)}"/>` + slots(22, [[92, 42, 248, 42], [92, 298, 248, 298], [42, 92, 42, 248], [298, 92, 298, 248]])
    + slots(9, range(7, (i) => [98, 101 + i * 23, 242, 101 + i * 23])) };
}
export function floorUnit() {
  const W = 220, Hh = 590;
  return { w: W, h: Hh, outline: box(0, 0, W, Hh, 34), draw:
    `<path class="i" d="${box(0, 0, W, Hh, 34)}"/>` + slots(12, range(7, (i) => [41 + i * 23, 46, 41 + i * 23, 176]))
    + `<path class="h" d="${box(66, 216, 88, 40, 12)}"/>` + slots(9, [[88, 236, 132, 236]], 'il') + slots(9, range(9, (i) => [44, 372 + i * 22, 176, 372 + i * 22])) };
}
/** For the enquiry form: the four machines at one scale and a question mark, each standing on the lower edge of its own picture. */
export const machines = () => [windowUnit, wallUnit, ceilingUnit, floorUnit, () => ({ w: 280, h: 390, draw: `<path class="il" stroke-width="72" d="M36 134C36 74 80 36 140 36S244 76 244 134C244 196 200 214 162 238C146 248 140 262 140 284M140 354h.1"/>` })]
  .map((f) => { const o = f(); return `<svg viewBox="0 0 660 600" aria-hidden="true" focusable="false"><g transform="translate(${n((660 - o.w) / 2)} ${600 - o.h})">${o.draw}</g></svg>`; });

/* A street from left to right: village house, old building with a shop, round corner, housing estate, offices.
   Every window that has a machine shows it: a small cold box with three slots. */
const rect = (x, y, w, h) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`;
const machine = (x, y, w = 26, h = 19) => ({ box: box(x, y, w, h, 3), slots: [0, 1, 2].map((i) => [x + 5, y + 5 + i * (h - 10) / 2, x + w - 5, y + 5 + i * (h - 10) / 2]) });
/** Houses number first to last (0 to 4), side by side. */
export function street(first = 0, last = 5) {
  const Y = 480, GAP = 18; const wall = [], hole = [], over = [], slits = [], out = [];
  const put = (x, y, w, h) => { const m = machine(x, y, w, h); over.push(m.box); slits.push(...m.slots); };
  const pane = (x, y, w, h, m) => { hole.push(box(x, y, w, h, 4)); if (m) put(x + w - 23, y + h - 17, 29, 21); };
  const mass = (...d) => { wall.push(...d); out.push(...d); };
  const houses = [
    [168, (x) => { // village house: three floors and a stair hood
      const w = 168, h = 178, y = Y - h; mass(box(x, y, w, h + 20, 10), rect(x + 18, y - 30, 52, 34));
      for (let f = 0; f < 2; f++) { pane(x + 18, y + 20 + f * 56, 56, 32, f === 0); pane(x + 94, y + 20 + f * 56, 56, 32, f === 1); }
      hole.push(box(x + 22, Y - 46, 34, 60, 4)); pane(x + 80, Y - 46, 66, 26, false); }],
    [204, (x) => { // old building: a shop below, a water tank on the roof
      const w = 204, h = 282, y = Y - h; mass(box(x, y, w, h + 20, 8)); wall.push(box(x + 124, y - 44, 56, 34, 6), rect(x + 132, y - 14, 7, 18), rect(x + 165, y - 14, 7, 18)); out.push(box(x + 124, y - 44, 56, 50, 6));
      for (let f = 0; f < 4; f++) for (let c = 0; c < 3; c++) pane(x + 20 + c * 60, y + 20 + f * 50, 44, 32, (f + c) % 2 === 0 || (f === 1 && c === 2));
      hole.push(rect(x + 16, Y - 54, 172, 74)); for (let i = 0; i < 7; i++) over.push(`M${x + 16 + i * 26} ${Y - 56}h16v16a8 8 0 0 1-16 0z`); over.push(box(x + 104, Y - 22, 70, 50, 5)); }],
    [176, (x) => { // round corner building with long windows
      const w = 176, h = 328, y = Y - h; mass(`M${x} ${Y + 20}V${y + 70}a70 70 0 0 1 70-70h${w - 70}V${Y + 20}z`, rect(x + 104, y - 26, 48, 30));
      for (let f = 0; f < 5; f++) { const yy = y + 34 + f * 50, l = f ? 14 : 34; hole.push(box(x + l, yy, w - 14 - l, 28, 8)); over.push(rect(x + 58, yy - 1, 6, 30), rect(x + 110, yy - 1, 6, 30)); put(x + (f % 2 ? 126 : 72), yy + 12, 29, 21); }
      hole.push(box(x + 20, Y - 40, 64, 60, 4), box(x + 98, Y - 40, 62, 60, 4)); over.push(rect(x + 48, Y - 41, 7, 61), rect(x + 126, Y - 41, 7, 61)); }],
    [250, (x) => { // housing estate, seven flats wide
      const w = 250, h = 420, y = Y - h; mass(rect(x, y, w, h + 20), rect(x + 96, y - 34, 58, 38));
      for (let f = 0; f < 11; f++) for (let c = 0; c < 7; c++) { const xx = x + 14 + c * 32.6, yy = y + 18 + f * 34; hole.push(rect(xx, yy, 24, 20)); if ((f * 5 + c * 3) % 4 === 0) put(xx + 6, yy + 7, 22, 17); } }],
    [180, (x) => { // offices
      const w = 180, h = 470, y = Y - h; mass(box(x, y, w, h + 20, 12));
      for (let c = 0; c < 6; c++) hole.push(box(x + 20 + c * 25.4, y + 26, 13, 352, 6)); hole.push(box(x + 20, Y - 62, 140, 84, 6)); over.push(rect(x + 86, Y - 63, 8, 85), rect(x + 19, Y - 40, 142, 6)); }],
  ];
  let x = 0; for (const [w, build] of houses.slice(first, last)) { build(x); x += w + GAP; }
  return { w: x - GAP, h: Y, outline: out.join(''), draw: `<path class="i" d="${wall.join('')}"/><path class="h" d="${hole.join('')}"/><path class="i" d="${over.join('')}"/>` + slots(2.6, slits) };
}
