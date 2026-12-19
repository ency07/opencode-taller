/* CONTROLES POR AUDIENCIA: hombre / mujer / infantil cambian CÓMO se dibuja
   (forma, color, ornamento, tipografía, apoyo) sin cambiar concepto ni mensaje;
   infantil refuerza el contraste HEAVY/SOFT; regla de tintas y texto exacto.
   Ejecutar: node tests/audiencia-controles.test.js */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
let checks = 0;
const failures = [];
function ok(cond, msg) { checks++; if (!cond) failures.push(msg); }

global.window = global;
global.document = {
  getElementById: function () { return null; },
  querySelectorAll: function () { return []; },
  createElement: function () { return { className: '', innerHTML: '', appendChild: function () {}, addEventListener: function () {} }; }
};
const JS = path.join(ROOT, 'js');
['data-mercados.js', 'data-audiencias.js', 'data-bancos.js', 'data-estilos.js',
 'dominios.js', 'data-productos.js', 'memoria-local.js', 'motor-nucleo.js'
].forEach(function (f) {
  vm.runInThisContext(fs.readFileSync(path.join(JS, f), 'utf8'), { filename: f });
});

/* --- 1) Datos: resolución por género/edad --- */
const h = getAudienceVisualDials('gospel_hombre');
const m = getAudienceVisualDials('gospel_mujer');
const i = getAudienceVisualDials('gospel_infantil');
ok(h && m && i, 'hombre, mujer e infantil tienen controles');
['forma', 'color', 'ornamento', 'tipografia', 'secundarios'].forEach(function (k) {
  ok(h[k] && m[k] && i[k], 'los 3 perfiles definen «' + k + '»');
  ok(h[k] !== m[k], 'hombre y mujer difieren en «' + k + '»');
});
ok(/ángul|filo/i.test(h.forma) && /curv|fluid/i.test(m.forma), 'hombre angulosa y mujer curva');
ok(/nunca rosa/i.test(m.color), 'mujer: la paleta prohíbe el rosa por defecto');
ok(i.porTratamiento && i.porTratamiento.HEAVY && i.porTratamiento.SOFT && i.porTratamiento.MODERN, 'infantil define contraste por tratamiento');
ok(i.porTratamiento.HEAVY !== i.porTratamiento.SOFT, 'infantil: HEAVY y SOFT se contrastan de verdad');
ok(getAudienceVisualDials('gospel_familia') && getAudienceVisualDials('gospel_pareja') && getAudienceVisualDials('gospel_comunidad'), 'familia, pareja y comunidad tienen controles propios');
ok(getAudienceVisualDials('gospel_familia') !== getAudienceVisualDials('gospel_pareja') && getAudienceVisualDials('gospel_pareja') !== getAudienceVisualDials('gospel_comunidad'), 'familia, pareja y comunidad no comparten controles');
ok(getAudienceVisualDials('global_young_en') === getAudienceVisualDials('global_joven_es') && getAudienceVisualDials('global_adult_en') === getAudienceVisualDials('global_adulto_es'), 'joven y adulto salen igual en inglés y en español');
ok(getAudienceVisualDials('global_young_en') !== getAudienceVisualDials('global_adult_en'), 'joven y adulto se diferencian');
ok(getAudienceVisualDials('gospel_joven_adulto') && getAudienceVisualDials('gospel_joven_adulto') !== getAudienceVisualDials('gospel_adulto_fe'), 'joven-adulto tiene su propio equilibrio');
ok(getAudienceVisualDials('pacifico_raiz') === null && getAudienceVisualDials('unisex_nacional') === null, 'raíces territoriales y público amplio dependen del territorio, no de un control de audiencia');
ok(getAudienceVisualDials('coste_joven_f') === m && getAudienceVisualDials('coste_adulto_m') === h, 'vale para otros mercados por género');
ok(getAudienceVisualDials('no_existe') === null, 'audiencia desconocida no rompe');
ok(!/no imponer/i.test(AUD_PROFILES.gospel_hombre.directiva + AUD_PROFILES.gospel_mujer.directiva), 'las directivas gospel ya no piden neutralidad total');

/* --- 2) Prompt real --- */
function promptPara(aud) {
  MOTOR_STATE.market = 'gospel_es'; MOTOR_STATE.region = 'global'; MOTOR_STATE.product = 'CAMISETA SOFT';
  MOTOR_STATE.subniche = 'gospel_es'; MOTOR_STATE.audienceSet = aud; MOTOR_STATE.audienceMulti = 'no';
  MOTOR_STATE.groupMode = 'distintos'; MOTOR_STATE.designMode = 'contacto'; MOTOR_STATE.support = '';
  MOTOR_STATE.explorationBrief = null; MOTOR_STATE.stampSide = 'auto'; MOTOR_STATE.workflowMode = 'new';
  MOTOR_STATE.concept = 'cordero con pastor'; MOTOR_STATE.message = 'Nada me faltará'; MOTOR_STATE._rerollNonce = 0;
  return formatPrompt({ set: buildCandidate(resolveAudiences(), null) });
}
const pH = promptPara('gospel_hombre_adulto');
const pM = promptPara('gospel_mujer_adulta');
const pI = promptPara('gospel_infantil');
const pF = promptPara('gospel_familia');
function lineas(p) { return p.split('\n').filter(function (l) { return l.indexOf('CONTROLES POR AUDIENCIA (') === 0; }); }
ok(lineas(pH).length === 3 && lineas(pM).length === 3 && lineas(pI).length === 3, 'cada ficha A/B/C lleva su línea de controles');
ok(lineas(pF).length === 3 && lineas(pF)[0] !== lineas(pH)[0], 'familia recibe sus propios controles');
ok(lineas(pH)[0] !== lineas(pM)[0], 'el prompt de hombre y el de mujer son distintos en los controles');
ok(/angul/.test(lineas(pH)[0]) && /curv/.test(lineas(pM)[0]) && /redondead/.test(lineas(pI)[0]), 'cada audiencia lleva su forma');
ok(/CONTRASTE HEAVY INFANTIL/.test(pI) && /CONTRASTE SOFT INFANTIL/.test(pI) && /CONTRASTE MODERN INFANTIL/.test(pI), 'infantil refuerza el contraste por tratamiento');
ok(!/CONTRASTE (HEAVY|SOFT|MODERN) INFANTIL/.test(pH + pM), 'el contraste infantil no se filtra a adultos');
ok(/TEXTO EXACTO/.test(pH) && /NADAME/.test(pH), 'regla de texto exacto y espacio entre palabras');
ok(/REGLA DE TINTAS/.test(pH + pM + pI) && /ningún gris/.test(pH + pM + pI), 'regla de tintas declaradas sin grises extra');
ok(!/hombre.{0,40}negro agresivo/i.test(pH) && !/rosa por defecto.{0,5}sí/i.test(pM), 'sin clichés de color en el texto');

/* --- Resultado --- */
if (failures.length) {
  console.error('FALLAN ' + failures.length + ' de ' + checks + ':');
  failures.forEach(function (f) { console.error(' - ' + f); });
  process.exit(1);
}
console.log('OK ' + checks + ' comprobaciones');

// Displate: lámina de pared, sin regla de tintas planas ni prohibición de paisaje
(function(){
  const assert=require('assert');const fs=require('fs');
  const prod=fs.readFileSync(require('path').join(__dirname,'..','js','data-productos.js'),'utf8');
  const nuc=fs.readFileSync(require('path').join(__dirname,'..','js','motor-nucleo.js'),'utf8');
  assert.ok(!/NUNCA con sol, nubes, cielo, rayos ni paisaje/.test(prod),'Displate ya no prohíbe paisaje/cielo');
  assert.ok(/MOTOR_STATE\.product !== 'DISPLATE'[^\n]*acuarela/.test(nuc),'REGLA DE TINTAS no aplica a DISPLATE');
  console.log('OK Displate: sin prohibición de paisaje ni regla de tintas');
})();
