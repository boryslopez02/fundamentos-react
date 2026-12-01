window.CONFIG_EXAMEN = {
  fase: 4,
  titulo: "Estilizado y librerías de UI",
  examenTitulo: "Examen de estilos y UI",
  subtitulo:
    "CSS Modules, Tailwind, CSS-in-JS, sistemas de diseño y accesibilidad. Elegir herramientas con criterio, no por moda.",
  duracion: "20–30",
  umbralGlobal: 80,
  umbralArea: 70,
  claveMejor: "fase4.examen.mejor.v1",
  areas: [
    {
      id: "css",
      nombre: "CSS y Modules",
      descripcion: "Alcance, cascada y CSS-in-JS.",
      color: "#0369a1",
      suave: "#e0f2fe",
    },
    {
      id: "utility",
      nombre: "Utility-first",
      descripcion: "Tailwind, tokens y temas.",
      color: "#7c2d12",
      suave: "#ffedd5",
    },
    {
      id: "ui",
      nombre: "Librerías UI",
      descripcion: "shadcn, Radix, MUI y Chakra.",
      color: "#6d28d9",
      suave: "#f3e8ff",
    },
    {
      id: "accesibilidad",
      nombre: "Accesibilidad",
      descripcion: "Semántica, foco y contraste.",
      color: "#047857",
      suave: "#d1fae5",
    },
  ],
};

window.BANCO_PREGUNTAS = [
  {
    id: "css-01",
    area: "css",
    nivel: "base",
    pregunta: "¿Qué aportan los CSS Modules?",
    opciones: [
      "Comprimen el CSS en producción.",
      "Generan nombres de clase locales y únicos, evitando colisiones globales.",
      "Sustituyen por completo a la cascada de CSS.",
      "Permiten escribir JavaScript dentro del CSS.",
    ],
    correcta: 1,
    explicacion:
      "Un archivo `*.module.css` exporta un objeto con clases transformadas a nombres únicos. Así dos componentes pueden usar `.boton` sin pisarse. La cascada y la especificidad siguen existiendo dentro del módulo.",
    ref: {
      texto: "Vite · CSS Modules",
      url: "https://vite.dev/guide/features#css-modules",
    },
  },
  {
    id: "css-02",
    area: "css",
    nivel: "medio",
    pregunta:
      "Dentro de un CSS Module, necesitas aplicar una clase global de una librería. ¿Qué sintaxis usas?",
    opciones: [
      "`:global(.clase)`",
      "`::global(.clase)`",
      "`@global .clase`",
      "`global(.clase)`",
    ],
    correcta: 0,
    explicacion:
      "`:global(...)` marca el selector como global para que no se le aplique el hash local. Úsalo con moderación: cuanto menos global, menos colisiones. `composes` sirve para reutilizar clases locales.",
    ref: {
      texto: "CSS Modules · Composición",
      url: "https://github.com/css-modules/css-modules",
    },
  },
  {
    id: "css-03",
    area: "css",
    nivel: "avanzado",
    pregunta:
      "¿Qué trade-off principal tiene CSS-in-JS con runtime, como Styled Components?",
    opciones: [
      "No permite props dinámicas.",
      "Añade costo en runtime y complejidad en SSR/hidratación, a cambio de estilos colocados y dinámicos.",
      "No funciona con React.",
      "Elimina la necesidad de accesibilidad.",
    ],
    correcta: 1,
    explicacion:
      "Generar y registrar estilos en tiempo de ejecución da flexibilidad, pero añade JavaScript y trabajo al renderizar, y requiere extracción en SSR. Alternativas zero-runtime (vanilla-extract, Linaria, Tailwind) mueven el costo al build.",
    ref: {
      texto: "React · Styling and CSS",
      url: "https://react.dev/learn#styling-and-css",
    },
  },
  {
    id: "util-01",
    area: "utility",
    nivel: "medio",
    pregunta:
      "En Tailwind, ¿qué problema hay con construir clases dinámicamente así: `bg-${color}-500`?",
    opciones: [
      "Ninguno; Tailwind lo resuelve en runtime.",
      "Tailwind no puede detectar la clase en el escaneo estático y no la genera.",
      "Solo funciona en modo oscuro.",
      "Rompe la accesibilidad.",
    ],
    correcta: 1,
    explicacion:
      "Tailwind genera solo las clases que encuentra literalmente en el contenido escaneado. Las clases construidas con interpolación no aparecen. Usa mapas de clases completas, variables CSS o la sintaxis segura que permita tu versión.",
    ref: {
      texto: "Tailwind · Detecting classes",
      url: "https://tailwindcss.com/docs/detecting-classes-in-source-files",
    },
  },
  {
    id: "util-02",
    area: "utility",
    nivel: "medio",
    pregunta: "¿Cuándo encaja mejor Tailwind que CSS-in-JS?",
    opciones: [
      "Cuando quieres estilos colocados y dinámicos con props de JavaScript.",
      "Cuando priorizas utilidades composables, tokens consistentes y menos runtime, aceptando clases largas en el markup.",
      "Cuando no quieres configurar nada.",
      "Cuando necesitas animaciones 3D.",
    ],
    correcta: 1,
    explicacion:
      "Tailwind brilla con sistemas de utilidades y design tokens, sin runtime de estilos. El costo es markup más denso y una curva de aprendizaje. CSS-in-JS brilla cuando el estilo depende mucho de props o quieres co-localización total.",
    ref: {
      texto: "Tailwind · Styling with utility classes",
      url: "https://tailwindcss.com/docs/styling-with-utility-classes",
    },
  },
  {
    id: "util-03",
    area: "utility",
    nivel: "avanzado",
    pregunta:
      "¿Cuál es una estrategia sólida para implementar tema claro/oscuro?",
    opciones: [
      "Duplicar todos los estilos en dos archivos.",
      "Definir tokens como custom properties y cambiar sus valores con una clase o `prefers-color-scheme`.",
      "Invertir los colores con `filter: invert(1)`.",
      "Usar solo colores hexadecimales fijos.",
    ],
    correcta: 1,
    explicacion:
      "Los tokens (`--fondo`, `--texto`, `--acento`) permiten que componentes y utilidades consuman los mismos nombres. El tema cambia los valores, no cada regla. `filter: invert` rompe imágenes y contrastes.",
    ref: {
      texto: "MDN · Custom properties",
      url: "https://developer.mozilla.org/es/docs/Web/CSS/Using_CSS_custom_properties",
    },
  },
  {
    id: "ui-01",
    area: "ui",
    nivel: "medio",
    pregunta: "¿Qué caracteriza a shadcn/ui?",
    opciones: [
      "Es una librería cerrada que se importa como caja negra.",
      "Distribuye código de componentes que copias al proyecto, construido sobre Radix y Tailwind.",
      "Solo funciona con Angular.",
      "Genera estilos en runtime con Styled Components.",
    ],
    correcta: 1,
    explicacion:
      "shadcn/ui no es un paquete de componentes opacos: añades el código a tu repo y lo posees. Se apoya en primitivas accesibles de Radix y en Tailwind. Ganas control, pero también responsabilidad de mantenerlo.",
    ref: {
      texto: "shadcn/ui · Introduction",
      url: "https://ui.shadcn.com/docs",
    },
  },
  {
    id: "ui-02",
    area: "ui",
    nivel: "avanzado",
    pregunta: "¿Qué ofrece Radix UI?",
    opciones: [
      "Componentes con un diseño visual completo y opinionado.",
      "Primitivas sin estilos que resuelven comportamiento y accesibilidad; tú pones el diseño.",
      "Un framework de renderizado SSR.",
      "Una base de datos para React.",
    ],
    correcta: 1,
    explicacion:
      "Radix se enfoca en lo difícil: foco, teclado, ARIA, portales y estados de un diálogo, un menú o un tabs. No impone estética. shadcn/ui es una capa de componentes con estilos sobre estas primitivas.",
    ref: {
      texto: "Radix UI · Primitives",
      url: "https://www.radix-ui.com/primitives",
    },
  },
  {
    id: "ui-03",
    area: "ui",
    nivel: "medio",
    pregunta:
      "¿Qué deberías evaluar antes de adoptar Material UI o Chakra UI?",
    opciones: [
      "Solo si tienen modo oscuro.",
      "El peso del bundle, el grado de personalización, la dependencia del design system y la consistencia con tu marca.",
      "Si usan clases o estilos inline.",
      "Si funcionan sin JavaScript.",
    ],
    correcta: 1,
    explicacion:
      "Una librería completa acelera, pero impone API, tema y estilos. Revisa tamaño, árbol de dependencias, accesibilidad, personalización y costo de salida. Para una marca muy específica, primitivas headless + tus componentes suelen dar más control.",
    ref: {
      texto: "MUI · Why MUI",
      url: "https://mui.com/material-ui/getting-started/",
    },
  },
  {
    id: "a11y-01",
    area: "accesibilidad",
    nivel: "base",
    pregunta: "¿Cuál es la primera regla de accesibilidad en React?",
    opciones: [
      "Añadir `aria-label` a todos los elementos.",
      "Usar HTML semántico y nativo siempre que sea posible.",
      "Usar solo divs con roles.",
      "Poner `tabindex=\"0\"` en todo.",
    ],
    correcta: 1,
    explicacion:
      "Un `<button>` ya trae foco, teclado y rol. Un `<div role=\"button\">` exige reimplementarlo todo. ARIA complementa la semántica; no la sustituye. La primera regla de ARIA es no usar ARIA si el HTML nativo sirve.",
    ref: {
      texto: "MDN · ARIA",
      url: "https://developer.mozilla.org/es/docs/Web/Accessibility/ARIA",
    },
  },
  {
    id: "a11y-02",
    area: "accesibilidad",
    nivel: "avanzado",
    pregunta:
      "Al abrir un diálogo modal, ¿qué gestión de foco es correcta?",
    opciones: [
      "Dejar el foco donde estaba.",
      "Mover el foco al diálogo, atraparlo dentro, cerrar con Escape y devolverlo al elemento que lo abrió.",
      "Poner `tabindex=\"-1\"` en toda la página.",
      "Ocultar el fondo con `display: none` y no tocar el foco.",
    ],
    correcta: 1,
    explicacion:
      "Un modal debe mover el foco a su interior, impedir que se escape, cerrarse con Escape y restaurar el foco al disparador. Radix/Headless UI ayudan, pero la composición y el contenido siguen siendo tu responsabilidad.",
    ref: {
      texto: "WAI-ARIA · Dialog pattern",
      url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/",
    },
  },
  {
    id: "a11y-03",
    area: "accesibilidad",
    nivel: "medio",
    pregunta: "¿Qué contraste mínimo se recomienda para texto normal (WCAG AA)?",
    opciones: ["2:1", "3:1", "4.5:1", "10:1"],
    correcta: 2,
    explicacion:
      "WCAG AA pide 4.5:1 para texto normal y 3:1 para texto grande. En modo oscuro no basta con invertir: los grises y acentos deben revisarse de nuevo. Herramientas como Lighthouse o los DevTools ayudan.",
    ref: {
      texto: "WCAG · Contrast minimum",
      url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
    },
  },
];
