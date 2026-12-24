# Taller POD — Print-on-Demand Production Pipeline

Sistema completo para generación, validación y exportación de archivos POD.

## Estado Actual

✅ **FASE 2**: Master → ProductionFileSpec (53 aserciones)
✅ **FASE 3**: Exportación producción (26 aserciones)
✅ **FASE 4**: Mockup y conservación de escala (26 aserciones)
✅ **FASE 5**: Validación final con archivos reales (12 aserciones)

## Instalación

```bash
npm install
npm install-scripts approve sharp  # Windows: requerido para Sharp
```

## Uso Rápido

```bash
# Ejecutar todos los tests
npm run test:all

# Generar mockups base
npm run generate:mockups

# Ejecutar fase específica
npm run test:phase2
npm run test:phase3
npm run test:phase4
npm run test:phase5
```

## Flujo de Trabajo

1. **Concepto** → Idea + Mensaje + Estilo
2. **Master** → Imagen generada + aprobada
3. **ProductionFileSpec** → Especificaciones técnicas
4. **Exportación** → PNG listo para producción (300 DPI, sRGB, bleed)
5. **Mockup** → Visualización comercial con arte superpuesto

## Archivos Clave

- **`docs/REGLAS_DE_DISENO.md`** — reglas fijas de diseño (mano del artista, etc.). Leer antes de tocar el motor.

- `js/motor-nucleo.js` — Orquestador principal
- `js/export-production.js` — FASE 3: Exportación producción
- `js/master-artwork.js` — Gestión de Master Artwork
- `scripts/mockup-generator.js` — FASE 4: Generación de mockups
- `docs/fase5-workflow.md` — Documentación FASE 5

## Especificaciones Técnicas

| Producto | Ancho x Alto | DPI | Transparencia |
|----------|-------------|-----|---------------|
| CAMISETA SOFT | 3602 x 4795 px | 300 | Sí |
| HOODIE | 4281 x 4281 px | 300 | Sí |
| DISPLATE | 5400 x 3842 px | 300 | No |
| MUG | 2244 x 3543 px | 300 | Sí |
| MOCHILA | 4281 x 3543 px | 300 | Sí |
| TOTE BAG | 3602 x 3602 px | 300 | Sí |

## Dependencias

- Sharp 0.33.5 — Procesamiento de imágenes
- Node.js 24+ — Runtime

## Estructura de Directorios

```
taller-pod-copia-opencode/
├── js/                    # Código fuente
├── scripts/               # Scripts auxiliares
├── mockups-base/          # Bases de mockup sin estampado
├── docs/                  # Documentación
├── tests/                 # Tests de integración
│   ├── integration/       # Tests por fase
│   └── output-phase*/     # Archivos de salida de tests
└── package.json
```

## Verificación con Herramientas Externas

```bash
# Verificar dimensiones y DPI con ImageMagick
identify -verbose output-phase5/production_file.png | grep -E "(Geometry|Resolution|Alpha)"

# Obtener hash SHA-256
shasum -a 256 output-phase5/production_file.png
```

## Licencia

ISC