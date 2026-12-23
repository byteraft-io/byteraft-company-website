/* Byteraft. The site works without this file: the browser opens and closes the menu by itself (popover). This adds the
   state of its buttons, opening by pointing at "services", and the same behaviour for browsers without popover. */
(function () {
  'use strict';
  var menu = document.getElementById('menu'); if (!menu) return;
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[popovertarget="menu"]')); var native = 'popover' in HTMLElement.prototype;
  var isOpen = function () { return native ? menu.matches(':popover-open') : menu.classList.contains('is-open'); };
  var mark = function (open) { buttons.forEach(function (b) { b.setAttribute('aria-expanded', String(open)); }); };
  var set = function (open) { if (open === isOpen()) return; if (native) { if (open) menu.showPopover(); else menu.hidePopover(); } else { menu.classList.toggle('is-open', open); mark(open); } };
  if (native) menu.addEventListener('toggle', function (e) { mark(e.newState === 'open'); });
  else {
    buttons.forEach(function (b) { b.addEventListener('click', function () { set(!isOpen()); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    document.addEventListener('click', function (e) { if (!menu.contains(e.target) && !e.target.closest('[popovertarget]')) set(false); });
  }
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });

  // With a mouse the menu also opens by pointing at the button. A click then keeps it open instead of closing it at once.
  var top = document.querySelector('.nb'); var mouse = window.matchMedia ? matchMedia('(hover:hover) and (min-width:1000px)') : { matches: false };
  if (top) {
    var timer; var pointed = false;
    var later = function (open, ms) { clearTimeout(timer); if (mouse.matches) timer = setTimeout(function () { if (open && !isOpen()) pointed = true; if (open || pointed) set(open); if (!open) pointed = false; }, ms); };
    top.addEventListener('mouseenter', function () { later(true, 90); }); menu.addEventListener('mouseenter', function () { clearTimeout(timer); });
    top.addEventListener('mouseleave', function () { later(false, 260); }); menu.addEventListener('mouseleave', function () { later(false, 260); });
    top.addEventListener('click', function (e) { if (pointed && isOpen()) { e.preventDefault(); pointed = false; } });
  }
  // the menu fills the phone's screen: when the window grows or shrinks past that size, it closes
  if (mouse.addEventListener) mouse.addEventListener('change', function () { set(false); });
})();
