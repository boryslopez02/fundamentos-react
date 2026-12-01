# Reto — Fase 4: sistema visual del tablero

## Objetivo

Dar al tablero una identidad visual consistente, accesible y mantenible, eligiendo una estrategia de estilos y justificándola.

## Entregable

- Tokens de diseño en `:root` (color, espaciado, radios, sombras, tipografía).
- Tema claro/oscuro con `prefers-color-scheme` y, opcionalmente, un toggle manual persistido.
- Componentes base reutilizables: `Boton`, `Card`, `Campo`, `Badge`, `Dialogo`.
- Una sola estrategia principal de estilos: CSS Modules **o** Tailwind. No las dos a medias.
- Página de muestra o style guide con todos los estados.

## Requisitos

### Tokens y tema

- [ ] Colores semánticos: fondo, superficie, texto, texto suave, borde, acento, éxito, peligro.
- [ ] Espaciado en una escala coherente (4/8/12/16/24…).
- [ ] Radios y sombras tokenizados.
- [ ] Modo oscuro con contraste revisado.
- [ ] Transiciones suaves, respetando `prefers-reduced-motion`.

### Componentes

- [ ] `Boton` con variantes `primario`, `secundario`, `peligro` y estados hover/active/focus-visible/disabled.
- [ ] `Card` con composición mediante `children`.
- [ ] `Campo` con label, ayuda, error y `aria-describedby`.
- [ ] `Dialogo` accesible: foco inicial, foco atrapado, Escape, retorno del foco.
- [ ] `Badge` para estados de tarea.

### Accesibilidad

- [ ] Contraste AA en texto normal y estados.
- [ ] Foco visible en todos los interactivos.
- [ ] Un `<button>` real, no un div con rol.
- [ ] Iconos con nombre accesible (`aria-label` o texto oculto).
- [ ] El diálogo no deja navegar por el fondo.
- [ ] Lighthouse accesibilidad ≥ 95 en la página principal.

## Decisiones que debes documentar

En `DECISIONES.md`:

1. ¿CSS Modules o Tailwind? ¿Por qué para este proyecto?
2. ¿Cómo manejas el tema? ¿Media query, clase, ambos?
3. ¿Qué componentes son tuyos y cuáles vienen de una librería?
4. ¿Qué harías si mañana cambia la marca?

## Criterios de aceptación

- [ ] No hay `!important`.
- [ ] No hay colores hardcodeados en componentes (solo tokens).
- [ ] No hay estilos inline salvo valores dinámicos justificados.
- [ ] Los componentes se ven bien a 320 px y 1440 px.
- [ ] El modal se usa solo con teclado.
- [ ] El modo oscuro no rompe imágenes ni estados.
- [ ] La guía de estilos muestra todos los estados.

## Retos extra

1. Añade un toggle de tema manual y sincronízalo con `localStorage`.
2. Añade una variante `fantasma` al botón.
3. Usa container queries para una tarjeta que se adapta a su contenedor.
4. Compara el peso del bundle con y sin la librería UI.
5. Haz una auditoría con lector de pantalla del diálogo.

## Autoevaluación

1. ¿Qué estrategia elegiste y qué descartaste?
2. ¿Dónde vive la verdad del tema?
3. ¿Qué partes de la accesibilidad resuelve Radix y cuáles sigues debiendo resolver tú?
4. ¿Qué componente es candidato a variante y cuál a componente nuevo?
5. ¿Cómo evitas que el sistema se convierta en 30 componentes casi iguales?

## Siguiente fase

La Fase 5 mide y optimiza esta misma app: renders, memoización, React Compiler y carga diferida.
