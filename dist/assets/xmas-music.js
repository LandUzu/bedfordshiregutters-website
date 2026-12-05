/* Festive background music: eight original tracks made for BFGR (six original lo-fi seasonal pieces
   plus lo-fi arrangements of the out-of-copyright carols Silent Night and Deck the Halls), so no
   music licence is needed. Tracks play in a random order. Starts automatically; if the browser blocks sound until the visitor
   interacts, it starts on their first tap, click or key press. The mute button (required for
   accessibility) remembers the visitor's choice, and the music carries on between pages. */
(function () {
  var KEY_MUTE = 'bfgr-music-muted', KEY_POS = 'bfgr-music-pos';
  function get(s, k) { try { return s.getItem(k); } catch (e) { return null; } }
  function put(s, k, v) { try { s.setItem(k, v); } catch (e) {} }
  var muted = get(localStorage, KEY_MUTE) === '1';

  var N = 8, KEY_TRACK = 'bfgr-music-track';
  var cur = parseInt(get(sessionStorage, KEY_TRACK) || '0', 10) || (1 + Math.floor(Math.random() * N));
  var a = new Audio('/assets/audio/bfgr-seasonal-' + cur + '.mp3');
  a.volume = 0; a.preload = 'auto';
  var pos = parseFloat(get(sessionStorage, KEY_POS) || '0');
  a.addEventListener('loadedmetadata', function () { if (pos > 0 && pos < a.duration - 2) a.currentTime = pos; pos = 0; });
  a.addEventListener('ended', function () {
    var next; do { next = 1 + Math.floor(Math.random() * N); } while (next === cur && N > 1);
    cur = next; put(sessionStorage, KEY_TRACK, String(cur));
    a.src = '/assets/audio/bfgr-seasonal-' + cur + '.mp3'; a.play().catch(function () {});
  });
  put(sessionStorage, KEY_TRACK, String(cur));
  addEventListener('pagehide', function () { put(sessionStorage, KEY_POS, String(a.currentTime || 0)); });

  var b = document.createElement('button');
  b.type = 'button'; b.className = 'xmas-music';
  b.innerHTML = '<span aria-hidden="true">♪</span> <span class="xm-label"></span>';
  document.body.appendChild(b);
  function show() {
    var playing = !a.paused;
    b.setAttribute('aria-pressed', String(playing));
    b.setAttribute('aria-label', playing ? 'Mute Christmas music' : 'Play Christmas music');
    b.querySelector('.xm-label').textContent = playing ? 'Mute music' : 'Play music';
    b.title = playing ? 'Mute music' : 'Play Christmas music';
  }
  var TARGET = 0.18, fader;
  function fadeIn() { clearInterval(fader); fader = setInterval(function () { a.volume = Math.min(TARGET, a.volume + 0.01); if (a.volume >= TARGET) clearInterval(fader); }, 150); }
  function start() { a.volume = 0; return a.play().then(function () { fadeIn(); show(); }, show); }
  a.addEventListener('play', show); a.addEventListener('pause', show);

  b.addEventListener('click', function (e) {
    e.stopPropagation();
    if (a.paused) { muted = false; put(localStorage, KEY_MUTE, '0'); start(); }
    else { muted = true; put(localStorage, KEY_MUTE, '1'); a.pause(); }
  });

  if (!muted) {
    start().then(function () {
      if (!a.paused) return;
      var kick = function () {
        ['pointerdown', 'keydown', 'touchstart'].forEach(function (t) { removeEventListener(t, kick, true); });
        if (!muted && a.paused) start();
      };
      ['pointerdown', 'keydown', 'touchstart'].forEach(function (t) { addEventListener(t, kick, {capture: true, passive: true}); });
    });
  }
  show();
})();
