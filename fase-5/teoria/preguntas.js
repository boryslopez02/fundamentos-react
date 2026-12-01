window.CONFIG_EXAMEN = {
  fase: 5,
  titulo: "Optimización de rendimiento",
  examenTitulo: "Examen de rendimiento en React",
  subtitulo:
    "Renders, memoización, React Compiler, carga diferida y medición. Optimizar con datos, no por superstición.",
  duracion: "20–30",
  umbralGlobal: 80,
  umbralArea: 70,
  claveMejor: "fase5.examen.mejor.v1",
  areas: [
    {
      id: "memo",
      nombre: "Memoización",
      descripcion: "useMemo, useCallback y React.memo.",
      color: "#4338ca",
      suave: "#e0e7ff",
    },
    {
      id: "compiler",
      nombre: "React Compiler",
      descripcion: "Optimización automática en build.",
      color: "#0f766e",
      suave: "#ccfbf1",
    },
    {
      id: "carga",
      nombre: "Carga diferida",
      descripcion: "lazy, Suspense y code splitting.",
      color: "#a21caf",
      suave: "#fae8ff",
    },
    {
      id: "medicion",
      nombre: "Medición",
      descripcion: "Profiler, Web Vitals y diagnóstico.",
      color: "#b91c1c",
      suave: "#fee2e2",
    },
  ],
};

window.BANCO_PREGUNTAS = [
  {
    id: "memo-01",
    area: "memo",
    nivel: "base",
    pregunta: "¿Para qué sirve `useMemo`?",
    opciones: [
      "Para memorizar el resultado de un cálculo entre renders y evitar repetirlo si las dependencias no cambian.",
      "Para que un componente no se vuelva a renderizar nunca.",
      "Para reemplazar a `useEffect`.",
      "Para congelar el estado.",
    ],
    correcta: 0,
    explicacion:
      "`useMemo` cachea un valor calculado. Úsalo cuando el cálculo es costoso o cuando necesitas una referencia estable (objetos/arrays) para un efecto o un componente memoizado. No lo pongas en cada suma: el propio hook tiene un coste.",
    ref: {
      texto: "React · useMemo",
      url: "https://react.dev/reference/react/useMemo",
    },
  },
  {
    id: "memo-02",
    area: "memo",
    nivel: "medio",
    pregunta: "¿Cuándo aporta valor `useCallback`?",
    opciones: [
      "Siempre: toda función debería ir en useCallback.",
      "Cuando pasas la función a un hijo memoizado o la usas como dependencia de un efecto.",
      "Solo para funciones asíncronas.",
      "Cuando quieres que la función se ejecute una vez.",
    ],
    correcta: 1,
    explicacion:
      "`useCallback` mantiene la misma referencia de función entre renders. Solo importa si esa identidad afecta a algo: props de un `React.memo`, dependencias de un efecto o un hook que compara referencias. Si no, añade ruido.",
    ref: {
      texto: "React · useCallback",
      url: "https://react.dev/reference/react/useCallback",
    },
  },
  {
    id: "memo-03",
    area: "memo",
    nivel: "avanzado",
    pregunta:
      "Envuelves un componente en `React.memo`. ¿Qué hace exactamente?",
    opciones: [
      "Evita todos los renders para siempre.",
      "Evita re-renderizar si sus props son iguales superficialmente, salvo que su estado o contexto cambien.",
      "Memoriza el DOM y lo clona.",
      "Optimiza el CSS del componente.",
    ],
    correcta: 1,
    explicacion:
      "`React.memo` compara props con igualdad superficial. Si el padre crea un objeto o una función nueva en cada render, la comparación falla y no sirve de nada. Tampoco impide re-renders por estado propio o contexto.",
    ref: {
      texto: "React · memo",
      url: "https://react.dev/reference/react/memo",
    },
  },
  {
    id: "compiler-01",
    area: "compiler",
    nivel: "medio",
    pregunta: "¿Qué hace React Compiler?",
    opciones: [
      "Ejecuta React en el servidor.",
      "Analiza el código en build y añade memoización automática cuando puede demostrar que es segura.",
      "Sustituye a Vite.",
      "Comprime las imágenes.",
    ],
    correcta: 1,
    explicacion:
      "React Compiler es una optimización en tiempo de compilación: inserta memoización para evitar trabajo repetido. No es un runtime mágico ni elimina la necesidad de entender renders y medir.",
    ref: {
      texto: "React · React Compiler",
      url: "https://react.dev/learn/react-compiler",
    },
  },
  {
    id: "compiler-02",
    area: "compiler",
    nivel: "avanzado",
    pregunta: "¿Qué condición necesita el código para que React Compiler pueda optimizarlo bien?",
    opciones: [
      "Usar clases de React.",
      "Seguir las reglas de React: componentes puros, sin mutaciones fuera de lo previsto y hooks en orden.",
      "No usar hooks.",
      "Usar solo TypeScript.",
    ],
    correcta: 1,
    explicacion:
      "El compilador asume que los componentes y hooks siguen las reglas: son puros y no mutan valores durante el render. El código que rompe esas reglas puede quedar sin optimizar o comportarse mal. La pureza no es un detalle académico.",
    ref: {
      texto: "React · Rules of React",
      url: "https://react.dev/reference/rules",
    },
  },
  {
    id: "compiler-03",
    area: "compiler",
    nivel: "avanzado",
    pregunta:
      "Con React Compiler activo, ¿deberías borrar todos los `useMemo` y `useCallback` sin mirar?",
    opciones: [
      "Sí, siempre sobran.",
      "No: revisa caso por caso; algunos pueden seguir siendo necesarios por Semántica o por dependencias externas.",
      "Sí, pero solo en componentes de clase.",
      "No, porque el compilador no memoiza nada.",
    ],
    correcta: 1,
    explicacion:
      "El compilador cubre muchos casos, pero no todos los escenarios (por ejemplo, memoización ligada a identidad para librerías externas o patrones que no puede demostrar). Migra con pruebas y medición, no con un borrado masivo.",
    ref: {
      texto: "React · React Compiler adoption",
      url: "https://react.dev/learn/react-compiler",
    },
  },
  {
    id: "carga-01",
    area: "carga",
    nivel: "base",
    pregunta: "¿Qué combinación permite cargar un componente solo cuando se necesita?",
    opciones: [
      "`React.lazy` + `Suspense`.",
      "`useMemo` + `useEffect`.",
      "`React.memo` + `useCallback`.",
      "`useReducer` + `useContext`.",
    ],
    correcta: 0,
    explicacion:
      "`React.lazy(() => import(...))` crea un componente que se carga bajo demanda. `Suspense` muestra un fallback mientras llega el chunk. Es la base del code splitting por ruta o por funcionalidad pesada.",
    ref: {
      texto: "React · lazy",
      url: "https://react.dev/reference/react/lazy",
    },
  },
  {
    id: "carga-02",
    area: "carga",
    nivel: "medio",
    pregunta: "¿Dónde suele tener más impacto el code splitting?",
    opciones: [
      "En cada botón de la página.",
      "En rutas y funcionalidades pesadas que no se usan en la primera pantalla.",
      "En los estilos globales.",
      "En las variables de entorno.",
    ],
    correcta: 1,
    explicacion:
      "Dividir por rutas reduce el JavaScript inicial: el usuario no descarga el editor, el dashboard de administración o la librería de gráficos hasta que los visita. Dividir cada componente en un chunk puede generar demasiadas peticiones.",
    ref: {
      texto: "React · Code-splitting",
      url: "https://react.dev/reference/react/lazy#suspense-for-code-splitting",
    },
  },
  {
    id: "carga-03",
    area: "carga",
    nivel: "avanzado",
    pregunta:
      "¿Qué conviene comprobar antes de añadir `lazy` a un componente?",
    opciones: [
      "Que el componente tenga más de 10 líneas.",
      "Si el chunk realmente es grande y si el usuario lo necesita en la ruta crítica.",
      "Que use `useState`.",
      "Que no tenga estilos.",
    ],
    correcta: 1,
    explicacion:
      "El code splitting no reduce el código total: lo reparte. Si el chunk es pequeño o se necesita de inmediato, añade latencia y complejidad. Mide el bundle y decide por impacto en la ruta crítica.",
    ref: {
      texto: "web.dev · Code splitting",
      url: "https://web.dev/articles/reduce-javascript-payloads-with-code-splitting",
    },
  },
  {
    id: "medicion-01",
    area: "medicion",
    nivel: "base",
    pregunta: "Un componente se vuelve a renderizar. ¿Qué significa necesariamente?",
    opciones: [
      "Que el DOM cambió.",
      "Que React volvió a ejecutar la función y reconcilió el resultado; puede que el DOM no cambie.",
      "Que hay un error.",
      "Que se perdió el estado.",
    ],
    correcta: 1,
    explicacion:
      "Re-render = ejecutar la función de nuevo y comparar el árbol de elementos. Si el resultado es igual, React no toca el DOM. Optimizar renders que no producen cambios visibles puede ser trabajo inútil.",
    ref: {
      texto: "React · Render and commit",
      url: "https://react.dev/learn/render-and-commit",
    },
  },
  {
    id: "medicion-02",
    area: "medicion",
    nivel: "medio",
    pregunta: "¿Cuál es el orden correcto para optimizar?",
    opciones: [
      "Añadir useMemo a todo y luego medir.",
      "Medir con Profiler/DevTools, identificar el cuello de botella y actuar sobre él.",
      "Reescribir en otro framework.",
      "Subir la memoria del servidor.",
    ],
    correcta: 1,
    explicacion:
      "Sin medición, optimizas a ciegas. React DevTools Profiler muestra qué renderiza, cuánto tarda y por qué. Primero el problema, luego la herramienta. La optimización prematura añade complejidad sin garantía de mejora.",
    ref: {
      texto: "React · Profiler",
      url: "https://react.dev/reference/react/Profiler",
    },
  },
  {
    id: "medicion-03",
    area: "medicion",
    nivel: "avanzado",
    pregunta: "¿Qué mide INP en Core Web Vitals?",
    opciones: [
      "El tiempo hasta el primer byte.",
      "La capacidad de respuesta a las interacciones del usuario.",
      "El tamaño total del bundle.",
      "La cantidad de componentes renderizados.",
    ],
    correcta: 1,
    explicacion:
      "INP (Interaction to Next Paint) mide la latencia de las interacciones hasta el siguiente pintado. LCP mide el elemento principal visible; CLS, el desplazamiento inesperado. Son métricas de experiencia real, no solo de laboratorio.",
    ref: {
      texto: "web.dev · Core Web Vitals",
      url: "https://web.dev/articles/vitals",
    },
  },
];
