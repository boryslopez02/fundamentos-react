window.CONFIG_EXAMEN = {
  fase: 2,
  titulo: "Fundamentos de React",
  examenTitulo: "Examen de fundamentos de React",
  subtitulo:
    "JSX, componentes, props, estado, eventos y hooks básicos. La base sobre la que se construye todo lo demás.",
  duracion: "25–35",
  umbralGlobal: 80,
  umbralArea: 70,
  claveMejor: "fase2.examen.mejor.v1",
  areas: [
    {
      id: "jsx",
      nombre: "JSX",
      descripcion: "Sintaxis, atributos y listas.",
      color: "#c2410c",
      suave: "#fff0e7",
    },
    {
      id: "componentes",
      nombre: "Componentes",
      descripcion: "Props, composición y fragmentos.",
      color: "#1d4ed8",
      suave: "#e8efff",
    },
    {
      id: "estado",
      nombre: "Estado",
      descripcion: "useState, eventos y formularios.",
      color: "#8a6d00",
      suave: "#fff8d9",
    },
    {
      id: "hooks",
      nombre: "Hooks",
      descripcion: "Reglas, efectos y limpieza.",
      color: "#0f7b4f",
      suave: "#e7f6ee",
    },
  ],
};

window.BANCO_PREGUNTAS = [
  {
    id: "jsx-01",
    area: "jsx",
    nivel: "base",
    pregunta: "¿Qué es JSX?",
    opciones: [
      "Un lenguaje nuevo que el navegador ejecuta directamente.",
      "Una sintaxis que se compila a llamadas que crean elementos de React.",
      "Una plantilla HTML que React inyecta con `innerHTML`.",
      "Un preprocesador de CSS para componentes.",
    ],
    correcta: 1,
    explicacion:
      "JSX no llega al navegador tal cual: Babel o SWC lo transforman en llamadas como `jsx(\"h1\", ...)` o `React.createElement`. El navegador solo ejecuta JavaScript normal.",
    ref: {
      texto: "React · Writing markup with JSX",
      url: "https://react.dev/learn/writing-markup-with-jsx",
    },
  },
  {
    id: "jsx-02",
    area: "jsx",
    nivel: "base",
    pregunta: "¿Cuál es la forma correcta de asociar un label en JSX?",
    opciones: [
      '`<label for="email">Correo</label>`',
      '`<label htmlFor="email">Correo</label>`',
      '`<label className="email">Correo</label>`',
      '`<label aria-for="email">Correo</label>`',
    ],
    correcta: 1,
    explicacion:
      "JSX usa los nombres de propiedad del DOM: `htmlFor` en lugar de `for` y `className` en lugar de `class`. `htmlFor` se renderiza como el atributo `for` del HTML.",
    ref: {
      texto: "React · JSX in depth",
      url: "https://react.dev/learn/writing-markup-with-jsx",
    },
  },
  {
    id: "jsx-03",
    area: "jsx",
    nivel: "medio",
    pregunta:
      "Renderizas una lista que puede reordenarse. ¿Qué valor conviene usar como `key`?",
    opciones: [
      "El índice del array.",
      "`Math.random()` para que sea único.",
      "Un identificador estable del dato, como su id.",
      "El texto visible del elemento.",
    ],
    correcta: 2,
    explicacion:
      "React usa `key` para identificar cada elemento entre renders. Un id estable conserva el estado y el foco al reordenar. El índice puede asociar el estado al elemento equivocado; `Math.random()` fuerza remontajes.",
    ref: {
      texto: "React · Rendering lists",
      url: "https://react.dev/learn/rendering-lists",
    },
  },
  {
    id: "comp-01",
    area: "componentes",
    nivel: "base",
    pregunta: "¿Por qué `<miComponente />` no se interpreta como un componente?",
    opciones: [
      "Porque los componentes deben empezar con mayúscula.",
      "Porque solo se pueden usar componentes de clase.",
      "Porque falta exportarlo por defecto.",
      "Porque JSX no admite componentes personalizados.",
    ],
    correcta: 0,
    explicacion:
      "JSX distingue etiquetas HTML de componentes por la primera letra: `<div>` es un tag del DOM y `<MiComponente />` es una referencia a una función. La mayúscula inicial es obligatoria.",
    ref: {
      texto: "React · Your first component",
      url: "https://react.dev/learn/your-first-component",
    },
  },
  {
    id: "comp-02",
    area: "componentes",
    nivel: "medio",
    pregunta:
      "Un componente hijo intenta modificar `props.nombre`. ¿Cuál es la respuesta correcta?",
    opciones: [
      "Es válido si el hijo vuelve a renderizar.",
      "Los props son de solo lectura; el hijo debe pedir el cambio al padre mediante una función.",
      "React actualiza el padre automáticamente.",
      "Solo se puede mutar si el prop es un objeto.",
    ],
    correcta: 1,
    explicacion:
      "El flujo de datos es unidireccional: el padre posee el dato y lo pasa; el hijo lo lee. Para cambiarlo, el padre le pasa un callback. Mutar props rompe el modelo mental y produce errores difíciles de rastrear.",
    ref: {
      texto: "React · Passing props to a component",
      url: "https://react.dev/learn/passing-props-to-a-component",
    },
  },
  {
    id: "comp-03",
    area: "componentes",
    nivel: "base",
    pregunta:
      "¿Qué prop recibe un componente con el contenido escrito entre sus etiquetas?",
    opciones: ["`props.content`", "`props.children`", "`props.slot`", "`props.inner`"],
    correcta: 1,
    explicacion:
      "`children` permite composición: `<Card><p>Hola</p></Card>` pasa el párrafo como `props.children`. Es la base de layouts y componentes contenedores reutilizables.",
    ref: {
      texto: "React · Passing JSX as children",
      url: "https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children",
    },
  },
  {
    id: "estado-01",
    area: "estado",
    nivel: "base",
    pregunta: "¿Qué devuelve `useState(0)`?",
    opciones: [
      "Solo el valor actual.",
      "Un array con el valor actual y una función para actualizarlo.",
      "Un objeto `{ valor, setValor }`.",
      "Una función que se ejecuta en cada render.",
    ],
    correcta: 1,
    explicacion:
      "Devuelve un par `[valor, setValor]` que se desestructura. Llamar al setter programa un nuevo render; no cambia la variable del render actual.",
    ref: {
      texto: "React · useState",
      url: "https://react.dev/reference/react/useState",
    },
  },
  {
    id: "estado-02",
    area: "estado",
    nivel: "avanzado",
    pregunta: "¿Cuánto aumenta `count` si empieza en 0 y ejecutas dos veces `setCount(count + 1)` en el mismo evento?",
    codigo: `setCount(count + 1);
setCount(count + 1);`,
    opciones: ["0", "1", "2", "4"],
    correcta: 1,
    explicacion:
      "Ambas llamadas leen el mismo `count` del render (0) y programan el valor 1. React agrupa las actualizaciones. Para sumar dos, usa la forma funcional: `setCount(c => c + 1)` dos veces.",
    ref: {
      texto: "React · Queueing state updates",
      url: "https://react.dev/learn/queueing-a-series-of-state-updates",
    },
  },
  {
    id: "estado-03",
    area: "estado",
    nivel: "medio",
    pregunta: "¿Qué hace que un input sea controlado?",
    opciones: [
      "Que su valor viva en el estado y se pase con `value` + `onChange`.",
      "Que use `defaultValue` en lugar de `value`.",
      "Que tenga una `ref` al DOM.",
      "Que tenga el atributo `required`.",
    ],
    correcta: 0,
    explicacion:
      "En un input controlado, el estado de React es la única fuente de verdad: `value={texto}` y `onChange` actualizan ese estado. Sin `onChange`, el campo queda bloqueado. `defaultValue` es no controlado.",
    ref: {
      texto: "React · Reacting to input with state",
      url: "https://react.dev/learn/reacting-to-input-with-state",
    },
  },
  {
    id: "hooks-01",
    area: "hooks",
    nivel: "base",
    pregunta: "¿Dónde se puede llamar a un hook?",
    opciones: [
      "Dentro de un `if` o un bucle.",
      "En el nivel superior de un componente o de un custom hook.",
      "En cualquier función JavaScript.",
      "Dentro de un manejador de eventos.",
    ],
    correcta: 1,
    explicacion:
      "Los hooks dependen del orden de llamada para asociar su estado. Por eso van siempre en el nivel superior, sin condiciones, bucles ni funciones anidadas. Solo se llaman desde componentes o custom hooks.",
    ref: {
      texto: "React · Rules of Hooks",
      url: "https://react.dev/reference/rules/rules-of-hooks",
    },
  },
  {
    id: "hooks-02",
    area: "hooks",
    nivel: "medio",
    pregunta: "¿Cuándo se ejecuta `useEffect(() => { ... }, [])`?",
    opciones: [
      "Después de cada render.",
      "Una vez después del primer render; la limpieza se ejecuta al desmontar.",
      "Antes del primer render.",
      "Solo cuando cambia el estado.",
    ],
    correcta: 1,
    explicacion:
      "Un array de dependencias vacío indica que el efecto no depende de valores reactivos: corre tras el montaje y su cleanup al desmontar. En desarrollo, StrictMode puede montar, desmontar y volver a montar para detectar efectos mal limpiados.",
    ref: {
      texto: "React · Synchronizing with effects",
      url: "https://react.dev/learn/synchronizing-with-effects",
    },
  },
  {
    id: "hooks-03",
    area: "hooks",
    nivel: "avanzado",
    pregunta: "¿Para qué sirve la función que devuelve un `useEffect`?",
    opciones: [
      "Para volver a renderizar el componente.",
      "Para limpiar suscripciones, timers o peticiones antes del siguiente efecto o al desmontar.",
      "Para memorizar el resultado del efecto.",
      "Para capturar errores del efecto.",
    ],
    correcta: 1,
    explicacion:
      "El cleanup evita fugas: desconecta listeners, cancela intervalos y aborta peticiones. Se ejecuta antes de repetir el efecto (si cambian las dependencias) y al desmontar el componente.",
    ref: {
      texto: "React · Effect cleanup",
      url: "https://react.dev/learn/synchronizing-with-effects#how-to-handle-the-effect-firing-twice-in-development",
    },
  },
];
