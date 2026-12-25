/* Generador de ideas al día con el Taller (24-12-2026): la gorra con fuerza, los dibujos con base en el pasaje y sin frases de relleno.
   Ejecutar: node tests/generador-al-dia.test.js */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const R = path.join(__dirname, '..'), lee = f => fs.readFileSync(path.join(R, f), 'utf8');
let n = 0; const fallos = []; const ok = (c, m) => { n++; if (!c) fallos.push(m); };
global.window = global; global.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
global.fetch = async u => ({ ok: true, json: async () => JSON.parse(lee(u)) });
['data-mercados', 'data-audiencias', 'data-bancos', 'banco-gospel-es', 'banco-gospel-en', 'banco-global', 'dominios', 'data-estilos', 'data-territorios', 'data-productos', 'biblia', 'puente-taller'].forEach(f => vm.runInThisContext(lee('js/' + f + '.js'), { filename: f }));
const P = window.PuenteTaller, html = lee('constructor-prompt.html');
const blq = (producto, mercado, x) => P.bloquePrompt(Object.assign({ mercado, producto, numIdeas: 5 }, x));
const lista = (t, k) => (t.match(new RegExp('^  ' + k + ' \\([^)]*(?:\\([^)]*\\))?[^)]*\\): (.*)$', 'm')) || [])[1] || '';

/* 1. Gorra y funda con fuerza */
['GORRA', 'FUNDA MÓVIL'].forEach(p => { const t = blq(p, 'gospel_es'); ok(!/richness "sobria"|capas "minima"/.test(t), p + ': todavía pide diseño flojo'); ok(/ÁREA PEQUEÑA, GOLPE GRANDE/.test(t), p + ': no pide fuerza'); ok(lista(t, 'capas') && !/minima|ninguna/.test(lista(t, 'capas')) && !/sobria/.test(lista(t, 'richness')), p + ': ofrece los valores que apagan el diseño → ' + lista(t, 'capas') + ' / ' + lista(t, 'richness')); });
ok(/minima/.test(lista(blq('GORRA', 'gospel_es', { ajustes: { capas: 'minima' } }), 'capas')) && /"capas": "minima"/.test(blq('GORRA', 'gospel_es', { ajustes: { capas: 'minima' } })), 'lo que fija la persona a mano debe mandar');
ok(/minima/.test(lista(blq('HOODIE', 'gospel_es'), 'capas')) && !/GOLPE GRANDE/.test(blq('HOODIE', 'gospel_es')), 'cambia productos que no tocaba'); ok(!/gorra, bordado, funda, taza/.test(blq('MUG', 'gospel_es')), 'el mug sigue como pieza sencilla');
ok(!/bordado llevan protagonista simple/.test(html) && /enorme y con peso/.test(html), 'el método sigue pidiendo gorras simples');

/* 2. Base bíblica */
{ const g = blq('CAMISETA SOFT', 'gospel_es'), s = blq('CAMISETA SOFT', 'global_es'); ok(/"pasaje":/.test(g) && /BASE BÍBLICA \(obligatoria\)/.test(g) && /descarta/.test(g), 'no exige base en el pasaje'); ok(!/"pasaje":|BASE BÍBLICA/.test(s), 'mete la Biblia en un mercado laico'); ok(!/dos alas que lo cierran, flechas partidas/.test(g), 'el ejemplo mezcla cosas de varios pasajes'); }
ok(/elige otro pasaje/.test(html) && /solo lo que ese pasaje nombra/.test(html), 'el método para series no exige base');
const pega = (ideas, mercado) => P.validar({ format: 'taller-pod-ideas', schemaVersion: P.VERSION, mercado: mercado || 'gospel_es', producto: 'GORRA', ideas });
(async () => {
  ok(typeof P.revisarBase === 'function', 'no hay revisión al traer las ideas'); if (typeof P.revisarBase !== 'function') return fin();
  let v = pega([{ concepto: 'La boca del miedo cerrada', pasaje: 'Daniel 6:22', motivos: { A: 'un león con la boca cerrada', B: 'un tigre con corona de rosas y tres dragones', C: 'Daniel de pie entre los leones' } }]); await P.revisarBase(v); let i = v.ideas[0];
  ok(i.motivos.A === 'un león con la boca cerrada' && i.motivos.C, 'descarta dibujos que sí están: ' + JSON.stringify(i.motivos)); ok(i.motivos.B === '' && i.fuera && /tigre/.test(i.fuera.B), 'deja pasar el tigre y los dragones');
  ok(i.avisos.some(a => /Dibujo B/.test(a) && /Daniel 6/.test(a) && /Qué dibujar/.test(a)), 'no avisa qué descartó: ' + i.avisos); ok(/Daniel 6:22/.test(i.concepto), 'el pasaje no llega al Taller: ' + i.concepto); ok(Biblia.citaAnotada('un león con la boca cerrada').indexOf('Daniel 6') === 0, 'no guarda de qué versículo sale');
  const g1 = Biblia.guia({ concepto: i.concepto, motivos: [i.motivos.A, i.motivos.C], espanol: true }); ok(/TEXTO DEL PASAJE/.test(g1) && !/lo que pidió la persona/.test(g1), 'trata lo que inventó el chat como pedido de la persona: ' + (g1.match(/EXCEPCIÓN.*/) || [''])[0].slice(0, 160)); ok(/lo que pidió la persona/.test(Biblia.guia({ concepto: 'un gato en el foso de Daniel 6', motivos: ['un gato junto al león'], espanol: true })), 'lo que escribe la persona dejó de mandar');
  const antes = JSON.stringify(v.ideas); await P.revisarBase(v); ok(JSON.stringify(v.ideas) === antes, 'revisar dos veces cambia o repite avisos');
  v = pega([{ concepto: 'Daniel 6: la noche con leones', motivos: { A: 'un león echado', B: '', C: '' } }]); await P.revisarBase(v); ok(v.ideas[0].motivos.A && !/Daniel 6.*Daniel 6/.test(v.ideas[0].concepto), 'pasaje en el concepto: ' + v.ideas[0].concepto);
  v = pega([{ concepto: 'Algo bonito', motivos: { A: 'un castillo flotante', B: '', C: '' } }]); await P.revisarBase(v); ok(v.ideas[0].motivos.A && v.ideas[0].avisos.some(a => /no trae pasaje/.test(a)), 'sin pasaje debe avisar y no borrar a ciegas: ' + JSON.stringify(v.ideas[0]));
  v = pega([{ concepto: 'x', pasaje: 'Hezekiah 99:1', motivos: { A: 'un castillo' } }]); await P.revisarBase(v); ok(v.ideas[0].avisos.some(a => /no trae pasaje/.test(a)), 'pasaje inventado');
  v = pega([{ concepto: 'un burro terco', motivos: { A: 'un burro con gafas' } }], 'global_es'); const l0 = JSON.stringify(v); await P.revisarBase(v); ok(JSON.stringify(v) === l0, 'revisa la Biblia en un mercado laico');
  v = pega([{ concepto: 'No fear', pasaje: 'Daniel 6:22', motivos: { A: 'a lion with its mouth shut', B: 'a tiger with roses' } }], 'gospel_en'); await P.revisarBase(v); ok(v.ideas[0].motivos.A && !v.ideas[0].motivos.B, 'inglés: ' + JSON.stringify(v.ideas[0].motivos));
  const ui = lee('js/puente-taller-ui.js'); ok((ui.match(/revisarBase/g) || []).length >= 2, 'la pantalla no usa la revisión (al leer y al recuperar)');
  fin();
})().catch(e => { fallos.push(e.stack); fin(); });

/* 3. Frase de apoyo solo si aporta */
{ const c = blq('CAMISETA SOFT', 'gospel_es'), g = blq('GORRA', 'gospel_es'); ok(!/Propónla SIEMPRE/.test(c + g) && /"apoyo": frase secundaria de 3 a 5 palabras, OPCIONAL/.test(c) && /cintas ni lemas de relleno/.test(c), 'sigue pidiendo apoyo siempre'); ok(/En GORRA "apoyo" va "" y "microtextos" va \[\]/.test(g) && !/En GORRA "apoyo"/.test(c), 'la gorra acepta frase de apoyo'); }
ok(!/propónla siempre que el diseño lleve texto/.test(html) && !/\nFrase de apoyo: \[frase de 3 a 5 palabras\]/.test(html) && !/\n3\. FRASE DE APOYO: \[frase de 3 a 5 palabras\]/.test(html) && /Como máximo UNA frase de apoyo por pieza, y solo si aporta/.test(html), 'los formatos siguen pidiendo apoyo siempre');
function fin() { console.log((fallos.length ? 'FAIL' : 'PASS') + ' generador-al-dia (' + n + ')' + (fallos.length ? '\n - ' + fallos.join('\n - ') : '')); process.exit(fallos.length ? 1 : 0); }
