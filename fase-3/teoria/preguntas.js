window.CONFIG_EXAMEN = {
  fase: 3,
  titulo: "Conceptos intermedios",
  examenTitulo: "Examen de React intermedio",
  subtitulo:
    "Estado compartido, consumo de APIs, rutas y formularios con validación. El paso de las demos a las aplicaciones reales.",
  duracion: "25–35",
  umbralGlobal: 80,
  umbralArea: 70,
  claveMejor: "fase3.examen.mejor.v1",
  areas: [
    {
      id: "estado-global",
      nombre: "Estado compartido",
      descripcion: "useReducer, contexto y custom hooks.",
      color: "#7c3aed",
      suave: "#f1eafe",
    },
    {
      id: "datos",
      nombre: "Datos y APIs",
      descripcion: "fetch, errores, carreras y limpieza.",
      color: "#0e7490",
      suave: "#e0f7fa",
    },
    {
      id: "rutas",
      nombre: "Routing",
      descripcion: "React Router, params y layouts.",
      color: "#b45309",
      suave: "#fef3c7",
    },
    {
      id: "formularios",
      nombre: "Formularios",
      descripcion: "React Hook Form, Zod y accesibilidad.",
      color: "#be123c",
      suave: "#ffe4e6",
    },
  ],
};

window.BANCO_PREGUNTAS = [
  {
    id: "estado-01",
    area: "estado-global",
    nivel: "medio",
    pregunta: "¿Cuándo conviene `useReducer` frente a `useState`?",
    opciones: [
      "Siempre: `useReducer` es más rápido.",
      "Cuando hay varias transiciones relacionadas y conviene centralizar la lógica en un reducer puro.",
      "Solo cuando el estado es un string.",
      "Cuando quieres compartir estado entre componentes sin props.",
    ],
    correcta: 1,
    explicacion:
      "`useReducer` brilla con estados complejos: varias acciones, transiciones relacionadas y lógica que quieres probar aislada. Para un valor simple, `useState` es más directo. El reducer debe ser puro: mismo estado + acción → mismo resultado, sin efectos secundarios.",
    ref: {
      texto: "React · useReducer",
      url: "https://react.dev/reference/react/useReducer",
    },
  },
  {
    id: "estado-02",
    area: "estado-global",
    nivel: "medio",
    pregunta: "¿Qué problema resuelve principalmente `useContext`?",
    opciones: [
      "Evitar el prop drilling pasando un valor a un subárbol.",
      "Sustituir por completo a Redux o Zustand.",
      "Memorizar todos los componentes del árbol.",
      "Sincronizar el estado con el servidor automáticamente.",
    ],
    correcta: 0,
    explicacion:
      "Context permite que un ancestro provea un valor y que cualquier descendiente lo lea sin pasarlo por cada nivel. No es una librería de estado global ni optimiza renders por sí solo: si el valor del provider cambia, los consumidores se re-renderizan.",
    ref: {
      texto: "React · Passing data deeply with context",
      url: "https://react.dev/learn/passing-data-deeply-with-context",
    },
  },
  {
    id: "estado-03",
    area: "estado-global",
    nivel: "avanzado",
    pregunta:
      "Un componente usa `useContext(TemaContext)` y el provider cambia de valor. ¿Qué ocurre?",
    opciones: [
      "Nada: context solo se lee una vez.",
      "Todos los componentes que consumen ese contexto se vuelven a renderizar.",
      "Solo se re-renderiza el provider.",
      "React lanza un error si el valor es un objeto nuevo.",
    ],
    correcta: 1,
    explicacion:
      "El contexto compara el valor por referencia. Si el provider recibe un objeto nuevo en cada render, todos los consumidores se re-renderizan. Separa contextos por dominio o memoiza el valor si el rendimiento lo justifica; no lo hagas por reflejo.",
    ref: {
      texto: "React · useContext",
      url: "https://react.dev/reference/react/useContext",
    },
  },
  {
    id: "datos-01",
    area: "datos",
    nivel: "medio",
    pregunta: "`await fetch(\"/api/tareas\")` recibe un 500. ¿Qué ocurre?",
    opciones: [
      "La promesa se rechaza y salta el `catch`.",
      "La promesa se resuelve con `response.ok === false`; hay que lanzar el error manualmente.",
      "`fetch` devuelve `null`.",
      "`fetch` reintenta la petición automáticamente.",
    ],
    correcta: 1,
    explicacion:
      "`fetch` solo rechaza por fallos de red. Un 4xx o 5xx es una respuesta HTTP válida: la promesa se resuelve. Comprueba `response.ok` y lanza un error con el status antes de leer el JSON.",
    ref: {
      texto: "MDN · fetch",
      url: "https://developer.mozilla.org/es/docs/Web/API/fetch",
    },
  },
  {
    id: "datos-02",
    area: "datos",
    nivel: "avanzado",
    pregunta:
      "Haces fetch dentro de un efecto y el componente se desmonta antes de que llegue la respuesta. ¿Qué práctica evita actualizar estado de un componente desmontado?",
    opciones: [
      "Usar `setTimeout` de 1 segundo.",
      "Crear un `AbortController`, pasarlo a fetch y abortar en el cleanup.",
      "Guardar la respuesta en una variable global.",
      "Usar `useMemo` alrededor del fetch.",
    ],
    correcta: 1,
    explicacion:
      "El cleanup del efecto puede abortar la petición con `AbortController`. Además de evitar el `setState` tardío, cancela trabajo de red que ya no importa. Si no puedes abortar, usa una bandera `activo` y compruébala antes de setear.",
    ref: {
      texto: "React · Fetching data",
      url: "https://react.dev/learn/synchronizing-with-effects#fetching-data",
    },
  },
  {
    id: "datos-03",
    area: "datos",
    nivel: "medio",
    pregunta:
      "¿Cuál es un buen estado mínimo para una petición en React?",
    opciones: [
      "Solo `datos`.",
      "`datos`, `cargando` y `error`, con transiciones explícitas.",
      "Un único booleano `ok`.",
      "El objeto `Response` completo en el estado.",
    ],
    correcta: 1,
    explicacion:
      "Necesitas distinguir «todavía no hay datos» de «hay datos» y de «falló». Un estado `cargando` evita mostrar datos viejos como si fueran actuales; un `error` permite ofrecer reintento. Mantén el estado mínimo y deriva lo demás.",
    ref: {
      texto: "React · Managing state",
      url: "https://react.dev/learn/managing-state",
    },
  },
  {
    id: "rutas-01",
    area: "rutas",
    nivel: "base",
    pregunta:
      "En una SPA con React Router, ¿por qué se usa `<Link>` en lugar de `<a href>` para la navegación interna?",
    opciones: [
      "Porque `<a>` no funciona en React.",
      "Porque `<Link>` evita la recarga completa y actualiza la URL con el router.",
      "Porque `<Link>` descarga la página más rápido.",
      "Porque `<a>` no admite estilos.",
    ],
    correcta: 1,
    explicacion:
      "`<a href>` provoca una navegación del navegador y recarga la aplicación. `<Link>` intercepta el clic, actualiza el historial y renderiza la ruta sin perder el estado. Para enlaces externos, usa `<a>` normal.",
    ref: {
      texto: "React Router · Link",
      url: "https://reactrouter.com/api/components/Link",
    },
  },
  {
    id: "rutas-02",
    area: "rutas",
    nivel: "medio",
    pregunta:
      "La ruta es `/tareas/:id`. ¿Cómo obtienes el valor de `id` dentro del componente?",
    opciones: [
      "`useParams()`",
      "`useState()`",
      "`window.location.id`",
      "`props.id` siempre, sin configuración.",
    ],
    correcta: 0,
    explicacion:
      "`useParams()` devuelve los parámetros dinámicos de la ruta actual. Para navegar por código se usa `useNavigate()`; para leer query strings, `useSearchParams()`. No leas `window.location` directamente si el router ya gestiona la URL.",
    ref: {
      texto: "React Router · useParams",
      url: "https://reactrouter.com/api/hooks/useParams",
    },
  },
  {
    id: "rutas-03",
    area: "rutas",
    nivel: "avanzado",
    pregunta: "¿Para qué sirve `<Outlet />` en React Router?",
    opciones: [
      "Para renderizar la ruta hija dentro del layout del padre.",
      "Para redirigir al usuario a otra ruta.",
      "Para cargar datos del servidor.",
      "Para definir un enlace externo.",
    ],
    correcta: 0,
    explicacion:
      "Las rutas anidadas permiten compartir un layout: el padre renderiza cabecera/navegación y `<Outlet />` marca dónde aparece la hija. Es la base de layouts con sidebar, tabs o secciones.",
    ref: {
      texto: "React Router · Outlet",
      url: "https://reactrouter.com/api/components/Outlet",
    },
  },
  {
    id: "formularios-01",
    area: "formularios",
    nivel: "medio",
    pregunta: "¿Qué ventaja principal ofrece React Hook Form frente a controlar cada campo con `useState`?",
    opciones: [
      "Valida automáticamente contra el servidor.",
      "Reduce renders porque trabaja con inputs no controlados y suscripciones por campo.",
      "Sustituye a React.",
      "Elimina la necesidad de validar.",
    ],
    correcta: 1,
    explicacion:
      "React Hook Form registra los campos y suscribe solo los que cambian, evitando re-renderizar todo el formulario en cada tecla. Sigue siendo necesaria la validación y, por supuesto, la del servidor.",
    ref: {
      texto: "React Hook Form · Get started",
      url: "https://react-hook-form.com/get-started",
    },
  },
  {
    id: "formularios-02",
    area: "formularios",
    nivel: "avanzado",
    pregunta: "¿Qué hace `z.infer<typeof esquema>` en Zod?",
    opciones: [
      "Ejecuta la validación en tiempo de ejecución.",
      "Extrae el tipo TypeScript a partir del esquema, para no duplicar la forma.",
      "Convierte el esquema en un formulario HTML.",
      "Genera el resolver de React Hook Form automáticamente.",
    ],
    correcta: 1,
    explicacion:
      "Zod valida en runtime y, con `z.infer`, deriva el tipo estático del esquema. Así el formulario, la API y el tipo comparten una única definición. El resolver se conecta aparte con `zodResolver`.",
    ref: {
      texto: "Zod · Infer",
      url: "https://zod.dev/?id=inferring-types",
    },
  },
  {
    id: "formularios-03",
    area: "formularios",
    nivel: "medio",
    pregunta:
      "¿Cuál es la práctica correcta de validación en una aplicación real?",
    opciones: [
      "Validar solo en el cliente.",
      "Validar solo en el servidor.",
      "Validar en el cliente para dar feedback rápido y volver a validar en el servidor como fuente de verdad.",
      "Confiar en el atributo `required` del HTML.",
    ],
    correcta: 2,
    explicacion:
      "El cliente mejora la experiencia, pero cualquiera puede saltárselo. El servidor es la frontera de confianza y debe repetir la validación. Compartir el esquema (por ejemplo, con Zod) reduce la duplicación, no la elimina.",
    ref: {
      texto: "OWASP · Input validation",
      url: "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html",
    },
  },
];
