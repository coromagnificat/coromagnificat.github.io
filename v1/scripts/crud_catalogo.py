#!/usr/bin/env python3
"""GUI CRUD para catalogo.js compatible con window.CM_CATALOGO, CM_ESQUEMAS y CM_MOMENTOS."""

from __future__ import annotations

import json
import re
import shutil
import tempfile
import tkinter as tk
import unicodedata
import sys
from pathlib import Path
from tkinter import filedialog, messagebox, ttk

CATALOGO_HEADER = "/* Generado por scripts/preparar-datos (no editar a mano). */\nwindow.CM_CATALOGO = "
ESQUEMAS_HEADER = "/* Generado por scripts/preparar-datos (no editar a mano). */\nwindow.CM_ESQUEMAS = "

DEFAULT_MOMENTOS = [
    ("entrada", "Entrada"),
    ("penitencial", "Penitencial"),
    ("gloria", "Gloria"),
    ("aclamacion", "Aclamación"),
    ("ofertorio", "Ofertorio"),
    ("santo", "Santo"),
    ("padre_nuestro", "Padre Nuestro"),
    ("paz", "Paz"),
    ("cordero", "Cordero"),
    ("comunion", "Comunión"),
    ("salida", "Salida"),
    ("especial", "Otros"),
]

CANTO_KEYS = [
    "id",
    "titulo",
    "seccion",
    "momentos",
    "tono",
    "letra",
    "fuentes",
    "autor",
    "tema",
]


def slugify(text: str) -> str:
    text = unicodedata.normalize("NFKD", text)
    text = "".join(ch for ch in text if not unicodedata.combining(ch))
    text = text.lower()
    text = re.sub(r"[^a-z0-9]+", "-", text)
    return text.strip("-")


def extract_js_array(raw_text: str, var_name: str) -> list[dict]:
    pattern = rf"window\.{re.escape(var_name)}\s*=\s*"
    match = re.search(pattern, raw_text)
    if not match:
        raise ValueError(f"No se encontró 'window.{var_name} =' en el archivo.")

    start = raw_text.find("[", match.end())
    if start == -1:
        raise ValueError(f"No se encontró el inicio del arreglo JSON para {var_name}.")

    depth = 0
    in_string = False
    escape = False
    end = -1

    for i in range(start, len(raw_text)):
        ch = raw_text[i]
        if in_string:
            if escape:
                escape = False
            elif ch == "\\":
                escape = True
            elif ch == '"':
                in_string = False
        else:
            if ch == '"':
                in_string = True
            elif ch == "[":
                depth += 1
            elif ch == "]":
                depth -= 1
                if depth == 0:
                    end = i + 1
                    break

    if end == -1:
        raise ValueError(f"No se pudo cerrar el arreglo JSON para {var_name}.")

    payload = raw_text[start:end]
    data = json.loads(payload)
    if not isinstance(data, list):
        raise ValueError(f"El contenido de {var_name} no es una lista.")
    return data


def atomic_write_js(path: Path, header: str, data: list[dict], make_backup: bool = True) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    if make_backup and path.exists():
        shutil.copy2(path, path.with_suffix(path.suffix + ".bak"))

    body = json.dumps(data, ensure_ascii=False, indent=1)
    content = f"{header}{body};\n"

    fd, tmp_name = tempfile.mkstemp(dir=str(path.parent), prefix=".tmp_", suffix=".js")
    tmp_path = Path(tmp_name)
    try:
        with open(fd, "w", encoding="utf-8", newline="\n") as f:
            f.write(content)
        tmp_path.replace(path)
    except Exception:
        if tmp_path.exists():
            tmp_path.unlink(missing_ok=True)
        raise


def normalize_canto(canto: dict) -> dict:
    momentos = canto.get("momentos", [])
    if isinstance(momentos, str):
        momentos = [m.strip() for m in momentos.split(",") if m.strip()]

    fuentes = canto.get("fuentes", [])
    if isinstance(fuentes, str):
        fuentes = [s.strip() for s in fuentes.split(",") if s.strip()]

    out = {
        "id": str(canto.get("id", "")).strip(),
        "titulo": str(canto.get("titulo", "")).strip(),
        "seccion": str(canto.get("seccion", "")).strip(),
        "momentos": [str(m).strip() for m in momentos if str(m).strip()],
        "tono": str(canto.get("tono", "")).strip(),
        "letra": str(canto.get("letra", "")).replace("\r\n", "\n"),
        "fuentes": [str(s).strip() for s in fuentes if str(s).strip()],
        "autor": str(canto.get("autor", "")).strip(),
        "tema": str(canto.get("tema", "")).strip(),
    }
    for k, v in canto.items():
        if k not in out:
            out[k] = v
    return out


class ToolTip:
    def __init__(self, widget: tk.Widget, text: str) -> None:
        self.widget = widget
        self.text = text
        self.tip: tk.Toplevel | None = None
        widget.bind("<Enter>", self._show, add="+")
        widget.bind("<Leave>", self._hide, add="+")

    def _show(self, _event=None) -> None:
        if self.tip or not self.text:
            return
        x = self.widget.winfo_rootx() + 8
        y = self.widget.winfo_rooty() + self.widget.winfo_height() + 4
        win = tk.Toplevel(self.widget)
        win.wm_overrideredirect(True)
        win.wm_geometry(f"+{x}+{y}")
        lbl = ttk.Label(win, text=self.text, relief=tk.SOLID, borderwidth=1, padding=(6, 2))
        lbl.pack()
        self.tip = win

    def _hide(self, _event=None) -> None:
        if self.tip is not None:
            self.tip.destroy()
            self.tip = None


def _draw_icon(canvas: tk.Canvas, kind: str) -> None:
    fg = "#222222"
    accent = "#1d5fa7"
    danger = "#b3261e"
    canvas.delete("all")

    if kind == "open":
        canvas.create_rectangle(4, 10, 24, 22, outline=fg, width=2, fill="#f3d28b")
        canvas.create_polygon(4, 10, 11, 6, 16, 10, outline=fg, fill="#f3d28b")
    elif kind == "reload":
        canvas.create_arc(6, 6, 22, 22, start=35, extent=285, style=tk.ARC, outline=accent, width=2.2)
        canvas.create_polygon(21, 6, 24, 12, 17, 11, fill=accent, outline=accent)
    elif kind == "save":
        canvas.create_rectangle(5, 5, 23, 23, outline=fg, width=2, fill="#e8eef5")
        canvas.create_rectangle(9, 5, 19, 12, outline=fg, width=1.5, fill="#ffffff")
        canvas.create_rectangle(9, 16, 19, 23, outline=fg, width=1.5, fill="#cfd8e3")
    elif kind == "add":
        canvas.create_line(14, 6, 14, 22, fill=accent, width=2.6, capstyle=tk.ROUND)
        canvas.create_line(6, 14, 22, 14, fill=accent, width=2.6, capstyle=tk.ROUND)
    elif kind == "dup":
        canvas.create_rectangle(6, 9, 17, 22, outline=fg, width=1.8, fill="#ffffff")
        canvas.create_rectangle(11, 5, 22, 18, outline=accent, width=1.8, fill="#f4f7fb")
    elif kind == "del":
        canvas.create_line(6, 8, 22, 8, fill=danger, width=2.2, capstyle=tk.ROUND)
        canvas.create_line(11, 5, 17, 5, fill=danger, width=2, capstyle=tk.ROUND)
        canvas.create_rectangle(8, 8, 20, 23, outline=danger, width=2, fill="#fff5f5")
        canvas.create_line(12, 11, 12, 20, fill=danger, width=1.5)
        canvas.create_line(16, 11, 16, 20, fill=danger, width=1.5)
    elif kind == "search":
        canvas.create_oval(6, 6, 18, 18, outline=fg)
        canvas.create_line(16, 16, 23, 23, fill=fg, width=2.4, capstyle=tk.ROUND)
    elif kind == "gear":
        canvas.create_oval(8, 8, 20, 20, outline=fg, width=2.2)
        for x1, y1, x2, y2 in [
            (14, 3, 14, 7), (14, 21, 14, 25), (3, 14, 7, 14), (21, 14, 25, 14),
            (6, 6, 9, 9), (19, 19, 22, 22), (19, 6, 22, 9), (6, 19, 9, 22),
        ]:
            canvas.create_line(x1, y1, x2, y2, fill=fg, width=2.2)
    elif kind == "apply":
        canvas.create_line(6, 15, 12, 21, fill="#1b7f3b", width=2.8, capstyle=tk.ROUND)
        canvas.create_line(12, 21, 23, 8, fill="#1b7f3b", width=2.8, capstyle=tk.ROUND)


def icon_btn(parent: tk.Widget, kind: str, tooltip: str, command, size: int = 28) -> tk.Canvas:
    c = tk.Canvas(
        parent,
        width=size,
        height=size,
        highlightthickness=1,
        highlightbackground="#c5ccd4",
        bg="#f7f9fb",
        cursor="hand2",
    )
    _draw_icon(c, kind)

    def on_press(_e):
        c.configure(bg="#dde6f0")

    def on_release(e):
        c.configure(bg="#f7f9fb")
        if 0 <= e.x <= size and 0 <= e.y <= size:
            command()

    c.bind("<ButtonPress-1>", on_press)
    c.bind("<ButtonRelease-1>", on_release)
    ToolTip(c, tooltip)
    return c


def resolve_catalogo_path(base_dir: Path, override: Path | None) -> Path:
    if override is not None:
        return override.resolve()
    candidates = [
        base_dir / "catalogo.js",
        base_dir.parent / "catalogo.js",
        base_dir.parent / "datos" / "catalogo.js",
        base_dir.parent / "data" / "catalogo.js",
        base_dir.parent / "js" / "catalogo.js",
    ]
    for p in candidates:
        if p.exists():
            return p.resolve()
    return (base_dir.parent / "catalogo.js").resolve()


class CatalogoCRUDApp(tk.Tk):
    def __init__(self, base_dir: Path, catalogo_override: Path | None = None) -> None:
        super().__init__()
        self.title("CRUD Catálogo de Cantos (CM_CATALOGO)")
        self.geometry("1180x720")
        self.minsize(960, 600)

        self.catalogo_path = resolve_catalogo_path(base_dir, catalogo_override)
        self.esquemas_path = self.catalogo_path.parent / "esquemas.js"
        self.momentos_path = self.catalogo_path.parent / "momentos.js"

        self.cantos: list[dict] = []
        self.filtered_indices: list[int] = []
        self.esquemas: list[dict] = []
        self.momentos_defs: list[tuple[str, str]] = list(DEFAULT_MOMENTOS)
        self.momento_vars: dict[str, tk.BooleanVar] = {}
        self.current_index: int | None = None
        self.dirty = False

        self._build_ui()
        self.after_idle(self._initial_load)

    def _initial_load(self) -> None:
        if not self.winfo_exists():
            return
        if not self.catalogo_path.exists():
            self.lbl_path.configure(text=f"No encontrado: {self.catalogo_path}")
            self.lbl_stats.configure(text="Usa 'Abrir catalogo.js'")
            return
        self._load_all()

    def _build_ui(self) -> None:
        top = ttk.Frame(self, padding=8)
        top.pack(fill=tk.X)

        icon_btn(top, "open", "Abrir catalogo.js", self._choose_catalogo).pack(side=tk.LEFT)
        icon_btn(top, "reload", "Recargar archivos", self._load_all).pack(side=tk.LEFT, padx=(4, 0))
        icon_btn(top, "save", "Guardar catalogo.js", self._save_catalogo).pack(side=tk.LEFT, padx=(4, 0))

        self.lbl_path = ttk.Label(top, text="", foreground="#555")
        self.lbl_path.pack(side=tk.LEFT, padx=12)

        self.lbl_stats = ttk.Label(top, text="", font=("TkDefaultFont", 9, "bold"))
        self.lbl_stats.pack(side=tk.RIGHT)

        paned = ttk.PanedWindow(self, orient=tk.HORIZONTAL)
        paned.pack(fill=tk.BOTH, expand=True, padx=8, pady=(0, 8))

        # Panel izquierdo: barra CRUD arriba, filtros y tabla
        left = ttk.Frame(paned, padding=4)
        paned.add(left, weight=45)

        crud_bar = ttk.Frame(left)
        crud_bar.pack(fill=tk.X, pady=(0, 6))
        icon_btn(crud_bar, "add", "Nuevo canto", self._new_canto).pack(side=tk.LEFT)
        icon_btn(crud_bar, "dup", "Duplicar canto", self._duplicate_canto).pack(side=tk.LEFT, padx=(4, 0))
        icon_btn(crud_bar, "del", "Eliminar canto", self._delete_canto).pack(side=tk.LEFT, padx=(4, 0))

        filters = ttk.Frame(left)
        filters.pack(fill=tk.X, pady=(0, 6))

        icon_btn(filters, "search", "Buscar", lambda: None).pack(side=tk.LEFT, padx=(0, 4))
        self.var_search = tk.StringVar()
        self.var_search.trace_add("write", lambda *_: self._refresh_tree())
        ttk.Entry(filters, textvariable=self.var_search).pack(side=tk.LEFT, fill=tk.X, expand=True, padx=(0, 8))

        ttk.Label(filters, text="Sección:").pack(side=tk.LEFT)
        self.var_filter_seccion = tk.StringVar(value="Todas")
        self.cmb_filter_seccion = ttk.Combobox(filters, textvariable=self.var_filter_seccion, state="readonly")
        self.cmb_filter_seccion.pack(side=tk.LEFT)
        self.cmb_filter_seccion.bind("<<ComboboxSelected>>", lambda *_: self._refresh_tree())

        list_wrap = ttk.Frame(left)
        list_wrap.pack(fill=tk.BOTH, expand=True)

        cols = ("titulo", "seccion", "tono", "id")
        self.tree = ttk.Treeview(list_wrap, columns=cols, show="headings", selectmode="browse")
        self.tree.heading("titulo", text="Título")
        self.tree.heading("seccion", text="Sección")
        self.tree.heading("tono", text="Tono")
        self.tree.heading("id", text="ID")
        self.tree.column("titulo")
        self.tree.column("seccion")
        self.tree.column("tono", width=70, anchor=tk.CENTER)
        self.tree.column("id")

        sb = ttk.Scrollbar(list_wrap, orient=tk.VERTICAL, command=self.tree.yview)
        self.tree.configure(yscrollcommand=sb.set)
        self.tree.pack(side=tk.LEFT, fill=tk.BOTH, expand=True)
        sb.pack(side=tk.RIGHT, fill=tk.Y)
        self.tree.bind("<<TreeviewSelect>>", self._on_select)

        # Panel derecho: formulario CRUD
        right = ttk.LabelFrame(paned, text="Editor de canto", padding=10)
        paned.add(right, weight=55)

        form = ttk.Frame(right)
        form.pack(fill=tk.BOTH, expand=True)
        form.columnconfigure(1, weight=1)

        self.var_titulo = tk.StringVar()
        self.var_id = tk.StringVar()
        self.var_seccion = tk.StringVar()
        self.var_tono = tk.StringVar()
        self.var_autor = tk.StringVar()
        self.var_fuentes = tk.StringVar()
        self.var_tema = tk.StringVar()

        row = 0
        ttk.Label(form, text="Título *:").grid(row=row, column=0, sticky=tk.W, pady=3)
        ent_titulo = ttk.Entry(form, textvariable=self.var_titulo)
        ent_titulo.grid(row=row, column=1, sticky=tk.EW, pady=3, padx=(6, 0))
        ent_titulo.bind("<FocusOut>", self._auto_id_if_new)

        row += 1
        ttk.Label(form, text="ID (slug) *:").grid(row=row, column=0, sticky=tk.W, pady=3)
        id_row = ttk.Frame(form)
        id_row.grid(row=row, column=1, sticky=tk.EW, pady=3, padx=(6, 0))
        id_row.columnconfigure(0, weight=1)
        ttk.Entry(id_row, textvariable=self.var_id).grid(row=0, column=0, sticky=tk.EW)
        icon_btn(id_row, "gear", "Generar ID desde título", self._force_slug).grid(row=0, column=1, padx=(6, 0))

        row += 1
        ttk.Label(form, text="Sección:").grid(row=row, column=0, sticky=tk.W, pady=3)
        self.cmb_seccion = ttk.Combobox(form, textvariable=self.var_seccion)
        self.cmb_seccion.grid(row=row, column=1, sticky=tk.EW, pady=3, padx=(6, 0))

        row += 1
        ttk.Label(form, text="Tono:").grid(row=row, column=0, sticky=tk.W, pady=3)
        ttk.Entry(form, textvariable=self.var_tono).grid(row=row, column=1, sticky=tk.EW, pady=3, padx=(6, 0))

        row += 1
        ttk.Label(form, text="Autor:").grid(row=row, column=0, sticky=tk.W, pady=3)
        ttk.Entry(form, textvariable=self.var_autor).grid(row=row, column=1, sticky=tk.EW, pady=3, padx=(6, 0))

        row += 1
        ttk.Label(form, text="Fuentes (coma):").grid(row=row, column=0, sticky=tk.W, pady=3)
        ttk.Entry(form, textvariable=self.var_fuentes).grid(row=row, column=1, sticky=tk.EW, pady=3, padx=(6, 0))

        row += 1
        ttk.Label(form, text="Tema:").grid(row=row, column=0, sticky=tk.W, pady=3)
        ttk.Entry(form, textvariable=self.var_tema).grid(row=row, column=1, sticky=tk.EW, pady=3, padx=(6, 0))

        row += 1
        ttk.Label(form, text="Momentos:").grid(row=row, column=0, sticky=tk.NW, pady=4)
        self.momentos_frame = ttk.Frame(form)
        self.momentos_frame.grid(row=row, column=1, sticky=tk.EW, pady=4, padx=(6, 0))
        self._rebuild_momentos_checkboxes()

        row += 1
        ttk.Label(form, text="Letra:").grid(row=row, column=0, sticky=tk.NW, pady=4)
        txt_wrap = ttk.Frame(form)
        txt_wrap.grid(row=row, column=1, sticky=tk.NSEW, pady=4, padx=(6, 0))
        form.rowconfigure(row, weight=1)

        self.txt_letra = tk.Text(txt_wrap, wrap=tk.WORD, height=14, undo=True)
        txt_sb = ttk.Scrollbar(txt_wrap, orient=tk.VERTICAL, command=self.txt_letra.yview)
        self.txt_letra.configure(yscrollcommand=txt_sb.set)
        self.txt_letra.pack(side=tk.LEFT, fill=tk.BOTH, expand=True)
        txt_sb.pack(side=tk.RIGHT, fill=tk.Y)

        actions = ttk.Frame(right)
        actions.pack(fill=tk.X, pady=(8, 0))
        self.lbl_usage = ttk.Label(actions, text="", foreground="#336699")
        self.lbl_usage.pack(side=tk.LEFT)
        icon_btn(actions, "apply", "Guardar cambios en memoria", self._apply_form).pack(side=tk.RIGHT)

    def _rebuild_momentos_checkboxes(self) -> None:
        for child in self.momentos_frame.winfo_children():
            child.destroy()
        self.momento_vars.clear()

        for idx, (m_id, label) in enumerate(self.momentos_defs):
            var = tk.BooleanVar(value=False)
            self.momento_vars[m_id] = var
            cb = ttk.Checkbutton(self.momentos_frame, text=label, variable=var)
            cb.grid(row=idx // 3, column=idx % 3, sticky=tk.W, padx=(0, 12), pady=1)

    def _load_momentos_if_present(self) -> None:
        if not self.momentos_path.exists():
            return
        try:
            raw = self.momentos_path.read_text(encoding="utf-8")
            items = extract_js_array(raw, "CM_MOMENTOS")
            parsed = [
                (str(it["id"]).strip(), str(it.get("corto") or it.get("nombre") or it["id"]).strip())
                for it in items
                if isinstance(it, dict) and it.get("id")
            ]
            if parsed:
                self.momentos_defs = parsed
                self._rebuild_momentos_checkboxes()
        except Exception:
            pass

    def _load_esquemas_if_present(self) -> None:
        self.esquemas = []
        if not self.esquemas_path.exists():
            return
        try:
            raw = self.esquemas_path.read_text(encoding="utf-8")
            self.esquemas = extract_js_array(raw, "CM_ESQUEMAS")
        except Exception:
            self.esquemas = []

    def _load_all(self) -> None:
        if not self.catalogo_path.exists():
            messagebox.showwarning("Archivo no encontrado", f"No existe {self.catalogo_path}")
            return
        try:
            raw = self.catalogo_path.read_text(encoding="utf-8")
            items = extract_js_array(raw, "CM_CATALOGO")
        except Exception as exc:
            messagebox.showerror("Error al leer catalogo.js", str(exc))
            return

        self._load_momentos_if_present()
        self._load_esquemas_if_present()

        self.cantos = [normalize_canto(c) for c in items if isinstance(c, dict)]
        self.current_index = None
        self.dirty = False

        secciones = sorted({c["seccion"] for c in self.cantos if c.get("seccion")})
        self.cmb_filter_seccion["values"] = ["Todas"] + secciones
        if self.var_filter_seccion.get() not in self.cmb_filter_seccion["values"]:
            self.var_filter_seccion.set("Todas")
        self.cmb_seccion["values"] = secciones

        self.lbl_path.configure(text=str(self.catalogo_path))
        self._refresh_tree()
        self._update_stats()

    def _choose_catalogo(self) -> None:
        chosen = filedialog.askopenfilename(
            title="Seleccionar catalogo.js",
            initialdir=str(self.catalogo_path.parent),
            filetypes=[("JavaScript", "*.js"), ("Todos", "*.*")],
        )
        if chosen:
            self.catalogo_path = Path(chosen)
            self.esquemas_path = self.catalogo_path.parent / "esquemas.js"
            self.momentos_path = self.catalogo_path.parent / "momentos.js"
            self._load_all()

    def _refresh_tree(self) -> None:
        q = self.var_search.get().strip().lower()
        sec = self.var_filter_seccion.get()

        self.tree.delete(*self.tree.get_children())
        self.filtered_indices.clear()

        for i, c in enumerate(self.cantos):
            if sec != "Todas" and c.get("seccion") != sec:
                continue
            haystack = f"{c.get('titulo','')} {c.get('id','')} {c.get('autor','')} {c.get('tono','')}".lower()
            if q and q not in haystack:
                continue
            self.filtered_indices.append(i)
            self.tree.insert("", tk.END, iid=str(i), values=(c["titulo"], c["seccion"], c["tono"], c["id"]))

    def _update_stats(self) -> None:
        flag = " • Cambios sin guardar" if self.dirty else ""
        self.lbl_stats.configure(text=f"Cantos: {len(self.cantos)}{flag}")

    def _count_esquema_refs(self, canto_id: str) -> list[str]:
        refs: list[str] = []
        for esq in self.esquemas:
            momentos = esq.get("momentos", {})
            if not isinstance(momentos, dict):
                continue
            for lista in momentos.values():
                if isinstance(lista, list) and any(isinstance(x, dict) and x.get("cantoId") == canto_id for x in lista):
                    refs.append(esq.get("id") or esq.get("titulo") or "esquema")
                    break
        return refs

    def _on_select(self, _event=None) -> None:
        sel = self.tree.selection()
        if not sel:
            return
        idx = int(sel[0])
        self.current_index = idx
        c = self.cantos[idx]

        self.var_titulo.set(c.get("titulo", ""))
        self.var_id.set(c.get("id", ""))
        self.var_seccion.set(c.get("seccion", ""))
        self.var_tono.set(c.get("tono", ""))
        self.var_autor.set(c.get("autor", ""))
        self.var_fuentes.set(", ".join(c.get("fuentes", [])))
        self.var_tema.set(c.get("tema", ""))

        selected_momentos = set(c.get("momentos", []))
        for m_id, var in self.momento_vars.items():
            var.set(m_id in selected_momentos)

        self.txt_letra.delete("1.0", tk.END)
        self.txt_letra.insert("1.0", c.get("letra", ""))

        refs = self._count_esquema_refs(c["id"])
        self.lbl_usage.configure(
            text=f"En {len(refs)} esquema(s)" if refs else "Sin referencias en esquemas"
        )

    def _auto_id_if_new(self, _event=None) -> None:
        if self.current_index is None and not self.var_id.get().strip():
            self.var_id.set(slugify(self.var_titulo.get()))

    def _force_slug(self) -> None:
        self.var_id.set(slugify(self.var_titulo.get()))

    def _new_canto(self) -> None:
        self.current_index = None
        self.tree.selection_remove(self.tree.selection())
        self.var_titulo.set("")
        self.var_id.set("")
        self.var_seccion.set("")
        self.var_tono.set("")
        self.var_autor.set("")
        self.var_fuentes.set("")
        self.var_tema.set("")
        for var in self.momento_vars.values():
            var.set(False)
        self.txt_letra.delete("1.0", tk.END)
        self.lbl_usage.configure(text="Nuevo registro")

    def _duplicate_canto(self) -> None:
        if self.current_index is None:
            messagebox.showinfo("Duplicar", "Selecciona primero un canto.")
            return
        base = dict(self.cantos[self.current_index])
        base["titulo"] = f"{base['titulo']} (copia)"
        base["id"] = self._unique_id(slugify(base["titulo"]))
        self.cantos.append(base)
        self.dirty = True
        self._refresh_tree()
        self._update_stats()
        idx = len(self.cantos) - 1
        self.tree.selection_set(str(idx))
        self.tree.see(str(idx))
        self._on_select()

    def _unique_id(self, candidate: str, ignore_index: int | None = None) -> str:
        existing = {c["id"] for i, c in enumerate(self.cantos) if i != ignore_index}
        if candidate not in existing:
            return candidate
        n = 2
        while f"{candidate}-{n}" in existing:
            n += 1
        return f"{candidate}-{n}"

    def _apply_form(self) -> None:
        titulo = self.var_titulo.get().strip()
        canto_id = slugify(self.var_id.get().strip() or titulo)
        if not titulo or not canto_id:
            messagebox.showwarning("Validación", "Título e ID son obligatorios.")
            return

        # Evitar colisión de ID con otro canto
        for i, c in enumerate(self.cantos):
            if i != self.current_index and c["id"] == canto_id:
                messagebox.showerror("ID duplicado", f"Ya existe un canto con el id '{canto_id}'.")
                return

        momentos = [m_id for m_id, var in self.momento_vars.items() if var.get()]
        fuentes = [s.strip() for s in self.var_fuentes.get().split(",") if s.strip()]
        letra = self.txt_letra.get("1.0", tk.END).rstrip("\n")

        if self.current_index is None:
            nuevo = normalize_canto({
                "id": canto_id,
                "titulo": titulo,
                "seccion": self.var_seccion.get().strip(),
                "momentos": momentos,
                "tono": self.var_tono.get().strip(),
                "letra": letra,
                "fuentes": fuentes,
                "autor": self.var_autor.get().strip(),
                "tema": self.var_tema.get().strip(),
            })
            self.cantos.append(nuevo)
            self.current_index = len(self.cantos) - 1
        else:
            anterior = self.cantos[self.current_index]
            old_id = anterior["id"]
            actualizado = normalize_canto({
                **anterior,
                "id": canto_id,
                "titulo": titulo,
                "seccion": self.var_seccion.get().strip(),
                "momentos": momentos,
                "tono": self.var_tono.get().strip(),
                "letra": letra,
                "fuentes": fuentes,
                "autor": self.var_autor.get().strip(),
                "tema": self.var_tema.get().strip(),
            })
            self.cantos[self.current_index] = actualizado

            if old_id != canto_id and self._count_esquema_refs(old_id):
                messagebox.showwarning(
                    "Referencia en esquemas.js",
                    f"Cambiaste el id de '{old_id}' a '{canto_id}'. Revisa esquemas.js para no romper enlaces.",
                )

        self.dirty = True
        secciones = sorted({c["seccion"] for c in self.cantos if c.get("seccion")})
        self.cmb_filter_seccion["values"] = ["Todas"] + secciones
        self.cmb_seccion["values"] = secciones
        self._refresh_tree()
        self._update_stats()
        self.tree.selection_set(str(self.current_index))
        self.tree.see(str(self.current_index))

    def _delete_canto(self) -> None:
        if self.current_index is None:
            return
        c = self.cantos[self.current_index]
        refs = self._count_esquema_refs(c["id"])
        msg = f"¿Eliminar '{c['titulo']}' ({c['id']})?"
        if refs:
            msg += f"\n\nATENCIÓN: está referenciado en {len(refs)} esquema(s): {', '.join(refs[:5])}."
        if not messagebox.askyesno("Confirmar eliminación", msg):
            return

        del self.cantos[self.current_index]
        self.current_index = None
        self.dirty = True
        self._refresh_tree()
        self._update_stats()
        self._new_canto()

    def _sync_esquemas_metadata(self) -> None:
        if not self.esquemas:
            return
        by_id = {c["id"]: c for c in self.cantos}
        changed = False
        for esq in self.esquemas:
            momentos = esq.get("momentos", {})
            if not isinstance(momentos, dict):
                continue
            for lista in momentos.values():
                if not isinstance(lista, list):
                    continue
                for ref in lista:
                    if isinstance(ref, dict) and ref.get("cantoId") in by_id:
                        c = by_id[ref["cantoId"]]
                        if ref.get("titulo") != c["titulo"]:
                            ref["titulo"] = c["titulo"]
                            changed = True
        if changed:
            atomic_write_js(self.esquemas_path, ESQUEMAS_HEADER, self.esquemas, make_backup=True)

    def _save_catalogo(self) -> None:
        try:
            atomic_write_js(self.catalogo_path, CATALOGO_HEADER, self.cantos, make_backup=True)
            if self.esquemas and messagebox.askyesno(
                "Sincronizar títulos",
                "¿Actualizar los títulos referenciados en esquemas.js (con respaldo .bak)?",
            ):
                self._sync_esquemas_metadata()
            self.dirty = False
            self._update_stats()
            messagebox.showinfo("Guardado", f"Se guardaron {len(self.cantos)} cantos en {self.catalogo_path.name}.")
        except Exception as exc:
            messagebox.showerror("Error al guardar", str(exc))


if __name__ == "__main__":
    script_dir = Path(__file__).resolve().parent
    override = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else None
    app = CatalogoCRUDApp(script_dir, catalogo_override=override)
    app.mainloop()