/* Generado por scripts/generar.mjs a partir de plantilla/cancionero.*
   No editar a mano: vuelve a ejecutar "node scripts/generar.mjs".
   Expone window.CMPlantilla.construir(esquema, catalogo) -> HTML autónomo. */
(function () {
  if (typeof window !== 'undefined') {
    window.CM_PLANTILLA_CSS = "/* ==========================================================================\n   Cancionero del Coro Magníficat · visor autónomo\n   Se incrusta en cada cancionero generado. No requiere archivos externos.\n   ========================================================================== */\n:root {\n  --cm-paper: #f6f1e7;\n  --cm-surface: #fffdf8;\n  --cm-surface-2: #fbf7ee;\n  --cm-ink: #1f2933;\n  --cm-ink-soft: #52606d;\n  --cm-ink-faint: #7b8794;\n  --cm-line: #e2d9c8;\n  --cm-line-strong: #cfc3ad;\n  --cm-navy: #1d3557;\n  --cm-navy-2: #14263f;\n  --cm-gold: #9a7a2b;\n  --cm-gold-2: #c4a35a;\n  --cm-serif: \"Iowan Old Style\", \"Palatino Linotype\", Palatino, Georgia, \"Times New Roman\", serif;\n  --cm-sans: system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif;\n  --cm-accent: #a07f2c;\n  --cm-accent-soft: #f5ecd4;\n  --cm-accent-ink: #6f5718;\n  --cm-font: 1.2rem;\n  --cm-header: 54px;\n  --cm-footer: 68px;\n}\nbody[data-color=\"blanco\"] { --cm-accent: #a07f2c; --cm-accent-soft: #f5ecd4; --cm-accent-ink: #6f5718; }\nbody[data-color=\"morado\"] { --cm-accent: #5b3a8c; --cm-accent-soft: #efe7f7; --cm-accent-ink: #45296e; }\nbody[data-color=\"verde\"]  { --cm-accent: #2f6b4f; --cm-accent-soft: #e6f1ea; --cm-accent-ink: #214f3a; }\nbody[data-color=\"rojo\"]   { --cm-accent: #9b2c2c; --cm-accent-soft: #f8e8e6; --cm-accent-ink: #7a1f1f; }\nbody[data-color=\"rosa\"]   { --cm-accent: #b0547c; --cm-accent-soft: #f8e9ef; --cm-accent-ink: #873a5d; }\n\n*, *::before, *::after { box-sizing: border-box; }\nhtml { -webkit-text-size-adjust: 100%; height: 100%; }\nbody.cm-visor {\n  margin: 0; height: 100%; overflow: hidden;\n  background:\n    radial-gradient(900px 420px at 90% -8%, color-mix(in srgb, var(--cm-accent) 12%, transparent), transparent 62%),\n    radial-gradient(800px 460px at -8% 100%, rgba(29, 53, 87, .07), transparent 60%),\n    var(--cm-paper);\n  color: var(--cm-ink); font-family: var(--cm-sans); font-size: 16px; line-height: 1.5;\n}\nbody.cm-visor button { font: inherit; cursor: pointer; }\nbody.cm-visor :focus-visible { outline: 2px solid var(--cm-gold); outline-offset: 2px; border-radius: 6px; }\nbody.cm-visor [hidden] { display: none !important; }\n.cm-icono { width: 1.2em; height: 1.2em; flex: none; display: inline-block; vertical-align: -.2em; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }\n.cm-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }\n\n.cm-app { height: 100vh; height: 100dvh; display: flex; flex-direction: column; position: relative; overflow: hidden; }\n\n/* Barra superior ---------------------------------------------------------- */\n.cm-top {\n  flex: none; height: var(--cm-header); display: flex; align-items: center; justify-content: space-between; gap: .6rem;\n  padding: 0 clamp(.7rem, 3vw, 1.6rem); border-bottom: 1px solid var(--cm-line);\n  background: rgba(250, 246, 238, .9); backdrop-filter: blur(8px); z-index: 5;\n}\n.cm-top__marca { display: flex; align-items: center; gap: .55rem; min-width: 0; color: var(--cm-navy-2); }\n.cm-top__sello {\n  width: 30px; height: 30px; flex: none; border-radius: 50%; display: grid; place-items: center; color: var(--cm-gold-2);\n  background: radial-gradient(circle at 35% 30%, #2a4a70, var(--cm-navy-2) 70%);\n  box-shadow: inset 0 0 0 1.2px rgba(196, 163, 90, .55);\n}\n.cm-top__sello svg { width: 18px; height: 18px; }\n.cm-top__texto { display: flex; flex-direction: column; line-height: 1.15; min-width: 0; }\n.cm-top__texto strong { font-family: var(--cm-serif); font-size: .98rem; font-weight: 600; letter-spacing: .01em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.cm-top__texto small { font-size: .68rem; text-transform: uppercase; letter-spacing: .09em; color: var(--cm-ink-soft); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.cm-top__tools { display: flex; align-items: center; gap: .3rem; flex: none; }\n.cm-tool {\n  display: inline-grid; place-items: center; min-width: 38px; height: 38px; padding: 0 .5rem; border-radius: 9px;\n  border: 1px solid transparent; background: transparent; color: var(--cm-ink-soft);\n}\n.cm-tool:hover { background: var(--cm-surface); border-color: var(--cm-line); color: var(--cm-navy); }\n.cm-tool[aria-pressed=\"true\"] { background: var(--cm-navy); color: #fff; border-color: var(--cm-navy); }\n.cm-tool--texto { font-family: var(--cm-sans); font-size: 1.2rem; font-weight: 700; line-height: 1; }\n.cm-tool__etiqueta { display: none; }\n@media (min-width: 640px) { .cm-tool__etiqueta { display: inline; font-family: var(--cm-sans); font-size: .82rem; font-weight: 600; margin-left: .35rem; } .cm-tool { display: inline-flex; align-items: center; padding: 0 .7rem; } }\n\n/* Escenario central ------------------------------------------------------- */\n.cm-stage { flex: 1 1 auto; min-height: 0; position: relative; overflow: hidden; }\n.cm-view {\n  position: absolute; inset: 0; overflow-y: auto; overscroll-behavior: contain;\n  padding: clamp(1.1rem, 3.4vh, 2.4rem) clamp(1rem, 4vw, 2.4rem);\n  animation: cm-entrar .24s ease both;\n}\n@keyframes cm-entrar { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }\n.cm-inner { width: min(760px, 100%); margin: 0 auto; }\n.cm-inner--ancho { width: min(920px, 100%); }\n\n/* Portada ----------------------------------------------------------------- */\n.cm-cover { display: flex; flex-direction: column; justify-content: center; text-align: center; }\n.cm-cover .cm-inner { display: flex; flex-direction: column; align-items: center; }\n.cm-cover__kicker { font-size: .74rem; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: var(--cm-accent-ink); margin: 0 0 .9rem; }\n.cm-cover__ornamento { display: flex; align-items: center; gap: .6rem; color: var(--cm-gold-2); margin: 0 0 .8rem; }\n.cm-cover__ornamento::before, .cm-cover__ornamento::after { content: \"\"; display: block; width: clamp(34px, 9vw, 76px); height: 1px; background: currentColor; opacity: .75; }\n.cm-cover__ornamento svg { width: 18px; height: 18px; }\n.cm-cover h1 { font-family: var(--cm-serif); font-weight: 600; font-size: clamp(2rem, 6vw, 3.4rem); line-height: 1.1; color: var(--cm-navy-2); margin: 0 0 .55rem; letter-spacing: -.01em; text-wrap: balance; }\n.cm-cover__tipo { font-family: var(--cm-serif); font-style: italic; font-size: clamp(1.02rem, 2.4vw, 1.2rem); color: var(--cm-ink-soft); margin: 0 0 1.2rem; }\n.cm-cover__fecha { display: flex; flex-direction: column; align-items: center; gap: .15rem; margin-bottom: 1.25rem; }\n.cm-cover__dia { font-family: var(--cm-serif); font-size: clamp(1.18rem, 2.8vw, 1.45rem); color: var(--cm-navy-2); }\n.cm-cover__hora { display: inline-flex; align-items: center; gap: .4rem; font-size: .95rem; color: var(--cm-ink-soft); }\n.cm-cover__chips { display: flex; flex-wrap: wrap; justify-content: center; gap: .45rem; margin: 0 0 1.15rem; }\n.cm-chip {\n  display: inline-flex; align-items: center; gap: .4rem; padding: .26rem .75rem; border-radius: 999px;\n  background: var(--cm-surface); border: 1px solid var(--cm-line); font-size: .8rem; color: var(--cm-ink-soft); white-space: nowrap;\n}\n.cm-chip--color { background: var(--cm-accent-soft); border-color: transparent; color: var(--cm-accent-ink); font-weight: 700; }\n.cm-chip--color::before { content: \"\"; width: .55em; height: .55em; border-radius: 50%; background: var(--cm-accent); }\n.cm-chip--borrador { background: #fdf4e3; border-color: #ecd5a8; color: #8a5a12; font-weight: 700; }\n.cm-cover__lugar { font-size: .95rem; color: var(--cm-ink-soft); margin: 0 0 1rem; max-width: 34em; }\n.cm-cover__nota { max-width: 36em; text-align: left; font-size: .9rem; color: var(--cm-ink-soft); background: var(--cm-surface); border: 1px solid var(--cm-line); border-left: 3px solid var(--cm-accent); border-radius: 10px; padding: .75rem .95rem; margin: .2rem 0 1.3rem; }\n.cm-cover__acciones { display: flex; flex-wrap: wrap; justify-content: center; gap: .6rem; }\n.cm-btn {\n  display: inline-flex; align-items: center; justify-content: center; gap: .5rem; padding: .72rem 1.25rem; border-radius: 11px;\n  border: 1px solid transparent; background: var(--cm-navy); color: #fff; font-weight: 650; font-size: .98rem; line-height: 1.2;\n  text-decoration: none; transition: background .15s ease, transform .12s ease, box-shadow .15s ease;\n}\n.cm-btn:hover { background: var(--cm-navy-2); box-shadow: 0 6px 18px rgba(20, 38, 63, .22); }\n.cm-btn:active { transform: translateY(1px); }\n.cm-btn--ghost { background: var(--cm-surface); color: var(--cm-navy); border-color: var(--cm-line-strong); }\n.cm-btn--ghost:hover { background: var(--cm-surface-2); box-shadow: none; border-color: var(--cm-gold-2); }\n.cm-cover__pie { margin-top: 1.5rem; font-size: .78rem; color: var(--cm-ink-faint); letter-spacing: .02em; }\n\n/* Índice ------------------------------------------------------------------ */\n.cm-indice__head { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; flex-wrap: wrap; margin-bottom: 1rem; }\n.cm-indice__head h2 { font-family: var(--cm-serif); font-weight: 600; font-size: clamp(1.5rem, 3.6vw, 2rem); color: var(--cm-navy-2); margin: 0; }\n.cm-indice__head p { margin: 0; color: var(--cm-ink-soft); font-size: .88rem; }\n.cm-indice__grupo { margin-bottom: 1.15rem; }\n.cm-indice__mom { display: flex; align-items: center; gap: .5rem; margin: 0 0 .35rem; font-size: .74rem; font-weight: 700; letter-spacing: .13em; text-transform: uppercase; color: var(--cm-accent-ink); }\n.cm-indice__mom::after { content: \"\"; flex: 1 1 auto; height: 1px; background: var(--cm-line); }\n.cm-indice__item {\n  display: flex; align-items: center; gap: .75rem; width: 100%; text-align: left; border: 0; background: transparent;\n  padding: .55rem .35rem; border-bottom: 1px solid var(--cm-line); color: inherit; border-radius: 0;\n}\n.cm-indice__item:hover { background: rgba(255, 253, 248, .75); }\n.cm-indice__item:last-child { border-bottom: 0; }\n.cm-indice__num {\n  width: 28px; height: 28px; flex: none; border-radius: 50%; display: grid; place-items: center;\n  background: var(--cm-surface); border: 1px solid var(--cm-line-strong); color: var(--cm-navy); font-size: .78rem; font-weight: 700;\n  font-variant-numeric: tabular-nums;\n}\n.cm-indice__canto { flex: 1 1 auto; min-width: 0; }\n.cm-indice__titulo { display: block; font-family: var(--cm-serif); font-size: 1.1rem; font-weight: 600; color: var(--cm-navy-2); line-height: 1.28; }\n.cm-indice__tono { flex: none; font-size: .74rem; font-weight: 700; color: var(--cm-navy); background: #eef2f7; border-radius: 6px; padding: .14rem .45rem; letter-spacing: .02em; }\n.cm-indice__item--omitido { opacity: .7; }\n.cm-indice__item--omitido .cm-indice__num { background: transparent; border-style: dashed; color: var(--cm-ink-faint); }\n.cm-indice__item--omitido .cm-indice__titulo { font-family: var(--cm-sans); font-size: .92rem; font-weight: 500; font-style: italic; color: var(--cm-ink-soft); }\n.cm-indice__omitido { font-size: .74rem; color: var(--cm-ink-faint); }\n\n/* Canto (diapositiva) ----------------------------------------------------- */\n.cm-slide { display: flex; flex-direction: column; padding-top: 0; padding-bottom: 0; overflow: hidden; }\n.cm-slide__progress { height: 3px; background: var(--cm-line); border-radius: 99px; overflow: hidden; margin: calc(-1 * clamp(.4rem, 1.2vh, .9rem)) 0 clamp(.7rem, 2vh, 1.2rem); flex: none; }\n.cm-slide__progress > span { display: block; height: 100%; width: 0; background: var(--cm-accent); border-radius: inherit; transition: width .25s ease; }\n.cm-slide__inner { width: min(760px, 100%); margin: 0 auto; display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0; }\n.cm-slide__head { flex: none; padding-bottom: clamp(.6rem, 1.8vh, 1rem); border-bottom: 1px solid var(--cm-line); }\n.cm-slide__topline { display: flex; align-items: center; justify-content: space-between; gap: .8rem; margin-bottom: .35rem; }\n.cm-slide__momento { font-size: .72rem; font-weight: 700; letter-spacing: .15em; text-transform: uppercase; color: var(--cm-accent-ink); margin: 0; }\n.cm-slide__contador { font-size: .78rem; color: var(--cm-ink-faint); font-variant-numeric: tabular-nums; white-space: nowrap; }\n.cm-slide__titulo {\n  font-family: var(--cm-serif); font-weight: 600; color: var(--cm-navy-2); letter-spacing: -.005em;\n  font-size: clamp(1.55rem, calc(1.05rem + 2.6vw), 2.5rem); line-height: 1.14; margin: 0; text-wrap: balance;\n  display: inline; /* el tono comparte línea cuando cabe */\n}\n.cm-slide__tono {\n  display: inline-flex; align-items: center; vertical-align: middle; margin-left: .5rem; padding: .16rem .55rem;\n  border-radius: 7px; background: var(--cm-accent-soft); color: var(--cm-accent-ink); font-family: var(--cm-sans);\n  font-size: .8rem; font-weight: 700; letter-spacing: .03em; line-height: 1.3;\n}\n.cm-slide__letra-wrap { flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; padding-top: clamp(.7rem, 2vh, 1.2rem); }\n.cm-slide__letra {\n  flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch;\n  margin: 0; padding: 0 .35rem 1.4rem 0; white-space: pre-wrap; overflow-wrap: anywhere;\n  font-family: var(--cm-serif); font-size: var(--cm-font); line-height: 1.72; color: var(--cm-ink);\n  scrollbar-width: thin; scrollbar-color: var(--cm-line-strong) transparent;\n}\n.cm-slide__letra::-webkit-scrollbar { width: 6px; }\n.cm-slide__letra::-webkit-scrollbar-thumb { background: var(--cm-line-strong); border-radius: 99px; }\n.cm-slide__nota { flex: none; margin: .2rem 0 0; font-family: var(--cm-sans); font-size: .82rem; color: var(--cm-ink-soft); font-style: italic; }\n.cm-slide__vacio {\n  flex: 1 1 auto; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;\n  padding: 1.5rem 1rem; color: var(--cm-ink-soft); background: var(--cm-surface); border: 1px dashed var(--cm-line-strong); border-radius: 14px; margin-bottom: 1rem;\n}\n.cm-slide__vacio svg { width: 2rem; height: 2rem; color: var(--cm-gold-2); margin-bottom: .5rem; }\n.cm-slide__vacio strong { font-family: var(--cm-serif); font-size: 1.2rem; color: var(--cm-navy-2); margin-bottom: .25rem; }\n.cm-slide__vacio p { margin: 0; font-size: .9rem; max-width: 30em; }\n.cm-slide--omitido .cm-slide__titulo { font-family: var(--cm-serif); font-style: italic; color: var(--cm-ink-soft); }\n.cm-slide__fade {\n  flex: none; height: 26px; margin-top: -26px; pointer-events: none; position: relative;\n  background: linear-gradient(to bottom, transparent, var(--cm-paper));\n}\n\n/* Barra inferior ---------------------------------------------------------- */\n.cm-bottom {\n  flex: none; min-height: var(--cm-footer); display: flex; align-items: center; justify-content: space-between; gap: .6rem;\n  padding: .55rem clamp(.7rem, 3vw, 1.6rem) calc(.55rem + env(safe-area-inset-bottom, 0px));\n  border-top: 1px solid var(--cm-line); background: rgba(250, 246, 238, .94); backdrop-filter: blur(8px); z-index: 5;\n}\n.cm-nav {\n  display: inline-flex; align-items: center; gap: .45rem; padding: .55rem .95rem; border-radius: 10px; border: 1px solid var(--cm-line-strong);\n  background: var(--cm-surface); color: var(--cm-navy); font-weight: 650; font-size: .92rem; line-height: 1.2; min-height: 42px;\n}\n.cm-nav:hover { border-color: var(--cm-gold-2); background: var(--cm-surface-2); }\n.cm-nav[disabled] { opacity: .35; cursor: default; }\n.cm-nav--sig { background: var(--cm-navy); border-color: var(--cm-navy); color: #fff; }\n.cm-nav--sig:hover { background: var(--cm-navy-2); border-color: var(--cm-navy-2); }\n.cm-nav__texto { display: none; }\n@media (min-width: 520px) { .cm-nav__texto { display: inline; } }\n.cm-bottom__centro { flex: 1 1 auto; min-width: 0; text-align: center; font-size: .8rem; color: var(--cm-ink-faint); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.cm-bottom__centro strong { color: var(--cm-navy); font-weight: 700; font-variant-numeric: tabular-nums; }\n.cm-bottom__indice { border: 0; background: transparent; color: var(--cm-ink-soft); padding: .4rem .5rem; border-radius: 8px; display: inline-flex; align-items: center; gap: .35rem; font-size: .82rem; font-weight: 600; }\n.cm-bottom__indice:hover { background: var(--cm-surface); color: var(--cm-navy); }\n\n@media (max-width: 420px) {\n  :root { --cm-footer: 62px; }\n  .cm-nav { padding: .5rem .7rem; }\n  .cm-top__texto small { display: none; }\n}\n@media (min-width: 1100px) {\n  .cm-slide__inner, .cm-inner { width: min(800px, 100%); }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after { animation-duration: .001ms !important; transition-duration: .001ms !important; }\n}\n";
    window.CM_PLANTILLA_HTML = "<!DOCTYPE html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">\n  <meta name=\"color-scheme\" content=\"light\">\n  <meta name=\"theme-color\" content=\"#14263f\">\n  <title>{{TITULO}}</title>\n  <style>\n{{CSS}}\n  </style>\n</head>\n<body class=\"cm-visor\" data-color=\"{{COLOR}}\">\n  <div id=\"cm-app\" class=\"cm-app\">\n    <noscript>\n      <div style=\"padding:2rem;font-family:system-ui,sans-serif;line-height:1.6\">\n        <h1>Cancionero del Coro Magníficat</h1>\n        <p>Este cancionero necesita JavaScript para mostrar la letra de los cantos. Activa JavaScript en tu navegador y vuelve a abrir el archivo.</p>\n      </div>\n    </noscript>\n  </div>\n  <script>window.CM_CANCIONERO = {{DATOS}};</script>\n  <script>\n{{JS}}\n  </script>\n</body>\n</html>\n";
    window.CM_PLANTILLA_JS = "/* ==========================================================================\n   Plantilla del cancionero · lógica del visor y constructor del HTML\n   Se ejecuta de dos maneras:\n     1. Incrustada en cada cancionero estático, con window.CM_CANCIONERO.\n     2. Como window.CMPlantilla (js/plantilla-cancionero.js) para generar\n        cancioneros desde el navegador o desde scripts/generar.mjs.\n   ========================================================================== */\n(function () {\n  'use strict';\n\n  var NOMBRES_MOMENTO = {\n    entrada: 'Canto de entrada',\n    penitencial: 'Acto penitencial',\n    gloria: 'Himno de Gloria',\n    aclamacion: 'Aclamación antes del Evangelio',\n    ofertorio: 'Presentación de los dones',\n    santo: 'Santo (Sanctus)',\n    padre_nuestro: 'Padre Nuestro',\n    paz: 'Rito de la paz',\n    cordero: 'Cordero de Dios (Agnus Dei)',\n    comunion: 'Canto de comunión',\n    salida: 'Rito de conclusión',\n    especial: 'Otros cantos'\n  };\n  var ORDEN_MOMENTOS = ['entrada', 'penitencial', 'gloria', 'aclamacion', 'ofertorio', 'santo', 'padre_nuestro', 'paz', 'cordero', 'comunion', 'salida', 'especial'];\n  var NOMBRES_COLOR = { blanco: 'Blanco', morado: 'Morado', verde: 'Verde', rojo: 'Rojo', rosa: 'Rosa' };\n  var DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];\n  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];\n\n  var ICONOS = {\n    libro: '<path d=\"M2 4.5h6a4 4 0 0 1 4 4V21a3 3 0 0 0-3-3H2Z\"/><path d=\"M22 4.5h-6a4 4 0 0 0-4 4V21a3 3 0 0 1 3-3h7Z\"/>',\n    lista: '<path d=\"M8 6h13M8 12h13M8 18h13\"/><path d=\"M3.5 6h.01M3.5 12h.01M3.5 18h.01\"/>',\n    izq: '<path d=\"M19 12H5\"/><path d=\"m11 18-6-6 6-6\"/>',\n    der: '<path d=\"M5 12h14\"/><path d=\"m13 6 6 6-6 6\"/>',\n    reloj: '<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3.5 2\"/>',\n    lugar: '<path d=\"M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z\"/><circle cx=\"12\" cy=\"9.5\" r=\"2.5\"/>',\n    pantalla: '<path d=\"M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5\"/>',\n    salir: '<path d=\"M8 3h11v18H8\"/><path d=\"M3 12h12\"/><path d=\"m11 8-4 4 4 4\"/>',\n    descargar: '<path d=\"M12 3v12\"/><path d=\"m7 10 5 5 5-5\"/><path d=\"M4 19h16\"/>',\n    doc: '<path d=\"M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z\"/><path d=\"M14 3v6h6\"/><path d=\"M9 13h6M9 17h4\"/>'\n  };\n\n  function icono(nombre, clase) {\n    return '<svg class=\"cm-icono' + (clase ? ' ' + clase : '') + '\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">' + (ICONOS[nombre] || '') + '</svg>';\n  }\n  function escapar(v) {\n    return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\"/g, '&quot;').replace(/'/g, '&#39;');\n  }\n  function normalizar(s) {\n    return String(s || '').normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase();\n  }\n  function parseISO(iso) {\n    var p = String(iso || '').split('-').map(Number);\n    return new Date(p[0] || 1970, (p[1] || 1) - 1, p[2] || 2);\n  }\n  function hora12(hora) {\n    if (!hora) return 'Hora por confirmar';\n    var p = String(hora).split(':');\n    var h = parseInt(p[0], 10), m = String(p[1] || '00').padStart(2, '0');\n    if (isNaN(h)) return hora;\n    var suf = h >= 12 ? 'p.m.' : 'a.m.', h12 = h % 12; if (h12 === 0) h12 = 12;\n    return h12 + ':' + m + ' ' + suf;\n  }\n  function pascua(y) {\n    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4,\n      f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30,\n      i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),\n      mes = Math.floor((h + l - 7 * m + 114) / 31), dia = ((h + l - 7 * m + 114) % 31) + 1;\n    return new Date(y, mes - 1, dia);\n  }\n  function esCuaresma(esquema) {\n    if (esquema && /cuaresma/i.test(esquema.tiempo || '')) return true;\n    if (!esquema || !esquema.fecha) return false;\n    var d = parseISO(esquema.fecha), e = pascua(d.getFullYear());\n    var ceniza = new Date(e.getTime()); ceniza.setDate(ceniza.getDate() - 46);\n    var sabado = new Date(e.getTime()); sabado.setDate(sabado.getDate() - 1);\n    return d.getTime() >= ceniza.getTime() && d.getTime() <= sabado.getTime();\n  }\n\n  /* -----------------------------------------------------------------------\n     Preparar los datos que consume el visor\n     ----------------------------------------------------------------------- */\n  function prepararDatos(esquema, catalogo) {\n    esquema = esquema || {};\n    var cats = Array.isArray(catalogo) ? catalogo : [];\n    var porId = {};\n    cats.forEach(function (c) { if (c && c.id) porId[c.id] = c; });\n\n    var fecha = parseISO(esquema.fecha);\n    var dias = DIAS[fecha.getDay()] || '';\n    var fechaTexto = dias + ', ' + fecha.getDate() + ' de ' + (MESES[fecha.getMonth()] || '') + ' de ' + fecha.getFullYear();\n    var dia = String(fecha.getDate()).padStart(2, '0');\n    var mesAnio = (MESES[fecha.getMonth()] || '') + ' ' + fecha.getFullYear();\n\n    var momentos = esquema.momentos || {};\n    var orden = ORDEN_MOMENTOS.filter(function (m) { return momentos[m] && momentos[m].length; });\n    Object.keys(momentos).forEach(function (m) {\n      if (orden.indexOf(m) < 0 && momentos[m] && momentos[m].length) orden.push(m);\n    });\n\n    var slides = [], indice = [];\n    orden.forEach(function (mid) {\n      var nombre = NOMBRES_MOMENTO[mid] || mid;\n      var items = [];\n      (momentos[mid] || []).forEach(function (it) {\n        if (!it) return;\n        var c = it.cantoId ? porId[it.cantoId] : null;\n        var omitido = !!it.omitido || (!it.cantoId && !it.letra && normalizar(it.titulo || '').indexOf('se omite') >= 0);\n        var titulo = omitido ? (it.titulo || 'Se omite') : ((c && c.titulo) || it.titulo || 'Canto sin título');\n        var tono = omitido ? '' : (it.tono || (c && c.tono) || '');\n        var letra = omitido ? '' : ((c && c.letra) || it.letra || '');\n        var n = slides.length + 1;\n        var slide = {\n          n: n, momento: mid, momentoNombre: nombre, titulo: titulo, tono: tono, letra: letra,\n          omitido: omitido, nota: it.nota || '',\n          tieneLetra: !!letra && !omitido\n        };\n        slides.push(slide);\n        items.push({ n: n, titulo: titulo, tono: tono, omitido: omitido });\n      });\n      if (items.length) indice.push({ momento: mid, momentoNombre: nombre, items: items });\n    });\n\n    var cuaresma = esCuaresma(esquema);\n    var avisos = [];\n    if (cuaresma) {\n      avisos.push('Estamos en Cuaresma: la Iglesia omite el Himno de Gloria y no se canta «Aleluya». La aclamación antes del Evangelio se hace sin «Aleluya».');\n      var gloriaCantada = (momentos.gloria || []).some(function (it) { return it && !it.omitido && (it.cantoId || it.titulo) && normalizar(it.titulo || '').indexOf('se omite') < 0; });\n      if (gloriaCantada) avisos.push('Este esquema incluye un Gloria cantado. En Cuaresma debe omitirse.');\n      (momentos.aclamacion || []).forEach(function (it) {\n        if (!it || it.omitido) return;\n        var c = it.cantoId ? porId[it.cantoId] : null;\n        var t = normalizar((it.titulo || '') + ' ' + ((c && c.titulo) || ''));\n        if (t.indexOf('aleluya') >= 0 || t.indexOf('alelu') >= 0) avisos.push('«' + ((c && c.titulo) || it.titulo || 'Aleluya') + '» no debe cantarse en Cuaresma.');\n      });\n    }\n\n    var colorId = String(esquema.color || '').toLowerCase();\n    if (!NOMBRES_COLOR[colorId]) colorId = 'blanco';\n\n    return {\n      titulo: esquema.titulo || 'Celebración',\n      tipo: esquema.tipo || '',\n      fecha: esquema.fecha || '',\n      fechaTexto: fechaTexto,\n      dia: dia, mesAnio: mesAnio, diaSemana: dias,\n      horaTexto: hora12(esquema.hora),\n      lugar: esquema.lugar || '',\n      tiempo: esquema.tiempo || '',\n      color: colorId, colorNombre: NOMBRES_COLOR[colorId],\n      estado: esquema.estado || 'publicado',\n      notas: esquema.notas || '',\n      cuaresma: cuaresma,\n      avisos: avisos,\n      total: slides.length,\n      indice: indice,\n      cantos: slides\n    };\n  }\n\n  /* -----------------------------------------------------------------------\n     Construir el HTML autónomo\n     ----------------------------------------------------------------------- */\n  function construir(esquema, catalogo) {\n    var datos = prepararDatos(esquema, catalogo);\n    var CSS = (typeof window !== 'undefined' && window.CM_PLANTILLA_CSS) || '';\n    var HTML = (typeof window !== 'undefined' && window.CM_PLANTILLA_HTML) || '';\n    var JS = (typeof window !== 'undefined' && window.CM_PLANTILLA_JS) || '';\n    var datosJSON = JSON.stringify(datos).replace(/</g, '\\\\u003c').replace(/\\u2028/g, '\\\\u2028').replace(/\\u2029/g, '\\\\u2029');\n    var tituloDoc = datos.titulo + ' · Cancionero | Coro Magníficat';\n    // Se usa split/join para no interpretar secuencias \"$\" del CSS o del JS.\n    return HTML.split('{{TITULO}}').join(escapar(tituloDoc))\n      .replace('{{COLOR}}', escapar(datos.color))\n      .replace('{{CSS}}', function () { return CSS; })\n      .replace('{{DATOS}}', function () { return datosJSON; })\n      .replace('{{JS}}', function () { return JS; });\n  }\n\n  /* -----------------------------------------------------------------------\n     Visor interactivo (solo navegador)\n     ----------------------------------------------------------------------- */\n  var _origenMontado = null;\n\n  function slugNombre(s) {\n    return normalizar(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48) || 'esquema';\n  }\n\n  function descargarHTMLActual() {\n    if (!_origenMontado || !window.CM_PLANTILLA_HTML) return;\n    var e = _origenMontado.esquema || {};\n    var html = construir(e, _origenMontado.catalogo);\n    var base = e.fecha ? e.fecha + '-' + slugNombre(e.titulo) : slugNombre(e.titulo || 'cancionero');\n    var nombre = 'cancionero-' + base + '.html';\n    var blob = new Blob([html], { type: 'text/html;charset=utf-8' });\n    var url = URL.createObjectURL(blob);\n    var a = document.createElement('a');\n    a.href = url; a.download = nombre; a.style.display = 'none';\n    document.body.appendChild(a); a.click();\n    setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 800);\n    if (window.CM && window.CM.toast) window.CM.toast('Cancionero descargado: ' + nombre, 'ok');\n  }\n\n  function iniciarVisor() {\n    var datos = window.CM_CANCIONERO;\n    if (!datos) return;\n    var app = document.getElementById('cm-app');\n    if (!app || app.getAttribute('data-iniciado') === '1') return;\n    app.setAttribute('data-iniciado', '1');\n\n    document.body.setAttribute('data-color', datos.color || 'blanco');\n    var cantos = datos.cantos || [];\n    var indice = datos.indice || [];\n    var total = cantos.length;\n\n    var portadaHTML =\n      '<div class=\"cm-view cm-cover\" data-vista=\"portada\">' +\n        '<div class=\"cm-inner\">' +\n          '<p class=\"cm-cover__kicker\">Coro Magníficat · Cancionero de la celebración</p>' +\n          '<div class=\"cm-cover__ornamento\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\"><path d=\"M12 4v16M7 9h10\"/><path d=\"M4 19.5 12 21l8-1.5\"/></svg></div>' +\n          '<h1>' + escapar(datos.titulo) + '</h1>' +\n          (datos.tipo ? '<p class=\"cm-cover__tipo\">' + escapar(datos.tipo) + (datos.tiempo ? ' · ' + escapar(datos.tiempo) : '') + '</p>' : '') +\n          '<div class=\"cm-cover__fecha\">' +\n            '<span class=\"cm-cover__dia\">' + escapar(datos.fechaTexto) + '</span>' +\n            '<span class=\"cm-cover__hora\">' + icono('reloj') + escapar(datos.horaTexto) + '</span>' +\n          '</div>' +\n          '<div class=\"cm-cover__chips\">' +\n            '<span class=\"cm-chip cm-chip--color\">Color ' + escapar(datos.colorNombre.toLowerCase()) + '</span>' +\n            (datos.tiempo ? '<span class=\"cm-chip\">' + escapar(datos.tiempo) + '</span>' : '') +\n            '<span class=\"cm-chip\">' + (total === 1 ? '1 canto' : total + ' cantos') + '</span>' +\n            (datos.estado !== 'publicado' ? '<span class=\"cm-chip cm-chip--borrador\">Borrador</span>' : '') +\n          '</div>' +\n          (datos.lugar ? '<p class=\"cm-cover__lugar\">' + icono('lugar') + ' ' + escapar(datos.lugar) + '</p>' : '') +\n          (datos.notas ? '<p class=\"cm-cover__nota\">' + escapar(datos.notas) + '</p>' : '') +\n          (datos.avisos || []).map(function (a) { return '<p class=\"cm-cover__nota\">' + escapar(a) + '</p>'; }).join('') +\n          '<div class=\"cm-cover__acciones\">' +\n            '<button type=\"button\" class=\"cm-btn\" data-accion=\"comenzar\">' + icono('libro') + (total ? 'Comenzar' : 'Ver índice') + '</button>' +\n            (total ? '<button type=\"button\" class=\"cm-btn cm-btn--ghost\" data-accion=\"indice\">' + icono('lista') + 'Índice de cantos</button>' : '') +\n          '</div>' +\n          '<p class=\"cm-cover__pie\">Preparado por el Coro Magníficat · Parroquia Nuestra Señora de Guadalupe, Campo Claro</p>' +\n        '</div>' +\n      '</div>';\n\n    var indiceHTML;\n    if (!total) {\n      indiceHTML = '<div class=\"cm-view cm-indice\" data-vista=\"indice\" hidden><div class=\"cm-inner\">' +\n        '<div class=\"cm-indice__head\"><h2>Índice de cantos</h2></div>' +\n        '<div class=\"cm-slide__vacio\">' + icono('doc') + '<strong>Este esquema todavía no tiene cantos</strong><p>Cuando el esquema tenga cantos, aquí aparecerá el índice completo de la celebración.</p></div>' +\n        '</div></div>';\n    } else {\n      indiceHTML = '<div class=\"cm-view cm-indice\" data-vista=\"indice\" hidden><div class=\"cm-inner\">' +\n        '<div class=\"cm-indice__head\"><h2>Índice de cantos</h2><p>' + (total === 1 ? '1 canto' : total + ' cantos') + ' · pulsa en un título para ir a su letra</p></div>' +\n        indice.map(function (g) {\n          return '<div class=\"cm-indice__grupo\">' +\n            '<p class=\"cm-indice__mom\">' + escapar(g.momentoNombre) + '</p>' +\n            g.items.map(function (it) {\n              return '<button type=\"button\" class=\"cm-indice__item' + (it.omitido ? ' cm-indice__item--omitido' : '') + '\" data-ir=\"' + (it.n - 1) + '\">' +\n                '<span class=\"cm-indice__num\">' + (it.omitido ? '—' : it.n) + '</span>' +\n                '<span class=\"cm-indice__canto\"><span class=\"cm-indice__titulo\">' + escapar(it.titulo) + '</span>' +\n                (it.omitido ? '<span class=\"cm-indice__omitido\">Se omite en esta celebración</span>' : '') + '</span>' +\n                (it.tono ? '<span class=\"cm-indice__tono\">' + escapar(it.tono) + '</span>' : '') +\n              '</button>';\n            }).join('') +\n          '</div>';\n        }).join('') +\n        '</div></div>';\n    }\n\n    var cantoHTML =\n      '<div class=\"cm-view cm-slide\" data-vista=\"canto\" hidden>' +\n        '<div class=\"cm-slide__inner\">' +\n          '<div class=\"cm-slide__progress\" aria-hidden=\"true\"><span id=\"cm-progress\"></span></div>' +\n          '<div class=\"cm-slide__head\">' +\n            '<div class=\"cm-slide__topline\"><p class=\"cm-slide__momento\" id=\"cm-momento\"></p><span class=\"cm-slide__contador\" id=\"cm-contador\"></span></div>' +\n            '<div><h1 class=\"cm-slide__titulo\" id=\"cm-titulo\"></h1><span class=\"cm-slide__tono\" id=\"cm-tono\" hidden></span></div>' +\n          '</div>' +\n          '<div class=\"cm-slide__letra-wrap\" id=\"cm-letra-wrap\"></div>' +\n        '</div>' +\n      '</div>';\n\n    app.innerHTML =\n      '<header class=\"cm-top\">' +\n        '<div class=\"cm-top__marca\">' +\n          '<span class=\"cm-top__sello\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 3.1c1.5 2 2.5 3.6 2.5 5.1a2.5 2.5 0 0 1-5 0c0-1.5 1-3.1 2.5-5.1Z\" fill=\"currentColor\"/><path d=\"M4.8 13.2c2.4-.8 4.7-.6 7.2.8 2.5-1.4 4.8-1.6 7.2-.8v5.3c-2.4-.8-4.7-.6-7.2.8-2.5-1.4-4.8-1.6-7.2-.8v-5.3Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/></svg></span>' +\n          '<span class=\"cm-top__texto\"><strong>' + escapar(datos.titulo) + '</strong><small>Cancionero · Coro Magníficat</small></span>' +\n        '</div>' +\n        '<div class=\"cm-top__tools\">' +\n          '<button type=\"button\" class=\"cm-tool\" data-accion=\"indice\" aria-label=\"Ver índice de cantos\" aria-pressed=\"false\">' + icono('lista') + '<span class=\"cm-tool__etiqueta\">Índice</span></button>' +\n          '<button type=\"button\" class=\"cm-tool cm-tool--texto\" data-accion=\"menos\" aria-label=\"Reducir el tamaño de la letra\" title=\"Reducir letra\">−</button>' +\n          '<button type=\"button\" class=\"cm-tool cm-tool--texto\" data-accion=\"mas\" aria-label=\"Aumentar el tamaño de la letra\" title=\"Aumentar letra\">+</button>' +\n          (_origenMontado && window.CM_PLANTILLA_HTML ? '<button type=\"button\" class=\"cm-tool\" data-accion=\"descargar\" aria-label=\"Descargar HTML sin conexión\" title=\"Descargar HTML único sin conexión (para Telegram, WhatsApp…)\">' + icono('descargar') + '<span class=\"cm-tool__etiqueta\">Descargar HTML</span></button>' : '') +\n          '<button type=\"button\" class=\"cm-tool\" data-accion=\"pantalla\" aria-label=\"Pantalla completa\" aria-pressed=\"false\" title=\"Pantalla completa\">' + icono('pantalla') + '<span class=\"cm-tool__etiqueta\">Pantalla completa</span></button>' +\n        '</div>' +\n      '</header>' +\n      '<main class=\"cm-stage\" id=\"cm-stage\">' + portadaHTML + indiceHTML + cantoHTML + '</main>' +\n      '<footer class=\"cm-bottom\">' +\n        '<button type=\"button\" class=\"cm-nav\" data-accion=\"anterior\" aria-label=\"Anterior\">' + icono('izq') + '<span class=\"cm-nav__texto\">Anterior</span></button>' +\n        '<div class=\"cm-bottom__centro\" id=\"cm-centro\" aria-live=\"polite\"></div>' +\n        '<button type=\"button\" class=\"cm-nav cm-nav--sig\" data-accion=\"siguiente\" aria-label=\"Siguiente\"><span class=\"cm-nav__texto\">Siguiente</span>' + icono('der') + '</button>' +\n      '</footer>';\n\n    var $ = function (sel) { return app.querySelector(sel); };\n    var vistaPortada = $('[data-vista=\"portada\"]');\n    var vistaIndice = $('[data-vista=\"indice\"]');\n    var vistaCanto = $('[data-vista=\"canto\"]');\n    var elMomento = $('#cm-momento'), elTitulo = $('#cm-titulo'), elTono = $('#cm-tono');\n    var elLetraWrap = $('#cm-letra-wrap'), elContador = $('#cm-contador'), elProgress = $('#cm-progress');\n    var elCentro = $('#cm-centro');\n    var btnPrev = $('[data-accion=\"anterior\"]'), btnNext = $('[data-accion=\"siguiente\"]');\n    var btnIndiceTop = $('.cm-top [data-accion=\"indice\"]');\n    var btnPantalla = $('[data-accion=\"pantalla\"]');\n    var idx = 0;             // índice del canto actual (0..total-1)\n    var vistaActual = 'portada';\n    var ultimaVista = 'portada';\n    var pilaCanto = 0;\n\n    // Fuente ajustable\n    var TAMANOS = [1.02, 1.12, 1.22, 1.34, 1.48, 1.64, 1.82, 2.0];\n    var nivelFuente = 2;\n    try {\n      var guardado = window.localStorage.getItem('cm_visor_fuente');\n      if (guardado != null && !isNaN(parseInt(guardado, 10))) nivelFuente = Math.max(0, Math.min(TAMANOS.length - 1, parseInt(guardado, 10)));\n    } catch (e) { /* almacenamiento no disponible */ }\n    function aplicarFuente() {\n      document.documentElement.style.setProperty('--cm-font', TAMANOS[nivelFuente] + 'rem');\n      try { window.localStorage.setItem('cm_visor_fuente', String(nivelFuente)); } catch (e) {}\n    }\n    aplicarFuente();\n\n    function pintarCanto(i) {\n      idx = Math.max(0, Math.min(total - 1, i));\n      var c = cantos[idx];\n      vistaCanto.classList.toggle('cm-slide--omitido', !!c.omitido);\n      elMomento.textContent = c.momentoNombre;\n      elTitulo.textContent = c.titulo;\n      if (c.tono) { elTono.textContent = c.tono; elTono.hidden = false; } else { elTono.hidden = true; }\n      elContador.textContent = 'Canto ' + c.n + ' de ' + total;\n      elProgress.style.width = (total ? ((idx + 1) / total * 100) : 0) + '%';\n      // Letra\n      elLetraWrap.innerHTML = '';\n      if (c.omitido) {\n        var omitido = document.createElement('div');\n        omitido.className = 'cm-slide__vacio';\n        omitido.innerHTML = icono('doc') + '<strong>Se omite en esta celebración</strong><p>' + escapar(c.nota || 'En esta celebración no se canta este momento del Ordinario.') + '</p>';\n        elLetraWrap.appendChild(omitido);\n      } else if (c.tieneLetra) {\n        var pre = document.createElement('div');\n        pre.className = 'cm-slide__letra';\n        pre.setAttribute('tabindex', '0');\n        pre.setAttribute('role', 'region');\n        pre.setAttribute('aria-label', 'Letra de ' + c.titulo);\n        pre.textContent = c.letra.replace(/\\r\\n/g, '\\n').trim();\n        elLetraWrap.appendChild(pre);\n        if (c.nota) {\n          var nota = document.createElement('p');\n          nota.className = 'cm-slide__nota';\n          nota.textContent = c.nota;\n          elLetraWrap.appendChild(nota);\n        }\n      } else {\n        var vacio = document.createElement('div');\n        vacio.className = 'cm-slide__vacio';\n        vacio.innerHTML = icono('doc') + '<strong>Letra no disponible</strong><p>La letra de «' + escapar(c.titulo) + '» todavía no está incorporada a este cancionero. Puedes consultarla en la Biblioteca del portal.</p>';\n        elLetraWrap.appendChild(vacio);\n      }\n      vistaCanto.scrollTop = 0;\n      var letraEl = elLetraWrap.querySelector('.cm-slide__letra');\n      if (letraEl) letraEl.scrollTop = 0;\n    }\n\n    function mostrar(vista) {\n      if (vista !== 'indice') ultimaVista = vista;\n      vistaActual = vista;\n      vistaPortada.hidden = vista !== 'portada';\n      vistaIndice.hidden = vista !== 'indice';\n      vistaCanto.hidden = vista !== 'canto';\n      if (vista === 'portada') {\n        vistaPortada.scrollTop = 0;\n        btnPrev.disabled = true;\n        btnNext.disabled = false;\n        btnNext.querySelector('.cm-nav__texto').textContent = total ? 'Índice' : 'Siguiente';\n        elCentro.innerHTML = 'Desliza o usa las flechas del teclado';\n      } else if (vista === 'indice') {\n        vistaIndice.scrollTop = 0;\n        btnPrev.disabled = false;\n        btnNext.disabled = !total;\n        btnNext.querySelector('.cm-nav__texto').textContent = total ? 'Comenzar' : 'Siguiente';\n        elCentro.innerHTML = total ? '<strong>' + total + '</strong> ' + (total === 1 ? 'canto' : 'cantos') + ' en la celebración' : 'Sin cantos todavía';\n      } else {\n        var c = cantos[idx];\n        btnPrev.disabled = false;\n        btnNext.disabled = false;\n        btnNext.querySelector('.cm-nav__texto').textContent = idx >= total - 1 ? 'Índice' : 'Siguiente';\n        elCentro.innerHTML = '<strong>' + (idx + 1) + '</strong> / ' + total;\n        if (c) pintarCanto(idx);\n      }\n      btnIndiceTop.setAttribute('aria-pressed', vista === 'indice' ? 'true' : 'false');\n      if (btnIndiceTop.querySelector('.cm-tool__etiqueta')) btnIndiceTop.querySelector('.cm-tool__etiqueta').textContent = vista === 'indice' ? 'Volver' : 'Índice';\n    }\n\n    function irAIndice() {\n      if (vistaActual === 'indice') { mostrar(ultimaVista === 'indice' ? 'portada' : ultimaVista); }\n      else { if (vistaActual === 'canto') pilaCanto = idx; mostrar('indice'); }\n    }\n    function siguiente() {\n      if (vistaActual === 'portada') { mostrar(total ? 'indice' : 'indice'); }\n      else if (vistaActual === 'indice') { if (total) mostrar('canto'); }\n      else if (idx < total - 1) { pintarCanto(idx + 1); mostrar('canto'); }\n      else { mostrar('indice'); }\n    }\n    function anterior() {\n      if (vistaActual === 'portada') return;\n      if (vistaActual === 'indice') { mostrar('portada'); return; }\n      if (idx > 0) { pintarCanto(idx - 1); mostrar('canto'); }\n      else { mostrar('indice'); }\n    }\n\n    // Delegación de clics\n    app.addEventListener('click', function (ev) {\n      var b = ev.target.closest('[data-accion], [data-ir]');\n      if (!b || !app.contains(b)) return;\n      var accion = b.getAttribute('data-accion');\n      if (accion === 'comenzar') { if (total) { pintarCanto(0); mostrar('canto'); } else mostrar('indice'); }\n      else if (accion === 'indice') irAIndice();\n      else if (accion === 'anterior') anterior();\n      else if (accion === 'siguiente') siguiente();\n      else if (accion === 'mas') { nivelFuente = Math.min(TAMANOS.length - 1, nivelFuente + 1); aplicarFuente(); }\n      else if (accion === 'menos') { nivelFuente = Math.max(0, nivelFuente - 1); aplicarFuente(); }\n      else if (accion === 'descargar') descargarHTMLActual();\n      else if (accion === 'pantalla') alternarPantalla();\n      else if (b.hasAttribute('data-ir')) { var n = parseInt(b.getAttribute('data-ir'), 10); if (!isNaN(n) && cantos[n]) { pintarCanto(n); mostrar('canto'); } }\n    });\n\n    // Pantalla completa\n    function obtenerElPantalla() {\n      return document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement || null;\n    }\n    function pedirPantalla(el) {\n      var fn = el.requestFullscreen || el.webkitRequestFullscreen || el.mozRequestFullScreen || el.msRequestFullscreen;\n      return fn ? fn.call(el) : null;\n    }\n    function salirPantalla() {\n      var fn = document.exitFullscreen || document.webkitExitFullscreen || document.mozCancelFullScreen || document.msExitFullscreen;\n      return fn ? fn.call(document) : null;\n    }\n    function soportaPantalla() {\n      var el = document.documentElement;\n      return !!(el.requestFullscreen || el.webkitRequestFullscreen || el.mozRequestFullScreen || el.msRequestFullscreen);\n    }\n    function alternarPantalla() {\n      if (!soportaPantalla()) { window.CM && window.CM.toast && window.CM.toast('Este navegador no permite pantalla completa.', 'info'); return; }\n      try {\n        if (obtenerElPantalla()) {\n          var s = salirPantalla();\n          if (s && typeof s.catch === 'function') s.catch(function () {});\n        } else {\n          var r = pedirPantalla(document.documentElement);\n          if (r && typeof r.catch === 'function') r.catch(function () {});\n        }\n      } catch (e) { /* bloqueado por el navegador */ }\n    }\n    function actualizarPantalla() {\n      var activa = !!obtenerElPantalla();\n      btnPantalla.setAttribute('aria-pressed', activa ? 'true' : 'false');\n      btnPantalla.setAttribute('aria-label', activa ? 'Salir de pantalla completa' : 'Pantalla completa');\n      btnPantalla.innerHTML = (activa ? icono('salir') : icono('pantalla')) + '<span class=\"cm-tool__etiqueta\">' + (activa ? 'Salir' : 'Pantalla completa') + '</span>';\n    }\n    if (!soportaPantalla()) { btnPantalla.hidden = true; }\n    else {\n      document.addEventListener('fullscreenchange', actualizarPantalla);\n      document.addEventListener('webkitfullscreenchange', actualizarPantalla);\n      document.addEventListener('mozfullscreenchange', actualizarPantalla);\n    }\n\n    // Teclado\n    document.addEventListener('keydown', function (ev) {\n      if (ev.defaultPrevented || ev.altKey || ev.ctrlKey || ev.metaKey) return;\n      var t = ev.target;\n      var enControl = t && t.closest && t.closest('button, a, input, select, textarea');\n      var k = ev.key;\n      if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !enControl)) { ev.preventDefault(); siguiente(); }\n      else if (k === 'ArrowLeft' || k === 'PageUp') { ev.preventDefault(); anterior(); }\n      else if (k === 'Home') { ev.preventDefault(); mostrar('portada'); }\n      else if (k === 'End') { ev.preventDefault(); if (total) { pintarCanto(total - 1); mostrar('canto'); } }\n      else if (k === 'i' || k === 'I') { ev.preventDefault(); irAIndice(); }\n      else if (k === '+' || k === '=') { nivelFuente = Math.min(TAMANOS.length - 1, nivelFuente + 1); aplicarFuente(); }\n      else if (k === '-' || k === '_') { nivelFuente = Math.max(0, nivelFuente - 1); aplicarFuente(); }\n      else if (k === 'f' || k === 'F') { ev.preventDefault(); alternarPantalla(); }\n    });\n\n    // Gesto táctil\n    var x0 = null, y0 = null, t0 = 0;\n    var escenario = $('#cm-stage');\n    escenario.addEventListener('touchstart', function (ev) {\n      if (ev.touches.length !== 1) { x0 = null; return; }\n      x0 = ev.touches[0].clientX; y0 = ev.touches[0].clientY; t0 = Date.now();\n    }, { passive: true });\n    escenario.addEventListener('touchend', function (ev) {\n      if (x0 == null || !ev.changedTouches || !ev.changedTouches.length) return;\n      var dx = ev.changedTouches[0].clientX - x0, dy = ev.changedTouches[0].clientY - y0, dt = Date.now() - t0;\n      x0 = null;\n      if (dt > 700) return;\n      if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.5) {\n        if (dx < 0) siguiente(); else anterior();\n      }\n    }, { passive: true });\n\n    mostrar('portada');\n  }\n\n  /* -----------------------------------------------------------------------\n     Montar el visor directamente en el documento actual (sin document.write)\n     ----------------------------------------------------------------------- */\n  function montar(esquema, catalogo) {\n    if (typeof document === 'undefined') return;\n    _origenMontado = { esquema: esquema, catalogo: catalogo };\n    var datos = prepararDatos(esquema, catalogo);\n    window.CM_CANCIONERO = datos;\n    document.title = datos.titulo + ' · Cancionero | Coro Magníficat';\n    var links = document.querySelectorAll('link[rel=\"stylesheet\"]');\n    for (var i = 0; i < links.length; i++) links[i].disabled = true;\n    var estilosPrevios = document.querySelectorAll('head style');\n    for (var j = 0; j < estilosPrevios.length; j++) estilosPrevios[j].remove();\n    var css = (typeof window !== 'undefined' && window.CM_PLANTILLA_CSS) || '';\n    if (css) {\n      var style = document.createElement('style');\n      style.textContent = css;\n      document.head.appendChild(style);\n    }\n    document.body.className = 'cm-visor';\n    document.body.setAttribute('data-color', datos.color || 'blanco');\n    document.body.innerHTML = '<div id=\"cm-app\" class=\"cm-app\"></div>';\n    iniciarVisor();\n  }\n\n  /* -----------------------------------------------------------------------\n     Registro público\n     ----------------------------------------------------------------------- */\n  if (typeof window !== 'undefined') {\n    window.CMPlantilla = window.CMPlantilla || {};\n    window.CMPlantilla.prepararDatos = prepararDatos;\n    window.CMPlantilla.construir = construir;\n    window.CMPlantilla.montar = montar;\n    window.CMPlantilla.version = '1.0';\n    if (window.CM_CANCIONERO && typeof document !== 'undefined') {\n      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciarVisor);\n      else iniciarVisor();\n    }\n  }\n})();\n";
  }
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

})();
