/* PRESETS Y GRUPOS DE ESTILO POR TIPO DE DISEÑO.
   Comprueba: los 4 grupos reparten los 69 estilos sin huecos ni repetidos, los tipos de impacto
   excluyen los estilos suaves, la ficha A usa estilo fuerte, los 16 presets usan valores que existen
   en los selectores de index.html, y el motor aplica el filtro.
   Ejecutar: node tests/presets-tipo-diseno.test.js */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let checks = 0; const failures = [];
function ok(c, m) { checks++; if (!c) failures.push(m); }
global.window = global;
global.document = { getElementById: function () { return null; }, querySelectorAll: function () { return []; } };
const JS = path.join(ROOT, 'js');
['data-estilos.js', 'data-presets.js'].forEach(function (f) { vm.runInThisContext(fs.readFileSync(path.join(JS, f), 'utf8'), { filename: f }); });
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const motor = fs.readFileSync(path.join(JS, 'motor-nucleo.js'), 'utf8');

/* 1) Grupos: reparten todos los estilos */
const todos = ESTILOS_LIST.slice();
const vistos = {}; let dup = 0;
Object.keys(ESTILOS_GRUPOS).forEach(function (g) { ESTILOS_GRUPOS[g].forEach(function (e) { if (vistos[e]) dup++; vistos[e] = g; }); });
ok(dup === 0, 'ningún estilo está en dos grupos');
ok(todos.every(function (e) { return vistos[e]; }), 'todos los estilos de ESTILOS_LIST están en un grupo');
ok(Object.keys(vistos).every(function (e) { return todos.indexOf(e) !== -1; }), 'ningún grupo trae estilos que no existen');

/* 2) Filtro por tipo */
['objeto_escena', 'tipografia_capas', 'minimalista_capas', 'tipografia_minimalista'].forEach(function (t) {
  ['A', 'B', 'C'].forEach(function (f) {
    const r = estilosPermitidosPorTipo(t, f, todos);
    ok(r.every(function (e) { return ESTILOS_GRUPOS.SUAVE.indexOf(e) === -1; }), t + ' ficha ' + f + ' no incluye estilos suaves');
    ok(r.length > 0, t + ' ficha ' + f + ' no queda vacío');
  });
});
['objeto_escena', 'tipografia_capas'].forEach(function (t) {
  const a = estilosPermitidosPorTipo(t, 'A', todos);
  ok(a.every(function (e) { return ESTILOS_GRUPOS.FUERTE.indexOf(e) !== -1; }), t + ': la ficha 01A solo usa estilos fuertes');
});
ok(estilosPermitidosPorTipo('auto', 'A', todos) === todos, 'tipo auto no filtra');
ok(estilosPermitidosPorTipo('objeto_escena', 'A', ['Estilo Inexistente']).length === 1, 'si el filtro deja vacío, devuelve la lista original');

/* 3) Presets: 17, y todos los valores existen en index.html */
ok(PRESETS_TALLER.length === 18, 'hay 18 presets');   /* 24-12-2026: se sumaron «Mascota con actitud» y «Letra hecha con el personaje» */
function opciones(id) {
  const m = html.match(new RegExp('<select id="' + id + '"[\\s\\S]*?</select>'));
  return m ? Array.from(m[0].matchAll(/<option value="([^"]*)"/g)).map(function (x) { return x[1]; }) : null;
}
PRESETS_TALLER.forEach(function (p) {
  ['artistHand', 'richness', 'container', 'typoIntegration', 'vectorMode', 'paraphraseTone', 'microTextMode', 'capas', 'tonoPublico', 'stampSide', 'workflowMode', 'decisionMode'].forEach(function (c) {
    const op = opciones(c);
    ok(op && op.indexOf(String(p[c])) !== -1, 'preset ' + p.id + ': ' + c + '=' + p[c] + ' existe en el selector');
  });
});
const tipos = opciones('tipoDiseno');
ok(tipos && tipos.length === 5, 'el selector tipoDiseno existe con 5 opciones');

/* 4) aplicarPreset llena los selectores */
const el = {}; const doc = { getElementById: function (id) { return el[id] || (el[id] = { value: '' }); } };
const cambios = aplicarPreset('tatuaje_oscuro', doc);
ok(el.artistHand.value === 'tatuador' && el.capas.value === 'completa' && el.tipoDiseno.value === 'objeto_escena', 'aplicarPreset llena los selectores');
ok(cambios.length >= 10, 'aplicarPreset reporta los campos que cambió');

/* 5) El motor usa el filtro */
ok(motor.includes('estilosPermitidosPorTipo(MOTOR_STATE.tipoDiseno'), 'resolveEstilos aplica el filtro por tipo');
ok(/'tonoPublico', 'tipoDiseno'\]/.test(motor), 'tipoDiseno se lee del DOM');

const passed = failures.length === 0;
console.log((passed ? 'PASS' : 'FAIL') + '  presets-tipo-diseno  (' + checks + ' aserciones, ' + failures.length + ' fallos)');
failures.forEach(function (f) { console.log('  X ' + f); });
process.exit(passed ? 0 : 1);

/* --- Cierre de pendientes: riqueza media, motivos aprobados, jerarquía por tipo --- */
(function () {
  const fs = require('fs');
  const src = fs.readFileSync(require('path').join(__dirname, '..', 'js', 'data-presets.js'), 'utf8');
  const motor = fs.readFileSync(require('path').join(__dirname, '..', 'js', 'motor-nucleo.js'), 'utf8');
  const html = fs.readFileSync(require('path').join(__dirname, '..', 'index.html'), 'utf8');
  const assert = require('assert');
  ['simbolo_limpio','linea_y_acento','patron_repetido','frase_pura','pregunta_o_ironia','versiculo_literal'].forEach(function (id) {
    const line = src.split('\n').filter(function (l) { return l.indexOf("id:'" + id + "'") !== -1; })[0];
    assert(line && line.indexOf("richness:'media'") !== -1, 'preset minimalista sin riqueza media: ' + id);
    assert(line.indexOf("richness:'sobria'") === -1, 'preset con riqueza sobria: ' + id);
  });
  assert(html.indexOf('id="motivoAprobado"') !== -1, 'falta el selector motivoAprobado');
  assert(src.indexOf('MOTIVOS_APROBADOS') !== -1 && src.indexOf('calavera con rosas') !== -1, 'faltan motivos aprobados');
  assert(motor.indexOf('_prefTipo') !== -1, 'el motor no usa preferencia de jerarquía por tipo');
  console.log('OK cierre de pendientes (riqueza media, motivos, jerarquia)');
})();
