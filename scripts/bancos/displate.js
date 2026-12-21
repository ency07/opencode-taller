#!/usr/bin/env node
/* DISPLATE — género que falta: fantasia_oscura (Fantasía oscura épica).
   Pide a un modelo (Groq, NO Claude) escenas de lámina en el mismo formato que banco-displate.js:
     { "es": "...", "en": "...", "tags": ["a","b","c"] }
   Uso (desde la carpeta bancos, en la ventana negra):
     node scripts\bancos\displate.js --proveedor groq --modelo openai/gpt-oss-120b
   Necesita la variable GROQ_API_KEY (la misma que ya pusiste con "set").
   Opciones: --meta 36 (cuántas escenas quieres dejar)  --genero fantasia_oscura
   Resultado: bancos-generados/displate-<genero>.json  (no toca nada más; Claude lo integra después).
   Prueba sin red: --proveedor simular */
'use strict';
const fs = require('fs'); const path = require('path');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > -1 ? process.argv[i + 1] : d; };
const proveedor = arg('proveedor', 'groq'); const META = parseInt(arg('meta', '36'), 10);
const GENERO = arg('genero', 'fantasia_oscura');
const OUT = path.join(__dirname, '..', '..', 'bancos-generados'); const SALIDA = path.join(OUT, 'displate-' + GENERO + '.json');

/* Cada pedido empuja a otra familia de escenas para que no salgan 36 parecidas. */
const ENFOQUES = [
  'criaturas colosales (dragones antiguos, gigantes de piedra, bestias de niebla, serpientes de ruina)',
  'ruinas y arquitectura monumental (catedrales rotas, torres caídas, puentes sobre abismos, murallas devoradas por el bosque)',
  'figuras solitarias diminutas frente a lo inmenso (caballero, peregrino, arquera, farolero, de espaldas)',
  'paisajes de reino caído (campos de batalla vacíos, árboles gigantes muertos, cielos con eclipse, mares negros)',
  'seres míticos oscuros pero NO diabólicos (lobos de ceniza, ciervos con cornamenta de ramas, cuervos gigantes, guardianes de piedra)'
];
const BLOQUEADAS = /\b(pok[eé]mon|marvel|disney|harry potter|hogwarts|gandalf|sauron|mordor|hobbit|tolkien|targaryen|game of thrones|witcher|dark souls|elden ring|warhammer|diablo|zelda|skyrim|dungeons|d&d|star wars|batman|dc comics|studio ghibli|ghibli|godzilla|naruto|berserk|attack on titan|lord of the rings|señor de los anillos)\b/i;
const PROHIBIDAS = /\b(satan|satán|demonio|demon|diablo|lucifer|666|pentagrama|pentagram|sangre|blood|gore|decapit|mutil|cadáver|corpse|suicid|esvástica|swastika|desnud|naked|nude)\b/i;
const CON_TEXTO = /\b(texto|palabra|letras|lettering|inscripci|escrit|writing|caption|título|title)\b/i;

function prompt(enfoque, n) {
  return 'Eres director de arte de láminas metálicas de pared (Displate). Género: "Fantasía oscura épica".\n' +
    'Composición del género: escala monumental, una figura diminuta frente a una criatura o ruina enorme, tres planos (primer plano oscuro, plano medio con el sujeto, fondo con niebla). Paleta: negro azulado, gris ceniza y UN acento fuerte (ámbar, carmesí o verde ácido).\n' +
    'Enfoque de esta tanda: ' + enfoque + '.\n\n' +
    'Devuelve EXACTAMENTE ' + n + ' escenas. Cada escena es UNA frase de 8 a 18 palabras que describe sujeto + lugar + luz u hora del día (ejemplo de formato: "Samurái de espaldas ante enorme yōkai simio de piedra en bosque de bambú al alba").\n' +
    'Reglas: nada de marcas, sagas ni personajes con derechos de autor; nada de satanismo, demonios ni símbolos ocultistas; nada de sangre, gore ni violencia explícita (oscuro y épico, no macabro); sin texto escrito dentro de la imagen; cada escena claramente distinta de las otras (sujetos, lugares y luz diferentes); sin repetir "de espaldas" en más de 1 de cada 3.\n' +
    'Formato de salida: SOLO un arreglo JSON, sin texto antes ni después. Cada elemento: {"es":"frase en español","en":"same scene in natural English","tags":["palabra1","palabra2","palabra3"]} con 3 o 4 tags de una sola palabra en español.';
}

async function modelo(texto) {
  if (proveedor === 'simular') {
    const base = ['dragón de ceniza', 'gigante de piedra', 'torre caída', 'cuervo colosal', 'ciervo de ramas', 'puente roto', 'catedral hundida', 'lobo de niebla'];
    const luz = ['al alba', 'bajo eclipse', 'al crepúsculo', 'en noche de niebla', 'con un rayo ámbar'];
    const k = Math.floor(Math.random() * 1e6);
    return JSON.stringify(Array.from({ length: 8 }, (_, i) => ({ es: 'Guerrero diminuto ante ' + base[(k + i) % base.length] + ' ' + luz[(k + i * 3) % luz.length] + ' sobre ruinas ' + (k + i), en: 'Tiny warrior before a ' + base[(k + i) % base.length] + ' ' + (k + i), tags: ['guerrero', 'ruina', 'niebla'] })));
  }
  const key = process.env.GROQ_API_KEY; if (!key) throw new Error('Falta la clave: escribe  set GROQ_API_KEY=tu_clave  y vuelve a correr.');
  const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
    body: JSON.stringify({ model: arg('modelo', process.env.GROQ_MODEL || 'openai/gpt-oss-120b'), temperature: 0.9, messages: [{ role: 'user', content: texto }] })
  });
  const t = await r.text(); if (!r.ok) throw new Error('Groq respondió ' + r.status + ': ' + t.slice(0, 300));
  return JSON.parse(t).choices[0].message.content;
}

function parsear(txt) {
  const m = String(txt).match(/\[[\s\S]*\]/); if (!m) throw new Error('El modelo no devolvió un arreglo JSON');
  const a = JSON.parse(m[0]); if (!Array.isArray(a)) throw new Error('No es un arreglo'); return a;
}

const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9ñ ]/g, ' ').replace(/\s+/g, ' ').trim();
function parecidas(a, b) { const A = new Set(norm(a).split(' ').filter((w) => w.length > 3)); const B = new Set(norm(b).split(' ').filter((w) => w.length > 3)); if (!A.size || !B.size) return false; let c = 0; A.forEach((w) => { if (B.has(w)) c++; }); return c / Math.min(A.size, B.size) >= 0.7; }

/* Devuelve la escena limpia o el motivo por el que se descarta. */
function validar(x, aceptadas) {
  if (!x || typeof x.es !== 'string' || typeof x.en !== 'string') return 'formato';
  const es = x.es.trim().replace(/\.$/, ''); const en = x.en.trim().replace(/\.$/, '');
  const nes = es.split(/\s+/).length; if (nes < 7 || nes > 22) return 'largo';
  if (en.split(/\s+/).length < 6) return 'inglés corto';
  if (BLOQUEADAS.test(es + ' ' + en)) return 'marca/derechos';
  if (PROHIBIDAS.test(es + ' ' + en)) return 'tema prohibido';
  if (CON_TEXTO.test(es + ' ' + en)) return 'pide texto';
  let tags = Array.isArray(x.tags) ? x.tags.map((t) => String(t).trim().toLowerCase()).filter((t) => t && t.split(/\s+/).length === 1) : [];
  tags = tags.filter((t, i) => tags.indexOf(t) === i).slice(0, 4); if (tags.length < 2) return 'tags';
  if (aceptadas.some((o) => parecidas(o.es, es))) return 'repetida';
  return { es, en, tags };
}

(async () => {
  if (!['groq', 'simular'].includes(proveedor)) { console.error('Indica --proveedor groq (o simular para probar)'); process.exit(2); }
  fs.mkdirSync(OUT, { recursive: true });
  let aceptadas = []; if (fs.existsSync(SALIDA)) { try { aceptadas = JSON.parse(fs.readFileSync(SALIDA, 'utf8')); } catch (e) { aceptadas = []; } }
  console.log('Ya tengo ' + aceptadas.length + ' escenas guardadas. Meta: ' + META + '.');
  const motivos = {}; let ronda = 0;
  while (aceptadas.length < META && ronda < 14) {
    const enfoque = ENFOQUES[ronda % ENFOQUES.length]; ronda++;
    let lote;
    try { lote = parsear(await modelo(prompt(enfoque, 10))); }
    catch (e) { console.error('Ronda ' + ronda + ' falló: ' + e.message); if (/401|403|404|Falta la clave/.test(e.message)) process.exit(1); continue; }
    let buenas = 0;
    lote.forEach((x) => { const v = validar(x, aceptadas); if (typeof v === 'string') motivos[v] = (motivos[v] || 0) + 1; else { aceptadas.push(v); buenas++; } });
    fs.writeFileSync(SALIDA, JSON.stringify(aceptadas, null, 1));
    console.log('Ronda ' + ronda + ': +' + buenas + ' (' + aceptadas.length + '/' + META + ')');
    if (proveedor === 'groq') await new Promise((r) => setTimeout(r, 2300));
  }
  console.log('Listo: ' + aceptadas.length + ' escenas en bancos-generados\\displate-' + GENERO + '.json');
  if (Object.keys(motivos).length) console.log('Descartadas: ' + JSON.stringify(motivos));
  process.exit(0);
})();
