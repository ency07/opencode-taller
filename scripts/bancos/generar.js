#!/usr/bin/env node
/* PASO 1 — Genera los candidatos de TODOS los bancos (sin IA, sin red, en segundos).
   Uso:  node scripts/bancos/generar.js [--semilla texto]
   Crea/actualiza la carpeta bancos-generados/:
     maestro.json           todos los candidatos (id, subnicho, idioma, categoría, texto, origen, estado, nota). Aquí vive el control.
     por-subnicho/<id>/     un .txt por categoría, para leer rápido
     cobertura.md           tabla mercado × subnicho × categoría; lista lo que falte
   Si maestro.json ya existe NO se pierde nada: se conservan los estados y notas de lo ya revisado. */
'use strict';
const fs = require('fs'); const path = require('path');
const L = require('./lib.js');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > -1 ? process.argv[i + 1] : d; };
const OUT = path.join(L.ROOT, 'bancos-generados');

const U = L.cargarUniverso();
/* Lo ya revisado (solos aprobados) manda: los combinados nuevos solo se arman con piezas aprobadas. */
let previosRev = [];
try { previosRev = JSON.parse(fs.readFileSync(path.join(OUT, 'maestro.json'), 'utf8')); } catch (e) { /* primera vez */ }
const aprobadosSolos = new Set(previosRev.filter((r) => r.categoria === 'solo' && r.estado === 'aprobado' && !r.dominio).map((r) => r.subnicho + '|' + r.idioma + '|' + L.norm(r.texto)));
const revision = aprobadosSolos.size ? { aprobados: aprobadosSolos } : null;
const todos = L.generarTodo(U, { semilla: arg('semilla', 'taller-pod-1'), revision });
const propios = todos.filter((r) => r.origen !== 'banco'); /* lo que ya está en el Taller no se duplica en el maestro */

fs.mkdirSync(OUT, { recursive: true });
const MAESTRO = path.join(OUT, 'maestro.json');
let previos = [];
try { previos = JSON.parse(fs.readFileSync(MAESTRO, 'utf8')); } catch (e) { /* primera vez */ }
const porId = new Map(previos.map((r) => [r.id, r]));
let nuevos = 0;
propios.forEach((r) => { const p = porId.get(r.id); if (p) { r.estado = p.estado; r.nota = p.nota || ''; if (p.revisado_por) r.revisado_por = p.revisado_por; if (p.texto !== r.texto) r.texto = p.texto; } else nuevos++; });
/* lo ya revisado que el generador ya no produce (por ejemplo, reescrito por la IA) se conserva igual */
const idsNuevos = new Set(propios.map((r) => r.id));
const conservados = previos.filter((p) => !idsNuevos.has(p.id) && p.estado !== 'pendiente');
const maestro = propios.concat(conservados);
fs.writeFileSync(MAESTRO, JSON.stringify(maestro, null, 1));

/* por-subnicho */
fs.rmSync(path.join(OUT, 'por-subnicho'), { recursive: true, force: true });
const grupos = {};
maestro.forEach((r) => { const k = r.subnicho + '/' + r.categoria + '.' + r.idioma + '.txt'; (grupos[k] = grupos[k] || []).push(r); });
Object.keys(grupos).forEach((k) => {
  const f = path.join(OUT, 'por-subnicho', k); fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, grupos[k].map((r) => '[' + r.estado + '] ' + (r.dominio ? r.dominio + ' · ' : '') + r.texto).join('\n') + '\n');
});

/* cobertura (cuenta también lo que ya trae el Taller) */
const conBanco = todos.filter((r) => !(maestro.some((m) => m.id === r.id)) || r.origen === 'banco');
const cov = L.cobertura(U, todos);
const filas = cov.filas.map((f) => '| ' + f.mercado + ' | ' + f.subnicho + ' | ' + f.idioma + ' | ' + L.CATEGORIAS.map((c) => f[c]).join(' | ') + ' |');
fs.writeFileSync(path.join(OUT, 'cobertura.md'), [
  '# Cobertura de bancos', '', 'Generado por `node scripts/bancos/generar.js`. Cuenta lo que ya trae el Taller (solo) más los candidatos nuevos.', '',
  'Mínimos exigidos: ' + L.CATEGORIAS.map((c) => c + ' ≥ ' + L.MINIMOS[c]).join(', '), '',
  cov.faltantes.length ? '## FALTANTES (' + cov.faltantes.length + ')\n' + cov.faltantes.map((x) => '- ' + x).join('\n') : '## Sin faltantes: todos los mercados y subnichos tienen todas las categorías.', '',
  '## Detalle', '', '| mercado | subnicho | idioma | ' + L.CATEGORIAS.join(' | ') + ' |', '|---|---|---|' + L.CATEGORIAS.map(() => '---').join('|') + '|', ...filas, ''
].join('\n'));

const est = {}; maestro.forEach((r) => { est[r.estado] = (est[r.estado] || 0) + 1; });
console.log('Candidatos en maestro.json:', maestro.length, '(nuevos: ' + nuevos + ')', JSON.stringify(est));
console.log('Subnichos con banco propio del Taller:', Object.keys(U.subnichos).length, '| mercados:', Object.keys(U.mercados).length);
console.log(cov.faltantes.length ? 'FALTANTES: ' + cov.faltantes.length + ' → ver bancos-generados/cobertura.md' : 'Cobertura completa: ningún mercado ni subnicho quedó por fuera.');
process.exit(cov.faltantes.length ? 1 : 0);
