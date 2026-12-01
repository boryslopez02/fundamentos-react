window.CONFIG_EXAMEN = {
  fase: 6,
  titulo: "Calidad, testing y estado global",
  examenTitulo: "Examen de calidad y arquitectura",
  subtitulo:
    "Lint, formato, tests, estado global y TypeScript. Lo que separa un prototipo de un proyecto mantenible.",
  duracion: "25–35",
  umbralGlobal: 80,
  umbralArea: 70,
  claveMejor: "fase6.examen.mejor.v1",
  areas: [
    {
      id: "calidad",
      nombre: "Calidad",
      descripcion: "ESLint, Biome, Prettier y hooks.",
      color: "#0f766e",
      suave: "#ccfbf1",
    },
    {
      id: "testing",
      nombre: "Testing",
      descripcion: "Vitest, RTL, E2E y estrategia.",
      color: "#7c3aed",
      suave: "#f3e8ff",
    },
    {
      id: "estado",
      nombre: "Estado global",
      descripcion: "Zustand, Redux Toolkit y server state.",
      color: "#b45309",
      suave: "#fef3c7",
    },
    {
      id: "tipos",
      nombre: "TypeScript",
      descripcion: "Props, genéricos y seguridad de tipos.",
      color: "#1d4ed8",
      suave: "#dbeafe",
    },
  ],
};

window.BANCO_PREGUNTAS = [
  {
    id: "calidad-01",
    area: "calidad",
    nivel: "base",
    pregunta: "¿Qué diferencia hay entre ESLint y Prettier?",
    opciones: [
      "ESLint formatea y Prettier detecta errores.",
      "ESLint analiza reglas y calidad; Prettier formatea el código.",
      "Son exactamente lo mismo.",
      "Prettier solo funciona con TypeScript.",
    ],
    correcta: 1,
    explicacion:
      "ESLint detecta patrones problemáticos y puede autofix; Prettier impone un formato consistente. Mezclar reglas de formato en ESLint genera conflictos: deja el formato a Prettier y desactiva las reglas que se pisan.",
    ref: {
      texto: "Prettier · vs ESLint",
      url: "https://prettier.io/docs/integrating-with-linters",
    },
  },
  {
    id: "calidad-02",
    area: "calidad",
    nivel: "medio",
    pregunta: "¿Qué aporta Biome frente a la combinación ESLint + Prettier?",
    opciones: [
      "Una sola herramienta rápida para lint y formato, con configuración unificada.",
      "Reemplaza a React.",
      "Solo sirve para CSS.",
      "Elimina la necesidad de tests.",
    ],
    correcta: 0,
    explicacion:
      "Biome integra lint y formato en una herramienta escrita en Rust, con configuración única y velocidad. Su ecosistema de reglas es menor que el de ESLint, así que la elección depende del proyecto. No es un sustituto de tests.",
    ref: {
      texto: "Biome",
      url: "https://biomejs.dev/",
    },
  },
  {
    id: "calidad-03",
    area: "calidad",
    nivel: "medio",
    pregunta: "¿Para qué se usa Husky junto a lint-staged?",
    opciones: [
      "Para desplegar a producción.",
      "Para ejecutar lint/tests sobre los archivos staged antes de un commit.",
      "Para formatear el CSS del servidor.",
      "Para medir Core Web Vitals.",
    ],
    correcta: 1,
    explicacion:
      "Husky instala hooks de Git; lint-staged limita el trabajo a los archivos que vas a commitear. Así el commit falla pronto si algo no cumple. No sustituye a la CI: los hooks se pueden saltar y no todos commitean desde local.",
    ref: {
      texto: "Husky",
      url: "https://typicode.github.io/husky/",
    },
  },
  {
    id: "testing-01",
    area: "testing",
    nivel: "base",
    pregunta: "¿Qué caracteriza a un test de integración de componentes?",
    opciones: [
      "Renderiza un componente con sus colaboradores y comprueba comportamiento visible.",
      "Prueba una función pura aislada.",
      "Levanta el navegador y recorre toda la app.",
      "Solo compara snapshots del HTML.",
    ],
    correcta: 0,
    explicacion:
      "Un test de integración renderiza el componente (a menudo con provider/router) y simula interacciones de usuario. Es el punto dulce para componentes: más confianza que un unitario aislado y mucho más rápido que un E2E.",
    ref: {
      texto: "Testing Library · Guiding principles",
      url: "https://testing-library.com/docs/guiding-principles",
    },
  },
  {
    id: "testing-02",
    area: "testing",
    nivel: "medio",
    pregunta: "¿Qué consulta prioriza React Testing Library?",
    opciones: [
      "`container.querySelector('.btn-1')`",
      "`getByRole('button', { name: /guardar/i })`",
      "`getByTestId('btn')` siempre",
      "Buscar por clase CSS",
    ],
    correcta: 1,
    explicacion:
      "RTL invita a consultar como el usuario: roles, nombres accesibles y texto. Así el test resiste refactors de implementación y, de paso, valida accesibilidad. `testId` queda para casos sin semántica accesible.",
    ref: {
      texto: "RTL · Queries",
      url: "https://testing-library.com/docs/queries/about",
    },
  },
  {
    id: "testing-03",
    area: "testing",
    nivel: "avanzado",
    pregunta: "¿Cuándo aporta un test E2E con Playwright o Cypress?",
    opciones: [
      "Para cada función utilitaria.",
      "Para flujos críticos completos: login, compra, creación y persistencia entre páginas.",
      "Para comprobar estilos de un botón.",
      "Para reemplazar todos los tests unitarios.",
    ],
    correcta: 1,
    explicacion:
      "E2E es lento y más frágil: reserva pocos flujos de alto valor. La base son tests unitarios/integración rápidos; el E2E cubre lo que cruza páginas, red y navegador real. Evita duplicar cada caso en todas las capas.",
    ref: {
      texto: "Playwright · Best practices",
      url: "https://playwright.dev/docs/best-practices",
    },
  },
  {
    id: "estado-01",
    area: "estado",
    nivel: "medio",
    pregunta: "¿Qué caracteriza a Zustand?",
    opciones: [
      "Un store global pequeño con selectores, sin necesidad de provider.",
      "Un framework de renderizado SSR.",
      "Un reemplazo de React Router.",
      "Un sistema de estilos.",
    ],
    correcta: 0,
    explicacion:
      "Zustand crea stores con `create`, se consume con selectores y no exige envolver la app en un provider. Es ligero y directo. Sigue siendo estado de cliente: no lo uses para cachear respuestas del servidor sin más.",
    ref: {
      texto: "Zustand",
      url: "https://zustand.docs.pmnd.rs/getting-started/introduction",
    },
  },
  {
    id: "estado-02",
    area: "estado",
    nivel: "avanzado",
    pregunta: "¿Qué ventaja diferencial ofrece Redux Toolkit?",
    opciones: [
      "Es el único que funciona con React.",
      "Slices con Immer, DevTools y un ecosistema maduro para flujos complejos y depuración.",
      "Elimina la necesidad de selectores.",
      "Solo funciona en el servidor.",
    ],
    correcta: 1,
    explicacion:
      "RTK reduce el boilerplate histórico con `createSlice`, permite mutaciones aparentes gracias a Immer y ofrece DevTools/time-travel. Es una buena opción cuando el estado global es grande, auditables y con muchos equipos; para poco estado, puede ser excesivo.",
    ref: {
      texto: "Redux Toolkit",
      url: "https://redux-toolkit.js.org/",
    },
  },
  {
    id: "estado-03",
    area: "estado",
    nivel: "avanzado",
    pregunta:
      "¿Dónde debería vivir la respuesta de una API que se comparte entre pantallas?",
    opciones: [
      "En un `useState` de cada pantalla, duplicada.",
      "En una capa de server state (TanStack Query/SWR) o en un store bien diseñado, no en estado global a ciegas.",
      "En `localStorage` siempre.",
      "En una variable global mutable.",
    ],
    correcta: 1,
    explicacion:
      "El estado del servidor tiene caché, invalidación, reintentos y frescura: es un problema distinto del estado de UI. TanStack Query/SWR lo resuelven; un store global genérico obliga a reimplementarlo. No metas todo en el mismo cajón.",
    ref: {
      texto: "TanStack Query · Overview",
      url: "https://tanstack.com/query/latest/docs/framework/react/overview",
    },
  },
  {
    id: "tipos-01",
    area: "tipos",
    nivel: "base",
    pregunta: "¿Cuál es una diferencia práctica entre `type` e `interface` en TypeScript?",
    opciones: [
      "`interface` solo sirve para clases.",
      "`interface` se puede ampliar/declarar varias veces; `type` es más flexible para uniones y composiciones.",
      "`type` no admite objetos.",
      "Son idénticos en todos los casos.",
    ],
    correcta: 1,
    explicacion:
      "Para props y objetos, cualquiera funciona. `interface` permite declaration merging y extensión; `type` brilla con uniones, intersecciones y tipos mapeados. Elige una convención y sé consistente.",
    ref: {
      texto: "TypeScript · Type vs interface",
      url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#differences-between-type-aliases-and-interfaces",
    },
  },
  {
    id: "tipos-02",
    area: "tipos",
    nivel: "medio",
    pregunta:
      "¿Cómo tipas las props de un componente que recibe un array de tareas y un callback?",
    opciones: [
      "Con `any` para evitar errores.",
      "Con un tipo/interface explícito para las props y el tipo de la tarea.",
      "Con `Object`.",
      "Sin tipos; TypeScript lo infiere del JSX.",
    ],
    correcta: 1,
    explicacion:
      "Define `type Tarea = { id: string; texto: string; completada: boolean }` y `type Props = { tareas: Tarea[]; onAlternar: (id: string) => void }`. Así el compilador detecta errores en el límite del componente. `any` desactiva la red de seguridad.",
    ref: {
      texto: "React TypeScript · Props",
      url: "https://react.dev/learn/typescript#typing-component-props",
    },
  },
  {
    id: "tipos-03",
    area: "tipos",
    nivel: "avanzado",
    pregunta: "¿Por qué preferir `unknown` a `any` al recibir datos externos?",
    opciones: [
      "Porque `unknown` es más rápido.",
      "Porque obliga a comprobar/estrechar el tipo antes de usarlo, mientras `any` desactiva el chequeo.",
      "Porque `any` no existe en TypeScript.",
      "Porque `unknown` solo acepta strings.",
    ],
    correcta: 1,
    explicacion:
      "Una respuesta de API es datos no confiables. `unknown` te obliga a validar (Zod, type guards) antes de acceder a propiedades. `any` propaga la inseguridad por todo el código. En los bordes del sistema, valida en runtime.",
    ref: {
      texto: "TypeScript · unknown",
      url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html#the-unknown-type",
    },
  },
];
