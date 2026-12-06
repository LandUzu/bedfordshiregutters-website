/* Christmas music: YouTube's official embedded player showing a playlist of artists' official videos
   ("UK Christmas Hits" by Topsify, Warner Music's playlist brand, playlist PLU0GEM8VGq-w). Full songs, free, no account.
   YouTube's rules: the player stays visible at 200x200 or larger, so hiding it pauses the music.
   Browsers don't allow sound before the visitor interacts, so it starts on their first tap/click/key.
   Shuffled; Mute and Skip buttons control it; choices are remembered. */
(function () {
  var LIST = 'PLU0GEM8VGq-w';
  var K_HIDE = 'bfgr-yt-hidden', K_MUTE = 'bfgr-yt-muted';
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var hidden = get(K_HIDE) === '1',   // shows the 200px player (YouTube's minimum) unless the visitor folded it away
      muted = get(K_MUTE) === '1';

  var box = document.createElement('div'); box.className = 'xmas-yt';
  box.innerHTML = '<div class="xy-player"><div id="xy-frame"></div></div>' +
    '<div class="xy-tap" aria-hidden="true">🔊 Tap anywhere for sound</div>' +
    '<div class="xy-bar"><button type="button" class="xy-pause"></button><button type="button" class="xy-mute"></button>' +
    '<button type="button" class="xy-skip" aria-label="Skip to the next song">Next ⏭</button>' +
    '<button type="button" class="xy-hide"></button></div>';
  document.body.appendChild(box);
  var bPause = box.querySelector('.xy-pause'), paused = false;
  var bMute = box.querySelector('.xy-mute'), bSkip = box.querySelector('.xy-skip'), bHide = box.querySelector('.xy-hide');
  var player = null, ready = false, started = false, resumeAt = 0;
  addEventListener('pagehide', function () {
    try { if (ready && started) sessionStorage.setItem('bfgr-yt-pos', JSON.stringify({ i: player.getPlaylistIndex(), t: Math.floor(player.getCurrentTime()) })); } catch (e) {}
  });

  function paint() {
    box.classList.toggle('xy-hidden', hidden);
    bHide.textContent = hidden ? '♪ Christmas hits' : 'Hide';
    bHide.setAttribute('aria-label', hidden ? 'Show Christmas music player' : 'Hide music player');
    bMute.textContent = muted ? '🔈 Unmute' : '🔇 Mute';
    bPause.textContent = paused ? '▶ Play' : '⏸ Pause';
    bPause.setAttribute('aria-label', paused ? 'Play music' : 'Pause music');
    bMute.setAttribute('aria-pressed', String(muted));
  }
  var silent = false;
  function play(forceMute) {
    if (!ready || hidden) return;
    if (muted || forceMute) player.mute(); else player.unMute();
    player.setVolume(35);
    var list = player.getPlaylist && player.getPlaylist();
    var saved = null; try { saved = JSON.parse(sessionStorage.getItem('bfgr-yt-pos') || 'null'); } catch (e) {}
    if (!started && list && list.length > 1) {
      if (saved && saved.i < list.length) { player.playVideoAt(saved.i); resumeAt = saved.t; }
      else player.playVideoAt(Math.floor(Math.random() * list.length));
    } else player.playVideo();
    started = true;
  }
  bMute.addEventListener('click', function (e) {
    e.stopPropagation(); muted = !muted; put(K_MUTE, muted ? '1' : '0');
    if (ready) { if (muted) player.mute(); else { player.unMute(); if (!started) play(); } }
    paint();
  });
  bPause.addEventListener('click', function (e) {
    e.stopPropagation(); if (!ready) return;
    if (player.getPlayerState() === 1) { player.pauseVideo(); paused = true; }
    else { paused = false; if (!started) play(); else { if (!muted) player.unMute(); player.playVideo(); } }
    paint();
  });
  bSkip.addEventListener('click', function (e) { e.stopPropagation(); if (ready) { player.nextVideo(); if (muted) player.mute(); else player.unMute(); } });
  bHide.addEventListener('click', function (e) {
    e.stopPropagation(); hidden = !hidden; put(K_HIDE, hidden ? '1' : '0'); paint();
    if (ready) { if (hidden) player.pauseVideo(); else play(); }
  });

  function kick() {
    ['pointerdown', 'keydown', 'touchstart', 'scroll'].forEach(function (t) { removeEventListener(t, kick, true); });
    if (!started) play();
    else if (silent && !muted) { player.unMute(); player.setVolume(35); }
    silent = false; box.classList.remove('xy-silent');
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (t) { addEventListener(t, kick, {capture: true, passive: true}); });

  window.onYouTubeIframeAPIReady = function () {
    player = new YT.Player('xy-frame', {
      width: 200, height: 200, host: 'https://www.youtube-nocookie.com',
      playerVars: { listType: 'playlist', list: LIST, playsinline: 1, rel: 0, modestbranding: 1, autoplay: 0 },
      events: {
        onStateChange: function (e) {
          if (e.data === 1 || e.data === 2) { paused = (e.data === 2); paint(); }
          if (e.data === 1 && resumeAt > 5) { player.seekTo(resumeAt, true); resumeAt = 0; }
          if (e.data === 0) {
            var n = (player.getPlaylist() || []).length, i = player.getPlaylistIndex();
            player.playVideoAt(n ? (i + 1) % n : 0);
          }
        },
        onReady: function () {
          ready = true; player.setShuffle(true); player.setLoop(true);
          player.setVolume(35); if (muted) player.mute();
          // Start on entry. Browsers allow sound only for sites a visitor already plays media on, so if
          // that fails, start silently straight away and turn the sound on at the first tap/click/key.
          if (!hidden) {
            setTimeout(function () { play(false); }, 200);
            setTimeout(function () {
              if (player.getPlayerState() !== 1) {
                started = false; play(true);
                if (!muted) { silent = true; box.classList.add('xy-silent'); }
              }
            }, 1500);
          }
        }
      }
    });
  };
  var s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.async = true;
  document.head.appendChild(s);
  paint();
})();
