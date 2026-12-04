---
name: cestia-video
description: SOLO para mantener o revisar los vídeos ANTIGUOS de Cestia (01–27, formatos retirados desde 2026-11-03: remezclas, música, arreglos). Para CUALQUIER vídeo, reel o guion nuevo usar la skill cestia-reels (formatos mascotas y dato curioso).
---

# Cestia · pipeline de vídeo (orden fijo, no saltar pasos)

Raíz: `D:\cestia-videos` (C: va justo de espacio: todo en D:). Antes de cada comando: `. /d/cestia-videos/env.sh`.
Python: `PYTHONIOENCODING=utf-8`. Sin scipy. Investigación de fondo: `INVESTIGACION-MOTION.md`.

## 0 · Reglas de marca (siempre)
- No es un anuncio. La voz nunca dice la marca. **Sin marca de agua** (desde 2026-10-25: el @cestiapp ya sale en cada Reel) y nada de cartela con logo.
- Arranca en mitad de la acción. El hook va en las palabras del espectador y cae en el primer segundo. El final hace loop al primer frame.
- **Que no se perciba marca (si huele a anuncio, no se comparte).** Test obligatorio de cada guion: "¿lo publicaría tal cual una cuenta de humor/familia sin nada que vender?". Si no, reescribir.
  - La historia y la emoción son el protagonista. La "solución" aparece como un hábito humano (una lista en papel, la nevera, decidir el domingo), nunca como pantalla de app, feature o beneficio de producto.
  - Cero lenguaje de marketing: nada de "en 1 minuto", "gratis", "descubre", "la app que…", slogans ni promesas. Voz de amigo/a contando algo, primera persona, coloquial, algo imperfecta.
  - CTA solo social ("mándaselo a…", "etiqueta a…", "comenta…"), nunca "link en bio" ni "descárgala" dentro del vídeo.
  - Cero marca dentro del vídeo: ni marca de agua ni logo. La marca vive en el perfil (@cestiapp) y la descripción. `WATERMARK_HTML` ahora está vacío en `cestia_video_common.py`; no volver a ponerlo. Para quitarla de un mp4 viejo: `tools/delogo_all.sh`.
  - Lecciones de la revisión como usuario (`REVISION-USUARIO.md`, 2026-10-20):
    - Nada de capturas de la app con precios ni etiquetas "60 min".
    - Nada de "comenta X y te lo mando": suena a embudo automático.
    - Nada de pantalla partida A/B en miniatura.
    - Nada de pasar de historia a tutorial numerado ("lo que me funcionó: 1, 2…"); ahí abandona la gente sobre el segundo 12–15.
    - Ni fotograma 0 vacío ni objeto quieto sin conflicto.
    - Duración ideal: 22–27 s.
    - Lo que funciona: frases literales de casa ("ya verás", "no hay nada"), contradicción en 2 frases, escena nocturna concreta y CTA social de mandar o etiquetar.
  - Al menos 2 de cada 3 vídeos sin ninguna referencia a planificar/menú: puro momento identificable. El perfil hace la venta.
- Estilo propio: papel crema, Fraunces / Caveat / DM Mono, paleta de `cestia_video_common.py`. Solo iconos Lucide, nunca emojis. No inventar cifras (ver `HOOKS.md`, apartado Proof Allowed).

## 1 · Guion → skills `hooksmith` + `short-form-script` + `short-form-video`
- **Primeros segundos (prioridad del usuario):** el fotograma 0 es la imagen más fuerte, con el texto gancho ya visible y algo moviéndose desde el frame 0. Corte o giro antes del segundo 2. Rehook visual antes del segundo 4.
- Estructura: hook < 1 s (texto en pantalla, sin fade-in) → rehook a los 3–5 s → un pattern interrupt cada 2–4 s → payoff → loop. Duración de 20 a 35 s.
- La voz y el texto en pantalla hacen trabajos distintos.
- Cada guion pasa el filtro del agente revisor (`BRIEF_AGENTE.md`) antes de producir.
- En cada guion se anota el **tono musical** (tierno, cómico, tensión → alivio, nostálgico, enérgico) y el **momento wow** (el plano que merece captura).

## 2 · Voz → `video-use`
- Paso 1: `vo_tandaN.py <name>` → `tts_vo.py bIHbv24MWmeRgasZH58o vo.txt vo.mp3` (ElevenLabs, como máximo 2 peticiones a la vez).
- Paso 2: `video-use/helpers/transcribe.py vo.mp3 --language es --num-speakers 1` → `tighten_vo.py edit vo.mp3 0.5`.
- **Sin créditos de ElevenLabs (plan gratis, 10.000 al mes):** voz provisional con `tools/tts_kokoro.py vo.txt vo.mp3` y transcripción local con `tools/transcribe_local.py vo.mp3` (Parakeet, alineado al texto del guion). Al volver los créditos se rehace solo la voz y se reconstruye: las animaciones siguen los tiempos de las palabras.
- **Alternativa gratis mejor que Kokoro (2026-10-31):** `tools/tts_edge.py [voz] [rate] [hueco]` en la carpeta del vídeo (Edge neural TTS, `es-ES-XimenaNeural` por defecto, una petición por frase). Escribe `vo.mp3`, `edit/vo_tight.wav` y `edit/words_tight.json` con tiempos de palabra exactos del TTS: no hace falta transcribir ni `tighten_vo.py`. Usar `.venv` python.
- **Retención:** se construye con `CESTIA_VO_LEAD=0.15` y se mezcla con `mix_pro.py <name> <pista> 6 0` (respiro 0). Así el fotograma 1 ya se mueve, sin la congelación inicial.

## 3 · Storyboard antes de construir → `motionmaxxing` (judgment + craft laws) + `hyperframes-creative`
- Tabla de beats: qué se mueve, entrada y salida, el objeto que pasa a la escena siguiente, y cómo se ve el plano tapando el texto.
- **Un solo protagonista por frame.** Como mucho un 25 % de los beats son "el punto".
- Momento wow por vídeo: transición shader del registry (`npx hyperframes catalog`, `hyperframes-registry`), un hero 3D (`motionmaxxing/runtime/hero3d`) o un efecto de `motion-effects`.

## 4 · Construcción → `hyperframes-core` / `-animation` / `-keyframes` + `build_<name>.py`
- Se copia el esqueleto de `videos/06-nevera`. Las escenas son `.clip` con `data-start`, `data-duration` y `data-track-index`.
- Solo `fromTo` / `to` / `set`, con `immediateRender:false` en los fromTo repetidos. Rotaciones SVG con `svgOrigin`.
- **Leyes de movimiento (motionmaxxing):**
  - Se entra moviéndose desde el borde o desde un tamaño mayor, nunca creciendo desde 0 ni con fade. Easing de llegada `power3/4.out` y de salida `power2.in`.
  - El movimiento mediano dura unos 10 frames (0,33 s). Overshoot raro y suave.
  - Nada de bounce, glow, gradientes en texto, efecto máquina de escribir, etiquetas en esquinas ni contadores tipo "01/03".
  - **Ningún plano quieto:** en cada pausa queda algo vivo (drift lento de cámara de 1–2 %, sombra que respira, vapor, parpadeo de luz). Una pausa intencionada de 0,6–1,5 s solo antes de un payoff.
  - Cortar sobre movimiento, no sobre reposo. Mantener el final entre 0,6 y 1,4 s.
- Subtítulos con `Words.captions` (o `caption-animation`): zona segura en el centro de 900×1400, lejos del 12 % superior y del 20–35 % inferior.

## 5 · QA visual (antes de mezclar; los fallos se arreglan, no se discuten)
1. `hf check` (layout y contraste) → `node ~/.claude/skills/motionmaxxing/scripts/lint.mjs index.html` (G5, sin page chrome).
2. `hf snapshot --at ...` en cada beat. Describir cada frame en una frase y hacer una crítica dura con `review-animations`: hook, legibilidad en móvil, un protagonista, textos solapados, beats muertos.
3. `hf render --quality high` → copiar a `salida/sin-musica/<name>.mp4`.
4. `python ~/.claude/skills/motionmaxxing/scripts/look.py salida/sin-musica/<name>.mp4 --out qa/<name> --expect <s>`:
   - **G0, G2 y G3 en PASS.** El hold final tiene que ser ≤ 1,4 s.
   - Revisar `still.txt`: un tramo quieto de más de 0,6 s que no sea una pausa intencionada → se añade vida.
   - La banda de movimiento humano tiene una mediana de 6,8/255. Por debajo de 3 hay que preguntarse qué está vivo en pantalla.
5. Hacer 2–3 pasadas honestas antes de enseñar el vídeo.

## 6 · SFX → `editing-videos`
- Los cues van en `sfx_cues.py[<name>]`, con tiempos de `tools/events.py index.html`.
- Un golpe por cada movimiento importante (whoosh, pop, click). Unos 15 dB por debajo de la voz y nunca encima de una palabra clave.
- Más sonidos en `~/.claude/skills/editing-videos/library/sfx` (CC0; buscar con `node library/search.mjs`).

## 7 · Música adaptada → `mix_pro.py` (nunca `add_music.py`)
- **Elegir la pista según el tono del guion** (tabla de abajo) y no repetir la del vídeo anterior. La Lo-Fi 04 (766) está descartada por el usuario.
- `python tools/mix_pro.py <name> musica/mixkit/<pista>.mp3 [bajo_voz=6]`. El script hace todo esto solo:
  - Detecta el BPM y busca el tramo de la pista en el que los cortes de escena y los SFX caen en el beat.
  - Prefiere un final natural de la pista o un cierre de compás.
  - Ducking por bandas: la música baja en 300 Hz–4 kHz mientras hay voz y solo 2–3 dB en el resto.
  - Master a −14 LUFS con limitador true-peak.
  - Escribe `salida/con-musica/` y `salida/<name>.mp4`, y añade una línea a `musica.log`.
- La música tiene que oírse (el usuario se quejó cuando estaba demasiado baja), pero sin tapar la voz. Si un tema es muy denso: `bajo_voz=8`.

| Tono | Pistas (`musica/mixkit/`) |
|---|---|
| cómico / torpe | 808 I'm Hungry, 983 Cherry on Top, 1072 Owies Ukulele |
| ligero / día a día | 1077 Sounds Good, 529 Walking in the Park, 840 That's the Way of Life |
| tierno / emotivo | 813 Magical Moment, music-cozy-acoustic, 801 Happy Home |
| cansancio → alivio | 494 Chill Bro, 493 Beautiful Dream |
| enérgico / ritmo | 644 Upbeat Jazz, music-energetic-jazz-funk |
| más CC0 | `~/.claude/skills/editing-videos/library/music/` (copiar a `musica/mixkit/`) |

Mejoras posibles:
- Si hay plan de pago de ElevenLabs, `tools/music_gen.py` compone una pista a medida con la duración exacta y una sección por escena (`--plan`).
- Si el usuario instala el CLI de HeyGen y hace `heygen auth login --oauth`, `media-use resolve --type bgm` da acceso a 10.000 pistas.

## 8 · QA final y entrega
- `look.py salida/<name>.mp4 --expect-audio`: audio presente, alrededor de −14 LUFS y TP ≤ −1.
- Ver el vídeo completo a velocidad real.
- Entregar al usuario: ruta de `salida/<name>.mp4`, pista elegida y por qué, números de las gates y lo que aún mejorarías. Sin autocertificar ("está perfecto").

## Formato B — "explicador de números con mascotas" (añadido 2026-10-31)
Referencia desmontada: `D:\cestia-videos\referencias\De8nPLxK8uS\ANALISIS.md` (@numerosdepareja, 20k likes). Duda real de pareja + cifras concretas + 3 opciones comparadas + veredicto + dato sorpresa + CTA "Comenta PALABRA y te mando X gratis" (cumplido a mano por DM). Kit: indicador mono `// 0X — capítulo` + contador, contenedor-metáfora (cesta/nevera que se llena/vacía), píldoras de cifra con contador, tarjetas ✓/✗, sello torcido, barrido de trama entre capítulos, par de mascotas PROPIO (no ballena/pingüino). Bloque cada ~3,8 s, nada quieto. Única excepción a la regla de "sin CTA de comentar".
**Antes de construir un Formato B, leer `referencias/De8nPLxK8uS/ESTUDIO-A-FONDO.md` (receta en el apartado G).** Objetivos medidos: ≥2,5 eventos/s, ≥75 % de fotogramas vivos, mediana de área en movimiento ≥2 %, sin música, 2–3 efectos de sonido por segundo, cámara virtual con un solo plano y personajes rigueados con sombra en trama.
**Para producir Formato B o C usar la skill `cestia-reels`** (pipeline `tools/fb.sh voz|preview|render`, patrón make_NN + _body_NN sobre el motor build_29).

## Formato C — "dato curioso → giro → tu cocina" (tipografía cinética editorial, añadido 2026-11-03)
Referencia: `referencias/DfDGJRlRP6k/ESTUDIO.md` (@bartor.eu, tanques con QR). Palabras que entran con desenfoque, serif condensada con una cursiva por frase, fondo perla con halo, asterisco o guía, objeto monocromo que se carga y explota en partículas, interruptores de A MANO a PLANEADO, CTA tecleado. Sin música, ~9–12 SFX. Guiones C1–C4 en ese estudio (VERIFICAR el dato con WebSearch antes de producir y citar la fuente en la descripción).
**Implementado (2026-11-03): plantilla = `tools/build_33-submarino.py`** (vídeo 33). Para uno nuevo: copiar a `build_NN-slug.py`, cambiar EMPH (palabras en cursiva), las ilustraciones SVG y el guion visual; `bash tools/fb.sh voz NN-slug es-ES-AlvaroNeural +10% .36` → `fb.sh preview` → `fb.sh render`. Claves aprendidas:
- Edge devuelve palabras SIN puntuación: el build la recupera de `vo.txt` (mismo nº de palabras por línea) y corta los bloques de texto en la puntuación.
- Fuente Instrument Serif (OFL) en `D:\cestia-videosonts`, se copia sola a assets.
- `fromTo` que revela un elemento oculto debe llevar `opacity:1` también en el destino (si no, el render en frío lo deja invisible).
- Movimiento: estilo tranquilo, pero el objetivo es ≥75 % de fotogramas vivos. Se consigue con balanceos combinados (y con periodo 1,1 s + x con periodo 1,53 s, desfasados por elemento) en el objeto principal, las tarjetas y el CTA, más el guía en movimiento continuo. Con un solo seno se queda en ~40 %.
- Al cambiar de escena, ocultar con `display:none` las partículas y las burbujas.
- Lo que va dentro de un objeto (latas en el submarino) debe ser HIJO de su contenedor para seguir el balanceo; si no, parece que flota.
- Efectos "wow" disponibles en el 33: arranque con zoom 1,9× sobre el detalle que se abre al plano general, ondas de sonar (`ring()`), rayos de luz y estela de burbujas, onda expansiva + `shake()` en la explosión, transición con círculo que se abre (clip-path) desde el guía, moscas orbitando, destello en cada interruptor y onda en el CTA. Palabras con subida y las cursivas entrando a escala 1,3.
