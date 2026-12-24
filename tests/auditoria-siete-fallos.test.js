/* Regresión de la auditoría del 2026-12-23: 7 fallos + la «ruta visual» que prohibía dibujar escenas. */
'use strict';
const vm = require('node:vm');
const { generar } = require('./_motor-harness.js');
const log = console.log; console.log = () => {}; console.warn = () => {};
let total = 0; const fallos = [];
const ok = (c, m) => { total++; if (!c) fallos.push(m); };
const p = c => generar(Object.assign({ workflowMode: 'new', brand: 'TOBE_DEPT', market: 'global_es', product: 'CAMISETA SOFT' }, c)).texto;
const linea = (t, re) => (t.split('\n').find(x => re.test(x)) || '');
const fn = (nombre, arg) => vm.runInThisContext(nombre + '(' + JSON.stringify(arg) + ')');

/* 1 · la región manda */
for (const [region, costa] of [['barranquilla', true], ['costa_caribe', true], ['todas', false], ['paisa', false], ['rolo', false], ['llanos', false]]) {
  const l = linea(p({ market: 'colombia', region, concept: 'Burro sentado en mitad de la calle', message: 'Ajá' }), /^CONTEXTO LOCAL/);
  ok(!!l, '1 ' + region + ': falta el contexto local');
  ok(/Costa Caribe|costeñ|mamadera/.test(l) === costa, '1 ' + region + ': lo costeño ' + (costa ? 'falta' : 'sobra'));
  if (costa) ok(/solo si el concepto o la frase/.test(l), '1 ' + region + ': impone humor en temas serios');
}
ok(/Paisa/.test(linea(p({ market: 'colombia', region: 'paisa', concept: 'Una arepa con piernas' }), /^CONTEXTO LOCAL/)), '1 paisa: no nombra la región elegida');

/* 2 · la referencia no se imprime si el usuario no la escribió */
for (const product of ['CAMISETA SOFT', 'MUG', 'HOODIE', 'DISPLATE', 'GORRA']) {
  const t = p({ brand: 'BERESHITH_CO', market: 'gospel_es', product, concept: 'Salmo 23:1' });
  ok(!/con la referencia|una con la referencia|serie, referencia/.test(t), '2 ' + product + ': pide escribir la referencia');
  ok(/La referencia NO se escribe en ninguna parte del arte/.test(t), '2 ' + product + ': no prohíbe la referencia con claridad');
}
{
  const t = p({ brand: 'BERESHITH_CO', market: 'gospel_es', concept: 'Salmo 23:1', microtextos: 'Salmo 23:1' });
  ok(/MICROTEXTO ESCRITO POR EL USUARIO[^\n]*Salmo 23:1/.test(t), '2 textos pequeños: se perdió la cita escrita');
  ok(!/La referencia NO se escribe en ninguna parte/.test(t) && /solo donde el usuario la escribió/.test(t), '2 textos pequeños: prohíbe la cita que el usuario escribió');
}

/* 3 · formas de escribir una cita */
for (const c of ['Salmo 23:1', 'Salmos 23', 'Salmo 23, 1', 'Sal 23:1', 'Sal. 23:1', 'Jn 3:16', 'San Juan 3:16', 'I Corintios 13:4', '1ª Corintios 13:4', '1 Co 13:4', 'Juan 3:16,17', 'Juan 3:16-18',
  'Salmo 23:1 RVR1960', '(Salmo 23:1)', 'Salmo 23:1.', 'El Salmo 23', 'Exodo 14:14', 'Isaias 40:31', 'ISAÍAS 40:31', 'Song of Solomon 2:4', 'Phil 4:13', 'Filipenses 4 13', 'Psalm 23:1 (NIV)', 'Primera de Corintios 13:4']) ok(fn('_conceptoSoloCita', c), '3 no reconoce «' + c + '»');
for (const c of ['Gallo 24', 'Ruta 66', 'Area 51', 'Marcos 24', 'Am 5', 'camisa 3d', 'Juan 23', 'Salmo 23:1 El Señor es mi pastor', 'Un pastor con ovejas', 'Rey 10:10 de la noche', '']) ok(!fn('_conceptoSoloCita', c), '3 falso positivo «' + c + '»');
for (const c of ['El Salmo 23', 'San Juan 3:16']) ok(!/COPY CANÓNICO/.test(p({ brand: 'BERESHITH_CO', market: 'gospel_es', concept: c })), '3 «' + c + '» se imprime como frase');

/* 4 · escena larga y ruta visual */
const LARGA = 'Un gallo viejo con gafas de sol y guayabera echado en una mecedora de mimbre en la terraza mientras toma un tinto al atardecer';
for (const concept of [LARGA, 'Un astronauta regando una planta']) {
  const t = p({ concept, message: 'Suave' });
  const motivos = t.split('\n').filter(x => /^MOTIVO \/ REPRESENTACIÓN EXCLUSIVA/.test(x));
  ok(motivos.length === 3 && motivos.every(x => /si el concepto describe algo concreto/.test(x)), '4 motivo: obliga a abstraer «' + concept.slice(0, 25) + '»');
  const rutas = t.split('\n').filter(x => /^RUTA VISUAL EXCLUSIVA/.test(x));
  ok(rutas.length === 3 && rutas.every(x => /Si el concepto es concreto/.test(x)), '4 ruta: obliga a abstraer «' + concept.slice(0, 25) + '»');
  ok(rutas.every(x => !/nunca con paisaje ni símbolos literales/.test(x)), '4 ruta B: prohíbe el dibujo literal');
}

/* 5 · caminar + fe */
for (const concept of ['Jesus walking on the water in the storm', 'Un camino de piedra hacia la casa de Dios', 'Una mujer caminando por fe en el desierto'])
  ok(!/progresión escalonada|trazo continuo, abierto y calibrado|módulos pixelados/.test(p({ brand: 'BERESHITH_CO', market: 'gospel_es', concept })), '5 «' + concept + '» sale en bloques');
for (const concept of ['Walk by Faith', 'Caminar por fe', 'Pasos de fe']) ok(/progresión escalonada/.test(p({ brand: 'BERESHITH_CO', market: 'gospel_es', concept })), '5 «' + concept + '» perdió su ruta propia');

/* 6 · reír o cantar */
for (const concept of ['Un gallo cantando en la terraza', 'Una calavera riendo con sombrero'])
  ok(/dibuja a ese protagonista completo/.test(p({ concept, message: 'Ajá' })), '6 «' + concept + '»: solo autoriza el rostro');
ok(!/ninguna, prohibidos[^\n]*humanas\. CALIDAD ANATÓMICA/.test(p({ concept: 'Una montaña nevada' })), '6 montaña: exige dedos y ojos sin figuras');

/* 7 · motivo propio por ficha */
const propio = m => p({ concept: 'Un astronauta regando una planta', message: 'Crece igual', motivoVisual: { A: 'personalizar', B: 'auto', C: 'auto' }, motivoVisualPersonalizado: { A: m, B: '', C: '' } });
{
  const t = propio('una regadera oxidada con flores');
  const l = linea(t, /MOTIVO VISUAL PRINCIPAL \(ESCRITO POR EL USUARIO\)/);
  ok(/dibújalo tal como está escrito/.test(l), '7 regadera: no ordena dibujarla');
  ok(!/; nunca como escena, paisaje ni objeto cotidiano/.test(l), '7 regadera: prohíbe el objeto');
  ok(/MOTIVO ESCRITO POR EL USUARIO manda/.test(linea(t, /^CÓMO LEER/)), '7: el concepto compite con el motivo propio');
  ok(!/viga o barra horizontal/.test(propio('Un barco en el horizonte')), '7 barco: lo convierte en una viga');
  ok(/viga o barra horizontal/.test(propio('horizonte de sostén')), '7 horizonte de sostén: perdió su traducción');
}
console.log = log;
if (fallos.length) { fallos.forEach(f => console.log(' - ' + f)); console.log('FAIL auditoria-siete-fallos ' + fallos.length + '/' + total); process.exit(1); }
console.log('PASS auditoria-siete-fallos (' + total + ')');
