# Arma la narración de JA-038 (La IA no puede hacer esto por ti): David, y los subtítulos.
import json, re, subprocess, difflib, numpy as np
SR = 48000; A = "../03_audio"
def load(f, af=None):
    cmd = ["ffmpeg", "-v", "error", "-i", f] + (["-af", af] if af else []) + ["-f", "f32le", "-ac", "1", "-ar", str(SR), "-"]
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).astype(float)
W = json.load(open(f"{A}/palabras.json"))
gu = [l.strip() for l in open(f"{A}/../02_guion.txt") if l.strip()]
TXT = {}
for i, l in enumerate(gu): TXT[f"N{i}"] = l
# orden y silencio ANTES de cada línea
ORDEN = [("N0", 0.25), ("N1", 0.35), ("N2", 0.5), ("N3", 0.3), ("N4", 0.5), ("N5", 0.25), ("N6", 0.6), ("N7", 0.35), ("N8", 0.6), ("N9", 0.3), ("N10", 0.55), ("N11", 0.6)]
PHONE = "highpass=f=320,lowpass=f=3300,acompressor=threshold=0.1:ratio=6,volume=1.6"
segs, t, out, timeline = [], 0.0, [], []
norm = lambda s: re.sub(r"[^\wáéíóúñü]", "", s.lower())
for key, gap in ORDEN:
    t += gap
    x = load(f"{A}/proc/{key}.wav", None)
    segs.append((t, x)); wh = W[key]; toks = TXT[key].split()
    a = [norm(w[0]) for w in wh]; b = [norm(w) for w in toks]; tim = [None] * len(toks)
    for opc, a1, a2, b1, b2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if opc == "equal":
            for j in range(b2 - b1): tim[b1 + j] = (wh[a1 + j][1], wh[a1 + j][2])
        elif opc == "replace":
            s0, e0 = wh[a1][1], wh[a2 - 1][2]; n = b2 - b1
            for j in range(n): tim[b1 + j] = (s0 + (e0 - s0) * j / n, s0 + (e0 - s0) * (j + 1) / n)
    for j in range(len(toks)):
        if tim[j] is None:
            p = tim[j - 1] if j and tim[j - 1] else (0, 0.2); tim[j] = (p[1], p[1] + 0.15)
    words = [[w, round(t + s, 3), round(t + e, 3)] for w, (s, e) in zip(toks, tim)]
    out.append({"key": key, "words": words})
    dur = len(x) / SR; timeline.append({"key": key, "start": round(t, 3), "end": round(t + dur, 3), "text": TXT[key]}); t += dur
TOTAL = round(t + 1.4, 2)
v = np.zeros(int(TOTAL * SR) + SR)
for s, x in segs: i0 = int(s * SR); v[i0:i0 + len(x)] += x / max(1e-6, np.abs(x).max())
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f64le", "-ar", str(SR), "-ac", "1", "-i", "-", "assets/narracion.wav"], input=v.tobytes(), check=True)
SUBS = []
for ln in out:
    g = []
    for w in ln["words"]:
        g.append(w)
        if len(g) >= 4 or re.search(r"[.,:;?!…»]$", w[0]) and len(g) >= 2: SUBS.append(g); g = []
    if g:
        if SUBS and len(g) == 1 and len(SUBS[-1]) < 5 and SUBS[-1][-1][2] > ln["words"][0][1]: SUBS[-1].append(g[0])
        else: SUBS.append(g)
open("lib/words.js", "w").write("window.SUBS=" + json.dumps([{"s": g[0][1], "e": g[-1][2], "w": g} for g in SUBS], ensure_ascii=False) + ";\n")
json.dump({"total": TOTAL, "lineas": timeline, "palabras": out}, open("audio/linea_tiempo.json", "w"), ensure_ascii=False, indent=1)
for x in timeline: print(f'{x["key"]:3} {x["start"]:6.2f}-{x["end"]:6.2f}  {x["text"][:70]}')
print("TOTAL", TOTAL)
