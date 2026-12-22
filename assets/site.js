/* Byteraft site behaviour. Everything works without this file; it adds tabs, the services menu and the email form. */
(function () {
  'use strict';

  // Header border once the page scrolls.
  var head = document.querySelector('.site-head');
  if (head) {
    var onScroll = function () { head.classList.toggle('scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Services dropdown (desktop).
  document.querySelectorAll('.nav .dd').forEach(function (dd) {
    var btn = dd.querySelector('button');
    var set = function (open) { dd.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); };
    btn.addEventListener('click', function () { set(!dd.classList.contains('open')); });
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

  // Hero workbench tabs (WAI-ARIA tabs pattern).
  document.querySelectorAll('[data-bench]').forEach(function (bench) {
    var tabs = Array.prototype.slice.call(bench.querySelectorAll('[role="tab"]'));
    var caps = JSON.parse(bench.querySelector('[data-bench-caps]').textContent);
    var cap = bench.querySelector('[data-bench-cap]');
    var keys = ['web', 'sys', 'ai', 'ops'];
    var auto = null;
    var select = function (i, focus) {
      tabs.forEach(function (t, j) {
        var on = i === j;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      cap.innerHTML = caps[keys[i]]; // authored at build time, not user input
      if (focus) tabs[i].focus();
    };
    var stop = function () { if (auto) { clearInterval(auto); auto = null; } };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { stop(); select(i); });
      t.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
        if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
        if (e.key === 'Home') n = 0;
        if (e.key === 'End') n = tabs.length - 1;
        if (n !== null) { e.preventDefault(); stop(); select(n, true); }
      });
    });
    // Gentle rotation until the visitor interacts, unless they prefer reduced motion.
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var idx = 0;
      auto = setInterval(function () { idx = (idx + 1) % tabs.length; select(idx); }, 5200);
      bench.addEventListener('pointerenter', stop);
      bench.addEventListener('focusin', stop);
    }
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
})();
