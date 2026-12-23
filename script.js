/* ---- Edit these three lines ---- */
var PHOTOS_URL = 'https://photos.app.goo.gl/xQqS99ogtYFGahFY6';     /* Google Photos shared album link, e.g. https://photos.app.goo.gl/... */
var INSTAGRAM_URL = 'https://www.instagram.com/adityachaudhary.999';  
var MADE_BY = 'Aditya Chaudhary';        /* name or studio, e.g. 'Designed by Rahul Verma' */
/* -------------------------------- */
document.documentElement.classList.add('js');
(function () {
  /* decorative tiles built in code so the page stays one file */
  function uri(svg) { return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")'; }
  var leaves = '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><g fill="none" stroke="#e9b98a" stroke-width="1.2" stroke-linecap="round">' +
    '<path d="M20 70 C20 50 20 40 20 28"/><path d="M20 58 C12 54 10 48 10 42 C17 44 20 50 20 58Z"/><path d="M20 46 C28 42 30 36 30 30 C23 32 20 38 20 46Z"/>' +
    '<path d="M60 40 C60 28 60 20 60 8"/><path d="M60 32 C53 29 51 24 51 19 C57 21 60 25 60 32Z"/><path d="M60 22 C67 19 69 14 69 9 C63 11 60 15 60 22Z"/></g></svg>';
  var flora = '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">' +
    '<g fill="#f7a15f" stroke="#e8742a" stroke-width="1.6"><g transform="translate(60 40)">' +
    [0,60,120,180,240,300].map(function(a){return '<ellipse rx="9" ry="17" cy="-17" transform="rotate('+a+')"/>';}).join('') +
    '<circle r="7" fill="#ffd9a8"/></g></g>' +
    '<g fill="#f8b985" stroke="#e8742a" stroke-width="1.2"><path d="M60 62 C40 66 24 78 18 100 C40 98 54 84 60 62Z"/><path d="M60 62 C80 66 96 78 102 100 C80 98 66 84 60 62Z"/>' +
    '<path d="M60 70 V110" fill="none"/><circle cx="8" cy="20" r="6" fill="#f7a15f"/><circle cx="112" cy="20" r="6" fill="#f7a15f"/><circle cx="8" cy="52" r="4"/><circle cx="112" cy="52" r="4"/></g></svg>';
  /* footer links */
  var cfgs = { PHOTOS_URL: PHOTOS_URL, INSTAGRAM_URL: INSTAGRAM_URL };
  document.querySelectorAll('[data-cfg]').forEach(function (a) {
    var u = cfgs[a.getAttribute('data-cfg')];
    if (u) a.href = u; else { a.classList.add('off'); a.textContent += ' (link coming soon)'; a.setAttribute('aria-disabled', 'true'); }
  });
  var mb2 = document.getElementById('madeby');
  if (MADE_BY) mb2.textContent = MADE_BY; else mb2.parentNode.hidden = true;
  document.getElementById('down').addEventListener('click', function (e) {
    e.stopPropagation(); document.getElementById('more').scrollIntoView({ behavior: 'smooth' });
  });

    /* guest name from the link: ...?to=Sharma%20Family */
  var guest = (new URLSearchParams(location.search).get('to') || '').trim().slice(0, 60);
  var withMap = { family: ' with Family', spouse: ' with Spouse' };
  var withTxt = withMap[(new URLSearchParams(location.search).get('with') || '').toLowerCase()] || '';
  if (guest) ['guestCover', 'guestInv'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) { el.textContent = 'Dear ' + guest + withTxt; el.hidden = false; }
  });

  var st = document.getElementById('stage');
  st.style.setProperty('--leaves', uri(leaves));
  st.style.setProperty('--flora', uri(flora));

  var track = document.getElementById('track');
  var slides = track.querySelectorAll('.slide');
  var bars = document.getElementById('bars');
  var pp = document.getElementById('pp');
  var N = slides.length, idx = 0, paused = false, timer = null, started = 0, left = 0;
  var dur = [4200, 6200, 6200, 6200, 6200, 6200, 0]; /* last slide waits, then loops */

  for (var i = 0; i < N; i++) { var b = document.createElement('div'); b.className = 'bar'; b.innerHTML = '<i></i>'; bars.appendChild(b); }
  var barEls = bars.children;

  function paint() {
    for (var i = 0; i < N; i++) {
      barEls[i].className = 'bar' + (i < idx ? ' done' : i === idx ? ' cur' : '');
      slides[i].classList.toggle('on', i === idx);
    }
    var d = dur[idx] || 9000;
    st.style.setProperty('--dur', d + 'ms');
    /* restart the fill animation */
    var cur = barEls[idx]; cur.classList.remove('cur'); void cur.offsetWidth; cur.classList.add('cur');
    track.style.setProperty('--t', idx);
    st.style.setProperty('--t', idx);
    track.querySelectorAll('.mandala').forEach(function (m) { m.style.setProperty('--t', idx); });
  }
  function schedule(ms) {
    clearTimeout(timer); left = ms; started = Date.now();
    if (!paused) timer = setTimeout(function () { go(idx + 1); }, ms);
  }
  function go(n) {
    idx = (n + N) % N;
    paint();
    schedule(dur[idx] || 9000);
  }
  function setPaused(p) {
    if (p === paused) return;
    paused = p; st.classList.toggle('paused', p); pp.textContent = p ? 'Play' : 'Pause';
    if (p) { clearTimeout(timer); left = Math.max(300, left - (Date.now() - started)); }
    else schedule(left);
  }
  document.getElementById('next').addEventListener('click', function () { go(idx + 1); });
  document.getElementById('prev').addEventListener('click', function () { go(idx - 1); });
  pp.addEventListener('click', function () { setPaused(!paused); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') go(idx + 1);
    else if (e.key === 'ArrowLeft') go(idx - 1);
    else if (e.key === ' ') { e.preventDefault(); setPaused(!paused); }
  });
  var sx = null;
  st.addEventListener('pointerdown', function (e) { sx = e.clientX; });
  st.addEventListener('pointerup', function (e) {
    if (sx === null) return; var dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 50) go(idx + (dx < 0 ? 1 : -1));
  });

  /* countdown on the last slide, to 7 PM IST on 27 February 2027 */
  var target = new Date('2027-02-27T19:00:00+05:30').getTime();
  var c = document.getElementById('count');
  function tick() {
    var diff = target - Date.now();
    if (diff <= 0) { c.textContent = 'Today is the day'; return; }
    var d = Math.floor(diff / 864e5), h = Math.floor(diff % 864e5 / 36e5);
    c.textContent = d + (d === 1 ? ' day ' : ' days ') + h + (h === 1 ? ' hour' : ' hours') + ' to go';
  }
  tick(); setInterval(tick, 60000);

  /* music: browsers block autoplay, so start on the first tap; the button mutes it */
  var song = document.getElementById('song'), mb = document.getElementById('music');
  var wantMusic = true;
  try { wantMusic = localStorage.getItem('inviteMusic') !== 'off'; } catch (e) {}
  function syncBtn() { mb.setAttribute('aria-pressed', String(wantMusic)); mb.setAttribute('aria-label', wantMusic ? 'Music on' : 'Music off'); }
  function playSong() {
    if (!wantMusic) return;
    var p = song.play();
    if (p && p.then) p.then(function () { mb.classList.remove('hint'); }, function () { mb.classList.add('hint'); });
  }
  mb.addEventListener('click', function (e) {
    e.stopPropagation();
    wantMusic = !wantMusic;
    try { localStorage.setItem('inviteMusic', wantMusic ? 'on' : 'off'); } catch (err) {}
    syncBtn();
    if (wantMusic) playSong(); else { song.pause(); mb.classList.remove('hint'); }
  });
  mb.addEventListener('pointerup', function (e) { e.stopPropagation(); });
  mb.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
  /* the cover's button is the user gesture phones need before audio may play */
  var cover = document.getElementById('cover');
  document.getElementById('open').addEventListener('click', function () {
    playSong();
    cover.classList.add('gone');
    setTimeout(function () { cover.hidden = true; }, 900);
    paint(); schedule(dur[0]);
  });
  syncBtn();
  paint();
})();
