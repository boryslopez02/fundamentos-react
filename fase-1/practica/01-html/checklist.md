# Checklist — Laboratorio 01

Marca cada punto **después** de comprobarlo en el navegador, no solo de escribirlo.

## Documento

- [ ] `<!DOCTYPE html>` presente.
- [ ] `<html lang="es">`.
- [ ] `meta charset="UTF-8"`.
- [ ] `meta viewport` con `width=device-width`.
- [ ] `title` descriptivo (no «Documento sin título»).
- [ ] `meta description` con una frase útil.

## Landmarks y estructura

- [ ] Existe un enlace «Saltar al contenido» que apunta a `#contenido`.
- [ ] El skip link existe, es el primer enlace del documento y apunta a `#contenido` (en esta práctica sin CSS se ve siempre).
- [ ] `<header>` envuelve la cabecera.
- [ ] `<nav>` envuelve el menú y tiene un nombre accesible (`aria-label` o `aria-labelledby`).
- [ ] `<main id="contenido">` existe una sola vez.
- [ ] `<footer>` envuelve el pie.
- [ ] Las tres secciones (`#sobre-mi`, `#proyectos`, `#contacto`) son `<section>`.
- [ ] Cada proyecto es un `<article>`.
- [ ] Los enlaces del menú llevan a la sección correcta (probado con clic).

## Encabezados

- [ ] Hay exactamente un `<h1>`.
- [ ] Después del `h1` el siguiente nivel es `h2`.
- [ ] Los títulos de proyecto son `h3`, no `h4`.
- [ ] No se salta ningún nivel.
- [ ] Los encabezados describen el contenido (no son genéricos).

## Imágenes

- [ ] El avatar de la cabecera tiene `alt` descriptivo (o `alt=""` si se considera decorativo y el nombre ya está en texto).
- [ ] La imagen de «Sobre mí» está dentro de `<figure>` con `<figcaption>`.
- [ ] Las tres capturas de proyectos tienen `alt` que describe lo que se ve.
- [ ] Todas las imágenes tienen `width` y `height`.
- [ ] Ninguna imagen informativa tiene `alt` vacío.
- [ ] No hay imágenes sin atributo `alt`.

## Formulario

- [ ] El campo nombre tiene `<label for>` + `id`.
- [ ] El campo correo tiene `<label for>` + `id`.
- [ ] El correo usa `type="email"`.
- [ ] El mensaje usa `<textarea>` con label asociado.
- [ ] Nombre, correo, mensaje y consentimiento tienen `required`.
- [ ] Nombre tiene `autocomplete="name"`.
- [ ] Correo tiene `autocomplete="email"`.
- [ ] El grupo de preferencia usa `fieldset` + `legend`.
- [ ] Cada radio tiene su label.
- [ ] El checkbox de consentimiento tiene label y `required`.
- [ ] El botón tiene `type="submit"` explícito.
- [ ] Al enviar con campos vacíos, el navegador bloquea el envío y muestra el error.

## Enlaces y detalles

- [ ] El enlace externo a MDN tiene `rel="noreferrer"` (y `target="_blank"` si abre pestaña).
- [ ] Ningún enlace dice «clic aquí» ni tiene texto vacío.
- [ ] El HTML pasa el validador del W3C o solo muestra avisos justificados.
- [ ] Navegando con `Tab` el foco es visible y el orden es lógico.
- [ ] La página se puede leer sin CSS y el contenido sigue teniendo sentido.

## Revisión oral

- [ ] Explico la diferencia entre `section` y `article`.
- [ ] Explico por qué `alt=""` no es lo mismo que omitir `alt`.
- [ ] Explico cómo se asocia un label con un input.
- [ ] Explico qué aporta `main` a un lector de pantalla.
