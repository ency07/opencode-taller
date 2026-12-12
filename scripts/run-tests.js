#!/usr/bin/env node
/* [claude/correcciones-auditoria] Ejecuta toda la suite tests/*.test.js.
   `npm test` apuntaba a tests/integration/fase2-integration.test.js, que no existe.
   Funciona igual en Windows y Linux (no depende de la shell).
   Uso: node scripts/run-tests.js            -> todas
        node scripts/run-tests.js motivo     -> solo las que contienen "motivo" */
'use strict';
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const dir = path.join(__dirname, '..', 'tests');
const filtro = process.argv[2] || '';
const files = fs.readdirSync(dir)
  .filter(function (f) { return f.endsWith('.test.js') && f.indexOf(filtro) !== -1; })
  .sort();

const failed = [];
files.forEach(function (f) {
  const r = spawnSync(process.execPath, [path.join(dir, f)], { encoding: 'utf8', timeout: 180000, maxBuffer: 256 * 1024 * 1024 });
  const ok = r.status === 0;
  console.log((ok ? 'OK    ' : 'FALLA ') + f);
  if (!ok) {
    failed.push(f);
    const out = String(r.stdout || '') + String(r.stderr || '');
    out.split('\n').filter(function (l) { return l && l.indexOf('DBG') === -1; }).slice(-8)
      .forEach(function (l) { console.log('      ' + l.slice(0, 240)); });
  }
});
console.log('\n' + (files.length - failed.length) + '/' + files.length + ' pruebas pasan');
process.exit(failed.length ? 1 : 0);
