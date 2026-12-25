const fs = require('fs'); const assert = require('assert');
const m = fs.readFileSync(__dirname + '/../js/motor-nucleo.js', 'utf8');
const idx = fs.readFileSync(__dirname + '/../index.html', 'utf8');
const br = fs.readFileSync(__dirname + '/../js/puente-taller.js', 'utf8');
assert.ok(/function _directivaTextosIA/.test(m) && /TEXTOS QUE PROPONE LA IA/.test(m), 'bloque de textos que propone la IA');
assert.ok(/Sin citas ni versículos transcritos/.test(m), 'Gospel: sin versículos transcritos');
assert.ok(/id="microtextos"/.test(idx), 'campo de microtextos en el Taller');
/* 24-12-2026: el apoyo pasó a ser opcional a petición suya (las cintas de relleno no le gustaron). */
assert.ok(/"microtextos"/.test(br) && /"apoyo": frase secundaria de 3 a 5 palabras, OPCIONAL/.test(br), 'el Generador explica apoyo (opcional) y microtextos');
assert.ok(!/SIN COPY AUTORIZADO/.test(m), 'ya no se bloquea el copy cuando falta: la IA lo propone');
console.log('PASS textos-propone-ia');
