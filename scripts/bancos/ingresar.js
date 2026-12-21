#!/usr/bin/env node
/* INGRESAR — mete al maestro las combinaciones que te dio un chat (DeepSeek, Qwen, etc.).
   Uso (desde la carpeta bancos, en la ventana negra):
     node scripts\bancos\ingresar.js --subnicho humor_costeno --idioma es --categoria tierno lo-del-chat.txt
   El archivo es un .txt con una combinación por línea (acepta numeradas: "1. ...", "- ...").
   Opciones:
     --estado pendiente   (por defecto) las deja por revisar; usa "aprobado" solo si ya las revisaste tú
     --dominio <tema>     solo para Gospel (subnicho gospel_es / gospel_en); se marcan "doctrinal"
   Las repetidas (del mismo subnicho, idioma y categoría) se descartan. Escribe sobre maestro.json. */
'use strict';
const fs = require('fs'); const path = require('path'); const L = require('./lib.js');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > -1 ? process.argv[i + 1] : d; };
const archivo = process.argv.slice(2).filter((a, i, v) => !a.startsWith('--') && !(i > 0 && v[i - 1].startsWith('--')))[0];
const subnicho = arg('subnicho'); const idioma = arg('idioma'); const categoria = arg('categoria'); const dominio = arg('dominio'); const estado = arg('estado', 'pendiente');
const falla = (m) => { console.error('No pude seguir: ' + m); process.exit(1); };
if (!archivo || !subnicho || !idioma || !categoria) falla('faltan datos. Ejemplo: node scripts\\bancos\\ingresar.js --subnicho humor_costeno --idioma es --categoria tierno lo-del-chat.txt');
if (!['es', 'en'].includes(idioma)) falla('--idioma debe ser es o en');
if (!['solo', 'combinado', 'tierno', 'divertido', 'incomodo'].includes(categoria)) falla('--categoria debe ser solo, combinado, tierno, divertido o incomodo');
if (!['pendiente', 'aprobado'].includes(estado)) falla('--estado debe ser pendiente o aprobado');
const esGospel = /^gospel_/.test(subnicho); if (esGospel && !dominio) falla('para Gospel indica también --dominio <tema>');
if (!fs.existsSync(archivo)) falla('no encuentro el archivo ' + archivo);
const MAESTRO = path.join(L.ROOT, 'bancos-generados', 'maestro.json');
const m = JSON.parse(fs.readFileSync(MAESTRO, 'utf8'));
if (!m.some((r) => r.subnicho === subnicho)) falla('el subnicho "' + subnicho + '" no existe en el maestro (mira bancos-generados\\cobertura.md)');
const PROHIBIDO_GOSPEL = /\b(cruz gigante|paloma|ángel|angel|dove|decreto|horóscopo|tarot|amuleto)\b/i;
const ids = new Set(m.map((r) => r.id)); const motivos = {}; let nuevas = 0;
fs.readFileSync(archivo, 'utf8').split(/\r?\n/).forEach((ln) => {
  const t = ln.replace(/^\s*(?:\d+\s*[.)\-:]|[-*•])\s*/, '').replace(/\s+/g, ' ').trim().replace(/[.;]+$/, '').replace(/^["“'`]+|["”'`]+$/g, '').trim().replace(/[.;]+$/, '');
  if (!t) return;
  const rechazo = (k) => { motivos[k] = (motivos[k] || 0) + 1; };
  if (L.palabras(t) < 2 || L.palabras(t) > 16) return rechazo('largo (2 a 16 palabras)');
  if (/undefined|NaN|\[object|\{/.test(t)) return rechazo('texto roto');
  if (esGospel && PROHIBIDO_GOSPEL.test(t)) return rechazo('término prohibido en Gospel');
  const reg = { estado, nota: '', subnicho, idioma, categoria, texto: t, origen: 'chat', revisado_por: estado === 'aprobado' ? 'humano' : '' };
  if (esGospel) { reg.dominio = dominio; reg.doctrinal = true; }
  reg.id = L.hash([subnicho, dominio || '', idioma, categoria, L.norm(t)].join('|')).slice(0, 12);
  if (ids.has(reg.id)) return rechazo('repetida'); ids.add(reg.id); m.push(reg); nuevas++;
});
fs.writeFileSync(MAESTRO, JSON.stringify(m, null, 1));
console.log('Listo: ' + nuevas + ' combinaciones nuevas en ' + subnicho + ' / ' + idioma + ' / ' + categoria + ' (' + estado + ').');
if (Object.keys(motivos).length) console.log('Descartadas: ' + JSON.stringify(motivos));
