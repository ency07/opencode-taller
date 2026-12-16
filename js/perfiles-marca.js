'use strict';

/* ============================================================
   PERFILES DE MARCA — lo que cada marca exige al motor.
   La marca NO se escribe en el prompt del arte (para que la IA de imagen
   no la dibuje); actúa por dentro del motor:
     - doctrine: si el prompt lleva el bloque doctrinal cristiano.
     - minSaturation: saturación media mínima del esquema de color
       (0 = sin exigencia). BERESHITH pide colores intensos y luminosos.
     - styleBoost / styleAvoid: pesos al elegir estilos automáticamente.
     - markets: mercados naturales de la marca (para avisar de choques).
   Fuente: memoria de trabajo del propietario (BERESHITH: colores intensos,
   sin paletas apagadas; Cross & Lamp: modern, urban, sober; TO BE Dept.:
   proyecto secular, sin reglas doctrinales).
   ============================================================ */
const BRAND_PROFILES = {
  BERESHITH_CO: {
    label: 'BERESHITH CO.',
    doctrine: true,
    minSaturation: 0.30,
    styleBoost: ['Vitral / Mosaico', 'Barroco Ornamental', 'Foil Stamp / Metallic', 'Gótico Ornamental', 'Pop art', 'Art déco'],
    styleAvoid: ['Pixel / 8-bit', 'Deportiva / Sports', 'Kids Storybook', 'Vaporwave'],
    markets: ['colombia', 'global_es', 'gospel_es', 'latam', 'spain', 'diaspora_col']
  },
  CrossLampCo: {
    label: 'Cross & Lamp Co.',
    doctrine: true,
    minSaturation: 0,
    styleBoost: ['Minimal Modern', 'Stencil Urbano', 'Brutalist', 'Line art minimalista', 'Flat geométrico', 'Bauhaus'],
    styleAvoid: ['Pixel / 8-bit', 'Kids Storybook', 'Vaporwave', 'Deportiva / Sports'],
    markets: ['global_en', 'gospel_en', 'anglo']
  },
  TOBE_DEPT: {
    label: 'TO BE Dept.',
    doctrine: false,
    minSaturation: 0,
    styleBoost: [],
    styleAvoid: [],
    markets: ['global_en', 'global_es', 'anglo', 'latam', 'spain', 'colombia']
  }
};

function getBrandProfile(brandId) {
  return BRAND_PROFILES[String(brandId || '').trim()] || null;
}

/* Saturación media (HSL) de los colores de un esquema {bg,dom,acc,ink}.
   Los neutros (blanco, negro, grises, cremas) no cuentan: se mide solo el
   color que lleva la paleta (dominante y acento). */
function brandSchemeSaturation(scheme) {
  if (!scheme) return 0;
  const sat = function (hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || '').trim());
    if (!m) return 0;
    const n = parseInt(m[1], 16);
    const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
    if (mx === mn) return 0;
    return (mx - mn) / (1 - Math.abs(2 * l - 1));
  };
  return (sat(scheme.dom) + sat(scheme.acc)) / 2;
}

function brandAcceptsScheme(brandId, scheme) {
  const p = getBrandProfile(brandId);
  if (!p || !p.minSaturation) return true;
  return brandSchemeSaturation(scheme) >= p.minSaturation;
}

function brandStyleFactor(brandId, styleBase) {
  const p = getBrandProfile(brandId);
  if (!p) return 1;
  if ((p.styleAvoid || []).indexOf(styleBase) !== -1) return 0.3;
  if ((p.styleBoost || []).indexOf(styleBase) !== -1) return 1.6;
  return 1;
}

/* Aviso cuando la marca elegida no encaja con el mercado (no bloquea). */
function brandMarketWarning(brandId, market) {
  const p = getBrandProfile(brandId);
  const m = String(market || '').trim();
  if (!p || !m) return '';
  if (p.doctrine === false && /gospel/.test(m)) {
    return p.label + ' es una marca laica: elige un mercado Global (no Gospel) para que el prompt no lleve doctrina cristiana.';
  }
  if (p.markets.indexOf(m) === -1) {
    return 'El mercado «' + m + '» no es el natural de ' + p.label + '. El resultado se generará igual, pero revisa que sea lo que quieres.';
  }
  return '';
}

if (typeof window !== 'undefined') {
  window.BRAND_PROFILES = BRAND_PROFILES;
  window.getBrandProfile = getBrandProfile;
  window.brandSchemeSaturation = brandSchemeSaturation;
  window.brandAcceptsScheme = brandAcceptsScheme;
  window.brandStyleFactor = brandStyleFactor;
  window.brandMarketWarning = brandMarketWarning;
}
