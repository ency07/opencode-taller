/* Fase 4: contrato tecnico por producto (proporciones / composicion / area imprimible)
   + validacion real de archivos. No se simula validacion: sin metadata real disponible
   el estado es 'pendiente'. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');

global.window = global;
global.document = {
  getElementById: () => null,
  querySelectorAll: () => [],
  createElement: () => ({ style: {}, appendChild() {}, setAttribute() {} })
};

const js = path.join(root, 'js');
[
  'data-mercados.js', 'data-audiencias.js', 'data-bancos.js',
  'banco-gospel-es.js', 'banco-gospel-en.js', 'banco-global.js',
  'dominios.js', 'data-estilos.js', 'data-territorios.js',
  'data-productos.js', 'memoria-local.js', 'diversidad-saturacion.js',
  'inteligencia-mercado.js', 'motor-nucleo.js', 'validacion-archivo.js'
].forEach(file => {
  const full = path.join(js, file);
  if (fs.existsSync(full)) vm.runInThisContext(fs.readFileSync(full, 'utf8'), { filename: file });
});

let checks = 0;
const failures = [];
function ok(cond, msg) { checks++; if (!cond) failures.push(msg); }

function promptFor(product) {
  MOTOR_STATE.market = 'global_en';
  MOTOR_STATE.region = 'global';
  MOTOR_STATE.product = product;
  MOTOR_STATE.subniche = 'auto';
  MOTOR_STATE.audienceSet = 'Auto';
  MOTOR_STATE.audienceMulti = 'no';
  MOTOR_STATE.groupMode = 'distintos';
  MOTOR_STATE.designMode = 'contacto';
  MOTOR_STATE.support = '';
  MOTOR_STATE.printMethod = 'auto';
  MOTOR_STATE.capApplication = 'auto';
  MOTOR_STATE.stampSide = 'auto';
  MOTOR_STATE.aestheticPreference = 'auto';
  MOTOR_STATE.dominio = 'auto';
  MOTOR_STATE.explorationBrief = null;
  MOTOR_STATE.workflowMode = 'new';
  MOTOR_STATE.serie = '';
  MOTOR_STATE.concept = 'The King Reigns';
  MOTOR_STATE.message = 'THE KING REIGNS FOREVER';
  const set = buildCandidate(resolveAudiences(), null);
  return formatPrompt({ set: set });
}

/* --- Contrato tecnico por producto --- */
const techSoft = getProductTechnical('CAMISETA SOFT');
ok(techSoft.pendiente && techSoft.pendiente.length > 0, 'CAMISETA SOFT debe exponer estado de dimensiones pendientes (no inventar valores)');

const techDisplate = getProductTechnical('DISPLATE');
ok(techDisplate.file.safeZoneCm === '5% del lienzo para montaje', 'DISPLATE debe exponer el margen de montaje del 5%');

const techSticker = getProductTechnical('STICKER INDIVIDUAL TROQUELADO');
ok(techSticker.surface.kind === 'objeto', 'STICKER INDIVIDUAL TROQUELADO debe clasificar superficie como objeto');
ok(techSticker.file.transparencia === true, 'STICKER INDIVIDUAL TROQUELADO debe requerir transparencia PNG (300 dpi)');
ok(techSticker.file.dpi === 300, 'STICKER INDIVIDUAL TROQUELADO debe fijar 300 dpi en el contrato de archivo');

const promptSticker = promptFor('STICKER INDIVIDUAL TROQUELADO');
ok(promptSticker.includes('CONTRATO TECNICO (STICKER INDIVIDUAL TROQUELADO)'), 'prompt de sticker debe incluir el bloque de contrato tecnico');
ok(promptSticker.includes('STICKER INDIVIDUAL TROQUELADO'), 'prompt de sticker debe incluir la regla de producto');
ok(promptSticker.includes('pendientes='), 'prompt de sticker debe exponer los pendientes de verificacion');

const promptDisplate = promptFor('DISPLATE');
ok(promptDisplate.includes('CONTRATO TECNICO (DISPLATE)'), 'prompt de DISPLATE debe incluir el bloque de contrato tecnico');

/* --- Validacion real de archivos --- */
const valPendiente = ValidacionArchivo.validarRequisitos(null, null);
ok(valPendiente.estado === 'pendiente', 'sin requisitos/dimensiones objetivo la validacion debe quedar en pendiente');

const valInvalida = ValidacionArchivo.validarRequisitos({ dimensionesCm: 20, minAnchoCm: 25 }, { widthCm: 19, heightCm: 20, proporcion: 0.95 });
ok(valInvalida.estado === 'invalido', 'archivo con ancho menor al minimo debe ser invalido');
ok(Array.isArray(valInvalida.faltantes) && valInvalida.faltantes.length > 0, 'archivo invalido debe reportar faltantes concretos');

const valValida = ValidacionArchivo.validarRequisitos({ dimensionesCm: 20, proporcion: 1, transparenciaRequerida: false, formatoRequerido: 'PNG' }, { widthCm: 20, heightCm: 20, proporcion: 1, transparencia: true, formato: 'png' });
ok(valValida.estado === 'valido', 'archivo con metadata valida debe pasar como valido');

const valSinTransparencia = ValidacionArchivo.validarRequisitos({ dimensionesCm: 20, transparenciaRequerida: true }, { widthCm: 20, heightCm: 20, proporcion: 1, transparencia: false, formato: 'png' });
ok(valSinTransparencia.estado === 'invalido', 'sticker sin transparencia debe ser invalido');

ValidacionArchivo.inspeccionarArchivoMetadata(null).then(function (res) {
  ok(res && res.estado === 'pendiente', 'inspeccion sin capacidad disponible debe devolver pendiente (nunca simular)');
  reportar();
});

function reportar() {
  if (failures.length) {
    console.error('FAIL contrato-tecnico');
    failures.forEach(f => console.error(' - ' + f));
    process.exit(1);
  }
  console.log('PASS contrato-tecnico: ' + checks + ' aserciones, 0 fallos');
}
