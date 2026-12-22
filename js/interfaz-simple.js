(function () {
  'use strict';

  /* ============================================================
     INTERFAZ SIMPLE — el Taller sin cambiar su motor.
       1) Vista Simple / Completa: lo avanzado se oculta (los valores siguen vivos).
       2) Nivel de arte: un solo selector que llena los 7 ajustes de dirección de arte.
       3) La marca propone mercado y nivel al elegirla.
       4) Pantalla de inicio: cargar una serie, idea nueva o repetir una anterior.
     No genera nada ni envía datos: todo ocurre en la página, con localStorage.
     ============================================================ */

  var CAMPOS = ['artistHand', 'richness', 'container', 'typoIntegration', 'vectorMode', 'paraphraseTone', 'capas'];

  /* Mismos valores que las opciones de index.html (hay una prueba que lo vigila). */
  var NIVELES = {
    auto: {
      label: 'Automático — el motor decide', nota: 'No fija nada: cada ajuste queda en Auto.',
      v: { artistHand: 'auto', richness: 'auto', container: 'auto', typoIntegration: 'auto', vectorMode: 'auto', paraphraseTone: 'auto', capas: 'auto' }
    },
    sencillo: {
      label: 'Sencillo — icono limpio y texto claro', nota: '2 tintas, poco detalle, sin capas. Ideal para gorras, bordado y primeras pruebas.',
      v: { artistHand: 'auto', richness: 'sobria', container: 'libre', typoIntegration: 'bloque', vectorMode: '2', paraphraseTone: 'presente_libre', capas: 'ninguna' }
    },
    ilustrador: {
      label: 'Ilustrador — dibujo de libro', nota: '3 tintas, detalle medio, texto y dibujo juntos.',
      v: { artistHand: 'ilustrador_libro', richness: 'media', container: 'libre', typoIntegration: 'mixta', vectorMode: '3', paraphraseTone: 'presente_libre', capas: 'media' }
    },
    tatuador: {
      label: 'Tatuador — contorno grueso y mucho detalle', nota: 'Línea de tatuaje, relleno plano, capas completas y micro-texto.',
      v: { artistHand: 'tatuador', richness: 'densa', container: 'libre', typoIntegration: 'mixta', vectorMode: '3', paraphraseTone: 'presente_libre', capas: 'completa' }
    },
    profesional: {
      label: 'Profesional — diseño de estudio', nota: 'Contenedor tipo escudo, 4 tintas, la mano del artista cambia entre fichas.',
      v: { artistHand: 'rotar', richness: 'densa', container: 'escudo', typoIntegration: 'dibujo', vectorMode: '4', paraphraseTone: 'presente_libre', capas: 'completa' }
    }
  };

  var CLAVE_NIVEL = 'POD2|interfaz|nivel';
  var CLAVE_VISTA = 'POD2|interfaz|vista';
  var CLAVE_RECIENTES = 'POD2|interfaz|recientes';
  var CLAVE_COLA = 'POD2|puente|cola';
  var MAX_RECIENTES = 5;
  var CAMPOS_RECIENTE = ['brand', 'market', 'region', 'language', 'product', 'marketplace', 'workflowMode', 'serie', 'subniche',
    'concept', 'message', 'support', 'motivoVisualA', 'motivoVisualCustomA', 'motivoVisualB', 'motivoVisualCustomB', 'motivoVisualC', 'motivoVisualCustomC'];

  var $ = function (id) { return document.getElementById(id); };
  var aplicando = false;

  /* ---------- Lógica pura (se prueba sin navegador) ---------- */
  function nivelDetectado(valores) {
    var v = valores || {};
    var hallado = '';
    Object.keys(NIVELES).forEach(function (k) {
      if (hallado) return;
      var ok = CAMPOS.every(function (c) { return String(v[c] == null ? 'auto' : v[c]) === NIVELES[k].v[c]; });
      if (ok) hallado = k;
    });
    return hallado || 'personalizado';
  }

  function resumenReciente(r) {
    var d = (r && r.datos) || {};
    var partes = [d.brand && d.brand !== 'auto' ? d.brand : 'Sin marca', d.product || '', d.concept || d.message || '(sin concepto)'];
    return partes.filter(Boolean).join(' · ');
  }

  function agregarReciente(lista, datos, ahora) {
    var arr = Array.isArray(lista) ? lista.slice() : [];
    var clave = [datos.brand, datos.product, datos.concept, datos.message].join('|');
    arr = arr.filter(function (r) { return [r.datos.brand, r.datos.product, r.datos.concept, r.datos.message].join('|') !== clave; });
    arr.unshift({ t: ahora || Date.now(), datos: datos });
    return arr.slice(0, MAX_RECIENTES);
  }

  /* ---------- Utilidades de página ---------- */
  function guardar(clave, valor) { try { window.localStorage.setItem(clave, typeof valor === 'string' ? valor : JSON.stringify(valor)); } catch (e) { /* sin storage */ } }
  function leer(clave) { try { return window.localStorage.getItem(clave); } catch (e) { return null; } }
  function leerJSON(clave, defecto) { try { var o = JSON.parse(leer(clave) || 'null'); return o == null ? defecto : o; } catch (e) { return defecto; } }

  function poner(id, valor) {
    var el = $(id);
    if (!el) return false;
    if (el.tagName === 'SELECT') {
      var ok = Array.prototype.some.call(el.options, function (o) { return o.value === valor; });
      if (!ok) return false;
    }
    if (el.value === valor) return true;
    el.value = valor;
    try { el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); } catch (e) { /* sin eventos */ }
    return true;
  }

  function valoresActuales() {
    var o = {};
    CAMPOS.forEach(function (c) { var el = $(c); o[c] = el ? el.value : 'auto'; });
    return o;
  }

  /* ---------- 2) Nivel de arte ---------- */
  function aplicarNivel(nombre) {
    var n = NIVELES[nombre];
    if (!n) return;
    aplicando = true;
    CAMPOS.forEach(function (c) { poner(c, n.v[c]); });
    aplicando = false;
    guardar(CLAVE_NIVEL, nombre);
    pintarNota(nombre);
  }

  function pintarNota(nombre) {
    var h = $('nivelArteNota');
    if (!h) return;
    h.textContent = NIVELES[nombre] ? NIVELES[nombre].nota : 'Ajustes combinados a mano: se respetan tal cual.';
  }

  function construirNivel() {
    var ancla = $('direccionArteAvanzada');
    if (!ancla || $('nivelArte')) return;
    var campo = document.createElement('div');
    campo.className = 'field';
    campo.style.marginTop = '10px';
    var lab = document.createElement('label');
    lab.setAttribute('for', 'nivelArte');
    lab.textContent = 'Nivel de arte';
    var sel = document.createElement('select');
    sel.id = 'nivelArte';
    Object.keys(NIVELES).forEach(function (k) {
      var o = document.createElement('option'); o.value = k; o.textContent = NIVELES[k].label; sel.appendChild(o);
    });
    var po = document.createElement('option'); po.value = 'personalizado'; po.textContent = 'Personalizado — ajustado a mano'; sel.appendChild(po);
    var nota = document.createElement('div');
    nota.className = 'hint'; nota.id = 'nivelArteNota';
    campo.appendChild(lab); campo.appendChild(sel); campo.appendChild(nota);
    ancla.parentNode.insertBefore(campo, ancla);
    sel.addEventListener('change', function () {
      if (sel.value === 'personalizado') { guardar(CLAVE_NIVEL, 'personalizado'); pintarNota('personalizado'); return; }
      aplicarNivel(sel.value);
    });
    CAMPOS.forEach(function (c) {
      var el = $(c);
      if (!el) return;
      el.addEventListener('change', function () {
        if (aplicando) return;
        var d = nivelDetectado(valoresActuales());
        sel.value = d; guardar(CLAVE_NIVEL, d); pintarNota(d);
      });
    });
    var d0 = nivelDetectado(valoresActuales());
    var guardado = leer(CLAVE_NIVEL);
    if (d0 === 'auto' && guardado && NIVELES[guardado] && guardado !== 'auto') { sel.value = guardado; aplicarNivel(guardado); }
    else { sel.value = d0; pintarNota(d0); }
  }

  /* ---------- 1) Vista Simple / Completa ---------- */
  function marcarAvanzados() {
    var objetivos = [
      ['decisionMode', '.field'],
      ['creativeTerritory', '.field-group'],
      ['coleccion', '.field'],
      ['marketHelp', null]
    ];
    objetivos.forEach(function (par) {
      var el = $(par[0]);
      if (!el) return;
      var caja = par[1] ? el.closest(par[1]) : el;
      if (caja) caja.setAttribute('data-avanzado', par[0]);
    });
  }

  /* Un campo avanzado con valor propio (no Auto) se queda a la vista aunque la vista sea Simple. */
  function refrescarAvanzados() {
    var porDefecto = { decisionMode: 'assisted', creativeTerritory: 'auto', coleccion: '', visualIdentity: '' };
    document.querySelectorAll('[data-avanzado]').forEach(function (caja) {
      var id = caja.getAttribute('data-avanzado');
      var ids = id === 'creativeTerritory' ? ['creativeTerritory', 'visualIdentity'] : [id];
      var conValor = ids.some(function (i) { var e = $(i); return e && porDefecto[i] !== undefined && String(e.value || '') !== porDefecto[i]; });
      caja.classList.toggle('con-valor', conValor);
    });
  }

  function fijarVista(simple) {
    document.body.classList.toggle('vista-simple', !!simple);
    guardar(CLAVE_VISTA, simple ? 'simple' : 'completa');
    var b = $('btnVista');
    if (b) b.textContent = simple ? 'Ver todos los ajustes' : 'Ver solo lo básico';
    var t = $('textoVista');
    if (t) t.textContent = simple ? 'Vista simple: marca, producto, concepto y nivel.' : 'Vista completa: todos los ajustes.';
    refrescarAvanzados();
  }

  function construirBarra() {
    var col = document.querySelector('.left-col');
    if (!col || $('barraVista')) return;
    var barra = document.createElement('div');
    barra.id = 'barraVista';
    var t = document.createElement('span'); t.id = 'textoVista';
    var der = document.createElement('span');
    var bi = document.createElement('button'); bi.type = 'button'; bi.className = 'ghost'; bi.id = 'btnInicio'; bi.textContent = '⌂ Inicio';
    var bv = document.createElement('button'); bv.type = 'button'; bv.className = 'ghost'; bv.id = 'btnVista'; bv.style.marginLeft = '6px';
    der.appendChild(bi); der.appendChild(bv);
    barra.appendChild(t); barra.appendChild(der);
    col.insertBefore(barra, col.firstChild);
    bv.addEventListener('click', function () { fijarVista(!document.body.classList.contains('vista-simple')); });
    bi.addEventListener('click', function () { mostrarInicio(true); });
    ['decisionMode', 'creativeTerritory', 'visualIdentity'].forEach(function (id) {
      var e = $(id); if (e) { e.addEventListener('change', refrescarAvanzados); e.addEventListener('input', refrescarAvanzados); }
    });
  }

  /* ---------- 3) La marca propone mercado y nivel ---------- */
  function enlazarMarca() {
    var b = $('brand');
    if (!b) return;
    b.addEventListener('change', function () {
      var d = typeof window.getBrandDefaults === 'function' ? window.getBrandDefaults(b.value) : null;
      var nota = $('marcaDefectoNota');
      if (!d) { if (nota) nota.textContent = ''; return; }
      var hecho = [];
      if (d.mercado && poner('market', d.mercado)) hecho.push('mercado ' + d.mercado);
      if (d.nivel && NIVELES[d.nivel]) { var s = $('nivelArte'); if (s) s.value = d.nivel; aplicarNivel(d.nivel); hecho.push('nivel ' + d.nivel); }
      if (nota) nota.textContent = hecho.length ? 'Esta marca propone: ' + hecho.join(' y ') + '. Puedes cambiarlos.' : '';
    });
    var nota2 = document.createElement('div');
    nota2.className = 'hint'; nota2.id = 'marcaDefectoNota'; nota2.setAttribute('role', 'status');
    b.parentNode.insertBefore(nota2, b.nextSibling);
  }

  /* ---------- 4) Pantalla de inicio ---------- */
  function mostrarInicio(si) {
    document.body.classList.toggle('inicio-activo', !!si);
    if (si) { pintarInicio(); window.scrollTo(0, 0); }
  }

  function guardarReciente() {
    var datos = {};
    CAMPOS_RECIENTE.forEach(function (id) { var e = $(id); if (e) datos[id] = e.value; });
    var sn = $('nivelArte'); if (sn) datos.nivelArte = sn.value;
    if (!datos.concept && !datos.message) return;
    guardar(CLAVE_RECIENTES, agregarReciente(leerJSON(CLAVE_RECIENTES, []), datos));
  }

  function restaurarReciente(r) {
    var d = (r && r.datos) || {};
    poner('market', d.market);
    ['region', 'brand', 'product', 'language', 'marketplace', 'workflowMode', 'subniche'].forEach(function (id) { if (d[id] != null) poner(id, d[id]); });
    if (d.nivelArte && NIVELES[d.nivelArte]) { var s = $('nivelArte'); if (s) s.value = d.nivelArte; aplicarNivel(d.nivelArte); }
    ['serie', 'concept', 'message', 'support', 'motivoVisualA', 'motivoVisualCustomA', 'motivoVisualB', 'motivoVisualCustomB', 'motivoVisualC', 'motivoVisualCustomC']
      .forEach(function (id) { if (d[id] != null) poner(id, d[id]); });
  }

  function irAlTaller(foco) {
    mostrarInicio(false);
    var e = foco && $(foco);
    if (e) { try { e.scrollIntoView({ block: 'center' }); e.focus(); } catch (x) { /* sin foco */ } }
  }

  function fila(texto, fn) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'inicio-fila'; b.textContent = texto;
    b.addEventListener('click', fn);
    return b;
  }

  function pintarInicio() {
    var cont = $('inicioListas');
    if (!cont) return;
    cont.replaceChildren();
    var cola = leerJSON(CLAVE_COLA, null);
    if (cola && cola.lectura && cola.lectura.ok && cola.lectura.ideas) {
      var h = document.createElement('h2'); h.textContent = 'Última serie cargada'; cont.appendChild(h);
      cont.appendChild(fila('Continuar «' + (cola.lectura.serie || 'sin nombre') + '» · ' + cola.lectura.ideas.length + ' ideas', function () { abrirPuente(); }));
    }
    var rec = leerJSON(CLAVE_RECIENTES, []);
    if (rec.length) {
      var h2 = document.createElement('h2'); h2.textContent = 'Repetir una anterior'; cont.appendChild(h2);
      rec.forEach(function (r) { cont.appendChild(fila(resumenReciente(r), function () { restaurarReciente(r); irAlTaller('btnDirector'); })); });
    }
  }

  function abrirPuente() {
    poner('workflowMode', 'new');
    mostrarInicio(false);
    var d = $('puenteIdeas');
    if (d) { d.open = true; try { d.scrollIntoView({ block: 'start' }); } catch (e) { /* sin scroll */ } }
    var t = $('puenteTexto');
    if (t) { try { t.focus(); } catch (e) { /* sin foco */ } }
  }

  function boton(titulo, sub, fn) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'inicio-boton';
    var s1 = document.createElement('strong'); s1.textContent = titulo;
    var s2 = document.createElement('span'); s2.textContent = sub;
    b.appendChild(s1); b.appendChild(s2);
    b.addEventListener('click', fn);
    return b;
  }

  function construirInicio() {
    var shell = document.querySelector('.shell');
    if (!shell || $('inicioTaller')) return;
    var sec = document.createElement('section');
    sec.id = 'inicioTaller';
    var h1 = document.createElement('h1'); h1.textContent = '¿Qué quieres hacer?';
    var sub = document.createElement('p'); sub.className = 'inicio-sub'; sub.textContent = 'Elige una opción. Todo lo demás está a un clic, pero no tienes que verlo ahora.';
    var bots = document.createElement('div'); bots.className = 'inicio-botones';
    bots.appendChild(boton('Cargar una serie', 'Pega el JSON de una serie, elige la pieza y crea.', abrirPuente));
    bots.appendChild(boton('Idea nueva', 'Empieza con marca, producto y concepto.', function () { poner('workflowMode', 'new'); irAlTaller('brand'); }));
    bots.appendChild(boton('Ir al Taller completo', 'Todos los ajustes a la vista.', function () { fijarVista(false); irAlTaller(null); }));
    var listas = document.createElement('div'); listas.id = 'inicioListas';
    sec.appendChild(h1); sec.appendChild(sub); sec.appendChild(bots); sec.appendChild(listas);
    shell.parentNode.insertBefore(sec, shell);
  }

  /* ---------- Arranque ---------- */
  function iniciar() {
    if (!document.body || !document.querySelector('.shell')) return;   /* solo en la página del Taller */
    marcarAvanzados();
    construirNivel();
    construirBarra();
    enlazarMarca();
    construirInicio();
    fijarVista(leer(CLAVE_VISTA) !== 'completa');
    var crear = $('btnDirector');
    if (crear) crear.addEventListener('click', guardarReciente);
    mostrarInicio(true);
  }

  window.InterfazSimple = {
    NIVELES: NIVELES, CAMPOS: CAMPOS, nivelDetectado: nivelDetectado, agregarReciente: agregarReciente,
    resumenReciente: resumenReciente, aplicarNivel: aplicarNivel, mostrarInicio: mostrarInicio
  };

  if (typeof document !== 'undefined' && document.addEventListener) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
    else iniciar();
  }
})();
