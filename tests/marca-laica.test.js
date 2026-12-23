/* Auditoría 3 y 4: sin objetos religiosos donde el prompt los prohíbe; inglés laico en «auto» = TO BE Dept. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const src = f => fs.readFileSync(path.join(__dirname, '..', 'js', f), 'utf8');
const motor = src('motor-nucleo.js');
const trozo = (ini, fin) => { const a = motor.indexOf(ini), b = motor.indexOf(fin, a); assert.ok(a >= 0 && b > a, ini); return motor.slice(a, b); };
const ctx = { console, MOTOR_STATE: {}, gospel: false, getBrandProfile: id => ({ doctrine: id !== 'TOBE_DEPT' }) }; vm.createContext(ctx);
vm.runInContext('function isGospelMarket(){return gospel;}\n' + trozo('function _normalizeTxt', '\n}\n') + '\n}\n'
  + trozo('/* --- Marca activa', '/* --- Aviso (no bloquea)') + trozo('/* --- Objetos religiosos', '/* --- fin objetos religiosos'), ctx);
let n = 0; const ok = (c, m) => { n++; assert.ok(c, m); };
const marca = (market, brand) => { ctx.MOTOR_STATE = { market, brand: brand || 'auto' }; return ctx._activeBrandId(); };
ok(marca('global_en') === 'TOBE_DEPT' && marca('anglo') === 'TOBE_DEPT', 'inglés laico en auto = TO BE Dept.');
ok(marca('gospel_en') === 'CrossLampCo' && marca('colombia') === 'BERESHITH_CO', 'las demás no cambian');
ok(marca('global_en', 'CrossLampCo') === 'CrossLampCo', 'la elección manual manda');
const pool = ['cross with a small empty tomb', 'church bell that rings once', 'cruz con una pequeña tumba vacía', 'Virgen del Carmen cuidando el camino',
  'altar popular', 'santo de barrio', 'cross-stitched napkin', 'egg basket', 'semana santa en familia', 'crossroads sign'];
ctx.MOTOR_STATE = { market: 'global_en', brand: 'auto' };
ok(ctx._filtrarReligiosos(pool, 'easter').join('|') === 'cross-stitched napkin|egg basket|semana santa en familia|crossroads sign', ctx._filtrarReligiosos(pool, 'easter').join('|'));
ctx.MOTOR_STATE = { market: 'colombia', brand: 'auto' };
ok(ctx._filtrarReligiosos(pool, 'fe_popular_col').length === pool.length, 'Fe popular conserva sus objetos');
ctx.MOTOR_STATE = { market: 'colombia', brand: 'TOBE_DEPT' };
ok(ctx._filtrarReligiosos(pool, 'fe_popular_col').length === 4, 'TO BE Dept. no usa objetos religiosos ni en Fe popular');
ctx.gospel = true; ctx.MOTOR_STATE = { market: 'gospel_es', brand: 'auto' };
ok(ctx._filtrarReligiosos(pool, 'gospel_es').length === pool.length, 'Gospel no se filtra');
console.log('marca-laica OK (' + n + ' comprobaciones)');
