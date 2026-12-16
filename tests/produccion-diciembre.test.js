'use strict';
/* Pruebas de las mejoras de diciembre: proporción en el prompt, perfiles de marca,
   tratamiento por ficha, historial por marca, variedad de sets. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const JS = path.join(__dirname, '..', 'js');
let fallos = 0, checks = 0;
function ok(c, msg) { checks++; if (!c) { fallos++; console.error('  X ' + msg); } }

const ctx = { console, window: {}, Math, Date, JSON };
ctx.window = ctx; vm.createContext(ctx);
['data-estilos.js', 'data-productos.js', 'perfiles-marca.js'].forEach(function (f) {
  vm.runInContext(fs.readFileSync(path.join(JS, f), 'utf8'), ctx, { filename: f });
});

/* 1) La tabla de ocupación espeja scale-lock.js */
const sl = fs.readFileSync(path.join(JS, 'scale-lock.js'), 'utf8');
const bloque = sl.slice(sl.indexOf('const OCCUPANCY_SPECS'), sl.indexOf('};', sl.indexOf('const OCCUPANCY_SPECS')) + 2);
const specs = vm.runInNewContext(bloque.replace('const OCCUPANCY_SPECS', 'OCCUPANCY_SPECS') + '; OCCUPANCY_SPECS');
Object.keys(specs).forEach(function (p) {
  const o = ctx.PRODUCT_OCCUPANCY[p];
  ok(o && o.hMin === specs[p].hMin && o.hMax === specs[p].hMax && o.vMin === specs[p].vMin && o.vMax === specs[p].vMax, 'ocupación de ' + p + ' coincide con scale-lock');
});
ok(/70-100% del ancho y 65-90% del alto/.test(ctx.getProductOccupancyPhrase('CAMISETA SOFT')), 'frase de proporción de CAMISETA SOFT');
ok(ctx.getProductOccupancyPhrase('NO EXISTE') === '', 'producto desconocido no inventa proporción');

/* 2) Perfiles de marca */
ok(ctx.getBrandProfile('TOBE_DEPT').doctrine === false, 'TO BE Dept. es laica');
ok(ctx.getBrandProfile('BERESHITH_CO').doctrine === true, 'BERESHITH lleva doctrina');
ok(ctx.brandAcceptsScheme('BERESHITH_CO', { dom: '#808080', acc: '#8A8578' }) === false, 'BERESHITH rechaza un esquema gris');
ok(ctx.brandAcceptsScheme('BERESHITH_CO', { dom: '#E63946', acc: '#FFB703' }) === true, 'BERESHITH acepta colores intensos');
ok(ctx.brandAcceptsScheme('CrossLampCo', { dom: '#808080', acc: '#8A8578' }) === true, 'Cross & Lamp no exige saturación');
ok(ctx.brandStyleFactor('BERESHITH_CO', 'Pixel / 8-bit') < 1 && ctx.brandStyleFactor('BERESHITH_CO', 'Vitral / Mosaico') > 1, 'pesos de estilo por marca');
ok(/laica/.test(ctx.brandMarketWarning('TOBE_DEPT', 'gospel_es')), 'TO BE Dept. avisa si se usa con mercado Gospel');
ok(ctx.brandMarketWarning('BERESHITH_CO', 'gospel_es') === '', 'BERESHITH con Gospel ES no avisa');
Object.keys(ctx.BRAND_PROFILES).forEach(function (id) {
  ctx.BRAND_PROFILES[id].styleBoost.concat(ctx.BRAND_PROFILES[id].styleAvoid).forEach(function (st) {
    ok(Object.prototype.hasOwnProperty.call(ctx.ESTILO_INFO, st), 'estilo existente en perfil ' + id + ': ' + st);
  });
});

/* 3) Código fuente: selector, tratamiento por ficha, sin PENDIENTE en el prompt */
const motor = fs.readFileSync(path.join(JS, 'motor-nucleo.js'), 'utf8');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
ok(/<option value="TOBE_DEPT">/.test(html), 'selector de marca incluye TO BE Dept.');
ok(html.indexOf('perfiles-marca.js') !== -1 && html.indexOf('perfiles-marca.js') < html.indexOf('motor-nucleo.js'), 'perfiles-marca.js se carga antes del motor');
ok(/function _treatmentOrderFromLocks\(\)/.test(motor) && /_treatmentOrderFromLocks\(\)/.test(motor.slice(motor.indexOf('const canonicalTreatmentBase') - 400)), 'el tratamiento fijado por el usuario entra a la generación');
ok(!/areaImprimible=PENDIENTE|dimensionesArchivo=PENDIENTE/.test(motor), 'el prompt no escribe medidas PENDIENTE');
ok(/_elegirSetConVariedad\(okPool, bestOkTotal\)/.test(motor), 'la generación elige con variedad entre sets válidos');
ok(/TOBE_DEPT/.test(fs.readFileSync(path.join(JS, 'memoria-local.js'), 'utf8')), 'la memoria separa TO BE Dept.');

ok(/EL CONCEPTO NO ES TEXTO DEL ARTE/.test(motor), 'el prompt aclara que el concepto no es texto del arte');
ok(/MARCA \(«' \+ _marcaPerfil\.label|_celda = 'MARCA \(«'/.test(motor) && /prohibido dibujarla o escribirla dentro del arte/.test(motor), 'la marca elegida se rotula solo en la banda superior de la hoja');
ok(/function _recentTypeSet\(\)/.test(motor) && /typeRecentSets/.test(motor), 'la tipografía rota respecto a los últimos sets');

const mpui = fs.readFileSync(path.join(JS, 'multiproducto-ui.js'), 'utf8');
const revisor = fs.readFileSync(path.join(JS, 'ia-revisor.js'), 'utf8');
ok(/const _marcaSel = _activeBrandId\(\)/.test(motor), 'con marca Auto la hoja rotula la marca que el motor decidió');
ok(/window\._splitPrompt = _splitPrompt/.test(motor) && /window\._splitPrompt\(txt\)/.test(mpui) && !/function parteDelPrompt/.test(mpui), 'multiproducto copia por partes con el mismo corte que Un producto (sin cortar a media frase)');
ok(/parteActual = n === 1 \? 2 : 1/.test(mpui), 'multiproducto alterna parte 1/2 y 2/2');
ok(/getElementById\('btnRevisarIA'\)/.test(revisor) && /_btnTop\.onclick = lanzarRevision/.test(revisor), 'el botón Revisar con IA de la barra superior tiene función');
{
  /* El corte por partes nunca cae a media frase y no pierde texto. */
  const vmx = require('vm'); const cx = { window: {}, document: { getElementById() { return null; } } };
  vmx.createContext(cx);
  const fn = motor.slice(motor.indexOf('function _splitPrompt'), motor.indexOf('window._splitPrompt = _splitPrompt;') + 'window._splitPrompt = _splitPrompt;'.length);
  vmx.runInContext(fn, cx);
  const t = 'Linea uno largo.\nLinea dos.\n\nBloque dos con mas texto aqui.\nOtra linea del bloque.\n\nBloque tres final.';
  const [a, b] = cx.window._splitPrompt(t);
  ok(a + b === t && /\n\n$/.test(a), 'sin «### 01B» el prompt se parte en un salto de bloque y no pierde texto');
  const t2 = 'intro\n### 01A x\ncuerpo\n### 01B y\nresto';
  const [c, d] = cx.window._splitPrompt(t2);
  ok(c === 'intro\n### 01A x\ncuerpo\n' && d.indexOf('### 01B') === 0, 'con «### 01B» la parte 2 empieza en la ficha 01B');
}

ok(/function pintarResultado\(K, N\)/.test(revisor) && /function aplicarSugerencia\(/.test(revisor) && /formatPrompt\(LAST_RESULT\)/.test(revisor), 'la revisión IA muestra problemas y sugerencias, y al aplicar regenera el prompt');
ok(/No se pudo revisar ninguna ficha/.test(revisor) && !/typeof render === 'function'\) render\(\)/.test(revisor), 'si fallan los 3 proveedores se avisa en vez de decir «completada»');

ok(/v\.textoApoyo = contactSupportText\s*\? 'literal «'/.test(motor) && /if \(isVar && contactSupportText\) v\.textoApoyo/.test(motor), 'en Variación desde imagen la frase de apoyo del usuario llega al prompt');

/* 4) Historial por marca */
const store = {}; 
const hctx = { console, Date, Math, JSON, Object, String, Array, window: {}, localStorage: { getItem: function (k) { return k in store ? store[k] : null; }, setItem: function (k, v) { store[k] = String(v); }, removeItem: function (k) { delete store[k]; } } };
hctx.window = hctx; vm.createContext(hctx);
vm.runInContext(fs.readFileSync(path.join(JS, 'multiproducto-historial.js'), 'utf8'), hctx, { filename: 'historial' });
const H = hctx.MultiproductoHistorial;
const mk = function (brand, market, concepto) { return { ctx: { brand: brand, market: market, concept: concepto }, productos: [{ producto: 'CAMISETA SOFT', ok: true, prompt: 'p ' + concepto }] }; };
H.guardarLote(mk('auto', 'gospel_es', 'a')); H.guardarLote(mk('auto', 'gospel_en', 'b')); H.guardarLote(mk('TOBE_DEPT', 'global_en', 'c'));
ok(H.listarLotes().length === 3, 'tres lotes guardados');
ok(H.listarLotes('BERESHITH_CO').length === 1 && H.listarLotes('CrossLampCo').length === 1 && H.listarLotes('TOBE_DEPT').length === 1, 'cada marca ve solo su historial');
ok(H.listarLotes('todas').length === 3, 'filtro «todas» muestra todo');
const mismo = H.guardarLote(mk('BERESHITH_CO', 'gospel_es', 'a'));
ok(mismo.duplicado === true, 'el mismo prompt de la misma marca se deduplica');
const otra = H.guardarLote(mk('TOBE_DEPT', 'gospel_es', 'a'));
ok(otra.duplicado === false, 'el mismo prompt en otra marca NO se deduplica');

if (fallos) { console.error('FAIL produccion-diciembre (' + checks + ' aserciones, ' + fallos + ' fallos)'); process.exit(1); }
console.log('PASS produccion-diciembre: ' + checks + ' aserciones, 0 fallos');
