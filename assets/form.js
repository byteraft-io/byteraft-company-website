/* The enquiry form. No address to send to: the finished enquiry is shown with four ways to send it.
   With an address (config.mjs, OWNER.formUrl): it is sent from the page, and what was typed is never lost.
   The address is a Google Form (as on it9.uk): the browser may send to it but not read its answer, so the page learns only whether the request went out. */
(function () {
  'use strict';
  var need = (/[#?&]need=([a-z]+)/.exec(location.hash + location.search) || [])[1];
  Array.prototype.forEach.call(document.querySelectorAll('form[data-enquiry]'), function (form) {
    var S = JSON.parse(form.getAttribute('data-enquiry')); var done = form.parentNode.querySelector('.done');
    var fill = function (s) { return s.split('{email}').join(S.to); };
    var el = function (tag, text, attrs) { var e = document.createElement(tag); if (text) e.textContent = text; Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); }); return e; };
    if (need && form.elements.need && form.querySelector('option[value="' + need + '"]')) form.elements.need.value = need;

    var say = { name: S.errName, email: S.errEmail, message: S.errMessage };
    var check = function (i) {
      var ok = i.checkValidity() && i.value.trim() !== ''; var err = document.getElementById(i.id + '-err');
      i.setAttribute('aria-invalid', String(!ok)); i.closest('.fd').classList.toggle('bad', !ok); err.hidden = ok; err.textContent = ok ? '' : say[i.name]; return ok;
    };
    // to a field together with its label: Safari would leave the label behind the page header
    var go = function (i) { i.focus({ preventScroll: true }); i.closest('.fd').scrollIntoView({ block: 'nearest', behavior: 'instant' }); };
    var must = Array.prototype.slice.call(form.querySelectorAll('[required]'));
    must.forEach(function (i) { i.addEventListener('blur', function () { if (i.value.trim()) check(i); }); i.addEventListener('input', function () { if (i.getAttribute('aria-invalid') === 'true') check(i); }); });

    var read = function () {
      var v = function (n) { var i = form.elements[n]; return i ? i.value.trim() : ''; };
      var pick = form.elements.need; var needs = pick ? pick.options[pick.selectedIndex].textContent : '';
      var sep = S.lang === 'en' ? ': ' : '：'; var lines = [S.lName + sep + v('name'), S.lOrg + sep + (v('org') || S.none), S.lEmail + sep + v('email'), S.lPhone + sep + (v('phone') || S.none)];
      if (form.elements.need) lines.push(S.lNeed + sep + (needs || S.none));
      return { subject: S.subject + ' · ' + (v('org') || v('name')), text: lines.join('\n') + '\n\n' + v('message'), fields: { name: v('name'), org: v('org'), email: v('email'), phone: v('phone'), need: needs, message: v('message'), page: location.pathname, website: v('extra') /* the box people cannot see */ } };
    };
    // The finished enquiry. `kind`: ready (nothing sent yet), sent, failed.
    var result = function (kind, m) {
      done.textContent = ''; done.className = 'done ' + kind; done.append(el('h3', S[kind]), el('p', fill(S[kind + 'P'])), el('pre', m.text));
      if (kind !== 'sent') {
        var ways = el('div', '', { class: 'ways' }); var note = el('p', '', { role: 'status', class: 'nt' });
        var copy = el('button', S.copy, { type: 'button' }); var all = S.subject === m.subject ? m.text : m.subject + '\n\n' + m.text; var enc = encodeURIComponent;
        copy.addEventListener('click', function () {
          var ok = function () { note.textContent = fill(S.copied); };
          var old = function () { var r = document.createRange(); r.selectNodeContents(done.querySelector('pre')); var s = getSelection(); s.removeAllRanges(); s.addRange(r); try { document.execCommand('copy'); ok(); } catch (e) { /* the text stays selected, ready to copy by hand */ } };
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(all).then(ok, old); else old();
        });
        // a way to send comes first: the mail app on a phone, Gmail on a computer. Copying is the last resort.
        var by = {
          gmail: el('a', S.gmail, { target: '_blank', rel: 'noopener', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=' + enc(S.to) + '&su=' + enc(m.subject) + '&body=' + enc(m.text) }),
          outlook: el('a', S.outlook, { target: '_blank', rel: 'noopener', href: 'https://outlook.office.com/mail/deeplink/compose?to=' + enc(S.to) + '&subject=' + enc(m.subject) + '&body=' + enc(m.text) }),
          mail: el('a', S.mail, { href: 'mailto:' + S.to + '?subject=' + enc(m.subject) + '&body=' + enc(m.text) })
        };
        var touch = window.matchMedia && matchMedia('(pointer:coarse)').matches; (touch ? ['mail', 'gmail', 'outlook'] : ['gmail', 'outlook', 'mail']).forEach(function (k) { ways.append(by[k]); }); ways.append(copy);
        var back = el('button', S.edit, { type: 'button', class: 'back' }); back.addEventListener('click', function () { done.hidden = true; form.hidden = false; go(form.elements.name); });
        done.append(ways, note, back);
      }
      form.hidden = true; done.hidden = false; done.focus({ preventScroll: true });
      // the heading says whether it was sent, so it must stand below the page header, also on a small phone
      var r = done.getBoundingClientRect(); if (r.top < document.querySelector('.hd').offsetHeight + 8 || r.bottom > innerHeight) done.scrollIntoView();
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault(); var bad = must.filter(function (i) { return !check(i); }); if (bad.length) { go(bad[0]); return; }
      var m = read(); if (!S.url) { result('ready', m); return; }
      // The hidden box was filled in, so a machine did it: shown as sent, and nothing goes out
      if (m.fields.website) { result('sent', m); return; }
      var button = form.querySelector('[type=submit]'); var label = button.firstChild.data; if (button.getAttribute('aria-busy') === 'true') return;
      button.setAttribute('aria-busy', 'true'); button.firstChild.data = S.sending;
      var over = function (kind) { button.removeAttribute('aria-busy'); button.firstChild.data = label; result(kind, m); };
      var stop = new AbortController(); var timer = setTimeout(function () { stop.abort(); }, 20000);
      // Only the boxes that have something in them go out, as the form of the page itself would send them
      var body = new FormData(); Object.keys(S.fields).forEach(function (k) { if (m.fields[k]) body.append(S.fields[k], m.fields[k]); });
      fetch(S.url, { method: 'POST', body: body, mode: 'no-cors', signal: stop.signal })
        .then(function () { clearTimeout(timer); over('sent'); }, function () { clearTimeout(timer); over('failed'); });
    });
  });
})();
