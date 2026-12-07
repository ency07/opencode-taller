'use strict';

/* ============================================================
   MASTER STORE — Persistencia local (localStorage + IndexedDB)
   Guarda y recupera MasterArtwork con migración y separación
   de borradores/aprobados/archivados.
   ============================================================ */

const DB_NAME = 'taller-pod-masters';
const DB_VERSION = 1;
const STORE_MASTERS = 'masters';
const STORE_IMAGES = 'master-images';
const LS_INDEX_KEY = 'taller-pod-master-index';

let _dbPromise = null;

function openDB() {
  if (_dbPromise) return _dbPromise;
  _dbPromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB no disponible'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_MASTERS)) {
        const store = db.createObjectStore(STORE_MASTERS, { keyPath: 'id' });
        store.createIndex('status', 'status', { unique: false });
        store.createIndex('createdAt', 'createdAt', { unique: false });
        store.createIndex('version', 'version', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORE_IMAGES)) {
        db.createObjectStore(STORE_IMAGES, { keyPath: 'masterId' });
      }
    };
  });
  return _dbPromise;
}

function readIndex() {
  try {
    const raw = localStorage.getItem(LS_INDEX_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeIndex(index) {
  localStorage.setItem(LS_INDEX_KEY, JSON.stringify(index));
}

function updateIndexEntry(master) {
  const index = readIndex();
  index[master.id] = {
    id: master.id,
    version: master.version,
    status: master.status,
    createdAt: master.createdAt,
    approvedAt: master.approvedAt,
    derivedFrom: master.derivedFrom,
    concept: master.metadata?.concept || '',
    message: master.metadata?.message || ''
  };
  writeIndex(index);
}

function removeIndexEntry(masterId) {
  const index = readIndex();
  delete index[masterId];
  writeIndex(index);
}

class MasterStore {
  constructor() {
    this._ready = false;
  }

  async _ensureDB() {
    if (!this._ready) {
      await openDB();
      this._ready = true;
    }
  }

  // ---- Guardar Master ----
  async save(master) {
    await this._ensureDB();
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_MASTERS, 'readwrite');
      const store = tx.objectStore(STORE_MASTERS);
      const data = master.toJSON();
      const request = store.put(data);
      request.onsuccess = () => {
        updateIndexEntry(master);
        resolve(master);
      };
      request.onerror = () => reject(request.error);
    });
  }

  // ---- Guardar imagen PNG asociada ----
  async saveImage(masterId, pngBuffer) {
    await this._ensureDB();
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_IMAGES, 'readwrite');
      const store = tx.objectStore(STORE_IMAGES);
      const request = store.put({ masterId, buffer: pngBuffer, savedAt: new Date().toISOString() });
      request.onsuccess = () => resolve(true);
      request.onerror = () => reject(request.error);
    });
  }

  // ---- Recuperar Master por ID ----
  async get(masterId) {
    await this._ensureDB();
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_MASTERS, 'readonly');
      const store = tx.objectStore(STORE_MASTERS);
      const request = store.get(masterId);
      request.onsuccess = () => {
        const data = request.result;
        if (!data) return resolve(null);
        resolve(window.MasterArtwork.fromJSON(data));
      };
      request.onerror = () => reject(request.error);
    });
  }

  // ---- Recuperar imagen PNG ----
  async getImage(masterId) {
    await this._ensureDB();
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_IMAGES, 'readonly');
      const store = tx.objectStore(STORE_IMAGES);
      const request = store.get(masterId);
      request.onsuccess = () => {
        const data = request.result;
        resolve(data?.buffer || null);
      };
      request.onerror = () => reject(request.error);
    });
  }

  // ---- Listar con filtros ----
  async list({ status, limit = 50, offset = 0, sortBy = 'createdAt', sortDir = 'desc' } = {}) {
    await this._ensureDB();
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_MASTERS, 'readonly');
      const store = tx.objectStore(STORE_MASTERS);
      const index = status ? store.index('status') : store.index(sortBy);
      const request = index.getAll();
      request.onsuccess = () => {
        let results = request.result.map(d => window.MasterArtwork.fromJSON(d));
        if (status) results = results.filter(m => m.status === status);
        results.sort((a, b) => {
          const av = a[sortBy], bv = b[sortBy];
          const cmp = av < bv ? -1 : av > bv ? 1 : 0;
          return sortDir === 'desc' ? -cmp : cmp;
        });
        resolve(results.slice(offset, offset + limit));
      };
      request.onerror = () => reject(request.error);
    });
  }

  // ---- Contar ----
  async count(status) {
    await this._ensureDB();
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_MASTERS, 'readonly');
      const store = tx.objectStore(STORE_MASTERS);
      const request = status ? store.index('status').count(status) : store.count();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  // ---- Eliminar (soft delete → archived) ----
  async delete(masterId) {
    const master = await this.get(masterId);
    if (!master) return false;
    const archived = master.archive();
    await this.save(archived);
    return true;
  }

  // ---- Borrado físico (solo para limpieza) ----
  async hardDelete(masterId) {
    await this._ensureDB();
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction([STORE_MASTERS, STORE_IMAGES], 'readwrite');
      tx.objectStore(STORE_MASTERS).delete(masterId);
      tx.objectStore(STORE_IMAGES).delete(masterId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    removeIndexEntry(masterId);
  }

  // ---- Migración de esquema (futuro) ----
  async migrate(targetVersion) {
    if (targetVersion <= DB_VERSION) return;
    // Placeholder para migraciones futuras
    throw new Error(`Migración a v${targetVersion} no implementada`);
  }

  // ---- Verificar integridad ----
  async verifyIntegrity(masterId) {
    const master = await this.get(masterId);
    if (!master) return { ok: false, reason: 'no_encontrado' };
    if (!master.hash) return { ok: false, reason: 'sin_hash' };
    const buffer = await this.getImage(masterId);
    if (!buffer) return { ok: false, reason: 'sin_imagen' };
    const computed = window.computeHash(buffer);
    return { ok: computed === master.hash, expected: master.hash, computed };
  }

  // ---- Estadísticas ----
  async stats() {
    const drafts = await this.count('draft');
    const approved = await this.count('approved');
    const archived = await this.count('archived');
    return { drafts, approved, archived, total: drafts + approved + archived };
  }
}

// Singleton
let _storeInstance = null;
function getMasterStore() {
  if (!_storeInstance) _storeInstance = new MasterStore();
  return _storeInstance;
}

// Compatibilidad global
window.MasterStore = MasterStore;
window.getMasterStore = getMasterStore;