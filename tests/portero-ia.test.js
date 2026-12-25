/* Portero de la IA: las claves viven en Vercel, nunca en la página ni en las respuestas.
   Ejecutar: node tests/portero-ia.test.js */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const R = path.join(__dirname, '..'), lee = f => fs.readFileSync(path.join(R, f), 'utf8');
let n = 0; const fallos = []; const ok = (c, m) => { n++; if (!c) fallos.push(m); };
const CLAVE = 'AIzaSECRETA-de-prueba-123', TOKEN = 'token-de-sesion';
const portero = require(path.join(R, 'api/ia.js'));

let red, cuenta, usuario;
const resp = (status, j) => ({ ok: status >= 200 && status < 300, status, json: async () => j, text: async () => JSON.stringify(j) });
let arriba = () => resp(200, { candidates: [{ content: { parts: [{ text: '{"a":1}' }] } }] });
global.fetch = async (url, o) => { red.push({ url: String(url), o: o || {} });
  if (/\/auth\/v1\/user$/.test(url)) return o.headers.Authorization === 'Bearer ' + TOKEN && usuario ? resp(200, usuario) : resp(401, { msg: 'no' });
  if (/\/rpc\/ia_contar$/.test(url)) return cuenta === null ? resp(404, { message: 'no existe' }) : resp(200, JSON.parse(o.body).p_sumar ? ++cuenta : cuenta);
  return arriba(url, o); };
const entorno = x => { ['GEMINI_API_KEY', 'OPENROUTER_API_KEY', 'GROQ_API_KEY', 'IA_CORREOS', 'IA_TOPE_DIA'].forEach(k => delete process.env[k]); Object.assign(process.env, { GEMINI_API_KEY: CLAVE, IA_CORREOS: 'yo@prueba.com, Otra@prueba.com', IA_TOPE_DIA: '5' }, x || {}); Object.keys(x || {}).forEach(k => { if (x[k] === null) delete process.env[k]; }); };
async function llama(o) { red = []; const res = { statusCode: 200, h: {}, setHeader(k, v) { this.h[k.toLowerCase()] = v; }, end(t) { this.t = String(t || ''); } };
  const headers = Object.assign({}, o.sin ? {} : { authorization: 'Bearer ' + (o.token || TOKEN) }, o.headers); await portero({ method: o.method || 'POST', headers, body: o.body }, res);
  let j = {}; try { j = JSON.parse(res.t); } catch (e) { j = { roto: res.t }; } return { s: res.statusCode, j, t: res.t, h: res.h, ia: red.filter(x => !/supabase\.co/.test(x.url)) }; }
const pide = x => Object.assign({ proveedor: 'Gemini', modelo: 'gemini-3.5-flash-lite', cuerpo: { contents: [{ role: 'user', parts: [{ text: 'hola' }] }], generationConfig: { maxOutputTokens: 400 } } }, x || {});

(async () => {
  entorno(); cuenta = 0; usuario = { id: 'u1', email: 'YO@prueba.com', email_confirmed_at: '2026-12-23' };
  /* --- camino bueno --- */
  let r = await llama({ body: pide() });
  ok(r.s === 200 && r.j.candidates && r.ia.length === 1 && r.ia[0].o.headers['x-goog-api-key'] === CLAVE, 'no llama a la IA con la clave guardada: ' + r.s + ' ' + r.t);
  ok(r.ia[0].url === 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent' && !/key=/.test(r.ia[0].url), 'dirección o clave en la dirección: ' + r.ia[0].url);
  ok(!/token-de-sesion/.test(JSON.stringify(r.ia)), 'le manda la sesión de la persona al proveedor'); ok(/no-store/.test(r.h['cache-control'] || ''), 'respuesta cacheable'); ok(!r.h['access-control-allow-origin'], 'abre el portero a otras páginas');
  ok(cuenta === 1, 'no cuenta el pedido');
  /* --- quién entra --- */
  for (const [nombre, o, s, cod] of [['sin sesión', { sin: 1 }, 401, 'sesion'], ['sesión falsa', { token: 'otro' }, 401, 'sesion'], ['sesión con espacios', { headers: { authorization: 'Bearer a b' } }, 401, 'sesion']]) {
    for (const method of ['POST', 'GET']) { r = await llama(Object.assign({ body: pide(), method }, o)); ok(r.s === s && r.j.error && r.j.error.portero === cod && !r.ia.length, method + ' ' + nombre + ' → ' + r.s + ' ' + r.t.slice(0, 80)); } }
  usuario = { id: 'u2', email: 'intruso@prueba.com', email_confirmed_at: 'x' }; for (const method of ['POST', 'GET']) { r = await llama({ body: pide(), method }); ok(r.s === 403 && r.j.error.portero === 'correo' && !r.ia.length && !/yo@prueba/i.test(r.t), method + ': entra una cuenta que no está en la lista'); }
  usuario = { id: 'u3', email: 'otra@prueba.com' }; r = await llama({ body: pide() }); ok(r.s === 403 && !r.ia.length, 'entra un correo sin confirmar');
  usuario = { id: 'u1', email: 'yo@prueba.com', email_confirmed_at: 'x' };
  entorno({ IA_CORREOS: null }); r = await llama({ body: pide() }); ok(r.s === 503 && r.j.error.portero === 'falta-correos' && !r.ia.length, 'sin lista de correos deja pasar'); entorno({ IA_CORREOS: ' , ' }); r = await llama({ body: pide() }); ok(r.s === 503 && !r.ia.length, 'lista vacía deja pasar');
  /* --- tope --- */
  entorno(); cuenta = 5; r = await llama({ body: pide() }); ok(r.s === 429 && r.j.error.portero === 'tope' && !r.ia.length, 'pasa del tope diario'); cuenta = 4; r = await llama({ body: pide() }); ok(r.s === 200, 'corta antes del tope');
  cuenta = null; r = await llama({ body: pide() }); ok(r.s === 503 && r.j.error.portero === 'falta-contador' && !r.ia.length, 'sin contador deja pasar'); cuenta = 0;
  /* --- qué se puede pedir --- */
  for (const [nombre, b, s] of [['proveedor raro', pide({ proveedor: 'Otro' }), 400], ['__proto__', pide({ proveedor: '__proto__' }), 400], ['modelo con ruta', pide({ modelo: '../../v1/files' }), 400], ['modelo vacío', pide({ modelo: '' }), 400], ['sin cuerpo', undefined, 400], ['texto suelto', 'hola', 400], ['cuerpo vacío', pide({ cuerpo: {} }), 400]]) { cuenta = 0; r = await llama({ body: b }); ok(r.s === s && !r.ia.length && cuenta === 0, nombre + ' → ' + r.s + ' cuenta ' + cuenta); }
  r = await llama({ body: pide(), headers: { 'content-length': '9000000' } }); ok(r.s === 413 && !r.ia.length, 'acepta un pedido enorme'); r = await llama({ method: 'DELETE' }); ok(r.s === 405, 'método raro');
  r = await llama({ body: pide({ proveedor: 'Groq', modelo: 'openai/gpt-oss-20b', cuerpo: { messages: [{ role: 'user', content: 'x' }] } }) }); ok(r.s === 503 && r.j.error.portero === 'sin-clave' && !r.ia.length, 'proveedor sin clave guardada');
  entorno({ OPENROUTER_API_KEY: 'sk-or-secreta' }); const or = { messages: [{ role: 'user', content: 'x' }], max_tokens: 999999, temperature: 0.4, stream: true, models: ['caro/modelo'], model: 'caro/modelo' };
  arriba = () => resp(200, { choices: [{ message: { content: '{}' } }] });
  r = await llama({ body: pide({ proveedor: 'OpenRouter', modelo: 'openai/gpt-5', cuerpo: or }) }); ok(r.s === 400 && !r.ia.length, 'deja usar un modelo de pago en OpenRouter');
  r = await llama({ body: pide({ proveedor: 'OpenRouter', modelo: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free', cuerpo: or }) }); const env = JSON.parse(r.ia[0].o.body); ok(r.s === 200 && env.model.endsWith(':free') && !env.stream && !env.models && env.max_tokens <= 8192 && r.ia[0].o.headers.Authorization === 'Bearer sk-or-secreta', 'OpenRouter: cuela campos → ' + r.ia[0].o.body);
  /* --- nunca se ve la clave --- */
  entorno(); arriba = () => resp(400, { error: { message: 'API key ' + CLAVE + ' mala' } }); r = await llama({ body: pide() }); ok(r.s === 400 && r.t.indexOf(CLAVE) === -1 && /\*\*\*/.test(r.t), 'la clave sale en el error: ' + r.t);
  arriba = () => resp(200, { eco: CLAVE }); r = await llama({ body: pide() }); ok(r.t.indexOf(CLAVE) === -1, 'la clave sale en una respuesta buena');
  arriba = () => resp(403, { error: { message: 'x' } }); r = await llama({ body: pide() }); ok(r.s === 502 && r.j.error.portero === 'clave', 'clave mala se confunde con sesión caducada: ' + r.s);
  arriba = () => resp(404, { error: { message: 'modelo' } }); r = await llama({ body: pide() }); ok(r.s === 404 && !r.j.error.portero, 'el 404 del modelo no llega igual'); cuenta = 0; arriba = () => { throw new Error('caído ' + CLAVE); }; r = await llama({ body: pide() }); ok(r.s === 502 && r.t.indexOf(CLAVE) === -1, 'proveedor caído');
  arriba = () => resp(200, {}); cuenta = 3; r = await llama({ method: 'GET' }); ok(r.s === 200 && r.j.proveedores.join() === 'Gemini' && r.j.hoy === 3 && r.j.tope === 5 && cuenta === 3 && r.t.indexOf(CLAVE) === -1, 'estado: ' + r.t);

  /* --- la página --- */
  global.window = global; const ev = {}; global.addEventListener = (k, f) => { (ev[k] = ev[k] || []).push(f); }; global.dispatchEvent = e => { (ev[e.type] || []).forEach(f => f(e)); }; global.CustomEvent = function (t) { this.type = t; };
  global.document = { getElementById: () => null, querySelectorAll: () => [], readyState: 'loading', addEventListener() {}, createElement: () => ({ style: {} }) }; const mem = {}; global.localStorage = { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: k => { delete mem[k]; } }; global.POD_LS = global.localStorage;
  ['ia-client.js', 'portero-ia.js', 'ia-revisor.js'].forEach(f => vm.runInThisContext(lee('js/' + f), { filename: f }));
  let sesion = ''; global.PODSync = { token: async () => sesion }; let pedidos = []; let api = () => resp(200, { ok: true, proveedores: ['Gemini'], hoy: 1, tope: 200 });
  global.fetch = async (u, o) => { pedidos.push({ u: String(u), o: o || {} }); return api(u, o); };
  await PorteroIA.revisar(); ok(!getAISlots().some(s => s.key) && !pedidos.length && PorteroIA.estado().codigo === 'sesion', 'sin sesión no debe preguntar ni activar nada');
  sesion = TOKEN; await PorteroIA.revisar(); let sl = getAISlots(); ok(pedidos[0].u === '/api/ia' && pedidos[0].o.headers.Authorization === 'Bearer ' + TOKEN, 'no pregunta al portero con la sesión'); ok(sl.filter(s => s.key).map(s => s.provider).join() === 'Gemini', 'no activa solo lo que tiene clave: ' + JSON.stringify(sl)); ok(!/@portero/.test(JSON.stringify(mem)), 'guarda la marca en el navegador');
  pedidos = []; api = () => resp(200, { candidates: [{ content: { parts: [{ text: '{"x":1}' }] } }] }); const g = sl.filter(s => s.key)[0]; const d = await IAClient.chat(g, { user: 'hola', timeoutMs: 1000 });
  ok(IAClient.textOf('Gemini', d) === '{"x":1}' && pedidos.length === 1 && pedidos[0].u === '/api/ia', 'no pasa por el portero: ' + JSON.stringify(pedidos)); ok(!/@portero/.test(JSON.stringify(pedidos)), 'manda la marca como si fuera clave'); const b = JSON.parse(pedidos[0].o.body); ok(b.proveedor === 'Gemini' && b.modelo === g.model && b.cuerpo.contents, 'pedido mal armado');
  api = () => resp(429, { error: { message: 'Llegaste al tope de hoy.', portero: 'tope' } }); let e = null; try { await IAClient.chat(g, { user: 'x' }); } catch (x) { e = x; } ok(e && e.message === 'Llegaste al tope de hoy.' && e.portero === 'tope' && e.httpStatus === 429, 'el mensaje del portero no llega claro: ' + (e && e.message));
  pedidos = []; api = () => resp(200, {}); await IAClient.chat({ provider: 'Gemini', model: 'gemini-3.5-flash-lite', key: 'AIzaMIA' }, { user: 'x' }); ok(/generativelanguage/.test(pedidos[0].u) && pedidos[0].o.headers['x-goog-api-key'] === 'AIzaMIA', 'la clave pegada a mano deja de funcionar'); ok(!IAClient.headers('Gemini', '@portero')['x-goog-api-key'] && !IAClient.headers('Groq', '@portero').Authorization && IAClient.pistaClave('Gemini', '@portero') === '', 'la marca se trata como clave');
  api = () => ({ ok: false, status: 404, json: async () => { throw new Error('html'); } }); await PorteroIA.revisar(); ok(PorteroIA.estado().codigo === 'no-instalado' && !getAISlots().some(s => s.key), 'sin portero la página debe seguir como antes'); sesion = ''; api = () => resp(200, { ok: true, proveedores: ['Gemini'] }); await PorteroIA.revisar(); ok(!getAISlots().some(s => s.key), 'al cerrar sesión siguen activas');

  /* --- piezas en su sitio --- */
  ['taller-pasos.html', 'index.html'].forEach(h => { const t = lee(h); ok(t.indexOf('js/portero-ia.js') > t.indexOf('js/ia-client.js') && t.indexOf('js/ia-client.js') !== -1, h + ': no carga el portero'); }); ok(/token: /.test(lee('js/sync-supabase.js')) && (lee('js/sync-supabase.js').match(/avisarPortero\(\)/g) || []).length >= 4, 'la sesión no avisa al portero');
  const sql = lee('supabase-portero-ia.sql'); ok(/enable row level security/.test(sql) && /security definer/.test(sql) && /set search_path = ''/.test(sql) && /revoke all on function public\.ia_contar\(boolean\) from public, anon/.test(sql) && /revoke all on table public\.ia_uso from public, anon, authenticated/.test(sql) && !/service_role/.test(sql), 'contador sin cerrar'); ok(JSON.parse(lee('vercel.json')).functions['api/ia.js'].maxDuration >= 60, 'tiempo de espera');
  const src = lee('api/ia.js') + lee('js/portero-ia.js'); ok(!/service_role|console\.(log|error|warn)|AIza[0-9A-Za-z_-]{20}|sk-or-v1/.test(src), 'secreto o registro en el código');
  console.log((fallos.length ? 'FAIL' : 'PASS') + ' portero-ia (' + n + ')' + (fallos.length ? '\n - ' + fallos.join('\n - ') : '')); process.exit(fallos.length ? 1 : 0);
})().catch(e => { console.log('FAIL portero-ia', e); process.exit(1); });
