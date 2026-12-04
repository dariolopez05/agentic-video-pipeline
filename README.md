# claude-code-setup

Mi configuración de Claude Code: skills, subagentes y statusline que uso en mi día a día como desarrollador Full Stack e IA.
*My Claude Code setup: the skills, subagents and statusline I use every day. English summary below.*

Uso agentes de IA a diario desde septiembre de 2025 (empecé en el Curso de Especialización en IA y Big Data): en el trabajo para desarrollar funcionalidades, depurar, escribir tests end-to-end y documentar, y en mis proyectos para automatizar flujos completos como el de este repositorio.

## Qué hay aquí

```
skills/
  reel-torneo/     Orquestador: genera variantes → QA → audiencia simulada → ganador
  cestia-reels/    Reglas de producción de los reels (formatos, estilo, checklist técnica)
  cestia-video/    Pipeline de vídeo original (orden fijo de pasos, reglas de marca)
agents/
  reel-maker.md    Produce las variantes de un reel y corrige los fallos que le devuelven
  reel-qa.md       Control de calidad: revisa fotogramas y tiempos de voz, dictamina APROBADO o fallos
  reel-audiencia.md Panel simulado de usuarios que puntúa los vídeos a ciegas
statusline/
  statusline.js    Statusline: modelo, contexto usado, límites 5 h / 7 d y gasto del día
```

## Caso destacado: el torneo de reels de Cestiapp

[Cestiapp](https://cestiapp.com) es mi SaaS. Sus reels de Instagram se producen con un flujo de varios pasos que coordina tres subagentes:

```
guion ──► reel-maker (N variantes) ──► reel-qa (uno por variante, en paralelo)
                ▲                           │
                └──── fallos (máx. 2 rondas) ┘
                                            ▼
            reel-audiencia (a ciegas, con 3 vídeos de control) ──► ganador ──► publicar
```

Decisiones de diseño:

- **Separar quien produce de quien revisa.** `reel-qa` solo tiene herramientas de lectura y no produce nada: mira y dictamina. Los fallos vuelven al mismo `reel-maker`, con un tope de 2 rondas.
- **Evaluación a ciegas con controles.** La audiencia recibe los vídeos con letras aleatorias y tres reels ya publicados (dos malos y uno bueno). Si no ordena bien los controles, el torneo no se da por fiable.
- **Calibrar con datos reales.** Las reglas salen de las analíticas reales de Instagram, y cada predicción se compara después con el resultado. El panel era demasiado optimista, así que la skill corrige su estimación (+12 pp de skip) y lo usa para descartar desastres, no para prometer números.
- **Reglas versionadas.** Cuando los datos contradicen una regla, sale una versión nueva (v3 → v4 → estilo v5) y se dice qué sustituye a qué.

## Otras cosas que configuro

- **MCP:** Neon y Supabase (bases de datos), Stripe (pagos), context7 y Next.js devtools (documentación actualizada), GitHub y navegador.
- **Contexto por proyecto:** `CLAUDE.md` / `AGENTS.md` con las reglas de cada repositorio.
- **Buenas prácticas:** reviso cada diff antes del commit, trabajo con ramas y PRs, los secretos van en variables de entorno (nunca en el repo ni en el chat) y valido con tests lo que genera el agente.
- **Coste:** comparo modelos por calidad y precio (OpenRouter, Vercel AI Gateway) y pongo topes de gasto en producción. La statusline me enseña el contexto usado y el gasto del día.

Las rutas (`D:\cestia-videos`, etc.) son las de mi máquina: las skills están tal cual las uso.

---

## English summary

Personal Claude Code configuration. The highlight is a multi-step agentic pipeline for producing short-form videos for my SaaS, Cestiapp: an orchestrator skill (`reel-torneo`) coordinates a producer subagent, a read-only QA subagent that loops fixes back (max. 2 rounds), and a blind simulated-audience panel benchmarked against real published controls and calibrated against real Instagram analytics. Also included: production rules as skills, and a custom statusline showing context usage, rate limits and daily spend. I also configure MCP servers (Neon, Supabase, Stripe, context7, GitHub) and per-project `CLAUDE.md` / `AGENTS.md` files.

Author: Darío López Garrido · [dariolopez.dev](https://dariolopez.dev)
