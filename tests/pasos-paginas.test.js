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
if (f.length) { console.error('FALLÓ pasos-paginas:\n - ' + f.join('\n - ')); process.exit(1); }
console.log('pasos-paginas OK (' + n + ' comprobaciones)');
