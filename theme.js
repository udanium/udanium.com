/* Shared header behavior: mobile menu, appearance toggle, selected nav state */
(function () {
  var root = document.documentElement;

  // Appearance (PROPOSED dark mode) — remembered per browser when storage is available
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var saved = store('ug-theme');
  if (saved === 'dark') root.setAttribute('data-theme', 'dark');
  var toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.setAttribute('aria-pressed', root.getAttribute('data-theme') === 'dark' ? 'true' : 'false');
    toggle.addEventListener('click', function () {
      var dark = root.getAttribute('data-theme') !== 'dark';
      if (dark) root.setAttribute('data-theme', 'dark'); else root.removeAttribute('data-theme');
      toggle.setAttribute('aria-pressed', dark ? 'true' : 'false');
      store('ug-theme', dark ? 'dark' : 'light');
    });
  }

  // Mobile menu
  var nav = document.querySelector('.site-nav');
  var navBtn = document.querySelector('.nav-toggle');
  if (nav && navBtn) {
    navBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      navBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('.nav-links a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); navBtn.setAttribute('aria-expanded', 'false'); });
    });
  }

  // Selected state
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[data-nav]'));
  function select(key) {
    links.forEach(function (a) {
      if (a.getAttribute('data-nav') === key) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }
  var fixed = document.body.getAttribute('data-nav');
  if (fixed) { select(fixed); return; }

  // Homepage: follow the section in view
  // Each [data-spy] block lights up its nav item (Work covers case studies, featured and the capability
  // matrix). The current block is the last one whose top has passed a line just under the header.
  var sections = Array.prototype.slice.call(document.querySelectorAll('[data-spy]'));
  if (!sections.length) return;
  var ticking = false;
  function update() {
    ticking = false;
    var line = 200, current = null;
    sections.forEach(function (s) {
      var r = s.getBoundingClientRect();
      if (r.top <= line && r.bottom > 60) current = s.getAttribute('data-spy');
    });
    select(current);
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', update);
  document.addEventListener('click', function () { setTimeout(update, 500); });
  update();
})();
