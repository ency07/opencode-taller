(function () {
  'use strict';
  /* PORTERO DE LA IA, lado de la página. Si hay sesión y el portero (api/ia.js) tiene claves guardadas en Vercel,
     los proveedores se usan sin pegar nada. Aquí nunca hay claves: solo una marca que dice «pídesela al portero». */
  var MARCA = '@portero', RUTA = '/api/ia';
  var est = { codigo: 'sin-mirar', proveedores: [], hoy: 0, tope: 0, mensaje: '' };

  function poner(x) { est = Object.assign({ codigo: 'sin-mirar', proveedores: [], hoy: 0, tope: 0, mensaje: '' }, x); try { window.dispatchEvent(new CustomEvent('portero-ia')); } catch (e) { /* sin eventos */ } return est; }
  async function token() { try { return window.PODSync && window.PODSync.token ? await window.PODSync.token() : ''; } catch (e) { return ''; } }
  async function revisar() {
    var t = await token();
    if (!t) return poner({ codigo: 'sesion' });
    try {
      var r = await fetch(RUTA, { headers: { Authorization: 'Bearer ' + t } }), j = await r.json();
      if (r.ok && j && j.ok) return poner({ codigo: 'listo', proveedores: j.proveedores || [], hoy: j.hoy || 0, tope: j.tope || 0 });
      if (j && j.error && j.error.portero) return poner({ codigo: j.error.portero, mensaje: j.error.message });
    } catch (e) { /* no hay portero en este sitio */ }
    return poner({ codigo: 'no-instalado' });
  }
  function tiene(proveedor) { return est.codigo === 'listo' && est.proveedores.indexOf(proveedor) !== -1; }
  function conPortero(slots) { return (slots || []).map(function (s) { return s && !s.key && tiene(s.provider) ? Object.assign({}, s, { key: MARCA }) : s; }); }
  async function pedir(proveedor, modelo, cuerpo, signal) {
    var t = await token();
    return fetch(RUTA, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t }, body: JSON.stringify({ proveedor: proveedor, modelo: modelo, cuerpo: cuerpo }), signal: signal });
  }
  function texto() {
    if (est.codigo === 'listo') return est.proveedores.length ? 'Listo: usas las claves guardadas (' + est.proveedores.join(', ') + '). No tienes que pegar nada. Hoy llevas ' + est.hoy + ' de ' + est.tope + ' pedidos.' : 'El portero funciona, pero todavía no hay claves guardadas en Vercel.';
    if (est.codigo === 'sesion') return 'Para usar las claves guardadas, inicia sesión en Menú → «Sincronizar y guardar».';
    return est.mensaje || '';
  }
  window.PorteroIA = { MARCA: MARCA, estado: function () { return est; }, revisar: revisar, tiene: tiene, conPortero: conPortero, pedir: pedir, texto: texto };
})();
