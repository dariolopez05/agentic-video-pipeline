# Formato B · Mascotas (tomate + berenjena)

Todo vive en `D:\cestia-videos` (C: está lleno). Motor = HyperFrames (HTML + GSAP pausado) generado por Python.

## 0. Leer antes de empezar
- **Checklist v4** (`~/.claude/skills/reel-torneo/SKILL.md` §2b): manda sobre todo lo de este archivo donde choque (14–18 s, final de bando sin YO / MI PAREJA, gancho claro a los 2 s).
- `referencias/De8nPLxK8uS/ESTUDIO-A-FONDO.md` → receta de 12 puntos (apartado G) y mapa de SFX.
- `GUIONES-FORMATO-B.md` → guiones listos (marcar `← PRODUCIDO (vídeo NN)` al terminar).
- Vídeos de referencia propios (copiar el más parecido como punto de partida):
  - `29-cesta-v2` — cesta central + cubo (motor original `build_29-cesta-v2.py`).
  - `30-tupper` — bote de monedas + 20 días (`make_30.py` + `_body_30.py`).
  - `31-invitado` — cesta como contador de decisiones (sin €), tablero de 4 tarjetas, sello INVITADO, gorro de fiesta, reloj (`make_31.py` + `_body_31.py`). Plantilla P2.
  - `36-cubo` — SIN cesta: nevera transparente con la comida como hija (`#fridge` + `FITEMS`), cubo con contador (`binp`) y `throw(k, t, €)` en parábola, nota escrita a mano, días con icono propio (`DICON`), sartén con tortilla que se voltea (con `scaleY`, no `rotation`). Plantilla P2 (`make_36.py` + `_body_36.py`).
  - `34-viernes` — SIN cesta: pila de cajas de pizza (`#stack` con 52 cajas hijas que caen con `dropbox()`), que crece hasta salirse del plano mientras la cámara se aleja; se tambalea desde la base. Tras el barrido, una caja con lazo y corazón. Contador grande que sube y luego BAJA (3.900 → 1.300 → 2.600), con dos etiquetas que se intercambian (`#lb1`/`#lb2`). Plantilla P1 de dos opciones (`make_34.py` + `_body_34.py`).
  - `32-a-medias` — SIN cesta: dos vasos de cristal con grifo/chorro/olas, un contador por mascota, días alternos rojo/morado (`make_32.py` + `_body_32.py`). Plantilla P1. Ejemplo de cómo cambiar el contenedor, mover mascotas, añadir contadores (`W_ODO`/`H_ODO`) y redefinir `hop()`.

## 1. Guion: hooks estilo @numerosdepareja (OBLIGATORIO)
Leer `GUIONES-MASCOTAS-v2.md`: tiene las 10 reglas del hook y 6 guiones listos (usarlos antes que `GUIONES-FORMATO-B.md`). Resumen:
- **En los primeros 2 s (v4):** premisa entera clara (titular con cifra o contraste + voz desde el fotograma 0); el fotograma 0 es una imagen que se entiende sin leer, con lo protagonista ocupando ≥ 40 % del cuadro.
- **Tema = tensión de casa** (quién cocina, decide, compra o paga), para que la gente comente tomando partido. La premisa **no depende de tener pareja** (el público es 13–24 años). No un consejo genérico.
- **Elegir una plantilla:**
  - **P1 "lo de siempre + ¿es justo?"**: "…pues a medias, claro. Pero ¿esto es justo? Vamos a verlo." Es el de 20k likes.
  - **P2 "veredicto provocador"**: "Si [síntoma]… [etiqueta incómoda]." + "Bastan N cosas" + cierre que repite la etiqueta.
  - **P3 "3 opciones"**: "¿con cuál se discute menos?"
- **Escribir para la voz:** "pues", "claro", "vale", "fijaos", "¿y qué les queda ahora?", puntos suspensivos, "vosotros". Es lo que hace que suene natural.
- **Cifras redondas** elegidas para que salga una igualdad o cifra sorpresa limpia. La cuenta va escrita debajo del guion.
- **Cierre (v4):** pregunta de bando con dos opciones grandes en pantalla ("¿CON o SIN cebolla?"). Nada de "Comenta PALABRA" ni "Envíaselo" dentro del vídeo.
- **Duración (v4):** 14–18 s (máximo 20 s), algo cambia en pantalla cada ≤ 1,5 s. Lo compartible (mejor chiste o dato útil) antes del segundo 8; la voz nunca repite el titular.
- **Prohibido:** marca o logo, y "los españoles gastan…". En la descripción, la palabra "(ejemplo)".
- Una línea de `vo.txt` = una frase. Escribir "táper" si la voz es Chatterbox.

## 2. Voz
```bash
mkdir -p /d/cestia-videos/videos/NN-slug && # escribir vo.txt dentro
bash /d/cestia-videos/tools/fb.sh voz NN-slug            # Edge Ximena +12 %, hueco .38 s
```
Genera `vo.mp3`, `edit/vo_tight.wav`, `edit/words_tight.json` ([{text,start,end,phrase}]) y prepara `edit/animations/slot_main` (copia config + fuentes del 29). El 29 triunfó con esta voz: no bloquear un vídeo por la voz. Alternativas en `voces-prueba/` (Chatterbox MIT, local, lento). ElevenLabs solo si hay créditos.

## 3. Construir (patrón make + body)
El motor es `tools/build_29-cesta-v2.py`: personajes, cámara, `Odo`, `Ticker`, física, SFX y plantilla HTML. Un vídeo nuevo NO copia el motor: escribe dos archivos.

- `tools/_body_NN.py` — solo el guion visual (copiar `_body_30.py` como punto de partida).
- `tools/make_NN.py` — ensambla `build_NN-slug.py` = cabeza de build_29 (hasta `# Mundo: posiciones de reposo`) + `_body_NN.py` + cola de build_29 (desde `# ── Ensamblado ──`) con reemplazos de textos/iconos/CSS (copiar `make_30.py`; cada reemplazo lleva `assert`).

### API disponible en el body
| Helper | Para qué |
|---|---|
| `W.words`, `at("palabra", n)` | tiempos de la voz; `n` = n-ésima aparición (¡ojo con palabras repetidas en la pregunta!) |
| `P[i]` | inicio de la frase i |
| `S(name, t, db)` | efecto de sonido (librería CC0 `~/.claude/skills/editing-videos/library/sfx`) |
| `tomato()`, `eggplant()`, `face(m, "happy/worry/shock/smile/normal", t, sweat)`, `hop(m, t)` | mascotas (`#to`, `#be`) |
| `item_svg(kind)` | 16 ingredientes + se puede sobrescribir para añadir (ver plate/sandwich/tupper en `_body_30.py`) |
| `drop(kind, wx, wy, t, …)`, `eject(ids, t)`, `puff(x, y, t)` | caída con física + aplastamiento + sonido |
| `bubble(parent, txt, t, dur, x, y, cls)` | bocadillo con cola con contorno. Tomate: x/y libres (x < 60 → cola a la derecha). **Berenjena: siempre encima de su cabeza** (x/y se ignoran) |
| `slam(sel, t)`, `shake(t)`, `out(sel, t)` | etiqueta que golpea, temblor, salida |
| `cam(cx, cy, s, t)` | cámara virtual (un solo plano; deriva lenta entre movimientos) |
| `Odo("pill"/"big", …)`, `Ticker(id)` | cuentakilómetros con desenfoque, textos del HUD `// 0X — capítulo` |

**No repetir siempre la cesta en el centro.** Cada guion tiene su contenedor propio (vasos o relojes de arena por mascota, bote de monedas, pila de cajas, nevera, tablero…). Se crea en `_body_NN.py` y la cesta se oculta con CSS en `make_NN.py` (`.bk {{ display: none; }}`).

Esqueleto de capítulos (como el 30): HUD + contenedor que se llena → pregunta con 3 tarjetas + sello "¿CUÁL?" → opción 1 (llenado, mascota preocupada) → opción 2 → **barrido de trama** (único) → opción 3 ganadora (mascotas felices, salto) → lluvia de monedas + cifra grande al año → pregunta de bando con dos opciones (v4; antes: prueba social "@usuario · PALABRA" + confeti + CTA). En v4, con 14–18 s, recortar capítulos hasta que quepa.

## 4. Previsualizar y revisar
```bash
bash /d/cestia-videos/tools/fb.sh preview NN-slug "0,0.5,1,2,4,6,8,10,12,14,16,18"
```
Mirar los snapshots (Read) buscando: textos cortados en bordes, elementos que aparecen antes de su palabra, huecos sin movimiento > 1 s, solapes. `hf check` sin errores. Trampas conocidas:
- Ocultar al inicio con CSS `visibility:hidden` o `PRESET gsap.set`, nunca `tl.set` en 0.
- Nada de `autoAlpha` sobre elementos clip; transformaciones iniciales en PRESET, no en CSS inline.
- Columnas del odómetro en px; ocultar `.day`, no el padre.
- Tiempos negativos → clamp.
- **Nunca `face()` en t < 0,05**: los `tl.set` en t=0 no se pintan y las mascotas salen SIN CARA hasta su siguiente expresión. Primera expresión en .06 / .1. Comprobar siempre un snapshot a 0,5 s con zoom a las caras.
- Duraciones de deriva (`DRIFT`) siempre positivas: el inicio debe ser menor que el final.
- `Odo` con valor inicial 0 y las columnas justas (`Odo("big", 2, 0)` para contar hasta 99); rodar de 1000 a 30 sale mal. Para contadores extra, `make_NN.py` parchea la cabeza: `H_ODO`/`W_ODO` con los nuevos ids (ver `make_32.py`).
- Edge devuelve palabras sin puntuación y los silencios entre frases son largos (~1 s): rellenar cada hueco con un salto, bocadillo o deriva de cámara.
- Movimiento: si el render da < 85 % vivos, primero ampliar el balanceo continuo de las mascotas (`#to-bob` y: 6→−20, `#be-bob` rotation ±8) y después añadir saltos/bocadillos en los tramos muertos que liste el análisis de "runs".
- `fromTo` que revela algo oculto: `opacity:1`/`autoAlpha:1` también en el destino.

## 5. Render y puertas de calidad
```bash
bash /d/cestia-videos/tools/fb.sh render NN-slug
```
Objetivos (29: 100 %, 31: 90 %, 32: 93 % vivos): alive ≥ 85 %, eventos ≥ 2,4/s, área mediana ≥ 1 % (referencia 5,3 %: más grande = mejor), −14 LUFS, 2,5–4 SFX/s (lo imprime `mix_sfx.py`), duración 14–18 s (máximo 20 s, v4). Si no se cumple: acercar cámara, más saltos/bocadillos en huecos, más caídas.

## 6. Entrega
- `salida/NN-slug.mp4` + copia en `publicar/` (ver SKILL.md §3). Marcar el guion como producido en `GUIONES-MASCOTAS-v2.md`.
- Descripción del post: gancho con la cifra + "(cuenta de ejemplo)" + la pregunta de bando del final (también como comentario fijado) + 5 hashtags + recordar etiqueta de IA y "Comenta PALABRA" (responder por DM a mano).
- Enseñar al usuario 2–3 fotogramas clave y las métricas.

## 7. Capa v2 (7 nov 2026, obligatoria en mascotas nuevas)
`tools/_b2.py` se antepone al body en `make_NN.py`; 34, 32, 36 y 31 son los ejemplos.
- `caps_v2(first_n, nums, emph, skip)`: subtítulos grandes arriba, primer bloque escrito en el fotograma 0; `nums` convierte cifras habladas; se llama al final del body.
- `punch("texto", t0, t1, small)`: corte a negro con pregunta al espectador antes del segundo 6.
- `send_v2("texto", t_rec, t_type, t_send)`: destinatarios, mensaje y envío; sustituye al "Comenta PALABRA".
- `cta_html, cta_css = "".join(B2_HTML), b2_css()`; `TOTAL = W.end + 1.5`; `first_n` ≈ todo el gancho.
- Guion 14–18 s (v4; antes 24–30 s): Ximena +15 %, hueco .2, comas en listas, sin "vamos a verlo" ni "fijaos". Tras el consejo va una sorpresa (31: se invierte el "lo que quieras"; 34: "ni te apetecía"; 36: "nunca iba a ser una crema").
- Trampas: `at("palabra")` cuenta apariciones de todo el guion (en el 32 `hace` estaba dos veces). `.chapw` y `#hudl` van ocultos. `.cw` ya existía en el 32: las palabras usan `.kwd`.
- El gancho no puede tener el centro vacío (34: pizza gigante que gira desde el fotograma 0).

## 8. Capa v3 (10 nov 2026, manda sobre la §7 donde choquen)
Datos reales en la memoria `project-reels-analytics`. Ejemplos: `_body_36.py` y `_body_31.py`.
- `punch()` ya NO es negro: tarjeta blanca encima de la animación (la pantalla negra hacía perder un 20 % entre los segundos 5 y 8).
- Sin `send_v2` ni "Envíaselo": última frase de `vo.txt` = **pregunta de bando (v4)** que pueda contestar cualquiera, sin necesidad de tener pareja ("¿Te lo comes?", "¿CON o SIN cebolla?") + `ask2("SÍ", "NO", t)` con las dos opciones grandes. **Nada de "Y en tu casa, ¿quién…?" + YO / MI PAREJA.** `TOTAL = W.end + .8` (make: reemplazo de la línea TOTAL; siempre ≤ 1,5 s tras el último remate).
- ❌ NO usar `series(n)`: con la etiqueta "CAP. n" en el fotograma 0, cubo tuvo 41,5 % de saltos y 280 visitas; invitado sin ella, 1.501 (13 nov).
- Cámara del final cerca de las mascotas (escala ≥ 1.0), no alejada para el móvil del envío.
- Descripción: "Mándaselo a…" al final y comentario fijado con la misma pregunta de bando del vídeo.
- **Claridad ante todo:** cada frase se entiende sin pensar. Literal y concreta ("decide las cenas y compra solo eso", "el viernes se cenan las sobras"), nunca frases ingeniosas tipo "la lista sale del menú, no del pasillo" o "hacérsela al cubo". Juegos de palabras solo en la sorpresa final. Al cambiar una frase, mover los `at("palabra")` del body a las palabras nuevas y actualizar los rótulos de `make_NN.py`.

## 9. Capa v3 "wow" (13 nov 2026; ejemplo: `make_38.py` + `_body_38.py`)
- Fotograma 0 = situación absurda ya en marcha (torre de 14 cacharros tambaleándose), no mascotas esperando. v4: lo protagonista ocupa ≥ 40 % del cuadro y se entiende sin leer (nada clave en tickets ni letra pequeña).
- `titular("<i>14 CACHARROS</i><br>PARA UNA TORTILLA", P[1] - .2)` en `_b2.py`: titular gigante (el QUÉ, con cifra o contraste) mientras la voz cuenta el contexto. v4: el titular tiene que estar en pantalla a tiempo para que la premisa se entienda a los 2,0 s (si `P[1]` cae más tarde, adelantarlo), y la voz no lo repite. La frase 0 NO lleva subtítulo: `caps_v2(skip={0}, first_at=P[1] - .05, …)`.
- Segundo gancho a los ~11 s ("y aún falta lo peor"): cruje la escena, zoom a una mascota, ocultar contadores que choquen con los subtítulos.
- Guiones pendientes en `D:\cestia-videos\GUIONES-v3.md`.
