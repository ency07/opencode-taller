'use strict';
const assert = require('assert'); const fs = require('fs'); const vm = require('vm');
function load(f, name) { const c = {}; c.window = c; vm.runInNewContext(fs.readFileSync(__dirname + '/../js/' + f, 'utf8'), c); return c[name]; }
['banco-gospel-es.js:GOSPEL_DOMINIOS_ES', 'banco-gospel-en.js:GOSPEL_DOMINIOS_EN'].forEach(function (p) {
  const f = p.split(':'); const D = load(f[0], f[1]); const ids = Object.keys(D);
  assert.strictEqual(ids.length, 13, f[1] + ' tiene 13 dominios');
  const seen = {};
  ids.forEach(function (id) {
    const o = D[id].objetos; assert.ok(o.length >= 20 && o.length <= 50, f[1] + ' ' + id + ' tiene entre 20 y 50 motivos (' + o.length + ')');
    o.forEach(function (x) {
      assert.ok(typeof x === 'string' && x.trim().length > 5, id + ' motivo vacío');
      const k = x.trim().toLowerCase(); assert.ok(!seen[k], f[1] + ': «' + x + '» repetido en ' + seen[k] + ' y ' + id); seen[k] = id;
      assert.ok(!/\b(que no|sino|sin que)\b.*\b(no)\b/i.test(x) || f[1].endsWith('EN'), 'paradoja ES: ' + x);
    });
  });
});
console.log('OK banco-gospel-depurado');
