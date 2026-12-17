/* Constructor: el mercado elegido, su subnicho y la anti-repetición deben llegar al prompt en TODOS los formatos. */
const assert = require('assert');
const c = require('fs').readFileSync(__dirname + '/../constructor-prompt.html', 'utf8');
assert.ok(/function bloqueMercadoReal\(d\)/.test(c), 'bloque de mercado real');
['getCulturalDirective', 'getLanguageDirective', 'getLegalDirective', 'getRegionsForMarket'].forEach(f => assert.ok(new RegExp(f + '\\(').test(c.split('function bloqueMercadoReal')[1].slice(0, 3000)), 'usa ' + f));
assert.ok(/SUBNICHO OBLIGATORIO/.test(c) && /SUBNICHO FIJADO POR LA PERSONA/.test(c) && /Subnicho: no aplica/.test(c), 'subnicho obligatorio / fijado / no aplica');
assert.ok(/ANTI-REPETICIÓN \(obligatorio/.test(c) && /Baja y sube/.test(c), 'regla anti-repetición detallada');
const usos = (c.match(/\$\{bloqueMercadoReal\(d\)\}/g) || []).length;
assert.ok(usos >= 2, 'el bloque entra en descubrir y en ideas/series/exploración (' + usos + ')');
assert.ok(/etiquetaMercado\(/.test(c), 'la etiqueta del mercado refleja el mercado del Taller');
assert.ok(/<select id="subniche">/.test(c.split('1b. Mercado del Taller')[1].slice(0, 1500)), 'subnicho visible junto al mercado');
console.log('PASS constructor-mercado');
assert.ok(/function metodoTipoSerie\(/.test(c) && /id="tipoSerie"/.test(c) && /NO es tipografía simple/.test(c) && /SEPARABLE/.test(c) && /MINIMALISMO CON INTENCIÓN/.test(c), 'tipo de serie tipográfica/minimalista por capas');
assert.ok(/tipoSerie: \(\$\('tipoSerie'\)/.test(c), 'el tipo de serie llega al generador');
console.log('PASS constructor-tipo-serie');
assert.ok(/ESTRATOS de apoyo/.test(c) && !/2 a 4 CAPAS de apoyo/.test(c), 'estratos en vez de capas (no choca con el ajuste capas)');
assert.ok(/COMPATIBILIDAD CON EL TALLER/.test(c) && /TEXTO_DOMINANTE/.test(c.split('COMPATIBILIDAD CON EL TALLER')[1].slice(0, 400)) && /SOLO tipográficos/.test(c) && /OBJETO_DOMINANTE o SOLO_OBJETO/.test(c), 'jerarquías válidas y SOLO_TEXTO tipográfico');
assert.ok(/TRES INTERVENCIONES distintas sobre la MISMA palabra/.test(c), 'motivos A/B/C = intervenciones sobre la palabra');
console.log('PASS constructor-tipo-serie-compat');
