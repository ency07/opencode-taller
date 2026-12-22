/* Taller en 4 pasos (página de prueba taller-pasos.html).
   Solo cambia lo que se ve: cada tarjeta escribe en los mismos campos de siempre
   (mismos ids), así el motor no se entera. Sin datos inventados: los atajos y
   motivos salen de js/data-presets.js y los productos del propio <select>. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var paso = 1, tool = null, ver = { c1: false, c3: false, t4: false };

  /* ---- Qué campo se ve en cada paso (por id; se sube hasta su .field) ---- */
  var P1 = ['brand', 'product'];
  var C1 = ['market', 'language', 'marketplace', 'printMethod', 'stampSide', 'capApplication', 'displateGenre'];
  var V3 = ['concept', 'message', 'support'];
  var C3 = ['puenteIdeas', 'motivoAprobado', 'motivoVisualA', 'motivoVisualB', 'motivoVisualC', 'microtextos', 'dominio', 'audienceSet', 'audienceMulti', 'aestheticPreference', 'region', 'subniche', 'creativeTerritory', 'workflowMode', 'serie', 'coleccion', 'visualIdentity'];
  var PANEL_HERR = { variacion: 'varPanel', pack: 'packPanel', final: 'finalPanel', multi: 'mpPanel', mezclas: 'mixPanel' };

  function caja(id) {
    var e = $(id); if (!e) return null;
    if (id === 'puenteIdeas') return e;
    return e.closest('.field') || e.parentElement;
  }
  function panelDe(id) { var e = $(id); return e ? e.closest('section.panel, details.panel') : null; }
  function off(el, v) { if (el) el.classList.toggle('pp-off', !!v); }

  var NOMBRES_PRESET = {
    tatuaje_oscuro: 'Contorno grueso y mucho detalle', escena_libro: 'Un momento dibujado con profundidad',
    lamina_displate: 'Pensada para póster Displate', emblema_retro: 'Estilo cartel antiguo',
    letras_dibujo: 'Cada letra tiene su propio dibujo', palabra_monumental: 'Una palabra enorme con un objeto ancla',
    frase_con_capas_pop: 'Color vivo, dos tintas', simbolo_limpio: 'Un solo símbolo, bien trabajado',
    linea_y_acento: 'Trazo fino con un toque de color', patron_repetido: 'Un motivo que se repite',
    frase_pura: 'Solo texto, bien compuesto', pregunta_o_ironia: 'Una frase corta que pega',
    versiculo_literal: 'El texto bíblico tal cual'
  };
  var TIPOS = [
    ['objeto_escena', 'Objeto o escena', 'Un dibujo protagonista, como un tatuaje o cartel'],
    ['tipografia_capas', 'Letras protagonistas', 'El texto es el dibujo, con capas'],
    ['minimalista_capas', 'Limpio con símbolo', 'Poco, pero con impacto'],
    ['tipografia_minimalista', 'Solo una frase', 'Tipografía limpia y fuerte']
  ];
  var MOTIVO_CORTO = {
    fuego_consumidor: 'Cruz ardiendo', casa_de_oracion: 'Mesa volteada en el templo', calavera_rosas: 'Calavera con rosas',
    sepulcro_blanqueado: 'Tumba blanca que se agrieta', martillo_roca: 'Martillo que parte la roca', espada_dos_filos: 'Espada que corta cadenas',
    becerro_oro: 'Becerro de oro fundiéndose', horno_ardiente: 'Horno con cuatro figuras', serpiente_aplastada: 'Serpiente aplastada',
    huesos_secos: 'Huesos que se levantan', taza_tibia: 'Taza tibia rota', carbon_encendido: 'Carbón encendido',
    lampara_tapada: 'Lámpara tapada', puerta_angosta: 'Puerta angosta', lobo_ruinas: 'Lobo aullando en ruinas',
    concreto_roto: 'Muro de concreto roto', rey_ajedrez: 'Rey de ajedrez de pie', yunque_martillo: 'Yunque y martillo',
    espejo_roto: 'Espejo roto', mano_esqueleto_flor: 'Mano de esqueleto con flor', reloj_arena_sube: 'Reloj de arena que sube',
    toro_astas_rotas: 'Toro con astas rotas', engranaje_brote: 'Engranaje con brote', boxeador: 'Boxeador'
  };
  var tipoSel = null, marcaSel = 'auto', presetSel = null, motivoSel = null, alcance = 'A';

  function cambiar(id, v) {
    var e = $(id); if (!e) return;
    e.value = v;
    e.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function textoOpcion(id) {
    var s = $(id); return s && s.selectedOptions && s.selectedOptions[0] ? s.selectedOptions[0].textContent.split(' — ')[0].trim() : '';
  }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function opcion(titulo, sub, sel, fn) {
    var b = el('button', 'pp-opt' + (sel ? ' sel' : '')); b.type = 'button';
    b.appendChild(el('b', null, titulo)); if (sub) b.appendChild(el('span', null, sub));
    b.addEventListener('click', fn); return b;
  }

  /* ---- Paso 1: marca y producto ---- */
  function pintarPaso1() {
    var c = $('ppMarca'); c.textContent = '';
    [['auto', 'Que el Taller decida', 'Según tu mercado e idioma'], ['BERESHITH_CO', 'BERESHITH CO.', 'Español · fe, directa y fuerte'],
     ['CrossLampCo', 'Cross & Lamp Co.', 'Inglés · fe, provocadora'], ['TOBE_DEPT', 'TO BE Dept.', 'Sin doctrina · para todos']].forEach(function (m) {
      c.appendChild(opcion(m[1], m[2], marcaSel === m[0], function () { marcaSel = m[0]; cambiar('brand', m[0]); pintarPaso1(); pintarPaso2(); }));
    });
    var p = $('ppProducto'); p.textContent = '';
    var sel = $('product');
    if (sel) Array.prototype.forEach.call(sel.options, function (o) {
      var b = el('button', 'pp-chip' + (sel.value === o.value ? ' sel' : ''), o.textContent.split(' — ')[0].trim()); b.type = 'button';
      b.addEventListener('click', function () { cambiar('product', o.value); pintarPaso1(); });
      p.appendChild(b);
    });
    var r = [textoOpcion('market'), textoOpcion('language'), textoOpcion('region')].filter(Boolean).join(' · ');
    $('ppAuto').textContent = r ? 'Se ajusta solo: ' + r + '.' : 'Se ajusta solo según tu marca y mercado.';
  }

  /* ---- Paso 2: tipo, atajos y motivos ---- */
  function pintarPaso2() {
    var t = $('ppTipos'); t.textContent = '';
    TIPOS.forEach(function (x) {
      t.appendChild(opcion(x[1], x[2], tipoSel === x[0], function () { tipoSel = x[0]; presetSel = null; cambiar('tipoDiseno', x[0]); pintarPaso2(); }));
    });
    var pr = $('ppPresets'); pr.textContent = '';
    (window.PRESETS_TALLER || []).filter(function (p) { return p.tipo === tipoSel; }).forEach(function (p) {
      pr.appendChild(opcion(p.nombre, NOMBRES_PRESET[p.id] || '', presetSel === p.id, function () {
        presetSel = p.id; window.aplicarPreset && window.aplicarPreset(p.id, document);
        var campos = ['artistHand', 'richness', 'capas', 'typoIntegration', 'vectorMode'].map(function (id) { return textoOpcion(id); }).filter(Boolean);
        var ok = $('ppAplicado'); ok.classList.remove('pp-off');
        ok.textContent = '«' + p.nombre + '» aplicado. El Taller rellenó por ti: ' + campos.join(' · ') + '. Puedes cambiarlo en «Ajustes finos» del paso 3.';
        pintarPaso2();
      }));
    });
    if (!pr.children.length) pr.appendChild(el('p', 'pp-sub', 'Elige un tipo arriba para ver sus atajos.'));
    var sor = (window.PRESETS_TALLER || []).filter(function (p) { return p.id === 'sorprendeme'; })[0];
    var ms = $('ppMotivos'); ms.textContent = '';
    var sin = el('button', 'pp-chip' + (motivoSel === null ? ' sel' : ''), 'Que el Taller decida'); sin.type = 'button';
    sin.addEventListener('click', function () { motivoSel = null; ['A', 'B', 'C'].forEach(function (k) { cambiar('motivoVisual' + k, 'auto'); }); pintarPaso2(); });
    ms.appendChild(sin);
    var lista = (window.motivosParaMarca ? window.motivosParaMarca($('brand') ? $('brand').value : '') : []);
    lista.forEach(function (m) {
      var b = el('button', 'pp-chip' + (motivoSel === m.id ? ' sel' : ''), MOTIVO_CORTO[m.id] || m.es); b.type = 'button';
      b.addEventListener('click', function () { motivoSel = m.id; window.aplicarMotivoAprobado(m.id, alcance, document); pintarPaso2(); });
      ms.appendChild(b);
    });
    var al = $('ppAlcance'); al.textContent = '';
    [['A', 'Solo en la ficha A'], ['ABC', 'En las 3 fichas']].forEach(function (a) {
      var b = el('button', 'pp-chip' + (alcance === a[0] ? ' sel' : ''), a[1]); b.type = 'button';
      b.addEventListener('click', function () { alcance = a[0]; if (motivoSel) window.aplicarMotivoAprobado(motivoSel, alcance, document); pintarPaso2(); });
      al.appendChild(b);
    });
    var cur = lista.filter(function (m) { return m.id === motivoSel; })[0];
    $('ppRef').textContent = cur && cur.ref ? 'Inspirado en: ' + cur.ref : '';
  }

  /* ---- Mostrar / ocultar según paso ---- */
  function colapsarVacios(raiz) {
    var cont = Array.prototype.slice.call(raiz.querySelectorAll('.field-group, .field-row, section.panel, details.panel'));
    cont.reverse().forEach(function (c) {
      if (c.dataset.ppFijo) return;
      var hay = Array.prototype.some.call(c.querySelectorAll('input,select,textarea,button,a.btn,pre,.out'), function (x) { return !x.closest('.pp-off'); });
      c.classList.toggle('pp-off', !hay);
    });
  }
  function aplicar() {
    document.body.setAttribute('data-paso', tool ? 'tool' : paso);
    var izq = document.querySelector('.left-col'), der = document.querySelector('.right-col');
    // limpiar
    document.querySelectorAll('.pp-off').forEach(function (e) { if (!e.dataset.ppFijo) e.classList.remove('pp-off'); });
    var paneles = izq ? Array.prototype.slice.call(izq.children) : [];
    var pIdea = panelDe('concept'), pCtx = panelDe('brand'), pBanco = panelDe('bankJsonInput');
    paneles.forEach(function (p) { off(p, false); });
    // pasos 1 y 3 usan los campos reales; el 2 y las herramientas ocultan lo demás
    var herr = tool ? $(PANEL_HERR[tool]) : null;
    paneles.forEach(function (p) {
      var esHerr = Object.keys(PANEL_HERR).some(function (k) { return $(PANEL_HERR[k]) === p; });
      if (tool) { off(p, p !== herr && !(tool === 'banco' && p === pBanco)); if (p === herr) p.open = true; }
      else if (esHerr || p === pBanco) off(p, true);
      else if (p === pCtx) off(p, paso === 2 || paso === 4 || (paso === 1 && !ver.c1));
      else if (p === pIdea) off(p, paso !== 3);
      else if (p.id === 'ppPaso1' || p.id === 'ppPaso2') { /* se maneja abajo */ }
    });
    if (!tool) {
      if (paso === 1) {
        P1.forEach(function (i) { off(caja(i), true); });
        C1.forEach(function (i) { off(caja(i), !ver.c1); });
        ['concept', 'message', 'support'].concat(C3).forEach(function (i) { off(caja(i), true); });
        off($('direccionArteAvanzada'), true);
      }
      if (paso === 3) {
        P1.concat(C1).forEach(function (i) { off(caja(i), true); });
        V3.forEach(function (i) { off(caja(i), false); });
        C3.forEach(function (i) { off(caja(i), !ver.c3); });
        off($('direccionArteAvanzada'), false); off($('motivoAprobado') && caja('motivoAprobado'), true);
      }
      if (paso === 3 || paso === 1) { if (pCtx) colapsarVacios(pCtx); if (pIdea && paso === 3) colapsarVacios(pIdea); }
    }
    off($('ppPaso1'), tool || paso !== 1); off($('ppPaso2'), tool || paso !== 2); off($('ppPaso3'), tool || paso !== 3);
    off($('ppHerr'), !tool); off($('ppMas3'), !!tool || paso !== 3); off($('ppMas4'), !!tool || paso !== 4);
    // lado derecho: solo paso 4
    if (der) {
      off(der, !!tool || paso !== 4);
      Array.prototype.forEach.call(der.children, function (p) {
        if (p.id === 'status' || p.id === 'colorAudit') return;
        var t = (p.querySelector('.panel-title') || {}).textContent || '';
        var clave = /Fichas 01A|Prompt final/.test(t);
        off(p, !clave && !ver.t4);
      });
    }
    off($('status'), tool || paso < 3);
    document.querySelectorAll('#ppBarra button').forEach(function (b) {
      var n = +b.dataset.p; b.classList.toggle('on', !tool && n === paso); b.classList.toggle('done', !tool && n < paso);
    });
    pintarPie();
  }

  var INFO = ['Paso 1 de 4 · elige marca y producto', 'Paso 2 de 4 · elige cómo quieres que se vea', 'Paso 3 de 4 · escribe tu idea', 'Paso 4 de 4 · copia tu favorita'];
  function pintarPie() {
    $('ppInfo').textContent = tool ? 'Herramienta: ' + (tool) : INFO[paso - 1];
    $('ppAtras').style.visibility = (!tool && paso === 1) ? 'hidden' : 'visible';
    var s = $('ppSig');
    s.textContent = tool ? 'Volver a los 4 pasos' : (paso === 3 ? 'Crear los 3 diseños' : (paso === 4 ? 'Empezar otro' : 'Siguiente →'));
    s.classList.toggle('go', tool || paso === 3);
  }
  function ir(n) { tool = null; paso = n; aplicar(); window.scrollTo(0, 0); }
  function generar() {
    var wm = $('workflowMode'), c = $('concept');
    if (wm && (wm.value === 'explore' || wm.value === 'new')) cambiar('workflowMode', c && c.value.trim() ? 'new' : 'explore');
    var b = $('btnDirector'); if (b) b.click();
    motivoSel = null; presetSel = null; pintarPaso2();
    ir(4);
  }
  function siguiente() {
    if (tool) return ir(1);
    if (paso === 3) return generar();
    if (paso === 4) return ir(1);
    ir(paso + 1);
  }
  function abrirHerramienta(k) {
    tool = k;
    var mapa = { variacion: 'variation', pack: 'pack', final: 'final' };
    if (mapa[k]) cambiar('workflowMode', mapa[k]);
    aplicar(); window.scrollTo(0, 0);
    if (k === 'historial') { var h = $('mpHistorialWrap'); if (h) h.scrollIntoView(); }
  }

  /* ---- Construcción de la pantalla ---- */
  function construir() {
    var izq = document.querySelector('.left-col'); if (!izq) return;
    var shell = document.querySelector('.shell');
    var barra = el('div'); barra.id = 'ppBarra';
    ['Marca y producto', 'Tipo de diseño', 'Tu idea', 'Resultado'].forEach(function (t, i) {
      var b = el('button'); b.type = 'button'; b.dataset.p = i + 1; b.appendChild(el('i', null, String(i + 1))); b.appendChild(document.createTextNode(t));
      b.addEventListener('click', function () { ir(i + 1); }); barra.appendChild(b);
    });
    var rejilla = document.querySelector('.main-grid'); if (rejilla) rejilla.parentNode.insertBefore(barra, rejilla); else shell.insertBefore(barra, shell.firstChild);

    var p1 = el('section'); p1.id = 'ppPaso1';
    p1.innerHTML = '<h1 class="pp-q">¿Para qué marca y qué producto?</h1><p class="pp-sub">Solo dos elecciones. Lo demás se ajusta solo.</p><span class="pp-get">Al terminar obtienes: el tono y el idioma correctos para tu diseño</span><div class="pp-h">Marca</div><div id="ppMarca" class="pp-grid"></div><div class="pp-h">Producto</div><div id="ppProducto" class="pp-chips"></div><div class="pp-nota" id="ppAuto"></div><div class="pp-mas"><button type="button" id="ppVerC1">Ver o cambiar mercado, idioma y preparación</button></div>';
    var p2 = el('section'); p2.id = 'ppPaso2';
    p2.innerHTML = '<h1 class="pp-q">¿Cómo quieres que se vea?</h1><p class="pp-sub">Elige un tipo. Abajo aparecen atajos listos: un clic y el Taller rellena todo por ti.</p><span class="pp-get">Al terminar obtienes: estilo, detalle y composición ya configurados</span><div class="pp-h">1 · Tipo de diseño</div><div id="ppTipos" class="pp-grid"></div><div class="pp-h">2 · Atajos listos (un clic los aplica)</div><div id="ppPresets" class="pp-grid"></div><div id="ppAplicado" class="pp-ok pp-off" data-pp-fijo="1"></div><div class="pp-h">3 · Qué dibujar (opcional)</div><div id="ppMotivos" class="pp-chips"></div><div class="pp-h">Dónde aplicarlo</div><div id="ppAlcance" class="pp-chips"></div><div class="pp-ref" id="ppRef"></div>';
    var p3 = el('section'); p3.id = 'ppPaso3';
    p3.innerHTML = '<h1 class="pp-q">¿Cuál es tu idea?</h1><p class="pp-sub">Escribe lo que quieras decir. Si lo dejas vacío, el Taller propone ideas.</p><span class="pp-get">Al terminar obtienes: 3 propuestas (A, B y C) listas para copiar a tu IA de imagen</span>';
    var p3b = el('div', 'pp-mas'); p3b.innerHTML = '<button type="button" id="ppVerC3">Más opciones de la idea, público y región</button>';
    izq.insertBefore(p1, izq.firstChild); izq.insertBefore(p2, p1.nextSibling); izq.insertBefore(p3, p2.nextSibling);
    var pIdea = panelDe('concept'); if (pIdea) pIdea.parentNode.insertBefore(p3b, pIdea.nextSibling);
    p3b.id = 'ppMas3';

    var pie = el('div'); pie.id = 'ppPie';
    pie.innerHTML = '<div class="info" id="ppInfo"></div><div><button type="button" id="ppAtras">Atrás</button> <button type="button" id="ppSig"></button></div>';
    document.body.appendChild(pie);
    $('ppAtras').addEventListener('click', function () { if (tool) ir(1); else ir(Math.max(1, paso - 1)); });
    $('ppSig').addEventListener('click', siguiente);
    $('ppVerC1').addEventListener('click', function () { ver.c1 = !ver.c1; aplicar(); });
    $('ppVerC3').addEventListener('click', function () { ver.c3 = !ver.c3; aplicar(); });
    var t4 = el('div', 'pp-mas'); t4.id = 'ppMas4'; t4.innerHTML = '<button type="button" id="ppVerT4">Ver u ocultar la revisión técnica (calidad, árbitro, matriz, publicación)</button>';
    var der = document.querySelector('.right-col'); if (der) der.insertBefore(t4, der.firstChild);
    $('ppVerT4').addEventListener('click', function () { ver.t4 = !ver.t4; aplicar(); });

    // Herramientas y ajustes en la cabecera
    var h = el('div'); h.id = 'ppHerr'; h.className = 'pp-nota'; h.textContent = 'Estás en una herramienta aparte. Termina y pulsa «Volver a los 4 pasos».';
    barra.parentNode.insertBefore(h, barra.nextSibling);
    var der2 = document.querySelector('.topbar-right');
    if (der2) {
      var m = el('div', 'pp-menu'); var mb = el('button', null, 'Menú ▾'); mb.type = 'button';
      var l = el('div', 'pp-lista');
      function it(t, s, fn) { var b = el('button'); b.type = 'button'; b.appendChild(document.createTextNode(t)); if (s) b.appendChild(el('small', null, s)); b.addEventListener('click', function () { m.classList.remove('open'); fn(); }); l.appendChild(b); }
      it('Variación desde una imagen', 'Ya tengo un diseño y quiero otra versión', function () { abrirHerramienta('variacion'); });
      it('Pack de piezas sueltas', 'Separar un diseño en elementos', function () { abrirHerramienta('pack'); });
      it('Arte final', 'Una sola lámina grande y lista', function () { abrirHerramienta('final'); });
      it('Varios productos a la vez', 'Mismo diseño en camiseta, hoodie…', function () { abrirHerramienta('multi'); });
      it('Mezclas y banco personal', 'Guardar y reutilizar tus ideas', function () { abrirHerramienta('mezclas'); });
      it('Importar candidatos de banco', 'Pegar lo que te dio tu IA', function () { abrirHerramienta('banco'); });
      l.appendChild(document.createElement('hr'));
      it('Historial', 'Lo que generaste antes', function () { abrirHerramienta('multi'); setTimeout(function () { var w = $('mpHistorialWrap'); if (w) w.scrollIntoView(); }, 50); });
      it('Sincronizar y guardar', 'Tus datos en otros dispositivos', function () { var b = $('btnMemory'); if (b) b.click(); });
      it('Configurar IA', 'Tu clave y el modelo', function () { var b = $('btnAI'); if (b) b.click(); });
      l.appendChild(document.createElement('hr'));
      it('Validar set actual', '', function () { var b = $('btnBuild'); if (b) b.click(); });
      it('Limpiar fichas', '', function () { var b = $('btnNewSet'); if (b) b.click(); });
      it('Borrar memoria', 'Pide confirmación', function () { var b = $('btnReset'); if (b) b.click(); });
      m.appendChild(mb); m.appendChild(l); der2.appendChild(m);
      mb.addEventListener('click', function () { m.classList.toggle('open'); });
      document.addEventListener('click', function (e) { if (!m.contains(e.target)) m.classList.remove('open'); });
    }
  }

  function iniciar() {
    construir();
    // «Revisar con IA» de arriba: avisa a la vista y lleva al resultado si ya hay fichas
    var bRev = $('btnRevisarIA');
    if (bRev) bRev.addEventListener('click', function () {
      setTimeout(function () {
        var hay = $('cards') && $('cards').children.length;
        if (hay) { if (paso !== 4 || tool) ir(4); return; }
        var t = document.getElementById('ppToast');
        if (!t) { t = document.createElement('div'); t.id = 'ppToast'; document.body.appendChild(t); }
        t.textContent = 'Primero crea los 3 diseños (paso 3). Luego la IA los puede revisar.';
        t.className = 'on'; clearTimeout(t._h); t._h = setTimeout(function () { t.className = ''; }, 4000);
      }, 60);
    }, true);
    var b = $('brand'); marcaSel = b ? b.value : 'auto';
    var td = $('tipoDiseno'); tipoSel = td && td.value !== 'auto' ? td.value : 'objeto_escena';
    pintarPaso1(); pintarPaso2(); aplicar();
    document.body.classList.add('pp-listo');
    ['market', 'language', 'region'].forEach(function (i) { var e = $(i); if (e) e.addEventListener('change', pintarPaso1); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
