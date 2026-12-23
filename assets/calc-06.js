(() => {
'use strict';
// What it takes to match a month's payments to their orders, and what each hour saved costs if a service confirms them instead.
// Rates and wages as printed on the official pages on 23 December 2026: change them here and in the article together.
const fields = [{ id: 'orders', min: 50, max: 2000, value: 300, step: 50 }, { id: 'amount', min: 50, max: 3000, value: 400, step: 50 }, { id: 'card', min: 0, max: 10, value: 3 }, { id: 'payme', min: 0, max: 10, value: 2 }, { id: 'minutes', min: 1, max: 15, value: 3 }];
const most = { payme: (v) => 10 - v.card }; // ten customers in all; whoever is left pays by FPS
const near = (n) => { const s = n < 10000 ? 10 : 100; return n > 0 ? Math.max(10, Math.floor(n / s + .5) * s) : 0; }; const tenth = (h) => Math.floor(h * 10 + .5) / 10;
function sums({ orders: n, amount: A, card: c, payme, minutes: m }) {
  const p = Math.min(payme, 10 - c), f = 10 - c - p; const [Nf, Np, Nc] = [f, p, c].map((x) => (n * x) / 10); const N = Nf + Np;
  const H = tenth((N * m) / 60), Hf = tenth((Nf * m) / 60); const Fp = near(Np * A * .012), Fc = near(Nc * (A * .034 + 2.35)); // PayMe's phone app 1.2%; Stripe, local card 3.4% + HK$2.35
  return { f, p, c, n, N, H, rows: [[Nf, 0, Hf], [Np, Fp, tenth(H - Hf)], [Nc, Fc, 0]], F: Fp + Fc,
    X: near(Nf * (A * .015 + 2) + Np * (A * .003 + 2)), R: N ? Math.floor(((f * .015 + p * .003) * A + (f + p) * 2) / (((f + p) * m) / 60) + .5) : 0 }; // Airwallex: 1.5% + HK$2 a payment, FPS or PayMe; PayMe's app already takes 1.2%
}
function result(v, W) {
  const s = sums(v); const num = (x) => x.toLocaleString('en-US'), money = (x) => (x ? W.about : '{x}').replace('{x}', `HK$${num(x)}`), hours = (h) => (h === 1 ? W.hour : W.hours).replace('{h}', num(h));
  const fill = (t) => t.replace('{N}', num(s.N)).replace('{H}', hours(s.H)).replace('{X}', num(s.X)).replace(/\{R\}/g, num(s.R)).replace('{F}', num(s.F)); const dots = (x) => (x ? `<i class="ten" style="width:${x * 10}px"></i>` : '');
  return {
    rows: [...[s.f, s.p, s.c].map((x, i) => [W.rows[i] + dots(x), num(s.rows[i][0]), money(s.rows[i][1]), hours(s.rows[i][2])]), [W.rows[3], num(s.n), money(s.F), hours(s.H)]],
    say: s.N ? [fill(W.say.work), fill(W.say.service), fill(s.R <= 43 ? W.say.low : s.R <= 85 ? W.say.between : W.say.high)] : [fill(W.say.none)], // HK$43.1: the minimum wage; HK$85.7: the median hourly wage
  };
}

// What the build and the browser both print of a calculator: every route with its sum and a bar of that length. The lowest
// sum is orange. A price that only starts there ("from HK$68,000") is never called the lowest, and its bar goes on in dots.
const sumOf = (s) => +(/HK\$([\d,]+)/.exec(s) || [0, '0'])[1].replace(/,/g, '');
// Rows with more than one figure are printed as they come, without a bar; the last one is the total.
const calcRows = (rows) => {
  if (rows[0].length > 2) return rows.map(([a, ...cells], i) => `<tr${i === rows.length - 1 ? ' class="all"' : ''}><th scope="row">${a}</th>${cells.map((b) => `<td class="b">${b}</td>`).join('')}</tr>`).join('');
  const n = rows.map((r) => sumOf(r[1])), open = rows.map((r) => /起|from/.test(r[1])), max = Math.max(...n), low = Math.min(...n.filter((x, i) => x && !open[i]));
  return rows.map(([a, b], i) => `<tr${n[i] === low && !open[i] ? ' class="low"' : ''}><th scope="row">${a}${n[i] ? `<i${open[i] ? ' class="open"' : ''} style="width:${Math.round((n[i] / max) * 86)}%"></i>` : ''}</th><td class="b">${b}</td></tr>`).join('');
};
const calcSay = (say) => say.join(' ').replace(/([。，；：]) /g, '$1');

// A calculator in the browser: reads the answers and prints the result again. Nothing is sent or stored.
// The build puts two files in front of this one: the article's own sums (posts/NN/calc.mjs, `result`) and view.mjs.
const box = document.querySelector('[data-calc]');
if (box) {
  const W = JSON.parse(box.dataset.calc); let timer;
  // a number may be typed with or without commas; it is then set to the nearest step between the two ends
  const digits = (i) => parseInt(i.value.replace(/[^\d]/g, ''), 10) || 0; const held = (i, n) => { const { min, max, step } = i.dataset; return Math.min(+max, Math.max(+min, Math.round(n / step) * step)); };
  const print = (i, n) => { i.value = held(i, n).toLocaleString('en-US'); };
  const read = () => { const v = {}; box.querySelectorAll('input').forEach((i) => { const id = i.name.slice(5); if (i.type !== 'radio') v[id] = held(i, digits(i)); else if (i.checked) v[id] = i.value; }); return v; };
  // one answer may limit another (`most` beside the sums): the second is lowered with it
  const cap = () => { if (typeof most !== 'undefined') for (const id in most) { const i = box.querySelector(`[name="calc-${id}"]`); i.dataset.max = most[id](read()); if (digits(i) > +i.dataset.max) print(i, digits(i)); ends(i); } };
  const show = () => { cap(); const r = result(read(), W); box.querySelector('tbody').innerHTML = calcRows(r.rows); box.querySelector('.csay').textContent = calcSay(r.say); clearTimeout(timer); timer = setTimeout(() => { box.querySelector('.clive').textContent = r.rows[0].length > 2 ? calcSay(r.say) : r.rows.map((x) => x.join(' ').replace(/<[^>]+>/g, '')).join('. '); }, 700); };
  const ends = (i) => { i.parentNode.querySelectorAll('button').forEach((b) => { b.disabled = +b.dataset.by < 0 ? digits(i) <= +i.dataset.min : digits(i) >= +i.dataset.max; }); };
  box.addEventListener('input', show);
  box.addEventListener('change', (e) => { const i = e.target; if (i.type !== 'radio') { print(i, digits(i)); ends(i); show(); } });
  box.addEventListener('click', (e) => { const b = e.target.closest('button[data-by]'); if (!b) return; const i = b.parentNode.querySelector('input'); print(i, held(i, digits(i)) + b.dataset.by * i.dataset.step); ends(i); show(); });
  box.querySelector('form').addEventListener('submit', (e) => e.preventDefault()); cap();
}
})();
