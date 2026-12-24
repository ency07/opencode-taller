/* 24-12-2026 · Gorra de calle, no de campaña: área pequeña = más peso. Letra de calle. Ideas con choque que sí se renuevan. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const { generar } = require('./_motor-harness.js');
const lee = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
vm.runInThisContext(lee('js/ideas-dibujo.js'));
let checks = 0; const f = []; const ok = (c, m) => { checks++; if (!c) f.push(m); };
const K = ['A', 'B', 'C'], G = x => generar(Object.assign({ brand: 'BERESHITH_CO', market: 'gospel_es', workflowMode: 'new', product: 'GORRA', concept: 'salmo 23', artistHand: 'auto' }, x));
const D = window.DIRECCION_ARTE, nombre = v => String(v || '').split(':')[0];
const FLOJO = /detalle bajo|composici[oó]n compacta y centrada|motivo compacto de un solo foco|evita microtexto y l[ií]neas|Bordado solo para motivo simple|COMPOSICIÓN EN CAPAS \(mínima\)|TEXTO \(mínimo\)|densidad Minimal|contorno lineal calibrado|Prioriza aire, formas abiertas|formas abiertas, aire/i;
const vistas = new Set(), letras = new Set();
[{}, { _generationCounter: 1 }, { _generationCounter: 2 }, { tipoDiseno: 'tipografia_capas', presetTaller: 'letras_dibujo', artistHand: 'linoleo', richness: 'densa', container: 'rectangulo', typoIntegration: 'mixta' }, { brand: 'TOBE_DEPT', market: 'colombia', concept: 'un burro terco' }].forEach((x, n) => {
  const r = G(x), t = r.texto; ok(t.length > 2000, n + ': prompt en blanco');
  const m = t.match(FLOJO); ok(!m, n + ': sigue pidiendo flojera → ' + (m && m[0]));
  const ls = K.map(k => nombre(r.set[k].layout)), ts = K.map(k => nombre(r.set[k].tipografia)); ls.forEach(l => vistas.add(l)); ts.forEach(l => letras.add(l));
  ok(new Set(ls).size === 3 && ls.every(l => D.GORRA_COMPOSICIONES.some(c => c.nombre === l)), n + ': composición ' + ls);
  ok(new Set(ts).size === 3 && ts.every(l => D.LETRAS_CALLE.some(c => c.nombre === l)), n + ': letra ' + ts);
  ok(K.every((k, i) => t.split('### 01' + k)[1].split('### 01')[0].indexOf('TÉCNICA DE LA GORRA') !== -1), n + ': sin técnica por ficha');
  ok(/candidato|campaña/.test(t) && !/Prohibido dibujar el copy como graffiti/.test(t), n + ': falta la prueba de calle o prohíbe la letra de calle');
  ok(!/frase de apoyo va aparte|zona de descanso|detalles de apoyo bien distribuidos|emblema, círculo o escudo/.test(t), n + ': la gorra vuelve a separar o vaciar → ' + (t.match(/frase de apoyo va aparte|zona de descanso|emblema, círculo o escudo/) || [''])[0]);
  ok(!/frase de apoyo breve|\(3 a 5 palabras\)|entre 3 y 5 palabras/.test(t), n + ': pide frase larga o apoyo de relleno en la gorra');
  ok(K.every(k => !/papel|m[ií]nimo/.test(r.set[k].familiaColor)), n + ': gama lavada');
  ok(!/REPETIDO: cámbialo/.test(t), n + ': ' + (t.match(/.*REPETIDO: cámbialo.*/) || [''])[0].slice(0, 160));
  ok(!/CONTENEDOR: rectángulo/.test(t), n + ': el marco del atajo contradice la composición');
});
/* 24-12-2026, sus pruebas: la inicial puesta DETRÁS se ve forzada («llenando espacio»). La letra grande nace del dibujo o no va; y en gorra ya no sale sin pedirla. */
const GIG = D.GORRA_COMPOSICIONES.filter(c => c.gigante).map(c => c.nombre); ok(GIG.length === 3, 'faltan las 3 versiones de la letra hecha dibujo: ' + GIG);
for (let i = 0; i < 6; i++) { const r = G({ _generationCounter: i, concept: i % 2 ? 'Daniel 6' : 'salmo 23' }); ok(K.every(k => GIG.indexOf(nombre(r.set[k].layout)) === -1) && !/letra (gigante|grande)/i.test(r.texto), 'gorra ' + i + ': letra gigante sin pedirla'); }
const FONDO = /hace de esqueleto|delante de ella|detrás del protagonista;|entra por su hueco|es la inicial de la palabra fuerte|sobre (una )?banda negra|cruza la cima/;
D.GORRA_COMPOSICIONES.filter(c => c.gigante).forEach(c => { ok(!FONDO.test(c.arte + c.pal + c.solo), c.nombre + ': la letra vuelve a ser un fondo'); ok(/cuerpo|cede|material/.test(c.arte), c.nombre + ': no dice cómo nace la letra del dibujo'); });
ok(!D.LETRAS_CALLE.some(l => FONDO.test(l.line)), 'la letra de dos voces vuelve a apilar pisos'); ok(new Set(D.GORRA_COMPOSICIONES.filter(c => c.gigante).map(c => c.union)).size === 3 && D.GORRA_COMPOSICIONES.filter(c => c.gigante).every(c => c.union), 'sin unión propia');
[['CAMISETA SOFT', 'TOBE_DEPT', 'global_es', 'un burro terco'], ['STICKER INDIVIDUAL TROQUELADO', 'BERESHITH_CO', 'gospel_es', 'Daniel 6'], ['GORRA', 'CrossLampCo', 'gospel_en', 'Daniel 6']].forEach(c => { const pr = window.presetPorId('letra_gigante') || {}, r = generar({ workflowMode: 'new', product: c[0], brand: c[1], market: c[2], concept: c[3], tipoDiseno: pr.tipo, presetTaller: pr.id, artistHand: pr.artistHand || 'auto', richness: pr.richness, container: pr.container, typoIntegration: pr.typoIntegration, capas: pr.capas });
  ok(r.texto.length > 2000 && K.every(k => GIG.indexOf(nombre(r.set[k].layout)) !== -1) && new Set(K.map(k => r.set[k].layout)).size === 3, c[0] + ': el atajo no pone la letra gigante en las tres ' + K.map(k => nombre(r.set[k].layout)));
  ok(!/formas abiertas, aire|contorno lineal calibrado|Prioriza aire/.test(r.texto) && K.every(k => !/papel|m[ií]nimo/.test(r.set[k].familiaColor)), c[0] + ': la letra gigante sale floja → ' + (r.texto.match(/formas abiertas, aire|contorno lineal calibrado|Prioriza aire/) || [''])[0]);
  ok(/aparece una sola vez/.test(r.texto) && /tapa la letra/i.test(r.texto) && /Prohibido usarla de fondo/.test(r.texto) && !FONDO.test(r.texto), c[0] + ': no exige que la letra nazca del dibujo → ' + (r.texto.match(FONDO) || [''])[0]);
  ok(!/por detrás o por delante de la figura|microtexto en cinta|cinta o placa pequeña|elemento autorizado real/.test(r.texto) && /GOLPE GRANDE/.test(r.texto) && (c[0] !== 'CAMISETA SOFT' || !/ÁREA PEQUEÑA/.test(r.texto)), c[0] + ': queda una orden vieja que la devuelve al fondo → ' + (r.texto.match(/por detrás o por delante de la figura|microtexto en cinta|cinta o placa pequeña|elemento autorizado real/) || [''])[0]);
  ok(!/propón TÚ una frase de apoyo|PROPÓN TÚ una frase de apoyo/i.test(r.texto) && !/Prevalece el microtexto/.test(r.texto), c[0] + ': pide frases de relleno alrededor');
  ok(K.every(k => /^Dos voces/.test(r.set[k].tipografia)) && !/REPETIDO: cámbialo/.test(r.texto), c[0] + ': letra ' + K.map(k => nombre(r.set[k].tipografia)) + ' ' + (r.texto.match(/.*REPETIDO: c.*/) || [''])[0].slice(0, 120)); });
/* Un atajo que fija la jerarquía en las tres no puede impedir regenerar una sola */
{ const r = G({ tipoDiseno: 'tipografia_capas', presetTaller: 'letra_gigante', artistHand: 'lowbrow' }); { const c = JSON.parse(JSON.stringify(r.set)), antes = c.B; c.B = Object.assign({}, antes, { layout: 'Sello descentrado: x', tipografia: 'Mono técnica: x', tecnicaGorra: '' }); D.vestirCalle(c, { product: 'CAMISETA SOFT', concept: 'x', tipoDiseno: 'tipografia_capas', presetTaller: 'letra_gigante' }, { solo: 'B', evitar: antes }); ok(GIG.indexOf(nombre(c.B.layout)) !== -1 && /^Dos voces/.test(c.B.tipografia), 'al regenerar con el atajo se pierde la letra gigante: ' + nombre(c.B.layout) + ' / ' + nombre(c.B.tipografia)); } global.__v = r.set; ok(vm.runInThisContext("_ejesRepetidosConConservadas(__v.B, [__v.A, __v.C])").length === 0, 'el atajo bloquea regenerar una ficha: ' + vm.runInThisContext("_ejesRepetidosConConservadas(__v.B, [__v.A, __v.C])")); }
ok(vistas.size >= 6 && letras.size >= 5, 'rota poco: ' + vistas.size + ' composiciones, ' + letras.size + ' letras');
/* Las marcas y los atajos traen «capas» puestas: en la gorra también mandan el peso y las pocas piezas */
['media', 'completa'].forEach(c => { const t = G({ capas: c, richness: 'media' }).texto; ok(/ÁREA PEQUEÑA, GOLPE GRANDE: pocas piezas/.test(t) && /TEXTO CON PESO/.test(t) && !/placa pequeña del microtexto|De 3 a 5 elementos|de 2 a 3 elementos/.test(t), 'capas ' + c + ' le gana a la regla de la gorra'); });
['bordado', 'parche', 'impresion'].forEach(a => { const r = G({ capApplication: a }); ok(K.every(k => D.GORRA_COMPOSICIONES.filter(c => c.nombre === nombre(r.set[k].layout))[0].tec.indexOf(a) !== -1), a + ': composición de otra técnica ' + K.map(k => nombre(r.set[k].layout))); });
const fijo = G({ locks: { layout: { A: 'Banda horizontal: franja de texto cruza el lienzo; el símbolo interrumpe la banda y la rompe' } } }); ok(/^Banda horizontal/.test(fijo.set.A.layout), 'no respeta la composición fijada a mano');
/* Letra de calle también en ropa cuando el estilo es de calle; no se impone a los demás */
const cam = G({ product: 'CAMISETA SOFT', brand: 'TOBE_DEPT', market: 'global_en', concept: 'a stubborn donkey', tipoDiseno: 'objeto_escena', presetTaller: 'mascota_actitud', artistHand: 'lowbrow' });
ok(K.every(k => D.LETRAS_CALLE.some(c => c.nombre === nombre(cam.set[k].tipografia))) && !/Prohibido dibujar el copy como graffiti/.test(cam.texto), 'mascota sin letra de calle');
ok(D.LETRAS_CALLE.some(l => /dos voces/i.test(l.nombre) && /script/.test(l.line) && /contorno/.test(l.line)), 'falta la letra de la referencia');
/* Ideas */
const I = window.IdeasDibujo, p = v => I.proponer({ idea: 'salmo 23', mercado: 'gospel_es', espanol: true, max: 6, vuelta: v });
const a = p(0), b = p(1); ok(a.paginas >= 2 && a.every(x => b.every(y => y.texto !== x.texto)), 'otras ideas repite: ' + a.paginas);
ok(I.PASAJES.every(x => x.fes && x.fes.length >= 3 && x.fes.length === x.fen.length), 'pasajes sin ideas fuertes: ' + I.PASAJES.filter(x => !x.fes).length);
ok(a.slice(0, 3).every(x => I.PASAJES[0].fes.indexOf(x.texto) !== -1), 'las fuertes no van primero');
ok(/ya vistas/i.test(I.promptIA({ idea: 'x', mercado: 'gospel_es', espanol: true, vistas: ['una copa'] })) && /choque/.test(I.promptIA({ idea: 'x', mercado: 'gospel_es', espanol: true })), 'la IA no recibe lo ya visto o no pide choque');
console.log(f.length ? 'FAIL gorra-con-fuerza ' + f.length + '/' + checks + '\n - ' + f.join('\n - ') : 'PASS gorra-con-fuerza (' + checks + ')'); process.exit(f.length ? 1 : 0);
