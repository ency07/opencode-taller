/* Taller POD · Registro técnico de paletas
   --------------------------------------------------------------------------
   Muestra dentro de "Control de calidad" (en un desplegable) el registro de
   paletas de las fichas 01A · 01B · 01C ya generadas.

   Fuente de verdad: el mismo DOM que renderiza las fichas (#cards .vcard),
   leyendo los swatches (.sw) que el motor escribe con los colores del esquema
   de cada ficha. No genera colores nuevos ni inventa datos: si no hay fichas,
   se muestra el estado vacío.

   No modifica #cards ni ningún campo del formulario. */
(function () {
  'use strict';

  var CONTENEDOR = 'registroPaletas';
  var DETALLE = 'paletaLog';
  var INICIAL = 'Los diseños aún no han generado paletas.';

  function $(id) { return document.getElementById(id); }

  function recortar(s, n) {
    s = String(s == null ? '' : s);
    return s.length > n ? s.slice(0, n) + '…' : s;
  }

  /* Lee las fichas renderizadas: nombre, estilo y swatches del esquema. */
  function leerFichas() {
    var fichas = [];
    var cards = $('cards');
    if (!cards) return fichas;

    Array.prototype.forEach.call(cards.querySelectorAll('.vcard'), function (v) {
      var nombre = v.querySelector('.vname');
      var estilo = v.querySelector('.vstyle');
      var sws = v.querySelectorAll('.sw');
      var colores = [];
      Array.prototype.forEach.call(sws, function (sw) {
        var bg = sw.style.backgroundColor || sw.style.background || '';
        if (bg) colores.push(bg);
      });
      if (!colores.length) return; // ficha sin esquema de color: no entra al registro

      fichas.push({
        nombre: nombre ? String(nombre.textContent || '').trim() : 'Ficha',
        estilo: estilo ? String(estilo.textContent || '').trim() : '',
        colores: colores.slice(0, 6)
      });
    });

    return fichas;
  }

  function pintarFicha(ficha) {
    var fila = document.createElement('div');
    fila.className = 'palette-row';

    var nombre = document.createElement('span');
    nombre.className = 'pname';
    nombre.textContent = ficha.nombre;

    var estilo = document.createElement('span');
    estilo.className = 'pstyle';
    estilo.textContent = ficha.estilo || 'sin estilo';

    var swatches = document.createElement('span');
    swatches.className = 'swatches';
    ficha.colores.forEach(function (c) {
      var n = document.createElement('i');
      n.style.background = c;
      n.title = c;
      swatches.appendChild(n);
    });

    fila.appendChild(nombre);
    fila.appendChild(estilo);
    fila.appendChild(swatches);
    return fila;
  }

  function render() {
    var cont = $(CONTENEDOR);
    var det = $(DETALLE);
    if (!cont) return;

    var fichas = leerFichas();
    cont.textContent = '';

    if (!fichas.length) {
      var p = document.createElement('p');
      p.className = 'hint';
      p.textContent = INICIAL;
      cont.appendChild(p);
      if (det) det.removeAttribute('open');
      return;
    }

    fichas.forEach(function (f) { cont.appendChild(pintarFicha(f)); });

    /* Abre el registro solo cuando hay contenido real que revisar. */
    if (det) det.open = true;
  }

  function init() {
    if (!$('cards')) return; /* degradación: sin fichas, no hay registro que actualizar */
    render();

    /* Las fichas se re-draw en cada generación: se relee el registro. */
    try {
      var obs = new MutationObserver(function () { render(); });
      obs.observe($('cards'), { childList: true, subtree: true });
    } catch (e) { /* sin observer: el registro queda con el estado inicial */ }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /* API mínima para pruebas. */
  window.RegistroPaletas = { render: render, recortar: recortar };
})();