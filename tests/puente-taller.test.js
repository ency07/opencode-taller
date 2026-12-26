'use strict';
/* Puente Constructor ⇄ chat de IA ⇄ Taller: vocabulario real, bloque para el chat,
   lectura y validación de la respuesta pegada. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const JS = path.join(__dirname, '..', 'js');
let fallos = 0;
function ok(c, msg) { if (!c) { fallos++; console.error('  X ' + msg); } }

const ctx = { console, Math, Date, JSON, Array, Object, String, Number, Set, RegExp, Error };
ctx.window = ctx; vm.createContext(ctx);
['data-mercados.js', 'data-audiencias.js', 'data-bancos.js', 'banco-gospel-es.js', 'banco-gospel-en.js', 'banco-global.js',
  'dominios.js', 'data-estilos.js', 'data-territorios.js', 'data-productos.js', 'puente-taller.js'].forEach(function (f) {
  vm.runInContext(fs.readFileSync(path.join(JS, f), 'utf8'), ctx, { filename: f });
});
const P = ctx.PuenteTaller;
ok(!!P, 'el módulo del puente carga con los mismos data-*.js del Taller');

/* Los tratamientos de producción coinciden con los que el motor excluye. */
const motor = fs.readFileSync(path.join(JS, 'motor-nucleo.js'), 'utf8');
const fnMotor = motor.slice(motor.indexOf('function _styleCandidatesForContext'), motor.indexOf('function _getStyleUsageScore'));
const enMotor = (fnMotor.match(/"[^"]+"/g) || []).map(function (s) { return s.slice(1, -1); });
ok(enMotor.length === P.ESTILOS_PRODUCCION.length && P.ESTILOS_PRODUCCION.every(function (s) { return enMotor.indexOf(s) !== -1; }), 'ESTILOS_PRODUCCION coincide con el motor');
ok(P.estilos().length === ctx.ESTILOS_LIST.length - P.ESTILOS_PRODUCCION.length && P.estilos().length === 57, 'el puente ofrece los 57 estilos de arte');

/* Vocabulario por mercado */
const vg = P.vocabulario('gospel_es');
ok(vg.mercados.length === 10 && vg.productos.length === 12, '10 mercados y 12 productos del Taller');
ok(vg.audiencias.some(function (a) { return a.id === 'gospel_hombre_adulto'; }) && vg.dominios.some(function (d) { return d.id === 'BATTLE'; }), 'audiencias y dominios gospel_es');
ok(P.vocabulario('global_en').audiencias.some(function (a) { return a.id === 'global_family_en'; }), 'audiencias de global_en');

/* Bloque para el chat */
const blq = P.bloquePrompt({ mercado: 'gospel_es', producto: 'HOODIE', serie: 'Armadura', numIdeas: 5 });
ok(/taller-pod-ideas/.test(blq) && /"producto": "HOODIE"/.test(blq) && /exactamente 5 elementos/.test(blq), 'el bloque pide el formato y 5 ideas');
ok(/gospel_hombre_adulto/.test(blq) && /BATTLE/.test(blq) && /Grabado \/ Linóleo/.test(blq) && !/Glitter Zone/.test(blq), 'el bloque lista valores exactos y sin técnicas de producción');
ok(/NO es texto del arte/.test(blq), 'el bloque separa concepto (idea) de mensaje (texto del arte)');

const bm = P.bloquePrompt({ mercado: 'gospel_es', producto: 'HOODIE', marketplace: 'Etsy', serie: 'S', numIdeas: 5 });
ok(/"marketplace": "etsy"/.test(bm) && !/"marketplace"/.test(blq), 'el bloque lleva el marketplace solo si es válido');
ok(P.validar({ format: 'taller-pod-ideas', mercado: 'gospel_es', marketplace: 'REDBUBBLE', ideas: [{ concepto: 'x' }] }).marketplace === 'redbubble', 'lee el marketplace del chat');

/* Variedad: territorios, estéticas y subnichos reales del Taller */
const tg = P.vocabulario('gospel_es'), ts = P.vocabulario('global_es');
ok(tg.territorios.length >= 8 && tg.territorios.some(function (t) { return t.id === 'SACRED_EDITORIAL'; }) && !tg.territorios.some(function (t) { return t.id === 'URBAN_STREETWEAR'; }), 'Gospel ofrece sus territorios y ninguno es streetwear');
ok(ts.territorios.some(function (t) { return t.id === 'URBAN_STREETWEAR'; }) && ts.territorios.some(function (t) { return t.id === 'NATURE_ORGANIC'; }), 'el mercado secular ofrece streetwear entre otros territorios');
ok(tg.esteticas.length === 12 && tg.esteticas.some(function (e) { return e.id === 'urbano_streetwear'; }), '12 estéticas del Taller');
ok(tg.subnichos.length === 0 && ts.subnichos.length >= 30, 'subnichos solo donde aportan variedad (no en Gospel)');
ok(/VARIEDAD/.test(blq) && /territorio" distinto/.test(blq) && /TERRITORIO CREATIVO \(id\)/.test(blq) && !/SUBNICHO \(id\)/.test(blq), 'el bloque Gospel pide variedad y lista territorios, sin subnichos');
ok(/SUBNICHO \(id\)/.test(P.bloquePrompt({ mercado: 'global_es', producto: 'HOODIE', numIdeas: 5 })), 'el bloque secular sí lista subnichos');
const rv = P.validar({ format: 'taller-pod-ideas', mercado: 'gospel_es', ideas: [1, 2, 3].map(function (i) { return { concepto: 'c' + i, territorio: 'SACRED_EDITORIAL', estetica: 'urbano_streetwear' }; }).concat([{ concepto: 'd', territorio: 'URBAN_STREETWEAR' }]) });
ok(rv.ideas[0].territorio === 'SACRED_EDITORIAL' && rv.ideas[3].territorio === '' && rv.ideas[3].avisos.length === 1, 'territorio fuera del mercado se ignora con aviso');
ok(rv.avisos.some(function (a) { return /se repite el territorio/.test(a); }) && rv.avisos.some(function (a) { return /streetwear/.test(a); }), 'avisa si la serie repite territorio o abusa del streetwear');

ok(/alterna perfiles distintos/.test(blq) && /distinta a cada una de las 3 fichas/.test(blq), 'el bloque pide alternar audiencias y explica que Auto reparte una por ficha');
ok(!P.variedad([{ audiencia: '' }, { audiencia: '' }]).some(function (a) { return /audiencia/.test(a); }), 'sin audiencia en las ideas no hay aviso: Auto rota por ficha');
ok(P.variedad([{ audiencia: 'x' }, { audiencia: 'x' }, { audiencia: 'x' }]).some(function (a) { return /misma audiencia/.test(a); }), 'avisa si todas las ideas comparten audiencia');
ok(!P.variedad([{ audiencia: 'x' }, { audiencia: 'y' }]).some(function (a) { return /audiencia/.test(a); }), 'sin aviso cuando las audiencias varían');

const bf = P.bloquePrompt({ mercado: 'gospel_es', producto: 'HOODIE', numIdeas: 5, fijos: { territorio: 'SACRED_EDITORIAL', estetica: 'editorial_moderno', subnicho: 'x', dominio: 'LIGHT', audiencia: 'gospel_mujer_adulta' } });
ok(/FIJADO POR LA PERSONA/.test(bf) && /"territorio": "SACRED_EDITORIAL"/.test(bf) && /"audiencia": "gospel_mujer_adulta"/.test(bf) && !/"subnicho": "x"/.test(bf), 'los valores fijados por la persona se mandan y los inválidos se descartan');
ok(!/FIJADO POR LA PERSONA/.test(blq), 'sin fijos no hay línea de fijados');

/* Lectura de la respuesta pegada */
const J = { format: 'taller-pod-ideas', schemaVersion: 1, mercado: 'gospel_es', producto: 'hoodie', serie: 'S', ideas: [
  { concepto: 'Uno', mensaje: 'HOLA', dominio: 'BATTLE', audiencia: 'Hombres adultos en la fe (31+)', estilo: 'grabado / linóleo', motivos: { A: 'a', B: 'b', C: 'c' } },
  { concepto: 'Dos', dominio: 'NOEXISTE', estilo: 'Inventado' },
  { concepto: '', mensaje: 'x' },
  'basura'
] };
const txt = 'Texto del chat\n```json\n' + JSON.stringify(J) + '\n```\n¿Otra serie?';
const r = P.parse(txt);
ok(r.obj && r.obj.format === 'taller-pod-ideas', 'lee el bloque entre texto del chat');
const v = P.validar(r.obj);
ok(v.ok && v.ideas.length === 2 && v.producto === 'HOODIE', 'valida: omite ideas vacías o inválidas y normaliza el producto');
ok(v.ideas[0].dominio === 'BATTLE' && v.ideas[0].audiencia === 'gospel_hombre_adulto' && v.ideas[0].estilo === 'Grabado / Linóleo', 'acepta ids, etiquetas y mayúsculas distintas');
ok(v.ideas[1].dominio === '' && v.ideas[1].estilo === '' && v.ideas[1].avisos.length === 2, 'valores fuera de las listas se ignoran con aviso');
ok(P.parse('sin json').obj === null && P.parse('').obj === null, 'sin bloque devuelve error legible');
ok(!P.validar({ format: 'taller-pod-ideas', mercado: 'marte', ideas: [{ concepto: 'x' }] }).ok, 'mercado inexistente se rechaza');
ok(P.parse('{"format":"taller-pod-ideas","mercado":"gospel_es","ideas":[{"concepto":"x"}]}').obj !== null, 'lee un JSON suelto sin cercas ```');
ok(P.parse('```json\n{"format":"taller-pod-ideas",“mercado”:"gospel_es","ideas":[{"concepto":"x"}],}\n```').obj !== null, 'tolera comillas tipográficas y coma final');
const largo = { format: 'taller-pod-ideas', mercado: 'gospel_es', ideas: Array.from({ length: 30 }, function (_, i) { return { concepto: 'c' + i + 'x'.repeat(400) }; }) };
const vl = P.validar(largo);
ok(vl.ideas.length === 12 && vl.ideas[0].concepto.length <= 200, 'límites: 12 ideas y textos acotados');

/* La interfaz usa textContent (nunca innerHTML) para mostrar lo que escribió el chat */
const ui = fs.readFileSync(path.join(JS, 'puente-taller-ui.js'), 'utf8');
ok(!/innerHTML/.test(ui), 'la lista de ideas no usa innerHTML');
ok(/function generar\(/.test(ui) && /function elegir\(/.test(ui) && /function generarTodas\(/.test(ui) && /function resumenTexto\(/.test(ui), 'la cola de serie tiene generar, generar todas, elegir y resumen');
ok(/POD2\|puente\|cola/.test(ui), 'la cola se guarda con el prefijo POD2 de la memoria local');
const shell = fs.readFileSync(path.join(JS, 'taller-shell.js'), 'utf8');
ok(/window\._tpGuardarIndividual\s*=\s*guardarIndividualEnHistorial/.test(shell), 'el Taller expone el guardado individual para la cola');
ok(/concept:\s*String\(extra\.concept/.test(shell) && /message:\s*String\(extra\.message/.test(shell), 'el historial individual guarda concepto y mensaje (si no, ideas distintas se tomaban por duplicadas)');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
ok(html.indexOf('puente-taller.js') !== -1 && html.indexOf('puente-taller-ui.js') > html.indexOf('puente-taller.js'), 'index.html carga el puente');
const cons = fs.readFileSync(path.join(__dirname, '..', 'constructor-prompt.html'), 'utf8');
ok(cons.indexOf('js/puente-taller.js') !== -1 && /\$\{bloqueTaller\}/.test(cons), 'el Constructor agrega el bloque técnico al prompt');

ok(!/Christian Streetwear|streetwear cristiano|Streetwear urbano parisino/.test(cons), 'el Constructor ya no empuja streetwear en sus presets ni placeholders');
ok(/function refrescarListasTaller\(/.test(cons) && /<select id="creativeTerritory">/.test(cons) && /<select id="aestheticPreference">/.test(cons) && /<select id="subniche">/.test(cons), 'territorio, estética y subnicho del Constructor son listas del Taller');
ok(!/<option value="Streetwear">Streetwear<\/option>/.test(cons), 'la audiencia «Streetwear» inventada ya no está en el Constructor');

/* Ajustes de dirección de arte (Mano del artista, riqueza, contenedor, tipografía, tintas, paráfrasis) */
Object.keys(P.AJUSTES).forEach(function (k) {
  if (P.AJUSTES[k].libre) { ok(html.indexOf('id="' + k + '"') !== -1, 'el Taller tiene la casilla «' + k + '»'); return; }
  const m = html.match(new RegExp('<select id="' + k + '">([\\s\\S]*?)</select>'));
  const vals = m ? (m[1].match(/value="([^"]*)"/g) || []).map(function (x) { return x.slice(7, -1); }) : [];
  ok(vals.length === P.AJUSTES[k].valores.length && P.AJUSTES[k].valores.every(function (v) { return vals.indexOf(v) !== -1; }), 'los valores de «' + k + '» coinciden con el selector del Taller');
});
const bq = P.bloquePrompt({ mercado: 'gospel_es', producto: 'HOODIE', serie: 'S', numIdeas: 5, ajustes: { artistHand: 'grabador', vectorMode: '3', richness: 'inventado' } });
ok(/artistHand \(Mano del artista\): auto \| rotar \| grabador/.test(bq) && /"ajustes"/.test(bq), 'el bloque lista los ajustes permitidos');
ok(/AJUSTES FIJADOS POR LA PERSONA[^\n]*"artistHand": "grabador"[^\n]*"vectorMode": "3"/.test(bq) && !/"richness": "inventado"/.test(bq), 'el bloque fija solo ajustes válidos');
ok(!/AJUSTES FIJADOS/.test(blq), 'sin ajustes fijados no se agrega la línea');
const rj = P.validar({ format: 'taller-pod-ideas', schemaVersion: 1, mercado: 'gospel_es', producto: 'HOODIE', serie: 'S',
  ajustes: { artistHand: 'rotar', richness: 'media', container: 'xx' },
  ideas: [{ concepto: 'Llave', mensaje: 'A', ajustes: { artistHand: 'grabador', typoIntegration: 'mixta', vectorMode: '3', paraphraseTone: 'zzz', otro: 'x' } }] });
ok(rj.ok && rj.ideas[0].ajustes.artistHand === 'grabador' && rj.ideas[0].ajustes.richness === 'media' && rj.ideas[0].ajustes.typoIntegration === 'mixta' && rj.ideas[0].ajustes.vectorMode === '3', 'los ajustes por idea mandan sobre los de la serie');
ok(!rj.ideas[0].ajustes.container && !rj.ideas[0].ajustes.paraphraseTone && rj.ideas[0].avisos.length === 3, 'valores o claves inválidas se ignoran con aviso');
const sin = P.validar({ format: 'taller-pod-ideas', schemaVersion: 1, mercado: 'gospel_es', ideas: [{ concepto: 'Llave' }] });
ok(sin.ok && Object.keys(sin.ideas[0].ajustes).length === 0, 'un JSON sin ajustes sigue funcionando');

ok(['ajArtistHand', 'ajRichness', 'ajContainer', 'ajTypoIntegration', 'ajVectorMode', 'ajParaphraseTone'].every(function (id) { return cons.indexOf('id="' + id + '"') !== -1; }) && /ajustes: d\.ajustes/.test(cons), 'el Constructor tiene los 6 ajustes de dirección de arte y los pasa al bloque');
ok(/LÍMITES \(REGLA MÁS IMPORTANTE/.test(bq) && /es CERRADO/.test(bq) && /Prohibido inventar|prohibido inventar/i.test(bq) && /revisa tu bloque campo por campo/.test(bq), 'el bloque le pone límites explícitos a la IA: listas cerradas, sin inventar, con autorevisión');
if (fallos) { console.error('FALLARON ' + fallos); process.exit(1); }
console.log('puente-taller OK');

// ---- Objeto principal = obra, no icono ----
(function () {
  const fs = require('fs'), path = require('path');
  const motor = fs.readFileSync(path.join(__dirname, '..', 'js', 'motor-nucleo.js'), 'utf8');
  const da = fs.readFileSync(path.join(__dirname, '..', 'js', 'direccion-arte.js'), 'utf8');
  const con = fs.readFileSync(path.join(__dirname, '..', 'constructor-prompt.html'), 'utf8');
  ok(/OBJETO PRINCIPAL = OBRA, NO ICONO/.test(motor), 'motor: directiva de objeto principal trabajado');
  ok(/la sobriedad es de la composición, NO del dibujo/.test(da), 'riqueza sobria no simplifica el objeto');
  ok(/Nunca un objeto básico o genérico/.test(con), 'Constructor exige motivo con carácter');
})();
if (fallos) { console.error('FALLARON ' + fallos); process.exit(1); }
