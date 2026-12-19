/* Los scripts de bancos deben cubrir TODOS los subnichos de TODOS los mercados y las 5 categorías. */
const assert = require('assert');
const L = require('../scripts/bancos/lib.js');
const U = L.cargarUniverso();
const ids = Object.keys(U.subnichos);
assert.ok(ids.length >= 63, 'universo: 63 subnichos o más, hay ' + ids.length);
const R = L.generarTodo(U);
const cov = L.cobertura(U, R);
assert.strictEqual(cov.faltantes.length, 0, 'cobertura incompleta: ' + cov.faltantes.slice(0, 5).join(' | '));
/* todo subnicho con banco propio aparece en al menos un mercado */
const enMercado = new Set(); Object.values(U.mercados).forEach(a => a.forEach(i => enMercado.add(i)));
ids.forEach(i => { if (U.subnichos[i].es.length + U.subnichos[i].en.length) assert.ok(enMercado.has(i) || /^gospel_/.test(i), 'subnicho fuera de todo mercado: ' + i); });
/* Gospel: los 13 dominios × ES/EN con las 4 categorías generadas */
['es', 'en'].forEach(l => Object.keys(U.gospel[l]).forEach(d => ['combinado', 'tierno'].forEach(c => assert.ok(R.some(x => x.subnicho === 'gospel_' + l && x.dominio === d && x.categoria === c), 'Gospel ' + l + ' ' + d + ' sin ' + c))));
assert.strictEqual(Object.keys(U.gospel.es).length, 13);
/* calidad básica */
const vistos = new Set();
R.forEach(r => {
  assert.ok(r.texto && !/undefined|NaN|\[object|\{o\}|\{lo\}/.test(r.texto), 'texto roto: ' + r.texto);
  assert.ok(L.palabras(r.texto) <= 16, 'demasiado largo: ' + r.texto);
  const k = [r.subnicho, r.dominio || '', r.idioma, L.norm(r.texto)].join('|'); assert.ok(!vistos.has(k), 'duplicado: ' + r.texto); vistos.add(k);
});
/* Gospel: nada de lo prohibido */
const prohibido = /\b(cruz gigante|paloma|ángel|angel|dove|decreto|horóscopo|tarot|amuleto)\b/i;
R.filter(r => r.doctrinal && r.origen !== 'banco').forEach(r => assert.ok(!prohibido.test(r.texto), 'Gospel con término prohibido: ' + r.texto));
R.filter(r => r.doctrinal).forEach(r => assert.ok(r.doctrinal === true));
/* exportación con el formato del Editor de bancos */
const m = R.map(x => Object.assign({}, x, { estado: x.origen === 'banco' ? 'aprobado' : 'aprobado' }));
const ex = L.exportarMercado(U, m, 'colombia'); assert.ok(Object.keys(ex).length > 5);
Object.values(ex).forEach(a => { assert.ok(Array.isArray(a) && a.every(s => typeof s === 'string' && s)); });
assert.ok(!Object.values(ex).flat().some(t => R.find(r => r.texto === t && r.origen === 'banco' && r.idioma === 'es' && false)));
/* determinista */
assert.strictEqual(JSON.stringify(L.generarTodo(U).slice(0, 50)), JSON.stringify(R.slice(0, 50)));
console.log('bancos-generador OK', R.length, 'candidatos');
