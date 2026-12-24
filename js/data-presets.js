/* Presets de flujo y grupos de estilo por tipo de diseño (Taller POD).
   Cada preset llena los selectores del Taller. Los grupos de estilo evitan que los
   estilos suaves salgan por sorteo en diseños de objeto/escena y tipografía por capas. */
(function () {
const FUERTE=['Dark Tattoo','Irezumi / Wabori','Tattoo Old School','Grabado / Linóleo','Neoexpresionismo','Blueprint / Technical','Gótico Ornamental','Barroco Ornamental','Stencil Urbano','Cómic / Halftone','Cómic grunge','Noir gráfico','Brutalist','Grunge / DIY','Constructivismo','Pop art','Ukiyo-e / Woodblock','Vitral / Mosaico','Pintura al óleo','Neón punk','Retro 80s Neon','Y2K / Cyber','Deportiva / Sports','Paste-up Wheatpaste','Photomontage / Dada','Collage Cut-Paper','Anime / Manga','Art déco'];
const MEDIO=['Retro 70s','Vintage Desgastado','Folk Popular','Risograph','Surf / Skate 90s','Cartoon moderno','Cartoon retro','Caricatura','Superflat','Hand-Drawn','Papercraft 3D','Airbrush Smooth','Vaporwave','Bohemian','Bordado / Puntada','Foil Stamp / Metallic','Puff Print / 3D Ink','Kids Storybook','Bauhaus','Flat geométrico','Doodle a dos colores','Pixel / 8-bit'];
const SUAVE=['Sumi-e / Tinta Lavada','Acuarela Suelta','Minimal Modern','Line art minimalista','Línea a dos tintas','Línea art de una tinta','Blanco y negro'];
const PRODUCCION=['Indexed Palette / Paleta indizada','Vector Flat / Plano vectorial','Spot Color Simulated / Tintas planas simuladas','Halftone Controlled / Tramado controlado','Knockout / Reserva blanca','Choke/Spread Trapping','Distress Production / Desgaste de producción','White Ink Optimized / Tinta blanca optimizada','CMYK Safe Gamut / Gamut CMYK seguro','Metallic Foil Ready / Listo para foil','Glitter Zone / Zona glitter','Glow Zone / Zona fosforescente'];
const CALLE=['Cartoon moderno','Cómic grunge','Tattoo Old School','Dark Tattoo','Surf / Skate 90s','Cómic / Halftone'];   /* contorno grueso, masas negras y un acento */
/* Con sombra y volumen de verdad: para escenas de fe, donde la caricatura aplana. */
const HONDO=['Dark Tattoo','Tattoo Old School','Irezumi / Wabori','Grabado / Linóleo','Gótico Ornamental','Cómic / Halftone','Ukiyo-e / Woodblock'];
/* Gorra: estilos de contorno y masa que aguantan hilo, parche o tinta en pocos centímetros. */
const GORRA=CALLE.concat(['Grabado / Linóleo','Stencil Urbano','Gótico Ornamental','Irezumi / Wabori','Pop art','Retro 70s','Cartoon retro','Caricatura','Superflat','Vintage Desgastado','Deportiva / Sports','Constructivismo','Folk Popular','Neón punk','Grunge / DIY','Brutalist','Ukiyo-e / Woodblock']);
const G={FUERTE,MEDIO,SUAVE,PRODUCCION};
const L={axial:'Axial centrado',emblema:'Emblema circular',editorial:'Editorial asimétrica',aurea:'Retícula áurea',diagD:'Diagonal descendente',diagA:'Diagonal ascendente',banda:'Banda horizontal',tarjeta:'Tarjeta interior',columna:'Columna apilada',sangrado:'Sangrado total',sello:'Sello descentrado',split:'Split 2/3-1/3',orbita:'Órbita radial',arco:'Arco y cúpula',escalinata:'Escalinata',triptico:'Tríptico de bandas'};
const P=(o)=>Object.assign({stampSide:'auto',workflowMode:'new',decisionMode:'assisted',tonoPublico:'auto',repeatType:null,microTextMode:'auto'},o);
const PRESETS=[
// ---- TIPO 1: OBJETO / ESCENA ----
P({id:'tatuaje_oscuro',tipo:'objeto_escena',nombre:'Tatuaje oscuro de impacto',artistHand:'tatuador',richness:'densa',container:'libre',typoIntegration:'mixta',vectorMode:'3',paraphraseTone:'presente_libre',microTextMode:'estricto',capas:'completa',jerarquia:'OBJETO_DOMINANTE',estilos:['FUERTE'],layouts:['arco','axial','emblema','escalinata'],territorios:['CONTRAST_ART','SACRED_EDITORIAL','FAITH_WORKWEAR','CHRISTIAN_HERITAGE'],product:'CAMISETA SOFT',marketplace:'redbubble',mercados:['gospel_es','gospel_en','global_en']}),
P({id:'escena_libro',tipo:'objeto_escena',nombre:'Escena con fuerza',artistHand:'auto',richness:'media',container:'arco',typoIntegration:'mixta',vectorMode:'auto',paraphraseTone:'presente_libre',microTextMode:'ninguno',capas:'completa',jerarquia:'OBJETO_DOMINANTE',estilos:['FUERTE','MEDIO'],layouts:['tarjeta','editorial','aurea'],territorios:['NARRATIVE_ILLUSTRATION','BIBLICAL_ARCHAEOLOGY','BIBLICAL_BOTANICAL','NATURE_ORGANIC'],product:'TOTE BAG',marketplace:'etsy',mercados:['gospel_es','gospel_en','global_es']}),
P({id:'lamina_displate',tipo:'objeto_escena',nombre:'Lámina Displate de colección',artistHand:'pintor',richness:'densa',container:'rectangulo',typoIntegration:'mixta',vectorMode:'auto',paraphraseTone:'declaracion',microTextMode:'ninguno',capas:'completa',jerarquia:'OBJETO_DOMINANTE',estilos:['FUERTE'],layouts:['sangrado','sello','triptico'],territorios:['URBAN_STREETWEAR','TECH_DIGITAL','HOBBY_MICRO','LOCAL_FAITH_CULTURE'],product:'DISPLATE',marketplace:'displate',workflowMode:'final',decisionMode:'manual',mercados:['global_en','gospel_en','anglo']}),
P({id:'emblema_retro',tipo:'objeto_escena',nombre:'Emblema retro de cartel',artistHand:'cartelista',richness:'media',container:'escudo',typoIntegration:'mixta',vectorMode:'4',paraphraseTone:'declaracion',microTextMode:'estricto',capas:'media',jerarquia:'BALANCEADO',estilos:['MEDIO'],layouts:['emblema','banda','split','orbita'],territorios:['RETRO_VINTAGE','PROFESSION_PRIDE','PET_LOVERS'],product:'HOODIE',marketplace:'teepublic',stampSide:'frente',tonoPublico:'conservador',mercados:['global_en','colombia','latam']}),
P({id:'mascota_actitud',tipo:'objeto_escena',nombre:'Mascota con actitud',artistHand:'lowbrow',manoFija:true,richness:'media',container:'libre',typoIntegration:'mixta',vectorMode:'3',paraphraseTone:'declaracion',microTextMode:'ninguno',capas:'completa',jerarquia:'OBJETO_DOMINANTE',estilos:['FUERTE','MEDIO'],estilosFijos:CALLE,layouts:['axial','emblema','arco'],territorios:['URBAN_STREETWEAR','SARCASM_HUMOR'],product:'CAMISETA SOFT',marketplace:'redbubble',mercados:['global_en','global_es','colombia']}),
// ---- TIPO 2: TIPOGRAFÍA POR CAPAS ----
P({id:'letra_gigante',tipo:'tipografia_capas',nombre:'Letra hecha con el personaje',composicion:'gigante',artistHand:'auto',richness:'media',container:'libre',typoIntegration:'dibujo',vectorMode:'4',paraphraseTone:'declaracion',microTextMode:'auto',capas:'media',jerarquia:'BALANCEADO',estilos:['FUERTE','MEDIO'],estilosFijos:CALLE,estilosFe:HONDO,layouts:[],territorios:['URBAN_STREETWEAR','SARCASM_HUMOR'],product:'CAMISETA SOFT',marketplace:'redbubble',mercados:['global_en','global_es','colombia','gospel_es','gospel_en']}),
P({id:'letras_dibujo',tipo:'tipografia_capas',nombre:'Letras como dibujo',artistHand:'linoleo',richness:'densa',container:'rectangulo',typoIntegration:'dibujo',vectorMode:'3',paraphraseTone:'presente_libre',microTextMode:'estricto',capas:'media',jerarquia:'TEXTO_DOMINANTE',estilos:['FUERTE'],layouts:['banda','columna','diagD'],territorios:['URBAN_STREETWEAR','SARCASM_HUMOR','FAITH_WORKWEAR'],product:'CAMISETA SOFT',marketplace:'amazon',mercados:['global_en','global_es','colombia']}),
P({id:'palabra_monumental',tipo:'tipografia_capas',nombre:'Palabra monumental con objeto-ancla',artistHand:'grabador',richness:'media',container:'circulo',typoIntegration:'mixta',vectorMode:'5',paraphraseTone:'presente_libre',microTextMode:'estricto',capas:'media',jerarquia:'TEXTO_DOMINANTE',estilos:['FUERTE','MEDIO'],layouts:['sangrado','diagA','split'],territorios:['SACRED_EDITORIAL','THEOLOGICAL_ABSTRACTION','EVERYDAY_FAITH'],product:'HOODIE',marketplace:'redbubble',stampSide:'espalda',mercados:['gospel_es','gospel_en','spain']}),
P({id:'frase_con_capas_pop',tipo:'tipografia_capas',nombre:'Frase pop a dos capas',artistHand:'auto',richness:'media',container:'libre',typoIntegration:'dibujo',vectorMode:'4',paraphraseTone:'pregunta',microTextMode:'auto',capas:'media',jerarquia:'TEXTO_DOMINANTE',estilos:['MEDIO','FUERTE'],layouts:['diagD','editorial','banda'],territorios:['SARCASM_HUMOR','HOBBY_MICRO'],product:'CAMISETA SOFT',marketplace:'teepublic',mercados:['colombia','diaspora_col','latam']}),
// ---- TIPO 3: MINIMALISTA POR CAPAS ----
P({id:'simbolo_limpio',tipo:'minimalista_capas',nombre:'Símbolo limpio',artistHand:'auto',richness:'media',container:'libre',typoIntegration:'mixta',vectorMode:'2',paraphraseTone:'presente_libre',microTextMode:'ninguno',capas:'minima',jerarquia:'OBJETO_DOMINANTE',estilos:['MEDIO','FUERTE'],layouts:['sello','axial','tarjeta'],territorios:['MINIMAL_MODERN','THEOLOGICAL_ABSTRACTION','EVERYDAY_FAITH'],product:'CAMISETA SOFT',marketplace:'etsy',mercados:['gospel_es','gospel_en','global_en']}),
P({id:'linea_y_acento',tipo:'minimalista_capas',nombre:'Línea y un acento',artistHand:'auto',richness:'media',container:'circulo',typoIntegration:'mixta',vectorMode:'2',paraphraseTone:'declaracion',microTextMode:'estricto',capas:'minima',jerarquia:'BALANCEADO',estilos:['MEDIO'],layouts:['emblema','columna','split'],territorios:['NATURE_ORGANIC','PET_LOVERS','LOCAL_FAITH_CULTURE'],product:'TOTE BAG',marketplace:'generic',mercados:['global_es','latam','spain']}),
P({id:'patron_repetido',tipo:'minimalista_capas',patron:true,nombre:'Patrón repetido',artistHand:'linoleo',richness:'media',container:'libre',typoIntegration:'bloque',vectorMode:'3',paraphraseTone:'auto',microTextMode:'ninguno',capas:'minima',jerarquia:'OBJETO_DOMINANTE',estilos:['MEDIO'],layouts:['aurea','tarjeta'],territorios:['BIBLICAL_BOTANICAL','NATURE_ORGANIC'],product:'MOCHILA',marketplace:'amazon',repeatType:['medio salto','rejilla','espejo'],mercados:['global_en','global_es']}),
// ---- TIPO 4: TIPOGRAFÍA MINIMALISTA ----
P({id:'frase_pura',tipo:'tipografia_minimalista',nombre:'Frase pura',artistHand:'auto',richness:'media',container:'libre',typoIntegration:'dibujo',vectorMode:'2',paraphraseTone:'declaracion',microTextMode:'ninguno',capas:'minima',jerarquia:'TEXTO_DOMINANTE',estilos:['MEDIO','FUERTE'],layouts:['axial','aurea','editorial'],territorios:['MINIMAL_MODERN','TECH_DIGITAL','SARCASM_HUMOR'],product:'CAMISETA SOFT',marketplace:'amazon',mercados:['global_en','global_es','anglo']}),
P({id:'pregunta_o_ironia',tipo:'tipografia_minimalista',nombre:'Pregunta o ironía',artistHand:'auto',richness:'media',container:'rectangulo',typoIntegration:'dibujo',vectorMode:'2',paraphraseTone:'pregunta',microTextMode:'ninguno',capas:'minima',jerarquia:'TEXTO_DOMINANTE',estilos:['MEDIO'],layouts:['banda','columna'],territorios:['SARCASM_HUMOR','PROFESSION_PRIDE','HOBBY_MICRO'],product:'CAMISETA SOFT',marketplace:'redbubble',stampSide:'espalda',mercados:['colombia','diaspora_col','latam']}),
P({id:'versiculo_literal',tipo:'tipografia_minimalista',nombre:'Versículo literal',artistHand:'auto',richness:'media',container:'arco',typoIntegration:'dibujo',vectorMode:'2',paraphraseTone:'literal_corto',microTextMode:'estricto',capas:'minima',jerarquia:'TEXTO_DOMINANTE',estilos:['FUERTE','MEDIO'],layouts:['axial','arco','tarjeta'],territorios:['EVERYDAY_FAITH','SACRED_EDITORIAL','CHRISTIAN_HERITAGE'],product:'CAMISETA SOFT',marketplace:'etsy',mercados:['gospel_es','gospel_en','custom']}),
// ---- FLUJOS ESPECIALES ----
P({id:'sorprendeme',tipo:'flujo',nombre:'Sorpréndeme',artistHand:'auto',richness:'rotar',container:'rotar',typoIntegration:'rotar',vectorMode:'auto',paraphraseTone:'auto',microTextMode:'auto',capas:'auto',jerarquia:'rotar',estilos:['FUERTE'],layouts:['orbita','diagA','escalinata','triptico'],territorios:['auto','CONTRAST_ART'],product:'CAMISETA SOFT',marketplace:'redbubble',workflowMode:'explore',decisionMode:'auto',mercados:['global_en']}),
P({id:'variacion_imagen',tipo:'flujo',nombre:'Variación desde una imagen',artistHand:'auto',richness:'auto',container:'auto',typoIntegration:'auto',vectorMode:'auto',paraphraseTone:'auto',microTextMode:'auto',capas:'auto',jerarquia:'auto',estilos:['MEDIO'],layouts:[],territorios:['auto'],product:'CAMISETA SOFT',marketplace:'generic',workflowMode:'variation',decisionMode:'manual',mercados:['global_en','global_es']}),
P({id:'pack_piezas',tipo:'flujo',nombre:'Pack de piezas sueltas',artistHand:'auto',richness:'media',container:'libre',typoIntegration:'bloque',vectorMode:'4',paraphraseTone:'auto',microTextMode:'ninguno',capas:'completa',jerarquia:'OBJETO_DOMINANTE',estilos:['MEDIO','PRODUCCION'],layouts:[],territorios:['HOBBY_MICRO','PET_LOVERS'],product:'CAMISETA SOFT',marketplace:'etsy',workflowMode:'pack',decisionMode:'assisted',mercados:['global_en','global_es']}),
];


var TIPOS_DISENO = {
  objeto_escena:          { nombre: 'Objeto o escena',        grupos: ['FUERTE', 'MEDIO'], fichaAFuerte: true },
  tipografia_capas:       { nombre: 'Tipografía por capas',   grupos: ['FUERTE', 'MEDIO'], fichaAFuerte: true },
  minimalista_capas:      { nombre: 'Minimalista por capas',  grupos: ['FUERTE', 'MEDIO', 'PRODUCCION'], fichaAFuerte: false },
  tipografia_minimalista: { nombre: 'Tipografía minimalista', grupos: ['FUERTE', 'MEDIO', 'PRODUCCION'], fichaAFuerte: false }
};
/* Devuelve los estilos permitidos para un tipo y una ficha (A, B o C). Si el filtro deja la lista vacía devuelve la original. */
function estilosPermitidosPorTipo(tipo, ficha, lista) {
  if (Array.isArray(lista) && typeof MOTOR_STATE !== 'undefined' && MOTOR_STATE.product === 'GORRA') { var deGorra = lista.filter(function (e) { return GORRA.indexOf(e) !== -1; }); if (deGorra.length >= 3) lista = deGorra; }
  var t = TIPOS_DISENO[tipo];
  if (!t || !Array.isArray(lista)) return lista;
  /* Con un preset activo de este tipo mandan sus grupos; si no, los del tipo. */
  var activo = (typeof MOTOR_STATE !== 'undefined' && MOTOR_STATE.presetTaller) ? presetPorId(MOTOR_STATE.presetTaller) : null;
  var propios = activo && activo.tipo === tipo && activo.estilos ? activo.estilos : t.grupos;
  if (activo && activo.tipo === tipo && activo.estilosFijos) { var mios = activo.estilosFe && /^gospel/.test(String(MOTOR_STATE.market || '')) ? activo.estilosFe : activo.estilosFijos, fijos = lista.filter(function (e) { return mios.indexOf(e) !== -1; }); if (fijos.length) return fijos; }
  var grupos = (ficha === 'A' && t.fichaAFuerte) ? ['FUERTE'] : propios;
  var ok = {};
  grupos.forEach(function (g) { (G[g] || []).forEach(function (e) { ok[e] = true; }); });
  var out = lista.filter(function (e) { return ok[e]; });
  return out.length ? out : lista;
}
function presetPorId(id) { return PRESETS.filter(function (p) { return p.id === id; })[0] || null; }
var CAMPOS_PRESET = ['artistHand','richness','container','typoIntegration','vectorMode','paraphraseTone','microTextMode','capas','tonoPublico','stampSide','workflowMode','decisionMode'];
/* Llena los selectores del Taller con el preset. Devuelve los ids que cambió. */
function aplicarPreset(id, doc) {
  var p = presetPorId(id); doc = doc || (typeof document !== 'undefined' ? document : null);
  if (!p || !doc) return [];
  var cambiados = [];
  CAMPOS_PRESET.forEach(function (c) {
    var el = doc.getElementById(c);
    /* la cara y el tono de público ya elegidos se respetan: el preset solo los toca si pide algo concreto */
    if ((c === 'stampSide' || c === 'tonoPublico') && p[c] === 'auto') return;
    if (el && p[c] != null) { el.value = p[c]; cambiados.push(c); }
  });
  var t = doc.getElementById('tipoDiseno');
  if (t && p.tipo && TIPOS_DISENO[p.tipo]) { t.value = p.tipo; cambiados.push('tipoDiseno'); }
  /* Jerarquía, composición, estilos y patrón los lee el motor desde aquí (antes el preset los prometía y se perdían). */
  var act = doc.getElementById('presetTaller');
  if (act) { act.value = p.id; cambiados.push('presetTaller'); }
  return cambiados;
}

/* Motivos aprobados por marca: UN objeto héroe, una acción y un detalle de apoyo (la IA de imagen suelta los detalles secundarios). */
var MOTIVOS_APROBADOS = [
  { id:'fuego_consumidor', grupo:'fe', ref:'Deuteronomio 4:24', mano:'tatuador', es:'una cruz de madera ardiendo en llamas vivas que derriten y consumen las cadenas y las espinas, brasas y chispas subiendo', en:'a wooden cross burning in living flames that melt and consume the chains and thorns, embers and sparks rising' },
  { id:'casa_de_oracion', grupo:'fe', ref:'Mateo 21:12-13; Juan 2:15', mano:'cartelista', es:'una mesa de cambistas volcándose frente a la puerta de un templo, monedas saltando por el aire y un látigo de cuerdas en primer plano', en:'a money changers table flipping over in front of a temple door, coins flying through the air and a rope whip in the foreground' },
  { id:'calavera_rosas', grupo:'fe', ref:'Romanos 6:11', mano:'tatuador', es:'una calavera con rosas y espinas que nacen de ella y se abren hacia la luz', en:'a skull with roses and thorns growing from it and opening toward the light' },
  { id:'sepulcro_blanqueado', grupo:'fe', ref:'Mateo 23:27', mano:'grabador', es:'una tumba blanca perfecta que se agrieta y por dentro hay huesos y fuego', en:'a perfect whitewashed tomb cracking open with bones and fire inside' },
  { id:'martillo_roca', grupo:'fe', ref:'Jeremías 23:29', mano:'linoleo', es:'un martillo que parte una roca con chispas y llamas', en:'a hammer splitting a rock with sparks and flames' },
  { id:'espada_dos_filos', grupo:'fe', ref:'Hebreos 4:12', mano:'tatuador', es:'una espada de dos filos que parte una cadena de eslabones gruesos', en:'a double-edged sword cutting through a chain of heavy links' },
  { id:'becerro_oro', grupo:'fe', ref:'Éxodo 32', mano:'pintor', es:'un becerro de oro que se funde y se derrama en metal ardiente', en:'a golden calf melting and pouring out as burning metal' },
  { id:'horno_ardiente', grupo:'fe', ref:'Daniel 3', mano:'ilustrador_libro', es:'un horno ardiente con tres figuras de pie y una cuarta hecha de luz', en:'a blazing furnace with three figures standing and a fourth made of light' },
  { id:'serpiente_aplastada', grupo:'fe', ref:'Génesis 3:15', mano:'tatuador', es:'una serpiente aplastada bajo un talón desnudo', en:'a serpent crushed under a bare heel' },
  { id:'huesos_secos', grupo:'fe', ref:'Ezequiel 37', mano:'grabador', es:'huesos secos que se levantan y se cubren de vida', en:'dry bones rising and being covered with life' },
  { id:'taza_tibia', grupo:'fe', ref:'Apocalipsis 3:15-16', mano:'cartelista', es:'una taza tibia que se rompe derramando su contenido', en:'a lukewarm cup shattering and spilling its contents' },
  { id:'carbon_encendido', grupo:'fe', ref:'Isaías 6:6-7', mano:'ilustrador_libro', es:'un carbón encendido sostenido con tenazas que se acerca a unos labios', en:'a glowing coal held with tongs reaching toward lips' },
  { id:'lampara_tapada', grupo:'fe', ref:'Mateo 5:15', mano:'tatuador', es:'una lámpara tapada con un cesto cuya luz se escapa por las grietas', en:'a lamp covered by a basket with its light escaping through the cracks' },
  { id:'puerta_angosta', grupo:'fe', ref:'Mateo 7:13-14', mano:'grabador', es:'una puerta angosta con un solo rayo de luz y una multitud al otro lado', en:'a narrow door with a single ray of light and a crowd on the other side' },
  { id:'lobo_ruinas', grupo:'laica', es:'un lobo aullando sobre ruinas', en:'a wolf howling on top of ruins', mano:'cartelista' },
  { id:'concreto_roto', grupo:'laica', es:'un muro de concreto roto con varilla expuesta y una maleza que sale de la grieta', en:'a broken concrete wall with exposed rebar and a weed pushing through the crack', mano:'linoleo' },
  { id:'rey_ajedrez', grupo:'laica', es:'un rey de ajedrez de pie entre piezas caídas', en:'a chess king standing among fallen pieces', mano:'tinta' },
  { id:'yunque_martillo', grupo:'laica', es:'un yunque y un martillo con chispas', en:'an anvil and hammer throwing sparks', mano:'tatuador' },
  { id:'espejo_roto', grupo:'laica', es:'un espejo roto que aún refleja una cara entera', en:'a shattered mirror that still reflects a whole face', mano:'grabador' },
  { id:'mano_esqueleto_flor', grupo:'laica', es:'una mano de esqueleto que sostiene una flor viva', en:'a skeleton hand holding a living flower', mano:'tatuador' },
  { id:'reloj_arena_sube', grupo:'laica', es:'un reloj de arena cuya arena sube', en:'an hourglass whose sand flows upward', mano:'ilustrador_libro' },
  { id:'toro_astas_rotas', grupo:'laica', es:'un toro con las astas rotas, pero de pie', en:'a bull with broken horns, still standing', mano:'tatuador' },
  { id:'engranaje_brote', grupo:'laica', es:'un engranaje oxidado con un brote verde', en:'a rusted gear with a green sprout', mano:'linoleo' },
  { id:'boxeador', grupo:'laica', es:'un boxeador con guantes ensangrentados mirando de frente', en:'a boxer with bloodied gloves staring straight ahead', mano:'cartelista' }
];
function motivosParaMarca(brandId) { var laica = brandId === 'TOBE_DEPT'; return MOTIVOS_APROBADOS.filter(function (m) { return laica ? m.grupo === 'laica' : m.grupo === 'fe'; }); }
function textoMotivo(m, brandId) { return brandId === 'BERESHITH_CO' ? m.es : m.en; }
/* Llena el motivo visual personalizado de la ficha 01A (o de las 3) con un motivo aprobado. */
function aplicarMotivoAprobado(id, alcance, doc) {
  doc = doc || (typeof document !== 'undefined' ? document : null);
  var m = MOTIVOS_APROBADOS.filter(function (x) { return x.id === id; })[0];
  if (!m || !doc) return null;
  var b = doc.getElementById('brand'); var brandId = b ? b.value : '';
  var texto = textoMotivo(m, brandId);
  (alcance === 'ABC' ? ['A', 'B', 'C'] : ['A']).forEach(function (k) {
    var sel = doc.getElementById('motivoVisual' + k), inp = doc.getElementById('motivoVisualCustom' + k);
    if (sel) sel.value = 'personalizar';
    if (inp) inp.value = texto;
  });
  var h = doc.getElementById('artistHand'); if (h && m.mano) h.value = m.mano;
  return texto;
}
/* Nota: el campo ref de cada motivo es solo interno (no se muestra ni entra al prompt) porque las citas no están verificadas. */
function _llenarMotivosAprobados(doc) {
  var sel = doc.getElementById('motivoAprobado'); var b = doc.getElementById('brand');
  if (!sel) return;
  var brandId = b ? b.value : '';
  sel.innerHTML = '<option value="">Ninguno — el motor propone el motivo</option>' + motivosParaMarca(brandId).map(function (m) { return '<option value="' + m.id + '">' + textoMotivo(m, brandId).slice(0, 70) + '</option>'; }).join('');
}
if (typeof document !== 'undefined' && document.addEventListener && document.getElementById) {
  document.addEventListener('DOMContentLoaded', function () {
    _llenarMotivosAprobados(document);
    var b = document.getElementById('brand'); if (b) b.addEventListener('change', function () { _llenarMotivosAprobados(document); });
    var sel = document.getElementById('motivoAprobado');
    if (sel) sel.addEventListener('change', function () { if (sel.value) { var al = document.getElementById('motivoAprobadoAlcance'); aplicarMotivoAprobado(sel.value, al ? al.value : 'A', document); } });
  });
}
window.MOTIVOS_APROBADOS = MOTIVOS_APROBADOS; window.aplicarMotivoAprobado = aplicarMotivoAprobado; window.motivosParaMarca = motivosParaMarca;
window.PRESETS_TALLER = PRESETS; window.ESTILOS_GRUPOS = G; window.LAYOUTS_PRESET = L;
window.TIPOS_DISENO = TIPOS_DISENO; window.estilosPermitidosPorTipo = estilosPermitidosPorTipo;
window.presetPorId = presetPorId; window.aplicarPreset = aplicarPreset;
})();

/* Frase corta y sencilla por preset (la leen el selector de ideas cargadas y la página de 4 pasos). */
if (typeof window !== 'undefined') window.DESCRIPCION_PRESETS = {
  tatuaje_oscuro: 'Contorno grueso y mucho detalle', escena_libro: 'Un momento con acción y profundidad',
  lamina_displate: 'Pensada para póster Displate', emblema_retro: 'Estilo cartel antiguo',
  mascota_actitud: 'Un personaje de calle: tinta negra, hueso y un color',
  letra_gigante: 'Una letra de la frase es el propio personaje o cede bajo su peso; nada puesto detrás',
  letras_dibujo: 'Cada letra tiene su propio dibujo', palabra_monumental: 'Una palabra enorme con un objeto ancla',
  frase_con_capas_pop: 'Color vivo, dos tintas', simbolo_limpio: 'Un solo símbolo, bien trabajado',
  linea_y_acento: 'Trazo fino con un toque de color', patron_repetido: 'Un motivo que se repite',
  frase_pura: 'Solo texto, bien compuesto', pregunta_o_ironia: 'Una frase corta que pega',
  versiculo_literal: 'El texto bíblico tal cual, con su cita'
};
