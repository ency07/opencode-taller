# Integración AtelieRUTA en Constructor de Prompt — Módulo opcional con toggle

Fecha: 2026-12-11
Rama: feat/constructor-prompt-expansion
Main: d0ca672 (INTACTO - no modificado)

## Objetivo
Unificar AtelieRUTA (motor de exploración visual) con el Constructor de Prompt sin
duplicar herramientas, y con la condición explícita del usuario: si no da valor,
se desactiva con un interruptor SIN volver a codificar.

## Qué se integró (2 piezas de AtelieRUTA con valor real)
A) Las 50 reglas de compatibilidad -> coherencia de estilo con notas y score.
B) Las 4 capas de busqueda (20 queries) -> bloque de busquedas de competencia.

## Lo que NO se integro (y por que)
- Los scores de "Innovacion" y "Saturacion" de AtelieRUTA: son heuristicas sin
  datos de mercado (0 fetch / 0 XHR / 0 API en el archivo). Serian theater.
- El generador de listing Etsy de AtelieRUTA: duplica el prompt de salida y no
  depende de los campos reales del Taller.
- Los prompts Midjourney/SD/DALLE de AtelieRUTA: el Constructor ya genera el
  prompt para IA externa con los campos del Taller.

## Interruptor (toggle)
Panel "6. Direccion visual y competencia" -> checkbox
"Incluir direccion visual y competencia en el prompt".

- OFF (por defecto): el prompt es IDENTICO al que existia antes. Cero impacto.
- ON: se anade el bloque DIRECCION VISUAL Y COMPETENCIA al prompt.
- El estado (enabled + 4 valores) se persiste en localStorage: "constructorAtelieruta".
  Sobrevive recargas. Si el modulo no sirve -> se desmarca y no hay que tocar codigo.

## Cambios en constructor-prompt.html
1. <script type="application/json" id="atelierutaConfig"> - config embebida
   (styles, industries, regions, eras, audiences, palettes, eraTone, compat[50],
   searchLayers[4x5], langTerms, audienceGift, typo). Extraida programaticamente
   de atelieruta-v2.html, no transcrita a mano.
2. Panel UI "6. Direccion visual y competencia" + renumeracion (Memoria 7,
   Prompt 8, Historial 9).
3. Motor JS: atLoadState/atSaveState, atBuildPalette (HSL + WCAG real contra
   3 prendas), atComputeCoherence (aplica las 50 reglas), atBuildSearches
   (20 queries en 4 capas, determinista), atRenderCoherence, atBuildPromptSection.
4. construirPrompt(): anade ${seccionAtelieruta} antes del bloque de formato.
5. INIT: carga estado, renderiza selects, aplica toggle, cablea listeners.

## Verificacion (Chrome CDP real, http://127.0.0.1:8899)

### Sintaxis
node --check sobre el script inline extraido: exit 0 (OK)

### Toggle OFF
- bodyHidden: true
- prompt SIN bloque "DIRECCION VISUAL Y COMPETENCIA": true
- longitud prompt OFF: 4667 chars

### Toggle ON
- bodyHidden: false
- prompt CON bloque: true
- longitud prompt ON: 7279 chars
- prompts distintos OFF vs ON: true

### Persistencia entre recargas
Tras recargar con localStorage precargado:
  toggleOn: true | bodyVisible: true
  style: Cyberpunk | industry: Esports | region: Japan | era: Y2K

### Coherencia recalculada al cambiar selects
- Antes (Cyberpunk/Esports/Japan/Y2K): 84/100 - Coherente
- Despues (Neo Gothic/Esports/Japan/Future): 42/100 - Incoherente
  (regla real: "Estilo clasico con epoca futurista: revisa la intencion")
- cambio: true

### Modo Gospel y Secular
- Gospel: bloque presente, tipografia "Rajdhani / Orbitron / cuerpo: JetBrains Mono",
  regla aplicada "+12 Estetica de neon y HUD muy alineada con esports"
- Secular: bloque presente, sin teologia dentro del bloque (verificado)

### Contenido generado (muestra real)
  Direccion: Architecture x Brutalist - LATAM Medieval
  Coherencia de estilo: 86/100 - Afinidad fuerte
  - El brutalismo nace en la arquitectura: referencia directa y rica. (+14)
  Paleta sugerida (Analoga): #0a0a0a, #ffffff, #d94012, #666666, #dfa60c, #d3184a
  Contraste verificado (WCAG >= 3:1): Negra 5/6 - Blanca 4/6 - Crema 4/6
  Prenda recomendada: Negra
  BUSBQUEDAS... 20 queries en 4 capas (Descubrimiento, Referencia historica,
  Competencia, Ejecucion) con enlaces a Pinterest/Etsy/Behance/Google/Redbubble

## Evidencia visual
panel-atelieruta-encendido.png (captura del panel con el modulo encendido)

## Nota sobre determinismo
La paleta y las busquedas NO usan azar: mismas entradas -> mismo resultado.
Se elimino el PRNG de AtelieRUTA para que el Constructor sea reproducible.
