# Voz y arranque para la serie de suspenso (análisis del 8-dic-2026)
Referencia: video de suspenso de otra cuenta, "Véspera · Parte 3" (80 s), que Jorge compartió. No se clonó esa voz; solo se midió su estilo.

## Cómo habla
- Voz masculina joven, tono medio-grave (F0 mediana ≈ 145 Hz, rango 117–208 Hz).
- Rápida: ≈ 185 palabras por minuto. Frases de 2 a 8 palabras.
- Pausas cortas y secas: ≈ 0,4 s entre frases (28 pausas en 80 s), sin silencios largos.
- Intensidad pareja (rango dinámico ≈ 11 dB): tensa y contenida, nunca grita.
- Narración en 2.ª persona y en presente: «Apoyas la mano en el teclado. Empiezas.»

## Cómo empieza (primeros 10 s)
1. 0–6 s: una cifra enorme y un delito en la primera frase («Me pagan 5 millones… por robar 10 mil millones…»). El número sale en pantalla mientras se dice.
2. 6,6 s: cuenta regresiva («Te quedan menos de 18 minutos»), con un reloj gigante en pantalla.
3. 8,5 s: «El reloj ya está corriendo.» A partir de ahí, una acción por frase y un cambio de plano cada 2–4 s.
4. Final: una pregunta («¿Quién dejó esa puerta abierta con tu nombre del otro lado?») + «Continuará».

## Voces candidatas en ElevenLabs (biblioteca, eleven_v4, speed 1.08)
| # | Voz | voice_id | F0 | Ritmo |
|---|---|---|---|---|
| 1 | Mauricio | 94zOad0g7T7K4oa7zhDq | 136 Hz | 156 ppm |
| 2 | Fernando Martínez | dlGxemPxFMTY7iXagmOj | 134 Hz | 159 ppm |
| 3 | David (misterio) | K3TeN3ZVK8WnOeJ0NYqZ | 144 Hz | 152 ppm |
| 4 | Yarv | DztwMme0Y3ValLL6YsYN | 162 Hz | 162 ppm |
Uso: `VOZ_ID=<voice_id> VELOCIDAD=1.12 PAUSA=0.4 python3 scripts/narrar_el.py guion.txt salida/`. **Elegida: David (3)** — predeterminada para todos los videos desde el 8-dic-2026.
