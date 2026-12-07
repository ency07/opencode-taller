'use strict';

/* ============================================================
   TESTS — MasterArtwork
   Verifica: creación, identidad, versionado, hash, aprobación,
   inmutabilidad, rechazo de datos inválidos.
   ============================================================ */

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

global.window = global;
global.document = { getElementById: () => null, querySelectorAll: () => [], createElement: () => ({ style: {}, appendChild() {}, setAttribute() {} }) };

const root = path.join(__dirname, '..');
const js = path.join(root, 'js');
['master-artwork.js', 'master-store.js', 'scale-lock.js', 'product-artwork-adapter.js', 'data-productos.js'].forEach(file => {
  const full = path.join(js, file);
  if (fs.existsSync(full)) vm.runInThisContext(fs.readFileSync(full, 'utf8'), { filename: file });
});

// Usar globales directamente (patrón de tests existentes)
const MasterArtwork = window.MasterArtwork;
const MASTER_STATUS = window.MASTER_STATUS;
const createMasterArtwork = window.createMasterArtwork;
const createMasterFromImage = window.createMasterFromImage;
const computeHash = window.computeHash;

let checks = 0;
const failures = [];
function ok(cond, msg) { checks++; if (!cond) failures.push(msg); }
function throws(fn, msg) { checks++; try { fn(); failures.push(msg + ' — no lanzó'); } catch (e) { if (!e.message.includes('MasterArtwork')) failures.push(msg + ' — error inesperado: ' + e.message); } }

console.log('=== MasterArtwork Tests ===');

// 1. Creación básica
const canvas = { widthPx: 3900, heightPx: 4400 };
const bbox = { xPx: 150, yPx: 200, widthPx: 3600, heightPx: 4000 };
const metadata = { concept: 'Test', message: 'TEST MESSAGE', style: 'Minimal' };

const master = createMasterArtwork({ canvas, bbox, metadata });
ok(master.id && master.id.length === 36, 'ID generado (UUID v4)');
ok(master.version === 1, 'Versión inicial = 1');
ok(master.status === MASTER_STATUS.DRAFT, 'Estado inicial = draft');
ok(master.createdAt, 'createdAt presente');
ok(!master.approvedAt, 'approvedAt null en draft');
ok(!master.hash, 'hash null en draft');
ok(master.isDraft(), 'isDraft() true');
ok(!master.isApproved(), 'isApproved() false');
ok(!master.isFrozen(), 'no congelado en draft');

// 2. Validación de canvas inválido
throws(() => createMasterArtwork({ canvas: { widthPx: 0, heightPx: 4400 }, bbox, metadata }), 'Rechaza widthPx = 0');
throws(() => createMasterArtwork({ canvas: { widthPx: 3900, heightPx: -1 }, bbox, metadata }), 'Rechaza heightPx negativo');
throws(() => createMasterArtwork({ canvas: { widthPx: 3900.5, heightPx: 4400 }, bbox, metadata }), 'Rechaza widthPx no entero');

// 3. Validación de bbox inválido
throws(() => createMasterArtwork({ canvas, bbox: { xPx: -1, yPx: 0, widthPx: 100, heightPx: 100 }, metadata }), 'Rechaza bbox x negativo');
throws(() => createMasterArtwork({ canvas, bbox: { xPx: 0, yPx: 0, widthPx: 5000, heightPx: 100 }, metadata }), 'Rechaza bbox fuera de canvas ancho');
throws(() => createMasterArtwork({ canvas, bbox: { xPx: 0, yPx: 0, widthPx: 100, heightPx: 5000 }, metadata }), 'Rechaza bbox fuera de canvas alto');
throws(() => createMasterArtwork({ canvas, bbox: { xPx: 0, yPx: 0, widthPx: 0, heightPx: 100 }, metadata }), 'Rechaza bbox width = 0');

// 4. Validación de metadata inválida
throws(() => createMasterArtwork({ canvas, bbox, metadata: { concept: 'Test' } }), 'Rechaza metadata sin message');
throws(() => createMasterArtwork({ canvas, bbox, metadata: { message: 'Test' } }), 'Rechaza metadata sin concept');

// 5. Aprobación con hash
const pngBuffer = Buffer.from('fake-png-data-for-testing');
const approved = createMasterFromImage(pngBuffer, { canvas, bbox, metadata });
ok(approved.isApproved(), 'isApproved() true tras approve');
ok(approved.isFrozen(), 'congelado tras approve');
ok(approved.hash && approved.hash.length === 64, 'hash SHA-256 (64 hex chars)');
ok(approved.approvedAt, 'approvedAt timestamp');
ok(approved.hash === computeHash(pngBuffer), 'hash coincide con Buffer');

// 6. Inmutabilidad de versión aprobada
throws(() => approved.updateDraft({ metadata: { ...metadata, style: 'Heavy' } }), 'updateDraft lanza en aprobado');
throws(() => approved.approve(pngBuffer), 'aprove doble lanza');

// 7. Derivación de versión aprobada
const derived = approved.derive({ metadata: { ...metadata, style: 'Heavy' } }, 'style_change');
ok(derived.id === approved.id, 'Mismo ID en derivación');
ok(derived.version === 2, 'Versión incrementada a 2');
ok(derived.isDraft(), 'Derivada es draft');
ok(!derived.isFrozen(), 'Derivada no congelada');
ok(!derived.hash, 'Derivada sin hash');
ok(derived.approvedAt === null, 'approvedAt null en derivada');
ok(derived.derivedFrom && derived.derivedFrom.masterVersion === 1, 'Trazabilidad derivedFrom');
ok(derived.metadata.style === 'Heavy', 'Cambio aplicado en derivada');
ok(approved.metadata.style === 'Minimal', 'Original inalterado');

// 8. Segunda derivación: aprobar la derivada primero
const derivedApproved = derived.approve(pngBuffer);
ok(derivedApproved.isApproved(), 'Derivada aprobada');
const derived2 = derivedApproved.derive({ bbox: { ...bbox, widthPx: 3500 } }, 'bbox_adjust');
ok(derived2.version === 3, 'Versión 3 en segunda derivación');
ok(derived2.derivedFrom.masterVersion === 2, 'Trazabilidad encadenada');

// 9. Serialización JSON
const json = approved.toJSON();
ok(json.id === approved.id, 'toJSON conserva id');
ok(json.version === approved.version, 'toJSON conserva version');
ok(json.hash === approved.hash, 'toJSON conserva hash');
ok(json.status === 'approved', 'toJSON conserva status');

const restored = MasterArtwork.fromJSON(json);
ok(restored.id === approved.id, 'fromJSON restaura id');
ok(restored.version === approved.version, 'fromJSON restaura version');
ok(restored.isApproved(), 'fromJSON restaura estado aprobado');
ok(restored.isFrozen(), 'fromJSON restaura congelado');

// 10. Dimensions helpers
const dimsCm = approved.getDimensionsCm();
ok(typeof dimsCm.widthCm === 'number' && dimsCm.widthCm > 0, 'getDimensionsCm width');
ok(typeof dimsCm.heightCm === 'number' && dimsCm.heightCm > 0, 'getDimensionsCm height');

const bboxCm = approved.getBBoxDimensionsCm();
ok(typeof bboxCm.widthCm === 'number' && bboxCm.widthCm > 0, 'getBBoxDimensionsCm width');

// 11. Archive
const archived = approved.archive();
ok(archived.isArchived(), 'archive() → archived');
ok(archived.isFrozen(), 'Archivado congelado');

// 12. Factory createMasterArtwork (draft)
const draft = createMasterArtwork({ canvas, bbox, metadata });
ok(draft.isDraft(), 'Factory crea draft');

// Reporte
if (failures.length) {
  console.error('FAIL master-artwork');
  failures.forEach(f => console.error(' - ' + f));
  process.exit(1);
}
console.log('PASS master-artwork: ' + checks + ' aserciones, 0 fallos');