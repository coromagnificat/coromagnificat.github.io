# Coro Magníficat · Portal del Cancionero

Este es el repositorio del nuevo portal del Coro Magníficat. El sistema ha sido diseñado para ser **100% estático**, sin dependencias externas (CDN), permitiendo su uso completo en modo offline (abriendo archivos localmente con `file://`).

## 📂 Estructura del Proyecto

- `index.html`: Página de inicio con la próxima misa, últimos esquemas y acceso rápido.
- `editor.html`: Asistente de 3 pasos para crear, editar y compartir esquemas de cantos.
- `cancionero.html`: Visor dinámico para consultar un esquema mediante su ID en la URL (`?id=...`).
- `cancioneros.html`: Gestión de todos los cancioneros (próximos, locales y el historial del coro).
- `biblioteca.html`: Buscador completo de la base de datos de cantos con letras íntegras.
- `esquema.html`: Ficha de solo lectura de una celebración.
- `guia.html`: Manual de uso, normas litúrgicas y guía de publicación.
- `datos/`: Archivos JavaScript con los datos maestros (`catalogo.js`, `esquemas.js`, `momentos.js`).
- `js/`: Lógica principal del portal y la plantilla del cancionero.
- `css/`: Estilos globales del portal.
- `plantilla/`: Archivos base que se utilizan para generar los cancioneros estáticos.
- `scripts/`: Utilidades para la generación de contenido (Node.js).
- `cancioneros/`: Carpeta de salida con los cancioneros HTML autónomos generados.
- `archivo/`: Copia de seguridad del portal anterior para consulta y recuperación.

## 🚀 Flujo de Trabajo

### 1. Para el Coro (Uso Diario)

- **Consultar la próxima misa:** Entra en `index.html` y abre el cancionero de la próxima celebración.
- **Crear un esquema nuevo:**
  1. Entra en `editor.html`.
  2. Sigue los 3 pasos: Datos $\to$ Cantos $\to$ Revisión.
  3. Pulsa **"Guardar borrador"** para tenerlo en tu navegador, o **"Publicar en este navegador"** para que aparezca en tus esquemas locales.
  4. Para compartirlo con otros miembros, pulsa **"Descargar cancionero (HTML)"** y envía el archivo por WhatsApp/correo. Ellos podrán abrirlo directamente.
- **Añadir cantos propios:** En la `biblioteca.html`, puedes añadir cantos con su letra completa. Estos se guardarán en tu navegador y estarán disponibles para usarlos en el editor.

### 2. Para el Administrador (Publicación Permanente)

Para que un esquema sea visible para todo el coro desde el portal principal, debe integrarse en los datos maestros:

1. **Descargar el esquema:** Desde el editor o la ficha de un esquema, descarga el archivo **JSON**.
2. **Integrar en el catálogo:**
   - Abre `datos/esquemas.js`.
   - Añade el objeto JSON al final del array `window.CM_ESQUEMAS`.
   - Asegúrate de que el `id` y el `slug` sean únicos.
3. **Regenerar el portal:**
   Desde la raíz del proyecto, ejecuta en la terminal:
   ```bash
   node scripts/generar.mjs 
   ```
   Esto actualizará la plantilla del cancionero (`js/plantilla-cancionero.js`) y generará nuevas páginas estáticas en la carpeta `cancioneros/`.
4. **Subir los cambios:** Sube a tu servidor los archivos actualizados de `datos/`, `js/` y la carpeta `cancioneros/`.

## ⚖️ Normas Litúrgicas Integradas

El sistema incluye avisos automáticos para respetar la liturgia:
- **Cuaresma:** Avisos para omitir el Gloria y no cantar el Aleluya.
- **Colores:** Sugerencias automáticas de color según la fecha.
- **Sobriedad:** El diseño y la exportación están pensados para ser limpios, elegantes y sin distractores (sin emojis, tipografía clara, modo lectura).

## 🛠️ Requisitos Técnicos

- **Navegador:** Cualquier navegador moderno (Chrome, Firefox, Safari, Edge). Funciona perfectamente en móviles.
- **Entorno de desarrollo (solo para administración):** Node.js 18 o superior para ejecutar el generador de archivos.

---
*Desarrollado para el Coro Magníficat · Parroquia Nuestra Señora de Guadalupe, Campo Claro.*
