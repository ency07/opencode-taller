# Rediseño · Pantalla Taller (index.html) — sistema del diseño adjunto

Fecha: 2026-12-11
Rama: `feat/taller-rediseno-2026`
Base: `main` intacta (`d0ca672`)

## Qué se usó como referencia

- `Taller POD.html` (Stitch): barra global fija con 6 enlaces + Revisar con IA,
  sub-barra de contexto/pasos/modo, rail de 3 pestañas con acordeones y pie fijo,
  vistas de resultados y Control de calidad con registro de paletas en desplegable.
- `taller_pod_design_system.md`: tokens dark (`#0E131F` → `#303542`, primario
  `#F66018`, secundario `#ADC6FF`/`#0566D9`, success/warning/error), tipografía
  Montserrat / Spline Sans / Fira Code, radios 4/8/12/16/9999 y espaciado 4px.
- `Constructor de Prompt.html`: estructura de barra de utilidades con Revisar con IA.

## Cambios aplicados

### 1. `styles.css` — sistema de diseño unificado
- Reemplazado el bloque `:root` de grafito/ámbar por los tokens del design system:
  `--bg #0E131F`, `--panel #161B28`, `--panel-alt #1A1F2C`, `--surface-high #252A37`,
  `--surface-highest #303542`, `--surface-lowest #090E1A`, `--line #2B303D`,
  `--line2 #727786`, `--text #DEE2F3`, `--mut #A6ABBB`, `--acc #ADC6FF`,
  `--acc-ink #002E6A`, `--good #10B981`, `--bad #FFB4AB`, `--bad-bg #93000A`,
  `--warn #F59E0B`, más `--primary #F66018`, `--primary-ink #1A0500`,
  `--primary-soft #FFB599`, `--secondary #0566D9`, `--on-secondary #002E6A`,
  radios `--r-sm 4px / --r 8px / --r-md 12px / --r-lg 16px` y las 3 fuentes.
- Se sustituyeron los hex hardcodeados de la paleta anterior por sus equivalentes
  del sistema (bordes, texto secundario, acentos, estados, primario).
- Cuerpo → `var(--font-body)` (Spline Sans), mono → `var(--font-mono)` (Fira Code).
- Añadido bloque final: titulares en Montserrat, `summary` sin marcador, barra
  superior fija (`.app-topbar`) con nave de 6 enlaces y estado de página, `.topbar-nav`,
  `.btn-revisar` con contador, `.rail-footer` (pie fijo del rail) y estilos del
  registro de paletas.

### 2. `index.html` — estructura
- Eliminada la nave antigua (`.pod-nav` inline, no fija) y el header aparte.
- Nueva barra superior fija `.app-topbar` > `.shell` > `.topbar` con:
  marca, `nav.topbar-nav` con los 6 enlaces (Taller con `aria-current="page"`),
  y utilidades: `#btnRevisarIA` (con contador `#contadorRevisarIA`), `#btnMemory`
  y `#btnAI` (conservados sus ids, que ya tienen listener en `ia-analisis.js`/`sync-supabase.js`).
- Fuentes cargadas en `<head>` (Montserrat, Spline Sans, Fira Code).
- Los 4 botones de acción (#btnDirector, #btnBuild, #btnNewSet, #btnReset) movidos a
  `<footer class="rail-footer">`, fuera de los `:scope > .actions` que reorganiza
  `taller-shell.js`, para que queden fijos en el pie del rail y no se repartan a las pestañas.
- "Control de calidad" gana un desplegable `.palette-log` con `#registroPaletas`
  y el marcador "01A · 01B · 01C".
- Nueva include: `js/registro-paletas.js` (defer).

### 3. `js/taller-shell.js` — acordeón por defecto
- `abiertos` pasó de `{contexto:true, producto:true}` a `{idea:true}`: queda
  abierta **La idea y audiencia** y el resto arranca colapsado con su conteo.

### 4. `js/registro-paletas.js` — nuevo
- Registro técnico de paletas data-driven: lee `#cards .vcard` (nombre, estilo y
  los `.sw` con los colores del esquema que escribe el motor) y renderiza filas
  con muestras. Sin fichas → estado vacío y detalle cerrado. Observa `#cards` para
  actualizarse en cada generación. No modifica formulario ni fichas.

## Verificación (Chrome headless, HTTP local en 127.0.0.1:8899)

Batería `_cp_taller_test.html`: **148/148 PASS, 0 FAIL**.

- 92 ids del Taller presentes (mercado, producto, impresión, idea, motivos,
  banco, variación, mezclas, multiproducto, prompt, árbitro, QA, hoja, memoria…).
- Barra: 6 enlaces, `aria-current` en Taller, `#btnRevisarIA` + contador,
  `#btnMemory`/`#btnAI` conservados.
- Shell: 3 pestanas laterales (ajustes/lote/historial) y 4 vistas
  (fichas/matriz/arbitro/prompt).
- Acordeones en `#tpConfig`: 4, grupos correctos, **La idea abierto**,
  contexto/producto/avanzado cerrados, resumen "10 ajustes".
- Ningún campo fuera de su grupo: concept/motivoVisualC → idea, product → producto,
  creativeTerritory/varPanel/mixPanel/banco → avanzado, `#mpPanel` → Lote,
  `#mpHistorialWrap` → Historial.
- Pie fijo: `#btnDirector` + `#btnBuild/#btnNewSet/#btnReset` dentro de `.rail-footer`.
- Registro de paletas: vacío inicial correcto, API expuesta, y data-driven
  (inyectando una ficha con 2 swatches aparece la fila con nombre y 2 muestras,
  abriendo el detalle).
- Lote deshabilitada en individual (comportamiento real); al activar multiproducto
  se habilita y activa; volviendo a individual vuelve a Ajustes.
- Vistas: #out en Prompt, #cards en Fichas, #matrix en Matriz, #arbitro y el
  validador de hoja en Árbitro, qaVisual en Fichas.
- Sin errores de consola.

Smoke `_cp_taller_smoke.html`: **15/15 PASS**.
- body `rgb(14, 19, 31)`, fuentes Spline Sans/Montserrat/Fira Code, `.app-topbar`
  sticky, #btnDirector/#btnBuild/#btnNewSet/#btnArbitro/#btnCopy/#btnRevisarIA
  no lanzan excepciones, prompt vacío antes de generar (no se simuló IA),
  registro vacío sin fichas.

## Notas / límites honestos

- No se ejecutó una generación real con IA (requiere credenciales/red): se
  verificó que los botones no lanzan errores y que el motor queda intacto.
- El registro de paletas refleja las fichas generadas; no inventa colores.
- `TallerPOD-UI-rediseno.html` y `constructor-prompt*.html` no se tocaron en esta rama.
- `PRUEBAS WORKFLOW/09_CHECKPOINTS/etapa5_zip/muestra_10.zip` sigue modificado en
  working tree por trabajo previo; no se tocó aquí.

---

## Batería 2 — Multiproducto y exportación ZIP offline (27/27 PASS)

`_cp_taller_ext.html` (flujos que no dependen de IA/red):

- **Selección del lote (offline):** catálogo de 12 productos; por defecto todos
  seleccionados (`mpSelCount` = 12). "Ninguno" → 0 y botón `Generar` sin sufijo.
  "Todos" → 12 y `Generar 12 productos`. Cambio de modo conserva la selección.
  `Guardar` y `ZIP` correctamente deshabilitados sin lote; estado inicial
  "Selecciona los productos y pulsa Generar."
- **ZIP sin dependencias externas** (`window.MultiproductoZip.generarZip`, lote
  sintético de 2 productos): `ok:true`, nombre `lote-multiproducto-test-20261211.zip`,
  `tamano == bytes.length` (1385), cabecera `PK\u0003\u0004`, EOCD
  `PK\u0005\u0006`, 4 entradas (`00_LOTE` + 2 productos + `99_RESUMEN`), ambas
  marcas presentes, CRC por entrada consistente (4/4).
- **Casos de error:** lote sin array `productos` → `ok:false` con mensaje;
  producto repetido → el prefijo numérico garantiza archivos únicos (4 archivos,
  sin duplicados); `descargarZip` no lanza.
- **Validación de set (`#btnBuild`):** no lanza y actualiza `#status`.
- **Historial del lote:** `#mpHistorial` renderiza.
- Sin errores de consola.

Nota de diseño verificado: la aserción inicial de "nombres duplicados → error"
falló porque el formato añade prefijo numérico precisamente para que los archivos
sean únicos; se corrigió al invariante real (archivos únicos). No era un bug de app.

### Total acumulado
- 148/148 (estructura, shell, acordeones, pie fijo, registro de paletas)
- 15/15 (smoke de estilos y botones)
- 27/27 (multiproducto + ZIP offline)
