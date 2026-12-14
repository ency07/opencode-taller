'use strict';

/* ============================================================
   DATA PRODUCTOS — REGLAS Y SESGOS POR SOPORTE
   Define cómo debe comportarse el arte según el producto físico.
   Diferenciación real: textil vs lámina metálica vs gorra.
   ============================================================ */

const PRODUCT_BIAS = {
  "CAMISETA SOFT": {
    "trat": [
      "SOFT",
      "MODERN"
    ],
    "layout": [
      "Axial centrado",
      "Emblema circular",
      "Columna apilada",
      "Tarjeta interior",
      "Banda horizontal",
      "Sangrado total",
      "Arco y cúpula",
      "Escalinata",
      "Editorial asimétrica",
      "Retícula áurea",
      "Sello descentrado",
      "Split 2/3-1/3",
      "Diagonal ascendente",
      "Diagonal descendente"
    ],
    "density": [
      "Balanced",
      "Minimal"
    ],
    "hierarchy": [
      "BALANCEADO",
      "TEXTO_DOMINANTE",
      "OBJETO_DOMINANTE"
    ],
    "scale": "gráfico de pecho medio FRONTAL por defecto (la espalda solo si la ficha la pide); lectura clara a distancia social; silueta reconocible; cero microtexto; fondo controlado o transparente; detalle medio-bajo viable en tela suave",
    "mockup": "camiseta puesta (frontal y tres cuartos)",
    "safeMargin": "respetar costuras laterales, cuello y dobladillo inferior"
  },
  "CAMISETA APPAREL": {
    "trat": [
      "MODERN",
      "SOFT"
    ],
    "layout": [
      "Sello descentrado",
      "Editorial asimétrica",
      "Tarjeta interior",
      "Split 2/3-1/3"
    ],
    "density": [
      "Minimal",
      "Balanced"
    ],
    "hierarchy": [
      "TEXTO_DOMINANTE",
      "BALANCEADO"
    ],
    "scale": "gráfico compacto para pecho izquierdo o composición editorial de espalda media; mucho aire negativo; estética de marca; tipografía con intención; menos masa pesada",
    "mockup": "prenda fashion (plana o modelo)",
    "safeMargin": "respetar costuras y zona de etiqueta"
  },
  "HOODIE": {
    "trat": [
      "HEAVY",
      "MODERN"
    ],
    "layout": [
      "Sangrado total",
      "Tríptico de bandas",
      "Banda horizontal",
      "Diagonal descendente"
    ],
    "density": [
      "Heavy",
      "Balanced"
    ],
    "hierarchy": [
      "OBJETO_DOMINANTE",
      "BALANCEADO"
    ],
    "scale": "gráfico amplio que aprovecha el frente o espalda oversized; masas visuales fuertes; alto contraste; lectura contundente; detalle medio viable en tela gruesa; cero delicadeza extrema",
    "mockup": "hoodie puesto (frontal y espalda)",
    "safeMargin": "respetar bolsillo canguro, capucha y costuras laterales"
  },
  "GORRA": {
    "trat": [
      "MODERN",
      "HEAVY",
      "SOFT"
    ],
    "layout": [
      "Emblema circular",
      "Sello descentrado",
      "Axial centrado",
      "Tarjeta interior"
    ],
    "density": [
      "Minimal",
      "Balanced"
    ],
    "hierarchy": [
      "OBJETO_DOMINANTE",
      "TEXTO_DOMINANTE"
    ],
    "scale": "motivo compacto de un solo foco en panel frontal curvo; texto breve y legible a tamaño reducido; silueta reconocible en miniatura; cero escenas completas; cero frases largas; detalle bajo viable para bordado, parche o impresión",
    "mockup": "gorra frontal y tres cuartos + acercamiento del panel",
    "safeMargin": "respetar costuras del panel, visera y botón superior"
  },
  "ILUSTRACION PREMIUM APPAREL": {
    "trat": [
      "SOFT",
      "MODERN"
    ],
    "layout": [
      "Editorial asimétrica",
      "Retícula áurea",
      "Órbita radial",
      "Arco y cúpula"
    ],
    "density": [
      "Balanced",
      "Heavy"
    ],
    "hierarchy": [
      "OBJETO_DOMINANTE",
      "BALANCEADO"
    ],
    "scale": "ilustración amplia para lienzo completo 4:5; detalle legible pero viable en textil premium; más profundidad que camiseta soft; atmósfera controlada; jerarquía clara; no es póster de pared",
    "mockup": "prenda premium o presentación textil enmarcada",
    "safeMargin": "respetar márgenes de impresión textil amplia"
  },
  "MUG": {
    "trat": [
      "MODERN",
      "SOFT",
      "EXPRESSIVE"
    ],
    "layout": [
      "Emblema circular",
      "Sello descentrado",
      "Banda horizontal",
      "Tarjeta interior"
    ],
    "density": [
      "Minimal",
      "Balanced"
    ],
    "hierarchy": [
      "TEXTO_DOMINANTE",
      "BALANCEADO",
      "OBJETO_DOMINANTE"
    ],
    "scale": "arte para zona imprimible visible de una taza; foco legible de frente, sin detalles criticos junto al asa; medidas dependen del proveedor",
    "mockup": "taza con asa visible en vista frontal y tres cuartos, mas vista plana del arte",
    "safeMargin": "deja margen en el area imprimible y confirma la plantilla exacta del proveedor"
  },
  "MOCHILA": {
    "trat": [
      "HEAVY",
      "MODERN"
    ],
    "layout": [
      "Emblema circular",
      "Axial centrado",
      "Banda horizontal",
      "Tarjeta interior"
    ],
    "density": [
      "Balanced",
      "Minimal"
    ],
    "hierarchy": [
      "OBJETO_DOMINANTE",
      "BALANCEADO"
    ],
    "scale": "motivo contenido para panel frontal o bolsillo delantero; un solo foco reconocible; cero escenas completas; detalle medio viable en lona o poliéster; lectura clara a distancia social",
    "mockup": "mochila frontal y tres cuartos + acercamiento del panel impreso",
    "safeMargin": "respetar cierres, costuras, correas y bordes del bolsillo; no extender el arte sobre herrajes"
  },
  "TOTE BAG": {
    "trat": [
      "SOFT",
      "MODERN"
    ],
    "layout": [
      "Axial centrado",
      "Emblema circular",
      "Editorial asimétrica",
      "Tarjeta interior"
    ],
    "density": [
      "Balanced",
      "Minimal"
    ],
    "hierarchy": [
      "BALANCEADO",
      "TEXTO_DOMINANTE",
      "OBJETO_DOMINANTE"
    ],
    "scale": "arte para cara frontal plana y amplia; admite composición generosa o patrón repetido en modelos de sublimación; detalle medio viable en tela; cero microtexto",
    "mockup": "bolso de frente plano + vista tres cuartos con asas visibles",
    "safeMargin": "respetar asas, costuras laterales y dobladillo inferior; no invadir la zona de las asas"
  },
  "FUNDA MÓVIL": {
    "trat": [
      "MODERN",
      "SOFT"
    ],
    "layout": [
      "Axial centrado",
      "Tarjeta interior",
      "Sello descentrado",
      "Emblema circular"
    ],
    "density": [
      "Minimal",
      "Balanced"
    ],
    "hierarchy": [
      "OBJETO_DOMINANTE",
      "BALANCEADO"
    ],
    "scale": "arte para trasera pequeña de funda; motivo compacto de trazo grueso; texto mínimo o nulo; cero microtexto y cero detalle fino; el recorte de cámara manda sobre la composición",
    "mockup": "funda en vista trasera plana + tres cuartos sobre teléfono",
    "safeMargin": "respetar recorte de cámara, bordes curvos y botones laterales; nada indispensable bajo el recorte"
  },
  "DISPLATE": {
    "trat": [
      "MODERN",
      "HEAVY"
    ],
    "layout": [
      "Retícula áurea",
      "Editorial asimétrica",
      "Arco y cúpula",
      "Tarjeta interior",
      "Sangrado total",
      "Split 2/3-1/3"
    ],
    "density": [
      "Balanced",
      "Heavy"
    ],
    "hierarchy": [
      "OBJETO_DOMINANTE",
      "BALANCEADO"
    ],
    "scale": "composición de póster a lienzo completo rectangular; full-bleed permitido; margen de seguridad obligatorio para marco/montaje; detalle alto permitido; textura y color ricos (sin sol, nubes ni cielo); lectura fuerte a distancia variable; fondo completo si la obra lo pide; NO usar lógica de camiseta, pecho ni estampado textil",
    "mockup": "lámina metálica en pared (ambiente real) + vista frontal plana",
    "safeMargin": "mínimo 5% del lienzo libre en los cuatro bordes para montaje seguro"
  },
  "STICKER INDIVIDUAL TROQUELADO": {
    "trat": [
      "MODERN",
      "EXPRESSIVE"
    ],
    "layout": [
      "Emblema circular",
      "Sello descentrado",
      "Banda horizontal",
      "Retícula áurea",
      "Tarjeta interior",
      "Editorial asimétrica"
    ],
    "density": [
      "Minimal",
      "Balanced"
    ],
    "hierarchy": [
      "OBJETO_DOMINANTE",
      "BALANCEADO",
      "TEXTO_DOMINANTE"
    ],
    "scale": "sticker individual troquelado: un solo foco reconocible en el diseño troquelado; texto breve o nulo; cero microtexto; la medida final del sticker depende del recorte (kiss/die-cut) y debe confirmarse con el proveedor",
    "mockup": "sticker individual sobre superficie objetivo con vista frontal del recorte y vista de montaje",
    "safeMargin": "margen de seguridad para recorte de vinilo pendiente de confirmación con el proveedor"
  },
  "STICKER SHEET": {
    "trat": [
      "MODERN",
      "EXPRESSIVE"
    ],
    "layout": [
      "Retícula áurea",
      "Banda horizontal",
      "Editorial asimétrica",
      "Sello descentrado",
      "Emblema circular",
      "Split 2/3-1/3"
    ],
    "density": [
      "Minimal",
      "Balanced"
    ],
    "hierarchy": [
      "OBJETO_DOMINANTE",
      "BALANCEADO"
    ],
    "scale": "sticker sheet con varios diseños en rejilla; cada tile respeta su zona de recorte; cero texto que se corte entre tiles; la medida final de la hoja depende del layout de corte y debe confirmarse con el proveedor",
    "mockup": "hoja de stickers con rejilla de corte y vista de montaje sobre superficie objetivo",
    "safeMargin": "margen de seguridad entre tiles y borde libre para recorte pendiente de confirmación con el proveedor"
  }
};

const PLACEMENT = {
  "CAMISETA SOFT": "pecho centrado medio (frente); la espalda solo si la ficha la pide",
  "CAMISETA APPAREL": "pecho izquierdo pequeño o espalda media editorial",
  "HOODIE": "pecho amplio o espalda oversized",
  "GORRA": "panel frontal de la gorra; composición compacta y centrada, respetando costuras, curva y visera",
  "ILUSTRACION PREMIUM APPAREL": "lienzo completo 4:5 sobre textil premium",
  "MUG": "zona imprimible de taza; diseno legible de frente y separado del asa",
  "MOCHILA": "panel frontal o bolsillo delantero; composición contenida respetando cierres, costuras y correas",
  "TOTE BAG": "cara frontal centrada en área plana amplia; admite repetición en modelos de sublimación",
  "FUNDA MÓVIL": "trasera completa respetando recorte de cámara y bordes curvos",
  "DISPLATE": "lienzo rectangular completo con margen de marco; pieza de pared, no prenda",
  "STICKER INDIVIDUAL TROQUELADO": "zona de recorte definida sobre la superficie objetivo; composición contenida en un solo tile",
  "STICKER SHEET": "rejilla de corte de hojas de stickers; tiles con zona de recorte y margen entre diseños"
};

const PRODUCT_RULES = {
  "CAMISETA SOFT": "CAMISETA SOFT: pecho centrado medio por defecto; la espalda solo si la ficha la pide. Respeta costuras laterales, cuello y dobladillo. Lectura clara a distancia social; cero microtexto. No uses lógica de póster, mural ni composición de prendas oversize.",
  "CAMISETA APPAREL": "CAMISETA APPAREL: pecho izquierdo pequeño o espalda media editorial. Estética de marca, aire negativo y menos masa pesada. Respeta costuras y zona de etiqueta. No uses composiciones oversized de hoodie ni lógica de póster.",
  "HOODIE": "HOODIE: pecho amplio o espalda oversized. Masas visuales fuertes, alto contraste y lectura contundente. Respeta bolsillo canguro, capucha y costuras laterales. No uses delicadeza extrema ni detalle que se pierda en tela gruesa.",
  "ILUSTRACION PREMIUM APPAREL": "ILUSTRACION PREMIUM APPAREL: lienzo completo 4:5 sobre textil premium. Más profundidad que camiseta soft, atmósfera controlada y jerarquía clara. No es póster de pared. Respeta los márgenes de impresión textil amplia.",
  "GORRA": "GORRA: diseña dentro del panel frontal pequeño y ligeramente curvo. Usa un foco claro, silueta reconocible a tamaño reducido y texto breve; conserva legibilidad y evita microtexto. Ajusta el detalle a una aplicación viable para gorra (bordado, parche o impresión) según el estilo; no supongas que todos los acabados son bordado. No extiendas el arte sobre costuras, visera ni paneles laterales salvo que se pida explícitamente. En la lámina de presentación muestra gorras reales de frente y en vista tres cuartos, con un acercamiento del área impresa o bordada.",
  "MUG": "MUG: crea arte para taza con asa, no lamina plana. Mantén el foco principal en el area visible, evita texto indispensable sobre el asa y conserva lectura en la curvatura. No inventes medidas ni afirmes que la plantilla esta validada; varia segun proveedor.",
  "MOCHILA": "MOCHILA: diseña para panel frontal o bolsillo delantero, no lienzo libre. Un solo foco reconocible; no extiendas el arte sobre cierres, costuras, correas ni herrajes. Detalle medio viable en lona o poliéster. La plantilla exacta varía según proveedor y modelo.",
  "TOTE BAG": "TOTE BAG: diseña para cara frontal plana y amplia. Respeta asas, costuras laterales y dobladillo. En modelos de sublimación se permite patrón repetido en toda la superficie; en algodón estándar, composición centrada. No afirmes medidas; varían por proveedor.",
  "FUNDA MÓVIL": "FUNDA MÓVIL: diseña para trasera pequeña con recorte de cámara. Trazo grueso, motivo compacto, texto mínimo o nulo; prohibido microtexto y detalle fino. Nada indispensable bajo el recorte de cámara ni sobre bordes curvos o botones. La plantilla varía por modelo de teléfono.",
  "DISPLATE": "DISPLATE: esto NO es una camiseta ni un estampado textil. Diseña una obra mural premium para impresión sobre metal. Usa composición rectangular completa (full-bleed permitido). Respeta margen de seguridad mínimo del 5% en los cuatro bordes para montaje. Permite detalle alto, textura rica y fondo completo de color plano o textura; la atmósfera se logra con color, textura, luz y contraste; paisaje, cielo, nubes y escenas completas están permitidos cuando el concepto lo pide (fantasía, espacio, naturaleza, gótico, retro, humor, etc.). Nada de degradados que se vean como banding ni ruido que ensucie el metal. La lectura debe funcionar tanto de cerca como de lejos. No uses lógica de pecho, espalda, panel frontal ni placement textil. El mockup debe mostrar la lámina en pared o ambiente real, nunca sobre cuerpo humano. Evita texto pegado a los bordes. La paleta debe ser sólida y limpia para impresión metálica.",
  "STICKER INDIVIDUAL TROQUELADO": "STICKER INDIVIDUAL TROQUELADO: diseña un solo sticker con recorte definido (kiss o die-cut) sobre la superficie objetivo; un solo foco reconocible; texto breve o nulo; cero microtexto; la medida final del sticker depende del recorte y debe confirmarse con el proveedor. No uses composición repetida ni rejilla de varios diseños.",
  "STICKER SHEET": "STICKER SHEET: diseña la hoja de stickers como rejilla con varios diseños; cada tile respeta su zona de recorte; cero texto que se corte entre tiles; margen entre tiles; la medida final de la hoja depende del layout de corte y debe confirmarse con el proveedor. No uses un solo sticker individual."
};

const PRINT_METHODS_BY_PRODUCT = {
  "CAMISETA SOFT": [
    "auto",
    "dtf",
    "sublimacion",
    "bordado"
  ],
  "CAMISETA APPAREL": [
    "auto",
    "dtf",
    "sublimacion",
    "bordado"
  ],
  "HOODIE": [
    "auto",
    "dtf",
    "sublimacion",
    "bordado"
  ],
  "ILUSTRACION PREMIUM APPAREL": [
    "auto",
    "dtf",
    "sublimacion",
    "bordado"
  ],
  "GORRA": [],
  "MUG": [
    "auto",
    "sublimacion"
  ],
  "MOCHILA": [
    "auto",
    "dtf",
    "sublimacion",
    "bordado",
    "parche"
  ],
  "TOTE BAG": [
    "auto",
    "dtf",
    "sublimacion",
    "bordado",
    "parche"
  ],
  "FUNDA MÓVIL": [
    "auto",
    "impresion"
  ],
  "DISPLATE": [
    "auto",
    "impresion"
  ],
  "STICKER INDIVIDUAL TROQUELADO": [
    "auto",
    "impresion"
  ],
  "STICKER SHEET": [
    "auto",
    "impresion"
  ]
};

const PRINT_METHOD_LABELS = {
  "auto": "Auto: conservar el arte y aplicar solo cuidados generales",
  "dtf": "DTF",
  "sublimacion": "Sublimacion (solo material compatible)",
  "bordado": "Bordado",
  "parche": "Parche bordado o tejido",
  "impresion": "Impresion segun proveedor"
};

const PRINT_PREP_RULES = {
  "auto": "AUTO: conserva el estilo, la composición y los detalles intencionales; aplica solo los cuidados generales de limpieza de bordes, contraste y lectura a escala del producto. No conviertas a vector ni simplifiques por defecto. La técnica, el material, las medidas y tolerancias finales deben confirmarse con el proveedor.",
  "dtf": "PREPARACIÓN DTF: conserva color y textura intencional; no añadas degradados ambientales ni de fondo. Pide contornos limpios, sin halos, píxeles sueltos ni líneas/huecos que desaparezcan a tamaño real. Mantén grosor de trazo y tamaño de detalle suficientes para la prenda; separación visible entre formas; contraste adecuado entre tinta y camiseta. Usa transparencias solo si el flujo RIP las respalda y confírmalo con el proveedor. Evita texturas excesivamente pequeñas o detalles que se pierdan al imprimir. Mantén el arte de impresión separado del mockup y no dibujes una base blanca de RIP. Fondo transparente solo si la herramienta puede producirlo; de lo contrario, fondo uniforme fácil de retirar en edición.",
  "sublimacion": "PREPARACIÓN PARA SUBLIMACIÓN: conserva color completo, degradados y detalle; no fuerces tintas planas. Mantén texto y elementos esenciales en zona segura; usa sangrado o repetición solo si la superficie lo permite. Asume sustrato blanco compatible y no simules tinta blanca. Separa el arte del mockup y confirma material/plantilla con el proveedor.",
  "bordado": "PREPARACIÓN PARA BORDADO: conserva concepto y dirección visual, pero traduce el dibujo a formas de hilo viables a escala real: áreas conectadas, contornos firmes, huecos abiertos y paleta reducida. Evita degradados, microtexto, líneas aisladas y puntadas demasiado finas. No declares el arte digitalizado ni listo para máquina.",
  "parche": "PREPARACIÓN PARA PARCHE: conserva concepto y estilo; usa silueta cerrada con borde delimitado, zonas de color amplias y separación visible entre detalles. Evita microtexto, degradados y líneas finas. No declares el arte listo para bordado/tejido sin digitalización, material y medidas del proveedor.",
  "impresion": "PREPARACIÓN PARA IMPRESIÓN: conserva estilo, color y detalle intencional; define bordes limpios, contraste y zona segura propios del producto. Separa el arte del mockup. La tecnología, el material, la resolución y las medidas finales dependen del proveedor."
};

function getPrintMethods(product) {
  return PRINT_METHODS_BY_PRODUCT[product] || ["auto"];
}

function getPrintPrepRule(product, method) {
  const allowed = product === "GORRA"
    ? ["auto", "bordado", "parche", "impresion"]
    : getPrintMethods(product);
  const chosen = allowed.indexOf(method || "auto") !== -1 ? (method || "auto") : "auto";
  let rule = PRINT_PREP_RULES[chosen] || PRINT_PREP_RULES.auto;
  if (product === "GORRA" && chosen === "auto") {
    rule += " Para cada dirección, elige bordado solo si el motivo es simple y conectado; parche si necesita emblema delimitado con más piezas; impresión si requiere degradados, líneas finas o texto mayor. Declara la elección como nota técnica, nunca como palabras dentro del arte.";
  }
  if (chosen === "sublimacion" && product === "MUG") rule += " Aplicar solo a taza con recubrimiento apto para sublimacion; confirmarlo con el proveedor.";
  else if (chosen === "sublimacion" && isTextile(product)) rule += " En textil, aplicar solo si la fibra es poliester compatible; no asumir que una camiseta de algodon admite sublimacion.";
  if (product === "GORRA") {
    const capLabels = { auto: "AUTO", bordado: "BORDADO", parche: "PARCHE", impresion: "IMPRESION DIRECTA" };
    rule = "GORRA · " + capLabels[chosen] + ": " + rule;
  }
  return "ESTILO VISUAL y PREPARACION TECNICA son decisiones separadas. " + rule;
}

const PRODUCT_MOCKUP_BASE = "HOJA COMERCIAL: entrega UNA sola hoja con esta estructura exacta. (1) BANDA SUPERIOR en celdas: SERIE (el nombre de serie del encabezado; si es «—», deja la celda SIN SERIE; prohibido inventar nombre) · CONCEPTO · MENSAJE · DATO (solo si el copy del prompt contiene ese dato; si no, celda vacía; prohibido inventar datos, cifras, versículos ni claims) · PRODUCTO (con su técnica de impresión) · MERCADO · ESTILO GENERAL (los nombres exactos de los estilos de las fichas: los tres distintos separados por « / »; uno solo si comparten estilo; prohibido inventar etiquetas nuevas). (2) TRES COLUMNAS, una por ficha; el encabezado sigue el eje del modo: si explora 3 audiencias, AUDIENCIA en palabras simples; si no, FICHA (01A · 01B · 01C) con su estilo. Bajo cada encabezado: mockup acorde a la AUDIENCIA DE ESA COLUMNA (edad, género y talla: infantil = niño o niña con talla infantil; femenino = mujer con corte femenino; masculino = hombre con corte masculino). (3) COLORES SUGERIDOS POR COLUMNA: 5 frontales planos del producto con el arte, en tonos que admita la paleta, cada uno rotulado con su nombre de color; omite tonos que destruyan contraste o legibilidad. (4) Fila inferior: DETALLES DE IMPRESIÓN · MOCKUPS ADICIONALES · PALETA GENERAL DE LA SERIE (muestras y nombres). Rotulación editorial permitida: serie, encabezados de columna, nombres de color, 'vista frontal' y 'vista espalda'. PROHIBIDO rotular DENTRO del arte y sus mockups: ningún código de ficha, nombre de estilo, jerarquía, tratamiento ni parámetro del prompt pintado en el producto o en los dibujos.";

const PRODUCT_MOCKUP_RULES = {
  /* [claude/correcciones-auditoria] Texto restaurado completo: f67e140 lo dejó cortado con
     "... [truncated]", que llegaba literal al prompt y perdía la prohibición de rótulos. */
  "CAMISETA SOFT": "FICHA SERIE (CAMISETA SOFT): entrega UNA sola hoja comercial con esta estructura exacta. (1) BANDA SUPERIOR en celdas: SERIE (el nombre de serie que aparezca en el encabezado del prompt; si es «—», deja la celda SIN SERIE; prohibido inventar nombre) · CONCEPTO · MENSAJE · DATO (solo si el copy del prompt contiene ese dato; si no, celda vacía; prohibido inventar datos, cifras, versículos ni claims) · PRODUCTO (con su técnica de estampado) · MERCADO · ESTILO GENERAL (los nombres exactos de los estilos de las fichas: los tres distintos separados por « / »; uno solo si las tres fichas comparten estilo; prohibido inventar etiquetas nuevas). (2) TRES COLUMNAS, una por ficha del set; el encabezado sigue el eje del modo: si el modo explora 3 audiencias, la AUDIENCIA en palabras simples del idioma del mercado; si no, la FICHA (01A · 01B · 01C) con su estilo. Bajo cada encabezado: el mockup lifestyle FRONTAL de cuerpo completo de una persona acorde a la AUDIENCIA DE ESA COLUMNA (edad, género y talla de la ficha: infantil = niño o niña con talla infantil; femenino = mujer con corte femenino; masculino = hombre con corte masculino), y el recuadro 'VISTA FRONTAL' con el arte en plano. TODO ES FRONTAL por defecto: dibuja la espalda (lifestyle de espaldas + recuadro 'VISTA ESPALDA') SOLO en la columna cuya ficha indique CARA DEL ESTAMPADO: ESPALDA; prohibido inventar vistas de espalda no pedidas ni mostrar personas de espaldas cuando la ficha es frontal. (3) COLORES SUGERIDOS POR COLUMNA: 5 frontales planos de la misma prenda con el arte, en los tonos de prenda que admita la paleta de ese diseño, cada uno rotulado con su nombre de color; omite cualquier tono que destruya contraste o legibilidad. (4) Fila inferior: DETALLES DE IMPRESIÓN (FRENTE) · MOCKUPS ADICIONALES (FRENTE) · PALETA GENERAL DE LA SERIE (muestras y nombres de color). Rotulación editorial de la HOJA permitida: serie, encabezados de columna (código de ficha 01A/01B/01C, nombre de estilo cuando el eje del modo lo pida, audiencia solo cuando sea el eje del modo), nombres de color, 'vista frontal' y 'vista espalda'. PROHIBIDO rotular DENTRO del arte y sus mockups: ningún código de ficha, nombre de estilo, jerarquía, tratamiento ni parámetro del prompt pintado en las prendas ni en los dibujos. Mantén exactamente el arte asignado a cada diseño en la cara correcta en todas sus vistas; no inventes, redibujes ni cambies el texto del arte en los mockups.",
  "CAMISETA APPAREL": "VISTAS: dos mockups de prenda fashion (plana o modelo); vista frontal y detalle del área impresa. La espalda solo si la ficha la pide; prohibido inventar vistas no pedidas. Respetar costuras y zona de etiqueta.",
  "HOODIE": "VISTAS: dos mockups de hoodie (uno oscuro y otro claro); vista frontal y espalda. Respetar bolsillo canguro, capucha y costuras laterales. Prohibido inventar vistas no pedidas.",
  "GORRA": "VISTAS: dos mockups de gorra (vista frontal y tres cuartos) y acercamiento del panel con el acabado elegido. Respetar costuras del panel, visera y botón superior.",
  "MUG": "VISTAS: taza con asa visible en vista frontal y tres cuartos, más vista plana del arte. No coloques texto indispensable sobre el asa; respeta la zona imprimible.",
  "MOCHILA": "VISTAS: dos mockups de mochila (frontal y tres cuartos) y acercamiento del panel impreso. Respetar cierres, costuras, correas y herrajes.",
  "TOTE BAG": "VISTAS: dos mockups de bolso (frente plano y tres cuartos con asas visibles). Respetar asas, costuras laterales y dobladillo inferior.",
  "FUNDA MÓVIL": "VISTAS: dos mockups de funda (trasera plana y tres cuartos sobre teléfono). Respetar recorte de cámara, bordes curvos y botones laterales.",
  "ILUSTRACION PREMIUM APPAREL": "VISTAS: dos mockups de prenda premium o presentación textil enmarcada; vista frontal y detalle del área impresa. Respetar márgenes de impresión textil amplia.",
  "STICKER INDIVIDUAL TROQUELADO": "VISTAS: VISTA FRONTAL del sticker troquelado con su borde blanco de corte visible, mostrado (1) plano sobre fondo claro neutro y (2) pegado en una superficie real (laptop, botella o libreta). Sin modelo con prenda; no uses reglas de camiseta. Borde de corte limpio y contraste suficiente entre el arte y su borde; sin degradados metálicos ni efectos 3D que impidan imprimir en vinilo. Prohibido inventar vistas no pedidas.",
  "STICKER SHEET": "VISTAS: VISTA FRONTAL de la hoja completa plana sobre fondo blanco o transparente (sin panel de color de fondo), con línea de corte y margen entre stickers visibles, y un mockup de uno o dos stickers pegados en una superficie real. Sin modelo con prenda; no uses reglas de camiseta. Cada tile distinto o con variación real; no repitas el mismo diseño más de dos veces. Prohibido inventar vistas no pedidas.",
  "DISPLATE": "VISTAS: dos mockups de placa mural metálica: uno frontal plano y otro en ambiente real (pared, habitación, setup). Nunca sobre cuerpo humano. Respetar el margen de montaje."
};

const PRODUCT_SURFACE = {
  "prenda": [
    "CAMISETA SOFT",
    "CAMISETA APPAREL",
    "HOODIE",
    "ILUSTRACION PREMIUM APPAREL"
  ],
  "pared": [
    "DISPLATE"
  ],
  "objeto": [
    "GORRA",
    "MUG",
    "MOCHILA",
    "TOTE BAG",
    "FUNDA MÓVIL",
    "STICKER INDIVIDUAL TROQUELADO",
    "STICKER SHEET"
  ]
};

function getProductSurface(product) {
  const p = String(product === undefined || product === null ? "" : product).trim();
  if (PRODUCT_SURFACE.prenda.indexOf(p) !== -1) return "prenda";
  if (PRODUCT_SURFACE.pared.indexOf(p) !== -1) return "pared";
  if (PRODUCT_SURFACE.objeto.indexOf(p) !== -1) return "objeto";
  return "objeto";
}

function getProductScaleDirective(product) {
  const bias = getProductBias(product);
  return bias.scale || "escala y superficie de impresión adecuadas al producto";
}

function getSafeMarginDirective(product) {
  const bias = getProductBias(product);
  return bias.safeMargin || "respetar márgenes de impresión del producto";
}

/* ============================================================
   CONTRATO TECNICO POR PRODUCTO — proporciones / composicion / area imprimible
   Amplia (sin reemplazar) los contratos creativos existentes:
   PRODUCT_BIAS, PLACEMENT, PRODUCT_RULES, PRODUCT_MOCKUP_RULES,
   PRINT_METHODS_BY_PRODUCT y PRODUCT_SURFACE.
   Diferencia que aporta este contrato:
     - file: dimensiones / proporcion del archivo de arte (lienzo).
     - composition: distribucion del arte dentro del lienzo (jerarquia, layouts, densidad).
     - surface: area imprimible real del producto (unidad, dimensiones, safe zone, bleed).
   Los datos fisicos NO verificados se declaran con `pendiente` (estado de
   verificacion pendiente) y nunca se inventan valores numericos.
   Cada campo incluye: measurementStatus (official|estimated|pending),
   confidenceLevel (high|medium|low), source, sourceUrl, retrievedAt, note.
   ============================================================ */

function makeField(value, status, confidence, source, sourceUrl, note) {
  return {
    value: value,
    measurementStatus: value === null ? 'pending' : (status || 'official'),
    confidenceLevel: confidence || 'high',
    source: source || 'Printful',
    sourceUrl: sourceUrl || 'https://www.printful.com/printful-design-guide',
    retrievedAt: new Date().toISOString(),
    note: note || ''
  };
}

function makePendingField(note) {
  return {
    value: null,
    measurementStatus: 'pending',
    confidenceLevel: 'low',
    source: 'Sublimex',
    sourceUrl: '',
    retrievedAt: new Date().toISOString(),
    note: note
  };
}

const PRODUCT_TECHNICAL = {
  "CAMISETA SOFT": {
    "file": {
      "aspectRatio": {
        "value": "variable",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "widthCm": {
        "value": 35.6,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "heightCm": {
        "value": 40.6,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "bleedCm": {
        "value": 0.3,
        "measurementStatus": "estimated",
        "confidenceLevel": "medium",
        "source": "Industry Standard",
        "sourceUrl": "",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Estándar industria DTG/DTF; Printful no especifica bleed"
      },
      "safeZoneCm": {
        "value": 1.0,
        "measurementStatus": "estimated",
        "confidenceLevel": "medium",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Printful: 0.5in from edges = 1.27cm; usamos 1.0 conservador"
      },
      "dpi": {
        "value": 300,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "transparency": {
        "value": true,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "format": {
        "value": "PNG",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      }
    },
    "surface": {
      "kind": {
        "value": "prenda",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "unit": {
        "value": "cm",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "widthCm": {
        "value": 30.5,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "heightCm": {
        "value": 40.6,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "safeZoneCm": {
        "value": 1.0,
        "measurementStatus": "estimated",
        "confidenceLevel": "medium",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Printful: 0.5in from edges = 1.27cm; usamos 1.0 conservador"
      },
      "bleedCm": {
        "value": 0.3,
        "measurementStatus": "estimated",
        "confidenceLevel": "medium",
        "source": "Industry Standard",
        "sourceUrl": "",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Estándar industria DTG/DTF; Printful no especifica bleed"
      }
    },
    "composition": {
      "hierarchy": [
        "BALANCEADO",
        "TEXTO_DOMINANTE",
        "OBJETO_DOMINANTE"
      ],
      "layouts": [
        "Axial centrado",
        "Emblema circular",
        "Columna apilada",
        "Tarjeta interior",
        "Banda horizontal",
        "Sangrado total",
        "Arco y cúpula",
        "Escalinata",
        "Editorial asimétrica",
        "Retícula áurea",
        "Sello descentrado",
        "Split 2/3-1/3",
        "Diagonal ascendente",
        "Diagonal descendente"
      ],
      "density": [
        "Balanced",
        "Minimal"
      ]
    },
    "measurementStatus": "official",
    "confidenceLevel": "high",
    "sourceUrl": "https://www.printful.com/printful-design-guide",
    "pendiente": []
  },
  "CAMISETA APPAREL": {
    "file": {
      "aspectRatio": {
        "value": "variable",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "widthCm": {
        "value": 30.5,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "heightCm": {
        "value": 40.6,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "bleedCm": {
        "value": 0.3,
        "measurementStatus": "estimated",
        "confidenceLevel": "medium",
        "source": "Industry Standard",
        "sourceUrl": "",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Estándar industria DTG/DTF; Printful no especifica bleed"
      },
      "safeZoneCm": {
        "value": 1.0,
        "measurementStatus": "estimated",
        "confidenceLevel": "medium",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Printful: 0.5in from edges = 1.27cm; usamos 1.0 conservador"
      },
      "dpi": {
        "value": 300,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "transparency": {
        "value": true,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "format": {
        "value": "PNG",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      }
    },
    "surface": {
      "kind": {
        "value": "prenda",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "unit": {
        "value": "cm",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "widthCm": {
        "value": 30.5,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "heightCm": {
        "value": 40.6,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "safeZoneCm": {
        "value": 1.0,
        "measurementStatus": "estimated",
        "confidenceLevel": "medium",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Printful: 0.5in from edges = 1.27cm; usamos 1.0 conservador"
      },
      "bleedCm": {
        "value": 0.3,
        "measurementStatus": "estimated",
        "confidenceLevel": "medium",
        "source": "Industry Standard",
        "sourceUrl": "",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Estándar industria DTG/DTF; Printful no especifica bleed"
      }
    },
    "composition": {
      "hierarchy": [
        "TEXTO_DOMINANTE",
        "BALANCEADO"
      ],
      "layouts": [
        "Sello descentrado",
        "Editorial asimétrica",
        "Tarjeta interior",
        "Split 2/3-1/3"
      ],
      "density": [
        "Minimal",
        "Balanced"
      ]
    },
    "measurementStatus": "official",
    "confidenceLevel": "high",
    "sourceUrl": "https://www.printful.com/printful-design-guide",
    "pendiente": []
  },
  "HOODIE": {
    "file": {
      "aspectRatio": {
        "value": "variable",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "widthCm": {
        "value": 35.6,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "heightCm": {
        "value": 35.6,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "bleedCm": {
        "value": 0.3,
        "measurementStatus": "estimated",
        "confidenceLevel": "medium",
        "source": "Industry Standard",
        "sourceUrl": "",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Estándar industria DTG/DTF; Printful no especifica bleed"
      },
      "safeZoneCm": {
        "value": 1.5,
        "measurementStatus": "estimated",
        "confidenceLevel": "medium",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Incluye margen bolsillo canguro (0.5in = 1.27cm + margen adicional)"
      },
      "dpi": {
        "value": 300,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "transparency": {
        "value": true,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "format": {
        "value": "PNG",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      }
    },
    "surface": {
      "kind": {
        "value": "prenda",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "unit": {
        "value": "cm",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "widthCm": {
        "value": 35.6,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "heightCm": {
        "value": 35.6,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "safeZoneCm": {
        "value": 1.5,
        "measurementStatus": "estimated",
        "confidenceLevel": "medium",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Incluye margen bolsillo canguro (0.5in = 1.27cm + margen adicional)"
      },
      "bleedCm": {
        "value": 0.3,
        "measurementStatus": "estimated",
        "confidenceLevel": "medium",
        "source": "Industry Standard",
        "sourceUrl": "",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Estándar industria DTG/DTF; Printful no especifica bleed"
      }
    },
    "composition": {
      "hierarchy": [
        "OBJETO_DOMINANTE",
        "BALANCEADO"
      ],
      "layouts": [
        "Sangrado total",
        "Tríptico de bandas",
        "Banda horizontal",
        "Diagonal descendente"
      ],
      "density": [
        "Heavy",
        "Balanced"
      ]
    },
    "measurementStatus": "official",
    "confidenceLevel": "high",
    "sourceUrl": "https://www.printful.com/printful-design-guide",
    "pendiente": [
      "validar area frontal exacta con bolsillo canguro (Sublimex)"
    ]
  },
  "GORRA": {
    "file": {
      "aspectRatio": {
        "value": "variable",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "widthCm": {
        "value": null,
        "measurementStatus": "pending",
        "confidenceLevel": "low",
        "source": "Sublimex",
        "sourceUrl": "",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Requiere plantilla panel frontal Sublimex"
      },
      "heightCm": {
        "value": 5.0,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "bleedCm": {
        "value": 0.3,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "safeZoneCm": {
        "value": 0.5,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "dpi": {
        "value": 300,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "transparency": {
        "value": true,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "format": {
        "value": "PNG",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      }
    },
    "surface": {
      "kind": {
        "value": "objeto",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "unit": {
        "value": "cm",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "widthCm": {
        "value": null,
        "measurementStatus": "pending",
        "confidenceLevel": "low",
        "source": "Sublimex",
        "sourceUrl": "",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Requiere plantilla panel frontal Sublimex"
      },
      "heightCm": {
        "value": 4.0,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "safeZoneCm": {
        "value": 0.5,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "bleedCm": {
        "value": 0.3,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      }
    },
    "composition": {
      "hierarchy": [
        "OBJETO_DOMINANTE",
        "TEXTO_DOMINANTE"
      ],
      "layouts": [
        "Axial centrado",
        "Emblema circular",
        "Retícula áurea",
        "Diagonal descendente",
        "Diagonal ascendente",
        "Banda horizontal",
        "Tarjeta interior",
        "Columna apilada",
        "Sello descentrado"
      ],
      "density": [
        "Minimal",
        "Balanced"
      ]
    },
    "measurementStatus": "official",
    "confidenceLevel": "high",
    "sourceUrl": "https://www.printful.com/printful-design-guide",
    "pendiente": [
      "plantilla exacta panel frontal Sublimex",
      "diferenciar area bordado vs DTF vs parche"
    ]
  },
  "MUG": {
    "file": {
      "aspectRatio": {
        "value": "9:3.5",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "widthCm": {
        "value": 22.9,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "heightCm": {
        "value": 8.9,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "bleedCm": {
        "value": 0.3,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "safeZoneCm": {
        "value": 0.6,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "dpi": {
        "value": 300,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "transparency": {
        "value": true,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "format": {
        "value": "PNG",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      }
    },
    "surface": {
      "kind": {
        "value": "objeto",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "unit": {
        "value": "cm",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "widthCm": {
        "value": 22.9,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "heightCm": {
        "value": 8.9,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "safeZoneCm": {
        "value": 0.6,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "bleedCm": {
        "value": 0.3,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      }
    },
    "composition": {
      "hierarchy": [
        "TEXTO_DOMINANTE",
        "BALANCEADO",
        "OBJETO_DOMINANTE"
      ],
      "layouts": [
        "Axial centrado",
        "Emblema circular",
        "Editorial asimétrica",
        "Retícula áurea",
        "Diagonal descendente",
        "Diagonal ascendente",
        "Banda horizontal",
        "Tarjeta interior",
        "Columna apilada",
        "Sangrado total",
        "Sello descentrado",
        "Split 2/3-1/3",
        "Arco y cúpula"
      ],
      "density": [
        "Minimal",
        "Balanced"
      ]
    },
    "measurementStatus": "official",
    "confidenceLevel": "high",
    "sourceUrl": "https://www.printful.com/printful-design-guide",
    "pendiente": [
      "zona asa 3.2 cm libre derecha",
      "borde superior/inferior 0.6-0.9 cm margen"
    ]
  },
  "MOCHILA": {
    "file": {
      "aspectRatio": {
        "value": "1:1",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "widthCm": {
        "value": 30.0,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "heightCm": {
        "value": 30.0,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "bleedCm": {
        "value": 0.3,
        "measurementStatus": "estimated",
        "confidenceLevel": "medium",
        "source": "Industry Standard",
        "sourceUrl": "",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Estándar industria DTG/DTF; Printful no especifica bleed"
      },
      "safeZoneCm": {
        "value": 1.0,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "dpi": {
        "value": 300,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "transparency": {
        "value": true,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "format": {
        "value": "PNG",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      }
    },
    "surface": {
      "kind": {
        "value": "objeto",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "unit": {
        "value": "cm",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "widthCm": {
        "value": 30.0,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "heightCm": {
        "value": 30.0,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "safeZoneCm": {
        "value": 1.0,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "bleedCm": {
        "value": 0.3,
        "measurementStatus": "estimated",
        "confidenceLevel": "medium",
        "source": "Industry Standard",
        "sourceUrl": "",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Estándar industria DTG/DTF; Printful no especifica bleed"
      }
    },
    "composition": {
      "hierarchy": [
        "OBJETO_DOMINANTE",
        "BALANCEADO"
      ],
      "layouts": [
        "Axial centrado",
        "Emblema circular",
        "Editorial asimétrica",
        "Retícula áurea",
        "Diagonal descendente",
        "Diagonal ascendente",
        "Banda horizontal",
        "Tarjeta interior",
        "Columna apilada",
        "Sello descentrado",
        "Split 2/3-1/3",
        "Arco y cúpula",
        "Escalinata"
      ],
      "density": [
        "Balanced",
        "Minimal"
      ]
    },
    "measurementStatus": "official",
    "confidenceLevel": "high",
    "sourceUrl": "https://www.printful.com/printful-design-guide",
    "pendiente": [
      "plantilla exacta panel frontal y bolsillo Sublimex"
    ]
  },
  "TOTE BAG": {
    "file": {
      "aspectRatio": {
        "value": "1:1",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "widthCm": {
        "value": 30.5,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "heightCm": {
        "value": 30.5,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "bleedCm": {
        "value": 0.3,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "safeZoneCm": {
        "value": 1.0,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "dpi": {
        "value": 300,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "transparency": {
        "value": true,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "format": {
        "value": "PNG",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      }
    },
    "surface": {
      "kind": {
        "value": "prenda",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "unit": {
        "value": "cm",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "widthCm": {
        "value": 30.5,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "heightCm": {
        "value": 30.5,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "safeZoneCm": {
        "value": 1.0,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "bleedCm": {
        "value": 0.3,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      }
    },
    "composition": {
      "hierarchy": [
        "BALANCEADO",
        "TEXTO_DOMINANTE",
        "OBJETO_DOMINANTE"
      ],
      "layouts": [
        "Axial centrado",
        "Emblema circular",
        "Editorial asimétrica",
        "Tarjeta interior"
      ],
      "density": [
        "Balanced",
        "Minimal"
      ]
    },
    "measurementStatus": "official",
    "confidenceLevel": "high",
    "sourceUrl": "https://www.printful.com/printful-design-guide",
    "pendiente": []
  },
  "FUNDA MÓVIL": {
    "file": {
      "aspectRatio": {
        "value": "variable",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "widthCm": {
        "value": null,
        "measurementStatus": "pending",
        "confidenceLevel": "low",
        "source": "Sublimex",
        "sourceUrl": "",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Requiere plantillas exactas por modelo (iPhone 16/Pro Max, Samsung S24/Ultra) - corte camara, botones, bordes curvos"
      },
      "heightCm": {
        "value": null,
        "measurementStatus": "pending",
        "confidenceLevel": "low",
        "source": "Sublimex",
        "sourceUrl": "",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Requiere plantillas exactas por modelo (iPhone 16/Pro Max, Samsung S24/Ultra) - corte camara, botones, bordes curvos"
      },
      "bleedCm": {
        "value": 0.3,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "safeZoneCm": {
        "value": 0.5,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "dpi": {
        "value": 300,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "transparency": {
        "value": true,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "format": {
        "value": "PNG",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      }
    },
    "surface": {
      "kind": {
        "value": "objeto",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "unit": {
        "value": "cm",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "widthCm": {
        "value": null,
        "measurementStatus": "pending",
        "confidenceLevel": "low",
        "source": "Sublimex",
        "sourceUrl": "",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Requiere plantillas exactas por modelo (iPhone 16/Pro Max, Samsung S24/Ultra) - corte camara, botones, bordes curvos"
      },
      "heightCm": {
        "value": null,
        "measurementStatus": "pending",
        "confidenceLevel": "low",
        "source": "Sublimex",
        "sourceUrl": "",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Requiere plantillas exactas por modelo (iPhone 16/Pro Max, Samsung S24/Ultra) - corte camara, botones, bordes curvos"
      },
      "safeZoneCm": {
        "value": 0.5,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "bleedCm": {
        "value": 0.3,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      }
    },
    "composition": {
      "hierarchy": [
        "OBJETO_DOMINANTE",
        "BALANCEADO"
      ],
      "layouts": [
        "Axial centrado",
        "Emblema circular",
        "Editorial asimétrica",
        "Retícula áurea",
        "Diagonal descendente",
        "Diagonal ascendente",
        "Banda horizontal",
        "Tarjeta interior",
        "Columna apilada",
        "Sello descentrado",
        "Arco y cúpula"
      ],
      "density": [
        "Minimal",
        "Balanced"
      ]
    },
    "measurementStatus": "official",
    "confidenceLevel": "high",
    "sourceUrl": "https://www.printful.com/printful-design-guide",
    "pendiente": [
      "plantillas exactas por modelo (iPhone 16/Pro Max, Samsung S24/Ultra) - corte camara, botones, bordes curvos"
    ]
  },
  "ILUSTRACION PREMIUM APPAREL": {
    "file": {
      "aspectRatio": {
        "value": "4:5",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "widthCm": {
        "value": 45.7,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "heightCm": {
        "value": 61.0,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "bleedCm": {
        "value": 0.5,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "safeZoneCm": {
        "value": 1.5,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "dpi": {
        "value": 300,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "transparency": {
        "value": true,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "format": {
        "value": "PNG",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      }
    },
    "surface": {
      "kind": {
        "value": "prenda",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "unit": {
        "value": "cm",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "widthCm": {
        "value": 45.7,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "heightCm": {
        "value": 61.0,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "safeZoneCm": {
        "value": 1.5,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "bleedCm": {
        "value": 0.5,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/printful-design-guide",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      }
    },
    "composition": {
      "hierarchy": [
        "OBJETO_DOMINANTE",
        "BALANCEADO"
      ],
      "layouts": [
        "Editorial asimétrica",
        "Retícula áurea",
        "Órbita radial",
        "Arco y cúpula"
      ],
      "density": [
        "Balanced",
        "Heavy"
      ]
    },
    "measurementStatus": "official",
    "confidenceLevel": "high",
    "sourceUrl": "https://www.printful.com/printful-design-guide",
    "pendiente": []
  },
  "DISPLATE": {
    "file": {
      "aspectRatio": {
        "value": 1.4,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Displate",
        "sourceUrl": "https://displate.com/about-preparation",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "widthCm": {
        "value": null,
        "measurementStatus": "pending",
        "confidenceLevel": "low",
        "source": "Displate",
        "sourceUrl": "https://displate.com/about-preparation",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Dimensiones M: 45x32cm, L: 67.5x48cm, XL: 90x64cm - requiere confirmar catálogo actual"
      },
      "heightCm": {
        "value": null,
        "measurementStatus": "pending",
        "confidenceLevel": "low",
        "source": "Displate",
        "sourceUrl": "https://displate.com/about-preparation",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Dimensiones M: 45x32cm, L: 67.5x48cm, XL: 90x64cm - requiere confirmar catálogo actual"
      },
      "bleedCm": {
        "value": 0.5,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Displate",
        "sourceUrl": "https://displate.com/about-preparation",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "safeZoneCm": {
        "value": 1.0,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Displate",
        "sourceUrl": "https://displate.com/about-preparation",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "dpi": {
        "value": 300,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Displate",
        "sourceUrl": "https://displate.com/about-preparation",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "transparency": {
        "value": false,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Displate",
        "sourceUrl": "https://displate.com/about-preparation",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "format": {
        "value": "PNG",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Displate",
        "sourceUrl": "https://displate.com/about-preparation",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      }
    },
    "surface": {
      "kind": {
        "value": "pared",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Displate",
        "sourceUrl": "https://displate.com/about-preparation",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "unit": {
        "value": "cm",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Displate",
        "sourceUrl": "https://displate.com/about-preparation",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "widthCm": {
        "value": null,
        "measurementStatus": "pending",
        "confidenceLevel": "low",
        "source": "Displate",
        "sourceUrl": "https://displate.com/about-preparation",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Dimensiones M: 45x32cm, L: 67.5x48cm, XL: 90x64cm - requiere confirmar catálogo actual"
      },
      "heightCm": {
        "value": null,
        "measurementStatus": "pending",
        "confidenceLevel": "low",
        "source": "Displate",
        "sourceUrl": "https://displate.com/about-preparation",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Dimensiones M: 45x32cm, L: 67.5x48cm, XL: 90x64cm - requiere confirmar catálogo actual"
      },
      "safeZoneCm": {
        "value": 1.0,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Displate",
        "sourceUrl": "https://displate.com/about-preparation",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "bleedCm": {
        "value": 0.5,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Displate",
        "sourceUrl": "https://displate.com/about-preparation",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      }
    },
    "composition": {
      "hierarchy": [
        "OBJETO_DOMINANTE",
        "BALANCEADO"
      ],
      "layouts": [
        "Retícula áurea",
        "Editorial asimétrica",
        "Arco y cúpula",
        "Tarjeta interior",
        "Sangrado total",
        "Split 2/3-1/3"
      ],
      "density": [
        "Balanced",
        "Heavy"
      ]
    },
    "measurementStatus": "official",
    "confidenceLevel": "high",
    "sourceUrl": "https://displate.com/about-preparation",
    "pendiente": [
      "dimensiones exactas por tamaño (M 45x32cm, L 67.5x48cm, XL 90x64cm)",
      "ratio 1.4:1 obligatorio para custom Displate"
    ]
  },
  "STICKER INDIVIDUAL TROQUELADO": {
    "file": {
      "aspectRatio": {
        "value": "variable",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/custom/stickers/die-cut",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "widthCm": {
        "value": null,
        "measurementStatus": "pending",
        "confidenceLevel": "low",
        "source": "Sublimex",
        "sourceUrl": "",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Requiere tamaños estándar Sublimex (3x3, 4x4, 5x5, 6x6 cm)"
      },
      "heightCm": {
        "value": null,
        "measurementStatus": "pending",
        "confidenceLevel": "low",
        "source": "Sublimex",
        "sourceUrl": "",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Requiere tamaños estándar Sublimex (3x3, 4x4, 5x5, 6x6 cm)"
      },
      "bleedCm": {
        "value": 0.3,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/custom/stickers/die-cut",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "safeZoneCm": {
        "value": 0.3,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/custom/stickers/die-cut",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "dpi": {
        "value": 300,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/custom/stickers/die-cut",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "transparency": {
        "value": true,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/custom/stickers/die-cut",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "format": {
        "value": "PNG",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/custom/stickers/die-cut",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      }
    },
    "surface": {
      "kind": {
        "value": "objeto",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/custom/stickers/die-cut",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "unit": {
        "value": "cm",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/custom/stickers/die-cut",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "widthCm": {
        "value": null,
        "measurementStatus": "pending",
        "confidenceLevel": "low",
        "source": "Sublimex",
        "sourceUrl": "",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Requiere tamaños estándar Sublimex (3x3, 4x4, 5x5, 6x6 cm)"
      },
      "heightCm": {
        "value": null,
        "measurementStatus": "pending",
        "confidenceLevel": "low",
        "source": "Sublimex",
        "sourceUrl": "",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": "Requiere tamaños estándar Sublimex (3x3, 4x4, 5x5, 6x6 cm)"
      },
      "safeZoneCm": {
        "value": 0.3,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/custom/stickers/die-cut",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "bleedCm": {
        "value": 0.3,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/custom/stickers/die-cut",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      }
    },
    "composition": {
      "hierarchy": [
        "OBJETO_DOMINANTE",
        "BALANCEADO",
        "TEXTO_DOMINANTE"
      ],
      "layouts": [
        "Emblema circular",
        "Sello descentrado",
        "Banda horizontal",
        "Retícula áurea",
        "Tarjeta interior",
        "Editorial asimétrica"
      ],
      "density": [
        "Minimal",
        "Balanced"
      ]
    },
    "measurementStatus": "official",
    "confidenceLevel": "high",
    "sourceUrl": "https://www.printful.com/custom/stickers/die-cut",
    "pendiente": [
      "tamaños estandar Sublimex (3x3, 4x4, 5x5, 6x6 cm)",
      "plantilla die-cut con linea de corte y bleed 3mm"
    ]
  },
  "STICKER SHEET": {
    "file": {
      "aspectRatio": {
        "value": "5.83:8.27",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/custom/stickers/die-cut/kiss-cut-sticker-sheet",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "widthCm": {
        "value": 14.8,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/custom/stickers/die-cut/kiss-cut-sticker-sheet",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "heightCm": {
        "value": 21.0,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/custom/stickers/die-cut/kiss-cut-sticker-sheet",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "bleedCm": {
        "value": 0.3,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/custom/stickers/die-cut/kiss-cut-sticker-sheet",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "safeZoneCm": {
        "value": 0.3,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/custom/stickers/die-cut/kiss-cut-sticker-sheet",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "dpi": {
        "value": 300,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/custom/stickers/die-cut/kiss-cut-sticker-sheet",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "transparency": {
        "value": true,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/custom/stickers/die-cut/kiss-cut-sticker-sheet",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "format": {
        "value": "PNG",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/custom/stickers/die-cut/kiss-cut-sticker-sheet",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      }
    },
    "surface": {
      "kind": {
        "value": "objeto",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/custom/stickers/die-cut/kiss-cut-sticker-sheet",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "unit": {
        "value": "cm",
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/custom/stickers/die-cut/kiss-cut-sticker-sheet",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "widthCm": {
        "value": 14.8,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/custom/stickers/die-cut/kiss-cut-sticker-sheet",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "heightCm": {
        "value": 21.0,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/custom/stickers/die-cut/kiss-cut-sticker-sheet",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "safeZoneCm": {
        "value": 0.3,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/custom/stickers/die-cut/kiss-cut-sticker-sheet",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      },
      "bleedCm": {
        "value": 0.3,
        "measurementStatus": "official",
        "confidenceLevel": "high",
        "source": "Printful",
        "sourceUrl": "https://www.printful.com/custom/stickers/die-cut/kiss-cut-sticker-sheet",
        "retrievedAt": "2026-12-07T11:48:21.899334",
        "note": ""
      }
    },
    "composition": {
      "hierarchy": [
        "OBJETO_DOMINANTE",
        "BALANCEADO",
        "TEXTO_DOMINANTE"
      ],
      "layouts": [
        "Emblema circular",
        "Sello descentrado",
        "Banda horizontal",
        "Retícula áurea",
        "Tarjeta interior",
        "Editorial asimétrica"
      ],
      "density": [
        "Minimal",
        "Balanced"
      ]
    },
    "measurementStatus": "official",
    "confidenceLevel": "high",
    "sourceUrl": "https://www.printful.com/custom/stickers/die-cut/kiss-cut-sticker-sheet",
    "pendiente": [
      "confirmar tamaño hoja A5 (14.8x21cm) y separacion 6mm Sublimex",
      "layout stickers por hoja (usuario define)"
    ]
  }
};

// Helper para compatibilidad legacy - extrae valor primitivo
function extractValue(obj) {
  if (obj && typeof obj === 'object' && 'value' in obj) {
    return obj.value;
  }
  return obj;
}

function getProductBias(product) {
  const p = String(product === undefined || product === null ? "" : product).trim();
  return PRODUCT_BIAS[p] || {};
}

/* ============================================================
   OCUPACION DEL ARTE SOBRE EL AREA IMPRIMIBLE (por producto)
   Espejo de OCCUPANCY_SPECS (scale-lock.js; un test exige que coincidan).
   Se usa para escribir en el prompt cuanto del area imprimible debe ocupar
   el arte, de modo que la IA de imagen no lo infle ni deforme la prenda y el
   vectorizado posterior conserve la proporcion.
   ============================================================ */
const PRODUCT_OCCUPANCY = {
  'CAMISETA SOFT': { hMin: 0.70, hMax: 1.00, vMin: 0.65, vMax: 0.90 },
  'CAMISETA APPAREL': { hMin: 0.60, hMax: 0.80, vMin: 0.60, vMax: 0.80 },
  'HOODIE': { hMin: 0.65, hMax: 0.85, vMin: 0.65, vMax: 0.85 },
  'GORRA': { hMin: 0.75, hMax: 0.95, vMin: 0.75, vMax: 0.95 },
  'MUG': { hMin: 0.90, hMax: 1.00, vMin: 0.90, vMax: 1.00 },
  'DISPLATE': { hMin: 0.80, hMax: 0.95, vMin: 0.80, vMax: 0.95 },
  'STICKER INDIVIDUAL TROQUELADO': { hMin: 0.85, hMax: 0.95, vMin: 0.85, vMax: 0.95 },
  'STICKER SHEET': { hMin: 0.85, hMax: 0.95, vMin: 0.85, vMax: 0.95 },
  'ILUSTRACION PREMIUM APPAREL': { hMin: 0.70, hMax: 0.90, vMin: 0.65, vMax: 0.85 },
  'MOCHILA': { hMin: 0.65, hMax: 0.85, vMin: 0.65, vMax: 0.85 },
  'TOTE BAG': { hMin: 0.65, hMax: 0.85, vMin: 0.65, vMax: 0.85 },
  'FUNDA MÓVIL': { hMin: 0.75, hMax: 0.95, vMin: 0.75, vMax: 0.95 }
};

function getProductOccupancyPhrase(product) {
  const o = PRODUCT_OCCUPANCY[String(product == null ? '' : product).trim()];
  if (!o) return '';
  const pct = function (n) { return Math.round(n * 100); };
  return 'PROPORCION: el arte ocupa ' + pct(o.hMin) + '-' + pct(o.hMax) + '% del ancho y ' + pct(o.vMin) + '-' + pct(o.vMax)
    + '% del alto del area imprimible; mantener el producto a escala real, sin agrandar ni deformar el arte ni la prenda; arte plano y frontal, sin distorsion por tela ni perspectiva';
}

function getProductTechnical(product) {
  const p = String(product === undefined || product === null ? "" : product).trim();
  const entry = PRODUCT_TECHNICAL[p] || {};
  const bias = getProductBias(p);
  const surfaceKind = getProductSurface(p);
  
  // Clonar file con normalización de alias transparency/transparencia
  const rawFile = entry.file || {};
  const file = Object.assign({}, rawFile);
  
  // Normalizar alias transparency/transparencia
  if (file.transparency !== undefined && file.transparencia === undefined) {
    file.transparencia = file.transparency;
  } else if (file.transparencia !== undefined && file.transparency === undefined) {
    file.transparency = file.transparencia;
  }
  
  // Clonar pendiente de file
  if (file.pendiente && Array.isArray(file.pendiente)) {
    file.pendiente = file.pendiente.slice();
  }
  
  const surface = Object.assign({ 
    kind: surfaceKind, 
    unit: "cm", 
    widthCm: null, 
    heightCm: null, 
    safeZoneCm: null, 
    bleedCm: null 
  }, entry.surface || {});
  
  const composition = {
    hierarchy: Array.isArray(bias.hierarchy) ? bias.hierarchy.slice() : [],
    layouts: Array.isArray(bias.layout) ? bias.layout.slice() : [],
    density: Array.isArray(bias.density) ? bias.density.slice() : []
  };
  
  let pendiente = Array.isArray(entry.pendiente) ? entry.pendiente.slice() : [];
  const filePend = Array.isArray(file.pendiente) ? file.pendiente : [];
  for (const item of filePend) { if (pendiente.indexOf(item) === -1) pendiente.push(item); }
  
  // Extraer valores para compatibilidad legacy
  const legacyFile = {};
  for (const [key, field] of Object.entries(entry.file || {})) {
    legacyFile[key] = extractValue(file[key]);
  }
  // Normalizar alias transparency/transparencia en legacy
  if (legacyFile.transparency !== undefined && legacyFile.transparencia === undefined) {
    legacyFile.transparencia = legacyFile.transparency;
  } else if (legacyFile.transparencia !== undefined && legacyFile.transparency === undefined) {
    legacyFile.transparency = legacyFile.transparencia;
  }
  
  const legacySurface = {};
  for (const [key, field] of Object.entries(entry.surface || {})) {
    legacySurface[key] = extractValue(surface[key]);
  }
  
  return {
    product: p,
    surface: legacySurface,
    file: legacyFile,
    composition: composition,
    pendiente: pendiente,
    scale: getProductScaleDirective(p),
    safeMargin: getSafeMarginDirective(p),
    // Nueva estructura completa con procedencia
    _technical: {
      file: entry.file,
      surface: entry.surface,
      composition: composition,
      measurementStatus: entry.measurementStatus,
      confidenceLevel: entry.confidenceLevel,
      sourceUrl: entry.sourceUrl,
      pendiente: entry.pendiente
    }
  };
}

/* Layouts coherentes y producibles por producto (prefijos del catálogo).
   Sin entrada = catálogo completo (prendas planas, tote y murales).
   GORRA: panel frontal pequeño y curvo; sin sangrados, campos divididos ni
   lecturas circulares. MUG: curva + asa; sin órbitas ni bandas múltiples.
   FUNDA MÓVIL: carcasa pequeña con recorte de cámara; sin sangrados ni
   fragmentación. MOCHILA: panel con cierres; sin sangrados ni órbitas.
   Mínimo 9 por producto: el dedup intra-set (3) siempre es posible. */
const PRODUCT_LAYOUT_ALLOW = {
  "GORRA": [
    "Axial centrado",
    "Emblema circular",
    "Retícula áurea",
    "Diagonal descendente",
    "Diagonal ascendente",
    "Banda horizontal",
    "Tarjeta interior",
    "Columna apilada",
    "Sello descentrado"
  ],
  "MUG": [
    "Axial centrado",
    "Emblema circular",
    "Editorial asimétrica",
    "Retícula áurea",
    "Diagonal descendente",
    "Diagonal ascendente",
    "Banda horizontal",
    "Tarjeta interior",
    "Columna apilada",
    "Sangrado total",
    "Sello descentrado",
    "Split 2/3-1/3",
    "Arco y cúpula"
  ],
  "FUNDA MÓVIL": [
    "Axial centrado",
    "Emblema circular",
    "Editorial asimétrica",
    "Retícula áurea",
    "Diagonal descendente",
    "Diagonal ascendente",
    "Banda horizontal",
    "Tarjeta interior",
    "Columna apilada",
    "Sello descentrado",
    "Arco y cúpula"
  ],
  "MOCHILA": [
    "Axial centrado",
    "Emblema circular",
    "Editorial asimétrica",
    "Retícula áurea",
    "Diagonal descendente",
    "Diagonal ascendente",
    "Banda horizontal",
    "Tarjeta interior",
    "Columna apilada",
    "Sello descentrado",
    "Split 2/3-1/3",
    "Arco y cúpula",
    "Escalinata"
  ]
};

/* [claude/correcciones-auditoria] Restaurados desde 528dc1a: se perdieron en
   f67e140 (FASE 0) y el motor los llama protegidos con typeof, así que su
   ausencia vaciaba en silencio la HOJA COMERCIAL y las reglas de colocación. */
function getPlacement(product) {
  return PLACEMENT[product] || PLACEMENT["CAMISETA SOFT"];
}

function getProductRule(product) {
  return PRODUCT_RULES[product] || "";
}

function getMockupRule(product) {
  const soft = PRODUCT_MOCKUP_RULES["CAMISETA SOFT"];
  if (product === "CAMISETA SOFT") return soft;
  const extra = PRODUCT_MOCKUP_RULES[product];
  if (extra) return PRODUCT_MOCKUP_BASE + " " + extra;
  return soft;
}

function isWallArt(product) {
  return product === "DISPLATE";
}

function isHeadwear(product) {
  return product === "GORRA";
}

function isTextile(product) {
  return product !== "DISPLATE" && product !== "MUG" && product !== "FUNDA MÓVIL";
}

function isDrinkware(product) {
  return product === "MUG";
}

function isCase(product) {
  return product === "FUNDA MÓVIL";
}

function isBag(product) {
  return product === "MOCHILA" || product === "TOTE BAG";
}

function getPendingProducts() {
  const pending = [];
  for (const [product, entry] of Object.entries(PRODUCT_TECHNICAL)) {
    const surface = entry.surface || {};
    const width = surface.widthCm;
    const height = surface.heightCm;
    if ((width && width.value === null) || (height && height.value === null)) {
      pending.push(product);
    }
  }
  return pending;
}

// getTechnicalSurfaceSimple — versión simplificada para uso externo (extrae valores primitivos)
// No se exporta globalmente para no colisionar con product-artwork-adapter.js (FASE 1)
const getTechnicalSurfaceSimple = function(product) {
  const p = String(product === undefined || product === null ? "" : product).trim();
  const entry = PRODUCT_TECHNICAL[p];
  if (!entry || !entry.surface) return null;
  
  const surface = entry.surface;
  const result = {};
  for (const [key, field] of Object.entries(surface)) {
    if (field && typeof field === 'object' && 'value' in field) {
      result[key] = field.value;
    } else {
      result[key] = field;
    }
  }
  // Add transparency and format from file
  const file = entry.file || {};
  if (file.transparency && typeof file.transparency === 'object' && 'value' in file.transparency) {
    result.transparency = file.transparency.value;
  } else if (file.transparency !== undefined) {
    result.transparency = file.transparency;
  }
  if (file.format && typeof file.format === 'object' && 'value' in file.format) {
    result.format = file.format.value;
  } else if (file.format !== undefined) {
    result.format = file.format;
  }
  return result;
};

/* Compatibilidad global */
window.PRODUCT_BIAS = PRODUCT_BIAS;
window.PLACEMENT = PLACEMENT;
window.PRODUCT_RULES = PRODUCT_RULES;
window.PRODUCT_MOCKUP_RULES = PRODUCT_MOCKUP_RULES;
window.PRODUCT_LAYOUT_ALLOW = PRODUCT_LAYOUT_ALLOW;
window.PRINT_METHODS_BY_PRODUCT = PRINT_METHODS_BY_PRODUCT;
window.PRINT_METHOD_LABELS = PRINT_METHOD_LABELS;
window.PRINT_PREP_RULES = PRINT_PREP_RULES;
window.getPrintMethods = getPrintMethods;
window.getPrintPrepRule = getPrintPrepRule;
window.getProductSurface = getProductSurface;
window.PRODUCT_SURFACE = PRODUCT_SURFACE;
window.PRODUCT_TECHNICAL = PRODUCT_TECHNICAL;
window.getProductTechnical = getProductTechnical;
window.getProductOccupancyPhrase = getProductOccupancyPhrase;
window.PRODUCT_OCCUPANCY = PRODUCT_OCCUPANCY;
window.getPendingProducts = getPendingProducts;
// getTechnicalSurface es provisto por product-artwork-adapter.js (FASE 1)
window.getPlacement = getPlacement;
window.getProductRule = getProductRule;
window.getMockupRule = getMockupRule;
window.isWallArt = isWallArt;
window.isHeadwear = isHeadwear;
window.isTextile = isTextile;
window.isDrinkware = isDrinkware;
window.isCase = isCase;
window.isBag = isBag;

