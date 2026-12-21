/* Biblioteca común de los scripts de bancos: carga el universo REAL del Taller (los mismos archivos que usa la página),
   genera candidatos por subnicho y categoría, mide cobertura y exporta en el formato del Editor de bancos.
   No usa IA ni red. Es determinista: la misma semilla da siempre el mismo resultado. */
'use strict';
const vm = require('vm');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const S = require('./semillas.js');

const ROOT = path.join(__dirname, '..', '..');
const CATEGORIAS = ['solo', 'combinado', 'tierno', 'divertido', 'incomodo'];
const EN_KEYS = ['global', 'us', 'uk', 'ca', 'au', 'anglo'];
/* Idioma de cada mercado en el Editor de bancos (diáspora y personalizado se exportan en español). */
const IDIOMA_MERCADO = { colombia: 'es', global_es: 'es', global_en: 'en', gospel_es: 'es', gospel_en: 'en', anglo: 'en', latam: 'es', spain: 'es', diaspora_col: 'es', custom: 'es' };
const CUPOS = {
  general: { solo: 12, combinado: 24, tierno: 16, divertido: 16, incomodo: 16 },
  gospel: { solo: 0, combinado: 8, tierno: 5, divertido: 1, incomodo: 2 }
};

function cargarUniverso() {
  const ctx = { console, setTimeout, clearTimeout, JSON, Math, Date, Object, Array, String, Number, RegExp, Set, Map, Symbol, Error };
  ctx.window = ctx; ctx.globalThis = ctx;
  ctx.document = { getElementById: () => null, addEventListener() { }, querySelector: () => null, querySelectorAll: () => [], readyState: 'complete', createElement: () => ({}) };
  ctx.localStorage = { getItem: () => null, setItem() { }, removeItem() { }, key: () => null, length: 0 };
  vm.createContext(ctx);
  ['data-mercados', 'data-audiencias', 'data-bancos', 'banco-gospel-es', 'banco-gospel-en', 'banco-global', 'dominios', 'data-estilos', 'data-territorios', 'data-productos', 'banco-displate', 'banco-costeno', 'banco-mitos']
    .forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', f + '.js'), 'utf8'), ctx, { filename: f }); });
  const sub = vm.runInContext('POD_SUBNICHES', ctx);
  const subnichos = {};
  Object.keys(sub).forEach(function (id) {
    const s = sub[id]; const es = []; const en = [];
    Object.keys(s.bank || {}).forEach(function (k) {
      (Array.isArray(s.bank[k]) ? s.bank[k] : []).forEach(function (t) { (EN_KEYS.indexOf(k) !== -1 ? en : es).push(String(t)); });
    });
    subnichos[id] = { id: id, nombre: s.nombre, nombre_es: s.nombre_es || s.nombre, grupo: s.grupo, es: uniq(es), en: uniq(en) };
  });
  const mercados = {};
  Object.keys(IDIOMA_MERCADO).forEach(function (m) {
    const ids = [];
    ['evergreen', 'temporada'].forEach(function (g) {
      vm.runInContext('getSubnicheIdsForMarket("' + m + '","' + g + '","todas")', ctx).forEach(function (i) { if (ids.indexOf(i) === -1) ids.push(i); });
    });
    mercados[m] = ids;
  });
  const gospel = { es: {}, en: {} };
  [['es', 'BANCO_GOSPEL_ES'], ['en', 'BANCO_GOSPEL_EN']].forEach(function (p) {
    const d = vm.runInContext(p[1], ctx).dominios;
    Object.keys(d).forEach(function (k) { gospel[p[0]][k] = { label: d[k].label, objetos: uniq((d[k].objetos || []).map(String)) }; });
  });
  return { subnichos: subnichos, mercados: mercados, gospel: gospel };
}

function uniq(a) { const s = new Set(); return a.filter(function (x) { const k = norm(x); if (!k || s.has(k)) return false; s.add(k); return true; }); }
function norm(t) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }
function hash(str) { return crypto.createHash('sha1').update(str).digest('hex'); }
function rng(seedStr) {
  let a = parseInt(hash(seedStr).slice(0, 8), 16) >>> 0;
  return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function pick(r, arr) { return arr[Math.floor(r() * arr.length)]; }
function palabras(t) { return String(t).trim().split(/\s+/).length; }

/* Cabeza de una frase del banco: su objeto principal ("hamaca que sostiene tres generaciones" → "hamaca"). */
const CORTES = / (con|que|sobre|en|de la|del|de los|por|y|junto|al|a la|bajo|entre|desde|como|para|from|with|that|on|in|of|for|and|beside|under|between|like|by|at|where|who|whose|into|over|against|after|before) /;
function cabeza(frase, lang) {
  let t = String(frase).split(/[,;:—–(]/)[0].trim();
  const m = t.search(CORTES); if (m > 0) t = t.slice(0, m);
  t = t.replace(/^(el|la|los|las|un|una|unos|unas|the|a|an)\s+/i, '').trim().toLowerCase();
  const n = palabras(t);
  if (n < 1 || n > 4 || t.length < 4) return null;
  if (/^(no|sin|todo|nada|mi|tu|su|hay|ya|si|lo|se)\b/.test(t)) return null;
  if (/(ando|endo|ing)$/.test(t.split(' ').pop())) return null;
  if (/(idad|ción|ismo|eza|anza|encia|ness|tion|ism|ity)$/.test(t.split(' ').pop())) return null;
  return t;
}

/* Género gramatical aproximado para concordar «atad{o}/atad{a}». Solo español. */
function esFemenino(frase) {
  const w = String(frase).split(/\s+/)[0].toLowerCase();
  if (/^(astronauta|motociclista|día|mapa|planeta|programa)$/.test(w)) return false;
  if (/^(moto|mano|foto|radio)$/.test(w)) return true;
  return /(a|ión|dad|tad|umbre)$/.test(w) || /^(llave|calavera|serpiente|ave|noche|luz|nube|flor|sal|piel)$/.test(w);
}
function concuerda(texto, sujeto, lang) {
  if (lang !== 'es') return texto;
  const f = esFemenino(sujeto);
  return texto.replace(/\{o\}/g, f ? 'a' : 'o').replace(/\{lo\}/g, f ? 'la' : 'lo');
}

function par(arr, lang) { return arr.map(function (x) { return x[lang === 'es' ? 0 : 1]; }); }

function conectores(lang) { return lang === 'es' ? { con: 'con', y: 'y' } : { con: 'with', y: 'and' }; }

function construir(cat, lang, anchors, pools, r) {
  const c = conectores(lang);
  /* Tierno y divertido: protagonista que pueda ACTUAR; el tema del subnicho entra como accesorio. */
  const actua = cat === 'tierno' || cat === 'divertido';
  const A = actua ? pick(r, pools.vivo) : (r() < 0.5 && anchors.length ? pick(r, anchors) : pick(r, pools.prot));
  const esProt = pools.prot.indexOf(A) !== -1;
  const tema = anchors.length ? pick(r, anchors) : pick(r, pools.acc);
  const dist = function (list, ...usados) { for (let i = 0; i < 12; i++) { const x = pick(r, list); if (usados.every(function (u) { return norm(u) !== norm(x) && norm(u).indexOf(norm(x)) === -1 && norm(x).indexOf(norm(u)) === -1; })) return x; } return pick(r, list); };
  if (cat === 'combinado') {
    const B = esProt && anchors.length ? dist(anchors, A) : dist(pools.acc, A); /* si A no es del subnicho, B sí lo es */
    if (r() < 0.7) { const C = dist(pools.ext.concat(pools.acc), A, B); return A + ' ' + c.con + ' ' + B + ' ' + c.y + ' ' + C; }
    return A + ' ' + c.con + ' ' + B;
  }
  if (cat === 'tierno') {
    const T1 = dist(pools.tierno, A); const T2 = dist(pools.tierno, A, T1);
    if (anchors.length) return A + ' ' + c.con + ' ' + tema + ' ' + c.y + ' ' + T1;
    return A + ' ' + c.con + ' ' + T1 + ' ' + c.y + ' ' + T2;
  }
  if (cat === 'divertido') {
    const D = pick(r, pools.div);
    if (anchors.length) return A + ' ' + c.con + ' ' + tema + ' ' + D;
    if (r() < 0.4) { const B = dist(pools.acc, A, D); return A + ' ' + c.con + ' ' + B + ' ' + D; }
    return A + ' ' + D;
  }
  if (cat === 'incomodo') {
    const I = concuerda(pick(r, pools.inc), A, lang);
    return A + ' ' + I;
  }
  return null;
}

function poolsDe(lang, gospel) {
  const vivos = function (arr, lista) { return arr.filter(function (x) { return lista.indexOf(x[0]) !== -1; }); };
  return gospel
    ? { vivo: par(vivos(S.G_PROT, S.G_VIVOS), lang), prot: par(S.G_PROT, lang), acc: par(S.G_ACC, lang), ext: par(S.G_ACC, lang), tierno: par(S.G_TIERNO, lang), div: par(S.G_DIV, lang), inc: par(S.G_INC, lang) }
    : { vivo: par(vivos(S.PROT, S.VIVOS), lang), prot: par(S.PROT, lang), acc: par(S.ACC, lang), ext: par(S.EXT, lang), tierno: par(S.TIERNO, lang), div: par(S.DIV, lang), inc: par(S.INC, lang) };
}

function registro(o) {
  return Object.assign({ estado: 'pendiente', nota: '' }, o, { id: hash([o.subnicho, o.dominio || '', o.idioma, o.categoria, norm(o.texto)].join('|')).slice(0, 12) });
}

/* Genera TODOS los candidatos. opciones: { semilla, cupos } */
function generarTodo(U, opciones) {
  opciones = opciones || {}; const semilla = String(opciones.semilla || 'taller-pod-1');
  const out = []; const vistos = new Set();
  const push = function (o) { const k = [o.subnicho, o.dominio || '', o.idioma, norm(o.texto)].join('|'); if (vistos.has(k)) return false; vistos.add(k); out.push(registro(o)); return true; };

  Object.keys(U.subnichos).forEach(function (id) {
    if (id === 'gospel_es' || id === 'gospel_en') return; /* Gospel se genera aparte, por dominio y con símbolos bíblicos */
    const sn = U.subnichos[id];
    ['es', 'en'].forEach(function (lang) {
      const banco = sn[lang]; if (!banco.length) return;
      banco.forEach(function (t) { push({ subnicho: id, idioma: lang, categoria: 'solo', texto: t, origen: 'banco', estado: 'aprobado' }); });
      const anchors = uniq(banco.map(function (t) { return cabeza(t, lang); }).filter(Boolean));
      /* Con revisión: los combinados solo usan piezas aprobadas (las del Taller o las que alguien aprobó); nunca las rechazadas ni las sin revisar. */
      const bancoN = new Set(banco.map(norm)); const rev = opciones.revision;
      const anchorsOk = rev ? anchors.filter(function (a) { return bancoN.has(norm(a)) || rev.aprobados.has(id + '|' + lang + '|' + norm(a)); }) : anchors;
      const pools = poolsDe(lang, false); const cupos = Object.assign({}, CUPOS.general, opciones.cupos || {});
      anchors.filter(function (a) { return !banco.some(function (b) { return norm(b) === norm(a); }); }).slice(0, cupos.solo)
        .forEach(function (a) { push({ subnicho: id, idioma: lang, categoria: 'solo', texto: a, origen: 'combinador' }); });
      ['combinado', 'tierno', 'divertido', 'incomodo'].forEach(function (cat) {
        const r = rng(semilla + '|' + id + '|' + lang + '|' + cat); let n = 0; let intentos = 0;
        while (n < cupos[cat] && intentos < cupos[cat] * 30) {
          intentos++;
          const t = construir(cat, lang, anchorsOk, pools, r);
          if (t && palabras(t) <= 16 && push({ subnicho: id, idioma: lang, categoria: cat, texto: t, origen: 'combinador' })) n++;
        }
      });
    });
  });

  const usadosGospel = new Set();
  ['es', 'en'].forEach(function (lang) {
    const sid = 'gospel_' + lang; const pools = poolsDe(lang, true); const cupos = Object.assign({}, CUPOS.gospel, opciones.cuposGospel || {});
    Object.keys(U.gospel[lang]).forEach(function (dom) {
      const d = U.gospel[lang][dom];
      d.objetos.forEach(function (t) { push({ subnicho: sid, dominio: dom, idioma: lang, categoria: 'solo', texto: t, origen: 'banco', estado: 'aprobado', doctrinal: true }); });
      const PROHIBIDO_GOSPEL = /\b(cruz gigante|paloma|ángel|angel|dove|decreto|horóscopo|tarot|amuleto)\b/i; /* nunca como pieza de un combinado nuevo */
      const anchors = uniq(d.objetos.map(function (t) { return cabeza(t, lang); }).filter(Boolean)).filter(function (a) { return !PROHIBIDO_GOSPEL.test(a); });
      /* Divertido e incómodo de Gospel: frases completas, repartidas SIN repetir entre dominios. */
      ['divertido', 'incomodo'].forEach(function (cat) {
        const lista = par(cat === 'divertido' ? S.G_DIV_FULL : S.G_INC_FULL, lang); const r = rng(semilla + '|' + sid + '|' + dom + '|' + cat + '|full'); let n = 0; let intentos = 0;
        while (n < cupos[cat] && intentos < lista.length * 3) { intentos++; const t = pick(r, lista); if (!usadosGospel.has(lang + '|' + norm(t)) && push({ subnicho: sid, dominio: dom, idioma: lang, categoria: cat, texto: t, origen: 'combinador', doctrinal: true })) { usadosGospel.add(lang + '|' + norm(t)); n++; } }
      });
      ['combinado', 'tierno'].forEach(function (cat) {
        const r = rng(semilla + '|' + sid + '|' + dom + '|' + cat); let n = 0; let intentos = 0;
        while (n < cupos[cat] && intentos < cupos[cat] * 40) {
          intentos++;
          const t = construir(cat, lang, anchors, pools, r);
          if (t && palabras(t) <= 16 && push({ subnicho: sid, dominio: dom, idioma: lang, categoria: cat, texto: t, origen: 'combinador', doctrinal: true })) n++;
        }
      });
    });
  });
  return out;
}

const MINIMOS = { solo: 1, combinado: 6, tierno: 4, divertido: 3, incomodo: 4 };
/* Cobertura: para CADA mercado y CADA subnicho que ese mercado muestra, cuántos candidatos hay por categoría. */
function cobertura(U, regs) {
  const filas = []; const faltantes = [];
  Object.keys(U.mercados).forEach(function (m) {
    const lang = IDIOMA_MERCADO[m];
    U.mercados[m].forEach(function (sid) {
      const fila = { mercado: m, subnicho: sid, idioma: lang };
      CATEGORIAS.forEach(function (c) {
        fila[c] = regs.filter(function (x) { return x.subnicho === sid && x.idioma === lang && x.categoria === c; }).length;
        if (fila[c] < MINIMOS[c] && !(c === 'solo' && fila.solo > 0)) faltantes.push(m + ' · ' + sid + ' · ' + c + ' (' + fila[c] + ')');
      });
      filas.push(fila);
    });
  });
  return { filas: filas, faltantes: faltantes };
}

/* Formato del Editor de bancos: {"<subnicho>": [...objetos]} por mercado. Solo lo que NO está ya en el Taller. */
function exportarMercado(U, regs, mercado, opciones) {
  opciones = opciones || {}; const lang = IDIOMA_MERCADO[mercado]; const estados = opciones.incluirPendientes ? ['aprobado', 'pendiente'] : ['aprobado'];
  const out = {};
  U.mercados[mercado].forEach(function (sid) {
    const lista = regs.filter(function (x) { return x.subnicho === sid && x.idioma === lang && x.origen !== 'banco' && estados.indexOf(x.estado) !== -1; }).map(function (x) { return x.texto; });
    if (lista.length) out[sid] = uniq(lista);
  });
  return out;
}

module.exports = { ROOT, CATEGORIAS, IDIOMA_MERCADO, MINIMOS, cargarUniverso, generarTodo, cobertura, exportarMercado, norm, uniq, palabras, cabeza, hash };
