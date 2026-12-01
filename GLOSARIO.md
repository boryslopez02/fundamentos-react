# Glosario completo — Roadmap React 2026

> Referencia rápida de los conceptos de las 8 fases. No sustituye a las clases: sirve para buscar, repasar y comprobar que sabes explicar un término en una frase.

**Cómo usarlo**

1. Busca el término (Ctrl+F).
2. Lee la definición y, si no la entiendes, abre la clase de la fase.
3. Haz el examen de esa fase en modo estudio.
4. Vuelve al glosario y explica el término en voz alta sin mirar.

**Clases:** [`ROADMAP.md`](ROADMAP.md) · **Exámenes:** [`examenes.html`](examenes.html)

---

## Índice

- [Fase 1 — Prerrequisitos de la Web](#fase-1--prerrequisitos-de-la-web)
- [Fase 2 — Fundamentos de React](#fase-2--fundamentos-de-react)
- [Fase 3 — Conceptos intermedios](#fase-3--conceptos-intermedios)
- [Fase 4 — Estilizado y UI](#fase-4--estilizado-y-ui)
- [Fase 5 — Rendimiento](#fase-5--rendimiento)
- [Fase 6 — Calidad, testing y estado](#fase-6--calidad-testing-y-estado)
- [Fase 7 — Renderizado y frameworks](#fase-7--renderizado-y-frameworks)
- [Fase 8 — Ecosistema avanzado](#fase-8--ecosistema-avanzado)
- [Tablas de decisión](#tablas-de-decisión)
- [Documentación oficial](#documentación-oficial)

---

## Fase 1 — Prerrequisitos de la Web

Clase: [`fase-1/README.md`](fase-1/README.md) · Examen: [`fase-1/teoria/examen.html`](fase-1/teoria/examen.html)

### HTML y accesibilidad

| Término | Definición |
|---|---|
| **HTML** | Lenguaje de marcado que estructura el contenido de la web. |
| **DOCTYPE** | Declaración inicial que activa el modo estándar del navegador; sin ella puede aparecer «quirks mode». |
| **HTML semántico** | Usar el elemento que describe el contenido (`nav`, `main`, `article`) en lugar de `div` para todo. |
| **Landmark** | Región de la página con significado para tecnologías de asistencia: `header`, `nav`, `main`, `footer`, `aside`. |
| **Jerarquía de encabezados** | Orden `h1 → h2 → h3` sin saltos; construye el índice que usan los lectores de pantalla. |
| **Texto alternativo (`alt`)** | Descripción de una imagen informativa. En una imagen decorativa se usa `alt=""` para que se ignore. |
| **`label` + `for`** | Asocia una etiqueta visible con un control mediante el `id` del control; mejora clic, foco y nombre accesible. |
| **`fieldset` + `legend`** | Agrupan controles relacionados (por ejemplo, radios) y dan un nombre accesible al grupo. |
| **Meta viewport** | `width=device-width, initial-scale=1` evita que el móvil simule un viewport de escritorio. |
| **ARIA** | Atributos que completan la semántica cuando el HTML nativo no alcanza. Primera regla: no usar ARIA si el HTML nativo sirve. |
| **Skip link** | Enlace «Saltar al contenido» que permite evitar la navegación repetida con teclado. |
| **Validación nativa** | Validación del navegador con `type`, `required`, `pattern`, etc. Mejora la UX, pero no sustituye la del servidor. |

### CSS

| Término | Definición |
|---|---|
| **Box model** | Modelo de caja: contenido, padding, borde y margen. |
| **`box-sizing`** | `content-box` suma padding/borde al width; `border-box` los incluye dentro del width declarado. |
| **Especificidad** | Peso de un selector (IDs, clases/atributos/pseudoclases, elementos) para resolver conflictos. |
| **Cascada** | Orden de aplicación de estilos: origen, especificidad, orden de aparición. |
| **Flexbox** | Layout unidimensional para distribuir elementos en fila o columna. |
| **Grid** | Layout bidimensional con filas y columnas; `auto-fit` + `minmax` permite cuadrículas responsivas. |
| **`position`** | `relative`, `absolute`, `fixed`, `sticky`. `absolute` se ancla al ancestro posicionado más cercano. |
| **`rem` / `em`** | `rem` es relativo al font-size de la raíz; `em` al del elemento actual. |
| **Media query** | Regla condicional por ancho, orientación, preferencias del usuario, etc. |
| **Mobile-first** | Estilos base para móvil y mejoras con `min-width`; evita sobreescribir de escritorio a móvil. |
| **Custom properties** | Variables CSS (`--color`) que se heredan y se pueden cambiar por tema o contenedor. |
| **`:focus-visible`** | Aplica estilos de foco cuando el foco llega por teclado, sin castigar el clic de ratón. |
| **`clamp()`** | Limita un valor fluido entre mínimo, preferido y máximo. |
| **`prefers-reduced-motion`** | Preferencia del usuario para reducir animaciones; hay que respetarla. |
| **Container queries** | Estilos que dependen del tamaño de un contenedor, no del viewport. |

### JavaScript

| Término | Definición |
|---|---|
| **Scope** | Ámbito donde vive una variable: global, función o bloque. |
| **Hoisting** | Las declaraciones se elevan al inicio de su ámbito; `var` se inicializa como `undefined`, `let`/`const` quedan en TDZ. |
| **TDZ** | Zona temporal muerta: usar una variable `let`/`const` antes de declararla lanza `ReferenceError`. |
| **Closure** | Función que recuerda el ámbito donde fue creada aunque se ejecute después. |
| **`this`** | Valor de contexto de ejecución. Las arrow functions lo heredan; las funciones normales lo reciben según cómo se llamen. |
| **Coerción** | Conversión implícita de tipos (`"5" - 2` → 3, `"5" + 2` → "52"). |
| **`==` vs `===`** | `==` coacciona tipos; `===` exige tipo y valor. Usa `===` salvo casos justificados. |
| **`map` / `filter` / `reduce`** | Transformar, filtrar y acumular arrays sin mutarlos. |
| **Spread / rest** | `...` expande (spread) o agrupa (rest). En objetos/arrays crea copias superficiales. |
| **Destructuring** | Extraer valores de arrays/objetos a variables, con renombrado y valores por defecto. |
| **Optional chaining (`?.`)** | Accede a propiedades sin lanzar si el valor es `null`/`undefined`. |
| **Nullish coalescing (`??`)** | Devuelve el lado derecho solo si el izquierdo es `null`/`undefined` (no si es `0` o `""`). |
| **Event loop** | Modelo que ejecuta el stack, luego microtareas (promesas) y luego macrotareas (timers). |
| **Microtarea / macrotarea** | Promesas y `queueMicrotask` van antes que `setTimeout`/eventos en el siguiente turno. |
| **Promise** | Objeto que representa un valor futuro: `pending`, `fulfilled` o `rejected`. |
| **`async` / `await`** | Azúcar sobre promesas; una función `async` siempre devuelve una promesa. |
| **`fetch`** | API de red. Solo rechaza en fallos de red; 4xx/5xx se resuelven y hay que comprobar `response.ok`. |
| **DOM** | Representación en memoria del documento; React lo actualiza por ti. |
| **Delegación de eventos** | Escuchar en un ancestro y usar `event.target` para detectar el origen. |
| **Módulos** | `import`/`export`; `<script type="module">` es estricto y diferido por defecto. |
| **`localStorage`** | Almacenamiento clave-valor persistente del navegador; solo strings y sincrónico. |
| **XSS** | Inyección de script a través de datos no confiables; `textContent` evita interpretar HTML. |

**Debes poder explicar:** box model, especificidad, closure, event loop, `event.target` vs `currentTarget`, por qué `textContent` evita XSS.

---

## Fase 2 — Fundamentos de React

Clase: [`fase-2/README.md`](fase-2/README.md) · Examen: [`fase-2/teoria/examen.html`](fase-2/teoria/examen.html)

| Término | Definición |
|---|---|
| **React** | Librería para construir interfaces declarativas a partir de estado y componentes. |
| **SPA** | Single Page Application: una sola carga de HTML y navegación gestionada en el cliente. |
| **Vite** | Servidor de desarrollo y bundler rápido; transforma JSX y ofrece HMR. |
| **Create React App (CRA)** | Generador histórico de proyectos React; hoy desaconsejado frente a Vite. |
| **Webpack** | Bundler clásico muy configurable; habitual en proyectos antiguos. |
| **JSX** | Sintaxis que se compila a llamadas que crean elementos de React; no es HTML ni un string. |
| **Componente** | Función que devuelve JSX. Su nombre empieza con mayúscula. |
| **Props** | Datos de entrada de un componente; son de solo lectura y fluyen del padre al hijo. |
| **`children`** | Prop especial con el contenido entre las etiquetas de un componente; base de la composición. |
| **Estado (`state`)** | Datos internos de un componente que, al cambiar, provocan un nuevo render. |
| **`useState`** | Hook que devuelve `[valor, setter]`; el setter programa un render. |
| **Evento sintético** | Objeto de evento normalizado por React; sigue la API del DOM y se usa con `onClick`, `onChange`, etc. |
| **Input controlado** | Input cuyo valor vive en el estado (`value` + `onChange`); React es la fuente de verdad. |
| **Hook** | Función `use…` que añade estado, efectos u otra capacidad a un componente. |
| **Reglas de hooks** | Llamar hooks solo en el nivel superior de componentes/custom hooks, nunca en condiciones o bucles. |
| **`useEffect`** | Hook para sincronizar con sistemas externos (red, timers, suscripciones, DOM). |
| **Array de dependencias** | Lista de valores reactivos que decide cuándo se vuelve a ejecutar un efecto. |
| **Cleanup** | Función que devuelve un efecto para cancelar timers, listeners o peticiones. |
| **StrictMode** | Modo de desarrollo que monta/desmonta efectos dos veces para detectar limpiezas incorrectas. |
| **Reconciliación** | Algoritmo con el que React compara el árbol nuevo con el anterior y actualiza el DOM. |
| **`key`** | Identificador estable de un elemento en una lista para conservar estado y foco al reordenar. |
| **Levantar estado** | Mover el estado al ancestro común cuando varios componentes lo necesitan. |
| **Estado derivado** | Valor calculado a partir de props/estado; no se duplica en otro `useState`. |
| **Renderizado condicional** | Mostrar UI según una condición con ternario, `&&` o variables. |
| **Fragment** | `<>...</>` agrupa elementos sin añadir un nodo extra al DOM. |
| **Fast Refresh** | Recarga de módulos de Vite/React que conserva el estado al editar componentes. |

**Debes poder explicar:** UI = f(estado), props vs estado, por qué dos `setCount(count+1)` suman 1, dependencias de `useEffect`, `key` estable.

> **Nota sobre «BitJS»:** no es una herramienta estándar del ecosistema React. Si lo viste en un roadmap, probablemente se refería a Vite, Bun o Bit (Bit.dev). Este repositorio cubre Vite aquí y Bun en la Fase 8.

---

## Fase 3 — Conceptos intermedios

Clase: [`fase-3/README.md`](fase-3/README.md) · Examen: [`fase-3/teoria/examen.html`](fase-3/teoria/examen.html)

| Término | Definición |
|---|---|
| **`useReducer`** | Hook que gestiona estado con un reducer y `dispatch`; útil para transiciones complejas. |
| **Reducer** | Función pura `(estado, acción) => nuevoEstado`; no hace efectos secundarios. |
| **`dispatch` / acción** | `dispatch` envía una acción (`{ type, payload }`) al reducer. |
| **Context** | Mecanismo para compartir un valor con un subárbol sin pasar props por cada nivel. |
| **Provider** | Componente que provee el valor de un contexto a sus descendientes. |
| **Prop drilling** | Pasar props por muchos niveles intermedios que no las usan. |
| **Custom hook** | Función `use…` que encapsula lógica reutilizable con otros hooks. |
| **`AbortController`** | Permite cancelar una petición `fetch`; se usa en el cleanup del efecto. |
| **Race condition** | Respuestas que llegan en orden distinto al esperado; hay que abortar o ignorar las obsoletas. |
| **React Router** | Librería de rutas para SPA: `BrowserRouter`, `Routes`, `Route`, `Link`. |
| **Ruta anidada / `Outlet`** | Layout padre que renderiza rutas hijas en el punto marcado por `<Outlet />`. |
| **Parámetro dinámico** | Segmento de URL como `/tareas/:id`; se lee con `useParams`. |
| **`useNavigate`** | Hook para navegar por código. |
| **React Hook Form** | Librería de formularios con registro de campos y menos renders. |
| **Zod** | Librería de validación de esquemas en runtime; `z.infer` deriva el tipo. |
| **Resolver** | Adaptador que conecta un esquema (Zod) con React Hook Form. |
| **Validación cliente/servidor** | El cliente da feedback; el servidor es la frontera de confianza y valida otra vez. |

**Debes poder explicar:** cuándo usar reducer, qué re-renderiza un contexto, cómo evitar carreras con `AbortController`, validación doble.

---

## Fase 4 — Estilizado y UI

Clase: [`fase-4/README.md`](fase-4/README.md) · Examen: [`fase-4/teoria/examen.html`](fase-4/teoria/examen.html)

| Término | Definición |
|---|---|
| **CSS Modules** | Archivos `*.module.css` con clases locales hasheadas; evitan colisiones globales. |
| **`composes`** | Reutiliza una clase local dentro de otra en CSS Modules. |
| **Tailwind CSS** | Framework utility-first: compones estilos con clases atómicas. |
| **Utility-first** | Diseñar con utilidades pequeñas en el markup en lugar de hojas por componente. |
| **CSS-in-JS** | Estilos escritos en JavaScript, a menudo con runtime (Styled Components) o en build (zero-runtime). |
| **Styled Components** | Librería de CSS-in-JS basada en template literals y props. |
| **Design system** | Conjunto de tokens, componentes, reglas y documentación que da coherencia al producto. |
| **Design tokens** | Valores semánticos de color, espaciado, tipografía, radios y sombras. |
| **shadcn/ui** | Componentes que copias a tu repo, construidos sobre Radix y Tailwind; tú los posees. |
| **Radix UI** | Primitivas headless accesibles (diálogo, menú, tabs) sin estilos. |
| **Headless UI** | Componentes sin diseño visual que resuelven comportamiento y accesibilidad. |
| **MUI** | Material UI: sistema completo de componentes y temas. |
| **Chakra UI** | Librería de componentes con API de estilo y theming. |
| **Theming** | Cambiar tokens/valores para adaptar la UI a marca o modo claro/oscuro. |
| **Focus trap** | Mantener el foco dentro de un modal mientras está abierto. |
| **Contraste** | Diferencia de luminancia entre texto y fondo; AA pide 4.5:1 en texto normal. |

**Debes poder explicar:** CSS Modules vs Tailwind, por qué las clases dinámicas de Tailwind fallan, primitiva headless vs librería completa, foco en modales.

---

## Fase 5 — Rendimiento

Clase: [`fase-5/README.md`](fase-5/README.md) · Examen: [`fase-5/teoria/examen.html`](fase-5/teoria/examen.html)

| Término | Definición |
|---|---|
| **Render** | React ejecuta la función y calcula el árbol de elementos. No implica tocar el DOM. |
| **Commit** | Fase en la que React aplica los cambios necesarios al DOM. |
| **Memoización** | Cachear un valor o función para no recalcularlo si sus dependencias no cambian. |
| **`useMemo`** | Cachea un valor calculado; útil para cálculos caros o referencias estables. |
| **`useCallback`** | Cachea la identidad de una función; útil para props de `memo` o dependencias. |
| **`React.memo`** | Evita re-render si las props son iguales superficialmente. |
| **Igualdad referencial** | Dos objetos/funciones son iguales solo si apuntan a la misma referencia. |
| **React Compiler** | Optimizador de build que inserta memoización automática cuando puede demostrarla. |
| **`React.lazy`** | Carga un componente bajo demanda con `import()` dinámico. |
| **`Suspense`** | Muestra un fallback mientras se carga un componente o datos. |
| **Code splitting** | Dividir el bundle en chunks que se cargan cuando se necesitan. |
| **Bundle** | Archivo(s) de JavaScript que el navegador descarga y ejecuta. |
| **Tree shaking** | Eliminar código no usado del bundle final. |
| **Profiler** | Herramienta de React DevTools para ver qué renderiza y cuánto tarda. |
| **LCP / INP / CLS** | Core Web Vitals: pintado del elemento principal, respuesta a interacciones y desplazamiento. |

**Debes poder explicar:** render vs commit, cuándo `useMemo`/`useCallback` aportan, qué hace el compilador, cuándo dividir el bundle.

---

## Fase 6 — Calidad, testing y estado

Clase: [`fase-6/README.md`](fase-6/README.md) · Examen: [`fase-6/teoria/examen.html`](fase-6/teoria/examen.html)

| Término | Definición |
|---|---|
| **ESLint** | Analizador estático de reglas de código; detecta errores y patrones. |
| **Prettier** | Formateador de código; impone un estilo consistente. |
| **Biome** | Herramienta todo-en-uno de lint y formato escrita en Rust. |
| **Husky** | Instala hooks de Git (pre-commit, pre-push). |
| **lint-staged** | Ejecuta lint/tests solo sobre los archivos staged. |
| **Test unitario** | Prueba una unidad aislada (función, reducer, utilidad). |
| **Test de integración** | Prueba un componente con sus colaboradores y comportamiento visible. |
| **E2E** | Prueba de extremo a extremo en navegador real, recorriendo flujos completos. |
| **Vitest** | Runner de tests rápido integrado con Vite. |
| **Jest** | Runner de tests maduro y muy usado. |
| **React Testing Library** | Utilidades para probar componentes como el usuario (roles, labels, texto). |
| **Playwright / Cypress** | Herramientas de E2E en navegador. |
| **Cobertura** | Porcentaje de código ejecutado por los tests; no mide calidad por sí sola. |
| **Zustand** | Store global ligero con selectores y sin provider. |
| **Redux Toolkit** | Toolkit oficial de Redux con slices, Immer, DevTools y middleware. |
| **Slice** | Conjunto de estado y reducers de un dominio en Redux Toolkit. |
| **Selector** | Función que lee una parte del estado; evita re-renders si el valor no cambia. |
| **Server state** | Datos que viven en el servidor y se cachean en el cliente (TanStack Query/SWR). |
| **TypeScript** | Superset de JavaScript con tipos estáticos. |
| **TSX** | Extensión de TypeScript con JSX; se usa para componentes tipados. |
| **Genéricos** | Tipos parametrizados (`Resultado<T>`) que preservan información. |
| **`unknown` vs `any`** | `unknown` obliga a estrechar el tipo; `any` desactiva la comprobación. |
| **`strict`** | Modo de TypeScript que activa comprobaciones estrictas. |

**Debes poder explicar:** lint vs formato, pirámide de tests, RTL por roles, Zustand vs RTK, estado de servidor, `unknown` vs `any`.

---

## Fase 7 — Renderizado y frameworks

Clase: [`fase-7/README.md`](fase-7/README.md) · Examen: [`fase-7/teoria/examen.html`](fase-7/teoria/examen.html)

| Término | Definición |
|---|---|
| **CSR** | Client-Side Rendering: el navegador ejecuta JS y monta la UI. |
| **SSR** | Server-Side Rendering: el servidor genera HTML por request. |
| **SSG** | Static Site Generation: HTML generado en build y servido desde CDN. |
| **ISR** | Incremental Static Regeneration: revalidar páginas estáticas sin rebuild completo. |
| **Hidratación** | Adjuntar React a HTML ya renderizado para hacerlo interactivo. |
| **Hydration mismatch** | El HTML del servidor no coincide con el del cliente; React advierte y puede re-renderizar. |
| **SEO** | Optimización para buscadores: HTML con contenido, metadatos, semántica, rendimiento. |
| **TTFB** | Time To First Byte: tiempo hasta el primer byte de respuesta. |
| **Streaming SSR** | Enviar HTML por partes y completar zonas lentas con Suspense. |
| **RSC** | React Server Components: componentes que se ejecutan solo en el servidor y no envían su código al cliente. |
| **Next.js** | Framework full-stack de React con App Router, SSR/SSG/ISR y RSC. |
| **App Router** | Enrutador de Next.js basado en carpetas, layouts y Server Components. |
| **Remix** | Framework centrado en loaders/actions y estándares web; hoy integrado en React Router. |
| **TanStack Start** | Framework full-stack type-safe sobre TanStack Router. |
| **Astro** | Framework de contenido con HTML estático e islas interactivas. |
| **Islas** | Componentes interactivos hidratados de forma independiente dentro de una página estática. |
| **Edge runtime** | Ejecución distribuida cerca del usuario, con limitaciones de APIs. |

**Debes poder explicar:** CSR/SSR/SSG, hidratación y mismatch, RSC vs Client Component, cuándo elegir Astro o Next.

---

## Fase 8 — Ecosistema avanzado

Clase: [`fase-8/README.md`](fase-8/README.md) · Examen: [`fase-8/teoria/examen.html`](fase-8/teoria/examen.html)

| Término | Definición |
|---|---|
| **Framer Motion / Motion** | Librería declarativa de animaciones para React: variantes, gestos, layout y `AnimatePresence`. |
| **React Spring** | Animaciones basadas en física de muelles con hooks. |
| **GSAP** | Librería de animación imperativa con timelines y plugins de alto control. |
| **React Three Fiber** | Renderer de Three.js para React; escenas 3D declarativas con JSX. |
| **Three.js** | Librería de 3D para web (escenas, cámaras, materiales). |
| **React Babylon** | Integración de Babylon.js con React. |
| **TanStack Table** | Tabla headless: lógica de sorting/filtros/paginación sin UI impuesta. |
| **AG Grid** | Cuadrícula completa con funciones avanzadas y enterprise. |
| **Virtualización** | Renderizar solo las filas visibles para manejar listas enormes. |
| **React Virtual / TanStack Virtual** | Hooks de virtualización para listas y grids; renderizan solo lo visible. |
| **i18n** | Internacionalización: adaptar textos, formatos, fechas y dirección al locale. |
| **i18next** | Librería de traducciones con namespaces, interpolación y plurales. |
| **React Intl / FormatJS** | Mensajes ICU y formateo de fechas/números para React. |
| **`Intl`** | API nativa para formatear fechas, números, monedas y plurales por locale. |
| **Node.js** | Runtime de JavaScript en servidor, ecosistema maduro y LTS. |
| **Bun** | Runtime rápido todo-en-uno: ejecución, bundler, test y gestor de paquetes. |
| **Deno** | Runtime con permisos explícitos, TypeScript y APIs web. |
| **Fresh** | Framework de Deno con islas y renderizado en servidor. |
| **React Native** | Framework para apps nativas iOS/Android con React y componentes nativos. |
| **Expo** | Tooling y servicios para React Native: development builds, EAS, módulos. |
| **Electron** | Apps de escritorio con Chromium + Node empaquetados. |
| **Tauri** | Apps de escritorio con webview del sistema y núcleo Rust; binarios más ligeros. |

**Debes poder explicar:** Motion vs CSS, R3F vs Three.js, TanStack Table vs AG Grid, i18next vs Intl, React Native vs React DOM, Electron vs Tauri.

---

## Tablas de decisión

### Estado

| Necesidad | Herramienta |
|---|---|
| Un componente | `useState` |
| Varias transiciones relacionadas | `useReducer` |
| Compartir en un subárbol | Context |
| Estado global de cliente | Zustand / Redux Toolkit |
| Datos del servidor con caché | TanStack Query / SWR |

### Estilos

| Necesidad | Herramienta |
|---|---|
| Componentes acotados | CSS Modules |
| Utilidades y tokens | Tailwind |
| Estilos dinámicos por props | CSS-in-JS / zero-runtime |
| Base accesible sin diseño | Radix / Headless UI |
| Componentes completos | shadcn/ui, MUI, Chakra |

### Renderizado

| Producto | Estrategia |
|---|---|
| Panel interno | CSR / SPA |
| Blog, docs, landing | SSG |
| E-commerce con stock | SSR/ISR + SSG por página |
| Contenido con poca interacción | Astro |
| App full-stack con RSC | Next.js |

### Testing

| Nivel | Herramienta |
|---|---|
| Funciones/reducers | Vitest / Jest |
| Componentes | Vitest + RTL |
| Flujos completos | Playwright / Cypress |
| Accesibilidad | jest-axe / Lighthouse |

### Plataforma

| Necesidad | Opción |
|---|---|
| Web responsive | React + Vite / Next |
| App móvil nativa | React Native + Expo |
| Escritorio instalable | Tauri / Electron |
| Contenido estático | Astro |

---

## Documentación oficial

- [react.dev](https://react.dev/learn)
- [MDN Web Docs](https://developer.mozilla.org/es/)
- [Vite](https://vite.dev/guide/)
- [React Router](https://reactrouter.com/)
- [React Hook Form](https://react-hook-form.com/)
- [Zod](https://zod.dev/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/docs)
- [Radix UI](https://www.radix-ui.com/primitives)
- [Vitest](https://vitest.dev/)
- [Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Playwright](https://playwright.dev/)
- [Zustand](https://zustand.docs.pmnd.rs/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Next.js](https://nextjs.org/docs)
- [Astro](https://docs.astro.build/)
- [React Native](https://reactnative.dev/docs/getting-started)
- [Expo](https://docs.expo.dev/)
- [Tauri](https://v2.tauri.app/)

---

## La prueba final

Si puedes explicar estos 10 sin mirar, tienes una base sólida:

1. Diferencia entre `content-box` y `border-box`.
2. Qué es una closure y por qué conserva estado.
3. Orden del event loop con promesa y `setTimeout`.
4. Por qué `key` no debe ser el índice al reordenar.
5. Por qué dos `setState` con el mismo valor suman una vez.
6. Qué hace el array de dependencias de `useEffect`.
7. Cuándo `useMemo`/`useCallback` ayudan y cuándo estorban.
8. Diferencia entre CSR, SSR y SSG.
9. Qué es la hidratación y un mismatch.
10. Por qué el servidor debe validar aunque el cliente valide.
