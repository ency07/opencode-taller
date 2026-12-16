'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const JS = path.join(__dirname, '..', 'js');
let fallos = 0;
function ok(c, m) { if (!c) { fallos++; console.error('  X ' + m); } }
const ctx = { console, Math, Date, JSON, Array, Object, String, Number, Set, RegExp, Error, Buffer };
ctx.window = ctx; vm.createContext(ctx);
['ficha-publicacion.js', 'validacion-archivo.js'].forEach(f => vm.runInContext(fs.readFileSync(path.join(JS, f), 'utf8'), ctx, { filename: f }));
const F = ctx.FichaPublicacion, V = ctx.ValidacionArchivo;
ok(!!F && !!V.validarDisplate, 'módulos cargan');

const p = F.bloquePrompt({ coleccion: 'WORSHIP DEPARTMENT', titulo: 'ADORO EN VERDAD', concepto: 'llave forjada', mensaje: 'ADORO EN VERDAD', plataformas: ['redbubble', 'displate'] });
ok(/redbubble/.test(p) && /displate/.test(p) && !/latostadora \(/.test(p), 'el pedido solo nombra las plataformas pedidas');
ok(/≤ 50 caracteres cada una/.test(p) && /taller-pod-ficha-publicacion/.test(p), 'el pedido trae límites y formato');

const tags = n => Array.from({ length: n }, (_, i) => 'etiqueta ' + (i + 1));
const resp = '```json\n' + JSON.stringify({ format: 'taller-pod-ficha-publicacion', version: 1, coleccion: 'WORSHIP', fichas: [
  { plataforma: 'displate', en: { titulo: 'Forged key', descripcion: 'x', etiquetas: tags(10) }, es: { titulo: 'Llave', descripcion: 'x', etiquetas: tags(10) } },
  { plataforma: 'redbubble', es: { titulo: 'Llave', descripcion: 'x', etiquetas: tags(16) }, en: { titulo: 'Key', descripcion: 'x', etiquetas: ['a', 'A', 'b'] } },
  { plataforma: 'otra', es: {} }
] }) + '\n```';
const L = F.parse(resp);
ok(L.ok && L.fichas.length === 2 && L.descartadas.length === 1, 'lee 2 fichas y descarta la plataforma desconocida');
ok(L.fichas[1].idiomas.en.etiquetas.length === 2, 'quita etiquetas repetidas sin importar mayúsculas');
const R = F.validar(L);
ok(!R.ok && R.errores.some(e => /Redbubble.*16 etiquetas/.test(e)), 'detecta 16 etiquetas en Redbubble (límite verificado)');
ok(R.advertencias.length === 0, 'sin advertencias cuando todo cabe');
const largo = { ok: true, coleccion: '', fichas: [{ plataforma: 'latostadora', idiomas: { es: { titulo: 'x'.repeat(80), descripcion: 'd', etiquetas: tags(3) } } }] };
const R2 = F.validar(largo);
ok(R2.ok && R2.advertencias.some(a => /sin verificar/.test(a)), 'límite no verificado = advertencia, no error');
ok(!F.parse('hola').ok && !F.parse('```json\n{"a":1}\n```').ok, 'rechaza respuestas sin el formato');

const csv = F.aCSV([{ coleccion: 'WORSHIP', arte: 'ADORO', lectura: L }]);
const filas = csv.replace('﻿', '').trim().split('\r\n');
ok(filas.length === 5 && /^Redbubble/.test(filas[1]) && /^Displate/.test(filas[3]), 'CSV ordenado por plataforma (Redbubble antes que Displate)');
const ord = F.ordenarPrompts([{ plataforma: 'latostadora', nombre: 'b' }, { plataforma: 'redbubble', nombre: 'z' }, { plataforma: 'redbubble', nombre: 'a' }]);
ok(ord[0].nombre === 'a' && ord[2].plataforma === 'latostadora', 'ordenarPrompts: plataforma y luego nombre');

/* Displate */
const d1 = V.validarDisplate({ widthPx: 2900, heightPx: 4060, dpi: 300, formato: 'jpg', bytes: 5e6 });
ok(d1.estado === 'valido', '2900x4060 JPG 300 dpi es válido');
const d2 = V.validarDisplate({ widthPx: 2000, heightPx: 3000, dpi: 72, formato: 'GIF' });
ok(d2.estado === 'invalido' && d2.faltantes.length >= 4, '2000x3000 72dpi GIF falla en varios puntos');
const d3 = V.validarDisplate({ widthPx: 4060, heightPx: 2900 });
ok(d3.estado === 'valido' && d3.avisos.length >= 1, 'horizontal 4060x2900 es válido y avisa del DPI');
ok(V.validarDisplate({ widthPx: 3000, heightPx: 3000 }).estado === 'invalido', 'cuadrado no es 1.4:1');
ok(V.validarDisplate({}).estado === 'pendiente', 'sin medidas queda pendiente, nunca válido');
ok(V.validarDisplate({ widthPx: 4000, heightPx: 5600, dpi: 300, bytes: 40 * 1048576 }).faltantes.some(x => /MB/.test(x)), 'más de 30 MB falla');
if (fallos) { console.error(fallos + ' fallos en ficha-publicacion'); process.exit(1); }
console.log('ficha-publicacion: OK');
