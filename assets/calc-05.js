(() => {
'use strict';
// What a shop pays Shopify and SHOPLINE in a month, plan and payment fees together. Customers who do not pay by card pay by FPS.
// Prices as printed on the makers' Hong Kong pages on 23 December 2026: change them here and in the article together.
const fields = [{ id: 'sales', min: 10000, max: 500000, value: 50000, step: 10000 }, { id: 'order', min: 50, max: 2000, value: 400, step: 50 }, { id: 'card', options: ['all', 'most', 'half', 'few', 'none'], value: 'half' }];
const SHARE = { all: 1, most: .8, half: .5, few: .2, none: 0 };
const SHOPIFY = [['Basic', 229, .033, .02], ['Grow', 649, .032, .01], ['Advanced', 2790, .031, .006]]; // plan, HK$ a month, card rate, Shopify's cut when another company takes the payment
const near = (n) => { const s = n < 10000 ? 100 : 500; return Math.floor(n / s + .5) * s; };
function sums({ sales: T, order: A, card }) {
  const c = SHARE[card], w = 1 - c, n = T / A; const least = (list) => list.reduce((a, b) => (b[1] < a[1] ? b : a));
  const cards = (rate) => c * T * rate + c * n * 2.35;
  const paid = least(SHOPIFY.map(([p, fee, rate, cut]) => [p, fee + cards(rate) + w * T * (.015 + cut) + w * n * 2])); // FPS through Airwallex: 1.5% + HK$2
  const hand = least(SHOPIFY.map(([p, fee, rate]) => [p, fee + cards(rate)])); // the owner looks for each transfer in the bank
  const line = least([[0, 499 + .008 * T + cards(.0299) + w * T * .015], [1, 1234 + cards(.0299) + w * T * .015]]); // 0.8% is waived from the second plan up
  return { paid: [paid[0], near(paid[1])], hand: [hand[0], near(hand[1])], line: [line[0], near(line[1])], fps: Math.floor(w * n + .5), all: c === 1 };
}
function result(v, W) {
  const s = sums(v); const money = (n) => 'HK$' + n.toLocaleString('en-US'); const [S, H, L] = [s.paid[1], s.hand[1], s.line[1]];
  const fill = (t) => t.replace('{T}', money(v.sales)).replace('{S}', money(S)).replace('{L}', money(L)).replace('{H}', money(H)).replace('{d}', money(Math.abs(S - L))).replace('{n}', s.fps.toLocaleString('en-US'));
  const about = (n) => `${W.about} ${money(n)}`; const line = [`SHOPLINE ${W.plans[s.line[0]]}`, about(L)];
  return {
    rows: s.all ? [[`Shopify ${s.paid[0]}`, about(S)], line] : [[W.rows.paid.replace('{p}', s.paid[0]), about(S)], [W.rows.hand.replace('{p}', s.hand[0]), about(H)], line],
    say: [fill(S === L ? W.say.same : S < L ? W.say.shopify : W.say.shopline), ...(s.all ? [] : [fill(W.say.hand)]), ...(s.paid[0] === 'Basic' ? [W.say.basic] : []), W.say.end],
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
