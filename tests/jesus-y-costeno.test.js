/* 24-12-2026 · Jesús con mano de artista (no estampita) y vocabulario costeño real para las frases que propone la IA. */
'use strict';
const vm = require('node:vm');
const { generar } = require('./_motor-harness.js');
let checks = 0; const fallas = [];
function ok(c, m) { checks++; if (!c) fallas.push(m); }
const log = console.log; console.log = console.warn = () => {};
const p = c => (generar(Object.assign({ workflowMode: 'new', product: 'GORRA' }, c)) || { texto: '' }).texto;
for (const c of [{ brand: 'BERESHITH_CO', market: 'gospel_es', concept: 'Juan 8:12', artistHand: 'auto' }, { market: 'gospel_en', concept: 'Jesus turning over the tables', artistHand: 'auto' }]) {
  const l = (p(c).match(/\nFIGURA DE JESÚS[^\n]*/g) || []);
  ok(l.length === 1, '1 ' + c.market + ': regla de Jesús ' + l.length + ' veces');
  ok(/MANO DEL ARTISTA/.test(l[0]) && /estampita/.test(l[0]) && /PROTAGONISTA COMPLETO/.test(l[0]) && /SILUETA/.test(l[0]) && /masas? (?:negras|sólidas)/.test(l[0]) && /01A[^.]*01B[^.]*01C/.test(l[0]), '1 ' + c.market + ': regla incompleta');
}
ok(/FIGURA DE JESÚS[^\n]*usa la MANO DEL ARTISTA elegida/.test(p({ market: 'gospel_en', concept: 'Jesus', artistHand: 'tatuador' })), '1: ignora la mano que eligió el usuario');
for (const c of [{ brand: 'TOBE_DEPT', market: 'global_es', concept: 'Un lobo' }, { brand: 'TOBE_DEPT', market: 'colombia', region: 'barranquilla', concept: 'Un burro' }])
  ok(!/FIGURA DE JESÚS/.test(p(c)), '2 ' + c.market + ': regla de Jesús en mercado laico');
const col = region => p({ brand: 'TOBE_DEPT', market: 'colombia', region, concept: 'Burro sentado en mitad de la calle' });
for (const r of ['barranquilla', 'costa_caribe']) { const t = col(r); ok(/VOCABULARIO COSTEÑO/.test(t) && /«Cipote»/.test(t) && /«parche»/.test(t), '3 ' + r + ': falta el vocabulario'); }
for (const r of ['todas', 'paisa', 'rolo']) ok(!/VOCABULARIO COSTEÑO/.test(col(r)), '3 ' + r + ': jerga costeña fuera de la Costa');
const g = vm.runInThisContext("typeof GLOSARIO_COSTENO === 'undefined' ? [] : GLOSARIO_COSTENO");
ok(g.length >= 15 && g.every(x => x.es && x.significado), '4: glosario incompleto');
ok(/Vaina jopo/.test(JSON.stringify(g)) && /barro/i.test(JSON.stringify(g)) && !/chercha/i.test(JSON.stringify(g)), '4: faltan las que confirmó el usuario o sobra «chercha»');
ok(!/cagasten|tapiñer|verga|\bmond[aá]\b|coleto|junior|bayer/i.test(JSON.stringify(g)), '4: entró un insulto o una marca');
/* 5 · el concepto se dibuja, no se imprime: sin frase escrita la propone la IA (en las 18 pruebas nunca faltó la frase, por eso no se vio) */
for (const c of [{ brand: 'TOBE_DEPT', market: 'colombia', region: 'barranquilla', concept: 'Burro sentado en mitad de la calle' }, { brand: 'BERESHITH_CO', market: 'gospel_es', concept: 'Jesús volcando las mesas del templo' },
  { market: 'gospel_en', concept: 'Grace is enough' }, { brand: 'TOBE_DEPT', market: 'global_en', concept: 'A wolf resting', workflowMode: 'explore' }]) {
  const t = p(Object.assign({ product: 'TOTE BAG' }, c)), q = '5 ' + c.market + '/' + (c.workflowMode || 'new');
  ok(/PROPÓN TÚ UNA SOLA FRASE/.test(t), q + ': no pide proponer la frase');
  ok(!new RegExp('(?:CANÓNICO[^«\\n]{0,40}|LITERAL[^«\\n]{0,40}|EXACTO): «?' + c.concept).test(t) && !/CANÓNICO/.test(t), q + ': imprime el concepto');
}
ok(/literal[^\n]*«Calma»/i.test(p({ brand: 'TOBE_DEPT', market: 'global_es', concept: 'Un lobo', message: 'Calma' })), '5: la frase escrita dejó de ser literal');
console.log = log;
fallas.forEach(f => console.log(f));
console.log(fallas.length ? 'FAIL jesus-y-costeno ' + fallas.length + '/' + checks : 'PASS jesus-y-costeno (' + checks + ')');
process.exit(fallas.length ? 1 : 0);
