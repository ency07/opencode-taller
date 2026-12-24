/* Carga el motor real en Node y genera prompts completos (mismo camino que el botón, sin pantalla). */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const js = path.join(__dirname, '..', 'js');
global.window = global;
global.document = { getElementById: () => null, querySelectorAll: () => [], querySelector: () => null,
  createElement: () => ({ style: {}, appendChild() {}, setAttribute() {} }), addEventListener() {} };
['data-mercados.js', 'data-audiencias.js', 'data-bancos.js', 'banco-gospel-es.js', 'banco-gospel-en.js', 'banco-global.js',
  'dominios.js', 'data-estilos.js', 'data-presets.js', 'data-territorios.js', 'data-productos.js', 'banco-displate.js',
  'banco-generado.js', 'banco-costeno.js', 'validacion-archivo.js', 'perfiles-marca.js', 'memoria-local.js',
  'diversidad-saturacion.js', 'inteligencia-mercado.js', 'direccion-arte.js', 'motor-nucleo.js'
].forEach(f => vm.runInThisContext(fs.readFileSync(path.join(js, f), 'utf8'), { filename: f }));
vm.runInThisContext('readStateFromDOM = function () {}; var __locks = {}; _resolveLocks = function () { return _conPreset(__locks); };');
const BASE = vm.runInThisContext('JSON.stringify(MOTOR_STATE)');
const MARCAS = { BERESHITH_CO: ['gospel_es', 'ilustrador'], CrossLampCo: ['gospel_en', 'tatuador'], TOBE_DEPT: ['global_en', 'tatuador'] };
function generar(cambios) {
  const estado = Object.assign(JSON.parse(BASE), { brand: 'CrossLampCo' }, cambios);
  const m = MARCAS[estado.brand] || MARCAS.CrossLampCo;
  if (!cambios.market) estado.market = m[0];
  if (!cambios.artistHand) estado.artistHand = m[1];
  global.__e = estado; global.__l = Object.assign({ estilo: {}, audiencia: {}, jerarquia: {}, layout: {}, tratamiento: {} }, cambios.locks || {}); delete estado.locks;
  vm.runInThisContext('__locks = __l;');
  vm.runInThisContext('Object.keys(MOTOR_STATE).forEach(k => delete MOTOR_STATE[k]); Object.assign(MOTOR_STATE, __e);');
  const r = vm.runInThisContext('generateSet()');
  if (!r) return null;
  global.__r = r;
  return { texto: vm.runInThisContext('formatPrompt(__r)'), set: r.set };
}
module.exports = { generar };
