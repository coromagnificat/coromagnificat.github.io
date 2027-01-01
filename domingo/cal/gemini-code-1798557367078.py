svg_content = '''<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1600" width="1200" height="1600">
  <defs>
    <style>
      .sans { font-family: "Helvetica Neue", Helvetica, Arial, sans-serif; }
      .cond { font-family: "Impact", "Arial Narrow", "Helvetica Condensed", sans-serif; }
      .header-eyebrow { font-size: 20px; font-weight: 700; fill: #1e293b; letter-spacing: 1px; }
      .header-title { font-size: 86px; font-weight: 900; fill: #111827; letter-spacing: -1px; }
      .header-sub { font-size: 22px; font-weight: 500; fill: #334155; }
      .legend-text { font-size: 17px; font-weight: 600; fill: #f8fafc; }
      .month-name { font-size: 38px; font-weight: 800; fill: #ffffff; letter-spacing: 0.5px; }
      .month-num { font-size: 46px; font-weight: 900; fill: #ffffff; }
      .day-num { font-size: 17px; font-weight: 800; fill: #111827; text-anchor: middle; dominant-baseline: central; }
      .event-text { font-size: 20px; font-weight: 600; fill: #0f172a; dominant-baseline: central; }
      .july-text { font-size: 28px; font-weight: 800; fill: #111827; text-anchor: middle; dominant-baseline: central; }
      .footer-text { font-size: 18px; font-weight: 600; fill: #ffffff; dominant-baseline: central; }
    </style>
    <linearGradient id="bg-header" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#f1f5f9"/>
    </linearGradient>
    <linearGradient id="bg-footer" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#e27d5f"/>
      <stop offset="50%" stop-color="#d8926a"/>
      <stop offset="100%" stop-color="#c9a27e"/>
    </linearGradient>
  </defs>

  <!-- Background -->
  <rect width="1200" height="1600" fill="#0f1c2e"/>

  <!-- Header -->
  <rect x="0" y="0" width="1200" height="205" fill="url(#bg-header)"/>
  <text x="50" y="48" class="sans header-eyebrow">IGLESIA CATÓLICA · VENEZUELA</text>
  <text x="50" y="138" class="cond header-title">CALENDARIO LITÚRGICO 2027</text>
  <text x="50" y="178" class="sans header-sub">Fiestas, solemnidades y tiempos litúrgicos · Año litúrgico 2027</text>

  <!-- Legend Bar -->
  <rect x="0" y="205" width="1200" height="55" fill="#1b2d47"/>
  <g transform="translate(50, 233)">
    <circle cx="0" cy="0" r="8" fill="#f4c542"/>
    <text x="16" y="6" class="sans legend-text">Solemnidad</text>

    <circle cx="145" cy="0" r="8" fill="#6aa9d5"/>
    <text x="161" y="6" class="sans legend-text">Fiesta</text>

    <circle cx="245" cy="0" r="8" fill="#d96b96"/>
    <text x="261" y="6" class="sans legend-text">Fiesta venezolana</text>

    <circle cx="445" cy="0" r="8" fill="#7ebc59"/>
    <text x="461" y="6" class="sans legend-text">Tiempo litúrgico</text>

    <circle cx="628" cy="0" r="8" fill="#9d75cb"/>
    <text x="644" y="6" class="sans legend-text">Conmemoración</text>

    <circle cx="810" cy="0" r="8" fill="#e67e6e"/>
    <text x="826" y="6" class="sans legend-text">Piedad popular</text>

    <circle cx="980" cy="0" r="8" fill="#7ea0b7"/>
    <text x="996" y="6" class="sans legend-text">Actividad</text>
  </g>
'''

def render_card(x, y, w, h, name, num, color, events, is_july=False):
    parts = []
    # Card base
    parts.append(f'  <!-- {name} -->')
    parts.append(f'  <rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#ffffff"/>')
    if is_july:
        parts.append(f'  <rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{color}"/>')
        # Diagonal navy accents
        parts.append(f'  <polygon points="{x},{y} {x+200},{y} {x+70},{y+h} {x},{y+h}" fill="#1b2d47"/>')
        parts.append(f'  <polygon points="{x+w-140},{y} {x+w},{y} {x+w},{y+h} {x+w-200},{y+h}" fill="#1b2d47"/>')
        parts.append(f'  <text x="{x + w/2}" y="{y + h/2}" class="sans july-text">{name} - Sin celebraciones</text>')
        return "\n".join(parts)

    # Header bar
    hh = 72
    parts.append(f'  <rect x="{x}" y="{y}" width="{w}" height="{hh}" fill="{color}"/>')
    # Diagonal dark navy polygon on right of header
    parts.append(f'  <polygon points="{x+w-150},{y} {x+w},{y} {x+w},{y+hh} {x+w-190},{y+hh}" fill="#1b2d47"/>')
    parts.append(f'  <text x="{x+22}" y="{y+50}" class="cond month-name">{name}</text>')
    parts.append(f'  <text x="{x+w-22}" y="{y+52}" class="cond month-num" text-anchor="end">{num}</text>')

    # Events
    cy = y + hh + 28
    row_step = 42 if len(events) <= 7 else 39
    for idx, (day, badge_color, label) in enumerate(events):
        # Badge
        parts.append(f'  <rect x="{x+22}" y="{cy-14}" width="38" height="28" rx="4" fill="{badge_color}"/>')
        parts.append(f'  <text x="{x+41}" y="{cy}" class="sans day-num">{day}</text>')
        # Label
        parts.append(f'  <text x="{x+74}" y="{cy}" class="sans event-text">{label}</text>')
        # Separator line
        if idx < len(events) - 1:
            ly = cy + row_step / 2
            parts.append(f'  <line x1="{x+22}" y1="{ly}" x2="{x+w-22}" y2="{ly}" stroke="#e2e8f0" stroke-width="1"/>')
        cy += row_step

    return "\n".join(parts)

# Grid dimensions: 3 columns, margins 0, gap 8px
gap = 8
cw = (1200 - gap * 2) // 3 # 394px approx
c1_x = 0
c2_x = cw + gap
c3_x = (cw + gap) * 2
cw_last = 1200 - c3_x

# Color palette for badges
YEL = "#f4c542"   # Solemnidad
BLU = "#6aa9d5"   # Fiesta
PNK = "#d96b96"   # Fiesta venezolana
GRN = "#7ebc59"   # Tiempo litúrgico
LBL = "#7ea0b7"   # Actividad

# Column 1
col1_y = 268
svg_body = []
svg_body.append(render_card(c1_x, col1_y, cw, 340, "ENERO", "01", "#2c6bb0", [
    ("1", YEL, "Santa María Madre de Dios"),
    ("3", YEL, "Epifanía del Señor"),
    ("14", PNK, "Divina Pastora"),
]))
svg_body.append(render_card(c1_x, col1_y + 348, cw, 405, "ABRIL", "04", "#8dc66b", [
    ("1", GRN, "Octava de Pascua"),
    ("2", GRN, "Octava de Pascua"),
    ("3", GRN, "Octava de Pascua"),
    ("4", YEL, "Divina Misericordia"),
    ("5", YEL, "Anunciación del Señor"),
]))
svg_body.append(render_card(c1_x, col1_y + 761, cw, 220, "JULIO", "07", "#f2c94c", [], is_july=True))
svg_body.append(render_card(c1_x, col1_y + 989, cw, 282, "OCTUBRE", "10", "#5dade2", [
    ("12", BLU, "Nuestra Señora del Pilar"),
]))

# Column 2
svg_body.append(render_card(c2_x, col1_y, cw, 340, "FEBRERO", "02", "#5aa9e6", [
    ("2", BLU, "Presentación del Señor"),
    ("2", PNK, "Paradura del Niño"),
    ("8", LBL, "Carnaval (lunes)"),
    ("9", LBL, "Carnaval (martes)"),
    ("10", GRN, "Miércoles de Ceniza"),
]))
svg_body.append(render_card(c2_x, col1_y + 348, cw, 405, "MAYO", "05", "#d96b96", [
    ("3", PNK, "Santo Cristo de La Grita"),
    ("6", YEL, "Ascensión del Señor"),
    ("9", YEL, "Ascensión (trasladada)"),
    ("16", GRN, "Pentecostés"),
    ("23", YEL, "Santísima Trinidad"),
    ("27", YEL, "Corpus Christi"),
    ("30", YEL, "Corpus Christi (trasladada)"),
]))
svg_body.append(render_card(c2_x, col1_y + 761, cw, 220, "AGOSTO", "08", "#f2c94c", [
    ("6", YEL, "Transfiguración del Señor"),
    ("6", YEL, "Santo Cristo de La Grita"),
    ("15", YEL, "Asunción de la Virgen"),
]))
svg_body.append(render_card(c2_x, col1_y + 989, cw, 282, "NOVIEMBRE", "11", "#8860b3", [
    ("1", YEL, "Todos los Santos"),
    ("2", BLU, "Fieles Difuntos"),
    ("21", YEL, "Cristo Rey del Universo"),
    ("28", GRN, "Domingo I de Adviento"),
]))

# Column 3
svg_body.append(render_card(c3_x, col1_y, cw_last, 465, "MARZO", "03", "#7ebc59", [
    ("19", YEL, "San José"),
    ("21", GRN, "Domingo de Ramos"),
    ("25", GRN, "Jueves Santo"),
    ("26", GRN, "Viernes Santo"),
    ("27", GRN, "Sábado Santo"),
    ("28", GRN, "Domingo de Pascua"),
    ("29", GRN, "Octava de Pascua"),
    ("30", GRN, "Octava de Pascua"),
    ("31", GRN, "Octava de Pascua"),
]))
svg_body.append(render_card(c3_x, col1_y + 473, cw_last, 232, "JUNIO", "06", "#e5b93c", [
    ("4", YEL, "Sagrado Corazón de Jesús"),
    ("24", YEL, "San Juan Bautista"),
    ("29", YEL, "Santos Pedro y Pablo"),
]))
svg_body.append(render_card(c3_x, col1_y + 713, cw_last, 232, "SEPTIEMBRE", "09", "#4a90c2", [
    ("8", BLU, "Natividad de la Virgen"),
    ("11", PNK, "Nuestra Señora de Coromoto"),
    ("14", BLU, "Exaltación de la Santa Cruz"),
]))
svg_body.append(render_card(c3_x, col1_y + 953, cw_last, 318, "DICIEMBRE", "12", "#e66c3e", [
    ("8", YEL, "Inmaculada Concepción"),
    ("12", BLU, "Nuestra Señora de Guadalupe"),
    ("16", PNK, "Novena de Aguinaldos"),
    ("25", YEL, "Natividad del Señor"),
    ("26", BLU, "San Esteban"),
    ("27", BLU, "San Juan Evangelista"),
    ("28", BLU, "Santos Inocentes"),
]))

# Footer
footer = '''
  <!-- Footer -->
  <rect x="0" y="1548" width="1200" height="52" fill="url(#bg-footer)"/>
  <text x="40" y="1574" class="sans footer-text">Días de precepto: 1 ene · 11 sep · 8 dic · 25 dic  |  Inicio: Adviento 29 nov 2026</text>
  <text x="1160" y="1574" class="sans footer-text" text-anchor="end">EcoGPT · calendario litúrgico 2027</text>
</svg>
'''

full_svg = svg_content + "\n".join(svg_body) + footer
with open("calendario_liturgico_2027.svg", "w", encoding="utf-8") as f:
    f.write(full_svg)

print("SVG generated successfully: calendario_liturgico_2027.svg")