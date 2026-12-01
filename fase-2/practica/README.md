# Reto — Fase 2: lista de tareas en React

## Objetivo

Reconstruir la lista de tareas de la Fase 1, esta vez con el modelo mental de React: estado, props, composición y efectos. Sin router, sin Zustand, sin Tailwind y sin copiar la solución del laboratorio DOM.

## Entregable

Una app React que funcione en el navegador con estos componentes:

```
App
├─ Cabecera (título + contador)
├─ FormularioTarea
├─ Filtros
└─ ListaTareas
   └─ Tarea
```

Puedes añadir más componentes si tienen una responsabilidad clara.

## Requisitos

### Estado

- `tareas`: array de `{ id, texto, completada }`.
- `filtro`: `"todas" | "activas" | "completadas"`.
- `texto`: valor del input controlado.
- El estado vive en `App` o en el ancestro común mínimo.
- No dupliques `pendientes`: derívalo de `tareas` en el render.

### Componentes y props

- `FormularioTarea` recibe `valor`, `onCambiar` y `onAgregar`.
- `ListaTareas` recibe las tareas visibles y callbacks.
- `Tarea` recibe una tarea y callbacks para alternar/eliminar.
- `Filtros` recibe el filtro actual y `onCambiarFiltro`.
- Usa `children` en al menos un componente de layout.
- Cada ítem de la lista tiene `key={tarea.id}`.

### Interacción

- Añadir con clic y con `Enter`.
- `trim()` y rechazo de vacío con mensaje accesible.
- Completar/descompletar.
- Eliminar.
- Limpiar completadas.
- Filtros con `aria-pressed`.
- Contador con singular/plural.

### Efectos

- Persistir `tareas` en `localStorage` bajo `fase2.tareas.v1`.
- Cargar al iniciar con validación de forma.
- Usar `useEffect` con dependencias correctas.
- No guardar en el efecto de montaje antes de cargar (evita sobrescribir con `[]`).

### Accesibilidad

- Input con `<label>` (puede ser `sr-only`).
- Botones con `type="button"` cuando no envían.
- `aria-live` para anuncios.
- Foco visible.
- Nada de `innerHTML` con texto del usuario.

## Estructura sugerida

```
fase-2/practica/
├─ index.html
├─ main.jsx
├─ App.jsx
├─ componentes/
│  ├─ FormularioTarea.jsx
│  ├─ Filtros.jsx
│  ├─ ListaTareas.jsx
│  └─ Tarea.jsx
└─ styles.css
```

`index.html`:

```html
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Foco — Tareas en React</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="./main.jsx"></script>
  </body>
</html>
```

`main.jsx`:

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

Vite sirve la página en `http://localhost:5173/fase-2/practica/`.

## Criterios de aceptación

- [ ] La app arranca sin errores en consola.
- [ ] Añadir, completar, eliminar y filtrar funcionan.
- [ ] El input se limpia y recupera el foco al añadir.
- [ ] El contador es correcto en singular y plural.
- [ ] Recargar conserva las tareas.
- [ ] Una tarea completada no se pierde al cambiar de filtro.
- [ ] Los filtros actualizan `aria-pressed`.
- [ ] El texto `<img src=x onerror=alert(1)>` se muestra literal.
- [ ] No hay mutaciones de estado (`push`, asignación directa).
- [ ] Cada lista usa `key` estable.
- [ ] No hay errores de hooks (orden, dependencias).
- [ ] Se usa `StrictMode` y los efectos están limpios.

## Retos extra

1. Añade edición en línea con doble clic, sin romper el foco.
2. Añade un filtro por texto de búsqueda.
3. Añade un botón «deshacer» para la última eliminación.
4. Extrae un custom hook `useLocalStorage`.
5. Escribe un test mental: ¿qué render ocurre al añadir una tarea?

## Autoevaluación

Antes de pedir revisión, responde:

1. ¿Dónde vive cada dato y por qué?
2. ¿Qué componente se re-renderiza al escribir en el input?
3. ¿Por qué no guardas `pendientes` en un `useState` aparte?
4. ¿Qué dependencias tiene tu efecto de persistencia y por qué?
5. ¿Qué pasaría si usaras `key={index}` al filtrar?
6. ¿Qué cambiarías si mañana añades router y una API?

## Siguiente fase

En la Fase 3 este proyecto gana rutas, una API real, un formulario con validación de esquema y estado compartido con `useReducer` + `useContext`.
