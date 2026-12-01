# Fase 6 — Calidad, testing y estado global

> Objetivo: convertir el tablero en un proyecto que otra persona pueda mantener: lint y formato automáticos, tests con sentido, estado global elegido con criterio y TypeScript en los límites.

**Prerrequisito:** Fase 5 cerrada.
**Examen:** [`teoria/examen.html`](teoria/examen.html) · **Reto:** [`practica/README.md`](practica/README.md)

---

## 1. Calidad automatizada

### ESLint

Analiza patrones: variables sin usar, dependencias de hooks, imports, reglas de React. No es un formateador.

```js
// eslint.config.js (flat config)
import js from "@eslint/js";
import reactHooks from "eslint-plugin-react-hooks";

export default [
  js.configs.recommended,
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    plugins: { "react-hooks": reactHooks },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "no-unused-vars": "warn",
    },
  },
];
```

### Prettier

Impone formato: comillas, saltos, ancho de línea. Deja el formato a Prettier y desactiva en ESLint las reglas que se pisan (`eslint-config-prettier`).

### Biome

Alternativa todo-en-uno (lint + formato) escrita en Rust. Más rápida y simple de configurar; ecosistema de reglas menor que ESLint. No hay una respuesta única: elige y documenta.

### Husky + lint-staged

```json
{
  "lint-staged": {
    "*.{js,jsx,ts,tsx}": ["eslint --fix", "prettier --write"],
    "*.{css,md}": ["prettier --write"]
  }
}
```

El hook pre-commit evita commits rotos. La CI sigue siendo la red de seguridad: los hooks se pueden saltar.

---

## 2. Estrategia de testing

No todos los tests valen lo mismo. La pirámide clásica:

```
        E2E (pocos, flujos críticos)
      Integración (componentes + colaboradores)
    Unitarios (funciones puras, reducers, utils)
```

Para interfaces, muchos equipos usan el «trofeo»: más integración de componentes que unitarios de UI.

### Unitarios

- Funciones puras, reducers, formateadores, esquemas.
- Rápidos y deterministas.

### Integración con RTL

```jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

test("añade una tarea", async () => {
  const usuario = userEvent.setup();
  render(<App />);

  await usuario.type(screen.getByLabelText(/nueva tarea/i), "Estudiar");
  await usuario.click(screen.getByRole("button", { name: /añadir/i }));

  expect(screen.getByText("Estudiar")).toBeInTheDocument();
});
```

- Consulta por rol, label y texto: como el usuario.
- Evita clases CSS, `testId` y detalles internos.
- Prueba comportamiento, no implementación.
- Un test que se rompe con cualquier refactor no está probando lo importante.

### E2E

Playwright o Cypress para flujos que cruzan páginas, red y navegador real: login, checkout, creación + persistencia. Pocos y estables. Selectores accesibles, esperas por condición, datos aislados.

### Herramientas

- **Vitest**: rápido, integrado con Vite, API compatible con Jest.
- **Jest**: maduro, común en proyectos antiguos.
- **jsdom**: DOM simulado para tests de componentes.
- **Playwright/Cypress**: navegador real.

---

## 3. Estado global con criterio

Antes de elegir librería, clasifica el estado:

| Tipo | Ejemplo | Herramienta |
|---|---|---|
| Local | input, modal abierto | `useState` |
| Compartido de UI | filtro, tema | Context o store pequeño |
| Global de cliente | sesión, preferencias | Zustand / Redux Toolkit |
| Server state | lista de tareas de la API | TanStack Query / SWR |

### Zustand

```js
import { create } from "zustand";

export const useTareas = create((set) => ({
  tareas: [],
  agregar: (tarea) =>
    set((estado) => ({ tareas: [...estado.tareas, tarea] })),
  alternar: (id) =>
    set((estado) => ({
      tareas: estado.tareas.map((t) =>
        t.id === id ? { ...t, completada: !t.completada } : t,
      ),
    })),
}));

const tareas = useTareas((estado) => estado.tareas);
```

- Sin provider.
- Selectores para evitar re-renders innecesarios.
- Fácil de testear.

### Redux Toolkit

```js
import { createSlice } from "@reduxjs/toolkit";

const tareasSlice = createSlice({
  name: "tareas",
  initialState: [],
  reducers: {
    agregar(estado, accion) {
      estado.push(accion.payload); // Immer permite la mutación aparente
    },
    alternar(estado, accion) {
      const tarea = estado.find((t) => t.id === accion.payload);
      if (tarea) tarea.completada = !tarea.completada;
    },
  },
});
```

- Slices, DevTools, middleware, time-travel.
- Más estructura y ceremonia.
- Justificado en apps grandes, equipos y flujos complejos; excesivo para un contador.

**Regla:** no metas en el store global lo que solo usa un componente. El estado global es un coste de acoplamiento.

---

## 4. TypeScript en React

```tsx
type Tarea = {
  id: string;
  texto: string;
  completada: boolean;
};

type Props = {
  tareas: Tarea[];
  onAlternar: (id: string) => void;
};

export function ListaTareas({ tareas, onAlternar }: Props) {
  return (
    <ul>
      {tareas.map((tarea) => (
        <li key={tarea.id}>
          <input
            type="checkbox"
            checked={tarea.completada}
            onChange={() => onAlternar(tarea.id)}
          />
          {tarea.texto}
        </li>
      ))}
    </ul>
  );
}
```

- Tipa props, estado, retornos de hooks y respuestas de API.
- Usa `unknown` en los bordes y valida con Zod/type guards.
- Evita `any`; si no sabes el tipo, `unknown` + narrowing.
- Aprovecha `z.infer` para no duplicar tipos de formulario/API.
- Activa `strict` en `tsconfig`.

```ts
const esquema = z.object({ email: z.string().email() });
type Formulario = z.infer<typeof esquema>;
```

---

## 5. Errores comunes

| Error | Consecuencia |
|---|---|
| ESLint y Prettier peleando | Formato inestable, commits ruidosos |
| Tests acoplados a clases CSS | Refactors rompen tests sin bugs |
| Solo E2E | Suite lenta y frágil |
| Store global para todo | Acoplamiento y re-renders |
| Server state en Zustand sin caché | Reimplementas TanStack Query mal |
| `any` en respuestas de API | Errores en runtime |
| `tsconfig` sin strict | TypeScript decorativo |
| Tests sin assertions de comportamiento | Verde que no prueba nada |

---

## 6. Práctica

Sobre el tablero:

1. Configura ESLint + Prettier (o Biome) y un hook pre-commit.
2. Escribe tests de:
   - Reducer/acciones.
   - Formulario (éxito y error).
   - Filtros y contador.
   - Persistencia.
3. Añade un E2E de un flujo crítico.
4. Elige Zustand o Redux Toolkit para un estado global real y justifica.
5. Migra el proyecto a TypeScript con `strict`.

Criterios en [`practica/README.md`](practica/README.md).

---

## 7. Checklist de dominio

- [ ] Distingo lint de formato.
- [ ] Configuro un pre-commit útil.
- [ ] Escribo tests con RTL por rol/label.
- [ ] Evito tests acoplados a la implementación.
- [ ] Sé cuándo usar unitario, integración y E2E.
- [ ] Clasifico estado local, global y de servidor.
- [ ] Justifico Zustand vs Redux Toolkit.
- [ ] Tipa props, hooks y APIs sin `any`.
- [ ] Uso Zod para validar y derivar tipos.

## 8. Recursos

- [ESLint](https://eslint.org/docs/latest/)
- [Prettier](https://prettier.io/docs/)
- [Biome](https://biomejs.dev/)
- [Vitest](https://vitest.dev/)
- [Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Playwright](https://playwright.dev/)
- [Zustand](https://zustand.docs.pmnd.rs/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [React TypeScript](https://react.dev/learn/typescript)
