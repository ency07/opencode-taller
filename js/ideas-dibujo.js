/* IDEAS PARA DIBUJAR — propone qué se ve según lo que la persona escribió en «Tu idea».
   1) pasaje bíblico reconocido, 2) motivos aprobados y 3) todos los bancos del mercado (objetos solos y combinados, y los personales).
   Con clave de IA, además pide ideas nuevas: se guardan en el banco «Ideas de IA» (aparte, sin alimentar solo al motor) y viajan con la sincronización.
   No cambia el motor: la persona elige una y la página la pone como motivo de las fichas. */
(function () {
  'use strict';
  var BANCO_IA = 'Ideas de IA';
  /* l = nombres del libro, c = capítulo, k = cómo lo llama la gente. Solo cosas que el pasaje nombra. */
  var PASAJES = [
    { l: ['salmo', 'salmos', 'psalm', 'psalms'], c: 23, k: /buen pastor|good shepherd|jehova es mi pastor/, es: ['un pastor de espaldas con su cayado y una oveja pegada a su pierna', 'una oveja descansando en pasto verde junto a aguas quietas', 'una copa que rebosa y se derrama por los bordes', 'una mesa servida frente a sombras que rodean', 'una vara y un cayado cruzados', 'una oveja que cruza un valle oscuro sin bajar la cabeza'], en: ['a shepherd seen from behind with his staff and a sheep against his leg', 'a sheep resting on green pasture beside still waters', 'a cup overflowing and spilling over the rim', 'a table set in front of surrounding shadows', 'a rod and a staff crossed', 'a sheep crossing a dark valley with its head up'] },
    { l: ['salmo', 'salmos', 'psalm', 'psalms'], c: 91, k: /bajo sus alas|under his wings/, es: ['unas alas enormes que cubren a un polluelo', 'un escudo con flechas clavadas que no lo atraviesan', 'un león y una serpiente bajo una sandalia', 'una fortaleza en pie en medio de la noche'], en: ['huge wings covering a chick', 'a shield full of arrows that never went through', 'a lion and a serpent under a sandal', 'a fortress standing in the middle of the night'] },
    { l: ['salmo', 'salmos', 'psalm', 'psalms'], c: 1, k: null, es: ['un árbol con raíces profundas junto a una corriente de agua', 'paja que se lleva el viento', 'una rama cargada de fruto con una hoja que no se seca'], en: ['a tree with deep roots beside a stream of water', 'chaff blown away by the wind', 'a branch full of fruit with a leaf that never withers'] },
    { l: ['salmo', 'salmos', 'psalm', 'psalms'], c: 46, k: null, es: ['un arco roto y una lanza partida', 'un monte que se hunde en el mar mientras una torre sigue firme', 'un carro de guerra en llamas'], en: ['a broken bow and a shattered spear', 'a mountain falling into the sea while a tower stands firm', 'a war chariot in flames'] },
    { l: ['genesis'], c: [6, 7, 8, 9], k: /\bnoe\b|\bnoah\b|diluvio|\bark\b|\barca de noe/, es: ['un arca sobre olas gigantes', 'una paloma con una hoja de olivo en el pico', 'un cuervo que sobrevuela aguas sin orilla'], en: ['an ark on giant waves', 'a dove with an olive leaf in its beak', 'a raven flying over endless waters'] },
    { l: ['exodo', 'exodus'], c: 3, k: /zarza|burning bush/, es: ['una zarza en llamas que no se consume', 'unas sandalias dejadas en el suelo frente al fuego', 'un cayado de pastor iluminado por una zarza ardiente'], en: ['a burning bush that is not consumed', 'a pair of sandals left on the ground in front of the fire', 'a shepherd staff lit by a burning bush'] },
    { l: ['exodo', 'exodus'], c: 12, k: /\bpascua\b|passover/, es: ['un dintel de puerta marcado con sangre', 'un cordero sin mancha atado a una puerta', 'unas sandalias puestas y un bastón listos para salir de noche'], en: ['a doorframe marked with blood', 'a spotless lamb tied to a door', 'sandals on and a staff in hand ready to leave at night'] },
    { l: ['exodo', 'exodus'], c: 14, k: /mar rojo|red sea/, es: ['dos muros de agua abiertos con un camino seco en medio', 'una vara levantada que parte el mar', 'ruedas de carros egipcios tragadas por el agua'], en: ['two walls of water with a dry path between them', 'a raised staff splitting the sea', 'egyptian chariot wheels swallowed by water'] },
    { l: ['josue', 'joshua'], c: 6, k: /jerico|jericho/, es: ['una muralla que se derrumba', 'siete cuernos de carnero que suenan a la vez', 'un cordón rojo en una ventana de la muralla'], en: ['a city wall collapsing', 'seven ram horns blowing at once', 'a scarlet cord in a window of the wall'] },
    { l: ['jueces', 'judges'], c: 7, k: /gedeon|gideon/, es: ['un cántaro roto con una antorcha encendida adentro', 'una trompeta y una antorcha cruzadas', 'manos que levantan antorchas en plena noche'], en: ['a broken jar with a burning torch inside', 'a trumpet and a torch crossed', 'hands raising torches in the dead of night'] },
    { l: ['1 samuel', 'i samuel', 'primera de samuel'], c: 17, k: /goliat|goliath/, es: ['una honda girando con una piedra', 'cinco piedras lisas de río en una mano', 'un casco de gigante hundido en la tierra', 'una espada enorme clavada junto a una honda pequeña'], en: ['a sling spinning with a stone', 'five smooth river stones in a hand', 'a giant helmet sunk into the ground', 'a huge sword stuck in the ground next to a small sling'] },
    { l: ['1 reyes', '1 kings', 'i reyes'], c: 18, k: /monte carmelo|mount carmel/, es: ['un altar empapado consumido por fuego que cae del cielo', 'una nube pequeña con forma de mano sobre el mar', 'doce piedras apiladas en un altar'], en: ['a soaked altar consumed by fire falling from heaven', 'a small cloud shaped like a hand over the sea', 'twelve stones stacked into an altar'] },
    { l: ['isaias', 'isaiah'], c: 40, k: null, es: ['un águila que sube con las alas abiertas', 'hierba seca y una flor marchita junto a un libro que permanece', 'un caminante que no se cansa cuesta arriba'], en: ['an eagle rising with open wings', 'withered grass and a faded flower beside a book that remains', 'a walker going uphill without growing weary'] },
    { l: ['isaias', 'isaiah'], c: 53, k: null, es: ['un cordero en silencio frente a unas tijeras de esquilar', 'una raíz que brota de tierra seca', 'una espalda marcada por heridas'], en: ['a silent lamb in front of shears', 'a root growing out of dry ground', 'a back marked by wounds'] },
    { l: ['jeremias', 'jeremiah'], c: 18, k: /alfarero|potter/, es: ['unas manos de alfarero que rehacen una vasija en el torno', 'una vasija deforme volviendo a tomar forma', 'barro fresco sobre un torno que gira'], en: ['potter hands remaking a vessel on the wheel', 'a misshapen vessel taking form again', 'fresh clay on a spinning wheel'] },
    { l: ['ezequiel', 'ezekiel'], c: 37, k: /huesos secos|dry bones/, es: ['huesos secos que se levantan de un valle', 'un esqueleto que se cubre de tendones y carne', 'un viento que entra en unas costillas vacías'], en: ['dry bones rising from a valley', 'a skeleton being covered with sinew and flesh', 'wind entering an empty rib cage'] },
    { l: ['daniel'], c: 3, k: /horno de fuego|sadrac|fiery furnace|shadrach/, es: ['un horno ardiente con cuatro figuras de pie', 'unas cuerdas quemadas que caen de unas manos libres', 'una estatua de oro frente a tres hombres que no se arrodillan'], en: ['a blazing furnace with four figures standing', 'burned ropes falling from free hands', 'a golden statue in front of three men who will not kneel'] },
    { l: ['daniel'], c: 6, k: /foso de los leones|lions? den/, es: ['un león con la boca cerrada echado junto a un hombre que ora', 'un foso visto desde arriba con ojos que brillan', 'una piedra sellada sobre la boca de un foso'], en: ['a lion with its mouth shut lying beside a praying man', 'a den seen from above with glowing eyes', 'a sealed stone over the mouth of a den'] },
    { l: ['jonas', 'jonah'], c: [1, 2], k: /gran pez|jonas y la ballena|big fish/, es: ['un pez enorme que sube desde el fondo', 'un barco a punto de partirse en la tormenta', 'un hombre que ora dentro de unas costillas gigantes'], en: ['an enormous fish rising from the deep', 'a ship about to break in the storm', 'a man praying inside giant ribs'] },
    { l: ['mateo', 'matthew'], c: 5, k: /sal de la tierra|salt of the earth|bienaventuranzas/, es: ['un puñado de sal que cae de una mano', 'una lámpara encendida sobre un candelero', 'una ciudad iluminada en lo alto de un monte'], en: ['a handful of salt falling from a hand', 'a lit lamp on its stand', 'a lit city on top of a hill'] },
    { l: ['mateo', 'matthew'], c: 7, k: /casa sobre la roca|house on the rock/, es: ['una casa sobre roca en plena tormenta', 'una casa que se hunde en la arena', 'una puerta angosta junto a una puerta ancha', 'un lobo vestido con piel de oveja'], en: ['a house on rock in the middle of a storm', 'a house sinking into sand', 'a narrow gate next to a wide gate', 'a wolf dressed in sheepskin'] },
    { l: ['mateo', 'matthew'], c: 14, k: /camina sobre el agua|walks? on water/, es: ['una mano fuerte que agarra otra entre las olas', 'una barca pequeña en olas gigantes', 'cinco panes y dos peces'], en: ['a strong hand grabbing another among the waves', 'a small boat in giant waves', 'five loaves and two fish'] },
    { l: ['mateo', 'matthew'], c: 21, k: /domingo de ramos|palm sunday|mesas del templo/, es: ['un burro que avanza sobre mantos y ramas', 'una mesa de cambistas que se vuelca con monedas en el aire', 'una higuera seca hasta la raíz'], en: ['a donkey walking over cloaks and branches', 'a money changers table flipping with coins in the air', 'a fig tree withered to the root'] },
    { l: ['marcos', 'mark'], c: 4, k: /sembrador|sower|calma la tormenta/, es: ['un sembrador que lanza semillas al viento', 'una semilla de mostaza junto a un árbol enorme', 'una barca en calma con la tormenta partida detrás'], en: ['a sower throwing seeds into the wind', 'a mustard seed beside an enormous tree', 'a boat at rest with the storm split behind it'] },
    { l: ['lucas', 'luke'], c: 15, k: /hijo prodigo|prodigal|oveja perdida|lost sheep/, es: ['una oveja cargada sobre los hombros de un pastor', 'unas sandalias rotas en el camino de regreso a casa', 'un anillo y una túnica nueva que esperan en la puerta', 'una moneda perdida que brilla en el suelo'], en: ['a sheep carried on a shepherd shoulders', 'broken sandals on the road back home', 'a ring and a new robe waiting at the door', 'a lost coin shining on the floor'] },
    { l: ['juan', 'john'], c: 3, k: null, es: ['una serpiente de bronce levantada en un asta', 'el viento que dobla unas ramas sin que nadie lo vea', 'una lámpara que parte la oscuridad en dos'], en: ['a bronze serpent lifted up on a pole', 'the wind bending branches unseen', 'a lamp splitting the darkness in two'] },
    { l: ['juan', 'john'], c: 8, k: /luz del mundo|light of the world/, es: ['una lámpara encendida que rompe la oscuridad', 'unas piedras que caen de manos que se abren', 'un dedo que escribe en la tierra', 'una cadena abierta en el suelo'], en: ['a burning lamp breaking the darkness', 'stones dropping from hands that open', 'a finger writing on the ground', 'an open chain on the floor'] },
    { l: ['juan', 'john'], c: 10, k: null, es: ['un pastor plantado entre un lobo y su rebaño', 'la puerta de un redil abierta de noche', 'un ladrón que salta la cerca del redil'], en: ['a shepherd standing between a wolf and his flock', 'the gate of a sheepfold open at night', 'a thief climbing over the sheepfold fence'] },
    { l: ['juan', 'john'], c: 15, k: /vid verdadera|true vine/, es: ['una vid gruesa con racimos llenos', 'una rama seca que arde en el fuego', 'unas tijeras de podar junto a un brote nuevo'], en: ['a thick vine with full clusters', 'a dry branch burning in the fire', 'pruning shears beside a new shoot'] },
    { l: ['juan', 'john'], c: 20, k: /tumba vacia|empty tomb|resurreccion|resurrection/, es: ['una piedra enorme rodada de una tumba vacía', 'unos lienzos doblados sobre una losa', 'una mano con la marca de un clavo'], en: ['a huge stone rolled away from an empty tomb', 'folded linen cloths on a slab', 'a hand with the mark of a nail'] },
    { l: ['hechos', 'acts'], c: 2, k: /pentecostes|pentecost/, es: ['lenguas de fuego que bajan sobre un grupo', 'un viento fuerte que abre las ventanas de una casa', 'una llama que se reparte en muchas'], en: ['tongues of fire coming down over a group', 'a strong wind bursting open the windows of a house', 'one flame dividing into many'] },
    { l: ['2 corintios', '2 corinthians', 'ii corintios'], c: 4, k: /vasos de barro|jars of clay/, es: ['una vasija de barro agrietada con luz que sale por las grietas', 'un tesoro guardado en una olla rota', 'una vasija golpeada que no se quiebra'], en: ['a cracked clay jar with light coming through the cracks', 'a treasure kept in a broken pot', 'a beaten vessel that does not shatter'] },
    { l: ['efesios', 'ephesians'], c: 6, k: /armadura de dios|armor of god/, es: ['un casco, un escudo y una espada apoyados y listos', 'un escudo que apaga flechas encendidas', 'un guerrero de rodillas con la armadura puesta'], en: ['a helmet, a shield and a sword leaning and ready', 'a shield putting out flaming arrows', 'a warrior on his knees in full armor'] },
    { l: ['apocalipsis', 'revelation'], c: 5, k: /leon de juda|lion of judah/, es: ['un león cuya sombra es un cordero', 'un rollo con siete sellos', 'un cordero de pie con marcas de sacrificio'], en: ['a lion whose shadow is a lamb', 'a scroll with seven seals', 'a lamb standing with the marks of sacrifice'] },
    { l: ['apocalipsis', 'revelation'], c: 19, k: /caballo blanco|white horse/, es: ['un caballo blanco que embiste de frente', 'muchas coronas sobre una sola cabeza en sombra', 'una espada que sale de entre las nubes'], en: ['a white horse charging head-on', 'many crowns on a single shadowed head', 'a sword coming out of the clouds'] }
  ];
  var VACIAS = /^(para|como|donde|cuando|sobre|entre|desde|hacia|hasta|pero|porque|esta|este|esto|ella|ellos|todo|toda|todos|todas|cada|mismo|misma|tiene|tener|hace|hacer|quiero|diseno|dibujo|idea|frase|camiseta|with|from|that|this|into|over|under|your|have|every|about|where|when|their|there|design|shirt|drawing|unos|unas|solo|sola|gran|muy|mas|mitad|medio|very|more|some)$/;

  function llano(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9ñ]+/g, ' ').trim(); }
  function raiz(p) { return p.length > 5 && /es$/.test(p) ? p.slice(0, -2) : (p.length > 4 && /s$/.test(p) ? p.slice(0, -1) : p); }
  function palabras(s) { var v = {}; return llano(s).split(' ').filter(function (p) { return p.length > 3 && !VACIAS.test(p); }).map(raiz).filter(function (p) { return v[p] ? false : (v[p] = 1); }); }

  function pasajeDe(idea) {
    var t = ' ' + llano(idea) + ' ';
    return PASAJES.filter(function (p) {
      var caps = [].concat(p.c);
      if (p.k && p.k.test(t)) return true;
      return p.l.some(function (l) { return caps.some(function (c) { return t.indexOf(' ' + l + ' ' + c + ' ') !== -1; }); });
    });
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

  /* Devuelve [{ texto, origen }]. vuelta = cuántas veces se pidió «Otras ideas». Sin coincidencias devuelve [] (no inventa). */
  function proponer(o) {
    o = o || {}; var idea = String(o.idea || '').trim(), max = o.max || 6, lista = [], vistos = {};
    if (!idea) return [];
    function mete(t, origen, puntos) { var c = llano(t); if (!c || vistos[c] || c === llano(idea)) return; vistos[c] = 1; lista.push({ texto: t, origen: origen, p: puntos }); }
    var pas = pasajeDe(idea), pal = palabras(idea);
    pas.forEach(function (p) { (o.espanol ? p.es : p.en).forEach(function (t) { mete(t, 'pasaje', 100); }); });
    function puntua(t) { var w = palabras(t); return pal.reduce(function (s, p) { return s + (w.indexOf(p) !== -1 ? 1 : 0); }, 0); }
    /* con un pasaje reconocido, el nombre del libro no sirve para buscar en los bancos */
    var nombres = pas.length ? [].concat.apply([], pas.map(function (p) { return p.l; })).join(' ') : '';
    pal = pal.filter(function (p) { return nombres.indexOf(p) === -1 && !/^\d+$/.test(p); });
    if (pal.length) {
      (window.MOTIVOS_APROBADOS || []).filter(function (m) { return (/^gospel/.test(o.mercado) ? 'fe' : 'laica') === m.grupo; }).forEach(function (m) { var t = o.espanol ? m.es : m.en, n = puntua(t); if (n) mete(t, 'aprobado', n + 0.5); });
      objetosDelMercado(o.mercado).forEach(function (t) { var n = puntua(t); if (n) mete(t, 'banco', n + (/ (con|y|with|and) /.test(t) ? 0.2 : 0)); });
    }
    lista.sort(function (a, b) { return b.p - a.p; });
    if (lista.length <= max) return lista.slice(((o.vuelta || 0) % Math.max(1, lista.length))).concat(lista.slice(0, (o.vuelta || 0) % Math.max(1, lista.length)));
    var ini = ((o.vuelta || 0) * max) % lista.length;
    return lista.slice(ini).concat(lista.slice(0, ini)).slice(0, max);
  }

  /* ---- IA (opcional) ---- */
  function leerRespuesta(texto) {
    var j = window.IAClient ? window.IAClient.pJSON(texto) : null;
    if (!j) { try { j = JSON.parse(String(texto).replace(/```(json)?/gi, '').trim()); } catch (e) { j = null; } }
    var v = {};
    return (j && Array.isArray(j.ideas) ? j.ideas : []).map(function (x) { return String(x == null ? '' : x).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim().replace(/\.$/, ''); })
      .filter(function (x) { var c = llano(x); if (x.length < 8 || x.length > 120 || v[c]) return false; v[c] = 1; return true; }).slice(0, 8);
  }
  function promptIA(o) {
    var fe = /^gospel/.test(o.mercado);
    return 'Eres director de arte de camisetas. Idea del cliente: «' + String(o.idea).slice(0, 200) + '». Propón 6 cosas distintas para DIBUJAR que la expresen sin leer texto. ' +
      'Cada una: un protagonista concreto y, si ayuda, uno o dos elementos que actúan con él; una sola frase de 5 a 14 palabras, sin nombrar estilos ni colores. ' +
      (fe ? 'Es una marca cristiana: si la idea es un pasaje, usa solo lo que el pasaje nombra. Sin santos, ángeles como centro ni esoterismo. ' : 'Es una marca laica: sin símbolos religiosos. ') +
      'Sin marcas, personajes, equipos ni famosos. Escribe en ' + (o.espanol ? 'español' : 'inglés') + '. Responde SOLO este JSON: {"ideas":["...","...","...","...","...","..."]}';
  }
  function claves() { try { return (window.getAISlots ? window.getAISlots() : []).filter(function (s) { return s && s.key && s.provider; }); } catch (e) { return []; } }
  async function pedirIA(o) {
    var s = claves(), IC = window.IAClient, fallos = [];
    if (!s.length || !IC) return { ok: false, error: 'sin-clave' };
    for (var i = 0; i < s.length; i++) {
      try {
        var r = await IC.chat(s[i], { model: IC.migrateModel(s[i].provider, s[i].model), user: promptIA(o), temperature: 0.8, maxTokens: 2500, jsonMode: s[i].provider !== 'OpenRouter', timeoutMs: 40000 });
        var l = leerRespuesta(IC.textOf(s[i].provider, r));
        if (l.length) return { ok: true, ideas: l, via: s[i].provider };
        fallos.push(s[i].provider + ': respondió sin ideas');
      } catch (e) { fallos.push(s[i].provider + ': ' + (e && e.name === 'AbortError' ? 'tardó demasiado' : (e && (e.detail || e.message)) || 'falló')); }
    }
    return { ok: false, error: fallos.join(' · ') };
  }
  function guardarIA(mercado, ideas) {
    if (!window.listPersonalBanks || !window.createPersonalBank || !window.saveToPersonalBank) return { ok: false };
    function busca() { return window.listPersonalBanks(mercado).filter(function (b) { return b.name === BANCO_IA; })[0]; }
    var b = busca();
    if (!b) { var c = window.createPersonalBank(mercado, BANCO_IA, null); if (!c.ok) return c; b = busca(); }
    var r = window.saveToPersonalBank(mercado, b.id, { objects: ideas });
    if (r.ok && r.added) sincronizar();
    return r;
  }
  /* Con sesión iniciada sube y baja lo nuevo sin preguntar; sin sesión queda en este equipo hasta que se sincronice. */
  function sincronizar() {
    var S = window.PODSync; if (!S) return Promise.resolve(false);
    return S.sesion().then(function (u) { return u ? S.ahora().then(function () { return true; }) : false; }).catch(function () { return false; });
  }
  window.IdeasDibujo = { PASAJES: PASAJES, BANCO_IA: BANCO_IA, proponer: proponer, leerRespuesta: leerRespuesta, promptIA: promptIA, pedirIA: pedirIA, guardarIA: guardarIA, hayClave: function () { return claves().length > 0; } };
})();
