/* Una sola regla de longitud para todo el texto impreso: 3 a 5 palabras (mensaje, apoyo, microtextos).
   Si alguien reintroduce un límite viejo en cualquier módulo, esta prueba falla. */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const archivos = ['constructor-prompt.html', 'constructor-prompt-ia.html', 'index.html', 'js/motor-nucleo.js', 'js/puente-taller.js', 'js/copy-ia.js', 'js/direccion-arte.js', 'js/modo-final.js', 'js/modo-pack.js', 'js/taller-shell.js'];
const viejos = [/2 a 6 palabras/, /2 a 8 palabras/, /3 a 8 palabras/, /3 a 6 palabras/, /2 a 5 palabras/, /5–9 palabras/, /5 y 9 palabras/, /5 a 9 palabras/, /4 a 7 palabras/];
archivos.forEach(f => {
  const p = path.join(root, f); if (!fs.existsSync(p)) return;
  const t = fs.readFileSync(p, 'utf8');
  viejos.forEach(re => assert.ok(!re.test(t), f + ' conserva un límite viejo: ' + re));
});
const c = fs.readFileSync(path.join(root, 'constructor-prompt.html'), 'utf8');
assert.ok(/LONGITUD DE LOS TEXTOS/.test(c) && /3 a 5 palabras/.test(c), 'regla única en el Constructor');
const m = fs.readFileSync(path.join(root, 'js/motor-nucleo.js'), 'utf8');
assert.ok(/PROPÓN TÚ UNA SOLA FRASE principal corta \(3 a 5 palabras\)/.test(m) && /frase de apoyo breve \(3 a 5 palabras\)/.test(m), 'motor: frase y apoyo 3 a 5');
const pu = fs.readFileSync(path.join(root, 'js/puente-taller.js'), 'utf8');
assert.ok(/"apoyo": frase secundaria de 3 a 5 palabras/.test(pu) && /remates de 3 a 5 palabras/.test(pu), 'puente: apoyo y microtextos 3 a 5');
console.log('PASS limites-texto');
