# Formato C · Dato curioso con gancho agresivo → giro → tu cocina

Referencia desmontada: `D:\cestia-videos\referencias\DfDGJRlRP6k\ESTUDIO.md` (reel de @bartor.eu: "los soldados llenan sus tanques de códigos QR"). Nuestro primer vídeo: `salida/33-submarino.mp4` = **plantilla** (`tools/build_33-submarino.py`, motor autocontenido, no depende de build_29).

## 1. Guion v4 (14–18 s, máximo 20 s; ~3 palabras/s)
Manda la **Checklist v4** (`~/.claude/skills/reel-torneo/SKILL.md` §2b). La estructura antigua de 30–40 s (gancho que "no se entiende del todo", corte total a casa, puente de tarjetas y CTA "Comenta PALABRA") queda en `dato-curioso.v3.bak` y en los vídeos 33/35/37 solo como fuente de piezas.
1. **Gancho (0–2 s):** dato REAL, raro y visual. Fotograma 0 = imagen que se entiende sin leer, con el objeto o los personajes ocupando ≥ 40 % del cuadro. Titular con cifra o contraste ("LA LECHE NO VA EN LA PUERTA"); voz desde el fotograma 0, sin pausas de más de 0,2 s; **premisa entera clara a los 2,0 s**. La voz no repite el titular.
2. **¿Por qué? + lo compartible (antes del segundo 8):** respuesta con un número ("tres meses bajo el agua") y un chiste seco o el dato útil.
3. **Consejo:** una sola frase, **en la misma escena y con los mismos personajes** (el tomate y la berenjena pueden estar). Nada de cortar a otro sitio solo para dar el consejo.
4. **Final de bando:** pregunta que pueda contestar cualquiera, con dos opciones grandes ("Tu leche: PUERTA / BALDA"); la misma pregunta va en el comentario fijado. Sin YO / MI PAREJA, sin "Comenta PALABRA" ni "Envíaselo" en el vídeo.
5. **Tarjeta para guardar (1,5 s, al final):** el consejo en ≤ 8 palabras ("GUARDA: mira arriba y abajo"), legible en una captura. El vídeo acaba ≤ 1,5 s después del último remate.
- Algo cambia en pantalla cada ≤ 1,5 s.
- Verificar el dato con WebSearch (≥2 fuentes) y citarlas; si no es universal, "en algunos…". Nunca exagerar lo que dicen las fuentes.
- Una cursiva por frase: las palabras clave van en `EMPH` (normalizadas, sin tildes quitadas).
- Ideas pendientes (ESTUDIO.md §H): astronautas (menú meses antes), mise en place de restaurante, leche al fondo del súper (discutido).

Segundo ejemplo: `salida/35-astronautas.mp4` (`tools/build_35-astronautas.py`). Bandeja de sobres con notas y candado → la bandeja entra al cohete → despegue con humo y temblor → notificación "súper a 400 km" → lista contra chocolate que se desintegra con `burst()` → rueda de 10 días que gira → iris a casa (nevera + reloj a las 21:00 + interrogaciones) → interruptores → candado del domingo → CTA. Novedades reutilizables:
- `burst(cx, cy, t, n)`: explosión de partículas en cualquier punto.
- Reutilizar la nevera sin copiarla: `exec` del bloque `def fridge_svg` leído de build_33.
- `#stars` con deriva lenta, para dar movimiento de fondo.

Tercer ejemplo: `salida/37-restaurante.mp4` (`tools/build_37-restaurante.py`). Cubetas de acero que se llenan de dados de verdura desde el fotograma 0; reloj que corre hacia atrás ("−4 h"); tajo blanco en "cortado", gramos en "medido" y cubetas que encajan en "en su sitio"; placa *mise en place*; carril de comandas que se llena y revienta (`burst`); corte a casa y un plato que se monta solo con tres iconos que vuelan. Para un vídeo nuevo, copiar el que más se parezca: 35 (objeto + viaje) o 37 (contenedores que se llenan).

## 2. Construir un vídeo nuevo
```bash
cp /d/cestia-videos/tools/build_33-submarino.py /d/cestia-videos/tools/build_NN-slug.py
mkdir -p /d/cestia-videos/videos/NN-slug   # + vo.txt
bash /d/cestia-videos/tools/fb.sh voz NN-slug es-ES-AlvaroNeural +10% .36
```
En `build_NN-slug.py` cambiar: `EMPH`, ilustraciones (`sub_svg`, `CAN`, `fridge_svg`, …), `ROWS` (tarjetas del puente) y el bloque `GUION VISUAL` con los tiempos `at("palabra", n)` del nuevo guion. Mantener intactos: texto cinético, `ring()`, `shake()`, ensamblado. **La guía `#guide` (asterisco) y su `#ripple` se QUITAN en C v3/v4** (ver SKILL.md §2b punto 19); `go()`/`tap()` pueden quedarse como funciones vacías.

### Piezas del motor (build_33)
| Pieza | Qué hace |
|---|---|
| Texto cinético | Recupera la puntuación de `vo.txt` (Edge la quita), corta en bloques ≤5 palabras o en la puntuación; cada palabra entra con `blur 14→0`, gris→negro, `y 22→0`; las de `EMPH` en cursiva y escala 1,3→1. El bloque sale con desenfoque cuando empieza el siguiente. Fuente Instrument Serif (OFL, `D:\cestia-videos\fonts`, se copia sola). |
| Guía `#guide` (**NO usar en v3/v4**, solo histórico) | Asterisco de 6 brazos con halo azul; `go(x, y, t, dur, s)` lo lleva a lo que se nombra; `tap(t)` pulsa con onda. Se mueve sin parar (balanceo x/y desfasado). |
| `ring(x, y, t, size, w, col, dur)` | Onda expansiva (sonar, explosión, interruptores, CTA). |
| `shake(t, amp)` | Temblor de toda la escena (`#shk`). |
| Intro | `#stage` empieza a 1,9× sobre el detalle (PRESET) y se abre al plano general en 2,6 s. |
| Objeto principal | SVG monocromo con degradados (casco metálico). **Todo lo que va dentro (latas, alfombrilla, partículas) es hijo de su contenedor** para seguir el balanceo/inclinación. |
| Agua | `#sea` sube desde abajo, `#rays` (rayos de luz con máscara), burbujas `.bb` y estela `.pbb`. |
| Explosión | ~260 cuadraditos `.pt` con x/rotación + subida/caída en dos tweens, + 2 `ring` + `shake` + golpe. |
| Corte a casa | `#home` con `clip-path: circle()` que se abre desde el guía + `ring`; ocultar con `display:none` lo de la escena anterior (partículas, burbujas, agua) al terminar. |
| Nevera | `fridge_svg()` detallada: cuerpo metálico, interior con LED (`#flight`, recortado con clipPath), baldas de cristal, cajón translúcido, puerta abierta en perspectiva (`#door`, se abre con scaleX desde la bisagra), comida reconocible; el calabacín es el único color vivo (se pudre: color, manchas, olor, moscas `.fly`). |
| Tarjetas puente | `.row` de cristal con día, estado A OJO→PLANEADO e interruptor; destello azul + `ring` al activarse. |
| CTA | `#cin` campo con letras que aparecen, cursor, botón enviar; `#kw` etiqueta negra que golpea + `ring` + `shake`. **No usar en v4** (el final es la pregunta de bando + tarjeta para guardar). |

## 3. Calidad
- Objetivo: ≥ 75 % fotogramas vivos y área ≥ 1 % (referencia 82 % / 1,2 %). Un solo seno lento deja ~40 %: combinar balanceo vertical (1,1 s) + horizontal (1,53 s) desfasados por elemento, en objeto, tarjetas y CTA; guía siempre en movimiento.
- Encontrar tramos quietos tras el render:
```python
import subprocess, numpy as np
raw=subprocess.run(['ffmpeg','-v','error','-i','salida/NN-slug.mp4','-vf','fps=30,scale=108:192,format=gray','-f','rawvideo','-'],capture_output=True).stdout
a=np.frombuffer(raw,np.uint8).reshape(-1,192,108).astype(np.float32);mv=(np.abs(np.diff(a,axis=0))>12).mean(axis=(1,2))
# imprimir los tramos ≥ 0,2 s con mv <= .003 y rellenarlos
```
- **Sonidos propios:** `sonar-ping` (ping de sonar sintetizado con `tools/synth_sonar.py`, ya está en la librería). Si falta un sonido icónico (sonar, radar, campana de barco…), se sintetiza con numpy y se guarda en la librería en vez de conformarse con uno genérico. En el 33, tres pings + barrido de radar (`#sweep`, conic-gradient que gira) + «Buscando supermercados…» → «0 resultados».
- SFX escasos y con intención (~1–1,5/s): whoosh en transiciones, select/sonar, pops suaves, downlifter al sumergir, impacto + stinger en la explosión, modal-open/switch en la nevera, toggle en interruptores, teclado + send en el CTA, campanita final.
- Revisar snapshots en: 0, 0,4, gancho, remate, ¿por qué?, explosión, corte (+0,1 y +0,5 s), podrido, cada interruptor, CTA y final.

## 4. Lecciones de los datos reales (5 nov 2026, v2 de 35-astronautas)
Datos a 48 h de 29, 33 y 30: se pierde la mitad en ~10 s y luego aguantan; 0 comentarios con "Comenta PALABRA"; visitas paradas en ~1.350–1.400. Por eso `build_35` v2 cambia:
- **Gancho con personaje y texto ya escrito en el fotograma 0**; sin "Literalmente".
- **Golpe directo al espectador antes del segundo 5**: corte a negro ("Y tú no sabes qué cenas hoy"). *(Superado: desde v3 nunca pantalla negra completa.)*
- **Parte de "tu cocina" corta** (días seguidos con comas, no con puntos: el punto mete pausas de 1 s).
- **Sorpresa DESPUÉS del consejo**, comparación ÉL/TÚ.
- **Cierre de envío, no de comentario**: "Envíaselo a quien…", con destinatarios concretos. *(Superado: v4 cierra con pregunta de bando + tarjeta para guardar, sin "Envíaselo".)*

## 5. C v3 "wow" (13 nov 2026) · ejemplo `tools/build_40-pilotos.py`
- Reutiliza piezas por `exec` en vez de copiar: nevera (`build_33`), tomate/berenjena (`build_29`, de `def eyes_set` a `# ── Cesta`), chef y `bang`/`mood`/`alive`/`arm`/`zp` (`build_37`, de `def _sl` a `VS = [0]`), reloj (`def clock`).
- Titular gigante (`#tit`) en el fotograma 0; la frase 0 no lleva texto cinético. Sin negro; el tomate y la berenjena pueden salir, pero el consejo va en la misma escena (pilotos perdió 28 puntos por cortar a casa solo para el consejo). Final v4: pregunta de bando con dos opciones grandes (sin YO / MI PAREJA) + tarjeta para guardar de 1,5 s.
- Personaje variante: `pilot()` = `chef()` con la gorra cambiada por cadena de texto (se puede hacer igual con otros oficios).
- Guiones pendientes y fuentes: `D:\cestia-videos\GUIONES-C-v3.md`.
