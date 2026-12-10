/* MinderCare radar website: top bar that always stays visible, Contents panel, current-section highlight, back to top. */
(function () {
  var bar = document.querySelector('.mcbar');
  if (!bar) return;
  var root = document.documentElement;
  var chipNav = bar.querySelector('nav.chips');
  var chips = [].slice.call(bar.querySelectorAll('nav.chips a[href^="#"]'));
  var tocBtn = bar.querySelector('.tocbtn');
  var toc = document.getElementById('toc');
  var tocLinks = toc ? [].slice.call(toc.querySelectorAll('a[href^="#"]')) : [];
  var prog = bar.querySelector('.prog span');

  /* every section the bar or the Contents panel points to, in page order */
  var ids = {}, targets = [];
  chips.concat(tocLinks).forEach(function (a) {
    var id = a.getAttribute('href').slice(1);
    if (id && !ids[id] && document.getElementById(id)) { ids[id] = 1; targets.push(document.getElementById(id)); }
  });
  targets.sort(function (a, b) { return a.compareDocumentPosition(b) & 4 ? -1 : 1; });

  /* back to top */
  var top = document.createElement('a');
  top.className = 'mcn-top'; top.href = '#'; top.setAttribute('aria-label', 'Back to the top of the page');
  top.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V6M6 11l6-6 6 6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Top</span>';
  document.body.appendChild(top);
  top.addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    var first = bar.querySelector('a,button'); if (first) first.focus({ preventScroll: true });
  });

  function barBottom() { return bar.getBoundingClientRect().bottom; }
  function setPad() { root.style.scrollPaddingTop = Math.round(bar.offsetHeight * (parseFloat(bar.style.zoom) || 1) + 12) + 'px'; }

  var current = null;
  function centreChip(a) {
    if (!chipNav || !a) return;
    var left = a.offsetLeft - (chipNav.clientWidth - a.offsetWidth) / 2;
    chipNav.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
  }
  function update() {
    var line = barBottom() + 40, cur = null;
    for (var i = 0; i < targets.length; i++) {
      if (targets[i].getBoundingClientRect().top <= line) cur = targets[i]; else break;
    }
    /* at the very bottom, the last section is the current one */
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 && targets.length) cur = targets[targets.length - 1];
    var id = cur ? cur.id : null;
    if (id !== current) {
      current = id;
      /* chip: the section itself, or the nearest earlier section that has a chip */
      var chipId = null;
      if (cur) {
        var chipIds = chips.map(function (a) { return a.getAttribute('href').slice(1); });
        for (var j = targets.indexOf(cur); j >= 0; j--) if (chipIds.indexOf(targets[j].id) >= 0) { chipId = targets[j].id; break; }
      }
      chips.forEach(function (a) {
        var on = a.getAttribute('href') === '#' + chipId;
        a.classList.toggle('on', on);
        if (on) { a.setAttribute('aria-current', 'location'); centreChip(a); } else a.removeAttribute('aria-current');
      });
      tocLinks.forEach(function (a) {
        var on = a.getAttribute('href') === '#' + id;
        a.classList.toggle('on', on);
        if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
      });
    }
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (prog) prog.style.width = (h > 0 ? Math.min(100, 100 * window.scrollY / h) : 0) + '%';
    top.classList.toggle('show', window.scrollY > 500);
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; update(); }); }
  }, { passive: true });
  window.addEventListener('resize', function () { setPad(); update(); });
  document.addEventListener('mca-change', function () { setPad(); update(); });

  /* Contents panel */
  function openToc(o) {
    if (!toc || !tocBtn) return;
    toc.hidden = !o;
    tocBtn.setAttribute('aria-expanded', String(o));
    bar.classList.toggle('tocopen', o);
    if (o) {
      var on = toc.querySelector('a.on') || toc.querySelector('a');
      if (on) { on.scrollIntoView({ block: 'nearest' }); on.focus({ preventScroll: true }); }
    }
  }
  if (tocBtn && toc) {
    tocBtn.addEventListener('click', function () { openToc(toc.hidden); });
    toc.addEventListener('click', function (e) { if (e.target.closest('a')) openToc(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !toc.hidden) { openToc(false); tocBtn.focus(); } });
    document.addEventListener('click', function (e) { if (!toc.hidden && !bar.contains(e.target)) openToc(false); });
  }

  setPad(); update();
  window.addEventListener('load', function () { setPad(); update(); });
})();
