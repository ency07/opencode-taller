'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..');
const rd = f => fs.readFileSync(path.join(root, f), 'utf8');

const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(rd('js/data-productos.js'), ctx);
const G = ctx.DISPLATE_GENEROS;
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };

ok(Array.isArray(G) && G.length === 12, '12 géneros');
const ids = G.map(g => g.id);
ok(new Set(ids).size === 12, 'ids únicos');
['cristiano_epico', 'anime_gotico', 'samurai_yokai', 'fantasia_oscura', 'humor_surreal', 'motivacional'].forEach(i => ok(ids.includes(i), 'existe ' + i));
G.forEach(g => ['label', 'comp', 'pal', 'det', 'tipo'].forEach(k => ok(g[k] && String(g[k]).length > (k === 'label' ? 3 : 10), g.id + ' tiene ' + k)));
G.forEach(g => ok(g.afin === 'gospel' || g.afin === 'universal', g.id + ' afinidad válida'));
ok(G.filter(g => g.afin === 'gospel').length === 1, 'solo el épico cristiano es de afinidad gospel');
ok(!G.some(g => /Junior|Disney|Marvel|Pokemon|Naruto/i.test(JSON.stringify(g))), 'sin marcas en las recetas');

// Auto Gospel: A/B/C distintos y empieza por el épico cristiano
const gos = [0, 1, 2].map(i => ctx.getDisplateGenero({ market: 'gospel_es', index: i }).id);
ok(gos[0] === 'cristiano_epico' && new Set(gos).size === 3, 'Gospel rota 3 géneros distintos: ' + gos);
// Auto no Gospel: 3 distintos, ninguno cristiano, estable con la misma semilla
const a = [0, 1, 2].map(i => ctx.getDisplateGenero({ market: 'global_en', index: i, seed: 'lobo|serie' }).id);
const b = [0, 1, 2].map(i => ctx.getDisplateGenero({ market: 'global_en', index: i, seed: 'lobo|serie' }).id);
ok(new Set(a).size === 3 && !a.includes('cristiano_epico') && a.join() === b.join(), 'no Gospel: 3 distintos y estable: ' + a);
// Manual manda
ok(ctx.getDisplateGenero({ manual: 'musica', market: 'gospel_es', index: 2 }).id === 'musica', 'manual manda');
ok(ctx.getDisplateGenero({ manual: 'no_existe', market: 'gospel_es', index: 0 }).id === 'cristiano_epico', 'manual inválido cae a Auto');
// Línea del prompt
const linea = ctx.getDisplateGeneroLinea(G[0]);
ok(/GÉNERO DE LÁMINA/.test(linea) && /sin marco ni borde dibujado/.test(linea), 'línea del género con regla de marco');

// Regla de lámina: ya no prohíbe paisaje y pide sin marco
ok(/Sin marco ni borde dibujado/.test(ctx.PRODUCT_RULES.DISPLATE), 'PRODUCT_RULES Displate: sin marco');
ok(!/NUNCA con sol/.test(ctx.PRODUCT_RULES.DISPLATE), 'Displate permite paisaje');

// Cableado: motor, página, shell, constructor
const motor = rd('js/motor-nucleo.js');
ok(/getDisplateGenero\(\{ manual: MOTOR_STATE\.displateGenre/.test(motor), 'el motor inserta el género por ficha');
ok(/MOTOR_STATE\.displateGenre = v\('displateGenre'/.test(motor), 'el motor lee el selector');
ok(/id="displateGenre"/.test(rd('index.html')), 'selector en index.html');
ok(/'displateGenre'/.test(rd('js/taller-shell.js')), 'selector dentro del acordeón de producto');
const cons = rd('constructor-prompt.html');
ok(/<option value="Displate">Displate<\/option>/.test(cons), 'Constructor ofrece Displate');
ok(/'teepublic', 'displate'\]/.test(cons), 'Constructor pasa displate al Taller');
ok(/GÉNEROS DE LÁMINA DISPLATE/.test(cons), 'Constructor lista los géneros para Displate');
// Constructor: ya no manda metáforas obligatorias
ok(!/Prohibido traducir palabras a objetos/.test(cons) && !/prohibido traducir palabras a objetos literales/.test(cons), 'Constructor sin «prohibido objetos literales»');
ok(/Ancla reconocible/.test(cons), 'Constructor pide ancla reconocible');
ok(!/NO usar objetos literales: cruz/.test(cons), 'Constructor ya no prohíbe objetos concretos');

console.log('OK ' + n + ' comprobaciones');
