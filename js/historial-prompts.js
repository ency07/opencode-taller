/* HISTORIAL DE PROMPTS (fase 1: guarda en este equipo) — Taller y Generador de ideas.
   - Guarda cada generación como una ficha de ajustes (no el prompt completo, que pesa ~70 mil caracteres).
   - Avisa, sin bloquear, si repites el mismo protagonista/objeto o la misma frase.
   - Reutilizar (vuelve a llenar los campos), Duplicar, Editar y Borrar.
   - Cada ficha tiene id, fecha y marca de borrado: así la fase 2 (nube, tabla pod_project_sync) podrá fusionar sin perder nada. */
(function (root) {
  'use strict';
  var KEY = 'POD2|historial|prompts';
  var MAX = 150;          /* el valor guardado debe caber en el límite de sincronización (512 KB) */
  var TAM_MAX = 480000;   /* bytes */
  var TUMBA_DIAS = 30;

  /* ---- Campos que se guardan (solo se usan los que existan en la página) ---- */
  var CAMPOS = ['brand', 'market', 'language', 'region', 'product', 'marketplace', 'serie', 'numSerie', 'tipoDiseno', 'presetTaller',
    'concept', 'message', 'support', 'microtextos', 'restricciones',
    'motivoAprobado', 'motivoVisualA', 'motivoVisualB', 'motivoVisualC', 'motivoVisualCustomA', 'motivoVisualCustomB', 'motivoVisualCustomC',
    'audienceSet', 'visualIdentity', 'creativeTerritory', 'aestheticPreference', 'subniche', 'dominio',
    'artistHand', 'richness', 'container', 'typoIntegration', 'vectorMode', 'paraphraseTone', 'microTextMode', 'capas', 'tonoPublico', 'stampSide', 'stampSize', 'workflowMode', 'decisionMode'];
  var EXTRAS = ['backText', 'backPos', 'backFinish'];   /* solo pesan cuando se usan */
  var RADIOS = ['market', 'outputFormat'];
  var PRIMEROS = ['brand', 'market', 'product', 'marketplace', 'tipoDiseno'];

  /* ---- Texto -> palabras comparables ---- */
  var VACIAS = ' de la el los las un una unos unas y e o u que en con del al por para se su sus a lo le les mi tu es son era un the of and to in with for on at from ';
  function norm(s) { return String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9ñ ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  function palabras(s) {
    var o = {}, n = 0;
    norm(s).split(' ').forEach(function (w) { if (w.length >= 3 && VACIAS.indexOf(' ' + w + ' ') === -1) { o[w] = 1; n++; } });
    return { set: o, n: n };
  }
  function parecido(a, b, umbral) {
    var A = palabras(a), B = palabras(b);
    if (!A.n || !B.n) return false;
    var inter = 0; Object.keys(A.set).forEach(function (w) { if (B.set[w]) inter++; });
    var union = A.n + B.n - inter, minimo = Math.min(A.n, B.n);
    if (inter / union >= (umbral || 0.6)) return true;
    return minimo >= 3 && inter / minimo >= 0.85;
  }
  function fraseIgual(a, b) {
    var x = norm(a), y = norm(b);
    if (!x || !y) return false;
    if (x === y) return true;
    var A = palabras(a), B = palabras(b);
    return A.n >= 2 && B.n >= 2 && parecido(a, b, 0.8);
  }

  /* ---- Almacenamiento ---- */
  function leer() {
    try {
      var o = JSON.parse(root.localStorage.getItem(KEY) || 'null');
      if (o && Array.isArray(o.items)) { o.items = o.items.filter(function (i) { return i && typeof i === 'object' && i.id; }); return o; }
    } catch (e) { /* vacío o dañado: se parte de cero */ }
    return { v: 1, items: [] };
  }
  /* Peso real en bytes UTF-8: una ñ pesa 2 y un emoji 4, no 1. */
  function bytes(t) { var n = 0, i, c; for (i = 0; i < t.length; i++) { c = t.charCodeAt(i); n += c < 128 ? 1 : c < 2048 ? 2 : (c >= 0xD800 && c <= 0xDFFF) ? 2 : 3; } return n; }
  function escribir(o) {
    var limite = Date.now() - TUMBA_DIAS * 864e5;
    o.items = o.items.filter(function (i) { return !i.bor || Date.parse(i.bor) > limite; });
    var vivos = o.items.filter(function (i) { return !i.bor; });
    if (vivos.length > MAX) {
      var sobran = vivos.sort(function (a, b) { return Date.parse(a.t) - Date.parse(b.t); }).slice(0, vivos.length - MAX).map(function (i) { return i.id; });
      o.items = o.items.filter(function (i) { return sobran.indexOf(i.id) === -1; });
    }
    var txt = JSON.stringify(o);
    while (bytes(txt) > TAM_MAX) {   /* seguro extra: si pesa demasiado, se sueltan las fichas más viejas */
      var v2 = o.items.filter(function (i) { return !i.bor; }).sort(function (a, b) { return Date.parse(a.t) - Date.parse(b.t); });
      if (v2.length <= 1) break;
      o.items = o.items.filter(function (i) { return i.id !== v2[0].id; }); txt = JSON.stringify(o);
    }
    try { root.localStorage.setItem(KEY, txt); return true; } catch (e) { return false; }
  }
  function lista() { return leer().items.filter(function (i) { return !i.bor; }).sort(function (a, b) { return Date.parse(b.t) - Date.parse(a.t); }); }
  function nuevoId() { return 'h' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function clave(e) { return [e.origen, e.marca, e.producto, norm((e.protag || []).join('|')), norm(e.frase)].join('#'); }

  /* ---- Parecidos: protagonista/objeto o frase ---- */
  function buscarParecidos(e, items) {
    var out = [];
    (items || lista()).forEach(function (h) {
      var motivos = [];
      (e.protag || []).forEach(function (m) {
        if (!m) return;
        (h.protag || []).forEach(function (n) { if (n && parecido(m, n) && motivos.indexOf(m) === -1) motivos.push(m); });
      });
      if (e.aprobado && h.aprobado && e.aprobado === h.aprobado && motivos.indexOf(e.aprobado) === -1) motivos.push('motivo aprobado «' + e.aprobado + '»');
      var igualFrase = fraseIgual(e.frase, h.frase);
      if (motivos.length || igualFrase) out.push({ item: h, protagonista: motivos, frase: igualFrase });
    });
    return out;
  }

  /* ---- Registro con unificación (misma ficha = una sola entrada con contador) ---- */
  function registrar(e) {
    var o = leer(), k = clave(e), ahora = new Date().toISOString();
    var ya = o.items.filter(function (i) { return !i.bor && clave(i) === k; })[0];
    var idea = e.ideaId ? o.items.filter(function (i) { return !i.bor && i.id === e.ideaId && i.estado === 'idea'; })[0] : null;
    if (idea) {   /* una idea anotada que ahora tiene prompt: sube de columna en vez de duplicarse */
      idea.n = 1; idea.t = ahora; idea.origen = e.origen; idea.marca = e.marca; idea.producto = e.producto; idea.concepto = e.concepto || idea.concepto;
      idea.frase = e.frase; idea.protag = e.protag; idea.aprobado = e.aprobado || ''; idea.campos = e.campos; idea.radios = e.radios;
      idea.estado = 'prompt'; idea.minuta = (idea.minuta || []).concat([{ t: ahora, e: 'prompt', x: '' }]).slice(-12);
    } else if (ya) {
      ya.n = (ya.n || 1) + 1; ya.t = ahora; ya.campos = e.campos; ya.radios = e.radios; ya.concepto = e.concepto;
    } else {
      o.items.push({ id: nuevoId(), t: ahora, n: 1, origen: e.origen, marca: e.marca, producto: e.producto, concepto: e.concepto, frase: e.frase,
        protag: e.protag, aprobado: e.aprobado || '', campos: e.campos, radios: e.radios, nota: '', estado: 'prompt', minuta: [{ t: ahora, e: 'prompt', x: '' }] });
    }
    escribir(o);
  }
  function cambiar(id, fn) { var o = leer(), it = o.items.filter(function (i) { return i.id === id; })[0]; if (!it) return null; fn(it, o); escribir(o); return it; }
  /* Borrar deja solo una «tumba» (id + fechas): pesa poco y la nube sabe que no debe devolver la ficha. */
  function borrar(id) {
    return cambiar(id, function (it) {
      Object.keys(it).forEach(function (k) { if (k !== 'id' && k !== 't') delete it[k]; });
      it.bor = new Date().toISOString();
    });
  }
  /* ---- Tablero: estados, ruta de imágenes y minuta (bitácora de cambios) ---- */
  var ESTADOS = [
    { id: 'idea', nombre: 'Idea' }, { id: 'prompt', nombre: 'Prompt hecho' }, { id: 'imagen', nombre: 'Imagen generada' },
    { id: 'vector', nombre: 'Vectorizada' }, { id: 'tienda', nombre: 'Subida a tienda' }
  ];
  function estadoDe(it) { var e = it && it.estado; return ESTADOS.some(function (x) { return x.id === e; }) ? e : 'prompt'; }
  function nombreEstado(id) { return (ESTADOS.filter(function (x) { return x.id === id; })[0] || ESTADOS[1]).nombre; }
  /* Cambia de estado y lo anota en la minuta (máx. 12 anotaciones, para no inflar lo que viaja a la nube). */
  function cambiarEstado(id, estado, nota) {
    if (!ESTADOS.some(function (x) { return x.id === estado; })) return null;
    return cambiar(id, function (it) {
      var antes = estadoDe(it); if (antes === estado && !nota) return;
      var ahora = new Date().toISOString();
      it.estado = estado; it.t = ahora;
      it.minuta = (it.minuta || []).concat([{ t: ahora, e: estado, x: String(nota || '').slice(0, 200) }]).slice(-12);
    });
  }
  function fijarRuta(id, ruta) {
    return cambiar(id, function (it) { it.ruta = String(ruta || '').trim().slice(0, 500); it.t = new Date().toISOString(); });
  }
  /* Una idea suelta (aún sin prompt): entra al tablero en la primera columna. */
  function nuevaIdea(concepto) {
    var c = String(concepto || '').trim(); if (!c) return null;
    var o = leer(), it = { id: nuevoId(), t: new Date().toISOString(), n: 0, origen: 'manual', marca: '', producto: '', concepto: c, frase: '',
      protag: [], aprobado: '', campos: {}, radios: {}, nota: '', estado: 'idea', minuta: [{ t: new Date().toISOString(), e: 'idea', x: '' }] };
    o.items.push(it); escribir(o); return it;
  }
  function duplicar(id) {
    var o = leer(), it = o.items.filter(function (i) { return i.id === id; })[0]; if (!it) return null;
    var c = JSON.parse(JSON.stringify(it)); c.id = nuevoId(); c.t = new Date().toISOString(); c.n = 1; c.nota = ((it.nota || '') + ' (copia)').trim(); delete c.bor; delete c.minuta; delete c.ruta; c.estado = 'prompt';
    o.items.push(c); escribir(o); return c;
  }
  function editar(id, cambios) {
    return cambiar(id, function (it) {
      if (cambios.frase != null) { it.frase = cambios.frase; if (it.campos) it.campos.message = cambios.frase; }
      if (cambios.concepto != null) { it.concepto = cambios.concepto; if (it.campos) it.campos.concept = cambios.concepto; }
      if (cambios.protagonista != null) { it.protag = [cambios.protagonista].concat((it.protag || []).slice(1)); if (it.campos) it.campos.motivoVisualCustomA = cambios.protagonista; }
      if (cambios.nota != null) it.nota = cambios.nota;
      it.t = new Date().toISOString();
    });
  }

  root.HistorialPrompts = {
    KEY: KEY, lista: lista, registrar: registrar, buscarParecidos: buscarParecidos, borrar: borrar, ESTADOS: ESTADOS, estadoDe: estadoDe, cambiarEstado: cambiarEstado, fijarRuta: fijarRuta, nuevaIdea: nuevaIdea, duplicar: duplicar, editar: editar,
    _puro: { norm: norm, parecido: parecido, fraseIgual: fraseIgual, clave: clave, leer: leer, escribir: escribir, MAX: MAX, CAMPOS: CAMPOS }
  };

  /* =================== Parte con pantalla (solo en el navegador) =================== */
  if (typeof document === 'undefined' || !document.body) return;
  var D = document;
  function $(id) { return D.getElementById(id); }
  function el(tag, css, txt) { var n = D.createElement(tag); if (css) n.style.cssText = css; if (txt != null) n.textContent = txt; return n; }

  var BOTON_GENERAR = ['btnDirector', 'btnGenerar'];
  var SALIDA = ['out', 'output'];
  function porId(ids) { for (var i = 0; i < ids.length; i++) if ($(ids[i])) return $(ids[i]); return null; }

  var NOMBRES_MARCA = { BERESHITH_CO: 'BERESHITH CO.', CrossLampCo: 'Cross & Lamp Co.', TOBE_DEPT: 'TO BE Dept.' };
  /* Si la marca está en «auto», se muestra la que el Taller asigna según el mercado (misma regla del motor). */
  function marcaResuelta(c, r) {
    var b = c.brand && c.brand !== 'auto' ? c.brand : '';
    if (!b) {
      var m = c.market || r.market || '';
      if (['colombia', 'global_es', 'gospel_es', 'latam', 'spain', 'diaspora_col'].indexOf(m) !== -1) b = 'BERESHITH_CO';
      else if (m === 'gospel_en') b = 'CrossLampCo';
      else if (m === 'global_en' || m === 'anglo') b = 'TOBE_DEPT';
    }
    return NOMBRES_MARCA[b] || b || c.market || r.market || '';
  }
  function foto() {
    var campos = {}, radios = {};
    CAMPOS.forEach(function (id) { var n = $(id); if (n && 'value' in n && n.value !== '') campos[id] = n.value; });
    EXTRAS.forEach(function (id) { var n = $(id); if (n && n.value && n.value !== 'auto') campos[id] = n.value; });
    RADIOS.forEach(function (nm) { var r = D.querySelector('input[name="' + nm + '"]:checked'); if (r) radios[nm] = r.value; });
    var origen = $('btnDirector') ? 'taller' : 'generador';
    var protag = ['A', 'B', 'C'].map(function (k) { return campos['motivoVisualCustom' + k] || ''; }).filter(Boolean);
    var ap = $('motivoAprobado') && $('motivoAprobado').value || '';
    return {
      origen: origen, marca: marcaResuelta(campos, radios), producto: campos.product || '',
      concepto: campos.concept || '', frase: campos.message || '', protag: protag, aprobado: ap, campos: campos, radios: radios
    };
  }
  function vacia(f) { return !f.concepto && !f.frase && !f.protag.length && !f.aprobado; }

  function poner(id, v) {
    var n = $(id); if (!n || !('value' in n)) return;
    if (n.tagName === 'SELECT') { var ok = false; for (var i = 0; i < n.options.length; i++) if (n.options[i].value === v) ok = true; if (!ok) return; }
    n.value = v;
    n.dispatchEvent(new Event('input', { bubbles: true })); n.dispatchEvent(new Event('change', { bubbles: true }));
  }
  var ideaPendiente = null;
  function reutilizar(it) {
    ideaPendiente = it.estado === 'idea' ? it.id : null;
    var c = it.campos || {}, r = it.radios || {};
    if (it.estado === 'idea' && it.concepto) { c = { concept: it.concepto }; }
    RADIOS.forEach(function (nm) { if (r[nm]) { var x = D.querySelector('input[name="' + nm + '"][value="' + r[nm] + '"]'); if (x) { x.checked = true; x.dispatchEvent(new Event('change', { bubbles: true })); var lab = x.closest && x.closest('.radio-item'); if (lab) lab.click(); } } });
    EXTRAS.forEach(function (id) { if (c[id] == null) poner(id, id === 'backText' ? '' : 'auto'); });
    PRIMEROS.forEach(function (id) { if (c[id] != null) poner(id, c[id]); });
    setTimeout(function () { Object.keys(c).forEach(function (id) { if (PRIMEROS.indexOf(id) === -1) poner(id, c[id]); }); aviso('Cargué los ajustes del historial. Puedes cambiarlos antes de generar.', false); }, 80);
  }

  /* ---- Aviso junto a la salida ---- */
  var cajaAviso = null;
  function aviso(texto, alerta, parecidos) {
    var salida = porId(SALIDA); if (!salida) return;
    if (!cajaAviso) { cajaAviso = el('div', 'margin:8px 0;padding:8px 12px;border-radius:8px;font-size:13px;display:none'); cajaAviso.id = 'histAviso'; cajaAviso.setAttribute('role', 'status'); }
    if (cajaAviso.parentNode !== salida.parentNode) salida.parentNode.insertBefore(cajaAviso, salida);
    cajaAviso.style.display = texto ? 'block' : 'none';
    cajaAviso.style.border = '1px solid ' + (alerta ? '#f2c94c' : 'rgba(255,255,255,.2)');
    cajaAviso.style.background = alerta ? 'rgba(242,201,76,.12)' : 'rgba(255,255,255,.05)';
    cajaAviso.textContent = '';
    cajaAviso.appendChild(el('span', '', texto));
    if (parecidos && parecidos.length) {
      var b = el('button', 'margin-left:10px;font-size:12px;padding:3px 10px;cursor:pointer', 'Ver en el historial'); b.type = 'button';
      b.onclick = function () { abrir(parecidos.map(function (p) { return p.item.id; })); };
      cajaAviso.appendChild(b);
    }
  }
  function fechaCorta(iso) { try { return new Date(iso).toLocaleDateString('es', { day: 'numeric', month: 'short' }); } catch (e) { return ''; } }
  function textoAviso(par) {
    var p = par[0], partes = [];
    if (p.protagonista.length) partes.push('el mismo protagonista/objeto («' + p.protagonista[0].slice(0, 60) + '»)');
    if (p.frase) partes.push('la misma frase («' + (p.item.frase || '').slice(0, 50) + '»)');
    var mas = par.length > 1 ? ' y ' + (par.length - 1) + ' más' : '';
    return 'Ojo: ya usaste ' + partes.join(' y ') + ' el ' + fechaCorta(p.item.t) + mas + '. Si es a propósito, sigue; si no, cambia el motivo o la frase.';
  }

  /* ---- Enganche al botón de generar ---- */
  var boton = porId(BOTON_GENERAR);
  if (boton) {
    boton.addEventListener('click', function () {
      var f; try { f = foto(); } catch (e) { return; }
      if (vacia(f)) { aviso('', false); return; }
      var par = buscarParecidos(f);
      if (par.length) aviso(textoAviso(par), true, par); else aviso('', false);
      var salida = porId(SALIDA);
      setTimeout(function () {
        var tiene = salida && ((salida.value != null && salida.value.length > 60) || (salida.textContent || '').length > 200);
        if (tiene) { if (ideaPendiente) { f.ideaId = ideaPendiente; ideaPendiente = null; } registrar(f); pintarContador(); }
      }, 900);
    }, true);
  }

  /* ---- Cajón del historial ---- */
  var abierto = false, panel = null, btn = null, filtroIds = null, editando = null, vista = 'lista';
  function pintarContador() { if (btn) btn.textContent = '🕘 Historial (' + lista().length + ')'; if (abierto) pintarPanel(); }
  function cerrar() { abierto = false; if (panel) panel.style.display = 'none'; }
  function abrir(ids) { filtroIds = ids || null; abierto = true; pintarPanel(); panel.style.display = 'block'; }

  function pintarPanel() {
    if (!panel) return;
    panel.textContent = '';
    var cab = el('div', 'display:flex;align-items:center;gap:8px;margin-bottom:8px');
    cab.appendChild(el('strong', 'flex:1', 'Historial de lo que ya generaste'));
    var x = el('button', 'cursor:pointer', 'Cerrar'); x.type = 'button'; x.onclick = cerrar; cab.appendChild(x);
    panel.appendChild(cab);
    panel.style.width = vista === 'tablero' ? 'min(1100px,calc(100vw - 28px))' : 'min(400px,calc(100vw - 28px))';
    var tabs = el('div', 'display:flex;gap:6px;margin-bottom:8px');
    [['lista', '📋 Lista'], ['tablero', '🗂 Tablero']].forEach(function (d) {
      var b = el('button', 'cursor:pointer;padding:4px 12px;font-size:12px;' + (vista === d[0] ? 'font-weight:700;outline:2px solid #6ea8fe' : ''), d[1]); b.type = 'button';
      b.onclick = function () { vista = d[0]; pintarPanel(); }; tabs.appendChild(b);
    });
    panel.appendChild(tabs);
    var nube = el('button', 'font-size:12px;margin-bottom:8px;cursor:pointer', '☁ Sincronizar con la nube'); nube.type = 'button';
    nube.title = 'Abre el panel de nube: inicia sesión y pulsa «Sincronizar y fusionar». El historial viaja junto con tus bancos.';
    nube.onclick = function () {
      if (typeof root.openMemoryPanel === 'function') root.openMemoryPanel();
      else root.open('index.html', '_blank');
    };
    if (typeof root.openMemoryPanel !== 'function') nube.textContent = '☁ Sincronizar (se hace desde el Taller)';
    panel.appendChild(nube);
    var bus = el('input', 'width:100%;margin-bottom:8px'); bus.type = 'search'; bus.placeholder = 'Buscar por objeto, frase o marca…'; bus.value = panel._q || '';
    bus.oninput = function () { panel._q = bus.value; if (vista === 'tablero') pintarTablero(); else pintarLista(); };
    panel.appendChild(bus);
    if (filtroIds) { var q = el('button', 'font-size:12px;margin-bottom:6px;cursor:pointer', 'Ver todo el historial'); q.type = 'button'; q.onclick = function () { filtroIds = null; pintarPanel(); }; panel.appendChild(q); }
    panel._lista = el('div', ''); panel.appendChild(panel._lista);
    if (vista === 'tablero') pintarTablero(); else pintarLista();
  }
  function pintarLista() {
    var cont = panel._lista, q = norm(panel._q || ''); cont.textContent = '';
    var items = lista().filter(function (i) { return !filtroIds || filtroIds.indexOf(i.id) !== -1; })
      .filter(function (i) { return !q || norm([i.concepto, i.frase, (i.protag || []).join(' '), i.marca, i.producto, i.nota].join(' ')).indexOf(q) !== -1; });
    if (!items.length) { cont.appendChild(el('p', 'opacity:.7;font-size:13px', lista().length ? 'No hay resultados.' : 'Aún no hay nada. Cada vez que generes, quedará aquí.')); return; }
    items.forEach(function (it) {
      var f = el('div', 'padding:8px 10px;margin:6px 0;border:1px solid rgba(255,255,255,.16);border-radius:8px;font-size:13px');
      f.appendChild(el('div', 'opacity:.7;font-size:11px', fechaCorta(it.t) + ' · ' + (it.marca || '—') + ' · ' + (it.producto || '—') + (it.n > 1 ? ' · generado ' + it.n + ' veces' : '') + (it.nota ? ' · ' + it.nota : '')));
      if (editando === it.id) {
        var campos = {};
        [['concepto', 'Concepto', it.concepto], ['protagonista', 'Protagonista / objeto', (it.protag || [])[0] || ''], ['frase', 'Frase en el arte', it.frase], ['nota', 'Nota', it.nota]].forEach(function (d) {
          f.appendChild(el('label', 'display:block;font-size:11px;margin-top:4px', d[1]));
          var i = el('input', 'width:100%'); i.value = d[2] || ''; campos[d[0]] = i; f.appendChild(i);
        });
        var g = el('button', 'margin:6px 6px 0 0;cursor:pointer', 'Guardar'); g.type = 'button';
        g.onclick = function () { editar(it.id, { concepto: campos.concepto.value, protagonista: campos.protagonista.value, frase: campos.frase.value, nota: campos.nota.value }); editando = null; pintarPanel(); };
        var c = el('button', 'margin-top:6px;cursor:pointer', 'Cancelar'); c.type = 'button'; c.onclick = function () { editando = null; pintarLista(); };
        f.appendChild(g); f.appendChild(c); cont.appendChild(f); return;
      }
      f.appendChild(el('div', 'font-size:11px;margin-top:2px;color:#8ab4f8', '● ' + nombreEstado(estadoDe(it))));
      if (it.concepto) f.appendChild(el('div', 'font-weight:600;margin-top:2px', it.concepto));
      if (it.ruta) { var rr = el('div', 'font-size:11px', '📁 '); rr.appendChild(rutaVista(it.ruta)); f.appendChild(rr); }
      if ((it.protag || []).length) f.appendChild(el('div', 'opacity:.85', 'Objeto: ' + it.protag[0]));
      if (it.frase) f.appendChild(el('div', 'opacity:.85', 'Frase: «' + it.frase + '»'));
      var acc = el('div', 'display:flex;gap:6px;flex-wrap:wrap;margin-top:6px');
      function bt(t, fn) { var b = el('button', 'font-size:12px;padding:3px 10px;cursor:pointer', t); b.type = 'button'; b.onclick = fn; acc.appendChild(b); return b; }
      bt('Reutilizar', function () { reutilizar(it); cerrar(); });
      bt('Duplicar', function () { duplicar(it.id); pintarContador(); });
      bt('Editar', function () { editando = it.id; pintarLista(); });
      var bb = bt('Borrar', function () { if (bb.dataset.seguro) { borrar(it.id); pintarContador(); } else { bb.dataset.seguro = '1'; bb.textContent = '¿Seguro?'; } });
      f.appendChild(acc); cont.appendChild(f);
    });
  }

  /* Ruta de imágenes: solo se vuelve enlace si empieza por http(s); si es una carpeta del PC se muestra como texto. */
  function rutaVista(ruta) {
    var t = String(ruta || '');
    if (/^https?:\/\//i.test(t)) { var a = el('a', 'color:#8ab4f8;word-break:break-all', t); a.href = t; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; }
    return el('span', 'word-break:break-all;opacity:.9', t);
  }
  function fichaTablero(it) {
    var f = el('div', 'padding:7px 8px;margin:6px 0;border:1px solid rgba(255,255,255,.16);border-radius:8px;font-size:12px;background:rgba(255,255,255,.03)');
    f.appendChild(el('div', 'font-weight:600', it.concepto || (it.protag || [])[0] || '(sin concepto)'));
    if ((it.protag || []).length) f.appendChild(el('div', 'opacity:.8', 'Objeto: ' + it.protag[0]));
    if (it.frase) f.appendChild(el('div', 'opacity:.8', '«' + it.frase + '»'));
    f.appendChild(el('div', 'opacity:.6;font-size:11px', (it.marca || '—') + ' · ' + (it.producto || '—')));
    if (it.ruta) { var r = el('div', 'margin-top:3px;font-size:11px', '📁 '); r.appendChild(rutaVista(it.ruta)); f.appendChild(r); }
    var ult = (it.minuta || []).slice(-1)[0];
    if (ult) f.appendChild(el('div', 'opacity:.6;font-size:11px;margin-top:2px', '🗒 ' + nombreEstado(ult.e) + ' · ' + fechaCorta(ult.t) + (ult.x ? ' — ' + ult.x : '')));
    var acc = el('div', 'display:flex;gap:4px;flex-wrap:wrap;margin-top:5px');
    function bt(t, tit, fn) { var b = el('button', 'font-size:11px;padding:2px 8px;cursor:pointer', t); b.type = 'button'; b.title = tit; b.onclick = fn; acc.appendChild(b); }
    var i = ESTADOS.map(function (x) { return x.id; }).indexOf(estadoDe(it));
    if (i > 0) bt('◀', 'Volver a «' + ESTADOS[i - 1].nombre + '»', function () { cambiarEstado(it.id, ESTADOS[i - 1].id); pintarTablero(); });
    if (i < ESTADOS.length - 1) bt('▶ ' + ESTADOS[i + 1].nombre, 'Pasar a «' + ESTADOS[i + 1].nombre + '»', function () {
      var nota = ''; /* al llegar a Imagen generada o más allá, se anima a dejar la ruta */
      cambiarEstado(it.id, ESTADOS[i + 1].id, nota); pintarTablero();
    });
    bt('📁', 'Poner o cambiar la ruta de las imágenes (carpeta o enlace)', function () {
      var v = root.prompt('Ruta de las imágenes de esta pieza (carpeta del PC o enlace):', it.ruta || '');
      if (v !== null) { fijarRuta(it.id, v); pintarTablero(); }
    });
    bt('🗒', 'Agregar una nota a la minuta', function () {
      var v = root.prompt('Nota para la minuta (queda con fecha y estado):', '');
      if (v) { cambiarEstado(it.id, estadoDe(it), v); pintarTablero(); }
    });
    if (it.origen === 'manual' || estadoDe(it) === 'prompt' || estadoDe(it) === 'idea') bt('↺', 'Reutilizar en el formulario', function () { reutilizar(it); cerrar(); });
    f.appendChild(acc);
    return f;
  }
  function pintarTablero() {
    var cont = panel._lista, q = norm(panel._q || ''); cont.textContent = '';
    var nueva = el('button', 'font-size:12px;margin-bottom:8px;cursor:pointer', '＋ Anotar una idea'); nueva.type = 'button';
    nueva.onclick = function () {
      var v = root.prompt('Describe la idea (aún sin prompt):', '');
      if (v && v.trim()) { nuevaIdea(v); pintarContador(); }
    };
    cont.appendChild(nueva);
    var items = lista().filter(function (i) { return !q || norm([i.concepto, i.frase, (i.protag || []).join(' '), i.marca, i.producto, i.nota, i.ruta].join(' ')).indexOf(q) !== -1; });
    var fila = el('div', 'display:grid;grid-template-columns:repeat(5,minmax(190px,1fr));gap:8px;overflow-x:auto');
    ESTADOS.forEach(function (est) {
      var col = el('div', 'min-width:190px;background:rgba(255,255,255,.04);border-radius:8px;padding:6px');
      var deEste = items.filter(function (i) { return estadoDe(i) === est.id; });
      col.appendChild(el('div', 'font-weight:700;font-size:12px;margin-bottom:4px', est.nombre + ' (' + deEste.length + ')'));
      if (!deEste.length) col.appendChild(el('div', 'opacity:.45;font-size:11px', 'Vacío'));
      deEste.forEach(function (it) { col.appendChild(fichaTablero(it)); });
      fila.appendChild(col);
    });
    cont.appendChild(fila);
  }

  function montar() {
    btn = el('button', 'position:fixed;left:14px;bottom:78px;z-index:450;padding:7px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.25);background:#171a21;color:#e6e8ec;font-size:12px;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.4)');
    btn.type = 'button'; btn.id = 'histBoton'; btn.title = 'Lo que ya generaste: reutilizar, duplicar, editar';
    btn.onclick = function () { abierto ? cerrar() : abrir(null); };
    panel = el('div', 'display:none;position:fixed;left:14px;bottom:120px;z-index:451;width:min(400px,calc(100vw - 28px));max-height:60vh;overflow:auto;padding:12px;border-radius:12px;border:1px solid rgba(255,255,255,.25);background:#11141a;color:#e6e8ec;box-shadow:0 8px 30px rgba(0,0,0,.55)');
    panel.id = 'histPanel';
    /* Celular: botón redondo pequeño para no tapar opciones; en la vista de 4 pasos va por encima de la barra de abajo. */
    var css = el('style');
    css.textContent = '@media (max-width:760px){#histBoton{width:40px;height:40px;padding:0 !important;left:8px !important;font-size:0 !important;opacity:.92}#histBoton::before{content:"\\1F558";font-size:18px}body.pasos-on #histBoton{bottom:124px !important}body.pasos-on #histPanel{bottom:172px !important}}';
    D.head.appendChild(css);
    btn.setAttribute('aria-label', 'Historial de prompts');
    D.body.appendChild(btn); D.body.appendChild(panel);
    pintarContador();
  }
  montar();
  /* Al terminar una sincronización, el contador y la lista se actualizan solos. */
  root.addEventListener('pod:sync-listo', function () { pintarContador(); });
})(typeof window !== 'undefined' ? window : globalThis);
