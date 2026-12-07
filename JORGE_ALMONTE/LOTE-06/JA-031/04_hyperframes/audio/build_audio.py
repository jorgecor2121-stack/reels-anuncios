# Sonido de suspenso: aire acondicionado + drone + teclado + alertas cada vez más agudas + sensor + latido + tic-tac, bajo la voz de Jorge
import os, subprocess, numpy as np
SR = 48000; DUR = 67.5; N = int(SR * DUR); SFX = "/home/user/.agents/skills/media-use/audio/assets/sfx"
rng = np.random.default_rng(4)
def load(f):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).astype(float)
fx = np.zeros(N)
def add(x, t, g):
    i = int(t * SR); n = min(len(x), N - i)
    if n > 0: fx[i:i + n] += x[:n] * g
tt = np.arange(N) / SR
# aire acondicionado: ruido marrón suave + zumbido 60 Hz
br = np.cumsum(rng.standard_normal(N)); br -= np.convolve(br, np.ones(4800) / 4800, "same"); br /= np.abs(br).max()
amb = 0.10 * br + 0.025 * np.sin(2 * np.pi * 60 * tt) + 0.012 * np.sin(2 * np.pi * 120 * tt)
# drone grave que crece hacia el giro
drone = (0.05 + 0.08 * np.clip((tt - 28) / 20, 0, 1)) * (np.sin(2 * np.pi * 43.6 * tt) + 0.5 * np.sin(2 * np.pi * 65.4 * tt + np.sin(tt * 0.7)))
drone *= np.where(tt > 60.8, np.clip(1 - (tt - 60.8) / 3, 0.3, 1), 1)
def beep(f, d=0.12, n=2, gap=0.08):
    one = np.sin(2 * np.pi * f * np.arange(int(d * SR)) / SR) * np.exp(-np.arange(int(d * SR)) / (0.05 * SR))
    out = np.zeros(int((d + gap) * SR * n))
    for k in range(n): out[int(k * (d + gap) * SR): int(k * (d + gap) * SR) + len(one)] += one
    return out
for t, f in [(0.0, 880), (17.38, 988), (21.0, 1175), (24.62, 1397), (31.06, 1661)]: add(beep(f, n=3 if f > 1300 else 2), t, 0.35)
for k in range(8): add(beep(1760, 0.07, 2, 0.05), 39.06 + k * 0.5, 0.22)      # sensor de movimiento
typ = load(f"{SFX}/typing.mp3")
add(typ[: int(1.3 * SR)] * np.linspace(1, 0.3, int(1.3 * SR))[: len(typ[: int(1.3 * SR)])], 12.35, 0.5)
add(typ[: int(1.0 * SR)], 29.0, 0.35)
add(load(f"{SFX}/click.mp3"), 29.9, 0.6); add(load(f"{SFX}/error.mp3"), 31.06, 0.6)
add(load(f"{SFX}/glitch-1.mp3"), 44.3, 0.5); add(load(f"{SFX}/glitch-2.mp3"), 0.05, 0.3)
add(load(f"{SFX}/whoosh-cinematic.mp3"), 42.2, 0.35); add(load(f"{SFX}/impact-bass-1.mp3"), 60.8, 0.6); add(load(f"{SFX}/riser.mp3")[: int(4 * SR)], 56.8, 0.25)
# interruptor del pasillo (clic + zumbido de tubo)
add(load(f"{SFX}/click-soft.mp3"), 41.36, 0.6)
hum = np.sin(2 * np.pi * 120 * np.arange(int(5 * SR)) / SR) * 0.06 * np.linspace(1, 0, int(5 * SR)); add(hum, 41.4, 1)
# latido 46–60 s
def thump():
    n = int(0.25 * SR); x = np.arange(n) / SR; return np.sin(2 * np.pi * (55 + 30 * np.exp(-x / 0.02)) * x) * np.exp(-x / 0.07)
t = 46.0
while t < 60.5: add(thump(), t, 0.5); add(thump(), t + 0.22, 0.35); t += 0.95 - 0.25 * (t - 46) / 14
# tic-tac de la cuenta regresiva
tick = load(f"{SFX}/key-press.mp3")[: int(0.1 * SR)]
for k in range(10): add(tick, 50.9 + k, 0.4)
fx = fx / max(1e-9, np.abs(fx).max()) * 0.8
bed = (amb + drone) / max(1e-9, np.abs(amb + drone).max()) * 0.5
voz = load("assets/narracion.wav"); v = np.zeros(N); v[: min(N, len(voz))] = voz[:N]
mix = v / np.abs(v).max() * 0.9 + fx * 0.22 + bed * 0.16
st = np.vstack([mix, mix]).T
pcm = (np.clip(st, -1, 1) * 32767).astype("<i2").tobytes()
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", "-", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", str(SR), "assets/audio.wav"], input=pcm, check=True)
print("listo")
