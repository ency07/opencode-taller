const fs = require('fs'); const assert = require('assert');
const m = fs.readFileSync(__dirname + '/../js/motor-nucleo.js', 'utf8');
const f = m.slice(m.indexOf('function _resolveSharedCopy'), m.indexOf('/* Copy Gospel ES:'));
assert.ok(!/capitalizada/.test(f) && !/SHARED_EXPLORE_COPY/.test(f), 'concepto largo no se imprime ni se cambia por frase genérica');
const s = m.slice(m.indexOf('function _resolveSecularCopy'), m.indexOf('function isColombiaMarket'));
assert.ok(!/bank/.test(s), 'secular: sin banco genérico para concepto largo');
console.log('PASS copy-concepto-largo');
