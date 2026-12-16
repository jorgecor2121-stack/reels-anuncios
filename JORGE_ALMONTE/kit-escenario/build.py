#!/usr/bin/env python3
"""Arma el proyecto HyperFrames de un reel con el kit «escenario + tarjetas de datos».
Uso: python3 JORGE_ALMONTE/kit-escenario/build.py JORGE_ALMONTE/LOTE-06/JA-NNN
Lee <JA>/04_hyperframes/spec.json, <JA>/02_guion.txt y <JA>/03_audio/narracion.wav."""
import sys, os, json, re, shutil, subprocess, wave, difflib
import numpy as np
KIT = os.path.dirname(os.path.abspath(__file__))
JA = os.path.abspath(sys.argv[1]); P = os.path.join(JA, "04_hyperframes")
spec = json.load(open(os.path.join(P, "spec.json")))
for d in ["lib", "tools", "assets/fonts", "renders"]: os.makedirs(os.path.join(P, d), exist_ok=True)
for f in ["lib/reel.js", "lib/set.js", "lib/datos.js", "lib/subs.js", "tools/shoot.cjs", "assets/gsap.min.js"] + ["assets/fonts/" + x for x in os.listdir(os.path.join(KIT, "assets/fonts"))]:
    shutil.copy(os.path.join(KIT, f), os.path.join(P, f))
open(os.path.join(P, ".gitignore"), "w").write("renders/\nnode_modules/\nsnapshots/\n")
narr = os.path.join(JA, "03_audio/narracion.wav")
tot = json.load(open(os.path.join(JA, "03_audio/tiempos.json")))["total"]
D = round(spec.get("dur", tot + 0.9), 2)

# palabras: guion alineado con los tiempos de whisper
cache = os.path.join(P, "palabras_whisper.json")
if not os.path.exists(cache):
    from faster_whisper import WhisperModel
    a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", narr, "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
    segs, _ = WhisperModel("small", compute_type="int8").transcribe(a, language="es", word_timestamps=True)
    json.dump([[w.word.strip(), w.start, w.end] for s in segs for w in s.words], open(cache, "w"), ensure_ascii=False)
WH = json.load(open(cache))
script = open(os.path.join(JA, "02_guion.txt")).read().split()
norm = lambda w: re.sub(r"[^a-záéíóúñü0-9]", "", w.lower())
sm = difflib.SequenceMatcher(a=[norm(w) for w in script], b=[norm(w[0]) for w in WH], autojunk=False)
T = [None] * len(script)
for blk in sm.get_matching_blocks():
    for k in range(blk.size): T[blk.a + k] = (WH[blk.b + k][1], WH[blk.b + k][2])
# líneas: inicio real de cada frase según tiempos.json (corrige palabras iniciales que whisper se salta)
lines = json.load(open(os.path.join(JA, "03_audio/tiempos.json")))["lines"]
idx = 0
for ln in lines:
    n = len(ln["text"].split())
    if T[idx] is None or abs(T[idx][0] - ln["start"]) > 0.6: T[idx] = (ln["start"] + 0.05, ln["start"] + 0.35)
    end = ln["start"] + ln["duration"]
    if T[idx + n - 1] is None: T[idx + n - 1] = (end - 0.4, end)
    idx += n
# interpolar huecos
i = 0
while i < len(T):
    if T[i] is None:
        j = i
        while T[j] is None: j += 1
        a0 = T[i - 1][1] if i else 0.0; b0 = T[j][0]; n = j - i
        for k in range(n): T[i + k] = (a0 + (b0 - a0) * k / n, a0 + (b0 - a0) * (k + 1) / n)
        i = j
    i += 1
W = [[script[k], round(T[k][0], 2), round(T[k][1], 2)] for k in range(len(script))]
groups, cur = [], []
for k, w in enumerate(W):
    cur.append(w); nx = W[k + 1] if k + 1 < len(W) else None
    if w[0][-1] in ".?!:…" or (w[0][-1] == "," and len(cur) >= 4) or len(cur) >= 7 or (nx and nx[1] - w[2] > 0.45):
        groups.append(cur); cur = []
if cur: groups.append(cur)
# no dejar una palabra suelta
for g in range(1, len(groups)):
    if len(groups[g]) == 1 and len(groups[g - 1]) < 8: groups[g - 1] += groups[g]; groups[g] = []
groups = [g for g in groups if g]
S = [{"s": g[0][1], "e": g[-1][2], "w": g} for g in groups]
open(os.path.join(P, "lib/words.js"), "w").write("window.SUBS=" + json.dumps(S, ensure_ascii=False) + ";\n")
open(os.path.join(P, "spec.js"), "w").write("window.SPEC=" + json.dumps(spec, ensure_ascii=False) + ";\n")
open(os.path.join(P, "config.js"), "w").write(f"""window.REEL_CONFIG = {{ W: 1080, H: 1920, DURATION: {D}, FPS: 30, BPM: 120,
  C: {{ dark: "#1A0B0E", red: "#E01E37", yellow: "#FFC23D", light: "#FFFFFF" }},
  FONT: {{ display: '"Archivo", sans-serif', serif: '"Instrument Serif", serif', mono: '"JetBrains Mono", monospace' }},
  SAFE: {{ L: 108, R: 108, T: 150, B: 340 }}, BRAND: "@jorgealmonteia", SUBTITLE: "", HUD: false, SECTIONS: [] }};\n""")
open(os.path.join(P, "index.html"), "w").write(f"""<!doctype html>
<html lang="es"><head><meta charset="UTF-8" /><meta name="viewport" content="width=1080, height=1920" />
<title>{spec.get('titulo', 'Reel')}</title><script src="assets/gsap.min.js"></script>
<style>
@font-face {{ font-family: "Archivo"; src: url("assets/fonts/Archivo.woff2") format("woff2"); font-weight: 100 900; font-stretch: 62% 125%; }}
@font-face {{ font-family: "JetBrains Mono"; src: url("assets/fonts/JetBrainsMono.woff2") format("woff2"); font-weight: 100 800; }}
html, body {{ margin: 0; background: #1A0B0E; }}
#root {{ position: relative; width: 1080px; height: 1920px; overflow: hidden; -webkit-font-smoothing: antialiased; }}
#stage {{ position: absolute; inset: 0; background: #1A0B0E; }} #scenes, #hud {{ position: absolute; inset: 0; }}
</style></head><body>
<div id="root" data-composition-id="main" data-width="1080" data-height="1920" data-duration="{D}" data-fps="30">
  <section id="stage" class="clip" data-start="0" data-duration="{D}" data-track-index="1"><div id="scenes"></div><div id="hud"></div></section>
  <audio id="mix" src="assets/audio.wav" data-start="0" data-duration="{D}" data-track-index="2"></audio>
</div>
<script src="config.js"></script><script src="spec.js"></script><script src="lib/reel.js"></script><script src="lib/words.js"></script>
<script src="lib/set.js"></script><script src="lib/datos.js"></script><script src="lib/subs.js"></script>
<script>window.__timelines = window.__timelines || {{}}; window.__timelines["main"] = REEL.boot();</script>
</body></html>
""")
# audio: voz + cama grave + «pop» en cada elemento que entra
sr = 48000
v = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", narr, "-f", "s16le", "-ac", "1", "-ar", str(sr), "-"], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
out = np.zeros(int(sr * D), np.float32); out[:min(len(v), len(out))] += v[:len(out)]
t = np.arange(len(out)) / sr
bed = 0.035 * np.sin(2 * np.pi * 55 * t) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.25 * t)) + 0.02 * np.sin(2 * np.pi * 82.4 * t)
out += bed * np.clip(t / 1.5, 0, 1) * np.clip((D - t) / 1.5, 0, 1)
pops = sorted({round(it["t"], 2) for it in spec["items"] if it["k"] not in ("note",)})
for it in spec["items"]:
    for sub in it.get("bubbles", []) + it.get("opts", []) + it.get("marks", []) + it.get("rows", []): pops.append(round(sub["t"], 2))
    for key in ("hiAt", "sentAt"):
        if key in it: pops.append(it[key])
merged = []
for p in sorted(set(pops)):
    if not merged or p - merged[-1] > 0.15: merged.append(p)
for p in merged:
    n = int(0.09 * sr); tt = np.arange(n) / sr
    s = 0.12 * np.sin(2 * np.pi * np.cumsum(900 * np.exp(-tt * 30) + 300) / sr) * np.exp(-tt * 45)
    i = int(p * sr); m = min(n, len(out) - i)
    if m > 0: out[i:i + m] += s[:m]
out = out / max(1, np.abs(out).max() / 0.95)
w = wave.open(os.path.join(P, "assets/audio.wav"), "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
w.writeframes((out * 32767).astype(np.int16).tobytes()); w.close()
print(f"ok · {D} s · {len(S)} subtítulos · {len(merged)} pops")
for g in S: print(f"  {g['s']:5.2f} " + " ".join(f"{x[0]}@{x[1]}" for x in g["w"]))
