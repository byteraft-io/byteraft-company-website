// A calculator in the browser: reads the answers and prints the result again. Nothing is sent or stored.
// The build puts two files in front of this one: the article's own sums (posts/NN/calc.mjs, `result`) and view.mjs.
const box = document.querySelector('[data-calc]');
if (box) {
  const W = JSON.parse(box.dataset.calc); let timer;
  const read = () => { const v = {}; box.querySelectorAll('input').forEach((i) => { const id = i.name.slice(5); if (i.type !== 'radio') v[id] = Math.min(+i.max, Math.max(+i.min, parseInt(i.value, 10) || +i.min)); else if (i.checked) v[id] = i.value; }); return v; };
  const show = () => { const r = result(read(), W); box.querySelector('tbody').innerHTML = calcRows(r.rows); box.querySelector('.csay').textContent = calcSay(r.say); clearTimeout(timer); timer = setTimeout(() => { box.querySelector('.clive').textContent = r.rows.map((x) => x.join(' ')).join('. '); }, 700); };
  const ends = (i) => { i.parentNode.querySelectorAll('button').forEach((b) => { b.disabled = +i.value + +b.dataset.by < +i.min || +i.value + +b.dataset.by > +i.max; }); };
  box.addEventListener('input', show);
  box.addEventListener('change', (e) => { const i = e.target; if (i.type === 'number') { i.value = read()[i.name.slice(5)]; ends(i); show(); } });
  box.addEventListener('click', (e) => { const b = e.target.closest('button[data-by]'); if (!b) return; const i = b.parentNode.querySelector('input'); i.value = read()[i.name.slice(5)] + +b.dataset.by; ends(i); show(); });
  box.querySelector('form').addEventListener('submit', (e) => e.preventDefault());
}
