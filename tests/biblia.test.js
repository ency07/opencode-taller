/* 24-12-2026 · La Biblia completa como base de las ideas: cualquier pasaje, sin inventos. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
global.localStorage = {}; Object.defineProperties(global.localStorage, { getItem: { value: k => Object.prototype.hasOwnProperty.call(global.localStorage, k) ? global.localStorage[k] : null }, setItem: { value: (k, v) => { global.localStorage[k] = String(v); } }, removeItem: { value: k => { delete global.localStorage[k]; } } });
const { generar } = require('./_motor-harness.js');
const raizP = path.join(__dirname, '..'), lee = f => fs.readFileSync(path.join(raizP, f), 'utf8');
global.fetch = async u => ({ ok: true, json: async () => JSON.parse(lee(String(u).replace(/^\.?\//, ''))) });
vm.runInThisContext(lee('js/biblia.js')); vm.runInThisContext(lee('js/ideas-dibujo.js'));
const B = window.Biblia, I = window.IdeasDibujo; let checks = 0; const f = []; const ok = (c, m) => { checks++; if (!c) f.push(m); };
(async () => {
  /* textos */
  for (const v of ['vbl', 'web', 'rv1909']) { const d = JSON.parse(lee('datos/biblia/' + v + '.json')); ok(d.libros.length === 66 && d.libros.reduce((s, b) => s + b.length, 0) === 1189 && d.libros.flat(2).filter(Boolean).length > 31050, v + ' incompleta'); ok(d.libros.flat(2).every(t => !/[<>]/.test(t)), v + ' con etiquetas'); }
  ok(!fs.readdirSync(path.join(raizP, 'datos/biblia')).some(x => /1960|nvi|lbla|ntv/i.test(x)) && /CC BY-SA/.test(lee('datos/biblia/LICENCIAS.md')), 'licencias');
  /* antes de cargar no rompe nada */
  ok(B.guia({ concepto: 'salmo 23', espanol: true }) === '' && I.proponer({ idea: 'habacuc 3', mercado: 'gospel_es', espanol: true }).length === 0, 'sin cargar debe callar');
  await B.cargar('es'); await B.cargar('en'); await B.cargar('literal');
  /* citas */
  const r = t => { const x = B.referencia(t); return x ? [x.libro, x.cap, x.v1 || 0, x.v2 || 0].join('.') : ''; };
  [['salmo 23', '18.23.0.0'], ['Salmos 18:8', '18.18.8.0'], ['Habacuc 3:11', '34.3.11.0'], ['1 Juan 4:8', '61.4.8.0'], ['primera de Corintios 13', '45.13.0.0'], ['II Reyes 2:11', '11.2.11.0'], ['Juan 3:16-18', '42.3.16.18'], ['Ezekiel 37', '25.37.0.0'], ['Song of Songs 8:6', '21.8.6.0'], ['Judas 3', '64.1.3.0'], ['sal 91:4', '18.91.4.0'], ['una gorra de Daniel 6 con el foso', '26.6.0.0'], ['san mateo 7', '39.7.0.0'], ['Apocalipsis 19:11', '65.19.11.0'], ['éxodo 14', '1.14.0.0'], ['Psalm 23:4', '18.23.4.0']].forEach(c => ok(r(c[0]) === c[1], c[0] + ' → ' + r(c[0])));
  ['salmo 200', 'Daniel 40', 'un burro terco', 'sal de aquí 3', 'miedo', ''].forEach(t => ok(!r(t), 'no es cita: ' + t + ' → ' + r(t)));
  ok(/fosas nasales/.test(B.versiculos(B.referencia('salmo 18:8'), 'es')[0].t) && B.versiculos(B.referencia('salmo 23'), 'es').length === 6, 'versículos');
  /* cualquier pasaje da ideas con su cita */
  const p = (idea, v, mercado, espanol) => I.proponer({ idea, mercado: mercado || 'gospel_es', espanol: espanol !== false, max: 6, vuelta: v || 0 });
  ['Habacuc 3', 'Salmo 18', 'Job 41', 'Nahúm 1', 'Isaías 6', 'Apocalipsis 12', 'Zacarías 9', 'Eclesiastés 12'].forEach(t => { const x = p(t); ok(x.length >= 4 && x.every(y => y.cita), t + ' da ' + x.length + ' ideas'); });
  const h = p('Habacuc 3'), h2 = p('Habacuc 3', 1); ok(h.paginas < 2 || h2.every(x => h.every(y => y.texto !== x.texto)), 'otras ideas repite'); ok(h.every(x => /^Habacuc 3:\d+$/.test(x.cita)), 'cita: ' + h.map(x => x.cita));
  ok(p('Habacuc 3:11')[0].cita === 'Habacuc 3:11', 'el versículo pedido no va primero: ' + p('Habacuc 3:11')[0].cita);
  const en = p('Job 41', 0, 'gospel_en', false); ok(en.length >= 4 && /mouth|smoke|fire|sword|teeth/i.test(en.map(x => x.texto).join()) && /^Job 41:/.test(en[0].cita), 'inglés: ' + en.map(x => x.texto).join(' | '));
  h.concat(en).forEach(x => ok(x.texto.length >= 12 && x.texto.length <= 130 && !/["“”]/.test(x.texto), 'frase mal cortada: ' + x.texto));
  /* temas */
  ['miedo', 'fuego', 'tormenta', 'libertad'].forEach(t => { const x = p(t).filter(y => y.cita); ok(x.length >= 4, 'tema ' + t + ': ' + x.length); });
  ok(!I.proponer({ idea: 'miedo', mercado: 'global_es', espanol: true }).some(x => x.cita), 'una marca laica recibe versículos');
  /* regla B */
  const s23 = B.versiculos(B.referencia('salmo 23'), 'es'), rev = (t, a) => B.respaldo(t, s23, 'es', a);
  ok(rev('una oveja que pisa la sombra de una calavera').ok, 'B debe aceptar la calavera (valle de la muerte)');
  ok(!rev('dos perros guardianes que cuidan a una oveja').ok && rev('dos perros guardianes que cuidan a una oveja').sueltas.join().indexOf('perro') !== -1, 'los perros no están en el salmo');
  ok(!rev('un dragón que rodea la mesa').ok && !rev('algo muy lindo y esperanzador').ok, 'acepta inventos');
  ok(rev('una copa que revienta y rompe la mesa').ok && rev('un cayado clavado en el suelo').ok, 'rechaza cosas del texto');
  ok(!rev('un lobo frente a la copa', [{ cosa: 'lobo', por: 'enemigos' }]).ok && rev('una cadena rota junto a la copa', [{ cosa: 'cadena', por: 'enemigos' }]).ok, 'lo añadido: objetos con apoyo sí, seres vivos no');
  /* lo que la tabla no conoce también se caza */
  const hab = B.versiculos(B.referencia('Habacuc 3'), 'es'), habE = B.versiculos(B.referencia('Habakkuk 3'), 'en');
  ok(B.desconocidas('un enorme submarino que apunta al sol', hab, 'es').join() === 'submarino' && B.desconocidas('a rusty submarine aiming at the sun', habE, 'en').length === 1 && !rev('un tigre que se bebe la copa', [{ cosa: 'tigre', por: 'copa' }]).ok, 'se cuela un submarino o un tigre');
  ['unas lanzas que le roban la luz al sol', 'unas montañas viejas que se doblan ante una mirada', 'un caballo que pisa el mar'].forEach(t => ok(!B.desconocidas(t, hab, 'es').length, 'rechaza de más: ' + t + ' → ' + B.desconocidas(t, hab, 'es')));
  { let malas = []; I.PASAJES.forEach(x => [['es', x.fes.concat(x.es)], ['en', x.fen.concat(x.en)]].forEach(l => l[1].forEach(t => { const q = B.desconocidas(t, I.versosDe(x, l[0]), l[0], x.agrega); if (q.length) malas.push(l[0] + ':' + q + ' «' + t + '»'); }))); ok(malas.length < 12, 'demasiado estricto: ' + malas.length + ' de 230\n     ' + malas.join('\n     ')); if (process.env.VER) console.log(malas.join('\n')); }
  ok(B.citaDe('una oveja que pisa la sombra de una calavera', s23, 'es') === 'Salmo 23:4', 'cita: ' + B.citaDe('una oveja que pisa la sombra de una calavera', s23, 'es'));
  /* los pasajes trabajados a mano cumplen B */
  I.PASAJES.forEach((x, i) => { [['es', x.fes.concat(x.es)], ['en', x.fen.concat(x.en)]].forEach(l => { const vs = I.versosDe(x, l[0]); ok(vs.length > 0, 'pasaje ' + i + ' sin texto'); l[1].forEach(t => { const q = B.respaldo(t, vs, l[0], x.agrega); ok(q.ok, x.l[0] + ' ' + x.c + ' [' + l[0] + '] «' + t + '» sueltas: ' + q.sueltas + (q.base.length ? '' : ' (sin base)')); }); }); });
  /* IA: solo pasa lo que tiene base */
  const pr = I.promptIA({ idea: 'salmo 23', mercado: 'gospel_es', espanol: true }); ok(/Salmo 23:4/.test(pr) && /Tu vara/.test(pr) && /"cita"/.test(pr) && /"palabras"/.test(pr), 'la IA no recibe el texto');
  const q = I.leerConBase(JSON.stringify({ ideas: [{ idea: 'un bastón que parte en dos la sombra del valle', cita: '23:4', palabras: ['bastón', 'valle'] }, { idea: 'dos perros que cuidan la copa', cita: '23:5', palabras: ['copa'] }, { idea: 'una copa que inunda la mesa', cita: '99:5', palabras: ['copa'] }, { idea: 'un aceite que cae como corona', cita: '23:5', palabras: ['dinosaurio'] }] }), 'salmo 23', 'gospel_es', true);
  ok(q.buenas.length === 1 && q.buenas[0].cita === 'Salmo 23:4' && q.fuera === 3, 'revisor de IA: ' + JSON.stringify(q));
  ok(!/"palabras"/.test(I.promptIA({ idea: 'un burro terco', mercado: 'global_es', espanol: true })), 'la marca laica no necesita versículos');
  /* prompt del motor */
  const g = x => generar(Object.assign({ brand: 'BERESHITH_CO', market: 'gospel_es', workflowMode: 'new', product: 'CAMISETA SOFT', concept: 'Habacuc 3:11' }, x)).texto;
  const t = g(); ok(/TEXTO DEL PASAJE \(Versión Biblia Libre/.test(t) && /tus flechas volaban/.test(t) && /NO se imprime/.test(t), 'el prompt no lleva el pasaje'); ok((t.match(/TEXTO DEL PASAJE \(/g) || []).length === 1, 'pasaje repetido');
  const lit = g({ concept: 'Salmo 23:1', paraphraseTone: 'literal_corto' }); ok(/VERSÍCULO LITERAL \(Reina-Valera 1909/.test(lit) && /Jehová es mi pastor; nada me faltará/.test(lit), 'literal sin texto'); ok(!/VERSÍCULO LITERAL \(/.test(t), 'literal sin pedirlo');
  ok(/World English Bible/.test(generar({ brand: 'CrossLampCo', market: 'gospel_en', workflowMode: 'new', product: 'GORRA', concept: 'Psalm 23:4' }).texto), 'inglés sin texto');
  const laico = generar({ brand: 'TOBE_DEPT', market: 'global_es', workflowMode: 'new', product: 'CAMISETA SOFT', concept: 'un burro terco' }).texto; ok(!/TEXTO DEL PASAJE \(/.test(laico), 'laico con pasaje');
  const largo = g({ concept: 'Salmo 119' }), li = (largo.match(/TEXTO DEL PASAJE \(.*/) || [''])[0]; ok(li.length > 100 && li.length < 1500, 'guía de capítulo largo: ' + li.length);
  /* tema elegido: la cita de la idea trae su texto */
  const tm = p('miedo').filter(x => x.cita)[0]; ok(B.guia({ concepto: 'miedo', motivos: [tm.texto], espanol: true }).indexOf(tm.cita) !== -1, 'la idea de un tema pierde su versículo');
  /* banco con cita */
  if (!window.listPersonalBanks) ok(false, 'sin bancos'); else { const G = I.guardarIA('gospel_es', ['una copa que revienta'], { 'una copa que revienta': 'Salmo 23:5' }); const bk = window.listPersonalBanks('gospel_es').filter(b => b.name === I.BANCO_IA)[0]; ok(G.ok && bk && bk.citas && bk.citas['una copa que revienta'] === 'Salmo 23:5', 'el banco no guarda la cita'); }
  const html = lee('taller-pasos.html') + lee('index.html'); ok((html.match(/js\/biblia\.js/g) || []).length === 2, 'las dos páginas cargan biblia.js');
  console.log(f.length ? 'FAIL biblia ' + f.length + '/' + checks + '\n - ' + f.join('\n - ') : 'PASS biblia (' + checks + ')'); process.exit(f.length ? 1 : 0);
})().catch(e => { console.log('FAIL biblia', e.stack); process.exit(1); });
