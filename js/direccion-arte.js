'use strict';
/* Dirección de arte avanzada: selectores que afinan cada ficha sin tocar la lógica base.
   Mano del artista: "Auto" SIEMPRE asigna una mano distinta por ficha y la rota en cada generación (regla fija, docs/REGLAS_DE_DISENO.md).
   En el resto, "Auto" no inyecta nada (lo decide cada ficha); "Rotar" da una opción distinta por ficha (01A/01B/01C); un valor fijo se repite en las tres.
   Cada función devuelve una línea de texto para el prompt. Sin dependencias del DOM. */
(function () {
  /* ---- 1. Mano del artista: quién "dibujó" la pieza (cambia trazo, ritmo y acabado) ---- */
  const MANOS = [
    { id: 'grabador', label: 'Grabador / xilógrafo', corto: 'Grabador', ve: 'sombras hechas solo con líneas paralelas cortadas, sin manchas lisas', line: 'trazo de grabado: líneas paralelas de hachurado, contrastes duros de tinta sobre papel, nada de degradados' },
    { id: 'ilustrador_libro', label: 'Ilustrador de libro antiguo', corto: 'Libro antiguo', ve: 'contorno fino y rayado cruzado paciente en toda la figura', line: 'láminas de libro antiguo: contorno fino, rayado cruzado, composición ordenada y paciente, aire de manual científico o bíblico' },
    { id: 'tatuador', label: 'Tatuador tradicional', corto: 'Tatuador', ve: 'contorno grueso y parejo, con sombra negra en abanico o punteada que se abre hacia la luz', line: 'línea de tatuador: contorno grueso y seguro, relleno plano, sombra por puntos o rayas, poco detalle fino' },
    { id: 'cartelista', label: 'Cartelista retro', corto: 'Cartelista', ve: 'pocas formas enormes y lisas, encajadas como papel recortado', line: 'cartelista de época: formas grandes y limpias, color plano, siluetas fuertes, lectura inmediata a distancia' },
    { id: 'pintor', label: 'Pintor al óleo / gouache', corto: 'Pintor', ve: 'pinceladas visibles y masas de borde suelto', line: 'mano de pintor: pincelada visible, masas de color con borde suelto, luz modelada, textura de lienzo' },
    { id: 'tinta', label: 'Tinta y pincel (sumi-e)', corto: 'Tinta y pincel', ve: 'trazos de pincel de un solo gesto, de grueso a fino, con partes de la figura sin cerrar', line: 'pincel de tinta: trazo gestual de grosor variable, espacio vacío activo, pocas formas bien decididas' },
    { id: 'linoleo', label: 'Linograbado / serigrafía', corto: 'Linograbado', ve: 'cortes de gubia claros dentro del negro y tintas un poco corridas', line: 'linograbado: formas cortadas con gubia, bordes ligeramente irregulares, 2 a 4 tintas planas con registro imperfecto' },
    { id: 'historietista', label: 'Historietista de tinta', corto: 'Historietista', ve: 'sombras de negro macizo, trama de puntos y línea que engorda y adelgaza', line: 'plumilla y pincel de historieta: contorno que engorda y adelgaza, manchas negras rotundas, gesto y movimiento exagerados, trama solo en las sombras' },
    { id: 'muralista', label: 'Muralista urbano', corto: 'Muralista', ve: 'escorzo exagerado, bloques de color que chocan y marcas de rodillo o plantilla', line: 'mano de muralista: formas enormes en escorzo, bordes decididos, bloques de color que chocan, marcas de rodillo o plantilla en las zonas amplias' },
    { id: 'lowbrow', label: 'Mascota lowbrow (personaje con actitud)', corto: 'Mascota con actitud', ve: 'personaje con gesto humano, sombra negra de borde dentado y brillos color hueso', line: 'ilustrador lowbrow de streetwear: el protagonista se vuelve personaje con actitud (mirada dura, gesto humano, ropa o accesorios propios si es un ser vivo), contorno negro grueso que engorda y adelgaza, sombras negras macizas de borde dentado, pelo, tela y materia en mechones de tinta, luces en hueso y una sola masa grande de color de acento; la actitud sale del gesto, nunca de cigarros, tabaco, alcohol ni armas' }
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
  /* ---- 8. Calle: gorra y piezas chicas. Área pequeña = más peso, no menos.
     Una gorra no lleva una camiseta reducida: tiene composiciones propias, cada una pensada para una técnica de proveedor.
     tec = técnicas que la permiten; d/t = sirve si manda el dibujo / la palabra; arte = dónde va la masa; pal = qué hace la palabra; solo = versión sin dibujo. ---- */
  const GORRA_COMPOSICIONES = [
    { nombre: 'Parche con la silueta del dibujo', tec: ['parche'], d: 1, arte: 'el parche se troquela con la silueta del propio protagonista (nunca un rectángulo, un círculo ni un escudo); el dibujo llena el parche hasta su reborde grueso', pal: 'la palabra va incrustada dentro de esa silueta, tallada en una zona del protagonista' },
    { nombre: 'Palabra atravesada', tec: ['bordado', 'impresion'], t: 1, arte: 'la palabra ocupa el panel casi de costura a costura', pal: 'el protagonista la atraviesa: entra por un lado, tapa parte de una letra y sale por el otro', solo: 'una palabra del mensaje ocupa el panel casi de costura a costura y el resto la cruza en diagonal, metido entre sus letras' },
    { nombre: 'Primer plano que no cabe', tec: ['parche', 'impresion', 'bordado'], d: 1, arte: 'primerísimo plano del protagonista, tan grande que el borde lo recorta a propósito; sombras en bloque negro y mirada o gesto al frente', pal: 'la palabra, corta y pesada, muerde el borde inferior del dibujo' },
    { nombre: 'Choque en la costura', tec: ['bordado'], d: 1, t: 1, arte: 'dos mitades chocan en la costura central: a un lado un estado de la idea y al otro su contrario, unidas en un solo dibujo', pal: 'la palabra cruza la costura y cambia de acabado al pasar de una mitad a la otra', solo: 'la palabra cruza la costura central y cambia de acabado a mitad de camino: entera de un lado, partida o con los colores invertidos del otro' },
    { nombre: 'Sube desde la visera', tec: ['bordado', 'impresion'], d: 1, arte: 'el dibujo nace en el borde de la visera, como si saliera de adentro de la gorra, y trepa hasta lo más alto del área; su contorno superior es irregular y agresivo', pal: 'la palabra queda abajo, de lado a lado, medio tapada por lo que sube' },
    { nombre: 'Cargada a un lado', tec: ['bordado', 'parche'], d: 1, arte: 'todo el peso se va a un lado del panel: el protagonista, enorme y en escorzo, empuja hacia la costura lateral; el otro lado queda desnudo a propósito', pal: 'la palabra trepa pegada a su contorno, en vertical o en diagonal' },
    { nombre: 'Parche roto por el dibujo', tec: ['parche', 'bordado'], d: 1, t: 1, arte: 'un parche de forma propia (hexágono, placa, ventana) no logra contener al protagonista: una parte rompe el borde y sigue bordada sobre la tela', pal: 'la palabra va en relieve sobre el borde inferior del parche y lo pisa' },
    { nombre: 'Letras que arman la figura', tec: ['bordado', 'parche', 'impresion'], t: 1, letra: 'Letras que construyen el objeto', arte: 'las letras del mensaje se estiran, engordan y encajan hasta construir la silueta del protagonista', pal: 'se lee la palabra y se ve la figura al mismo tiempo; no hay dibujo aparte', solo: 'las letras del mensaje se estiran, engordan y encajan sin huecos hasta formar una sola silueta compacta' },
    { nombre: 'Panel completo', tec: ['impresion'], d: 1, arte: 'el frente entero es el arte: el protagonista y lo que lo acompaña llegan a los bordes del panel, sin recuadro y sin paisaje de fondo', pal: 'la palabra va enorme, metida entre los planos del dibujo: una parte delante y otra detrás' },
/* Letra hecha dibujo: solo con su atajo. La letra grande nace del protagonista; puesta detrás se ve metida a la fuerza (pruebas del 24-12-2026). */
    { nombre: 'Letra que es el cuerpo', gigante: 1, encuadre: 'de cuerpo entero y de perfil, con la silueta limpia para que el contorno se lea como letra', tec: ['bordado', 'parche', 'impresion'], d: 1, t: 1, letra: 'Dos voces', union: 'la letra grande y el protagonista son la misma silueta, con un solo contorno', arte: 'el cuerpo del protagonista, en una postura natural suya, sugiere una letra de la frase: lomo, cuello, patas, cola, melena o brazos son sus trazos, hechos con su propia materia (mechones, pelo, pliegues, plumas) y con borde irregular; primero se ve el protagonista y después se descubre la letra; no hay otra letra debajo ni al lado', pal: 'la palabra sigue desde ese cuerpo con letras del mismo peso, enganchadas a él, y el resto de la frase corre pegado a su contorno', solo: 'una letra de la palabra fuerte crece hasta ser la figura y las demás salen de sus trazos, sin nada detrás' },
    { nombre: 'Letra que cede', gigante: 1, encuadre: 'en plena acción y visto desde abajo, con el cuerpo en diagonal sobre la letra', tec: ['bordado', 'impresion', 'parche'], d: 1, t: 1, letra: 'Dos voces invertidas', union: 'la palabra carga el peso del protagonista y se nota en cada letra que él toca', arte: 'el protagonista actúa sobre la palabra (se sienta encima, la empuja, la muerde, la rompe o la sostiene) y la letra que toca cede: se dobla, se hunde, se raja o se inclina por su peso', pal: 'la palabra va una sola vez, grande, y es el suelo o el obstáculo de la acción; el resto de la frase se acomoda en el hueco que deja el gesto', solo: 'una letra enorme aplasta o empuja a las demás, que se doblan y se acomodan por su peso' },
    { nombre: 'Letra de su mundo', gigante: 1, encuadre: 'plano cercano: la cabeza o la parte más reconocible, muy grande, asomando o apoyada en la letra; el resto queda fuera o tapado', tec: ['bordado', 'parche', 'impresion'], d: 1, t: 1, letra: 'Dos voces con gótica', union: 'el protagonista usa la letra de verdad: la pisa, se apoya en ella o asoma por su hueco', arte: 'una letra de la frase es un objeto que la idea ya nombra o donde ya ocurre la escena, con su material, su grosor y su sombra; el protagonista la usa de verdad: se acuesta en ella, asoma por su hueco o la carga', pal: 'la palabra completa está hecha del mismo material y sale de ese objeto; el resto de la frase va marcado en él, siguiendo su forma', solo: 'la palabra entera está hecha del material que nombra la idea, con una letra mucho mayor de la que salen las demás' },
    { nombre: 'Bloque compacto', tec: ['bordado', 'parche', 'impresion'], d: 1, t: 1, arte: 'dibujo y remates encajan como piezas hasta cerrar una sola mancha densa, sin marco que la rodee', pal: 'las letras son parte de esa mancha y rellenan los huecos del dibujo', solo: 'las palabras cambian de tamaño y encajan como piezas hasta cerrar una sola mancha densa, sin marco' }
  ];
  const LETRA_GIGANTE = 'LA LETRA NACE DEL DIBUJO O NO VA: la letra grande es una letra de la palabra fuerte, en su sitio dentro de la palabra, y se lee con las demás; cada letra del mensaje aparece una sola vez (nunca la inicial suelta y además la palabra completa). Elige la letra cuya forma ya se parece al gesto o a la silueta del protagonista, casi siempre la primera. Es una letra interpretada, no literal: va con el mismo trazo, material, luz y color que el dibujo; nunca una letra limpia de tipografía rellena de color. Prohibido usarla de fondo, de placa o de marco, y prohibido encoger o torcer al protagonista para que quepa en ella. No apiles la frase en tres pisos iguales: sigue la forma del dibujo. PRUEBA: tapa la letra; si el dibujo queda completo sin ella, sobra: hazla cuerpo o acción, o escribe la palabra sin letra grande y deja que se enganche al dibujo.';
  /* Técnicas reales de proveedor. fam = familia; ve = cómo se reconoce en el mockup. Relieve y puntada plana no van juntos en la misma zona (límite de Printful, 12-2026). Medidas finales: las del proveedor. */
  const GORRA_TECNICA = {
    bordado_plano: { fam: 'bordado', corto: 'Bordado plano', txt: 'hilo a ras de la tela; puntada satinada en letras y contornos y puntada de relleno en las masas; el volumen sale de la dirección de la puntada y de bloques de color, sin degradados', ve: 'puntadas rectas, finas y apretadas, casi al nivel de la tela; no es felpa ni rizo y no sobresale' },
    bordado_3d: { fam: 'bordado', corto: 'Bordado en relieve 3D', txt: 'hilo sobre espuma: todo el arte levantado, sin puntada plana en la misma zona; solo formas muy gordas y simples, trazos de 5 a 12 mm y separación clara entre piezas', ve: 'piezas de hilo infladas, con canto alto y sombra propia' },
    parche_bordado: { fam: 'parche', corto: 'Parche bordado', txt: 'pieza aparte bordada por completo y cosida a la gorra; reborde grueso de hilo que sigue la silueta del dibujo; más piezas y color que el bordado directo', ve: 'una pieza con grosor, reborde de hilo y sombra sobre la gorra' },
    parche_tejido: { fam: 'parche', corto: 'Parche tejido', txt: 'pieza fina de tejido apretado, lisa, con detalle nítido y líneas más delgadas que el bordado; borde cosido', ve: 'superficie lisa de trama muy fina, sin puntadas gordas, con costura en el borde' },
    parche_pvc: { fam: 'parche', corto: 'Parche de goma (PVC)', txt: 'goma moldeada por niveles: cada color es un escalón, con cantos limpios y colores planos; sin hilo y sin trama', ve: 'goma mate con escalones de relieve y costura alrededor; ni un hilo en el dibujo' },
    parche_chenille: { fam: 'parche', corto: 'Parche de chenille (felpa)', txt: 'felpa de rizo alto en las masas sobre base de fieltro, como las letras de chaqueta universitaria; formas grandes, sin detalle fino; los rasgos pequeños van en bordado encima', ve: 'rizo mullido y grueso, con borde de fieltro de otro color' },
    parche_cuero: { fam: 'parche', corto: 'Parche de cuero', manual: 1, txt: 'cuero o cuerina grabado: todo el arte en un solo tono quemado sobre el color del cuero; aquí la paleta de la ficha no se aplica y el contraste sale de línea, trama y masa', ve: 'cuero liso con el dibujo grabado en un tono más oscuro y costura en el borde' },
    impresion: { fam: 'impresion', corto: 'Estampado', txt: 'tinta sobre el frente liso o de espuma: color pleno, trama gruesa y negro rotundo; admite más detalle que el hilo, con contorno que aguante la curva', ve: 'tinta plana y lisa, como en una camiseta; se ve la trama de la tela a través del color; contornos impresos, sin costura, sin hilo y sin relieve' }
  };
  function _famTec(id) { return (GORRA_TECNICA[id] || {}).fam || id || ''; }
  /* Dentro de la familia: relieve solo cuando mandan las letras; los parches rotan. */
  function _varianteTec(fam, h, usadas, giro) {
    const ids = Object.keys(GORRA_TECNICA).filter(function (x) { return GORRA_TECNICA[x].fam === fam && !GORRA_TECNICA[x].manual; });
    if (fam === 'bordado') return /TEXTO/.test(h) ? 'bordado_3d' : 'bordado_plano';
    const libres = ids.filter(function (x) { return usadas.indexOf(x) === -1; }), l = libres.length ? libres : ids; return l[giro % l.length];
  }
  /* ---- 9. Letra de calle: lettering dibujado, no una fuente limpia. ---- */
  const LETRAS_CALLE = [
    { nombre: 'Dos voces', line: 'dos letras distintas que se enganchan: script muy grueso, inclinado y en subida, cuya cola se mete entre los trazos de una slab universitaria pesada; doble contorno y sombra sólida desplazada en las dos' },
    { nombre: 'Dos voces invertidas', line: 'slab pesada de anchos desiguales, con doble contorno, para lo fuerte; script muy grueso para lo corto, metido en sus huecos; sombra sólida desplazada' },
    { nombre: 'Dos voces con gótica', line: 'gótica gorda sin adornos finos, de remates en punta, para lo fuerte; script muy grueso y conectado que nace de uno de esos remates, para lo corto; contorno y sombra sólida' },
    { nombre: 'Angular tallada', line: 'letras cortadas a cuchillo, trazos rectos y gruesos, puntas afiladas, alturas desiguales y encaje sin huecos' },
    { nombre: 'Gótica de calle en arco', line: 'blackletter gorda sin adornos finos, en arco cerrado, remates en punta, relleno sólido y contorno' },
    { nombre: 'Letras que nacen del dibujo', line: 'las letras se derriten, crecen o se agrietan con el mismo material del protagonista y salen de él' },
    { nombre: 'Letras que construyen el objeto', line: 'cada letra se estira y se dobla hasta ocupar una parte de la figura; se lee y se ve a la vez' },
    { nombre: 'Universitaria golpeada', line: 'slab atlética en arco, doble línea, con cortes y golpes grandes en las esquinas' },
    { nombre: 'Script gordo de doble borde', line: 'script de trazo muy grueso, conectado, con dos bordes de color y una cola que subraya con fuerza; sin rulos finos' },
    { nombre: 'Bloque a presión', line: 'mayúsculas ultrapesadas de anchos distintos, apretadas hasta tocarse, que se deforman para llenar el bloque' },
    { nombre: 'Burbuja de grafiti', line: 'letras infladas que se montan unas sobre otras, contorno negro gordo, sombra sólida y un corte de luz en plano' }
  ];
  const RIQUEZA_GORRA = {
    sobria: 'RIQUEZA: sobria; pocas formas, pero enormes: llenan el área y ninguna es relleno',
    media: 'RIQUEZA: media; el protagonista va trabajado por dentro (cortes, luces, materia) y 1 o 2 apoyos suman masa; nada flota alrededor',
    densa: 'RIQUEZA: densa; todo el detalle vive dentro de la mancha (trama gruesa, ornamento gordo, cortes), nunca suelto alrededor'
  };
  const _UNION_GORRA = ['dibujo y letras se muerden y comparten contorno hasta ser una sola masa', 'dibujo y letras se tapan por turnos: uno pisa al otro y al revés, sin perder lectura', 'las letras son parte del cuerpo del dibujo: salen de él o lo sostienen'];
  const _ESTILO_CALLE = /skate|old school|c[oó]mic grunge|cartoon moderno|graffiti|street/i;
  function _nombreDe(x) { return String(x || '').split(':')[0].trim(); }
  function composicionGorra(layout) { const n = _nombreDe(layout); return GORRA_COMPOSICIONES.filter(function (c) { return c.nombre === n; })[0] || null; }
  function letraCalle(tipografia) { const n = _nombreDe(tipografia); return LETRAS_CALLE.filter(function (l) { return l.nombre === n; })[0] || null; }
  function esGorra(s) { return /^GORRA/.test(String((s || {}).product || '').toUpperCase()) && (s || {}).designMode !== 'patron'; }
  function _girada(lista, giro) { const n = lista.length ? ((giro % lista.length) + lista.length) % lista.length : 0; return lista.slice(n).concat(lista.slice(0, n)); }
  /* Viste las fichas ya elegidas por el motor: composición, técnica y letra. fijo(k) = la persona fijó la composición. solo = una sola ficha (regenerar). */
  function vestirCalle(set, s, o) {
    if (!set) return set; s = s || {}; o = o || {};
    const gorra = esGorra(s), sticker = /^STICKER INDIVIDUAL/.test(String(s.product || '').toUpperCase());
    const ks = ['A', 'B', 'C'].filter(function (k) { return set[k]; }), mias = o.solo ? [o.solo] : ks;
    const giro = _hash(String(s.concept || '') + '|' + String(s.serie || '')) + (Number(s._generationCounter) || 0) * 3 + (o.solo ? Number(s._rerollNonce) || 0 : 0);
    const w = typeof window !== 'undefined' ? window : {}, pr = s.presetTaller && typeof w.presetPorId === 'function' ? w.presetPorId(s.presetTaller) : null;
    const soloGigante = !!pr && pr.composicion === 'gigante' && pr.tipo === s.tipoDiseno && s.designMode !== 'patron';
    /* al regenerar se evita la que había, salvo que el atajo no deje otra */
    const evita = o.evitar && !soloGigante ? o.evitar : null, usadas = evita ? [_nombreDe(evita.layout)] : [], letras = evita ? [_nombreDe(evita.tipografia)] : [], tecs = [], variantes = [];
    if (o.solo) ks.forEach(function (k) { if (k !== o.solo) { usadas.push(_nombreDe(set[k].layout)); letras.push(_nombreDe(set[k].tipografia)); tecs.push(_famTec(set[k].tecnicaGorra)); variantes.push(set[k].tecnicaGorra); } });
    mias.forEach(function (k, i) {
      const v = set[k], h = v.jerarquiaVisual; let forzada = '';
      const previa = gorra || soloGigante ? composicionGorra(v.layout) : null;   /* conservada de la tanda anterior */
      if (previa ? !v.tecnicaGorra : (gorra || (soloGigante && h !== 'SOLO_OBJETO')) && !(o.fijo && o.fijo(k))) {
        const exacta = GORRA_TECNICA[s.capApplication] && s.capApplication !== 'impresion' ? s.capApplication : '', pide = s.capApplication && s.capApplication !== 'auto' ? _famTec(s.capApplication) : '';
        const pool = previa ? [previa] : _girada(GORRA_COMPOSICIONES, giro + i).filter(function (c) {
          return usadas.indexOf(c.nombre) === -1 && (soloGigante && h !== 'SOLO_OBJETO' ? c.gigante : !c.gigante) && (!pide || c.tec.indexOf(pide) !== -1) && (h === 'SOLO_TEXTO' ? c.solo : (h === 'TEXTO_DOMINANTE' ? c.t : (h === 'BALANCEADO' ? true : c.d)));
        });
        const fresca = pool.filter(function (c) { return c.tec.some(function (t) { return tecs.indexOf(t) === -1; }); });
        const c = (fresca.length ? fresca : pool)[0];
        if (c) {
          if (gorra) v.tecnicaGorra = exacta || _varianteTec(pide || c.tec.filter(function (t) { return tecs.indexOf(t) === -1; })[0] || c.tec[0], h, variantes, giro + i);
          v.layout = c.nombre + ': ' + (h === 'SOLO_TEXTO' ? c.solo : c.arte + (h === 'SOLO_OBJETO' ? '' : '; ' + c.pal));
          v.distribucionTexto = h === 'SOLO_TEXTO' ? c.solo : c.pal;
          v.integracionTexto = c.union || _UNION_GORRA[ks.indexOf(k)];
          forzada = c.letra || '';
        }
      }
      const comp = composicionGorra(v.layout); if (comp) { usadas.push(comp.nombre); tecs.push(_famTec(v.tecnicaGorra)); variantes.push(v.tecnicaGorra); }
      if (gorra) {
        const n = ks.indexOf(k);
        if (v.densidad === 'Minimal') v.densidad = ['Compacta', 'Balanced', 'Heavy'].filter(function (d) { return !ks.some(function (x) { return x !== k && set[x].densidad === d; }); })[0];
        v.negativeSpace = ['cortes en diagonal entre piezas; sin aire muerto', 'huecos dentro de letras y dibujo; sin aire muerto', 'un hueco que dibuja algo por sí mismo; sin aire muerto'][n];
      }
      if (comp && /contorno lineal|un solo trazo|acuoso/.test(String(v.formaSimbolo || ''))) {
        const formas = ks.map(function (x) { return x === k ? '' : set[x].formaSimbolo; });
        v.formaSimbolo = ['silueta sólida a una tinta', 'tallado en bloque', 'fragmentado en planos'].filter(function (f) { return formas.indexOf(f) === -1; })[0];
      }
      const deCalle = gorra || forzada || sticker || s.artistHand === 'lowbrow' || _ESTILO_CALLE.test(String(v.estilo || ''));
      if (deCalle && (forzada || !/infantil/.test(String(v.audiencia || ''))) && !letraCalle(v.tipografia)) {
        const libres = _girada(LETRAS_CALLE, giro + i * 2).filter(function (l) { return letras.indexOf(l.nombre) === -1 && (forzada ? l.nombre === forzada : l.nombre !== 'Letras que construyen el objeto' && !(gorra && /^Dos voces/.test(l.nombre))); });
        const l = libres[0] || _girada(LETRAS_CALLE, giro + i).filter(function (x) { return letras.indexOf(x.nombre) === -1; })[0];
        if (l) v.tipografia = l.nombre + ': ' + l.line;
      }
      letras.push(_nombreDe(v.tipografia));
    });
    return set;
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
    /* En marcas de fe el Auto no pone la mano de mascota: aplana la escena y la vuelve caricatura. Elegida a mano sigue valiendo. */
    const fe = /^gospel/.test(String(s.market || ''));
    const pool = MANOS.filter(function (m) { return _FUERA_DE_AUTO.indexOf(m.id) === -1 && !(fe && m.id === 'lowbrow') && !(chico && _FINAS.indexOf(m.id) !== -1); });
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
    /* En la gorra manda su composición: el contenedor y el bloque aparte que traía el atajo no aplican (los elegidos a mano sí). */
    const enGorra = !!(extra && extra.gorra), w = typeof window !== 'undefined' ? window : {}, pr = enGorra && s.presetTaller && typeof w.presetPorId === 'function' ? w.presetPorId(s.presetTaller) : null;
    if (ri) out.push((enGorra ? RIQUEZA_GORRA[ri.id] : ri.line) + '.');
    const co = elegir(CONTENEDOR, s.container, idx, seed, 3); if (co && !(enGorra && (co.id === 'libre' || (pr && pr.container === s.container)))) out.push(co.line + '.');
    const ti = elegir(TIPO_INTEGRACION, s.typoIntegration, idx, seed, 1); if (ti && !(enGorra && ti.id !== 'dibujo')) out.push(ti.line + '.');
    if (v && v.line) out.push(v.line + '.');
    return out.join(' ');
  }
  function lineaParafrasis(s) {
    s = s || {}; const t = elegir(TONOS, s.paraphraseTone === 'rotar' ? 'auto' : s.paraphraseTone, 0, '', 1); return t ? ((s.market && !/^gospel/.test(s.market) && t.laica) || t.line) + '.' : '';
  }
  const API = { elegir, MANOS, manosDelSet, TONOS, TIPO_INTEGRACION, RIQUEZA, CONTENEDOR, VECTORIZABLE, MICRO, microTexto, lineaFicha, lineaParafrasis, riquezaAuto, GORRA_COMPOSICIONES, GORRA_TECNICA, LETRA_GIGANTE, LETRAS_CALLE, composicionGorra, letraCalle, esGorra, vestirCalle };
  if (typeof window !== 'undefined') window.DIRECCION_ARTE = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})();
