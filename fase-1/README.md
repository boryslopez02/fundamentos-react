# Fase 1 — Prerrequisitos de la Web

> Objetivo: llegar a React con bases sólidas de **HTML semántico y accesible**, **CSS moderno** y **JavaScript** (scope, closures, arrays, asincronía y DOM). Sin frameworks, sin atajos.

**Roadmap completo:** [`ROADMAP.md`](../ROADMAP.md) · **Glosario:** [`GLOSARIO.md`](../GLOSARIO.md) · **Exámenes:** [`examenes.html`](../examenes.html)

Esta fase se trabaja en **4 sesiones**. No avances a la Fase 2 hasta cumplir los criterios de cierre.

---

## Mapa de la fase

| # | Bloque | Teoría | Práctica | Tests |
|---|--------|--------|----------|-------|
| 1 | HTML semántico + accesibilidad | 12 preguntas | `practica/01-html/` | 17 |
| 2 | CSS moderno + responsive | 14 preguntas | `practica/02-css/` | 19 |
| 3 | JavaScript fundamental | 18 preguntas | `practica/03-js/` | 38 |
| 4 | DOM + estado + eventos | repaso | `practica/04-dom/` | 12 |

Total del examen: **44 preguntas** (12 HTML + 14 CSS + 18 JS).
Total de tests automáticos: **98** (12 teoría + 17 HTML + 19 CSS + 38 katas + 12 DOM).

---

## Cómo empezar

```bash
npm run dev
```

Abre:

- Examen: <http://localhost:5173/fase-1/teoria/examen.html>
- Laboratorio HTML: <http://localhost:5173/fase-1/practica/01-html/>
- Laboratorio CSS: <http://localhost:5173/fase-1/practica/02-css/>
- Laboratorio DOM: <http://localhost:5173/fase-1/practica/04-dom/>

Tests:

```bash
npm run fase1:test:teoria   # banco + lógica del examen (12)
npm run fase1:test:html     # laboratorio HTML (17)
npm run fase1:test:css      # laboratorio CSS (19)
npm run fase1:test:katas    # las 10 katas (38)
npm run fase1:test:dom      # lista de tareas (12)

npm run fase1:test          # todo (98)
npm run estado              # resumen global (109)
npm run fase1:test:watch    # todo en modo vigilancia
```

Los tests de HTML, CSS, katas y DOM están **en rojo al principio**: son el enunciado ejecutable de cada laboratorio. La teoría está en verde desde el inicio. Detalle completo en [`PRUEBAS.md`](PRUEBAS.md).

También puedes abrir `teoria/examen.html` directamente con doble clic (no necesita servidor).

---

## Sesión 1 — Diagnóstico (60–75 min)

1. Haz el examen en **Modo examen** (sin apuntes, sin buscar). No importa el resultado: es el punto de partida.
2. Anota el porcentaje global y el de cada área en `progreso.md`.
3. Lee las explicaciones de **todas** las preguntas falladas, no solo la respuesta correcta.
4. Empieza el laboratorio HTML.

## Sesión 2 — HTML + CSS (90–120 min)

1. Termina `practica/01-html/` y pasa `npm run fase1:test:html` + su checklist.
2. Haz el laboratorio CSS y pasa `npm run fase1:test:css`.
3. Si el examen dio < 70 % en HTML o CSS, repite esas áreas en **Modo estudio** antes de seguir.

## Sesión 3 — JavaScript (120 min)

1. Resuelve las katas en orden. Regla: **20 minutos máximo** por kata antes de pedir una pista.
2. Ejecuta `npm run fase1:test:katas` con frecuencia. No leas `_soluciones/` hasta que pasen o se agoten los 20 minutos.
3. Si el examen dio < 70 % en JS, repite el área en Modo estudio.

## Sesión 4 — DOM + cierre (90–120 min)

1. Construye la lista de tareas de `practica/04-dom/` y pasa `npm run fase1:test:dom`.
2. Haz el examen completo otra vez en **Modo examen**. Objetivo: subir el global y no bajar de 70 % por área.
3. Ejecuta `npm run fase1:test` y confirma que todo está en verde.
4. Pídeme la revisión: te haré preguntas sobre tu código y te daré el visto bueno para la Fase 2.

---

## Criterios de aprobación

- **Teoría:** ≥ 80 % global y ≥ 70 % en cada área (HTML, CSS, JS).
- **Práctica:** checklist de cada laboratorio al 100 %, **98/98 tests en verde** y revisión de código aprobada.
- **Cierre oral:** explicar sin mirar apuntes:
  1. Diferencia entre `content-box` y `border-box`.
  2. Cómo funciona una closure.
  3. Qué hace el event loop con una promesa y un `setTimeout`.
  4. Diferencia entre `event.target` y `event.currentTarget`.
  5. Por qué no se debe usar `innerHTML` con datos del usuario.
- **Prohibido en esta fase:** frameworks CSS, librerías de UI, jQuery, TypeScript y React. Todo a mano.

---

## Cómo pedir revisión

Cuando termines un laboratorio o una kata, dime:

> «Terminé el laboratorio 01, revísalo»

Antes de pedir la revisión, ejecuta la suite correspondiente. Yo leeré tus archivos, ejecutaré los tests y te haré preguntas de seguimiento. Si algo está mal, lo corregimos juntos; no lo reescribo por ti salvo que estés bloqueado.

---

## Estructura

```
fase-1/
├─ README.md               ← este archivo
├─ PRUEBAS.md              ← las 98 pruebas, comando a comando
├─ progreso.md             ← registro de intentos y checklists
├─ pruebas/
│  └─ helpers.js           ← utilidades compartidas de test (jsdom)
├─ teoria/
│  ├─ examen.html          ← examen interactivo (44 preguntas)
│  ├─ examen.css
│  ├─ examen.js
│  ├─ preguntas.js         ← banco de preguntas + explicaciones
│  ├─ preguntas.test.js    ← valida el banco
│  ├─ examen-ui.test.js    ← valida la lógica del examen
│  └─ README.md
└─ practica/
   ├─ 01-html/             ← semántica + 17 tests + solución
   ├─ 02-css/              ← CSS + 19 tests + solución
   ├─ 03-js/               ← 10 katas + 38 tests + soluciones
   └─ 04-dom/              ← lista de tareas + 12 tests + solución
```

---

## Regla de oro

> Si no puedes explicarlo con tus palabras, todavía no lo sabes.

Cada vez que termines un bloque, cierra el editor y explícame el concepto en 3 frases. Si te trabas, ese es el tema que toca repasar.
