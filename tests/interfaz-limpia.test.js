/* 24-12-2026 · Interfaz limpia: a la vista solo lo que decide el diseño. Nada se borra: lo demás va a «más opciones» o a su panel. */
'use strict';
const fs = require('node:fs'); const path = require('node:path');
const s = fs.readFileSync(path.join(__dirname, '..', 'js/interfaz-pasos.js'), 'utf8'), h = fs.readFileSync(path.join(__dirname, '..', 'taller-pasos.html'), 'utf8');
let checks = 0; const f = []; const ok = (c, m) => { checks++; if (!c) f.push(m); };
const L = (0, eval)('(' + s.slice(s.indexOf('{', s.indexOf('var LUGAR =')), s.indexOf('};', s.indexOf('var LUGAR =')) + 1) + ')');
const vis = [].concat(L.ppAutoCampos, L.ppTienda, L.ppIdea, L.ppTextos);
ok(JSON.stringify(vis) === JSON.stringify(['market', 'region', 'stampSize', 'concept', 'message']), 'a la vista: ' + vis);
const todos = [].concat(...Object.values(L));
['brand', 'product', 'market', 'language', 'region', 'subniche', 'audienceSet', 'audienceMulti', 'dominio', 'marketplace', 'stampSize', 'printMethod', 'stampSide', 'capApplication', 'displateGenre', 'concept', 'message', 'support', 'microtextos', 'serie', 'coleccion', 'aestheticPreference', 'creativeTerritory', 'visualIdentity', 'decisionMode', 'workflowMode', 'direccionArteAvanzada'].forEach(id => ok(todos.filter(x => x === id).length === 1 && h.includes('id="' + id + '"'), 'se perdió o se repite ' + id));
ok(/sinMarca \? 'ppAutoCampos' : 'ppMas2'/.test(s), 'con marca elegida el mercado sigue a la vista');
ok(/tiendaSegunProducto\(o\.value\)/.test(s), 'Displate no fija su tienda al elegir el producto');
console.log(f.length ? 'FAIL interfaz-limpia\n - ' + f.join('\n - ') : 'PASS interfaz-limpia (' + checks + ')'); process.exit(f.length ? 1 : 0);
