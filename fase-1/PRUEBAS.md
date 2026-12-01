# Pruebas de la Fase 1

La fase tiene **98 tests automáticos** repartidos en 5 suites. Los tests definen el contrato de cada laboratorio: si están en verde, has cumplido los requisitos mecánicos; la revisión conmigo cubre lo que un test no puede ver (calidad, decisiones y explicación oral).

> Para el estado global del roadmap (Fase 1 + exámenes 2–8) usa `npm run estado`. Este documento cubre solo la Fase 1.

## Comandos

| Comando | Qué ejecuta | Tests |
|---------|-------------|-------|
| `npm run fase1:test:teoria` | Banco de preguntas + lógica del examen | 12 |
| `npm run fase1:test:html` | Laboratorio HTML | 17 |
| `npm run fase1:test:css` | Laboratorio CSS | 19 |
| `npm run fase1:test:katas` | Las 10 katas de JavaScript | 38 |
| `npm run fase1:test:dom` | Lista de tareas del laboratorio DOM | 12 |
| `npm run fase1:test` | **Todo** | 98 |
| `npm run estado` | Resumen global (Fase 1 + exámenes 2–8) | 109 |
| `npm run fase1:test:watch` | Todo en modo vigilancia | 98 |

Todos usan el runner nativo de Node (`node:test`). `jsdom` se usa **solo para probar** el HTML y el DOM; la aplicación sigue siendo JavaScript puro.

## Estado inicial

- **Teoría:** en verde desde el principio. Comprueba que el banco y el examen funcionan.
- **HTML, CSS, katas y DOM:** en rojo a propósito. Son el enunciado ejecutable de cada laboratorio.

No es un problema ver fallos: cada test fallido te dice exactamente qué falta. Empieza por la teoría y luego por el laboratorio que toque. Para ver el marcador de un vistazo:

```bash
npm run estado
```

## Qué comprueba cada suite

### Teoría — 12 tests

- El banco tiene 44 preguntas: 12 HTML, 14 CSS y 18 JS.
- IDs únicos con formato `html-01`, `css-01`, `js-01`.
- Cada pregunta tiene 4 opciones distintas, respuesta correcta válida, explicación y enlace.
- El examen arranca en ambos modos, responde las 44 preguntas, calcula el resultado y guarda la mejor marca.
- El modo estudio revela la corrección; el modo examen no.
- Los atajos `1`–`4` y las flechas funcionan.

### HTML — 17 tests

- `doctype`, `lang`, charset, viewport, título y descripción.
- Skip link como primer enlace, `main#contenido`, landmarks y `nav` con nombre accesible.
- Secciones con id, un solo `h1` y jerarquía sin saltos.
- Proyectos como `article` con `h3`, imagen con `alt` y enlace.
- Imágenes con `alt`, `width` y `height`; `figure` + `figcaption`.
- Formulario: labels asociados, `type="email"`, `required`, `autocomplete`, botón `submit`, `fieldset` + `legend`.
- Enlaces externos con `rel`, ids únicos y enlaces sin texto vacío.

### CSS — 19 tests

- Tokens en `:root` y tema oscuro.
- Reset `border-box`, `body` sin margen y uso de `var(--…)`.
- Cabecera sticky con blur y layout flex.
- Hero centrado, `h1` con `clamp()`.
- Grid `auto-fit` + `minmax(260px, 1fr)`.
- Tarjetas flex en columna, botón al fondo, destacada con borde y sombra.
- Badge absoluto, precio alineado, checks con `::before`.
- `:hover`, `:focus-visible`, transiciones y `cursor: pointer`.
- Media query mobile-first y `prefers-reduced-motion`.
- Sin `!important` ni estilos inline.

### JavaScript — 38 tests

- Una suite por kata: casos base, bordes, errores, asincronía, concurrencia, ciclos y fetch simulado.
- Ver `practica/03-js/README.md` para el detalle.

### DOM — 12 tests

- Carga inicial de 3 ejemplos y persistencia.
- Añadir, recortar, limpiar input y devolver foco.
- Rechazo de vacío con anuncio accesible.
- Completar/descompletar con contador singular y plural.
- Eliminar la tarea correcta con `aria-label`.
- Filtros y `aria-pressed`.
- Estado vacío por filtro.
- Persistencia entre cargas.
- XSS: el texto del usuario se inserta con `textContent`.
- Limpiar completadas y deshabilitar el botón.
- `localStorage` corrupto sin romper la app.

## Cómo leer un fallo

Ejemplo:

```text
not ok 5 - añade una tarea, recorta espacios, limpia el input y enfoca
  error: no se añadió la tarea
```

Significa que el test envió el formulario y la lista no cambió. Revisa:

1. ¿El listener de `submit` llama a `preventDefault()`?
2. ¿`agregarTarea()` hace `push` al estado?
3. ¿Se llama a `render()` después de guardar?
4. ¿`render()` usa `estado.tareas` y no una lista paralela?

No cambies el test para que pase: cambia la implementación o avísame si crees que el test está mal.

## Tests y revisión

Los tests no comprueban:

- Si el diseño se ve bien.
- Si el código es legible.
- Si puedes explicar por qué funciona.
- Si elegiste la estructura semántica más adecuada.

Eso lo revisamos juntos. El criterio de cierre sigue siendo: **tests verdes + checklist + explicación oral**.

## Soluciones de referencia

- `practica/03-js/_soluciones/` — una solución por kata.
- `practica/04-dom/_soluciones/app.js` — solución del laboratorio DOM.
- `practica/01-html/_soluciones/index.html` — HTML de referencia.
- `practica/02-css/_soluciones/styles.css` — CSS de referencia.

Están validadas contra las suites: **17/17 HTML, 19/19 CSS, 38/38 katas y 12/12 DOM**. Úsalas para comparar después de intentarlo, no antes.
