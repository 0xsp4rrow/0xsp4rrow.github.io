(function () {
  'use strict';
  var root = document.documentElement;
  var $ = function (s) { return document.querySelector(s); };

  /* language */
  function setLang(lang) {
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-en]').forEach(function (el) {
      var v = el.getAttribute('data-' + lang);
      if (v != null) el.innerHTML = v;
    });
    var l = $('#langLabel'); if (l) l.textContent = lang === 'ar' ? 'EN' : 'AR';
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }
  var saved = null; try { saved = localStorage.getItem('lang'); } catch (e) {}
  if (saved === 'ar') setLang('ar');
  var lt = $('#langToggle');
  if (lt) lt.addEventListener('click', function () { setLang(root.lang === 'ar' ? 'en' : 'ar'); });

  /* menu */
  var mt = $('#menuToggle'), nl = $('#navLinks');
  if (mt && nl) {
    mt.addEventListener('click', function () {
      var o = nl.classList.toggle('open'); mt.setAttribute('aria-expanded', o);
    });
    nl.addEventListener('click', function (e) {
      if (e.target.closest('a')) { nl.classList.remove('open'); mt.setAttribute('aria-expanded', 'false'); }
    });
  }

  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();

  /* progress + active nav */
  var bar = $('#progress');
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
  var secs = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  function onScroll() {
    var h = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')';
    var cur = -1;
    secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < innerHeight * 0.4) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle('active', i === cur); });
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* particles */
  var c = $('#stars');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (c && c.getContext && !reduce) {
    var ctx = c.getContext('2d'), W = 0, H = 0, pts = [], raf, visible = true;
    function size() {
      var w = c.clientWidth, dpr = Math.min(devicePixelRatio || 1, 2);
      if (w === W && c.height === Math.round(c.clientHeight * dpr)) return;
      W = w; H = c.clientHeight;
      c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(90, W * H / 14000)); pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, r: Math.random() * 1.4 + .4 });
    }
    function frame() {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i]; p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0; if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        ctx.fillStyle = 'rgba(190,170,255,.7)'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < 12000) { ctx.strokeStyle = 'rgba(155,123,255,' + (0.16 * (1 - d / 12000)) + ')'; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
        }
      }
      if (visible) raf = requestAnimationFrame(frame);
    }
    size(); frame();
    addEventListener('resize', size);
    new IntersectionObserver(function (e) {
      visible = e[0].isIntersecting;
      if (visible) { cancelAnimationFrame(raf); frame(); }
    }).observe(c);
  }


  /* contact form (only if enabled) */
  var f = $('#contactForm');
  if (f) f.addEventListener('submit', function (e) {
    e.preventDefault();
    var st = $('#formStatus'), ar = root.lang === 'ar';
    if (f.action.indexOf('YOUR_FORM_ID') > -1) { st.textContent = ar ? 'النموذج غير مفعّل بعد.' : 'Form is not enabled yet.'; return; }
    st.textContent = ar ? 'جارٍ الإرسال…' : 'Sending…';
    fetch(f.action, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(f))) })
      .then(function (r) { if (!r.ok) throw 0; f.reset(); st.textContent = ar ? 'تم الإرسال، شكرًا!' : 'Sent — thanks!'; })
      .catch(function () { st.textContent = ar ? 'حصل خطأ، جرّب تاني أو ابعت إيميل.' : 'Something went wrong — try email instead.'; });
  });
})();
