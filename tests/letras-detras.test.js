/* «Letras grandes detrás»: lo que escribe el usuario va enorme detrás del dibujo. */
'use strict';
const assert = require('node:assert');
const { generar } = require('./_motor-harness.js');
const base = { product: 'CAMISETA SOFT', concept: '1 Samuel 17', message: 'La piedra basta' };
const con = generar(Object.assign({ backText: '1 SAMUEL 17' }, base)).texto;
assert.ok(/^LETRAS GRANDES DETRÁS .*«1 SAMUEL 17».*DETRÁS del dibujo/m.test(con), 'falta la regla');
assert.ok(/^EL CONCEPTO NO ES TEXTO DEL ARTE[^\n]*LETRAS GRANDES DETRÁS/m.test(con), 'la cita sigue prohibida');
assert.ok(/^RESOLUCIÓN DE CONTRADICCIONES[^\n]*LETRAS GRANDES DETRÁS/m.test(con), 'la regla que ignora el «detrás» sigue mandando');
assert.ok(!/LETRAS GRANDES DETRÁS/.test(generar(base).texto), 'sin escribirlo no cambia nada');
for (const product of ['GORRA', 'MUG', 'FUNDA MÓVIL']) assert.ok(!/LETRAS GRANDES DETRÁS/.test(generar(Object.assign({}, base, { product, backText: 'X' })).texto), product);
const mf = require('../js/modo-final.js');
assert.ok(/detrás del dibujo/i.test(mf.promptFinal({ producto: 'CAMISETA SOFT', textos: ['«a»'], detras: '1 SAMUEL 17' })), 'arte final');
console.log('ok letras detrás');
