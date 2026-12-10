# Sonido de «La llamada · Parte 3: La recuperación de cuenta»: el mensaje, la espera, la llamada con el banco, silencio,
# correo, contraseña cambiada, segunda llamada, caso inexistente, vibración, mensaje, golpe grave y corte a negro
import subprocess, numpy as np
INS = [(31.6, 7.4), (46.3, 7.99), (58.4, 11.17)]   # (tiempo viejo, duración del inserto): versión de 1:45
def F(t): return t + sum(d for o, d in INS if t >= o)
SR = 48000; DUR = 106.0; N = int(SR * DUR); SFX = "/home/user/.agents/skills/media-use/audio/assets/sfx"
rng = np.random.default_rng(720); tt = np.arange(N) / SR
def load(f):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).astype(float)
fx = np.zeros(N)
def add(x, t, g):
    addN(x, F(t), g)
def addN(x, t, g):   # tiempo nuevo (sin mapear)
    i = int(t * SR); n = min(len(x), N - i)
    if n > 0: fx[i:i + n] += x[:n] * g
def env(x, a=0.005):
    n = len(x); e = np.ones(n); k = int(a * SR); e[:k] = np.linspace(0, 1, k); e[-k:] = np.linspace(1, 0, k); return x * e
# cuarto en silencio (ruido marrón suave + nevera lejana)
br = np.cumsum(rng.standard_normal(N)); br -= np.convolve(br, np.ones(4800) / 4800, "same"); br /= np.abs(br).max()
amb = 0.07 * br + 0.015 * np.sin(2 * np.pi * 60 * tt) + 0.012 * np.sin(2 * np.pi * 120 * tt)
# pulso grave progresivo: nace con la alerta, crece hasta la frase, silencio, vuelve con el giro y se corta con la llamada
LX = [0, 3, 7, 20, 25.4, 25.5, 31.59, 31.6, 34, 38.9, 39.0, 39.4, 45.4, 51.4, 53.6, 53.7, 55, 60.1, 61.6, 66, 72.1, 73.7, 75, 79, 83.6, 85, 87.6, 92.6, 96.76, 96.81, 97.3, 106]
LY = [0.04, 0.02, 0.02, 0.04, 0.06, 0, 0, 0.02, 0.03, 0.04, 0.05, 0.05, 0.10, 0.14, 0.10, 0.10, 0.10, 0.18, 0.10, 0.12, 0.16, 0.12, 0.10, 0.14, 0.18, 0.14, 0.12, 0.16, 0.20, 0, 0.04, 0.03]
lvl = np.interp(tt, LX, LY)
pulse_rate = np.interp(tt, [0, 25, 39, 51, 72, 80, 85, 92, 96.8], [0.8, 0.9, 1.0, 1.6, 1.8, 1.9, 2.0, 2.1, 2.5])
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
# 0.3: alerta grave del gancho sobre el mensaje de la parte 2
grave(0.4, 0.45); add(load(f"{SFX}/notification.mp3"), 0.3, 0.3)
# 10.2 / 11.9: no bloqueo, no respondo
add(load(f"{SFX}/pop.mp3"), 10.2, 0.3); add(load(f"{SFX}/pop.mp3"), 11.9, 0.3)
# 15.5: investigación abierta · 17.3: número de caso · 21.8: la indicación
add(load(f"{SFX}/ping.mp3"), 15.5, 0.3); add(load(f"{SFX}/pop.mp3"), 17.3, 0.3); add(load(f"{SFX}/whoosh-short.mp3"), 21.7, 0.25)
# 25.5: cuelgo (tres tonos) · silencio de verdad hasta 31.6 (respiro)
add(load(f"{SFX}/click.mp3"), 25.5, 0.5); add(beep(480, d=0.16, n=3, gap=0.12), 25.6, 0.3)
def breath(t, d=1.4, g=0.35):
    n = int(d * SR); x = np.arange(n) / SR; w = rng.standard_normal(n); w = np.convolve(w, np.ones(30) / 30, "same")
    add(w * np.sin(np.pi * x / d) ** 2, t, g)
breath(28.4); breath(30.2, 1.2, 0.25)
for i in range(4): add(load(f"{SFX}/click-soft.mp3"), 32.1 + i, 0.18)   # el reloj: 7:20
# 33.4: llega el correo · 38: yo no aprobé nada
add(load(f"{SFX}/notification.mp3"), 33.4, 0.55); grave(38.0, 0.55); add(load(f"{SFX}/impact-bass-2.mp3"), 38.1, 0.4)
# 40.8: ingresando… · 42.2: error · 44: contraseña cambiada
for i in range(10): add(load(f"{SFX}/key-press.mp3"), 40.0 + i * 0.07, 0.12)
add(load(f"{SFX}/click.mp3"), 40.8, 0.4); add(load(f"{SFX}/error.mp3"), 42.2, 0.45); grave(44.0, 0.55); add(load(f"{SFX}/glitch-1.mp3"), 44.0, 0.3)
# 46.4–49: llamo otra vez (timbres)
def ring(t):
    n = int(1.2 * SR); x = np.arange(n) / SR; add(env((np.sin(2 * np.pi * 440 * x) + np.sin(2 * np.pi * 480 * x)) * 0.5, 0.02), t, 0.16)
ring(46.6); add(load(f"{SFX}/click.mp3"), 48.4, 0.4)
add(load(f"{SFX}/pop.mp3"), 52.0, 0.3)
# 56.7: caso inexistente
grave(56.7, 0.65); add(load(f"{SFX}/glitch-2.mp3"), 56.7, 0.3)
# 60.2: ¿con quién hablé? · 63.7–66.9: vibra · 64.7 aviso · 65.8 el mismo número
add(load(f"{SFX}/impact-bass-1.mp3"), 60.6, 0.35)
for k in range(3): buzz(63.75 + k, 0.45, 0.45)
add(load(f"{SFX}/notification.mp3"), 64.7, 0.5); add(load(f"{SFX}/impact-bass-2.mp3"), 65.8, 0.4)
# 66.4: escribiendo · 67.37: «Gracias por esperar»
for i in range(3): add(load(f"{SFX}/key-press.mp3"), 66.45 + i * 0.3, 0.12)
add(load(f"{SFX}/notification.mp3"), 67.37, 0.55); add(load(f"{SFX}/impact-bass-2.mp3"), 67.45, 0.45)
# 70.25: golpe grave y corte a negro
grave(70.25, 0.75); add(load(f"{SFX}/glitch-2.mp3"), 70.25, 0.3)
# cierre A/B
add(load(f"{SFX}/whoosh.mp3"), 70.65, 0.3); add(load(f"{SFX}/pop.mp3"), 71.0, 0.35); add(load(f"{SFX}/pop.mp3"), 72.0, 0.35)
add(load(f"{SFX}/ping.mp3"), 73.55, 0.3); add(load(f"{SFX}/sparkle.mp3"), 75.55, 0.3)
# silencio de la sala: tras colgar (25.5–31.6) y en el corte (70.25–70.6)
# ── sonidos de los tres insertos (tiempo nuevo) ──
addN(load(f"{SFX}/click-soft.mp3"), 31.7, 0.2); addN(load(f"{SFX}/click.mp3"), 33.4, 0.35)          # 7:05 · abro la app
for t0 in (34.6, 35.9, 36.5): addN(load(f"{SFX}/pop.mp3"), t0, 0.28)
addN(load(f"{SFX}/ping.mp3"), 37.4, 0.3)                                                              # todo en orden
addN(load(f"{SFX}/click.mp3"), 55.0, 0.4); addN(load(f"{SFX}/notification.mp3"), 58.8, 0.45)          # envío el código · llega a otro correo
addN(load(f"{SFX}/impact-bass-1.mp3"), 60.1, 0.5); addN(load(f"{SFX}/glitch-1.mp3"), 60.1, 0.3)
addN(typ[: int(1.4 * SR)], 78.1, 0.25); addN(load(f"{SFX}/pop.mp3"), 82.6, 0.3)                        # revisa el sistema · resultado
addN(load(f"{SFX}/impact-bass-2.mp3"), 83.6, 0.5); addN(load(f"{SFX}/glitch-2.mp3"), 83.6, 0.3)
ambg = np.ones(N); ambg[((tt >= 25.6) & (tt < 31.6)) | ((tt >= 96.81) & (tt < 97.16))] = 0.3
voice = load("assets/narracion.wav"); v = np.zeros(N); v[: min(N, len(voice))] = voice[:N]
v /= max(1e-6, np.abs(v).max()); v = np.tanh(v * 2.2) / np.tanh(2.2)   # voz al frente: normalizada y comprimida
mix = v * 1.0 + fx * 0.09 + (amb * ambg + drone) * 0.07   # pedido de Jorge (8-dic): la voz mucho más alta que el ambiente
mix /= max(1e-6, np.abs(mix).max()) / 0.9
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f64le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-13:TP=-1.0:LRA=9", "-ar", "48000", "-ac", "2", "assets/audio.wav"], input=mix.tobytes(), check=True)
print("ok")
