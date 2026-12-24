'use strict';
/* Dirección de arte avanzada: selectores que afinan cada ficha sin tocar la lógica base.
   Mano del artista: "Auto" SIEMPRE asigna una mano distinta por ficha y la rota en cada generación (regla fija, docs/REGLAS_DE_DISENO.md).
   En el resto, "Auto" no inyecta nada (lo decide cada ficha); "Rotar" da una opción distinta por ficha (01A/01B/01C); un valor fijo se repite en las tres.
   Cada función devuelve una línea de texto para el prompt. Sin dependencias del DOM. */
(function () {
  /* ---- 1. Mano del artista: quién "dibujó" la pieza (cambia trazo, ritmo y acabado) ---- */
  const MANOS = [
    { id: 'grabador', label: 'Grabador / xilógrafo', line: 'trazo de grabado: líneas paralelas de hachurado, contrastes duros de tinta sobre papel, nada de degradados' },
    { id: 'ilustrador_libro', label: 'Ilustrador de libro antiguo', line: 'láminas de libro antiguo: contorno fino, rayado cruzado, composición ordenada y paciente, aire de manual científico o bíblico' },
    { id: 'tatuador', label: 'Tatuador tradicional', line: 'línea de tatuador: contorno grueso y seguro, relleno plano, sombra por puntos o rayas, poco detalle fino' },
    { id: 'cartelista', label: 'Cartelista retro', line: 'cartelista de época: formas grandes y limpias, color plano, siluetas fuertes, lectura inmediata a distancia' },
    { id: 'pintor', label: 'Pintor al óleo / gouache', line: 'mano de pintor: pincelada visible, masas de color con borde suelto, luz modelada, textura de lienzo' },
    { id: 'tinta', label: 'Tinta y pincel (sumi-e)', line: 'pincel de tinta: trazo gestual de grosor variable, espacio vacío activo, pocas formas bien decididas' },
    { id: 'linoleo', label: 'Linograbado / serigrafía', line: 'linograbado: formas cortadas con gubia, bordes ligeramente irregulares, 2 a 4 tintas planas con registro imperfecto' },
    { id: 'historietista', label: 'Historietista de tinta', line: 'plumilla y pincel de historieta: contorno que engorda y adelgaza, manchas negras rotundas, gesto y movimiento exagerados, trama solo en las sombras' },
    { id: 'muralista', label: 'Muralista urbano', line: 'mano de muralista: formas enormes en escorzo, bordes decididos, bloques de color que chocan, marcas de rodillo o plantilla en las zonas amplias' },
    { id: 'lowbrow', label: 'Mascota lowbrow (personaje con actitud)', line: 'ilustrador lowbrow de streetwear: el protagonista se vuelve personaje con actitud (mirada dura, gesto humano, ropa o accesorios propios si es un ser vivo), contorno negro grueso que engorda y adelgaza, sombras negras macizas de borde dentado, pelo, tela y materia en mechones de tinta, luces en hueso y una sola masa grande de color de acento; la actitud sale del gesto, nunca de cigarros, tabaco, alcohol ni armas' }
  ];
  /* Manos que mejor dialogan con cada estilo (Auto elige primero entre estas). */
  const AFINES = [
    ['lowbrow', /cartoon|caricatura|superflat|skate|c[oó]mic grunge|old school|dark tattoo|pop art/i],
    ['tatuador', /tattoo|irezumi|g[oó]tic|barroc|dark/i], ['historietista', /c[oó]mic|cartoon|caricatura|manga|anime|superflat|pop art|kids|doodle|noir/i],
    ['muralista', /stencil|grunge|paste|y2k|skate|neoexpres|airbrush|ne[oó]n|collage|dada|montage|deportiv|cyber|vaporwave|urban/i],
    ['cartelista', /retro|vintage|bauhaus|flat|brutalis|construct|d[eé]co|minimal|pixel|foil|puff|psicod|spot|knockout|halftone/i],
    ['linoleo', /grabado|lin[oó]leo|woodblock|ukiyo|risograph|folk|paper|bordado|vitral|blanco y negro|bohemian|distress/i],
    ['grabador', /grabado|blueprint|bot[aá]n|g[oó]tic|barroc|vintage|noir|ornament/i], ['pintor', /[oó]leo|acuarela|neoexpres|surreal|airbrush|pintura/i],
    ['tinta', /sumi|tinta|hand-drawn|irezumi|ukiyo|acuarela|line art|l[ií]nea/i]
  ];
  const _FUERA_DE_AUTO = ['ilustrador_libro'];                    /* aire de lámina de libro: solo si se elige a mano */
  const _FINAS = ['pintor', 'grabador', 'tinta'];                 /* se pierden en bordado, sticker, funda o arte pequeño */
  /* ---- 2. Tono de paráfrasis (copy bíblico/inspiracional; solo se aplica si el copy lo pide) ---- */
  const TONOS = [
    { id: 'presente_libre', label: 'Presente y no literal (3–5 palabras)', line: 'TONO DEL COPY: paráfrasis en presente, en primera o segunda persona, NO literal ni copia del versículo; entre 3 y 5 palabras; idea central del pasaje sin adornos', laica: 'TONO DEL COPY: frase en presente, en primera o segunda persona, que sugiere la idea sin describir el dibujo; entre 3 y 5 palabras' },
    { id: 'literal_corto', label: 'Versículo literal corto + cita', line: 'TONO DEL COPY (manda sobre la longitud y la originalidad pedidas en COPY): el versículo literal más corto posible (3 a 5 palabras; solo si el sentido lo exige, hasta 9: es la única excepción de longitud) y su referencia (libro capítulo:versículo) una sola vez, pequeña, debajo; si el concepto no nombra un versículo, no inventes la referencia', laica: 'TONO DEL COPY: frase directa y sin metáforas, como se dice en la calle; entre 3 y 5 palabras' },
    { id: 'declaracion', label: 'Declaración afirmativa', line: 'TONO DEL COPY: una declaración afirmativa en presente (quién es Dios o quién soy en Él), 3 a 5 palabras, sin signos de exclamación', laica: 'TONO DEL COPY: una declaración firme en presente, 3 a 5 palabras, sin signos de exclamación' },
    { id: 'pregunta', label: 'Pregunta que invita', line: 'TONO DEL COPY: una pregunta corta (3 a 5 palabras) que abre la reflexión; sin respuesta escrita', laica: 'TONO DEL COPY: una pregunta corta (3 a 5 palabras) que pica la curiosidad o ironiza; sin respuesta escrita' }
  ];
  /* ---- 3. Integración de tipografía ---- */
  const TIPO_INTEGRACION = [
    { id: 'dibujo', label: 'Letras como parte del dibujo', line: 'INTEGRACIÓN DE LETRAS: las letras comparten trazo, textura y tintas con la ilustración; pueden pasar por detrás o por delante de la figura; no hay un bloque de texto aparte' },
    { id: 'bloque', label: 'Bloque tipográfico aparte', line: 'INTEGRACIÓN DE LETRAS: el texto va como bloque propio, alineado y limpio, separado del dibujo por aire; el dibujo no toca las letras' },
    { id: 'mixta', label: 'Mixta (palabra clave integrada + apoyo aparte)', line: 'INTEGRACIÓN DE LETRAS: la palabra clave se integra al dibujo (misma textura y tinta) y la frase de apoyo va aparte, pequeña, en bloque limpio' }
  ];
  /* ---- 4. Riqueza de detalle ---- */
  const RIQUEZA = [
    { id: 'sobria', label: 'Sobria (pocas formas grandes)', line: 'RIQUEZA: sobria; pocos elementos y mucho aire alrededor (máximo 3 formas secundarias); la sobriedad es de la composición, NO del dibujo: el objeto principal va trabajado a fondo, con detalle y oficio; se lee en 1 segundo' },
    { id: 'media', label: 'Media', line: 'RIQUEZA: media; un motivo principal con 4 a 6 detalles de apoyo bien distribuidos y una zona de descanso' },
    { id: 'densa', label: 'Densa (ornamento y textura)', line: 'RIQUEZA: densa; motivo principal rodeado de ornamento, textura y detalle fino, pero con UN foco claro y un camino de lectura (no ruido)' }
  ];
  /* ---- 5. Contenedor ---- */
  const CONTENEDOR = [
    { id: 'libre', label: 'Libre (sin contorno)', line: 'CONTENEDOR: ninguno; el arte flota libre y su silueta general es la forma del diseño' },
    { id: 'circulo', label: 'Círculo / medallón', line: 'CONTENEDOR: medallón circular; todo el arte vive dentro de un círculo con borde simple (máx. 2 anillos)' },
    { id: 'escudo', label: 'Escudo / blasón', line: 'CONTENEDOR: escudo o blasón simple; el motivo ocupa el campo del escudo, sin heráldica real ni emblemas existentes' },
    { id: 'rectangulo', label: 'Rectángulo / sello', line: 'CONTENEDOR: rectángulo o sello de bordes limpios; el arte llena el rectángulo con un margen interior constante' },
    { id: 'arco', label: 'Arco / ventana', line: 'CONTENEDOR: arco o ventana; el motivo se asoma dentro de un arco, con el texto fuera del arco' }
  ];
  /* ---- 6. Modo vectorizable (VectorPOD vive aparte: aquí solo se generan artes aptas) ---- */
  const VECTORIZABLE = [
    { id: 'no', label: 'No (libre)', line: '' },
    { id: '2', label: '2 tintas', line: 'MODO VECTORIZABLE: exactamente 2 tintas planas (una oscura y una clara) más el color del fondo; sin degradados, sin grises intermedios, sin texturas de ruido; contornos cerrados' },
    { id: '3', label: '3 tintas', line: 'MODO VECTORIZABLE: exactamente 3 tintas planas; sin degradados, sin grises intermedios; las texturas son manchas planas del mismo color; contornos cerrados' },
    { id: '4', label: '4 tintas', line: 'MODO VECTORIZABLE: exactamente 4 tintas planas; sin degradados ni sombras suaves; los volúmenes se dan con una tinta más clara y una más oscura; contornos cerrados' },
    { id: '5', label: '5 tintas', line: 'MODO VECTORIZABLE: máximo 5 tintas planas; sin degradados ni brillos; volumen por bloques de color; contornos cerrados; separación clara entre formas' }
  ];
  /* ---- 7. Micro-texto mínimo por proveedor / técnica.
     Fuentes: Printful (DTG: líneas ≥1 pt, texto 10–12 pt; bordado: texto ≥6,35 mm y línea ≥1,27 mm),
     Fourthwall (DTG: texto ≥1 mm/4 pt; bordado 7,6 mm mayúscula), Threadless (DTG: línea ≥2 pt, texto ≥6,35 mm), Sticker Mule (≥6 pt).
     Para Displate no hay norma pública: valor orientativo conservador. "ancho" = ancho de referencia del área de impresión. */
  const MICRO = {
    camiseta:  { mm: 4.2, trazo: 0.7, ancho: 300, fuente: 'DTG Printful/Printify: texto 10–12 pt y líneas ≥1 pt' },
    bordado:   { mm: 6.4, trazo: 1.3, ancho: 100, fuente: 'Bordado Printful: texto ≥6,35 mm y línea ≥1,27 mm' },
    displate:  { mm: 3.0, trazo: 0.4, ancho: 300, fuente: 'Orientativo: Displate no publica mínimos; se asume lámina 30×42 cm' },
    sticker:   { mm: 2.5, trazo: 0.35, ancho: 70, fuente: 'Sticker Mule: texto ≥6 pt, línea ≥1 pt' },
    taza:      { mm: 3.5, trazo: 0.5, ancho: 200, fuente: 'Sublimación: orientativo' },
    tela:      { mm: 4.5, trazo: 0.8, ancho: 280, fuente: 'Tote/mochila (DTG o serigrafía sobre lona): trama más tosca, más conservador' },
    funda:     { mm: 2.5, trazo: 0.35, ancho: 65, fuente: 'UV/sublimación sobre funda: orientativo' }
  };
  function _microClave(product, capApp, printMethod) {
    const p = String(product || '').toUpperCase();
    if (p.indexOf('GORRA') === 0) return /bordad|parche/i.test(String(capApp || '') + ' ' + String(printMethod || '')) || !capApp || capApp === 'auto' ? 'bordado' : 'camiseta';
    if (p === 'DISPLATE') return 'displate';
    if (p.indexOf('STICKER') === 0) return 'sticker';
    if (p === 'MUG') return 'taza';
    if (p === 'MOCHILA' || p === 'TOTE BAG') return 'tela';
    if (p.indexOf('FUNDA') === 0) return 'funda';
    return 'camiseta';
  }
  function microTexto(opts) {
    opts = opts || {};
    const mode = opts.mode || 'auto';
    if (mode === 'ninguno') return 'MICRO-TEXTO: prohibido; ningún texto pequeño, sellos con rótulos ni líneas de letra diminuta; si hace falta una cita, que sea del tamaño del texto secundario.';
    const k = _microClave(opts.product, opts.capApp, opts.printMethod);
    const m = MICRO[k];
    const f = mode === 'estricto' ? 1.3 : 1;
    const mm = Math.round(m.mm * f * 10) / 10, tr = Math.round(m.trazo * f * 100) / 100;
    const pct = Math.round((mm / m.ancho) * 1000) / 10;
    return 'TAMAÑO MÍNIMO DE TEXTO: la letra más pequeña de todo el arte mide al menos ' + mm + ' mm de alto en la impresión real (≈' + pct + '% del ancho del arte) y los trazos finos al menos ' + tr + ' mm; si un texto no cabe a ese tamaño, sube su tamaño o elimínalo. Nada de letra diminuta de relleno.';
  }
  /* ---- Selección: "auto" = no inyecta nada (se conserva el comportamiento actual);
     "rotar" = una opción distinta por ficha (01A/01B/01C); un id concreto = la misma en las tres. ---- */
  function _hash(s) { s = String(s || ''); let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
  function elegir(lista, valor, idx, seed, paso) {
    if (!valor || valor === 'auto') return null;
    if (valor === 'rotar') return lista[(_hash(seed) + (idx || 0) * (paso || 1)) % lista.length];
    for (let i = 0; i < lista.length; i++) if (lista[i].id === valor) return lista[i];
    return null;
  }
  /* Riqueza al rotar sigue el tratamiento (HEAVY denso, SOFT sobrio, MODERN medio): las tres fichas difieren de verdad. */
  function riquezaAuto(valor, idx) {
    if (valor === 'rotar') return RIQUEZA[[2, 0, 1][(idx || 0) % 3]];
    return elegir(RIQUEZA, valor, idx, '', 1);
  }
  /* Mano de cada ficha. Una elegida = la misma en las tres; Auto/Rotar = tres distintas, afines al estilo, que cambian en cada generación. */
  function _manoPropuesta(s) {
    const w = typeof window !== 'undefined' ? window : {}, pr = s.presetTaller && typeof w.presetPorId === 'function' ? w.presetPorId(s.presetTaller) : null;
    if (pr && pr.artistHand === s.artistHand) return !pr.manoFija;   /* manoFija: la mano es la razón del atajo */
    const c = s.motivoVisualPersonalizado || {}, usados = Object.keys(c).map(function (k) { return String(c[k] || '').trim(); }).filter(Boolean);
    return (w.MOTIVOS_APROBADOS || []).some(function (m) { return m.mano === s.artistHand && (usados.indexOf(m.es) !== -1 || usados.indexOf(m.en) !== -1); });
  }
  function manosDelSet(estilos, s) {
    s = s || {}; const elegida = MANOS.filter(function (m) { return m.id === s.artistHand; })[0];
    /* La elegida a mano va en las tres. La que solo propuso un atajo o un motivo listo abre la serie en una ficha y las otras dos rotan. */
    const propuesta = elegida && _manoPropuesta(s) ? elegida : null;
    if (elegida && !propuesta) return [elegida, elegida, elegida];
    const chico = /^(GORRA|STICKER|FUNDA)/.test(String(s.product || '').toUpperCase()) || s.stampSize === 'pecho';
    const pool = MANOS.filter(function (m) { return _FUERA_DE_AUTO.indexOf(m.id) === -1 && !(chico && _FINAS.indexOf(m.id) !== -1); });
    const giro = _hash(String(s.concept || '') + '|' + String(s.serie || '')) + (Number(s._generationCounter) || 0);
    const usadas = propuesta ? [propuesta.id] : [];
    return [0, 1, 2].map(function (i) {
      if (propuesta && i === 0) return propuesta;
      const libres = pool.filter(function (m) { return usadas.indexOf(m.id) === -1; });
      const est = String((estilos || [])[i] || '');
      const afines = libres.filter(function (m) { return AFINES.some(function (x) { return x[0] === m.id && x[1].test(est); }); });
      const lista = afines.length ? afines : libres, mano = lista[(giro + i) % lista.length];
      usadas.push(mano.id); return mano;
    });
  }
  /* Línea compuesta para una ficha. s = estado del motor. Solo emite lo que el usuario eligió. */
  function lineaFicha(s, idx, extra) {
    s = s || {}; const seed = String(s.concept || '') + '|' + String(s.serie || '');
    const out = [];
    const mano = (extra && extra.mano) || (s.artistHand ? manosDelSet([], s)[idx || 0] : null);
    const v = VECTORIZABLE.filter(function (x) { return x.id === s.vectorMode; })[0];
    if (mano) {
      let linea = mano.line;
      /* Ajustes de compatibilidad (auditoría GPT D3/D4): la mano se adapta al tratamiento y al modo de tintas, no los contradice. */
      if (mano.id === 'pintor' && v && v.line) {
        linea = 'mano de pintor traducida a tintas planas: masas de color con borde suelto e irregular que sugieren la pincelada, sin textura de lienzo, sin degradados y sin luz modelada';
      }
      if (mano.id === 'ilustrador_libro' && extra && String(extra.treatment || '').toUpperCase() === 'SOFT') {
        linea = linea.replace('rayado cruzado', 'rayado fino y espaciado en una sola dirección, sin trama cruzada');
      }
      out.push('MANO DEL ARTISTA «' + mano.label + '»: ' + linea + '.');
    }
    let ri = riquezaAuto(s.richness, idx);
    /* SOFT pide aire: una riqueza densa ahí contradice la ficha, baja a media. */
    if (ri && ri.id === 'densa' && extra && String(extra.treatment || '').toUpperCase() === 'SOFT') ri = RIQUEZA[1];
    if (ri) out.push(ri.line + '.');
    const co = elegir(CONTENEDOR, s.container, idx, seed, 3); if (co) out.push(co.line + '.');
    const ti = elegir(TIPO_INTEGRACION, s.typoIntegration, idx, seed, 1); if (ti) out.push(ti.line + '.');
    if (v && v.line) out.push(v.line + '.');
    return out.join(' ');
  }
  function lineaParafrasis(s) {
    s = s || {}; const t = elegir(TONOS, s.paraphraseTone === 'rotar' ? 'auto' : s.paraphraseTone, 0, '', 1); return t ? ((s.market && !/^gospel/.test(s.market) && t.laica) || t.line) + '.' : '';
  }
  const API = { elegir, MANOS, manosDelSet, TONOS, TIPO_INTEGRACION, RIQUEZA, CONTENEDOR, VECTORIZABLE, MICRO, microTexto, lineaFicha, lineaParafrasis, riquezaAuto };
  if (typeof window !== 'undefined') window.DIRECCION_ARTE = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})();
