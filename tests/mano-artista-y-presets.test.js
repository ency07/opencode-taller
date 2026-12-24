/* 24-12-2026 · Regla del usuario: TODO lo que se dibuja (personas, animales, objetos, frases, abstractos…) lleva la mano
   del artista, en todos los productos. «Auto» la garantiza y la rota. Y ningún preset ni selector puede quedar sin efecto. */
'use strict';
const fs = require('node:fs'); const path = require('node:path'); const vm = require('node:vm');
const { generar } = require('./_motor-harness.js');
let checks = 0; const fallas = [];
function ok(c, m) { checks++; if (!c) fallas.push(m); }
const log = console.log; console.log = console.warn = () => {};
const lee = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8'); const R = c => vm.runInThisContext(c);
const T = { brand: 'TOBE_DEPT', market: 'global_es', workflowMode: 'new', product: 'CAMISETA SOFT', concept: 'Un lobo sobre una roca', artistHand: 'auto' };
const p = c => (generar(Object.assign({}, T, c)) || { texto: '', set: null });
const manos = t => (t.match(/\nMANO DEL ARTISTA «([^»]+)»/g) || []).map(x => x.slice(19, -1));
/* 1 · Auto: tres manos distintas y la regla fija, en los 12 productos y en todos los modos */
const PROD = ['CAMISETA SOFT', 'CAMISETA APPAREL', 'ILUSTRACION PREMIUM APPAREL', 'HOODIE', 'TOTE BAG', 'MOCHILA', 'GORRA', 'MUG', 'DISPLATE', 'FUNDA MÓVIL', 'STICKER SHEET', 'STICKER INDIVIDUAL TROQUELADO'];
const casos = PROD.map(x => [x, { product: x }]).concat([['explorar', { workflowMode: 'explore', concept: '' }], ['variación', { workflowMode: 'variation' }], ['patrón', { product: 'MOCHILA', designMode: 'patron' }], ['gospel', { brand: 'BERESHITH_CO', market: 'gospel_es', concept: 'Juan 8:12' }],
  ['abstracto', { concept: 'La paciencia' }], ['solo texto', { message: 'Sigue', locks: { jerarquia: { A: 'SOLO_TEXTO', B: 'SOLO_TEXTO', C: 'SOLO_TEXTO' } } }], ['solo objeto', { locks: { jerarquia: { A: 'SOLO_OBJETO', B: 'SOLO_OBJETO', C: 'SOLO_OBJETO' } } }]]);
for (const [n, c] of casos) {
  const t = p(c).texto, m = manos(t);
  ok(m.length === 3 && new Set(m).size === 3, '1 ' + n + ': manos ' + JSON.stringify(m));
  ok((t.match(/\nMANO DEL ARTISTA \(regla fija/g) || []).length === 1 && /personas, animales, objetos[^\n]*frases y letras[^\n]*figuras abstractas/.test(t), '1 ' + n + ': falta la regla fija');
  ok(!/libro antiguo/i.test(m.join()), '1 ' + n + ': Auto eligió la mano de libro');
  if (/GORRA|STICKER|FUNDA/.test(n)) ok(!/óleo|Grabador|sumi-e/.test(m.join()), '1 ' + n + ': mano demasiado fina para un producto pequeño');
}
/* 2 · rota entre generaciones, es estable al volver a escribir el mismo prompt y respeta lo elegido a mano */
const vistas = new Set(); for (let g = 0; g < 7; g++) manos(p({ _generationCounter: g }).texto).forEach(x => vistas.add(x));
ok(vistas.size >= 6, '2: en 7 generaciones solo salieron ' + vistas.size + ' manos');
p({}); ok(R('formatPrompt(__r) === formatPrompt(__r)'), '2: cambia de mano al volver a escribir el mismo prompt');
ok(manos(p({ artistHand: 'tatuador' }).texto).every(x => x === 'Tatuador tradicional'), '2: no respeta la mano elegida');
/* 3 · la marca ya no fija la mano; arte final y generador de ideas también la llevan; queda escrito en las reglas */
for (const f of ['js/interfaz-pasos.js', 'js/interfaz-simple.js']) ok(!/ilustrador: *\{[^}]*artistHand: 'ilustrador_libro'/.test(lee(f)) && !/v: \{ artistHand: '(ilustrador_libro|tatuador)'/.test(lee(f)), '3 ' + f + ': la marca fija la misma mano en las 3 fichas');
ok(/mano del artista/i.test(require('../js/modo-final.js').promptFinal({ producto: 'GORRA', ficha: 'A', fichaDatos: { mano: 'Cartelista retro: formas grandes' } })), '3: el arte final pierde la mano');
ok(/mano del artista/i.test(require('../js/modo-final.js').promptFinal({ producto: 'GORRA', ficha: 'A', conImagen: true })), '3: el arte final con imagen no la conserva');
ok(/MANO DEL ARTISTA \(regla fija/.test(lee('js/puente-taller.js')), '3: el generador de ideas no conoce la regla');
ok(/mano del artista/i.test(lee('docs/REGLAS_DE_DISENO.md')) && /REGLAS_DE_DISENO/.test(lee('README.md')), '3: la regla no está escrita en el proyecto');
/* 4 · tono de la frase: cada opción cambia el prompt; en laico nunca habla de versículos; la cita solo con «Versículo literal» */
for (const v of ['presente_libre', 'literal_corto', 'declaracion', 'pregunta']) {
  const g = p({ brand: 'BERESHITH_CO', market: 'gospel_es', concept: 'Juan 8:12', paraphraseTone: v }).texto, l = p({ paraphraseTone: v }).texto;
  ok(/TONO DEL COPY/.test(g) && /TONO DEL COPY/.test(l), '4 ' + v + ': no llega al prompt');
  ok(!/TONO DEL COPY[^\n]*(vers[ií]culo|cita|Dios|pasaje)/.test(l), '4 ' + v + ': habla de la Biblia en laico');
  ok(/La referencia NO se escribe/.test(g) === (v !== 'literal_corto'), '4 ' + v + ': la cita');
  ok(!/TONO DEL COPY/.test(p({ paraphraseTone: v, message: 'Sigue en pie' }).texto), '4 ' + v + ': toca una frase escrita');
}
ok(!/idioma del mercado/.test(p({ language: 'en' }).texto), '4: con idioma elegido sigue pidiendo el del mercado');
/* 5 · cada preset cumple lo que promete: jerarquía, composición, estilos y patrón */
const PR = R('window.PRESETS_TALLER'), G = R('window.ESTILOS_GRUPOS'), L = R('window.LAYOUTS_PRESET');
for (const x of PR.filter(q => q.tipo !== 'flujo')) {
  const st = {}; Object.keys(x).forEach(k => { if (/artistHand|richness|container|typoIntegration|vectorMode|paraphraseTone|microTextMode|capas/.test(k)) st[k] = x[k]; });
  const gospel = x.mercados.every(m => /^gospel/.test(m));
  const r = p(Object.assign(st, { presetTaller: x.id, tipoDiseno: x.tipo, product: x.product, _generationCounter: 1 }, gospel ? { brand: 'BERESHITH_CO', market: 'gospel_es' } : {}));
  ok(r.texto.length > 2000, '5 ' + x.id + ': prompt en blanco'); if (!r.set) continue;
  const K = ['A', 'B', 'C'];
  ok(K.every(k => r.set[k].jerarquiaVisual === x.jerarquia), '5 ' + x.id + ': jerarquía ' + K.map(k => r.set[k].jerarquiaVisual));
  const nom = x.layouts.map(l => L[l]); ok(K.filter(k => nom.indexOf(String(r.set[k].layout).split(':')[0].trim()) !== -1).length >= Math.min(3, nom.length), '5 ' + x.id + ': composición ' + K.map(k => r.set[k].layout.split(':')[0]));
  const est = [].concat.apply(G.FUERTE.slice(), x.estilos.map(g => G[g])); ok(K.every(k => est.indexOf(r.set[k].estilo) !== -1), '5 ' + x.id + ': estilos ' + K.map(k => r.set[k].estilo));
  ok(x.estilos.indexOf('SUAVE') === -1, '5 ' + x.id + ': usa estilos suaves');
  ok(manos(r.texto).length === 3, '5 ' + x.id + ': sin mano del artista');
}
ok(PR.filter(x => x.id === 'patron_repetido')[0].patron === true && ['MOCHILA', 'TOTE BAG', 'FUNDA MÓVIL'].indexOf(PR.filter(x => x.id === 'patron_repetido')[0].product) !== -1, '5: «Patrón repetido» no enciende el patrón');
ok(p({ presetTaller: 'letras_dibujo', tipoDiseno: 'auto' }).texto.length > 2000 && !R("Object.values(__r.set).every(v => v.jerarquiaVisual === 'TEXTO_DOMINANTE')"), '5: un preset quitado sigue mandando');
const campo = {}; const falso = { getElementById: id => campo[id] || (campo[id] = { value: '' }) }; campo.stampSide = { value: 'espalda' }; campo.tonoPublico = { value: 'conservador' };
global.window.aplicarPreset('letras_dibujo', falso);
ok(campo.stampSide.value === 'espalda' && campo.tonoPublico.value === 'conservador' && campo.presetTaller.value === 'letras_dibujo', '5: el preset borra la cara o el público que eligió la persona');
for (const f of ['index.html', 'taller-pasos.html']) ok(/id="presetTaller"/.test(lee(f)), '5 ' + f + ': no guarda el preset');
console.log = log;
fallas.slice(0, 45).forEach(f => console.log(f));
console.log(fallas.length ? 'FAIL mano-artista-y-presets ' + fallas.length + '/' + checks : 'PASS mano-artista-y-presets (' + checks + ')');
process.exit(fallas.length ? 1 : 0);
