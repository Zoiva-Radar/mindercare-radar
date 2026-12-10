/* MinderCare radar website: text size, colour view, line spacing, read aloud, print. Settings kept on this device. */
(function () {
  var KEY = 'mcr-a11y', root = document.documentElement;
  var S = { size: 0, view: 'std', space: 0, speak: 0 };
  try { var saved = JSON.parse(localStorage.getItem(KEY) || '{}'); for (var k in saved) S[k] = saved[k]; } catch (e) {}
  var SIZES = [1, 1.15, 1.3, 1.5];
  var css = '' +
    '.mca-fab{flex:none;width:44px;height:44px;display:inline-grid;place-items:center;background:#fff;color:#002D6B;border:1.5px solid #DADDF0;border-radius:50%;padding:0;cursor:pointer}' +
    '.mca-fab:hover{background:#F3F5FA}.mca-fab[aria-expanded=true]{background:#002D6B;color:#fff;border-color:#002D6B}.mca-fab svg{stroke:currentColor}' +
    '.mca-fab svg{width:24px;height:24px}' +
    '.mca-fab.float{position:fixed;right:16px;bottom:16px;z-index:1000;width:52px;height:52px;background:#C32890;color:#fff;border:0;box-shadow:0 4px 16px rgba(0,45,107,.3)}' +
    '.mca-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}' +
    '.mca-panel{position:fixed;right:16px;bottom:78px;z-index:1000;width:min(360px,calc(100vw - 32px));max-height:calc(100vh - 100px);overflow:auto;background:#fff;color:#0B2354;border-radius:18px;box-shadow:0 8px 32px rgba(0,45,107,.3);padding:18px;font:500 17px/1.4 Manrope,Arial,sans-serif;display:none}' +
    '.mca-panel.open{display:block}' +
    '.mca-panel h4{font:800 18px Manrope,Arial,sans-serif;color:#002D6B;margin:0 0 8px}' +
    '.mca-panel .grp{margin-bottom:16px}' +
    '.mca-row{display:grid;grid-template-columns:1fr 1fr;gap:8px}' +
    '.mca-row.four{grid-template-columns:repeat(4,1fr)}' +
    '.mca-b{border:2px solid #DADDF0;background:#F3F5FA;color:#002D6B;border-radius:12px;padding:10px 8px;font:700 16px Manrope,Arial,sans-serif;cursor:pointer;min-height:48px}' +
    '.mca-b[aria-pressed=true]{border-color:#C32890;background:#fff;box-shadow:inset 0 0 0 1px #C32890}' +
    '.mca-x{position:absolute;right:10px;top:8px;border:0;background:none;font:700 26px Manrope,Arial,sans-serif;color:#002D6B;cursor:pointer;width:44px;height:44px}' +
    '.mca-skip{position:absolute;left:-9999px;top:8px;z-index:2000;background:#fff;color:#002D6B;padding:10px 14px;border-radius:8px;font-weight:700}' +
    '.mca-skip:focus{left:8px}' +
    ':focus-visible{outline:3px solid #C32890!important;outline-offset:3px}' +
    '@media (max-width:640px){html.big header.top .t{display:none}}' +
    '@media print{.mca-fab,.mca-panel,.mca-skip,.mcbar,.mcn-top{display:none!important}html{--fs:1!important}}' +
    '@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto!important}}' +
    /* greyscale */
    'html.v-grey body>*:not(.mca-panel):not(.mca-fab){filter:grayscale(1)}' +
    /* line spacing */
    'html.sp body{line-height:1.85!important;letter-spacing:.02em;word-spacing:.08em}html.sp p,html.sp li{margin-bottom:.5em}' +
    /* lighter view: navy blocks become light */
    'html.v-light header,html.v-light header.top,html.v-light .hero,html.v-light .sechead,html.v-light .contact,html.v-light .card.contact{background:#EEF2FA!important;color:#002D6B!important}' +
    'html.v-light header h1,html.v-light .hero h1,html.v-light .sechead h2,html.v-light .contact h2,html.v-light header .t,html.v-light header p,html.v-light .hero p,html.v-light .sechead p,html.v-light .contact a,html.v-light .contact .mail,html.v-light .contact .big{color:#002D6B!important}' +
    'html.v-light .pink,html.v-light header h1 span,html.v-light .sechead .n,html.v-light .contact .big span,html.v-light .contact b{color:#C32890!important}' +
    'html.v-light .mcbar,html.v-light header.mcbar{background:#fff!important}' +
    '' +
    '' +
    'html.v-light .panel{background:#FAFBFE!important}' +
    /* lighter colours only: the cover picture has a thin navy edge that blends in on navy; show the trimmed copy instead */
    'html.v-light .hero .art{background:#fff url(img/cover_art_light.jpg?v=2) center/cover no-repeat}html.v-light .hero .art img{opacity:0}' +
    /* high contrast */
    'html.v-hc body{background:#fff!important;color:#000!important}' +
    'html.v-hc header,html.v-hc header.top,html.v-hc .hero,html.v-hc .sechead,html.v-hc .contact,html.v-hc .card.contact{background:#000!important;color:#fff!important}' +
    'html.v-hc header *,html.v-hc .hero *,html.v-hc .sechead *,html.v-hc .contact *{color:#fff!important}' +
    'html.v-hc .pink,html.v-hc header h1 span,html.v-hc .sechead .n,html.v-hc .contact b{color:#FFE600!important}' +
    'html.v-hc .card,html.v-hc details.qa,html.v-hc .light,html.v-hc .tip{background:#fff!important;color:#000!important;border:2px solid #000!important;box-shadow:none!important}' +
    'html.v-hc .contact .alert,html.v-hc .contact .warn{background:#fff!important}html.v-hc .contact .alert *,html.v-hc .contact .warn *{color:#000!important}' +
    'html.v-hc .panel,html.v-hc main{background:#fff!important}' +
    'html.v-hc h2,html.v-hc h3,html.v-hc b,html.v-hc summary,html.v-hc .card *{color:#000!important}' +
    'html.v-hc a{color:#0000C8!important;text-decoration:underline!important}html.v-hc header a,html.v-hc .contact a{color:#fff!important}' +
    'html.v-hc .guidebtn{background:#000!important;color:#fff!important}' +
    'html.v-hc .mcbar,html.v-hc header.mcbar.top{background:#fff!important;border-bottom:3px solid #000}html.v-hc .mcbar *{color:#000!important}html.v-hc .mcbar .tocbtn{background:#000!important;border:2px solid #000!important}html.v-hc .mcbar .tocbtn,html.v-hc .mcbar .tocbtn *{color:#fff!important}html.v-hc .mca-fab{background:#fff!important;border:2px solid #000!important;color:#000!important}' +
    'html.v-hc .mcbar .prog span{background:#000!important}' +
    'html.v-hc .toc{background:#fff!important;border:2px solid #000}html.v-hc .mcbar .toc a{color:#000!important;text-decoration:none!important}html.v-hc .toc a.on{background:#FFE600!important}html.v-hc .mcbar .toc .n{background:#000!important;color:#fff!important}' +
    'html.v-hc .mcn-top{background:#000!important;border:2px solid #fff}html.v-hc .mcn-top,html.v-hc .mcn-top *{color:#fff!important;text-decoration:none!important}';
  css += '.say{display:none}' +
    'html.speak .say{display:inline-grid;place-items:center;vertical-align:middle;width:44px;height:44px;margin:-6px 0 -6px 10px;border-radius:50%;border:2px solid #C32890;background:#fff;cursor:pointer;padding:0;flex:none}' +
    'html.speak .say::before{content:"";width:24px;height:24px;background:#C32890;-webkit-mask:url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"/></svg>') + '") center/contain no-repeat;mask:url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"/></svg>') + '") center/contain no-repeat}' +
    'html.speak .say:hover{background:#FBEAF4}' +
    'html.speak .say.playing{background:#C32890;animation:mca-pulse 1.4s ease-in-out infinite}html.speak .say.playing::before{width:14px;height:14px;background:#fff;-webkit-mask:none;mask:none;border-radius:2px}' +
    '@keyframes mca-pulse{0%,100%{box-shadow:0 0 0 0 rgba(195,40,144,.45)}50%{box-shadow:0 0 0 8px rgba(195,40,144,0)}}' +
    '@media (prefers-reduced-motion:reduce){html.speak .say.playing{animation:none}}' +
    '.mca-reading{outline:3px solid #C32890;outline-offset:6px;border-radius:12px}' +
    '.sechead .say,.contact .say{border-color:#fff}' +
    'details.qa .ans .say{float:right;margin:0 0 6px 12px}' +
    '.mca-note{font-size:14px;color:#4A5670;margin:6px 2px 0;line-height:1.35}' +
    'html.v-hc .say{border-color:#000!important}html.v-hc .say::before{background:#000!important}html.v-hc .say.playing{background:#000!important}html.v-hc .say.playing::before{background:#fff!important}' +
    '@media print{.say{display:none!important}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function apply() {
    root.classList.remove('v-light', 'v-grey', 'v-hc');
    if (S.view !== 'std') root.classList.add('v-' + S.view);
    root.classList.toggle('sp', !!S.space);
    root.classList.toggle('speak', !!S.speak);
    if (!S.speak) stopReading();
    /* Bigger text: every font size on the pages is written as calc(Npx * var(--fs)), so only the text grows
       and the page reflows to the screen width: nothing goes off the side, on phones or monitors. */
    root.style.setProperty('--fs', String(SIZES[S.size]));
    root.classList.toggle('big', S.size >= 2);
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
    try { document.dispatchEvent(new CustomEvent('mca-change')); } catch (e) {}
    if (panel) panel.querySelectorAll('[data-k]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(String(S[b.dataset.k]) === b.dataset.v));
    });
  }

  /* read aloud: recorded natural voice, one section at a time */
  var player = null, playingBtn = null;
  function stopReading() {
    if (player) { player.pause(); player.removeAttribute('src'); player.load(); }
    if (playingBtn) {
      playingBtn.classList.remove('playing');
      playingBtn.setAttribute('aria-label', playingBtn.getAttribute('aria-label').replace(/^Stop reading:/, 'Listen to this section:'));
      var tg = document.getElementById(playingBtn.dataset.target); if (tg) tg.classList.remove('mca-reading');
    }
    playingBtn = null;
  }
  function playSection(btn) {
    if (playingBtn === btn) { stopReading(); return; }
    stopReading();
    player = player || new Audio();
    player.onended = stopReading; player.onerror = stopReading;
    player.src = btn.dataset.src;
    var p = player.play(); if (p && p.catch) p.catch(stopReading);
    playingBtn = btn; btn.classList.add('playing');
    btn.setAttribute('aria-label', btn.getAttribute('aria-label').replace(/^Listen to this section:/, 'Stop reading:'));
    var tg = document.getElementById(btn.dataset.target); if (tg) tg.classList.add('mca-reading');
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.say'); if (!b) return;
    e.preventDefault(); e.stopPropagation(); playSection(b);
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && playingBtn) stopReading(); });

  var panel;
  function build() {
    var main = document.querySelector('main') || document.querySelector('section.sec') || document.body;
    if (main && !main.id) main.id = 'content';
    var skip = document.createElement('a'); skip.className = 'mca-skip'; skip.href = '#' + main.id; skip.textContent = 'Skip to the content';
    document.body.insertBefore(skip, document.body.firstChild);

    var fab = document.createElement('button');
    var slot = document.querySelector('.mca-slot');
    fab.className = slot ? 'mca-fab' : 'mca-fab float'; fab.type = 'button'; fab.setAttribute('aria-expanded', 'false'); fab.setAttribute('aria-controls', 'mca-panel');
    fab.title = 'Accessibility: text size and colours';
    fab.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg><span class="mca-sr">Accessibility: text size and colours</span>';
    panel = document.createElement('div');
    panel.className = 'mca-panel'; panel.id = 'mca-panel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Text size and colours');
    panel.innerHTML =
      '<button class="mca-x" type="button" aria-label="Close">&times;</button>' +
      '<div class="grp"><h4>Text size</h4><div class="mca-row four">' +
      '<button class="mca-b" data-k="size" data-v="0" style="font-size:15px">A</button>' +
      '<button class="mca-b" data-k="size" data-v="1" style="font-size:18px">A</button>' +
      '<button class="mca-b" data-k="size" data-v="2" style="font-size:22px">A</button>' +
      '<button class="mca-b" data-k="size" data-v="3" style="font-size:26px">A</button></div></div>' +
      '<div class="grp"><h4>Colours</h4><div class="mca-row">' +
      '<button class="mca-b" data-k="view" data-v="std">Standard</button>' +
      '<button class="mca-b" data-k="view" data-v="light">Lighter</button>' +
      '<button class="mca-b" data-k="view" data-v="grey">Greyscale</button>' +
      '<button class="mca-b" data-k="view" data-v="hc">High contrast</button></div></div>' +
      '<div class="grp"><h4>Line spacing</h4><div class="mca-row">' +
      '<button class="mca-b" data-k="space" data-v="0">Normal</button>' +
      '<button class="mca-b" data-k="space" data-v="1">Wider</button></div></div>' +
      '<div class="grp"><h4>Read aloud</h4><div class="mca-row">' +
      '<button class="mca-b" data-k="speak" data-v="0">Off</button>' +
      '<button class="mca-b" data-k="speak" data-v="1">On</button></div>' +
      '<p class="mca-note">When it is on, a speaker button appears next to each section. Tap it to hear that section.</p></div>' +
      '<div class="grp" style="margin-bottom:6px"><h4>More</h4><div class="mca-row">' +
      '<button class="mca-b" type="button" id="mca-print" style="grid-column:1/-1">Print</button></div>' +
      '<button class="mca-b" type="button" id="mca-reset" style="width:100%;margin-top:8px;background:#fff">Reset to standard</button></div>';
    document.body.appendChild(panel);
    if (slot) slot.appendChild(fab); else document.body.appendChild(fab);

    function place() {
      if (!slot) return;
      var r = fab.getBoundingClientRect();
      panel.style.top = Math.round(r.bottom + 10) + 'px'; panel.style.bottom = 'auto';
      panel.style.right = Math.max(8, Math.round(window.innerWidth - r.right)) + 'px';
      panel.style.maxHeight = 'calc(100vh - ' + Math.round(r.bottom + 24) + 'px)';
    }
    function toggle(o) {
      if (o) place();
      panel.classList.toggle('open', o); fab.setAttribute('aria-expanded', String(o));
      if (o) { var f = panel.querySelector('.mca-b[aria-pressed=true]') || panel.querySelector('.mca-b'); if (f) f.focus({ preventScroll: true }); }
    }
    window.addEventListener('resize', function () { if (panel.classList.contains('open')) place(); });
    document.addEventListener('click', function (e) { if (panel.classList.contains('open') && !panel.contains(e.target) && !fab.contains(e.target)) toggle(false); });
    fab.addEventListener('click', function () { toggle(!panel.classList.contains('open')); });
    panel.querySelector('.mca-x').addEventListener('click', function () { toggle(false); fab.focus(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });
    panel.querySelectorAll('[data-k]').forEach(function (b) {
      b.type = 'button';
      b.addEventListener('click', function () { var v = b.dataset.v; S[b.dataset.k] = /^\d+$/.test(v) ? +v : v; apply(); });
    });
    panel.querySelector('#mca-print').addEventListener('click', function () { toggle(false); window.print(); });
    panel.querySelector('#mca-reset').addEventListener('click', function () { S = { size: 0, view: 'std', space: 0, speak: 0 }; apply(); });

    apply();
  }
  apply();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
