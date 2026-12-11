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
