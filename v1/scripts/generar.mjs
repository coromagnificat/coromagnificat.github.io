#!/usr/bin/env node
/* ==========================================================================
   Coro Magníficat · generador de cancioneros
   --------------------------------------------------------------------------
   Uso:
       node scripts/generar.mjs

   Hace dos cosas:
     1. Construye js/plantilla-cancionero.js a partir de plantilla/cancionero.*
        (es la plantilla que usan el editor y el visor dinámico del navegador).
     2. Genera una página HTML autónoma en cancioneros/ por cada esquema
        integrado en datos/esquemas.js, más un índice en cancioneros/index.html.

   Para publicar un esquema nuevo: copia su JSON en datos/esquemas.js (o pide
   al administrador que lo integre) y vuelve a ejecutar este script.
   No requiere dependencias externas: solo Node.js 18 o superior.
   ========================================================================== */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ruta = (...partes) => path.join(RAIZ, ...partes);

function leer(rel) { return fs.readFileSync(ruta(rel), 'utf8'); }
function escribir(rel, contenido) { fs.mkdirSync(path.dirname(ruta(rel)), { recursive: true }); fs.writeFileSync(ruta(rel), contenido, 'utf8'); }
function escaparHTML(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* --------------------------------------------------------------------------
   1. Cargar datos (los archivos de datos son JS que asignan window.CM_*)
   -------------------------------------------------------------------------- */
function cargarDatos(rel) {
  const codigo = leer(rel);
  const sandbox = { window: {} };
  vm.runInNewContext(codigo, sandbox, { filename: rel });
  return sandbox.window;
}

const datos = cargarDatos('datos/catalogo.js');
Object.assign(datos, cargarDatos('datos/momentos.js'));
Object.assign(datos, cargarDatos('datos/esquemas.js'));
const catalogo = datos.CM_CATALOGO || [];
const esquemas = datos.CM_ESQUEMAS || [];
if (!Array.isArray(catalogo) || !catalogo.length) throw new Error('No se encontró datos/catalogo.js (CM_CATALOGO).');
if (!Array.isArray(esquemas) || !esquemas.length) throw new Error('No se encontró datos/esquemas.js (CM_ESQUEMAS).');

/* --------------------------------------------------------------------------
   2. Construir js/plantilla-cancionero.js
   -------------------------------------------------------------------------- */
const cssPlantilla = leer('plantilla/cancionero.css');
const htmlPlantilla = leer('plantilla/cancionero.html');
const jsPlantilla = leer('plantilla/cancionero.js');

const plantillaNavegador = `/* Generado por scripts/generar.mjs a partir de plantilla/cancionero.*
   No editar a mano: vuelve a ejecutar "node scripts/generar.mjs".
   Expone window.CMPlantilla.construir(esquema, catalogo) -> HTML autónomo. */
(function () {
  if (typeof window !== 'undefined') {
    window.CM_PLANTILLA_CSS = ${JSON.stringify(cssPlantilla)};
    window.CM_PLANTILLA_HTML = ${JSON.stringify(htmlPlantilla)};
    window.CM_PLANTILLA_JS = ${JSON.stringify(jsPlantilla)};
  }
  ${jsPlantilla}
})();
`;
escribir('js/plantilla-cancionero.js', plantillaNavegador);

// Cargar la plantilla recién generada en un entorno aislado para generar las páginas estáticas
const sandboxPlantilla = { window: {} };
vm.runInNewContext(plantillaNavegador, sandboxPlantilla, { filename: 'js/plantilla-cancionero.js' });
const CMPlantilla = sandboxPlantilla.window.CMPlantilla;
if (!CMPlantilla || typeof CMPlantilla.construir !== 'function') throw new Error('La plantilla no expone construir().');

/* --------------------------------------------------------------------------
   3. Generar cancioneros estáticos
   -------------------------------------------------------------------------- */
const dirCancioneros = ruta('cancioneros');
fs.mkdirSync(dirCancioneros, { recursive: true });

const generados = [];
for (const esquema of esquemas) {
  const nombreArchivo = `${esquema.slug || esquema.id}.html`;
  const html = CMPlantilla.construir(esquema, catalogo);
  const datosResueltos = CMPlantilla.prepararDatos(esquema, catalogo);
  escribir(path.join('cancioneros', nombreArchivo), html);
  generados.push({ esquema, nombreArchivo, total: datosResueltos.total });
}

// Limpiar páginas antiguas que ya no correspondan a ningún esquema (solo en cancioneros/)
const nombresVigentes = new Set([...generados.map(g => g.nombreArchivo), 'index.html']);
for (const archivo of fs.readdirSync(dirCancioneros)) {
  if (archivo.endsWith('.html') && !nombresVigentes.has(archivo)) {
    fs.unlinkSync(path.join(dirCancioneros, archivo));
    console.log('  · eliminado cancionero obsoleto:', archivo);
  }
}

/* --------------------------------------------------------------------------
   4. Índice estático de cancioneros/
   -------------------------------------------------------------------------- */
function filaIndice({ esquema, nombreArchivo, total }) {
  const estado = esquema.estado === 'publicado' ? 'Publicado' : 'Borrador';
  const fecha = (esquema.fecha || '').split('-').reverse().join('/');
  return `        <li>
          <a href="${escaparHTML(nombreArchivo)}">${escaparHTML(esquema.titulo)}</a>
          <span class="meta">${escaparHTML(fecha)} · ${escaparHTML(esquema.tiempo || '')} · ${total} ${total === 1 ? 'canto' : 'cantos'} · ${estado}</span>
        </li>`;
}

const indiceEstatico = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Cancioneros generados · Coro Magníficat</title>
  <style>
    body { margin: 0; background: #f6f1e7; color: #1f2933; font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; line-height: 1.55; }
    main { width: min(820px, 100% - 2rem); margin: 2rem auto 4rem; }
    h1 { font-family: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif; color: #14263f; font-size: 2rem; margin: 0 0 .3rem; }
    p.lead { color: #52606d; margin: 0 0 1.4rem; }
    .aviso { background: #fffdf8; border: 1px solid #e2d9c8; border-left: 4px solid #c4a35a; border-radius: 9px; padding: .85rem 1rem; font-size: .92rem; margin-bottom: 1.4rem; }
    ul { list-style: none; padding: 0; margin: 0; display: grid; gap: .6rem; }
    li { background: #fffdf8; border: 1px solid #e2d9c8; border-radius: 11px; padding: .8rem 1rem; }
    a { color: #1d3557; font-weight: 650; text-decoration-thickness: 1px; text-underline-offset: .16em; }
    .meta { display: block; color: #52606d; font-size: .85rem; margin-top: .15rem; }
    .volver { display: inline-block; margin-top: 1.6rem; }
  </style>
</head>
<body>
  <main>
    <h1>Cancioneros generados</h1>
    <p class="lead">Versiones autónomas de cada celebración: cada archivo incluye sus estilos, su visor y todas las letras. Se pueden abrir sin conexión, compartir por mensajería o guardar en el teléfono.</p>
    <p class="aviso">La forma recomendada de consultar el cancionero de la próxima misa es la página principal del portal. Esta carpeta conserva una copia estática de cada esquema integrado, generada por <code>scripts/generar.mjs</code>.</p>
    <ul>
${generados.map(filaIndice).join('\n')}
    </ul>
    <a class="volver" href="../index.html">← Volver al portal</a>
  </main>
</body>
</html>
`;
escribir('cancioneros/index.html', indiceEstatico);

console.log(`Plantilla generada: js/plantilla-cancionero.js (${(plantillaNavegador.length / 1024).toFixed(1)} KB)`);
console.log(`Cancioneros estáticos generados: ${generados.length}`);
for (const g of generados) console.log(`  · cancioneros/${g.nombreArchivo} — ${g.esquema.titulo} (${g.total} cantos)`);
console.log('Listo.');
