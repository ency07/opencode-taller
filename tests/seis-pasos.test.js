/* Taller paso a paso: orden de los pasos, qué falta para crear y que no se perdió ningún campo.
   Ejecutar: node tests/seis-pasos.test.js */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), R = path.join(__dirname, '..');
let n = 0; const f = [];
const ok = (c, m) => { n++; if (!c) f.push(m); };
const rd = p => fs.readFileSync(path.join(R, p), 'utf8');
const js = rd('js/interfaz-pasos.js'), html = rd('taller-pasos.html');
const doc = { addEventListener() {}, getElementById() { return null; }, querySelector() { return null; }, querySelectorAll() { return []; }, body: { classList: { add() {} } }, readyState: 'loading' };
const ctx = { console, document: doc, localStorage: { getItem() { return null; }, setItem() {} } }; ctx.window = ctx;
vm.createContext(ctx);
['perfiles-marca.js', 'interfaz-simple.js', 'interfaz-pasos.js'].forEach(a => vm.runInContext(rd('js/' + a), ctx, { filename: a }));
const T = ctx.TallerPasos;

/* Orden */
ok(T.PASOS.join('|') === 'Empezar|Para quién|Producto|Idea|Estilo|Resultado', 'orden de los 6 pasos');
ok(T.secuencia('nada').join() === '1,2,3,4,5,6' && T.secuencia('imagen').join() === '1,2,3,4,5,6', 'recorrido completo');
ok(T.secuencia('chat').join() === '1,2,4,6', 'con ideas de un chat se saltan producto y estilo');
ok(T.vecino('chat', 2, 1) === 4 && T.vecino('chat', 4, -1) === 2 && T.vecino('chat', 3, 1) === 4 && T.vecino('nada', 5, 1) === 6 && T.vecino('nada', 1, -1) === 1, 'siguiente y atrás respetan el recorrido');

/* Modo del motor según con qué se empieza */
ok(T.modoDe('imagen', 'x') === 'variation' && T.modoDe('nada', '') === 'explore' && T.modoDe('idea', '  ') === 'explore' && T.modoDe('nada', 'una idea') === 'new', 'modo de trabajo');

/* Qué falta */
const base = { inicio: 'nada', mercado: 'gospel_es', concepto: '', motivos: ['', '', ''] };
ok(/motivo/.test(T.queFalta(base)), 'Gospel sin motivo ni idea no se puede crear');
ok(/motivo/.test(T.queFalta({ ...base, motivos: ['x', '', ''] })), 'Gospel con motivo solo en A y sin idea: B y C quedarían pendientes');
ok(T.queFalta({ ...base, motivos: ['x', 'x', 'x'] }) === '' && T.queFalta({ ...base, concepto: 'idea' }) === '', 'Gospel con motivo o idea sí');
ok(T.queFalta({ ...base, mercado: 'global_en' }) === '' && T.queFalta({ ...base, mercado: 'colombia' }) === '', 'mercado laico: propone el Taller');
ok(/Leer ideas/.test(T.queFalta({ ...base, inicio: 'chat', mercado: 'colombia' })) && T.queFalta({ ...base, inicio: 'imagen' }) === '', 'chat pide la idea; imagen no');

/* Motivos según marca, y en el idioma del diseño */
ok(T.esLaico('TOBE_DEPT', 'gospel_es') && T.esLaico('auto', 'colombia') && !T.esLaico('auto', 'gospel_en') && !T.esLaico('BERESHITH_CO', 'gospel_es'), 'motivos laicos o de fe');
ok(T.enEspanol('colombia', 'auto') && T.enEspanol('gospel_es', 'auto') && !T.enEspanol('gospel_en', 'auto') && !T.enEspanol('global_en', 'auto') && !T.enEspanol('anglo', 'auto') && T.enEspanol('global_en', 'es') && !T.enEspanol('colombia', 'en'), 'idioma del motivo');

/* La marca propone lo mismo que en el Taller completo */
const N = ctx.InterfazSimple.NIVELES;
ok(T.CAMPOS_NIVEL.join() === ctx.InterfazSimple.CAMPOS.join(), 'mismos campos de nivel');
Object.keys(T.NIVELES).forEach(k => ok(N[k] && JSON.stringify(T.NIVELES[k]) === JSON.stringify(N[k].v), 'nivel «' + k + '» igual al del Taller completo'));
['BERESHITH_CO', 'CrossLampCo', 'TOBE_DEPT'].forEach(b => { const d = ctx.getBrandDefaults(b); ok(d.mercado && T.NIVELES[d.nivel], b + ': mercado y nivel conocidos'); });
ok(ctx.getBrandDefaults('BERESHITH_CO').mercado === 'gospel_es' && ctx.getBrandDefaults('CrossLampCo').mercado === 'gospel_en' && ctx.getBrandDefaults('TOBE_DEPT').mercado === 'global_en', 'las tarjetas de marca dicen la verdad');

/* No se perdió ningún campo: cada uno tiene paso, va dentro de un bloque con paso o vive en una herramienta */
const cuerpo = html.slice(html.indexOf('class="left-col"'), html.indexOf('class="right-col"'));
const conPaso = (js.match(/var LUGAR = \{[\s\S]*?\n  \};/) || [''])[0];
const trozo = id => { const i = cuerpo.indexOf('id="' + id + '"'); if (i === -1) return ''; const t = cuerpo.lastIndexOf('<', i), tag = cuerpo.slice(t + 1).match(/^\w+/)[0]; let p = 0; const re = new RegExp('<(/?)' + tag + '\\b', 'g'); re.lastIndex = t; let m; while ((m = re.exec(cuerpo))) { p += m[1] ? -1 : 1; if (!p) return cuerpo.slice(t, m.index); } return cuerpo.slice(t); };
const dentro = ['mpPanel', 'mixPanel', 'packPanel', 'finalPanel', 'varPanel', 'puenteIdeas', 'direccionArteAvanzada'].map(trozo).join('');
const banco = ['bankJsonInput', 'bankFileInput'], pareja = ['motivoAprobadoAlcance', 'motivoVisualCustomA', 'motivoVisualCustomB', 'motivoVisualCustomC'];
(cuerpo.match(/<(?:select|input|textarea)\b[^>]*\bid="([^"]+)"/g) || []).map(x => x.match(/\bid="([^"]+)"/)[1]).forEach(id =>
  ok(conPaso.indexOf("'" + id + "'") !== -1 || dentro.indexOf('id="' + id + '"') !== -1 || banco.indexOf(id) !== -1 || pareja.indexOf(id) !== -1, 'el campo ' + id + ' no tiene paso ni herramienta'));
ok(!/POD2\|/.test((js.match(/var CLAVE = '([^']+)'/) || [])[1] || 'POD2|'), 'lo recordado es de este navegador, no viaja a la nube');
if (f.length) { console.error('FALLÓ seis-pasos:\n - ' + f.join('\n - ')); process.exit(1); }
console.log('seis-pasos OK (' + n + ' comprobaciones)');
