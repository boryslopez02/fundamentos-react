window.CONFIG_EXAMEN = {
  fase: 8,
  titulo: "Ecosistema avanzado y multiplataforma",
  examenTitulo: "Examen de ecosistema avanzado",
  subtitulo:
    "Animación, 3D, datos masivos, internacionalización, runtimes, móvil y escritorio. Herramientas para problemas concretos.",
  duracion: "25–35",
  umbralGlobal: 80,
  umbralArea: 70,
  claveMejor: "fase8.examen.mejor.v1",
  areas: [
    {
      id: "animacion",
      nombre: "Animación",
      descripcion: "Framer Motion, Spring y GSAP.",
      color: "#be185d",
      suave: "#fce7f3",
    },
    {
      id: "datos",
      nombre: "3D y datos",
      descripcion: "R3F, tablas y virtualización.",
      color: "#4338ca",
      suave: "#e0e7ff",
    },
    {
      id: "i18n",
      nombre: "i18n y runtimes",
      descripcion: "i18next, Intl, Node, Bun y Deno.",
      color: "#0f766e",
      suave: "#ccfbf1",
    },
    {
      id: "plataformas",
      nombre: "Móvil y escritorio",
      descripcion: "React Native, Expo, Electron y Tauri.",
      color: "#b45309",
      suave: "#fef3c7",
    },
  ],
};

window.BANCO_PREGUNTAS = [
  {
    id: "anim-01",
    area: "animacion",
    nivel: "base",
    pregunta: "¿Qué ventaja ofrece Framer Motion frente a animar solo con CSS?",
    opciones: [
      "Permite animar estados, variantes y layout con una API declarativa integrada en React.",
      "Es la única forma de animar en React.",
      "No usa JavaScript.",
      "Solo funciona con SVG.",
    ],
    correcta: 0,
    explicacion:
      "Framer Motion permite declarar `initial`, `animate`, `exit`, variantes y animaciones de layout, además de respetar `prefers-reduced-motion`. CSS sigue siendo ideal para hover/transiciones simples; la librería brilla en interacciones complejas y montaje/desmontaje.",
    ref: {
      texto: "Motion · React",
      url: "https://motion.dev/docs/react",
    },
  },
  {
    id: "anim-02",
    area: "animacion",
    nivel: "medio",
    pregunta: "¿Qué caracteriza a React Spring?",
    opciones: [
      "Animaciones basadas en física de muelles, con hooks como `useSpring`.",
      "Un sistema de rutas.",
      "Un formateador de fechas.",
      "Un reemplazo de React DOM.",
    ],
    correcta: 0,
    explicacion:
      "React Spring modela animaciones con masa, tensión y fricción en lugar de duraciones fijas. El resultado se siente natural y permite interrumpir/reorientar. Para secuencias coreografiadas o control total, GSAP o CSS pueden encajar mejor.",
    ref: {
      texto: "React Spring",
      url: "https://www.react-spring.dev/",
    },
  },
  {
    id: "anim-03",
    area: "animacion",
    nivel: "avanzado",
    pregunta: "¿Para qué destaca GSAP?",
    opciones: [
      "Para timelines complejos y animaciones imperativas de alto control.",
      "Para validar formularios.",
      "Para renderizar en el servidor.",
      "Para reemplazar el estado de React.",
    ],
    correcta: 0,
    explicacion:
      "GSAP ofrece timelines, animaciones encadenadas, plugins y control preciso fuera del ciclo de React. Se integra con refs y `useGSAP` para limpiar. Es potente, pero para un hover o un fade simple es sobreingeniería.",
    ref: {
      texto: "GSAP · React",
      url: "https://gsap.com/resources/React/",
    },
  },
  {
    id: "datos-01",
    area: "datos",
    nivel: "medio",
    pregunta: "¿Qué es React Three Fiber?",
    opciones: [
      "Un renderer de Three.js para React que permite describir la escena con componentes.",
      "Una librería de tablas.",
      "Un framework de SSR.",
      "Un sistema de animación CSS.",
    ],
    correcta: 0,
    explicacion:
      "R3F envuelve Three.js y permite componer escenas con JSX (`<mesh>`, `<boxGeometry>`), usar hooks y `useFrame` para el loop. No elimina los conceptos de 3D: cámaras, luces, geometrías y rendimiento siguen siendo tuyos.",
    ref: {
      texto: "React Three Fiber",
      url: "https://r3f.docs.pmnd.rs/getting-started/introduction",
    },
  },
  {
    id: "datos-02",
    area: "datos",
    nivel: "avanzado",
    pregunta: "¿Qué significa que TanStack Table sea «headless»?",
    opciones: [
      "Que no renderiza UI: te da el modelo de filas, sorting, filtros y paginación para que tú pintes.",
      "Que no tiene documentación.",
      "Que solo funciona sin React.",
      "Que no soporta datos remotos.",
    ],
    correcta: 0,
    explicacion:
      "TanStack Table resuelve la lógica y el estado de la tabla, pero no impone markup ni estilos. Tú decides la accesibilidad, el diseño y la virtualización. Es ideal para design systems propios; AG Grid es lo contrario: una cuadrícula completa.",
    ref: {
      texto: "TanStack Table",
      url: "https://tanstack.com/table/latest",
    },
  },
  {
    id: "datos-03",
    area: "datos",
    nivel: "medio",
    pregunta: "¿Qué hace la virtualización de listas?",
    opciones: [
      "Renderizar solo las filas visibles (y un margen), en lugar de miles de nodos.",
      "Comprimir imágenes.",
      "Guardar filas en el servidor.",
      "Convertir una tabla en tarjetas.",
    ],
    correcta: 0,
    explicacion:
      "La virtualización mantiene el DOM pequeño y el scroll fluido con listas enormes. A cambio, complica la altura variable, la búsqueda, la accesibilidad y el foco. Úsala cuando la medición demuestre que la lista es el cuello de botella.",
    ref: {
      texto: "TanStack Virtual",
      url: "https://tanstack.com/virtual/latest",
    },
  },
  {
    id: "i18n-01",
    area: "i18n",
    nivel: "medio",
    pregunta: "¿Para qué sirven los namespaces de i18next?",
    opciones: [
      "Para separar traducciones por dominio y cargarlas bajo demanda.",
      "Para cambiar el idioma del navegador.",
      "Para compilar TypeScript.",
      "Para definir rutas.",
    ],
    correcta: 0,
    explicacion:
      "Los namespaces agrupan claves (`common`, `tareas`, `errores`) y permiten cargar solo lo necesario por pantalla. Junto con interpolación, plurales y detección de idioma, evitan un archivo gigante y facilitan el mantenimiento.",
    ref: {
      texto: "i18next · Namespaces",
      url: "https://www.i18next.com/principles/namespaces",
    },
  },
  {
    id: "i18n-02",
    area: "i18n",
    nivel: "avanzado",
    pregunta: "¿Qué API nativa conviene usar para formatear fechas, números y plurales?",
    opciones: [
      "`Intl` (`Intl.DateTimeFormat`, `Intl.NumberFormat`, `Intl.PluralRules`).",
      "`Date.prototype.toString()`.",
      "`JSON.stringify`.",
      "`Math.random()`.",
    ],
    correcta: 0,
    explicacion:
      "`Intl` conoce locales, monedas, formatos y reglas de plural. React Intl/FormatJS se apoya en ICU/Intl para mensajes complejos. No concatenes traducciones ni formatees fechas a mano: cambian por idioma y región.",
    ref: {
      texto: "MDN · Intl",
      url: "https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Intl",
    },
  },
  {
    id: "i18n-03",
    area: "i18n",
    nivel: "avanzado",
    pregunta: "¿Qué diferencia práctica hay entre Node.js, Bun y Deno?",
    opciones: [
      "Son idénticos; solo cambia el logo.",
      "Node es el más maduro; Bun prioriza velocidad y todo-en-uno; Deno apuesta por seguridad y APIs web, con compatibilidad npm variable.",
      "Bun no ejecuta JavaScript.",
      "Deno solo funciona en el navegador.",
    ],
    correcta: 1,
    explicacion:
      "Los tres ejecutan JavaScript/TypeScript en servidor, pero con modelos distintos. Node tiene el ecosistema más maduro; Bun integra runtime, bundler, test y gestor; Deno ofrece permisos explícitos y APIs web. Prueba compatibilidad antes de migrar.",
    ref: {
      texto: "Bun · Guides",
      url: "https://bun.sh/docs",
    },
  },
  {
    id: "plataformas-01",
    area: "plataformas",
    nivel: "medio",
    pregunta: "¿Qué usa React Native para renderizar la interfaz?",
    opciones: [
      "Componentes nativos de la plataforma, no DOM ni CSS del navegador.",
      "Un WebView con HTML.",
      "Solo Canvas.",
      "Electron.",
    ],
    correcta: 0,
    explicacion:
      "React Native mapea componentes a vistas nativas (iOS/Android) y usa un subconjunto de Flexbox para layout. No hay `div`, `className` ni CSS global. El modelo mental de React se mantiene; el DOM no.",
    ref: {
      texto: "React Native · Core components",
      url: "https://reactnative.dev/docs/components-and-apis",
    },
  },
  {
    id: "plataformas-02",
    area: "plataformas",
    nivel: "medio",
    pregunta: "¿Qué aporta Expo a un proyecto React Native?",
    opciones: [
      "Tooling, módulos, development builds y servicios de build/distribución como EAS.",
      "Un navegador integrado.",
      "Un reemplazo de React.",
      "Un sistema de estilos CSS.",
    ],
    correcta: 0,
    explicacion:
      "Expo simplifica el ciclo de vida móvil: desarrollo, módulos nativos, actualizaciones y builds. Puedes empezar managed y salir a bare/prebuild cuando necesites control nativo. No elimina la necesidad de entender las plataformas.",
    ref: {
      texto: "Expo · Introduction",
      url: "https://docs.expo.dev/get-started/introduction/",
    },
  },
  {
    id: "plataformas-03",
    area: "plataformas",
    nivel: "avanzado",
    pregunta: "¿Cuál es el trade-off principal entre Electron y Tauri?",
    opciones: [
      "Electron empaqueta Chromium y Node (más peso); Tauri usa el webview del sistema y un núcleo Rust (más ligero, con otras consideraciones).",
      "Tauri solo funciona en Windows.",
      "Electron no permite HTML.",
      "Son exactamente iguales.",
    ],
    correcta: 0,
    explicacion:
      "Electron ofrece un entorno consistente porque incluye Chromium, a costa de tamaño y memoria. Tauri reutiliza el webview del sistema, reduce el binario y expone comandos Rust, pero la compatibilidad del webview varía por plataforma. Decide por requisitos, no por moda.",
    ref: {
      texto: "Tauri · Architecture",
      url: "https://v2.tauri.app/concept/architecture/",
    },
  },
];
