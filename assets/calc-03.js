(() => {
'use strict';
// Three years of subscription for four entry plans and a given number of people, in Hong Kong dollars.
// US dollar list prices paid yearly, as printed by the makers on 23 December 2026: change them here and in the article together.
const SEAT = { bigin: 7, zoho: 14, hubspot: 20, sales: 25, pro: 90 }; const SETUP = 1500; const MONTHS = 36, RATE = 7.8;
/** To the nearest hundred up to 10,000 and to the nearest thousand above it. */
const near = (hk) => { const step = hk <= 10000 ? 100 : 1000; return Math.round(hk / step) * step; };
const fields = [{ id: 'n', min: 1, max: 30, value: 10 }, { id: 'look', min: 0, max: 40, value: 0 }, { id: 'wa', options: ['no', 'yes'], value: 'no' }];
function sums({ n, look, wa }) {
  const plan = (people, seat, once = 0) => near((people * seat * MONTHS + once) * RATE);
  // HubSpot's paid plans let any number of people view for nothing; the other three charge for everybody who logs in.
  // WhatsApp inside HubSpot needs the Professional plan and its set-up service; Salesforce's two suites do not offer it at all
  return { bigin: plan(n + look, SEAT.bigin), zoho: plan(n + look, SEAT.zoho), hubspot: wa === 'yes' ? plan(n, SEAT.pro, SETUP) : plan(n, SEAT.hubspot), sales: plan(n + look, SEAT.sales) };
}
function result(v, w) {
  const s = sums(v); const wa = v.wa === 'yes'; const money = (n) => 'HK$' + n.toLocaleString('en-US'); const about = (n) => `${w.about} ${money(n)}`;
  const order = Object.keys(s).sort((a, b) => s[a] - s[b]); const low = order[0], high = order[3];
  const who = (v.n === 1 ? w.one : w.many.replace('{n}', v.n)) + (v.look ? (v.look === 1 ? w.look1 : w.look).replace('{look}', v.look) : '');
  const fill = (t) => t.replace('{who}', who).replace('{B}', money(s.bigin)).replace('{Z}', money(s.zoho)).replace('{H}', money(s.hubspot)).replace('{low}', w.rows[low]).replace('{l}', money(s[low])).replace('{high}', w.rows[high]).replace('{h}', money(s[high]));
  return {
    rows: [[w.rows.bigin, about(s.bigin)], [w.rows.zoho, about(s.zoho)], [wa ? w.rows.pro : w.rows.hubspot, about(s.hubspot)], [w.rows.sales, wa ? w.none : about(s.sales)]],
    say: [...(v.n + v.look <= 3 ? [w.free[v.n + v.look - 1]] : []), fill(wa ? w.say.yes : w.say.no), ...(v.look ? [w.view] : [])],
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
