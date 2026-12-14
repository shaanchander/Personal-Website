/* Theme toggle (corner button, id="themeBtn").
   The initial theme is applied by a tiny inline script in each page's
   <head> (before first paint, no flash); this file wires up the button,
   persists the manual choice in localStorage, and follows the OS
   colour scheme while no manual choice is stored. */
(function () {
  var root = document.documentElement;
  var STORAGE_KEY = "theme";
  var btn = document.getElementById("themeBtn");
  var mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function storedTheme() {
    try {
      var value = localStorage.getItem(STORAGE_KEY);
      return value === "dark" || value === "light" ? value : null;
    } catch (e) {
      return null;
    }
  }

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (!btn) {
      return;
    }
    var next = theme === "dark" ? "light" : "dark";
    btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    btn.setAttribute("aria-label", "Switch to " + next + " mode");
    btn.setAttribute("title", "Switch to " + next + " mode");
  }

  applyTheme(currentTheme());

  if (btn) {
    btn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {
        /* private mode etc. — theme still applies for this page load */
      }
    });
  }

  function syncWithSystemTheme() {
    if (storedTheme()) {
      return;
    }
    applyTheme(mediaQuery.matches ? "dark" : "light");
  }

  if (typeof mediaQuery.addEventListener === "function") {
    mediaQuery.addEventListener("change", syncWithSystemTheme);
  } else if (typeof mediaQuery.addListener === "function") {
    mediaQuery.addListener(syncWithSystemTheme);
  }
})();