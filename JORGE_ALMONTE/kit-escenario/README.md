# Kit «escenario + tarjetas de datos»

Estilo descrito en `../ESTILO-VIRAL.md`. Cada reel lleva `04_hyperframes/spec.json` (escenario, desenfoque,
palabras en caja roja/negrita y la lista de elementos con su segundo de entrada y salida).

1. Escribir `spec.json` (ejemplos en `specs_lote06.py`; modelo hecho a mano: `LOTE-06/JA-040/04_hyperframes`).
2. `python3 JORGE_ALMONTE/kit-escenario/build.py JORGE_ALMONTE/LOTE-06/JA-NNN` → copia el kit, alinea el guion con la voz
   (subtítulos karaoke), mezcla voz + cama + «pops» y escribe `index.html`.
3. Revisar: `cd <JA>/04_hyperframes && node tools/shoot.cjs snapshots/a 1,5,10 --guias`
4. Render: `npx hyperframes render . --fps 30 --quality delivery -o renders/reel.mp4` → copiar a `05_render.mp4`.

Elementos (`k`): notif, chip, pill, card, label, big, text, stamp, note, bars, phone (bubbles/opts/dots/marks), share, html.
Objetos del escenario (`set.obj`): bolsa, telefono, vestido, catalogo; o `set.dos` = dos negocios lado a lado.

## Fondo fotográfico gratis con IA (desde 16-dic-2026, aprobado por Jorge: «Usar para fondos»)
- **Decisión de Jorge (17-dic-2026): «Solo los nuevos».** Usar fondo de foto IA en los reels NUEVOS; no rehacer los ya renderizados, programados ni publicados (JA-040…046 se quedan como están).
- `scripts/fondo_ia.sh "escena en inglés, sin texto" <JA>/04_hyperframes/assets/fondo.png [semilla]`
  → Z-Image Turbo local (stable-diffusion.cpp, CPU), gratis, ~7 min por imagen 576×1024. La primera vez compila el motor y baja ~6.5 GB a `~/.cache/fondo-ia`.
- En `spec.json`: `"set": {"foto": true, "oscuro": 0.2, "obj": null}` (también se puede dejar un `obj` ilustrado encima).
- Pedir escenas SIN letras: el modelo escribe mal los textos (en la prueba salió «SONTO DOMING»). Los textos los pone el kit.
- Las tarjetas, el teléfono y los subtítulos van encima igual que siempre; correr `build.py` después de crear el fondo.
