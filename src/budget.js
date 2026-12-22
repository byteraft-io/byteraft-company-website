// The visitor's own budget on the price comparison: which companies start at or below it. Nothing is stored or sent.
(() => {
  for (const box of document.querySelectorAll('[data-budget]')) {
    const t = JSON.parse(box.dataset.budget), input = box.querySelector('input'), rows = [...box.querySelectorAll('[data-p]')], out = box.querySelector('output'), say = box.querySelector('[data-say]');
    const show = () => {
      const v = +input.value, n = rows.filter((r) => +r.dataset.p <= v).length, money = 'HK$' + v.toLocaleString('en-US');
      box.style.setProperty('--at', v / +input.max); out.textContent = money;
      for (const r of rows) r.classList.toggle('hi', +r.dataset.p > v);
      say.textContent = (n === 0 ? t.none : n === rows.length ? t.all : t.some).replace('{n}', n);
      input.setAttribute('aria-valuetext', money + t.sep + say.textContent);
    };
    input.addEventListener('input', show); show();
  }
})();
