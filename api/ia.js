'use strict';
/* PORTERO DE LA IA (función de Vercel).
   Las claves viven en las variables de entorno de Vercel; la página nunca las recibe.
   Orden: sesión de Supabase → correo permitido → pedido válido → tope del día → IA.
   Si falta cualquier pieza, se cierra: nunca deja pasar «por si acaso».
   Variables: GEMINI_API_KEY, OPENROUTER_API_KEY, GROQ_API_KEY (las que tengas), IA_CORREOS, IA_TOPE_DIA (opcional, 200). */

/* Dirección y clave pública («publishable») del proyecto taller-pod: las mismas de js/sync-supabase.js. */
const SB_URL = 'https://cvusqmuufbxaqckaiuxk.supabase.co';
const SB_PUBLICA = 'sb_publishable_J6uI7YPJxBPoFXlpecMg5w_WTkV4sgx';
const MAX_BYTES = 4000000, MAX_SALIDA = 8192, ESPERA_IA = 55000, ESPERA_SB = 8000;

function salida(x, def) { const v = Number(x); return v > 0 ? Math.min(v, MAX_SALIDA) : def; }
function chat(modelo, c) {
  if (!Array.isArray(c.messages) || !c.messages.length) return null;
  const b = { model: modelo, messages: c.messages, max_tokens: salida(c.max_tokens, 2048), temperature: Number(c.temperature) || 0 };
  if (c.response_format && c.response_format.type === 'json_object') b.response_format = { type: 'json_object' };
  return b;
}
const PROVEEDORES = new Map([
  ['Gemini', { env: 'GEMINI_API_KEY', modelo: /^(gemini|gemma)[a-z0-9.-]{0,80}$/i,
    url: function (m) { return 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(m) + ':generateContent'; },
    cabecera: function (k) { return { 'x-goog-api-key': k }; },
    cuerpo: function (m, c) {
      if (!Array.isArray(c.contents) || !c.contents.length) return null;
      const g = c.generationConfig || {};
      return { contents: c.contents, generationConfig: { temperature: Number(g.temperature) || 0, maxOutputTokens: salida(g.maxOutputTokens, 2048), responseMimeType: 'application/json' } };
    } }],
  /* OpenRouter: solo modelos gratis. Es la misma regla de la página, pero aquí no se puede saltar. */
  ['OpenRouter', { env: 'OPENROUTER_API_KEY', modelo: /^[a-z0-9][a-z0-9._-]{0,60}\/[a-z0-9._-]{1,100}:free$/i,
    url: function () { return 'https://openrouter.ai/api/v1/chat/completions'; }, cabecera: function (k) { return { Authorization: 'Bearer ' + k, 'X-Title': 'Taller POD' }; }, cuerpo: chat }],
  ['Groq', { env: 'GROQ_API_KEY', modelo: /^[a-z0-9][a-z0-9._-]{0,60}(\/[a-z0-9._-]{1,100})?$/i,
    url: function () { return 'https://api.groq.com/openai/v1/chat/completions'; }, cabecera: function (k) { return { Authorization: 'Bearer ' + k }; }, cuerpo: chat }]
]);

function clave(p) { return String(process.env[p.env] || '').trim(); }
function tope() { const t = parseInt(process.env.IA_TOPE_DIA, 10); return t > 0 ? Math.min(t, 5000) : 200; }
function correos() { return String(process.env.IA_CORREOS || '').toLowerCase().split(/[\s,;]+/).filter(Boolean); }

function responder(res, estado, texto) {
  res.statusCode = estado;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.end(typeof texto === 'string' ? texto : JSON.stringify(texto));
}
function negar(res, estado, codigo, mensaje) { responder(res, estado, { error: { message: mensaje, portero: codigo } }); }

async function pedir(url, opciones, ms) {
  const c = new AbortController(), t = setTimeout(function () { c.abort(); }, ms);
  try { const r = await fetch(url, Object.assign({ signal: c.signal }, opciones)); return { status: r.status, ok: r.ok, texto: await r.text() }; } finally { clearTimeout(t); }
}
function leer(t) { try { return JSON.parse(t); } catch (e) { return null; } }

async function quien(token) {
  const r = await pedir(SB_URL + '/auth/v1/user', { headers: { apikey: SB_PUBLICA, Authorization: 'Bearer ' + token } }, ESPERA_SB);
  const u = r.ok ? leer(r.texto) : null;
  return u && u.id ? u : null;
}
/* Cuenta con la propia sesión de la persona (función ia_contar). null = el contador no está instalado o no responde. */
async function contar(token, sumar) {
  const r = await pedir(SB_URL + '/rest/v1/rpc/ia_contar', { method: 'POST', headers: { apikey: SB_PUBLICA, Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_sumar: sumar }) }, ESPERA_SB);
  const v = r.ok ? leer(r.texto) : null;
  return typeof v === 'number' ? v : null;
}
function cuerpoDe(req) { let b; try { b = req.body; } catch (e) { return null; } if (typeof b === 'string') b = leer(b); return b && typeof b === 'object' && !Array.isArray(b) ? b : null; }

module.exports = async function portero(req, res) {
  try {
    if (req.method !== 'GET' && req.method !== 'POST') return negar(res, 405, 'metodo', 'Ese pedido no se acepta.');
    if (Number(req.headers['content-length']) > MAX_BYTES) return negar(res, 413, 'tamano', 'La imagen o el texto es demasiado grande.');

    const m = /^Bearer ([A-Za-z0-9._-]+)$/.exec(String(req.headers.authorization || ''));
    const persona = m ? await quien(m[1]) : null;
    if (!persona) return negar(res, 401, 'sesion', 'Inicia sesión en «Sincronizar y guardar» para usar la IA.');
    const lista = correos();
    if (!lista.length) return negar(res, 503, 'falta-correos', 'Falta decirle al portero qué correo puede usar la IA (IA_CORREOS en Vercel).');
    if (!persona.email_confirmed_at || lista.indexOf(String(persona.email || '').toLowerCase()) === -1) return negar(res, 403, 'correo', 'Esta cuenta no tiene permiso para usar la IA.');

    if (req.method === 'GET') {
      const hoy = await contar(m[1], false);
      if (hoy === null) return negar(res, 503, 'falta-contador', 'Falta instalar el contador de pedidos en Supabase.');
      return responder(res, 200, { ok: true, proveedores: Array.from(PROVEEDORES.keys()).filter(function (k) { return clave(PROVEEDORES.get(k)); }), hoy: hoy, tope: tope() });
    }

    const b = cuerpoDe(req), p = b && PROVEEDORES.get(b.proveedor), modelo = String(b && b.modelo || '').replace(/^models\//, '');
    const cuerpo = p && p.modelo.test(modelo) && b.cuerpo && typeof b.cuerpo === 'object' ? p.cuerpo(modelo, b.cuerpo) : null;
    if (!cuerpo) return negar(res, 400, 'pedido', 'El pedido a la IA no es válido (proveedor, modelo o contenido).');
    const k = clave(p);
    if (!k) return negar(res, 503, 'sin-clave', 'No hay clave de ' + b.proveedor + ' guardada en Vercel.');

    const van = await contar(m[1], true);
    if (van === null) return negar(res, 503, 'falta-contador', 'Falta instalar el contador de pedidos en Supabase.');
    if (van > tope()) return negar(res, 429, 'tope', 'Llegaste al tope de hoy (' + tope() + ' pedidos). Mañana se reinicia.');

    let r;
    try { r = await pedir(p.url(modelo), { method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json' }, p.cabecera(k)), body: JSON.stringify(cuerpo) }, ESPERA_IA); }
    catch (e) { return e && e.name === 'AbortError' ? negar(res, 504, 'tarde', b.proveedor + ' tardó demasiado. Intenta otra vez.') : negar(res, 502, 'red', 'No se pudo hablar con ' + b.proveedor + '. Intenta otra vez.'); }
    const limpio = r.texto.split(k).join('***');
    if (r.ok) return leer(limpio) ? responder(res, 200, limpio) : negar(res, 502, 'red', b.proveedor + ' respondió algo que no se entiende.');
    if (r.status === 401 || r.status === 403) return negar(res, 502, 'clave', 'La clave de ' + b.proveedor + ' guardada en Vercel no sirve o no tiene permiso.');
    const j = leer(limpio);
    return responder(res, r.status, { error: { message: String(j && j.error && j.error.message || '').slice(0, 300) } });
  } catch (e) { return negar(res, 502, 'red', 'El portero no pudo responder. Intenta otra vez.'); }
};
