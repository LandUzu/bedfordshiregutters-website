/* Festive background music: eight original tracks made for BFGR (six original lo-fi seasonal pieces
   plus lo-fi arrangements of the out-of-copyright carols Silent Night and Deck the Halls), so no
   music licence is needed. Tracks play in a random order. Starts automatically; if the browser blocks sound until the visitor
   interacts, it starts on their first tap, click or key press. The mute button (required for
   accessibility) remembers the visitor's choice, and the music carries on between pages. */
(function () {
  var ICON_ON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>', ICON_OFF = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="m23 9-6 6M17 9l6 6"/></svg>';
  var KEY_MUTE = 'bfgr-music-muted', KEY_POS = 'bfgr-music-pos';
  function get(s, k) { try { return s.getItem(k); } catch (e) { return null; } }
  function put(s, k, v) { try { s.setItem(k, v); } catch (e) {} }
  var muted = get(localStorage, KEY_MUTE) === '1';

  var N = 6, KEY_TRACK = 'bfgr-music-track';
  var cur = parseInt(get(sessionStorage, KEY_TRACK) || '0', 10) || (1 + Math.floor(Math.random() * N));
  var a = new Audio('/assets/audio/bfgr-seasonal-' + cur + '.mp3');
  a.volume = 0; a.preload = 'auto';
  var pos = parseFloat(get(sessionStorage, KEY_POS) || '0');
  a.addEventListener('loadedmetadata', function () { if (pos > 0 && pos < a.duration - 2) a.currentTime = pos; pos = 0; });
  function nextTrack() {
    var next; do { next = 1 + Math.floor(Math.random() * N); } while (next === cur && N > 1);
    cur = next; put(sessionStorage, KEY_TRACK, String(cur));
    a.src = '/assets/audio/bfgr-seasonal-' + cur + '.mp3';
    return a.play();
  }
  a.addEventListener('ended', function () { nextTrack().catch(function () {}); });
  put(sessionStorage, KEY_TRACK, String(cur));
  addEventListener('pagehide', function () { put(sessionStorage, KEY_POS, String(a.currentTime || 0)); });

  var b = document.createElement('button');
  b.type = 'button'; b.className = 'xmas-music';
  b.innerHTML = '<span class="xm-icon"></span><span class="xm-label"></span>';
  var box = document.createElement('div'); box.className = 'xmas-controls';
  var sk = document.createElement('button'); sk.type = 'button'; sk.className = 'xmas-skip';
  sk.setAttribute('aria-label', 'Skip to another track'); sk.title = 'Skip track';
  sk.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 5l10 7-10 7z"/><path d="M19 5v14"/></svg><span>Skip</span>';
  box.appendChild(b); box.appendChild(sk); document.body.appendChild(box);
  sk.addEventListener('click', function (e) {
    e.stopPropagation(); muted = false; put(localStorage, KEY_MUTE, '0');
    a.volume = Math.max(a.volume, 0.12); nextTrack().then(function () { fadeIn(); show(); }, show);
  });
  function show() {
    var playing = !a.paused;
    b.setAttribute('aria-pressed', String(playing));
    b.setAttribute('aria-label', playing ? 'Mute Christmas music' : 'Play Christmas music');
    b.querySelector('.xm-label').textContent = playing ? 'Mute' : 'Music off';
    b.querySelector('.xm-icon').innerHTML = playing ? ICON_ON : ICON_OFF;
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
