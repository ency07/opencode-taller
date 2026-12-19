/* SEMILLAS de los generadores de bancos. Cada entrada es [español, inglés] para que ES y EN queden en paralelo.
   Edítalas con calma: lo que pongas aquí se combina solo, sin IA.
   Reglas de redacción:
   - PROT / ACC / EXT: sustantivos SIN artículo ("alce", "gorro de lana"), se leen bien después de "con".
   - DIV: empiezan con gerundio ("tocando guitarra").
   - INC: empiezan con preposición o participio ("atado por raíces a una silla vacía").
   - TIERNO: cosas que se dibujan suaves ("gorro de lana", "bufanda a rayas").
   - Gospel: solo símbolos bíblicos concretos y dibujables. Sin cruz gigante ni paloma (cliché), sin prosperidad mágica,
     decretos, ángeles como centro ni esoterismo. TODO lo gospel queda marcado «revisión doctrinal». */
'use strict';

const PROT = [
  ['alce', 'moose'], ['lobo', 'wolf'], ['zorro', 'fox'], ['oso', 'bear'], ['búho', 'owl'], ['ciervo', 'stag'],
  ['ballena', 'whale'], ['tiburón', 'shark'], ['tortuga', 'turtle'], ['kraken', 'kraken'], ['pulpo', 'octopus'],
  ['dragón', 'dragon'], ['gato', 'cat'], ['perro', 'dog'], ['conejo', 'rabbit'], ['cuervo', 'raven'], ['águila', 'eagle'],
  ['caballo', 'horse'], ['toro', 'bull'], ['mono', 'monkey'], ['rana', 'frog'], ['jirafa', 'giraffe'], ['elefante', 'elephant'],
  ['dinosaurio', 'dinosaur'], ['astronauta', 'astronaut'], ['robot', 'robot'], ['bombero', 'firefighter'], ['motociclista', 'biker'],
  ['carro clásico', 'classic car'], ['moto', 'motorcycle'], ['camión', 'truck'], ['bicicleta', 'bicycle'], ['barco', 'ship'],
  ['faro', 'lighthouse'], ['cohete', 'rocket'], ['locomotora', 'locomotive'], ['casa', 'house'], ['árbol', 'tree'],
  ['montaña', 'mountain'], ['reloj', 'clock'], ['llave', 'key'], ['cámara', 'camera'], ['calavera', 'skull'],
  ['serpiente', 'snake'], ['cangrejo', 'crab'], ['caracol', 'snail'], ['mariposa', 'butterfly'], ['abeja', 'bee'],
  ['inteligencia artificial', 'artificial intelligence'], ['computador', 'computer'], ['ave fénix', 'phoenix']
];
const ACC = [
  ['guitarra', 'guitar'], ['gorro de lana', 'wool beanie'], ['gafas de sol', 'sunglasses'], ['corona', 'crown'], ['casco', 'helmet'],
  ['bufanda', 'scarf'], ['sombrero', 'hat'], ['audífonos', 'headphones'], ['paraguas', 'umbrella'], ['mochila', 'backpack'],
  ['maleta', 'suitcase'], ['linterna', 'lantern'], ['bastón', 'cane'], ['capa', 'cape'], ['micrófono', 'microphone'],
  ['mapa', 'map'], ['brújula', 'compass'], ['taza de café', 'coffee cup'], ['libro abierto', 'open book'], ['skate', 'skateboard'],
  ['cámara de fotos', 'camera'], ['telescopio', 'telescope'], ['martillo', 'hammer'], ['reloj de bolsillo', 'pocket watch'],
  ['pandereta', 'tambourine'], ['acordeón', 'accordion'], ['tambor', 'drum'], ['antorcha', 'torch'], ['ancla', 'anchor'], ['llave vieja', 'old key']
];
const EXT = [
  ['flores', 'flowers'], ['mariposas', 'butterflies'], ['estrellas', 'stars'], ['humo', 'smoke'], ['plumas', 'feathers'],
  ['hojas', 'leaves'], ['luna', 'moon'], ['notas musicales', 'music notes'], ['llamas', 'flames'], ['gotas de lluvia', 'raindrops'],
  ['nubes', 'clouds'], ['ramas', 'branches'], ['luciérnagas', 'fireflies'], ['raíces', 'roots'], ['cintas', 'ribbons'],
  ['espinas', 'thorns'], ['grietas', 'cracks'], ['telarañas', 'cobwebs'], ['engranajes', 'gears'], ['olas', 'waves']
];
const TIERNO = [
  ['gorro de lana', 'wool beanie'], ['bufanda a rayas', 'striped scarf'], ['flores en la cabeza', 'flowers on its head'],
  ['un corazón diminuto', 'a tiny heart'], ['mariposas alrededor', 'butterflies around it'], ['una taza humeante', 'a steaming cup'],
  ['un globo atado', 'a tied balloon'], ['estrellitas', 'little stars'], ['una manta tejida', 'a knitted blanket'], ['un lazo', 'a bow'],
  ['un paraguas pequeño', 'a tiny umbrella'], ['un sombrero de paja', 'a straw hat'], ['una linterna de papel', 'a paper lantern'],
  ['hojitas en el pelo', 'tiny leaves in its fur'], ['una carta con sello', 'a sealed letter'], ['pantuflas', 'slippers'], ['una galleta', 'a cookie']
];
const DIV = [
  ['tocando guitarra', 'playing guitar'], ['patinando', 'skateboarding'], ['haciendo malabares con frutas', 'juggling fruit'],
  ['manejando una bicicleta diminuta', 'riding a tiny bicycle'], ['bailando con tacones', 'dancing in heels'],
  ['durmiendo sobre una nube', 'sleeping on a cloud'], ['surfeando una ola', 'surfing a wave'], ['comiéndose un helado gigante', 'eating a giant ice cream'],
  ['con un casco torcido', 'wearing a crooked helmet'], ['pescando con una caña de fideos', 'fishing with a noodle rod'],
  ['tomando café con el meñique en alto', 'sipping coffee with pinky up'], ['haciendo yoga', 'doing yoga'], ['cantando en una ducha', 'singing in the shower'],
  ['con corbata y sin pantalones', 'wearing a tie and no pants'], ['empujando un carrito de supermercado', 'pushing a shopping cart'],
  ['pidiendo la hora al revés', 'asking for the time upside down'], ['disfrazado de su propio dueño', 'dressed as its owner'],
  ['jugando dominó', 'playing dominoes'], ['de picnic en un tejado', 'having a picnic on a roof'], ['tocando el acordeón', 'playing the accordion']
];
const INC = [
  ['atad{o} por raíces a una silla vacía', 'tied by roots to an empty chair'], ['con un reloj derretido en el pecho', 'with a melting clock in its chest'],
  ['rodead{o} de espejos rotos', 'surrounded by broken mirrors'], ['con la jaula abierta y sin salir', 'with the cage open and not leaving'],
  ['con los ojos tapados por hojas secas', 'with eyes covered by dry leaves'], ['cargando su propia sombra', 'carrying its own shadow'],
  ['mirando una puerta que no se abre', 'staring at a door that will not open'], ['con una máscara que se cae a pedazos', 'with a mask falling apart'],
  ['con una luz encendida en el pecho', 'with a light burning in its chest'], ['creciendo desde una grieta', 'growing out of a crack'],
  ['sosteniendo una balanza inclinada', 'holding a tilted scale'], ['con las alas pesadas de ceniza', 'with wings heavy with ash'],
  ['con huellas que se alejan', 'with footprints leading away'], ['frente a una mesa servida para nadie', 'before a table set for no one'],
  ['con el mismo día repetido en un reloj roto', 'with the same day repeated on a broken clock'], ['con la boca cerrada con hilo dorado', 'with its mouth stitched with gold thread'],
  ['con una corona que le pesa', 'under a crown that weighs too much'], ['hundiéndose sin dejar de sonreír', 'sinking while still smiling'],
  ['dejando que {lo} olviden', 'letting itself be forgotten'], ['entre dos caminos sin elegir', 'between two roads, choosing neither']
];

/* GOSPEL (solo símbolos bíblicos dibujables). */
const G_PROT = [
  ['cordero', 'lamb'], ['león', 'lion'], ['olivo', 'olive tree'], ['vid', 'vine'], ['trigo', 'wheat'], ['pan partido', 'broken bread'],
  ['barca', 'fishing boat'], ['red de pesca', 'fishing net'], ['ancla', 'anchor'], ['lámpara de aceite', 'oil lamp'], ['pozo', 'well'],
  ['semilla', 'seed'], ['piedra', 'stone'], ['puerta estrecha', 'narrow door'], ['cayado de pastor', "shepherd's staff"], ['higuera', 'fig tree'],
  ['vasija de barro', 'clay jar'], ['mano abierta', 'open hand'], ['sandalias', 'sandals'], ['espigas', 'ears of wheat'], ['copa', 'cup'], ['llave', 'key'],
  ['burro', 'donkey'], ['gallo', 'rooster'], ['ballena', 'great fish'], ['faro', 'lighthouse'], ['escalera', 'ladder'], ['monte', 'mountain'], ['zarza ardiente', 'burning bush']
];
const G_ACC = [
  ['corona de espinas', 'crown of thorns'], ['cadena rota', 'broken chain'], ['llave', 'key'], ['sal', 'salt'], ['luz', 'light'], ['agua', 'water'],
  ['raíces', 'roots'], ['nube', 'cloud'], ['estrella', 'star'], ['aceite', 'oil'], ['manto', 'cloak'], ['sandalias', 'sandals'], ['vara florecida', 'blossoming rod'],
  ['pan', 'bread'], ['vino', 'wine'], ['espiga', 'ear of wheat'], ['clavos', 'nails'], ['velo rasgado', 'torn veil'], ['arco iris', 'rainbow'], ['semillas', 'seeds']
];
const G_TIERNO = [
  ['flores del campo', 'wildflowers'], ['una estrella pequeña', 'a small star'], ['hojas de olivo', 'olive leaves'], ['un lazo de lino', 'a linen ribbon'],
  ['gotas de rocío', 'dewdrops'], ['una luz tenue', 'a soft light'], ['espigas', 'wheat ears'], ['una manta de lana', 'a wool blanket']
];
const G_DIV = [
  ['saliendo del agua con cara de arrepentido', 'coming out of the water looking repentant'], ['con alforjas demasiado grandes', 'with oversized saddlebags'],
  ['cantando fuera de hora', 'crowing at the wrong hour'], ['trepado a una higuera', 'perched in a fig tree'], ['con sandalias de otro número', 'in sandals two sizes too big'],
  ['cargando más cestas de las que puede', 'carrying more baskets than it can hold']
];
const G_INC = [
  ['entre lobos y sin miedo', 'among wolves and unafraid'], ['agrietad{o} y aun así sosteniendo agua', 'cracked and still holding water'],
  ['frente a una mesa con una silla vacía', 'before a table with an empty chair'], ['con la cadena rota todavía colgando de la muñeca', 'with the broken chain still hanging from the wrist'],
  ['tras una puerta cerrada con luz filtrándose', 'behind a closed door with light seeping through'], ['pisad{o} y aun así creciendo', 'trampled and still growing'],
  ['con una sombra larga y una luz encendida', 'with a long shadow and a lit light'], ['junto a una piedra rodada y un sepulcro vacío', 'beside a rolled stone and an empty tomb'],
  ['con las manos vacías y abiertas', 'with empty open hands'], ['partid{o} para alimentar a muchos', 'broken to feed many'], ['dormid{o} en medio de la tormenta', 'asleep in the middle of the storm'],
  ['podad{o} hasta casi desaparecer', 'pruned until almost gone']
];

/* Protagonistas que pueden ACTUAR (tocar guitarra, llevar gorro, sonreír). Los demás son objetos o lugares. */
const VIVOS = ['alce', 'lobo', 'zorro', 'oso', 'búho', 'ciervo', 'ballena', 'tiburón', 'tortuga', 'kraken', 'pulpo', 'dragón', 'gato', 'perro', 'conejo', 'cuervo', 'águila',
  'caballo', 'toro', 'mono', 'rana', 'jirafa', 'elefante', 'dinosaurio', 'astronauta', 'robot', 'bombero', 'motociclista', 'serpiente', 'cangrejo', 'caracol', 'mariposa', 'abeja', 'ave fénix', 'calavera'];
const G_VIVOS = ['cordero', 'león', 'burro', 'gallo', 'ballena'];

/* GOSPEL: frases COMPLETAS (no se combinan al azar para no romper el sentido). Se reparten entre los 13 dominios. */
const G_INC_FULL = [
  ['cordero entre lobos, sin miedo', 'lamb among wolves, unafraid'], ['vasija de barro agrietada que aún sostiene agua', 'cracked clay jar that still holds water'],
  ['mesa servida con una silla vacía', 'set table with an empty chair'], ['cadena rota todavía colgando de la muñeca', 'broken chain still hanging from the wrist'],
  ['puerta cerrada con luz filtrándose por debajo', 'closed door with light seeping under it'], ['trigo pisado que sigue creciendo', 'trampled wheat that keeps growing'],
  ['sombra larga detrás de un faro encendido', 'long shadow behind a lit lighthouse'], ['piedra rodada frente a un sepulcro vacío', 'rolled stone before an empty tomb'],
  ['manos vacías y abiertas', 'empty open hands'], ['pan partido para alimentar a muchos', 'broken bread feeding many'], ['barca dormida en medio de la tormenta', 'boat asleep in the middle of the storm'],
  ['vid podada casi hasta la raíz', 'vine pruned almost to the root'], ['red de pesca rota y aun así llena', 'torn fishing net, still full'], ['pozo seco con una cuerda que todavía baja', 'dry well with a rope still going down'],
  ['lámpara encendida en una habitación sin ventanas', 'lit lamp in a windowless room'], ['sandalias gastadas frente a un camino sin fin', 'worn sandals before an endless road'],
  ['semilla enterrada que nadie ve', 'buried seed no one sees'], ['higuera sin fruto que aún recibe cuidado', 'fruitless fig tree still being tended'], ['velo rasgado de arriba abajo', 'veil torn from top to bottom'],
  ['escalera apoyada en la nada', 'ladder leaning on nothing'], ['cayado de pastor entre ovejas que no lo siguen', "shepherd's staff among sheep that do not follow"], ['copa llena frente a una mano temblorosa', 'full cup before a trembling hand'],
  ['llave oxidada en una puerta que ya estaba abierta', 'rusty key in a door that was already open'], ['espigas dobladas por el peso del grano', 'wheat bent by the weight of grain'], ['ancla hundida en un mar sin orilla', 'anchor sunk in a shoreless sea'],
  ['zarza que arde y no se consume', 'bush that burns and is not consumed'], ['gallo callado al amanecer', 'rooster silent at dawn'], ['olivo viejo con un solo brote verde', 'old olive tree with one green shoot']
];
const G_DIV_FULL = [
  ['burro con alforjas demasiado grandes', 'donkey with oversized saddlebags'], ['gallo cantando fuera de hora', 'rooster crowing at the wrong hour'], ['Jonás saliendo del pez con cara de arrepentido', 'Jonah coming out of the fish looking repentant'],
  ['Zaqueo trepado a una higuera con las piernas colgando', 'Zacchaeus up a sycamore tree with dangling legs'], ['sandalias de otro número en un camino polvoriento', 'oversized sandals on a dusty road'],
  ['pescador con la red llena y la barca hundiéndose', 'fisherman with a full net and a sinking boat'], ['cordero con cara de saber más de lo que dice', 'lamb looking like it knows more than it says'],
  ['ballena con cara de culpa y una barca sin tripulante', 'whale looking guilty beside an empty boat'], ['pastor contando ovejas y perdiendo la cuenta', 'shepherd counting sheep and losing count'],
  ['burrito sonriente cargando a su pasajero', 'smiling little donkey carrying its passenger'], ['trigo bailando al viento con sombrero', 'wheat dancing in the wind wearing a hat'], ['leones durmiendo mansos junto a un hombre', 'lions sleeping calmly beside a man'],
  ['barca con una sola vela y diez remos', 'boat with one sail and ten oars'], ['rama de olivo sola sobre una barca vacía', 'lone olive branch on an empty boat']
];

module.exports = { G_INC_FULL, G_DIV_FULL, VIVOS, G_VIVOS, PROT, ACC, EXT, TIERNO, DIV, INC, G_PROT, G_ACC, G_TIERNO, G_DIV, G_INC };
