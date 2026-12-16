/* Menú único: las 7 páginas cargan pod-nav.css, declaran data-pagina, tienen
   los mismos 6 enlaces en el mismo orden y cada página tiene su propio acento. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const PAGES = {
  'index.html': 'taller', 'editor-bancos.html': 'editor-bancos', 'motor-lenguajes-visuales.html': 'motor-lenguajes',
  'sistema_matriz.html': 'sistema-matriz', 'constructor-prompt.html': 'constructor', 'constructor-prompt-ia.html': 'constructor-ia',
  'herramienta-bancos.html': 'herramienta-bancos'
};
const LINKS = ['index.html', 'editor-bancos.html', 'motor-lenguajes-visuales.html', 'sistema_matriz.html', 'constructor-prompt.html', 'constructor-prompt-ia.html'];
let checks = 0; const fails = [];
const ok = (c, m) => { checks++; if (!c) fails.push(m); };
const css = fs.readFileSync(path.join(ROOT, 'pod-nav.css'), 'utf8');
const accents = {};
Object.keys(PAGES).forEach(function (p) {
  const h = fs.readFileSync(path.join(ROOT, p), 'utf8'), k = PAGES[p];
  ok(h.indexOf('<html lang="es" data-pagina="' + k + '"') !== -1, p + ' sin data-pagina="' + k + '"');
  ok(h.indexOf('href="pod-nav.css"') !== -1, p + ' no carga pod-nav.css');
  const m = css.match(new RegExp('html\\[data-pagina="' + k + '"\\]\\s*\\{\\s*--pod-acento:\\s*(#[0-9A-Fa-f]{6})'));
  ok(!!m, 'pod-nav.css sin acento para ' + k);
  if (m) accents[k] = m[1].toLowerCase();
  const re = /<(?:nav|header)[^>]*class="(?:pod-nav|topbar-nav)"[\s\S]*?<\/(?:nav|header)>/;
  const block = (h.match(re) || [''])[0];
  const hrefs = (block.match(/<a [^>]*href="([^"]+\.html)"/g) || []).map(s => s.match(/href="([^"]+)"/)[1]);
  ok(JSON.stringify(hrefs) === JSON.stringify(LINKS), p + ' enlaces del menú distintos: ' + JSON.stringify(hrefs));
});
const vals = Object.keys(accents).filter(k => k !== 'herramienta-bancos').map(k => accents[k]);
ok(new Set(vals).size === vals.length, 'dos páginas comparten el mismo acento');
if (fails.length) { console.error('FALLÓ nav-unificado:\n - ' + fails.join('\n - ')); process.exit(1); }
console.log('nav-unificado OK (' + checks + ' comprobaciones)');
