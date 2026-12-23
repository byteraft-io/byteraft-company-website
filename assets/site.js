/* Byteraft site behaviour. Everything works without this file; it adds the services menu, article widgets and the email form. */
(function () {
  'use strict';

  // Services dropdown (desktop).
  document.querySelectorAll('.nav .dd').forEach(function (dd) {
    var btn = dd.querySelector('button');
    var set = function (open) { dd.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); };
    // A mouse has already opened the menu by hovering, so its click must not close it again. Keys and touch toggle.
    btn.addEventListener('click', function (e) { set(e.detail && window.matchMedia('(hover: hover)').matches ? true : !dd.classList.contains('open')); });
    dd.addEventListener('mouseenter', function () { if (window.matchMedia('(hover: hover)').matches) set(true); });
    dd.addEventListener('mouseleave', function () { if (window.matchMedia('(hover: hover)').matches) set(false); });
    document.addEventListener('click', function (e) { if (!dd.contains(e.target)) set(false); });
    dd.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set(false); btn.focus(); } });
    dd.addEventListener('focusout', function (e) { if (!dd.contains(e.relatedTarget)) set(false); });
  });

  // Mobile menu: close on Escape and when a link is followed.
  document.querySelectorAll('.mnav').forEach(function (m) {
    m.addEventListener('keydown', function (e) { if (e.key === 'Escape') { m.open = false; m.querySelector('summary').focus(); } });
    m.addEventListener('toggle', function () { document.documentElement.style.overflow = m.open ? 'hidden' : ''; });
  });

  // Enquiry form: compose an email in the visitor's own mail app. Nothing is sent to a server.
  // Service pages link to /contact/#need=<service> (older links used ?need=); tick that service in the form.
  var needMatch = /[#?&]need=([a-z]+)/.exec(location.hash + location.search);
  var need = needMatch && needMatch[1];
  document.querySelectorAll('form[data-enquiry]').forEach(function (form) {
    if (need) {
      var box = form.querySelector('input[name="need"][value="' + need.replace(/[^a-z]/g, '') + '"]');
      if (box) box.checked = true;
    }
    var strings = JSON.parse(form.querySelector('[data-form-strings]').textContent);
    var done = form.querySelector('.form-done');
    var check = function (field) {
      var input = field.querySelector('input, textarea');
      var ok = input.checkValidity() && input.value.trim() !== '';
      if (ok) field.removeAttribute('data-invalid'); else field.setAttribute('data-invalid', '');
      input.setAttribute('aria-invalid', String(!ok));
      return ok;
    };
    var required = Array.prototype.slice.call(form.querySelectorAll('[required]')).map(function (i) { return i.closest('.field'); });
    required.forEach(function (f) {
      var input = f.querySelector('input, textarea');
      var err = f.querySelector('.err');
      if (err) { err.id = input.id + '-err'; input.setAttribute('aria-describedby', err.id); }
      input.addEventListener('blur', function () { if (f.hasAttribute('data-invalid') || input.value) check(f); });
      input.addEventListener('input', function () { if (f.hasAttribute('data-invalid')) check(f); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = required.filter(function (f) { return !check(f); });
      if (bad.length) { bad[0].querySelector('input, textarea').focus(); return; }
      var v = function (n) { var el = form.elements[n]; return el ? el.value.trim() : ''; };
      var needs = Array.prototype.slice.call(form.querySelectorAll('input[name="need"]:checked')).map(function (b) { return strings.needs[b.value]; });
      var L = strings.labels;
      var lines = [
        L.name + ': ' + v('name'),
        L.org + ': ' + (v('organisation') || '-'),
        L.email + ': ' + v('email'),
        '',
        v('message'),
      ];
      if (form.elements.need) lines.splice(3, 0, L.need + ': ' + (needs.join(', ') || '-'));
      var subject = strings.subject + (v('organisation') ? ' · ' + v('organisation') : ' · ' + v('name'));
      window.location.href = 'mailto:' + form.getAttribute('action').replace('mailto:', '') + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
      done.classList.add('show');
      done.focus();
    });
  });

  // Article and pricing widgets (src/posts/widgets.mjs). Values stay on the page: nothing is stored or sent.
  document.querySelectorAll('[data-w]').forEach(function (w) {
    var one = function (q) { return w.querySelector(q); };
    var all = function (q) { return Array.prototype.slice.call(w.querySelectorAll(q)); };
    var num = function (n) { return Math.round(n).toLocaleString('en-US'); };
    var S = one('[data-w-strings]') ? JSON.parse(one('[data-w-strings]').textContent) : {};
    var val = function (id) { return Number(one('[data-in="' + id + '"]').value); };
    var say = function (text) { var m = one('[data-msg]'); if (m.textContent !== text) m.textContent = text; };
    var update;
    all('.w-controls, .w-tabs, .w-result').forEach(function (e) { e.hidden = false; });

    if (w.dataset.w === 'prices') {
      var tabs = all('[data-tab]');
      var current = tabs[0].dataset.tab;
      var pick = function (key, focus) {
        current = key;
        tabs.forEach(function (b) {
          var on = b.dataset.tab === key;
          b.setAttribute('aria-selected', String(on));
          b.tabIndex = on ? 0 : -1;
          if (on && focus) b.focus();
        });
        all('[data-panel]').forEach(function (p) { p.hidden = p.dataset.panel !== key; });
        // Budget range follows the prices on show, starting near the middle.
        var top = Number(one('[data-panel="' + key + '"]').dataset.top);
        var r = one('[data-in="budget"]');
        r.step = top > 100000 ? 5000 : top > 20000 ? 1000 : 200;
        r.min = 0;
        r.max = Math.ceil(top * 1.1 / r.step) * r.step;
        r.value = Math.round(top * 0.4 / r.step) * r.step;
        update();
      };
      all('[data-panel]').forEach(function (p) { p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', 'w-t-' + p.dataset.panel); p.querySelector('h4').hidden = true; });
      tabs.forEach(function (b, i) {
        b.addEventListener('click', function () { pick(b.dataset.tab); });
        b.addEventListener('keydown', function (e) {
          var n = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key];
          if (n !== undefined) { e.preventDefault(); pick(tabs[n].dataset.tab, true); }
        });
      });
      update = function () {
        var budget = val('budget');
        var fit = 0;
        all('[data-panel="' + current + '"] li').forEach(function (li) {
          var ok = Number(li.dataset.price) <= budget;
          if (ok) fit += 1;
          li.classList.toggle('over', !ok);
          li.querySelector('.w-over').hidden = ok;
        });
        say(S.fit.replace('{n}', fit));
      };
      pick(current);
    }

    if (w.dataset.w === 'crm') {
      update = function () {
        var n = val('users'); var y = val('years'); var build = Number(w.dataset.build);
        var v = { hub: 20 * 7.8 * 12 * n * y, sf: 25 * 7.8 * 12 * n * y, custom: build * (1 + 0.15 * y) };
        var top = Math.max(v.hub, v.sf, v.custom);
        var low = Math.min(v.hub, v.sf, v.custom);
        all('[data-row]').forEach(function (li) {
          var x = v[li.dataset.row];
          li.querySelector('[data-val]').textContent = 'HK$' + num(x);
          li.querySelector('.w-track i').style.width = Math.max(1, x / top * 100) + '%';
          li.querySelector('[data-low]').hidden = x !== low;
        });
        say(n <= 2 ? S.free : v.custom === low ? S.custom : S.ready);
      };
    }

    if (w.dataset.w === 'check') {
      update = function () {
        var done = all('input').map(function (i) { return i.checked; });
        var n = done.filter(Boolean).length;
        one('[data-count]').textContent = S.count.replace('{n}', n);
        one('.w-track i').style.width = n / done.length * 100 + '%';
        say(!(done[0] && done[1] && done[2]) ? S.stop : n === done.length ? S.all : S.some);
      };
    }

    if (w.dataset.w === 'time') {
      update = function () {
        var hours = val('mins') * val('staff') * 48 / 60;
        one('[data-total]').textContent = num(hours);
        one('[data-saved]').textContent = num(hours * val('save') / 100);
      };
    }

    var refresh = function () {
      all('[data-in]').forEach(function (i) {
        var text = i.dataset.pre + num(i.value) + i.dataset.unit;
        one('[data-out="' + i.dataset.in + '"]').textContent = text;
        i.setAttribute('aria-valuetext', text);
      });
    };
    var run = update;
    update = function () { run(); refresh(); };
    w.addEventListener('input', update);
    update();
  });
})();
