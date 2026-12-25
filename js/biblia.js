/* LA BIBLIA COMO BASE — entiende citas y temas, saca escenas del propio texto y revisa que una idea no invente.
   Textos en datos/biblia (ver LICENCIAS.md): VBL y WEB para guiar el dibujo; RV1909 y WEB para copiar un versículo literal.
   Se cargan solo en marcas de fe y solo cuando hacen falta. Si no están cargados, todo sigue como antes. Diseño: docs/BIBLIA_BASE.md */
(function () {
  'use strict';
  var ARCHIVO = { es: 'vbl', en: 'web', literal: 'rv1909' }, textos = {}, pidiendo = {}, registro = {};
  /* nombre es | nombre en | otros nombres | abreviaturas (solo valen si traen versículo) */
  var LIBROS = ('Génesis|Genesis||gn gen;Éxodo|Exodus||ex exo;Levítico|Leviticus||lv lev;Números|Numbers||nm num;Deuteronomio|Deuteronomy||dt deut;Josué|Joshua||jos josh;Jueces|Judges||jue judg;Rut|Ruth||rt;' +
    '1 Samuel|1 Samuel||1 s,1 sa,1 sam;2 Samuel|2 Samuel||2 s,2 sa,2 sam;1 Reyes|1 Kings||1 r,1 re,1 kgs;2 Reyes|2 Kings||2 r,2 re,2 kgs;1 Crónicas|1 Chronicles||1 cr,1 chr;2 Crónicas|2 Chronicles||2 cr,2 chr;Esdras|Ezra||esd;Nehemías|Nehemiah||neh;Ester|Esther||est;Job|Job||;' +
    'Salmo|Psalm|salmos,psalms|sal slm ps psa;Proverbios|Proverbs||pr prov;Eclesiastés|Ecclesiastes||ec ecl eccl;Cantares|Song of Songs|cantar de los cantares,cantar,song of solomon|cnt cant;Isaías|Isaiah||is isa;Jeremías|Jeremiah||jr jer;Lamentaciones|Lamentations||lam;Ezequiel|Ezekiel||ez eze ezek;Daniel|Daniel||dn dan;' +
    'Oseas|Hosea||os hos;Joel|Joel||jl;Amós|Amos||am;Abdías|Obadiah||abd;Jonás|Jonah||jon;Miqueas|Micah||miq mic;Nahúm|Nahum||nah;Habacuc|Habakkuk||hab;Sofonías|Zephaniah||sof zeph;Hageo|Haggai||hag;Zacarías|Zechariah||zac zech;Malaquías|Malachi||mal;' +
    'Mateo|Matthew||mt mat matt;Marcos|Mark||mc mr mk;Lucas|Luke||lc lk;Juan|John||jn;Hechos|Acts||hch hech;Romanos|Romans||ro rom;1 Corintios|1 Corinthians||1 co,1 cor;2 Corintios|2 Corinthians||2 co,2 cor;Gálatas|Galatians||ga gal;Efesios|Ephesians||ef eph;Filipenses|Philippians||fil flp phil;Colosenses|Colossians||col;' +
    '1 Tesalonicenses|1 Thessalonians||1 ts,1 tes;2 Tesalonicenses|2 Thessalonians||2 ts,2 tes;1 Timoteo|1 Timothy||1 ti,1 tim;2 Timoteo|2 Timothy||2 ti,2 tim;Tito|Titus||tit;Filemón|Philemon||flm;Hebreos|Hebrews||he heb;Santiago|James||stg jas;1 Pedro|1 Peter||1 p,1 pe;2 Pedro|2 Peter||2 p,2 pe;1 Juan|1 John||1 jn;2 Juan|2 John||2 jn;3 Juan|3 John||3 jn;Judas|Jude||jud;Apocalipsis|Revelation|revelations|ap apoc rev')
    .split(';').map(function (l) { var p = l.split('|'); return { es: p[0], en: p[1], mas: p[2] ? p[2].split(',') : [], abr: p[3] ? (p[3].indexOf(',') !== -1 ? p[3].split(',') : (/^\d/.test(p[3]) ? [p[3]] : p[3].split(' '))) : [] }; });
  var CAPS = [50, 40, 27, 36, 34, 24, 21, 4, 31, 24, 22, 25, 29, 36, 10, 13, 10, 42, 150, 31, 12, 8, 66, 52, 5, 48, 12, 14, 3, 9, 1, 4, 7, 3, 3, 3, 2, 14, 4, 28, 16, 24, 21, 28, 16, 16, 13, 6, 6, 4, 4, 5, 3, 6, 4, 3, 1, 13, 5, 5, 3, 5, 1, 1, 1, 22];

  /* Lo que se puede dibujar. id = español / inglés. Primero seres vivos, luego cosas, luego lo que vale siempre (cuerpo, sombra, luz) y al final ideas que solo sirven de apoyo. */
  function tabla(s) { return s.trim().split(/\s*;\s*/).filter(Boolean).map(function (l) { var a = l.split('='), b = a[1].split('/'); return { id: a[0].trim(), es: b[0].trim().split(/\s+/).filter(Boolean), en: (b[1] || '').trim().split(/\s+/).filter(Boolean) }; }); }
  var VIVOS = tabla('oveja=oveja cordero carnero rebano ganado/sheep lamb ram flock;pastor=pastor/shepherd;leon=leon leona leoncillo/lion lioness;lobo=lobo/wolf wolves;oso=oso osa/;perro=perro/dog;caballo=caballo corcel yegua/horse;jinete=jinete/rider horseman horsemen;burro=burro burra asno asna pollino/donkey colt;buey=buey toro becerro novillo vaca ternero/ox oxen bull calf calves cow;cabra=cabra cabrito chivo/goat;camello=camello/camel;ciervo=ciervo cierva venado gacela/deer gazelle;zorro=zorro zorra chacal/fox jackal;serpiente=serpiente vibora culebra cobra aspid/serpent snake viper cobra;dragon=dragon/dragon;monstruo=leviatan monstruo bestia behemot/leviathan monster beast behemoth;aguila=aguila buitre halcon/eagle vulture hawk;cuervo=cuervo/raven crow;paloma=paloma tortola/dove pigeon;ave=ave pajaro gorrion golondrina buho gallo gallina polluelo pichon/bird sparrow owl rooster hen chick;pez=pez peces pescado ballena/fish whale;langosta=langosta saltamontes/locust grasshopper;hormiga=hormiga/ant;abeja=abeja enjambre/bee swarm;arana=arana/spider;gusano=gusano polilla/worm moth;escorpion=escorpion alacran/scorpion;rana=rana/frog;tigre=tigre/tiger;pantera=pantera/panther;leopardo=leopardo/leopard;jaguar=jaguar/jaguar;puma=puma/puma;panda=panda/panda;koala=koala/koala;elefante=elefante/elephant;jirafa=jirafa/giraffe;cebra=cebra/zebra;rinoceronte=rinoceronte/rhino;hipopotamo=hipopotamo/hippo;bisonte=bisonte/bison;canguro=canguro/kangaroo;mono=mono/monkey;gorila=gorila/gorilla;perezoso=perezoso/sloth;mapache=mapache/raccoon;ardilla=ardilla/squirrel;erizo=erizo/hedgehog;nutria=nutria/otter;castor=castor/beaver;conejo=conejo/rabbit;raton=raton/mouse;hamster=hamster/hamster;murcielago=murcielago/bat;gato=gato/cat;gatito=gatito/kitten;perrito=perrito/puppy;pug=pug/pug;bulldog=bulldog/bulldog;iguana=iguana/iguana;caiman=caiman/caiman;cocodrilo=cocodrilo/crocodile;tortuga=tortuga/turtle;camaleon=camaleon/chameleon;pinguino=pinguino/penguin;flamenco=flamenco/flamingo;loro=loro/parrot;guacamaya=guacamaya/macaw;tucan=tucan/toucan;colibri=colibri/hummingbird;condor=condor/condor;pavo=pavo/turkey;pato=pato/duck;cerdo=cerdo/pig;cerdito=cerdito/piglet;tiburon=tiburon/shark;delfin=delfin/dolphin;pulpo=pulpo/octopus;cangrejo=cangrejo/crab;medusa=medusa/jellyfish;mariposa=mariposa/butterfly;libelula=libelula/dragonfly;escarabajo=escarabajo/beetle;caracol=caracol/snail;unicornio=unicornio/unicorn;fenix=fenix/phoenix;sirena=sirena/mermaid;duende=duende/elf;hada=hada/fairy;robot=robot/robot;extraterrestre=extraterrestre/alien;dinosaurio=dinosaurio/dinosaur;payaso=payaso/clown;ninja=ninja/ninja;samurai=samurai/samurai;pirata=pirata/pirate;vaquero=vaquero/cowboy;mago=mago/wizard;bruja=bruja/witch;vampiro=vampiro/vampire;zombi=zombi/zombie;astronauta=astronauta/astronaut;angel=angel querubin querubines serafin serafines/angel cherub cherubim seraphim;guerrero=guerrero soldado ejercito/warrior soldier army armies;rey=rey reina/king queen;ladron=ladron ladrones/thief thieves robber');
  var COSAS = tabla('roca=roca piedra penasco penasco losa/rock stone boulder slab;monte=monte montana colina cerro/mountain hill mount;valle=valle barranco/valley;cueva=cueva foso caverna guarida/cave pit den;desierto=desierto/desert wilderness;arena=arena/sand;polvo=polvo/dust;barro=barro arcilla lodo torno alfarero/clay mud potter;rio=rio arroyo torrente corriente/river stream brook torrent;mar=mar oceano/sea ocean;ola=ola oleaje/wave billow;agua=agua diluvio/water flood;pozo=pozo fuente manantial cisterna/fountain cistern;lluvia=lluvia/rain;granizo=granizo/hail hailstone;nieve=nieve hielo escarcha/snow ice frost;nube=nube/cloud;rayo=rayo relampago trueno/lightning thunder;tormenta=tormenta tempestad torbellino huracan remolino/storm tempest whirlwind;viento=viento/wind;fuego=fuego llama hoguera brasa ascua carbon carbones chispa lumbre/fire flame blaze ember coal spark;antorcha=antorcha/torch;humo=humo/smoke;ceniza=ceniza/ash;sol=sol/sun;luna=luna/moon;estrella=estrella lucero/star;arbol=arbol tronco bosque/tree trunk forest;cedro=cedro cipres roble encina/cedar cypress oak;olivo=olivo/olive;higuera=higuera higo/fig;vid=vid vina uva racimo sarmiento lagar/vine vineyard grape cluster winepress;palmera=palmera/palm;zarza=zarza/bush bramble;espina=espina espino cardo abrojo/thorn thistle;raiz=raiz raices/root;rama=rama/branch;brote=brote retono renuevo/sprout;hoja=hoja/leaf leaves;flor=flor lirio petalo/flower lily lilies blossom;fruto=fruto fruta granada/fruit pomegranate;trigo=trigo espiga cebada gavilla paja cosecha/wheat barley sheaf sheaves chaff straw harvest;semilla=semilla mostaza/seed mustard;hierba=hierba pasto heno/grass hay pasture;espada=espada daga cuchillo/sword dagger knife;lanza=lanza jabalina/spear javelin;escudo=escudo/shield;arco=arco/;flecha=flecha saeta dardo/arrow dart;honda=honda/sling;casco=casco yelmo/helmet;armadura=armadura coraza/armor breastplate;carro=carro carroza rueda/chariot wheel wagon;cadena=cadena grillete/chain shackle fetter;cuerda=cuerda soga cordon/rope cord;trampa=trampa red lazo/trap snare net;yugo=yugo/yoke;martillo=martillo hacha/hammer axe;hoz=arado hoz/plow sickle;tijera=tijera tijeras/shears scissors;baston=baston vara cayado baculo/staff rod;cetro=cetro/scepter;corona=corona diadema/crown diadem;trono=trono/throne;anillo=anillo/ring;sello=sello/seal;manto=manto tunica vestido vestidura ropa capa/cloak robe garment tunic clothes;lienzo=lienzo velo sabana/linen veil cloth;sandalia=sandalia calzado zapato/sandal shoe;arca=arca/ark;altar=altar/altar;templo=templo tabernaculo santuario/temple tabernacle sanctuary;lampara=lampara candelero candelabro vela/lamp lampstand candle;horno=horno/furnace oven;incienso=incienso incensario/incense censer;barco=barco barca nave/boat ship;ancla=ancla/anchor;copa=copa caliz/cup goblet;cesta=cesta cesto canasta/basket;vasija=vasija cantaro olla jarro jarra tinaja/jar pitcher pot vessel jug;pan=pan panes/bread loaf loaves;aceite=aceite unguento/oil ointment;miel=miel panal/honey honeycomb;mesa=mesa banquete/table banquet feast;moneda=moneda oro plata/coin gold silver;tesoro=tesoro joya perla/treasure jewel pearl;puerta=puerta porton dintel/door gate doorway doorframe doorpost lintel;llave=llave cerradura/key lock;muro=muro muralla pared cerca/wall fence;torre=torre fortaleza baluarte/tower fortress stronghold;ciudad=ciudad/city cities;casa=casa tienda/house tent;ventana=ventana/window;columna=columna pilar/pillar column;tumba=tumba sepulcro/tomb grave;cama=cama lecho/bed;libro=libro rollo pergamino pagina/book scroll parchment page;trompeta=trompeta bocina/trumpet;cuerno=cuerno/horn;arpa=arpa lira tambor pandero flauta cimbalo/harp lyre tambourine flute cymbal;balanza=balanza/;clavo=clavo/nail;cruz=cruz cruces/;espejo=espejo/mirror;calavera=calavera craneo/skull;hueso=hueso esqueleto costilla/bone skeleton rib;estatua=estatua idolo/statue idol image;redil=redil/sheepfold fold;sal=/salt;vino=/wine');
  var SIEMPRE = tabla('camino=camino sendero senda/road path;mano=mano puno dedo brazo/hand fist finger arm;ojo=ojo mirada/eye;boca=boca labio lengua diente colmillo garganta fosa/mouth lip tongue tooth teeth fang throat nostril;cabeza=cabeza rostro cara/head face brow;corazon=corazon/heart;pie=pie pierna rodilla talon huella pezuna/foot feet leg knee heel footprint hoof hooves hoofprint;espalda=espalda hombro lomo pecho/shoulder chest;cabello=cabello pelo barba melena/hair beard mane;piel=piel carne tendon tendones/skin flesh sinew;sangre=sangre herida cicatriz/blood wound scar;ala=ala pluma/wing feather;garra=garra/claw talon;lagrima=lagrima/tears;sombra=sombra/shadow;luz=luz luces/light');
  var APOYO = tabla('muerte=muerte muerto muerta muertos morir matar/death dead die dying slain;guerra=guerra batalla enemigo enemiga adversario pelear/war battle enemy enemies foe adversary;reino=reino reinar gobernar/kingdom reign rule;oscuridad=oscuridad oscuro oscura tinieblas/darkness dark;carcel=carcel preso prision cautivo cautividad esclavo/prison prisoner captive captivity slave bondage;volar=volar vuelan/fly flew;crucificar=crucificado crucificar crucificaron crucifixion/crucified crucify');
  /* si el texto dice lo primero, se puede dibujar lo segundo sin inventar */
  var IMPLICA = { pastor: 'oveja baston hierba redil', oveja: 'pastor hierba redil baston', redil: 'oveja puerta pastor muro', muerte: 'calavera hueso tumba', hueso: 'calavera', guerra: 'espada lanza escudo casco armadura guerrero flecha arco', guerrero: 'espada lanza escudo casco armadura', armadura: 'casco escudo espada guerrero', reino: 'corona trono cetro rey', rey: 'corona trono cetro manto', trono: 'corona rey', corona: 'rey',
    carcel: 'cadena puerta', cadena: 'carcel', tormenta: 'rayo nube viento lluvia ola', barco: 'mar ola agua arca', arca: 'barco', luz: 'lampara antorcha', ala: 'ave', mar: 'ola agua', rio: 'agua', ola: 'mar agua', agua: 'ola', pez: 'agua mar', lluvia: 'agua nube tormenta', pozo: 'agua', fuego: 'humo ceniza antorcha', horno: 'fuego humo', lampara: 'fuego', antorcha: 'fuego', altar: 'fuego humo roca', incienso: 'humo', zarza: 'espina rama hoja', monte: 'roca', muro: 'roca puerta', ciudad: 'muro puerta torre casa', casa: 'puerta ventana muro', templo: 'columna puerta altar', tumba: 'roca muerte lienzo', cueva: 'roca',
    arbol: 'raiz rama hoja fruto', cedro: 'arbol raiz rama', olivo: 'arbol rama hoja', higuera: 'arbol raiz hoja', vid: 'rama hoja raiz fruto brote', semilla: 'raiz brote arbol', trigo: 'semilla', rama: 'arbol hoja', carro: 'caballo', jinete: 'caballo', caballo: 'jinete', serpiente: '', barro: 'vasija', vasija: 'barro', mesa: 'copa pan', copa: 'vino', libro: 'sello', desierto: 'arena roca', cruz: 'clavo', crucificar: 'cruz clavo', clavo: 'cruz', volar: 'ave', viento: 'polvo hoja' };
  var FORMAS = { es: {}, en: {} }, TIPO = {};
  [[VIVOS, 'vivo'], [COSAS, 'cosa'], [SIEMPRE, 'siempre'], [APOYO, 'apoyo']].forEach(function (g) { g[0].forEach(function (c) {
    TIPO[c.id] = g[1];
    c.es.forEach(function (w) { [w, w + 's', w + 'es', w.replace(/z$/, 'ces')].forEach(function (x) { FORMAS.es[x] = FORMAS.es[x] || c.id; }); });
    c.en.forEach(function (w) { [w, w + 's', w + 'es'].forEach(function (x) { FORMAS.en[x] = FORMAS.en[x] || c.id; }); });
  }); });
  /* palabras con dos sentidos: solo cuentan con un artículo o adjetivo delante */
  var DOBLES = { es: { vino: 'vino', sal: 'sal' }, en: { bow: 'arco', bear: 'oso', bears: 'oso', cross: 'cruz', well: 'pozo', scales: 'balanza', skins: 'piel' } };
  var DELANTE = { es: /^(el|la|del|de|con|su|tu|mi|buen|una|y)$/, en: /^(a|the|his|her|my|your|their|of|with|broken|and)$/ };
  function llano(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9ñ:.,;!?\-–]+/g, ' ').trim(); }
  function tokens(s) { return llano(s).replace(/[^a-z0-9ñ]+/g, ' ').trim().split(' ').filter(Boolean); }
  function conceptos(s, l) {
    var t = tokens(s), v = {}, out = [];
    t.forEach(function (w, i) {
      var id = FORMAS[l][w];
      if (!id && DOBLES[l][w] && DELANTE[l].test(t[i - 1] || '') && !(w === 'bow' && t[i + 1] === 'down') && !(w === 'vino' && /^(y|su)$/.test(t[i - 1]))) id = DOBLES[l][w];
      if (id === 'muro' && w === 'cerca' && !/^(la|una)$/.test(t[i - 1] || '')) id = null;
      if (id === 'hoja' && t[i + 1] === 'esta') id = null;
      if (id === 'lanza' && w === 'lanza' && /^(que|se|lo|la|le)$/.test(t[i - 1] || '')) id = null;   /* «que lanza semillas» es verbo */
      if (id && !v[id]) { v[id] = 1; out.push(id); }
    });
    return out;
  }

  /* ---- Citas ---- */
  var NOMBRES = null;
  function nombres() {
    if (NOMBRES) return NOMBRES;
    var l = []; LIBROS.forEach(function (b, i) { [b.es, b.en].concat(b.mas).forEach(function (n) { l.push([tokens(n).join(' '), i, false]); }); b.abr.forEach(function (n) { l.push([n.trim(), i, true]); }); });
    l.sort(function (a, b) { return b[0].length - a[0].length; }); return (NOMBRES = l);
  }
  function referencia(texto) {
    var t = ' ' + llano(texto).replace(/[;!?]/g, ' ').replace(/\b(primera|first|1ra|1era|1st|1a)\b/g, '1').replace(/\b(segunda|second|2da|2nd|2a)\b/g, '2').replace(/\b(tercera|third|3ra|3rd|3a)\b/g, '3').replace(/\biii (?=[a-z])/g, '3 ').replace(/\bii (?=[a-z])/g, '2 ').replace(/\bi (?=(samuel|reyes|kings|cronicas|chronicles|corint|tesal|thess|timot|pedro|peter|juan|john))/g, '1 ')
      .replace(/\b([123]) ?(?:de|a los|carta a los|epistola a los|carta de|epistola de) /g, '$1 ').replace(/\b([123])(?=[a-z])/g, '$1 ').replace(/\b(san|santo|saint|st\.?|capitulo|chapter|cap\.?)\b/g, ' ').replace(/\s+/g, ' ') + ' ';
    var l = nombres();
    for (var i = 0; i < l.length; i++) {
      var m = t.match(new RegExp('[ .,]' + l[i][0] + '\\.? (\\d{1,3})(?: ?[:.,] ?(\\d{1,3})| (\\d{1,3}))?(?: ?[-–] ?(\\d{1,3}))?(?=[ .,])'));
      if (!m) continue;
      if (/^[a-z]/.test(l[i][0]) && new RegExp('[123] ' + l[i][0]).test(t) && LIBROS.some(function (b) { return tokens(b.es).join(' ') === '1 ' + l[i][0] || tokens(b.en).join(' ') === '1 ' + l[i][0]; })) continue;
      var cap = +m[1], v1 = +(m[2] || m[3] || 0), v2 = +(m[4] || 0), b = l[i][1];
      if (l[i][2] && !v1) continue;
      if (CAPS[b] === 1 && !v1 && cap > 1) { v1 = cap; cap = 1; }
      if (cap < 1 || cap > CAPS[b]) continue;
      var r = { libro: b, cap: cap }; if (v1) r.v1 = v1; if (v2 > v1) r.v2 = v2; return r;
    }
    return null;
  }
  function etiqueta(r, l) { return LIBROS[r.libro][l === 'en' ? 'en' : 'es'] + ' ' + r.cap + (r.v1 ? ':' + r.v1 + (r.v2 ? '-' + r.v2 : '') : ''); }

  /* ---- Textos ---- */
  function cargar(que) {
    if (textos[que]) return Promise.resolve(true);
    if (que === 'literal_en') return cargar('en');
    if (!pidiendo[que]) pidiendo[que] = fetch('datos/biblia/' + ARCHIVO[que] + '.json').then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then(function (d) { textos[que] = d; return true; }).catch(function () { delete pidiendo[que]; return false; });
    return pidiendo[que];
  }
  function versiculos(r, que) {
    var d = textos[que], c = r && d && d.libros[r.libro] && d.libros[r.libro][r.cap - 1]; if (!c) return [];
    var a = r.v1 || 1, z = r.v1 ? (r.v2 || r.v1) : c.length, out = [];
    for (var v = a; v <= Math.min(z, c.length); v++) if (c[v - 1]) out.push({ libro: r.libro, cap: r.cap, v: v, t: c[v - 1], cita: etiqueta({ libro: r.libro, cap: r.cap, v1: v }, que === 'literal' ? 'es' : que) });
    return out;
  }

  /* ---- Escenas sacadas del propio texto ---- */
  var FUERTE = { es: /^(romp|rompi|quebr|partio|part[ei]|ard|arde|quem|devor|trag|aplast|pis[oa]|cay|caer|cae|derrib|hund|tembl|rug|vola|vuela|clav|atraves|derram|brill|desat|arranc|sacud|golpe|hiri|hier|corr|salt|sali|sale|sub|detuv|abri|abre|cubr|persig|estall|derrit|sec[oó])/, en: /^(break|broke|split|burn|devour|swallow|crush|trampl|fall|fell|collaps|sink|sank|rose|shak|shook|trembl|roar|fly|flew|pierc|pour|shin|open|shut|tear|tore|str[iu][kc]|run|ran|leap|consum|melt|cover|smite|came|come|went|stood)/ };
  var DIOS = { es: /\b(senor|dios|jehova|cristo|jesus|espiritu|altisimo|todopoderoso)\b/, en: /\b(lord|god|yahweh|christ|jesus|spirit|almighty)\b/ };
  var PERSONA = { es: /\b(yo|me|mi|mis|conmigo|te|ti|tu|tus|contigo|nos|nuestro|nuestra|nuestros|nuestras|ustedes)\b/, en: /\b(i|me|my|you|your|yours|we|us|our|ours)\b/ };
  var HABLA = { es: /\b(dijo|dijeron|dice|dicen|respondi|pregunt|diciendo|digo|digan|declara)/, en: /\b(said|says|say|answered|asked|saying|tell|told|declares)\b/ };
  var PRONOMBRE = { es: /^(el|ella|ellos|ellas|eso|esto|esta|este|quien|que|cual)$/, en: /^(he|she|they|it|this|these|that|who|which|there)$/ };
  var MUDAS = { es: /^(y|e|pero|porque|pues|entonces|asi|ni|o|sino|aunque|tambien|luego|ademas|por eso|sin embargo|he aqui|si|para|mientras|alli|finalmente|de pronto,?|de repente,?|de inmediato)\s+/i, en: /^(and|but|for|so|then|nor|or|yet|also|because|behold|therefore|if|to|while|suddenly|immediately)\s+/i };
  var PLANAS = { es: /^(El|La|Los|Las|Un|Una|Unos|Unas|Su|Sus|En|De|Del|Con|Como|Desde|Sobre|Hay|Había|Todo|Todos|Toda|Todas|Al|Por|Cada|Entre)(?=\s|$)/, en: /^(The|A|An|His|Her|Their|In|On|With|From|There|All|Every|Its|Out|As|At|Like|Over|Under)\b/ };
  function puntaje(frase, l) {
    var c = conceptos(frase, l), t = tokens(frase), ll = ' ' + t.join(' ') + ' ', p = 0;
    var cosas = c.filter(function (x) { return TIPO[x] === 'vivo' || TIPO[x] === 'cosa'; }).length, cuerpo = c.filter(function (x) { return TIPO[x] === 'siempre'; }).length;
    if (!cosas && cuerpo < 2) return -9;
    p += Math.min(3, cosas) * 3 + Math.min(2, cuerpo);
    if (t.some(function (w) { return FUERTE[l].test(w); })) p += 2;
    if (DIOS[l].test(ll)) p -= 3; if (PERSONA[l].test(ll)) p -= 2; if (HABLA[l].test(ll)) p -= 4; if (l === 'es' && t.some(function (w) { return w.length > 5 && /[ai]ste$/.test(w) && w !== 'triste'; })) p -= 2;
    if (PRONOMBRE[l].test(t[0]) && !/^(El|Este|Esta) [a-zñáéíóú]+/.test(frase.trim()) ) p -= 3;
    if (/^ (no|not|ni|nor|nunca|never) /.test(ll)) p -= 6; else if (/ (no|not|ni|nor|nunca|never) /.test(ll)) p -= 3; if (/\d/.test(ll)) p -= 1; if (t.length > 15) p -= 1; if (t.length < 5) p -= 1;
    return p;
  }
  function pule(s, l) {
    s = s.replace(/["“”«»‘’()\[\]—]/g, ' ').replace(/- /g, ' ').replace(/\s+/g, ' ').trim().replace(/^[,;:.\s¿¡]+|[,;:.\s!?]+$/g, '');
    for (var i = 0; i < 2; i++) s = s.replace(MUDAS[l], ''); s = s.trim();
    var primera = tokens(s.split(' ')[0])[0];
    if (PLANAS[l].test(s) || FORMAS[l][primera] || (l === 'es' && /^\S+(ó|aron|ieron|ando|iendo|aba|aban|ían|ará|erá|irá)$/.test(s.split(' ')[0]))) s = s.charAt(0).toLowerCase() + s.slice(1);
    return s;
  }
  /* La mejor frase dibujable de cada versículo, de más fuerte a más floja. */
  function escenas(versos, l) {
    var out = [];
    versos.forEach(function (v) {
      var mejor = null;
      (v.t.match(/[^.;:!?]+[.;:!?]*/g) || []).forEach(function (o) {
        var duda = /[¿?]/.test(o) ? 3 : 0;
        var trozos = o.split(/,\s*|\s+(?=(?:mientras|cuando|while|when|porque|because)\s)/).filter(function (x) { return x && x.trim(); });
        for (var i = 0; i < trozos.length; i++) for (var n = 1; n <= 3 && i + n <= trozos.length; n++) {
          var f = pule(trozos.slice(i, i + n).join(', '), l), w = f.split(' ').length;
          if (w < 4 || w > 19 || f.length < 16 || f.length > 125) continue;
          var p = puntaje(f, l) - (i ? 0.3 : 0) - duda; if (p >= 4 && (!mejor || p > mejor.p)) mejor = { texto: f, p: p, cita: v.cita, v: v };
        }
      });
      if (mejor) out.push(mejor);
    });
    return out.sort(function (a, b) { return b.p - a.p; });
  }

  /* ---- Temas: «miedo», «libertad»… ---- */
/* Tema → pasajes ricos en imágenes. El texto sale siempre de la Biblia; aquí solo se dice dónde mirar. */
  var TEMAS = [
    ['miedo temor fear afraid terror', 'Salmo 91;Isaías 43:1-7;Marcos 4:35-41;Daniel 6:16-24;Salmo 27;Mateo 14:22-33;Éxodo 14:10-31'],
    ['ansiedad estres preocupacion anxiety worry stress', 'Mateo 6:25-34;Salmo 55;Salmo 42;1 Reyes 19:4-13;Salmo 94:16-23;Jonás 2'],
    ['fuerza fortaleza fuerte strength strong', 'Salmo 18;Isaías 40:26-31;Jueces 14:5-9;Jueces 16;Habacuc 3:17-19;Salmo 46;Efesios 6:10-18'],
    ['esperanza hope', 'Ezequiel 37:1-14;Isaías 11:1-9;Job 14:7-9;Zacarías 9:9-17;Apocalipsis 21;Joel 2:21-32'],
    ['perdon perdonar forgiveness forgive', 'Lucas 15;Isaías 1:18-20;Miqueas 7:18-20;Juan 8:1-12;Salmo 51;Zacarías 3'],
    ['paz calma peace calm', 'Marcos 4:35-41;Isaías 2:2-5;Isaías 11:1-9;Salmo 23;Salmo 46;Miqueas 4:1-4'],
    ['gratitud gracias agradecimiento thanks gratitude thankful', 'Salmo 103;Salmo 65;Lucas 17:11-19;Salmo 104;Salmo 116'],
    ['sanidad salud sanar sanacion healing heal', 'Marcos 5:21-43;Juan 9:1-12;2 Reyes 5:1-14;Malaquías 4;Números 21:4-9;Ezequiel 47:1-12'],
    ['tristeza dolor llanto depresion sadness grief pain', 'Salmo 42;Salmo 69;Lamentaciones 3;Salmo 6;Job 30;Salmo 126'],
    ['soledad solo abandonado lonely alone', 'Salmo 22;Salmo 102;1 Reyes 19:4-13;Génesis 21:14-20;Salmo 69;Salmo 142'],
    ['libertad libre freedom free', 'Hechos 12:5-11;Hechos 16:23-34;Éxodo 14:21-31;Salmo 107:10-16;Salmo 124;Isaías 61'],
    ['victoria triunfo ganar victory win', '1 Samuel 17:38-51;Josué 6;Apocalipsis 19:11-21;Éxodo 15:1-12;Jueces 7:16-22;Salmo 18:28-42'],
    ['juicio ira judgment wrath', 'Nahum 1;Apocalipsis 6;Joel 2:1-11;Sofonías 1;Isaías 13;Amós 5;Malaquías 4'],
    ['proteccion refugio cuidado protection refuge shelter', 'Salmo 91;Salmo 18:1-19;Zacarías 2;Salmo 61;Éxodo 12:21-28;Salmo 57'],
    ['guerra batalla lucha war battle fight', 'Efesios 6:10-18;Salmo 18:28-42;Joel 3:9-16;Apocalipsis 19:11-21;2 Samuel 23:8-23;Jeremías 51:20-26'],
    ['amor amar love', 'Cantares 8:6-7;Oseas 11;Lucas 15:11-32;Juan 13:1-17;Cantares 2;Oseas 2:14-23'],
    ['fe creer confianza faith trust believe', 'Mateo 14:22-33;Hebreos 11;Génesis 22:1-14;Mateo 17:20;Daniel 3;Josué 3;Mateo 7:24-27'],
    ['gozo alegria joy happiness', 'Salmo 126;Salmo 98;Isaías 55;Salmo 150;Isaías 35;Lucas 15:3-10'],
    ['muerte death', '1 Corintios 15:51-57;Oseas 13;Ezequiel 37:1-14;Apocalipsis 6;Isaías 25;Salmo 18:4-6'],
    ['resurreccion vida resurrection life', 'Mateo 28;Ezequiel 37:1-14;Juan 11:38-44;Apocalipsis 1:12-18;Isaías 26:19;Lucas 24'],
    ['tormenta tempestad storm', 'Marcos 4:35-41;Salmo 107:23-30;Jonás 1;Hechos 27;Job 38;Salmo 29;Nahum 1'],
    ['descanso cansancio cansado rest tired weary', '1 Reyes 19:4-13;Mateo 11:28-30;Isaías 40:26-31;Salmo 23;Salmo 121;Éxodo 33:12-23'],
    ['sabiduria wisdom', 'Proverbios 8;Proverbios 30;Job 28;Proverbios 6:6-11;Eclesiastés 12;Santiago 3'],
    ['orgullo soberbia pride', 'Daniel 4;Ezequiel 28;Génesis 11:1-9;Isaías 14;Job 41;Daniel 5'],
    ['provision hambre provision hunger', 'Éxodo 16;1 Reyes 17;Juan 6:1-15;2 Reyes 4:1-7;Mateo 6:25-34;Salmo 104'],
    ['mision proclamar evangelizar mission', 'Mateo 5:13-16;Isaías 6;Lucas 5:1-11;Jeremías 1;Ezequiel 3;Apocalipsis 14'],
    ['pecado tentacion sin temptation', 'Génesis 3;Génesis 4:1-12;Santiago 1:12-18;Mateo 4:1-11;Isaías 1;Proverbios 7'],
    ['justicia justice', 'Amós 5;Salmo 72;Miqueas 6;Isaías 59;Mateo 21:12-22;Salmo 94'],
    ['tiempo time', 'Eclesiastés 3;Eclesiastés 12;Salmo 90;Isaías 40:6-8;Santiago 4:13-17'],
    ['avivamiento revival', 'Hechos 2;Joel 2:21-32;Ezequiel 37:1-14;1 Reyes 18:30-39;Habacuc 3'],
    ['poder power', 'Éxodo 19:16-20;Salmo 29;Job 38;Habacuc 3;Nahum 1;Apocalipsis 1:12-18'],
    ['espiritu spirit pentecostes pentecost', 'Mateo 3:16;Hechos 2:1-4;Juan 3:8;Ezequiel 37:9-10;Isaías 44:3-4;Génesis 1:2'],
    ['gracia misericordia grace mercy', 'Isaías 55;Lucas 15:11-32;Juan 8:1-12;Oseas 2:14-23;Oseas 11;Rut 2;Miqueas 7:18-20'],
    ['familia hijos family', 'Salmo 128;Salmo 127;Rut 2;Génesis 6:13-22;Proverbios 31:10-31;Deuteronomio 6:4-9']
  ].map(function (x) { return { pide: x[0].split(' '), refs: x[1].split(';') }; });
  var COMUNES = /^(para|como|donde|cuando|sobre|entre|desde|hacia|hasta|pero|porque|esta|este|esto|todo|toda|todos|cada|tiene|hace|quiero|diseno|idea|frase|camiseta|gorra|with|from|that|this|into|over|your|have|every|about|design|shirt|unos|unas|una|uno|los|las|del|que|con|the|and|dios|god|jesus|muy|mas|bebe|bebes|baby)$/;
  /* Leyes, censos y planos de obra nombran muchas cosas, pero no son escenas. */
  function deTramite(b, c) { return b === 2 || b === 3 || b === 12 || b === 14 || b === 15 || (b === 1 && c >= 21 && c !== 32 && c !== 33 && c !== 34) || (b === 10 && (c === 6 || c === 7)) || (b === 13 && c < 6) || (b === 25 && c >= 40 && c !== 47) || (b === 4 && c >= 12 && c <= 27) || (b === 5 && c >= 13 && c <= 21); }
  function porTema(texto, l) {
    var d = textos[l]; if (!d) return [];
    var grupos = [], guiados = [], vistas = {}, out = [];
    function mete(e) { var s = tokens(e.texto).slice(0, 5).join(' '); if (vistas[e.cita] || vistas[s] || out.length >= 36) return; vistas[s] = vistas[e.cita] = 1; out.push(e); }
    tokens(texto).forEach(function (w) {
      if (w.length < 2 || COMUNES.test(w) || /^\d+$/.test(w)) return;
      var tm = TEMAS.filter(function (x) { return x.pide.indexOf(w) !== -1; })[0]; if (tm) { guiados.push(tm); return; }
      if (w.length < 4) return;
      var id = FORMAS[l][w], conc = id && VIVOS.concat(COSAS).filter(function (c) { return c.id === id; })[0];
      /* primero la palabra exacta (gallo); si apenas sale, sus parientes (ave, pájaro…) */
      if (conc) { var exacta = new RegExp('\\b' + w.replace(/(?:es|s)$/, '') + '(?:s|es)?\\b'), veces = 0; d.libros.some(function (cs) { return cs.some(function (vs) { return vs.some(function (t) { return exacta.test(llano(t)) && ++veces > 5; }); }); }); if (veces > 5) { grupos.push(exacta); return; } }
      grupos.push(new RegExp('\\b(?:' + (conc ? conc[l].map(function (x) { return x + '(?:s|es)?\\b'; }) : [w.length > 5 ? w.slice(0, -2) : w.replace(/s$/, '')]).join('|') + ')'));
    });
    /* un tema conocido: tres escenas por pasaje, turnándose */
    guiados.forEach(function (tm) {
      var listas = tm.refs.map(function (x) { return escenas(versiculos(referencia(x), l), l).slice(0, 5); });
      for (var n = 0; n < 5; n++) listas.forEach(function (li) { if (li[n]) mete(li[n]); });
    });
    if (grupos.length) {
      var pide = guiados.length ? grupos.length : Math.min(2, grupos.length), hallados = [], porCap = {};
      d.libros.forEach(function (caps, b) { caps.forEach(function (vs, c) { vs.forEach(function (t, i) {
        if (!t || t.length > 300) return; var ll = llano(t), n = grupos.filter(function (g) { return g.test(ll); }).length;
        if (n >= pide) hallados.push({ libro: b, cap: c + 1, v: i + 1, t: t, n: n, cita: etiqueta({ libro: b, cap: c + 1, v1: i + 1 }, l) });
      }); }); });
      escenas(hallados, l).map(function (e) { e.p += e.v.n * 2 + (grupos.filter(function (g) { return g.test(llano(e.texto)); }).length * 3) - (deTramite(e.v.libro, e.v.cap) ? 8 : 0); return e; }).sort(function (a, b) { return b.p - a.p; }).forEach(function (e) {
        var k = e.v.libro + '.' + e.v.cap; if (e.p < 6 || (porCap[k] = (porCap[k] || 0) + 1) > 2) return; mete(e);
      });
    }
    return out;
  }

  /* ---- Revisor: ¿la idea se apoya en el texto? ----
     agrega = [{ cosa, por }]: objeto que exagera algo dicho en el texto. Nunca vale para seres vivos. */
  function respaldo(idea, versos, l, agrega, mio) {
    var hay = {}, directo = {}; versos.forEach(function (v) { conceptos(v.t, l).forEach(function (c) { directo[c] = hay[c] = 1; }); });
    Object.keys(directo).forEach(function (c) { (IMPLICA[c] || '').split(' ').filter(Boolean).forEach(function (x) { hay[x] = 1; }); });
    var todo = ' ' + versos.map(function (v) { return tokens(v.t).join(' '); }).join(' ') + ' ', permitidos = {};
    (agrega || []).slice(0, 4).forEach(function (a) { var ids = a && a.cosa ? (TIPO[a.cosa] ? [a.cosa] : conceptos(a.cosa, l)) : [], por = tokens((a && a.por) || '')[0] || '#'; if (todo.indexOf(' ' + por.slice(0, Math.max(4, por.length - 2))) !== -1 || directo[a && a.por]) ids.forEach(function (x) { if (TIPO[x] !== 'vivo') permitidos[x] = 1; }); });
    /* lo que la persona escribió manda: siempre está autorizado */
    var suyos = mio ? conceptos(mio, l) : [], mis = mio ? tokens(mio).filter(function (w) { return w.length > 3; }) : []; suyos.forEach(function (x) { hay[x] = 1; });
    var c = conceptos(idea, l), usaLoSuyo = c.some(function (x) { return suyos.indexOf(x) !== -1; }) || tokens(idea).some(function (w) { return mis.indexOf(w) !== -1; }), base = c.filter(function (x) { return TIPO[x] === 'siempre' ? directo[x] : hay[x]; });
    var sueltas = c.filter(function (x) { return (TIPO[x] === 'vivo' || TIPO[x] === 'cosa') && !hay[x] && !permitidos[x]; });
    return { ok: (base.length > 0 || usaLoSuyo) && !sueltas.length, base: base, sueltas: sueltas };
  }
  /* Sustantivos con artículo («un tigre», «a huge tiger») que ni el texto ni la tabla conocen: así se cuelan los inventos que la tabla no previó. */
  var ARTICULO = { es: /^(un|una|unos|unas|el|la|los|las|su|sus|dos|tres|cuatro|siete|mil)$/, en: /^(a|an|the|his|her|its|their|two|three|four|seven)$/ };
  var CORTE = { es: /^(que|de|del|en|con|sin|y|o|a|al|por|para|sobre|bajo|entre|desde|hasta|hacia|tras|ante|contra|como|mientras|cuando|donde|se|lo|le|no|es|son|cuyo|cuya|junto|frente|detras|delante|dentro|fuera|un|una|el|la|los|las|su|sus)$/, en: /^(that|which|who|whose|of|in|on|at|with|without|and|or|to|by|for|over|under|between|from|into|onto|out|off|up|down|through|against|like|as|while|when|where|is|are|not|a|an|the|his|her|its|their|before|behind|beside|around|across|above|below|inside)$/ };
  var NEUTRAS = { es: 'enorme gran grande gigante pequeno pequena diminuto diminuta solo sola unico unica mismo misma primer primera ultimo ultima otro otra viejo vieja nuevo nueva antiguo antigua joven medio media propio todo toda mitad mundo cielo cielos suelo tierra noche dia amanecer lado lados borde bordes centro fondo forma gesto silencio peso fuerza hombre hombres mujer mujeres nino nina muchacho hijo hija padre madre persona gente multitud figura figuras silueta mancha grieta grietas fila monton punta orilla paso pasos golpe golpes corte reflejo espacio interior exterior grito gritos abrazo voz nombre palabra palabras final principio vez veces salida mandato horizonte escena momento caida vuelta resto parte trozo trozos pedazo pedazos eco filo hueco brillo animal animales aire palmo punado siluetas grupo musculo eslabon asta marca marcas par tamano espectador piso', en: 'huge big giant great enormous small tiny little single lone only same first last other another old new ancient young half own whole world sky heaven heavens ground earth night day dawn side sides edge edges center bottom middle shape gesture silence weight strength man men woman women boy girl son daughter father mother child person people crowd figure figures silhouette stain crack cracks row pile tip shore step steps blow blows cut reflection space inside outside scream voice name word words end beginning time times way moment fall rest part piece pieces echo gap glow animal animals air floor back pair handful peak beak mark marks shoot group size viewer pole flag oversized calm silhouettes silhouette sheepskin pillow muscle full suit link' };
  Object.keys(NEUTRAS).forEach(function (l) { var o = {}; NEUTRAS[l].split(' ').forEach(function (w) { o[w] = 1; }); NEUTRAS[l] = o; });
  function desconocidas(idea, versos, l, agrega, mio) {
    var t = tokens(idea), todo = ' ' + versos.map(function (v) { return tokens(v.t).join(' '); }).join(' ') + ' ', dichas = (agrega || []).reduce(function (s, a) { return s.concat(tokens(a && a.cosa)); }, tokens(mio || '')), fuera = [];
    for (var i = 0; i < t.length; i++) {
      if (!ARTICULO[l].test(t[i])) continue;
      var f = []; for (var j = i + 1; j < t.length && f.length < 3 && !CORTE[l].test(t[j]); j++) f.push(t[j]);
      if (/^(como|fuera|parece|parecen|like|as)$/.test(t[i - 1] || '')) continue;                       /* una comparación no añade nada a la escena */
      if (l === 'es' && /^(la|las|los|lo)$/.test(t[i]) && /(ea|eaba|aba|ia|en|an)$/.test(t[i + 1] || '') && !FORMAS.es[t[i + 1]]) continue;   /* «la golpea»: pronombre */
      /* en español el nombre va pegado al artículo (salvo «un enorme…»); en inglés puede ir detrás de sus adjetivos */
      var q = f.filter(function (w) { return !NEUTRAS[l][w] && !(l === 'en' && /(ing|ed)$/.test(w)); });
      if (l === 'es') { var n1 = f.filter(function (w) { return !/^(enorme|gran|gigante|pequen[oa]s?|diminut[oa]s?|viej[oa]s?|nuev[oa]s?|antigu[oa]s?|jovenes|joven|sol[oa]|unic[oa]|propi[oa]s?|mism[oa]s?|primer|primera|ultim[oa]|otr[oa]s?|tod[oa]s?|medi[oa])$/.test(w); })[0]; q = n1 && !NEUTRAS.es[n1] ? [n1] : []; }
      if (q.length && !q.some(function (w) { return FORMAS[l][w] || dichas.indexOf(w) !== -1 || todo.indexOf(' ' + (w.length > 5 ? w.slice(0, -2) : w.length > 3 ? w.replace(/s$/, '') : w + ' ')) !== -1; })) fuera.push(q[0]);
    }
    return fuera;
  }
  /* El versículo que mejor sostiene una idea ya escrita. */
  function citaDe(idea, versos, l) {
    var c = conceptos(idea, l), w = tokens(idea).filter(function (x) { return x.length > 4; }).map(function (x) { return x.slice(0, 5); }), mejor = null;
    versos.forEach(function (v) {
      var cv = conceptos(v.t, l), im = {}; cv.forEach(function (x) { (IMPLICA[x] || '').split(' ').forEach(function (y) { im[y] = 1; }); });
      var tv = ' ' + tokens(v.t).join(' '), p = c.reduce(function (s, x) { return s + (cv.indexOf(x) !== -1 ? (TIPO[x] === 'siempre' ? 1 : 2) : (im[x] ? 0.6 : 0)); }, 0) + w.filter(function (x) { return tv.indexOf(' ' + x) !== -1; }).length;
      if (p > 0) p += cv.length / 100;   /* a igualdad, el versículo que más nombra */
      if (p > 0 && (!mejor || p > mejor.p)) mejor = { p: p, cita: v.cita };
    });
    return mejor ? mejor.cita : '';
  }

  /* La idea sin su cita: «un gato en el foso de Daniel 6» → «un gato en el foso» */
  function sinCita(t) {
    var w = String(t || '').trim().split(/\s+/), corte = null;
    if (!referencia(t)) return String(t || '').trim();
    for (var i = 0; i < w.length; i++) for (var n = 1; n <= 6 && i + n <= w.length; n++) if (referencia(w.slice(i, i + n).join(' '))) { if (!corte || i > corte[0] || (i === corte[0] && n > corte[1])) corte = [i, n]; }
    if (!corte) return String(t).trim();
    while (corte[0] > 0 && /^(1|2|3|primera|segunda|tercera|i|ii|iii|san)$/i.test(w[corte[0] - 1])) { corte[0]--; corte[1]++; }
    var antes = w.slice(0, corte[0]), quita = /^(de|del|el|la|en|con|y|según|segun|salmo|libro|of|from|in|the|psalm|book|,|-|·)$/i; while (antes.length && quita.test(antes[antes.length - 1])) antes.pop();
    return antes.concat(w.slice(corte[0] + corte[1])).join(' ').replace(/^[\s,;:.\-·]+|[\s,;:.\-·]+$/g, '');
  }

  /* ---- Guía para el prompt ---- */
  function anotar(texto, cita) { if (texto && cita) registro[tokens(texto).join(' ')] = cita; }
  /* Lo que propuso un chat de IA no cuenta como «lo que pidió la persona». Si ella lo cambia, ya es suyo. */
  var propuestas = {};
  function deLaIA(texto) { if (texto) propuestas[tokens(texto).join(' ')] = 1; }
  function citaAnotada(texto) {
    var k = tokens(texto).join(' '); if (registro[k]) return registro[k];
    try { ['gospel_es', 'gospel_en'].forEach(function (m) { (window.listPersonalBanks ? window.listPersonalBanks(m) : []).forEach(function (b) { Object.keys(b.citas || {}).forEach(function (t) { registro[tokens(t).join(' ')] = b.citas[t]; }); }); }); } catch (e) { /* sin bancos */ }
    return registro[k] || '';
  }
  function pasajesDe(idea) {
    var r = referencia(idea); if (r) return [r];
    var I = window.IdeasDibujo; return I && I.refsDe ? I.refsDe(idea) : [];
  }
  function guia(o) {
    var l = o.espanol === false ? 'en' : 'es', d = textos[l]; if (!d) return '';
    var elegidos = [], vistos = {}, largo = 0;
    function mete(v) { var k = v.cita; if (vistos[k] || elegidos.length >= 5 || (elegidos.length && largo + v.t.length > 900)) return; vistos[k] = 1; largo += v.t.length; elegidos.push(v); }
    var delMotivo = (o.motivos || []).filter(Boolean).map(citaAnotada).filter(Boolean).map(referencia).filter(Boolean);
    delMotivo.forEach(function (r) { versiculos(r, l).forEach(mete); });
    pasajesDe(o.concepto).forEach(function (r) {
      var vs = versiculos(r, l); if (r.v1) return vs.forEach(mete);
      if (!vs.length) return;
      escenas(vs, l).slice(0, 5).forEach(function (e) { mete(e.v); }); if (!elegidos.length) vs.slice(0, 3).forEach(mete);
    });
    if (!elegidos.length) return '';
    elegidos.sort(function (a, b) { return a.libro - b.libro || a.cap - b.cap || a.v - b.v; });
    var s = 'TEXTO DEL PASAJE (' + d.nombre + '; es la base del dibujo y NO se imprime): ' + elegidos.map(function (v) { return v.cita + ' «' + v.t.replace(/[“”"«»]/g, '').trim() + '»'; }).join(' · ') + '. Dibuja lo que este texto nombra. Puedes exagerarlo o darle fuerza, pero no le añadas personajes, animales ni hechos que no están.';
    /* lo que pidió la persona y el texto no trae (un panda, una guitarra…) no es un invento de la IA */
    var suyo = (o.motivos || []).concat([sinCita(o.concepto)]).filter(function (x, i, a) { return x && a.indexOf(x) === i && !propuestas[tokens(x).join(' ')]; }).filter(function (x) { return respaldo(x, elegidos, l).sueltas.length || desconocidas(x, elegidos, l).length; });
    if (suyo.length) s += ' EXCEPCIÓN: lo que pidió la persona («' + suyo.join('», «') + '») manda y está autorizado aunque el pasaje no lo nombre: va de protagonista, y el pasaje pone la escena y el sentido.';
    if (o.sinFrase) s += ' La frase sale de lo que dice este texto, dicha con otras palabras.';
    if (o.literal) {
      var ref = (referencia(o.concepto) || {}).v1 ? referencia(o.concepto) : delMotivo[0], q = l === 'en' ? 'en' : 'literal', lit = ref && textos[q] ? versiculos({ libro: ref.libro, cap: ref.cap, v1: ref.v1, v2: ref.v2 && ref.v2 - ref.v1 < 3 ? ref.v2 : 0 }, q) : [];
      if (lit.length) s += '\nVERSÍCULO LITERAL (' + textos[q].nombre + ', dominio público; es lo único que se copia): «' + lit.map(function (v) { return v.t.replace(/[“”"«»]/g, '').trim(); }).join(' ') + '» — ' + etiqueta(ref, l) + '. Usa ese texto tal cual, o un solo tramo seguido de él; no lo reescribas ni lo completes de memoria.';
    }
    return s;
  }

  /* ---- Carga a tiempo ---- */
  function necesita(e) {
    if (!e || !/^gospel/.test(e.mercado || '') || !String(e.concepto || '').trim()) return [];
    var l = e.idioma === 'en' || (e.idioma !== 'es' && e.mercado === 'gospel_en') ? 'en' : 'es', q = [l]; if (e.literal && l === 'es') q.push('literal');
    return q.filter(function (x) { return !textos[x]; });
  }
  function preparar(e) {
    var q = necesita(e); if (!q.length) return Promise.resolve(true);
    return Promise.race([Promise.all(q.map(cargar)).then(function (r) { return r.every(Boolean); }), new Promise(function (ok) { setTimeout(function () { ok(false); }, 9000); })]);
  }
  function estadoPagina() { var v = function (i) { var x = document.getElementById(i); return x ? x.value : ''; }; return { concepto: v('concept'), mercado: v('market'), idioma: v('language'), literal: v('paraphraseTone') === 'literal_corto' }; }
  if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('DOMContentLoaded', function () {
    var ids = /^(concept|market|brand|language|paraphraseTone|presetTaller)$/, t = null, va = function (e) { if (e && !ids.test((e.target && e.target.id) || '')) return; clearTimeout(t); t = setTimeout(function () { preparar(estadoPagina()); }, 300); };
    document.addEventListener('input', va); document.addEventListener('change', va); setTimeout(va, 1200);
  });
  window.Biblia = { LIBROS: LIBROS, TIPO: TIPO, referencia: referencia, etiqueta: etiqueta, cargar: cargar, listo: function (q) { return !!textos[q]; }, versiculos: versiculos, conceptos: conceptos, escenas: escenas, porTema: porTema, respaldo: respaldo, desconocidas: desconocidas, citaDe: citaDe, sinCita: sinCita, guia: guia, anotar: anotar, deLaIA: deLaIA, citaAnotada: citaAnotada, necesita: necesita, preparar: preparar, estadoPagina: estadoPagina, tokens: tokens };
})();
