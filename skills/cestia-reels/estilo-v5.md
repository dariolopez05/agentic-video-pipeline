# Estilo visual v5 (OBLIGATORIO desde el 30 nov 2026)
El usuario lo aprobó con el 51-plátano v5 ("mucho mejor este estilo", "ha funcionado mejor"). Sustituye al estilo plano con contorno negro grueso y personajes pequeños. Aplica a B y C.

## Plantillas (copiar y adaptar, no partir de cero)
- **Librería común: `D:/cestia-videos/tools/v5lib.py`** (empezar por aquí).
  - Piezas: `tomato()`, `eggplant()`, `bac()`, `face()` y `char()`, el fondo de cocina `BG`, los filtros `DEFS` y los helpers de la timeline: `M`, `blink`, `sq`, `breathe`, `look`, `pop`, `wave`, `sparks`, `counter` y `camera`.
  - La función `page()` monta el HTML con los subtítulos ya hechos.
  - Ejemplos: `tools/build_50-bolsas-v5.py` (B, avalancha) y `tools/build_52-esponja-v5.py` (B, pantalla partida + lupa).
  - Para rotar los brazos de un SVG hay que usar `data-o` (lo convierte en svgOrigin), no `transform-origin` en CSS: con CSS los brazos salen volando.
  - Los personajes no pueden quedar a menos de ~100 px del borde, porque la cámara se acerca hasta ×1,2 y los recorta.
- **C (dato curioso):** `D:\cestia-videos\videos\53-miel-v5\edit\tpl.html` + `tools/build_53-miel-v5.py`. El build mete `W`/`CH` (palabras de `words_tight.json` con puntuación a mano y trozos de subtítulo a mano) y escribe `sfx_cues.json`. Después: `python tools/mix_sfx.py videos/NN-slug <dur>` → `hf snapshot` → `bash tools/fb.sh render NN-slug`.
- **B / aguacate-plátano:** `D:\cestia-videos\videos\51-platano-v5\edit\animations\slot_main\index.html`.
- La voz se puede reutilizar del ganador del torneo (`vo_tight.wav` + `words_tight.json`): el estilo nuevo no cambia el guion.

## Cómo se ve
- **Personajes grandes** (≈ 600×780 px el principal), centrados sobre la encimera; el fotograma 0 se entiende sin leer.
- **SVG con volumen, sin contorno negro:** degradados radiales, textura `feTurbulence` + `feDiffuseLighting` (filtro `bumpS`), brillo especular difuminado, gradiente `shade` (luz arriba a la izquierda, sombra abajo a la derecha) y sombra de contacto difuminada.
- **Fondo de cocina realista y desenfocado:** ventana con luz, botes desenfocados en la balda, encimera de madera con vetas, viñeta y grano. Si el dato pasa en otro sitio (tumba, súper…), se usa un decorado propio solo en el gancho y se pasa a la cocina con un destello.
- **Cara expresiva:** ojos grandes con brillo, cejas, mofletes difuminados y varias bocas (sonrisa, feliz abierta, "o" de susto). Cada frase cambia la cara.
- **Cambios de material realistas:** el aguacate se oscurece al madurar, la miel se vuelve blanca y granulada (filtro `cry`) y luego vuelve a ser líquida, las manzanas se llenan de manchas.
- **Los textos siguen igual que en v4:** pastillas blancas o amarillas con borde negro, subtítulos palabra a palabra (bajo el titular mientras está y luego arriba, en `top:190`), TRUCO, final de bando y tarjeta GUARDA.

## Animación continua (nunca quieto)
- La cámara se acerca despacio (`#cam` de 1,12 a 1,26) con parallax del fondo, y la luz de la ventana respira.
- Los personajes respiran (`scaleY` 1,014, yoyo), parpadean, mueven las pupilas hacia lo que pasa y aplastan y estiran (squash & stretch) en cada golpe o salto.
- Partículas difuminadas: gas, polvo, vapor, gotas y chispas.
- Gags físicos en cada frase: bacterias que rebotan con ojos en X, el tarro en el baño maría con toalla, una bolsa que se mueve…
- Efectos de sonido a juego con cada acción (`sfx_cues.json`, librería CC0 de editing-videos).

## Comprobaciones
- Al menos 2 rondas de snapshots, leyendo los `contact-sheet*.jpg`.
- Errores típicos:
  - elementos que aún no han entrado y se ven en el fotograma 0: ponles `gsap.set` fuera de cuadro;
  - textos encima de caras;
  - el decorado del gancho que no se desvanece.
- Render: tiene que pasar G0, G2 y G3, con −14 LUFS.
- Tira de control: `qa/NN-v5-strip.png`.
