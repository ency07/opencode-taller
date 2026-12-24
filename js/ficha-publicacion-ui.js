(function () {
  'use strict';
  /* Taller POD — pantalla de la ficha de publicación. Solo cablea botones; la lógica vive en ficha-publicacion.js. */
  var $ = function (id) { return document.getElementById(id); };
  var CLAVE = 'POD2|ficha|lista';
  var CLAVE_COL = 'POD2|ficha|coleccion';
  var lectura = null;
  var lista = [];

  function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify(lista)); } catch (e) { /* lleno o bloqueado */ } }
  function recuperar() { try { var o = JSON.parse(localStorage.getItem(CLAVE) || '[]'); if (Array.isArray(o)) lista = o; } catch (e) { lista = []; } }
  function msg(id, t, malo) { var e = $(id); if (!e) return; e.textContent = t || ''; e.style.color = malo ? '#eb5757' : ''; }
  function plataformas() { var v = ($('fichaPlat') || {}).value || 'todas'; return v === 'todas' ? ['redbubble', 'displate', 'latostadora'] : v.split(','); }
  /* La tienda elegida arriba decide la ficha de publicación. */
  document.addEventListener('change', function (e) {
    if (!e.target || e.target.id !== 'marketplace') return;
    var pl = $('fichaPlat'); if (pl && Array.from(pl.options).some(function (o) { return o.value === e.target.value; })) { pl.value = e.target.value; pl.dispatchEvent(new Event('change', { bubbles: true })); }
  });
  function coleccion() { var c = $('coleccion'); return c ? c.value.trim() : ''; }
  function val(id) { var e = $(id); return e ? e.value.trim() : ''; }

  function pintarLista() {
    var cont = $('fichaLista'); if (!cont) return;
    cont.textContent = '';
    if (!lista.length) return;
    var ul = document.createElement('ul');
    lista.forEach(function (it, i) {
      var li = document.createElement('li');
      var fichas = (it.lectura.fichas || []).map(function (f) { return f.plataforma; }).join(', ');
      li.textContent = (it.coleccion || '(sin colección)') + ' · ' + (it.arte || '(sin nombre)') + ' · ' + fichas + ' ';
      var b = document.createElement('button'); b.type = 'button'; b.className = 'ghost'; b.textContent = 'Quitar';
      b.addEventListener('click', function () { lista.splice(i, 1); guardar(); pintarLista(); });
      li.appendChild(b); ul.appendChild(li);
    });
    cont.appendChild(ul);
  }

  function pedir() {
    var F = window.FichaPublicacion;
    var ctx = {
      coleccion: coleccion() || val('serie'), titulo: val('fichaTitulo'), concepto: val('concept'), mensaje: val('message'), apoyo: val('support'),
      plataformas: plataformas()
    };
    var t = F.bloquePrompt(ctx);
    var ok = function () { msg('fichaPedirEstado', 'Pedido copiado. Pégalo en tu chat de IA y trae la respuesta al paso 2.'); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, function () { msg('fichaPedirEstado', 'No pude copiar solo: el pedido quedó en el campo del paso 2, cópialo de ahí.', true); $('fichaTexto').value = t; });
    else { $('fichaTexto').value = t; msg('fichaPedirEstado', 'Tu navegador no deja copiar solo: el pedido quedó en el campo del paso 2.', true); }
  }

  function leer() {
    var F = window.FichaPublicacion;
    lectura = F.parse($('fichaTexto').value);
    if (!lectura.ok) { msg('fichaEstado', lectura.error, true); return; }
    var r = F.validar(lectura);
    var partes = [];
    partes.push(r.ok ? 'Todo dentro de los límites verificados.' : 'Hay que corregir: ' + r.errores.join(' | '));
    if (r.advertencias.length) partes.push('Avisos: ' + r.advertencias.join(' | '));
    if (lectura.descartadas && lectura.descartadas.length) partes.push('Descartado: ' + lectura.descartadas.join(' | '));
    msg('fichaEstado', partes.join('  ·  '), !r.ok);
  }

  function guardarItem() {
    if (!lectura || !lectura.ok) { msg('fichaEstado', 'Primero pulsa «Leer y revisar».', true); return; }
    var r = window.FichaPublicacion.validar(lectura);
    if (!r.ok) { msg('fichaEstado', 'No se guarda mientras haya errores: ' + r.errores.join(' | '), true); return; }
    lista.push({ coleccion: coleccion() || lectura.coleccion || '', arte: val('fichaTitulo') || val('message'), lectura: lectura });
    guardar(); pintarLista(); msg('fichaEstado', 'Guardado. En la lista: ' + lista.length);
  }

  function descargar() {
    if (!lista.length) { msg('fichaEstado', 'La lista está vacía.', true); return; }
    var blob = new Blob([window.FichaPublicacion.aCSV(lista)], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'fichas-publicacion.csv';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }

  function archivo(ev) {
    var f = ev.target.files && ev.target.files[0];
    if (!f) return;
    var V = window.ValidacionArchivo;
    var url = URL.createObjectURL(f);
    var img = new Image();
    img.onload = function () {
      var ext = (f.name.split('.').pop() || '').toUpperCase();
      var r = V.validarDisplate({ widthPx: img.naturalWidth, heightPx: img.naturalHeight, formato: ext, bytes: f.size });
      var t = img.naturalWidth + ' × ' + img.naturalHeight + ' px · ' + (f.size / 1048576).toFixed(1) + ' MB · ' + ext + '. ' +
        (r.estado === 'valido' ? 'Medidas correctas.' : 'No cumple: ' + r.faltantes.join('; ') + '.') +
        (r.avisos.length ? ' Avisos: ' + r.avisos.join('; ') + '.' : '') + ' Revisa a ojo: ' + r.revisar.join('; ') + '.';
      msg('fichaArchivoEstado', t, r.estado !== 'valido');
      URL.revokeObjectURL(url);
    };
    img.onerror = function () { msg('fichaArchivoEstado', 'No pude leer esa imagen.', true); URL.revokeObjectURL(url); };
    img.src = url;
  }

  function init() {
    if (!$('panelFicha')) return;
    recuperar(); pintarLista();
    var c = $('coleccion');
    if (c) { try { c.value = localStorage.getItem(CLAVE_COL) || ''; } catch (e) { /* ok */ } c.addEventListener('input', function () { try { localStorage.setItem(CLAVE_COL, c.value); } catch (e) { /* ok */ } }); }
    $('fichaPedir').addEventListener('click', pedir);
    $('fichaLeer').addEventListener('click', leer);
    $('fichaGuardar').addEventListener('click', guardarItem);
    $('fichaCSV').addEventListener('click', descargar);
    $('fichaVaciar').addEventListener('click', function () { lista = []; guardar(); pintarLista(); msg('fichaEstado', 'Lista vacía.'); });
    $('fichaArchivo').addEventListener('change', archivo);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
