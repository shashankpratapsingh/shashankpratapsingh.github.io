// Opens album photos full size, uncropped. Arrow keys move, Escape closes.
// Without JavaScript each photo is an ordinary link to the same file.
(function () {
  var box = document.querySelector('.viewer'), img = box.querySelector('img'), text = box.querySelector('span');
  var tiles = Array.from(document.querySelectorAll('.tile')), at = 0;
  function show(i) {
    at = (i + tiles.length) % tiles.length;
    var caption = tiles[at].dataset.caption, count = (at + 1) + ' / ' + tiles.length;
    img.src = tiles[at].href;
    img.alt = caption || 'Photo ' + (at + 1);
    text.textContent = caption ? caption + ' · ' + count : count;
  }
  tiles.forEach(function (tile, i) {
    tile.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault(); show(i); box.showModal();
    });
  });
  box.addEventListener('click', function (e) {
    if (e.target.tagName !== 'BUTTON') return;
    var step = Number(e.target.value);
    if (step) show(at + step); else box.close();
  });
  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') show(at + 1);
    if (e.key === 'ArrowLeft') show(at - 1);
  });
  box.addEventListener('close', function () { tiles[at].focus(); });
})();
