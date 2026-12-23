/* Checks the enquiry form, then shows what a real website would send. Nothing leaves the page and nothing is kept. */
(() => {
  const form = document.querySelector('form'), done = document.querySelector('.done'), sum = form.querySelector('.sum');
  const words = JSON.parse(form.dataset.words);
  const fields = [...form.querySelectorAll('[data-field]')].map((box) => {
    const el = box.querySelectorAll('input,select,textarea'), radio = el[0].type === 'radio';
    return { id: box.dataset.field, first: el[0], radio, err: box.querySelector('.err'), holder: radio ? box : el[0], title: box.querySelector('label,legend').firstChild.textContent.trim(),
      get value() { return (radio ? ([...el].find((r) => r.checked) || { value: '' }).value : el[0].value).trim(); } };
  });
  // full-width digits, spaces, brackets and the 852 in front are all fine
  const digits = (s) => s.replace(/[０-９]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 0xfee0)).replace(/^\s*(\+|00)?\s*852/, '').replace(/[\s()（）+-]/g, '');
  const fault = (f) => (!f.first.required ? '' : !f.value ? words.err[f.id] : f.id === 'phone' && !/^\d{8}$/.test(digits(f.value)) ? words.err.phone8 : '');
  const show = (f) => {
    const text = fault(f), ids = [text && f.err.id, document.getElementById(`${f.id}-help`) && `${f.id}-help`].filter(Boolean).join(' ');
    f.err.textContent = text; f.err.hidden = !text;
    if (text) f.holder.setAttribute('aria-invalid', 'true'); else f.holder.removeAttribute('aria-invalid');
    if (ids) f.holder.setAttribute('aria-describedby', ids); else f.holder.removeAttribute('aria-describedby');
    return text;
  };
  const count = () => { const n = fields.filter((f) => f.holder.hasAttribute('aria-invalid')).length; sum.textContent = n ? words.left.replace('#', n) : ''; };
  const line = (f) => { const row = document.createElement('div'), k = document.createElement('dt'), v = document.createElement('dd'); k.className = 'r7'; k.textContent = f.title; v.textContent = f.value; row.append(k, v); return row; };

  form.noValidate = true;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const bad = fields.filter(show); count();
    if (bad.length) { bad[0].first.focus(); return; }
    done.querySelector('dl').replaceChildren(...fields.filter((f) => f.value).map(line));
    form.hidden = true; done.hidden = false; document.body.classList.add('sent');
    done.focus({ preventScroll: true }); window.scrollTo(0, 0);
  });
  form.addEventListener('input', (e) => { const f = fields.find((x) => x.holder === e.target || (x.radio && x.first.name === e.target.name)); if (f && f.holder.hasAttribute('aria-invalid')) { show(f); count(); } });
  done.querySelector('button').addEventListener('click', () => { form.reset(); form.hidden = false; done.hidden = true; document.body.classList.remove('sent'); fields[0].first.focus(); });
})();
