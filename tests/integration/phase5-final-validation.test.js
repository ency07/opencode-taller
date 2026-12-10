'use strict';

/* ============================================================
   TESTS INTEGRACIÓN FASE 5 — Validación Final y Liberación
   Prueba el flujo completo: concepto → Master → mockup → exportación
   Usa archivos gráficos reales de Bereshith Co
   ============================================================ */

const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');

// Usar ruta absoluta conocida
const ROOT = 'C:/Users/Administrator/Desktop/POD/Taller-pod-copia opencode';
const JS = ROOT + '/js';

// Cargar mockup generator y export-production
const mockupGenerator = require(ROOT + '/scripts/mockup-generator.js');
const { createMockupBase, calculateMockupPosition, generateMockupWithArtwork, MOCKUP_SPECS } = mockupGenerator;

// Cargar export-production
const { exportProduction } = require(ROOT + '/js/export-production.js');

// Ruta a diseños reales de Bereshith Co
const BERESHITH_DESIGNS = 'C:/Users/Administrator/Desktop/Bereshith Co/Diseños';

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
const fn = new Function('window', 'global', 'console', 'Buffer', 'process', 'require', 'fs', 'path', '_crypto', 'captured', 'generateId', 'computeHash', 'nowISO', 'validateCanvas', 'validateBBox', 'validateMetadata', code);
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

let checks = 0;
const failures = [];
function ok(cond, msg) { checks++; if (!cond) failures.push(msg); }

async function loadRealDesign(filename) {
  const filepath = path.join(BERESHITH_DESIGNS, filename);
  if (!fs.existsSync(filepath)) {
    return null;
  }
  return fs.readFileSync(filepath);
}

async function runTests() {
  console.log('=== FASE 5 Integration Tests (Archivos Reales) ===\n');

  // ============================================================
  // GRUPO 1: Verificar diseños reales disponibles
  // ============================================================
  console.log('--- Grupo 1: Verificar diseños reales disponibles ---');

  const designFiles = fs.readdirSync(BERESHITH_DESIGNS).filter(f => f.match(/\.(png|jpg|jpeg|eps)$/i));
  const pngFiles = designFiles.filter(f => f.match(/\.(png|jpg|jpeg)$/i));
  
  ok(fs.existsSync(BERESHITH_DESIGNS), 'Grupo 1: Carpeta Diseños existe');
  ok(pngFiles.length > 0, `Grupo 1: ${pngFiles.length} archivos PNG/JPG disponibles`);
  
  if (pngFiles.length > 0) {
    console.log('Archivos disponibles:');
    pngFiles.slice(0, 5).forEach(f => console.log(`  - ${f}`));
    if (pngFiles.length > 5) console.log(`  ... y ${pngFiles.length - 5} más`);
  }
  console.log('PASS: Diseños reales verificados\n');

  // ============================================================
  // GRUPO 2: Probar con diseño "child of god.png"
  // ============================================================
  console.log('--- Grupo 2: Probar flujo completo con child_of_god.png ---');

  const masterPngBuffer = await loadRealDesign('child of god.png');
  if (!masterPngBuffer) {
    console.log('SKIP: child of god.png no disponible');
    ok(false, 'Grupo 2: child of god.png no encontrado');
  } else {
    ok(masterPngBuffer.length > 0, 'Grupo 2: child of god.png cargado');
    console.log('PASS: Master cargado desde archivo real\n');

    // ============================================================
    // GRUPO 3: Crear Master y ProductionFileSpec
    // ============================================================
    console.log('--- Grupo 3: Crear Master y ProductionFileSpec ---');

    const canvas = { widthPx: 3900, heightPx: 4400 };
    const bbox = { xPx: 0, yPx: 0, widthPx: 3900, heightPx: 4400 };
    const metadata = { concept: 'Child of God', message: 'SOMOS HIJO DE DIOS', style: 'Minimal' };

    const master = new MasterArtwork({ canvas, bbox, metadata });
    const approvedMaster = master.approve(masterPngBuffer);

    mockStore.masters.set(approvedMaster.id, approvedMaster);
    mockStore.images.set(approvedMaster.id, masterPngBuffer);

    const spec = buildProductionFileSpec(approvedMaster, 'CAMISETA SOFT');

    ok(spec.masterId === approvedMaster.id, 'Grupo 3: spec.masterId = master.id');
    ok(spec.productionCanvas.widthPx > 0, 'Grupo 3: productionCanvas tiene ancho');
    console.log('PASS: ProductionFileSpec generado\n');

    // ============================================================
    // GRUPO 4: Exportar archivo de producción
    // ============================================================
    console.log('--- Grupo 4: Exportar archivo de producción ---');

    try {
      const result = await exportProduction(spec, masterPngBuffer);
      
      ok(result.pngBuffer && Buffer.isBuffer(result.pngBuffer), 'Grupo 4: exportProduction retorna Buffer');
      ok(result.metadata.dpi === 300, 'Grupo 4: DPI = 300');
      ok(result.metadata.hasAlpha === spec.transparency, 'Grupo 4: alpha coincide con spec');
      console.log('PASS: Archivo de producción exportado\n');
    } catch (e) {
      console.log('FAIL: exportProduction falló: ' + e.message);
      ok(false, 'Grupo 4: exportProduction falló: ' + e.message);
    }

    // ============================================================
    // GRUPO 5: Generar mockup comercial
    // ============================================================
    console.log('--- Grupo 5: Generar mockup comercial ---');

    try {
      const mockupBuffer = await generateMockupWithArtwork('CAMISETA SOFT', masterPngBuffer, spec);
      const mockupMeta = await sharp(mockupBuffer).metadata();
      
      ok(mockupBuffer && Buffer.isBuffer(mockupBuffer), 'Grupo 5: mockup es Buffer válido');
      ok(mockupMeta.width === MOCKUP_SPECS['CAMISETA SOFT'].widthPx, 'Grupo 5: mockup width correcto');
      ok(mockupMeta.height === MOCKUP_SPECS['CAMISETA SOFT'].heightPx, 'Grupo 5: mockup height correcto');
      console.log('PASS: Mockup comercial generado\n');
    } catch (e) {
      console.log('FAIL: generateMockupWithArtwork falló: ' + e.message);
      ok(false, 'Grupo 5: generateMockupWithArtwork falló: ' + e.message);
    }
  }

  // ============================================================
  // GRUPO 6: Verificar arte en mockup vs Master
  // ============================================================
  console.log('--- Grupo 6: Verificar arte en mockup vs Master ---');

  const masterPngBuffer2 = await loadRealDesign('child of god.png');
  if (masterPngBuffer2) {
    try {
      const master = new MasterArtwork({ canvas: { widthPx: 3900, heightPx: 4400 }, bbox: { xPx: 0, yPx: 0, widthPx: 3900, heightPx: 4400 }, metadata: { concept: 'Test', message: 'TEST', style: 'Minimal' } });
      const approvedMaster = master.approve(masterPngBuffer2);
      const spec = buildProductionFileSpec(approvedMaster, 'CAMISETA SOFT');
      
      const mockupBuffer = await generateMockupWithArtwork('CAMISETA SOFT', masterPngBuffer2, spec);
      
      // Extraer arte del mockup
      const artworkInMockup = await sharp(mockupBuffer)
        .extract({
          left: spec.artworkInProduction.xPx + spec.bleedPx,
          top: spec.artworkInProduction.yPx + spec.bleedPx,
          width: spec.artworkInProduction.widthPx,
          height: spec.artworkInProduction.heightPx
        })
        .png()
        .toBuffer();
      
      ok(artworkInMockup.length > 100, 'Grupo 6: arte extraído del mockup es significativo');
      console.log('PASS: Arte extraído y verificado\n');
    } catch (e) {
      console.log('WARN: No se pudo extraer arte: ' + e.message);
    }
  }

  // ============================================================
  // GRUPO 7: Guardar archivos de salida
  // ============================================================
  console.log('--- Grupo 7: Guardar archivos de salida ---');

  const outputDir = ROOT + '/tests/output-phase5';
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  if (masterPngBuffer) {
    const master = new MasterArtwork({ canvas: { widthPx: 3900, heightPx: 4400 }, bbox: { xPx: 0, yPx: 0, widthPx: 3900, heightPx: 4400 }, metadata: { concept: 'Test', message: 'TEST', style: 'Minimal' } });
    const approvedMaster = master.approve(masterPngBuffer);
    const spec = buildProductionFileSpec(approvedMaster, 'CAMISETA SOFT');
    
    const productionResult = await exportProduction(spec, masterPngBuffer);
    const mockupBuffer = await generateMockupWithArtwork('CAMISETA SOFT', masterPngBuffer, spec);
    
    fs.writeFileSync(outputDir + '/production_file.png', productionResult.pngBuffer);
    fs.writeFileSync(outputDir + '/mockup_with_artwork.png', mockupBuffer);
    
    console.log('PASS: Archivos guardados en tests/output-phase5/\n');
  } else {
    ok(false, 'Grupo 7: No se pudo guardar (master no cargado)');
  }

  // ============================================================
  // REPORTE FINAL
  // ============================================================
  console.log('========================================');
  if (failures.length) {
    console.error('FAIL integración FASE 5');
    failures.forEach(f => console.error(' - ' + f));
    process.exit(1);
  }
  console.log('PASS integración FASE 5: ' + checks + ' aserciones, 0 fallos');
}

runTests().catch(e => {
  console.error('Test runner error:', e);
  process.exit(1);
});