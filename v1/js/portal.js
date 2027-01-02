/* ==========================================================================
   Portal del Coro Magníficat · utilidades comunes
   - Sin dependencias externas. Funciona con file:// y sin conexión.
   - Expone el espacio de nombres window.CM.
   ========================================================================== */
(function () {
  'use strict';

  var CATALOGO_BASE = Array.isArray(window.CM_CATALOGO) ? window.CM_CATALOGO : [];
  var ESQUEMAS_BASE = Array.isArray(window.CM_ESQUEMAS) ? window.CM_ESQUEMAS : [];
  var MOMENTOS = Array.isArray(window.CM_MOMENTOS) && window.CM_MOMENTOS.length ? window.CM_MOMENTOS : [
    { id: 'entrada', nombre: 'Canto de entrada', corto: 'Entrada', multiple: true },
    { id: 'penitencial', nombre: 'Acto penitencial', corto: 'Penitencial' },
    { id: 'gloria', nombre: 'Himno de Gloria', corto: 'Gloria', omitibleCuaresma: true },
    { id: 'aclamacion', nombre: 'Aclamación antes del Evangelio', corto: 'Aclamación', multiple: true, avisoCuaresma: true },
    { id: 'ofertorio', nombre: 'Presentación de los dones', corto: 'Ofertorio', multiple: true },
    { id: 'santo', nombre: 'Santo (Sanctus)', corto: 'Santo' },
    { id: 'padre_nuestro', nombre: 'Padre Nuestro', corto: 'Padre Nuestro' },
    { id: 'paz', nombre: 'Rito de la paz', corto: 'Paz' },
    { id: 'cordero', nombre: 'Cordero de Dios (Agnus Dei)', corto: 'Cordero' },
    { id: 'comunion', nombre: 'Canto de comunión', corto: 'Comunión', multiple: true },
    { id: 'salida', nombre: 'Rito de conclusión', corto: 'Salida' },
    { id: 'especial', nombre: 'Otros cantos', corto: 'Otros', multiple: true }
  ];

  var COLORES = {
    blanco: { nombre: 'Blanco', hex: '#a07f2c', descripcion: 'Fiestas y solemnidades, Navidad y Pascua. En el portal se representa con oro sobre marfil.' },
    morado: { nombre: 'Morado', hex: '#5b3a8c', descripcion: 'Adviento, Cuaresma y Misa por los fieles difuntos.' },
    verde: { nombre: 'Verde', hex: '#2f6b4f', descripcion: 'Tiempo Ordinario.' },
    rojo: { nombre: 'Rojo', hex: '#9b2c2c', descripcion: 'Domingo de Ramos, Viernes Santo, Pentecostés y fiestas de mártires.' },
    rosa: { nombre: 'Rosa', hex: '#b0547c', descripcion: 'Domingo Gaudete (III de Adviento) y Laetare (IV de Cuaresma), según las normas locales.' }
  };

  var TONOS = ['', 'Do', 'Do#', 'Re', 'Mib', 'Mi', 'Fa', 'Fa#', 'Sol', 'Sol#', 'Lab', 'La', 'Sib', 'Si',
    'Do-', 'Do#-', 'Re-', 'Mib-', 'Mi-', 'Fa-', 'Fa#-', 'Sol-', 'Sol#-', 'Lab-', 'La-', 'Sib-', 'Si-'];

  var LS = {
    esquemas: 'cm_esquemas_v1',
    cantos: 'cm_cantos_v1',
    borrador: 'cm_borrador_v1',
    avisos: 'cm_avisos_v1'
  };

  var DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  var DIAS_CORTOS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  var MESES_CORTOS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

  /* -----------------------------------------------------------------------
     Iconos SVG inline (trazo, sin emojis)
     ----------------------------------------------------------------------- */
  var ICONOS = {
    libro: '<path d="M2 4.5h6a4 4 0 0 1 4 4V21a3 3 0 0 0-3-3H2Z"/><path d="M22 4.5h-6a4 4 0 0 0-4 4V21a3 3 0 0 1 3-3h7Z"/>',
    calendario: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    pluma: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    descargar: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 19h16"/>',
    subir: '<path d="M12 21V9"/><path d="m7 14 5-5 5 5"/><path d="M4 5h16"/>',
    buscar: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    equis: '<path d="M6 6l12 12M18 6 6 18"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    flecha_derecha: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    flecha_izquierda: '<path d="M19 12H5"/><path d="m11 18-6-6 6-6"/>',
    chevron_derecha: '<path d="m9 5 7 7-7 7"/>',
    chevron_izquierda: '<path d="m15 5-7 7 7 7"/>',
    imprimir: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>',
    copiar: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    mas: '<path d="M12 5v14M5 12h14"/>',
    basura: '<path d="M4 7h16"/><path d="M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13"/><path d="M9 7V4h6v3"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><path d="M12 7.5h.01"/>',
    alerta: '<path d="M12 3 2.5 20h19Z"/><path d="M12 10v4.5"/><path d="M12 17.5h.01"/>',
    musica: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    lista: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
    cruz: '<path d="M12 3v18M7 8h10"/>',
    reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    lugar: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
    documento: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6"/><path d="M8 13h8M8 17h6"/>',
    guardar: '<path d="M5 3h11l3 3v15H5Z"/><path d="M8 3v6h8V3"/><path d="M8 21v-8h8v8"/>',
    ojo: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    capas: '<path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 16 9 5 9-5"/>',
    usuario: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    refrescar: '<path d="M20 11a8 8 0 0 0-14.9-3"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.9 3"/><path d="M20 20v-4h-4"/>',
    campana: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z"/><path d="M10 21h4"/>',
    archivo: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9"/><path d="M10 13h4"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    enlace: '<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>'
  };

  function icono(nombre, clase) {
    var p = ICONOS[nombre] || ICONOS.info;
    return '<svg class="icon' + (clase ? ' ' + clase : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  }

  /* -----------------------------------------------------------------------
     Utilidades de texto y HTML
     ----------------------------------------------------------------------- */
  function esc(valor) {
    return String(valor == null ? '' : valor)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function normalizarTexto(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }

  function plural(n, singular, plural_) {
    return n + ' ' + (n === 1 ? singular : (plural_ || singular + 's'));
  }

  /* -----------------------------------------------------------------------
     Fechas
     ----------------------------------------------------------------------- */
  function parseISO(iso) {
    var p = String(iso || '').split('-').map(Number);
    return new Date(p[0] || 1970, (p[1] || 1) - 1, p[2] || 1);
  }
  function aISO(d) {
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var dd = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + dd;
  }
  function sumarDias(d, n) { var r = new Date(d.getTime()); r.setDate(r.getDate() + n); return r; }
  function compararFecha(a, b) { return a.getTime() - b.getTime(); }
  function hoyISO() { return aISO(new Date()); }

  function fechaLarga(iso) {
    var d = parseISO(iso);
    return DIAS[d.getDay()] + ', ' + d.getDate() + ' de ' + MESES[d.getMonth()] + ' de ' + d.getFullYear();
  }
  function fechaLargaSinDia(iso) {
    var d = parseISO(iso);
    return d.getDate() + ' de ' + MESES[d.getMonth()] + ' de ' + d.getFullYear();
  }
  function fechaCorta(iso) {
    var d = parseISO(iso);
    return d.getDate() + ' ' + MESES_CORTOS[d.getMonth()] + ' ' + d.getFullYear();
  }
  function diaSemana(iso) { return DIAS[parseISO(iso).getDay()]; }
  function diaSemanaCorto(iso) { return DIAS_CORTOS[parseISO(iso).getDay()]; }
  function diaNumero(iso) { return String(parseISO(iso).getDate()).padStart(2, '0'); }
  function mesAnio(iso) { var d = parseISO(iso); return MESES[d.getMonth()] + ' ' + d.getFullYear(); }

  function proximoDomingo(desdeISO) {
    var d = desdeISO ? parseISO(desdeISO) : new Date();
    var delta = (7 - d.getDay()) % 7;
    return aISO(sumarDias(d, delta));
  }

  function hora12(hora) {
    if (!hora) return 'Hora por confirmar';
    var p = String(hora).split(':');
    var h = parseInt(p[0], 10), m = p[1] || '00';
    if (isNaN(h)) return hora;
    var suf = h >= 12 ? 'p.m.' : 'a.m.';
    var h12 = h % 12; if (h12 === 0) h12 = 12;
    return h12 + ':' + String(m).padStart(2, '0') + ' ' + suf;
  }

  /* -----------------------------------------------------------------------
     Cálculo del tiempo litúrgico (aproximación fiel al calendario romano)
     ----------------------------------------------------------------------- */
  function pascua(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4,
      f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30,
      i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
      mes = Math.floor((h + l - 7 * m + 114) / 31), dia = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(y, mes - 1, dia);
  }
  function domingoEnOdespues(anio, mes, dia) {
    var d = new Date(anio, mes - 1, dia);
    while (d.getDay() !== 0) d = sumarDias(d, 1);
    return d;
  }
  function inicioAdviento(anio) { return domingoEnOdespues(anio, 11, 27); }
  function bautismoDelSenor(anio) { return sumarDias(domingoEnOdespues(anio, 1, 2), 7); }

  function tiempoLiturgico(iso) {
    var d = parseISO(iso);
    var y = d.getFullYear(), mes = d.getMonth() + 1, dia = d.getDate();
    var res = { id: 'ordinario', nombre: 'Tiempo Ordinario', tiempo: 'Tiempo Ordinario', color: 'verde', cuaresma: false, adviento: false, pascua: false, celebracion: '' };

    // Solemnidades y celebraciones que cambian el color dentro del tiempo
    if (mes === 11 && dia === 8) { res.celebracion = 'Inmaculada Concepción'; res.color = 'blanco'; }
    if (mes === 11 && dia === 12) { res.celebracion = 'Nuestra Señora de Guadalupe'; res.color = 'blanco'; }
    if (mes === 11 && dia === 25) { res.celebracion = 'Navidad del Señor'; }

    // Adviento
    var adv = inicioAdviento(y);
    if (compararFecha(d, adv) >= 0 && mes === 11 && dia <= 24) {
      res.id = 'adviento'; res.nombre = 'Adviento'; res.tiempo = 'Adviento'; res.color = res.color === 'blanco' ? 'blanco' : 'morado'; res.adviento = true;
      if (mes === 11 && dia === 12) res.nombre = 'Adviento — Nuestra Señora de Guadalupe';
      else if (res.celebracion) res.nombre = 'Adviento — ' + res.celebracion;
      return res;
    }
    // Navidad (25 de diciembre hasta el Bautismo del Señor)
    var enNavidad = (mes === 12 && dia >= 25) || (mes === 1 && compararFecha(d, bautismoDelSenor(y)) <= 0);
    if (enNavidad) {
      res.id = 'navidad'; res.nombre = 'Navidad'; res.tiempo = 'Navidad'; res.color = 'blanco';
      if (mes === 1 && dia === 1) { res.celebracion = 'Santa María, Madre de Dios'; res.nombre = 'Navidad — Santa María, Madre de Dios'; }
      return res;
    }

    var e = pascua(y);
    var ceniza = sumarDias(e, -46), ramos = sumarDias(e, -7), juevesSanto = sumarDias(e, -3), viernesSanto = sumarDias(e, -2), sabadoSanto = sumarDias(e, -1), pentecostes = sumarDias(e, 49);

    if (compararFecha(d, ceniza) >= 0 && compararFecha(d, sabadoSanto) <= 0) {
      res.id = 'cuaresma'; res.tiempo = 'Cuaresma'; res.color = 'morado'; res.cuaresma = true;
      if (compararFecha(d, viernesSanto) === 0) { res.nombre = 'Triduo Pascual — Viernes Santo'; res.color = 'rojo'; }
      else if (compararFecha(d, juevesSanto) >= 0) { res.nombre = 'Triduo Pascual'; res.color = 'blanco'; }
      else if (compararFecha(d, ramos) === 0) { res.nombre = 'Domingo de Ramos'; res.color = 'rojo'; }
      else if (compararFecha(d, ceniza) === 0) { res.nombre = 'Miércoles de Ceniza'; }
      else { res.nombre = 'Cuaresma'; }
      return res;
    }
    if (compararFecha(d, e) >= 0 && compararFecha(d, pentecostes) <= 0) {
      res.id = 'pascua'; res.tiempo = 'Pascua'; res.pascua = true; res.color = 'blanco';
      if (compararFecha(d, pentecostes) === 0) { res.nombre = 'Pascua — Pentecostés'; res.color = 'rojo'; }
      else if (compararFecha(d, e) === 0) res.nombre = 'Pascua — Domingo de Resurrección';
      else res.nombre = 'Pascua';
      return res;
    }
    if (mes === 10 && dia === 1) { res.celebracion = 'Solemnidad de Todos los Santos'; res.color = 'blanco'; res.nombre = 'Tiempo Ordinario — Todos los Santos'; }
    if (mes === 10 && dia === 2) { res.celebracion = 'Conmemoración de los fieles difuntos'; res.color = 'morado'; res.nombre = 'Tiempo Ordinario — Fieles Difuntos'; }
    return res;
  }

  function colorInfo(color) {
    var k = normalizarTexto(color || '').trim();
    if (COLORES[k]) return Object.assign({ id: k }, COLORES[k]);
    return Object.assign({ id: 'blanco' }, COLORES.blanco);
  }

  function esCuaresma(esquema) {
    if (!esquema) return false;
    if (/cuaresma/i.test(esquema.tiempo || '')) return true;
    return esquema.fecha ? tiempoLiturgico(esquema.fecha).cuaresma : false;
  }

  /* -----------------------------------------------------------------------
     Almacenamiento local
     ----------------------------------------------------------------------- */
  function leerLS(clave, porDefecto) {
    try {
      var bruto = window.localStorage.getItem(clave);
      if (!bruto) return porDefecto;
      var v = JSON.parse(bruto);
      return v == null ? porDefecto : v;
    } catch (e) { return porDefecto; }
  }
  function escribirLS(clave, valor) {
    try { window.localStorage.setItem(clave, JSON.stringify(valor)); return true; }
    catch (e) { return false; }
  }
  function storageDisponible() {
    try { var k = '__cm_test__'; window.localStorage.setItem(k, '1'); window.localStorage.removeItem(k); return true; }
    catch (e) { return false; }
  }

  function esquemasLocales() {
    var lista = leerLS(LS.esquemas, []);
    return Array.isArray(lista) ? lista : [];
  }
  function guardarEsquemaLocal(esquema) {
    var lista = esquemasLocales();
    var copia = clonar(esquema);
    copia.fechaActualizacion = new Date().toISOString();
    var i = lista.findIndex(function (e) { return e.id === copia.id; });
    if (i >= 0) lista[i] = copia; else lista.push(copia);
    var ok = escribirLS(LS.esquemas, lista);
    if (!ok) toast('No se pudo guardar en este navegador. Descarga el JSON para conservar tu esquema.', 'error');
    return ok;
  }
  function eliminarEsquemaLocal(id) {
    var lista = esquemasLocales().filter(function (e) { return e.id !== id; });
    escribirLS(LS.esquemas, lista);
  }
  function cantosPropios() {
    var lista = leerLS(LS.cantos, []);
    return Array.isArray(lista) ? lista : [];
  }
  function guardarCantoPropio(canto) {
    var lista = cantosPropios();
    var copia = clonar(canto);
    if (!copia.id) copia.id = 'propio-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    var i = lista.findIndex(function (c) { return c.id === copia.id; });
    if (i >= 0) lista[i] = copia; else lista.push(copia);
    escribirLS(LS.cantos, lista);
    return copia;
  }
  function eliminarCantoPropio(id) {
    escribirLS(LS.cantos, cantosPropios().filter(function (c) { return c.id !== id; }));
  }

  var _cacheCatalogo = null;
  function catalogoTodos() {
    if (_cacheCatalogo) return _cacheCatalogo;
    var propios = cantosPropios().map(function (c) {
      return {
        id: c.id, titulo: c.titulo, seccion: c.seccion || 'Propios',
        momentos: Array.isArray(c.momentos) ? c.momentos : [], tono: c.tono || '',
        letra: c.letra || '', fuentes: ['Canto propio'], autor: c.autor || '', tema: c.tema || '', propio: true
      };
    });
    _cacheCatalogo = CATALOGO_BASE.concat(propios);
    return _cacheCatalogo;
  }
  function invalidarCatalogo() { _cacheCatalogo = null; }

  function cantoPorId(id, catalogo) {
    if (!id) return null;
    var cat = catalogo || catalogoTodos();
    for (var i = 0; i < cat.length; i++) if (cat[i].id === id) return cat[i];
    return null;
  }

  function resolverCanto(item, catalogo) {
    var c = cantoPorId(item && item.cantoId, catalogo);
    if (item && item.omitido) {
      return { cantoId: null, titulo: item.titulo || 'Se omite', tono: '', letra: '', omitido: true, nota: item.nota || '' };
    }
    return {
      cantoId: (c && c.id) || (item && item.cantoId) || null,
      titulo: (c && c.titulo) || (item && item.titulo) || 'Canto sin título',
      tono: (item && item.tono) || (c && c.tono) || '',
      letra: (c && c.letra) || (item && item.letra) || '',
      omitido: false,
      nota: (item && item.nota) || ''
    };
  }

  function esquemasTodos() {
    var locales = esquemasLocales();
    var idsLocales = {};
    locales.forEach(function (l) { idsLocales[l.id] = true; });
    var base = ESQUEMAS_BASE.filter(function (e) { return !idsLocales[e.id]; }).map(function (e) {
      return Object.assign({}, e, { esLocal: false });
    });
    var propios = locales.map(function (e) { return Object.assign({}, e, { esLocal: true }); });
    return base.concat(propios).sort(function (a, b) {
      if (a.fecha === b.fecha) return String(b.id).localeCompare(String(a.id));
      return String(b.fecha).localeCompare(String(a.fecha));
    });
  }

  function esquemaPorId(id) {
    if (!id) return null;
    var todos = esquemasTodos();
    for (var i = 0; i < todos.length; i++) if (todos[i].id === id) return todos[i];
    // compatibilidad: permitir buscar por slug o por id sin sufijo de fecha
    for (var j = 0; j < todos.length; j++) if (todos[j].slug === id || todos[j].id.indexOf(id) === 0) return todos[j];
    return null;
  }

  function parseHoraMinutos(hora) {
    if (!hora) return 23 * 60 + 59; // Sin hora definida: se mantiene visible todo el día
    var s = normalizarTexto(String(hora)).replace(/\./g, '').trim();
    var m = s.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/);
    if (!m) return 23 * 60 + 59;
    var h = parseInt(m[1], 10);
    var min = parseInt(m[2] || '0', 10);
    var suf = m[3] || '';
    if (suf === 'pm' && h < 12) h += 12;
    if (suf === 'am' && h === 12) h = 0;
    return h * 60 + min;
  }
  
  function proximaMisa() {
    var ahora = new Date();
    var hoy = aISO(ahora);
    var minAhora = ahora.getHours() * 60 + ahora.getMinutes();
    var todos = esquemasTodos();
    
    var futuros = todos.filter(function (e) {
      if (e.fecha > hoy) return true;
      if (e.fecha === hoy) return parseHoraMinutos(e.hora) >= minAhora;
      return false;
    }).sort(function (a, b) {
      if (a.fecha === b.fecha) return parseHoraMinutos(a.hora) - parseHoraMinutos(b.hora);
      return String(a.fecha).localeCompare(String(b.fecha));
    });
    
    var publicado = futuros.filter(function (e) { return e.estado === 'publicado'; })[0];
    if (publicado) return { esquema: publicado, esSugerencia: false };
    if (futuros.length) return { esquema: futuros[0], esSugerencia: true };
    var pasados = todos.slice().sort(function (a, b) {
      if (a.fecha === b.fecha) return parseHoraMinutos(b.hora) - parseHoraMinutos(a.hora);
      return String(b.fecha).localeCompare(String(a.fecha));
    });
    if (pasados.length) return { esquema: pasados[0], esSugerencia: false, pasada: true };
    return null;
  }

  function contarCantos(esquema) {
    var n = 0;
    if (!esquema || !esquema.momentos) return 0;
    ordenMomentos(esquema).forEach(function (m) {
      (esquema.momentos[m] || []).forEach(function (it) { if (!it.omitido) n++; });
    });
    return n;
  }

  function momentosDe(esquema) {
    var presentes = {};
    Object.keys((esquema && esquema.momentos) || {}).forEach(function (k) {
      if ((esquema.momentos[k] || []).length) presentes[k] = true;
    });
    return presentes;
  }

  // orden canónico de momentos; incluye los presentes aunque no estén en la lista base
  function ordenMomentos(esquema) {
    var ids = MOMENTOS.map(function (m) { return m.id; });
    Object.keys((esquema && esquema.momentos) || {}).forEach(function (k) {
      if (ids.indexOf(k) < 0 && esquema.momentos[k] && esquema.momentos[k].length) ids.push(k);
    });
    return ids;
  }

  function momentoInfo(id) {
    for (var i = 0; i < MOMENTOS.length; i++) if (MOMENTOS[i].id === id) return MOMENTOS[i];
    return { id: id, nombre: id, corto: id };
  }

  function clonar(obj) { return JSON.parse(JSON.stringify(obj)); }

  function nuevoEsquema(fecha) {
    var f = fecha || proximoDomingo();
    var t = tiempoLiturgico(f);
    return {
      id: '', titulo: 'Misa dominical', tipo: 'Misa dominical', fecha: f, hora: '9:00 a.m.',
      lugar: 'Parroquia Nuestra Señora de Guadalupe, Campo Claro', tiempo: t.tiempo, color: t.color,
      estado: 'borrador', notas: '', momentos: {}, origen: 'local'
    };
  }

  function slugify(s) {
    return normalizarTexto(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48) || 'esquema';
  }

  /* -----------------------------------------------------------------------
     Búsqueda y filtros del cancionero
     ----------------------------------------------------------------------- */
  var _indice = null;
  function indiceCatalogo(catalogo) {
    var cat = catalogo || catalogoTodos();
    if (_indice && _indice.cat === cat) return _indice.items;
    _indice = {
      cat: cat,
      items: cat.map(function (c) {
        return { canto: c, texto: normalizarTexto(c.titulo + ' ' + (c.autor || '') + ' ' + (c.tema || '') + ' ' + (c.seccion || '')) };
      })
    };
    return _indice.items;
  }

  function buscarCantos(q, filtros) {
    filtros = filtros || {};
    var consulta = normalizarTexto(q || '').trim();
    var palabras = consulta ? consulta.split(/\s+/) : [];
    var items = indiceCatalogo();
    return items.filter(function (it) {
      var c = it.canto;
      if (filtros.momento && filtros.momento !== 'todos') {
        var moms = c.momentos || [];
        if (moms.indexOf(filtros.momento) < 0) return false;
      }
      if (filtros.seccion && filtros.seccion !== 'todas') {
        if ((c.seccion || '') !== filtros.seccion) return false;
      }
      if (filtros.propios && !c.propio) return false;
      if (filtros.conLetra === true && !c.letra) return false;
      if (filtros.ids && filtros.ids.length) {
        if (filtros.ids.indexOf(c.id) < 0) return false;
      }
      for (var i = 0; i < palabras.length; i++) {
        if (it.texto.indexOf(palabras[i]) < 0) return false;
      }
      return true;
    }).map(function (it) { return it.canto; });
  }

  function seccionesCatalogo() {
    var set = {};
    catalogoTodos().forEach(function (c) { if (c.seccion) set[c.seccion] = (set[c.seccion] || 0) + 1; });
    return Object.keys(set).sort().map(function (k) { return { nombre: k, total: set[k] }; });
  }

  /* -----------------------------------------------------------------------
     Avisos litúrgicos (Cuaresma)
     ----------------------------------------------------------------------- */
  function avisosEsquema(esquema) {
    var avisos = [];
    if (!esquema) return avisos;
    var cuaresma = esCuaresma(esquema);
    if (cuaresma) {
      avisos.push({ tipo: 'info', texto: 'Estamos en Cuaresma: la Iglesia omite el Himno de Gloria y no se canta «Aleluya». La aclamación antes del Evangelio se hace sin «Aleluya».' });
      var gloria = (esquema.momentos && esquema.momentos.gloria) || [];
      var gloriaCantado = gloria.some(function (it) { return !it.omitido && it.cantoId; });
      if (gloriaCantado) {
        avisos.push({ tipo: 'warn', texto: 'El esquema tiene un Gloria cantado en Cuaresma. Cámbialo por «Se omite» o elige una celebración propia del tiempo.' });
      }
      var acl = (esquema.momentos && esquema.momentos.aclamacion) || [];
      acl.forEach(function (it) {
        if (it.omitido) return;
        var titulo = normalizarTexto(it.titulo || '');
        var c = cantoPorId(it.cantoId);
        if (c) titulo += ' ' + normalizarTexto(c.titulo);
        if (titulo.indexOf('aleluya') >= 0 || titulo.indexOf('alelu') >= 0) {
          avisos.push({ tipo: 'warn', texto: '«' + (it.titulo || 'Aleluya') + '» contiene Aleluya y no debe cantarse en Cuaresma. Elige una aclamación sin «Aleluya».' });
        }
      });
    }
    if (esquema.fecha) {
      var t = tiempoLiturgico(esquema.fecha);
      if (t.id === 'adviento' && !esquema.tiempo) {
        avisos.push({ tipo: 'info', texto: 'La fecha cae en Adviento. Puedes indicar el tiempo litúrgico correspondiente en el paso 1.' });
      }
    }
    return avisos;
  }

  /* -----------------------------------------------------------------------
     Descargas, impresión, portapapeles
     ----------------------------------------------------------------------- */
  function descargarArchivo(nombre, contenido, tipoMime) {
    var blob = new Blob([contenido], { type: tipoMime || 'application/octet-stream' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = nombre; a.style.display = 'none';
    document.body.appendChild(a); a.click();
    setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 800);
  }

  function descargarJSON(esquema) {
    descargarArchivo('esquema-' + (esquema.slug || esquema.id || slugify(esquema.titulo)) + '.json', JSON.stringify(esquema, null, 2), 'application/json');
  }

  function nombreArchivoCancionero(esquema) {
    var base = esquema.fecha ? esquema.fecha + '-' + slugify(esquema.titulo) : slugify(esquema.titulo || 'cancionero');
    return 'cancionero-' + base + '.html';
  }

  function construirCancioneroHTML(esquema) {
    if (!window.CMPlantilla || typeof window.CMPlantilla.construir !== 'function') {
      throw new Error('La plantilla del cancionero no está disponible.');
    }
    return window.CMPlantilla.construir(esquema, catalogoTodos());
  }

  function descargarCancionero(esquema) {
    var html = construirCancioneroHTML(esquema);
    descargarArchivo(nombreArchivoCancionero(esquema), html, 'text/html;charset=utf-8');
    return html;
  }

  function copiarTexto(texto) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(texto).then(function () { return true; }).catch(function () { return copiarFallback(texto); });
    }
    return Promise.resolve(copiarFallback(texto));
  }
  function copiarFallback(texto) {
    try {
      var ta = document.createElement('textarea'); ta.value = texto; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px'; document.body.appendChild(ta); ta.select();
      var ok = document.execCommand('copy'); document.body.removeChild(ta); return ok;
    } catch (e) { return false; }
  }

  /* -----------------------------------------------------------------------
     Avisos flotantes
     ----------------------------------------------------------------------- */
  function toast(mensaje, tipo) {
    var stack = document.querySelector('.toast-stack');
    if (!stack) {
      stack = document.createElement('div'); stack.className = 'toast-stack'; stack.setAttribute('aria-live', 'polite');
      document.body.appendChild(stack);
    }
    var el = document.createElement('div');
    el.className = 'toast' + (tipo === 'error' ? ' toast--error' : tipo === 'ok' ? ' toast--ok' : '');
    el.setAttribute('role', 'status');
    el.innerHTML = icono(tipo === 'error' || tipo === 'warn' ? 'alerta' : 'check') + '<span>' + esc(mensaje) + '</span>';
    stack.appendChild(el);
    setTimeout(function () { el.style.opacity = '0'; el.style.transition = 'opacity .3s'; setTimeout(function () { el.remove(); }, 320); }, 4200);
  }

  /* -----------------------------------------------------------------------
     Cabecera, navegación y pie comunes
     ----------------------------------------------------------------------- */
  var MARCA_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.1c1.5 2 2.5 3.6 2.5 5.1a2.5 2.5 0 0 1-5 0c0-1.5 1-3.1 2.5-5.1Z" fill="currentColor" stroke="none"/><path d="M4.8 13.2c2.4-.8 4.7-.6 7.2.8 2.5-1.4 4.8-1.6 7.2-.8v5.3c-2.4-.8-4.7-.6-7.2.8-2.5-1.4-4.8-1.6-7.2-.8v-5.3Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';

  var NAV = [
    { id: 'inicio', href: 'index.html', texto: 'Inicio' },
    { id: 'cancioneros', href: 'cancioneros.html', texto: 'Cancioneros' },
    { id: 'biblioteca', href: 'biblioteca.html', texto: 'Biblioteca' },
    { id: 'guia', href: 'guia.html', texto: 'Guía' },
    { id: 'editor', href: 'editor.html', texto: 'Crear esquema', cta: true }
  ];

  function montarPagina(activo) {
    var skip = document.querySelector('.skip-link');
    if (!skip) {
      skip = document.createElement('a'); skip.className = 'skip-link'; skip.href = '#contenido'; skip.textContent = 'Saltar al contenido';
      document.body.insertBefore(skip, document.body.firstChild);
    }
    var nav = NAV.map(function (n) {
      return '<a href="' + n.href + '"' + (n.id === activo ? ' aria-current="page"' : '') + (n.cta ? ' class="mainnav__cta"' : '') + '>' + esc(n.texto) + '</a>';
    }).join('');
    var header = document.createElement('header');
    header.className = 'topbar';
    header.innerHTML =
      '<div class="container topbar-inner">' +
        '<a class="brand" href="index.html" aria-label="Coro Magníficat, ir al inicio">' +
          '<span class="brand-mark" aria-hidden="true">' + MARCA_SVG + '</span>' +
          '<span class="brand-name"><strong>Coro Magníficat</strong><small>Ministerio de música · Campo Claro</small></span>' +
        '</a>' +
        '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-principal">' + icono('menu') + '<span>Menú</span></button>' +
        '<nav class="mainnav" id="nav-principal" aria-label="Navegación principal">' + nav + '</nav>' +
      '</div>';
    document.body.insertBefore(header, document.body.firstChild.nextSibling);

    var footer = document.createElement('footer');
    footer.className = 'footer';
    footer.innerHTML =
      '<div class="container footer-grid">' +
        '<div>' +
          '<h4>Coro Magníficat</h4>' +
          '<p>Ministerio de música de la Parroquia Nuestra Señora de Guadalupe, Campo Claro, Arquidiócesis de Mérida. Cantamos para servir a la liturgia y acompañar la oración de la comunidad.</p>' +
        '</div>' +
        '<div>' +
          '<h4>Portal</h4>' +
          '<ul>' +
            '<li><a href="index.html">Inicio</a></li>' +
            '<li><a href="cancioneros.html">Cancioneros</a></li>' +
            '<li><a href="biblioteca.html">Biblioteca de cantos</a></li>' +
            '<li><a href="editor.html">Crear un esquema</a></li>' +
            '<li><a href="guia.html">Guía de uso y normas</a></li>' +
          '</ul>' +
        '</div>' +
        '<div>' +
          '<h4>Recursos</h4>' +
          '<ul>' +
            '<li><a href="archivo/index.html">Archivo del portal anterior</a></li>' +
            '<li><a href="guia.html#publicar">Cómo publicar un cancionero</a></li>' +
            '<li><a href="archivo/cancioneros/generales/index.html">Cancioneros generales</a></li>' +
            '<li><a href="archivo/cancioneros/hora-santa/index.html">Hora Santa</a></li>' +
          '</ul>' +
        '</div>' +
      '</div>' +
      '<div class="container footer-bottom">' +
        '<span>Coro Magníficat · Sitio estático, sin dependencias externas. Funciona sin conexión.</span>' +
        '<span>Los esquemas propios y cantos personales se guardan solo en este navegador.</span>' +
      '</div>';
    document.body.appendChild(footer);

    var toggle = header.querySelector('.nav-toggle');
    var menu = header.querySelector('.mainnav');
    toggle.addEventListener('click', function () {
      var abierto = menu.classList.toggle('abierto');
      toggle.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    });
    menu.addEventListener('click', function (ev) {
      if (ev.target.closest('a')) { menu.classList.remove('abierto'); toggle.setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && menu.classList.contains('abierto')) { menu.classList.remove('abierto'); toggle.setAttribute('aria-expanded', 'false'); toggle.focus(); }
    });
  }

  /* -----------------------------------------------------------------------
     Pequeñas plantillas de tarjeta reutilizables
     ----------------------------------------------------------------------- */
  function insigniaEstado(estado, esLocal) {
    if (estado === 'publicado') return '<span class="badge badge--publicado">Publicado</span>';
    return '<span class="badge badge--borrador">Borrador</span>' + (esLocal ? ' <span class="badge badge--local">Local</span>' : '');
  }

  function tarjetaEsquema(e, opciones) {
    opciones = opciones || {};
    var t = tiempoLiturgico(e.fecha);
    var color = colorInfo(e.color || t.color);
    var cont = contarCantos(e);
    var parr = (e.lugar || '').split(',')[0];
    var acciones = opciones.acciones || (
      '<a class="btn btn--sm btn--ghost" href="esquema.html?id=' + encodeURIComponent(e.id) + '">Ver ficha</a>' +
      '<a class="btn btn--sm" href="cancionero.html?id=' + encodeURIComponent(e.id) + '">' + icono('libro') + 'Cancionero</a>'
    );
    return (
      '<article class="card mass-card" data-color="' + esc(color.id) + '">' +
        '<div class="mass-card__top">' +
          '<span class="mass-card__date">' + icono('calendario') + esc(fechaLarga(e.fecha)) + '</span>' +
          insigniaEstado(e.estado, e.esLocal) +
        '</div>' +
        '<h3>' + esc(e.titulo) + '</h3>' +
        '<p class="mass-card__meta">' + icono('reloj') + ' ' + esc(hora12(e.hora)) + ' · ' + plural(cont, 'canto') + '</p>' +
        '<div class="chips">' +
          '<span class="badge badge--color">' + esc(color.nombre) + '</span>' +
          '<span class="chip">' + esc(e.tiempo || t.nombre) + '</span>' +
          (parr ? '<span class="chip">' + esc(parr) + '</span>' : '') +
        '</div>' +
        '<div class="mass-card__foot">' + acciones + '</div>' +
      '</article>'
    );
  }

  function filaResumenCantos(esquema, catalogo) {
    var html = '';
    ordenMomentos(esquema).forEach(function (mid) {
      var items = (esquema.momentos[mid] || []);
      if (!items.length) return;
      var info = momentoInfo(mid);
      items.forEach(function (it, idx) {
        var r = resolverCanto(it, catalogo);
        html += '<div class="song-summary__row">' +
          '<span class="song-summary__mom">' + (idx === 0 ? esc(info.corto) : '') + '</span>' +
          '<span class="song-summary__title">' + esc(r.titulo) + (r.omitido ? '' : (r.tono ? ' <small>· ' + esc(r.tono) + '</small>' : '')) + '</span>' +
          '<span class="small muted">' + (r.omitido ? 'Se omite' : '') + '</span>' +
        '</div>';
      });
    });
    return html;
  }

  /* -----------------------------------------------------------------------
     API pública
     ----------------------------------------------------------------------- */
  var CM = {
    MOMENTOS: MOMENTOS,
    COLORES: COLORES,
    TONOS: TONOS,
    LS: LS,
    icono: icono,
    esc: esc,
    normalizarTexto: normalizarTexto,
    plural: plural,
    // fechas
    parseISO: parseISO, aISO: aISO, sumarDias: sumarDias, hoyISO: hoyISO,
    fechaLarga: fechaLarga, fechaLargaSinDia: fechaLargaSinDia, fechaCorta: fechaCorta,
    diaSemana: diaSemana, diaSemanaCorto: diaSemanaCorto, diaNumero: diaNumero, mesAnio: mesAnio,
    proximoDomingo: proximoDomingo, hora12: hora12,
    tiempoLiturgico: tiempoLiturgico, colorInfo: colorInfo, esCuaresma: esCuaresma,
    // almacenamiento
    storageDisponible: storageDisponible, leerLS: leerLS, escribirLS: escribirLS,
    esquemasLocales: esquemasLocales, guardarEsquemaLocal: guardarEsquemaLocal, eliminarEsquemaLocal: eliminarEsquemaLocal,
    cantosPropios: cantosPropios, guardarCantoPropio: guardarCantoPropio, eliminarCantoPropio: eliminarCantoPropio,
    // datos
    catalogoTodos: catalogoTodos, invalidarCatalogo: invalidarCatalogo, cantoPorId: cantoPorId, resolverCanto: resolverCanto,
    esquemasTodos: esquemasTodos, esquemaPorId: esquemaPorId, proximaMisa: proximaMisa, contarCantos: contarCantos,
    ordenMomentos: ordenMomentos, momentoInfo: momentoInfo, clonar: clonar, nuevoEsquema: nuevoEsquema, slugify: slugify,
    buscarCantos: buscarCantos, seccionesCatalogo: seccionesCatalogo,
    avisosEsquema: avisosEsquema,
    // archivos
    descargarArchivo: descargarArchivo, descargarJSON: descargarJSON, construirCancioneroHTML: construirCancioneroHTML,
    descargarCancionero: descargarCancionero, nombreArchivoCancionero: nombreArchivoCancionero,
    copiarTexto: copiarTexto,
    // interfaz
    toast: toast, montarPagina: montarPagina, insigniaEstado: insigniaEstado,
    tarjetaEsquema: tarjetaEsquema, filaResumenCantos: filaResumenCantos
  };

  window.CM = CM;
})();
