# Ideas con base en la Biblia (24-12-2026)

**Para qué:** que «Qué dibujar» sirva con cualquier pasaje y que ni el Taller ni la IA inventen cosas que el texto no dice.

**Límite acordado (opción B, «con base»):** la idea se apoya en algo que el pasaje nombra; el dibujo puede exagerarlo (sombra de muerte → calavera), pero no se añaden personajes, animales ni hechos que no están.

**Lo que escribe la persona manda:** si pide un panda, su perro o una guitarra, eso siempre está autorizado y va de protagonista. La regla de no inventar solo limita lo que la IA o el Taller añadan por su cuenta. Sin pasaje, el Taller propone su idea dentro de escenas bíblicas donde cabe (`ESCENAS_PARA`), cada una con su versículo. A Dios, a Jesús y al Espíritu Santo no se les pone en una escena prestada.

**Origen a la vista:** cada sugerencia dice su versículo, «De tus bancos», «Motivo aprobado» o «Idea de la IA».

**Caminos vistos:** (1) solo texto, fiel pero seco; (2) IA libre, con fuerza pero inventa; (3) texto + IA + revisor. Elegido: 3, con 1 como respaldo sin clave.

**Partes**
- `datos/biblia/`: tres textos completos y sus licencias. Se cargan solo en marcas de fe y solo cuando hacen falta.
- `js/biblia.js`: entiende la cita o el tema, saca escenas del propio texto, revisa el respaldo de cada idea y da la guía al prompt.
- `js/ideas-dibujo.js`: junta lo anterior con los 36 pasajes trabajados a mano y con la IA.
- El prompt lleva el texto del pasaje como guía (no se imprime). Con «versículo literal» lleva además la RV1909 o la WEB para copiar sin errores.

**Fuera:** RV1960, NVI y demás versiones con dueño; imprimir la VBL; marcas laicas.

**Lo que el revisor no puede:** juzgar si la interpretación es correcta. Eso lo decide la persona.
