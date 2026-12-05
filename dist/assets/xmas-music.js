/* Christmas music: Spotify's official embedded player showing the Official Charts playlist
   "Every Official Christmas Number 1". Embedding Spotify's own player is permitted; Spotify handles
   the music rights. Shown at Spotify's compact size in the bottom-left corner, and visitors can fold
   it away (remembered). Spotify does not allow its player to start sound by itself. */
(function () {
  var PLAYLIST = '21lEKdxOjgSYPhcOctNvZ9', KEY = 'bfgr-spotify-folded';
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var box = document.createElement('div'); box.className = 'xmas-spotify';
  var bar = document.createElement('button'); bar.type = 'button'; bar.className = 'xs-toggle';
  var frame = document.createElement('iframe');
  frame.title = 'Christmas Number 1s playlist on Spotify';
  frame.src = 'https://open.spotify.com/embed/playlist/' + PLAYLIST + '?utm_source=generator&theme=0';
  frame.width = '100%'; frame.height = '80'; frame.loading = 'lazy';
  frame.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
  frame.setAttribute('frameborder', '0');
  box.appendChild(bar); box.appendChild(frame); document.body.appendChild(box);
  function set(folded) {
    box.classList.toggle('xs-folded', folded);
    bar.setAttribute('aria-expanded', String(!folded));
    bar.innerHTML = folded ? '<span aria-hidden="true">♪</span> Christmas No.1s' : '<span aria-hidden="true">–</span> Hide music';
    put(KEY, folded ? '1' : '0');
  }
  bar.addEventListener('click', function () { set(!box.classList.contains('xs-folded')); });
  set(get(KEY) === '1');
})();
