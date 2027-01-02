#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Coro Magníficat · Actualizador del portal (GUI en Tkinter)
---------------------------------------------------------
Permite importar archivos JSON exportados desde el propio portal (esquemas
individuales, listas de esquemas, cantos individuales, listas de cantos o
paquetes combinados), fusionarlos de forma segura en datos/esquemas.js y
datos/catalogo.js, y ejecutar opcionalmente "node scripts/generar.mjs" para
regenerar las páginas estáticas en cancioneros/ y que Git detecte los cambios.

No requiere dependencias externas: solo Python 3 estándar (tkinter).
"""

import json
import os
import re
import shutil
import subprocess
import sys
import tkinter as tk
from datetime import datetime
from pathlib import Path
from tkinter import filedialog, messagebox, scrolledtext, ttk


# ---------------------------------------------------------------------------
# Lectura y escritura segura de archivos datos/*.js (formato window.CM_*)
# ---------------------------------------------------------------------------

def extraer_arreglo_js(contenido: str, variable: str):
    """Extrae el JSON asignado a window.<variable> = [...];"""
    patron = rf"window\.{re.escape(variable)}\s*=\s*(\[.*\])\s*;?\s*$"
    coincidencia = re.search(patron, contenido, flags=re.DOTALL)
    if not coincidencia:
        raise ValueError(
            f"No se encontró el arreglo 'window.{variable} = [...]' en el archivo."
        )
    texto_json = coincidencia.group(1).strip()
    return json.loads(texto_json)


def leer_datos_js(ruta: Path, variable: str):
    if not ruta.exists():
        raise FileNotFoundError(f"No existe el archivo: {ruta}")
    contenido = ruta.read_text(encoding="utf-8")
    datos = extraer_arreglo_js(contenido, variable)
    if not isinstance(datos, list):
        raise ValueError(f"window.{variable} debe ser una lista.")
    return datos


def crear_respaldo(ruta: Path, carpeta_respaldos: Path) -> Path:
    carpeta_respaldos.mkdir(parents=True, exist_ok=True)
    marca = datetime.now().strftime("%Y%m%d_%H%M%S")
    destino = carpeta_respaldos / f"{ruta.stem}_{marca}{ruta.suffix}"
    shutil.copy2(ruta, destino)
    return destino


def escribir_datos_js(ruta: Path, variable: str, datos: list, encabezado: str):
    texto_json = json.dumps(datos, ensure_ascii=False, indent=1)
    salida = f"{encabezado}\nwindow.{variable} = {texto_json};\n"
    ruta.write_text(salida, encoding="utf-8")


# ---------------------------------------------------------------------------
# Detección y clasificación automática de contenido JSON
# ---------------------------------------------------------------------------

def es_esquema(obj) -> bool:
    if not isinstance(obj, dict):
        return False
    return "momentos" in obj and isinstance(obj.get("momentos"), dict) and bool(obj.get("id") or obj.get("titulo"))


def es_canto(obj) -> bool:
    if not isinstance(obj, dict):
        return False
    if "momentos" in obj and isinstance(obj.get("momentos"), dict):
        return False
    return bool(obj.get("id") or obj.get("titulo")) and (
        "letra" in obj or "tono" in obj or "seccion" in obj or "fuentes" in obj
    )


def extraer_esquemas_y_cantos(payload):
    """
    Soporta los siguientes formatos JSON exportados desde el portal:
      - Un único esquema (objeto con 'momentos' dict).
      - Un único canto (objeto con 'letra'/'tono'/'seccion').
      - Una lista de esquemas y/o cantos.
      - Un objeto contenedor con claves como 'esquema', 'esquemas', 'canto',
        'cantos', 'catalogo', 'CM_ESQUEMAS', 'CM_CATALOGO'.
    """
    esquemas = []
    cantos = []

    def procesar(item):
        if isinstance(item, list):
            for el in item:
                procesar(el)
        elif isinstance(item, dict):
            # Revisar claves contenedoras conocidas
            encontro_contenedor = False
            for clave_esq in ("esquemas", "CM_ESQUEMAS", "esquema"):
                if clave_esq in item:
                    encontro_contenedor = True
                    procesar(item[clave_esq])
            for clave_cat in ("cantos", "catalogo", "CM_CATALOGO", "canto"):
                if clave_cat in item:
                    encontro_contenedor = True
                    procesar(item[clave_cat])
            if encontro_contenedor:
                return
            if es_esquema(item):
                esquemas.append(item)
            elif es_canto(item):
                cantos.append(item)

    procesar(payload)
    return esquemas, cantos


def generar_slug_id(texto: str) -> str:
    s = str(texto or "").lower().strip()
    reemplazos = {
        "á": "a", "é": "e", "í": "i", "ó": "o", "ú": "u", "ü": "u", "ñ": "n"
    }
    for k, v in reemplazos.items():
        s = s.replace(k, v)
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return s or f"item-{datetime.now().strftime('%Y%m%d%H%M%S')}"


def normalizar_esquema(esq: dict) -> dict:
    copia = dict(esq)
    if not copia.get("id"):
        fecha = copia.get("fecha", "")
        base = f"{fecha}-{copia.get('titulo', 'esquema')}" if fecha else copia.get("titulo", "esquema")
        copia["id"] = generar_slug_id(base)
    if not copia.get("slug"):
        fecha = copia.get("fecha", "")
        base = f"{copia.get('titulo', 'esquema')}-{fecha}" if fecha else copia["id"]
        copia["slug"] = generar_slug_id(base)
    return copia


def normalizar_canto(canto: dict) -> dict:
    copia = dict(canto)
    if not copia.get("id"):
        copia["id"] = generar_slug_id(copia.get("titulo", "canto"))
    return copia


def fusionar_lista(actuales: list, nuevos: list, reemplazar_existentes: bool, insertar_al_inicio: bool = False):
    """
    Fusiona registros por 'id'. Devuelve (lista_resultante, agregados, actualizados, omitidos).
    """
    indice = {str(item.get("id")): i for i, item in enumerate(actuales) if item.get("id")}
    resultado = list(actuales)
    agregados = 0
    actualizados = 0
    omitidos = 0
    nuevos_para_inicio = []

    for item in nuevos:
        item_id = str(item.get("id"))
        if item_id in indice:
            if reemplazar_existentes:
                resultado[indice[item_id]] = item
                actualizados += 1
            else:
                omitidos += 1
        else:
            if insertar_al_inicio:
                nuevos_para_inicio.append(item)
            else:
                indice[item_id] = len(resultado)
                resultado.append(item)
            agregados += 1

    if nuevos_para_inicio:
        resultado = nuevos_para_inicio + resultado

    return resultado, agregados, actualizados, omitidos


# ---------------------------------------------------------------------------
# Interfaz gráfica (Tkinter)
# ---------------------------------------------------------------------------

class ActualizadorPortalApp:
    def __init__(self, root: tk.Tk):
        self.root = root
        self.root.title("Coro Magníficat · Actualizador del portal")
        self.root.geometry("760x620")
        self.root.minsize(680, 540)
        self.root.configure(bg="#ffffff")

        # Detectar carpeta raíz del portal (directorio actual o padre del script)
        posible_raiz = Path(__file__).resolve().parent
        if not (posible_raiz / "datos" / "esquemas.js").exists():
            posible_raiz = Path.cwd()
        self.var_raiz = tk.StringVar(value=str(posible_raiz))
        self.var_reemplazar = tk.BooleanVar(value=True)
        self.var_respaldo = tk.BooleanVar(value=True)
        self.var_ejecutar_generar = tk.BooleanVar(value=True)
        self.archivos_json = []

        self._construir_estilos()
        self._construir_ui()

    def _construir_estilos(self):
        estilo = ttk.Style()
        try:
            estilo.theme_use("clam")
        except tk.TclError:
            pass
        estilo.configure("TFrame", background="#ffffff")
        estilo.configure("TLabelframe", background="#ffffff", foreground="#2b3a4a")
        estilo.configure("TLabelframe.Label", background="#ffffff", foreground="#2b3a4a", font=("Sans", 10, "bold"))
        estilo.configure("TLabel", background="#ffffff", foreground="#2c3e50", font=("Sans", 9))
        estilo.configure("TCheckbutton", background="#ffffff", foreground="#2c3e50", font=("Sans", 9))
        estilo.configure("TButton", font=("Sans", 9))
        estilo.configure("Accent.TButton", font=("Sans", 10, "bold"))

    def _construir_ui(self):
        contenedor = ttk.Frame(self.root, padding=14)
        contenedor.pack(fill=tk.BOTH, expand=True)

        # Encabezado
        titulo = tk.Label(
            contenedor,
            text="Actualizador del portal del cancionero",
            bg="#ffffff",
            fg="#1f3a52",
            font=("Sans", 14, "bold"),
            anchor="w",
        )
        titulo.pack(fill=tk.X)

        subtitulo = tk.Label(
            contenedor,
            text="Integra nuevos esquemas y cantos exportados en JSON dentro de datos/*.js y regenera cancioneros/ para Git.",
            bg="#ffffff",
            fg="#5a6b7c",
            font=("Sans", 9),
            anchor="w",
        )
        subtitulo.pack(fill=tk.X, pady=(2, 10))

        # 1. Carpeta raíz del portal
        marco_raiz = ttk.LabelFrame(contenedor, text="1. Carpeta raíz del repositorio del portal", padding=10)
        marco_raiz.pack(fill=tk.X, pady=(0, 8))

        fila_raiz = ttk.Frame(marco_raiz)
        fila_raiz.pack(fill=tk.X)
        entrada_raiz = ttk.Entry(fila_raiz, textvariable=self.var_raiz)
        entrada_raiz.pack(side=tk.LEFT, fill=tk.X, expand=True, padx=(0, 8))
        ttk.Button(fila_raiz, text="Examinar...", command=self.seleccionar_raiz).pack(side=tk.RIGHT)

        # 2. Archivos JSON a incorporar
        marco_json = ttk.LabelFrame(contenedor, text="2. Archivos JSON exportados desde el portal", padding=10)
        marco_json.pack(fill=tk.X, pady=(0, 8))

        botones_json = ttk.Frame(marco_json)
        botones_json.pack(fill=tk.X, pady=(0, 6))
        ttk.Button(botones_json, text="Agregar archivo(s) JSON...", command=self.agregar_archivos_json).pack(side=tk.LEFT, padx=(0, 6))
        ttk.Button(botones_json, text="Quitar seleccionado", command=self.quitar_json).pack(side=tk.LEFT, padx=(0, 6))
        ttk.Button(botones_json, text="Limpiar lista", command=self.limpiar_json).pack(side=tk.LEFT)

        self.lista_json = tk.Listbox(
            marco_json,
            height=4,
            bg="#f4f8fb",
            fg="#1f2d3d",
            selectbackground="#cde4f7",
            selectforeground="#1f2d3d",
            relief=tk.SOLID,
            borderwidth=1,
        )
        self.lista_json.pack(fill=tk.X)

        # 3. Opciones
        marco_opciones = ttk.LabelFrame(contenedor, text="3. Opciones de actualización", padding=10)
        marco_opciones.pack(fill=tk.X, pady=(0, 8))

        ttk.Checkbutton(
            marco_opciones,
            text="Reemplazar esquemas o cantos existentes si coincide el id",
            variable=self.var_reemplazar,
        ).pack(anchor="w")
        ttk.Checkbutton(
            marco_opciones,
            text="Crear respaldo automático en datos/respaldos/ antes de escribir",
            variable=self.var_respaldo,
        ).pack(anchor="w", pady=(2, 0))
        ttk.Checkbutton(
            marco_opciones,
            text="Ejecutar 'node scripts/generar.mjs' al finalizar para regenerar cancioneros/",
            variable=self.var_ejecutar_generar,
        ).pack(anchor="w", pady=(2, 0))

        # Botones principales
        fila_acciones = ttk.Frame(contenedor)
        fila_acciones.pack(fill=tk.X, pady=(4, 8))
        ttk.Button(fila_acciones, text="Previsualizar cambios", command=self.previsualizar).pack(side=tk.LEFT, padx=(0, 8))
        ttk.Button(
            fila_acciones,
            text="Actualizar portal",
            style="Accent.TButton",
            command=self.actualizar_portal,
        ).pack(side=tk.LEFT, padx=(0, 8))
        ttk.Button(fila_acciones, text="Ver git status", command=self.ver_git_status).pack(side=tk.RIGHT)

        # Registro de salida
        marco_log = ttk.LabelFrame(contenedor, text="Registro de actividad", padding=8)
        marco_log.pack(fill=tk.BOTH, expand=True)

        self.texto_log = scrolledtext.ScrolledText(
            marco_log,
            height=10,
            bg="#f8fafc",
            fg="#1f2d3d",
            font=("Monospace", 9),
            relief=tk.SOLID,
            borderwidth=1,
            state=tk.DISABLED,
        )
        self.texto_log.pack(fill=tk.BOTH, expand=True)

    # ------------------------------------------------------------------
    # Utilidades de interfaz
    # ------------------------------------------------------------------

    def log(self, mensaje: str):
        self.texto_log.configure(state=tk.NORMAL)
        self.texto_log.insert(tk.END, mensaje + "\n")
        self.texto_log.see(tk.END)
        self.texto_log.configure(state=tk.DISABLED)
        self.root.update_idletasks()

    def limpiar_log(self):
        self.texto_log.configure(state=tk.NORMAL)
        self.texto_log.delete("1.0", tk.END)
        self.texto_log.configure(state=tk.DISABLED)

    def seleccionar_raiz(self):
        carpeta = filedialog.askdirectory(title="Selecciona la carpeta raíz del portal")
        if carpeta:
            self.var_raiz.set(carpeta)

    def agregar_archivos_json(self):
        rutas = filedialog.askopenfilenames(
            title="Selecciona archivo(s) JSON del portal",
            filetypes=[("Archivos JSON", "*.json"), ("Todos los archivos", "*.*")],
        )
        for r in rutas:
            if r not in self.archivos_json:
                self.archivos_json.append(r)
                self.lista_json.insert(tk.END, r)

    def quitar_json(self):
        sel = list(self.lista_json.curselection())
        for idx in reversed(sel):
            self.lista_json.delete(idx)
            del self.archivos_json[idx]

    def limpiar_json(self):
        self.lista_json.delete(0, tk.END)
        self.archivos_json.clear()

    def _validar_raiz(self):
        raiz = Path(self.var_raiz.get().strip())
        if not (raiz / "datos" / "esquemas.js").exists() or not (raiz / "datos" / "catalogo.js").exists():
            messagebox.showerror(
                "Carpeta inválida",
                "La carpeta seleccionada no contiene datos/esquemas.js y datos/catalogo.js.",
            )
            return None
        return raiz

    def _cargar_json_seleccionados(self):
        esquemas_tot = []
        cantos_tot = []
        for ruta_str in self.archivos_json:
            ruta = Path(ruta_str)
            contenido = ruta.read_text(encoding="utf-8")
            payload = json.loads(contenido)
            esqs, cants = extraer_esquemas_y_cantos(payload)
            esquemas_tot.extend(normalizar_esquema(e) for e in esqs)
            cantos_tot.extend(normalizar_canto(c) for c in cants)
            self.log(f"Leído: {ruta.name} -> {len(esqs)} esquema(s), {len(cants)} canto(s)")
        return esquemas_tot, cantos_tot

    # ------------------------------------------------------------------
    # Acciones principales
    # ------------------------------------------------------------------

    def previsualizar(self):
        self.limpiar_log()
        raiz = self._validar_raiz()
        if not raiz:
            return
        if not self.archivos_json:
            messagebox.showinfo("Sin archivos", "Agrega al menos un archivo JSON.")
            return

        try:
            esqs_nuevos, cants_nuevos = self._cargar_json_seleccionados()
            esqs_act = leer_datos_js(raiz / "datos" / "esquemas.js", "CM_ESQUEMAS")
            cants_act = leer_datos_js(raiz / "datos" / "catalogo.js", "CM_CATALOGO")
        except Exception as exc:
            self.log(f"Error: {exc}")
            messagebox.showerror("Error al leer archivos", str(exc))
            return

        _, e_add, e_upd, e_skip = fusionar_lista(esqs_act, esqs_nuevos, self.var_reemplazar.get(), insertar_al_inicio=True)
        _, c_add, c_upd, c_skip = fusionar_lista(cants_act, cants_nuevos, self.var_reemplazar.get(), insertar_al_inicio=False)

        self.log("")
        self.log("=== Vista previa (sin modificar archivos) ===")
        self.log(f"Esquemas -> nuevos: {e_add}, actualizados: {e_upd}, omitidos: {e_skip}")
        for e in esqs_nuevos:
            self.log(f"  - [{e.get('id')}] {e.get('titulo', 'Sin título')} ({e.get('fecha', 'sin fecha')})")
        self.log(f"Cantos   -> nuevos: {c_add}, actualizados: {c_upd}, omitidos: {c_skip}")
        for c in cants_nuevos[:20]:
            self.log(f"  - [{c.get('id')}] {c.get('titulo', 'Sin título')} ({c.get('tono', '')})")
        if len(cants_nuevos) > 20:
            self.log(f"  ... y {len(cants_nuevos) - 20} canto(s) más.")

    def actualizar_portal(self):
        self.limpiar_log()
        raiz = self._validar_raiz()
        if not raiz:
            return
        if not self.archivos_json:
            messagebox.showinfo("Sin archivos", "Agrega al menos un archivo JSON.")
            return

        ruta_esq = raiz / "datos" / "esquemas.js"
        ruta_cat = raiz / "datos" / "catalogo.js"
        carpeta_respaldos = raiz / "datos" / "respaldos"

        try:
            esqs_nuevos, cants_nuevos = self._cargar_json_seleccionados()
            if not esqs_nuevos and not cants_nuevos:
                messagebox.showwarning(
                    "Sin registros",
                    "No se reconocieron esquemas ni cantos válidos dentro de los JSON seleccionados.",
                )
                return

            esqs_act = leer_datos_js(ruta_esq, "CM_ESQUEMAS")
            cants_act = leer_datos_js(ruta_cat, "CM_CATALOGO")

            esqs_final, e_add, e_upd, e_skip = fusionar_lista(
                esqs_act, esqs_nuevos, self.var_reemplazar.get(), insertar_al_inicio=True
            )
            esqs_final.sort(key=lambda x: str(x.get("fecha", "")), reverse=True)
            cants_final, c_add, c_upd, c_skip = fusionar_lista(
                cants_act, cants_nuevos, self.var_reemplazar.get(), insertar_al_inicio=False
            )

            encabezado = "/* Actualizado por actualizar_portal.py (Coro Magníficat). */"

            if e_add or e_upd:
                if self.var_respaldo.get():
                    resp = crear_respaldo(ruta_esq, carpeta_respaldos)
                    self.log(f"Respaldo creado: {resp.relative_to(raiz)}")
                escribir_datos_js(ruta_esq, "CM_ESQUEMAS", esqs_final, encabezado)
                self.log(f"datos/esquemas.js actualizado -> nuevos: {e_add}, actualizados: {e_upd}, omitidos: {e_skip}")
            else:
                self.log(f"datos/esquemas.js sin cambios (omitidos: {e_skip})")

            if c_add or c_upd:
                if self.var_respaldo.get():
                    resp = crear_respaldo(ruta_cat, carpeta_respaldos)
                    self.log(f"Respaldo creado: {resp.relative_to(raiz)}")
                escribir_datos_js(ruta_cat, "CM_CATALOGO", cants_final, encabezado)
                self.log(f"datos/catalogo.js actualizado -> nuevos: {c_add}, actualizados: {c_upd}, omitidos: {c_skip}")
            else:
                self.log(f"datos/catalogo.js sin cambios (omitidos: {c_skip})")

            if self.var_ejecutar_generar.get():
                script_generar = raiz / "scripts" / "generar.mjs"
                if script_generar.exists():
                    self.log("\nEjecutando: node scripts/generar.mjs ...")
                    proc = subprocess.run(
                        ["node", str(script_generar)],
                        cwd=str(raiz),
                        capture_output=True,
                        text=True,
                    )
                    if proc.stdout.strip():
                        self.log(proc.stdout.strip())
                    if proc.stderr.strip():
                        self.log(proc.stderr.strip())
                    if proc.returncode != 0:
                        self.log(f"Advertencia: generar.mjs salió con código {proc.returncode}.")
                else:
                    self.log("No se encontró scripts/generar.mjs; se omitió la regeneración HTML.")

            self.log("\nActualización completada.")
            messagebox.showinfo(
                "Actualización completada",
                f"Esquemas: +{e_add} nuevos, {e_upd} actualizados.\n"
                f"Cantos: +{c_add} nuevos, {c_upd} actualizados.\n\n"
                "Usa 'Ver git status' para confirmar los cambios detectados por Git.",
            )
        except Exception as exc:
            self.log(f"Error: {exc}")
            messagebox.showerror("Error al actualizar", str(exc))

    def ver_git_status(self):
        raiz = self._validar_raiz()
        if not raiz:
            return
        self.log("\n=== git status --short ===")
        try:
            proc = subprocess.run(
                ["git", "status", "--short"],
                cwd=str(raiz),
                capture_output=True,
                text=True,
            )
            salida = proc.stdout.strip() or proc.stderr.strip() or "(Sin cambios pendientes en Git)"
            self.log(salida)
        except FileNotFoundError:
            self.log("No se encontró el comando 'git' en el sistema.")


def main():
    root = tk.Tk()
    ActualizadorPortalApp(root)
    root.mainloop()


if __name__ == "__main__":
    main()
