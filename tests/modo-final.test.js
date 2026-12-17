/* Modo arte final: una lámina, sin hoja ni mockups; con o sin imagen anexa; Displate verificado; sin fondo propio si el arte sangra. */
const assert = require('assert');
const F = require('../js/modo-final.js');
const conImg = F.promptFinal({ producto: 'HOODIE', ficha: 'B', conImagen: true, textos: ['«Bajo sus alas»'], fondo: 'chroma' });
assert.ok(/UNA sola imagen/.test(conImg) && /Sin hoja de contactos, sin mockups/.test(conImg), 'una sola lámina');
assert.ok(/TAL CUAL/.test(conImg) && /imagen aprobada adjunta/.test(conImg), 'con imagen: reproducir');
assert.ok(/verde \(#00B140\)/.test(conImg), 'fondo chroma');
const sinImg = F.promptFinal({ producto: 'HOODIE', ficha: 'A', conImagen: false, fichaDatos: { estilo: 'Grabado', tratamiento: 'HEAVY', jerarquia: 'TEXTO_DOMINANTE', layout: 'Banda horizontal: x', paleta: ['fondo #111'] }, motivo: 'león entero' });
assert.ok(/estilo Grabado/.test(sinImg) && /layout Banda horizontal/.test(sinImg) && /león entero/.test(sinImg) && /Paleta cerrada/.test(sinImg), 'sin imagen: datos fijos');
const d = F.promptFinal({ producto: 'DISPLATE', ficha: 'A', conImagen: true, fondo: 'blanco' });
assert.ok(/proporción 5:7, mínimo 2900 × 4060 px/.test(d) && /llena todo el lienzo/.test(d) && /FONDO: el propio del arte/.test(d), 'Displate 5:7, sangrado, fondo del arte');
assert.ok(/No inventes resolución/.test(d), 'sin prometer resolución');
assert.ok(F.tamanoDe('DISPLATE').verificado && !F.tamanoDe('MUG').verificado, 'solo Displate verificado');
console.log('PASS modo-final');
const m = require('fs').readFileSync(__dirname + '/../js/motor-nucleo.js', 'utf8');
assert.ok(/_textoManda/.test(m) && /Sello descentrado/.test(m.split('_textoManda')[1].slice(0, 400)), 'sello descentrado fuera cuando el texto manda');
const de = require('fs').readFileSync(__dirname + '/../js/data-estilos.js', 'utf8');
assert.ok(/Tarjeta interior:[^"]*sin marco dibujado/.test(de), 'tarjeta interior sin marco dibujado');
console.log('PASS modo-final (contratos)');
