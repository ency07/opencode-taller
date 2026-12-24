/* 24-12-2026 · Criterio del usuario tras ver 18 imágenes: lo abstracto acompaña, nunca es el motivo;
   y el estampado sale en tamaño estándar salvo que se pida pequeño o grande. */
'use strict';
const fs = require('node:fs'); const path = require('node:path');
const { generar } = require('./_motor-harness.js');
let checks = 0; const fallas = [];
function ok(c, m) { checks++; if (!c) fallas.push(m); }
const log = console.log; console.log = console.warn = () => {};
const p = c => (generar(Object.assign({ workflowMode: 'new', product: 'CAMISETA SOFT' }, c)) || { texto: '' }).texto;
const CONTRARIAS = [/no lo conviertas en objeto/, /no lo materialices/, /exprésal[oa] con tipografía, geometría/, /usa una solución tipográfica o una metáfora visual abstracta/, /un solo gesto gráfico abstracto y abierto que represente/, /tradúcela a UNA forma geométrica/];
/* 1 · ideas abstractas: protagonista concreto en todos los mercados y ninguna orden contraria */
for (const c of [
  { brand: 'BERESHITH_CO', market: 'gospel_es', concept: 'La gracia es suficiente' }, { market: 'gospel_en', concept: 'Grace is enough' },
  { brand: 'TOBE_DEPT', market: 'global_es', concept: 'Esperanza en medio del caos' }, { brand: 'TOBE_DEPT', market: 'global_en', concept: 'Freedom', product: 'GORRA' },
  { brand: 'TOBE_DEPT', market: 'colombia', region: 'barranquilla', concept: 'La paciencia' },
  { brand: 'BERESHITH_CO', market: 'gospel_es', concept: 'La gracia, la fe, el amor y la fuerza que sostienen al débil cuando ya no le queda nada propio en qué confiar' },
  { market: 'gospel_en', concept: 'Walk by Faith' }]) {
  const t = p(c), q = '1 ' + c.market + ' «' + c.concept.slice(0, 24) + '»';
  ok(/PROTAGONISTA CONCRETO/.test(t), q + ': no pide protagonista');
  CONTRARIAS.forEach(re => ok(!re.test(t), q + ': orden contraria ' + re));
}
/* 2 · cita que nombra algo intangible («luz»): un objeto que la haga visible, nunca solo rayos o manchas */
for (const c of [{ brand: 'BERESHITH_CO', market: 'gospel_es', concept: 'Juan 8:12', product: 'GORRA' }, { market: 'gospel_en', concept: 'John 8:12', product: 'STICKER INDIVIDUAL TROQUELADO' }]) {
  const t = p(c);
  ok(/Si lo que nombra es intangible/.test(t) && /nunca solo con rayos, manchas o formas/.test(t), '2 ' + c.concept + ': la luz puede quedar en rayos');
  CONTRARIAS.forEach(re => ok(!re.test(t), '2 ' + c.concept + ': orden contraria ' + re));
}
/* 3 · lo concreto sigue igual */
ok(/DIBÚJALO COMPLETO tal como está escrito/.test(p({ brand: 'TOBE_DEPT', market: 'global_es', concept: 'Un astronauta regando una planta' })), '3: perdió la escena concreta');
/* 4 · tamaño del estampado: una sola medida, sin frases que la contradigan */
const PRENDAS = ['CAMISETA SOFT', 'CAMISETA APPAREL', 'ILUSTRACION PREMIUM APPAREL', 'HOODIE', 'TOTE BAG', 'MOCHILA'];
const NOMBRE = { estandar: 'ESTÁNDAR', pecho: 'PEQUEÑO', grande: 'GRANDE' };
const G = { concept: 'a burning lamp' };
for (const product of PRENDAS) for (const stampSize of ['estandar', 'pecho', 'grande']) {
  const t = p(Object.assign({ product, stampSize }, G)), q = '4 ' + product + '/' + stampSize;
  const l = t.split('\n').filter(x => x.startsWith('TAMAÑO DEL ESTAMPADO'));
  ok(l.length === 1 && l[0].includes(NOMBRE[stampSize]), q + ': líneas de tamaño ' + l.length);
  ok((t.match(/\nTAMAÑO EN EL PRODUCTO: /g) || []).length === 3, q + ': falta en alguna ficha');
  ok(!/el arte ocupa \d+-\d+% del ancho/.test(t), q + ': porcentaje del área compite con el tamaño');
  ok(!/área total imprimible|% del área imprimible/.test(t), q + ': el texto se mide contra la prenda');
  if (stampSize !== 'pecho') ok(!/pecho izquierdo/.test(t), q + ': pide pecho izquierdo');
  if (stampSize !== 'grande') ok(!/pecho amplio o espalda oversized|aprovecha el frente o espalda oversized/.test(t), q + ': pide oversized');
  if (stampSize === 'pecho') ok(!/MICROTEXTO \(OBLIGATORIO/.test(t), q + ': obliga letra pequeña en un arte pequeño');
}
/* 5 · sin elegir nada sale estándar; la espalda se respeta; productos sin prenda no cambian */
ok(/TAMAÑO DEL ESTAMPADO[^\n]*ESTÁNDAR/.test(p(Object.assign({ product: 'HOODIE' }, G))), '5: sin elegir no sale estándar');
ok(/bolsillo canguro/.test((p(Object.assign({ product: 'HOODIE' }, G)).match(/TAMAÑO DEL ESTAMPADO[^\n]*/) || [''])[0]), '5: el hoodie no protege el bolsillo');
for (const stampSize of ['estandar', 'pecho', 'grande']) { const t = p(Object.assign({ product: 'HOODIE', stampSide: 'espalda', stampSize }, G)); ok(/TAMAÑO DEL ESTAMPADO[^\n]*espalda/.test(t) && !/TAMAÑO DEL ESTAMPADO[^\n]*pecho/.test(t), '5 espalda/' + stampSize); }
for (const product of ['GORRA', 'MUG', 'DISPLATE', 'FUNDA MÓVIL', 'STICKER SHEET', 'STICKER INDIVIDUAL TROQUELADO']) { const t = p(Object.assign({ product, stampSize: 'grande' }, G)); ok(t.length > 2000 && !/TAMAÑO DEL ESTAMPADO|TAMAÑO EN EL PRODUCTO/.test(t), '5 ' + product + ': no lleva tamaño de prenda'); }
ok(!/TAMAÑO DEL ESTAMPADO/.test(p({ brand: 'TOBE_DEPT', market: 'global_es', product: 'MOCHILA', designMode: 'patron', concept: 'Un gato' })), '5: el patrón cubre todo, no lleva tamaño');
/* 6 · selector en las dos páginas y guardado en historial, presets y varios productos */
const lee = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
for (const f of ['index.html', 'taller-pasos.html']) ok(/<select id="stampSize">\s*<option value="estandar" selected>[\s\S]*?value="pecho"[\s\S]*?value="grande"/.test(lee(f)), '6 ' + f + ': falta el selector');
for (const f of ['js/historial-prompts.js', 'js/interfaz-pasos.js', 'js/taller-shell.js', 'js/orquestador-multiproducto.js', 'js/multiproducto-ui.js', 'js/ia-analisis.js']) ok(/stampSize/.test(lee(f)), '6 ' + f + ': no conoce el tamaño');
console.log = log;
fallas.slice(0, 40).forEach(f => console.log(f));
console.log(fallas.length ? 'FAIL abstracto-y-tamano ' + fallas.length + '/' + checks : 'PASS abstracto-y-tamano (' + checks + ')');
process.exit(fallas.length ? 1 : 0);
