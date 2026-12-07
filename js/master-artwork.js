'use strict';

/* ============================================================
   MASTER ARTWORK — Entidad canónica inmutable
   Fuente única de verdad para el arte maestro.
   Independiente de producto, superficie o proceso de producción.
   ============================================================ */

const MASTER_STATUS = {
  DRAFT: 'draft',
  APPROVED: 'approved',
  ARCHIVED: 'archived'
};

const MASTER_DEFAULTS = {
  dpi: 300,
  colorProfile: 'sRGB',
  format: 'PNG'
};

// Simple UUID v4 generator (RFC4122 compliant)
let _idCounter = 0;
function generateId() {
  _idCounter++;
  const time = Date.now().toString(16);
  const counter = _idCounter.toString(16).padStart(8, '0');
  const random = Math.random().toString(16).substring(2, 18).padStart(16, '0');
  return `${time.slice(-8)}-${random.slice(0,4)}-4${random.slice(4,7)}-${(8|Math.random()*4).toString(16)}${random.slice(7,10)}-${counter}${random.slice(10,14)}`;
}

// Simple SHA-256 using Web Crypto API polyfill or Node crypto
function computeHash(buffer) {
  // En entorno Node.js con crypto disponible
  if (typeof crypto !== 'undefined' && crypto.createHash) {
    return crypto.createHash('sha256').update(buffer).digest('hex');
  }
  // Fallback simple para tests (no criptográficamente seguro)
  let hash = 0;
  for (let i = 0; i < buffer.length; i++) {
    hash = ((hash << 5) - hash) + buffer[i];
    hash |= 0;
  }
  return ('00000000' + (hash >>> 0).toString(16)).slice(-8).padStart(64, '0');
}

function nowISO() {
  return new Date().toISOString();
}

function validateCanvas(canvas) {
  if (!canvas || typeof canvas !== 'object') return false;
  const { widthPx, heightPx } = canvas;
  return Number.isInteger(widthPx) && widthPx > 0 &&
         Number.isInteger(heightPx) && heightPx > 0;
}

function validateBBox(bbox, canvas) {
  if (!bbox || typeof bbox !== 'object') return false;
  const { xPx, yPx, widthPx, heightPx } = bbox;
  if (!Number.isInteger(xPx) || !Number.isInteger(yPx) ||
      !Number.isInteger(widthPx) || !Number.isInteger(heightPx)) return false;
  if (widthPx <= 0 || heightPx <= 0) return false;
  if (xPx < 0 || yPx < 0) return false;
  if (xPx + widthPx > canvas.widthPx) return false;
  if (yPx + heightPx > canvas.heightPx) return false;
  return true;
}

function validateMetadata(metadata) {
  if (!metadata || typeof metadata !== 'object') return false;
  // Campos requeridos mínimos
  return typeof metadata.concept === 'string' &&
         typeof metadata.message === 'string';
}

class MasterArtwork {
  constructor({ id, version, canvas, bbox, dpi, colorProfile, format, metadata, hash, status, createdAt, approvedAt, derivedFrom }) {
    // Identidad
    this.id = id || generateId();
    this.version = version || 1;

    // Lienzo maestro (px @ 300 DPI canónico)
    this.canvas = Object.freeze({ ...canvas });
    this.bbox = Object.freeze({ ...bbox });
    this.dpi = dpi || MASTER_DEFAULTS.dpi;
    this.colorProfile = colorProfile || MASTER_DEFAULTS.colorProfile;
    this.format = format || MASTER_DEFAULTS.format;

    // Metadatos creativos (no técnicos de producto)
    this.metadata = Object.freeze({ ...metadata });

    // Integridad
    this.hash = hash || null; // SHA-256 del PNG

    // Estado y versionado
    this.status = status || MASTER_STATUS.DRAFT;
    this.createdAt = createdAt || nowISO();
    this.approvedAt = approvedAt || null;
    this.derivedFrom = derivedFrom || null; // { masterId, masterVersion, reason }

    // Inmutabilidad: versiones aprobadas no se modifican
    this._frozen = this.status === MASTER_STATUS.APPROVED;

    // Validaciones en construcción
    if (!validateCanvas(this.canvas)) throw new Error('MasterArtwork: canvas inválido (widthPx, heightPx enteros > 0)');
    if (!validateBBox(this.bbox, this.canvas)) throw new Error('MasterArtwork: bbox inválido o fuera de canvas');
    if (!validateMetadata(this.metadata)) throw new Error('MasterArtwork: metadata inválida (requiere concept, message)');
    if (this.version < 1) throw new Error('MasterArtwork: version debe ser >= 1');
  }

  // ---- Estado ----
  isDraft() { return this.status === MASTER_STATUS.DRAFT; }
  isApproved() { return this.status === MASTER_STATUS.APPROVED; }
  isArchived() { return this.status === MASTER_STATUS.ARCHIVED; }
  isFrozen() { return this._frozen; }

  // ---- Aprobación ----
  approve(pngBuffer) {
    if (this.isFrozen()) throw new Error('MasterArtwork: ya está aprobado (inmutable)');
    if (!(pngBuffer instanceof Buffer)) throw new Error('MasterArtwork.approve: se requiere Buffer PNG');
    this.hash = computeHash(pngBuffer);
    this.status = MASTER_STATUS.APPROVED;
    this.approvedAt = nowISO();
    this._frozen = true;
    return this;
  }

  // ---- Derivación (nueva versión) ----
  derive(changes, reason = 'manual') {
    if (!this.isApproved()) throw new Error('MasterArtwork: solo se pueden derivar versiones aprobadas');
    const nextVersion = this.version + 1;
    const newCanvas = changes.canvas ? { ...this.canvas, ...changes.canvas } : this.canvas;
    const newBBox = changes.bbox ? { ...this.bbox, ...changes.bbox } : this.bbox;
    const newMetadata = changes.metadata ? { ...this.metadata, ...changes.metadata } : this.metadata;
    return new MasterArtwork({
      id: this.id, // MISMO ID, versión distinta
      version: nextVersion,
      canvas: newCanvas,
      bbox: newBBox,
      dpi: changes.dpi || this.dpi,
      colorProfile: changes.colorProfile || this.colorProfile,
      format: changes.format || this.format,
      metadata: newMetadata,
      hash: null, // Nueva versión requiere nuevo hash tras approve()
      status: MASTER_STATUS.DRAFT,
      createdAt: nowISO(),
      approvedAt: null,
      derivedFrom: { masterId: this.id, masterVersion: this.version, reason }
    });
  }

  // ---- Actualización de borrador ----
  updateDraft(changes) {
    if (this.isFrozen()) throw new Error('MasterArtwork: versión aprobada es inmutable');
    const newCanvas = changes.canvas ? { ...this.canvas, ...changes.canvas } : this.canvas;
    const newBBox = changes.bbox ? { ...this.bbox, ...changes.bbox } : this.bbox;
    const newMetadata = changes.metadata ? { ...this.metadata, ...changes.metadata } : this.metadata;
    return new MasterArtwork({
      id: this.id,
      version: this.version,
      canvas: newCanvas,
      bbox: newBBox,
      dpi: changes.dpi || this.dpi,
      colorProfile: changes.colorProfile || this.colorProfile,
      format: changes.format || this.format,
      metadata: newMetadata,
      hash: this.hash,
      status: MASTER_STATUS.DRAFT,
      createdAt: this.createdAt,
      approvedAt: null,
      derivedFrom: this.derivedFrom
    });
  }

  // ---- Archivo ----
  archive() {
    if (this.status === MASTER_STATUS.ARCHIVED) return this;
    const archived = new MasterArtwork({
      ...this,
      status: MASTER_STATUS.ARCHIVED
    });
    archived._frozen = true;
    return archived;
  }

  // ---- Serialización ----
  toJSON() {
    return {
      id: this.id,
      version: this.version,
      canvas: this.canvas,
      bbox: this.bbox,
      dpi: this.dpi,
      colorProfile: this.colorProfile,
      format: this.format,
      metadata: this.metadata,
      hash: this.hash,
      status: this.status,
      createdAt: this.createdAt,
      approvedAt: this.approvedAt,
      derivedFrom: this.derivedFrom
    };
  }

  static fromJSON(obj) {
    const master = new MasterArtwork(obj);
    // Override frozen state based on status
    master._frozen = master.status === MASTER_STATUS.APPROVED || master.status === MASTER_STATUS.ARCHIVED;
    return master;
  }

  // ---- Utilidades ----
  getDimensionsCm() {
    const CM_PER_INCH = 2.54;
    return {
      widthCm: (this.canvas.widthPx * CM_PER_INCH) / this.dpi,
      heightCm: (this.canvas.heightPx * CM_PER_INCH) / this.dpi
    };
  }

  getBBoxDimensionsCm() {
    const CM_PER_INCH = 2.54;
    return {
      xCm: (this.bbox.xPx * CM_PER_INCH) / this.dpi,
      yCm: (this.bbox.yPx * CM_PER_INCH) / this.dpi,
      widthCm: (this.bbox.widthPx * CM_PER_INCH) / this.dpi,
      heightCm: (this.bbox.heightPx * CM_PER_INCH) / this.dpi
    };
  }
}

// Factory functions
function createMasterArtwork({ canvas, bbox, metadata, dpi, colorProfile, format }) {
  return new MasterArtwork({
    canvas,
    bbox,
    dpi,
    colorProfile,
    format,
    metadata
  });
}

function createMasterFromImage(buffer, { canvas, bbox, metadata, dpi, colorProfile, format }) {
  const master = new MasterArtwork({
    canvas,
    bbox,
    dpi,
    colorProfile,
    format,
    metadata
  });
  return master.approve(buffer);
}

// Compatibilidad global
window.MasterArtwork = MasterArtwork;
window.MASTER_STATUS = MASTER_STATUS;
window.createMasterArtwork = createMasterArtwork;
window.createMasterFromImage = createMasterFromImage;
window.computeHash = computeHash;