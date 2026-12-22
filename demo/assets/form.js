/* Checks the enquiry form and shows what a real website would send. Nothing leaves the page and nothing is kept. */
(() => {
  const form = document.querySelector('form'), done = document.querySelector('.done'), sum = form.querySelector('.sum');
  const words = JSON.parse(form.dataset.words); const fields = [...form.querySelectorAll('[data-field]')].map((box) => ({ box, id: box.dataset.field, el: box.querySelector('input,select,textarea'), err: box.querySelector('.err') }));
  form.noValidate = true;
  const digits = (s) => s.replace(/[０-９]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 0xfee0)).replace(/^\s*(\+|00)?852/, '').replace(/[\s()+-]/g, '');
  const fault = ({ id, el }) => { const v = el.value.trim(); if (!el.required) return ''; if (!v) return words.err[id]; return id === 'phone' && !/^\d{8}$/.test(digits(v)) ? words.err.phone8 : ''; };
  const show = (f) => { const m = fault(f); f.err.textContent = m; f.err.hidden = !m; f.el.toggleAttribute('aria-invalid', !!m); if (m) f.el.setAttribute('aria-invalid', 'true'); const help = `${f.id}-help`; const ids = [m && `${f.id}-err`, document.getElementById(help) && help].filter(Boolean).join(' '); if (ids) f.el.setAttribute('aria-describedby', ids); else f.el.removeAttribute('aria-describedby'); return m; };
  const count = () => { const n = fields.filter((f) => f.el.getAttribute('aria-invalid')).length; sum.textContent = n ? words.left.replace('#', n) : ''; };
  form.addEventListener('submit', (e) => {
    e.preventDefault(); const bad = fields.filter(show); count();
    if (bad.length) { bad[0].el.focus(); return; }
    const list = done.querySelector('dl'); list.replaceChildren(...fields.filter((f) => f.el.value.trim()).map((f) => { const d = document.createElement('div'), k = document.createElement('dt'), v = document.createElement('dd'); k.textContent = f.box.querySelector('label').firstChild.textContent.trim(); v.textContent = f.el.value.trim(); d.append(k, v); return d; }));
    form.hidden = true; done.hidden = false; document.body.classList.add('sent'); done.focus(); done.scrollIntoView({ block: 'center' });
  });
  form.addEventListener('input', (e) => { const f = fields.find((x) => x.el === e.target); if (f && f.el.getAttribute('aria-invalid')) { show(f); count(); } });
  done.querySelector('button').addEventListener('click', () => { form.reset(); form.hidden = false; done.hidden = true; document.body.classList.remove('sent'); fields[0].el.focus(); });
})();
