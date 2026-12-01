# Reto — Fase 5: medir y optimizar el tablero

## Objetivo

Mejorar el rendimiento del tablero **con evidencia**. No se acepta «le puse useMemo a todo».

## Entregable

- Informe `RENDIMIENTO.md` con:
  - Captura/medición inicial.
  - Cuello de botella identificado.
  - Cambio aplicado y por qué.
  - Medición final.
- Una ruta pesada cargada con `lazy` + `Suspense`.
- Una lista larga que siga usable (virtualización o paginación).
- Bundle antes/después.

## Requisitos

### Medición inicial

- [ ] Graba con React DevTools Profiler la acción de añadir/completar una tarea.
- [ ] Identifica el componente que más renderiza y el motivo.
- [ ] Mide el tamaño del bundle inicial.
- [ ] Anota LCP/INP/CLS en local o explica por qué no aplican.

### Optimización

- [ ] Introduce 1.000 tareas de prueba (script o seed).
- [ ] Comprueba si la lista completa es el problema.
- [ ] Aplica **una** de estas, justificada:
  - `React.memo` + `useCallback` en filas.
  - `useMemo` en un cálculo caro real.
  - Virtualización (`react-window`/`@tanstack/react-virtual`).
  - Paginación o carga incremental.
- [ ] Vuelve a medir y compara.

### Carga

- [ ] Una ruta (detalle, estadísticas o editor) se carga con `lazy`.
- [ ] `Suspense` tiene un fallback útil.
- [ ] El bundle inicial baja o se justifica por qué no.
- [ ] No hay over-splitting de componentes pequeños.

### React Compiler

- [ ] Lee la guía oficial y decide si lo activarías en este proyecto.
- [ ] Escribe 5 líneas justificando la decisión.
- [ ] Si lo activas, ejecuta tests y compara.

## Criterios de aceptación

- [ ] Hay una medición antes y otra después.
- [ ] La optimización tiene una hipótesis y un resultado.
- [ ] No se añadió memoización sin consumidor.
- [ ] La app sigue correcta y accesible.
- [ ] La ruta lazy tiene fallback y no rompe la navegación.
- [ ] Se explica el coste de la solución.

## Retos extra

1. Añade `why-did-you-render` en desarrollo y analiza un caso.
2. Mide con CPU throttling 4x.
3. Compara `memo` manual vs React Compiler en una rama.
4. Añade un presupuesto de bundle y falla el build si se supera.
5. Analiza INP con una interacción pesada.

## Autoevaluación

1. ¿Qué métrica mejoró y cuál no?
2. ¿Qué optimización descartaste tras medir?
3. ¿Qué componente renderiza de más y por qué?
4. ¿Por qué elegiste virtualizar/paginar?
5. ¿Qué riesgo tiene el code splitting que aplicaste?

## Siguiente fase

La Fase 6 formaliza la calidad: lint, formato, tests, estado global y TypeScript.
