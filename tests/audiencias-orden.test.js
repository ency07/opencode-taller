/* Orden de audiencias: todas con los mismos 13 campos y las 4 tablas paralelas; las viejas solo son alias. */
const assert = require('assert'); const vm = require('vm'); const fs = require('fs'); const path = require('path');
const R = path.join(__dirname, '..'); const ctx = { console, JSON, Math, Date, Object, Array, String, Number, RegExp, Set, Map }; ctx.window = ctx;
ctx.document = { getElementById: () => null, addEventListener() { }, querySelector: () => null, querySelectorAll: () => [], readyState: 'complete', createElement: () => ({}) };
ctx.localStorage = { getItem: () => null, setItem() { }, removeItem() { }, key: () => null, length: 0 }; vm.createContext(ctx);
['data-mercados', 'data-audiencias'].forEach(f => vm.runInContext(fs.readFileSync(path.join(R, 'js', f + '.js'), 'utf8'), ctx));
const ex = n => vm.runInContext('typeof ' + n + '!=="undefined"?' + n + ':null', ctx);
const P = ex('AUD_PROFILES'); const legacy = ex('AUD_LEGACY_ALIASES');
const CAMPOS = ['label', 'region', 'genero', 'edad', 'perfil', 'codigos', 'rechaza', 'contexto', 'directiva', 'tipoPref', 'modoCol', 'tratPref', 'formaPref'];
const TABLAS = ['AUD_HIERARCHY_PREF', 'AUD_DENSITY_PREF', 'AUD_STYLE_PREF', 'AUD_LAYOUT_PREF'];
const mostradas = new Set();
[ex('MARKET_AUDIENCE_LISTS'), ex('REGION_AUDIENCES')].forEach(o => Object.values(o || {}).forEach(a => (Array.isArray(a) ? a : Object.values(a).flat()).forEach(i => mostradas.add(i))));
Object.keys(P).forEach(id => {
  CAMPOS.forEach(c => assert.ok(P[id][c] != null && P[id][c] !== '', id + ' sin campo ' + c));
  TABLAS.forEach(t => assert.ok((ex(t) || {})[id] && ex(t)[id].length, id + ' sin entrada en ' + t));
  if (!(id in legacy)) assert.ok(mostradas.has(id), id + ' no pertenece a ningún mercado');
});
Object.keys(legacy).forEach(id => { assert.ok(P[legacy[id]], 'el alias ' + id + ' apunta a una audiencia que no existe'); assert.ok(!(legacy[id] in legacy), 'el alias ' + id + ' apunta a otro alias'); });
assert.strictEqual(vm.runInContext('normalizeAudienceId("gospel_family_faith")', ctx), 'gospel_familia');
/* Gospel: las 7 audiencias reales existen en gospel_es y gospel_en */
['gospel_hombre', 'gospel_mujer', 'gospel_infantil', 'gospel_familia', 'gospel_pareja', 'gospel_joven_adulto', 'gospel_comunidad'].forEach(id => assert.ok(P[id] && mostradas.has(id), id));
console.log('audiencias-orden OK', Object.keys(P).length, 'perfiles,', Object.keys(legacy).length, 'alias');
/* Estilos prohibidos: infantil nunca recibe los oscuros */
const ban = vm.runInContext('getProhibitedStyles("gospel_infantil")', ctx);
['Dark Tattoo', 'Gótico Ornamental', 'Brutalist', 'Grunge / DIY', 'Irezumi / Wabori'].forEach(s => assert.ok(ban.indexOf(s) !== -1, 'infantil debe prohibir ' + s));
assert.ok(vm.runInContext('getProhibitedStyles("infantil_col")', ctx).indexOf('Dark Tattoo') !== -1);
assert.strictEqual(vm.runInContext('getProhibitedStyles("gospel_mujer")', ctx).length, 0, 'mujer no lleva prohibiciones');
