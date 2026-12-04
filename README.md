# agentic-video-pipeline

Pipeline agéntico con Claude Code que produce los reels de Instagram de mi SaaS, [Cestiapp](https://cestiapp.com): del guion al vídeo publicado, con skills y subagentes propios, revisión automática y calibración con datos reales.
*An agentic Claude Code pipeline that produces short-form videos for my SaaS. English summary below.*

Lo construí en 2026 y lo voy mejorando con cada tanda de datos. Uso Claude Code a diario desde noviembre de 2025 (empecé en el Curso de Especialización en IA y Big Data); este repositorio es el flujo de varios pasos más completo que he montado.

## El flujo

```
guion ──► voz (TTS + tiempos por palabra) ──► animación (HyperFrames: HTML + GSAP generado desde Python)
                                                        │
          ┌─────────────────────────────────────────────┘
          ▼
   QA visual automático (snapshots, lint, métricas de movimiento) ──► render + mezcla (ffmpeg, −14 LUFS)
                                                        │
          ┌─────────────────────────────────────────────┘
          ▼
   TORNEO: reel-maker (N variantes) ──► reel-qa (uno por variante, en paralelo)
                 ▲                            │
                 └── fallos (máx. 2 rondas) ──┘
                                              ▼
            reel-audiencia (a ciegas, contra 3 vídeos de control) ──► ganador ──► publicar
                                              │
                                              ▼
            analíticas reales a las 48 h ──► nuevas reglas (v3 → v4 → v5)
```

## Qué hay aquí

```
skills/
  reel-torneo/      Orquestador: genera variantes → QA → audiencia simulada → ganador
  cestia-reels/     Formatos actuales (B mascotas, C dato curioso, D protagonista), estilo visual v5,
                    pipeline común (voz → preview → render) y checklist de pulido
  cestia-video/     Pipeline original en orden fijo: guion → voz → storyboard → construcción →
                    QA visual → efectos de sonido → música → QA final
agents/
  reel-maker.md     Produce las variantes de un reel y corrige los fallos que le devuelven
  reel-qa.md        Control de calidad sin herramientas de edición: revisa fotogramas y tiempos de voz,
                    dictamina APROBADO o una lista exacta de fallos
  reel-audiencia.md Panel fijo de 12 usuarios simulados que puntúa los vídeos a ciegas
statusline/
  statusline.js     Extra: statusline con modelo, contexto usado, límites 5 h / 7 d y gasto del día
```

Las skills encadenan otras de terceros (`hooksmith` y `short-form-script` para el guion, `video-use` para la voz, `hyperframes-*` para la animación, `editing-videos` para el sonido) en un orden fijo, para que el agente no se salte pasos.

## Decisiones de diseño

- **Separar quien produce de quien revisa.** `reel-qa` no tiene herramientas de edición (solo Read, Glob, Grep y Bash para sacar fotogramas con ffmpeg): mira y dictamina, no toca el vídeo. `reel-audiencia` está aún más limitado: solo Read y Glob, y no recibe la clave de qué vídeo es cuál. Los fallos vuelven al mismo `reel-maker` (con su contexto), con un tope de 2 rondas; si no se arreglan, la variante queda eliminada.
- **Comprobaciones que no dependen del modelo.** Antes de que un agente opine, el vídeo pasa por `hf check`, un linter, snapshots en cada momento clave y métricas de movimiento (porcentaje de fotogramas vivos, tramos quietos). Lo que se puede medir no se discute.
- **Evaluación a ciegas con controles.** La audiencia recibe los vídeos con letras aleatorias y tres reels ya publicados (dos que fracasaron y uno que funcionó). Si no ordena bien los controles, el torneo no se da por fiable.
- **Calibrar con datos reales.** Cada predicción se compara con las analíticas de Instagram. El panel resultó demasiado optimista, así que la skill corrige su estimación (+12 pp de skip) y lo usa para descartar desastres y criticar el gancho, no para prometer números.
- **Reglas versionadas.** Cuando los datos contradicen una regla, sale una versión nueva y se dice qué sustituye a qué. Las versiones anteriores se guardan.
- **Coste.** Voz con TTS gratuito (Edge) en lugar de una API de pago, y la statusline enseña el gasto del día.

Las rutas (`D:\cestia-videos`, etc.) son las de mi máquina: las skills están tal cual las uso.

---

## English summary

A multi-step agentic pipeline, built on Claude Code, that produces Instagram Reels for my SaaS, Cestiapp. Skills chain script writing, TTS voice with word-level timings, programmatic animation (HyperFrames: HTML + GSAP generated from Python), automated visual QA (snapshots, linting, motion metrics) and ffmpeg rendering. An orchestrator skill (`reel-torneo`) then runs a tournament: a producer subagent makes several variants, QA subagents without edit tools review them in parallel and loop fixes back (max. 2 rounds), and a blind simulated-audience panel scores them against real published controls. Predictions are calibrated against real Instagram analytics, and the rules are versioned as the data changes them.

Author: Darío López Garrido · [dariolopez.dev](https://dariolopez.dev)
