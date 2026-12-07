# Sonido de la parte 2: aire acondicionado, drone, teclado del rastreo, latido en la Sala 404, alivio al cerrar accesos y golpe final con «Yo tampoco fui»
import subprocess, numpy as np
SR = 48000; DUR = 62.5; N = int(SR * DUR); SFX = "/home/user/.agents/skills/media-use/audio/assets/sfx"
rng = np.random.default_rng(5); tt = np.arange(N) / SR
def load(f):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).astype(float)
fx = np.zeros(N)
def add(x, t, g):
    i = int(t * SR); n = min(len(x), N - i)
    if n > 0: fx[i:i + n] += x[:n] * g
br = np.cumsum(rng.standard_normal(N)); br -= np.convolve(br, np.ones(4800) / 4800, "same"); br /= np.abs(br).max()
amb = 0.10 * br + 0.025 * np.sin(2 * np.pi * 60 * tt) + 0.012 * np.sin(2 * np.pi * 120 * tt)
# drone: sube hacia la sala, baja al cerrar accesos, vuelve con el mensaje
lvl = np.interp(tt, [0, 21, 33, 35, 41, 46.3, 47, 54, 62.5], [0.05, 0.08, 0.13, 0.05, 0.04, 0.04, 0.14, 0.08, 0.03])
drone = lvl * (np.sin(2 * np.pi * 43.6 * tt) + 0.5 * np.sin(2 * np.pi * 65.4 * tt + np.sin(tt * 0.7)))
def beep(f, d=0.12, n=2, gap=0.08):
    one = np.sin(2 * np.pi * f * np.arange(int(d * SR)) / SR) * np.exp(-np.arange(int(d * SR)) / (0.05 * SR))
    out = np.zeros(int((d + gap) * SR * n))
    for k in range(n): out[int(k * (d + gap) * SR): int(k * (d + gap) * SR) + len(one)] += one
    return out
add(load(f"{SFX}/glitch-2.mp3"), 0.0, 0.25); add(load(f"{SFX}/impact-bass-1.mp3"), 0.45, 0.45)
typ = load(f"{SFX}/typing.mp3"); add(typ[: int(1.6 * SR)], 4.65, 0.45)
add(beep(1175, n=2), 6.25, 0.3); add(beep(1397, n=3), 11.0, 0.3)
add(load(f"{SFX}/whoosh-short.mp3"), 7.75, 0.3); add(load(f"{SFX}/click.mp3"), 15.7, 0.4); add(load(f"{SFX}/click.mp3"), 17.7, 0.4); add(load(f"{SFX}/error.mp3"), 19.1, 0.5)
# puerta que se abre (ruido filtrado + chirrido)
n = int(1.4 * SR); x = np.arange(n) / SR
creak = np.sin(2 * np.pi * (300 + 120 * np.sin(x * 9)) * x) * np.exp(-x / 0.9) * 0.4 + 0.2 * rng.standard_normal(n) * np.exp(-x / 0.4)
add(creak, 21.7, 0.35); add(load(f"{SFX}/whoosh-cinematic.mp3"), 21.4, 0.25)
hum = np.sin(2 * np.pi * 240 * np.arange(int(9 * SR)) / SR) * 0.03; add(hum, 25.0, 1)    # zumbido del ventilador de la laptop
for i in range(7): add(load(f"{SFX}/key-press.mp3"), 27.0 + i * 0.9, 0.35)
add(load(f"{SFX}/error.mp3"), 33.2, 0.6)
def thump():
    n = int(0.25 * SR); x = np.arange(n) / SR; return np.sin(2 * np.pi * (55 + 30 * np.exp(-x / 0.02)) * x) * np.exp(-x / 0.07)
t = 22.5
while t < 34.0: add(thump(), t, 0.45); add(thump(), t + 0.22, 0.3); t += 0.9
for a in [34.5, 36.2, 38.1]: add(load(f"{SFX}/chime.mp3"), a, 0.3)
add(load(f"{SFX}/notification.mp3"), 43.5, 0.4); add(typ[: int(1.3 * SR)], 44.9, 0.25)
add(load(f"{SFX}/glitch-1.mp3"), 46.35, 0.5); add(load(f"{SFX}/impact-bass-2.mp3"), 46.4, 0.6)
add(load(f"{SFX}/riser.mp3")[: int(3 * SR)], 48.9, 0.2); add(load(f"{SFX}/impact-bass-1.mp3"), 51.9, 0.4)
add(load(f"{SFX}/whoosh.mp3"), 53.9, 0.3); add(load(f"{SFX}/pop.mp3"), 55.4, 0.35); add(load(f"{SFX}/pop.mp3"), 57.0, 0.35); add(load(f"{SFX}/sparkle.mp3"), 58.1, 0.3)
voice = load("assets/narracion.wav"); v = np.zeros(N); v[: min(N, len(voice))] = voice[:N]
mix = v * 0.9 + fx * 0.22 + (amb + drone) * 0.16
mix /= max(1e-6, np.abs(mix).max()) / 0.9
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f64le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000", "-ac", "2", "assets/audio.wav"], input=mix.tobytes(), check=True)
print("ok")
