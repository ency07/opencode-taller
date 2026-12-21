'use strict';

/* BANCO DE MOTIVOS DE DISPLATE por género de lámina (ids = DISPLATE_GENEROS).
   Cada entrada: es / en / tags. Son ESCENAS completas de lámina (sujeto + luz + hora), no frases.
   Origen: lote generado por una IA económica, filtrado (sin marcas ni personajes con derechos, sin
   duplicados casi idénticos). Solo inspiración para elegir o variar el motivo: el motor NO lo
   inserta en el prompt por su cuenta. fantasia_oscura: lote escrito a mano por Claude (35 escenas, un solo acento de color). */
const DISPLATE_BANCO = {
 "fantasia_oscura": [
  {
   "es": "Guerrero diminuto con farol ante un dragón dormido del tamaño de una montaña, niebla ámbar",
   "en": "A tiny warrior with a lantern before a sleeping dragon the size of a mountain, amber fog",
   "tags": [
    "dragón",
    "escala",
    "farol"
   ]
  },
  {
   "es": "Ruinas de una catedral titánica cubiertas de raíces, una sola figura sube la escalinata",
   "en": "Ruins of a titanic cathedral wrapped in roots, a lone figure climbs the stairway",
   "tags": [
    "ruinas",
    "raíces",
    "escalinata"
   ]
  },
  {
   "es": "Trono de piedra vacío en un salón colosal, rayo de luz carmesí desde una grieta del techo",
   "en": "An empty stone throne in a colossal hall, a crimson shaft of light through a crack in the ceiling",
   "tags": [
    "trono",
    "salón",
    "luz"
   ]
  },
  {
   "es": "Caballero arrodillado ante un coloso de piedra que respira entre la bruma",
   "en": "A knight kneeling before a stone colossus breathing in the mist",
   "tags": [
    "caballero",
    "coloso",
    "bruma"
   ]
  },
  {
   "es": "Bosque petrificado con árboles como columnas y un ciervo gigante de astas negras al fondo",
   "en": "A petrified forest with trees like columns and a giant stag with black antlers in the distance",
   "tags": [
    "bosque",
    "ciervo",
    "columnas"
   ]
  },
  {
   "es": "Puente de piedra suspendido sobre un abismo de niebla, un viajero cruza hacia una torre rota",
   "en": "A stone bridge hanging over an abyss of fog, a traveler crosses toward a broken tower",
   "tags": [
    "puente",
    "abismo",
    "torre"
   ]
  },
  {
   "es": "Serpiente marina gigante enroscada alrededor de un faro en ruinas bajo tormenta verde ácido",
   "en": "A giant sea serpent coiled around a ruined lighthouse under an acid-green storm",
   "tags": [
    "serpiente",
    "faro",
    "tormenta"
   ]
  },
  {
   "es": "Ciudad en ruinas al pie de una criatura alada colosal posada sobre una torre",
   "en": "A ruined city at the foot of a colossal winged creature perched on a tower",
   "tags": [
    "ciudad",
    "criatura alada",
    "torre"
   ]
  },
  {
   "es": "Mago encapuchado con báculo encendido frente a un portal de piedra agrietado",
   "en": "A hooded mage with a lit staff before a cracked stone portal",
   "tags": [
    "mago",
    "báculo",
    "portal"
   ]
  },
  {
   "es": "Cementerio de armaduras gigantes hundidas en un pantano, una luciérnaga ámbar guía a un peregrino",
   "en": "A graveyard of giant armors sunk in a swamp, an amber firefly guides a pilgrim",
   "tags": [
    "armaduras",
    "pantano",
    "peregrino"
   ]
  },
  {
   "es": "Lobo colosal de pelaje de ceniza aullando sobre un acantilado, guerrera diminuta a sus pies",
   "en": "A colossal ash-furred wolf howling on a cliff, a tiny female warrior at its feet",
   "tags": [
    "lobo",
    "acantilado",
    "guerrera"
   ]
  },
  {
   "es": "Biblioteca en ruinas con estantes altos como montañas y un lector solitario con vela",
   "en": "A ruined library with shelves tall as mountains and a lone reader with a candle",
   "tags": [
    "biblioteca",
    "estantes",
    "vela"
   ]
  },
  {
   "es": "Reino caído bajo un cielo de ceniza, estandartes rasgados ondean sobre una muralla rota",
   "en": "A fallen kingdom under an ashen sky, torn banners wave over a broken wall",
   "tags": [
    "reino",
    "muralla",
    "estandartes"
   ]
  },
  {
   "es": "Gigante de roca dormido que forma una colina, con aldeanos diminutos y casas en su espalda",
   "en": "A sleeping rock giant that forms a hill, with tiny villagers and houses on its back",
   "tags": [
    "gigante",
    "colina",
    "aldea"
   ]
  },
  {
   "es": "Dragón de hueso sobrevolando un valle de niebla, un arquero mira desde una roca",
   "en": "A bone dragon flying over a fog valley, an archer watches from a rock",
   "tags": [
    "dragón",
    "valle",
    "arquero"
   ]
  },
  {
   "es": "Torre negra rodeada de cuervos al atardecer, un único ventanal encendido en verde ácido",
   "en": "A black tower surrounded by crows at dusk, a single window glowing acid green",
   "tags": [
    "torre",
    "cuervos",
    "atardecer"
   ]
  },
  {
   "es": "Ermitaño con capa y farol atraviesa un desfiladero entre dos titanes de piedra",
   "en": "A hermit in a cloak with a lantern crosses a gorge between two stone titans",
   "tags": [
    "ermitaño",
    "desfiladero",
    "titanes"
   ]
  },
  {
   "es": "Árbol colosal muerto con una corona de raíces y un caballo solitario a sus pies",
   "en": "A colossal dead tree with a crown of roots and a lone horse at its feet",
   "tags": [
    "árbol",
    "raíces",
    "caballo"
   ]
  },
  {
   "es": "Kraken de tentáculos como torres emergiendo de un mar negro ante un barco diminuto",
   "en": "A kraken with tentacles like towers rising from a black sea before a tiny ship",
   "tags": [
    "kraken",
    "barco",
    "mar"
   ]
  },
  {
   "es": "Cazador con capa al borde de un cráter donde duerme una bestia de escamas carmesí",
   "en": "A hunter in a cape at the edge of a crater where a crimson-scaled beast sleeps",
   "tags": [
    "cazador",
    "cráter",
    "bestia"
   ]
  },
  {
   "es": "Escalera infinita tallada en una montaña, una figura sube hacia una puerta de luz ámbar",
   "en": "An endless staircase carved into a mountain, a figure climbs toward an amber door of light",
   "tags": [
    "escalera",
    "montaña",
    "puerta"
   ]
  },
  {
   "es": "Espada clavada en la mano de una estatua gigante derrumbada entre la niebla",
   "en": "A sword stuck in the hand of a giant fallen statue amid the mist",
   "tags": [
    "espada",
    "estatua",
    "niebla"
   ]
  },
  {
   "es": "Gárgola colosal con alas de piedra sobre una ciudad dormida bajo luna pálida",
   "en": "A colossal gargoyle with stone wings above a sleeping city under a pale moon",
   "tags": [
    "gárgola",
    "ciudad",
    "luna"
   ]
  },
  {
   "es": "Viajera con un farol cruza un lago de espejo negro donde se refleja un castillo invertido",
   "en": "A traveler with a lantern crosses a black mirror lake reflecting an inverted castle",
   "tags": [
    "viajera",
    "lago",
    "castillo"
   ]
  },
  {
   "es": "Ciervo de cuernos de ramas ardientes entre ruinas cubiertas de musgo al amanecer",
   "en": "A stag with antlers of burning branches among moss-covered ruins at dawn",
   "tags": [
    "ciervo",
    "ruinas",
    "amanecer"
   ]
  },
  {
   "es": "Titán encadenado a un acantilado, olas gigantes y un bote diminuto acercándose",
   "en": "A titan chained to a cliff, giant waves and a tiny boat approaching",
   "tags": [
    "titán",
    "cadenas",
    "bote"
   ]
  },
  {
   "es": "Mercader con carreta atraviesa un páramo bajo un esqueleto de dragón gigante",
   "en": "A merchant with a cart crosses a wasteland beneath a giant dragon skeleton",
   "tags": [
    "mercader",
    "páramo",
    "esqueleto"
   ]
  },
  {
   "es": "Puerta de bronce enorme entreabierta en un muro de roca, luz carmesí y un caballero que la observa",
   "en": "An enormous bronze door ajar in a rock wall, crimson light and a knight watching it",
   "tags": [
    "puerta",
    "muro",
    "caballero"
   ]
  },
  {
   "es": "Bruja de la niebla con farol caminando entre troncos gigantes de un bosque dormido",
   "en": "A mist witch with a lantern walking among giant trunks of a sleeping forest",
   "tags": [
    "bruja",
    "bosque",
    "niebla"
   ]
  },
  {
   "es": "Águila colosal de plumas de ceniza sobre picos nevados con un jinete diminuto",
   "en": "A colossal ash-feathered eagle above snowy peaks with a tiny rider",
   "tags": [
    "águila",
    "picos",
    "jinete"
   ]
  },
  {
   "es": "Monasterio en la cima de una columna de roca entre nubes, un monje sube por una cuerda",
   "en": "A monastery atop a rock column among clouds, a monk climbs a rope",
   "tags": [
    "monasterio",
    "columna",
    "monje"
   ]
  },
  {
   "es": "Mar de espadas clavadas en un campo de batalla antiguo bajo un cielo verde ácido",
   "en": "A sea of swords planted in an ancient battlefield under an acid-green sky",
   "tags": [
    "espadas",
    "batalla",
    "cielo"
   ]
  },
  {
   "es": "Búho gigante de ojos ámbar posado en una torre derruida, un explorador lo mira desde abajo",
   "en": "A giant amber-eyed owl perched on a crumbled tower, an explorer looks up from below",
   "tags": [
    "búho",
    "torre",
    "explorador"
   ]
  },
  {
   "es": "Gigante de hielo dormido bajo una aurora, un trineo diminuto cruza su sombra",
   "en": "A sleeping ice giant beneath an aurora, a tiny sled crosses its shadow",
   "tags": [
    "gigante",
    "hielo",
    "aurora"
   ]
  },
  {
   "es": "Guardián de piedra con escudo agrietado ante un valle de niebla carmesí",
   "en": "A stone guardian with a cracked shield before a crimson fog valley",
   "tags": [
    "guardián",
    "escudo",
    "valle"
   ]
  }
 ],
 "cosmico": [
  {
   "es": "Planeta azul ceñido por anillo de hielo sobre océano de nubes al alba",
   "en": "A blue planet encircled by an ice ring above a sea of clouds at dawn",
   "tags": [
    "planeta",
    "anillo",
    "amanecer"
   ]
  },
  {
   "es": "Luna dorada con anillos finos flota sobre cráter lunar en crepúsculo violeta",
   "en": "A golden moon with thin rings floats above a lunar crater in violet twilight",
   "tags": [
    "luna",
    "anillo",
    "crepúsculo"
   ]
  },
  {
   "es": "Planeta enano gris con anillo de escombros flota ante estrella lejana",
   "en": "A gray dwarf planet with a debris ring floats before a distant star",
   "tags": [
    "planeta",
    "escombros",
    "estrella"
   ]
  },
  {
   "es": "Satélite helado exhibe un anillo delgado mientras orbita un gigante azul",
   "en": "An icy satellite displays a slender ring while orbiting a blue giant",
   "tags": [
    "satélite",
    "anillo",
    "órbita"
   ]
  },
  {
   "es": "Mundo oceánico con anillo luminoso refleja luz sobre nubes nocturnas",
   "en": "An ocean world with a luminous ring reflects light over nighttime clouds",
   "tags": [
    "océano",
    "anillo",
    "noche"
   ]
  },
  {
   "es": "Espiral galáctica luminosa gira sobre campo de estrellas azules en silencio profundo",
   "en": "A luminous spiral galaxy spins above a field of blue stars in deep silence",
   "tags": [
    "galaxia",
    "estrellas",
    "silencio"
   ]
  },
  {
   "es": "Nebulosa rosa en forma de pétalo rodea una estrella recién nacida sobre fondo negro",
   "en": "A rose nebula shaped like a petal surrounds a newborn star against black space",
   "tags": [
    "nebulosa",
    "estrella",
    "negro"
   ]
  },
  {
   "es": "Columna de polvo dorado se eleva dentro de nebulosa verde ante cúmulo estelar lejano",
   "en": "A golden dust column rises inside a green nebula before a distant star cluster",
   "tags": [
    "polvo",
    "nebulosa",
    "cúmulo"
   ]
  },
  {
   "es": "Galaxia elíptica pálida flota sola en un océano de estrellas diminutas",
   "en": "A pale elliptical galaxy floats alone in an ocean of tiny stars",
   "tags": [
    "galaxia",
    "estrellas",
    "escala"
   ]
  },
  {
   "es": "Nebulosa anular turquesa brilla alrededor de una estrella moribunda sobre cielo profundo",
   "en": "A turquoise ring nebula glows around a dying star in deep space",
   "tags": [
    "nebulosa",
    "anillo",
    "turquesa"
   ]
  },
  {
   "es": "Astronauta diminuto camina sobre llanura de sal rosada bajo dos soles gemelos",
   "en": "A tiny astronaut walks across a pink salt plain under twin suns",
   "tags": [
    "astronauta",
    "escala",
    "desierto"
   ]
  },
  {
   "es": "Figura astronauta minúscula contempla cascada de hielo en cañón marciano al atardecer",
   "en": "A minuscule astronaut figure watches an ice waterfall in a Martian canyon at dusk",
   "tags": [
    "astronauta",
    "hielo",
    "cañón"
   ]
  },
  {
   "es": "Pequeño astronauta flota ante un monolito de cristal gigante sobre arena lunar",
   "en": "A small astronaut floats before a giant crystal monolith above lunar sand",
   "tags": [
    "astronauta",
    "cristal",
    "luna"
   ]
  },
  {
   "es": "Astronauta diminuto asciende una duna negra hacia un faro de luz azul",
   "en": "A tiny astronaut climbs a black dune toward a blue light beacon",
   "tags": [
    "astronauta",
    "duna",
    "luz"
   ]
  },
  {
   "es": "Silueta de astronauta mínimo observa un estanque líquido brillante dentro de cueva helada",
   "en": "The silhouette of a tiny astronaut watches a bright liquid pool inside an ice cave",
   "tags": [
    "astronauta",
    "cueva",
    "estanque"
   ]
  },
  {
   "es": "Portal circular de luz ámbar se abre sobre desierto de ceniza bajo cielo estrellado",
   "en": "A circular amber light portal opens over an ash desert under a starry sky",
   "tags": [
    "portal",
    "luz",
    "desierto"
   ]
  },
  {
   "es": "Puerta monolítica azul brilla en el centro de un bosque petrificado nocturno",
   "en": "A blue monolithic door glows in the center of a petrified forest at night",
   "tags": [
    "puerta",
    "bosque",
    "noche"
   ]
  },
  {
   "es": "Arco de energía violeta flota sobre océano tranquilo frente a luna creciente",
   "en": "A violet energy arch floats above a calm ocean before a crescent moon",
   "tags": [
    "arco",
    "océano",
    "luna"
   ]
  },
  {
   "es": "Umbral de cristal luminoso se alza entre ruinas de una ciudad flotante",
   "en": "A luminous crystal threshold rises among ruins of a floating city",
   "tags": [
    "umbral",
    "cristal",
    "ruinas"
   ]
  },
  {
   "es": "Portal esférico plateado refleja galaxias distantes sobre plataforma de piedra antigua",
   "en": "A silver spherical portal reflects distant galaxies above an ancient stone platform",
   "tags": [
    "portal",
    "galaxias",
    "piedra"
   ]
  },
  {
   "es": "Nave triangular diminuta cruza un cielo violeta sobre montañas de hielo",
   "en": "A tiny triangular ship crosses a violet sky above ice mountains",
   "tags": [
    "nave",
    "hielo",
    "cielo"
   ]
  },
  {
   "es": "Estación orbital con forma de flor gira lejos sobre un planeta desértico iluminado",
   "en": "A flower-shaped orbital station turns far above an illuminated desert planet",
   "tags": [
    "estación",
    "flor",
    "planeta"
   ]
  },
  {
   "es": "Crucero estelar alargado se aleja hacia una nebulosa anaranjada entre estrellas",
   "en": "An elongated starship drifts away toward an orange nebula among stars",
   "tags": [
    "nave",
    "nebulosa",
    "estrellas"
   ]
  },
  {
   "es": "Refinería espacial de anillos múltiples flota pequeña ante un sol blanco",
   "en": "A multi-ring space refinery floats small before a white sun",
   "tags": [
    "refinería",
    "anillos",
    "sol"
   ]
  },
  {
   "es": "Velero solar de alas translúcidas navega lejos sobre un mar de nubes",
   "en": "A solar sail vessel with translucent wings sails far above a sea of clouds",
   "tags": [
    "velero",
    "nubes",
    "escala"
   ]
  },
  {
   "es": "Eclipse solar anular corona un horizonte oceánico bajo cielo turquesa",
   "en": "An annular solar eclipse crowns an ocean horizon under a turquoise sky",
   "tags": [
    "eclipse",
    "océano",
    "turquesa"
   ]
  },
  {
   "es": "Aurora verde serpentea sobre montañas nevadas bajo cielo estrellado",
   "en": "A green aurora winds over snowy mountains beneath a starry sky",
   "tags": [
    "aurora",
    "montañas",
    "noche"
   ]
  },
  {
   "es": "Eclipse lunar carmesí se refleja en un lago salado rodeado de dunas",
   "en": "A crimson lunar eclipse reflects in a salt lake surrounded by dunes",
   "tags": [
    "eclipse",
    "lago",
    "dunas"
   ]
  },
  {
   "es": "Aurora azul ondula sobre un planeta oceánico visto desde órbita baja",
   "en": "A blue aurora ripples over an ocean planet seen from low orbit",
   "tags": [
    "aurora",
    "planeta",
    "órbita"
   ]
  },
  {
   "es": "Eclipse total corona un desierto rojo con halo solar brillante",
   "en": "A total eclipse crowns a red desert with a brilliant solar halo",
   "tags": [
    "eclipse",
    "desierto",
    "halo"
   ]
  }
 ],
 "humor_surreal": [
  {
   "es": "Búho con monóculo severo posado sobre reloj de pie antiguo en habitación verde musgo",
   "en": "Severe owl in a monocle perched on an antique grandfather clock in a moss-green room",
   "tags": [
    "búho",
    "monóculo",
    "reloj",
    "verde"
   ]
  },
  {
   "es": "Cangrejo mayordomo con corbatín sostiene bandeja de plata en playa crepuscular",
   "en": "Butler crab in a bow tie holds a silver tray on a twilight beach",
   "tags": [
    "cangrejo",
    "mayordomo",
    "playa",
    "crepúsculo"
   ]
  },
  {
   "es": "Erizo notario con gafas redondas apoya patita sobre pergamino sellado en despacho nocturno",
   "en": "Notary hedgehog in round glasses rests a paw on a sealed parchment in a nighttime office",
   "tags": [
    "erizo",
    "notario",
    "pergamino",
    "noche"
   ]
  },
  {
   "es": "Loro contador con chaleco examina reloj de bolsillo bajo lámpara de biblioteca",
   "en": "Accountant parrot in a vest examines a pocket watch under a library lamp",
   "tags": [
    "loro",
    "contador",
    "biblioteca",
    "lámpara"
   ]
  },
  {
   "es": "Nutria capitana con gorra mira horizonte desde proa de bote en niebla azul",
   "en": "Captain otter in a cap gazes at the horizon from a boat bow in blue fog",
   "tags": [
    "nutria",
    "capitana",
    "bote",
    "niebla"
   ]
  },
  {
   "es": "Tetera de hierro con brazos cortos barre migas en cocina amarilla al amanecer",
   "en": "Iron teapot with short arms sweeps crumbs in a yellow kitchen at dawn",
   "tags": [
    "tetera",
    "cocina",
    "amanecer",
    "migas"
   ]
  },
  {
   "es": "Silla de madera con zapatillas camina sola por pasillo azul de noche",
   "en": "Wooden chair in slippers walks alone down a blue hallway at night",
   "tags": [
    "silla",
    "pasillo",
    "noche",
    "zapatillas"
   ]
  },
  {
   "es": "Lámpara de mesa con guantes sostiene carta doblada en escritorio gris lluvioso",
   "en": "Desk lamp in gloves holds a folded letter on a rainy gray desk",
   "tags": [
    "lámpara",
    "carta",
    "escritorio",
    "lluvia"
   ]
  },
  {
   "es": "Reloj despertador con bufanda corre por acera otoñal entre hojas secas",
   "en": "Alarm clock in a scarf runs along an autumn sidewalk among dry leaves",
   "tags": [
    "reloj",
    "otoño",
    "acera",
    "bufanda"
   ]
  },
  {
   "es": "Cuchara de plata con botas sube escalera de biblioteca en penumbra cálida",
   "en": "Silver spoon in boots climbs a library ladder in warm gloom",
   "tags": [
    "cuchara",
    "biblioteca",
    "escalera",
    "penumbra"
   ]
  },
  {
   "es": "Murciélago bebé con capa diminuta duerme colgado de farol en callejón violeta",
   "en": "Baby bat in a tiny cape sleeps hanging from a streetlamp in a violet alley",
   "tags": [
    "murciélago",
    "farol",
    "callejón",
    "violeta"
   ]
  },
  {
   "es": "Gato momia bebé con cascabel flota sobre tejado bajo luna miel",
   "en": "Baby mummy cat with a bell floats above a rooftop under a honey moon",
   "tags": [
    "gato",
    "momia",
    "tejado",
    "luna"
   ]
  },
  {
   "es": "Cuervo de peluche con ojos de botón vigila cementerio en tarde rosada",
   "en": "Plush raven with button eyes watches over a cemetery in a pink afternoon",
   "tags": [
    "cuervo",
    "peluche",
    "cementerio",
    "tarde"
   ]
  },
  {
   "es": "Gárgola pequeña con bufanda sostiene paraguas rojo bajo lluvia turquesa",
   "en": "Tiny gargoyle in a scarf holds a red umbrella under turquoise rain",
   "tags": [
    "gárgola",
    "paraguas",
    "lluvia",
    "turquesa"
   ]
  },
  {
   "es": "Duende con gorro de lana riega cactus en balcón nocturno",
   "en": "Goblin in a wool hat waters a cactus on a nighttime balcony",
   "tags": [
    "duende",
    "cactus",
    "balcón",
    "noche"
   ]
  },
  {
   "es": "Pulpo oficinista con corbata ordena clips sobre escritorio gris al mediodía",
   "en": "Office octopus in a tie sorts paper clips on a gray desk at noon",
   "tags": [
    "pulpo",
    "oficina",
    "clips",
    "mediodía"
   ]
  },
  {
   "es": "Rana chef con gorro alto bate sopa azul en cocina de azulejos blancos",
   "en": "Chef frog in a tall hat stirs blue soup in a white-tiled kitchen",
   "tags": [
    "rana",
    "cocina",
    "sopa",
    "azulejos"
   ]
  },
  {
   "es": "Caracol mensajero con maletín cruza sala de reuniones en silencio fluorescente",
   "en": "Messenger snail with a briefcase crosses a meeting room in fluorescent silence",
   "tags": [
    "caracol",
    "reunión",
    "maletín",
    "fluorescente"
   ]
  },
  {
   "es": "Hormiga gerente con auriculares revisa gráfica de tarta en cubículo nocturno",
   "en": "Manager ant in headphones checks a pie chart in a nighttime cubicle",
   "tags": [
    "hormiga",
    "cubículo",
    "gráfica",
    "noche"
   ]
  },
  {
   "es": "Pingüino barista con delantal sirve café humeante en mostrador de mármol rosado",
   "en": "Barista penguin in an apron serves steaming coffee at a pink marble counter",
   "tags": [
    "pingüino",
    "café",
    "mostrador",
    "mármol"
   ]
  },
  {
   "es": "Calavera jardinera con sombrero de paja riega margaritas en invernadero luminoso",
   "en": "Gardener skull in a straw hat waters daisies in a luminous greenhouse",
   "tags": [
    "calavera",
    "jardín",
    "invernadero",
    "margaritas"
   ]
  },
  {
   "es": "Fantasma chef con cucharón prueba sopa de estrellas en cocina celeste",
   "en": "Chef ghost with a ladle tastes star soup in a celestial kitchen",
   "tags": [
    "fantasma",
    "cocina",
    "sopa",
    "estrellas"
   ]
  },
  {
   "es": "Calavera músico con lazo toca violín diminuto en bosque neblinoso",
   "en": "Musician skull in a bow tie plays a tiny violin in a misty forest",
   "tags": [
    "calavera",
    "violín",
    "bosque",
    "niebla"
   ]
  },
  {
   "es": "Fantasma bebé con osito de peluche flota sobre cuna de nubes crepusculares",
   "en": "Baby ghost with a teddy bear floats above a crib of twilight clouds",
   "tags": [
    "fantasma",
    "bebé",
    "cuna",
    "nubes"
   ]
  },
  {
   "es": "Esqueleto bebé con pijama de estrellas sostiene globo lunar en habitación azul",
   "en": "Baby skeleton in star pajamas holds a moon balloon in a blue room",
   "tags": [
    "esqueleto",
    "globo",
    "pijama",
    "azul"
   ]
  },
  {
   "es": "Gato blanco con capa real observa trono vacío en salón de terciopelo rojo",
   "en": "White cat in a royal cape watches an empty throne in a red velvet hall",
   "tags": [
    "gato",
    "trono",
    "terciopelo",
    "salón"
   ]
  },
  {
   "es": "Perro basset con toga sostiene balanza dorada en tribunal de madera oscura",
   "en": "Basset hound in a robe holds golden scales in a dark wooden courtroom",
   "tags": [
    "perro",
    "tribunal",
    "balanza",
    "toga"
   ]
  },
  {
   "es": "Conejo gris con velo negro llora junto a zanahoria gigante en jardín crepuscular",
   "en": "Gray rabbit in a black veil weeps beside a giant carrot in a twilight garden",
   "tags": [
    "conejo",
    "velo",
    "zanahoria",
    "jardín"
   ]
  },
  {
   "es": "Hurón poeta con pañuelo recita a luna sobre tejado de pizarra",
   "en": "Poet ferret in a scarf recites to the moon on a slate rooftop",
   "tags": [
    "hurón",
    "poeta",
    "tejado",
    "luna"
   ]
  },
  {
   "es": "Hámster emperador con manto diminuto contempla ciudad de migas en mesa soleada",
   "en": "Emperor hamster in a tiny cloak contemplates a city of crumbs on a sunlit table",
   "tags": [
    "hámster",
    "emperador",
    "migas",
    "mesa"
   ]
  }
 ],
 "animales_naturaleza": [
  {
   "es": "Tigre de Bengala frontal, ojos verdes brillando entre helechos húmedos al amanecer",
   "en": "Front-facing Bengal tiger, green eyes glowing among wet ferns at dawn",
   "tags": [
    "tigre",
    "amanecer",
    "retrato"
   ]
  },
  {
   "es": "Leopardo de las nieves en tres cuartos, mirada fija sobre roca nevada al crepúsculo",
   "en": "Snow leopard in three-quarter view, steady gaze from a snowy rock at dusk",
   "tags": [
    "leopardo",
    "nieve",
    "crepúsculo"
   ]
  },
  {
   "es": "Águila real frontal, iris dorado nítido contra cielo gris de tormenta",
   "en": "Golden eagle facing forward, sharp golden iris against a storm-gray sky",
   "tags": [
    "águila",
    "tormenta",
    "retrato"
   ]
  },
  {
   "es": "Oso pardo de frente, ojos oscuros bajo pelaje mojado junto a río brumoso",
   "en": "Brown bear facing forward, dark eyes beneath wet fur beside a misty river",
   "tags": [
    "oso",
    "río",
    "niebla"
   ]
  },
  {
   "es": "Lince ibérico en tres cuartos, orejas puntiagudas entre matorral seco al atardecer",
   "en": "Iberian lynx in three-quarter view, tufted ears among dry scrub at sunset",
   "tags": [
    "lince",
    "matorral",
    "atardecer"
   ]
  },
  {
   "es": "Colibrí suspendido frente a flor roja, alas congeladas en luz de selva",
   "en": "Hummingbird hovering before a red flower, wings frozen in jungle light",
   "tags": [
    "colibrí",
    "selva",
    "vuelo"
   ]
  },
  {
   "es": "Búho nival posado en poste de madera, ojos amarillos bajo niebla azul",
   "en": "Snowy owl perched on a wooden post, yellow eyes in blue mist",
   "tags": [
    "búho",
    "niebla",
    "posado"
   ]
  },
  {
   "es": "Martín pescador en vuelo rasante sobre agua turquesa, gotas suspendidas al sol",
   "en": "Kingfisher skimming low over turquoise water, droplets suspended in sunlight",
   "tags": [
    "ave",
    "agua",
    "vuelo"
   ]
  },
  {
   "es": "Flamenco rosado posado en laguna salada, cuello curvo reflejado al amanecer",
   "en": "Pink flamingo standing in a salt lagoon, curved neck reflected at dawn",
   "tags": [
    "flamenco",
    "laguna",
    "amanecer"
   ]
  },
  {
   "es": "Cóndor andino planeando sobre cañón profundo, sol bajo dorando plumas",
   "en": "Andean condor gliding over a deep canyon, low sun gilding its feathers",
   "tags": [
    "cóndor",
    "cañón",
    "planeo"
   ]
  },
  {
   "es": "Pulpo gigante entre rocas submarinas, ojos brillantes en azul profundo",
   "en": "Giant octopus among underwater rocks, bright eyes in deep blue",
   "tags": [
    "pulpo",
    "mar",
    "profundidad"
   ]
  },
  {
   "es": "Medusa luminosa flotando en océano oscuro, tentáculos rosados bajo haz tenue",
   "en": "Luminous jellyfish drifting in a dark ocean, pink tentacles under a faint beam",
   "tags": [
    "medusa",
    "océano",
    "luz"
   ]
  },
  {
   "es": "Ciervo rojo de frente entre troncos musgosos, luz verde filtrando niebla",
   "en": "Red deer facing forward between mossy trunks, green light filtering through mist",
   "tags": [
    "ciervo",
    "bosque",
    "niebla"
   ]
  },
  {
   "es": "Tortuga marina nadando sobre arrecife coralino, aletas extendidas en agua clara",
   "en": "Sea turtle swimming over a coral reef, flippers spread in clear water",
   "tags": [
    "tortuga",
    "arrecife",
    "mar"
   ]
  },
  {
   "es": "Zorro rojo asomando entre raíces enormes, ojos ámbar en bosque húmedo",
   "en": "Red fox peering between huge roots, amber eyes in a damp forest",
   "tags": [
    "zorro",
    "bosque",
    "raíces"
   ]
  },
  {
   "es": "Cabra montés de pie sobre cornisa rocosa, cuernos curvos contra cielo pálido",
   "en": "Mountain goat standing on a rocky ledge, curved horns against a pale sky",
   "tags": [
    "cabra",
    "montaña",
    "roca"
   ]
  },
  {
   "es": "Camello solitario caminando por duna dorada, sombra larga al atardecer",
   "en": "Lone camel walking over a golden dune, long shadow at sunset",
   "tags": [
    "camello",
    "desierto",
    "duna"
   ]
  },
  {
   "es": "Puma frontal en risco andino, ojos claros entre niebla fría",
   "en": "Puma facing forward on an Andean crag, pale eyes in cold mist",
   "tags": [
    "puma",
    "andes",
    "niebla"
   ]
  },
  {
   "es": "Lagarto cornudo sobre arena volcánica, piel texturada bajo sol cenital",
   "en": "Horned lizard on volcanic sand, textured skin under overhead sun",
   "tags": [
    "lagarto",
    "volcán",
    "sol"
   ]
  },
  {
   "es": "Buitre leonado posado en peñasco desértico, alas abiertas al viento cálido",
   "en": "Griffon vulture perched on a desert rock, wings open in warm wind",
   "tags": [
    "buitre",
    "desierto",
    "viento"
   ]
  },
  {
   "es": "Mantis religiosa gigante sobre hoja verde, ojos compuestos nítidos al rocío",
   "en": "Giant praying mantis on a green leaf, sharp compound eyes in dew",
   "tags": [
    "mantis",
    "macro",
    "rocío"
   ]
  },
  {
   "es": "Escarabajo joya iridiscente en corteza húmeda, reflejos metálicos bajo luz suave",
   "en": "Iridescent jewel beetle on wet bark, metallic reflections in soft light",
   "tags": [
    "escarabajo",
    "macro",
    "brillo"
   ]
  },
  {
   "es": "Araña saltarina frontal sobre musgo, ojos grandes brillando en macro",
   "en": "Jumping spider facing forward on moss, large eyes gleaming in macro",
   "tags": [
    "araña",
    "musgo",
    "macro"
   ]
  },
  {
   "es": "Mariposa monarca posada en cardo, alas naranjas contra fondo verde borroso",
   "en": "Monarch butterfly resting on a thistle, orange wings against blurred green",
   "tags": [
    "mariposa",
    "flor",
    "macro"
   ]
  },
  {
   "es": "Caracol con concha espiral sobre helecho, gotas de lluvia en luz plateada",
   "en": "Snail with spiral shell on a fern, rain droplets in silver light",
   "tags": [
    "caracol",
    "helecho",
    "lluvia"
   ]
  },
  {
   "es": "Manada de ñus cruzando río al atardecer, polvo dorado sobre sabana",
   "en": "Herd of wildebeest crossing a river at sunset, golden dust over savanna",
   "tags": [
    "ñus",
    "sabana",
    "atardecer"
   ]
  },
  {
   "es": "Bandada de estorninos formando nube negra sobre campo otoñal, cielo violeta",
   "en": "Flock of starlings forming a black cloud over autumn fields, violet sky",
   "tags": [
    "estorninos",
    "bandada",
    "otoño"
   ]
  },
  {
   "es": "Rebaño de elefantes caminando por llanura polvorienta, luz cálida de amanecer",
   "en": "Herd of elephants walking across a dusty plain, warm dawn light",
   "tags": [
    "elefantes",
    "llanura",
    "amanecer"
   ]
  },
  {
   "es": "Migración de grullas sobre humedal dorado, bandada en V contra cielo rosado",
   "en": "Migration of cranes over a golden wetland, V formation against pink sky",
   "tags": [
    "grullas",
    "migración",
    "humedal"
   ]
  },
  {
   "es": "Estampida de caballos salvajes por estepa, crines al viento bajo nubes dramáticas",
   "en": "Stampede of wild horses across steppe, manes in wind under dramatic clouds",
   "tags": [
    "caballos",
    "estepa",
    "estampida"
   ]
  }
 ],
 "retro_vintage": [
  {
   "es": "Lago turquesa reflejando un pico nevado bajo cielo limpio de montaña",
   "en": "Turquoise lake reflecting a snowy peak under a clear mountain sky",
   "tags": [
    "lago",
    "montana",
    "amanecer"
   ]
  },
  {
   "es": "Colinas de viñedos dorados con camino recto hacia una casa de piedra",
   "en": "Golden vineyard hills with a straight path leading to a stone house",
   "tags": [
    "vinedos",
    "camino",
    "campo"
   ]
  },
  {
   "es": "Acantilado costero rojo sobre mar azul profundo al amanecer",
   "en": "Red coastal cliff above deep blue sea at sunrise",
   "tags": [
    "acantilado",
    "mar",
    "amanecer"
   ]
  },
  {
   "es": "Bosque de secuoyas gigantes con rayo de luz sobre un sendero vacío",
   "en": "Giant sequoia forest with a beam of light on an empty trail",
   "tags": [
    "bosque",
    "luz",
    "sendero"
   ]
  },
  {
   "es": "Dunas de arena rosada bajo cielo violeta con luna creciente enorme",
   "en": "Pink sand dunes under a violet sky with a huge crescent moon",
   "tags": [
    "dunas",
    "luna",
    "desierto"
   ]
  },
  {
   "es": "Sol naranja gigante sobre rascacielos geométricos de ciudad costera al atardecer",
   "en": "Giant orange sun over geometric skyscrapers of a coastal city at sunset",
   "tags": [
    "ciudad",
    "atardecer",
    "sol"
   ]
  },
  {
   "es": "Sol rojo enorme sobre meseta desértica con cactus solitario en primer plano",
   "en": "Huge red sun over desert mesa with a lone cactus in foreground",
   "tags": [
    "desierto",
    "cactus",
    "meseta"
   ]
  },
  {
   "es": "Sol amarillo bajo sobre avenida recta de pueblo desértico con postes de madera",
   "en": "Low yellow sun over straight avenue of a desert town with wooden poles",
   "tags": [
    "pueblo",
    "avenida",
    "desierto"
   ]
  },
  {
   "es": "Sol pálido gigante sobre tejados planos de ciudad industrial al amanecer",
   "en": "Pale giant sun over flat roofs of an industrial city at dawn",
   "tags": [
    "ciudad",
    "tejados",
    "amanecer"
   ]
  },
  {
   "es": "Sol magenta enorme sobre horizonte de salinas con montañas lejanas",
   "en": "Enormous magenta sun over salt flats horizon with distant mountains",
   "tags": [
    "salinas",
    "horizonte",
    "montanas"
   ]
  },
  {
   "es": "Coche clásico azul petróleo sobre carretera costera curva al mediodía",
   "en": "Classic petroleum-blue car on a curving coastal road at noon",
   "tags": [
    "coche",
    "carretera",
    "costa"
   ]
  },
  {
   "es": "Locomotora de vapor negra cruzando puente de hierro entre montañas brumosas",
   "en": "Black steam locomotive crossing an iron bridge between misty mountains",
   "tags": [
    "tren",
    "puente",
    "montanas"
   ]
  },
  {
   "es": "Moto vintage roja estacionada frente a diner de carretera al anochecer",
   "en": "Vintage red motorcycle parked outside a roadside diner at dusk",
   "tags": [
    "moto",
    "diner",
    "carretera"
   ]
  },
  {
   "es": "Furgoneta camper crema junto a lago de montaña con cielo rosado",
   "en": "Cream camper van beside a mountain lake under a pink sky",
   "tags": [
    "furgoneta",
    "lago",
    "montana"
   ]
  },
  {
   "es": "Tranvía antiguo verde subiendo calle empinada de ciudad portuaria",
   "en": "Old green tram climbing a steep street in a port city",
   "tags": [
    "tranvia",
    "ciudad",
    "puerto"
   ]
  },
  {
   "es": "Faro blanco y rojo sobre promontorio rocoso bajo cielo tormentoso",
   "en": "White and red lighthouse on a rocky headland under stormy sky",
   "tags": [
    "faro",
    "tormenta",
    "roca"
   ]
  },
  {
   "es": "Puerto pesquero antiguo con barcas de madera y niebla dorada al alba",
   "en": "Old fishing harbor with wooden boats in golden mist at dawn",
   "tags": [
    "puerto",
    "barcas",
    "alba"
   ]
  },
  {
   "es": "Faro solitario de piedra en isla pequeña rodeada de mar turquesa",
   "en": "Lone stone lighthouse on a small island surrounded by turquoise sea",
   "tags": [
    "faro",
    "isla",
    "mar"
   ]
  },
  {
   "es": "Muelle de madera curvo sobre agua calmada con grúa oxidada al atardecer",
   "en": "Curved wooden pier over calm water with a rusty crane at sunset",
   "tags": [
    "muelle",
    "grua",
    "atardecer"
   ]
  },
  {
   "es": "Bote de pesca antiguo varado en playa de guijarros al amanecer",
   "en": "Ancient fishing boat beached on a pebble shore at sunrise",
   "tags": [
    "bote",
    "playa",
    "amanecer"
   ]
  },
  {
   "es": "Cañón rojo profundo con río serpenteante bajo cielo turquesa despejado",
   "en": "Deep red canyon with a winding river under a clear turquoise sky",
   "tags": [
    "canon",
    "rio",
    "desierto"
   ]
  },
  {
   "es": "Montaña solitaria nevada sobre pradera dorada con nubes lentas",
   "en": "Lone snowy mountain over golden prairie with slow clouds",
   "tags": [
    "montana",
    "pradera",
    "nubes"
   ]
  },
  {
   "es": "Bosque de pinos con lago espejo y montaña volcánica al fondo",
   "en": "Pine forest with mirror lake and volcanic mountain in background",
   "tags": [
    "bosque",
    "lago",
    "volcan"
   ]
  },
  {
   "es": "Geiser blanco elevándose sobre llanura volcánica amarilla al amanecer",
   "en": "White geyser rising over yellow volcanic plain at dawn",
   "tags": [
    "geiser",
    "volcan",
    "amanecer"
   ]
  },
  {
   "es": "Arco de piedra natural sobre desierto rojo con sombras largas",
   "en": "Natural stone arch over red desert with long shadows",
   "tags": [
    "arco",
    "desierto",
    "sombras"
   ]
  },
  {
   "es": "Nave espacial cromada sobre desierto púrpura con luna gigante",
   "en": "Chrome spaceship over purple desert with a giant moon",
   "tags": [
    "nave",
    "desierto",
    "luna"
   ]
  },
  {
   "es": "Robot gigante redondeado caminando entre ruinas de ciudad retrofuturista",
   "en": "Giant rounded robot walking among ruins of a retrofuturist city",
   "tags": [
    "robot",
    "ruinas",
    "ciudad"
   ]
  },
  {
   "es": "Cohete plateado despegando desde plataforma marina bajo cielo naranja",
   "en": "Silver rocket lifting off from an ocean platform under an orange sky",
   "tags": [
    "cohete",
    "mar",
    "cielo"
   ]
  },
  {
   "es": "Estación orbital con anillos concéntricos sobre planeta azul luminoso",
   "en": "Orbital station with concentric rings above a glowing blue planet",
   "tags": [
    "estacion",
    "planeta",
    "espacio"
   ]
  },
  {
   "es": "Robot doméstico antiguo contemplando atardecer desde colina metálica",
   "en": "Old domestic robot watching sunset from a metal hill",
   "tags": [
    "robot",
    "atardecer",
    "colina"
   ]
  },
  {
   "es": "Valle de columnas rojas bajo un sol enorme y río serpenteante al amanecer",
   "en": "Valley of red columns beneath a giant sun and winding river at dawn",
   "tags": [
    "amanecer",
    "valle",
    "río"
   ]
  },
  {
   "es": "Acantilados blancos sobre mar turquesa con faro diminuto y cielo limpio",
   "en": "White cliffs above a turquoise sea with a tiny lighthouse and clear sky",
   "tags": [
    "acantilado",
    "faro",
    "mar"
   ]
  },
  {
   "es": "Campos de lavanda hasta el horizonte con granja solitaria y nubes rosadas",
   "en": "Lavender fields to the horizon with a lone farmhouse and pink clouds",
   "tags": [
    "lavanda",
    "granja",
    "atardecer"
   ]
  },
  {
   "es": "Lago glaciar verde bajo montañas geométricas y luna pálida al atardecer",
   "en": "Green glacial lake beneath geometric mountains and a pale moon at dusk",
   "tags": [
    "lago",
    "montaña",
    "luna"
   ]
  },
  {
   "es": "Dunas doradas con oasis de palmeras y camellos lejanos al atardecer",
   "en": "Golden dunes with a palm oasis and distant camels at sunset",
   "tags": [
    "desierto",
    "oasis",
    "dunas"
   ]
  },
  {
   "es": "Sol coral gigante sobre rascacielos escalonados y avenida vacía al anochecer",
   "en": "Giant coral sun over stepped skyscrapers and an empty avenue at nightfall",
   "tags": [
    "ciudad",
    "sol",
    "noche"
   ]
  },
  {
   "es": "Sol amarillo enorme detrás de mesas de desierto y cactus solitario",
   "en": "Huge yellow sun behind desert mesas and a lone cactus",
   "tags": [
    "desierto",
    "sol",
    "cactus"
   ]
  },
  {
   "es": "Sol magenta sobre ciudad costera con palmeras y muelle recto",
   "en": "Magenta sun over a coastal city with palms and a straight pier",
   "tags": [
    "costa",
    "sol",
    "palmeras"
   ]
  },
  {
   "es": "Sol naranja partido por horizonte de salinas y silueta de montaña lejana",
   "en": "Orange sun split by a salt-flat horizon and a distant mountain silhouette",
   "tags": [
    "salinas",
    "sol",
    "montaña"
   ]
  },
  {
   "es": "Sol rojo sobre desierto de dunas geométricas y torre de observación solitaria",
   "en": "Red sun over geometric desert dunes and a lone observation tower",
   "tags": [
    "desierto",
    "sol",
    "torre"
   ]
  },
  {
   "es": "Coche clásico azul estacionado frente a motel de carretera al atardecer",
   "en": "Classic blue car parked before a roadside motel at sunset",
   "tags": [
    "coche",
    "motel",
    "carretera"
   ]
  },
  {
   "es": "Tren de vapor cruzando puente de hierro sobre valle brumoso al amanecer",
   "en": "Steam train crossing an iron bridge above a misty valley at dawn",
   "tags": [
    "tren",
    "puente",
    "amanecer"
   ]
  },
  {
   "es": "Moto vintage roja junto a mirador de montaña y cielo crepuscular",
   "en": "Red vintage motorcycle beside a mountain viewpoint under twilight sky",
   "tags": [
    "moto",
    "montaña",
    "crepúsculo"
   ]
  },
  {
   "es": "Camioneta antigua cargada de maletas en carretera desértica bajo sol bajo",
   "en": "Old pickup loaded with suitcases on a desert road under a low sun",
   "tags": [
    "camioneta",
    "desierto",
    "carretera"
   ]
  },
  {
   "es": "Tranvía antiguo subiendo colina empedrada entre casas de colores al mediodía",
   "en": "Old tram climbing a cobbled hill among colorful houses at noon",
   "tags": [
    "tranvía",
    "colina",
    "mediodía"
   ]
  },
  {
   "es": "Faro blanco y rojo sobre acantilado con olas geométricas al amanecer",
   "en": "White and red lighthouse on a cliff with geometric waves at dawn",
   "tags": [
    "faro",
    "acantilado",
    "olas"
   ]
  },
  {
   "es": "Puerto antiguo con barcos de madera y grúa oxidada bajo niebla dorada",
   "en": "Old harbor with wooden boats and a rusty crane under golden fog",
   "tags": [
    "puerto",
    "barcos",
    "niebla"
   ]
  },
  {
   "es": "Muelle de piedra curvo con farol y bote vacío en marea baja",
   "en": "Curved stone pier with a lantern and empty boat at low tide",
   "tags": [
    "muelle",
    "bote",
    "marea"
   ]
  },
  {
   "es": "Faro solitario en isla rocosa rodeado de mar plano y cielo violeta",
   "en": "Lone lighthouse on a rocky island surrounded by flat sea and violet sky",
   "tags": [
    "faro",
    "isla",
    "mar"
   ]
  },
  {
   "es": "Puerto pesquero con redes colgadas y casas blancas junto al agua al atardecer",
   "en": "Fishing harbor with hanging nets and white houses by the water at sunset",
   "tags": [
    "puerto",
    "redes",
    "casas"
   ]
  },
  {
   "es": "Cañón rojo con río turquesa y águila solitaria sobre cielo azul",
   "en": "Red canyon with a turquoise river and a lone eagle against blue sky",
   "tags": [
    "cañón",
    "río",
    "águila"
   ]
  },
  {
   "es": "Bosque de secuoyas gigantes con rayo de luz y sendero curvo",
   "en": "Giant sequoia forest with a beam of light and a curved trail",
   "tags": [
    "bosque",
    "secuoyas",
    "sendero"
   ]
  },
  {
   "es": "Montaña nevada reflejada en lago azul con pinos oscuros en primer plano",
   "en": "Snowy mountain reflected in a blue lake with dark pines in foreground",
   "tags": [
    "montaña",
    "lago",
    "pinos"
   ]
  },
  {
   "es": "Geiser blanco en pradera amarilla bajo montañas volcánicas y nubes altas",
   "en": "White geyser in a yellow meadow beneath volcanic mountains and high clouds",
   "tags": [
    "géiser",
    "pradera",
    "volcán"
   ]
  },
  {
   "es": "Cascada alta entre paredes de basalto con arcoíris tenue al mediodía",
   "en": "Tall waterfall between basalt walls with a faint rainbow at noon",
   "tags": [
    "cascada",
    "basalto",
    "arcoíris"
   ]
  },
  {
   "es": "Nave retro de cúpula naranja aterrizando en cráter lunar con Tierra lejana",
   "en": "Retro orange-domed spacecraft landing in a lunar crater with distant Earth",
   "tags": [
    "nave",
    "luna",
    "espacio"
   ]
  },
  {
   "es": "Robot original de antenas redondas junto a terminal de computadora en habitación retro",
   "en": "Original round-antenna robot beside a computer terminal in a retro room",
   "tags": [
    "robot",
    "terminal",
    "retro"
   ]
  },
  {
   "es": "Estación espacial en forma de rueda orbitando planeta rayado al amanecer",
   "en": "Wheel-shaped space station orbiting a striped planet at dawn",
   "tags": [
    "estación",
    "planeta",
    "órbita"
   ]
  },
  {
   "es": "Explorador robótico con ruedas cruzando desierto púrpura bajo dos lunas",
   "en": "Wheeled robotic explorer crossing a purple desert under two moons",
   "tags": [
    "robot",
    "desierto",
    "lunas"
   ]
  },
  {
   "es": "Cohete vintage de aletas rojas elevándose sobre ciudad futurista de torres curvas",
   "en": "Vintage rocket with red fins rising above a futuristic city of curved towers",
   "tags": [
    "cohete",
    "ciudad",
    "futuro"
   ]
  }
 ],
 "musica": [
  {
   "es": "Guitarra eléctrica colosal semienterrada en dunas desérticas al amanecer, ondas de sonido grabadas en la arena",
   "en": "Colossal electric guitar half-buried in desert dunes at dawn, sound waves etched in the sand",
   "tags": [
    "desierto",
    "amanecer",
    "escala"
   ]
  },
  {
   "es": "Bajo eléctrico gigante tendido como puente sobre un cañón al crepúsculo, cuerdas reflejando luz violeta",
   "en": "Giant electric bass stretched like a bridge over a canyon at twilight, strings reflecting violet light",
   "tags": [
    "cañón",
    "crepúsculo",
    "escala"
   ]
  },
  {
   "es": "Guitarra acústica petrificada en un glaciar azul, rodeada de ondas de sonido congeladas en el hielo",
   "en": "Petrified acoustic guitar in a blue glacier, surrounded by sound waves frozen in the ice",
   "tags": [
    "hielo",
    "azul",
    "escultura"
   ]
  },
  {
   "es": "Bajo eléctrico clavado vertical en un callejón lluvioso, reflejos magenta sobre el asfalto mojado",
   "en": "Electric bass standing upright in a rainy alley, magenta reflections on wet asphalt",
   "tags": [
    "lluvia",
    "neón",
    "callejón"
   ]
  },
  {
   "es": "Mástil de guitarra gigante emergiendo de un lago tranquilo al mediodía, ondas circulares de sonido",
   "en": "Giant guitar neck emerging from a calm lake at noon, circular sound waves spreading outward",
   "tags": [
    "lago",
    "mediodía",
    "ondas"
   ]
  },
  {
   "es": "Vinilo gigante flotando sobre océano al atardecer, surcos brillando con ondas de sonido",
   "en": "Giant vinyl record floating over the ocean at sunset, grooves glowing with sound waves",
   "tags": [
    "océano",
    "atardecer",
    "vinilo"
   ]
  },
  {
   "es": "Casete transparente enorme enterrado en arena lunar, cinta dorada ondulando bajo estrellas",
   "en": "Huge transparent cassette buried in lunar sand, golden tape rippling under stars",
   "tags": [
    "luna",
    "casete",
    "dorado"
   ]
  },
  {
   "es": "Radio antigua gigante en bosque nevado al anochecer, ondas de sonido entre árboles",
   "en": "Giant vintage radio in a snowy forest at dusk, sound waves drifting between trees",
   "tags": [
    "nieve",
    "bosque",
    "radio"
   ]
  },
  {
   "es": "Tocadiscos monumental en azotea urbana bajo lluvia, disco girando con reflejos cian",
   "en": "Monumental turntable on a rainy city rooftop, record spinning with cyan reflections",
   "tags": [
    "lluvia",
    "ciudad",
    "cian"
   ]
  },
  {
   "es": "Radio de bolsillo colosal sobre colina de hierba al amanecer, antena hacia nubes rosadas",
   "en": "Colossal pocket radio on a grassy hill at dawn, antenna raised toward pink clouds",
   "tags": [
    "colina",
    "amanecer",
    "radio"
   ]
  },
  {
   "es": "Piano de cola gigante en escenario desierto al mediodía, polvo dorado flotando sobre teclas",
   "en": "Giant grand piano on a deserted stage at noon, golden dust floating over the keys",
   "tags": [
    "escenario",
    "desierto",
    "piano"
   ]
  },
  {
   "es": "Piano vertical abandonado en teatro vacío, luz lunar azul sobre las teclas",
   "en": "Abandoned upright piano in an empty theater, blue moonlight falling on the keys",
   "tags": [
    "teatro",
    "luna",
    "piano"
   ]
  },
  {
   "es": "Teclado sintetizador enorme en estadio nocturno vacío, ondas de sonido luminosas sobre césped",
   "en": "Enormous synthesizer keyboard in an empty night stadium, luminous sound waves over the grass",
   "tags": [
    "estadio",
    "noche",
    "sintetizador"
   ]
  },
  {
   "es": "Órgano de tubos colosal en catedral vacía al amanecer, haces de luz entre tubos",
   "en": "Colossal pipe organ in an empty cathedral at dawn, beams of light between pipes",
   "tags": [
    "catedral",
    "amanecer",
    "órgano"
   ]
  },
  {
   "es": "Teclado electrónico flotando sobre escenario inundado al anochecer, reflejos anaranjados en el agua",
   "en": "Electronic keyboard floating over a flooded stage at dusk, orange reflections on the water",
   "tags": [
    "inundado",
    "anochecer",
    "teclado"
   ]
  },
  {
   "es": "Batería gigante en desierto rojo al atardecer, polvo danzante alrededor de tambores",
   "en": "Giant drum kit in a red desert at sunset, dancing dust around the drums",
   "tags": [
    "desierto",
    "atardecer",
    "batería"
   ]
  },
  {
   "es": "Caja de tambor enorme girando sobre lago congelado, ondas circulares de sonido",
   "en": "Enormous snare drum spinning over a frozen lake, circular sound waves spreading",
   "tags": [
    "hielo",
    "tambor",
    "giro"
   ]
  },
  {
   "es": "Platillos de batería colosales elevándose entre nubes al amanecer, vibración dorada en el aire",
   "en": "Colossal drum cymbals rising through clouds at dawn, golden vibration in the air",
   "tags": [
    "nubes",
    "amanecer",
    "platillos"
   ]
  },
  {
   "es": "Timbales gigantes en selva lluviosa, gotas saltando al ritmo de vibraciones",
   "en": "Giant timbales in a rainy jungle, raindrops leaping to the rhythm of vibrations",
   "tags": [
    "selva",
    "lluvia",
    "timbales"
   ]
  },
  {
   "es": "Tambor de mano flotante sobre playa nocturna, arena elevándose en espiral luminosa",
   "en": "Hand drum floating above a night beach, sand rising in a luminous spiral",
   "tags": [
    "playa",
    "noche",
    "tambor"
   ]
  },
  {
   "es": "Olas de sonido luminosas cruzando valle nocturno, picos nevados reflejando luz violeta",
   "en": "Luminous sound waves crossing a night valley, snowy peaks reflecting violet light",
   "tags": [
    "valle",
    "noche",
    "ondas"
   ]
  },
  {
   "es": "Espectro de ondas gigante sobre campo de lavanda al amanecer, niebla rosada entre surcos",
   "en": "Giant wave spectrum over a lavender field at dawn, pink mist between furrows",
   "tags": [
    "campo",
    "amanecer",
    "espectro"
   ]
  },
  {
   "es": "Onda de sonido congelada emergiendo de océano ártico, pared azul brillante bajo aurora",
   "en": "Frozen sound wave emerging from the Arctic Ocean, bright blue wall beneath an aurora",
   "tags": [
    "ártico",
    "aurora",
    "onda"
   ]
  },
  {
   "es": "Paisaje sonoro de colinas onduladas al atardecer, líneas de luz recorriendo cada cresta",
   "en": "Soundscape of rolling hills at sunset, lines of light tracing each ridge",
   "tags": [
    "colinas",
    "atardecer",
    "luz"
   ]
  },
  {
   "es": "Anillos de sonido expandiéndose sobre desierto nocturno, dunas plateadas bajo cielo estrellado",
   "en": "Sound rings expanding over a night desert, silver dunes beneath a starry sky",
   "tags": [
    "desierto",
    "noche",
    "anillos"
   ]
  },
  {
   "es": "Silueta de guitarrista original sobre azotea al amanecer, ondas de sonido disolviéndose en neblina",
   "en": "Silhouette of an original guitarist on a rooftop at dawn, sound waves dissolving into mist",
   "tags": [
    "azotea",
    "amanecer",
    "silueta"
   ]
  },
  {
   "es": "Silueta de baterista original en colina desértica nocturna, polvo iluminado por luna llena",
   "en": "Silhouette of an original drummer on a desert hill at night, dust lit by a full moon",
   "tags": [
    "colina",
    "noche",
    "silueta"
   ]
  },
  {
   "es": "Silueta de pianista original en teatro vacío, luz cenital sobre teclas entre humo azul",
   "en": "Silhouette of an original pianist in an empty theater, overhead light on keys through blue haze",
   "tags": [
    "teatro",
    "humo",
    "silueta"
   ]
  },
  {
   "es": "Silueta de saxofonista original en puente de niebla al anochecer, ondas doradas alrededor",
   "en": "Silhouette of an original saxophonist on a foggy bridge at dusk, golden waves around",
   "tags": [
    "puente",
    "niebla",
    "silueta"
   ]
  },
  {
   "es": "Silueta de violinista original en acantilado bajo lluvia, arco levantado contra cielo gris",
   "en": "Silhouette of an original violinist on a cliff in rain, bow raised against a gray sky",
   "tags": [
    "acantilado",
    "lluvia",
    "silueta"
   ]
  }
 ],
 "japones": [
  {
   "es": "Ola gigante de espuma blanca rompe junto a roca solitaria bajo luna llena",
   "en": "A towering white-foamed wave breaks beside a lone rock under a full moon",
   "tags": [
    "ola",
    "luna",
    "roca"
   ]
  },
  {
   "es": "Montaña nevada emerge entre nubes rosadas al amanecer sobre un valle profundo",
   "en": "A snow-covered mountain rises through pink clouds at dawn above a deep valley",
   "tags": [
    "montaña",
    "amanecer",
    "nubes"
   ]
  },
  {
   "es": "Banco de niebla cubre un lago oscuro con reflejo de farol lejano",
   "en": "A bank of mist drifts across a dark lake reflecting a distant lantern",
   "tags": [
    "niebla",
    "lago",
    "farol"
   ]
  },
  {
   "es": "Acantilado verde asoma sobre mar de nubes al atardecer con ave planeando",
   "en": "A green cliff juts above a sea of clouds at sunset with a gliding bird",
   "tags": [
    "acantilado",
    "atardecer",
    "ave"
   ]
  },
  {
   "es": "Cascada delgada cae por pared de basalto hacia un estanque humeante",
   "en": "A slender waterfall drops down a basalt wall into a steaming pool",
   "tags": [
    "cascada",
    "basalto",
    "vapor"
   ]
  },
  {
   "es": "Puerta torii roja se alza sobre agua tranquila con reflejo de montaña lejana",
   "en": "A red torii gate stands over calm water reflecting a distant mountain",
   "tags": [
    "torii",
    "agua",
    "reflejo"
   ]
  },
  {
   "es": "Templo de madera rodeado de cedros altos bajo lluvia fina al anochecer",
   "en": "A wooden temple surrounded by tall cedars in fine rain at dusk",
   "tags": [
    "templo",
    "lluvia",
    "bosque"
   ]
  },
  {
   "es": "Puente arqueado de piedra cruza un río turquesa entre musgo y niebla",
   "en": "An arched stone bridge crosses a turquoise river between moss and mist",
   "tags": [
    "puente",
    "río",
    "niebla"
   ]
  },
  {
   "es": "Pagoda de cinco niveles se recorta contra cielo dorado sobre colinas boscosas",
   "en": "A five-tier pagoda cuts against a golden sky above wooded hills",
   "tags": [
    "pagoda",
    "cielo",
    "colinas"
   ]
  },
  {
   "es": "Sendero de piedra conduce a santuario oculto entre árboles cubiertos de musgo",
   "en": "A stone path leads to a hidden shrine among moss-covered trees",
   "tags": [
    "sendero",
    "santuario",
    "musgo"
   ]
  },
  {
   "es": "Grulla blanca despliega alas sobre marisma helada al amanecer",
   "en": "A white crane spreads its wings over a frozen marsh at dawn",
   "tags": [
    "grulla",
    "amanecer",
    "marisma"
   ]
  },
  {
   "es": "Carpa koi dorada nada bajo hojas flotantes en estanque sereno",
   "en": "A golden koi swims beneath floating leaves in a serene pond",
   "tags": [
    "carpa",
    "estanque",
    "hojas"
   ]
  },
  {
   "es": "Zorro rojo cruza nieve profunda bajo árboles desnudos al crepúsculo",
   "en": "A red fox crosses deep snow under bare trees at twilight",
   "tags": [
    "zorro",
    "nieve",
    "crepúsculo"
   ]
  },
  {
   "es": "Tigre camina por senda de bambú iluminada por rayos dorados",
   "en": "A tiger walks along a bamboo path lit by golden rays",
   "tags": [
    "tigre",
    "bambú",
    "luz"
   ]
  },
  {
   "es": "Zorro blanco observa farol de piedra en bosque nevado nocturno",
   "en": "A white fox watches a stone lantern in a snowy forest at night",
   "tags": [
    "zorro",
    "farol",
    "nieve"
   ]
  },
  {
   "es": "Rama de cerezo en flor se inclina sobre estanque con peces dorados",
   "en": "A flowering cherry branch leans over a pond with golden fish",
   "tags": [
    "cerezo",
    "estanque",
    "flores"
   ]
  },
  {
   "es": "Cerezo solitario florece en colina verde bajo cielo crepuscular violeta",
   "en": "A lone cherry tree blooms on a green hill under a violet twilight sky",
   "tags": [
    "cerezo",
    "colina",
    "crepúsculo"
   ]
  },
  {
   "es": "Bosque de bambú alto filtra luz verde sobre sendero de tierra húmeda",
   "en": "A tall bamboo grove filters green light onto a damp earth path",
   "tags": [
    "bambú",
    "bosque",
    "luz"
   ]
  },
  {
   "es": "Tallo de bambú inclinado sostiene gotas de rocío al amanecer",
   "en": "A leaning bamboo stalk holds dew drops at dawn",
   "tags": [
    "bambú",
    "rocío",
    "amanecer"
   ]
  },
  {
   "es": "Pétalos rosados flotan sobre arroyo oscuro entre piedras cubiertas de musgo",
   "en": "Pink petals float on a dark stream between moss-covered stones",
   "tags": [
    "pétalos",
    "arroyo",
    "musgo"
   ]
  },
  {
   "es": "Farol de papel rojo cuelga de alero de madera bajo lluvia nocturna",
   "en": "A red paper lantern hangs from a wooden eave in night rain",
   "tags": [
    "farol",
    "lluvia",
    "noche"
   ]
  },
  {
   "es": "Callejón empedrado conduce a pueblo montañoso iluminado por linternas",
   "en": "A cobbled alley leads to a mountain town lit by lanterns",
   "tags": [
    "callejón",
    "pueblo",
    "linternas"
   ]
  },
  {
   "es": "Pueblo nocturno refleja luces cálidas en río tranquilo bajo luna creciente",
   "en": "A night town reflects warm lights in a calm river under a crescent moon",
   "tags": [
    "pueblo",
    "río",
    "noche"
   ]
  },
  {
   "es": "Linterna de piedra cubierta de musgo ilumina sendero de templo nocturno",
   "en": "A moss-covered stone lantern lights a temple path at night",
   "tags": [
    "linterna",
    "musgo",
    "templo"
   ]
  },
  {
   "es": "Barcaza pequeña navega por canal nocturno entre faroles flotantes",
   "en": "A small boat glides through a night canal among floating lanterns",
   "tags": [
    "barcaza",
    "canal",
    "faroles"
   ]
  },
  {
   "es": "Montaña de tinta negra emerge entre niebla gris sobre papel crema",
   "en": "A black ink mountain rises through gray mist on cream paper",
   "tags": [
    "tinta",
    "montaña",
    "niebla"
   ]
  },
  {
   "es": "Rama de pino trazada con pincel seco cruza luna pálida",
   "en": "A pine branch drawn with a dry brush crosses a pale moon",
   "tags": [
    "tinta",
    "pino",
    "luna"
   ]
  },
  {
   "es": "Grulla de tinta alza vuelo sobre juncos con pinceladas sueltas",
   "en": "An ink crane takes flight over reeds with loose brushstrokes",
   "tags": [
    "tinta",
    "grulla",
    "juncos"
   ]
  },
  {
   "es": "Ola de tinta azul rompe en espiral con salpicaduras sobre fondo vacío",
   "en": "A blue ink wave curls into a spiral with splashes on an empty ground",
   "tags": [
    "tinta",
    "ola",
    "vacío"
   ]
  },
  {
   "es": "Pez de tinta negra nada entre trazos de agua sobre papel húmedo",
   "en": "A black ink fish swims through brushstroke water on damp paper",
   "tags": [
    "tinta",
    "pez",
    "agua"
   ]
  }
 ],
 "motivacional": [
  {
   "es": "Escalador diminuto trepando una arista de roca dorada al amanecer",
   "en": "Tiny climber ascending a golden rock ridge at sunrise",
   "tags": [
    "escalada",
    "amanecer",
    "roca"
   ]
  },
  {
   "es": "Alpinista solitario alcanzando una cima nevada entre nubes rosadas",
   "en": "Lone mountaineer reaching a snowy summit among pink clouds",
   "tags": [
    "montaña",
    "nieve",
    "cumbre"
   ]
  },
  {
   "es": "Cumbre de granito emergiendo sobre un mar de nubes con primer sol",
   "en": "Granite summit rising above a sea of clouds in first sunlight",
   "tags": [
    "cumbre",
    "nubes",
    "amanecer"
   ]
  },
  {
   "es": "Piolet clavado en hielo azul frente a una pared glaciar iluminada",
   "en": "Ice axe planted in blue ice before a sunlit glacier wall",
   "tags": [
    "hielo",
    "glaciar",
    "escala"
   ]
  },
  {
   "es": "Tienda minúscula en un collado alto bajo cielo estrellado violeta",
   "en": "Tiny tent on a high pass beneath a violet starry sky",
   "tags": [
    "campamento",
    "noche",
    "cumbre"
   ]
  },
  {
   "es": "Corredor solitario corriendo por una carretera desierta al amanecer",
   "en": "Lone runner jogging along a deserted road at sunrise",
   "tags": [
    "correr",
    "carretera",
    "amanecer"
   ]
  },
  {
   "es": "Corredora cruzando un puente antiguo sobre un valle brumoso",
   "en": "Female runner crossing an old bridge above a misty valley",
   "tags": [
    "correr",
    "puente",
    "bruma"
   ]
  },
  {
   "es": "Camino de tierra recto hacia una montaña lejana bajo cielo naranja",
   "en": "Straight dirt road leading to a distant mountain under an orange sky",
   "tags": [
    "camino",
    "montaña",
    "atardecer"
   ]
  },
  {
   "es": "Sendero de piedra serpenteando por una colina verde con luz dorada",
   "en": "Stone trail winding across a green hill in golden light",
   "tags": [
    "sendero",
    "colina",
    "luz"
   ]
  },
  {
   "es": "Pista de atletismo vacía bajo un cielo violeta de madrugada",
   "en": "Empty athletics track beneath a violet sky at dawn",
   "tags": [
    "pista",
    "madrugada",
    "cielo"
   ]
  },
  {
   "es": "Árbol solitario creciendo entre bloques de piedra al amanecer",
   "en": "Solitary tree growing between stone blocks at sunrise",
   "tags": [
    "árbol",
    "piedra",
    "amanecer"
   ]
  },
  {
   "es": "Raíz gruesa abrazando una roca musgosa bajo luz dorada",
   "en": "Thick root embracing a mossy rock in golden light",
   "tags": [
    "raíz",
    "roca",
    "musgo"
   ]
  },
  {
   "es": "Brote verde emergiendo de una grieta en un muro de piedra",
   "en": "Green shoot emerging from a crack in a stone wall",
   "tags": [
    "brote",
    "grieta",
    "muro"
   ]
  },
  {
   "es": "Pino retorcido creciendo sobre un acantilado rocoso al atardecer",
   "en": "Twisted pine growing on a rocky cliff at sunset",
   "tags": [
    "pino",
    "acantilado",
    "atardecer"
   ]
  },
  {
   "es": "Roble antiguo sujetando piedras con raíces bajo cielo claro",
   "en": "Ancient oak gripping stones with its roots under a clear sky",
   "tags": [
    "roble",
    "raíces",
    "piedra"
   ]
  },
  {
   "es": "Faro solitario en un acantilado frente a un amanecer rosado",
   "en": "Lone lighthouse on a cliff facing a rosy sunrise",
   "tags": [
    "faro",
    "acantilado",
    "amanecer"
   ]
  },
  {
   "es": "Faro blanco sobre roca negra con olas doradas al amanecer",
   "en": "White lighthouse on black rock with golden waves at sunrise",
   "tags": [
    "faro",
    "rocas",
    "olas"
   ]
  },
  {
   "es": "Amanecer sobre un mar calmo con reflejo anaranjado en el horizonte",
   "en": "Sunrise over a calm sea with an orange reflection on the horizon",
   "tags": [
    "amanecer",
    "mar",
    "reflejo"
   ]
  },
  {
   "es": "Acantilado rocoso bañado por primera luz violeta junto al océano",
   "en": "Rocky cliff bathed in first violet light beside the ocean",
   "tags": [
    "acantilado",
    "océano",
    "luz"
   ]
  },
  {
   "es": "Cielo dorado sobre horizonte marino con una nube solitaria",
   "en": "Golden sky above a marine horizon with one solitary cloud",
   "tags": [
    "cielo",
    "horizonte",
    "nube"
   ]
  },
  {
   "es": "Puerta antigua abierta hacia un campo luminoso al amanecer",
   "en": "Old door open toward a bright field at sunrise",
   "tags": [
    "puerta",
    "campo",
    "amanecer"
   ]
  },
  {
   "es": "Escalera de piedra ascendiendo hacia una luz dorada entre niebla",
   "en": "Stone staircase climbing toward golden light in mist",
   "tags": [
    "escalera",
    "piedra",
    "niebla"
   ]
  },
  {
   "es": "Escalinata de mármol subiendo entre columnas con bruma suave",
   "en": "Marble steps rising between columns in soft mist",
   "tags": [
    "escalinata",
    "mármol",
    "bruma"
   ]
  },
  {
   "es": "Arco abierto en un muro de piedra hacia un paisaje verde",
   "en": "Open arch in a stone wall framing a green landscape",
   "tags": [
    "arco",
    "muro",
    "paisaje"
   ]
  },
  {
   "es": "Puerta roja entreabierta en un callejón con luz cálida",
   "en": "Red door ajar in an alley with warm light",
   "tags": [
    "puerta",
    "callejón",
    "luz"
   ]
  },
  {
   "es": "Águila solitaria posada en un pico rocoso al amanecer",
   "en": "Solitary eagle perched on a rocky peak at sunrise",
   "tags": [
    "águila",
    "roca",
    "amanecer"
   ]
  },
  {
   "es": "León solitario caminando por una sabana dorada al atardecer",
   "en": "Lone lion walking across a golden savanna at sunset",
   "tags": [
    "león",
    "sabana",
    "atardecer"
   ]
  },
  {
   "es": "Lobo gris aullando en una colina nevada bajo luna llena",
   "en": "Grey wolf howling on a snowy hill under a full moon",
   "tags": [
    "lobo",
    "nieve",
    "luna"
   ]
  },
  {
   "es": "Leona descansando sobre una roca alta con luz cálida",
   "en": "Lioness resting on a high rock in warm light",
   "tags": [
    "leona",
    "roca",
    "luz"
   ]
  },
  {
   "es": "Águila joven planeando sobre un valle brumoso al amanecer",
   "en": "Young eagle gliding over a misty valley at sunrise",
   "tags": [
    "águila",
    "valle",
    "bruma"
   ]
  },
  {
   "es": "Alpinista solitario clava piolet en arista nevada bajo cielo rosa de amanecer",
   "en": "Lone alpinist drives an ice axe into a snowy ridge under a pink dawn sky",
   "tags": [
    "cumbre",
    "alpinismo",
    "amanecer"
   ]
  },
  {
   "es": "Montañista diminuto alcanza cima de granito dorado entre nubes bajas al alba",
   "en": "Tiny mountaineer reaches a golden granite summit among low clouds at dawn",
   "tags": [
    "cumbre",
    "escala",
    "nubes"
   ]
  },
  {
   "es": "Escaladora asciende placa vertical de roca roja con luz rasante de mañana",
   "en": "Female climber ascends a vertical red rock face in raking morning light",
   "tags": [
    "escalada",
    "roca",
    "manana"
   ]
  },
  {
   "es": "Cumbre piramidal emerge sobre mar de nubes con arista iluminada por sol naciente",
   "en": "Pyramidal peak emerges above a sea of clouds with its ridge lit by the rising sun",
   "tags": [
    "cumbre",
    "nubes",
    "sol"
   ]
  },
  {
   "es": "Cuerda de escalada tensa cruza pared de hielo azul al primer rayo solar",
   "en": "Taut climbing rope crosses a blue ice wall in the first sunbeam",
   "tags": [
    "hielo",
    "escalada",
    "luz"
   ]
  },
  {
   "es": "Corredor solitario avanza por carretera recta hacia montañas violetas al amanecer",
   "en": "Lone runner advances along a straight road toward violet mountains at dawn",
   "tags": [
    "corredor",
    "carretera",
    "amanecer"
   ]
  },
  {
   "es": "Maratonista cruza puente elevado sobre valle brumoso con luz dorada lateral",
   "en": "Marathon runner crosses a high bridge over a misty valley in golden side light",
   "tags": [
    "maraton",
    "puente",
    "niebla"
   ]
  },
  {
   "es": "Sendero de tierra serpentea por colina verde hacia horizonte encendido de mañana",
   "en": "Dirt trail winds over a green hill toward a glowing morning horizon",
   "tags": [
    "sendero",
    "colina",
    "horizonte"
   ]
  },
  {
   "es": "Ciclista en ruta desierta pedalea hacia sol bajo sobre asfalto mojado",
   "en": "Cyclist on a deserted route pedals toward a low sun over wet asphalt",
   "tags": [
    "ciclismo",
    "asfalto",
    "sol"
   ]
  },
  {
   "es": "Camino de piedra sube por loma árida hacia arco de luz matinal",
   "en": "Stone path climbs an arid slope toward an arch of morning light",
   "tags": [
    "camino",
    "piedra",
    "luz"
   ]
  },
  {
   "es": "Árbol retorcido brota entre grietas de roca gris bajo niebla rosada",
   "en": "Twisted tree sprouts from cracks in gray rock beneath pink mist",
   "tags": [
    "arbol",
    "roca",
    "niebla"
   ]
  },
  {
   "es": "Pino solitario se inclina sobre bloque de piedra junto a lago tranquilo al alba",
   "en": "Lone pine leans over a stone block beside a calm lake at dawn",
   "tags": [
    "pino",
    "lago",
    "alba"
   ]
  },
  {
   "es": "Raíz gruesa abraza piedra musgosa en ladera iluminada por sol bajo",
   "en": "Thick root embraces a mossy stone on a slope lit by low sun",
   "tags": [
    "raiz",
    "musgo",
    "ladera"
   ]
  },
  {
   "es": "Bonsái silvestre crece en fisura de peñasco con cielo anaranjado de amanecer",
   "en": "Wild bonsai grows in a fissure of a crag under an orange dawn sky",
   "tags": [
    "bonsai",
    "roca",
    "amanecer"
   ]
  },
  {
   "es": "Brote verde asoma entre adoquines rotos de plaza antigua con luz cálida",
   "en": "Green shoot emerges between broken cobblestones in an old plaza in warm light",
   "tags": [
    "brote",
    "plaza",
    "luz"
   ]
  },
  {
   "es": "Faro blanco se alza sobre acantilado negro frente a mar encendido al amanecer",
   "en": "White lighthouse rises on a black cliff facing a sea ablaze at dawn",
   "tags": [
    "faro",
    "acantilado",
    "amanecer"
   ]
  },
  {
   "es": "Faro rojo resiste olas altas en promontorio azul bajo primera luz",
   "en": "Red lighthouse withstands high waves on a blue headland in first light",
   "tags": [
    "faro",
    "olas",
    "promontorio"
   ]
  },
  {
   "es": "Haz de faro cruza niebla marina hacia bote diminuto al despuntar el día",
   "en": "Lighthouse beam cuts through sea fog toward a tiny boat at daybreak",
   "tags": [
    "faro",
    "niebla",
    "bote"
   ]
  },
  {
   "es": "Amanecer dorado enciende espigón de piedra con farol antiguo solitario",
   "en": "Golden sunrise ignites a stone jetty with an old solitary lantern",
   "tags": [
    "amanecer",
    "espigon",
    "farol"
   ]
  },
  {
   "es": "Ola gigante rompe contra faro inclinado con cielo carmesí de madrugada",
   "en": "Huge wave breaks against a leaning lighthouse under a crimson dawn sky",
   "tags": [
    "ola",
    "faro",
    "madrugada"
   ]
  },
  {
   "es": "Puerta gigante abierta en muro de piedra deja ver sendero luminoso al alba",
   "en": "Giant open door in a stone wall reveals a glowing path at dawn",
   "tags": [
    "puerta",
    "muro",
    "sendero"
   ]
  },
  {
   "es": "Escalera de caracol sube por torre ruinosa hacia claridad dorada del amanecer",
   "en": "Spiral staircase climbs a ruined tower toward golden morning brightness",
   "tags": [
    "escalera",
    "torre",
    "amanecer"
   ]
  },
  {
   "es": "Peldaños de mármol ascienden entre columnas hacia puerta de luz solar",
   "en": "Marble steps ascend between columns toward a doorway of sunlight",
   "tags": [
    "peldaños",
    "columnas",
    "luz"
   ]
  },
  {
   "es": "Portal de madera abierto en colina verde enmarca camino blanco hacia el sol",
   "en": "Open wooden portal on a green hill frames a white path toward the sun",
   "tags": [
    "portal",
    "colina",
    "sol"
   ]
  },
  {
   "es": "Escalera metálica cruza vacío brumoso hacia plataforma iluminada por aurora",
   "en": "Metal staircase crosses a misty void toward a platform lit by aurora",
   "tags": [
    "escalera",
    "plataforma",
    "aurora"
   ]
  },
  {
   "es": "Águila real solitaria planea sobre cañón dorado con alas extendidas al amanecer",
   "en": "Lone golden eagle glides over a golden canyon with wings spread at dawn",
   "tags": [
    "aguila",
    "canon",
    "amanecer"
   ]
  },
  {
   "es": "León macho solitario observa sabana iluminada desde roca alta al alba",
   "en": "Lone male lion watches a sunlit savanna from a high rock at dawn",
   "tags": [
    "leon",
    "sabana",
    "roca"
   ]
  },
  {
   "es": "Lobo ártico solitario aúlla en cresta nevada bajo luna gigante azulada",
   "en": "Lone arctic wolf howls on a snowy ridge beneath a huge blue moon",
   "tags": [
    "lobo",
    "nieve",
    "luna"
   ]
  },
  {
   "es": "Águila pescadora desciende hacia nido en acantilado con mar turquesa detrás",
   "en": "Osprey descends toward a nest on a cliff with turquoise sea behind",
   "tags": [
    "aguila",
    "acantilado",
    "mar"
   ]
  },
  {
   "es": "Lobo ibérico camina por pradera escarchada hacia luz rosada del horizonte",
   "en": "Iberian wolf walks across a frosty meadow toward pink horizon light",
   "tags": [
    "lobo",
    "pradera",
    "horizonte"
   ]
  }
 ],
 "cristiano_epico": [
  {
   "es": "Pastor de espaldas guiando rebaño por valle verde al amanecer, luz dorada única",
   "en": "Shepherd seen from behind leading flock through green valley at dawn, single golden light",
   "tags": [
    "pastor",
    "valle",
    "amanecer"
   ]
  },
  {
   "es": "Aguas tranquilas reflejando una sola luz dorada entre colinas oscuras",
   "en": "Still waters reflecting a single golden light between dark hills",
   "tags": [
    "aguas",
    "luz",
    "reflejo"
   ]
  },
  {
   "es": "Cayado de pastor clavado junto a arroyo claro bajo una sola luz lunar",
   "en": "Shepherd's staff planted beside a clear stream under single moonlight",
   "tags": [
    "cayado",
    "arroyo",
    "luna"
   ]
  },
  {
   "es": "Oveja solitaria bebiendo en remanso iluminado por un solo rayo de sol",
   "en": "Lone sheep drinking at a pool lit by a single sunbeam",
   "tags": [
    "oveja",
    "agua",
    "luz"
   ]
  },
  {
   "es": "Valle profundo atravesado por una sola franja de luz lunar sobre sendero",
   "en": "Deep valley crossed by a single strip of moonlight on a path",
   "tags": [
    "valle",
    "luna",
    "sendero"
   ]
  },
  {
   "es": "Monte solitario coronado por cruz lejana bajo primer rayo de amanecer",
   "en": "Lone mountain crowned by a distant cross under first sunrise ray",
   "tags": [
    "monte",
    "cruz",
    "amanecer"
   ]
  },
  {
   "es": "Cima rocosa iluminada por un solo rayo de sol naciente sobre nubes",
   "en": "Rocky summit lit by a single sunrise ray above clouds",
   "tags": [
    "cima",
    "amanecer",
    "nubes"
   ]
  },
  {
   "es": "Sendero empinado hacia el monte con una sola luz dorada al final",
   "en": "Steep path toward the mountain with a single golden light at its end",
   "tags": [
    "sendero",
    "monte",
    "luz"
   ]
  },
  {
   "es": "Amanecer sobre valle montañoso con una sola columna de luz tocando tierra",
   "en": "Sunrise over a mountain valley with a single column of light touching ground",
   "tags": [
    "amanecer",
    "valle",
    "luz"
   ]
  },
  {
   "es": "Cruz lejana recortada contra cielo rosado bajo una sola luz rosada",
   "en": "Distant cross silhouetted against rosy sky under a single rosy light",
   "tags": [
    "cruz",
    "cielo",
    "luz"
   ]
  },
  {
   "es": "Barca de madera sola en mar embravecido bajo nube negra y un rayo",
   "en": "Lone wooden boat on stormy sea beneath black cloud and one lightning bolt",
   "tags": [
    "barca",
    "tormenta",
    "rayo"
   ]
  },
  {
   "es": "Ola gigante iluminada por relámpago único frente a horizonte oscuro",
   "en": "Giant wave lit by a single lightning bolt against dark horizon",
   "tags": [
    "ola",
    "relámpago",
    "mar"
   ]
  },
  {
   "es": "Mar calmado al amanecer con barca pequeña y una franja de luz dorada",
   "en": "Calm sea at dawn with small boat and a single golden band of light",
   "tags": [
    "mar",
    "barca",
    "amanecer"
   ]
  },
  {
   "es": "Mástil de barca inclinado sobre olas oscuras bajo luz lunar única",
   "en": "Boat mast leaning over dark waves under single moonlight",
   "tags": [
    "mástil",
    "olas",
    "luna"
   ]
  },
  {
   "es": "Puerto tranquilo con barca amarrada y farol reflejado en agua nocturna",
   "en": "Quiet harbor with moored boat and lantern reflected on night water",
   "tags": [
    "puerto",
    "barca",
    "farol"
   ]
  },
  {
   "es": "Desierto inmenso bajo una sola columna de nube blanca iluminada",
   "en": "Vast desert beneath a single illuminated white pillar of cloud",
   "tags": [
    "desierto",
    "nube",
    "luz"
   ]
  },
  {
   "es": "Columna de fuego nocturna iluminando arena oscura y dunas lejanas",
   "en": "Night pillar of fire lighting dark sand and distant dunes",
   "tags": [
    "fuego",
    "noche",
    "dunas"
   ]
  },
  {
   "es": "Tienda solitaria en desierto con una luz cálida saliendo de su entrada",
   "en": "Lone tent in desert with warm light spilling from its entrance",
   "tags": [
    "tienda",
    "desierto",
    "luz"
   ]
  },
  {
   "es": "Camino de arena hacia montaña lejana bajo una sola luz violeta del desierto",
   "en": "Sand path toward distant mountain under a single violet desert light",
   "tags": [
    "camino",
    "desierto",
    "luz"
   ]
  },
  {
   "es": "Rocas del desierto con una sola sombra alargada bajo sol ardiente",
   "en": "Desert rocks with a single long shadow under blazing sun",
   "tags": [
    "rocas",
    "desierto",
    "sombra"
   ]
  },
  {
   "es": "Muralla antigua de piedra dorada bajo un solo rayo de sol al atardecer",
   "en": "Ancient golden stone wall under a single sunset ray",
   "tags": [
    "muralla",
    "piedra",
    "atardecer"
   ]
  },
  {
   "es": "Puerta monumental de madera y bronce entre sombras azules bajo una sola luz",
   "en": "Monumental wooden and bronze gate among blue shadows under a single light",
   "tags": [
    "puerta",
    "ciudad",
    "luz"
   ]
  },
  {
   "es": "Ciudad bíblica en colina con una sola torre iluminada por luz cálida",
   "en": "Biblical city on a hill with a single tower lit by warm light",
   "tags": [
    "ciudad",
    "torre",
    "colina"
   ]
  },
  {
   "es": "Escalinata de piedra subiendo hacia puerta abierta con luz interior",
   "en": "Stone stairway rising to an open gate with interior light",
   "tags": [
    "escalinata",
    "puerta",
    "luz"
   ]
  },
  {
   "es": "Callejón de piedra con arco antiguo y una sola lámpara encendida",
   "en": "Stone alley with ancient arch and a single lit lamp",
   "tags": [
    "callejón",
    "arco",
    "lámpara"
   ]
  },
  {
   "es": "León de pie sobre roca alta bajo un solo rayo de luz dorada",
   "en": "Lion standing on high rock under a single golden ray",
   "tags": [
    "león",
    "roca",
    "luz"
   ]
  },
  {
   "es": "Cordero blanco junto a arroyo claro bajo una luz suave del amanecer",
   "en": "White lamb beside clear stream under soft dawn light",
   "tags": [
    "cordero",
    "arroyo",
    "amanecer"
   ]
  },
  {
   "es": "Árbol frondoso solitario en colina con rayo de sol entre ramas",
   "en": "Lone leafy tree on hill with sunbeam through branches",
   "tags": [
    "árbol",
    "colina",
    "luz"
   ]
  },
  {
   "es": "Río cristalino cruzando valle oscuro bajo una sola franja de luz",
   "en": "Crystal river crossing dark valley under a single strip of light",
   "tags": [
    "río",
    "valle",
    "luz"
   ]
  },
  {
   "es": "Corona de espinas dorada sobre piedra con una sola luz lateral",
   "en": "Golden crown of thorns on stone with a single side light",
   "tags": [
    "corona",
    "piedra",
    "luz"
   ]
  }
 ],
 "ciudad_nocturna": [
  {
   "es": "calle amplia mojada con neón cian reflejado y figura pequeña con paraguas rojo al fondo",
   "en": "wide wet street with cyan neon reflection and a small red umbrella figure in the distance",
   "tags": [
    "noche",
    "neón",
    "lluvia",
    "escala"
   ]
  },
  {
   "es": "avenida curvada con farolas ámbar y silueta solitaria bajo lluvia fina",
   "en": "curving avenue with amber streetlamps and a lone silhouette in fine rain",
   "tags": [
    "noche",
    "lluvia",
    "silueta"
   ]
  },
  {
   "es": "plaza empedrada nocturna con charco enorme que refleja neón magenta y transeúnte con paraguas",
   "en": "cobblestone plaza at night with a huge puddle reflecting magenta neon and a passerby with umbrella",
   "tags": [
    "noche",
    "reflejo",
    "neón"
   ]
  },
  {
   "es": "bulevar nocturno con lluvia y neón violeta en asfalto, pareja diminuta bajo paraguas compartido",
   "en": "night boulevard with rain and violet neon on asphalt, a tiny couple under a shared umbrella",
   "tags": [
    "noche",
    "lluvia",
    "pareja"
   ]
  },
  {
   "es": "esquina urbana mojada con neón naranja y vendedor ambulante bajo toldo iluminado",
   "en": "wet city corner with orange neon and a street vendor under a lit awning",
   "tags": [
    "noche",
    "neón",
    "esquina"
   ]
  },
  {
   "es": "azotea alta con antena y silueta pequeña mirando skyline violeta al amanecer",
   "en": "high rooftop with antenna and a small silhouette watching a violet skyline at dawn",
   "tags": [
    "amanecer",
    "azotea",
    "skyline"
   ]
  },
  {
   "es": "terraza urbana nocturna con piscina pequeña reflejando luces y gato sentado en borde",
   "en": "urban terrace at night with a small pool reflecting lights and a cat sitting on the edge",
   "tags": [
    "noche",
    "terraza",
    "gato"
   ]
  },
  {
   "es": "skyline denso al atardecer con torre escalonada dominante y halcón planeando",
   "en": "dense skyline at sunset with a dominant stepped tower and a hawk gliding",
   "tags": [
    "atardecer",
    "skyline",
    "halcón"
   ]
  },
  {
   "es": "azotea con invernadero iluminado y figura diminuta regando plantas bajo cielo estrellado",
   "en": "rooftop with a lit greenhouse and a tiny figure watering plants under a starry sky",
   "tags": [
    "noche",
    "azotea",
    "invernadero"
   ]
  },
  {
   "es": "mirador de edificio con barandilla y pareja pequeña contemplando ciudad neblinosa",
   "en": "building lookout with railing and a small couple gazing at a misty city",
   "tags": [
    "mirador",
    "pareja",
    "niebla"
   ]
  },
  {
   "es": "callejón estrecho con escaleras de hierro y neón rojo reflejado en charcos, gato blanco al fondo",
   "en": "narrow alley with iron stairs and red neon reflected in puddles, a white cat in the distance",
   "tags": [
    "callejón",
    "neón",
    "gato"
   ]
  },
  {
   "es": "escalinata empinada entre muros con farol verde y figura pequeña subiendo con paraguas",
   "en": "steep staircase between walls with green lantern and a small figure climbing with umbrella",
   "tags": [
    "escalera",
    "farol",
    "escala"
   ]
  },
  {
   "es": "callejón húmedo con escalera de incendios y ropa tendida iluminada por neón turquesa",
   "en": "damp alley with fire escape and laundry lit by turquoise neon",
   "tags": [
    "callejón",
    "neón",
    "ropa"
   ]
  },
  {
   "es": "pasaje adoquinado con arco de piedra y bicicleta apoyada bajo luz ámbar",
   "en": "cobbled passage with stone arch and a bicycle leaning under amber light",
   "tags": [
    "pasaje",
    "bicicleta",
    "ámbar"
   ]
  },
  {
   "es": "escalera exterior curva con barandilla y silueta infantil saltando charco bajo lluvia",
   "en": "curved outdoor staircase with railing and a child silhouette jumping a puddle in rain",
   "tags": [
    "escalera",
    "lluvia",
    "infancia"
   ]
  },
  {
   "es": "puente ferroviario nocturno con tren de cercanías iluminado cruzando río y reflejos anaranjados",
   "en": "railway bridge at night with a lit commuter train crossing a river and orange reflections",
   "tags": [
    "puente",
    "tren",
    "noche"
   ]
  },
  {
   "es": "estación subterránea con andén vacío y tren rojo llegando entre vapor azul",
   "en": "underground station with empty platform and a red train arriving through blue steam",
   "tags": [
    "estación",
    "tren",
    "vapor"
   ]
  },
  {
   "es": "puente colgante peatonal con farolas y ciclista solitario cruzando bajo lluvia",
   "en": "pedestrian suspension bridge with lamps and a lone cyclist crossing in rain",
   "tags": [
    "puente",
    "ciclista",
    "lluvia"
   ]
  },
  {
   "es": "estación de tren al amanecer con reloj grande y viajero pequeño con maleta en andén",
   "en": "train station at dawn with a large clock and a small traveler with suitcase on platform",
   "tags": [
    "amanecer",
    "estación",
    "viajero"
   ]
  },
  {
   "es": "viaducto urbano con tranvía amarillo y silueta de niño mirando desde banco",
   "en": "urban viaduct with yellow tram and a child silhouette watching from a bench",
   "tags": [
    "viaducto",
    "tranvía",
    "niño"
   ]
  },
  {
   "es": "café esquinero con ventanal ámbar y silueta de camarero limpiando mostrador",
   "en": "corner café with amber window and a waiter silhouette wiping the counter",
   "tags": [
    "café",
    "ventana",
    "camarero"
   ]
  },
  {
   "es": "ventana iluminada en fachada oscura con gato mirando lluvia y reflejo de neón",
   "en": "lit window on a dark facade with a cat watching rain and neon reflection",
   "tags": [
    "ventana",
    "gato",
    "neón"
   ]
  },
  {
   "es": "terraza de café bajo toldo con mesa pequeña y cliente solitario leyendo bajo luz cálida",
   "en": "café terrace under awning with small table and a lone customer reading in warm light",
   "tags": [
    "café",
    "terraza",
    "lectura"
   ]
  },
  {
   "es": "balcón con ventana encendida y planta trepadora, figura pequeña con taza junto al cristal",
   "en": "balcony with glowing window and climbing plant, a tiny figure with cup by the glass",
   "tags": [
    "balcón",
    "ventana",
    "taza"
   ]
  },
  {
   "es": "cafetería nocturna con barra iluminada y estudiante solitario dibujando junto al ventanal",
   "en": "night café with lit bar and a lone student drawing by the window",
   "tags": [
    "café",
    "noche",
    "estudiante"
   ]
  },
  {
   "es": "metrópolis flotante al amanecer con torres curvas y pequeño transporte elevado entre nubes",
   "en": "floating metropolis at dawn with curved towers and a small elevated transport among clouds",
   "tags": [
    "futuro",
    "amanecer",
    "transporte"
   ]
  },
  {
   "es": "ciudad costera futurista con puerto circular y ferry luminoso entrando bajo cielo púrpura",
   "en": "futuristic coastal city with circular harbor and a luminous ferry entering under purple sky",
   "tags": [
    "futuro",
    "puerto",
    "ferry"
   ]
  },
  {
   "es": "avenida elevada con vehículo acuático y silueta de niño observando desde mirador",
   "en": "elevated avenue with aquatic vehicle and a child silhouette watching from a lookout",
   "tags": [
    "futuro",
    "avenida",
    "niño"
   ]
  },
  {
   "es": "plaza futurista con árbol metálico gigante y figura diminuta con paraguas transparente",
   "en": "futuristic plaza with giant metal tree and a tiny figure with transparent umbrella",
   "tags": [
    "futuro",
    "plaza",
    "escala"
   ]
  },
  {
   "es": "skyline de ciudad desértica con cúpulas solares y explorador pequeño en azotea",
   "en": "desert city skyline with solar domes and a small explorer on a rooftop",
   "tags": [
    "futuro",
    "desierto",
    "explorador"
   ]
  }
 ],
 "anime_gotico": [
  {
   "es": "chica con capa rosa de espaldas mira luna cian gigante sobre mar negro",
   "en": "pink-cloaked girl seen from behind gazes at a giant cyan moon over a black sea",
   "tags": [
    "luna",
    "mar",
    "capa"
   ]
  },
  {
   "es": "viajero con farol de espaldas contempla luna morada enorme entre pilares verticales",
   "en": "traveler with a lantern, seen from behind, contemplates a huge purple moon between vertical pillars",
   "tags": [
    "luna",
    "farol",
    "pilares"
   ]
  },
  {
   "es": "caballero plateado de espaldas observa astro rosa gigante sobre ciudad lejana",
   "en": "silver knight seen from behind watches a giant pink star above a distant city",
   "tags": [
    "astro",
    "caballero",
    "ciudad"
   ]
  },
  {
   "es": "sacerdotisa con velo de espaldas frente a luna turquesa enorme reflejada en lago quieto",
   "en": "veiled priestess seen from behind faces a huge turquoise moon reflected in a still lake",
   "tags": [
    "luna",
    "lago",
    "velo"
   ]
  },
  {
   "es": "músico de espaldas toca violín ante luna lavanda gigante sobre tejados morados",
   "en": "musician seen from behind plays violin before a giant lavender moon above purple rooftops",
   "tags": [
    "luna",
    "violín",
    "tejados"
   ]
  },
  {
   "es": "exploradora de espaldas contempla ciudad vaporwave morada entre ruinas góticas bajo luna cian",
   "en": "explorer seen from behind gazes at a purple vaporwave city among gothic ruins under a cyan moon",
   "tags": [
    "ciudad",
    "ruina",
    "luna"
   ]
  },
  {
   "es": "ladrón encapuchado de espaldas observa torre gótica sobre ciudad cian bajo luna enorme",
   "en": "hooded thief seen from behind watches a gothic tower above a cyan city under a huge moon",
   "tags": [
    "torre",
    "ciudad",
    "luna"
   ]
  },
  {
   "es": "bailarina de espaldas mira plaza vaporwave rosa con columnas verticales y luna gigante",
   "en": "ballerina seen from behind looks at a pink vaporwave plaza with vertical columns and a giant moon",
   "tags": [
    "plaza",
    "columnas",
    "luna"
   ]
  },
  {
   "es": "peregrino de espaldas camina hacia arco gótico frente ciudad morada bajo luna turquesa",
   "en": "pilgrim seen from behind walks toward a gothic arch facing a purple city under a turquoise moon",
   "tags": [
    "arco",
    "ciudad",
    "luna"
   ]
  },
  {
   "es": "piloto de espaldas contempla ruina gótica sumergida bajo ciudad vaporwave y luna lavanda",
   "en": "pilot seen from behind contemplates a sunken gothic ruin below a vaporwave city and lavender moon",
   "tags": [
    "ruina",
    "ciudad",
    "luna"
   ]
  },
  {
   "es": "monja de espaldas observa vitral rosa gigante dentro de catedral morada bajo luna cian",
   "en": "nun seen from behind observes a giant pink stained glass window inside a purple cathedral under a cyan moon",
   "tags": [
    "vitral",
    "catedral",
    "luna"
   ]
  },
  {
   "es": "sacerdote de espaldas camina hacia altar cian bajo vitral rosa enorme y luna morada",
   "en": "priest seen from behind walks toward a cyan altar beneath a huge pink window and purple moon",
   "tags": [
    "altar",
    "vitral",
    "luna"
   ]
  },
  {
   "es": "caballero de espaldas mira rosetón rosa gigante en catedral vaporwave morada bajo luna cian",
   "en": "knight seen from behind looks at a giant pink rose window in a purple vaporwave cathedral under a cyan moon",
   "tags": [
    "rosetón",
    "catedral",
    "luna"
   ]
  },
  {
   "es": "cantante de espaldas contempla vitral rosa proyectado sobre nave catedralicia cian bajo luna morada",
   "en": "singer seen from behind contemplates a pink stained glass glow cast across a cyan cathedral nave under a purple moon",
   "tags": [
    "vitral",
    "nave",
    "luna"
   ]
  },
  {
   "es": "huérfana de espaldas observa luz rosa de vitral sobre catedral gótica sumergida bajo luna cian",
   "en": "orphan girl seen from behind watches pink window light across a sunken gothic cathedral under a cyan moon",
   "tags": [
    "catedral",
    "luz",
    "luna"
   ]
  },
  {
   "es": "jardinera de espaldas contempla estatua de ángel sobre agua negra con flores rosas bajo luna morada",
   "en": "gardener seen from behind contemplates an angel statue above black water with pink flowers under a purple moon",
   "tags": [
    "estatua",
    "flores",
    "agua"
   ]
  },
  {
   "es": "monje de espaldas mira estatua femenina cian emergiendo de agua oscura con lirios bajo luna rosa",
   "en": "monk seen from behind looks at a cyan female statue rising from dark water with lilies under a pink moon",
   "tags": [
    "estatua",
    "lirios",
    "agua"
   ]
  },
  {
   "es": "cartógrafa de espaldas observa estatua gótica rodeada de flores moradas en lago negro bajo luna cian",
   "en": "cartographer seen from behind observes a gothic statue surrounded by purple flowers in a black lake under a cyan moon",
   "tags": [
    "estatua",
    "lago",
    "flores"
   ]
  },
  {
   "es": "niño de espaldas contempla estatua de doncella sobre agua oscura bajo luna rosa",
   "en": "child seen from behind contemplates a maiden statue above dark water under a pink moon",
   "tags": [
    "estatua",
    "agua",
    "luna"
   ]
  },
  {
   "es": "sacerdotisa de espaldas mira estatua alada entre flores cian en agua negra bajo luna morada",
   "en": "priestess seen from behind looks at a winged statue among cyan flowers in black water under a purple moon",
   "tags": [
    "estatua",
    "flores",
    "agua"
   ]
  },
  {
   "es": "dama de espaldas contempla reloj gigante morado entre rosas rosa sobre pedestal gótico bajo luna cian",
   "en": "lady seen from behind contemplates a giant purple clock among pink roses on a gothic pedestal under a cyan moon",
   "tags": [
    "reloj",
    "rosas",
    "luna"
   ]
  },
  {
   "es": "poeta de espaldas observa calavera elegante cian coronada de rosas bajo luna rosa",
   "en": "poet seen from behind observes an elegant cyan skull crowned with roses under a pink moon",
   "tags": [
    "calavera",
    "rosas",
    "luna"
   ]
  },
  {
   "es": "relojero de espaldas mira reloj gigante rosa entre rosas moradas y calavera bajo luna cian",
   "en": "clockmaker seen from behind looks at a giant pink clock among purple roses and a skull under a cyan moon",
   "tags": [
    "reloj",
    "rosas",
    "calavera"
   ]
  },
  {
   "es": "bailarina de espaldas contempla calavera de mármol con rosa cian sobre agua negra bajo luna morada",
   "en": "ballerina seen from behind contemplates a marble skull with a cyan rose above black water under a purple moon",
   "tags": [
    "calavera",
    "rosa",
    "agua"
   ]
  },
  {
   "es": "ermitaño de espaldas observa reloj astral morado entre rosas rosa y calavera bajo luna cian",
   "en": "hermit seen from behind observes a purple astral clock among pink roses and a skull under a cyan moon",
   "tags": [
    "reloj",
    "rosas",
    "calavera"
   ]
  },
  {
   "es": "estudiante de espaldas camina por pasillo infinito morado con luces cian y luna rosa",
   "en": "student seen from behind walks down an endless purple corridor with cyan lights and a pink moon",
   "tags": [
    "pasillo",
    "luces",
    "luna"
   ]
  },
  {
   "es": "monje de espaldas sube escalera infinita rosa hacia vitral cian gigante bajo luna morada",
   "en": "monk seen from behind climbs an endless pink staircase toward a giant cyan stained glass window under a purple moon",
   "tags": [
    "escalera",
    "vitral",
    "luna"
   ]
  },
  {
   "es": "arquitecto de espaldas observa escalera espiral morada descendiendo hacia luna rosa enorme",
   "en": "architect seen from behind observes a purple spiral staircase descending toward a huge pink moon",
   "tags": [
    "escalera",
    "espiral",
    "luna"
   ]
  },
  {
   "es": "aprendiz de espaldas camina por pasillo cian con columnas verticales bajo luna morada",
   "en": "apprentice seen from behind walks through a cyan corridor with vertical columns under a purple moon",
   "tags": [
    "pasillo",
    "columnas",
    "luna"
   ]
  },
  {
   "es": "sacerdote de espaldas sube escalera infinita lavanda hacia astro rosa gigante",
   "en": "priest seen from behind climbs an endless lavender staircase toward a giant pink star",
   "tags": [
    "escalera",
    "astro",
    "luna"
   ]
  }
 ],
 "samurai_yokai": [
  {
   "es": "Samurái diminuto de espaldas ante colosal escarabajo yōkai bajo torii roto al anochecer",
   "en": "Tiny samurai seen from behind facing a colossal horned beetle yokai beneath a broken torii at dusk",
   "tags": [
    "samurái",
    "criatura",
    "torii",
    "anochecer"
   ]
  },
  {
   "es": "Samurái de espaldas ante enorme yōkai simio de piedra en bosque de bambú al alba",
   "en": "Samurai from behind facing a huge stone ape yokai in a bamboo forest at dawn",
   "tags": [
    "samurái",
    "criatura",
    "bambú",
    "alba"
   ]
  },
  {
   "es": "Samurái de espaldas ante gigantesca polilla yōkai de alas lunares sobre escalinata de templo brumoso",
   "en": "Samurai from behind facing a giant moon-winged moth yokai above misty temple steps",
   "tags": [
    "samurái",
    "criatura",
    "templo",
    "niebla"
   ]
  },
  {
   "es": "Samurái de espaldas ante colosal serpiente yōkai enroscada en puerta de montaña al crepúsculo",
   "en": "Samurai from behind facing a colossal serpent yokai coiled around a mountain gate at twilight",
   "tags": [
    "samurái",
    "criatura",
    "montaña",
    "crepúsculo"
   ]
  },
  {
   "es": "Samurái de espaldas ante enorme grulla yōkai de ojos farol en arrozal inundado nocturno",
   "en": "Samurai from behind facing a huge crane yokai with lantern eyes in a flooded rice field at night",
   "tags": [
    "samurái",
    "criatura",
    "arrozal",
    "noche"
   ]
  },
  {
   "es": "Peregrino de espaldas ante zorro enorme de nueve colas de fuego pálido en puente nevado nocturno",
   "en": "Small pilgrim from behind facing a huge nine-tailed fox of pale fire on a snowy bridge at night",
   "tags": [
    "zorro",
    "puente",
    "nieve",
    "noche"
   ]
  },
  {
   "es": "Monje de espaldas ante colosal zorro de nueve colas de hojas otoñales en bosque de cedros",
   "en": "Monk from behind facing a colossal nine-tailed fox of autumn leaves in a cedar forest",
   "tags": [
    "zorro",
    "bosque",
    "otoño",
    "espíritu"
   ]
  },
  {
   "es": "Viajero de espaldas ante enorme zorro de nueve colas estrelladas sobre torii bajo luna llena",
   "en": "Traveler from behind facing a huge nine-tailed fox with starry tails above a torii under a full moon",
   "tags": [
    "zorro",
    "torii",
    "luna",
    "espíritu"
   ]
  },
  {
   "es": "Niña de espaldas ante zorro gigante de nueve colas de niebla blanca sobre templo al alba",
   "en": "Child from behind facing a giant nine-tailed fox of white mist above a temple at dawn",
   "tags": [
    "zorro",
    "templo",
    "niebla",
    "alba"
   ]
  },
  {
   "es": "Guerrero de espaldas ante enorme zorro de nueve colas de rayo azul en valle de bambú",
   "en": "Warrior from behind facing a huge nine-tailed fox of blue lightning in a bamboo valley",
   "tags": [
    "zorro",
    "rayo",
    "bambú",
    "valle"
   ]
  },
  {
   "es": "Peregrino diminuto de espaldas ante torii rojo colosal emergiendo de lago brumoso al amanecer",
   "en": "Tiny pilgrim from behind facing a colossal red torii rising from a misty lake at sunrise",
   "tags": [
    "torii",
    "lago",
    "niebla",
    "amanece"
   ]
  },
  {
   "es": "Monje de espaldas ante enorme torii de piedra rodeado por serpientes yōkai de nube al crepúsculo",
   "en": "Monk from behind facing a huge stone torii encircled by cloud yokai serpents at dusk",
   "tags": [
    "torii",
    "criatura",
    "nube",
    "crepúsculo"
   ]
  },
  {
   "es": "Viajero de espaldas ante puerta de templo inmensa con faroles yōkai encendidos en niebla",
   "en": "Traveler from behind facing an immense temple gate with glowing lantern yokai in fog",
   "tags": [
    "templo",
    "criatura",
    "farol",
    "niebla"
   ]
  },
  {
   "es": "Samurái de espaldas ante torii enorme cubierto de musgo luminoso en valle neblinoso",
   "en": "Samurai from behind facing a huge torii covered in glowing moss in a misty valley",
   "tags": [
    "torii",
    "musgo",
    "valle",
    "niebla"
   ]
  },
  {
   "es": "Sacerdote de espaldas ante pagoda colossal de templo emergiendo de niebla plateada bajo luna",
   "en": "Priest from behind facing a colossal temple pagoda emerging from silver fog under the moon",
   "tags": [
    "pagoda",
    "templo",
    "niebla",
    "luna"
   ]
  },
  {
   "es": "Rōnin de espaldas ante oni colosal de un ojo con máscara de astas en cueva volcánica",
   "en": "Ronin from behind facing a colossal one-eyed oni wearing an antler mask in a volcanic cave",
   "tags": [
    "oni",
    "máscara",
    "cueva",
    "volcán"
   ]
  },
  {
   "es": "Guardián de santuario de espaldas ante oni enorme de máscara de porcelana agrietada en cruce brumoso",
   "en": "Shrine keeper from behind facing a huge oni with a cracked porcelain mask at a foggy crossroads",
   "tags": [
    "oni",
    "máscara",
    "cruce",
    "niebla"
   ]
  },
  {
   "es": "Guerrero de espaldas ante oni gigante de máscara de paja tejida bajo luna roja",
   "en": "Warrior from behind facing a giant oni with a woven straw mask under a red moon",
   "tags": [
    "oni",
    "máscara",
    "paja",
    "luna"
   ]
  },
  {
   "es": "Monje de espaldas ante oni enorme de máscara zorro de madera en templo de bambú",
   "en": "Monk from behind facing a huge oni with a wooden fox mask in a bamboo temple",
   "tags": [
    "oni",
    "máscara",
    "templo",
    "bambú"
   ]
  },
  {
   "es": "Viajero de espaldas ante oni colosal de máscara de hierro en puerta de montaña nevada",
   "en": "Traveler from behind facing a colossal oni with an iron mask at a snowy mountain gate",
   "tags": [
    "oni",
    "máscara",
    "montaña",
    "nieve"
   ]
  },
  {
   "es": "Pescador de espaldas ante dragón de agua colosal emergiendo de río bajo luna",
   "en": "Fisherman from behind facing a colossal water dragon rising from a moonlit river",
   "tags": [
    "dragón",
    "agua",
    "río",
    "luna"
   ]
  },
  {
   "es": "Monje de espaldas ante dragón de viento enorme formado por nubes arremolinadas sobre templo en acantilado",
   "en": "Monk from behind facing a huge wind dragon formed of swirling clouds above a cliff temple",
   "tags": [
    "dragón",
    "viento",
    "templo",
    "acantilado"
   ]
  },
  {
   "es": "Samurái de espaldas ante dragón de río enorme enroscado en torii inundado al atardecer",
   "en": "Samurai from behind facing a huge river dragon coiled around a flooded torii at sunset",
   "tags": [
    "dragón",
    "río",
    "torii",
    "atardecer"
   ]
  },
  {
   "es": "Viajero de espaldas ante dragón de viento gigante de hojas verdes en paso montañoso al alba",
   "en": "Traveler from behind facing a giant wind dragon of green leaves at a mountain pass at dawn",
   "tags": [
    "dragón",
    "viento",
    "hojas",
    "alba"
   ]
  },
  {
   "es": "Barquero de espaldas ante dragón de lluvia colosal sobre mar tempestuoso y puerta marina",
   "en": "Boatman from behind facing a colossal rain dragon above a stormy sea gate",
   "tags": [
    "dragón",
    "lluvia",
    "mar",
    "puerta"
   ]
  },
  {
   "es": "Viajero de espaldas ante luna roja enorme sobre puente arqueado de aldea dormida",
   "en": "Traveler from behind facing a huge red moon over an arched bridge in a sleeping village",
   "tags": [
    "luna",
    "puente",
    "aldea",
    "noche"
   ]
  },
  {
   "es": "Aldeano de espaldas ante yōkai farol colosal en puente de madera bajo luna roja",
   "en": "Villager from behind facing a colossal lantern yokai on a wooden bridge under a red moon",
   "tags": [
    "yōkai",
    "puente",
    "luna",
    "aldea"
   ]
  },
  {
   "es": "Monje de espaldas ante puente gigante de piedra sobre aldea cubierta por niebla rojiza",
   "en": "Monk from behind facing a giant stone bridge above a village covered in reddish mist",
   "tags": [
    "puente",
    "aldea",
    "niebla",
    "piedra"
   ]
  },
  {
   "es": "Niño de espaldas ante sombra yōkai gigante bajo puente de aldea con luna roja",
   "en": "Child from behind facing a giant shadow yokai beneath a village bridge with a red moon",
   "tags": [
    "yōkai",
    "sombra",
    "puente",
    "luna"
   ]
  },
  {
   "es": "Samurái de espaldas ante luna roja colosal sobre puente brumoso de aldea con faroles",
   "en": "Samurai from behind facing a colossal red moon over a foggy village bridge with lanterns",
   "tags": [
    "samurái",
    "luna",
    "puente",
    "aldea"
   ]
  }
 ]
};

function _hashBanco(s) { let h = 5381; s = String(s || ''); for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return Math.abs(h); }

/* Devuelve hasta n motivos del género, repartidos sin repetir (semilla estable). lang: 'es' | 'en'. */
function getDisplateMotivos(generoId, n, seed, lang) {
  const lista = DISPLATE_BANCO[generoId] || [];
  if (!lista.length) return [];
  const campo = lang === 'en' ? 'en' : 'es';
  const total = Math.min(Math.max(parseInt(n, 10) || 3, 1), lista.length);
  const paso = Math.max(1, Math.floor(lista.length / total));
  const ini = _hashBanco(seed) % lista.length;
  const res = [];
  for (let i = 0; i < total; i++) res.push(lista[(ini + i * paso) % lista.length][campo]);
  return res;
}

window.DISPLATE_BANCO = DISPLATE_BANCO;
window.getDisplateMotivos = getDisplateMotivos;
