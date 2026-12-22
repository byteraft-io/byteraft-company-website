// One stamp, three screens. Sample data only: nothing is sent or stored.
(() => {
  const box = document.querySelector('[data-stamps]'); if (!box) return;
  const t = JSON.parse(box.dataset.stamps); const $ = (s) => box.querySelector(s); let n = t.n; let at = 10 * 60 + 12; const put = $('[data-put]');
  box.classList.add('live');
  const show = () => {
    $('[data-n]').textContent = n; $('[data-left]').textContent = n < 10 ? t.left[0] + (10 - n) + t.left[1] : t.full; $('[data-found]').textContent = t.found[0] + n + t.found[1];
    box.querySelectorAll('.ca li').forEach((li, i) => li.classList.toggle('on', i < n)); put.firstElementChild.textContent = n < 10 ? t.add : t.use; put.lastElementChild.textContent = n < 10 ? '+1' : '→'; box.classList.toggle('full', n >= 10);
  };
  const plus = (s) => { const el = $(s); el.textContent = +el.textContent + 1; };
  put.addEventListener('click', () => {
    const use = n >= 10; n = use ? 0 : n + 1; plus(use ? '[data-b]' : '[data-a]'); at += 3;
    const row = document.createElement('tr'); row.className = 'new'; for (const s of [Math.floor(at / 60) + ':' + String(at % 60).padStart(2, '0'), t.name, use ? t.cUse : t.cAdd, t.staff]) { const td = document.createElement('td'); td.textContent = s; row.append(td); }
    const log = $('[data-log]'); log.querySelectorAll('.new').forEach((r) => r.classList.remove('new')); log.prepend(row); log.lastElementChild.remove(); show();
  });
})();
