'use strict';
// Theme button. Runs before first paint so the theme never flashes.
(function () {
  var root = document.documentElement;
  var light = false;
  try { light = localStorage.getItem('theme') === 'light'; } catch (e) { /* storage blocked: stay dark */ }
  root.classList.toggle('theme-light', light);

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('theme');
    var label = document.getElementById('theme-label');
    function show() {
      root.classList.toggle('theme-light', light);
      label.textContent = light ? 'Light' : 'Dark';
      btn.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    }
    btn.hidden = false;
    btn.addEventListener('click', function () {
      light = !light;
      show();
      try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch (e) { /* not saved */ }
    });
    show();

  });
}());
