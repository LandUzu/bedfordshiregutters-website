/* Puts the fairy-light SVG inline around the logo so the twinkle animates on every browser
   (some mobile browsers don't animate SVGs used as CSS background images). */
(function () {
  // All Christmas extras (snow, hat, lights, sleighs, music) switch themselves off on 6 January 2027.
  if (Date.now() >= Date.UTC(2027, 0, 6)) return;
  document.documentElement.classList.add('xmas');
  var logo = document.querySelector('.logo'); if (!logo || !window.fetch) return;
  fetch('/assets/christmas-lights.svg?v=5').then(function (r) { return r.text(); }).then(function (svg) {
    var d = document.createElement('div'); d.className = 'logo-lights'; d.setAttribute('aria-hidden', 'true');
    d.innerHTML = svg; logo.appendChild(d); logo.classList.add('has-inline-lights');
  }).catch(function () {});
})();
