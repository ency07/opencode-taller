# Reglas fijas de diseño del Taller POD

Las decidió el dueño del proyecto. Ningún cambio puede romperlas; cada una tiene una prueba automática que la vigila.

1. **Mano del artista, siempre.** Todo lo que se dibuja (personas, animales, objetos, frases y letras, figuras abstractas, fondos, patrones, lo que sea) lleva la mano del artista, en todos los productos. Nada simple, flojo ni genérico.
   - «Auto» garantiza una mano distinta en cada diseño y la rota en cada generación. Si se elige una, se usa en los tres.
   - «Ilustrador de libro antiguo» solo sale si se elige a mano.
   - Dónde vive: `js/direccion-arte.js` (`MANOS`, `manosDelSet`) y `js/motor-nucleo.js` (`_reglaManoArtista`). Prueba: `tests/mano-artista-y-presets.test.js`.
2. **El concepto se dibuja, no se imprime.** Solo se imprime la frase escrita; si no hay, la IA propone una sola. Prueba: `tests/jesus-y-costeno.test.js`.
3. **Lo abstracto acompaña.** Toda idea abstracta lleva un protagonista concreto que se entiende sin leer. Prueba: `tests/abstracto-y-tamano.test.js`.
4. **Tamaño estándar** en las prendas salvo que se elija Pequeño o Grande. Prueba: la misma.
5. **Jesús** se dibuja como gráfico para ropa: de preferencia en silueta, con masas y peso; nunca estampita ni lámina de libro. Prueba: `tests/jesus-y-costeno.test.js`.
6. **La cita bíblica no se imprime**, salvo que se escriba en «Textos pequeños» o se elija el tono «Versículo literal corto + cita».
7. **Un preset cumple todo lo que promete** (jerarquía, composición, estilos, patrón) y lo que se fija a mano siempre gana. Prueba: `tests/mano-artista-y-presets.test.js`.
