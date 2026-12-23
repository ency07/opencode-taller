/* Tablero del historial: estados, ruta de imágenes, minuta, idea→prompt, y que todo viaje bien por la fusión de la nube. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
let n = 0; const ok = (c, m) => { n++; assert.ok(c, m); };
const mem = {}; const ls = { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: k => { delete mem[k]; } };
const ctx = { localStorage: ls, console, Date, JSON, Math, Array, Object, String, Number }; ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js/historial-prompts.js'), 'utf8'), ctx);
const H = ctx.HistorialPrompts;
const e = (o) => Object.assign({ origen: 'taller', marca: 'BERESHITH CO.', producto: 'HOODIE', concepto: 'c', frase: 'f', protag: ['cruz ardiendo'], aprobado: '', campos: {}, radios: {} }, o || {});

ok(H.ESTADOS.map(x => x.nombre).join('|') === 'Idea|Prompt hecho|Imagen generada|Vectorizada|Subida a tienda', 'las 5 columnas pedidas, en orden');
H.registrar(e()); const a = H.lista()[0];
ok(H.estadoDe(a) === 'prompt' && a.minuta.length === 1, 'una ficha nueva nace en «Prompt hecho» con su primera anotación');
H.cambiarEstado(a.id, 'imagen', 'Leonardo, 4 variantes');
let x = H.lista()[0];
ok(H.estadoDe(x) === 'imagen' && x.minuta.length === 2 && x.minuta[1].x === 'Leonardo, 4 variantes', 'cambiar de estado deja anotación con nota');
ok(H.cambiarEstado(a.id, 'inventado') === null && H.estadoDe(H.lista()[0]) === 'imagen', 'un estado inválido se rechaza');
H.fijarRuta(a.id, '  E:\\POD\\cruz\\  '); ok(H.lista()[0].ruta === 'E:\\POD\\cruz\\', 'la ruta se guarda sin espacios sobrantes');
for (let i = 0; i < 30; i++) H.cambiarEstado(a.id, i % 2 ? 'vector' : 'tienda', 'n' + i);
ok(H.lista()[0].minuta.length === 12, 'la minuta se limita a 12 anotaciones');
/* volver a generar la misma ficha no le quita el estado ni la ruta */
H.registrar(e()); x = H.lista()[0];
ok(x.n === 2 && H.estadoDe(x) !== 'prompt' && x.ruta, 'regenerar conserva estado y ruta');
/* idea suelta → al tener prompt sube de columna sin duplicarse */
const idea = H.nuevaIdea('  un faro en tormenta  ');
ok(H.estadoDe(idea) === 'idea' && idea.concepto === 'un faro en tormenta', 'idea anotada entra a la columna Idea');
ok(H.nuevaIdea('   ') === null, 'una idea vacía no se guarda');
const antes = H.lista().length;
H.registrar(e({ concepto: 'faro', protag: ['faro en tormenta'], frase: 'LUZ', ideaId: idea.id }));
ok(H.lista().length === antes, 'la idea con prompt no se duplica');
const subio = H.lista().filter(i => i.id === idea.id)[0];
ok(H.estadoDe(subio) === 'prompt' && subio.protag[0] === 'faro en tormenta' && subio.minuta.length === 2, 'la idea pasa a «Prompt hecho» con sus datos');
/* duplicar parte de cero */
const d = H.duplicar(a.id); ok(H.estadoDe(d) === 'prompt' && !d.ruta && !d.minuta, 'la copia no hereda estado, ruta ni minuta');
/* borrar deja tumba liviana */
H.borrar(d.id); const tumba = JSON.parse(ls.getItem(H.KEY)).items.filter(i => i.id === d.id)[0];
ok(tumba.bor && !tumba.minuta && !tumba.ruta, 'la tumba no guarda estado ni minuta');

/* nube: un cambio de estado hecho en otro dispositivo (más reciente) gana al fusionar */
const store = Object.create(null);
const lsm = { setItem: (k, v) => { store[k] = String(v); }, getItem: k => (k in store ? store[k] : null), removeItem: k => { delete store[k]; } };
const doc = { readyState: 'loading', addEventListener() {}, getElementById() { return null; }, createElement() { return {}; } };
const c2 = { console, localStorage: lsm, document: doc, confirm: () => true, alert() {}, prompt: () => null }; c2.window = c2; vm.createContext(c2);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js/memoria-local.js'), 'utf8'), c2);
const K = 'POD2|historial|prompts', pack = (it) => JSON.stringify({ v: 1, items: it });
const base = { id: 'a', n: 1, origen: 'taller', concepto: 'c', protag: ['p'], campos: {} };
const m = c2.mergeMemoryObjects({ [K]: pack([Object.assign({}, base, { t: '2026-12-20T10:00:00Z', estado: 'prompt' })]) },
  { [K]: pack([Object.assign({}, base, { t: '2026-12-22T10:00:00Z', estado: 'tienda', ruta: 'https://x.com/p', minuta: [{ t: '2026-12-22T10:00:00Z', e: 'tienda', x: '' }] })]) });
const r = JSON.parse(m[K]).items[0]; ok(r.estado === 'tienda' && r.ruta === 'https://x.com/p' && r.minuta.length === 1, 'el estado, la ruta y la minuta viajan por la fusión');
console.log('historial-tablero OK (' + n + ' comprobaciones)');
