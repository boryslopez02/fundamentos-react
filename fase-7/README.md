# Fase 7 — Estrategias de renderizado y frameworks

> Objetivo: entender dónde se genera el HTML, qué implica para SEO/rendimiento y qué framework encaja con cada producto. No se trata de elegir el más nuevo, sino el adecuado.

**Prerrequisito:** Fase 6 cerrada.
**Examen:** [`teoria/examen.html`](teoria/examen.html) · **Reto:** [`practica/README.md`](practica/README.md)

---

## 1. Las tres estrategias base

| | CSR | SSR | SSG |
|---|---|---|---|
| HTML inicial | Shell vacío | Generado por request | Generado en build |
| Primer pintado | Depende del JS | Rápido con contenido | Muy rápido |
| SEO | Limitado sin render | Bueno | Muy bueno |
| Coste servidor | Bajo | Alto por request | Casi cero (CDN) |
| Datos frescos | Cliente | Sí | Según rebuild/ISR |
| Ideal | Paneles, apps interactivas | Contenido dinámico/SEO | Blogs, docs, landings |

Ninguna es «la mejor». La decisión se toma **por página**: una app puede tener marketing SSG, catálogo SSR y panel CSR.

---

## 2. CSR y SPA

En CSR el navegador recibe un HTML mínimo y ejecuta el bundle para montar React.

```html
<div id="root"></div>
<script type="module" src="/src/main.jsx"></script>
```

Ventajas: interactividad, despliegue simple, ecosistema Vite. Costes: el contenido depende del JS, peor SEO/initial paint, bundles grandes. Para un panel autenticado es una elección perfectamente válida.

### Hidratación

En SSR/SSG el HTML ya trae contenido. `hydrateRoot` adjunta React y eventos. Si el HTML del servidor y el del cliente no coinciden (fechas, `Math.random`, `window` en render), aparece un **hydration mismatch**. Solución: render determinista y mover lo específico del cliente a efectos.

---

## 3. SSR

El servidor renderiza HTML por request:

- Mejor SEO y primer pintado.
- Acceso a datos/secretos en servidor.
- Coste de CPU por request; necesita caché.
- La hidratación sigue siendo necesaria para interactividad.

### Streaming

Con Suspense, el servidor puede enviar el shell y completar zonas lentas después. El usuario ve algo antes. A cambio, hay que diseñar boundaries y estados de carga.

### React Server Components (RSC)

- Se ejecutan solo en el servidor.
- No mandan su código al cliente.
- Pueden leer datos y secretos directamente.
- No tienen estado ni efectos.
- Se combinan con Client Components (`"use client"`) para interacción.

Next.js App Router es el caso más conocido. La frontera server/client es una decisión de arquitectura, no un detalle.

---

## 4. SSG e islas

SSG genera HTML en build y lo sirve desde CDN. Es la opción más rápida y barata para contenido estable.

- Blogs, documentación, landings, páginas legales.
- Rebuild cuando cambia el contenido.
- ISR/revalidación para contenido que cambia sin rebuild completo.

**Astro** lleva la idea al extremo: HTML estático por defecto e islas interactivas que se hidratan solo donde se necesitan. Ideal para contenido; menos para un dashboard intensivo.

---

## 5. Frameworks

### Next.js

- App Router, Server Components, layouts, rutas.
- SSR, SSG, ISR, streaming, route handlers.
- Ecosistema enorme y despliegue integrado (Vercel y otros).
- Más superficie que aprender; no todo necesita Next.

### Remix / React Router data APIs

- Loaders/actions, formularios, estándares web.
- Mejora progresiva y menos `useEffect` de datos.
- Hoy su modelo vive en React Router.

### TanStack Start

- Full-stack type-safe sobre TanStack Router.
- Enfoque en tipado, rutas y datos.
- Ecosistema más joven; evalúa madurez.

### Astro

- Contenido primero, islas, cero JS por defecto.
- Excelente para blogs/docs; no para apps con estado intensivo.

### ¿Y Vite?

Vite + React sigue siendo una excelente elección para SPA, paneles y prototipos. No necesitas un framework full-stack para todo.

---

## 6. Matriz de decisión

| Producto | Prioridad | Estrategia probable |
|---|---|---|
| Panel interno | Interacción, auth | SPA/CSR |
| Blog/docs | SEO, velocidad | SSG (Astro/Next) |
| E-commerce | SEO + stock/precio | SSR/ISR + SSG por página |
| Landing | Velocidad | SSG |
| App colaborativa | Tiempo real | CSR + backend |
| Contenido con islas | Poco JS | Astro |

Preguntas clave:

1. ¿El contenido debe indexarse?
2. ¿Cuánto cambia y con qué frecuencia?
3. ¿Quién puede ver los datos? ¿Hay secretos?
4. ¿Dónde está la lógica de datos?
5. ¿Cuánto JS necesita el primer render?

---

## 7. Errores comunes

| Error | Consecuencia |
|---|---|
| Usar `window` en render SSR | Error o mismatch |
| Datos no deterministas en SSR | Hidratación inconsistente |
| Meter todo en Client Components | Pierdes beneficios de RSC |
| SSG con datos que cambian cada minuto | Contenido obsoleto |
| SSR sin caché | Servidor caro y lento |
| Elegir Next para una landing estática | Complejidad innecesaria |
| Ignorar el coste de hidratación | Primer render rápido, interacción lenta |

---

## 8. Práctica

1. Toma una página del tablero (lista o detalle).
2. Impleméntala en CSR (Vite) y en SSG (Astro o Next static).
3. Implementa el detalle con SSR/RSC en Next.
4. Compara:
   - HTML inicial (view-source).
   - LCP y JS transferido.
   - SEO/metadatos.
   - Complejidad del código.
5. Escribe una recomendación para un producto real.

Criterios en [`practica/README.md`](practica/README.md).

---

## 9. Checklist de dominio

- [ ] Explico CSR, SSR y SSG sin mirar.
- [ ] Sé qué es la hidratación y un mismatch.
- [ ] Distingo Server Component de Client Component.
- [ ] Sé cuándo usar streaming.
- [ ] Elijo estrategia por tipo de página.
- [ ] Comparo Next, Remix, TanStack Start y Astro.
- [ ] Justifico Vite para una SPA.
- [ ] Reconozco cuándo SSG se queda obsoleto.

## 10. Recursos

- [web.dev · Rendering on the web](https://web.dev/articles/rendering-on-the-web)
- [React · Server Components](https://react.dev/reference/rsc/server-components)
- [Next.js · Rendering](https://nextjs.org/docs/app/building-your-application/rendering)
- [React Router · Data APIs](https://reactrouter.com/start/data/custom)
- [TanStack Start](https://tanstack.com/start/latest)
- [Astro · Why Astro](https://docs.astro.build/en/concepts/why-astro/)
