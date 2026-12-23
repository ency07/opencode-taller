/* Historial de prompts (fase 1, local): parecidos por protagonista/frase, unificación, duplicar, editar, borrar, límite. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
let n = 0; const f = [];
const ok = (c, m) => { n++; if (!c) f.push(m); };
const mem = {}; const ls = { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: k => { delete mem[k]; } };
const ctx = { localStorage: ls, console, Date, JSON, Math, Array, Object, String, Number }; ctx.window = ctx; ctx.globalThis = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js/historial-prompts.js'), 'utf8'), ctx);
const H = ctx.HistorialPrompts, P = H._puro;
const e = (o) => Object.assign({ origen: 'taller', marca: 'BERESHITH_CO', producto: 'HOODIE', concepto: 'c', frase: '', protag: [], aprobado: '', campos: {}, radios: {} }, o);

/* similitud */
ok(P.parecido('una cruz de madera ardiendo en llamas vivas', 'cruz de madera ardiendo con llamas'), 'misma cruz ardiendo = parecido');
ok(!P.parecido('una cruz de madera ardiendo', 'un león con corona de espinas'), 'cruz vs león = distinto');
ok(!P.parecido('', 'cruz'), 'vacío nunca es parecido');
ok(P.fraseIgual('Abierto.', 'ABIERTO'), 'frase igual sin tildes/mayúsculas/puntos');
ok(!P.fraseIgual('Abierto', 'Cerrado'), 'frases distintas');
ok(!P.fraseIgual('Firme', 'Firmeza hoy'), 'una palabra no se confunde con otra frase');

/* registrar + buscar */
H.registrar(e({ protag: ['una cruz de madera ardiendo en llamas vivas'], frase: 'ABIERTO' }));
ok(H.lista().length === 1, 'se guarda 1');
H.registrar(e({ protag: ['una cruz de madera ardiendo en llamas vivas'], frase: 'ABIERTO' }));
ok(H.lista().length === 1 && H.lista()[0].n === 2, 'la misma ficha se unifica y cuenta 2 veces');
H.registrar(e({ protag: ['un león con corona de espinas'], frase: 'REINA', producto: 'HOODIE' }));
ok(H.lista().length === 2, 'otra ficha distinta = 2');
let r = H.buscarParecidos(e({ protag: ['cruz de madera ardiendo con llamas'], frase: 'otra' }));
ok(r.length === 1 && r[0].protagonista.length === 1 && !r[0].frase, 'avisa mismo protagonista aunque cambie la frase');
r = H.buscarParecidos(e({ protag: ['ancla en tormenta'], frase: 'Abierto' }));
ok(r.length === 1 && r[0].frase && !r[0].protagonista.length, 'avisa misma frase aunque cambie el objeto');
r = H.buscarParecidos(e({ protag: ['ancla en tormenta'], frase: 'Nada que ver' }));
ok(r.length === 0, 'sin parecidos no avisa');
H.registrar(e({ aprobado: 'fuego_consumidor', frase: 'x1' }));
ok(H.buscarParecidos(e({ aprobado: 'fuego_consumidor', frase: 'zz' })).length === 1, 'mismo motivo aprobado cuenta como protagonista repetido');

/* duplicar / editar / borrar */
const id0 = H.lista().filter(i => (i.protag[0] || '').indexOf('león') !== -1)[0].id;
const d = H.duplicar(id0); ok(d && d.id !== id0 && /copia/.test(d.nota), 'duplicar crea copia con nota');
const antes = H.lista().length;
H.editar(id0, { frase: 'REINADO', protagonista: 'un león dormido', nota: 'probar' });
const ed = H.lista().filter(i => i.id === id0)[0];
ok(ed.frase === 'REINADO' && ed.protag[0] === 'un león dormido' && ed.nota === 'probar' && ed.campos !== undefined, 'editar cambia frase, protagonista y nota');
H.borrar(id0); ok(H.lista().length === antes - 1, 'borrar quita de la lista');
ok(P.leer().items.some(i => i.id === id0 && i.bor), 'el borrado deja marca (para fusionar luego con la nube)');

/* límite */
for (let i = 0; i < P.MAX + 20; i++) H.registrar(e({ protag: ['objeto numero ' + i + ' unico' + i], frase: 'f' + i }));
ok(H.lista().length <= P.MAX, 'nunca pasa del límite (' + H.lista().length + ')');
/* datos dañados no rompen */
mem[H.KEY] = '{no es json'; ok(Array.isArray(H.lista()) && H.lista().length === 0, 'almacenamiento dañado se trata como vacío');
if (f.length) { console.error('FALLÓ historial-prompts:\n - ' + f.join('\n - ')); process.exit(1); }
console.log('historial-prompts OK (' + n + ' comprobaciones)');
