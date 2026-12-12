/* [claude/correcciones-auditoria] La librería de Supabase se sirve desde el
   propio proyecto, no desde un CDN sin verificación.
   Ejecutar: node tests/supabase-vendor.test.js */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const sync = fs.readFileSync(path.join(root, 'js', 'sync-supabase.js'), 'utf8');
const m = sync.match(/s\.src = '([^']+)'/);

assert.ok(m, 'loadLib define la ruta de la librería');
assert.ok(!/^https?:\/\//.test(m[1]), 'la librería no se descarga de un dominio externo: ' + m[1]);
assert.ok(fs.existsSync(path.join(root, m[1])), 'el archivo local existe: ' + m[1]);

const lib = fs.readFileSync(path.join(root, m[1]), 'utf8');
assert.ok(/^var supabase=/.test(lib), 'es el build UMD que expone window.supabase');
assert.ok(fs.existsSync(path.join(root, 'js', 'vendor', 'supabase-js-LICENSE.txt')), 'licencia incluida');

console.log('PASS supabase-vendor: librería local en ' + m[1]);
