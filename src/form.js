/* The enquiry slip. No address to send to: the finished enquiry is shown with four ways to send it.
   With an address (config.mjs, OWNER.formUrl): it is sent from the page, and what was typed is never lost. */
(function () {
  'use strict';
  var need = (/[#?&]need=([a-z]+)/.exec(location.hash + location.search) || [])[1];
  Array.prototype.forEach.call(document.querySelectorAll('form[data-enquiry]'), function (form) {
    var S = JSON.parse(form.getAttribute('data-enquiry')); var done = form.parentNode.querySelector('.done'); var began = Date.now();
    var fill = function (s) { return s.split('{email}').join(S.to); };
    var el = function (tag, text, attrs) { var e = document.createElement(tag); if (text) e.textContent = text; Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); }); return e; };
    if (need) { var b = form.querySelector('input[name="need"][value="' + need + '"]'); if (b) b.checked = true; }

    var say = { name: S.errName, email: S.errEmail, message: S.errMessage };
    var check = function (i) {
      var ok = i.checkValidity() && i.value.trim() !== ''; var err = document.getElementById(i.id + '-err');
      i.setAttribute('aria-invalid', String(!ok)); i.closest('.fld').classList.toggle('bad', !ok); err.hidden = ok; err.textContent = ok ? '' : say[i.name]; return ok;
    };
    var must = Array.prototype.slice.call(form.querySelectorAll('[required]'));
    must.forEach(function (i) { i.addEventListener('blur', function () { if (i.value.trim()) check(i); }); i.addEventListener('input', function () { if (i.getAttribute('aria-invalid') === 'true') check(i); }); });

    var read = function () {
      var v = function (n) { var i = form.elements[n]; return i ? i.value.trim() : ''; };
      var needs = Array.prototype.map.call(form.querySelectorAll('[name="need"]:checked'), function (i) { return i.getAttribute('data-label'); }).join(S.lang === 'en' ? ', ' : '、');
      var sep = S.lang === 'en' ? ': ' : '：'; var lines = [S.lName + sep + v('name'), S.lOrg + sep + (v('org') || S.none), S.lEmail + sep + v('email'), S.lPhone + sep + (v('phone') || S.none)];
      if (form.elements.need) lines.push(S.lNeed + sep + (needs || S.none));
      return { subject: S.subject + ' · ' + (v('org') || v('name')), text: lines.join('\n') + '\n\n' + v('message'), fields: { name: v('name'), org: v('org'), email: v('email'), phone: v('phone'), need: needs, message: v('message'), page: location.pathname, website: v('website'), seconds: Math.round((Date.now() - began) / 1000) } };
    };
    // The finished enquiry. `kind`: ready (nothing sent yet), sent, failed.
    var result = function (kind, m) {
      done.textContent = ''; done.className = 'done ' + kind; done.append(el('h3', S[kind]), el('p', fill(S[kind + 'P'])), el('pre', m.text));
      if (kind !== 'sent') {
        var ways = el('div', '', { class: 'ways sys' }); var note = el('p', '', { role: 'status', class: 'copied' });
        var copy = el('button', S.copy, { type: 'button' }); var all = S.subject === m.subject ? m.text : m.subject + '\n\n' + m.text; var enc = encodeURIComponent;
        copy.addEventListener('click', function () {
          var ok = function () { note.textContent = fill(S.copied); };
          var old = function () { var r = document.createRange(); r.selectNodeContents(done.querySelector('pre')); var s = getSelection(); s.removeAllRanges(); s.addRange(r); try { document.execCommand('copy'); ok(); } catch (e) { /* the text stays selected, ready to copy by hand */ } };
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(all).then(ok, old); else old();
        });
        ways.append(copy, el('a', S.gmail, { target: '_blank', rel: 'noopener', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=' + enc(S.to) + '&su=' + enc(m.subject) + '&body=' + enc(m.text) }),
          el('a', S.outlook, { target: '_blank', rel: 'noopener', href: 'https://outlook.office.com/mail/deeplink/compose?to=' + enc(S.to) + '&subject=' + enc(m.subject) + '&body=' + enc(m.text) }),
          el('a', S.mail, { href: 'mailto:' + S.to + '?subject=' + enc(m.subject) + '&body=' + enc(m.text) }));
        var back = el('button', S.edit, { type: 'button', class: 'back tx d' }); back.addEventListener('click', function () { done.hidden = true; form.hidden = false; form.elements.name.focus(); });
        done.append(ways, note, back);
      }
      form.hidden = true; done.hidden = false; done.focus({ preventScroll: true }); done.scrollIntoView({ block: 'nearest' });
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault(); var bad = must.filter(function (i) { return !check(i); }); if (bad.length) { bad[0].focus(); return; }
      var m = read(); if (!S.url) { result('ready', m); return; }
      var button = form.querySelector('[type=submit]'); var label = button.firstChild.data; if (button.getAttribute('aria-busy') === 'true') return;
      button.setAttribute('aria-busy', 'true'); button.firstChild.data = S.sending;
      var over = function (kind) { button.removeAttribute('aria-busy'); button.firstChild.data = label; result(kind, m); };
      var stop = new AbortController(); var timer = setTimeout(function () { stop.abort(); }, 20000);
      fetch(S.url, { method: 'POST', body: JSON.stringify(m.fields), headers: { 'Content-Type': 'text/plain;charset=utf-8' }, signal: stop.signal })
        .then(function (r) { return r.json(); }).then(function (r) { clearTimeout(timer); over(r && r.ok ? 'sent' : 'failed'); }, function () { clearTimeout(timer); over('failed'); });
    });
  });
})();
