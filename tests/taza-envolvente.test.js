/* La taza lleva un diseño que la rodea completa, con lo importante en los dos costados. */
'use strict';
const assert = require('node:assert');
const { generar } = require('./_motor-harness.js');
for (const brand of ['BERESHITH_CO', 'TOBE_DEPT']) {
  const t = generar({ brand, product: 'MUG', concept: 'Daniel 6' }).texto;
  assert.ok(/^TAZA ENVOLVENTE: .*costado izquierdo.*costado derecho.*asa/m.test(t), 'falta la regla envolvente');
  assert.ok(!/foco legible de frente|foco principal en el area visible|legible de frente y separado del asa/.test(t), 'sigue pidiendo un arte solo de frente');
  assert.ok(/el arte ocupa 90-97% del ancho/.test(t), 'no cubre el ancho de la taza');
  assert.ok(/arte plano desplegado/.test(t), 'la hoja debe mostrar el arte desplegado');
  assert.ok(!/CARAS DEL SET|vista frontal|frontales planos/.test(t), 'habla de frente y espalda en una taza');
}
assert.ok(!/TAZA ENVOLVENTE/.test(generar({ product: 'CAMISETA SOFT', concept: 'Daniel 6' }).texto), 'solo en taza');
assert.strictEqual(require('../js/modo-final.js').tamanoDe('MUG').proporcion, '9:3.5');
console.log('ok taza envolvente');
