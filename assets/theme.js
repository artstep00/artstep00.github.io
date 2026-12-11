// Shared light/dark theme. Load in <head> WITHOUT defer so the theme is set before first paint.
(function () {
  var KEY = 'theme';
  var root = document.documentElement;
  var system = window.matchMedia('(prefers-color-scheme: dark)');

  // localStorage can throw when storage is blocked; the page must still work.
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(t) { try { localStorage.setItem(KEY, t); } catch (e) {} }
  function apply(t) { root.setAttribute('data-theme', t === 'dark' ? 'dark' : 'light'); }

  apply(saved() || (system.matches ? 'dark' : 'light'));

  // Follow the system setting until the visitor picks a theme.
  system.addEventListener('change', function (e) { if (!saved()) apply(e.matches ? 'dark' : 'light'); });
  // A choice made in another tab or page of this site applies here too.
  window.addEventListener('storage', function (e) { if (e.key === KEY && e.newValue) apply(e.newValue); });

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('[data-theme-toggle]');
    if (!btn) return;
    function label() {
      var dark = root.getAttribute('data-theme') === 'dark';
      btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    }
    label();
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      apply(next); save(next); label();
    });
  });
})();
