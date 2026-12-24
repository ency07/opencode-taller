'use strict';
const assert = require('assert'); const fs = require('fs'); const path = require('path');
const A = require('../js/direccion-arte.js');
/* 1. Auto no inyecta nada (comportamiento actual intacto) */
assert.strictEqual(A.lineaFicha({}, 0), '', 'sin estado no emite líneas');
assert.ok([0, 1, 2].every(function (i) { return /^MANO DEL ARTISTA «[^»]+»: [^.]+\.$/.test(A.lineaFicha({ artistHand: 'auto', richness: 'auto', container: 'auto' }, i)); }), 'Auto garantiza la mano del artista en cada ficha');
assert.strictEqual(A.lineaParafrasis({ paraphraseTone: 'auto' }), '');
/* 2. Rotar: tres fichas distintas */
const s = { artistHand: 'rotar', richness: 'rotar', concept: 'x', serie: 'y' };
const manos = [0, 1, 2].map(function (i) { return A.lineaFicha(s, i).match(/«([^»]+)»/)[1]; });
assert.strictEqual(new Set(manos).size, 3, 'Rotar da 3 manos distintas: ' + manos);
const ric = [0, 1, 2].map(function (i) { return A.riquezaAuto('rotar', i).id; });
assert.deepStrictEqual(ric, ['densa', 'sobria', 'media'], 'Riqueza sigue HEAVY/SOFT/MODERN');
/* 3. Manual: la misma en las tres fichas */
const fijo = [0, 1, 2].map(function (i) { return A.lineaFicha({ artistHand: 'tatuador' }, i); });
assert.ok(fijo[0] === fijo[1] && fijo[1] === fijo[2] && /tatuador/i.test(fijo[0]));
/* 4. Vectorizable 2-5 tintas */
['2', '3', '4', '5'].forEach(function (n) { assert.ok(new RegExp('(exactamente|máximo) ' + n + ' tintas').test(A.lineaFicha({ vectorMode: n }, 0)), 'vector ' + n); });
/* 5. Paráfrasis: 3–5 palabras, presente, cita */
const t = A.lineaParafrasis({ paraphraseTone: 'presente_libre' });
assert.ok(/presente/.test(t) && /3 y 5 palabras/.test(t) && !/cita/.test(t));
assert.ok(/referencia/.test(A.lineaParafrasis({ paraphraseTone: 'literal_corto' })), 'la cita va solo con «Versículo literal»');
/* 6. Micro-texto por proveedor: bordado > camiseta > displate; estricto > auto; ninguno prohíbe */
function mm(o) { return parseFloat(A.microTexto(o).match(/al menos ([\d.]+) mm de alto/)[1]); }
assert.ok(mm({ product: 'GORRA' }) > mm({ product: 'CAMISETA SOFT' }), 'bordado más grande que DTG');
assert.ok(mm({ product: 'CAMISETA SOFT' }) > mm({ product: 'DISPLATE' }));
assert.ok(mm({ product: 'HOODIE', mode: 'estricto' }) > mm({ product: 'HOODIE' }));
assert.ok(/prohibido/.test(A.microTexto({ mode: 'ninguno', product: 'MUG' })));
/* 7. El HTML tiene los 7 selectores y carga el módulo antes del motor */
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
['artistHand', 'richness', 'container', 'typoIntegration', 'vectorMode', 'paraphraseTone', 'microTextMode'].forEach(function (id) { assert.ok(html.indexOf('<select id="' + id + '">') >= 0, 'falta select ' + id); });
assert.ok(html.indexOf('js/direccion-arte.js') < html.indexOf('js/motor-nucleo.js'), 'direccion-arte.js va antes del motor');
console.log('OK direccion-arte');
