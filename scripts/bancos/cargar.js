#!/usr/bin/env node
/* PASO 5 — Deja los bancos aprobados CARGADOS POR DEFECTO en el Taller (sin importar nada a mano).
   Uso:  node scripts/bancos/cargar.js
   Lee bancos-generados/maestro.json y escribe js/banco-generado.js, que el Taller carga solo.
   - Solo entra lo 'aprobado' y lo que NO viene ya del banco del Taller (origen distinto de 'banco').
   - Es una capa de SOLO LECTURA: no toca el banco personal de nadie ni se mezcla con el Editor de bancos.
   - Gospel entra por dominio (BATTLE, REST...), igual que los bancos propios de Gospel.
   Cada vez que apruebes más líneas, vuelve a correr este paso y haz commit del archivo generado. */
'use strict';
const fs = require('fs'); const path = require('path'); const L = require('./lib.js');
const OUT = path.join(L.ROOT, 'bancos-generados');
const maestro = JSON.parse(fs.readFileSync(path.join(OUT, 'maestro.json'), 'utf8'));
const U = L.cargarUniverso();
const data = {}; let total = 0;
Object.keys(U.mercados).forEach((m) => {
  const lang = L.IDIOMA_MERCADO[m]; const porClave = {};
  U.mercados[m].forEach((sid) => {
    maestro.forEach((x) => {
      if (x.subnicho !== sid || x.idioma !== lang || x.origen === 'banco' || x.estado !== 'aprobado') return;
      const clave = x.dominio ? x.dominio : sid; (porClave[clave] = porClave[clave] || []).push(x.texto);
    });
  });
  Object.keys(porClave).forEach((k) => { porClave[k] = L.uniq(porClave[k]); total += porClave[k].length; });
  if (Object.keys(porClave).length) data[m] = porClave;
});
const cab = "'use strict';\n/* ARCHIVO GENERADO por scripts/bancos/cargar.js — no se edita a mano.\n   Bancos aprobados (objetos solos y combinados, tiernos, divertidos e incómodos), por mercado y subnicho.\n   El motor los suma a los objetos candidatos (solo lectura; el banco personal y el Editor no cambian). */\n";
const cola = "\nwindow.BANCO_GENERADO = BANCO_GENERADO;\nwindow.getBancoGenerado = function (market, key) {\n  const m = BANCO_GENERADO[market];\n  return m && Array.isArray(m[key]) ? m[key].slice() : [];\n};\n";
fs.writeFileSync(path.join(L.ROOT, 'js', 'banco-generado.js'), cab + 'const BANCO_GENERADO = ' + JSON.stringify(data, null, 1) + ';\n' + cola);
console.log('js/banco-generado.js · ' + Object.keys(data).length + ' mercados · ' + total + ' objetos');
