'use strict';

/* ============================================================
   TESTS — Scale Lock (matemáticas puras)
   Verifica: px↔cm, DPI, escala uniforme, bbox, ocupación,
   límites área imprimible, zona segura, casos extremos.
   Basado en ESPECIFICACION_TECNICA_DEFINITIVA.md §2.2, §3.3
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
const pxToCm = window.pxToCm;
const cmToPx = window.cmToPx;
const computeScale = window.computeScale;
const computeScaleLock = window.computeScaleLock;
const validateOccupancy = window.validateOccupancy;
const computeBleedPx = window.computeBleedPx;
const computeSafeZonePx = window.computeSafeZonePx;
const getProductionCanvas = window.getProductionCanvas;
const getPrintableArea = window.getPrintableArea;
const OCCUPANCY_SPECS = window.OCCUPANCY_SPECS;

let checks = 0;
const failures = [];
function ok(cond, msg) { checks++; if (!cond) failures.push(msg); }
function eq(a, b, msg) { checks++; if (a !== b) failures.push(msg + ` — esperado ${b}, got ${a}`); }
function eqApprox(a, b, eps, msg) { checks++; if (Math.abs(a - b) > eps) failures.push(msg + ` — esperado ~${b}, got ${a}`); }

console.log('=== Scale Lock Tests ===');

// ---- Conversiones px ↔ cm @ 300 DPI ----
eq(pxToCm(300), 2.54, '300 px = 2.54 cm (1 pulgada)');
eq(pxToCm(600), 5.08, '600 px = 5.08 cm (2 pulgadas)');
eq(pxToCm(3600), 30.48, '3600 px = 30.48 cm');
eq(cmToPx(2.54), 300, '2.54 cm = 300 px');
eq(cmToPx(30.48), 3600, '30.48 cm = 3600 px');
eq(cmToPx(1.0), 118, '1 cm ≈ 118 px (redondeado)');

// ---- DPI variable ----
eq(pxToCm(300, 150), 5.08, '300 px @ 150 DPI = 5.08 cm');
eq(cmToPx(2.54, 150), 150, '2.54 cm @ 150 DPI = 150 px');

// ---- Redondeos cmToPx ----
eq(cmToPx(1.0), 118, '1 cm → 118 px');
eq(cmToPx(0.5), 59, '0.5 cm → 59 px');
eq(cmToPx(0.3), 35, '0.3 cm → 35 px');
eq(cmToPx(0.6), 71, '0.6 cm → 71 px');

// ---- Escala uniforme (min de ancho/alto) ----
const masterBBox1 = { widthPx: 3600, heightPx: 4000 };
eqApprox(computeScale(masterBBox1, 3000, 4000), 0.8333333333333333, 1e-10, 'scale = min(3000/3600, 4000/4000) = 0.8333');
eq(computeScale(masterBBox1, 3600, 3000), 0.75, 'scale = min(3600/3600, 3000/4000) = 0.75');
eq(computeScale({ widthPx: 0, heightPx: 100 }, 100, 100), 0, 'scale 0 si widthPx = 0');

// ---- CASO VERIFICADO: CAMISETA SOFT (ESPECIFICACION §2.3) ----
// Master: 3900×4400, BBox: 3900×4400 (full canvas)
// Surface: widthCm=30.5, heightCm=40.6, safeZoneCm=1.0, bleedCm=0.3
const softMaster = new MasterArtwork({
  canvas: { widthPx: 3900, heightPx: 4400 },
  bbox: { xPx: 0, yPx: 0, widthPx: 3900, heightPx: 4400 },
  metadata: { concept: 'Test', message: 'TEST' }
});

const softSurface = {
  widthCm: { value: 30.5, measurementStatus: 'official' },
  heightCm: { value: 40.6, measurementStatus: 'official' },
  safeZoneCm: { value: 1.0, measurementStatus: 'estimated' },
  bleedCm: { value: 0.3, measurementStatus: 'estimated' },
  transparency: { value: true, measurementStatus: 'official' },
  format: { value: 'PNG', measurementStatus: 'official' }
};

const softLock = computeScaleLock(softMaster, softSurface, 300);
ok(softLock.ok, 'CAMISETA SOFT: lock.ok = true');
eqApprox(softLock.scale, 0.863077, 0.0001, 'CAMISETA SOFT: scale ≈ 0.863077');
eq(softLock.productionCanvas.widthPx, 3602, 'CAMISETA SOFT: productionCanvas.width = 3602');
eq(softLock.productionCanvas.heightPx, 4795, 'CAMISETA SOFT: productionCanvas.height = 4795');
eq(softLock.printableArea.widthPx, 3366, 'CAMISETA SOFT: printableArea.width = 3366');
eq(softLock.printableArea.heightPx, 4559, 'CAMISETA SOFT: printableArea.height = 4559');
eq(softLock.artworkInProduction.widthPx, 3366, 'CAMISETA SOFT: artworkInProduction.width = 3366');
eq(softLock.artworkInProduction.heightPx, 3798, 'CAMISETA SOFT: artworkInProduction.height = 3798');
eq(softLock.occupancy.h, 1.0, 'CAMISETA SOFT: ocupación H = 1.0 (100%)');
eqApprox(softLock.occupancy.v, 0.8331, 0.0001, 'CAMISETA SOFT: ocupación V ≈ 0.8331 (83.31%)');
eqApprox(softLock.finalDimensionsCm.widthCm, 28.50, 0.01, 'CAMISETA SOFT: final width ≈ 28.50 cm');
eqApprox(softLock.finalDimensionsCm.heightCm, 32.16, 0.01, 'CAMISETA SOFT: final height ≈ 32.16 cm');

// ---- Validación ocupación CAMISETA SOFT (Tabla 3.3) ----
const occSoft = validateOccupancy('CAMISETA SOFT', 1.0, 0.8331);
eq(occSoft.status, 'PASS', 'CAMISETA SOFT 100%/83.31% → PASS');
const occSoftFail = validateOccupancy('CAMISETA SOFT', 0.5, 0.8);
ok(occSoftFail.status === 'FAIL', 'CAMISETA SOFT 50%/80% → FAIL (H < 70%)');
const occSoftReview = validateOccupancy('CAMISETA SOFT', 0.95, 0.92);
ok(occSoftReview.status === 'NEEDS_REVIEW', 'CAMISETA SOFT 95%/92% → NEEDS_REVIEW (V > 90%)');

// ---- GORRA (panel pequeño curvo) ----
const capMaster = new MasterArtwork({
  canvas: { widthPx: 1200, heightPx: 800 },
  bbox: { xPx: 100, yPx: 100, widthPx: 800, heightPx: 500 },
  metadata: { concept: 'Test', message: 'TEST' }
});

const capSurface = {
  widthCm: { value: 8.9, measurementStatus: 'official' },
  heightCm: { value: 4.0, measurementStatus: 'official' },
  safeZoneCm: { value: 0.5, measurementStatus: 'official' },
  bleedCm: { value: 0.3, measurementStatus: 'official' },
  transparency: { value: true, measurementStatus: 'official' },
  format: { value: 'PNG', measurementStatus: 'official' }
};

const capLock = computeScaleLock(capMaster, capSurface, 300);
ok(capLock.ok, 'GORRA: lock.ok = true');
ok(capLock.scale > 0 && capLock.scale < 1, 'GORRA: escala entre 0 y 1');
ok(capLock.occupancy.h <= 1 && capLock.occupancy.v <= 1, 'GORRA: ocupación ≤ 1');

// ---- MUG (wrap, área imprimible curva) ----
const mugMaster = new MasterArtwork({
  canvas: { widthPx: 2700, heightPx: 1050 },
  bbox: { xPx: 0, yPx: 0, widthPx: 2700, heightPx: 1050 },
  metadata: { concept: 'Test', message: 'TEST' }
});

const mugSurface = {
  widthCm: { value: 22.9, measurementStatus: 'official' },
  heightCm: { value: 8.9, measurementStatus: 'official' },
  safeZoneCm: { value: 0.6, measurementStatus: 'official' },
  bleedCm: { value: 0.3, measurementStatus: 'official' },
  transparency: { value: true, measurementStatus: 'official' },
  format: { value: 'PNG', measurementStatus: 'official' }
};

const mugLock = computeScaleLock(mugMaster, mugSurface, 300);
ok(mugLock.ok, 'MUG: lock.ok = true');
eqApprox(mugLock.occupancy.h, 0.9125, 0.01, 'MUG: ocupación H ≈ 0.9125');

// ---- DISPLATE (ratio 1.4, sin bleed en surface) ----
const dispMaster = new MasterArtwork({
  canvas: { widthPx: 5400, heightPx: 3857 }, // ratio 1.4
  bbox: { xPx: 0, yPx: 0, widthPx: 5400, heightPx: 3857 },
  metadata: { concept: 'Test', message: 'TEST' }
});

const dispSurface = {
  widthCm: { value: null, measurementStatus: 'pending' },
  heightCm: { value: null, measurementStatus: 'pending' },
  safeZoneCm: { value: 1.0, measurementStatus: 'official' },
  bleedCm: { value: 0.5, measurementStatus: 'official' },
  transparency: { value: false, measurementStatus: 'official' },
  format: { value: 'PNG', measurementStatus: 'official' }
};

const dispLock = computeScaleLock(dispMaster, dispSurface, 300);
ok(!dispLock.ok, 'DISPLATE: lock.ok = false (dimensiones pending)');
eq(dispLock.reason, 'surface_dimensions_pending', 'DISPLATE: reason = surface_dimensions_pending');
ok(dispLock.productionCanvas.missing, 'DISPLATE: productionCanvas.missing = true');

// ---- STICKER INDIVIDUAL (pending dimensions) ----
const stickerSurface = {
  widthCm: { value: null, measurementStatus: 'pending' },
  heightCm: { value: null, measurementStatus: 'pending' },
  safeZoneCm: { value: 0.3, measurementStatus: 'official' },
  bleedCm: { value: 0.3, measurementStatus: 'official' }
};
const stickerLock = computeScaleLock(softMaster, stickerSurface, 300);
ok(!stickerLock.ok, 'STICKER: lock.ok = false (pending)');

// ---- Casos extremos ----
// BBox muy pequeño
const tinyLock = computeScaleLock(
  new MasterArtwork({ canvas: { widthPx: 100, heightPx: 100 }, bbox: { xPx: 0, yPx: 0, widthPx: 10, heightPx: 10 }, metadata: { concept: 'T', message: 'T' } }),
  softSurface, 300
);
ok(tinyLock.scale > 10, 'BBox pequeño → escala grande');

// BBox = canvas completo (edge case)
const fullLock = computeScaleLock(
  new MasterArtwork({ canvas: { widthPx: 1000, heightPx: 1000 }, bbox: { xPx: 0, yPx: 0, widthPx: 1000, heightPx: 1000 }, metadata: { concept: 'T', message: 'T' } }),
  { ...softSurface, widthCm: { value: 10, measurementStatus: 'official' }, heightCm: { value: 10, measurementStatus: 'official' } },
  300
);
ok(fullLock.ok, 'BBox full canvas ok');

// ---- Safe zone y bleed ----
eq(computeSafeZonePx({ safeZoneCm: { value: 1.0 } }, 300), 118, 'safeZone 1cm = 118px');
eq(computeSafeZonePx({ safeZoneCm: { value: 0.5 } }, 300), 59, 'safeZone 0.5cm = 59px');
eq(computeBleedPx({ bleedCm: { value: 0.3 } }, 300), 35, 'bleed 0.3cm = 35px');
eq(computeBleedPx({ bleedCm: { value: 0.5 } }, 300), 59, 'bleed 0.5cm = 59px');

// ---- getProductionCanvas / getPrintableArea ----
const canvasInfo = getProductionCanvas(softSurface, 300);
eq(canvasInfo.widthPx, 3602, 'getProductionCanvas width');
eq(canvasInfo.heightPx, 4795, 'getProductionCanvas height');

const printableInfo = getPrintableArea(softSurface, 300);
eq(printableInfo.widthPx, 3366, 'getPrintableArea width');
eq(printableInfo.heightPx, 4559, 'getPrintableArea height');
eq(printableInfo.safeZonePx, 118, 'getPrintableArea safeZonePx');

// ---- OCCUPANCY_SPECS completo ----
Object.keys(OCCUPANCY_SPECS).forEach(p => {
  const s = OCCUPANCY_SPECS[p];
  ok(s.hMin < s.hMax && s.hMax <= s.hMaxAbs, `${p}: hMin < hMax ≤ hMaxAbs`);
  ok(s.vMin < s.vMax && s.vMax <= s.vMaxAbs, `${p}: vMin < vMax ≤ vMaxAbs`);
});

// ---- Determinismo: mismos inputs → mismos outputs ----
const lock1 = computeScaleLock(softMaster, softSurface, 300);
const lock2 = computeScaleLock(softMaster, softSurface, 300);
eq(lock1.scale, lock2.scale, 'Determinismo: scale idéntico');
eq(lock1.artworkInProduction.xPx, lock2.artworkInProduction.xPx, 'Determinismo: xPx idéntico');
eq(lock1.occupancy.h, lock2.occupancy.h, 'Determinismo: occupancy H idéntico');

// Reporte
if (failures.length) {
  console.error('FAIL scale-lock');
  failures.forEach(f => console.error(' - ' + f));
  process.exit(1);
}
console.log('PASS scale-lock: ' + checks + ' aserciones, 0 fallos');