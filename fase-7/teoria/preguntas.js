window.CONFIG_EXAMEN = {
  fase: 7,
  titulo: "Renderizado y frameworks",
  examenTitulo: "Examen de CSR, SSR, SSG y frameworks",
  subtitulo:
    "Dónde se renderiza tu aplicación, qué gana y qué pierde cada estrategia, y qué framework encaja con cada producto.",
  duracion: "25–35",
  umbralGlobal: 80,
  umbralArea: 70,
  claveMejor: "fase7.examen.mejor.v1",
  areas: [
    {
      id: "csr",
      nombre: "CSR",
      descripcion: "Cliente, SPA e hidratación.",
      color: "#0369a1",
      suave: "#e0f2fe",
    },
    {
      id: "ssr",
      nombre: "SSR",
      descripcion: "Servidor por request y streaming.",
      color: "#7c3aed",
      suave: "#f3e8ff",
    },
    {
      id: "ssg",
      nombre: "SSG",
      descripcion: "Build, CDN e islas.",
      color: "#047857",
      suave: "#d1fae5",
    },
    {
      id: "frameworks",
      nombre: "Frameworks",
      descripcion: "Next, Remix, TanStack Start y Astro.",
      color: "#b45309",
      suave: "#fef3c7",
    },
  ],
};

window.BANCO_PREGUNTAS = [
  {
    id: "csr-01",
    area: "csr",
    nivel: "base",
    pregunta: "¿Qué caracteriza al Client-Side Rendering (CSR)?",
    opciones: [
      "El servidor envía el HTML completo de cada vista.",
      "El navegador descarga el HTML base y JavaScript, y React construye la interfaz.",
      "El HTML se genera en build y se sirve desde un CDN.",
      "No se usa JavaScript.",
    ],
    correcta: 1,
    explicacion:
      "En CSR el primer HTML suele ser un shell con `<div id=\"root\">`. El navegador descarga el bundle, React monta y pinta. Es ideal para paneles internos y apps muy interactivas; el SEO y el primer pintado dependen del JavaScript.",
    ref: {
      texto: "web.dev · Rendering on the web",
      url: "https://web.dev/articles/rendering-on-the-web",
    },
  },
  {
    id: "csr-02",
    area: "csr",
    nivel: "avanzado",
    pregunta: "¿Qué es la hidratación?",
    opciones: [
      "Convertir CSS en JavaScript.",
      "Adjuntar React a un HTML ya renderizado en el servidor para que sea interactivo.",
      "Guardar el estado en localStorage.",
      "Comprimir imágenes en el servidor.",
    ],
    correcta: 1,
    explicacion:
      "En SSR/SSG el servidor entrega HTML visible; la hidratación ejecuta React en el cliente, reconstruye el árbol y conecta eventos. Si el HTML del servidor no coincide con el del cliente, aparece un hydration mismatch.",
    ref: {
      texto: "React · Hydration",
      url: "https://react.dev/reference/react-dom/client/hydrateRoot",
    },
  },
  {
    id: "csr-03",
    area: "csr",
    nivel: "medio",
    pregunta: "¿Para qué tipo de producto encaja mejor una SPA con CSR?",
    opciones: [
      "Un blog cuyo contenido debe indexarse y cambiar poco.",
      "Un panel interno con mucha interacción y usuarios autenticados.",
      "Una landing estática de marketing.",
      "Una documentación pública.",
    ],
    correcta: 1,
    explicacion:
      "Los paneles internos priorizan interacción y no dependen del SEO. Un blog o una landing se benefician de HTML estático/SSG para primer pintado e indexación. No hay una estrategia universal: depende del contenido y del público.",
    ref: {
      texto: "Vite · When to use",
      url: "https://vite.dev/guide/",
    },
  },
  {
    id: "ssr-01",
    area: "ssr",
    nivel: "base",
    pregunta: "¿Cuándo se genera el HTML en SSR?",
    opciones: [
      "En el build, una sola vez.",
      "En el servidor, por cada request (o según caché).",
      "Solo en el navegador.",
      "Cuando el usuario pulsa recargar.",
    ],
    correcta: 1,
    explicacion:
      "SSR renderiza en el servidor para cada petición (con posibles capas de caché). El usuario recibe HTML con contenido, mejora el primer pintado/SEO, pero el servidor asume coste de render. Luego llega la hidratación.",
    ref: {
      texto: "web.dev · Server-side rendering",
      url: "https://web.dev/articles/rendering-on-the-web#server-side-rendering",
    },
  },
  {
    id: "ssr-02",
    area: "ssr",
    nivel: "avanzado",
    pregunta: "¿Qué permite el streaming SSR con Suspense?",
    opciones: [
      "Enviar HTML por partes y mostrar fallbacks mientras llegan las zonas lentas.",
      "Eliminar la hidratación.",
      "Renderizar solo en el cliente.",
      "Evitar el uso de JavaScript.",
    ],
    correcta: 0,
    explicacion:
      "El servidor puede enviar el shell y las partes listas, dejando huecos con fallback para datos lentos. El navegador pinta antes y completa después. Mejora la percepción de velocidad, pero añade complejidad de streaming y bordes de Suspense.",
    ref: {
      texto: "React · Suspense",
      url: "https://react.dev/reference/react/Suspense",
    },
  },
  {
    id: "ssr-03",
    area: "ssr",
    nivel: "avanzado",
    pregunta: "¿Qué es un React Server Component (RSC)?",
    opciones: [
      "Un componente que se ejecuta solo en el servidor y no envía su código al cliente.",
      "Un componente que siempre usa useEffect.",
      "Un componente de clase obligatorio.",
      "Un componente que solo renderiza CSS.",
    ],
    correcta: 0,
    explicacion:
      "Los Server Components se ejecutan en el servidor, pueden acceder a datos/secretos y no incluyen su código en el bundle cliente. No tienen estado ni efectos. Se combinan con Client Components para la interactividad. Next.js App Router es su implementación más conocida.",
    ref: {
      texto: "React · Server Components",
      url: "https://react.dev/reference/rsc/server-components",
    },
  },
  {
    id: "ssg-01",
    area: "ssg",
    nivel: "base",
    pregunta: "¿Qué caracteriza a la generación estática (SSG)?",
    opciones: [
      "El HTML se genera en build y se sirve desde un CDN.",
      "El HTML se genera en cada request.",
      "Solo funciona con bases de datos en el navegador.",
      "Requiere un servidor Node siempre encendido.",
    ],
    correcta: 0,
    explicacion:
      "SSG pregenera HTML en build. Es rápido, barato y cacheable en CDN. El contenido queda con la fecha del build: si cambia mucho, necesitas rebuilds, ISR o pasar a SSR. Ideal para blogs, docs y landings.",
    ref: {
      texto: "Next.js · Static generation",
      url: "https://nextjs.org/docs/app/building-your-application/rendering/server-components",
    },
  },
  {
    id: "ssg-02",
    area: "ssg",
    nivel: "medio",
    pregunta: "¿Qué son las «islas» de Astro?",
    opciones: [
      "Componentes interactivos que se hidratan de forma independiente dentro de una página estática.",
      "Servidores edge aislados.",
      "Un sistema de rutas.",
      "Un formato de imagen.",
    ],
    correcta: 0,
    explicacion:
      "Astro renderiza HTML estático por defecto y permite islas interactivas (React, Vue, Svelte…) que se hidratan solo donde hacen falta. Para contenido, reduces JavaScript enviado. Para una app muy interactiva, puede no ser la mejor herramienta.",
    ref: {
      texto: "Astro · Islands",
      url: "https://docs.astro.build/en/concepts/islands/",
    },
  },
  {
    id: "ssg-03",
    area: "ssg",
    nivel: "avanzado",
    pregunta:
      "Tienes un e-commerce con millones de productos y precios que cambian cada minuto. ¿Qué estrategia encaja mejor como base?",
    opciones: [
      "SSG puro con rebuild manual.",
      "SSR/streaming con caché y revalidación selectiva; SSG para páginas estables.",
      "CSR puro sin HTML inicial.",
      "Un único HTML estático para todos los productos.",
    ],
    correcta: 1,
    explicacion:
      "El catálogo y los precios cambian demasiado para rebuilds completos. SSR con caché/revalidación (o ISR) permite contenido fresco y rendimiento; las páginas estables (legales, marketing) pueden ser SSG. La decisión se toma por tipo de página, no por app entera.",
    ref: {
      texto: "Next.js · Caching and revalidating",
      url: "https://nextjs.org/docs/app/building-your-application/caching",
    },
  },
  {
    id: "frameworks-01",
    area: "frameworks",
    nivel: "medio",
    pregunta: "En Next.js App Router, ¿cuál es el comportamiento por defecto de un componente?",
    opciones: [
      "Cliente, con acceso a hooks.",
      "Servidor, salvo que marques `\"use client\"`.",
      "Estático, sin datos.",
      "Depende de si usa TypeScript.",
    ],
    correcta: 1,
    explicacion:
      "En App Router los componentes son Server Components por defecto. Para usar estado, efectos o eventos, marcas el archivo/componente con `\"use client\"`. Esa frontera define qué código viaja al navegador.",
    ref: {
      texto: "Next.js · Server and Client Components",
      url: "https://nextjs.org/docs/app/building-your-application/rendering/server-components",
    },
  },
  {
    id: "frameworks-02",
    area: "frameworks",
    nivel: "avanzado",
    pregunta: "¿Qué modelo propone Remix para datos y mutaciones?",
    opciones: [
      "Solo `useEffect` en el cliente.",
      "`loader` para leer datos y `action` para mutaciones, apoyados en estándares web.",
      "GraphQL obligatorio.",
      "Un store global en el servidor.",
    ],
    correcta: 1,
    explicacion:
      "Remix (hoy integrado en React Router) usa loaders/actions y formularios HTML, con mejora progresiva y menos estados de carga manuales. La idea es acercar la UI a la web: peticiones, respuestas y navegación del navegador.",
    ref: {
      texto: "React Router · Data APIs",
      url: "https://reactrouter.com/start/data/custom",
    },
  },
  {
    id: "frameworks-03",
    area: "frameworks",
    nivel: "medio",
    pregunta: "¿Qué proyecto encaja mejor con Astro?",
    opciones: [
      "Un dashboard interno con tablas y edición intensiva.",
      "Un blog o documentación con contenido y poca interactividad.",
      "Una app móvil nativa.",
      "Un editor colaborativo en tiempo real.",
    ],
    correcta: 1,
    explicacion:
      "Astro está optimizado para contenido: HTML estático, islas de interactividad y cero JS por defecto. Un dashboard con mucha interacción encaja mejor con una SPA o un framework full-stack. La herramienta sigue al producto.",
    ref: {
      texto: "Astro · Why Astro",
      url: "https://docs.astro.build/en/concepts/why-astro/",
    },
  },
];
