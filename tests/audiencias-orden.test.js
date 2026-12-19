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
['colombia','gospel_es','gospel_en','global_es','global_en','latam','spain','anglo','diaspora_col','custom'].forEach(m => ['todas','global','costa_caribe','andina','pacifica','llanos','amazonia','barranquilla','paisa','rolo'].forEach(r => vm.runInContext('getAudiencesForMarketRegion("'+m+'","'+r+'")', ctx).forEach(i => mostradas.add(i))));
[ex('MARKET_AUDIENCE_LISTS'), ex('REGION_AUDIENCES')].forEach(o => Object.values(o || {}).forEach(a => (Array.isArray(a) ? a : Object.values(a).flat()).forEach(i => mostradas.add(i))));
Object.keys(P).forEach(id => {
  CAMPOS.forEach(c => assert.ok(P[id][c] != null && P[id][c] !== '', id + ' sin campo ' + c));
  TABLAS.forEach(t => assert.ok((ex(t) || {})[id] && ex(t)[id].length, id + ' sin entrada en ' + t));
  if (!(id in legacy) && !(id in (ex('AUD_COLOMBIA_OCULTAS') || {})) && !(id in (ex('AUD_GLOBAL_EXPANDIDAS') || {}))) assert.ok(mostradas.has(id), id + ' no pertenece a ningún mercado');
});
Object.keys(legacy).forEach(id => { assert.ok(P[legacy[id]], 'el alias ' + id + ' apunta a una audiencia que no existe'); assert.ok(!(legacy[id] in legacy), 'el alias ' + id + ' apunta a otro alias'); });
assert.strictEqual(vm.runInContext('normalizeAudienceId("gospel_family_faith")', ctx), 'gospel_familia');
/* Gospel: las 7 audiencias reales existen en gospel_es y gospel_en */
['gospel_hombre_joven', 'gospel_hombre_adulto', 'gospel_mujer_joven', 'gospel_mujer_adulta', 'gospel_joven_adulto', 'gospel_infantil', 'gospel_familia', 'gospel_pareja', 'gospel_comunidad'].forEach(id => assert.ok(P[id] && mostradas.has(id), id));
console.log('audiencias-orden OK', Object.keys(P).length, 'perfiles,', Object.keys(legacy).length, 'alias');
/* Estilos prohibidos: infantil nunca recibe los oscuros */
const ban = vm.runInContext('getProhibitedStyles("gospel_infantil")', ctx);
['Dark Tattoo', 'Gótico Ornamental', 'Brutalist', 'Grunge / DIY', 'Irezumi / Wabori'].forEach(s => assert.ok(ban.indexOf(s) !== -1, 'infantil debe prohibir ' + s));
assert.ok(vm.runInContext('getProhibitedStyles("infantil_col")', ctx).indexOf('Dark Tattoo') !== -1);
assert.strictEqual(vm.runInContext('getProhibitedStyles("gospel_mujer")', ctx).length, 0, 'mujer no lleva prohibiciones');

/* Colombia por persona: hombre/mujer/niño, joven vs adulto, igual en todas las regiones */
const COL = ['col_hombre_joven', 'col_hombre_adulto', 'col_mujer_joven', 'col_mujer_adulta', 'infantil_col', 'unisex_nacional'];
['todas', 'costa_caribe', 'andina', 'pacifica', 'llanos', 'amazonia', 'barranquilla', 'paisa', 'rolo'].forEach(r => assert.strictEqual(JSON.stringify(vm.runInContext('getAudiencesForMarketRegion("colombia","' + r + '")', ctx)), JSON.stringify(COL), 'Colombia/' + r));
assert.ok(P.col_hombre_joven.edad === 'joven' && P.col_hombre_adulto.edad === 'adulto' && P.col_mujer_joven.genero === 'femenino');
assert.notStrictEqual(P.col_hombre_joven.perfil, P.col_hombre_adulto.perfil);
const oc = ex('AUD_COLOMBIA_OCULTAS'); ['coste_joven_m', 'andino_adulta_f', 'pacifico_raiz'].forEach(id => assert.ok(oc[id] && P[id] && P[oc[id]], 'oculta ' + id));
Object.keys(oc).forEach(id => assert.ok(COL.indexOf(oc[id]) !== -1));
assert.ok(!COL.some(id => /coste|andin|costeñ|paisa/i.test(P[id].label)), 'sin regionalismos en las etiquetas');

/* Mercados globales: las mismas 6 personas, en español y en inglés */
const ES6 = ['glob_hombre_joven_es', 'glob_hombre_adulto_es', 'glob_mujer_joven_es', 'glob_mujer_adulta_es', 'glob_ninos_es', 'global_familia_es'];
const EN6 = ['glob_man_young_en', 'glob_man_adult_en', 'glob_woman_young_en', 'glob_woman_adult_en', 'glob_kids_en', 'global_family_en'];
['global_es', 'latam', 'spain'].forEach(m => assert.strictEqual(JSON.stringify(vm.runInContext('getAudiencesForMarketRegion("' + m + '","global")', ctx)), JSON.stringify(ES6), m));
['global_en', 'anglo'].forEach(m => assert.strictEqual(JSON.stringify(vm.runInContext('getAudiencesForMarketRegion("' + m + '","global")', ctx)), JSON.stringify(EN6), m));
assert.strictEqual(JSON.stringify(vm.runInContext('getAudiencesForMarketRegion("custom","global")', ctx)), JSON.stringify(ES6.concat(EN6)));
const gx = ex('AUD_GLOBAL_EXPANDIDAS'); Object.keys(gx).forEach(id => { assert.ok(P[id]); gx[id].forEach(n => assert.ok(P[n], n)); });
assert.ok(P.glob_mujer_joven_es.genero === 'femenino' && P.glob_kids_en.edad === 'infantil' && P.glob_man_adult_en.edad === '35-55');
