# Roadmap React 2026 — mapa completo

> De los fundamentos de la web a una aplicación React mantenible y multiplataforma. Cada fase tiene **clase**, **examen interactivo** y **reto práctico**. El avance no se mide por vídeos vistos, sino por examen + práctica + explicación oral.

**Total:** 8 fases · **128 preguntas de examen** · **109 tests automáticos** (98 de la Fase 1 + 11 de los bancos y el motor de exámenes).
**Glosario:** [`GLOSARIO.md`](GLOSARIO.md) · **Exámenes:** [`examenes.html`](examenes.html)

---

## Mapa de fases

| # | Fase | Clase | Examen | Reto | Preguntas |
|---|------|-------|--------|------|-----------|
| 1 | Prerrequisitos de la Web | [README](fase-1/README.md) | [Examen](fase-1/teoria/examen.html) | [4 labs](fase-1/practica/README.md) | 44 |
| 2 | Fundamentos de React | [README](fase-2/README.md) | [Examen](fase-2/teoria/examen.html) | [Reto](fase-2/practica/README.md) | 12 |
| 3 | Conceptos intermedios | [README](fase-3/README.md) | [Examen](fase-3/teoria/examen.html) | [Reto](fase-3/practica/README.md) | 12 |
| 4 | Estilizado y UI | [README](fase-4/README.md) | [Examen](fase-4/teoria/examen.html) | [Reto](fase-4/practica/README.md) | 12 |
| 5 | Rendimiento | [README](fase-5/README.md) | [Examen](fase-5/teoria/examen.html) | [Reto](fase-5/practica/README.md) | 12 |
| 6 | Calidad, testing y estado | [README](fase-6/README.md) | [Examen](fase-6/teoria/examen.html) | [Reto](fase-6/practica/README.md) | 12 |
| 7 | Renderizado y frameworks | [README](fase-7/README.md) | [Examen](fase-7/teoria/examen.html) | [Reto](fase-7/practica/README.md) | 12 |
| 8 | Ecosistema avanzado | [README](fase-8/README.md) | [Examen](fase-8/teoria/examen.html) | [Reto](fase-8/practica/README.md) | 12 |

---

## Ruta recomendada

```
Fase 1  HTML + CSS + JS + DOM
   ↓
Fase 2  JSX, componentes, props, estado, hooks
   ↓
Fase 3  reducer + context, fetch, router, formularios
   ↓
Fase 4  CSS Modules / Tailwind / UI + accesibilidad
   ↓
Fase 5  medir, memoizar, compiler, lazy
   ↓
Fase 6  lint, tests, estado global, TypeScript
   ↓
Fase 7  CSR / SSR / SSG + Next / Remix / Astro
   ↓
Fase 8  animación, 3D, datos, i18n, móvil, escritorio
```

No saltes fases. Cada una asume la anterior. La Fase 1 es no negociable: React sin HTML/CSS/JS sólidos es copiar y pegar.

---

## Cómo cerrar una fase

1. **Clase:** lee la guía y reproduce los ejemplos.
2. **Diagnóstico:** haz el examen en modo examen, sin apuntes.
3. **Repaso:** corrige en modo estudio las áreas < 70 %.
4. **Reto:** construye el entregable y pasa sus criterios.
5. **Cierre:** repite el examen. Objetivo: ≥ 80 % global y ≥ 70 % por área.
6. **Explicación:** cuenta los conceptos clave en voz alta sin mirar.

Los exámenes guardan tu mejor marca en `localStorage`. No hay notas ni commits automáticos: el progreso lo registras tú.

---

## Proyecto hilo conductor: «Foco»

Las fases 2–8 evolucionan el mismo producto:

| Fase | Qué añade al tablero |
|---|---|
| 2 | React: componentes, props, estado, persistencia |
| 3 | Reducer + contexto, API, rutas, formulario validado |
| 4 | Sistema visual, tema, componentes UI, modal accesible |
| 5 | Profiling, memoización, lazy, virtualización |
| 6 | Lint, formato, tests, store global, TypeScript |
| 7 | Versiones CSR, SSR y SSG; comparación |
| 8 | Animación, i18n, móvil o escritorio |

Al final tienes un proyecto defendible, no una carpeta de ejercicios sueltos.

---

## Las 8 fases en una frase

1. **Web:** HTML semántico, CSS moderno, JavaScript y DOM.
2. **React:** UI declarativa con componentes, props, estado y hooks.
3. **Intermedio:** estado compartido, datos remotos, rutas y formularios.
4. **Estilos:** elegir CSS Modules, Tailwind, CSS-in-JS o una librería UI.
5. **Rendimiento:** medir, memoizar, compilar y dividir el bundle.
6. **Calidad:** lint, tests, estado global y TypeScript.
7. **Renderizado:** decidir entre CSR, SSR, SSG y framework full-stack.
8. **Ecosistema:** animación, 3D, tablas, i18n, runtimes y plataformas.

---

## Reglas del curso

- Nada de frameworks CSS/UI antes de la Fase 4.
- Nada de TypeScript antes de la Fase 6 (puedes leer, no exigir).
- Nada de Next/Astro antes de la Fase 7.
- Un examen no se «aprueba» mirando la respuesta: se aprueba explicando el porqué.
- Si no puedes explicarlo con tus palabras, todavía no lo sabes.
