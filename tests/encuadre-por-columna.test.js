/* Cada columna dibuja al protagonista desde un encuadre distinto, para que la IA de imagen no repita el mismo dibujo. */
'use strict';
const assert = require('node:assert');
const { generar } = require('./_motor-harness.js');
const L = t => (t.match(/^ENCUADRE DEL DIBUJO: .*$/gm) || []);
const PRODUCTOS = ['CAMISETA SOFT', 'CAMISETA APPAREL', 'HOODIE', 'GORRA', 'MUG', 'TOTE BAG', 'MOCHILA', 'FUNDA MÓVIL', 'STICKER INDIVIDUAL TROQUELADO', 'DISPLATE'];
let n = 0;
for (const brand of ['BERESHITH_CO', 'CrossLampCo', 'TOBE_DEPT']) {
  for (const product of PRODUCTOS) {
    const r = generar({ brand, product, concept: brand === 'TOBE_DEPT' ? 'a stubborn donkey' : 'Daniel 6' });
    if (!r) continue;
    const conDibujo = ['A','B','C'].map(k => r.set[k]).filter(v => v.jerarquiaVisual !== 'SOLO_TEXTO').length;
    const l = L(r.texto);
    assert.ok(l.length <= conDibujo, brand + ' ' + product + ': más encuadres que fichas con dibujo');
    /* Las composiciones de calle que ya traen su propio encuadre no reciben otro. */
    const propias = ['A','B','C'].map(k => r.set[k]).filter(v => { const c = window.DIRECCION_ARTE.composicionGorra(v.layout); return c && !c.encuadre; }).length;
    assert.ok(l.length >= conDibujo - propias, brand + ' ' + product + ': falta encuadre (' + l.length + '/' + conDibujo + ')');
    assert.strictEqual(new Set(l).size, l.length, brand + ' ' + product + ': encuadres repetidos\n' + l.join('\n'));
    n += l.length;
  }
}
assert.ok(n > 60, 'casi todas las fichas con dibujo deben llevar encuadre: ' + n);

/* Las tres composiciones con letra gigante traen el suyo, compatible con la letra. */
const g = window.DIRECCION_ARTE.GORRA_COMPOSICIONES.filter(c => c.gigante);
assert.strictEqual(g.length, 3);
assert.strictEqual(new Set(g.map(c => c.encuadre)).size, 3);

/* Solo texto: no hay dibujo que encuadrar. */
let r = generar({ product: 'CAMISETA SOFT', concept: 'Daniel 6', locks: { jerarquia: { A: 'SOLO_TEXTO', B: 'SOLO_TEXTO', C: 'SOLO_TEXTO' } } });
assert.strictEqual(L(r.texto).length, ['A','B','C'].map(k => r.set[k]).filter(v => v.jerarquiaVisual !== 'SOLO_TEXTO').length);

/* Si el usuario ya pidió un encuadre, manda el suyo. */
for (const concept of ['un león de espaldas', 'primer plano de un burro', 'retrato de una abuela', 'a lion seen from above']) {
  r = generar({ product: 'CAMISETA SOFT', concept });
  assert.strictEqual(L(r.texto).length, 0, 'no debe pisar el encuadre de «' + concept + '»');
}
console.log('ok encuadre por columna (' + n + ')');
