/* MODO ARTE FINAL: una sola imagen del arte aprobado, sin hoja de contactos ni mockups,
   en el formato más grande que corresponda al producto. Dos caminos:
   (a) con la imagen de la ficha aprobada adjunta: «reprodúcela tal cual, solo más grande y nítida»;
   (b) sin imagen: se reconstruye la ficha desde sus datos fijos (estilo, tratamiento, jerarquía, layout, paleta, motivo, textos).
   Los tamaños por producto son ORIENTATIVOS y editables en pantalla; solo Displate está verificado
   (mínimo 2900 x 4060 px, proporción 5:7). GPT no sube la resolución de verdad: redibuja. */
(function (root) {
  'use strict';

  var FONDOS = {
    blanco: 'fondo liso blanco puro (#FFFFFF), sin sombras, sin degradados, sin suelo',
    negro: 'fondo liso negro puro (#000000), sin sombras, sin degradados',
    chroma: 'fondo de un solo color plano verde (#00B140) que NO aparece en el arte, sin sombras ni degradados (para recortarlo y vectorizar sin que se confunda con colores claros del dibujo)',
    transparente: 'fondo transparente (PNG con canal alfa), sin sombras ni halos'
  };

  /* proporcion/orientacion/minPx son orientativos salvo DISPLATE (verificado). sangrado = el arte llena todo el lienzo. */
  var TAMANOS = {
    'DISPLATE': { proporcion: '5:7', orientacion: 'vertical', minPx: '2900 × 4060 px', sangrado: true, verificado: true },
    'CAMISETA SOFT': { proporcion: '4:5', orientacion: 'vertical', minPx: '', sangrado: false },
    'CAMISETA APPAREL': { proporcion: '4:5', orientacion: 'vertical', minPx: '', sangrado: false },
    'HOODIE': { proporcion: '4:5', orientacion: 'vertical', minPx: '', sangrado: false },
    'ILUSTRACION PREMIUM APPAREL': { proporcion: '3:4', orientacion: 'vertical', minPx: '', sangrado: false },
    'GORRA': { proporcion: '2:1', orientacion: 'horizontal', minPx: '', sangrado: false },
    'MUG': { proporcion: '9:3.5', orientacion: 'horizontal', minPx: '', sangrado: false },
    'MOCHILA': { proporcion: '4:5', orientacion: 'vertical', minPx: '', sangrado: false },
    'TOTE BAG': { proporcion: '4:5', orientacion: 'vertical', minPx: '', sangrado: false },
    'FUNDA MÓVIL': { proporcion: '1:2', orientacion: 'vertical', minPx: '', sangrado: true },
    'STICKER INDIVIDUAL TROQUELADO': { proporcion: '1:1', orientacion: 'cuadrado', minPx: '', sangrado: false },
    'STICKER SHEET': { proporcion: '1:1', orientacion: 'cuadrado', minPx: '', sangrado: false }
  };

  function limpia(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }

  function tamanoDe(producto, tamano) {
    var k = limpia(producto).toUpperCase();
    if (k === 'MOCHILA' && tamano === 'toda') return { proporcion: '3900:4575', orientacion: 'vertical', minPx: '3900x4575 px', sangrado: true };
    return TAMANOS[k] || { proporcion: '4:5', orientacion: 'vertical', minPx: '', sangrado: false };
  }

  function lineaFormato(t, fmt) {
    fmt = fmt || {};
    var prop = limpia(fmt.proporcion) || t.proporcion;
    var ori = limpia(fmt.orientacion) || t.orientacion;
    var px = limpia(fmt.minPx) || t.minPx;
    return 'FORMATO: ' + (ori ? 'orientación ' + ori + ', ' : '') + 'proporción ' + prop + (px ? ', mínimo ' + px : '')
      + ', a la máxima resolución nativa que permita la herramienta; imagen nativa sin reescalar ni estirar'
      + (t.sangrado ? '; el arte llena todo el lienzo, sin márgenes blancos ni marco.' : '; el arte centrado con margen limpio alrededor.');
  }

  /* o: { producto, ficha:'A', fichaDatos:{estilo,tratamiento,jerarquia,layout,objeto,audiencia,paleta:[...]},
          motivo, textos:[...], conImagen:bool, fondo, formato:{proporcion,orientacion,minPx} } */
  function promptFinal(o) {
    o = o || {};
    var t = tamanoDe(o.producto, o.tamano);
    var detras = /^(GORRA|MUG|FUNDA|STICKER)/.test(String(o.producto || '')) ? '' : limpia(o.detras);
    var fondoKey = t.sangrado ? null : (FONDOS[o.fondo] ? o.fondo : 'blanco'); /* si el arte llena el lienzo, el fondo es el del arte */
    var L = [];
    L.push('ARTE FINAL · ' + limpia(o.producto || 'producto') + (o.ficha ? ' · ficha ' + o.ficha : ''));
    L.push('Entrega UNA sola imagen con el arte terminado. Sin hoja de contactos, sin mockups, sin fotos de personas ni prendas, sin paletas de color, sin etiquetas, encabezados ni rótulos.');
    if (o.conImagen) {
      L.push('Con la imagen aprobada adjunta (la ficha ' + (o.ficha || '') + '), reprodúcela TAL CUAL: mismo dibujo, misma composición, misma posición de cada elemento, mismo estilo, misma mano del artista (trazo, grosor y acabado), mismos colores y mismos textos con las mismas palabras exactas. No la rediseñes, no cambies la pose, no añadas ni quites elementos, no cambies la tipografía. Solo reconstrúyela más grande, con bordes y detalles nítidos.');
      L.push('Si no puedes conservar algún detalle pequeño, simplifícalo sin cambiar el resto, y no lo sustituyas por otra cosa.');
    } else {
      if (detras) L.push('Detrás del dibujo, en letras enormes que este tapa en parte: «' + detras + '»' + (limpia(o.detrasForma) ? ', ' + limpia(o.detrasForma) : '') + '.');
      var d = o.fichaDatos || {};
      var datos = [];
      if (d.estilo) datos.push('estilo ' + limpia(d.estilo));
      if (d.tratamiento) datos.push('tratamiento ' + limpia(d.tratamiento));
      if (d.jerarquia) datos.push('jerarquía ' + limpia(d.jerarquia));
      if (d.layout) datos.push('layout ' + limpia(String(d.layout).split(':')[0]));
      if (d.audiencia) datos.push('audiencia ' + limpia(d.audiencia));
      if (datos.length) L.push('Genera solo la ficha ' + (o.ficha || '') + ' con estos datos FIJOS (no los cambies): ' + datos.join(' · ') + '.');
      if (limpia(d.mano)) L.push('Mano del artista (en el dibujo y en las letras): ' + limpia(d.mano) + '. Nada genérico ni de banco de imágenes.');
      if (limpia(o.motivo)) L.push('Motivo visual principal (obligatorio, dibújalo completo): ' + limpia(o.motivo) + '.');
      else if (limpia(d.objeto)) L.push('Objeto principal: ' + limpia(d.objeto) + '.');
      if (d.paleta && d.paleta.length) L.push('Paleta cerrada: ' + d.paleta.map(limpia).filter(Boolean).join(', ') + '. No uses otros colores.');
    }
    var textos = (o.textos || []).map(limpia).filter(Boolean);
    if (textos.length) L.push('TEXTOS (exactamente estas letras, sin añadir ni quitar palabras): ' + textos.join(' / ') + '.');
    L.push(lineaFormato(t, o.formato));
    if (fondoKey) L.push('FONDO: ' + FONDOS[fondoKey] + '.');
    else L.push('FONDO: el propio del arte (llena todo el lienzo); sin textura de papel añadida ni marcos.');
    L.push('Contornos cerrados y trazo limpio, sin ruido, grano ni compresión visible. No inventes resolución: si la herramienta no alcanza el tamaño pedido, entrega el máximo nativo que pueda sin estirar.');
    return L.join('\n');
  }

  var api = { promptFinal: promptFinal, tamanoDe: tamanoDe, TAMANOS: TAMANOS, FONDOS: FONDOS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.ModoFinal = api;

  /* UI */
  if (typeof document !== 'undefined') {
    var $ = function (id) { return document.getElementById(id); };
    var ready = function (fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); };

    function datosFicha(k) {
      var r = root.LAST_RESULT, v = r && r.set && r.set[k];
      if (!v) return null;
      var esq = v._esquema || null;
      var tk = String(v.tratamiento || '').split(/[:\s—-]/)[0];
      var DA = root.DIRECCION_ARTE, i = ['A', 'B', 'C'].indexOf(k);
      var m = DA && typeof MOTOR_STATE !== 'undefined' ? DA.manosDelSet(['A', 'B', 'C'].map(function (x) { return (r.set[x] || {}).estilo; }), MOTOR_STATE)[i] : null;
      return {
        mano: m ? m.label + ': ' + m.line : '',
        estilo: v.estilo, tratamiento: tk, jerarquia: v.jerarquiaVisual, layout: v.layout,
        objeto: v.objeto, audiencia: v.audiencia,
        paleta: esq ? ['fondo ' + esq.bg, 'dominante ' + esq.dom, 'acento ' + esq.acc, 'tinta ' + esq.ink] : []
      };
    }

    function rellenarFormato() {
      var t = tamanoDe(($('finalProducto') || {}).value, ($('stampSize') || {}).value);
      if ($('finalProporcion')) $('finalProporcion').value = t.proporcion;
      if ($('finalOrientacion')) $('finalOrientacion').value = t.orientacion;
      if ($('finalMinPx')) $('finalMinPx').value = t.minPx;
      var h = $('finalFormatoNota');
      if (h) h.textContent = t.verificado ? 'Medida verificada de la tienda.' : 'Medida orientativa: ajústala a la que pida tu tienda o tu proveedor.';
    }

    function generar() {
      var k = ($('finalFicha') || {}).value || 'A';
      var conImagen = ($('finalImagen') || {}).value === 'si';
      var textos = [];
      ['message', 'support', 'microtextos'].forEach(function (id) { var v = limpia(($(id) || {}).value); if (v) textos.push('«' + v.replace(/\s*\n\s*/g, '» / «') + '»'); });
      var out = promptFinal({
        producto: ($('finalProducto') || {}).value, tamano: ($('stampSize') || {}).value, ficha: k, conImagen: conImagen,
        fichaDatos: conImagen ? null : datosFicha(k),
        motivo: ($('motivoVisualCustom' + k) || {}).value || '',
        textos: textos, detras: ($('backText') || {}).value, detrasForma: typeof _formaLetrasDetras === 'function' ? _formaLetrasDetras() : '', fondo: ($('finalFondo') || {}).value,
        formato: { proporcion: ($('finalProporcion') || {}).value, orientacion: ($('finalOrientacion') || {}).value, minPx: ($('finalMinPx') || {}).value }
      });
      $('finalOut').value = out;
      var st = $('finalEstado');
      if (st) {
        st.textContent = conImagen
          ? 'Listo. Pégalo en un chat NUEVO junto con la imagen de la ficha ' + k + ' (solo esa ficha, recortada o la imagen entera si no hay hoja).'
          : (datosFicha(k) ? 'Listo, desde los datos de la ficha ' + k + '. Sin imagen adjunta el dibujo saldrá parecido, no idéntico: para que sea el mismo, anexa la ficha aprobada.' : 'Genera primero las fichas para que el Taller conozca sus datos, o usa «con imagen anexa».');
      }
    }

    root.abrirArteFinal = function (k) {
      var pan = $('finalPanel');
      if (!pan) return;
      pan.setAttribute('data-forzado', '1');
      pan.hidden = false; pan.style.display = '';
      pan.open = true;
      if ($('finalFicha')) $('finalFicha').value = k;
      if ($('finalProducto') && $('product')) $('finalProducto').value = $('product').value;
      rellenarFormato();
      generar();
      try { pan.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {}
    };

    ready(function () {
      var bGen = $('btnFinalGenerar'), bCopy = $('btnFinalCopiar');
      if (!bGen) return;
      var sel = $('finalProducto');
      if (sel && $('product')) {
        sel.innerHTML = $('product').innerHTML;
        sel.value = $('product').value;
        $('product').addEventListener('change', function () { sel.value = $('product').value; rellenarFormato(); });
        sel.addEventListener('change', rellenarFormato);
        if ($('stampSize')) $('stampSize').addEventListener('change', rellenarFormato);
      }
      rellenarFormato();
      bGen.addEventListener('click', generar);
      if (bCopy) bCopy.addEventListener('click', function () { var t = $('finalOut'); if (!t || !t.value) return; t.select(); try { document.execCommand('copy'); } catch (e) {} });
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);
