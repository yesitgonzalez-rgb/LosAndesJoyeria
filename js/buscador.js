/* Buscador de colecciones (lupa en el encabezado). Usa PRODUCTS y CATALOG_META: solo piezas visibles en la Colección.
   Para quitarlo: borrar las dos líneas que incluyen buscador.css y buscador.js en home-propuesta.html. */
(function () {
  var header = document.querySelector('.site-header .header-right');
  if (!header || typeof PRODUCTS === 'undefined' || typeof CATALOG_META === 'undefined') return;

  var TIPOS = {
    'anillos-de-mujer': 'Anillos de mujer', 'anillos-de-hombre': 'Anillos de hombre', 'argollas': 'Argollas',
    'topos': 'Topos', 'aretes-y-aros': 'Aretes y candongas', 'dijes-y-cadenas': 'Dijes y cadenas', 'pulseras': 'Pulseras'
  };
  /* Palabras con las que la gente suele buscar cada tipo */
  var SINONIMOS = {
    'anillos-de-mujer': 'anillo sortija mujer dama compromiso', 'anillos-de-hombre': 'anillo hombre caballero',
    'argollas': 'argolla alianza matrimonio boda', 'topos': 'topo arete', 'aretes-y-aros': 'arete candonga aro',
    'dijes-y-cadenas': 'dije cadena collar', 'pulseras': 'pulsera manilla'
  };
  var MAX = 200;

  function plano(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  function indice() {
    return PRODUCTS.filter(function (p) { return CATALOG_META[p.id]; }).map(function (p) {
      var meta = CATALOG_META[p.id];
      var materiales = [].concat(meta.material);
      var specs = (p.specs || []).map(function (s) { return s[1]; }).join(' ');
      return {
        p: p,
        tipo: TIPOS[meta.tipo] || '',
        material: materiales.map(function (m) { return m.charAt(0).toUpperCase() + m.slice(1); }).join(' y '),
        nombre: plano(p.name),
        texto: plano([p.name, TIPOS[meta.tipo], SINONIMOS[meta.tipo], materiales.join(' '), specs].join(' '))
      };
    });
  }

  /* Cada palabra escrita debe aparecer (al inicio de una palabra); se toleran los plurales. */
  function buscar(lista, consulta) {
    var palabras = plano(consulta).split(/[^a-z0-9]+/).filter(function (w) {
      return w && ['de', 'en', 'con', 'para', 'y', 'el', 'la', 'los', 'las'].indexOf(w) < 0;
    });
    if (!palabras.length) return [];
    var patrones = palabras.map(function (w) {
      var raiz = w.length > 4 && /[^aeiou]es$/.test(w) ? w.slice(0, -2) : w.length > 3 && /s$/.test(w) ? w.slice(0, -1) : w;
      return new RegExp('(^|[^a-z0-9])' + raiz);
    });
    return lista.filter(function (x) {
      return patrones.every(function (re) { return re.test(x.texto); });
    }).sort(function (a, b) {
      return (patrones[0].test(b.nombre) ? 1 : 0) - (patrones[0].test(a.nombre) ? 1 : 0);
    });
  }

  function crear(tag, clase, texto) {
    var e = document.createElement(tag);
    if (clase) e.className = clase;
    if (texto) e.textContent = texto;
    return e;
  }

  var boton = crear('button', 'la-search-trigger');
  boton.type = 'button';
  boton.setAttribute('aria-label', 'Buscar joyas');
  boton.setAttribute('aria-expanded', 'false');
  boton.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/></svg>';
  header.insertBefore(boton, header.querySelector('.top-nav').nextSibling);

  var capa = crear('div', 'la-search');
  capa.hidden = true;
  capa.innerHTML =
    '<div class="la-search-panel" role="dialog" aria-modal="true" aria-label="Buscar en las colecciones">' +
      '<div class="la-search-row">' +
        '<input type="search" class="la-search-input" placeholder="Buscar joyas: Zafira, topos, anillo plata…" aria-label="Buscar joyas" autocomplete="off" enterkeyhint="search">' +
        '<button type="button" class="la-search-close" aria-label="Cerrar el buscador">&times;</button>' +
      '</div>' +
      '<div class="la-search-chips"></div>' +
      '<p class="la-search-status" aria-live="polite"></p>' +
      '<ul class="la-search-results"></ul>' +
    '</div>';
  document.body.appendChild(capa);

  var campo = capa.querySelector('.la-search-input');
  var chips = capa.querySelector('.la-search-chips');
  var estado = capa.querySelector('.la-search-status');
  var resultados = capa.querySelector('.la-search-results');
  var lista = [];

  ['Anillos', 'Topos', 'Candongas', 'Dijes', 'Pulseras', 'Argollas'].forEach(function (t) {
    var c = crear('button', 'la-search-chip', t);
    c.type = 'button';
    c.addEventListener('click', function () { campo.value = t; pintar(); campo.focus(); });
    chips.appendChild(c);
  });

  function pintar() {
    var q = campo.value.trim();
    var hallados = buscar(lista, q);
    resultados.textContent = '';
    chips.hidden = !!q;
    if (!q) { estado.textContent = 'Escribe un nombre, un tipo de joya, un material o una piedra.'; return; }
    if (!hallados.length) {
      estado.textContent = 'No encontramos joyas para "' + q + '". ';
      var wa = crear('a', '', 'Pregúntanos por WhatsApp');
      wa.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent('Hola, estoy buscando: ' + q);
      wa.target = '_blank';
      wa.rel = 'noopener';
      estado.appendChild(wa);
      return;
    }
    estado.textContent = hallados.length === 1 ? '1 joya' : hallados.length + ' joyas' +
      (hallados.length > MAX ? ' (se muestran ' + MAX + ')' : '');
    hallados.slice(0, MAX).forEach(function (x) {
      var li = crear('li');
      var a = crear('a', 'la-search-item');
      a.href = '#/producto/' + x.p.id;
      var img = crear('img');
      img.src = x.p.cardImg || x.p.img;
      img.alt = '';
      img.loading = 'lazy';
      var datos = crear('span', 'la-search-data');
      datos.appendChild(crear('strong', '', x.p.name));
      datos.appendChild(crear('small', '', x.tipo + ' · ' + x.material));
      datos.appendChild(crear('em', '', x.p.price));
      a.appendChild(img);
      a.appendChild(datos);
      a.addEventListener('click', function () { cerrar(false); });
      li.appendChild(a);
      resultados.appendChild(li);
    });
  }

  function abrir() {
    lista = indice();
    capa.hidden = false;
    boton.setAttribute('aria-expanded', 'true');
    document.documentElement.classList.add('la-search-open');
    campo.value = '';
    pintar();
    campo.focus();
  }

  function cerrar(devolverFoco) {
    if (capa.hidden) return;
    capa.hidden = true;
    boton.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('la-search-open');
    if (devolverFoco) boton.focus();
  }

  boton.addEventListener('click', function () { if (capa.hidden) abrir(); else cerrar(true); });
  capa.querySelector('.la-search-close').addEventListener('click', function () { cerrar(true); });
  capa.addEventListener('click', function (e) { if (e.target === capa) cerrar(true); });
  campo.addEventListener('input', pintar);
  campo.addEventListener('keydown', function (e) {
    var primero = resultados.querySelector('a');
    if (e.key === 'Enter' && primero) primero.click();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(true); });
  window.addEventListener('hashchange', function () { cerrar(false); });
})();
