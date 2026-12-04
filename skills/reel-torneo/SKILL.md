---
name: reel-torneo
description: Torneo de reels de Cestiapp (reglas v4, 20 nov 2026). Un agente genera varias variantes de un guion, otro las revisa hasta que estén correctas, y un panel simulado de usuarios de Instagram las filtra a ciegas. Solo se publica la ganadora. Úsalo cuando el usuario pida producir el siguiente reel, "hacer el torneo", "generar variantes" o "quedarnos con el mejor".
---

# Torneo de reels: generar → revisar → audiencia simulada → ganador

Todo en `D:\cestia-videos`. Tres agentes en `~/.claude/agents/`: `reel-maker`, `reel-qa` y `reel-audiencia`.
**Reglas v4** (20 nov 2026), sacadas de las analíticas reales de `analytics/2026-11-20/`. Sustituyen a las v3 donde se contradicen. La versión anterior está en `SKILL.v3.bak`.

## 0. Qué toca
- **Calendario:** un día C (dato curioso) y otro B (mascotas). Mira `publicar/PUBLICAR.md` para saber qué toca y el último número de vídeo.
- **Guion:** el siguiente pendiente de `GUIONES-v3.md` (B) o `GUIONES-C-v3.md` (C), salvo que el usuario diga otro.
- **Adáptalo a v4 antes de producir**, porque los guiones v3 duran 22–28 s y acaban en YO / MI PAREJA:
  - recórtalo a 14–18 s (≈ 45–55 palabras);
  - quita la frase que repita el titular;
  - mete la frase compartible antes del segundo 8;
  - cambia el final por una pregunta de bando (§2b, regla 4).
- **Número NN:** el siguiente libre en `videos/`. Por defecto, **3 variantes** (cambian solo el gancho).
- **Temas B en pausa:** los de "malgastas dinero" con cuentas en euros (cubo y pan, los dos fracasos). Mejor los conflictos visuales absurdos (torre, salsas) y los "lo estás haciendo mal" (leche, yogur).

## 1. Generar (`reel-maker`)
Lánzalo con el guion ya adaptado, NN, slug, formato y nº de variantes. Que deje cada vídeo en `salida/NN-slug-vK.mp4` y su paquete en `qa/torneo/NN/NN-slug-vK/`.

## 2. Revisar (`reel-qa`, en paralelo: uno por variante)
- A cada uno pásale la carpeta del paquete, el mp4 y el guion.
- Si devuelve FALLOS, reenvíalos al **mismo** `reel-maker` (SendMessage) para que los corrija, y vuelve a revisar con un `reel-qa` nuevo.
- Máximo **2 rondas** de corrección por variante. Si sigue con fallos graves, queda eliminada (se dice al usuario).
- Antes de seguir, mira tú también el `gancho.jpg` de cada aprobada. Tapa el titular: ¿se entiende la imagen?

## 2b. Checklist v4 (la aplican reel-maker y reel-qa)
- **Estilo visual v5** (desde el 30 nov 2026): lo marca `cestia-reels/estilo-v5.md`. Personajes con volumen, sin contorno negro, cocina realista y animación continua. reel-qa rechaza el estilo plano antiguo.
Complementa la checklist técnica §2b de `cestia-reels`. Si algo de `cestia-reels`, `mascotas.md`, `dato-curioso.md` o de los guiones v3 la contradice (YO / MI PAREJA, 22–28 s, 40–50 s), manda esta.

1. **Gancho (0–2 s):**
   - **Fotograma 0 = imagen, no documento.** Se entiende sin leer nada. El objeto o los personajes protagonistas ocupan **≥ 40 % del cuadro**. Nada clave en tickets, listas ni letra pequeña.
   - **El titular lleva la sorpresa** con una cifra o un contraste ("14 CACHARROS PARA UNA TORTILLA", "7 SALSAS / 0 CENAS", "LA LECHE NO VA EN LA PUERTA"). Prohibido lo vago: "esto", "lo que pasó", "mira", plantillas de meme ("VOLVÍ CON ESTO") y etiquetas de capítulo.
   - **La premisa entera está clara a los 2,0 s** (titular + voz).
   - **La voz empieza en el fotograma 0** (primera palabra ≤ 0,1 s en `words_tight.json`) y **no hay pausas de más de 0,2 s en los 2 primeros segundos**.
2. **Ritmo y duración:**
   - **14–18 s** (máximo absoluto 20 s). El vídeo acaba ≤ 1,5 s después del último remate.
   - **La voz nunca repite el titular**, y no hay frases que solo señalan ("Esto es lo que ha dejado"). Cada frase aporta algo nuevo.
   - **Algo cambia en pantalla cada ≤ 1,5 s.** Ninguna imagen se queda quieta más de 1,5 s.
   - Mejor si hay un **contador o una barra de progreso** que avanza (torre y salsas retienen así).
3. **Lo compartible, pronto:**
   - El mejor chiste o el dato útil **cae antes del segundo 8**.
   - El consejo es **una sola frase** y **en la misma escena**, con los mismos personajes. Nada de cortar a otro sitio solo para dar el consejo (pilotos perdió 28 puntos así).
4. **Final de bando (sustituye a "Y en tu casa, ¿quién…?" + YO / MI PAREJA):**
   - Una pregunta que pueda contestar cualquiera (público de 13–24 años, sin necesidad de tener pareja), con **dos opciones grandes** en pantalla: "¿CON o SIN cebolla?", "¿Te lo comes? SÍ / NO", "Tu leche: PUERTA / BALDA".
   - El **comentario fijado** repite esa misma pregunta.
   - El tomate y la berenjena pueden salir como personajes, pero **la premisa no depende de tener pareja**.
5. **Formato C (dato curioso):**
   - Acaba con una **tarjeta para guardar** de 1,5 s que resume el consejo en **≤ 8 palabras** ("GUARDA: mira arriba y abajo"). Tiene que leerse en una captura de pantalla.
   - Los datos no exageran lo que dicen las fuentes.
6. **Se mantiene de v3:**
   - nunca pantalla negra completa;
   - sin etiqueta de serie;
   - el texto en pantalla dice lo mismo que la voz;
   - titular a ≥ 60 px de los bordes;
   - subtítulos visibles desde 0,1 s;
   - pastilla "PRECIOS DE EJEMPLO" si hay precios inventados;
   - sin "Envíaselo" ni "Comenta PALABRA" dentro del vídeo.
7. **Pendiente (no aplicar todavía):** prueba A/B de **voz humana frente a voz TTS** en dos vídeos gemelos (mismo guion, misma semana; se mide el skip y la retención a 3 s). Hasta que se haga, se sigue con TTS.

## 3. Audiencia simulada (`reel-audiencia`, un solo agente con todos)
1. Junta las variantes aprobadas y **tres controles**:
   - malos: `36-cubo` (280 views, 41,5 % de skip) y `39-pan` (209 views, 47,8 %);
   - bueno: `41-leche` (2.174 views, 32,7 %), en `qa/controles/41-leche`. Desde el 24 nov sustituye a `31-invitado`, que va de parejas: el panel v4 (público joven) lo ponía por debajo de los malos en 4 torneos seguidos.
2. **El paquete de pan hay que crearlo antes del próximo torneo** (todavía no existe):
   ```
   python tools/review_pack.py publicar/11-39-pan.mp4 qa/torneo/controles/39-pan videos/39-pan/edit/words_tight.json --id 39-pan
   ```
   Ojo: cubo e invitado están en `qa/controles/`. `blind_pack.sh` busca pan en `qa/controles/39-pan` y en `qa/torneo/controles/39-pan`, así que vale cualquiera de las dos. Si no lo encuentra, el torneo sigue solo con cubo e invitado, y hay que decírselo al usuario.
3. Haz las carpetas ciegas con `bash tools/blind_pack.sh NN slug`. Copia todo a `qa/torneo/NN/ciego/<letra>/` con letras aleatorias y apunta la correspondencia solo en `qa/torneo/NN/clave.txt`. **No le pases la clave al agente.**
4. Pásale las carpetas de las letras y nada más: ni nombres, ni datos reales, ni `CALIBRACION.md`.

## 4. Decidir
El panel es **demasiado optimista**. Con los ganadores previó un skip del 17–25 % y la realidad fue del 32–35 %. Previó un 25 % de envíos y la realidad fue del 0,1–0,2 %. Úsalo sobre todo para **pillar desastres** y para la **crítica cualitativa** (ganchos que no se entienden, momentos muertos, textos que no se leen), no como predictor de números.

1. **Comprueba la calibración:** invitado tiene que quedar por encima de cubo **y** de pan. Si no, el torneo no es fiable: díselo al usuario y elige con las notas de `reel-qa`, o repite la audiencia una vez.
2. **Corrige el skip:** al skip que prevé el panel **súmale +12 pp** antes de informar o decidir (25 % previsto → ~37 % real).
3. **Filtro de desastres:** queda fuera cualquier variante con un skip corregido de más del 40 % o que puntúe por debajo de un control malo.
4. **Ganador:** entre las que pasan el filtro, gana la de más puntos **solo si saca ≥ 8 puntos a la siguiente**. Si se separan por menos de 8, es empate y gana **la más corta con el fotograma 0 más claro** (más % del cuadro ocupado y se entiende sin leer; lo dice `reel-qa`).
5. **El ganador:**
   - se copia a `publicar/NN-<orden>-slug.mp4`;
   - se le añade su entrada en `PUBLICAR.md` (descripción con su titular; **comentario fijado = la misma pregunta de bando del final**);
   - se apunta en la tabla "Predicciones contra la realidad" de `publicar/CALIBRACION.md` (puntuación, skip previsto **y** skip corregido +12 pp).
6. **Las perdedoras** se quedan en `salida/` (no se borran) por si el usuario quiere verlas.
7. Si la audiencia propone una mejora concreta para el ganador y es pequeña (texto o tiempo), aplícala con `reel-maker` antes de publicar y pásale otra vez `reel-qa`.

## 5. Informe al usuario
- Tabla de variantes: titular, duración, % del cuadro ocupado en el fotograma 0, puntos, skip previsto y corregido, y motivo.
- Dónde quedaron los controles (cubo, pan, invitado) y si el torneo es fiable.
- Ganador con la ruta del mp4, una tira de fotogramas (`qa/NN-strip.png`) y lo que hay que escuchar antes de subir.
- Recordatorio: tras 48 h, pedir las analíticas reales (views, viewers, skip, retención a 3 s y 10 s, Gender y Country) y rellenar la fila de `CALIBRACION.md`.

## Datos reales (20 nov 2026)
Fuente: `analytics/2026-11-20/analisis-datos.md` y `analisis-creativo.md`.

| Reel | Titular | Dur. | Views | Skip | Llega al final |
|---|---|---|---|---|---|
| 12-41-leche (C) | LA LECHE NO VA EN LA PUERTA | 21,7 s | 2.174 | 32,7 % | ~27 % |
| 09-38-torre (B) | 14 CACHARROS PARA UNA TORTILLA | 25,5 s | 1.954 | 31,8 % | ~40 % |
| 10-40-pilotos (C) | EL PILOTO Y EL COPILOTO NO CENAN LO MISMO | 24,2 s | 1.850 | 32,6 % | ~20 % |
| 13-42-salsas (B) | 7 SALSAS / 0 CENAS | 16,2 s | 1.667 | 35,3 % | ~41 % |
| 11-39-pan (B) | BAJÉ A POR PAN Y VOLVÍ CON ESTO | 27,0 s | **209** | **47,8 %** | ~21 % |
| 07-36-cubo (B) | TOMATE Y BERENJENA · CAP. 5 | 25,7 s | **< 300** (280) | **41,5 %** | ~15 % |

- **Umbral:** skip > 40 % ⇒ el reel muere por debajo de 300 views (2 de 2). Por debajo del 36 %, todos tienen 778–2.174 views, y ahí el skip ya no ordena las views.
- Cuanto más corto, más gente llega al final (salsas, 16 s: ~41 %). La gente ve unos 10–14 s, dure lo que dure el vídeo.
- Envíos 0–0,6 %, guardados 0–1 y comentarios 0 en todos. Ningún reel ha pasado de la primera tanda de prueba de Instagram.
- **Público:** ~62 % menor de 25 años, **24 % de 13–17** y **99,5 % no seguidores** (el 88–94 % llega desde la pestaña Reels). Cada vídeo empieza de cero ante desconocidos.

## Honestidad
La audiencia simulada es una estimación, no Instagram. Vale para descartar lo flojo y criticar el gancho, no para prometer visitas ni para elegir entre variantes que se separan por menos de 8 puntos. Cada predicción se compara con el dato real. Si en 4–5 publicaciones no acierta el orden, hay que ajustar el panel o los pesos de `reel-audiencia.md` con lo aprendido.
