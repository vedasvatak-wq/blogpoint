/* ============================================================================
   BlogPoint — lang.js
   Bilingual language switcher (English / Hindi).

   Strategy:
   - UI strings live in _config.yml under site.i18n[lang][key].
   - The layout renders the *current* language's strings server-side.
   - For instant client-side switching without a rebuild, we store the
     chosen language in localStorage and reload-aware persist it via a
     `?lang=` query param that a future translated-post architecture can use.

   This loader does two things:
   1. Applies a saved language preference (visual hint + <html lang>).
   2. Toggles the <html lang> attribute and persists the choice.

   Translating article *content* is intentionally a future feature: posts can
   carry `lang: hi` and a translated `ref` so a future template can pair them.
   ============================================================================ */
(function () {
  "use strict";

  var STORAGE_KEY = "bp-lang";
  var root = document.documentElement;
  var toggle = document.getElementById("lang-toggle");

  function setLang(lang) {
    root.setAttribute("lang", lang);
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    if (toggle) {
      toggle.textContent = lang === "hi" ? "अ" : "🌐";
      toggle.setAttribute("title", lang === "hi" ? "Switch to English" : "हिंदी में पढ़ें");
    }
  }

  // Restore saved preference
  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved) setLang(saved);
  } catch (e) {}

  if (toggle) {
    toggle.addEventListener("click", function () {
      var current = root.getAttribute("lang") || "en";
      setLang(current === "en" ? "hi" : "en");
    });
  }
})();
