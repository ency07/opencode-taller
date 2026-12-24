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
['bordado', 'parche', 'impresion'].forEach(a => { const r = G({ capApplication: a }); ok(K.every(k => D.GORRA_COMPOSICIONES.filter(c => c.nombre === nombre(r.set[k].layout))[0].tec.indexOf(a) !== -1 && D.GORRA_TECNICA[r.set[k].tecnicaGorra].fam === a), a + ': composición de otra técnica ' + K.map(k => nombre(r.set[k].layout))); });
/* 24-12-2026, sus pruebas: las tres gorras salían bordadas aunque cada ficha pedía otra técnica (iba como «nota fuera del arte»). Ahora se ve y se rotula. */
{ const T = D.GORRA_TECNICA, ids = Object.keys(T), bloque = (t, k) => t.split('### 01' + k)[1].split('### 01')[0], tec = l => (l.match(/TÉCNICA DE LA GORRA[^:]*: ([^:]+):/) || [])[1];
  ok(['bordado_plano', 'bordado_3d', 'parche_bordado', 'parche_tejido', 'parche_pvc', 'parche_chenille', 'parche_cuero', 'impresion'].every(i => T[i] && T[i].fam && T[i].corto && T[i].txt && T[i].ve), 'faltan técnicas: ' + ids);
  ok(!/relieve[^.]*y el resto en puntada plana/.test(JSON.stringify(T)) && /sin puntada plana/.test(T.bordado_3d.txt), 'mezcla relieve y puntada plana en la misma zona (los proveedores no lo permiten)');
  const vistasT = new Set(); for (let i = 0; i < 6; i++) { const r = G({ _generationCounter: i }), t = r.texto, fam = K.map(k => (T[r.set[k].tecnicaGorra] || {}).fam); K.forEach(k => vistasT.add(r.set[k].tecnicaGorra));
    ok(new Set(fam).size === 3, i + ': las tres gorras no usan familias distintas ' + fam); ok(!/nota fuera del arte/.test(t) && !/parche_|bordado_/.test(t), i + ': la técnica sigue como nota aparte o sale su código');
    ok(/TÉCNICA POR COLUMNA/.test(t) && K.every(k => t.split('TÉCNICA POR COLUMNA')[1].split('\n')[0].indexOf(T[r.set[k].tecnicaGorra].ve) !== -1), i + ': la hoja no dice cómo se ve cada técnica');
    ok(K.every(k => bloque(t, k).indexOf(T[r.set[k].tecnicaGorra].txt) !== -1), i + ': la ficha no trae su técnica'); ok(K.every(k => !/Bordado \/ Puntada|Puff Print/.test(r.set[k].estilo)), i + ': un estilo que es una técnica'); }
  ok(vistasT.size >= 5, 'rota pocas técnicas: ' + [...vistasT]); ok(!vistasT.has('parche_cuero'), 'el cuero pierde el color: solo a mano');
  { const r = G({ capApplication: 'parche' }); ok(new Set(K.map(k => r.set[k].tecnicaGorra)).size === 3 && K.every(k => T[r.set[k].tecnicaGorra].fam === 'parche'), 'parche: tres tipos distintos → ' + K.map(k => r.set[k].tecnicaGorra)); }
  ['parche_pvc', 'parche_cuero', 'bordado_3d'].forEach(x => { const r = G({ capApplication: x }); ok(K.every(k => r.set[k].tecnicaGorra === x) && r.texto.length > 2000 && !/parche_|bordado_/.test(r.texto), 'a mano ' + x + ' → ' + K.map(k => r.set[k].tecnicaGorra)); });
  ['taller-pasos.html', 'index.html'].forEach(h => { const x = lee(h).split('id="capApplication"')[1].split('</select>')[0]; ok(ids.concat('auto', 'bordado', 'parche').every(i => x.indexOf('value="' + i + '"') !== -1), h + ': al selector le faltan técnicas'); }); }
/* Rótulo de la hoja: estilo, mano y técnica, para saber qué dio mejor resultado */
[['GORRA', 'salmo 23'], ['CAMISETA SOFT', 'Daniel 6']].forEach(c => { const r = G({ product: c[0], concept: c[1] }), l = (r.texto.match(/RÓTULO BAJO CADA ENCABEZADO[^\n]*/) || [''])[0], ms = D.manosDelSet(K.map(k => r.set[k].estilo), Object.assign({ product: c[0], concept: c[1], artistHand: 'auto', market: 'gospel_es' }, {}));
  ok(l && K.every((k, i) => l.indexOf('01' + k + ' «Estilo: ' + nombre(r.set[k].estilo)) !== -1) && (l.match(/Mano: /g) || []).length === 3 && (l.match(/Técnica: /g) || []).length === (c[0] === 'GORRA' ? 3 : 0), c[0] + ': rótulo → ' + l.slice(0, 300));
  const manos = (r.texto.match(/MANO DEL ARTISTA «([^»]*)»/g) || []).map(x => x.replace(/.*«|»/g, '')); ok(manos.length === 3 && manos.every((m, i) => { const q = D.MANOS.filter(z => z.label === m)[0]; return q && l.split('01' + K[i] + ' «')[1].split('»')[0].indexOf('Mano: ' + q.corto) !== -1; }), c[0] + ': el rótulo no coincide con la mano de la ficha ' + manos); });
/* Ronda 8 (24-12-2026): la «Mano» solo salió en 1 de 4 hojas (la IA la cambiaba por HEAVY/SOFT/MODERN), las tres manos se veían iguales y el estampado salía con hilo */
{ const linea = (t, x) => (t.split(x)[1] || '').split('\n')[0];
  [['CAMISETA SOFT', 'gospel_es', 'Estilo: ', 'Mano: '], ['GORRA', 'global_en', 'Style: ', 'Hand: ']].forEach(c => { const r = G({ product: c[0], market: c[1], concept: c[1] === 'global_en' ? 'un burro terco' : 'Daniel 6', brand: c[1] === 'global_en' ? 'TOBE_DEPT' : 'BERESHITH_CO' }), t = r.texto, l = linea(t, 'RÓTULO BAJO CADA ENCABEZADO');
    ok(K.every(k => l.indexOf('01' + k + ' «' + c[2]) !== -1) && l.split(c[3]).length === 4, c[1] + ': rótulo en el idioma de la hoja → ' + l.slice(0, 200));
    ok(/HEAVY, SOFT y MODERN no se escriben/.test(l) && /no lo traduzcas/i.test(l), c[1] + ': la IA puede cambiar la mano por el tratamiento');
    ok(/debajo va el RÓTULO de la ficha/.test(t) && /Rotulación editorial (de la HOJA )?permitida: [^.]*rótulo de ficha/.test(t), c[1] + ': la estructura de la hoja no incluye el rótulo');
    const m = linea(t, 'MANO POR COLUMNA'); ok(m && K.every(k => m.indexOf('01' + k + ' ') !== -1) && /pose/.test(m) && /recoloreado/.test(m), c[1] + ': no dice cómo se distingue cada mano → ' + m.slice(0, 160)); });
  ok(D.MANOS.every(m => m.ve && m.ve.length > 20) && new Set(D.MANOS.map(m => m.ve)).size === D.MANOS.length, 'manos sin seña propia');
  const una = G({ product: 'CAMISETA SOFT', artistHand: 'tatuador' }).texto; ok(!/no pueden parecer del mismo dibujante/.test(una) && /MANO POR COLUMNA: la misma en las tres/.test(una), 'mano elegida por la persona: no pedir tres dibujantes');
  const g = G({}).texto; ok(!/que deje ver el hilo, el parche o la tinta/.test(g) && /material de su propia técnica/.test(g), 'el acercamiento sigue nombrando el hilo para las tres');
  ok(/sin costura/.test(D.GORRA_TECNICA.impresion.ve) && /no es felpa/.test(D.GORRA_TECNICA.bordado_plano.ve), 'estampado y bordado plano se confunden con felpa');
['CAMISETA SOFT', 'GORRA'].forEach(q => { ok(/FAMILIA EN EL MOCKUP: 01A y 01B y 01C|FAMILIA EN EL MOCKUP: 01A, 01B y 01C/.test(G({ product: q, audienceSet: 'gospel_familia_fe' }).texto), q + ': la familia sigue siendo una sola persona'); ok(!/FAMILIA EN EL MOCKUP/.test(G({ product: q }).texto), q + ': familia donde no toca'); }); }
/* Letra hecha con el personaje en marcas de fe: sin mano de mascota ni estilos de caricatura; con profundidad */
{ const pr = window.presetPorId('letra_gigante'), con = x => generar(Object.assign({ workflowMode: 'new', product: 'CAMISETA SOFT', brand: 'BERESHITH_CO', market: 'gospel_es', concept: 'Daniel 6', tipoDiseno: pr.tipo, presetTaller: pr.id, artistHand: pr.artistHand, richness: pr.richness, container: pr.container, typoIntegration: pr.typoIntegration, capas: pr.capas }, x));
  for (let i = 0; i < 3; i++) { const r = con({ _generationCounter: i }), m = (r.texto.match(/MANO DEL ARTISTA «([^»]*)»/g) || []); ok(new Set(m).size === 3 && !m.some(x => /Mascota/.test(x)), 'fe ' + i + ': manos ' + m); ok(K.every(k => !/cartoon|caricatura|skate|superflat/i.test(r.set[k].estilo)), 'fe ' + i + ': estilo de caricatura ' + K.map(k => r.set[k].estilo)); ok((r.texto.match(/PROFUNDIDAD \(obligatoria\)/g) || []).length === 3 && /caricatura infantil/.test(r.texto), 'fe ' + i + ': sin profundidad'); ok(!/REPETIDO: cámbialo/.test(r.texto), 'fe ' + i + ': repetido'); }
  const h = con({ artistHand: 'lowbrow' }); ok((h.texto.match(/MANO DEL ARTISTA «Mascota/g) || []).length === 3, 'la mano elegida por la persona ya no manda');
  const l = con({ brand: 'TOBE_DEPT', market: 'global_es', concept: 'un burro terco' }); ok(/PROFUNDIDAD \(obligatoria\)/.test(l.texto) && !/caricatura infantil/.test(l.texto), 'laico: profundidad sin prohibir la mascota');
  ok(/primero se ve el protagonista y después se descubre la letra/.test(h.texto) && /su propia materia/.test(h.texto) && /interpretada, no literal/.test(h.texto), 'la letra vuelve a ser literal'); }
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
