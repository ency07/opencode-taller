(function () {
  'use strict';

  /* Taller POD — «Traer ideas de un chat de IA».
     Lee la respuesta pegada (bloque taller-pod-ideas), muestra las ideas y carga la
     elegida en los campos. No genera nada solo: después se pulsa «Crear los 3 diseños». */

  var $ = function (id) { return document.getElementById(id); };
  var lectura = null;
  var cargada = null;
  var cola = {};            /* n de idea -> { generada, prompt, fichas:[{letra,tratamiento,estilo}], elegida } */
  var CLAVE = 'POD2|puente|cola';

  function guardarCola() {
    try { window.localStorage.setItem(CLAVE, JSON.stringify({ lectura: lectura, cola: cola, cargada: cargada })); } catch (e) { /* lleno o bloqueado: no rompe */ }
  }
  function recuperarCola() {
    try {
      var o = JSON.parse(window.localStorage.getItem(CLAVE) || 'null');
      if (o && o.lectura && o.lectura.ok && Array.isArray(o.lectura.ideas)) { lectura = o.lectura; cola = o.cola || {}; cargada = o.cargada || null; return true; }
    } catch (e) { /* datos viejos o dañados: se ignoran */ }
    return false;
  }
  function etiquetaTrat(t) { return String(t || '').split(':')[0].trim() || '—'; }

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


  /* Estilo de diseño (preset) para las ideas cargadas: lista con nombres claros, sin tener que conocer los presets.
     Se aplica antes que la idea; si la idea trae sus propios ajustes, esos mandan. */
  var presetSel = '';
  var GRUPOS_PRESET = [['objeto_escena', 'Objeto o escena'], ['tipografia_capas', 'Letras protagonistas'], ['minimalista_capas', 'Limpio con símbolo'], ['tipografia_minimalista', 'Solo una frase']];
  function listaPresets() { return (typeof window !== 'undefined' && window.PRESETS_TALLER || []).filter(function (x) { return x.tipo !== 'flujo'; }); }
  function aplicarEstilo() {
    if (!presetSel || typeof window.aplicarPreset !== 'function') return;
    try { window.aplicarPreset(presetSel, document); } catch (e) { /* sin preset: la idea se carga igual */ }
  }
  function selectorEstilo() {
    var lista = listaPresets(), desc = window.DESCRIPCION_PRESETS || {};
    if (!lista.length || typeof window.aplicarPreset !== 'function') return null;
    var caja = el('div', 'margin:6px 0 10px');
    caja.appendChild(el('label', 'display:block;font-size:12px;font-weight:600;margin-bottom:3px', 'Estilo de diseño para estas ideas'));
    var sel = document.createElement('select'); sel.id = 'puentePreset'; sel.style.cssText = 'width:100%';
    var o0 = document.createElement('option'); o0.value = ''; o0.textContent = 'Como lo pida cada idea (recomendado)'; sel.appendChild(o0);
    GRUPOS_PRESET.forEach(function (g) {
      var of = lista.filter(function (x) { return x.tipo === g[0]; });
      if (!of.length) return;
      var og = document.createElement('optgroup'); og.label = g[1];
      of.forEach(function (x) { var o = document.createElement('option'); o.value = x.id; o.textContent = x.nombre + (desc[x.id] ? ' — ' + desc[x.id] : ''); og.appendChild(o); });
      sel.appendChild(og);
    });
    sel.value = presetSel;
    var ayuda = el('div', 'font-size:12px;opacity:.75;margin-top:3px');
    function texto() { ayuda.textContent = presetSel ? 'Se aplica al cargar o generar cada idea. Lo que la idea traiga escrito en sus ajustes manda sobre el estilo.' : 'Sin estilo fijo: cada idea usa lo que trae el JSON y el Taller completa el resto.'; }
    sel.onchange = function () { presetSel = sel.value; texto(); };
    texto();
    caja.appendChild(sel); caja.appendChild(ayuda);
    return caja;
  }

  function pintar() {
    var cont = $('puenteLista');
    if (!cont) return;
    cont.replaceChildren();
    if (!lectura || !lectura.ok) return;
    cont.appendChild(el('div', 'margin:8px 0 4px;font-size:12px;opacity:.75',
      'Serie «' + (lectura.serie || 'sin nombre') + '» · mercado ' + lectura.mercado + (lectura.producto ? ' · ' + lectura.producto : '') + ' · ' + lectura.ideas.length + ' idea(s)'));
    var selEstilo = selectorEstilo(); if (selEstilo) cont.appendChild(selEstilo);
    lectura.ideas.forEach(function (idea) {
      var fila = el('div', 'padding:8px 10px;margin:6px 0;border:1px solid rgba(255,255,255,.14);border-radius:8px' + (cargada === idea.n ? ';border-color:#6fcf97' : ''));
      fila.appendChild(el('div', 'font-weight:600', idea.n + '. ' + idea.concepto));
      fila.appendChild(el('div', 'font-size:12px;opacity:.8', 'Texto en el arte: ' + (idea.mensaje ? '«' + idea.mensaje + '»' : '(sin texto)') + (idea.apoyo ? ' · apoyo «' + idea.apoyo + '»' : '')));
      var mo = ['A', 'B', 'C'].filter(function (k) { return idea.motivos[k]; }).map(function (k) { return k + ': ' + idea.motivos[k]; });
      if (mo.length) fila.appendChild(el('div', 'font-size:12px;opacity:.8', 'Motivos → ' + mo.join(' · ')));
      var dir = [];
      if (idea.territorio) dir.push('Territorio: ' + idea.territorio);
      if (idea.estetica) dir.push('Estética: ' + idea.estetica);
      if (idea.subnicho) dir.push('Subnicho: ' + idea.subnicho);
      if (dir.length) fila.appendChild(el('div', 'font-size:12px;opacity:.8', dir.join(' · ')));
      if (idea.avisos.length) fila.appendChild(el('div', 'font-size:12px;color:#f2c94c', 'Avisos: ' + idea.avisos.join('; ')));
      var acc = el('div', 'display:flex;gap:6px;flex-wrap:wrap;margin-top:6px');
      var b = el('button', 'font-size:12px;padding:5px 12px', cargada === idea.n ? 'Cargada ✓ — volver a cargar' : 'Cargar en el Taller');
      b.type = 'button'; b.className = 'ghost'; b.setAttribute('data-puente-idea', String(idea.n));
      b.onclick = function () { cargar(idea); };
      acc.appendChild(b);
      var g = el('button', 'font-size:12px;padding:5px 12px', cola[idea.n] && cola[idea.n].generada ? 'Volver a generar las 3 fichas' : 'Generar las 3 fichas');
      g.type = 'button'; g.className = 'ghost'; g.setAttribute('data-puente-gen', String(idea.n));
      g.onclick = function () { generar(idea); };
      acc.appendChild(g);
      fila.appendChild(acc);
      var c = cola[idea.n];
      if (c && c.generada) {
        fila.appendChild(el('div', 'font-size:12px;margin-top:6px;opacity:.85', 'Elige la ficha que mejor quedó en la imagen:'));
        var fl = el('div', 'display:flex;gap:6px;flex-wrap:wrap;margin-top:4px');
        c.fichas.forEach(function (f) {
          var sel = c.elegida === f.letra;
          var fb = el('button', 'font-size:12px;padding:5px 10px' + (sel ? ';border-color:#6fcf97;color:#6fcf97' : ''), (sel ? '✓ ' : '') + f.letra + ' · ' + etiquetaTrat(f.tratamiento) + ' · ' + f.estilo);
          fb.type = 'button'; fb.className = 'ghost'; fb.setAttribute('data-puente-elegir', idea.n + f.letra);
          fb.onclick = function () { elegir(idea, f.letra); };
          fl.appendChild(fb);
        });
        var cp = el('button', 'font-size:12px;padding:5px 10px', 'Copiar prompt de esta idea');
        cp.type = 'button'; cp.className = 'ghost'; cp.setAttribute('data-puente-copiar', String(idea.n));
        cp.onclick = function () { copiar(c.prompt, 'Prompt de la idea ' + idea.n + ' copiado.'); };
        fl.appendChild(cp);
        fila.appendChild(fl);
      }
      cont.appendChild(fila);
    });
    pintarResumen(cont);
  }

  function resumenTexto() {
    var L = ['SERIE «' + (lectura.serie || 'sin nombre') + '» · ' + lectura.mercado + (lectura.producto ? ' · ' + lectura.producto : '')];
    lectura.ideas.forEach(function (idea) {
      var c = cola[idea.n], f = c && c.elegida ? c.fichas.filter(function (x) { return x.letra === c.elegida; })[0] : null;
      L.push(idea.n + '. ' + idea.concepto + (idea.mensaje ? ' — «' + idea.mensaje + '»' : '') + ' → ' +
        (f ? 'ficha ' + f.letra + ' (' + etiquetaTrat(f.tratamiento) + ' · ' + f.estilo + ')' : (c && c.generada ? 'sin elegir' : 'sin generar')));
    });
    return L.join('\n');
  }

  function pintarResumen(cont) {
    var total = lectura.ideas.length;
    var elegidas = lectura.ideas.filter(function (i) { return cola[i.n] && cola[i.n].elegida; }).length;
    var generadas = lectura.ideas.filter(function (i) { return cola[i.n] && cola[i.n].generada; }).length;
    var box = el('div', 'margin-top:10px;padding:8px 10px;border:1px dashed rgba(255,255,255,.25);border-radius:8px');
    box.appendChild(el('div', 'font-weight:600', 'Cola de la serie: ' + generadas + '/' + total + ' generadas · ' + elegidas + '/' + total + ' elegidas'));
    var fl = el('div', 'display:flex;gap:6px;flex-wrap:wrap;margin-top:6px');
    var bt = el('button', 'font-size:12px;padding:5px 12px', 'Generar las fichas de todas las ideas');
    bt.type = 'button'; bt.className = 'ghost'; bt.setAttribute('data-puente-todas', '1');
    bt.onclick = generarTodas;
    var br = el('button', 'font-size:12px;padding:5px 12px', 'Copiar resumen de la serie');
    br.type = 'button'; br.className = 'ghost'; br.setAttribute('data-puente-resumen', '1');
    br.onclick = function () { copiar(resumenTexto(), 'Resumen de la serie copiado.'); };
    fl.appendChild(bt); fl.appendChild(br);
    box.appendChild(fl);
    cont.appendChild(box);
  }

  function copiar(txt, ok) {
    var fin = function () { estado(ok); };
    var viejo = function () {
      var t = document.createElement('textarea'); t.value = txt; t.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); fin(); } catch (e) { estado('No se pudo copiar. Selecciona el texto a mano.', true); }
      document.body.removeChild(t);
    };
    try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(txt).then(fin, viejo); return; } } catch (e) { /* cae al método viejo */ }
    viejo();
  }

  /* Genera las 3 fichas de una idea con el mismo botón de siempre y guarda lo que salió. */
  function generar(idea, silencioso) {
    var P = window.PuenteTaller, out = $('out'), btn = $('btnDirector');
    if (!P || !lectura || !out || !btn) { estado('El Taller no está listo para generar.', true); return false; }
    /* Territorio, estética y subnicho se guardan por mercado/producto en el Taller: aquí valen
       solo para esta generación y se devuelven a como estaban para no dejar un sesgo fijado. */
    var SESGOS = ['creativeTerritory', 'aestheticPreference', 'subniche'], previos = {};
    SESGOS.forEach(function (id) { var e = $(id); previos[id] = e ? e.value : null; });
    aplicarEstilo();
    var r = P.aplicarIdea(idea, { mercado: lectura.mercado, producto: lectura.producto, marketplace: lectura.marketplace, serie: lectura.serie });
    cargada = idea.n;
    out.value = '';
    btn.click();
    var V = window.V || {};
    var prompt = String(out.value || '');
    SESGOS.forEach(function (id) {
      var e = $(id);
      if (!e || previos[id] == null || e.value === previos[id]) return;
      e.value = previos[id];
      e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true }));
    });
    if (String(out.value || '') !== prompt) out.value = prompt;
    if (!prompt || !V.A) {
      estado('No se pudo generar la idea ' + idea.n + '. Mira el aviso del Taller (' + (($('status') || {}).textContent || 'sin detalle').slice(0, 120) + ').', true);
      return false;
    }
    cola[idea.n] = { generada: true, prompt: prompt, elegida: null, fichas: ['A', 'B', 'C'].filter(function (k) { return V[k]; }).map(function (k) {
      return { letra: k, tratamiento: String(V[k].tratamiento || ''), estilo: String(V[k].estilo || '') };
    }) };
    guardarCola();
    if (!silencioso) { pintar(); estado('Idea ' + idea.n + ': las 3 fichas están listas' + (r.falta.length ? ' (no se pudo cargar: ' + r.falta.join(', ') + ')' : '') + '. Copia el prompt, hazlo en tu IA de imagen y elige la mejor ficha.'); }
    return true;
  }

  function generarTodas() {
    if (!lectura) return;
    var ok = 0;
    lectura.ideas.forEach(function (idea) { if (generar(idea, true)) ok++; });
    pintar();
    estado('Generé las fichas de ' + ok + ' de ' + lectura.ideas.length + ' ideas. Cada una tiene su propio prompt: usa «Copiar prompt de esta idea».', ok === 0);
  }

  function elegir(idea, letra) {
    var c = cola[idea.n];
    if (!c) return;
    c.elegida = letra;
    guardarCola();
    var guardado = false;
    try {
      if (typeof window._tpGuardarIndividual === 'function') {
        guardado = window._tpGuardarIndividual(null, { prompt: c.prompt, concept: idea.concepto, message: idea.mensaje, elegida: letra });
      }
    } catch (e) { guardado = false; }
    pintar();
    var f = c.fichas.filter(function (x) { return x.letra === letra; })[0];
    estado('Idea ' + idea.n + ': elegiste la ficha ' + letra + (f ? ' (' + etiquetaTrat(f.tratamiento) + ')' : '') + (guardado ? ' y quedó guardada en el historial de la marca.' : '.'));
  }

  function leer() {
    var P = window.PuenteTaller;
    if (!P) { estado('El módulo del puente no cargó.', true); return; }
    var r = P.parse($('puenteTexto').value);
    if (!r.obj) { lectura = null; pintar(); estado(r.error, true); return; }
    var v = P.validar(r.obj);
    lectura = v; cargada = null; cola = {}; guardarCola();
    if (!v.ok) { pintar(); estado(v.errores.join(' '), true); return; }
    var fin = function () {
      if (lectura !== v) return;
      guardarCola(); pintar();
      var fuera = v.ideas.reduce(function (s, i) { return s + Object.keys(i.fuera || {}).length; }, 0);
      estado('Leí ' + v.ideas.length + ' idea(s).' + (fuera ? ' Aparté ' + fuera + ' dibujo(s) que no están en su pasaje; abajo dice cuáles.' : '') + (v.avisos.length ? ' Avisos: ' + v.avisos.join('; ') : '') + ' Elige una y cárgala; luego pulsa «Crear los 3 diseños».');
    };
    if (P.revisarBase && window.Biblia && /^gospel/.test(v.mercado)) { estado('Comparando los dibujos con el texto de cada pasaje…'); P.revisarBase(v).then(fin, fin); } else fin();
  }

  function cargar(idea) {
    var P = window.PuenteTaller;
    if (!P || !lectura) return;
    aplicarEstilo();
    var r = P.aplicarIdea(idea, { mercado: lectura.mercado, producto: lectura.producto, marketplace: lectura.marketplace, serie: lectura.serie });
    cargada = idea.n;
    guardarCola();
    pintar();
    estado('Idea ' + idea.n + ' cargada (' + r.hecho.join(', ') + ').' + (r.falta.length ? ' No se pudo cargar: ' + r.falta.join(', ') + '.' : '') + ' Revisa los campos y pulsa «Crear los 3 diseños».', r.falta.length > 0 && r.hecho.indexOf('concepto') === -1);
  }

  function init() {
    var bl = $('puenteLeer'), bc = $('puenteLimpiar');
    if (bl) bl.addEventListener('click', leer);
    if (recuperarCola()) { pintar(); estado('Recuperé tu serie «' + (lectura.serie || 'sin nombre') + '» (' + lectura.ideas.length + ' ideas). Sigue donde ibas.'); if (window.PuenteTaller && window.PuenteTaller.revisarBase) setTimeout(function () { if (lectura) window.PuenteTaller.revisarBase(lectura).then(guardarCola, function () { /* sin Biblia sigue igual */ }); }, 1500); }
    if (bc) bc.addEventListener('click', function () { $('puenteTexto').value = ''; lectura = null; cargada = null; cola = {}; try { window.localStorage.removeItem(CLAVE); } catch (e) { /* nada */ } pintar(); estado(''); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
