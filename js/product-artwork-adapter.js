'use strict';

/* ============================================================
   PRODUCT ARTWORK ADAPTER — Master → ProductionFileSpec
   Adaptación determinista del Master a especificación de producción.
   No modifica el Master. Rechaza datos insuficientes.
   ============================================================ */

function getTechnicalSurface(product) {
  if (typeof getProductTechnical === 'function') {
    const tech = getProductTechnical(product);
    if (tech && tech._technical && tech._technical.surface) return tech._technical.surface;
  }
  return null;
}

function extractSurfaceFields(surface) {
  if (!surface) return null;
  const fields = {};
  for (const [key, value] of Object.entries(surface)) {
    if (value && typeof value === 'object' && 'value' in value) {
      fields[key] = value.value;
    } else {
      fields[key] = value;
    }
  }
  return fields;
}

function hasPendingDimensions(surface) {
  const width = surface?.widthCm?.value;
  const height = surface?.heightCm?.value;
  return width === null || height === null || width === undefined || height === undefined;
}

function buildProductionFileSpec(master, product, options = {}) {
  // Validaciones de entrada
  if (!master) throw new Error('Adapter: MasterArtwork requerido');
  if (!product || typeof product !== 'string') throw new Error('Adapter: product string requerido');
  if (!master.isApproved()) {
    // Permitir drafts solo si se indica explícitamente
    if (!options.allowDraft) throw new Error('Adapter: Master debe estar aprobado');
  }

  // Obtener superficie técnica del producto
  const surface = options.surface || getTechnicalSurface(product);
  if (!surface) throw new Error(`Adapter: superficie técnica no disponible para ${product}`);

  // Verificar dimensiones pendientes
  const pendingDims = hasPendingDimensions(surface);
  if (pendingDims && !options.allowPending) {
    throw new Error(`Adapter: ${product} tiene dimensiones pendientes (widthCm/heightCm = null). Use allowPending: true para continuar.`);
  }

  // Calcular Scale Lock
  const lock = window.scaleLock(master, product, surface);

  // Construir ProductionFileSpec
  const spec = {
    // Identidad y trazabilidad
    masterId: master.id,
    masterVersion: master.version,
    masterHash: master.hash,
    product,

    // Lienzo de producción (px @ 300 DPI)
    productionCanvas: lock.productionCanvas,

    // Área imprimible neta (sin safe zone)
    printableArea: lock.printableArea,

    // Posición y tamaño del arte dentro del lienzo de producción
    artworkInProduction: lock.artworkInProduction,

    // Escalado aplicado al master
    scale: lock.scale,

    // Ocupación (resultado medible)
    occupancy: lock.occupancy,

    // Dimensiones físicas finales del arte
    finalDimensionsCm: lock.finalDimensionsCm,

    // Parámetros técnicos
    dpi: lock.productionCanvas?.widthPx ? (master.dpi || 300) : null,
    transparency: surface.transparency?.value ?? true,
    format: surface.format?.value ?? 'PNG',
    colorProfile: master.colorProfile || 'sRGB',

    // Márgenes técnicos
    safeZonePx: lock.safeZonePx,
    bleedPx: lock.bleedPx,

    // Validación de ocupación
    occupancyValidation: lock.validation?.occupancyValidation || { status: 'PENDING', reasons: ['sin surface'] },

    // Trazabilidad completa
    _trace: {
      master: {
        id: master.id,
        version: master.version,
        canvas: master.canvas,
        bbox: master.bbox,
        dpi: master.dpi
      },
      surface: extractSurfaceFields(surface),
      scaleLock: lock._trace,
      occupancySpec: window.OCCUPANCY_SPECS[product] || null,
      computedAt: new Date().toISOString(),
      adapterVersion: '1.0.0'
    }
  };

  // Validación final
  const validation = window.validateProductionFileSpec(spec, surface, product);
  spec._trace.validation = validation;

  return spec;
}

// Helper para crear spec desde datos técnicos ya resueltos
function buildProductionFileSpecFromSurface(master, product, surface) {
  return buildProductionFileSpec(master, product, { surface });
}

// Verificar si un producto puede adaptarse (tiene datos suficientes)
function canAdapt(product) {
  const surface = getTechnicalSurface(product);
  if (!surface) return { can: false, reason: 'surface_no_disponible' };
  if (hasPendingDimensions(surface)) return { can: false, reason: 'dimensiones_pendientes', pending: true };
  return { can: true };
}

// Obtener lista de productos con dimensiones pendientes
function getPendingProducts() {
  if (typeof PRODUCT_TECHNICAL === 'undefined') return [];
  return Object.keys(PRODUCT_TECHNICAL).filter(p => {
    const surface = PRODUCT_TECHNICAL[p]?._technical?.surface;
    return surface && hasPendingDimensions(surface);
  });
}

// Compatibilidad global
window.buildProductionFileSpec = buildProductionFileSpec;
window.buildProductionFileSpecFromSurface = buildProductionFileSpecFromSurface;
window.canAdapt = canAdapt;
window.getPendingProducts = getPendingProducts;
window.getTechnicalSurface = getTechnicalSurface;