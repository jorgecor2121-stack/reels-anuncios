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
