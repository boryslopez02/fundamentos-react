# Fundamentos React — Roadmap 2026

Repositorio de aprendizaje por fases. Cada fase tiene **clase**, **examen interactivo** y **reto práctico**. El objetivo es llegar a React con fundamentos reales, no con copia y pega.

**8 fases · 128 preguntas · 109 tests automáticos · 1 proyecto hilo conductor.**

## Empieza aquí

| Recurso | Descripción |
|---------|-------------|
| [Clases y exámenes](examenes.html) | Hub con las 8 fases |
| [Roadmap completo](ROADMAP.md) | Orden, criterios y proyecto |
| [Glosario](GLOSARIO.md) | Todos los términos, fase por fase |
| [Fase 1](fase-1/README.md) | HTML, CSS, JS y DOM + 4 laboratorios |
| [Fase 2](fase-2/README.md) | Fundamentos de React |
| [Fase 3](fase-3/README.md) | Reducer/contexto, APIs, rutas, formularios |
| [Fase 4](fase-4/README.md) | Estilos, UI y accesibilidad |
| [Fase 5](fase-5/README.md) | Rendimiento y medición |
| [Fase 6](fase-6/README.md) | Calidad, testing y estado global |
| [Fase 7](fase-7/README.md) | CSR, SSR, SSG y frameworks |
| [Fase 8](fase-8/README.md) | Animación, 3D, i18n y plataformas |

## Estado actual

- **Fase 1:** material completo. Los 98 tests de laboratorio están listos; HTML, CSS, katas y DOM empiezan en rojo hasta que implementes cada parte.
- **Fases 2–8:** clase, examen (12 preguntas cada una) y reto práctico listos. Los exámenes comparten motor y están validados con 11 tests.
- **Total:** 109 tests. La teoría y los exámenes están en verde; los laboratorios de la Fase 1 son el trabajo pendiente.

## Comandos

```bash
npm install          # solo la primera vez
npm run dev          # servidor de desarrollo (Vite)

npm run estado              # resumen global por suite
npm run tests:all           # 109 tests (puede haber rojos de laboratorio)

npm run fase1:test          # 98 tests de la Fase 1
npm run fase1:test:teoria   # banco + lógica del examen
npm run fase1:test:html     # laboratorio HTML
npm run fase1:test:css      # laboratorio CSS
npm run fase1:test:katas    # katas de JavaScript
npm run fase1:test:dom      # lista de tareas
npm run fase1:test:watch    # Fase 1 en modo vigilancia

npm run examenes:test       # valida los exámenes 2–8

npm run lint         # ESLint sobre el código de React
npm run build        # build de producción
```

Con `npm run dev`, abre:

- **Hub de exámenes:** <http://localhost:5173/examenes.html>
- **Fase 1:** <http://localhost:5173/fase-1/teoria/examen.html>
- **Fases 2–8:** `http://localhost:5173/fase-N/teoria/examen.html`

Los exámenes funcionan también abriendo su HTML directamente en el navegador.

## Estructura

```
fundamentos-react/
├─ examenes.html          ← hub de clases y exámenes
├─ ROADMAP.md             ← mapa de las 8 fases
├─ GLOSARIO.md            ← glosario completo
├─ fase-1/                ← teoría + 4 laboratorios + 98 tests
├─ fase-2/ … fase-8/      ← clase + examen + reto
├─ fase-comun/            ← motor de exámenes y tests de bancos
├─ fase-1/pruebas/        ← helpers de test (jsdom)
├─ src/                   ← aplicación React del repo
├─ public/
└─ package.json
```

## Reglas de trabajo

1. Una fase no se cierra por «ver los vídeos»: se cierra por **examen + práctica + explicación oral**.
2. No saltes fases. La Fase 1 es obligatoria antes de React.
3. Nada de frameworks CSS/UI antes de la Fase 4; nada de TypeScript antes de la Fase 6; nada de Next/Astro antes de la Fase 7.
4. Si no puedes explicarlo con tus palabras, todavía no lo sabes.
5. Los commits los decides tú. El material no hace commits automáticos.

## Stack base

React 18 · Vite 5 · ESLint 9 · Node 22 · jsdom (solo tests).
La Fase 1 no usa React: sus laboratorios son HTML, CSS y JavaScript puro.

## Siguiente paso

1. Haz el examen de la Fase 1 en modo examen.
2. Trabaja los laboratorios de la Fase 1 hasta poner los 98 tests en verde.
3. Cuando la cierres, sigue con la [Fase 2](fase-2/README.md).
