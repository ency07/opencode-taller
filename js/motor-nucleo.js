'use strict';

/* ============================================================
   MOTOR NÚCLEO — Orquestación Multi-Mercado POD
   Integra: mercados, audiencias, bancos, estilos, productos, memoria.
   Genera prompt denso con locks, anti-repetición y reglas legales.
   NO contiene datos. Solo lógica de orquestación.
   ============================================================ */

/* --- Referencias a módulos externos (cargados antes) --- */
const _MARKETS = typeof POD_MARKETS !== 'undefined' ? POD_MARKETS : {};
const _AUD_PROFILES = typeof AUD_PROFILES !== 'undefined' ? AUD_PROFILES : {};
const _AUD_NAMES = typeof AUD_NAMES !== 'undefined' ? AUD_NAMES : Object.keys(_AUD_PROFILES);
const _SUBNICHES = typeof POD_SUBNICHES !== 'undefined' ? POD_SUBNICHES : {};
const _ESTILOS_LIST = typeof ESTILOS_LIST !== 'undefined' ? ESTILOS_LIST : [];
const _STYLE_POOLS = typeof STYLE_POOLS !== 'undefined' ? STYLE_POOLS : {};
const _STYLE_CANDIDATES = typeof STYLE_CANDIDATES !== 'undefined' ? STYLE_CANDIDATES : {};
const _STYLE_COLOR_PREF = typeof STYLE_COLOR_PREF !== 'undefined' ? STYLE_COLOR_PREF : {};
const _STYLE_TIPO_PREF = typeof STYLE_TIPO_PREF !== 'undefined' ? STYLE_TIPO_PREF : {};
const _COLOR_FAMILIES = typeof COLOR_FAMILIES !== 'undefined' ? COLOR_FAMILIES : {};
const _COLOR_MODES = typeof COLOR_MODES !== 'undefined' ? COLOR_MODES : [];
const _HEX_DE_PALETA = typeof HEX_DE_PALETA !== 'undefined' ? HEX_DE_PALETA : {};
const _LAYOUTS = typeof LAYOUTS !== 'undefined' ? LAYOUTS : [];
const _TIPOS = typeof TIPOS !== 'undefined' ? TIPOS : [];
const _TRATAMIENTOS = typeof TRATAMIENTOS !== 'undefined' ? TRATAMIENTOS : [];
const _FORMAS = typeof FORMAS !== 'undefined' ? FORMAS : [];
const _INTEGRACION = typeof INTEGRACION !== 'undefined' ? INTEGRACION : [];
const _INTEGRACION_ABSTRACT = [
  'la tipografía y los módulos geométricos se responden mutuamente: ritmo, escala, contraform y silueta sin añadir objetos',
  'el texto ocupa el espacio negativo de la composición autorizada y dibuja su contorno',
  'texto y representación autorizada comparten una línea gráfica: donde termina un trazo empieza una letra',
  'la tipografía acompaña la representación con repetición, angulación y densidad, sin reemplazar el dibujo',
  'la jerarquía se resuelve con escala, peso, espacio negativo y cortes tipográficos, sin añadir objetos'
];
const _POOLS = typeof POOLS !== 'undefined' ? POOLS : {};
const _PRODUCT_BIAS = typeof PRODUCT_BIAS !== 'undefined' ? PRODUCT_BIAS : {};
const _PLACEMENT = typeof PLACEMENT !== 'undefined' ? PLACEMENT : {};
const _PRODUCT_RULES = typeof PRODUCT_RULES !== 'undefined' ? PRODUCT_RULES : {};
const _PRODUCT_TECHNICAL = typeof PRODUCT_TECHNICAL !== 'undefined' ? PRODUCT_TECHNICAL : {};
const _GET_PRODUCT_TECHNICAL = typeof getProductTechnical === 'function' ? getProductTechnical : null;
const _SATURACION = typeof SATURACION !== 'undefined' ? SATURACION : {};
const _OBJECT_BANK_COMMON = typeof OBJECT_BANK_COMMON !== 'undefined' ? OBJECT_BANK_COMMON : [];
const _OBJECT_BANK_COMMON_EN = typeof OBJECT_BANK_COMMON_EN !== 'undefined' ? OBJECT_BANK_COMMON_EN : [];
const _TEXTO_FALLBACK_SECULAR = typeof TEXTO_FALLBACK_SECULAR !== 'undefined' ? TEXTO_FALLBACK_SECULAR : {};
const _CONTACT_TREATMENT_ORDER = { A: 'HEAVY', B: 'SOFT', C: 'MODERN' };
/* Catálogo de territorios creativos (Fase 1 — datos; integración motor en Fase 4). */
const _CREATIVE_TERRITORIES = typeof POD_CREATIVE_TERRITORIES !== 'undefined' ? POD_CREATIVE_TERRITORIES : {};

/* Pool de respaldo de técnicas de ilustración (para estilos sin tecnica en STYLE_POOLS).
   Basado en data-tecnicas.js / PODCreativeCatalogs.techniques.illustrationTechniques. */
const _ILLUSTRATION_TECHNIQUES_FALLBACK = [
  'grabado a buril con tramas',
  'manchado acuoso',
  'caligráfico de un solo trazo',
  'stencil urbano con bordes duros',
  'halftone de puntos y contornos gruesos',
  'acuarela suelta con reserva de papel',
  'tinta lavada oriental (sumi-e)',
  'boceto de cuaderno imperfecto',
  'grabado en linóleo de alto contraste',
  'talla en madera con marca de gubia',
  'collage de recortes superpuestos',
  'papercraft con capas y sombra',
  'airbrush con degradados suaves',
  'blueprint técnico sobre azul',
  'fotomontaje Dada con un acento de color',
  'pixel art con retícula visible',
  'risograph de dos tintas desregistradas',
  'tatuaje old school con línea gruesa',
  'foil stamp metálico con relieve',
  'puff print con tinta expandida',
  'barroco ornamental con talla dorada',
  'vaporwave con pasteles ácidos',
  'photomontage con fotografía B/N recortada',
  'Kids storybook con formas amables'
];

/* --- Helpers de memoria (de memoria-local.js) --- */
const _memGetJSON = typeof getJSON === 'function' ? getJSON : function () { return null; };
const _memSetJSON = typeof setJSON === 'function' ? setJSON : function () { return false; };
const _memKey = typeof memKey === 'function' ? memKey : function (p) { return 'POD2|' + (p || []).join('|'); };
const _loadLocks = typeof loadLocks === 'function' ? loadLocks : function () { return { estilo: { A: 'Auto', B: 'Auto', C: 'Auto' }, audiencia: { A: 'Auto', B: 'Auto', C: 'Auto' }, jerarquia: { A: 'Auto', B: 'Auto', C: 'Auto' }, layout: { A: 'Auto', B: 'Auto', C: 'Auto' } }; };
const _saveLocks = typeof saveLocks === 'function' ? saveLocks : function () { };
const _setLockValue = typeof setLockValue === 'function' ? setLockValue : function () { };
const _loadPatternMemory = typeof loadPatternMemory === 'function' ? loadPatternMemory : function () { return []; };
const _recordPattern = typeof recordPattern === 'function' ? recordPattern : function () { };
const _findPatternConflicts = typeof findPatternConflicts === 'function' ? findPatternConflicts : function () { return { ok: true, conflicts: [], maxMatches: 0 }; };
/* --- Objetos religiosos: fuera de Gospel el prompt prohíbe lo doctrinal, así que los bancos de fábrica
   no deben proponerlo. Excepción: el subnicho Fe popular, salvo con la marca laica.
   No toca lo que escribe el usuario ni su banco personal. --- */
const _OBJETO_RELIGIOSO = /(^|[^a-z])(cross(?![a-z-])|church|tomb|altar|chapel|bible|angel(es)?|halo|rosary|cruz|cruces|iglesia|tumba vacia|capilla|biblia|aureola|virgen|santo|santos|divino nino|rosario|exvoto|milagr[a-z]+|procesion|romeria|senor de los milagros)(?![a-z])/;
function _admiteReligioso(subId) {
  if (isGospelMarket()) return true;
  if (subId !== 'fe_popular_col') return false;
  const p = typeof getBrandProfile === 'function' ? getBrandProfile(_activeBrandId()) : null;
  return !(p && p.doctrine === false);
}
function _filtrarReligiosos(lista, subId) {
  if (_admiteReligioso(subId)) return lista || [];
  return (lista || []).filter(function (x) { return !_OBJETO_RELIGIOSO.test(_normalizeTxt(x)); });
}
/* --- fin objetos religiosos --- */
/* En Fe popular (no laica) el prompt no puede prohibir lo que el propio banco propone. */
function _devocionPopular() {
  if (isGospelMarket()) return false;
  return _admiteReligioso(subnicheForDominio(dominioEfectivo()) || effectiveSubniche());
}

/* Objetos candidatos = banco personal (editable) + bancos generados aprobados (capa de solo lectura, js/banco-generado.js). */
const _getPersonalObjects = function (market, id) {
  let out = typeof getPersonalObjects === 'function' ? (getPersonalObjects(market, id) || []) : [];
  if (typeof getBancoGenerado === 'function') {
    const gen = getBancoGenerado(market, id) || [];
    out = out.concat(typeof _filtrarReligiosos === 'function' ? _filtrarReligiosos(gen, id) : gen);
  }
  return out;
};
const _addUsedObjects = typeof addUsedObjects === 'function' ? addUsedObjects : function () { };
const _makeUsedKey = typeof makeUsedKey === 'function' ? makeUsedKey : function () { return ''; };
const _pickConceptFresh = typeof pickFresh === 'function' ? pickFresh : function (list) { return _pick(list); };
const _makeHistoryKey = typeof makeHistoryKey === 'function' ? makeHistoryKey : function () { return ''; };
const _loadSetHistory = typeof loadSetHistory === 'function' ? loadSetHistory : function () { return { history: [], usedObjects: [], prevPicks: null }; };
const _saveSetHistory = typeof saveSetHistory === 'function' ? saveSetHistory : function () { };
const _confirmDestructive = typeof confirmDestructive === 'function' ? confirmDestructive : function () { return window.confirm(arguments[0]); };

/* --- Utilidades internas --- */
function _pick(arr) {
  if (!arr || !arr.length) return '';
  return arr[Math.floor(Math.random() * arr.length)];
}

function _pickDistinct(keys, pool) {
  const shuffled = (pool || []).slice().sort(function () { return Math.random() - 0.5; });
  const out = {};
  const used = new Set();
  keys.forEach(function (k) {
    const available = shuffled.filter(function (x) { return !used.has(x); });
    const pick = available.length ? available[0] : shuffled[0] || '';
    out[k] = pick;
    used.add(pick);
  });
  return out;
}

function _getStyleBase(s) {
  return String(s || '').split(' × ')[0].trim();
}

function _matchesPreference(preferences, value) {
  return (preferences || []).some(function (pref) {
    return String(value || '').startsWith(String(pref));
  });
}
function _mergePreferenceLists() {
  return Array.from(new Set([].concat.apply([], arguments).filter(Boolean)));
}

function _hexScheme(palStr, mode) {
  if (typeof hexScheme === 'function') return hexScheme(palStr, mode);
  const sw = _HEX_DE_PALETA[palStr] || ['#14141A', '#3E424A', '#8A8578', '#F2ECDD'];
  return { bg: sw[0], dom: sw[1], acc: sw[2], ink: sw[3] };
}

/* --- Estado global del motor --- */
let MOTOR_STATE = {
  market: 'global_en',
  brand: 'auto',
  language: 'auto',
  marketplace: 'generic',
  region: 'global',
  subniche: 'auto',
  product: 'CAMISETA SOFT',
  serie: '',
  concept: '',
  message: '',
  allowAutoCopy: true, // Gospel ES: copy derivado del concepto, salvo desactivación explícita.
  support: '',
  audienceSet: 'Auto',
  audienceMulti: 'no',
  aestheticPreference: 'auto',
  dominio: 'auto',
  dominioDetectado: 'auto',
  domImagen: 'Auto',
  workflowMode: 'explore',
  explorationBrief: null,
  groupMode: 'distintos',
  objectMode: 'simple',
  designMode: 'contacto',
  repeatType: 'medio salto',
  fmtDense: true,
  fmtCompacto: false,
  variationOptions: {
    simbolo: 'sustituir',
    textos: 'conservar_palabras',
    paleta: 'renovar',
    esencia: ''
  },
  capApplication: 'auto',
  displateGenre: 'auto',
  artistHand: 'auto', richness: 'auto', container: 'auto', typoIntegration: 'auto', vectorMode: 'auto', paraphraseTone: 'auto', microTextMode: 'auto', capas: 'auto', tipoDiseno: 'auto', presetTaller: '',
  stampSide: 'auto',
  stampSize: 'estandar',
  printMethod: 'auto',
  imageReference: null,
  imageAnalysis: null,
  /* --- Territorio creativo (P3) --- */
  creativeTerritory: 'auto',
  visualIdentity: null,
  decisionMode: 'assisted',
  /* --- Motivo visual principal por ficha (AUTO / PERSONALIZAR) --- */
  motivoVisual: { A: 'auto', B: 'auto', C: 'auto' },
  motivoVisualPersonalizado: { A: '', B: '', C: '' }
};

const K = ['A', 'B', 'C'];
const N = ['01A', '01B', '01C'];

/* --- Tratamiento por ficha: el usuario decide ---
   Por defecto (Auto) rige el orden de la serie 01A HEAVY · 01B SOFT · 01C MODERN.
   Si el usuario fija el tratamiento de una o más fichas, esas se respetan y las
   demás reciben los tratamientos que quedan libres, de modo que el set conserve
   los tres. Devuelve null cuando no hay ningún bloqueo válido. */
function _treatmentOrderFromLocks() {
  const valid = ['HEAVY', 'SOFT', 'MODERN'];
  const locks = ((_resolveLocks() || {}).tratamiento) || {};
  const out = {};
  const used = [];
  K.forEach(function (c) {
    const l = String(locks[c] || '').trim().toUpperCase();
    if (valid.indexOf(l) !== -1) { out[c] = l; used.push(l); }
  });
  if (!used.length) return null;
  const rest = valid.filter(function (t) { return used.indexOf(t) === -1; });
  K.forEach(function (c) { if (!out[c]) out[c] = rest.shift() || _CONTACT_TREATMENT_ORDER[c]; });
  return out;
}

/* --- Marca activa: selección explícita o asignación segura por mercado --- */
function _activeBrandId() {
  const selected = String((MOTOR_STATE && MOTOR_STATE.brand) || 'auto').trim();
  if (selected === 'BERESHITH_CO' || selected === 'CrossLampCo' || selected === 'TOBE_DEPT') return selected;
  const market = String((MOTOR_STATE && MOTOR_STATE.market) || '').trim();
  if (['colombia', 'global_es', 'gospel_es', 'latam', 'spain', 'diaspora_col'].indexOf(market) !== -1) return 'BERESHITH_CO';
  if (market === 'gospel_en') return 'CrossLampCo';
  if (market === 'global_en' || market === 'anglo') return 'TOBE_DEPT';   /* inglés laico */
  return 'UNBRANDED';
}

/* --- Aviso (no bloquea) cuando la marca elegida no encaja con el mercado --- */
function _actualizarAvisoMarca() {
  try {
    const el = document.getElementById('brandWarn');
    if (!el || typeof brandMarketWarning !== 'function') return;
    const sel = String((MOTOR_STATE && MOTOR_STATE.brand) || 'auto');
    const msg = (sel === 'auto') ? '' : brandMarketWarning(sel, MOTOR_STATE.market);
    el.textContent = msg;
    el.style.display = msg ? '' : 'none';
  } catch (e) { /* sin efecto */ }
}

/* --- Sincronización mínima del contexto de locks --- */
function syncContext() {
  const marketEl = document.getElementById('market');
  const regionEl = document.getElementById('region');
  const productEl = document.getElementById('product');
  const brandEl = document.getElementById('brand');
  MOTOR_STATE.market = marketEl ? marketEl.value : 'global_en';
  MOTOR_STATE.brand = brandEl ? brandEl.value : (MOTOR_STATE.brand || 'auto');
  MOTOR_STATE.region = regionEl ? regionEl.value : 'global';
  MOTOR_STATE.product = productEl ? productEl.value : 'CAMISETA SOFT';
  if (LAST_RESULT && !_lastResultMatchesContext(LAST_RESULT)) _showStaleResultContext();
  _actualizarAvisoMarca();
  return { market: MOTOR_STATE.market, region: MOTOR_STATE.region, product: MOTOR_STATE.product, brand: _activeBrandId() };
}

/* --- Lectura de estado desde el DOM --- */
function readStateFromDOM() {
  const g = function (id) { return document.getElementById(id); };
  const v = function (id, fallback) { const el = g(id); return el ? el.value : fallback; };

  syncContext();
  MOTOR_STATE.language = v('language', 'auto');
  MOTOR_STATE.marketplace = v('marketplace', 'generic');
  MOTOR_STATE.subniche = v('subniche', 'auto');
  MOTOR_STATE.serie = v('serie', '');
  MOTOR_STATE.concept = String(v('concept', '')).slice(0, 1500);   /* un texto enorme congelaba la página */
  MOTOR_STATE.message = v('message', '');
  MOTOR_STATE.backText = v('backText', '');
  MOTOR_STATE.backPos = v('backPos', 'auto');
  MOTOR_STATE.backFinish = v('backFinish', 'auto');
  MOTOR_STATE.support = v('support', '');
  MOTOR_STATE.microtextos = v('microtextos', '');
  MOTOR_STATE.audienceSet = v('audienceSet', 'Auto');
  MOTOR_STATE.audienceMulti = v('audienceMulti', 'no');
  MOTOR_STATE.aestheticPreference = v('aestheticPreference', 'auto');
  MOTOR_STATE.dominio = v('dominio', 'auto');
  // Familia elegida para guiar los objetos en variación; Auto se resuelve abajo.
  MOTOR_STATE.domImagen = v('domImagen', 'Auto');
  /* 'final' y 'pack' son modos de pantalla (después de aprobar); el motor los trata como 'new'. */
  MOTOR_STATE.workflowMode = v('workflowMode', 'new');
  MOTOR_STATE.uiModo = MOTOR_STATE.workflowMode;
  if (MOTOR_STATE.workflowMode === 'final' || MOTOR_STATE.workflowMode === 'pack') MOTOR_STATE.workflowMode = 'new';
  MOTOR_STATE.repeatType = v('repeatType', 'medio salto');
  MOTOR_STATE.variationOptions.simbolo = v('simboloVar', 'sustituir');
  MOTOR_STATE.variationOptions.textos = v('textosVar', 'conservar_palabras');
  MOTOR_STATE.variationOptions.paleta = v('paletaVar', 'renovar');
  MOTOR_STATE.variationOptions.esencia = (g('essence') ? g('essence').value : '').trim();
  MOTOR_STATE.capApplication = v('capApplication', 'auto');
  MOTOR_STATE.displateGenre = v('displateGenre', 'auto');
  ['artistHand', 'richness', 'container', 'typoIntegration', 'vectorMode', 'paraphraseTone', 'microTextMode', 'capas', 'tonoPublico', 'tipoDiseno'].forEach(function (k) { MOTOR_STATE[k] = v(k, 'auto'); });
  MOTOR_STATE.presetTaller = v('presetTaller', '');
  /* «Patrón repetido» enciende el patrón; al quitarlo se vuelve a las fichas. */
  const _conPatron = !!(_presetActivo() || {}).patron;
  if (_conPatron) MOTOR_STATE.designMode = 'patron';
  else if (MOTOR_STATE._patronPorPreset) MOTOR_STATE.designMode = 'contacto';
  MOTOR_STATE._patronPorPreset = _conPatron;
  MOTOR_STATE.stampSide = v('stampSide', 'auto');
  MOTOR_STATE.stampSize = v('stampSize', 'estandar');
  MOTOR_STATE.printMethod = v('printMethod', 'auto');
  const imageInput = g('imageUpload');
  const imageFile = imageInput && imageInput.files ? imageInput.files[0] : null;
  MOTOR_STATE.imageReference = imageFile ? {
    name: imageFile.name, size: imageFile.size, lastModified: imageFile.lastModified,
    signature: [imageFile.name, imageFile.size, imageFile.lastModified].join('|')
  } : null;
  MOTOR_STATE.imageAnalysis = null;
  MOTOR_STATE.creativeTerritory = v('creativeTerritory', 'auto');
  MOTOR_STATE.creativeTerritory = _creativeTerritoryCompatibleWithMarket(MOTOR_STATE.creativeTerritory);
  /* FIX 3C: la identidad visual del usuario se lee del input; si el input está
     vacío (p. ej. primera carga), se recupera el valor persistido. Un valor
     explícito del usuario nunca se sobrescribe. */
  MOTOR_STATE.visualIdentity = v('visualIdentity', '') || loadVisualIdentity();
  /* FIX 3D: el modo de decisión se recupera del mercado|región|producto actual.
     Es independiente del territorio: define quién controla las decisiones. */
  var _dmDom = String(v('decisionMode', '') || '').trim();
  MOTOR_STATE.decisionMode = _dmDom ? _normalizeDecisionMode(_dmDom) : loadDecisionMode();
  /* [claude/correcciones-auditoria] El motivo se lee de la ficha si existe y, si
     todavía no hay fichas, del panel «La idea» (antes el panel no llegaba nunca
     al prompt). Sin controles en el DOM se conserva el estado actual. */
  ['A','B','C'].forEach(function (k) {
    var c = _motivoControls(k);
    var sel = c.cardSel || c.panelSel;
    var inp = c.cardSel ? c.cardInp : c.panelInp;
    if (!sel && !inp) return;
    MOTOR_STATE.motivoVisual[k] = sel ? String(sel.value || 'auto') : MOTOR_STATE.motivoVisual[k];
    MOTOR_STATE.motivoVisualPersonalizado[k] = inp ? String(inp.value || '').trim() : '';
  });
  if (imageFile && imageInput.dataset && imageInput.dataset.analysisSignature === MOTOR_STATE.imageReference.signature) {
    try { MOTOR_STATE.imageAnalysis = JSON.parse(imageInput.dataset.analysisSummary || 'null'); }
    catch (e) { MOTOR_STATE.imageAnalysis = null; }
  }

  const analysis = MOTOR_STATE.workflowMode === 'variation' ? MOTOR_STATE.imageAnalysis : null;
  const analysisText = analysis
    ? [analysis.concepto, analysis.mensaje_visible, analysis.frase_apoyo_sugerida, analysis.simbolo_descripcion, analysis.funcion_simbolica, analysis.esencia_a_conservar].filter(Boolean).join(' ')
    : '';
  const detectorConcept = analysisText || MOTOR_STATE.concept;
  const detectorMessage = analysisText ? '' : MOTOR_STATE.message;
  try {
    MOTOR_STATE.dominioDetectado = typeof detectarDominio === 'function'
      ? detectarDominio(detectorConcept, detectorMessage, MOTOR_STATE.market, MOTOR_STATE.region)
      : 'auto';
  } catch (e) { MOTOR_STATE.dominioDetectado = 'auto'; }

}

/* --- Resolución de audiencias --- */
/* true cuando el subnicho elegido NO restringe el catálogo: el pool mostrado
   es exactamente el del mercado (sin perfiles propios o sin coincidencia).
   El usuario debe verlo, no asumir un filtro que no existe (DEBT-006). */
function _audiencePoolIsMarketFallback(region, market, subniche) {
  if (!subniche || subniche === 'auto') return false;
  try {
    const marketPool = (typeof getAudiencesForMarketRegion === 'function')
      ? (getAudiencesForMarketRegion(market, region) || []) : [];
    const subPool = (typeof getAudiencesForSubniche === 'function')
      ? (getAudiencesForSubniche(subniche, region, market) || []) : [];
    if (!subPool.length) return true;
    if (!marketPool.length) return false;
    const allowed = new Set(subPool);
    const compatible = marketPool.filter(function (aud) { return allowed.has(aud); });
    // Sin coincidencia el motor usa el pool del mercado entero; sin filtro
    // propio (subPool ⊇ mercado) tampoco se estrecha nada.
    if (!compatible.length) return true;
    return compatible.length === marketPool.length;
  } catch (e) { return false; }
}

/* Audiencias permitidas por mercado + region + subnicho. */
function getCurrentAudiencePool() {
  const market = MOTOR_STATE.market;
  const region = MOTOR_STATE.region;
  // Con subnicho en 'auto' NUNCA se filtraba por el subnicho detectado: el pool
  // quedaba abierto a todo el mercado y la audiencia salía al azar (p. ej.
  // infantil en un concepto de motos). Se resuelve el subnicho efectivo.
  const subniche = (MOTOR_STATE.subniche && MOTOR_STATE.subniche !== 'auto')
    ? MOTOR_STATE.subniche
    : (typeof effectiveSubniche === 'function' ? (effectiveSubniche() || 'auto') : 'auto');
  let pool = typeof getAudiencesForMarketRegion === 'function'
    ? getAudiencesForMarketRegion(market, region)
    : (typeof getAudiencesForRegion === 'function' ? getAudiencesForRegion(region) : _AUD_NAMES.slice());

  if (typeof getAudiencesForSubniche === 'function') {
    const subPool = getAudiencesForSubniche(subniche, region, market) || [];
    const allowed = new Set(subPool);
    const compatible = pool.filter(function (aud) { return allowed.has(aud); });
    // Nunca abrir la lista a perfiles de otros mercados como recuperación silenciosa.
    pool = compatible.length ? compatible : pool;
  }
  MOTOR_STATE._audPoolFallback = (typeof _audiencePoolIsMarketFallback === 'function')
    ? _audiencePoolIsMarketFallback(region, market, subniche)
    : false;
  return pool.filter(function (id) { return !!id; });
}

/* Audiencia Auto sin exploración: preferir el perfil general/unisex.
   No inferir una etapa infantil, género o nicho cuando el usuario no lo pidió. */
function _preferredBroadAudience(pool) {
  const available = Array.isArray(pool) ? pool.filter(Boolean) : [];
  if (!available.length) return '';
  if (available.indexOf('gospel_comunidad') !== -1) return 'gospel_comunidad';
  const broad = available.filter(function (id) {
    const profile = (typeof _AUD_PROFILES !== 'undefined' && _AUD_PROFILES) ? (_AUD_PROFILES[id] || {}) : {};
    const gender = String(profile.genero || '').toLowerCase();
    const age = String(profile.edad || '').toLowerCase();
    return gender === 'unisex' && (age === 'todas' || age === 'todas las edades' || age === 'all');
  });
  return broad[0] || available[0];
}

/* Audiencias que el Auto NUNCA asigna por su cuenta: la etapa infantil solo sale si la persona
   la elige (fija la audiencia o bloquea una ficha). Antes un Auto abierto llegó a poner un
   perfil infantil en conceptos que no lo pedían. */
const _AUDIENCIA_SOLO_MANUAL_RE = /(^|_)infantil|(^|_)kids?(_|$)|(^|_)child/i;
function _poolParaAuto(pool) {
  const base = Array.isArray(pool) ? pool : [];
  const sinInfantil = base.filter(function (id) { return !_AUDIENCIA_SOLO_MANUAL_RE.test(String(id)); });
  return sinInfantil.length ? sinInfantil : base;
}

/* ¿Cada ficha lleva su propia audiencia? Sí si la persona pide explorar o deja la audiencia en Auto.
   Una sola audiencia compartida solo cuando la persona fija una. Un único criterio para el motor
   (resolveAudiences) y para las reglas de la hoja, para que no se contradigan. */
function _audienciaPorFicha() {
  return MOTOR_STATE.audienceMulti === 'si' || MOTOR_STATE.audienceSet === 'Auto';
}

function _normAud(id) { return typeof normalizeAudienceId === 'function' ? normalizeAudienceId(id) : id; }

function resolveAudiences() {
  const base = _normAud(MOTOR_STATE.audienceSet);
  /* Auto = cada ficha (A/B/C) con una audiencia distinta, sin repetirse mientras el pool alcance.
     Se queda una sola audiencia compartida únicamente si la persona fija una audiencia
     (y no pide explorar). «Explorar 3 audiencias» = sí sigue forzando una por ficha. */
  const multi = _audienciaPorFicha();
  const market = MOTOR_STATE.market;
  const region = MOTOR_STATE.region;
  const pool = getCurrentAudiencePool();
  const locks = _resolveLocks() || {};
  const audienceLocks = locks.audiencia || {};
  const result = {};
  const autos = [];
  MOTOR_STATE._audsShort = null;
  MOTOR_STATE._audienceSelectionWarning = null;

  /*
   * "Explorar 3 audiencias" controla si la audiencia varía entre fichas.
   * NO: una sola audiencia compartida por A/B/C; los locks antiguos no pueden
   * convertir silenciosamente el set en tres perfiles distintos.
   * SÍ: permite perfiles distintos y conserva locks manuales válidos.
   */
  if (!multi) {
    let sharedAudience = '';
    if (base !== 'Auto' && pool.indexOf(base) !== -1) {
      sharedAudience = base;
    } else if (base !== 'Auto') {
      MOTOR_STATE._audienceSelectionWarning =
        'La audiencia seleccionada (' + base + ') no está disponible en el pool actual; se eligió una única audiencia compatible.';
    }

    if (!sharedAudience && pool.length) {
      const stableContext = [
        market, region, MOTOR_STATE.subniche, MOTOR_STATE.product,
        MOTOR_STATE.concept, MOTOR_STATE.message
      ].map(function (value) { return String(value || '').trim().toLowerCase(); }).join('|');
      let stableHash = 0;
      for (let i = 0; i < stableContext.length; i++) {
        stableHash = ((stableHash << 5) - stableHash + stableContext.charCodeAt(i)) | 0;
      }
      sharedAudience = _preferredBroadAudience(pool);
    }

    K.forEach(function (k) { result[k] = sharedAudience; });
    if (!sharedAudience) {
      MOTOR_STATE._audienceSelectionWarning =
        MOTOR_STATE._audienceSelectionWarning || 'No hay audiencias compatibles para el mercado y región seleccionados.';
    }
    return result;
  }

  // Solo en exploración explícita se asignan audiencias distintas.
  K.forEach(function (k) {
    const locked = _normAud(audienceLocks[k]);
    if (locked && locked !== 'Auto' && pool.indexOf(locked) !== -1) {
      result[k] = locked;
    } else {
      autos.push(k);
    }
  });

  if (!autos.length) return result;

  const used = new Set(Object.values(result));
  const poolAuto = _poolParaAuto(pool);
  autos.forEach(function (k) {
    const available = poolAuto.filter(function (aud) { return !used.has(aud); });
    let pick = '';
    if (available.length) {
      const stableContext = [
        market, region, MOTOR_STATE.subniche, MOTOR_STATE.product,
        MOTOR_STATE.concept, MOTOR_STATE.message, MOTOR_STATE._rerollNonce || 0, k
      ].map(function (value) { return String(value || '').trim().toLowerCase(); }).join('|');
      let stableHash = 0;
      for (let i = 0; i < stableContext.length; i++) {
        stableHash = ((stableHash << 5) - stableHash + stableContext.charCodeAt(i)) | 0;
      }
      pick = available[Math.abs(stableHash) % available.length];
    } else {
      pick = poolAuto.length ? poolAuto[0] : (pool.length ? pool[0] : '');
    }
    result[k] = pick;
    if (pick) used.add(pick);
  });
  if (poolAuto.length < K.length) MOTOR_STATE._audsShort = { faltantes: K.length - poolAuto.length };
  return result;
}

/* --- Contrato de técnica: las técnicas que describen objetos anexos
   (filacteria, cartela, gloria de nubes…) fuerzan a dibujar algo que el
   concepto no autorizó; solo se admiten técnicas de superficie. --- */
const _TECNICA_OBJETO_RE = /(filacteria|cartela|orla|retablo|cenefa|gloria de nubes|estandarte)/i;
const _FINE_TECHNIQUE_RE = /(línea fina|lineas finas|linea fina|línea delicada|micro|trama cruzada|cross-?hatch|detalle fino|finos|contorno lineal|delineado)/i;
const _ROUGH_TECHNIQUE_RE = /(bordes desgarrados|salpicaduras agresivas|textur[a-z]* gruesa)/i;
const _ORNAMENT_TECHNIQUE_RE = /\b(floral|ornamental|ornamentales|ornamento|ornamentos|adorno|adornos|decoración|decoracion|decorativo|decorativos|ruido|asimetría decorativa|asimetria decorativa|corona|trono)\b/i;
function _tecnicaSinObjetos(pool) {
  const limpio = (pool || []).filter(function (t) { return !_TECNICA_OBJETO_RE.test(t); });
  return limpio.length ? limpio
    : ['técnica del estilo aplicada como tratamiento de superficie dentro de letras y símbolo (sin objetos añadidos)'];
}
/* P3: el pool de técnica debe ser compatible con el perfil de tratamiento ya
   decidido. Si ninguna técnica del estilo cumple, se usa la síntesis geométrica
   común; nunca se introduce una técnica incompatible para mantenerla en el pool. */
function _safeTecnicas(pool, tratamiento) {
  var list = _tecnicaSinObjetos(pool);
  var profile = _treatmentKey(tratamiento);
  if (profile === 'HEAVY') list = list.filter(function (t) { return !_FINE_TECHNIQUE_RE.test(String(t || '')); });
  else if (profile === 'SOFT') list = list.filter(function (t) { return !_ROUGH_TECHNIQUE_RE.test(String(t || '')); });
  else if (profile === 'MODERN') list = list.filter(function (t) { return !_ORNAMENT_TECHNIQUE_RE.test(String(t || '')); });
  return list.length ? list : ['técnica del estilo aplicada como tratamiento de superficie dentro de letras y símbolo (sin objetos añadidos)'];
}
const _FINE_FORM_RE = /(línea fina|lineas finas|linea fina|línea delicada|micro|trama cruzada|cross-?hatch|detalle fino|finos|contorno lineal|delineado)/i;
const _ORGANIC_FORM_RE = /(orgánico|gestual|pincel|brush|acuarela)/i;
function _safeFormas(pool, tratamiento, role) {
  var source = Array.isArray(pool) && pool.length ? pool : _FORMAS;
  var list = (source || []).slice();
  var profile = _treatmentKey(tratamiento);
  if (profile === 'HEAVY') list = list.filter(function (f) { return !_FINE_FORM_RE.test(String(f || '')); });
  else if (profile === 'MODERN' && role === 'SOLO_OBJETO') list = list.filter(function (f) { return !_ORGANIC_FORM_RE.test(String(f || '')); });
  return list.length ? list : ['forma geométrica compatible con el tratamiento'];
}

/* --- Resolución de estilos --- */
function _styleCandidatesForContext() {
  const productionTreatments = ["Indexed Palette / Paleta indizada","Vector Flat / Plano vectorial","Spot Color Simulated / Tintas planas simuladas","Halftone Controlled / Tramado controlado","Knockout / Reserva blanca","Choke/Spread Trapping","Distress Production / Desgaste de producción","White Ink Optimized / Tinta blanca optimizada","CMYK Safe Gamut / Gamut CMYK seguro","Metallic Foil Ready / Listo para foil","Glitter Zone / Zona glitter","Glow Zone / Zona fosforescente"];
  return _ESTILOS_LIST.filter(function (style) {
    return productionTreatments.indexOf(style) === -1;
  });
}
function _getStyleUsageScore(style) {
  try {
    if (typeof getStyleUsageCounter === 'function') {
      const c = getStyleUsageCounter(memLocksMarket(), MOTOR_STATE.product) || {};
      const usage = c[style] || 0;
      return Math.max(0, 100 - usage * 15);
    }
    const memKeyFn = typeof memKey === 'function' ? memKey : _memKey;
    const key = memKeyFn(['styleUsage', MOTOR_STATE.market, MOTOR_STATE.region || 'global', MOTOR_STATE.product]);
    const c = _memGetJSON(key, {}) || {};
    const usage = c[style] || 0;
    // Menos uso = score más alto (prioridad). Máx 100, mín 0.
    return Math.max(0, 100 - usage * 15);
  } catch (e) { return 50; }
}

/**
 * Registra el uso de un estilo en memoria local.
 */
function _recordStyleUse(style) {
  try {
    if (typeof recordStyleUse === 'function') { recordStyleUse(memLocksMarket(), MOTOR_STATE.product, style); return; }
    const memKeyFn = typeof memKey === 'function' ? memKey : _memKey;
    const key = memKeyFn(['styleUsage', MOTOR_STATE.market, MOTOR_STATE.region || 'global', MOTOR_STATE.product]);
    const c = _memGetJSON(key, {}) || {};
    c[style] = (c[style] || 0) + 1;
    // Decaimiento: reduce todos ligeramente para que los no usados suban
    Object.keys(c).forEach(function (s) {
      c[s] = Math.max(0, c[s] - 0.1);
    });
    _memSetJSON(key, c);
  } catch (e) {}
}

function _pickWeighted(pool, weights) {
  if (!pool.length) return '';
  const total = pool.reduce(function (sum, _, i) { return sum + (weights[i] || 1); }, 0);
  let r = Math.random() * total;
  for (let i = 0; i < pool.length; i++) {
    r -= (weights[i] || 1);
    if (r <= 0) return pool[i];
  }
  return pool[pool.length - 1];
}

function _stableHash(value) {
  const text = String(value == null ? '' : value);
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}
function _stableUnit(value) {
  return _stableHash(value) / 4294967296;
}
function _pickWeightedStable(pool, weights, seed) {
  if (!pool || !pool.length) return null;
  const total = pool.reduce(function (sum, _, i) { return sum + (weights[i] || 1); }, 0);
  let r = _stableUnit(seed) * total;
  for (let i = 0; i < pool.length; i++) {
    r -= (weights[i] || 1);
    if (r < 0) return pool[i];
  }
  return pool[pool.length - 1];
}

/* Quita los estilos prohibidos de la audiencia; si por error quedara vacío, no se toca (nunca dejar sin opciones). */
function _sinProhibidos(lista, aud) {
  const ban = typeof getProhibitedStyles === 'function' ? getProhibitedStyles(aud) : [];
  if (!ban.length) return lista;
  const ok = lista.filter(function (e) { return ban.indexOf(_getStyleBase(e)) === -1; });
  return ok.length ? ok : lista;
}

function resolveEstilos(audsPerKey) {
  const locks = _resolveLocks();
  /* FIX 3A: el pool completo se usa para validar locks (locks ganan sobre el
     territorio); el pool filtrado se usa para la selección automática. */
  const fullCandidates = _styleCandidatesForContext();
  const allCandidates = _territoryStyleFilter(fullCandidates);
  const candidates = allCandidates;
  const aesthetic = typeof getAestheticPreferenceProfile === 'function'
    ? (getAestheticPreferenceProfile(MOTOR_STATE.aestheticPreference) || {})
    : {};
  const aestheticPreferred = (aesthetic.stylePreferred || []).concat(aesthetic.styleSecondary || []);
  const aestheticAvoid = aesthetic.styleAvoid || [];
  const activeTerritoryId = typeof _creativeTerritoryCompatibleWithMarket === 'function'
    ? _creativeTerritoryCompatibleWithMarket(MOTOR_STATE.creativeTerritory)
    : 'auto';
  const activeTerritory = activeTerritoryId !== 'auto' ? (_CREATIVE_TERRITORIES[activeTerritoryId] || {}) : {};
  const territoryPreferred = Array.isArray(activeTerritory.compatibleStyles) ? activeTerritory.compatibleStyles : [];
  const styleWeight = function (style, base) {
    const key = _getStyleBase(style);
    let weight = base;
    if ((aesthetic.stylePreferred || []).indexOf(key) !== -1) weight *= 1.35;
    else if ((aesthetic.styleSecondary || []).indexOf(key) !== -1) weight *= 1.15;
    if (territoryPreferred.indexOf(key) !== -1) weight *= 1.5;
    if (aestheticAvoid.indexOf(key) !== -1) weight *= 0.5;
    if (typeof brandStyleFactor === 'function') weight *= brandStyleFactor(_activeBrandId(), key);
    if (recentStyles.has(style)) weight *= 0.35;
    return Math.max(0.2, weight);
  };
  const stableBase = [MOTOR_STATE.market, MOTOR_STATE.product, MOTOR_STATE.concept, MOTOR_STATE.message, MOTOR_STATE.groupMode, MOTOR_STATE.aestheticPreference || 'auto', activeTerritoryId, MOTOR_STATE._rerollNonce || 0].join('|');
  const fixed = {};
  const auto = [];
  const memKeyFn = typeof memKey === 'function' ? memKey : _memKey;
  const recentKey = memKeyFn(['styleRecentSets', MOTOR_STATE.market, MOTOR_STATE.region || 'global', MOTOR_STATE.product]);
  const recentSets = (typeof getJSON === 'function' ? getJSON(recentKey, []) : _memGetJSON(recentKey, [])) || [];
  const recentStyles = new Set([].concat.apply([], recentSets.slice(-3)));

  K.forEach(function (k) {
    if (locks.estilo[k] && locks.estilo[k] !== 'Auto' && fullCandidates.indexOf(locks.estilo[k]) !== -1) {
      fixed[k] = locks.estilo[k];
    } else {
      auto.push(k);
    }
  });

  if (!auto.length) return fixed;

  if (MOTOR_STATE.groupMode === 'mismo') {
    const baseAud = audsPerKey[K[0]] || 'unisex_nacional';
    const basePref = (typeof AUD_STYLE_PREF !== 'undefined' ? AUD_STYLE_PREF[baseAud] : []) || [];
    const combinedPref = Array.from(new Set(basePref.concat(aestheticPreferred)));
    const okBase = (typeof estilosPermitidosPorTipo === 'function' && (MOTOR_STATE.product === 'GORRA' || (MOTOR_STATE.tipoDiseno && MOTOR_STATE.tipoDiseno !== 'auto')))
      ? estilosPermitidosPorTipo(MOTOR_STATE.tipoDiseno, 'B', _sinProhibidos(candidates, baseAud))
      : _sinProhibidos(candidates, baseAud);
    const weights = okBase.map(function (style) {
      return styleWeight(style, combinedPref.indexOf(_getStyleBase(style)) !== -1 ? 3 : 1);
    });
    const base = Object.values(fixed)[0] || _pickWeightedStable(okBase, weights, stableBase + '|same-group|' + baseAud);
    auto.forEach(function (k) { fixed[k] = base; });
    const usedStyles = Array.from(new Set(Object.values(fixed)));
    if (typeof setJSON === 'function') setJSON(recentKey, recentSets.concat([usedStyles]).slice(-3));
    else _memSetJSON(recentKey, recentSets.concat([usedStyles]).slice(-3));
    usedStyles.forEach(_recordStyleUse);
    return fixed;
  }

  const used = new Set(Object.values(fixed));
  const autoKeys = auto.slice();
  const quotaNeeded = Math.min(autoKeys.length, Math.max(2, Math.ceil(autoKeys.length * 2 / 3)));
  let quotaUsed = 0;

  autoKeys.forEach(function (k, idx) {
    const aud = audsPerKey[k] || 'unisex_nacional';
    const demographicPref = (typeof AUD_STYLE_PREF !== 'undefined' ? AUD_STYLE_PREF[aud] : []) || [];
    const pref = Array.from(new Set(demographicPref.concat(aestheticPreferred)));
    const isLast = idx === autoKeys.length - 1;
    const candidates = (typeof estilosPermitidosPorTipo === 'function' && (MOTOR_STATE.product === 'GORRA' || (MOTOR_STATE.tipoDiseno && MOTOR_STATE.tipoDiseno !== 'auto')))
      ? estilosPermitidosPorTipo(MOTOR_STATE.tipoDiseno, k, _sinProhibidos(allCandidates, aud))
      : _sinProhibidos(allCandidates, aud);
    const mustExplore = (quotaUsed < quotaNeeded) && (isLast || _stableUnit(stableBase + '|explore|' + k + '|' + aud) < 0.8);
    const biasPool = candidates.filter(function (e) {
      return pref.indexOf(_getStyleBase(e)) !== -1 && !used.has(e);
    });
    const explorePool = candidates.filter(function (e) {
      return !used.has(e) && biasPool.indexOf(e) === -1;
    });
    const fallbackPool = candidates.filter(function (e) { return !used.has(e); });
    let pick;
    if (mustExplore && explorePool.length) {
      const weights = explorePool.map(function (style) { return styleWeight(style, 2); });
      pick = _pickWeightedStable(explorePool, weights, stableBase + '|explore-pick|' + k + '|' + aud);
      quotaUsed++;
    } else if (biasPool.length && _stableUnit(stableBase + '|bias|' + k + '|' + aud) < 0.7) {
      const weights = biasPool.map(function (style) { return styleWeight(style, 3); });
      pick = _pickWeightedStable(biasPool, weights, stableBase + '|bias-pick|' + k + '|' + aud);
    } else if (explorePool.length) {
      const weights = explorePool.map(function (style) { return recentStyles.has(style) ? 0.7 : 2; });
      pick = _pickWeightedStable(explorePool, weights, stableBase + '|explore-normal|' + k + '|' + aud);
      if (!biasPool.length) quotaUsed++;
    } else if (fallbackPool.length) {
      const weights = fallbackPool.map(function (style) { return styleWeight(style, 1); });
      pick = _pickWeightedStable(fallbackPool, weights, stableBase + '|fallback|' + k + '|' + aud);
    } else {
      pick = candidates[_stableHash(stableBase + '|last-resort|' + k) % candidates.length];
    }

    fixed[k] = pick;
    used.add(pick);
    _recordStyleUse(pick);
  });
  const usedStyles = Array.from(new Set(Object.values(fixed)));
  if (typeof setJSON === 'function') setJSON(recentKey, recentSets.concat([usedStyles]).slice(-3));
  else _memSetJSON(recentKey, recentSets.concat([usedStyles]).slice(-3));
  return fixed;
}
/* DEBT-015: el perfil estructural delimita los modos jerárquicos que puede
   recibir cada ficha en Auto (los locks manuales siempre ganan). Se asigna por
   permutaciones: se elige la combinación de 3 modos distintos con mayor
   puntaje total, no el mejor modo por ficha (evita callejones del greedy). */
/* Los 3 tratamientos saben trabajar con las 5 jerarquías. El orden es la
   PREFERENCIA de identidad del perfil (1.º = lo más suyo, 5.º = lo menos
   habitual); las dos últimas aparecen por rotación, no siempre. */
const PROFILE_VISUAL_MODES = {
  HEAVY: ['TEXTO_DOMINANTE', 'OBJETO_DOMINANTE', 'SOLO_TEXTO', 'BALANCEADO', 'SOLO_OBJETO'],
  SOFT: ['BALANCEADO', 'TEXTO_DOMINANTE', 'OBJETO_DOMINANTE', 'SOLO_TEXTO', 'SOLO_OBJETO'],
  MODERN: ['OBJETO_DOMINANTE', 'BALANCEADO', 'TEXTO_DOMINANTE', 'SOLO_OBJETO', 'SOLO_TEXTO']
};
const _PROFILE_MODE_BONUS = [2, 1, 0.6, 0.3, 0];

/* Rotación: lo que cada tratamiento usó en los últimos sets (solo se registra
   cuando se elige el set final, no en los 3000 candidatos de prueba). */
const _HIER_RECENT = { HEAVY: [], SOFT: [], MODERN: [] };
const _HIER_COUNT = { HEAVY: {}, SOFT: {}, MODERN: {} };
function _recordHierarchySet(set) {
  try {
    if (!set) return;
    K.forEach(function (k) {
      const v = set[k]; if (!v || !v.jerarquiaVisual) return;
      const t = String(_CONTACT_TREATMENT_ORDER[k] || '');
      if (!_HIER_RECENT[t]) return;
      _HIER_COUNT[t][v.jerarquiaVisual] = (_HIER_COUNT[t][v.jerarquiaVisual] || 0) + 1;
      _HIER_RECENT[t].push(v.jerarquiaVisual);
      if (_HIER_RECENT[t].length > 2) _HIER_RECENT[t].shift();
    });
  } catch (e) { /* la rotación es una mejora: nunca debe romper la generación */ }
}

/* Franja descriptiva de jerarquía derivada del modo asignado (revisor/UI).
   El modo manda; el texto es consecuencia, nunca una elección aparte. */
const _JERARQUIA_FRANJA_DE_MODO = {
  SOLO_TEXTO: 'Texto 100% / Símbolo 0%',
  TEXTO_DOMINANTE: 'Texto 70-80% / Símbolo 20-30%',
  BALANCEADO: 'Texto 45-55% / Símbolo 45-55%',
  OBJETO_DOMINANTE: 'Símbolo 70-80% / Texto 20-30%',
  SOLO_OBJETO: 'Símbolo 100% / Texto 0% (cero letras)'
};

function _jerarquiaTextoDeModo(modoVisual) {
  return _JERARQUIA_FRANJA_DE_MODO[modoVisual] || modoVisual || 'Texto 45-55% / Símbolo 45-55%';
}

function resolveTextImageModes(estilos, audsPerKey, profileByKey) {
  const locks = _resolveLocks();
  const MODES = {
    SOLO_TEXTO: 'TIPO 1 · Solo texto',
    TEXTO_DOMINANTE: 'TIPO 2 · Texto dominante',
    BALANCEADO: 'TIPO 3 · Balanceado',
    OBJETO_DOMINANTE: 'TIPO 4 · Objeto dominante',
    SOLO_OBJETO: 'TIPO 5 · Solo objeto (cero letras)'
  };
  const result = {};
  const auto = [];

  K.forEach(function (k) {
    if (locks.jerarquia[k] && locks.jerarquia[k] !== 'Auto' && MODES[locks.jerarquia[k]]) {
      result[k] = locks.jerarquia[k]; // el lock manual manda aunque el modo no pertenezca al perfil
    } else {
      auto.push(k);
    }
  });

  if (!auto.length) return result;

  const words = ((MOTOR_STATE.message || MOTOR_STATE.concept || '').trim().match(/\S+/g) || []).length;
  const productBias = _PRODUCT_BIAS[MOTOR_STATE.product] || {};

  function baseScores(key) {
    const score = { SOLO_TEXTO: 0, TEXTO_DOMINANTE: 0, BALANCEADO: 0, OBJETO_DOMINANTE: 0, SOLO_OBJETO: 0 };
    if (words <= 3) { score.SOLO_TEXTO += 2; score.TEXTO_DOMINANTE += 1; }
    else if (words >= 8) { score.OBJETO_DOMINANTE += 2; score.BALANCEADO += 1; score.SOLO_OBJETO += 1; score.SOLO_TEXTO -= 4; }
    (productBias.hierarchy || []).forEach(function (x, i) { score[x] = (score[x] || 0) + (i === 0 ? 3 : 1); });
    const audHierarchy = (typeof AUD_HIERARCHY_PREF !== 'undefined' ? AUD_HIERARCHY_PREF[audsPerKey[key]] : []) || [];
    audHierarchy.forEach(function (x, i) { score[x] = (score[x] || 0) + (i === 0 ? 2 : 1); });
    const aesthetic = typeof getAestheticPreferenceProfile === 'function'
      ? (getAestheticPreferenceProfile(MOTOR_STATE.aestheticPreference) || {})
      : {};
    (aesthetic.hierarchyPref || []).forEach(function (x, i) {
      if (MODES[x]) score[x] = (score[x] || 0) + (i === 0 ? 2 : (i === 1 ? 1 : 0));
    });
    // Preferencia del perfil estructural: +2 primera opción, +1 segunda, +0 tercera.
    const profileModes = (profileByKey && PROFILE_VISUAL_MODES[profileByKey[key]]) || null;
    (profileModes || []).forEach(function (x, i) { score[x] = (score[x] || 0) + (_PROFILE_MODE_BONUS[i] || 0); });
    // Tipo de diseño: la tipografía manda con el texto; el objeto/escena manda con el objeto.
    const _prefTipo = {
      objeto_escena: ['OBJETO_DOMINANTE', 'BALANCEADO', 'TEXTO_DOMINANTE'],
      tipografia_capas: ['TEXTO_DOMINANTE', 'SOLO_TEXTO', 'BALANCEADO'],
      minimalista_capas: ['OBJETO_DOMINANTE', 'SOLO_OBJETO', 'BALANCEADO'],
      tipografia_minimalista: ['SOLO_TEXTO', 'TEXTO_DOMINANTE', 'BALANCEADO']
    }[MOTOR_STATE.tipoDiseno];
    if (_prefTipo) {
      Object.keys(score).forEach(function (m) {
        const pos = _prefTipo.indexOf(m);
        score[m] += pos === -1 ? -6 : (pos === 0 ? 4 : 3);
      });
    }
    // Rotación: un modo que este tratamiento acaba de usar baja; así salen los 5.
    const recent = (profileByKey && _HIER_RECENT[profileByKey[key]]) || [];
    recent.forEach(function (x) { score[x] = (score[x] || 0) - 0.8; });
    // Equilibrio: los modos que este tratamiento ha usado menos suben, para que los 5 aparezcan.
    const cnt = (profileByKey && _HIER_COUNT[profileByKey[key]]) || {};
    const total = Object.keys(score).reduce(function (a, m) { return a + (cnt[m] || 0); }, 0);
    Object.keys(score).forEach(function (m) { score[m] += 0.7 * ((total / 5) - (cnt[m] || 0)); });
    return score;
  }

  const allowedByKey = {};
  auto.forEach(function (k) {
    const profileModes = (profileByKey && PROFILE_VISUAL_MODES[profileByKey[k]]) || null;
    allowedByKey[k] = profileModes ? profileModes.slice() : Object.keys(MODES);
    /* [claude/correcciones-auditoria] Si el usuario escribió un motivo visual para
       esta ficha, el motor en Auto no la convierte en SOLO_TEXTO (que no dibuja
       nada): respetar el motivo pedido. Un lock manual de SOLO_TEXTO sigue mandando. */
    if (_motivoUsuarioDe(k)) {
      const sinSoloTexto = allowedByKey[k].filter(function (m) { return m !== 'SOLO_TEXTO'; });
      if (sinSoloTexto.length) allowedByKey[k] = sinSoloTexto;
    }
  });

  const _hayTextoEscrito = !!String((MOTOR_STATE.message || '') + (MOTOR_STATE.support || '') + (_microPermitido() ? (MOTOR_STATE.microtextos || '') : '')).trim();
  if (_hayTextoEscrito) auto.forEach(function (k) {
    const conTexto = allowedByKey[k].filter(function (m) { return m !== 'SOLO_OBJETO'; });
    if (conTexto.length) allowedByKey[k] = conTexto;
  });

  let bestTotal = -Infinity;
  let bestCombo = null;
  function enumerate(index, chosen, total, avoidLocked) {
    if (index === auto.length) {
      const values = auto.map(function (k) { return chosen[k]; });
      if (new Set(values).size !== values.length) return;
      if (total > bestTotal) { bestTotal = total; bestCombo = Object.assign({}, chosen); }
      return;
    }
    const k = auto[index];
    const score = baseScores(k);
    const lockedModes = Object.values(result);
    allowedByKey[k].forEach(function (mode) {
      if (!avoidLocked && lockedModes.indexOf(mode) !== -1) return;
      chosen[k] = mode;
      enumerate(index + 1, chosen, total + (score[mode] || 0) + Math.random() * 0.3, avoidLocked);
      delete chosen[k];
    });
  }
  enumerate(0, {}, 0, false);
  if (!bestCombo) {
    // Último recurso: permitir reutilizar el modo fijado por un lock (el gate
    // solo exige modes distintos entre tarjetas Auto).
    bestTotal = -Infinity;
    enumerate(0, {}, 0, true);
  }
  if (bestCombo) {
    auto.forEach(function (k) { result[k] = bestCombo[k]; });
  } else {
    auto.forEach(function (k, i) { result[k] = allowedByKey[k][i % allowedByKey[k].length]; });
  }

  return result;
}

/* --- Pool de objetos --- */
function dominioEfectivo() {
  // En variacion, la familia elegida para la referencia manda sobre el dominio general.
  if (MOTOR_STATE.workflowMode === 'variation' && MOTOR_STATE.domImagen && MOTOR_STATE.domImagen !== 'Auto') {
    return MOTOR_STATE.domImagen;
  }
  if (MOTOR_STATE.dominio && MOTOR_STATE.dominio !== 'auto') return MOTOR_STATE.dominio;
  // Un subnicho fijado manualmente ya ancla el banco; Auto no lo debe sustituir.
  if (MOTOR_STATE.subniche && MOTOR_STATE.subniche !== 'auto') return null;
  return MOTOR_STATE.dominioDetectado && MOTOR_STATE.dominioDetectado !== 'auto' ? MOTOR_STATE.dominioDetectado : null;
}

/* Prioridad de tintas (auditoría GPT D6): si el usuario eligió MODO VECTORIZABLE con N tintas, la paleta sugerida
   (fondo/dominante/acento/tinta) no puede imprimir más de N tintas; lo dice el propio prompt. */
function _limiteTintasPaleta() {
  const n = parseInt(MOTOR_STATE.vectorMode, 10);
  if (!(n >= 2 && n <= 5)) return '';
  return ' · LÍMITE DE TINTAS: manda el MODO VECTORIZABLE (' + n + ' tintas planas más el fondo). De estos colores usa solo ' + n + ' como tintas y descarta o fusiona el resto con el más cercano; no imprimas más tintas que esas.';
}

/* Fondo del arte según producto (auditoría GPT D1): en prendas/accesorios el arte va sobre fondo liso;
   en DISPLATE la lámina es una obra mural a lienzo completo y el fondo es parte de la obra. */
function _fondoArteDirectiva() {
  if (MOTOR_STATE.product === 'DISPLATE') {
    return 'FONDO DEL ARTE (lámina): la obra ocupa TODO el lienzo; el fondo es parte de la obra y se resuelve con profundidad, luz y atmósfera coherentes con el motivo y el género (sin escena genérica ni elementos no relacionados con el motivo); prohibido añadir marcos, viñetas decorativas, logotipos, firmas, marcas de agua o texto no solicitado.';
  }
  return 'FONDO DEL ARTE: liso, plano o transparente; prohibido añadir cielo, suelo, paisaje, rayos, resplandores, degradados ambientales, salpicaduras, viñetas, marcos ni escenas de fondo no solicitadas, aunque el estilo los use habitualmente.';
}

/* COMPOSICIÓN EN CAPAS (pedido del usuario, rama GPT): el arte se trabaja como lo haría un ilustrador en Photoshop o
   en tableta: protagonista completo + elementos de apoyo ligados por un verbo, en planos, y el texto también en capas.
   El nivel depende del producto: completa (prenda grande, lámina), media (accesorios, taza, sticker) y golpe (gorra,
   funda, bordado: pocas piezas, pero enormes y con peso). capas = auto | completa | media | minima | ninguna. */
function _nivelCapas() {
  const m = String(MOTOR_STATE.capas || 'auto');
  if (_letraGiganteActiva() && m !== 'ninguna' && m !== 'minima') return 'golpe';   /* letra y personaje son una sola pieza: sin planos ni cintas alrededor */
  if (/^(GORRA|FUNDA)/.test(String(MOTOR_STATE.product || '')) && /^(completa|media)$/.test(m)) return 'golpe';   /* lo traen la marca o el atajo; en pocos centímetros se traduce a peso */
  if (m === 'ninguna' || m === 'completa' || m === 'media' || m === 'minima') return m;
  const p = String(MOTOR_STATE.product || '');
  if (/bordado/i.test(String(MOTOR_STATE.printMethod || '') + ' ' + String(MOTOR_STATE.capApplication || ''))) return 'golpe';
  if (/GORRA|FUNDA/.test(p)) return 'golpe';
  if (/HOODIE|ILUSTRACION PREMIUM|DISPLATE|CAMISETA SOFT/.test(p)) return 'completa';
  return 'media';
}
function _excepcionCapas() {
  return _nivelCapas() === 'ninguna' ? '' : ' EXCEPCIÓN: los elementos de apoyo de la COMPOSICIÓN EN CAPAS (del mismo campo del concepto, cada uno ligado por un verbo) sí están autorizados; el resto de las prohibiciones sigue vigente.';
}
function _colorCapasDirectiva() {
  const n = parseInt(MOTOR_STATE.vectorMode, 10);
  if (n >= 2 && n <= 5) return 'COLOR EN CAPAS: manda el MODO VECTORIZABLE (' + n + ' tintas planas más el fondo); reparte esas tintas por capas (la tinta de acento sobre el protagonista y 1 o 2 elementos de apoyo), sin degradados ni transparencias.';
  if (MOTOR_STATE.product === 'DISPLATE' || /sublim/i.test(String(MOTOR_STATE.printMethod || ''))) return 'COLOR EN CAPAS: un color de acento propio del concepto sobre el protagonista y 1 o 2 elementos de apoyo; bordes definidos, el resto en la gama base de la paleta.';
  return 'COLOR EN CAPAS: tintas planas con borde duro para poder vectorizar; la paleta se aplica por zonas (el acento sobre el protagonista y 1 o 2 elementos de apoyo; el resto en tinta base); máximo 5 tintas más el fondo; sin degradados, brillos ni transparencias; el volumen se da con línea y trama, no con manchas de color.';
}
/* DOBLE LECTURA (mercados no cristianos): mostrar sin mostrar. A primera vista un objeto o escena cotidiana y bella;
   quien conoce la idea reconoce la segunda lectura. Sin cruces explícitas ni simbolismo doctrinal. */
const _BANCO_DOBLE_LECTURA = Object.freeze([
  'ancla con raíces (firmeza)', 'faro encendido (luz que no se esconde)', 'silla vacía en una mesa puesta (siempre hay lugar)',
  'pan partido (compartir)', 'pozo con cuerda y cubo (agua que no se acaba)', 'vid podada que echa brotes (podar para dar fruto)',
  'semilla que rompe el asfalto (morir para dar fruto)', 'llave con cadenas que caen (libertad)', 'puerta entreabierta con luz (esperanza)',
  'lámpara de aceite en un camino oscuro (un paso a la vez)', 'roca que parte el agua (firmeza ante la tormenta)', 'vasija agrietada que se vuelve a armar (restauración)'
]);
function _dobleLecturaDirectiva() {
  if (isGospelMarket() || _devocionPopular()) return '';
  return 'DOBLE LECTURA (mostrar sin mostrar): a primera vista el arte es un objeto o escena cotidiana y bella que cualquiera compraría; la segunda lectura la descubre quien conoce la idea. Sin cruces explícitas ni simbolismo doctrinal, y la segunda lectura nunca se explica ni se escribe. Recursos: (1) contraforma, el símbolo vive en el espacio vacío; (2) sombra, el objeto es normal y su sombra dice otra cosa; (3) objeto cotidiano con segunda lectura; (4) ausencia, lo que falta es lo que habla. Ejemplos que inspiran, sin copiarlos: ' + _BANCO_DOBLE_LECTURA.join('; ') + '.';
}

/* LÍMITES DEL MERCADO LAICO (afinado): se prohíbe lo doctrinal explícito y se admiten mitos y leyendas de cultura
   universal con una guarda de «misterio, no terror». */
function _tonoLatam() {
  return (String((MOTOR_STATE && MOTOR_STATE.tonoPublico) || 'auto') === 'conservador')
    ? ' TONO CONSERVADOR DEL PÚBLICO: prefiere criaturas y objetos majestuosos o amables (caravela, faro, ciervo, zorro, fénix, búho, grifo); serpientes, calaveras, dragones o cuervos solo si el concepto los pide y siempre con aire de misterio, sin amenaza, sin dientes ni garras agresivas.'
    : '';
}
function _guardaLaica() {
  if (isGospelMarket()) return '';
  if (_devocionPopular()) return _tonoLatam().slice(1) + ' ' + 'DEVOCIÓN POPULAR ADMITIDA: cruz, vírgenes, santos, velas, exvotos y altares populares como cultura viva y con respeto, sin burla y sin citas bíblicas transcritas. MISTERIO, NO TERROR: sin figuras satánicas, rituales, sangre ni gore.';
  return _tonoLatam().slice(1) + ' ' + 'LÍMITES DEL MERCADO LAICO: prohibido lo doctrinal explícito (cruz, halo o nimbo, texto bíblico, figura de Jesús, santos o ángeles con aureola). Admitidos como protagonista cuando el concepto o el motivo los nombran: caravelas, duendes, serpientes, sirenas, dragones, fénix y otras criaturas de cultura universal, tratadas con misterio y no con terror; la serpiente se lee como prudencia o sabiduría. MISTERIO, NO TERROR: sin pentagramas, cuernos demoníacos ni figuras satánicas, 666, rituales, invocaciones, sangre ni gore; calaveras, dragones y criaturas son fantasía o misterio, nunca culto ni ocultismo.\n';
}

/* Ajustes que dejan convivir la prohibición de cintas y el detalle fino con la COMPOSICIÓN EN CAPAS. */
function _excepcionCinta() {
  const n = _nivelCapas();
  return (n === 'completa' || n === 'media') ? ' EXCEPCIÓN (texto en capas): la cinta o placa pequeña del microtexto o del apoyo sí se admite, integrada al dibujo.' : '';
}
function _detalleHeavyCapas(txt) {
  if (_nivelCapas() !== 'completa') return txt;
  return String(txt)
    .replace('Evita que líneas finas, textura o detalles delicados debiliten la silueta.', 'La silueta se arma con masas y contornos gruesos; el detalle interior (plumas, pelaje, grietas, rayado) sí se trabaja, con rayado en áreas amplias.')
    .replace('Prohibido: líneas finas, microdetalle, tramas uniformes que cierren el aire.', 'Prohibido: microdetalle ilegible a tamaño real y tramas uniformes que cierren el aire.');
}

function _capasDirectiva(opts) {
  const nivel = _nivelCapas();
  if (nivel === 'ninguna') return '';
  const conObjeto = !opts || opts.objeto !== false;
  const conTexto = !opts || opts.texto !== false;
  const conApoyos = !opts || opts.apoyos !== false;
  const partes = [];
  if (conObjeto) {
    const dl = _dobleLecturaDirectiva();
    if (dl) partes.push(dl);
    const entero = 'PROTAGONISTA COMPLETO: si es un ser vivo o una figura, se ve entero y reconocible (cabeza, rostro, melena u orejas, extremidades visibles); ningún elemento lo atraviesa, lo parte ni lo oculta a trozos; casco, corona o armadura lo visten sin tapar sus rasgos y las armas o herramientas pasan por detrás, por los lados o por debajo, nunca por la cara.';
    const golpe = (_letraGiganteActiva() && MOTOR_STATE.product !== 'GORRA' ? 'UNA SOLA PIEZA' : 'ÁREA PEQUEÑA') + ', GOLPE GRANDE: pocas piezas, pero enormes. ' + (conApoyos ? 'El protagonista llena el área y empuja sus bordes; 1 o 2 elementos de apoyo lo muerden, lo sostienen o salen de él, cada uno ligado por un verbo. ' : 'El protagonista solo, llenando el área y empujando sus bordes. ') + 'Masas negras rotundas, contorno grueso y detalle interior en formas gordas (cortes, rayado ancho, manchas); nunca línea fina ni icono simple. Si es un ser vivo o una figura, su gesto se reconoce de un vistazo; puede ir recortado a propósito por el borde, pero nada le tapa los rasgos.';
    if (_letraGiganteActiva() && MOTOR_STATE.product !== 'GORRA') partes.push('PROFUNDIDAD (obligatoria): luz dura de un solo lado y sombra negra que esculpe el volumen; tres valores bien separados (luz, medio y sombra) en tintas planas; solapes claros entre lo cercano y lo lejano; pelo, piel, tela o metal dibujados por mechones, pliegues y cortes, nunca un relleno plano con contorno parejo.' + (/^gospel/.test(String(MOTOR_STATE.market || '')) ? ' Prohibido el acabado de caricatura infantil o de pegatina: rostros con peso y dignidad.' : ''));
    if (nivel === 'golpe') partes.push(golpe);
    else if (!conApoyos) partes.push('PROFUNDIDAD LITERAL: un solo objeto protagonista, grande y detallado, con la textura propia de cada material, nunca un icono simple. ' + entero);
    else if (nivel === 'completa') partes.push('COMPOSICIÓN EN CAPAS: trabaja el arte como un ilustrador en Photoshop, no como un objeto suelto. (1) UN protagonista grande y detallado. (2) De 3 a 5 elementos de apoyo del mismo campo del concepto (su material, su acción o su símbolo), cada uno ligado al protagonista por un verbo (lo envuelve, lo atraviesa, nace de él, cae de él, lo sostiene); ninguno suelto, y nada decorativo ajeno al concepto. (3) Tres planos: lo de delante cruza por delante del protagonista, el protagonista en el medio y lo del fondo apenas asoma. (4) Las siluetas se cruzan y forman UNA masa compacta. (5) Profundidad literal: la textura propia de cada material, detalle alto, nunca simplificado ni tipo icono. ' + entero);
    else if (nivel === 'media') partes.push('COMPOSICIÓN EN CAPAS (media): un protagonista grande y de 2 a 3 elementos de apoyo del mismo campo del concepto, cada uno ligado por un verbo, en dos planos (delante y detrás) y una sola masa compacta; detalle medio, siluetas legibles a tamaño reducido. ' + entero);
    else partes.push('COMPOSICIÓN EN CAPAS (mínima): un protagonista claro y como mucho 1 elemento de apoyo ligado por un verbo; trazo grueso y silueta simple que se lea a tamaño pequeño; sin planos múltiples. ' + entero);
  }
  if (conTexto) {
    const reglas = ' REGLAS DEL TEXTO: máximo 3 estilos de lettering y ninguno es una sans gruesa genérica; una palabra domina (tamaño 1), la segunda mide un tercio y el microtexto una décima parte; cada letra de la frase principal se ve al menos en sus dos tercios y lo que la tapa son objetos del dibujo, nunca cuadros ni sombras artificiales; el texto se integra con el objeto (se cruza, se envuelve, se tapa en parte), no se pega encima.';
    if (nivel === 'completa') partes.push('TEXTO EN CAPAS (de atrás hacia delante): capa 1, si hay apoyo, en grande y solo contorno fino sin relleno al fondo, tapada en parte por el protagonista y sin leerse primero; capa 2, la frase principal en dos tamaños con lettering distinto (la palabra clave enorme y tallada o forjada según el material del concepto, la otra pequeña y de otro carácter, p. ej. pincel seco o serif alargada); capa 3, el microtexto sobre una cinta o placa al frente.' + reglas);
    else if (nivel === 'media') partes.push('TEXTO EN CAPAS (medio): la frase principal en dos tamaños con lettering distinto y un objeto del dibujo que la cruza; el apoyo o el microtexto en cinta pequeña; sin capa fantasma de fondo.' + reglas);
    else if (nivel === 'golpe') partes.push('TEXTO CON PESO: ' + (_letraGiganteActiva() && MOTOR_STATE.product !== 'GORRA' ? 'pocas palabras' : 'de 1 a 4 palabras') + ' que son masa, no rótulo; llenan el ancho que les da la composición, con contorno doble o sombra sólida; el dibujo las atraviesa, las muerde o se apoya en ellas; sin microtexto.');
    else partes.push('TEXTO (mínimo): una sola frase corta en un solo lettering, grande y legible, sin capas ni microtexto.');
  }
  partes.push(_colorCapasDirectiva());
  return partes.join(' ') + '\n';
}

/* Textos que propone la IA de imagen (pedido del usuario): si el usuario NO escribió mensaje, apoyo o microtexto,
   el prompt le ORDENA a la IA proponerlos a partir del concepto, con reglas claras de qué sí y qué no. */
function _microPermitido() { return String(MOTOR_STATE.microTextMode || 'auto') !== 'ninguno'; }
const _PROPONER_FRASE = 'NO ESCRITO POR EL USUARIO: PROPÓN TÚ UNA SOLA FRASE principal corta (3 a 5 palabras), original, concreta y nativa en el idioma del mercado, derivada del concepto (no copies el concepto ni describas la imagen); decídela una vez y escribe el texto final exacto, idéntico en A/B/C donde la jerarquía admita texto';
const _PROPONER_APOYO = 'NO ESCRITO POR EL USUARIO: propón TÚ una frase de apoyo breve (3 a 5 palabras) que amplíe el mensaje sin repetirlo ni añadir datos; solo donde la jerarquía admita texto y si aporta valor';
function _reglaBiblica() {
  return isGospelMarket() ? ' Sin citas ni versículos transcritos y sin referencias bíblicas que el concepto no nombre; si el concepto es un pasaje, deriva una frase propia breve de su idea, sin transcribirlo.' : '';
}
/* Piezas de pocos centímetros: la letra chica no se lee. No se exige ni se ofrece; lo que escriba el usuario se respeta. */
const _SIN_LETRA_CHICA = ['GORRA', 'FUNDA MÓVIL', 'STICKER INDIVIDUAL TROQUELADO'];
function _productoSinLetraChica() { return _letraGiganteActiva() || _SIN_LETRA_CHICA.indexOf(MOTOR_STATE.product) !== -1 || (typeof _tamanoEstampado === 'function' && (_tamanoEstampado() || {}).id === 'pecho'); }
function _directivaTextosIA(hayMensaje, hayApoyo) {
  const partes = [];
  if (!hayMensaje) partes.push('FRASE PRINCIPAL: ' + _PROPONER_FRASE + '.' + _reglaBiblica());
  const _apoyoUsuario = String(MOTOR_STATE.support || '').trim();
  if (!hayApoyo) partes.push('APOYO: ' + _PROPONER_APOYO + '.');
  else if (_apoyoUsuario && !String(MOTOR_STATE.message || '').trim()) partes.push('APOYO ESCRITO POR EL USUARIO (literal, sin cambiar palabras): «' + _apoyoUsuario + '»; solo donde la jerarquía admita texto.');
  const _microUsuario = String(MOTOR_STATE.microtextos || '').trim();
  if (_microUsuario && _microPermitido()) {
    partes.push('MICROTEXTO ESCRITO POR EL USUARIO (literal, legible al tamaño mínimo, sin añadir otros): «' + _microUsuario.split('|').map(function (x) { return x.trim(); }).filter(Boolean).join('» · «') + '».');
  } else if (_productoSinLetraChica()) {
    partes.push('MICROTEXTO: ninguno (' + (_letraGiganteActiva() ? 'aquí la frase es el dibujo; nada de cintas ni remates' : 'en este producto la pieza es pequeña y la letra chica no se lee') + ').');
  } else if (_microPermitido() && typeof _nivelCapas === 'function' && (_nivelCapas() === 'completa' || _nivelCapas() === 'media')) {
    const _comp = _nivelCapas() === 'completa';
    partes.push('MICROTEXTO (OBLIGATORIO en este nivel de capas, no se omite): ' + (_comp ? 'incluye DOS líneas pequeñas' : 'incluye UNA línea pequeña') + ' sobre cinta o placa integrada al dibujo, ' + (_comp ? 'una con el nombre de la serie y otra con un remate propuesto por ti de 3 a 5 palabras que cierre la idea' : 'con un remate propuesto por ti de 3 a 5 palabras') + '; legibles al tamaño mínimo, sin cifras, fechas, URLs ni datos inventados. Esto prevalece sobre cualquier "cero microtexto" del producto.' + (_comp ? ' APOYO EN CAPAS: si el apoyo es solo una referencia, además propón una segunda línea de apoyo de 3 a 5 palabras para la capa del fondo.' : ''));
  } else partes.push(_microPermitido()
    ? 'MICROTEXTO: puedes añadir hasta 2 líneas pequeñas de apoyo (nombre de la serie, remate corto) solo si suman al diseño, respetando el tamaño mínimo indicado; sin cifras, fechas, URLs ni datos inventados; si no suman, omítelas. Esto prevalece sobre cualquier "cero microtexto" del producto, que se refiere a letra ilegible: estas líneas deben leerse bien al tamaño mínimo.'
    : 'MICROTEXTO: ninguno (el usuario eligió "Sin micro-texto").');
  return 'TEXTOS QUE PROPONE LA IA: ' + partes.join(' ') + '\n';
}

/* Enrutamiento explícito de motores.
   La clasificación conserva los mercados que ya operaban como Secular y protege
   Gospel ES/EN. "custom" (Personalizado) es una opción real del selector y se
   enruta de forma EXPLÍCITA al motor secular, igual que el resto. Los mercados
   desconocidos o vacíos siguen bloqueados: nunca se interpretan como Secular
   por simple descarte. */
const _MARKET_ENGINE_ROUTING = Object.freeze({
  gospel_es: 'gospel',
  gospel_en: 'gospel',
  global_en: 'secular',
  global_es: 'secular',
  colombia: 'secular',
  anglo: 'secular',
  latam: 'secular',
  spain: 'secular',
  diaspora_col: 'secular',
  custom: 'secular',
  // Alias histórico usado por integraciones/pruebas anteriores; no es opción del selector UI.
  christian: 'secular'
});

function resolveEngineForMarket(marketId) {
  const market = String(marketId || '').trim();
  const engine = Object.prototype.hasOwnProperty.call(_MARKET_ENGINE_ROUTING, market)
    ? _MARKET_ENGINE_ROUTING[market]
    : null;
  return engine
    ? { status: 'resolved', engine: engine, market: market }
    : { status: 'unclassified', market: market || null };
}

function _requireResolvedMarketEngine(action) {
  const resolution = resolveEngineForMarket(MOTOR_STATE.market);
  if (resolution.status === 'resolved') return true;
  const message = 'El mercado "' + (resolution.market || 'vacío')
    + '" no tiene un motor asignado. Selecciona un mercado Gospel o Secular configurado antes de '
    + (action || 'continuar') + '.';
  const statusEl = document.getElementById('status');
  if (statusEl) statusEl.textContent = message;
  console.warn('[Motor] Operación detenida: ' + message);
  return false;
}

function isGospelMarket() {
  return resolveEngineForMarket(MOTOR_STATE.market).engine === 'gospel';
}
function isSecularMarket() {
  return resolveEngineForMarket(MOTOR_STATE.market).engine === 'secular';
}

/* La identidad cromática declarada limita las familias elegibles del mercado secular. */
function _secularPaletteFamilies(identity) {
  const t = _normalizeTxt(identity || '');
  if (!t) return [];
  const groups = [
    { re: /\b(?:neon|cyber|fluor|fluorescen)\b/, families: ['neón / cyber', 'flúor / risografía', 'pastel ácido / vapor'] },
    { re: /\b(?:earth|tierra|calida?|calidez|terracota|ocre|arena|olive|oliva|warm)\b/, families: ['tierra cálida', 'bosque / sage', 'retro vibrante'] },
    { re: /\b(?:blue|azul|cian|cyan|turquesa|cold|frio)\b/, families: ['mínimo frío', 'neón / cyber', 'flúor / risografía'] },
    { re: /\b(?:green|verde|sage|salvia|forest|bosque)\b/, families: ['bosque / sage', 'industrial', 'neón / cyber'] },
    { re: /\b(?:red|rojo|crimson|burgundy|vino|escarlata)\b/, families: ['noche / contraste', 'tinta / ritual', 'retro vibrante'] },
    { re: /\b(?:purple|violet|violeta|morado|pink|rosa|magenta|lila)\b/, families: ['pastel ácido / vapor', 'retro vibrante', 'neón / cyber'] },
    { re: /\b(?:black|negro|white|blanco|monochrome|monocromo|dark|oscuro)\b/, families: ['noche / contraste', 'tinta / ritual', 'industrial'] },
    { re: /\b(?:gold|oro|dorado|premium|metallic|metalico)\b/, families: ['dorado / premium', 'noche / contraste', 'papel / suave'] },
    { re: /\b(?:gray|grey|gris|silver|plata|concrete|concreto)\b/, families: ['mínimo frío', 'industrial', 'papel / suave'] },
    { re: /\b(?:pastel|soft|suave|lavanda)\b/, families: ['papel / suave', 'pastel ácido / vapor', 'bosque / sage'] }
  ];
  const available = Object.keys(_COLOR_FAMILIES || {});
  const out = [];
  groups.forEach(function (g) {
    if (g.re.test(t)) g.families.forEach(function (f) {
      if (available.indexOf(f) !== -1 && out.indexOf(f) === -1) out.push(f);
    });
  });
  return out;
}

function _resolveSecularCopy(message, concept) {
  const explicit = String(message || '').trim().replace(/\s+/g, ' ');
  if (explicit) return explicit;
  const anchor = String(concept || '').trim().replace(/\s+/g, ' ');
  if (!anchor || anchor === '—') return '';
  /* Solo un concepto corto se usa como frase; uno largo no se imprime ni se cambia por una frase genérica. */
  return _canonicalExploreCopy(anchor) || '';
}

function isColombiaMarket() { return MOTOR_STATE.market === 'colombia'; }
function isGlobalMarket() { return MOTOR_STATE.market === 'global_en' || MOTOR_STATE.market === 'global_es' || MOTOR_STATE.market === 'anglo'; }

function _marketSubnicheIds() {
  try {
    if (typeof getSubnicheIdsForMarket !== 'function') return [];
    return getSubnicheIdsForMarket(MOTOR_STATE.market, 'evergreen', MOTOR_STATE.region)
      .concat(getSubnicheIdsForMarket(MOTOR_STATE.market, 'temporada', MOTOR_STATE.region));
  } catch (e) { return []; }
}

function _normalizeTxt(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

/* Cada palabra clave se prepara una sola vez: era la mitad del tiempo de una generación. */
const _REGLAS_PALABRA = new Map();
function _containsNormalizedKeyword(text, keyword) {
  let regla = _REGLAS_PALABRA.get(keyword);
  if (regla === undefined) {
    const term = _normalizeTxt(keyword).trim().replace(/\s+/g, ' ');
    regla = term ? new RegExp('(^|[^a-z0-9])' + term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+') + '($|[^a-z0-9])') : null;
    _REGLAS_PALABRA.set(keyword, regla);
  }
  return !!regla && regla.test(text);
}

/* Último subnicho detectado: la misma idea se consultaba cientos de veces por generación. */
let _ultimaDeteccion = { clave: null, valor: null };

/* Subnicho elegido por el usuario, o detectado del concepto+mensaje
   RESTRINGIDO a los subnichos del mercado activo.
   Antes, con subnicho 'Auto' el pool era solo OBJECT_BANK_COMMON (20 objetos)
   en todos los mercados: por eso salían siempre los mismos objetos. */
function effectiveSubniche() {
  if (MOTOR_STATE.subniche && MOTOR_STATE.subniche !== 'auto') return MOTOR_STATE.subniche;

  // Mercado de un solo subnicho (gospel): no depende de la detección por
  // keywords. Antes, un concepto en otro idioma devolvía null y el pool
  // quedaba VACÍO (0 objetos) porque gospel no admite el banco común.
  const ids = _marketSubnicheIds();
  const uniq = ids.filter(function (v, i) { return ids.indexOf(v) === i; });
  if (uniq.length === 1) return uniq[0];

  const clave = JSON.stringify([ids, MOTOR_STATE.concept, MOTOR_STATE.message]);
  if (_ultimaDeteccion.clave === clave) return _ultimaDeteccion.valor;

  const t = _normalizeTxt(MOTOR_STATE.concept) + ' ' + _normalizeTxt(MOTOR_STATE.message);
  if (!t.trim()) return null;

  let best = null, bestScore = 0;
  ids.forEach(function (id) {
    let kws = [];
    if (typeof getKeywordsForSubniche === 'function') kws = getKeywordsForSubniche(id) || [];
    if (!kws.length && typeof POD_SUBNICHES !== 'undefined' && POD_SUBNICHES[id] && POD_SUBNICHES[id].keywords) {
      kws = POD_SUBNICHES[id].keywords;
    }
    let score = 0;
    kws.forEach(function (kw) { if (_containsNormalizedKeyword(t, kw)) score++; });
    if (score > bestScore) { bestScore = score; best = id; }
  });
  _ultimaDeteccion = { clave: clave, valor: bestScore > 0 ? best : null };
  return _ultimaDeteccion.valor;
}

/* Subnicho que corresponde a un dominio elegido, en el idioma/mercado activo.
   dominios.js mapeaba los 9 dominios no-gospel a subnichos colombianos *_col
   (quemado): OFICIO en Global apuntaba a oficios_emprendimiento_col. */
function subnicheForDominio(dom) {
  if (!dom || isGospelMarket()) return null;
  if (_marketSubnicheIds().indexOf(dom) !== -1) return dom;
  if (typeof POD_DOMINIOS_COMERCIAL === 'undefined') return null;
  const defs = typeof POD_DOMINIOS_STREET !== 'undefined' ? POD_DOMINIOS_STREET : {};
  const d = POD_DOMINIOS_COMERCIAL[dom] || defs[dom];
  if (!d) return null;
  if (isColombiaMarket() || (!isGlobalMarket() && MOTOR_STATE.market === 'diaspora_col')) {
    return d.subniche_col || d.subniche || null;
  }
  return d.subniche_global || null;
}

/* Cara del estampado (frente/espalda/auto). Auto resuelve la cara natural del
   producto: FRENTE salvo en soportes cuya colocación canónica es la trasera.
   DEVUELVE null para productos sin caras (DISPLATE: pieza de pared), aunque
   quede un valor residual del selector oculto de otro producto. */
function _stampSideForProduct() {
  if (MOTOR_STATE.product === 'DISPLATE') return null;
  if (MOTOR_STATE.product === 'FUNDA MÓVIL') return 'espalda';
  if (['GORRA', 'MUG', 'STICKER INDIVIDUAL TROQUELADO', 'STICKER SHEET'].indexOf(MOTOR_STATE.product) !== -1) return 'frente';
  const sel = MOTOR_STATE.stampSide || 'auto';
  if (sel === 'frente' || sel === 'espalda') return sel;
  const pl = String(_PLACEMENT[MOTOR_STATE.product] || '').toLowerCase();
  const espalda = /trasera|espalda/.test(pl);
  const frente = /frontal|frente|pecho/.test(pl);
  return (espalda && !frente) ? 'espalda' : 'frente';
}

/* TAMAÑO DEL ESTAMPADO: medida real sobre la prenda. Estándar = 10–12 pulgadas de ancho y unos 8 cm bajo el
   cuello (medida habitual de imprenta y marketplaces). La proporción frente a la prenda va escrita porque la IA
   de imagen no entiende centímetros. Productos sin prenda (gorra, mug, stickers…) devuelven null. */
const _TAMANOS_PRENDA = {
  estandar: { nombre: 'ESTÁNDAR', cm: '25–28 cm de ancho y 33 cm de alto como máximo', ref: 'cerca de la mitad del ancho de la prenda, medido de axila a axila', frente: 'centrado en el pecho, empieza unos 8 cm debajo del cuello y termina antes de la cintura', espalda: 'centrado en la espalda, empieza unos 8 cm debajo del cuello y termina antes de la cintura' },
  pecho: { nombre: 'PEQUEÑO', cm: '9–10 cm de ancho', ref: 'cerca de una quinta parte del ancho de la prenda', frente: 'en el pecho izquierdo de quien la lleva, a la altura de la axila', espalda: 'centrado en la parte alta de la espalda, justo debajo del cuello' },
  grande: { nombre: 'GRANDE', cm: '35–40 cm de ancho y 45 cm de alto como máximo', ref: 'cerca de tres cuartas partes del ancho de la prenda', frente: 'centrado en el frente, empieza unos 6 cm debajo del cuello, sin tocar costuras ni dobladillo', espalda: 'centrado en la espalda, empieza unos 6 cm debajo del cuello, sin tocar costuras ni dobladillo' }
};
const _TAMANOS_ESTAMPADO = {
  'CAMISETA SOFT': _TAMANOS_PRENDA, 'CAMISETA APPAREL': _TAMANOS_PRENDA, 'ILUSTRACION PREMIUM APPAREL': _TAMANOS_PRENDA,
  'HOODIE': {
    estandar: Object.assign({}, _TAMANOS_PRENDA.estandar, { cm: '25–28 cm de ancho y 28 cm de alto como máximo', frente: 'centrado entre el cuello y el bolsillo canguro, sin tocar ni tapar el bolsillo' }),
    pecho: _TAMANOS_PRENDA.pecho,
    grande: Object.assign({}, _TAMANOS_PRENDA.grande, { refFrente: 'cerca de tres quintas partes del ancho de la prenda', cm: 'frente: 33–35 cm de ancho y 33 cm de alto como máximo; espalda: 35–40 cm de ancho y 45 cm de alto como máximo', frente: 'centrado entre el cuello y el bolsillo canguro, sin tocar ni tapar el bolsillo' })
  },
  'TOTE BAG': {
    estandar: { nombre: 'ESTÁNDAR', cm: '22–25 cm de ancho y 28 cm de alto como máximo', ref: 'cerca de dos tercios del ancho de la bolsa', frente: 'centrado en la cara de la bolsa, lejos de asas y costuras' },
    pecho: { nombre: 'PEQUEÑO', cm: '10–12 cm de ancho', ref: 'cerca de un tercio del ancho de la bolsa', frente: 'centrado en la cara de la bolsa' },
    grande: { nombre: 'GRANDE', cm: '28–30 cm de ancho y 30 cm de alto como máximo', ref: 'cerca de cuatro quintas partes del ancho de la bolsa', frente: 'centrado en la cara de la bolsa, sin tocar asas ni costuras' }
  },
  'MOCHILA': {
    estandar: { nombre: 'ESTÁNDAR', cm: '18–20 cm de ancho y 20 cm de alto como máximo', ref: 'cerca de dos tercios del ancho del panel frontal', frente: 'centrado en el panel frontal, sin tocar cierres ni costuras' },
    pecho: { nombre: 'PEQUEÑO', cm: '9–10 cm de ancho', ref: 'cerca de un tercio del ancho del panel frontal', frente: 'centrado en el bolsillo delantero' },
    grande: { nombre: 'GRANDE', cm: '24–26 cm de ancho y 26 cm de alto como máximo', ref: 'cerca de cinco sextas partes del ancho del panel frontal', frente: 'centrado en el panel frontal, sin tocar cierres ni costuras' }
  }
};
function _mochilaToda() {
  return MOTOR_STATE.product === 'MOCHILA' && MOTOR_STATE.stampSize === 'toda';
}
/* Mochila toda impresa (Redbubble): cambia las reglas de «estampado al frente» por las de tela entera. */
function _aplicarMochilaToda(o) {
  if (!_mochilaToda() || o.indexOf('\nPRODUCTO: ') === -1) return o;
  const patron = typeof _isPatternModeActive === 'function' && _isPatternModeActive();
  const regla = 'MOCHILA TODA IMPRESA (Redbubble; manda sobre cualquier otra medida o ubicación de este prompt): la mochila se arma con varias piezas de tela, todas impresas; correas, cierres y espalda son negros. '
    + (patron ? 'Cada ficha es UN PATRÓN CONTINUO cuadrado, sin costuras visibles, que sirve para todas las piezas; ningún motivo importante depende de un lugar fijo.'
      : 'Cada ficha son DOS imágenes aparte. (1) ARTE PRINCIPAL para la cara del frente: vertical 3900×4575 px, a sangre, con el protagonista y la frase juntos en el centro, el fondo continuo hasta los bordes y nada indispensable cerca de ellos. (2) PATRÓN CONTINUO cuadrado para las demás piezas: mismos colores y textura, sin texto ni protagonista, sin costuras visibles. El LAYOUT se aplica solo al arte principal.');
  return o.replace(/\nPRODUCTO: MOCHILA:[^\n]*/g, '\nPRODUCTO: MOCHILA toda impresa: el arte cubre la tela entera; cierres, costuras y correas pasan por encima.\n' + regla)
    .replace(/motivo contenido para panel frontal o bolsillo delantero/g, 'arte a sangre para la cara del frente')
    .replace(/composición contenida respetando cierres, costuras y correas/g, 'protagonista y frase al centro')
    .replace(/panel frontal o bolsillo delantero/g, 'cara del frente y patrón en las demás piezas')
    .replace(/\nMARGENES DE SEGURIDAD: [^\n]*/g, '\nMARGENES DE SEGURIDAD: nada indispensable cerca de los bordes.')
    .replace(/areaImprimible=[^;]+; (dimensionesArchivo=[^;]+; )?/g, 'areaImprimible=todas las piezas de tela; dimensionesArchivo=3900x4575px; ')
    .replace(/respetar cierres, costuras, correas y bordes del bolsillo/g, 'lo importante lejos de cierres y costuras')
    .replace(/PROPORCION: el arte ocupa [^;]+;/g, 'PROPORCION: el arte cubre todo el lienzo;')
    .replace(/VISTAS: dos mockups de mochila[^\n]*?herrajes\./g, 'VISTAS: dos mockups de mochila totalmente estampada (frontal y tres cuartos) más el arte principal y el patrón por separado.')
    .replace(/plantilla exacta panel frontal y bolsillo Sublimex/g, 'plantilla de Redbubble para ubicar cierres y bolsillo');
}
/* Letras grandes detrás del dibujo: solo si el usuario las escribe y el producto tiene área para ello. */
function _letrasDetras() {
  const t = String(MOTOR_STATE.backText || '').replace(/\s+/g, ' ').trim();
  if (!t || MOTOR_STATE.workflowMode === 'variation' || /^(GORRA|MUG|FUNDA|STICKER)/.test(String(MOTOR_STATE.product || ''))) return '';
  return t;
}
const _LETRAS_POS = {
  auto: 'de lado a lado del arte', arriba: 'en la parte alta del arte, de lado a lado, asomando por encima del dibujo',
  fondo: 'ocupando casi todo el alto y el ancho del arte, como fondo', arco: 'en arco por encima del dibujo, siguiendo su silueta',
  partidas: 'repartidas en una parte arriba y otra abajo, con el dibujo en medio'
};
const _LETRAS_ACABADO = {
  auto: 'con el acabado que pida el estilo y la mano de cada ficha (no las hagas siempre en contorno)',
  contorno: 'en solo contorno (línea sin relleno)', relleno: 'rellenas de un color sólido de la paleta',
  material: 'construidas con el material del tema (piedra, madera, fuego, hueso u otro que nombre el concepto)',
  rotas: 'rotas y gastadas, con grietas y desgaste', volumen: 'con volumen: sombra o relieve'
};
function _formaLetrasDetras() {
  return (_LETRAS_POS[MOTOR_STATE.backPos] || _LETRAS_POS.auto) + '; ' + (_LETRAS_ACABADO[MOTOR_STATE.backFinish] || _LETRAS_ACABADO.auto);
}
function _aplicarLetrasDetras(o) {
  const t = _letrasDetras();
  if (!t || o.indexOf('\nPRODUCTO: ') === -1) return o;
  const regla = 'LETRAS GRANDES DETRÁS (las escribió el usuario; se imprimen en las tres fichas): «' + t + '» en letras enormes, DETRÁS del dibujo, que las tapa en parte sin que ninguna letra deje de reconocerse. Colocación y acabado: ' + _formaLetrasDetras() + '. Siempre más apagadas que la frase principal, que va delante. No cuentan en los porcentajes de jerarquía y son la excepción a cualquier regla que separe texto y dibujo o prohíba texto detrás.';
  return o.replace(/\n(PRODUCTO: [^\n]*)\n/, function (x, l) { return '\n' + l + '\n' + regla + '\n'; })
    .replace(/^(EL CONCEPTO NO ES TEXTO DEL ARTE[^\n]*)$/gm, '$1 Excepción: lo pedido en LETRAS GRANDES DETRÁS sí se escribe, una sola vez.')
    .replace(/^(RESOLUCIÓN DE CONTRADICCIONES[^\n]*)$/gm, '$1 Excepción: LETRAS GRANDES DETRÁS se cumple siempre.');
}
function _tamanoEstampado() {
  if (_mochilaToda()) return null;
  const tabla = _TAMANOS_ESTAMPADO[MOTOR_STATE.product];
  if (!tabla || (typeof _isPatternModeActive === 'function' && _isPatternModeActive())) return null;
  const id = tabla[MOTOR_STATE.stampSize] ? MOTOR_STATE.stampSize : 'estandar';
  const t = tabla[id];
  const cara = (t.espalda && _stampSideForProduct() === 'espalda') ? 'espalda' : 'frente';
  const cm = t.cm.indexOf('espalda: ') === -1 ? t.cm : t.cm.split('; ')[cara === 'espalda' ? 1 : 0].replace(/^(frente|espalda): /, '');
  return { id: id, nombre: t.nombre, cm: cm, ref: (cara === 'frente' && t.refFrente) || t.ref, cara: cara, lugar: t[cara] };
}
/* Escribe el tamaño una sola vez y quita del prompt lo que lo contradice. */
function _aplicarTamano(o) {
  const t = _tamanoEstampado();
  if (!t || o.indexOf('\nPRODUCTO: ') === -1) return o;
  const regla = 'TAMAÑO DEL ESTAMPADO (manda sobre cualquier otra medida, ubicación o palabra como «amplio» u «oversized» de este prompt): ' + t.nombre + ': ' + t.cm + ', ' + t.ref + '; ' + t.lugar + '. Se ve tela limpia a ambos lados, arriba y abajo. Es igual en las tres fichas y en todos los mockups y miniaturas de color; el arte plano que se muestra aparte puede verse más grande, pero sobre el producto conserva este tamaño. Los porcentajes de texto y dibujo se miden dentro del arte, nunca contra la prenda. En tallas infantiles se reduce en proporción.';
  const lugar = { estandar: t.cara === 'espalda' ? 'espalda centrada, tamaño estándar' : 'pecho centrado, tamaño estándar', pecho: t.cara === 'espalda' ? 'parte alta de la espalda, tamaño pequeño' : 'pecho izquierdo, tamaño pequeño', grande: t.cara === 'espalda' ? 'espalda amplia, tamaño grande' : 'frente amplio, tamaño grande' }[t.id];
  o = o.replace(/PROPORCION: el arte ocupa \d+-\d+% del ancho y \d+-\d+% del alto del area imprimible;/g, 'PROPORCION: la de TAMAÑO DEL ESTAMPADO;');
  if (/CAMISETA|ILUSTRACION|HOODIE/.test(MOTOR_STATE.product)) {
    if (t.id !== 'estandar' || t.cara === 'espalda') o = o.replace(/pecho centrado o espalda(?: media|, según la cara pedida); tamaño según TAMAÑO DEL ESTAMPADO/g, lugar);
    if (t.id !== 'estandar') o = o.replace(/gráfico de pecho medio FRONTAL por defecto \(la espalda solo si la ficha la pide\)|gráfico de espalda media \(todas las fichas piden ESPALDA\)|(?:pecho|espalda) centrad[oa] medi[oa](?: \(frente\)| por defecto| \(todas las fichas piden ESPALDA\))?(?:; la espalda solo si la ficha la pide)?/g, lugar);
    if (t.id === 'grande') {
      const ancho = t.cm.indexOf('33–35') === 0 ? '' : '40x45cm';
      if (ancho) o = o.replace(/areaImprimible=[\d.]+x[\d.]+cm; dimensionesArchivo=[\d.]+x[\d.]+cm/g, 'areaImprimible=' + ancho + '; dimensionesArchivo=' + ancho);
      o = o.split(' No uses lógica de póster, mural ni composición de prendas oversize.').join(' No uses lógica de póster ni mural.').split(' No uses composiciones oversized de hoodie ni lógica de póster.').join(' No uses lógica de póster.');
    }
  }
  o = o.replace(/\n(PRODUCTO: [^\n]*)\n/, function (m, l) { return '\n' + l + '\n' + regla + '\n'; });
  return o.replace(/\n(CARA DEL ESTAMPADO: [^\n]*)/g, function (m, l) { return '\n' + l + '\nTAMAÑO EN EL PRODUCTO: ' + t.nombre.toLowerCase() + ', ' + t.ref + ', con tela limpia alrededor.'; });
}

/* Regiones cuyo banco (getBankForSubniche usa la REGIÓN) está en inglés.
   Si el mercado no declara idioma ('auto'), hay que inferirlo por la misma
   región o el banco común quedaba en español junto a un subnicho en inglés
   (mercado "custom": pool con 20 objetos ES + 4 EN). */
const _EN_BANK_REGIONS = ['global', 'us', 'uk', 'ca', 'au', 'anglo', 'universal_en'];

function _commonBankForMarket() {
  let lang = null;
  try {
    if (typeof getMarket === 'function') lang = (getMarket(MOTOR_STATE.market) || {}).language || null;
  } catch (e) {}
  if (!lang || lang === 'auto') {
    lang = _EN_BANK_REGIONS.indexOf(MOTOR_STATE.region) !== -1 ? 'en' : 'es';
  }
  if (lang === 'en') return _OBJECT_BANK_COMMON_EN;
  return _OBJECT_BANK_COMMON;
}

function getObjectPool() {
  let pool = [];
  const dom = dominioEfectivo();
  const gospel = isGospelMarket();
  const domSub = subnicheForDominio(dom);
  const sub = domSub || effectiveSubniche();

  // 1) Dominio: banco propio del mercado. Gospel usa sus 12 dominios doctrinales;
  //    no-gospel usa el subnicho del dominio YA RESUELTO PARA EL MERCADO.
  if (dom) {
    try {
      if (gospel && typeof getDominiosGospel === 'function') {
        const g = getDominiosGospel(MOTOR_STATE.market) || {};
        if (g[dom] && Array.isArray(g[dom].objetos) && g[dom].objetos.length) {
          pool = g[dom].objetos.slice();
        }
      } else if (!gospel) {
        if (domSub && typeof getBankForSubniche === 'function' && _marketSubnicheIds().indexOf(domSub) !== -1) {
          pool = getBankForSubniche(domSub, MOTOR_STATE.region, MOTOR_STATE.market);
        }
      }
    } catch (e) {}
  }

  // 2) Subnicho (elegido o detectado): solo si pertenece al mercado activo
  if (!pool.length && sub && typeof getBankForSubniche === 'function') {
    let allowed = true;
    const ids = _marketSubnicheIds();
    if (ids.length && ids.indexOf(sub) === -1) allowed = false;
    if (allowed) {
      if (gospel && sub !== 'gospel_es' && sub !== 'gospel_en') allowed = false;
      if (!gospel && (sub === 'gospel_es' || sub === 'gospel_en')) allowed = false;
    }
    if (allowed) pool = getBankForSubniche(sub, MOTOR_STATE.region, MOTOR_STATE.market);
  }

  // Red de seguridad: gospel NO concatena el banco común, así que un pool
  // vacío salía con objetos "—" en las 3 fichas. Siempre queda su banco propio.
  if (gospel && !pool.length && typeof getBankForSubniche === 'function') {
    const gid = MOTOR_STATE.market === 'gospel_en' ? 'gospel_en' : 'gospel_es';
    try { pool = getBankForSubniche(gid, MOTOR_STATE.region, MOTOR_STATE.market) || []; } catch (e) {}
  }

  // Capturar la falta de banco antes de añadir objetos personales: estos no autorizan
  // a importar el banco común de otra familia.
  const explicitExploreFamilyMissingBank = MOTOR_STATE.workflowMode === 'explore'
    && MOTOR_STATE.subniche && MOTOR_STATE.subniche !== 'auto'
    && !pool.length;
  pool = _filtrarReligiosos(pool, sub);
  const personalObjs = _getPersonalObjects(MOTOR_STATE.market, sub || 'auto');
  pool = pool.concat(personalObjs);
  // Los bancos Gospel pueden especializarse por dominio además del subnicho general.
  if (dom && dom !== sub) pool = pool.concat(_getPersonalObjects(MOTOR_STATE.market, dom));
  // Banco común solo como complemento normal; nunca como fallback de una familia
  // manual que no dispone de banco compatible en el mercado activo.
  if (!gospel && !explicitExploreFamilyMissingBank) pool = pool.concat(_filtrarReligiosos(_commonBankForMarket(), sub));

  return [...new Set(pool.filter(Boolean))];
}

/* --- Resolución universal del brief de exploración --- */
function _resolveExplorationBrief() {
  const explicitConcept = String(MOTOR_STATE.concept || '').trim();
  const explicitSub = MOTOR_STATE.subniche && MOTOR_STATE.subniche !== 'auto' ? MOTOR_STATE.subniche : '';
  const domain = dominioEfectivo();
  let familyId = explicitSub || subnicheForDominio(domain) || effectiveSubniche() || '';
  let candidates = [];
  let selectedFrom = '';
  function addBank(id) {
    if (!id || typeof getBankForSubniche !== 'function') return [];
    try {
      const bank = _filtrarReligiosos(getBankForSubniche(id, MOTOR_STATE.region, MOTOR_STATE.market), id);
      const personal = _getPersonalObjects(MOTOR_STATE.market, id);
      return [...new Set((Array.isArray(bank) ? bank : []).concat(personal || []).filter(function (x) { return typeof x === 'string' && x.trim(); }))];
    } catch (e) { return []; }
  }
  if (domain && isGospelMarket() && typeof getDominiosGospel === 'function') {
    try {
      const domains = getDominiosGospel(MOTOR_STATE.market) || {};
      if (domains[domain] && Array.isArray(domains[domain].objetos)) {
        candidates = [...new Set(domains[domain].objetos.filter(Boolean).concat(_getPersonalObjects(MOTOR_STATE.market, domain) || []))];
        if (candidates.length) { familyId = domain; selectedFrom = 'domain-bank'; }
      }
    } catch (e) {}
  }
  if (!candidates.length && familyId) {
    candidates = addBank(familyId);
    if (candidates.length) selectedFrom = 'selected-family-bank';
  }
  if (!explicitSub && !domain && !candidates.length && !explicitConcept && !String(MOTOR_STATE.message || '').trim()) {
    const ids = _marketSubnicheIds().filter(function (id, i, all) {
      return id && all.indexOf(id) === i && (!isGospelMarket() || id === 'gospel_es' || id === 'gospel_en');
    });
    const eligible = [];
    ids.forEach(function (id) {
      const bank = addBank(id);
      if (bank.length) eligible.push({ id: id, bank: bank });
    });
    if (eligible.length) {
      const selected = _pick(eligible);
      familyId = selected.id;
      candidates = selected.bank;
      selectedFrom = 'market-compatible-bank';
    }
  }
  const concept = explicitConcept || (isGospelMarket() ? '' : (candidates.length ? String(_pickConceptFresh(candidates, _makeUsedKey(MOTOR_STATE.market + '|' + MOTOR_STATE.region + '|' + (familyId || 'auto'), MOTOR_STATE.product)) || '').trim() : ''));
  const detectedFamilyLabel = familyId && typeof getSubnicheLabel === 'function'
    ? (getSubnicheLabel(familyId, MOTOR_STATE.market) || familyId)
    : (familyId || 'sin familia confirmada');
  // Si el concepto fue escrito por el usuario, una detección automática no debe
  // imponerse como clasificación segura ni desviar al generador del concepto.
  const manualFamily = !!explicitSub || !!(MOTOR_STATE.dominio && MOTOR_STATE.dominio !== 'auto');
  const familyLabel = explicitConcept && !manualFamily
    ? 'orientativa (' + detectedFamilyLabel + '); prevalece el concepto del usuario'
    : detectedFamilyLabel;
  return {
    concept: concept, familyId: familyId, familyLabel: familyLabel,
    bankFound: candidates.length > 0,
    selectedFrom: selectedFrom || (explicitSub ? 'selected-family-without-bank' : 'no-compatible-bank'),
    hasUserConcept: !!explicitConcept,
    message: String(MOTOR_STATE.message || '').trim(),
    support: String(MOTOR_STATE.support || '').trim()
  };
}

/* --- Construcción de candidato --- */
/* Elegir un valor de eje sin repetir el de las variantes anteriores de ESTE
   candidato. Las preferencias (sesgo de audiencia/producto) son sesgo, no
   candado: si el sesgo ya se agotó, se amplía al pool completo. Sin esto,
   formaSimbolo salía siempre de los 2 valores de formaPref de una misma
   audiencia compartida â†’ jamás había 3 valores distintos â†’ ejesOk=false
   siempre â†’ generateSet() nunca marcaba passed=true (comprobado: 0/3000). */
/* Rutas visuales exclusivas A/B/C. Conservan el mismo ancla semántica:
   cambian el modo de representación, no el concepto ni los objetos autorizados. */
const _VISUAL_EXPRESSION_ROUTES = {
  A: 'FORMA SÓLIDA / MASA: expresa el mismo concepto autorizado como una sola masa compacta de silueta clara. Si el concepto es concreto (escena, personaje, animal, objeto o pasaje), esa masa ES su dibujo completo y reconocible; si es abstracto, un protagonista concreto y reconocible que lo encarne, resuelto como esa masa. Fuera de lo que nombra el concepto, no añadas escena ni objetos físicos nuevos (same authorized concept).',
  B: 'GESTO / DIRECCIÓN: expresa el mismo concepto autorizado con una dirección clara y abierta. Si el concepto es concreto, dibújalo completo y en acción, con el movimiento o la mirada marcando esa dirección; si es abstracto, un protagonista concreto y reconocible que lo encarne, en movimiento o apuntando a esa dirección; los trazos solo lo acompañan. Usa una silueta exterior distinta a la de A. Fuera de lo que nombra el concepto, no añadas escena ni objetos físicos nuevos (same authorized concept).',
  C: 'RETÍCULA / ESPACIO NEGATIVO: expresa el mismo concepto autorizado con geometría modular, recortes y una estructura de espacio negativo distinta. Si el concepto es concreto, esos módulos y huecos construyen su dibujo completo y reconocible; si es abstracto, construyen un protagonista concreto y reconocible que lo encarne. No repitas la composición ni la silueta exterior de A o B. Fuera de lo que nombra el concepto, no añadas escena ni objetos físicos nuevos (same authorized concept).'
};
function _visualExpressionRoute(key) {
  return _VISUAL_EXPRESSION_ROUTES[key] || '';
}
/* Diversidad de motivos en exploración: una representación distinta por ficha,
   derivada del concepto y sin iconografía o escenarios añadidos por asociación. */
/* --- FIX Fase2: motivo visual principal por ficha (AUTO / PERSONALIZAR) ----
   Independiente por ficha (A/B/C) y por producto (aislamiento en memoria).
   - auto: comportamiento actual del motor (deriva del concepto).
   - personalizar: el usuario fija el motivo; el motor lo desarrolla artísticamente
     (no lo sustituye) y la instrucción llega inequívoca al prompt final. */
function _motivoVisualDe(k) {
  const m = MOTOR_STATE && MOTOR_STATE.motivoVisual;
  return String((m && m[k]) || 'auto');
}
function _motivoVisualCustomDe(k) {
  const m = MOTOR_STATE && MOTOR_STATE.motivoVisualPersonalizado;
  return String((m && m[k]) || '').trim();
}
/* [claude/correcciones-auditoria] Motivo escrito por el usuario para la ficha k
   ('' si está en Auto o el campo está vacío). Fuente única para builder y prompt. */
function _motivoUsuarioDe(k) {
  return (_motivoVisualDe(k) === 'personalizar') ? _motivoVisualCustomDe(k) : '';
}
/* [claude/correcciones-auditoria] Lista de la RESTRICCIÓN SEMÁNTICA sin los
   elementos que el propio usuario nombró en su motivo (p. ej. «Cruz lineal»
   ya no choca con «no añadir cruces»). Sin motivo de usuario: texto original. */
const _RESTRICCION_SEMANTICA_ITEMS = [
  ['paisajes', /paisaj/], ['montañas', /montan/], ['soles', /\bsol(es)?\b/],
  ['horizontes', /horizont/], ['mares', /\bmar(es)?\b/], ['olas', /\bolas?\b/],
  ['árboles', /arbol/], ['cruces', /\bcruz|\bcruces|crucifij/],
  ['personas', /persona|\bhombres?\b|\bmujer|\bnin[oa]s?\b|figura humana|silueta humana/],
  ['calzado', /calzad|zapat|sandalia|\bbotas?\b/], ['huellas', /huella/]
];
function _restriccionSemanticaLista(motivoUsuario) {
  const norm = String(motivoUsuario || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const items = _RESTRICCION_SEMANTICA_ITEMS
    .filter(function (it) { return !norm || !it[1].test(norm); })
    .map(function (it) { return it[0]; });
  return items.join(', ');
}
/* [claude/correcciones-auditoria] TRADUCTOR DE MOTIVO ABSTRACTO → FORMA DIBUJABLE.
   Motivos como «horizonte de sostén» o «vacío cimentado» son frases, no formas: la IA de
   imagen los resuelve con soles, puentes, flores o paisajes. Aquí cada motivo conocido se
   traduce a UNA forma geométrica concreta; los desconocidos reciben una regla general. */
const _MOTIVOS_CONCRETOS = [
  [/bloque.*part|losa.*part|bloque roto|piedra.*part/, 'una losa o bloque macizo de bordes rectos que se parte en dos mitades por una grieta nítida en zigzag; las dos mitades se ven claramente separadas'],
  [/horizonte.*sosten|sosten.*horizonte|^(el |un )?horizonte$/, 'una viga o barra horizontal recta y gruesa apoyada sobre las dos mitades de la losa partida; el «horizonte» ES esa línea recta (no un sol, cielo, mar, nubes ni paisaje)'],
  [/vacio.*cimentad|vacio.*cimient|^(el |un |los )?cimientos?$/, 'el hueco rectangular entre las dos mitades de la losa, dibujado como espacio negativo limpio (forma de umbral) que descansa sobre una base sólida y ancha'],
  [/curvas? topogr/, 'líneas de nivel concéntricas y paralelas, gruesas y simples, sin paisaje ni montañas dibujadas'],
  [/grieta vertical/, 'una sola grieta vertical recta que atraviesa una masa sólida y deja pasar un corte de luz del color del fondo'],
  [/presion y descanso/, 'una masa sólida comprimida a un lado y un bloque de vacío limpio al otro, sin figuras'],
  [/reticula quebrada/, 'una cuadrícula regular de líneas gruesas con una ruptura clara en una de sus líneas'],
  [/plano horizontal/, 'un rectángulo horizontal plano y estable en la parte baja de la composición'],
  [/desborde contenido/, 'una forma que sobresale un poco de su marco rectangular sin romperlo'],
  [/orbitas? convergente|^(la |las |una )?orbitas?$/, 'círculos concéntricos gruesos que se acercan a un punto sólido central sin tocarlo'],
  [/linea que alcanza/, 'una sola línea recta gruesa que se extiende hasta tocar un punto sólido'],
  [/sello de pacto/, 'un círculo sólido simple con un solo corte, sin texto ni cruces'],
  [/umbral continuo/, 'un marco rectangular sin puerta cuyas líneas continúan hacia dentro como un pasillo geométrico'],
  [/volumen de reposo/, 'un bloque cúbico bajo y ancho, plano y estable'],
  [/eje principio.?fin/, 'una línea vertical que cruza un rectángulo de punta a punta']
];
const _PROHIBIDOS_EXTRA_ITEMS = [
  ['nubes o cielo', /nube|cielo/], ['rayos o resplandores', /rayo|resplandor|destello/],
  ['cintas, banners o listones', /cinta|banner|lis[tó]on/], ['flores u hojas ornamentales', /\bflor|\bhoja/],
  ['puentes o arcos arquitectónicos', /puente|acueducto/], ['ciudades, edificios o skylines', /ciudad|edificio|skyline|rascacielo/]
];
function _normMotivo(t) {
  return String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
}
function _motivoConcreto(valor) {
  const n = _normMotivo(valor);
  if (!n) return '';
  for (let i = 0; i < _MOTIVOS_CONCRETOS.length; i++) {
    if (_MOTIVOS_CONCRETOS[i][0].test(n)) return _MOTIVOS_CONCRETOS[i][1];
  }
  return '';
}
function _prohibidosExtra(motivoUsuario) {
  const n = _normMotivo(motivoUsuario);
  return _PROHIBIDOS_EXTRA_ITEMS
    .filter(function (it) { if (it[0] === 'cintas, banners o listones' && typeof _excepcionCinta === 'function' && _excepcionCinta()) return false; return !n || !it[1].test(n); })
    .map(function (it) { return it[0]; })
    .join(', ');
}
function _motivoVisualDirectoriva(k) {
  const modo = _motivoVisualDe(k);
  const valor = _motivoVisualCustomDe(k);
  if (modo === 'personalizar' && valor) {
    const route = (typeof _visualExpressionRoute === 'function') ? _visualExpressionRoute(k) : '';
    const routeTxt = route ? ' Ruta de representación: ' + route + '.' : '';
    const concreto = _motivoConcreto(valor);
    const traduccion = concreto
      ? ' FORMA CONCRETA A DIBUJAR (prevalece sobre la ruta): ' + concreto + '.'
      : ' TRADUCCIÓN VISUAL: si el motivo nombra algo concreto (objeto, animal, personaje, escena o paisaje), dibújalo tal como está escrito, completo y reconocible; solo si es una frase abstracta, tradúcela a UN objeto concreto y reconocible que la encarne, sin inventar escena, paisaje ni más objetos.';
    let ancla = '';
    if (k !== 'A' && _motivoVisualDe('A') === 'personalizar' && _motivoConcreto(_motivoVisualCustomDe('A'))) {
      ancla = ' ANCLA DE SERIE: el objeto base es el de la ficha A (' + _motivoConcreto(_motivoVisualCustomDe('A')) + '); esta ficha lo muestra en otra composición y estilo, sin inventar otro objeto.';
    }
    return 'MOTIVO VISUAL PRINCIPAL (ESCRITO POR EL USUARIO): «' + valor + '». MOTIVO ÚNICO: desarrolla artísticamente la representación de este motivo dentro del estilo, la ruta y la jerarquía de la ficha, sin sustituir el motivo por otro.' + traduccion + ancla + routeTxt + ' El motivo principal NO puede cambiarse por otro diferente en esta generación.';
  }
  return _motifExpressionDirective(k, MOTOR_STATE.concept || '');
}
/* Concepto que es SOLO una cita bíblica («Salmo 23:1»): no es un objeto ni una
   idea abstracta; lo que se dibuja es lo que narra el pasaje. */
const _CAPITULOS_LIBROS = [50,40,27,36,34,24,21,4,31,25,36,10,13,10,42,150,150,31,12,8,66,52,5,48,12,14,3,9,1,4,7,3,3,3,2,14,4,28,16,24,21,28,16,16,6,6,4,4,5,6,3,1,13,5,5,1,22];
/* Abreviaturas y nombres alternos por libro (sin tildes); solo valen con capítulo y versículo. */
const _ABREVIATURAS_LIBROS = {
  Genesis: 'gn gen', Exodus: 'ex exo exod', Leviticus: 'lv lev', Numbers: 'nm num', Deuteronomy: 'dt deut', Joshua: 'jos josh', Judges: 'jue jdg judg', Ruth: 'rt',
  Samuel: 's sa sam', Kings: 'r re rey kgs', Chronicles: 'cr cro cron chr chron', Ezra: 'esd', Nehemiah: 'neh', Esther: 'est', Psalms: 'sal slm ps psa', Proverbs: 'pr prov', Ecclesiastes: 'ec ecl eccl',
  'Song of Songs': 'cnt cant cantar song', Isaiah: 'is isa', Jeremiah: 'jr jer', Lamentations: 'lam', Ezekiel: 'ez eze ezek', Daniel: 'dn dan', Hosea: 'os hos', Joel: 'jl', Amos: 'am', Obadiah: 'abd', Jonah: 'jon',
  Micah: 'miq mic', Nahum: 'nah', Habakkuk: 'hab', Zephaniah: 'sof zeph', Haggai: 'hag', Zechariah: 'zac zech', Malachi: 'mal', Matthew: 'mt mat matt', Mark: 'mc mr mk', Luke: 'lc lk', John: 'jn', Acts: 'hch hech',
  Romans: 'ro rom', Corinthians: 'co cor', Galatians: 'ga gal', Ephesians: 'ef eph', Philippians: 'fil flp phil', Colossians: 'col', Thessalonians: 'ts tes thess', Timothy: 'ti tim', Titus: 'tit', Philemon: 'flm phlm',
  Hebrews: 'he heb', James: 'stg sant jas', Peter: 'p pe pet', Jude: 'jud', Revelation: 'ap apoc rev'
};
function _conceptoSoloCita(text) {
  const s = String(text || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[()\[\]«»"“”]/g, ' ').replace(/\s+/g, ' ').trim()
    .replace(/[.;,]+$/, '').replace(/ (rvr ?\d*|rvr1960|nvi|ntv|lbla|dhh|tla|nbla|kjv|nkjv|niv|esv|nlt|nasb|web)$/, '').replace(/[.;,]+$/, '');
  const m = s.match(/^(?:(?:el|la|the) )?(?:[1-3](?:ª|a|ra|da|era|st|nd|rd)? ?|i{1,3} |(?:primera|segunda|tercera|first|second|third) )?(?:(?:de|a los|epistola de) )?(?:(?:san|santa|st\.?|saint) )?([a-z]+(?: of [a-z]+)?)\.? ?(\d{1,3})(?: ?[:., ] ?(\d{1,3})(?: ?[-–,] ?\d{1,3})*)?$/);
  if (!m) return false;
  const llano = function (n) { return n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); };
  const libro = m[1] === 'song of solomon' ? 'song of songs' : m[1];
  for (let i = 0; i < _LIBROS_ES_EN.length; i++) {
    const completo = llano(_LIBROS_ES_EN[i][0]) === libro || llano(_LIBROS_ES_EN[i][1]) === libro;
    const corto = !completo && !!m[3] && (' ' + (_ABREVIATURAS_LIBROS[_LIBROS_ES_EN[i][1]] || '') + ' ').indexOf(' ' + libro + ' ') !== -1;
    if (completo || corto) return Number(m[2]) >= 1 && Number(m[2]) <= _CAPITULOS_LIBROS[i];
  }
  return false;
}
/* ¿El usuario escribió una cita en la frase, el apoyo o los textos pequeños? Solo entonces puede imprimirse. */
function _citaEscritaPorUsuario() {
  return [MOTOR_STATE.message, MOTOR_STATE.support, MOTOR_STATE.microtextos].some(function (t) {
    return /[a-záéíóúñ]\.? ?\d{1,3} ?[:.,] ?\d{1,3}|salmos? \d|psalms? \d/i.test(String(t || ''));
  });
}
/* Contexto de Colombia según la región elegida; el humor nunca se impone a un tema serio. */
/* Solo guía las frases que propone la IA; lo que escribe el usuario no se toca. */
function _vocabularioCosteno() {
  if (typeof GLOSARIO_COSTENO === 'undefined' || !GLOSARIO_COSTENO.length) return '';
  const fijas = GLOSARIO_COSTENO.slice(0, 8), resto = GLOSARIO_COSTENO.slice(8), n = Math.min(14, resto.length);
  const ini = ((Number(MOTOR_STATE._generationCounter) || 0) * n) % (resto.length || 1);
  const lista = fijas.concat(resto.concat(resto).slice(ini, ini + n));
  return 'VOCABULARIO COSTEÑO (solo para las frases que propongas tú; usa una o dos expresiones como máximo, con su sentido exacto y como las diría un barranquillero): '
    + lista.map(function (x) { return '«' + x.es + '» = ' + x.significado; }).join(' · ')
    + '. Así suena: «Cule vaina jopo», «Qué vaina barra», «¡Hey, barro!». No uses jerga de otras regiones («parche», «parce», «sumercé», «chimba»).\n';
}
/* Regla fija del usuario (24-12-2026): nada se dibuja sin mano de artista, en ningún producto. */
function _reglaManoArtista() {
  return 'MANO DEL ARTISTA (regla fija de todo el set y de todos los productos): todo lo que aparece en el arte (personas, animales, objetos, plantas, paisajes, frases y letras, figuras abstractas, fondos, patrones y microtextos) sale de la mano de autor indicada en cada ficha. Se nota en el trazo con intención, el peso de las masas, los vacíos decididos y el detalle trabajado donde mira el ojo. Las letras también se dibujan: nunca una tipografía de computador escrita encima. Prohibido lo genérico: icono de banco de imágenes, clip-art, vector plano sin carácter, silueta vacía o dibujo de relleno. Que se lea fácil no significa que sea simple. La mano no cambia el concepto, el estilo, la paleta ni los límites de impresión de la ficha.\n';
}
/* Jesús como lo dibujaría un artista de autor, no como imagen devocional. */
function _reglaFiguraJesus() {
  if (!/^gospel/.test(String(MOTOR_STATE.market || ''))) return '';
  return 'FIGURA DE JESÚS (solo si aparece; vale también para otros personajes bíblicos): es un gráfico para ropa, no una lámina de libro ni una estampita. Usa la MANO DEL ARTISTA de la ficha llevada a masas. Resuélvelo de preferencia en SILUETA: una figura grande hecha con masas sólidas, de alto contraste, con 1 a 3 tintas, donde la luz recortada sugiere rostro, manos y tela sin dibujarlos línea a línea; se reconoce a 3 metros. La figura llena el alto del arte y se funde con las letras (las letras la recortan, la atraviesan o viven dentro de su manto); si la ficha es de texto dominante, la silueta vive dentro o detrás de las letras, nunca como viñeta pequeña debajo. Si el estilo de la ficha es ligero (óleo, acuarela, línea fina, plano), conserva su lenguaje, pero el peso lo dan esas masas. Encuadre con tensión: primer plano recortado, contrapicado, de espaldas, perfil en sombra o solo sus manos en plena acción; en esos encuadres no aplica PROTAGONISTA COMPLETO. Prohibido: escena narrativa pequeña de cuerpo entero, mirada al cielo, brazos abiertos de frente, halo o rayos detrás de la cabeza, rostro dulce e idealizado. Con dignidad y respeto: ni caricatura ni burla.\n';
}
function _contextoColombia() {
  const region = String(MOTOR_STATE.region || '');
  if (region === 'barranquilla' || region === 'costa_caribe') {
    return 'CONTEXTO LOCAL (Costa Caribe colombiana' + (region === 'barranquilla' ? ', Barranquilla' : '') + '): luz, color y ambiente caribeños, sin clichés turísticos ni objetos o texto añadidos; si propones frases, habla costeña natural y sin groserías. HUMOR: mamadera de gallo solo si el concepto o la frase van en ese tono; si el tema es serio, de fe o de duelo, respeta su tono.\n' + _vocabularioCosteno();
  }
  const regiones = (typeof POD_MARKET_REGIONS !== 'undefined' && POD_MARKET_REGIONS.colombia) || [];
  const elegida = regiones.filter(function (r) { return r.id === region && r.id !== 'todas'; })[0];
  return elegida
    ? 'CONTEXTO LOCAL (Colombia, región ' + elegida.label + '): códigos, ambiente y habla propios de esa región, sin mezclar otras, sin clichés turísticos ni objetos o texto añadidos; sin groserías. Respeta el tono del concepto.\n'
    : 'CONTEXTO LOCAL (Colombia, nacional): español colombiano que se entienda en todo el país, sin jerga de una sola región salvo la que escribió el usuario; sin clichés turísticos ni objetos o texto añadidos; sin groserías. Respeta el tono del concepto.\n';
}

/* Un objeto del banco solo sustituye al concepto cuando el concepto ES ese
   objeto (o un objeto compuesto con un único complemento, «cruz de madera con
   ramas»); «un tinto junto a un metro» es una escena y se conserva entera. */
function _conceptoEsSoloObjeto(concept, objeto) {
  const vacias = /^(un|una|unos|unas|el|la|los|las|de|del|mi|con|a|an|the|of|my|with)$/;
  const resto = (' ' + _normalizarMotivoCache(concept) + ' ').replace(' ' + _normalizarMotivoCache(objeto) + ' ', ' ');
  const sobran = resto.split(/\s+/).filter(function (w) { return w && !vacias.test(w); }).length;
  return sobran === 0 || (sobran === 1 && String(objeto).trim().indexOf(' ') !== -1);
}

function _motifExpressionDirective(key, concept) {
  const source = String(concept || '').toLowerCase();
  /* Solo la IDEA de avanzar con fe («Walk by Faith», «Caminar por fe», «Pasos de fe»); una escena donde alguien camina se dibuja. */
  const walking = /^\s*(?:(?:walk|walking|we walk|i walk) (?:by|in) faith|(?:caminar|caminando|camina|camino|caminamos|andar|andando|andamos|pasos?) (?:por|en|con|de) (?:la )?fe|(?:steps?|footsteps?) (?:of|in) faith)(?:\s*,?\s*(?:y )?(?:no|not) (?:por|by) (?:la )?(?:vista|sight))?\s*[.!]?\s*$/.test(source);
  if (walking) {
    const walkingRoutes = {
      A: 'MOTIVO ÚNICO: progresión escalonada de 3–5 piedras sólidas suspendidas sobre el vacío, desplazadas hacia delante; la última queda a medio aparecer: se entiende sin leer que cada paso se da sin ver el final. Sin zapatos ni personas.',
      B: 'MOTIVO ÚNICO: un sendero dibujado con un trazo continuo, abierto y calibrado que cambia de dirección una vez y se pierde en la oscuridad mientras avanza; mucho aire y separado del texto. Sin personas ni paisaje de fondo.',
      C: 'MOTIVO ÚNICO: una lámpara encendida que alumbra solo el tramo siguiente, construida con módulos pixelados rectangulares y contraformas; silueta compacta y reconocible, distinta de A y B.'
    };
    return walkingRoutes[key] || '';
  }
  if (typeof _conceptoSoloCita === 'function' && _conceptoSoloCita(concept)) {
    const citaRoutes = {
      A: 'MOTIVO ÚNICO: la escena o elemento central que narra el pasaje, como masa principal compacta.',
      B: 'MOTIVO ÚNICO: otro momento, encuadre o elemento del mismo pasaje, reconocible y con una dirección clara y distinta de A; no añadir lo que el pasaje no nombra.',
      C: 'MOTIVO ÚNICO: los elementos del pasaje construidos con estructura geométrica modular y contraformas, reconocibles y con silueta distinta a A y B.'
    };
    return citaRoutes[key] || '';
  }
  const genericRoutes = {
    A: 'MOTIVO ÚNICO: si el concepto describe algo concreto (escena, personaje, animal u objeto), dibújalo completo como masa principal compacta; si es una idea abstracta, un protagonista concreto que la encarne y se entienda sin leer; la masa tipográfica o geométrica compacta solo lo acompaña.',
    B: 'MOTIVO ÚNICO: si el concepto describe algo concreto, dibújalo completo con un encuadre o momento distinto al de A; si es abstracto, un protagonista concreto distinto o en otro momento que muestre su tensión principal; un gesto gráfico abstracto solo puede acompañarlo. En ambos casos no añadir objetos ajenos al concepto.',
    C: 'MOTIVO ÚNICO: si el concepto describe algo concreto, constrúyelo completo y reconocible con estructura geométrica modular y contraformas; si es abstracto, un protagonista concreto y reconocible construido con esa estructura, de silueta distinta a A y B.'
  };
  const conceptText = String(concept || '');
  const conceptLower = conceptText.toLowerCase();
  const conceptWords = conceptLower.split(' ').filter(Boolean).length;
  const isBroadConcept = conceptText.trim().length > 90 || conceptWords > 12;
  if (isBroadConcept) {
    const axes = (typeof _semanticAxesFor === 'function') ? _semanticAxesFor(conceptLower, _CONCEPT_MOTIF_AXES, 'concept') : [];
    const eje = (Array.isArray(axes) && axes.length) ? axes[0] : 'la identidad visual del concepto';
    const _w = conceptText.trim().split(/\s+/);
    const ancla = _w.slice(0, 14).join(' ') + (_w.length > 14 ? '…' : '');
    const idea = '«' + eje + '» (ancla: «' + ancla + '»)';
    const concretos = {
      A: 'MOTIVO ÚNICO: si el concepto describe algo concreto (escena, personaje, animal u objeto), dibújalo completo, con todo lo que nombra, como masa principal compacta; si es una idea abstracta, encarna ' + idea + ' en un protagonista concreto que se entienda sin leer; la geometría solo lo acompaña.',
      B: 'MOTIVO ÚNICO: si el concepto describe algo concreto, dibújalo completo con un encuadre o momento distinto al de A; si es abstracto, encarna ' + idea + ' en un protagonista concreto distinto o en otro momento que el de A; los trazos solo lo acompañan. En ambos casos no añadir objetos ajenos al concepto.',
      C: 'MOTIVO ÚNICO: si el concepto describe algo concreto, constrúyelo completo y reconocible con estructura modular y contraformas; si es abstracto, encarna ' + idea + ' en un protagonista concreto construido con esa estructura, de silueta distinta a A y B.'
    };
    return concretos[key] || genericRoutes[key] || '';
  }
  return genericRoutes[key] || '';
}
function _pickFresh(biasPool, fullPool, used) {
  const bias = (biasPool || []).filter(function (x) { return used.indexOf(x) === -1; });
  if (bias.length) return _pick(bias);
  const full = (fullPool || []).filter(function (x) { return used.indexOf(x) === -1; });
  if (full.length) return _pick(full);
  const fallback = (biasPool && biasPool.length) ? biasPool : (fullPool || []);
  return _pick(fallback);
}


function _treatmentKey(value) { return String(value || '').split(':')[0].trim().toUpperCase(); }

/* Etiqueta legible de la audiencia para el prompt: el generador de imágenes debe
   recibir palabras del mercado, no el id interno (p. ej. "Mujer cristiana" en
   lugar de "gospel_mujer"). Lee el catálogo de audiencias sin asumir su carga. */
function _audienceDisplay(id) {
  if (typeof getAudienceLabel === 'function') {
    try { return getAudienceLabel(id); } catch (e) { return id; }
  }
  return id;
}

function _treatmentSpecComplete(value) {
  const key = _treatmentKey(value);
  const detail = String(value || '').toLowerCase();
  const requirements = {
    HEAVY: ['contornos gruesos', 'masas sólidas', 'contraste alto', 'letras grandes legibles'],
    SOFT: ['formas abiertas', 'aire', 'contraste suficiente', 'al imprimir'],
    MODERN: ['geometría limpia', 'bordes nítidos', 'tintas planas', 'silueta clara']
  };
  return !!requirements[key] && requirements[key].every(function (part) { return detail.indexOf(part) !== -1; });
}

function _pickFreshTreatment(biasPool, fullPool, used) {
  const usedKeys = (used || []).map(_treatmentKey);
  const available = (fullPool || []).filter(function (item) { return usedKeys.indexOf(_treatmentKey(item)) === -1; });
  if (!available.length) return _pick(fullPool || []);
  const preferredKeys = (biasPool || []).map(_treatmentKey);
  const preferred = available.filter(function (item) { return preferredKeys.indexOf(_treatmentKey(item)) !== -1; });
  return _pick(preferred.length ? preferred : available);
}

/* --- Perfiles estructurales universales HEAVY / SOFT / MODERN --- */
/* El tratamiento deja de ser solo una etiqueta artística: manda decisiones de
   layout, tipografía, densidad, espacio negativo, formas e integración, y
   delimita los modos jerárquicos permitidos (PROFILE_VISUAL_MODES). No cambia
   el concepto, el mercado, la familia ni el producto. */
const _STRUCTURAL_PROFILES = {
  HEAVY: {
    density: ['Heavy'],
    layout: ['Axial centrado', 'Emblema circular', 'Banda horizontal', 'Sangrado total', 'Arco y cúpula', 'Escalinata'],
    type: ['Grotesca black condensada', 'Slab pesada de oficio', 'Stencil de plantilla', 'Gótica blackletter', 'Rounded amable', 'Lettering brush gestual', 'Serif moderna alto contraste'],
    negative: ['Campo de tinta con margen vivo', 'Perímetro simétrico controlado', 'Cortes diagonales de aire'],
    form: ['silueta sólida a una tinta', 'tallado en bloque', 'fragmentado en planos'],
    integration: ['la palabra principal es un elemento más del objeto', 'el título abraza y parte el símbolo', 'el título rompe la silueta del símbolo']
  },
  SOFT: {
    density: ['Minimal'],
    layout: ['Editorial asimétrica', 'Retícula áurea', 'Sello descentrado', 'Columna apilada'],
    type: ['Sans humanista limpia', 'Rounded amable', 'Serif clásica titulada', 'Manuscrita de cuaderno', 'Script de pluma', 'Display caligráfica expresiva', 'Itálica solemne'],
    negative: ['Vacío como protagonista', 'Aire alrededor del motivo principal', 'Bloques de respiración laterales', 'Fragmentos separados por silencio visual'],
    form: ['contorno lineal calibrado', 'orgánico gestual con pincel', 'caligráfico de un solo trazo'],
    integration: ['el texto corre por el contorno del símbolo', 'texto y símbolo comparten una sola línea de dibujo']
  },
  MODERN: {
    density: ['Balanced'],
    layout: ['Split 2/3-1/3', 'Diagonal ascendente', 'Diagonal descendente', 'Tarjeta interior'],
    type: ['Mono técnica', 'Geométrica deconstructivista', 'Custom modular geométrica', 'Serif moderna alto contraste', 'Grotesca black condensada'],
    negative: ['Vacíos verticales que guían la lectura', 'Cortes diagonales de aire'],
    form: ['geometrizado por módulos', 'construido por retícula visible', 'fragmentado en planos'],
    integration: ['las letras habitan la estructura del objeto', 'el título rompe la silueta del símbolo', 'el texto principal cruza un eje de la composición']
  }
};

function _profileCandidates(pool, hints, fallback) {
  const source = Array.isArray(pool) ? pool : [];
  const matched = source.filter(function (item) {
    return (hints || []).some(function (hint) { return String(item).indexOf(hint) !== -1; });
  });
  return matched.length ? matched : (source.length ? source : (fallback || []));
}

function _profilePick(pool, hints, fallback) {
  return _pick(_profileCandidates(pool, hints, fallback));
}

/* Prioriza preferencias compatibles, pero evita repetir ejes estructurales
   ya asignados a las tarjetas anteriores del mismo conjunto. */
function _pickProfileDistinct(preferredPools, fallbackPool, used) {
  const pools = (preferredPools || []).filter(function (pool) { return Array.isArray(pool) && pool.length; });
  const usedValues = Array.isArray(used) ? used : [];
  for (let i = 0; i < pools.length; i++) {
    const available = pools[i].filter(function (item) { return usedValues.indexOf(item) === -1; });
    if (available.length) return _pick(available);
  }
  const fallback = Array.isArray(fallbackPool) ? fallbackPool : [];
  const availableFallback = fallback.filter(function (item) { return usedValues.indexOf(item) === -1; });
  return _pick(availableFallback.length ? availableFallback : (pools[0] || fallback));
}

/* Compatibilidad explícita entre el lenguaje artístico y el tratamiento estructural.
   La técnica define la superficie; HEAVY/SOFT/MODERN define la arquitectura.
   Esta directriz resuelve aparentes conflictos sin sustituir el estilo elegido. */
/* Área de pocos centímetros: el perfil SOFT no puede pedir aire; se vuelve amable por la forma, no por el vacío. */
const _SOFT_CHICO = 'formas redondeadas y amables, pero gordas y llenas; contorno grueso, contraste alto y sin zonas flojas';
function _areaChica() { return typeof window !== 'undefined' && !!window.DIRECCION_ARTE && window.DIRECCION_ARTE.esGorra(MOTOR_STATE) || _SIN_LETRA_CHICA.indexOf(MOTOR_STATE.product) !== -1 || _letraGiganteActiva(); }
function _familiaGorra() { const c = MOTOR_STATE.capApplication || 'auto', t = typeof window !== 'undefined' && window.DIRECCION_ARTE && window.DIRECCION_ARTE.GORRA_TECNICA[c]; return t ? t.fam : c; }
function _letraGiganteActiva() { return (_presetActivo() || {}).composicion === 'gigante'; }   /* construcción maciza: tampoco admite aire ni gamas lavadas */
function _composicionCalle(layout) { return typeof window !== 'undefined' && window.DIRECCION_ARTE ? window.DIRECCION_ARTE.composicionGorra(layout) : null; }
function _letraCalle(tipografia) { return typeof window !== 'undefined' && window.DIRECCION_ARTE ? window.DIRECCION_ARTE.letraCalle(tipografia) : null; }
/* Gorra y arte de calle: después de elegir el set, cada ficha recibe composición, técnica y letra propias. Lo fijado a mano no se toca. */
function _vestirCalle(set, solo, evitar) {
  if (!set || typeof window === 'undefined' || !window.DIRECCION_ARTE) return set;
  const l = (_resolveLocks() || {}).layout || {};
  return window.DIRECCION_ARTE.vestirCalle(set, MOTOR_STATE, { solo: solo || '', evitar: evitar || null, fijo: function (k) { return !!l[k] && l[k] !== 'Auto' && l[k] !== LOCK_PRESERVE; } });
}

function _styleTreatmentDirective(styleValue, profileKey, audienceId) {
  const style = _getStyleBase(styleValue).toLowerCase();
  const key = String(profileKey || '').toUpperCase();
  const aud = String(audienceId || '').trim();
  const isInfantil = (aud === 'infantil_col' || /^infantil/.test(aud));
  const profileRules = {
    HEAVY: 'Prioriza masas visuales claras, contornos firmes y contraste alto. Evita que líneas finas, textura o detalles delicados debiliten la silueta. Mantén el carácter del estilo mediante su técnica aplicada en áreas amplias. Prohibido: líneas finas, microdetalle, tramas uniformes que cierren el aire.',
    SOFT: _areaChica() ? 'Suaviza por la forma, no por el vacío: ' + _SOFT_CHICO + '.' : 'Prioriza aire, formas abiertas y jerarquía amable. Evita que el estilo convierta toda la superficie en una masa densa. Conserva su técnica en detalles selectivos y deja espacio negativo visible. Prohibido: salpicaduras agresivas, bordes desgarrados, masas de tinta que cierren el espacio negativo.',
    MODERN: 'Prioriza geometría legible, bordes definidos y síntesis. Conserva los rasgos reconocibles del estilo como acentos controlados; no permitas que ornamento ajeno, ruido o asimetría accidental rompan la estructura limpia. La textura propia del estilo (p. ej. la puntada de un bordado) se conserva como técnica, sin recargar el fondo. Prohibido: ornamento decorativo, ruido de fondo y asimetría accidental.'
  };
  const techniqueRules = [];
  if (/acuarela|watercolor|airbrush|glow|neon|neón|gradient|degrad/.test(style)) {
    techniqueRules.push('Los efectos de color o atmósfera quedan contenidos en áreas definidas; no deben borrar los bordes, la jerarquía ni la lectura del símbolo.');
  }
  if (/grunge|distress|tattoo|tatuaje|engraving|grabado|linocut|linóleo|risograph|risografía|halftone|trama/.test(style)) {
    techniqueRules.push('La textura y la trama son selectivas, nunca una capa uniforme que cierre el espacio negativo o destruya la legibilidad.');
  }
  if (/minimal|geometric|geométr|papercraft|paper-cut|cut-paper|vector|stencil|pixel/.test(style)) {
    techniqueRules.push('Conserva la síntesis propia de este lenguaje; no añadas adornos para simular el tratamiento estructural.');
  }
  if (/kids|storybook|infantil|folk|hand-drawn|manuscrita|bordado|embroidery/.test(style)) {
    techniqueRules.push('Conserva el carácter expresivo o artesanal del estilo; el tratamiento cambia la arquitectura, no lo convierte en otro género visual.');
  }
  if (key === 'SOFT' && /grunge|cross.?hatch|tattoo|distress|noise|rough|ink heavy|heavy ink/i.test(style)) {
    techniqueRules.push('Prohibido: trama cruzada densa (crosshatch) o textura gruesa que tape el espacio negativo; el tratamiento SOFT exige formas abiertas, aire y contraste suficiente para leer símbolo y texto al imprimir.');
  }
  if (key === 'MODERN' && /floral|decor|ornament|noise|asimet|asymmetry/i.test(style)) {
    techniqueRules.push('Prohibido: ornamento decorativo (p. ej. floral), ruido de fondo o asimetría decorativa; el tratamiento MODERN exige geometría limpia, bordes nítidos y síntesis controlada.');
  }
  // Adaptación por audiencia: la audiencia modifica CÓMO se ejecuta el tratamiento,
  // sin sustituirlo. Reglas específicas solo para combinaciones demostradas.
  const audienceRules = [];
  if (isInfantil) {
    if (key === 'HEAVY') {
      audienceRules.push('ADAPTACIÓN INFANTIL: mantén masas visuales dominantes y contraste, pero con contornos redondeados y amables (no agresivos); formas suaves; colores claros y vivos; sin textura intimidante ni letras amenazantes. El tratamiento HEAVY se adapta a la audiencia, no se rompe ni se sustituye.');
    } else if (key === 'SOFT') {
      audienceRules.push('ADAPTACIÓN INFANTIL: mantén formas abiertas y espacio negativo, pero con textura ligera y recursos infantiles (formas redondeadas, colores claros); sin convertirlo en otro estilo ni añadir texturas agresivas.');
    } else if (key === 'MODERN') {
      audienceRules.push('ADAPTACIÓN INFANTIL: mantén geometría, limpieza y síntesis, pero con formas amables y lenguaje visual infantil (colores claros, líneas suaves); evita rigidez visual adulta. El tratamiento MODERN se adapta, no se rompe.');
    }
  }
  return (profileRules[key] || 'Respeta el lenguaje artístico elegido y evita instrucciones visuales contradictorias.')
    + ' Estilo artístico activo: «' + _getStyleBase(styleValue) + '». ' + techniqueRules.join(' ')
    + (audienceRules.length ? ' ' + audienceRules.join(' ') : '')
    + ' Si el estilo exige un recurso prohibido, redúcelo a acento controlado; no cambie el esqueleto.';
}

/* Layouts coherentes y producibles para el producto activo. Sin entrada en
   PRODUCT_LAYOUT_ALLOW = catálogo completo. Nunca devuelve menos de 3 para
   no romper el dedup intra-set; ante cualquier duda, catálogo completo. */
function _allowedLayoutPool() {
  if (typeof PRODUCT_LAYOUT_ALLOW === 'undefined') return null;
  const allow = PRODUCT_LAYOUT_ALLOW[MOTOR_STATE.product];
  if (!allow || !allow.length) return null;
  const pool = (_LAYOUTS || []).filter(function (x) {
    return allow.some(function (h) { return x.indexOf(h) === 0; });
  });
  return pool.length >= 3 ? pool : null;
}

/* FIX 3D Fase 3b — Mapa completo de dependencias de los 32 campos.
   Raíces (13): decisions creativas independientes (algunas con dependencia
   condicional de 'tratamiento' cuando no están lockadas).
   Derivados (14): se calculan a partir de las raíces.
   Calculados (5): se recalculan al final (no se preservan). */
var FIELD_DEPENDENCIES = {
  /* --- 13 raíces --- */
  estilo: [],
  audiencia: [],
  jerarquiaVisual: [],
  layout: ['tratamiento'],           /* condicional: solo si NO está lockado */
  tratamiento: [],
  objeto: [],
  tecnica: [],
  tipografia: ['tratamiento'],       /* condicional */
  formaSimbolo: ['tratamiento'],     /* condicional */
  integracionTexto: ['tratamiento', 'layout'], /* condicional */
  densidad: ['tratamiento'],         /* condicional */
  negativeSpace: ['tratamiento'],    /* condicional */
  paleta: [],
  /* --- 19 derivados --- */
  arquitectura: ['estilo'],
  composicion: ['estilo'],
  textoPrincipal: ['jerarquiaVisual'],
  textoApoyo: ['jerarquiaVisual'],
  textoTerciario: ['jerarquiaVisual'],
  relacion: ['objeto', 'estilo'],
  funcionSimbolica: ['objeto'],
  intencionEmocional: ['objeto'],
  guiaSimbolo: ['objeto'],
  jerarquia: ['jerarquiaVisual'],
  distribucionTexto: ['layout'],
  perfilEstructural: ['tratamiento'],
  familiaColor: ['paleta'],
  _esquema: ['paleta'],
  /* --- calculados (se recalculan, no se preservan) --- */
  cara: [],
  escalaProducto: [],
  placement: [],
  fitAudiencia: [],
  fitProducto: []
};

var ROOT_FIELDS = ['estilo', 'audiencia', 'jerarquiaVisual', 'layout', 'tratamiento',
  'objeto', 'tecnica', 'tipografia', 'formaSimbolo', 'integracionTexto',
  'densidad', 'negativeSpace', 'paleta'];

var CALCULATED_FIELDS = ['cara', 'escalaProducto', 'placement', 'fitAudiencia', 'fitProducto'];

/* Contexto de cálculo de ajuste por ficha (para recalcular tras el overlay). */
var _FIT_CTX_BY_KEY = {};

/* FIX 3D Fase 3b: cálculo de ajuste audiencia/producto.
   Extraído de buildCandidate SIN cambiar criterios ni ponderaciones.
   Devuelve { fitAudiencia, fitProducto } sobre la ficha final.

   Pertinencia medida con preferencias declaradas de audiencia y producto.
   Solo puntúa ejes LIBRES: si ninguna opción admisible puede cumplir la
   preferencia (intersección vacía entre el pool realmente disponible y la
   preferencia) o el valor lo impone el contrato de la serie (tratamiento
   fijo A/B/C, densidad única del perfil), el eje se omite en vez de sumar
   un fallo inevitable: el umbral mide decisiones del motor, no condiciones
   impuestas. Los ejes alcanzables siguen contando con todo su peso. */
function _calculateFits(v, ctx) {
  var c = ctx || {};
  var perfilKeyFree = String(v.perfilEstructural || '').toUpperCase();
  var perfilFijo = !!(c.contactIdentity || c.workflowMode === 'explore' || c.workflowMode === 'variation');
  var perfilSpec = _STRUCTURAL_PROFILES[perfilKeyFree] || {};
  var allowedPool = c.allowedPool || (_LAYOUTS || []);
  var layoutPoolFree = perfilFijo
    ? (function () {
        var pool = (allowedPool || (_LAYOUTS || []).slice()).filter(function (x) {
          return (perfilSpec.layout || []).some(function (h) { return String(x).indexOf(h) === 0; });
        });
        return pool.length ? pool : (allowedPool || (_LAYOUTS || []).slice());
      })()
    : (allowedPool || (_LAYOUTS || []));
  var tipoPoolFree = perfilFijo
    ? (_TIPOS || []).filter(function (x) {
        return (perfilSpec.type || []).some(function (h) { return String(x).indexOf(h) === 0; });
      })
    : (_TIPOS || []);
  var formaPoolFree = perfilFijo ? _profileCandidates(_FORMAS, perfilSpec.form, _FORMAS) : (_FORMAS || []);
  var densPoolFree = perfilFijo
    ? (perfilSpec.density || []).filter(function (d) { return (_POOLS.densidad || []).indexOf(d) !== -1; })
    : (c.densityPool || (_POOLS.densidad || []));
  var jerPoolFree = perfilFijo
    ? (PROFILE_VISUAL_MODES[perfilKeyFree] || [])
    : ['SOLO_TEXTO', 'TEXTO_DOMINANTE', 'BALANCEADO', 'OBJETO_DOMINANTE', 'SOLO_OBJETO'];

  var audProfile = c.audProfile || {};
  var audStylePref = (typeof AUD_STYLE_PREF !== 'undefined' ? AUD_STYLE_PREF[v.audiencia] : []) || [];
  var audHierarchy = (typeof AUD_HIERARCHY_PREF !== 'undefined' ? AUD_HIERARCHY_PREF[v.audiencia] : []) || [];
  var audDensity = (typeof AUD_DENSITY_PREF !== 'undefined' ? AUD_DENSITY_PREF[v.audiencia] : []) || [];
  var audChecks = [];
  var matchesPreference = function (actual, preferences) {
    var value = String(actual || '').trim().toLowerCase();
    return preferences.some(function (preference) {
      var preferred = String(preference || '').trim().toLowerCase();
      return !!preferred && (value === preferred || value.indexOf(preferred) !== -1 || preferred.indexOf(value) !== -1);
    });
  };
  var estiloAlcanzable = audStylePref.some(function (x) {
    var pref = String(x || '').trim().toLowerCase();
    return (c.stylePoolFree || []).some(function (s) {
      return pref === String(_getStyleBase(s)).trim().toLowerCase();
    });
  });
  if (audStylePref.length && estiloAlcanzable) {
    var visibleStyle = String(v.estilo || '').trim().toLowerCase();
    var normalizedStyle = String(c.styleBase || '').trim().toLowerCase();
    audChecks.push(audStylePref.some(function (x) {
      var pref = String(x || '').trim().toLowerCase();
      return pref === visibleStyle || pref === normalizedStyle;
    }));
  }
  if (audProfile.tipoPref.length && tipoPoolFree.some(function (x) { return matchesPreference(x, audProfile.tipoPref); })) {
    audChecks.push(matchesPreference(v.tipografia, audProfile.tipoPref));
  }
  if (audProfile.formaPref.length && formaPoolFree.some(function (x) { return matchesPreference(x, audProfile.formaPref); })) {
    audChecks.push(matchesPreference(v.formaSimbolo, audProfile.formaPref));
  }
  if (audProfile.tratPref.length && !perfilFijo) {
    audChecks.push(audProfile.tratPref.some(function (x) { return String(v.tratamiento).startsWith(x); }));
  }
  if (audProfile.layoutPref.length && layoutPoolFree.some(function (x) {
    return audProfile.layoutPref.some(function (h) { return String(x).indexOf(h) === 0; });
  })) {
    audChecks.push(audProfile.layoutPref.some(function (x) { return String(v.layout).startsWith(x); }));
  }
  if (audHierarchy.length && jerPoolFree.some(function (m) { return audHierarchy.indexOf(m) !== -1; })) {
    audChecks.push(audHierarchy.indexOf(v.jerarquiaVisual) !== -1);
  }
  if (audDensity.length && densPoolFree.some(function (d) { return audDensity.indexOf(d) !== -1; })) {
    audChecks.push(audDensity.indexOf(v.densidad) !== -1);
  }
  var modeMatch = String(v.paleta).match(/\(modo:\s*([^)]+)\)/);
  var preferredModes = audProfile.modoCol || [];
  if (preferredModes.length && _COLOR_MODES.some(function (m) { return preferredModes.indexOf(m) !== -1; })) {
    audChecks.push(!!modeMatch && preferredModes.indexOf(modeMatch[1]) !== -1);
  }
  // Audience preferences are soft signals, not universal prohibitions.
  // A non-preferred but otherwise compatible choice is neutral (50), while
  // matching declared preferences raises the score toward 100. Explicit
  // incompatibilities will be represented separately by structured rejects.
  var fitAudiencia = audChecks.length
    ? 50 + Math.round(50 * audChecks.filter(Boolean).length / audChecks.length)
    : 50;

  var productBias = c.productBias || {};
  var productChecks = [];
  if ((productBias.layout || []).length && layoutPoolFree.some(function (x) {
    return productBias.layout.some(function (h) { return String(x).indexOf(h) === 0; });
  })) {
    productChecks.push(productBias.layout.some(function (x) { return String(v.layout).startsWith(x); }));
  }
  if ((productBias.trat || []).length && !perfilFijo) {
    productChecks.push(productBias.trat.some(function (x) { return String(v.tratamiento).startsWith(x); }));
  }
  if ((productBias.density || []).length && densPoolFree.some(function (d) { return productBias.density.indexOf(d) !== -1; })) {
    productChecks.push(productBias.density.indexOf(v.densidad) !== -1);
  }
  if ((productBias.hierarchy || []).length && jerPoolFree.some(function (m) { return productBias.hierarchy.indexOf(m) !== -1; })) {
    productChecks.push(productBias.hierarchy.indexOf(v.jerarquiaVisual) !== -1);
  }
  var fitProducto = productChecks.length
    ? Math.round(100 * productChecks.filter(Boolean).length / productChecks.length)
    : 0;

  return { fitAudiencia: fitAudiencia, fitProducto: fitProducto };
}

/* FIX 3D Fase 3b — Overlay de preservación de derivados.
   Reglas:
   - Raíz PRESERVE/FIXED → se conserva el valor de la ficha anterior.
   - Raíz Auto → se conserva el valor recién generado.
   - Derivado con TODAS sus dependencias preservadas → se conserva el valor anterior.
   - Derivado con AL MENOS UNA dependencia desbloqueada → se conserva el valor generado.
   - Campos calculados → se recalculan sobre la ficha final.
   Nunca se introduce aleatoriedad: el overlay solo copia valores existentes.
   Devuelve un array de conflictos (para 3d). */
function _applyDerivedPreservation(cand, prevSet, effectiveLocks, targetKey) {
  var conflicts = [];
  if (!cand || !prevSet || !effectiveLocks) return conflicts;

  var _targetKey = (targetKey == null) ? null : String(targetKey);
  var _mode = _normalizeDecisionMode(MOTOR_STATE.decisionMode);

  K.forEach(function (k) {
    var prev = prevSet[k];
    if (!prev) {
      conflicts.push('Ficha ' + k + ': sin ficha anterior para preservar.');
      return;
    }

    /* Determinar qué raíces están desbloqueadas (Auto) en esta ficha. */
    var unlocked = {};
    ROOT_FIELDS.forEach(function (f) {
      var lv = (effectiveLocks[f] || {})[k];
      if (lv !== undefined) {
        unlocked[f] = (lv === 'Auto');
      } else if (_targetKey !== null && k === _targetKey &&
                 (_mode === 'auto' || _mode === 'assisted')) {
        /* Root no rastreado: en auto/assisted la ficha objetivo regenera. */
        unlocked[f] = true;
      } else {
        /* manual o ficha no objetivo: preserva. */
        unlocked[f] = false;
      }
    });

    Object.keys(cand[k]).forEach(function (field) {
      var deps = FIELD_DEPENDENCIES[field] || [];
      var isRoot = ROOT_FIELDS.indexOf(field) !== -1;
      var isCalc = CALCULATED_FIELDS.indexOf(field) !== -1;
      var allDepsPreserved = deps.every(function (d) { return !unlocked[d]; });

      if (isRoot) {
        if (!unlocked[field]) {
          /* PRESERVE o FIXED → conservar el valor anterior (sin aleatoriedad). */
          if (prev[field] != null) cand[k][field] = prev[field];
        }
        /* Auto → conservar el valor recién generado. */
      } else if (!isCalc && deps.length > 0 && allDepsPreserved) {
        /* Todas las dependencias preservadas → conservar el valor anterior. */
        if (prev[field] != null) cand[k][field] = prev[field];
      } else if (!isCalc && deps.length > 0 && !allDepsPreserved) {
        /* Dependencias mixtas: se conserva el valor generado, pero se advierte
           si alguna dependencia protegida podría quedar incoherente. */
        var protectedDeps = deps.filter(function (d) { return !unlocked[d]; });
        if (protectedDeps.length > 0) {
          conflicts.push('Ficha ' + k + ': "' + field + '" se regeneró pero depende de raíces preservadas (' + protectedDeps.join(', ') + ').');
        }
      }
      /* isCalc → se recalcula abajo. */
    });

    /* Recalcular los campos calculados sobre la ficha final. */
    if (CALCULATED_FIELDS.length) {
      /* cara / escalaProducto / placement dependen del producto. */
      cand[k].cara = _stampSideForProduct();
      var pb = _PRODUCT_BIAS[MOTOR_STATE.product] || {};
      cand[k].placement = _PLACEMENT[MOTOR_STATE.product] || _PLACEMENT['CAMISETA SOFT'] || 'pecho centrado';
      cand[k].escalaProducto = pb.scale || 'escala adecuada al producto';
      /* fitAudiencia / fitProducto sobre la ficha final. */
      var ctx = _FIT_CTX_BY_KEY[k];
      if (ctx) {
        var _antes = cand[k].fitAudiencia;
        var _audienciaBefore = cand[k].audiencia;
        var _estiloBefore = cand[k].estilo;
        var _perfilBefore = cand[k].perfilEstructural;
        var fits = _calculateFits(cand[k], ctx);
        cand[k].fitAudiencia = fits.fitAudiencia;
        cand[k].fitProducto = fits.fitProducto;
      }
    }
  });

  return conflicts;
}

/* Tipografías de los últimos sets aceptados (misma cadencia que layouts). */
function _recentTypeSet() {
  try {
    const kf = typeof memKey === 'function' ? memKey : _memKey;
    const k = kf(['typeRecentSets', MOTOR_STATE.market, MOTOR_STATE.region || 'global', MOTOR_STATE.product]);
    const stored = (typeof getJSON === 'function' ? getJSON(k, []) : _memGetJSON(k, [])) || [];
    return new Set([].concat.apply([], stored.slice(-3)));
  } catch (e) { return new Set(); }
}

function _applyStructuralProfile(v, profileKey, productBias, audienceProfile, usedAxes, fixedLayout) {
  const used = usedAxes || {};
  const profile = _STRUCTURAL_PROFILES[String(profileKey || '').toUpperCase()];
  if (!profile) return v;
  const bias = productBias || {};
  const audience = audienceProfile || {};
  // DEBT-015: el pool del perfil estructural delimita el layout; el pool del
  // producto es límite duro y actúa como reserva si el perfil no cae en él.
  const productLayoutPool = _allowedLayoutPool() || (_LAYOUTS || []).slice();
  const profileLayoutPool = productLayoutPool.filter(function (x) { return (profile.layout || []).some(function (h) { return x.indexOf(h) === 0; }); });
  const layouts = profileLayoutPool.length ? profileLayoutPool : productLayoutPool;
  const productLayouts = (bias.layout || []).length
    ? layouts.filter(function (x) { return bias.layout.some(function (h) { return x.indexOf(h) === 0; }); })
    : [];
  const audienceLayouts = (audience.layoutPref || []).length
    ? layouts.filter(function (x) { return audience.layoutPref.some(function (h) { return x.indexOf(h) === 0; }); })
    : [];
  const distinctLayouts = layouts.filter(function (x) { return (used.layout || []).indexOf(x) === -1; });
  const preferredLayouts = new Set(productLayouts.concat(audienceLayouts));
  // Rotación entre generaciones: los layouts de los últimos sets pesan menos
  // (×0.35, como los estilos recientes) pero nunca cero, dentro del pool del perfil.
  let recentLayouts = null;
  try {
    const rkFn = typeof memKey === 'function' ? memKey : _memKey;
    const rk = rkFn(['layoutRecentSets', MOTOR_STATE.market, MOTOR_STATE.region || 'global', MOTOR_STATE.product]);
    const stored = (typeof getJSON === 'function' ? getJSON(rk, []) : _memGetJSON(rk, [])) || [];
    recentLayouts = new Set([].concat.apply([], stored.slice(-3)));
  } catch (e) { recentLayouts = new Set(); }
  // Sesgo suave (1.5:1), no lista cerrada: todo layout del pool del perfil puede
  // salir a lo largo de generaciones; dentro de A/B/C no se repite. El override
  // manual (lock) siempre gana.
  const layoutWeights = distinctLayouts.map(function (layout) {
    const base = preferredLayouts.has(layout) ? 1.5 : 1;
    return recentLayouts.has(layout) ? base * 0.35 : base;
  });
  v.layout = (fixedLayout && fixedLayout !== 'Auto') ? fixedLayout : _pickWeighted(distinctLayouts.length ? distinctLayouts : layouts, layoutWeights);

  const typeHints = profile.type || [];
  const types = (_TIPOS || []).filter(function (x) { return typeHints.some(function (h) { return x.indexOf(h) === 0; }); });
  const audienceTypes = (audience.tipoPref || []).length
    ? types.filter(function (x) { return audience.tipoPref.some(function (h) { return x.indexOf(h) === 0; }); })
    : [];
  /* Rotación de tipografías: la preferencia de audiencia manda mientras esa tipografía
     no haya salido en los últimos sets; si ya salió, se abre al pool del perfil y las
     usadas recientemente pesan menos (x0.35). Dentro del set no se repite. */
  const _tiposPool = types.length ? types : (_TIPOS || []);
  const _tiposLibres = _tiposPool.filter(function (x) { return (used.tipografia || []).indexOf(x) === -1; });
  const _tiposRecientes = _recentTypeSet();
  const _prefFrescas = audienceTypes.filter(function (x) { return _tiposLibres.indexOf(x) !== -1 && !_tiposRecientes.has(x); });
  if (_prefFrescas.length) {
    v.tipografia = _pick(_prefFrescas);
  } else {
    const _tiposCand = _tiposLibres.length ? _tiposLibres : _tiposPool;
    v.tipografia = _pickWeighted(_tiposCand, _tiposCand.map(function (x) {
      return _tiposRecientes.has(x) ? 0.35 : 1;
    }));
  }

  const density = (_POOLS.densidad || []).filter(function (x) { return profile.density.indexOf(x) !== -1; });
  const productDensity = (bias.density || []).length
    ? density.filter(function (x) { return bias.density.indexOf(x) !== -1; })
    : [];
  const audienceDensity = (audience.densityPref || []).length
    ? density.filter(function (x) { return audience.densityPref.indexOf(x) !== -1; })
    : [];
  v.densidad = _pickProfileDistinct([productDensity, audienceDensity], density.length ? density : (_POOLS.densidad || []), used.densidad);

  const negativeCandidates = _profileCandidates(_POOLS.negativeSpace, profile.negative, ['Aire alrededor del motivo principal']);
  const profileForms = _safeFormas(_profileCandidates(_FORMAS, profile.form, _FORMAS), profileKey, v.jerarquiaVisual);
  v.negativeSpace = _pickProfileDistinct([negativeCandidates], _POOLS.negativeSpace, used.negativeSpace);
  // DEBT-015: el modo jerárquico asignado manda; el texto descriptivo se deriva de él.
  v.jerarquia = _jerarquiaTextoDeModo(v.jerarquiaVisual);
  const audienceForms = (audience.formaPref || []).length
    ? profileForms.filter(function (x) { return audience.formaPref.indexOf(x) !== -1; })
    : [];
  v.formaSimbolo = _pickProfileDistinct([audienceForms], profileForms, used.formaSimbolo);
  const finalIntegrationPool = (used && Array.isArray(used._integrationPool) && used._integrationPool.length) ? used._integrationPool : _INTEGRACION;
  const integrationCandidates = _profileCandidates(finalIntegrationPool, profile.integration, finalIntegrationPool);
  v.integracionTexto = _pickProfileDistinct([integrationCandidates], finalIntegrationPool, used.integracionTexto);
  v.perfilEstructural = String(profileKey).toUpperCase();
  return v;
}

/* El modo patrón solo existe en productos con soporte real de repetición.
   En productos normales, un selector residual "patron" no debe bloquear los
   contratos de motivo del CONTACTSHEET ni convertir el arte en un patrón. */
function _isPatternModeActive() {
  const patternProducts = ['MOCHILA', 'TOTE BAG', 'FUNDA MÓVIL'];
  return MOTOR_STATE.workflowMode !== 'variation'
    && MOTOR_STATE.designMode === 'patron'
    && patternProducts.indexOf(String(MOTOR_STATE.product || '').trim().toUpperCase()) !== -1;
}

function _isLockedContactSet() {
  return MOTOR_STATE.workflowMode !== 'variation' && MOTOR_STATE.workflowMode !== 'explore' && !_isPatternModeActive();
}

/* En Exploración el ADN del set es el CONCEPTO, no un único símbolo: cada ficha
   lleva su propio símbolo derivado. En contacto/variación sí se exige constancia. */
function _isSymbolConstancyRequired() {
  return MOTOR_STATE.workflowMode !== 'explore';
}

/* El banco aporta candidatos, no sustituye la semántica del concepto.
   Si ningún objeto del banco coincide claramente, conserva el concepto como ancla. */
function _chooseConceptCompatibleObject(objectPool, concept) {
  const normalize = function (value) {
    return _normalizarMotivoCache(value);
  };
  const source = normalize(concept);
  if (!source) return '';
  const stop = new Set(['que','con','para','desde','hacia','sobre','entre','una','uno','unos','unas','los','las','el','la','de','del','en','por','como','sin','the','and','with','for','from','into','over','under','that','which','holding','sosteniendo','representa','lugares','turisticos','tourist','places','profundo','deep','my','a','an','of','to']);
  const tokens = [...new Set(source.split(/\s+/).filter(function (t) { return t.length >= 3 && !stop.has(t); }))];
  const conceptAxes = _semanticAxesFor(source, _CONCEPT_MOTIF_AXES, 'concept');
  const ranked = (Array.isArray(objectPool) ? objectPool : []).map(function (item) {
    const label = String(item || '').trim();
    const view = (typeof _motifView === 'function') ? _motifView(item) : { label: label, texto: label, tensiones: [], contextos: [], riesgo: '', enriquecido: false };
    const semText = String(view.texto || view.label || '').trim();
    const words = [...new Set(normalize(semText).split(/\s+/).filter(function (t) { return t.length >= 3 && !stop.has(t); }))];
    const overlap = words.filter(function (t) { return tokens.indexOf(t) !== -1; });
    const motifAxes = _semanticAxesFor(semText, _MOTIF_VISUAL_AXES, 'motif');
    const semanticMatches = motifAxes.filter(function (axis) { return conceptAxes.indexOf(axis) !== -1; });
    /* Relación defendida: eje semántico compartido entre concepto y motivo, o
       coincidencia sustancial (no una palabra aislada) del usuario con el objeto.
       Nunca se elige un motivo por afinidad superficial de tokens sueltos. */
    const defended = semanticMatches.length > 0 || overlap.length >= 2 || (overlap.length > 0 && tokens.length <= 2);
    const score = semanticMatches.length * 100 + overlap.reduce(function (sum, t) { return sum + Math.min(t.length, 10); }, 0);
    return { label: label, score: score, matches: semanticMatches.length + overlap.length, defended: defended };
  }).filter(function (x) { return x.defended; }).sort(function (a, b) { return b.score - a.score || b.matches - a.matches; });
  if (ranked.length) return ranked[0].label;
  return String(concept).trim();
}

/* Normalización con caché: el generador evalúa ~3000 candidatos y cada uno
   volvía a normalizar los mismos ~340 motivos (4 s → 24 s con conceptos sin
   motivo compatible). Misma función pura, resultado idéntico. */
const _NORM_MOTIVO_CACHE = new Map();
function _normalizarMotivoCache(value) {
  const raw = String(value || '');
  let hit = _NORM_MOTIVO_CACHE.get(raw);
  if (hit !== undefined) return hit;
  hit = (typeof _normalizeTxt === 'function' ? _normalizeTxt(raw) : raw.toLowerCase())
    .replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
  if (_NORM_MOTIVO_CACHE.size > 5000) _NORM_MOTIVO_CACHE.clear();
  _NORM_MOTIVO_CACHE.set(raw, hit);
  return hit;
}

/* Objeto que el usuario nombró explícitamente en el concepto o el mensaje.
   Solo detecta objetos presentes en el pool autorizado (sin NLP): sirve para
   PRESERVAR lo que el usuario pidió cuando ningún motivo de familia encaja. */
function _userNamedObject(text, pools) {
  const normalize = function (value) {
    return _normalizarMotivoCache(value);
  };
  const hay = ' ' + normalize(text) + ' ';
  if (hay.trim() === '') return '';
  let best = '';
  (Array.isArray(pools) ? pools : []).forEach(function (item) {
    const label = String(item || '').trim();
    const needle = normalize(label);
    if (!needle || needle.length < 3) return;
    if (hay.indexOf(' ' + needle + ' ') !== -1 && needle.length > normalize(best).length) best = label;
  });
  return best;
}

/* Ejes editoriales explícitos para relacionar conceptos abstractos y motivos.
   Son reglas mantenibles, no comprensión semántica libre ni coincidencia de palabras. */
const _CONCEPT_MOTIF_AXES = [
  { axis: 'sostener_bajo_presion', concept: /\b(debil|debilidad|fragil|vulnerab|agriet|quebrad|roto|presion|carga|suficient|bast|fuerza|fuerte|resist|firme|soport)\w*\b/ },
  { axis: 'provision_y_cuidado', concept: /\b(gracia|amor|cuidado|provision|prove|suficient|bast|acompan|presencia|ampar|sostien)\w*\b/ },
  { axis: 'confianza_y_perseverancia', concept: /\b(fe|confianza|confiar|esperanza|persever|fiel|constante|resist)\w*\b/ },
  { axis: 'restauracion', concept: /\b(restaur|repar|renov|reconstru|san|nuevo|nueva|redim)\w*\b/ },
  { axis: 'crecimiento_en_adversidad', concept: /\b(crec|florec|fruto|semilla|brot|vida|debil|debilidad|prueba|adversidad)\w*\b/ },
  { axis: 'luz_y_presencia', concept: /\b(presencia|acompan|luz|guia|esperanza|noche|oscuridad|tiniebla)\w*\b/ }
];
const _MOTIF_VISUAL_AXES = [
  { axis: 'sostener_bajo_presion', motif: /\b(puente|raiz|cimiento|columna|roca|ancla|red|vasija|barro|olla|recipiente|muro|pilar|viga|nudo|cuerda|techo|puerta)\w*\b/ },
  { axis: 'provision_y_cuidado', motif: /\b(vasija|aceite|pan|mesa|manto|manta|refugio|nido|copa|agua|fuente|casa|cuidado|abrigo|carga)\w*\b/ },
  { axis: 'confianza_y_perseverancia', motif: /\b(ancla|red|puente|caminante|paso|huella|roca|brasa|luz|lampara|faro|semilla|raiz)\w*\b/ },
  { axis: 'restauracion', motif: /\b(repar|remiend|injert|restaur|reconstru|puente|vasija|barro|costura|tejido|madero|lienzo|fragment)\w*\b/ },
  { axis: 'crecimiento_en_adversidad', motif: /\b(semilla|brote|raiz|arbol|trigo|fruto|flor|planta|concreto|ruina|tierra|tormenta)\w*\b/ },
  { axis: 'luz_y_presencia', motif: /\b(luz|lampara|vela|brasa|faro|amanecer|ventana|lucerna|estrella)\w*\b/ }
];
function _semanticAxesFor(text, rules, field) {
  const source = (typeof _normalizeTxt === 'function' ? _normalizeTxt(String(text || '')) : String(text || '').toLowerCase());
  return rules.filter(function (rule) { return rule[field].test(source); }).map(function (rule) { return rule.axis; });
}

/* Los ejes semánticos pesan primero; las palabras exactas solo ayudan cuando
   el concepto no tiene todavía una lectura editorial catalogada. */
  function _motifView(item) {
    if (item && typeof item === 'object') {
      const motivo = String(item.motivo || '').trim();
      const idea = String(item.idea_comunicada || item.idea || '').trim();
      const texto = String(idea || motivo || '').trim();
      return { label: motivo || texto, texto: texto, tensiones: Array.isArray(item.tensiones) ? item.tensiones : [], contextos: Array.isArray(item.contextos) ? item.contextos : [], riesgo: String(item.riesgo_cliche || '').trim(), enriquecido: true };
    }
    const label = String(item || '').trim();
    return { label: label, texto: label, tensiones: [], contextos: [], riesgo: '', enriquecido: false };
  }
const _ABSTRACT_CONCEPT_TERMS = new Set([
    'fidelidad', 'faithfulness', 'fe', 'faith', 'gracia', 'grace', 'amor', 'love',
    'esperanza', 'hope', 'paz', 'peace', 'gozo', 'joy', 'misericordia', 'mercy',
    'confianza', 'trust', 'perseverancia', 'perseverance', 'promesa', 'promise',
    'salvacion', 'salvation', 'redencion', 'redemption', 'proposito', 'purpose',
    'identidad', 'identity', 'bendicion', 'blessing', 'adoracion', 'worship'
  ]);


function _rankCompatibleMotifs(pools, concept) {
  const normalize = function (value) {
    return _normalizarMotivoCache(value);
  };
  const source = normalize(concept);
  if (!source) return [];
  const conceptAxes = _semanticAxesFor(source, _CONCEPT_MOTIF_AXES, 'concept');
  const stop = new Set(['que','con','para','desde','hacia','sobre','entre','una','uno','unos','unas','los','las','el','la','de','del','en','por','como','sin','the','and','with','for','from','into','over','under','that','which','holding','sosteniendo','representa','lugares','turisticos','tourist','places','profundo','deep','my','a','an','of','to']);
  const tokens = [...new Set(source.split(/\s+/).filter(function (t) { return t.length >= 3 && !stop.has(t); }))];
  const ranked = (Array.isArray(pools) ? pools : []).map(function (item) {
    const view = typeof _motifView === 'function' ? _motifView(item) : { label: String(item || '').trim(), texto: String(item || '').trim(), tensiones: [], contextos: [], riesgo: '', enriquecido: false };
    const label = String(view.label || '').trim();
    const semText = String(view.texto || view.label || '').trim();
    const words = [...new Set(normalize(semText).split(/\s+/).filter(function (t) { return t.length >= 3 && !stop.has(t); }))];
    const overlap = words.filter(function (t) { return tokens.indexOf(t) !== -1; });
    const motifAxes = _semanticAxesFor(semText, _MOTIF_VISUAL_AXES, 'motif');
    const semanticMatches = motifAxes.filter(function (axis) { return conceptAxes.indexOf(axis) !== -1; });
    /* Relación defendida: eje semántico compartido entre concepto y motivo, o
       coincidencia sustancial del vocabulario (nunca una palabra aislada). En
       conceptos compuestos (escenas o relaciones) se admite solapamiento con la
       idea que el motivo representa, sin sustituir la escena por una anécdota. */
    if (conceptAxes.length && !semanticMatches.length) return null;
    if (!overlap.length && !semanticMatches.length) return null;
    // Los conceptos abstractos no se deben materializar por compartir una
    // sola palabra con una frase del banco. En cambio, un concepto de escena
    // concreta («motero en ruta...») sí puede usar un motivo de ruta que comparta
    // ese término. La regla distingue semántica abstracta de vocabulario visual.

    const abstractSingleWordMatch = overlap.length < 2
      && overlap.some(function (token) { return _ABSTRACT_CONCEPT_TERMS.has(token); });
    if (abstractSingleWordMatch || (!semanticMatches.length && overlap.length < 2 && tokens.length < 3)) return null;
    const lexicalScore = overlap.reduce(function (sum, t) { return sum + Math.min(t.length, 10); }, 0);
    return { label: label, score: semanticMatches.length * 100 + lexicalScore, matches: semanticMatches.length + overlap.length };
  }).filter(Boolean).sort(function (a, b) { return b.score - a.score || b.matches - a.matches; });
  return ranked.map(function (r) { return r.label; });
}
/* Concepto textual: referencia de versículo o cita numerada («jeremias 3. 33»,
   «salmo 23», «1 corintios 13, 4»). Nunca coincide por palabras con los motivos
   de un banco y no debe declararse incompatible ni recibir un motivo al azar. */
function _isVerseReference(text) {
  const s = String(text || '').trim();
  if (s.length < 3 || s.length > 60) return false;
  if (typeof _conceptoSoloCita === 'function' && _conceptoSoloCita(s)) return true;
  return /^(?:\d{1,2}\s+)?[\p{L}][\p{L}\s]{1,42}?\d{1,3}(?:\s*[\s.,:/-]\s*\d{1,3})?$/u.test(s);
}

/* Instrucción de símbolo cuando el concepto es textual y ningún motivo del
   banco encaja: el símbolo se deriva del mensaje literal (o del concepto si no
   hay mensaje), sin motivos ajenos y sin conflicto falso. */
function _motifSceneFromMessage(concept, message) {
  const c = String(concept || '').trim();
  const m = String(message || '').trim();
  if (_conceptoSoloCita(c)) {
    return (m ? 'símbolo derivado del mensaje literal «' + m + '» y de ' : '') + 'lo que narra el pasaje «' + c + '»: identifícalo y dibuja la escena, los objetos, animales o paisaje que su contenido nombra, sin motivos ajenos al pasaje';
  }
  return 'símbolo derivado del mensaje'
    + (m ? ' literal «' + m + '»' : '')
    + (c ? ' y del concepto «' + c + '»' : '')
    + ': si el concepto describe una escena, personaje u objeto concreto, dibújalo completo tal como está escrito, con todos sus elementos; si es una idea abstracta: encárnala en un solo protagonista concreto y reconocible (ver CÓMO LEER EL CONCEPTO); fuera de él no construyas una escena ni añadas objetos físicos por asociación libre; no inventes motivos ajenos al concepto ni añadas símbolos adicionales';
}

/* Plan de motivos de la SERIE (exploración). Se calcula UNA vez por set:
   1. Si el concepto ya es un motivo del banco de la familia → ese es el ANCLA
       semántica de TODA la serie: se dibuja ESE motivo en las fichas que
       representan. La representación (tratamiento, composición, tipografía)
       cambia por ficha; la escena no. Sin sustituciones por afinidad superficial:
       «calor» no autoriza a dibujar fuego, brasas ni un sol.
   2. Si no → los motivos de familia compatibles (afinidad de palabras), en orden.
   3. Si el concepto es textual (versículo/cita) o el MENSAJE es afín a un motivo
       → el símbolo se deriva de esas palabras del usuario, sin conflicto.
   4. Sin compatible → preservar el objeto que el usuario nombró; y solo si no
       existe, UN conflicto para toda la serie con un motivo provisional.
   La ficha SOLO_TEXTO no dibuja el ancla, pero la conserva como identidad. */
  function _personalMotifCandidates(market, subniche) {
    const out = [];
    const sources = [];
    try {
      const concepts = (typeof getPersonalConcepts === 'function') ? getPersonalConcepts(market, subniche) : [];
      (Array.isArray(concepts) ? concepts : []).forEach(function (c) { sources.push(c); });
    } catch (e) { return out; }
    sources.forEach(function (c) {
      if (!c) return;
      const obj = (typeof c === 'object') ? c : null;
      const motivo = String((obj ? (obj.motivo || obj.idea_comunicada || obj.idea || obj.texto) : c) || '').trim();
      if (!motivo) return;
      out.push({
        id: obj ? String(obj.id || '') : '',
        motivo: motivo,
        idea: String((obj ? (obj.idea_comunicada || obj.idea) : motivo) || motivo).trim(),
        tensiones: (obj && Array.isArray(obj.tensiones)) ? obj.tensiones : [],
        contextos: (obj && Array.isArray(obj.contextos)) ? obj.contextos : [],
        riesgo: String((obj ? obj.riesgo_cliche : '') || '').trim(),
        origen: 'banco-personal'
      });
    });
    return out;
  }
function _planExploreMotifs(familyObjs, objectPool, anchor, userConcept, userMessage) {
  const _familyArr = Array.isArray(familyObjs) ? familyObjs : [];
  const _poolArr = Array.isArray(objectPool) ? objectPool : [];
  const _commonArr = (typeof _commonBankForMarket === 'function') ? (_commonBankForMarket() || []) : [];
  const _bankAll = _familyArr.concat(_commonArr.filter(function (ob) { return _familyArr.indexOf(ob) === -1; }));
  const views = _bankAll.map(function (item) { return (typeof _motifView === 'function') ? _motifView(item) : { label: String(item || '').trim(), texto: String(item || '').trim(), tensiones: [], contextos: [], riesgo: '', enriquecido: false }; });
  const inBankHit = anchor ? views.filter(function (v) { return String(v.label || '') === String(anchor || ''); })[0] : null;
  const inBank = !!inBankHit;
  if (inBank) return { list: [inBankHit.label], anchor: inBankHit.label, conflict: '' };

  const sourceConcept = String(anchor || userConcept || '').trim();
  // El mensaje es copy, no una fuente alternativa para inventar el concepto o el motivo.
  if (!sourceConcept) {
    return { list: [], anchor: '', conflict: 'Falta el concepto principal. El mensaje no puede sustituirlo ni seleccionar un motivo del banco.' };
  }
  const compatible = _rankCompatibleMotifs(familyObjs, sourceConcept);
  if (compatible.length) return { list: compatible, anchor: compatible[0], conflict: '' };

  const userObj = (typeof _userNamedObject === 'function')
    ? _userNamedObject(sourceConcept, objectPool)
    : '';
  if (userObj && _conceptoEsSoloObjeto(sourceConcept, userObj)) return { list: [userObj], anchor: userObj, conflict: '' };

  const conceptText = sourceConcept;
  const messageText = String(userMessage || '').trim();
  if (typeof _isVerseReference === 'function' && _isVerseReference(conceptText)) {
    // Keep the user's literal message as the semantic source for a verse/citation.
    return { list: [_motifSceneFromMessage(conceptText, messageText)], anchor: conceptText, conflict: '' };
  }

  // A message that explicitly names a family motif may resolve the symbol,
  // while the concept remains the series anchor. The message is not a fallback
  // for unrelated concepts; it must have a defensible family match.
  const messageCompatible = messageText ? _rankCompatibleMotifs(familyObjs, messageText) : [];
  if (messageCompatible.length) {
    return { list: [messageCompatible[0]], anchor: conceptText, conflict: '' };
  }

  // Sin relación defendible no se sortea un objeto del banco. Se entrega una
  // instrucción de interpretación semántica y se deja constancia del límite.
  const derived = conceptText ? _motifSceneFromMessage(conceptText, '') : '';
  if (!derived) return { list: [], anchor: '', conflict: 'Escribe un concepto o mensaje antes de elegir un motivo.' };
  return {
    list: [derived],
    anchor: conceptText,
    conflict: 'No hay un motivo del banco con relación semántica suficiente con «' + conceptText + '». Deriva una metáfora visual desde el concepto y el mensaje; no los ilustres palabra por palabra ni añadas objetos arbitrarios.'
  };
}
function _resolveContactIdentity(objectPool) {
  const concept = String(MOTOR_STATE.concept || '').trim();
  const message = String(MOTOR_STATE.message || '').trim();
  const pool = Array.isArray(objectPool) ? objectPool : [];

  // Solo seleccionar un objeto del banco si el usuario lo nombró literalmente
  // dentro del concepto. Una palabra abstracta compartida (p. ej. «fidelidad»)
  // no autoriza a sustituir la idea por un motivo distinto del banco.
  const hallado = concept && typeof _userNamedObject === 'function'
    ? _userNamedObject(concept, pool)
    : '';
  const namedObject = hallado && _conceptoEsSoloObjeto(concept, hallado) ? hallado : '';
  const symbol = namedObject || concept;
  const resolvedFromBank = !!namedObject;
  const physicalObjects = namedObject ? [namedObject] : [];
  const semantic = {
    anchor: concept,
    type: namedObject ? 'named_subject' : 'abstract_or_verbal',
    namedObject: namedObject || null,
    approvedRepresentation: namedObject ? 'named_subject' : 'abstract_geometry',
    physicalObjects: physicalObjects,
    authorization: {
      text: [concept, message].filter(Boolean),
      namedObjects: physicalObjects.slice(),
      decorativeElements: []
    }
  };

  const protective = /\\b(proteg\\w*|protect\\w*|guard\\w*|defend\\w*|cuid\\w*|care\\w*|safe\\w*)\\b/i.test(concept + ' ' + message);
  return {
    ok: !!concept,
    reason: concept ? '' : 'Escribe el concepto principal para generar A/B/C. Si no existe un único objeto, describe la escena o idea completa.',
    symbol: symbol,
    identityMode: resolvedFromBank ? 'symbol' : 'concept',
    semantic: semantic,
    guiaSimbolo: resolvedFromBank
      ? 'Representa el objeto nombrado literalmente en el concepto; no lo sustituyas por otro objeto.'
      : 'Conserva el concepto completo como ancla semántica. No lo reformules como otra frase, no lo reduzcas a una metáfora del banco y no inventes un símbolo dominante ajeno a la idea del usuario.',
    funcionSimbolica: protective ? 'Protección y cuidado' : 'Expresión visual del concepto indicado',
    intencionEmocional: protective ? 'Seguridad y cuidado' : 'Interpretación coherente con el concepto indicado'
  };
}

/* Banco de arquitecturas textuales. Se baraja por conjunto, nunca por tratamiento.
   Cada ficha recibe una solución distinta; las asignaciones cambian entre generaciones. */
const _TEXT_COMPOSITION_BANK = [
  'TEXTO ARRIBA, motivo debajo; alineación izquierda irregular; franja horizontal y separación amplia.',
  'COLUMNA LATERAL izquierda; motivo al lado opuesto; líneas cortas y corredor de espacio negativo.',
  'ARCO SUPERIOR abierto; motivo dentro del vacío; curva parcial: el emblema queda abierto por arriba, sin cerrar el anillo completo.',
  'BLOQUE INFERIOR desplazado a un lado; motivo arriba y fuera del eje central.',
  'DIAGONAL ascendente izquierda-derecha; cruza espacio negativo sin tapar la silueta.',
  'BANDA SUPERIOR estrecha y centrada; motivo debajo separado por un intervalo limpio.',
  'TEXTO DIVIDIDO a ambos lados del motivo; lectura natural y pausa visual central.',
  'TEXTO dentro de un vacío real de la silueta; no deformar letras ni inventar huecos.',
  'BLOQUE VERTICAL lateral bajo; líneas cortas y gran espacio vacío en el lado contrario.',
  'PALABRA CLAVE en un lateral; resto separado; el motivo invade solo el margen tipográfico.',
  'TEXTO detrás de la silueta como fondo parcial; superposición controlada y lectura intacta.',
  'CINTA ABIERTA oblicua cruza un borde del motivo; no tapa rasgos identificadores.',
  'DOS BLOQUES en zigzag; alineación alterna izquierda-derecha y separación visible.',
  'FRANJA INFERIOR lateral, nunca centrada; motivo desplazado al lado contrario.',
  'SÍMBOLO integrado en una contraforma tipográfica; sin segundo bloque de texto.',
  'PILA VERTICAL junto a un borde; motivo ocupa el campo opuesto y queda separado.',
  'ARCO LATERAL asimétrico en un solo costado; no formar marco completo.',
  'BLOQUES MODULARES en celdas irregulares; motivo ocupa un módulo independiente.',
  'TEXTO sigue un solo lado del contorno; lado opuesto queda deliberadamente vacío.',
  'ESQUINA SUPERIOR lateral; motivo ocupa el resto del campo con asimetría marcada.'
];

function _soloTextCompositionDirective(architecture) {
  const source = String(architecture || '');
  const lower = source.toLocaleLowerCase();
  const rules = [
    [/^TEXTO ARRIBA/, 'bloque tipográfico en la parte superior, alineado a la izquierda de forma irregular; deja una franja amplia de espacio negativo debajo'],
    [/^COLUMNA LATERAL/, 'columna tipográfica estrecha a la izquierda, con líneas cortas y un corredor amplio de espacio negativo al lado opuesto'],
    [/^ARCO SUPERIOR/, 'palabras siguiendo un arco superior abierto creado por la propia línea tipográfica; no cierres el arco como marco'],
    [/^BLOQUE INFERIOR/, 'bloque tipográfico en la parte inferior y desplazado lateralmente; reserva espacio negativo arriba'],
    [/^DIAGONAL ascendente/, 'composición de palabras en diagonal ascendente, con inclinación y escala graduadas para conservar el orden de lectura'],
    [/^BANDA SUPERIOR/, 'franja tipográfica superior compacta, centrada y de escala contenida; el resto del copy forma un segundo nivel tipográfico debajo'],
    [/^TEXTO DIVIDIDO/, 'divide el copy en dos grupos tipográficos a izquierda y derecha, usando solo saltos de línea y espacio negativo para crear la pausa central'],
    [/^TEXTO dentro de un vacío real/, 'distribuye las palabras alrededor de una contraforma generada por las propias letras; no dibujes ni rellenes una silueta externa'],
    [/^BLOQUE VERTICAL lateral bajo/, 'columna tipográfica baja en un lateral, con líneas cortas y una gran zona vacía en el lado contrario'],
    [/^PALABRA CLAVE/, 'amplía una palabra del propio copy en un lateral y coloca las demás palabras en un bloque tipográfico secundario, sin invadir ni añadir elementos'],
    [/^TEXTO detrás de la silueta/, 'superpone niveles de palabras como capas tipográficas: algunas letras quedan parcialmente detrás de otras letras, siempre legibles; no existe una silueta externa'],
    [/^CINTA ABIERTA/, 'usa una línea tipográfica oblicua que atraviese parcialmente el bloque principal; la trayectoria se construye con letras, nunca con una cinta dibujada'],
    [/^DOS BLOQUES/, 'reparte el copy en bloques tipográficos alternos en zigzag, cambiando la alineación izquierda-derecha entre niveles'],
    [/^FRANJA INFERIOR/, 'franja tipográfica inferior desplazada hacia un lateral; coloca el resto del copy arriba y hacia el lado opuesto'],
    [/^SÍMBOLO integrado/, 'integra las palabras mediante ligaduras, contraformas y continuidad entre trazos de letras; no añadas un símbolo externo'],
    [/^PILA VERTICAL/, 'columna tipográfica pegada a un borde, con palabras apiladas y el lado opuesto reservado como espacio negativo'],
    [/^ARCO LATERAL/, 'texto en arco abierto a lo largo de un único costado, con el centro y el lado contrario despejados; no cierres un marco'],
    [/^BLOQUES MODULARES/, 'organiza el copy en módulos tipográficos asimétricos separados por espacio negativo; los módulos no son cajas ni objetos dibujados'],
    [/^TEXTO sigue un solo lado/, 'concentra todo el copy a lo largo de un único lado del campo y deja el lado contrario deliberadamente vacío'],
    [/^ESQUINA SUPERIOR/, 'coloca una palabra o línea breve del copy en la esquina superior lateral y distribuye el resto en niveles tipográficos asimétricos']
  ];
  for (let i = 0; i < rules.length; i++) {
    if (rules[i][0].test(source)) {
      return 'ARQUITECTURA TIPOGRÁFICA SOLO_TEXTO: ' + rules[i][1] + '. Todo el arte se construye exclusivamente con el mensaje exacto: escala, peso, ancho de letra, alineación, espaciado, saltos de línea, solapamiento tipográfico y espacio negativo. No añadir personas, escenas, objetos, iconos, símbolos independientes, cintas, marcos ni adornos figurativos.';
    }
  }
  return 'ARQUITECTURA TIPOGRÁFICA SOLO_TEXTO: interpreta la estructura espacial como distribución de palabras y letras, nunca como objeto o escena: ' + lower.replace(/motivo|silueta|símbolo|cinta|banda/g, 'bloque tipográfico') + '. Usa solo el mensaje exacto, escala, peso, alineación, espaciado, cortes y espacio negativo. No añadir ilustraciones, objetos, iconos ni adornos figurativos.';
}

function _compatibleCompositionDirective(hierarchy, architecture) {
  var semanticAbstract = _compatibleCompositionDirective.semanticAbstract === true;
  const lower = String(architecture || '').toLocaleLowerCase();
  const placements = [
    [/texto arriba|banda superior|franja superior/, 'texto en la zona superior'],
    [/columna lateral|bloque vertical lateral|pila vertical/, 'texto en una columna lateral'],
    [/arco superior|arco lateral|texto sigue un solo lado/, 'texto siguiendo un tramo del contorno'],
    [/bloque inferior|franja inferior/, 'texto en la zona inferior, desplazado del centro'],
    [/diagonal ascendente/, 'texto en diagonal ascendente'],
    [/texto dividido|dos bloques|zigzag/, 'texto distribuido en bloques separados con lectura natural'],
    [/vacío real|contraforma tipográfica/, 'texto integrado en un vacío real de la silueta, sin deformar letras'],
    [/palabra clave|esquina superior/, 'palabra clave en un lateral y el resto en un bloque separado'],
    [/texto detrás/, 'texto parcialmente detrás de la silueta solo si conserva legibilidad'],
    [/cinta abierta/, 'texto en una trayectoria oblicua abierta, sin añadir cinta ni objeto físico'],
    [/bloques modulares/, 'texto en módulos asimétricos separados'],
    [/símbolo integrado/, 'símbolo integrado en la contraforma tipográfica existente, sin crear otro bloque']
  ];
  let placement = '';
  for (let i = 0; i < placements.length; i++) {
    if (placements[i][0].test(lower)) {
      placement = placements[i][1];
      break;
    }
  }
  if (!placement) placement = 'texto y símbolo en zonas diferenciadas con asimetría controlada';
  if (hierarchy === 'TEXTO_DOMINANTE') {
    if (semanticAbstract) return 'DISTRIBUCIÓN ADAPTADA: ' + placement + '; convierte ubicación y módulos en una sola silueta tipográfica integrada con la representación. El texto conserva 70–80% del área y es la primera lectura; el elemento autorizado queda integrado y subordinado. La arquitectura cambia ubicación, nunca proporción ni jerarquía.';
    return 'DISTRIBUCIÓN ADAPTADA: ' + placement + '; convierte ubicación y módulos en una sola silueta tipográfica-simbólica integrada. El texto conserva 70–80% del área y es la primera lectura; el símbolo queda integrado y subordinado. La arquitectura cambia ubicación, nunca proporción ni jerarquía.';
  }
  if (hierarchy === 'OBJETO_DOMINANTE') {
    if (semanticAbstract) return 'DISTRIBUCIÓN ADAPTADA: ' + placement + '; el elemento visual autorizado conserva 70–80% del área y el copy queda subordinado dentro del 20–30% restante. No añadas cintas, marcos, bandas, emblemas ni objetos para ejecutar la distribución.' + _excepcionCinta() + '';
    return 'DISTRIBUCIÓN ADAPTADA: ' + placement + '; el símbolo autorizado conserva 70–80% del área y el copy queda subordinado dentro del 20–30% restante. No añadas cintas, marcos, bandas, emblemas ni objetos para ejecutar la distribución.' + _excepcionCinta() + '';
  }
  return '';
}

/* Arquitecturas usadas en los últimos sets del mismo mercado/región/producto.
   Igual que layoutRecentSets: rotación entre corridas, no exclusión. */
function _recentArchitectures() {
  try {
    const keyFn = typeof memKey === 'function' ? memKey : _memKey;
    const key = keyFn(['archRecentSets', MOTOR_STATE.market, MOTOR_STATE.region || 'global', MOTOR_STATE.product]);
    const stored = (typeof getJSON === 'function' ? getJSON(key, []) : _memGetJSON(key, [])) || [];
    return new Set([].concat.apply([], stored.slice(-3)));
  } catch (e) { return new Set(); }
}

function _assignTextCompositions() {
  // Rotación entre generaciones: las arquitecturas de los últimos sets pesan
  // menos (×0.35, como layout y estilos) pero nunca cero; dentro de A/B/C las
  // tres son distintas. Antes el banco se barajaba al azar sin memoria y una
  // misma arquitectura podía repetirse en corridas consecutivas.
  const recent = _recentArchitectures();
  const remaining = _TEXT_COMPOSITION_BANK.slice();
  const out = {};
  ['A', 'B', 'C'].forEach(function (k) {
    const weights = remaining.map(function (a) { return recent.has(a) ? 0.35 : 1; });
    const pick = _pickWeighted(remaining, weights);
    out[k] = pick;
    remaining.splice(remaining.indexOf(pick), 1);
  });
  return out;
}

/* P1 (desconexión prompt): la arquitectura textual debe encajar con el layout
   final de cada ficha. Columna apilada no admite «texto dividido a ambos lados»,
   diagonal no admite «columna lateral», etc. */
const _ARQ_COMPAT = {
  lateral: /^(TEXTO ARRIBA|COLUMNA LATERAL|PILA VERTICAL|BLOQUE VERTICAL|BLOQUE INFERIOR|BANDA SUPERIOR|FRANJA INFERIOR|PALABRA CLAVE|ESQUINA SUPERIOR|TEXTO sigue un solo lado|BLOQUES MODULARES)/,
  diagonal: /^(DIAGONAL|CINTA ABIERTA|DOS BLOQUES|TEXTO DIVIDIDO|TEXTO detrás|BLOQUES MODULARES|TEXTO ARRIBA|BLOQUE INFERIOR|ESQUINA SUPERIOR)/,
  central: /^(TEXTO ARRIBA|BLOQUE INFERIOR|BANDA SUPERIOR|FRANJA INFERIOR|ARCO SUPERIOR|TEXTO dentro de un vacío|BLOQUE VERTICAL|ESQUINA SUPERIOR|PALABRA CLAVE|TEXTO DIVIDIDO|BLOQUES MODULARES|DOS BLOQUES|TEXTO detrás|CINTA ABIERTA|SÍMBOLO integrado|ARCO LATERAL)/
};
function _familiaLayoutArq(layout) {
  var l = String(layout || '');
  if (/Diagonal/.test(l)) return 'diagonal';
  if (/Columna apilada|Columna lateral|Editorial/.test(l)) return 'lateral';
  return 'central';
}
function _arquitecturaCompatible(arch, layout) {
  if (_composicionCalle(layout)) return true;   /* la composición de gorra trae su propia arquitectura de texto */
  var a = String(arch || '');
  var l = String(layout || '');

  // Clasificar por estructura concreta evita que un layout axial acepte
  // instrucciones laterales/diagonales, pero mantiene suficientes opciones.
  if (/Órbita radial/i.test(l)) {
    return /^(ÓRBITA PARCIAL|ARCO SUPERIOR|ARCO LATERAL|TEXTO dentro de un vacío real|SÍMBOLO integrado|BLOQUES MODULARES)/i.test(a);
  }
  if (/Escalinata/i.test(l)) {
    return /^(TEXTO ARRIBA|TEXTO CENTRADO ARRIBA|TEXTO CENTRADO DEBAJO|TEXTO DIVIDIDO|DOS BLOQUES|BLOQUES MODULARES|BLOQUE INFERIOR|FRANJA INFERIOR|PALABRA CLAVE)/i.test(a);
  }
  if (/Axial centrado/i.test(l)) {
    // Un texto dividido simétricamente a ambos lados puede conservar el eje axial;
    // lo incompatible es la alineación lateral irregular o una diagonal ajena.
    return /^(TEXTO CENTRADO ARRIBA|TEXTO CENTRADO DEBAJO|ARCO SUPERIOR|BANDA SUPERIOR|TEXTO DIVIDIDO|TEXTO dentro de un vacío real|SÍMBOLO integrado)/i.test(a);
  }
  if (/Emblema circular|Arco y cúpula/i.test(l)) {
    return /^(TEXTO CENTRADO ARRIBA|TEXTO CENTRADO DEBAJO|ARCO SUPERIOR|BANDA SUPERIOR|TEXTO dentro de un vacío real|SÍMBOLO integrado)/i.test(a);
  }
  if (/Banda horizontal|Tríptico de bandas/i.test(l)) {
    return /^(TEXTO ARRIBA|TEXTO CENTRADO ARRIBA|TEXTO CENTRADO DEBAJO|BANDA SUPERIOR|TEXTO DIVIDIDO|DOS BLOQUES|PALABRA CLAVE|TEXTO detrás|SÍMBOLO integrado)/i.test(a);
  }
  if (/Sangrado total/i.test(l)) {
    return /^(TEXTO ARRIBA|TEXTO CENTRADO ARRIBA|TEXTO CENTRADO DEBAJO|ARCO SUPERIOR|BLOQUE INFERIOR|DIAGONAL ascendente|BANDA SUPERIOR|TEXTO DIVIDIDO|TEXTO dentro de un vacío real|BLOQUE VERTICAL|PALABRA CLAVE|TEXTO detrás|CINTA ABIERTA|DOS BLOQUES|FRANJA INFERIOR|SÍMBOLO integrado|PILA VERTICAL|ARCO LATERAL|BLOQUES MODULARES|TEXTO sigue un solo lado|ESQUINA SUPERIOR)/i.test(a);
  }
  if (/Retícula áurea/i.test(l)) {
    return /^(TEXTO ARRIBA|TEXTO CENTRADO ARRIBA|TEXTO CENTRADO DEBAJO|COLUMNA LATERAL|ARCO SUPERIOR|BLOQUE INFERIOR|DIAGONAL ascendente|DIAGONAL descendente|BANDA SUPERIOR|TEXTO DIVIDIDO|TEXTO dentro de un vacío real|BLOQUE VERTICAL|PALABRA CLAVE|TEXTO detrás|CINTA ABIERTA|DOS BLOQUES|FRANJA INFERIOR|SÍMBOLO integrado|PILA VERTICAL|ARCO LATERAL|BLOQUES MODULARES|TEXTO sigue un solo lado|ESQUINA SUPERIOR)/i.test(a);
  }
  if (/Diagonal ascendente/i.test(l)) {
    return /^(TEXTO ARRIBA|DIAGONAL ascendente|TEXTO DIVIDIDO|TEXTO detrás|CINTA ABIERTA|DOS BLOQUES|BLOQUES MODULARES|BLOQUE INFERIOR|ESQUINA SUPERIOR|PALABRA CLAVE)/i.test(a);
  }
  if (/Diagonal descendente/i.test(l)) {
    return /^(TEXTO ARRIBA|DIAGONAL descendente|TEXTO DIVIDIDO|TEXTO detrás|CINTA ABIERTA|DOS BLOQUES|BLOQUES MODULARES|BLOQUE INFERIOR|ESQUINA SUPERIOR|PALABRA CLAVE)/i.test(a);
  }
  if (/Columna apilada/i.test(l)) {
    return /^(TEXTO ARRIBA|COLUMNA LATERAL|BLOQUE INFERIOR|BLOQUE VERTICAL|PALABRA CLAVE|TEXTO detrás|FRANJA INFERIOR|PILA VERTICAL|BLOQUES MODULARES|TEXTO sigue un solo lado|ESQUINA SUPERIOR)/i.test(a);
  }
  if (/Sello descentrado|Editorial asimétrica|Split 2\/3-1\/3|Tarjeta interior/i.test(l)) {
    return /^(TEXTO ARRIBA|COLUMNA LATERAL|BLOQUE INFERIOR|DIAGONAL ascendente|BLOQUE VERTICAL|PALABRA CLAVE|TEXTO detrás|CINTA ABIERTA|DOS BLOQUES|FRANJA INFERIOR|PILA VERTICAL|ARCO LATERAL|BLOQUES MODULARES|TEXTO sigue un solo lado|ESQUINA SUPERIOR|TEXTO DIVIDIDO)/i.test(a);
  }

  var fam = _ARQ_COMPAT[_familiaLayoutArq(l)];
  return !!(fam && fam.test(a));
}

/* Fallback estructural seguro: si el banco no ofrece una arquitectura compatible,
   se deriva una instrucción breve del layout; nunca se conserva una contradicción. */
function _fallbackTextArchitectureForLayout(layout) {
  var l = String(layout || '');
  if (/Escalinata/i.test(l)) {
    return 'BLOQUES MODULARES en celdas irregulares; motivo ocupa un módulo independiente.';
  }
  if (/Órbita radial/i.test(l)) {
    return 'ÓRBITA PARCIAL alrededor del motivo; deja una abertura amplia y conserva lectura natural.';
  }
  if (/Axial centrado|Emblema circular|Arco y cúpula/i.test(l)) {
    return 'TEXTO CENTRADO ARRIBA; motivo centrado debajo; eje vertical limpio y separación amplia.';
  }
  if (/Banda horizontal|Tríptico de bandas/i.test(l)) {
    return 'BANDA SUPERIOR estrecha y centrada; motivo debajo separado por un intervalo limpio.';
  }
  if (/Diagonal descendente/i.test(l)) {
    return 'DIAGONAL descendente izquierda-derecha; sigue el eje de caída sin tapar la silueta.';
  }
  if (/Diagonal ascendente/i.test(l)) {
    return 'DIAGONAL ascendente izquierda-derecha; cruza espacio negativo sin tapar la silueta.';
  }
  if (/Sangrado total/i.test(l)) {
    return 'TEXTO detrás de la silueta como fondo parcial; superposición controlada y lectura intacta.';
  }
  if (/Retícula áurea/i.test(l)) {
    return 'BLOQUES MODULARES en celdas irregulares; motivo ocupa un módulo independiente.';
  }
  return 'COLUMNA LATERAL izquierda; motivo al lado opuesto; líneas cortas y corredor de espacio negativo.';
}

/* Integración envolvente (cinta/contorno) contra disposición vertical (P1). */
function _integracionCompatible(layout, integracion) {
  if (_familiaLayoutArq(layout) !== 'lateral') return integracion;
  if (/cinta|contorno|envuelve|entrelazan|brotan/i.test(String(integracion || ''))) {
    return 'el texto y el símbolo se relacionan por tema y técnica en zonas separadas limpias; sin cintas ni envolturas que contradigan la disposición vertical';
  }
  return integracion;
}


/* Contrato creativo central: se ejecuta tras TODAS las mutaciones del set.
   Solo repara decisiones derivadas; nunca altera estilo, jerarquía, tratamiento,
   layout ni locks explícitos del usuario. */
function _reconcileCreativeStructure(set) {
  if (!set) return { changes: [], unresolved: [] };
  var changes = [], unresolved = [], used = {}, recent = _recentArchitectures();
  K.forEach(function (k) {
    var v = set[k];
    if (!v) { unresolved.push('Ficha ' + k + ': ausente.'); return; }
    var current = String(v.distribucionTexto || '');
    if (!_arquitecturaCompatible(current, v.layout) || used[current]) {
      var eligible = _TEXT_COMPOSITION_BANK.filter(function (candidate) {
        return _arquitecturaCompatible(candidate, v.layout) && !used[candidate];
      });
      if (eligible.length) {
        var weights = eligible.map(function (candidate) { return recent.has(candidate) ? 0.35 : 1; });
        var replacement = _pickWeighted(eligible, weights);
        v.distribucionTexto = replacement;
        changes.push({ ficha: k, eje: 'arquitectura', before: current, after: replacement });
      } else {
        var fallback = _fallbackTextArchitectureForLayout(v.layout);
        if (fallback && _arquitecturaCompatible(fallback, v.layout) && !used[fallback]) {
          v.distribucionTexto = fallback;
          changes.push({ ficha: k, eje: 'arquitectura', before: current, after: fallback });
        } else {
          unresolved.push('Ficha ' + k + ': no existe arquitectura textual compatible y no repetida para el layout "' + String(v.layout || '') + '".');
        }
      }
    }
    if (v.distribucionTexto) used[v.distribucionTexto] = true;
    var beforeIntegration = String(v.integracionTexto || '');
    var afterIntegration = _integracionCompatible(v.layout, beforeIntegration);
    if (afterIntegration !== beforeIntegration) {
      v.integracionTexto = afterIntegration;
      changes.push({ ficha: k, eje: 'integración', before: beforeIntegration, after: afterIntegration });
    }
  });
  return { changes: changes, unresolved: unresolved };
}

/* Validador duro: acepta locks manuales repetidos, pero nunca una ficha
   incompleta ni una arquitectura/integración incompatible con su layout. */
/* P1: compatibilidad cruzada. La clasificación es por responsabilidad, no por
   ganador global. Un resultado "indeterminate" no bloquea; "incompatible" y
   "unauthorized" sí bloquean con códigos estructurados. */
function _creativeCompatibilityDiagnostics(set) {
  var diagnostics = [];
  var semantic = set && set.semantic ? set.semantic : null;
  var pool = typeof getObjectPool === 'function' ? (getObjectPool() || []) : [];
  var concept = semantic ? String(semantic.anchor || '') : String((typeof MOTOR_STATE !== 'undefined' && MOTOR_STATE.concept) || '');
  var named = semantic && Array.isArray(semantic.authorization && semantic.authorization.namedObjects)
    ? semantic.authorization.namedObjects.slice()
    : [];
  if (typeof MOTOR_STATE !== 'undefined' && typeof resolveEngineForMarket === 'function') {
    var marketResolution = resolveEngineForMarket(MOTOR_STATE.market);
    if (marketResolution.status !== 'resolved') {
      diagnostics.push(_creativeDiagnostic('INCOMPATIBLE_MARKET_ROUTING', 'incompatible', 'P0/P2', null, 'el mercado activo no tiene un motor Gospel/Secular asignado: ' + String(marketResolution.market || 'vacío')));
    }
  }
  K.forEach(function (k) {
    var v = set[k];
    if (!v || typeof v !== 'object') return;
    var treatment = _treatmentKey(v.tratamiento);
    var technique = String(v.tecnica || '').toLowerCase();
    var form = String(v.formaSimbolo || '').toLowerCase();
    var role = String(v.jerarquiaVisual || '');
    var objeto = String(v.objeto || '').toLowerCase();
    var guide = String(v.guiaSimbolo || '').toLowerCase();
    var fine = /(línea fina|lineas finas|linea fina|línea delicada|micro|trama cruzada|cross-?hatch|detalle fino|finos|contorno lineal|delineado)/i;
    var rough = /(bordes desgarrados|salpicaduras agresivas|textur[a-z]* gruesa)/i;
    var ornament = /\b(floral|ornamental|ornamentales|ornamento|ornamentos|adorno|adornos|decoración|decoracion|decorativo|decorativos|ruido|asimetría decorativa|asimetria decorativa|corona|trono)\b/i;
    if (treatment === 'HEAVY' && fine.test(technique)) diagnostics.push(_creativeDiagnostic('INCOMPATIBLE_TREATMENT_TECHNIQUE', 'incompatible', 'P3/P5', k, 'HEAVY no permite técnicas de línea fina o microdetalle: ' + String(v.tecnica)));
    if (treatment === 'HEAVY' && fine.test(form)) diagnostics.push(_creativeDiagnostic('INCOMPATIBLE_TREATMENT_FORM', 'incompatible', 'P3/P5', k, 'HEAVY no permite una forma de ejecución fina o microscópica: ' + String(v.formaSimbolo)));
    if (treatment === 'SOFT' && rough.test(technique)) diagnostics.push(_creativeDiagnostic('INCOMPATIBLE_TREATMENT_TECHNIQUE', 'incompatible', 'P3/P5', k, 'SOFT exige formas abiertas y aire; la técnica es hostil al aire: ' + String(v.tecnica)));
    if (treatment === 'MODERN' && ornament.test(technique + ' ' + form)) diagnostics.push(_creativeDiagnostic('INCOMPATIBLE_TREATMENT_TECHNIQUE', 'incompatible', 'P3/P5', k, 'MODERN exige geometría limpia y síntesis; ornamento o ruido floral/decorativo incompatible: ' + String(v.tecnica) + ' / ' + String(v.formaSimbolo)));
    if (semantic) {
      var namedHit = typeof _userNamedObject === 'function' ? _userNamedObject(String(v.objeto || ''), pool) : '';
      var objectTextForAuth = String(v.objeto || '').trim();
      var isSemanticAnchor = !!objectTextForAuth && objectTextForAuth === String(concept || '').trim();
      var hasDeclaredObjectConflict = Array.isArray(set.objectConflicts) && set.objectConflicts.length > 0;
      if (namedHit && named.indexOf(namedHit) === -1 && named.indexOf(concept) === -1 && !isSemanticAnchor && !hasDeclaredObjectConflict) {
        diagnostics.push(_creativeDiagnostic('UNAUTHORIZED_PHYSICAL_OBJECT', 'unauthorized', 'P1', k, 'el objeto físico no está autorizado por el concepto/mensaje: ' + namedHit));
      }
      var forbiddenDecor = /(corona|crown|trono|throne|estrella decorativ|decorative stars|estrella de honor|laurel)/i;
      if (objeto && forbiddenDecor.test(objeto) && !forbiddenDecor.test(' ' + concept.toLowerCase() + ' ' + String((semantic.authorization && semantic.authorization.text || []).join(' ')).toLowerCase() + ' ')) {
        diagnostics.push(_creativeDiagnostic('UNAUTHORIZED_DECORATIVE_ELEMENT', 'unauthorized', 'P1/P6', k, 'elemento decorativo sin procedencia identificable: ' + String(v.objeto)));
      }
      var objectText = String(v.objeto || '').trim().toLowerCase();
      if (role === 'SOLO_TEXTO' && objectText && objectText.indexOf('sin objeto') === -1) {
        diagnostics.push(_creativeDiagnostic('UNJUSTIFIED_OBJECT_IN_TEXT_GATE', 'incompatible', 'P3/P5', k, 'SOLO_TEXTO no admite autorizado independiente: ' + String(v.objeto)));
      }
    } else {
      diagnostics.push(_creativeDiagnostic('SEMANTIC_AUTHORIZATION_INDETERMINATE', 'indeterminate', 'P1', k, 'falta identidad semántica canónica del set; no se puede afirmar autorización de objetos o decoración'));
    }
    if (treatment === 'HEAVY' && role === 'SOLO_TEXTO' && /(contorno lineal|caligráfico)/i.test(form)) {
      diagnostics.push(_creativeDiagnostic('INCOMPATIBLE_HIERARCHY_FORM', 'incompatible', 'P3/P5', k, 'SOLO_TEXTO + HEAVY requiere una ejecución tipográfica de masa, no una forma lineal fina: ' + String(v.formaSimbolo)));
    }
    if (treatment === 'MODERN' && role === 'SOLO_OBJETO' && /(orgánico|gestual|pincel|brush|acuarela)/i.test(form + ' ' + technique)) {
      diagnostics.push(_creativeDiagnostic('INCOMPATIBLE_HIERARCHY_TECHNIQUE', 'incompatible', 'P3/P5', k, 'SOLO_OBJETO + MODERN puede conservar silueta abstracta, pero requiere ejecución geométrica/nítida: ' + String(v.formaSimbolo)));
    }
  });
  return diagnostics;
}

const _CREATIVE_PRECEDENCE = Object.freeze(['P0', 'P1', 'P2', 'P3', 'P4', 'P5', 'P6']);
function _creativeDiagnostic(code, tipo, authority, ficha, message) {
  return { code: code, tipo: tipo, authority: authority, ficha: ficha || null, message: message };
}

function _validateCreativeContract(set, locks) {
  var errors = [];
  var allowedHierarchy = ['SOLO_TEXTO', 'TEXTO_DOMINANTE', 'BALANCEADO', 'OBJETO_DOMINANTE', 'SOLO_OBJETO'];
  var lockMap = locks || {};
  var routeValues = [];
  var motifValues = [];
  if (!set) return { ok: false, errors: ['Set ausente.'] };
  var isFullMotorSet =
    Object.prototype.hasOwnProperty.call(set, 'objectConflicts')
    || Object.prototype.hasOwnProperty.call(set, 'creativeContractChanges')
    || Object.prototype.hasOwnProperty.call(set, 'creativeContractUnresolved');
  var needsRepresentationRoutes = isFullMotorSet
    && !(typeof MOTOR_STATE !== 'undefined' && MOTOR_STATE.workflowMode === 'variation')
    && !(typeof _isPatternModeActive === 'function' && _isPatternModeActive());
  K.forEach(function (k) {
    var v = set[k];
    if (!v || typeof v !== 'object') { errors.push('Ficha ' + k + ': datos ausentes.'); return; }
    [['estilo', v.estilo], ['jerarquía', v.jerarquiaVisual], ['tratamiento', v.tratamiento],
      ['layout', v.layout], ['arquitectura textual', v.distribucionTexto],
      ['integración texto-símbolo', v.integracionTexto], ['tipografía', v.tipografia],
      ['forma del símbolo', v.formaSimbolo], ['técnica', v.tecnica]].forEach(function (field) {
      if (field[1] == null || String(field[1]).trim() === '') errors.push('Ficha ' + k + ': falta ' + field[0] + '.');
    });
    if (allowedHierarchy.indexOf(String(v.jerarquiaVisual || '')) === -1) errors.push('Ficha ' + k + ': jerarquía visual no reconocida.');
    if (_TECNICA_OBJETO_RE.test(String(v.tecnica || ''))) errors.push('Ficha ' + k + ': la técnica describe objetos anexos no autorizados.');
    if (v.layout && v.distribucionTexto && !_arquitecturaCompatible(v.distribucionTexto, v.layout)) {
      errors.push('Ficha ' + k + ': arquitectura textual incompatible con el layout.');
    }
    if (v.layout && v.integracionTexto && _integracionCompatible(v.layout, v.integracionTexto) !== v.integracionTexto) {
      errors.push('Ficha ' + k + ': integración texto-símbolo incompatible con el layout.');
    }
    if (v.jerarquiaVisual !== 'SOLO_TEXTO'
      && (v.objeto == null || String(v.objeto).trim() === '')) errors.push('Ficha ' + k + ': falta el motivo autorizado.');
    if (needsRepresentationRoutes) {
      var routeValue = String(v.rutaVisual || '').trim();
      var motifValue = String(v.motivoVisual || '').trim();
      if (routeValue) routeValues.push(routeValue);
      else errors.push('Ficha ' + k + ': falta la ruta visual exclusiva.');
      if (motifValue) motifValues.push(motifValue);
      else errors.push('Ficha ' + k + ': falta el motivo visual exclusivo.');
    }
    var expected = { estilo: v.estilo, jerarquia: v.jerarquiaVisual, layout: v.layout, tratamiento: _treatmentKey(v.tratamiento) };
    Object.keys(expected).forEach(function (field) {
      var locked = lockMap[field] && lockMap[field][k];
      if (!locked || locked === 'Auto' || locked === 'PRESERVE') return;
      if (String(expected[field]) !== String(locked)) errors.push('Ficha ' + k + ': se alteró el lock explícito de ' + field + '.');
    });
  });
  if (needsRepresentationRoutes) {
    if (new Set(routeValues).size !== K.length) errors.push('Las rutas visuales no pueden repetirse entre fichas.');
    if (new Set(motifValues).size !== K.length) errors.push('Los motivos visuales no pueden repetirse entre fichas.');
  }
  var compatibilityDiagnostics = isFullMotorSet ? _creativeCompatibilityDiagnostics(set) : [];
  compatibilityDiagnostics.forEach(function (diagnostic) {
    if (diagnostic.tipo === 'indeterminate') return;
    errors.push('[' + diagnostic.code + '][' + diagnostic.authority + '][' + diagnostic.ficha + '] ' + diagnostic.message);
  });
  if (Array.isArray(set.creativeContractUnresolved) && set.creativeContractUnresolved.length) {
    errors.push('Reconciliación automática sin resolver: ' + set.creativeContractUnresolved.join(' · '));
  }
  return { ok: errors.length === 0, errors: errors, diagnostics: compatibilityDiagnostics, precedence: _CREATIVE_PRECEDENCE };
}

// ============================================================
// FIX 3E: _diversifyAxes — Búsqueda exhaustiva de diversidad estructural
// ============================================================

function _diversifyAxes(set, usedAxes, targetKey) {
  var diversity = (typeof window !== 'undefined' && window.PODCreativeCatalogs)
    ? window.PODCreativeCatalogs.diversity : null;
  if (!diversity) return { originalDerivados: {}, changes: [] };

  var _mode = _normalizeDecisionMode(MOTOR_STATE.decisionMode);
  var _targetKey = (targetKey == null) ? null : String(targetKey);
  var locks = _resolveLocks() || {};
  set.diversityConflicts = set.diversityConflicts || [];

  function _isModifiable(k, lockField) {
    var fieldKey = (lockField === 'jerarquiaVisual') ? 'jerarquia' : lockField;
    var lv = ((locks[fieldKey] || {})[k]);
    if (lv !== undefined) return (lv === 'Auto');
    if (_targetKey !== null && k === _targetKey && (_mode === 'auto' || _mode === 'assisted')) return true;
    return false;
  }

  function _diversityScore(values) {
    var distinct = {};
    values.forEach(function (v) { distinct[v] = true; });
    return Object.keys(distinct).length / values.length;
  }

  function _getProductPool() {
    var productAllow = (typeof PRODUCT_LAYOUT_ALLOW !== 'undefined') ? PRODUCT_LAYOUT_ALLOW[MOTOR_STATE.product] : null;
    if (productAllow && productAllow.length) {
      return (_LAYOUTS || []).filter(function (x) {
        return productAllow.some(function (h) { return x.indexOf(h) === 0; });
      });
    }
    return (_LAYOUTS || []).slice();
  }

  function _getCompatiblePool(eje, v) {
    if (eje === 'layout') {
      var productPool = _getProductPool();
      if (productPool.length === 0) return null;
      var profile = _STRUCTURAL_PROFILES[String(v.perfilEstructural || '').toUpperCase()];
      var prefixes = (profile && profile.layout) || [];
      if (prefixes.length === 0) return productPool;
      var profilePool = productPool.filter(function (x) {
        return prefixes.some(function (h) { return x.indexOf(h) === 0; });
      });
      if (profilePool.length === 0) return null;
      return profilePool;
    }
    return ['SOLO_TEXTO', 'TEXTO_DOMINANTE', 'BALANCEADO', 'OBJETO_DOMINANTE', 'SOLO_OBJETO'];
  }

  function _registerConflict(conflict) {
    set.diversityConflicts.push(conflict);
  }

  var originalDerivados = {};
  K.forEach(function (k) {
    originalDerivados[k] = {
      distribucionTexto: set[k].distribucionTexto,
      integracionTexto: set[k].integracionTexto,
      jerarquia: set[k].jerarquia
    };
  });

  var allChanges = [];

  ['layout', 'jerarquiaVisual'].forEach(function (eje) {
    var field = eje;
    var originalValues = K.map(function (k) { return set[k][field]; });

    if (!diversity.isSaturated(originalValues, 0.4)) {
      _registerConflict({ eje: field, tipo: 'no-saturado', valores: originalValues });
      return;
    }

    var modifiable = K.filter(function (k) { return _isModifiable(k, field); });
    if (modifiable.length === 0) {
      _registerConflict({ eje: field, tipo: 'sin-solucion', razon: 'todas las posiciones bloqueadas', valores: originalValues });
      return;
    }

    var pools = {};
    var poolError = false;
    var i;
    for (i = 0; i < K.length; i++) {
      var k = K[i];
      if (_isModifiable(k, field)) {
        var pool = _getCompatiblePool(field, set[k]);
        if (pool === null) {
          poolError = true;
          pools[k] = [];
        } else {
          pools[k] = pool;
        }
      } else {
        pools[k] = [set[k][field]];
      }
    }

    if (poolError) {
      _registerConflict({ eje: field, tipo: 'sin-solucion', razon: 'pool incompatible', valores: originalValues });
      return;
    }

    // Búsqueda exhaustiva
    var bestCombo = null;
    var bestScore = _diversityScore(originalValues);
    var bestChanges = Infinity;
    var bestComboStr = null;

    function cartesian(positions, current) {
      if (positions.length === 0) {
        var score = _diversityScore(current);
        var changes = 0;
        current.forEach(function (val, idx) { if (val !== originalValues[idx]) changes++; });
        var comboStr = current.join(',');
        var isBetter = false;
        if (score > bestScore) isBetter = true;
        else if (score === bestScore && changes < bestChanges) isBetter = true;
        else if (score === bestScore && changes === bestChanges && bestComboStr !== null && comboStr < bestComboStr) isBetter = true;
        else if (bestCombo === null) isBetter = true;
        if (isBetter) {
          bestScore = score;
          bestChanges = changes;
          bestCombo = current.slice();
          bestComboStr = comboStr;
        }
        return;
      }
      var pos = positions[0];
      var rest = positions.slice(1);
      pools[pos].forEach(function (val) {
        current.push(val);
        cartesian(rest, current);
        current.pop();
      });
    }

    cartesian(K.slice(), []);

    // Preparación transaccional
    var staging = {};
    var allValid = true;
    var pendingChanges = [];
    var pendingConflicts = [];

    if (bestCombo && bestScore > _diversityScore(originalValues)) {
      for (i = 0; i < K.length && allValid; i++) {
        var k = K[i];
        if (bestCombo[i] === set[k][field]) continue;

        var newVal = bestCombo[i];
        var newDerivados = {};

        try {
          if (field === 'layout') {
            if (!_arquitecturaCompatible(set[k].distribucionTexto, newVal)) {
              var elegible = _TEXT_COMPOSITION_BANK.filter(function (a) {
                return _arquitecturaCompatible(a, newVal);
              });
              newDerivados.distribucionTexto = elegible.length
                ? elegible[0]
                : _fallbackTextArchitectureForLayout(newVal);
            } else {
              newDerivados.distribucionTexto = set[k].distribucionTexto;
            }
            newDerivados.integracionTexto = _integracionCompatible(newVal, set[k].integracionTexto);
          }
          if (field === 'jerarquiaVisual') {
            newDerivados.jerarquia = _jerarquiaTextoDeModo(newVal);
          }

          var candidateCard = {
            perfilEstructural: set[k].perfilEstructural,
            audiencia: set[k].audiencia,
            estilo: set[k].estilo,
            tipografia: set[k].tipografia,
            formaSimbodo: set[k].formaSimbodo,
            tratamiento: set[k].tratamiento,
            layout: (field === 'layout') ? newVal : set[k].layout,
            jerarquiaVisual: (field === 'jerarquiaVisual') ? newVal : set[k].jerarquiaVisual,
            densidad: set[k].densidad,
            paleta: set[k].paleta,
            distribucionTexto: newDerivados.distribucionTexto || set[k].distribucionTexto,
            integracionTexto: newDerivados.integracionTexto || set[k].integracionTexto,
            jerarquia: newDerivados.jerarquia || set[k].jerarquia
          };

          var ctx = _FIT_CTX_BY_KEY[k];
          var newFits = null;
          if (ctx) {
            newFits = _calculateFits(candidateCard, ctx);
            if (!newFits) { allValid = false; break; }
          }

          staging[k] = { value: newVal, derivados: newDerivados, fits: newFits };
          pendingChanges.push({ k: k, prev: set[k][field], next: newVal });
          pendingConflicts.push({
            eje: field, tipo: 'propuesto', targetKey: k,
            valorAnterior: set[k][field], valorNuevo: newVal,
            alternativasEvaluadas: pools[k].length
          });
        } catch (e) {
          allValid = false;
          break;
        }
      }
    }

    if (!allValid) {
      _registerConflict({ eje: field, tipo: 'sin-solucion', razon: 'error en preparación', valores: originalValues });
      return { originalDerivados: originalDerivados, changes: [] };
    }

    if (Object.keys(staging).length > 0) {
      Object.keys(staging).forEach(function (k) {
        var s = staging[k];
        set[k][field] = s.value;
        Object.keys(s.derivados).forEach(function (d) { set[k][d] = s.derivados[d]; });
        if (s.fits) {
          set[k].fitAudiencia = s.fits.fitAudiencia;
          set[k].fitProducto = s.fits.fitProducto;
        }
      });
      pendingConflicts.forEach(function (c) { _registerConflict(c); });
      allChanges = allChanges.concat(pendingChanges);
    } else {
      _registerConflict({ eje: field, tipo: 'sin-mejora', razon: 'ninguna combinación mejora diversidad', valores: originalValues });
    }
  });

  return { originalDerivados: originalDerivados, changes: allChanges };
}


/* Un estilo dibujado a mano no convive con una grotesca condensada de imprenta: se cambia la letra, no el estilo. */
function _letraAcordeAlEstilo(set) {
  if (!set) return set;
  K.forEach(function (k) {
    const v = set[k];
    if (!v || v.estilo !== 'Hand-Drawn' || !/^Grotesca black/.test(v.tipografia || '')) return;
    const usadas = K.map(function (x) { return set[x] && set[x].tipografia; });
    const libre = ['Manuscrita', 'Lettering brush', 'Script', 'Rounded amable', 'Slab', 'Sans humanista']
      .map(function (p) { return (_TIPOS || []).filter(function (t) { return t.indexOf(p) === 0; })[0]; })
      .filter(function (t) { return t && usadas.indexOf(t) === -1; })[0];
    if (libre) v.tipografia = libre;
  });
  return set;
}

function buildCandidate(audsPerKey, fixedIdentity, preservation) {
  const estilos = resolveEstilos(audsPerKey);
  // Pool de estilos realmente disponible para este contexto: con él se decide si
  // la preferencia de estilo de una audiencia es alcanzable (fit) o imposible.
  /* FIX 3A: el pool de ajuste también respeta el territorio (los locks ya se
     aplicaron en resolveEstilos; aquí solo se mide viabilidad automática). */
  const _stylePoolFree = _territoryStyleFilter(_styleCandidatesForContext());
  const objectPool = getObjectPool();
  const isVar = MOTOR_STATE.workflowMode === 'variation';
  const conservarSimb = isVar && !!MOTOR_STATE.imageReference && MOTOR_STATE.variationOptions.simbolo !== 'sustituir';
  const conservarPaleta = isVar && !!MOTOR_STATE.imageReference && MOTOR_STATE.variationOptions.paleta === 'conservar';
  const textosImagen = isVar && !!MOTOR_STATE.imageReference && MOTOR_STATE.variationOptions.textos === 'conservar_palabras';
  const textosMensaje = isVar && MOTOR_STATE.variationOptions.textos === 'mismo_mensaje';
  const textosNuevo = isVar && MOTOR_STATE.variationOptions.textos === 'nuevo_texto';
  // La frase escrita por el usuario es la FUENTE del selector de texto en variación:
  // conservar_palabras la mantiene literal; mismo_mensaje la reescribe sin cambiar
  // significado; nuevo_texto crea otra desde el concepto (no la conserva).
  const typedMessage = String(MOTOR_STATE.message || '').trim();
  const secularVisualIdentity = isSecularMarket() ? _resolveVisualIdentity() : null;
  const secularPaletteFamilies = secularVisualIdentity
    ? _secularPaletteFamilies(secularVisualIdentity.primary + ' ' + secularVisualIdentity.secondary)
    : [];

  const set = {};
  const textCompositionByKey = _assignTextCompositions();
  const usedThisSet = new Set();
  const usedAxes = { layout: [], tipografia: [], formaSimbolo: [], tratamiento: [], integracionTexto: [], densidad: [], negativeSpace: [], tecnica: [], familiaColor: [] };
  const contactIdentity = _isLockedContactSet()
    ? (fixedIdentity || _resolveContactIdentity(objectPool))
    : null;
  // DEBT-015: la asignación de modos jerárquicos conoce el perfil de cada ficha
  // (explore/contacto/variación usan el orden fijo A/B/C; patrones no aplican perfil).
  /* FIX 3A: el territorio puede restringir los tratamientos; si el perfil
     canónico de una ficha no está permitido, se elimina la clave para que la
     jerarquía no quede ligada a un perfil vetado (la resolución de tratamiento
     elegirá dentro del pool permitido). */
  const _ordenTratLock = _treatmentOrderFromLocks();
  const profileModeKeys = _ordenTratLock
    ? Object.assign({}, _ordenTratLock)
    : ((contactIdentity || MOTOR_STATE.workflowMode === 'explore' || MOTOR_STATE.workflowMode === 'variation')
      ? Object.assign({}, _CONTACT_TREATMENT_ORDER)
      : {});
  const _tc = _territoryConstraints();
  if (_tc.treatments && _tc.treatments.length) {
    Object.keys(profileModeKeys).forEach(function (k) {
      if (_tc.treatments.indexOf(profileModeKeys[k]) === -1) delete profileModeKeys[k];
    });
  }
  const hierarchyPerKey = resolveTextImageModes(estilos, audsPerKey, profileModeKeys);
  const contactPrimaryText = String(MOTOR_STATE.message || '').trim().replace(/\s+/g, ' ');
  const contactSupportText = String(MOTOR_STATE.support || '').trim().replace(/\s+/g, ' ');

  // Patrón repetido: un solo motivo CONCRETO de la FAMILIA para todas las
  // variantes (nunca el mensaje ni la frase del concepto). Sin familia → concepto.
  // Si ningún motivo encaja con el concepto se declara conflicto (ver abajo).
  const objectConflicts = [];
  // Plan de motivos de la SERIE (se calcula una vez, antes del bucle): el ancla
  // semántica es la misma para todas las fichas; SOLO_TEXTO la conserva como
  // identidad aunque no la dibuje.
  let setMotifPlan = null;
  let seriesAnchor = '';
  if (MOTOR_STATE.workflowMode === 'explore') {
    const briefPlan = MOTOR_STATE.explorationBrief || _resolveExplorationBrief();
    const userConceptPlan = String(MOTOR_STATE.concept || '').trim();
    const anchorPlan = String(userConceptPlan || briefPlan.concept || '').trim();
    const commonBankPlan = (typeof _commonBankForMarket === 'function') ? _commonBankForMarket() : [];
    const familyPlanRaw = (Array.isArray(objectPool) ? objectPool : []).filter(function (ob) { return commonBankPlan.indexOf(ob) === -1; });
    const personalMotivos = (typeof _personalMotifCandidates === 'function') ? _personalMotifCandidates(MOTOR_STATE.market, briefPlan.familyId || MOTOR_STATE.subniche || 'auto') : [];
    const familyPlan = personalMotivos.length ? personalMotivos.concat(familyPlanRaw) : familyPlanRaw;
    if (familyPlan.length) {
      setMotifPlan = (typeof _planExploreMotifs === 'function')
        ? _planExploreMotifs(familyPlan, objectPool, anchorPlan, userConceptPlan, String(MOTOR_STATE.message || ''))
        : { list: [], anchor: anchorPlan, conflict: '' };
      if (setMotifPlan.conflict) objectConflicts.push(setMotifPlan.conflict);
      seriesAnchor = setMotifPlan.anchor || anchorPlan;
    } else {
      seriesAnchor = anchorPlan;
    }
  }
  let patronMotif = '';
  if (_isPatternModeActive()) {
    const pConcept = String(MOTOR_STATE.concept || '').trim();
    const pCommon = (typeof _commonBankForMarket === 'function') ? _commonBankForMarket() : [];
    const pFamily = (Array.isArray(objectPool) ? objectPool : []).filter(function (ob) { return pCommon.indexOf(ob) === -1; });
    if (pFamily.length) {
      if (pConcept && pFamily.indexOf(pConcept) !== -1) {
        // El concepto ya es un motivo del banco: dibujar ESE motivo.
        patronMotif = pConcept;
      } else if (pConcept && typeof _isVerseReference === 'function' && _isVerseReference(pConcept)) {
        // Concepto textual (versículo/cita): símbolo del mensaje, sin conflicto.
        patronMotif = (typeof _motifSceneFromMessage === 'function')
          ? _motifSceneFromMessage(pConcept, String(MOTOR_STATE.message || '').trim())
          : pConcept;
      } else {
        const pConcrete = pFamily.filter(function (o) { return o !== pConcept; });
        const pPool = pConcrete.length ? pConcrete : pFamily;
        const ranked = (pConcept && typeof _rankCompatibleMotifs === 'function') ? _rankCompatibleMotifs(pPool, pConcept) : [];
        if (ranked.length) {
          patronMotif = ranked[0];
        } else {
          // Ningún motivo de la familia es compatible con el concepto → conflicto.
          // Si el usuario nombró un objeto, se conserva; si no, motivo provisional.
          const pMessage = String(MOTOR_STATE.message || '').trim();
          const userObj = _userNamedObject(pConcept + ' ' + pMessage, objectPool);
          if (userObj) {
            patronMotif = userObj;
          } else {
            const rankedMsg = pMessage ? _rankCompatibleMotifs(pPool, pMessage) : [];
            if (rankedMsg.length) {
              patronMotif = rankedMsg[0];
            } else if (typeof _isVerseReference === 'function' && _isVerseReference(pConcept)) {
              // Concepto textual (versículo/cita): símbolo del mensaje, sin conflicto.
              patronMotif = (typeof _motifSceneFromMessage === 'function')
                ? _motifSceneFromMessage(pConcept, '')
                : pConcept;
            } else {
              patronMotif = _pick(pPool);
              if (patronMotif) objectConflicts.push('Patrón: el concepto «' + pConcept + '» no encaja con ningún motivo de la familia; se usó «' + patronMotif + '» como motivo provisional.');
            }
          }
        }
      }
    } else if (pConcept && typeof _isVerseReference === 'function' && _isVerseReference(pConcept)) {
      patronMotif = (typeof _motifSceneFromMessage === 'function')
        ? _motifSceneFromMessage(pConcept, String(MOTOR_STATE.message || '').trim())
        : pConcept;
    } else {
      patronMotif = pConcept;
    }
    seriesAnchor = patronMotif || pConcept;
  }

  K.forEach(function (k) {
    const v = {};
    v.estilo = estilos[k];
    v.audiencia = audsPerKey[k];
    v.jerarquiaVisual = hierarchyPerKey[k];
    // Mismo ancla semántica; distinta ruta de representación por ficha.
    v.rutaVisual = (!isVar && !_isPatternModeActive()) ? _visualExpressionRoute(k) : '';
    v.motivoVisual = (!isVar && !_isPatternModeActive()) ? _motivoVisualDirectoriva(k) : '';
    /* [claude/correcciones-auditoria] El motivo del usuario viaja con la ficha para
       que el prompt lo use en RECAP / OBJETO / RESTRICCIÓN sin contradecirlo.
       Con SOLO_TEXTO bloqueado a mano no se puede dibujar: se omite y se avisa. */
    v.motivoUsuario = (!isVar && !_isPatternModeActive()) ? _motivoUsuarioDe(k) : '';
    v.motivoUsuarioOmitido = '';
    if (v.motivoUsuario && v.jerarquiaVisual === 'SOLO_TEXTO') {
      v.motivoUsuarioOmitido = v.motivoUsuario;
      v.motivoUsuario = '';
      v.motivoVisual = _motifExpressionDirective(k, MOTOR_STATE.concept || '');
    }

    // En un contactsheet nuevo, el símbolo se decide una vez para A/B/C.
    // Variación desde imagen conserva su propia lógica y sus selectores.
    if (v.jerarquiaVisual === 'SOLO_TEXTO') {
      // La jerarquía tipográfica prevalece incluso en un contactsheet con identidad bloqueada.
      // No dibuja el ancla, pero la conserva como identidad de la serie.
      v.objeto = 'SIN OBJETO — composición tipográfica pura'
        + (seriesAnchor ? ' (identidad de la serie: «' + seriesAnchor + '»)' : '');
    } else if (contactIdentity) {
      v.objeto = contactIdentity.symbol;
    } else if (conservarSimb) {
      const refSymbol = String((MOTOR_STATE.imageAnalysis || {}).simbolo_descripcion || (MOTOR_STATE.imageAnalysis || {}).concepto || 'símbolo principal de la imagen');
      v.objeto = 'REDIBUJAR EL MISMO SÍMBOLO DE REFERENCIA: ' + refSymbol + '. Mantener identidad reconocible en A/B/C; variar solo la interpretación gráfica, técnica y composición. No sustituir por otro objeto.';
    } else if (isVar) {
      const analysis = MOTOR_STATE.imageAnalysis || {};
      const semanticAnchor = String(analysis.concepto || MOTOR_STATE.concept || '').trim();
      // No escoger un objeto al azar solo por compartir nicho.
      v.objeto = _chooseConceptCompatibleObject(objectPool, semanticAnchor) || semanticAnchor || 'proponer un símbolo directamente derivado del concepto y la familia seleccionada';
    } else if (MOTOR_STATE.workflowMode === 'explore') {
      // OBJETO = el ANCLA de la serie (plan único calculado antes del bucle).
      // Si el concepto ya es un motivo del banco, TODAS las fichas dibujan ESE
      // motivo y solo cambia su representación; la variedad viene de
      // composición/tratamiento/jerarquía, nunca de cambiar la escena.
      const options = (setMotifPlan && setMotifPlan.list) || [];
      if (options.length) {
        const fresh = options.filter(function (o) { return !usedThisSet.has(o); });
        const obj = fresh.length ? fresh[0] : options[0];
        v.objeto = obj || 'PROPUESTA CONCEPTUAL PENDIENTE PARA LA FAMILIA SELECCIONADA: definir concepto y símbolo coherentes antes de diseñar';
      } else {
        v.objeto = seriesAnchor
          || 'PROPUESTA CONCEPTUAL PENDIENTE PARA LA FAMILIA SELECCIONADA: definir concepto y símbolo coherentes antes de diseñar';
      }
    } else {
      // Patrón repetido: motivo concreto de la FAMILIA (nunca el mensaje).
      v.objeto = patronMotif
        || 'PROPUESTA CONCEPTUAL PENDIENTE PARA LA FAMILIA SELECCIONADA: definir motivo coherente antes de diseñar';
    }
    usedThisSet.add(v.objeto);

    // Pools de dirección artística
    const styleBase = _getStyleBase(v.estilo);
    const sp = _STYLE_POOLS[styleBase] || {};

    v.arquitectura = _pick(sp.arquitectura || _POOLS.arquitectura || ['composición central']);
    v.composicion = _pick(sp.composicion || _POOLS.composicion || ['central']);
    v.textoPrincipal = _pick(sp.textoPrincipal || ['título principal con peso visual']);

    if (textosImagen) {
      v.textoPrincipal = typedMessage || 'transcribir literalmente las palabras legibles de la referencia';
      v.textoApoyo = contactSupportText
        ? 'literal «' + contactSupportText + '» (frase de apoyo escrita o aceptada por el usuario; no modificar palabras)'
        : (typedMessage ? '(no añadir texto secundario salvo dato real)' : '(conservar literalmente las palabras secundarias de la imagen)');
      v.textoTerciario = '(conservar referencia legible si existe; no inventar)';
    } else if (textosMensaje) {
      v.textoPrincipal = typedMessage
        ? 'Reescribir con palabras distintas el mensaje «' + typedMessage + '»; conservar significado, intención y audiencia; no añadir datos ni afirmaciones.'
        : 'REDACTAR DE NUEVO el mensaje original con palabras distintas y naturales; preservar exactamente su significado, intención y audiencia. No copiar literalmente la frase fuente.';
      v.textoApoyo = 'Crear una frase secundaria distinta que amplíe la misma idea sin repetir el título ni añadir afirmaciones.';
      v.textoTerciario = 'Conservar literalmente solo fechas, cifras, nombres propios o referencias que sean datos; no inventar datos.';
    } else if (textosNuevo) {
      v.textoPrincipal = 'Crear un mensaje NUEVO desde el concepto, la familia y la audiencia' + (typedMessage ? ' (puede inspirarse en «' + typedMessage + '», no obliga a conservarlo)' : '') + '; una frase concreta; no inventar datos ni citas.';
      v.textoApoyo = 'Apoyo opcional solo si aporta; no inventar datos.';
      v.textoTerciario = 'Tercer nivel solo con dato real o se omite.';
    } else {
      v.textoApoyo = _pick(sp.textoApoyo || _TEXTO_FALLBACK_SECULAR.textoApoyo || ['texto de apoyo con peso']);
      v.textoTerciario = _pick(sp.textoTerciario || _TEXTO_FALLBACK_SECULAR.textoTerciario || ['dato de serie legible']);
      /* Variación sin imagen de referencia: la frase de apoyo escrita por el usuario se respeta. */
      if (isVar && contactSupportText) v.textoApoyo = 'literal «' + contactSupportText + '» (frase de apoyo escrita por el usuario; no modificar palabras)';
    }
    if (contactIdentity) {
      if (contactPrimaryText) {
        v.textoPrincipal = contactPrimaryText;
        v.textoApoyo = contactSupportText;
        v.textoTerciario = '';
      } else {
        v.textoPrincipal = 'PROPONER una frase original, concreta y natural en el idioma del mercado; escribir el texto final exacto y adaptarlo a la jerarquía ' + v.jerarquiaVisual + '.';
        v.textoApoyo = contactSupportText || 'proponer apoyo solo si mejora el concepto; si no, omitirlo';
        v.textoTerciario = 'no añadir fechas, cifras, sellos ni microtexto sin datos confirmados';
      }
    }

    v.relacion = contactIdentity
      ? 'Integra el mensaje siguiendo solo el contorno y los espacios reales del símbolo; si afecta la lectura, separa texto e imagen. No añadas materiales u objetos no indicados.'
      : _pick(sp.relacion || ['texto y símbolo integrados']);

    // Decisiones estructurales
    const productBias = _PRODUCT_BIAS[MOTOR_STATE.product] || {};
    const _rawAud = _AUD_PROFILES[v.audiencia] || {};
    const _LP = (typeof AUD_LAYOUT_PREF !== 'undefined' ? AUD_LAYOUT_PREF : {})[v.audiencia] || [];
    const _SP = (typeof AUD_STYLE_PREF !== 'undefined' ? AUD_STYLE_PREF : {})[v.audiencia] || [];
    const aestheticProfile = typeof getAestheticPreferenceProfile === 'function'
      ? (getAestheticPreferenceProfile(MOTOR_STATE.aestheticPreference) || {})
      : {};
    const audProfile = {
      tipoPref: _mergePreferenceLists(_rawAud.tipoPref || [], aestheticProfile.typographyPref || []),
      formaPref: _mergePreferenceLists(_rawAud.formaPref || [], aestheticProfile.formaPref || []),
      tratPref: _mergePreferenceLists(_rawAud.tratPref || [], aestheticProfile.treatmentPref || []),
      layoutPref: _mergePreferenceLists(_rawAud.layoutPref || _LP, aestheticProfile.layoutPref || []),
      densityPref: _mergePreferenceLists((typeof AUD_DENSITY_PREF !== 'undefined' ? AUD_DENSITY_PREF[v.audiencia] : []) || [], aestheticProfile.densityPref || []),
      modoCol: _mergePreferenceLists(_rawAud.modoCol || [], aestheticProfile.colorMode || []),
      stylePref: _mergePreferenceLists(_SP, aestheticProfile.stylePreferred || [], aestheticProfile.styleSecondary || []),
      aestheticProfile: MOTOR_STATE.aestheticPreference || 'auto'
    };

    const allowedPool = _allowedLayoutPool();
    const layoutBiasRaw = (productBias.layout || []).concat(audProfile.layoutPref || []);
    const layoutBias = allowedPool ? layoutBiasRaw.filter(function (x) { return allowedPool.some(function (a) { return a.indexOf(x) === 0 || String(x).indexOf(a) === 0; }); }) : layoutBiasRaw;
    const fixedLayout = ((_resolveLocks().layout) || {})[k] || '';
    /* Un «sello pequeño descentrado» contradice un texto dominante (70-80 % de la lámina): GPT lo señaló antes de dibujar. */
    const _textoManda = (v.jerarquiaVisual === 'TEXTO_DOMINANTE' || v.jerarquiaVisual === 'SOLO_TEXTO');
    const _sinSello = function (arr) { const f = (arr || []).filter(function (x) { return !/^Sello descentrado/.test(String(x)); }); return f.length >= 3 ? f : arr; };
    const _poolLayout = _textoManda ? _sinSello(allowedPool || _LAYOUTS) : (allowedPool || _LAYOUTS);
    const _biasLayout = _textoManda ? layoutBias.filter(function (x) { return !/^Sello descentrado/.test(String(x)); }) : layoutBias;
    v.layout = (fixedLayout && fixedLayout !== 'Auto') ? fixedLayout : _pickFresh(_biasLayout, _poolLayout, usedAxes.layout);
    usedAxes.layout.push(v.layout);

    const tipoBias = (audProfile.tipoPref || []).concat(_STYLE_TIPO_PREF[styleBase] || []);
    v.tipografia = _pickFresh(tipoBias, _TIPOS, usedAxes.tipografia);
    usedAxes.tipografia.push(v.tipografia);

    const tratBias = (productBias.trat || []).concat(audProfile.tratPref || []);
    /* FIX 3A: el pool de tratamientos respeta el territorio; el perfil canónico
       solo se aplica si el territorio lo permite. Si no, se elige dentro del
       pool permitido. Los locks de tratamiento del usuario siguen ganando
       (se resuelven antes, en el bloque de locks). */
    const treatmentPool = _territoryTreatmentFilter(_TRATAMIENTOS);
    /* Referencia (orden canónico): const canonicalTreatment = (contactIdentity || MOTOR_STATE.workflowMode === 'explore' || MOTOR_STATE.workflowMode === 'variation') ? _CONTACT_TREATMENT_ORDER[k] : ''; */
    const _ordenTrat = _ordenTratLock || _treatmentOrderFromLocks();
    const canonicalTreatmentBase = (contactIdentity || MOTOR_STATE.workflowMode === 'explore' || MOTOR_STATE.workflowMode === 'variation') ? _CONTACT_TREATMENT_ORDER[k] : '';
    const canonicalTreatment = _ordenTrat ? _ordenTrat[k] : canonicalTreatmentBase;
    /* El tratamiento fijado por el usuario gana sobre el territorio (locks > IA). */
    const canonicalAllowed = canonicalTreatment && (!!_ordenTrat || !_tc.treatments || _tc.treatments.indexOf(canonicalTreatment) !== -1);
    const fixedTreatmentSpec = canonicalAllowed && (treatmentPool.concat(_ordenTrat ? (_TRATAMIENTOS || []) : [])).find(function (x) { return _treatmentKey(x) === canonicalTreatment; });
    v.tratamiento = fixedTreatmentSpec || _pickFreshTreatment(tratBias, treatmentPool, usedAxes.tratamiento);
    usedAxes.tratamiento.push(v.tratamiento);
    // FIX 3A: perfil efectivo = canónico si aplica, si no el tratamiento elegido.
    var effectiveTreatmentKey = canonicalAllowed ? canonicalTreatment : _treatmentKey(v.tratamiento);
    const formaBias = audProfile.formaPref || [];
    const formaPool = _safeFormas(_FORMAS, v.tratamiento, v.jerarquiaVisual);
    const formaBiasSafe = formaBias.filter(function (f) { return formaPool.indexOf(f) !== -1; });
    v.formaSimbolo = _pickFresh(formaBiasSafe, formaPool, usedAxes.formaSimbolo);
    usedAxes.formaSimbolo.push(v.formaSimbolo);
    // P3: el pool de técnica se fija con el tratamiento ya resuelto. Así ninguna
    // fase posterior puede entregar una técnica incompatible al contrato.
    const tecPool = _safeTecnicas(sp.tecnica || _ILLUSTRATION_TECHNIQUES_FALLBACK, v.tratamiento);
    v.tecnica = _pickFresh(tecPool, tecPool, usedAxes.tecnica);
    usedAxes.tecnica.push(v.tecnica);

    // Asignación provisional; el perfil fijo se aplica al final para que ningún selector aleatorio lo sobrescriba.
    var integrationPool = (contactIdentity && contactIdentity.semantic && contactIdentity.semantic.type === 'abstract_or_verbal') ? _INTEGRACION_ABSTRACT : _INTEGRACION;
    v.integracionTexto = _pickFresh(integrationPool, integrationPool, usedAxes.integracionTexto);
    usedAxes.integracionTexto.push(v.integracionTexto);
    // Arquitectura textual única por tarjeta, asignada al azar y sin vínculo con HEAVY/SOFT/MODERN.
    // El contenido literal del mensaje se conserva; solo cambia su estructura compositiva.
    v.distribucionTexto = textCompositionByKey[k];
    v.jerarquia = _jerarquiaTextoDeModo(v.jerarquiaVisual); // texto derivado del modo (DEBT-015)
    if (contactIdentity) v.guiaSimbolo = contactIdentity.guiaSimbolo;
    const productDensity = productBias.density || [];
    const audienceDensity = (typeof AUD_DENSITY_PREF !== 'undefined' ? AUD_DENSITY_PREF[v.audiencia] : []) || [];
    const compatibleDensity = productDensity.filter(function (x) { return audienceDensity.indexOf(x) !== -1; });
    const densityPool = compatibleDensity.length ? compatibleDensity : (productDensity.length ? productDensity : (audienceDensity.length ? audienceDensity : (_POOLS.densidad || ['Balanced'])));
    v.densidad = _pickFresh(densityPool, densityPool, usedAxes.densidad) || densityPool[0];
    v.negativeSpace = _pickFresh(_POOLS.negativeSpace || ['aire alrededor del motivo'], _POOLS.negativeSpace || ['aire alrededor del motivo'], usedAxes.negativeSpace) || (_POOLS.negativeSpace || ['aire alrededor del motivo'])[0];

    // Aplicar al final: A/B/C conservan perfil estructural Y tratamiento fijos también en variación guiada.
    // Evita contradicciones entre el nombre del tratamiento y el perfil que llega al generador de imágenes.
    if (contactIdentity || MOTOR_STATE.workflowMode === 'explore' || MOTOR_STATE.workflowMode === 'variation') {
      // Excluir los valores provisionales de esta tarjeta: solo cuentan las tarjetas previas.
      const priorProfileAxes = {
        layout: usedAxes.layout.slice(0, -1),
        tipografia: usedAxes.tipografia.slice(0, -1),
        formaSimbolo: usedAxes.formaSimbolo.slice(0, -1),
        integracionTexto: usedAxes.integracionTexto.slice(0, -1),
        densidad: usedAxes.densidad,
        negativeSpace: usedAxes.negativeSpace,
        _integrationPool: integrationPool
      };
      _applyStructuralProfile(v, effectiveTreatmentKey || _CONTACT_TREATMENT_ORDER[k], productBias, audProfile, priorProfileAxes, fixedLayout);
      usedAxes.layout[usedAxes.layout.length - 1] = v.layout;
      usedAxes.tipografia[usedAxes.tipografia.length - 1] = v.tipografia;
      usedAxes.formaSimbolo[usedAxes.formaSimbolo.length - 1] = v.formaSimbolo;
      usedAxes.integracionTexto[usedAxes.integracionTexto.length - 1] = v.integracionTexto;
      usedAxes.densidad.push(v.densidad);
      usedAxes.negativeSpace.push(v.negativeSpace);
    }
    v.funcionSimbolica = contactIdentity
      ? contactIdentity.funcionSimbolica
      : _pick(_POOLS.funcionSimbolica || ['Emblema de identidad']);
    v.intencionEmocional = contactIdentity
      ? contactIdentity.intencionEmocional
      : _pick(_POOLS.intencionEmocional || ['Certeza silenciosa']);

    v.placement = _PLACEMENT[MOTOR_STATE.product] || _PLACEMENT['CAMISETA SOFT'] || 'pecho centrado';
    v.cara = _stampSideForProduct();
    v.escalaProducto = productBias.scale || 'escala adecuada al producto';

    // Paleta
    if (conservarPaleta) {
      v.paleta = '(conservar tonos de la imagen)';
      v.familiaColor = '(paleta de la imagen)';
      v._esquema = null;
    } else {
      /* En la gorra las gamas lavadas (papel, mínimo frío) la vuelven merchandising: se quitan del sorteo. */
      const _conPesoColor = function (l) { const f = MOTOR_STATE.product === 'GORRA' || _letraGiganteActiva() ? l.filter(function (x) { return !/papel|suave|m[ií]nimo/i.test(x); }) : l; return f.length ? f : l; };
      const familiasColor = _conPesoColor(Object.keys(_COLOR_FAMILIES));
      const colorPref = _conPesoColor(secularPaletteFamilies.length
        ? secularPaletteFamilies
        : (_STYLE_COLOR_PREF[styleBase] || Object.keys(_COLOR_FAMILIES)));
      const preferredModes = (_AUD_PROFILES[v.audiencia] || {}).modoCol || [];
      const modePool = _COLOR_MODES.filter(function (m) { return preferredModes.indexOf(m) !== -1; });
      // RT-03: reintentar combinaciones hasta que fondo/dominante/acento/tinta
      // sean 4 HEX distintos (nombres que prometen colores ausentes); si no se
      // logra en 12 intentos, quedarse con la de menos colisiones. Solo la
      // familia elegida entra al dedup intra-set, no las probadas.
      let bestFam = null, bestPal = null, bestModo = null, bestEsq = null, bestScore = -1;
      /* Perfil de marca: si exige colores intensos, un esquema que no lo cumple
         puntúa 10 menos, así gana uno que sí lo cumple cuando existe. */
      const _brandPerfil = (typeof getBrandProfile === 'function') ? getBrandProfile(_activeBrandId()) : null;
      const _brandExige = !!(_brandPerfil && _brandPerfil.minSaturation);
      const _scoreMeta = _brandExige ? 14 : 4;
      for (let cg = 0; cg < (_brandExige ? 24 : 12) && bestScore < _scoreMeta; cg++) {
        const f2 = _pickFresh(colorPref, familiasColor, usedAxes.familiaColor);
        const pl2 = _pick(_COLOR_FAMILIES[f2] || ['#14141A']);
        const md2 = _pick(modePool.length ? modePool : _COLOR_MODES);
        const es2 = _hexScheme(pl2, md2);
        if (!es2) continue;
        const roles = [es2.bg, es2.dom, es2.acc, es2.ink].map(function (h) { return String(h || '').toUpperCase(); });
        const distinct = new Set(roles).size + ((_brandExige && brandAcceptsScheme(_activeBrandId(), es2)) ? 10 : 0);
        if (distinct > bestScore) { bestScore = distinct; bestFam = f2; bestPal = pl2; bestModo = md2; bestEsq = es2; }
      }
      usedAxes.familiaColor.push(bestFam);
      v.paleta = bestPal + ' — fondo ' + bestEsq.bg + ' · dominante ' + bestEsq.dom + ' · acento ' + bestEsq.acc + ' · tinta ' + bestEsq.ink + ' (modo: ' + bestModo + ')';
      v.familiaColor = bestFam;
      v._esquema = bestEsq;
    }

    /* FIX 3D Fase 3b: cálculo de ajuste extraído a _calculateFits.
       Mismos criterios y ponderaciones que el cálculo original.
       El contexto se guarda por ficha para recalcular tras el overlay. */
    var _fitCtx = {
      styleBase: styleBase,
      stylePoolFree: _stylePoolFree,
      allowedPool: allowedPool,
      densityPool: densityPool,
      productBias: productBias,
      audProfile: audProfile,
      contactIdentity: contactIdentity,
      workflowMode: MOTOR_STATE.workflowMode
    };
    _FIT_CTX_BY_KEY[k] = _fitCtx;
    var _fits = _calculateFits(v, _fitCtx);
    v.fitAudiencia = _fits.fitAudiencia;
    v.fitProducto = _fits.fitProducto;

    set[k] = v;
  });

  /* P1: arquitectura e integración coherentes con el layout final de cada ficha,
     para que el prompt declare una sola voz de distribución. */
  (function () {
    var keep = {}, fixes = [];
    ['A', 'B', 'C'].forEach(function (k) {
      var v = set[k];
      if (!v) return;
      if (_arquitecturaCompatible(v.distribucionTexto, v.layout)) keep[v.distribucionTexto] = true;
      else fixes.push(k);
    });
    var tomadas = Object.assign({}, keep);
    var recientes = _recentArchitectures();
    fixes.forEach(function (k) {
      var v = set[k];
      var elegible = _TEXT_COMPOSITION_BANK.filter(function (a) {
        return _arquitecturaCompatible(a, v.layout) && !tomadas[a];
      });
      if (elegible.length) {
        var pesos = elegible.map(function (a) { return recientes.has(a) ? 0.35 : 1; });
        var pick = _pickWeighted(elegible, pesos);
        tomadas[pick] = true;
        v.distribucionTexto = pick;
      } else {
        // Nunca conservar una arquitectura contradictoria si el banco se agota.
        var fallback = _fallbackTextArchitectureForLayout(v.layout);
        if (fallback) {
          v.distribucionTexto = fallback;
          tomadas[fallback] = true;
        }
      }
    });
    ['A', 'B', 'C'].forEach(function (k) {
      var v = set[k];
      if (v) v.integracionTexto = _integracionCompatible(v.layout, v.integracionTexto);
    });
  })();

  set.objectConflicts = objectConflicts;
  set.seriesAnchor = seriesAnchor;
  var semanticBase = contactIdentity && contactIdentity.semantic
    ? Object.assign({}, contactIdentity.semantic, {
        authorization: Object.assign({}, contactIdentity.semantic.authorization || {}, {
          namedObjects: ((contactIdentity.semantic.authorization || {}).namedObjects || []).slice()
        })
      })
    : {
        anchor: String(MOTOR_STATE.concept || '').trim(),
        type: 'abstract_or_verbal',
        namedObject: null,
        approvedRepresentation: 'abstract_geometry',
        physicalObjects: [],
        authorization: {
          text: [String(MOTOR_STATE.concept || '').trim(), String(MOTOR_STATE.message || '').trim()].filter(Boolean),
          namedObjects: [],
          decorativeElements: []
        }
      };
  var authorizedObjects = K.map(function (k) {
    var v = set[k];
    return v && v.jerarquiaVisual !== 'SOLO_TEXTO' ? String(v.objeto || '').trim() : '';
  }).filter(function (o) {
    return o && o.indexOf('SIN OBJETO') === -1 && o.indexOf('REDIBUJAR') === -1 && o.indexOf('PROPUESTA CONCEPTUAL') === -1;
  });
  semanticBase.authorization.namedObjects = (semanticBase.authorization.namedObjects || []).concat(authorizedObjects);
  set.semantic = semanticBase;

  /* FIX 3E: diversidad estructural. Se ejecuta ANTES de _applyDerivedPreservation
     para que los locks de FIX 3C se apliquen sobre la ficha ya diversificada.
     Se omite en rerollSingle (targetKey != null) porque reroll tiene su propia
     lógica de anti-repetición y diversificación. */
  set.diversityConflicts = [];
  var _diversityResult = { originalDerivados: {}, changes: [] };
  if (!(preservation && preservation.targetKey)) {
    _diversityResult = _diversifyAxes(set, usedAxes, null);
  }

  /* FIX 3D Fase 3b: overlay de preservación de derivados (solo en manual).
     Se aplica DESPUÉS de generar y ANTES de devolver, para que el scoring
     (evaluaSetOk) vea la ficha ya preservada. No introduce aleatoriedad. */
  if (preservation && preservation.prevSet && preservation.effectiveLocks) {
    set.conflicts = _applyDerivedPreservation(set, preservation.prevSet, preservation.effectiveLocks, preservation.targetKey);
  }


  /* FIX 3E: verificación post-FIX 3C. Clasifica propuestas como redistribuido
     o descartado-por-lock. Reconcilia derivados si FIX 3C restauró un valor. */
  if (set.diversityConflicts && _diversityResult && _diversityResult.originalDerivados) {
    set.diversityConflicts.forEach(function (c) {
      if (c.tipo === 'propuesto') {
        var _field = (c.eje === 'layout') ? 'layout' : 'jerarquiaVisual';
        var _finalVal = set[c.targetKey][_field];
        if (_finalVal === c.valorNuevo) {
          c.tipo = 'redistribuido';
        } else {
          c.tipo = 'descartado-por-lock';
          c.valorFinal = _finalVal;
          var _orig = _diversityResult.originalDerivados[c.targetKey];
          if (_orig) {
            if (c.eje === 'layout') {
              set[c.targetKey].distribucionTexto = _orig.distribucionTexto;
              set[c.targetKey].integracionTexto = _orig.integracionTexto;
            }
            if (c.eje === 'jerarquiaVisual') {
              set[c.targetKey].jerarquia = _orig.jerarquia;
            }
          }
        }
      }
    });
  }

  /* Último paso de mutación: después de diversidad, preservación y restauración
     de derivados. Así la reparación no puede ser deshecha por un paso posterior. */
  var _finalStructure = _reconcileCreativeStructure(set);
  set.creativeContractChanges = _finalStructure.changes;
  set.creativeContractUnresolved = _finalStructure.unresolved;
  /* P2: el contrato final público transporta también los diagnósticos cruzados.
     Ninguna fase posterior puede ignorar un conflicto: validación y compilación
     deben tomar esta misma salida como única evidencia. */
  set.creativeContractDiagnostics = _creativeCompatibilityDiagnostics(set);

  return _letraAcordeAlEstilo(set);
}

/* --- Scoring y selección --- */
function scoreSet(set) {
  // El objeto deja de ser eje de diversidad: el contactsheet debe conservarlo.
  const fields = ['estilo', 'layout', 'tipografia', 'formaSimbolo', 'tratamiento', 'integracionTexto', 'distribucionTexto', 'familiaColor'];
  const pairs = [[0, 1], [0, 2], [1, 2]];
  let diversity = 0;

  pairs.forEach(function (pair) {
    let matches = 0;
    fields.forEach(function (f) {
      if (set[K[pair[0]]][f] === set[K[pair[1]]][f]) matches++;
    });
    diversity += (fields.length - matches);
  });

  const maxDiv = pairs.length * fields.length;
  const dPct = Math.round(diversity / maxDiv * 100);

  const estilos = [...new Set(K.map(function (k) { return set[k].estilo; }))];
  const familias = [...new Set(K.map(function (k) { return set[k].familiaColor; }))];
  const symbols = K.map(function (k) { return String(set[k].objeto || '').trim(); });
  const symbolStable = symbols.length === 3 && !!symbols[0] && symbols.every(function (x) { return x === symbols[0]; });
  const symbolRequired = _isSymbolConstancyRequired();
  const treatmentKeys = K.map(function (k) { return _treatmentKey(set[k].tratamiento); });
  const requiredTreatments = ['HEAVY', 'SOFT', 'MODERN'];
  const treatmentsComplete = requiredTreatments.every(function (name) { return treatmentKeys.indexOf(name) !== -1; })
    && new Set(treatmentKeys).size === 3
    && K.every(function (k) { return _treatmentSpecComplete(set[k].tratamiento); });

  const fitAudMin = Math.min.apply(null, K.map(function (k) { return set[k].fitAudiencia || 0; }));
  const fitProdMin = Math.min.apply(null, K.map(function (k) { return set[k].fitProducto || 0; }));

  return {
    diversity: dPct,
    estilos: estilos,
    familias: familias,
    symbolStable: symbolStable,
    treatmentsComplete: treatmentsComplete,
    fitAudienciaMin: fitAudMin,
    fitProductoMin: fitProdMin,
    total: dPct * 2 + (estilos.length === 3 ? 30 : 0) + (symbolRequired ? (symbolStable ? 20 : -50) : 0) + (treatmentsComplete ? 20 : -40) + fitAudMin * 0.5 + fitProdMin * 0.5
  };
}

/* --- Variedad entre sets ---
   Antes se elegía siempre el set de máxima puntuación y la composición que más
   puntúa (p. ej. «Tarjeta interior» en la ficha 01C) salía 12 de 12 veces.
   Ahora se elige al azar entre los sets VÁLIDOS que están a menos de
   MARGEN_VARIEDAD puntos del mejor, dando más peso a los que traen
   composiciones que no salieron en los últimos sets. Todos cumplen los mismos
   controles (audiencia, producto, tratamientos, diversidad). */
var MARGEN_VARIEDAD = 18;
function _elegirSetConVariedad(pool, bestTotal) {
  const cerca = (pool || []).filter(function (e) { return e.total >= bestTotal - MARGEN_VARIEDAD; });
  if (cerca.length <= 1) return cerca[0] || null;
  let recientes = new Set();
  try {
    const rkFn = typeof memKey === 'function' ? memKey : _memKey;
    const rk = rkFn(['layoutRecentSets', MOTOR_STATE.market, MOTOR_STATE.region || 'global', MOTOR_STATE.product]);
    const stored = (typeof getJSON === 'function' ? getJSON(rk, []) : _memGetJSON(rk, [])) || [];
    recientes = new Set([].concat.apply([], stored.slice(-3)));
  } catch (e) { /* sin memoria: todos pesan igual */ }
  const pesos = cerca.map(function (e) {
    const frescos = K.filter(function (k) { return e.cand[k] && !recientes.has(e.cand[k].layout); }).length;
    return 1 + frescos;
  });
  return _pickWeighted(cerca, pesos);
}

/* --- Loop de generación --- */
/* Registra los layouts del set aceptado para rotar el catálogo entre
   generaciones (misma cadencia que recentSets de estilos: 1 vez por set). */
function _recordLayoutSet(set) {
  try {
    if (!set) return;
    const layKeyFn = typeof memKey === 'function' ? memKey : _memKey;
    const layKey = layKeyFn(['layoutRecentSets', MOTOR_STATE.market, MOTOR_STATE.region || 'global', MOTOR_STATE.product]);
    const layRecent = (typeof getJSON === 'function' ? getJSON(layKey, []) : _memGetJSON(layKey, [])) || [];
    const layUsed = K.map(function (k) { return set[k] && set[k].layout; }).filter(Boolean);
    if (!layUsed.length) return;
    if (typeof setJSON === 'function') setJSON(layKey, layRecent.concat([layUsed]).slice(-3));
    else _memSetJSON(layKey, layRecent.concat([layUsed]).slice(-3));
    const tipKey = layKeyFn(['typeRecentSets', MOTOR_STATE.market, MOTOR_STATE.region || 'global', MOTOR_STATE.product]);
    const tipRecent = (typeof getJSON === 'function' ? getJSON(tipKey, []) : _memGetJSON(tipKey, [])) || [];
    const tipUsed = K.map(function (k) { return set[k] && set[k].tipografia; }).filter(Boolean);
    if (tipUsed.length) {
      if (typeof setJSON === 'function') setJSON(tipKey, tipRecent.concat([tipUsed]).slice(-3));
      else _memSetJSON(tipKey, tipRecent.concat([tipUsed]).slice(-3));
    }
  } catch (e) {}
}
/* Registra las arquitecturas textuales del set aceptado, misma cadencia que
   _recordLayoutSet (1 vez por set) para rotar el catálogo entre generaciones. */
function _recordArchitectureSet(set) {
  try {
    if (!set) return;
    const keyFn = typeof memKey === 'function' ? memKey : _memKey;
    const key = keyFn(['archRecentSets', MOTOR_STATE.market, MOTOR_STATE.region || 'global', MOTOR_STATE.product]);
    const stored = (typeof getJSON === 'function' ? getJSON(key, []) : _memGetJSON(key, [])) || [];
    const used = K.map(function (k) { return set[k] && set[k].distribucionTexto; }).filter(Boolean);
    if (!used.length) return;
    if (typeof setJSON === 'function') setJSON(key, stored.concat([used]).slice(-3));
    else _memSetJSON(key, stored.concat([used]).slice(-3));
  } catch (e) {}
}
/* Umbrales de pertinencia con diente: un set por debajo no se copia.
   Misma fuente para el gate de generateSet, los pills y el bloqueo. */
var UMBRAL_AUDIENCIA_MIN = 50;
var UMBRAL_PRODUCTO_MIN = 40;
function _mensajeUmbral(m) {
  if (!m) return '';
  var fallos = [];
  if (m.fitAudienciaMin < UMBRAL_AUDIENCIA_MIN) fallos.push('audiencia mín ' + m.fitAudienciaMin + '/100 (umbral ' + UMBRAL_AUDIENCIA_MIN + ')');
  if (m.fitProductoMin < UMBRAL_PRODUCTO_MIN) fallos.push('producto mín ' + m.fitProductoMin + '/100 (umbral ' + UMBRAL_PRODUCTO_MIN + ')');
  return fallos.length ? 'Por debajo del umbral: ' + fallos.join(' · ') + '. Regenera o ajusta audiencia/producto.' : '';
}
/* Evalúa un set con TODOS los controles (misma fuente para generateSet y
   para recalcular tras el dado). Devuelve { score, passed }. */
function evaluaSetOk(set) {
  const m = scoreSet(set);
  // DEBT-002: jerarquía, densidad y espacio negativo también entran al gate.
  // Los locks manuales pueden repetir un eje (decisión del usuario); el gate
  // solo rechaza repetición entre tarjetas que el motor asignó en Auto.
  const modeLocks = _resolveLocks() || {};
  const creativeContract = _validateCreativeContract(set, modeLocks);
  const jerLocks = modeLocks.jerarquia || {};
  const jerAutoDistintas = K.every(function (ki, i) {
    if (!set[ki]) return false;
    return K.slice(i + 1).every(function (kj) {
      if (!set[kj]) return false;
      const aAuto = !jerLocks[ki] || jerLocks[ki] === 'Auto';
      const bAuto = !jerLocks[kj] || jerLocks[kj] === 'Auto';
      if (!aAuto || !bAuto) return true;
      return set[ki].jerarquiaVisual !== set[kj].jerarquiaVisual;
    });
  });
  const densAutoDistinta = new Set(K.map(function (k) { return set[k].densidad; })).size === 3;
  const negAutoDistinta = new Set(K.map(function (k) { return set[k].negativeSpace; })).size === 3;
  const ejesOk = new Set(K.map(function (k) { return set[k].layout; })).size === 3
    && new Set(K.map(function (k) { return set[k].distribucionTexto; })).size === 3
    && new Set(K.map(function (k) { return set[k].tipografia; })).size === 3
    && new Set(K.map(function (k) { return set[k].formaSimbolo; })).size === 3
    && new Set(K.map(function (k) { return set[k].integracionTexto; })).size === 3
    && new Set(K.map(function (k) { return set[k].tratamiento; })).size === 3
    && new Set(K.map(function (k) { return set[k].tecnica; })).size === 3
    && (set.A.familiaColor === '(paleta de la imagen)' || new Set(K.map(function (k) { return set[k].familiaColor; })).size === 3)
    && jerAutoDistintas && densAutoDistinta && negAutoDistinta;
  const pertinenciaOk = m.fitAudienciaMin >= UMBRAL_AUDIENCIA_MIN && m.fitProductoMin >= UMBRAL_PRODUCTO_MIN;
  const estilosOk = MOTOR_STATE.groupMode === 'mismo'
    ? m.estilos.length === 1
    : m.estilos.length === 3;
  const contactRulesOk = !_isLockedContactSet() || (m.symbolStable && m.treatmentsComplete);
  const ok = m.diversity >= 55 && estilosOk && contactRulesOk && ejesOk && pertinenciaOk
    && creativeContract.ok && _patternConflictsOf(set) === 0;
  const detalle = [];
  if (!(m.diversity >= 55)) detalle.push('diferencia ' + m.diversity + '/100 (mín 55)');
  [['layout', 'layout'], ['distribucionTexto', 'arquitectura textual'], ['tipografia', 'tipografía'], ['formaSimbolo', 'forma del símbolo'], ['integracionTexto', 'integración'], ['tratamiento', 'tratamiento'], ['tecnica', 'técnica']].forEach(function (e) {
    if (new Set(K.map(function (k) { return set[k][e[0]]; })).size !== 3) detalle.push(e[1] + ' repetida');
  });
  if (!jerAutoDistintas) detalle.push('jerarquía repetida entre tarjetas Auto');
  if (!densAutoDistinta) detalle.push('densidad repetida');
  if (!negAutoDistinta) detalle.push('espacio negativo repetido');
  if (!(set.A.familiaColor === '(paleta de la imagen)' || new Set(K.map(function (k) { return set[k].familiaColor; })).size === 3)) detalle.push('fondo repetido');
  if (MOTOR_STATE.groupMode === 'mismo' ? m.estilos.length !== 1 : m.estilos.length !== 3) detalle.push('estilos no cumplen el modo');
  if (_isLockedContactSet() && !(m.symbolStable && m.treatmentsComplete)) detalle.push('identidad de contacto inestable');
  const umbralMsg = _mensajeUmbral(m);
  if (umbralMsg) detalle.push(umbralMsg);
  if (!creativeContract.ok) detalle.push.apply(detalle, creativeContract.errors);
  if (_patternConflictsOf(set) !== 0) detalle.push('patrones recientes repetidos');
  return { score: m, passed: ok, detalle: detalle, creativeContract: creativeContract };
}
/* Ejes en los que una carta candidata repite con las conservadas.
   El dado la usa como exclusión dura (no como puntos): lo que aquí salga
   no entra, aunque puntúe bien en lo demás. */
function _ejesRepetidosConConservadas(v, keptList) {
  const axes = [
    ['estilo', function (x) { return x.estilo; }],
    ['layout', function (x) { return x.layout; }],
    ['tipografia', function (x) { return x.tipografia; }],
    ['formaSimbolo', function (x) { return x.formaSimbolo; }],
    ['integracionTexto', function (x) { return x.integracionTexto; }],
    ['distribucionTexto', function (x) { return x.distribucionTexto; }],
    ['familiaColor', function (x) { return x.familiaColor; }],
    ['tecnica', function (x) { return x.tecnica; }],
    ['jerarquiaVisual', function (x) { return x.jerarquiaVisual; }],
    ['tratamiento', function (x) { return x.tratamiento; }],
    ['densidad', function (x) { return x.densidad; }],
    ['negativeSpace', function (x) { return x.negativeSpace; }]
  ];
  return axes.filter(function (ax) {
    if (ax[0] === 'familiaColor' && v.familiaColor === '(paleta de la imagen)') return false;
    const nv = ax[1](v), atajo = ax[0] === 'jerarquiaVisual' ? _presetActivo() : null;
    if (atajo && atajo.jerarquia === nv) return false;   /* el atajo la fija a propósito en las tres */
    if (nv == null && keptList.every(function (w) { return ax[1](w) == null; })) return false;
    return keptList.some(function (w) { return ax[1](w) === nv; });
  }).map(function (ax) { return ax[0]; });
}
let LAST_RESULT = null;
function memLocksMarket() {
  try { return MOTOR_STATE.market + '|' + MOTOR_STATE.region; } catch (e) { return MOTOR_STATE.market; }
}
function memPatternMarket() {
  var d = 'auto';
  try { d = dominioEfectivo() || MOTOR_STATE.subniche || 'auto'; } catch (e) {}
  return MOTOR_STATE.market + '|' + MOTOR_STATE.region + '|' + d;
}
/* Conflicto de memoria visual: ¿alguna variante repite un patrón ya usado en
   este mercado/producto? Antes solo se avisaba DESPUÉS de elegir (el anti-
   repetición no servía de nada). Ahora es condición de aceptación y solo se
   evalúa cuando el resto de controles ya pasó. */
function _patternConflictsOf(cand) {
  // Durante rerollSingle, omitir la verificación de patrones recientes:
  // el reroll es una acción del usuario para obtener una ficha distinta,
  // no una nueva generación de set completo.
  if (_ACTIVE_GEN_LOCKS) return 0;
  // El tratamiento es contrato fijo de la serie (01A HEAVY → 01B SOFT →
  // 01C MODERN): se repite en todos los sets, no distingue una repetición real
  // y agota la tolerancia del recuento. Solo entra a la firma cuando esta serie
  // NO lo tiene fijo y por tanto el eje sí decide algo.
  const fixedOrder = ['HEAVY', 'SOFT', 'MODERN'];
  const tratFijo = K.every(function (k, i) {
    return _treatmentKey(cand[k].tratamiento) === fixedOrder[i];
  });
  let bad = 0;
  K.forEach(function (k) {
    const pattern = {
      estilo: _getStyleBase(cand[k].estilo),
      formaSimbolo: cand[k].formaSimbolo,
      tratamiento: tratFijo ? '' : String(cand[k].tratamiento).split(':')[0].trim(),
      layout: String(cand[k].layout).split(':')[0].trim(),
      familiaColor: cand[k].familiaColor
    };
    const c = _findPatternConflicts(pattern, memPatternMarket(), MOTOR_STATE.product);
    if (!c || !c.ok) bad++;
  });
  return bad;
}

/* --- Auditoría de cambios de color (rastro IA) ---
   Tras un análisis con visión, la asignación de paleta/familia de color que
   realiza el motor al generar (o el reroll de una ficha) ES un cambio hecho por
   la IA. Se registra comparando el color anterior con el nuevo y se expone en
   la interfaz: QUÉ cambió (eje + valores) y EN DÓNDE (ficha). */
var colorAuditLog = [];
function getColorAudit() { return colorAuditLog.slice(); }
function clearColorAudit() { colorAuditLog = []; renderColorAudit(); }
function auditFichaColors(beforeFicha, afterFicha, ficha) {
  const out = [];
  if (!beforeFicha || !afterFicha) return out;
  const antesFam = String(beforeFicha.familiaColor || '');
  const despuesFam = String(afterFicha.familiaColor || '');
  if (despuesFam !== antesFam) {
    out.push({ ficha: ficha, eje: 'familiaColor', antes: antesFam || '(sin asignar)', despues: despuesFam || '(sin asignar)' });
  }
  const antesPal = String(beforeFicha.paleta || '');
  const despuesPal = String(afterFicha.paleta || '');
  if (despuesPal !== antesPal) {
    out.push({ ficha: ficha, eje: 'paleta', antes: antesPal || '(sin asignar)', despues: despuesPal || '(sin asignar)' });
  }
  return out;
}
function auditSetColors(beforeSet, afterSet) {
  var out = [];
  if (!beforeSet || !afterSet) return out;
  K.forEach(function (k, i) { out = out.concat(auditFichaColors(beforeSet[k], afterSet[k], N[i])); });
  return out;
}
function recordColorAudit(changes) {
  if (!Array.isArray(changes) || !changes.length) return;
  colorAuditLog = colorAuditLog.concat(changes).slice(-8);
  renderColorAudit();
}
function formatColorAuditEntry(e) {
  if (!e) return '';
  const eje = (e.eje === 'familiaColor') ? 'familia de color' : 'paleta';
  const short = function (v) { const s = String(v || ''); return s.length > 64 ? s.slice(0, 64) + '...' : s; };
  const antes = short(e.antes);
  const despues = short(e.despues);
  return e.ficha + ' · ' + eje + ': ' + (e.antes || '—') + ' → ' + (e.despues || '—');
}
function renderColorAudit() {
  const el = (typeof document !== 'undefined') ? document.getElementById('colorAudit') : null;
  if (!el) return;
  const entries = colorAuditLog.slice(-5);
  if (!entries.length) {
    try { el.style.display = 'none'; el.textContent = ''; } catch (e2) { /* sin estilo */ }
    return;
  }
  try { el.style.display = 'block'; } catch (e2) { /* sin estilo */ }
  // Lista por ficha (regla UX POD): cada cambio en su propio ítem legible,
  // no un párrafo corrido concatenado.
  let html = '<div class="ca-list">';
  entries.forEach(function (e) {
    html += '<div class="ca-item">';
    html += '<span class="ca-ficha">' + escHtml(e.ficha) + '</span>';
    html += '<span class="ca-eje">' + ((e.eje === 'familiaColor') ? 'familia de color' : 'paleta') + ':</span> ';
    html += escHtml(e.antes || '—') + ' → ' + escHtml(e.despues || '—');
    html += '</div>';
  });
  html += '</div>';
  el.innerHTML = html;
}

function _motorResultContext() {
  return {
    market: String(MOTOR_STATE.market || ''),
    region: String(MOTOR_STATE.region || ''),
    product: String(MOTOR_STATE.product || ''),
    brand: _activeBrandId()
  };
}

function _lastResultMatchesContext(result) {
  if (!result || !result.context) return true; // compatibilidad con resultados creados por integraciones antiguas
  var current = _motorResultContext();
  return result.context.market === current.market
    && result.context.region === current.region
    && result.context.product === current.product
    && result.context.brand === current.brand;
}

function _showStaleResultContext() {
  var statusEl = document.getElementById('status');
  if (statusEl) statusEl.textContent = 'El mercado, la región, el producto o la marca cambió. Genera un conjunto nuevo antes de validar o regenerar una ficha.';
}

function _similarityRecordForCard(card) {
  card = card || {};
  const objectValue = card.objeto;
  const symbol = objectValue && typeof objectValue === 'object'
    ? (objectValue.motivo || objectValue.idea || objectValue.texto || objectValue.nombre || '')
    : objectValue;
  return {
    concept: MOTOR_STATE.concept,
    message: MOTOR_STATE.message,
    symbol: String(symbol || ''),
    silhouette: String(card.formaSimbolo || ''),
    layout: String(card.layout || ''),
    composition: [card.layout, card.jerarquiaVisual, card.integracionTexto, card.distribucionTexto].filter(Boolean).join(' | '),
    palette: [card.familiaColor, card.paleta].filter(Boolean).join(' | '),
    style: String(card.estilo || '').split(' × ')[0].trim(),
    treatment: String(card.tratamiento || '').split(':')[0].trim(),
    typography: String(card.tipografia || '')
  };
}

function _findCreativeSimilarityConflicts(card) {
  const api = typeof PODCreativeCatalogs !== 'undefined' && PODCreativeCatalogs.diversity
    ? PODCreativeCatalogs.diversity
    : null;
  if (!api || typeof api.compareCreativeMetadataSimilarity !== 'function' || typeof loadPatternMemory !== 'function') {
    return { available: false, basis: 'metadata_only', compared: 0, alerts: [] };
  }
  const current = _similarityRecordForCard(card);
  const history = loadPatternMemory(memPatternMarket(), MOTOR_STATE.product);
  const currentGeneration = String(MOTOR_STATE._generationId || '');
  const currentSeries = String(MOTOR_STATE.serie || '').trim();
  const alerts = [];
  let compared = 0;
  (Array.isArray(history) ? history : []).forEach(function (entry) {
    const meta = entry && entry.meta || {};
    if (currentGeneration && meta.generationId && String(meta.generationId) === currentGeneration) return;
    if (currentSeries && meta.serie && String(meta.serie) === currentSeries) return;
    const old = meta.similarityRecord || (entry && entry.pattern ? {
      style: entry.pattern.estilo,
      silhouette: entry.pattern.formaSimbolo,
      treatment: entry.pattern.tratamiento,
      layout: entry.pattern.layout,
      composition: entry.pattern.layout,
      palette: entry.pattern.familiaColor,
      legacyLayoutOnly: true
    } : null);
    if (!old) return;
    const result = api.compareCreativeMetadataSimilarity(current, old);
    compared++;
    if (result.alert) alerts.push({
      createdAt: entry.t || '',
      similarity: result,
      series: meta.serie || '',
      subniche: meta.subniche || ''
    });
  });
  alerts.sort(function (a, b) { return b.similarity.overall - a.similarity.overall; });
  return { available: true, basis: 'metadata_only', compared: compared, alerts: alerts };
}

function generateSet() {
  const ls = typeof window !== 'undefined' ? window.POD_LS : null;
  return ls && ls.lote ? ls.lote(_generateSetInterno) : _generateSetInterno();
}

function _generateSetInterno() {
  readStateFromDOM();
  if (!_requireResolvedMarketEngine('generar diseños')) return null;
  MOTOR_STATE._generationCounter = (Number(MOTOR_STATE._generationCounter) || 0) + 1;
  MOTOR_STATE._generationId = [Date.now(), MOTOR_STATE._generationCounter].join('-');
  MOTOR_STATE.explorationBrief = MOTOR_STATE.workflowMode === 'explore' ? _resolveExplorationBrief() : null;
  const audsPerKey = resolveAudiences();
  const fixedIdentity = _isLockedContactSet() ? _resolveContactIdentity(getObjectPool()) : null;
  if (_isLockedContactSet() && (!fixedIdentity || !fixedIdentity.ok)) {
    const statusEl = document.getElementById('status');
    if (statusEl) statusEl.textContent = (fixedIdentity && fixedIdentity.reason)
      || 'No se pudo resolver el símbolo principal. Especifica el objeto dominante.';
    console.warn('[Motor] Generación detenida: identidad semántica no resuelta.');
    return null;
  }

  let best = null, bestScore = null, bestTotal = -1e9;          // mejor de todos (fallback)
  let bestLimpio = null, bestLimpioScore = null, bestLimpioTotal = -1e9; // mejor sin contradicciones (respaldo que sí produce prompt)
  let bestOk = null, bestOkScore = null, bestOkTotal = -1e9;    // mejor que pasa TODOS los controles
  let okPool = [];                                               // sets válidos cercanos al mejor (variedad)

  // El nonce estable hace determinista el pick de estilos: sin variarlo, cada
  // pulsación de «Crear los 3 diseños» reproduciría la misma dirección de estilo
  // y chocaría contra la memoria de patrones que grabó la generación anterior
  // (gate imposible tras el primer set). Cada intento usa un nonce distinto; al
  // terminar, el base avanza 1 como hace rerollSingle para que dos generaciones
  // consecutivas no repitan tampoco los ejes deterministas (texto, tipografía).
  const rerollNonceBase = Number(MOTOR_STATE._rerollNonce) || 0;

  /* FIX 3D Fase 3a: locks de generación.
     En modo manual con ficha anterior, convertimos PRESERVE en el valor real
     para que la generación use los valores preservados como locks.
     Condiciones:
     - por ficha A/B/C (cada ficha tiene su propio valor);
     - PRESERVE sin valor válido → fallback a Auto + advertencia;
     - locks explícitos (FIXED) conservan prioridad;
     - solo actúa en manual (auto/assisted no preservan);
     - LAST_RESULT no se modifica aquí (se valida antes de guardar). */
  var _prevSetForGen = null;
  var _preservation = null;
  if (_normalizeDecisionMode(MOTOR_STATE.decisionMode) === 'manual' && LAST_RESULT && LAST_RESULT.set && _lastResultMatchesContext(LAST_RESULT)) {
    _prevSetForGen = LAST_RESULT.set;
    _ACTIVE_GEN_LOCKS = _generationLocks(_effectiveLocks(_prevSetForGen), _prevSetForGen);
    /* FIX 3D Fase 3b: preservación de derivados sobre la ficha anterior. */
_preservation = {
      prevSet: _prevSetForGen,
      effectiveLocks: _effectiveLocks(_prevSetForGen),
      targetKey: null
    };
  }

  try {
  for (let i = 0; i < 3000; i++) {
    MOTOR_STATE._rerollNonce = rerollNonceBase + i;
    const cand = buildCandidate(audsPerKey, fixedIdentity, _preservation);
    const ev = evaluaSetOk(cand);
    const m = ev.score;
    const ok = ev.passed;

    // Rankings SEPARADOS: antes un candidato rechazado subía bestTotal y
    // bloqueaba a los válidos (passed quedaba false aunque hubiera válidos).
    if (m.total > bestTotal) { bestTotal = m.total; best = cand; bestScore = m; }
    if (ev.creativeContract.ok && m.total > bestLimpioTotal) { bestLimpioTotal = m.total; bestLimpio = cand; bestLimpioScore = m; }
    if (ok && m.total > bestOkTotal) { bestOkTotal = m.total; bestOk = cand; bestOkScore = m; }
    /* Variedad: se guardan los sets válidos que quedan a menos de MARGEN_VARIEDAD
       puntos del mejor, para no repetir siempre la composición que más puntúa. */
    if (ok) {
      okPool.push({ cand: cand, score: m, total: m.total });
      if (okPool.length > 400) okPool = okPool.filter(function (e) { return e.total >= bestOkTotal - MARGEN_VARIEDAD; });
    }
  }
  } finally {
    _ACTIVE_GEN_LOCKS = null;  // nunca dejar locks de generación activos
  }
  // El base avanza 1 tras la selección: la próxima generación empieza en un nonce
  // nuevo y no repite la misma secuencia de direcciones.
  MOTOR_STATE._rerollNonce = rerollNonceBase + 1;

  let passed = !!bestOk;
  if (bestOk) {
    const elegido = _elegirSetConVariedad(okPool, bestOkTotal);
    if (elegido) { bestOk = elegido.cand; bestOkScore = elegido.score; }
    best = bestOk; bestScore = bestOkScore;
  } else if (bestLimpio) {
    // Sin candidato perfecto: el respaldo no puede contradecirse, o formatPrompt lo deja en blanco.
    best = bestLimpio; bestScore = bestLimpioScore;
  }

  if (!best) {
    const statusEl = document.getElementById('status');
    if (statusEl) statusEl.innerHTML = '<span class="bad">No se logró ningún candidato válido. Reintenta.</span>';
    return null;
  }

  _vestirCalle(best);
  // Anti-repetición por patrón visual
  _recordLayoutSet(best);
  _recordHierarchySet(best);
  _recordArchitectureSet(best);
  K.forEach(function (k) {
    const pattern = {
      estilo: _getStyleBase(best[k].estilo),
      formaSimbolo: best[k].formaSimbolo,
      tratamiento: String(best[k].tratamiento).split(':')[0].trim(),
      layout: String(best[k].layout).split(':')[0].trim(),
      familiaColor: best[k].familiaColor
    };
    const conflict = _findPatternConflicts(pattern, memPatternMarket(), MOTOR_STATE.product);
    if (!conflict.ok) {
      // Si hay conflicto, intentar regenerar esa ficha (simplificado: aceptar con advertencia)
      console.warn('[Motor] Conflicto de patrón en ' + N[K.indexOf(k)] + ': ' + conflict.maxMatches + ' ejes coincidentes');
    }
    const similarityAudit = _findCreativeSimilarityConflicts(best[k]);
    best[k]._similarityAudit = similarityAudit;
    _recordPattern(best[k], memPatternMarket(), MOTOR_STATE.product, {
      serie: MOTOR_STATE.serie,
      subniche: MOTOR_STATE.subniche,
      generationId: MOTOR_STATE._generationId,
      similarityRecord: _similarityRecordForCard(best[k])
    });
  });

  const similarityAlerts = K.reduce(function (all, key) {
    const audit = best[key] && best[key]._similarityAudit;
    if (audit && audit.alerts) audit.alerts.forEach(function (item) { all.push({ card: key, similarity: item.similarity, createdAt: item.createdAt }); });
    return all;
  }, []);
  const similarityCompared = K.reduce(function (sum, key) {
    const audit = best[key] && best[key]._similarityAudit;
    return sum + (audit && audit.compared || 0);
  }, 0);

  // Guardar objetos usados
  const historyKey = _makeHistoryKey({
    market: MOTOR_STATE.market + '|' + MOTOR_STATE.region + '|' + (dominioEfectivo() || 'auto'),
    subniche: MOTOR_STATE.subniche,
    product: MOTOR_STATE.product,
    mode: MOTOR_STATE.workflowMode,
    serie: MOTOR_STATE.serie,
    concept: MOTOR_STATE.concept
  });
  const usedObjs = K.filter(function (k) { return best[k].jerarquiaVisual !== 'SOLO_TEXTO'; }).map(function (k) { return best[k].objeto; });
  _addUsedObjects(historyKey, usedObjs);
  _addUsedObjects(_makeUsedKey(MOTOR_STATE.market + '|' + MOTOR_STATE.region + '|' + (dominioEfectivo() || 'auto'), MOTOR_STATE.product), usedObjs);

  const prevColorAuditSet = (LAST_RESULT && LAST_RESULT.set && _lastResultMatchesContext(LAST_RESULT)) ? LAST_RESULT.set : null;
  LAST_RESULT = {
    set: best,
    score: bestScore,
    passed: passed,
    creativeContractErrors: _validateCreativeContract(best, _resolveLocks() || {}).errors,
    explorationBrief: MOTOR_STATE.explorationBrief,
    objectConflicts: (best && best.objectConflicts) || [],
    similarityAudit: { basis: 'metadata_only', available: true, compared: similarityCompared, alerts: similarityAlerts },
    context: _motorResultContext()
  };
  try { window.LAST_RESULT = LAST_RESULT; } catch (e) {}
  try { window.V = best; } catch (e) {} // Puente para el revisor IA (ia-revisor.js lee window.V con fichas A/B/C).
  try {
    const colorChanges = auditSetColors(prevColorAuditSet, best);
    if (colorChanges.length) recordColorAudit(colorChanges);
  } catch (e) { /* auditoría no bloquea la generación */ }
  return LAST_RESULT;
}

/* --- Patrón repetido por producto (solo mochila/bolso/funda con template) --- */
function _activeTemplateSafe() {
  try {
    if (typeof getActiveTemplate === 'function') return getActiveTemplate(MOTOR_STATE.product);
  } catch (e) {}
  return null;
}

function _patronScale() {
  const map = {
    'MOCHILA': 'motivo pequeño-mediano (panel y bolsillo)',
    'TOTE BAG': 'motivo mediano (cara frontal amplia)',
    'FUNDA MÓVIL': 'motivo pequeño (trasera reducida)'
  };
  return map[MOTOR_STATE.product] || 'motivo mediano';
}

function _patronAplicacion(tpl, placementFallback) {
  if (tpl) {
    const usar = (tpl.zonas || []).filter(function (z) { return z.uso === 'usar' || z.uso === 'opcional'; }).map(function (z) { return z.label; }).join(', ');
    const excluir = (tpl.zonas || []).filter(function (z) { return z.uso === 'excluir'; }).map(function (z) { return z.label; }).join(', ');
    let s = 'repetir en ' + (usar || 'zonas de uso');
    if (excluir) s += '; excluir ' + excluir;
    s += ' (template ' + tpl.nombre + ')';
    return s;
  }
  return 'repetir en ' + (placementFallback || MOTOR_STATE.product) + ' (sin template; sube la plantilla en el editor para mochila/bolso/funda)';
}

/* --- Autorización de figuras humanas por concepto ---
   Un verbo de gesto (reír, llorar, cantar) no nombra personas, pero exige un
   rostro; un concepto abstracto no autoriza ninguna figura. La línea FIGURAS
   HUMANAS de cada ficha cierra el hueco que dejaba CONTROL DE ELEMENTOS. */
var FIGURE_GESTURE_WORDS = ['rie', 'riendo', 'reir', 'reirse', 'carcajada', 'carcajadas', 'sonrie', 'sonriendo', 'sonreir', 'sonrisa', 'llora', 'llorando', 'llorar', 'llanto', 'canta', 'cantando', 'cantar', 'grita', 'gritando', 'gritar', 'bosteza', 'bostezando', 'guina', 'guino', 'laugh', 'laughing', 'laughter', 'smile', 'smiling', 'cry', 'crying', 'sing', 'singing', 'shout', 'shouting', 'yawn', 'yawning', 'wink'];
var FIGURE_PEOPLE_WORDS = ['hombre', 'mujer', 'mujeres', 'nino', 'nina', 'persona', 'personas', 'cara', 'rostro', 'rostros', 'retrato', 'madre', 'padre', 'hijo', 'hija', 'familia', 'gente', 'multitud', 'mano', 'manos', 'dedo', 'dedos', 'brazo', 'brazos', 'cuerpo', 'man', 'woman', 'men', 'women', 'child', 'children', 'person', 'people', 'face', 'faces', 'portrait', 'mother', 'father', 'hand', 'hands', 'finger', 'fingers', 'arm', 'arms', 'body', 'crowd'];
function _figureDirective(conceptText) {
  var norm = ' ' + _normalizeTxt(String(conceptText || '')) + ' ';
  var hasAny = function (words) {
    for (var i = 0; i < words.length; i++) {
      if (norm.indexOf(' ' + words[i] + ' ') !== -1) return true;
    }
    return false;
  };
  var QUALITY = 'CALIDAD ANATÓMICA OBLIGATORIA: 5 dedos por mano, dos ojos simétricos y alineados, sin miembros extra ni fusionados, sin caras deformadas, dientes y orejas correctos; lo que no puedas dibujar bien, simplifícalo a silueta o elimínalo.';
  if (hasAny(FIGURE_PEOPLE_WORDS)) {
    return 'FIGURAS HUMANAS: el concepto nombra personas o partes del cuerpo: dibuja SOLO lo nombrado, sin añadir otras personas ni multitudes. ' + QUALITY;
  }
  if (hasAny(FIGURE_GESTURE_WORDS)) {
    return 'FIGURAS HUMANAS: el concepto implica un gesto (risa, llanto o canto). Si nombra quién lo hace (animal, personaje, esqueleto u objeto), dibuja a ese protagonista completo, con su cuerpo y haciendo el gesto, sin añadir otros. Si no nombra a nadie: autorizado SOLO el rostro en gesto; prohibidos manos, brazos, cuerpo y cualquier otra persona. ' + QUALITY;
  }
  if (typeof MOTOR_STATE !== 'undefined' && _conceptoSoloCita(MOTOR_STATE.concept)) {
    return 'FIGURAS HUMANAS: solo las que el pasaje citado nombre, sin añadir otras; si no nombra ninguna, prohibidos rostros, manos, personas y siluetas humanas. Solo si dibujas alguna: ' + QUALITY;
  }
  return 'FIGURAS HUMANAS: no autoriza figuras que el concepto no nombre. Dibuja solo las que nombre expresamente (persona, personaje, oficio o esqueleto); si no nombra ninguna, prohibidos rostros, manos, personas y siluetas humanas. Solo si dibujas alguna: ' + QUALITY;
}

/* --- Copy compartido para modo explore sin mensaje ---
   El modelo de imagen no puede coordinar una frase inventada entre A/B/C
   en una sola generación; por eso el motor elige UNA frase literal aquí
   y las tres fichas la citan literal. Orden: mensaje del usuario, concepto
   literal tal cual lo escribió, banco neutro solo como último recurso
   (concepto y brief vacíos). El banco nunca decide sobre un concepto real:
   una frase genérica ('NACIDO PARA RODAR') sobre un concepto concreto
   ('niño en brazos del Maestro') rompe la identidad semántica. */
const SHARED_EXPLORE_COPY = {
  en: [
    'SMALL MOMENTS, BIG MEANING',
    'HOLD ON TO WONDER',
    'BUILT FOR THE WILD',
    'LESS NOISE, MORE SOUL',
    'MADE TO WANDER',
    'KEEP IT SIMPLE, KEEP IT REAL',
    'FIND YOUR TRAIL',
    'BORN TO ROAM'
  ],
  es: [
    'MOMENTOS PEQUEÑOS, GRANDES HISTORIAS',
    'HECHO PARA DURAR',
    'MENOS RUIDO, MÁS ALMA',
    'NACIDO PARA RODAR',
    'CONSERVA LO ESENCIAL',
    'VIVE LIGERO, SUEÑA GRANDE',
    'TU CAMINO, TUS REGLAS',
    'LO SIMPLE PERDURA'
  ]
};
function _pickSharedExploreCopy(seedText, market) {
  const bank = /_en$/.test(String(market || '')) ? SHARED_EXPLORE_COPY.en : SHARED_EXPLORE_COPY.es;
  if (!bank || !bank.length) return '';
  const idx = _stableHash(String(seedText || '') + '|' + String(market || '')) % bank.length;
  return bank[idx];
}
/* Resuelve el copy compartido sin inventar: mensaje > concepto literal >
   banco (solo si no hay ni concepto ni brief). Determinista. El concepto se
   usa como copy CANÓNICO solo cuando es una frase corta (cita, refrán, eslogan
   breve); una descripción amplia de concepto NO se copia completa como copy,
   porque eso hacía que CONCEPTO y MENSAJE fueran la misma cosa. */
const _COPY_CANONICAL_MAX_CHARS = 90;
function _canonicalExploreCopy(conceptText) {
  const text = String(conceptText || '').trim().replace(/\s+/g, ' ');
  if (!text || text === '—') return '';
  /* Una referencia bíblica (p. ej. «Salmo 91», «Juan 4:24») es una cita, no una frase: la IA propone la frase y la referencia puede ir como apoyo. */
  if (typeof _conceptoSoloCita === 'function' && _conceptoSoloCita(text)) return '';
  if (/^(\d\s*)?[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+\.?\s+\d{1,3}(\s*[:.]\s*\d{1,3}(\s*[-–]\s*\d{1,3})?)?$/.test(text)) return '';
  const words = text.split(' ').filter(Boolean);
  const isPhraseLike = text.length <= _COPY_CANONICAL_MAX_CHARS && words.length <= 12;
  if (!isPhraseLike) return '';
  return text.charAt(0).toUpperCase() + text.slice(1);
}
function _resolveSharedCopy(conceptText, market) {
  const text = String(conceptText || '').trim().replace(/\s+/g, ' ');
  if (text && text !== '—') {
    const canonical = _canonicalExploreCopy(text);
    /* Concepto largo = descripción de una imagen, no una frase: NO se imprime completo ni se sustituye por una
       frase genérica del banco (rompía la identidad del concepto). Sin copy autorizado => el arte sale sin letras. */
    return canonical || '';
  }
  return _pickSharedExploreCopy(text, market);
}

/* Copy Gospel ES: mensaje explícito > copy derivado del concepto > vacío.
   No inventa una escena bíblica ni usa un banco genérico cuando falta concepto.
   SOLO_TEXTO permite copy (es una jerarquía tipográfica); SOLO_OBJETO lo excluye
   en la instrucción particular de cada ficha. */
function _resolveGospelESCopy(message, concept, allowAutoCopy) {
  const explicit = String(message || '').trim();
  if (explicit) return { text: explicit, source: 'user', allowed: true };
  if (allowAutoCopy === false) return { text: '', source: 'disabled', allowed: false };
  const anchor = String(concept || '').trim();
  if (!anchor || anchor === '—') return { text: '', source: 'missing-concept', allowed: false };
  const derived = _resolveSharedCopy(anchor, 'gospel_es');
  return derived
    ? { text: derived, source: 'concept', allowed: true }
    : { text: '', source: 'missing-concept', allowed: false };
}

/* Gospel EN: mensaje explícito > concepto literal > vacío. Nunca usa bancos genéricos. */
function _resolveGospelENCopy(message, concept, allowAutoCopy) {
  const explicit = String(message || '').trim();
  if (explicit) return { text: explicit, source: 'user', allowed: true };
  if (allowAutoCopy === false) return { text: '', source: 'disabled', allowed: false };
  const anchor = String(concept || '').trim();
  if (!anchor || anchor === '—') return { text: '', source: 'missing-concept', allowed: false };
  const derived = _resolveSharedCopy(anchor, 'gospel_en');
  return derived
    ? { text: derived, source: 'concept', allowed: true }
    : { text: '', source: 'missing-concept', allowed: false };
}

/* --- Formateo de prompt --- */
/* Bloque de contraste estructural A/B/C (punto 1: evitar que las 3 columnas
   converjan en la misma imagen). Lista los ejes asignados a cada ficha y
   exige que no coincidan. */
function _contrastBlock(set) {
  const axes = [
    ['Jerarquía', function (v) { return v.jerarquiaVisual; }],
    ['Layout', function (v) { return String(v.layout || '').split(':')[0]; }],
    ['Arquitectura textual', function (v) { return v.distribucionTexto; }],
    ['Tipografía', function (v) { return v.tipografia; }],
    ['Tratamiento', function (v) { return _treatmentKey(v.tratamiento); }],
    ['Forma del símbolo', function (v) { return v.formaSimbolo; }],
    ['Densidad', function (v) { return v.densidad; }],
    ['Espacio negativo', function (v) { return v.negativeSpace; }],
    ['Familia de color', function (v) { return v.familiaColor; }]
  ];
  let s = 'CONTRASTE ESTRUCTURAL A/B/C — cada columna debe ser una solución distinta, NO la misma imagen recoloreada:\n';
  axes.forEach(function (ax) {
    const vals = K.map(function (k) { return String(ax[1](set[k]) || '—'); });
    const distinct = new Set(vals).size === vals.length;
    s += '- ' + ax[0] + ': ' + K.map(function (k, i) { return N[i] + ' ' + vals[i]; }).join(' | ')
      + (distinct ? ' (distinto)' : (ax[0] === 'Jerarquía' ? ' (fijada a propósito: la diferencia va en los demás ejes)' : ' (REPETIDO: cámbialo en al menos una columna)')) + '\n';
  });
  s += 'REGLA DE CONTRASTE MACROVISUAL: compara el ARTE IMPRESO, no el mockup. A/B/C deben diferir de forma perceptible en la silueta exterior, el centro de atención, la distribución de masas, el recorrido de lectura y el uso del espacio negativo. La diferencia de color, textura o acabado por sí sola NO cuenta como una composición distinta.\n';
  s += 'ANTI-PLANTILLA: no repitas automáticamente emblema centrado, ilustración central con título arriba/abajo ni la misma estructura con elementos recolocados. Usa únicamente la arquitectura y el layout declarados para cada ficha; no fuerces una composición central si la ficha pide otra ubicación.\n';
  s += 'PRUEBA DE MINIATURA: reduce mentalmente cada arte a una silueta negra sin texto ni color. Si dos fichas siguen pareciendo la misma forma o tienen la misma distribución de masas, son demasiado parecidas: replantea encuadre, escala, forma global y espacio negativo sin cambiar concepto, mensaje, estilo ni tratamiento asignados.';
  return s;
}

/* Firma de la configuración de entrada: si cambia después de generar,
   el prompt en pantalla quedó obsoleto (desconexión interfaz ↔ prompt). */
function _promptSignature() {
  const g = function (id) { const el = document.getElementById(id); return el ? String(el.value || '') : ''; };
  let img = '';
  try {
    const fi = document.getElementById('imageUpload');
    if (fi && fi.files && fi.files[0]) { const f = fi.files[0]; img = [f.name, f.size, f.lastModified].join('|'); }
  } catch (e) {}
  return [g('workflowMode'), g('market'), g('brand'), g('product'), g('subniche'), g('concept'), g('message'), g('support'), g('serie'), g('audienceSet'), g('capas'), g('tonoPublico'), img].join('§');
}

/* Resolución del territorio creativo activo (Arquitectura Creativa — Fase 1).
   El motor NO decide territorios: solo compone la dirección creativa cuando el
   usuario ya fijó uno (MOTOR_STATE.creativeTerritory !== 'auto'). Devuelve '' si
   no hay territorio concreto, para no alterar el prompt existente. */
function _resolveTerritoryDirective(territory) {
  const t = String(territory || MOTOR_STATE.creativeTerritory || 'auto').trim();
  if (!t || t === 'auto') return '';
  const records = _CREATIVE_TERRITORIES || {};
  const rec = records[t] || null;
  if (!rec) return '';
  const parts = [];
  const push = function (s) { let clean = String(s || '').trim(); while (clean.length > 1 && clean.charAt(clean.length - 1) === '.') clean = clean.slice(0, -1); if (clean) parts.push(clean + '.'); };
  push('TERRITORIO CREATIVO ACTIVO: ' + (rec.label || rec.id || t) + '.');
  /* FIX 3B: la directriz creativa explícita del territorio es la instrucción
     operativa; se emite primero y no duplica la descripción (que queda como
     contexto). Si un territorio no declara directriz, se conserva el
     comportamiento anterior (composición desde description/themes). */
  if (rec.promptDirective) push('DIRECTRIZ CREATIVA: ' + rec.promptDirective + '.');
  if (rec.description) push('Dirección: ' + rec.description + '.');
  if (Array.isArray(rec.themes) && rec.themes.length) push('Temas: ' + rec.themes.join(', ') + '.');
  if (Array.isArray(rec.restrictions) && rec.restrictions.length) push('Restricciones: ' + rec.restrictions.join('; ') + '.');
  if (Array.isArray(rec.compatibleStyles) && rec.compatibleStyles.length) push('Estilos compatibles: ' + rec.compatibleStyles.join(', ') + '.');
  if (Array.isArray(rec.compatibleTreatments) && rec.compatibleTreatments.length) push('Tratamientos compatibles: ' + rec.compatibleTreatments.join(', ') + '.');
  if (Array.isArray(rec.compatibleMarkets) && rec.compatibleMarkets.length) push('Mercados compatibles: ' + rec.compatibleMarkets.join(', ') + '.');
  /* FIX 3C: la identidad visual se resuelve integrando la del usuario y la del
     territorio. La del usuario gobierna; la del territorio aporta contexto.
     Sin territorio, la identidad del usuario funciona de forma independiente. */
  const _vi = _resolveVisualIdentity();
  if (_vi.integrated) {
    push('Identidad visual: ' + _vi.primary + ' (el usuario fija la dirección; el territorio aporta el marco ' + _vi.secondary + ').');
  } else if (_vi.primary) {
    push('Identidad visual: ' + _vi.primary + '.');
  }
  const _conceptAnchor = String((MOTOR_STATE && MOTOR_STATE.concept) || '').trim();
  if (_conceptAnchor) push('ANCLA CONCEPTO: ' + _conceptAnchor + '. El motivo visual debe derivarse de este concepto y no de una escena genérica ajena al concepto.');
  return parts.join(' ');
}

/* --- Territorio creativo: helpers de estado, persistencia y guard de mercado --- */

/* FIX 3A — Restricciones del territorio activo para la resolución real.
   Devuelve { styles, treatments } con los valores declarados por el catálogo,
   o null cuando no hay territorio concreto o no declara restricciones.
   Precedencia: los locks del usuario siguen ganando sobre estas restricciones
   (se aplican ANTES de filtrar; el filtro solo limita la selección automática). */
function _territoryConstraints() {
  const t = String(MOTOR_STATE.creativeTerritory || 'auto').trim();
  if (!t || t === 'auto') return { styles: null, treatments: null };
  const records = _CREATIVE_TERRITORIES || {};
  const rec = records[t] || null;
  if (!rec) return { styles: null, treatments: null };
  const styles = Array.isArray(rec.compatibleStyles) && rec.compatibleStyles.length
    ? rec.compatibleStyles.map(function (s) { return String(s || '').trim(); }).filter(Boolean)
    : null;
  const treatments = Array.isArray(rec.compatibleTreatments) && rec.compatibleTreatments.length
    ? rec.compatibleTreatments.map(function (s) { return String(s || '').trim().toUpperCase(); }).filter(Boolean)
    : null;
  return { styles: styles, treatments: treatments };
}

/* FIX 3A — Filtra un pool de estilos por el territorio activo.
   Compara contra el nombre completo y contra la base (antes de ' × ').
   Si el filtro deja el pool vacío, devuelve el original (fallback seguro). */
function _territoryStyleFilter(candidates) {
  // El territorio creativo NO debe restringir el catálogo de estilos.
  // Solo orienta conceptualmente y recomienda estilos afines (ver
  // _resolveTerritoryDirective → "Estilos compatibles"). La disponibilidad
  // de estilos se determina por mercado + producto + restricciones legítimas.
  return Array.isArray(candidates) ? candidates.slice() : (candidates || []);
}

/* FIX 3A — Filtra un pool de tratamientos por el territorio activo.
   Compara por clave (HEAVY/SOFT/MODERN), no por texto completo. */
function _territoryTreatmentFilter(pool) {
  const tc = _territoryConstraints();
  if (!tc.treatments || !tc.treatments.length) return pool || [];
  const list = Array.isArray(pool) ? pool : [];
  const filtered = list.filter(function (item) {
    return tc.treatments.indexOf(_treatmentKey(item)) !== -1;
  });
  return filtered.length ? filtered : list;
}

function _creativeTerritoryCompatibleWithMarket(territory) {
  const t = String(territory || '').trim();
  if (!t || t === 'auto') return 'auto';
  const records = _CREATIVE_TERRITORIES || {};
  const rec = records[t];
  if (!rec) return 'auto';
  const markets = Array.isArray(rec.compatibleMarkets) ? rec.compatibleMarkets : [];
  const brands = Array.isArray(rec.brandAssociation) ? rec.brandAssociation : [];
  const current = String(MOTOR_STATE.market || '').trim();
  if (markets.length && current && markets.indexOf(current) === -1) return 'auto';
  const activeBrand = _activeBrandId();
  if (brands.length && activeBrand !== 'UNBRANDED' && brands.indexOf(activeBrand) === -1) return 'auto';
  return t;
}

function loadCreativeTerritory() {
  try {
    const stored = _memGetJSON(_memKey(['creativeTerritory', MOTOR_STATE.market, MOTOR_STATE.product]), null);
    const raw = stored && typeof stored === 'object' ? stored.value : stored;
    const t = String(raw || 'auto').trim();
    if (!t || t === 'auto') return 'auto';
    const records = _CREATIVE_TERRITORIES || {};
    if (!records[t]) return 'auto';
    return _creativeTerritoryCompatibleWithMarket(t);
  } catch (e) { return 'auto'; }
}

function setCreativeTerritory(value) {
  let t = String(value || 'auto').trim() || 'auto';
  const records = _CREATIVE_TERRITORIES || {};
  if (t !== 'auto' && !records[t]) t = 'auto';
  MOTOR_STATE.creativeTerritory = _creativeTerritoryCompatibleWithMarket(t);
  try { if (typeof setJSON === 'function') setJSON(_memKey(['creativeTerritory', MOTOR_STATE.market, MOTOR_STATE.product]), { value: MOTOR_STATE.creativeTerritory, updatedAt: new Date().toISOString() }); } catch (e) {}
  return MOTOR_STATE.creativeTerritory;
}

/* FIX 3C — Identidad visual del usuario: persistencia y resolución.
   La identidad visual es una instrucción de reconocimiento de serie, distinta
   de seriesAnchor (narrativa), estilo, tratamiento y composición. El valor
   explícito del usuario nunca se sobrescribe por una decisión automática. */
function loadVisualIdentity() {
  try {
    const stored = _memGetJSON(_memKey(['visualIdentity', MOTOR_STATE.market, MOTOR_STATE.product]), null);
    const raw = stored && typeof stored === 'object' ? stored.value : stored;
    return String(raw || '').trim();
  } catch (e) { return ''; }
}

function setVisualIdentity(value) {
  const val = String(value || '').trim();
  MOTOR_STATE.visualIdentity = val;
  try { if (typeof setJSON === 'function') setJSON(_memKey(['visualIdentity', MOTOR_STATE.market, MOTOR_STATE.product]), { value: val, updatedAt: new Date().toISOString() }); } catch (e) {}
  return val;
}

/* RT-01 — Cambiar de mercado/producto debe cambiar también el contexto de
   identidad visual. El valor actual se guarda bajo el contexto ANTERIOR antes
   de sincronizar MOTOR_STATE; luego se carga el valor del contexto DESTINO.
   Así se evita que el input conserve una identidad de otro mercado/producto. */
function switchVisualIdentityContext(syncFn) {
  const input = (typeof document !== 'undefined')
    ? document.getElementById('visualIdentity') : null;
  const currentValue = input ? input.value : MOTOR_STATE.visualIdentity;
  setVisualIdentity(currentValue);

  if (typeof syncFn === 'function') syncFn();

  const nextValue = loadVisualIdentity();
  MOTOR_STATE.visualIdentity = nextValue;
  if (input) input.value = nextValue;
  return nextValue;
}

/* FIX 3C — Resuelve la identidad visual efectiva del set. Devuelve
   { primary, secondary, integrated } donde:
   - primary: la identidad que gobierna (la del usuario si existe, si no la del territorio).
   - secondary: la identidad de contexto (la del territorio cuando el usuario también declara).
   - integrated: true si ambas existen y se integran sin contradicciones. */
function _resolveVisualIdentity() {
  const userVI = String(MOTOR_STATE.visualIdentity || '').trim();
  let terrVI = '';
  const t = String(MOTOR_STATE.creativeTerritory || 'auto').trim();
  if (t && t !== 'auto') {
    const rec = (_CREATIVE_TERRITORIES || {})[t] || null;
    if (rec) terrVI = String(rec.visualIdentity || '').trim();
  }
  if (userVI && terrVI) return { primary: userVI, secondary: terrVI, integrated: true };
  if (userVI) return { primary: userVI, secondary: '', integrated: false };
  if (terrVI) return { primary: terrVI, secondary: '', integrated: false };
  return { primary: '', secondary: '', integrated: false };
}

/* --- FIX 3D: decisionMode (quién toma cada decisión creativa) -------------
   Tres modos con comportamiento diferenciado:
   - auto:      el motor decide en áreas no fijadas; locks explícitos respetados.
   - assisted:  el motor propone; el usuario puede modificar (locks).
   - manual:    conserva la ficha anterior y regenera solo lo desbloqueado.
   Persistencia con la misma clave de aislamiento que los locks:
   market|region|product. Nunca se contamina entre mercados o productos. */
var DECISION_MODES = ['auto', 'assisted', 'manual'];

function _normalizeDecisionMode(value) {
  var v = String(value == null ? '' : value).trim().toLowerCase();
  if (v === 'automatic' || v === 'automático' || v === 'automata') v = 'auto';
  if (v === 'control' || v === 'controlado') v = 'manual';
  if (v === 'asistido' || v === 'assisted') v = 'assisted';
  return DECISION_MODES.indexOf(v) !== -1 ? v : 'assisted';
}

function loadDecisionMode() {
  try {
    var stored = _memGetJSON(_memKey(['decisionMode', MOTOR_STATE.market, MOTOR_STATE.region, MOTOR_STATE.product]), null);
    var raw = stored && typeof stored === 'object' ? stored.value : stored;
    return _normalizeDecisionMode(raw);
  } catch (e) { return 'assisted'; }
}

function setDecisionMode(value) {
  var v = _normalizeDecisionMode(value);
  MOTOR_STATE.decisionMode = v;
  try { if (typeof setJSON === 'function') setJSON(_memKey(['decisionMode', MOTOR_STATE.market, MOTOR_STATE.region, MOTOR_STATE.product]), { value: v, updatedAt: new Date().toISOString() }); } catch (e) {}
  return v;
}

/* --- FIX Fase2: motivo visual principal por ficha (AUTO / PERSONALIZAR) --- */
function _loadMotivoVisual() {
  try {
    var stored = _memGetJSON(_memKey(['motivoVisual', MOTOR_STATE.market, MOTOR_STATE.region, MOTOR_STATE.product]), null);
    var raw = stored && typeof stored === 'object' ? stored.value : stored;
    var out = { A: 'auto', B: 'auto', C: 'auto' };
    ['A','B','C'].forEach(function (k) { out[k] = String((raw && raw[k]) || 'auto'); });
    MOTOR_STATE.motivoVisual = out;
    MOTOR_STATE.motivoVisualPersonalizado = { A: '', B: '', C: '' };
    var rawC = stored && typeof stored === 'object' ? stored.custom : null;
    if (rawC && typeof rawC === 'object') {
      ['A','B','C'].forEach(function (k) { MOTOR_STATE.motivoVisualPersonalizado[k] = String(rawC[k] || ''); });
    }
  } catch (e) { MOTOR_STATE.motivoVisual = { A: 'auto', B: 'auto', C: 'auto' }; MOTOR_STATE.motivoVisualPersonalizado = { A: '', B: '', C: '' }; }
  return MOTOR_STATE.motivoVisual;
}
function _saveMotivoVisual() {
  try { if (typeof setJSON === 'function') setJSON(_memKey(['motivoVisual', MOTOR_STATE.market, MOTOR_STATE.region, MOTOR_STATE.product]), { value: MOTOR_STATE.motivoVisual, custom: MOTOR_STATE.motivoVisualPersonalizado, updatedAt: new Date().toISOString() }); } catch (e) {}
}
/* [claude/correcciones-auditoria] Un solo estado (MOTOR_STATE) y dos vistas del
   mismo control: el panel «La idea» y la ficha. Cualquier cambio en una vista se
   guarda, se refleja en la otra y, si ya hay fichas, regenera solo esa ficha
   (igual que los demás selectores de la ficha). */
function _motivoControls(k) {
  var d = (typeof document !== 'undefined') ? document : null;
  var byId = d && typeof d.getElementById === 'function' ? function (id) { return d.getElementById(id); } : function () { return null; };
  var q = d && typeof d.querySelector === 'function' ? function (s) { return d.querySelector(s); } : function () { return null; };
  return {
    panelSel: byId('motivoVisual' + k),
    panelInp: byId('motivoVisualCustom' + k),
    cardSel: q('select[data-motivo="motivoVisual' + k + '"]'),
    cardInp: q('input[data-motivo="motivoVisualCustom' + k + '"]')
  };
}
function _syncMotivoControls() {
  var active = (typeof document !== 'undefined') ? document.activeElement : null;
  K.forEach(function (k) {
    var c = _motivoControls(k);
    var modo = _motivoVisualDe(k);
    var valor = _motivoVisualCustomDe(k);
    [c.panelSel, c.cardSel].forEach(function (el) { if (el && el !== active) el.value = modo; });
    [c.panelInp, c.cardInp].forEach(function (el) { if (el && el !== active) el.value = valor; });
  });
}
function _setMotivoVisual(k, modo, valor) {
  var key = String(k || '');
  var m = String(modo || '').toLowerCase();
  if (K.indexOf(key) === -1 || (m !== 'auto' && m !== 'personalizar')) return _motivoVisualDe(key);
  var limpio = String(valor == null ? '' : valor).trim();
  /* El contexto (mercado|región|producto) puede no estar sincronizado con el
     formulario antes del primer «Crear» (p. ej. región 'global' vs 'todas'):
     sin esto el motivo se guardaba bajo otra clave y se perdía al generar. */
  if (typeof syncContext === 'function' && typeof document !== 'undefined' && typeof document.getElementById === 'function') syncContext();
  var antes = _motivoUsuarioDe(key);
  MOTOR_STATE.motivoVisual[key] = m;
  MOTOR_STATE.motivoVisualPersonalizado[key] = m === 'auto' ? '' : limpio;
  _saveMotivoVisual();
  _syncMotivoControls();
  // Regenerar solo si cambió lo que llega al prompt y ya hay un set de este contexto.
  var ahora = _motivoUsuarioDe(key);
  if (ahora !== antes && typeof LAST_RESULT !== 'undefined' && LAST_RESULT && LAST_RESULT.set && LAST_RESULT.set[key]
      && typeof _lastResultMatchesContext === 'function' && _lastResultMatchesContext(LAST_RESULT)) {
    rerollSingle(key);
  }
  return MOTOR_STATE.motivoVisual[key];
}

/* Preferencia estética independiente, persistida por mercado y producto.
   Los mercados de Cross & Lamp Co. y BERESHITH CO. ya usan claves separadas. */
function _normalizeAestheticPreference(value) {
  const id = String(value || 'auto').trim();
  if (id === 'auto') return 'auto';
  return typeof getAestheticPreferenceProfile === 'function' && getAestheticPreferenceProfile(id) ? id : 'auto';
}
function loadAestheticPreference(market, product) {
  try {
    const key = _memKey(['aestheticPreference', market || MOTOR_STATE.market, product || MOTOR_STATE.product]);
    const stored = _memGetJSON(key, null);
    const raw = stored && typeof stored === 'object' ? stored.value : stored;
    return _normalizeAestheticPreference(raw);
  } catch (e) { return 'auto'; }
}
function setAestheticPreference(value, market, product) {
  const id = _normalizeAestheticPreference(value);
  MOTOR_STATE.aestheticPreference = id;
  try {
    const key = _memKey(['aestheticPreference', market || MOTOR_STATE.market, product || MOTOR_STATE.product]);
    _memSetJSON(key, { value: id, updatedAt: new Date().toISOString() });
  } catch (e) {}
  return id;
}
function syncAestheticPreferenceContext() {
  const previousMarket = MOTOR_STATE.market;
  const previousProduct = MOTOR_STATE.product;
  setAestheticPreference(MOTOR_STATE.aestheticPreference, previousMarket, previousProduct);
  syncContext();
  MOTOR_STATE.aestheticPreference = loadAestheticPreference(MOTOR_STATE.market, MOTOR_STATE.product);
  const select = document.getElementById('aestheticPreference');
  if (select) select.value = MOTOR_STATE.aestheticPreference;
  return MOTOR_STATE.aestheticPreference;
}

/* FIX 3D — Estados de lock diferenciados:
   - 'PRESERVE': conserva el valor de LAST_RESULT (solo en modo manual).
   - 'Auto':     el motor vuelve a decidir.
   - valor concreto: fijado por el usuario (FIXED).
   En modo manual, el estado inicial de un campo sin fijar es PRESERVE. */
var LOCK_PRESERVE = 'PRESERVE';

/* Lee los locks guardados SIN fusionar con defaultLocks(). Permite distinguir
   un 'Auto' explícito del usuario de un 'Auto' por defecto (no fijado). */
function _rawLocks() {
  try {
    return _memGetJSON(_memKey(['locks', memLocksMarket(), MOTOR_STATE.product]), {}) || {};
  } catch (e) { return {}; }
}

function _lastResultValue(field, k, prevSet) {
  try {
    var src = prevSet || (typeof LAST_RESULT !== 'undefined' && LAST_RESULT && LAST_RESULT.set ? LAST_RESULT.set : null);
    if (!src) return '';
    var prev = src[k];
    if (!prev) return '';
    if (field === 'jerarquia') return String(prev.jerarquiaVisual || '');
    if (field === 'tratamiento') return _treatmentKey(prev.tratamiento);
    return String(prev[field] == null ? '' : prev[field]);
  } catch (e) { return ''; }
}

/* Devuelve los locks efectivos según el modo. En manual, los campos sin fijar
   pasan a PRESERVE (conservan la ficha anterior). En auto/assisted, se usan
   los locks almacenados (Auto = motor decide). */
function _effectiveLocks(prevSet) {
  var locks = _loadLocks(memLocksMarket(), MOTOR_STATE.product) || {};
  var mode = _normalizeDecisionMode(MOTOR_STATE.decisionMode);
  if (mode !== 'manual') return locks;
  var raw = _rawLocks();
  var fields = ['estilo', 'audiencia', 'jerarquia', 'layout', 'tratamiento'];
  var out = {};
  fields.forEach(function (field) {
    out[field] = {};
    K.forEach(function (k) {
      var cur = locks[field] && locks[field][k];
      var rawVal = raw[field] && raw[field][k];
      if (cur && cur !== 'Auto' && cur !== LOCK_PRESERVE) {
        out[field][k] = cur;              // FIXED: el usuario lo fijó
      } else if (rawVal === 'Auto') {
        out[field][k] = 'Auto';           // desbloqueo explícito del usuario
      } else {
        // 'Auto' por defecto (no fijado) → PRESERVE en manual
        out[field][k] = LOCK_PRESERVE;
      }
    });
  });
  return out;
}

/* --- FIX 3D Fase 3a: locks de generación ----------------------------------
   Convierte PRESERVE en el valor real de LAST_RESULT para que la generación
   use los valores preservados como locks. La generación es coherente por
   construcción: las raíces preservadas se comportan como locks fijados.
   Condiciones:
   - por ficha A/B/C (no comparte valores entre fichas);
   - PRESERVE sin valor válido → fallback a Auto + advertencia;
   - locks explícitos (FIXED) conservan prioridad sobre valores heredados;
   - solo actúa en modo manual (auto/assisted no preservan). */
var _ACTIVE_GEN_LOCKS = null;
var _GEN_LOCK_WARNINGS = [];

function _resolveLocks() {
  return _conPreset(_ACTIVE_GEN_LOCKS || _loadLocks(memLocksMarket(), MOTOR_STATE.product) || {});
}
/* Preset activo: solo mientras el tipo de diseño siga siendo el suyo. */
function _presetActivo() {
  const id = MOTOR_STATE.presetTaller;
  const pr = id && typeof window !== 'undefined' && typeof window.presetPorId === 'function' ? window.presetPorId(id) : null;
  return pr && pr.tipo === MOTOR_STATE.tipoDiseno ? pr : null;
}
/* El preset propone jerarquía y composición donde la ficha está en Auto; lo que se fija a mano siempre gana. */
function _conPreset(locks) {
  const pr = _presetActivo();
  if (!pr) return locks;
  const out = Object.assign({}, locks);
  const libre = function (x) { return !x || x === 'Auto'; };
  if (/^(SOLO_TEXTO|TEXTO_DOMINANTE|BALANCEADO|OBJETO_DOMINANTE|SOLO_OBJETO)$/.test(pr.jerarquia || '')) {
    out.jerarquia = Object.assign({}, locks.jerarquia);
    K.forEach(function (k) { if (libre(out.jerarquia[k])) out.jerarquia[k] = pr.jerarquia; });
  }
  const nombres = (pr.layouts || []).map(function (l) { return (window.LAYOUTS_PRESET || {})[l]; }).filter(Boolean);
  if (nombres.length && MOTOR_STATE.product !== 'GORRA') {   /* la gorra tiene composiciones propias */
    const completos = nombres.map(function (n) { return _LAYOUTS.filter(function (l) { return l.split(':')[0].trim() === n; })[0]; }).filter(Boolean);
    const giro = Number(MOTOR_STATE._generationCounter) || 0;
    out.layout = Object.assign({}, locks.layout);
    K.slice(0, completos.length).forEach(function (k, i) { if (libre(out.layout[k])) out.layout[k] = completos[(giro + i) % completos.length]; });
  }
  return out;
}

function _generationLocks(effectiveLocks, prevSet) {
  var out = {};
  var fields = ['estilo', 'audiencia', 'jerarquia', 'layout', 'tratamiento'];
  _GEN_LOCK_WARNINGS = [];
  if (!prevSet) return null;  // sin ficha anterior: no hay preservación
  fields.forEach(function (field) {
    out[field] = {};
    K.forEach(function (k) {
      var v = (effectiveLocks && effectiveLocks[field] || {})[k];
      if (v === LOCK_PRESERVE) {
        var prev = _lastResultValue(field, k, prevSet);
        if (prev) {
          out[field][k] = prev;         // PRESERVE → valor real por ficha
        } else {
          out[field][k] = 'Auto';       // fallback seguro
          _GEN_LOCK_WARNINGS.push('Ficha ' + k + ': PRESERVE en "' + field + '" sin valor válido en LAST_RESULT → Auto.');
        }
      } else if (v && v !== 'Auto') {
        out[field][k] = v;              // FIXED: prioridad del usuario
      } else {
        out[field][k] = 'Auto';         // Auto: el motor decide
      }
    });
  });
  return out;
}



/* Red team 2026-12-22: resuelve contradicciones internas del prompt ya armado (cada regla solo actúa si la contradicción existe). */
/* Nombre del libro en el idioma del mercado, solo cuando es una cita (libro + capítulo:versículo, o Salmo N). */
const _LIBROS_ES_EN = [['Génesis','Genesis'],['Éxodo','Exodus'],['Levítico','Leviticus'],['Números','Numbers'],['Deuteronomio','Deuteronomy'],['Josué','Joshua'],['Jueces','Judges'],['Rut','Ruth'],['Samuel','Samuel'],['Reyes','Kings'],['Crónicas','Chronicles'],['Esdras','Ezra'],['Nehemías','Nehemiah'],['Ester','Esther'],['Job','Job'],['Salmos','Psalms'],['Salmo','Psalm'],['Proverbios','Proverbs'],['Eclesiastés','Ecclesiastes'],['Cantares','Song of Songs'],['Isaías','Isaiah'],['Jeremías','Jeremiah'],['Lamentaciones','Lamentations'],['Ezequiel','Ezekiel'],['Daniel','Daniel'],['Oseas','Hosea'],['Joel','Joel'],['Amós','Amos'],['Abdías','Obadiah'],['Jonás','Jonah'],['Miqueas','Micah'],['Nahúm','Nahum'],['Habacuc','Habakkuk'],['Sofonías','Zephaniah'],['Hageo','Haggai'],['Zacarías','Zechariah'],['Malaquías','Malachi'],['Mateo','Matthew'],['Marcos','Mark'],['Lucas','Luke'],['Juan','John'],['Hechos','Acts'],['Romanos','Romans'],['Corintios','Corinthians'],['Gálatas','Galatians'],['Efesios','Ephesians'],['Filipenses','Philippians'],['Colosenses','Colossians'],['Tesalonicenses','Thessalonians'],['Timoteo','Timothy'],['Tito','Titus'],['Filemón','Philemon'],['Hebreos','Hebrews'],['Santiago','James'],['Pedro','Peter'],['Judas','Jude'],['Apocalipsis','Revelation']];
function _citasEnIdioma(o) {
  let lang = MOTOR_STATE.language;
  if (!lang || lang === 'auto') { try { lang = getMarket(MOTOR_STATE.market).language; } catch (e) { return o; } }
  if (lang !== 'en' && lang !== 'es') return o;
  const de = lang === 'en' ? 0 : 1, a = lang === 'en' ? 1 : 0;
  const sinTilde = function (x) { return x.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  _LIBROS_ES_EN.forEach(function (par) {
    if (par[de] === par[a]) return;
    const formas = [par[de]]; if (sinTilde(par[de]) !== par[de]) formas.push(sinTilde(par[de]));
    const salmo = /^(Salmos?|Psalms?)$/.test(par[de]);
    const re = new RegExp('(^|[^A-Za-zÁÉÍÓÚÑáéíóúñ])(?:' + formas.join('|') + ')(?= +\\d{1,3}' + (salmo ? '' : ' *: *\\d') + ')', 'gi');
    o = o.replace(re, function (m, antes) {
      const nombre = m.slice(antes.length);
      return antes + (nombre === nombre.toUpperCase() ? par[a].toUpperCase() : par[a]);
    });
  });
  return o;
}

function _resolverContradicciones(o) {
  if (!o || typeof o !== 'string') return o;
  // 0a) en pocos centímetros SOFT no puede pedir aire
  if (_areaChica()) _TRATAMIENTOS.filter(function (t) { return _treatmentKey(t) === 'SOFT'; }).forEach(function (t) { o = o.split(t).join('SOFT: ' + _SOFT_CHICO); });
  if (_areaChica()) o = o.replace(/formas abiertas, aire y (contraste suficiente|transiciones suaves|textura ligera)/g, 'formas redondeadas, gordas y llenas, con contraste alto');
  // 0) gorra: la frase es masa (1 a 4 palabras) y el apoyo que nadie escribió sobra
  if (MOTOR_STATE.product === 'GORRA') o = o.split(_PROPONER_FRASE).join(_PROPONER_FRASE.replace('3 a 5 palabras', '1 a 4 palabras, para que sean masa')).split(_PROPONER_APOYO).join('ninguno: en la gorra no se añade frase de apoyo')
    .replace(/^(TONO DEL COPY(?! \(man)[^\n]*?)(?:entre 3 y 5 palabras|3 a 5 palabras)/gm, '$11 a 4 palabras');
  if (_letraGiganteActiva()) o = o.split('; pueden pasar por detrás o por delante de la figura; no hay').join(' y salen de la figura o la tocan; nunca quedan de fondo; no hay');
  if (_letraGiganteActiva() && MOTOR_STATE.product !== 'GORRA') o = o.split(_PROPONER_APOYO).join('ninguno: la frase va sola, hecha dibujo; sin cintas, placas ni lemas de relleno');
  // 1) producto «cero microtexto» vs capas con MICROTEXTO obligatorio
  if (o.indexOf('MICROTEXTO (OBLIGATORIO') !== -1) o = o.replace(/^((?:PRODUCTO|CONTRATO TECNICO)[^\n]*cero microtexto[^\n]*)$/gm, '$1 [Prevalece el microtexto de la capa 3 indicado en TEXTOS QUE PROPONE LA IA; no hay otro microtexto. Aquí «cero microtexto» significa cero letra ilegible.]');
  // 1b) texto pequeño escrito por el usuario en un producto pequeño: se declara como única excepción
  if (_productoSinLetraChica() && o.indexOf('MICROTEXTO ESCRITO POR EL USUARIO') !== -1) o = o.replace(/^((?:PRODUCTO|CONTRATO TECNICO)[^\n]*(?:cero microtexto|sin microtexto|texto mínimo o nulo|texto breve o nulo|evita microtexto|prohibido microtexto)[^\n]*)$/gm, '$1 [Única excepción: el texto pequeño que escribió el usuario, en tamaño legible; ningún otro.]');
  // 2) tamaño mínimo de texto vs «microtexto una décima parte»
  o = o.split('el microtexto una décima parte').join('el microtexto una décima parte de la palabra dominante, sin bajar del tamaño mínimo de texto');
  // 3) todas las fichas en ESPALDA vs «pecho / FRONTAL por defecto»
  if (o.indexOf('CARAS DEL SET: todas ESPALDA') !== -1) {
    o = o.replace(/gráfico de pecho medio FRONTAL por defecto \(la espalda solo si la ficha la pide\)/g, 'gráfico de espalda media (todas las fichas piden ESPALDA)')
         .replace(/pecho centrado medio(?: \(frente\)| por defecto)?; la espalda solo si la ficha la pide/g, 'espalda centrada media (todas las fichas piden ESPALDA)');
  }
  // 3a) la taza no tiene frente ni espalda: tiene dos costados
  if (o.indexOf('\nTAZA ENVOLVENTE: ') !== -1) {
    o = o.replace(/^CARAS DEL SET: .*\n/m, '')
         .split('frontales planos del producto con el arte').join('tazas de costado con el arte')
         .split('\'vista frontal\' y \'vista espalda\'').join('\'costado izquierdo\' y \'costado derecho\'');
  }
  // 3b) hoodie: las vistas pedidas siguen a las caras del set
  const _caras = o.match(/CARAS DEL SET: ([^\n]*?)\. La hoja/);
  if (_caras) o = o.split('vista frontal y espalda').join(/espalda/i.test(_caras[1]) ? 'vista frontal y vista de espalda' : 'vista frontal');
  // 4) copy que propone la IA vs «NINGUNO; no imprimir texto»
  if (o.indexOf('PROPÓN TÚ UNA SOLA FRASE') !== -1) {
    o = o.split('mensaje literal «NINGUNO; no imprimir texto»').join('mensaje: la frase que propone la IA (ver COPY)')
         .split('apoyo: NINGUNO; no imprimir ningún texto secundario').join('apoyo y microtexto: solo los que proponga la IA en TEXTOS (ningún otro texto)')
         .split('mensaje principal literal «NINGUNO»').join('mensaje principal: lo propone la IA (ver COPY)');
  }
  // 4b) apoyo «NINGUNO» vs microtexto obligatorio de la capa 3
  if (o.indexOf('MICROTEXTO (OBLIGATORIO') !== -1) o = o.split('apoyo: NINGUNO; no imprimir ningún texto secundario').join('apoyo: NINGUNO (sin texto secundario; el único texto extra es el microtexto de la capa 3)');
  // 4c) tinta casi igual al fondo: avisar para que no se pierda al imprimir
  o = o.split('\n### 01').map(function (sec) {
    var m = sec.match(/fondo (#[0-9A-Fa-f]{6}) · dominante (#[0-9A-Fa-f]{6}) · acento (#[0-9A-Fa-f]{6}) · tinta (#[0-9A-Fa-f]{6})/);
    if (!m) return sec;
    var lum = function (h) { var c = [1, 3, 5].map(function (i) { var v = parseInt(h.substr(i, 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
    var cr = function (a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    var flojos = [m[2], m[3], m[4]].filter(function (c) { return cr(c, m[1]) < 1.5; });
    if (!flojos.length) return sec;
    return sec.replace(/(tinta #[0-9A-Fa-f]{6} \(modo: [^)]*\))/, '$1 · AVISO DE CONTRASTE: ' + flojos.join(', ') + ' casi no se distingue del fondo ' + m[1] + '; úsalo solo como relleno interno junto a un contorno oscuro, nunca como único trazo ni como texto.');
  }).join('\n### 01');
  // 5) arcos: la prohibición es de arcos de edificio, no del arco tipográfico o contenedor de la ficha
  o = o.split('puentes o arcos arquitectónicos').join('puentes o arcos de edificio (el arco tipográfico o el contenedor indicado en la ficha sí valen)');
  // 6) contenedor / sello descentrado vs «no se autorizan sellos, marcos…»
  o = o.split('salvo que el mensaje los contenga literalmente.').join('salvo que el mensaje los contenga literalmente. EXCEPCIÓN (contenedor y layout de la ficha): el contenedor (escudo, arco, ventana) y el layout «Sello descentrado» indicados en la ficha sí se admiten tal como se describen.');
  // 7) tipografía asignada (grotesca) vs «ninguno es una sans gruesa genérica»
  o = o.split('ninguno es una sans gruesa genérica').join('ninguno es una sans gruesa genérica (la tipografía asignada a la ficha manda y se talla con el material del dibujo)');
  // 8) riqueza sobria vs 3 a 5 elementos de apoyo (por ficha)
  o = o.split('\n### 01').map(function (sec) {
    return sec.indexOf('RIQUEZA: sobria') !== -1 ? sec.split('De 3 a 5 elementos de apoyo').join('De 1 a 3 elementos de apoyo (riqueza sobria)') : sec;
  }).join('\n### 01');
  // 9) «no añadas objetos nuevos» vs elementos de apoyo en capas; volumen/perspectiva vs estilos planos
  o = o.split('no añadas objetos nuevos para enriquecerlo.').join('no añadas objetos nuevos para enriquecerlo (salvo los elementos de apoyo de la composición en capas, si aplica).');
  o = o.split('(partes, proporciones, volumen, perspectiva)').join('(partes, proporciones; volumen y perspectiva solo si el estilo los usa: en estilos planos el detalle va en formas y tintas planas)');
  // 10) «fondo liso» vs «lo del fondo apenas asoma»
  o = o.split('lo del fondo apenas asoma').join('lo de atrás (elementos del propio dibujo, nunca escenario ni fondo ambiental) apenas asoma');
  return o;
}

/* FORMATO COMPACTO (opcional, apagado por defecto; se activa con MOTOR_STATE.fmtCompacto o con ?compacto=1 en la URL).
   Las reglas idénticas en 01A, 01B y 01C se escriben UNA vez en «REGLAS COMUNES» y cada ficha solo las nombra.
   _splitPrompt copia ese bloque a la parte 2 para que «Copiar parte 1/2» siga siendo autosuficiente. */
function _compactoActivo() {
  try { if (MOTOR_STATE && MOTOR_STATE.fmtCompacto) return true; } catch (e) { /* sin estado */ }
  try { return typeof location !== 'undefined' && /[?&]compacto=1/.test(String(location.search || '')); } catch (e) { return false; }
}
function _compactarReglas(o) {
  if (!o || o.indexOf('=== REGLAS COMUNES') !== -1) return o;
  const secs = o.split('\n### 01');
  if (secs.length !== 4) return o;
  const lineasDe = function (sec) { return sec.split('\n').filter(function (l) { return l.length >= 300; }); };
  const A = lineasDe(secs[1]), B = lineasDe(secs[2]), C = lineasDe(secs[3]);
  const comunes = A.filter(function (l, i) { return A.indexOf(l) === i && B.indexOf(l) !== -1 && C.indexOf(l) !== -1; });
  if (!comunes.length) return o;
  const nombre = function (l) { const m = l.match(/^([A-ZÁÉÍÓÚÑ0-9 +\/()'«».,-]{6,60}?):/); return m ? m[1].trim() : l.slice(0, 30); };
  const aviso = 'REGLAS COMUNES APLICABLES A ESTA FICHA (idénticas en 01A, 01B y 01C; ver bloque «REGLAS COMUNES» del encabezado): ' + comunes.map(nombre).join(' · ') + '.';
  const bloque = '=== REGLAS COMUNES A 01A · 01B · 01C (valen igual en cada ficha) ===\n' + comunes.join('\n') + '\n=== FIN REGLAS COMUNES ===\n';
  const limpia = function (sec) {
    let puesto = false;
    return sec.split('\n').map(function (l) {
      if (comunes.indexOf(l) === -1) return l;
      if (puesto) return null; puesto = true; return aviso;
    }).filter(function (l) { return l !== null; }).join('\n');
  };
  return secs[0].replace(/\n*$/, '\n') + bloque + '\n### 01' + secs.slice(1).map(limpia).join('\n### 01');
}

/* ENCUADRE POR COLUMNA: sin un punto de vista propio, la IA de imagen dibuja tres veces lo mismo.
   Las composiciones de calle ya describen su dibujo: solo las de letra gigante añaden encuadre. */
const ENCUADRES_COLUMNA = [
  'primer plano: la cabeza o la parte más reconocible del protagonista llena el área y el resto queda fuera; lo que lo acompaña asoma detrás, pequeño',
  'cuerpo entero en acción: el protagonista completo, haciendo algo, con lo que lo acompaña a una escala que deje ver la situación',
  'visto desde abajo (contrapicado): el protagonista se ve enorme y en escorzo, con lo que lo acompaña alrededor o a sus pies'
];
const _PIDE_ENCUADRE = /primer[ií]simo|primer plano|cuerpo entero|medio cuerpo|de espaldas|de perfil|de frente|desde (arriba|abajo)|contrapicado|picado|vista a[eé]rea|retrato|rostro|close[- ]?up|full body|from (behind|above|below)|side view|portrait|headshot/i;
function _encuadreColumna(v, i) {
  if (v.jerarquiaVisual === 'SOLO_TEXTO' || MOTOR_STATE.designMode === 'patron' || MOTOR_STATE.workflowMode === 'variation') return '';
  const escena = _motivoUsuarioDe(['A', 'B', 'C'][i]);
  if (_PIDE_ENCUADRE.test([MOTOR_STATE.concept, MOTOR_STATE.message, MOTOR_STATE.support, escena].join(' '))) return '';
  const calle = _composicionCalle(v.layout);
  if (calle && !calle.encuadre) return '';
  const base = calle ? calle.encuadre : ENCUADRES_COLUMNA[(i + (Number(MOTOR_STATE._generationCounter) || 0)) % 3];
  const chico = /GORRA|FUNDA|STICKER|MUG/.test(MOTOR_STATE.product) ? '; pocas piezas y grandes' : '';
  return 'ENCUADRE DEL DIBUJO: ' + base + chico + '. Es de esta columna: las otras dos usan otro punto de vista.'
    + (escena ? ' La escena escrita dice quién está y qué pasa, no la pose ni el ángulo: acomoda cuerpos, cabezas y manos como lo pida este encuadre, sin copiar la postura de las otras columnas.' : '') + '\n';
}

function formatPrompt(result) {
  if (!result || !result.set) return '';
  if (!_lastResultMatchesContext(result)) return '';
  const contractCheck = _validateCreativeContract(result.set, _resolveLocks() || {});
  if (!contractCheck.ok) return '';
  if (resolveEngineForMarket(MOTOR_STATE.market).status !== 'resolved') return '';
  const set = result.set;
  const seriesAnchor = String(set.seriesAnchor || '').trim();
  const dense = MOTOR_STATE.fmtDense;
  const isVar = MOTOR_STATE.workflowMode === 'variation';
  const isGospelES = MOTOR_STATE.market === 'gospel_es';
  const isGospelEN = MOTOR_STATE.market === 'gospel_en';
  const isGospel = isGospelES || isGospelEN;
  const isSecular = isSecularMarket();

  // Directivas de idioma y cultura
  let langDir = '';
  if (typeof getLanguageDirective === 'function') {
    langDir = getLanguageDirective(MOTOR_STATE.market, MOTOR_STATE.language);
  }
  if (isGospelES) {
    langDir = 'español natural actual: ortografía y acentuación correctas, sintaxis idiomática y vocabulario claro; no traducir literalmente del inglés ni introducir regionalismos no solicitados.';
  }
  let cultDir = '';
  if (typeof getCulturalDirective === 'function') {
    cultDir = getCulturalDirective(MOTOR_STATE.market);
  }
  let legalDir = '';
  if (typeof getLegalDirective === 'function') {
    legalDir = getLegalDirective(MOTOR_STATE.market, MOTOR_STATE.marketplace);
  }

  // Product-specific rules
  let productRule = _PRODUCT_RULES[MOTOR_STATE.product] || '';
  if (MOTOR_STATE.product === 'GORRA') {
    const capRules = {
      auto: 'GORRA · AUTO: cada ficha trae su técnica en «TÉCNICA DE LA GORRA»; diseña para sacarle partido a esa técnica y muéstrala en el mockup.',
      bordado: 'GORRA · BORDADO: esta técnica es obligatoria en las tres. Masas conectadas y hasta 6 hilos; cada ficha dice si va plano o en relieve, nunca los dos en la misma zona; sin degradados.',
      parche: 'GORRA · PARCHE: esta técnica es obligatoria en las tres. El contorno del parche es parte del diseño (silueta, hexágono, borde roto); aprovecha que admite más piezas y color que el bordado directo. El tipo de parche lo dice cada ficha; medidas, según el proveedor.',
      impresion: 'GORRA · IMPRESIÓN DIRECTA: esta técnica es obligatoria en las tres. Aprovecha el color pleno, la trama gruesa y el detalle, con contorno y negro que aguanten la curva del panel; visera y laterales quedan libres.'
    };
    productRule += ' ' + (capRules[_familiaGorra()] || capRules.auto);
  }
  const mockupRule = typeof getMockupRule === 'function' ? getMockupRule(MOTOR_STATE.product) : '';
  const selectedPrintMethod = MOTOR_STATE.product === 'GORRA' ? _familiaGorra() : MOTOR_STATE.printMethod;
  const printPrepRule = typeof getPrintPrepRule === 'function' ? getPrintPrepRule(MOTOR_STATE.product, selectedPrintMethod) : '';
  const printMethodLabels = typeof PRINT_METHOD_LABELS !== 'undefined' ? PRINT_METHOD_LABELS : {};
  const printMethodName = MOTOR_STATE.product === 'GORRA' && selectedPrintMethod === 'auto'
    ? 'Auto: elegir técnica por dirección (bordado / parche / impresión)'
    : (printMethodLabels[selectedPrintMethod] || printMethodLabels.auto || 'Auto');
  const isPatron = _isPatternModeActive();
  const tplActive = _activeTemplateSafe();
  const explorationBrief = MOTOR_STATE.workflowMode === 'explore' ? (MOTOR_STATE.explorationBrief || _resolveExplorationBrief()) : null;
  const promptConcept = String((explorationBrief && explorationBrief.concept) || MOTOR_STATE.concept || '').trim() || '—';
  const promptMessage = String(MOTOR_STATE.message || '').trim() || '—';
  const typedMessage = String(MOTOR_STATE.message || '').trim();
  const isExplore = MOTOR_STATE.workflowMode === 'explore';
  const contactDNA = !isVar && !isPatron && !isExplore;
  const contactSymbol = contactDNA && set.A ? String(set.A.objeto || '').trim() : '';
  const contactSymbolGuide = contactDNA && set.A ? String(set.A.guiaSimbolo || '').trim() : '';
  const contactFunction = contactDNA && set.A ? String(set.A.funcionSimbolica || '').trim() : '';
  const contactMainText = String(MOTOR_STATE.message || '').trim().replace(/\s+/g, ' ');
  const contactSupportText = String(MOTOR_STATE.support || '').trim().replace(/\s+/g, ' ');
  /* El concepto es lo que se DIBUJA, nunca la frase impresa: sin mensaje escrito, la IA propone una sola frase
     (idéntica en A/B/C). Antes un concepto corto se imprimía como rótulo y contradecía «EL CONCEPTO NO ES TEXTO DEL ARTE». */
  const sharedDerivedCopy = '';
  /* En explore sin mensaje, el motor fija UNA frase literal compartida para
     A/B/C (no delega inventarla a la IA de imagen, que no puede coordinarla). */
  const sharedExploreCopy = (isExplore && !String(MOTOR_STATE.message || '').trim())
    ? sharedDerivedCopy
    : '';
  const activeDomain = dominioEfectivo();
  let promptFamilyId = null;
  if (isGospelMarket()) promptFamilyId = activeDomain || null;
  else promptFamilyId = (explorationBrief && explorationBrief.familyId) || subnicheForDominio(activeDomain)
    || (_marketSubnicheIds().indexOf(activeDomain) !== -1 ? activeDomain : effectiveSubniche() || (MOTOR_STATE.subniche !== 'auto' ? MOTOR_STATE.subniche : null));
  let promptFamily = promptFamilyId && typeof getSubnicheLabel === 'function'
    ? getSubnicheLabel(promptFamilyId, MOTOR_STATE.market)
    : (promptFamilyId || 'Auto: inferir del concepto/mensaje y mantener en A/B/C');
  if (isGospelMarket() && promptFamilyId && typeof getDominiosGospel === 'function') {
    const gospelFamilies = getDominiosGospel(MOTOR_STATE.market) || {};
    if (gospelFamilies[promptFamilyId] && gospelFamilies[promptFamilyId].label) promptFamily = gospelFamilies[promptFamilyId].label;
  }
  let o = '';
  if (isVar) {
    const image = MOTOR_STATE.imageReference;
    const analysis = MOTOR_STATE.imageAnalysis;
    const hasAnalysis = !!(image && analysis);
    o += '/VARIATION - TRES DIRECCIONES NUEVAS (01A · 01B · 01C)\n';
    o += 'MODO: variacion guiada | MERCADO: ' + MOTOR_STATE.market + ' | PRODUCTO: ' + MOTOR_STATE.product + ' | SERIE: ' + (MOTOR_STATE.serie || '—') + '\n';
    o += 'ESTILOS: ' + K.map(function (k) { return N[K.indexOf(k)] + ' ' + set[k].estilo; }).join(' · ') + '\n';
    o += 'CONCEPTO: ' + promptConcept + ' | MENSAJE: ' + promptMessage + '\n';
    if (hasAnalysis) {
      o += 'REFERENCIA: imagen analizada en el generador. Este texto no contiene el archivo: adjuntalo tambien en la IA de imagen. No inventes detalles ausentes del analisis.\n';
      o += 'ANALISIS CONFIRMADO: concepto ' + (analysis.concepto || 'sin dato') + '; texto visible ' + (analysis.mensaje_visible || 'no detectado') + '; apoyo sugerido ' + (analysis.frase_apoyo_sugerida || 'ninguno') + '; simbolo ' + (analysis.simbolo_descripcion || 'sin dato') + '; funcion ' + (analysis.funcion_simbolica || 'sin dato') + '; esencia ' + (analysis.esencia_a_conservar || 'sin dato') + '.\n';
    } else if (image) {
      o += 'REFERENCIA: la imagen va adjunta en este mismo mensaje. Antes de dibujar, obsérvala TÚ y saca de ella: protagonista, idea, texto visible exacto, técnica, colores y cómo se unen dibujo y letras. Eso es el concepto y la esencia de esta tarea; donde una regla diga «concepto» o «análisis», usa lo que ves. Si no hay ninguna imagen adjunta, pídela y no inventes una.\n';
    } else {
      o += 'REFERENCIA: NO se cargo imagen. No inventes una imagen fuente. Sigue concepto, audiencia, producto, selectores y fichas; la falta de imagen no bloquea la tarea.\n';
    }
    if (MOTOR_STATE.variationOptions.esencia) o += 'ESENCIA ESCRITA POR EL USUARIO: ' + MOTOR_STATE.variationOptions.esencia + '\n';
    o += 'SELECTORES: simbolo=' + MOTOR_STATE.variationOptions.simbolo + '; color=' + MOTOR_STATE.variationOptions.paleta + '; textos=' + MOTOR_STATE.variationOptions.textos + '.\n';
    if (MOTOR_STATE.variationOptions.simbolo !== 'sustituir' && !image) {
      /* Sin imagen no hay símbolo de referencia que conservar: se reinterpreta desde el concepto (antes el texto se contradecía con «NO se cargo imagen»). */
      o += 'SIMBOLO: SIN IMAGEN DE REFERENCIA no hay símbolo que conservar; el selector «conservar» no aplica. Reinterpreta el concepto: propón para cada dirección una representación visual nueva derivada del concepto, la función simbólica y el nicho.\n';
    } else if (MOTOR_STATE.variationOptions.simbolo !== 'sustituir') {
      o += 'SIMBOLO: CONSERVAR EL ADN CONCEPTUAL, NO CALCAR LA REPRESENTACION. Mantén reconocible la categoría del símbolo/personaje, pero crea una representación gráfica nueva. No reproduzcas el mismo rostro, pose, ángulo, encuadre, silueta, marco ni distribución de la referencia. Rediseña la construcción visual y la relación con la composición; conserva solo los rasgos conceptuales necesarios para entender quién/qué es. Cada dirección debe resolverlo de forma distinta.\n';
      if (!hasAnalysis) o += 'Sin análisis confirmado, no afirmes detalles que no conoces: usa la imagen adjunta para identificar el concepto, pero construye una solución visual independiente.\n';
    } else {
      o += 'SIMBOLO: REINTERPRETACION CONCEPTUAL. Para cada dirección, propón una representación visual nueva derivada del concepto, la función simbólica y el nicho. Puede cambiar la forma del símbolo, pero cada elección debe tener una relación explicable con la intención original; no selecciones objetos arbitrarios solo porque aparecen en un banco. No copies el rostro, la pose, la silueta ni la composición distintiva de la referencia.\n';
    }
    o += 'ORIGINALIDAD VISUAL: la referencia sirve para entender la idea, no como plantilla de trazado. No hagas una versión recoloreada, un simple cambio de técnica ni una réplica con texto reemplazado. Replantea la pose/representación, el encuadre, la estructura compositiva y la integración tipográfica. Mantén el ADN conceptual, pero toma decisiones visuales independientes y diferentes entre A/B/C.\n';
    if (MOTOR_STATE.variationOptions.paleta === 'conservar' && !hasAnalysis) o += 'Si se adjunta referencia, conserva sus colores; sin imagen usa la paleta explicita de cada ficha y no afirmes que replica la original.\n';
    const copyLanguage = (MOTOR_STATE.market === 'gospel_es' || /español natural/i.test(langDir)) ? 'español natural' : 'inglés nativo';
    const msgRule = ' La frase no autoriza por sí sola a introducir objetos ni a alterar el concepto.';
    if (MOTOR_STATE.variationOptions.textos === 'conservar_palabras') {
      o += typedMessage
        ? 'TEXTOS: conservar LITERALMENTE el mensaje proporcionado «' + typedMessage + '»; no cambiar palabras, no traducir, no inventar texto.' + msgRule + '\n'
        : 'TEXTOS: conservar literalmente las frases visibles de la referencia cuando se detecten con confianza. No sustituir, completar ni inventar texto; si una frase no se lee con seguridad, omitirla.' + msgRule + '\n';
    } else if (MOTOR_STATE.variationOptions.textos === 'mismo_mensaje') {
      o += 'TEXTOS: mantener el significado, la intención y la audiencia del ' + (typedMessage ? 'mensaje proporcionado «' + typedMessage + '»' : 'mensaje de la referencia') + ', pero redactar una frase nueva y natural en ' + copyLanguage + ' para cada dirección 01A, 01B y 01C (redacción distinta permitida); no añadir mensajes secundarios, citas, versículos, datos ni afirmaciones no proporcionadas.' + msgRule + '\n';
    } else {
      o += 'TEXTOS: crear un mensaje NUEVO en ' + copyLanguage + ' desde el concepto, la familia y la audiencia (no obliga a conservar el mensaje original' + (typedMessage ? ' «' + typedMessage + '»' : '') + '). Una frase concreta por dirección. No añadir citas, versículos, datos ni afirmaciones no proporcionadas.' + msgRule + '\n';
    }
    o += 'ESQUEMAS: aplica las decisiones particulares de cada ficha.\n\n';
  } else if (isPatron) {
    o += '/PATRON REPETIDO — 3 VARIANTES DE TILE · MISMO CONCEPTO\n';
    o += 'MERCADO: ' + MOTOR_STATE.market + ' | PRODUCTO: ' + MOTOR_STATE.product + ' | SERIE: ' + (MOTOR_STATE.serie || '—') + '\n';
    o += 'CONCEPTO: ' + promptConcept + ' | MENSAJE: ' + promptMessage + '\n';
    o += 'REPETICIÓN: ' + (MOTOR_STATE.repeatType || 'medio salto') + ' | CADA VARIANTE ES UN TILE DISTINTO DEL MISMO CONCEPTO\n\n';
  } else if (isExplore) {
    const brief = explorationBrief || _resolveExplorationBrief();
    const familyLabel = brief.familyLabel || promptFamily;
    const conceptAnchor = String(brief.concept || '').trim();
    o += '/EXPLORACIÓN — 3 DIRECCIONES DEL MISMO CONCEPTO\n';
    o += 'MERCADO: ' + MOTOR_STATE.market + ' | PRODUCTO: ' + MOTOR_STATE.product + '\n';
    const exploreMessage = String(MOTOR_STATE.message || '').trim();
    const exploreCopy = exploreMessage || sharedExploreCopy || ((isGospel || isSecular) ? _PROPONER_FRASE : 'propón copy breve');
    o += 'CONCEPTO: ' + (conceptAnchor || 'CONCEPTO NO PROPORCIONADO: es modo explorar; propón tú una idea concreta y original dentro de la familia, audiencia y producto seleccionados (composición, motivo y mensaje)') + ' | MENSAJE EXACTO: ' + exploreCopy + '\n';
    o += 'FAMILIA: ' + familyLabel + '. Si es orientativa, no la conviertas en tema; manda el concepto.\n';
    o += 'CONTRATO CREATIVO: conserva concepto, familia, función y mensaje. La relación del motivo con la idea debe poder explicarse; usa metáforas visuales, no una traducción palabra por palabra. Si el banco no ofrece un motivo compatible, deriva una propuesta desde concepto y mensaje y señala la incertidumbre. ';
    o += 'Elementos autorizados: solo los nombrados en el concepto y los imprescindibles para representarlos; no añadas sol, flores, aves, montañas, marcos ornamentales ni motivos secundarios si no se solicitan.' + _excepcionCapas() + ' HEAVY: masas/contraste; SOFT: aire/formas abiertas; MODERN: geometría/síntesis. A/B/C deben cambiar de verdad encuadre, silueta global, distribución de masas, estructura tipográfica y relación texto-imagen; no basta recolorear ni cambiar técnica. Respeta el estilo seleccionado.\n\n';
  } else {
    o += '/CONTACTSHEET — 3 DIRECCIONES · MISMO CONCEPTO · NADA CLONADO\n';
    o += 'MERCADO: ' + MOTOR_STATE.market + ' | PRODUCTO: ' + MOTOR_STATE.product + ' | SERIE: ' + (MOTOR_STATE.serie || '—') + '\n';
    o += 'CONCEPTO: ' + promptConcept + ' | MENSAJE: ' + promptMessage + '\n';
    if (contactDNA) {
      const semanticSet = set.semantic || null;
      const semanticAbstract = semanticSet && semanticSet.type === 'abstract_or_verbal';
      const semanticAnchor = String((semanticSet && (semanticSet.namedObject || semanticSet.anchor)) || contactSymbol || '').trim();
      const semanticLabel = semanticAbstract ? 'representación autorizada del concepto' : 'símbolo/objeto autorizado';
      const supportLiteral = contactSupportText
        ? 'apoyo literal «' + contactSupportText + '»'
        : 'apoyo: NINGUNO; no imprimir ningún texto secundario';
      const hasSoloText = K.some(k => set[k].jerarquiaVisual === 'SOLO_TEXTO');
      const adnSoloTexto = !semanticAbstract
        ? 'ADN IGUAL EN A/B/C: concepto y mensaje literal; el símbolo se conserva solo en las tarjetas cuya jerarquía admite objeto. SOLO_TEXTO es exclusivamente tipografía y no representa el símbolo. ' + supportLiteral + '\n'
        : 'ADN IGUAL EN A/B/C: concepto y mensaje literal; ' + semanticLabel + ' visible solo en las fichas cuya jerarquía admite motivo no tipográfico. SOLO_TEXTO es exclusivamente tipografía y no representa ' + semanticLabel + '. ' + supportLiteral + '\n';
      o += hasSoloText
        ? adnSoloTexto
        : 'ADN IGUAL EN A/B/C: ' + semanticLabel + ' «' + (semanticAnchor || 'derivado del concepto') + '» · mensaje literal «' + (contactMainText || 'NINGUNO; no imprimir texto') + '» · ' + supportLiteral + ' · función «' + (contactFunction || 'una misma función') + '»\n';
      if (contactSymbolGuide) o += 'LECTURA CONSTANTE ' + (semanticAbstract ? 'DE LA REPRESENTACIÓN' : 'DEL SÍMBOLO') + ': ' + contactSymbolGuide + '\n';
      o += ('ORDEN FIJO DE TRATAMIENTOS: 01A HEAVY · 01B SOFT · 01C MODERN. Cada tratamiento gobierna composición, jerarquía, tipografía, contraste, densidad y formas; el estilo artístico lo ejecuta sin contradecirlo.\n\n').replace('01A HEAVY · 01B SOFT · 01C MODERN', K.map(function (kk, ii) { return N[ii] + ' ' + _treatmentKey((set[kk] && set[kk].tratamiento) || _CONTACT_TREATMENT_ORDER[kk]); }).join(' · '));
    } else {
      o += 'ADN IGUAL EN A/B/C: concepto · mensaje · dominio · función simbólica · intención emocional\n\n';
    }
  }

  const activeAestheticPreference = typeof getAestheticPreferenceProfile === 'function'
    ? getAestheticPreferenceProfile(MOTOR_STATE.aestheticPreference)
    : null;
  if (activeAestheticPreference) {
    o += 'PREFERENCIA ESTÉTICA INDEPENDIENTE: ' + activeAestheticPreference.label + '. Intensidad ' + activeAestheticPreference.intensity + '; complejidad ' + activeAestheticPreference.complexity + '.\n';
    o += 'Estilos preferidos: ' + (activeAestheticPreference.stylePreferred || []).join(', ') + '. Secundarios: ' + (activeAestheticPreference.styleSecondary || []).join(', ') + '. Menos adecuados: ' + (activeAestheticPreference.styleAvoid || []).join(', ') + '.\n';
    o += 'Jerarquías preferidas: ' + (activeAestheticPreference.hierarchyPref || []).join(', ') + '; layouts preferidos: ' + (activeAestheticPreference.layoutPref || []).join(', ') + '; densidades: ' + (activeAestheticPreference.densityPref || []).join(', ') + '; tratamientos: ' + (activeAestheticPreference.treatmentPref || []).join(', ') + '.\n';
    o += 'La preferencia estética es un sesgo flexible, independiente de edad/género y no una lista de prohibiciones. Mantén locks y compatibilidad real de producto; explora fuera de la preferencia cuando el concepto, mercado o producto lo justifiquen. No cambies el estilo fijado en cada ficha.\n\n';
  }

  o += 'CONTRATO DE ESTILO POR FICHA (INMUTABLE):\n';
  o += K.map(function (k, i) {
    return N[i] + ': estilo «' + set[k].estilo + '» · jerarquía ' + set[k].jerarquiaVisual + ' · tratamiento ' + set[k].tratamiento + ' — fijos; prohibido cambiarlos, fusionarlos o sustituirlos.';
  }).join('\n') + '\n';
  o += 'BLOQUEO DE ESTILO (SERIE): el estilo asignado a cada ficha es inmutable. Ninguna petición temática o de familia autoriza a cambiar de estilo, saltear el asignado ni redibujar en otro lenguaje visual; si un rasgo del estilo choca con el contrato de elementos, se elimina ese rasgo, nunca el estilo. HEAVY/SOFT/MODERN solo modulan composición, contraste y densidad; nunca sustituyen ni reetiquetan el estilo.\n\n';

  if (!isExplore) {
    o += 'NICHO/FAMILIA: ' + promptFamily + '\n';
    o += contactDNA
      ? (function () {
          var s = set.semantic || null;
          var abstract = s && s.type === 'abstract_or_verbal';
          var label = abstract ? 'representación autorizada del concepto' : 'símbolo/objeto autorizado';
          var value = String((s && (s.namedObject || s.anchor)) || contactSymbol || 'idea central').trim();
          return 'ANCLA: misma ' + label + ' «' + value + '», mensaje y función en A/B/C; variar su tratamiento visual, tipografía, composición y jerarquía.\n';
        })()
      : 'ANCLA: mismo nicho/concepto en A/B/C; variar expresión. SOLO_TEXTO: nombrar el nicho en el texto.\n';
    o += 'CONTRATO CREATIVO: conserva concepto, familia, función y mensaje; no inventes objetos, datos ni texto. Si falta un dato, omítelo.\n';
    o += 'DIRECCIÓN: el estilo artístico define el lenguaje visual; HEAVY/SOFT/MODERN modifican composición y jerarquía sin borrar ese estilo. No mezcles instrucciones incompatibles.\n';
    o += 'A/B/C: misma identidad semántica, soluciones distintas en composición, silueta, tipografía y relación texto-imagen; no basta recolorear o cambiar textura.\n';
  o += 'DIVERSIDAD DE MOTIVO: A/B/C conservan el mismo concepto y ancla semántica, pero no deben repetir el mismo cliché o motivo gráfico. Cada ficha aplica su ruta visual exclusiva; la ruta modifica la representación, no sustituye el concepto. Un recurso habitual de un estilo (por ejemplo, olas, flores, flechas, montañas o estrellas) no queda autorizado por el estilo: solo se usa si está nombrado o se deriva directamente del significado literal del concepto. No inventar escenas ni objetos físicos nuevos.\n';
  }
  if (isVar) {
    const _profileHints = {
      HEAVY: 'masas compactas, contorno grueso, contraste alto',
      SOFT: 'formas abiertas, aire y transiciones suaves',
      MODERN: 'geometría limpia, retícula y asimetría controlada'
    };
    const _varProfiles = K.map(function (k, i) {
      const pk = set[k].perfilEstructural || _treatmentKey(set[k].tratamiento);
      return N[i] + '/' + pk + ': ' + (_profileHints[pk] || 'perfil estructural fijo');
    }).join('. ');
    o += 'VARIACIÓN: usa la referencia solo para concepto y datos visibles; no copies su composición, silueta, pose, rostro, encuadre ni jerarquía. No añadas objetos ni datos. ' + _varProfiles + '. Cambia layout, silueta y arquitectura tipográfica en cada dirección; el estilo elegido se conserva sin anular el perfil. El copy solo sigue el selector de texto. Si dos diseños parecen la misma imagen recoloreada, replantea su estructura.\n';
  }
  if (isVar && MOTOR_STATE.imageReference) {
    const symbolMode = String(MOTOR_STATE.variationOptions.simbolo || 'sustituir');
    const textMode = String(MOTOR_STATE.variationOptions.textos || 'conservar_palabras');
    const paletteMode = String(MOTOR_STATE.variationOptions.paleta || 'renovar');
    o += 'SELECTORES DE VARIACIÓN — OBLIGATORIOS, NO INFERIDOS: ';
    o += 'SÍMBOLO=' + symbolMode + '; ';
    if (symbolMode === 'conservar' || symbolMode === 'mantener') {
      o += 'conserva el símbolo principal reconocible de la referencia; no lo sustituyas. ';
    } else if (symbolMode === 'reinterpretar') {
      o += 'conserva el mismo símbolo/objeto, pero redibújalo con una forma y construcción visual distintas; no copies sus contornos exactos. ';
    } else {
      o += 'sustituye únicamente el símbolo principal por uno nuevo directamente derivado del concepto autorizado; no agregues objetos secundarios ni cambies el mensaje. ';
    }
    o += 'TEXTO=' + textMode + '; ';
    if (textMode === 'conservar_palabras') {
      o += (typedMessage
        ? 'conserva LITERALMENTE el mensaje proporcionado «' + typedMessage + '»; no reescribas, traduzcas ni inventes texto. '
        : 'transcribe y conserva exactamente las palabras legibles de la imagen; no reescribas, traduzcas ni inventes texto. Si una palabra no puede leerse con seguridad, omítela. ');
    } else if (textMode === 'mismo_mensaje') {
      o += 'conserva el significado, la intención y la audiencia' + (typedMessage ? ' del mensaje «' + typedMessage + '»' : '') + ', pero redacta una frase nueva y exacta en el idioma del mercado; no añadas datos ni afirmaciones. ';
    } else if (textMode === 'nuevo_texto') {
      o += 'crea un copy nuevo, breve y pertinente al concepto, la familia y el mercado; no inventes datos, nombres, fechas ni citas. ';
    } else if (textMode === 'sin_texto') {
      o += 'elimina el texto del arte; no generes letras, números ni microtexto. ';
    } else {
      o += 'respeta literalmente la configuración de texto elegida y no inventes palabras. ';
    }
    o += 'PALETA=' + paletteMode + '; ';
    if (paletteMode === 'conservar') {
      o += 'mantén los colores dominantes de la referencia, ajustando solo contraste necesario para legibilidad. ';
    } else {
      o += 'cambia de forma visible la paleta respecto a la referencia; usa la paleta indicada en cada ficha y no recuperes automáticamente los colores originales. ';
    }
    o += 'VARIACIÓN VISUAL REAL: crea una nueva solución gráfica basada en la referencia, no una copia ni una limpieza de la misma. Cambia obligatoriamente composición, silueta global, encuadre, distribución de masas y jerarquía tipográfica. Conserva solo los elementos que exigen los selectores. No basta recolorear, cambiar textura, añadir borde ni aplicar filtro. No inventes objetos, texto, datos o símbolos fuera de las reglas anteriores.\n';
  }
  if (isGospel) {
    if (isVar) {
      o += 'COPY: en variación, el selector TEXTOS es la única autoridad: conservar, reformular, crear o eliminar texto exactamente según la opción elegida; ninguna regla general puede contradecirlo.\n';
    } else if (isPatron) {
      o += 'COPY: conserva solo el mensaje explícito del usuario; si está vacío, no inventes texto para el patrón.\n';
    } else if (isExplore) {
      o += sharedExploreCopy
        ? 'COPY CANÓNICO: «' + sharedExploreCopy + '». Repetirlo literalmente en A/B/C cuando la jerarquía admita texto; SOLO_OBJETO permanece sin letras.\n'
        : (typedMessage
          ? 'COPY: conserva literalmente el mensaje del usuario: «' + typedMessage + '». Es el copy principal autorizado; repítelo igual en A/B/C donde la jerarquía admita texto; SOLO_OBJETO permanece sin letras.\n'
          : 'COPY: ' + _PROPONER_FRASE + '.' + _reglaBiblica() + '\n');
    } else if (contactDNA) {
      o += contactMainText
        ? 'COPY: conservar literalmente «' + contactMainText + '»; apoyo: ' + (contactSupportText ? 'literal «' + contactSupportText + '»' : _PROPONER_APOYO) + '; no añadir ningún otro mensaje.\n'
        : (sharedDerivedCopy
          ? 'COPY CANÓNICO: «' + sharedDerivedCopy + '». Es la única frase automática y debe ser idéntica en A/B/C donde la jerarquía admita texto.\n'
          : 'COPY: ' + _PROPONER_FRASE + '.' + _reglaBiblica() + '\n');
    }
    if (!isVar && !isPatron) o += _directivaTextosIA(!!(typedMessage || sharedDerivedCopy), !!contactSupportText);
    o += 'La frase no autoriza por sí sola a introducir objetos ni a alterar el concepto.\n';
  } else if (isSecular) {
    o += sharedDerivedCopy
      ? 'COPY CANÓNICO SECULAR: «' + sharedDerivedCopy + '». Usar exactamente esta frase en A/B/C; ' + (contactSupportText ? 'como apoyo solo «' + contactSupportText + '», escrito por el usuario; ' : '') + 'no inventar versiones, apoyos, sellos, citas, cifras ni microtexto.\n'
      : (typedMessage
        ? 'COPY: conserva literalmente el mensaje del usuario: «' + typedMessage + '». Única frase principal autorizada, idéntica en A/B/C; no la reescribas ni inventes otra. Apoyo y microtexto solo según TEXTOS; sin citas ni cifras inventadas.\n'
        : 'COPY: ' + _PROPONER_FRASE + '.\n');
    o += _directivaTextosIA(!!(typedMessage || sharedDerivedCopy), !!contactSupportText);
    o += 'La frase no autoriza por sí sola a introducir objetos ni a alterar el concepto.\n';
  } else {
    o += 'COPY: conserva literalmente el texto proporcionado. Si no hay texto fijado y se permite copy, escribe el texto final exacto en el idioma del mercado; sin placeholders ni microtexto. La frase no autoriza por sí sola a introducir objetos ni a alterar el concepto.\n';
  }
  if (contactDNA) {
    o += 'CONTRATO DE COPY A/B/C: mensaje principal literal «' + (contactMainText || 'NINGUNO') + '»; apoyo: ' + (contactSupportText ? 'literal «' + contactSupportText + '»' : _PROPONER_APOYO) + '. No añadir ningún otro texto, versículo, referencia bíblica, lema, cita, firma, sello ni subtítulo fuera de lo que este prompt pide proponer (apoyo y microtexto, ver TEXTOS QUE PROPONE LA IA). Los nombres de estilo, jerarquía, tratamiento, audiencia o ficha no son texto imprimible.\n';
  }
  /* El concepto es una idea para traducir a imagen; la IA de imagen no debe escribirlo. */
  const _conceptoTexto = String(MOTOR_STATE.concept || '').trim().replace(/\s+/g, ' ');
  if (_conceptoTexto) {
    const _igual = function (x) { return _citasEnIdioma(String(x || '').trim()).toLowerCase(); };
    const _citaPedida = [MOTOR_STATE.message, MOTOR_STATE.support].concat(_microPermitido() ? String(MOTOR_STATE.microtextos || '').split('|') : [])
      .some(function (x) { return _igual(x) === _igual(_conceptoTexto); });
    o += 'EL CONCEPTO NO ES TEXTO DEL ARTE' + (_citaPedida ? ' (única excepción: «' + _conceptoTexto + '», que el usuario pidió escribir; va una sola vez, donde lo indican los bloques COPY o TEXTOS)' : '') + ': «' + _conceptoTexto + '» es la idea que se traduce a imagen (forma, símbolo, composición). No lo escribas, no lo parafrasees ni lo uses como rótulo, título o subtítulo dentro del arte ni de los mockups. El texto que puede aparecer en el arte es el del bloque COPY y, cuando el bloque TEXTOS lo indique, lo que propone la IA (frase, apoyo y microtexto).\n';
  }
  o += 'SALIDA: produce solo el arte solicitado y los mockups indicados. No añadas paneles explicativos, objetos decorativos, logotipos, firmas ni texto no solicitado. Los adornos no solicitados cuentan como objetos inventados, aunque sean habituales en el estilo. Prohibido pintar códigos de ficha (01A/01B/01C), nombres de estilo, jerarquía, tratamiento o audiencia DENTRO de los dibujos, estampados y mockups: separa las tres direcciones solo con división limpia, sin cabeceras, banners ni etiquetas pintadas en el arte. Los rótulos de ficha viven solo en este texto y, en la hoja de presentación, únicamente como encabezados editoriales de columna (ver PRESENTACIÓN), nunca dentro de un estampado. ' + _fondoArteDirectiva() + ' Si la hoja completa no cabe en una sola imagen, entrega por prioridad: 1) los tres estampados frontales, 2) los mockups por columna, 3) los colores rotulados, 4) detalles de impresión y paleta; mejor un parcial limpio que columnas incompletas o texto deforme.\n';
  o += 'REGLAS INQUEBRANTABLES:\n';
  if (result.objectConflicts && result.objectConflicts.length) {
    const missingConcept = result.objectConflicts.some(function (message) {
      return /Falta el concepto principal/i.test(String(message || ''));
    });
    if (missingConcept) {
      o += 'AVISO CONCEPTO AUSENTE: ' + result.objectConflicts.join(' ') + ' El motivo visual queda sin resolver. No selecciones objetos del banco, no inventes un símbolo y no presentes A/B/C como artes definitivos hasta que se complete el concepto.\n';
    } else {
      o += 'AVISO OBJETO (conflicto): ' + result.objectConflicts.join(' ') + ' El motivo provisional de la serie debe revisarse con el usuario antes de producir definitivos; integra ese motivo de forma coherente con el concepto y no añadas objetos ajenos ni inventes un motivo propio.\n';
    }
  }
  /* La marca permanece aislada en estado/memoria, pero su nombre no se envía
     al generador: es metadato interno que puede convertirse en un logo no pedido. */
  o += 'CONTEXTO DE MARCA: metadato interno únicamente. No representar nombres de marca, logotipos, wordmarks, firmas ni etiquetas comerciales salvo que formen parte literal del mensaje autorizado. Mantener aisladas la identidad visual, memoria, preferencias y territorios de cada marca.\n';
  if (langDir) o += 'IDIOMA: ' + langDir + '\n';
  if (MOTOR_STATE.market === 'colombia') o += _contextoColombia();
  const conceptoEscrito = String(MOTOR_STATE.concept || '').trim();
  const fichasPropias = isVar ? [] : ['A', 'B', 'C'].filter(function (k) { return !!_motivoUsuarioDe(k); });
  const fichasSoloTexto = ['A', 'B', 'C'].filter(function (k) { return set && set[k] && set[k].jerarquiaVisual === 'SOLO_TEXTO'; });
  const notaFichas = (fichasPropias.length ? ' En la ficha ' + fichasPropias.join(', ') + ' el MOTIVO ESCRITO POR EL USUARIO manda: dibuja ese motivo.' : '')
    + (fichasSoloTexto.length ? ' La ficha ' + fichasSoloTexto.join(', ') + ' es SOLO_TEXTO: no lleva dibujo.' : '');
  if (_conceptoSoloCita(conceptoEscrito)) o += 'CONCEPTO BÍBLICO: «' + conceptoEscrito + '» es una referencia, no un objeto ni una frase para escribir: identifica el pasaje y dibuja lo que su contenido nombra (personas, animales, objetos, paisaje o símbolos), sin inventar hechos que no narra. ' + (_citaEscritaPorUsuario() ? 'La referencia se escribe solo donde el usuario la escribió (ver COPY y TEXTOS), en ningún otro lugar.' : (MOTOR_STATE.paraphraseTone === 'literal_corto' && !typedMessage ? 'La referencia se escribe una sola vez, pequeña, debajo de la frase.' : 'La referencia NO se escribe en ninguna parte del arte.')) + ' Trátalo como concepto concreto. Si lo que nombra es intangible (luz, verdad, vida, gracia), dibújalo con un objeto o escena concreta que lo haga visible y se entienda sin leer el texto; nunca solo con rayos, manchas o formas. En las reglas que prohíben añadir elementos no nombrados, cuenta como nombrado lo que nombra el pasaje y el objeto elegido para hacerlo visible.' + notaFichas + '\n';
  /* Con la Biblia cargada, la IA de imagen dibuja sobre el texto y no de memoria (js/biblia.js). */
  if (isGospelMarket() && typeof window !== 'undefined' && window.Biblia) {
    const _pasaje = window.Biblia.guia({ concepto: conceptoEscrito, motivos: K.map(function (k) { return (MOTOR_STATE.motivoVisualPersonalizado || {})[k]; }), espanol: MOTOR_STATE.language === 'es' || (MOTOR_STATE.language !== 'en' && MOTOR_STATE.market !== 'gospel_en'), literal: MOTOR_STATE.paraphraseTone === 'literal_corto' && !typedMessage, sinFrase: MOTOR_STATE.paraphraseTone !== 'literal_corto' && !typedMessage });
    if (_pasaje) o += _pasaje + '\n';
  }
  else if (conceptoEscrito) o += 'CÓMO LEER EL CONCEPTO: si describe una escena, personaje, animal u objeto concreto, DIBÚJALO COMPLETO tal como está escrito, con todos sus elementos; si es una idea abstracta, dale un PROTAGONISTA CONCRETO: elige un objeto, animal, planta o elemento de la naturaleza que la encarne, con una acción o un estado que cuente la idea y que se entienda sin leer el texto. La geometría, los trazos, las manchas y los rayos solo acompañan a ese protagonista; nunca son el motivo. En las reglas que prohíben añadir elementos, ese protagonista cuenta como nombrado. No inventes personas, relatos ni citas, y evita el símbolo más gastado si otro cuenta lo mismo.' + notaFichas + '\n';
  o += _reglaManoArtista();
  o += _reglaFiguraJesus();
  if (cultDir) o += 'CULTURA: ' + cultDir + '\n';
  if (legalDir) o += 'LEGAL: ' + legalDir + '\n';
  if (productRule) o += 'PRODUCTO: ' + productRule + '\n';
  if (printPrepRule) o += 'ACABADO / PREPARACION TECNICA (' + printMethodName + '): ' + printPrepRule + '\n';
  if (mockupRule) {
    const colsByAudience = _audienciaPorFicha();
    /* FIX superficie (etapa 1 multiproducto): el lenguaje del mockup debe
       corresponder a la naturaleza del producto. Un texto único imponía "el
       modelo que lleva la prenda" y "camiseta de corte y talla" a DISPLATE,
       GORRA, MUG, MOCHILA, TOTE BAG y FUNDA MÓVIL. No cambia reglas de producto,
       contratos, bancos ni umbrales: solo el envoltorio del bloque de mockup. */
    const surface = typeof getProductSurface === 'function' ? getProductSurface(MOTOR_STATE.product) : 'objeto';
    const mockupHeader = surface === 'prenda'
      ? 'REGLAS DEL MOCKUP COMERCIAL (el modelo que lleva la prenda — NO el arte estampado): '
      : (surface === 'pared'
        ? 'REGLAS DEL MOCKUP COMERCIAL (la pieza de pared en su ambiente — NO el arte): '
        : 'REGLAS DEL MOCKUP COMERCIAL (el objeto en uso o en escena — NO el arte): ');
    /* Marca elegida por el usuario: se rotula SOLO en la banda superior de la hoja,
       para saber a qué marca pertenece cada hoja. Nunca dentro del arte ni de las prendas. */
    /* Con «Auto» se rotula la marca que el motor decidió por mercado (si hay una). */
    const _marcaSel = _activeBrandId();
    const _marcaPerfil = (typeof getBrandProfile === 'function') ? getBrandProfile(_marcaSel) : null;
    let _reglaHoja = mockupRule;
    if (_marcaPerfil) {
      const _celda = 'MARCA («' + _marcaPerfil.label + '», solo como rótulo de la hoja) · SERIE (';
      if (_reglaHoja.indexOf('BANDA SUPERIOR en celdas: SERIE (') !== -1) {
        _reglaHoja = _reglaHoja.replace('BANDA SUPERIOR en celdas: SERIE (', 'BANDA SUPERIOR en celdas: ' + _celda);
        _reglaHoja += ' La MARCA «' + _marcaPerfil.label + '» es rótulo de la banda superior de la hoja; prohibido dibujarla o escribirla dentro del arte, de las prendas o de los mockups.';
      }
    }
    _reglaHoja = _reglaHoja.split('. Bajo cada encabezado: ').join('; debajo va el RÓTULO de la ficha (texto exacto más abajo). Bajo cada encabezado: ').replace(/(Rotulación editorial (?:de la HOJA )?permitida: [^.]*?), nombres de color/, '$1, rótulo de ficha, nombres de color');
    o += mockupHeader + _reglaHoja + '\n';
    /* Lo que la persona necesita leer en la imagen para comparar resultados: estilo, mano y técnica de cada ficha. */
    const _DA = typeof window !== 'undefined' ? window.DIRECCION_ARTE : null, _tecDe = function (k) { return _DA && set[k] && _DA.GORRA_TECNICA[set[k].tecnicaGorra]; };
    if (_DA && K.every(function (k) { return set[k]; })) {
      const _mh = _DA.manosDelSet(K.map(function (k) { return set[k].estilo; }), MOTOR_STATE);
      const _en = /_en$|^anglo/.test(String(MOTOR_STATE.market || '')), _T = _en ? ['Style', 'Hand', 'Technique'] : ['Estilo', 'Mano', 'Técnica'];
      o += 'RÓTULO BAJO CADA ENCABEZADO (obligatorio: una línea pequeña de la hoja, copiada letra por letra; no lo traduzcas, no lo resumas ni cambies un dato por otro; HEAVY, SOFT y MODERN no se escriben en la hoja; nunca va dentro del arte): ' + K.map(function (k, i) { return '01' + k + ' «' + _T[0] + ': ' + String(set[k].estilo).split(':')[0].trim() + (_mh[i] ? ' · ' + _T[1] + ': ' + _mh[i].corto : '') + (_tecDe(k) ? ' · ' + _T[2] + ': ' + _tecDe(k).corto : '') + '»'; }).join(' | ') + '.\n';
      /* Si las tres salen iguales no hay nada que comparar: cada mano con su seña visible y otra pose. */
      if (_mh.every(Boolean)) o += 'MANO POR COLUMNA: ' + (_mh[0].id === _mh[1].id && _mh[1].id === _mh[2].id
        ? 'la misma en las tres (' + _mh[0].corto + ': ' + _mh[0].ve + '), pero nunca el mismo dibujo recoloreado: cambia la pose, el encuadre y el lugar de las letras.'
        : 'las tres no pueden parecer del mismo dibujante ni el mismo dibujo recoloreado. Es la misma idea, con otra pose, otro encuadre y otro trazo. Se reconocen así: ' + K.map(function (k, i) { return '01' + k + ' ' + _mh[i].corto + ': ' + _mh[i].ve; }).join(' | ') + '.') + '\n';
    }
    if (K.some(_tecDe)) o += 'TÉCNICA POR COLUMNA: cada gorra se ve fabricada con la suya en los dos mockups, el acercamiento y los colores; no las resuelvas todas con hilo. ' + K.filter(_tecDe).map(function (k) { return '01' + k + ' ' + _tecDe(k).corto + ': ' + _tecDe(k).ve; }).join(' | ') + '.\n';
    if (surface === 'pared') {
      o += 'IMPORTANTE: la prohibición de figuras humanas del bloque de arte (CONTROL DE ELEMENTOS / FIGURAS HUMANAS) NO aplica a la lámina. Excepción de pared: la pieza se presenta en pared, habitación o setup, NUNCA sobre cuerpo humano ni con modelos/personas; el bloque de audiencia orienta el ambiente y la escala de presentación, no un portador.\n';
    } else {
      const mockupPerson = surface === 'prenda'
        ? ' El mockup DEBE mostrar una persona acorde a la audiencia de la columna.'
        : ' El mockup DEBE mostrar el objeto en uso o en escena, con presentación acorde a la audiencia de la columna.';
      const audienceInfantil = surface === 'prenda'
        ? 'niño o niña con apariencia inequívocamente infantil (proporciones corporales infantiles: cabeza grande, extremidades cortas; rostro y anatomía de niño, no de adulto joven; camiseta de corte y talla infantil; un adulto de baja estatura NO cumple)'
        : 'escena o referencia de escala infantil (un adulto como sustituto NO cumple)';
      const audienceFem = surface === 'prenda' ? 'mujer con corte y talla femeninos' : 'presentación acorde al perfil femenino';
      const audienceMasc = surface === 'prenda' ? 'hombre con corte y talla masculinos' : 'presentación acorde al perfil masculino';
      o += 'IMPORTANTE: la prohibición de figuras humanas del bloque de arte (CONTROL DE ELEMENTOS / FIGURAS HUMANAS) NO aplica aquí.' + mockupPerson + ' MOCKUP OBLIGATORIO POR AUDIENCIA: infantil = ' + audienceInfantil + '. femenino = ' + audienceFem + '. masculino = ' + audienceMasc + '. unisex = modelo acorde al perfil sin forzar género. Un modelo adulto en una ficha infantil invalida la hoja. Prohibido usar adultos como sustitutos.\n';
    }
    { const _fam = K.filter(function (k) { return set[k] && /famil/i.test(String(set[k].audiencia || '')); }); if (_fam.length && surface !== 'pared') o += 'FAMILIA EN EL MOCKUP: ' + _fam.map(function (k) { return '01' + k; }).join(', ').replace(/, ([^,]*)$/, ' y $1') + ': grupo familiar, al menos un adulto y un niño o niña, los dos con el producto puesto o en uso; una sola persona no cumple.\n'; }
    o += 'EJE DE COLUMNAS: ' + (colsByAudience
      ? 'las 3 columnas se encabezan por AUDIENCIA, en palabras simples del idioma del mercado.'
      : 'las 3 columnas se encabezan por FICHA (01A · 01B · 01C) con su estilo.') + '\n';
    const caras = new Set(K.map(function (k) { return set[k].cara; }));
    if (!caras.has(null) && !caras.has(undefined)) {
      o += 'CARAS DEL SET: ' + (caras.size === 1
        ? 'todas ' + (set.A.cara === 'espalda' ? 'ESPALDA' : 'FRENTE')
        : K.map(function (k) { return N[K.indexOf(k)] + ' ' + (set[k].cara === 'espalda' ? 'espalda' : 'frente'); }).join(' · '))
        + '. La hoja de presentación respeta la cara de cada columna y dibuja la vista frontal solo cuando corresponde.\n';
    }
  }
  // Template activo (banco de templates: mochila/bolso/funda). Ancla el diseño
  // a zonas reales en vez de generar a ciegas.
  if (tplActive) {
    const zones = (tplActive.zonas || []).map(function (z) {
      return z.label + ' [' + z.uso + ']';
    }).join('; ');
    o += 'TEMPLATE: ' + tplActive.nombre + ' (' + tplActive.producto + ') | ZONAS: ' + zones;
    if (tplActive.notas) o += ' | NOTAS: ' + tplActive.notas;
    o += '\n';
    if (isPatron && tplActive.imagen) o += 'REFERENCIA DE PLANTILLA: el archivo guardado en el editor no esta incluido en este texto. Adjuntalo manualmente al chat de la IA de imagen para que pueda usarlo.\n';
  }
  const _marcaLaica = (typeof getBrandProfile === 'function') && (function (bp) { return !!bp && bp.doctrine === false; })(getBrandProfile(_activeBrandId()));
  if (_marcaLaica) {
    /* Marca laica (TO BE Dept.): sin bloque doctrinal. */
  } else if (isGospelES) {
    o += 'DOCTRINA: enfoque cristocéntrico y trinitario (Padre, Hijo y Espíritu Santo), con fidelidad bíblica. Evitar prosperidad mágica, decretos, esoterismo, horóscopo y afirmaciones doctrinales no solicitadas. La identidad Gospel orienta el sentido, no obliga a insertar símbolos, personajes, escenas, lugares, pasajes, cruces, coronas ni citas. Representa el concepto que el usuario escribió; incorpora referencias bíblicas explícitas solo cuando el usuario las solicita o forman parte literal de su mensaje.\n';
  } else if (MOTOR_STATE.market === 'gospel_en') {
    o += 'DOCTRINA: Trinitario (Padre, Hijo, Espiritu Santo) y cristocentrico. La doctrina no obliga a insertar símbolos: la identidad se expresa exclusivamente con el concepto y el mensaje autorizados y con el protagonista que encarna el concepto. Prohibido prosperidad magica, decretos, angeles como centro, santos mediadores, esoterismo, horoscopo, energia. Sin region: universal; cualquier conflicto doctrinal detiene la compilación en lugar de autorizar símbolos nuevos.\n';
    o += 'FIDELIDAD DOCTRINAL GOSPEL EN: no inventes personajes bíblicos, episodios, lugares, milagros, citas, referencias de versículos ni afirmaciones doctrinales denominacionales. No conviertas una idea abstracta en una escena bíblica específica. No presentes paráfrasis como citas literales. La identidad cristiana se expresa con el concepto y el mensaje autorizados; no añadas símbolos, escenas ni objetos bíblicos no solicitados.\n';
  }
  if (MOTOR_STATE.market === 'colombia') {
    o += 'SANDBOX: solo bancos Colombia de la region ' + MOTOR_STATE.region + '. Prohibidos objetos, simbolos y frases gospel o globales en ingles. Cocina regional separada.\n';
  }
  if (MOTOR_STATE.market === 'global_en' || MOTOR_STATE.market === 'global_es') {
    o += 'SANDBOX: solo bancos globales del idioma del mercado. Prohibidos regionalismos colombianos y simbolismo gospel doctrinal.\n';
  }
  o += 'DIFERENCIA DURA: layout, tipografía, tratamiento, forma del símbolo, fondo y ARQUITECTURA TEXTUAL NUNCA se repiten entre A/B/C.\n';
  if (!isVar && !isPatron) o += _contrastBlock(set) + '\n';
  o += 'JERARQUÍA: aplica exactamente la jerarquía indicada en cada ficha; estilo y layout no pueden alterarla.\n';
  if (isPatron) {
    o += 'PATRON: cada variante es un tile sin costura visible (bordes que empatan al repetirse); motivo y fondo definidos por ficha; repetición ' + (MOTOR_STATE.repeatType || 'medio salto') + ' en toda la superficie aplicable.\n';
    o += 'TEXTO EN TILE: mínimo o nulo; si hay texto debe funcionar repetido (sin lectura lineal, sin frase que se corte entre repeticiones).\n';
  } else if (contactDNA) {
    if (contactMainText) {
      o += 'TEXTOS: conserva literalmente el mensaje principal «' + contactMainText + '». Si hay apoyo autorizado, consérvalo literalmente; si no lo hay, no inventes datos, fechas, cifras ni sellos. Legibilidad primero: letras grandes y correctas a escala real de ' + MOTOR_STATE.product + '.\n';
    } else if (isGospel) {
      o += sharedDerivedCopy
        ? 'TEXTOS: COPY CANÓNICO ÚNICO «' + sharedDerivedCopy + '». Usar exactamente esta misma frase en A/B/C, sin reescribir, traducir ni inventar apoyos' + (contactSupportText ? ' (apoyo del usuario, literal: «' + contactSupportText + '»)' : '') + '. SOLO_TEXTO usa el copy como arte tipográfico; SOLO_OBJETO no imprime ninguna letra.\n'
        : _directivaTextosIA(false, !!contactSupportText);
    } else if (isSecular) {
      o += sharedDerivedCopy
        ? 'TEXTOS: COPY CANÓNICO ÚNICO «' + sharedDerivedCopy + '». Usar literalmente la misma frase en A/B/C donde la jerarquía admita texto. No reescribir, traducir ni inventar apoyos' + (contactSupportText ? ' (apoyo del usuario, literal: «' + contactSupportText + '»)' : '') + '. SOLO_OBJETO no imprime letras.\n'
        : _directivaTextosIA(false, !!contactSupportText);
    } else {
      o += 'TEXTOS: no se proporcionó mensaje, pero NO se ha prohibido el copy. Propón para cada dirección una frase comercial original, concreta y nativa en el idioma del mercado; escribe el texto exacto final, no instrucciones ni placeholders. La jerarquía visual manda: TEXTO_DOMINANTE = frase protagonista; BALANCEADO = texto y símbolo equilibrados; OBJETO_DOMINANTE = símbolo protagonista y frase breve secundaria; SOLO_OBJETO = cero letras (sin copy). No inventes fechas, cifras, nombres propios ni afirmaciones factuales. Omite texto de apoyo si no aporta valor.\n';
    }
    o += 'COLOR: separa tinta, fondo del arte y color de la prenda; no uses el mismo color para fondo y tinta. Mantén contraste claro sobre el producto y no presentes el mockup como validación de producción.\n';
  } else {
    o += 'TEXTOS: si existe mensaje proporcionado, conservarlo literalmente y usarlo como único copy principal; no exigir tres niveles ni inventar sellos, citas ni datos; el apoyo y el microtexto siguen el bloque TEXTOS QUE PROPONE LA IA. Si no existe mensaje, proponer una sola frase principal exacta.\n';
  }
  if (!_audienciaPorFicha()) {
    const sharedAudience = set.A && set.A.audiencia ? _audienceDisplay(set.A.audiencia) : 'audiencia única seleccionada';
    const audienceIds = new Set(K.map(function (k) { return set[k].audiencia; }));
    if (audienceIds.size !== 1) {
      o += 'ERROR DE VALIDACIÓN — AUDIENCIA: la prueba exige una sola audiencia, pero A/B/C contienen perfiles diferentes. No generar esta hoja; corregir la resolución de audiencia.\n';
    } else {
      o += 'AUDIENCIA ÚNICA DEL SET: «' + sharedAudience + '». Debe mantenerse exactamente la misma audiencia en 01A, 01B y 01C. Prohibido reasignar, inferir o cambiar edad/género/perfil entre fichas. La diversidad A/B/C debe proceder de estilos, jerarquías, layouts, tipografía y composición, nunca de cambiar la audiencia.\n';
    }
  } else {
    o += 'AUDIENCIA: cada perfil debe modificar al menos dos decisiones visibles entre composición, tipografía, densidad, forma del símbolo y espacio negativo; no la representes con estereotipos ni objetos añadidos. Si al quitar el perfil el diseño no cambia de forma verificable, RECHAZAR.\n';
  }
  if (MOTOR_STATE._audienceSelectionWarning) {
    o += 'AUDIENCIA (AVISO): ' + MOTOR_STATE._audienceSelectionWarning + '\n';
  }
  if (MOTOR_STATE._audsShort && MOTOR_STATE._audsShort.faltantes) {
    o += 'AUDIENCIA (AVISO): el pool del mercado tiene menos perfiles que fichas y ' + MOTOR_STATE._audsShort.faltantes + ' ficha(s) repiten audiencia porque se agotó el pool; es un aviso válido, no bloquea la hoja.\n\n';
  } else {
    o += '\n';
  }
  o += 'PRODUCTO / UBICACION / ESCALA: ' + MOTOR_STATE.product + '; ' + (_PLACEMENT[MOTOR_STATE.product] || _PLACEMENT['CAMISETA SOFT'] || 'pecho centrado') + '; ' + ((_PRODUCT_BIAS[MOTOR_STATE.product] || {}).scale || 'escala adecuada al producto') + '\n';
  const safeMarginDirective = String(((_PRODUCT_BIAS[MOTOR_STATE.product] || {}).safeMargin) || '').trim();
  if (safeMarginDirective) o += 'MARGENES DE SEGURIDAD: ' + safeMarginDirective + '\n';
  if (MOTOR_STATE.product === 'MUG' && MOTOR_STATE.designMode !== 'patron') o += 'TAZA ENVOLVENTE: cada ficha es UNA banda horizontal (proporción 9:3.5) que rodea la taza completa. Dos puntos fuertes: el costado izquierdo (primer cuarto de la banda) lleva el protagonista y el costado derecho (último cuarto) lleva la frase grande; si la ficha no lleva texto, el derecho lleva un segundo momento o detalle del protagonista. Los une en el centro la continuidad del mismo dibujo (melena, ramas, olas, tela o trazo), sin huecos en blanco ni dos calcomanías sueltas. Los extremos junto al asa solo llevan esa continuidad. El LAYOUT y la composición de la ficha se aplican dentro de cada costado, y lo de «una sola masa compacta» vale por costado: nada de reducir el arte a un sello centrado.\n';

  /* CONTRATO TECNICO POR PRODUCTO (proporciones / composicion / area imprimible).
     Integracion del contrato tecnico (file, composition, surface). No reemplaza los
     contratos creativos existentes: solo aporta los datos tecnicos que faltan para
     controlar proporcion, composicion y escala. Los datos fisicos NO verificados se
     entregan como estado 'PENDIENTE' (nunca se inventan valores numericos). */
  const _tech = (typeof _GET_PRODUCT_TECHNICAL === 'function') ? _GET_PRODUCT_TECHNICAL(MOTOR_STATE.product) : null;
  if (_tech) {
    const _techFile = _tech.file || {};
    const _techSurface = _tech.surface || {};
    const _techComp = _tech.composition || {};
    const _techPend = Array.isArray(_tech.pendiente) ? _tech.pendiente : [];
    const _techFileBlock = (_techFile.widthCm != null) ? ('dimensionesArchivo=' + _techFile.widthCm + 'x' + _techFile.heightCm + 'cm') : '';
    const _techSurfaceBlock = (_techSurface.widthCm != null) ? ('areaImprimible=' + _techSurface.widthCm + 'x' + _techSurface.heightCm + 'cm') : '';
    const _techCompBlock = 'jerarquia=la que declara cada ficha' + (((_techComp.hierarchy || []).length > 0) ? ' (preferidas del producto: ' + _techComp.hierarchy.join('/') + ')' : '');
    let _techPendBlock = '';
    if (_techPend.length > 0) _techPendBlock = 'pendientes=' + _techPend.join('; ');
    /* Las medidas sin verificar no se escriben (la IA de imagen leia "PENDIENTE" como dato). */
    const _techPartes = [_techSurfaceBlock, _techFileBlock, _techCompBlock, (_tech.scale || ''), (_tech.safeMargin || '')].filter(function (x) { return x; });
    const _techOcup = (typeof getProductOccupancyPhrase === 'function') ? getProductOccupancyPhrase(MOTOR_STATE.product) : '';
    if (_techOcup) _techPartes.push(_techOcup);
    o += 'CONTRATO TECNICO (' + (_tech.product || MOTOR_STATE.product) + '): ' + _techPartes.join('; ');
    if (_techPendBlock) o += ' ' + _techPendBlock;
    o += '\n';
  }
  o += '\n';

  /* Territorio creativo (Arquitectura Creativa — Fase 1): cuando el usuario
     fijó un territorio concreto, se entrega como dirección creativa global al
     generador. Con 'auto' no hay inyección y el prompt se mantiene idéntico al
     comportamiento anterior. El motor no decide el territorio: solo expone el
     ya fijado por el usuario (locks > IA). */
  const _territorioDirective = _resolveTerritoryDirective(MOTOR_STATE.creativeTerritory);
  if (_territorioDirective) o += _territorioDirective + '\n';
  /* FIX 3C: sin territorio, la identidad visual del usuario sigue funcionando
     de forma independiente (no depende del territorio). */
  else if (MOTOR_STATE.visualIdentity) {
    o += 'IDENTIDAD VISUAL DEL USUARIO: ' + MOTOR_STATE.visualIdentity + '.\n';
  }
  if (isSecular) {
    const vi = _resolveVisualIdentity();
    if (vi.primary) {
      o += 'IDENTIDAD VISUAL — REGLA DE AUTORIDAD: «' + vi.primary + '». Es una restricción creativa obligatoria, no una sugerencia. Conserva sus rasgos reconocibles en las tres direcciones; no la sustituyas por códigos genéricos del estilo, la audiencia o el territorio.\n';
      const paletteFamilies = _secularPaletteFamilies(vi.primary + ' ' + vi.secondary);
      if (paletteFamilies.length) o += 'PALETA VINCULADA A IDENTIDAD: usa únicamente familias cromáticas compatibles con esta identidad: ' + paletteFamilies.join(' · ') + '. No introduzcas una familia ajena por preferencia del estilo o audiencia.\n';
      o += 'COHERENCIA DE IDENTIDAD: estilo, tratamiento y audiencia pueden adaptar la ejecución, pero no cambiar la identidad visual ni su lenguaje cromático. Si falta un dato cromático explícito, conserva la dirección de color descrita; no inventes una paleta opuesta.\n';
    }
    o += 'FIDELIDAD DEL CONCEPTO: representa el concepto indicado tal como está escrito (una escena, personaje u objeto se dibuja completo) sin convertir una idea abstracta en una escena literal. No añadas personajes, objetos, lugares, narrativas ni símbolos no solicitados. Si el concepto es abstracto, encárnalo en un protagonista concreto derivado de sus palabras (ver CÓMO LEER EL CONCEPTO).\n';
  }
  o += 'REGLAS DEL ARTE ESTAMPADO (solo el diseño impreso en la prenda; NO aplica al mockup comercial): ';
  o += 'CONTROL DE ELEMENTOS: no añadir elementos narrativos o decorativos fuera de este objeto/concepto; si un detalle no está nombrado ni es imprescindible para mostrar la acción, omitirlo. Prohibido añadir manos, brazos, personas, portadores o soportes humanos salvo que el concepto los nombre explícitamente; un verbo como «sostener» no autoriza dibujar manos. Esta prohibición se refiere exclusivamente al ARTE ESTAMPADO, no al modelo del mockup comercial.' + _excepcionCapas() + ' ';
  o += 'INTERPRETACIÓN DEL CONCEPTO: si el concepto es ambiguo o metafórico, elige la lectura más literal de sus palabras; una parte del cuerpo nombrada se dibuja solo si es imprescindible y de forma parcial/estilizada; no inventes personas, rostros ni escenas no narradas. ';
  if (isGospelES) o += 'FIDELIDAD GOSPEL ES: no conviertas una idea general o abstracta en un relato bíblico específico. No infieras personajes, pasajes, lugares, milagros, escenas ni objetos narrativos que el usuario no haya pedido. Para conceptos abstractos, usa un protagonista concreto derivado directamente del concepto (ver CÓMO LEER EL CONCEPTO); conserva el texto original como ancla. ';
  const _figurasPorFicha = K.map(function (k) {
    const v = set[k];
    return (v && v.jerarquiaVisual !== 'SOLO_TEXTO') ? _figureDirective(v.objeto) : '';
  });
  const _figurasNoVacias = _figurasPorFicha.filter(Boolean);
  const _figurasUnicas = _figurasNoVacias.length > 0 && _figurasNoVacias.every(function (t) { return t === _figurasNoVacias[0]; });
  if (_figurasUnicas) o += _figurasNoVacias[0] + ' ';
  o += 'ARQUITECTURA DOMINANTE — una sola estructura por ficha: el LAYOUT fija la ubicación y la ARQUITECTURA TEXTUAL solo define la forma del bloque tipográfico DENTRO de esa ubicación; si dos instrucciones estructurales sugieren ubicaciones distintas, prevalece el LAYOUT. La jerarquía fija tamaño, área y peso; el layout solo ubicación. Si hay conflicto, prevalece este orden.\n\n';

  const _manos = (typeof window !== 'undefined' && window.DIRECCION_ARTE) ? window.DIRECCION_ARTE.manosDelSet(K.map(function (k) { return set[k] && set[k].estilo; }), MOTOR_STATE) : [];
  K.forEach(function (k, i) {
    const v = set[k];
    const setSemantic = set.semantic || null;
    const semanticAbstracto = setSemantic && setSemantic.type === 'abstract_or_verbal';
    const semanticLabel = semanticAbstracto ? 'representación' : 'objeto';
    const semanticValue = String((setSemantic && (setSemantic.namedObject || setSemantic.anchor)) || v.objeto || '').trim();
    var integrationGuidance = String(v.integracionTexto || '');
    if (semanticAbstracto) {
      integrationGuidance = integrationGuidance
        .replace(/del objeto/gi, 'de la representación autorizada')
        .replace(/\bobjeto\b/gi, 'elemento autorizado')
        .replace(/\bsímbolo\b/gi, 'elemento autorizado');
    }
    const missingGospelCopy = false; /* la IA de imagen propone el copy cuando falta: la jerarquía no se degrada */
    o += '### ' + N[i] + ' · ' + v.estilo + ' · ' + _audienceDisplay(v.audiencia) + '\n';
    const motivoU = String(v.motivoUsuario || '').trim();
    const recapValue = motivoU
      ? motivoU + '» (motivo escrito por el usuario; identidad de la serie «' + semanticValue + '»)'
      : semanticValue + '»';
    o += 'RECAP ' + N[i] + ': jerarquía=' + v.jerarquiaVisual + ' · estilo=' + v.estilo + ' · ' + semanticLabel + '=«' + recapValue + '; respetar exactamente esta asignación, no intercambiar fichas ni reasignar jerarquías entre A/B/C.\n';
    o += 'BLOQUEO DE ESTILO ' + N[i] + ': «' + v.estilo + '» inmutable en esta ficha; prohibido generar en otro estilo, fusionar o mezclar el vocabulario de otro.\n';
    const pesoExigido = missingGospelCopy
      ? 'NO APLICA: falta el copy autorizado; esta ficha no puede producirse como arte definitivo'
      : {
        SOLO_TEXTO: 'texto 100% · símbolo 0% — el arte completo son las letras del copy literal',
        TEXTO_DOMINANTE: 'texto 70–80% del área · símbolo 20–30% — el copy manda a primera vista y el objeto es apoyo',
        OBJETO_DOMINANTE: 'símbolo 70–80% del área · texto 20–30% — el objeto manda a primera vista y el texto es apoyo',
        BALANCEADO: 'texto 45–55% del área · símbolo 45–55% — mitad y mitad; ninguno de los dos es un adorno secundario',
        SOLO_OBJETO: 'símbolo 100% del área · texto 0% — el arte completo es el objeto autorizado; CERO letras de cualquier tipo'
      }[v.jerarquiaVisual] || '';
    o += 'PESO VISUAL EXIGIDO — ' + pesoExigido + '. Es una medición verificable a primera vista, no una sugerencia: si el elemento que manda no ocupa su franja, reescala el arte y entrega la versión corregida.\n';
    const audPerfil = (typeof AUD_PROFILES !== 'undefined' && AUD_PROFILES[v.audiencia]) || {};
    const perfilMockup = audPerfil.edad === 'infantil'
      ? 'modelo infantil (niño o niña según el perfil) con la prenda en talla de niño'
      : (audPerfil.genero === 'femenino'
        ? 'modelo mujer' + (audPerfil.edad === 'joven' ? ' joven' : audPerfil.edad === 'adulto' ? ' adulta' : '') + ' con corte y talla femeninos'
        : (audPerfil.genero === 'masculino'
          ? 'modelo hombre' + (audPerfil.edad === 'joven' ? ' joven' : audPerfil.edad === 'adulto' ? ' adulto' : '') + ' con corte y talla masculinos'
          : 'modelo acorde al perfil (edad y género del perfil) con el corte y la talla que le corresponden'));
    const _superficie = typeof getProductSurface === 'function' ? getProductSurface(MOTOR_STATE.product) : 'prenda';
    const _quien = audPerfil.edad === 'infantil' ? 'un niño o niña'
      : (audPerfil.genero === 'femenino' ? 'una mujer' + (audPerfil.edad === 'joven' ? ' joven' : audPerfil.edad === 'adulto' ? ' adulta' : '')
        : (audPerfil.genero === 'masculino' ? 'un hombre' + (audPerfil.edad === 'joven' ? ' joven' : audPerfil.edad === 'adulto' ? ' adulto' : '') : 'una persona acorde al perfil'));
    const mockupFicha = _superficie === 'prenda' ? perfilMockup
      : (_superficie === 'pared' ? 'la pieza en la pared de un espacio propio de ' + _quien + ', sin nadie llevándola puesta'
        : 'el producto en uso o en el entorno de ' + _quien);
    o += 'AUDIENCIA DE LA FICHA: «' + (audPerfil.label || v.audiencia) + '» (' + (audPerfil.edad || 'edad del perfil') + ', ' + (audPerfil.genero || 'género del perfil') + '). Perfil: ' + (audPerfil.perfil || 'el declarado en el motor') + '. Contexto de uso: ' + (audPerfil.contexto || 'cotidiano') + '. Códigos que le hablan: ' + (audPerfil.codigos || 'los de la familia') + '. Evita: ' + (audPerfil.rechaza || 'lo ajeno al perfil') + '. Directiva: ' + (audPerfil.directiva || 'la del perfil') + '. OBLIGATORIO: el arte se siente hecho para esta persona y el mockup muestra ' + mockupFicha + '; un modelo adulto genérico invalida la ficha.\n';
    o += 'ID DE VALIDACIÓN DE AUDIENCIA: ' + v.audiencia + '\n';
    const cargaEdad = {
      adulto: 'adulto → peso y oficio: composición contundente, jerarquía clara y detalle trabajado; la madurez está en el tema y el carácter, nunca en bajar el impacto ni dejar el arte vacío.',
      joven: 'joven → impacto inmediato: composición viva, contraste fuerte y tipografía firme; nada de estética corporativa fría.',
      infantil: 'infantil → redondeada y llamativa: formas suaves pero con carácter, color vivo y un gesto memorable; sin textura agresiva ni letras amenazantes.'
    }[{ adulto: 'adulto', '35-55': 'adulto', '29-55': 'adulto', joven: 'joven', '18-34': 'joven', '16-28': 'joven', infantil: 'infantil' }[audPerfil.edad]];
    if (cargaEdad) o += 'CARGA POR EDAD: ' + cargaEdad + ' La audiencia adapta el esqueleto a su perfil: para infantil, HEAVY se vuelve masas suaves y redondeadas (no agresivas), SOFT conserva su aire con colores claros, MODERN mantiene geometría con formas amables. La audiencia no sustituye el tratamiento; lo adapta sin romperlo.\n';
    o += 'PISO DE IMPACTO (vale para toda marca, mercado, idioma y audiencia; la audiencia cambia el tema y el carácter, nunca baja este piso): el arte debe leerse de golpe a 3 metros. Obligatorio: una idea dominante muy clara, contraste fuerte de luz y sombra, una tensión visible (dos estados, fuerza contra caída, luz contra oscuridad) y un detalle de oficio que premie mirar de cerca. LIMPIO o MINIMALISTA significa composición ordenada y coherente (una lectura clara, sin ruido ni elementos sueltos) PERO con impacto visual y riqueza gráfica: textura, detalle de oficio, capas, escala y espacio negativo activo; nunca vacío, tímido, plano ni aburrido. En tipografía las letras son protagonistas: con peso, profundidad, textura o un elemento que juegue con ellas; nunca una fuente sola puesta en el centro.\n';
    o += 'UNIDAD OBJETO + TEXTO (obligatoria cuando hay objeto y texto): deben verse como UNA sola pieza dibujada por la misma mano, nunca dos elementos pegados lado a lado ni el texto como etiqueta o relleno junto al dibujo. Usa al menos DOS conectores reales: (1) se tocan o se cruzan: el objeto pasa por delante o por detrás de las letras, las letras lo sujetan o lo rompen; (2) una silueta común: el texto sigue la forma o el eje del objeto, o el objeto nace de una letra; (3) la misma luz, sombra, textura y grosor de línea en ambos; (4) una acción compartida: lo que le pasa al objeto (se rompe, cae, se enciende) también le pasa al texto. Ningún elemento compite por protagonismo: uno domina y el otro lo refuerza.\n';
    const _dials = (typeof getAudienceVisualDials === 'function') ? getAudienceVisualDials(v.audiencia) : null;
    if (_dials) {
      const _tk = String(v.perfilEstructural || _treatmentKey(v.tratamiento) || '').toUpperCase();
      o += 'CONTROLES POR AUDIENCIA (cambian CÓMO se dibuja, no el concepto ni el mensaje): forma — ' + (_composicionCalle(v.layout) ? 'la que da la composición de la ficha; a esta persona se le habla con el gesto y el carácter' : _dials.forma)
        + '; color — ' + _dials.color
        + '; ornamento — ' + (_composicionCalle(v.layout) ? 'solo el que suma masa a la pieza; nada de ramitas, remates en espiral ni florituras' : _dials.ornamento)
        + '; tipografía — ' + (_letraCalle(v.tipografia) ? 'la letra de calle asignada a la ficha, adaptada en carácter a esta persona, nunca afinada' : _dials.tipografia)
        + '; elementos de apoyo — ' + _dials.secundarios + ' (solo si el contrato de elementos los permite; nunca como motivo principal). Sin clichés: la diferencia está en cómo se dibuja, no en un color estereotipado.\n';
      if (_dials.porTratamiento && _dials.porTratamiento[_tk]) o += _dials.porTratamiento[_tk] + '\n';
    }
    if (v.cara) {
      o += 'CARA DEL ESTAMPADO: ' + (v.cara === 'espalda' ? 'ESPALDA' : 'FRENTE') + ' — ubica el arte en esa cara; en la hoja de presentación muestra esa vista y no inventes la cara contraria.\n';
    }
    o += 'JERARQUÍA: ' + v.jerarquiaVisual + '\n';
    o += 'PERFIL ESTRUCTURAL: ' + (v.perfilEstructural || _treatmentKey(v.tratamiento)) + ' · densidad ' + v.densidad + ' · espacio negativo ' + v.negativeSpace + '\n';
    o += 'COMPATIBILIDAD ESTILO × TRATAMIENTO: ' + _detalleHeavyCapas(_styleTreatmentDirective(v.estilo, v.perfilEstructural || _treatmentKey(v.tratamiento), v.audiencia)) + '\n';
    o += 'ESQUELETO ESTRUCTURAL (MANDA): perfil ' + (v.perfilEstructural || _treatmentKey(v.tratamiento)) + ' · jerarquía ' + v.jerarquiaVisual + ' · layout ' + String(v.layout || '').split(':')[0] + ' · arquitectura textual ' + v.distribucionTexto + ' · densidad ' + v.densidad + ' · espacio negativo ' + v.negativeSpace + ' · forma del elemento ' + v.formaSimbolo + ' · integración ' + integrationGuidance + ' · tipografía ' + v.tipografia + '\n';
    if (v.rutaVisual) o += 'RUTA VISUAL EXCLUSIVA DE ESTA FICHA (no cambia el concepto ni autoriza objetos nuevos): ' + v.rutaVisual + '\n';
    const motivoCompartido = !!motivoU && K.some(function (kk) {
      return kk !== k && set[kk] && String(set[kk].motivoUsuario || '').trim().toLowerCase() === motivoU.toLowerCase();
    });
    const motivoEncabezado = motivoCompartido
      ? '(misma identidad conceptual; motivo compartido entre fichas por decisión del usuario)'
      : '(misma identidad conceptual, sin reutilizar motivos de otras fichas)';
    if (v.motivoVisual) o += 'MOTIVO / REPRESENTACIÓN EXCLUSIVA ' + motivoEncabezado + ': ' + v.motivoVisual + '\n' + 'RESTRICCIÓN SEMÁNTICA: no añadir ' + _restriccionSemanticaLista(motivoU) + ' ni objetos de banco que no estén nombrados' + (motivoU ? ' (el motivo escrito por el usuario sí está nombrado)' : '') + ' o sean imprescindibles para representar literalmente el concepto. Prohibido además (aunque el estilo los use): ' + _prohibidosExtra(motivoU) + '. El estilo artístico no autoriza estos elementos. ' + (MOTOR_STATE.product === 'DISPLATE' ? 'El fondo es parte de la obra (lienzo completo), sin escenas ajenas al motivo.' : 'Fondo del arte liso, plano o transparente; sin escenario ni ambientación.') + '\n';
    o += 'ACABADO DE ESTILO (SUBORDINADO): «' + v.estilo + '» es solo la técnica de acabado sobre este esqueleto; no cambia jerarquía, layout, proporción ni densidad. Si pide un recurso que lo rompa, reduce el acabado a acento controlado.\n';
    const styleIsLettering = /graffiti|street|lettering|sign paint/i.test(String(v.estilo || ''));
    o += 'TÉCNICA GLOBAL: todo el arte de esta ficha — símbolo, letras, fondo y detalles — se ejecuta con la técnica del estilo «' + v.estilo + '»' + (styleIsLettering ? '; aquí el lettering SÍ es el estilo activo.' : _letraCalle(v.tipografia) ? '. La letra es lettering de calle dibujado a mano para esta pieza (' + String(v.tipografia).split(':')[0] + '), con el trazo y las tintas de ese estilo; nunca una fuente limpia escrita encima.' : '. Prohibido dibujar el copy como graffiti, lettering streetwear, lettering retro o cualquier lenguaje de letras ajeno al estilo activo: las letras también llevan la técnica del estilo.') + '\n';
    o += 'PRIORIDAD DE IDENTIDAD — FIJOS: jerarquía (' + v.jerarquiaVisual + '), tratamiento (' + (v.perfilEstructural || _treatmentKey(v.tratamiento)) + '), estilo («' + v.estilo + '», acabado). La audiencia modifica CÓMO se ejecutan (formas, colores, textura, acabado) sin cambiar QUÉ son. ADAPTABLES: paleta, textura, detalles, formas y acabado según la audiencia de la ficha. Orden: jerarquía > tratamiento > estilo > audiencia > paleta; el efecto del estilo (3D, neón, textura) nunca por encima del esqueleto.\n';
    if (v.jerarquiaVisual === 'SOLO_TEXTO') {
      if (missingGospelCopy) {
        o += 'OBJETO: NINGUNO. FICHA INCOMPLETA: SOLO_TEXTO requiere un mensaje autorizado; no generar un arte vacío ni inventar copy.\n';
      } else {
        o += 'OBJETO: NINGUNO (composición tipográfica pura).' + (seriesAnchor
          ? ' Identidad conceptual de la serie: «' + seriesAnchor + '». Esta ficha NO dibuja ese ancla: la expresa solo con tipografía, pero comunica el MISMO concepto que las demás fichas.'
          : ' El concepto solo inspira el copy; no se representa como escena.') + '\n';
        o += 'CONTROL ABSOLUTO: no dibujar personas, árboles, símbolos, iconos, siluetas, ilustraciones, fondos narrativos, marcos, cintas, flores, estrellas, rayos, texturas figurativas ni adornos. ÚNICOS elementos permitidos: letras del copy literal y recursos tipográficos integrados en las letras.\n';
        o += 'SIN EXCEPCIONES: aunque el concepto nombre un objeto concreto (fogata, animal, vehículo, paisaje), está prohibido dibujarlo: ni grande ni pequeño, ni como fondo ni integrado entre letras. El objeto solo existe como palabras del copy literal.\n';
      }
    } else {
      const objetoFicha = motivoU || v.objeto;
      o += semanticAbstracto
        ? 'ELEMENTO VISUAL AUTORIZADO (representación autorizada del concepto): ' + (motivoU || v.objeto || semanticValue) + '\n'
        : 'OBJETO AUTORIZADO: «' + objetoFicha + '»\n';
      if (!_figurasUnicas) o += _figureDirective(objetoFicha) + '\n';
      if (v.jerarquiaVisual === 'SOLO_OBJETO') {
        o += 'CERO TEXTO (SOLO_OBJETO): prohibido cualquier letra, cifra, número, logo tipográfico, microtexto o sellos con rótulos, incluso decorativos. Los recursos del estilo que normalmente portan texto (cintas, cartelas, banderines, sellos, escudos) aparecen SIN rótulo alguno; si un elemento necesita un rótulo para leerse, no lo uses.\n';
        o += 'ELEMENTOS SECUNDARIOS: ninguno por defecto. Solo se admite un recurso no textual cuando el usuario lo haya autorizado expresamente o sea inseparable de la representación literal del objeto; nunca añadir marcos, ornamentos, sellos, cintas, cartelas ni recursos decorativos independientes.\n';
      }
    }
    o += _guardaLaica();
    o += _capasDirectiva({ objeto: true, texto: v.jerarquiaVisual !== 'SOLO_OBJETO', apoyos: v.jerarquiaVisual !== 'SOLO_OBJETO' });
    if (contactDNA && v.jerarquiaVisual !== 'SOLO_TEXTO') o += 'FUNCIÓN CONSTANTE: ' + v.funcionSimbolica + ' · intención ' + v.intencionEmocional + '\n';
    const textLine = contactDNA
      ? (contactMainText
        ? 'MENSAJE PRINCIPAL literal: «' + contactMainText + '» · APOYO: ' + (contactSupportText ? 'literal «' + contactSupportText + '»' : _PROPONER_APOYO) + ' · sin texto terciario · ' + v.tipografia
        : ((isGospel || isSecular) && !sharedDerivedCopy
          ? 'COPY A PROPONER: ' + _PROPONER_FRASE + ' · ' + v.tipografia
          : 'COPY LITERAL (derivado del concepto): «' + sharedDerivedCopy + '»; usarlo exacto en las tres direcciones; apoyo: ' + (contactSupportText ? 'literal «' + contactSupportText + '»' : _PROPONER_APOYO) + '; microtexto: ' + (_microPermitido() ? 'hasta 2 líneas legibles si suman' : 'ninguno') + '; no inventar datos · ' + v.tipografia))
      : (isExplore
        ? (String(MOTOR_STATE.message || '').trim()
          ? 'COPY PRINCIPAL LITERAL: «' + String(MOTOR_STATE.message).trim() + '»; no modificar palabras. APOYO: ' + (String(MOTOR_STATE.support || '').trim() ? '«' + String(MOTOR_STATE.support).trim() + '»' : _PROPONER_APOYO) + '; tercer nivel solo con dato real; tipografía ' + v.tipografia
          : ((isGospel || isSecular) && !sharedExploreCopy
            ? 'COPY A PROPONER: ' + _PROPONER_FRASE + (String(MOTOR_STATE.support || '').trim() ? '. APOYO literal del usuario: «' + String(MOTOR_STATE.support).trim() + '»' : '') + '. Tipografía: ' + v.tipografia
            : 'COPY LITERAL COMPARTIDO A/B/C (propuesto por el motor): «' + sharedExploreCopy + '»; usar exactamente este texto en las tres direcciones, sin modificar palabras, traducirlo ni sustituirlo. Apoyo: ' + (String(MOTOR_STATE.support || '').trim() ? 'literal «' + String(MOTOR_STATE.support).trim() + '»' : _PROPONER_APOYO) + '. Microtexto: ' + (_microPermitido() ? 'hasta 2 líneas legibles si suman' : 'ninguno') + '. Prohibidos placeholders; tercer nivel solo con dato real. Tipografía: ' + v.tipografia))
        : v.textoPrincipal + ' / ' + v.textoApoyo + ' / ' + v.textoTerciario + ' · ' + v.tipografia);
    const namedHierarchy = {
      SOLO_TEXTO: 'SOLO_TEXTO: solo copy literal; 100% tipografía y cero imágenes, objetos o adornos independientes. ÚNICOS elementos permitidos: letras del copy literal. SOLO_TEXTO NO SIGNIFICA SIMPLE: crea un arte tipográfico impactante y con identidad artística. Usa las letras como forma visual principal mediante escala, ritmo, composición, cortes, contraformas, densidad, espacio negativo y textura integrada; elige una estrategia coherente y mantén legible el copy literal. No añadas objetos, ilustraciones, iconos, marcos ni adornos independientes.',
      TEXTO_DOMINANTE: 'TEXTO_DOMINANTE: el copy literal es la primera lectura y ocupa visualmente 70–80% del área del arte; el objeto autorizado queda subordinado en 20–30%. El COPY TIPOGRÁFICO ocupa 70–80% del área del arte. Texto y símbolo forman una sola composición integrada, no dos bloques separados. Si el elemento autorizado es físico, intégralo con su forma y acción reales; si el concepto es abstracto, integra el protagonista concreto que lo encarna; geometría, ritmo y contraformas solo lo acompañan. El símbolo aporta como máximo 20–30% del peso visual. Conserva todas las palabras exactas y legibles, sin regresar al esquema automático ilustración arriba/texto abajo. La jerarquía fija área y escala; la arquitectura solo cambia la ubicación. Si la arquitectura propone zonas separadas, conserva su dirección solo mediante solapamiento dentro de la forma unificada.',
      OBJETO_DOMINANTE: 'OBJETO_DOMINANTE: el símbolo autorizado de esta ficha («' + v.objeto + '») ocupa 70–80% del arte; copy 20–30%. No lo sustituyas por árboles, personas u otros objetos no indicados. Respeta literalmente el estilo seleccionado; si es Pixel / 8-bit, usa formas pixeladas y bloques discretos, no pintura orgánica ni textura de pincel.',
      SOLO_OBJETO: 'SOLO_OBJETO: el objeto autorizado («' + v.objeto + '») ocupa el 100% visual de la ficha y NO HAY TEXTO en absoluto: ni letras, ni cifras, ni tipografía decorativa ni accidental. Diferéncialo de OBJETO_DOMINANTE (allí el copy ocupa 20–30%; aquí ninguna letra existe). ELEMENTOS SECUNDARIOS: ninguno por defecto. Solo se permite un recurso no textual si el usuario lo autoriza expresamente o si es inseparable de la representación literal del objeto; nunca añadir marcos, ornamentos, sellos, cintas, cartelas ni recursos decorativos independientes.',
      BALANCEADO: 'BALANCEADO: texto y símbolo tienen igual importancia y ocupan cada uno 45–55% del peso/área visual; ninguno puede quedar como adorno secundario. Construye una sola unidad compositiva; evita dos bloques desconectados. La arquitectura define colocación/relación, nunca cambia la proporción.'
    };
    const abstractHierarchy = {
      SOLO_TEXTO: namedHierarchy.SOLO_TEXTO,
      TEXTO_DOMINANTE: 'TEXTO_DOMINANTE: el copy literal es la primera lectura y ocupa visualmente 70–80% del área del arte; la representación autorizada del concepto «' + semanticValue + '» queda subordinada en 20–30%. El COPY TIPOGRÁFICO ocupa 70–80% del área del arte. Texto y representación forman una sola composición integrada, no dos bloques separados. Si el elemento autorizado es físico, intégralo con su forma y acción reales; si el concepto es abstracto, integra el protagonista concreto que lo encarna; geometría, ritmo y contraformas solo lo acompañan. La representación aporta como máximo 20–30% del peso visual. Conserva todas las palabras exactas y legibles, sin regresar al esquema automático ilustración arriba/texto abajo. La jerarquía fija área y escala; la arquitectura solo cambia la ubicación. Si la arquitectura propone zonas separadas, conserva su dirección solo mediante solapamiento dentro de la forma unificada.',
      OBJETO_DOMINANTE: 'OBJETO_DOMINANTE: la representación autorizada del concepto «' + semanticValue + '» ocupa 70–80% del arte; copy 20–30%. No lo sustituyas por árboles, personas u otros elementos no indicados. Respeta literalmente el estilo seleccionado; si es Pixel / 8-bit, usa formas pixeladas y bloques discretos, no pintura orgánica ni textura de pincel.',
      SOLO_OBJETO: 'SOLO_OBJETO: la representación autorizada del concepto «' + semanticValue + '» ocupa el 100% visual de la ficha y NO HAY TEXTO en absoluto: ni letras, ni cifras, ni tipografía decorativa ni accidental. Diferéncialo de OBJETO_DOMINANTE (allí el copy ocupa 20–30%; aquí ninguna letra existe). ELEMENTOS SECUNDARIOS: ninguno por defecto. Solo se permite un recurso no textual si el usuario lo autoriza expresamente o si es inseparable de la representación literal del concepto; nunca añadir marcos, ornamentos, sellos, cintas, cartelas ni recursos decorativos independientes.',
      BALANCEADO: 'BALANCEADO: texto y la representación autorizada del concepto «' + semanticValue + '» tienen igual importancia y ocupan cada uno 45–55% del peso/área visual; ninguno puede quedar como adorno secundario. Construye una sola unidad compositiva; evita dos bloques desconectados. La arquitectura define colocación/relación, nunca cambia la proporción.'
    };
    const hierarchyDirective = missingGospelCopy
      ? 'FICHA INCOMPLETA: la jerarquía seleccionada requiere texto, pero no hay mensaje ni copy automático autorizado. No generes letras ni sustituyas el texto; no presentes esta ficha como diseño terminado. Solicita un mensaje o habilita el copy automático.'
      : (semanticAbstracto ? abstractHierarchy : namedHierarchy)[v.jerarquiaVisual] || '';
    o += 'JERARQUÍA: ' + hierarchyDirective + '\n';
    o += 'LAYOUT (ubicación): ' + v.layout + '. El layout rige dónde se ubica cada elemento y dónde respira el vacío; no cambia tamaño, área ni jerarquía.\n';
    if ((_composicionCalle(v.layout) || {}).gigante) o += window.DIRECCION_ARTE.LETRA_GIGANTE + '\n';
    o += _encuadreColumna(v, i);
    if (v.tecnicaGorra && window.DIRECCION_ARTE.GORRA_TECNICA[v.tecnicaGorra]) o += 'TÉCNICA DE LA GORRA (obligatoria; se tiene que ver en la gorra): ' + window.DIRECCION_ARTE.GORRA_TECNICA[v.tecnicaGorra].corto + ': ' + window.DIRECCION_ARTE.GORRA_TECNICA[v.tecnicaGorra].txt + '. SE RECONOCE POR: ' + window.DIRECCION_ARTE.GORRA_TECNICA[v.tecnicaGorra].ve + '. El borde del parche y los cruces entre letras y dibujo que pide el LAYOUT son parte del arte y están autorizados.\n';
    o += 'RESOLUCIÓN DE CONTRADICCIONES: el LAYOUT fija la ubicación y la separación. Si la arquitectura textual o el nombre del layout sugiere texto detrás, superposición, marco, tarjeta, firma, sello o cinta, se ignora esa sugerencia cuando contradice la separación indicada por el LAYOUT. No se autorizan firmas, sellos, marcos, tarjetas, cintas ni rótulos decorativos salvo que el mensaje los contenga literalmente.' + _excepcionCinta() + ' Los degradados solo son permitidos como técnica del estilo cuando no afectan la legibilidad ni el fondo; nunca degradados ambientales, de fondo ni decorativos.\n';
    if (!missingGospelCopy && v.jerarquiaVisual === 'BALANCEADO') {
      // COMPOSICIÓN: el layout manda la ubicación; la arquitectura textual se adapta
      o += 'COMPOSICIÓN BALANCEADA: arquitectura dominante = LAYOUT (' + v.layout + '). El bloque tipográfico (' + v.distribucionTexto + ') se ejecuta DENTRO de esa ubicación; si sugiere una posición distinta, prevalece el LAYOUT. La arquitectura nunca cambia la proporción.\n';
      o += 'INTEGRACIÓN DE LA FICHA: ' + integrationGuidance + '\n';
    }
    else if (!missingGospelCopy && (v.jerarquiaVisual === 'TEXTO_DOMINANTE' || v.jerarquiaVisual === 'OBJETO_DOMINANTE')) {
      _compatibleCompositionDirective.semanticAbstract = semanticAbstracto;
      o += (_composicionCalle(v.layout) ? 'DISTRIBUCIÓN: la que describe el LAYOUT; ' + (v.jerarquiaVisual === 'TEXTO_DOMINANTE' ? 'el texto conserva 70–80% del área y es la primera lectura.' : 'el dibujo conserva 70–80% del área y el texto 20–30%.')
        : _compatibleCompositionDirective(v.jerarquiaVisual, v.distribucionTexto)) + '\n';
    }
    if (!missingGospelCopy && v.jerarquiaVisual === 'TEXTO_DOMINANTE') {
      o += 'INTEGRACIÓN TEXTO-SÍMBOLO: si el concepto nombra un objeto físico, integra ese objeto con su forma real y sin inventar partes. Si el concepto es abstracto, integra el protagonista concreto que lo encarna y une texto y dibujo con contraformas, ritmo, escala o composición tipográfica, sin forzar una interacción física. El texto exacto ocupa 70–80% del área y es la primera lectura; el protagonista ocupa como máximo 20–30%. La arquitectura cambia ubicación, no proporción.\n';
    }
    if (!missingGospelCopy && v.jerarquiaVisual === 'OBJETO_DOMINANTE') {
      o += semanticAbstracto
        ? 'TEXTO SUBORDINADO: el copy ocupa como máximo 20–30% en la zona que le asigne el layout; prohibido lettering gigante que compita con la representación autorizada. Si al mirar el arte el texto domina, encogerlo hasta que la representación del concepto mande a primera vista.\n'
        : 'TEXTO SUBORDINADO: el copy ocupa como máximo 20–30% en la zona que le asigne el layout; prohibido lettering gigante que compita con el símbolo. Si al mirar el arte el texto domina, encogerlo hasta que el objeto autorizado mande a primera vista.\n';
    }
    if (v.jerarquiaVisual === 'SOLO_TEXTO') {
      if (!missingGospelCopy) o += _soloTextCompositionDirective(v.distribucionTexto) + '\n';
      o += missingGospelCopy
        ? 'DIRECCIÓN: FICHA INCOMPLETA. No producir arte tipográfico sin un mensaje autorizado; no inventar ni completar el copy.\n'
        : 'DIRECCIÓN: diseño tipográfico puro en ' + v.estilo + '. SOLO_TEXTO NO SIGNIFICA SIMPLE. Usa las letras como forma visual principal mediante escala, ritmo, composición; mantén legible el copy literal. No añadas objetos, ilustraciones, iconos, marcos ni adornos independientes. Solo letras del mensaje exacto; ' + v.tratamiento + '. Sin persona, árbol, objeto, icono, ilustración, marco, cinta, estrella, llama, floritura, textura figurativa ni fondo escénico.\n';
      o += 'TEXTO: ' + textLine + '\n';
    } else {
      o += 'ARTE: ' + v.formaSimbolo + '; ' + v.tecnica + '; ' + v.tratamiento + ' · estilo «' + v.estilo + '» (acabado). Ejecuta el estilo dentro de la jerarquía y el esqueleto estructural indicados; si el estilo contradice el esqueleto, reduce el acabado, no la estructura. No inventes una estructura textual distinta.\n';
      o += 'OBJETO PRINCIPAL = OBRA, NO ICONO: dibuja el objeto o figura principal como una ilustración trabajada a fondo, nunca como pictograma, clip-art ni símbolo básico. Construcción reconocible y creíble (partes, proporciones, volumen, perspectiva), materiales resueltos con el lenguaje de la técnica indicada (trama, hachurado, manchas planas, pincel), ornamento y detalle propios del objeto, luz y sombra en tintas planas, contorno con carácter (grosor variable, no línea uniforme) y un punto de interés trabajado. El detalle vive DENTRO del objeto autorizado: no añadas objetos nuevos para enriquecerlo. La riqueza sobria o baja limita fondo y elementos secundarios, nunca el trabajo del objeto principal.\n';
      o += v.jerarquiaVisual === 'SOLO_OBJETO'
        ? 'TEXTO: NINGUNO (jerarquía SOLO_OBJETO): solo arte visual; si el boceto salió con letras, entrega la versión sin letras.\n'
        : 'TEXTO: ' + textLine + '\n';

    }
    o += 'PALETA: ' + v.paleta + _limiteTintasPaleta() + '\n';
    if (MOTOR_STATE.product === 'DISPLATE' && typeof getDisplateGenero === 'function') {
      o += getDisplateGeneroLinea(getDisplateGenero({ manual: MOTOR_STATE.displateGenre, market: MOTOR_STATE.market, index: i, seed: String(MOTOR_STATE.concept || '') + '|' + String(MOTOR_STATE.serie || '') })) + '\n';
    }
    if (MOTOR_STATE.product === 'DISPLATE') {
      o += 'FORMATO DE ENTREGA (lámina): formato VERTICAL con proporción 5:7 (retrato), a la máxima resolución que permita la herramienta (mínimo 2900 × 4060 px), imagen nativa sin reescalar ni estirar; trazo y bordes limpios y nítidos aptos para ampliar o vectorizar, sin ruido, grano ni compresión visible; sin márgenes blancos ni marco, el arte llega a los bordes.\n';
    }
    if (typeof window !== 'undefined' && window.DIRECCION_ARTE) {
      const _daLinea = window.DIRECCION_ARTE.lineaFicha(MOTOR_STATE, i, { treatment: _treatmentKey(v.tratamiento), mano: _manos[i], gorra: MOTOR_STATE.product === 'GORRA' && !!_composicionCalle(v.layout) });
      if (_daLinea) o += _daLinea + '\n';
    }
    if (MOTOR_STATE.product !== 'DISPLATE' && !/acuarela|watercolor|airbrush|óleo|oleo|oil|degradad|gradient|vaporwave|glow|ne[oó]n/i.test(String(v.estilo || ''))) {
      o += 'REGLA DE TINTAS: usa únicamente los colores de la PALETA; no añadas ningún gris ni color extra (ni en pezuñas, sombras, bordes o detalles); sin degradados, sombras suaves ni brillos; el desgaste y la textura van en manchas planas del mismo color. El arte debe poder vectorizarse.\n';
    }
    if (v.jerarquiaVisual !== 'SOLO_OBJETO' && typeof window !== 'undefined' && window.DIRECCION_ARTE) {
      const _tp = String(MOTOR_STATE.message || '').trim() ? '' : window.DIRECCION_ARTE.lineaParafrasis(MOTOR_STATE); if (_tp) o += _tp + '\n';
      o += window.DIRECCION_ARTE.microTexto({ mode: MOTOR_STATE.microTextMode, product: MOTOR_STATE.product, capApp: MOTOR_STATE.capApplication, printMethod: MOTOR_STATE.printMethod }) + '\n';
    }
    if (v.jerarquiaVisual !== 'SOLO_OBJETO') {
      o += 'TEXTO EXACTO: revisa letra por letra cada texto literal; sin letras ni acentos de más o de menos, y con un espacio claro entre palabras (p. ej. «NADA ME», nunca «NADAME»).\n';
    }
    o += 'COINCIDENCIA DE REGLAS DEL PROMPT (no evalua la imagen final): audiencia ' + (v.fitAudiencia || 0) + '/100; producto ' + (v.fitProducto || 0) + '/100\n';
    if (isPatron) {
      o += 'TILE: motivo (' + v.objeto + ') en estilo ' + v.estilo + ' (' + v.tecnica + ') sobre fondo ' + (v.familiaColor || 'del producto') + '\n';
      o += 'REPETICIÓN: ' + (MOTOR_STATE.repeatType || 'medio salto') + ' | ESCALA MOTIVO: ' + _patronScale() + ' | APLICACIÓN: ' + _patronAplicacion(tplActive, v.placement) + '\n';
    }
    o += '\n';
  });

  try { window._PROMPT_SIG = _promptSignature(); } catch (e) { /* sin DOM real */ }
  o = _aplicarLetrasDetras(_aplicarMochilaToda(_aplicarTamano(_resolverContradicciones(_citasEnIdioma(o)))));
  if (MOTOR_STATE.language && MOTOR_STATE.language !== 'auto') o = o.replace(/(el|del) idioma del mercado/g, '$1 idioma indicado en IDIOMA');
  return _compactoActivo() ? _compactarReglas(o) : o;
}

/* ============================================================
   FASE 2 — Integración MASTER ARTWORK FIRST
   Generación de archivos de producción desde Master aprobado.
   Mínima integración: no refactoriza motor-nucleo.js.
   ============================================================ */

/**
 * Genera archivos de producción para un Master aprobado y lista de productos.
 * @param {string} masterId - UUID del Master Artwork aprobado
 * @param {string[]} products - Lista de productos destino
 * @returns {Promise<Object>} Resultados por producto: { spec, png, validation }
 */
async function generateProductionFiles(masterId, products) {
  // 1. Obtener MasterStore y Master aprobado
  const MasterStore = window.MasterStore;
  const getMasterStore = window.getMasterStore;
  const buildProductionFileSpec = window.buildProductionFileSpec;
  const exportProduction = window.exportProduction;
  const ValidacionArchivo = window.ValidacionArchivo;

  if (!MasterStore || !getMasterStore) {
    throw new Error('FASE 2: MasterStore no disponible (cargar master-store.js)');
  }
  if (!buildProductionFileSpec) {
    throw new Error('FASE 2: buildProductionFileSpec no disponible (cargar product-artwork-adapter.js)');
  }
  if (!exportProduction) {
    throw new Error('FASE 2: exportProduction no disponible (cargar export-production.js)');
  }
  if (!ValidacionArchivo || !ValidacionArchivo.validarArchivo) {
    throw new Error('FASE 2: ValidacionArchivo.validarArchivo no disponible (cargar validacion-archivo.js)');
  }

  const store = getMasterStore();
  if (!store) {
    throw new Error('FASE 2: getMasterStore() retornó null');
  }

  const master = await store.get(masterId);
  if (!master) {
    throw new Error('FASE 2: Master no encontrado: ' + masterId);
  }
  if (!master.isApproved()) {
    throw new Error('FASE 2: Master debe estar aprobado (status: ' + master.status + ')');
  }

  // 2. Recuperar imagen PNG del Master
  const masterPng = await store.getImage(masterId);
  if (!masterPng || !Buffer.isBuffer(masterPng) || masterPng.length === 0) {
    throw new Error('FASE 2: Master PNG no disponible o vacío para ' + masterId);
  }

  // 3. Generar spec + export + validar para cada producto
  const results = {};

  for (const product of products) {
    // 3.1 Build ProductionFileSpec (Adapter + Scale Lock)
    const spec = buildProductionFileSpec(master, product);
    if (!spec || spec._trace?.validation?.valid === false) {
      results[product] = {
        spec,
        png: null,
        validation: { estado: 'invalido', faltantes: spec?._trace?.validation?.errors || ['Spec generada inválida'] },
        error: 'Adapter/Scale Lock generó spec con validación FAIL'
      };
      continue;
    }

    // 3.2 Exportar PNG final
    let pngBuffer;
    try {
      const exportResult = await exportProduction(spec, masterPng);
      pngBuffer = exportResult.pngBuffer;
    } catch (e) {
      results[product] = {
        spec,
        png: null,
        validation: { estado: 'invalido', faltantes: ['Error en exportProduction: ' + e.message] },
        error: e.message
      };
      continue
    }

    // 3.3 Validación post-export contra Spec
    let validation;
    try {
      validation = await ValidacionArchivo.validarArchivo(pngBuffer, spec);
    } catch (e) {
      validation = { estado: 'pendiente', faltantes: ['Validación falló: ' + e.message], metadata: null, _trace: {} };
    }

    // 3.4 Guardar resultado
    results[product] = { spec, png: pngBuffer, validation };
  }

  return results;
}

/**
 * Punto de integración mínima: generar producción tras formatPrompt.
 * Se llama desde la UI cuando el usuario solicita "Generar producción".
 * @param {string} masterId - UUID del Master aprobado
 * @param {string[]} products - Productos a generar
 * @returns {Promise<Object>} Resultados
 */
async function generateProductionFromPrompt(masterId, products) {
  return generateProductionFiles(masterId, products);
}

// Exportar globalmente
if (typeof window !== 'undefined') {
  window.generateProductionFiles = generateProductionFiles;
  window.generateProductionFromPrompt = generateProductionFromPrompt;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { generateProductionFiles, generateProductionFromPrompt };
}

// Restore the escHtml function that was accidentally removed
function escHtml(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
function safeCssColor(value) {
  const color = String(value == null ? '' : value).trim();
  return /^#[0-9a-f]{3}(?:[0-9a-f]{3})?(?:[0-9a-f]{2})?$/i.test(color) ? color : '#777777';
}
function renderCards(result) {
  const root = document.getElementById('cards');
  if (!root || !result || !result.set) return;

  syncContext();
  root.innerHTML = '';
  const set = result.set;
  var audPool = [];
  try { audPool = getCurrentAudiencePool(); } catch (e) { audPool = _AUD_NAMES.slice(); }
  const audSuf = typeof audiencePoolOriginSuffix === 'function'
    ? audiencePoolOriginSuffix(MOTOR_STATE.region, MOTOR_STATE.market,
      (MOTOR_STATE.subniche && MOTOR_STATE.subniche !== 'auto')
        ? MOTOR_STATE.subniche
        : (typeof effectiveSubniche === 'function' ? (effectiveSubniche() || 'auto') : 'auto'))
    : '';
  var stylePool = _territoryStyleFilter(_styleCandidatesForContext());
  /* FIX 3D: los locks efectivos respetan el modo (PRESERVE en manual). */
  var modeLocks = _effectiveLocks();
  var isManual = _normalizeDecisionMode(MOTOR_STATE.decisionMode) === 'manual';
  var styleLocks = modeLocks.estilo || {};
  var layoutLocks = modeLocks.layout || {};
  var treatmentPool = ['HEAVY', 'SOFT', 'MODERN'];
  var layoutPool = (_allowedLayoutPool() || _LAYOUTS || []);
  var modes = ['SOLO_TEXTO', 'TEXTO_DOMINANTE', 'BALANCEADO', 'OBJETO_DOMINANTE', 'SOLO_OBJETO'];

  // Contexto de la serie (una sola vez): antes se repetía "Dominio" en cada
  // ficha y se pintaba el subnicho crudo ("auto"). Se resuelve y se muestra arriba.
  (function () {
    const dom = (typeof dominioEfectivo === 'function' ? dominioEfectivo() : '')
      || (typeof effectiveSubniche === 'function' ? effectiveSubniche() : '') || '';
    let domLabel = dom;
    if (dom && typeof getSubnicheLabel === 'function') {
      try { domLabel = getSubnicheLabel(dom, MOTOR_STATE.market) || dom; } catch (e) { domLabel = dom; }
    }
    const auds = K.map(function (k) { return set[k] && set[k].audiencia; });
    const sameAud = auds.length && auds.every(function (a) { return a === auds[0]; });
    const cx = document.createElement('div');
    cx.className = 'cards-context';
    cx.innerHTML =
      '<span class="ctx-lead">Contexto de la serie</span>'
      + '<span class="cx">Mercado: <b>' + escHtml(MOTOR_STATE.market) + '</b></span>'
      + '<span class="cx">Producto: <b>' + escHtml(MOTOR_STATE.product) + '</b></span>'
      + (domLabel ? '<span class="cx">Dominio: <b>' + escHtml(domLabel) + '</b></span>' : '')
      + (sameAud
        ? '<span class="cx">Audiencia: <b>' + escHtml(auds[0]) + '</b></span>'
        : '<span class="cx">Audiencia: <b>por ficha</b></span>');
    root.appendChild(cx);
  })();

  N.forEach(function (n, i) {
    const k = K[i];
    const v = set[k];
    const card = document.createElement('div');
    card.className = 'vcard';

    let html = '<div class="vhead"><span class="vname">' + n + '</span><span class="vstyle">' + escHtml(v.estilo) + '</span>'
      + '<button type="button" class="ghost" style="margin-left:auto;font-size:14px;padding:2px 8px;" title="Re-tirar solo ' + n + '" aria-label="Volver a generar ' + n + '" onclick="window.rerollSingle(\'' + k + '\')">\u{1F3B2}</button>'
      + '<button type="button" class="ghost" style="font-size:13px;padding:2px 8px;" title="Prompt de arte final de ' + n + ': una sola lámina, sin hoja ni mockups" aria-label="Arte final de ' + n + '" onclick="window.abrirArteFinal && window.abrirArteFinal(\'' + k + '\')">Arte final</button></div>';
    html += '<div class="vbody">';

    html += '<div class="vrow"><span class="vk">Estilo</span><span class="vv"><select data-card="' + k + '" data-lock="estilo" onchange="setCardLock(this)">'
      + (isManual ? '<option value="PRESERVE"' + (styleLocks[k] === 'PRESERVE' ? ' selected' : '') + '>Preservar (' + escHtml(v.estilo) + ')</option>' : '')
      + '<option value="Auto"' + ((!styleLocks[k] || styleLocks[k] === 'Auto') ? ' selected' : '') + '>Auto (' + escHtml(v.estilo) + ')</option>'
      + stylePool.map(function (e) { return '<option value="' + escHtml(e) + '"' + (styleLocks[k] === e ? ' selected' : '') + '>' + escHtml(e) + '</option>'; }).join('')
      + '</select></span></div>';

    html += '<div class="vrow"><span class="vk">Audiencia</span><span class="vv"><select data-card="' + k + '" data-lock="audiencia" onchange="setCardLock(this)"' + (MOTOR_STATE.audienceMulti === 'si' ? '' : ' disabled title="La audiencia por ficha solo se aplica con «Explorar 3 audiencias» = Sí; con No, las tres fichas comparten la audiencia del set."') + '>'
      + (isManual ? '<option value="PRESERVE"' + ((modeLocks.audiencia || {})[k] === 'PRESERVE' ? ' selected' : '') + '>Preservar (' + escHtml(v.audiencia) + ')</option>' : '')
      + '<option value="Auto"' + ((!((modeLocks.audiencia || {})[k]) || (modeLocks.audiencia || {})[k] === 'Auto') ? ' selected' : '') + '>Auto (' + escHtml(v.audiencia) + ')</option>'
      + audPool.map(function (a) { return '<option value="' + escHtml(a) + '"' + ((modeLocks.audiencia || {})[k] === a ? ' selected' : '') + '>' + escHtml(a) + audSuf + '</option>'; }).join('')
      + '</select></span></div>';
    html += '<div class="vrow"><span class="vk">Jerarquia</span><span class="vv"><select data-card="' + k + '" data-lock="jerarquia" onchange="setCardLock(this)">'
      + (isManual ? '<option value="PRESERVE"' + ((modeLocks.jerarquia || {})[k] === 'PRESERVE' ? ' selected' : '') + '>Preservar (' + escHtml(v.jerarquiaVisual) + ')</option>' : '')
      + '<option value="Auto"' + ((!((modeLocks.jerarquia || {})[k]) || (modeLocks.jerarquia || {})[k] === 'Auto') ? ' selected' : '') + '>Auto (' + escHtml(v.jerarquiaVisual) + ')</option>'
      + modes.map(function (m) { return '<option value="' + m + '"' + ((modeLocks.jerarquia || {})[k] === m ? ' selected' : '') + '>' + m + '</option>'; }).join('')
      + '</select></span></div>';
    html += '<div class="vrow"><span class="vk">Layout</span><span class="vv"><select data-card="' + k + '" data-lock="layout" onchange="setCardLock(this)">'
      + (isManual ? '<option value="PRESERVE"' + (layoutLocks[k] === 'PRESERVE' ? ' selected' : '') + '>Preservar (' + escHtml(String(v.layout).split(':')[0].trim()) + ')</option>' : '')
      + '<option value="Auto"' + ((!layoutLocks[k] || layoutLocks[k] === 'Auto') ? ' selected' : '') + '>Auto (' + escHtml(String(v.layout).split(':')[0].trim()) + ')</option>'
      + layoutPool.map(function (e) { return '<option value="' + escHtml(e) + '"' + (layoutLocks[k] === e ? ' selected' : '') + '>' + escHtml(String(e).split(':')[0].trim()) + '</option>'; }).join('')
      + '</select></span></div>';

    html += '<div class="vrow"><span class="vk">Motivo visual principal</span><span class="vv">'
      + '<select data-card="' + k + '" data-motivo="motivoVisual' + k + '" onchange="setCardMotivoVisual(this)">'
      + '<option value="auto">Auto</option>'
      + '<option value="personalizar">Personalizar</option>'
      + '</select>'
      + ' <input data-card="' + k + '" data-motivo="motivoVisualCustom' + k + '" placeholder="Ej: Cruz lineal" aria-label="Motivo visual principal de ' + n + '" onchange="setCardMotivoVisualInput(this)">'
      + (v.motivoUsuarioOmitido ? '<div class="hint">Esta ficha está bloqueada en SOLO_TEXTO: «' + escHtml(v.motivoUsuarioOmitido) + '» no se dibuja. Cambia la jerarquía para usarlo.</div>' : '')
      + '</span></div>';


    // Objeto: solo lectura (depende del concepto/banco, no es una decisión lockable).
    html += '<div class="vrow"><span class="vk">Objeto</span><span class="vv">' + escHtml(v.objeto) + '</span></div>';

    /* FIX 3D: el tratamiento (HEAVY/SOFT/MODERN) es una decisión creativa lockable. */
    var tLock = (modeLocks.tratamiento || {})[k] || 'Auto';
    html += '<div class="vrow"><span class="vk">Tratamiento</span><span class="vv"><select data-card="' + k + '" data-lock="tratamiento" onchange="setCardLock(this)">'
      + (isManual ? '<option value="PRESERVE"' + (tLock === 'PRESERVE' ? ' selected' : '') + '>Preservar (' + escHtml(_treatmentKey(v.tratamiento)) + ')</option>' : '')
      + '<option value="Auto"' + ((!tLock || tLock === 'Auto') ? ' selected' : '') + '>Auto (' + escHtml(_treatmentKey(v.tratamiento)) + ')</option>'
      + treatmentPool.map(function (t) { return '<option value="' + t + '"' + (tLock === t ? ' selected' : '') + '>' + t + '</option>'; }).join('')
      + '</select></span></div>';

    // Secundarios plegables para aligerar la ficha.
    const moreRows = [
      ['Tipografia', v.tipografia],
      ['Forma simbolo', v.formaSimbolo],
      ['Integracion', v.integracionTexto]
    ];
    html += '<details class="vmore"><summary>Más detalles</summary>';
    moreRows.forEach(function (r) {
      html += '<div class="vrow"><span class="vk">' + r[0] + '</span><span class="vv">' + escHtml(r[1]) + '</span></div>';
    });
    html += '</details>';

    html += '</div>';

    if (v._esquema) {
      html += '<div class="sws">';
      ['bg', 'dom', 'acc', 'ink'].forEach(function (c) {
        html += '<span class="sw" style="background:' + safeCssColor(v._esquema[c]) + '"></span>';
      });
      html += '</div>';
    }

    const treatmentKey = _treatmentKey(v.tratamiento);
    const treatmentOk = _treatmentSpecComplete(v.tratamiento);
    html += '<div class="fit-bar" title="Comprueba que la instrucción del tratamiento de esta tarjeta está completa; no revisa la imagen generada."><span class="' + (treatmentOk ? 'good' : 'bad') + '">' + escHtml(treatmentKey) + ': ' + (treatmentOk ? 'instrucción verificada en el prompt' : 'instrucción incompleta') + '</span></div>';
    html += '<div class="fit-bar" title="Compara las reglas del prompt con preferencias configuradas; no revisa la imagen generada ni certifica producción.">Reglas del prompt: audiencia <span class="val">' + (v.fitAudiencia || 0) + '/100</span> · producto <span class="val">' + (v.fitProducto || 0) + '/100</span></div>';

    card.innerHTML = html;
    root.appendChild(card);
  });

  /* FIX P0.1/P0.2: Cargar y sincronizar motivos visuales después de renderizar las fichas. */
  if (typeof document !== 'undefined' && typeof document.querySelector === 'function') {
    _loadMotivoVisual();
    _syncMotivoControls();
  }
}

function setCardLock(sel) {
  try {
    syncContext();
    var k = sel.getAttribute('data-card');
    var field = sel.getAttribute('data-lock');
    var lockMarket = memLocksMarket();
    var r = _setLockValue(lockMarket, MOTOR_STATE.product, field, k, sel.value);
    if (typeof rerollSingle === 'function') rerollSingle(k);
    _avisoLockSinPersistir(r, field, k);
  } catch (e) { console.warn(e); }
}

/* --- Matriz comparativa: reconstruirla siempre a partir de las fichas visibles --- */
function renderMatrix(result) {
  const root = document.getElementById('matrix');
  if (!root) return;
  if (!result || !result.set) {
    root.innerHTML = '<div class="empty-state">La matriz aparecerá después de crear los diseños.</div>';
    return;
  }

  const set = result.set;
  const columns = [
    ['Dirección', function (v, k) { return N[K.indexOf(k)] + ' · ' + _treatmentKey(v.tratamiento); }],
    ['Audiencia', function (v) { return v.audiencia; }],
    ['Estilo', function (v) { return v.estilo; }],
    ['Jerarquía', function (v) { return v.jerarquiaVisual; }],
    ['Objeto / símbolo', function (v) { return v.objeto; }],
    ['Layout', function (v) { return String(v.layout || '').split(':')[0]; }],
    ['Tipografía', function (v) { return v.tipografia; }],
    ['Tratamiento', function (v) { return v.tratamiento; }],
    ['Forma del símbolo', function (v) { return v.formaSimbolo; }],
    ['Integración texto-imagen', function (v) { return v.integracionTexto; }],
    ['Color', function (v) { return v.familiaColor; }]
  ];

  let html = '<table class="comparison-matrix"><thead><tr><th scope="col">Atributo</th>';
  K.forEach(function (k, i) { html += '<th scope="col">' + escHtml(N[i]) + '</th>'; });
  html += '</tr></thead><tbody>';
  columns.forEach(function (column) {
    html += '<tr><th scope="row">' + escHtml(column[0]) + '</th>';
    K.forEach(function (k) {
      const value = column[1](set[k] || {}, k);
      html += '<td>' + escHtml(value == null || value === '' ? '—' : String(value)) + '</td>';
    });
    html += '</tr>';
  });
  html += '</tbody></table>';
  root.innerHTML = html;
}

function _avisoLockSinPersistir(r, field, card) {
  if (!r || r.persisted !== false) return false;
  var st = document.getElementById('status');
  if (st) {
    st.textContent = 'El bloqueo de ' + field + ' (' + card + ') no se pudo guardar en el navegador (almacenamiento lleno o bloqueado): se mantiene solo en esta sesión y volverá a «Auto» al recargar la página.';
    st.className = 'bad';
  }
  return true;
}

function setCardMotivoVisual(sel) {
  try {
    const k = sel.getAttribute('data-card') || String(sel.id || '').replace('motivoVisual', '');
    const c = _motivoControls(k);
    const inp = sel.getAttribute('data-card') ? c.cardInp : c.panelInp;
    _setMotivoVisual(k, sel.value, inp ? inp.value : '');
  } catch (e) { console.warn(e); }
}

function setCardMotivoVisualInput(sel) {
  try {
    const k = sel.getAttribute('data-card') || String(sel.id || '').replace('motivoVisualCustom', '');
    const valor = String(sel.value || '').trim();
    _setMotivoVisual(k, valor ? 'personalizar' : 'auto', valor);
  } catch (e) { console.warn(e); }
}

function rerollSingle(keyLetter) {
  try {
    if (K.indexOf(keyLetter) === -1) return;
    if (!LAST_RESULT || !LAST_RESULT.set || !LAST_RESULT.set[keyLetter]) {
      crearLos3Disenos();
      return;
    }

    readStateFromDOM();
    if (!_requireResolvedMarketEngine('regenerar una ficha')) return;
    if (!_lastResultMatchesContext(LAST_RESULT)) {
      var staleContextStatus = document.getElementById('status');
      if (staleContextStatus) staleContextStatus.textContent = 'El mercado, la región o el producto cambió. Genera un nuevo conjunto antes de regenerar una ficha.';
      return;
    }
    MOTOR_STATE._rerollNonce = (Number(MOTOR_STATE._rerollNonce) || 0) + 1;
    var auds = resolveAudiences();
    var others = K.filter(function (x) { return x !== keyLetter; });
    var current = LAST_RESULT.set[keyLetter];
    var prevSet = LAST_RESULT.set;

    /* FIX 3D Fase 3c: locks de generación para rerollSingle.
       - La ficha seleccionada usa los locks del usuario (PRESERVE/FIXED/Auto).
       - Las otras dos se fuerzan a PRESERVE: se conservan íntegramente.
       - El overlay de 3b se aplica sobre la ficha regenerada. */
    var overlayLocks = JSON.parse(JSON.stringify(_effectiveLocks(prevSet)));
    others.forEach(function (o) {
      Object.keys(overlayLocks).forEach(function (f) {
        overlayLocks[f][o] = LOCK_PRESERVE;
      });
    });
    var genLocks = _generationLocks(overlayLocks, prevSet);
    _ACTIVE_GEN_LOCKS = genLocks;
    var preservation = { prevSet: prevSet, effectiveLocks: overlayLocks, targetKey: keyLetter };

    var locksNow = _resolveLocks();
    var chosenStyle = locksNow.estilo && locksNow.estilo[keyLetter] && locksNow.estilo[keyLetter] !== 'Auto'
      ? locksNow.estilo[keyLetter] : null;
    var fixedIdentity = _isLockedContactSet() ? {
      symbol: LAST_RESULT.set.A.objeto,
      funcionSimbolica: LAST_RESULT.set.A.funcionSimbolica,
      intencionEmocional: LAST_RESULT.set.A.intencionEmocional
    } : null;
    var best = null, bestScore = -1e9;
    var bestOk = null, bestOkScore = -1e9;
    var clashCount = {};
    var __dbgStats = { iter: 0, candNull: 0, nov: 0, clash: 0, same: 0, bestSet: 0, gateFail: 0, bestScoreFinal: -1e9 };

    var rerollNonceBase = Number(MOTOR_STATE._rerollNonce) || 0;
    try {
    for (var i = 0; i < 600; i++) {
      var cand;
      if (MOTOR_STATE.market === 'global_en' && keyLetter === 'A') {
        // En Global EN, A necesita variar la semilla de selección entre intentos;
        // restaurar el nonce evita afectar el estado de la siguiente generación.
        var nonceBeforeAttempt = MOTOR_STATE._rerollNonce;
        MOTOR_STATE._rerollNonce = rerollNonceBase + i;
        try { cand = buildCandidate(auds, fixedIdentity, preservation); }
        finally { MOTOR_STATE._rerollNonce = nonceBeforeAttempt; }
      } else {
        cand = buildCandidate(auds, fixedIdentity, preservation);
      }
      var v = cand && cand[keyLetter];
      __dbgStats.iter++;
      if (!cand) { __dbgStats.candNull++; continue; }
      if (!v || (chosenStyle && v.estilo !== chosenStyle)) { __dbgStats.nov++; continue; }

      // Exclusión dura anti-repetición: si repite CUALQUIER eje con las
      // conservadas se descarta aunque puntúe bien. El dado no negocia reglas.
      var keptCards = others.map(function (o) { return LAST_RESULT.set[o]; });
      var clashes = _ejesRepetidosConConservadas(v, keptCards);
      clashes.forEach(function (ax) { clashCount[ax] = (clashCount[ax] || 0) + 1; });
      if (clashes.length) { __dbgStats.clash++; continue; }

      // Puntuar conflictos en vez de descartar todos los candidatos:
      // el dado debe seguir funcionando aunque los pools sean restrictivos.
      var score = Math.random() * 2;
      if (v.estilo !== current.estilo) score += 18;
      if (v.layout !== current.layout) score += 14;
      if (v.tipografia !== current.tipografia) score += 12;
      if (v.formaSimbolo !== current.formaSimbolo) score += 10;
      if (v.integracionTexto !== current.integracionTexto) score += 8;
      if (v.familiaColor !== current.familiaColor) score += 5;
      if (v.objeto !== current.objeto && !_isLockedContactSet()) score += 10;
      if (v.tratamiento !== current.tratamiento) score += 4;

      others.forEach(function (o) {
        var w = LAST_RESULT.set[o];
        if (w.estilo === v.estilo) score -= 18;
        if (w.layout === v.layout) score -= 12;
        if (w.tipografia === v.tipografia) score -= 10;
        if (w.formaSimbolo === v.formaSimbolo) score -= 8;
        if (w.integracionTexto === v.integracionTexto) score -= 6;
        if (w.familiaColor === v.familiaColor) score -= 3;
        if (_treatmentKey(w.tratamiento) === _treatmentKey(v.tratamiento)) score -= 25;
      });

      var pat = { estilo: _getStyleBase(v.estilo), formaSimbolo: v.formaSimbolo, tratamiento: String(v.tratamiento).split(':')[0].trim(), layout: String(v.layout).split(':')[0].trim(), familiaColor: v.familiaColor };
      var cf = _findPatternConflicts(pat, memPatternMarket(), MOTOR_STATE.product);
      score += (cf.ok ? 8 : 0) - cf.maxMatches * 2;

      var differs = ['estilo','layout','tipografia','formaSimbolo','integracionTexto','familiaColor','objeto'].some(function (field) {
        return v[field] !== current[field];
      });
      if (!differs && !chosenStyle) { __dbgStats.same++; continue; }

      /* FIX 3D Fase 3c: validar el gate por candidato (igual que generateSet).
         El mejor puntaje no sirve si la ficha no supera el gate. */
      var testSetTmp = JSON.parse(JSON.stringify(LAST_RESULT.set));
      testSetTmp[keyLetter] = v;
      var evTmp = evaluaSetOk(testSetTmp);

      if (score > bestScore) { bestScore = score; best = v; }
      /* FIX 3D Fase 3c: se prefiere el mejor candidato que supera el gate; el
         mejor puntaje heurístico no sirve si la ficha no supera el gate. */
      if (evTmp && evTmp.passed && score > bestOkScore) { bestOk = v; bestOkScore = score; }
      if (bestOk && bestOkScore >= 55) break;
    }
    } finally {
      _ACTIVE_GEN_LOCKS = null;
    }
    if (!bestOk) {
      var noFitStatus = document.getElementById('status');
      var topClash = Object.keys(clashCount).sort(function (a, b) { return clashCount[b] - clashCount[a]; })[0];
      if (noFitStatus) noFitStatus.textContent = chosenStyle
        ? 'El estilo fijado no permite otra ficha distinta con los selectores actuales. Cambia el bloqueo de estilo o ajusta otro selector.'
        : (topClash
          ? 'No se encontró alternativa sin repetir ejes (bloquea: ' + topClash + '). Cambia un selector o quita un bloqueo y vuelve a tirar el dado.'
          : 'No se encontró una alternativa distinta. Cambia un selector y vuelve a tirar el dado.');
      return;
    }

    /* FIX 3D Fase 3c: validar ANTES de sobrescribir LAST_RESULT.
       Si la ficha regenerada no supera el gate, no se aplica ningún cambio. */
    var testSet = JSON.parse(JSON.stringify(LAST_RESULT.set));
    testSet[keyLetter] = bestOk;
    _vestirCalle(testSet, keyLetter, current);
    var _prevLocks = _ACTIVE_GEN_LOCKS;
    _ACTIVE_GEN_LOCKS = genLocks;
    var freshEval = evaluaSetOk(testSet);
    _ACTIVE_GEN_LOCKS = _prevLocks;
    if (!freshEval.passed) {
      var rejectStatus = document.getElementById('status');
      if (rejectStatus) rejectStatus.textContent = 'La ficha regenerada no supera el gate; no se aplicó. Cambia un selector o quita un bloqueo.';
      return;
    }

    // Sustituir únicamente la tarjeta elegida; A/B permanecen intactas al tirar C, etc.
    LAST_RESULT.set[keyLetter] = bestOk;
    try {
      const rerollColorChanges = auditFichaColors(current, bestOk, N[K.indexOf(keyLetter)]);
      if (rerollColorChanges.length) recordColorAudit(rerollColorChanges);
    } catch (e) { /* auditoría no bloquea el reroll */ }
    try { if (typeof _recordLayoutSet === 'function') _recordLayoutSet(LAST_RESULT.set); } catch (e) {}
    try { if (typeof _recordArchitectureSet === 'function') _recordArchitectureSet(LAST_RESULT.set); } catch (e) {}
    if (typeof limpiarQAVisual === 'function') limpiarQAVisual();
    LAST_RESULT.score = freshEval.score;
    LAST_RESULT.passed = freshEval.passed;
    const rerollSimilarity = _findCreativeSimilarityConflicts(bestOk);
    bestOk._similarityAudit = rerollSimilarity;
    const rerollAlerts = [];
    let rerollCompared = 0;
    K.forEach(function (cardKey) {
      const audit = LAST_RESULT.set[cardKey] && LAST_RESULT.set[cardKey]._similarityAudit;
      if (!audit) return;
      rerollCompared += audit.compared || 0;
      (audit.alerts || []).forEach(function (item) {
        rerollAlerts.push({ card: cardKey, similarity: item.similarity, createdAt: item.createdAt });
      });
    });
    LAST_RESULT.similarityAudit = { basis: 'metadata_only', available: true, compared: rerollCompared, alerts: rerollAlerts };
    try { window.LAST_RESULT = LAST_RESULT; } catch (e) {}
    try { window.V = LAST_RESULT.set; } catch (e) {}
    _recordPattern(bestOk, memPatternMarket(), MOTOR_STATE.product, {
      serie: MOTOR_STATE.serie,
      reroll: keyLetter,
      generationId: MOTOR_STATE._generationId,
      similarityRecord: _similarityRecordForCard(bestOk)
    });
    renderCards(LAST_RESULT);
    renderGates({ score: scoreSet(LAST_RESULT.set) });
    renderMatrix(LAST_RESULT);
    renderArbitro(LAST_RESULT);
    var outEl = document.getElementById('out');
    if (outEl) outEl.value = formatPrompt(LAST_RESULT);
    var rerollStatus = document.getElementById('status');
    if (rerollStatus) rerollStatus.textContent = N[K.indexOf(keyLetter)] + ' regenerada sin repetir ejes con las conservadas (10/10 verificado).';
  } catch (e) {
    console.warn(e);
    var errorStatus = document.getElementById('status');
    if (errorStatus) { errorStatus.textContent = 'No se pudo regenerar la ficha: ' + String(e && e.message ? e.message : 'error inesperado'); errorStatus.className = 'bad'; }
  }
}

/* --- Renderizado de gates --- */
function _qaBadgeHtml(st) {
  const titulo = 'Estos indicadores validan fichas y prompt; no inspeccionan el archivo de imagen generado.';
  if (!st || !st.total || !st.marcados) return '<span class="badge warn" title="' + titulo + '">QA visual pendiente</span>';
  if (st.marcados === st.total) return '<span class="badge good" title="' + titulo + '">QA visual verificada (manual): ' + st.marcados + '/' + st.total + ' · ' + new Date().toLocaleString() + '</span>';
  return '<span class="badge warn">QA visual: ' + st.marcados + '/' + st.total + '</span>';
}
function renderGates(result) {
  const gateEl = document.getElementById('gate');
  if (!gateEl || !result || !result.score) return;

  const m = result.score;
  let html = '';
  html += '<span class="badge ' + (m.diversity >= 55 ? 'good' : 'bad') + '">Diferencia: ' + m.diversity + '/100</span>';
  html += '<span class="badge ' + (m.fitAudienciaMin >= UMBRAL_AUDIENCIA_MIN ? 'good' : 'bad') + '">Audiencia mín: ' + m.fitAudienciaMin + '/100</span>';
  html += '<span class="badge ' + (m.fitProductoMin >= UMBRAL_PRODUCTO_MIN ? 'good' : 'bad') + '">Producto mín: ' + m.fitProductoMin + '/100</span>';
  html += '<span class="badge ' + (m.estilos.length >= 3 ? 'good' : 'warn') + '">' + m.estilos.length + ' estilos distintos</span>';
  if (_isSymbolConstancyRequired()) {
    html += '<span class="badge ' + (m.symbolStable ? 'good' : 'bad') + '" title="Comprueba que A/B/C conservan el mismo símbolo indicado en el prompt.">Símbolo constante</span>';
  } else {
    html += '<span class="badge blue" title="En Exploración cada ficha lleva su propio símbolo derivado del concepto; el ADN que se conserva es el concepto y el mensaje.">Símbolos por ficha</span>';
  }
  html += '<span class="badge ' + (m.treatmentsComplete ? 'good' : 'bad') + '" title="Comprueba que el prompt asigna HEAVY, SOFT y MODERN una vez cada uno; no inspecciona la imagen generada.">HEAVY · SOFT · MODERN</span>';
  html += '<span class="badge ' + (m.familias.length >= 3 ? 'good' : 'warn') + '">Paletas distintas</span>';
  html += _qaBadgeHtml(null);

  const similarityAudit = result.similarityAudit || (LAST_RESULT && LAST_RESULT.similarityAudit);
  if (similarityAudit && similarityAudit.available && similarityAudit.alerts && similarityAudit.alerts.length) {
    const top = similarityAudit.alerts[0];
    const axes = Object.keys(top.similarity.axes || {}).filter(function (axis) {
      return top.similarity.axes[axis] !== null && top.similarity.axes[axis] >= 0.7;
    });
    html += '<span class="badge warn" title="Comparación de metadatos del historial propio; no analiza imágenes finales. Ejes coincidentes: ' + escHtml(axes.join(', ')) + '. No es un rechazo automático.">Similitud interna: ' + similarityAudit.alerts.length + ' alerta(s) · ' + Math.round(top.similarity.overall * 100) + '%</span>';
  } else if (similarityAudit && similarityAudit.available && similarityAudit.compared > 0) {
    html += '<span class="badge" title="Sin alerta de similitud en los metadatos comparados. No equivale a una auditoría de imágenes.">Similitud interna: sin alerta</span>';
  } else if (similarityAudit && similarityAudit.available) {
    html += '<span class="badge" title="Aún no hay fichas históricas comparables en este mercado y producto.">Historial propio: sin comparables</span>';
  }

  gateEl.innerHTML = html;
}

/* --- Revisión visual manual: cierra el 'QA visual pendiente' con firma humana. */
function qaChecklistEstado() {
  let boxes = [];
  try {
    const root = document.getElementById('qaVisual');
    boxes = root ? Array.prototype.slice.call(root.querySelectorAll('input[type="checkbox"]')) : [];
  } catch (e) { boxes = []; }
  const marcados = boxes.filter(function (b) { return b && b.checked; }).length;
  return { marcados: marcados, total: boxes.length };
}
function actualizarQAVisual() {
  const estadoEl = document.getElementById('qaEstado');
  const gateEl = document.getElementById('gate');
  const st = qaChecklistEstado();
  const badge = _qaBadgeHtml(st);
  if (!estadoEl) { if (gateEl) gateEl.innerHTML = badge; return st; }
  if (!st.total || !st.marcados) {
    estadoEl.innerHTML = '<span class="badge">Revisión visual: pendiente</span>';
    if (gateEl) gateEl.innerHTML = badge;
    return st;
  }
  estadoEl.innerHTML = st.marcados === st.total
    ? '<span class="badge good">Revisión visual verificada (manual): ' + st.marcados + '/' + st.total + ' · ' + new Date().toLocaleString() + '</span>'
    : '<span class="badge warn">Revisión visual: ' + st.marcados + '/' + st.total + '</span>';
  if (gateEl) gateEl.innerHTML = badge;
  return st;
}
function limpiarQAVisual() {
  try {
    const root = document.getElementById('qaVisual');
    if (root) Array.prototype.slice.call(root.querySelectorAll('input[type="checkbox"]')).forEach(function (b) { b.checked = false; });
  } catch (e) {}
  actualizarQAVisual();
}

/* ============================================================
   ÁRBITRO DE SELECTORES — determinista, sin IA ni red.
   Comprueba que cada selector elegido por el usuario quedó
   reflejado en el prompt final y en las fichas. NO inspecciona
   la imagen generada: valida texto de prompt y coherencia A/B/C.
   ============================================================ */
function _arbNorm(s) {
  return String(s == null ? '' : s)
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[«»"'`´]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
function _arbHas(hay, needle) {
  const n = _arbNorm(needle);
  return !!n && hay.indexOf(n) !== -1;
}
function arbitroSelectores(promptText, result) {
  const res = result || LAST_RESULT;
  if (!res || !res.set) return null;
  const set = res.set;
  let raw = promptText;
  if (raw == null) {
    const outEl = document.getElementById ? document.getElementById('out') : null;
    raw = (outEl && outEl.value) ? outEl.value : (typeof formatPrompt === 'function' ? formatPrompt(res) : '');
  }
  const text = _arbNorm(raw);
  const checks = [];
  function add(grupo, etiqueta, ok, detalle) {
    checks.push({ grupo: grupo, etiqueta: etiqueta, ok: !!ok, detalle: ok ? '' : (detalle || '') });
  }

  // Contexto: mercado, idioma y directivas cultural/legal.
  add('Contexto', 'Mercado: ' + MOTOR_STATE.market,
    _arbHas(text, 'MERCADO: ' + MOTOR_STATE.market),
    'el prompt no declara el mercado activo');
  let langDir = '', cultDir = '', legalDir = '';
  try { if (typeof getLanguageDirective === 'function') langDir = getLanguageDirective(MOTOR_STATE.market, MOTOR_STATE.language); } catch (e) {}
  try { if (typeof getCulturalDirective === 'function') cultDir = getCulturalDirective(MOTOR_STATE.market); } catch (e) {}
  try { if (typeof getLegalDirective === 'function') legalDir = getLegalDirective(MOTOR_STATE.market, MOTOR_STATE.marketplace); } catch (e) {}
  add('Contexto', 'Idioma del diseño',
    !langDir || text.indexOf('idioma:') !== -1,
    'falta la directiva de idioma en el prompt');
  add('Contexto', 'Cultura y legal del mercado',
    (!cultDir || text.indexOf('cultura:') !== -1) && (!legalDir || text.indexOf('legal:') !== -1),
    'falta la directiva cultural o legal del mercado');

  // Producto: ubicación/escala y regla de mockups.
  add('Producto', 'Producto y ubicación: ' + MOTOR_STATE.product,
    text.indexOf('producto / ubicacion / escala:') !== -1,
    'el prompt no fija producto, ubicación y escala');
  const mockRule = typeof getMockupRule === 'function' ? getMockupRule(MOTOR_STATE.product) : '';
  /* [claude/correcciones-auditoria] Una regla vacía ya no aprueba: antes
     `!mockRule ||` daba verde cuando getMockupRule faltaba o devolvía ''. */
  add('Producto', 'Regla de presentación (mockups)',
    !!mockRule && _arbHas(text, String(mockRule).slice(0, 60)),
    mockRule ? 'la regla de mockups del producto no llegó al prompt'
             : 'no hay regla de mockups para este producto (getMockupRule ausente o vacía)');

  // Entrada del usuario (solo si la escribió).
  const conceptUsed = String((res.explorationBrief && res.explorationBrief.concept) || MOTOR_STATE.concept || '').trim();
  if (conceptUsed) add('Entrada', 'Concepto escrito presente', _arbHas(text, conceptUsed), 'el concepto no aparece literal en el prompt');
  const msg = String(MOTOR_STATE.message || '').trim();
  if (msg) add('Entrada', 'Mensaje visible presente', _arbHas(text, msg), 'el mensaje no aparece literal en el prompt');

  // Por ficha: estilo, audiencia, objeto, jerarquía y layout permitido.
  const allow = (typeof PRODUCT_LAYOUT_ALLOW !== 'undefined') ? PRODUCT_LAYOUT_ALLOW[MOTOR_STATE.product] : null;
  K.forEach(function (k, i) {
    const v = set[k] || {};
    const base = String(v.layout || '').split(':')[0].trim();
    const layoutOk = !allow || !allow.length || !!_composicionCalle(base) || allow.some(function (h) { return base.indexOf(h) === 0; });
    const faltas = [];
    if (!_arbHas(text, v.estilo)) faltas.push('estilo');
    if (!_arbHas(text, v.audiencia) && !_arbHas(text, _audienceDisplay(v.audiencia))) faltas.push('audiencia');
    if (!_arbHas(text, v.jerarquiaVisual)) faltas.push('jerarquía');
    const objetoOk = v.jerarquiaVisual === 'SOLO_TEXTO' ? _arbHas(text, 'recap ' + N[i]) : _arbHas(text, v.objeto);
    if (!objetoOk) faltas.push('objeto');
    // [claude/correcciones-auditoria] El motivo escrito por el usuario debe llegar literal.
    if (v.motivoUsuario && !_arbHas(text, v.motivoUsuario)) faltas.push('motivo del usuario');
    if (!layoutOk) faltas.push('layout fuera del catálogo del producto');
    add('Ficha ' + N[i], 'Estilo · audiencia · objeto · jerarquía',
      faltas.length === 0, faltas.join(', '));
  });

  // Anti-repetición de ejes duros entre A/B/C.
  const hardAxes = ['layout', 'tipografia', 'tratamiento', 'formaSimbolo', 'integracionTexto', 'distribucionTexto', 'tecnica'];
  const repetidos = hardAxes.filter(function (ax) {
    return new Set(K.map(function (k) { return set[k][ax]; })).size !== 3;
  });
  add('Diferencia A/B/C', 'Ejes duros sin repetir',
    repetidos.length === 0, repetidos.length ? 'repetidos: ' + repetidos.join(', ') : '');

  // Identidad visual secular: presencia literal y compatibilidad cromática.
  if (isSecularMarket()) {
    const vi = _resolveVisualIdentity();
    if (vi.primary) {
      add('Identidad', 'Identidad visual del usuario', _arbHas(text, vi.primary), 'la identidad visual declarada no llegó al prompt');
      const allowedFamilies = _secularPaletteFamilies(vi.primary + ' ' + vi.secondary);
      if (allowedFamilies.length) {
        const incompatible = K.filter(function (k) { return allowedFamilies.indexOf(set[k].familiaColor) === -1; });
        add('Color', 'Paleta compatible con identidad visual', incompatible.length === 0,
          incompatible.length ? 'familias fuera de identidad: ' + incompatible.map(function (k) { return k + '=' + set[k].familiaColor; }).join(', ') : '');
      }
    }
  }

  // Paleta: cuatro HEX distintos por ficha.
  const paletaMal = K.filter(function (k) {
    const e = set[k]._esquema;
    return e ? new Set([e.bg, e.dom, e.acc, e.ink]).size < 4 : false;
  });
  add('Color', 'Cuatro HEX distintos por ficha',
    paletaMal.length === 0,
    paletaMal.length ? 'poca variedad de tinta en ' + paletaMal.map(function (k) { return N[K.indexOf(k)]; }).join(', ') : '');

  const fallos = checks.filter(function (c) { return !c.ok; }).length;
  return { checks: checks, ok: fallos === 0, total: checks.length, fallos: fallos };
}
function renderArbitro(result) {
  const root = document.getElementById ? document.getElementById('arbitro') : null;
  if (!root) return null;
  const estadoEl = document.getElementById('arbitroEstado');
  const info = arbitroSelectores(null, result);
  if (!info) {
    root.innerHTML = '<div class="empty-state">Genera los 3 diseños para que el árbitro verifique los selectores.</div>';
    if (estadoEl) estadoEl.innerHTML = '<span class="badge">Árbitro: sin diseños</span>';
    return null;
  }
  let html = '<ul class="arbitro-list">';
  info.checks.forEach(function (c) {
    html += '<li class="arbitro-item ' + (c.ok ? 'ok' : 'bad') + '">' +
      '<span class="mk">' + (c.ok ? '✓' : '✗') + '</span>' +
      '<span class="grp">' + escHtml(c.grupo) + '</span>' +
      '<span class="et">' + escHtml(c.etiqueta) + '</span>' +
      (c.ok || !c.detalle ? '' : '<span class="dt">✗ Falta: ' + escHtml(c.detalle) + '</span>') +
      '</li>';
  });
  html += '</ul>';
  root.innerHTML = html;
  if (estadoEl) {
    estadoEl.innerHTML = info.ok
      ? '<span class="badge good">Árbitro: ' + info.total + '/' + info.total + ' selectores verificados en el prompt</span>'
      : '<span class="badge bad">Árbitro: ' + (info.total - info.fallos) + '/' + info.total + ' · ' + info.fallos + ' punto(s) a revisar</span>';
  }
  return info;
}
function limpiarArbitro() {
  const root = document.getElementById ? document.getElementById('arbitro') : null;
  const estadoEl = document.getElementById ? document.getElementById('arbitroEstado') : null;
  if (root) root.innerHTML = '<div class="empty-state">Genera los 3 diseños para que el árbitro verifique los selectores.</div>';
  if (estadoEl) estadoEl.innerHTML = '<span class="badge">Árbitro: sin diseños</span>';
}
function verificarArbitro() {
  const info = renderArbitro(LAST_RESULT);
  const statusEl = document.getElementById('status');
  if (info) {
    const v = _estadoUnificado(LAST_RESULT);
    if (statusEl) statusEl.innerHTML = v.html;
  }
  return info;
}

/* --- Estado unificado del set: score de calidad + Árbitro de selectores ---
   Punto crítico de la auditoría: el #status ya NO puede estar en verde ('Listo')
   mientras el Árbitro de selectores reporta fallos, ni en verde por score cuando
   el Árbitro detectó incoherencias. Antes el status salía del score aislado y el
   Árbitro se evaluaba aparte → 'Listo' verde con 2 fichas en rojo en el mismo
   viewport. Fuente única de verdad: el veredicto unificado. */
function _estadoUnificado(result) {
  const ev = (result && result.score) ? result.score : null;
  const info = (typeof arbitroSelectores === 'function') ? arbitroSelectores(null, result) : null;
  const okArb = info ? !!info.ok : !isSecularMarket();
  const totalArb = info ? (info.total || 0) : 0;
  const fallosArb = info ? (info.fallos || 0) : 0;
  const okScore = !!(result && result.passed);
  const effAud = (ev && typeof ev.fitAudienciaMin === 'number') ? ev.fitAudienciaMin : 0;
  const effProd = (ev && typeof ev.fitProductoMin === 'number') ? ev.fitProductoMin : 0;
  if (!info && isSecularMarket()) {
    return { ok: false, okScore: okScore, okArb: false, checks: null, fallos: 1, html: '<span class="warn">Árbitro pendiente: no se pudo verificar el prompt. La imagen tampoco está validada.</span>' };
  }
  if (!okScore) {
    const umbralMsg = (typeof _mensajeUmbral === 'function') ? _mensajeUmbral(ev) : '';
    const contractErrors = result && Array.isArray(result.creativeContractErrors) ? result.creativeContractErrors : [];
    const fallback = escHtml(umbralMsg || 'no supera los controles de calidad');
    const detail = contractErrors.length ? 'Contrato creativo: ' + contractErrors.join(' · ') : fallback;
    return { ok: false, okScore: false, okArb: okArb, checks: info, fallos: 0, html: '<span class="warn">Validación del set con fallos: ' + (contractErrors.length ? escHtml(detail) : detail) + '</span>' };
  }
  if (!okArb) {
    const checksOkArb = totalArb - fallosArb;
    return { ok: false, okScore: true, okArb: false, checks: info, fallos: fallosArb, html: '<span class="bad">Árbitro: ' + checksOkArb + '/' + totalArb + ' selectores verificados en el prompt · ' + fallosArb + ' punto(s) a revisar</span>' };
  }
  return { ok: true, okScore: true, okArb: true, checks: info, fallos: 0,
    html: '<span class="good">Prompt y selectores verificados · audiencia ' + effAud + '/100 · producto ' + effProd + '/100 · la aprobación visual de la imagen se registra por separado en Revisión visual</span>' };
}

/* --- Función principal: Crear los 3 diseños --- */
function crearLos3Disenos() {
  const statusEl = document.getElementById('status');
  const outEl = document.getElementById('out');

  if (statusEl) statusEl.innerHTML = '<span class="blue">Generando 3 direcciones…</span>';

  try {
    const result = generateSet();
    if (!result) return;

    const prompt = formatPrompt(result);
    if (outEl) outEl.value = prompt;
    if (typeof limpiarQAVisual === 'function') limpiarQAVisual();

    renderCards(result);
    renderGates(result);
    renderMatrix(result);
    renderArbitro(result);

    if (!prompt) {
      if (statusEl) statusEl.innerHTML = '<span class="bad">No salió el prompt: la combinación elegida se contradice. Pulsa «Crear los 3 diseños» otra vez; si se repite, pon en Auto lo que hayas fijado a mano.</span>';
      return;
    }

    // Estado unificado: score + Árbitro. Verde solo si AMBOS pasan.
    const verdict = _estadoUnificado(result);
    if (statusEl) statusEl.innerHTML = verdict.html;
  } catch (e) {
    console.error('[Motor] Error:', e);
    if (statusEl) statusEl.textContent = 'Error al generar: ' + String(e && e.message ? e.message : 'error inesperado');
  }
}

/* --- Validar set actual sin regenerar: lo que hace 'Validar set actual'. */
function validarSetActual() {
  const statusEl = document.getElementById('status');
  if (!LAST_RESULT || !LAST_RESULT.set) {
    if (statusEl) statusEl.innerHTML = '<span class="warn">No hay diseños. Primero crea los 3 diseños.</span>';
    return { ok: false, detalle: ['sin diseños'] };
  }
  if (!_lastResultMatchesContext(LAST_RESULT)) {
    _showStaleResultContext();
    return { ok: false, detalle: ['contexto distinto: genera un conjunto nuevo'] };
  }
  const ev = evaluaSetOk(LAST_RESULT.set);
  LAST_RESULT.score = ev.score;
  LAST_RESULT.passed = ev.passed;
  LAST_RESULT.creativeContractErrors = ev.creativeContract ? ev.creativeContract.errors : [];
  try { window.LAST_RESULT = LAST_RESULT; } catch (e) {}
  renderGates(LAST_RESULT);
  renderMatrix(LAST_RESULT);
  renderArbitro(LAST_RESULT);
  if (statusEl) {
    if (ev.passed) {
      // Verde por score exige verde por Árbitro: si el árbitro detectó fallos,
      // el estado visible no puede decir 'Validación OK'.
      const verdict = _estadoUnificado(LAST_RESULT);
      if (!verdict.ok) {
        statusEl.innerHTML = verdict.html;
        return { ok: false, detalle: ['árbitro de selectores con fallos: ' + (verdict.fallos || 0)] };
      }
      statusEl.innerHTML = verdict.html;
    } else {
      statusEl.innerHTML = '<span class="warn">Validación con fallos: ' + escHtml(ev.detalle.join(' · ')) + '</span>';
      return { ok: false, detalle: ev.detalle };
    }
  }
  return { ok: ev.passed, detalle: ev.detalle };
}

/* --- Copiar prompt --- */
async function copiarPrompt() {
  const outEl = document.getElementById('out');
  const statusEl = document.getElementById('status');
  if (!outEl || !outEl.value) {
    const contractErrors = (typeof LAST_RESULT !== 'undefined' && LAST_RESULT && Array.isArray(LAST_RESULT.creativeContractErrors))
      ? LAST_RESULT.creativeContractErrors : [];
    const reason = contractErrors.length
      ? 'No se puede copiar: contrato creativo rechazado. ' + contractErrors.join(' · ')
      : 'No hay prompt. Primero crea los 3 diseños.';
    if (statusEl) statusEl.innerHTML = '<span class="bad">' + escHtml(reason) + '</span>';
    return;
  }
  // Prompt obsoleto: la configuración cambió después de generar. El copiado
  // NUNCA se bloquea; solo se avisa para no pegar un prompt desconectado.
  let avisoObsoleto = '';
  try {
    if (window._PROMPT_SIG && typeof _promptSignature === 'function' && _promptSignature() !== window._PROMPT_SIG) {
      avisoObsoleto = 'La configuración cambió tras generar: si este prompt ya no corresponde a la interfaz, pulsa «Crear los 3 diseños».';
    }
  } catch (e) {}
  // El copiado nunca se bloquea: el umbral es un aviso, no una puerta.
  // Antes, un set por debajo del umbral no se copiaba y el botón parecía roto.
  let aviso = '';
  try {
    const lastScore = (typeof LAST_RESULT !== 'undefined' && LAST_RESULT && LAST_RESULT.score) ? LAST_RESULT.score : null;
    aviso = _mensajeUmbral(lastScore) || '';
  } catch (e) {}
  const avisoHtml = (aviso ? ' <span class="warn">Aviso: ' + escHtml(aviso) + '</span>' : '')
    + (avisoObsoleto ? ' <span class="warn">' + escHtml(avisoObsoleto) + '</span>' : '');
  try {
    await navigator.clipboard.writeText(outEl.value);
    if (statusEl) statusEl.innerHTML = '<span class="good">Prompt copiado. Pégalo en tu IA de imagen.</span>' + avisoHtml;
  } catch (e) {
    try { outEl.focus(); outEl.select(); document.execCommand('copy'); if (statusEl) statusEl.innerHTML = '<span class="good">Copiado con fallback.</span>' + avisoHtml; }
    catch (e2) { if (statusEl) statusEl.innerHTML = '<span class="bad">No se pudo copiar. Usa Ctrl+C.</span>'; }
  }
}

/* --- Copiar prompt por partes --- Los chats y las IAs web cortan entradas
   largas (~30K caracteres). Parte 1 = hasta «### 01B» sin incluirla; parte 2 =
   el resto. «Copiar el prompt» sigue copiando el 100%: esto es solo un atajo
   para pegados largos. Si el texto del prompt cambia, vuelve a empezar. */
var _promptParteCopia = 1;
var _promptParteTexto = null;
function _splitPrompt(texto) {
  if (!texto) return [];
  const i = texto.indexOf('### 01B');
  if (i > 0 && i < texto.length) {
    const a = texto.indexOf('=== REGLAS COMUNES'), f = texto.indexOf('=== FIN REGLAS COMUNES ===');
    const comun = (a >= 0 && f > a && a < i) ? texto.slice(a, f + '=== FIN REGLAS COMUNES ==='.length) + '\n' : '';
    return [texto.slice(0, i), comun + texto.slice(i)];
  }
  /* Sin «### 01B»: se corta en el salto de línea más cercano a la mitad
     (nunca a media frase) y se prefiere un salto de bloque (línea en blanco). */
  const mid = Math.ceil(texto.length / 2);
  const antes = texto.lastIndexOf('\n\n', mid);
  const despues = texto.indexOf('\n\n', mid);
  let corte = -1;
  let largoSalto = 2;
  if (antes > 0 && despues > 0) corte = (mid - antes) <= (despues - mid) ? antes : despues;
  else if (antes > 0 || despues > 0) corte = antes > 0 ? antes : despues;
  else { corte = texto.lastIndexOf('\n', mid); largoSalto = 1; }
  if (corte <= 0 || corte >= texto.length - 2) corte = mid;
  else corte += largoSalto;
  return [texto.slice(0, corte), texto.slice(corte)];
}
window._splitPrompt = _splitPrompt;
async function copiarPartePrompt() {
  const outEl = document.getElementById('out');
  const statusEl = document.getElementById('status');
  const btn = document.getElementById('btnCopyPart');
  if (!outEl || !outEl.value) {
    if (statusEl) statusEl.innerHTML = '<span class="bad">No hay prompt. Primero crea los 3 diseños.</span>';
    return;
  }
  const actual = outEl.value;
  if (_promptParteTexto !== actual) { _promptParteCopia = 1; _promptParteTexto = actual; }
  const partes = _splitPrompt(actual);
  const idx = _promptParteCopia === 2 ? 1 : 0;
  const texto = partes[idx] || '';
  let ok = false;
  try {
    await navigator.clipboard.writeText(texto);
    ok = true;
  } catch (e) {
    try {
      const ta = document.createElement('textarea');
      ta.value = texto;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      ok = true;
    } catch (e2) {}
  }
  const n = idx + 1;
  _promptParteCopia = n === 1 ? 2 : 1;
  if (btn) btn.textContent = 'Copiar parte ' + _promptParteCopia + '/2';
  if (statusEl) {
    statusEl.innerHTML = ok
      ? '<span class="good">Parte ' + n + '/2 copiada (' + texto.length + ' caracteres).</span> '
        + (n === 1
          ? '<span class="warn">Pégala en el chat y vuelve a pulsar para copiar la parte 2/2.</span>'
          : '<span class="info">Pega la parte 1 antes: parte 1 + parte 2 = prompt íntegro.</span>')
      : '<span class="bad">No se pudo copiar. Selecciona el área del prompt y usa Ctrl+C.</span>';
  }
}

/* --- Limpiar fichas --- */
function limpiarFichas() {
  const cards = document.getElementById('cards');
  const gate = document.getElementById('gate');
  const out = document.getElementById('out');
  const status = document.getElementById('status');
  if (cards) cards.innerHTML = '<div class="empty-state">Genera los 3 diseños para ver las fichas aquí.</div>';
  if (gate) gate.innerHTML = '<span class="badge">Aún no hay diseños</span>';
  if (typeof limpiarQAVisual === 'function') limpiarQAVisual();
  limpiarArbitro();
  renderMatrix(null);
  if (out) out.value = '';
  if (status) status.textContent = 'Fichas limpias. La memoria de patrones sigue activa.';
}

/* --- Borrar memoria (con doble confirmación) --- */
function borrarMemoria() {
  syncContext();
  if (!_confirmDestructive('¿Borrar toda la memoria de patrones, locks e historial de este mercado/producto?', 'BORRAR')) return;
  if (typeof clearPatternMemory === 'function') clearPatternMemory(memPatternMarket(), MOTOR_STATE.product);
  if (typeof clearLocks === 'function') clearLocks(memLocksMarket(), MOTOR_STATE.product);
  if (typeof clearSetHistory === 'function') clearSetHistory(memPatternMarket(), MOTOR_STATE.product);
  if (typeof clearCreativeMemory === 'function') clearCreativeMemory(memPatternMarket(), MOTOR_STATE.product);
  limpiarFichas();
  const status = document.getElementById('status');
  if (status) status.textContent = 'Memoria borrada completamente para este mercado/producto.';
}

/* --- Exponer funciones globales --- */
window.crearLos3Disenos = crearLos3Disenos;
window.copiarPrompt = copiarPrompt;
window.copiarPartePrompt = copiarPartePrompt;
window._splitPrompt = _splitPrompt;
window.limpiarFichas = limpiarFichas;
window.borrarMemoria = borrarMemoria;
window.rerollSingle = rerollSingle;
window.setCardLock = setCardLock;
window.setCardMotivoVisual = setCardMotivoVisual;
window.setCardMotivoVisualInput = setCardMotivoVisualInput;
window.arbitroSelectores = arbitroSelectores;
window.renderArbitro = renderArbitro;
window.verificarArbitro = verificarArbitro;
window.dominioEfectivo = dominioEfectivo;
window.memPatternMarket = memPatternMarket;
window.memLocksMarket = memLocksMarket;
window.MOTOR_STATE = MOTOR_STATE;
window.readStateFromDOM = readStateFromDOM;
window.getColorAudit = getColorAudit;
window.clearColorAudit = clearColorAudit;
window.renderColorAudit = renderColorAudit;

/* --- Enlace explícito de controles de la vista Taller --- */
(function bindTallerControls() {
  function keepOrDefault(select, preferred, fallback) {
    if (!select) return fallback;
    const values = Array.from(select.options).map(function (option) { return option.value; });
    select.value = values.indexOf(preferred) !== -1 ? preferred : fallback;
    return select.value;
  }

  function refreshSubnicheSelector(preserveCurrent) {
    const marketEl = document.getElementById('market');
    const regionEl = document.getElementById('region');
    const subnicheEl = document.getElementById('subniche');
    if (!marketEl || !regionEl || !subnicheEl) return;
    if (typeof getSubnicheOptionsHTML !== 'function') return;
    const market = marketEl.value;
    const region = regionEl.value;
    const previous = preserveCurrent ? subnicheEl.value : 'auto';
    subnicheEl.innerHTML = getSubnicheOptionsHTML(market, 'all', region, previous);
    keepOrDefault(subnicheEl, previous, 'auto');
  }

  function refreshContextSelectors(marketChanged) {
    const marketEl = document.getElementById('market');
    const regionEl = document.getElementById('region');
    if (!marketEl || !regionEl) return;
    const market = marketEl.value;

    if (marketChanged && typeof getRegionOptionsHTML === 'function') {
      const previousRegion = regionEl.value;
      regionEl.innerHTML = getRegionOptionsHTML(market, previousRegion);
      const fallbackRegion = typeof getDefaultRegionForMarket === 'function'
        ? getDefaultRegionForMarket(market) : 'global';
      keepOrDefault(regionEl, previousRegion, fallbackRegion);
    }

    refreshSubnicheSelector(!marketChanged);
    refreshAudienceSelector();
    refreshCreativeTerritorySelector();
  }

  function refreshAudienceSelector() {
    const select = document.getElementById('audienceSet');
    if (!select || typeof getAudienceSelectOptions !== 'function') return;
    const market = document.getElementById('market');
    const region = document.getElementById('region');
    const subniche = document.getElementById('subniche');
    const previous = select.value || 'Auto';
    select.innerHTML = getAudienceSelectOptions(
      region ? region.value : 'global',
      market ? market.value : 'global_en',
      subniche ? subniche.value : 'auto'
    );
    const allowed = Array.from(select.options).some(function (option) { return option.value === previous; });
    select.value = allowed ? previous : 'Auto';
    if (typeof MOTOR_STATE !== 'undefined') MOTOR_STATE.audienceSet = select.value;

    const helpEl = document.getElementById('audienceHelp');
    if (helpEl) {
      const subVal = subniche ? subniche.value : 'auto';
      const fallback = subVal && subVal !== 'auto'
        && typeof _audiencePoolIsMarketFallback === 'function'
        && _audiencePoolIsMarketFallback(
          region ? region.value : 'global',
          market ? market.value : 'global_en',
          subVal
        );
      helpEl.textContent = fallback
        ? 'El subnicho elegido no tiene perfiles propios en este mercado: el selector muestra el catálogo del mercado, no un filtro del subnicho.'
        : 'Auto resuelve según contexto; con «Explorar 3 audiencias» cada Auto usa la suya.';
      helpEl.className = fallback ? 'hint warn' : 'hint';
    }
  }

  function refreshCreativeTerritorySelector() {
    const select = document.getElementById('creativeTerritory');
    if (!select || typeof _CREATIVE_TERRITORIES === 'undefined') return;
    const market = (document.getElementById('market') || {}).value || MOTOR_STATE.market || '';
    const previous = select.value || 'auto';
    // Rebuild options: auto + compatible territories for this market
    const autoOpt = '<option value="auto">Auto — sin territorio fijado</option>';
    const opts = Object.keys(_CREATIVE_TERRITORIES).map(function (id) {
      const rec = _CREATIVE_TERRITORIES[id];
      const markets = Array.isArray(rec.compatibleMarkets) ? rec.compatibleMarkets : [];
      if (markets.length && market && markets.indexOf(market) === -1) return ''; // hide incompatible
      const label = rec.label_es || rec.label || id;
      return '<option value="' + escHtml(id) + '">' + escHtml(label) + '</option>';
    }).filter(Boolean).join('');
    select.innerHTML = autoOpt + opts;
    // Restore previous if still compatible
    const allowed = Array.from(select.options).some(function (o) { return o.value === previous; });
    select.value = allowed ? previous : 'auto';
    if (typeof MOTOR_STATE !== 'undefined') MOTOR_STATE.creativeTerritory = select.value;
  }

  function refreshPrintMethodSelector() {
    const productEl = document.getElementById('product');
    const methodEl = document.getElementById('printMethod');
    const capField = document.getElementById('capApplicationField');
    const stampField = document.getElementById('stampSideField');
    const sizeField = document.getElementById('stampSizeField');
    if (productEl && sizeField) sizeField.style.display = _TAMANOS_ESTAMPADO[productEl.value] ? '' : 'none';
    if (!productEl) return;

    const product = productEl.value;
    const sizeEl = document.getElementById('stampSize');
    const todaOpt = sizeEl && sizeEl.querySelector('option[value="toda"]');
    if (todaOpt) {
      todaOpt.hidden = todaOpt.disabled = product !== 'MOCHILA';
      if (product !== 'MOCHILA' && sizeEl.value === 'toda') { sizeEl.value = 'estandar'; MOTOR_STATE.stampSize = 'estandar'; }
    }
    if (capField) capField.style.display = product === 'GORRA' ? '' : 'none';
    if (stampField) stampField.style.display = product === 'DISPLATE' ? 'none' : '';
    const dgField = document.getElementById('displateGenreField');
    const dgSel = document.getElementById('displateGenre');
    if (dgField) dgField.style.display = product === 'DISPLATE' ? '' : 'none';
    if (dgSel && dgSel.options.length <= 1 && typeof DISPLATE_GENEROS !== 'undefined') {
      DISPLATE_GENEROS.forEach(function (g) { const o = document.createElement('option'); o.value = g.id; o.textContent = g.label; dgSel.appendChild(o); });
    }
    if (!methodEl || typeof getPrintMethods !== 'function') return;

    const labels = typeof PRINT_METHOD_LABELS !== 'undefined' ? PRINT_METHOD_LABELS : {};
    const methods = getPrintMethods(product);
    const allowed = methods.length ? methods : ['auto'];
    const previous = methodEl.value || 'auto';
    methodEl.innerHTML = allowed.map(function (id) {
      const label = labels[id] || id;
      return '<option value="' + escHtml(id) + '">' + escHtml(label) + '</option>';
    }).join('');
    const valid = allowed.indexOf(previous) !== -1;
    methodEl.value = valid ? previous : 'auto';
    if (methodEl.value !== 'auto' && allowed.indexOf(methodEl.value) === -1) methodEl.value = allowed[0] || 'auto';
  }

  function bind() {
    const market = document.getElementById('market');
    const region = document.getElementById('region');
    const subniche = document.getElementById('subniche');
    const product = document.getElementById('product');
    const aestheticPreference = document.getElementById('aestheticPreference');

    // Leer el contexto real del formulario antes de recuperar una preferencia guardada.
    syncContext();
    if (aestheticPreference) {
      if (typeof getAestheticPreferenceOptions === 'function') {
        aestheticPreference.innerHTML = getAestheticPreferenceOptions();
      }
      MOTOR_STATE.aestheticPreference = loadAestheticPreference();
      aestheticPreference.value = MOTOR_STATE.aestheticPreference;
      if (!aestheticPreference.__podAestheticPreferenceBound) {
        aestheticPreference.addEventListener('change', function () {
          setAestheticPreference(this.value || 'auto');
        });
        aestheticPreference.__podAestheticPreferenceBound = true;
      }
    }

    if (product && !product.__podPrintMethodBound) {
      product.addEventListener('change', function () {
        // Capture phase: persistir el contexto anterior antes de cualquier listener
        // de burbuja que pueda sincronizar MOTOR_STATE con el producto nuevo.
        _saveMotivoVisual(); // Guardar motivos del producto actual
        switchVisualIdentityContext(syncAestheticPreferenceContext);
        refreshPrintMethodSelector();
        // Cargar motivos del nuevo producto
        if (typeof document !== 'undefined' && typeof document.querySelector === 'function') {
          _loadMotivoVisual();
          _syncMotivoControls();
        }
      }, true);
      product.__podPrintMethodBound = true;
    }
    refreshPrintMethodSelector();

    const brandSelect = document.getElementById('brand');
    if (brandSelect && !brandSelect.__podBrandContextBound) {
      brandSelect.addEventListener('change', function () {
        // Guardar la identidad bajo la marca anterior antes de sincronizar la nueva.
        switchVisualIdentityContext(syncContext);
        const territorySelect = document.getElementById('creativeTerritory');
        MOTOR_STATE.creativeTerritory = loadCreativeTerritory();
        if (territorySelect) territorySelect.value = MOTOR_STATE.creativeTerritory;
        MOTOR_STATE.decisionMode = loadDecisionMode();
        const decisionSelect = document.getElementById('decisionMode');
        if (decisionSelect) decisionSelect.value = MOTOR_STATE.decisionMode;
        const aestheticSelect = document.getElementById('aestheticPreference');
        MOTOR_STATE.aestheticPreference = loadAestheticPreference();
        if (aestheticSelect) aestheticSelect.value = MOTOR_STATE.aestheticPreference;
        refreshContextSelectors(true);
      }, true);
      brandSelect.__podBrandContextBound = true;
    }

    if (market && !market.__podAudienceRefreshBound) {
      market.addEventListener('change', function () {
        // Capture phase: guardar la identidad con el contexto previo antes de que
        // listeners de burbuja (p. ej. cascadeUpdate) actualicen MOTOR_STATE.
        switchVisualIdentityContext(syncContext);
        refreshContextSelectors(true);
        // [claude/correcciones-auditoria] Motivos del nuevo mercado en panel y fichas.
        _loadMotivoVisual();
        _syncMotivoControls();
      }, true);
      market.__podAudienceRefreshBound = true;
    }
    if (region && !region.__podAudienceRefreshBound) {
      region.addEventListener('change', function () {
        syncContext();
        refreshContextSelectors(false);
        _loadMotivoVisual();
        _syncMotivoControls();
      });
      region.__podAudienceRefreshBound = true;
    }
    if (subniche && !subniche.__podAudienceRefreshBound) {
      subniche.addEventListener('change', refreshAudienceSelector);
      subniche.__podAudienceRefreshBound = true;
    }

    const creativeTerritory = document.getElementById('creativeTerritory');
    if (creativeTerritory) {
      if (!creativeTerritory.__podCreativeTerritoryBound) {
        creativeTerritory.addEventListener('change', function () {
          setCreativeTerritory(this.value);
          const statusEl2 = document.getElementById('status');
          if (statusEl2) statusEl2.textContent = 'Territorio creativo: ' + (this.value || 'auto') + '.';
        });
        creativeTerritory.__podCreativeTerritoryBound = true;
      }
      const storedCreative = loadCreativeTerritory();
      if (storedCreative) creativeTerritory.value = storedCreative;
    }

    /* FIX 3C: identidad visual del usuario (input de texto libre). */
    const visualIdentityInput = document.getElementById('visualIdentity');
    if (visualIdentityInput) {
      if (!visualIdentityInput.__podVisualIdentityBound) {
        visualIdentityInput.addEventListener('input', function () {
          setVisualIdentity(this.value);
        });
        visualIdentityInput.__podVisualIdentityBound = true;
      }
      const storedVI = loadVisualIdentity();
      if (storedVI) visualIdentityInput.value = storedVI;
    }

    /* FIX 3D: modo de decisión (auto / assisted / manual). */
    const decisionModeSel = document.getElementById('decisionMode');
    if (decisionModeSel) {
      if (!decisionModeSel.__podDecisionModeBound) {
        decisionModeSel.addEventListener('change', function () {
          setDecisionMode(this.value);
          const st = document.getElementById('status');
          if (st) st.textContent = 'Modo de decisión: ' + _normalizeDecisionMode(this.value) + '.';
        });
        decisionModeSel.__podDecisionModeBound = true;
      }
      const storedDM = loadDecisionMode();
      decisionModeSel.value = storedDM;
    }

    /* FIX P0.1: Cargar motivos visuales persistidos al inicializar. */
    if (typeof document !== 'undefined' && typeof document.querySelector === 'function') {
      _loadMotivoVisual();
      _syncMotivoControls();
      /* [claude/correcciones-auditoria] Conectar el panel «La idea»: antes estos
         controles no tenían ningún listener y no llegaban al prompt. */
      K.forEach(function (k) {
        const c = _motivoControls(k);
        if (c.panelSel && !c.panelSel.__podMotivoBound) {
          c.panelSel.addEventListener('change', function () { setCardMotivoVisual(this); });
          c.panelSel.__podMotivoBound = true;
        }
        if (c.panelInp && !c.panelInp.__podMotivoBound) {
          c.panelInp.addEventListener('change', function () { setCardMotivoVisualInput(this); });
          c.panelInp.__podMotivoBound = true;
        }
      });
    }

    refreshContextSelectors(true);
    // [claude/correcciones-auditoria] Recargar motivos con el contexto ya repoblado.
    syncContext();
    _loadMotivoVisual();
    _syncMotivoControls();

    /* [claude/correcciones-auditoria] Tras recargar (F5) el navegador restaura los
       valores del formulario DESPUÉS de DOMContentLoaded. Hasta entonces el estado
       interno seguía en el mercado por defecto y el motivo propio se buscaba bajo
       otra clave (p. ej. colombia/todas en vez de gospel_es/universal_es): la
       pantalla quedaba en Gospel pero el motivo aparecía en «Auto». Se vuelve a
       sincronizar cuando el navegador ya terminó de restaurar. */
    const resyncTrasRestaurar = function () {
      try { syncContext(); _loadMotivoVisual(); _syncMotivoControls(); } catch (e) { /* sin efecto */ }
    };
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      const diferir = function (f) { if (typeof setTimeout === 'function') setTimeout(f, 0); else f(); };
      if (document.readyState === 'complete') diferir(resyncTrasRestaurar);
      else window.addEventListener('load', function () { diferir(resyncTrasRestaurar); }, { once: true });
      window.addEventListener('pageshow', function (ev) { if (ev && ev.persisted) resyncTrasRestaurar(); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind, { once: true });
  else bind();
})();
