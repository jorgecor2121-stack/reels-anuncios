# Sonido de la parte 2 (Sala 404): aire acondicionado, teclado que se detiene, alerta grave, registros, pulso creciente,
# teclado acelerado al bloquear, silencio + golpe metálico lejano, cámara de seguridad, puerta que se abre, alerta y corte seco a negro
import subprocess, numpy as np
SR = 48000; DUR = 71.0; N = int(SR * DUR); SFX = "/home/user/.agents/skills/media-use/audio/assets/sfx"
rng = np.random.default_rng(404); tt = np.arange(N) / SR
def load(f):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).astype(float)
fx = np.zeros(N)
def add(x, t, g):
    i = int(t * SR); n = min(len(x), N - i)
    if n > 0: fx[i:i + n] += x[:n] * g
def env(x, a=0.005):
    n = len(x); e = np.ones(n); k = int(a * SR); e[:k] = np.linspace(0, 1, k); e[-k:] = np.linspace(1, 0, k); return x * e
# aire acondicionado (ruido marrón + zumbido de 60 Hz)
br = np.cumsum(rng.standard_normal(N)); br -= np.convolve(br, np.ones(4800) / 4800, "same"); br /= np.abs(br).max()
amb = 0.10 * br + 0.025 * np.sin(2 * np.pi * 60 * tt) + 0.012 * np.sin(2 * np.pi * 120 * tt)
# pulso grave progresivo: sube hasta el mensaje, se corta en seco (44.3), vuelve bajo con la cámara y desaparece en el negro
lvl = np.interp(tt, [0, 8, 14, 21, 28, 37, 44.25, 44.3, 47.6, 50, 55, 59.15, 59.2, 62.6, 71], [0.04, 0.05, 0.07, 0.09, 0.12, 0.14, 0.16, 0, 0, 0.06, 0.12, 0.15, 0, 0.04, 0.03])
pulse_rate = np.interp(tt, [0, 14, 28, 44, 50, 59], [0.8, 1.0, 1.4, 1.8, 1.2, 2.0])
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
typ = load(f"{SFX}/typing.mp3")
# 0–8: teclado que se detiene, rastreo, alerta grave con «ORIGEN: INTERNO»
add(env(typ[: int(0.5 * SR)]), 0.0, 0.5)
add(beep(1175, n=1), 0.1, 0.25); add(beep(1318, n=1), 0.95, 0.2)
grave(2.2, 0.55); add(load(f"{SFX}/glitch-2.mp3"), 2.2, 0.25)
# 8–14: la ruta entra al edificio
add(load(f"{SFX}/whoosh-short.mp3"), 8.1, 0.3); add(load(f"{SFX}/error.mp3"), 9.3, 0.35)
add(load(f"{SFX}/whoosh.mp3"), 10.1, 0.25); add(beep(880, n=3), 11.2, 0.35)
# 14–21: registros entrando y el usuario eliminado
for i in range(7): add(load(f"{SFX}/click-soft.mp3"), 14.0 + i * 0.28, 0.35)
add(load(f"{SFX}/ping.mp3"), 16.4, 0.3)
for a in [17.4, 18.3, 19.5]: add(load(f"{SFX}/click.mp3"), a, 0.4)
add(load(f"{SFX}/error.mp3"), 19.1, 0.4)
# 21–29: teclado acelerado, permiso denegado, pantalla a negro, sesión con su nombre
fast = typ[: int(2.0 * SR)]; idx = (np.arange(int(len(fast) / 1.35)) * 1.35).astype(int); add(env(fast[idx]), 21.3, 0.55)
grave(23.4, 0.6); add(load(f"{SFX}/glitch-1.mp3"), 23.4, 0.4)
add(load(f"{SFX}/whoosh-cinematic.mp3"), 25.0, 0.25)
for i in range(13): add(load(f"{SFX}/key-press.mp3"), 26.5 + i * 0.055, 0.18)
add(load(f"{SFX}/impact-bass-2.mp3"), 27.3, 0.45)
# 29–44: el reloj avanza, notificación, mensaje de NOVA_ADMIN
for i in range(4): add(load(f"{SFX}/click-soft.mp3"), 29.0 + i * 1.0, 0.25)          # tic del reloj
add(load(f"{SFX}/click.mp3"), 31.3, 0.5)
add(load(f"{SFX}/notification.mp3"), 31.7, 0.45)
add(load(f"{SFX}/notification.mp3"), 38.3, 0.4); add(load(f"{SFX}/notification.mp3"), 41.8, 0.4)
# 44.3: silencio, solo el aire; golpe metálico lejano (parciales inarmónicos, filtrado y con cola)
n = int(2.5 * SR); x = np.arange(n) / SR
clang = sum(a * np.sin(2 * np.pi * f * x) * np.exp(-x / d) for f, a, d in [(187, 1, 0.9), (431, 0.6, 0.6), (689, 0.4, 0.4), (1023, 0.25, 0.3), (1490, 0.15, 0.2)])
clang += 0.4 * rng.standard_normal(n) * np.exp(-x / 0.03)
clang = np.convolve(clang, np.ones(18) / 18, "same")
echo = np.zeros(n); echo[int(0.11 * SR):] += clang[: n - int(0.11 * SR)] * 0.35; clang = clang + echo
add(clang, 45.3, 0.33)
# 47.6–53.8: cámara de seguridad (zumbido eléctrico, interferencia, alerta de movimiento)
hum = 0.05 * np.sign(np.sin(2 * np.pi * 50 * np.arange(int(6.2 * SR)) / SR)) * (0.6 + 0.4 * rng.random(int(6.2 * SR)))
add(np.convolve(hum, np.ones(40) / 40, "same"), 47.6, 0.6)
add(load(f"{SFX}/click.mp3"), 47.6, 0.4); add(load(f"{SFX}/glitch-3.mp3"), 51.4, 0.35)
add(beep(988, d=0.15, n=4, gap=0.1), 53.2, 0.45)
# 53.8–59.2: la puerta de la Sala 404 se abre despacio
n = int(3.6 * SR); x = np.arange(n) / SR
creak = np.sin(2 * np.pi * (180 + 70 * np.sin(x * 5) + 25 * np.sin(x * 23)) * x) * (0.3 + 0.7 * np.abs(np.sin(x * 2.1))) * np.exp(-x / 2.5) * 0.4
creak += 0.12 * rng.standard_normal(n) * np.exp(-x / 1.5)
add(env(np.convolve(creak, np.ones(6) / 6, "same"), 0.05), 55.6, 0.45)
add(load(f"{SFX}/riser.mp3")[: int(3.4 * SR)], 55.8, 0.2)
# 59.2: corte seco a negro + alerta digital
grave(59.3, 0.65); add(beep(740, d=0.2, n=3, gap=0.12), 59.35, 0.35)
add(load(f"{SFX}/glitch-2.mp3"), 60.3, 0.3)
# cierre A/B
add(load(f"{SFX}/whoosh.mp3"), 62.6, 0.3); add(load(f"{SFX}/pop.mp3"), 63.0, 0.35); add(load(f"{SFX}/pop.mp3"), 64.3, 0.35)
add(load(f"{SFX}/ping.mp3"), 66.1, 0.3); add(load(f"{SFX}/sparkle.mp3"), 68.36, 0.3)
# en el negro (59.2–62.6) se apaga el aire: corte seco
ambg = np.ones(N); ambg[(tt >= 59.2) & (tt < 62.6)] = 0.0
voice = load("assets/narracion.wav"); v = np.zeros(N); v[: min(N, len(voice))] = voice[:N]
v /= max(1e-6, np.abs(v).max()); v = np.tanh(v * 2.2) / np.tanh(2.2)   # voz al frente: normalizada y comprimida
mix = v * 1.0 + fx * 0.09 + (amb * ambg + drone) * 0.07   # pedido de Jorge (8-dic): la voz mucho más alta que el ambiente
mix /= max(1e-6, np.abs(mix).max()) / 0.9
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f64le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-13:TP=-1.0:LRA=9", "-ar", "48000", "-ac", "2", "assets/audio.wav"], input=mix.tobytes(), check=True)
print("ok")
