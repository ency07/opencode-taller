/* Mercados ordenados por idioma, regiones en Global, alias sin perder datos.
   Ejecutar: node tests/mercados-orden-alias.test.js */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ROOT = path.join(__dirname, '..');
let checks = 0;
const failures = [];
function ok(cond, msg) { checks++; if (!cond) failures.push(msg); }

global.window = global;
global.document = { getElementById: function () { return null; }, querySelectorAll: function () { return []; },
  createElement: function () { return { className: '', innerHTML: '', appendChild: function () {}, addEventListener: function () {} }; } };
['data-mercados.js', 'data-audiencias.js', 'data-bancos.js', 'banco-global.js', 'data-estilos.js',
 'dominios.js', 'data-productos.js', 'memoria-local.js', 'motor-nucleo.js'
].forEach(function (f) { vm.runInThisContext(fs.readFileSync(path.join(ROOT, 'js', f), 'utf8'), { filename: f }); });

/* 1) Orden por idioma: ES, EN, bilingüe, Gospel, libre */
const ord = POD_MARKET_ORDER;
ok(ord[0] === 'colombia', 'Colombia sigue primero');
const lang = function (id) { return POD_MARKETS[id].language; };
const idxLastEs = Math.max.apply(null, ['colombia', 'global_es', 'latam', 'spain'].map(function (m) { return ord.indexOf(m); }));
const idxFirstEn = Math.min.apply(null, ['global_en', 'anglo'].map(function (m) { return ord.indexOf(m); }));
ok(idxLastEs < idxFirstEn, 'todos los mercados en español van antes que los de inglés');
ok(ord.indexOf('anglo') > ord.indexOf('global_en') && ord.indexOf('latam') > ord.indexOf('global_es') && ord.indexOf('spain') > ord.indexOf('global_es'), 'las variantes van después de su mercado base');
ok(ord.indexOf('custom') === ord.length - 1, 'Personalizado va al final');
ok(new Set(ord).size === 10 && ord.every(function (m) { return !!POD_MARKETS[m]; }), 'los 10 mercados siguen existiendo, ninguno se perdió');

/* 2) Campos muertos fuera; lo usado se conserva */
Object.keys(POD_MARKETS).forEach(function (m) {
  ok(!('bankPacks' in POD_MARKETS[m]) && !('audiencePack' in POD_MARKETS[m]), m + ': sin campos muertos');
  ok(POD_MARKETS[m].culture && POD_MARKETS[m].language && POD_MARKETS[m].label, m + ': conserva idioma, cultura y etiqueta');
});

/* 3) Alias de mercado */
ok(POD_MARKET_ALIASES.anglo.usarEn === 'global_en' && POD_MARKET_ALIASES.latam.usarEn === 'global_es' && POD_MARKET_ALIASES.spain.usarEn === 'global_es', 'alias de mercados declarados');

/* 4) Regiones en Global: mismas audiencias y mismo banco */
const idsReg = function (m) { return POD_MARKET_REGIONS[m].map(function (r) { return r.id; }); };
['us', 'uk', 'ca', 'au'].forEach(function (r) { ok(idsReg('global_en').indexOf(r) !== -1, 'Global English tiene región ' + r); });
['es', 'mexico', 'caribe', 'cono_sur'].forEach(function (r) { ok(idsReg('global_es').indexOf(r) !== -1, 'Global Español tiene región ' + r); });
idsReg('global_en').forEach(function (r) {
  ok(JSON.stringify(getAudiencesForMarketRegion('global_en', r)) === JSON.stringify(getAudiencesForMarketRegion('anglo', 'global')), 'global_en/' + r + ' ofrece las mismas audiencias que Anglo');
});
idsReg('global_es').forEach(function (r) {
  ok(JSON.stringify(getAudiencesForMarketRegion('global_es', r)) === JSON.stringify(getAudiencesForMarketRegion('latam', 'latam')), 'global_es/' + r + ' ofrece las mismas audiencias que LATAM');
});
const sub = Object.keys(POD_SUBNICHES).filter(function (i) { return !POD_SUBNICHES[i].bank || !POD_SUBNICHES[i].bank.nacional; }).slice(0, 8);
sub.forEach(function (id) {
  const g = JSON.stringify(getBankForSubniche(id, 'global', 'global_en').sort());
  ok(g === JSON.stringify(getBankForSubniche(id, 'us', 'global_en').sort()), id + ': banco de Global English/US igual al global');
  ok(g === JSON.stringify(getBankForSubniche(id, 'us', 'anglo').sort()), id + ': nada se pierde respecto a Anglo/US');
  const ge = JSON.stringify(getBankForSubniche(id, 'global_es', 'global_es').sort());
  ok(ge === JSON.stringify(getBankForSubniche(id, 'mexico', 'global_es').sort()), id + ': banco de Global Español/México igual al global');
  ok(ge === JSON.stringify(getBankForSubniche(id, 'mexico', 'latam').sort()), id + ': nada se pierde respecto a LATAM/México');
});

/* 5) Audiencias legacy: se leen como su canónica y el perfil viejo sigue existiendo */
ok(normalizeAudienceId('gospel_joven_fe') === 'gospel_joven_adulto' && normalizeAudienceId('gospel_family_faith') === 'gospel_familia', 'las legacy se leen como su canónica');
ok(normalizeAudienceId('gospel_hombre') === 'gospel_hombre' && normalizeAudienceId('Auto') === 'Auto' && normalizeAudienceId(undefined) === undefined, 'los ids normales no cambian');
Object.keys(AUD_LEGACY_ALIASES).forEach(function (k) {
  ok(!!AUD_PROFILES[k] && !!AUD_PROFILES[AUD_LEGACY_ALIASES[k]], k + ': el perfil viejo y su destino existen');
});
MOTOR_STATE.market = 'gospel_es'; MOTOR_STATE.region = 'universal_es'; MOTOR_STATE.subniche = 'gospel_es';
MOTOR_STATE.audienceMulti = 'no'; MOTOR_STATE.audienceSet = 'gospel_adulto_fe';
const r = resolveAudiences();
ok(r.A === 'gospel_joven_adulto' && r.B === 'gospel_joven_adulto' && r.C === 'gospel_joven_adulto', 'una audiencia legacy guardada se resuelve a la canónica en vez de perderse');

/* 6) La interfaz no perdió ninguna opción */
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
ord.forEach(function (m) { ok(html.indexOf('<option value="' + m + '"') !== -1, 'index.html conserva la opción ' + m); });

if (failures.length) { console.error('FALLAN ' + failures.length + ' de ' + checks); failures.forEach(function (f) { console.error(' - ' + f); }); process.exit(1); }
console.log('OK ' + checks + ' comprobaciones');
