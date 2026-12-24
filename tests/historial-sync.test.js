/* Fase 2: el historial viaja por la sincronización (pod_project_sync) y se fusiona sin perder ni resucitar fichas. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const store = Object.create(null);
const localStorage = { setItem: (k, v) => { store[k] = String(v); }, getItem: k => (k in store ? store[k] : null), removeItem: k => { delete store[k]; } };
const document = { readyState: 'loading', addEventListener() {}, getElementById() { return null; }, createElement() { return {}; } };
const ctx = { console, localStorage, document, confirm: () => true, alert() {}, prompt: () => null }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js/memoria-local.js'), 'utf8'), ctx, { filename: 'memoria-local.js' });
const K = 'POD2|historial|prompts';
const it = (id, t, extra) => Object.assign({ id, t, n: 1, origen: 'taller', marca: 'BERESHITH CO.', producto: 'HOODIE', concepto: 'c' + id, frase: 'f' + id, protag: ['obj ' + id], campos: {}, radios: {}, nota: '' }, extra || {});
const pack = (items) => JSON.stringify({ v: 1, items });
const ids = (m) => JSON.parse(m[K]).items.filter(i => !i.bor).map(i => i.id).sort().join(',');
let n = 0; const ok = (c, m) => { n++; assert.ok(c, m); };

/* PC y celular crean fichas distintas: quedan las dos */
let m = ctx.mergeMemoryObjects({ [K]: pack([it('a', '2026-12-20T10:00:00Z')]) }, { [K]: pack([it('b', '2026-12-21T10:00:00Z')]) });
ok(ids(m) === 'a,b', 'fichas de dos dispositivos se juntan');
/* la misma ficha editada en los dos: gana la más reciente */
m = ctx.mergeMemoryObjects({ [K]: pack([it('a', '2026-12-22T10:00:00Z', { frase: 'NUEVA' })]) }, { [K]: pack([it('a', '2026-12-21T10:00:00Z', { frase: 'VIEJA' })]) });
ok(JSON.parse(m[K]).items.length === 1 && JSON.parse(m[K]).items[0].frase === 'NUEVA', 'gana la edición más reciente');
m = ctx.mergeMemoryObjects({ [K]: pack([it('a', '2026-12-21T10:00:00Z', { frase: 'VIEJA' })]) }, { [K]: pack([it('a', '2026-12-22T10:00:00Z', { frase: 'NUEVA' })]) });
ok(JSON.parse(m[K]).items[0].frase === 'NUEVA', 'también si la reciente viene de la nube');
/* borrado en un lado: la copia vieja del otro no la resucita (en ambos sentidos) */
const tumba = { id: 'a', t: '2026-12-20T10:00:00Z', bor: '2026-12-22T09:00:00Z' };
m = ctx.mergeMemoryObjects({ [K]: pack([tumba]) }, { [K]: pack([it('a', '2026-12-20T10:00:00Z'), it('b', '2026-12-21T10:00:00Z')]) });
ok(ids(m) === 'b', 'tumba local impide que vuelva la ficha desde la nube');
m = ctx.mergeMemoryObjects({ [K]: pack([it('a', '2026-12-20T10:00:00Z'), it('b', '2026-12-21T10:00:00Z')]) }, { [K]: pack([tumba]) });
ok(ids(m) === 'b', 'tumba de la nube borra la copia local vieja');
/* editar DESPUÉS de borrar en otro dispositivo se respeta */
m = ctx.mergeMemoryObjects({ [K]: pack([it('a', '2026-12-23T10:00:00Z', { frase: 'REVIVIDA' })]) }, { [K]: pack([tumba]) });
ok(ids(m) === 'a', 'una edición posterior al borrado se conserva');
/* tumbas viejas (>30 días) se limpian; límite de 150 */
const vieja = { id: 'z', t: '2025-01-01T00:00:00Z', bor: '2025-01-02T00:00:00Z' };
m = ctx.mergeMemoryObjects({ [K]: pack([vieja, it('a', '2026-12-20T10:00:00Z')]) }, { [K]: pack([]) });
ok(!JSON.parse(m[K]).items.some(i => i.id === 'z'), 'tumbas de más de 30 días se descartan');
const muchas = []; for (let i = 0; i < 200; i++) muchas.push(it('m' + i, new Date(Date.UTC(2026, 11, 1) + i * 60000).toISOString()));
m = ctx.mergeMemoryObjects({ [K]: pack(muchas) }, { [K]: pack([]) });
ok(JSON.parse(m[K]).items.length === 150 && JSON.parse(m[K]).items.some(i => i.id === 'm199') && !JSON.parse(m[K]).items.some(i => i.id === 'm0'), 'conserva las 150 más recientes');
/* un solo lado tiene historial: pasa tal cual */
m = ctx.mergeMemoryObjects({}, { [K]: pack([it('a', '2026-12-20T10:00:00Z')]) }); ok(ids(m) === 'a', 'historial solo en la nube llega al equipo');
/* datos dañados no tumban la fusión de lo demás */
m = ctx.mergeMemoryObjects({ [K]: '{roto', 'POD2|otra': JSON.stringify({ x: 1 }) }, { [K]: pack([it('a', '2026-12-20T10:00:00Z')]) });
ok(m['POD2|otra'] !== undefined, 'un historial dañado no rompe el resto de la memoria');
/* tamaño: 150 fichas reales completas caben bajo el límite de 512 KB por valor */
const campos = {}; vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js/historial-prompts.js'), 'utf8'), ctx);
ctx.HistorialPrompts._puro.CAMPOS.forEach(c => { campos[c] = 'valor largo de ejemplo para ' + c + ' '.repeat(10); });
/* no son texto libre: el valor más largo que pueden guardar */
campos.presetTaller = 'frase_con_capas_pop'; campos.stampSize = 'estandar';
const pesadas = []; for (let i = 0; i < 150; i++) pesadas.push(it('p' + i, new Date(Date.UTC(2026, 11, 1) + i * 60000).toISOString(), { campos, concepto: 'x'.repeat(200), protag: ['y'.repeat(150), 'y'.repeat(150), 'y'.repeat(150)] }));
ok(Buffer.byteLength(pack(pesadas)) < 512 * 1024, '150 fichas completas pesan menos de 512 KB (' + Buffer.byteLength(pack(pesadas)) + ' bytes)');

/* Auditoría 1: con la marca de «borrado total» el historial posterior no se pierde y sigue juntándose */
const G = 'POD2|__globalClear';
const marca = JSON.stringify({ __podGlobalClear: true, deletedAt: '2026-12-10T00:00:00Z', preservedKeys: {} });
m = ctx.mergeMemoryObjects({ [G]: marca, [K]: pack([it('a', '2026-12-20T10:00:00Z'), it('v', '2026-12-01T10:00:00Z')]) }, { [G]: marca, [K]: pack([it('b', '2026-12-21T10:00:00Z')]) });
ok(ids(m) === 'a,b', 'tras un borrado total se juntan las fichas nuevas y solo caen las anteriores: ' + m[K]);
/* y un historial que quedó marcado como borrado por el fallo anterior se recupera */
m = ctx.mergeMemoryObjects({ [K]: pack([it('a', '2026-12-20T10:00:00Z')]) }, { [K]: JSON.stringify({ __podDeleted: true, deletedAt: '2026-12-10T00:00:00Z' }) });
ok(ids(m) === 'a', 'una marca de borrado vieja en la nube no tapa el historial');
/* Auditoría 2: historial local dañado -> se usa el de la nube */
m = ctx.mergeMemoryObjects({ [K]: '{roto' }, { [K]: pack([it('a', '2026-12-20T10:00:00Z')]) });
ok(ids(m) === 'a', 'un historial local dañado no reemplaza al de la nube');
/* Auditoría 7: las minutas de los dos equipos se juntan */
m = ctx.mergeMemoryObjects({ [K]: pack([it('a', '2026-12-22T10:00:00Z', { minuta: [{ t: '2026-12-22T10:00:00Z', e: 'imagen', x: 'pc' }] })]) },
  { [K]: pack([it('a', '2026-12-21T10:00:00Z', { minuta: [{ t: '2026-12-21T10:00:00Z', e: 'vector', x: 'cel' }] })]) });
ok(JSON.parse(m[K]).items[0].minuta.map(x => x.x).join(',') === 'cel,pc', 'minutas unidas en orden');
/* Auditoría 8: el límite se mide en bytes */
const anchas = []; for (let i = 0; i < 150; i++) anchas.push(it('w' + i, new Date(Date.UTC(2026, 11, 1) + i * 60000).toISOString(), { concepto: 'ñ🔥'.repeat(1500) }));
m = ctx.mergeMemoryObjects({ [K]: pack(anchas) }, { [K]: pack([]) });
ok(Buffer.byteLength(m[K]) <= 500000 && ids(m).indexOf('w149') !== -1, 'la fusión cabe en bytes: ' + Buffer.byteLength(m[K]));
ctx.HistorialPrompts._puro.escribir({ v: 1, items: anchas.slice() });
ok(Buffer.byteLength(store[K]) <= 500000, 'lo guardado cabe en bytes: ' + Buffer.byteLength(store[K]));
/* Auditoría 9: fichas vacías no rompen nada */
store[K] = JSON.stringify({ v: 1, items: [null, 5, it('a', '2026-12-20T10:00:00Z')] });
ok(ctx.HistorialPrompts.lista().length === 1, 'las fichas vacías se ignoran');
console.log('historial-sync OK (' + n + ' comprobaciones)');
