'use strict';

/* BANCO LAICO «MITOS Y LEYENDAS» (mercados no cristianos): criaturas y fauna simbólica de cultura universal, tratadas con
   misterio y no con terror. Cada entrada: es (el motivo), dibujable (protagonista completo + elementos ligados por un verbo),
   lectura (la segunda lectura, que NO se escribe en el arte). Solo inspiración: el motor no lo inserta por su cuenta;
   el usuario lo elige con el botón «Sugerir del banco» o lo escribe en el concepto. No incluye folclor con carga ocultista. */
const BANCO_MITOS = [
  { es: 'Caravela en tormenta', dibujable: 'caravela entera con las velas rotas, olas enormes que la levantan, una linterna encendida en el mástil y cuerdas tensas que la sujetan', lectura: 'seguir adelante en la tormenta' },
  { es: 'Duende guardián del bosque', dibujable: 'duende entero con sombrero de hongo, una linterna que alumbra el sendero, raíces que lo abrazan y un zorro que lo acompaña', lectura: 'cuidar lo pequeño' },
  { es: 'Serpiente y bastón', dibujable: 'serpiente completa enroscada en un bastón de madera, hojas de olivo que nacen del bastón y una paloma posada en la punta', lectura: 'prudencia y sencillez' },
  { es: 'Sirena con ancla', dibujable: 'sirena entera abrazando un ancla antigua, cadenas rotas a sus pies, burbujas que suben y una concha abierta con luz', lectura: 'firmeza en lo profundo' },
  { es: 'Faro y barco fantasma', dibujable: 'faro alto encendido, un barco fantasma que se disuelve en la niebla, olas que rompen en la roca y gaviotas que cruzan el haz de luz', lectura: 'la luz guía a casa' },
  { es: 'Dragón dormido que guarda un pueblo', dibujable: 'dragón entero dormido alrededor de un pueblo pequeño, su cola como muralla, una llama tenue en su nariz y campanas colgadas de sus cuernos', lectura: 'fuerza que protege' },
  { es: 'Fénix que renace', dibujable: 'fénix completo con las alas abiertas, brasas que caen de las plumas, ramas secas que reverdecen en su base y una grieta de luz en el suelo', lectura: 'volver a empezar' },
  { es: 'Grifo sobre una roca', dibujable: 'grifo entero con garras sobre una roca agrietada, plumas de águila y cola de león, una llave antigua colgando del pico', lectura: 'vigilancia y valentía' },
  { es: 'Búho entre libros', dibujable: 'búho completo posado sobre una pila de libros, una vela que gotea, polillas que vuelan alrededor y una llave en la garra', lectura: 'sabiduría paciente' },
  { es: 'Zorro con linterna', dibujable: 'zorro entero que lleva una linterna en la boca, huellas que se iluminan en el camino, hojas que caen y un puente de madera al fondo', lectura: 'ingenio en la oscuridad' },
  { es: 'Kraken que sostiene un barco', dibujable: 'tentáculos enormes que levantan un velero sin romperlo, olas que se abren, una brújula que flota y un sol bajo entre nubes', lectura: 'lo temido que resulta protector' },
  { es: 'Lobo y luna', dibujable: 'lobo entero aullando sobre una roca, la luna detrás de su cabeza, pasto que se mueve con el viento y una cuerda rota en su pata', lectura: 'libertad' },
  { es: 'Ciervo con astas de ramas', dibujable: 'ciervo completo con astas hechas de ramas y brotes, un río a sus pies, pájaros posados en las astas y raíces que salen de sus pezuñas', lectura: 'sed y renovación' },
  { es: 'Gigante de piedra dormido', dibujable: 'gigante de piedra entero dormido como si fuera una colina, árboles que crecen en su espalda, una casa pequeña en su hombro y un pájaro que anida en su mano', lectura: 'paz bajo lo enorme' },
  { es: 'Unicornio entre la niebla', dibujable: 'unicornio entero con el cuerno encendido, niebla que se abre a su paso, flores que brotan en sus huellas y un arroyo que lo refleja', lectura: 'pureza que abre camino' },
  { es: 'Cuervo con llave', dibujable: 'cuervo completo con una llave antigua en el pico, una puerta de madera entreabierta, hojas secas y una luz que sale por la rendija', lectura: 'lo que abre la puerta' }
];

function _hashMitos(s) { let h = 0; s = String(s || ''); for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
function getMitosMotivos(n, seed) {
  const total = Math.min(Math.max(parseInt(n, 10) || 3, 1), BANCO_MITOS.length);
  const paso = Math.max(1, Math.floor(BANCO_MITOS.length / total));
  const ini = _hashMitos(seed) % BANCO_MITOS.length;
  const res = [];
  for (let i = 0; i < total; i++) res.push(BANCO_MITOS[(ini + i * paso) % BANCO_MITOS.length]);
  return res;
}
if (typeof window !== 'undefined') { window.BANCO_MITOS = BANCO_MITOS; window.getMitosMotivos = getMitosMotivos; }
if (typeof module !== 'undefined' && module.exports) module.exports = { BANCO_MITOS, getMitosMotivos };
