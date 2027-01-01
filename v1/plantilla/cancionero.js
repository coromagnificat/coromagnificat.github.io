/* ==========================================================================
   Plantilla del cancionero · lógica del visor y constructor del HTML
   Se ejecuta de dos maneras:
     1. Incrustada en cada cancionero estático, con window.CM_CANCIONERO.
     2. Como window.CMPlantilla (js/plantilla-cancionero.js) para generar
        cancioneros desde el navegador o desde scripts/generar.mjs.
   ========================================================================== */
(function () {
  'use strict';

  var NOMBRES_MOMENTO = {
    entrada: 'Canto de entrada',
    penitencial: 'Acto penitencial',
    gloria: 'Himno de Gloria',
    aclamacion: 'Aclamación antes del Evangelio',
    ofertorio: 'Presentación de los dones',
    santo: 'Santo (Sanctus)',
    padre_nuestro: 'Padre Nuestro',
    paz: 'Rito de la paz',
    cordero: 'Cordero de Dios (Agnus Dei)',
    comunion: 'Canto de comunión',
    salida: 'Rito de conclusión',
    especial: 'Otros cantos'
  };
  var ORDEN_MOMENTOS = ['entrada', 'penitencial', 'gloria', 'aclamacion', 'ofertorio', 'santo', 'padre_nuestro', 'paz', 'cordero', 'comunion', 'salida', 'especial'];
  var NOMBRES_COLOR = { blanco: 'Blanco', morado: 'Morado', verde: 'Verde', rojo: 'Rojo', rosa: 'Rosa' };
  var DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

  var ICONOS = {
    libro: '<path d="M2 4.5h6a4 4 0 0 1 4 4V21a3 3 0 0 0-3-3H2Z"/><path d="M22 4.5h-6a4 4 0 0 0-4 4V21a3 3 0 0 1 3-3h7Z"/>',
    lista: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
    izq: '<path d="M19 12H5"/><path d="m11 18-6-6 6-6"/>',
    der: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    lugar: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
    pantalla: '<path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/>',
    salir: '<path d="M8 3h11v18H8"/><path d="M3 12h12"/><path d="m11 8-4 4 4 4"/>',
    descargar: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 19h16"/>',
    doc: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6"/><path d="M9 13h6M9 17h4"/>'
  };

  function icono(nombre, clase) {
    return '<svg class="cm-icono' + (clase ? ' ' + clase : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICONOS[nombre] || '') + '</svg>';
  }
  function escapar(v) {
    return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function normalizar(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }
  function parseISO(iso) {
    var p = String(iso || '').split('-').map(Number);
    return new Date(p[0] || 1970, (p[1] || 1) - 1, p[2] || 2);
  }
  function hora12(hora) {
    if (!hora) return 'Hora por confirmar';
    var p = String(hora).split(':');
    var h = parseInt(p[0], 10), m = String(p[1] || '00').padStart(2, '0');
    if (isNaN(h)) return hora;
    var suf = h >= 12 ? 'p.m.' : 'a.m.', h12 = h % 12; if (h12 === 0) h12 = 12;
    return h12 + ':' + m + ' ' + suf;
  }
  function pascua(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4,
      f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30,
      i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
      mes = Math.floor((h + l - 7 * m + 114) / 31), dia = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(y, mes - 1, dia);
  }
  function esCuaresma(esquema) {
    if (esquema && /cuaresma/i.test(esquema.tiempo || '')) return true;
    if (!esquema || !esquema.fecha) return false;
    var d = parseISO(esquema.fecha), e = pascua(d.getFullYear());
    var ceniza = new Date(e.getTime()); ceniza.setDate(ceniza.getDate() - 46);
    var sabado = new Date(e.getTime()); sabado.setDate(sabado.getDate() - 1);
    return d.getTime() >= ceniza.getTime() && d.getTime() <= sabado.getTime();
  }

  /* -----------------------------------------------------------------------
     Preparar los datos que consume el visor
     ----------------------------------------------------------------------- */
  function prepararDatos(esquema, catalogo) {
    esquema = esquema || {};
    var cats = Array.isArray(catalogo) ? catalogo : [];
    var porId = {};
    cats.forEach(function (c) { if (c && c.id) porId[c.id] = c; });

    var fecha = parseISO(esquema.fecha);
    var dias = DIAS[fecha.getDay()] || '';
    var fechaTexto = dias + ', ' + fecha.getDate() + ' de ' + (MESES[fecha.getMonth()] || '') + ' de ' + fecha.getFullYear();
    var dia = String(fecha.getDate()).padStart(2, '0');
    var mesAnio = (MESES[fecha.getMonth()] || '') + ' ' + fecha.getFullYear();

    var momentos = esquema.momentos || {};
    var orden = ORDEN_MOMENTOS.filter(function (m) { return momentos[m] && momentos[m].length; });
    Object.keys(momentos).forEach(function (m) {
      if (orden.indexOf(m) < 0 && momentos[m] && momentos[m].length) orden.push(m);
    });

    var slides = [], indice = [];
    orden.forEach(function (mid) {
      var nombre = NOMBRES_MOMENTO[mid] || mid;
      var items = [];
      (momentos[mid] || []).forEach(function (it) {
        if (!it) return;
        var c = it.cantoId ? porId[it.cantoId] : null;
        var omitido = !!it.omitido || (!it.cantoId && !it.letra && normalizar(it.titulo || '').indexOf('se omite') >= 0);
        var titulo = omitido ? (it.titulo || 'Se omite') : ((c && c.titulo) || it.titulo || 'Canto sin título');
        var tono = omitido ? '' : (it.tono || (c && c.tono) || '');
        var letra = omitido ? '' : ((c && c.letra) || it.letra || '');
        var n = slides.length + 1;
        var slide = {
          n: n, momento: mid, momentoNombre: nombre, titulo: titulo, tono: tono, letra: letra,
          omitido: omitido, nota: it.nota || '',
          tieneLetra: !!letra && !omitido
        };
        slides.push(slide);
        items.push({ n: n, titulo: titulo, tono: tono, omitido: omitido });
      });
      if (items.length) indice.push({ momento: mid, momentoNombre: nombre, items: items });
    });

    var cuaresma = esCuaresma(esquema);
    var avisos = [];
    if (cuaresma) {
      avisos.push('Estamos en Cuaresma: la Iglesia omite el Himno de Gloria y no se canta «Aleluya». La aclamación antes del Evangelio se hace sin «Aleluya».');
      var gloriaCantada = (momentos.gloria || []).some(function (it) { return it && !it.omitido && (it.cantoId || it.titulo) && normalizar(it.titulo || '').indexOf('se omite') < 0; });
      if (gloriaCantada) avisos.push('Este esquema incluye un Gloria cantado. En Cuaresma debe omitirse.');
      (momentos.aclamacion || []).forEach(function (it) {
        if (!it || it.omitido) return;
        var c = it.cantoId ? porId[it.cantoId] : null;
        var t = normalizar((it.titulo || '') + ' ' + ((c && c.titulo) || ''));
        if (t.indexOf('aleluya') >= 0 || t.indexOf('alelu') >= 0) avisos.push('«' + ((c && c.titulo) || it.titulo || 'Aleluya') + '» no debe cantarse en Cuaresma.');
      });
    }

    var colorId = String(esquema.color || '').toLowerCase();
    if (!NOMBRES_COLOR[colorId]) colorId = 'blanco';

    return {
      titulo: esquema.titulo || 'Celebración',
      tipo: esquema.tipo || '',
      fecha: esquema.fecha || '',
      fechaTexto: fechaTexto,
      dia: dia, mesAnio: mesAnio, diaSemana: dias,
      horaTexto: hora12(esquema.hora),
      lugar: esquema.lugar || '',
      tiempo: esquema.tiempo || '',
      color: colorId, colorNombre: NOMBRES_COLOR[colorId],
      estado: esquema.estado || 'publicado',
      notas: esquema.notas || '',
      cuaresma: cuaresma,
      avisos: avisos,
      total: slides.length,
      indice: indice,
      cantos: slides
    };
  }

  /* -----------------------------------------------------------------------
     Construir el HTML autónomo
     ----------------------------------------------------------------------- */
  function construir(esquema, catalogo) {
    var datos = prepararDatos(esquema, catalogo);
    var CSS = (typeof window !== 'undefined' && window.CM_PLANTILLA_CSS) || '';
    var HTML = (typeof window !== 'undefined' && window.CM_PLANTILLA_HTML) || '';
    var JS = (typeof window !== 'undefined' && window.CM_PLANTILLA_JS) || '';
    var datosJSON = JSON.stringify(datos).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
    var tituloDoc = datos.titulo + ' · Cancionero | Coro Magníficat';
    // Se usa split/join para no interpretar secuencias "$" del CSS o del JS.
    return HTML.split('{{TITULO}}').join(escapar(tituloDoc))
      .replace('{{COLOR}}', escapar(datos.color))
      .replace('{{CSS}}', function () { return CSS; })
      .replace('{{DATOS}}', function () { return datosJSON; })
      .replace('{{JS}}', function () { return JS; });
  }

  /* -----------------------------------------------------------------------
     Visor interactivo (solo navegador)
     ----------------------------------------------------------------------- */
  var _origenMontado = null;

  function slugNombre(s) {
    return normalizar(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48) || 'esquema';
  }

  function descargarHTMLActual() {
    if (!_origenMontado || !window.CM_PLANTILLA_HTML) return;
    var e = _origenMontado.esquema || {};
    var html = construir(e, _origenMontado.catalogo);
    var base = e.fecha ? e.fecha + '-' + slugNombre(e.titulo) : slugNombre(e.titulo || 'cancionero');
    var nombre = 'cancionero-' + base + '.html';
    var blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = nombre; a.style.display = 'none';
    document.body.appendChild(a); a.click();
    setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 800);
    if (window.CM && window.CM.toast) window.CM.toast('Cancionero descargado: ' + nombre, 'ok');
  }

  function iniciarVisor() {
    var datos = window.CM_CANCIONERO;
    if (!datos) return;
    var app = document.getElementById('cm-app');
    if (!app || app.getAttribute('data-iniciado') === '1') return;
    app.setAttribute('data-iniciado', '1');

    document.body.setAttribute('data-color', datos.color || 'blanco');
    var cantos = datos.cantos || [];
    var indice = datos.indice || [];
    var total = cantos.length;

    var portadaHTML =
      '<div class="cm-view cm-cover" data-vista="portada">' +
        '<div class="cm-inner">' +
          '<p class="cm-cover__kicker">Coro Magníficat · Cancionero de la celebración</p>' +
          '<div class="cm-cover__ornamento" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 4v16M7 9h10"/><path d="M4 19.5 12 21l8-1.5"/></svg></div>' +
          '<h1>' + escapar(datos.titulo) + '</h1>' +
          (datos.tipo ? '<p class="cm-cover__tipo">' + escapar(datos.tipo) + (datos.tiempo ? ' · ' + escapar(datos.tiempo) : '') + '</p>' : '') +
          '<div class="cm-cover__fecha">' +
            '<span class="cm-cover__dia">' + escapar(datos.fechaTexto) + '</span>' +
            '<span class="cm-cover__hora">' + icono('reloj') + escapar(datos.horaTexto) + '</span>' +
          '</div>' +
          '<div class="cm-cover__chips">' +
            '<span class="cm-chip cm-chip--color">Color ' + escapar(datos.colorNombre.toLowerCase()) + '</span>' +
            (datos.tiempo ? '<span class="cm-chip">' + escapar(datos.tiempo) + '</span>' : '') +
            '<span class="cm-chip">' + (total === 1 ? '1 canto' : total + ' cantos') + '</span>' +
            (datos.estado !== 'publicado' ? '<span class="cm-chip cm-chip--borrador">Borrador</span>' : '') +
          '</div>' +
          (datos.lugar ? '<p class="cm-cover__lugar">' + icono('lugar') + ' ' + escapar(datos.lugar) + '</p>' : '') +
          (datos.notas ? '<p class="cm-cover__nota">' + escapar(datos.notas) + '</p>' : '') +
          (datos.avisos || []).map(function (a) { return '<p class="cm-cover__nota">' + escapar(a) + '</p>'; }).join('') +
          '<div class="cm-cover__acciones">' +
            '<button type="button" class="cm-btn" data-accion="comenzar">' + icono('libro') + (total ? 'Comenzar' : 'Ver índice') + '</button>' +
            (total ? '<button type="button" class="cm-btn cm-btn--ghost" data-accion="indice">' + icono('lista') + 'Índice de cantos</button>' : '') +
          '</div>' +
          '<p class="cm-cover__pie">Preparado por el Coro Magníficat · Parroquia Nuestra Señora de Guadalupe, Campo Claro</p>' +
        '</div>' +
      '</div>';

    var indiceHTML;
    if (!total) {
      indiceHTML = '<div class="cm-view cm-indice" data-vista="indice" hidden><div class="cm-inner">' +
        '<div class="cm-indice__head"><h2>Índice de cantos</h2></div>' +
        '<div class="cm-slide__vacio">' + icono('doc') + '<strong>Este esquema todavía no tiene cantos</strong><p>Cuando el esquema tenga cantos, aquí aparecerá el índice completo de la celebración.</p></div>' +
        '</div></div>';
    } else {
      indiceHTML = '<div class="cm-view cm-indice" data-vista="indice" hidden><div class="cm-inner">' +
        '<div class="cm-indice__head"><h2>Índice de cantos</h2><p>' + (total === 1 ? '1 canto' : total + ' cantos') + ' · pulsa en un título para ir a su letra</p></div>' +
        indice.map(function (g) {
          return '<div class="cm-indice__grupo">' +
            '<p class="cm-indice__mom">' + escapar(g.momentoNombre) + '</p>' +
            g.items.map(function (it) {
              return '<button type="button" class="cm-indice__item' + (it.omitido ? ' cm-indice__item--omitido' : '') + '" data-ir="' + (it.n - 1) + '">' +
                '<span class="cm-indice__num">' + (it.omitido ? '—' : it.n) + '</span>' +
                '<span class="cm-indice__canto"><span class="cm-indice__titulo">' + escapar(it.titulo) + '</span>' +
                (it.omitido ? '<span class="cm-indice__omitido">Se omite en esta celebración</span>' : '') + '</span>' +
                (it.tono ? '<span class="cm-indice__tono">' + escapar(it.tono) + '</span>' : '') +
              '</button>';
            }).join('') +
          '</div>';
        }).join('') +
        '</div></div>';
    }

    var cantoHTML =
      '<div class="cm-view cm-slide" data-vista="canto" hidden>' +
        '<div class="cm-slide__inner">' +
          '<div class="cm-slide__progress" aria-hidden="true"><span id="cm-progress"></span></div>' +
          '<div class="cm-slide__head">' +
            '<div class="cm-slide__topline"><p class="cm-slide__momento" id="cm-momento"></p><span class="cm-slide__contador" id="cm-contador"></span></div>' +
            '<div><h1 class="cm-slide__titulo" id="cm-titulo"></h1><span class="cm-slide__tono" id="cm-tono" hidden></span></div>' +
          '</div>' +
          '<div class="cm-slide__letra-wrap" id="cm-letra-wrap"></div>' +
        '</div>' +
      '</div>';

    app.innerHTML =
      '<header class="cm-top">' +
        '<div class="cm-top__marca">' +
          '<span class="cm-top__sello" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3.1c1.5 2 2.5 3.6 2.5 5.1a2.5 2.5 0 0 1-5 0c0-1.5 1-3.1 2.5-5.1Z" fill="currentColor"/><path d="M4.8 13.2c2.4-.8 4.7-.6 7.2.8 2.5-1.4 4.8-1.6 7.2-.8v5.3c-2.4-.8-4.7-.6-7.2.8-2.5-1.4-4.8-1.6-7.2-.8v-5.3Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg></span>' +
          '<span class="cm-top__texto"><strong>' + escapar(datos.titulo) + '</strong><small>Cancionero · Coro Magníficat</small></span>' +
        '</div>' +
        '<div class="cm-top__tools">' +
          '<button type="button" class="cm-tool" data-accion="indice" aria-label="Ver índice de cantos" aria-pressed="false">' + icono('lista') + '<span class="cm-tool__etiqueta">Índice</span></button>' +
          '<button type="button" class="cm-tool cm-tool--texto" data-accion="menos" aria-label="Reducir el tamaño de la letra" title="Reducir letra">−</button>' +
          '<button type="button" class="cm-tool cm-tool--texto" data-accion="mas" aria-label="Aumentar el tamaño de la letra" title="Aumentar letra">+</button>' +
          (_origenMontado && window.CM_PLANTILLA_HTML ? '<button type="button" class="cm-tool" data-accion="descargar" aria-label="Descargar HTML sin conexión" title="Descargar HTML único sin conexión (para Telegram, WhatsApp…)">' + icono('descargar') + '<span class="cm-tool__etiqueta">Descargar HTML</span></button>' : '') +
          '<button type="button" class="cm-tool" data-accion="pantalla" aria-label="Pantalla completa" aria-pressed="false" title="Pantalla completa">' + icono('pantalla') + '<span class="cm-tool__etiqueta">Pantalla completa</span></button>' +
        '</div>' +
      '</header>' +
      '<main class="cm-stage" id="cm-stage">' + portadaHTML + indiceHTML + cantoHTML + '</main>' +
      '<footer class="cm-bottom">' +
        '<button type="button" class="cm-nav" data-accion="anterior" aria-label="Anterior">' + icono('izq') + '<span class="cm-nav__texto">Anterior</span></button>' +
        '<div class="cm-bottom__centro" id="cm-centro" aria-live="polite"></div>' +
        '<button type="button" class="cm-nav cm-nav--sig" data-accion="siguiente" aria-label="Siguiente"><span class="cm-nav__texto">Siguiente</span>' + icono('der') + '</button>' +
      '</footer>';

    var $ = function (sel) { return app.querySelector(sel); };
    var vistaPortada = $('[data-vista="portada"]');
    var vistaIndice = $('[data-vista="indice"]');
    var vistaCanto = $('[data-vista="canto"]');
    var elMomento = $('#cm-momento'), elTitulo = $('#cm-titulo'), elTono = $('#cm-tono');
    var elLetraWrap = $('#cm-letra-wrap'), elContador = $('#cm-contador'), elProgress = $('#cm-progress');
    var elCentro = $('#cm-centro');
    var btnPrev = $('[data-accion="anterior"]'), btnNext = $('[data-accion="siguiente"]');
    var btnIndiceTop = $('.cm-top [data-accion="indice"]');
    var btnPantalla = $('[data-accion="pantalla"]');
    var idx = 0;             // índice del canto actual (0..total-1)
    var vistaActual = 'portada';
    var ultimaVista = 'portada';
    var pilaCanto = 0;

    // Fuente ajustable
    var TAMANOS = [1.02, 1.12, 1.22, 1.34, 1.48, 1.64, 1.82, 2.0];
    var nivelFuente = 2;
    try {
      var guardado = window.localStorage.getItem('cm_visor_fuente');
      if (guardado != null && !isNaN(parseInt(guardado, 10))) nivelFuente = Math.max(0, Math.min(TAMANOS.length - 1, parseInt(guardado, 10)));
    } catch (e) { /* almacenamiento no disponible */ }
    function aplicarFuente() {
      document.documentElement.style.setProperty('--cm-font', TAMANOS[nivelFuente] + 'rem');
      try { window.localStorage.setItem('cm_visor_fuente', String(nivelFuente)); } catch (e) {}
    }
    aplicarFuente();

    function pintarCanto(i) {
      idx = Math.max(0, Math.min(total - 1, i));
      var c = cantos[idx];
      vistaCanto.classList.toggle('cm-slide--omitido', !!c.omitido);
      elMomento.textContent = c.momentoNombre;
      elTitulo.textContent = c.titulo;
      if (c.tono) { elTono.textContent = c.tono; elTono.hidden = false; } else { elTono.hidden = true; }
      elContador.textContent = 'Canto ' + c.n + ' de ' + total;
      elProgress.style.width = (total ? ((idx + 1) / total * 100) : 0) + '%';
      // Letra
      elLetraWrap.innerHTML = '';
      if (c.omitido) {
        var omitido = document.createElement('div');
        omitido.className = 'cm-slide__vacio';
        omitido.innerHTML = icono('doc') + '<strong>Se omite en esta celebración</strong><p>' + escapar(c.nota || 'En esta celebración no se canta este momento del Ordinario.') + '</p>';
        elLetraWrap.appendChild(omitido);
      } else if (c.tieneLetra) {
        var pre = document.createElement('div');
        pre.className = 'cm-slide__letra';
        pre.setAttribute('tabindex', '0');
        pre.setAttribute('role', 'region');
        pre.setAttribute('aria-label', 'Letra de ' + c.titulo);
        pre.textContent = c.letra.replace(/\r\n/g, '\n').trim();
        elLetraWrap.appendChild(pre);
        if (c.nota) {
          var nota = document.createElement('p');
          nota.className = 'cm-slide__nota';
          nota.textContent = c.nota;
          elLetraWrap.appendChild(nota);
        }
      } else {
        var vacio = document.createElement('div');
        vacio.className = 'cm-slide__vacio';
        vacio.innerHTML = icono('doc') + '<strong>Letra no disponible</strong><p>La letra de «' + escapar(c.titulo) + '» todavía no está incorporada a este cancionero. Puedes consultarla en la Biblioteca del portal.</p>';
        elLetraWrap.appendChild(vacio);
      }
      vistaCanto.scrollTop = 0;
      var letraEl = elLetraWrap.querySelector('.cm-slide__letra');
      if (letraEl) letraEl.scrollTop = 0;
    }

    function mostrar(vista) {
      if (vista !== 'indice') ultimaVista = vista;
      vistaActual = vista;
      vistaPortada.hidden = vista !== 'portada';
      vistaIndice.hidden = vista !== 'indice';
      vistaCanto.hidden = vista !== 'canto';
      if (vista === 'portada') {
        vistaPortada.scrollTop = 0;
        btnPrev.disabled = true;
        btnNext.disabled = false;
        btnNext.querySelector('.cm-nav__texto').textContent = total ? 'Índice' : 'Siguiente';
        elCentro.innerHTML = 'Desliza o usa las flechas del teclado';
      } else if (vista === 'indice') {
        vistaIndice.scrollTop = 0;
        btnPrev.disabled = false;
        btnNext.disabled = !total;
        btnNext.querySelector('.cm-nav__texto').textContent = total ? 'Comenzar' : 'Siguiente';
        elCentro.innerHTML = total ? '<strong>' + total + '</strong> ' + (total === 1 ? 'canto' : 'cantos') + ' en la celebración' : 'Sin cantos todavía';
      } else {
        var c = cantos[idx];
        btnPrev.disabled = false;
        btnNext.disabled = false;
        btnNext.querySelector('.cm-nav__texto').textContent = idx >= total - 1 ? 'Índice' : 'Siguiente';
        elCentro.innerHTML = '<strong>' + (idx + 1) + '</strong> / ' + total;
        if (c) pintarCanto(idx);
      }
      btnIndiceTop.setAttribute('aria-pressed', vista === 'indice' ? 'true' : 'false');
      if (btnIndiceTop.querySelector('.cm-tool__etiqueta')) btnIndiceTop.querySelector('.cm-tool__etiqueta').textContent = vista === 'indice' ? 'Volver' : 'Índice';
    }

    function irAIndice() {
      if (vistaActual === 'indice') { mostrar(ultimaVista === 'indice' ? 'portada' : ultimaVista); }
      else { if (vistaActual === 'canto') pilaCanto = idx; mostrar('indice'); }
    }
    function siguiente() {
      if (vistaActual === 'portada') { mostrar(total ? 'indice' : 'indice'); }
      else if (vistaActual === 'indice') { if (total) mostrar('canto'); }
      else if (idx < total - 1) { pintarCanto(idx + 1); mostrar('canto'); }
      else { mostrar('indice'); }
    }
    function anterior() {
      if (vistaActual === 'portada') return;
      if (vistaActual === 'indice') { mostrar('portada'); return; }
      if (idx > 0) { pintarCanto(idx - 1); mostrar('canto'); }
      else { mostrar('indice'); }
    }

    // Delegación de clics
    app.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-accion], [data-ir]');
      if (!b || !app.contains(b)) return;
      var accion = b.getAttribute('data-accion');
      if (accion === 'comenzar') { if (total) { pintarCanto(0); mostrar('canto'); } else mostrar('indice'); }
      else if (accion === 'indice') irAIndice();
      else if (accion === 'anterior') anterior();
      else if (accion === 'siguiente') siguiente();
      else if (accion === 'mas') { nivelFuente = Math.min(TAMANOS.length - 1, nivelFuente + 1); aplicarFuente(); }
      else if (accion === 'menos') { nivelFuente = Math.max(0, nivelFuente - 1); aplicarFuente(); }
      else if (accion === 'descargar') descargarHTMLActual();
      else if (accion === 'pantalla') alternarPantalla();
      else if (b.hasAttribute('data-ir')) { var n = parseInt(b.getAttribute('data-ir'), 10); if (!isNaN(n) && cantos[n]) { pintarCanto(n); mostrar('canto'); } }
    });

    // Pantalla completa
    function obtenerElPantalla() {
      return document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement || null;
    }
    function pedirPantalla(el) {
      var fn = el.requestFullscreen || el.webkitRequestFullscreen || el.mozRequestFullScreen || el.msRequestFullscreen;
      return fn ? fn.call(el) : null;
    }
    function salirPantalla() {
      var fn = document.exitFullscreen || document.webkitExitFullscreen || document.mozCancelFullScreen || document.msExitFullscreen;
      return fn ? fn.call(document) : null;
    }
    function soportaPantalla() {
      var el = document.documentElement;
      return !!(el.requestFullscreen || el.webkitRequestFullscreen || el.mozRequestFullScreen || el.msRequestFullscreen);
    }
    function alternarPantalla() {
      if (!soportaPantalla()) { window.CM && window.CM.toast && window.CM.toast('Este navegador no permite pantalla completa.', 'info'); return; }
      try {
        if (obtenerElPantalla()) {
          var s = salirPantalla();
          if (s && typeof s.catch === 'function') s.catch(function () {});
        } else {
          var r = pedirPantalla(document.documentElement);
          if (r && typeof r.catch === 'function') r.catch(function () {});
        }
      } catch (e) { /* bloqueado por el navegador */ }
    }
    function actualizarPantalla() {
      var activa = !!obtenerElPantalla();
      btnPantalla.setAttribute('aria-pressed', activa ? 'true' : 'false');
      btnPantalla.setAttribute('aria-label', activa ? 'Salir de pantalla completa' : 'Pantalla completa');
      btnPantalla.innerHTML = (activa ? icono('salir') : icono('pantalla')) + '<span class="cm-tool__etiqueta">' + (activa ? 'Salir' : 'Pantalla completa') + '</span>';
    }
    if (!soportaPantalla()) { btnPantalla.hidden = true; }
    else {
      document.addEventListener('fullscreenchange', actualizarPantalla);
      document.addEventListener('webkitfullscreenchange', actualizarPantalla);
      document.addEventListener('mozfullscreenchange', actualizarPantalla);
    }

    // Teclado
    document.addEventListener('keydown', function (ev) {
      if (ev.defaultPrevented || ev.altKey || ev.ctrlKey || ev.metaKey) return;
      var t = ev.target;
      var enControl = t && t.closest && t.closest('button, a, input, select, textarea');
      var k = ev.key;
      if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !enControl)) { ev.preventDefault(); siguiente(); }
      else if (k === 'ArrowLeft' || k === 'PageUp') { ev.preventDefault(); anterior(); }
      else if (k === 'Home') { ev.preventDefault(); mostrar('portada'); }
      else if (k === 'End') { ev.preventDefault(); if (total) { pintarCanto(total - 1); mostrar('canto'); } }
      else if (k === 'i' || k === 'I') { ev.preventDefault(); irAIndice(); }
      else if (k === '+' || k === '=') { nivelFuente = Math.min(TAMANOS.length - 1, nivelFuente + 1); aplicarFuente(); }
      else if (k === '-' || k === '_') { nivelFuente = Math.max(0, nivelFuente - 1); aplicarFuente(); }
      else if (k === 'f' || k === 'F') { ev.preventDefault(); alternarPantalla(); }
    });

    // Gesto táctil
    var x0 = null, y0 = null, t0 = 0;
    var escenario = $('#cm-stage');
    escenario.addEventListener('touchstart', function (ev) {
      if (ev.touches.length !== 1) { x0 = null; return; }
      x0 = ev.touches[0].clientX; y0 = ev.touches[0].clientY; t0 = Date.now();
    }, { passive: true });
    escenario.addEventListener('touchend', function (ev) {
      if (x0 == null || !ev.changedTouches || !ev.changedTouches.length) return;
      var dx = ev.changedTouches[0].clientX - x0, dy = ev.changedTouches[0].clientY - y0, dt = Date.now() - t0;
      x0 = null;
      if (dt > 700) return;
      if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        if (dx < 0) siguiente(); else anterior();
      }
    }, { passive: true });

    mostrar('portada');
  }

  /* -----------------------------------------------------------------------
     Montar el visor directamente en el documento actual (sin document.write)
     ----------------------------------------------------------------------- */
  function montar(esquema, catalogo) {
    if (typeof document === 'undefined') return;
    _origenMontado = { esquema: esquema, catalogo: catalogo };
    var datos = prepararDatos(esquema, catalogo);
    window.CM_CANCIONERO = datos;
    document.title = datos.titulo + ' · Cancionero | Coro Magníficat';
    var links = document.querySelectorAll('link[rel="stylesheet"]');
    for (var i = 0; i < links.length; i++) links[i].disabled = true;
    var estilosPrevios = document.querySelectorAll('head style');
    for (var j = 0; j < estilosPrevios.length; j++) estilosPrevios[j].remove();
    var css = (typeof window !== 'undefined' && window.CM_PLANTILLA_CSS) || '';
    if (css) {
      var style = document.createElement('style');
      style.textContent = css;
      document.head.appendChild(style);
    }
    document.body.className = 'cm-visor';
    document.body.setAttribute('data-color', datos.color || 'blanco');
    document.body.innerHTML = '<div id="cm-app" class="cm-app"></div>';
    iniciarVisor();
  }

  /* -----------------------------------------------------------------------
     Registro público
     ----------------------------------------------------------------------- */
  if (typeof window !== 'undefined') {
    window.CMPlantilla = window.CMPlantilla || {};
    window.CMPlantilla.prepararDatos = prepararDatos;
    window.CMPlantilla.construir = construir;
    window.CMPlantilla.montar = montar;
    window.CMPlantilla.version = '1.0';
    if (window.CM_CANCIONERO && typeof document !== 'undefined') {
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciarVisor);
      else iniciarVisor();
    }
  }
})();
