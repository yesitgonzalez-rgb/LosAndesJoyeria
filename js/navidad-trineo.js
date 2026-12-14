/* Animación navideña (todas las páginas) · Joyería Los Andes
   Trineo dorado tirado por cuatro renos. Archivo independiente: para quitar el efecto basta con
   borrar las dos líneas "navidad-trineo" de home-propuesta.html. */
(function () {
  'use strict';
  if (document.querySelector('.la-xmas')) return;

  var GOLD = 'url(#laGold)';

  // Un reno mirando a la derecha, dibujado en una caja de 120 x 110.
  function reindeer(x, i) {
    var delay = 'style="animation-delay:-' + (i * 0.27).toFixed(2) + 's"';
    var antler =
      '<path d="M94 29C91 19 83 16 79 9C77 6 78 3 80 2M87 17C87 11 89 8 93 6M81 12C76 12 72 10 70 6' +
      'M79 7C80 4 82 2 85 2M96 29C100 22 106 21 111 24M102 23C102 19 104 16 107 15"/>';
    return '<g transform="translate(' + x + ',22)"><g class="la-deer" ' + delay + '>' +
      // patas del lado lejano
      '<g fill="#8f6f2c">' +
        '<g class="la-leg la-leg-fb" ' + delay + '><path d="M69 66C74 70 78 76 83 83L82 90L80 101L76.5 101L77 89L77 85C73 80 68 77 64 74Z"/><path d="M75.8 100h5l1.4 4.5h-6.6Z"/></g>' +
        '<g class="la-leg la-leg-hb" ' + delay + '><path d="M46 66C48 74 45 80 40 84L35 90L39 103L35.5 104.5L29 91L36 80C35 75 35 72 34 68Z"/><path d="M34.8 103.6l5-1.6 3 4.2-6.6 1.8Z"/></g>' +
      '</g>' +
      '<g fill="none" stroke="#9a7830" stroke-width="2.2" stroke-linecap="round" transform="translate(5,2)">' + antler + '</g>' +
      // cuerpo, cola, oreja
      '<g fill="' + GOLD + '" stroke="#7a5a1c" stroke-width=".7" stroke-linejoin="round">' +
        '<path d="M23 57C28 49 40 49 52 51C62 52 68 50 73 45C79 39 82 32 89 29C93 26 97 26 100 29L110 36C113 38 112 42 108 42.5L101 43C98 43 96 42 94.5 44C93 47 92 49 93 52L89 52C90 55 90 57 91 59L86 60C87 63 86 64 85 66C83 72 78 76 70 76C59 79 48 75 39 74C31 76 22 72 20 66C19 62 20 60 23 57Z"/>' +
        '<path d="M23 57C18 52 13 54 13 59C16 59 19 62 21 65Z"/>' +
        '<path d="M91 29C86 27 83 23 83 19C88 20 92 23 95 27Z"/>' +
      '</g>' +
      '<path d="M30 69C42 72 56 74 74 70C79 68 82 62 83 57" fill="none" stroke="#FFF1C1" stroke-width="1.3" opacity=".7" stroke-linecap="round"/>' +
      '<circle cx="100" cy="33" r="1.4" fill="#2b1d06"/><circle cx="110" cy="38.5" r="1.7" fill="#4a3510"/>' +
      '<g fill="none" stroke="' + GOLD + '" stroke-width="2.7" stroke-linecap="round">' + antler + '</g>' +
      // collar esmeralda con cascabel
      '<path d="M78 42C82 49 87 53 92 54" fill="none" stroke="#0E5A41" stroke-width="4.2" stroke-linecap="round"/>' +
      '<circle cx="88" cy="56" r="2.8" fill="' + GOLD + '" stroke="#6d4f17" stroke-width=".7"/>' +
      // patas del lado cercano
      '<g fill="' + GOLD + '" stroke="#7a5a1c" stroke-width=".6" stroke-linejoin="round">' +
        '<g class="la-leg la-leg-ff" ' + delay + '><path d="M72 62C79 62 85 65 88 70L97 80L110 84L109 88L95 86C89 82 82 78 73 75C70 70 70 66 72 62Z"/><path d="M108.5 83.2l6.5 2.8-1.5 3.6-5.6-1.4Z"/></g>' +
        '<g class="la-leg la-leg-hf" ' + delay + '><path d="M25 61C34 60 40 66 36 73C33 78 29 80 22 86L9 97L6 94L16 83L23 75C20 71 20 65 25 61Z"/><path d="M6.4 93.4l3.4 3.8-5 4-2.6-3Z"/></g>' +
      '</g>' +
    '</g></g>';
  }

  function sleigh() {
    return '<g class="la-sled">' +
      // obsequios (cajas esmeralda con lazo dorado)
      '<g stroke="#042b1f" stroke-width=".8">' +
        '<rect x="164" y="62" width="32" height="30" rx="2" fill="#0E5A41"/>' +
        '<rect x="194" y="52" width="27" height="40" rx="2" fill="#08412C"/>' +
        '<rect x="219" y="67" width="23" height="24" rx="2" fill="#1E8768"/>' +
      '</g>' +
      '<g fill="none" stroke="' + GOLD + '" stroke-width="2.6" stroke-linecap="round">' +
        '<path d="M180 62V84M207 52V84M230 67V84M195 52h25"/>' +
        '<path d="M180 62c-9-11-13 1 0 0c13 1 9-11 0 0M207 52c-9-11-13 1 0 0c13 1 9-11 0 0"/>' +
      '</g>' +
      // caja del trineo
      '<path d="M133 50C131 78 142 101 172 103L228 103C248 101 260 86 259 66C251 70 247 81 232 81L184 81C164 81 153 68 151 47C148 38 133 39 133 50Z" fill="' + GOLD + '" stroke="#7a5a1c" stroke-width="1"/>' +
      '<g fill="none" stroke-linecap="round">' +
        '<path d="M151 47C151 37 139 35 137 43C136 49 144 50 145 45M259 66C260 55 272 55 272 63C271 69 263 68 264 63" stroke="' + GOLD + '" stroke-width="3.2"/>' +
        '<path d="M140 62C145 84 157 94 177 95L229 95C241 94 249 88 253 79" stroke="#FFF1C1" stroke-width="1.5" opacity=".85"/>' +
        '<path d="M168 89c8-9 20-7 16 0c-3 5-10 1-6-2M232 89c-8-9-20-7-16 0c3 5 10 1 6-2" stroke="#8A6A27" stroke-width="1.3"/>' +
      '</g>' +
      '<path d="M200 81.5l7.5 7.5-7.5 8.5-7.5-8.5Z" fill="#1E8768" stroke="#FFF1C1" stroke-width="1.2"/>' +
      // patines
      '<g fill="none" stroke="' + GOLD + '" stroke-linecap="round">' +
        '<path d="M122 114C128 125 140 126 160 126L242 126C265 126 280 113 279 100C278 91 267 90 267 97C267 102 273 102 273 98" stroke-width="4.2"/>' +
        '<path d="M166 103L160 126M224 103L231 126" stroke-width="3.4"/>' +
      '</g>' +
    '</g>';
  }

  // Estela de destellos detrás del trineo: [x, y, tamaño, retardo]
  var sparks = [[112, 108, 7, 0], [94, 84, 4, .5], [101, 126, 4, .9], [78, 104, 6, 1.3], [66, 76, 3, .2],
                [57, 122, 3.5, 1.7], [44, 94, 5, .7], [30, 112, 3, 1.1], [24, 82, 2.5, 1.9], [10, 100, 2.5, .4],
                [121, 70, 3, 1.5], [82, 133, 2.5, 2.1]];
  function sparkle(s) {
    var r = s[2], k = r * 0.22;
    return '<path class="la-spark" style="animation-delay:-' + s[3] + 's" d="M' + s[0] + ' ' + (s[1] - r) +
      'Q' + (s[0] + k) + ' ' + (s[1] - k) + ' ' + (s[0] + r) + ' ' + s[1] +
      'Q' + (s[0] + k) + ' ' + (s[1] + k) + ' ' + s[0] + ' ' + (s[1] + r) +
      'Q' + (s[0] - k) + ' ' + (s[1] + k) + ' ' + (s[0] - r) + ' ' + s[1] +
      'Q' + (s[0] - k) + ' ' + (s[1] - k) + ' ' + s[0] + ' ' + (s[1] - r) + 'Z"/>';
  }

  var svg = '<svg class="la-xmas-art" viewBox="0 0 766 140" focusable="false">' +
    '<defs><linearGradient id="laGold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="128">' +
      '<stop offset="0" stop-color="#FFF3C9"/><stop offset=".34" stop-color="#EBCB72"/>' +
      '<stop offset=".6" stop-color="#C29E4C"/><stop offset=".8" stop-color="#E9CF85"/>' +
      '<stop offset="1" stop-color="#8A6A27"/></linearGradient></defs>' +
    '<g fill="#F6DC8E">' + sparks.map(sparkle).join('') + '</g>' +
    // riendas
    '<path d="M262 74C300 92 340 84 383 77C420 72 455 84 498 77C535 72 570 84 613 77C650 72 685 84 728 77" fill="none" stroke="' + GOLD + '" stroke-width="1.8"/>' +
    sleigh() +
    [295, 410, 525, 640].map(reindeer).join('') +
  '</svg>';

  // Modo del adorno: 'trineo-banderin' (renos y trineo al frente, banderín "Feliz Navidad" detrás), 'banderin' (solo el banderín)
  // o 'trineo' (solo trineo con renos, el diseño anterior).
  var MODO = 'trineo-banderin';

  // Banderín blanco semitransparente con el texto horizontal; vuela de izquierda a derecha con la punta al frente.
  var banderin =
    '<svg class="la-xmas-art la-banderin-art" viewBox="0 0 440 84" focusable="false">' +
      '<g fill="#E9CF85">' + [[2, 22, 5, 0], [-16, 56, 3.5, .8], [-34, 30, 3, 1.4], [-10, 74, 2.5, .4]].map(sparkle).join('') + '</g>' +
      '<g class="la-banderin-wave">' +
        '<path d="M22 6H398L426 42L398 78H22L60 42Z" fill="#FFFFFF" fill-opacity=".86" stroke="#C29E4C" stroke-opacity=".9" stroke-width="1.6" stroke-linejoin="round"/>' +
        '<path d="M34 13H392L414 42L392 71H34L68 42Z" fill="none" stroke="#C29E4C" stroke-opacity=".55" stroke-width=".8" stroke-linejoin="round"/>' +
        '<text x="232" y="55" text-anchor="middle" font-family="\'Playfair Display\', Georgia, serif" font-size="35" font-weight="700" fill="#08412C">Feliz Navidad</text>' +
      '</g>' +
    '</svg>';
  if (MODO === 'banderin') svg = banderin;

  // Renos y trineo al frente; el banderín va detrás, sujeto al trineo con una cuerda. Lleva los destellos de siempre en la cola.
  if (MODO === 'trineo-banderin') {
    var cola = '<g fill="#E9CF85">' + [[-304, 70, 5, 0], [-320, 104, 3.5, .8], [-290, 118, 3, 1.4], [-312, 52, 2.5, .4]].map(sparkle).join('') + '</g>';
    var cuerda = '<path d="M134 80C126 82 118 86 110 82" fill="none" stroke="' + GOLD + '" stroke-width="2.4" stroke-linecap="round"/>' +
                 '<circle cx="110" cy="82" r="2.6" fill="' + GOLD + '" stroke="#6d4f17" stroke-width=".6"/>';
    var bandera = '<g transform="translate(-316,40)">' + banderin.replace(/<svg[^>]*>/, '').replace('</svg>', '').replace(/<g fill="#E9CF85">.*?<\/g>/, '') + '</g>';
    svg = svg.replace('viewBox="0 0 766 140"', 'viewBox="-340 0 1106 140"')
             .replace('<g fill="#F6DC8E">' + sparks.map(sparkle).join('') + '</g>', cola)
             .replace('<g class="la-sled">', bandera + cuerda + '<g class="la-sled">');
  }

  var layer = document.createElement('div');
  layer.className = 'la-xmas';
  layer.setAttribute('aria-hidden', 'true');
  layer.innerHTML = '<div class="la-xmas-flight' + (MODO === 'banderin' ? ' is-banderin' : MODO === 'trineo-banderin' ? ' is-combo' : '') + '">' + svg + '</div>';
  document.body.appendChild(layer); // fuera de las vistas: se ve en todas las páginas

  // Rendimiento: se detiene cuando la franja no está a la vista.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      layer.classList.toggle('is-paused', !entries[0].isIntersecting);
    }).observe(layer);
  }
})();

// Música navideña: "Jingle Bells" (J. Pierpont, 1857, dominio público) tocada con campanitas por Web Audio, sin archivos.
// Solo suena cuando el visitante toca el botón (los navegadores no permiten sonido automático).
(function () {
  var AC = window.AudioContext || window.webkitAudioContext;
  if (!AC || document.querySelector('.la-xmas-music')) return;

  var F = { C: 523.25, D: 587.33, E: 659.25, F: 698.46, G: 783.99 };
  // Notas y duración en tiempos.
  var SONG = ('E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 ' +
              'F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 E1 D1 D1 E1 D2 G2 ' +
              'E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 ' +
              'F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 G1 G1 F1 D1 C4').split(' ');
  var BEAT = 0.29;
  var ctx = null, master = null, timer = null, playing = false;

  function bell(freq, t, dur, vol) {
    [[1, 1], [2, .35], [3, .12]].forEach(function (h) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = freq * h[0];
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol * h[1], t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(master);
      o.start(t); o.stop(t + dur + 0.05);
    });
  }

  function playSong() {
    var t = ctx.currentTime + 0.08, start = t;
    SONG.forEach(function (n) {
      var len = parseFloat(n.slice(1)) * BEAT;
      bell(F[n.charAt(0)], t, Math.max(len * 1.6, 0.35), 0.5);
      bell(F[n.charAt(0)] / 2, t, len, 0.12);
      t += len;
    });
    timer = setTimeout(playSong, (t - start + 1.2) * 1000);
  }

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'la-xmas-music';

  function paint() {
    var label = playing ? 'Apagar la música navideña' : 'Escuchar música navideña';
    btn.setAttribute('aria-label', label);
    btn.setAttribute('aria-pressed', String(playing));
    btn.title = label;
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>' +
      (playing ? '' : '<path d="M3 3l18 18"/>') + '</svg>';
  }

  function stop() {
    playing = false;
    clearTimeout(timer);
    if (ctx) { ctx.close(); ctx = null; }
    paint();
  }

  btn.addEventListener('click', function () {
    if (playing) { stop(); return; }
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.22;
    master.connect(ctx.destination);
    playing = true;
    paint();
    playSong();
  });
  // Si el visitante cambia de pestaña, la música se apaga.
  document.addEventListener('visibilitychange', function () { if (document.hidden && playing) stop(); });

  paint();
  document.body.appendChild(btn);
})();
