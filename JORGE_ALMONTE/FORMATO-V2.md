# Formato v2 de los Reels JA (desde el 28-nov-2026, pedido de Jorge)

Referencia revisada: "Deja de hacerlo todo a mano" (JA-004, publicado el 28-nov).

## Qué se conserva
- Personaje animado, poses y gestos (no se toca `src/avatar2d`).
- Calidad de animación, cámara con planos y escenarios (`entornos`).
- Subtítulos dinámicos palabra por palabra.
- Recursos gráficos de `src/Motion.tsx`.
- Marca `@jorgealmonteia`, colores amarillo, naranja y oscuro, y portadas ilustradas.

## Qué fallaba en JA-004 (diagnóstico)
| Punto | En JA-004 | Regla v2 |
|---|---|---|
| Gancho | Pregunta abstracta de 5.6 s ("¿Cuánto tiempo pierde tu negocio…?"); la imagen del segundo 0 es un calendario | Situación concreta que se ve en el segundo 0 (un mensaje, un cliente, una hora). Máximo 2.5 s y 12 palabras |
| Explicación | 7 frases y 3 herramientas en un solo video | Una sola idea por reel. Fuera las frases que solo "presentan" el tema ("Mucho de eso se puede automatizar…") |
| Duración | 50.8 s, y la gente ve ~6–7 s | Alcance 15–22 s · autoridad 20–30 s · conversión 18–25 s |
| Demostración | Listas (`checklist`, `trio`): se dice, no se ve | Cada reel de automatización muestra la automatización FUNCIONANDO: escena `chat` (el cliente escribe → "escribiendo…" → respuesta automática con botones) |
| CTA | "Guarda este video" | Autoridad y conversión piden mensaje con palabra clave (AUTOMATIZAR o CONTENIDO) y una promesa concreta ("te muestro cómo quedaría en tu negocio"). Alcance pide compartir con un tipo de negocio concreto |
| Ejemplos | Genéricos ("tu negocio") | Un tipo de negocio por reel (repostería, salón, tienda de ropa, inmobiliaria, restaurante, spa…), con hora y pregunta reales del día a día |

## Estructura v2 (4–5 frases)
1. **Gancho visual:** la situación tal cual pasa ("¿Tienes en talla M?" a las 11 p. m.).
2. **Costo:** qué se pierde, en una frase.
3. **Demostración:** escena `chat` con la respuesta automática funcionando. Es el centro del video.
4. **Resultado:** qué recibe el dueño (pedido listo, cliente filtrado, reserva confirmada).
5. **CTA según el objetivo:**
   - **Alcance:** compartir con alguien que tenga ese negocio.
   - **Autoridad y conversión:** escena `dm` (la palabra clave se escribe y se envía en pantalla).

## Escenas nuevas (`src/Motion.tsx`)
- `chat` — `{ negocio, icono, badge, mensajes: [{de: "cliente" | "negocio", texto, auto?, hora?}], botones?, nota }`.
  - Chat genérico, sin logos de terceros.
  - Siempre lleva la nota "Simulación · ejemplo" mientras no haya grabaciones reales.
  - Las cifras se marcan como "(ejemplo)".
  - Con 3–4 mensajes, la frase necesita durar al menos 4 s.
- `dm` — `{ palabra, titulo, respuesta? }`. Cierre de conversión: la palabra clave se escribe en un mensaje directo a @jorgealmonteia y aparece la respuesta.

## Objetivo por franja
| Franja | Objetivo | Duración | Demostración | CTA |
|---|---|---|---|---|
| 8:16 a. m. | Alcance | 15–22 s | Situación cotidiana + `chat` corto | Compartir con [tipo de negocio] |
| 12:46 p. m. | Autoridad | 20–30 s | Flujo completo en `chat` (pregunta → filtro → confirmación) | AUTOMATIZAR o CONTENIDO por mensaje |
| 7:46 p. m. | Conversión | 18–25 s | Antes y después del negocio concreto + oferta | `dm` con la palabra clave |

## Ahorro de voz
- `SOLO=4 python3 scripts/narrar_el.py …` rehace solo la línea 4 (por ejemplo, para cambiar el CTA) y reutiliza las demás.
- Rehacer una línea cuesta unos 60–100 créditos; rehacer la voz completa, unos 350.

## Gancho en pantalla (pedido de Jorge, 28-nov-2026)
- `"gancho": {"texto", "emoji", "resaltar", "hasta"}` en `00_spec.json` muestra una frase GRANDE sobre la zona de escenas en los primeros ~2.3 s. La escena 1 entra después.
- La frase es una pregunta o una amenaza directa ("¿Tu negocio no tiene tiempo para crear contenido?"), con una palabra resaltada en amarillo y un emoji.
- La primera línea de la caption repite el gancho.
- CTA de cierre en los reels de contenido: «¿Quieres videos así para tu negocio? Escríbeme CONTENIDO por mensaje y te explico cómo.»
  Se usan solo dos palabras clave, AUTOMATIZAR y CONTENIDO. No se usa "IA" porque aparece en mensajes personales y daría falsos positivos en las respuestas automáticas.
- Orden del día como estrategia: 1) problema que atrae → 2) curiosidad o demostración → 3) experiencia o autoridad.
