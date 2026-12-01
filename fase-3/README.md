# Fase 3 — Conceptos intermedios

> Objetivo: pasar de una demo local a una aplicación con estado compartido, datos remotos, rutas y formularios validados. Aquí aparecen los problemas reales.

**Prerrequisito:** Fase 2 cerrada.
**Examen:** [`teoria/examen.html`](teoria/examen.html) · **Reto:** [`practica/README.md`](practica/README.md)

---

## 1. Estado compartido sin librerías

### `useReducer`

Cuando varias acciones modifican un estado relacionado, un reducer centraliza las transiciones:

```jsx
const estadoInicial = { tareas: [], filtro: "todas" };

function reducer(estado, accion) {
  switch (accion.type) {
    case "agregar":
      return { ...estado, tareas: [...estado.tareas, accion.tarea] };
    case "alternar":
      return {
        ...estado,
        tareas: estado.tareas.map((t) =>
          t.id === accion.id ? { ...t, completada: !t.completada } : t,
        ),
      };
    case "filtrar":
      return { ...estado, filtro: accion.filtro };
    default:
      throw new Error(`Acción desconocida: ${accion.type}`);
  }
}

const [estado, dispatch] = useReducer(reducer, estadoInicial);
```

Reglas:

- El reducer es **puro**: no hace fetch, no escribe `localStorage`, no muta.
- La acción describe **qué pasó**, no cómo calcularlo.
- Los efectos van fuera, en eventos o `useEffect`.

### `useContext`

Context evita pasar un valor por cinco niveles de props:

```jsx
const TareasContext = createContext(null);

function TareasProvider({ children }) {
  const [estado, dispatch] = useReducer(reducer, estadoInicial);
  return (
    <TareasContext.Provider value={{ estado, dispatch }}>
      {children}
    </TareasContext.Provider>
  );
}

function useTareas() {
  const contexto = useContext(TareasContext);
  if (!contexto) throw new Error("useTareas necesita un provider");
  return contexto;
}
```

Cuidado: el provider re-renderiza a todos los consumidores cuando cambia su `value`. Si el objeto se crea en cada render, cambia siempre. Separa contextos (estado / acciones) o memoiza el value si la medición lo pide.

### Custom hooks

Extraen lógica reutilizable, no UI:

```jsx
function useLocalStorage(clave, inicial) {
  const [valor, setValor] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(clave)) ?? inicial;
    } catch {
      return inicial;
    }
  });

  useEffect(() => {
    localStorage.setItem(clave, JSON.stringify(valor));
  }, [clave, valor]);

  return [valor, setValor];
}
```

Un custom hook empieza por `use`, puede llamar otros hooks y debe respetar las reglas de hooks.

---

## 2. Consumo de APIs

Un efecto de datos necesita, como mínimo:

```jsx
function useTareas() {
  const [datos, setDatos] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controlador = new AbortController();

    async function cargar() {
      try {
        setCargando(true);
        setError(null);
        const respuesta = await fetch("/api/tareas", {
          signal: controlador.signal,
        });
        if (!respuesta.ok) {
          throw new Error(`HTTP ${respuesta.status}`);
        }
        setDatos(await respuesta.json());
      } catch (fallo) {
        if (fallo.name !== "AbortError") setError(fallo);
      } finally {
        if (!controlador.signal.aborted) setCargando(false);
      }
    }

    cargar();
    return () => controlador.abort();
  }, []);

  return { datos, cargando, error };
}
```

Puntos clave:

- `fetch` **no rechaza** en 404/500; comprueba `ok`.
- El cleanup aborta la petición y evita carreras si cambian las dependencias.
- Mantén estados separados de carga, error y datos.
- Si la lógica se repite, conviértela en un custom hook.
- Para cache, reintentos y deduplicación, una librería de server state (TanStack Query, SWR) es la siguiente conversación, no la primera.

---

## 3. Routing con React Router

```jsx
<BrowserRouter>
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<Inicio />} />
      <Route path="tareas" element={<ListaTareas />} />
      <Route path="tareas/:id" element={<DetalleTarea />} />
      <Route path="*" element={<NoEncontrada />} />
    </Route>
  </Routes>
</BrowserRouter>
```

- `<Link>` para navegación interna; `<a>` para enlaces externos.
- `<Outlet />` dentro del layout para las rutas hijas.
- `useParams()` para `:id`; `useSearchParams()` para query strings; `useNavigate()` para navegar por código.
- Una ruta `*` evita pantallas en blanco.
- En producción, el servidor debe devolver `index.html` para rutas profundas (SPA fallback).

---

## 4. Formularios y validación

Para formularios grandes, controlar cada campo con `useState` genera muchos renders y código. React Hook Form registra los campos y suscribe solo lo necesario:

```jsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const esquema = z.object({
  nombre: z.string().min(2, "Escribe al menos 2 caracteres"),
  email: z.string().email("Correo inválido"),
  mensaje: z.string().min(10, "Cuéntanos un poco más"),
});

function Contacto() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(esquema) });

  return (
    <form onSubmit={handleSubmit(async (datos) => {
      await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });
    })}>
      <label htmlFor="email">Correo</label>
      <input id="email" {...register("email")} aria-invalid={!!errors.email} />
      {errors.email && <p role="alert">{errors.email.message}</p>}
      <button disabled={isSubmitting}>Enviar</button>
    </form>
  );
}
```

- Zod valida en **runtime**; `z.infer` deriva el tipo estático.
- El cliente da feedback; el servidor vuelve a validar. Siempre.
- Los errores deben ser accesibles: `aria-invalid`, `aria-describedby`, `role="alert"` o `aria-live`.
- `noValidate` en el form si quieres controlar todos los mensajes; no desactives la semántica.

---

## 5. Errores comunes

| Error | Consecuencia | Solución |
|---|---|---|
| Reducer con fetch o `localStorage` | Efectos duplicados, tests frágiles | Reducer puro; efectos fuera |
| Context con objeto nuevo cada render | Todos los consumidores se re-renderizan | Contextos separados o value memoizado |
| Fetch sin `ok` | Un 500 se trata como éxito | `if (!respuesta.ok) throw` |
| Fetch sin abort | Carrera y estado de componente desmontado | `AbortController` + cleanup |
| `<a>` para rutas internas | Recarga completa | `<Link>` |
| Validar solo en cliente | Datos basura en el servidor | Validación doble |
| Un `useState` por campo en un form grande | Muchos renders | React Hook Form |
| Ocultar errores solo con color | Inaccesible | Texto + ARIA |

---

## 6. Práctica

Evoluciona el tablero de la Fase 2:

1. Migra el estado a `useReducer` + contexto.
2. Consume una API (puede ser `jsonplaceholder.typicode.com` o un JSON local) con carga/error/abort.
3. Añade rutas `/`, `/tareas`, `/tareas/:id`, `/nueva` y 404.
4. Crea el formulario de nueva tarea con React Hook Form + Zod.
5. Mantén la accesibilidad y la persistencia.

Criterios en [`practica/README.md`](practica/README.md).

---

## 7. Checklist de dominio

- [ ] Escribo un reducer puro y sé cuándo usarlo.
- [ ] Explico qué re-renderiza un cambio de contexto.
- [ ] Extraigo lógica a un custom hook.
- [ ] Manejo carga, error y éxito sin estados contradictorios.
- [ ] Aborto peticiones en el cleanup.
- [ ] Configuro rutas anidadas con `<Outlet />`.
- [ ] Uso `Link`, `useParams` y `useNavigate` correctamente.
- [ ] Valido un formulario con Zod y muestro errores accesibles.
- [ ] Sé por qué el servidor debe validar otra vez.

## 8. Recursos

- [react.dev · Managing state](https://react.dev/learn/managing-state)
- [react.dev · Reusing logic with custom hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)
- [React Router](https://reactrouter.com/)
- [React Hook Form](https://react-hook-form.com/)
- [Zod](https://zod.dev/)
- [MDN · AbortController](https://developer.mozilla.org/es/docs/Web/API/AbortController)
