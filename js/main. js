/* ============================================================
   Sparrow Portfolio — main.js
   Handles: theme, language (EN/AR + RTL), mobile menu,
            year, RootforgeCTF notify form.
   ============================================================ */

(function () {
  'use strict';

  /* ---------- THEME ---------- */
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    root.setAttribute('data-theme', savedTheme);
  } else if (
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: light)').matches
  ) {
    root.setAttribute('data-theme', 'light');
  }

  themeBtn &&
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
    });

  /* ---------- LANGUAGE (EN / AR) ---------- */
  const langBtn = document.getElementById('langToggle');
  const langLabel = document.getElementById('langLabel');

  // Snapshot the original (EN) content of every translatable element once.
  const translatable = Array.from(document.querySelectorAll('[data-en]'));
  translatable.forEach((el) => {
    el.setAttribute('data-en', el.innerHTML);
    if (!el.getAttribute('data-ar')) el.setAttribute('data-ar', el.innerHTML);
  });

  function applyLang(lang) {
    const isAr = lang === 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';

    translatable.forEach((el) => {
      const val = el.getAttribute('data-' + lang);
      if (val != null) el.innerHTML = val;
    });

    // Translate placeholders
    document.querySelectorAll('[data-placeholder-en]').forEach((el) => {
      el.setAttribute('placeholder', el.getAttribute('data-placeholder-' + lang) || '');
    });

    // Update toggle button label (shows the OTHER language)
    if (langLabel) langLabel.textContent = isAr ? 'EN' : 'AR';

    localStorage.setItem('lang', lang);
  }

  // Initialize from storage (default: English)
  const savedLang = localStorage.getItem('lang') || 'en';
  applyLang(savedLang);

  langBtn &&
    langBtn.addEventListener('click', () => {
      const cur = document.documentElement.lang === 'ar' ? 'ar' : 'en';
      applyLang(cur === 'ar' ? 'en' : 'ar');
    });

  /* ---------- MOBILE MENU ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      })
    );
  }

  /* ---------- YEAR ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- ROOTFORGECTF NOTIFY (placeholder) ---------- */
  const notifyForm = document.getElementById('notifyForm');
  if (notifyForm) {
    notifyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = notifyForm.email.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!valid) {
        alert(document.documentElement.lang === 'ar'
          ? 'من فضلك أدخل بريد إلكتروني صحيح.'
          : 'Please enter a valid email.');
        return;
      }
      // TODO: connect to a real endpoint (Formspree / Buttondown / etc.)
      alert(document.documentElement.lang === 'ar'
        ? 'شكرًا! هنبلغك أول ما RootforgeCTF يطلق.'
        : "Thanks! You'll be notified when RootforgeCTF launches.");
      notifyForm.reset();
    });
  }
})();
