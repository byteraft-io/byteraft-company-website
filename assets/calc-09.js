(() => {
'use strict';
// Three WhatsApp platforms for a team and its volume: the platform's fee and the message charges apart, in Hong Kong dollars a month.
// Fees paid yearly and each platform's own message rates for Hong Kong numbers, read on 23 December 2026: change them here and in the
// article together. The first 1,000 replies a month are free; five replies are counted for each conversation.
const fields = [{ id: 'people', min: 1, max: 10, value: 5 }, { id: 'chats', min: 100, max: 5000, value: 800, step: 100 }, { id: 'promo', min: 0, max: 5000, value: 500, step: 100 }];
const US = 7.8, SG = 6; const near = (n) => { const s = n < 10000 ? 100 : 500; return Math.floor(n / s + .5) * s; };
function sums({ people: p, chats: c, promo: m }) {
  const n = Math.max(0, 5 * c - 1000), more = Math.max(0, p - 5); const row = (name, plan, fee, reply, push, open = false) => { const F = near(fee), G = near((n * reply + m * push) * US); return { name, plan, F, G, T: F + G, R: near(n * reply * US), open }; };
  return [
    m ? row('respond.io', 'Growth', (c <= 1000 ? 159 : c <= 2500 ? 239 : 319) * US, .026, .0732) : row('respond.io', 'Starter', (79 + 12 * more) * US, .026, .0732),
    p <= 3 ? row('WATI', 'Growth', 119 * SG, .0312, .0878) : row('WATI', 'Pro', (329 + 35 * more) * SG, .0312, .0878),
    p <= 3 && c <= 500 ? row('SleekFlow', 'Pro', 1199, .026, .08418) : row('SleekFlow', 'Premium', 2499, .026, .08418, p > 5 || c > 1000),
  ];
}
function result(v, W) {
  const list = sums(v), money = (n) => 'HK$' + n.toLocaleString('en-US'), num = (n) => n.toLocaleString('en-US'); const sum = (r, n) => (r.open ? W.open : W.about).replace('{x}', money(n));
  const known = list.filter((r) => !r.open), low = Math.min(...known.map((r) => r.T)), best = known.filter((r) => r.T === low), A = best[0];
  const fill = (t) => t.replace('{p}', v.people).replace('{people}', v.people === 1 ? W.one : W.many.replace('{p}', v.people)).replace('{c}', num(v.chats)).replace('{promo}', (v.promo ? W.promo : W.none).replace('{m}', num(v.promo))).replace('{A}', A.name).replace('{B}', best[1] ? best[1].name : '').replace('{T}', money(low)).replace('{F}', money(A.F)).replace('{G}', money(A.G)).replace('{R}', money(A.R));
  return {
    rows: list.map((r) => [`${r.name} ${r.plan}<small class="r">${W.split.replace('{F}', r.open || !W.bare ? sum(r, r.F) : money(r.F)).replace('{G}', W.bare ? money(r.G) : W.about.replace('{x}', money(r.G)))}</small>`, sum(r, r.T)]),
    say: [fill(best[1] ? W.say.two : W.say.low), fill(A.G ? W.say.parts : W.say.fee), ...(A.R ? [fill(W.say.reply)] : []), ...(v.people <= 5 && !v.promo ? [W.say.free] : []), ...((v.people === 6 || v.people === 7) && !v.promo ? [W.say.meta] : []), ...(v.people > 5 || v.chats > 1000 ? [W.say.more] : [])],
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
