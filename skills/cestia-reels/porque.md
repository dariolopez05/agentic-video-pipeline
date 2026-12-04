# Formato D · estilo "protagonista que se transforma" · desde el 3 dic 2026

Viene de la ingeniería inversa de @flipas_socio (`D:\cestia-videos\referencias\ig-DgICHUUt2w8\ingenieria-inversa.md` + 4 informes). Sustituye al formato "@que.cambia" (iconos planos, 3 consejos, "Si tú…"): el 56 se quedó en 200 views y el 57–59 iban igual.

**Qué se toma de la referencia (lo que el usuario pidió, 3 dic):** el **estilo** y la **forma de hacer el vídeo**: imagen, animación, ritmo, subtítulos, sonido y la manera de locutar. **El guion NO se calca:** ni su estructura "¿Por qué…?" con causas en todos los vídeos ni sus frases. Cada guion es propio de Cestia.
**Cero palabras malsonantes**, ni siquiera suaves: nada de "narices", "napia", "leches", "joder", insultos ni vacile al espectador. El humor sale de exageraciones, comparaciones y situaciones reconocibles.

## 1. Guion (40–60 s, propio en cada vídeo)
Lo que sí hay que cumplir, venga de donde venga la idea:
- **Gancho en 0–3 s** sobre algo que el espectador ha vivido en la cocina o en la compra, y que **abra una duda** que se resuelva al final (no al principio).
- **Un protagonista** (un alimento, un objeto, la nevera, el carro…) del que va todo el vídeo, para que la imagen pueda seguirlo.
- **Algo nuevo cada pocos segundos** en el texto: un dato, un giro, un contraste. Nada de lista de consejos sueltos.
- **Un toque de humor limpio cada 7–9 s** (comparación, exageración, situación absurda), en una línea corta aparte con pausa después.
- **Datos verificados** con WebSearch; fuentes en la descripción, no en la voz.
- **Final:** un truco aplicable y un CTA (guardar / mandar a alguien concreto).

Estructuras posibles (alternar; la "¿por qué?" es solo una):
- **Por qué pasa:** una pregunta y 2–3 causas (como la referencia).
- **Lo estás haciendo mal:** un gesto habitual, qué provoca y cómo se hace bien.
- **Casa contra fuera / súper contra mercado:** el mismo producto en dos sitios y qué cambia.
- **La vida de un alimento:** del campo o la tienda hasta tu nevera, con giros por el camino.
- **Mito o verdad:** una creencia común, la prueba y el veredicto.
- **Lo que de verdad cuesta:** un gesto pequeño traducido a € o a kilos al año.

El guion de prueba del tomate (`analisis_guion/vo_tomate.txt`) es **solo un ejemplo de ritmo**, no una plantilla; si se usa, quitar "narices" y reescribirlo.

## 2. Voz (Edge Alvaro, `tts_dialog.py`)
| Tipo de línea | Línea de `vo.txt` |
|---|---|
| Gancho | `C\|+16%\|+6Hz\|.15` |
| Caso mínimo | `C\|+12%\|+2Hz\|.4` |
| Cabecera de causa | `C\|+16%\|+4Hz\|.12` |
| Mecanismo | `C\|+16%\|-2Hz\|.2` |
| **Golpe** | `C\|+8%\|-5Hz\|.5` |
| "Pero hay más" | `C\|+6%\|+8Hz\|.45` |
| Remate | `C\|+6%\|+4Hz\|.5` |
| CTA | `C\|+14%\|+0Hz\|.6` |

- Objetivo: unas 3,3 palabras/s y como mucho un 18 % de silencio.
- Pocas comas dentro de la línea (Edge pausa demasiado en ellas).
- Para acortar el vídeo, quitar palabras: subir el rate casi no cambia la duración.

## 3. Imagen
- **Un protagonista durante todo el vídeo** (el objeto de la pregunta), grande y centrado.
  - Estilo v5: SVG con volumen, gradientes, brillo especular, halo, viñeta y grano.
  - **Se transforma con el guion:** crudo → hecho, se encoge, se cubre de sal, se cambia por otro objeto en el remate.
- **Cambia el entorno, no el protagonista.**
  - Escenarios contrapuestos (bar cálido y vivo ↔ casa fría y quieta; campo ↔ cámara de etileno ↔ nevera).
  - Un corte seco cada 5–8 s. Sin fundidos ni iris.
- **Cada frase, una imagen literal y exagerada** que entra en su sustantivo. Ejemplos:
  - temporizador 8→20 min;
  - nariz que entra de lado;
  - etiquetas de precio que caen con rebote;
  - avalancha que entierra el objeto.
- **Comparaciones:** los dos objetos lado a lado y solo brilla el ganador.
- **Cámara siempre en movimiento:**
  - deriva del 2–7 %/s;
  - en momentos clave, zoom o paneo del 30–50 %/s con `power2.inOut` durante 1–2,5 s (acercarse al detalle nombrado, alejarse para revelar el contexto).
- **Ritmo:**
  - un evento visual cada ≤ 1,2 s (≈ 1,8 por frase);
  - entradas laterales de 0,2–0,3 s con `power3.out`;
  - remates con `back.out` o `bounce.out`;
  - quietud solo como pausa cómica (0,6–1 s), tras el golpe;
  - objetivo motion_metrics ≥ 90 % fotogramas vivos.
- Recetas GSAP en `informe-animacion.md` §7.

## 4. Subtítulos (cambian respecto a v4)
- **Arriba**, con el centro al 19 % de la altura (≈ top 330 px a 1920), en Poppins (o Inter) 600, de 50–56 px, blancos y sin caja.
- Hasta 2 líneas centradas con sombra suave.
- Karaoke:
  - palabra activa en blanco con 700;
  - palabras dichas en gris (rgba 255,255,255,.55);
  - palabras futuras ocultas;
  - cada palabra entra con `blur(6px)→0` en 60 ms, 30 ms antes del audio.
- Cambio de página seco en la puntuación.
- **Recuadro azul de selección** (borde azul #3b82f6 de 2 px más 2 tiradores cuadrados en esquinas opuestas) sobre **una palabra clave por escena**. Aparece 50 ms después de la palabra. También va sobre el @ final.
- Fuera los chips amarillos grandes y las tarjetas de capítulo.

## 5. Sonido
- **Sin música** (no hay `music.json`). Voz seca a −14 LUFS, sin reverb.
- 15–20 efectos con significado por minuto, **literales** y en la palabra clave. Los no destacados a −14/−20 dB; los remates a −10/−12.
- **Un solo golpe grave** en todo el vídeo, para el remate gordo.
- Ráfaga característica del protagonista (fritura, crujido…) en el fotograma 0, que vuelve en el CTA.
- Efectos que hay que generar con ElevenLabs y guardar en `edit/sfx_pro/`: fry_burst, salt_shaker, salt_avalanche_boom, stove_knob_click, clock_tick, plate_clink, cash_ching. Los prompts están en `informe-sonido.md` §6.

## 6. Qué se reutiliza del kit
- `tools/reel_kit/` (`base.html`, `extra.js`, `build.py`, `cues.txt`): vale la mecánica de `T(frase, palabra)`, las cues y los objetos v5.
- Cambia:
  - los subtítulos (arriba con karaoke y recuadro);
  - sin tarjetas de capítulo ni botón Seguir en el minuto 0;
  - sin estructura fija de 13 frases.
- Primer vídeo D: hacer `base_d.html` en el kit con el subtítulo nuevo y la cámara `#cam` con deriva continua.

## 7. Kit D (hecho el 3 dic con el vídeo 60-pan-nevera)
- `tools/reel_kit_d/`:
  - `base_d.html` incluye los subtítulos arriba (karaoke con recuadro azul en las `keys`), la cámara con deriva continua, motas de luz, la banda oscura detrás de los subtítulos, la viñeta, las líneas y el grano.
  - `build.py` coge la puntuación de `vo.txt` y genera `sfx_cues.json` a partir de `cues.txt`.
- Cada vídeo lleva en `edit/` los archivos `scene.html`, `scene.css`, `scene.js` y `scene.json` (`{title, keys}`), más `cues.txt`. El wrapper es `tools/build_NN-slug.py`.
- Helpers: `cut(id, t)` (corte seco entre `.scn`), `zoomTo`/`zoomSet` (sobre `#zoom`), `punch`, `shake`, `popIn`, `slideIn`, `fadeOut`, `T`/`TE`/`ps`/`pe`.
- Efectos: `python tools/gen_sfx.py <carpeta> nombre="prompt|dur"` (ElevenLabs). Los de cocina ya están generados en `videos/60-pan-nevera/edit/sfx_pro/`.
- **NO usar `fb.sh voz`** en formato D, porque pisa la voz con Ximena. Hay que lanzar `tts_dialog.py` en la carpeta del vídeo, copiar `rubik.ttf` al slot y luego `fb.sh preview` y `fb.sh render`.
- Comprobado: el primer fotograma ya no sale en negro (`cut` en t=0 usa `gsap.set`), no hay tramos quietos de ≥ 0,6 s y el vídeo sale a −14 LUFS.

## 8. Formato D corto (desde el 4 dic 2026) · el que se usa ahora
El pan (47 s) se quedó en 512 visitas y 11 me gusta. El usuario pidió vídeos más cortos que enganchen más y que estén enfocados a Cestiapp. Los primeros son 63-que-cenamos, 64-fechas, 65-lista y 66-desperdicio.
- **Duración:** 22–25 s, 8–9 líneas de `vo.txt` y unas 70 palabras.
  - Edge pausa en las comas. En las enumeraciones se quitan, por ejemplo "Huevos tomates queso espinacas.".
- **Estructura:**
  - gancho en una frase;
  - dato o problema en 2–3 frases, con un golpe cómico (`C|+10%|-5Hz|.4`);
  - "Truco:" + acción concreta;
  - final de bando hablado ("¿tú o tu pareja?", "¿sí o no?", tres opciones), con 2–3 mitades de color, chips y el protagonista balanceándose (`bando()`).
- **Temas:** problemas que resuelve Cestiapp (qué cenar, lista, fechas, desperdicio…). Cestiapp NO aparece en el vídeo, solo en la penúltima línea del texto del post ("… con Cestiapp (link en la bio)").
- **Datos:** comprobados con fuentes oficiales (MAPA, AESAN, Consumo) y citados en el texto del post.
- **Kit:** con `"kit": true` en `scene.json`, `build.py` antepone:
  - `tools/reel_kit_d/items.js`, con los objetos SVG TOMATO, APPLE, BANANA, CHEESE, SPIN, BREAD, YOGURT, MILK, CHIPS, COOKIES, FISH, STEAK, PAN, CART, TRASH, SUITCASE, COIN y SHIELD, y los helpers mk, sparks, burst, hop, glow, dropIn, wobble, breathe y bando;
  - `items.css`, con los fondos de nevera, cocina cálida y súper, y los chips.
  - No redefinir `$` en `scene.js`.
- **Archivos:** escribir `scene.*` con la herramienta Write, porque los heredocs largos en bash fallan.
- **Animación:** tramos quietos de ≥ 0,6 s = añadir `zoomTo` y un `hop`/`wobble` en ese hueco. Con eso salen al 49–57 % de fotogramas vivos.
