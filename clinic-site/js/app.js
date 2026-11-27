/* ==========================================================================
   CarePoint Medical Center — Zero-Dependency Interactive Engine
   Handles: Dark/Light Theme, Mobile Nav, Scroll Reveal, Doctor Directory Filter
   & Live Search, Quick Booking Modal, Interactive Appointment Ticket & Slots, FAQ
   ========================================================================== */

(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------- 1. Dark / Light Theme ---------- */
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    try { localStorage.setItem('carepoint_theme', theme); } catch (e) {}
  }
  var savedTheme = null;
  try { savedTheme = localStorage.getItem('carepoint_theme'); } catch (e) {}
  applyTheme(savedTheme === 'dark' ? 'dark' : 'light');

  document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
  });

  /* ---------- 2. Mobile Navigation ---------- */
  var burger = document.querySelector('[data-nav-burger]');
  var nav = document.querySelector('[data-main-nav]');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var expanded = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('is-open', !expanded);
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        burger.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      });
    });
  }

  /* ---------- 3. Sticky Header & Back to Top ---------- */
  var header = document.querySelector('.site-header');
  var backTop = document.querySelector('[data-back-top]');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (backTop) backTop.classList.toggle('is-visible', y > 400);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (backTop) {
    backTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 4. Scroll Reveal ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { obs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- 5. Doctor Specialty Filter & Search ---------- */
  var filterBtns = document.querySelectorAll('[data-doc-filter]');
  var docCards = document.querySelectorAll('[data-specialty]');
  var searchInput = document.querySelector('[data-doc-search]');
  var activeFilter = 'all';

  function updateDoctorList() {
    var query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    docCards.forEach(function (card) {
      var spec = card.getAttribute('data-specialty');
      var text = card.textContent.toLowerCase();
      var matchCat = activeFilter === 'all' || spec === activeFilter;
      var matchQuery = !query || text.indexOf(query) !== -1;
      card.classList.toggle('is-hidden', !(matchCat && matchQuery));
    });
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeFilter = btn.getAttribute('data-doc-filter');
      filterBtns.forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      updateDoctorList();
    });
  });
  if (searchInput) searchInput.addEventListener('input', updateDoctorList);

  /* ---------- 6. Quick Booking Modal ---------- */
  var modal = document.getElementById('book-modal');
  function openModal(doctorName, deptName) {
    if (!modal) return;
    var docInput = modal.querySelector('[data-modal-doctor]');
    var deptSelect = modal.querySelector('[data-modal-dept]');
    if (docInput && doctorName) docInput.value = doctorName;
    if (deptSelect && deptName) deptSelect.value = deptName;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-book-doctor]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      openModal(btn.getAttribute('data-book-doctor'), btn.getAttribute('data-book-dept'));
    });
  });
  document.querySelectorAll('[data-open-book]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      openModal('', '');
    });
  });
  document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
    btn.addEventListener('click', closeModal);
  });
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });

  /* ---------- 7. Interactive Appointment Portal (Slots + Live Ticket) ---------- */
  var slotBtns = document.querySelectorAll('[data-slot]');
  var selectedSlot = '10:30 AM';
  var tDept = document.querySelector('[data-t-dept]');
  var tDoc = document.querySelector('[data-t-doc]');
  var tDate = document.querySelector('[data-t-date]');
  var tTime = document.querySelector('[data-t-time]');
  var tName = document.querySelector('[data-t-name]');
  var tRef = document.querySelector('[data-t-ref]');

  var fDept = document.getElementById('ap-dept');
  var fDoc = document.getElementById('ap-doc');
  var fDate = document.getElementById('ap-date');
  var fName = document.getElementById('ap-name');

  function syncTicket() {
    if (tDept && fDept) tDept.textContent = fDept.value || 'Cardiology';
    if (tDoc && fDoc) tDoc.textContent = fDoc.value || 'Dr. Sarah Ahmed';
    if (tDate && fDate) tDate.textContent = fDate.value || 'Next available';
    if (tTime) tTime.textContent = selectedSlot;
    if (tName && fName) tName.textContent = fName.value.trim() || 'Guest Patient';
  }

  slotBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      slotBtns.forEach(function (b) { b.classList.remove('is-selected'); });
      btn.classList.add('is-selected');
      selectedSlot = btn.getAttribute('data-slot');
      syncTicket();
    });
  });
  [fDept, fDoc, fDate, fName].forEach(function (el) {
    if (el) el.addEventListener('input', syncTicket);
    if (el) el.addEventListener('change', syncTicket);
  });
  syncTicket();

  document.querySelectorAll('[data-booking-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var code = 'CP-' + Math.floor(100000 + Math.random() * 900000);
      if (tRef) tRef.textContent = 'REF #' + code;
      var confirmBox = document.querySelector('.ticket-confirm') || form.querySelector('.ticket-confirm');
      if (confirmBox) confirmBox.classList.add('is-visible');
      syncTicket();
    });
  });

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
})();
