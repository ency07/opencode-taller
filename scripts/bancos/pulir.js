#!/usr/bin/env node
/* PASO 2 — Un modelo (que NO es Claude) revisa los candidatos: los deja, los corrige o los descarta.
   Uso:
     node scripts/bancos/pulir.js --proveedor groq     (necesita la variable GROQ_API_KEY)
     node scripts/bancos/pulir.js --proveedor ollama   (necesita Ollama corriendo en tu PC)
     node scripts/bancos/pulir.js --proveedor simular  (sin IA: solo prueba que todo el tubo funciona)
   Opciones: --max 200  --lote 20  --categoria tierno  --subnicho pets  --modelo nombre
   Se puede cortar y volver a correr: guarda después de cada lote y solo toca lo 'pendiente'.
   Estados: pendiente → aprobado | rechazado.  Lo doctrinal (Gospel) queda en 'por_revisar' para que lo veas tú. */
'use strict';
const fs = require('fs'); const path = require('path');
const L = require('./lib.js');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > -1 ? process.argv[i + 1] : d; };
const MAESTRO = path.join(L.ROOT, 'bancos-generados', 'maestro.json');
const proveedor = arg('proveedor', ''); const MAX = parseInt(arg('max', '200'), 10); const LOTE = parseInt(arg('lote', '20'), 10);
const PAUSA = proveedor === 'groq' ? 2300 : 0; /* la capa gratuita de Groq permite ~30 pedidos por minuto */

const DOC_REGLAS = 'Es contenido cristiano: descarta lo que sugiera prosperidad mágica, decretos, ángeles como centro, santos mediadores, esoterismo o burla irreverente. Evita cruz gigante y paloma como cliché.';
function instrucciones(lang, lote) {
  const tonos = { solo: 'un objeto solo, concreto y dibujable', combinado: 'dos o tres elementos coherentes entre sí', tierno: 'ternura suave', divertido: 'humor visual claro', incomodo: 'tensión que inquieta sin gore ni violencia explícita' };
  const cab = lang === 'es'
    ? 'Eres curador de ideas para estampar en camisetas. Para cada frase decide: "ok" (se deja igual), "reescribir" (mismo sentido, corrige gramática, género y sentido, máx. 14 palabras) o "descartar" (no se puede dibujar, no tiene gracia ni tensión, es confusa, ofensiva o cliché). Debe poder dibujarse como UNA imagen, sin texto escrito dentro.'
    : 'You curate ideas for t-shirt art. For each line decide: "ok" (keep), "rewrite" (same meaning, fix grammar and sense, max 14 words) or "discard" (not drawable, no charm or tension, confusing, offensive or cliché). It must be drawable as ONE image, with no written text inside.';
  const resp = 'Responde SOLO con un arreglo JSON: [{"i":0,"d":"ok|reescribir|descartar","t":"texto final"}]. Usa "d":"rewrite"/"discard" en inglés si la frase está en inglés.';
  return cab + '\n' + resp + '\n' + lote.map((r, i) => i + '. [' + r.categoria + ': ' + tonos[r.categoria] + (r.doctrinal ? '; ' + DOC_REGLAS : '') + '] ' + r.texto).join('\n');
}

async function modelo(prompt) {
  if (proveedor === 'groq') {
    const key = process.env.GROQ_API_KEY; if (!key) throw new Error('Falta la variable GROQ_API_KEY');
    for (let intento = 0; intento < 3; intento++) {
      const r = await fetch('https://api.groq.com/openai/v1/chat/completions', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
        body: JSON.stringify({ model: arg('modelo', process.env.GROQ_MODEL || 'llama-3.3-70b-versatile'), temperature: 0.2, messages: [{ role: 'user', content: prompt }] }) });
      if (r.status === 429) { await new Promise((x) => setTimeout(x, 8000 * (intento + 1))); continue; }
      if (!r.ok) throw new Error('Groq respondió ' + r.status + ': ' + (await r.text()).slice(0, 200));
      return (await r.json()).choices[0].message.content;
    }
    throw new Error('Groq sigue limitando el uso: espera unos minutos y vuelve a correr (retoma donde quedó).');
  }
  if (proveedor === 'ollama') {
    const r = await fetch((process.env.OLLAMA_URL || 'http://localhost:11434') + '/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: arg('modelo', process.env.OLLAMA_MODEL || 'llama3.1:8b'), stream: false, options: { temperature: 0.2 }, messages: [{ role: 'user', content: prompt }] }) });
    if (!r.ok) throw new Error('Ollama respondió ' + r.status + '. ¿Está corriendo? (ollama serve)');
    return (await r.json()).message.content;
  }
  /* simular: criterio mecánico para probar el tubo sin IA */
  const lineas = prompt.split('\n').filter((l) => /^\d+\. \[/.test(l));
  return JSON.stringify(lineas.map((l, i) => { const t = l.replace(/^\d+\. \[[^\]]*\] /, ''); const dup = /\b(\w{4,})\b.*\b\1\b/i.test(t); return { i: i, d: dup ? 'descartar' : 'ok', t: t }; }));
}

function parsear(txt) {
  const m = String(txt).match(/\[[\s\S]*\]/); if (!m) throw new Error('El modelo no devolvió un arreglo JSON');
  return JSON.parse(m[0]);
}

(async function () {
  if (!['groq', 'ollama', 'simular'].includes(proveedor)) { console.error('Indica --proveedor groq | ollama | simular'); process.exit(2); }
  const maestro = JSON.parse(fs.readFileSync(MAESTRO, 'utf8'));
  let cola = maestro.filter((r) => r.estado === 'pendiente' && (!arg('categoria') || r.categoria === arg('categoria')) && (!arg('subnicho') || r.subnicho === arg('subnicho')));
  cola = cola.slice(0, MAX);
  console.log('Por revisar en esta tanda:', cola.length, '(proveedor ' + proveedor + ')');
  let hechos = 0; let rech = 0; let reesc = 0;
  for (let i = 0; i < cola.length; i += LOTE) {
    const lote = cola.slice(i, i + LOTE); const lang = lote[0].idioma;
    const mismo = lote.filter((r) => r.idioma === lang); /* un idioma por lote */
    let res; try { res = parsear(await modelo(instrucciones(lang, mismo))); } catch (e) { console.error('Lote ' + (i / LOTE + 1) + ' falló: ' + e.message); fs.writeFileSync(MAESTRO, JSON.stringify(maestro, null, 1)); process.exit(1); }
    res.forEach((x) => {
      const r = mismo[x.i]; if (!r) return; const d = String(x.d || '').toLowerCase();
      if (/descart|discard/.test(d)) { r.estado = 'rechazado'; rech++; }
      else { if (/reescri|rewrite/.test(d) && x.t && L.palabras(x.t) <= 16) { r.texto = String(x.t).trim(); reesc++; } r.estado = r.doctrinal ? 'por_revisar' : 'aprobado'; }
      r.revisado_por = proveedor; hechos++;
    });
    fs.writeFileSync(MAESTRO, JSON.stringify(maestro, null, 1));
    process.stdout.write('\r' + Math.min(i + LOTE, cola.length) + '/' + cola.length);
    if (PAUSA) await new Promise((x) => setTimeout(x, PAUSA));
  }
  console.log('\nListo. Revisados: ' + hechos + ' · reescritos: ' + reesc + ' · rechazados: ' + rech);
  const est = {}; maestro.forEach((r) => { est[r.estado] = (est[r.estado] || 0) + 1; }); console.log(JSON.stringify(est));
})();
