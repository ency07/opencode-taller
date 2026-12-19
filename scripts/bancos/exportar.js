#!/usr/bin/env node
/* PASO 4 — Saca los archivos listos para el Taller (Editor de bancos → Importar), uno por mercado.
   Uso:  node scripts/bancos/exportar.js [--incluir-pendientes]
   Crea bancos-generados/import/banco-personal-<mercado>.json con {"<subnicho>": [objetos...]}.
   Solo exporta lo 'aprobado' (y lo que el Taller ya trae NO se repite). */
'use strict';
const fs = require('fs'); const path = require('path'); const L = require('./lib.js');
const OUT = path.join(L.ROOT, 'bancos-generados'); const maestro = JSON.parse(fs.readFileSync(path.join(OUT, 'maestro.json'), 'utf8'));
const U = L.cargarUniverso(); const inc = process.argv.includes('--incluir-pendientes');
fs.mkdirSync(path.join(OUT, 'import'), { recursive: true }); let total = 0;
Object.keys(U.mercados).forEach((m) => {
  const d = L.exportarMercado(U, maestro, m, { incluirPendientes: inc }); const n = Object.values(d).reduce((s, a) => s + a.length, 0); total += n;
  fs.writeFileSync(path.join(OUT, 'import', 'banco-personal-' + m + '.json'), JSON.stringify(d, null, 2));
  console.log(m.padEnd(13), Object.keys(d).length + ' subnichos · ' + n + ' objetos');
});
console.log('Total:', total, inc ? '(incluye pendientes)' : '(solo aprobados)');
