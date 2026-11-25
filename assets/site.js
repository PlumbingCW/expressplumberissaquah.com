(function () {
  document.documentElement.classList.remove('no-js');
  var h = document.getElementById('hamburger'), d = document.getElementById('mob-drawer'),
      o = document.getElementById('mob-overlay'), c = document.getElementById('drawer-close');
  function setMenu(open) {
    if (!d) return;
    d.classList.toggle('is-open', open); o.classList.toggle('is-open', open);
    h.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open && c) c.focus(); else if (h) h.focus();
  }
  if (h) { h.addEventListener('click', function () { setMenu(!d.classList.contains('is-open')); }); }
  if (c) c.addEventListener('click', function () { setMenu(false); });
  if (o) o.addEventListener('click', function () { setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && d && d.classList.contains('is-open')) setMenu(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 768 && d && d.classList.contains('is-open')) setMenu(false); });
  var heads = document.querySelectorAll('.acc-head:not(.factor-head)');
  Array.prototype.forEach.call(heads, function (b) {
    b.addEventListener('click', function () {
      var item = b.parentNode, open = !item.classList.contains('open');
      item.classList.toggle('open', open);
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      var p = b.querySelector('.plus'); if (p) p.textContent = open ? '−' : '+';
    });
  });
})();
