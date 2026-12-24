/* 24-12-2026 · Jesús con mano de artista (no estampita) y vocabulario costeño real para las frases que propone la IA. */
'use strict';
const vm = require('node:vm');
const { generar } = require('./_motor-harness.js');
let checks = 0; const fallas = [];
function ok(c, m) { checks++; if (!c) fallas.push(m); }
const log = console.log; console.log = console.warn = () => {};
const p = c => (generar(Object.assign({ workflowMode: 'new', product: 'GORRA' }, c)) || { texto: '' }).texto;
for (const c of [{ brand: 'BERESHITH_CO', market: 'gospel_es', concept: 'Juan 8:12' }, { market: 'gospel_en', concept: 'Jesus turning over the tables' }]) {
  const l = (p(c).match(/\nFIGURA DE JESÚS[^\n]*/g) || []);
  ok(l.length === 1, '1 ' + c.market + ': regla de Jesús ' + l.length + ' veces');
  ok(/MANO DEL ARTISTA/.test(l[0]) && /estampita/.test(l[0]) && /PROTAGONISTA COMPLETO/.test(l[0]), '1 ' + c.market + ': regla incompleta');
}
for (const c of [{ brand: 'TOBE_DEPT', market: 'global_es', concept: 'Un lobo' }, { brand: 'TOBE_DEPT', market: 'colombia', region: 'barranquilla', concept: 'Un burro' }])
  ok(!/FIGURA DE JESÚS/.test(p(c)), '2 ' + c.market + ': regla de Jesús en mercado laico');
const col = region => p({ brand: 'TOBE_DEPT', market: 'colombia', region, concept: 'Burro sentado en mitad de la calle' });
for (const r of ['barranquilla', 'costa_caribe']) { const t = col(r); ok(/VOCABULARIO COSTEÑO/.test(t) && /«Cipote»/.test(t) && /«parche»/.test(t), '3 ' + r + ': falta el vocabulario'); }
for (const r of ['todas', 'paisa', 'rolo']) ok(!/VOCABULARIO COSTEÑO/.test(col(r)), '3 ' + r + ': jerga costeña fuera de la Costa');
const g = vm.runInThisContext("typeof GLOSARIO_COSTENO === 'undefined' ? [] : GLOSARIO_COSTENO");
ok(g.length >= 15 && g.every(x => x.es && x.significado), '4: glosario incompleto');
ok(!/cagasten|tapiñer|verga|mond[aá]\b|jopo|coleto|junior|bayer/i.test(JSON.stringify(g)), '4: entró un insulto o una marca');
console.log = log;
fallas.forEach(f => console.log(f));
console.log(fallas.length ? 'FAIL jesus-y-costeno ' + fallas.length + '/' + checks : 'PASS jesus-y-costeno (' + checks + ')');
process.exit(fallas.length ? 1 : 0);
