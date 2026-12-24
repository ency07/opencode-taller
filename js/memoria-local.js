(function () {
  'use strict';

  /* ============================================================
     MEMORIA LOCAL — Taller POD Comercial Multi-Mercado
     Gestiona persistencia local, locks, banco personal, historial,
     memoria creativa, patrones anti-repetición y export/import.
     No genera prompts. No toca IA. No depende de imágenes.
     ============================================================ */

  const MEM_PREFIX = 'POD2|';

  const POD_LS = (function () {
    let mem = {};
    let ok = false;

    try {
      window.localStorage.setItem('__pod_test__', '1');
      window.localStorage.removeItem('__pod_test__');
      ok = true;
    } catch (e) {
      ok = false;
    }

    /* Lote: mientras dura una generación, las lecturas y escrituras quedan en memoria y
       se guardan una sola vez al final (antes eran unas 200.000 lecturas y 12.000 escrituras). */
    let cache = null, cambios = null;
    const tiene = function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); };

    const api = {
      lote: function (fn) {
        if (cache) return fn();
        cache = Object.create(null); cambios = Object.create(null);
        try { return fn(); }
        finally {
          const valores = cache, pendientes = Object.keys(cambios);
          cache = null; cambios = null;
          pendientes.forEach(function (k) {
            if (valores[k] === null) api.removeItem(k); else api.setItem(k, valores[k]);
          });
        }
      },
      getItem: function (k) {
        if (cache) {
          if (!tiene(cache, k)) cache[k] = api.leer(k);
          return cache[k];
        }
        return api.leer(k);
      },
      leer: function (k) {
        if (Object.prototype.hasOwnProperty.call(mem, k)) return mem[k];
        if (ok) {
          try {
            return window.localStorage.getItem(k);
          } catch (e) {
            return null;
          }
        }
        return null;
      },
      setItem: function (k, v) {
        if (cache) { cache[k] = String(v); cambios[k] = true; return ok; }
        if (ok) {
          try {
            window.localStorage.setItem(k, v);
            delete mem[k];
            // Central hook: every POD2 write (including callers using POD_LS
            // directly) is recorded after a global clear. The marker itself is
            // excluded to prevent recursion.
            if (String(k).indexOf(MEM_PREFIX) === 0 &&
                k !== GLOBAL_MEMORY_CLEAR_KEY &&
                typeof _recordGlobalMemoryWrite === 'function' &&
                _recordGlobalMemoryWrite(k) !== true) return false;
            return true;
          } catch (e) {
            // storage full or blocked; fallback to session memory (not durable)
            mem[k] = String(v);
            return false;
          }
        }
        mem[k] = String(v);
        // Fallback is session-only: never report it as durable persistence.
        return false;
      },
      removeItem: function (k) {
        if (cache) { cache[k] = null; cambios[k] = true; return; }
        delete mem[k];
        if (ok) {
          try {
            window.localStorage.removeItem(k);
          } catch (e) {
            // ignore
          }
        }
      },
      keys: function () {
        const reales = api.clavesGuardadas();
        if (!cache) return reales;
        const out = reales.filter(function (k) { return cache[k] !== null; });
        Object.keys(cambios).forEach(function (k) { if (cache[k] !== null && out.indexOf(k) === -1) out.push(k); });
        return out;
      },
      clavesGuardadas: function () {
        if (ok) {
          try {
            const ks = Object.keys(window.localStorage);
            Object.keys(mem).forEach(function (mk) {
              if (ks.indexOf(mk) === -1) ks.push(mk);
            });
            return ks;
          } catch (e) {
            return Object.keys(mem);
          }
        }
        return Object.keys(mem);
      }
    };
    return api;
  })();

  function safeAsk(message) {
    try {
      return window.confirm(message);
    } catch (e) {
      return true;
    }
  }

  function safeTell(message) {
    try {
      window.alert(message);
    } catch (e) {
      // ignore
    }
  }

  function confirmDestructive(message, expected) {
    expected = String(expected || 'BORRAR').toUpperCase();
    try {
      const response = window.prompt(
        message + '\nEscribe ' + expected + ' para confirmar.',
        ''
      );
      return String(response || '').trim().toUpperCase() === expected;
    } catch (e) {
      return false;
    }
  }

  const BRAND_SCOPED_FAMILIES = { locks: true, patterns: true, visualIdentity: true, creativeTerritory: true, decisionMode: true, aestheticPreference: true, styleRecentSets: true };

  function _defaultBrandScopeForMarket(market) {
    const marketId = String(market || (typeof MOTOR_STATE !== 'undefined' && MOTOR_STATE.market) || '').split('|')[0].trim();
    if (['colombia', 'global_es', 'gospel_es', 'latam', 'spain', 'diaspora_col'].indexOf(marketId) !== -1) return 'BERESHITH_CO';
    if (marketId === 'gospel_en') return 'CrossLampCo';
    if (marketId === 'global_en' || marketId === 'anglo') return 'TOBE_DEPT';
    return 'UNBRANDED';
  }

  function _brandScopeForMarket(market) {
    let selected = 'auto';
    try { selected = String((typeof MOTOR_STATE !== 'undefined' && MOTOR_STATE.brand) || 'auto').trim(); } catch (e) {}
    if (selected === 'BERESHITH_CO' || selected === 'CrossLampCo' || selected === 'TOBE_DEPT') return selected;
    return _defaultBrandScopeForMarket(market);
  }

  function memKey(parts) {
    const clean = (Array.isArray(parts) ? parts : [parts]).map(function (p) {
      return String(p === undefined || p === null ? '' : p).trim();
    });
    if (clean.length > 1 && BRAND_SCOPED_FAMILIES[clean[0]]) {
      clean.splice(1, 0, _brandScopeForMarket(clean[1]));
    }
    return MEM_PREFIX + clean.join('|');
  }

  function getRaw(key) {
    const current = POD_LS.getItem(key);
    if (current !== null && current !== undefined) return current;
    // Legacy keys had no brand segment. Attribute them only to the brand that
    // is the deterministic default for that market; never copy them to both brands.
    try {
      const prefix = MEM_PREFIX;
      if (String(key).indexOf(prefix) !== 0) return current;
      const parts = String(key).slice(prefix.length).split('|');
      if (!BRAND_SCOPED_FAMILIES[parts[0]] || parts.length < 4) return current;
      const brand = parts[1];
      const market = parts[2];
      if (brand !== _defaultBrandScopeForMarket(market)) return current;
      const legacyKey = prefix + [parts[0]].concat(parts.slice(2)).join('|');
      const legacy = POD_LS.getItem(legacyKey);
      if (legacy === null || legacy === undefined) return current;
      POD_LS.setItem(key, legacy);
      return legacy;
    } catch (e) { return current; }
  }

  function setRaw(key, value) {
    return POD_LS.setItem(key, value) === true;
  }

  function removeRaw(key) {
    POD_LS.removeItem(key);
  }

  function getJSON(key, fallback) {
    try {
      const raw = getRaw(key);
      if (!raw) return fallback;
      const value = JSON.parse(raw);
      // Un tombstone debe comportarse como dato ausente para todos los loaders,
      // incluidos los que no tienen lógica específica de sincronización.
      if (value && value.__podDeleted === true) return fallback;
      return value;
    } catch (e) {
      return fallback;
    }
  }

  const GLOBAL_MEMORY_CLEAR_KEY = MEM_PREFIX + '__globalClear';

  function _readGlobalMemoryClear() {
    const marker = getJSON(GLOBAL_MEMORY_CLEAR_KEY, null);
    if (!marker || marker.__podGlobalClear !== true || !Number.isFinite(Date.parse(marker.deletedAt || ''))) return null;
    if (!marker.preservedKeys || typeof marker.preservedKeys !== 'object' || Array.isArray(marker.preservedKeys)) marker.preservedKeys = {};
    return marker;
  }

  function _recordGlobalMemoryWrite(key) {
    if (!key || key === GLOBAL_MEMORY_CLEAR_KEY || String(key).indexOf(MEM_PREFIX) !== 0) return true;
    const marker = _readGlobalMemoryClear();
    if (!marker) return true;
    // A write in the same millisecond as clear must still be newer than the clear barrier.
    const clearEpoch = Date.parse(marker.deletedAt) || 0;
    const now = Date.now();
    marker.preservedKeys[key] = new Date(now > clearEpoch ? now : clearEpoch + 1).toISOString();
    return POD_LS.setItem(GLOBAL_MEMORY_CLEAR_KEY, JSON.stringify(marker)) === true;
  }

  function setJSON(key, value) {
    try {
      return POD_LS.setItem(key, JSON.stringify(value)) === true;
    } catch (e) {
      return false;
    }
  }

  function listMemoryKeys() {
    return POD_LS.keys().filter(function (k) {
      return String(k).indexOf(MEM_PREFIX) === 0;
    });
  }

  /* ============================================================
     ENDURECIMIENTO DE IMPORTACIÓN (RT-032.1)
     Lanes, validación y límites defensivos para importación/fusión.
     ============================================================ */

  const MEM_MAX_IMPORT_BYTES = 8 * 1024 * 1024;   // 8 MB por archivo de importación (bytes UTF-8)
  const MEM_MAX_KEYS = 2000;                      // máximo de claves en una importación
  const MEM_MAX_KEY_LEN = 200;                    // longitud máxima de una clave
  const MEM_MAX_VALUE_LEN = 512 * 1024;           // 512 KB por valor individual (bytes UTF-8)
  const MEM_MAX_ARRAY_ITEMS = 5000;               // máximo de elementos por array
  const MEM_MAX_JSON_DEPTH = 32;                  // profundidad máxima de anidación
  const MEM_FORBIDDEN_KEYS = ['__proto__', 'constructor', 'prototype'];

  function _safeParseJSON(text) {
    try {
      return { ok: true, value: JSON.parse(text) };
    } catch (e) {
      return { ok: false, error: e };
    }
  }

  // Longitud real en bytes UTF-8 (text.length cuenta unidades UTF-16, no bytes).
  function _byteLength(text) {
    if (typeof TextEncoder !== 'undefined') {
      try { return new TextEncoder().encode(text).length; } catch (e) { /* fallback */ }
    }
    let bytes = 0;
    for (let i = 0; i < text.length; i++) {
      const code = text.charCodeAt(i);
      if (code < 0x80) bytes += 1;
      else if (code < 0x800) bytes += 2;
      else if (code >= 0xD800 && code <= 0xDBFF) { bytes += 4; i++; }
      else bytes += 3;
    }
    return bytes;
  }

  // Profundidad máxima de anidación en un valor importado
  function _jsonDepth(value, depth) {
    if (depth > MEM_MAX_JSON_DEPTH) return depth;
    if (value && typeof value === 'object') {
      let max = depth;
      const keys = Object.keys(value);
      for (let i = 0; i < keys.length; i++) {
        const d = _jsonDepth(value[keys[i]], depth + 1);
        if (d > max) max = d;
      }
      return max;
    }
    return depth;
  }

  // Un valor es un string JSON; verifica que su estructura interna no exceda la profundidad
  function _exceedsDepth(value) {
    const parsed = _safeParseJSON(value);
    if (!parsed.ok) return false; // no es JSON interno; los consumidores ya lo manejan
    return _jsonDepth(parsed.value, 0) > MEM_MAX_JSON_DEPTH;
  }

  function _isForbiddenKey(k) {
    const s = String(k);
    return MEM_FORBIDDEN_KEYS.indexOf(s) !== -1 || s === '' || s === 'null';
  }

  // Valida que la clave respete el formato POD2|<sección>[|sub...]
  function _isValidMemoryKey(k) {
    const s = String(k);
    if (s.indexOf(MEM_PREFIX) !== 0) return false;
    if (s.length > MEM_MAX_KEY_LEN) return false;
    if (_isForbiddenKey(s)) return false;
    // Debe tener al menos una sección después del prefijo
    const rest = s.slice(MEM_PREFIX.length);
    if (!rest || rest.indexOf('|') === 0) return false;
    return true;
  }

  // Validación de valor individual: debe ser string (JSON) y no exceder límite
  function _isValidMemoryValue(v) {
    if (typeof v !== 'string') return false;
    if (_byteLength(v) > MEM_MAX_VALUE_LEN) return false;
    return true;
  }

  // Cuenta el total de claves y verifica límites de un objeto importado
  function _checkImportLimits(data) {
    const keys = Object.keys(data);
    if (keys.length > MEM_MAX_KEYS) {
      return { ok: false, error: 'Demasiadas claves (' + keys.length + ', máximo ' + MEM_MAX_KEYS + ')' };
    }
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (k.length > MEM_MAX_KEY_LEN) {
        return { ok: false, error: 'Clave demasiado larga: ' + k.substring(0, 60) + '…' };
      }
    }
    return { ok: true, keyCount: keys.length };
  }

  /* ============================================================
     CONFIGURACIÓN DE PATRONES ANTI-REPETICIÓN
     ============================================================ */

  const DEFAULT_PATTERN_CONFIG = {
    window: 12,
    tolerance: 2
  };

  function getPatternConfig() {
    const saved = getJSON(memKey(['config', 'patterns']), {});
    return Object.assign({}, DEFAULT_PATTERN_CONFIG, saved || {});
  }

  function savePatternConfig(config) {
    return setJSON(
      memKey(['config', 'patterns']),
      Object.assign({}, DEFAULT_PATTERN_CONFIG, config || {})
    );
  }

  /* ============================================================
     PATRONES VISUALES ANTI-REPETICIÓN
     Patrón real: estilo + forma + tratamiento + layout + familia color.
     No usa audiencia como eje visual.
     ============================================================ */

  const PATTERN_AXES = [
    'estilo',
    'formaSimbolo',
    'tratamiento',
    'layout',
    'familiaColor'
  ];

  function baseStyleValue(value) {
    return String(value || '')
      .split(' × ')[0]
      .trim();
  }

  function basePrefixValue(value) {
    return String(value || '')
      .split(':')[0]
      .trim();
  }

  function normalizePattern(card) {
    card = card || {};
    const pattern = {};
    pattern.estilo = baseStyleValue(card.estilo);
    pattern.formaSimbolo = String(card.formaSimbolo || '').trim();
    pattern.tratamiento = basePrefixValue(card.tratamiento);
    pattern.layout = basePrefixValue(card.layout);
    pattern.familiaColor = String(card.familiaColor || '').trim();
    return pattern;
  }

  function countEqualAxes(a, b) {
    let count = 0;
    PATTERN_AXES.forEach(function (axis) {
      const va = String((a || {})[axis] || '').trim();
      const vb = String((b || {})[axis] || '').trim();
      if (va && va === vb) count += 1;
    });
    return count;
  }

  function loadPatternMemory(market, product) {
    const value = getJSON(memKey(['patterns', market, product]), []);
    return value && value.__podDeleted === true ? [] : (Array.isArray(value) ? value : []);
  }

  function savePatternMemory(market, product, memory) {
    return setJSON(
      memKey(['patterns', market, product]),
      (memory || []).slice(-80)
    );
  }

  function findPatternConflicts(pattern, market, product, config) {
    config = config || getPatternConfig();
    const memory = loadPatternMemory(market, product).slice(
      -(config.window || DEFAULT_PATTERN_CONFIG.window)
    );

    const conflicts = [];
    let maxMatches = 0;

    memory.forEach(function (entry, index) {
      const matches = countEqualAxes(pattern, entry.pattern || {});
      if (matches > maxMatches) maxMatches = matches;

      if (matches > (config.tolerance || DEFAULT_PATTERN_CONFIG.tolerance)) {
        conflicts.push({
          index: index,
          matches: matches,
          entry: entry
        });
      }
    });

    return {
      ok: conflicts.length === 0,
      conflicts: conflicts,
      maxMatches: maxMatches
    };
  }

  function recordPattern(card, market, product, meta) {
    const pattern = normalizePattern(card);
    const memory = loadPatternMemory(market, product);

    memory.push({
      t: new Date().toISOString(),
      pattern: pattern,
      meta: meta || {}
    });

    savePatternMemory(market, product, memory);
    return pattern;
  }

  function clearPatternMemory(market, product) {
    return setJSON(memKey(['patterns', market, product]), {
      __podDeleted: true,
      deletedAt: new Date().toISOString()
    });
  }

  /* ============================================================
     LOCKS DE SELECTORES POR TARJETA
     ============================================================ */

  function defaultLocks() {
    return {
      estilo: { A: 'Auto', B: 'Auto', C: 'Auto' },
      audiencia: { A: 'Auto', B: 'Auto', C: 'Auto' },
      jerarquia: { A: 'Auto', B: 'Auto', C: 'Auto' },
      layout: { A: 'Auto', B: 'Auto', C: 'Auto' },
      tratamiento: { A: 'Auto', B: 'Auto', C: 'Auto' }
    };
  }

  function loadLocks(market, product) {
    const saved = getJSON(memKey(['locks', market, product]), {});
    const base = defaultLocks();
    if (saved && saved.__podDeleted === true) return base;

    ['estilo', 'audiencia', 'jerarquia', 'layout', 'tratamiento'].forEach(function (field) {
      ['A', 'B', 'C'].forEach(function (card) {
        if (saved && saved[field] && saved[field][card]) {
          base[field][card] = saved[field][card];
        }
      });
    });

    return base;
  }

  function saveLocks(market, product, locks) {
    return setJSON(memKey(['locks', market, product]), locks || defaultLocks());
  }

  function setLockValue(market, product, field, card, value) {
    /* FIX 3D: guardar solo los valores explícitos del usuario (sin fusionar
       con defaultLocks). Así _rawLocks() distingue un 'Auto' explícito de un
       'Auto' por defecto (no fijado), necesario para el estado PRESERVE. */
    const current = getJSON(memKey(['locks', market, product]), {}) || {};
    const locks = current.__podDeleted === true ? {} : current;
    if (!locks[field]) locks[field] = {};
    locks[field][card] = value;
    const persisted = saveLocks(market, product, locks);
    return { locks: locks, persisted: persisted };
  }

  function clearLocks(market, product) {
    // Marcador replicable: una clave ausente no puede distinguirse de una
    // copia antigua durante merge/sync y permitiría resucitar locks borrados.
    return setJSON(memKey(['locks', market, product]), {
      __podDeleted: true,
      deletedAt: new Date().toISOString()
    });
  }

  /* ============================================================
     BANCO PERSONAL POR MERCADO Y SUBNICHO
     ============================================================ */

  const COMMON_BANK_KEY = 'comun';

  const PERSONAL_BANK_DELETED_KEY = '__podDeletedEntries';
  const PERSONAL_BANK_UPDATED_KEY = '__podEntryUpdatedAt';

  function _personalBankDeleted(bank) {
    const value = bank && bank[PERSONAL_BANK_DELETED_KEY];
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  }

  function _personalBankUpdated(bank) {
    const value = bank && bank[PERSONAL_BANK_UPDATED_KEY];
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  }

  function _personalBankEntryIsDeleted(key, deleted, updated) {
    const deletedAt = Date.parse(deleted[key] || '') || 0;
    const updatedAt = Date.parse(updated[key] || '') || 0;
    return deletedAt >= updatedAt && deletedAt > 0;
  }

  function loadPersonalBank(market) {
    const raw = getJSON(memKey(['personalBank', market]), {}) || {};
    if (raw && raw.__podDeleted === true) return {};
    const deleted = _personalBankDeleted(raw);
    const updated = _personalBankUpdated(raw);
    const bank = Object.assign({}, raw);
    delete bank[PERSONAL_BANK_DELETED_KEY];
    delete bank[PERSONAL_BANK_UPDATED_KEY];
    Object.keys(deleted).forEach(function (key) {
      if (_personalBankEntryIsDeleted(key, deleted, updated)) delete bank[key];
    });
    return bank;
  }

  function savePersonalBank(market, bank) {
    const key = memKey(['personalBank', market]);
    const current = getJSON(key, {}) || {};
    const deleted = _personalBankDeleted(current);
    const updated = _personalBankUpdated(current);
    const next = Object.assign({}, bank || {});
    // An explicit recreation must be strictly newer than its tombstone,
    // including when save and delete happen within the same millisecond.
    Object.keys(next).forEach(function (entryKey) {
      const deletedAt = Date.parse(deleted[entryKey] || '') || 0;
      const previousUpdateAt = Date.parse(updated[entryKey] || '') || 0;
      // A save is an explicit recreation. Its version must be strictly newer
      // than both the tombstone and any prior version, even within one tick.
      const nextVersionAt = Math.max(Date.now(), deletedAt, previousUpdateAt) + 1;
      updated[entryKey] = new Date(nextVersionAt).toISOString();
    });
    next[PERSONAL_BANK_DELETED_KEY] = deleted;
    next[PERSONAL_BANK_UPDATED_KEY] = updated;
    return setJSON(key, next);
  }

  function getPersonalPhrases(market, subniche) {
    const bank = loadPersonalBank(market);
    const out = [];
    const add = function (key) {
      if (Array.isArray(bank[key])) out.push.apply(out, bank[key]);
    };
    if (subniche) add('__phrase__' + subniche);
    if (subniche !== COMMON_BANK_KEY) add('__phrase__' + COMMON_BANK_KEY);
    // Banco nombrado activo para este contexto (Fase 2).
    try {
      const active = getActivePersonalBank(market, subniche);
      if (active && Array.isArray(active.phrases)) out.push.apply(out, active.phrases);
    } catch (e) {}
    return Array.from(new Set(out.filter(Boolean)));
  }

  function getPersonalConcepts(market, subniche) {
    const bank = loadPersonalBank(market);
    const out = [];
    const add = function (key) {
      if (Array.isArray(bank[key])) out.push.apply(out, bank[key]);
    };
    if (subniche) add('__concept__' + subniche);
    if (subniche !== COMMON_BANK_KEY) add('__concept__' + COMMON_BANK_KEY);
    // Banco nombrado activo para este contexto (Fase 2).
    try {
      const active = getActivePersonalBank(market, subniche);
      if (active && Array.isArray(active.concepts)) out.push.apply(out, active.concepts);
    } catch (e) {}
    return Array.from(new Set(out.filter(Boolean)));
  }

  function useBankConcept(market, subniche, conceptField) {
    // Resolver el contexto activo cuando no se proporciona explícitamente.
    if (typeof readStateFromDOM === 'function') readStateFromDOM();
    var m = market || (typeof $ !== 'undefined' && $('market') ? $('market').value : null) || 'global_es';
    var s = subniche || (typeof $ !== 'undefined' && $('subniche') ? $('subniche').value : null) || 'auto';
    if ((!s || s === 'auto') && typeof effectiveSubniche === 'function') s = effectiveSubniche() || 'auto';

    var concepts = getPersonalConcepts(m, s);
    if (!concepts.length) {
      safeTell('Aún no hay conceptos guardados en este subnicho. ¡Añádelos primero!');
      return;
    }

    var choice = pickFresh(concepts, makeUsedKey(m + '|' + s, 'concepto')) || concepts[Math.floor(Math.random() * concepts.length)];
    var conceptFieldEl = conceptField || (typeof document !== 'undefined' ? document.getElementById('concept') : null);
    if (!conceptFieldEl) {
      safeTell('No se encontró el campo de concepto');
      return;
    }

    var current = String(conceptFieldEl.value || '').trim();
    if (current && !window.confirm('El campo de concepto ya tiene texto: "' + current + '".\\n¿Deseas reemplazarlo con "' + choice + '"?')) {
      safeTell('Concepto no cambiado.');
      return;
    }

    conceptFieldEl.value = choice;
    if (conceptFieldEl.dispatchEvent && typeof Event !== 'undefined') {
      conceptFieldEl.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }

  function addPersonalConcept(market, subniche, concept) {
    const bank = loadPersonalBank(market);
    // Mantener el mismo esquema que getPersonalConcepts().
    const key = '__concept__' + (subniche || COMMON_BANK_KEY);
    const current = Array.isArray(bank[key]) ? bank[key] : [];

    const norm = function (s) {
      return String(s || '').toLowerCase().normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
    };

    const sig = norm(concept);
    if (!sig || current.some(function (c) { return norm(c) === sig; })) return { ok: false, error: 'Concepto duplicado' };

    const newBank = Object.assign({}, bank);
    current.push(concept);
    newBank[key] = current;
    savePersonalBank(market, newBank);
    return { ok: true, added: 1 };
  }

  function getPersonalObjects(market, subniche) {
    const bank = loadPersonalBank(market);
    const out = [];

    if (subniche && Array.isArray(bank[subniche])) {
      out.push.apply(out, bank[subniche]);
    }

    if (Array.isArray(bank[COMMON_BANK_KEY])) {
      out.push.apply(out, bank[COMMON_BANK_KEY]);
    }

    // Banco nombrado activo para este contexto (Fase 2).
    try {
      const active = getActivePersonalBank(market, subniche);
      if (active && Array.isArray(active.objects)) out.push.apply(out, active.objects);
    } catch (e) {}

    return Array.from(new Set(out.filter(Boolean)));
  }

  function addPersonalObjects(market, subniche, lines) {
    const bank = loadPersonalBank(market);
    const key = subniche || COMMON_BANK_KEY;
    const current = Array.isArray(bank[key]) ? bank[key] : [];

    let added = 0;
    let duplicates = 0;

    (lines || []).forEach(function (line) {
      const value = String(line || '').trim();
      if (value.length < 4) return;

      if (current.includes(value)) {
        duplicates += 1;
      } else {
        current.push(value);
        added += 1;
      }
    });

    if (added > 0) {
      bank[key] = current;
      savePersonalBank(market, bank);
    }

    return {
      added: added,
      duplicates: duplicates,
      total: current.length
    };
  }

  function removePersonalBank(market, subniche) {
    const key = memKey(['personalBank', market]);
    const raw = getJSON(key, {}) || {};
    if (subniche) {
      const bank = loadPersonalBank(market);
      const deleted = _personalBankDeleted(raw);
      const updated = _personalBankUpdated(raw);
      // El contexto legacy comprende objetos, conceptos y frases.
      [subniche, '__concept__' + subniche, '__phrase__' + subniche].forEach(function (entryKey) {
        delete bank[entryKey];
        deleted[entryKey] = new Date().toISOString();
      });
      bank[PERSONAL_BANK_DELETED_KEY] = deleted;
      bank[PERSONAL_BANK_UPDATED_KEY] = updated;
      return setJSON(key, bank);
    }
    // Un borrado de mercado debe ser visible durante sync; no basta con
    // eliminar la clave local porque una copia remota la restauraría.
    return setJSON(key, {
      __podDeleted: true,
      deletedAt: new Date().toISOString()
    });
  }

  /* ============================================================
     BANCOS PERSONALES NOMBRADOS (Fase 2)
     Varios bancos con nombre por mercado, cada uno atado a un subnicho.
     El banco ACTIVO por (mercado, subnicho) alimenta getPersonalObjects/
     getPersonalPhrases y por tanto al motor. El banco legacy sigue intacto.
     ============================================================ */

  function _loadNamedBanks(market) {
    const raw = getJSON(memKey(['personalBanks', market]), null);
    if (raw && raw.banks && typeof raw.banks === 'object') {
      if (!raw.active || typeof raw.active !== 'object') raw.active = {};
      if (!raw.deleted || typeof raw.deleted !== 'object' || Array.isArray(raw.deleted)) raw.deleted = {};
      // Los tombstones prevalecen sobre snapshots antiguos que aún contienen
      // bancos borrados en otro dispositivo.
      Object.keys(raw.deleted).forEach(function (id) { delete raw.banks[id]; });
      Object.keys(raw.active).forEach(function (ctx) {
        if (!raw.banks[raw.active[ctx]]) delete raw.active[ctx];
      });
      return raw;
    }
    return { banks: {}, active: {}, deleted: {} };
  }

  function _saveNamedBanks(market, data) {
    return setJSON(memKey(['personalBanks', market]), data || { banks: {}, active: {} });
  }

  function _newBankId() {
    try {
      return 'pb_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    } catch (e) {
      return 'pb_' + String(Math.floor(Math.random() * 1e9));
    }
  }

  function _normBankEntry(s) {
    return String(s || '').toLowerCase().normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
  }

  function createPersonalBank(market, name, subniche) {
    const clean = String(name || '').trim();
    if (clean.length < 2) return { ok: false, error: 'el banco necesita un nombre (mínimo 2 caracteres)' };
    const data = _loadNamedBanks(market);
    const dup = Object.keys(data.banks).some(function (id) {
      return String(data.banks[id].name || '').toLowerCase() === clean.toLowerCase();
    });
    if (dup) return { ok: false, error: 'ya existe un banco con ese nombre en este mercado' };
    const id = _newBankId();
    data.banks[id] = {
      id: id,
      name: clean,
      subniche: subniche || COMMON_BANK_KEY,
      objects: [],
      phrases: [],
      updatedAt: new Date().toISOString()
    };
    if (!_saveNamedBanks(market, data)) return { ok: false, error: 'No se pudo guardar: el almacenamiento del navegador puede estar lleno.' };
    return { ok: true, id: id };
  }

  function listPersonalBanks(market) {
    const data = _loadNamedBanks(market);
    return Object.keys(data.banks).filter(function (id) { return !data.deleted[id]; }).map(function (id) { return data.banks[id]; }).sort(function (a, b) {
      return String(a.name || '').localeCompare(String(b.name || ''));
    });
  }

  function getPersonalBank(market, id) {
    if (!id) return null;
    const data = _loadNamedBanks(market);
    return data.deleted[id] ? null : (data.banks[id] || null);
  }

  function renamePersonalBank(market, id, name) {
    const data = _loadNamedBanks(market);
    if (!data.banks[id]) return { ok: false, error: 'el banco no existe' };
    const clean = String(name || '').trim();
    if (clean.length < 2) return { ok: false, error: 'nombre muy corto' };
    const dup = Object.keys(data.banks).some(function (other) {
      return other !== id && String(data.banks[other].name || '').toLowerCase() === clean.toLowerCase();
    });
    if (dup) return { ok: false, error: 'ya existe otro banco con ese nombre' };
    data.banks[id].name = clean;
    data.banks[id].updatedAt = new Date().toISOString();
    if (!_saveNamedBanks(market, data)) return { ok: false, error: 'No se pudo guardar: el almacenamiento del navegador puede estar lleno.' };
    return { ok: true };
  }

  function deletePersonalBank(market, id) {
    const data = _loadNamedBanks(market);
    if (!data.banks[id]) return { ok: false, error: 'el banco no existe' };
    delete data.banks[id];
    // Tombstone replicable: impide que una copia remota antigua resucite el banco.
    data.deleted = data.deleted || {};
    data.deleted[id] = new Date().toISOString();
    Object.keys(data.active).forEach(function (ctx) {
      if (data.active[ctx] === id) delete data.active[ctx];
    });
    if (!_saveNamedBanks(market, data)) return { ok: false, error: 'No se pudo guardar: el almacenamiento del navegador puede estar lleno.' };
    return { ok: true };
  }

  function clonePersonalBank(market, id, newName) {
    const data = _loadNamedBanks(market);
    const src = data.banks[id];
    if (!src) return { ok: false, error: 'el banco no existe' };
    const clean = String(newName || (src.name + ' copia')).trim();
    if (clean.length < 2) return { ok: false, error: 'nombre muy corto' };
    const dup = Object.keys(data.banks).some(function (other) {
      return String(data.banks[other].name || '').toLowerCase() === clean.toLowerCase();
    });
    if (dup) return { ok: false, error: 'ya existe un banco con ese nombre en este mercado' };
    const newId = _newBankId();
    data.banks[newId] = Object.assign({}, src, {
      id: newId,
      name: clean,
      objects: (src.objects || []).slice(),
      phrases: (src.phrases || []).slice(),
      updatedAt: new Date().toISOString()
    });
    if (!_saveNamedBanks(market, data)) return { ok: false, error: 'No se pudo guardar la copia: el almacenamiento del navegador puede estar lleno.' };
    return { ok: true, id: newId };
  }

  function saveToPersonalBank(market, id, entries) {
    const data = _loadNamedBanks(market);
    const bank = data.banks[id];
    if (!bank) return { ok: false, error: 'el banco no existe' };
    const e = entries || {};
    let added = 0, duplicates = 0;
    [['objects', 4], ['phrases', 2]].forEach(function (pair) {
      const field = pair[0], minLen = pair[1];
      const current = Array.isArray(bank[field]) ? bank[field] : [];
      const sigs = new Set(current.map(_normBankEntry).filter(Boolean));
      (Array.isArray(e[field]) ? e[field] : []).forEach(function (line) {
        const value = String(line || '').trim();
        if (value.length < minLen) return;
        const sig = _normBankEntry(value);
        if (!sig || sigs.has(sig)) { duplicates++; return; }
        current.push(value);
        sigs.add(sig);
        added++;
      });
      bank[field] = current;
    });
    if (e.citas && typeof e.citas === 'object') bank.citas = Object.assign({}, bank.citas, e.citas);   /* idea → versículo que la sostiene */
    bank.updatedAt = new Date().toISOString();
    if (!_saveNamedBanks(market, data)) return { ok: false, error: 'No se pudo guardar: el almacenamiento del navegador puede estar lleno.', added: 0, duplicates: duplicates };
    return { ok: true, added: added, duplicates: duplicates };
  }

  function getActivePersonalBank(market, subniche) {
    const data = _loadNamedBanks(market);
    const ctx = subniche || COMMON_BANK_KEY;
    const id = data.active[ctx] || data.active[COMMON_BANK_KEY];
    if (!id || !data.banks[id]) return null;
    return data.banks[id];
  }

  function setActivePersonalBank(market, subniche, id) {
    const data = _loadNamedBanks(market);
    const ctx = subniche || COMMON_BANK_KEY;
    if (id && !data.banks[id]) return { ok: false, error: 'el banco no existe' };
    if (id) data.active[ctx] = id;
    else delete data.active[ctx];
    if (!_saveNamedBanks(market, data)) return { ok: false, error: 'No se pudo guardar: el almacenamiento del navegador puede estar lleno.' };
    return { ok: true };
  }

  /* ============================================================
     BANCO DE DIRECCIONES APROBADAS
     ============================================================ */

  function _approvedDirectionsState() {
    const raw = getJSON(memKey(['approvedDirections']), []);
    // Compatibilidad con el formato histórico (array) y el formato replicable.
    if (Array.isArray(raw)) return { items: raw, deleted: {} };
    if (raw && typeof raw === 'object' && Array.isArray(raw.items)) {
      return {
        items: raw.items,
        deleted: raw.deleted && typeof raw.deleted === 'object' && !Array.isArray(raw.deleted) ? raw.deleted : {}
      };
    }
    return { items: [], deleted: {} };
  }

  function loadApprovedDirections() {
    const state = _approvedDirectionsState();
    return state.items.filter(function (item) {
      return !item || !item.id || !state.deleted[item.id];
    }).slice(-300);
  }

  function saveApprovedDirections(list) {
    const state = _approvedDirectionsState();
    const items = (Array.isArray(list) ? list : []).slice(-300);
    const activeIds = {};
    items.forEach(function (item) {
      if (item && item.id) activeIds[item.id] = true;
    });
    // Un guardado normal no elimina tombstones; solo una recreación explícita
    // del mismo ID puede cancelar su marcador.
    Object.keys(activeIds).forEach(function (id) { delete state.deleted[id]; });
    return setJSON(memKey(['approvedDirections']), {
      items: items,
      deleted: state.deleted
    });
  }

  function addApprovedDirection(record) {
    const list = loadApprovedDirections();

    const item = Object.assign(
      {
        id: 'dir_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
        createdAt: new Date().toISOString()
      },
      record || {}
    );

    const exists = list.some(function (x) {
      return (
        x.market === item.market &&
        x.subniche === item.subniche &&
        x.product === item.product &&
        x.mode === item.mode &&
        x.field === item.field &&
        x.value === item.value
      );
    });

    if (exists) {
      return { saved: false, list: list };
    }

    list.unshift(item);
    saveApprovedDirections(list);

    return { saved: true, list: list };
  }

  function removeApprovedDirection(id) {
    const state = _approvedDirectionsState();
    const target = String(id || '');
    const list = state.items.filter(function (x) {
      return !x || x.id !== target;
    });
    if (target) state.deleted[target] = new Date().toISOString();
    state.items = list;
    setJSON(memKey(['approvedDirections']), {
      items: list.slice(-300),
      deleted: state.deleted
    });
    return list;
  }

  /* ============================================================
     HISTORIAL DE SERIES Y OBJETOS USADOS
     ============================================================ */

  function makeHistoryKey(state) {
    state = state || {};
    return memKey([
      'history',
      state.market || 'global',
      state.subniche || 'auto',
      state.product || 'GENERIC',
      state.mode || 'new',
      String(state.serie || '').trim().toUpperCase(),
      String(state.concept || '').trim().toUpperCase()
    ]);
  }

  function loadSetHistory(key) {
    const value = getJSON(key, {
      history: [],
      usedObjects: [],
      prevPicks: null
    });
    return value && value.__podDeleted === true
      ? { history: [], usedObjects: [], prevPicks: null }
      : value;
  }

  function saveSetHistory(key, data) {
    const safe = {
      history: (data.history || []).slice(-40),
      usedObjects: (data.usedObjects || []).slice(-250),
      prevPicks: data.prevPicks || null,
      updatedAt: new Date().toISOString()
    };
    return setJSON(key, safe);
  }

  function addUsedObjects(key, objects) {
    const data = loadSetHistory(key);
    const set = new Set(data.usedObjects || []);

    (objects || []).forEach(function (obj) {
      if (obj && typeof obj === 'string' && obj.indexOf('(') !== 0) {
        set.add(obj);
      }
    });

    data.usedObjects = Array.from(set).slice(-250);
    return saveSetHistory(key, data);
  }

  /* Memoria de lo ya usado por MERCADO + PRODUCTO (no por concepto ni serie: esa clave se reiniciaba
     con cada concepto y por eso los objetos se repetían). La usan el sorteo del banco y el botón de conceptos. */
  function makeUsedKey(market, product) {
    return memKey(['usedmp', market || 'global', product || 'GENERIC']);
  }

  /* Elige de la lista algo que NO se haya usado todavía; si ya se usó todo, reinicia la vuelta (solo esa lista). */
  function pickFresh(list, key, rnd) {
    const arr = (list || []).filter(function (x) { return typeof x === 'string' && x.trim(); });
    if (!arr.length) return '';
    const r = typeof rnd === 'function' ? rnd : Math.random;
    const used = new Set((loadSetHistory(key).usedObjects || []).map(function (x) { return String(x).trim().toLowerCase(); }));
    let fresh = arr.filter(function (x) { return !used.has(x.trim().toLowerCase()); });
    if (!fresh.length) {
      const data = loadSetHistory(key);
      const inList = new Set(arr.map(function (x) { return x.trim().toLowerCase(); }));
      data.usedObjects = (data.usedObjects || []).filter(function (x) { return !inList.has(String(x).trim().toLowerCase()); });
      saveSetHistory(key, data);
      fresh = arr;
    }
    const choice = fresh[Math.floor(r() * fresh.length)];
    addUsedObjects(key, [choice]);
    return choice;
  }

  function clearSetHistory(key) {
    return setJSON(key, { __podDeleted: true, deletedAt: new Date().toISOString() });
  }

  /* ============================================================
     MEMORIA CREATIVA POR MERCADO Y PRODUCTO
     ============================================================ */

  function loadCreativeMemory(market, product) {
    const value = getJSON(memKey(['creative', market, product]), {
      archetypes: [],
      motifs: []
    });
    return value && value.__podDeleted === true
      ? { archetypes: [], motifs: [] }
      : value;
  }

  function saveCreativeMemory(market, product, memory) {
    return setJSON(memKey(['creative', market, product]), {
      archetypes: (memory.archetypes || []).slice(-20),
      motifs: (memory.motifs || []).slice(-20),
      updatedAt: new Date().toISOString()
    });
  }

  function clearCreativeMemory(market, product) {
    return setJSON(memKey(['creative', market, product]), {
      __podDeleted: true,
      deletedAt: new Date().toISOString()
    });
  }

  /* ============================================================
     CONTADOR DE USO DE ESTILOS (cobertura de cola larga)
     Garantiza que los 49 estilos roten: los no usados suben prioridad.
     ============================================================ */

  function getStyleUsageCounter(market, product) {
    const value = getJSON(memKey(['styleUsage', market || 'global', product || 'all']), {}) || {};
    return value && value.__podDeleted === true ? {} : value;
  }

  function recordStyleUse(market, product, style) {
    if (!style) return;
    const key = memKey(['styleUsage', market || 'global', product || 'all']);
    const c = getJSON(key, {}) || {};
    c[style] = (c[style] || 0) + 1;
    // Decaimiento: los no usados suben prioridad relativa
    Object.keys(c).forEach(function (s) {
      c[s] = Math.max(0, c[s] - 0.1);
    });
    setJSON(key, c);
  }

  function clearStyleUsage(market, product) {
    return setJSON(memKey(['styleUsage', market || 'global', product || 'all']), {
      __podDeleted: true,
      deletedAt: new Date().toISOString()
    });
  }

  /* ============================================================
     BANCO DE TEMPLATES — Patrón repetido por producto
     Solo: MOCHILA, TOTE BAG, FUNDA MÓVIL.
     Cada template: { id, nombre, producto, imagen (dataURL), zonas, notas, updatedAt }.
     Zonas por defecto por producto; 'usar' | 'opcional' | 'excluir' | 'precaucion'.
     ============================================================ */

  const TEMPLATE_PRODUCTS = ['MOCHILA', 'TOTE BAG', 'FUNDA MÓVIL'];
  const TEMPLATE_MAX_IMAGE_BYTES = 700 * 1024;

  const TEMPLATE_DEFAULT_ZONES = {
    'MOCHILA': [
      { id: 'panel_frontal', label: 'Panel frontal', uso: 'usar' },
      { id: 'bolsillo', label: 'Bolsillo delantero', uso: 'usar' },
      { id: 'laterales', label: 'Laterales', uso: 'opcional' },
      { id: 'correas_herrajes', label: 'Correas y herrajes', uso: 'excluir' },
      { id: 'base', label: 'Base', uso: 'excluir' }
    ],
    'TOTE BAG': [
      { id: 'cara_frontal', label: 'Cara frontal', uso: 'usar' },
      { id: 'cara_trasera', label: 'Cara trasera', uso: 'usar' },
      { id: 'fuelle', label: 'Fuelle / laterales', uso: 'opcional' },
      { id: 'asas', label: 'Asas', uso: 'excluir' },
      { id: 'dobladillo', label: 'Dobladillo inferior', uso: 'excluir' }
    ],
    'FUNDA MÓVIL': [
      { id: 'area_total', label: 'Área total trasera', uso: 'usar' },
      { id: 'recorte_camara', label: 'Recorte de cámara', uso: 'excluir' },
      { id: 'bordes', label: 'Bordes curvos', uso: 'precaucion' },
      { id: 'botones', label: 'Botones laterales', uso: 'excluir' }
    ]
  };

  function _loadTemplateBank() {
    const raw = getJSON(memKey(['templateBank']), null);
    if (!raw || !raw.templates || !raw.active) return { templates: {}, active: {}, deleted: {} };
    if (!raw.deleted || typeof raw.deleted !== 'object' || Array.isArray(raw.deleted)) raw.deleted = {};
    // Tombstones prevent stale snapshots from resurrecting templates deleted elsewhere.
    Object.keys(raw.deleted).forEach(function (id) { delete raw.templates[id]; });
    Object.keys(raw.active).forEach(function (product) {
      if (!raw.templates[raw.active[product]]) delete raw.active[product];
    });
    return raw;
  }

  function _saveTemplateBank(bank) {
    return setJSON(memKey(['templateBank']), bank || { templates: {}, active: {}, deleted: {} });
  }

  function _newTemplateId() {
    try {
      if (typeof Date !== 'undefined' && Date.now) {
        return 'tpl_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
      }
    } catch (e) {}
    return 'tpl_' + String(Math.floor(Math.random() * 1e9));
  }

  function listTemplates(product) {
    const bank = _loadTemplateBank();
    const all = Object.keys(bank.templates).map(function (id) { return bank.templates[id]; });
    const filtered = product ? all.filter(function (t) { return t.producto === product; }) : all;
    filtered.sort(function (a, b) { return String(a.nombre || '').localeCompare(String(b.nombre || '')); });
    return filtered;
  }

  function getTemplate(id) {
    if (!id) return null;
    const bank = _loadTemplateBank();
    return bank.templates[id] || null;
  }

  function saveTemplate(data) {
    const d = data || {};
    if (TEMPLATE_PRODUCTS.indexOf(d.producto) === -1) {
      return { ok: false, error: 'producto no admitido para templates (solo MOCHILA, TOTE BAG, FUNDA MÓVIL)' };
    }
    const nombre = String(d.nombre || '').trim();
    if (nombre.length < 2) return { ok: false, error: 'el template necesita un nombre (mínimo 2 caracteres)' };
    if (d.imagen && String(d.imagen).length > TEMPLATE_MAX_IMAGE_BYTES) {
      return { ok: false, error: 'imagen muy pesada (máx ~700KB tras reducir); usa una plantilla más liviana' };
    }
    const bank = _loadTemplateBank();
    bank.deleted = bank.deleted || {};
    const id = d.id && bank.templates[d.id] ? d.id : _newTemplateId();
    const prev = bank.templates[id] || {};
    // Explicitly saving a template ID again is a recreation, not a stale restore.
    delete bank.deleted[id];
    bank.templates[id] = {
      id: id,
      nombre: nombre,
      producto: d.producto,
      imagen: d.imagen || prev.imagen || '',
      zonas: Array.isArray(d.zonas) && d.zonas.length ? d.zonas : (prev.zonas || defaultTemplateZones(d.producto)),
      notas: String(d.notas || prev.notas || ''),
      updatedAt: new Date().toISOString()
    };
    if (!_saveTemplateBank(bank)) return { ok: false, error: 'No se pudo guardar: el almacenamiento del navegador puede estar lleno.' };
    return { ok: true, id: id };
  }

  function renameTemplate(id, nombre) {
    const bank = _loadTemplateBank();
    if (!bank.templates[id]) return { ok: false, error: 'template no existe' };
    const clean = String(nombre || '').trim();
    if (clean.length < 2) return { ok: false, error: 'nombre muy corto' };
    bank.templates[id].nombre = clean;
    bank.templates[id].updatedAt = new Date().toISOString();
    if (!_saveTemplateBank(bank)) return { ok: false, error: 'No se pudo guardar: el almacenamiento del navegador puede estar lleno.' };
    return { ok: true };
  }

  function deleteTemplate(id) {
    const bank = _loadTemplateBank();
    if (!bank.templates[id]) return { ok: false, error: 'template no existe' };
    delete bank.templates[id];
    // Replicated tombstone: an older device snapshot must not resurrect this template.
    bank.deleted = bank.deleted || {};
    bank.deleted[id] = new Date().toISOString();
    Object.keys(bank.active).forEach(function (p) {
      if (bank.active[p] === id) delete bank.active[p];
    });
    if (!_saveTemplateBank(bank)) return { ok: false, error: 'No se pudo guardar: el almacenamiento del navegador puede estar lleno.' };
    return { ok: true };
  }

  function defaultTemplateZones(product) {
    const z = TEMPLATE_DEFAULT_ZONES[product] || [];
    return z.map(function (x) { return { id: x.id, label: x.label, uso: x.uso }; });
  }

  function getActiveTemplate(product) {
    if (!product) return null;
    const bank = _loadTemplateBank();
    const id = bank.active[product];
    if (!id || !bank.templates[id]) return null;
    return bank.templates[id];
  }

  function setActiveTemplate(product, id) {
    if (TEMPLATE_PRODUCTS.indexOf(product) === -1) return { ok: false, error: 'producto no admitido' };
    const bank = _loadTemplateBank();
    if (id && !bank.templates[id]) return { ok: false, error: 'template no existe' };
    if (id) bank.active[product] = id;
    else delete bank.active[product];
    if (!_saveTemplateBank(bank)) return { ok: false, error: 'No se pudo guardar: el almacenamiento del navegador puede estar lleno.' };
    return { ok: true };
  }

  /* ============================================================
     EXPORT / IMPORT / FUSIÓN
     ============================================================ */

  function mergeArraysUnique(remoteArr, localArr) {
    const seen = Object.create(null);
    const out = [];

    (remoteArr || [])
      .concat(localArr || [])
      .forEach(function (item) {
        let key;
        if (typeof item === 'string') {
          key = item;
        } else {
          try {
            key = JSON.stringify(item);
          } catch (e) {
            // Referencia circular o valor no serializable: se omite
            return;
          }
        }

        if (!seen[key]) {
          seen[key] = true;
          out.push(item);
        }
      });

    return out.slice(0, MEM_MAX_ARRAY_ITEMS);
  }

  function exportMemoryObject() {
    const out = {};
    listMemoryKeys().forEach(function (k) {
      out[k] = POD_LS.getItem(k);
    });
    return out;
  }

  function exportMemoryJSON() {
    return JSON.stringify(exportMemoryObject(), null, 2);
  }

  // Export/import de bancos en un solo archivo portátil. Conserva las claves
  // reales que ya entiende el motor (mercado -> subnicho -> arrays de strings)
  // y también los bancos nombrados, sin copiar el resto de la memoria del taller.
  function _isPersonalBankMemoryKey(key) {
    return /^POD2\|personalBanks?\|[^|]+$/.test(String(key || ''));
  }

  function _validatePersonalBankMemoryValue(key, raw) {
    let value;
    try { value = typeof raw === 'string' ? JSON.parse(raw) : raw; }
    catch (e) { throw new Error('JSON interno inválido en ' + key); }
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Estructura de banco inválida en ' + key);
    if (String(key).indexOf('|personalBanks|') !== -1) {
      if (!value.banks || typeof value.banks !== 'object' || Array.isArray(value.banks)) throw new Error('Falta la colección de bancos nombrados en ' + key);
      Object.keys(value.banks).forEach(function (id) {
        const bank = value.banks[id];
        if (!bank || typeof bank !== 'object' || Array.isArray(bank)) throw new Error('Banco nombrado inválido: ' + id);
        ['objects', 'phrases'].forEach(function (field) {
          if (bank[field] !== undefined && (!Array.isArray(bank[field]) || !bank[field].every(function (x) { return typeof x === 'string'; }))) {
            throw new Error('Lista ' + field + ' inválida en ' + id);
          }
        });
      });
      if (value.deleted !== undefined) {
        if (!value.deleted || typeof value.deleted !== 'object' || Array.isArray(value.deleted)) {
          throw new Error('Marcas de borrado inválidas en ' + key);
        }
        Object.keys(value.deleted).forEach(function (id) {
          if (typeof value.deleted[id] !== 'string' || !Number.isFinite(Date.parse(value.deleted[id]))) {
            throw new Error('Marca de borrado inválida para banco ' + id);
          }
        });
      }
    } else {
      // Los tombstones y metadatos internos forman parte del formato replicable.
      if (value.__podDeleted === true) return value;
      [PERSONAL_BANK_DELETED_KEY, PERSONAL_BANK_UPDATED_KEY].forEach(function (metaKey) {
        const meta = value[metaKey];
        if (meta !== undefined && (!meta || typeof meta !== 'object' || Array.isArray(meta))) {
          throw new Error('Metadatos de borrado inválidos en ' + key);
        }
        Object.keys(meta || {}).forEach(function (entryKey) {
          if (typeof meta[entryKey] !== 'string' || !Number.isFinite(Date.parse(meta[entryKey]))) {
            throw new Error('Marca temporal inválida para ' + entryKey + ' en ' + key);
          }
        });
      });
      Object.keys(value).forEach(function (subniche) {
        if (subniche === PERSONAL_BANK_DELETED_KEY || subniche === PERSONAL_BANK_UPDATED_KEY) return;
        if (subniche === PROPOSED_BANK_KEY) {
          const proposals = value[subniche];
          if (Array.isArray(proposals)) return; // formato legacy
          if (!proposals || typeof proposals !== 'object' || !Array.isArray(proposals.items) ||
              (proposals.deleted !== undefined && (!proposals.deleted || typeof proposals.deleted !== 'object' || Array.isArray(proposals.deleted)))) {
            throw new Error('Bandeja de propuestas inválida en ' + key);
          }
          return;
        }
        if (!Array.isArray(value[subniche]) || !value[subniche].every(function (x) { return typeof x === 'string'; })) {
          throw new Error('Lista de objetos/frases inválida para ' + subniche + ' en ' + key);
        }
      });
    }
    return value;
  }

  function normalizeGeneratedBankOutput(input) {
    let parsed;
    try {
      parsed = typeof input === 'string' ? JSON.parse(input) : input;
    } catch (e) {
      throw new Error('La salida del generador debe ser un JSON válido.');
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('La salida del generador debe ser un objeto JSON.');
    const market = String(parsed.mercado || parsed.market || '').trim();
    const family = String(parsed.familia || parsed.family || '').trim();
    if (!market || !family) return null;
    const kind = String(parsed.tipo || parsed.type || 'ambos').toLowerCase();
    if (!['ambos', 'both', 'objetos', 'objects', 'frases', 'phrases'].includes(kind)) throw new Error('Tipo de banco no reconocido: ' + kind);
    let objects = parsed.objetos || parsed.objects || ((kind === 'objetos' || kind === 'objects') ? parsed.items : []);
    let phrases = parsed.frases || parsed.phrases || ((kind === 'frases' || kind === 'phrases') ? parsed.items : []);
    if (kind === 'objetos' || kind === 'objects') phrases = [];
    if (kind === 'frases' || kind === 'phrases') objects = [];
    if (!Array.isArray(objects) || !Array.isArray(phrases)
      || !objects.every(function (x) { return typeof x === 'string'; })
      || !phrases.every(function (x) { return typeof x === 'string'; })) {
      throw new Error('Objetos y frases deben ser listas de textos.');
    }
    return { market: market, family: family, objects: objects, phrases: phrases };
  }
  function exportPersonalBanksObject() {
    const data = {};
    listMemoryKeys().filter(_isPersonalBankMemoryKey).forEach(function (key) {
      const raw = POD_LS.getItem(key);
      if (raw !== null && raw !== undefined) data[key] = raw;
    });
    return {
      format: 'taller-pod-personal-banks',
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      data: data
    };
  }

  function exportPersonalBanksJSON() {
    return JSON.stringify(exportPersonalBanksObject(), null, 2);
  }

  function importPersonalBanksJSON(input) {
    // Límite de tamaño del archivo de importación (bytes UTF-8 reales)
    if (typeof input === 'string' && _byteLength(input) > MEM_MAX_IMPORT_BYTES) {
      throw new Error('Archivo demasiado grande (' + _byteLength(input) + ' bytes, máximo ' + MEM_MAX_IMPORT_BYTES + ')');
    }

    let parsed;
    try {
      parsed = typeof input === 'string' ? JSON.parse(input) : input;
    } catch (e) {
      throw new Error('El archivo debe contener un JSON válido.');
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('El archivo debe contener un objeto JSON.');
    if (parsed.format && (parsed.format !== 'taller-pod-personal-banks' || parsed.schemaVersion !== 1)) {
      throw new Error('Formato o versión de bancos no compatible.');
    }
    // También acepta la exportación antigua de memoria POD2, filtrando siempre
    // para no importar historial, locks ni preferencias.
    const source = parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
    const incoming = {};
    Object.keys(source).forEach(function (key) {
      if (!_isPersonalBankMemoryKey(key)) return;
      _validatePersonalBankMemoryValue(key, source[key]);
      incoming[key] = typeof source[key] === 'string' ? source[key] : JSON.stringify(source[key]);
    });
    const keys = Object.keys(incoming);
    if (!keys.length) throw new Error('No encontré bancos personales en este archivo. Acepto exportaciones POD2 del taller.');

    const current = {};
    listMemoryKeys().filter(_isPersonalBankMemoryKey).forEach(function (key) { current[key] = POD_LS.getItem(key); });

    // La importación confirmada es una escritura explícita posterior al borrado.
    // Marcarla en el lado entrante ANTES de fusionar evita que la barrera global
    // convierta el snapshot importado en tombstone por no tener aún preservedKeys.
    const mergeRemote = Object.assign({}, incoming);
    const clearMarker = _readGlobalMemoryClear();
    if (clearMarker) {
      const preservedKeys = Object.assign({}, clearMarker.preservedKeys || {});
      const clearEpoch = Date.parse(clearMarker.deletedAt || '') || 0;
      const importVersion = new Date(Math.max(Date.now(), clearEpoch) + 1).toISOString();
      keys.forEach(function (key) { preservedKeys[key] = importVersion; });
      mergeRemote[GLOBAL_MEMORY_CLEAR_KEY] = JSON.stringify({
        __podGlobalClear: true,
        deletedAt: clearMarker.deletedAt,
        preservedKeys: preservedKeys
      });
    }
    const merged = mergeMemoryObjects(current, mergeRemote);
    const writeKeys = Object.keys(merged).filter(_isPersonalBankMemoryKey);
    const previous = {};
    writeKeys.forEach(function (key) { previous[key] = POD_LS.getItem(key); });
    try {
      writeKeys.forEach(function (key) {
        _validatePersonalBankMemoryValue(key, merged[key]);
        if (POD_LS.setItem(key, merged[key]) !== true) throw new Error('No se pudo guardar ' + key + '; revisa el espacio del navegador.');
      });
    } catch (e) {
      // Si el almacenamiento se llena a mitad de una fusión, restaura el estado anterior.
      writeKeys.forEach(function (key) {
        if (previous[key] === null || previous[key] === undefined) POD_LS.removeItem(key);
        else POD_LS.setItem(key, previous[key]);
      });
      throw e;
    }
    // Una importación confirmada es una escritura explícita posterior al borrado.
    writeKeys.forEach(function (key) { _recordGlobalMemoryWrite(key); });

    const summary = { markets: [], namedBanks: 0, objects: 0, phrases: 0 };
    Object.keys(merged).filter(_isPersonalBankMemoryKey).forEach(function (key) {
      const match = key.match(/^POD2\|personalBanks?\|([^|]+)$/);
      if (match && summary.markets.indexOf(match[1]) === -1) summary.markets.push(match[1]);
      const value = _validatePersonalBankMemoryValue(key, merged[key]);
      if (key.indexOf('|personalBanks|') !== -1) {
        Object.keys(value.banks || {}).forEach(function (id) {
          summary.namedBanks++;
          summary.objects += (value.banks[id].objects || []).length;
          summary.phrases += (value.banks[id].phrases || []).length;
        });
      } else if (value.__podDeleted !== true) {
        Object.keys(value).forEach(function (subniche) {
          if (subniche === PERSONAL_BANK_DELETED_KEY || subniche === PERSONAL_BANK_UPDATED_KEY || subniche === PROPOSED_BANK_KEY) return;
          const isPhrase = subniche.indexOf('__phrase__') === 0;
          summary[isPhrase ? 'phrases' : 'objects'] += value[subniche].length;
        });
      }
    });
    summary.markets.sort();
    summary.keysMerged = keys.length;
    return { ok: true, importedKeys: keys.length, summary: summary };
  }
  // Historial de prompts: una ficha por id; gana la más reciente (edición o borrado).
  // Una «tumba» (bor) empata a favor del borrado, así una copia vieja no la devuelve.
  // Un lado dañado o ausente no cuenta: se usa el otro. Devuelve null si ninguno sirve.
  function _fusionarHistorial(textoLocal, textoRemoto, desde) {
    const leerLado = function (texto) {
      const o = texto ? _safeParseJSON(texto).value : null;
      return o && Array.isArray(o.items) ? o.items : null;
    };
    const aa = leerLado(textoLocal), bb = leerLado(textoRemoto);
    if (!aa && !bb) return null;
    const porId = Object.create(null);
    (bb || []).concat(aa || []).forEach(function (it) {
      if (!it || !it.id) return;
      const tn = Date.parse(it.bor || it.t || '') || 0;
      if (desde && tn <= desde) return;
      const id = String(it.id), cur = porId[id];
      if (!cur) { porId[id] = it; return; }
      const tc = Date.parse(cur.bor || cur.t || '') || 0;
      const gana = (tn > tc || (tn === tc && it.bor && !cur.bor)) ? it : cur;
      if (gana.bor) { porId[id] = gana; return; }
      const notas = Object.create(null);
      (cur.minuta || []).concat(it.minuta || []).forEach(function (x) { if (x) notas[[x.t, x.e, x.x].join('#')] = x; });
      const minuta = Object.keys(notas).map(function (n) { return notas[n]; })
        .sort(function (x, y) { return (Date.parse(x.t) || 0) - (Date.parse(y.t) || 0); }).slice(-12);
      porId[id] = minuta.length ? Object.assign({}, gana, { minuta: minuta }) : gana;
    });
    const todas = Object.keys(porId).map(function (id) { return porId[id]; });
    const vivas = todas.filter(function (it) { return !it.bor; })
      .sort(function (x, y) { return (Date.parse(y.t) || 0) - (Date.parse(x.t) || 0); }).slice(0, 150);
    const limite = Date.now() - 30 * 864e5;
    const tumbas = todas.filter(function (it) { return it.bor && (Date.parse(it.bor) || 0) > limite; });
    let salida = JSON.stringify({ v: 1, items: vivas.concat(tumbas) });
    while (vivas.length > 1 && _byteLength(salida) > 500000) {
      vivas.pop();
      salida = JSON.stringify({ v: 1, items: vivas.concat(tumbas) });
    }
    return salida;
  }

  function mergeMemoryObjects(local, remote) {
    local = (local && typeof local === 'object' && !Array.isArray(local)) ? local : {};
    remote = (remote && typeof remote === 'object' && !Array.isArray(remote)) ? remote : {};

    // Construcción segura: se filtran claves prohibidas para evitar
    // contaminación de prototipo vía __proto__/constructor/prototype.
    const out = {};
    const safeKeys = {};
    Object.keys(remote).concat(Object.keys(local)).forEach(function (k) {
      if (!_isForbiddenKey(k)) safeKeys[k] = true;
    });
    Object.keys(safeKeys).forEach(function (k) {
      if (Object.prototype.hasOwnProperty.call(local, k)) out[k] = local[k];
      else if (Object.prototype.hasOwnProperty.call(remote, k)) out[k] = remote[k];
    });

    // Un borrado global actúa como barrera de sincronización: elimina claves
    // antiguas incluso si solo existen en la nube. Escrituras explícitas
    // posteriores al borrado se conservan por lado y por clave.
    const localClear = local[GLOBAL_MEMORY_CLEAR_KEY] ? _safeParseJSON(local[GLOBAL_MEMORY_CLEAR_KEY]).value : null;
    const remoteClear = remote[GLOBAL_MEMORY_CLEAR_KEY] ? _safeParseJSON(remote[GLOBAL_MEMORY_CLEAR_KEY]).value : null;
    const validClear = function (marker) {
      return marker && marker.__podGlobalClear === true && Number.isFinite(Date.parse(marker.deletedAt || ''));
    };
    const lc = validClear(localClear) ? localClear : null;
    const rc = validClear(remoteClear) ? remoteClear : null;
    const globalResolvedKeys = {};
    let historialDesde = 0;   // borrado total: el historial pierde solo lo anterior a esa fecha
    if (lc || rc) {
      const latestClear = !lc ? rc : (!rc ? lc : (Date.parse(lc.deletedAt) >= Date.parse(rc.deletedAt) ? lc : rc));
      const preserved = {};
      [lc, rc].forEach(function (marker) {
        Object.keys((marker && marker.preservedKeys) || {}).forEach(function (key) {
          const current = Date.parse(preserved[key] || '') || 0;
          const candidate = Date.parse(marker.preservedKeys[key] || '') || 0;
          if (candidate > current) preserved[key] = marker.preservedKeys[key];
        });
      });
      out[GLOBAL_MEMORY_CLEAR_KEY] = JSON.stringify({
        __podGlobalClear: true,
        deletedAt: latestClear.deletedAt,
        preservedKeys: preserved
      });
      historialDesde = Date.parse(latestClear.deletedAt) || 0;
      Object.keys(out).forEach(function (key) {
        if (String(key).indexOf(MEM_PREFIX) !== 0 || key === GLOBAL_MEMORY_CLEAR_KEY) return;
        // El historial trae fecha por ficha: se filtra ficha a ficha más abajo, no como bloque.
        if (String(key).indexOf('|historial|') > -1) return;
        const clearEpoch = Date.parse(latestClear.deletedAt) || 0;
        const localWrite = !!(lc && (Date.parse((lc.preservedKeys || {})[key] || '') || 0) > clearEpoch);
        const remoteWrite = !!(rc && (Date.parse((rc.preservedKeys || {})[key] || '') || 0) > clearEpoch);
        globalResolvedKeys[key] = true;
        if (localWrite && !remoteWrite) {
          out[key] = Object.prototype.hasOwnProperty.call(local, key)
            ? local[key]
            : JSON.stringify({ __podDeleted: true, deletedAt: latestClear.deletedAt });
        } else if (remoteWrite && !localWrite) {
          out[key] = Object.prototype.hasOwnProperty.call(remote, key)
            ? remote[key]
            : JSON.stringify({ __podDeleted: true, deletedAt: latestClear.deletedAt });
        } else if (!localWrite && !remoteWrite) {
          out[key] = JSON.stringify({ __podDeleted: true, deletedAt: latestClear.deletedAt });
        }
      });
    }

    Object.keys(out).forEach(function (k) {
      if (String(k).indexOf(MEM_PREFIX) !== 0 || k === GLOBAL_MEMORY_CLEAR_KEY || globalResolvedKeys[k]) return;

      if (k.indexOf('|historial|') > -1) {
        const unido = _fusionarHistorial(local[k], remote[k], historialDesde);
        if (unido !== null) out[k] = unido;
        return;
      }

      try {
        const a = local[k] ? JSON.parse(local[k]) : null;
        const b = remote[k] ? JSON.parse(remote[k]) : null;

        // Los marcadores de borrado son valores explícitos y replicables.
        // Se comprueban antes de los retornos por clave ausente para evitar
        // que un snapshot antiguo restaure datos eliminados.
        if (a && a.__podDeleted === true) { out[k] = local[k]; return; }
        if (b && b.__podDeleted === true) { out[k] = remote[k]; return; }
        if (!a && !b) return;
        if (!a) {
          out[k] = remote[k];
          return;
        }
        if (!b) {
          out[k] = local[k];
          return;
        }

        if (k.indexOf('|locks|') > -1) {
          // El marcador de borrado prevalece sobre cualquier snapshot antiguo.
          if (a && a.__podDeleted === true) out[k] = local[k];
          else if (b && b.__podDeleted === true) out[k] = remote[k];
        } else if (k.indexOf('|personalBanks|') > -1) {
          const deleted = Object.assign({}, b.deleted || {}, a.deleted || {});
          const merged = {
            banks: {},
            active: Object.assign({}, b.active || {}, a.active || {}),
            deleted: deleted
          };
          const ids = Object.keys(b.banks || {}).concat(Object.keys(a.banks || {}));
          ids.forEach(function (id) {
            // A delete on either device wins over stale copies on the other.
            if (deleted[id]) return;
            const rb = (b.banks || {})[id], lb = (a.banks || {})[id];
            if (!rb || !lb) { merged.banks[id] = lb || rb; return; }
            const remoteTime = Date.parse(rb.updatedAt || '') || 0;
            const localTime = Date.parse(lb.updatedAt || '') || 0;
            const latest = localTime >= remoteTime ? lb : rb;
            merged.banks[id] = Object.assign({}, rb, lb, {
              name: latest.name || lb.name || rb.name,
              subniche: latest.subniche || lb.subniche || rb.subniche,
              objects: mergeArraysUnique(rb.objects, lb.objects),
              phrases: mergeArraysUnique(rb.phrases, lb.phrases),
              updatedAt: latest.updatedAt || lb.updatedAt || rb.updatedAt
            });
            if (rb.citas || lb.citas) merged.banks[id].citas = Object.assign({}, rb.citas, lb.citas);
          });
          Object.keys(merged.active).forEach(function (ctx) {
            if (!merged.banks[merged.active[ctx]]) delete merged.active[ctx];
          });
          out[k] = JSON.stringify(merged);
        } else if (k.indexOf('|templateBank') > -1) {
          // Deletion wins over stale snapshots from any device.
          const deleted = Object.assign({}, b.deleted || {}, a.deleted || {});
          const merged = {
            templates: {},
            active: Object.assign({}, b.active || {}, a.active || {}),
            deleted: deleted
          };
          const ids = Object.keys(b.templates || {}).concat(Object.keys(a.templates || {}));
          ids.forEach(function (id) {
            if (deleted[id]) return;
            const rt = (b.templates || {})[id], lt = (a.templates || {})[id];
            if (!rt || !lt) { merged.templates[id] = lt || rt; return; }
            const remoteTime = Date.parse(rt.updatedAt || '') || 0;
            const localTime = Date.parse(lt.updatedAt || '') || 0;
            merged.templates[id] = Object.assign({}, rt, lt, localTime >= remoteTime ? lt : rt);
          });
          Object.keys(merged.active).forEach(function (product) {
            if (!merged.templates[merged.active[product]]) delete merged.active[product];
          });
          out[k] = JSON.stringify(merged);
        } else if (k.indexOf('|personalBank|') > -1) {
          const merged = {};
          const keys = Object.keys(b).concat(Object.keys(a));
          const localDeleted = (a && a[PERSONAL_BANK_DELETED_KEY]) || {};
          const remoteDeleted = (b && b[PERSONAL_BANK_DELETED_KEY]) || {};
          const deletedEntries = Object.assign({}, remoteDeleted, localDeleted);
          Object.keys(remoteDeleted).forEach(function (entryKey) {
            const remoteTime = Date.parse(remoteDeleted[entryKey] || '') || 0;
            const localTime = Date.parse(localDeleted[entryKey] || '') || 0;
            if (localTime > remoteTime) deletedEntries[entryKey] = localDeleted[entryKey];
          });
          const localUpdated = (a && a[PERSONAL_BANK_UPDATED_KEY]) || {};
          const remoteUpdated = (b && b[PERSONAL_BANK_UPDATED_KEY]) || {};
          const updatedEntries = Object.assign({}, remoteUpdated, localUpdated);
          Object.keys(remoteUpdated).forEach(function (entryKey) {
            const remoteTime = Date.parse(remoteUpdated[entryKey] || '') || 0;
            const localTime = Date.parse(localUpdated[entryKey] || '') || 0;
            if (localTime > remoteTime) updatedEntries[entryKey] = localUpdated[entryKey];
          });
          keys.forEach(function (id) {
            const av = a[id], bv = b[id];
            if (id === PERSONAL_BANK_DELETED_KEY || id === PERSONAL_BANK_UPDATED_KEY) return;
            // A deletion marker is resolved before stale values are merged.
            if (id !== PROPOSED_BANK_KEY &&
                _personalBankEntryIsDeleted(id, deletedEntries, updatedEntries)) return;
            if (id === PROPOSED_BANK_KEY) {
              const aa = Array.isArray(av) ? av : (av && Array.isArray(av.items) ? av.items : []);
              const bb = Array.isArray(bv) ? bv : (bv && Array.isArray(bv.items) ? bv.items : []);
              const deleted = Object.assign({}, (bv && !Array.isArray(bv) && bv.deleted) || {}, (av && !Array.isArray(av) && av.deleted) || {});
              merged[id] = {
                items: mergeArraysUnique(bb, aa).filter(function (item) {
                  return !item || !item.id || !deleted[item.id];
                }),
                deleted: deleted
              };
            } else {
              const localUpdatedAt = Date.parse(localUpdated[id] || '') || 0;
              const remoteUpdatedAt = Date.parse(remoteUpdated[id] || '') || 0;
              const deletionAt = Date.parse(deletedEntries[id] || '') || 0;
              // If only one side carries a recreation newer than the tombstone,
              // that explicit snapshot replaces the stale value from the other side.
              // Union-merging here would resurrect entries deleted on the old device.
              if (localUpdatedAt > deletionAt && localUpdatedAt > remoteUpdatedAt) {
                merged[id] = av;
              } else if (remoteUpdatedAt > deletionAt && remoteUpdatedAt > localUpdatedAt) {
                merged[id] = bv;
              } else {
                merged[id] = mergeArraysUnique(bv, av);
              }
            }
          });
          merged[PERSONAL_BANK_DELETED_KEY] = deletedEntries;
          merged[PERSONAL_BANK_UPDATED_KEY] = updatedEntries;
          out[k] = JSON.stringify(merged);
        } else if (k === MEM_PREFIX + 'approvedDirections' || k.indexOf('|approvedDirections|') > -1) {
          // Acepta arrays legacy y wrappers nuevos. Tombstones por ID prevalecen
          // sobre copias antiguas de cualquier dispositivo.
          const aa = Array.isArray(a) ? a : (a && Array.isArray(a.items) ? a.items : []);
          const bb = Array.isArray(b) ? b : (b && Array.isArray(b.items) ? b.items : []);
          const deleted = Object.assign({}, (b && !Array.isArray(b) && b.deleted) || {}, (a && !Array.isArray(a) && a.deleted) || {});
          // Las direcciones tienen identidad estable por ID: dos snapshots
          // pueden contener el mismo ID con campos distintos. Deduplicar por
          // JSON completo las duplicaba y podía mostrar dos copias del mismo
          // registro. Se conserva el orden remoto y la versión local prevalece.
          const byId = Object.create(null);
          const items = [];
          bb.concat(aa).forEach(function (item) {
            if (item && item.id) {
              const id = String(item.id);
              if (Object.prototype.hasOwnProperty.call(byId, id)) {
                items[byId[id]] = item;
              } else {
                byId[id] = items.length;
                items.push(item);
              }
            } else {
              const serialized = JSON.stringify(item);
              if (!items.some(function (existing) { return JSON.stringify(existing) === serialized; })) items.push(item);
            }
          });
          const activeItems = items.filter(function (item) {
            return !item || !item.id || !deleted[item.id];
          }).slice(-300);
          out[k] = JSON.stringify({ items: activeItems, deleted: deleted });
        } else if (k.indexOf('|patterns|') > -1) {
          out[k] = JSON.stringify((b || []).concat(a || []).slice(-80));
        } else if (k.indexOf('|creative|') > -1) {
          out[k] = JSON.stringify({
            archetypes: mergeArraysUnique(b.archetypes, a.archetypes).slice(-20),
            motifs: mergeArraysUnique(b.motifs, a.motifs).slice(-20)
          });
        } else if (k.indexOf('|history|') > -1) {
          const merged = {
            history: mergeArraysUnique(b.history, a.history).slice(-40),
            usedObjects: mergeArraysUnique(b.usedObjects, a.usedObjects).slice(-250),
            prevPicks: a.prevPicks || b.prevPicks || null,
            updatedAt: a.updatedAt || new Date().toISOString()
          };
          out[k] = JSON.stringify(merged);
        }
      } catch (e) {
        // Si una clave no es JSON válido, se conserva la versión local.
      }
    });

    return out;
  }

  function importMemoryJSON(text, mode) {
    // Límite de tamaño del archivo de importación (bytes UTF-8 reales)
    if (typeof text === 'string' && _byteLength(text) > MEM_MAX_IMPORT_BYTES) {
      throw new Error('Archivo demasiado grande (' + _byteLength(text) + ' bytes, máximo ' + MEM_MAX_IMPORT_BYTES + ')');
    }

    const parsed = _safeParseJSON(text);
    if (!parsed.ok) throw new Error('JSON inválido: ' + parsed.error.message);

    const data = parsed.value;
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new Error('El JSON debe ser un objeto.');
    }

    mode = mode || 'merge';

    if (mode === 'merge') {
      const local = exportMemoryObject();
      const merged = mergeMemoryObjects(local, data);

      // Only keys present in the imported file are writes. Rewriting every
      // local tombstone would inflate the restored count and touch unrelated data.
      const writeKeys = Object.keys(data).filter(function (k) {
        return String(k).indexOf(MEM_PREFIX) === 0 && k !== GLOBAL_MEMORY_CLEAR_KEY;
      });
      // A manual import in merge mode is an explicit user action. Add incoming
      // keys that do not exist locally even when a global-clear marker is present;
      // local values (including local tombstones) retain merge-mode precedence.
      Object.keys(data).forEach(function (k) {
        if (String(k).indexOf(MEM_PREFIX) !== 0 || k === GLOBAL_MEMORY_CLEAR_KEY) return;
        if (!Object.prototype.hasOwnProperty.call(local, k)) merged[k] = data[k];
      });

      // Verificación de límites sobre los datos entrantes (no sobre la memoria local acumulada)
      const limitCheck = _checkImportLimits(data);
      if (!limitCheck.ok) throw new Error(limitCheck.error);

      // Validación de valores antes de escribir
      for (let i = 0; i < writeKeys.length; i++) {
        const k = writeKeys[i];
        if (!_isValidMemoryKey(k)) throw new Error('Clave inválida: ' + k);
        if (!_isValidMemoryValue(merged[k])) throw new Error('Valor inválido en ' + k);
        if (_exceedsDepth(merged[k])) throw new Error('Estructura demasiado profunda en ' + k);
      }

      // Escritura atómica: backup previo y restauración en caso de fallo
      const backup = {};
      writeKeys.forEach(function (k) { backup[k] = POD_LS.getItem(k); });
      try {
        writeKeys.forEach(function (k) {
          if (POD_LS.setItem(k, merged[k]) !== true) {
            throw new Error('No se pudo guardar ' + k);
          }
        });
      } catch (e) {
        writeKeys.forEach(function (k) {
          if (backup[k] === null || backup[k] === undefined) POD_LS.removeItem(k);
          else POD_LS.setItem(k, backup[k]);
        });
        throw e;
      }
      // Registrar solo después de completar la transacción; si falla y revierte,
      // no debe quedar una marca de escritura posterior al borrado global.
      writeKeys.forEach(function (k) { _recordGlobalMemoryWrite(k); });

      return {
        restored: writeKeys.length,
        merged: true
      };
    }

    // Modo overwrite: validar y escribir con atomicidad
    const incoming = {};
    Object.keys(data).forEach(function (k) {
      if (_isForbiddenKey(k)) throw new Error('Clave prohibida: ' + k);
      if (String(k).indexOf(MEM_PREFIX) !== 0) return; // ignorar claves ajenas al espacio POD2
      if (!_isValidMemoryKey(k)) throw new Error('Clave inválida: ' + k);
      incoming[k] = data[k];
    });

    const limitCheck = _checkImportLimits(incoming);
    if (!limitCheck.ok) throw new Error(limitCheck.error);

    for (let i = 0; i < Object.keys(incoming).length; i++) {
      const k = Object.keys(incoming)[i];
      if (!_isValidMemoryValue(incoming[k])) throw new Error('Valor inválido en ' + k);
      if (_exceedsDepth(incoming[k])) throw new Error('Estructura demasiado profunda en ' + k);
    }

    const writeKeys = Object.keys(incoming);
    const backup = {};
    writeKeys.forEach(function (k) { backup[k] = POD_LS.getItem(k); });
    try {
      writeKeys.forEach(function (k) {
        if (POD_LS.setItem(k, incoming[k]) !== true) {
          throw new Error('No se pudo guardar ' + k);
        }
      });
    } catch (e) {
      writeKeys.forEach(function (k) {
        if (backup[k] === null || backup[k] === undefined) POD_LS.removeItem(k);
        else POD_LS.setItem(k, backup[k]);
      });
      throw e;
    }
    writeKeys.forEach(function (k) { _recordGlobalMemoryWrite(k); });

    return {
      restored: writeKeys.length,
      merged: false
    };
  }

  function downloadMemoryFile(filename) {
    try {
      const text = exportMemoryJSON();
      const blob = new Blob([text], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = filename || 'taller-pod-memoria.json';
      a.click();
      setTimeout(function () {
        URL.revokeObjectURL(a.href);
      }, 800);
      return true;
    } catch (e) {
      return false;
    }
  }

  function clearAllMemory() {
    const deletedAt = new Date().toISOString();
    const keys = listMemoryKeys().filter(function (key) { return key !== GLOBAL_MEMORY_CLEAR_KEY; });
    // Tombstone each locally known key so existing readers see empty/default data.
    // The global marker additionally suppresses stale keys that exist only in cloud.
    let failures = 0;
    keys.forEach(function (key) {
      if (POD_LS.setItem(key, JSON.stringify({ __podDeleted: true, deletedAt: deletedAt })) !== true) failures++;
    });
    if (POD_LS.setItem(GLOBAL_MEMORY_CLEAR_KEY, JSON.stringify({
      __podGlobalClear: true,
      deletedAt: deletedAt,
      preservedKeys: {}
    })) !== true) failures++;
    return { clearedKeys: keys.length, persisted: failures === 0, failures: failures };
  }

  /* ============================================================
     IMPORTANCIA / EXPORTACION DE BANCOS DE MOTIVOS ENRIQUECIDOS
     Formato: taller-pod-motif-candidates (schemaVersion 1).
     El motor consume arrays de strings; los registros enriquecidos
     conservan motivo, idea_comunicada, tensiones, contextos,
     justificacion y riesgo_cliche hasta el punto de seleccion.
     ============================================================ */

  const ENRICHED_BANK_FORMAT_VERSION = 1;

  function validateEnrichedBankFormat(texto) {
    try {
      const parsed = JSON.parse(texto);
      if (!parsed || typeof parsed !== "object") {
        return { ok: false, error: "JSON invalido" };
      }
      if (parsed.format !== "taller-pod-motif-candidates") {
        return { ok: false, error: "Formato JSON no reconocido" };
      }
      if (typeof parsed.schemaVersion !== "number" || parsed.schemaVersion < 1) {
        return { ok: false, error: "Version de esquema no compatible" };
      }
      if (typeof parsed.mercado !== "string" || !parsed.mercado) {
        return { ok: false, error: "ID de mercado requerido" };
      }
      if (typeof parsed.registros !== "object" || !Array.isArray(parsed.registros)) {
        return { ok: false, error: "registros debe ser un array" };
      }
      return { ok: true, data: parsed };
    } catch (e) {
      return { ok: false, error: "JSON invalido: " + e.message };
    }
  }

  function validateMotifRegistro(registro, fila) {
    if (!registro || typeof registro !== "object") {
      return { ok: false, error: "Registro invalido: debe ser un objeto" };
    }
    const errores = [];
    if (typeof registro.id !== "string" || !registro.id.trim()) {
      errores.push("id requerido y no vacio");
    }
    if (typeof registro.motivo !== "string" || !registro.motivo.trim()) {
      errores.push("motivo requerido y no vacio");
    }
    if (typeof registro.idea_comunicada !== "string" || !registro.idea_comunicada.trim()) {
      errores.push("idea_comunicada requerido y no vacio");
    }
    if (!Array.isArray(registro.tensiones) || !registro.tensiones.length) {
      errores.push("tensiones debe ser un array no vacio");
    }
    if (!Array.isArray(registro.contextos) || !registro.contextos.length) {
      errores.push("contextos debe ser un array no vacio");
    }
    if (typeof registro.justificacion !== "string" || !registro.justificacion.trim()) {
      errores.push("justificacion requerido y no vacio");
    }
    if (!["bajo", "medio", "alto"].includes(registro.riesgo_cliche)) {
      errores.push("riesgo_cliche debe ser uno de: bajo, medio, alto");
    }
    if (errores.length) {
      return { ok: false, error: "Registro " + (fila + 1) + " (" + registro.id + "): " + errores.join(", ") };
    }
    return { ok: true };
  }

  function mergeEnrichedBankData(existingBank, subniche, nuevosRegistros) {
    const targetKey = "__concept__" + (subniche || "comun");
    const bank = existingBank || {};
    const current = Array.isArray(bank[targetKey]) ? bank[targetKey] : [];
    const byId = {};
    current.forEach(function (item) {
      const id = (item && typeof item === "object") ? item.id : item;
      if (id) byId[id] = item;
    });
    const added = [];
    const updated = [];
    const duplicates = [];
    const rejected = [];
    for (let i = 0; i < nuevosRegistros.length; i++) {
      const reg = nuevosRegistros[i];
      const validation = validateMotifRegistro(reg, i);
      if (!validation.ok) {
        rejected.push({ fila: i + 1, id: reg.id, error: validation.error });
        continue;
      }
      const existing = byId[reg.id];
      if (existing) {
        duplicates.push({ id: reg.id, accion: "existente" });
        existing.motivo = reg.motivo;
        existing.idea_comunicada = reg.idea_comunicada;
        existing.tensiones = reg.tensiones;
        existing.contextos = reg.contextos;
        existing.justificacion = reg.justificacion;
        existing.riesgo_cliche = reg.riesgo_cliche;
        updated.push(reg.id);
        continue;
      }
      added.push(reg.id);
      current.push(reg);
      byId[reg.id] = reg;
    }
    const merged = Object.assign({}, bank);
    merged[targetKey] = current;
    return {
      ok: true,
      bank: merged,
      stats: { added: added, updated: updated, duplicates: duplicates, rejected: rejected }
    };
  }

  function importarMotivosEnriquecidos(texto, mercado, subniche, marcarActivos) {
    const validacion = validateEnrichedBankFormat(texto);
    if (!validacion.ok) {
      return { ok: false, error: validacion.error, stats: { added: [], updated: [], duplicates: [], rejected: [{ fila: 0, id: "", error: validacion.error }] } };
    }
    const datos = validacion.data;
    if (datos.mercado !== mercado) {
      return { ok: false, error: "mercado del JSON no coincide con el mercado especificado", stats: { added: [], updated: [], duplicates: [], rejected: [] } };
    }
    const existingBank = loadPersonalBank(mercado);
    const contexto = subniche || "comun";
    const fusion = mergeEnrichedBankData(existingBank, contexto, datos.registros);
    if (fusion.stats.rejected.length > 0) {
      return { ok: false, error: "El lote contiene registros invalidos; no se modifico ningun dato", stats: fusion.stats };
    }
    const saved = savePersonalBank(mercado, fusion.bank);
    if (!saved) {
      return { ok: false, error: "No se pudo guardar el banco de datos enriquecido", stats: fusion.stats };
    }
    const stats = fusion.stats;
    const nuevosActivos = stats.added.concat(stats.updated);
    if (marcarActivos) {
      const key = "__concept__" + contexto;
      if (Array.isArray(fusion.bank[key])) {
        fusion.bank[key].forEach(function (item) {
          if (typeof item === "object") nuevosActivos.push(item.id);
        });
      }
    }
    return { ok: true, stats: stats, activos: nuevosActivos };
  }

  /* ============================================================
     BANDEJA DE PROPUESTAS DE BANCO (cola de revision)
     Propuestas de concepto / frase / objeto para revision.
     Nunca se guarda sin accion explicita del usuario.
     ============================================================ */

  const PROPOSED_BANK_KEY = "__propuestas_banco_global__";

  function _estadoPropuestasBanco() {
    const bank = loadPersonalBank("global");
    const raw = bank[PROPOSED_BANK_KEY];
    if (Array.isArray(raw)) return { items: raw, deleted: {} }; // formato legacy
    if (raw && typeof raw === "object" && Array.isArray(raw.items)) {
      return {
        items: raw.items,
        deleted: raw.deleted && typeof raw.deleted === "object" && !Array.isArray(raw.deleted) ? raw.deleted : {}
      };
    }
    return { items: [], deleted: {} };
  }

  function getPropuestasBanco() {
    const state = _estadoPropuestasBanco();
    return state.items.filter(function (item) {
      return !item || !item.id || !state.deleted[item.id];
    });
  }

  function guardarPropuestasBanco(list) {
    const bank = loadPersonalBank("global");
    const state = _estadoPropuestasBanco();
    const items = (Array.isArray(list) ? list : []).slice();
    // Solo una propuesta reinsertada explícitamente con el mismo ID cancela
    // su tombstone; guardar el resto de la cola no revive descartadas.
    items.forEach(function (item) {
      if (item && item.id) delete state.deleted[item.id];
    });
    bank[PROPOSED_BANK_KEY] = { items: items, deleted: state.deleted };
    return savePersonalBank("global", bank);
  }

  function _eliminarPropuestaBanco(id, remaining) {
    const bank = loadPersonalBank("global");
    const state = _estadoPropuestasBanco();
    const target = String(id || "");
    if (target) state.deleted[target] = new Date().toISOString();
    state.items = Array.isArray(remaining) ? remaining : state.items.filter(function (p) { return !p || p.id !== target; });
    bank[PROPOSED_BANK_KEY] = { items: state.items, deleted: state.deleted };
    return savePersonalBank("global", bank);
  }

  function proponerEnBanco(tipo, texto, metadatos) {
    const item = {
      id: "prop_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8),
      tipo: tipo,
      texto: String(texto || "").trim(),
      origen: "banco",
      mercado: (metadatos && metadatos.mercado) || "global",
      subniche: (metadatos && metadatos.subniche) || "comun",
      motivo: (metadatos && metadatos.motivo) || "",
      idea: (metadatos && metadatos.idea) || "",
      tensiones: (metadatos && metadatos.tensiones) || [],
      contextos: (metadatos && metadatos.contextos) || [],
      riesgo_cliche: (metadatos && metadatos.riesgo_cliche) || "bajo",
      estado: "pendiente",
      creadaEn: new Date().toISOString()
    };
    const list = getPropuestasBanco();
    list.push(item);
    guardarPropuestasBanco(list);
    return item;
  }

  function descartarPropuestaBanco(id) {
    const list = getPropuestasBanco().filter(function (p) { return !p || p.id !== id; });
    _eliminarPropuestaBanco(id, list);
    return { ok: true, restantes: list.length };
  }

  function aceptarPropuestaBanco(id) {
    const list = getPropuestasBanco();
    const item = list.filter(function (p) { return p.id === id; })[0];
    if (!item) return { ok: false, error: "propuesta-no-encontrada" };
    let res = { ok: false, error: "tipo-no-soportado" };
    if (item.tipo === "concepto") {
      res = addPersonalConcept(item.mercado, item.subniche, item.texto);
    } else if (item.tipo === "frase" || item.tipo === "objeto") {
      res = addPersonalObjects(item.mercado, item.subniche, [item.texto]);
    }
    const restantes = list.filter(function (p) { return !p || p.id !== id; });
    _eliminarPropuestaBanco(id, restantes);
    return { ok: true, aceptada: true, res: res, restantes: restantes.length };
  }

  function proponerConceptoDesdeBanco(market, subniche) {
    const conceptos = getPersonalConcepts(market, subniche).filter(Boolean);
    if (!conceptos.length) return { ok: false, error: "sin-conceptos" };
    const c = conceptos[Math.floor(Math.random() * conceptos.length)];
    const texto = (c && typeof c === "object") ? String(c.motivo || c.idea_comunicada || c.idea || "") : String(c || "");
    const metas = { mercado: market, subniche: subniche || "comun", motivo: texto, idea: (c && typeof c === "object") ? String(c.idea_comunicada || "") : "", tensiones: (c && typeof c === "object") ? (c.tensiones || []) : [], contextos: (c && typeof c === "object") ? (c.contextos || []) : [], riesgo_cliche: (c && typeof c === "object") ? (c.riesgo_cliche || "bajo") : "bajo" };
    return proponerEnBanco("concepto", texto, metas);
  }

  function proponerObjetoDesdeBanco(market, subniche) {
    const objs = getPersonalObjects(market, subniche).filter(Boolean);
    if (!objs.length) return { ok: false, error: "sin-objetos" };
    const o = objs[Math.floor(Math.random() * objs.length)];
    const texto = String((o && typeof o === "object") ? (o.motivo || o.idea || o.texto || "") : o || "");
    return proponerEnBanco("objeto", texto, { mercado: market, subniche: subniche || "comun", motivo: texto, idea: texto, riesgo_cliche: "bajo" });
  }

  function proponerFraseDesdeBanco(market, subniche) {
    const frases = getPersonalPhrases(market, subniche).filter(Boolean);
    if (!frases.length) return { ok: false, error: "sin-frases" };
    const f = frases[Math.floor(Math.random() * frases.length)];
    const texto = String((f && typeof f === "object") ? (f.motivo || f.idea || f.texto || f) : f || "");
    return proponerEnBanco("frase", texto, { mercado: market, subniche: subniche || "comun", motivo: texto, idea: texto, riesgo_cliche: "bajo" });
  }

  /* ============================================================
     EXPOSICIÓN GLOBAL
     ============================================================ */

  window.POD_LS = POD_LS;

  window.safeAsk = safeAsk;
  window.safeTell = safeTell;
  window.confirmDestructive = confirmDestructive;

  window.memKey = memKey;
  window.getRaw = getRaw;
  window.setRaw = setRaw;
  window.removeRaw = removeRaw;
  window.getJSON = getJSON;
  window.setJSON = setJSON;
  window.listMemoryKeys = listMemoryKeys;

  window.getPatternConfig = getPatternConfig;
  window.savePatternConfig = savePatternConfig;

  window.PATTERN_AXES = PATTERN_AXES;
  window.normalizePattern = normalizePattern;
  window.countEqualAxes = countEqualAxes;
  window.loadPatternMemory = loadPatternMemory;
  window.savePatternMemory = savePatternMemory;
  window.findPatternConflicts = findPatternConflicts;
  window.recordPattern = recordPattern;
  window.clearPatternMemory = clearPatternMemory;

  window.defaultLocks = defaultLocks;
  window.loadLocks = loadLocks;
  window.saveLocks = saveLocks;
  window.setLockValue = setLockValue;
  window.clearLocks = clearLocks;

  window.COMMON_BANK_KEY = COMMON_BANK_KEY;
  window.loadPersonalBank = loadPersonalBank;
  window.savePersonalBank = savePersonalBank;
  window.getPersonalObjects = getPersonalObjects;
  window.getPersonalPhrases = getPersonalPhrases;
  window.addPersonalObjects = addPersonalObjects;
  window.removePersonalBank = removePersonalBank;
  window.getPersonalConcepts = getPersonalConcepts;
  window.useBankConcept = useBankConcept;
  window.addPersonalConcept = addPersonalConcept;

  window.createPersonalBank = createPersonalBank;
  window.listPersonalBanks = listPersonalBanks;
  window.getPersonalBank = getPersonalBank;
  window.renamePersonalBank = renamePersonalBank;
  window.deletePersonalBank = deletePersonalBank;
  window.clonePersonalBank = clonePersonalBank;
  window.saveToPersonalBank = saveToPersonalBank;
  window.getActivePersonalBank = getActivePersonalBank;
  window.setActivePersonalBank = setActivePersonalBank;

  window.loadApprovedDirections = loadApprovedDirections;
  window.saveApprovedDirections = saveApprovedDirections;
  window.addApprovedDirection = addApprovedDirection;
  window.removeApprovedDirection = removeApprovedDirection;

  window.makeHistoryKey = makeHistoryKey;
  window.loadSetHistory = loadSetHistory;
  window.saveSetHistory = saveSetHistory;
  window.addUsedObjects = addUsedObjects;
  window.makeUsedKey = makeUsedKey;
  window.pickFresh = pickFresh;
  window.clearSetHistory = clearSetHistory;

  window.loadCreativeMemory = loadCreativeMemory;
  window.saveCreativeMemory = saveCreativeMemory;
  window.clearCreativeMemory = clearCreativeMemory;

  window.getStyleUsageCounter = getStyleUsageCounter;
  window.recordStyleUse = recordStyleUse;
  window.clearStyleUsage = clearStyleUsage;

  window.TEMPLATE_PRODUCTS = TEMPLATE_PRODUCTS;
  window.TEMPLATE_DEFAULT_ZONES = TEMPLATE_DEFAULT_ZONES;
  window.listTemplates = listTemplates;
  window.getTemplate = getTemplate;
  window.saveTemplate = saveTemplate;
  window.renameTemplate = renameTemplate;
  window.deleteTemplate = deleteTemplate;
  window.defaultTemplateZones = defaultTemplateZones;
  window.getActiveTemplate = getActiveTemplate;
  window.setActiveTemplate = setActiveTemplate;

  window.mergeArraysUnique = mergeArraysUnique;
  window.exportMemoryObject = exportMemoryObject;
  window.exportMemoryJSON = exportMemoryJSON;  window.normalizeGeneratedBankOutput = normalizeGeneratedBankOutput;
  window.exportPersonalBanksObject = exportPersonalBanksObject;
  window.exportPersonalBanksJSON = exportPersonalBanksJSON;
  window.importPersonalBanksJSON = importPersonalBanksJSON;
  window.mergeMemoryObjects = mergeMemoryObjects;
  window.importMemoryJSON = importMemoryJSON;
  window.downloadMemoryFile = downloadMemoryFile;
  window.clearAllMemory = clearAllMemory;

  window.MEMORIA_LOCAL_VERSION = '1.0.0';
  window.ENRICHED_BANK_FORMAT_VERSION = ENRICHED_BANK_FORMAT_VERSION;
  window.validateEnrichedBankFormat = validateEnrichedBankFormat;
  window.validateMotifRegistro = validateMotifRegistro;
  window.mergeEnrichedBankData = mergeEnrichedBankData;
  window.importarMotivosEnriquecidos = importarMotivosEnriquecidos;
  window.getPropuestasBanco = getPropuestasBanco;
  window.proponerEnBanco = proponerEnBanco;
  window.descartarPropuestaBanco = descartarPropuestaBanco;
  window.aceptarPropuestaBanco = aceptarPropuestaBanco;
  window.proponerConceptoDesdeBanco = proponerConceptoDesdeBanco;
  window.proponerObjetoDesdeBanco = proponerObjetoDesdeBanco;
  window.proponerFraseDesdeBanco = proponerFraseDesdeBanco;
})();