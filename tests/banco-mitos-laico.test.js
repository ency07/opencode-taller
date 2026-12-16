/* Banco laico de mitos y leyendas + límites afinados del mercado laico. */
const fs = require('fs'); const assert = require('assert');
const mitos = require(__dirname + '/../js/banco-mitos.js');
const m = fs.readFileSync(__dirname + '/../js/motor-nucleo.js', 'utf8');
const ui = fs.readFileSync(__dirname + '/../js/banco-sugerencia-ui.js', 'utf8');
const h = fs.readFileSync(__dirname + '/../index.html', 'utf8');
assert.ok(mitos.BANCO_MITOS.length >= 12, 'banco con suficientes entradas');
const txt = JSON.stringify(mitos.BANCO_MITOS).toLowerCase();
['caravela', 'duende', 'serpiente', 'sirena', 'dragón', 'fénix'].forEach(function (w) { assert.ok(txt.indexOf(w) !== -1, 'incluye ' + w); });
assert.ok(!/pentagrama|demon|satán|666|ritual|sangre/.test(txt), 'el banco no tiene ocultismo ni gore');
mitos.BANCO_MITOS.forEach(function (x) { assert.ok(x.es && x.dibujable && x.lectura, 'entrada completa: ' + x.es); });
assert.strictEqual(mitos.getMitosMotivos(3, 'a|b').length, 3, 'devuelve 3 motivos');
assert.ok(/function _guardaLaica/.test(m) && /MISTERIO, NO TERROR/.test(m) && /if \(isGospelMarket\(\)\) return '';/.test(m.split('function _guardaLaica')[1].slice(0, 200)), 'guarda solo en laico');
assert.ok(/cruz, halo o nimbo, texto bíblico, figura de Jesús/.test(m), 'sigue prohibido lo doctrinal explícito');
assert.ok(/getMitosMotivos/.test(ui) && /!\/\^gospel\/\.test\(mercado\)/.test(ui), 'el botón sugiere del banco laico');
assert.ok(h.indexOf('js/banco-mitos.js') !== -1 && h.indexOf('js/banco-mitos.js') < h.indexOf('js/banco-sugerencia-ui.js'), 'el banco carga antes del botón');
console.log('PASS banco-mitos-laico');
