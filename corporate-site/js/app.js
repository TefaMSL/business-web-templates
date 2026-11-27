/* ==========================================================================
   Nova Holdings — Zero-Dependency Interactive Engine
   Handles: AR/EN Bilingual + RTL, Dark/Light Theme, Mobile Nav, Scroll Reveal,
   KPI Counters, Portfolio Filters, Case Study & Consultation Modals, FAQ, Forms
   ========================================================================== */

(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------- 1. Bilingual Language Switcher (EN / AR) ---------- */
  function applyLang(lang) {
    var isAr = lang === 'ar';
    root.lang = isAr ? 'ar' : 'en';
    root.dir = isAr ? 'rtl' : 'ltr';
    var titleEn = root.getAttribute('data-title-en');
    var titleAr = root.getAttribute('data-title-ar');
    if (titleEn && titleAr) {
      document.title = isAr ? titleAr : titleEn;
    }
    try { localStorage.setItem('nova_lang', root.lang); } catch (e) {}
  }

  var savedLang = null;
  try { savedLang = localStorage.getItem('nova_lang'); } catch (e) {}
  applyLang(savedLang === 'ar' ? 'ar' : 'en');

  document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLang(root.lang === 'ar' ? 'en' : 'ar');
    });
  });

  /* ---------- 2. Dark / Light Mode Toggle ---------- */
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    try { localStorage.setItem('nova_theme', theme); } catch (e) {}
  }

  var savedTheme = null;
  try { savedTheme = localStorage.getItem('nova_theme'); } catch (e) {}
  if (savedTheme === 'dark' || savedTheme === 'light') {
    applyTheme(savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    applyTheme('dark');
  } else {
    applyTheme('light');
  }

  document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  });

  /* ---------- 3. Mobile Navigation Drawer ---------- */
  var burger = document.querySelector('[data-nav-burger]');
  var nav = document.querySelector('[data-main-nav]');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var expanded = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('is-open', !expanded);
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        burger.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      });
    });
  }

  /* ---------- 4. Sticky Header Shadow & Back-to-Top ---------- */
  var header = document.querySelector('.site-header');
  var backTop = document.querySelector('[data-back-top]');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (backTop) backTop.classList.toggle('is-visible', y > 420);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backTop) {
    backTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 5. Scroll Reveal & KPI Counter Animation ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { revealObs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  var counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    var countObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseFloat(el.getAttribute('data-count'));
        var suffix = el.getAttribute('data-suffix') || '';
        var prefix = el.getAttribute('data-prefix') || '';
        var isDecimal = String(target).indexOf('.') !== -1;
        var duration = 1100;
        var start = performance.now();

        function tick(now) {
          var p = Math.min((now - start) / duration, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          var val = target * eased;
          el.textContent = prefix + (isDecimal ? val.toFixed(1) : Math.round(val)) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        countObs.unobserve(el);
      });
    }, { threshold: 0.35 });
    counters.forEach(function (el) { countObs.observe(el); });
  }

  /* ---------- 6. Portfolio Category Filter ---------- */
  var filterBtns = document.querySelectorAll('[data-filter]');
  var projectCards = document.querySelectorAll('[data-category]');
  if (filterBtns.length && projectCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-filter');
        filterBtns.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        projectCards.forEach(function (card) {
          var match = cat === 'all' || card.getAttribute('data-category') === cat;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  /* ---------- 7. Modals (Consultation & Case Study) ---------- */
  function openModal(id) {
    var modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closeAllModals() {
    document.querySelectorAll('.modal.is-open').forEach(function (m) {
      m.classList.remove('is-open');
    });
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-modal]').forEach(function (trigger) {
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      openModal(trigger.getAttribute('data-open-modal'));
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
    btn.addEventListener('click', closeAllModals);
  });

  document.querySelectorAll('.modal').forEach(function (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeAllModals();
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAllModals();
  });

  // Case study card click -> populate and open case modal
  var caseModal = document.getElementById('case-modal');
  if (caseModal) {
    document.querySelectorAll('[data-case-card]').forEach(function (card) {
      card.addEventListener('click', function () {
        var isAr = root.lang === 'ar';
        var img = card.querySelector('img');
        var modalImg = caseModal.querySelector('[data-case-img]');
        var modalTitle = caseModal.querySelector('[data-case-title]');
        var modalDesc = caseModal.querySelector('[data-case-desc]');
        var modalStat1 = caseModal.querySelector('[data-case-stat1]');
        var modalStat2 = caseModal.querySelector('[data-case-stat2]');
        var modalStat3 = caseModal.querySelector('[data-case-stat3]');

        if (modalImg && img) { modalImg.src = img.src; modalImg.alt = img.alt; }
        if (modalTitle) modalTitle.textContent = card.getAttribute(isAr ? 'data-title-ar' : 'data-title-en') || '';
        if (modalDesc) modalDesc.textContent = card.getAttribute(isAr ? 'data-desc-ar' : 'data-desc-en') || '';
        if (modalStat1) modalStat1.textContent = card.getAttribute('data-stat1') || '+42%';
        if (modalStat2) modalStat2.textContent = card.getAttribute('data-stat2') || '6 mo';
        if (modalStat3) modalStat3.textContent = card.getAttribute('data-stat3') || '99.9%';
        openModal('case-modal');
      });
    });
  }

  /* ---------- 8. FAQ Accordion ---------- */
  document.querySelectorAll('.faq-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var item = trigger.closest('.faq-item');
      var panel = item.querySelector('.faq-panel');
      var isOpen = item.classList.contains('is-open');

      document.querySelectorAll('.faq-item.is-open').forEach(function (other) {
        if (other !== item) {
          other.classList.remove('is-open');
          other.querySelector('.faq-panel').style.maxHeight = null;
          other.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
        }
      });

      item.classList.toggle('is-open', !isOpen);
      trigger.setAttribute('aria-expanded', String(!isOpen));
      panel.style.maxHeight = !isOpen ? panel.scrollHeight + 'px' : null;
    });
  });

  /* ---------- 9. Interactive Demo Forms Feedback ---------- */
  document.querySelectorAll('[data-demo-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = form.querySelector('.form-status');
      if (status) {
        status.classList.add('is-visible');
      }
      form.reset();
    });
  });
})();
