/* Mochila de Redbubble: la tela entera va impresa; la de estampado al frente no cambia. */
'use strict';
const assert = require('node:assert');
const { generar } = require('./_motor-harness.js');
const toda = generar({ product: 'MOCHILA', concept: 'Daniel 6', stampSize: 'toda' }).texto;
assert.ok(/^MOCHILA TODA IMPRESA.*ARTE PRINCIPAL.*3900×4575.*PATRÓN CONTINUO/m.test(toda), 'falta la regla de tela entera');
assert.ok(!/panel frontal|bolsillo delantero|30x30cm|TAMAÑO DEL ESTAMPADO|TAMAÑO EN EL PRODUCTO/.test(toda), 'sigue pidiendo un estampado al frente');
assert.ok(/arte principal y el patrón por separado/.test(toda), 'la hoja debe mostrar las dos imágenes');
assert.ok(!/4575×3900|zona central|60%/.test(toda), 'sigue el lienzo horizontal o la zona central supuesta');
const frente = generar({ product: 'MOCHILA', concept: 'Daniel 6', stampSize: 'estandar' }).texto;
assert.ok(!/TODA IMPRESA/.test(frente) && /panel frontal/.test(frente), 'la de frente no debe cambiar');
assert.ok(!/TODA IMPRESA/.test(generar({ product: 'CAMISETA SOFT', concept: 'Daniel 6', stampSize: 'toda' }).texto), 'solo en mochila');
const mf = require('../js/modo-final.js');
assert.strictEqual(mf.tamanoDe('MOCHILA', 'toda').proporcion, '3900:4575');
assert.strictEqual(mf.tamanoDe('MOCHILA').proporcion, '4:5');
console.log('ok mochila toda impresa');
