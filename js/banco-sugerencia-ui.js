/* Botón "Sugerir del banco" junto al Motivo visual principal (fichas A/B/C).
   Usa los bancos reales del Taller: géneros de Displate y familias costeñas (mercados Colombia / Diáspora).
   No cambia el motor: solo rellena el campo "Personalizar" con un motivo del banco, y tú decides si lo dejas, lo editas o lo borras. */
(function () {
  'use strict';
  var FICHAS = ['A', 'B', 'C'];
  var clicks = { A: 0, B: 0, C: 0 };

  function el(id) { return document.getElementById(id); }
  function val(id) { var e = el(id); return e ? String(e.value || '') : ''; }
  function dispara(e) {
    ['input', 'change'].forEach(function (t) { e.dispatchEvent(new Event(t, { bubbles: true })); });
  }

  function sugerir(k) {
    var idx = FICHAS.indexOf(k);
    var producto = val('product');
    var mercado = val('market');
    var n = clicks[k]++;
    var seed = val('serie') + '|' + val('concept') + '|' + k + '|' + n;
    var texto = '', etiqueta = '';

    if (producto === 'DISPLATE' && typeof window.getDisplateMotivos === 'function' && window.DISPLATE_BANCO) {
      var gen = typeof window.getDisplateGenero === 'function'
        ? window.getDisplateGenero({ manual: val('displateGenre'), market: mercado, index: idx, seed: val('concept') + '|' + val('serie') })
        : null;
      if (!gen) return { ok: false, msg: 'No pude decidir el género de la lámina.' };
      var lista = window.getDisplateMotivos(gen.id, 3, seed, 'es');
      if (!lista.length) return { ok: false, msg: 'El género "' + gen.label + '" todavía no tiene banco. Elige otro género de lámina o escribe tú el motivo.' };
      texto = lista[n % lista.length]; etiqueta = gen.label;
    } else if ((mercado === 'colombia' || mercado === 'diaspora_col') && typeof window.getCostenoMotivos === 'function' && window.BANCO_COSTENO_FAMILIAS) {
      var fams = Object.keys(window.BANCO_COSTENO_FAMILIAS);
      var fam = fams[(idx + n) % fams.length];
      var items = window.getCostenoMotivos(fam, 3, seed);
      if (!items.length) return { ok: false, msg: 'La familia costeña elegida no tiene motivos.' };
      var it = items[n % items.length];
      texto = it.dibujable || it.es; etiqueta = window.BANCO_COSTENO_FAMILIAS[fam];
    } else if (!/^gospel/.test(mercado) && typeof window.getMitosMotivos === 'function') {
      var mi = window.getMitosMotivos(3, seed);
      var m = mi[n % mi.length];
      texto = m.dibujable; etiqueta = 'Mitos y leyendas — ' + m.es;
    } else {
      return { ok: false, msg: 'Para esta combinación no hay banco todavía (hay para Displate, para Colombia / Diáspora y mitos y leyendas para mercados laicos).' };
    }

    var sel = el('motivoVisual' + k), inp = el('motivoVisualCustom' + k);
    if (!sel || !inp) return { ok: false, msg: 'No encontré el campo del motivo de la ficha ' + k + '.' };
    sel.value = 'personalizar'; dispara(sel);
    inp.value = texto; dispara(inp);
    return { ok: true, msg: 'Banco · ' + etiqueta + '. Puedes editarlo o volver a pulsar para otra opción.' };
  }

  function montar() {
    FICHAS.forEach(function (k) {
      var inp = el('motivoVisualCustom' + k);
      if (!inp || el('bancoSugerir' + k)) return;
      var fila = document.createElement('div');
      fila.style.cssText = 'display:flex;gap:8px;align-items:center;margin-top:6px;flex-wrap:wrap';
      var btn = document.createElement('button');
      btn.type = 'button'; btn.id = 'bancoSugerir' + k; btn.className = 'btn-secondary';
      btn.textContent = 'Sugerir del banco';
      var msg = document.createElement('span');
      msg.id = 'bancoSugerirMsg' + k; msg.className = 'hint'; msg.setAttribute('aria-live', 'polite');
      btn.addEventListener('click', function () { msg.textContent = sugerir(k).msg; });
      fila.appendChild(btn); fila.appendChild(msg);
      inp.parentNode.insertBefore(fila, inp.nextSibling);
    });
  }

  window.BancoSugerenciaUI = { sugerir: sugerir, montar: montar };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})();
