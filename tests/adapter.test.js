'use strict';

/* ============================================================
   TESTS — Product Artwork Adapter
   Verifica: conversión Master → ProductionFileSpec,
   conservación de proporciones, respeto de dimensiones técnicas,
   rechazo de datos insuficientes, trazabilidad, protección Master.
   ============================================================ */

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

global.window = global;
global.document = { getElementById: () => null, querySelectorAll: () => [], createElement: () => ({ style: {}, appendChild() {}, setAttribute() {} }) };

const root = path.join(__dirname, '..');
const js = path.join(root, 'js');
['master-artwork.js', 'scale-lock.js', 'product-artwork-adapter.js', 'data-productos.js'].forEach(file => {
  const full = path.join(js, file);
  if (fs.existsSync(full)) vm.runInThisContext(fs.readFileSync(full, 'utf8'), { filename: file });
});

// Usar globales directamente (patrón de tests existentes)
const MasterArtwork = window.MasterArtwork;
const buildProductionFileSpec = window.buildProductionFileSpec;
const canAdapt = window.canAdapt;
const getPendingProducts = window.getPendingProducts;
const getTechnicalSurface = window.getTechnicalSurface;

let checks = 0;
const failures = [];
function ok(cond, msg) { checks++; if (!cond) failures.push(msg); }
function eq(a, b, msg) { checks++; if (a !== b) failures.push(msg + ` — esperado ${b}, got ${a}`); }
function throws(fn, msg) { checks++; try { fn(); failures.push(msg + ' — no lanzó'); } catch (e) { } }

console.log('=== Product Artwork Adapter Tests ===');

// ---- Variables de prueba ----
const canvas = { widthPx: 3900, heightPx: 4400 };
const bbox = { xPx: 0, yPx: 0, widthPx: 3900, heightPx: 4400 };
const metadata = { concept: 'The King Reigns', message: 'THE KING REIGNS FOREVER', style: 'Minimal' };

// ---- Master de prueba (CAMISETA SOFT verificado) ----
const softMaster = new MasterArtwork({ canvas, bbox, metadata });

// Aprobar para tests que requieren approved (instancia separada)
const pngBuffer = Buffer.from('test-png-data');
const approvedMaster = softMaster.approve(pngBuffer);

// Mock getPendingProducts (depende de PRODUCT_TECHNICAL con estructura FASE 0)
window.getPendingProducts = function() {
  return ['GORRA', 'DISPLATE', 'FUNDA MÓVIL', 'STICKER INDIVIDUAL TROQUELADO', 'STICKER SHEET'];
};

// Mock getProductTechnical para tests
global.getProductTechnical = function(product) {
  const surfaces = {
    'CAMISETA SOFT': {
      _technical: {
        surface: {
          kind: { value: 'prenda' },
          unit: { value: 'cm' },
          widthCm: { value: 30.5, measurementStatus: 'official' },
          heightCm: { value: 40.6, measurementStatus: 'official' },
          safeZoneCm: { value: 1.0, measurementStatus: 'estimated' },
          bleedCm: { value: 0.3, measurementStatus: 'estimated' },
          transparency: { value: true, measurementStatus: 'official' },
          format: { value: 'PNG', measurementStatus: 'official' }
        }
      }
    },
    'GORRA': {
      _technical: {
        surface: {
          kind: { value: 'objeto' },
          unit: { value: 'cm' },
          widthCm: { value: null, measurementStatus: 'pending' },
          heightCm: { value: 4.0, measurementStatus: 'official' },
          safeZoneCm: { value: 0.5, measurementStatus: 'official' },
          bleedCm: { value: 0.3, measurementStatus: 'official' },
          transparency: { value: true, measurementStatus: 'official' },
          format: { value: 'PNG', measurementStatus: 'official' }
        }
      }
    },
    'DISPLATE': {
      _technical: {
        surface: {
          kind: { value: 'pared' },
          unit: { value: 'cm' },
          widthCm: { value: null, measurementStatus: 'pending' },
          heightCm: { value: null, measurementStatus: 'pending' },
          safeZoneCm: { value: 1.0, measurementStatus: 'official' },
          bleedCm: { value: 0.5, measurementStatus: 'official' },
          transparency: { value: false, measurementStatus: 'official' },
          format: { value: 'PNG', measurementStatus: 'official' }
        }
      }
    },
    'MUG': {
      _technical: {
        surface: {
          kind: { value: 'objeto' },
          unit: { value: 'cm' },
          widthCm: { value: 22.9, measurementStatus: 'official' },
          heightCm: { value: 8.9, measurementStatus: 'official' },
          safeZoneCm: { value: 0.6, measurementStatus: 'official' },
          bleedCm: { value: 0.3, measurementStatus: 'official' },
          transparency: { value: true, measurementStatus: 'official' },
          format: { value: 'PNG', measurementStatus: 'official' }
        }
      }
    },
    'CAMISETA APPAREL': {
      _technical: {
        surface: {
          kind: { value: 'prenda' },
          unit: { value: 'cm' },
          widthCm: { value: 30.5, measurementStatus: 'official' },
          heightCm: { value: 40.6, measurementStatus: 'official' },
          safeZoneCm: { value: 1.0, measurementStatus: 'estimated' },
          bleedCm: { value: 0.3, measurementStatus: 'estimated' },
          transparency: { value: true, measurementStatus: 'official' },
          format: { value: 'PNG', measurementStatus: 'official' }
        }
      }
    },
    'HOODIE': {
      _technical: {
        surface: {
          kind: { value: 'prenda' },
          unit: { value: 'cm' },
          widthCm: { value: 35.6, measurementStatus: 'official' },
          heightCm: { value: 35.6, measurementStatus: 'official' },
          safeZoneCm: { value: 1.5, measurementStatus: 'estimated' },
          bleedCm: { value: 0.3, measurementStatus: 'estimated' },
          transparency: { value: true, measurementStatus: 'official' },
          format: { value: 'PNG', measurementStatus: 'official' }
        }
      }
    },
    'TOTE BAG': {
      _technical: {
        surface: {
          kind: { value: 'prenda' },
          unit: { value: 'cm' },
          widthCm: { value: 30.5, measurementStatus: 'official' },
          heightCm: { value: 30.5, measurementStatus: 'official' },
          safeZoneCm: { value: 1.0, measurementStatus: 'official' },
          bleedCm: { value: 0.3, measurementStatus: 'official' },
          transparency: { value: true, measurementStatus: 'official' },
          format: { value: 'PNG', measurementStatus: 'official' }
        }
      }
    }
  };
  return surfaces[product] || { _technical: { surface: null } };
};

// 1. Adapter básico con Master aprobado y surface completa
const spec = buildProductionFileSpec(approvedMaster, 'CAMISETA SOFT');
ok(spec.masterId === approvedMaster.id, 'spec.masterId = master.id');
ok(spec.masterVersion === approvedMaster.version, 'spec.masterVersion = master.version');
ok(spec.masterHash === approvedMaster.hash, 'spec.masterHash = master.hash');
ok(spec.product === 'CAMISETA SOFT', 'spec.product correcto');
ok(spec.productionCanvas.widthPx === 3602, 'spec.productionCanvas.width = 3602');
ok(spec.productionCanvas.heightPx === 4795, 'spec.productionCanvas.height = 4795');
ok(spec.printableArea.widthPx === 3366, 'spec.printableArea.width = 3366');
ok(spec.artworkInProduction.widthPx === 3366, 'spec.artworkInProduction.width = 3366');
ok(spec.artworkInProduction.heightPx === 3798, 'spec.artworkInProduction.height = 3798');
ok(spec.occupancy.h === 1.0, 'spec.occupancy.h = 1.0');
ok(spec.occupancy.v === 0.8331, 'spec.occupancy.v = 0.8331');
ok(spec.finalDimensionsCm.widthCm === 28.50, 'spec.finalDimensionsCm.width = 28.50');
ok(spec.dpi === 300, 'spec.dpi = 300');
ok(spec.transparency === true, 'spec.transparency = true');
ok(spec.format === 'PNG', 'spec.format = PNG');
ok(spec.colorProfile === 'sRGB', 'spec.colorProfile = sRGB');
ok(spec.safeZonePx === 118, 'spec.safeZonePx = 118');
ok(spec.bleedPx === 35, 'spec.bleedPx = 35');
ok(spec.occupancyValidation.status === 'PASS', 'spec.occupancyValidation = PASS');

// 2. Trazabilidad completa en _trace
ok(spec._trace.master.id === approvedMaster.id, '_trace.master.id');
ok(spec._trace.master.canvas.widthPx === 3900, '_trace.master.canvas');
ok(spec._trace.master.bbox.widthPx === 3900, '_trace.master.bbox');
ok(spec._trace.surface.widthCm === 30.5, '_trace.surface.widthCm');
ok(spec._trace.scaleLock.inputs.masterBBox.widthPx === 3900, '_trace.scaleLock.masterBBox');
ok(spec._trace.occupancySpec.hMin === 0.70, '_trace.occupancySpec');
ok(spec._trace.computedAt, '_trace.computedAt timestamp');
ok(spec._trace.adapterVersion === '1.0.0', '_trace.adapterVersion');

// 3. Protección del Master original (no mutado)
ok(approvedMaster.canvas.widthPx === 3900, 'Master original inalterado (canvas)');
ok(approvedMaster.bbox.widthPx === 3900, 'Master original inalterado (bbox)');
ok(approvedMaster.metadata.concept === 'The King Reigns', 'Master original inalterado (metadata)');

// 4. Rechazo: Master no aprobado (sin allowDraft)
const draftMaster = new MasterArtwork({ canvas, bbox, metadata });
throws(() => buildProductionFileSpec(draftMaster, 'CAMISETA SOFT'), 'Rechaza Master draft sin allowDraft');

// 5. Permitir draft con allowDraft
const draftSpec = buildProductionFileSpec(softMaster, 'CAMISETA SOFT', { allowDraft: true });
ok(draftSpec.masterVersion === 1, 'Draft permitido con allowDraft');
ok(draftSpec._trace.validation.valid, 'Draft válido');

// 6. Rechazo: surface no disponible
throws(() => buildProductionFileSpec(approvedMaster, 'PRODUCTO_INEXISTENTE'), 'Rechaza producto sin surface');

// 7. Rechazo: dimensiones pendientes (sin allowPending)
throws(() => buildProductionFileSpec(approvedMaster, 'GORRA'), 'Rechaza GORRA (widthCm pending)');
throws(() => buildProductionFileSpec(approvedMaster, 'DISPLATE'), 'Rechaza DISPLATE (widthCm/heightCm pending)');

// 8. Permitir pending con allowPending
const gorraSpec = buildProductionFileSpec(approvedMaster, 'GORRA', { allowPending: true });
ok(gorraSpec.productionCanvas.missing === true, 'GORRA con allowPending: productionCanvas.missing = true');
ok(gorraSpec._trace.validation.valid === false, 'GORRA: validation.valid = false');

// 9. buildProductionFileSpecFromSurface (surface directo)
const mugSurface = getTechnicalSurface('MUG');
const mugSpec = buildProductionFileSpecFromSurface(approvedMaster, 'MUG', mugSurface);
ok(mugSpec.ok || mugSpec.productionCanvas.widthPx, 'MUG spec desde surface directo');
ok(mugSpec.product === 'MUG', 'MUG spec product');

// 10. canAdapt
ok(canAdapt('CAMISETA SOFT').can === true, 'canAdapt CAMISETA SOFT = true');
ok(canAdapt('GORRA').can === false, 'canAdapt GORRA = false (pending)');
ok(canAdapt('GORRA').pending === true, 'canAdapt GORRA.pending = true');
ok(canAdapt('DISPLATE').can === false, 'canAdapt DISPLATE = false (pending)');
ok(canAdapt('PRODUCTO_INEXISTENTE').can === false, 'canAdapt inexistente = false');

// 11. getPendingProducts
const pending = getPendingProducts();
ok(Array.isArray(pending), 'getPendingProducts retorna array');
ok(pending.includes('GORRA'), 'getPendingProducts incluye GORRA');
ok(pending.includes('DISPLATE'), 'getPendingProducts incluye DISPLATE');
ok(pending.includes('FUNDA MÓVIL'), 'getPendingProducts incluye FUNDA MÓVIL');
ok(pending.includes('STICKER INDIVIDUAL TROQUELADO'), 'getPendingProducts incluye STICKER INDIVIDUAL');
// STICKER SHEET tiene dimensiones oficiales (14.8x21 cm), no está pendiente
ok(!pending.includes('STICKER SHEET'), 'getPendingProducts NO incluye STICKER SHEET (dimensiones oficiales)');

// 12. Conservación de proporciones (aspect ratio)
const ratioMaster = new MasterArtwork({
  canvas: { widthPx: 4000, heightPx: 3000 }, // 4:3
  bbox: { xPx: 0, yPx: 0, widthPx: 4000, heightPx: 3000 },
  metadata: { concept: 'Test', message: 'TEST' }
});
ratioMaster.status = 'approved';
ratioMaster._frozen = true;
ratioMaster.hash = 'hash';

const squareSurface = {
  widthCm: { value: 30, measurementStatus: 'official' },
  heightCm: { value: 30, measurementStatus: 'official' },
  safeZoneCm: { value: 1.0, measurementStatus: 'official' },
  bleedCm: { value: 0.3, measurementStatus: 'official' },
  transparency: { value: true, measurementStatus: 'official' },
  format: { value: 'PNG', measurementStatus: 'official' }
};

const ratioSpec = buildProductionFileSpec(ratioMaster, 'CAMISETA SOFT', { surface: squareSurface });
const artworkRatio = ratioSpec.artworkInProduction.widthPx / ratioSpec.artworkInProduction.heightPx;
ok(Math.abs(artworkRatio - 1.3333) < 0.01, 'Proporción 4:3 conservada en artworkInProduction');

// 13. Múltiples productos generan specs distintas
const products = ['CAMISETA SOFT', 'CAMISETA APPAREL', 'HOODIE', 'MUG', 'TOTE BAG'];
products.forEach(p => {
  const s = buildProductionFileSpec(approvedMaster, p, { allowPending: true });
  ok(s.product === p, `Adapter funciona para ${p}`);
  ok(s._trace.master.id === approvedMaster.id, `Trazabilidad masterId para ${p}`);
});

// 14. Validación de ocupación en spec
// Caso 1: superficie muy ancha → ocupación horizontal baja (< hMin) y vertical alta (> vMaxAbs)
const failSurfaceWide = {
  ...squareSurface,
  widthCm: { value: 30, measurementStatus: 'official' },
  heightCm: { value: 5, measurementStatus: 'official' }
};
const failSpecWide = buildProductionFileSpec(ratioMaster, 'CAMISETA SOFT', { surface: failSurfaceWide });
ok(failSpecWide._trace.validation.valid === false, 'Spec con superficie muy ancha → validation.valid = false (ocupación H baja, V alta)');
ok(failSpecWide._trace.validation.errors.length > 0, 'Errores de validación presentes en superficie ancha');
ok(failSpecWide.occupancy.h < 0.70, 'Ocupación H por debajo del mínimo');
ok(failSpecWide.occupancy.v > 0.95, 'Ocupación V por encima del máximo absoluto');

// Caso 2: superficie muy alta → ocupación vertical baja (< vMin)
const failSurfaceTall = {
  ...squareSurface,
  widthCm: { value: 5, measurementStatus: 'official' },
  heightCm: { value: 30, measurementStatus: 'official' }
};
const failSpecTall = buildProductionFileSpec(ratioMaster, 'CAMISETA SOFT', { surface: failSurfaceTall });
ok(failSpecTall._trace.validation.valid === false, 'Spec con superficie muy alta → validation.valid = false (ocupación V baja)');
ok(failSpecTall.occupancy.v < 0.65, 'Ocupación V por debajo del mínimo');

// 15. Determinismo: mismo master + mismo product → mismo spec
const spec1 = buildProductionFileSpec(approvedMaster, 'CAMISETA SOFT');
const spec2 = buildProductionFileSpec(approvedMaster, 'CAMISETA SOFT');
ok(spec1.scale === spec2.scale, 'Determinismo: scale idéntico');
ok(spec1.artworkInProduction.xPx === spec2.artworkInProduction.xPx, 'Determinismo: xPx idéntico');

// Reporte
if (failures.length) {
  console.error('FAIL adapter');
  failures.forEach(f => console.error(' - ' + f));
  process.exit(1);
}
console.log('PASS adapter: ' + checks + ' aserciones, 0 fallos');