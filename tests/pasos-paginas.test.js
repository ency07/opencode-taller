/* Nombres nuevos del menú + pasos del Generador de ideas y del Constructor de bancos. */
'use strict';
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
let n = 0; const f = [];
const ok = (c, m) => { n++; if (!c) f.push(m); };
const rd = p => fs.readFileSync(path.join(R, p), 'utf8');
['index.html', 'editor-bancos.html', 'motor-lenguajes-visuales.html', 'sistema_matriz.html', 'constructor-prompt.html', 'constructor-prompt-ia.html', 'herramienta-bancos.html', 'taller-pasos.html'].forEach(p => {
  const h = rd(p);
  ok(/<a href="constructor-prompt\.html"[^>]*>Generador de ideas<\/a>/.test(h), p + ': enlace «Generador de ideas»');
  ok(/<a href="constructor-prompt-ia\.html"[^>]*>Constructor de bancos<\/a>/.test(h), p + ': enlace «Constructor de bancos»');
  ok(!/>Constructor de Prompt( IA)?<\/a>/.test(h), p + ': quedó un nombre viejo en el menú');
});
['constructor-prompt.html', 'constructor-prompt-ia.html'].forEach(p => {
  const h = rd(p);
  ok(h.indexOf('href="pasos-paginas.css"') !== -1 && h.indexOf('src="js/pasos-paginas.js"') !== -1, p + ' carga los pasos');
});
const js = rd('js/pasos-paginas.js');
ok(/pagina === 'constructor'/.test(js) && /pagina === 'constructor-ia'/.test(js), 'script cubre las dos páginas');
ok(/Ver todo junto/.test(js), 'hay salida «Ver todo junto»');
/* ningún id de campo del Constructor de bancos se perdió */
const ia = rd('constructor-prompt-ia.html');
['market', 'familia', 'subnicho', 'producto', 'audiencia', 'tipoGroup', 'idioma', 'tono', 'contexto', 'btnCrear', 'btnCopiar', 'promptOut'].forEach(id => ok(ia.indexOf('id="' + id + '"') !== -1, 'falta id ' + id));

/* Selector de estilo de diseño (presets) en las ideas cargadas por JSON */
const ui = rd('js/puente-taller-ui.js'), dp = rd('js/data-presets.js');
ok(/id = 'puentePreset'/.test(ui) && (ui.match(/aplicarEstilo\(\);/g) || []).length === 2, 'las ideas cargadas tienen selector de estilo y se aplica al cargar y al generar');
const noFlujo = (dp.match(/P\(\{id:'([a-z_]+)',tipo:'(?!flujo)[a-z_]+'/g) || []).map(x => x.match(/id:'([a-z_]+)'/)[1]);
ok(noFlujo.length === 13, 'hay 13 presets de diseño (sin los de flujo): ' + noFlujo.length);
noFlujo.forEach(id => ok(new RegExp(id + ": '").test(dp.slice(dp.indexOf('DESCRIPCION_PRESETS'))), 'el preset ' + id + ' tiene frase sencilla'));
if (f.length) { console.error('FALLÓ pasos-paginas:\n - ' + f.join('\n - ')); process.exit(1); }
console.log('pasos-paginas OK (' + n + ' comprobaciones)');
