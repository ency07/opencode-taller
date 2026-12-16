/* Los 3 formatos del Constructor (ideas / series / exploración) piden a la IA los
   DOMINIOS reales del Taller (mismos ids que el bloque JSON) y exploración pide
   exactamente 5 propuestas (el bloque técnico exige 5). */
'use strict';
const fs = require('fs'), path = require('path');
const h = fs.readFileSync(path.join(__dirname, '..', 'constructor-prompt.html'), 'utf8');
let checks = 0; const fails = [];
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const i = h.indexOf('function buildOutputSection');
const f = h.slice(i, i + 2200);
ok(i > 0, 'no existe buildOutputSection');
ok(f.indexOf('PuenteTaller.vocabulario') !== -1 && f.indexOf('.dominios') !== -1, 'buildOutputSection no usa los dominios del Taller');
ok(f.indexOf('let families') !== -1, 'families debe poder reemplazarse por los dominios del Taller');
ok(h.indexOf('5-7 propuestas') === -1, 'exploración sigue pidiendo 5-7 propuestas (el bloque técnico exige 5)');
ok(h.indexOf('[REPETIR para 5 propuestas') !== -1, 'exploración debe pedir 5 propuestas');
if (fails.length) { console.error('FALLÓ constructor-formatos-dominios:\n - ' + fails.join('\n - ')); process.exit(1); }
console.log('constructor-formatos-dominios OK (' + checks + ' comprobaciones)');
