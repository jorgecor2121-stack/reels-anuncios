# Respaldo (1-dic-2026)

## Qué hay aquí
- `audio/` — narraciones completas de cada reel (JA-001…028 y reels 01–28), comprimidas en AAC 96 kbps.
  Los `.wav` originales no se suben a git (`.gitignore`). Para volver a tener el `.wav`:
  `ffmpeg -i respaldo/audio/JA-004.m4a JORGE_ALMONTE/LOTE-01/JA-004/03_audio/narracion.wav`.
  Las líneas sueltas (`03_audio/linea_NN.mp3`) y `tiempos.json` ya están en git.

## Ya respaldado en GitHub (este repositorio)
- Proyectos JA (guion, escenas, props de Remotion, video final, portada, publicación, control de calidad).
- Código de Remotion (`src/`, `package.json`, `package-lock.json`, `tsconfig.json`) y scripts.
- Fuentes: no hay archivos locales. Se descargan con `@remotion/google-fonts` (Montserrat, Inter, Anton, Bebas Neue, Cinzel, Cormorant Garamond, Playfair Display), que figura en `package.json`.

## NO está aquí a propósito (el repositorio es público)
- La muestra de voz original de Jorge y el modelo de voz.
- Fotos del rostro (`public/ia/`) y materiales de terceros (`public/kabod/`).
Estos van en la carpeta privada, pendiente de crear.
