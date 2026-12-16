const fs = require('fs'); const assert = require('assert');
const html = fs.readFileSync(__dirname + '/../index.html', 'utf8');
assert.ok(html.includes('js/banco-sugerencia-ui.js'), 'index.html debe cargar banco-sugerencia-ui.js');
assert.ok(html.indexOf('banco-displate.js') < html.indexOf('banco-sugerencia-ui.js'), 'los bancos se cargan antes del botón');
const src = fs.readFileSync(__dirname + '/../js/banco-sugerencia-ui.js', 'utf8');
['motivoVisualCustom', 'getDisplateMotivos', 'getCostenoMotivos'].forEach(function (s) { assert.ok(src.includes(s), 'falta ' + s); });
assert.strictEqual((html.match(/type="checkbox"/g) || []).length, 1, 'index.html debe seguir con una sola casilla');
console.log('PASS banco-sugerencia-ui');
