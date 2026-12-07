#!/usr/bin/env python3
"""Genera una canción con la API de ACE Music a partir de un estilo y una letra, y guarda el audio.

Uso:
  python3 scripts/ace_music.py --style "bachata romántica, guitarra requinto, voz masculina" \
      --lyrics-file letra.txt --duration 60 --language es --out cancion.mp3

La clave se lee de ACE_API_KEY (Authorization: Bearer ...).

OJO: escrito según la referencia que trae la skill ace-music (references/api-docs.md), no según
https://acemusic.ai/api-docs/, que no se pudo abrir desde la sesión. Según esa referencia, la generación es
una sola llamada POST /v1/chat/completions que tarda hasta que la canción está lista y devuelve el audio
en base64. "Esperar a que esté lista" = esperar esa respuesta (timeout largo) y reintentar si el
servidor está ocupado (429/5xx). Si los docs oficiales describen tareas asíncronas con id y consulta de
estado, hay que cambiar generate().
"""
import argparse, base64, json, os, sys, time, urllib.error, urllib.request

BASE_URL = os.environ.get("ACE_MUSIC_BASE_URL", "https://api.acemusic.ai")


def generate(style, lyrics, duration=None, language="es", instrumental=False, seed=None,
             timeout=600, retries=5):
    key = os.environ.get("ACE_API_KEY")
    if not key:
        sys.exit("Falta ACE_API_KEY en el entorno.")
    audio_config = {"vocal_language": language, "format": "mp3"}
    if duration:
        audio_config["duration"] = duration
    if instrumental:
        audio_config["instrumental"] = True
    # modo "tagged": estilo y letra separados en el mismo mensaje
    content = f"<prompt>{style}</prompt>\n<lyrics>{lyrics}</lyrics>" if lyrics else style
    body = {"messages": [{"role": "user", "content": content}], "audio_config": audio_config, "stream": False}
    if seed is not None:
        body["seed"] = seed
    req = urllib.request.Request(f"{BASE_URL}/v1/chat/completions", data=json.dumps(body).encode(),
                                 headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"})
    wait = 5
    for intento in range(1, retries + 1):
        t0 = time.time()
        print(f"Generando (intento {intento})… puede tardar varios minutos", file=sys.stderr)
        try:
            with urllib.request.urlopen(req, timeout=timeout) as r:
                data = json.load(r)
            print(f"Lista en {time.time() - t0:.0f} s", file=sys.stderr)
            return data
        except urllib.error.HTTPError as e:
            detalle = e.read().decode(errors="replace")[:500]
            if e.code in (429, 500, 502, 503, 504) and intento < retries:
                espera = int(e.headers.get("Retry-After") or wait)
                print(f"Servidor ocupado ({e.code}); reintento en {espera} s", file=sys.stderr)
                time.sleep(espera); wait = min(wait * 2, 120)
                continue
            sys.exit(f"Error HTTP {e.code}: {detalle}")
        except (urllib.error.URLError, TimeoutError) as e:
            if intento < retries:
                print(f"Error de red ({e}); reintento en {wait} s", file=sys.stderr)
                time.sleep(wait); wait = min(wait * 2, 120)
                continue
            sys.exit(f"Error de red: {e}")


def save_audio(data, out):
    msg = data["choices"][0]["message"]
    audios = msg.get("audio") or []
    if not audios:
        sys.exit("La respuesta no trae audio:\n" + json.dumps(data)[:800])
    paths = []
    for i, a in enumerate(audios):
        url = a["audio_url"]["url"]                    # data:audio/mpeg;base64,....
        raw = base64.b64decode(url.split(",", 1)[1]) if url.startswith("data:") else urllib.request.urlopen(url).read()
        root, ext = os.path.splitext(out)
        path = out if len(audios) == 1 else f"{root}_{i + 1}{ext or '.mp3'}"
        with open(path, "wb") as f:
            f.write(raw)
        paths.append(path)
    if msg.get("content"):
        print("Metadatos:", msg["content"], file=sys.stderr)
    return paths


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--style", required=True, help="estilo: género, instrumentos, voz, ánimo")
    g = ap.add_mutually_exclusive_group()
    g.add_argument("--lyrics", help="letra con [Verse]/[Chorus]; usa \\n para saltos")
    g.add_argument("--lyrics-file", help="archivo de texto con la letra")
    ap.add_argument("--duration", type=float, help="segundos (si no, lo decide el modelo)")
    ap.add_argument("--language", default="es")
    ap.add_argument("--instrumental", action="store_true")
    ap.add_argument("--seed", type=int)
    ap.add_argument("--out", default="cancion.mp3")
    a = ap.parse_args()
    lyrics = open(a.lyrics_file, encoding="utf-8").read() if a.lyrics_file else (a.lyrics or "").replace("\\n", "\n")
    for p in save_audio(generate(a.style, lyrics, a.duration, a.language, a.instrumental, a.seed), a.out):
        print(p)
