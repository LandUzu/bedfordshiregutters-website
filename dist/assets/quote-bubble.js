/* Floating enquiry bubbles that slowly bounce around the screen on every page:
   "Get a FREE quote" plus two smaller ones, "Gutter enquiry" and "General enquiry".
   Each opens the Contact Us enquiry form (the smaller ones pre-pick the subject).
   A bubble pauses while hovered/focused so it is easy to click; for visitors who have
   asked their device to reduce motion the bubbles sit still in the bottom-right corner. */
(function () {
  var defs = [
    {text: 'Get a FREE quote', href: '/contact/#enquiry-heading', cls: ''},
    {text: 'Gutter enquiry', href: '/contact/?reason=gutter#enquiry-heading', cls: ' quote-bubble--small'},
    {text: 'General enquiry', href: '/contact/?reason=other#enquiry-heading', cls: ' quote-bubble--small'}
  ];
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SPEED = 45;                                   // pixels per second: slow drift

  var bubbles = defs.map(function (d) {
    var a = document.createElement('a');
    a.className = 'quote-bubble' + d.cls; a.href = d.href; a.textContent = d.text;
    var sl = document.createElement('span'); sl.className = 'qb-sleigh'; sl.setAttribute('aria-hidden', 'true'); a.appendChild(sl);
    document.body.appendChild(a);
    var b = {el: a, ang: Math.random() * Math.PI * 2, paused: false,
             x: Math.random() * Math.max(1, innerWidth - a.offsetWidth),
             y: Math.random() * Math.max(1, innerHeight - a.offsetHeight)};
    ['mouseenter', 'focus', 'touchstart'].forEach(function (e) { a.addEventListener(e, function () { b.paused = true; }, {passive: true}); });
    ['mouseleave', 'blur'].forEach(function (e) { a.addEventListener(e, function () { b.paused = false; }); });
    // On phones there is no "mouse leave", so a bubble touched while scrolling would stay frozen: start it moving again shortly after the finger lifts
    ['touchend', 'touchcancel'].forEach(function (e) { a.addEventListener(e, function () { setTimeout(function () { b.paused = false; }, 2500); }, {passive: true}); });
    return b;
  });

  function place(b) {
    b.el.style.transform = 'translate(' + b.x.toFixed(1) + 'px,' + b.y.toFixed(1) + 'px)';
    var left = Math.cos(b.ang) < 0; if (left !== b.left) { b.left = left; b.el.classList.toggle('qb-left', left); }
  }

  if (still) {                                      // stack them bottom-right, no movement
    var park = function () {
      var y = innerHeight - 16;
      bubbles.slice().reverse().forEach(function (b) {
        y -= b.el.offsetHeight; b.x = innerWidth - b.el.offsetWidth - 16; b.y = y; y -= 10; place(b);
      });
    };
    park(); addEventListener('resize', park); return;
  }

  var last = null;
  function step(t) {
    if (last === null) last = t;
    var dt = Math.min(0.05, (t - last) / 1000); last = t;
    if (!document.hidden) bubbles.forEach(function (b) {
      if (b.paused) return;
      b.ang += (Math.random() - 0.5) * 0.6 * dt;      // gentle random wander
      b.x += Math.cos(b.ang) * SPEED * dt; b.y += Math.sin(b.ang) * SPEED * dt;
      var maxX = innerWidth - b.el.offsetWidth, maxY = innerHeight - b.el.offsetHeight;
      if (b.x <= 0 || b.x >= maxX) { b.ang = Math.PI - b.ang + (Math.random() - 0.5) * 0.4; b.x = Math.max(0, Math.min(b.x, maxX)); }
      if (b.y <= 0 || b.y >= maxY) { b.ang = -b.ang + (Math.random() - 0.5) * 0.4; b.y = Math.max(0, Math.min(b.y, maxY)); }
      place(b);
    });
    requestAnimationFrame(step);
  }
  bubbles.forEach(place); requestAnimationFrame(step);
})();
