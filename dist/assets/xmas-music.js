/* Optional festive music: an original music-box recording of traditional, out-of-copyright carols
   (Jingle Bells, Deck the Halls, We Wish You a Merry Christmas, Silent Night), made for BFGR.
   Never autoplays: it only starts when the visitor taps the button. */
(function () {
  var b = document.createElement('button');
  b.type = 'button'; b.className = 'xmas-music'; b.setAttribute('aria-pressed', 'false');
  b.innerHTML = '<span aria-hidden="true">♪</span> <span class="xm-label">Christmas music</span>';
  b.setAttribute('aria-label', 'Play Christmas music');
  document.body.appendChild(b);
  var a = new Audio(); a.preload = 'none'; a.loop = true; a.volume = 0.45;
  a.src = '/assets/audio/christmas-carols.mp3';
  function set(on) {
    b.setAttribute('aria-pressed', String(on));
    b.setAttribute('aria-label', on ? 'Pause Christmas music' : 'Play Christmas music');
    b.querySelector('.xm-label').textContent = on ? 'Pause music' : 'Christmas music';
  }
  b.addEventListener('click', function () {
    if (a.paused) { a.play().then(function () { set(true); }).catch(function () { set(false); }); }
    else { a.pause(); set(false); }
  });
  document.addEventListener('visibilitychange', function () { if (document.hidden && !a.paused) { a.pause(); set(false); } });
})();
