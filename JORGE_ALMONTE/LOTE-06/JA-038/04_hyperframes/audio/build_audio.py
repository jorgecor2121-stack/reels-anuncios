# Sonido de «La IA puede crear un negocio, pero no puede hacer esto por ti»: colchón suave, pulso ligero,
# un sonido por cada objeto que aparece, golpes en «el problema» y «la herramienta», venta = campanita.
import subprocess, numpy as np
SR = 48000; DUR = 64.0; N = int(SR * DUR); SFX = "/home/user/.agents/skills/media-use/audio/assets/sfx"
rng = np.random.default_rng(738); tt = np.arange(N) / SR
def load(f):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).astype(float)
S = {k: load(f"{SFX}/{k}.mp3") for k in ["pop", "click", "click-soft", "chime", "sparkle", "ping", "whoosh", "whoosh-short", "whoosh-cinematic", "impact-bass-1", "impact-bass-2", "error", "key-press", "riser"]}
fx = np.zeros(N)
def add(k, t, g):
    x = S[k] if isinstance(k, str) else k
    i = int(t * SR); n = min(len(x), N - i)
    if n > 0: fx[i:i + n] += x[:n] * g

# colchón: Am – F – C – G, 4 s cada acorde, ondas suaves
CH = [[220.0, 261.6, 329.6], [174.6, 220.0, 261.6], [130.8, 196.0, 261.6], [196.0, 246.9, 293.7]]
pad = np.zeros(N)
for i in range(int(DUR / 4) + 1):
    a, b = int(i * 4 * SR), min(N, int((i + 1) * 4 * SR) + SR // 2)
    if a >= N: break
    x = np.arange(b - a) / SR; e = np.minimum(1, x / 0.8) * np.minimum(1, (b - a) / SR - x) ** 0.5
    for fr in CH[i % 4]: pad[a:b] += e * (np.sin(2 * np.pi * fr * x) + 0.3 * np.sin(2 * np.pi * fr * 2 * x)) / 3
pad = np.convolve(pad, np.ones(60) / 60, "same")
# pulso ligero a 120 BPM (corcheas) que mantiene el ritmo
tick = np.zeros(N); n = int(0.03 * SR); w = rng.standard_normal(n) * np.exp(-np.arange(n) / (0.006 * SR))
w = w - np.convolve(w, np.ones(8) / 8, "same")
for k in range(int(DUR / 0.25)):
    i = int(k * 0.25 * SR)
    if i + n < N: tick[i:i + n] += w * (1.0 if k % 2 == 0 else 0.5)
kick = np.zeros(N); n = int(0.25 * SR); x = np.arange(n) / SR; kk = np.sin(2 * np.pi * (55 + 60 * np.exp(-x / 0.03)) * x) * np.exp(-x / 0.12)
for k in range(int(DUR / 0.5)):
    i = int(k * 0.5 * SR)
    if i + n < N: kick[i:i + n] += kk
# la música baja en los momentos de tensión y se apaga antes de la pregunta
LX = [0, 13.9, 14.0, 15.6, 15.8, 31.0, 43.1, 52.3, 58.2, 58.4, 64]
LY = [1, 1, 0.25, 0.25, 0.9, 1, 0.8, 0.9, 0.9, 0.35, 0.35]
lvl = np.interp(tt, LX, LY)
beat_on = np.interp(tt, [0, 13.9, 14.0, 15.6, 15.8, 58.2, 58.4, 64], [1, 1, 0, 0, 1, 1, 0, 0])

# 1 · gancho
add("impact-bass-1", 0.0, 0.5); add("sparkle", 0.05, 0.35)
for t0 in [0.4, 0.95, 1.5, 2.05]: add("pop", t0, 0.45)
add("whoosh-short", 2.55, 0.3)
for t0 in [4.45, 5.35, 6.25]: add("click", t0, 0.45)
# 2 · crear, publicar, vender
add("whoosh", 7.2, 0.3)
for k in range(18): add("key-press", 7.5 + k * 0.17 + 0.03 * np.sin(k), 0.08)
for t0 in [8.0, 9.35, 10.63, 12.29]: add("pop", t0, 0.45)
add("chime", 13.03, 0.5)
# 3 · el problema
add("whoosh-cinematic", 13.75, 0.35); add("impact-bass-2", 14.82, 0.6); add("error", 14.85, 0.25)
add("pop", 15.7, 0.4)
for k in range(3): add("pop", 16.14 + k * 0.03, 0.3)
for k in range(7): add("click-soft", 16.58 + k * 0.03, 0.35)
for k in range(7): add("pop", 17.52 + k * 0.07, 0.2)
for k in range(24): add("click-soft", 19.3 + k * 0.12, 0.12)   # pasos de los clientes
add("impact-bass-1", 20.38, 0.45)
# 4 · la IA construye
add("whoosh", 22.2, 0.3)
for k in range(15): add("click", 22.6 + k * 0.21, 0.18)       # el robot martilla
add("sparkle", 25.6, 0.35); add("pop", 26.0, 0.3); add("pop", 26.5, 0.4)
add("ping", 27.65, 0.3); add("whoosh-short", 28.6, 0.3); add("sparkle", 28.95, 0.4); add("chime", 29.9, 0.55)
# 5 · generar contenido vs. resolver problemas
add("whoosh", 31.0, 0.3)
for k in range(46): add("click-soft", 31.9 + k / 7, 0.1)
add("pop", 35.53, 0.35); add("pop", 35.75, 0.35); add("pop", 37.27, 0.4)
add("sparkle", 38.6, 0.45); add("pop", 39.69, 0.4); add("riser", 40.2, 0.15); add("chime", 41.99, 0.55)
# 6 · aprender IA… entender personas
add("whoosh", 43.05, 0.3); add("ping", 43.9, 0.35); add("click", 46.11, 0.4)
n = int(0.5 * SR); x = np.arange(n) / SR
fx[int(47.3 * SR):int(47.3 * SR) + n] += 0.35 * np.sin(2 * np.pi * (520 - 360 * x / 0.5) * x) * np.exp(-x / 0.25)   # la pantalla se apaga
add("pop", 48.78, 0.4); add("sparkle", 50.52, 0.4); add("chime", 55.3, 0.3)
# 7 · la pregunta
add("whoosh-cinematic", 58.15, 0.35)
for t0 in [58.5, 59.19, 60.07]: add("pop", t0, 0.4)
add("pop", 61.11, 0.45); add("sparkle", 61.2, 0.3)

voice = load("assets/narracion.wav"); v = np.zeros(N); v[: min(N, len(voice))] = voice[:N]
v /= max(1e-6, np.abs(v).max()); v = np.tanh(v * 2.2) / np.tanh(2.2)   # voz al frente
music = lvl * (pad * 0.55 + beat_on * (tick * 0.05 + kick * 0.18))
mix = v * 1.0 + fx * 0.11 + music * 0.07
mix /= max(1e-6, np.abs(mix).max()) / 0.9
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f64le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-13:TP=-1.0:LRA=9", "-ar", "48000", "-ac", "2", "assets/audio.wav"], input=mix.tobytes(), check=True)
print("ok")
