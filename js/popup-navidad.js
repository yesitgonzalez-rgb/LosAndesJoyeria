/* Popup de bienvenida navideño: 5 % en la primera compra. Componente independiente.
   Para cambiar el banner: reemplazar el archivo de IMAGEN (1536x1024, misma disposición de botones).
   Para quitar el popup: borrar en home-propuesta.html las líneas de popup-navidad.css y popup-navidad.js.
   Para volver a verlo al probar: home-propuesta.html?popup=ver */
(function () {
  'use strict';

  var IMAGEN = 'assets/images/banners/popup-navidad.jpg?v=1';
  var DESTINO = '#/coleccion';
  var ESPERA_MS = 2000;
  var DIAS_SIN_MOSTRAR = 7;
  var CLAVE_CIERRE = 'la_popup_navidad_cerrado';
  var CLAVE_VISITA = 'la_popup_navidad_visto';
  var forzar = /[?&]popup=ver(&|$)/.test(location.search);

  var capa = null, temporizador = null, focoAnterior = null, scrollAnterior = null;

  function leer(almacen, clave) { try { return window[almacen].getItem(clave); } catch (e) { return null; } }
  function guardar(almacen, clave, valor) { try { window[almacen].setItem(clave, valor); } catch (e) {} }

  function enHome() { return location.hash.replace(/^#\/?/, '') === ''; }
  function otroPanelAbierto() { return !!document.querySelector('#eva-overlay:not([hidden]), .cart-overlay:not([hidden]), .la-search:not([hidden])'); }

  function yaNoToca() {
    if (forzar) return false;
    if (leer('sessionStorage', CLAVE_VISITA)) return true;
    var cerrado = Number(leer('localStorage', CLAVE_CIERRE) || 0);
    return Date.now() - cerrado < DIAS_SIN_MOSTRAR * 864e5;
  }

  function programar() {
    clearTimeout(temporizador);
    if (capa || !enHome() || yaNoToca()) return;
    new Image().src = IMAGEN; /* se descarga durante la espera, después de cargar el sitio */
    temporizador = setTimeout(function () {
      if (!capa && enHome() && !otroPanelAbierto()) abrir();
    }, ESPERA_MS);
  }

  function abrir() {
    capa = document.createElement('div');
    capa.className = 'la-promo';
    capa.innerHTML =
      '<div class="la-promo-caja" role="dialog" aria-modal="true" aria-labelledby="la-promo-titulo">' +
        '<div class="la-promo-banner">' +
          '<img src="' + IMAGEN + '" width="1536" height="1024" alt="Los Andes Joyería: 5 % de descuento en tu primera compra, aplicable a cualquier colección de la joyería.">' +
        '</div>' +
        '<div class="la-promo-movil">' +
          '<p class="la-promo-marca">Los Andes <span>Joyería</span></p>' +
          '<p class="la-promo-titulo"><strong>5%</strong> <em>de descuento</em> en tu primera compra</p>' +
          '<p class="la-promo-texto">Aplicable a cualquier colección de la joyería.</p>' +
        '</div>' +
        '<h2 class="la-promo-oculto" id="la-promo-titulo">5 % de descuento en tu primera compra</h2>' +
        '<button type="button" class="la-promo-x" data-cerrar aria-label="Cerrar promoción"><span aria-hidden="true">&#10005;</span></button>' +
        '<button type="button" class="la-promo-ver" data-ver><span>Descubre nuestras colecciones</span></button>' +
        '<button type="button" class="la-promo-no" data-cerrar><span>Ahora no, gracias</span></button>' +
        '<p class="la-promo-legal">Sujeto a las condiciones comerciales.</p>' +
        '<i class="la-promo-destello"></i><i class="la-promo-destello"></i><i class="la-promo-destello"></i><i class="la-promo-destello"></i>' +
      '</div>';

    capa.addEventListener('click', function (e) {
      if (e.target === capa || e.target.closest('[data-cerrar]')) cerrar(true);
      else if (e.target.closest('[data-ver]')) { cerrar(false); location.hash = DESTINO; }
    });

    focoAnterior = document.activeElement;
    scrollAnterior = [document.documentElement.style.overflow, document.body.style.overflow];
    document.documentElement.style.overflow = document.body.style.overflow = 'hidden';
    document.body.appendChild(capa);
    window.addEventListener('keydown', teclado, true);
    guardar('sessionStorage', CLAVE_VISITA, '1');
    capa.querySelector('.la-promo-x').focus({ preventScroll: true });
  }

  function cerrar(devolverFoco) {
    if (!capa) return;
    guardar('localStorage', CLAVE_CIERRE, String(Date.now()));
    window.removeEventListener('keydown', teclado, true);
    capa.remove();
    capa = null;
    document.documentElement.style.overflow = scrollAnterior[0];
    document.body.style.overflow = scrollAnterior[1];
    if (devolverFoco && focoAnterior && focoAnterior.focus) focoAnterior.focus({ preventScroll: true });
  }

  /* En fase de captura, para que Escape cierre solo este popup y el Tab no salga de él. */
  function teclado(e) {
    if (e.key === 'Escape') { e.stopImmediatePropagation(); e.preventDefault(); cerrar(true); return; }
    if (e.key !== 'Tab') return;
    var botones = capa.querySelectorAll('button');
    var primero = botones[0], ultimo = botones[botones.length - 1];
    if (!capa.contains(document.activeElement)) { e.preventDefault(); primero.focus(); }
    else if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
    else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
  }

  window.addEventListener('hashchange', function () {
    if (capa && !enHome()) cerrar(false);
    else programar();
  });

  if (document.readyState === 'complete') programar();
  else window.addEventListener('load', programar);
})();
