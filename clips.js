/* MinderCare radar website: light clips play on their own (no sound) while on screen; each has a pause / play button.
   People who ask their device for less motion see the still picture until they press play. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  [].forEach.call(document.querySelectorAll('.clip'), function (f) {
    var v = f.querySelector('video'), b = f.querySelector('.vbtn'), held = reduce, seen = false;
    if (!v || !b) return;
    v.muted = true;
    function sync() {
      var on = !v.paused;
      b.classList.toggle('playing', on);
      b.setAttribute('aria-label', (on ? 'Pause' : 'Play') + ' the clip: ' + (f.getAttribute('data-name') || ''));
    }
    function toggle() {
      if (v.paused) { held = false; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else { held = true; v.pause(); }
    }
    b.addEventListener('click', toggle);
    v.addEventListener('click', toggle);
    v.addEventListener('play', sync); v.addEventListener('pause', sync);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          seen = e.isIntersecting;
          if (seen && !held) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
          if (!seen && !v.paused) v.pause();
        });
      }, { threshold: 0.35 }).observe(v);
    } else if (!held) { v.play(); }
    sync();
  });
})();
