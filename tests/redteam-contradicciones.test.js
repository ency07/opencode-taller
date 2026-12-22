/* RED TEAM · contradicciones internas del prompt (2026-12-22).
   1) Pruebas puras de _resolverContradicciones: cada contradicción detectada se resuelve y la regla solo actúa si existe.
   2) Generaciones reales moviendo selectores (mensaje, riqueza, contenedor, cara, marca) y comprobando que no quedan pares
      contradictorios en el prompt. Ejecutar: node tests/redteam-contradicciones.test.js */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let checks = 0; const failures = [];
function ok(c, m) { checks++; if (!c) failures.push(m); }
global.window = global;
const VAL = {};
global.document = { getElementById: function (id) { return Object.prototype.hasOwnProperty.call(VAL, id) ? { value: VAL[id], files: null, addEventListener: function () {}, style: {}, classList: { add: function () {}, remove: function () {} }, textContent: '' } : null; }, querySelectorAll: function () { return []; }, addEventListener: function () {}, createElement: function () { return { style: {} }; } };
global.localStorage = { _d: {}, getItem: function (k) { return k in this._d ? this._d[k] : null; }, setItem: function (k, v) { this._d[k] = String(v); }, removeItem: function (k) { delete this._d[k]; } };
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const files = [...html.matchAll(/<script src="(js\/[^"]+)"/g)].map(function (m) { return m[1]; }).filter(function (f) { return !/pod-nav|ia-revisor|taller-shell|ia-analisis|puente-taller-ui|copy-ia|secciones|interfaz-simple/.test(f); });
const _log = console.log; console.log = function () {}; console.warn = function () {}; console.error = function () {};
files.forEach(function (f) { try { vm.runInThisContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), { filename: f }); } catch (e) { /* sin DOM real */ } });
console.log = _log;

/* ---- 1) reglas puras ---- */
const R = _resolverContradicciones;
ok(typeof R === 'function', 'existe _resolverContradicciones');
ok(R('nada que resolver') === 'nada que resolver', 'sin contradicción no toca el texto');
let t = R('MICROTEXTO (OBLIGATORIO en este nivel\nPRODUCTO: X: pecho; cero microtexto; fondo\nOTRA: cero microtexto');
ok(/cero microtexto; fondo \[Prevalece el microtexto de la capa 3/.test(t) && /OTRA: cero microtexto$/.test(t), 'producto con cero microtexto declara que prevalece el microtexto de la capa 3 (sin alterar la regla)');
ok(R('PRODUCTO: X: cero microtexto') === 'PRODUCTO: X: cero microtexto', 'sin microtexto obligatorio no se añade nada');
t = R('CARAS DEL SET: todas ESPALDA\nPRODUCTO: A: pecho centrado medio por defecto; la espalda solo si la ficha la pide. b\nescala: gráfico de pecho medio FRONTAL por defecto (la espalda solo si la ficha la pide); c');
ok(!/FRONTAL por defecto/.test(t) && !/pecho centrado medio/.test(t) && /espalda/.test(t), 'todas ESPALDA: se quita «pecho / FRONTAL por defecto»');
ok(/FRONTAL por defecto/.test(R('gráfico de pecho medio FRONTAL por defecto (la espalda solo si la ficha la pide)')), 'si no son todas ESPALDA se conserva el frontal por defecto');
t = R('PROPÓN TÚ UNA SOLA FRASE x\nmensaje literal «NINGUNO; no imprimir texto» · apoyo: NINGUNO; no imprimir ningún texto secundario · y\nmensaje principal literal «NINGUNO»;');
ok(!/NINGUNO; no imprimir/.test(t) && !/literal «NINGUNO»/.test(t), 'copy propuesto por la IA ya no dice «NINGUNO; no imprimir texto»');
ok(/NINGUNO; no imprimir texto/.test(R('mensaje literal «NINGUNO; no imprimir texto»')), 'sin copy propuesto se conserva «NINGUNO»');
t = R('MICROTEXTO (OBLIGATORIO x\napoyo: NINGUNO; no imprimir ningún texto secundario');
ok(/microtexto de la capa 3/.test(t) && !/no imprimir ningún texto secundario/.test(t), 'apoyo NINGUNO convive con el microtexto obligatorio');
t = R('puentes o arcos arquitectónicos. No se autorizan firmas, sellos, marcos, tarjetas, cintas ni rótulos decorativos salvo que el mensaje los contenga literalmente. ninguno es una sans gruesa genérica');
ok(/arcos de edificio \(el arco tipográfico/.test(t), 'la prohibición de arcos es de edificios');
ok(/EXCEPCIÓN \(contenedor y layout de la ficha\)/.test(t), 'contenedor y sello descentrado quedan autorizados');
ok(/sans gruesa genérica \(la tipografía asignada/.test(t), 'la tipografía asignada manda sobre la regla de sans');
t = R('x\n### 01A\nRIQUEZA: sobria. De 3 a 5 elementos de apoyo\n### 01B\nRIQUEZA: densa. De 3 a 5 elementos de apoyo');
ok(/De 1 a 3 elementos de apoyo \(riqueza sobria\)/.test(t) && /01B\nRIQUEZA: densa. De 3 a 5/.test(t), 'riqueza sobria baja los apoyos solo en su ficha');
ok(/salvo los elementos de apoyo de la composición en capas/.test(R('no añadas objetos nuevos para enriquecerlo.')), 'objeto principal admite los apoyos de capas');
ok(/solo si el estilo los usa/.test(R('(partes, proporciones, volumen, perspectiva)')), 'volumen/perspectiva solo si el estilo los usa');
ok(/nunca escenario/.test(R('lo del fondo apenas asoma')), 'el plano de atrás no es escenario');
t = R('x\n### 01A\nPALETA: n — fondo #2A3226 · dominante #EFE6D0 · acento #3E4A34 · tinta #14141A (modo: Bicolor)\nREGLA');
ok(/AVISO DE CONTRASTE: #3E4A34, #14141A/.test(t), 'tintas casi iguales al fondo llevan aviso de contraste');
ok(!/AVISO DE CONTRASTE/.test(R('x\n### 01A\nPALETA: n — fondo #FFFFFF · dominante #000000 · acento #FF0000 · tinta #0000FF (modo: B)')), 'paleta con buen contraste no lleva aviso');

/* ---- 2) generaciones reales ---- */
const VERSO = 'si se humillare mi pueblo, sobre el cual mi nombre es invocado, y oraren, y buscaren mi rostro, y se convirtieren de sus malos caminos; entonces yo oiré desde los cielos, y perdonaré sus pecados, y sanaré su tierra';
const BASE = { market: 'gospel_es', region: 'global', product: 'CAMISETA SOFT', brand: 'BERESHITH_CO', language: 'auto', marketplace: 'redbubble', subniche: 'auto', serie: '', concept: VERSO, message: '', support: '', microtextos: '', audienceSet: 'Auto', audienceMulti: 'no', aestheticPreference: 'auto', dominio: 'auto', domImagen: 'Auto', workflowMode: 'new', creativeTerritory: 'auto', visualIdentity: '', decisionMode: 'assisted', tipoDiseno: 'auto' };
function gen(over, c) {
  Object.keys(VAL).forEach(function (k) { delete VAL[k]; });
  Object.assign(VAL, BASE, over || {});
  MOTOR_STATE._generationCounter = c || 0;
  const r = generateSet(); return r ? formatPrompt(r) : '';
}
const CASOS = [
  ['verso sin mensaje', {}],
  ['verso con mensaje', { message: 'Solo Cristo' }],
  ['riqueza sobria + contenedor escudo', { richness: 'sobria', container: 'escudo', tipoDiseno: 'objeto_escena' }],
  ['cara espalda', { stampSide: 'espalda' }],
  ['marca laica', { brand: 'TOBE_DEPT', market: 'global_en', concept: 'Sin miedo al cambio' }]
];
CASOS.forEach(function (c, i) {
  const p = gen(c[1], i);
  ok(p.length > 5000, c[0] + ': genera prompt');
  ok(!/MICROTEXTO \(OBLIGATORIO/.test(p) || p.split('\n').every(function (l) { return !/^(PRODUCTO|CONTRATO TECNICO)/.test(l) || !/cero microtexto/.test(l) || /Prevalece el microtexto de la capa 3/.test(l); }), c[0] + ': cero microtexto vs microtexto obligatorio');
  ok(!(/PROPÓN TÚ UNA SOLA FRASE/.test(p) && /no imprimir texto/.test(p)), c[0] + ': copy propuesto vs «no imprimir texto»');
  ok(!(/sin círculo ni emblema cerrado/.test(p)), c[0] + ': arco abierto sin prohibir el emblema');
  ok(!/puentes o arcos arquitectónicos/.test(p), c[0] + ': arcos de edificio');
  ok(!/Sello descentrado|CONTENEDOR: (escudo|arco|ventana)/.test(p) || /EXCEPCIÓN \(contenedor y layout de la ficha\)/.test(p), c[0] + ': contenedor/sello con excepción');
  ok(!/ninguno es una sans gruesa genérica(?! \(la tipografía asignada)/.test(p), c[0] + ': sans gruesa');
  ok(!/undefined|NaN|\[object/.test(p), c[0] + ': sin undefined/NaN');
  const motivos = [...p.matchAll(/MOTIVO ÚNICO: expresar «([^»]+)»(?! \(ancla:)/g)].filter(function (m) { return m[1].trim().split(/\s+/).length <= 1; });
  ok(!(VERSO.split(/\s+/).length > 8 && /CONCEPTO: si se humillare/.test(p) && motivos.length), c[0] + ': concepto largo no queda en una sola palabra sin ancla');
  if (c[1].stampSide === 'espalda') ok(!/CARAS DEL SET: todas ESPALDA/.test(p) || !/pecho medio FRONTAL por defecto/.test(p), c[0] + ': espalda vs frontal por defecto');
});

/* ---- 3) formato compacto opcional ---- */
(function () {
  const full = gen({}, 0);
  ok(!/=== REGLAS COMUNES/.test(full), 'compacto apagado por defecto: el prompt normal no cambia');
  const sp = _splitPrompt(full); ok(sp[0] + sp[1] === full, 'dividir en partes no altera el prompt normal');
  const c = _compactarReglas(full);
  ok(c.length < full.length * 0.9, 'el compacto ahorra al menos 10% (' + full.length + ' → ' + c.length + ')');
  ok((c.match(/=== REGLAS COMUNES A/g) || []).length === 1, 'bloque de reglas comunes una sola vez');
  ok((c.match(/COMPOSICIÓN EN CAPAS: trabaja/g) || []).length === 1, 'la regla común larga aparece una sola vez');
  ok((c.match(/REGLAS COMUNES APLICABLES A ESTA FICHA/g) || []).length === 3, 'cada ficha nombra las reglas comunes');
  ok(_compactarReglas(c) === c, 'compactar dos veces no cambia nada');
  const parts = _splitPrompt(c);
  ok(/=== REGLAS COMUNES A/.test(parts[1]) && /### 01B/.test(parts[1]) && /### 01C/.test(parts[1]), 'la parte 2 trae las reglas comunes y las fichas 01B y 01C');
  ok(/### 01A/.test(parts[0]) && !/### 01B/.test(parts[0]), 'la parte 1 trae 01A');
  ['PISO DE IMPACTO', 'UNIDAD OBJETO + TEXTO', 'RESTRICCIÓN SEMÁNTICA'].forEach(function (k) { ok(c.indexOf(k) !== -1 && parts[1].indexOf(k) !== -1, 'regla «' + k + '» presente en ambas partes'); });
  ok(['01A', '01B', '01C'].every(function (k) { return c.indexOf('### ' + k + ' · ') !== -1; }), 'las tres fichas siguen en el prompt compacto');
})();
if (failures.length) { console.error('FALLA redteam-contradicciones (' + failures.length + '/' + checks + ')\n - ' + failures.join('\n - ')); process.exit(1); }
console.log('PASS redteam-contradicciones: ' + checks + ' comprobaciones');
