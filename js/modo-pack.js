/* MODO PACK: genera un prompt por elemento para sacar las piezas de una composición ya hecha
   (mismo lienzo, misma posición, fondo liso) y venderlas como pack vectorizado.
   Fuentes de la lista: (2) la IA de visión detecta y tú corriges; (3) los motivos de la idea (Constructor/Taller). */
(function (root) {
  'use strict';
  var FONDOS = {
    chroma: 'fondo de un solo color plano verde (#00B140) que NO aparece en la pieza, sin sombras ni degradados (así los tonos claros del dibujo no se confunden con el fondo al vectorizar)',
    blanco: 'fondo liso blanco puro (#FFFFFF), sin sombras, sin degradados, sin suelo',
    negro: 'fondo liso negro puro (#000000), sin sombras, sin degradados',
    transparente: 'fondo transparente (PNG con canal alfa), sin sombras ni halos'
  };

  function limpia(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }

  /* "nombre — descripción" | "nombre: descripción" | "nombre". Líneas vacías se ignoran. */
  function parsearElementos(texto) {
    return String(texto || '').split(/\r?\n/).map(limpia).filter(Boolean).map(function (l) {
      var m = l.match(/^(.*?)\s*(?:—|–|\s-\s|:)\s+(.+)$/);
      var tapado = /\(tapad[oa]\)|\[tapad[oa]\]/i.test(l);
      l = l.replace(/\s*[\(\[]tapad[oa][\)\]]/ig, '');
      var nombre = limpia(m ? m[1].replace(/\s*[\(\[]tapad[oa][\)\]]/ig, '') : l);
      var desc = limpia(m ? m[2].replace(/\s*[\(\[]tapad[oa][\)\]]/ig, '') : '');
      return { nombre: nombre, descripcion: desc, tapado: tapado };
    }).filter(function (e) { return e.nombre; });
  }

  /* Un motivo del Constructor/Taller ("león entero, dos alas que lo cierran, flechas partidas que caen")
     se parte en elementos por comas. */
  function elementosDesdeMotivo(motivo) {
    return String(motivo || '').split(/\s*[,;]\s*|\s+y\s+(?=(?:un|una|dos|tres|el|la|los|las)\s)/i).map(limpia).filter(function (x) { return x.length > 2; }).map(function (x, i) {
      return { nombre: x.charAt(0).toUpperCase() + x.slice(1), descripcion: '', tapado: i > 0 };
    });
  }

  function promptElemento(el, i, n, o) {
    o = o || {};
    var fondo = FONDOS[o.fondo] || FONDOS.chroma;
    var L = [];
    L.push('PACK · PIEZA ' + (i + 1) + ' de ' + n + ': ' + el.nombre);
    L.push('Con la composición terminada adjunta como referencia, entrega SOLO este elemento' + (el.descripcion ? ' (' + el.descripcion + ')' : '') + '. Borra todo lo demás: los otros elementos, el texto y el fondo.');
    L.push('- Es el MISMO dibujo: mismo trazo, mismo grosor de línea, mismos colores planos y mismas proporciones que en la referencia. No lo rediseñes ni lo reinterpretes.');
    L.push('- Mismo lienzo, misma posición y mismo tamaño del elemento que en la composición, sin moverlo ni escalarlo, para poder apilar todas las piezas y reconstruir el arte.');
    L.push('- ' + (el.tapado ? 'Este elemento estaba parcialmente tapado por otros: completa la parte oculta con el mismo estilo y trazo, sin inventar detalles nuevos.' : 'Si alguna parte estaba tapada por otro elemento, complétala con el mismo estilo y trazo.'));
    L.push('- Fondo: ' + fondo + '. Contornos cerrados y bordes nítidos, aptos para vectorizar; sin ruido, grano ni compresión visible.');
    L.push('- Máxima resolución nativa de la herramienta, formato ' + limpia(o.formato || 'igual al de la referencia') + ', sin reescalar ni estirar.');
    return L.join('\n');
  }

  function promptTexto(txt, i, n, o) {
    var fondo = FONDOS[(o || {}).fondo] || FONDOS.chroma;
    return ['PACK · PIEZA ' + (i + 1) + ' de ' + n + ': TEXTO (capa de lettering)',
      'Con la composición adjunta como referencia, entrega SOLO el texto: ' + txt + '.',
      '- Mismo lettering, mismas letras, mismo tamaño y misma posición que en la referencia; no cambies la tipografía ni las proporciones. Conserva las capas del texto (palabra grande, frase, microtexto) con sus tamaños relativos.',
      '- Escribe exactamente las letras indicadas, sin añadir ni quitar palabras.',
      '- Fondo: ' + fondo + '. Bordes nítidos, aptos para vectorizar.',
      '- Máxima resolución nativa, mismo lienzo y misma posición que la referencia, sin reescalar.'].join('\n');
  }

  function generarPack(elementos, o) {
    o = o || {};
    var els = (elementos || []).filter(function (e) { return e && e.nombre; });
    var textos = (o.textos || []).map(limpia).filter(Boolean);
    var n = els.length + (textos.length ? 1 : 0);
    if (!n) return '';
    var head = 'PACK DE ELEMENTOS · ' + n + ' piezas\nOrden de trabajo: 1) genera primero la composición completa y apruébala; 2) con ESA imagen adjunta, pide cada pieza por separado con los prompts de abajo, siempre en el mismo chat o con la misma referencia; 3) revisa cada pieza contra el original antes de vectorizar; 4) vectoriza cada una y apílalas en CorelDRAW (mismo lienzo y posición).\n';
    var out = [head];
    els.forEach(function (e, i) { out.push(promptElemento(e, i, n, o)); });
    if (textos.length) out.push(promptTexto(textos.join(' / '), els.length, n, o));
    return out.join('\n\n---\n\n');
  }

  var api = { parsearElementos: parsearElementos, elementosDesdeMotivo: elementosDesdeMotivo, promptElemento: promptElemento, generarPack: generarPack };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.ModoPack = api;

  /* UI */
  if (typeof document !== 'undefined') {
    var $ = function (id) { return document.getElementById(id); };
    var ready = function (fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); };
    ready(function () {
      var bDesde = $('btnPackDesdeMotivo'), bGen = $('btnPackGenerar'), bCopy = $('btnPackCopiar');
      if (!bGen) return;
      if (bDesde) bDesde.addEventListener('click', function () {
        var k = ($('packMotivo') || {}).value || 'A';
        var mot = ($('motivoVisualCustom' + k) || {}).value || '';
        var st = $('packEstado');
        if (!limpia(mot)) { if (st) st.textContent = 'La idea ' + k + ' no tiene motivo escrito. Pega el JSON del Constructor o escribe el motivo en «Motivo visual principal».'; return; }
        $('packElementos').value = elementosDesdeMotivo(mot).map(function (e) { return e.nombre + (e.tapado ? ' (tapado)' : ''); }).join('\n');
        if (st) st.textContent = 'Elementos tomados del motivo ' + k + '. Revísalos: borra, junta o añade antes de generar.';
      });
      bGen.addEventListener('click', function () {
        var els = parsearElementos(($('packElementos') || {}).value);
        var textos = [];
        if (($('packConTexto') || {}).value === 'si') { ['message', 'support'].forEach(function (id) { var v = limpia(($(id) || {}).value); if (v) textos.push('«' + v + '»'); }); }
        var out = generarPack(els, { fondo: ($('packFondo') || {}).value, textos: textos, formato: ($('packFormato') || {}).value });
        $('packOut').value = out;
        var st = $('packEstado'); if (st) st.textContent = out ? 'Listo: ' + (els.length + (textos.length ? 1 : 0)) + ' prompts.' : 'Escribe al menos un elemento.';
      });
      if (bCopy) bCopy.addEventListener('click', function () { var t = $('packOut'); if (!t || !t.value) return; t.select(); try { document.execCommand('copy'); } catch (e) {} });
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);
