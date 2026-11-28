'use strict';

/* ============================================================
   DATA PRODUCTOS — REGLAS Y SESGOS POR SOPORTE
   Define cómo debe comportarse el arte según el producto físico.
   Diferenciación real: textil vs lámina metálica vs gorra.
   ============================================================ */

const PRODUCT_BIAS = {
  "CAMISETA SOFT": {
    trat: ["SOFT", "MODERN"],
    /* Unión de layouts compatibles con los perfiles HEAVY/SOFT/MODERN.
       El perfil estructural gobierna la arquitectura; el producto no debe
       penalizar después una composición que el propio generador permite. */
    layout: [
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
    density: ["Balanced", "Minimal"],
    hierarchy: ["BALANCEADO", "TEXTO_DOMINANTE", "OBJETO_DOMINANTE"],
    scale: "gráfico de pecho medio FRONTAL por defecto (la espalda solo si la ficha la pide); lectura clara a distancia social; silueta reconocible; cero microtexto; fondo controlado o transparente; detalle medio-bajo viable en tela suave",
    mockup: "camiseta puesta (frontal y tres cuartos)",
    safeMargin: "respetar costuras laterales, cuello y dobladillo inferior"
  },
  "CAMISETA APPAREL": {
    trat: ["MODERN", "SOFT"],
    layout: [
      "Sello descentrado",
      "Editorial asimétrica",
      "Tarjeta interior",
      "Split 2/3-1/3"
    ],
    density: ["Minimal", "Balanced"],
    hierarchy: ["TEXTO_DOMINANTE", "BALANCEADO"],
    scale: "gráfico compacto para pecho izquierdo o composición editorial de espalda media; mucho aire negativo; estética de marca; tipografía con intención; menos masa pesada",
    mockup: "prenda fashion (plana o modelo)",
    safeMargin: "respetar costuras y zona de etiqueta"
  },
  "HOODIE": {
    trat: ["HEAVY", "MODERN"],
    layout: [
      "Sangrado total",
      "Tríptico de bandas",
      "Banda horizontal",
      "Diagonal descendente"
    ],
    density: ["Heavy", "Balanced"],
    hierarchy: ["OBJETO_DOMINANTE", "BALANCEADO"],
    scale: "gráfico amplio que aprovecha el frente o espalda oversized; masas visuales fuertes; alto contraste; lectura contundente; detalle medio viable en tela gruesa; cero delicadeza extrema",
    mockup: "hoodie puesto (frontal y espalda)",
    safeMargin: "respetar bolsillo canguro, capucha y costuras laterales"
  },
  "GORRA": {
    trat: ["MODERN", "HEAVY", "SOFT"],
    layout: [
      "Emblema circular",
      "Sello descentrado",
      "Axial centrado",
      "Tarjeta interior"
    ],
    density: ["Minimal", "Balanced"],
    hierarchy: ["OBJETO_DOMINANTE", "TEXTO_DOMINANTE"],
    scale: "motivo compacto de un solo foco en panel frontal curvo; texto breve y legible a tamaño reducido; silueta reconocible en miniatura; cero escenas completas; cero frases largas; detalle bajo viable para bordado, parche o impresión",
    mockup: "gorra frontal y tres cuartos + acercamiento del panel",
    safeMargin: "respetar costuras del panel, visera y botón superior"
  },
  "ILUSTRACION PREMIUM APPAREL": {
    trat: ["SOFT", "MODERN"],
    layout: [
      "Editorial asimétrica",
      "Retícula áurea",
      "Órbita radial",
      "Arco y cúpula"
    ],
    density: ["Balanced", "Heavy"],
    hierarchy: ["OBJETO_DOMINANTE", "BALANCEADO"],
    scale: "ilustración amplia para lienzo completo 4:5; detalle legible pero viable en textil premium; más profundidad que camiseta soft; atmósfera controlada; jerarquía clara; no es póster de pared",
    mockup: "prenda premium o presentación textil enmarcada",
    safeMargin: "respetar márgenes de impresión textil amplia"
  },
  "MUG": {
    trat: ["MODERN", "SOFT", "EXPRESSIVE"],
    layout: ["Emblema circular", "Sello descentrado", "Banda horizontal", "Tarjeta interior"],
    density: ["Minimal", "Balanced"],
    hierarchy: ["TEXTO_DOMINANTE", "BALANCEADO", "OBJETO_DOMINANTE"],
    scale: "arte para zona imprimible visible de una taza; foco legible de frente, sin detalles criticos junto al asa; medidas dependen del proveedor",
    mockup: "taza con asa visible en vista frontal y tres cuartos, mas vista plana del arte",
    safeMargin: "deja margen en el area imprimible y confirma la plantilla exacta del proveedor"
  },
  "MOCHILA": {
    trat: ["HEAVY", "MODERN"],
    layout: [
      "Emblema circular",
      "Axial centrado",
      "Banda horizontal",
      "Tarjeta interior"
    ],
    density: ["Balanced", "Minimal"],
    hierarchy: ["OBJETO_DOMINANTE", "BALANCEADO"],
    scale: "motivo contenido para panel frontal o bolsillo delantero; un solo foco reconocible; cero escenas completas; detalle medio viable en lona o poliéster; lectura clara a distancia social",
    mockup: "mochila frontal y tres cuartos + acercamiento del panel impreso",
    safeMargin: "respetar cierres, costuras, correas y bordes del bolsillo; no extender el arte sobre herrajes"
  },
  "TOTE BAG": {
    trat: ["SOFT", "MODERN"],
    layout: [
      "Axial centrado",
      "Emblema circular",
      "Editorial asimétrica",
      "Tarjeta interior"
    ],
    density: ["Balanced", "Minimal"],
    hierarchy: ["BALANCEADO", "TEXTO_DOMINANTE", "OBJETO_DOMINANTE"],
    scale: "arte para cara frontal plana y amplia; admite composición generosa o patrón repetido en modelos de sublimación; detalle medio viable en tela; cero microtexto",
    mockup: "bolso de frente plano + vista tres cuartos con asas visibles",
    safeMargin: "respetar asas, costuras laterales y dobladillo inferior; no invadir la zona de las asas"
  },
  "FUNDA MÓVIL": {
    trat: ["MODERN", "SOFT"],
    layout: [
      "Axial centrado",
      "Tarjeta interior",
      "Sello descentrado",
      "Emblema circular"
    ],
    density: ["Minimal", "Balanced"],
    hierarchy: ["OBJETO_DOMINANTE", "BALANCEADO"],
    scale: "arte para trasera pequeña de funda; motivo compacto de trazo grueso; texto mínimo o nulo; cero microtexto y cero detalle fino; el recorte de cámara manda sobre la composición",
    mockup: "funda en vista trasera plana + tres cuartos sobre teléfono",
    safeMargin: "respetar recorte de cámara, bordes curvos y botones laterales; nada indispensable bajo el recorte"
  },
  "DISPLATE": {
    trat: ["MODERN", "HEAVY"],
    layout: [
      "Retícula áurea",
      "Editorial asimétrica",
      "Arco y cúpula",
      "Tarjeta interior",
      "Sangrado total",
      "Split 2/3-1/3"
    ],
    density: ["Balanced", "Heavy"],
    hierarchy: ["OBJETO_DOMINANTE", "BALANCEADO"],
    scale: "composición de póster a lienzo completo rectangular; full-bleed permitido; margen de seguridad obligatorio para marco/montaje; detalle alto permitido; atmósfera y textura ricas; lectura fuerte a distancia variable; fondo completo si la obra lo pide; NO usar lógica de camiseta, pecho ni estampado textil",
    mockup: "lámina metálica en pared (ambiente real) + vista frontal plana",
    safeMargin: "mínimo 5% del lienzo libre en los cuatro bordes para montaje seguro"
  },
  "STICKER INDIVIDUAL TROQUELADO": {
    trat: ["MODERN", "EXPRESSIVE"],
    layout: ["Emblema circular", "Sello descentrado", "Banda horizontal", "Retícula áurea", "Tarjeta interior", "Editorial asimétrica"],
    density: ["Minimal", "Balanced"],
    hierarchy: ["OBJETO_DOMINANTE", "BALANCEADO", "TEXTO_DOMINANTE"],
    scale: "sticker individual troquelado: un solo foco reconocible en el diseño troquelado; texto breve o nulo; cero microtexto; la medida final del sticker depende del recorte (kiss/die-cut) y debe confirmarse con el proveedor",
    mockup: "sticker individual sobre superficie objetivo con vista frontal del recorte y vista de montaje",
    safeMargin: "margen de seguridad para recorte de vinilo pendiente de confirmación con el proveedor"
  },
  "STICKER SHEET": {
    trat: ["MODERN", "EXPRESSIVE"],
    layout: ["Retícula áurea", "Banda horizontal", "Editorial asimétrica", "Sello descentrado", "Emblema circular", "Split 2/3-1/3"],
    density: ["Minimal", "Balanced"],
    hierarchy: ["OBJETO_DOMINANTE", "BALANCEADO"],
    scale: "sticker sheet con varios diseños en rejilla; cada tile respeta su zona de recorte; cero texto que se corte entre tiles; la medida final de la hoja depende del layout de corte y debe confirmarse con el proveedor",
    mockup: "hoja de stickers con rejilla de corte y vista de montaje sobre superficie objetivo",
    safeMargin: "margen de seguridad entre tiles y borde libre para recorte pendiente de confirmación con el proveedor"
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
  "DISPLATE": "DISPLATE: esto NO es una camiseta ni un estampado textil. Diseña una obra mural premium para impresión sobre metal. Usa composición rectangular completa (full-bleed permitido). Respeta margen de seguridad mínimo del 5% en los cuatro bordes para montaje. Permite detalle alto, atmósfera, textura rica y fondo completo. La lectura debe funcionar tanto de cerca como de lejos. No uses lógica de pecho, espalda, panel frontal ni placement textil. El mockup debe mostrar la lámina en pared o ambiente real, nunca sobre cuerpo humano. Evita texto pegado a los bordes. La paleta debe ser sólida y limpia para impresión metálica.",
  "STICKER INDIVIDUAL TROQUELADO": "STICKER INDIVIDUAL TROQUELADO: diseña un solo sticker con recorte definido (kiss o die-cut) sobre la superficie objetivo; un solo foco reconocible; texto breve o nulo; cero microtexto; la medida final del sticker depende del recorte y debe confirmarse con el proveedor. No uses composición repetida ni rejilla de varios diseños.",
  "STICKER SHEET": "STICKER SHEET: diseña la hoja de stickers como rejilla con varios diseños; cada tile respeta su zona de recorte; cero texto que se corte entre tiles; margen entre tiles; la medida final de la hoja depende del layout de corte y debe confirmarse con el proveedor. No uses un solo sticker individual."
};

/* La preparacion de impresion es una capa aparte del estilo visual.
   No participa en la seleccion creativa de estilo/layout/objeto. */
const PRINT_METHODS_BY_PRODUCT = {
  "CAMISETA SOFT": ["auto", "dtf", "sublimacion", "bordado"],
  "CAMISETA APPAREL": ["auto", "dtf", "sublimacion", "bordado"],
  "HOODIE": ["auto", "dtf", "sublimacion", "bordado"],
  "ILUSTRACION PREMIUM APPAREL": ["auto", "dtf", "sublimacion", "bordado"],
  "GORRA": [],
  "MUG": ["auto", "sublimacion"],
  "MOCHILA": ["auto", "dtf", "sublimacion", "bordado", "parche"],
  "TOTE BAG": ["auto", "dtf", "sublimacion", "bordado", "parche"],
  "FUNDA MÓVIL": ["auto", "impresion"],
  "DISPLATE": ["auto", "impresion"],
  "STICKER INDIVIDUAL TROQUELADO": ["auto", "impresion"],
  "STICKER SHEET": ["auto", "impresion"]
};
const PRINT_METHOD_LABELS = {
  auto: "Auto: conservar el arte y aplicar solo cuidados generales",
  dtf: "DTF",
  sublimacion: "Sublimacion (solo material compatible)",
  bordado: "Bordado",
  parche: "Parche bordado o tejido",
  impresion: "Impresion segun proveedor"
};
const PRINT_PREP_RULES = {
  auto: "AUTO: conserva el estilo, la composición y los detalles intencionales; aplica solo los cuidados generales de limpieza de bordes, contraste y lectura a escala del producto. No conviertas a vector ni simplifiques por defecto. La técnica, el material, las medidas y tolerancias finales deben confirmarse con el proveedor.",
  dtf: "PREPARACIÓN DTF: conserva color y textura intencional; no añadas degradados ambientales ni de fondo. Pide contornos limpios, sin halos, píxeles sueltos ni líneas/huecos que desaparezcan a tamaño real. Mantén grosor de trazo y tamaño de detalle suficientes para la prenda; separación visible entre formas; contraste adecuado entre tinta y camiseta. Usa transparencias solo si el flujo RIP las respalda y confírmalo con el proveedor. Evita texturas excesivamente pequeñas o detalles que se pierdan al imprimir. Mantén el arte de impresión separado del mockup y no dibujes una base blanca de RIP. Fondo transparente solo si la herramienta puede producirlo; de lo contrario, fondo uniforme fácil de retirar en edición.",
  sublimacion: "PREPARACIÓN PARA SUBLIMACIÓN: conserva color completo, degradados y detalle; no fuerces tintas planas. Mantén texto y elementos esenciales en zona segura; usa sangrado o repetición solo si la superficie lo permite. Asume sustrato blanco compatible y no simules tinta blanca. Separa el arte del mockup y confirma material/plantilla con el proveedor.",
  bordado: "PREPARACIÓN PARA BORDADO: conserva concepto y dirección visual, pero traduce el dibujo a formas de hilo viables a escala real: áreas conectadas, contornos firmes, huecos abiertos y paleta reducida. Evita degradados, microtexto, líneas aisladas y puntadas demasiado finas. No declares el arte digitalizado ni listo para máquina.",
  parche: "PREPARACIÓN PARA PARCHE: conserva concepto y estilo; usa silueta cerrada con borde delimitado, zonas de color amplias y separación visible entre detalles. Evita microtexto, degradados y líneas finas. No declares el arte listo para bordado/tejido sin digitalización, material y medidas del proveedor.",
  impresion: "PREPARACIÓN PARA IMPRESIÓN: conserva estilo, color y detalle intencional; define bordes limpios, contraste y zona segura propios del producto. Separa el arte del mockup. La tecnología, el material, la resolución y las medidas finales dependen del proveedor."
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
  "CAMISETA SOFT": "FICHA SERIE (CAMISETA SOFT): entrega UNA sola hoja comercial con esta estructura exacta. (1) BANDA SUPERIOR en celdas: SERIE (el nombre de serie que aparezca en el encabezado del prompt; si es «—», deja la celda SIN SERIE; prohibido inventar nombre) · CONCEPTO · MENSAJE · DATO (solo si el copy del prompt contiene ese dato; si no, celda vacía; prohibido inventar datos, cifras, versículos ni claims) · PRODUCTO (con su técnica de estampado) · MERCADO · ESTILO GENERAL (los nombres exactos de los estilos de las fichas: los tres distintos separados por « / »; uno solo si las tres fichas comparten estilo; prohibido inventar etiquetas nuevas). (2) TRES COLUMNAS, una por ficha del set; el encabezado sigue el eje del modo: si el modo explora 3 audiencias, la AUDIENCIA en palabras simples del idioma del mercado; si no, la FICHA (01A · 01B · 01C) con su estilo. Bajo cada encabezado: el mockup lifestyle FRONTAL de cuerpo completo de una persona acorde a la AUDIENCIA DE ESA COLUMNA (edad, género y talla de la ficha: infantil = niño o niña con talla infantil; femenino = mujer con corte femenino; masculino = hombre con corte masculino), y el recuadro 'VISTA FRONTAL' con el arte en plano. TODO ES FRONTAL por defecto: dibuja la espalda (lifestyle de espaldas + recuadro 'VISTA ESPALDA') SOLO en la columna cuya ficha indique CARA DEL ESTAMPADO: ESPALDA; prohibido inventar vistas de espalda no pedidas ni mostrar personas de espaldas cuando la ficha es frontal. (3) COLORES SUGERIDOS POR COLUMNA: 5 frontales planos de la misma prenda con el arte, en los tonos de prenda que admita la paleta de ese diseño, cada uno rotulado con su nombre de color; omite cualquier tono que destruya contraste o legibilidad. (4) Fila inferior: DETALLES DE IMPRESIÓN (FRENTE) · MOCKUPS ADICIONALES (FRENTE) · PALETA GENERAL DE LA SERIE (muestras y nombres de color). Rotulación editorial de la HOJA permitida: serie, encabezados de columna (código de ficha 01A/01B/01C, nombre de estilo cuando el eje del modo lo pida, audiencia solo cuando sea el eje del modo), nombres de color, 'vista frontal' y 'vista espalda'. PROHIBIDO rotular DENTRO del arte y sus mockups: ningún código de ficha, nombre de estilo, jerarquía, tratamiento ni parámetro del prompt pintado en las prendas ni en los dibujos. Mantén exactamente el arte asignado a cada diseño en la cara correcta en todas sus vistas; no inventes, redibujes ni cambies el texto del arte en los mockups.",
  "CAMISETA APPAREL": "VISTAS: dos mockups de prenda fashion (plana o modelo); vista frontal y detalle del área impresa. La espalda solo si la ficha la pide; prohibido inventar vistas no pedidas. Respetar costuras y zona de etiqueta.",
  "HOODIE": "VISTAS: dos mockups de hoodie (uno oscuro y otro claro); vista frontal y espalda. Respetar bolsillo canguro, capucha y costuras laterales. Prohibido inventar vistas no pedidas.",
  "GORRA": "VISTAS: dos mockups de gorra (vista frontal y tres cuartos) y acercamiento del panel con el acabado elegido. Respetar costuras del panel, visera y botón superior.",
  "MUG": "VISTAS: taza con asa visible en vista frontal y tres cuartos, más vista plana del arte. No coloques texto indispensable sobre el asa; respeta la zona imprimible.",
  "MOCHILA": "VISTAS: dos mockups de mochila (frontal y tres cuartos) y acercamiento del panel impreso. Respetar cierres, costuras, correas y herrajes.",
  "TOTE BAG": "VISTAS: dos mockups de bolso (frente plano y tres cuartos con asas visibles). Respetar asas, costuras laterales y dobladillo inferior.",
  "FUNDA MÓVIL": "VISTAS: dos mockups de funda (trasera plana y tres cuartos sobre teléfono). Respetar recorte de cámara, bordes curvos y botones laterales.",
  "ILUSTRACION PREMIUM APPAREL": "VISTAS: dos mockups de prenda premium o presentación textil enmarcada; vista frontal y detalle del área impresa. Respetar márgenes de impresión textil amplia.",
  "DISPLATE": "VISTAS: dos mockups de placa mural metálica: uno frontal plano y otro en ambiente real (pared, habitación, setup). Nunca sobre cuerpo humano. Respetar el margen de montaje."
};

/* ============================================================
   HELPERS DE PRODUCTO
   ============================================================ */

function getProductBias(product) {
  return PRODUCT_BIAS[product] || PRODUCT_BIAS["CAMISETA SOFT"];
}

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

/* Superficie de presentación del mockup comercial (etapa 1 multiproducto).
   Clasifica el SOPORTE del mockup, no la imprimibilidad: prenda / pared / objeto.
   No altera PRODUCT_BIAS, reglas de producto, umbrales ni preparación técnica.
   Nota: isTextile() no sirve para esto (marca como textil a GORRA/MOCHILA/TOTE y
   como no textil a MUG/FUNDA/DISPLATE), porque la superficie del mockup es otra
   categoría. */
const PRODUCT_SURFACE = {
  prenda: ["CAMISETA SOFT", "CAMISETA APPAREL", "HOODIE", "ILUSTRACION PREMIUM APPAREL"],
  pared: ["DISPLATE"],
  objeto: ["GORRA", "MUG", "MOCHILA", "TOTE BAG", "FUNDA MÓVIL", "STICKER INDIVIDUAL TROQUELADO", "STICKER SHEET"]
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
   ============================================================ */
const PRODUCT_TECHNICAL = {
  "CAMISETA SOFT": { pendiente: ["dimensiones del lienzo de la prenda (cm)", "medidas de sangrado (cm)"] },
  "CAMISETA APPAREL": { pendiente: ["dimensiones del lienzo de la prenda (cm)", "medidas de sangrado (cm)"] },
  "HOODIE": { pendiente: ["dimensiones del lienzo de la prenda (cm)", "medidas de sangrado (cm)"] },
  "ILUSTRACION PREMIUM APPAREL": { file: { aspectRatio: "4:5", widthCm: null, heightCm: null, bleedCm: null, safeZoneCm: null, dpi: null, transparency: false, pendiente: ["dimensiones de impresion textil (cm)", "medidas de sangrado (cm)"] }, pendiente: ["medidas de sangrado (cm)"] },
  "DISPLATE": { file: { aspectRatio: null, widthCm: null, heightCm: null, bleedCm: null, safeZoneCm: "5% del lienzo para montaje", dpi: null, transparency: false, pendiente: ["dimensiones exactas de la lamina metalica (cm)", "medidas de montaje (cm)"] }, pendiente: [] },
  "GORRA": { pendiente: ["dimensiones del panel de la gorra (cm)", "medidas de recorte (cm)"] },
  "MUG": { pendiente: ["dimensiones del area imprimible de la taza (cm)", "medidas de recorte/asa (cm)"] },
  "MOCHILA": { pendiente: ["dimensiones del panel impreso (cm)", "medidas de recorte/herrajes (cm)"] },
  "TOTE BAG": { pendiente: ["dimensiones de la cara plana (cm)", "medidas de recorte (cm)"] },
  "FUNDA MÓVIL": { pendiente: ["dimensiones de la trasera (cm)", "medidas de recorte de camara (cm)"] },
  "STICKER INDIVIDUAL TROQUELADO": { surface: { kind: "objeto", unit: "cm", widthCm: null, heightCm: null, safeZoneCm: null, bleedCm: null }, file: { aspectRatio: null, widthCm: null, heightCm: null, dpi: 300, format: "PNG", transparencia: true, bleedCm: null, safeZoneCm: null, pendiente: ["dimensiones exactas del sticker troquelado (cm)", "medidas de recorte (kiss/die-cut) (cm)"] }, pendiente: ["dimensiones exactas del sticker (cm)", "medidas de recorte (kiss/die-cut) (cm)"] },
  "STICKER SHEET": { surface: { kind: "objeto", unit: "cm", widthCm: null, heightCm: null, safeZoneCm: null, bleedCm: null }, file: { aspectRatio: null, widthCm: null, heightCm: null, dpi: 300, format: "PNG", transparencia: true, bleedCm: null, safeZoneCm: null, pendiente: ["dimensiones exactas de la hoja de stickers (cm)", "layout de corte (cm)"] }, pendiente: ["dimensiones exactas de la hoja (cm)", "medidas de corte entre tiles (cm)"] }
};

function getProductTechnical(product) {
  const p = String(product === undefined || product === null ? "" : product).trim();
  const entry = PRODUCT_TECHNICAL[p] || {};
  const bias = getProductBias(p);
  const surfaceKind = getProductSurface(p);
  const file = Object.assign({}, entry.file, { pendiente: (Array.isArray(entry.file && entry.file.pendiente) ? entry.file.pendiente.slice() : []) });
  const surface = Object.assign({ kind: surfaceKind, unit: "cm", widthCm: null, heightCm: null, safeZoneCm: null, bleedCm: null }, entry.surface || {});
  const composition = {
    hierarchy: Array.isArray(bias.hierarchy) ? bias.hierarchy.slice() : [],
    layouts: Array.isArray(bias.layout) ? bias.layout.slice() : [],
    density: Array.isArray(bias.density) ? bias.density.slice() : []
  };
  let pendiente = Array.isArray(entry.pendiente) ? entry.pendiente.slice() : [];
  const filePend = Array.isArray(file.pendiente) ? file.pendiente : [];
  for (const item of filePend) { if (pendiente.indexOf(item) === -1) pendiente.push(item); }
  return {
    product: p,
    surface: surface,
    file: file,
    composition: composition,
    pendiente: pendiente,
    scale: getProductScaleDirective(p),
    safeMargin: getSafeMarginDirective(p)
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
  "GORRA": ["Axial centrado", "Emblema circular", "Retícula áurea", "Diagonal descendente", "Diagonal ascendente", "Banda horizontal", "Tarjeta interior", "Columna apilada", "Sello descentrado"],
  "MUG": ["Axial centrado", "Emblema circular", "Editorial asimétrica", "Retícula áurea", "Diagonal descendente", "Diagonal ascendente", "Banda horizontal", "Tarjeta interior", "Columna apilada", "Sangrado total", "Sello descentrado", "Split 2/3-1/3", "Arco y cúpula"],
  "FUNDA MÓVIL": ["Axial centrado", "Emblema circular", "Editorial asimétrica", "Retícula áurea", "Diagonal descendente", "Diagonal ascendente", "Banda horizontal", "Tarjeta interior", "Columna apilada", "Sello descentrado", "Arco y cúpula"],
  "MOCHILA": ["Axial centrado", "Emblema circular", "Editorial asimétrica", "Retícula áurea", "Diagonal descendente", "Diagonal ascendente", "Banda horizontal", "Tarjeta interior", "Columna apilada", "Sello descentrado", "Split 2/3-1/3", "Arco y cúpula", "Escalinata"]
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
window.isDrinkware = isDrinkware;
window.isCase = isCase;
window.isBag = isBag;