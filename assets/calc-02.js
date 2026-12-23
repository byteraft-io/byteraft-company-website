(() => {
'use strict';
// Three years of Zoho Books and of Odoo for a given number of people, in Hong Kong dollars to the nearest thousand.
// US dollar prices as printed by Odoo and Zoho on 23 December 2026: change them here and in the article together.
const hk = (usd) => Math.round(usd * 7.8); const near = (n) => Math.round(n / 1000) * 1000;
const fields = [{ id: 'n', min: 2, max: 30, value: 10 }, { id: 'parts', options: ['no', 'one', 'both'], value: 'no' }, { id: 'goods', options: ['one', 'more'], value: 'one' }, { id: 'change', options: ['no', 'yes'], value: 'no' }];
const EXTRA = { no: 0, one: 1, both: 2 };
function sums({ n, parts, goods, change }) {
  // Odoo's own estimator: 1.5 points for sales, 2 each for logistics, accounts, shop and production, 1.25 for every full ten users. Up to 10 points it says 100 hours, above that 200.
  // With the accounts included it never says fewer than 100.
  const custom = change === 'yes'; const hours = 5.5 + 2 * EXTRA[parts] + 1.25 * Math.floor(n / 10) > 10 ? 200 : 100;
  const odoo = hk(n * 12 * (custom ? 25.5 + 2 * 32 : 13.5 + 2 * 16.9)) + hk(hours === 200 ? 12750 : 6375); // first year at the introductory price, then two at list price
  const zoho = hk(36 * ((goods === 'more' ? 100 : 30) + 2.5 * Math.max(0, n - 10))) + hk(490); // Elite or Premium, ten users included; one year of support
  return { hours, odoo: near(odoo), zoho: near(zoho) };
}
function result(v, w) {
  const s = sums(v); const money = (n) => 'HK$' + n.toLocaleString('en-US'); const O = money(s.odoo), Z = money(s.zoho); const custom = v.change === 'yes', big = v.parts !== 'no';
  const fill = (t) => t.replace('{n}', v.n).replace('{h}', s.hours).replace('{O}', O).replace('{Z}', Z).replace('{P}', v.goods === 'more' ? 'Elite' : 'Premium');
  return {
    rows: [[fill(big ? w.rows.zoho2 : w.rows.zoho), `${w.about} ${Z}`], [fill(custom ? w.rows.odoo2 : w.rows.odoo), `${w.about} ${O}`], [big ? w.rows.own2 : w.rows.own, w.own]],
    say: big ? [fill(custom ? w.say.bigYes : w.say.big), w.say.endBig] : [fill(custom ? w.say.yes : w.say.no), ...(v.goods === 'more' ? [w.say.more] : []), custom ? w.say.endYes : w.say.end],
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
