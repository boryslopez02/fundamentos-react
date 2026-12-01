# Laboratorio 02 — CSS moderno y responsive

## Objetivo

Convertir una página HTML sin estilos en un panel de precios **responsive**, con tema claro/oscuro, tipografía fluida y foco visible, usando solo CSS.

## Instrucciones

1. Abre `index.html` y `styles.css`.
2. Completa las secciones marcadas con `TODO`.
3. Redimensiona la ventana de 320 px a 1440 px y comprueba que no hay scroll horizontal.
4. Activa el tema oscuro del sistema y comprueba los contrastes.
5. Navega con `Tab`: todos los enlaces y botones deben tener foco visible.
6. Pasa la checklist y pídeme la revisión.

## Requisitos

### Tokens y base

- Variables CSS para color de fondo, superficie, texto, texto suave, borde, acento, radio y sombra.
- Tema oscuro con `@media (prefers-color-scheme: dark)` sobrescribiendo las variables.
- `box-sizing: border-box` global.
- Tipografía del sistema, `line-height` cómodo y fondo con un degradado suave.
- Contenedor centrado de máximo ~1120 px con padding lateral.

### Cabecera

- Flexbox: logo a la izquierda, navegación y CTA a la derecha.
- `position: sticky` con fondo semitransparente y `backdrop-filter: blur(...)`.
- Borde inferior sutil.
- En móvil, los elementos se envuelven sin romperse.

### Hero

- Centrado, con ancho máximo de lectura (~65ch).
- Título con `clamp()` (mínimo 2rem, máximo ~4rem).
- Texto secundario con color suavizado.

### Planes

- Grid responsivo con `repeat(auto-fit, minmax(260px, 1fr))`.
- Cada tarjeta es flex en columna; el botón queda pegado abajo con `margin-top: auto`.
- Tarjeta destacada con borde de acento, sombra más intensa y una insignia posicionada.
- En pantallas grandes, la tarjeta destacada puede elevarse ligeramente; en móvil, no.
- Hover y `:focus-within` con una elevación sutil.
- Lista de ventajas sin viñetas nativas: usa `::before` con un check.

### Botones y enlaces

- Botón primario con fondo de acento y texto blanco.
- Botón secundario con borde y fondo transparente.
- Estados `:hover`, `:active` y `:focus-visible` claramente visibles.
- `cursor: pointer` en elementos interactivos.
- Transiciones de 150–200 ms.

### Responsive y movimiento

- Enfoque mobile-first: estilos base para móvil y mejoras con `min-width`.
- Sin scroll horizontal a 320 px.
- `@media (prefers-reduced-motion: reduce)` desactiva transformaciones y transiciones.

## Restricciones

- Sin frameworks (Tailwind, Bootstrap, etc.).
- Sin CSS-in-JS.
- Sin `!important`.
- Sin estilos inline en el HTML.
- Sin JavaScript.

## Cómo comprobar

```bash
npm run dev
# http://localhost:5173/fase-1/practica/02-css/
```

Atajos útiles del navegador:

- DevTools → dispositivo móvil → 320 px, 375 px, 768 px, 1024 px, 1440 px.
- DevTools → Rendering → «Emulate CSS prefers-color-scheme: dark».
- DevTools → Rendering → «Emulate CSS prefers-reduced-motion: reduce».
- Pestaña Accessibility → comprobar nombres y roles.

## Tests automáticos

```bash
npm run fase1:test:css
```

Son **19 tests** estáticos sobre `styles.css` y el HTML: tokens, tema oscuro, reset, cabecera sticky, grid, tarjetas, `clamp()`, checks, foco, responsive, reduced motion y ausencia de `!important`. No sustituyen la revisión visual: úsalos como contrato mínimo.

Solución de referencia: `_soluciones/styles.css` (cópiala sobre `styles.css` para verla).

## Preguntas de revisión

1. ¿Por qué `border-box` simplifica el layout?
2. ¿Cuándo usarías Grid y cuándo Flexbox en esta página?
3. ¿Qué hace `minmax(260px, 1fr)` exactamente?
4. ¿Por qué no se debe quitar el outline sin reemplazarlo?
5. ¿Qué diferencia hay entre `rem` y `em` en los espaciados?
6. ¿Por qué la tarjeta destacada no se eleva en móvil?
