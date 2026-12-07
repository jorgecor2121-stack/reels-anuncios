# Sonido: noche tranquila (pad grave + grillos) que se vuelve tensa en la mañana y cálida en el giro; notificaciones y UI bajo la voz
import subprocess, numpy as np
SR = 48000; DUR = 62.5; N = int(SR * DUR); SFX = "/home/user/.agents/skills/media-use/audio/assets/sfx"
rng = np.random.default_rng(33); tt = np.arange(N) / SR
def load(f):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).astype(float)
fx = np.zeros(N)
def add(x, t, g):
    i = int(t * SR); n = min(len(x), N - i)
    if n > 0: fx[i:i + n] += x[:n] * g
def env(a, b, fade=1.0): return np.clip((tt - a) / fade, 0, 1) * np.clip((b - tt) / fade, 0, 1)
# pad: acordes suaves; noche (La menor), mañana tensa (drone), giro y cierre (Do mayor → Fa)
def chord(fs, a, b, g):
    x = sum(np.sin(2 * np.pi * f * tt + 0.3 * np.sin(2 * np.pi * 0.2 * tt + k)) for k, f in enumerate(fs)) / len(fs)
    return x * env(a, b, 1.2) * g
pad = chord([110, 130.8, 164.8, 220], 0, 28.5, 0.10) + chord([98, 146.8, 196], 8, 28.5, 0.05)
tense = (np.sin(2 * np.pi * 55 * tt) + 0.6 * np.sin(2 * np.pi * 58.3 * tt)) * env(28.3, 41.8, 0.8) * 0.09
pad += chord([130.8, 164.8, 196, 261.6], 41.4, 52.5, 0.10) + chord([174.6, 220, 261.6, 349.2], 52.0, 62.5, 0.11)
# grillos de noche
cr = np.zeros(N)
for k in range(260):
    t0 = rng.uniform(0, 28); n = int(0.05 * SR); x = np.arange(n) / SR
    i = int(t0 * SR); cr[i:i + n] += np.sin(2 * np.pi * 4300 * x) * np.sin(np.pi * x / 0.05) * (np.sin(2 * np.pi * 60 * x) > 0)
cr *= 0.012
# notificaciones
ping = load(f"{SFX}/notification.mp3")
for t in [0.6, 1.4, 2.4, 2.9, 3.4, 3.9]: add(ping, t, 0.35)
add(load(f"{SFX}/error.mp3"), 6.25, 0.5); add(load(f"{SFX}/glitch-1.mp3"), 4.4, 0.25)
for k in range(8): add(load(f"{SFX}/pop.mp3"), 30.4 + k * 0.26, 0.3)
for t in [28.9, 29.5]: add(ping, t, 0.25)
# UI
for t in [8.0, 16.2, 19.8, 22.3, 32.5, 45.7]: add(load(f"{SFX}/whoosh-short.mp3"), t - 0.08, 0.3)
add(load(f"{SFX}/riser.mp3")[: int(1.6 * SR)], 10.5, 0.18); add(load(f"{SFX}/sparkle.mp3"), 12.06, 0.35)
add(load(f"{SFX}/error.mp3"), 13.18, 0.18); add(load(f"{SFX}/error.mp3"), 14.62, 0.18)
add(load(f"{SFX}/click.mp3"), 16.8, 0.5)
for i in range(21): add(load(f"{SFX}/click-soft.mp3"), 17.1 + i * 0.11, 0.12)
typ = load(f"{SFX}/typing.mp3"); add(typ[: int(0.35 * SR)], 20.2, 0.3); add(typ[: int(0.3 * SR)], 21.25, 0.3)
for t in [19.9, 20.55, 21.0, 21.55]: add(load(f"{SFX}/pop.mp3"), t, 0.25)
for i in range(4): add(load(f"{SFX}/ping.mp3"), 22.35 + i * 0.35, 0.2)
for i in range(5): add(load(f"{SFX}/error.mp3")[: int(0.3 * SR)], 34.36 + i * 0.32, 0.12)
add(load(f"{SFX}/whoosh-cinematic.mp3"), 41.3, 0.35); add(load(f"{SFX}/impact-bass-1.mp3"), 42.9, 0.45)
add(load(f"{SFX}/glitch-2.mp3"), 44.9, 0.18)
add(load(f"{SFX}/pop.mp3"), 48.2, 0.3); add(load(f"{SFX}/chime.mp3"), 49.85, 0.35)
add(load(f"{SFX}/whoosh.mp3"), 51.8, 0.25); add(load(f"{SFX}/pop.mp3"), 54.5, 0.45); add(load(f"{SFX}/sparkle.mp3"), 57.4, 0.25)
# reloj de la mañana: tic-tac suave mientras esperan
for k in range(int((39.3 - 32.5) / 0.5)): add(load(f"{SFX}/key-press.mp3")[: int(0.08 * SR)], 32.5 + k * 0.5, 0.15)
bed = pad + tense + cr
voice = load("assets/narracion.wav"); v = np.zeros(N); v[: min(N, len(voice))] = voice[:N]
mix = v * 0.9 + fx * 0.22 + bed * 0.5
mix /= max(1e-6, np.abs(mix).max()) / 0.9
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f64le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000", "-ac", "2", "assets/audio.wav"], input=mix.tobytes(), check=True)
print("ok")
