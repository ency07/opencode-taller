'use strict';

/* ============================================================
   DATA AUDIENCIAS — POD COMERCIAL COLOMBIA
   Audiencias diferenciadas por región + género + edad/etapa.
   No son decorativas: gobiernan estilo, tipografía, forma,
   tratamiento, layout, densidad, color y jerarquía.
   ============================================================ */

const AUD_PROFILES = {

  /* ================= COSTA CARIBE ================= */

  coste_joven_m: {
    label: "Hombres jóvenes costeños",
    region: "costa_caribe",
    genero: "masculino",
    edad: "joven",
    perfil: "Joven costeño: calle, champeta, humor rápido, identidad caribe",
    codigos: "barrio, calor, esquina, picó, mamadera de gallo, ritmo, color vivo",
    rechaza: "formalidad andina, minimalismo frío, tipografía delicada, estética corporativa",
    contexto: "camiseta de salida, parche, festival, calle, regalo entre panas",
    directiva: "Alto impacto, tipografía fuerte, color caliente, lectura inmediata",
    tipoPref: [
      "Grotesca black condensada",
      "Stencil de plantilla",
      "Custom modular geométrica"
    ],
    modoCol: [
      "Contraste duro",
      "Oscuro profundo",
      "Medio con acento"
    ],
    tratPref: [
      "HEAVY",
      "MODERN"
    ],
    formaPref: [
      "fragmentado en planos",
      "geometrizado por módulos"
    ]
  },

  coste_joven_f: {
    label: "Mujeres jóvenes costeñas",
    region: "costa_caribe",
    genero: "femenino",
    edad: "joven",
    perfil: "Joven costeña: empoderamiento caribe, frescura, estética tropical real",
    codigos: "brisa, pelo, mar, fruta, color, alegría, fuerza sin infantilización",
    rechaza: "rosa genérico, delicadeza vacía, estética importada sin territorio",
    contexto: "camiseta casual, salida, redes, emprendimiento, regalo personal",
    directiva: "Color cálido, trazo expresivo, composición viva pero limpia",
    tipoPref: [
      "Lettering brush gestual",
      "Rounded amable",
      "Sans humanista limpia"
    ],
    modoCol: [
      "Claro editorial",
      "Medio con acento",
      "Papel envejecido"
    ],
    tratPref: [
      "MODERN",
      "SOFT"
    ],
    formaPref: [
      "caligráfico de un solo trazo",
      "orgánico gestual con pincel"
    ]
  },

  coste_adulto_m: {
    label: "Hombres adultos costeños",
    region: "costa_caribe",
    genero: "masculino",
    edad: "adulto",
    perfil: "Adulto costeño: oficio, barrio, nostalgia caribe, orgullo de raíz",
    codigos: "vallenato, faena, mar, tienda, patio, trabajo, palabra empeñada",
    rechaza: "glitch juvenil, estética digital fría, minimalismo sin carácter",
    contexto: "camiseta de diario, oficio, reunión familiar, regalo de identidad",
    directiva: "Peso visual, textura cálida, emblema o escena con memoria",
    tipoPref: [
      "Slab pesada de oficio",
      "Serif clásica titulada",
      "Rounded amable"
    ],
    modoCol: [
      "Papel envejecido",
      "Contraste duro",
      "Medio con acento"
    ],
    tratPref: [
      "MODERN",
      "HEAVY"
    ],
    formaPref: [
      "tallado en bloque",
      "silueta sólida a una tinta"
    ]
  },

  coste_adulta_f: {
    label: "Mujeres adultas costeñas",
    region: "costa_caribe",
    genero: "femenino",
    edad: "adulto",
    perfil: "Adulta costeña: familia, fe popular, tradición oral, fuerza serena",
    codigos: "casa, patio, cocina, promesa, herencia, abrazo, palabra firme",
    rechaza: "brutalismo agresivo, estética urbana dura, caricatura infantil",
    contexto: "regalo familiar, camiseta cotidiana, fecha especial, memoria afectiva",
    directiva: "Calidez, composición ordenada, texto legible, emoción sin exceso",
    tipoPref: [
      "Serif clásica titulada",
      "Script de pluma",
      "Rounded amable"
    ],
    modoCol: [
      "Papel envejecido",
      "Claro editorial",
      "Medio con acento"
    ],
    tratPref: [
      "SOFT",
      "MODERN"
    ],
    formaPref: [
      "orgánico gestual con pincel",
      "caligráfico de un solo trazo"
    ]
  },

  /* ================= ANDINA ================= */

  andino_joven_m: {
    label: "Hombres jóvenes andinos",
    region: "andina",
    genero: "masculino",
    edad: "joven",
    perfil: "Joven andino: urbano, indie, sarcasmo rolo/medellinense, minimalismo frío",
    codigos: "ciudad, café, bus, ironía, noche, estudio, referencia local",
    rechaza: "tropical excesivo, color saturado sin control, estética costeña forzada",
    contexto: "camiseta urbana, salida casual, universidad, emprendimiento creativo",
    directiva: "Composición limpia, contraste controlado, lectura moderna",
    tipoPref: [
      "Sans humanista limpia",
      "Mono técnica",
      "Geométrica deconstructivista"
    ],
    modoCol: [
      "Oscuro profundo",
      "Bicolor monocromo",
      "Contraste duro"
    ],
    tratPref: [
      "MODERN",
      "HEAVY"
    ],
    formaPref: [
      "geometrizado por módulos",
      "fragmentado en planos"
    ]
  },

  andino_joven_f: {
    label: "Mujeres jóvenes andinas",
    region: "andina",
    genero: "femenino",
    edad: "joven",
    perfil: "Joven andina: aesthetic, café, botánico, minimalismo cálido",
    codigos: "montaña, café, libros, plantas, textura suave, calma",
    rechaza: "estridencia, caricatura regional, exceso decorativo",
    contexto: "camiseta casual, regalo personal, marca pequeña, uso diario",
    directiva: "Línea limpia, paleta suave, composición aireada",
    tipoPref: [
      "Serif moderna alto contraste",
      "Sans humanista limpia",
      "Script de pluma"
    ],
    modoCol: [
      "Claro editorial",
      "Bicolor monocromo",
      "Medio con acento"
    ],
    tratPref: [
      "SOFT",
      "MODERN"
    ],
    formaPref: [
      "contorno lineal calibrado",
      "orgánico gestual con pincel"
    ]
  },

  andino_adulto_m: {
    label: "Hombres adultos andinos",
    region: "andina",
    genero: "masculino",
    edad: "adulto",
    perfil: "Adulto andino: oficio tradicional, herencia paisa/rola, trabajo serio",
    codigos: "taller, herramienta, café, carretera, negocio, legado",
    rechaza: "neón, glitch, estética juvenil extrema",
    contexto: "camiseta de trabajo, regalo de gremio, identidad regional",
    directiva: "Peso de oficio, tipografía sólida, composición estable",
    tipoPref: [
      "Slab pesada de oficio",
      "Serif clásica titulada",
      "Stencil de plantilla"
    ],
    modoCol: [
      "Papel envejecido",
      "Oscuro profundo",
      "Bicolor monocromo"
    ],
    tratPref: [
      "MODERN",
      "HEAVY"
    ],
    formaPref: [
      "tallado en bloque",
      "grabado a buril con tramas"
    ]
  },

  andino_adulta_f: {
    label: "Mujeres adultas andinas",
    region: "andina",
    genero: "femenino",
    edad: "adulto",
    perfil: "Adulta andina: familia numerosa, tradición, artesanía, fe popular sobria",
    codigos: "hogar, cocina, mercado, tejido, herencia, reunión",
    rechaza: "oscuridad agresiva, confrontación visual, ironía dura",
    contexto: "regalo familiar, camiseta cotidiana, fecha especial, emprendimiento",
    directiva: "Textura amable, orden visual, texto cálido y claro",
    tipoPref: [
      "Serif clásica titulada",
      "Rounded amable",
      "Manuscrita de cuaderno"
    ],
    modoCol: [
      "Papel envejecido",
      "Claro editorial",
      "Bicolor monocromo"
    ],
    tratPref: [
      "SOFT",
      "MODERN"
    ],
    formaPref: [
      "orgánico gestual con pincel",
      "contorno lineal calibrado"
    ]
  },

  /* ================= PACÍFICO ================= */

  pacifico_raiz: {
    label: "Cultura y raíces del Pacífico",
    region: "pacifica",
    genero: "unisex",
    edad: "adulto",
    perfil: "Pacífico colombiano: mar, selva, currulao, resistencia, memoria negra",
    codigos: "río, manglar, marimba, lluvia, comunidad, canto, territorio",
    rechaza: "estética caribe brillante, turismo superficial, color neón forzado",
    contexto: "camiseta cultural, identidad territorial, evento comunitario",
    directiva: "Textura orgánica, tonos tierra/mar, composición profunda",
    tipoPref: [
      "Serif clásica titulada",
      "Manuscrita de cuaderno",
      "Sans humanista limpia"
    ],
    modoCol: [
      "Oscuro profundo",
      "Papel envejecido",
      "Medio con acento"
    ],
    tratPref: [
      "SOFT",
      "MODERN"
    ],
    formaPref: [
      "manchado acuoso",
      "orgánico gestual con pincel"
    ]
  },

  /* ================= LLANOS ================= */

  llanos_identidad: {
    label: "Cultura e identidad llanera",
    region: "llanos",
    genero: "unisex",
    edad: "adulto",
    perfil: "Llano colombiano: horizonte, ganado, joropo, trabajo recio",
    codigos: "sabana, caballo, arpa, cuero, sol, camino, faena",
    rechaza: "estética urbana digital, minimalismo frío, color pastel artificial",
    contexto: "camiseta regional, feria, identidad llanera, regalo de tierra",
    directiva: "Silueta fuerte, paleta tierra, lectura amplia",
    tipoPref: [
      "Slab pesada de oficio",
      "Serif clásica titulada",
      "Rounded amable"
    ],
    modoCol: [
      "Papel envejecido",
      "Contraste duro",
      "Medio con acento"
    ],
    tratPref: [
      "MODERN",
      "HEAVY"
    ],
    formaPref: [
      "silueta sólida a una tinta",
      "tallado en bloque"
    ]
  },

  /* ================= AMAZONÍA ================= */

  amazonia_territorio: {
    label: "Cultura y territorio amazónico",
    region: "amazonia",
    genero: "unisex",
    edad: "adulto",
    perfil: "Amazonía colombiana: selva, río, saberes, biodiversidad viva",
    codigos: "selva, río, hoja, animal, comunidad, origen, agua",
    rechaza: "exotismo turístico, caricatura indígena, verde genérico",
    contexto: "camiseta cultural, identidad ambiental, recuerdo territorial",
    directiva: "Composición orgánica, detalle natural, paleta selva/río",
    tipoPref: [
      "Manuscrita de cuaderno",
      "Sans humanista limpia",
      "Serif clásica titulada"
    ],
    modoCol: [
      "Oscuro profundo",
      "Papel envejecido",
      "Claro editorial"
    ],
    tratPref: [
      "SOFT",
      "MODERN"
    ],
    formaPref: [
      "manchado acuoso",
      "contorno lineal calibrado"
    ]
  },

  /* ================= INFANTIL NACIONAL ================= */

  infantil_col: {
    label: "Niños y niñas de Colombia",
    region: "nacional",
    genero: "unisex",
    edad: "infantil",
    perfil: "Infantil colombiano: juego, fauna, color, ternura sin violencia",
    codigos: "animales, cuento, escuela, cumpleaños, juego, colores vivos",
    rechaza: "oscuridad, violencia, texto denso, simbolismo adulto",
    contexto: "camiseta infantil, cumpleaños, colegio, regalo familiar",
    directiva: "Formas amables, lectura fácil, color limpio, cero amenaza",
    tipoPref: [
      "Rounded amable",
      "Manuscrita de cuaderno",
      "Sans humanista limpia"
    ],
    modoCol: [
      "Claro editorial",
      "Medio con acento"
    ],
    tratPref: [
      "SOFT"
    ],
    formaPref: [
      "orgánico gestual con pincel",
      "manchado acuoso"
    ]
  },

  /* ================= UNISEX NACIONAL ================= */

  unisex_nacional: {
    label: "Público colombiano unisex",
    region: "nacional",
    genero: "unisex",
    edad: "amplia",
    perfil: "Unisex Colombia: identidad amplia, legible, sin regionalismo forzado",
    codigos: "país, biodiversidad, humor compartido, orgullo común",
    rechaza: "política divisiva, regionalismo excluyente, cliché turístico",
    contexto: "camiseta de venta amplia, regalo general, uso diario",
    directiva: "Claridad, equilibrio, legibilidad amplia",
    tipoPref: [
      "Sans humanista limpia",
      "Serif moderna alto contraste",
      "Rounded amable"
    ],
    modoCol: [
      "Contraste duro",
      "Claro editorial",
      "Bicolor monocromo"
    ],
    tratPref: [
      "MODERN",
      "SOFT"
    ],
    formaPref: [
      "silueta sólida a una tinta",
      "contorno lineal calibrado"
    ]
  },

  /* ================= GLOBAL EN (3, sin repetición) ================= */
  global_young_en: {
    label: "Global Youth 18-34",
    region: "global",
    genero: "unisex",
    edad: "18-34",
    perfil: "Global young adult: meme-smart, minimal, giftable",
    codigos: "relatable, hobby, fandom, side hustle, self-care",
    rechaza: "local slang, regional politics, untranslatable puns",
    contexto: "etsy gift, everyday tee, dorm, street",
    directiva: "Clean read, strong hook, one idea per design",
    tipoPref: ["Sans humanista limpia", "Grotesca black condensada", "Rounded amable"],
    modoCol: ["Contraste duro", "Claro editorial"],
    tratPref: ["MODERN"],
    formaPref: ["silueta sólida a una tinta", "geometrizado por módulos"]
  },
  global_adult_en: {
    label: "Global Adult 35-55",
    region: "global",
    genero: "unisex",
    edad: "35-55",
    perfil: "Global adult: job, family, proud hobby, clean humor",
    codigos: "profession, dad/mom life, fishing, gym, vintage",
    rechaza: "edgy teen irony, clutter, tiny text",
    contexto: "gift for dad/mom, work pride, weekend",
    directiva: "Trustworthy, legible, warm",
    tipoPref: ["Serif clásica titulada", "Slab pesada de oficio", "Sans humanista limpia"],
    modoCol: ["Papel envejecido", "Claro editorial"],
    tratPref: ["MODERN", "SOFT"],
    formaPref: ["tallado en bloque", "silueta sólida a una tinta"]
  },
  global_family_en: {
    label: "Global Family — gift",
    region: "global",
    genero: "unisex",
    edad: "todas",
    perfil: "Matching family, milestones, pets",
    codigos: "family, matching, milestone, pet, memory",
    rechaza: "dark irony, politics, scary",
    contexto: "family gift, reunion, holiday",
    directiva: "Warm, safe, readable at distance",
    tipoPref: ["Rounded amable", "Sans humanista limpia", "Lettering brush gestual"],
    modoCol: ["Claro editorial", "Medio con acento"],
    tratPref: ["SOFT"],
    formaPref: ["orgánico gestual con pincel", "contorno lineal calibrado"]
  },

  /* ================= GLOBAL ES (3) ================= */
  global_joven_es: {
    label: "Global joven 18-34",
    region: "global_es",
    genero: "unisex",
    edad: "18-34",
    perfil: "Joven hispano global: neutro, sin regionalismos",
    codigos: "humor sano, hobby, música, superación",
    rechaza: "modismos de un solo país, política local",
    contexto: "regalo, uso diario, redes",
    directiva: "Neutro, claro, una idea por diseño",
    tipoPref: ["Sans humanista limpia", "Grotesca black condensada", "Rounded amable"],
    modoCol: ["Contraste duro", "Claro editorial"],
    tratPref: ["MODERN"],
    formaPref: ["silueta sólida a una tinta", "geometrizado por módulos"]
  },
  global_adulto_es: {
    label: "Global adulto 35-55",
    region: "global_es",
    genero: "unisex",
    edad: "35-55",
    perfil: "Adulto hispano: oficio, familia, orgullo",
    codigos: "oficio, papá/mamá, pesca, gym, vintage",
    rechaza: "ironía juvenil, saturación, microtexto",
    contexto: "regalo papá/mamá, orgullo laboral",
    directiva: "Confiable, legible, cálido",
    tipoPref: ["Serif clásica titulada", "Slab pesada de oficio", "Sans humanista limpia"],
    modoCol: ["Papel envejecido", "Claro editorial"],
    tratPref: ["MODERN", "SOFT"],
    formaPref: ["tallado en bloque", "silueta sólida a una tinta"]
  },
  global_familia_es: {
    label: "Global familia — regalo",
    region: "global_es",
    genero: "unisex",
    edad: "todas",
    perfil: "Familia, hitos, mascotas",
    codigos: "familia, hito, mascota, memoria",
    rechaza: "ironía oscura, política, miedo",
    contexto: "regalo familiar, reencuentro",
    directiva: "Cálido, seguro, legible",
    tipoPref: ["Rounded amable", "Sans humanista limpia", "Lettering brush gestual"],
    modoCol: ["Claro editorial", "Medio con acento"],
    tratPref: ["SOFT"],
    formaPref: ["orgánico gestual con pincel", "contorno lineal calibrado"]
  },

  /* ================= GOSPEL (3 ES + 3 EN, universales) ================= */
  gospel_joven_fe: {
    label: "Gospel joven 16-28 — fe",
    region: "universal_es",
    genero: "unisex",
    edad: "16-28",
    perfil: "Joven cristiano: identidad en Cristo, adoración, pureza",
    codigos: "gracia, cruz, luz, adoración, palabra",
    rechaza: "prosperidad mágica, decretos, esoterismo, vanidad",
    contexto: "camiseta ministerio, campamento, regalo iglesia",
    directiva: "Trinitario y cristocéntrico, texto con peso real",
    tipoPref: ["Sans humanista limpia", "Grotesca black condensada", "Lettering brush gestual"],
    modoCol: ["Contraste duro", "Claro editorial"],
    tratPref: ["MODERN"],
    formaPref: ["silueta sólida a una tinta", "contorno lineal calibrado"]
  },
  gospel_adulto_fe: {
    label: "Gospel adulto 29-55 — fe",
    region: "universal_es",
    genero: "unisex",
    edad: "29-55",
    perfil: "Adulto cristiano: pacto, palabra, descanso",
    codigos: "pacto, promesa, reposo, reino",
    rechaza: "herejía, santos mediadores, ángeles como centro",
    contexto: "servicio, familia fe, regalo congregación",
    directiva: "Solemne sin dureza, legible",
    tipoPref: ["Serif clásica titulada", "Slab pesada de oficio", "Sans humanista limpia"],
    modoCol: ["Papel envejecido", "Claro editorial"],
    tratPref: ["MODERN", "SOFT"],
    formaPref: ["tallado en bloque", "silueta sólida a una tinta"]
  },
  gospel_familia_fe: {
    label: "Gospel familia — fe",
    region: "universal_es",
    genero: "unisex",
    edad: "todas",
    perfil: "Familia en la fe, kids con verdad simple",
    codigos: "familia, hijos, casa sobre la roca",
    rechaza: "miedo, oscuridad, confusión doctrinal",
    contexto: "familia, escuela dominical, hogar",
    directiva: "Tierno y verdadero, cero amenaza",
    tipoPref: ["Rounded amable", "Sans humanista limpia", "Manuscrita de cuaderno"],
    modoCol: ["Claro editorial", "Medio con acento"],
    tratPref: ["SOFT"],
    formaPref: ["orgánico gestual con pincel", "manchado acuoso"]
  },
  gospel_youth_faith: {
    label: "Gospel Youth 16-28 — faith",
    region: "universal_en",
    genero: "unisex",
    edad: "16-28",
    perfil: "Young believer: identity in Christ",
    codigos: "grace, cross, light, worship, word",
    rechaza: "prosperity magic, decrees, esotericism",
    contexto: "ministry tee, camp, church gift",
    directiva: "Trinitarian, Christ-centered",
    tipoPref: ["Sans humanista limpia", "Grotesca black condensada", "Lettering brush gestual"],
    modoCol: ["Contraste duro", "Claro editorial"],
    tratPref: ["MODERN"],
    formaPref: ["silueta sólida a una tinta", "contorno lineal calibrado"]
  },
  gospel_adult_faith: {
    label: "Gospel Adult 29-55 — faith",
    region: "universal_en",
    genero: "unisex",
    edad: "29-55",
    perfil: "Adult believer: covenant, word, rest",
    codigos: "covenant, promise, rest, kingdom",
    rechaza: "heresy, mediators, angel-centered",
    contexto: "service, family faith",
    directiva: "Solemn yet warm, legible",
    tipoPref: ["Serif clásica titulada", "Slab pesada de oficio", "Sans humanista limpia"],
    modoCol: ["Papel envejecido", "Claro editorial"],
    tratPref: ["MODERN", "SOFT"],
    formaPref: ["tallado en bloque", "silueta sólida a una tinta"]
  },
  gospel_family_faith: {
    label: "Gospel Family — faith",
    region: "universal_en",
    genero: "unisex",
    edad: "all",
    perfil: "Family in faith, kids simple truth",
    codigos: "family, kids, house on rock",
    rechaza: "fear, darkness, doctrinal confusion",
    contexto: "family, sunday school, home",
    directiva: "Tender and true",
    tipoPref: ["Rounded amable", "Sans humanista limpia", "Manuscrita de cuaderno"],
    modoCol: ["Claro editorial", "Medio con acento"],
    tratPref: ["SOFT"],
    formaPref: ["orgánico gestual con pincel", "manchado acuoso"]
  }
};

/* ============================================================
   GOSPEL — AUDIENCIAS CANÓNICAS
   Los perfiles antiguos se conservan por compatibilidad con memorias,
   preferencias y bancos existentes. La UI nueva usa estos siete IDs.
   Edad, identidad y dirección artística son dimensiones separadas.
   ============================================================ */
Object.assign(AUD_PROFILES, {
  gospel_hombre: {
    label: "Hombre cristiano",
    region: "universal",
    genero: "masculino",
    edad: "todas",
    perfil: "Audiencia masculina cristiana; adaptar al concepto y edad concreta sin estereotipos.",
    codigos: "fe, identidad, comunidad, vida cotidiana, discipulado",
    rechaza: "estereotipos de masculinidad, promesas mágicas, confusión doctrinal",
    contexto: "uso personal, comunidad, evento o regalo",
    directiva: "Diseñar para público masculino diferenciando la ejecución (forma, color, ornamento, tipografía) según los CONTROLES POR AUDIENCIA; el concepto y el mensaje no cambian, y sin caer en clichés de agresividad.",
    tipoPref: ["Sans humanista limpia", "Serif clásica titulada", "Grotesca black condensada"],
    modoCol: ["Contraste duro", "Claro editorial", "Bicolor monocromo"],
    tratPref: ["MODERN", "HEAVY", "SOFT"],
    formaPref: ["silueta sólida a una tinta", "contorno lineal calibrado"]
  },
  gospel_mujer: {
    label: "Mujer cristiana",
    region: "universal",
    genero: "femenino",
    edad: "todas",
    perfil: "Audiencia femenina cristiana; adaptar al concepto y edad concreta sin estereotipos.",
    codigos: "fe, identidad, comunidad, vida cotidiana, discipulado",
    rechaza: "estereotipos de feminidad, paleta rosa automática, confusión doctrinal",
    contexto: "uso personal, comunidad, evento o regalo",
    directiva: "Diseñar para público femenino diferenciando la ejecución (forma, color, ornamento, tipografía) según los CONTROLES POR AUDIENCIA; el concepto y el mensaje no cambian, y sin caer en clichés de delicadeza ni rosa por defecto.",
    tipoPref: ["Serif moderna alto contraste", "Sans humanista limpia", "Hand-Drawn"],
    modoCol: ["Claro editorial", "Medio con acento", "Bicolor monocromo"],
    tratPref: ["MODERN", "SOFT", "HEAVY"],
    formaPref: ["contorno lineal calibrado", "orgánico gestual con pincel"]
  },
  gospel_infantil: {
    label: "Infantil cristiana",
    region: "universal",
    genero: "infantil",
    edad: "infantil",
    perfil: "Niños y niñas; verdad bíblica clara y tratamiento adecuado a la edad.",
    codigos: "familia, historias bíblicas, esperanza, aprendizaje",
    rechaza: "miedo, violencia gráfica, complejidad ilegible, confusión doctrinal",
    contexto: "familia, escuela dominical, regalo o actividad infantil",
    directiva: "Formas claras, lectura sencilla y complejidad visual apropiada a la edad.",
    tipoPref: ["Kids Storybook", "Rounded amable", "Sans humanista limpia"],
    modoCol: ["Claro editorial", "Medio con acento"],
    tratPref: ["SOFT", "MODERN"],
    formaPref: ["orgánico gestual con pincel", "silueta sólida a una tinta"]
  },
  gospel_familia: {
    label: "Familia cristiana",
    region: "universal",
    genero: "familia",
    edad: "mixta",
    perfil: "Familia cristiana; lectura compartida entre edades.",
    codigos: "familia, hogar, fe compartida, cuidado, comunidad",
    rechaza: "miedo, exclusión, jerarquía ilegible, confusión doctrinal",
    contexto: "regalo familiar, celebración, hogar o comunidad",
    directiva: "Composición legible para distintas edades; evitar infantilizar toda la pieza.",
    tipoPref: ["Rounded amable", "Sans humanista limpia", "Serif clásica titulada"],
    modoCol: ["Claro editorial", "Medio con acento"],
    tratPref: ["SOFT", "MODERN"],
    formaPref: ["contorno lineal calibrado", "orgánico gestual con pincel"]
  },
  gospel_pareja: {
    label: "Parejas cristianas",
    region: "universal",
    genero: "pareja",
    edad: "adulto",
    perfil: "Parejas y matrimonios cristianos; el concepto determina el tono relacional.",
    codigos: "compromiso, cuidado, compañerismo, pacto",
    rechaza: "suposiciones doctrinales no seleccionadas, clichés románticos obligatorios",
    contexto: "regalo de pareja, aniversario o uso coordinado",
    directiva: "Diseñar para dos personas cuando el concepto lo solicite; evitar duplicar elementos sin propósito.",
    tipoPref: ["Serif clásica titulada", "Sans humanista limpia", "Hand-Drawn"],
    modoCol: ["Claro editorial", "Bicolor monocromo"],
    tratPref: ["SOFT", "MODERN"],
    formaPref: ["contorno lineal calibrado", "orgánico gestual con pincel"]
  },
  gospel_joven_adulto: {
    label: "Cristianos jóvenes y adultos",
    region: "universal",
    genero: "unisex",
    edad: "16-55",
    perfil: "Jóvenes y adultos cristianos; audiencia intergeneracional adulta sin segmentación por género.",
    codigos: "fe, identidad en Cristo, palabra, adoración, discipulado, vida cotidiana",
    rechaza: "estereotipos generacionales, confusión doctrinal, clichés juveniles o adultos impuestos",
    contexto: "uso personal, comunidad, ministerio, evento o regalo",
    directiva: "Equilibrar códigos contemporáneos y legibilidad madura; no infantilizar ni imponer una estética juvenil o solemne.",
    tipoPref: ["Sans humanista limpia", "Serif clásica titulada", "Grotesca black condensada"],
    modoCol: ["Contraste duro", "Claro editorial", "Bicolor monocromo"],
    tratPref: ["MODERN", "SOFT", "HEAVY"],
    formaPref: ["contorno lineal calibrado", "silueta sólida a una tinta"]
  },
  gospel_comunidad: {
    label: "Comunidad cristiana / unisex",
    region: "universal",
    genero: "unisex",
    edad: "todas",
    perfil: "Comunidad, congregación, grupos y diseños intencionalmente unisex.",
    codigos: "unidad, adoración, servicio, comunidad, fe compartida",
    rechaza: "marcadores de género no solicitados, confusión doctrinal",
    contexto: "congregación, evento, ministerio, grupo o uso personal",
    directiva: "Solución adaptable a públicos mixtos; unisex es una elección explícita, no un fallback.",
    tipoPref: ["Sans humanista limpia", "Serif clásica titulada", "Grotesca black condensada"],
    modoCol: ["Contraste duro", "Claro editorial", "Bicolor monocromo"],
    tratPref: ["MODERN", "SOFT", "HEAVY"],
    formaPref: ["silueta sólida a una tinta", "contorno lineal calibrado"]
  }
});

/* Las nuevas audiencias heredan preferencias visuales deliberadas.
   Se agregan antes de exportar, sin eliminar las claves legacy. */

/* ============================================================
   COLOMBIA — AUDIENCIAS POR PERSONA, NO POR REGIÓN
   Hombre / mujer / niño y, dentro de adultos, joven vs adulto. La región (costa, andina,
   pacífica...) ya la pone el selector de región y el territorio creativo: no se repite aquí.
   Los ids viejos (coste_*, andino_*, pacifico_raiz...) siguen existiendo como alias.
   ============================================================ */
const _unionLista = function (a, b) { return Array.from(new Set((a || []).concat(b || []))); };
const _heredarPrefs = function (ids) {
  const out = { tipoPref: [], modoCol: [], tratPref: [], formaPref: [] };
  ids.forEach(function (id) { const o = AUD_PROFILES[id]; if (!o) return; Object.keys(out).forEach(function (k) { out[k] = _unionLista(out[k], o[k]); }); });
  return out;
};
const COL_PERSONAS = {
  col_hombre_joven: { de: ["coste_joven_m", "andino_joven_m"], label: "Hombres jóvenes (18–30)", genero: "masculino", edad: "joven",
    perfil: "Hombre joven colombiano: calle, música, parche, humor y actitud propia, sin cliché regional",
    codigos: "parche, barrio, música urbana, fútbol, moto, rebusque, humor, color fuerte",
    rechaza: "estética corporativa, nostalgia solemne, decoración delicada, importado sin raíz",
    contexto: "camiseta de salida, parche, calle, festival, regalo entre panas",
    directiva: "Alto impacto, tipografía fuerte, lectura inmediata, actitud" },
  col_hombre_adulto: { de: ["coste_adulto_m", "andino_adulto_m"], label: "Hombres adultos (30+)", genero: "masculino", edad: "adulto",
    perfil: "Hombre adulto colombiano: oficio, familia, raíz, orgullo tranquilo",
    codigos: "oficio, domingo, fútbol, carro viejo, finca, palabra empeñada, herencia",
    rechaza: "modas pasajeras, ruido visual, humor adolescente, estética hipster",
    contexto: "camiseta de trabajo, domingo en familia, regalo del Día del Padre, asado",
    directiva: "Sobriedad con carácter, buena lectura, tonos terrosos, objeto con historia" },
  col_mujer_joven: { de: ["coste_joven_f", "andino_joven_f"], label: "Mujeres jóvenes (18–30)", genero: "femenino", edad: "joven",
    perfil: "Mujer joven colombiana: fuerza, frescura y autenticidad, sin infantilizar",
    codigos: "color, risa, amigas, pelo, flores, emprendimiento, calle, fuerza",
    rechaza: "rosa genérico, delicadeza vacía, sexualización, cliché de princesa",
    contexto: "camiseta casual, salida, redes, emprendimiento, regalo personal",
    directiva: "Color vivo, trazo expresivo, composición viva pero limpia" },
  col_mujer_adulta: { de: ["coste_adulta_f", "andino_adulta_f"], label: "Mujeres adultas (30+)", genero: "femenino", edad: "adulto",
    perfil: "Mujer adulta colombiana: familia, trabajo, fe y calidez con carácter",
    codigos: "casa, cocina, flores, tejido, trabajo, memoria, tradición, fe",
    rechaza: "estridencia, humor soez, minimalismo frío, rosa cliché",
    contexto: "regalo del Día de la Madre, trabajo, encuentro familiar, uso diario",
    directiva: "Calidez, buena lectura, detalle artesanal, color armónico" }
};
Object.keys(COL_PERSONAS).forEach(function (id) {
  const c = COL_PERSONAS[id]; const h = _heredarPrefs(c.de);
  AUD_PROFILES[id] = { label: c.label, region: "nacional", genero: c.genero, edad: c.edad, perfil: c.perfil, codigos: c.codigos, rechaza: c.rechaza,
    contexto: c.contexto, directiva: c.directiva, tipoPref: h.tipoPref.slice(0, 4), modoCol: h.modoCol.slice(0, 4), tratPref: h.tratPref.slice(0, 3), formaPref: h.formaPref.slice(0, 4) };
});
AUD_PROFILES.unisex_nacional.label = "Público general / familia";

/* ============================================================
   MERCADOS GLOBALES (español neutro e inglés): mismas 6 personas que Colombia, sin regionalismos.
   hombre/mujer × joven/adulto + niños + familia. Los ids viejos joven/adulto siguen válidos pero ocultos.
   ============================================================ */
const GLOBAL_PERSONAS = {
  glob_hombre_joven_es: { col: "col_hombre_joven", lang: "es", label: "Hombres jóvenes (18–34)", genero: "masculino", edad: "18-34", region: "global_es",
    perfil: "Hombre joven hispano global: parche, música, deporte y humor sin regionalismos",
    codigos: "amigos, música, deporte, gym, moto, videojuegos, humor, superación", rechaza: "modismos de un solo país, política local, solemnidad, decoración delicada",
    contexto: "regalo, uso diario, redes, salida con amigos", directiva: "Neutro, de impacto, lectura inmediata, una idea por diseño" },
  glob_hombre_adulto_es: { col: "col_hombre_adulto", lang: "es", label: "Hombres adultos (35–55)", genero: "masculino", edad: "35-55", region: "global_es",
    perfil: "Hombre adulto hispano global: oficio, familia y afición con orgullo tranquilo",
    codigos: "trabajo, familia, pesca, taller, fútbol, carro, asado, herencia", rechaza: "ironía adolescente, ruido visual, letra diminuta, modas pasajeras",
    contexto: "regalo para papá, orgullo de oficio, fin de semana", directiva: "Sobrio, legible, cálido, objeto con historia" },
  glob_mujer_joven_es: { col: "col_mujer_joven", lang: "es", label: "Mujeres jóvenes (18–34)", genero: "femenino", edad: "18-34", region: "global_es",
    perfil: "Mujer joven hispana global: fuerza, frescura y autenticidad sin infantilizar",
    codigos: "amigas, color, risa, flores, emprendimiento, viajes, música, autocuidado", rechaza: "rosa genérico, delicadeza vacía, sexualización, modismos de un solo país",
    contexto: "regalo, uso diario, redes, salida", directiva: "Neutro, color vivo, trazo expresivo, composición limpia" },
  glob_mujer_adulta_es: { col: "col_mujer_adulta", lang: "es", label: "Mujeres adultas (35–55)", genero: "femenino", edad: "35-55", region: "global_es",
    perfil: "Mujer adulta hispana global: familia, trabajo y calidez con carácter",
    codigos: "casa, cocina, flores, tejido, trabajo, memoria, viajes, fe", rechaza: "estridencia, humor soez, minimalismo frío, rosa cliché",
    contexto: "regalo para mamá, uso diario, encuentro familiar", directiva: "Cálido, legible, detalle artesanal, color armónico" },
  glob_ninos_es: { col: "infantil_col", lang: "es", label: "Niños y niñas", genero: "unisex", edad: "infantil", region: "global_es",
    perfil: "Infantil hispano global: juego, animales, color y ternura sin violencia",
    codigos: "animales, cuento, escuela, cumpleaños, juego, colores vivos", rechaza: "oscuridad, violencia, texto denso, simbolismo adulto",
    contexto: "camiseta infantil, cumpleaños, colegio, regalo familiar", directiva: "Formas amables, lectura fácil, color limpio, cero amenaza" },
  glob_man_young_en: { col: "col_hombre_joven", lang: "en", label: "Young men (18–34)", genero: "masculino", edad: "18-34", region: "global",
    perfil: "Young global man: friends, music, sport and humor with attitude",
    codigos: "friends, music, sport, gym, bikes, gaming, humor, hustle", rechaza: "corporate polish, solemn nostalgia, delicate decoration, local politics",
    contexto: "gift, daily wear, social, nights out", directiva: "High impact, bold type, instant read, one idea per design" },
  glob_man_adult_en: { col: "col_hombre_adulto", lang: "en", label: "Adult men (35–55)", genero: "masculino", edad: "35-55", region: "global",
    perfil: "Adult global man: craft, family and proud hobbies, quiet confidence",
    codigos: "work, family, fishing, garage, sports, truck, barbecue, legacy", rechaza: "teen irony, clutter, tiny text, passing trends",
    contexto: "gift for dad, work pride, weekend", directiva: "Trustworthy, legible, warm, an object with history" },
  glob_woman_young_en: { col: "col_mujer_joven", lang: "en", label: "Young women (18–34)", genero: "femenino", edad: "18-34", region: "global",
    perfil: "Young global woman: strength, freshness and authenticity without being infantilized",
    codigos: "friends, color, laughter, flowers, side hustle, travel, music, self-care", rechaza: "generic pink, empty delicacy, sexualization, princess cliché",
    contexto: "gift, daily wear, social, nights out", directiva: "Vivid color, expressive line, clean lively composition" },
  glob_woman_adult_en: { col: "col_mujer_adulta", lang: "en", label: "Adult women (35–55)", genero: "femenino", edad: "35-55", region: "global",
    perfil: "Adult global woman: family, work and warmth with character",
    codigos: "home, kitchen, flowers, knitting, work, memory, travel, faith", rechaza: "loudness, crude humor, cold minimalism, pink cliché",
    contexto: "gift for mom, daily wear, family gatherings", directiva: "Warm, legible, handmade detail, harmonious color" },
  glob_kids_en: { col: "infantil_col", lang: "en", label: "Kids", genero: "unisex", edad: "infantil", region: "global",
    perfil: "Global kids: play, animals, color and tenderness without violence",
    codigos: "animals, storybook, school, birthday, play, bright colors", rechaza: "darkness, violence, dense text, adult symbolism",
    contexto: "kids tee, birthday, school, family gift", directiva: "Friendly shapes, easy reading, clean color, zero threat" }
};
Object.keys(GLOBAL_PERSONAS).forEach(function (id) {
  const g = GLOBAL_PERSONAS[id]; const base = AUD_PROFILES[g.col];
  AUD_PROFILES[id] = { label: g.label, region: g.region, genero: g.genero, edad: g.edad, perfil: g.perfil, codigos: g.codigos, rechaza: g.rechaza,
    contexto: g.contexto, directiva: g.directiva, tipoPref: base.tipoPref.slice(), modoCol: base.modoCol.slice(), tratPref: base.tratPref.slice(), formaPref: base.formaPref.slice() };
});
AUD_PROFILES.global_familia_es.label = "Familia / público general";
AUD_PROFILES.global_family_en.label = "Family / general audience";
const GLOBAL_ES_LISTA = ["glob_hombre_joven_es", "glob_hombre_adulto_es", "glob_mujer_joven_es", "glob_mujer_adulta_es", "glob_ninos_es", "global_familia_es"];
const GLOBAL_EN_LISTA = ["glob_man_young_en", "glob_man_adult_en", "glob_woman_young_en", "glob_woman_adult_en", "glob_kids_en", "global_family_en"];
/* Cada audiencia vieja (joven/adulto sin género) se lee como las dos personas que la reemplazan. */
const AUD_GLOBAL_EXPANDIDAS = {
  global_joven_es: ["glob_hombre_joven_es", "glob_mujer_joven_es"], global_adulto_es: ["glob_hombre_adulto_es", "glob_mujer_adulta_es"],
  global_young_en: ["glob_man_young_en", "glob_woman_young_en"], global_adult_en: ["glob_man_adult_en", "glob_woman_adult_en"],
  gospel_hombre: ["gospel_hombre_joven", "gospel_hombre_adulto"], gospel_mujer: ["gospel_mujer_joven", "gospel_mujer_adulta"]
  /* gospel_joven_adulto sigue visible como opción mixta (unisex): no se expande */
};

/* ============================================================
   GOSPEL (ES/EN): las mismas personas que el resto de mercados, con lo propio de la fe.
   hombre/mujer × joven/adulto + niños + familia, y dos grupos que solo existen en Gospel: pareja y comunidad.
   gospel_hombre, gospel_mujer y gospel_joven_adulto siguen siendo válidos pero ocultos.
   ============================================================ */
const GOSPEL_PERSONAS = {
  gospel_hombre_joven: { de: "gospel_hombre", label: "Hombres jóvenes en la fe (16–30)", genero: "masculino", edad: "16-30",
    perfil: "Joven cristiano: identidad en Cristo, propósito, lucha y comunidad; energía sin estereotipo de macho",
    codigos: "identidad, propósito, tentación y victoria, adoración, amistad, discipulado, música",
    rechaza: "estereotipos de masculinidad, promesas mágicas, confusión doctrinal, tono de sermón",
    contexto: "uso personal, grupo de jóvenes, evento, regalo entre amigos",
    directiva: "Diseñar para hombre joven creyente: ejecución directa y contemporánea (forma, color, ornamento, tipografía) según los CONTROLES POR AUDIENCIA; el concepto y el mensaje no cambian y sin cliché de iglesia.",
    estilos: ["Minimal Modern", "Hand-Drawn", "Grabado / Linóleo", "Brutalist", "Retro 70s", "Collage Cut-Paper", "Vintage Desgastado"] },
  gospel_hombre_adulto: { de: "gospel_hombre", label: "Hombres adultos en la fe (31+)", genero: "masculino", edad: "31-60",
    perfil: "Hombre cristiano adulto: paternidad, trabajo, perseverancia, liderazgo servicial y fe probada",
    codigos: "familia, trabajo, perseverancia, paternidad, oración, servicio, fidelidad",
    rechaza: "estereotipos de masculinidad, promesas mágicas, confusión doctrinal, estética adolescente",
    contexto: "uso personal, iglesia, regalo para papá, grupo de hombres",
    directiva: "Diseñar para hombre adulto creyente: sobrio, legible y con peso; ejecución según los CONTROLES POR AUDIENCIA; el concepto y el mensaje no cambian.",
    estilos: ["Grabado / Linóleo", "Vintage Desgastado", "Folk Popular", "Hand-Drawn", "Minimal Modern", "Vitral / Mosaico"] },
  gospel_mujer_joven: { de: "gospel_mujer", label: "Mujeres jóvenes en la fe (16–30)", genero: "femenino", edad: "16-30",
    perfil: "Joven cristiana: identidad, valor, propósito y comunidad; frescura sin infantilizar",
    codigos: "identidad, valor, propósito, amistad, adoración, oración, creatividad",
    rechaza: "estereotipos de feminidad, paleta rosa automática, confusión doctrinal, tono de sermón",
    contexto: "uso personal, grupo de jóvenes, evento, regalo entre amigas",
    directiva: "Diseñar para mujer joven creyente: ejecución viva y actual (forma, color, ornamento, tipografía) según los CONTROLES POR AUDIENCIA; el concepto y el mensaje no cambian.",
    estilos: ["Hand-Drawn", "Minimal Modern", "Collage Cut-Paper", "Acuarela Suelta", "Retro 70s", "Grabado / Linóleo"] },
  gospel_mujer_adulta: { de: "gospel_mujer", label: "Mujeres adultas en la fe (31+)", genero: "femenino", edad: "31-60",
    perfil: "Mujer cristiana adulta: oración, familia, ministerio y fe cotidiana con calidez y firmeza",
    codigos: "oración, familia, hospitalidad, ministerio, fidelidad, esperanza, vida cotidiana",
    rechaza: "estereotipos de feminidad, paleta rosa automática, confusión doctrinal, estridencia",
    contexto: "uso personal, iglesia, regalo para mamá, grupo de mujeres",
    directiva: "Diseñar para mujer adulta creyente: cálido, legible y con detalle artesanal; ejecución según los CONTROLES POR AUDIENCIA; el concepto y el mensaje no cambian.",
    estilos: ["Folk Popular", "Hand-Drawn", "Vintage Desgastado", "Acuarela Suelta", "Grabado / Linóleo", "Bordado / Puntada"] }
};
Object.keys(GOSPEL_PERSONAS).forEach(function (id) {
  const g = GOSPEL_PERSONAS[id]; const b = AUD_PROFILES[g.de];
  AUD_PROFILES[id] = { label: g.label, region: "universal", genero: g.genero, edad: g.edad, perfil: g.perfil, codigos: g.codigos, rechaza: g.rechaza,
    contexto: g.contexto, directiva: g.directiva, tipoPref: b.tipoPref.slice(), modoCol: b.modoCol.slice(), tratPref: b.tratPref.slice(), formaPref: b.formaPref.slice() };
});
const GOSPEL_LISTA = ["gospel_hombre_joven", "gospel_hombre_adulto", "gospel_mujer_joven", "gospel_mujer_adulta", "gospel_joven_adulto", "gospel_infantil", "gospel_familia", "gospel_pareja", "gospel_comunidad"];

const AUD_NAMES = Object.keys(AUD_PROFILES);



/* ============================================================
   COMPATIBILIDAD POR REGIÓN
   ============================================================ */

const COL_LISTA = [
    "col_hombre_joven",
    "col_hombre_adulto",
    "col_mujer_joven",
    "col_mujer_adulta",
    "infantil_col",
    "unisex_nacional"
  ];

const REGION_AUDIENCES = {
  todas: COL_LISTA,
  costa_caribe: COL_LISTA,
  andina: COL_LISTA,
  pacifica: COL_LISTA,
  llanos: COL_LISTA,
  amazonia: COL_LISTA,
  barranquilla: COL_LISTA,
  paisa: COL_LISTA,
  rolo: COL_LISTA,
  global: GLOBAL_EN_LISTA,
  global_es: GLOBAL_ES_LISTA,
  universal_es: [
    "gospel_joven_fe",
    "gospel_adulto_fe",
    "gospel_familia_fe"
  ],
  universal_en: [
    "gospel_youth_faith",
    "gospel_adult_faith",
    "gospel_family_faith"
  ],
  us: GLOBAL_EN_LISTA,
  uk: GLOBAL_EN_LISTA,
  ca: GLOBAL_EN_LISTA,
  au: GLOBAL_EN_LISTA
};

/* ============================================================
   PREFERENCIAS DE DECISIÓN VISUAL POR AUDIENCIA
   ============================================================ */

const AUD_HIERARCHY_PREF = {
  coste_joven_m: ["TEXTO_DOMINANTE", "SOLO_TEXTO"],
  coste_joven_f: ["BALANCEADO", "TEXTO_DOMINANTE"],
  coste_adulto_m: ["OBJETO_DOMINANTE", "BALANCEADO"],
  coste_adulta_f: ["BALANCEADO", "TEXTO_DOMINANTE"],
  andino_joven_m: ["TEXTO_DOMINANTE", "SOLO_TEXTO"],
  andino_joven_f: ["BALANCEADO", "TEXTO_DOMINANTE"],
  andino_adulto_m: ["OBJETO_DOMINANTE", "BALANCEADO"],
  andino_adulta_f: ["BALANCEADO", "TEXTO_DOMINANTE"],
  pacifico_raiz: ["OBJETO_DOMINANTE", "BALANCEADO"],
  llanos_identidad: ["OBJETO_DOMINANTE", "BALANCEADO"],
  amazonia_territorio: ["OBJETO_DOMINANTE", "BALANCEADO"],
  infantil_col: ["BALANCEADO", "OBJETO_DOMINANTE"],
  unisex_nacional: ["BALANCEADO", "TEXTO_DOMINANTE"],
  global_young_en: ["TEXTO_DOMINANTE", "BALANCEADO"],
  global_adult_en: ["OBJETO_DOMINANTE", "BALANCEADO"],
  global_family_en: ["BALANCEADO", "TEXTO_DOMINANTE"],
  global_joven_es: ["TEXTO_DOMINANTE", "BALANCEADO"],
  global_adulto_es: ["OBJETO_DOMINANTE", "BALANCEADO"],
  global_familia_es: ["BALANCEADO", "TEXTO_DOMINANTE"],
  gospel_joven_fe: ["TEXTO_DOMINANTE", "BALANCEADO"],
  gospel_adulto_fe: ["BALANCEADO", "OBJETO_DOMINANTE"],
  gospel_familia_fe: ["BALANCEADO", "TEXTO_DOMINANTE"],
  gospel_youth_faith: ["TEXTO_DOMINANTE", "BALANCEADO"],
  gospel_adult_faith: ["BALANCEADO", "OBJETO_DOMINANTE"],
  gospel_family_faith: ["BALANCEADO", "TEXTO_DOMINANTE"]
};

const AUD_DENSITY_PREF = {
  coste_joven_m: ["Heavy", "Minimal"],
  coste_joven_f: ["Balanced", "Minimal"],
  coste_adulto_m: ["Balanced", "Heavy"],
  coste_adulta_f: ["Balanced", "Minimal"],
  andino_joven_m: ["Minimal", "Balanced"],
  andino_joven_f: ["Minimal", "Balanced"],
  andino_adulto_m: ["Balanced", "Heavy"],
  andino_adulta_f: ["Balanced", "Minimal"],
  pacifico_raiz: ["Balanced", "Minimal"],
  llanos_identidad: ["Balanced", "Heavy"],
  amazonia_territorio: ["Balanced", "Minimal"],
  infantil_col: ["Balanced", "Minimal"],
  unisex_nacional: ["Minimal", "Balanced"],
  global_young_en: ["Minimal", "Balanced"],
  global_adult_en: ["Balanced", "Minimal"],
  global_family_en: ["Balanced", "Minimal"],
  global_joven_es: ["Minimal", "Balanced"],
  global_adulto_es: ["Balanced", "Minimal"],
  global_familia_es: ["Balanced", "Minimal"],
  gospel_joven_fe: ["Minimal", "Balanced"],
  gospel_adulto_fe: ["Balanced", "Minimal"],
  gospel_familia_fe: ["Balanced", "Minimal"],
  gospel_youth_faith: ["Minimal", "Balanced"],
  gospel_adult_faith: ["Balanced", "Minimal"],
  gospel_family_faith: ["Balanced", "Minimal"]
};

const AUD_STYLE_PREF = {
  coste_joven_m: [
    "Stencil Urbano",
    "C\u00f3mic / Halftone",
    "Y2K / Cyber",
    "Pixel / 8-bit",
    "Grunge / DIY",
    "Surf / Skate 90s",
    "Retro 80s Neon",
    "Vaporwave"
  ,
    "Anime / Manga",
    "Paste-up Wheatpaste",
    "Puff Print / 3D Ink",
    "Glow Zone / Zona fosforescente",
    "Deportiva / Sports"
  ],
  coste_joven_f: [
    "Folk Popular",
    "Hand-Drawn",
    "Retro 70s",
    "Collage Cut-Paper",
    "Airbrush Smooth",
    "Kids Storybook",
    "Bordado / Puntada",
    "Risograph"
  ,
    "Glitter Zone / Zona glitter"],
  coste_adulto_m: [
    "Vintage Desgastado",
    "Retro 70s",
    "Folk Popular",
    "Blueprint / Technical",
    "Brutalist",
    "Grabado / Linóleo",
    "Stencil Urbano",
    "Photomontage / Dada",
    "Vector Flat / Plano vectorial",
    "Indexed Palette / Paleta indizada"
  ,
    "Tattoo Old School",
    "Choke/Spread Trapping"],
  coste_adulta_f: [
    "Folk Popular",
    "Hand-Drawn",
    "Bordado / Puntada",
    "Acuarela Suelta",
    "Retro 70s",
    "Bohemian",
    "Collage Cut-Paper",
    "Airbrush Smooth"
  ,
    "Knockout / Reserva blanca",
    "White Ink Optimized / Tinta blanca optimizada",
    "Metallic Foil Ready / Listo para foil"],
  andino_joven_m: [
    "Minimal Modern",
    "Brutalist",
    "Y2K / Cyber",
    "Stencil Urbano",
    "Pixel / 8-bit",
    "Retro 80s Neon",
    "Grunge / DIY",
    "Risograph"
  ,
    "Anime / Manga",
    "Paste-up Wheatpaste",
    "Glow Zone / Zona fosforescente"],
  andino_joven_f: [
    "Minimal Modern",
    "Hand-Drawn",
    "Bohemian",
    "Acuarela Suelta",
    "Retro 70s",
    "Folk Popular",
    "Collage Cut-Paper",
    "Airbrush Smooth"
  ],
  andino_adulto_m: [
    "Vintage Desgastado",
    "Blueprint / Technical",
    "Retro 70s",
    "Grabado / Linóleo",
    "Brutalist",
    "Stencil Urbano",
    "Pixel / 8-bit",
    "Dark Tattoo",
    "Vector Flat / Plano vectorial",
    "CMYK Safe Gamut / Gamut CMYK seguro"
  ,
    "Gótico Ornamental",
    "Irezumi / Wabori",
    "Tattoo Old School",
    "Spot Color Simulated / Tintas planas simuladas",
    "Choke/Spread Trapping"],
  andino_adulta_f: [
    "Bohemian",
    "Hand-Drawn",
    "Folk Popular",
    "Acuarela Suelta",
    "Bordado / Puntada",
    "Retro 70s",
    "Collage Cut-Paper",
    "Vintage Desgastado"
  ],
  pacifico_raiz: [
    "Folk Popular",
    "Acuarela Suelta",
    "Ukiyo-e / Woodblock",
    "Sumi-e / Tinta Lavada",
    "Bohemian",
    "Retro 70s",
    "Collage Cut-Paper",
    "Papercraft 3D"
  ,
    "Irezumi / Wabori"],
  llanos_identidad: [
    "Vintage Desgastado",
    "Hand-Drawn",
    "Retro 70s",
    "Folk Popular",
    "Blueprint / Technical",
    "Bordado / Puntada",
    "Grabado / Linóleo",
    "Airbrush Smooth",
    "Distress Production / Desgaste de producción",
    "Halftone Controlled / Tramado controlado"
  ,
    "Knockout / Reserva blanca"],
  amazonia_territorio: [
    "Acuarela Suelta",
    "Bohemian",
    "Ukiyo-e / Woodblock",
    "Sumi-e / Tinta Lavada",
    "Folk Popular",
    "Vintage Desgastado",
    "Collage Cut-Paper",
    "Papercraft 3D"
  ],
  infantil_col: [
    "Kids Storybook",
    "Pixel / 8-bit",
    "C\u00f3mic / Halftone",
    "Hand-Drawn",
    "Retro 70s",
    "Airbrush Smooth",
    "Folk Popular",
    "Collage Cut-Paper"
  ,
    "Glitter Zone / Zona glitter"],
  unisex_nacional: [
    "Minimal Modern",
    "Hand-Drawn",
    "Folk Popular",
    "Retro 70s",
    "Vintage Desgastado",
    "Brutalist",
    "Bohemian",
    "Kids Storybook"
  ],
  global_young_en: ["Minimal Modern", "Brutalist", "Retro 70s", "Y2K / Cyber", "Stencil Urbano", "Pixel / 8-bit", "Vaporwave", "Grunge / DIY",
    "Puff Print / 3D Ink"],
  global_adult_en: ["Vintage Desgastado", "Minimal Modern", "Retro 70s", "Blueprint / Technical", "Hand-Drawn", "Folk Popular", "Grabado / Lin\u00f3leo", "Brutalist", "Vector Flat / Plano vectorial", "CMYK Safe Gamut / Gamut CMYK seguro"],
  global_family_en: ["Folk Popular", "Kids Storybook", "Hand-Drawn", "Retro 70s", "Bohemian", "Acuarela Suelta", "Collage Cut-Paper", "Airbrush Smooth"],
  global_joven_es: ["Minimal Modern", "Brutalist", "Retro 70s", "Y2K / Cyber", "Stencil Urbano", "Pixel / 8-bit", "Retro 80s Neon", "Vaporwave"],
  global_adulto_es: ["Vintage Desgastado", "Minimal Modern", "Retro 70s", "Blueprint / Technical", "Hand-Drawn", "Folk Popular", "Grabado / Lin\u00f3leo", "Bordado / Puntada", "Vector Flat / Plano vectorial", "Halftone Controlled / Tramado controlado",
    "Spot Color Simulated / Tintas planas simuladas"],
  global_familia_es: ["Folk Popular", "Kids Storybook", "Hand-Drawn", "Retro 70s", "Bohemian", "Acuarela Suelta", "Collage Cut-Paper", "Bordado / Puntada",
    "White Ink Optimized / Tinta blanca optimizada"],
  gospel_joven_fe: ["Minimal Modern", "Hand-Drawn", "Folk Popular", "Vitral / Mosaico", "Barroco Ornamental", "Acuarela Suelta", "Kids Storybook", "Airbrush Smooth"],
  gospel_adulto_fe: ["Folk Popular", "Vintage Desgastado", "Grabado / Lin\u00f3leo", "Vitral / Mosaico", "Barroco Ornamental", "Hand-Drawn", "Foil Stamp / Metallic", "Retro 70s",
    "Metallic Foil Ready / Listo para foil"],
  gospel_familia_fe: ["Folk Popular", "Kids Storybook", "Hand-Drawn", "Vitral / Mosaico", "Acuarela Suelta", "Bohemian", "Bordado / Puntada", "Collage Cut-Paper"],
  gospel_youth_faith: ["Minimal Modern", "Hand-Drawn", "Folk Popular", "Vitral / Mosaico", "Barroco Ornamental", "Acuarela Suelta", "Kids Storybook", "Airbrush Smooth"],
  gospel_adult_faith: ["Folk Popular", "Vintage Desgastado", "Grabado / Lin\u00f3leo", "Vitral / Mosaico", "Barroco Ornamental", "Hand-Drawn", "Foil Stamp / Metallic", "Retro 70s"],
  gospel_family_faith: ["Folk Popular", "Kids Storybook", "Hand-Drawn", "Vitral / Mosaico", "Acuarela Suelta", "Bohemian", "Bordado / Puntada", "Collage Cut-Paper"]
};


/* Ampliación de preferencias para los 19 estilos visuales nuevos. */
AUD_STYLE_PREF.coste_joven_m = (AUD_STYLE_PREF.coste_joven_m || []).concat(["Neón punk","Cómic grunge","Pop art"]);
AUD_STYLE_PREF.global_young_en = (AUD_STYLE_PREF.global_young_en || []).concat(["Neón punk","Neoexpresionismo","Pop art"]);
AUD_STYLE_PREF.global_adult_en = (AUD_STYLE_PREF.global_adult_en || []).concat(["Noir gráfico","Constructivismo","Art déco","Bauhaus","Línea art de una tinta","Blanco y negro"]);
AUD_STYLE_PREF.global_adulto_es = (AUD_STYLE_PREF.global_adulto_es || []).concat(["Noir gráfico","Art déco","Pintura al óleo","Línea art de una tinta","Blanco y negro"]);
AUD_STYLE_PREF.global_family_en = (AUD_STYLE_PREF.global_family_en || []).concat(["Superflat","Cartoon moderno","Cartoon retro"]);
AUD_STYLE_PREF.global_familia_es = (AUD_STYLE_PREF.global_familia_es || []).concat(["Line art minimalista","Línea a dos tintas"]);
AUD_STYLE_PREF.infantil_col = (AUD_STYLE_PREF.infantil_col || []).concat(["Caricatura","Cartoon moderno","Cartoon retro","Doodle a dos colores"]);
AUD_STYLE_PREF.coste_joven_f = (AUD_STYLE_PREF.coste_joven_f || []).concat(["Doodle a dos colores","Pop art"]);
AUD_STYLE_PREF.andino_adulto_m = (AUD_STYLE_PREF.andino_adulto_m || []).concat(["Pintura al óleo","Constructivismo"]);
AUD_STYLE_PREF.unisex_nacional = (AUD_STYLE_PREF.unisex_nacional || []).concat(["Flat geométrico","Bauhaus"]);

const AUD_LAYOUT_PREF = {
  coste_joven_m: [
    "Diagonal descendente",
    "Sangrado total",
    "Banda horizontal"
  ],
  coste_joven_f: [
    "Editorial asimétrica",
    "Órbita radial",
    "Tarjeta interior"
  ],
  coste_adulto_m: [
    "Emblema circular",
    "Banda horizontal",
    "Axial centrado"
  ],
  coste_adulta_f: [
    "Arco y cúpula",
    "Tarjeta interior",
    "Órbita radial"
  ],
  andino_joven_m: [
    "Editorial asimétrica",
    "Sello descentrado",
    "Retícula áurea"
  ],
  andino_joven_f: [
    "Tarjeta interior",
    "Editorial asimétrica",
    "Retícula áurea"
  ],
  andino_adulto_m: [
    "Emblema circular",
    "Axial centrado",
    "Banda horizontal"
  ],
  andino_adulta_f: [
    "Arco y cúpula",
    "Tarjeta interior",
    "Columna apilada"
  ],
  pacifico_raiz: [
    "Órbita radial",
    "Editorial asimétrica",
    "Tarjeta interior"
  ],
  llanos_identidad: [
    "Banda horizontal",
    "Sello descentrado",
    "Emblema circular"
  ],
  amazonia_territorio: [
    "Editorial asimétrica",
    "Órbita radial",
    "Retícula áurea"
  ],
  infantil_col: [
    "Órbita radial",
    "Arco y cúpula",
    "Tarjeta interior"
  ],
  unisex_nacional: [
    "Retícula áurea",
    "Editorial asimétrica",
    "Tarjeta interior"
  ],
  global_young_en: ["Editorial asimétrica", "Sello descentrado", "Retícula áurea"],
  global_adult_en: ["Emblema circular", "Axial centrado", "Tarjeta interior"],
  global_family_en: ["Tarjeta interior", "Órbita radial", "Arco y cúpula"],
  global_joven_es: ["Editorial asimétrica", "Sello descentrado", "Retícula áurea"],
  global_adulto_es: ["Emblema circular", "Axial centrado", "Tarjeta interior"],
  global_familia_es: ["Tarjeta interior", "Órbita radial", "Arco y cúpula"],
  gospel_joven_fe: ["Editorial asimétrica", "Tarjeta interior", "Retícula áurea"],
  gospel_adulto_fe: ["Arco y cúpula", "Emblema circular", "Tarjeta interior"],
  gospel_familia_fe: ["Tarjeta interior", "Órbita radial", "Arco y cúpula"],
  gospel_youth_faith: ["Editorial asimétrica", "Tarjeta interior", "Retícula áurea"],
  gospel_adult_faith: ["Arco y cúpula", "Emblema circular", "Tarjeta interior"],
  gospel_family_faith: ["Tarjeta interior", "Órbita radial", "Arco y cúpula"]
};

/* ============================================================
   HELPERS PÚBLICOS
   ============================================================ */

function getAudiencesForRegion(region) {
  const key = String(region || "todas").toLowerCase();
  const list = REGION_AUDIENCES[key] || REGION_AUDIENCES.todas || AUD_NAMES;
  return list.filter(function (id) {
    return AUD_PROFILES[id];
  });
}

/* Audiencias válidas por MERCADO + región.
   REGION_AUDIENCES no tiene entradas para spain/latam/mexico/cono_sur/diaspora,
   así que getAudiencesForRegion caía a "todas" = 25 perfiles colombianos mezclados
   (España mostrando costeños). Aquí cada mercado decide sus propias audiencias. */
const MARKET_AUDIENCE_LISTS = {
  // Español neutro global: perfiles sin acento de un solo país
  neutral_es: GLOBAL_ES_LISTA,
  // Inglés neutro global
  neutral_en: GLOBAL_EN_LISTA,
  // Caribe hispano (códigos culturales caribeños, no andinos ni globales)
  caribe: ["coste_joven_m", "coste_joven_f", "coste_adulto_m", "coste_adulta_f"],
  // Diáspora: ES + EN juntas (el mandato es inglés/español/spanglish)
  diaspora: GLOBAL_ES_LISTA.concat(GLOBAL_EN_LISTA)
};

const MARKET_AUDIENCES = {
  spain: MARKET_AUDIENCE_LISTS.neutral_es,
  latam: MARKET_AUDIENCE_LISTS.neutral_es,
  mexico: MARKET_AUDIENCE_LISTS.neutral_es,
  cono_sur: MARKET_AUDIENCE_LISTS.neutral_es
  // 'caribe' bajo latam va a neutral_es por la regla de marketId === "latam":
  // la única región "caribe" del sistema es latam/caribe, y los perfiles
  // costeños son colombianos (etiqueta "costeña"). Sandbox puro, sin fuga.
};

function getAudiencesForMarketRegion(marketId, regionId) {
  // Gospel ES/EN comparte un catálogo compacto; solo cambia el idioma/mercado.
  if (marketId === "gospel_es" || marketId === "gospel_en") {
    return GOSPEL_LISTA.slice();
  }

  // Diáspora y mercado personalizado admiten ES/EN sin mezclar perfiles regionales.
  if (marketId === "diaspora_col" || marketId === "custom") {
    return MARKET_AUDIENCE_LISTS.diaspora.slice();
  }

  // "todas" es válido para Colombia, no debe contaminar otros mercados.
  if (regionId === "todas" && marketId === "colombia") {
    return COL_LISTA.slice();
  }

  // Región que define una lista propia de mercado (spain/latam/...).
  if (MARKET_AUDIENCES[regionId]) return MARKET_AUDIENCES[regionId].slice();

  // Mercados hispanos globales y LATAM no deben heredar perfiles regionales colombianos.
  if (marketId === "latam" || marketId === "spain" || marketId === "global_es") {
    return MARKET_AUDIENCE_LISTS.neutral_es.slice();
  }
  if (marketId === "global_en" || marketId === "anglo") {
    return MARKET_AUDIENCE_LISTS.neutral_en.slice();
  }

  return getAudiencesForRegion(regionId);
}

function getAudienceLabel(id) {
  return AUD_PROFILES[id] ? AUD_PROFILES[id].label : id;
}

function getFirstAudienceForRegion(region) {
  const list = getAudiencesForRegion(region);
  return list[0] || "unisex_nacional";
}

/* Compatibilidad mercado + región + subnicho. Identidad visual y demografía
   son dimensiones separadas; el motor no deduce una subcultura del género. */
function getAudiencesForSubniche(subniche, region, marketId) {
  const market = marketId || (typeof window !== "undefined" && window.MOTOR_STATE ? window.MOTOR_STATE.market : "global_en");
  const base = getAudiencesForMarketRegion(market, region || "global").filter(function (id) { return !!AUD_PROFILES[id]; });
  if (!subniche || subniche === "auto" || subniche === "evergreen" || subniche === "temporada") return base;

  const id = String(subniche).toLowerCase();
  const faith = /gospel|faith|fe_popular|semana_santa|easter/.test(id);
  const kids = /pets|food_drink|gaming_setup|back_to_school|halloween|christmas|easter|infantil|kids|celebracion_col|carnaval_fiesta|vacaciones_feria/.test(id);
  const family = /family_milestones|valentines|mothers_day|fathers_day|thanksgiving|christmas|easter|dia_madre_padre|familia_roles_col|navidad_colombia|celebracion_col|carnaval_fiesta|vacaciones_feria/.test(id);
  const couple = /valentines|family_milestones|vanlife_nomad|amor_amistad_indep|amor_amistad/.test(id);
  const youth = /skate_culture|gaming_setup|booktok_reader|back_to_school|music_fandom|crypto_web3|ai_tech|streetwear|tattoo_lifestyle|humor_costeno|humor_colombiano|calle_urbano|sonido_ritmo|barranquilla_curramba|musica_ritmo|deporte_barra|resistencia_orgullo|fitness_mental|sarcasm_introvert|hobbies|inspirational_clean|surf_culture|new_year|st_patricks|pride/.test(id);
  const adult = /professions|coffee_culture|motorcycle_biker|retro_nostalgia|outdoors_nature|travel_adventure|plant_parent|crypto_web3|ai_tech|oficios|emprendimiento|artesania|concreto_ciudad|metas_logro|naturaleza_territorio|viaje_ruta|comida_sabor|food_drink|thanksgiving|black_friday|plants|retro|outdoors|travel|profession/.test(id);
  let wanted = null;
  if (faith) wanted = ["gospel_hombre_joven","gospel_hombre_adulto","gospel_mujer_joven","gospel_mujer_adulta","gospel_hombre","gospel_mujer","gospel_infantil","gospel_familia","gospel_pareja","gospel_comunidad","gospel_joven_fe","gospel_adulto_fe","gospel_familia_fe","gospel_joven_adulto","gospel_youth_faith","gospel_adult_faith","gospel_family_faith"];
  else if (kids) wanted = ["infantil_col","glob_ninos_es","glob_kids_en","global_familia_es","global_family_en","gospel_infantil","gospel_familia","gospel_joven_fe","gospel_youth_faith"];
  else if (family) wanted = ["infantil_col","global_familia_es","global_family_en","gospel_familia","gospel_pareja","gospel_familia_fe","gospel_family_faith","unisex_nacional"];
  else if (couple) wanted = ["col_hombre_joven","col_mujer_joven","coste_joven_m","coste_joven_f","glob_hombre_joven_es","glob_mujer_joven_es","glob_man_young_en","glob_woman_young_en","global_joven_es","global_young_en","gospel_pareja","global_familia_es","global_family_en"];
  else if (youth) wanted = ["col_hombre_joven","col_mujer_joven","coste_joven_m","coste_joven_f","andino_joven_m","andino_joven_f","glob_hombre_joven_es","glob_mujer_joven_es","glob_man_young_en","glob_woman_young_en","global_joven_es","global_young_en","gospel_hombre_joven","gospel_mujer_joven","gospel_hombre","gospel_mujer","gospel_joven_fe","gospel_youth_faith","unisex_nacional"];
  else if (adult) wanted = ["col_hombre_adulto","col_mujer_adulta","coste_adulto_m","coste_adulta_f","andino_adulto_m","andino_adulta_f","glob_hombre_adulto_es","glob_mujer_adulta_es","glob_man_adult_en","glob_woman_adult_en","global_adulto_es","global_adult_en","gospel_hombre_adulto","gospel_mujer_adulta","gospel_hombre","gospel_mujer","gospel_adulto_fe","gospel_adult_faith","unisex_nacional"];

  // Subnichos sin restricción demográfica explícita heredan el mercado, no otro mercado.
  if (!wanted) return base;
  const compatible = base.filter(function (aud) { return wanted.indexOf(aud) !== -1; });
  return compatible.length ? compatible : base;
}

/* Sufijo de origen para los selectores de audiencia: si el subnicho filtra de
   verdad o si solo se está mostrando el catálogo del mercado (DEBT-006/C2).
   El usuario debe verlo al elegir, no solo en un letrero aparte. */
function audiencePoolOriginSuffix(region, marketId, subniche) {
  if (!subniche || subniche === "auto") return "";
  const fallback = typeof _audiencePoolIsMarketFallback === "function"
    && _audiencePoolIsMarketFallback(region, marketId, subniche);
  return fallback ? " (mercado — sin filtro del subnicho)" : " (del subnicho)";
}

function _escapeAudienceOptionHTML(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\"/g, '&quot;').replace(/'/g, '&#39;');
}

function getAudienceSelectOptions(region, marketId, subniche) {
  const pool = getAudiencesForSubniche(subniche || "auto", region, marketId);
  const suf = audiencePoolOriginSuffix(region, marketId, subniche || "auto");
  const options = pool.map(function (id) {
    return '<option value="' + _escapeAudienceOptionHTML(id) + '">' + _escapeAudienceOptionHTML(getAudienceLabel(id) + suf) + '</option>';
  }).join("");
  return '<option value="Auto">Auto — resolver según contexto</option>' + options;
}

/* Preferencias para las audiencias Gospel canónicas. */
Object.assign(AUD_STYLE_PREF, {
  gospel_hombre: ["Grabado / Linóleo", "Vintage Desgastado", "Minimal Modern", "Brutalist", "Hand-Drawn", "Retro 70s", "Collage Cut-Paper"],
  gospel_mujer: ["Hand-Drawn", "Grabado / Linóleo", "Minimal Modern", "Folk Popular", "Vintage Desgastado", "Collage Cut-Paper", "Acuarela Suelta"],
  gospel_infantil: ["Kids Storybook", "Hand-Drawn", "Collage Cut-Paper", "Folk Popular", "Minimal Modern", "Retro 70s"],
  gospel_familia: ["Hand-Drawn", "Minimal Modern", "Folk Popular", "Kids Storybook", "Collage Cut-Paper", "Vintage Desgastado"],
  gospel_pareja: ["Hand-Drawn", "Minimal Modern", "Vintage Desgastado", "Folk Popular", "Retro 70s", "Collage Cut-Paper"],
  gospel_joven_adulto: ["Minimal Modern", "Hand-Drawn", "Folk Popular", "Vintage Desgastado", "Grabado / Linóleo", "Brutalist"],
  gospel_comunidad: ["Grabado / Linóleo", "Minimal Modern", "Vintage Desgastado", "Brutalist", "Hand-Drawn", "Folk Popular"]
});
Object.assign(AUD_HIERARCHY_PREF, {
  gospel_hombre: ["OBJETO_DOMINANTE", "BALANCEADO"],
  gospel_mujer: ["BALANCEADO", "TEXTO_DOMINANTE"],
  gospel_infantil: ["OBJETO_DOMINANTE", "BALANCEADO"],
  gospel_familia: ["BALANCEADO", "OBJETO_DOMINANTE"],
  gospel_pareja: ["BALANCEADO", "TEXTO_DOMINANTE"],
  gospel_joven_adulto: ["BALANCEADO", "TEXTO_DOMINANTE"],
  gospel_comunidad: ["BALANCEADO", "TEXTO_DOMINANTE"]
});
Object.assign(AUD_DENSITY_PREF, {
  gospel_hombre: ["Balanced", "Heavy"],
  gospel_mujer: ["Balanced", "Minimal"],
  gospel_infantil: ["Minimal", "Balanced"],
  gospel_familia: ["Minimal", "Balanced"],
  gospel_pareja: ["Minimal", "Balanced"],
  gospel_joven_adulto: ["Balanced", "Minimal"],
  gospel_comunidad: ["Balanced", "Minimal"]
});
Object.assign(AUD_LAYOUT_PREF, {
  gospel_hombre: ["Emblema circular", "Axial centrado", "Tarjeta interior"],
  gospel_mujer: ["Editorial asimétrica", "Tarjeta interior", "Axial centrado"],
  gospel_infantil: ["Tarjeta interior", "Órbita radial", "Axial centrado"],
  gospel_familia: ["Tarjeta interior", "Órbita radial", "Arco y cúpula"],
  gospel_pareja: ["Axial centrado", "Emblema circular", "Tarjeta interior"],
  gospel_joven_adulto: ["Editorial asimétrica", "Emblema circular", "Tarjeta interior"],
  gospel_comunidad: ["Emblema circular", "Tarjeta interior", "Arco y cúpula"]
});

/* Preferencias estéticas independientes de la demografía.
   Son sesgos suaves: nunca restringen el catálogo ni sustituyen locks manuales. */
const AESTHETIC_PREFERENCE_PROFILES = {
  minimal_cotidiano: {
    label: "Minimalista cotidiano",
    stylePreferred: ["Minimal Modern", "Line art minimalista", "Línea art de una tinta", "Vector Flat / Plano vectorial", "Blanco y negro"],
    styleSecondary: ["Bauhaus", "Doodle a dos colores", "Hand-Drawn"],
    styleAvoid: ["Barroco Ornamental", "Gótico Ornamental", "Papercraft 3D", "Neón punk"],
    hierarchyPref: ["SOLO_TEXTO", "TEXTO_DOMINANTE", "BALANCEADO"],
    layoutPref: ["Axial centrado", "Tarjeta interior", "Editorial asimétrica", "Retícula áurea"],
    densityPref: ["Minimal", "Balanced"],
    treatmentPref: ["SOFT", "MODERN"],
    typographyPref: ["Sans humanista limpia", "Serif moderna alto contraste", "Mono técnica"],
    intensity: "baja-media", complexity: "baja",
    contexts: ["uso diario", "regalo discreto", "ropa casual"]
  },
  clasico_tradicional: {
    label: "Clásico tradicional",
    stylePreferred: ["Grabado / Linóleo", "Vintage Desgastado", "Folk Popular", "Barroco Ornamental", "Gótico Ornamental", "Art déco"],
    styleSecondary: ["Ukiyo-e / Woodblock", "Tattoo Old School", "Pintura al óleo"],
    styleAvoid: ["Y2K / Cyber", "Vaporwave", "Neón punk"],
    hierarchyPref: ["BALANCEADO", "OBJETO_DOMINANTE", "TEXTO_DOMINANTE"],
    layoutPref: ["Emblema circular", "Axial centrado", "Arco y cúpula", "Columna apilada"],
    densityPref: ["Balanced", "Heavy"],
    treatmentPref: ["HEAVY", "SOFT"],
    typographyPref: ["Serif clásica titulada", "Slab pesada de oficio", "Gótica blackletter"],
    intensity: "media", complexity: "media-alta",
    contexts: ["tradición", "identidad cultural", "regalo con significado"]
  },
  conservador_visual: {
    label: "Conservador visual",
    stylePreferred: ["Minimal Modern", "Vintage Desgastado", "Grabado / Linóleo", "Línea art de una tinta", "Blanco y negro"],
    styleSecondary: ["Bauhaus", "Folk Popular", "Art déco"],
    styleAvoid: ["Neón punk", "Y2K / Cyber", "Vaporwave", "Grunge / DIY"],
    hierarchyPref: ["TEXTO_DOMINANTE", "BALANCEADO", "OBJETO_DOMINANTE"],
    layoutPref: ["Axial centrado", "Tarjeta interior", "Emblema circular", "Editorial asimétrica"],
    densityPref: ["Minimal", "Balanced"],
    treatmentPref: ["SOFT", "MODERN"],
    typographyPref: ["Serif clásica titulada", "Sans humanista limpia", "Slab pesada de oficio"],
    intensity: "baja-media", complexity: "baja-media",
    contexts: ["uso cotidiano", "regalo formal", "mensaje sobrio"]
  },
  contemporaneo_discreto: {
    label: "Discreto contemporáneo",
    stylePreferred: ["Minimal Modern", "Bauhaus", "Line art minimalista", "Vector Flat / Plano vectorial", "Noir gráfico"],
    styleSecondary: ["Blueprint / Technical", "Photomontage / Dada", "Línea a dos tintas"],
    styleAvoid: ["Barroco Ornamental", "Cartoon retro", "Neón punk"],
    hierarchyPref: ["TEXTO_DOMINANTE", "BALANCEADO", "SOLO_TEXTO"],
    layoutPref: ["Editorial asimétrica", "Retícula áurea", "Tarjeta interior", "Sello descentrado"],
    densityPref: ["Minimal", "Balanced"],
    treatmentPref: ["SOFT", "MODERN"],
    typographyPref: ["Sans humanista limpia", "Mono técnica", "Serif moderna alto contraste"],
    intensity: "baja-media", complexity: "media",
    contexts: ["oficina", "uso diario", "regalo contemporáneo"]
  },
  heritage_atemporal: {
    label: "Heritage / Atemporal",
    stylePreferred: ["Vintage Desgastado", "Grabado / Linóleo", "Folk Popular", "Ukiyo-e / Woodblock", "Tattoo Old School", "Art déco"],
    styleSecondary: ["Bordado / Puntada", "Pintura al óleo", "Barroco Ornamental"],
    styleAvoid: ["Y2K / Cyber", "Vaporwave", "Retro 80s Neon"],
    hierarchyPref: ["BALANCEADO", "OBJETO_DOMINANTE", "TEXTO_DOMINANTE"],
    layoutPref: ["Emblema circular", "Axial centrado", "Tríptico de bandas", "Tarjeta interior"],
    densityPref: ["Balanced", "Heavy"],
    treatmentPref: ["HEAVY", "SOFT"],
    typographyPref: ["Serif clásica titulada", "Slab pesada de oficio", "Itálica solemne"],
    intensity: "media", complexity: "media-alta",
    contexts: ["herencia", "oficio", "colección duradera"]
  },
  editorial_moderno: {
    label: "Editorial moderno",
    stylePreferred: ["Minimal Modern", "Bauhaus", "Photomontage / Dada", "Blueprint / Technical", "Constructivismo", "Vector Flat / Plano vectorial"],
    styleSecondary: ["Noir gráfico", "Art déco", "Línea a dos tintas"],
    styleAvoid: ["Kids Storybook", "Cartoon retro", "Barroco Ornamental"],
    hierarchyPref: ["TEXTO_DOMINANTE", "BALANCEADO", "OBJETO_DOMINANTE"],
    layoutPref: ["Editorial asimétrica", "Retícula áurea", "Split 2/3-1/3", "Tríptico de bandas"],
    densityPref: ["Minimal", "Balanced"],
    treatmentPref: ["MODERN", "SOFT"],
    typographyPref: ["Sans humanista limpia", "Serif moderna alto contraste", "Mono técnica"],
    intensity: "media", complexity: "media-alta",
    contexts: ["diseño", "cultura", "publicación", "regalo contemporáneo"]
  },
  ilustrativo_artistico: {
    label: "Ilustrativo / artístico",
    stylePreferred: ["Hand-Drawn", "Acuarela Suelta", "Collage Cut-Paper", "Papercraft 3D", "Sumi-e / Tinta Lavada", "Pintura al óleo"],
    styleSecondary: ["Folk Popular", "Ukiyo-e / Woodblock", "Neoexpresionismo", "Risograph"],
    styleAvoid: ["Brutalist", "Stencil Urbano", "Blueprint / Technical"],
    hierarchyPref: ["BALANCEADO", "OBJETO_DOMINANTE", "TEXTO_DOMINANTE"],
    layoutPref: ["Editorial asimétrica", "Órbita radial", "Columna apilada", "Tarjeta interior"],
    densityPref: ["Balanced", "Minimal"],
    treatmentPref: ["SOFT", "MODERN"],
    typographyPref: ["Lettering brush gestual", "Serif clásica titulada", "Display caligráfica expresiva"],
    intensity: "media-alta", complexity: "alta",
    contexts: ["arte", "narrativa", "regalo personal", "colección ilustrada"]
  },
  urbano_streetwear: {
    label: "Urbano / streetwear",
    stylePreferred: ["Stencil Urbano", "Grunge / DIY", "Brutalist", "Paste-up Wheatpaste", "Dark Tattoo", "Cómic / Halftone"],
    styleSecondary: ["Neón punk", "Y2K / Cyber", "Tattoo Old School", "Puff Print / 3D Ink"],
    styleAvoid: ["Kids Storybook", "Acuarela Suelta", "Sumi-e / Tinta Lavada"],
    hierarchyPref: ["TEXTO_DOMINANTE", "OBJETO_DOMINANTE", "BALANCEADO"],
    layoutPref: ["Diagonal descendente", "Banda horizontal", "Split 2/3-1/3", "Sello descentrado"],
    densityPref: ["Heavy", "Balanced"],
    treatmentPref: ["HEAVY", "MODERN"],
    typographyPref: ["Grotesca black condensada", "Slab pesada de oficio", "Geométrica deconstructivista"],
    intensity: "alta", complexity: "media-alta",
    contexts: ["streetwear", "música", "cultura urbana", "identidad de grupo"]
  },
  retro_vintage: {
    label: "Retro / Vintage",
    stylePreferred: ["Retro 70s", "Vintage Desgastado", "Retro 80s Neon", "Folk Popular", "Risograph", "Cartoon retro"],
    styleSecondary: ["Surf / Skate 90s", "Tattoo Old School", "Bordado / Puntada"],
    styleAvoid: ["Blueprint / Technical", "Minimal Modern", "Noir gráfico"],
    hierarchyPref: ["BALANCEADO", "TEXTO_DOMINANTE", "OBJETO_DOMINANTE"],
    layoutPref: ["Emblema circular", "Banda horizontal", "Arco y cúpula", "Tríptico de bandas"],
    densityPref: ["Balanced", "Heavy"],
    treatmentPref: ["HEAVY", "SOFT"],
    typographyPref: ["Slab pesada de oficio", "Rounded amable", "Serif clásica titulada"],
    intensity: "media-alta", complexity: "media",
    contexts: ["nostalgia", "música", "deporte", "regalo temático"]
  },
  experimental_alternativo: {
    label: "Experimental / alternativo",
    stylePreferred: ["Y2K / Cyber", "Vaporwave", "Photomontage / Dada", "Neoexpresionismo", "Pixel / 8-bit", "Collage Cut-Paper"],
    styleSecondary: ["Constructivismo", "Neón punk", "Anime / Manga", "Risograph"],
    styleAvoid: ["Minimal Modern", "Kids Storybook", "Vintage Desgastado"],
    hierarchyPref: ["OBJETO_DOMINANTE", "SOLO_TEXTO", "BALANCEADO"],
    layoutPref: ["Diagonal ascendente", "Split 2/3-1/3", "Órbita radial", "Tríptico de bandas"],
    densityPref: ["Balanced", "Heavy"],
    treatmentPref: ["MODERN", "HEAVY"],
    typographyPref: ["Geométrica deconstructivista", "Mono técnica", "Display caligráfica expresiva"],
    intensity: "alta", complexity: "alta",
    contexts: ["arte alternativo", "música", "cultura digital", "colección experimental"]
  },
  familiar_amable: {
    label: "Familiar / amable",
    stylePreferred: ["Kids Storybook", "Cartoon moderno", "Folk Popular", "Hand-Drawn", "Superflat", "Caricatura"],
    styleSecondary: ["Doodle a dos colores", "Collage Cut-Paper", "Acuarela Suelta"],
    styleAvoid: ["Dark Tattoo", "Gótico Ornamental", "Grunge / DIY", "Neón punk"],
    hierarchyPref: ["BALANCEADO", "OBJETO_DOMINANTE", "TEXTO_DOMINANTE"],
    layoutPref: ["Tarjeta interior", "Órbita radial", "Arco y cúpula", "Columna apilada"],
    densityPref: ["Minimal", "Balanced"],
    treatmentPref: ["SOFT", "MODERN"],
    typographyPref: ["Rounded amable", "Sans humanista limpia", "Script de pluma"],
    intensity: "baja-media", complexity: "baja-media",
    contexts: ["familia", "regalo", "uso compartido", "actividades cotidianas"]
  },
  infantil_narrativo: {
    label: "Infantil / narrativo",
    stylePreferred: ["Kids Storybook", "Cartoon retro", "Caricatura", "Doodle a dos colores", "Superflat", "Anime / Manga"],
    styleSecondary: ["Hand-Drawn", "Cartoon moderno", "Collage Cut-Paper"],
    styleAvoid: ["Barroco Ornamental", "Gótico Ornamental", "Dark Tattoo", "Brutalist"],
    hierarchyPref: ["OBJETO_DOMINANTE", "BALANCEADO", "TEXTO_DOMINANTE"],
    layoutPref: ["Órbita radial", "Tarjeta interior", "Tríptico de bandas", "Arco y cúpula"],
    densityPref: ["Minimal", "Balanced"],
    treatmentPref: ["SOFT", "MODERN"],
    typographyPref: ["Rounded amable", "Display caligráfica expresiva", "Sans humanista limpia"],
    intensity: "media", complexity: "baja-media",
    contexts: ["infantil", "cuento", "regalo", "aprendizaje visual"]
  }
};

function getAestheticPreferenceProfile(id) {
  const key = String(id || 'auto').trim();
  return key === 'auto' ? null : (AESTHETIC_PREFERENCE_PROFILES[key] || null);
}

function getAestheticPreferenceOptions() {
  const options = Object.keys(AESTHETIC_PREFERENCE_PROFILES).map(function (id) {
    const profile = AESTHETIC_PREFERENCE_PROFILES[id];
    return '<option value="' + _escapeAudienceOptionHTML(id) + '">' + _escapeAudienceOptionHTML(profile.label) + '</option>';
  }).join('');
  return '<option value="auto">Auto — sin preferencia estética fijada</option>' + options;
}

/* Compatibilidad explícita para otros scripts */
window.AESTHETIC_PREFERENCE_PROFILES = AESTHETIC_PREFERENCE_PROFILES;
window.getAestheticPreferenceProfile = getAestheticPreferenceProfile;
window.getAestheticPreferenceOptions = getAestheticPreferenceOptions;

/* ============================================================
   CONTROLES VISUALES POR AUDIENCIA
   La audiencia cambia CÓMO se dibuja (forma, color, ornamento, tipografía,
   elementos de apoyo), nunca el concepto ni el mensaje. Se resuelve por
   género/edad del perfil, así vale para todos los mercados. Sin estereotipos
   de color: nada de rosa automático para ellas ni negro agresivo para ellos.
   ============================================================ */
const AUD_VISUAL_DIALS = {
  masculino: {
    forma: 'angulosa, en bloques con filo; siluetas firmes, cortes rectos, nada blando',
    color: 'contraste duro con 2 o 3 tintas (negro, hueso y un acento fuerte); poca variedad de matices',
    ornamento: 'seco y estructural: filetes, remates rectos, marco recto, remaches; sin florituras',
    tipografia: 'de masa y peso, recta y condensada, mayúsculas firmes',
    secundarios: 'objetos de uso y materia (cayado, piedra, cuerda, herramienta, hierro)'
  },
  femenino: {
    forma: 'curva y fluida; remates en espiral, contornos que se enlazan',
    color: 'paleta cálida de 3 o 4 tonos con matiz (oro, oliva, terracota, marfil); nunca rosa por defecto',
    ornamento: 'orgánico con ritmo y repetición: ramas, espigas, hojas que enlazan las letras',
    tipografia: 'con contraste y remates curvos, de trazo o caligráfica, sin perder legibilidad',
    secundarios: 'elementos vivos y delicados (olivo, espigas, paloma, hojas)'
  },
  infantil: {
    forma: 'muy redondeada, simple y amigable; sin ángulos agresivos',
    color: '2 o 3 colores claros y vivos, planos; sin texturas ni grises',
    ornamento: 'casi nada: 2 o 3 estrellas, puntos o hierba simple',
    tipografia: 'redondeada, muy gruesa y amable; sin esquinas agresivas',
    secundarios: 'nube, estrella, hierba, formas simples',
    porTratamiento: {
      HEAVY: 'CONTRASTE HEAVY INFANTIL: el objeto es grande y ocupa más de la mitad del arte, el título es enorme y relleno, pocos elementos pero de gran tamaño; casi sin espacio vacío.',
      SOFT: 'CONTRASTE SOFT INFANTIL: el objeto es pequeño o mediano y queda rodeado de espacio vacío, el título es de tamaño medio, un solo elemento de apoyo; mucho aire.',
      MODERN: 'CONTRASTE MODERN INFANTIL: formas redondeadas construidas con círculos y módulos simples, título alineado a un eje, composición ordenada y asimétrica.'
    }
  },
  /* Por edad (cuando la audiencia no define género) */
  joven: {
    forma: 'dinámica, con diagonales, cortes y gesto; el título y el objeto con empuje',
    color: 'contraste alto con 3 tintas y un acento saturado',
    ornamento: 'mínimo y gráfico: líneas de movimiento, puntos y tramas sólidas; sin ornamento clásico',
    tipografia: 'firme y expresiva, de lectura inmediata',
    secundarios: 'símbolos gráficos simples, de calle o de actualidad'
  },
  adulto: {
    forma: 'serena y estable, con simetría o equilibrio; siluetas claras',
    color: 'paleta contenida de 2 o 3 tintas, terrosa o sobria, con un solo acento',
    ornamento: 'contenido y de oficio: filetes finos, marco discreto y mucho aire',
    tipografia: 'serif o humanista de peso medio, ceremonial y muy legible',
    secundarios: 'pocos y con significado (hoja, piedra, camino)'
  },
  joven_adulto: {
    forma: 'equilibrio entre impacto y sobriedad; siluetas claras con un gesto marcado',
    color: '3 tintas con un acento; contraste alto sin estridencia',
    ornamento: 'moderado: un filete o marco y un detalle de oficio',
    tipografia: 'firme y legible, de peso medio a alto',
    secundarios: 'uno o dos elementos de apoyo con significado'
  },
  /* Por rol (cuando la audiencia es un grupo y no una persona) */
  familia: {
    forma: 'amable y abierta; contornos suaves, nada agresivo, composición compartida y centrada',
    color: 'cálido y luminoso, 3 o 4 tintas, con buena lectura para todas las edades',
    ornamento: 'sencillo y acogedor: ramas, estrellas y marcos suaves',
    tipografia: 'redondeada o humanista, muy legible para todas las edades',
    secundarios: 'elementos de hogar y mesa compartida (pan, olivo, luz, casa) en tamaño claro'
  },
  pareja: {
    forma: 'dos elementos que se complementan o se enlazan; simetría o espejo (solo si el concepto lo admite)',
    color: 'dos tintas complementarias más una neutra',
    ornamento: 'enlaces y líneas que unen ambos lados; nada recargado',
    tipografia: 'elegante, con contraste, dos pesos que dialogan',
    secundarios: 'pares (dos ramas, dos llamas, dos aves, dos manos) si el concepto lo admite'
  },
  comunidad: {
    forma: 'sólida y colectiva: emblema, círculo o escudo que reúne',
    color: 'neutro con un acento de grupo, 2 o 3 tintas, legible a distancia',
    ornamento: 'repetición ordenada (anillos, estrellas, marco circular) que da sentido de pertenencia',
    tipografia: 'firme y muy legible a distancia, en mayúsculas',
    secundarios: 'símbolos de unión (círculo, ramas, manos, mesa)'
  }
};

function getAudienceVisualDials(audId) {
  const p = (typeof AUD_PROFILES !== 'undefined' && AUD_PROFILES[audId]) || null;
  if (!p) return null;
  const D = AUD_VISUAL_DIALS;
  // 1) infantil y género: lo más específico
  if (p.edad === 'infantil' || p.genero === 'infantil') return D.infantil;
  if (p.genero === 'masculino') return D.masculino;
  if (p.genero === 'femenino') return D.femenino;
  // 2) rol de grupo
  if (p.genero === 'familia' || /famil/i.test(audId)) return D.familia;
  if (p.genero === 'pareja' || /pareja/i.test(audId)) return D.pareja;
  if (/comunidad/i.test(audId)) return D.comunidad;
  // 3) raíces territoriales: el color y los motivos los marca el territorio, no la edad
  if (['pacifica', 'llanos', 'amazonia'].indexOf(p.region) !== -1) return null;
  // 4) banda de edad cuando el perfil es unisex
  const e = String(p.edad || '').toLowerCase();
  if (e === '16-55') return D.joven_adulto;
  if (e === 'joven' || e === '18-34' || e === '16-28') return D.joven;
  if (e === 'adulto' || e === '35-55' || e === '29-55') return D.adulto;
  return null; // raíces territoriales y público amplio: los marca el territorio, no un control de audiencia
}



/* Tablas paralelas de las audiencias colombianas nuevas: heredan la unión de sus dos antecesoras
   (costeña + andina), en el mismo orden de prioridad. */
Object.keys(COL_PERSONAS).forEach(function (id) {
  const de = COL_PERSONAS[id].de;
  [AUD_HIERARCHY_PREF, AUD_DENSITY_PREF, AUD_STYLE_PREF, AUD_LAYOUT_PREF].forEach(function (t) {
    t[id] = _unionLista(t[de[0]], t[de[1]]);
  });
});

Object.keys(GLOBAL_PERSONAS).forEach(function (id) {
  [AUD_HIERARCHY_PREF, AUD_DENSITY_PREF, AUD_STYLE_PREF, AUD_LAYOUT_PREF].forEach(function (t) { t[id] = (t[GLOBAL_PERSONAS[id].col] || []).slice(); });
});

Object.keys(GOSPEL_PERSONAS).forEach(function (id) {
  const g = GOSPEL_PERSONAS[id];
  AUD_STYLE_PREF[id] = g.estilos.slice();
  [AUD_HIERARCHY_PREF, AUD_DENSITY_PREF, AUD_LAYOUT_PREF].forEach(function (t) { t[id] = (t[g.de] || []).slice(); });
});

/* Audiencias Gospel antiguas: ningún mercado las muestra, pero pueden venir en memorias,
   bloqueos o datos sincronizados. Se leen como su equivalente canónica; el perfil viejo
   se conserva intacto por compatibilidad. */
/* Perfiles colombianos antiguos por región: siguen siendo válidos (memorias, bloqueos, tests) pero ya no se
   muestran en ningún selector. Cada uno apunta a su equivalente por persona. */
const AUD_COLOMBIA_OCULTAS = {
  coste_joven_m: 'col_hombre_joven', andino_joven_m: 'col_hombre_joven',
  coste_joven_f: 'col_mujer_joven', andino_joven_f: 'col_mujer_joven',
  coste_adulto_m: 'col_hombre_adulto', andino_adulto_m: 'col_hombre_adulto',
  coste_adulta_f: 'col_mujer_adulta', andino_adulta_f: 'col_mujer_adulta',
  pacifico_raiz: 'unisex_nacional', llanos_identidad: 'unisex_nacional', amazonia_territorio: 'unisex_nacional'
};
const AUD_LEGACY_ALIASES = {
  gospel_joven_fe: 'gospel_joven_adulto',
  gospel_adulto_fe: 'gospel_joven_adulto',
  gospel_familia_fe: 'gospel_familia',
  gospel_youth_faith: 'gospel_joven_adulto',
  gospel_adult_faith: 'gospel_joven_adulto',
  gospel_family_faith: 'gospel_familia'
};
function normalizeAudienceId(id) {
  const v = String(id == null ? '' : id);
  return Object.prototype.hasOwnProperty.call(AUD_LEGACY_ALIASES, v) ? AUD_LEGACY_ALIASES[v] : id;
}

/* Estilos PROHIBIDOS por audiencia (a diferencia de AUD_STYLE_PREF, que solo inclina el sorteo):
   en Auto jamás se elige uno de estos para esa audiencia. Un bloqueo manual del usuario sigue ganando. */
const AUD_STYLE_PROHIBIDOS = (function () {
  const OSCUROS = ["Dark Tattoo", "Gótico Ornamental", "Brutalist", "Brutalist Block", "Grunge / DIY", "Irezumi / Wabori"];
  return { gospel_infantil: OSCUROS.slice(), infantil_col: OSCUROS.slice() };
})();
function getProhibitedStyles(audId) {
  const id = typeof normalizeAudienceId === 'function' ? normalizeAudienceId(audId) : audId;
  return AUD_STYLE_PROHIBIDOS[id] || [];
}

window.AUD_PROFILES = AUD_PROFILES;
window.AUD_STYLE_PROHIBIDOS = AUD_STYLE_PROHIBIDOS;
window.getProhibitedStyles = getProhibitedStyles;
window.getAudiencesForRegion = getAudiencesForRegion;
window.getAudiencesForMarketRegion = getAudiencesForMarketRegion;
window.getAudiencesForSubniche = getAudiencesForSubniche;
window.getAudienceSelectOptions = getAudienceSelectOptions;
window.audiencePoolOriginSuffix = audiencePoolOriginSuffix;
window.AUD_NAMES = AUD_NAMES;
window.REGION_AUDIENCES = REGION_AUDIENCES;
window.AUD_HIERARCHY_PREF = AUD_HIERARCHY_PREF;
window.AUD_DENSITY_PREF = AUD_DENSITY_PREF;
window.AUD_STYLE_PREF = AUD_STYLE_PREF;
window.AUD_LAYOUT_PREF = AUD_LAYOUT_PREF;
window.AUD_VISUAL_DIALS = AUD_VISUAL_DIALS;
window.getAudienceVisualDials = getAudienceVisualDials;
window.AUD_LEGACY_ALIASES = AUD_LEGACY_ALIASES;
window.AUD_COLOMBIA_OCULTAS = AUD_COLOMBIA_OCULTAS;
window.AUD_GLOBAL_EXPANDIDAS = AUD_GLOBAL_EXPANDIDAS;
window.normalizeAudienceId = normalizeAudienceId;
