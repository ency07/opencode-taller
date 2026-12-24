/* Regresión de las 5 fallas vistas en las 18 pruebas del 2026-12-23. */
'use strict';
const { generar } = require('./_motor-harness.js');
const log = console.log; console.log = () => {}; console.warn = () => {};
let total = 0; const fallos = [];
const ok = (c, m) => { total++; if (!c) fallos.push(m); };
const p = c => generar(Object.assign({ workflowMode: 'new' }, c)).texto;
const PROPON = /PROPÓN TÚ UNA SOLA FRASE/;

/* 1 · frase escrita: nunca se pide inventarla */
for (const market of ['colombia', 'global_es', 'global_en', 'diaspora_col']) {
  for (const workflowMode of ['new', 'explore']) {
    const t = p({ brand: 'TOBE_DEPT', market, workflowMode, product: 'MOCHILA', concept: 'Un gato ignorando un despertador', message: 'Hoy no' });
    ok(!PROPON.test(t), '1 ' + market + '/' + workflowMode + ': pide inventar la frase');
    ok(!/sin añadir apoyos, citas, cifras ni microtexto/.test(t) || !/MICROTEXTO \(OBLIGATORIO/.test(t), '1 ' + market + ': prohíbe y obliga microtexto');
  }
}
/* 2 · versículo como concepto: se dibuja el pasaje */
for (const [brand, concept] of [['BERESHITH_CO', 'Salmo 23:1'], ['BERESHITH_CO', 'Juan 8:12'], ['CrossLampCo', 'Hosea 4:6'], ['CrossLampCo', '1 Corinthians 13:4']]) {
  const t = p({ brand, product: 'MUG', concept });
  ok(/CONCEPTO BÍBLICO:[^\n]*identifica el pasaje[^\n]*dibuja/i.test(t), '2 ' + concept + ': no ordena dibujar el pasaje');
  ok(!/: no construyas una escena/.test(t), '2 ' + concept + ': prohíbe construir escena');
  ok(/cuenta como nombrado lo que nombra el pasaje/.test(t), '2 ' + concept + ': las restricciones pueden borrar lo que narra el pasaje');
}
/* 3 y 4 · escenas descritas: se dibujan completas */
for (const [market, concept] of [['colombia', 'Gallo con gafas echado en una mecedora'], ['global_es', 'Un astronauta regando una planta'], ['global_en', 'A skeleton riding a bicycle'], ['diaspora_col', 'Un tinto junto a un metro nevado']]) {
  const t = p({ brand: 'TOBE_DEPT', market, product: 'CAMISETA SOFT', concept, message: 'Ajá' });
  ok(/CÓMO LEER EL CONCEPTO:[^\n]*DIBÚJALO COMPLETO/.test(t), '4 ' + concept + ': no ordena dibujar la escena completa');
  ok(!/: no construyas una escena/.test(t), '4 ' + concept + ': prohíbe construir escena');
  ok(!/sin convertirla en un objeto físico ni construir una escena\./.test(t), '4 ' + concept + ': ficha A obliga abstracción');
  ok(!/sin objeto figurativo ni icono independiente\./.test(t), '4 ' + concept + ': ficha C obliga abstracción');
  ok(!/el concepto no autoriza figuras humanas/.test(t), '3 ' + concept + ': prohíbe figuras sin mirar el concepto');
  ok(/solo las que nombre expresamente/.test(t) || /el concepto nombra personas/.test(t), '3 ' + concept + ': no autoriza lo que el concepto nombra');
}
ok(!/OBJETO AUTORIZADO: «tinto»/.test(p({ brand: 'TOBE_DEPT', market: 'diaspora_col', product: 'TOTE BAG', concept: 'Un tinto junto a un metro nevado' })), '4: la escena se recorta a «tinto»');
/* 5 · Colombia Caribe cuando la región elegida es de la Costa (las demás regiones: auditoria-siete-fallos) */
for (const [market, region, si] of [['colombia', 'barranquilla', true], ['colombia', 'todas', false], ['global_es', 'global', false], ['global_en', 'global', false], ['gospel_es', 'universal_es', false]]) {
  const t = p({ brand: market === 'gospel_es' ? 'BERESHITH_CO' : 'TOBE_DEPT', market, region, concept: 'Burro sentado en mitad de la calle' });
  ok(/CONTEXTO LOCAL[^\n]*Barranquilla/.test(t) === si, '5 ' + market + '/' + region + ': contexto Caribe ' + (si ? 'falta' : 'sobra'));
}
console.log = log;
if (fallos.length) { fallos.forEach(f => console.log(f)); console.log('FAIL ' + fallos.length + '/' + total); process.exit(1); }
console.log('PASS concepto-escena (' + total + ')');
