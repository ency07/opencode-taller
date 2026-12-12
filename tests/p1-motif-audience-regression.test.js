/* Regresión P1: exclusión de motivos repetidos y audiencia Auto amplia.
   Ejecutar: node tests/p1-motif-audience-regression.test.js
   Valida el contrato de código/prompt; no certifica imágenes de proveedores. */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const motor = fs.readFileSync(path.join(__dirname, '..', 'js/motor-nucleo.js'), 'utf8');
new Function(motor); // sintaxis completa

function extract(startMarker, endMarker) {
  const start = motor.indexOf(startMarker);
  const end = motor.indexOf(endMarker, start);
  assert.ok(start >= 0 && end > start, 'bloque encontrado: ' + startMarker);
  return motor.slice(start, end);
}

const audienceSource = extract('function _preferredBroadAudience(pool)', 'function resolveAudiences()');
const audienceContext = {
  _AUD_PROFILES: {
    kids: { genero: 'infantil', edad: 'infantil' },
    broad: { genero: 'unisex', edad: 'todas' }
  }
};
vm.runInNewContext(audienceSource, audienceContext);
assert.equal(audienceContext._preferredBroadAudience(['kids', 'broad']), 'broad');
assert.equal(audienceContext._preferredBroadAudience(['gospel_infantil', 'gospel_comunidad']), 'gospel_comunidad');
assert.equal(audienceContext._preferredBroadAudience(['kids']), 'kids');

const motifSource = extract('function _motifExpressionDirective(key, concept)', 'function _pickFresh(biasPool, fullPool, used)');
const motifContext = {};
vm.runInNewContext(motifSource, motifContext);

/* El modo patrón depende del producto, no del valor residual del selector. */
const patternGateSource = extract('function _isPatternModeActive()', 'function _isLockedContactSet()');
const patternGateContext = { MOTOR_STATE: { workflowMode: 'new', designMode: 'patron', product: 'CAMISETA SOFT' } };
vm.runInNewContext(patternGateSource, patternGateContext);
assert.equal(patternGateContext._isPatternModeActive(), false, 'CAMISETA SOFT no activa modo patrón aunque el selector conserve patron');
patternGateContext.MOTOR_STATE.product = 'MOCHILA';
assert.equal(patternGateContext._isPatternModeActive(), true, 'MOCHILA sí admite modo patrón');
patternGateContext.MOTOR_STATE.workflowMode = 'variation';
assert.equal(patternGateContext._isPatternModeActive(), false, 'variación desde imagen no activa modo patrón');
const concept = 'Walk by Faith';
const routes = ['A', 'B', 'C'].map(key => motifContext._motifExpressionDirective(key, concept));
assert.equal(new Set(routes).size, 3, 'cada ficha debe recibir una representación propia');
assert.match(routes[0], /progresión escalonada/);
assert.match(routes[1], /trazo continuo, abierto y calibrado/);
assert.match(routes[2], /módulos pixelados rectangulares/);
assert.ok(routes[0].includes('No dibujar huellas, zapatos, escaleras físicas ni un camino paisajístico.'));
assert.ok(routes[1].includes('No convertirlo en carretera, sendero, río ni paisaje.'));
assert.ok(routes[2].includes('Sin icono figurativo independiente.'));
assert.match(motifContext._motifExpressionDirective('A', 'Grace is Enough'), /masa tipográfica o geométrica compacta/);
assert.match(motifContext._motifExpressionDirective('B', 'Grace is Enough'), /gesto gráfico abstracto/);
assert.match(motifContext._motifExpressionDirective('C', 'Grace is Enough'), /estructura geométrica modular y contraformas/);

assert.match(motor, /sharedAudience = _preferredBroadAudience\(pool\)/);
assert.match(motor, /v\.motivoVisual = \(!isVar && !_isPatternModeActive\(\)\)/);
assert.match(motor, /v\.rutaVisual = \(!isVar && !_isPatternModeActive\(\)\)/);
assert.match(motor, /if \(_isPatternModeActive\(\)\)/);
assert.match(motor, /MOTIVO \/ REPRESENTACIÓN EXCLUSIVA/);
assert.match(motor, /no construyas una escena ni añadas objetos físicos por asociación libre/);
/* [claude/correcciones-auditoria] La lista ahora se arma con
   _restriccionSemanticaLista(motivoUsuario): sin motivo debe ser idéntica a la
   original, y con motivo no debe prohibir lo que el usuario nombró. */
assert.match(motor, /'RESTRICCIÓN SEMÁNTICA: no añadir ' \+ _restriccionSemanticaLista\(motivoU\)/);
const restrSource = extract('const _RESTRICCION_SEMANTICA_ITEMS', 'function _motivoVisualDirectoriva(k)');
const restrCtx = {};
vm.runInNewContext(restrSource + '\nthis.f = _restriccionSemanticaLista;', restrCtx);
assert.equal(restrCtx.f(''), 'paisajes, montañas, soles, horizontes, mares, olas, árboles, cruces, personas, calzado, huellas');
assert.ok(!/cruces/.test(restrCtx.f('Cruz lineal')), 'motivo «Cruz lineal» no debe prohibir cruces');
assert.ok(!/árboles/.test(restrCtx.f('Árbol de la vida')), 'motivo «Árbol de la vida» no debe prohibir árboles');
assert.ok(/cruces/.test(restrCtx.f('León de Judá')), 'un motivo sin cruz mantiene la prohibición de cruces');

console.log('PASS p1-motif-audience-regression: motif separation, contact-sheet semantic lock and broad Auto audience');
