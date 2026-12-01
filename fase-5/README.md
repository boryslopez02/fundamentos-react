# Fase 5 — Optimización de rendimiento

> Objetivo: entender qué provoca trabajo en React, medirlo y optimizar solo lo que importa. Menos intuición, más Profiler.

**Prerrequisito:** Fase 4 cerrada.
**Examen:** [`teoria/examen.html`](teoria/examen.html) · **Reto:** [`practica/README.md`](practica/README.md)

---

## 1. Render no es DOM

Cuando React «renderiza», ejecuta tu función y calcula un árbol de elementos. Después compara con el anterior (reconciliación) y solo aplica al DOM los cambios necesarios (commit).

- Un re-render no implica cambio de DOM.
- Cambiar el DOM es caro; ejecutar una función pequeña no.
- El coste real suele estar en componentes grandes, listas largas, cálculos pesados o librerías que se re-montan.

Antes de memoizar, pregúntate: **¿qué se está renderizando de más y cuánto cuesta?**

---

## 2. Las tres herramientas manuales

### `useMemo`

```jsx
const tareasOrdenadas = useMemo(
  () => [...tareas].sort((a, b) => a.prioridad - b.prioridad),
  [tareas],
);
```

- Cachea un **valor**.
- Úsalo para cálculos costosos o para estabilizar una referencia que otro hook/componente compara.
- No lo uses para sumas triviales.

### `useCallback`

```jsx
const alternar = useCallback(
  (id) => dispatch({ type: "alternar", id }),
  [],
);
```

- Cachea la **identidad de una función**.
- Importa si la pasas a un `React.memo` o si es dependencia de un efecto.
- Sin un consumidor que compare referencias, no aporta.

### `React.memo`

```jsx
const Fila = memo(function Fila({ tarea, onAlternar }) {
  return (
    <li>
      <input
        type="checkbox"
        checked={tarea.completada}
        onChange={() => onAlternar(tarea.id)}
      />
      {tarea.texto}
    </li>
  );
});
```

- Evita re-render si las props son iguales superficialmente.
- Si el padre crea `onAlternar` o un objeto nuevo en cada render, la comparación falla.
- No protege de cambios de estado propio ni de contexto.

### El orden correcto

1. Medir.
2. Identificar el componente/cálculo caro.
3. Aplicar la herramienta mínima.
4. Volver a medir.

---

## 3. React Compiler

React Compiler analiza el código en build y añade memoización automática cuando puede demostrar que es segura. La idea es que dejes de llenar el código de `useMemo`/`useCallback` manuales.

Lo que **no** hace:

- No convierte código impuro en puro.
- No arregla un árbol de componentes mal diseñado.
- No elimina la necesidad de medir.
- No garantiza optimizar código que rompe las reglas de React.

Para adoptarlo: sigue las reglas (componentes puros, hooks en orden, sin mutaciones durante el render), activa el compilador, ejecuta tests y compara métricas. No borres memoizaciones a ciegas.

---

## 4. Carga diferida

```jsx
import { lazy, Suspense } from "react";

const Editor = lazy(() => import("./Editor.jsx"));

<Suspense fallback={<p>Cargando editor…</p>}>
  <Editor />
</Suspense>;
```

- `lazy` divide el bundle: el código se descarga cuando se necesita.
- `Suspense` muestra un fallback mientras llega.
- Mejor por rutas o funcionalidades pesadas que por cada botón.
- El code splitting no reduce el total: evita descargar lo que el usuario quizá nunca use.

Complementos:

- Analiza el bundle (`vite-bundle-visualizer`, `source-map-explorer`).
- Revisa dependencias grandes antes de añadirlas.
- Tree shaking elimina exports no usados, pero no magia con imports dinámicos.

---

## 5. Medir de verdad

### React DevTools Profiler

- Graba una interacción.
- Mira el flamegraph: componentes que renderizan y tiempo.
- Activa «Highlight updates» para ver qué parpadea.
- Usa «Why did this render?» para encontrar props/contexto que cambian.

### Navegador

- Performance panel: long tasks, scripting, layout, paint.
- Lighthouse para una foto general (no es una medición de usuario real).
- `PerformanceObserver` para métricas en producción.

### Core Web Vitals

| Métrica | Qué mide | Objetivo |
|---|---|---|
| LCP | Cuándo aparece el elemento principal | ≤ 2.5 s |
| INP | Respuesta a interacciones | ≤ 200 ms |
| CLS | Desplazamiento inesperado | ≤ 0.1 |

Optimizar INP no es lo mismo que optimizar LCP. Mide la métrica que duele.

---

## 6. Errores comunes

| Error | Por qué duele |
|---|---|
| `useMemo` en todo | Complejidad y coste sin beneficio |
| `useCallback` sin hijo memoizado | No cambia nada |
| `React.memo` con props nuevas cada render | La comparación siempre falla |
| `key` inestable | Remonta componentes y pierde estado |
| `lazy` en componentes diminutos y críticos | Latencia extra |
| Optimizar sin Profiler | Trabajo a ciegas |
| Ignorar listas largas | Miles de nodos en el DOM |
| Medir solo en local | El usuario real tiene otra red/CPU |

---

## 7. Práctica

Sobre el tablero de la Fase 3/4:

1. Graba una interacción con React DevTools Profiler y guarda una captura.
2. Identifica el componente que más renderiza y por qué.
3. Aplica una sola optimización justificada (`memo`, `useCallback`, `useMemo` o virtualización).
4. Divide una ruta pesada con `lazy` + `Suspense`.
5. Compara el bundle antes/después.
6. Documenta métricas y decisiones.

Criterios en [`practica/README.md`](practica/README.md).

---

## 8. Checklist de dominio

- [ ] Distingo render de commit.
- [ ] Sé cuándo `useMemo` aporta y cuándo no.
- [ ] Sé cuándo `useCallback` aporta y cuándo no.
- [ ] Entiendo la comparación superficial de `React.memo`.
- [ ] Explico qué hace React Compiler y qué no.
- [ ] Configuro `lazy` + `Suspense` por ruta.
- [ ] Leo un flamegraph del Profiler.
- [ ] Distingo LCP, INP y CLS.
- [ ] Mido antes y después de optimizar.

## 9. Recursos

- [React · Render and commit](https://react.dev/learn/render-and-commit)
- [React · useMemo](https://react.dev/reference/react/useMemo)
- [React · useCallback](https://react.dev/reference/react/useCallback)
- [React · memo](https://react.dev/reference/react/memo)
- [React Compiler](https://react.dev/learn/react-compiler)
- [React · lazy](https://react.dev/reference/react/lazy)
- [web.dev · Core Web Vitals](https://web.dev/articles/vitals)
