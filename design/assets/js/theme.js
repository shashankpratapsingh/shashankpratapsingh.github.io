// Runs in <head>, before the page is drawn, so a dark page never flashes white.
(function () {
  var root = document.documentElement, saved = null;
  try { saved = localStorage.getItem('mode'); } catch (e) {}
  var mode = saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.setAttribute('data-theme', mode);
  // After the first page the fonts are already on the visitor's computer. Waiting the few milliseconds it
  // takes to open them keeps the old page up until the new one is complete, instead of drawing it twice.
  // The first visit never waits, and no page waits longer than 200ms.
  var fonts = ['400 1em Aileron', '600 1em Aileron', '800 1em Aileron', '400 1em "Charter Web"', '700 1em "Charter Web"', '400 1em "IBM Plex Mono"'];
  try {
    if (sessionStorage.getItem('fonts')) {
      var show = function () { root.style.visibility = ''; };
      root.style.visibility = 'hidden';
      setTimeout(show, 200);
      Promise.all(fonts.map(function (f) { return document.fonts.load(f); })).then(show, show);
    } else {
      addEventListener('load', function () {
        Promise.all(fonts.map(function (f) { return document.fonts.load(f); })).then(function () { sessionStorage.setItem('fonts', '1'); });
      });
    }
  } catch (e) { root.style.visibility = ''; }
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('.mode');
    function label() {
      var text = 'Switch to ' + (mode === 'dark' ? 'light' : 'dark') + ' mode';
      btn.setAttribute('aria-label', text);
      btn.title = text;
    }
    label();
    btn.addEventListener('click', function () {
      mode = mode === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', mode);
      try { localStorage.setItem('mode', mode); } catch (e) {}
      label();
    });
  });
})();
