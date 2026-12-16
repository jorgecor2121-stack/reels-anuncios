import json, os
B = "/home/user/reels-anuncios/JORGE_ALMONTE/LOTE-06/"
def card(t, out, pill, top=560, h=520, col="red"):
    return [{"k": "card", "t": t, "out": out, "top": top, "h": h}, {"k": "pill", "t": t, "out": out, "y": top - 22, "txt": pill, "col": col}]
def bub(txt, col="#fff", fg="#1A0B0E", w=None):
    return f'<div style="display:inline-block;padding:16px 22px;border-radius:22px;background:{col};color:{fg};font:800 34px Archivo, sans-serif">{txt}</div>'
def H(t, out, css, html): return {"k": "html", "t": t, "out": out, "css": css, "html": html}
S = {}

# ── Encuentra el error
S["JA-041"] = {"titulo": "Encuentra el error",
 "set": {"obj": "telefono", "label": "1", "sign": "TIENDA", "clock": [600, 840, 8.92]},
 "blur": [[3.4, 999]], "roja": ["venta.", "errores", "tres?", "después,", "precio", "comprar.", "rapidez,", "paso.", "tres."],
 "negra": ["Míralo", "cuatro", "buena", "Comenta", "uno,", "dos"],
 "items": [
  {"k": "notif", "t": 0.3, "out": 3.4, "who": "Clienta", "time": "2:07 p. m.", "txt": "Ya la compré en otro lado, gracias."},
  {"k": "stamp", "t": 1.68, "out": 3.4, "x": 300, "y": 1170, "txt": "Venta perdida", "col": "red", "rot": -6},
  {"k": "pill", "t": 3.4, "out": 14.6, "y": 520, "txt": "MÍRALO BIEN", "col": "yellow"},
  {"k": "phone", "t": 3.5, "out": 14.6, "header": "Mi tienda", "status": "2:07",
   "bubbles": [{"t": 3.7, "y": 170, "txt": "Hola, ¿cuánto cuesta la cartera negra?", "sub": "10:02 a. m."},
               {"t": 4.0, "y": 330, "txt": "Hola, sí la tenemos.", "sub": "2:05 p. m.", "mine": True},
               {"t": 4.3, "y": 470, "txt": "Ya la compré en otro lado, gracias.", "sub": "2:07 p. m."}],
   "marks": [{"t": 9.3, "x": 40, "y": 330, "txt": "1"}, {"t": 11.64, "x": 250, "y": 408, "txt": "2"}, {"t": 12.92, "x": 316, "y": 408, "txt": "3"}]},
  {"k": "big", "t": 6.24, "out": 8.8, "y": 1452, "size": 84, "txt": "¿1, 2 o 3?"},
  {"k": "chip", "t": 9.3, "out": 11.5, "x": 330, "y": 1470, "txt": "1 · 4 horas tarde", "col": "red"},
  {"k": "chip", "t": 11.64, "out": 12.85, "x": 380, "y": 1470, "txt": "2 · sin precio", "col": "red"},
  {"k": "chip", "t": 12.92, "out": 14.6, "x": 300, "y": 1470, "txt": "3 · sin cómo comprar", "col": "red"},
  *card(14.76, 22.0, "LA BUENA RESPUESTA", 600, 560),
  {"k": "label", "t": 14.9, "out": 22.0, "x": 190, "y": 650, "txt": "Lleva tres cosas"},
  {"k": "big", "t": 17.72, "out": 22.0, "x": 190, "w": 700, "align": "left", "y": 720, "size": 92, "txt": "1 · Rapidez"},
  {"k": "big", "t": 19.26, "out": 22.0, "x": 190, "w": 700, "align": "left", "y": 850, "size": 92, "txt": "2 · Precio"},
  {"k": "big", "t": 20.3, "out": 22.0, "x": 190, "w": 700, "align": "left", "y": 980, "size": 80, "txt": "3 · Siguiente paso", "col": "white"},
  {"k": "note", "t": 3.5, "out": 22.0, "txt": "Simulación · ejemplo"},
  *card(22.16, 999, "COMENTA", 620, 520, "yellow"),
  {"k": "label", "t": 22.3, "out": 999, "x": 140, "w": 800, "align": "center", "y": 680, "txt": "¿Cuántos errores viste tú?"},
  {"k": "big", "t": 24.24, "out": 999, "x": 170, "w": 240, "y": 780, "size": 220, "txt": "1"},
  {"k": "big", "t": 24.92, "out": 999, "x": 420, "w": 240, "y": 780, "size": 220, "txt": "2"},
  {"k": "big", "t": 25.8, "out": 999, "x": 670, "w": 240, "y": 780, "size": 220, "txt": "3"},
 ]}

# ── Copia estas 3 respuestas
def qa(t, out, n, tema, q, a, ta, stamp, ts, extra=None):
    it = card(t, out, f"0{n} · {tema}", 560, 600) + [
      {"k": "label", "t": t + 0.1, "out": out, "x": 190, "y": 612, "txt": "Te preguntan"},
      H(t + 0.3, out, {"left": "190px", "top": "656px"}, bub(q)),
      {"k": "label", "t": ta - 0.2, "out": out, "x": 190, "y": 790, "txt": "Tú respondes · cópiala"},
      H(ta, out, {"left": "190px", "top": "834px", "width": "700px"}, f'<div style="padding:20px 26px;border-radius:24px 24px 6px 24px;background:#E01E37;color:#fff;font:800 40px/1.25 Archivo, sans-serif">{a}</div>'),
      {"k": "stamp", "t": ts, "out": out, "x": 300, "y": 1060, "txt": stamp, "col": "yellow", "rot": -5, "size": 40}]
    return it
S["JA-042"] = {"titulo": "Copia estas 3 respuestas",
 "set": {"obj": "telefono", "label": "3", "sign": "ABIERTO", "clock": [600, 600, 0]},
 "blur": [[5.6, 999]], "roja": ["tres", "cópialas.", "precio:", "separo?\"", "horario:", "turno?\"", "estoy:", "mañana?\"", "Guarda"],
 "negra": ["regalo:", "respuesta.", "incluye", "ocho.", "ubicación.", "mano."],
 "items": [
  H(0.42, 5.6, {"left": "150px", "top": "560px"}, bub("¿Cuánto cuesta?")),
  H(0.9, 5.6, {"left": "500px", "top": "650px"}, bub("¿Hasta qué hora abren?")),
  H(1.54, 5.6, {"left": "200px", "top": "740px"}, bub("¿Dónde están?")),
  {"k": "stamp", "t": 3.4, "out": 5.6, "x": 240, "y": 1170, "txt": "Respuestas listas", "col": "yellow", "rot": -5},
  {"k": "pill", "t": 4.5, "out": 5.6, "y": 1310, "txt": "CÓPIALAS", "col": "red"},
  *qa(5.7, 11.3, 1, "PRECIO", "¿Cuánto cuesta?", "Cuesta RD$1,500 e incluye el envío. ¿Te lo separo?", 7.46, "✓ Cierra con pregunta", 9.96),
  *qa(11.44, 16.9, 2, "HORARIO", "¿Hasta qué hora abren?", "Hoy abrimos hasta las 8. ¿Te reservo un turno?", 13.58, "✓ Ofrece un turno", 15.34),
  *qa(17.0, 23.1, 3, "UBICACIÓN", "¿Dónde están?", "Aquí tienes la ubicación. ¿Vienes hoy o mañana?", 19.56, "✓ Dos opciones", 21.72),
  {"k": "note", "t": 5.7, "out": 23.1, "txt": "Precios y horarios de ejemplo"},
  H(23.28, 999, {"left": "440px", "top": "600px", "width": "200px", "height": "270px", "background": "#FFC23D", "clipPath": "polygon(0 0,100% 0,100% 100%,50% 78%,0 100%)"}, ""),
  {"k": "big", "t": 23.6, "out": 999, "y": 920, "size": 110, "txt": "Guárdalo", "col": "white"},
  {"k": "label", "t": 24.0, "out": 999, "x": 140, "w": 800, "align": "center", "y": 1060, "size": 28, "txt": "01 Precio · 02 Horario · 03 Ubicación"},
  {"k": "pill", "t": 25.28, "out": 999, "y": 1160, "txt": "GUARDADO ✓", "col": "yellow"},
 ]}

# ── El mensaje de las 3 a. m.
S["JA-043"] = {"titulo": "El mensaje de las 3 a. m.",
 "set": {"obj": "vestido", "label": "ROJO", "sign": "TIENDA", "clock": [180, 540, 17.6]},
 "blur": [[9.8, 999]], "roja": ["tres", "mensaje.", "rojo?", "dormido.", "segundos.", "pagado.", "automática.", "mano."],
 "negra": ["tienda", "mañana.\"", "alguien", "precio,", "talla", "apartó", "nueve,", "Compártelo"],
 "items": [
  {"k": "chip", "t": 0.26, "out": 9.8, "x": 112, "y": 552, "txt": "3:00 a. m.", "col": "yellow"},
  {"k": "notif", "t": 2.76, "out": 9.8, "y": 598, "who": "Clienta", "time": "3:00 a. m.", "size": 40, "txt": "¿Todavía tienen el vestido rojo? Lo necesito para mañana."},
  {"k": "chip", "t": 8.67, "out": 9.8, "x": 160, "y": 850, "txt": "Yo: dormido", "col": "red"},
  {"k": "phone", "t": 9.9, "out": 17.5, "header": "Mi tienda", "status": "3:00",
   "bubbles": [{"t": 10.0, "y": 170, "txt": "¿Todavía tienen el vestido rojo? Lo necesito para mañana.", "sub": "3:00 a. m."},
               {"t": 11.14, "y": 380, "txt": "¡Sí, lo tenemos!", "sub": "3:00 a. m. · en 10 s", "mine": True}],
   "dots": [{"t": 10.4, "out": 11.0, "y": 380}],
   "opts": [{"t": 13.52, "y": 520, "txt": "✓ Precio: RD$2,400"}, {"t": 14.42, "y": 592, "txt": "✓ Talla M disponible"}, {"t": 15.78, "y": 664, "txt": "✓ Apartado para ti"}]},
  {"k": "big", "t": 11.46, "out": 17.5, "y": 1452, "size": 84, "txt": "en 10 s"},
  *card(17.6, 24.4, "9:00 A. M.", 600, 540, "yellow"),
  {"k": "label", "t": 17.8, "out": 24.4, "x": 140, "w": 800, "align": "center", "y": 650, "txt": "La clienta ya había"},
  {"k": "big", "t": 19.84, "out": 24.4, "y": 700, "size": 150, "txt": "pagado ✓"},
  {"k": "label", "t": 20.0, "out": 24.4, "x": 140, "w": 800, "align": "center", "y": 880, "size": 24, "txt": "Vestido rojo · RD$2,400 (ejemplo)"},
  {"k": "text", "t": 21.0, "out": 22.3, "y": 960, "size": 46, "txt": "¿Quién contestó?"},
  {"k": "stamp", "t": 22.44, "out": 24.4, "x": 175, "y": 960, "txt": "Mi respuesta automática", "col": "yellow", "rot": -5, "size": 42},
  {"k": "note", "t": 9.9, "out": 24.4, "txt": "Simulación · precio de ejemplo"},
  {"k": "share", "t": 24.52, "title": "El mensaje de las 3 a. m.", "who": ["Mamá", "Tu amiga de la tienda", "Grupo amigos"], "hiAt": 26.34, "sentAt": 27.9},
 ]}

# ── Manual vs. automático
S["JA-044"] = {"titulo": "Manual vs. automático",
 "set": {"dos": ["MI NEGOCIO", "EL DE ENFRENTE"]},
 "blur": [[15.1, 999]], "roja": ["iguales:", "hora.", "mano…", "después.", "segundos,", "reservar.", "compró…", "visto.", "mano."],
 "negra": ["misma", "enfrente,", "cuatro", "precio", "botón", "Adivina", "Compártelo"],
 "items": [
  H(1.1, 15.1, {"left": "140px", "top": "700px"}, bub("¿Tienen cita hoy?")),
  H(1.8, 15.1, {"left": "620px", "top": "700px"}, bub("¿Tienen cita hoy?")),
  {"k": "chip", "t": 4.28, "out": 15.1, "x": 340, "y": 1200, "txt": "Misma hora · 7:15 p. m.", "col": "yellow"},
  {"k": "chip", "t": 7.02, "out": 15.1, "x": 128, "y": 830, "txt": "4 horas después", "col": "red"},
  {"k": "chip", "t": 11.0, "out": 15.1, "x": 630, "y": 830, "txt": "En 10 segundos", "col": "yellow"},
  {"k": "chip", "t": 12.26, "out": 15.1, "x": 630, "y": 900, "txt": "Precio ✓", "col": "yellow"},
  H(13.18, 15.1, {"left": "630px", "top": "970px"}, bub("Reservar ✓", "#E01E37", "#fff")),
  {"k": "big", "t": 15.22, "out": 999, "y": 600, "size": 72, "txt": "¿A quién le compró?", "col": "white"},
  {"k": "card", "t": 15.5, "out": 999, "x": 140, "w": 380, "top": 760, "h": 400},
  {"k": "card", "t": 15.6, "out": 999, "x": 560, "w": 380, "top": 760, "h": 400, "border": "#FFC23D"},
  {"k": "label", "t": 15.5, "out": 999, "x": 140, "w": 380, "align": "center", "y": 800, "txt": "Mi negocio"},
  {"k": "label", "t": 15.6, "out": 999, "x": 560, "w": 380, "align": "center", "y": 800, "txt": "El de enfrente"},
  {"k": "big", "t": 16.32, "out": 999, "x": 560, "w": 380, "y": 880, "size": 84, "txt": "Compró", "col": "yellow"},
  {"k": "big", "t": 16.5, "out": 999, "x": 560, "w": 380, "y": 990, "size": 84, "txt": "✓", "col": "yellow"},
  {"k": "big", "t": 18.24, "out": 999, "x": 140, "w": 380, "y": 880, "size": 84, "txt": "Visto", "col": "red"},
  {"k": "label", "t": 18.4, "out": 999, "x": 140, "w": 380, "align": "center", "y": 1010, "size": 24, "txt": "y nada más", "col": "grey"},
  {"k": "note", "t": 15.5, "out": 999, "y": 1200, "txt": "Simulación · ejemplo"},
 ]}
# en el cierre de 044 las tarjetas dejan sitio a la hoja de compartir
for it in S["JA-044"]["items"]:
    if it.get("out") == 999 and it["t"] >= 15.2: it["out"] = 19.4
S["JA-044"]["items"].append({"k": "share", "t": 19.5, "title": "Manual vs. automático", "who": ["Mamá", "Quien contesta a mano", "Grupo amigos"], "hiAt": 20.72, "sentAt": 22.2})

# ── Contestaba en 6 horas
X = lambda t, out, y, txt, size=110, col="#E01E37": H(t, out, {"left": "140px", "top": f"{y}px", "width": "800px", "textAlign": "center"}, f'<span style="font:900 {size}px/1 Archivo, sans-serif;color:{col};text-decoration:line-through;text-decoration-thickness:10px;text-decoration-color:#fff">{txt}</span>')
S["JA-045"] = {"titulo": "Contestaba en 6 horas",
 "set": {"obj": "catalogo", "label": "CATÁLOGO", "sign": "ABIERTO", "clock": [540, 900, 1.28]},
 "blur": [[6.3, 999]], "roja": ["seis", "catálogo.", "mirar.", "ahora.", "siguiente", "rápido", "listas.", "acuerdo?"],
 "negra": ["Instagram:", "Aprendí", "comprar", "contestas,", "contratar", "A", "B"],
 "items": [
  {"k": "notif", "t": 0.3, "out": 6.3, "who": "Cliente", "time": "9:00 a. m.", "txt": "¿Precio de este?"},
  {"k": "chip", "t": 1.64, "out": 6.3, "x": 160, "y": 800, "txt": "Contesté 6 horas después", "col": "red"},
  {"k": "chip", "t": 1.9, "out": 6.3, "x": 112, "y": 552, "txt": "3:00 p. m.", "col": "yellow"},
  {"k": "stamp", "t": 5.12, "out": 6.3, "x": 250, "y": 1170, "txt": "Solo un catálogo", "col": "yellow", "rot": -5},
  *card(6.38, 12.3, "01 · LO QUE APRENDÍ", 560, 480),
  {"k": "label", "t": 6.5, "out": 12.3, "x": 140, "w": 800, "align": "center", "y": 620, "txt": "La gente no escribe para"},
  X(8.5, 12.3, 680, "mirar"),
  {"k": "label", "t": 9.44, "out": 12.3, "x": 140, "w": 800, "align": "center", "y": 820, "txt": "Escribe porque quiere"},
  {"k": "big", "t": 10.56, "out": 12.3, "y": 880, "size": 96, "txt": "comprar ya"},
  *card(12.5, 16.7, "02 · SI NO CONTESTAS", 560, 480),
  {"k": "label", "t": 12.6, "out": 16.7, "x": 190, "y": 620, "txt": "Su lista de opciones"},
  X(13.16, 16.7, 680, "1. Tú", 80),
  {"k": "big", "t": 14.78, "out": 16.7, "y": 800, "size": 80, "txt": "2. El siguiente"},
  {"k": "text", "t": 13.5, "out": 16.7, "y": 920, "size": 54, "col": "grey", "txt": "3. Otro más"},
  {"k": "chip", "t": 15.0, "out": 16.7, "x": 330, "y": 1080, "txt": "Le escribe aquí", "col": "yellow"},
  *card(16.88, 22.9, "03 · CONTESTAR RÁPIDO", 560, 480),
  {"k": "label", "t": 17.0, "out": 22.9, "x": 140, "w": 800, "align": "center", "y": 620, "txt": "No fue"},
  X(18.6, 22.9, 680, "más gente", 96),
  {"k": "label", "t": 19.75, "out": 22.9, "x": 140, "w": 800, "align": "center", "y": 820, "txt": "Fue tener"},
  {"k": "big", "t": 20.88, "out": 22.9, "y": 870, "size": 76, "txt": "respuestas listas ✓"},
  {"k": "big", "t": 23.16, "out": 999, "y": 600, "size": 72, "txt": "¿Estás de acuerdo?", "col": "white"},
  {"k": "card", "t": 24.48, "out": 999, "x": 160, "w": 340, "top": 760, "h": 400, "border": "#FFC23D"},
  {"k": "card", "t": 25.84, "out": 999, "x": 580, "w": 340, "top": 760, "h": 400},
  {"k": "big", "t": 24.84, "out": 999, "x": 160, "w": 340, "y": 790, "size": 220, "txt": "A"},
  {"k": "label", "t": 25.3, "out": 999, "x": 160, "w": 340, "align": "center", "y": 1050, "size": 30, "txt": "Sí", "col": "white"},
  {"k": "big", "t": 26.38, "out": 999, "x": 580, "w": 340, "y": 790, "size": 220, "txt": "B", "col": "red"},
  {"k": "label", "t": 26.54, "out": 999, "x": 580, "w": 340, "align": "center", "y": 1050, "size": 30, "txt": "No", "col": "white"},
  {"k": "pill", "t": 24.48, "out": 999, "y": 1210, "txt": "COMENTA A O B", "col": "red"},
 ]}

# ── Así contesta mi Instagram mientras duermo
S["JA-046"] = {"titulo": "Así contesta mi Instagram mientras duermo",
 "set": {"obj": "telefono", "label": "2", "sign": "DE NOCHE", "clock": [120, 480, 15.14]},
 "blur": [[4.4, 999]], "roja": ["dos", "solo.", "segundos.", "preguntas", "lista.", "interesado.", "AUTOMATIZAR"],
 "negra": ["Instagram", "servicios…", "hago,", "despierto,", "verdad", "negocio,"],
 "items": [
  {"k": "chip", "t": 0.44, "out": 4.4, "x": 112, "y": 552, "txt": "2:00 a. m.", "col": "yellow"},
  {"k": "chip", "t": 2.68, "out": 4.4, "x": 560, "y": 610, "txt": "Escribiendo…", "col": "yellow"},
  {"k": "stamp", "t": 3.38, "out": 4.4, "x": 260, "y": 1170, "txt": "Contesta solo", "col": "yellow", "rot": -5},
  {"k": "phone", "t": 4.5, "out": 15.0, "header": "@jorgealmonteia", "status": "2:03",
   "bubbles": [{"t": 4.6, "y": 170, "txt": "Hola, ¿qué servicios ofreces?", "sub": "2:03 a. m."},
               {"t": 7.26, "y": 320, "txt": "¡Hola! Te cuento en 1 minuto.", "sub": "2:03 a. m. · automática", "mine": True},
               {"t": 9.68, "y": 450, "txt": "Automatizo los mensajes de tu negocio.", "mine": True}],
   "dots": [{"t": 6.1, "out": 7.2, "y": 320}],
   "opts": [{"t": 11.66, "y": 600, "txt": "¿Qué negocio tienes?"}, {"t": 12.22, "y": 672, "txt": "¿Cuántos mensajes recibes?"}]},
  {"k": "big", "t": 7.98, "out": 13.6, "y": 1452, "size": 84, "txt": "en segundos"},
  {"k": "pill", "t": 13.74, "out": 15.0, "y": 1470, "txt": "CONVERSACIÓN LISTA ✓", "col": "yellow"},
  *card(15.14, 19.6, "8:00 A. M.", 600, 520, "yellow"),
  {"k": "label", "t": 15.3, "out": 19.6, "x": 190, "y": 650, "txt": "Conversaciones de la noche"},
  {"k": "text", "t": 15.56, "out": 19.6, "x": 190, "w": 700, "align": "left", "y": 720, "size": 44, "col": "grey", "txt": "Ana · solo miraba"},
  {"k": "text", "t": 15.7, "out": 19.6, "x": 190, "w": 700, "align": "left", "y": 820, "size": 44, "txt": "Luis · quiere cotizar"},
  {"k": "text", "t": 15.84, "out": 19.6, "x": 190, "w": 700, "align": "left", "y": 920, "size": 44, "col": "grey", "txt": "Marta · solo saludaba"},
  {"k": "chip", "t": 17.94, "out": 19.6, "x": 650, "y": 770, "txt": "Interesado ✓", "col": "yellow", "rot": -4},
  {"k": "note", "t": 4.5, "out": 19.6, "txt": "Simulación · ejemplo"},
  {"k": "pill", "t": 19.74, "out": 999, "y": 520, "txt": "ESCRÍBEME POR MENSAJE", "col": "yellow"},
  {"k": "phone", "t": 19.9, "out": 999, "header": "@jorgealmonteia", 
   "bubbles": [{"t": 22.2, "y": 200, "txt": "AUTOMATIZAR", "size": 40, "sub": "Enviado ✓", "mine": True}]},
 ]}
for k, v in S.items():
    json.dump(v, open(B + k + "/04_hyperframes/spec.json", "w"), ensure_ascii=False, indent=1)
print("specs ok")
