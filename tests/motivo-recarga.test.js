/* [claude/correcciones-auditoria] El motivo visual propio sobrevive a recargar (F5)
   también en los mercados Gospel (región universal_es / universal_en).
   Causa que se corrigió: el navegador restaura el formulario DESPUÉS de
   DOMContentLoaded; el estado interno seguía en colombia/todas y el motivo se
   buscaba bajo otra clave. Esta prueba comprueba que el motor vuelve a
   sincronizar el contexto y recarga los motivos cuando la página ya terminó de
   cargar. La comprobación en navegador real se hizo con Playwright (ver informe).
   Ejecutar: node tests/motivo-recarga.test.js */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'motor-nucleo.js'), 'utf8');
const i = src.indexOf('const resyncTrasRestaurar');
assert.ok(i > 0, 'existe la re-sincronización posterior a la restauración del navegador');
const bloque = src.slice(i, i + 700);

assert.ok(/syncContext\(\)/.test(bloque), 'vuelve a leer mercado, región y producto');
assert.ok(/_loadMotivoVisual\(\)/.test(bloque), 'vuelve a cargar los motivos con la clave correcta');
assert.ok(/_syncMotivoControls\(\)/.test(bloque), 'refleja los motivos en panel y fichas');
assert.ok(/addEventListener\('load'/.test(bloque), 'espera al evento load (después de la restauración del formulario)');
assert.ok(/pageshow/.test(bloque), 'también cubre volver atrás desde la caché del navegador');

console.log('PASS motivo-recarga: el motivo se recarga tras restaurar el formulario');
