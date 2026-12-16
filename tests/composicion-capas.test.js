/* Composición en capas (rama gpt/ajustes-auditoria): objeto + texto + color por capas, nivel según producto. Comprobación estática. */
const fs = require('fs'); const assert = require('assert');
const m = fs.readFileSync(__dirname + '/../js/motor-nucleo.js', 'utf8');
const h = fs.readFileSync(__dirname + '/../index.html', 'utf8');
const sh = fs.readFileSync(__dirname + '/../js/taller-shell.js', 'utf8');
assert.ok(/function _capasDirectiva/.test(m) && /function _nivelCapas/.test(m), 'helpers de capas');
assert.ok(/PROTAGONISTA COMPLETO/.test(m) && /nunca por la cara/.test(m), 'protagonista completo (sin armas por la cara)');
assert.ok(/TEXTO EN CAPAS/.test(m) && /capa 1/.test(m) && /sans gruesa genérica/.test(m), 'texto en capas');
assert.ok(/COLOR EN CAPAS/.test(m) && /tintas planas con borde duro/.test(m), 'color por tintas planas');
assert.ok(/GORRA\|FUNDA/.test(m) && /HOODIE\|ILUSTRACION PREMIUM\|DISPLATE\|CAMISETA SOFT/.test(m), 'nivel por producto');
assert.ok(/_excepcionCapas\(\)/.test(m), 'las prohibiciones de elementos admiten la excepción de capas');
assert.ok(/id="capas"/.test(h) && /'capas'/.test(sh) && /capas: 'auto'/.test(m), 'selector Composición en capas conectado');
assert.strictEqual((h.match(/type="checkbox"/g) || []).length, 1, 'index.html conserva un solo checkbox');
console.log('PASS composicion-capas');
/* Convivencia con prohibiciones previas */
assert.ok(/function _excepcionCinta/.test(m) && /function _detalleHeavyCapas/.test(m), 'ajustes de cinta y HEAVY');
assert.ok(/it\[0\] === 'cintas, banners o listones' && typeof _excepcionCinta === 'function' && _excepcionCinta\(\)/.test(m), 'la cinta del microtexto no se veta cuando hay texto en capas');
assert.ok(/_detalleHeavyCapas\(_styleTreatmentDirective/.test(m), 'HEAVY admite detalle interior en nivel completa');
console.log('PASS composicion-capas (convivencia)');
