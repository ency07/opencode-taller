/* 24-12-2026 · (1) «Qué dibujar» propone según la idea; (2) la mano que sugiere un atajo no se repite en las tres fichas;
   (3) variación desde imagen: funciona sin clave, el modelo sigue al proveedor y hay modelos de respaldo; (4) mano lowbrow. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const mem = {}; global.localStorage = { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: k => { delete mem[k]; }, key: i => Object.keys(mem)[i] || null, get length() { return Object.keys(mem).length; } };
const { generar } = require('./_motor-harness.js');
const lee = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
let checks = 0; const f = []; const ok = (c, m) => { checks++; if (!c) f.push(m); };
const K = ['A', 'B', 'C'], manos = t => (t.match(/MANO DEL ARTISTA «([^»]+)»/g) || []).map(x => x.slice(18, -1));

/* 1. Ideas */
if (fs.existsSync(path.join(__dirname, '..', 'js/ideas-dibujo.js'))) vm.runInThisContext(lee('js/ideas-dibujo.js'));
const I = global.IdeasDibujo; ok(!!I, '1: falta js/ideas-dibujo.js');
if (I) {
  const de = (idea, mercado, es) => I.proponer({ idea, mercado, espanol: es !== false, max: 6 }).map(x => x.texto);
  const s23 = de('salmo 23', 'gospel_es');
  ok(s23.length >= 4 && /pastor|cayado|oveja/i.test(s23.join()) && /sombra|vara|aceite/i.test(s23.join()), '1: salmo 23 → ' + s23);
  ok(!/goliat|horno|becerro/i.test(s23.join()), '1: salmo 23 trae cosas de otro pasaje');
  ok(/sling|stone|giant/i.test(de('1 Samuel 17', 'gospel_en', false).join()) && !/honda|piedra/i.test(de('1 Samuel 17', 'gospel_en', false).join()), '1: 1 Samuel 17 en inglés');
  ok(/honda|piedra/i.test(de('David y Goliat', 'gospel_es').join()), '1: reconoce el pasaje por su nombre');
  ok(de('Salmo 230', 'gospel_es').join() !== s23.join() && de('salmo 2', 'gospel_es').join() !== s23.join(), '1: confunde el capítulo');
  ok(JSON.stringify(de('salmo 23', 'gospel_es')) !== JSON.stringify(de('Daniel 3', 'gospel_es')), '1: siempre lo mismo');
  const gato = de('un gato en una hamaca', 'colombia'); ok(gato.length >= 2 && gato.every(x => /gato|hamaca/i.test(x)), '1: banco Colombia → ' + gato);
  ok(gato.some(x => / con | y /.test(x)), '1: no usa los objetos combinados del banco');
  ok(de('xyzzy qwerty', 'gospel_es').length === 0 && de('', 'gospel_es').length === 0, '1: inventa cuando no hay nada');
  const v0 = I.proponer({ idea: 'gato', mercado: 'global_es', espanol: true, max: 4, vuelta: 0 }).map(x => x.texto), v1 = I.proponer({ idea: 'gato', mercado: 'global_es', espanol: true, max: 4, vuelta: 1 }).map(x => x.texto);
  ok(new Set(v0).size === v0.length && v0.join() !== v1.join(), '1: «otras ideas» no cambia');
  ok(JSON.stringify(I.leerRespuesta('```json\n{"ideas":["una oveja sobre una roca","x","una oveja sobre una roca","<b>copa</b> que rebosa"]}\n```')) === JSON.stringify(['una oveja sobre una roca', 'copa que rebosa']), '1: lectura de la IA ' + JSON.stringify(I.leerRespuesta('{"ideas":["<b>copa</b> que rebosa"]}')));
  I.PASAJES.forEach(p => ok(p.es.length >= 3 && p.es.length === p.en.length && p.es.concat(p.en).every(x => x.length > 6 && x.length < 110), '1: pasaje incompleto ' + p.l[0] + ' ' + p.c));
  /* lo que propone la IA queda guardado aparte y solo lo elegido alimenta al motor */
  const g = I.guardarIA('gospel_es', ['una copa que rebosa sobre una roca', 'una vara partida en dos']); const b = window.listPersonalBanks('gospel_es').filter(x => x.name === I.BANCO_IA)[0];
  ok(g.ok && b && b.objects.length === 2, '1: no guarda en el banco'); ok(!window.getActivePersonalBank('gospel_es', null), '1: el banco de IA se activó solo');
  I.guardarIA('gospel_es', ['una vara partida en dos']); ok(window.listPersonalBanks('gospel_es').filter(x => x.name === I.BANCO_IA)[0].objects.length === 2, '1: duplica');
  ok(de('vara partida', 'gospel_es').indexOf('una vara partida en dos') !== -1, '1: lo guardado no vuelve a salir');
}
const ui = lee('js/interfaz-pasos.js'), html = lee('taller-pasos.html');
ok(/js\/ideas-dibujo\.js/.test(html) && /IdeasDibujo/.test(ui) && /Proponer con IA/.test(ui) && /Otras ideas/.test(ui), '1: la página no muestra las ideas');
ok(/PODSync/.test(lee('js/sync-supabase.js')) && /PODSync/.test(lee('js/ideas-dibujo.js')), '1: no sincroniza al guardar');

/* 2. Manos y contradicciones */
const g1 = x => generar(Object.assign({ brand: 'BERESHITH_CO', market: 'gospel_es', workflowMode: 'new', product: 'GORRA', concept: 'salmo 23' }, x));
const r = g1({ tipoDiseno: 'tipografia_capas', presetTaller: 'letras_dibujo', artistHand: 'linoleo', richness: 'densa' });
ok(new Set(manos(r.texto)).size === 3 && manos(r.texto).indexOf('Linograbado / serigrafía') !== -1, '2: atajo repite mano ' + manos(r.texto));
ok(!/REPETIDO: cámbialo/.test(r.texto), '2: ordena cambiar la jerarquía que el mismo prompt fija');
ok(!/RIQUEZA: densa/.test(r.texto.split('### 01B')[1].split('### 01C')[0]), '2: SOFT con riqueza densa');
ok(manos(g1({ artistHand: 'tatuador' }).texto).every(x => x === 'Tatuador tradicional'), '2: la mano elegida a mano debe ir en las tres');
/* 4. Lowbrow */
const D = window.DIRECCION_ARTE, lb = D.MANOS.filter(m => m.id === 'lowbrow')[0];
ok(lb && /actitud/.test(lb.line) && /nunca[^;.]*(cigarro|tabaco)/.test(lb.line), '4: falta la mano lowbrow');
ok(/value="lowbrow"/.test(html) && /value="lowbrow"/.test(lee('index.html')) && /'lowbrow'/.test(lee('js/puente-taller.js')), '4: lowbrow no se puede elegir');
ok((window.PRESETS_TALLER || []).some(p => p.artistHand === 'lowbrow' && p.tipo === 'objeto_escena'), '4: falta el atajo');

/* 3. Variación */
const base = { brand: 'BERESHITH_CO', market: 'gospel_es', workflowMode: 'variation', product: 'CAMISETA SOFT' };
const s = generar(Object.assign({}, base, { imageReference: { name: 'ref.jpg' }, imageAnalysis: null })).texto;
ok(/REFERENCIA: la imagen va adjunta/.test(s) && /obsérvala/i.test(s) && !/no supongas su contenido/.test(s), '3: sin análisis no manda a mirar la imagen');
vm.runInThisContext(lee('js/ia-client.js')); const C = window.IAClient;
ok(/^gemini-/.test(C.migrateModel('Gemini', 'openai/gpt-oss-20b')), '3: Gemini con un modelo de otro proveedor');
ok(C.migrateModel('Groq', 'gemini-3.5-flash-lite') === 'openai/gpt-oss-20b' && C.migrateModel('Groq', 'llama-x') === 'llama-x', '3: Groq');
const an = lee('js/ia-analisis.js'); ok(/google\/gemma-4-31b-it:free/.test(an) && !/'google\/gemini-2\.5-flash'/.test(an), '3: respaldos de visión');
ok(/Conectar IA/.test(an) || /Conectar IA/.test(ui), '3: sin clave no ofrece conectarla');
console.log(f.length ? 'FAIL ideas-y-variacion ' + f.length + '/' + checks + '\n - ' + f.join('\n - ') : 'PASS ideas-y-variacion (' + checks + ')'); process.exit(f.length ? 1 : 0);
