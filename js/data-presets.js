/* Presets de flujo y grupos de estilo por tipo de diseño (Taller POD).
   Cada preset llena los selectores del Taller. Los grupos de estilo evitan que los
   estilos suaves salgan por sorteo en diseños de objeto/escena y tipografía por capas. */
(function () {
const FUERTE=['Dark Tattoo','Irezumi / Wabori','Tattoo Old School','Grabado / Linóleo','Neoexpresionismo','Blueprint / Technical','Gótico Ornamental','Barroco Ornamental','Stencil Urbano','Cómic / Halftone','Cómic grunge','Noir gráfico','Brutalist','Grunge / DIY','Constructivismo','Pop art','Ukiyo-e / Woodblock','Vitral / Mosaico','Pintura al óleo','Neón punk','Retro 80s Neon','Y2K / Cyber','Deportiva / Sports','Paste-up Wheatpaste','Photomontage / Dada','Collage Cut-Paper','Anime / Manga','Art déco'];
const MEDIO=['Retro 70s','Vintage Desgastado','Folk Popular','Risograph','Surf / Skate 90s','Cartoon moderno','Cartoon retro','Caricatura','Superflat','Hand-Drawn','Papercraft 3D','Airbrush Smooth','Vaporwave','Bohemian','Bordado / Puntada','Foil Stamp / Metallic','Puff Print / 3D Ink','Kids Storybook','Bauhaus','Flat geométrico','Doodle a dos colores','Pixel / 8-bit'];
const SUAVE=['Sumi-e / Tinta Lavada','Acuarela Suelta','Minimal Modern','Line art minimalista','Línea a dos tintas','Línea art de una tinta','Blanco y negro'];
const PRODUCCION=['Indexed Palette / Paleta indizada','Vector Flat / Plano vectorial','Spot Color Simulated / Tintas planas simuladas','Halftone Controlled / Tramado controlado','Knockout / Reserva blanca','Choke/Spread Trapping','Distress Production / Desgaste de producción','White Ink Optimized / Tinta blanca optimizada','CMYK Safe Gamut / Gamut CMYK seguro','Metallic Foil Ready / Listo para foil','Glitter Zone / Zona glitter','Glow Zone / Zona fosforescente'];
const G={FUERTE,MEDIO,SUAVE,PRODUCCION};
const L={axial:'Axial centrado',emblema:'Emblema circular',editorial:'Editorial asimétrica',aurea:'Retícula áurea',diagD:'Diagonal descendente',diagA:'Diagonal ascendente',banda:'Banda horizontal',tarjeta:'Tarjeta interior',columna:'Columna apilada',sangrado:'Sangrado total',sello:'Sello descentrado',split:'Split 2/3-1/3',orbita:'Órbita radial',arco:'Arco y cúpula',escalinata:'Escalinata',triptico:'Tríptico de bandas'};
const P=(o)=>Object.assign({stampSide:'auto',workflowMode:'new',decisionMode:'assisted',tonoPublico:'auto',repeatType:null,microTextMode:'auto'},o);
const PRESETS=[
// ---- TIPO 1: OBJETO / ESCENA ----
P({id:'tatuaje_oscuro',tipo:'objeto_escena',nombre:'Tatuaje oscuro de impacto',artistHand:'tatuador',richness:'densa',container:'libre',typoIntegration:'mixta',vectorMode:'3',paraphraseTone:'presente_libre',microTextMode:'estricto',capas:'completa',jerarquia:'OBJETO_DOMINANTE',estilos:['FUERTE'],layouts:['arco','axial','emblema','escalinata'],territorios:['CONTRAST_ART','SACRED_EDITORIAL','FAITH_WORKWEAR','CHRISTIAN_HERITAGE'],product:'CAMISETA SOFT',marketplace:'redbubble',mercados:['gospel_es','gospel_en','global_en']}),
P({id:'escena_libro',tipo:'objeto_escena',nombre:'Escena de libro ilustrado',artistHand:'ilustrador_libro',richness:'media',container:'arco',typoIntegration:'bloque',vectorMode:'auto',paraphraseTone:'literal_corto',microTextMode:'ninguno',capas:'completa',jerarquia:'OBJETO_DOMINANTE',estilos:['FUERTE','MEDIO'],layouts:['tarjeta','editorial','aurea'],territorios:['NARRATIVE_ILLUSTRATION','BIBLICAL_ARCHAEOLOGY','BIBLICAL_BOTANICAL','NATURE_ORGANIC'],product:'TOTE BAG',marketplace:'etsy',mercados:['gospel_es','gospel_en','global_es']}),
P({id:'lamina_displate',tipo:'objeto_escena',nombre:'Lámina Displate de colección',artistHand:'pintor',richness:'densa',container:'rectangulo',typoIntegration:'bloque',vectorMode:'auto',paraphraseTone:'declaracion',microTextMode:'ninguno',capas:'completa',jerarquia:'OBJETO_DOMINANTE',estilos:['FUERTE'],layouts:['sangrado','sello','triptico'],territorios:['URBAN_STREETWEAR','TECH_DIGITAL','HOBBY_MICRO','LOCAL_FAITH_CULTURE'],product:'DISPLATE',marketplace:'displate',workflowMode:'final',decisionMode:'manual',mercados:['global_en','gospel_en','anglo']}),
P({id:'emblema_retro',tipo:'objeto_escena',nombre:'Emblema retro de cartel',artistHand:'cartelista',richness:'media',container:'escudo',typoIntegration:'mixta',vectorMode:'4',paraphraseTone:'declaracion',microTextMode:'estricto',capas:'media',jerarquia:'BALANCEADO',estilos:['MEDIO'],layouts:['emblema','banda','split','orbita'],territorios:['RETRO_VINTAGE','PROFESSION_PRIDE','PET_LOVERS'],product:'HOODIE',marketplace:'teepublic',stampSide:'frente',tonoPublico:'conservador',mercados:['global_en','colombia','latam']}),
// ---- TIPO 2: TIPOGRAFÍA POR CAPAS ----
P({id:'letras_dibujo',tipo:'tipografia_capas',nombre:'Letras como dibujo',artistHand:'linoleo',richness:'densa',container:'rectangulo',typoIntegration:'dibujo',vectorMode:'3',paraphraseTone:'presente_libre',microTextMode:'estricto',capas:'media',jerarquia:'TEXTO_DOMINANTE',estilos:['FUERTE'],layouts:['banda','columna','diagD'],territorios:['URBAN_STREETWEAR','SARCASM_HUMOR','FAITH_WORKWEAR'],product:'CAMISETA SOFT',marketplace:'amazon',mercados:['global_en','global_es','colombia']}),
P({id:'palabra_monumental',tipo:'tipografia_capas',nombre:'Palabra monumental con objeto-ancla',artistHand:'grabador',richness:'media',container:'circulo',typoIntegration:'mixta',vectorMode:'5',paraphraseTone:'presente_libre',microTextMode:'estricto',capas:'media',jerarquia:'TEXTO_DOMINANTE',estilos:['FUERTE','MEDIO'],layouts:['sangrado','diagA','split'],territorios:['SACRED_EDITORIAL','THEOLOGICAL_ABSTRACTION','EVERYDAY_FAITH'],product:'HOODIE',marketplace:'redbubble',stampSide:'espalda',mercados:['gospel_es','gospel_en','spain']}),
P({id:'frase_con_capas_pop',tipo:'tipografia_capas',nombre:'Frase pop a dos capas',artistHand:'auto',richness:'media',container:'libre',typoIntegration:'dibujo',vectorMode:'4',paraphraseTone:'pregunta',microTextMode:'auto',capas:'media',jerarquia:'TEXTO_DOMINANTE',estilos:['MEDIO','FUERTE'],layouts:['diagD','editorial','banda'],territorios:['SARCASM_HUMOR','HOBBY_MICRO'],product:'CAMISETA SOFT',marketplace:'teepublic',mercados:['colombia','diaspora_col','latam']}),
// ---- TIPO 3: MINIMALISTA POR CAPAS ----
P({id:'simbolo_limpio',tipo:'minimalista_capas',nombre:'Símbolo limpio',artistHand:'tinta',richness:'sobria',container:'libre',typoIntegration:'bloque',vectorMode:'2',paraphraseTone:'presente_libre',microTextMode:'ninguno',capas:'minima',jerarquia:'OBJETO_DOMINANTE',estilos:['SUAVE'],layouts:['sello','axial','tarjeta'],territorios:['MINIMAL_MODERN','THEOLOGICAL_ABSTRACTION','EVERYDAY_FAITH'],product:'CAMISETA SOFT',marketplace:'etsy',mercados:['gospel_es','gospel_en','global_en']}),
P({id:'linea_y_acento',tipo:'minimalista_capas',nombre:'Línea y un acento',artistHand:'auto',richness:'sobria',container:'circulo',typoIntegration:'mixta',vectorMode:'2',paraphraseTone:'declaracion',microTextMode:'estricto',capas:'minima',jerarquia:'BALANCEADO',estilos:['SUAVE','MEDIO'],layouts:['emblema','columna','split'],territorios:['NATURE_ORGANIC','PET_LOVERS','LOCAL_FAITH_CULTURE'],product:'TOTE BAG',marketplace:'generic',mercados:['global_es','latam','spain']}),
P({id:'patron_repetido',tipo:'minimalista_capas',nombre:'Patrón repetido',artistHand:'linoleo',richness:'sobria',container:'libre',typoIntegration:'bloque',vectorMode:'3',paraphraseTone:'auto',microTextMode:'ninguno',capas:'minima',jerarquia:'OBJETO_DOMINANTE',estilos:['MEDIO','SUAVE'],layouts:['aurea','tarjeta'],territorios:['BIBLICAL_BOTANICAL','NATURE_ORGANIC'],product:'CAMISETA SOFT',marketplace:'amazon',repeatType:['medio salto','rejilla','espejo'],mercados:['global_en','global_es']}),
// ---- TIPO 4: TIPOGRAFÍA MINIMALISTA ----
P({id:'frase_pura',tipo:'tipografia_minimalista',nombre:'Frase pura',artistHand:'auto',richness:'sobria',container:'libre',typoIntegration:'bloque',vectorMode:'2',paraphraseTone:'declaracion',microTextMode:'ninguno',capas:'ninguna',jerarquia:'TEXTO_DOMINANTE',estilos:['SUAVE','MEDIO'],layouts:['axial','aurea','editorial'],territorios:['MINIMAL_MODERN','TECH_DIGITAL','SARCASM_HUMOR'],product:'CAMISETA SOFT',marketplace:'amazon',mercados:['global_en','global_es','anglo']}),
P({id:'pregunta_o_ironia',tipo:'tipografia_minimalista',nombre:'Pregunta o ironía',artistHand:'auto',richness:'sobria',container:'rectangulo',typoIntegration:'bloque',vectorMode:'2',paraphraseTone:'pregunta',microTextMode:'ninguno',capas:'ninguna',jerarquia:'TEXTO_DOMINANTE',estilos:['MEDIO'],layouts:['banda','columna'],territorios:['SARCASM_HUMOR','PROFESSION_PRIDE','HOBBY_MICRO'],product:'CAMISETA SOFT',marketplace:'redbubble',stampSide:'espalda',mercados:['colombia','diaspora_col','latam']}),
P({id:'versiculo_literal',tipo:'tipografia_minimalista',nombre:'Versículo literal',artistHand:'auto',richness:'sobria',container:'arco',typoIntegration:'bloque',vectorMode:'2',paraphraseTone:'literal_corto',microTextMode:'estricto',capas:'ninguna',jerarquia:'TEXTO_DOMINANTE',estilos:['SUAVE'],layouts:['axial','arco','tarjeta'],territorios:['EVERYDAY_FAITH','SACRED_EDITORIAL','CHRISTIAN_HERITAGE'],product:'CAMISETA SOFT',marketplace:'etsy',mercados:['gospel_es','gospel_en','custom']}),
// ---- FLUJOS ESPECIALES ----
P({id:'sorprendeme',tipo:'flujo',nombre:'Sorpréndeme',artistHand:'rotar',richness:'rotar',container:'rotar',typoIntegration:'rotar',vectorMode:'auto',paraphraseTone:'auto',microTextMode:'auto',capas:'auto',jerarquia:'rotar',estilos:['FUERTE'],layouts:['orbita','diagA','escalinata','triptico'],territorios:['auto','CONTRAST_ART'],product:'CAMISETA SOFT',marketplace:'redbubble',workflowMode:'explore',decisionMode:'auto',mercados:['global_en']}),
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
  var t = TIPOS_DISENO[tipo];
  if (!t || !Array.isArray(lista)) return lista;
  var grupos = (ficha === 'A' && t.fichaAFuerte) ? ['FUERTE'] : t.grupos;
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
    if (el && p[c] != null) { el.value = p[c]; cambiados.push(c); }
  });
  var t = doc.getElementById('tipoDiseno');
  if (t && p.tipo && TIPOS_DISENO[p.tipo]) { t.value = p.tipo; cambiados.push('tipoDiseno'); }
  return cambiados;
}
window.PRESETS_TALLER = PRESETS; window.ESTILOS_GRUPOS = G; window.LAYOUTS_PRESET = L;
window.TIPOS_DISENO = TIPOS_DISENO; window.estilosPermitidosPorTipo = estilosPermitidosPorTipo;
window.presetPorId = presetPorId; window.aplicarPreset = aplicarPreset;
})();
