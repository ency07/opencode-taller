/* El prompt nunca sale en blanco por elegir como respaldo un set que se contradice (23-12-2026).
   Se fuerza el caso raro: ningún candidato pasa todos los controles y los que se contradicen puntúan más alto. */
'use strict';
const vm = require('node:vm');
const { generar } = require('./_motor-harness.js');
let checks = 0; const fallas = [];
function ok(c, m) { checks++; if (!c) fallas.push(m); }
const log = console.log; console.log = console.warn = console.error = () => {};
const run = c => vm.runInThisContext(c);
run(`var __real = evaluaSetOk, __n = 0, __cada = 2;
evaluaSetOk = function (set) {
  if (__n++ % __cada === 0) set.creativeContractUnresolved = ['contradicción de prueba'];
  const ev = __real(set); ev.passed = false;
  if (!ev.creativeContract.ok) ev.score.total += 1000;
  return ev;
};`);
/* 1 · hay candidatos sin contradicción: se usa uno de ellos aunque puntúe menos */
for (const c of [{ product: 'HOODIE', stampSide: 'espalda' }, { product: 'GORRA' }]) {
  const r = generar(Object.assign({ workflowMode: 'new', concept: 'a burning lamp' }, c));
  ok(r && r.texto.length > 2000, '1 ' + c.product + ': prompt en blanco');
  ok(run('_validateCreativeContract(__r.set, _resolveLocks() || {}).ok'), '1 ' + c.product + ': eligió un set contradictorio');
  ok(run('__r.passed') === false, '1 ' + c.product + ': el respaldo no puede marcarse como aprobado');
}
/* 2 · ninguno sirve: la página lo dice con claridad, sin dejar el cuadro en blanco sin aviso */
run('__cada = 1;');
const el = { status: { innerHTML: '', textContent: '' }, out: { value: 'anterior' } };
document.getElementById = id => el[id] || null;
run('crearLos3Disenos()');
ok(el.out.value === '', '2: deja en pantalla el prompt de otro diseño');
ok(/No salió el prompt/.test(el.status.innerHTML) && /Crear los 3 diseños/.test(el.status.innerHTML), '2: no avisa: ' + el.status.innerHTML.slice(0, 200) + el.status.textContent);
console.log = log;
fallas.forEach(f => console.log(f));
console.log(fallas.length ? 'FAIL prompt-vacio ' + fallas.length + '/' + checks : 'PASS prompt-vacio (' + checks + ')');
process.exit(fallas.length ? 1 : 0);
