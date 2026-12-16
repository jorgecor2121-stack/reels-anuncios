#!/usr/bin/env bash
# Fondo fotográfico gratis con IA local (Z-Image Turbo vía stable-diffusion.cpp, solo CPU).
# Mismo modelo y ajustes que el modo «Local» de Open Generative AI. Sin claves ni pagos.
#
# Uso:  scripts/fondo_ia.sh "descripción en inglés de la escena" salida.png [semilla]
# Para un reel del kit-escenario:
#       scripts/fondo_ia.sh "..." JORGE_ALMONTE/LOTE-NN/JA-NNN/04_hyperframes/assets/fondo.png
#       y en spec.json → "set": {"foto": true, "oscuro": 0.25, "obj": null}
#
# Primera vez: compila el motor (~10 min) y baja ~6.5 GB de modelos (huggingface.co) a ~/.cache/fondo-ia.
# Cada imagen 576x1024 tarda ~7 min en 4 CPU. Los modelos escriben mal las letras: pide escenas SIN texto.
set -euo pipefail
PROMPT="${1:?falta la descripción}"; OUT="${2:?falta el archivo de salida}"; SEED="${3:-42}"
C="${FONDO_IA_CACHE:-$HOME/.cache/fondo-ia}"; mkdir -p "$C"
SD="$C/stable-diffusion.cpp/build/bin/sd-cli"
if [ ! -x "$SD" ]; then
  echo "Compilando stable-diffusion.cpp (una sola vez)…"
  [ -d "$C/stable-diffusion.cpp/.git" ] || GIT_LFS_SKIP_SMUDGE=1 git clone -q --depth 1 --recurse-submodules --shallow-submodules \
    https://github.com/leejet/stable-diffusion.cpp "$C/stable-diffusion.cpp"
  cmake -S "$C/stable-diffusion.cpp" -B "$C/stable-diffusion.cpp/build" -DCMAKE_BUILD_TYPE=Release -DGGML_NATIVE=ON >/dev/null
  cmake --build "$C/stable-diffusion.cpp/build" --config Release -j"$(nproc)" >/dev/null
fi
bajar() { [ -s "$C/$(basename "$1")" ] || { echo "Bajando $(basename "$1")…"; curl -sfL -o "$C/$(basename "$1").part" "$1" && mv "$C/$(basename "$1").part" "$C/$(basename "$1")"; }; }
bajar https://huggingface.co/leejet/Z-Image-Turbo-GGUF/resolve/main/z_image_turbo-Q4_K.gguf
bajar https://huggingface.co/unsloth/Qwen3-4B-Instruct-2507-GGUF/resolve/main/Qwen3-4B-Instruct-2507-UD-Q4_K_XL.gguf
bajar https://huggingface.co/Comfy-Org/Z-Image-Turbo/resolve/main/split_files/vae/ae.safetensors
mkdir -p "$(dirname "$OUT")"
"$SD" --diffusion-model "$C/z_image_turbo-Q4_K.gguf" --llm "$C/Qwen3-4B-Instruct-2507-UD-Q4_K_XL.gguf" --vae "$C/ae.safetensors" \
  -p "$PROMPT, no text, no letters, no signage, no logos, photorealistic, cinematic lighting, vertical composition" \
  -o "$OUT" --steps 8 -H 1024 -W 576 --cfg-scale 1.0 --seed "$SEED" --sampling-method euler --scheduler simple -t "$(nproc)" 2>&1 \
  | tr '\r' '\n' | grep -E "[0-9]+/8|saved|error|Error" | tail -3
[ -s "$OUT" ] && echo "Listo: $OUT"
