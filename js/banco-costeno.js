'use strict';

/* BANCO COSTEÑO (Caribe colombiano): 7 familias de escenas reales con su significado y su versión dibujable.
   Origen: lote de una IA (Grok) revisado por un juez automático (marcas / derechos) y filtrado por riesgo.
   Cada entrada: es (el motivo), significado, dibujable (cómo se dibuja), zona, uso (alto|medio|bajo), tags.
   Solo inspiración / lista cerrada para el Constructor: el motor no lo inserta por su cuenta. */
const BANCO_COSTENO = {
 "lugares": [
  {
   "es": "Gran Malecón del Río al atardecer con el Magdalena anaranjado y gente caminando",
   "significado": "Paseo peatonal a orillas del río Magdalena en Barranquilla",
   "dibujable": "Malecón largo con barandas, río anaranjado al atardecer, pareja caminando, cielo rosado, siluetas lejanas",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "malecón",
    "río",
    "atardecer"
   ]
  },
  {
   "es": "Ventanas al Mundo iluminadas de noche con el cielo oscuro detrás",
   "significado": "Escultura de ventanas gigantes en el Malecón de Barranquilla",
   "dibujable": "Estructura de ventanas grandes iluminadas, noche, cielo negro, luces de colores suaves, río al fondo",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "escultura",
    "noche",
    "malecón"
   ]
  },
  {
   "es": "Puente Pumarejo de día con el río abajo y autos cruzando",
   "significado": "Puente que cruza el Magdalena cerca de Barranquilla",
   "dibujable": "Puente moderno largo, río abajo, vehículos, cielo azul claro, vista lateral",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "puente",
    "río",
    "día"
   ]
  },
  {
   "es": "Plaza de la Paz al mediodía con la fuente y gente sentada",
   "significado": "Plaza céntrica de Barranquilla con fuente",
   "dibujable": "Plaza abierta, fuente central, bancas, personas sentadas, sol fuerte, edificios alrededor",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "plaza",
    "fuente",
    "mediodía"
   ]
  },
  {
   "es": "Catedral Metropolitana de día con la fachada blanca y el atrio",
   "significado": "Iglesia principal del centro de Barranquilla",
   "dibujable": "Fachada blanca de catedral, atrio amplio, sol, pocas personas, cielo despejado",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "catedral",
    "centro",
    "día"
   ]
  },
  {
   "es": "Parque Cultural del Caribe al atardecer con la estructura moderna",
   "significado": "Complejo cultural junto al río en Barranquilla",
   "dibujable": "Edificio moderno cultural, atardecer anaranjado, río cerca, siluetas de visitantes",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "parque",
    "cultural",
    "atardecer"
   ]
  },
  {
   "es": "Mercado Público de Barranquilla en la mañana con puestos de frutas",
   "significado": "Mercado tradicional del centro de Barranquilla",
   "dibujable": "Puestos con frutas coloridas, gente comprando, mañana luminosa, techos de mercado",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "mercado",
    "mañana",
    "frutas"
   ]
  },
  {
   "es": "Avenida Circunvalar con el río al lado y tráfico de tarde",
   "significado": "Vía principal que bordea el río en Barranquilla",
   "dibujable": "Avenida ancha, río lateral, carros, tarde soleada, vegetación escasa",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "avenida",
    "río",
    "tarde"
   ]
  },
  {
   "es": "Barrio El Prado de tarde con casas antiguas y árboles",
   "significado": "Barrio residencial histórico de Barranquilla",
   "dibujable": "Casas antiguas de dos pisos, árboles frondosos, calle tranquila, luz de tarde",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "barrio",
    "casas",
    "tarde"
   ]
  },
  {
   "es": "Terminal de Transportes de Barranquilla al anochecer con buses",
   "significado": "Terminal de buses intermunicipales de Barranquilla",
   "dibujable": "Edificio de terminal, buses estacionados, anochecer, luces artificiales, gente con maletas",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "terminal",
    "buses",
    "anochecer"
   ]
  },
  {
   "es": "Parque de la Independencia de mañana con el monumento y jardines",
   "significado": "Parque céntrico de Barranquilla",
   "dibujable": "Parque con jardines, monumento, mañana soleada, bancos, personas caminando",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "parque",
    "mañana",
    "jardines"
   ]
  },
  {
   "es": "Castillo de Salgar al mediodía con vista al mar",
   "significado": "Fuerte histórico cerca de Barranquilla sobre el mar",
   "dibujable": "Fuerte antiguo de piedra, mar azul, mediodía soleado, costa rocosa",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "castillo",
    "mar",
    "mediodía"
   ]
  },
  {
   "es": "Paseo Bolívar de tarde con el monumento y peatones",
   "significado": "Avenida peatonal del centro de Barranquilla",
   "dibujable": "Calle peatonal, monumento, gente caminando, tarde, edificios bajos",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "paseo",
    "centro",
    "tarde"
   ]
  },
  {
   "es": "Estadio Metropolitano de tarde con gradas vacías y césped",
   "significado": "Estadio principal de Barranquilla visto desde fuera",
   "dibujable": "Estadio grande, gradas vacías, césped verde, tarde soleada, sin logos",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "estadio",
    "tarde",
    "césped"
   ]
  },
  {
   "es": "Malecón de Puerto Colombia al atardecer con el muelle viejo",
   "significado": "Paseo y muelle histórico de Puerto Colombia",
   "dibujable": "Muelle largo de madera vieja, atardecer, mar calmado, siluetas de personas",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "muelle",
    "atardecer",
    "mar"
   ]
  },
  {
   "es": "Campus universitario del norte de Barranquilla con edificios modernos y árboles",
   "significado": "Campus universitario en el norte de Barranquilla",
   "dibujable": "Campus universitario del norte con edificios modernos y árboles, sin nombre",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "universidad",
    "campus",
    "día"
   ]
  },
  {
   "es": "Parque Tomás Surí Salcedo de mañana con la laguna y aves",
   "significado": "Parque con laguna en el norte de Barranquilla",
   "dibujable": "Laguna tranquila, aves, mañana clara, vegetación, bancos alrededor",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "parque",
    "laguna",
    "mañana"
   ]
  },
  {
   "es": "Calle 72 de tarde con locales y tráfico moderado",
   "significado": "Avenida comercial importante de Barranquilla",
   "dibujable": "Calle comercial, locales, carros, tarde, gente caminando por andenes",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "calle",
    "comercial",
    "tarde"
   ]
  },
  {
   "es": "Mirador del río en el Malecón de noche con luces",
   "significado": "Punto de observación del Magdalena en el Malecón",
   "dibujable": "Mirador con barandas, río oscuro, luces de la ciudad, noche, personas asomadas",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "mirador",
    "noche",
    "río"
   ]
  },
  {
   "es": "Plaza de San Nicolás de día con la iglesia y el parque",
   "significado": "Plaza histórica del centro de Barranquilla",
   "dibujable": "Plaza con iglesia antigua, árboles, día soleado, gente sentada",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "plaza",
    "iglesia",
    "día"
   ]
  },
  {
   "es": "Avenida del Río de mañana con ciclistas y el Magdalena",
   "significado": "Vía paralela al río en Barranquilla",
   "dibujable": "Avenida junto al río, ciclistas, mañana luminosa, vegetación lateral",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "avenida",
    "ciclistas",
    "mañana"
   ]
  },
  {
   "es": "Barrio Abajo de tarde con casas coloridas y callejones",
   "significado": "Barrio popular tradicional de Barranquilla",
   "dibujable": "Casas coloridas bajas, callejones, tarde, gente en puertas, ambiente local",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "barrio",
    "casas",
    "tarde"
   ]
  },
  {
   "es": "Parque de la Marina de noche con luces y el río cerca",
   "significado": "Parque junto al río en zona norte de Barranquilla",
   "dibujable": "Parque iluminado, río cercano, noche, bancos, siluetas de personas",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "parque",
    "noche",
    "río"
   ]
  },
  {
   "es": "Faro de Puerto Colombia de día con el mar alrededor",
   "significado": "Faro histórico en la costa de Puerto Colombia",
   "dibujable": "Faro blanco alto, mar azul, día soleado, costa, cielo despejado",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "faro",
    "mar",
    "día"
   ]
  },
  {
   "es": "Murallas de Cartagena al atardecer con el mar al fondo",
   "significado": "Sistema de fortificaciones coloniales de Cartagena",
   "dibujable": "Murallas de piedra, atardecer anaranjado, mar al fondo, personas caminando arriba",
   "zona": "Cartagena",
   "uso": "alto",
   "tags": [
    "murallas",
    "atardecer",
    "mar"
   ]
  },
  {
   "es": "Torre del Reloj de día con el arco y la plaza",
   "significado": "Entrada principal al centro histórico de Cartagena",
   "dibujable": "Torre con reloj, arco, plaza abierta, día soleado, gente pasando",
   "zona": "Cartagena",
   "uso": "alto",
   "tags": [
    "torre",
    "plaza",
    "día"
   ]
  },
  {
   "es": "Plaza de los Coches de noche con faroles y edificios coloniales",
   "significado": "Plaza del centro histórico de Cartagena",
   "dibujable": "Plaza colonial, faroles, edificios bajos, noche, ambiente iluminado",
   "zona": "Cartagena",
   "uso": "alto",
   "tags": [
    "plaza",
    "noche",
    "colonial"
   ]
  },
  {
   "es": "Castillo San Felipe de día con la colina y cañones",
   "significado": "Fortaleza colonial sobre una colina en Cartagena",
   "dibujable": "Castillo de piedra en colina, cañones, día soleado, vista al mar lejano",
   "zona": "Cartagena",
   "uso": "alto",
   "tags": [
    "castillo",
    "colina",
    "día"
   ]
  },
  {
   "es": "Getsemaní de tarde con calles coloridas y balcones",
   "significado": "Barrio bohemio del centro histórico de Cartagena",
   "dibujable": "Calles estrechas, casas coloridas, balcones, tarde, gente caminando",
   "zona": "Cartagena",
   "uso": "alto",
   "tags": [
    "barrio",
    "calles",
    "tarde"
   ]
  },
  {
   "es": "Rodadero de mañana con la playa y edificios al fondo",
   "significado": "Playa urbana principal de Santa Marta",
   "dibujable": "Playa de arena, mar calmado, edificios al fondo, mañana soleada, sombrillas",
   "zona": "Santa Marta",
   "uso": "alto",
   "tags": [
    "playa",
    "mañana",
    "edificios"
   ]
  },
  {
   "es": "Parque de los Novios de tarde con la fuente y bancos",
   "significado": "Parque céntrico de Santa Marta",
   "dibujable": "Parque con fuente, bancos, tarde, árboles, personas sentadas",
   "zona": "Santa Marta",
   "uso": "alto",
   "tags": [
    "parque",
    "fuente",
    "tarde"
   ]
  },
  {
   "es": "Taganga de atardecer con las lanchas y las montañas",
   "significado": "Pueblo de pescadores cerca de Santa Marta",
   "dibujable": "Bahía pequeña, lanchas, montañas de fondo, atardecer, casas sencillas",
   "zona": "Santa Marta",
   "uso": "alto",
   "tags": [
    "bahía",
    "lanchas",
    "atardecer"
   ]
  },
  {
   "es": "Cabo de la Vela al mediodía con el desierto y el mar",
   "significado": "Punta costera desértica en La Guajira",
   "dibujable": "Desierto seco, mar azul intenso, mediodía, rocas, cielo sin nubes",
   "zona": "La Guajira",
   "uso": "alto",
   "tags": [
    "desierto",
    "mar",
    "mediodía"
   ]
  },
  {
   "es": "Malecón de Riohacha de tarde con el mar y vendedores",
   "significado": "Paseo costero de Riohacha",
   "dibujable": "Malecón sencillo, mar, tarde, vendedores ambulantes, gente caminando",
   "zona": "La Guajira",
   "uso": "alto",
   "tags": [
    "malecón",
    "mar",
    "tarde"
   ]
  },
  {
   "es": "Punta Gallinas de mañana con el faro y el desierto extremo",
   "significado": "Punto más norte de Sudamérica en La Guajira",
   "dibujable": "Faro sencillo, desierto árido, mañana clara, viento, paisaje vacío",
   "zona": "La Guajira",
   "uso": "medio",
   "tags": [
    "faro",
    "desierto",
    "mañana"
   ]
  },
  {
   "es": "Plaza de Sincelejo de día con el monumento y árboles",
   "significado": "Plaza principal de Sincelejo",
   "dibujable": "Plaza abierta, monumento, árboles, día soleado, gente en bancas",
   "zona": "Sucre/Córdoba",
   "uso": "alto",
   "tags": [
    "plaza",
    "monumento",
    "día"
   ]
  },
  {
   "es": "Malecón de Montería de tarde con el Sinú y árboles",
   "significado": "Paseo a orillas del río Sinú en Montería",
   "dibujable": "Malecón junto al río, árboles, tarde, personas caminando, agua calmada",
   "zona": "Sucre/Córdoba",
   "uso": "alto",
   "tags": [
    "malecón",
    "río",
    "tarde"
   ]
  },
  {
   "es": "Muelle de Puerto Colombia al atardecer con el mar y el faro lejano",
   "significado": "Muelle histórico de Puerto Colombia",
   "dibujable": "Muelle de madera extendido, atardecer, mar, faro al fondo, siluetas",
   "zona": "Atlántico",
   "uso": "alto",
   "tags": [
    "muelle",
    "atardecer",
    "mar"
   ]
  },
  {
   "es": "Plaza de Sabanalarga de mañana con la iglesia y el parque",
   "significado": "Plaza principal de Sabanalarga",
   "dibujable": "Plaza con iglesia, parque, mañana, bancos, ambiente tranquilo",
   "zona": "Atlántico",
   "uso": "medio",
   "tags": [
    "plaza",
    "iglesia",
    "mañana"
   ]
  },
  {
   "es": "Parque de Baranoa de tarde con árboles y el kiosco",
   "significado": "Parque central de Baranoa",
   "dibujable": "Parque con árboles, kiosco, tarde, gente sentada, luz suave",
   "zona": "Atlántico",
   "uso": "medio",
   "tags": [
    "parque",
    "kiosco",
    "tarde"
   ]
  }
 ],
 "frases": [
  {
   "es": "Cógela suave",
   "significado": "Tómalo con calma, no te apresures ni te estreses",
   "dibujable": "Persona costeña sonriente en hamaca bajo ceiba, brisa de tarde, sol suave y mar al fondo, atmósfera relajada",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "calma",
    "diario",
    "barranquilla"
   ]
  },
  {
   "es": "Ajá y qué",
   "significado": "Expresión de confirmación, sorpresa o para continuar la conversación",
   "dibujable": "Dos amigos en esquina de barrio hablando animados, gestos de manos, atardecer cálido, ambiente de calle costeña",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "conversa",
    "saludo",
    "identidad"
   ]
  },
  {
   "es": "Eche qué vaina",
   "significado": "Exclamación de sorpresa, fastidio o asombro ante una situación",
   "dibujable": "Persona con expresión de asombro en puerta de tienda, luz de mediodía, calles de La Arenosa al fondo",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "sorpresa",
    "diario",
    "costeño"
   ]
  },
  {
   "es": "Mamar gallo",
   "significado": "Bromear, hacer chiste o tomarle el pelo a alguien",
   "dibujable": "Grupo de amigos riendo en mesa de terraza, cervezas sin marca, noche cálida, luces de barrio",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "humor",
    "amigos",
    "fiesta"
   ]
  },
  {
   "es": "Está bacano",
   "significado": "Está muy bueno, agradable o genial",
   "dibujable": "Joven con sonrisa amplia señalando paisaje de río Magdalena, tarde soleada, atmósfera alegre",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "positivo",
    "elogio",
    "diario"
   ]
  },
  {
   "es": "Ponte pálido",
   "significado": "Apúrate, ponte las pilas o actúa ya",
   "dibujable": "Persona señalando el reloj con gesto urgente en calle concurrida de mediodía, sol fuerte",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "urgencia",
    "trabajo",
    "calle"
   ]
  },
  {
   "es": "Está 3-15",
   "significado": "Está borracho o pasado de copas",
   "dibujable": "Hombre sonriente y desenfadado apoyado en poste de esquina, noche de barrio, luces tenues",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "fiesta",
    "humor",
    "noche"
   ]
  },
  {
   "es": "Le falta un dieciséis",
   "significado": "Le falta un detalle o no está completo",
   "dibujable": "Cocinero mirando plato de arroz de coco con gesto pensativo, cocina de casa costeña, luz de mañana",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "detalle",
    "comida",
    "humor"
   ]
  },
  {
   "es": "Amañado en la casa",
   "significado": "Se siente tan a gusto que no quiere irse",
   "dibujable": "Visitante reclinao en sofá con ventilador, familia alrededor, ambiente doméstico cálido de tarde",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "comodidad",
    "familia",
    "casa"
   ]
  },
  {
   "es": "Se formó la recocha",
   "significado": "Se armó el desorden alegre o la fiesta espontánea",
   "dibujable": "Grupo bailando en acera con parlante, vecinos mirando, noche de barrio iluminada",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "fiesta",
    "calle",
    "alegria"
   ]
  },
  {
   "es": "Tieso y parejo",
   "significado": "Con firmeza, constancia y sin aflojar",
   "dibujable": "Persona caminando decidida por andén bajo sol de mediodía, sombra corta, ambiente urbano",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "esfuerzo",
    "carácter",
    "diario"
   ]
  },
  {
   "es": "Más bullero que loro mojao",
   "significado": "Habla demasiado o es muy escandaloso",
   "dibujable": "Hombre gesticulando mucho en mesa de café, amigos riendo, terraza soleada",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "charla",
    "humor",
    "personalidad"
   ]
  },
  {
   "es": "Camella vago",
   "significado": "Trabaja, no seas flojo",
   "dibujable": "Persona mayor señalando a joven sentado, taller o esquina de barrio, luz de mañana",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "trabajo",
    "consejo",
    "calle"
   ]
  },
  {
   "es": "Está aguacatao",
   "significado": "Está aburrido, sin ánimo o decepcionado",
   "dibujable": "Joven sentado en andén con expresión apagada, atardecer caluroso, calle tranquila",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "ánimo",
    "diario",
    "humor"
   ]
  },
  {
   "es": "Cule vaina buena",
   "significado": "Qué cosa tan buena o impresionante",
   "dibujable": "Persona con ojos abiertos admirando algo fuera de cuadro, plaza soleada, gesto de asombro positivo",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "elogio",
    "sorpresa",
    "diario"
   ]
  },
  {
   "es": "No tengo velas en ese entierro",
   "significado": "No tengo nada que ver con ese asunto",
   "dibujable": "Persona levantando las manos en gesto de desentendimiento, esquina de barrio, tarde",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "desentendimiento",
    "humor",
    "conversa"
   ]
  },
  {
   "es": "Por la plata baila el perro",
   "significado": "El dinero mueve a la gente y motiva acciones",
   "dibujable": "Perro danzando en caricatura junto a monedas, fondo de mercado costeño, colores vivos",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "dinero",
    "refrán",
    "humor"
   ]
  },
  {
   "es": "Algo es algo peor es na",
   "significado": "Aunque sea poco, es mejor que nada",
   "dibujable": "Persona recibiendo un paquete pequeño con sonrisa resignada, puerta de casa, luz de tarde",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "conformidad",
    "diario",
    "sabiduría"
   ]
  },
  {
   "es": "A otro perro con ese hueso",
   "significado": "No me creas esa historia o excusa",
   "dibujable": "Persona con gesto de rechazo y mano levantada, conversación en andén, sol de mediodía",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "desconfianza",
    "conversa",
    "humor"
   ]
  },
  {
   "es": "Al son que me toquen bailo",
   "significado": "Me adapto a cualquier situación",
   "dibujable": "Persona bailando flexible en medio de grupo, patio de casa, música imaginaria, atmósfera alegre",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "adaptación",
    "fiesta",
    "actitud"
   ]
  },
  {
   "es": "La masa no está pa bollo",
   "significado": "Las condiciones no están dadas para eso",
   "dibujable": "Cocinera mirando masa en bowl con expresión de duda, cocina sencilla, luz de mañana",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "condiciones",
    "comida",
    "consejo"
   ]
  },
  {
   "es": "Se formó el arroz con mango",
   "significado": "Se armó el desorden o la confusión",
   "dibujable": "Mesa desordenada con platos mezclados, gente gesticulando, comedor familiar, ambiente caótico alegre",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "desorden",
    "humor",
    "fiesta"
   ]
  },
  {
   "es": "Mira pa ve",
   "significado": "Fíjate bien o presta atención",
   "dibujable": "Persona señalando con el dedo hacia algo interesante, mirada atenta, calle de barrio",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "atención",
    "diario",
    "conversa"
   ]
  },
  {
   "es": "Está empavao",
   "significado": "Tiene muy mala suerte",
   "dibujable": "Pescador con caña vacía mirando el mar, atardecer en muelle, atmósfera resignada",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "suerte",
    "humor",
    "diario"
   ]
  },
  {
   "es": "Agárrate muela picá",
   "significado": "Prepárate que viene algo fuerte o difícil",
   "dibujable": "Persona con expresión de preparación firme, calles del centro histórico, luz de tarde dorada",
   "zona": "Cartagena",
   "uso": "alto",
   "tags": [
    "preparación",
    "consejo",
    "cartagena"
   ]
  },
  {
   "es": "Ahí estás tú pintao",
   "significado": "Así eres tú, actuando como siempre",
   "dibujable": "Persona señalando a otra con sonrisa cómplice, plaza amurallada, ambiente colonial cálido",
   "zona": "Cartagena",
   "uso": "alto",
   "tags": [
    "personalidad",
    "humor",
    "diario"
   ]
  },
  {
   "es": "Busca tu charco babilla",
   "significado": "Métete en tus propios asuntos",
   "dibujable": "Persona señalando hacia otro lado con gesto de rechazo, callejón de Getsemaní, tarde",
   "zona": "Cartagena",
   "uso": "medio",
   "tags": [
    "límites",
    "consejo",
    "calle"
   ]
  },
  {
   "es": "Va al trote",
   "significado": "Camina o se mueve con prisa",
   "dibujable": "Persona caminando rápido por las murallas, sol de mediodía, sombras marcadas",
   "zona": "Cartagena",
   "uso": "alto",
   "tags": [
    "movimiento",
    "diario",
    "ciudad"
   ]
  },
  {
   "es": "Camarón que se duerme",
   "significado": "Quien se descuida pierde la oportunidad",
   "dibujable": "Camarón caricaturesco dormido en playa mientras ola se acerca, atardecer samario",
   "zona": "Santa Marta",
   "uso": "alto",
   "tags": [
    "alerta",
    "refrán",
    "playa"
   ]
  },
  {
   "es": "Cada mico sabe su palo",
   "significado": "Cada quien conoce sus límites y capacidades",
   "dibujable": "Mono trepando con seguridad un árbol costero, selva cercana al mar, luz de mañana",
   "zona": "Santa Marta",
   "uso": "alto",
   "tags": [
    "autoconocimiento",
    "refrán",
    "naturaleza"
   ]
  },
  {
   "es": "El que quiere marrones aguanta tirones",
   "significado": "Quien quiere algo debe soportar las dificultades",
   "dibujable": "Persona empujando carreta en desierto árido, sol intenso, paisaje wayuu al fondo",
   "zona": "La Guajira",
   "uso": "medio",
   "tags": [
    "esfuerzo",
    "perseverancia",
    "desierto"
   ]
  },
  {
   "es": "Dios sabe cómo hace las vainas",
   "significado": "Todo pasa por una razón, confía en el proceso",
   "dibujable": "Persona contemplativa mirando el horizonte del desierto al atardecer, cielo amplio",
   "zona": "La Guajira",
   "uso": "alto",
   "tags": [
    "fe",
    "resignación",
    "sabiduría"
   ]
  },
  {
   "es": "Sarna con gusto no pica",
   "significado": "Lo que se hace con gusto no molesta",
   "dibujable": "Campesino trabajando sonriente en sabana, sol de tarde, paisaje de sabanas verdes",
   "zona": "Sucre/Córdoba",
   "uso": "alto",
   "tags": [
    "actitud",
    "trabajo",
    "sabana"
   ]
  },
  {
   "es": "El palo no está pa cuchara",
   "significado": "No es el momento adecuado para eso",
   "dibujable": "Persona sosteniendo cuchara frente a tronco, cocina rústica de pueblo, luz interior",
   "zona": "Sucre/Córdoba",
   "uso": "medio",
   "tags": [
    "oportunidad",
    "consejo",
    "pueblo"
   ]
  },
  {
   "es": "Hazme un chance",
   "significado": "Dame un aventón o llévame en el carro",
   "dibujable": "Persona haciendo seña de dedo pulgar en carretera, paisaje de Atlántico, sol de tarde",
   "zona": "Atlántico",
   "uso": "alto",
   "tags": [
    "favor",
    "transporte",
    "diario"
   ]
  },
  {
   "es": "Está full",
   "significado": "Está completamente lleno o al máximo",
   "dibujable": "Buseta repleta de gente sonriente, carretera costera, ambiente de viaje cotidiano",
   "zona": "Atlántico",
   "uso": "alto",
   "tags": [
    "cantidad",
    "diario",
    "transporte"
   ]
  },
  {
   "es": "Cógela con suavena",
   "significado": "Tómalo con mucha calma y paciencia",
   "dibujable": "Persona en silla mecedora frente a casa de pueblo, brisa suave, atardecer tranquilo",
   "zona": "Atlántico",
   "uso": "medio",
   "tags": [
    "calma",
    "paciencia",
    "pueblo"
   ]
  },
  {
   "es": "Se quedó viendo un chispero",
   "significado": "Se quedó sorprendido o aturdido sin reaccionar",
   "dibujable": "Persona con boca abierta mirando algo fuera de cuadro, plaza colonial, luz de tarde",
   "zona": "Cartagena",
   "uso": "medio",
   "tags": [
    "sorpresa",
    "humor",
    "calle"
   ]
  },
  {
   "es": "Patitas pa que te tengo",
   "significado": "¡A correr! Sal rápido de esa situación",
   "dibujable": "Persona corriendo alegre por playa de El Rodadero, olas al fondo, atmósfera dinámica",
   "zona": "Santa Marta",
   "uso": "medio",
   "tags": [
    "huida",
    "humor",
    "playa"
   ]
  },
  {
   "es": "Vale mi cuadro",
   "significado": "Amigo cercano o compañero de confianza",
   "dibujable": "Dos amigos abrazados sonriendo en esquina de barrio, atardecer, ambiente de hermandad",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "amistad",
    "cariño",
    "diario"
   ]
  }
 ],
 "calor_improvisacion": [
  {
   "es": "El man en la terraza con el cartón de abanico y el ventilador sin aspas mirando el cooler de hielo",
   "significado": "Calor extremo de la ciudad donde hasta los electrodomésticos fallan y se improvisa",
   "dibujable": "Hombre sudado en mecedora de terraza abanicándose con cartón, ventilador roto sin aspas, cooler abierto con hielo, mediodía soleado",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "calor",
    "terraza",
    "improvisación"
   ]
  },
  {
   "es": "La vecina gritando desde el balcón que ya llegó el agua y todo el bloque corre con baldes",
   "significado": "Corte de agua frecuente y la carrera colectiva cuando vuelve",
   "dibujable": "Mujer en balcón gritando, gente con baldes y ollas corriendo por el pasillo de edificio, atardecer",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "agua",
    "vecinos",
    "edificio"
   ]
  },
  {
   "es": "El mototaxista esperando bajo el sol con la camisa abierta y el pasajero con paraguas",
   "significado": "Calor de la calle y la improvisación para no derretirse",
   "dibujable": "Mototaxi parado en semáforo, conductor camisa abierta sudando, pasajero con paraguas abierto, sol de mediodía",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "mototaxi",
    "calor",
    "calle"
   ]
  },
  {
   "es": "El tiendero vendiendo hielo en bolsa mientras se abanica con el mismo periódico del día",
   "significado": "Negocio de supervivencia en pleno calor",
   "dibujable": "Hombre en puerta de tienda con nevera de hielo, abanicándose con periódico, clientes sudados, sol fuerte",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "tienda",
    "hielo",
    "calor"
   ]
  },
  {
   "es": "La familia completa en el patio con sillas plásticas y el ventilador apuntando a todos a la vez",
   "significado": "Reunión familiar improvisada bajo el calor",
   "dibujable": "Grupo de personas en patio con sillas plásticas, un solo ventilador girando, botellas de agua, noche calurosa",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "familia",
    "patio",
    "calor"
   ]
  },
  {
   "es": "El man que se duerme en el bus con la cabeza apoyada en el hombro del desconocido",
   "significado": "Cansancio del transporte público costeño",
   "dibujable": "Pasajero dormido en bus apoyado en otro que mira hacia adelante, asientos llenos, tarde calurosa",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "bus",
    "sueño",
    "transporte"
   ]
  },
  {
   "es": "La señora vendiendo arepas en la esquina con la olla tapada con trapo para que no se enfríen",
   "significado": "Comercio informal y cuidado del producto bajo el sol",
   "dibujable": "Mujer en esquina con mesa, olla cubierta con trapo, clientes formados, sol de mañana",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "arepa",
    "calle",
    "comida"
   ]
  },
  {
   "es": "El amigo que llega a la fiesta con el nevera de icopor y dice que trajo lo necesario",
   "significado": "Costumbre de llevar la propia bebida a las reuniones",
   "dibujable": "Hombre entrando a patio con nevera de icopor en hombro, gente saludando, luces de fiesta de noche",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "fiesta",
    "nevera",
    "amigo"
   ]
  },
  {
   "es": "El niño corriendo detrás del carro del helado con la plata en la mano sudada",
   "significado": "Ilusión infantil del vendedor ambulante",
   "dibujable": "Niño corriendo por calle detrás de carrito de helados, billete en mano, sol de tarde",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "helado",
    "niño",
    "calle"
   ]
  },
  {
   "es": "El man que se sienta en la silla de plástico a la sombra del árbol y no se mueve en todo el día",
   "significado": "Modo supervivencia al calor extremo",
   "dibujable": "Hombre en silla plástica bajo árbol, camisa abierta, botella de agua, patio de casa, mediodía",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "sombra",
    "calor",
    "silla"
   ]
  },
  {
   "es": "La vecina que presta el cable de extensión por la ventana para cargar el celular",
   "significado": "Solidaridad cotidiana de barrio",
   "dibujable": "Mujer pasando cable por ventana a vecino en balcón, celulares, edificios cercanos, tarde",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "vecinos",
    "cable",
    "barrio"
   ]
  },
  {
   "es": "El grupo de amigos jugando dominó en la mesa de la esquina con la radio a todo volumen",
   "significado": "Reunión típica de barrio costeño",
   "dibujable": "Cuatro hombres alrededor de mesa de dominó en acera, radio vieja, sillas plásticas, noche",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "dominó",
    "esquina",
    "amigos"
   ]
  },
  {
   "es": "El taxista con el aire acondicionado dañado y la ventana abierta a toda velocidad",
   "significado": "Transporte improvisado bajo calor",
   "dibujable": "Taxi en movimiento, conductor con camisa abierta, pasajero sudando, ventana abajo, sol",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "taxi",
    "calor",
    "ventana"
   ]
  },
  {
   "es": "La señora que vende jugo de limón en vaso de plástico con mucho hielo en la plaza",
   "significado": "Refresco callejero típico",
   "dibujable": "Mujer con carrito de jugos, vasos con hielo, limones, gente comprando, plaza soleada",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "jugo",
    "calle",
    "hielo"
   ]
  },
  {
   "es": "El man que se baña con un balde en el patio porque no hay agua en la ducha",
   "significado": "Improvisación diaria por cortes de servicio",
   "dibujable": "Hombre en patio con balde de agua, toalla en hombro, casa sencilla, mañana",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "baño",
    "balde",
    "agua"
   ]
  },
  {
   "es": "La familia completa mirando el partido en la tele vieja con el ventilador apuntando a la pantalla",
   "significado": "Reunión familiar alrededor del televisor",
   "dibujable": "Sala llena de gente en sillas, tele vieja, ventilador frente a ella, noche",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "tele",
    "familia",
    "partido"
   ]
  },
  {
   "es": "El vendedor de minutos que grita la tarifa mientras camina con el celular en la mano",
   "significado": "Comercio informal de llamadas",
   "dibujable": "Hombre caminando por acera con celular alzado, gente alrededor, sol de mediodía",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "minutos",
    "calle",
    "vendedor"
   ]
  },
  {
   "es": "El amigo que llega a la casa con el sancocho en olla de presión y dice que ya está listo",
   "significado": "Compartir comida casera entre amigos",
   "dibujable": "Hombre entrando con olla de presión humeante, amigos en mesa, patio, mediodía",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "sancocho",
    "amigo",
    "comida"
   ]
  },
  {
   "es": "La señora que se sienta en la puerta de la casa a ver pasar la gente con el abanico de cartón",
   "significado": "Costumbre de observar el barrio",
   "dibujable": "Mujer en silla en umbral de casa, abanico de cartón, calle con gente, tarde",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "puerta",
    "abanico",
    "barrio"
   ]
  },
  {
   "es": "El man que duerme en la hamaca del patio con el ventilador a un lado y el perro a los pies",
   "significado": "Siesta costeña clásica",
   "dibujable": "Hombre en hamaca en patio, ventilador cerca, perro dormido, sombra de árbol, siesta",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "hamaca",
    "siesta",
    "patio"
   ]
  },
  {
   "es": "El grupo que se reúne en la esquina a mamar gallo mientras pasa el carro del gas",
   "significado": "Charla de amigos interrumpida por vendedor ambulante",
   "dibujable": "Grupo de hombres riendo en esquina, carro de gas pasando, sillas, noche",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "esquina",
    "amigos",
    "gas"
   ]
  },
  {
   "es": "La niña que vende dulces en el semáforo con la caja de cartón y la sonrisa",
   "significado": "Emprendimiento infantil callejero",
   "dibujable": "Niña en semáforo con caja de dulces, autos parados, sol de tarde",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "dulces",
    "semáforo",
    "niña"
   ]
  },
  {
   "es": "El man que se pone la camisa abierta y el pantalón arremangado para ir a la tienda",
   "significado": "Vestimenta de supervivencia al calor",
   "dibujable": "Hombre caminando por acera con camisa abierta y pantalón subido, sol fuerte, barrio",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "calor",
    "ropa",
    "tienda"
   ]
  },
  {
   "es": "La vecina que presta el hielo de la nevera porque se acabó el del otro",
   "significado": "Solidaridad de barrio en el calor",
   "dibujable": "Mujer pasando bolsa de hielo por ventana a vecina, edificios, mediodía",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "hielo",
    "vecinos",
    "nevera"
   ]
  },
  {
   "es": "El vendedor de cocos en la muralla abriendo el fruto con el machete bajo el sol",
   "significado": "Comercio típico en el casco histórico",
   "dibujable": "Hombre en muralla con cocos, machete en mano, turistas, sol de mediodía",
   "zona": "Cartagena",
   "uso": "alto",
   "tags": [
    "coco",
    "muralla",
    "sol"
   ]
  },
  {
   "es": "El man que se sienta en la plaza a esperar la brisa mientras vende abanicos de papel",
   "significado": "Negocio improvisado contra el calor",
   "dibujable": "Hombre en plaza con abanicos de papel, silla, gente pasando, tarde calurosa",
   "zona": "Cartagena",
   "uso": "medio",
   "tags": [
    "abanico",
    "plaza",
    "calor"
   ]
  },
  {
   "es": "La señora que vende empanadas en la esquina del barrio con la olla al fuego de leña",
   "significado": "Comida callejera tradicional",
   "dibujable": "Mujer en esquina con olla en fogón de leña, empanadas, clientes, noche",
   "zona": "Cartagena",
   "uso": "alto",
   "tags": [
    "empanada",
    "esquina",
    "fuego"
   ]
  },
  {
   "es": "El pescador llegando con la nevera de icopor llena y los amigos esperando en la playa",
   "significado": "Llegada del producto fresco del día",
   "dibujable": "Hombre bajando de lancha con nevera de icopor, amigos en playa, amanecer",
   "zona": "Santa Marta",
   "uso": "alto",
   "tags": [
    "pescador",
    "playa",
    "nevera"
   ]
  },
  {
   "es": "El man que se baña en el río con el jabón y la ropa tendida en las piedras",
   "significado": "Baño tradicional en ríos de la zona",
   "dibujable": "Hombre en río con jabón, ropa en piedras, vegetación, mañana soleada",
   "zona": "Santa Marta",
   "uso": "medio",
   "tags": [
    "río",
    "baño",
    "piedras"
   ]
  },
  {
   "es": "El grupo compartiendo el chivo asado bajo la sombra del cardón con el viento seco",
   "significado": "Comida comunitaria en el desierto",
   "dibujable": "Personas alrededor de fuego con carne, cardón alto, paisaje seco, atardecer",
   "zona": "La Guajira",
   "uso": "alto",
   "tags": [
    "chivo",
    "cardón",
    "desierto"
   ]
  },
  {
   "es": "El man que carga el agua en bidones desde el pozo mientras el sol castiga",
   "significado": "Tarea diaria de conseguir agua",
   "dibujable": "Hombre con bidones de agua en hombros, paisaje árido, sol fuerte, camino de tierra",
   "zona": "La Guajira",
   "uso": "alto",
   "tags": [
    "agua",
    "pozo",
    "sol"
   ]
  },
  {
   "es": "El grupo en la silleta de la plaza comiendo bollo limpio con suero bajo el sol",
   "significado": "Comida típica de la sabana compartida",
   "dibujable": "Hombres en sillas de plaza, bollo y suero, sol de mediodía, pueblo",
   "zona": "Sucre/Córdoba",
   "uso": "alto",
   "tags": [
    "bollo",
    "suero",
    "plaza"
   ]
  },
  {
   "es": "El man que llega al pueblo en moto con el pollo vivo amarrado en la parrilla",
   "significado": "Transporte improvisado de animales",
   "dibujable": "Motociclista con pollo amarrado atrás, camino de pueblo, polvo, tarde",
   "zona": "Sucre/Córdoba",
   "uso": "medio",
   "tags": [
    "moto",
    "pollo",
    "pueblo"
   ]
  },
  {
   "es": "El vendedor de raspao en Puerto Colombia con la carreta y el hielo rallado",
   "significado": "Dulce callejero típico de la costa",
   "dibujable": "Hombre con carreta de raspao, hielo, jarabes, playa de fondo, sol",
   "zona": "Atlántico",
   "uso": "alto",
   "tags": [
    "raspao",
    "playa",
    "hielo"
   ]
  },
  {
   "es": "La familia en Sabanalarga sentada en el patio esperando la brisa de la tarde",
   "significado": "Ritual diario de esperar el alivio del calor",
   "dibujable": "Familia en sillas de patio, ventilador, casa sencilla, atardecer",
   "zona": "Atlántico",
   "uso": "alto",
   "tags": [
    "patio",
    "brisa",
    "familia"
   ]
  },
  {
   "es": "El man de Baranoa que se sienta en la acera a vender mangos verdes con sal",
   "significado": "Snack callejero típico",
   "dibujable": "Hombre en acera con mangos verdes y sal, silla, gente pasando, sol",
   "zona": "Atlántico",
   "uso": "alto",
   "tags": [
    "mango",
    "acera",
    "sal"
   ]
  },
  {
   "es": "El grupo de Galapa jugando tejo en el patio con la cerveza en la nevera de icopor",
   "significado": "Diversión de fin de semana en el pueblo",
   "dibujable": "Hombres lanzando tejo en patio, nevera de icopor, sillas, tarde",
   "zona": "Atlántico",
   "uso": "medio",
   "tags": [
    "tejo",
    "patio",
    "amigos"
   ]
  },
  {
   "es": "El taxista que pone la radio a todo volumen y canta más fuerte que la canción",
   "significado": "Ambiente típico del transporte urbano",
   "dibujable": "Taxi interior, conductor cantando con boca abierta, pasajero mirando, radio, día",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "taxi",
    "radio",
    "canto"
   ]
  },
  {
   "es": "El vendedor de cocadas caminando por el barrio con la bandeja en la cabeza",
   "significado": "Venta ambulante tradicional",
   "dibujable": "Mujer caminando por calle con bandeja de cocadas en cabeza, casas coloridas, sol",
   "zona": "Cartagena",
   "uso": "alto",
   "tags": [
    "cocada",
    "bandeja",
    "calle"
   ]
  },
  {
   "es": "El man que se sienta en la piedra de la playa a ver el atardecer con la botella de agua",
   "significado": "Momento de descanso después del calor del día",
   "dibujable": "Hombre sentado en piedra de playa, botella de agua, atardecer naranja, mar",
   "zona": "Santa Marta",
   "uso": "alto",
   "tags": [
    "playa",
    "atardecer",
    "descanso"
   ]
  }
 ],
 "deporte_barrio": [
  {
   "es": "Cancha de tierra con arcos de palos y muchachos descalzos jugando al atardecer",
   "significado": "Partido improvisado de fútbol en barrio con porterías rudimentarias al caer el sol",
   "dibujable": "Niños descalzos persiguiendo balón en cancha de tierra, arcos de palos, ropa tendida al fondo, atardecer naranja",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "fútbol",
    "cancha de barrio",
    "atardecer"
   ]
  },
  {
   "es": "Hinchas con banderas de colores genéricos gritando desde la tribuna de madera",
   "significado": "Aficionados animando en estadio popular con banderas improvisadas",
   "dibujable": "Gente en tribuna de madera agitando banderas de colores vivos, bocas abiertas gritando, sol de mediodía",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "fútbol",
    "hinchas",
    "tribuna"
   ]
  },
  {
   "es": "Celebración en la esquina después del gol con abrazos y gritos",
   "significado": "Explosión de alegría espontánea en la calle tras anotar",
   "dibujable": "Grupo de hombres abrazándose y saltando en esquina de barrio, banderas en el aire, tarde soleada",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "fútbol",
    "celebración",
    "calle"
   ]
  },
  {
   "es": "Cancha de béisbol de barrio con muchachos bateando bajo el sol",
   "significado": "Partido informal de béisbol en terreno polvoriento",
   "dibujable": "Jóvenes con bate de madera en campo de tierra, guantes viejos, sol fuerte de mediodía, casas al fondo",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "béisbol",
    "cancha de barrio",
    "sol"
   ]
  },
  {
   "es": "Viejo enseñando a un niño a lanzar la bola en el parque",
   "significado": "Transmisión generacional del béisbol en espacio público",
   "dibujable": "Hombre mayor guiando la mano de un niño con guante, parque con árboles, tarde cálida",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "béisbol",
    "enseñanza",
    "parque"
   ]
  },
  {
   "es": "Ring improvisado de boxeo en el patio de una casa con vecinos mirando",
   "significado": "Pelea amateur en espacio doméstico con público de barrio",
   "dibujable": "Dos jóvenes con guantes en cuadrilátero de cuerdas, vecinos sentados alrededor, patio de casa, noche con bombillos",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "boxeo",
    "patio",
    "vecinos"
   ]
  },
  {
   "es": "Mesa de dominó en la esquina con cuatro tipos discutiendo la jugada",
   "significado": "Partida de dominó callejera como deporte de esquina",
   "dibujable": "Cuatro hombres alrededor de mesa baja con fichas, gestos intensos, esquina de barrio, tarde",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "dominó",
    "esquina",
    "discusión"
   ]
  },
  {
   "es": "Picó sonando fuerte mientras se juega dominó en la misma esquina",
   "significado": "Ambiente de esquina donde el sonido y el dominó se mezclan",
   "dibujable": "Mesa de dominó al lado de un parlante grande, gente alrededor, luces de colores, noche de barrio",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "picó",
    "dominó",
    "esquina"
   ]
  },
  {
   "es": "Tribuna llena de gente con pañuelos de colores ondeando",
   "significado": "Afición animando con pañuelos en partido de fútbol",
   "dibujable": "Masa de hinchas en gradería agitando pañuelos de colores, estadio simple, tarde soleada",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "fútbol",
    "tribuna",
    "pañuelos"
   ]
  },
  {
   "es": "Gol de chilena en cancha de barrio y todos corriendo a abrazar",
   "significado": "Jugada espectacular y celebración colectiva inmediata",
   "dibujable": "Jugador en el aire haciendo chilena, compañeros corriendo a abrazarlo, cancha de tierra, atardecer",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "fútbol",
    "chilena",
    "celebración"
   ]
  },
  {
   "es": "Niños con guantes de boxeo en un patio practicando golpes",
   "significado": "Entrenamiento informal de boxeo entre muchachos",
   "dibujable": "Dos niños con guantes grandes golpeando un saco improvisado, patio de casa, mañana clara",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "boxeo",
    "niños",
    "patio"
   ]
  },
  {
   "es": "Partido de fútbol bajo la lluvia con el balón lleno de lodo",
   "significado": "Juego que no se detiene por el clima típico de la zona",
   "dibujable": "Jugadores embarrados persiguiendo balón lodoso, cancha inundada, lluvia, casas al fondo",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "fútbol",
    "lluvia",
    "lodo"
   ]
  },
  {
   "es": "Hinchas cantando a coro desde la curva del estadio",
   "significado": "Canto colectivo de la afición en la curva",
   "dibujable": "Grupo denso de hinchas con banderas en curva de estadio, bocas abiertas, luces de noche",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "fútbol",
    "canto",
    "curva"
   ]
  },
  {
   "es": "Mesa de dominó bajo un toldo improvisado en la esquina",
   "significado": "Partida protegida del sol en espacio público",
   "dibujable": "Cuatro jugadores bajo toldo de tela, mesa con fichas, esquina soleada, vecinos mirando",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "dominó",
    "toldo",
    "esquina"
   ]
  },
  {
   "es": "Bateador conectando un jonrón en cancha de tierra",
   "significado": "Hit poderoso en partido informal de béisbol",
   "dibujable": "Jugador girando el bate, bola en el aire, campo polvoriento, compañeros celebrando, sol de tarde",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "béisbol",
    "jonrón",
    "cancha"
   ]
  },
  {
   "es": "Boxeador joven entrenando sombra frente a un espejo roto",
   "significado": "Práctica solitaria de boxeo en condiciones modestas",
   "dibujable": "Joven lanzando golpes frente a espejo agrietado, cuarto sencillo, luz de ventana, mañana",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "boxeo",
    "sombra",
    "entrenamiento"
   ]
  },
  {
   "es": "Gente subiendo a la tribuna de madera con banderas enrolladas",
   "significado": "Llegada de hinchas al estadio antes del partido",
   "dibujable": "Personas caminando por gradas de madera con banderas enrolladas, estadio vacío, tarde",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "fútbol",
    "tribuna",
    "llegada"
   ]
  },
  {
   "es": "Celebración de victoria con baile en la esquina del barrio",
   "significado": "Fiesta espontánea tras un triunfo deportivo",
   "dibujable": "Grupo bailando y abrazándose en esquina, banderas, luces de picó, noche",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "celebración",
    "baile",
    "esquina"
   ]
  },
  {
   "es": "Partido de fútbol con el arco hecho de dos piedras y una cuerda",
   "significado": "Portería improvisada en juego callejero",
   "dibujable": "Niños jugando con arco de piedras y cuerda, calle de barrio, sol de mañana",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "fútbol",
    "arco improvisado",
    "calle"
   ]
  },
  {
   "es": "Cuatro viejos jugando dominó con la radio de fondo",
   "significado": "Partida tranquila de dominó con música de fondo",
   "dibujable": "Hombres mayores concentrados en fichas, radio pequeña al lado, portal de casa, tarde",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "dominó",
    "viejos",
    "radio"
   ]
  },
  {
   "es": "Hinchas con caras pintadas de colores genéricos en la tribuna",
   "significado": "Afición maquillada para animar al equipo del barrio",
   "dibujable": "Rostros pintados de azul y blanco en gradería, banderas, estadio de día",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "fútbol",
    "caras pintadas",
    "tribuna"
   ]
  },
  {
   "es": "Lanzador de béisbol ensayando en el parque al amanecer",
   "significado": "Práctica temprana de pitcheo en espacio público",
   "dibujable": "Joven lanzando bola en parque vacío, luz de amanecer, árboles, guante en la mano",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "béisbol",
    "lanzador",
    "amanecer"
   ]
  },
  {
   "es": "Pelea de boxeo amateur con público apretado alrededor del ring",
   "significado": "Combate de barrio con afición cercana",
   "dibujable": "Dos boxeadores en ring pequeño, público apretado, bombillos colgando, noche",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "boxeo",
    "público",
    "ring"
   ]
  },
  {
   "es": "Grito de gol que se escucha desde varias cuadras",
   "significado": "Celebración tan fuerte que se propaga por el barrio",
   "dibujable": "Hombres gritando con los brazos alzados en esquina, vecinos asomados, tarde",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "fútbol",
    "grito",
    "barrio"
   ]
  },
  {
   "es": "Cancha de fútbol frente al mar con el viento moviendo el balón",
   "significado": "Partido improvisado cerca de la costa",
   "dibujable": "Jugadores en cancha de arena y tierra, mar al fondo, viento, atardecer",
   "zona": "Cartagena",
   "uso": "alto",
   "tags": [
    "fútbol",
    "mar",
    "viento"
   ]
  },
  {
   "es": "Mesa de dominó en el portal de una casa colonial",
   "significado": "Partida de dominó en ambiente típico de la ciudad amurallada",
   "dibujable": "Cuatro hombres jugando dominó en portal con columnas, balcones al fondo, tarde",
   "zona": "Cartagena",
   "uso": "alto",
   "tags": [
    "dominó",
    "portal",
    "colonial"
   ]
  },
  {
   "es": "Niños bateando en una plazoleta con casas de colores al fondo",
   "significado": "Béisbol callejero en espacio público de barrio",
   "dibujable": "Muchachos con bate en plazoleta, casas coloridas, sol de mediodía",
   "zona": "Cartagena",
   "uso": "medio",
   "tags": [
    "béisbol",
    "plazoleta",
    "casas"
   ]
  },
  {
   "es": "Boxeador entrenando en la azotea con vista a techos de teja",
   "significado": "Preparación física en espacio elevado típico",
   "dibujable": "Joven golpeando saco en azotea, techos de teja alrededor, cielo azul, mañana",
   "zona": "Cartagena",
   "uso": "medio",
   "tags": [
    "boxeo",
    "azotea",
    "techos"
   ]
  },
  {
   "es": "Partido de fútbol en cancha de barrio con la sierra al fondo",
   "significado": "Juego con paisaje de montaña característica",
   "dibujable": "Jugadores en cancha de tierra, sierra nevada al fondo, sol de tarde",
   "zona": "Santa Marta",
   "uso": "alto",
   "tags": [
    "fútbol",
    "sierra",
    "cancha"
   ]
  },
  {
   "es": "Dominó bajo un árbol de mango en la esquina",
   "significado": "Partida a la sombra natural en barrio",
   "dibujable": "Cuatro jugadores bajo árbol frondoso, mesa con fichas, esquina de barrio, tarde",
   "zona": "Santa Marta",
   "uso": "alto",
   "tags": [
    "dominó",
    "árbol",
    "esquina"
   ]
  },
  {
   "es": "Muchachos jugando béisbol cerca de la playa con el viento salado",
   "significado": "Partido informal en zona costera",
   "dibujable": "Jóvenes con bate y guante, playa y olas al fondo, viento, sol fuerte",
   "zona": "Santa Marta",
   "uso": "medio",
   "tags": [
    "béisbol",
    "playa",
    "viento"
   ]
  },
  {
   "es": "Hinchas con banderas subiendo la loma hacia el estadio",
   "significado": "Llegada de afición a estadio en terreno inclinado",
   "dibujable": "Gente con banderas caminando por calle empinada, estadio al fondo, tarde",
   "zona": "Santa Marta",
   "uso": "medio",
   "tags": [
    "fútbol",
    "hinchas",
    "loma"
   ]
  },
  {
   "es": "Partido de fútbol en terreno arenoso con el desierto al fondo",
   "significado": "Juego en paisaje árido característico",
   "dibujable": "Jugadores en campo de arena, paisaje desértico, sol intenso, cielo claro",
   "zona": "La Guajira",
   "uso": "medio",
   "tags": [
    "fútbol",
    "desierto",
    "arena"
   ]
  },
  {
   "es": "Mesa de dominó a la sombra de una enramada",
   "significado": "Partida protegida del sol en estructura tradicional",
   "dibujable": "Cuatro hombres bajo enramada de palma, mesa con fichas, paisaje árido, tarde",
   "zona": "La Guajira",
   "uso": "medio",
   "tags": [
    "dominó",
    "enramada",
    "sombra"
   ]
  },
  {
   "es": "Niños corriendo detrás de un balón cerca de una casa de yotojoro",
   "significado": "Fútbol infantil en entorno wayuu",
   "dibujable": "Niños persiguiendo balón, casa de yotojoro al fondo, sol fuerte, paisaje seco",
   "zona": "La Guajira",
   "uso": "medio",
   "tags": [
    "fútbol",
    "niños",
    "yotojoro"
   ]
  },
  {
   "es": "Cancha de fútbol en la sabana con ganado mirando desde lejos",
   "significado": "Partido en zona rural de sabana",
   "dibujable": "Jugadores en cancha de pasto seco, vacas al fondo, cielo amplio, tarde",
   "zona": "Sucre/Córdoba",
   "uso": "alto",
   "tags": [
    "fútbol",
    "sabana",
    "ganado"
   ]
  },
  {
   "es": "Dominó en el corredor de una casa de pueblo con el calor de la siesta",
   "significado": "Partida en hora de descanso típica",
   "dibujable": "Hombres jugando dominó en corredor fresco, hamacas al fondo, pueblo, mediodía",
   "zona": "Sucre/Córdoba",
   "uso": "alto",
   "tags": [
    "dominó",
    "corredor",
    "siesta"
   ]
  },
  {
   "es": "Boxeo amateur en un salón de pueblo con sillas plásticas alrededor",
   "significado": "Combate local con público sentado",
   "dibujable": "Dos boxeadores en ring improvisado, sillas plásticas, salón sencillo, noche",
   "zona": "Sucre/Córdoba",
   "uso": "medio",
   "tags": [
    "boxeo",
    "pueblo",
    "sillas"
   ]
  },
  {
   "es": "Partido de fútbol en Puerto Colombia con el faro al fondo",
   "significado": "Juego en zona costera del Atlántico",
   "dibujable": "Jugadores en cancha de tierra, faro al fondo, mar cercano, atardecer",
   "zona": "Atlántico fuera de la capital",
   "uso": "medio",
   "tags": [
    "fútbol",
    "faro",
    "Puerto Colombia"
   ]
  },
  {
   "es": "Mesa de dominó en la plaza de Sabanalarga bajo los árboles",
   "significado": "Partida pública en plaza de municipio",
   "dibujable": "Cuatro jugadores bajo árboles de la plaza, mesa con fichas, gente pasando, tarde",
   "zona": "Atlántico fuera de la capital",
   "uso": "alto",
   "tags": [
    "dominó",
    "plaza",
    "Sabanalarga"
   ]
  }
 ],
 "comida_bebida": [
  {
   "es": "Puesto de arepa de huevo en la esquina al amanecer con el aceite hirviendo y el humo subiendo",
   "significado": "Vendedora callejera preparando arepas de huevo recién hechas en la mañana",
   "dibujable": "Mujer costeña frente a fogón portátil, arepas doradas saliendo del aceite, vapor y humo, calle vacía al amanecer",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "arepa de huevo",
    "puesto",
    "mañana"
   ]
  },
  {
   "es": "Carimañolas rellenas saliendo del aceite en el carrito del centro",
   "significado": "Carimañolas de yuca fritas servidas calientes en puesto callejero",
   "dibujable": "Carrito metálico con carimañolas doradas escurriendo, aceite burbujeante, cliente esperando en acera soleada",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "carimañola",
    "fritura",
    "calle"
   ]
  },
  {
   "es": "Mesa de sancocho de pescado con yuca y plátano verde al mediodía",
   "significado": "Plato de sancocho costeño servido en casa o restaurante popular",
   "dibujable": "Olla grande humeante, plato profundo con pescado, yuca y plátano, vapor subiendo, mesa de madera simple",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "sancocho",
    "pescado",
    "almuerzo"
   ]
  },
  {
   "es": "Butifarras asadas en parrilla de carbón en la tienda del barrio",
   "significado": "Butifarras soledeñas asadas y servidas con pan o limón",
   "dibujable": "Parrilla con butifarras doradas y jugosas, humo de carbón, mano cortando una, fondo de tienda sencilla",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "butifarra",
    "parrilla",
    "tienda"
   ]
  },
  {
   "es": "Mote de queso con suero y ají en plato hondo de barro",
   "significado": "Sopa tradicional de ñame con queso costeño derretido",
   "dibujable": "Plato de barro con mote espeso, queso blanco derretido, cucharada levantando vapor, mesa rústica",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "mote de queso",
    "sopa",
    "tradicional"
   ]
  },
  {
   "es": "Pescado frito entero en bandeja con patacones y limón",
   "significado": "Pescado fresco frito servido completo en puesto o restaurante",
   "dibujable": "Pescado dorado crujiente en bandeja metálica, patacones al lado, rodajas de limón, vapor residual",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "pescado frito",
    "patacón",
    "bandeja"
   ]
  },
  {
   "es": "Patacones aplastados saliendo del sartén con sal gruesa",
   "significado": "Plátanos verdes fritos y aplastados listos para comer",
   "dibujable": "Sartén humeante, patacones redondos dorados, mano espolvoreando sal, cocina sencilla de barrio",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "patacón",
    "fritura",
    "cocina"
   ]
  },
  {
   "es": "Bollo limpio envuelto en hoja de plátano sobre mesa de madera",
   "significado": "Bollo de maíz cocido envuelto en hoja, típico desayuno o acompañante",
   "dibujable": "Bollos cilíndricos envueltos en hojas verdes, vapor saliendo al abrir uno, mesa rústica al sol",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "bollo",
    "maíz",
    "hoja"
   ]
  },
  {
   "es": "Enyucado recién horneado cortado en porciones en bandeja",
   "significado": "Dulce de yuca rallada con coco y anís, típico de la Costa",
   "dibujable": "Bandeja con enyucado dorado y esponjoso, rebanadas cortadas, textura visible de yuca y coco",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "enyucado",
    "dulce",
    "yuca"
   ]
  },
  {
   "es": "Vaso de jugo de corozo fresco con hielo en la tienda",
   "significado": "Bebida refrescante hecha de fruta de corozo, muy común en la Costa",
   "dibujable": "Vaso transparente con jugo rojo intenso y hielo, gotas de condensación, mostrador de tienda",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "jugo de corozo",
    "refresco",
    "tienda"
   ]
  },
  {
   "es": "Raspao de colores en carrito de la esquina al atardecer",
   "significado": "Hielo raspado con jarabes de frutas servido en puesto callejero",
   "dibujable": "Carrito con bloque de hielo, raspadura cayendo en vaso, jarabes de colores, luz dorada de tarde",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "raspao",
    "hielo",
    "calle"
   ]
  },
  {
   "es": "Cerveza fría en botella sudando sobre mesa de tienda",
   "significado": "Cerveza bien fría servida en tienda de barrio, sin marca visible",
   "dibujable": "Botella de cerveza con condensación, vaso al lado, mesa de madera, interior de tienda sencilla",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "cerveza",
    "tienda",
    "fría"
   ]
  },
  {
   "es": "Arepa de huevo abierta mostrando el huevo corriendo",
   "significado": "Arepa frita rellena de huevo, servida caliente",
   "dibujable": "Arepa dorada partida por la mitad, yema de huevo visible, aceite residual, mano sosteniéndola",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "arepa de huevo",
    "detalle",
    "caliente"
   ]
  },
  {
   "es": "Cocina de barrio con olla de sancocho y vapor llenando el espacio",
   "significado": "Preparación casera de sancocho en cocina popular",
   "dibujable": "Olla grande sobre fogón, vapor denso, utensilios de madera, luz de ventana en cocina sencilla",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "sancocho",
    "cocina",
    "vapor"
   ]
  },
  {
   "es": "Mesa familiar con mote de queso, suero y ají al lado",
   "significado": "Comida típica costeña servida en casa",
   "dibujable": "Platos de mote, jarra de suero blanco, ají rojo, mesa de madera, ambiente doméstico cálido",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "mote de queso",
    "suero",
    "mesa"
   ]
  },
  {
   "es": "Puesto de carimañolas y empanadas juntos en la mañana",
   "significado": "Venta callejera de frituras típicas al empezar el día",
   "dibujable": "Carrito con carimañolas y empanadas doradas, aceite hirviendo, gente comprando en acera",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "carimañola",
    "empanada",
    "mañana"
   ]
  },
  {
   "es": "Butifarra cortada en rodajas con limón y pan",
   "significado": "Forma habitual de servir la butifarra asada",
   "dibujable": "Tabla de madera con butifarra en rodajas, limón partido, pan al lado, humo residual",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "butifarra",
    "corte",
    "limón"
   ]
  },
  {
   "es": "Patacones con suero y queso rallado encima",
   "significado": "Acompañamiento típico de patacones con productos lácteos costeños",
   "dibujable": "Plato con patacones, suero blanco espeso, queso rallado, textura visible, luz natural",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "patacón",
    "suero",
    "queso"
   ]
  },
  {
   "es": "Bollo de yuca envuelto y cortado mostrando la textura",
   "significado": "Bollo de yuca cocido, común en desayunos costeños",
   "dibujable": "Bollo abierto en rodajas, textura densa de yuca, hoja de plátano al lado, mesa simple",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "bollo",
    "yuca",
    "textura"
   ]
  },
  {
   "es": "Vaso de chicha de maíz fresco en la cocina",
   "significado": "Bebida fermentada o fresca de maíz, tradicional en la región",
   "dibujable": "Vaso con chicha espesa y clara, granos de maíz visibles, cocina sencilla, luz de mañana",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "chicha",
    "maíz",
    "bebida"
   ]
  },
  {
   "es": "Pescado frito en puesto de playa con vista al río",
   "significado": "Pescado fresco frito servido cerca del agua",
   "dibujable": "Puesto improvisado, pescado dorado en bandeja, río al fondo, sol de mediodía, humo ligero",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "pescado frito",
    "río",
    "puesto"
   ]
  },
  {
   "es": "Enyucado en porciones con café de olla al lado",
   "significado": "Dulce de yuca acompañado de café tradicional",
   "dibujable": "Porciones de enyucado dorado, taza de café oscuro, mesa de madera, vapor del café",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "enyucado",
    "café",
    "merienda"
   ]
  },
  {
   "es": "Jugo de corozo en botella casera sobre mostrador",
   "significado": "Jugo de corozo preparado y vendido en tienda de barrio",
   "dibujable": "Botella de vidrio con líquido rojo intenso, gotas exteriores, mostrador de tienda, luz natural",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "jugo de corozo",
    "botella",
    "tienda"
   ]
  },
  {
   "es": "Raspao servido con leche condensada encima",
   "significado": "Versión popular del raspao con leche condensada",
   "dibujable": "Vaso de hielo raspado, chorro de leche condensada cayendo, colores de jarabe, carrito al fondo",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "raspao",
    "leche",
    "calle"
   ]
  },
  {
   "es": "Arepa de huevo en puesto de Getsemaní al mediodía",
   "significado": "Arepa de huevo vendida en zona histórica de Cartagena",
   "dibujable": "Puesto callejero con arepas saliendo del aceite, calles empedradas, sol fuerte, gente pasando",
   "zona": "Cartagena",
   "uso": "alto",
   "tags": [
    "arepa de huevo",
    "Getsemaní",
    "puesto"
   ]
  },
  {
   "es": "Cazuela de mariscos humeante en mesa de restaurante popular",
   "significado": "Plato de mariscos en salsa espesa, típico de la zona costera",
   "dibujable": "Cazuela de barro con mariscos y salsa, vapor denso, mesa rústica, ambiente de puerto",
   "zona": "Cartagena",
   "uso": "alto",
   "tags": [
    "cazuela",
    "mariscos",
    "vapor"
   ]
  },
  {
   "es": "Patacones con pescado frito en bandeja frente al mar",
   "significado": "Comida de playa típica cartagenera",
   "dibujable": "Bandeja con pescado y patacones, fondo de mar y cielo azul, sol de tarde, mesa improvisada",
   "zona": "Cartagena",
   "uso": "alto",
   "tags": [
    "pescado frito",
    "patacón",
    "playa"
   ]
  },
  {
   "es": "Mote de queso servido en olla de barro en cocina de casa",
   "significado": "Preparación casera del mote en la zona samaria",
   "dibujable": "Olla de barro con mote espeso, cuchara de madera, cocina sencilla, luz de ventana",
   "zona": "Santa Marta",
   "uso": "alto",
   "tags": [
    "mote de queso",
    "olla",
    "casa"
   ]
  },
  {
   "es": "Pescado frito con arroz de coco en mesa de playa",
   "significado": "Combinación típica de pescado y arroz de coco",
   "dibujable": "Plato con pescado dorado y arroz blanco con coco, mesa de madera, mar al fondo",
   "zona": "Santa Marta",
   "uso": "alto",
   "tags": [
    "pescado frito",
    "arroz de coco",
    "playa"
   ]
  },
  {
   "es": "Chivo asado en parrilla con yuca al lado en corral abierto",
   "significado": "Carne de chivo preparada al estilo wayuu o costeño de La Guajira",
   "dibujable": "Parrilla con carne de chivo, yuca cocida, paisaje árido, fuego y humo bajo cielo abierto",
   "zona": "La Guajira",
   "uso": "alto",
   "tags": [
    "chivo",
    "parrilla",
    "Guajira"
   ]
  },
  {
   "es": "Suero y queso costeño en plato de barro sobre mesa baja",
   "significado": "Productos lácteos típicos servidos de forma tradicional",
   "dibujable": "Plato de barro con suero espeso y queso blanco, mesa baja, ambiente seco y luminoso",
   "zona": "La Guajira",
   "uso": "alto",
   "tags": [
    "suero",
    "queso",
    "tradicional"
   ]
  },
  {
   "es": "Butifarra soledeña asada en fiesta de pueblo",
   "significado": "Butifarra típica de Soledad y zona de Sucre, servida en eventos",
   "dibujable": "Parrilla comunitaria con butifarras, gente alrededor, humo, ambiente de plaza de pueblo",
   "zona": "Sucre/Córdoba",
   "uso": "alto",
   "tags": [
    "butifarra",
    "fiesta",
    "pueblo"
   ]
  },
  {
   "es": "Sancocho de gallina en olla grande para compartir",
   "significado": "Sancocho de gallina preparado en cantidad para familia o vecinos",
   "dibujable": "Olla enorme sobre fogón de leña, vapor, platos listos alrededor, patio rural",
   "zona": "Sucre/Córdoba",
   "uso": "alto",
   "tags": [
    "sancocho",
    "gallina",
    "compartir"
   ]
  },
  {
   "es": "Bollo de maíz cocido en hoja sobre fogón de leña",
   "significado": "Bollo preparado de forma tradicional en zona sabanera",
   "dibujable": "Fogón de leña, bollos envueltos en hojas, vapor, cocina rústica de campo",
   "zona": "Sucre/Córdoba",
   "uso": "alto",
   "tags": [
    "bollo",
    "leña",
    "campo"
   ]
  },
  {
   "es": "Arepa de huevo en puesto de Puerto Colombia cerca del muelle",
   "significado": "Arepa de huevo vendida en zona costera del Atlántico",
   "dibujable": "Puesto simple con arepas fritas, muelle al fondo, brisa marina, sol de mañana",
   "zona": "Atlántico fuera de la capital",
   "uso": "alto",
   "tags": [
    "arepa de huevo",
    "Puerto Colombia",
    "muelle"
   ]
  },
  {
   "es": "Carimañolas en carrito de Sabanalarga al mediodía",
   "significado": "Venta de carimañolas en pueblo del Atlántico",
   "dibujable": "Carrito metálico con carimañolas doradas, calle de pueblo, sombra de árbol, cliente esperando",
   "zona": "Atlántico fuera de la capital",
   "uso": "alto",
   "tags": [
    "carimañola",
    "Sabanalarga",
    "pueblo"
   ]
  },
  {
   "es": "Mote de queso en mesa de casa en Baranoa",
   "significado": "Mote servido en ambiente familiar de pueblo del Atlántico",
   "dibujable": "Mesa de madera con platos de mote, vapor, interior de casa sencilla, luz natural",
   "zona": "Atlántico fuera de la capital",
   "uso": "alto",
   "tags": [
    "mote de queso",
    "Baranoa",
    "casa"
   ]
  },
  {
   "es": "Pescado frito y patacones en Galapa al atardecer",
   "significado": "Comida típica servida en zona rural del Atlántico",
   "dibujable": "Bandeja con pescado y patacones, patio de tierra, luz dorada de atardecer, humo ligero",
   "zona": "Atlántico fuera de la capital",
   "uso": "alto",
   "tags": [
    "pescado frito",
    "Galapa",
    "atardecer"
   ]
  },
  {
   "es": "Tienda de barrio con nevera abierta y cervezas frías adentro",
   "significado": "Escena típica de tienda costeña ofreciendo bebidas frías",
   "dibujable": "Nevera abierta con botellas frías, condensación, mostrador de tienda, luz interior tenue",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "cerveza",
    "tienda",
    "nevera"
   ]
  },
  {
   "es": "Jugo de corozo en vaso grande servido en puesto de mercado",
   "significado": "Jugo fresco de corozo vendido en mercado popular",
   "dibujable": "Vaso grande con jugo rojo, hielo, puesto de mercado, frutas alrededor, luz natural",
   "zona": "Cartagena",
   "uso": "alto",
   "tags": [
    "jugo de corozo",
    "mercado",
    "refresco"
   ]
  }
 ],
 "carnaval_musica": [
  {
   "es": "Marimonda con narizón y ropa de colores brincando entre la gente en plena Batalla de Flores",
   "significado": "Personaje tradicional del Carnaval que hace de mono burlón y baila en las calles durante el desfile principal",
   "dibujable": "Marimonda colorida saltando en avenida abarrotada de día, confeti y público alrededor, sol fuerte",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "marimonda",
    "carnaval",
    "batalla de flores"
   ]
  },
  {
   "es": "Grupo de congos con máscaras y faldas de colores marcando el paso con tambores en la Gran Parada",
   "significado": "Danza tradicional africana del Carnaval donde los congos representan guerreros y bailan en formación",
   "dibujable": "Congos en fila con máscaras y faldas moviendo cadera, tambores al fondo, calle de día",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "congo",
    "danza",
    "tambores",
    "carnaval"
   ]
  },
  {
   "es": "Garabato con su traje de colores y sombrero grande guiando la danza en una esquina del barrio",
   "significado": "Personaje del Carnaval que representa la lucha entre la vida y la muerte con su baile característico",
   "dibujable": "Garabato de pie en esquina barrial de noche, traje rayado, faroles y gente mirando",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "garabato",
    "carnaval",
    "danza"
   ]
  },
  {
   "es": "Monocuco con sábana blanca y máscara asustando a los niños en la verbena del barrio",
   "significado": "Personaje tradicional del Carnaval que camina con sábana y asusta de forma juguetona",
   "dibujable": "Monocuco blanco corriendo entre niños en calle iluminada de noche, risas y faroles",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "monocuco",
    "verbena",
    "carnaval"
   ]
  },
  {
   "es": "Picó a todo volumen en una esquina de La Arenosa con gente bailando champeta hasta el amanecer",
   "significado": "Equipo de sonido potente típico de la Costa que pone música en fiestas de barrio",
   "dibujable": "Torre de parlantes iluminada de noche, gente bailando alrededor en calle polvorienta",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "picó",
    "champeta",
    "verbena"
   ]
  },
  {
   "es": "Pareja bailando cumbia con faldas amplias y sombrero vueltiao en una fiesta de patio",
   "significado": "Baile tradicional costeño de pareja con movimientos suaves de cadera y pasos marcados",
   "dibujable": "Pareja girando en patio de casa de día, faldas ondeando, tambor y gaita al fondo",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "cumbia",
    "baile",
    "tradicional"
   ]
  },
  {
   "es": "Tamboreros tocando caja, llamador y alegre bajo un toldo en plena verbena de barrio",
   "significado": "Músicos que marcan el ritmo de las fiestas con los tres tambores tradicionales de la cumbia",
   "dibujable": "Tres hombres sentados bajo toldo tocando tambores, gente bailando alrededor de noche",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "tambores",
    "verbena",
    "cumbia"
   ]
  },
  {
   "es": "Reina del Carnaval saludando desde la carroza llena de flores y plumas en el desfile",
   "significado": "Figura central del Carnaval que representa la belleza y el orgullo de la fiesta",
   "dibujable": "Mujer con corona y traje de plumas en carroza de día, confeti y multitud",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "reina",
    "carnaval",
    "desfile"
   ]
  },
  {
   "es": "Comparsa de marimondas invadiendo la calle con saltos y gestos exagerados de día",
   "significado": "Grupo organizado de personas disfrazadas de marimonda que desfila y baila juntos",
   "dibujable": "Varias marimondas coloridas saltando en calle soleada, público riendo a los lados",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "marimonda",
    "comparsa",
    "carnaval"
   ]
  },
  {
   "es": "Niños con máscaras de mono y serpentina en la mano corriendo detrás de un picó",
   "significado": "Escena típica de los más pequeños disfrutando el Carnaval en las calles del barrio",
   "dibujable": "Niños con máscaras corriendo detrás de parlantes móviles de día, polvo y colores",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "niños",
    "picó",
    "carnaval"
   ]
  },
  {
   "es": "Gente bailando porro en círculo alrededor de un grupo de gaiteros en una fiesta de pueblo",
   "significado": "Baile colectivo tradicional de la Costa con ritmo alegre y pasos marcados en grupo",
   "dibujable": "Círculo de bailarines de día en plaza, gaiteros al centro, sol y polvo",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "porro",
    "gaita",
    "fiesta"
   ]
  },
  {
   "es": "Pareja de vallenato en una esquina con acordeón y caja tocando para la gente del barrio",
   "significado": "Músicos que interpretan el género típico de la región con acordeón, caja y guacharaca",
   "dibujable": "Dos músicos sentados en esquina de noche, acordeón brillando, vecinos escuchando",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "vallenato",
    "acordeón",
    "esquina"
   ]
  },
  {
   "es": "Verbena de barrio con luces de colores, toldos y gente bailando hasta tarde en la noche",
   "significado": "Fiesta callejera improvisada con música en vivo o picó y comida en los barrios",
   "dibujable": "Calle iluminada de noche con toldos, luces de colores y gente bailando apretada",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "verbena",
    "barrio",
    "noche"
   ]
  },
  {
   "es": "Hombre con traje de diablo y cachos bailando solo en medio de la multitud del Carnaval",
   "significado": "Disfraz tradicional que representa el lado travieso y juguetón de la fiesta",
   "dibujable": "Diablo de Carnaval bailando solo de día entre gente, cachos altos y traje rojo",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "diablo",
    "disfraz",
    "carnaval"
   ]
  },
  {
   "es": "Grupo de mujeres con faldas de cumbia girando juntas en la plaza durante la fiesta",
   "significado": "Baile colectivo femenino típico de las fiestas tradicionales de la Costa",
   "dibujable": "Mujeres con faldas amplias girando en plaza de día, movimiento y colores vivos",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "cumbia",
    "faldas",
    "plaza"
   ]
  },
  {
   "es": "Carroza de flores pasando lento entre confeti y público gritando en la avenida",
   "significado": "Vehículo decorado que desfila en la Batalla de Flores con temas del Carnaval",
   "dibujable": "Carroza cubierta de flores de día, confeti cayendo, multitud a los lados",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "carroza",
    "flores",
    "desfile"
   ]
  },
  {
   "es": "Vieja con máscara y sombrero grande repartiendo besos fingidos en la verbena",
   "significado": "Personaje cómico del Carnaval que representa a la mujer mayor bromista",
   "dibujable": "Mujer con máscara de vieja abrazando gente en calle de noche, risas alrededor",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "vieja",
    "máscara",
    "verbena"
   ]
  },
  {
   "es": "Tambor alegre sonando fuerte mientras un congo marca el paso en la esquina",
   "significado": "Momento típico de la danza del congo con el ritmo del tambor marcando el baile",
   "dibujable": "Congo bailando junto a tamborero en esquina de día, polvo levantándose",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "congo",
    "tambor",
    "danza"
   ]
  },
  {
   "es": "Gente con camisas de colores y sombreros vueltiao esperando el desfile bajo el sol",
   "significado": "Público típico del Carnaval vestido con la ropa tradicional costeña",
   "dibujable": "Multitud con sombreros vueltiao bajo sol fuerte, avenida y expectativa",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "sombrero",
    "público",
    "desfile"
   ]
  },
  {
   "es": "Picó rodando por la calle con luces y parlantes mientras la gente lo sigue bailando",
   "significado": "Escena clásica de los picós móviles que recorren los barrios en fiestas",
   "dibujable": "Parlantes sobre carro de noche, luces de colores, gente siguiendo el ritmo",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "picó",
    "móvil",
    "noche"
   ]
  },
  {
   "es": "Comparsa de congos cruzando el puente con máscaras y faldas al atardecer",
   "significado": "Grupo de danza tradicional moviéndose por la ciudad durante el Carnaval",
   "dibujable": "Congos en fila sobre puente al atardecer, máscaras y faldas moviéndose",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "congo",
    "comparsa",
    "atardecer"
   ]
  },
  {
   "es": "Niño disfrazado de marimonda pequeña imitando los saltos de los grandes",
   "significado": "Escena cotidiana de cómo los niños aprenden el Carnaval desde pequeños",
   "dibujable": "Niño con disfraz de marimonda saltando en calle de día, adultos mirando",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "niño",
    "marimonda",
    "aprendizaje"
   ]
  },
  {
   "es": "Mesa de comida típica con empanadas y jugo en una verbena de barrio de noche",
   "significado": "Parte esencial de las fiestas donde se vende y se come en la calle",
   "dibujable": "Mesa con empanadas y vasos bajo toldo de noche, gente comprando alrededor",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "comida",
    "verbena",
    "noche"
   ]
  },
  {
   "es": "Hombre con acordeón sentado en una silla de plástico tocando para los vecinos",
   "significado": "Músico de vallenato improvisado en las esquinas de los barrios",
   "dibujable": "Hombre con acordeón en silla de plástico de noche, vecinos escuchando sentados",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "vallenato",
    "esquina",
    "barrio"
   ]
  },
  {
   "es": "Picó de champeta a todo volumen en un solar de Getsemaní con gente bailando apretada",
   "significado": "Fiesta de barrio en Cartagena donde el picó pone el ritmo de la champeta",
   "dibujable": "Solar de noche con parlantes grandes, gente bailando cerca, luces bajas",
   "zona": "Cartagena",
   "uso": "alto",
   "tags": [
    "picó",
    "champeta",
    "Getsemaní"
   ]
  },
  {
   "es": "Pareja bailando champeta con pasos rápidos y cercanos en una esquina del barrio",
   "significado": "Baile urbano típico de Cartagena con movimientos de cadera marcados y cercanos",
   "dibujable": "Pareja bailando cerca de noche en calle estrecha, luces de farol y ritmo",
   "zona": "Cartagena",
   "uso": "alto",
   "tags": [
    "champeta",
    "baile",
    "barrio"
   ]
  },
  {
   "es": "Grupo de tamboreros tocando en la plaza mientras la gente marca el paso de cumbia",
   "significado": "Música tradicional en espacios públicos de Cartagena durante fiestas",
   "dibujable": "Tamboreros en plaza de día, gente bailando alrededor, sol y sombras",
   "zona": "Cartagena",
   "uso": "medio",
   "tags": [
    "tambores",
    "cumbia",
    "plaza"
   ]
  },
  {
   "es": "Verbena de barrio con luces y gente bailando porro bajo un toldo en la noche",
   "significado": "Fiesta callejera típica de Santa Marta con música en vivo o grabada",
   "dibujable": "Toldos iluminados de noche, gente bailando porro, calle de barrio",
   "zona": "Santa Marta",
   "uso": "medio",
   "tags": [
    "verbena",
    "porro",
    "noche"
   ]
  },
  {
   "es": "Pareja bailando cumbia en la playa al atardecer con el mar de fondo",
   "significado": "Escena de baile tradicional en un entorno costero de Santa Marta",
   "dibujable": "Pareja con faldas girando en playa al atardecer, olas y cielo naranja",
   "zona": "Santa Marta",
   "uso": "medio",
   "tags": [
    "cumbia",
    "playa",
    "atardecer"
   ]
  },
  {
   "es": "Hombre wayuu con sombrero y manta tocando un tambor en una fiesta de ranchería",
   "significado": "Músico indígena participando en una celebración tradicional de la región",
   "dibujable": "Hombre wayuu tocando tambor en ranchería de día, manta y paisaje seco",
   "zona": "La Guajira",
   "uso": "medio",
   "tags": [
    "wayuu",
    "tambor",
    "ranchería"
   ]
  },
  {
   "es": "Grupo bailando en círculo alrededor de un fogón durante una fiesta en el desierto",
   "significado": "Celebración colectiva típica de las comunidades de La Guajira",
   "dibujable": "Círculo de gente bailando alrededor de fogón de noche, desierto y estrellas",
   "zona": "La Guajira",
   "uso": "medio",
   "tags": [
    "fiesta",
    "fogón",
    "desierto"
   ]
  },
  {
   "es": "Gaiteros tocando porro en una plaza de pueblo de la sabana con gente bailando alrededor",
   "significado": "Música tradicional de gaita y porro típica de la región sabanera",
   "dibujable": "Gaiteros en plaza de pueblo de día, gente bailando en círculo, sol fuerte",
   "zona": "Sucre/Córdoba",
   "uso": "alto",
   "tags": [
    "gaita",
    "porro",
    "sabana"
   ]
  },
  {
   "es": "Pareja bailando porro sabanero con pasos marcados en una fiesta de patio",
   "significado": "Baile tradicional de la zona de Sucre y Córdoba con ritmo alegre y pasos firmes",
   "dibujable": "Pareja bailando en patio de casa de día, faldas y sombrero, polvo levantado",
   "zona": "Sucre/Córdoba",
   "uso": "alto",
   "tags": [
    "porro",
    "sabanero",
    "patio"
   ]
  },
  {
   "es": "Grupo de hombres con sombrero vueltiao marcando el paso del porro en la calle",
   "significado": "Escena típica de las fiestas patronales en pueblos de la sabana",
   "dibujable": "Hombres con sombrero vueltiao bailando en calle de pueblo de día, sol y polvo",
   "zona": "Sucre/Córdoba",
   "uso": "alto",
   "tags": [
    "porro",
    "sombrero",
    "pueblo"
   ]
  },
  {
   "es": "Verbena de Puerto Colombia con picó y gente bailando en la calle frente al mar",
   "significado": "Fiesta de barrio en el municipio costero cercano a Barranquilla",
   "dibujable": "Calle de Puerto Colombia de noche, parlantes, gente bailando y mar al fondo",
   "zona": "Atlántico fuera de la capital",
   "uso": "medio",
   "tags": [
    "verbena",
    "Puerto Colombia",
    "picó"
   ]
  },
  {
   "es": "Comparsa de marimondas desfilando por la calle principal de Sabanalarga en Carnaval",
   "significado": "Participación de un municipio del Atlántico en las fiestas de Carnaval",
   "dibujable": "Marimondas en calle de pueblo de día, casas de un piso y público local",
   "zona": "Atlántico fuera de la capital",
   "uso": "medio",
   "tags": [
    "marimonda",
    "Sabanalarga",
    "desfile"
   ]
  },
  {
   "es": "Tamboreros tocando en una fiesta de Baranoa bajo un toldo con gente bailando cumbia",
   "significado": "Música tradicional en un municipio del Atlántico durante fiestas locales",
   "dibujable": "Tamboreros bajo toldo de día en pueblo, gente bailando cumbia alrededor",
   "zona": "Atlántico fuera de la capital",
   "uso": "medio",
   "tags": [
    "tambores",
    "Baranoa",
    "cumbia"
   ]
  },
  {
   "es": "Gente de Galapa con disfraces simples bailando en la plaza durante la fiesta patronal",
   "significado": "Celebración local de un municipio del Atlántico con ambiente de fiesta popular",
   "dibujable": "Plaza de pueblo de día, gente con disfraces simples bailando, iglesia al fondo",
   "zona": "Atlántico fuera de la capital",
   "uso": "medio",
   "tags": [
    "fiesta patronal",
    "Galapa",
    "plaza"
   ]
  },
  {
   "es": "Marimonda y congo bailando juntos en la misma esquina durante la noche de Carnaval",
   "significado": "Encuentro espontáneo de dos personajes tradicionales en la fiesta",
   "dibujable": "Marimonda y congo bailando frente a frente de noche, luces de colores y gente",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "marimonda",
    "congo",
    "noche"
   ]
  },
  {
   "es": "Niños con serpentinas y máscaras esperando el paso de la carroza bajo el sol del mediodía",
   "significado": "Escena típica de la anticipación del público infantil en el desfile",
   "dibujable": "Niños con máscaras y serpentinas en acera de día, sol fuerte y expectativa",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "niños",
    "serpentinas",
    "desfile"
   ]
  }
 ],
 "oficios_cotidiano": [
  {
   "es": "Tendero de barrio con delantal y libreta de fiado en la esquina de la tienda",
   "significado": "Dueño de tienda de barrio que anota las deudas de los vecinos",
   "dibujable": "Hombre mayor detrás del mostrador, delantal, libreta abierta, cajas de víveres, ventilador de techo, luz de tarde",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "tendero",
    "barrio",
    "fiado"
   ]
  },
  {
   "es": "Mototaxista esperando pasajero bajo el sombra de un árbol en la calle",
   "significado": "Conductor de moto que transporta personas por el barrio",
   "dibujable": "Hombre en moto estacionada, casco en el manubrio, sombra de árbol, calle de barrio, calor de mediodía",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "mototaxista",
    "calle",
    "espera"
   ]
  },
  {
   "es": "Vendedor de fruta en carreta empujando por la acera con mango y papaya",
   "significado": "Vendedor ambulante que ofrece frutas frescas en carreta de madera",
   "dibujable": "Hombre empujando carreta de madera llena de frutas, sombrero, acera de barrio, sol de mañana",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "vendedor",
    "fruta",
    "carreta"
   ]
  },
  {
   "es": "Pescador con atarraya al amanecer en el borde de la ciénaga",
   "significado": "Pescador que lanza red circular en aguas tranquilas de ciénaga",
   "dibujable": "Hombre lanzando atarraya, agua en espejo, cielo rosado de amanecer, vegetación de ciénaga",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "pescador",
    "atarraya",
    "ciénaga"
   ]
  },
  {
   "es": "Abuela en mecedora bajo el ventilador con radio prendida",
   "significado": "Anciana descansando en silla mecedora escuchando radio en la casa",
   "dibujable": "Mujer mayor en mecedora de madera, ventilador girando, radio antigua, sala sencilla, tarde calmada",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "abuela",
    "mecedora",
    "radio"
   ]
  },
  {
   "es": "Peluquero de esquina con silla y espejo cortando cabello en la calle",
   "significado": "Barbero que atiende al aire libre en la esquina del barrio",
   "dibujable": "Hombre con tijeras y peine, cliente sentado, espejo colgado, silla de madera, sombra de toldo",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "peluquero",
    "esquina",
    "calle"
   ]
  },
  {
   "es": "Partida de dominó en la acera con vecinos sentados en banquitos",
   "significado": "Grupo de hombres jugando dominó en la calle del barrio",
   "dibujable": "Cuatro hombres alrededor de mesa baja, fichas de dominó, banquitos de madera, farol de calle, anochecer",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "domino",
    "acera",
    "vecinos"
   ]
  },
  {
   "es": "Lavandera tendiendo ropa en el patio con jabón y balde",
   "significado": "Mujer que lava ropa a mano y la cuelga al sol",
   "dibujable": "Mujer inclinada sobre balde, ropa tendida en cuerdas, patio de tierra, sol de mediodía, jabón en mano",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "lavandera",
    "patio",
    "ropa"
   ]
  },
  {
   "es": "Niños jugando fútbol descalzos en la cancha de tierra del barrio",
   "significado": "Grupo de niños jugando balón en espacio abierto del vecindario",
   "dibujable": "Niños corriendo detrás de balón, cancha de tierra, casas de fondo, tarde soleada, polvo levantado",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "niños",
    "futbol",
    "barrio"
   ]
  },
  {
   "es": "Vendedor de raspao con carrito de hielo y jarabes de colores",
   "significado": "Ambulante que vende hielo raspado con jarabes dulces",
   "dibujable": "Hombre con carrito de metal, bloque de hielo, botellas de jarabe, clientes alrededor, sol de tarde",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "raspao",
    "vendedor",
    "hielo"
   ]
  },
  {
   "es": "Señora vendiendo arepas de huevo en fogón de leña en la esquina",
   "significado": "Mujer que prepara y vende arepas rellenas en fogón callejero",
   "dibujable": "Mujer frente a fogón de leña, arepas doradas, sartén humeante, esquina de barrio, mañana temprana",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "arepa",
    "fogon",
    "vendedora"
   ]
  },
  {
   "es": "Hombre empujando carretilla de madera con carga de plátanos",
   "significado": "Cargador que transporta mercancía en carretilla por las calles",
   "dibujable": "Hombre con carretilla cargada de plátanos, sudor en la frente, calle empedrada, sol fuerte de mediodía",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "carretilla",
    "carga",
    "platanos"
   ]
  },
  {
   "es": "Familia reunida en el patio bajo toldo de zinc comiendo sancocho",
   "significado": "Grupo familiar compartiendo comida típica en el patio de la casa",
   "dibujable": "Mesa improvisada, olla grande, personas sentadas, toldo de zinc, patio de tierra, luz de atardecer",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "familia",
    "patio",
    "sancocho"
   ]
  },
  {
   "es": "Joven con sombrero vueltiao sentado en el umbral de la puerta",
   "significado": "Hombre joven descansando en la entrada de la casa con sombrero típico",
   "dibujable": "Joven sentado en umbral, sombrero vueltiao, camisa abierta, casa sencilla, sombra de tarde",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "sombrero",
    "umbral",
    "descanso"
   ]
  },
  {
   "es": "Mujer barriendo la acera frente a su casa al amanecer",
   "significado": "Vecina que limpia la calle delante de su vivienda temprano",
   "dibujable": "Mujer con escoba de palma, acera mojada, casa de fondo, cielo claro de madrugada, balde al lado",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "barrer",
    "acera",
    "amanecer"
   ]
  },
  {
   "es": "Grupo de vecinos en el andén conversando al fresco de la noche",
   "significado": "Personas del barrio reunidas en la acera para charlar después del calor",
   "dibujable": "Varias personas sentadas en sillas plásticas, andén iluminado por farol, noche cálida, casas alrededor",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "vecinos",
    "anden",
    "noche"
   ]
  },
  {
   "es": "Pescador reparando su atarraya sentado en el muelle de madera",
   "significado": "Hombre que cose y arregla su red de pesca en el muelle",
   "dibujable": "Hombre sentado en muelle, atarraya extendida, aguja e hilo, agua quieta, luz de tarde",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "pescador",
    "atarraya",
    "muelle"
   ]
  },
  {
   "es": "Niña con canasta de mango maduro caminando por el barrio",
   "significado": "Niña que lleva frutas recién recolectadas en canasta de fibra",
   "dibujable": "Niña pequeña con canasta de mango, calle de tierra, casas coloridas, sol de mañana, vestido sencillo",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "niña",
    "mango",
    "canasta"
   ]
  },
  {
   "es": "Hombre tomando tinto en la puerta de la tienda al amanecer",
   "significado": "Vecino que toma café negro temprano frente a la tienda del barrio",
   "dibujable": "Hombre de pie con taza de tinto, puerta de tienda abierta, luz de madrugada, vapor subiendo",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "tinto",
    "tienda",
    "amanecer"
   ]
  },
  {
   "es": "Mujer planchando ropa con plancha de carbón en el patio",
   "significado": "Ama de casa que plancha con plancha antigua de carbón",
   "dibujable": "Mujer con plancha de carbón, tabla de planchar, ropa blanca, patio sombreado, humo fino",
   "zona": "Barranquilla",
   "uso": "bajo",
   "tags": [
    "plancha",
    "carbon",
    "patio"
   ]
  },
  {
   "es": "Vendedor de empanadas con canasta y fogón improvisado en la esquina",
   "significado": "Ambulante que vende empanadas fritas en la calle",
   "dibujable": "Hombre con canasta de empanadas, sartén sobre fogón, esquina de barrio, clientes cerca, tarde",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "empanada",
    "vendedor",
    "esquina"
   ]
  },
  {
   "es": "Abuelo con radio de pilas escuchando noticias en el andén",
   "significado": "Anciano que oye la radio portátil sentado en la acera",
   "dibujable": "Hombre mayor en silla, radio de pilas en el regazo, andén, casas de fondo, luz de atardecer",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "abuelo",
    "radio",
    "anden"
   ]
  },
  {
   "es": "Muchacho cargando nevera de gaseosa en carretilla por el barrio",
   "significado": "Joven que reparte bebidas frías en nevera móvil",
   "dibujable": "Joven empujando carretilla con nevera, botellas visibles, calle de barrio, sol intenso, sudor",
   "zona": "Barranquilla",
   "uso": "medio",
   "tags": [
    "nevera",
    "carretilla",
    "bebidas"
   ]
  },
  {
   "es": "Familia viendo la lluvia desde el umbral de la casa",
   "significado": "Grupo familiar contemplando el aguacero desde la puerta",
   "dibujable": "Personas de pie en el umbral, lluvia cayendo en la calle, techo goteando, luz gris de tarde",
   "zona": "Barranquilla",
   "uso": "alto",
   "tags": [
    "familia",
    "lluvia",
    "umbral"
   ]
  },
  {
   "es": "Pescador de caña en el muro del malecón al atardecer",
   "significado": "Hombre que pesca con caña desde el muro frente al mar",
   "dibujable": "Hombre con caña de pescar, muro de piedra, mar al fondo, cielo naranja de atardecer, sombrero",
   "zona": "Cartagena",
   "uso": "alto",
   "tags": [
    "pescador",
    "malecon",
    "atardecer"
   ]
  },
  {
   "es": "Vendedora de frutas en carreta cerca de la muralla",
   "significado": "Mujer que vende frutas desde carreta en zona histórica",
   "dibujable": "Mujer con carreta de frutas coloridas, muralla de fondo, sombrero, sol de mañana, turistas lejanos",
   "zona": "Cartagena",
   "uso": "alto",
   "tags": [
    "vendedora",
    "fruta",
    "muralla"
   ]
  },
  {
   "es": "Niños jugando en la playa con redes improvisadas",
   "significado": "Grupo de niños capturando peces pequeños en la orilla",
   "dibujable": "Niños con redes de tela, orilla de playa, olas suaves, sol brillante, arena mojada",
   "zona": "Cartagena",
   "uso": "medio",
   "tags": [
    "niños",
    "playa",
    "redes"
   ]
  },
  {
   "es": "Pescador arreglando redes en la playa al amanecer",
   "significado": "Hombre que repara sus redes de pesca en la arena",
   "dibujable": "Hombre sentado en arena, redes extendidas, botes al fondo, cielo rosado de amanecer, mar calmado",
   "zona": "Santa Marta",
   "uso": "alto",
   "tags": [
    "pescador",
    "redes",
    "playa"
   ]
  },
  {
   "es": "Vendedor de cocos fríos con machete en la orilla",
   "significado": "Ambulante que abre y vende cocos frescos en la playa",
   "dibujable": "Hombre con machete y cocos, carrito improvisado, playa, sombrero, sol de mediodía",
   "zona": "Santa Marta",
   "uso": "alto",
   "tags": [
    "cocos",
    "vendedor",
    "playa"
   ]
  },
  {
   "es": "Mujer wayuu tejiendo mochila bajo toldo de paja",
   "significado": "Artesana indígena elaborando mochila tradicional a la sombra",
   "dibujable": "Mujer sentada tejiendo, toldo de paja, paisaje árido, colores vivos de hilos, luz de tarde",
   "zona": "La Guajira",
   "uso": "alto",
   "tags": [
    "wayuu",
    "mochila",
    "tejido"
   ]
  },
  {
   "es": "Pastor con rebaño de chivos en el desierto al atardecer",
   "significado": "Hombre que guía chivos por el paisaje seco de La Guajira",
   "dibujable": "Hombre con bastón, rebaño de chivos, suelo arenoso, cielo naranja, sombrero ancho",
   "zona": "La Guajira",
   "uso": "alto",
   "tags": [
    "pastor",
    "chivos",
    "desierto"
   ]
  },
  {
   "es": "Campesino con sombrero vueltiao arando con bueyes en la sabana",
   "significado": "Agricultor que trabaja la tierra con yunta de bueyes",
   "dibujable": "Hombre con sombrero vueltiao, bueyes tirando arado, campo verde de sabana, sol de mañana",
   "zona": "Sucre/Córdoba",
   "uso": "alto",
   "tags": [
    "campesino",
    "bueyes",
    "sabana"
   ]
  },
  {
   "es": "Mujer vendiendo queso costeño en mesa improvisada al borde de la carretera",
   "significado": "Vendedora de queso fresco en puesto al lado de la vía",
   "dibujable": "Mujer detrás de mesa con quesos, carretera de fondo, sombrero, sol fuerte, carros lejanos",
   "zona": "Sucre/Córdoba",
   "uso": "alto",
   "tags": [
    "queso",
    "vendedora",
    "carretera"
   ]
  },
  {
   "es": "Pescador de atarraya en la ciénaga de Puerto Colombia al amanecer",
   "significado": "Pescador lanzando red en aguas de ciénaga cerca de Puerto Colombia",
   "dibujable": "Hombre con atarraya, agua en espejo, vegetación de ciénaga, cielo claro de madrugada",
   "zona": "Atlántico fuera de la capital",
   "uso": "alto",
   "tags": [
    "pescador",
    "cienaga",
    "Puerto Colombia"
   ]
  },
  {
   "es": "Tendero de Sabanalarga con ventilador y radio en el mostrador",
   "significado": "Dueño de tienda en pueblo del Atlántico atendiendo con radio puesta",
   "dibujable": "Hombre detrás del mostrador, ventilador girando, radio antigua, estantes de productos, luz de tarde",
   "zona": "Atlántico fuera de la capital",
   "uso": "alto",
   "tags": [
    "tendero",
    "Sabanalarga",
    "radio"
   ]
  },
  {
   "es": "Abuela en mecedora en el patio de Baranoa con radio de pilas",
   "significado": "Anciana descansando en patio de pueblo escuchando radio",
   "dibujable": "Mujer mayor en mecedora, patio de tierra, radio de pilas, plantas alrededor, sombra de árbol",
   "zona": "Atlántico fuera de la capital",
   "uso": "medio",
   "tags": [
    "abuela",
    "mecedora",
    "Baranoa"
   ]
  },
  {
   "es": "Mototaxista de Galapa esperando en la plaza del pueblo",
   "significado": "Conductor de moto esperando pasajeros en la plaza principal",
   "dibujable": "Hombre en moto, plaza con árboles, bancos de concreto, sol de mediodía, casas de pueblo",
   "zona": "Atlántico fuera de la capital",
   "uso": "alto",
   "tags": [
    "mototaxista",
    "Galapa",
    "plaza"
   ]
  },
  {
   "es": "Lavandera tendiendo ropa blanca en el patio de casa del barrio",
   "significado": "Mujer que seca ropa al sol en patio de vivienda popular",
   "dibujable": "Mujer colgando sábanas blancas, cuerdas tensas, patio estrecho, sol brillante, balde en el suelo",
   "zona": "Cartagena",
   "uso": "medio",
   "tags": [
    "lavandera",
    "patio",
    "ropa"
   ]
  },
  {
   "es": "Grupo jugando dominó bajo un árbol en la acera del barrio",
   "significado": "Hombres jugando dominó a la sombra en la calle",
   "dibujable": "Cuatro hombres alrededor de mesa, fichas de dominó, árbol dando sombra, acera, tarde calmada",
   "zona": "Santa Marta",
   "uso": "alto",
   "tags": [
    "domino",
    "acera",
    "arbol"
   ]
  },
  {
   "es": "Pescador con atarraya en el río Sinú al atardecer",
   "significado": "Hombre pescando con red circular en las orillas del río Sinú",
   "dibujable": "Hombre lanzando atarraya, río ancho, vegetación de ribera, cielo dorado de atardecer",
   "zona": "Sucre/Córdoba",
   "uso": "alto",
   "tags": [
    "pescador",
    "Sinu",
    "atarraya"
   ]
  }
 ]
};

const BANCO_COSTENO_FAMILIAS = {
  lugares: 'Lugares reales de la Costa', frases: 'Frases costeñas', calor_improvisacion: 'Calor e improvisación cotidiana',
  deporte_barrio: 'Deporte y juego de barrio', comida_bebida: 'Comida y bebida típica', carnaval_musica: 'Carnaval, música y fiesta', oficios_cotidiano: 'Oficios y vida cotidiana'
};

function _hashCosteno(s) { let h = 5381; s = String(s || ''); for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return Math.abs(h); }

/* Hasta n entradas de una familia (prioriza uso alto), repartidas con semilla estable. */
function getCostenoMotivos(familia, n, seed) {
  const lista = (BANCO_COSTENO[familia] || []).slice().sort(function (a, b) { return (b.uso === 'alto') - (a.uso === 'alto'); });
  if (!lista.length) return [];
  const altos = lista.filter(function (x) { return x.uso === 'alto'; });
  const base = altos.length >= 3 ? altos : lista;
  const total = Math.min(Math.max(parseInt(n, 10) || 3, 1), base.length);
  const paso = Math.max(1, Math.floor(base.length / total));
  const ini = _hashCosteno(seed) % base.length;
  const res = [];
  for (let i = 0; i < total; i++) res.push(base[(ini + i * paso) % base.length]);
  return res;
}

/* Vocabulario costeño para las frases que propone la IA. Lista de Grok revisada y confirmada por el usuario
   (barranquillero) el 24-12-2026; sin insultos a personas ni marcas o clubes. Las 8 primeras van siempre; el resto rota. */
const GLOSARIO_COSTENO = [
  { es: "Ajá", significado: "sí, saludo o «¿y entonces?»" },
  { es: "Eche", significado: "reclamo o sorpresa" },
  { es: "Erda", significado: "asombro o frustración" },
  { es: "Cule", significado: "refuerza lo que sigue: «cule calor» = tremendo calor" },
  { es: "Cipote", significado: "enorme, impresionante" },
  { es: "Mamar gallo", significado: "bromear, tomar el pelo" },
  { es: "Cógela suave", significado: "tómalo con calma" },
  { es: "Vaina jopo", significado: "cosa mala, de mala calidad o que salió mal (usar solo con este sentido)" },
  { es: "Barro / vaina barra", significado: "está mal, salió mal" },
  { es: "Ajo", significado: "admiración, «¡qué impresionante!»" },
  { es: "Llave", significado: "amigo de confianza" },
  { es: "Ey, loco", significado: "para llamar a alguien" },
  { es: "Fogaje", significado: "calor sofocante" },
  { es: "Bololó", significado: "alboroto, desorden alegre" },
  { es: "Espeluque", significado: "desenfreno de baile y fiesta" },
  { es: "Se formó / se armó", significado: "arrancó la fiesta o el lío" },
  { es: "Barajustar", significado: "salir corriendo del susto" },
  { es: "Currambero", significado: "barranquillero" },
  { es: "Ñapa", significado: "lo que regalan de más en una compra" },
  { es: "Cucayo", significado: "arroz pegado y tostado del fondo de la olla" },
  { es: "Perrateo", significado: "desorden, falta de respeto" },
  { es: "Engorilado", significado: "poseído por el ritmo en Carnaval" },
  { es: "Arrebatao", significado: "loco de alegría o descontrolado" },
  { es: "Botar el chupo", significado: "enfurecerse, hacer berrinche" },
  { es: "Cachimonda", significado: "rabieta, berrinche" },
  { es: "Bollón", significado: "persona creída" },
  { es: "Añoñi", significado: "para confirmar algo, «¿que no?»" },
  { es: "Apué", significado: "ah, pues; aceptar o resignarse" },
  { es: "Carrandanga", significado: "montón de cosas" },
  { es: "Arrayúo", significado: "que se mete demasiado, intenso" },
  { es: "Billullo", significado: "dinero" },
  { es: "Camello", significado: "trabajo" },
  { es: "Carreta", significado: "mentira, cuento exagerado" },
  { es: "Cola", significado: "rabia: «me da cola»" },
  { es: "Combo", significado: "grupo de amigos" },
  { es: "Tronco", significado: "grande, impresionante" },
  { es: "Sudao", significado: "empapado por el calor" },
  { es: "Bojote", significado: "lío, bulto mal hecho" },
  { es: "Apiñao", significado: "apretado, lleno" },
  { es: "Arrestao", significado: "atrevido, con carácter" },
  { es: "Avispado", significado: "despierto, listo" },
  { es: "Cachetoso", significado: "elegante, bien vestido" },
  { es: "Chambón", significado: "mal hecho, tosco" },
  { es: "Aguacatao", significado: "aburrido, decepcionado" },
  { es: "Achicopalao", significado: "bajo de ánimo" },
  { es: "Corroncho", significado: "tosco, de pueblo (entre costeños, con cariño)" },
  { es: "Marimonda", significado: "personaje del Carnaval; juguetón" },
  { es: "Recocha", significado: "relajo, desorden alegre" },
  { es: "Y entonces", significado: "¿y qué?, ¿qué pasó?" },
  { es: "Ábrete", significado: "vete, aléjate" }
];
window.GLOSARIO_COSTENO = GLOSARIO_COSTENO;
window.BANCO_COSTENO = BANCO_COSTENO;
window.BANCO_COSTENO_FAMILIAS = BANCO_COSTENO_FAMILIAS;
window.getCostenoMotivos = getCostenoMotivos;
