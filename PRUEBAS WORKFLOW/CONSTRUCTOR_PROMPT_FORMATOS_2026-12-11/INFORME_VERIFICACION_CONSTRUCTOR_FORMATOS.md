# Verificacion: Constructor de Prompt - Formatos de Salida

Fecha: 2026-12-11
Rama: feat/constructor-prompt-expansion
Commit: faac263
Main: d0ca672 (INTACTO - no modificado)

## Problema reportado
El usuario observo que, en la interfaz desplegada en Vercel, el selector de
"Formato de salida" existia visualmente pero el prompt generado NO cambiaba
al cambiar de ideas -> series -> exploration.

## Diagnostico
El commit previo e4c053c ("feat: Add output format selector...") subio solo la
CAPA DE UI:
- radios `input[name="outputFormat"]` (ideas/series/exploration)
- `renderOutputFormat()` que los repinta
- `outputFormat` leido en el click handler y guardado en el historial

Pero `construirPrompt()` seguia usando el bloque HARDCODEADO:
    const formatoSalida = d.noGospel ? `--- SERIE #...` : `--- SERIE #...`;
`d.outputFormat` nunca se consumia -> selector decorativo, prompt identico.

Evidencia (navegador sobre deploy 16b1b3):
    ideas == series   : True
    series == explor  : True
    ideas == explor   : True
    usesDOutputFormat : false

## Cambios aplicados (commit faac263)
1. `buildFormatIdeas(d, marketLabel, families)`      - 5 propuestas independientes
2. `buildFormatSeries(d, marketLabel, families)`     - 5 artes con hilo conductor
3. `buildFormatExploration(d, marketLabel, families)` - 5-7 propuestas por familia/banco
4. `getFamiliesForMarket(noGospel, marketKey)`        - familias por idioma y modo
5. `buildOutputSection(d)`                            - selector por `d.outputFormat`
6. `construirPrompt()` usa `buildOutputSection(d)` en vez del bloque hardcodeado
7. `renderOutputFormat()` agregado al INIT

Bug critico corregido: backticks escapados (\` y \${) introducidos por script
Python de edicion -> `node --check` fallaba con SyntaxError en linea 371.
La pagina queda con JS roto si se sube sin corregir.

Bug de UI corregido: dos paneles numerados "2." (Formato de salida + Reglas).
Renumeracion 1..8 verificada en el deploy.

## Verificacion
Entorno: navegador real (Chrome via Browser Use) + HTTP local (python -m http.server)

### Sintaxis
node --check sobre el script inline extraido: exit 0 (OK)

### LOCAL (http://127.0.0.1:8899/constructor-prompt.html)
- buildOutputSection/buildFormatIdeas/buildFormatSeries/buildFormatExploration: function
- usesDOutputFormat: true
- GOSPEL: ideas==series False | series==explor False | ideas==explor False
- SECULAR: ideas==series False | series==explor False
- Campos del Taller presentes: ideas OK | series OK | exploration OK
- exploration gospel -> "- Salvación" ; exploration secular -> "- Streetwear"
- Secular NO contiene "IDENTIDAD CRISTIANA": True

### DEPLOY VERCEL (https://opencode-taller-833hf15ni-eddies-projects-2161f482.vercel.app)
- buildOutputSection: true | buildFormatIdeas: true | usesDOutputFormat: true
- Paneles: 1.Mercado 2.Formato 3.Reglas 4.ReglasDiseno 5.Datos 6.Memoria 7.Prompt 8.Historial
- GOSPEL: ideas==series False | series==explor False | ideas==explor False
- SECULAR: ideas==series False | series==explor False
- Marcadores: "LISTA DE IDEAS VARIADAS" / "--- SERIE #1 ---" / "EXPLORACIÓN POR FAMILIAS" = True
- exploration gospel -> "- Salvación": True | exploration secular -> "- Streetwear": True
- Secular sin teologia: True

## Estado de ramas
main / origin/main = d0ca672 (sin cambios)
origin/feat/constructor-prompt-expansion = faac263 (pusheado)


---

## Actualizacion 2026-12-11 (commit b10a23a)

Rama: feat/constructor-prompt-redesign-2026 y feat/constructor-prompt-expansion (ambas en b10a23a, fast-forward)
Main: d0ca672 (INTACTO)

### 1. Rediseño de interfaz (sistema del Taller)
- Head nuevo con tokens: --bg #0E131F, --bg-2 #161B28, --bg-3 #1A1F2C, --bg-4 #252A37,
  --text, --text-dim, --accent #F66018, --gospel, --secular, radios 4/8/12/16/9999,
  --font-head Montserrat / --font-body Spline Sans / --font-mono Fira Code.
- Barra superior fija compartida: 6 enlaces (Taller, Editor de bancos, Motor de lenguajes,
  Sistema matriz, Constructor de Prompt, Constructor de Prompt IA) + accion
  "Revisar con IA" en la barra de utilidades.
- Sub-barra del modulo: titulo + interruptor Modo Gospel / Comercial (badge cambia a
  MODO GOSPEL / MODO SECULAR y el panel de reglas intercambia).
- Columna izquierda: 4 pestanas paso a paso - 1. Mercado y Salida, 2. Reglas,
  3. Datos de la serie, 4. Producto y Bancos.
- Columna derecha fija: 9. Prompt Generado + Generar/Copiar/Limpiar,
  7. Memoria / Registro Anterior (colapsable), 10. Historial de Prompts Generados.
- Recordatorio tecnico de paletas movido a un desplegable dentro de Control de calidad.

### 2. Bugs de runtime corregidos (pre-existentes en 6e208c6)
1. `${mercadoConfig.config}` -> `${marketConfig}` (mercadoConfig es string).
   Error: "ReferenceError: mercadoConfig is not defined @3364".
2. `${d.noGospel ? reglasSeculares : reglasGospel}` -> `${reglasEspecificas}`
   (variables inexistentes). Error: "ReferenceError: reglasGospel is not defined @3369".
   Sin esta correccion el prompt quedaba truncado en 36 caracteres.
3. SECUENCIA CORRECTA: el prompt generado pasa de 36 chars a 7.783 chars.
4. ${d.seccionAtelieruta} nunca se pasaba al construir el prompt: la seccion de
   AtelieRUTA se calculaba y se descartaba. Corregido a la variable local
   seccionAtelieruta. Ahora el bloque "DIRECCION VISUAL Y COMPETENCIA" aparece
   solo cuando el toggle esta activo.

### 3. Verificacion automatica (Chrome headless --dump-dom, perfil limpio)
Bateria cp_final3.html: 49/49 PASS (antes 50/53 con 3 FAIL por el bug AtelieRUTA).

Checks clave:
- 4 tabs / 4 tabpanels; 69 estilos; atIndustry 20; atRegion 34; atEra 20;
  atIndustryRef 10; market 4 radios; outputFormat 3 radios; reglas gospel 6 /
  secular 4 / diseno 4.
- Tab por clic + flecha derecha del teclado.
- Modo secular: badge SECULAR, panel secular visible, gospel oculto, placeholder
  "Michael Jordan", sin "REGLAS GOSPEL (activas)".
- 3 formatos: ideas != series != exploration; ideas contiene
  "LISTA DE IDEAS VARIADAS"; series contiene "SERIE #"; exploration contiene
  "EXPLORACION POR FAMILIAS"; ideas pide 5 propuestas.
- Determinismo OFF: misma entrada -> mismo prompt (d1 === d2).
- AtelieRUTA ON: incluye DIRECCION VISUAL Y COMPETENCIA, "Coherencia de estilo
  NN/100", "Paleta sugerida", "BUSQUEDAS DE REFERENCIA" y difiere del prompt OFF.
- Persistencia: constructorAtelieruta.enabled = true en localStorage.
- Secular + AtelieRUTA ON: incluye AtelieRUTA y marca MODO SECULAR, sin reglas gospel.
- Memoria: el texto del textarea aparece inyectado en el prompt.
- Historial: >= 3 entradas tras varias generaciones (8 en la prueba).
- Boton "Revisar con IA" enganchado en la barra superior: copia el prompt y
  muestra toast; sin prompt pide generarlo antes (no lanza excepcion).

### 4. Entrega visual
Screenshot: PRUEBAS WORKFLOW/CONSTRUCTOR_PROMPT_FORMATOS_2026-12-11/constructor-prompt-rediseño-2026-12-11.png
(1440x1400, tema oscuro aplicado: body rgb(14,19,31), Montserrat en h1 20px,
Spline Sans en body, .output-box mono 12.5px, .pod-nav sticky top 0 con 6 enlaces).
