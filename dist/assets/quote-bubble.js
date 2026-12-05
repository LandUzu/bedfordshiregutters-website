/* "Grab a FREE quote here now" bubble that slowly bounces around the screen on every page.
   Pauses while hovered or focused so it is easy to click; stays still for visitors who
   have asked their device to reduce motion. */
(function () {
  var a = document.createElement('a');
  a.className = 'quote-bubble';
  a.href = '/contact/#enquiry-heading';
  a.textContent = 'Grab a FREE quote here now';
  document.body.appendChild(a);

  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SPEED = 45;                       // pixels per second: slow drift
  var ang = Math.random() * Math.PI * 2;
  var x = Math.random() * Math.max(1, innerWidth - a.offsetWidth);
  var y = Math.random() * Math.max(1, innerHeight - a.offsetHeight);
  var paused = false, last = null;

  function place() { a.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)'; }

  if (still) {                          // park it bottom-right instead of moving
    x = innerWidth - a.offsetWidth - 16; y = innerHeight - a.offsetHeight - 16; place();
    addEventListener('resize', function () {
      x = innerWidth - a.offsetWidth - 16; y = innerHeight - a.offsetHeight - 16; place();
    });
    return;
  }

  ['mouseenter', 'focus', 'touchstart'].forEach(function (e) { a.addEventListener(e, function () { paused = true; }, {passive: true}); });
  ['mouseleave', 'blur'].forEach(function (e) { a.addEventListener(e, function () { paused = false; }); });

  function step(t) {
    if (last === null) last = t;
    var dt = Math.min(0.05, (t - last) / 1000); last = t;
    if (!paused && !document.hidden) {
      ang += (Math.random() - 0.5) * 0.6 * dt;          // gentle random wander
      x += Math.cos(ang) * SPEED * dt; y += Math.sin(ang) * SPEED * dt;
      var maxX = innerWidth - a.offsetWidth, maxY = innerHeight - a.offsetHeight;
      if (x <= 0 || x >= maxX) { ang = Math.PI - ang + (Math.random() - 0.5) * 0.4; x = Math.max(0, Math.min(x, maxX)); }
      if (y <= 0 || y >= maxY) { ang = -ang + (Math.random() - 0.5) * 0.4; y = Math.max(0, Math.min(y, maxY)); }
      place();
    }
    requestAnimationFrame(step);
  }
  place(); requestAnimationFrame(step);
})();
