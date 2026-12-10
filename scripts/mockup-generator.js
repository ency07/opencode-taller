#!/usr/bin/env node
'use strict';

/* ============================================================
   MOCKUP GENERATOR — Genera bases de producto sin estampado
   Usado para FASE 4: Colocar arte sobre mockup manteniendo escala exacta
   ============================================================ */

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, '..', 'mockups-base');

// Asegurar que el directorio existe
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// Dimensiones estándar para mockups (en píxeles a 300 DPI)
// Basado en las dimensiones reales de cada producto
const MOCKUP_SPECS = {
  "CAMISETA SOFT": {
    name: "camiseta_soft",
    widthPx: 3602,  // 30.5 cm * 300 DPI
    heightPx: 4795, // 40.6 cm * 300 DPI
    description: "Base de camiseta colgando en ángulo 3/4 (modelo femenino)",
    templateType: "prenda"
  },
  "CAMISETA APPAREL": {
    name: "camiseta_apparel",
    widthPx: 3602,  // 30.5 cm * 300 DPI
    heightPx: 4795,
    description: "Base de camiseta colgando en ángulo 3/4 (modelo masculino fashion)",
    templateType: "prenda"
  },
  "HOODIE": {
    name: "hoodie",
    widthPx: 4281,  // 35.6 cm * 300 DPI
    heightPx: 4281, // 35.6 cm * 300 DPI
    description: "Base de hoodie colgando (vista frontal y detalle)",
    templateType: "prenda"
  },
  "DISPLATE": {
    name: "displate",
    widthPx: 5400,  // 45.7 cm * 300 DPI (aprox)
    heightPx: 3842, // 32.0 cm * 300 DPI (aprox)
    description: "Base de placa metálica en pared (fondo gris neutro)",
    templateType: "pared"
  },
  "MUG": {
    name: "mug",
    widthPx: 2244,  // 22.9 cm * 300 DPI
    heightPx: 3543, // 29.0 cm * 300 DPI (circunferencia superior)
    description: "Base de taza con asa visible (vista frontal y 3/4)",
    templateType: "objeto"
  },
  "MOCHILA": {
    name: "mochila",
    widthPx: 4281,  // 35.6 cm * 300 DPI
    heightPx: 3543, // 29.0 cm * 300 DPI
    description: "Base de mochila frontal (vista frontal y 3/4)",
    templateType: "objeto"
  },
  "TOTE BAG": {
    name: "tote_bag",
    widthPx: 3602,  // 30.5 cm * 300 DPI
    heightPx: 3602, // 30.5 cm * 300 DPI
    description: "Base de tote bag plano (vista frontal y 3/4)",
    templateType: "objeto"
  },
  "FUNDA MÓVIL": {
    name: "funda_movil",
    widthPx: 2176,  // Approx 22.9 cm * 300 DPI
    heightPx: 4795, // Approx 40.6 cm * 300 DPI
    description: "Base de funda de móvil (vista trasera y 3/4)",
    templateType: "objeto"
  },
  "GORRA": {
    name: "gorra",
    widthPx: 3240,  // 27.3 cm * 300 DPI (ancho panel)
    heightPx: 2176, // 18.0 cm * 300 DPI
    description: "Base de gorra (vista frontal y 3/4)",
    templateType: "objeto"
  }
};

/**
 * Crea una base de producto sin estampado
 * @param {string} product - Nombre del producto
 * @returns {Promise<Buffer>} - Buffer PNG de la base
 */
async function createMockupBase(product) {
  const spec = MOCKUP_SPECS[product];
  if (!spec) {
    throw new Error(`Mockup no definido para producto: ${product}`);
  }

  // Para ahora, creamos una base simulada (rectángulo con textura ligera)
  // En producción, esto debería ser una imagen real del mockup
  
  if (spec.templateType === 'prenda') {
    // Base de prenda: color neutro con sombra
    return await sharp({
      create: {
        width: spec.widthPx,
        height: spec.heightPx,
        channels: 4,
        background: { r: 245, g: 245, b: 245, alpha: 1 }
      }
    })
    .composite([{
      input: {
        create: {
          width: spec.widthPx,
          height: spec.heightPx,
          channels: 4,
          background: { r: 0, g: 0, b: 0, alpha: 0.1 }
        }
      },
      top: 0,
      left: 0
    }])
    .png({ compressionLevel: 9 })
    .toBuffer();
  }
  
  if (spec.templateType === 'pared') {
    // Base de DISPLATE: pared gris con marco negro simulado
    return await sharp({
      create: {
        width: spec.widthPx,
        height: spec.heightPx,
        channels: 4,
        background: { r: 240, g: 240, b: 240, alpha: 1 }
      }
    })
    .png({ compressionLevel: 9 })
    .toBuffer();
  }
  
  if (spec.templateType === 'objeto') {
    // Base de objeto: fondo blanco neutro
    return await sharp({
      create: {
        width: spec.widthPx,
        height: spec.heightPx,
        channels: 4,
        background: { r: 255, g: 255, b: 255, alpha: 1 }
      }
    })
    .png({ compressionLevel: 9 })
    .toBuffer();
  }
  
  return Buffer.from('');
}

/**
 * Calcula la posición del arte en el mockup basado en el Product Contract
 * @param {string} product - Nombre del producto
 * @param {Object} artworkSpec - Especificaciones del artwork (widthPx, heightPx, xPx, yPx)
 * @returns {Object} - { x, y, width, height } en coordenadas del mockup
 */
function calculateMockupPosition(product, artworkSpec) {
  const mockupSpec = MOCKUP_SPECS[product];
  if (!mockupSpec) {
    throw new Error(`Mockup no definido para producto: ${product}`);
  }
  
  // El artworkInProduction ya está calculado en la FASE 2
  // Devolver las coordenadas del ProductionFileSpec
  return {
    x: artworkSpec.xPx,
    y: artworkSpec.yPx,
    width: artworkSpec.widthPx,
    height: artworkSpec.heightPx
  };
}

/**
 * Genera mockup comercial colocando el arte sobre la base
 * @param {string} product - Nombre del producto
 * @param {Buffer} masterPngBuffer - Buffer del arte aprobado
 * @param {Object} spec - ProductionFileSpec
 * @returns {Promise<Buffer>} - Buffer PNG del mockup con arte
 */
async function generateMockupWithArtwork(product, masterPngBuffer, spec) {
  const mockupBase = await createMockupBase(product);
  const position = calculateMockupPosition(product, spec.artworkInProduction);
  
  // Primero redimensionar el master al tamaño del artwork en producción (como hace exportProduction)
  // Usar kernel Lanczos3 para calidad máxima
  const artworkBuffer = await sharp(masterPngBuffer)
    .resize(spec.artworkInProduction.widthPx, spec.artworkInProduction.heightPx, {
      fit: 'fill',
      kernel: sharp.kernel.lanczos3
    })
    .toBuffer();
  
  // Obtener dimensiones del mockup desde el spec del producto
  const mockupSpec = MOCKUP_SPECS[product];
  const canvasWidth = mockupSpec.widthPx;
  const canvasHeight = mockupSpec.heightPx;
  
  // Crear el mockup final
  const result = await sharp(mockupBase)
    .composite([{
      input: artworkBuffer,
      left: position.x + spec.bleedPx,
      top: position.y + spec.bleedPx
    }])
    .png({ compressionLevel: 9 })
    .toBuffer();
  
  return result;
}

// Exportar funciones
module.exports = {
  createMockupBase,
  calculateMockupPosition,
  generateMockupWithArtwork,
  MOCKUP_SPECS
};

// Si se ejecuta directamente, generar todos los mockups
if (require.main === module) {
  (async () => {
    console.log('=== Generando Mockups Base ===\n');
    
    for (const [product, spec] of Object.entries(MOCKUP_SPECS)) {
      try {
        const buffer = await createMockupBase(product);
        const outputPath = path.join(OUTPUT_DIR, `${spec.name}.png`);
        fs.writeFileSync(outputPath, buffer);
        console.log(`✓ ${product}: ${spec.widthPx}x${spec.heightPx}px → ${outputPath}`);
      } catch (e) {
        console.error(`✗ ${product}: ${e.message}`);
      }
    }
    
    console.log('\n=== Mockups Base Generados ===');
  })();
}