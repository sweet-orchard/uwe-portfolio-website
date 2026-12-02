(function () {
  var overlay = document.getElementById('menu');
  var open = document.querySelector('.menu-btn');
  var close = overlay && overlay.querySelector('.menu-close');
  if (!overlay || !open || !close) return;
  function set(state) {
    overlay.classList.toggle('open', state);
    open.setAttribute('aria-expanded', String(state));
    document.body.style.overflow = state ? 'hidden' : '';
  }
  open.addEventListener('click', function () { set(true); });
  close.addEventListener('click', function () { set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  window.matchMedia('(min-width: 901px)').addEventListener('change', function (m) { if (m.matches) set(false); });
})();
