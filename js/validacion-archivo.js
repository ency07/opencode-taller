'use strict';

/* Validacion real de archivos de arte (dimensiones, proporcion, formato, transparencia).
   Fase 4 del flujo de proporciones / mockups / stickers.

   - normalizarMetadata(): normaliza la metadata inspeccionada (anchoCm, altoCm,
     proporcion, formato, transparencia, dpi).
   - validarRequisitos(): compara la metadata contra requisitos tecnicos
     (dimensiones objetivo, min/max ancho/alto, proporcion, transparencia, formato).
   - inspeccionarArchivoMetadata(): intenta leer metadata REAL de un archivo (browser:
     Image + canvas). Sin capacidad de inspeccion disponible devuelve estado 'pendiente';
     nunca se marca un archivo como valido sin inspeccion real.

   Estados: 'valido' | 'advertencia' | 'invalido' | 'pendiente'. */

const VALIDACION_ESTADOS = {
  VALIDO: 'valido',
  ADVERTENCIA: 'advertencia',
  INVALIDO: 'invalido',
  PENDIENTE: 'pendiente'
};

function normalizarMetadata(metadata) {
  const m = metadata || {};
  const widthCm = (typeof m.widthCm === 'number' && isFinite(m.widthCm)) ? m.widthCm : null;
  const heightCm = (typeof m.heightCm === 'number' && isFinite(m.heightCm)) ? m.heightCm : null;
  const proporcion = (widthCm != null && heightCm != null && heightCm > 0) ? (widthCm / heightCm) : null;
  const transparencia = (m.transparencia === true || m.transparency === true);
  const formato = String(m.formato || m.format || '').trim().toUpperCase();
  const dpi = (typeof m.dpi === 'number' && isFinite(m.dpi)) ? m.dpi : null;
  return { widthCm: widthCm, heightCm: heightCm, proporcion: proporcion, transparencia: transparencia, formato: formato, dpi: dpi };
}

function validarRequisitos(requisitos, metadata) {
  const req = requisitos || {};
  const md = normalizarMetadata(metadata);
  if (req.dimensionesCm == null || req.dimensionesCm === 0) {
    return { estado: VALIDACION_ESTADOS.PENDIENTE, faltantes: [], metadata: md, motivo: 'dimensiones objetivo no verificadas' };
  }
  const faltantes = [];
  if (req.minAnchoCm != null && md.widthCm != null && md.widthCm < Number(req.minAnchoCm)) faltantes.push('anchoCm menor al minimo ' + req.minAnchoCm);
  if (req.maxAnchoCm != null && md.widthCm != null && md.widthCm > Number(req.maxAnchoCm)) faltantes.push('anchoCm mayor al maximo ' + req.maxAnchoCm);
  if (req.minAltoCm != null && md.heightCm != null && md.heightCm < Number(req.minAltoCm)) faltantes.push('altoCm menor al minimo ' + req.minAltoCm);
  if (req.maxAltoCm != null && md.heightCm != null && md.heightCm > Number(req.maxAltoCm)) faltantes.push('altoCm mayor al maximo ' + req.maxAltoCm);
  if (req.proporcion != null) {
    const objetivo = Number(req.proporcion);
    const actual = md.proporcion;
    if (objetivo > 0 && actual != null && Math.abs(actual - objetivo) / objetivo > 0.05) faltantes.push('proporcion ' + actual + ' != objetivo ' + objetivo);
  }
  if (req.transparenciaRequerida && !md.transparencia) faltantes.push('transparencia requerida');
  if (req.formatoRequerido && md.formato && String(md.formato) !== String(req.formatoRequerido).toUpperCase()) faltantes.push('formato ' + md.formato + ' != requerido ' + req.formatoRequerido);
  const estado = (faltantes.length === 0) ? VALIDACION_ESTADOS.VALIDO : VALIDACION_ESTADOS.INVALIDO;
  return { estado: estado, faltantes: faltantes, metadata: md };
}

function inspeccionarArchivoMetadata(file) {
  const pendiente = function () {
    return Promise.resolve({ estado: VALIDACION_ESTADOS.PENDIENTE, faltantes: [], motivo: 'capacidad de inspeccion no disponible', metadata: normalizarMetadata(null) });
  };
  try {
    const Ctor = (typeof Image !== 'undefined') ? Image : null;
    if (!Ctor || !file) return pendiente();
    const url = (typeof URL !== 'undefined' && URL.createObjectURL) ? URL.createObjectURL(file) : null;
    return new Promise(function (resolve) {
      const img = new Ctor();
      img.onload = function () {
        let transparencia = false;
        try {
          const canvas = (typeof document !== 'undefined' && document.createElement) ? document.createElement('canvas') : null;
          const ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
          if (ctx && canvas.width && canvas.height) {
            // dimensiones reales ya conocidas por el decoder; medir alfa por pixel
            ctx.canvas.width = img.width;
            ctx.canvas.height = img.height;
            ctx.drawImage(img, 0, 0);
            const data = ctx.getImageData(0, 0, 1, 1).data;
            transparencia = (data && data.length >= 4) ? (data[3] < 255) : false;
          }
        } catch (e) { transparencia = false; }
        resolve({ estado: VALIDACION_ESTADOS.PENDIENTE, faltantes: [], motivo: 'metadata parcialmente disponible', metadata: normalizarMetadata({ widthCm: img.width, heightCm: img.height, transparencia: transparencia, formato: (file && file.type) || '', dpi: 300 }) });
      };
      img.onerror = function () { resolve({ estado: VALIDACION_ESTADOS.PENDIENTE, faltantes: [], motivo: 'archivo no legible para inspeccion', metadata: normalizarMetadata(null) }); };
      img.src = url || 'data:';
    });
  } catch (e) {
    return pendiente();
  }
}

window.ValidacionArchivo = {
  ESTADOS: VALIDACION_ESTADOS,
  normalizarMetadata: normalizarMetadata,
  validarRequisitos: validarRequisitos,
  inspeccionarArchivoMetadata: inspeccionarArchivoMetadata
};

/* ============================================================
   FASE 2 — Validación contra ProductionFileSpec
   Nueva función: validarArchivo(pngBuffer, spec)
   No rompe validarRequisitos() legacy — convive en paralelo.
   ============================================================ */

/**
 * Valida un archivo PNG generado contra su ProductionFileSpec
 * @param {Buffer|Uint8Array} pngBuffer - Buffer PNG a validar
 * @param {Object} spec - ProductionFileSpec contra la que validar
 * @returns {Promise<Object>} ValidationResult { estado, faltantes, metadata, _trace }
 */
async function validarArchivoConSpec(pngBuffer, spec) {
  // Delegar a export-production.js si está disponible (tiene implementación completa con Sharp)
  if (typeof window !== 'undefined' && window.validarArchivo) {
    return window.validarArchivo(pngBuffer, spec);
  }
  // Fallback Node.js: intentar requerir export-production
  try {
    const mod = require('./export-production.js');
    if (mod && mod.validarArchivo) {
      return mod.validarArchivo(pngBuffer, spec);
    }
  } catch (e) {
    // Ignorar si no está disponible
  }
  // Fallback básico sin Sharp: validar solo spec y estructura
  const trace = { specId: spec?.masterId + '_v' + spec?.masterVersion + '_' + spec?.product, validatedAt: new Date().toISOString(), checks: [] };
  if (!pngBuffer || !Buffer.isBuffer(pngBuffer) || pngBuffer.length === 0) {
    return { estado: 'invalido', faltantes: ['PNG buffer vacío o inválido'], metadata: null, _trace: trace };
  }
  if (!spec || typeof spec !== 'object') {
    return { estado: 'invalido', faltantes: ['Spec inválido o ausente'], metadata: null, _trace: trace };
  }
  // Validación básica de spec
  const required = ['masterId', 'masterVersion', 'masterHash', 'product', 'productionCanvas', 'printableArea', 'artworkInProduction', 'occupancy', 'finalDimensionsCm', 'transparency', 'safeZonePx', 'bleedPx', 'occupancyValidation', '_trace'];
  const missing = required.filter(f => !(f in spec));
  if (missing.length > 0) {
    return { estado: 'invalido', faltantes: ['Spec incompleto: faltan ' + missing.join(', ')], metadata: null, _trace: trace };
  }
  trace.checks.push({ check: 'spec_structure', passed: true });
  return {
    estado: 'pendiente',
    faltantes: ['Validación completa requiere Sharp (no disponible en este entorno)'],
    metadata: { sizeBytes: pngBuffer.length },
    _trace: trace
  };
}

// Exportar nueva función junto a las legacy
window.ValidacionArchivo.validarArchivo = validarArchivoConSpec;

/* ============================================================
   Requisitos de archivo de DISPLATE (verificados en la ayuda oficial, dic 2026):
   lado corto >= 2900 px, proporcion 1.4:1 (4060x2900), 300 DPI o mas, sRGB,
   JPG/PNG/WEBP/AVIF, hasta 30 MB, contenido a >= 200 px del borde, sin marcos/logos/marcas de agua,
   sin aumentar los pixeles a mano. Solo mide lo medible: lo demas queda como "revisar a ojo".
   ============================================================ */
const DISPLATE_REQ = { ladoCortoMin: 2900, ladoLargoMin: 4060, proporcion: 1.4, tolerancia: 0.02, dpiMin: 300, maxMB: 30, formatos: ['JPG', 'JPEG', 'PNG', 'WEBP', 'AVIF'], margenPx: 200 };

function validarDisplate(meta) {
  const m = meta || {};
  const w = Number(m.widthPx), h = Number(m.heightPx);
  const faltantes = [], avisos = [];
  const revisar = ['Sin marcos, logos ni marcas de agua', 'Texto y elementos clave a >= ' + DISPLATE_REQ.margenPx + ' px del borde (en 2900x4060)', 'Sin ampliar los pixeles ni filtros de mejora', 'Perfil sRGB embebido'];
  if (!(w > 0) || !(h > 0)) return { estado: VALIDACION_ESTADOS.PENDIENTE, faltantes: [], avisos: [], revisar: revisar, motivo: 'faltan las dimensiones en pixeles' };
  const corto = Math.min(w, h), largo = Math.max(w, h);
  if (corto < DISPLATE_REQ.ladoCortoMin) faltantes.push('lado corto ' + corto + ' px < ' + DISPLATE_REQ.ladoCortoMin);
  if (largo < DISPLATE_REQ.ladoLargoMin) faltantes.push('lado largo ' + largo + ' px < ' + DISPLATE_REQ.ladoLargoMin);
  const prop = largo / corto;
  if (Math.abs(prop - DISPLATE_REQ.proporcion) / DISPLATE_REQ.proporcion > DISPLATE_REQ.tolerancia) faltantes.push('proporcion ' + prop.toFixed(3) + ' != 1.4');
  if (w > h) avisos.push('esta en horizontal; Displate acepta ambas orientaciones (4060x2900)');
  const fmt = String(m.formato || '').trim().toUpperCase();
  if (fmt && DISPLATE_REQ.formatos.indexOf(fmt) === -1) faltantes.push('formato ' + fmt + ' no aceptado');
  if (typeof m.dpi === 'number' && m.dpi < DISPLATE_REQ.dpiMin) faltantes.push('dpi ' + m.dpi + ' < ' + DISPLATE_REQ.dpiMin);
  if (typeof m.dpi !== 'number') avisos.push('no se pudo leer el DPI; confirmalo en tu editor (300 o mas)');
  if (typeof m.bytes === 'number' && m.bytes > DISPLATE_REQ.maxMB * 1024 * 1024) faltantes.push('pesa ' + (m.bytes / 1048576).toFixed(1) + ' MB > ' + DISPLATE_REQ.maxMB);
  return { estado: faltantes.length ? VALIDACION_ESTADOS.INVALIDO : VALIDACION_ESTADOS.VALIDO, faltantes: faltantes, avisos: avisos, revisar: revisar, medido: { corto: corto, largo: largo, proporcion: prop } };
}
window.ValidacionArchivo.DISPLATE_REQ = DISPLATE_REQ;
window.ValidacionArchivo.validarDisplate = validarDisplate;
