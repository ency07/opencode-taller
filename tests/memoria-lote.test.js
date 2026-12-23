/* Auditoría 5: durante una generación cada clave se lee y se escribe una sola vez, con el mismo resultado. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const store = Object.create(null); let lecturas = 0, escrituras = 0;
const localStorage = { setItem: (k, v) => { escrituras++; store[k] = String(v); }, getItem: k => { lecturas++; return k in store ? store[k] : null; }, removeItem: k => { delete store[k]; } };
const document = { readyState: 'loading', addEventListener() {}, getElementById() { return null; }, createElement() { return {}; } };
const ctx = { console, localStorage, document, confirm: () => true, alert() {}, prompt: () => null }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js/memoria-local.js'), 'utf8'), ctx);
const LS = ctx.POD_LS; let n = 0; const ok = (c, m) => { n++; assert.ok(c, m); };
store['POD2|a'] = '1'; store['POD2|b'] = '1'; lecturas = escrituras = 0;
const r = LS.lote(() => {
  for (let i = 0; i < 500; i++) LS.setItem('POD2|a', String(Number(LS.getItem('POD2|a')) + 1));
  LS.removeItem('POD2|b'); LS.setItem('POD2|c', 'x');
  ok(LS.getItem('POD2|b') === null && LS.keys().indexOf('POD2|b') === -1 && LS.keys().indexOf('POD2|c') !== -1, 'dentro del lote se ve lo ya cambiado');
  LS.lote(() => LS.setItem('POD2|d', 'anidado'));
  return 'fin';
});
ok(r === 'fin', 'devuelve el resultado');
ok(store['POD2|a'] === '501' && !('POD2|b' in store) && store['POD2|c'] === 'x' && store['POD2|d'] === 'anidado', 'al final queda guardado');
ok(lecturas < 10 && escrituras < 10, 'pocas operaciones reales: ' + lecturas + '/' + escrituras);
try { LS.lote(() => { LS.setItem('POD2|e', '1'); throw new Error('x'); }); } catch (e) {}
ok(store['POD2|e'] === '1' && LS.getItem('POD2|a') === '501', 'si algo falla no se pierde lo escrito ni queda el lote abierto');
console.log('memoria-lote OK (' + n + ' comprobaciones)');
