---
name: cestia-reels
description: Skill OBLIGATORIA para crear los Reels de @cestiapp. Formato prioritario desde el 3 dic 2026: D (porque.md: estilo visual/sonoro de @flipas_socio, guion propio, sin palabras malsonantes). También (desde 2026-11-03 solo se publican estos dos formatos; los vídeos 01–27 están retirados). Formato B "mascotas" (tomate y berenjena, explicador de números con hook estilo @numerosdepareja: "pues a medias, claro… ¿es justo? Vamos a verlo") y Formato C "dato curioso" (gancho agresivo y raro tipo reel de los tanques con QR → giro → tu cocina, tipografía cinética editorial). Usar cuando el usuario pida un vídeo/reel/guion nuevo de Cestia, "uno de mascotas", "como el 29/31/32", "uno como el del submarino/tanques", "gancho agresivo", "dato curioso", o preparar vídeos para publicar. Incluye guion, voz, construcción, QA, render, carpeta de publicación y descripción del post.
---

# Reels de Cestiapp · formatos actuales (B mascotas + C dato curioso)

> **3 dic 2026 · FORMATO PRIORITARIO: D "protagonista que se transforma"** (leer `porque.md`). Se toma de la referencia el ESTILO (un protagonista v5 que se transforma, cámara siempre en movimiento, subtítulos arriba con recuadro azul, sin música y efectos literales, voz rápida de colega), NO el guion: cada guion es propio y varía de estructura. Cero palabras malsonantes (ni "narices"). 40–60 s. Viene de @flipas_socio (`referencias/ig-DgICHUUt2w8/`).
> El formato "@que.cambia" (56: iconos planos, 3 consejos, "Si tú…", música) queda **retirado** porque sacó 200 views; el 57–59 se hicieron igual y no se publican sin rehacerlos. Las reglas de duración de 14–18 s de v4 no aplican a D.

Todo vive en `D:\cestia-videos` (C: está lleno). Motor: HyperFrames (HTML + timeline GSAP pausado) generado por Python. Sin música, voz a −14 LUFS + efectos por evento. **Nunca marca ni logo** (la marca hunde los envíos).

## 0. Elegir formato
| | **B · Mascotas** | **C · Dato curioso (gancho agresivo)** |
|---|---|---|
| Resultado | 29-cesta: 1.300 visitas (≈9× el resto) | 33-submarino, 35-astronautas y 37-restaurante (en prueba) |
| Gancho | Las dos mascotas + una cifra de su vida + tensión de casa (la premisa no depende de tener pareja) | Dato real, raro y muy visual de fuera de la cocina (ejército, submarinos, NASA, restaurantes) |
| Cuerpo | Cuenta con cifras redondas, contenedor que se llena, sorpresa al año | "¿Por qué?" → dato útil antes del segundo 8 → consejo en una frase en la misma escena → tarjeta para guardar |
| Estética | Cartoon cálido, sombras de trama, cámara virtual de un plano | Editorial: fondo perla, serif estrecha con una cursiva por frase, monocromo (sin asterisco guía desde v3) |
| Voz | Edge `es-ES-XimenaNeural +15% .34` | Edge `es-ES-AlvaroNeural +10% .36` |
| Duración | 14–18 s (máximo 20 s) | 14–18 s (máximo 20 s) |
| Detalle | **leer `mascotas.md`** | **leer `dato-curioso.md`** |

Alternar formatos en el calendario (B, C, B…) para comparar. Si el usuario no dice cuál, proponer el siguiente guion pendiente del formato que toque.

## 1. Guiones pendientes
- B: `D:\cestia-videos\GUIONES-MASCOTAS-v2.md` (reglas del hook + guiones; marcar `← PRODUCIDO (vídeo NN, salida/…)`).
- C: `D:\cestia-videos\referencias\DfDGJRlRP6k\ESTUDIO.md` apartado H. **Verificar el dato con WebSearch antes de producir** y citar fuentes al usuario; si el dato es discutido, suavizar ("en algunos…", "dicen que…") o descartar.
- Numeración: el siguiente número libre en `videos/` (`ls /d/cestia-videos/videos`). Carpeta `videos/NN-slug/` con `vo.txt` (una línea = una frase).

## 1b. Estilo visual v5 (OBLIGATORIO desde el 30 nov 2026)
Lee `estilo-v5.md` en esta carpeta: los personajes tienen volumen y textura, sin contorno negro, sobre un fondo de cocina realista desenfocado, con animación continua y personajes grandes. Plantillas: `videos/53-miel-v5/edit/tpl.html` (C) y `videos/51-platano-v5` (B). El estilo plano con contorno grueso queda retirado.

## 2. Pipeline común (`tools/fb.sh`)
```bash
bash /d/cestia-videos/tools/fb.sh voz     NN-slug [voz] [rate] [gap]   # vo.mp3 + edit/words_tight.json + prepara el slot
bash /d/cestia-videos/tools/fb.sh preview NN-slug "0,0.5,3,8,…"         # make_NN (si existe) + build + mezcla SFX + hf check + snapshots
bash /d/cestia-videos/tools/fb.sh render  NN-slug                      # render alto + loudnorm −14 → salida/NN-slug.mp4 + métricas
```
- Revisar SIEMPRE los snapshots con Read (contact-sheet*.jpg): caras/elementos visibles en 0 y 0,5 s, nada cortado en bordes, nada que aparezca antes de su palabra, solapes. Los snapshots tomados hacia atrás en el tiempo pueden salir mezclados: ordenar los tiempos de menor a mayor.
- `hf check`: ignorar `content_overlap` y avisos de contraste de textos pequeños; NO ignorar `gsap_cold_seek_hidden_fromto_missing_reveal` (añadir `opacity:1`/`autoAlpha:1` también al destino).
- Métricas (`tools/motion_metrics.py`, las imprime el render): B ≥ 85 % fotogramas vivos y ≥ 2,4 eventos/s; C ≥ 75 % vivos y área ≥ 1 %. Huecos quietos: `python` con el bloque de "runs" muertos (ver `dato-curioso.md`) y rellenar.
- look.py marca G2 (barrido de trama) y G3 (plano único) como FAIL: son falsos positivos en estos formatos.
- Transcribir referencias: `tools/asr_words.py` (faster-whisper está bloqueado por Smart App Control).

## 2b. Checklist de pulido (revisar en CADA vídeo antes del render; ampliar cuando el usuario detecte algo nuevo)
Fallos que el usuario ya ha visto: si aparece uno nuevo, arreglarlo en el motor (no solo en el vídeo) y añadirlo aquí.
**Va junto con la Checklist v4** (`reel-torneo/SKILL.md` §2b: gancho claro a los 2,0 s con imagen ≥ 40 % del cuadro en el fotograma 0, 14–18 s, la voz no repite el titular, lo compartible antes del segundo 8, final de bando, tarjeta para guardar en C). Si algo de aquí choca con ella, manda la v4.
1. **Caras de las mascotas desde el fotograma 0** (`face()` nunca en t < 0,05). Snapshot a 0,5 s con zoom.
2. **Nada cortado en los bordes en ningún momento**, sobre todo con la cámara cerca al principio: etiquetas de nombre, bocadillos, mascotas, contadores. Revisar 0,5–1 s (zoom inicial).
3. **Bocadillos de diálogo:** la cola debe verse como cola (triángulo negro con triángulo blanco encima, `.bub::before/::after`) y **apuntar a la mascota que habla**. Con `x < 60` la cola va a la derecha (clase `tr`, automática en `bubble()`). **La berenjena: bocadillo SIEMPRE ENCIMA de su cabeza** (el motor lo hace solo: `bubble("be", …)` ignora x/y y lo ancla con `right:70px; top:-92px`, crece hacia la izquierda y la cola cae sobre el tallo). Antes iban a su izquierda y flotaban sobre el contenedor sin saberse quién hablaba (lo vio el usuario en varios vídeos).
4. **Checks y círculos dentro de su línea:** nada de `right` negativo dentro de un elemento con `clip-path` (la escritura del menú los cortaba). Reservar `padding-right` y revelar con `inset(-6px …)`.
5. **Contenedor** visible y con sentido (cesta solo si va de compra); lo que va dentro de un objeto es hijo de él (si no, "flota").
6. **Dibujos con nivel** (degradados, detalle reconocible; nada de rectángulos planos). La nevera simple fue rechazada: usar como mínimo el nivel de `fridge_svg()` del 33.
7. **Movimiento:** sin tramos quietos > 0,3 s (análisis de "runs"); balanceos combinados.
8. **Restos de escenas anteriores** (partículas, burbujas) ocultos con `display:none` al cambiar.
9. **Texto que no coincide con la voz**: puntuación recuperada de `vo.txt`; cada elemento aparece con su palabra, no antes.
10. **Cada elemento que entra tiene su salida.** Etiquetas tipo "T − 5 MESES" o chips se quedaban hasta el final, encima de todo. Al escribir un `fromTo` de entrada, escribir ya su `to(opacity:0)`. Revisar el último snapshot buscando restos.
11. **Textos encima de objetos que crecen** (pila de cajas, cohete): ponerles fondo opaco (chip con borde) para que se lean. Centrar con `margin:0 auto; width:fit-content`, nunca con `transform: translateX(-50%)`, porque GSAP lo pisa (`gsap_css_transform_conflict`).
12. **Contadores que bajan** (3.900 → 1.300): el `Odo` de build_29 calculaba mal el salto de más de 24 posiciones hacia abajo (salía 1.500). Arreglado en el motor; comprobar siempre en un snapshot que el número final coincide con la voz.
13. **Cambio de escena con iris** (`#home`): lo que tiene `z-index` propio (rueda, tarjetas) queda POR ENCIMA del iris. Sacarlo con un `to(opacity:0)` justo antes del corte.
14. **Partículas al cortar**: `display:none` con `tl.set` en el corte. Un `to(opacity:0)` no basta mientras siguen activos tweens que ponen `opacity:1`.
15. **HTML generado que rellena listas** (`gn_html` → `CUBES`): generarlo ANTES del guion visual. Si no, la lista está vacía cuando se programan las animaciones y los objetos salen vacíos (pasó en el 37).
16. **Palabras extranjeras en la voz** (mise en place): en `vo.txt` se escriben en fonética ("mis en plas") y el diccionario `DISPLAY` las corrige en pantalla. `at()` usa ya la grafía corregida.

17. **Caras de personajes mezclados (C + mascotas):** la regla CSS de las mascotas `.ey, .mo {visibility:hidden}` también oculta los ojos del chef y del piloto, que tienen la misma clase `.ey`. Hay que acotarla a `#to .ey, #be .ey…`. Además, comprobar con zoom que los ojos de cada personaje se ven en el fotograma 0 y que ningún sombrero o gorra los tapa (pasó en el 40).

18. **Ojos por defecto ocultos por especificidad CSS:** al acotar la regla a `#to .ey` (1 id + 1 clase) la de `#to-ey-n {visibility:visible}` (solo 1 id) pierde y las mascotas salen SIN CARA hasta el primer `face()`. Escribirla como `#to #to-ey-n, #to #to-mo-n, #be #be-ey-n, #be #be-mo-n`. Se notaba solo cuando las mascotas están en el fotograma 0 (pasó en el 41-v2). Arreglado en build_40 y _build_41.

19. **El asterisco guía (`#guide` de build_33: "*" negro de 6 brazos con halo azul + `#ripple`, movido con `go()`/`tap()`) NO va en el formato C v3.** Sin el texto editorial alrededor no representa nada: QA lo leyó como fallo de render y tapaba justo lo que se explicaba (termómetro de la puerta, leche, latas). Quitado del todo en `_build_41` (sin sustituto). Si se copia de build_33/35/37/40, borrar `#guide`, `go()`, `tap()` y sus tweens de balanceo; el movimiento lo dan los objetos de la escena. Los `ring()` de colores sí se pueden usar.
20. **Cosas "ya en marcha" en el fotograma 0** (sudor, olas): un `fromTo` con `immediateRender:false` y desfase `i*.11` no pinta nada en t=0. Para lo que debe verse en el fotograma 0, `immediateRender:true` y sin desfase (`sweat(0, …)` ya lo hace en `_build_41`).
21. **Final (v4, B y C):** el chiste lo hace un personaje (el tomate SOSTIENE el objeto con cara culpable: mirada de lado + dientes apretados), nunca un objeto que vuela solo. El "¬¬" de la berenjena va dibujado EN SU CARA (caras `guilty`/`unamused` en `_build_41`), no en un bocadillo. Cierra una **pregunta de bando** que pueda contestar cualquiera (13–24 años, sin necesidad de tener pareja) con **dos opciones grandes** ("¿CON o SIN cebolla?", "Tu leche: PUERTA / BALDA"); **nada de YO / MI PAREJA**. Las opciones van por encima de la nevera (`top:440`), sin tapar termómetros. En C, después va la tarjeta para guardar (1,5 s, ≤ 8 palabras). El vídeo acaba ≤ 1,5 s después del último remate.
22. **Titular en zona segura:** caja ≤ 960 px (60 px a cada lado). Bajar `font-size` hasta que quepa (líneas de 22–26 letras → 52–60 px).
23. **Subtítulos palabra a palabra con espacio fijo:** con `span.w {display:inline-block}` + espacio de texto entre spans, el `scale` de entrada (1,3 en las palabras en cursiva) y el `blur` se comen el hueco y se lee "ycompraba". Quitar el espacio de texto y poner `.w {margin: 0 .16em}`, con el `scale` de entrada ≤ 1,08 (arreglado en `_build_45-musica`).
24. **Pastillas sobre lo que cae:** las etiquetas que dicen qué es cada cosa (RÁPIDA/LENTA…) van con `z-index` mayor que las notas u objetos que caen; si se animan con `scale`, centrarlas con la propiedad CSS `translate: -50% 0`, no con `transform`.
25. **Opciones de bando hasta el último fotograma (C):** la tarjeta GUARDA no las tapa; van en una copia fuera de `#stage` (encima de `#dim`) bajo la tarjeta. Ojo con el zoom lento de `#stage` (×1,04): una pastilla a 60 px del borde acaba a ≈ 45 px; dentro del stage, dejarlas a ≥ 80 px.

## 3. Publicación
- Copiar el mp4 final a `D:\cestia-videos\publicar\` con prefijo de orden y añadir su entrada en `publicar\PUBLICAR.md` (fecha propuesta, hora 19:30–20:00, formato, descripción lista, palabra del CTA). Marcar los ya subidos con ✅.
- Descripción: gancho (frase 1) + 2–3 líneas con la cuenta/el dato ("cuenta de ejemplo" en B; fuente resumida en C) + la pregunta de bando del final del vídeo (y **comentario fijado = esa misma pregunta**) + "Comenta PALABRA y te mando … gratis 👇" + 5 hashtags. Recordar: etiqueta de IA activada, sin música de Instagram, contestar a mano por DM a quien comente la palabra.
- Hora: 19:30–20:00 fija mientras se comparan formatos (no cambiar dos variables a la vez).

## 4. Entregar al usuario
Ruta del mp4, tira de 4–7 fotogramas (`ffmpeg … tile=Nx1` → `qa/NN-strip.png`, mostrarla con `![](ruta)`), métricas, descripción del post y qué toca después. Guardar en memoria cualquier preferencia nueva del usuario.
