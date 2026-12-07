/* TIANCONG Fasteners — minimal vanilla JS.
   Live product search, FAQ accordion, mobile nav toggle. No libraries. */
(function () {
  'use strict';

  /* ---- Live search: filter the 8 product cards by name / standard ---- */
  var searchInput = document.getElementById('productSearch');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.prod-card'));
  var noResults = document.getElementById('noResults');

  function normalise(s) {
    return s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  }

  function filterProducts() {
    var q = normalise(searchInput.value);
    var terms = q ? q.split(/\s+/) : [];
    var visible = 0;

    cards.forEach(function (card) {
      var hay = normalise(card.getAttribute('data-search') || card.textContent);
      var match = terms.every(function (t) { return hay.indexOf(t) !== -1; });
      card.style.display = match ? '' : 'none';
      if (match) visible += 1;
    });

    // Hide a category heading when none of its cards are visible.
    document.querySelectorAll('.cat-heading').forEach(function (heading) {
      var grid = heading.nextElementSibling;
      var anyVisible = grid && Array.prototype.slice.call(grid.querySelectorAll('.prod-card'))
        .some(function (c) { return c.style.display !== 'none'; });
      heading.style.display = anyVisible ? '' : 'none';
      if (grid) grid.style.display = anyVisible ? '' : 'none';
    });

    // Hide the "need something else" note while searching, show the no-results note instead.
    var more = document.getElementById('cat-more');
    if (more) more.style.display = q ? 'none' : '';
    if (noResults) noResults.hidden = visible !== 0;
  }

  if (searchInput) {
    searchInput.addEventListener('input', filterProducts);
    // Enter jumps to the product list.
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  /* ---- FAQ accordion: one open at a time ---- */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var btn = item.querySelector('.faq-q');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (other) {
        other.classList.remove('open');
        other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---- Mobile nav toggle ---- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('categoryNav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    // Close the menu after tapping a link.
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
})();
