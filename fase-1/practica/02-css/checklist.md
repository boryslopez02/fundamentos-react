# Checklist — Laboratorio 02

Comprueba con DevTools, no solo leyendo el CSS.

## Base

- [ ] Todos los elementos usan `border-box`.
- [ ] `body` no tiene margen por defecto.
- [ ] La tipografía es del sistema y el texto se lee cómodo.
- [ ] El fondo tiene un degradado suave (o un color coherente).
- [ ] El contenedor está centrado y no toca los bordes en móvil.
- [ ] `:focus-visible` global con outline de 3 px y offset.

## Cabecera

- [ ] Es `sticky` y se queda arriba al hacer scroll.
- [ ] Tiene fondo semitransparente y blur.
- [ ] Logo, nav y CTA están alineados en una fila en escritorio.
- [ ] En móvil los elementos se envuelven sin desbordarse.
- [ ] Los enlaces del nav no tienen subrayado y cambian de color en hover.
- [ ] El CTA del header es visible y clicable.

## Hero

- [ ] El texto está centrado y limitado a ~65ch.
- [ ] El `h1` usa `clamp()` y no desborda a 320 px.
- [ ] El kicker está en mayúsculas y con color de acento.
- [ ] El texto secundario tiene color suave y buen contraste.

## Planes

- [ ] El grid crea 1 columna en móvil, 2 en tablet y 3 en escritorio.
- [ ] No hay scroll horizontal en ningún ancho.
- [ ] Las tres tarjetas tienen la misma altura visual en la misma fila.
- [ ] El botón de cada tarjeta queda alineado al fondo.
- [ ] La tarjeta «Pro» se distingue por borde y sombra.
- [ ] La insignia «Más popular» está posicionada sin tapar el título.
- [ ] La lista de ventajas no muestra viñetas nativas.
- [ ] Cada ventaja tiene un check visible (no un emoji accidental).
- [ ] El precio alinea moneda, número y periodo en la línea base.
- [ ] El número del precio usa `clamp()`.

## Interacción y accesibilidad

- [ ] Hover en tarjetas y botones con transición suave.
- [ ] `:focus-within` en la tarjeta es visible.
- [ ] `:active` en botones se nota.
- [ ] El foco del teclado nunca desaparece.
- [ ] Los enlaces y botones tienen `cursor: pointer`.
- [ ] En tema oscuro los contrastes siguen siendo legibles.
- [ ] Con `prefers-reduced-motion: reduce` no hay movimiento.

## Código

- [ ] Sin `!important`.
- [ ] Sin estilos inline.
- [ ] Sin frameworks ni JavaScript.
- [ ] Las variables se usan de forma consistente (no colores sueltos repetidos).
- [ ] Los nombres de clase son claros.
- [ ] El CSS está agrupado por secciones y comentado.

## Revisión oral

- [ ] Explico `auto-fit` + `minmax`.
- [ ] Explico por qué el botón baja con `margin-top: auto`.
- [ ] Explico la diferencia entre `:hover` y `:focus-within`.
- [ ] Explico cómo funciona el tema oscuro.
- [ ] Explico por qué se respeta `prefers-reduced-motion`.
