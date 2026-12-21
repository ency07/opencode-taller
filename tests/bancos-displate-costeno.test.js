'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const JS = path.join(__dirname, '..', 'js');
let fallos = 0;
function ok(c, m) { if (!c) { fallos++; console.error('  X ' + m); } }
const ctx = { console, Math, Date, JSON, Array, Object, String, Number, Set, RegExp, Error };
ctx.window = ctx; vm.createContext(ctx);
['data-mercados.js', 'data-audiencias.js', 'data-bancos.js', 'banco-gospel-es.js', 'banco-gospel-en.js', 'banco-global.js', 'dominios.js',
  'data-estilos.js', 'data-territorios.js', 'data-productos.js', 'banco-displate.js', 'banco-costeno.js', 'puente-taller.js'].forEach(f =>
  vm.runInContext(fs.readFileSync(path.join(JS, f), 'utf8'), ctx, { filename: f }));
const D = ctx.DISPLATE_BANCO, C = ctx.BANCO_COSTENO, P = ctx.PuenteTaller;

/* Displate: cada género del banco existe en el Taller y las entradas están completas */
const ids = ctx.DISPLATE_GENEROS.map(g => g.id);
Object.keys(D).forEach(k => {
  ok(ids.indexOf(k) !== -1, 'el género ' + k + ' existe en DISPLATE_GENEROS');
  ok(D[k].length >= 30, k + ' trae al menos 30 motivos');
  D[k].forEach(e => ok(e.es && e.en && Array.isArray(e.tags), k + ': entrada incompleta'));
});
ok(D.fantasia_oscura && D.fantasia_oscura.length >= 30, 'fantasia_oscura ya tiene su lote de escenas');
ok(D.fantasia_oscura.every(e => !/satan|diablo|demonio|gore|marvel|disney|tolkien/i.test(e.es + ' ' + e.en)), 'fantasia_oscura sin marcas ni temas prohibidos');
ok(Object.keys(D).length === 12, 'los 12 géneros tienen banco');
const todo = JSON.stringify(D) + JSON.stringify(C);
ok(!/disney|marvel|pok[eé]mon|nintendo|naruto|ghibli|nike|adidas/i.test(todo), 'sin marcas ni personajes con derechos');
ok(!/jes[uú]s|rostro de dios/i.test(JSON.stringify(D.cristiano_epico)), 'cristiano épico sin rostro de Jesús ni de Dios');
const m1 = ctx.getDisplateMotivos('cosmico', 3, 'x', 'es'), m2 = ctx.getDisplateMotivos('cosmico', 3, 'x', 'es');
ok(m1.length === 3 && JSON.stringify(m1) === JSON.stringify(m2) && new Set(m1).size === 3, 'getDisplateMotivos: 3 distintos y estables con la misma semilla');
ok(ctx.getDisplateMotivos('genero_que_no_existe', 3, 'x').length === 0, 'género sin banco devuelve vacío');
ok(/^[A-Z]/.test(ctx.getDisplateMotivos('cosmico', 1, 'y', 'en')[0]), 'versión en inglés disponible');

/* Costeño */
const fam = Object.keys(ctx.BANCO_COSTENO_FAMILIAS);
ok(fam.length === 7 && fam.every(k => C[k] && C[k].length >= 30), '7 familias costeñas con al menos 30 entradas');
ok(!/Universidad del Norte/.test(JSON.stringify(C)), 'el nombre de la institución se quitó (marca)');
ok(C.lugares.some(e => /Campus universitario del norte/.test(e.es)), 'el lugar ajustado quedó sin nombre propio');
fam.forEach(k => C[k].forEach(e => ok(e.es && e.dibujable && e.significado, k + ': entrada sin es/dibujable/significado')));
const cm = ctx.getCostenoMotivos('frases', 4, 's');
ok(cm.length === 4 && cm.every(x => x.uso === 'alto'), 'prioriza uso alto');

/* Puente */
ok(P.familiasBanco('DISPLATE', 'global_es').length === 12, 'Displate ofrece 12 familias con banco');
ok(P.familiasBanco('CAMISETA SOFT', 'global_es').length === 0, 'una camiseta en global_es no usa estos bancos');
ok(P.familiasBanco('CAMISETA SOFT', 'colombia').length === 7, 'Colombia ofrece las 7 familias costeñas');
const bl = P.bloquePrompt({ mercado: 'global_es', producto: 'DISPLATE', marketplace: 'displate', serie: 'S1' });
ok(/EJEMPLOS DEL BANCO DEL TALLER/.test(bl) && /Espacio y cósmico/.test(bl), 'el bloque para Displate trae ejemplos por género');
ok(/NO los copies literal/.test(bl) && /nunca un icono/.test(bl), 'el bloque aclara que son inspiración y no iconos');
const bl2 = P.bloquePrompt({ mercado: 'gospel_es', producto: 'CAMISETA SOFT', serie: 'S1' });
ok(!/EJEMPLOS DEL BANCO/.test(bl2), 'sin banco aplicable, el bloque queda como antes');
ok(!/EJEMPLOS DEL BANCO/.test(P.bloquePrompt({ mercado: 'global_es', producto: 'DISPLATE', ejemplos: false })), 'ejemplos:false los desactiva');
if (fallos) { console.error(fallos + ' fallos'); process.exit(1); }
console.log('bancos: OK');
