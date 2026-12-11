# Estilos del Taller + dados inteligentes + vocabulario ampliado

Fecha: 2026-12-11
Rama: feat/constructor-prompt-expansion
Main: d0ca672 (INTACTO - no modificado)

## Peticion del usuario
1. El "Estilo visual preferido" del panel 5 era pobre (6 valores) -> deberia usar
   los mismos estilos que el Taller POD.
2. El panel 6 (AtelieRUTA) deberia ampliarse de forma estrategica e inteligente.
3. Deberia existir un dado/random para cuando no se sabe que elegir.

## Hallazgo principal
El Taller POD tiene **69 estilos reales** en `js/data-estilos.js` (`ESTILO_INFO`),
cada uno con descriptor. El Constructor solo tenia 6 etiquetas inventadas que
**no coincidian con ningun estilo del motor** -> al pegar el prompt, el motor
caia a pools genericos. Se estaba reduciendo 69 a 6 y rompiendo el enlace.

## Decisiones tomadas (el usuario no respondio a la aclarificacion por timeout)
- **Un solo selector de estilo** (69 del Taller en panel 5). El panel 6 NO duplica
  estilos: usa el del panel 5 y solo aporta contexto de mercado. Fuente unica.
- **Dado inteligente**: tira combinaciones que pasan las reglas de coherencia y
  respetan el modo (Gospel/Secular). No es azar total.
- **Select con optgroups + buscador por texto** (69 en select plano es inservible;
  grid de tarjetas es sobreingenieria).

## 1) Panel 5 - Estilos del Taller (69)
- Los 69 estilos extraidos PROGRAMATICAMENTE de `js/data-estilos.js` (`ESTILO_INFO`).
- Agrupados en 7 categorias (optgroups):
  - Graficos / Editorial (26)
  - Ilustrativos / Organicos (11)
  - Retros / Era (4)
  - Urbano / DIY (6)
  - Tatuaje / Ornamental / Ritual (7)
  - Produccion / Impresion (DTF, Sublimacion) (14)
  - Deportivo (1)
- Buscador por texto que filtra por nombre Y descriptor.
- Al elegir, se muestra el descriptor del estilo (p.ej. "Vitral / Mosaico ->
  vitro emplomado, luz transmitida, teselas, solemnidad").
- El prompt emite el NOMBRE EXACTO + su descriptor: es lo que el motor entiende.

## 2) Panel 6 - Rediseñado
- Eliminado el select de estilo duplicado ("lenguaje AtelieRUTA").
- Ahora: Dominio de mercado (20 dominios POD reales) + Lenguaje visual de
  referencia (10 de AtelieRUTA) + Region (34, priorizando Colombia/LATAM) +
  Epoca (20, AtelieRUTA + 12 épocas visuales reales).
- El estilo se toma del panel 5 y se MAPEA a AtelieRUTA (29 de 69 mapeados) para
  que las 50 reglas de coherencia apliquen.
- Mapeos agregados: MAPEO_EPOCA_AT (12) y MAPEO_REGION_AT (19) para que las
  reglas con clave "era"/"region" puedan dispararse.

## 3) Dados inteligentes
- `btnDadoEstilo` (panel 5): tira estilo + direccion de mercado coherente.
  Filtra estilos por modo: Gospel usa un set de 18 estilos aptos; Secular excluye
  ritual/infantil/ornamental.
- `btnDadoDireccion` (panel 6): tira solo la direccion de mercado, deja el estilo.
- Ambos: prueban hasta 40 combinaciones y se quedan con la de mayor coherencia
  (paran en >=70). Muestran el score resultante junto al boton.
- Seed con contador monotónico: `Date.now()` solo cambia cada ms y dos clicks
  seguidos daban la misma combinacion.

## Bugs encontrados y corregidos durante la verificacion
1. `atToPairs` asumia dict; el JSON tiene listas de pares -> error runtime que
   dejo los selects vacios. Ahora `atToPairs` acepta ambas formas.
2. Identificador JS con caracteres no-ASCII (`世俗Fuera`) -> ReferenceError en
   modo Secular. Renombrado a `secularFuera`.
3. El select de dominio guardaba la *ref* (`Architecture`) en vez del nombre
   (`Oficio`). Corregido.
4. RNG con `Date.now()` solo -> siempre la misma tirada. Contador monotónico.
5. Epocas/regiones nuevas no existian en AtelieRUTA -> 0 reglas aplicaban.
   Mapeos EPOCA/REGION agregados.

## Verificacion (Chrome CDP, file://, puerto 9223)
- node --check sobre el script inline: exit 0
- Estilos cargados: 69, 7 grupos correctos
- Buscador: "tattoo" -> 2, "mosaico" -> 1, "neon" -> 1, restaura 69
- Descriptor: "Vitral / Mosaico" -> "vitro emplomado, luz transmitida, teselas, solemnidad"
- Dado (8 tiradas): 7 estilos unicos, 7 dominios unicos, 7 regiones unicas
- Coherencia con reglas disparando: 82/100, 91/100, 86/100 con notas reales
  ("Vintage en epocas clasicas", "Techwear proyectado al futuro", etc.)
- Secular: 13 estilos unicos, 0 estilos ritual/infantil prohibidos
- Persistencia: estilo + dominio + ref + region + era en localStorage
- Prompt generado incluye: estilo del Taller + descriptor + dominio + region +
  epoca + direccion de referencia + coherencia + paleta + contraste + busquedas

## Evidencia visual
estilos-taller-y-dados.png (paneles 5 y 6 con el dado aplicado)
estilos-taller-panel6.png
