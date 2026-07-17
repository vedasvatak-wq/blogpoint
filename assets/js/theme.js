/* ============================================================================
   BlogPoint — theme.js
   Theme toggle, header scroll state, mobile menu, search bar, reveal
   animations, category filter, and newsletter UI feedback.
   No frameworks. Plain, defensive vanilla JS.
   ============================================================================ */
(function () {
  "use strict";

  var root = document.documentElement;
  var STORAGE_KEY = "bp-theme";

  /* ---- Theme toggle ------------------------------------------------ */
  var themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
    });
  }

  /* ---- Header shadow on scroll ------------------------------------- */
  var header = document.getElementById("site-header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Mobile menu ------------------------------------------------- */
  var menuToggle = document.getElementById("menu-toggle");
  var nav = document.getElementById("primary-nav");
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    // Close menu when a link is clicked
    nav.addEventListener("click", function (e) {
      if (e.target.closest(".nav-link")) {
        nav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---- Search bar reveal ------------------------------------------ */
  var searchToggle = document.getElementById("search-toggle");
  var searchBar = document.getElementById("search-bar");
  var searchInput = document.getElementById("search-input");
  if (searchToggle && searchBar && searchInput) {
    searchToggle.addEventListener("click", function () {
      var willShow = searchBar.hasAttribute("hidden");
      if (willShow) {
        searchBar.removeAttribute("hidden");
        searchToggle.setAttribute("aria-expanded", "true");
        searchInput.focus();
      } else {
        searchBar.setAttribute("hidden", "");
        searchToggle.setAttribute("aria-expanded", "false");
      }
    });
    // Close on Escape
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !searchBar.hasAttribute("hidden")) {
        searchBar.setAttribute("hidden", "");
        searchToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---- Reveal on scroll (IntersectionObserver) -------------------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---- Category filter (chips) ------------------------------------ */
  var chips = document.querySelectorAll("#blog-filters .chip");
  var grid = document.getElementById("latest-grid");
  if (chips.length && grid) {
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.classList.remove("active"); });
        chip.classList.add("active");
        var filter = chip.getAttribute("data-filter");
        var cards = grid.querySelectorAll(".post-card");
        cards.forEach(function (card) {
          // Prefer the multi-category list; fall back to the single category.
          var catsAttr = card.getAttribute("data-categories") ||
                         card.getAttribute("data-category") || "";
          var cats = catsAttr.trim().split(/\s+/);
          var show = filter === "all" || cats.indexOf(filter) !== -1;
          card.style.display = show ? "" : "none";
        });
      });
    });
  }

  /* ---- Newsletter feedback (UI only) ------------------------------ */
  var nlForm = document.querySelector(".newsletter-form");
  var nlNote = document.getElementById("nl-note");
  if (nlForm && nlNote) {
    nlForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = nlForm.querySelector("input[type=email]");
      if (email && email.value) {
        nlNote.textContent = "Thanks! (Demo only — no email is sent.)";
        nlForm.reset();
      }
    });
  }
})();
