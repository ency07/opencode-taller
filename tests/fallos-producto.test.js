/* Fallos del «Mapa de fallos por producto» (23-12-2026). Cada bloque reproduce uno y evita que vuelva. */
'use strict';
const { generar } = require('./_motor-harness.js');
let checks = 0; const fallas = [];
function ok(c, m) { checks++; if (!c) fallas.push(m); }
const log = console.log, warn = console.warn; console.log = () => {}; console.warn = () => {};
function p(cambios) { const r = generar(Object.assign({ workflowMode: 'new', concept: 'a burning lamp' }, cambios)); return r || { texto: '', set: {} }; }
const linea = (t, ini) => t.split('\n').filter(l => l.startsWith(ini)).join('\n');
const jer = t => [...t.matchAll(/RECAP 01[ABC]: jerarquía=([A-Z_]+)/g)].map(m => m[1]);

/* 1 · el contrato del producto no puede contradecir la jerarquía de las fichas */
for (const product of ['HOODIE', 'GORRA']) {
  const t = p({ product }).texto, c = linea(t, 'CONTRATO TECNICO');
  ok(/jerarquia=la que declara cada ficha \(preferidas del producto: [A-Z_/]+\)/.test(c), '1 ' + product + ': contrato exige una jerarquía distinta de las fichas');
}
/* 2 · producto pequeño sin letra pequeña: capas no puede obligarla; en textil grande se aclara que lo prohibido es la ilegible */
for (const product of ['GORRA', 'FUNDA MÓVIL', 'STICKER INDIVIDUAL TROQUELADO']) {
  const t = p({ product, capas: 'completa' }).texto;
  ok(!/MICROTEXTO \(OBLIGATORIO/.test(t), '2 ' + product + ': obliga letra pequeña');
  ok(!/MICROTEXTO: puedes añadir/.test(t), '2 ' + product + ': ofrece letra pequeña');
}
for (const product of ['CAMISETA SOFT', 'TOTE BAG']) {
  const t = p({ product, capas: 'completa' }).texto;
  ok(/MICROTEXTO \(OBLIGATORIO/.test(t), '2 ' + product + ': perdió el microtexto de capas');
  ok(t.split('\n').filter(l => /^(PRODUCTO|CONTRATO TECNICO)/.test(l) && /cero microtexto/.test(l)).every(l => /significa cero letra ilegible/.test(l)), '2 ' + product + ': «cero microtexto» sin aclarar junto al microtexto obligatorio');
}
/* 3 y 4 · la cita: en el idioma del mercado y sin orden imposible */
{
  const t = p({ product: 'MUG', concept: 'Oseas 4:6', microtextos: 'Oseas 4:6' }).texto;
  ok(!/Oseas/.test(t), '4 gospel_en: la cita sigue en español');
  ok(/«Hosea 4:6»/.test(t), '4 gospel_en: falta Hosea 4:6');
  ok(/EL CONCEPTO NO ES TEXTO DEL ARTE[^\n]*única excepción[^\n]*«Hosea 4:6»/.test(t), '3: prohíbe y pide la misma cita');
  const e = p({ brand: 'BERESHITH_CO', product: 'MUG', concept: '1 Corinthians 13:4', microtextos: 'Psalm 91' }).texto;
  ok(/1 Corintios 13:4/.test(e) && /Salmo 91/.test(e) && !/Corinthians|Psalm /.test(e), '4 gospel_es: la cita sigue en inglés');
  const n = p({ product: 'MUG', concept: 'Juan carries a lamp, Marcos 2 frames' }).texto;
  ok(/Juan carries a lamp, Marcos 2 frames/.test(n), '4: tradujo un nombre propio sin cita');
}
/* 3b · la misma cita escrita en otro idioma o en el apoyo también es la excepción */
for (const extra of [{ microtextos: 'Salmo 91' }, { support: 'Psalm 91' }, { message: 'psalm 91' }]) {
  const t = p(Object.assign({ brand: 'BERESHITH_CO', product: 'MUG', concept: 'Psalm 91' }, extra)).texto;
  ok(/EL CONCEPTO NO ES TEXTO DEL ARTE \(única excepción/.test(t), '3b: prohíbe y pide la misma cita ' + JSON.stringify(extra));
}
/* 14 · apoyo escrito sin frase principal: no se pierde ni se pide inventar otro */
for (const extra of [{ workflowMode: 'explore' }, { workflowMode: 'explore', brand: 'TOBE_DEPT', product: 'DISPLATE' }, { workflowMode: 'new' }]) {
  const t = p(Object.assign({ product: 'MUG', support: 'Always and forever' }, extra)).texto;
  ok(t.includes('«Always and forever»'), '14: se perdió el apoyo ' + JSON.stringify(extra));
  ok(!/apoyo: NO ESCRITO/i.test(t), '14: pide inventar apoyo teniendo uno ' + JSON.stringify(extra));
}
/* 6 · una frase escrita nunca desaparece */
for (let i = 0; i < 4; i++) {
  const t = p({ product: i % 2 ? 'DISPLATE' : 'FUNDA MÓVIL', message: 'Light over darkness', tipoDiseno: 'minimalista_capas' }).texto;
  ok(jer(t).length === 3 && !jer(t).includes('SOLO_OBJETO'), '6: ficha sin texto con frase escrita ' + jer(t));
}
/* 7 · sin ropa no se pide «corte y talla» */
for (const product of ['MUG', 'STICKER INDIVIDUAL TROQUELADO', 'DISPLATE', 'FUNDA MÓVIL', 'STICKER SHEET']) {
  const t = p({ product }).texto;
  ok(!/corte y talla|talla de niño/.test(t), '7 ' + product + ': pide talla de ropa');
}
ok(/corte y talla/.test(p({ product: 'HOODIE' }).texto), '7: el hoodie perdió el modelo con talla');
/* 8 · caras imposibles */
for (const product of ['GORRA', 'MUG', 'STICKER INDIVIDUAL TROQUELADO', 'STICKER SHEET']) {
  const t = p({ product, stampSide: 'espalda' }).texto;
  ok(!/CARA DEL ESTAMPADO: ESPALDA|CARAS DEL SET: todas ESPALDA/.test(t), '8 ' + product + ': pide espalda');
}
ok(/CARAS DEL SET: todas ESPALDA/.test(p({ product: 'FUNDA MÓVIL', stampSide: 'frente' }).texto), '8 FUNDA: pide el frente del teléfono');
ok(/CARAS DEL SET: todas ESPALDA/.test(p({ product: 'HOODIE', stampSide: 'espalda' }).texto), '8 HOODIE: perdió la espalda elegida');
/* 9 a 12 · reglas de producto */
ok(!/sin sol, nubes ni cielo/.test(p({ product: 'DISPLATE' }).texto), '9 DISPLATE: prohíbe y permite el cielo');
ok(!/4:5/.test(p({ product: 'ILUSTRACION PREMIUM APPAREL' }).texto), '10: dice 4:5 con medida 45.7x61');
{
  const t = linea(p({ product: 'MUG' }).texto, 'CONTRATO TECNICO');
  ok(/el arte ocupa 70-85% del ancho y 75-85% del alto/.test(t), '11 MUG: proporción choca con márgenes y asa');
}
{
  const t = p({ product: 'HOODIE' }).texto;
  ok(!/vista frontal y espalda/.test(t) && /VISTAS: dos mockups de hoodie[^\n]*vista frontal\./.test(t), '12 HOODIE: pide espalda con todo al frente');
  ok(/vista de espalda/.test(linea(p({ product: 'HOODIE', stampSide: 'espalda' }).texto.replace(/^.*?(VISTAS:)/gm, '$1'), 'VISTAS:')), '12 HOODIE espalda: falta la vista de espalda');
}
/* 5 y 13 · letras que chocan con el estilo o el tratamiento */
{
  const r = p({ product: 'HOODIE' });
  ok(!/filetes finos/.test(r.texto) && !(require("node:vm").runInThisContext("_TIPOS") || []).some(x => /filetes finos/.test(x)), '5: letra de hilos finos');
}
for (let i = 0; i < 3; i++) {
  const r = p({ product: 'HOODIE', locks: { estilo: { A: 'Hand-Drawn', B: 'Hand-Drawn', C: 'Hand-Drawn' } } });
  ok(['A', 'B', 'C'].some(k => r.set[k] && r.set[k].estilo === 'Hand-Drawn'), '13: el candado de estilo no se aplicó');
  ok(!['A', 'B', 'C'].some(k => r.set[k] && r.set[k].estilo === 'Hand-Drawn' && /^Grotesca black/.test(r.set[k].tipografia)), '13: dibujo a mano con grotesca');
}
console.log = log;
if (fallas.length) { console.log(fallas.join('\n')); console.log('FAIL ' + fallas.length + '/' + checks); process.exit(1); }
console.log('PASS fallos-producto (' + checks + ')');
