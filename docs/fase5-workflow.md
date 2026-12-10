# FASE 5 — Validación Final y Liberación

## Objetivo
demostrar que el taller puede producir correctamente.

## Workflow Completo

### Recorrido: concepto → Master → aprobación → mockup → adaptación → validación → exportación

1. **Concepto**: Idea + Mensaje + Estilo definidos en el prompt
2. **Master**: Imagen generada + aprobada (status === 'approved')
3. **Aprobación**: Validación de contenido, no de formato
4. **Mockup**: Colocar arte sobre base de producto usando `generateMockupWithArtwork()`
5. **Adaptación**: Ajustar a ProductionFileSpec (escala, bleed, safe zone)
6. **Validación**: Verificar dimensiones, DPI, transparencia, escala
7. **Exportación**: Generar PNG final con `exportProduction()`

## Uso con archivos reales

```javascript
const sharp = require('sharp');
const fs = require('fs');
const { exportProduction } = require('./js/export-production.js');
const { generateMockupWithArtwork } = require('./scripts/mockup-generator.js');

// 1. Cargar diseño real
const masterPngBuffer = fs.readFileSync('Diseños/child_of_god.png');

// 2. Crear Master aprobado
const master = new MasterArtwork({...});
const approvedMaster = master.approve(masterPngBuffer);

// 3. Generar ProductionFileSpec
const spec = buildProductionFileSpec(approvedMaster, 'CAMISETA SOFT');

// 4. Exportar archivo de producción
const result = await exportProduction(spec, masterPngBuffer);

// 5. Generar mockup comercial
const mockup = await generateMockupWithArtwork('CAMISETA SOFT', masterPngBuffer, spec);
```

## Verificación con herramientas independientes

- Usar `identify` de ImageMagick para verificar dimensiones/DPI
- Usar herramientas de edición (GIMP, Photoshop) para validar
- Comparar hash SHA-256 del archivo exportado

## Sticker Configuration

- STICKER INDIVIDUAL: `finalDimensionsCm.widthCm === null`, una sola pieza
- STICKER SHEET: `finalDimensionsCm.widthCm !== null`, múltiples tiles en rejilla
- Verificar `artworkInProduction` para dimensiones de cada tile

## Referencias

- `js/export-production.js` — Exportación FASE 3
- `scripts/mockup-generator.js` — FASE 4
- `data-productos.js` — Especificaciones técnicas por producto
- `PRODUCT_TECHNICAL` — Dimensiones oficiales con measurementStatus