# Laboratorio 01 — HTML semántico y accesible

## Objetivo

Refactorizar `index.html` para que sea un documento **semántico, accesible y válido**, sin cambiar el contenido ni añadir CSS.

El archivo de partida funciona, pero usa `<div>` para todo, no asocia las etiquetas del formulario y tiene errores de jerarquía. Tu trabajo es corregirlo.

## Instrucciones

1. Abre `index.html` y localiza todos los comentarios `TODO`.
2. Refactoriza sin cambiar los textos visibles (puedes ajustar títulos si hace falta).
3. Comprueba la página en el navegador: navega solo con `Tab` y con un lector de pantalla si tienes uno.
4. Pasa la checklist de `checklist.md`.
5. Pídeme la revisión.

## Requisitos

### Documento

- `<!DOCTYPE html>` y `<html lang="es">`.
- `charset`, `viewport`, `title` y `meta description`.
- Un enlace «Saltar al contenido» que lleve a `#contenido`. En un proyecto real se oculta con CSS hasta recibir foco; en esta práctica, sin CSS, basta con que exista y funcione.

### Estructura

- `header`, `nav`, `main` y `footer` como landmarks.
- Un solo `h1`.
- Jerarquía de encabezados sin saltos: `h1 → h2 → h3`.
- Secciones con `id` que coincidan con los enlaces del menú.
- Cada proyecto dentro de un `<article>`.
- Imagen + leyenda dentro de `figure` + `figcaption`.

### Imágenes

- Todas las imágenes informativas con `alt` descriptivo.
- La imagen decorativa (si la hay) con `alt=""`.
- `width` y `height` para evitar saltos de layout.

### Formulario

- Cada campo con un `<label for="...">` asociado a su `id`.
- `input type="email"` para el correo.
- `required` en nombre, correo, mensaje y consentimiento.
- `autocomplete="name"` y `autocomplete="email"`.
- Botón con `type="submit"` explícito.
- Grupo de radios dentro de `fieldset` + `legend`.
- Mensaje de error o ayuda asociado con `aria-describedby` (opcional pero recomendado).

### Enlaces

- El enlace externo debe abrir en otra pestaña **solo si es necesario**; si lo hace, usa `rel="noreferrer"`.
- Ningún enlace con texto vacío o «haz clic aquí».

## Restricciones

- No añadas CSS ni JavaScript.
- No uses `style` inline.
- No cambies el contenido por lorem ipsum.

## Validación

- Consola del navegador sin errores.
- Navegación con `Tab`: el foco siempre es visible y el orden tiene sentido.
- El skip link lleva al contenido (`#contenido`).
- Puedes pasar el validador del W3C: <https://validator.w3.org/#validate_by_input>

## Tests automáticos

```bash
npm run fase1:test:html
```

Son **17 tests** que comprueban los requisitos de esta página: documento, landmarks, skip link, jerarquía de encabezados, artículos, imágenes, formulario, labels y enlaces. Estarán en rojo hasta que refactorices el HTML.

Solución de referencia: `_soluciones/index.html`. Ábrela desde su carpeta (usa `../assets`); si copias su contenido a la raíz, cambia las rutas a `assets/`.

## Preguntas de revisión

Cuando termines, sabrás responder:

1. ¿Por qué no se usa un `<div>` para el contenido principal?
2. ¿Qué diferencia hay entre `<section>` y `<article>`?
3. ¿Cómo se asocia un `<label>` con un `<input>`?
4. ¿Por qué `alt=""` es distinto de omitir `alt`?
5. ¿Qué ocurre si hay dos `<main>` en la página?
