/* Coaching page: "three shifts" carousel */
(function () {
  var car = document.querySelector('.coach-carousel');
  if (!car) return;
  var track = car.querySelector('.coach-track');
  var slides = Array.prototype.slice.call(track.querySelectorAll('.coach-step'));
  var dots = Array.prototype.slice.call(car.querySelectorAll('.coach-dot'));
  var prev = car.querySelector('[data-dir="-1"]'), next = car.querySelector('[data-dir="1"]');
  var countN = car.querySelector('.coach-count-n');
  var current = 0;

  function go(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    track.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: 'smooth' });
  }
  function sync() {
    var x = track.scrollLeft, best = 0, d = Infinity;
    slides.forEach(function (s, i) { var dd = Math.abs(s.offsetLeft - slides[0].offsetLeft - x); if (dd < d) { d = dd; best = i; } });
    if (best === current && countN.textContent === String(best + 1)) return;
    current = best;
    countN.textContent = best + 1;
    dots.forEach(function (b, i) { b.setAttribute('aria-selected', i === best ? 'true' : 'false'); });
    slides.forEach(function (s, i) { if (i === best) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true'); });
    prev.disabled = best === 0;
    next.disabled = best === slides.length - 1;
  }
  prev.addEventListener('click', function () { go(current - 1); });
  next.addEventListener('click', function () { go(current + 1); });
  dots.forEach(function (b, i) { b.addEventListener('click', function () { go(i); }); });
  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(current - 1); }
  });
  var t; track.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(sync, 60); }, { passive: true });
  window.addEventListener('resize', function () { go(current); });
  current = -1; sync();
})();
