'use strict';
/* Interfaz simple: niveles válidos, marcas con defecto válido, lógica pura y cableado en index.html. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let fallos = 0;
function ok(c, m) { if (!c) { fallos++; console.error('  X ' + m); } }

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
function opciones(id) {
  const m = html.match(new RegExp('<select id="' + id + '"[^>]*>([\\s\\S]*?)</select>'));
  if (!m) return null;
  return [...m[1].matchAll(/<option\s+value="([^"]*)"/g)].map(x => x[1]);
}

const ctx = { console, localStorage: { getItem() { return null; }, setItem() {} } };
ctx.window = ctx; ctx.document = { readyState: 'complete', addEventListener() {}, getElementById() { return null; }, querySelector() { return null; }, querySelectorAll() { return []; } };
vm.createContext(ctx);
['perfiles-marca.js', 'interfaz-simple.js'].forEach(f => vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', f), 'utf8'), ctx, { filename: f }));
const I = ctx.InterfazSimple;
ok(!!I, 'InterfazSimple expuesto');

/* 1. Cada valor de cada nivel existe como opción real en index.html */
Object.keys(I.NIVELES).forEach(k => {
  I.CAMPOS.forEach(c => {
    const op = opciones(c);
    ok(op && op.indexOf(I.NIVELES[k].v[c]) !== -1, 'nivel ' + k + ': «' + I.NIVELES[k].v[c] + '» no es opción de #' + c);
  });
  ok(I.NIVELES[k].nota && I.NIVELES[k].label, 'nivel ' + k + ' sin etiqueta o nota');
});
ok(Object.keys(I.NIVELES).join() === 'auto,sencillo,ilustrador,tatuador,profesional', 'orden de niveles');

/* 2. Detección: cada nivel se reconoce a sí mismo; un cambio suelto es «personalizado» */
Object.keys(I.NIVELES).forEach(k => ok(I.nivelDetectado(I.NIVELES[k].v) === k, 'nivelDetectado(' + k + ')'));
ok(I.nivelDetectado(Object.assign({}, I.NIVELES.tatuador.v, { richness: 'sobria' })) === 'personalizado', 'cambio suelto = personalizado');
ok(I.nivelDetectado({}) === 'auto', 'sin valores = auto');

/* 3. Las marcas proponen un mercado y un nivel que existen */
const mercados = opciones('market'), marcas = ['BERESHITH_CO', 'CrossLampCo', 'TOBE_DEPT'];
marcas.forEach(m => {
  const d = ctx.getBrandDefaults(m);
  ok(d && mercados.indexOf(d.mercado) !== -1, m + ': mercado por defecto inválido ' + (d && d.mercado));
  ok(d && I.NIVELES[d.nivel], m + ': nivel por defecto inválido');
});
ok(ctx.getBrandDefaults('inexistente') === null, 'marca desconocida = null');
ok(ctx.getBrandDefaults('TOBE_DEPT').mercado === 'global_en', 'TO BE es laica: no propone mercado Gospel');

/* 4. Recientes: sin duplicados, máximo 5, el más nuevo primero */
let lista = [];
for (let i = 0; i < 7; i++) lista = I.agregarReciente(lista, { brand: 'B', product: 'P', concept: 'c' + i, message: 'm' }, i);
ok(lista.length === 5 && lista[0].datos.concept === 'c6', 'recientes: máx 5, nuevo primero');
lista = I.agregarReciente(lista, { brand: 'B', product: 'P', concept: 'c4', message: 'm' }, 99);
ok(lista.length === 5 && lista[0].datos.concept === 'c4' && lista.filter(r => r.datos.concept === 'c4').length === 1, 'recientes: repetido sube sin duplicar');
ok(/B · P · c4/.test(I.resumenReciente(lista[0])), 'resumen de reciente');

/* 5. Cableado en index.html */
ok(html.indexOf('interfaz-simple.css') !== -1, 'index.html carga interfaz-simple.css');
ok(html.indexOf('js/interfaz-simple.js') > html.indexOf('js/taller-shell.js'), 'interfaz-simple.js va después de taller-shell.js');
ok(html.indexOf('js/perfiles-marca.js') < html.indexOf('js/interfaz-simple.js'), 'perfiles-marca.js antes que interfaz-simple.js');
ok((html.match(/type="checkbox"/g) || []).length === 1, 'index.html conserva exactamente 1 checkbox');
['decisionMode', 'creativeTerritory', 'coleccion', 'visualIdentity', 'btnDirector', 'brand', 'puenteIdeas', 'puenteTexto', 'region'].forEach(id => ok(html.indexOf('id="' + id + '"') !== -1, 'falta #' + id + ' que usa la interfaz simple'));
const js = fs.readFileSync(path.join(ROOT, 'js', 'interfaz-simple.js'), 'utf8');
ok(js.indexOf("'region'") !== -1 && !/data-avanzado.*region/.test(js), 'la región nunca se oculta');

console.log(fallos ? 'interfaz-simple: FALLÓ (' + fallos + ')' : 'interfaz-simple: OK');
process.exit(fallos ? 1 : 0);
