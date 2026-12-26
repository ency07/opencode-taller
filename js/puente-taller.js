(function () {
  'use strict';

  /* ============================================================
     PUENTE TALLER — Constructor de Prompt ⇄ chat de IA ⇄ Taller POD
     Una sola definición del vocabulario del Taller (mercados, productos,
     audiencias, dominios, estilos) para que:
       1) el Constructor le pida al chat de IA un bloque JSON con valores EXACTOS
          del Taller (bloquePrompt), y
       2) el Taller lea la respuesta pegada (parse + validar) y rellene sus campos.
     Las listas salen de los mismos data-*.js que usa el Taller: no hay copias.
     Nada se ejecuta ni se envía a ningún servidor: todo ocurre en la página.
     ============================================================ */

  var FORMATO = 'taller-pod-ideas';
  var VERSION = 1;
  var MAX_IDEAS = 12;

  /* Tratamientos de producción (no son estilos de arte). Deben coincidir con
     _styleCandidatesForContext() del motor; hay una prueba que lo vigila. */
  var ESTILOS_PRODUCCION = [
    'Indexed Palette / Paleta indizada', 'Vector Flat / Plano vectorial',
    'Spot Color Simulated / Tintas planas simuladas', 'Halftone Controlled / Tramado controlado',
    'Knockout / Reserva blanca', 'Choke/Spread Trapping', 'Distress Production / Desgaste de producción',
    'White Ink Optimized / Tinta blanca optimizada', 'CMYK Safe Gamut / Gamut CMYK seguro',
    'Metallic Foil Ready / Listo para foil', 'Glitter Zone / Zona glitter', 'Glow Zone / Zona fosforescente'
  ];

  /* Ajustes de dirección de arte que el JSON puede traer (mismos valores que los selectores del Taller).
     Hay una prueba que vigila que coincidan con index.html. */
  var AJUSTES = {
    artistHand: { label: 'Mano del artista', valores: ['auto', 'rotar', 'grabador', 'ilustrador_libro', 'tatuador', 'cartelista', 'pintor', 'tinta', 'linoleo', 'historietista', 'muralista', 'lowbrow'] },
    richness: { label: 'Riqueza de detalle', valores: ['auto', 'rotar', 'sobria', 'media', 'densa'] },
    container: { label: 'Contenedor', valores: ['auto', 'rotar', 'libre', 'circulo', 'escudo', 'rectangulo', 'arco'] },
    typoIntegration: { label: 'Integración de tipografía', valores: ['auto', 'rotar', 'dibujo', 'bloque', 'mixta'] },
    vectorMode: { label: 'Modo vectorizable (tintas)', valores: ['auto', '2', '3', '4', '5'] },
    paraphraseTone: { label: 'Tono de paráfrasis', valores: ['auto', 'presente_libre', 'literal_corto', 'declaracion', 'pregunta'] },
    capas: { label: 'Composición y texto en capas', valores: ['auto', 'completa', 'media', 'minima', 'ninguna'] },
    tonoPublico: { label: 'Tono del público (laico)', valores: ['auto', 'conservador'] },
    backText: { label: 'Letras grandes detrás (texto)', valores: [], libre: 40, soloPersona: true },
    backPos: { label: 'Letras detrás: dónde van', valores: ['auto', 'arriba', 'fondo', 'arco', 'partidas'] },
    backFinish: { label: 'Letras detrás: cómo se ven', valores: ['auto', 'contorno', 'relleno', 'material', 'rotas', 'volumen'] },
    stampSize: { label: 'Tamaño del estampado', valores: ['estandar', 'pecho', 'grande', 'toda'], soloPersona: true }
  };

  function g(name) { return (typeof window !== 'undefined') ? window[name] : undefined; }
  function norm(s) {
    return String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  }
  function limpio(s, max) {
    var t = String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();
    return t.length > max ? t.slice(0, max).trim() : t;
  }

  /* ---------- Vocabulario ---------- */
  function mercados() {
    var order = g('POD_MARKET_ORDER') || [];
    var M = g('POD_MARKETS') || {};
    return order.filter(function (id) { return M[id]; }).map(function (id) { return { id: id, label: M[id].label || id }; });
  }

  function productos() {
    return Object.keys(g('PRODUCT_BIAS') || {});
  }

  function estilos() {
    return (g('ESTILOS_LIST') || []).filter(function (s) { return ESTILOS_PRODUCCION.indexOf(s) === -1; });
  }

  function regionPorDefecto(mercadoId) {
    var R = g('POD_MARKET_REGIONS') || {};
    var r = R[mercadoId];
    return (r && r[0] && r[0].id) || 'global';
  }

  function audiencias(mercadoId) {
    var fn = g('getAudiencesForMarketRegion');
    var lab = g('getAudienceLabel');
    if (typeof fn !== 'function') return [];
    var ids = [];
    try { ids = fn(mercadoId, regionPorDefecto(mercadoId)) || []; } catch (e) { ids = []; }
    return ids.map(function (id) { return { id: id, label: typeof lab === 'function' ? lab(id) : id }; });
  }

  function dominios(mercadoId) {
    var fn = g('getListaDominios');
    if (typeof fn !== 'function') return [];
    var lista = [];
    try { lista = fn(mercadoId, regionPorDefecto(mercadoId)) || []; } catch (e) { lista = []; }
    return lista.filter(function (d) { return d && d.id && d.id !== 'auto'; }).map(function (d) { return { id: d.id, label: d.label || d.id }; });
  }

  /* Territorios creativos compatibles con el mercado (el motor ignora los que no lo son). */
  function territorios(mercadoId) {
    var T;
    try { T = (typeof POD_CREATIVE_TERRITORIES !== 'undefined') ? POD_CREATIVE_TERRITORIES : null; } catch (e) { T = null; }
    if (!T) return [];
    return Object.keys(T).filter(function (id) {
      var m = T[id] && T[id].compatibleMarkets;
      return !Array.isArray(m) || !m.length || m.indexOf(mercadoId) !== -1;
    }).map(function (id) { return { id: id, label: T[id].label || id }; });
  }

  function esteticas() {
    var A = g('AESTHETIC_PREFERENCE_PROFILES') || {};
    return Object.keys(A).map(function (id) { return { id: id, label: (A[id] && A[id].label) || id }; });
  }

  /* Subnichos: los mercados Gospel tienen uno solo (no aporta variedad), así que se omiten. */
  function subnichos(mercadoId) {
    var ids = g('getSubnicheIdsForMarket'), lab = g('getSubnicheLabel');
    if (typeof ids !== 'function') return [];
    var lista = [];
    try { lista = ids(mercadoId) || []; } catch (e) { lista = []; }
    if (lista.length < 3) return [];
    return lista.map(function (id) { return { id: id, label: typeof lab === 'function' ? lab(id) : id }; });
  }

  function vocabulario(mercadoId) {
    return { mercados: mercados(), productos: productos(), estilos: estilos(), audiencias: audiencias(mercadoId), dominios: dominios(mercadoId),
      territorios: territorios(mercadoId), esteticas: esteticas(), subnichos: subnichos(mercadoId) };
  }

  /* Variedad de una serie: cuántos territorios/estéticas distintos y cuántas ideas son «streetwear». */
  function variedad(ideas) {
    var av = [], n = ideas.length;
    if (n < 2) return av;
    var cuenta = function (campo) { var c = {}; ideas.forEach(function (i) { if (i[campo]) c[i[campo]] = (c[i[campo]] || 0) + 1; }); return c; };
    var T = cuenta('territorio'), E = cuenta('estetica');
    var repT = Object.keys(T).filter(function (k) { return T[k] > 1; });
    if (repT.length) av.push('Variedad: se repite el territorio ' + repT.join(', ') + '. Conviene un territorio distinto por idea.');
    var calle = ideas.filter(function (i) { return i.territorio === 'URBAN_STREETWEAR' || i.estetica === 'urbano_streetwear'; }).length;
    if (calle > 1) av.push('Variedad: ' + calle + ' ideas van por streetwear; lo recomendado es 1 como máximo por serie.');
    var A = cuenta('audiencia'), conAud = ideas.filter(function (i) { return i.audiencia; }).length;
    if (conAud === n && Object.keys(A).length === 1) av.push('Variedad: todas las ideas usan la misma audiencia (' + Object.keys(A)[0] + ').');
    var repE = Object.keys(E).filter(function (k) { return E[k] > 2; });
    if (repE.length) av.push('Variedad: la estética ' + repE.join(', ') + ' se repite en más de 2 ideas.');
    return av;
  }

  /* ---------- Constructor: bloque que se agrega al prompt del chat ---------- */
  var MARKETPLACES = ['generic', 'etsy', 'amazon', 'redbubble', 'teepublic', 'displate'];


  /* ---------- Bancos como ejemplos (solo inspiración; los bancos reales del Taller) ---------- */
  var MERCADOS_COSTENOS = ['colombia', 'diaspora_col'];

  /* Familias de banco REALES para un producto/mercado: géneros de lámina en Displate, familias costeñas en Colombia. */
  function familiasBanco(producto, mercado) {
    if (String(producto) === 'DISPLATE' && g('DISPLATE_BANCO')) {
      var gen = g('DISPLATE_GENEROS') || [];
      return gen.filter(function (x) { return (g('DISPLATE_BANCO')[x.id] || []).length; }).map(function (x) { return { id: x.id, label: x.label }; });
    }
    if (MERCADOS_COSTENOS.indexOf(String(mercado)) !== -1 && g('BANCO_COSTENO_FAMILIAS')) {
      var f = g('BANCO_COSTENO_FAMILIAS');
      return Object.keys(f).map(function (k) { return { id: k, label: f[k] }; });
    }
    return [];
  }

  /* Devuelve [{ familia, items:[texto] }] con porFamilia ejemplos de cada familia. */
  function ejemplosBanco(o) {
    o = o || {};
    var porFamilia = o.porFamilia || 2;
    var seed = String(o.serie || '') + '|' + String(o.mercado || '');
    var out = [];
    familiasBanco(o.producto, o.mercado).forEach(function (f) {
      var items = [];
      if (String(o.producto) === 'DISPLATE' && typeof g('getDisplateMotivos') === 'function') items = g('getDisplateMotivos')(f.id, porFamilia, seed + f.id, 'es');
      else if (typeof g('getCostenoMotivos') === 'function') items = g('getCostenoMotivos')(f.id, porFamilia, seed + f.id).map(function (x) { return x.es + ' — ' + x.dibujable; });
      if (items.length) out.push({ familia: f.label, items: items });
    });
    return out;
  }

  function bloqueEjemplos(lista) {
    if (!Array.isArray(lista) || !lista.length) return '';
    return '\nEJEMPLOS DEL BANCO DEL TALLER (solo para que veas el TIPO DE ESCENA y el nivel de detalle que funciona; NO los copies literal, NO los repitas y NO sustituyen el concepto que decidas tú; cada motivo final sigue siendo una obra trabajada, nunca un icono):\n' +
      lista.map(function (x) { return '  ' + x.familia + ':\n' + x.items.map(function (t) { return '    - ' + t; }).join('\n'); }).join('\n') + '\n';
  }

  function bloquePrompt(opts) {
    var o = opts || {};
    var mercado = o.mercado || 'gospel_es';
    var producto = o.producto || 'CAMISETA SOFT';
    var n = o.numIdeas || 5;
    var serie = limpio(o.serie || '', 60);
    var v = vocabulario(mercado);
    var lista = function (arr, f) { return arr.length ? arr.map(f).join('\n') : '  (sin lista: deja el campo vacío "")'; };
    var mp = MARKETPLACES.indexOf(String(o.marketplace || '').toLowerCase()) !== -1 ? String(o.marketplace).toLowerCase() : '';
    var fj = o.fijos || {};
    var fijoDe = function (campo, lista) { var x = String(fj[campo] || '').trim(); return lista.some(function (i) { return i.id === x; }) ? x : ''; };
    var fTer = fijoDe('territorio', v.territorios), fEst = fijoDe('estetica', v.esteticas), fSub = fijoDe('subnicho', v.subnichos),
        fDom = fijoDe('dominio', v.dominios), fAud = fijoDe('audiencia', v.audiencias);
    var conSub = v.subnichos.length > 0;
    var fe = /^gospel/.test(mercado), chica = /^(GORRA|FUNDA)/.test(producto);
    var ejemplo = {
      format: FORMATO, schemaVersion: VERSION, mercado: mercado, producto: producto, marketplace: mp || undefined, serie: serie || '<nombre corto de la serie>',
      ideas: [{
        concepto: '<la idea central en una frase>', mensaje: '<texto que se imprime en la prenda>', apoyo: chica ? '' : '<solo si aporta, o "">', microtextos: [],
        dominio: '<id de la lista o "">', audiencia: '<id de la lista o "">', estilo: '<nombre de la lista o "">',
        territorio: '<id de la lista o "">', estetica: '<id de la lista o "">',
        motivos: { A: '<forma visual 1>', B: '<forma visual 2>', C: '<forma visual 3>' }, notas: ''
      }]
    };
    if (fe) ejemplo.ideas[0] = Object.assign({ pasaje: '<libro capítulo:versículo, p. ej. ' + (mercado === 'gospel_en' ? 'Psalm 23:4' : 'Salmo 23:4') + '>' }, ejemplo.ideas[0]);
    if (conSub) ejemplo.ideas[0].subnicho = '<id de la lista o "">';
    ejemplo.ideas[0].ajustes = { artistHand: '<valor de la lista>', capas: '<valor>', richness: '<valor>', container: '<valor>', typoIntegration: '<valor>', vectorMode: '<valor>', paraphraseTone: '<valor>' };
    var ejemplosTxt = bloqueEjemplos(o.ejemplos === false ? '' : (o.ejemplos || ejemplosBanco({ producto: producto, mercado: mercado, serie: serie })));
    var aj = o.ajustes || {};
    /* En pocos centímetros «sobria», «minima» y «ninguna» apagan el diseño: no se le ofrecen al chat, salvo que la persona los fije. */
    var FLOJOS = { capas: ['minima', 'ninguna'], richness: ['sobria'] };
    var valoresDe = function (k) { var fijo = aj[k] && String(aj[k]) !== 'auto'; return AJUSTES[k].valores.filter(function (x) { return !chica || fijo || (FLOJOS[k] || []).indexOf(x) === -1; }); };
    var ajFijos = Object.keys(AJUSTES).filter(function (k) { if (AJUSTES[k].libre) return !!limpio(aj[k], AJUSTES[k].libre); return aj[k] && AJUSTES[k].valores.indexOf(String(aj[k])) !== -1 && String(aj[k]) !== 'auto'; });
    return '================================================================\n' +
      'BLOQUE TÉCNICO PARA EL TALLER POD (OBLIGATORIO)\n' +
      '================================================================\n\n' +
      'Después de las ideas y antes de tu pregunta final, escribe UN SOLO bloque de código ```json con esta estructura. ' +
      'La persona lo pega en el Taller POD, que lo lee automáticamente. Todo valor fuera de las listas se ignora.\n\n' +
      '```json\n' + JSON.stringify(ejemplo, null, 2) + '\n```\n\n' +
      'LÍMITES (REGLA MÁS IMPORTANTE DEL BLOQUE):\n' +
      '- Cada campo con lista (dominio, audiencia, estilo, territorio, estetica, subnicho y TODOS los de "ajustes") es CERRADO: solo puedes escribir un id o valor que aparezca TAL CUAL en su lista de abajo. Está prohibido inventar, traducir, abreviar, combinar o proponer valores nuevos, aunque te parezcan mejores.\n' +
      '- Si ninguna opción encaja, escribe "" (o "auto" en los ajustes). Nunca pongas una opción "parecida" que no esté en la lista.\n' +
      '- Sí tienes libertad creativa solo en: concepto, mensaje, apoyo, microtextos, motivos A/B/C y notas.\n' +
      '- El Taller descarta todo valor fuera de las listas y avisa a la persona, así que un valor inventado solo rompe el flujo.\n' +
      '- Antes de responder, revisa tu bloque campo por campo contra las listas y corrige cualquier valor que no esté.\n\n' +
      'REGLAS DEL BLOQUE:\n' +
      '- "ideas": exactamente ' + n + ' elementos, cada uno un concepto distinto de la serie.\n' +
      '- "mercado": "' + mercado + '" y "producto": "' + producto + '"' + (mp ? ' y "marketplace": "' + mp + '"' : '') + ' (déjalos así).\n' +
      '- "concepto": la IDEA que se traduce a imagen (forma, símbolo, composición). NO es texto del arte.\n' +
      '- "audiencia": elige según el concepto de cada idea y alterna perfiles distintos a lo largo de la serie cuando tenga sentido; usa "" si ninguno encaja o no quieres fijarla: el Taller en Auto reparte una audiencia distinta a cada una de las 3 fichas de esa idea (nunca infantil por su cuenta).\n' +
      '- "mensaje": lo ÚNICO que se imprime en el diseño, en el idioma del mercado. Vacío ("") si el diseño no lleva texto.\n' +
      '- "apoyo": frase secundaria de 3 a 5 palabras, OPCIONAL: solo si dice algo que el mensaje no dice; si dudas, "". Nada de cintas ni lemas de relleno.\n' +
      '- "microtextos": [] por defecto. Como mucho 0 a 2 remates de 3 a 5 palabras' + (fe ? ' o la cita corta del pasaje' : '') + ', legibles al tamaño mínimo de impresión; sin cifras, fechas, URLs ni datos inventados.\n' +
      (chica ? '- En ' + producto + ' "apoyo" va "" y "microtextos" va []: el mensaje va solo, de 1 a 4 palabras.\n' : '') +
      '- "motivos" A/B/C: tres versiones DIBUJABLES del mismo protagonista del concepto; cada una = UN protagonista concreto y completo + de ' + (chica ? '0 a 1' : '1 a 3') + ' elementos de apoyo del mismo ' + (fe ? 'pasaje' : 'campo del concepto') + ', cada uno ligado al protagonista por un verbo (ej.: ' + (fe ? 'para Daniel 6, «león entero con la boca cerrada, Daniel de pie a su lado»' : '«burro entero que no se mueve, la cuerda que lo jala se parte»') + '), de 4 a 14 palabras. Ningún elemento suelto ni decorativo ajeno al concepto. Si el concepto parte de un versículo o una referencia, nómbrale su imagen-fuerza (el animal, objeto o acción concreta), nunca la referencia sola.\n' +
      (fe ? '- BASE BÍBLICA (obligatoria): cada idea trae "pasaje" con libro, capítulo y versículo reales. En "concepto" y en "motivos" solo pueden aparecer personajes, animales, objetos y hechos que ese pasaje nombra. Puedes exagerarlos (tamaño, escorzo, sombra, contraste), pero no añadir otros. El Taller compara cada motivo con el texto y descarta lo que no esté.\n' : '') +
      '- MANO DEL ARTISTA (regla fija): todo lo que se dibuja (personas, animales, objetos, letras, figuras abstractas) debe verse hecho por un artista. Describe motivos con gesto, tensión y carácter; nada genérico, ni icono, ni clip-art. En "artistHand", "auto" ya pone una mano distinta en cada ficha.\n' +
      '- El Taller crea 3 tratamientos por idea (HEAVY, SOFT, MODERN): no los pidas ni los describas.\n' +
      '- VARIEDAD (importante): ' + (fTer ? 'el territorio está fijado (ver abajo)' : 'cada idea usa un "territorio" distinto') + (fEst ? '; la estética está fijada (ver abajo).' : ' y la serie mezcla estéticas diferentes.') +
        ' Usa como máximo 1 idea con territorio URBAN_STREETWEAR o estética urbano_streetwear: no todo debe ser streetwear.\n' +
      (fTer || fEst || fSub || fDom || fAud ? '- FIJADO POR LA PERSONA (úsalo igual en todas las ideas, no lo cambies): ' + [
          fTer ? '"territorio": "' + fTer + '"' : '', fEst ? '"estetica": "' + fEst + '"' : '', fSub ? '"subnicho": "' + fSub + '"' : '',
          fDom ? '"dominio": "' + fDom + '"' : '', fAud ? '"audiencia": "' + fAud + '"' : ''].filter(Boolean).join(', ') + '.\n' : '') +
      '- "ajustes" (dirección de arte, por idea): elige UN valor de cada lista de AJUSTES (solo de esa lista) según el concepto; usa "rotar" cuando quieras que el Taller varíe ese ajuste entre las 3 fichas, y "auto" si no quieres dar directiva. Alterna manos del artista y contenedores distintos a lo largo de la serie.\n' +
      (chica
        ? '- ÁREA PEQUEÑA, GOLPE GRANDE (' + producto + '): pocas piezas, pero enormes y con peso. Un protagonista en primer plano que llena el área, texto corto que es masa, negro rotundo y contraste. Nada de emblema pequeño y centrado ni de logo de empresa. Deja "capas" y "richness" en "auto": el Taller ya las ajusta a esta pieza.\n'
        : '- NIVEL DE IMPACTO: si la serie es brutal, de mucho detalle (estilo grabado, tatuaje oscuro, láminas), usa artistHand "grabador" y richness "densa" y capas "completa". Si dudas, deja "auto": el Taller ya decide por producto. Ninguna pieza va floja ni básica.\n') +
      (ajFijos.length ? '- AJUSTES FIJADOS POR LA PERSONA (úsalos igual en todas las ideas): ' + ajFijos.map(function (k) { return '"' + k + '": "' + (AJUSTES[k].libre ? limpio(aj[k], AJUSTES[k].libre).replace(/"/g, '') : aj[k]) + '"'; }).join(', ') + '.\n' : '') +
      '- Usa EXACTAMENTE los ids o nombres de estas listas (o "" si ninguno encaja):\n\n' +
      'DOMINIO (id):\n' + lista(v.dominios, function (d) { return '  ' + d.id + ' — ' + d.label.replace(/^[^—]*—\s*/, ''); }) + '\n\n' +
      'AUDIENCIA (id):\n' + lista(v.audiencias, function (a) { return '  ' + a.id + ' — ' + a.label; }) + '\n\n' +
      'TERRITORIO CREATIVO (id):\n' + lista(v.territorios, function (t) { return '  ' + t.id + ' — ' + t.label; }) + '\n\n' +
      'ESTÉTICA (id):\n' + lista(v.esteticas, function (e) { return '  ' + e.id + ' — ' + e.label; }) + '\n\n' +
      (conSub ? 'SUBNICHO (id):\n' + lista(v.subnichos, function (x) { return '  ' + x.id + ' — ' + x.label; }) + '\n\n' : '') +
      'ESTILO (nombre exacto):\n  ' + (v.estilos.length ? v.estilos.join(' | ') : '(sin lista)') + '\n\n' +
      'AJUSTES (clave: valores permitidos):\n' + Object.keys(AJUSTES).filter(function (k) { return !AJUSTES[k].soloPersona; }).map(function (k) { return '  ' + k + ' (' + AJUSTES[k].label + '): ' + valoresDe(k).join(' | '); }).join('\n') + '\n' + ejemplosTxt;
  }

  /* ---------- Taller: leer lo que el chat devolvió ---------- */
  function _balanceado(texto, desde) {
    var depth = 0, enStr = false, esc = false;
    for (var i = desde; i < texto.length; i++) {
      var c = texto[i];
      if (enStr) {
        if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') enStr = false;
        continue;
      }
      if (c === '"') enStr = true;
      else if (c === '{') depth++;
      else if (c === '}') { depth--; if (depth === 0) return texto.slice(desde, i + 1); }
    }
    return null;
  }

  function _intentaJSON(s) {
    try { return JSON.parse(s); } catch (e) { /* se prueba con comillas tipográficas */ }
    try { return JSON.parse(s.replace(/[“”]/g, '"').replace(/,\s*([}\]])/g, '$1')); } catch (e2) { return null; }
  }

  function parse(texto) {
    var t = String(texto == null ? '' : texto);
    if (!t.trim()) return { obj: null, error: 'Pega primero la respuesta del chat.' };
    var cand = [];
    var re = /```(?:json)?\s*([\s\S]*?)```/gi, m;
    while ((m = re.exec(t))) cand.push(m[1]);
    var pos = t.indexOf(FORMATO);
    if (pos !== -1) {
      var ini = t.lastIndexOf('{', pos);
      while (ini !== -1) {
        var b = _balanceado(t, ini);
        if (b && b.indexOf(FORMATO) !== -1) { cand.push(b); break; }
        ini = t.lastIndexOf('{', ini - 1);
      }
    }
    for (var i = cand.length - 1; i >= 0; i--) {
      var o = _intentaJSON(cand[i].trim());
      if (o && typeof o === 'object' && o.format === FORMATO) return { obj: o, error: '' };
    }
    return { obj: null, error: 'No encontré el bloque «' + FORMATO + '» en el texto. Pídele al chat que termine con el bloque JSON del Generador de ideas.' };
  }

  function _buscar(lista, valor, campos) {
    var v = norm(valor);
    if (!v) return null;
    for (var i = 0; i < lista.length; i++) {
      for (var j = 0; j < campos.length; j++) {
        if (norm(lista[i][campos[j]]) === v) return lista[i];
      }
    }
    return null;
  }

  function validar(obj) {
    var res = { ok: false, errores: [], avisos: [], mercado: '', producto: '', marketplace: '', serie: '', ideas: [] };
    if (!obj || obj.format !== FORMATO) { res.errores.push('El bloque no es del formato ' + FORMATO + '.'); return res; }
    if (Number(obj.schemaVersion) !== VERSION) res.avisos.push('Versión del bloque distinta (' + obj.schemaVersion + '); se lee igual.');
    var M = mercados();
    var mk = _buscar(M, obj.mercado, ['id', 'label']);
    if (!mk) { res.errores.push('Mercado «' + limpio(obj.mercado, 40) + '» no existe en el Taller.'); return res; }
    res.mercado = mk.id;
    var P = productos().map(function (p) { return { id: p }; });
    var pr = _buscar(P, obj.producto, ['id']);
    if (pr) res.producto = pr.id; else if (obj.producto) res.avisos.push('Producto «' + limpio(obj.producto, 40) + '» no existe; se deja el que tengas elegido.');
    res.serie = limpio(obj.serie, 60);
    if (obj.marketplace) { var mpl = String(obj.marketplace).toLowerCase(); if (MARKETPLACES.indexOf(mpl) !== -1) res.marketplace = mpl; else res.avisos.push('Marketplace «' + limpio(obj.marketplace, 30) + '» no existe en el Taller; se deja el que tengas.'); }
    if (!Array.isArray(obj.ideas) || !obj.ideas.length) { res.errores.push('El bloque no trae ideas.'); return res; }
    var D = dominios(mk.id), A = audiencias(mk.id), S = estilos().map(function (s) { return { id: s }; });
    var TE = territorios(mk.id), ES = esteticas(), SU = subnichos(mk.id);
    obj.ideas.slice(0, MAX_IDEAS).forEach(function (raw, i) {
      var n = i + 1, av = [];
      if (!raw || typeof raw !== 'object') { res.avisos.push('Idea ' + n + ': formato inválido, omitida.'); return; }
      var concepto = limpio(raw.concepto, 200);
      if (!concepto) { res.avisos.push('Idea ' + n + ': sin concepto, omitida.'); return; }
      var dom = '', aud = '', est = '', ter = '', esx = '', sub = '';
      if (raw.dominio) { var d = _buscar(D, raw.dominio, ['id', 'label']); if (d) dom = d.id; else av.push('dominio «' + limpio(raw.dominio, 30) + '» no existe en este mercado'); }
      if (raw.audiencia) { var a = _buscar(A, raw.audiencia, ['id', 'label']); if (a) aud = a.id; else av.push('audiencia «' + limpio(raw.audiencia, 30) + '» no existe en este mercado'); }
      if (raw.estilo) { var s = _buscar(S, raw.estilo, ['id']); if (s) est = s.id; else av.push('estilo «' + limpio(raw.estilo, 30) + '» no está en el Taller'); }
      if (raw.territorio) { var t = _buscar(TE, raw.territorio, ['id', 'label']); if (t) ter = t.id; else av.push('territorio «' + limpio(raw.territorio, 30) + '» no existe en este mercado'); }
      if (raw.estetica) { var e2 = _buscar(ES, raw.estetica, ['id', 'label']); if (e2) esx = e2.id; else av.push('estética «' + limpio(raw.estetica, 30) + '» no existe'); }
      if (raw.subnicho) { var u = _buscar(SU, raw.subnicho, ['id', 'label']); if (u) sub = u.id; else av.push('subnicho «' + limpio(raw.subnicho, 30) + '» no existe en este mercado'); }
      var aju = {};
      [obj.ajustes, raw.ajustes].forEach(function (src) {
        if (!src || typeof src !== 'object') return;
        Object.keys(src).forEach(function (k) {
          if (!AJUSTES[k]) { av.push('ajuste «' + limpio(k, 30) + '» no existe'); return; }
          var val = String(src[k] == null ? '' : src[k]).trim();
          if (!val) return;
          if (AJUSTES[k].libre) aju[k] = limpio(val, AJUSTES[k].libre);
          else if (AJUSTES[k].valores.indexOf(val) !== -1) aju[k] = val;
          else av.push('ajuste ' + k + ' «' + limpio(val, 30) + '» no es un valor permitido');
        });
      });
      var mo = (raw.motivos && typeof raw.motivos === 'object') ? raw.motivos : {};
      res.ideas.push({
        n: n, concepto: concepto, pasaje: limpio(raw.pasaje, 40), mensaje: limpio(raw.mensaje, 120), apoyo: limpio(raw.apoyo, 120),
        microtextos: (Array.isArray(raw.microtextos) ? raw.microtextos : []).map(function (x) { return limpio(x, 40); }).filter(Boolean).slice(0, 2).join(' | '),
        dominio: dom, audiencia: aud, estilo: est, territorio: ter, estetica: esx, subnicho: sub,
        motivos: { A: limpio(mo.A, 140), B: limpio(mo.B, 140), C: limpio(mo.C, 140) }, ajustes: aju,
        notas: limpio(raw.notas, 300), avisos: av
      });
    });
    if (obj.ideas.length > MAX_IDEAS) res.avisos.push('Se leyeron las primeras ' + MAX_IDEAS + ' ideas.');
    if (!res.ideas.length) res.errores.push('Ninguna idea es válida.');
    variedad(res.ideas).forEach(function (a) { res.avisos.push(a); });
    res.ok = res.errores.length === 0;
    return res;
  }

  /* ---------- Taller: lo que trae el chat se compara con el pasaje ----------
     El dibujo que propone una IA no es una orden de la persona: si nombra algo que el pasaje no trae, se aparta y se avisa.
     Lo que ella escriba después en «Qué dibujar» sigue mandando. */
  async function revisarBase(v) {
    var B = window.Biblia;
    if (!v || !v.ok || !B || !/^gospel/.test(v.mercado)) return v;
    var l = v.mercado === 'gospel_en' ? 'en' : 'es', hay = false;
    try { hay = await B.cargar(l); } catch (e) { hay = false; }
    if (!hay) { v.avisos.push('No se pudo abrir la Biblia: los dibujos quedan sin comparar'); return v; }
    v.ideas.forEach(function (idea) {
      if (!idea.base) {
        idea.base = {}; idea.fuera = {};
        var ref = B.referencia(idea.pasaje) || B.referencia(idea.concepto), cap = ref ? B.versiculos({ libro: ref.libro, cap: ref.cap }, l) : [];
        if (!cap.length) { idea.avisos.push('no trae pasaje: no puedo comprobar si sus dibujos están en la Biblia'); return; }
        var sitio = B.etiqueta({ libro: ref.libro, cap: ref.cap }, l);
        if (!B.referencia(idea.concepto)) idea.concepto = limpio(idea.concepto, 170) + ' · ' + B.etiqueta(ref, l);
        ['A', 'B', 'C'].forEach(function (k) {
          var t = idea.motivos[k]; if (!t) return;
          if (B.respaldo(t, cap, l).ok && !B.desconocidas(t, cap, l).length) { idea.base[t] = B.citaDe(t, cap, l) || B.etiqueta(ref, l); return; }
          idea.fuera[k] = t; idea.motivos[k] = '';
          idea.avisos.push('Dibujo ' + k + ' trae cosas que no están en ' + sitio + ' («' + t + '»): no lo uso y esa ficha sale del pasaje. Si lo quieres igual, escríbelo tú en «Qué dibujar»');
        });
      }
      B.deLaIA(B.sinCita(idea.concepto));
      Object.keys(idea.base).forEach(function (t) { B.anotar(t, idea.base[t]); B.deLaIA(t); });
    });
    return v;
  }

  /* ---------- Taller: rellenar los campos con una idea ---------- */
  function _evento(el, tipo) { try { el.dispatchEvent(new Event(tipo, { bubbles: true })); } catch (e) { /* sin efecto */ } }

  function _poner(id, valor) {
    var el = document.getElementById(id);
    if (!el) return false;
    if (el.tagName === 'SELECT') {
      var ok = Array.prototype.some.call(el.options, function (o) { return o.value === valor; });
      if (!ok) return false;
    }
    el.value = valor;
    _evento(el, 'input'); _evento(el, 'change');
    return true;
  }

  function aplicarIdea(idea, meta) {
    var m = meta || {};
    var hecho = [], falta = [];
    var reg = function (nombre, ok) { (ok ? hecho : falta).push(nombre); };
    if (m.mercado) reg('mercado', _poner('market', m.mercado));
    if (m.producto) reg('producto', _poner('product', m.producto));
    if (m.marketplace) reg('marketplace', _poner('marketplace', m.marketplace));
    reg('modo', _poner('workflowMode', 'new'));
    if (m.serie) reg('serie', _poner('serie', m.serie));
    reg('concepto', _poner('concept', idea.concepto));
    reg('mensaje', _poner('message', idea.mensaje));
    reg('apoyo', _poner('support', idea.apoyo));
    if (idea.microtextos) reg('microtextos', _poner('microtextos', idea.microtextos));
    if (idea.dominio) reg('dominio', _poner('dominio', idea.dominio));
    if (idea.audiencia) reg('audiencia', _poner('audienceSet', idea.audiencia));
    if (idea.estilo) reg('estilo', _poner('visualIdentity', idea.estilo));
    if (idea.territorio) reg('territorio', _poner('creativeTerritory', idea.territorio));
    if (idea.estetica) reg('estética', _poner('aestheticPreference', idea.estetica));
    if (idea.subnicho) reg('subnicho', _poner('subniche', idea.subnicho));
    /* Que no queden las letras de la idea anterior. */
    _poner('backText', ''); _poner('backPos', 'auto'); _poner('backFinish', 'auto');
    if (idea.ajustes) Object.keys(idea.ajustes).forEach(function (k) { reg(AJUSTES[k] ? AJUSTES[k].label : k, _poner(k, idea.ajustes[k])); });
    ['A', 'B', 'C'].forEach(function (k) {
      var txt = idea.motivos && idea.motivos[k];
      if (!txt) return;
      var okSel = _poner('motivoVisual' + k, 'personalizar');
      var okTxt = _poner('motivoVisualCustom' + k, txt);
      reg('motivo ' + k, okSel && okTxt);
    });
    return { hecho: hecho, falta: falta };
  }

  window.PuenteTaller = {
    FORMATO: FORMATO,
    VERSION: VERSION,
    ESTILOS_PRODUCCION: ESTILOS_PRODUCCION,
    AJUSTES: AJUSTES,
    MARKETPLACES: MARKETPLACES,
    vocabulario: vocabulario,
    variedad: variedad,
    estilos: estilos,
    bloquePrompt: bloquePrompt,
    familiasBanco: familiasBanco,
    ejemplosBanco: ejemplosBanco,
    parse: parse,
    validar: validar,
    revisarBase: revisarBase,
    aplicarIdea: aplicarIdea
  };
})();
