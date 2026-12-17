/* SECCIONES PLEGABLES CON «FIJAR» para el Constructor y el Sistema matriz (el Taller usa secciones-plegables.js).
   - Cada sección se contrae desde su título; al abrir una se cierran las demás de su grupo, salvo las fijadas con 📌.
   - Las fijadas se recuerdan entre sesiones. La sección con el botón Generar / el prompt resultante nunca se contrae.
   Solo cambia la visibilidad: no toca ids, valores ni lógica. */
(function () {
  'use strict';
  var pagina = document.documentElement.getAttribute('data-pagina') || '';
  var CLAVE = 'POD2|' + pagina + '|secciones-fijas';
  var fijas = {};
  try { fijas = JSON.parse(window.localStorage.getItem(CLAVE) || '{}') || {}; } catch (e) { fijas = {}; }
  function guardar() { try { window.localStorage.setItem(CLAVE, JSON.stringify(fijas)); } catch (e) {} }

  /* el mercado del Taller (y su subnicho) arranca fijo: es lo que condiciona todo el prompt */
  function esFija(s) { var id = 'sec:' + nombreDe(titulo(s)); if (fijas[id] === 1) return true; if (fijas[id] === 0) return false; return !!s._def; }
  function titulo(sec) { return sec.querySelector(':scope > h2'); }
  function nombreDe(t) { return (t.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40); }

  function secciones() {
    var out = [];
    var cand = [];
    if (pagina === 'constructor') cand = [].slice.call(document.querySelectorAll('.panel'));
    else if (pagina === 'sistema-matriz') cand = [].slice.call(document.querySelectorAll('body > section, section'));
    cand.forEach(function (s) {
      if (!titulo(s)) return;
      if (s.querySelector('#output, #btnGenerar')) return; /* el prompt generado no se contrae */
      out.push(s);
    });
    return out;
  }

  function iniciar() {
    var todas = secciones();
    if (!todas.length) return;
    var grupos = [];
    todas.forEach(function (s) {
      var g = grupos.filter(function (x) { return x.padre === s.parentNode; })[0];
      if (!g) { g = { padre: s.parentNode, items: [] }; grupos.push(g); }
      g.items.push(s);
    });
    grupos.forEach(function (g) {
      var bloqueo = false;
      g.items.forEach(function (s, i) {
        var t = titulo(s);
        var id = 'sec:' + nombreDe(t);
        s._def = !!s.querySelector('#mercadoTaller');
        s.classList.add('tp-plegable');
        t.classList.add('tp-plegable-titulo');
        t.setAttribute('role', 'button'); t.setAttribute('tabindex', '0');
        function cerrado() { return s.classList.contains('tp-cerrado'); }
        function poner(c) { s.classList.toggle('tp-cerrado', c); t.setAttribute('aria-expanded', c ? 'false' : 'true'); }
        function abrir() {
          poner(false);
          g.items.forEach(function (o) {
            if (o === s) return;
            var ot = titulo(o);
            if (!esFija(o)) { o.classList.add('tp-cerrado'); ot.setAttribute('aria-expanded', 'false'); }
          });
        }
        poner(!(esFija(s) || i === 0));
        var pin = document.createElement('button');
        pin.type = 'button'; pin.className = 'tp-pin'; pin.textContent = '\uD83D\uDCCC';
        function pintar() { var on = esFija(s); pin.setAttribute('aria-pressed', on ? 'true' : 'false'); pin.title = on ? 'Fija: se queda abierta. Pulsa para soltarla' : 'Dejar fija abierta'; pin.setAttribute('aria-label', pin.title); }
        pintar();
        pin.addEventListener('click', function (ev) { ev.preventDefault(); ev.stopPropagation(); if (esFija(s)) fijas[id] = 0; else { fijas[id] = 1; poner(false); } guardar(); pintar(); });
        t.appendChild(pin);
        function alternar() { if (cerrado()) abrir(); else poner(true); }
        t.addEventListener('click', alternar);
        t.addEventListener('keydown', function (e) { if (e.target === t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); alternar(); } });
        s._abrirSeccion = abrir;
      });
    });
    /* enlaces internos (#id) y foco: abren la sección que contiene el destino */
    function revelar(el) {
      var s = el && el.closest ? el.closest('.tp-plegable') : null;
      if (s && s.classList.contains('tp-cerrado') && s._abrirSeccion) s._abrirSeccion();
    }
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute('href').length < 2) return;
      try { revelar(document.getElementById(a.getAttribute('href').slice(1))); } catch (x) {}
    });
    document.addEventListener('focusin', function (e) { revelar(e.target); });
    window.abrirSeccionDe = revelar;
  }
  if (document.readyState !== 'loading') iniciar(); else document.addEventListener('DOMContentLoaded', iniciar);
})();
