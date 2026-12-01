# Checklist — Laboratorio 04

## Añadir

- [ ] El formulario añade la tarea con clic y con `Enter`.
- [ ] El texto se recorta con `trim()`.
- [ ] Un texto vacío o solo espacios no crea tarea.
- [ ] Se muestra un aviso al intentar añadir vacío.
- [ ] El input se limpia y recupera el foco tras añadir.
- [ ] El límite de 80 caracteres se respeta.
- [ ] Se anuncia la creación en la región `aria-live`.

## Render y estado

- [ ] El DOM se genera desde `estado.tareas`, no al revés.
- [ ] Se usa `createElement` + `textContent` para el texto de la tarea.
- [ ] No hay `innerHTML` con datos del usuario.
- [ ] El contador muestra singular/plural correcto.
- [ ] Se actualiza al añadir, completar, eliminar y limpiar.

## Completar y eliminar

- [ ] El checkbox marca/desmarca y tacha el texto.
- [ ] El cambio se guarda en `localStorage`.
- [ ] El botón eliminar borra la tarea correcta (no otra).
- [ ] El `aria-label` del botón incluye el texto de la tarea.
- [ ] El foco no se pierde de forma extraña al eliminar.

## Filtros

- [ ] «Todas» muestra todas.
- [ ] «Activas» muestra solo las no completadas.
- [ ] «Completadas» muestra solo las completadas.
- [ ] El filtro activo tiene `aria-pressed="true"` y los demás `false`.
- [ ] El estado vacío cambia según el filtro.
- [ ] Al completar una tarea estando en «Activas», desaparece de la lista.

## Persistencia

- [ ] Recargar conserva las tareas y su estado.
- [ ] Si no hay datos, se cargan 3 ejemplos.
- [ ] Si el usuario borra todo, recargar mantiene la lista vacía.
- [ ] Un JSON corrupto en `localStorage` no rompe la app.
- [ ] Los datos inválidos se descartan con validación de forma.

## Seguridad y accesibilidad

- [ ] Añadir `<img src=x onerror=alert(1)>` se muestra como texto.
- [ ] Toda la app se usa solo con teclado.
- [ ] El foco es visible en input, botones, filtros y checkboxes.
- [ ] Los cambios importantes se anuncian en `#anuncio`.
- [ ] A 320 px no hay scroll horizontal.

## Revisión oral

- [ ] Explico el ciclo estado → render → evento.
- [ ] Explico por qué el estado no se lee del DOM.
- [ ] Explico la delegación de eventos.
- [ ] Explico por qué `textContent` evita XSS.
- [ ] Explico cómo validaría los datos de `localStorage`.
- [ ] Explico qué partes serían componentes y estado en React.
