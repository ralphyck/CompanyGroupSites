// fasthost.hk (Vivid) — automatic day / night theme.
// Light 07:00–18:59, dark 19:00–06:59 (visitor's own clock).
// Preview override: add ?theme=light or ?theme=dark (or ?theme=auto) to any URL.
(function () {
  var KEY = 'fasthost.theme';
  try {
    var q = new URLSearchParams(location.search).get('theme');
    if (q === 'light' || q === 'dark') localStorage.setItem(KEY, q);
    if (q === 'auto') localStorage.removeItem(KEY);
  } catch (e) {}
  var forced = null;
  try { forced = localStorage.getItem(KEY); } catch (e) {}
  var h = new Date().getHours();
  var dark = forced ? forced === 'dark' : (h >= 19 || h < 7);
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  // Swap the stylesheet right before the calling <script> (…-dark.css).
  window.FH_THEME = {
    dark: dark,
    swap: function () {
      if (!dark) return;
      var link = document.currentScript && document.currentScript.previousElementSibling;
      if (link && link.tagName === 'LINK') link.href = link.getAttribute('href').replace(/\.css(\?|$)/, '-dark.css$1');
    }
  };
})();
