# Textos bíblicos del Taller

| Archivo | Versión | Licencia | Fuente |
|---|---|---|---|
| `vbl.json` | Versión Biblia Libre (español actual) | CC BY-SA 4.0 — © 2018-2022 Jonathan Gallagher y Shelly Barrios de Avila | https://ebible.org/details.php?id=spavbl |
| `web.json` | World English Bible | Dominio público | https://ebible.org/details.php?id=engwebp |
| `rv1909.json` | Reina-Valera 1909 | Dominio público | https://github.com/scrollmapper/bible_databases |

- `vbl.json` conserva la licencia CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es). Cambios hechos: solo formato (se quitaron notas y títulos); ninguna palabra. Los autores no respaldan este uso.
- `rv1909.json`: solo se modernizó la ortografía (á → a, fué → fue) y se quitaron los títulos de los salmos.
- Los tres salen de `scripts/construir-biblia.py`.
- **Para imprimir un versículo literal** se usan únicamente RV1909 y World English Bible (dominio público). La VBL solo sirve de guía para dibujar.
- **No añadir RV1960, NVI, LBLA, NTV ni otras con dueño:** el repositorio es público y exigen licencia.
