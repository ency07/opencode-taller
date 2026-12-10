'use strict';

/* ============================================================
   TESTS INTEGRACIÓN FASE 3 — Exportación Producción
   Valida la exportación final de archivos PNG listos para producción
   ============================================================ */

const fs = require('node:fs');
const path = require('node:path');

// Usar ruta absoluta conocida
const ROOT = 'C:/Users/Administrator/Desktop/POD/Taller-pod-copia opencode';
const JS = ROOT + '/js';

// Mock getProductTechnical para tests
const getProductTechnicalMock = function(product) {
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
    }
  };
  return surfaces[product] || { _technical: { surface: null } };
};

// Mock MasterStore for tests
class MockMasterStore {
  constructor() {
    this.masters = new Map();
    this.images = new Map();
  }
  async save(master) { this.masters.set(master.id, master); return true; }
  async get(id) { return this.masters.get(id) || null; }
  async getImage(id) { return this.images.get(id) || Buffer.from('fake-png-data'); }
}

const mockStore = new MockMasterStore();

// Setup window object that will be used by modules
const testWindow = {
  document: { getElementById: () => null, querySelectorAll: () => [], createElement: () => ({ style: {}, appendChild() {}, setAttribute() {} }) },
  getProductTechnical: getProductTechnicalMock,
  MasterStore: MockMasterStore,
  getMasterStore: () => mockStore
};

// Agregar propiedades antes de cargar módulos
Object.keys(testWindow).forEach(key => {
  global[key] = testWindow[key];
});
global.window = testWindow;
global.document = testWindow.document;

// Cargar master-artwork.js y extraer MasterArtwork
const masterArtworkPath = JS + '/master-artwork.js';
let code = fs.readFileSync(masterArtworkPath, 'utf8');
code = code.replace(/require\s*\(\s*['"]node:crypto['"]\s*\)/g, "require('crypto')");
const crypto = require('crypto');

// Crear un módulo local
const captured = {};

// Reemplazar window.MasterArtwork = MasterArtwork con assignment
code = code.replace(/window\.MasterArtwork\s*=/g, 'captured.MasterArtwork =');
code = code.replace(/window\.MASTER_STATUS\s*=/g, 'captured.MASTER_STATUS =');
code = code.replace(/window\.createMasterArtwork\s*=/g, 'captured.createMasterArtwork =');
code = code.replace(/window\.createMasterFromImage\s*=/g, 'captured.createMasterFromImage =');
code = code.replace(/window\.computeHash\s*=/g, 'captured.computeHash =');

// Crear scope con las variables necesarias
const scope = {
  window: {
    document: testWindow.document,
    getProductTechnical: getProductTechnicalMock,
    MasterStore: MockMasterStore,
    getMasterStore: () => mockStore
  },
  global: {},
  console: console,
  Buffer: Buffer,
  process: process,
  require: require,
  fs: fs,
  path: path,
  crypto: crypto
};

// Evaluar el código
const fn = new Function('window', 'global', 'console', 'Buffer', 'process', 'require', 'fs', 'path', 'crypto', 'captured', 'generateId', 'computeHash', 'nowISO', 'validateCanvas', 'validateBBox', 'validateMetadata', code);
fn(scope.window, scope.global, scope.console, scope.Buffer, scope.process, scope.require, scope.fs, scope.path, crypto, captured, /*generateId*/null, /*computeHash*/null, /*nowISO*/null, /*validateCanvas*/null, /*validateBBox*/null, /*validateMetadata*/null);

const MasterArtwork = captured.MasterArtwork;

// Actualizar testWindow con los valores exportados
testWindow.MasterArtwork = MasterArtwork;
testWindow.MASTER_STATUS = captured.MASTER_STATUS;
testWindow.createMasterArtwork = captured.createMasterArtwork;
testWindow.createMasterFromImage = captured.createMasterFromImage;
testWindow.computeHash = captured.computeHash;

// Cargar los demás archivos
const otherFiles = [
  'js/master-store.js',
  'js/scale-lock.js',
  'js/product-artwork-adapter.js',
  'js/data-productos.js',
  'js/validacion-archivo.js',
  'js/export-production.js',
  'js/motor-nucleo.js'
];

otherFiles.forEach(file => {
  const full = ROOT + '/' + file;
  if (fs.existsSync(full)) {
    let c = fs.readFileSync(full, 'utf8');
    c = c.replace(/require\s*\(\s*['"]node:crypto['"]\s*\)/g, "require('crypto')");
    
    const otherScope = {
      window: testWindow,
      global: { },
      console: console,
      Buffer: Buffer,
      process: process,
      require: require,
      fs: fs,
      path: path,
      crypto: crypto,
      MasterArtwork: MasterArtwork
    };
    
    // Agregar MasterArtwork al scope global si el archivo lo necesita
    otherScope.global = { MasterArtwork, ...global };
    Object.assign(otherScope, otherScope.global);
    
    try {
      const fn2 = new Function('window', 'global', 'console', 'Buffer', 'process', 'require', 'fs', 'path', '_crypto', c);
      fn2(otherScope.window, otherScope.global, otherScope.console, otherScope.Buffer, otherScope.process, otherScope.require, otherScope.fs, otherScope.path, crypto, c);
    } catch (e) {
      // Continuar con el siguiente archivo si falla
    }
  }
});

// Ahora window tiene las referencias correctas
const buildProductionFileSpec = testWindow.buildProductionFileSpec;
const ValidacionArchivo = testWindow.ValidacionArchivo;
const exportProduction = testWindow.exportProduction;

let checks = 0;
const failures = [];
function ok(cond, msg) { checks++; if (!cond) failures.push(msg); }
function eq(a, b, msg) { checks++; if (a !== b) failures.push(msg + ` — esperado ${b}, got ${a}`); }

async function createRealPng(size = 100) {
  // Crear un PNG real simple usando Sharp
  const sharp = require('sharp');
  // Crear una imagen con contenido simple
  const img = await sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: { r: 255, g: 0, b: 0, alpha: 1 }
    }
  })
  .png()
  .toBuffer();
  return img;
}

async function runTests() {
  console.log('=== FASE 3 Integration Tests ===\n');

  // ============================================================
  // GRUPO 1: Crear Master de prueba
  // ============================================================
  console.log('--- Grupo 1: Crear Master de prueba ---');

  const canvas = { widthPx: 3900, heightPx: 4400 };
  const bbox = { xPx: 0, yPx: 0, widthPx: 3900, heightPx: 4400 };
  const metadata = { concept: 'Test Fase 3', message: 'TEST PRODUCCIÓN', style: 'Minimal' };

  // Crear un PNG real para el master
  const masterPngBuffer = await createRealPng(50);
  const master = new MasterArtwork({ canvas, bbox, metadata });
  const approvedMaster = master.approve(masterPngBuffer);

  // Guardar en mock store
  mockStore.masters.set(approvedMaster.id, approvedMaster);
  mockStore.images.set(approvedMaster.id, masterPngBuffer);

  ok(approvedMaster.id, 'Grupo 1: Master tiene ID');
  ok(approvedMaster.status === 'approved', 'Grupo 1: Master está aprobado');
  console.log('PASS: Master creado y aprobado');

  // ============================================================
  // GRUPO 2: Generar ProductionFileSpec
  // ============================================================
  console.log('\n--- Grupo 2: Generar ProductionFileSpec ---');

  const spec = buildProductionFileSpec(approvedMaster, 'CAMISETA SOFT');

  ok(spec.masterId === approvedMaster.id, 'Grupo 2: spec.masterId = master.id');
  ok(spec.masterVersion === approvedMaster.version, 'Grupo 2: spec.masterVersion = master.version');
  ok(spec.masterHash === approvedMaster.hash, 'Grupo 2: spec.masterHash = master.hash');
  eq(spec.product, 'CAMISETA SOFT', 'Grupo 2: spec.product = CAMISETA SOFT');
  ok(spec.productionCanvas.widthPx > 0, 'Grupo 2: productionCanvas tiene ancho');
  ok(spec.productionCanvas.heightPx > 0, 'Grupo 2: productionCanvas tiene alto');
  ok(spec.dpi === 300, 'Grupo 2: dpi = 300');
  console.log('PASS: ProductionFileSpec generado correctamente');

  // ============================================================
  // GRUPO 3: Exportar archivo de producción
  // ============================================================
  console.log('\n--- Grupo 3: Exportar archivo de producción ---');

  if (!exportProduction) {
    console.log('SKIP: exportProduction no disponible');
    ok(false, 'Grupo 3: exportProduction no está disponible en window');
  } else {
    try {
      const exportResult = await exportProduction(spec, masterPngBuffer);

      // Verificar Buffer PNG
      ok(exportResult.pngBuffer && Buffer.isBuffer(exportResult.pngBuffer), 'Grupo 3: exportProduction retorna Buffer PNG');

      // Verificar metadata
      ok(exportResult.metadata.width === spec.productionCanvas.widthPx + 2 * spec.bleedPx, 'Grupo 3: ancho = productionCanvas + 2*bleed');
      ok(exportResult.metadata.height === spec.productionCanvas.heightPx + 2 * spec.bleedPx, 'Grupo 3: alto = productionCanvas + 2*bleed');
      eq(exportResult.metadata.dpi, 300, 'Grupo 3: DPI metadata = 300');
      ok(exportResult.metadata.hasAlpha === spec.transparency, 'Grupo 3: hasAlpha coincide con spec.transparency');
      ok(exportResult.metadata.sha256 && exportResult.metadata.sha256.length === 64, 'Grupo 3: SHA-256 calculado correctamente');
      ok(exportResult.metadata.sizeBytes > 0, 'Grupo 3: sizeBytes > 0');
      ok(exportResult.metadata.exportedAt, 'Grupo 3: exportedAt timestamp presente');

      // Verificar validación post-export
      ok(exportResult.validation.estado === 'valido' || exportResult.validation.estado === 'pendiente', 'Grupo 3: validación post-export ejecutada');

      console.log('PASS: Exportación de producción exitosa');
      console.log('  - PNG generado: ' + exportResult.metadata.width + 'x' + exportResult.metadata.height + 'px');
      console.log('  - DPI: ' + exportResult.metadata.dpi);
      console.log('  - Alpha: ' + exportResult.metadata.hasAlpha);
      console.log('  - SHA-256: ' + exportResult.metadata.sha256);

    } catch (e) {
      console.log('FAIL: exportProduction lanzó error: ' + e.message);
      ok(false, 'Grupo 3: exportProduction falló: ' + e.message);
    }
  }

  // ============================================================
  // GRUPO 4: Validar archivo exportado
  // ============================================================
  console.log('\n--- Grupo 4: Validar archivo exportado ---');

  if (exportProduction) {
    try {
      // Re-generar exportación para validar
      const exportResult = await exportProduction(spec, masterPngBuffer);
      const validation = await ValidacionArchivo.validarArchivo(exportResult.pngBuffer, spec);

      ok(validation.estado === 'valido' || validation.estado === 'pendiente', 'Grupo 4: validarArchivo retorna estado válido');
      ok(Array.isArray(validation.faltantes), 'Grupo 4: validation.faltantes es array');

      console.log('PASS: Archivo exportado validado');
      if (validation.estado === 'valido') {
        console.log('  - Estado: válido');
      } else {
        console.log('  - Estado: ' + validation.estado);
        if (validation.faltantes.length > 0) {
          console.log('  - Faltantes: ' + validation.faltantes.join(', '));
        }
      }
    } catch (e) {
      console.log('FAIL: validarArchivo falló: ' + e.message);
      ok(false, 'Grupo 4: validarArchivo falló: ' + e.message);
    }
  }

  // ============================================================
  // GRUPO 5: Verificar trazabilidad completa
  // ============================================================
  console.log('\n--- Grupo 5: Verificar trazabilidad completa ---');

  ok(spec._trace.master.id === approvedMaster.id, 'Grupo 5: _trace.master.id presente');
  ok(spec._trace.surface.widthCm === 30.5, 'Grupo 5: _trace.surface.widthCm = 30.5');
  ok(spec._trace.scaleLock !== undefined, 'Grupo 5: _trace.scaleLock presente');
  ok(spec._trace.computedAt, 'Grupo 5: _trace.computedAt timestamp presente');

  // ============================================================
  // GRUPO 6: Guardar archivo temporalmente
  // ============================================================
  console.log('\n--- Grupo 6: Guardar archivo temporalmente ---');

  if (exportProduction) {
    try {
      const exportResult = await exportProduction(spec, masterPngBuffer);
      const tempPath = ROOT + '/tests/temp-output.png';
      fs.writeFileSync(tempPath, exportResult.pngBuffer);

      const written = fs.existsSync(tempPath);
      ok(written, 'Grupo 6: Archivo escrito correctamente');

      const stat = fs.statSync(tempPath);
      ok(stat.size > 0, 'Grupo 6: Archivo tiene tamaño > 0 (' + stat.size + ' bytes)');

      // Limpiar
      fs.unlinkSync(tempPath);
      console.log('PASS: Archivo guardado y validado temporalmente');

    } catch (e) {
      console.log('FAIL: Error guardando archivo: ' + e.message);
      ok(false, 'Grupo 6: Error guardando archivo: ' + e.message);
    }
  }

  // ============================================================
  // REPORTE FINAL
  // ============================================================
  console.log('\n========================================');
  if (failures.length) {
    console.error('FAIL integración FASE 3');
    failures.forEach(f => console.error(' - ' + f));
    process.exit(1);
  }
  console.log('PASS integración FASE 3: ' + checks + ' aserciones, 0 fallos');
}

runTests().catch(e => {
  console.error('Test runner error:', e);
  process.exit(1);
});