# Laboratorio 04 — DOM, estado y eventos

## Objetivo

Construir una lista de tareas en **JavaScript puro** que practique el ciclo que después usarás en React:

> estado → render → evento → nuevo estado → render

Sin frameworks, sin `innerHTML` con datos del usuario y sin librerías.

## Archivos

- `index.html` — estructura y accesibilidad ya resueltas. **No la cambies** salvo que detectes un error.
- `styles.css` — estilos completos. No necesitas tocarlos.
- `app.js` — tu implementación. Contiene TODOs y firmas de funciones.

## Cómo ejecutar

```bash
npm run dev
# http://localhost:5173/fase-1/practica/04-dom/
```

## Funcionalidad

### Tareas

- Añadir una tarea con el formulario (clic o `Enter`).
- Recortar espacios con `trim()`.
- Rechazar vacío o solo espacios: muestra un mensaje y enfoca el input.
- Respetar el máximo de 80 caracteres (el HTML ya lo limita; valida igualmente).
- Completar/descompletar con el checkbox.
- Eliminar una tarea con el botón.
- Limpiar todas las completadas.

### Filtros

- Todas / Activas / Completadas.
- El filtro activo se marca con `aria-pressed="true"`.
- Al cambiar de filtro se vuelve a renderizar.
- Estado vacío distinto según el filtro:
  - «Todavía no hay tareas. Añade la primera.»
  - «No hay tareas activas.»
  - «No hay tareas completadas.»

### Contador

- Muestra «N pendientes» (singular/plural correcto).
- Se actualiza con cada cambio.

### Persistencia

- Guarda en `localStorage` bajo la clave `fase1.tareas.v1`.
- Al cargar, valida la forma de los datos (array de objetos con `id`, `texto`, `completada`).
- Si no hay datos, carga 3 tareas de ejemplo.
- Si el usuario borra todo, no vuelvas a meter las de ejemplo.

### Accesibilidad

- Anuncia cambios importantes en `#anuncio` (región `aria-live`).
- Cada botón de eliminar tiene un `aria-label` que incluye el texto de la tarea.
- El foco vuelve al input después de añadir.
- El checkbox se puede activar con teclado.
- No se pierde el foco de forma extraña al eliminar.

## Restricciones

- **Prohibido** `innerHTML` con texto de usuario. Usa `createElement` y `textContent`.
- Puedes usar `replaceChildren()` para vaciar la lista.
- Usa delegación de eventos en `#lista` para checkbox y botones.
- Nada de frameworks ni librerías.
- No cambies `index.html`, `styles.css` ni `app.test.js` salvo error justificado.

## Tests automáticos

```bash
npm run fase1:test:dom
```

Son **12 tests** con jsdom que simulan la app real: carga inicial, añadir, validar, completar, eliminar, filtros, persistencia, XSS, limpiar y `localStorage` corrupto. Asumen los IDs, clases y la clave de almacenamiento que ya existen en `index.html` y `styles.css`.

Solución de referencia: `_soluciones/app.js` (cópiala sobre `app.js` para comparar).

## Pruebas manuales

Hazlas en este orden y anota el resultado:

1. Añade «Estudiar HTML». Aparece arriba o abajo (lo que decidas), el input se vacía y el foco vuelve.
2. Intenta añadir `"   "`. No se crea nada y aparece un aviso.
3. Añade `<img src=x onerror=alert(1)>`. Debe mostrarse **como texto**, sin ejecutar nada.
4. Marca una tarea. El contador baja y el texto se tacha.
5. Filtra «Activas»: la completada desaparece.
6. Filtra «Completadas»: solo aparece la completada.
7. Recarga la página: todo sigue igual.
8. Elimina una tarea. Desaparece y el contador se actualiza.
9. Limpia completadas. Solo quedan las activas.
10. Elimina todas y recarga: el estado vacío se mantiene (no vuelven las de ejemplo).
11. Navega solo con teclado: `Tab` por input, botón, filtros, checkboxes y eliminar.
12. Redimensiona a 320 px: no hay scroll horizontal.

## Preguntas de revisión

1. ¿Dónde vive el estado y por qué no se guarda en el DOM?
2. ¿Qué ventaja tiene delegar eventos en `#lista`?
3. ¿Por qué `textContent` es más seguro que `innerHTML`?
4. ¿Qué pasa si guardas una función en `localStorage`?
5. ¿Cómo evitas que un filtro deje la interfaz sin salida?
6. ¿Qué cambiarías si esto fuera un componente de React?
