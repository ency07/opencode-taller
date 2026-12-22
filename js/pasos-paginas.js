/* Pasos para el Generador de ideas (constructor-prompt.html) y el Constructor de bancos
   (constructor-prompt-ia.html). No cambia ids ni lógica: solo muestra por partes lo que ya existe.
   Si algo falla al armar, no oculta nada. «Ver todo junto» vuelve a la vista de siempre. */
(function () {
  'use strict';
  var KEY = 'POD2|ui|pasos-paginas';
  var pagina = document.documentElement.getAttribute('data-pagina');
  var D = document;
  function activo() { try { return localStorage.getItem(KEY) !== '0'; } catch (e) { return true; } }
  function guardar(v) { try { localStorage.setItem(KEY, v ? '1' : '0'); } catch (e) { /* sin almacenamiento */ } }
  function el(t, c, h) { var n = D.createElement(t); if (c) n.className = c; if (h != null) n.innerHTML = h; return n; }

  var PASOS, actual = 0, chips, info, bAnt, bSig, pregunta, nav = null;

  if (pagina === 'constructor') {
    var tabs = [].slice.call(D.querySelectorAll('.tab'));
    if (tabs.length !== 4) return;
    PASOS = [
      { t: 'Mercado y salida', q: '¿Para qué mercado es y qué quieres que te devuelva la IA?' },
      { t: 'Reglas', q: '¿Qué reglas debe respetar la IA?', s: 'Ya vienen las recomendadas; cambia solo lo que necesites.' },
      { t: 'Datos de la serie', q: '¿Sobre qué es la serie?', s: 'Concepto, mensaje y motivos.' },
      { t: 'Producto y bancos', q: '¿En qué producto se imprime?', s: 'Al terminar, copia el prompt en la columna de la derecha.' }
    ];
    nav = {
      ir: function (i) { tabs[i].click(); },
      leer: function () { for (var i = 0; i < tabs.length; i++) if (tabs[i].classList.contains('active')) return i; return 0; },
      ancla: D.querySelector('.tabs'),
      escuchar: function (f) { tabs.forEach(function (t) { t.addEventListener('click', function () { setTimeout(f, 0); }); }); },
      alternar: false
    };
  } else if (pagina === 'constructor-ia') {
    var grupos = [['market', 'familia', 'subnicho'], ['producto', 'audiencia', 'tipoGroup'], ['idioma', 'tono', 'contexto']];
    var campos = [];
    for (var g = 0; g < grupos.length; g++) for (var k = 0; k < grupos[g].length; k++) {
      var nodo = D.getElementById(grupos[g][k]); var f = nodo && nodo.closest('.field');
      if (!f) return; campos.push([f, g + 1]);
    }
    var paneles = D.querySelectorAll('.container > .panel');
    if (paneles.length < 2) return;
    campos.forEach(function (c) { c[0].setAttribute('data-pp', String(c[1])); });
    paneles[0].setAttribute('data-pp', '1 2 3'); paneles[1].setAttribute('data-pp', '4');
    PASOS = [
      { t: 'Mercado y estilo', q: '¿Para qué mercado y estilo son los candidatos?' },
      { t: 'Producto y tipo', q: '¿Qué producto y qué tipo de propuesta quieres?' },
      { t: 'Idioma y tono', q: '¿En qué idioma y con qué tono?', s: 'El contexto es opcional.' },
      { t: 'Prompt', q: 'Listo: crea el prompt y cópialo a tu IA.' }
    ];
    nav = {
      ir: function (i) { actual = i; D.body.setAttribute('data-pp-paso', String(i + 1)); },
      leer: function () { return actual; },
      ancla: paneles[0],
      escuchar: function () {},
      alternar: true
    };
  } else return;

  function pintar() {
    var i = nav.leer(); actual = i;
    [].forEach.call(chips.children, function (b, n) { b.className = n === i ? 'on' : (n < i ? 'hecho' : ''); });
    info.textContent = 'Paso ' + (i + 1) + ' de ' + PASOS.length + ' · ' + PASOS[i].t;
    bAnt.disabled = i === 0; bSig.disabled = i === PASOS.length - 1;
    pregunta.innerHTML = PASOS[i].q + (PASOS[i].s ? '<small>' + PASOS[i].s + '</small>' : '');
  }
  function ir(i) { if (i < 0 || i >= PASOS.length) return; nav.ir(i); pintar(); try { chips.scrollIntoView({ block: 'nearest' }); } catch (e) { /* ok */ } }

  chips = el('div', 'pp-pag'); chips.setAttribute('role', 'group'); chips.setAttribute('aria-label', 'Pasos');
  PASOS.forEach(function (p, n) { var b = el('button', '', '<b>' + (n + 1) + '</b>' + p.t); b.type = 'button'; b.addEventListener('click', function () { ir(n); }); chips.appendChild(b); });
  pregunta = el('div', 'pp-pregunta');
  bAnt = el('button', '', '← Anterior'); bAnt.type = 'button'; bAnt.addEventListener('click', function () { ir(actual - 1); });
  bSig = el('button', 'pp-sig', 'Siguiente →'); bSig.type = 'button'; bSig.addEventListener('click', function () { ir(actual + 1); });
  info = el('div', 'pp-info');
  var barra = el('div', 'pp-barra'); barra.appendChild(bAnt); barra.appendChild(info);
  if (nav.alternar) {
    var todo = el('button', 'pp-todo', 'Ver todo junto'); todo.type = 'button';
    todo.addEventListener('click', function () { var on = D.body.classList.toggle('pp-pag-on'); guardar(on); todo.textContent = on ? 'Ver todo junto' : 'Ver por pasos'; });
    barra.appendChild(todo);
  }
  barra.appendChild(bSig);

  nav.ancla.parentNode.insertBefore(chips, nav.ancla);
  chips.parentNode.insertBefore(pregunta, nav.ancla);
  var contenedor = nav.alternar ? D.querySelector('.container') : (D.querySelector('.left-col') || D.body);
  contenedor.appendChild(barra);
  nav.escuchar(pintar);

  if (nav.alternar) {
    if (activo()) { D.body.classList.add('pp-pag-on'); } else { todo.textContent = 'Ver por pasos'; }
    D.body.setAttribute('data-pp-paso', '1');
  } else { D.body.classList.add('pp-pag-on'); }
  pintar();
})();
