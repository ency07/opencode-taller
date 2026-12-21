# Scripts de bancos (rama claude/bancos-y-audiencias)

Generan los bancos de objetos de **todos los subnichos de todos los mercados**, en 5 categorías:
**solo · combinado · tierno · divertido · incómodo**. Todo queda ordenado en `bancos-generados/`.

## Los 4 pasos (desde la carpeta del proyecto, en una terminal)

1. `npm run bancos:generar` — crea los candidatos (segundos, sin IA, sin gastar nada).
   Resultado: `bancos-generados/maestro.json` (el control de todo), `cobertura.md` (qué mercado/subnicho tiene qué) y `por-subnicho/` (txt para leer).
2. `npm run bancos:pulir -- --proveedor groq` — un modelo (no Claude) deja, corrige o descarta cada candidato.
   - Groq: crea una clave gratis en https://console.groq.com/keys y antes corre `set GROQ_API_KEY=tu_clave` (Windows) o `export GROQ_API_KEY=tu_clave` (Mac/Linux).
   - Ollama (tu PC): `--proveedor ollama` (Ollama abierto; modelo por defecto `llama3.1:8b`, se cambia con `--modelo`).
   - Se puede cortar y repetir: solo toca lo 'pendiente'. Útil: `--max 300`, `--categoria incomodo`, `--subnicho pets`.
   - `--proveedor simular` solo prueba que el tubo funciona (no revisa de verdad).
3. Gospel queda en `por_revisar` (lo doctrinal lo decides tú): `npm run bancos:revisar -- sacar`, abres `bancos-generados/revision.txt`, marcas `[x]` sí / `[-]` no, y `npm run bancos:revisar -- aplicar`.
4. `npm run bancos:exportar` — crea `bancos-generados/import/banco-personal-<mercado>.json`. En el Taller: **Editor de bancos → Importar** (un archivo por mercado). Solo exporta lo aprobado y NO repite lo que el Taller ya trae.

Volver a correr el paso 1 no pierde nada de lo ya revisado.

## Qué hay detrás
- `semillas.js`: listas de protagonistas, accesorios, ternuras, acciones graciosas y tensiones (ES/EN). Aquí se afina el "gusto".
- `lib.js`: carga los mismos archivos que usa la página (63 subnichos, 10 mercados, 13 dominios Gospel) y arma las combinaciones.
- Gospel usa solo símbolos bíblicos dibujables, sin cruz gigante, paloma, ángeles ni nada esotérico, y todo se marca para revisión doctrinal.
- Solo objetos; las frases (`__phrase__`) no se generan aquí.

## Cargar por defecto en el Taller (paso 5)
Los bancos aprobados ya no hay que importarlos a mano: `node scripts/bancos/cargar.js` escribe `js/banco-generado.js`, que el Taller carga solo y suma a los objetos candidatos (capa de solo lectura; tu banco personal y el Editor de bancos no cambian).
- Cada vez que se aprueben más líneas (por ejemplo las de Gospel): `node scripts/bancos/revisar.js aplicar` → `node scripts/bancos/cargar.js` → commit de `js/banco-generado.js`.
- Gospel entra por dominio (BATTLE, REST...). Hasta que se aprueben, Gospel sigue con sus bancos propios.
