# Sonido de «La llamada · Parte 1»: vibración, silencio, alerta grave, notificaciones, reloj, pulso progresivo,
# silencio, voz telefónica, corte abrupto de la llamada, alerta digital, golpe grave y corte a negro
import subprocess, numpy as np
SR = 48000; DUR = 76.04; N = int(SR * DUR); SFX = "/home/user/.agents/skills/media-use/audio/assets/sfx"
rng = np.random.default_rng(642); tt = np.arange(N) / SR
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
lvl = np.interp(tt, [0, 3, 18.3, 18.4, 25, 33, 40, 49.3, 49.4, 50.4, 53.5, 53.55, 55.9, 61.8, 65.85, 65.9, 66.6, 76.1], [0.03, 0.02, 0.03, 0.09, 0.11, 0.13, 0.15, 0.17, 0, 0.12, 0.18, 0, 0.04, 0.10, 0.14, 0, 0.04, 0.03])
pulse_rate = np.interp(tt, [0, 18, 30, 45, 53, 60, 66], [0.8, 1.0, 1.4, 1.8, 2.2, 1.2, 1.8])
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
# 0–11: vibra en la mesa (con la alerta grave del gancho), luego en la mano; tono suave; la acepto
for k in range(3): buzz(0.15 + k, g=0.6)
grave(0.35, 0.45)
for k in range(3, 10): buzz(0.15 + k, 0.4, 0.28)
add(load(f"{SFX}/click.mp3"), 10.45, 0.5); add(load(f"{SFX}/whoosh-short.mp3"), 10.95, 0.25)
# 11–18: lo que sabía de mí
add(load(f"{SFX}/pop.mp3"), 12.15, 0.35); add(load(f"{SFX}/pop.mp3"), 13.35, 0.35)
add(load(f"{SFX}/whoosh.mp3"), 14.15, 0.2); add(load(f"{SFX}/ping.mp3"), 16.3, 0.3)
# 18.4: alerta de seguridad
grave(18.4, 0.6); add(load(f"{SFX}/glitch-1.mp3"), 18.4, 0.3); add(load(f"{SFX}/error.mp3"), 20.3, 0.35)
# 21.9–25.3: el reloj de los 3 minutos
for i in range(14): add(load(f"{SFX}/click-soft.mp3"), 21.95 + i * 0.25, 0.3 if i % 2 == 0 else 0.18)
add(load(f"{SFX}/riser.mp3")[: int(2.0 * SR)], 25.4, 0.15)
# 28: notificación · 30: transferencia (golpe con el sello «yo no hice esto»)
add(load(f"{SFX}/notification.mp3"), 28.0, 0.55)
grave(30.0, 0.6); add(beep(740, d=0.18, n=3, gap=0.1), 30.05, 0.3)
add(load(f"{SFX}/impact-bass-2.mp3"), 31.4, 0.5)
# 34.6: la línea se abre para su voz
add(load(f"{SFX}/click-soft.mp3"), 34.5, 0.4)
# 40–44: el saldo cae
for a in [41.2, 41.8, 42.4]: add(load(f"{SFX}/error.mp3"), a, 0.3)
for i in range(40): add(kp, 41.2 + i * 0.07, 0.1)
# la frase: fallos de la línea, silencio total y la voz
add(load(f"{SFX}/glitch-3.mp3"), 48.3, 0.3); add(load(f"{SFX}/glitch-2.mp3"), 51.0, 0.25); add(load(f"{SFX}/glitch-1.mp3"), 52.9, 0.3)
# 53.55: corte abrupto de la llamada (tres tonos de colgado) y nada
add(load(f"{SFX}/click.mp3"), 53.55, 0.6); add(beep(480, d=0.16, n=3, gap=0.12), 53.65, 0.35)
# 55.9–61.8: intento entrar; sesión expirada
for i in range(8): add(kp, 56.0 + i * 0.15, 0.3)
add(load(f"{SFX}/error.mp3"), 58.0, 0.45); add(load(f"{SFX}/impact-bass-1.mp3"), 58.0, 0.3)
# 61.8: último acceso hace 38 segundos
grave(61.8, 0.55); add(load(f"{SFX}/impact-bass-2.mp3"), 62.75, 0.45)
for i in range(4): add(load(f"{SFX}/click-soft.mp3"), 62.0 + i, 0.25)
# 65.9: alerta digital, golpe grave y corte a negro
grave(65.9, 0.7); add(load(f"{SFX}/glitch-2.mp3"), 65.9, 0.35)
# cierre A/B
add(load(f"{SFX}/whoosh.mp3"), 66.6, 0.3); add(load(f"{SFX}/pop.mp3"), 67.4, 0.35); add(load(f"{SFX}/pop.mp3"), 68.8, 0.35)
add(load(f"{SFX}/ping.mp3"), 70.1, 0.3); add(load(f"{SFX}/sparkle.mp3"), 72.45, 0.3)
# silencio de la sala: tras el corte de la llamada (53.55–55.9) y en el corte final (65.9–66.6)
ambg = np.ones(N); ambg[((tt >= 53.55) & (tt < 55.9)) | ((tt >= 65.9) & (tt < 66.6)) | ((tt >= 49.4) & (tt < 50.4))] = 0.0
voice = load("assets/narracion.wav"); v = np.zeros(N); v[: min(N, len(voice))] = voice[:N]
v /= max(1e-6, np.abs(v).max()); v = np.tanh(v * 2.2) / np.tanh(2.2)   # voz al frente: normalizada y comprimida
mix = v * 1.0 + fx * 0.09 + (amb * ambg + drone) * 0.07   # pedido de Jorge (8-dic): la voz mucho más alta que el ambiente
mix /= max(1e-6, np.abs(mix).max()) / 0.9
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f64le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-13:TP=-1.0:LRA=9", "-ar", "48000", "-ac", "2", "assets/audio.wav"], input=mix.tobytes(), check=True)
print("ok")
