# Sonido de «La llamada · Parte 4: El verdadero número»: destello del gancho, la sucursal, el monitor, la línea interna,
# el teléfono de la ejecutiva, el mensaje, golpe grave y corte a negro
import subprocess, numpy as np
SR = 48000; DUR = 72.0; N = int(SR * DUR); SFX = "/home/user/.agents/skills/media-use/audio/assets/sfx"
rng = np.random.default_rng(737); tt = np.arange(N) / SR
def load(f):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).astype(float)
fx = np.zeros(N)
def add(x, t, g):
    addN(x, t, g)
def addN(x, t, g):   # tiempo nuevo (sin mapear)
    i = int(t * SR); n = min(len(x), N - i)
    if n > 0: fx[i:i + n] += x[:n] * g
def env(x, a=0.005):
    n = len(x); e = np.ones(n); k = int(a * SR); e[:k] = np.linspace(0, 1, k); e[-k:] = np.linspace(1, 0, k); return x * e
# sala del banco (ruido marrón suave + zumbido de fluorescentes)
br = np.cumsum(rng.standard_normal(N)); br -= np.convolve(br, np.ones(4800) / 4800, "same"); br /= np.abs(br).max()
amb = 0.07 * br + 0.015 * np.sin(2 * np.pi * 60 * tt) + 0.012 * np.sin(2 * np.pi * 120 * tt)
# pulso grave progresivo: nace con la alerta, crece hasta la frase, silencio, vuelve con el giro y se corta con la llamada
LX = [0, 3.4, 7, 10.4, 21, 27.5, 31.2, 31.3, 32.9, 36.4, 40.5, 44, 48.2, 52.8, 57.8, 61.4, 61.45, 61.7, 72]
LY = [0.10, 0.03, 0.02, 0.02, 0.04, 0.07, 0.10, 0.0, 0.03, 0.12, 0.14, 0.16, 0.10, 0.16, 0.20, 0.22, 0.0, 0.04, 0.03]
lvl = np.interp(tt, LX, LY)
pulse_rate = np.interp(tt, [0, 10, 27, 36, 44, 52, 61.4], [1.6, 0.8, 1.0, 1.5, 1.8, 2.0, 2.6])
ph = np.cumsum(pulse_rate) / SR
pulse = 0.55 + 0.45 * np.cos(2 * np.pi * ph) ** 8
drone = lvl * pulse * (np.sin(2 * np.pi * 41.2 * tt) + 0.5 * np.sin(2 * np.pi * 61.7 * tt + np.sin(tt * 0.7)))
def beep(f, d=0.12, n=2, gap=0.08):
    one = np.sin(2 * np.pi * f * np.arange(int(d * SR)) / SR) * np.exp(-np.arange(int(d * SR)) / (0.05 * SR))
    out = np.zeros(int((d + gap) * SR * n))
    for k in range(n): out[int(k * (d + gap) * SR): int(k * (d + gap) * SR) + len(one)] += one
    return out
def grave(t, g=0.5):   # alerta digital grave
    n = int(0.9 * SR); x = np.arange(n) / SR
    s = (np.sign(np.sin(2 * np.pi * 110 * x)) * 0.3 + np.sin(2 * np.pi * 55 * x)) * np.exp(-x / 0.5)
    add(env(s), t, g); add(load(f"{SFX}/impact-bass-1.mp3"), t, g * 0.8)
typ = load(f"{SFX}/typing.mp3"); kp = load(f"{SFX}/key-press.mp3")
def buzz(t, d=0.45, g=0.5):   # vibración del teléfono sobre la mesa
    n = int(d * SR); x = np.arange(n) / SR
    s = (np.sign(np.sin(2 * np.pi * 172 * x)) * 0.5 + np.sin(2 * np.pi * 86 * x)) * (0.75 + 0.25 * rng.random(n))
    add(env(np.convolve(s, np.ones(12) / 12, "same"), 0.02), t, g)
def breath(t, d=1.4, g=0.35):
    n = int(d * SR); x = np.arange(n) / SR; w = rng.standard_normal(n); w = np.convolve(w, np.ones(30) / 30, "same")
    add(w * np.sin(np.pi * x / d) ** 2, t, g)

# 0–3.4: el gancho (destello del monitor: línea interna)
grave(0.2, 0.55); add(load(f"{SFX}/glitch-3.mp3"), 0.2, 0.4); add(load(f"{SFX}/glitch-1.mp3"), 0.9, 0.35)
add(load(f"{SFX}/whoosh-cinematic.mp3"), 3.25, 0.35)
add(load(f"{SFX}/pop.mp3"), 5.0, 0.25)                                         # visto · no respondí
add(load(f"{SFX}/whoosh-short.mp3"), 6.9, 0.25); add(load(f"{SFX}/notification.mp3"), 7.6, 0.45)   # 8:02 · llegaste
# 10.4–21: la sucursal: murmullo, el sistema de turnos
crowd = np.convolve(rng.standard_normal(N), np.ones(240) / 240, "same"); crowd *= 0.6 + 0.4 * np.sin(2 * np.pi * 0.31 * tt) * np.sin(2 * np.pi * 0.13 * tt)
crowd /= np.abs(crowd).max(); cg = np.interp(tt, [10.2, 10.6, 27.4, 27.8, 61.4, 61.45], [0, 1, 1, 0.5, 0.5, 0])
def dingdong(t, g=0.35):
    n = int(0.6 * SR); x = np.arange(n) / SR; e = np.exp(-x / 0.25)
    add(np.sin(2 * np.pi * 784 * x) * e, t, g); add(np.sin(2 * np.pi * 622 * x) * e, t + 0.32, g)
add(load(f"{SFX}/click.mp3"), 13.1, 0.35); dingdong(14.2, 0.22); dingdong(15.1, 0.22); dingdong(19.0, 0.45)
add(load(f"{SFX}/whoosh-short.mp3"), 20.9, 0.25)
# 21–27.5: el reporte (teclado de fondo y cada punto)
add(typ[: int(1.2 * SR)], 21.1, 0.2)
for t0 in (22.3, 23.2, 24.0): add(load(f"{SFX}/pop.mp3"), t0, 0.28)
add(load(f"{SFX}/error.mp3"), 25.9, 0.35)
# 28.4–30.1: escribe el número · 30.3: buscando · 31.3: silencio
for i in range(17): add(kp, 28.4 + i * 0.1, 0.12)
add(load(f"{SFX}/click.mp3"), 30.25, 0.35)
hum = np.sin(2 * np.pi * 220 * tt) * 0.5 + np.sin(2 * np.pi * 330 * tt) * 0.3; hg = ((tt >= 30.3) & (tt < 31.3)).astype(float)
# 33.2–37.7: resultado · 35.5: no es una persona · 36.4: extensión
add(load(f"{SFX}/pop.mp3"), 33.2, 0.28); add(load(f"{SFX}/pop.mp3"), 34.3, 0.28)
grave(35.5, 0.45); add(load(f"{SFX}/impact-bass-2.mp3"), 36.4, 0.5)
# 41.8: línea interna (el golpe más fuerte antes del final)
add(load(f"{SFX}/riser.mp3"), 39.6, 0.25); grave(41.8, 0.7); add(load(f"{SFX}/glitch-2.mp3"), 41.8, 0.35)
breath(44.3, 1.4, 0.35)
# 49.2–51.2: marca a seguridad (tonos) · 51.73: se detiene
def dtmf(t, a, b):
    n = int(0.16 * SR); x = np.arange(n) / SR; add(env((np.sin(2 * np.pi * a * x) + np.sin(2 * np.pi * b * x)) * 0.5, 0.01), t, 0.2)
for k, (a, b) in enumerate([(697, 1209), (770, 1336), (941, 1336), (941, 1336)]): dtmf(49.2 + k * 0.5, a, b)
# 52.8: su pantalla se ilumina y vibra
add(load(f"{SFX}/notification.mp3"), 52.8, 0.5)
for k in range(2): buzz(52.85 + k * 0.9, 0.4, 0.45)
add(load(f"{SFX}/impact-bass-1.mp3"), 55.9, 0.35)
for i in range(3): add(kp, 56.1 + i * 0.4, 0.1)
# 57.85: «Él no es el dueño de la cuenta» · 60: sello
add(load(f"{SFX}/notification.mp3"), 57.85, 0.55); add(load(f"{SFX}/impact-bass-2.mp3"), 57.95, 0.5); grave(60.0, 0.5)
# 61.45: golpe grave y corte a negro · cierre A/B
grave(61.45, 0.8); add(load(f"{SFX}/glitch-2.mp3"), 61.45, 0.3)
add(load(f"{SFX}/whoosh.mp3"), 61.75, 0.3); add(load(f"{SFX}/pop.mp3"), 62.1, 0.35); add(load(f"{SFX}/pop.mp3"), 63.42, 0.35)
add(load(f"{SFX}/ping.mp3"), 65.7, 0.3); add(load(f"{SFX}/sparkle.mp3"), 67.64, 0.3)
ambg = np.ones(N); ambg[(tt >= 31.3) & (tt < 32.9)] = 0.3; ambg[(tt >= 61.45) & (tt < 61.7)] = 0.1
voice = load("assets/narracion.wav"); v = np.zeros(N); v[: min(N, len(voice))] = voice[:N]
v /= max(1e-6, np.abs(v).max()); v = np.tanh(v * 2.2) / np.tanh(2.2)   # voz al frente: normalizada y comprimida
mix = v * 1.0 + fx * 0.09 + (amb * ambg + drone + crowd * cg * 0.35 + hum * hg * 0.04) * 0.07   # la voz mucho más alta que el ambiente (pedido de Jorge)
mix /= max(1e-6, np.abs(mix).max()) / 0.9
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f64le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-13:TP=-1.0:LRA=9", "-ar", "48000", "-ac", "2", "assets/audio.wav"], input=mix.tobytes(), check=True)
print("ok")
