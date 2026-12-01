# Reto — Fase 3: tablero con API, rutas y formulario

## Objetivo

Convertir el tablero de la Fase 2 en una aplicación intermedia: estado compartido, datos remotos, navegación y un formulario validado.

## Entregable

- `TareasProvider` con `useReducer` + `useContext`.
- Custom hook `useTareas`.
- Rutas:
  - `/` → resumen.
  - `/tareas` → lista con filtros.
  - `/tareas/:id` → detalle.
  - `/nueva` → formulario.
  - `*` → 404.
- Layout con cabecera, navegación y `<Outlet />`.
- Fetch de tareas desde una API o un JSON local.
- Formulario con React Hook Form + Zod.

## Requisitos

### Estado

- Un reducer con acciones `agregar`, `alternar`, `eliminar`, `filtrar`, `cargar`.
- El reducer no hace fetch ni toca `localStorage`.
- El contexto expone estado y `dispatch` (o acciones).
- Un custom hook encapsula el consumo y lanza error si falta el provider.

### Datos

- `useEffect` con `AbortController` y cleanup.
- Estados separados: `datos`, `cargando`, `error`.
- `fetch` comprueba `response.ok`.
- Un 404/500 muestra error y opción de reintentar; no pantalla en blanco.
- Nada de `setState` tras desmontar.

### Rutas

- `<Link>` para navegación interna.
- `useParams` en el detalle.
- `useNavigate` tras crear una tarea.
- Ruta 404.
- Enlaces activos con `NavLink` y `aria-current`.

### Formulario

- Campos: título (2–80), descripción (10–300), prioridad (`baja | media | alta`).
- Esquema Zod compartido entre validación y tipos (si usas TS).
- Errores visibles, asociados con `aria-describedby` y `aria-invalid`.
- Botón deshabilitado mientras envía.
- Al enviar: crear, navegar y anunciar.

## Criterios de aceptación

- [ ] Recargar `/tareas/3` directamente funciona en dev.
- [ ] El detalle muestra la tarea correcta o un 404.
- [ ] El formulario no envía datos inválidos.
- [ ] Los errores se leen con lector de pantalla.
- [ ] El fetch se aborta al cambiar de ruta.
- [ ] No hay errores de hooks ni de keys.
- [ ] El estado global no se duplica en componentes.
- [ ] El reducer se puede probar sin renderizar React.

## Retos extra

1. Añade búsqueda con `useSearchParams` (`?q=react`).
2. Añade `lazy` + `Suspense` para la ruta de detalle (lo profundizas en la Fase 5).
3. Añade un modo offline que lea de `localStorage` si falla la red.
4. Escribe 5 casos de prueba del reducer antes de la Fase 6.

## Autoevaluación

1. ¿Qué estado es local y cuál global? ¿Por qué?
2. ¿Qué provoca un re-render de todos los consumidores del contexto?
3. ¿Dónde vive la lógica de fetch y por qué no en el reducer?
4. ¿Qué pasa si el usuario navega antes de que llegue la respuesta?
5. ¿Qué validación es de UX y cuál es de seguridad?

## Siguiente fase

La Fase 4 se centra en el estilizado y las librerías de UI sobre esta misma aplicación.
