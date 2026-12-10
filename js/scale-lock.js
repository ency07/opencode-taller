'use strict';

/* ============================================================
   SCALE LOCK — Matemáticas puras y deterministas
   Conversiones, escala uniforme, bbox, ocupación, márgenes.
   Basado en ESPECIFICACION_TECNICA_DEFINITIVA.md §2.2, §3.3
   Sin IA, sin servicios externos, solo matemáticas.
   ============================================================ */

const CM_PER_INCH = 2.54;
const DEFAULT_DPI = 300;

const OCCUPANCY_SPECS = {
  'CAMISETA SOFT': { hMin: 0.70, hMax: 1.00, hMaxAbs: 1.00, vMin: 0.65, vMax: 0.90, vMaxAbs: 0.95 },
  'CAMISETA APPAREL': { hMin: 0.60, hMax: 0.80, hMaxAbs: 0.90, vMin: 0.60, vMax: 0.80, vMaxAbs: 0.90 },
  'HOODIE': { hMin: 0.65, hMax: 0.85, hMaxAbs: 0.90, vMin: 0.65, vMax: 0.85, vMaxAbs: 0.90 },
  'GORRA': { hMin: 0.75, hMax: 0.95, hMaxAbs: 0.95, vMin: 0.75, vMax: 0.95, vMaxAbs: 0.95 },
  'MUG': { hMin: 0.90, hMax: 1.00, hMaxAbs: 1.00, vMin: 0.90, vMax: 1.00, vMaxAbs: 1.00 },
  'DISPLATE': { hMin: 0.80, hMax: 0.95, hMaxAbs: 0.95, vMin: 0.80, vMax: 0.95, vMaxAbs: 0.95 },
  'STICKER INDIVIDUAL TROQUELADO': { hMin: 0.85, hMax: 0.95, hMaxAbs: 0.95, vMin: 0.85, vMax: 0.95, vMaxAbs: 0.95 },
  'STICKER SHEET': { hMin: 0.85, hMax: 0.95, hMaxAbs: 0.95, vMin: 0.85, vMax: 0.95, vMaxAbs: 0.95 },
  'ILUSTRACION PREMIUM APPAREL': { hMin: 0.70, hMax: 0.90, hMaxAbs: 0.95, vMin: 0.65, vMax: 0.85, vMaxAbs: 0.90 },
  'MOCHILA': { hMin: 0.65, hMax: 0.85, hMaxAbs: 0.90, vMin: 0.65, vMax: 0.85, vMaxAbs: 0.90 },
  'TOTE BAG': { hMin: 0.65, hMax: 0.85, hMaxAbs: 0.90, vMin: 0.65, vMax: 0.85, vMaxAbs: 0.90 },
  'FUNDA MÓVIL': { hMin: 0.75, hMax: 0.95, hMaxAbs: 0.95, vMin: 0.75, vMax: 0.95, vMaxAbs: 0.95 }
};

function round2(n) { return Math.round(n * 100) / 100; }
function round4(n) { return Math.round(n * 10000) / 10000; }

function pxToCm(px, dpi = DEFAULT_DPI) {
  return round2(px * CM_PER_INCH / dpi);
}

function cmToPx(cm, dpi = DEFAULT_DPI) {
  return Math.round(cm * dpi / CM_PER_INCH);
}

function getDpi(master) {
  return master?.dpi || DEFAULT_DPI;
}

function computeScale(masterBBox, printableWidthPx, printableHeightPx) {
  if (masterBBox.widthPx <= 0 || masterBBox.heightPx <= 0) return 0;
  const scaleW = printableWidthPx / masterBBox.widthPx;
  const scaleH = printableHeightPx / masterBBox.heightPx;
  return Math.min(scaleW, scaleH);
}

function computeArtworkInProduction(masterBBox, scale, printableWidthPx, printableHeightPx, safeZonePx) {
  const scaledWidth = Math.round(masterBBox.widthPx * scale);
  const scaledHeight = Math.round(masterBBox.heightPx * scale);
  const xPx = safeZonePx + Math.round((printableWidthPx - scaledWidth) / 2);
  const yPx = safeZonePx + Math.round((printableHeightPx - scaledHeight) / 2);
  return { xPx, yPx, widthPx: scaledWidth, heightPx: scaledHeight };
}

function computeOccupancy(artworkInProduction, printableWidthPx, printableHeightPx) {
  if (printableWidthPx <= 0 || printableHeightPx <= 0) return { h: 0, v: 0 };
  return {
    h: round4(artworkInProduction.widthPx / printableWidthPx),
    v: round4(artworkInProduction.heightPx / printableHeightPx)
  };
}

function validateOccupancy(product, occH, occV) {
  const spec = OCCUPANCY_SPECS[product];
  if (!spec) return { status: 'UNKNOWN', reasons: ['Producto no configurado'] };
  const reasons = [];
  let status = 'PASS';
  if (occH < spec.hMin) { status = 'FAIL'; reasons.push(`Ocupación H ${(occH*100).toFixed(1)}% < mínimo ${(spec.hMin*100).toFixed(0)}%`); }
  else if (occH > spec.hMaxAbs) { status = 'FAIL'; reasons.push(`Ocupación H ${(occH*100).toFixed(1)}% > máximo absoluto ${(spec.hMaxAbs*100).toFixed(0)}%`); }
  else if (occH > spec.hMax) { status = 'NEEDS_REVIEW'; reasons.push(`Ocupación H ${(occH*100).toFixed(1)}% > objetivo ${(spec.hMax*100).toFixed(0)}%`); }
  if (occV < spec.vMin) { status = 'FAIL'; reasons.push(`Ocupación V ${(occV*100).toFixed(1)}% < mínimo ${(spec.vMin*100).toFixed(0)}%`); }
  else if (occV > spec.vMaxAbs) { status = 'FAIL'; reasons.push(`Ocupación V ${(occV*100).toFixed(1)}% > máximo absoluto ${(spec.vMaxAbs*100).toFixed(0)}%`); }
  else if (occV > spec.vMax) { status = 'NEEDS_REVIEW'; reasons.push(`Ocupación V ${(occV*100).toFixed(1)}% > objetivo ${(spec.vMax*100).toFixed(0)}%`); }
  return { status, reasons };
}

function computeBleedPx(surface, dpi = DEFAULT_DPI) {
  const bleedCm = surface?.bleedCm?.value ?? 0.3;
  return cmToPx(bleedCm, dpi);
}

function computeSafeZonePx(surface, dpi = DEFAULT_DPI) {
  const safeZoneCm = surface?.safeZoneCm?.value ?? 1.0;
  return cmToPx(safeZoneCm, dpi);
}

function getProductionCanvas(surface, dpi = DEFAULT_DPI) {
  const widthCm = surface?.widthCm?.value;
  const heightCm = surface?.heightCm?.value;
  if (widthCm === null || heightCm === null || widthCm === undefined || heightCm === undefined) {
    return { widthPx: null, heightPx: null, missing: true };
  }
  return {
    widthPx: cmToPx(widthCm, dpi),
    heightPx: cmToPx(heightCm, dpi)
  };
}

function getPrintableArea(surface, dpi = DEFAULT_DPI) {
  const canvas = getProductionCanvas(surface, dpi);
  if (canvas.missing) return { widthPx: null, heightPx: null, missing: true };
  const safeZonePx = computeSafeZonePx(surface, dpi);
  return {
    widthPx: Math.max(0, canvas.widthPx - 2 * safeZonePx),
    heightPx: Math.max(0, canvas.heightPx - 2 * safeZonePx),
    safeZonePx
  };
}

function computeScaleLock(master, surface, dpi = DEFAULT_DPI) {
  const effectiveDpi = dpi || getDpi(master);
  const masterBBox = master.bbox;
  const canvas = getProductionCanvas(surface, effectiveDpi);
  const printable = getPrintableArea(surface, effectiveDpi);
  const safeZonePx = computeSafeZonePx(surface, effectiveDpi);
  const bleedPx = computeBleedPx(surface, effectiveDpi);

  if (canvas.missing || printable.missing) {
    return {
      ok: false,
      reason: 'surface_dimensions_pending',
      scale: null,
      productionCanvas: canvas,
      printableArea: printable,
      artworkInProduction: null,
      occupancy: { h: 0, v: 0 },
      finalDimensionsCm: { widthCm: null, heightCm: null },
      safeZonePx,
      bleedPx,
      _trace: { formulas: 'ESPECIFICACION_TECNICA_DEFINITIVA.md §2.2', inputs: { masterBBox, surface }, missing: ['widthCm', 'heightCm'] }
    };
  }

  const scale = computeScale(masterBBox, printable.widthPx, printable.heightPx);
  const artworkInProduction = computeArtworkInProduction(masterBBox, scale, printable.widthPx, printable.heightPx, safeZonePx);
  const occupancy = computeOccupancy(artworkInProduction, printable.widthPx, printable.heightPx);
  const finalDimensionsCm = {
    widthCm: pxToCm(artworkInProduction.widthPx, effectiveDpi),
    heightCm: pxToCm(artworkInProduction.heightPx, effectiveDpi)
  };

  return {
    ok: true,
    scale: round4(scale),
    productionCanvas: canvas,
    printableArea: { ...printable, safeZonePx: undefined },
    artworkInProduction,
    occupancy,
    finalDimensionsCm,
    safeZonePx,
    bleedPx,
    _trace: { formulas: 'ESPECIFICACION_TECNICA_DEFINITIVA.md §2.2', inputs: { masterBBox, surface, dpi: effectiveDpi } }
  };
}

function validateProductionFileSpec(spec, surface, product) {
  const errors = [];
  if (!spec) return { valid: false, errors: ['spec nulo'] };
  if (spec.artworkInProduction) {
    const occ = spec.occupancy || { h: 0, v: 0 };
    const occValidation = validateOccupancy(product, occ.h, occ.v);
    if (occValidation.status === 'FAIL') errors.push(...occValidation.reasons);
  }
  if (spec.productionCanvas?.missing) errors.push('Dimensiones de producción pendientes (surface pending)');
  if (spec.artworkInProduction?.widthPx <= 0 || spec.artworkInProduction?.heightPx <= 0) {
    errors.push('BBox de arte en producción inválido');
  }
  return { valid: errors.length === 0, errors, occupancyValidation: validateOccupancy(product, spec.occupancy?.h ?? 0, spec.occupancy?.v ?? 0) };
}

// Función principal exportada
function scaleLock(master, product, surface) {
  const effectiveSurface = surface || (typeof getProductTechnical === 'function' ? getProductTechnical(product)._technical.surface : null);
  if (!effectiveSurface) throw new Error('scaleLock: surface técnico requerido');
  const dpi = getDpi(master);
  const lock = computeScaleLock(master, effectiveSurface, dpi);
  const validation = lock.ok ? validateProductionFileSpec(lock, effectiveSurface, product) : { valid: false, errors: [lock.reason] };
  return { ...lock, validation, product };
}

// Compatibilidad global
window.pxToCm = pxToCm;
window.cmToPx = cmToPx;
window.computeScale = computeScale;
window.computeScaleLock = computeScaleLock;
window.validateOccupancy = validateOccupancy;
window.computeBleedPx = computeBleedPx;
window.computeSafeZonePx = computeSafeZonePx;
window.getProductionCanvas = getProductionCanvas;
window.getPrintableArea = getPrintableArea;
window.scaleLock = scaleLock;
window.OCCUPANCY_SPECS = OCCUPANCY_SPECS;
window.validateProductionFileSpec = validateProductionFileSpec;