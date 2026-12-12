(function () {
  'use strict';

  /* Taller POD — «Traer ideas de un chat de IA».
     Lee la respuesta pegada (bloque taller-pod-ideas), muestra las ideas y carga la
     elegida en los campos. No genera nada solo: después se pulsa «Crear los 3 diseños». */

  var $ = function (id) { return document.getElementById(id); };
  var lectura = null;
  var cargada = null;

  function el(tag, css, txt) {
    var e = document.createElement(tag);
    if (css) e.style.cssText = css;
    if (txt != null) e.textContent = txt;
    return e;
  }

  function estado(msg, malo) {
    var e = $('puenteEstado');
    if (!e) return;
    e.textContent = msg || '';
    e.style.color = malo ? '#eb5757' : '';
  }

  function pintar() {
    var cont = $('puenteLista');
    if (!cont) return;
    cont.replaceChildren();
    if (!lectura || !lectura.ok) return;
    cont.appendChild(el('div', 'margin:8px 0 4px;font-size:12px;opacity:.75',
      'Serie «' + (lectura.serie || 'sin nombre') + '» · mercado ' + lectura.mercado + (lectura.producto ? ' · ' + lectura.producto : '') + ' · ' + lectura.ideas.length + ' idea(s)'));
    lectura.ideas.forEach(function (idea) {
      var fila = el('div', 'padding:8px 10px;margin:6px 0;border:1px solid rgba(255,255,255,.14);border-radius:8px' + (cargada === idea.n ? ';border-color:#6fcf97' : ''));
      fila.appendChild(el('div', 'font-weight:600', idea.n + '. ' + idea.concepto));
      fila.appendChild(el('div', 'font-size:12px;opacity:.8', 'Texto en el arte: ' + (idea.mensaje ? '«' + idea.mensaje + '»' : '(sin texto)') + (idea.apoyo ? ' · apoyo «' + idea.apoyo + '»' : '')));
      var mo = ['A', 'B', 'C'].filter(function (k) { return idea.motivos[k]; }).map(function (k) { return k + ': ' + idea.motivos[k]; });
      if (mo.length) fila.appendChild(el('div', 'font-size:12px;opacity:.8', 'Motivos → ' + mo.join(' · ')));
      if (idea.avisos.length) fila.appendChild(el('div', 'font-size:12px;color:#f2c94c', 'Avisos: ' + idea.avisos.join('; ')));
      var b = el('button', 'margin-top:6px;font-size:12px;padding:5px 12px', cargada === idea.n ? 'Cargada ✓ — volver a cargar' : 'Cargar en el Taller');
      b.type = 'button'; b.className = 'ghost'; b.setAttribute('data-puente-idea', String(idea.n));
      b.onclick = function () { cargar(idea); };
      fila.appendChild(b);
      cont.appendChild(fila);
    });
  }

  function leer() {
    var P = window.PuenteTaller;
    if (!P) { estado('El módulo del puente no cargó.', true); return; }
    var r = P.parse($('puenteTexto').value);
    if (!r.obj) { lectura = null; pintar(); estado(r.error, true); return; }
    var v = P.validar(r.obj);
    lectura = v; cargada = null;
    if (!v.ok) { pintar(); estado(v.errores.join(' '), true); return; }
    pintar();
    estado('Leí ' + v.ideas.length + ' idea(s).' + (v.avisos.length ? ' Avisos: ' + v.avisos.join('; ') : '') + ' Elige una y cárgala; luego pulsa «Crear los 3 diseños».');
  }

  function cargar(idea) {
    var P = window.PuenteTaller;
    if (!P || !lectura) return;
    var r = P.aplicarIdea(idea, { mercado: lectura.mercado, producto: lectura.producto, serie: lectura.serie });
    cargada = idea.n;
    pintar();
    estado('Idea ' + idea.n + ' cargada (' + r.hecho.join(', ') + ').' + (r.falta.length ? ' No se pudo cargar: ' + r.falta.join(', ') + '.' : '') + ' Revisa los campos y pulsa «Crear los 3 diseños».', r.falta.length > 0 && r.hecho.indexOf('concepto') === -1);
  }

  function init() {
    var bl = $('puenteLeer'), bc = $('puenteLimpiar');
    if (bl) bl.addEventListener('click', leer);
    if (bc) bc.addEventListener('click', function () { $('puenteTexto').value = ''; lectura = null; cargada = null; pintar(); estado(''); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
