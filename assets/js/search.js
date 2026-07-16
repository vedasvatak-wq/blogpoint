/* ============================================================================
   BlogPoint — search.js
   Client-side instant search over posts and quotes.

   Data is embedded as JSON by Jekyll into a <script type="application/json"
   id="search-data"> element (see _includes/search-data.html). This keeps the
   search fast and fully static — no server required.
   ============================================================================ */
(function () {
  "use strict";

  var input = document.getElementById("search-input");
  var resultsBox = document.getElementById("search-results");
  if (!input || !resultsBox) return;

  var data = [];
  var raw = document.getElementById("search-data");
  if (raw) {
    try { data = JSON.parse(raw.textContent); } catch (e) { data = []; }
  }

  function clear() { resultsBox.innerHTML = ""; }

  function render(items) {
    clear();
    if (!items.length) {
      var p = document.createElement("p");
      var msgs = { en: "No results found.", hi: "कोई परिणाम नहीं मिला।" };
      p.textContent = msgs[document.documentElement.getAttribute("lang")] || msgs.en;
      p.style.color = "var(--text-muted)";
      p.style.padding = "0.6rem 0.8rem";
      resultsBox.appendChild(p);
      return;
    }
    items.slice(0, 8).forEach(function (item) {
      var a = document.createElement("a");
      a.className = "search-result";
      a.href = item.url;
      a.setAttribute("role", "option");
      a.innerHTML = "<strong>" + item.title + "</strong><small>" +
        (item.type === "quote" ? "Quote" : item.category || "Post") + "</small>";
      resultsBox.appendChild(a);
    });
  }

  input.addEventListener("input", function () {
    var q = input.value.trim().toLowerCase();
    if (!q) { clear(); return; }
    var hits = data.filter(function (item) {
      return (item.title + " " + (item.excerpt || "") + " " + (item.category || ""))
        .toLowerCase().indexOf(q) !== -1;
    });
    render(hits);
  });

  // Close results when clicking a result
  resultsBox.addEventListener("click", function (e) {
    if (e.target.closest(".search-result")) clear();
  });
})();
