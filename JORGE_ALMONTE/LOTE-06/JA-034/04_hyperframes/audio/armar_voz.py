# Arma la narración de JA-034: David (narrador, a 1.04x) + la voz de la llamada (filtro de teléfono), y los subtítulos.
import json, re, subprocess, difflib, numpy as np
SR = 48000; A = "../03_audio"; TEMPO = 1.04
def load(f, af=None):
    cmd = ["ffmpeg", "-v", "error", "-i", f] + (["-af", af] if af else []) + ["-f", "f32le", "-ac", "1", "-ar", str(SR), "-"]
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).astype(float)
W = json.load(open(f"{A}/palabras.json"))
guion = [l.strip() for l in open(f"{A}/../02_guion.txt") if l.strip()]
llam = [l.strip() for l in open(f"{A}/../02_guion_llamada.txt") if l.strip()]
# texto en pantalla (cifras con número)
disp = {("N", 1): "A las 6:42 de la tarde, mi banco me llamó.",
        ("N", 8): "La llamada se cortó. Intenté entrar a mi banco. Pero apareció un mensaje: «Su sesión ha expirado». Y debajo… «Último acceso: hace 38 segundos».",
        ("N", 9): "¿Bloqueo la cuenta o intento recuperar el acceso? Comenta A o B. La Parte 2 continúa mañana."}
# orden y silencio ANTES de cada línea
ORDEN = [("N", 0, 0.4), ("N", 1, 0.35), ("N", 2, 0.3), ("N", 3, 0.3), ("N", 4, 0.3), ("N", 5, 0.3), ("C", 0, 0.25),
         ("N", 6, 0.4), ("N", 7, 0.3), ("C", 1, 1.1), ("N", 8, 0.9), ("N", 9, 0.45)]
PHONE = "highpass=f=320,lowpass=f=3300,acompressor=threshold=0.1:ratio=6,volume=1.6"
segs, t, out, timeline = [], 0.0, [], []
norm = lambda s: re.sub(r"[^\wáéíóúñü]", "", s.lower())
for kind, i, gap in ORDEN:
    t += gap
    if kind == "N":
        x = load(f"{A}/narrador/linea_{i:02d}.mp3", f"atempo={TEMPO}"); k = TEMPO; key = f"narrador/linea_{i:02d}.mp3"; text = disp.get(("N", i), guion[i])
    else:
        x = load(f"{A}/llamada/linea_{i:02d}.mp3", PHONE); k = 1.0; key = f"llamada/linea_{i:02d}.mp3"; text = "«" + llam[i] + "»"
    segs.append((t, x))
    wh = W[key]; toks = text.split()
    a = [norm(w[0]) for w in wh]; b = [norm(w) for w in toks]
    tim = [None] * len(toks)
    for op, a1, a2, b1, b2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if op == "equal":
            for j in range(b2 - b1): tim[b1 + j] = (wh[a1 + j][1], wh[a1 + j][2])
        elif op in ("replace",) and a2 > a1:
            s0, e0 = wh[a1][1], wh[a2 - 1][2]; n = b2 - b1
            for j in range(n): tim[b1 + j] = (s0 + (e0 - s0) * j / n, s0 + (e0 - s0) * (j + 1) / n)
    for j in range(len(toks)):   # huecos (insert): pegarse al vecino
        if tim[j] is None:
            p = tim[j - 1] if j and tim[j - 1] else (0, 0.2); tim[j] = (p[1], p[1] + 0.15)
    words = [[w, round(t + s / k, 3), round(t + e / k, 3)] for w, (s, e) in zip(toks, tim)]
    out.append({"kind": kind, "i": i, "words": words})
    dur = len(x) / SR; timeline.append({"kind": kind, "i": i, "start": round(t, 3), "end": round(t + dur, 3), "text": text}); t += dur
TOTAL = round(t + 1.6, 2)
v = np.zeros(int(TOTAL * SR) + SR)
for s, x in segs: i0 = int(s * SR); v[i0:i0 + len(x)] += x
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f64le", "-ar", str(SR), "-ac", "1", "-i", "-", "assets/narracion.wav"], input=v.tobytes(), check=True)
# subtítulos: grupos de ≤4 palabras, corte en puntuación
SUBS = []
for ln in out:
    g = []
    for w in ln["words"]:
        g.append(w)
        if len(g) >= 4 or re.search(r"[.,:;?!…»]$", w[0]) and len(g) >= 2:
            SUBS.append(g); g = []
    if g:
        if SUBS and len(g) == 1 and len(SUBS[-1]) < 5 and SUBS[-1][-1][2] > ln["words"][0][1]: SUBS[-1].append(g[0])
        else: SUBS.append(g)
open("lib/words.js", "w").write("window.SUBS=" + json.dumps([{"s": g[0][1], "e": g[-1][2], "w": g} for g in SUBS], ensure_ascii=False) + ";\n")
json.dump({"total": TOTAL, "lineas": timeline, "palabras": out}, open("audio/linea_tiempo.json", "w"), ensure_ascii=False, indent=1)
for x in timeline: print(f'{x["kind"]}{x["i"]} {x["start"]:6.2f}-{x["end"]:6.2f}  {x["text"][:60]}')
print("TOTAL", TOTAL)
