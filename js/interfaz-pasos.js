/* Taller paso a paso (taller-pasos.html).
   Orden: 1 Empezar · 2 Para quién · 3 Producto · 4 Idea · 5 Estilo · 6 Resultado.
   Solo cambia lo que se ve y en qué orden: cada tarjeta escribe en los mismos campos de siempre
   (mismos ids; los campos se mueven de sitio, no se copian), así el motor no se entera.
   Atajos y motivos salen de js/data-presets.js; marcas de js/perfiles-marca.js; productos del propio <select>. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var CLAVE = 'taller_pasos_ultimo';   /* sin prefijo POD2|: es de este navegador y no viaja a la nube */

  /* ---- Lógica pura (se prueba sin navegador) ---- */
  var PASOS = ['Empezar', 'Para quién', 'Producto', 'Idea', 'Estilo', 'Resultado'];
  var INICIOS = [
    { id: 'nada', titulo: 'Con nada todavía', sub: 'Eliges un motivo listo o el Taller propone.', modo: 'explore' },
    { id: 'idea', titulo: 'Con una idea o una frase', sub: 'La escribes y el Taller la desarrolla.', modo: 'new' },
    { id: 'chat', titulo: 'Con ideas de un chat de IA', sub: 'Pegas la respuesta y trabajas la serie pieza por pieza.', modo: 'new' },
    { id: 'imagen', titulo: 'Con una imagen', sub: 'Subes un diseño y sacas otras versiones.', modo: 'variation' }
  ];
  /* Con ideas de un chat, el producto y el estilo vienen en la respuesta: se saltan (se pueden abrir igual). */
  function secuencia(inicio) { return inicio === 'chat' ? [1, 2, 4, 6] : [1, 2, 3, 4, 5, 6]; }
  function vecino(inicio, paso, dir) {
    var s = secuencia(inicio), i;
    if (dir > 0) { for (i = 0; i < s.length; i++) if (s[i] > paso) return s[i]; return 6; }
    for (i = s.length - 1; i >= 0; i--) if (s[i] < paso) return s[i];
    return 1;
  }
  function modoDe(inicio, concepto) {
    if (inicio === 'imagen') return 'variation';
    return String(concepto || '').trim() ? 'new' : 'explore';
  }
  /* Qué falta para poder crear. En Gospel el motor no inventa temas bíblicos: sin concepto,
     las 3 fichas necesitan su motivo o salen como «propuesta pendiente». */
  function queFalta(d) {
    if (d.inicio === 'imagen') return '';
    var concepto = String(d.concepto || '').trim();
    if (d.inicio === 'chat' && !concepto) return 'Pega la respuesta del chat, pulsa «Leer ideas» y carga una.';
    if (/^gospel/.test(d.mercado || '') && !concepto && (d.motivos || []).filter(Boolean).length < 3) {
      return 'En las marcas de fe el Taller no inventa temas bíblicos: escribe tu idea o elige un motivo.';
    }
    return '';
  }
  function esLaico(marca, mercado) { return marca === 'TOBE_DEPT' || (marca === 'auto' && !/^gospel/.test(mercado || '')); }
  function enEspanol(mercado, idioma) {
    if (idioma === 'es') return true;
    if (idioma === 'en') return false;
    return !/_en$|^anglo$/.test(mercado || '');
  }
  /* Nivel de arte que propone cada marca: los mismos valores que NIVELES en js/interfaz-simple.js (una prueba lo vigila). */
  var CAMPOS_NIVEL = ['artistHand', 'richness', 'container', 'typoIntegration', 'vectorMode', 'paraphraseTone', 'capas'];
  var NIVELES = {
    auto: { artistHand: 'auto', richness: 'auto', container: 'auto', typoIntegration: 'auto', vectorMode: 'auto', paraphraseTone: 'auto', capas: 'auto' },
    ilustrador: { artistHand: 'auto', richness: 'media', container: 'libre', typoIntegration: 'mixta', vectorMode: '3', paraphraseTone: 'presente_libre', capas: 'media' },
    tatuador: { artistHand: 'auto', richness: 'densa', container: 'libre', typoIntegration: 'mixta', vectorMode: '3', paraphraseTone: 'presente_libre', capas: 'completa' }
  };
  window.TallerPasos = { PASOS: PASOS, INICIOS: INICIOS, NIVELES: NIVELES, CAMPOS_NIVEL: CAMPOS_NIVEL, secuencia: secuencia, vecino: vecino, modoDe: modoDe, queFalta: queFalta, esLaico: esLaico, enEspanol: enEspanol };

  /* ---- Dónde va cada campo (por id; se mueve su .field completo) ---- */
  var LUGAR = {
    ppReales: ['brand', 'product', 'motivoAprobado', 'workflowMode'],               /* workflowMode lo pone el paso 1 */
    ppAutoCampos: ['market', 'region'],
    ppMas2: ['audienceSet', 'audienceMulti', 'subniche', 'dominio', 'dominioHelp', 'language'],
    ppTienda: ['stampSize'],
    ppMas3: ['stampSide', 'printMethod', 'capApplication', 'displateGenre'],
    ppIdea: ['concept'],                                                            /* primero la idea: de ella salen las propuestas */
    ppTextos: ['message'],
    ppMas4: ['backText', 'backPos', 'backFinish', 'support', 'microtextos', 'serie', 'coleccion', 'motivoVisualA', 'motivoVisualB', 'motivoVisualC'],
    ppChat: ['puenteIdeas'],
    ppImagen: ['varPanel'],
    ppMas5: ['direccionArteAvanzada', 'aestheticPreference', 'creativeTerritory', 'visualIdentity'],
    ppTiendaFicha: ['marketplace'],                                                 /* junto a la ficha de publicación */
    ppDecide: ['decisionMode']                                                      /* junto a las fichas, que es donde sirve */
  };
  var ENTEROS = { puenteIdeas: 1, varPanel: 1, direccionArteAvanzada: 1, dominioHelp: 1 };
  var NOMBRE = {
    market: 'Mercado', language: 'Idioma', region: 'Región', subniche: 'Tema', audienceSet: 'Público', audienceMulti: 'Explorar 3 públicos',
    dominio: 'Familia del tema', marketplace: 'Tienda donde lo vendes', printMethod: 'Preparación de impresión', concept: 'Tu idea', message: 'Frase en el arte',
    support: 'Frase de apoyo', microtextos: 'Textos pequeños (separados por |)', motivoVisualA: 'Qué dibujar en el diseño A', motivoVisualB: 'Qué dibujar en el diseño B', motivoVisualC: 'Qué dibujar en el diseño C',
    aestheticPreference: 'Preferencia estética', workflowMode: 'Modo de trabajo (lo pone el paso 1)'
  };
  var PANEL_HERR = { pack: 'packPanel', final: 'finalPanel', multi: 'mpPanel', mezclas: 'mixPanel', banco: null };
  var TITULO_HERR = { pack: 'Piezas sueltas', final: 'Arte final', multi: 'Varios productos e historial', mezclas: 'Mezclas y banco personal', banco: 'Importar candidatos de banco' };
  var TIPOS = [
    ['objeto_escena', 'Objeto o escena', 'Un dibujo protagonista, como un tatuaje o cartel'],
    ['tipografia_capas', 'Letras protagonistas', 'El texto es el dibujo, con capas'],
    ['minimalista_capas', 'Limpio con símbolo', 'Poco, pero con impacto'],
    ['tipografia_minimalista', 'Solo una frase', 'Tipografía limpia y fuerte']
  ];
  var MARCAS = [
    ['BERESHITH_CO', 'BERESHITH CO.', 'Fe, directa y fuerte. Gospel en español.'],
    ['CrossLampCo', 'Cross & Lamp Co.', 'Fe, provocadora. Gospel en inglés.'],
    ['TOBE_DEPT', 'TO BE Dept.', 'Para todos, sin doctrina. Global en inglés.'],
    ['auto', 'No sé cuál', 'El Taller decide según el país y el idioma.']
  ];
  var FAMILIA_PROD = [
    ['Ropa', /CAMISETA|HOODIE|GORRA|ILUSTRACION/], ['Accesorios', /MUG|MOCHILA|TOTE|FUNDA/], ['Láminas y stickers', /.*/]
  ];
  var PROD_CORTO = { 'CAMISETA SOFT': 'Camiseta soft', 'CAMISETA APPAREL': 'Camiseta apparel', 'HOODIE': 'Hoodie', 'GORRA': 'Gorra', 'MUG': 'Mug', 'MOCHILA': 'Mochila', 'TOTE BAG': 'Tote bag', 'FUNDA MÓVIL': 'Funda móvil', 'ILUSTRACION PREMIUM APPAREL': 'Ilustración premium', 'DISPLATE': 'Displate', 'STICKER INDIVIDUAL TROQUELADO': 'Sticker troquelado', 'STICKER SHEET': 'Hoja de stickers' };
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

  var paso = 1, tool = null, inicio = 'nada', elegido = null, creando = false, restaurando = false;
  var tipoSel = null, presetSel = null, motivoSel = null, alcance = 'ABC', conceptoAuto = '';
  var sugSel = null, sugIdea = '', sugVuelta = 0, ideasIA = { idea: '', lista: [] }, verListos = false, ideasMsg = '', sugVistas = { idea: '', lista: [] }, bibliaPidiendo = false, bibliaFallo = false;   /* propuestas según la idea */

  /* ---- Ayudas ---- */
  function val(id) { var e = $(id); return e ? e.value : ''; }
  function cambiar(id, v) {
    var e = $(id); if (!e || e.value === v) return;
    if (e.tagName === 'SELECT' && !Array.prototype.some.call(e.options, function (o) { return o.value === v; })) return;
    e.value = v;
    e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function textoOpcion(id) { var s = $(id); return s && s.selectedOptions && s.selectedOptions[0] ? s.selectedOptions[0].textContent.split(' — ')[0].trim() : ''; }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function off(e, v) { if (e) e.classList.toggle('pp-off', !!v); }
  function boton(cls, txt, fn) { var b = el('button', cls, txt); b.type = 'button'; b.addEventListener('click', fn); return b; }
  function opcion(titulo, sub, sel, fn) {
    var b = boton('pp-opt' + (sel ? ' sel' : ''), null, fn); b.setAttribute('aria-pressed', sel ? 'true' : 'false');
    b.appendChild(el('b', null, titulo)); if (sub) b.appendChild(el('span', null, sub));
    return b;
  }
  function chip(txt, sel, fn) { var b = boton('pp-chip' + (sel ? ' sel' : ''), txt, fn); b.setAttribute('aria-pressed', sel ? 'true' : 'false'); return b; }
  function caja(id) { var e = $(id); return !e ? null : (ENTEROS[id] ? e : (e.closest('.field') || e.parentElement)); }
  function aviso(txt) {
    var t = $('ppToast');
    if (!t) { t = el('div'); t.id = 'ppToast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = txt; t.className = 'on'; clearTimeout(t._h); t._h = setTimeout(function () { t.className = ''; }, 5000);
  }
  function hayResultado() { return !!val('out').trim() && !!(window.V && window.V.A); }
  function marcaTxt() { var m = MARCAS.filter(function (x) { return x[0] === val('brand'); })[0]; return m && m[0] !== 'auto' ? m[1] : 'La decide el Taller'; }
  function ideaPropia() { var c = val('concept').trim(); return c && c === conceptoAuto ? '' : c; }   /* lo que escribió la persona, no lo que llenó un motivo */
  function motivos() { return ['A', 'B', 'C'].map(function (k) { return val('motivoVisual' + k) === 'personalizar' ? val('motivoVisualCustom' + k).trim() : ''; }); }
  function falta() { return queFalta({ inicio: inicio, mercado: val('market'), concepto: val('concept'), motivos: motivos() }); }

  /* ---- Recordar lo elegido en este navegador ---- */
  var RECORDAR = ['brand', 'market', 'language', 'region', 'subniche', 'audienceSet', 'product', 'marketplace'];
  function guardar() {
    if (restaurando) return;
    var o = { inicio: inicio }; RECORDAR.forEach(function (i) { o[i] = val(i); });
    try { window.localStorage.setItem(CLAVE, JSON.stringify(o)); } catch (e) { /* lleno o bloqueado: no rompe */ }
  }
  function restaurar() {
    var o = null; try { o = JSON.parse(window.localStorage.getItem(CLAVE) || 'null'); } catch (e) { o = null; }
    if (!o || typeof o !== 'object') return;
    restaurando = true;
    if (INICIOS.some(function (x) { return x.id === o.inicio; })) inicio = o.inicio;
    if (o.brand && o.brand !== val('brand')) { cambiar('brand', o.brand); aplicarMarca(); }
    /* mismo orden en que dependen: cada uno puede cambiar las opciones del siguiente */
    RECORDAR.slice(1).forEach(function (i) { if (o[i]) cambiar(i, o[i]); });
    restaurando = false;
  }

  /* ---- La marca propone mercado y nivel (misma regla que el Taller completo) ---- */
  function defectoMarca() { return typeof window.getBrandDefaults === 'function' ? window.getBrandDefaults(val('brand')) : null; }
  function aplicarNivelMarca() {
    var d = defectoMarca(), n = NIVELES[(d && d.nivel) || 'auto'] || NIVELES.auto;
    CAMPOS_NIVEL.forEach(function (c) { cambiar(c, n[c]); });
  }
  function aplicarMarca() {
    var d = defectoMarca();
    if (d && d.mercado) cambiar('market', d.mercado);
    if (d) cambiar('language', 'auto');
    sinPreset(); tipoSel = null; cambiar('tipoDiseno', 'auto');
    aplicarNivelMarca();
    if (sugSel) soltarSugerencia();   /* salía de los bancos de otro mercado */
    if (motivoSel) { if (listaMotivos().some(function (m) { return m.id === motivoSel; })) ponerMotivo(motivoSel); else quitarMotivo(); }
  }
  function elegirMarca(id) { cambiar('brand', id); aplicarMarca(); guardar(); pintar(); }

  /* ---- Motivos ---- */
  function listaMotivos() { return window.motivosParaMarca ? window.motivosParaMarca(esLaico(val('brand'), val('market')) ? 'TOBE_DEPT' : 'BERESHITH_CO') : []; }
  function quitarMotivo() {
    motivoSel = null; sugSel = null;
    if (conceptoAuto && val('concept').trim() === conceptoAuto) cambiar('concept', '');
    conceptoAuto = '';
    ['A', 'B', 'C'].forEach(function (k) { cambiar('motivoVisualCustom' + k, ''); cambiar('motivoVisual' + k, 'auto'); });
    if (!presetSel) aplicarNivelMarca();
  }
  function ponerMotivo(id) {
    var m = listaMotivos().filter(function (x) { return x.id === id; })[0]; if (!m || !window.aplicarMotivoAprobado) return;
    ['A', 'B', 'C'].forEach(function (k) { cambiar('motivoVisualCustom' + k, ''); cambiar('motivoVisual' + k, 'auto'); });
    motivoSel = id; sugSel = null; window.aplicarMotivoAprobado(id, alcance, document);
    /* el motivo va en el idioma del diseño, no en el de la marca */
    var t = enEspanol(val('market'), val('language')) ? m.es : m.en;
    (alcance === 'ABC' ? ['A', 'B', 'C'] : ['A']).forEach(function (k) { var i = $('motivoVisualCustom' + k); if (i) i.value = t; });
    /* sin idea escrita, el motivo ES la idea: si no, el motor pone de concepto otra cosa (o «pendiente» en Gospel) y contradice el dibujo */
    if (alcance === 'ABC' && !ideaPropia()) { conceptoAuto = t; cambiar('concept', t); }
    else if (alcance !== 'ABC' && conceptoAuto && !ideaPropia()) { conceptoAuto = ''; cambiar('concept', ''); }
  }
  /* al recargar o reutilizar del historial, los campos ya traen el motivo: se reconoce por su texto */
  function reconocerMotivo() {
    var t = motivos(); if (!t[0]) { motivoSel = null; sugSel = null; return; }
    var m = (window.MOTIVOS_APROBADOS || []).filter(function (x) { return x.es === t[0] || x.en === t[0]; })[0];
    motivoSel = m ? m.id : null; if (!m) { if (sugSel !== t[0]) { sugSel = t[0]; sugIdea = ideaPropia(); } alcance = t[1] === t[0] && t[2] === t[0] ? 'ABC' : 'A'; return; }
    alcance = t[1] === t[0] && t[2] === t[0] ? 'ABC' : 'A';
    if (val('concept').trim() === t[0]) conceptoAuto = t[0];
  }

  /* ---- Propuestas según la idea (js/ideas-dibujo.js): no toca la idea escrita, solo dice qué se ve ---- */
  function soltarSugerencia() { sugSel = null; ['A', 'B', 'C'].forEach(function (k) { cambiar('motivoVisualCustom' + k, ''); cambiar('motivoVisual' + k, 'auto'); }); }
  function ponerSugerencia(t) {
    if (motivoSel) quitarMotivo();
    soltarSugerencia();
    (alcance === 'ABC' ? ['A', 'B', 'C'] : ['A']).forEach(function (k) { cambiar('motivoVisual' + k, 'personalizar'); cambiar('motivoVisualCustom' + k, t); });
    sugSel = t; sugIdea = ideaPropia();
  }
  function reponerDibujo() { if (motivoSel) ponerMotivo(motivoSel); else if (sugSel) ponerSugerencia(sugSel); }
  function propuestas(idea) {
    var I = window.IdeasDibujo; if (!I || !idea) return [];
    var ia = ideasIA.idea === idea ? ideasIA.lista : [], es = enEspanol(val('market'), val('language'));
    var pag = I.proponer({ idea: idea, mercado: val('market'), espanol: es, max: 6, vuelta: sugVuelta }), bancos = pag.map(function (x) { return x.texto; });
    if (sugVistas.idea !== idea) sugVistas = { idea: idea, lista: [] };
    var out = (ia.length ? ia.concat(ideasIA.pide ? [] : bancos.filter(function (x) { return ia.indexOf(x) === -1; })).slice(0, 10) : bancos.slice());
    out.forEach(function (x) { if (sugVistas.lista.indexOf(x) === -1) sugVistas.lista.push(x); });
    if (sugSel && out.indexOf(sugSel) === -1) out.unshift(sugSel);
    out.citas = Object.assign({}, ideasIA.idea === idea ? ideasIA.citas : {}); out.origenes = {}; pag.forEach(function (x) { out.origenes[x.texto] = x.origen; if (x.cita) out.citas[x.texto] = x.cita; });
    if (sugSel && !out.citas[sugSel] && window.Biblia) out.citas[sugSel] = window.Biblia.citaAnotada(sugSel);
    out.paginas = pag.paginas || 1; out.ultima = (pag.pagina || 0) === out.paginas - 1; out.total = pag.total || 0;
    return out;
  }
  /* La Biblia se baja una vez, la primera que hace falta; mientras, la página sigue usable. */
  function estadoBiblia() { return { concepto: ideaPropia(), mercado: val('market'), idioma: enEspanol(val('market'), val('language')) ? 'es' : 'en', literal: val('paraphraseTone') === 'literal_corto' }; }
  function traerBiblia() {
    var B = window.Biblia; if (!B || bibliaFallo || !B.necesita(estadoBiblia()).length) return false;
    if (!bibliaPidiendo) { bibliaPidiendo = true; B.preparar(estadoBiblia()).then(function (ok) { bibliaPidiendo = false; bibliaFallo = !ok; if (paso === 4 && !tool) pintarPaso4(); }); }
    return true;
  }
  function mensajeIdeas(sug, idea) {
    var B = window.Biblia, fe = /^gospel/.test(val('market')) && B && B.listo(enEspanol(val('market'), val('language')) ? 'es' : 'en');
    if (!fe) return bibliaFallo && /^gospel/.test(val('market')) ? 'No pude cargar la Biblia. Revisa tu conexión y recarga la página.' : (sug.length ? 'Salen de tu idea y de tus bancos. Elige una o deja «Que salga de mi idea».' : 'Tus bancos no tienen nada parecido. Sigue con tu idea o pide ideas a la IA.');
    var ref = B.referencia(idea);
    if (!sug.length) return ref ? B.etiqueta(ref, enEspanol(val('market'), val('language')) ? 'es' : 'en') + ' casi no nombra cosas para dibujar. «Proponer con IA» lee el pasaje y saca ideas de su texto.' : 'No encontré versículos con esas palabras. Prueba con una cita, como «Habacuc 3», o con otra palabra.';
    if (sug.some(function (t) { return !sug.citas[t]; })) return 'Debajo de cada una dice de dónde sale: el versículo o tus bancos.';
    if (sug.some(function (t) { return sug.origenes[t] === 'propio'; })) return 'Tu idea dentro de escenas de la Biblia; debajo va el versículo.';
    return ref ? 'Salen del propio pasaje; debajo va el versículo.' : 'Salen de versículos que hablan de eso; debajo va la cita.';
  }
  function pedirIdeasIA(idea, btn) {
    var I = window.IdeasDibujo, m = val('market');
    if (!I.hayClave()) { ideasMsg = 'Para esto hace falta una clave de IA. Pégala en el panel que se abrió y vuelve a pulsar.'; pintarPaso4(); if (window.openAIPanel) window.openAIPanel(); return; }
    btn.disabled = true; $('ppIdeasMsg').textContent = 'Pidiendo ideas…';
    I.pedirIA({ idea: idea, mercado: m, espanol: enEspanol(m, val('language')), vistas: sugVistas.idea === idea ? sugVistas.lista : [] }).then(function (r) {
      if (ideaPropia() !== idea) return;   /* la idea cambió mientras tanto */
      if (!r.ok) { ideasMsg = r.error === 'sin-clave' ? 'Falta la clave de IA. ' + (window.PorteroIA ? window.PorteroIA.texto() : '') : 'La IA no respondió bien. ' + r.error; pintarPaso4(); return; }
      ideasIA = { idea: idea, lista: r.ideas, citas: r.citas || {}, pide: true };
      var fuera = r.fuera ? ' Descarté ' + r.fuera + (r.fuera === 1 ? ' que se salía' : ' que se salían') + ' del texto bíblico.' : '';
      ideasMsg = I.guardarIA(m, r.ideas, r.citas).ok ? r.ideas.length + ' ideas de ' + r.via + '. Guardadas en tu banco «' + I.BANCO_IA + '».' : r.ideas.length + ' ideas de ' + r.via + '.';
      ideasMsg += fuera; pintarPaso4();
    });
  }

  /* ---- Pintar cada paso ---- */
  function pintarPaso1() {
    var c = $('ppInicio'); c.textContent = '';
    INICIOS.forEach(function (x) { c.appendChild(opcion(x.titulo, x.sub, inicio === x.id, function () { empezarCon(x.id); ir(2); })); });
  }
  function empezarCon(id) {
    if ((id === 'imagen' || id === 'chat') && motivoSel) quitarMotivo();   /* ahí la idea sale de la imagen o de la respuesta */
    inicio = id; cambiar('workflowMode', modoDe(id, val('concept'))); guardar(); }
  function pintarPaso2() {
    var c = $('ppMarca'); c.textContent = '';
    MARCAS.forEach(function (m) { c.appendChild(opcion(m[1], m[2], val('brand') === m[0], function () { elegirMarca(m[0]); })); });
    /* La marca ya trae su mercado: solo se pregunta a quien no eligió marca. Si no, queda en «más opciones». */
    var sinMarca = val('brand') === 'auto', donde = $(sinMarca ? 'ppAutoCampos' : 'ppMas2');
    ['region', 'market'].forEach(function (i) { var c1 = caja(i); if (c1 && c1.parentElement !== donde) donde.insertBefore(c1, donde.firstChild); });
    $('ppAutoTit').textContent = 'Mercado'; off($('ppAutoTit'), !sinMarca);
    var au = $('audienceSet'); au = au && au.querySelector('option[value="Auto"]'); if (au) au.textContent = 'Uno distinto en cada diseño';
    /* región y tema solo se muestran cuando hay algo que elegir */
    ['region', 'subniche'].forEach(function (i) { var s = $(i); off(caja(i), !s || Array.prototype.filter.call(s.options, function (o) { return o.value !== 'auto'; }).length < 2); });
    /* «Explorar 3 públicos» solo aporta si fijaste uno; la familia del tema, solo si no escribiste tu idea */
    off(caja('audienceMulti'), val('audienceSet') === 'Auto');
    ['dominio', 'dominioHelp'].forEach(function (i) { var c2 = caja(i); if (c2) off(c2, !!val('concept').trim()); });
  }
  /* La tienda ya no se pregunta: solo Displate cambia el arte y sale del producto elegido. */
  function tiendaSegunProducto(pr) {
    var t = val('marketplace');
    if (pr === 'DISPLATE' && t !== 'displate') cambiar('marketplace', 'displate');
    else if (pr !== 'DISPLATE' && t === 'displate') cambiar('marketplace', 'generic');
  }
  function pintarPaso3() {
    var p = $('ppProducto'), s = $('product'); p.textContent = ''; if (!s) return;
    var vistos = {};
    FAMILIA_PROD.forEach(function (f) {
      var fila = el('div', 'pp-fila'), ch = el('div', 'pp-chips'); fila.appendChild(el('span', 'pp-et', f[0]));
      Array.prototype.forEach.call(s.options, function (o) {
        var n = o.textContent.split(' — ')[0].trim(); if (vistos[o.value] || !f[1].test(n.toUpperCase())) return;
        vistos[o.value] = 1;
        ch.appendChild(chip(PROD_CORTO[n] || n, s.value === o.value, function () { cambiar('product', o.value); tiendaSegunProducto(o.value); if (presetSel && !presetsDe(tipoSel).some(function (x) { return x.id === presetSel; })) decideTaller(); guardar(); pintar(); }));
      });
      if (ch.children.length) { fila.appendChild(ch); p.appendChild(fila); }
    });
  }
  function pintarPaso4() {
    var chat = inicio === 'chat', img = inicio === 'imagen', gospel = /^gospel/.test(val('market'));
    $('ppTit4').textContent = chat ? 'Pega las ideas y elige una pieza' : (img ? '¿Qué conservas y qué cambias?' : '¿Qué se ve y qué dice?');
    $('ppSub4').textContent = chat ? 'El producto y el estilo vienen en cada idea.' : (img ? 'Cuando pegues el prompt en tu IA de imagen, adjunta también esta imagen.' :
      (gospel ? 'En las marcas de fe el Taller no inventa temas bíblicos: escribe tu idea o elige un motivo.' : 'Todo es opcional: si lo dejas vacío, el Taller propone.'));
    off($('ppChat'), !chat); off($('ppImagen'), !img); off($('ppMotivosCaja'), chat || img);
    var pu = $('puenteIdeas'); if (pu && chat) pu.open = true;
    var vp = $('varPanel'); if (vp && img) { vp.open = true; vp.style.display = ''; }
    reconocerMotivo();
    var lista = listaMotivos(), concepto = ideaPropia(), ms = $('ppMotivos'); ms.textContent = '';
    var sug = chat || img ? [] : propuestas(concepto), acc = $('ppIdeasAcc'), otras = $('ppOtras'), ls = $('ppListos'), listosAbiertos = verListos || !!motivoSel; acc.textContent = ''; otras.textContent = ''; ls.textContent = '';
    if (!gospel || concepto) ms.appendChild(chip(concepto ? 'Que salga de mi idea' : 'Que el Taller decida', !motivoSel && !sugSel, function () { quitarMotivo(); pintar(); }));
    var buscando = !chat && !img && !!concepto && traerBiblia();
    sug.forEach(function (t) { var ch = chip(t.charAt(0).toUpperCase() + t.slice(1), sugSel === t, function () {
      var ci = (sug.citas || {})[t]; if (ci) { window.Biblia.anotar(t, ci); if (ideasIA.lista.indexOf(t) === -1) window.IdeasDibujo.guardarIA(val('market'), [t], (function (o) { o[t] = ci; return o; })({}), window.IdeasDibujo.BANCO_BIBLIA); }   /* la elegida queda en tu banco con su versículo */
      ponerSugerencia(t); if (ideasIA.lista.indexOf(t) !== -1 && window.addPersonalObjects) window.addPersonalObjects(val('market'), null, [t]);   /* elegirla es aprobarla: entra al banco que usa el motor */
      pintar(); }); if ((sug.citas || {})[t]) { ch.classList.add('con-cita'); ch.appendChild(el('span', 'pp-cita', sug.citas[t])); }
      else if (gospel && !buscando) { ch.classList.add('con-cita'); ch.appendChild(el('span', 'pp-cita pp-otro', ideasIA.idea === concepto && ideasIA.lista.indexOf(t) !== -1 ? 'Idea de la IA' : sug.origenes[t] === 'aprobado' ? 'Motivo aprobado' : 'De tus bancos')); } ms.appendChild(ch); });
    $('ppIdeasMsg').textContent = !concepto ? '' : (ideasMsg || (buscando ? 'Buscando en la Biblia…' : mensajeIdeas(sug, concepto)));
    off(acc, !concepto || chat || img); off(ls, !concepto || !listosAbiertos);
    if (concepto && !chat && !img) {
      var conIA = ideasIA.idea === concepto && ideasIA.lista.length > 0;
      if (conIA) acc.appendChild(boton('', 'Ver las del Taller', function () { ideasIA = { idea: '', lista: [] }; ideasMsg = ''; pintarPaso4(); }));
      else if (sug.paginas > 1) otras.appendChild(boton('pp-chip', sug.ultima ? '↺ Volver a las primeras' : '↻ Otras ideas', function () { sugVuelta++; ideasMsg = ''; pintarPaso4(); }));
      if (!conIA && !buscando && sug.length && sug.ultima && sug.paginas > 1 && !ideasMsg) $('ppIdeasMsg').textContent = 'Ya no tengo más para esta idea. Con «Proponer con IA» salen nuevas.';
      if (window.IdeasDibujo) { var bIA = boton(conIA ? 'pp-chip' : '', conIA ? '↻ Otras ideas con IA' : 'Proponer con IA', function () { pedirIdeasIA(concepto, bIA); }); (conIA ? otras : acc).appendChild(bIA); }
      if (lista.length) acc.appendChild(boton('', listosAbiertos ? 'Ocultar motivos listos' : 'Ver los ' + lista.length + ' motivos listos', function () { verListos = !listosAbiertos; if (listosAbiertos && motivoSel) quitarMotivo(); pintar(); }));
    }
    $('ppCredito').hidden = !Object.keys(sug.citas || {}).some(function (t) { return sug.citas[t]; });
    var destino = concepto ? ls : ms;
    lista.forEach(function (m) { destino.appendChild(chip(MOTIVO_CORTO[m.id] || m.es, motivoSel === m.id, function () { ponerMotivo(m.id); pintar(); })); });
    /* sin idea escrita, en Gospel los 3 diseños necesitan el motivo */
    var soloTres = gospel && !concepto;
    if (soloTres && alcance !== 'ABC') { alcance = 'ABC'; if (motivoSel) ponerMotivo(motivoSel); }
    var al = $('ppAlcance'); al.textContent = '';
    off($('ppAlcanceCaja'), !(motivoSel || sugSel) || soloTres);
    [['ABC', 'En los 3 diseños'], ['A', 'Solo en el A']].forEach(function (a) { al.appendChild(chip(a[1], alcance === a[0], function () { alcance = a[0]; reponerDibujo(); pintar(); })); });
  }
  function presetsDe(tipo) { return (window.PRESETS_TALLER || []).filter(function (p) { return p.tipo === tipo && (p.id !== 'lamina_displate' || val('product') === 'DISPLATE') && (!p.patron || /^(MOCHILA|TOTE BAG|FUNDA MÓVIL)$/.test(val('product'))) && (p.id !== 'versiculo_literal' || /^gospel/.test(val('market'))); }); }
  /* Sin preset elegido, el motor no debe seguir usando el anterior. */
  function sinPreset() {
    if (val('presetTaller')) { aplicarNivelMarca(); cambiar('microTextMode', 'auto'); }   /* lo que puso el preset se va con él */
    presetSel = null; if ($('presetTaller')) $('presetTaller').value = '';
  }
  function decideTaller() { tipoSel = null; sinPreset(); cambiar('tipoDiseno', 'auto'); aplicarNivelMarca(); if (motivoSel) ponerMotivo(motivoSel); }
  function pintarPaso5() {
    var td = val('tipoDiseno'); if ((td || 'auto') !== (tipoSel || 'auto')) { tipoSel = td === 'auto' ? null : td; presetSel = null; }   /* p. ej. al reutilizar del historial */
    if (!presetSel && tipoSel && val('presetTaller') && presetsDe(tipoSel).some(function (p) { return p.id === val('presetTaller'); })) presetSel = val('presetTaller');   /* reutilizado del historial */
    var t = $('ppTipos'); t.textContent = '';
    t.appendChild(opcion('Que el Taller decida', 'Según tu marca. Un estilo distinto en cada diseño.', !tipoSel, function () { decideTaller(); pintar(); }));
    TIPOS.forEach(function (x) { t.appendChild(opcion(x[1], x[2], tipoSel === x[0], function () { tipoSel = x[0]; sinPreset(); cambiar('tipoDiseno', x[0]); pintar(); })); });
    var pr = $('ppPresets'), desc = window.DESCRIPCION_PRESETS || {}, lista = tipoSel ? presetsDe(tipoSel) : []; pr.textContent = '';
    off($('ppPresetsCaja'), !lista.length);
    lista.forEach(function (p) {
      pr.appendChild(opcion(p.nombre, desc[p.id] || '', presetSel === p.id, function () {
        var marca = val('brand'), modo = val('decisionMode');
        presetSel = p.id; if (window.aplicarPreset) window.aplicarPreset(p.id, document);
        if (val('brand') !== marca) cambiar('brand', marca);
        cambiar('workflowMode', modoDe(inicio, val('concept')));   /* el atajo no cambia con qué empezaste */
        if (p.id === 'lamina_displate') cambiar('decisionMode', modo);
        if (motivoSel) ponerMotivo(motivoSel);
        pintar();
      }));
    });
  }
  function cortar(t, n) { t = String(t || '').trim(); return t.length > n ? t.slice(0, n - 1).trim() + '…' : t; }
  function pintarPaso6() {
    var ok = hayResultado(), V = window.V || {};
    $('ppTit6').textContent = ok ? 'Tus 3 diseños están listos' : 'Todavía no hay diseños';
    $('ppSub6').textContent = ok ? 'Copia el prompt, pégalo en tu IA de imagen y vuelve aquí con el que más te guste.' : 'Completa los pasos y pulsa «Crear los 3 diseños».';
    off($('ppAcc6'), !ok); off($('ppSigue'), !ok);
    var c = $('ppCartas'); c.textContent = ''; off(c, !ok); if (!ok) return;
    ['A', 'B', 'C'].forEach(function (k) {
      var f = V[k]; if (!f) return;
      var trat = String(f.tratamiento || '').split(':')[0].trim(); trat = trat.charAt(0) + trat.slice(1).toLowerCase();
      var pub = typeof window.getAudienceLabel === 'function' ? window.getAudienceLabel(f.audiencia) : (typeof getAudienceLabel === 'function' ? getAudienceLabel(f.audiencia) : '');
      c.appendChild(opcion(k + ' · ' + (f.estilo || ''), [trat, pub].filter(Boolean).join(' · '), elegido === k, function () {
        elegido = elegido === k ? null : k;
        if (elegido) { cambiar('finalFicha', k); cambiar('packMotivo', k); }
        pintarPaso6();
      }));
    });
    $('ppTitSigue').textContent = elegido ? 'Sigue con el diseño ' + elegido : '¿Ya elegiste uno? Tócalo arriba y sigue con ese';
    var s = $('ppSigueOps'); s.textContent = '';
    [['Arte final', 'El elegido, en una sola lámina grande.', function () { abrirHerramienta('final'); }],
     ['Otros productos', 'El mismo diseño en gorra, mug, displate…', function () { abrirHerramienta('multi'); }],
     ['Piezas sueltas', 'Cada elemento por separado, para packs.', function () { abrirHerramienta('pack'); }],
     ['Ficha de publicación', 'Título, etiquetas y descripción para la tienda.', function () { verFicha = true; aplicar(); var p = $('panelFicha'); if (p) p.scrollIntoView({ block: 'start' }); }]
    ].concat($('puenteLista') && $('puenteLista').children.length ? [['Siguiente pieza de la serie', 'Vuelve a tu lista de ideas.', function () { inicio = 'chat'; guardar(); ir(4); }]] : [])
     .concat([['Empezar otro', 'Conserva la marca y el producto.', empezarOtro]])
     .forEach(function (x) { s.appendChild(opcion(x[0], x[1], false, x[2])); });
  }

  function ideaTxt() {
    if (inicio === 'imagen') return 'Sale de tu imagen';
    var c = ideaPropia(); if (c) return cortar(c, 60);
    if (motivoSel) return MOTIVO_CORTO[motivoSel] || 'Motivo elegido';
    if (sugSel) return cortar(sugSel, 60);
    if (motivos().some(Boolean)) return cortar(motivos().filter(Boolean)[0], 60);
    return falta() ? 'Falta elegirla' : 'La propone el Taller';
  }
  function estiloTxt() {
    if (inicio === 'chat') return 'Viene en la idea';
    var p = (window.PRESETS_TALLER || []).filter(function (x) { return x.id === presetSel; })[0]; if (p) return p.nombre;
    var t = TIPOS.filter(function (x) { return x[0] === tipoSel; })[0]; return t ? t[1] : 'Lo decide el Taller';
  }
  function pintarLado() {
    var l = $('ppLadoLista'); l.textContent = '';
    var prod = textoOpcion('product');
    [['Empiezas', INICIOS.filter(function (x) { return x.id === inicio; })[0].titulo, 1], ['Marca', marcaTxt(), 2], ['Mercado', textoOpcion('market'), 2],
     ['Producto', PROD_CORTO[prod] || prod, 3], ['Idea', ideaTxt(), 4], ['Estilo', estiloTxt(), 5]].forEach(function (r) {
      var b = boton('pp-fil', null, function () { ir(r[2]); }); b.appendChild(el('span', null, r[0])); b.appendChild(el('b', null, r[1])); l.appendChild(b);
    });
  }
  function pintar() {
    pintarPaso1(); pintarPaso2(); pintarPaso3(); pintarPaso4(); pintarPaso5(); pintarPaso6(); pintarLado(); pintarPie();
  }

  /* ---- Mostrar / ocultar según el paso ---- */
  var ver = {}, verFicha = false, verTec = false, verFichas = false;
  function aplicar() {
    document.body.setAttribute('data-paso', tool ? 'tool' : paso);
    var izq = document.querySelector('.left-col'), der = document.querySelector('.right-col');
    off($('ppWrap'), !!tool || paso === 6); off(izq, !tool && paso === 6);
    for (var i = 1; i <= 5; i++) { off($('ppPaso' + i), !!tool || paso !== i); var m = $('ppMas' + i); if (m) off(m, !ver[i]); }
    off($('ppLado'), paso === 1);
    var herr = tool ? $(PANEL_HERR[tool]) : null, banco = $('bankJsonInput') ? $('bankJsonInput').closest('.panel') : null;
    Array.prototype.forEach.call(izq.children, function (p) { if (p.id === 'ppWrap') return; off(p, !tool || (p !== herr && !(tool === 'banco' && p === banco))); });
    if (herr) { herr.style.display = ''; if (herr.tagName === 'DETAILS') herr.open = true; }
    off($('ppHerr'), !tool); if (tool) $('ppHerr').textContent = TITULO_HERR[tool] + '. Cuando termines, pulsa «Volver a los pasos».';
    if (der) {
      off(der, !!tool || paso !== 6);
      Array.prototype.forEach.call(der.children, function (p) {
        if (p.id === 'ppPaso6') return;
        if (p.id === 'status' || p.id === 'colorAudit') { off(p, !hayResultado()); return; }
        var t = (p.querySelector('.panel-title') || {}).textContent || '', r = hayResultado();
        if (/Prompt final/.test(t)) off(p, !r);
        else if (/Fichas 01A/.test(t)) off(p, !r || !verFichas);
        else if (p.id === 'panelFicha') off(p, !r || !(verFicha || verTec));
        else off(p, !r || !verTec);
      });
    }
    var sec = secuencia(inicio);
    document.querySelectorAll('#ppBarra button').forEach(function (b) {
      var n = +b.dataset.p; b.classList.toggle('on', !tool && n === paso); b.classList.toggle('done', !tool && n < paso);
      b.classList.toggle('salta', sec.indexOf(n) === -1); b.title = sec.indexOf(n) === -1 ? 'Viene en la idea que pegaste. Puedes abrirlo si quieres cambiarlo.' : '';
      if (!tool && n === paso) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    pintarPie();
  }
  function pintarPie() {
    var a = $('ppAtras'), y = $('ppYa'), s = $('ppSig'), f = falta(), sig = vecino(inicio, paso, 1);
    off(a, !tool && paso === 1); a.textContent = 'Atrás'; off(a, !!tool || paso === 1);
    var ultimo = sig === 6 && paso < 6;
    off(y, !!tool || paso < 3 || paso > 4 || ultimo || !!f); 
    $('ppInfo').textContent = tool ? TITULO_HERR[tool] : 'Paso ' + paso + ' de 6 · ' + PASOS[paso - 1];
    s.disabled = creando;
    s.textContent = tool ? 'Volver a los pasos' : (creando ? 'Creando…' : (paso === 6 ? (hayResultado() ? 'Copiar el prompt' : 'Volver a la idea') : (ultimo ? 'Crear los 3 diseños' : 'Siguiente: ' + PASOS[sig - 1].toLowerCase())));
  }
  function ir(n) { var t = $('ppToast'); if (t) t.className = ''; tool = null; paso = n; if (n !== 6) { verFicha = false; } pintar(); aplicar(); window.scrollTo(0, 0); }

  /* ---- Acciones ---- */
  function generar() {
    var f = falta();
    if (f) { if (paso !== 4) ir(4); aviso(f); return; }
    cambiar('workflowMode', modoDe(inicio, val('concept')));
    creando = true; pintarPie();
    /* el prompt lleva el texto del pasaje: si aún se está bajando, espera unos segundos y sigue con o sin él */
    if (window.Biblia && window.Biblia.necesita(estadoBiblia()).length && !bibliaFallo) window.Biblia.preparar(estadoBiblia()).then(crear, crear); else crear();
  }
  function crear() {
    /* deja que se vea «Creando…» antes del cálculo */
    setTimeout(function () {
      var o = $('out'), antes = val('out'); if (o) o.value = '';
      var b = $('btnDirector'); if (b) b.click();
      creando = false; elegido = null; verFichas = false; verTec = false;
      if (!hayResultado()) { if (o && antes) o.value = antes; pintarPie(); aviso('No se pudieron crear. ' + cortar(($('status') || {}).textContent, 160)); return; }
      ir(6);
    }, 40);
  }
  function copiar() {
    var b = $('btnCopy'); if (!b) return; b.click();
    aviso('Prompt copiado. Pégalo en tu IA de imagen' + (inicio === 'imagen' ? ' y adjunta tu imagen.' : '.'));
  }
  function empezarOtro() {
    ['concept', 'message', 'backText', 'support', 'microtextos'].forEach(function (i) { cambiar(i, ''); });
    quitarMotivo(); decideTaller(); elegido = null; alcance = 'ABC';
    ir(1);
  }
  function siguiente() {
    if (tool) return volver();
    if (paso === 6) return hayResultado() ? copiar() : ir(4);
    var s = vecino(inicio, paso, 1);
    if (paso === 4) { var f = falta(); if (f) { aviso(f); return; } }
    if (s === 6) return generar();
    ir(s);
  }
  function abrirHerramienta(k) {
    tool = k;
    if (k === 'pack' || k === 'final') cambiar('workflowMode', k);
    aplicar(); window.scrollTo(0, 0);
  }
  /* al salir de una herramienta se devuelve el modo con el que se empezó: si no, el siguiente diseño salía como «arte final» o «pack» */
  function volver() { cambiar('workflowMode', modoDe(inicio, val('concept'))); ir(paso); }
  function abrirHistorial() { var h = $('histBoton'); if (h) return h.click(); abrirHerramienta('multi'); var w = $('mpHistorialWrap'); if (w) w.scrollIntoView(); }

  /* ---- Construcción ---- */
  function seccion(n, html) { var s = el('section', 'pp-paso'); s.id = 'ppPaso' + n; s.innerHTML = html; return s; }
  function mas(n, texto) {
    var d = $('ppMas' + n); if (!d) return;
    var w = el('div', 'pp-mas'), b = boton(null, texto, function () { ver[n] = !ver[n]; b.setAttribute('aria-expanded', ver[n] ? 'true' : 'false'); aplicar(); });
    b.setAttribute('aria-expanded', 'false'); w.appendChild(b); d.parentNode.insertBefore(w, d);
  }
  function construir() {
    var izq = document.querySelector('.left-col'), der = document.querySelector('.right-col'); if (!izq || !der) return false;
    var pCtx = $('brand').closest('.panel'), pIdea = $('concept').closest('.panel');
    var barra = el('div'); barra.id = 'ppBarra'; barra.setAttribute('role', 'group'); barra.setAttribute('aria-label', 'Pasos');
    PASOS.forEach(function (t, i) { var b = boton(null, null, function () { ir(i + 1); }); b.dataset.p = i + 1; b.setAttribute('aria-label', 'Paso ' + (i + 1) + ': ' + t); b.appendChild(el('i', null, String(i + 1))); b.appendChild(el('span', null, t)); barra.appendChild(b); });
    var rejilla = document.querySelector('.main-grid'); rejilla.parentNode.insertBefore(barra, rejilla);
    var h = el('div', 'pp-nota'); h.id = 'ppHerr'; rejilla.parentNode.insertBefore(h, rejilla);

    var wrap = el('div'), col = el('div'), lado = el('aside'); wrap.id = 'ppWrap'; col.id = 'ppCol'; lado.id = 'ppLado'; lado.setAttribute('aria-label', 'Tu diseño hasta ahora');
    lado.innerHTML = '<h2>Tu diseño hasta ahora</h2><div id="ppLadoLista"></div>';
    col.appendChild(seccion(1, '<h1 class="pp-q">¿Con qué empiezas?</h1><p class="pp-sub">Según lo que elijas, el Taller te muestra solo los pasos que necesitas.</p><div id="ppInicio" class="pp-grid pp-dos"></div><h2 class="pp-h">¿Ya tienes un diseño aprobado?</h2><div id="ppAprobado" class="pp-chips"></div>'));
    col.appendChild(seccion(2, '<h1 class="pp-q">¿Para quién es?</h1><p class="pp-sub">Elige la marca. El mercado y el idioma se llenan solos.</p><h2 class="pp-h">Marca</h2><div id="ppMarca" class="pp-grid pp-dos"></div><div id="ppAvisoMarca"></div><h2 class="pp-h" id="ppAutoTit"></h2><div id="ppAutoCampos" class="pp-campos"></div><div id="ppMas2" class="pp-campos"></div>'));
    col.appendChild(seccion(3, '<h1 class="pp-q">¿En qué producto?</h1><p class="pp-sub">El Taller adapta el tamaño, las tintas y la composición.</p><h2 class="pp-h">Producto</h2><div id="ppProducto"></div><div id="ppTienda" class="pp-campos pp-sep"></div><div id="ppMas3" class="pp-campos"></div>'));
    col.appendChild(seccion(4, '<h1 class="pp-q" id="ppTit4"></h1><p class="pp-sub" id="ppSub4"></p><div id="ppChat"></div><div id="ppImagen"></div><div id="ppIdea" class="pp-campos"></div><div id="ppMotivosCaja"><div class="pp-cab"><h2 class="pp-h">Qué dibujar</h2><span id="ppOtras"></span></div><div id="ppMotivos" class="pp-chips"></div><p id="ppIdeasMsg" class="hint" role="status"></p><div id="ppIdeasAcc" class="pp-mas"></div><div id="ppListos" class="pp-chips"></div><p id="ppCredito" class="hint" hidden>Texto bíblico: <a href="https://ebible.org/details.php?id=spavbl" target="_blank" rel="noopener">Versión Biblia Libre</a> (<a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es" target="_blank" rel="noopener">CC BY-SA 4.0</a>) y World English Bible.</p><div id="ppAlcanceCaja"><h2 class="pp-h">Dónde usarlo</h2><div id="ppAlcance" class="pp-chips"></div></div></div><div id="ppTextos" class="pp-campos pp-sep"></div><div id="ppMas4" class="pp-campos"></div>'));
    col.appendChild(seccion(5, '<h1 class="pp-q">¿Cómo quieres que se vea?</h1><p class="pp-sub">Si no tocas nada, decide el Taller.</p><div id="ppTipos" class="pp-grid"></div><div id="ppPresetsCaja"><h2 class="pp-h">Atajos listos para este tipo</h2><div id="ppPresets" class="pp-grid"></div></div><div id="ppMas5" class="pp-campos"></div>'));
    var reales = el('div', 'pp-off'); reales.id = 'ppReales'; col.appendChild(reales);
    wrap.appendChild(col); wrap.appendChild(lado); izq.insertBefore(wrap, izq.firstChild);

    /* Campos que solo sirven al final: van con su panel */
    var pf = $('panelFicha'); if (pf) { var tf = el('div', 'pp-campos'); tf.id = 'ppTiendaFicha'; pf.insertBefore(tf, (pf.querySelector('.panel-title') || pf.firstChild).nextSibling); }
    var fichas = Array.prototype.filter.call(document.querySelectorAll('.right-col .panel'), function (x) { return /Fichas 01A/.test((x.querySelector('.panel-title') || {}).textContent || ''); })[0];
    if (fichas) { var de = el('div', 'pp-campos'); de.id = 'ppDecide'; fichas.appendChild(de); }
    var bw = $('brandWarn');
    Object.keys(LUGAR).forEach(function (l) { LUGAR[l].forEach(function (id) { var c = caja(id); if (c && $(l)) $(l).appendChild(c); }); });
    if (bw) $('ppAvisoMarca').appendChild(bw);
    /* lo que queda en esos dos paneles son títulos y textos: todos sus campos ya tienen paso (se guardan ocultos, no se borran) */
    if (pCtx) reales.appendChild(pCtx); if (pIdea && pIdea !== pCtx) reales.appendChild(pIdea);
    Object.keys(NOMBRE).forEach(function (id) { var c = caja(id), l = c && c.querySelector('label'); if (l) l.textContent = NOMBRE[id]; });
    var g = $('marketplace') && $('marketplace').querySelector('option[value="generic"]'); if (g) g.textContent = 'Cualquier tienda';
    var con = $('concept'); if (con) con.placeholder = 'Ej: el templo no es un mercado'; var men = $('message'); if (men) men.placeholder = 'Vacía: la propone la IA de imagen';
    [['btnUseBankPhrase', 'Usar una frase guardada'], ['btnUseBankConcept', 'Usar un concepto guardado'], ['btnSugerirCopy', 'Proponer frase con IA']].forEach(function (x) { var b = $(x[0]); if (b) b.textContent = x[1]; });
    mas(2, 'Más opciones de público y tema'); mas(3, 'Impresión y detalles del producto'); mas(4, 'Letras detrás, frase de apoyo, textos pequeños, serie y dibujo por diseño'); mas(5, 'Ajustes finos de estilo');
    [['Hacer el arte final', function () { abrirHerramienta('final'); }], ['Llevarlo a otros productos', function () { abrirHerramienta('multi'); }], ['Separarlo en piezas', function () { abrirHerramienta('pack'); }], ['Repetir uno del historial', abrirHistorial]]
      .forEach(function (x) { $('ppAprobado').appendChild(chip(x[0], false, x[1])); });

    var p6 = seccion(6, '<h1 class="pp-q" id="ppTit6"></h1><p class="pp-sub" id="ppSub6"></p><div id="ppAcc6" class="pp-chips"></div><div id="ppCartas" class="pp-grid"></div><div id="ppSigue"><h2 class="pp-q2" id="ppTitSigue"></h2><div id="ppSigueOps" class="pp-grid"></div></div>');
    der.insertBefore(p6, der.firstChild);
    var acc = $('ppAcc6'), bf, bt;
    acc.appendChild(boton('pp-go', 'Copiar el prompt', copiar));
    acc.appendChild(boton('pp-sec', 'Revisar con IA', function () { var b = $('btnRevisarIA'); if (b) b.click(); }));
    acc.appendChild(boton('pp-sec', 'Crear otros 3', generar));
    acc.appendChild(bf = boton('pp-sec', 'Ajustar las fichas', function () { verFichas = !verFichas; bf.setAttribute('aria-expanded', String(verFichas)); aplicar(); if (verFichas) { var c = $('cards'); if (c) c.closest('.panel').scrollIntoView({ block: 'start' }); } }));
    acc.appendChild(bt = boton('pp-sec', 'Revisión técnica', function () { verTec = !verTec; bt.setAttribute('aria-expanded', String(verTec)); aplicar(); }));

    var pie = el('div'); pie.id = 'ppPie';
    pie.innerHTML = '<div class="info" id="ppInfo"></div><div class="pp-bot"></div>'; document.body.appendChild(pie);
    var bot = pie.lastChild, x;
    x = boton(null, 'Atrás', function () { ir(vecino(inicio, paso, -1)); }); x.id = 'ppAtras'; bot.appendChild(x);
    x = boton(null, 'Crear ya', generar); x.id = 'ppYa'; x.title = 'Crea los 3 diseños con lo que llevas; el resto lo decide el Taller.'; bot.appendChild(x);
    x = boton('go', '', siguiente); x.id = 'ppSig'; bot.appendChild(x);
    construirMenu();
    return true;
  }
  function construirMenu() {
    var der = document.querySelector('.topbar-right'); if (!der) return;
    var m = el('div', 'pp-menu'), l = el('div', 'pp-lista'), mb = boton(null, 'Menú ▾', function () { m.classList.toggle('open'); });
    var cuerpo = el('div', 'pp-grupos'), actual = null; l.appendChild(cuerpo);
    /* grupos con título: una lista larga y pareja obligaba a leerla entera */
    function grupo(t) { actual = el('div', 'pp-grupo'); actual.appendChild(el('h3', null, t)); cuerpo.appendChild(actual); }
    function it(t, s, fn) { var b = boton(null, t, function () { m.classList.remove('open'); fn(); }); if (s) b.appendChild(el('small', null, s)); actual.appendChild(b); return b; }
    function pulsar(id) { return function () { var b = $(id); if (b) b.click(); }; }
    grupo('Con un diseño que ya tienes');
    it('Variación desde una imagen', 'Ya tengo un diseño y quiero otra versión', function () { empezarCon('imagen'); ir(4); });
    it('Arte final', 'Una sola lámina grande y lista', function () { abrirHerramienta('final'); });
    it('Varios productos a la vez', 'Mismo diseño en camiseta, hoodie…', function () { abrirHerramienta('multi'); });
    it('Pack de piezas sueltas', 'Separar un diseño en elementos', function () { abrirHerramienta('pack'); });
    grupo('Tus ideas guardadas');
    it('Mezclas y banco personal', 'Guardar y reutilizar tus ideas', function () { abrirHerramienta('mezclas'); });
    it('Importar candidatos de banco', 'Pegar lo que te dio tu IA', function () { abrirHerramienta('banco'); });
    grupo('Historial y copias');
    it('Historial', 'Lo que generaste antes', abrirHistorial);
    it('Lotes guardados', 'Varios productos que guardaste', function () { abrirHerramienta('multi'); setTimeout(function () { var w = $('mpHistorialWrap'); if (w) w.scrollIntoView(); }, 50); });
    it('Sincronizar y guardar', 'Tus datos en otros dispositivos', pulsar('btnMemory'));
    grupo('Los 3 diseños actuales');
    it('Validar set actual', 'Revisa que cumplan lo que elegiste', pulsar('btnBuild'));
    it('Limpiar fichas', 'Quitarlos para empezar otros', pulsar('btnNewSet'));
    grupo('Ajustes');
    it('Configurar IA', 'Tu clave y el modelo', pulsar('btnAI'));
    it('Borrar memoria', 'Pide confirmación', pulsar('btnReset')).className = 'pp-peligro';
    /* en celular la fila de páginas no cabe arriba: va aquí */
    var pg = el('div', 'pp-paginas'); pg.appendChild(el('h3', null, 'Otras páginas'));
    document.querySelectorAll('.topbar-nav a').forEach(function (a) { var c = el('a', null, a.getAttribute('href') === 'index.html' ? 'Taller completo' : a.textContent.trim()); c.href = a.getAttribute('href'); pg.appendChild(c); });
    l.appendChild(pg);
    m.appendChild(mb); m.appendChild(l); der.appendChild(m);
    document.addEventListener('click', function (e) { if (!m.contains(e.target)) m.classList.remove('open'); });
  }

  function iniciar() {
    if (!construir()) { document.body.classList.add('pp-listo'); return; }
    var bRev = $('btnRevisarIA');
    if (bRev) bRev.addEventListener('click', function () { if (!hayResultado()) aviso('Primero crea los 3 diseños. Luego la IA los puede revisar.'); else if (paso !== 6 || tool) ir(6); }, true);
    restaurar();
    /* la idea sí se guarda pero el motivo no: si la idea guardada era un motivo, se vuelve a poner */
    var guardada = val('concept').trim(), era = guardada && !motivos().some(Boolean) && listaMotivos().filter(function (m) { return m.es === guardada || m.en === guardada; })[0];
    if (era) { conceptoAuto = guardada; ponerMotivo(era.id); }
    cambiar('workflowMode', modoDe(inicio, val('concept')));
    var td = val('tipoDiseno'); tipoSel = td && td !== 'auto' ? td : null;
    RECORDAR.concat(['concept', 'message']).forEach(function (i) {
      var e = $(i); if (!e) return;
      e.addEventListener('change', function (ev) { if (restaurando) return; guardar();
        /* al salir del campo de texto no se redibuja el paso 4: el clic que lo cerró se perdía porque el botón se rehacía debajo */
        if (ev && ev.isTrusted && (i === 'concept' || i === 'message')) { pintarPaso2(); pintarLado(); pintarPie(); return; }
        if ((i === 'market' || i === 'language') && motivoSel) { if (listaMotivos().some(function (m) { return m.id === motivoSel; })) ponerMotivo(motivoSel); else quitarMotivo(); } if (!creando) pintar(); });
    });
    var wm = $('workflowMode'); if (wm) wm.addEventListener('change', function () {
      if (wm.value === 'variation' && inicio !== 'imagen') inicio = 'imagen'; else if ((wm.value === 'explore' || wm.value === 'new') && inicio === 'imagen') inicio = wm.value === 'new' ? 'idea' : 'nada'; else return;
      guardar(); if (!tool) { pintar(); aplicar(); }
    });
    var c = $('concept'), espera = null; if (c) c.addEventListener('input', function () {
      pintarLado(); pintarPie(); clearTimeout(espera);
      espera = setTimeout(function () { sugVuelta = 0; ideasMsg = ''; if (sugSel && ideaPropia() !== sugIdea) soltarSugerencia(); if (paso === 4) pintarPaso4(); pintarLado(); }, 350);
    });
    var pl = $('puenteLista'); if (pl) pl.addEventListener('click', function (e) {
      if (!e.target.closest('[data-puente-idea],[data-puente-gen]')) return;
      motivoSel = null; sugSel = null; pintar();
      if (e.target.closest('[data-puente-gen]') && hayResultado()) { elegido = null; aviso('Listas. Copia el prompt aquí mismo o mira el paso 6, Resultado.'); }
    });
    /* reutilizar del historial llena los campos: se lleva a la idea para que se vea qué se cargó */
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('#histPanel button'); if (!b || !/^(Reutilizar|↺)/.test(b.textContent.trim())) return;
      setTimeout(function () { if (inicio === 'chat') inicio = 'idea'; guardar(); ir(4); aviso('Cargué ese diseño del historial. Cámbialo o pulsa «Crear ya».'); }, 400);
    });
    pintar(); aplicar();
    document.body.classList.add('pp-listo');
  }
  if (typeof document === 'undefined' || !document.addEventListener) return;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
