(function () {
  'use strict';

  /* Taller POD — Ficha de publicación (título, etiquetas y descripción ES/EN por plataforma).
     Misma filosofía que el puente: el Taller escribe el pedido para un chat de IA con un formato
     cerrado, la IA responde un bloque JSON y aquí se lee, se valida contra los límites de cada
     plataforma y se exporta ordenado por plataforma y colección. No inventa nada: si un límite
     no está verificado se avisa, no se bloquea. */

  var FORMATO = 'taller-pod-ficha-publicacion';
  var VERSION = 1;

  /* Límites. verificado:true = confirmado en la ayuda oficial de la plataforma (dic 2026).
     Los no verificados solo generan ADVERTENCIA, nunca error. */
  var PLATAFORMAS = {
    redbubble: {
      label: 'Redbubble',
      etiquetas: { min: 1, max: 15, maxChars: 50, verificado: true },
      titulo: { max: 50, verificado: false },
      descripcion: { max: 1000, verificado: false },
      idiomas: ['es', 'en']
    },
    displate: {
      label: 'Displate',
      etiquetas: { min: 7, max: 15, maxChars: 40, verificado: true, nota: 'Displate pide 7 a 20 etiquetas en el manual y 15 en el blog; se usa 7–15 y no se pueden editar después.' },
      titulo: { max: 60, verificado: false },
      descripcion: { max: 500, verificado: false },
      idiomas: ['en', 'es']
    },
    latostadora: {
      label: 'La Tostadora',
      etiquetas: { min: 1, max: 15, maxChars: 40, verificado: false },
      titulo: { max: 60, verificado: false },
      descripcion: { max: 500, verificado: false },
      idiomas: ['es']
    }
  };
  var ORDEN_PLATAFORMAS = ['redbubble', 'displate', 'latostadora'];

  function limpio(s, max) {
    var t = String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();
    return max && t.length > max ? t.slice(0, max).trim() : t;
  }

  function normPlat(id) {
    return PLATAFORMAS[id] ? id : null;
  }

  /* ---------- Pedido para el chat de IA ---------- */
  function bloquePrompt(ctx) {
    ctx = ctx || {};
    var plats = (ctx.plataformas && ctx.plataformas.length ? ctx.plataformas : ORDEN_PLATAFORMAS).filter(normPlat);
    var lineas = [];
    lineas.push('Eres redactor de fichas de publicación para tiendas de print on demand. Escribe SOLO sobre el arte descrito; no inventes personajes, marcas ni datos.');
    lineas.push('');
    lineas.push('ARTE');
    lineas.push('- Serie / colección: ' + limpio(ctx.coleccion || ctx.serie || '(sin colección)', 120));
    if (ctx.titulo) lineas.push('- Nombre del arte: ' + limpio(ctx.titulo, 120));
    if (ctx.concepto) lineas.push('- Concepto: ' + limpio(ctx.concepto, 300));
    if (ctx.mensaje) lineas.push('- Mensaje / frase: ' + limpio(ctx.mensaje, 160));
    if (ctx.apoyo) lineas.push('- Referencia: ' + limpio(ctx.apoyo, 160));
    if (ctx.motivo) lineas.push('- Motivo visual principal: ' + limpio(ctx.motivo, 200));
    if (ctx.estilo) lineas.push('- Estilo: ' + limpio(ctx.estilo, 160));
    lineas.push('');
    lineas.push('PLATAFORMAS Y LÍMITES (no los superes)');
    plats.forEach(function (id) {
      var p = PLATAFORMAS[id];
      lineas.push('- ' + id + ' (' + p.label + '): título ≤ ' + p.titulo.max + ' caracteres; descripción ≤ ' + p.descripcion.max + ' caracteres; ' +
        p.etiquetas.min + ' a ' + p.etiquetas.max + ' etiquetas de ≤ ' + p.etiquetas.maxChars + ' caracteres cada una; idiomas: ' + p.idiomas.join(' y ') + '.');
    });
    lineas.push('');
    lineas.push('REGLAS');
    lineas.push('- Etiquetas que describen lo que SE VE en el arte y el tema; sin repetir, sin nombres de marcas, personajes con derechos ni artistas.');
    lineas.push('- Título descriptivo y buscable (qué es + tema), no solo el nombre poético.');
    lineas.push('- La descripción en español y en inglés dice lo mismo, con tono natural; nada de promesas de calidad que no se puedan comprobar.');
    lineas.push('- Cuenta los caracteres antes de responder y recorta si te pasas.');
    lineas.push('');
    lineas.push('FORMATO DE RESPUESTA: al final, UN bloque ```json con esta forma exacta y nada más dentro:');
    lineas.push('```json');
    lineas.push(JSON.stringify({
      format: FORMATO,
      version: VERSION,
      coleccion: 'nombre de la colección',
      fichas: plats.map(function (id) {
        var o = { plataforma: id };
        PLATAFORMAS[id].idiomas.forEach(function (l) {
          o[l] = { titulo: '...', descripcion: '...', etiquetas: ['...', '...'] };
        });
        return o;
      })
    }, null, 2));
    lineas.push('```');
    return lineas.join('\n');
  }

  /* ---------- Lectura de la respuesta pegada ---------- */
  function extraerJson(texto) {
    var t = String(texto || '');
    var m = t.match(/```json\s*([\s\S]*?)```/i);
    var cand = m ? m[1] : null;
    if (!cand) {
      var i = t.indexOf('{'), j = t.lastIndexOf('}');
      if (i !== -1 && j > i) cand = t.slice(i, j + 1);
    }
    return cand;
  }

  function parse(texto) {
    var cand = extraerJson(texto);
    if (!cand) return { ok: false, error: 'No encontré un bloque JSON en la respuesta.' };
    var o;
    try { o = JSON.parse(cand); } catch (e) { return { ok: false, error: 'El JSON no se puede leer: ' + e.message }; }
    if (!o || o.format !== FORMATO) return { ok: false, error: 'El bloque no es de tipo ' + FORMATO + '.' };
    if (!Array.isArray(o.fichas) || !o.fichas.length) return { ok: false, error: 'No hay fichas dentro del bloque.' };
    var fichas = [];
    var descartadas = [];
    o.fichas.forEach(function (f, n) {
      var id = f && normPlat(String(f.plataforma || '').toLowerCase());
      if (!id) { descartadas.push('ficha ' + (n + 1) + ': plataforma desconocida «' + (f && f.plataforma) + '»'); return; }
      var idiomas = {};
      PLATAFORMAS[id].idiomas.forEach(function (l) {
        var d = f[l];
        if (!d || typeof d !== 'object') return;
        var tags = Array.isArray(d.etiquetas) ? d.etiquetas : String(d.etiquetas || '').split(',');
        var vistos = {};
        var limpias = [];
        tags.forEach(function (t) {
          var x = limpio(t, 0).replace(/^#/, '');
          var k = x.toLowerCase();
          if (x && !vistos[k]) { vistos[k] = 1; limpias.push(x); }
        });
        idiomas[l] = { titulo: limpio(d.titulo, 0), descripcion: limpio(d.descripcion, 0), etiquetas: limpias };
      });
      fichas.push({ plataforma: id, idiomas: idiomas });
    });
    if (!fichas.length) return { ok: false, error: 'Ninguna ficha tiene una plataforma válida.', descartadas: descartadas };
    return { ok: true, coleccion: limpio(o.coleccion, 120), fichas: fichas, descartadas: descartadas };
  }

  /* ---------- Validación contra los límites ---------- */
  function validar(lectura) {
    var res = { ok: true, errores: [], advertencias: [], porFicha: [] };
    if (!lectura || !lectura.ok) { res.ok = false; res.errores.push('Lectura inválida'); return res; }
    lectura.fichas.forEach(function (f) {
      var p = PLATAFORMAS[f.plataforma];
      var e = [], a = [];
      p.idiomas.forEach(function (l) {
        var d = f.idiomas[l];
        if (!d) { e.push('falta el idioma ' + l); return; }
        var pre = l.toUpperCase() + ': ';
        function chk(cond, msg, verificado) { if (cond) (verificado ? e : a).push(pre + msg + (verificado ? '' : ' (límite sin verificar)')); }
        chk(!d.titulo, 'falta el título', true);
        chk(d.titulo.length > p.titulo.max, 'título de ' + d.titulo.length + ' > ' + p.titulo.max, p.titulo.verificado);
        chk(!d.descripcion, 'falta la descripción', true);
        chk(d.descripcion.length > p.descripcion.max, 'descripción de ' + d.descripcion.length + ' > ' + p.descripcion.max, p.descripcion.verificado);
        chk(d.etiquetas.length < p.etiquetas.min, 'solo ' + d.etiquetas.length + ' etiquetas (mínimo ' + p.etiquetas.min + ')', p.etiquetas.verificado);
        chk(d.etiquetas.length > p.etiquetas.max, d.etiquetas.length + ' etiquetas (máximo ' + p.etiquetas.max + ')', p.etiquetas.verificado);
        d.etiquetas.forEach(function (t) {
          chk(t.length > p.etiquetas.maxChars, 'etiqueta «' + t + '» de ' + t.length + ' > ' + p.etiquetas.maxChars, p.etiquetas.verificado);
        });
      });
      res.porFicha.push({ plataforma: f.plataforma, errores: e, advertencias: a });
      res.errores = res.errores.concat(e.map(function (x) { return p.label + ' · ' + x; }));
      res.advertencias = res.advertencias.concat(a.map(function (x) { return p.label + ' · ' + x; }));
    });
    res.ok = res.errores.length === 0;
    return res;
  }

  /* ---------- Exportación ordenada por plataforma ---------- */
  function csvCelda(v) {
    var s = String(v == null ? '' : v);
    return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }

  function aCSV(items) {
    /* items: [{ coleccion, arte, lectura }] */
    var filas = [['plataforma', 'coleccion', 'arte', 'idioma', 'titulo', 'descripcion', 'etiquetas']];
    var todas = [];
    (items || []).forEach(function (it) {
      if (!it || !it.lectura || !it.lectura.ok) return;
      it.lectura.fichas.forEach(function (f) {
        PLATAFORMAS[f.plataforma].idiomas.forEach(function (l) {
          var d = f.idiomas[l];
          if (!d) return;
          todas.push({ plat: f.plataforma, col: it.coleccion || it.lectura.coleccion || '', arte: it.arte || '', l: l, d: d });
        });
      });
    });
    todas.sort(function (x, y) {
      return ORDEN_PLATAFORMAS.indexOf(x.plat) - ORDEN_PLATAFORMAS.indexOf(y.plat) ||
        x.col.localeCompare(y.col) || x.arte.localeCompare(y.arte) || x.l.localeCompare(y.l);
    });
    todas.forEach(function (r) {
      filas.push([PLATAFORMAS[r.plat].label, r.col, r.arte, r.l, r.d.titulo, r.d.descripcion, r.d.etiquetas.join(', ')]);
    });
    return '﻿' + filas.map(function (f) { return f.map(csvCelda).join(','); }).join('\r\n') + '\r\n';
  }

  /* Ordena una lista de prompts [{ plataforma, coleccion, nombre, texto }] por plataforma > colección > nombre. */
  function ordenarPrompts(lista) {
    return (lista || []).slice().sort(function (x, y) {
      return ORDEN_PLATAFORMAS.indexOf(x.plataforma) - ORDEN_PLATAFORMAS.indexOf(y.plataforma) ||
        String(x.coleccion || '').localeCompare(String(y.coleccion || '')) || String(x.nombre || '').localeCompare(String(y.nombre || ''));
    });
  }

  window.FichaPublicacion = {
    FORMATO: FORMATO,
    VERSION: VERSION,
    PLATAFORMAS: PLATAFORMAS,
    ORDEN_PLATAFORMAS: ORDEN_PLATAFORMAS,
    bloquePrompt: bloquePrompt,
    parse: parse,
    validar: validar,
    aCSV: aCSV,
    ordenarPrompts: ordenarPrompts
  };
})();
