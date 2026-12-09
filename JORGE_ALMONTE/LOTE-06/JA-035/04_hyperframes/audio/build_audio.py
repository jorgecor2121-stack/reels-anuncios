# Sonido de «La llamada · Parte 2: El número oficial»: llamada terminada, teclado, tono de llamada saliente, sala en silencio,
# alertas, pulso progresivo, silencio + respiración, notificación, vibración, mensaje, golpe grave y corte a negro
import subprocess, numpy as np
SR = 48000; DUR = 88.0; N = int(SR * DUR); SFX = "/home/user/.agents/skills/media-use/audio/assets/sfx"
rng = np.random.default_rng(645); tt = np.arange(N) / SR
def load(f):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).astype(float)
fx = np.zeros(N)
def add(x, t, g):
    i = int(t * SR); n = min(len(x), N - i)
    if n > 0: fx[i:i + n] += x[:n] * g
def env(x, a=0.005):
    n = len(x); e = np.ones(n); k = int(a * SR); e[:k] = np.linspace(0, 1, k); e[-k:] = np.linspace(1, 0, k); return x * e
# cuarto en silencio (ruido marrón suave + nevera lejana)
br = np.cumsum(rng.standard_normal(N)); br -= np.convolve(br, np.ones(4800) / 4800, "same"); br /= np.abs(br).max()
amb = 0.07 * br + 0.015 * np.sin(2 * np.pi * 60 * tt) + 0.012 * np.sin(2 * np.pi * 120 * tt)
# pulso grave progresivo: nace con la alerta, crece hasta la frase, silencio, vuelve con el giro y se corta con la llamada
lvl = np.interp(tt, [0, 3, 7, 22, 24.8, 35, 42, 44.9, 45.0, 49.4, 49.5, 58, 66, 70, 77.2, 77.3, 77.8, 88], [0.04, 0.02, 0.01, 0.03, 0.09, 0.12, 0.15, 0.15, 0, 0, 0.10, 0.14, 0.16, 0.12, 0.19, 0, 0.04, 0.03])
pulse_rate = np.interp(tt, [0, 22, 35, 45, 50, 66, 77], [0.8, 1.0, 1.4, 1.6, 1.8, 2.0, 2.4])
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
# 0.3: la llamada anterior termina (tres tonos de colgado) + alerta grave del gancho
add(load(f"{SFX}/click.mp3"), 0.25, 0.5); add(beep(480, d=0.16, n=3, gap=0.12), 0.35, 0.35); grave(0.6, 0.4)
# 3.6: marco el número oficial, tecla por tecla (11 dígitos)
for i in range(11): add(beep(1209 if i % 2 else 941, d=0.09, n=1, gap=0.0) + 0, 3.6 + i * 0.27, 0.22)
add(load(f"{SFX}/click-soft.mp3"), 6.75, 0.4)
# 7–10: tono de llamada saliente (dos timbres)
def ring(t):
    n = int(1.2 * SR); x = np.arange(n) / SR; add(env((np.sin(2 * np.pi * 440 * x) + np.sin(2 * np.pi * 480 * x)) * 0.5, 0.02), t, 0.18)
ring(7.1); ring(9.1)
add(load(f"{SFX}/click.mp3"), 12.6, 0.45)   # contestan
# 16.8–22: verificación
add(load(f"{SFX}/key-press.mp3"), 17.0, 0.25); add(load(f"{SFX}/ping.mp3"), 18.1, 0.3); add(load(f"{SFX}/pop.mp3"), 20.1, 0.3)
# 24.8: «nosotros no lo hemos llamado»
grave(24.8, 0.55); add(load(f"{SFX}/impact-bass-2.mp3"), 25.0, 0.4)
# 29.1: la transferencia en revisión; 30.4–33 el silencio de la operadora
add(load(f"{SFX}/whoosh-short.mp3"), 29.0, 0.25)
for i in range(5): add(load(f"{SFX}/click-soft.mp3"), 30.4 + i * 0.6, 0.15)
# 35: dispositivo nuevo · 38: acceso sospechoso
grave(35.0, 0.55); add(load(f"{SFX}/glitch-1.mp3"), 35.0, 0.3); add(load(f"{SFX}/impact-bass-1.mp3"), 38.0, 0.35)
# 40: «no lo reconozco» · 41.6 botón · 42.2 bloquear todo
add(load(f"{SFX}/error.mp3"), 40.0, 0.3); add(load(f"{SFX}/pop.mp3"), 41.6, 0.3); add(load(f"{SFX}/click.mp3"), 42.3, 0.5)
# 45: acceso suspendido: silencio breve y respiración aliviada
add(load(f"{SFX}/ping.mp3"), 45.2, 0.3)
def breath(t, d=1.4, g=0.35):
    n = int(d * SR); x = np.arange(n) / SR; w = rng.standard_normal(n); w = np.convolve(w, np.ones(30) / 30, "same")
    add(w * np.sin(np.pi * x / d) ** 2, t, g)
breath(45.9); breath(47.5, 1.2, 0.25)
# 49.5: notificación · 50.8: recuperación de cuenta en proceso
add(load(f"{SFX}/notification.mp3"), 49.5, 0.55); grave(50.8, 0.6); add(beep(740, d=0.18, n=3, gap=0.1), 50.85, 0.25)
add(load(f"{SFX}/pop.mp3"), 52.4, 0.3)
# 55.4: mi número
add(load(f"{SFX}/impact-bass-2.mp3"), 55.4, 0.45)
# 64.8: solicitud no reconocida
grave(64.8, 0.6); add(load(f"{SFX}/glitch-2.mp3"), 64.8, 0.3)
# 66.5–72: el teléfono vuelve a vibrar
for k in range(6): buzz(66.6 + k, 0.45, 0.45)
add(load(f"{SFX}/impact-bass-1.mp3"), 70.5, 0.35)
# 72.5: escribiendo… · 74.4: mensaje recibido
for i in range(6): add(load(f"{SFX}/key-press.mp3"), 72.5 + i * 0.3, 0.12)
add(load(f"{SFX}/notification.mp3"), 74.4, 0.6); add(load(f"{SFX}/impact-bass-2.mp3"), 74.5, 0.4)
# 77.3: golpe grave y corte a negro
grave(77.3, 0.75); add(load(f"{SFX}/glitch-2.mp3"), 77.3, 0.3)
# cierre A/B
add(load(f"{SFX}/whoosh.mp3"), 77.75, 0.3); add(load(f"{SFX}/pop.mp3"), 78.7, 0.35); add(load(f"{SFX}/pop.mp3"), 79.6, 0.35)
add(load(f"{SFX}/ping.mp3"), 82.1, 0.3); add(load(f"{SFX}/sparkle.mp3"), 84.15, 0.3)
# silencio de la sala: en el alivio (45–49.4) y en el corte (77.3–77.8)
ambg = np.ones(N); ambg[((tt >= 45.0) & (tt < 49.4)) | ((tt >= 77.3) & (tt < 77.8))] = 0.3
voice = load("assets/narracion.wav"); v = np.zeros(N); v[: min(N, len(voice))] = voice[:N]
v /= max(1e-6, np.abs(v).max()); v = np.tanh(v * 2.2) / np.tanh(2.2)   # voz al frente: normalizada y comprimida
mix = v * 1.0 + fx * 0.09 + (amb * ambg + drone) * 0.07   # pedido de Jorge (8-dic): la voz mucho más alta que el ambiente
mix /= max(1e-6, np.abs(mix).max()) / 0.9
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f64le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-13:TP=-1.0:LRA=9", "-ar", "48000", "-ac", "2", "assets/audio.wav"], input=mix.tobytes(), check=True)
print("ok")
