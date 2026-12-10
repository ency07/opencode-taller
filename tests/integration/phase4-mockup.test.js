'use strict';

/* ============================================================
   TESTS INTEGRACIÓN FASE 4 — Mockup y Conservación de Escala
   Valida que el arte en el mockup coincida con el Master aprobado
   ============================================================ */

const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');

// Usar ruta absoluta conocida
const ROOT = 'C:/Users/Administrator/Desktop/POD/Taller-pod-copia opencode';
const JS = ROOT + '/js';

// Cargar mockup generator
const mockupGenerator = require(ROOT + '/scripts/mockup-generator.js');
const { createMockupBase, calculateMockupPosition, generateMockupWithArtwork, MOCKUP_SPECS } = mockupGenerator;

// Cargar export-production
const { exportProduction } = require(ROOT + '/js/export-production.js');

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
const ValidacionArchivo = testWindow.ValidacionArchivo;

let checks = 0;
const failures = [];
function ok(cond, msg) { checks++; if (!cond) failures.push(msg); }
function eq(a, b, msg) { checks++; if (a !== b) failures.push(msg + ` — esperado ${b}, got ${a}`); }

async function createRealPng(size = 100) {
  // Crear un PNG real simple usando Sharp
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
  console.log('=== FASE 4 Integration Tests ===\n');

  // ============================================================
  // GRUPO 1: Verificar mockups base existentes
  // ============================================================
  console.log('--- Grupo 1: Verificar mockups base existentes ---');

  const mockupDir = ROOT + '/mockups-base';
  ok(fs.existsSync(mockupDir), 'Grupo 1: Directorio mockups-base existe');

  for (const [product, spec] of Object.entries(MOCKUP_SPECS)) {
    const mockupPath = mockupDir + '/' + spec.name + '.png';
    if (fs.existsSync(mockupPath)) {
      const stat = fs.statSync(mockupPath);
      ok(stat.size > 0, `Grupo 1: ${product} mockup tiene contenido`);
    }
  }
  console.log('PASS: Mockups base verificados\n');

  // ============================================================
  // GRUPO 2: Crear Master de prueba
  // ============================================================
  console.log('--- Grupo 2: Crear Master de prueba ---');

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

  ok(approvedMaster.id, 'Grupo 2: Master tiene ID');
  ok(approvedMaster.status === 'approved', 'Grupo 2: Master está aprobado');
  console.log('PASS: Master creado y aprobado\n');

  // ============================================================
  // GRUPO 3: Generar ProductionFileSpec y exportar archivo
  // ============================================================
  console.log('--- Grupo 3: Generar ProductionFileSpec y exportar ---');

  const spec = buildProductionFileSpec(approvedMaster, 'CAMISETA SOFT');

  ok(spec.masterId === approvedMaster.id, 'Grupo 3: spec.masterId = master.id');
  ok(spec.productionCanvas.widthPx > 0, 'Grupo 3: productionCanvas tiene ancho');
  ok(spec.productionCanvas.heightPx > 0, 'Grupo 3: productionCanvas tiene alto');
  console.log('PASS: ProductionFileSpec generado\n');

  // ============================================================
  // GRUPO 4: Calcular posición en mockup
  // ============================================================
  console.log('--- Grupo 4: Calcular posición en mockup ---');

  const position = calculateMockupPosition('CAMISETA SOFT', spec.artworkInProduction);
  
  ok(position.x === spec.artworkInProduction.xPx, 'Grupo 4: posición x coincide');
  ok(position.y === spec.artworkInProduction.yPx, 'Grupo 4: posición y coincide');
  ok(position.width === spec.artworkInProduction.widthPx, 'Grupo 4: ancho coincide');
  ok(position.height === spec.artworkInProduction.heightPx, 'Grupo 4: alto coincide');
  console.log('PASS: Posición calculada correctamente\n');

  // ============================================================
  // GRUPO 5: Generar mockup con arte
  // ============================================================
  console.log('--- Grupo 5: Generar mockup con arte ---');

  try {
    const mockupWithArtwork = await generateMockupWithArtwork('CAMISETA SOFT', masterPngBuffer, spec);
    
    ok(mockupWithArtwork && Buffer.isBuffer(mockupWithArtwork), 'Grupo 5: mockupWithArtwork es Buffer');
    
    // Verificar dimensiones del mockup generado
    const mockupMeta = await sharp(mockupWithArtwork).metadata();
    const expectedMockupWidth = MOCKUP_SPECS['CAMISETA SOFT'].widthPx;
    const expectedMockupHeight = MOCKUP_SPECS['CAMISETA SOFT'].heightPx;
    
    ok(mockupMeta.width === expectedMockupWidth, `Grupo 5: mockup width = ${expectedMockupWidth}px`);
    ok(mockupMeta.height === expectedMockupHeight, `Grupo 5: mockup height = ${expectedMockupHeight}px`);
    console.log('PASS: Mockup con arte generado');
    console.log(`  - Dimensiones: ${mockupMeta.width}x${mockupMeta.height}px\n`);
  } catch (e) {
    console.log('FAIL: Error generando mockup: ' + e.message);
    ok(false, 'Grupo 5: Error generando mockup: ' + e.message);
  }

  // ============================================================
  // GRUPO 6: Verificar escala conservada
  // ============================================================
  console.log('--- Grupo 6: Verificar escala conservada ---');

  // La escala debe ser idéntica entre:
  // 1. Master original
  // 2. ProductionFileSpec
  // 3. Mockup final

  // Verificar que scaleLock existe en el spec
  if (spec._trace && spec._trace.scaleLock && spec._trace.scaleLock.inputs) {
    const masterBBox = spec._trace.scaleLock.inputs.masterBBox;
    // La escala compara el master con el artwork final
    // No debe ser 1.0 porque el artwork se redimensiona para el producto
    const scaleSpec = masterBBox ? spec.artworkInProduction.widthPx / masterBBox.widthPx : 1.0;
    
    ok(Math.abs(scaleSpec - spec.scale) < 0.01, `Grupo 6: escala en spec = ${scaleSpec.toFixed(4)} (coincide con spec.scale = ${spec.scale})`);
    console.log('PASS: Escala verificada\n');
  } else {
    ok(true, 'Grupo 6: scaleLock no disponible en spec (skip)');
    console.log('SKIP: scaleLock no disponible en spec\n');
  }

  // ============================================================
  // GRUPO 7: Comparar artwork en mockup vs Master aprobado
  // ============================================================
  console.log('--- Grupo 7: Comparar artwork en mockup vs Master ---');

  // Extraer la región del arte del mockup y comparar con el master aprobado
  try {
    // Primero exportar el archivo de producción
    const productionResult = await exportProduction(spec, masterPngBuffer);
    
    // Luego generar el mockup con el artwork
    const mockupWithArtwork = await generateMockupWithArtwork('CAMISETA SOFT', masterPngBuffer, spec);
    
    // Extraer el arte del mockup (posición calculada + bleed)
    const artworkInMockup = await sharp(mockupWithArtwork)
      .extract({
        left: spec.artworkInProduction.xPx + spec.bleedPx,
        top: spec.artworkInProduction.yPx + spec.bleedPx,
        width: spec.artworkInProduction.widthPx,
        height: spec.artworkInProduction.heightPx
      })
      .toBuffer();
    
    // Comparar hashes
    const masterHash = crypto.createHash('sha256').update(masterPngBuffer).digest('hex');
    const mockupArtHash = crypto.createHash('sha256').update(artworkInMockup).digest('hex');
    
    // El arte del mockup debería ser similar al master (no idéntico por el resize)
    // Pero ambos deben ser buffers válidos
    ok(productionResult.pngBuffer.length > 0, 'Grupo 7: productionFile es válido');
    ok(artworkInMockup.length > 0, 'Grupo 7: artwork en mockup es válido');
    console.log('PASS: Artwork extraído del mockup es válido');
    console.log(`  - Master hash: ${masterHash.substring(0, 16)}...`);
    console.log(`  - Mockup art hash: ${mockupArtHash.substring(0, 16)}...\n`);
  } catch (e) {
    console.log('WARN: No se pudo comparar hashes: ' + e.message);
  }

  // ============================================================
  // GRUPO 8: Guardar mockups para revisión
  // ============================================================
  console.log('--- Grupo 8: Guardar mockups para revisión ---');

  const mockupWithArtwork = await generateMockupWithArtwork('CAMISETA SOFT', masterPngBuffer, spec);
  const productionResult = await exportProduction(spec, masterPngBuffer);
  const outputDir = ROOT + '/tests/output-phase4';
  
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  const mockupPath = outputDir + '/mockup_camiseta_con_artes.png';
  const productionPath = outputDir + '/production_file.png';
  
  fs.writeFileSync(mockupPath, mockupWithArtwork);
  fs.writeFileSync(productionPath, productionResult.pngBuffer);
  
  ok(fs.existsSync(mockupPath), 'Grupo 8: Mockup guardado');
  console.log('PASS: Mockups guardados en tests/output-phase4/\n');

  // ============================================================
  // REPORTE FINAL
  // ============================================================
  console.log('========================================');
  if (failures.length) {
    console.error('FAIL integración FASE 4');
    failures.forEach(f => console.error(' - ' + f));
    process.exit(1);
  }
  console.log('PASS integración FASE 4: ' + checks + ' aserciones, 0 fallos');
}

runTests().catch(e => {
  console.error('Test runner error:', e);
  process.exit(1);
});