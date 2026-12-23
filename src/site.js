/* Byteraft. The site works without this file: it adds state to the menus, the header button and the phone bar. */
(function () {
  'use strict';
  var all = function (q, el) { return Array.prototype.slice.call((el || document).querySelectorAll(q)); };

  // Menus. The browser opens and closes them (popover); this keeps the buttons' state in step.
  // Browsers without popover get the same behaviour from here.
  var native = 'popover' in HTMLElement.prototype;
  all('[popover]').forEach(function (menu) {
    var buttons = all('[popovertarget="' + menu.id + '"]:not([popovertargetaction])');
    var mark = function (open) { buttons.forEach(function (b) { b.setAttribute('aria-expanded', String(open)); }); };
    if (native) { menu.addEventListener('toggle', function (e) { mark(e.newState === 'open'); }); }
    else {
      var last; var set = function (open) { menu.classList.toggle('is-open', open); mark(open); if (!open && last) last.focus(); };
      all('[popovertarget="' + menu.id + '"]').forEach(function (b) { b.addEventListener('click', function () { var open = !menu.classList.contains('is-open'); if (open) last = b; set(open); }); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('is-open')) set(false); });
      document.addEventListener('click', function (e) { if (menu.classList.contains('is-open') && !menu.contains(e.target) && !e.target.closest('[popovertarget]')) { last = null; set(false); } });
    }
    menu.addEventListener('click', function (e) { if (e.target.closest('a') && native) menu.hidePopover(); });
  });

  // A long list of sources is two or three phone screens: there it starts folded.
  if (window.matchMedia && matchMedia('(max-width:860px)').matches) all('.asrc details').forEach(function (d) { d.open = false; });

  // One contact action in view at a time: the header's button turns solid, and the phone bar appears, only while the
  // page's own button and the enquiry form are off the screen.
  var stub = document.querySelector('.stub'); var bar = document.querySelector('.pbar');
  var first = document.querySelector('main .first'); var form = document.querySelector('.slipform');
  if ('IntersectionObserver' in window && stub) {
    var seen = new Map();
    var show = function () { var a = !!seen.get(first); var f = !!seen.get(form); stub.classList.toggle('past', !a && !f); if (bar) bar.classList.toggle('off', a || f); };
    var io = new IntersectionObserver(function (list) { list.forEach(function (x) { seen.set(x.target, x.isIntersecting); }); show(); }, { rootMargin: '0px 0px -8% 0px' });
    [first, form].forEach(function (e) { if (e) io.observe(e); });
    if (!first && !form) show();
  }
})();
