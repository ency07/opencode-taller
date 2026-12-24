/* Ajustes de la auditoría GPT (rama gpt/ajustes-auditoria): D1, D3, D4, D6. Comprobación estática del código. */
const fs = require('fs'); const assert = require('assert');
const m = fs.readFileSync(__dirname + '/../js/motor-nucleo.js', 'utf8');
const d = fs.readFileSync(__dirname + '/../js/direccion-arte.js', 'utf8');
assert.ok(/function _fondoArteDirectiva/.test(m) && /DISPLATE/.test(m.split('function _fondoArteDirectiva')[1].slice(0, 200)), 'D1: fondo según producto');
assert.ok(/LÍMITE DE TINTAS/.test(m) && /function _limiteTintasPaleta/.test(m), 'D6: límite de tintas en la paleta');
assert.ok(/traducida a tintas planas/.test(d), 'D4: pintor + vectorizable');
assert.ok(/sin trama cruzada/.test(d), 'D3: ilustrador de libro bajo SOFT');
assert.ok(/lineaFicha\(MOTOR_STATE, i, \{ treatment: _treatmentKey\(v\.tratamiento\), mano: _manos\[i\],? [^}]*\}\)/.test(m), 'D3: el tratamiento llega a la mano');
console.log('PASS ajustes-gpt-contradicciones');
