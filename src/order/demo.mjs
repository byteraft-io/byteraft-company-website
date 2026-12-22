// The order demo in the browser: reads the message as it is typed and prints the order and its papers again.
// Everything stays in this page. Nothing is sent or stored.
import { read, work, delivery } from './rules.mjs';
import { row, lines, papers, marked, when, summary, openText } from './view.mjs';

const root = document.querySelector('[data-demo]');
if (root) {
  const D = JSON.parse(root.dataset.demo); const at = (q) => root.querySelector(q); const o$ = (n) => at(`[data-o="${n}"]`);
  const box = at('.d-box').innerHTML; const area = at('textarea'); const mirror = at('.mir'); const list = at('.ol'); const goods = D.goods;
  let sample = D.samples[0]; let order; let hand = {}; let done = {}; let timer;
  const show = () => { // everything except the lines themselves, so a quantity box keeps the cursor
    const o = work(order, hand, done); const day = when(o, D.w, delivery(o.day)); const count = o.rows.length + o.asks.length;
    mirror.innerHTML = marked(area.value, o.marks); area.style.height = 'auto'; area.style.height = `${Math.max(area.scrollHeight, mirror.scrollHeight)}px`;
    o$('no').textContent = `#${sample.no}`; o$('who').textContent = sample.who; o$('day').textContent = day; o$('total').textContent = o.total.toLocaleString('en-US'); o$('open').textContent = count ? openText(o, D.w) : '';
    const was = (sample.last || []).map(([id, n]) => { const g = goods.find((x) => x.id === id); return `${g.name} ${n} ${D.w.plural && n !== 1 ? g.units || g.unit : g.unit}`; }); o$('was').hidden = !was.length; o$('was').textContent = `${D.last}${D.w.plural ? ': ' : '：'}${was.join(D.w.plural ? ', ' : '、')}`;
    at('.prs').innerHTML = papers(o, sample, D.w, day); clearTimeout(timer); timer = setTimeout(() => { o$('live').textContent = summary(o, D.w); }, 900); return o;
  };
  const fresh = () => { order = read(area.value, goods, sample.last); hand = {}; done = {}; const o = show(); list.innerHTML = lines(o, D.w, box); };
  const patch = (id) => { // one line after its quantity changed by hand
    const o = show(); const li = list.querySelector(`[data-id="${id}"]`); const next = document.createElement('ul'); next.innerHTML = row(o.rows.find((r) => r.p.id === id), D.w); const to = next.firstChild; li.className = to.className;
    Array.from(to.children).forEach((cell, i) => { if (!cell.classList.contains('qt')) li.children[i].innerHTML = cell.innerHTML; else li.children[i].querySelector('i').textContent = cell.querySelector('i').textContent; });
  };
  area.addEventListener('input', fresh);
  root.addEventListener('change', (e) => { const t = e.target; if (t.name === 'd-sample') { sample = D.samples[t.value]; area.value = sample.text; fresh(); } else if (t.type === 'checkbox') { done[t.value] = t.checked; t.closest('li').classList.toggle('done', t.checked); show(); } });
  list.addEventListener('click', (e) => { const b = e.target.closest('[data-step]'); if (!b) return; const id = b.closest('li').dataset.id; const input = b.parentNode.querySelector('input'); const n = Math.min(9999, Math.max(0, (parseInt(input.value, 10) || 0) + +b.dataset.step)); input.value = n; hand[id] = n; patch(id); });
  list.addEventListener('input', (e) => { const t = e.target; const li = t.closest('[data-id]'); if (!li || t.type === 'checkbox') return; t.value = t.value.replace(/\D/g, ''); hand[li.dataset.id] = t.value === '' ? null : +t.value; patch(li.dataset.id); });
  at('.mine').addEventListener('input', (e) => { const f = e.target.dataset.f; const tr = e.target.closest('tr'); const g = goods[tr.dataset.g]; const v = (n) => tr.querySelector(`[data-f="${n}"]`).value.trim();
    if (f === 'name' || f === 'also') { g.name = v('name'); g.words = [g.name, ...v('also').split(/[、,，]/).map((x) => x.trim())].filter(Boolean); if (f === 'name') g.pack = ''; } else if (f === 'unit') { g.unit = v('unit'); g.units = ''; } else g[f] = Math.max(0, parseInt(v(f), 10) || 0); fresh(); });
  root.classList.add('live'); fresh(); addEventListener('resize', show);
}
