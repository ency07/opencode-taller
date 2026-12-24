/* IDEAS PARA DIBUJAR — propone qué se ve según lo que la persona escribió en «Tu idea».
   1) pasaje bíblico reconocido, 2) motivos aprobados y 3) todos los bancos del mercado (objetos solos y combinados, y los personales).
   Con clave de IA, además pide ideas nuevas: se guardan en el banco «Ideas de IA» (aparte, sin alimentar solo al motor) y viajan con la sincronización.
   No cambia el motor: la persona elige una y la página la pone como motivo de las fichas. */
(function () {
  'use strict';
  var BANCO_IA = 'Ideas de IA', BANCO_BIBLIA = 'Escenas de la Biblia';
  /* l = nombres del libro, c = capítulo, k = cómo lo llama la gente. Solo cosas que el pasaje nombra. */
  var PASAJES = [
    { l: ['salmo', 'salmos', 'psalm', 'psalms'], c: 23, k: /buen pastor|good shepherd|jehova es mi pastor/, es: ['un valle con forma de boca abierta y una oveja que sale de ella', 'una copa que revienta de llena y arrastra lo que hay en la mesa', 'enemigos en sombra que miran una mesa a la que no pueden sentarse', 'una oveja dormida tranquila entre sombras con colmillos', 'una huella de pastor y cuatro pezuñas que cruzan la oscuridad', 'una corriente tranquila que refleja al pastor donde debería estar la oveja'], en: ['a valley shaped like an open mouth with a sheep walking out of it', 'a cup bursting from fullness and sweeping everything off the table', 'enemies in shadow staring at a table where they cannot sit', 'a sheep sleeping calmly among shadows with fangs', 'one shepherd footprint and four hoofprints crossing the dark', 'still water reflecting the shepherd where the sheep should be'] },
    { l: ['salmo', 'salmos', 'psalm', 'psalms'], c: 91, k: /bajo sus alas|under his wings/, es: ['unas alas enormes que cubren a un polluelo', 'unas plumas que hacen de escudo contra las flechas', 'un león y una serpiente bajo el mismo pie', 'una fortaleza en pie bajo una noche llena de flechas'], en: ['huge wings covering a chick', 'a shield full of arrows that never went through', 'a lion and a serpent under the same foot', 'a fortress standing under a night full of arrows'] },
    { l: ['salmo', 'salmos', 'psalm', 'psalms'], c: 1, k: null, es: ['un árbol con raíces profundas junto a una corriente de agua', 'paja que se lleva el viento', 'una rama cargada de fruto con una hoja que no se seca'], en: ['a tree with deep roots beside a stream of water', 'chaff blown away by the wind', 'a branch full of fruit with a leaf that never withers'] },
    { l: ['salmo', 'salmos', 'psalm', 'psalms'], c: 46, k: null, es: ['un arco roto y una lanza partida', 'un monte que se hunde en el mar mientras una torre sigue firme', 'unos escudos amontonados que arden'], en: ['a broken bow and a shattered spear', 'a mountain falling into the sea while a tower stands firm', 'a war chariot in flames'] },
    { l: ['genesis'], c: [6, 7, 8, 9], k: /\bnoe\b|\bnoah\b|diluvio|\bark\b|\barca de noe/, es: ['un arca sobre olas gigantes', 'una paloma con una hoja de olivo en el pico', 'un cuervo que sobrevuela aguas sin orilla'], en: ['an ark on giant waves', 'a dove with an olive leaf in its beak', 'a raven flying over endless waters'] },
    { l: ['exodo', 'exodus'], c: 3, k: /zarza|burning bush/, es: ['una zarza en llamas que no se consume', 'unas sandalias dejadas en el suelo frente al fuego', 'un cayado de pastor iluminado por una zarza ardiente'], en: ['a burning bush that is not consumed', 'a pair of sandals left on the ground in front of the fire', 'a shepherd staff lit by a burning bush'] },
    { l: ['exodo', 'exodus'], c: 12, k: /\bpascua\b|passover/, es: ['un dintel de puerta marcado con sangre', 'un cordero sin mancha atado a una puerta', 'unas sandalias puestas y un bastón listos para salir de noche'], en: ['a doorframe marked with blood', 'a spotless lamb tied to a door', 'sandals on and a staff in hand ready to leave at night'] },
    { l: ['exodo', 'exodus'], c: 14, k: /mar rojo|red sea/, es: ['dos muros de agua abiertos con un camino seco en medio', 'una vara levantada que parte el mar', 'ruedas de carros egipcios tragadas por el agua'], en: ['two walls of water with a dry path between them', 'a raised staff splitting the sea', 'egyptian chariot wheels swallowed by water'] },
    { l: ['josue', 'joshua'], c: 6, k: /jerico|jericho/, es: ['una muralla que se derrumba', 'siete cuernos de carnero que suenan a la vez', 'una trompeta de cuerno frente a una puerta cerrada'], en: ['a city wall collapsing', 'seven ram horns blowing at once', 'a ram horn trumpet facing a shut gate'] },
    { l: ['jueces', 'judges'], c: 7, k: /gedeon|gideon/, es: ['un cántaro roto con una antorcha encendida adentro', 'una trompeta y una antorcha cruzadas', 'manos que levantan antorchas en plena noche'], en: ['a broken jar with a burning torch inside', 'a trumpet and a torch crossed', 'hands raising torches in the dead of night'] },
    { l: ['1 samuel', 'i samuel', 'primera de samuel'], c: 17, k: /goliat|goliath/, es: ['una honda girando con una piedra', 'cinco piedras lisas de río en una mano', 'un casco de gigante hundido en la tierra', 'una espada enorme clavada junto a una honda pequeña'], en: ['a sling spinning with a stone', 'five smooth river stones in a hand', 'a giant helmet sunk into the ground', 'a huge sword stuck in the ground next to a small sling'] },
    { l: ['1 reyes', '1 kings', 'i reyes'], c: 18, k: /monte carmelo|mount carmel/, es: ['un altar empapado consumido por fuego que cae del cielo', 'una nube pequeña con forma de mano sobre el mar', 'doce piedras apiladas en un altar'], en: ['a soaked altar consumed by fire falling from heaven', 'a small cloud shaped like a hand over the sea', 'twelve stones stacked into an altar'] },
    { l: ['isaias', 'isaiah'], c: 40, k: null, es: ['un águila que sube con las alas abiertas', 'hierba seca y una flor marchita junto a un libro que permanece', 'una balanza donde las naciones pesan menos que el polvo'], en: ['an eagle rising with open wings', 'withered grass and a faded flower beside a book that remains', 'a balance where nations weigh less than dust'] },
    { l: ['isaias', 'isaiah'], c: 53, k: null, es: ['un cordero en silencio frente a unas tijeras de esquilar', 'una raíz que brota de tierra seca', 'una espalda marcada por heridas'], en: ['a silent lamb in front of shears', 'a root growing out of dry ground', 'a back marked by wounds'] },
    { l: ['jeremias', 'jeremiah'], c: 18, k: /alfarero|potter/, es: ['unas manos de alfarero que rehacen una vasija en el torno', 'una vasija deforme volviendo a tomar forma', 'barro fresco sobre un torno que gira'], en: ['potter hands remaking a vessel on the wheel', 'a misshapen vessel taking form again', 'fresh clay on a spinning wheel'] },
    { l: ['ezequiel', 'ezekiel'], c: 37, k: /huesos secos|dry bones/, es: ['huesos secos que se levantan de un valle', 'un esqueleto que se cubre de tendones y carne', 'un viento que entra en unas costillas vacías'], en: ['dry bones rising from a valley', 'a skeleton being covered with sinew and flesh', 'wind entering an empty rib cage'] },
    { l: ['daniel'], c: 3, k: /horno de fuego|sadrac|fiery furnace|shadrach/, es: ['un horno ardiente con cuatro figuras de pie', 'unas cuerdas sueltas en la boca de un horno encendido', 'una estatua de oro frente a tres hombres que no se arrodillan'], en: ['a blazing furnace with four figures standing', 'loose ropes at the mouth of a burning furnace', 'a golden statue in front of three men who will not kneel'] },
    { l: ['daniel'], c: 6, k: /foso de los leones|lions? den/, es: ['un león con la boca cerrada echado junto a un hombre que ora', 'un foso visto desde arriba con ojos que brillan', 'una piedra sellada sobre la boca de un foso'], en: ['a lion with its mouth shut lying beside a praying man', 'a den seen from above with glowing eyes', 'a sealed stone over the mouth of a den'] },
    { l: ['jonas', 'jonah'], c: [1, 2], k: /gran pez|jonas y la ballena|big fish/, es: ['un pez enorme que sube desde el fondo', 'un barco a punto de partirse en la tormenta', 'un hombre que ora dentro de las costillas de un pez gigante'], en: ['an enormous fish rising from the deep', 'a ship about to break in the storm', 'a man praying inside the ribs of a giant fish'] },
    { l: ['mateo', 'matthew'], c: 5, k: /sal de la tierra|salt of the earth|bienaventuranzas/, es: ['un puñado de sal que cae de una mano', 'una lámpara encendida sobre un candelero', 'una ciudad iluminada en lo alto de un monte'], en: ['a handful of salt falling from a hand', 'a lit lamp on its stand', 'a lit city on top of a hill'] },
    { l: ['mateo', 'matthew'], c: 7, k: /casa sobre la roca|house on the rock/, es: ['una casa sobre roca en plena tormenta', 'una casa que se hunde en la arena', 'una puerta angosta junto a una puerta ancha', 'un lobo vestido con piel de oveja'], en: ['a house on rock in the middle of a storm', 'a house sinking into sand', 'a narrow gate next to a wide gate', 'a wolf dressed in sheepskin'] },
    { l: ['mateo', 'matthew'], c: 14, k: /camina sobre el agua|walks? on water/, es: ['una mano fuerte que agarra otra entre las olas', 'una barca pequeña en olas gigantes', 'cinco panes y dos peces'], en: ['a strong hand grabbing another among the waves', 'a small boat in giant waves', 'five loaves and two fish'] },
    { l: ['mateo', 'matthew'], c: 21, k: /domingo de ramos|palm sunday|mesas del templo/, es: ['un burro que avanza sobre mantos y ramas', 'una mesa de cambistas que se vuelca con monedas en el aire', 'una higuera seca hasta la raíz'], en: ['a donkey walking over cloaks and branches', 'a money changers table flipping with coins in the air', 'a fig tree withered to the root'] },
    { l: ['marcos', 'mark'], c: 4, k: /sembrador|sower|calma la tormenta/, es: ['un sembrador que lanza semillas al viento', 'una semilla de mostaza junto a un árbol enorme', 'una barca en calma con la tormenta partida detrás'], en: ['a sower throwing seeds into the wind', 'a mustard seed beside an enormous tree', 'a boat at rest with the storm split behind it'] },
    { l: ['lucas', 'luke'], c: 15, k: /hijo prodigo|prodigal|oveja perdida|lost sheep/, es: ['una oveja cargada sobre los hombros de un pastor', 'unas sandalias rotas en el camino de regreso a casa', 'un anillo y una túnica nueva que esperan en la puerta', 'una moneda perdida que brilla en el suelo'], en: ['a sheep carried on a shepherd shoulders', 'broken sandals on the road back home', 'a ring and a new robe waiting at the door', 'a lost coin shining on the floor'] },
    { l: ['juan', 'john'], c: 3, k: null, es: ['una serpiente de bronce levantada en un asta', 'un viento que lo dobla todo y nadie sabe de dónde viene', 'una lámpara que parte la oscuridad en dos'], en: ['a bronze serpent lifted up on a pole', 'a wind bending everything and no one knows where it comes from', 'a lamp splitting the darkness in two'] },
    { l: ['juan', 'john'], c: 8, k: /luz del mundo|light of the world/, es: ['una lámpara encendida que rompe la oscuridad', 'unas piedras que caen de manos que se abren', 'un dedo que escribe en la tierra', 'una cadena abierta en el suelo'], en: ['a burning lamp breaking the darkness', 'stones dropping from hands that open', 'a finger writing on the ground', 'an open chain on the floor'] },
    { l: ['juan', 'john'], c: 10, k: null, es: ['un pastor plantado entre un lobo y su rebaño', 'la puerta de un redil abierta de noche', 'un ladrón que salta la cerca del redil'], en: ['a shepherd standing between a wolf and his flock', 'the gate of a sheepfold open at night', 'a thief climbing over the sheepfold fence'] },
    { l: ['juan', 'john'], c: 15, k: /vid verdadera|true vine/, es: ['una vid gruesa con racimos llenos', 'una rama seca que arde en el fuego', 'unas tijeras de podar junto a un brote nuevo'], en: ['a thick vine with full clusters', 'a dry branch burning in the fire', 'pruning shears beside a new shoot on the vine'] },
    { l: ['juan', 'john'], c: 20, k: /tumba vacia|empty tomb|resurreccion|resurrection/, es: ['una piedra enorme rodada de una tumba vacía', 'unos lienzos doblados sobre una losa', 'una mano con la marca de un clavo'], en: ['a huge stone rolled away from an empty tomb', 'folded linen cloths on a slab', 'a hand with the mark of a nail'] },
    { l: ['hechos', 'acts'], c: 2, k: /pentecostes|pentecost/, es: ['lenguas de fuego que bajan sobre un grupo', 'un viento fuerte que abre las ventanas de una casa', 'una llama que se reparte en muchas'], en: ['tongues of fire coming down over a group', 'a strong wind bursting open the windows of a house', 'one flame dividing into many'] },
    { l: ['2 corintios', '2 corinthians', 'ii corintios'], c: 4, k: /vasos de barro|jars of clay/, es: ['una vasija de barro agrietada con luz que sale por las grietas', 'un tesoro guardado en una olla rota', 'una vasija golpeada que no se quiebra'], en: ['a cracked clay jar with light coming through the cracks', 'a treasure kept in a broken pot', 'a beaten vessel that does not shatter'] },
    { l: ['efesios', 'ephesians'], c: 6, k: /armadura de dios|armor of god/, es: ['un casco, un escudo y una espada apoyados y listos', 'un escudo que apaga flechas encendidas', 'un guerrero de rodillas con la armadura puesta'], en: ['a helmet, a shield and a sword leaning and ready', 'a shield putting out flaming arrows', 'a warrior on his knees in full armor'] },
    { l: ['apocalipsis', 'revelation'], c: 5, k: /leon de juda|lion of judah/, es: ['un león cuya sombra es un cordero', 'un rollo con siete sellos', 'un cordero de pie con marcas de sacrificio'], en: ['a lion whose shadow is a lamb', 'a scroll with seven seals', 'a lamb standing with the marks of sacrifice'] },
    { l: ['apocalipsis', 'revelation'], c: 19, k: /caballo blanco|white horse/, es: ['un caballo blanco que embiste de frente', 'muchas coronas sobre una sola cabeza en sombra', 'una espada afilada que sale de la boca del jinete'], en: ['a white horse charging head-on', 'many crowns on a single shadowed head', 'a sharp sword coming out of the mouth of the rider'] },
    { l: ['mateo', 'matthew'], c: 3, k: /espiritu santo|holy spirit|bautismo de jesus|baptism of jesus/, es: ['una paloma que baja mientras el cielo se abre', 'una paloma que desciende sobre un hombre que sale del agua', 'el cielo abierto en dos sobre el agua'], en: ['a dove descending while the heavens open', 'a dove descending on a man coming up from the water', 'the heavens split open over the water'] }
  ];
  /* Ideas con choque, en el mismo orden que PASAJES: algo está pasando, no una estampa quieta. Son las primeras que se ofrecen. */
  var FUERTES = [
    [["una oveja que pisa la sombra de una calavera", "una vara partida de tanto pegar, con la oveja intacta detrás", "aceite que cae sobre una cabeza y se vuelve corona derretida", "una mesa puesta en medio de lanzas que no se atreven a acercarse", "un cayado clavado en el suelo que parte la sombra en dos", "una oveja de mirada dura que avanza mientras el valle se cierra detrás"],
     ["a sheep stepping on the shadow of a skull", "a rod broken from striking, with the sheep unharmed behind it", "oil poured on a head turning into a melted crown", "a table set in the middle of spears that dare not come closer", "a staff driven into the ground splitting the shadow in two", "a hard-eyed sheep walking on while the valley closes behind it"]],
    [["mil flechas clavadas en el suelo alrededor de unos pies firmes", "un polluelo desafiante que asoma bajo un ala gigante", "una trampa de cazador reventada y abierta", "una flecha que se dobla al tocar una pluma"],
     ["a thousand arrows stuck in the ground around one pair of steady feet", "a defiant chick peeking out from under a giant wing", "a hunter trap burst wide open", "an arrow bending as it touches a feather"]],
    [["un árbol cuyas raíces agarran el río como un puño", "una raíz que revienta el suelo para llegar al agua", "un árbol verde en pie mientras el viento arranca todo lo demás"],
     ["a tree whose roots grip the river like a fist", "a root bursting through the ground to reach the water", "a green tree standing while the wind tears everything else away"]],
    [["una mano enorme que parte una lanza como si fuera un palillo", "un monte partido que cae al mar con una torre intacta en la punta", "un mar que se traga montañas y se detiene ante una puerta"],
     ["a huge hand snapping a spear like a toothpick", "a split mountain falling into the sea with an untouched tower on its peak", "a sea swallowing mountains and stopping at a gate"]],
    [["un arca diminuta sobre una ola con forma de garra", "una paloma que atraviesa una tormenta negra con una hoja de olivo", "la puerta cerrada del arca mientras el agua la golpea por fuera", "animales de todas las clases apretados en la única ventana del arca"],
     ["a tiny ark on top of a claw-shaped wave", "a dove cutting through a black storm with an olive leaf", "the shut door of the ark while the water pounds it from outside", "animals of every kind squeezed into the only window of the ark"]],
    [["una zarza en llamas con las hojas todavía verdes", "unas sandalias tiradas y unos pies descalzos sobre tierra que arde por las grietas", "la sombra de un pastor hecha de fuego frente a una zarza"],
     ["a bush in flames with its leaves still green", "dropped sandals and bare feet on ground burning through its cracks", "a shepherd shadow made of fire in front of a bush"]],
    [["una puerta marcada con sangre y una sombra que pasa de largo", "un cordero que mira de frente delante de una puerta marcada", "una mano que aprieta un bastón, lista para irse de noche"],
     ["a door marked with blood and a shadow passing by", "a lamb staring head-on before a marked door", "a hand gripping a staff, ready to leave at night"]],
    [["una ola gigante detenida en el aire por una vara", "un carro de guerra egipcio atascado en el fondo del mar", "un caballo de guerra egipcio tragado por un muro de agua"],
     ["a giant wave frozen in the air by a staff", "an egyptian war chariot stuck at the bottom of the sea", "an egyptian war horse swallowed by a wall of water"]],
    [["un cuerno de carnero cuyo sonido agrieta una muralla", "una muralla que se parte en dos desde una sola grieta", "siete cuernos que apuntan a la piedra que está por caer"],
     ["a ram horn whose sound cracks a city wall", "a wall splitting in two from a single crack", "seven horns aimed at the one stone about to fall"]],
    [["un cántaro que revienta y deja salir el fuego", "una trompeta que escupe fuego en plena noche", "antorchas que cercan un campamento dormido"],
     ["a jar bursting open and letting the fire out", "a trumpet spitting fire in the dead of night", "torches closing in on a sleeping camp"]],
    [["una piedra en el aire a un palmo de la frente de un casco gigante", "un gigante que se desploma visto desde los pies de un muchacho", "una armadura demasiado grande tirada junto a cinco piedras", "una honda que gira a toda velocidad sobre la cabeza de un muchacho"],
     ["a stone in mid-air inches from the brow of a giant helmet", "a giant collapsing, seen from the feet of a boy", "an oversized suit of armor dropped beside five stones", "a sling whirling at full speed over the head of a boy"]],
    [["un fuego que cae del cielo y se bebe el agua de la zanja", "un altar empapado que arde con más furia que uno seco", "una nube del tamaño de una mano que viene cargada de lluvia"],
     ["fire falling from heaven and drinking the water in the trench", "a soaked altar burning harder than a dry one", "a cloud the size of a hand coming heavy with rain"]],
    [["un águila que sube mientras la hierba se seca debajo", "unas alas que brotan de una espalda cansada", "una flor que se deshace mientras el libro sigue abierto"],
     ["an eagle rising while the grass withers below", "wings sprouting from a weary back", "a flower falling apart while the book stays open"]],
    [["un cordero callado frente a unas tijeras enormes y abiertas", "una raíz que revienta la tierra seca", "una oveja que carga en el lomo el peso de todo el rebaño"],
     ["a silent lamb before a huge pair of open shears", "a root bursting through dry ground", "one sheep carrying the weight of the whole flock on its back"]],
    [["una vasija aplastada por dos manos que ya la rehacen", "barro que se retuerce en el torno y empieza a tomar forma", "unas manos llenas de barro que aprietan sin soltar"],
     ["a vessel crushed by two hands already remaking it", "clay twisting on the wheel as it starts to take shape", "clay-covered hands that press and never let go"]],
    [["una mano de huesos que sale del suelo y se va cubriendo de piel", "una calavera que toma aire de golpe", "un esqueleto que se pone de pie mientras le vuelven los tendones", "un ejército de huesos que se arma pieza por pieza"],
     ["a bone hand rising from the ground as skin grows over it", "a skull taking a sudden breath", "a skeleton getting up while its sinews grow back", "an army of bones assembling itself piece by piece"]],
    [["cuatro siluetas tranquilas dentro de un horno que revienta", "tres hombres de pie frente a una estatua de oro mientras todos se arrodillan", "unas cuerdas que el fuego quema y caen de unas manos intactas"],
     ["four calm silhouettes inside a bursting furnace", "three men standing before a golden image while everyone kneels", "ropes the fire burns off untouched hands"]],
    [["un león con la boca sellada y los ojos furiosos", "un hombre que ora rodeado de ojos que brillan en el foso", "un león enorme que le sirve de almohada a un hombre"],
     ["a lion with its mouth sealed and its eyes furious", "a man praying surrounded by glowing eyes in the den", "a huge lion serving as a pillow for a man"]],
    [["un hombre que cae hacia la boca abierta de un pez gigante", "un hombre que ora entre costillas enormes con algas en la cabeza", "un barco que se parte entre olas con forma de dientes"],
     ["a man falling toward the open mouth of a giant fish", "a man praying among huge ribs with seaweed around his head", "a ship breaking between waves shaped like teeth"]],
    [["una lámpara que le prende fuego a la cesta que la tapaba", "una ciudad encendida sobre un monte negro", "una mano que lanza sal como si fueran chispas"],
     ["a lamp setting fire to the basket that covered it", "a city lit up on top of a black hill", "a hand throwing salt as if it were sparks"]],
    [["un lobo que se quita la piel de oveja", "una casa agarrada a la roca con garras mientras la golpea el agua", "una casa que se hunde en la arena con la luz todavía encendida", "una puerta angosta que deja escapar una luz enorme"],
     ["a wolf taking off its sheepskin", "a house clawed onto the rock while the water hits it", "a house sinking into the sand with its light still on", "a narrow gate letting out an enormous light"]],
    [["una mano que saca a otra del agua justo antes de hundirse", "unos pies que pisan una ola como si fuera piedra", "una barca diminuta debajo de una ola negra"],
     ["a hand pulling another out of the water just before it sinks", "feet stepping on a wave as if it were stone", "a tiny boat beneath a black wave"]],
    [["una mesa de cambistas que vuela con las monedas en el aire", "un burro con paso de rey sobre ramas y mantos", "una higuera que se seca de golpe hasta la raíz"],
     ["a money changers table flying with coins in the air", "a donkey strutting like a king over branches and cloaks", "a fig tree drying up at once down to the root"]],
    [["un hombre dormido en una barca mientras la tormenta ruge encima", "una ola que se frena en seco ante una mano levantada", "una semilla diminuta que revienta la tierra con raíces de árbol enorme"],
     ["a man asleep in a boat while the storm roars above", "a wave stopping dead before a raised hand", "a tiny seed bursting the ground with the roots of a huge tree"]],
    [["una oveja sola frente a la noche y noventa y nueve al otro lado", "un padre que corre a abrazar a un hijo con las sandalias rotas", "un pastor que vuelve con la oveja al hombro y la ropa rasgada", "unas sandalias destrozadas a un paso de la puerta de casa"],
     ["one sheep facing the night and ninety-nine on the other side", "a father running to hug a son in broken sandals", "a shepherd coming back with the sheep on his shoulders and torn clothes", "wrecked sandals one step away from the front door"]],
    [["una serpiente de bronce enroscada en un asta contra el cielo", "una luz que entra de golpe y sombras que salen corriendo", "un viento que arranca las hojas y deja ver su forma"],
     ["a bronze serpent coiled on a pole against the sky", "light bursting in and shadows running out", "a wind tearing leaves off and showing its own shape"]],
    [["una cadena que revienta por el eslabón del medio", "una lámpara que perfora la oscuridad como un puño", "unas manos que sueltan las piedras una por una"],
     ["a chain bursting at its middle link", "a lamp punching through the darkness like a fist", "hands letting go of their stones one by one"]],
    [["un lobo frenado en seco por el cayado de un pastor", "un pastor acostado en la puerta del redil con el lobo enfrente", "una oveja que levanta la cabeza entre todas al oír su nombre"],
     ["a wolf stopped dead by a shepherd staff", "a shepherd lying across the sheepfold gate with the wolf in front", "one sheep raising its head among all when it hears its name"]],
    [["una vid enroscada como un músculo, cargada de racimos", "unas tijeras que podan y del corte sale un brote", "una rama seca en llamas junto a otra cargada de uvas"],
     ["a vine coiled like a muscle and heavy with clusters", "shears pruning a vine and a shoot springing from the cut", "a dry branch in flames beside another heavy with grapes"]],
    [["una piedra enorme lanzada lejos de una tumba vacía", "unos lienzos vacíos que conservan la forma de un cuerpo", "una mano marcada por un clavo que se abre hacia adelante"],
     ["a huge stone thrown far from an empty tomb", "empty linen cloths still holding the shape of a body", "a nail-scarred hand opening toward the viewer"]],
    [["un viento que revienta las ventanas y entra con fuego", "una boca que habla y le salen llamas", "una llama que se parte y cae sobre muchas cabezas"],
     ["a wind blowing the windows out and coming in with fire", "a mouth speaking with flames coming out", "a flame splitting and falling on many heads"]],
    [["una vasija llena de grietas a punto de estallar de luz", "una olla de barro con un tesoro que no le cabe adentro", "una vasija golpeada por todos lados que sigue entera"],
     ["a cracked jar about to explode with light", "a clay pot with a treasure too big to fit inside", "a vessel hit from every side and still whole"]],
    [["un escudo erizado de flechas encendidas que se apagan", "una espada cuya hoja está hecha de páginas", "un casco abollado que nadie pudo quitar", "un guerrero de rodillas con la espada clavada al frente"],
     ["a shield bristling with burning arrows going out", "a sword whose blade is made of pages", "a dented helmet no one could take off", "a kneeling warrior with the sword driven into the ground"]],
    [["un león de frente con un cordero reflejado en los ojos", "un cordero herido, de pie, con sombra de león", "un rollo cuyo último sello está reventando"],
     ["a lion head-on with a lamb reflected in its eyes", "a wounded lamb standing, casting a lion shadow", "a scroll whose last seal is bursting"]],
    [["un caballo blanco que rompe el cielo de frente", "un jinete con ojos de fuego y muchas coronas", "una túnica teñida en sangre que ondea como bandera"],
     ["a white horse breaking through the sky head-on", "a rider with eyes of fire and many crowns", "a robe dipped in blood waving like a flag"]],
    [['una paloma enorme que rompe el cielo en dos al bajar', 'el cielo rajado de lado a lado con una paloma que sale de la grieta', 'una paloma con las alas abiertas más grandes que el cielo'], ['a huge dove tearing the heavens in two as it descends', 'the heavens split from side to side with a dove coming out of the crack', 'a dove with open wings bigger than the heavens']]
  ];
  PASAJES.forEach(function (p, i) { p.fes = FUERTES[i][0]; p.fen = FUERTES[i][1]; });
  /* Objetos que el pasaje no nombra pero una palabra suya los sostiene: [cosa, palabra en español, palabra en inglés] */
  var AGREGA = {0: [['corona', 'aceite', 'oil']], 1: [['torre', 'protegera', 'refuge'], ['escudo', 'escudara', 'shield']], 12: [['libro', 'palabra', 'word']], 13: [['tijera', 'esquilada', 'shearers']], 16: [['cuerda', 'atados', 'bound']], 18: [['hueso', 'vientre', 'belly']], 22: [['moneda', 'cambistas', 'money']], 28: [['tijera', 'poda', 'prunes']], 32: [['libro', 'palabra', 'word']] };
  Object.keys(AGREGA).forEach(function (i) { PASAJES[i].agrega = AGREGA[i].reduce(function (s, a) { return s.concat([{ cosa: a[0], por: a[1] }, { cosa: a[0], por: a[2] }]); }, []); });
  /* Escenas de la Biblia donde cabe cualquier protagonista que traiga la persona (un panda, su perro…). {o} concuerda en género y número.
     cria = primero si es un cachorro o bebé; todo = sirve también para objetos. */
  var ESCENAS_PARA = [
    { de: "ala", cita: "Salmo 91:4", es: "escondid{o} bajo unas alas enormes", en: "hiding under huge wings", cria: 1, todo: 1 },
    { de: "oveja", cita: "Isaías 40:11", es: "cargad{o} en brazos como un cordero", en: "carried in the arms like a lamb", cria: 1 },
    { de: "mano", cita: "Isaías 49:16", es: "en la palma de una mano enorme", en: "in the palm of a huge hand", cria: 1, todo: 1 },
    { de: "arca", cita: "Génesis 8:6", es: "asomad{o} a la ventana del arca", en: "peeking out of the ark window", cria: 1 },
    { de: "leon", cita: "Isaías 11:6", es: "echad{o} entre un león y un cordero", en: "lying between a lion and a lamb", cria: 1 },
    { de: "hierba", cita: "Salmo 23:2", es: "echad{o} en verdes pastos junto a una corriente tranquila", en: "lying in green pastures beside still waters", cria: 1 },
    { de: "flor", cita: "Mateo 6:28", es: "perdid{o} entre las flores del campo", en: "lost among the lilies of the field", cria: 1 },
    { de: "agua", cita: "Isaías 43:2", es: "cruzando un río que no l{o} arrastra", en: "crossing a river that cannot sweep it away", todo: 1 },
    { de: "fuego", cita: "Isaías 43:2", es: "en medio de las llamas, sin quemarse", en: "in the middle of the flames, unburned", todo: 1 },
    { de: "barco", cita: "Marcos 4:37", es: "tranquil{o} en una barca que las olas golpean", en: "calm in a boat battered by the waves" },
    { de: "escudo", cita: "Efesios 6:16", es: "detrás de un escudo lleno de dardos encendidos", en: "behind a shield full of fiery darts", todo: 1 },
    { de: "trampa", cita: "Salmo 124:7", es: "junto a una trampa hecha pedazos", en: "beside a snare broken to pieces" },
    { de: "cadena", cita: "Hechos 12:7", es: "con las cadenas rotas a sus pies", en: "with broken chains at its feet" },
    { de: "mesa", cita: "Salmo 23:5", es: "sentad{o} a un banquete frente a sus enemigos", en: "sitting at a table in front of its enemies" },
    { de: "roca", cita: "Salmo 27:5", es: "a salvo en lo alto de una roca", en: "safe on top of a rock", todo: 1 },
    { de: "higuera", cita: "Miqueas 4:4", es: "a la sombra de una higuera, sin miedo", en: "in the shade of a fig tree, unafraid" },
    { de: "lampara", cita: "Salmo 119:105", es: "con una lámpara que le abre camino", en: "with a lamp lighting its path", todo: 1 },
    { de: "pastor", cita: "Juan 10:11", es: "pegad{o} a las piernas del buen pastor", en: "pressed against the legs of the good shepherd" }
  ];
  var VACIAS = /^(para|como|donde|cuando|sobre|entre|desde|hacia|hasta|pero|porque|esta|este|esto|ella|ellos|todo|toda|todos|todas|cada|mismo|misma|tiene|tener|hace|hacer|quiero|diseno|dibujo|idea|frase|camiseta|with|from|that|this|into|over|under|your|have|every|about|where|when|their|there|design|shirt|drawing|unos|unas|solo|sola|gran|muy|mas|mitad|medio|very|more|some)$/;

  function llano(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9ñ]+/g, ' ').trim(); }
  function raiz(p) { return p.length > 5 && /es$/.test(p) ? p.slice(0, -2) : (p.length > 4 && /s$/.test(p) ? p.slice(0, -1) : p); }
  /* «bebé» (cría) no es «bebe» (de beber): la tilde se pierde al comparar, así que se cambia antes */
  function conTilde(s) { return String(s || '').replace(/\bbebe(s?)(?![a-zñáéíóú])(?!\s+(agua|de|del|la|el|vino|leche)\b)/gi, 'bebé$1'); }
  function palabras(s) { var v = {}; return llano(String(s || '').replace(/bebés?/gi, 'criatura')).split(' ').filter(function (p) { return p.length > 3 && !VACIAS.test(p); }).map(raiz).filter(function (p) { return v[p] ? false : (v[p] = 1); }); }

  function pasajeDe(idea) {
    var t = ' ' + llano(idea) + ' ';
    return PASAJES.filter(function (p) {
      var caps = [].concat(p.c);
      if (p.k && p.k.test(t)) return true;
      return p.l.some(function (l) { return caps.some(function (c) { return t.indexOf(' ' + l + ' ' + c + ' ') !== -1; }); });
    });
  }

  /* ---- Con la Biblia cargada (js/biblia.js) ---- */
  function lengua(espanol) { return espanol === false ? 'en' : 'es'; }
  function conBiblia(o) { return !!(window.Biblia && /^gospel/.test(o.mercado || '') && window.Biblia.listo(lengua(o.espanol))); }
  function refsDePasaje(p) { return [].concat(p.c).map(function (c) { return window.Biblia.referencia(p.l[0] + ' ' + c); }).filter(Boolean); }
  function refsDe(idea) { return pasajeDe(idea).reduce(function (s, p) { return s.concat(refsDePasaje(p)); }, []); }
  function versosDe(p, l) { return refsDePasaje(p).reduce(function (s, r) { return s.concat(window.Biblia.versiculos(r, l)); }, []); }
  /* ¿La persona trae su propio protagonista? «un panda bebé bajo las alas del salmo 91» → { sujeto: 'un panda bebé', … }. Un tema («miedo», «la esperanza») no lo es. */
  var PERSONA = /(^|\s)(niñ[oa]s?|hombres?|mujer|mujeres|joven|jóvenes|muchach[oa]s?|abuel[oa]s?|hij[oa]s?|padre|madre|papá|mamá|herman[oa]s?|espos[oa]s?|ancian[oa]s?|familia|boys?|girls?|man|men|woman|women|kids?|father|mother|dad|mom|son|daughter|brother|sister|wife|husband|grandpa|grandma|family)(\s|$)/i;
  function propio(idea, l) {
    var B = window.Biblia, t = conTilde(B.sinCita(idea)).replace(/[.;:!?¿¡«»"“”]/g, ' ').replace(/\s+/g, ' ').trim(); if (!t) return null;
    if (/\b(jes[uú]s|cristo|dios|jehov[aá]|esp[ií]ritu|se[nñ]or|mes[ií]as|christ|god|lord|yahweh|spirit|messiah)(?![a-zñáéíóú])/i.test(t)) return null;   /* a Dios no se le pone de personaje en una escena prestada */
    /* se queda con el protagonista y lo que trae encima («que abraza un bambú», «con una honda») si es corto; el lugar lo pone la escena */
    var lugar = l === 'en' ? /\s(?:under|on|in|beside|inside|at|over|between|from|near|next)\s.*$|,.*$/i : /\s(?:mientras|bajo|sobre|en|junto|entre|dentro|detrás|frente|al|a|por|sin)\s.*$|,.*$/i;
    var extra = l === 'en' ? /\s(?:that|who|with|of|wearing|holding|\w+ing)\s.*$/i : /\s(?:que|con|de|del)\s.*$/i;
    var suj = t.replace(lugar, '').trim(); if (suj.split(' ').length > 8) suj = suj.replace(extra, '').trim();
    var w = suj.split(' '), coma = extra.test(suj);
    if (l === 'es' && !coma) while (w.length > 2 && /^(dormid|sentad|echad|parad|acostad|escondid|arrodillad|recostad|abrazad|cargad|metid|subid|tirad)[oa]s?$/i.test(w[w.length - 1])) w.pop();   /* la postura la pone la escena */
    if (w.length > 8 || !w[0]) return null; suj = w.join(' ');
    var art = l === 'en' ? /^(a|an|the|my|two|three|some)$/i : /^(un|una|unos|unas|mi|mis|dos|tres|el|la|los|las)$/i, indef = l === 'en' ? /^(a|an|my|two|three)$/i : /^(un|una|unos|unas|mi|mis|dos|tres)$/i;
    var ids = B.conceptos(suj, l), vivo = ids.some(function (x) { return B.TIPO[x] === 'vivo'; }) || /\b(animal|animales|cachorro|cachorros|cría|crías|mascota|puppy|pet|cub|niñ[oa]s?|bebés?|hombres?|mujer|mujeres|jóvenes|joven|muchach[oa]s?|abuel[oa]s?|hij[oa]s?|padre|madre|papá|mamá|herman[oa]s?|espos[oa]s?|familia|ancian[oa]s?|soldados?|campesin[oa]s?|boy|girl|man|men|woman|women|kid|baby|father|mother|son|daughter|grandpa|grandma)(?![a-zñáéíóú])/i.test(suj);
    if (!vivo && !(indef.test(w[0]) && w.length > 1)) return null;
    var nom = art.test(w[0]) ? w[1] || '' : w[0], plural = l === 'es' ? /^(unos|unas|mis|dos|tres|los|las)$/i.test(w[0]) || (!art.test(w[0]) && /[^aeiouáéíóú]?s$/i.test(nom)) : false;
    var fem = l === 'es' && (/^(una|unas|la|las)$/i.test(w[0]) || (!/^(un|unos|el|los)$/i.test(w[0]) && /as?$/i.test(nom) && !/^(panda|koala|puma|gorila|samurai|pirata)s?$/i.test(nom)));
    var dos = /\s(y|and)\s/i.test(suj); if (dos && l === 'es') { plural = true; fem = /^(una|unas|la|las)$/i.test(w[0]) && /\sy\s(una|unas|la|las)\s/i.test(suj); }
    if (!art.test(w[0])) suj = (l === 'en' ? (/^[aeiou]/i.test(w[0]) ? 'an ' : 'a ') : plural ? (fem ? 'unas ' : 'unos ') : (fem ? 'una ' : 'un ')) + suj;
    suj = suj.charAt(0).toLowerCase() + suj.slice(1);
    return { sujeto: suj, ids: ids, vivo: vivo, cria: /bebé|cachorr|cría|recién nacid|gatito|perrito|\b(baby|cub|puppy|kitten|newborn)\b/i.test(suj), fin: (fem ? 'a' : 'o') + (plural ? 's' : ''), texto: B.sinCita(idea), coma: coma, persona: PERSONA.test(suj), adj: l === 'es' && w.length > 2 && !/^(bebés?|pug|bulldog)$/i.test(w[w.length - 1]) };
  }
  function escenasPara(yo, l, versos) {
    var B = window.Biblia, L = ESCENAS_PARA.filter(function (e) { return (yo.vivo || e.todo) && yo.ids.indexOf(e.de) === -1 && !(yo.coma && /^(con|with) /.test(e[l])); });
    if (versos) L = L.filter(function (e) { return !/^(roca|mano|flor|leon)$/.test(e.de) || versos.some(function (v) { return v.cita === B.etiqueta(B.referencia(e.cita), l); }); }).filter(function (e) { return versos.some(function (v) { return B.conceptos(v.t, l).indexOf(e.de) !== -1; }) && B.respaldo(e[l], versos, l).ok; });
    else L = L.slice().sort(function (a, b) { return yo.cria ? (b.cria || 0) - (a.cria || 0) : (a.cria || 0) - (b.cria || 0); });
    return L.map(function (e) { var f = e[l].replace(/\{o\}/g, yo.fin), su = B.etiqueta(B.referencia(e.cita), l); return { texto: yo.sujeto + (yo.coma || (yo.adj && /^\S+\{o\}/.test(e[l])) ? ', ' : ' ') + f, cita: versos && !versos.some(function (v) { return v.cita === su; }) ? B.citaDe(f, versos, l) : su }; });
  }
  /* De dónde bebe una idea: el pasaje citado (o conocido por su nombre) o, si es un tema, los versículos que hablan de él. */
  function fuente(o) {
    var B = window.Biblia, l = lengua(o.espanol), r = B.referencia(o.idea), refs = r ? [r] : refsDe(o.idea);
    if (refs.length) return { pasaje: true, versos: refs.reduce(function (s, x) { return s.concat(B.versiculos({ libro: x.libro, cap: x.cap }, l)); }, []), pedidos: r && r.v1 ? B.versiculos(r, l).map(function (v) { return v.cita; }) : [] };
    var e = B.porTema(o.idea, l), yo = propio(o.idea, l);
    /* con una persona suya («mi hijo») nada de versículos de sacrificios ni de sangre */
    if (yo && yo.persona) e = e.filter(function (x) { return !/sacrific|quem[oóaá]|cráneo|degoll|asesin|mat[oóaá]|muert|cortar|espada|burn|slain|slay|kill|skull|sword|dead/i.test(x.v.t); });
    var vs = e.map(function (x) { return x.v; });
    if (yo) vs = escenasPara(yo, l).reduce(function (s, x) { return s.concat(B.versiculos(B.referencia(x.cita), l)); }, vs.slice(0, 6)).filter(function (v, i, a) { return a.findIndex(function (y) { return y.cita === v.cita; }) === i; });
    return { pasaje: false, versos: vs, escenas: e, pedidos: [] };
  }

  /* Todo lo dibujable del mercado: bancos aprobados (solos y combinados), costeño, dominios de fe y los personales. */
  function objetosDelMercado(mercado) {
    var out = [];
    function suma(l) { (Array.isArray(l) ? l : []).forEach(function (x) { var t = typeof x === 'string' ? x : (x && (x.dibujable || x.es || x.motivo)); if (t && t.length > 3 && t.length < 130) out.push(String(t).trim()); }); }
    function familias(o) { Object.keys(o || {}).forEach(function (k) { suma(o[k] && o[k].objetos ? o[k].objetos : o[k]); }); }
    try { (window.listPersonalBanks ? window.listPersonalBanks(mercado) : []).forEach(function (b) { suma(b.objects); }); } catch (e) { /* sin bancos personales */ }
    try { var p = window.loadPersonalBank ? window.loadPersonalBank(mercado) : {}; Object.keys(p || {}).forEach(function (k) { if (k.indexOf('__') !== 0) suma(p[k]); }); } catch (e) { /* idem */ }
    try { familias((window.BANCO_GENERADO || {})[mercado]); } catch (e) { /* idem */ }
    if (/^gospel/.test(mercado) && typeof window.getDominiosGospel === 'function') { try { familias(window.getDominiosGospel(mercado)); } catch (e) { /* idem */ } }
    if (/^(colombia|diaspora_col)$/.test(mercado)) familias(window.BANCO_COSTENO);
    return out;
  }

  /* Devuelve [{ texto, origen }] más .paginas y .total. vuelta = cuántas veces se pidió «Otras ideas»: cada vuelta trae ideas que no salieron antes. Sin coincidencias devuelve [] (no inventa). */
  function proponer(o) {
    o = o || {}; var idea = String(o.idea || '').trim(), max = o.max || 6, lista = [], vistos = {};
    if (!idea) return [];
    /* dos frases que cuentan casi lo mismo no son dos ideas */
    function parecida(t) { var w = palabras(t); return w.length > 2 && lista.some(function (x) { var y = palabras(x.texto), n = w.filter(function (p) { return y.indexOf(p) !== -1; }).length; return n / Math.min(w.length, y.length) > 0.6; }); }
    function mete(t, origen, puntos) { var c = llano(t); if (!c || vistos[c] || c === llano(idea) || (origen === 'pasaje' && parecida(t))) return; vistos[c] = 1; lista.push({ texto: t, origen: origen, p: puntos }); }
    var pas = pasajeDe(idea), pal = palabras(conTilde(idea));
    var B = conBiblia(o) ? window.Biblia : null, l = lengua(o.espanol), src = B ? fuente(o) : null;
    pas.forEach(function (p) {
      var vs = B ? versosDe(p, l) : [], con = function (t, n) { var antes = lista.length; mete(t, 'pasaje', n); if (B && lista.length > antes) lista[antes].cita = B.citaDe(t, vs, l) || (vs[0] ? vs[0].cita.split(':')[0] : ''); };
      (o.espanol ? p.fes : p.fen).forEach(function (t) { con(t, 200); }); (o.espanol ? p.es : p.en).forEach(function (t) { con(t, 160); });
    });
    /* si la persona trae su protagonista, primero él dentro de la escena bíblica */
    var yo = src ? propio(idea, l) : null;
    if (yo) {
      var conEl = escenasPara(yo, l, src.pasaje ? src.versos : null);
      if (src.pasaje) lista.filter(function (x) { return x.origen === 'pasaje' && (l === 'en' ? /^(a|an|some) /i : /^(un|una|unos|unas) /i).test(x.texto); }).slice(0, 5).forEach(function (x) { conEl.push({ texto: yo.sujeto + (yo.coma ? ',' : '') + (l === 'en' ? ' next to ' : ' junto a ') + x.texto, cita: x.cita }); });
      conEl.forEach(function (x, i) { var antes = lista.length; mete(x.texto, 'propio', (src.pasaje || yo.persona ? 400 : 80) - i); if (lista.length > antes) lista[antes].cita = x.cita; });
    }
    /* cualquier otro pasaje o tema: escenas del propio texto; el versículo pedido va primero */
    if (src) (src.escenas || B.escenas(src.versos, l)).slice(0, 36).forEach(function (e, i) { var antes = lista.length; mete(e.texto, 'biblia', src.pedidos.indexOf(e.cita) !== -1 ? 300 : (yo && !src.pasaje && i > 11 ? 50 : 100) - i); if (lista.length > antes) lista[antes].cita = e.cita; });
    function puntua(t) { var w = palabras(t); return pal.reduce(function (s, p) { return s + (w.indexOf(p) !== -1 ? 1 : 0); }, 0); }
    /* con un pasaje reconocido, el nombre del libro no sirve para buscar en los bancos */
    var ref = src && window.Biblia.referencia(idea);
    var nombres = (pas.length ? [].concat.apply([], pas.map(function (p) { return p.l; })).join(' ') : '') + (ref ? ' ' + llano(window.Biblia.LIBROS[ref.libro].es + ' ' + window.Biblia.LIBROS[ref.libro].en) + ' salmos psalms' : '');
    pal = pal.filter(function (p) { return nombres.indexOf(p) === -1 && !/^\d+$/.test(p); });
    if (pal.length) {
      (window.MOTIVOS_APROBADOS || []).filter(function (m) { return (/^gospel/.test(o.mercado) ? 'fe' : 'laica') === m.grupo; }).forEach(function (m) { var t = o.espanol ? m.es : m.en, n = puntua(t); if (n) mete(t, 'aprobado', n + 0.5 + (src && !src.pasaje ? 100 : 0)); });
      objetosDelMercado(o.mercado).forEach(function (t) { var n = puntua(t); if (n) mete(t, 'banco', n + (/ (con|y|with|and) /.test(t) ? 0.2 : 0)); });
    }
    lista.sort(function (a, b) { return b.p - a.p; });
    var paginas = Math.max(1, Math.ceil(lista.length / max)), v = (o.vuelta || 0) % paginas, out = lista.slice(v * max, v * max + max);
    out.forEach(function (x) { if (B && !x.cita) x.cita = B.citaAnotada(x.texto) || undefined; if (x.cita) window.Biblia.anotar(x.texto, x.cita); });
    out.paginas = paginas; out.pagina = v; out.total = lista.length;
    return out;
  }

  /* ---- IA (opcional) ---- */
  function leerRespuesta(texto) {
    var j = window.IAClient ? window.IAClient.pJSON(texto) : null;
    if (!j) { try { j = JSON.parse(String(texto).replace(/```(json)?/gi, '').trim()); } catch (e) { j = null; } }
    var v = {};
    return (j && Array.isArray(j.ideas) ? j.ideas : []).map(function (x) { return String(x == null ? '' : x).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim().replace(/\.$/, ''); })
      .filter(function (x) { var c = llano(x); if (x.length < 8 || x.length > 120 || v[c]) return false; v[c] = 1; return true; }).slice(0, 8);
  }
  /* Los versículos que la IA puede usar: los pedidos o los más dibujables, en su orden y sin pasarse de largo. */
  function versosIA(o) {
    var B = window.Biblia, f = fuente(o), l = lengua(o.espanol), largo = 0, orden = {};
    f.pedidos.forEach(function (c) { orden[c] = 99; }); B.escenas(f.versos, l).forEach(function (e) { orden[e.cita] = orden[e.cita] || e.p; });
    var toma = {}; f.versos.slice().sort(function (a, b) { return (orden[b.cita] || 0) - (orden[a.cita] || 0); }).slice(0, f.pasaje ? 45 : 16).forEach(function (v) { largo += v.t.length; if (largo < 6500) toma[v.cita] = 1; });
    return { pasaje: f.pasaje, todos: f.versos, dados: f.versos.filter(function (v) { return toma[v.cita]; }) };
  }
  function promptIA(o) {
    var fe = /^gospel/.test(o.mercado), base = conBiblia(o) ? versosIA(o) : null; if (base && !base.dados.length) base = null; var yo = base ? propio(o.idea, lengua(o.espanol)) : null;
    return 'Eres director de arte de camisetas. Idea del cliente: «' + String(o.idea).slice(0, 200) + '». Propón ' + (base ? 8 : 6) + ' cosas distintas para DIBUJAR que la expresen sin leer texto. ' +
      'Cada idea lleva un choque: algo se rompe, resiste, invierte su papel, está a punto de pasar o no debería estar ahí. Nada de estampas quietas ni de lo primero que se le ocurre a cualquiera (lo que ya venden todas las tiendas del tema). ' +
      (o.vistas && o.vistas.length ? 'Ideas ya vistas, no las repitas ni las reformules: ' + o.vistas.slice(0, 24).join('; ') + '. ' : '') +
      'Cada una: un protagonista concreto y, si ayuda, uno o dos elementos que actúan con él; una sola frase de 5 a 14 palabras, sin nombrar estilos ni colores. ' +
      (base ? 'Es una marca cristiana y NO se inventa nada. Tu única fuente es este texto:\n' + base.dados.map(function (v) { return v.cita + ' ' + v.t; }).join('\n') + '\nCada idea se apoya en algo que un versículo nombra. Puedes exagerarlo, cambiarle la escala, enfrentar dos cosas del texto o mostrar lo que una palabra significa (muerte → calavera). ' + (yo ? 'El cliente pidió «' + yo.texto + '»: eso manda y aparece en todas las ideas aunque el texto no lo nombre; el texto pone lo demás. ' : '') + 'Prohibido añadir ' + (yo ? 'otros ' : '') + 'personajes, animales o hechos que el texto no trae. Sin santos, ángeles como centro ni esoterismo. ' : fe ? 'Es una marca cristiana: si la idea es un pasaje, usa solo lo que el pasaje nombra. Sin santos, ángeles como centro ni esoterismo. ' : 'Es una marca laica: sin símbolos religiosos. ') +
      'Sin marcas, personajes, equipos ni famosos. Escribe en ' + (o.espanol ? 'español' : 'inglés') + '. Responde SOLO este JSON: ' + (base ? '{"ideas":[{"idea":"...","cita":"Libro 0:0","palabras":["..."],"agrega":[{"cosa":"...","por":"..."}]}]}. «palabras»: de 1 a 3 palabras copiadas tal cual de ese versículo. «agrega»: solo si dibujas un objeto que el texto no nombra; di cuál y qué palabra del versículo lo justifica; si no, déjalo vacío.' : '{"ideas":["...","...","...","...","...","..."]}');
  }
  /* Lo que devuelve la IA solo pasa si su versículo existe, las palabras están en él y no aparecen seres ni cosas ajenas. */
  function leerConBase(texto, idea, mercado, espanol) {
    var B = window.Biblia, o = { idea: idea, mercado: mercado, espanol: espanol }, l = lengua(espanol), src = versosIA(o), mio = conTilde(B.sinCita(idea)), j = null, buenas = [], fuera = 0, vistas = {};
    try { j = (window.IAClient && window.IAClient.pJSON ? window.IAClient.pJSON(texto) : null) || JSON.parse(String(texto).replace(/```(json)?/gi, '').trim()); } catch (e) { j = null; }
    (j && Array.isArray(j.ideas) ? j.ideas : []).forEach(function (x) {
      var t = String((x && typeof x === 'object' ? x.idea : x) || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim().replace(/\.$/, ''), k = llano(t); if (t.length < 8 || t.length > 130 || vistas[k]) return; vistas[k] = 1;
      var m = String((x && x.cita) || '').match(/(\d{1,3}) ?[:.,] ?(\d{1,3})/), rf = x && x.cita ? B.referencia(x.cita) : null;
      var v = m ? src.todos.filter(function (y) { return y.cap === +m[1] && y.v === +m[2] && (!rf || y.libro === rf.libro); })[0] : null;
      var cerca = src.pasaje ? src.todos : (v ? src.todos.filter(function (y) { return y.libro === v.libro && y.cap === v.cap; }) : []);
      if (typeof x !== 'object') { v = null; cerca = src.pasaje ? src.todos : []; }
      else if (!v) { fuera++; return; }
      var esta = function (w, vs) { var q = B.tokens(w)[0] || '#', z = ' ' + vs.map(function (y) { return B.tokens(y.t).join(' '); }).join(' '); return z.indexOf(' ' + (q.length > 5 ? q.slice(0, -2) : q)) !== -1; };
      if (v && !((x.palabras || []).length && x.palabras.some(function (w) { return esta(w, [v]); }) && x.palabras.every(function (w) { return esta(w, cerca); }))) { fuera++; return; }
      if (!B.respaldo(t, cerca, l, x && x.agrega, mio).ok || B.desconocidas(t, cerca, l, x && x.agrega, mio).length) { fuera++; return; }
      buenas.push({ texto: t, cita: v ? v.cita : B.citaDe(t, cerca, l) });
    });
    return { buenas: buenas, fuera: fuera };
  }
  function claves() { try { return (window.getAISlots ? window.getAISlots() : []).filter(function (s) { return s && s.key && s.provider; }); } catch (e) { return []; } }
  async function pedirIA(o) {
    var s = claves(), IC = window.IAClient, fallos = [];
    if (!s.length || !IC) return { ok: false, error: 'sin-clave' };
    if (window.Biblia && /^gospel/.test(o.mercado)) await window.Biblia.preparar({ concepto: o.idea, mercado: o.mercado, idioma: o.espanol ? 'es' : 'en' });
    var conBase = conBiblia(o) && versosIA(o).dados.length > 0;
    for (var i = 0; i < s.length; i++) {
      try {
        var r = await IC.chat(s[i], { model: IC.migrateModel(s[i].provider, s[i].model), user: promptIA(o), temperature: 0.8, maxTokens: 2500, jsonMode: s[i].provider !== 'OpenRouter', timeoutMs: 40000 });
        var txt = IC.textOf(s[i].provider, r), q = conBase ? leerConBase(txt, o.idea, o.mercado, o.espanol) : null, l = q ? q.buenas.map(function (x) { return x.texto; }) : leerRespuesta(txt), citas = {};
        if (q) q.buenas.forEach(function (x) { citas[x.texto] = x.cita; });
        if (l.length) return { ok: true, ideas: l, citas: citas, fuera: q ? q.fuera : 0, via: s[i].provider };
        fallos.push(s[i].provider + (q && q.fuera ? ': sus ' + q.fuera + ' ideas se salían del texto bíblico y se descartaron. Vuelve a pulsar' : ': respondió sin ideas'));
      } catch (e) { fallos.push(s[i].provider + ': ' + (e && e.name === 'AbortError' ? 'tardó demasiado' : (e && (e.detail || e.message)) || 'falló')); }
    }
    return { ok: false, error: fallos.join(' · ') };
  }
  function guardarIA(mercado, ideas, citas, banco) {
    banco = banco || BANCO_IA; Object.keys(citas || {}).forEach(function (t) { if (window.Biblia) window.Biblia.anotar(t, citas[t]); });
    if (!window.listPersonalBanks || !window.createPersonalBank || !window.saveToPersonalBank) return { ok: false };
    function busca() { return window.listPersonalBanks(mercado).filter(function (b) { return b.name === banco; })[0]; }
    var b = busca();
    if (!b) { var c = window.createPersonalBank(mercado, banco, null); if (!c.ok) return c; b = busca(); }
    var r = window.saveToPersonalBank(mercado, b.id, { objects: ideas, citas: citas });
    if (r.ok && r.added) sincronizar();
    return r;
  }
  /* Con sesión iniciada sube y baja lo nuevo sin preguntar; sin sesión queda en este equipo hasta que se sincronice. */
  function sincronizar() {
    var S = window.PODSync; if (!S) return Promise.resolve(false);
    return S.sesion().then(function (u) { return u ? S.ahora().then(function () { return true; }) : false; }).catch(function () { return false; });
  }
  window.IdeasDibujo = { PASAJES: PASAJES, BANCO_IA: BANCO_IA, BANCO_BIBLIA: BANCO_BIBLIA, refsDe: refsDe, ESCENAS_PARA: ESCENAS_PARA, propio: propio, versosDe: versosDe, leerConBase: leerConBase, conBiblia: conBiblia, proponer: proponer, leerRespuesta: leerRespuesta, promptIA: promptIA, pedirIA: pedirIA, guardarIA: guardarIA, hayClave: function () { return claves().length > 0; } };
})();
