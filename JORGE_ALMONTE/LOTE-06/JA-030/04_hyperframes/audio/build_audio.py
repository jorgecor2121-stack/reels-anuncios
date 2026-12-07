# Mezcla: voz de Jorge (narracion.wav) + efectos por debajo (-14 LUFS final)
import json, os, subprocess, numpy as np
SR = 48000; SFX = "/home/user/.agents/skills/media-use/audio/assets/sfx"
cfg = json.load(open("audio/cues.json")); N = int(SR * cfg["duration"])
def load(f):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).T.astype(float)
fx = np.zeros((2, N))
for h in cfg["hits"]:
    x = load(os.path.join(SFX, h["sfx"] + ".mp3"))
    if h["sfx"] == "typing": x = x[:, : int(0.9 * SR)] * np.linspace(1, 0, int(0.9 * SR))[: x.shape[1]][None, : min(x.shape[1], int(0.9 * SR))]
    peak = int(np.argmax(np.abs(x[0][: int(0.4 * SR)]))); i = max(0, int(round((h["t"] * SR))) - peak)
    n = min(x.shape[1], N - i); fx[:, i:i + n] += x[:, :n] * h["gain"]
fx /= max(1e-9, np.abs(fx).max())
voz = load("assets/narracion.wav"); v = np.zeros((2, N)); v[:, : min(N, voz.shape[1])] = voz[:, :N]
mix = v / max(1e-9, np.abs(v).max()) * 0.9 + fx * 0.16
pcm = (np.clip(mix.T, -1, 1) * 32767).astype("<i2").tobytes()
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", "-",
  "-af", "loudnorm=I=-14:TP=-1.5:LRA=9", "-ar", str(SR), "assets/audio.wav"], input=pcm, check=True)
print("listo: assets/audio.wav")
