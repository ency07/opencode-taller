(function () {
  'use strict';

  /* ============================================================
     IA REVISOR — Barra flotante de auditoría textual
     Revisa fichas antes de generar imagen. Multi-proveedor con failover.
     NO ve imágenes. NO genera prompts. Solo audita coherencia textual.
     ============================================================ */

  var LS = window.POD_LS || {
    getItem: function () { return null; },
    setItem: function () { },
    removeItem: function () { }
  };

  var SLOTS_KEY = 'pod2_ai_slots';
  // Las claves viven solo en memoria JS; nunca se escriben en Web Storage.
  var volatileKeys = ['', '', ''];
  var AUTO_KEY = 'pod2_ai_auto';
  var APPLY_KEY = 'pod2_ai_apply';

  var bar = null;
  var panel = null;

  /* --- Slots por defecto (modelos verificados vivos, oct-2026) --- */
  function defSlots() {
    return [
      { provider: 'Groq', model: 'openai/gpt-oss-20b', key: '', timeoutMs: 15000 },
      { provider: 'OpenRouter', model: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free', key: '', timeoutMs: 15000 },
      { provider: 'Gemini', model: 'gemini-3.5-flash-lite', key: '', timeoutMs: 15000 }
    ];
  }

  /* Modelos muertos -> reemplazo vivo: el mapa y las reglas viven en
     js/ia-client.js (window.IAClient.DEAD_MODELS / migrateModel). */

  function readVolatileKeys() {
    return volatileKeys.slice();
  }

  function writeVolatileKeys(slots) {
    volatileKeys = (slots || []).slice(0, 3).map(function (s) {
      return String(s && s.key || '');
    });
    while (volatileKeys.length < 3) volatileKeys.push('');
    return true;
  }

  // Elimina claves heredadas de versiones anteriores; no se vuelven a leer.
  try {
    if (typeof window.sessionStorage !== 'undefined') {
      window.sessionStorage.removeItem('pod2_ai_session_keys');
    }
  } catch (e) { /* almacenamiento bloqueado: no afecta al modo memoria */ }

  function migrateSlots(a) {
    var IC = window.IAClient;
    var changed = false;
    (a || []).forEach(function (s) {
      if (!s || !IC) return;
      var next = IC.migrateModel(s.provider, s.model);
      if (next !== s.model) { s.model = next; changed = true; }
    });
    if (changed) {
      try { LS.setItem(SLOTS_KEY, JSON.stringify(a.map(function (s) { return Object.assign({}, s, { key: '' }); }))); } catch (e) { /* no crítico */ }
    }
    return a;
  }

  function getSlots() {
    try {
      var raw = LS.getItem(SLOTS_KEY);
      var a = JSON.parse(raw || 'null');
      if (!Array.isArray(a) || a.length !== 3) a = defSlots();
      // Limpia claves heredadas que se hubieran guardado antes en localStorage.
      var hasPersistedKeys = a.some(function (slot) { return !!(slot && slot.key); });
      var nonSecretSlots = a.map(function (slot) { return Object.assign({}, slot, { key: '' }); });
      nonSecretSlots = migrateSlots(nonSecretSlots);
      if (hasPersistedKeys || !raw) {
        try { LS.setItem(SLOTS_KEY, JSON.stringify(nonSecretSlots)); } catch (e) { /* preferencias pueden no persistir */ }
      }
      var keys = readVolatileKeys();
      return nonSecretSlots.map(function (slot, i) {
        return Object.assign({}, slot, { key: String(keys[i] || '') });
      });
    } catch (e) {
      return defSlots();
    }
  }

  /* Los que no tienen clave pegada usan la guardada en Vercel, si el portero la tiene. */
  function getSlotsListos() { return window.PorteroIA ? window.PorteroIA.conPortero(getSlots()) : getSlots(); }

  function activeSlots() {
    return getSlotsListos().filter(function (s) {
      return s.key && s.provider && s.model;
    });
  }

  function isAuto() {
    return LS.getItem(AUTO_KEY) === '1';
  }

  function autoApply() {
    return LS.getItem(APPLY_KEY) === '1';
  }

  /* Endpoints, auth y parser JSON: window.IAClient (js/ia-client.js). */

  /* --- Construcción del prompt de auditoría --- */
  function vPrompt(v, label) {
    if (!v) return label + ': SIN GENERAR';

    var market = (typeof MOTOR_STATE !== 'undefined') ? MOTOR_STATE.market : 'global_en';
    var product = (typeof MOTOR_STATE !== 'undefined') ? MOTOR_STATE.product : 'CAMISETA SOFT';

    return label + ':\n' +
      'mercado: ' + market + '\n' +
      'producto: ' + product + '\n' +
      'estilo: ' + (v.estilo || '') + '\n' +
      'audiencia: ' + (v.audiencia || '') + '\n' +
      'jerarquia_texto_imagen: ' + (v.jerarquiaVisual || '') + '\n' +
      'objeto: ' + (v.objeto || '') + '\n' +
      'arquitectura: ' + (v.arquitectura || '') + '\n' +
      'layout: ' + (v.layout || '') + '\n' +
      'composicion: ' + (v.composicion || '') + '\n' +
      'forma_simbolo: ' + (v.formaSimbolo || '') + '\n' +
      'tipografia: ' + (v.tipografia || '') + '\n' +
      'tratamiento: ' + (v.tratamiento || '') + '\n' +
      'texto_principal: ' + (v.textoPrincipal || '') + '\n' +
      'texto_apoyo: ' + (v.textoApoyo || '') + '\n' +
      'texto_terciario: ' + (v.textoTerciario || '') + '\n' +
      'jerarquia: ' + (v.jerarquia || '') + '\n' +
      'distribucion_texto: ' + (v.distribucionTexto || '') + '\n' +
      'integracion_texto: ' + (v.integracionTexto || '') + '\n' +
      'paleta: ' + (v.paleta || '') + '\n' +
      'familia_color: ' + (v.familiaColor || '') + '\n' +
      'negative_space: ' + (v.negativeSpace || '') + '\n' +
      'relacion: ' + (v.relacion || '') + '\n' +
      'placement: ' + (v.placement || '') + '\n' +
      'escala_producto: ' + (v.escalaProducto || '') + '\n' +
      'funcion_simbolica: ' + (v.funcionSimbolica || '') + '\n' +
      'intencion_emocional: ' + (v.intencionEmocional || '') + '\n' +
      'fit_audiencia: ' + (v.fitAudiencia || 0) + '/100\n' +
      'fit_producto: ' + (v.fitProducto || 0) + '/100';
  }

  function sysPrompt() {
    var market = (typeof MOTOR_STATE !== 'undefined') ? MOTOR_STATE.market : 'global_en';
    var product = (typeof MOTOR_STATE !== 'undefined') ? MOTOR_STATE.product : 'CAMISETA SOFT';

    return 'Eres revisor de dirección de arte POD antes de generar la imagen. ' +
      'Solo recibes la ficha textual; NO ves la imagen final y nunca afirmes que la imagen cumple. ' +
      'Mercado activo: ' + market + '. Producto: ' + product + '. ' +
      'Evalúa por separado: concepto/ADN, audiencia, producto, relación objeto-concepto y composición texto-imagen. ' +
      'La audiencia debe notarse en decisiones de estilo, tipografía, forma, layout, densidad y tono. ' +
      'El producto en escala, superficie, densidad, layout, jerarquía y placement. ' +
      'Rechaza contradicciones directas con los rechazos/contexto de audiencia. ' +
      'Rechaza el patrón título arriba + símbolo centrado + texto abajo cuando no lo justifique la arquitectura. ' +
      'No dictamines impacto visual de una imagen que no has visto. ' +
      'No cambies concepto, mensaje central, mercado, audiencia, producto, dominio, función simbólica ni intención emocional. ' +
      'Puedes proponer cambios concretos para los campos editables, incluido otro objeto solo si expresa la misma función/concepto y es compatible con la audiencia. ' +
      'En variaciones respeta literalmente la opción de conservar texto, conservar mensaje o escribir texto nuevo. ' +
      'Si los datos no permiten juzgar, declara PARCIAL y explica qué falta. ' +
      'Correcciones breves, accionables y en el registro narrativo del campo. ' +
      'No inventes referencias ni datos. ' +
      'Responde SOLO JSON: {"veredicto":"COHERENTE|PARCIAL|INCOHERENTE","problemas":["..."],"correcciones":{"campo":"valor nuevo"}}';
  }

  /* --- Llamada a un solo proveedor (red/auth/JSON: window.IAClient) --- */
  async function callOne(s, sys, user) {
    var IC = window.IAClient;
    if (!IC) throw new Error('ia-client.js no cargado');
    var data = await IC.chat(s, {
      sys: sys,
      user: user,
      temperature: 0.2,
      maxTokens: 4096,
      jsonMode: true,
      timeoutMs: s.timeoutMs || 12000
    });
    var txt = IC.textOf(s.provider, data);
    if (!txt) throw new Error('respuesta vacía');
    var res = IC.pJSON(txt);
    if (!res || typeof res !== 'object') throw new Error('respuesta sin JSON auditable');
    return res;
  }

  /* --- Failover entre proveedores --- */
  async function failover(sys, user) {
    var slots = activeSlots();
    if (!slots.length) throw new Error('sin claves configuradas');

    var last = null;
    for (var i = 0; i < slots.length; i++) {
      try {
        return { res: await callOne(slots[i], sys, user), via: slots[i].provider };
      } catch (e) {
        last = e;
        console.warn('[IA-Revisor] ' + slots[i].provider + ' falló:', e.message);
      }
    }
    throw last || new Error('todos fallaron');
  }

  /* --- Campos corregibles --- */
  var CORR = [
    'objeto', 'disposicionObjetos', 'arquitectura', 'composicion', 'layout',
    'formaSimbolo', 'tipografia', 'textoPrincipal', 'textoApoyo', 'textoTerciario',
    'jerarquia', 'densidad', 'distribucionTexto', 'negativeSpace', 'relacion',
    'integracionTexto', 'tratamiento', 'placement', 'escalaProducto'
  ];

  /* --- Auditoría principal --- */
  async function runAudit() {
    var V = (typeof window.V !== 'undefined') ? window.V : null;
    var K = ['A', 'B', 'C'];
    var N = ['01A', '01B', '01C'];

    if (!V || !V.A || !V.B || !V.C) {
      tellStatus('Primero crea los 3 diseños.');
      return;
    }

    if (!activeSlots().length) {
      openPanel();
      tellStatus('Configura al menos una clave de IA para usar el revisor.');
      return;
    }

    var apply = autoApply();
    var fixes = 0;
    var totalProblemas = 0;
    var fallos = [];
    var verds = [];

    tellStatus('Revisando fichas con IA...');

    for (var i = 0; i < 3; i++) {
      var v = V[K[i]];
      if (!v) continue;

      try {
        var concept = document.getElementById('concept') ? document.getElementById('concept').value : '';
        var message = document.getElementById('message') ? document.getElementById('message').value : '';

        var out = await failover(
          sysPrompt(),
          'CONCEPTO: ' + concept + '\nMENSAJE: ' + message + '\nAudita:\n' + vPrompt(v, N[i]) + '\nDevuelve el JSON. Si es COHERENTE, correcciones vacías.'
        );

        var res = out.res;
        verds.push((res.veredicto || '?') + '·' + out.via);

        v._ia = { verdict: res.veredicto || 'SIN_DATOS', via: out.via, problemas: Array.isArray(res.problemas) ? res.problemas.map(String).slice(0, 8) : [] };
        totalProblemas += v._ia.problemas.length;
        v._iafix = v._iafix || {};

        if (res.correcciones) {
          Object.entries(res.correcciones).forEach(function (en) {
            var f = en[0], val = en[1];

            if (CORR.indexOf(f) > -1 && typeof val === 'string' && val.length > 3 && v[f] !== val) {
              if (apply) {
                if (!v._iafix[f]) v._iafix[f] = { old: v[f] };
                v[f] = val;
                fixes++;
              } else {
                if (!v._ia.sug) v._ia.sug = [];
                v._ia.sug.push({ campo: f, val: val });
              }
            }
          });
        }
      } catch (e) {
        console.error('[IA-Revisor] Auditoría ' + N[i] + ':', e.message);
        fallos.push(N[i] + ': ' + String(e && e.message ? e.message : 'error'));
      }
    }

    if (fixes > 0) refrescarVista();
    pintarResultado(K, N);

    var done = (fixes > 0 ? ' · ' + fixes + ' ajuste(s) aplicado(s)' : '') +
      (verds.length ? ' · veredictos: ' + verds.join(' / ') : '');

    var cont = document.getElementById('contadorRevisarIA');
    if (cont) cont.textContent = String(totalProblemas);
    if (!verds.length) {
      tellStatus('No se pudo revisar ninguna ficha (' + (fallos[0] || 'sin respuesta') + '). Revisa las claves en el panel IA.', true);
      return;
    }
    tellStatus('Auditoría completada' + done + (totalProblemas ? ' · ' + totalProblemas + ' problema(s) detectado(s): míralos debajo de las fichas' : '') +
      (fallos.length ? ' · sin respuesta: ' + fallos.map(function (f) { return f.split(':')[0]; }).join(', ') : ''));
  }

  /* --- Vista: regenerar fichas y prompt tras cambiar campos (igual que el dado) --- */
  function refrescarVista() {
    try {
      if (typeof LAST_RESULT === 'undefined' || !LAST_RESULT || !LAST_RESULT.set) return;
      if (typeof renderCards === 'function') renderCards(LAST_RESULT);
      if (typeof scoreSet === 'function' && typeof renderGates === 'function') renderGates({ score: scoreSet(LAST_RESULT.set) });
      if (typeof renderMatrix === 'function') renderMatrix(LAST_RESULT);
      if (typeof renderArbitro === 'function') renderArbitro(LAST_RESULT);
      var outEl = document.getElementById('out');
      if (outEl && typeof formatPrompt === 'function') outEl.value = formatPrompt(LAST_RESULT);
    } catch (e) {
      console.warn('[IA-Revisor] no se pudo refrescar la vista:', e.message);
    }
  }

  var ETIQ = {
    objeto: 'Objeto', disposicionObjetos: 'Disposición de objetos', arquitectura: 'Arquitectura', composicion: 'Composición',
    layout: 'Layout', formaSimbolo: 'Forma del símbolo', tipografia: 'Tipografía', textoPrincipal: 'Texto principal',
    textoApoyo: 'Texto de apoyo', textoTerciario: 'Texto terciario', jerarquia: 'Jerarquía', densidad: 'Densidad',
    distribucionTexto: 'Distribución del texto', negativeSpace: 'Espacio negativo', relacion: 'Relación',
    integracionTexto: 'Integración del texto', tratamiento: 'Tratamiento', placement: 'Colocación', escalaProducto: 'Escala del producto'
  };

  function estadoClaves() {
    return getSlots().map(function (sl) { return sl.provider + (sl.key ? ' ✓' : ' ✗'); }).join(' · ');
  }

  function el(tag, css, txt) {
    var e = document.createElement(tag);
    if (css) e.style.cssText = css;
    if (txt != null) e.textContent = txt;
    return e;
  }

  var _resRefs = {};

  function ocultarResultado() {
    var box = document.getElementById('iaRevResultado');
    if (box) box.style.display = 'none';
  }

  function pintarResultado(K, N) {
    var cards = document.getElementById('cards');
    if (!cards || !cards.parentNode) return;
    var box = document.getElementById('iaRevResultado');
    if (!box) {
      box = el('div', 'margin:12px 0;padding:12px 14px;border:1px solid rgba(255,255,255,.14);border-radius:10px;font-size:13px;');
      box.id = 'iaRevResultado';
      cards.parentNode.insertBefore(box, cards.nextSibling);
    }
    box.style.display = '';
    box.replaceChildren();
    box.appendChild(el('div', 'font-weight:600;margin-bottom:2px', 'Revisión de la IA (solo mira el texto de las fichas, no la imagen)'));
    box.appendChild(el('div', 'opacity:.7;font-size:12px;margin-bottom:8px', 'Claves: ' + estadoClaves() + ' · Nada cambia hasta que pulses «Aplicar».'));
    var V = window.V || {};
    var hay = false;
    K.forEach(function (k, i) {
      var v = V[k];
      if (!v || !v._ia) return;
      _resRefs[k] = v;
      hay = true;
      var fila = el('div', 'padding:8px 0;border-top:1px solid rgba(255,255,255,.08)');
      var color = v._ia.verdict === 'COHERENTE' ? '#6fcf97' : (v._ia.verdict === 'INCOHERENTE' ? '#eb5757' : '#f2c94c');
      var cab = el('div', 'font-weight:600');
      cab.appendChild(document.createTextNode(N[i] + ' · '));
      var ver = el('span', 'color:' + color, v._ia.verdict);
      cab.appendChild(ver);
      cab.appendChild(el('span', 'opacity:.6;font-weight:400', ' (vía ' + v._ia.via + ')'));
      fila.appendChild(cab);
      (v._ia.problemas || []).forEach(function (pr) { fila.appendChild(el('div', 'margin:3px 0 0 10px', '• ' + pr)); });
      var sug = v._ia.sug || [];
      sug.forEach(function (sg) {
        var r = el('div', 'margin:6px 0 0 10px;padding:6px 8px;background:rgba(255,255,255,.04);border-radius:6px');
        r.appendChild(el('div', 'font-size:12px;opacity:.7', ETIQ[sg.campo] || sg.campo));
        r.appendChild(el('div', 'text-decoration:line-through;opacity:.55', String(v[sg.campo] == null ? '' : v[sg.campo])));
        r.appendChild(el('div', '', String(sg.val)));
        var bar = el('div', 'margin-top:6px;display:flex;gap:6px');
        var bA = el('button', 'font-size:12px;padding:4px 10px', 'Aplicar'); bA.type = 'button'; bA.className = 'primary';
        var bI = el('button', 'font-size:12px;padding:4px 10px', 'Ignorar'); bI.type = 'button'; bI.className = 'ghost';
        bA.onclick = function () { aplicarSugerencia(k, sg.campo, K, N); };
        bI.onclick = function () { v._ia.sug = v._ia.sug.filter(function (x) { return x !== sg; }); pintarResultado(K, N); };
        bar.appendChild(bA); bar.appendChild(bI); r.appendChild(bar); fila.appendChild(r);
      });
      if (!(v._ia.problemas || []).length && !sug.length) fila.appendChild(el('div', 'margin:3px 0 0 10px;opacity:.7', 'Sin observaciones.'));
      box.appendChild(fila);
    });
    if (!hay) box.style.display = 'none';
  }

  function aplicarSugerencia(k, campo, K, N) {
    var v = window.V && window.V[k];
    if (!v || v !== _resRefs[k]) {
      tellStatus('Las fichas cambiaron desde la revisión: vuelve a pulsar «Revisar con IA».', true);
      ocultarResultado();
      return;
    }
    var sg = (v._ia.sug || []).filter(function (x) { return x.campo === campo; })[0];
    if (!sg) return;
    v._iafix = v._iafix || {};
    if (!v._iafix[campo]) v._iafix[campo] = { old: v[campo] };
    v[campo] = sg.val;
    v._ia.sug = v._ia.sug.filter(function (x) { return x !== sg; });
    refrescarVista();
    /* renderCards crea fichas nuevas sobre el mismo set: se conservan los datos de la revisión. */
    pintarResultado(K, N);
    tellStatus('Aplicado en ' + k + ': ' + (ETIQ[campo] || campo) + '. El prompt se regeneró con el cambio.');
  }

  function tellStatus(msg) {
    var st = document.getElementById('status');
    if (st) {
      st.textContent = String(msg == null ? '' : msg);
      st.className = (arguments[1] === true) ? 'bad' : 'blue';
    }
  }

  /* --- Panel de configuración --- */
  function escA(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function slotHTML(s, i) {
    var pr = ['Groq', 'OpenRouter', 'Gemini'].map(function (p) {
      return '<option' + (s.provider === p ? ' selected' : '') + '>' + p + '</option>';
    }).join('');

    return '<div class="aiSlot" data-i="' + i + '">' +
      '<div class="sh"><span>Prioridad ' + (i + 1) + (i === 0 ? ' · principal' : ' · respaldo') + '</span>' +
      '<div style="display:flex;gap:4px">' +
      '<button class="ghost" data-move="up" data-i="' + i + '"' + (i === 0 ? ' disabled' : '') + ' title="Subir prioridad" style="font-size:11px;padding:3px 8px">↑</button>' +
      '<button class="ghost" data-move="down" data-i="' + i + '"' + (i === 2 ? ' disabled' : '') + ' title="Bajar prioridad" style="font-size:11px;padding:3px 8px">↓</button>' +
      '<button class="ghost" data-clear="' + i + '" style="font-size:11px;padding:3px 8px">Vaciar clave</button>' +
      '</div></div>' +
      '<div class="frow"><div><label>Proveedor</label><select data-f="provider">' + pr + '</select></div>' +
      '<div><label>Modelo</label><input data-f="model" value="' + escA(s.model) + '"></div></div>' +
      '<div class="frow"><div><label>Clave API (solo memoria; se pierde al recargar)</label><input data-f="key" type="password" autocomplete="off" value="' + escA(s.key) + '" placeholder="pegar clave…"></div>' +
      '<div><label>Espera</label><select data-f="timeoutMs">' +
      [8000, 10000, 12000, 15000, 20000, 30000].map(function (t) {
        return '<option value="' + t + '"' + (s.timeoutMs === t ? ' selected' : '') + '>' + (t / 1000) + 's</option>';
      }).join('') +
      '</select></div></div>' +
      '<div style="margin:6px 0 2px;font-size:12px"><span data-slot-status class="hint" style="margin:0">Estado: sin verificar</span></div>' +
      '</div>';
  }

  function readPanelSlots() {
    return Array.prototype.map.call(panel.querySelectorAll('.aiSlot'), function (b) {
      var q = function (f) { return b.querySelector('[data-f="' + f + '"]'); };
      return {
        provider: q('provider').value,
        model: q('model').value.trim(),
        key: q('key').value.trim(),
        timeoutMs: parseInt(q('timeoutMs').value, 10) || 10000
      };
    });
  }

  var MARCAS_PREFIJO = { Groq: ['gsk_'], OpenRouter: ['sk-or-'], Gemini: ['AIza', 'AQ.'] };
  function estadoSlot(slot) {
    if (!slot) return { estado: 'incompleto', msg: 'Estado: incompleto (sin datos)' };
    var prov = slot.provider, key = String(slot.key || '').trim(), model = String(slot.model || '').trim();
    if (!key && window.PorteroIA && window.PorteroIA.tiene(prov)) return { estado: 'configurado', msg: 'Estado: listo — usa la clave guardada en Vercel' };
    if (!key) return { estado: 'incompleto', msg: 'Estado: incompleto — falta la clave API' };
    if (!model) return { estado: 'incompleto', msg: 'Estado: incompleto — falta el modelo' };
    // Validar prefijo de clave según proveedor
    var marcasPropias = MARCAS_PREFIJO[prov] || [];
    var propiaOk = marcasPropias.some(function (m) { return key.indexOf(m) === 0; });
    var ajena = '';
    Object.keys(MARCAS_PREFIJO).forEach(function (p) {
      if (p === prov) return;
      var ms = MARCAS_PREFIJO[p];
      for (var i = 0; i < ms.length; i++) {
        if (key.indexOf(ms[i]) === 0) ajena = p;
      }
    });
    if (ajena) return { estado: 'error', msg: 'Estado: error — la clave parece de ' + ajena + ', no de ' + prov };
    if (!propiaOk) return { estado: 'incompleto', msg: 'Estado: incompleto — prefijo de clave no reconocido para ' + prov };
    return { estado: 'configurado', msg: 'Estado: configurado (' + prov + ' · ' + model + ')' };
  }

  function actualizarEstadoSlots() {
    if (!panel) return;
    Array.prototype.forEach.call(panel.querySelectorAll('.aiSlot'), function (b) {
      var q = function (f) { return b.querySelector('[data-f="' + f + '"]'); };
      var slot = {
        provider: q('provider') ? q('provider').value : '',
        model: q('model') ? q('model').value.trim() : '',
        key: q('key') ? q('key').value.trim() : ''
      };
      var st = b.querySelector('[data-slot-status]');
      if (!st) return;
      var e = estadoSlot(slot);
      st.textContent = e.msg;
      st.style.color = e.estado === 'configurado' ? '#15803d' : (e.estado === 'error' ? '#b91c1c' : '#b45309');
    });
  }

  function bindSlotActions() {
    panel.querySelectorAll('[data-move]').forEach(function (b) {
      b.onclick = function () {
        var arr = readPanelSlots();
        var i = parseInt(b.getAttribute('data-i'), 10);
        var j = b.getAttribute('data-move') === 'up' ? i - 1 : i + 1;
        if (j < 0 || j >= arr.length) return;
        var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
        panel.querySelector('#aiSlots').innerHTML = arr.map(slotHTML).join('');
        bindSlotActions();
      };
    });

    panel.querySelectorAll('[data-clear]').forEach(function (b) {
      b.onclick = function () {
        panel.querySelector('.aiSlot[data-i="' + b.getAttribute('data-clear') + '"] [data-f="key"]').value = '';
      };
    });
  }

  function openPanel() {
    if (panel) {
      panel.style.display = 'block';
      return;
    }

    panel = document.createElement('div');
    panel.id = 'aiPanel';
    panel.className = 'fpanel';

    var sl = getSlots();

    // Config de visión (la lee/escribe ia-analisis.js; defaults si no cargó).
    var vcfg = { provider: 'auto', geminiModel: 'gemini-3.5-flash-lite', openrouterModel: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free', timeoutMs: 20000 };
    try {
      if (typeof window.PODVision !== 'undefined' && window.PODVision.getVisionConfig) {
        vcfg = window.PODVision.getVisionConfig();
      } else {
        const vraw = LS.getItem('pod2_vision_cfg');
        if (vraw) vcfg = Object.assign(vcfg, JSON.parse(vraw));
      }
    } catch (e) {}
    var vprov = vcfg.provider, vtimeoutMs = vcfg.timeoutMs;
    var vgmodel = vcfg.geminiModel, vomodel = vcfg.openrouterModel;

    panel.innerHTML =
      '<div style="font-weight:700;margin-bottom:4px">Revisor con IA (opcional)</div>' +
      '<div class="hint" style="margin:0 0 6px">La IA revisa la ficha escrita antes de generar; no ve ni califica la imagen final. Prioridad 1 es el modelo principal; los demás son respaldo si el proveedor falla.</div>' +
      '<div class="hint" style="margin:0 0 8px;padding:8px;border:1px solid rgba(148,163,184,.35);border-radius:8px;background:rgba(91,141,239,.06)"><b>Seguridad:</b> las claves solo permanecen en memoria mientras esta página está abierta; no se guardan en localStorage ni sessionStorage y se pierden al recargar. Esto reduce exposición persistente, pero NO las protege frente a XSS ni frente a scripts que se ejecuten en esta página. Usa claves propias con permisos y cuotas limitados; nunca pegues aquí una clave maestra del servidor. Para proteger secretos compartidos se necesita un backend/proxy. Pulsa <b>Guardar</b> después de introducirlas.</div>' +
      '<div id="ai-portero" class="hint" style="margin:0 0 8px;padding:8px;border:1px solid rgba(74,222,128,.35);border-radius:8px;color:#a7f3c5"' + (window.PorteroIA && window.PorteroIA.texto() ? '' : ' hidden') + '>' + escA(window.PorteroIA ? window.PorteroIA.texto() : '') + '</div>' +
      '<div id="aiSlots">' + sl.map(slotHTML).join('') + '</div>' +
      '<div style="font-weight:700;margin:10px 0 4px">Visión — analizar imagen</div>' +
      '<div class="hint" style="margin:0 0 6px">OpenRouter :free con visión (NANO-OMNI free, 50 req/día, sin consumir créditos). Gemini directo: serie 3.x para proyectos nuevos. Groq no tiene visión free.</div>' +
      '<div class="frow"><div><label>Proveedor visión</label><select id="ai-vprov">' +
      ['auto', 'openrouter', 'gemini'].map(function (p) {
        return '<option value="' + p + '"' + (vprov === p ? ' selected' : '') + '>' +
          (p === 'auto' ? 'Automático (el que responda)' : p === 'openrouter' ? 'OpenRouter' : 'Gemini directo') + '</option>';
      }).join('') + '</select></div>' +
      '<div><label>Espera visión</label><select id="ai-vtimeout">' +
      [15000, 20000, 30000].map(function (t) {
        return '<option value="' + t + '"' + (vtimeoutMs === t ? ' selected' : '') + '>' + (t / 1000) + 's</option>';
      }).join('') + '</select></div></div>' +
      '<div class="frow"><div><label>Modelo Gemini</label><input id="ai-vgmodel" value="' + escA(vgmodel) + '"></div>' +
      '<div><label>Modelo OpenRouter</label><input id="ai-vomodel" value="' + escA(vomodel) + '"></div></div>' +
      '<div class="hint" style="margin:0 0 4px">Probar conexión hace una llamada real de VISIÓN al proveedor y modelo seleccionados (envía una imagen tiny). No marca éxito solo por tener una clave ni por responder texto: verifica que el modelo acepte imágenes.</div>' +
      '<div style="display:flex;gap:6px;align-items:center;margin:0 0 8px"><button id="ai-vtest" class="ghost">Probar conexión</button><span id="ai-vstatus" class="hint" style="margin:0"></span></div>' +
      '<label style="display:flex;align-items:center;gap:6px;margin:10px 0 4px"><input type="checkbox" id="ai-auto"' + (isAuto() ? ' checked' : '') + '> Revisar automáticamente al crear</label>' +
      '<label style="display:flex;align-items:center;gap:6px;margin:0 0 8px"><input type="checkbox" id="ai-apply"' + (autoApply() ? ' checked' : '') + '> Permitir que la IA cambie fichas automáticamente</label>' +
      '<div style="display:flex;gap:6px"><button id="ai-save" class="primary" style="flex:1;padding:8px">Guardar</button><button id="ai-close" class="ghost">Cerrar</button></div>';

    document.body.appendChild(panel);
    bindSlotActions();
    actualizarEstadoSlots();
    panel.addEventListener('input', function () { actualizarEstadoSlots(); });
    panel.addEventListener('change', function (ev) {
      var t = ev && ev.target;
      if (t && t.getAttribute && t.getAttribute('data-f') === 'provider') {   /* el modelo va con su proveedor */
        var caja = t.closest('.aiSlot'), mo = caja && caja.querySelector('[data-f="model"]');
        if (mo) mo.value = (defSlots().filter(function (d) { return d.provider === t.value; })[0] || {}).model || mo.value;
      }
      actualizarEstadoSlots();
    });

    panel.querySelector('#ai-save').onclick = function () {
      var arr = readPanelSlots();
      // Validar prefijos de clave antes de guardar (no enviar claves evidentemente incompatibles).
      var avisos = [];
      arr.forEach(function (sl, i) {
        if (!sl.key) return;
        var marcas = MARCAS_PREFIJO[sl.provider] || [];
        var propiaOk = marcas.some(function (m) { return sl.key.indexOf(m) === 0; });
        var ajena = '';
        Object.keys(MARCAS_PREFIJO).forEach(function (p) {
          if (p === sl.provider) return;
          var ms = MARCAS_PREFIJO[p];
          for (var j = 0; j < ms.length; j++) {
            if (sl.key.indexOf(ms[j]) === 0) ajena = p;
          }
        });
        if (ajena) avisos.push('Slot ' + (i + 1) + ': la clave parece de ' + ajena + ', no de ' + sl.provider + '. Corrige el proveedor o la clave.');
        else if (!propiaOk) avisos.push('Slot ' + (i + 1) + ': prefijo de clave no reconocido para ' + sl.provider + '. Verifica la clave.');
      });
      if (avisos.length) {
        tellStatus('Aviso: ' + avisos.join(' '), 'warn');
        // No bloqueamos el guardado, pero avisamos. El usuario decide.
      }
      // Las claves API solo permanecen en memoria mientras esta página está abierta.
      var sessionSaved = writeVolatileKeys(arr);
      LS.setItem(SLOTS_KEY, JSON.stringify(arr.map(function (s) { return Object.assign({}, s, { key: '' }); })));
      if (!sessionSaved && arr.some(function (s) { return !!s.key; })) {
        tellStatus('No se pudieron conservar las claves en esta pestaña. Revisa los permisos de almacenamiento del navegador.');
        return;
      }
      LS.setItem(AUTO_KEY, panel.querySelector('#ai-auto').checked ? '1' : '0');
      LS.setItem(APPLY_KEY, panel.querySelector('#ai-apply').checked ? '1' : '0');
      LS.setItem('pod2_vision_cfg', JSON.stringify({
        provider: panel.querySelector('#ai-vprov').value,
        geminiModel: panel.querySelector('#ai-vgmodel').value.trim() || 'gemini-3.5-flash-lite',
        openrouterModel: panel.querySelector('#ai-vomodel').value.trim() || 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free',
        timeoutMs: parseInt(panel.querySelector('#ai-vtimeout').value, 10) || 20000
      }));

      var b = document.getElementById('aiCfgB');
      if (b) b.textContent = activeSlots().length + ' activos';
      panel.style.display = 'none';
    };

    panel.querySelector('#ai-vtest').onclick = function () {
      var st = panel.querySelector('#ai-vstatus');
      var btn = panel.querySelector('#ai-vtest');
      if (st) st.textContent = 'Probando...';
      if (btn) btn.disabled = true;
      function done(msg) {
        if (st) st.textContent = msg;
        if (btn) btn.disabled = false;
      }
      try {
        if (typeof window.testVisionConnection !== 'function') { done('Visión no cargada (ia-analisis.js).'); return; }
        window.testVisionConnection().then(function (r) {
          done((r.ok ? 'OK: ' : 'FALLO: ') + r.message);
        }).catch(function (e) {
          done('FALLO: ' + ((e && e.message) || e));
        });
      } catch (e) { done('FALLO: ' + e.message); }
    };

    panel.querySelector('#ai-close').onclick = function () {
      panel.style.display = 'none';
    };
  }

  /* --- Construcción de la barra flotante --- */
  function build() {
    bar = document.createElement('div');
    bar.id = 'aiBar';

    bar.innerHTML =
      '<div id="aiBarBody">' +
      '<button id="aiRevB" class="primary" style="font-size:12.5px;padding:8px 13px">Revisar con IA</button>' +
      '<button id="aiCfgB" class="ghost" style="font-size:12px;padding:8px 11px">' + activeSlots().length + ' activos</button>' +
      '<button id="aiMinB" class="ghost" style="font-size:12px;padding:8px 11px" title="Minimizar">—</button>' +
      '</div>' +
      '<button id="aiChipB" class="primary" style="font-size:13px;padding:8px 12px" title="Expandir">IA</button>';

    document.body.appendChild(bar);

    function lanzarRevision() {
      var b1 = bar.querySelector('#aiRevB');
      var b0 = document.getElementById('btnRevisarIA');
      if (b1) b1.disabled = true;
      if (b0) b0.disabled = true;
      runAudit().catch(function (e) {
        tellStatus('IA: ' + e.message);
      }).finally(function () {
        var b2 = bar.querySelector('#aiRevB');
        if (b2) b2.disabled = false;
        if (b0) b0.disabled = false;
      });
    }
    bar.querySelector('#aiRevB').onclick = lanzarRevision;
    /* El botón «Revisar con IA» de la barra superior estaba sin función conectada. */
    var _btnTop = document.getElementById('btnRevisarIA');
    if (_btnTop) _btnTop.onclick = lanzarRevision;

    bar.querySelector('#aiCfgB').onclick = openPanel;

    bar.querySelector('#aiMinB').onclick = function () {
      bar.classList.add('min');
    };

    bar.querySelector('#aiChipB').onclick = function () {
      bar.classList.remove('min');
    };

    var _dir = document.getElementById('btnDirector');
    if (_dir) _dir.addEventListener('click', ocultarResultado);
    // Auto-revisión al crear si está activada
    if (isAuto()) {
      var d = document.getElementById('btnDirector');
      if (d) {
        d.addEventListener('click', function () {
          setTimeout(function () {
            var V = (typeof window.V !== 'undefined') ? window.V : null;
            if (V && V.A && isAuto()) runAudit();
          }, 150);
        });
      }
    }
  }

  /* --- Inicialización --- */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }

  /* --- Exposición global --- */
  window.runAudit = runAudit;
  window.openAIPanel = openPanel;
  window.getAISlots = getSlotsListos;
  /* El portero contesta después de cargar la página: refresca el número y el aviso del panel. */
  if (window.addEventListener) window.addEventListener('portero-ia', function () {
    var b = document.getElementById('aiCfgB'); if (b) b.textContent = activeSlots().length + ' activos';
    if (panel) { var p = panel.querySelector('#ai-portero'); if (p) { p.textContent = window.PorteroIA.texto(); p.hidden = !p.textContent; } actualizarEstadoSlots(); }
  });

})();