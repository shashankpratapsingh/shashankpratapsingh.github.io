// Highlights a tab on hover with two passes of a marker: out, then back.
// The strokes are drawn at the word's own size, and drawn again on every hover, so no two match.
(function () {
  function wave(lo, hi, n) {              // slow, uneven drift made of a few long waves
    var parts = [], sum = 0;
    for (var i = 0; i < n; i++) { parts.push([lo + (hi - lo) * Math.random(), 6.28 * Math.random(), .5 + .5 * Math.random()]); sum += parts[i][2]; }
    return function (x) { return parts.reduce(function (s, p) { return s + p[2] * Math.sin(6.28 * x / p[0] + p[1]); }, 0) / sum; };
  }
  function stroke(x0, x1, y, h) {         // one pass of a chisel tip, as an SVG path
    var length = x1 - x0, steps = Math.ceil(length / 2), top = [], bottom = [];
    var lean = h * (.17 + .1 * Math.random()), tilt = (Math.random() - .6) * h * .14, bow = (Math.random() - .5) * h * .09;
    var upper = wave(h * 3.2, h * 8, 2), lower = wave(h * 3.2, h * 8, 2), fibre = wave(h * .15, h * .5, 3);
    for (var i = 0; i <= steps; i++) {
      var u = i / steps, x = x0 + length * u, middle = y + h / 2 + tilt * (u - .5) + bow * Math.sin(3.14 * u);
      var corner = Math.min(1, Math.min(u, 1 - u) * length / (h * .12)), half = h / 2 * (.84 + .16 * Math.sqrt(corner * (2 - corner)));
      top.push((x + lean / 2).toFixed(1) + ' ' + (middle - half + (upper(x) * .035 + fibre(x) * .008) * h).toFixed(2));
      bottom.unshift((x - lean / 2).toFixed(1) + ' ' + (middle + half + (lower(x) * .04 + fibre(x + 99) * .008) * h).toFixed(2));
    }
    return 'path("M' + top.concat(bottom).join('L') + 'Z")';
  }
  document.querySelectorAll('.tab:not([aria-current])').forEach(function (tab) {
    // ink for both passes goes down first, then the word on top, so no seam crosses the letters
    var word = tab.textContent;
    var layers = ['ink out', 'ink back', 'word out', 'word back'].map(function (kind) {
      var layer = document.createElement('span');
      layer.className = 'pass ' + kind;
      layer.setAttribute('aria-hidden', 'true');
      layer.appendChild(document.createElement('span')).textContent = word;
      return layer;
    });
    layers.forEach(function (layer) { tab.appendChild(layer); });
    tab.classList.add('inked');
    function draw() {                     // each layer is a box 10px larger than the word on every side
      var w = layers[0].offsetWidth - 20, h = layers[0].offsetHeight - 20, r = Math.random;
      var out = stroke(10 - h * (.3 + .15 * r()), 10 + w + h * (.18 + .15 * r()), 10 - h * .22, h * .82);
      var back = stroke(10 - h * (.12 + .2 * r()), 10 + w + h * (.35 + .15 * r()), 10 + h * .48, h * .74);
      layers.forEach(function (layer, i) { layer.firstChild.style.clipPath = i % 2 ? back : out; });
    }
    tab.addEventListener('pointerenter', draw);
    tab.addEventListener('focus', draw);
    draw();
  });
})();
