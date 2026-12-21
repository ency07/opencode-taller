'use strict';
/* Bancos generados cargados por defecto: forma del archivo, límites y conexión con el motor. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let fallos = 0;
function ok(c, m) { if (!c) { fallos++; console.error('  X ' + m); } }

const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', 'banco-generado.js'), 'utf8'), ctx, { filename: 'banco-generado.js' });
const B = ctx.BANCO_GENERADO;
ok(B && typeof ctx.getBancoGenerado === 'function', 'banco-generado.js define BANCO_GENERADO y getBancoGenerado');
const mercados = Object.keys(B);
ok(mercados.length >= 5, 'hay bancos para varios mercados: ' + mercados.length);
let total = 0;
mercados.forEach(m => Object.keys(B[m]).forEach(k => {
  const l = B[m][k]; total += l.length;
  ok(Array.isArray(l) && l.length > 0, m + '/' + k + ' vacío');
  ok(new Set(l).size === l.length, m + '/' + k + ' tiene repetidos');
  l.forEach(t => {
    const n = t.trim().split(/\s+/).length;
    ok(typeof t === 'string' && n >= 1 && n <= 16, m + '/' + k + ' longitud rara: ' + t);
    ok(!/\b(marvel|disney|nike|adidas|satan|diablo)\b/i.test(t), m + '/' + k + ' marca o tema prohibido: ' + t);
    if (/^gospel/.test(m)) ok(!/\b(paloma|ángel|angel|dove|cruz gigante|horóscopo|tarot|amuleto)\b/i.test(t), m + '/' + k + ' término prohibido en Gospel: ' + t);
  });
}));
ok(total > 3000, 'cantidad de objetos aprobados cargados: ' + total);

/* getBancoGenerado devuelve copia (no deja editar el banco original) */
const m0 = mercados[0], k0 = Object.keys(B[m0])[0];
const copia = ctx.getBancoGenerado(m0, k0); copia.push('x');
ok(ctx.getBancoGenerado(m0, k0).length === B[m0][k0].length, 'getBancoGenerado debe devolver una copia');
ok(ctx.getBancoGenerado('no_existe', 'x').length === 0, 'mercado inexistente devuelve vacío');

/* el motor suma banco personal + generado (se extrae el código real del motor) */
const motor = fs.readFileSync(path.join(ROOT, 'js', 'motor-nucleo.js'), 'utf8');
const mm = motor.match(/const _getPersonalObjects = function \(market, id\) \{[\s\S]*?\n\};/);
ok(!!mm, 'motor-nucleo.js define _getPersonalObjects como suma de personal + generado');
if (mm) {
  const c2 = { getPersonalObjects: () => ['mío'], getBancoGenerado: ctx.getBancoGenerado };
  vm.createContext(c2); vm.runInContext(mm[0] + '\nthis.f = _getPersonalObjects;', c2);
  const r = c2.f(m0, k0);
  ok(r[0] === 'mío' && r.length === 1 + B[m0][k0].length, 'el motor ve personal + generado');
  const c3 = { getBancoGenerado: ctx.getBancoGenerado }; vm.createContext(c3); vm.runInContext(mm[0] + '\nthis.f = _getPersonalObjects;', c3);
  ok(c3.f(m0, k0).length === B[m0][k0].length, 'sin banco personal sigue funcionando');
  const c4 = {}; vm.createContext(c4); vm.runInContext(mm[0] + '\nthis.f = _getPersonalObjects;', c4);
  ok(c4.f(m0, k0).length === 0, 'sin ninguno devuelve vacío');
}

/* index.html lo carga antes del motor */
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
ok(html.indexOf('js/banco-generado.js') > -1 && html.indexOf('js/banco-generado.js') < html.indexOf('js/motor-nucleo.js'), 'index.html carga banco-generado.js antes de motor-nucleo.js');

console.log(fallos ? 'banco-generado: FALLÓ (' + fallos + ')' : 'banco-generado: OK');
process.exit(fallos ? 1 : 0);
