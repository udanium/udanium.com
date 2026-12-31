/* Homepage interactions: collapsible sections, service modals, playbook lightbox */
(function () {
  // ---- Collapsible sections (Case Studies: open by default; Capability Matrix: closed) ----
  function collapsible(container, btn, body) {
    if (!container || !btn || !body) return;
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      container.setAttribute('data-open', open ? 'true' : 'false');
      if (open) body.removeAttribute('inert'); else body.setAttribute('inert', '');
    });
  }
  collapsible(document.querySelector('.cases-panel'), document.querySelector('.cases-toggle'), document.getElementById('cases-body'));
  var cap = document.querySelector('.capability');
  if (cap) cap.setAttribute('data-open', 'false');
  collapsible(cap, document.querySelector('.capability-btn'), document.getElementById('matrix-body'));

  // Leadership, Writing, Approach: collapsed by default; nav links open their section
  ['leadership', 'writing', 'approach'].forEach(function (id) {
    var sec = document.getElementById(id);
    if (!sec) return;
    var btn = sec.querySelector('.sec-toggle'), body = document.getElementById(id + '-body');
    collapsible(sec, btn, body);
    function openSec() { if (btn && btn.getAttribute('aria-expanded') !== 'true') btn.click(); }
    document.querySelectorAll('a[href="#' + id + '"]').forEach(function (a) { a.addEventListener('click', openSec); });
    if (location.hash === '#' + id) openSec();
  });

  // ---- Case study eras (Enterprise first) ----
  var eraTabs = Array.prototype.slice.call(document.querySelectorAll('[data-era]'));
  function showEra(btn, focus) {
    eraTabs.forEach(function (t) {
      var on = t === btn;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      var pane = document.getElementById(t.getAttribute('aria-controls'));
      if (pane) pane.hidden = !on;
    });
    if (focus) btn.focus();
  }
  eraTabs.forEach(function (t, k) {
    t.addEventListener('click', function () { showEra(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); showEra(eraTabs[(k + (e.key === 'ArrowRight' ? 1 : eraTabs.length - 1)) % eraTabs.length], true); }
    });
  });

  // ---- Dialog helpers ----
  function wire(dialog) {
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog || e.target.closest('[data-close]')) dialog.close();
    });
    dialog.addEventListener('close', function () {
      document.documentElement.classList.remove('dialog-open');
      if (dialog._opener) dialog._opener.focus();
    });
  }
  function open(dialog, opener) {
    dialog._opener = opener || null;
    document.documentElement.classList.add('dialog-open');
    if (dialog.showModal) dialog.showModal(); else dialog.setAttribute('open', '');
  }

  // ---- Service card modals ----
  var modal = document.getElementById('service-modal');
  if (modal) {
    wire(modal);
    var body = modal.querySelector('.modal-body');
    document.querySelectorAll('[data-modal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tpl = document.getElementById(btn.getAttribute('data-modal'));
        if (!tpl) return;
        body.innerHTML = '';
        body.appendChild(tpl.content.cloneNode(true));
        open(modal, btn);
        modal.scrollTop = 0;
      });
    });
  }

  // ---- Playbook lightbox ----
  var lb = document.getElementById('play-lightbox');
  if (lb) {
    wire(lb);
    var plays = [
      { t: '4E Strategies: Evolve · Enhance · Expand · Envision', a: 'Play 1 slide: Are we evolving existing functionality, enhancing what is there now, expanding for a new market or envisioning a new product?' },
      { t: 'FADE: Facts · Assumptions · Dependencies · Expectations', a: 'Play 2 slide: questions for what we know, assumptions to validate, dependencies to account for and stakeholder expectations for success.' },
      { t: 'Humanize: dramatize the situation', a: 'Play 3 slide: a cast-of-characters map of actors, scenes and artifacts for process discovery.' },
      { t: 'Model the system relationships', a: 'Play 4 slide: an object model linking role, primary objects, actions and outputs within contexts, configurations and permissions.' },
      { t: 'Learn more, faster: build in customer feedback loops', a: 'Play 5 slide: two linked loops, Cadence for short-term feedback and Tapestry for long-term strategic insights.' }
    ];
    var img = lb.querySelector('img'), count = lb.querySelector('.lb-count'), title = lb.querySelector('.lb-title');
    var current = 0;
    function show(i) {
      current = (i + plays.length) % plays.length;
      img.src = 'assets/home/esp-play' + (current + 1) + '.webp';
      img.alt = plays[current].a;
      count.textContent = 'PLAY ' + (current + 1) + ' / ' + plays.length;
      title.textContent = plays[current].t;
    }
    document.querySelectorAll('[data-play]').forEach(function (btn) {
      btn.addEventListener('click', function () { show(parseInt(btn.getAttribute('data-play'), 10) - 1); open(lb, btn); });
    });
    lb.querySelector('.lb-prev').addEventListener('click', function () { show(current - 1); });
    lb.querySelector('.lb-next').addEventListener('click', function () { show(current + 1); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
    });
  }
})();

/* "More AI work" link opens the Capability Matrix before scrolling to it */
(function () {
  var link = document.querySelector('a[href="#capabilities"]');
  var btn = document.querySelector('.capability-btn');
  if (!link || !btn) return;
  link.addEventListener('click', function () { if (btn.getAttribute('aria-expanded') !== 'true') btn.click(); });
})();

/* Selected work: filter tiles by Enterprise / AI products */
(function () {
  var btns = Array.prototype.slice.call(document.querySelectorAll('.work-filters button'));
  var tiles = Array.prototype.slice.call(document.querySelectorAll('.work-tile'));
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-filter');
      btns.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      tiles.forEach(function (t) { t.hidden = !(f === 'all' || t.getAttribute('data-cat') === f); });
    });
  });
})();
