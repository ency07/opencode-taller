/* Security regressions for DOM status handling and browser API-key persistence.
   Static contract tests; they do not replace an end-to-end browser/XSS audit. */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
let checks = 0;
const failures = [];
function ok(cond, msg) { checks++; if (!cond) failures.push(msg); }

const analysis = fs.readFileSync(path.join(ROOT, 'js/ia-analisis.js'), 'utf8');
const reviewer = fs.readFileSync(path.join(ROOT, 'js/ia-revisor.js'), 'utf8');
const client = fs.readFileSync(path.join(ROOT, 'js/ia-client.js'), 'utf8');
const copy = fs.readFileSync(path.join(ROOT, 'js/copy-ia.js'), 'utf8');
const bankTool = fs.readFileSync(path.join(ROOT, 'herramienta-bancos.html'), 'utf8');
const promptBuilder = fs.readFileSync(path.join(ROOT, 'constructor-prompt.html'), 'utf8');
const validator = fs.readFileSync(path.join(ROOT, 'js/ia-validador.js'), 'utf8');
const motor = fs.readFileSync(path.join(ROOT, 'js/motor-nucleo.js'), 'utf8');
const markets = fs.readFileSync(path.join(ROOT, 'js/data-mercados.js'), 'utf8');
const audiences = fs.readFileSync(path.join(ROOT, 'js/data-audiencias.js'), 'utf8');

ok(/function tell\(msg\)[\s\S]*?statusEl\.textContent/.test(analysis), 'analysis status must render plain text');
ok(!/function tell\(msg\)[\s\S]*?statusEl\.innerHTML\s*=\s*msg/.test(analysis), 'analysis tell must not insert arbitrary message as HTML');
ok(/function renderBankPreview\(payload\)[\s\S]*?el\.replaceChildren\(\)/.test(analysis), 'bank preview must build a fresh DOM tree');
ok(/function renderBankPreview\(payload\)[\s\S]*?\.textContent\s*=\s*String\(value\)/.test(analysis), 'untrusted bank fields must be rendered as plain text');
const bankPreviewFn = (analysis.match(/function renderBankPreview\(payload\) \{[\s\S]*?\n  \}/) || [''])[0];
ok(!/innerHTML\s*=/.test(bankPreviewFn), 'bank preview must not inject imported JSON as HTML');
ok(/function proponerBanco\(tipo\)[\s\S]*?badge\.textContent\s*=/.test(analysis), 'bank proposal errors must be rendered as plain text');
const bankProposalFn = (analysis.match(/function proponerBanco\(tipo\) \{[\s\S]*?\n  \}/) || [''])[0];
ok(!/innerHTML\s*=/.test(bankProposalFn), 'bank proposal must not inject dynamic error text as HTML');
ok(/function drawAlternatives\(list, field\)[\s\S]*?button\.textContent\s*=\s*phrase/.test(copy), 'AI copy alternatives must be rendered as text nodes');
ok(!/function drawAlternatives\(list, field\)[\s\S]*?innerHTML\s*=/.test(copy), 'AI copy alternatives must not inject model output as HTML');
ok(/function escHtml\(value\)[\s\S]*?replace\(\/&\/g, '&amp;'\)[\s\S]*?replace\(\/<\/g, '&lt;'\)[\s\S]*?replace\(\/>\/g, '&gt;'\)[\s\S]*?replace\(\/\\\"\/g, '&quot;'\)[\s\S]*?replace\(\/'\/g, '&#39;'\)/.test(bankTool), 'bank prompt tool must escape all HTML-significant characters');
ok(/ui\.mercado\.innerHTML[\s\S]*?escHtml\(m\)[\s\S]*?escHtml\(POD_MARKETS\[m\]\.label\)/.test(bankTool), 'market option values and labels must be escaped');
ok(/ui\.mktInfo\.innerHTML[\s\S]*?escHtml\(mk\.label\)[\s\S]*?escHtml\(mk\.description/.test(bankTool), 'market information must escape dynamic labels and descriptions');
ok(/ui\.grupo\.innerHTML[\s\S]*?escHtml\(id\)[\s\S]*?escHtml\(GROUPS\[id\]\)/.test(bankTool), 'group options must escape values and labels');
ok(/ui\.region\.innerHTML[\s\S]*?escHtml\(r\.id\)[\s\S]*?escHtml\(r\.label/.test(bankTool), 'region options must escape values and labels');
ok(/ui\.familia\.innerHTML[\s\S]*?escHtml\(f\.id\)[\s\S]*?escHtml\(f\.nombre\)/.test(bankTool), 'family options must escape values and labels');
ok(/ui\.audiencia\.innerHTML[\s\S]*?escHtml\(id\)[\s\S]*?escHtml\(audLabel\(id\)\)/.test(bankTool), 'audience options must escape values and labels');
ok(/ui\.chips\.innerHTML[\s\S]*?escHtml\(t\)/.test(bankTool), 'market/family chips must escape dynamic text');
ok(/const mercado = escapeHtml\(h && h\.mercado\)/.test(promptBuilder), 'prompt history market must be escaped before HTML rendering');
ok(/value="\$\{escapeHtml\(key\)\}"/.test(promptBuilder) && /<strong>\$\{escapeHtml\(m\.label\)\}<\/strong>/.test(promptBuilder) && /<small>\$\{escapeHtml\(m\.desc\)\}<\/small>/.test(promptBuilder), 'prompt market selector must escape values, labels and descriptions');
ok(/const fecha = escapeHtml\(h && h\.fecha\)/.test(promptBuilder), 'prompt history date must be escaped before HTML rendering');
ok(/const safeId = Number\.isSafeInteger\(Number\(h && h\.id\)\)/.test(promptBuilder), 'persisted history IDs must be validated before inline action arguments');
ok(/const prompt = escapeHtml\(String\(h && h\.prompt \|\| ''\)\.substring\(0, 400\)\)/.test(promptBuilder), 'persisted prompt previews must be escaped after string normalization');
ok(/function tell\(msg\)[\s\S]*?statusEl\.textContent = String\(msg/.test(validator), 'vision validator status must render messages as plain text');
ok(!/function tell\(msg\)[\s\S]*?statusEl\.innerHTML/.test(validator), 'vision validator must not inject error messages as HTML');
ok(/const label = rec\.label_es \|\| rec\.label \|\| id;[\s\S]*?escHtml\(id\)[\s\S]*?escHtml\(label\)/.test(motor), 'creative territory selector must escape option values and labels');
ok(/\+ escHtml\(treatmentKey\) \+ ': '/.test(motor), 'card treatment label must be escaped before HTML rendering');
ok(/const label = labels\[id\] \|\| id;[\s\S]*?escHtml\(id\)[\s\S]*?escHtml\(label\)/.test(motor), 'print method selector must escape option values and labels');
ok(/escHtml\(umbralMsg \|\| '[^']*'\)/.test(motor), 'quality warning text must be escaped before HTML rendering regardless of its user-facing fallback copy');
ok(/Validación con fallos: ' \+ escHtml\(ev\.detalle\.join\(' · '\)\)/.test(motor), 'validation details must be escaped before HTML rendering');
ok(/const avisoHtml = \(aviso \? '[^\n]*escHtml\(aviso\)[\s\S]*?escHtml\(avisoObsoleto\)/.test(motor), 'prompt copy warnings must be escaped before HTML rendering');
ok(/function _escapeOptionHTML\(value\)[\s\S]*?replace\(\/&\/g, '&amp;'\)[\s\S]*?replace\(\/<\/g, '&lt;'\)[\s\S]*?replace\(\/>\/g, '&gt;'\)[\s\S]*?replace\(\/\\\"\/g, '&quot;'\)[\s\S]*?replace\(\/'\/g, '&#39;'\)/.test(markets), 'shared market option escaper must encode all HTML-significant characters');
ok(/getMarketOptionsHTML\([\s\S]*?_escapeOptionHTML\(id\)[\s\S]*?_escapeOptionHTML\(POD_MARKETS\[id\]\.label\)/.test(markets), 'market options must escape values and labels');
ok(/getRegionOptionsHTML\([\s\S]*?_escapeOptionHTML\(region\.id\)[\s\S]*?_escapeOptionHTML\(region\.label\)/.test(markets), 'region options must escape values and labels');
ok(/getLanguageOptionsHTML\([\s\S]*?_escapeOptionHTML\(id\)[\s\S]*?_escapeOptionHTML\(POD_LANGUAGES\[id\]\)/.test(markets), 'language options must escape values and labels');
ok(/getMarketplaceOptionsHTML\([\s\S]*?_escapeOptionHTML\(id\)[\s\S]*?_escapeOptionHTML\(POD_MARKETPLACES\[id\]\)/.test(markets), 'marketplace options must escape values and labels');
ok(/getSubnicheOptionsHTML\([\s\S]*?_escapeOptionHTML\(id\)[\s\S]*?_escapeOptionHTML\(label\)/.test(markets), 'subniche options must escape values and labels');
ok(/function _escapeAudienceOptionHTML\(value\)[\s\S]*?replace\(\/&\/g, '&amp;'\)[\s\S]*?replace\(\/<\/g, '&lt;'\)[\s\S]*?replace\(\/>\/g, '&gt;'\)[\s\S]*?replace\(\/\\\"\/g, '&quot;'\)[\s\S]*?replace\(\/'\/g, '&#39;'\)/.test(audiences), 'audience option escaper must encode all HTML-significant characters');
ok(/getAudienceSelectOptions\([\s\S]*?_escapeAudienceOptionHTML\(id\)[\s\S]*?_escapeAudienceOptionHTML\(getAudienceLabel\(id\) \+ suf\)/.test(audiences), 'audience options must escape values and labels');
ok(!analysis.includes('AIzaSyTESTCONNECTIVITY'), 'preflight must not contain a fake API key');
ok(!/generativelanguage\.googleapis\.com\/v1beta\/models\/[^'\n]*\?key=/.test(analysis), 'Gemini requests should not append API key to URL');
ok(client.includes('x-goog-api-key') && !analysis.includes('x-goog-api-key'),
  'Gemini key header must live only in shared ia-client (vision delegates, DEBT-011)');
ok(!/x-goog-api-key/.test(reviewer), 'reviewer must delegate Gemini auth to ia-client');
ok((analysis.match(/(?:IAClient|IC)\.chat\(/g) || []).length >= 3,
  'vision calls and connection test must go through the shared client');
ok(/function tellStatus\(msg\)[\s\S]*?st\.textContent\s*=\s*String\(msg/.test(reviewer), 'reviewer status must render plain text');
ok(!/function tellStatus\(msg\)[\s\S]*?st\.innerHTML\s*=/.test(reviewer), 'reviewer status must not use message as HTML');
ok(/var volatileKeys = \['', '', ''\]/.test(reviewer) && /function writeVolatileKeys\(slots\)/.test(reviewer), 'API keys must remain in volatile memory only');
ok(/LS\.setItem\(SLOTS_KEY, JSON\.stringify\(arr\.map\(function \(s\) \{ return Object\.assign\(\{\}, s, \{ key: '' \}\); \}\)\)\)/.test(reviewer), 'persistent provider settings must blank the key field');
ok(/hasPersistedKeys/.test(reviewer) && /key: ''/.test(reviewer), 'legacy persisted keys must be scrubbed on read');
ok(/NO las protege frente a XSS/.test(reviewer), 'UI must disclose that in-memory keys do not protect against XSS');
ok(!/sessionStorage\.setItem\(['"]pod2_ai_session_keys/.test(reviewer), 'API keys must never be written to sessionStorage');
ok(/removeItem\('pod2_ai_session_keys'\)/.test(reviewer), 'legacy session-stored API keys must be purged');
ok(/backend\/proxy/.test(reviewer), 'UI must direct shared server secrets to a backend proxy');


const editor = fs.readFileSync(path.join(ROOT, 'editor-bancos.html'), 'utf8');
const sync = fs.readFileSync(path.join(ROOT, 'js/sync-supabase.js'), 'utf8');
const sql = fs.readFileSync(path.join(ROOT, 'supabase-sync.sql'), 'utf8');
ok(/function escHtml\(value\)[\s\S]*?replace\(\/&\/g, '&amp;'\)[\s\S]*?replace\(\/>\/g, '&gt;'\)/.test(editor), 'editor must fully escape bank labels and names');
ok(/function safeTemplateImage\(value\)[\s\S]*?data:image/.test(editor), 'template image sources must be restricted to supported image data URLs');
ok(editor.includes('escHtml(t.nombre)') && editor.includes('escHtml(b.name)'), 'template and bank names must be escaped before HTML rendering');
ok(/Array\.isArray\(b\.objects\) \? b\.objects\.length : 0/.test(editor) && /Array\.isArray\(b\.phrases\) \? b\.phrases\.length : 0/.test(editor), 'persisted bank counts must be type-checked before HTML rendering');
ok(/markets\[id\]\.label/.test(editor) && /escHtml\(markets\[id\]\.label\)/.test(editor) && /escHtml\(id\).*escHtml\(label\)/s.test(editor), 'market and seasonal subniche options must escape values and labels');
ok(/changeLink\.textContent = 'Cambiar'/.test(analysis) && /option\.textContent = String\(b\.name/.test(analysis), 'analysis UI must render template and bank names as text');
ok(/Sin el revisor no existe almacén de claves/.test(analysis), 'vision fallback must not read API keys from Web Storage');
ok(!/fetch\(ep\(s\.provider, s\.model\) \+ '\?key=/.test(reviewer), 'reviewer Gemini requests must not put API keys in URLs');
ok(/using \(\(select auth\.uid\(\)\) = user_id\)/.test(sql), 'Supabase read policy must restrict rows to authenticated owner');
ok(/with check \(\(select auth\.uid\(\)\) = user_id\)/.test(sql), 'Supabase insert/update policy must enforce authenticated owner');
ok(/enable row level security/.test(sql) && /revoke all on table public\.pod_project_sync from [^;]*anon/.test(sql), 'Supabase sync table must enable RLS and revoke anon privileges');
ok(!/service_role/i.test(sync.match(/var DEFAULT_CFG = \{[\s\S]*?\n  \};/)?.[0] || ''), 'Supabase client defaults must not contain service_role credentials');
ok(/if \(!user\) throw new Error\('Inicia sesión antes de sincronizar\.'\)/.test(sync), 'sync must require an authenticated user');
ok(/\.eq\('user_id', user\.id\)/.test(sync), 'sync reads must be scoped to the authenticated user id');
ok(/if \(q\.error\) throw q\.error/.test(sync) && /if \(up\.error\) throw up\.error/.test(sync), 'sync must stop on database read/write errors');
ok(/mergeMemoryObjects\(localPayload, remotePayload\)/.test(sync), 'sync must use the explicit memory merge routine when available');
ok(/\.eq\('updated_at', q\.data\.updated_at\)/.test(sync) && /if \(!up\.data\)/.test(sync), 'sync must reject stale concurrent updates instead of overwriting cloud changes');
ok(/\.from\('pod_project_sync'\)\.insert\(nextRow\)/.test(sync) && /up\.error\.code === '23505'/.test(sync), 'first-sync race must fail safely when another device creates the row first');


ok(/function getGeminiSlot\(\)[\s\S]*?return null/.test(analysis), 'legacy Gemini helper must not retrieve keys from Web Storage');
ok(/function getVisionSlots\(\)[\s\S]*?window\.getAISlots\(\)[\s\S]*?return \[\]/.test(analysis), 'vision slots must be sourced only from the in-memory reviewer');
ok(!/sessionStorage/.test(analysis), 'vision module must not read API keys from sessionStorage');
ok(/_escapeOptionText\(r\.id\)/.test(analysis) && /_escapeOptionText\(r\.label\)/.test(analysis), 'region option values and labels must be escaped');
ok(/function _subnicheOptions\(ids\)[\s\S]*?_escapeOptionText\(id\)[\s\S]*?_escapeOptionText\(label\)/.test(analysis), 'subniche option values and labels must be escaped');
ok(/_escapeOptionText\(a\)/.test(analysis) && /_escapeOptionText\(label\)/.test(analysis), 'audience option values and labels must be escaped');
ok(/Auto — según ' \+ _escapeOptionText\(marketId\) \+ ' \+ ' \+ _escapeOptionText\(effRegion\)/.test(analysis), 'market and region context must be escaped in the automatic audience option');
ok(/_escapeOptionText\(id\)[\s\S]*?_escapeOptionText\(langs\[id\]\)/.test(analysis), 'language selector values and labels must be escaped');
ok(!/el\.innerHTML\s*=\s*['"]Template activo:/.test(analysis), 'template hint must not interpolate persistent template data into HTML');
ok(/\.replace\(/.test(reviewer.match(/function escA\(s\)[\s\S]*?\n  }/)?.[0] || '') && /replace\(\/</.test(reviewer), 'reviewer HTML attribute escaping must include angle brackets');

// [claude/correcciones-auditoria] La versión fija ahora se sirve desde el proyecto (js/vendor), sin CDN.
ok(/s\.src = 'js\/vendor\/supabase-js-2\.119\.0\.umd\.js'/.test(sync) && !/cdn\.jsdelivr\.net/.test(sync), 'Supabase browser SDK must use a fixed, self-hosted release (no floating tag, no CDN)');

const passed = failures.length === 0;
console.log((passed ? 'PASS' : 'FAIL') + ' security-regression (' + checks + ' aserciones, ' + failures.length + ' fallos)');
failures.forEach(function (f) { console.error(' - ' + f); });
// Preserve assertion diagnostics in CI logs before Node exits.
process.exitCode = passed ? 0 : 1;
