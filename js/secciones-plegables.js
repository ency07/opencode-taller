/* SECCIONES PLEGABLES CON «FIJAR»: para que la pantalla no sea un scroll eterno.
   - Columna izquierda (acordeones): al abrir una sección se cierran las demás, salvo las que tengan el pin activado.
   - Columna derecha (Control de calidad, Ficha de publicación…): se pueden contraer desde su título.
   - El pin (📌) deja una sección abierta aunque abras otras; se recuerda entre sesiones.
   Solo cambia la visibilidad; no toca ids, valores ni lógica del motor. */
(function () {
  'use strict';
  var CLAVE = 'POD2|taller|secciones-fijas';
  var fijas = {};
  try { fijas = JSON.parse(window.localStorage.getItem(CLAVE) || '{}') || {}; } catch (e) { fijas = {}; }
  function guardar() { try { window.localStorage.setItem(CLAVE, JSON.stringify(fijas)); } catch (e) {} }

  function botonPin(id, alCambiar) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'tp-pin';
    b.textContent = '\uD83D\uDCCC';
    function pintar() {
      var on = !!fijas[id];
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.title = on ? 'Fija: se queda abierta. Pulsa para soltarla' : 'Dejar fija abierta';
      b.setAttribute('aria-label', b.title);
    }
    pintar();
    b.addEventListener('click', function (ev) {
      ev.preventDefault(); ev.stopPropagation();
      if (fijas[id]) delete fijas[id]; else fijas[id] = 1;
      guardar(); pintar(); alCambiar(!!fijas[id]);
    });
    return b;
  }

  /* 1) acordeones de la izquierda */
  function acordeones() {
    var todos = [].slice.call(document.querySelectorAll('details.tp-accordion[data-grupo]'));
    if (!todos.length) return false;
    var bloqueo = false;
    todos.forEach(function (det) {
      var id = 'acc:' + det.getAttribute('data-grupo');
      var sum = det.querySelector('summary');
      if (!sum || sum.querySelector('.tp-pin')) return;
      sum.appendChild(botonPin(id, function (on) { if (on) det.open = true; }));
      if (fijas[id]) det.open = true;
      det.addEventListener('toggle', function () {
        if (!det.open || bloqueo) return;
        bloqueo = true;
        todos.forEach(function (o) { if (o !== det && o.open && !fijas['acc:' + o.getAttribute('data-grupo')]) o.open = false; });
        bloqueo = false;
      });
    });
    return true;
  }

  /* 2) paneles sueltos de la derecha */
  function panelesDerecha() {
    var abiertosPorDefecto = { 'Control de calidad': true };
    [].slice.call(document.querySelectorAll('.right-col > .panel')).forEach(function (p) {
      var t = p.querySelector(':scope > .panel-title');
      if (!t || t.querySelector('.tp-pin')) return;
      var nombre = (t.textContent || '').replace(/\s+/g, ' ').trim();
      var id = 'panel:' + (p.id || nombre.slice(0, 24));
      p.classList.add('tp-plegable');
      t.classList.add('tp-plegable-titulo');
      t.setAttribute('role', 'button'); t.setAttribute('tabindex', '0');
      function aplicar(cerrado) { p.classList.toggle('tp-cerrado', cerrado); t.setAttribute('aria-expanded', cerrado ? 'false' : 'true'); }
      var cerradoInicial = !(fijas[id] || abiertosPorDefecto[nombre.slice(0, 18)]);
      aplicar(cerradoInicial);
      t.appendChild(botonPin(id, function (on) { if (on) aplicar(false); }));
      function alternar() { aplicar(!p.classList.contains('tp-cerrado')); }
      t.addEventListener('click', alternar);
      t.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); alternar(); } });
    });
  }

  function iniciar() {
    /* el shell arma los acordeones al cargar; si aún no están, reintenta un instante */
    var intentos = 0;
    (function probar() {
      var ok = acordeones();
      panelesDerecha();
      if (!ok && intentos++ < 20) setTimeout(probar, 150);
    })();
  }
  window.abrirSeccionDerecha = function (id) { var p = document.getElementById(id); if (p && p.classList.contains('tp-plegable')) p.classList.remove('tp-cerrado'); };
  if (document.readyState !== 'loading') iniciar(); else document.addEventListener('DOMContentLoaded', iniciar);
})();
