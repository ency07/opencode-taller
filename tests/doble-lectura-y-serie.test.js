/* Doble lectura (mercados no cristianos) y modo «¿Qué serie hago?» del Constructor. Comprobación estática. */
const fs = require('fs'); const assert = require('assert');
const m = fs.readFileSync(__dirname + '/../js/motor-nucleo.js', 'utf8');
const c = fs.readFileSync(__dirname + '/../constructor-prompt.html', 'utf8');
const pt = fs.readFileSync(__dirname + '/../js/puente-taller.js', 'utf8');
assert.ok(/_BANCO_DOBLE_LECTURA/.test(m) && /function _dobleLecturaDirectiva/.test(m), 'banco de doble lectura');
assert.ok(/if \(isGospelMarket\(\)\) return '';/.test(m), 'la doble lectura solo aplica fuera de mercados cristianos');
assert.ok(/contraforma/.test(m) && /sombra/.test(m) && /ausencia/.test(m), 'las cuatro formas de mostrar sin mostrar');
assert.ok(/value="descubrir"/.test(c) && /function buildDescubrirSerie/.test(c), 'modo ¿Qué serie hago? en el Constructor');
assert.ok(/d\.outputFormat === 'descubrir'\) return buildDescubrirSerie/.test(c), 'el modo se enruta antes del prompt normal');
assert.ok(/3 SERIES CANDIDATAS/.test(c) && /SEGUNDA RESPUESTA/.test(c) && /numIdeas: 8/.test(c), 'dos turnos y 8 piezas en el bloque del Taller');
assert.ok(/UN protagonista concreto y completo/.test(pt), 'los motivos del puente piden protagonista + elementos con verbo');
console.log('PASS doble-lectura-y-serie');
