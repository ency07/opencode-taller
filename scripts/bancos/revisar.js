#!/usr/bin/env node
/* PASO 3 — Tu revisión (sobre todo Gospel). Dos comandos:
     node scripts/bancos/revisar.js sacar [--estado por_revisar] [--max 300]
        → crea bancos-generados/revision.txt con una línea por candidato:   [ ] id | categoría | texto
     (abre el txt, marca [x] las que SÍ y [-] las que NO; las que dejes con [ ] siguen igual)
     node scripts/bancos/revisar.js aplicar
        → lee revision.txt y actualiza maestro.json (la [x] pasa a aprobado, la [-] a rechazado). Puedes corregir el texto en la línea. */
'use strict';
const fs = require('fs'); const path = require('path'); const L = require('./lib.js');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > -1 ? process.argv[i + 1] : d; };
const OUT = path.join(L.ROOT, 'bancos-generados'); const MAESTRO = path.join(OUT, 'maestro.json'); const REV = path.join(OUT, 'revision.txt');
const m = JSON.parse(fs.readFileSync(MAESTRO, 'utf8'));
if (process.argv[2] === 'sacar') {
  const est = arg('estado', 'por_revisar'); const max = parseInt(arg('max', '300'), 10);
  const l = m.filter((r) => r.estado === est).slice(0, max);
  fs.writeFileSync(REV, '# Marca [x] = aprobar, [-] = rechazar, [ ] = dejar igual. Puedes editar el texto después del último |\n' + l.map((r) => '[ ] ' + r.id + ' | ' + r.subnicho + (r.dominio ? ':' + r.dominio : '') + ' · ' + r.categoria + ' | ' + r.texto).join('\n') + '\n');
  console.log('revision.txt con ' + l.length + ' líneas'); process.exit(0);
}
if (process.argv[2] === 'aplicar') {
  const idx = new Map(m.map((r) => [r.id, r])); let a = 0; let d = 0;
  fs.readFileSync(REV, 'utf8').split('\n').forEach((ln) => {
    const x = ln.match(/^\[(x|-| )\] (\w+) \| [^|]* \| (.*)$/i); if (!x) return; const r = idx.get(x[2]); if (!r) return;
    if (x[1].toLowerCase() === 'x') { r.estado = 'aprobado'; r.texto = x[3].trim(); r.revisado_por = 'humano'; a++; }
    else if (x[1] === '-') { r.estado = 'rechazado'; r.revisado_por = 'humano'; d++; }
  });
  fs.writeFileSync(MAESTRO, JSON.stringify(m, null, 1)); console.log('Aprobados: ' + a + ' · rechazados: ' + d); process.exit(0);
}
console.error('Uso: revisar.js sacar | aplicar'); process.exit(2);
