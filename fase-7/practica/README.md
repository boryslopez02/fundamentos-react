# Reto — Fase 7: la misma página, tres estrategias

## Objetivo

Comparar CSR, SSR y SSG con la misma funcionalidad y decidir con datos qué estrategia encaja en un producto.

## Entregable

Tres implementaciones de la página de detalle de una tarea (o de un catálogo):

1. **CSR** con Vite + React.
2. **SSR/RSC** con Next.js App Router.
3. **SSG** con Astro o Next static export.

Más un informe `COMPARATIVA.md`.

## Requisitos

### Funcionalidad común

- [ ] Página de detalle con título, descripción y estado.
- [ ] Datos desde un JSON local o una API pública.
- [ ] Enlace de vuelta a la lista.
- [ ] Metadatos (`title`, description).
- [ ] Estado de error/404.

### CSR

- [ ] `view-source` muestra solo el shell.
- [ ] La página funciona tras cargar el JS.
- [ ] Mide el JS transferido.

### SSR/RSC

- [ ] El HTML inicial contiene el contenido.
- [ ] Un Server Component lee los datos.
- [ ] La interactividad (si la hay) está en un Client Component.
- [ ] No hay hydration mismatch en consola.
- [ ] Mide TTFB/LCP.

### SSG

- [ ] El HTML se genera en build.
- [ ] Se sirve estático.
- [ ] Explica cómo actualizarías el contenido.
- [ ] Mide el JS transferido.

## Informe

`COMPARATIVA.md` debe incluir:

1. Captura de `view-source` de cada estrategia.
2. Tamaño de HTML y JS inicial.
3. LCP/TTFB medidos (aunque sea local).
4. Complejidad: líneas/archivos/decisiones.
5. Cuándo elegirías cada una.
6. Qué estrategia usarías para:
   - Un blog.
   - Un panel de admin.
   - Un e-commerce con stock.
   - Una landing de campaña.

## Criterios de aceptación

- [ ] Las tres versiones muestran el mismo contenido.
- [ ] El HTML inicial de SSR/SSG es distinto del CSR (comprobado).
- [ ] No hay errores de hidratación.
- [ ] La comparación usa números, no impresiones.
- [ ] La recomendación final está justificada.

## Retos extra

1. Añade ISR/revalidación a la versión Next.
2. Añade una isla interactiva en Astro.
3. Mide con CPU throttling y red lenta.
4. Añade un formulario con Server Action o action de Remix.
5. Prueba despliegue estático vs servidor.

## Autoevaluación

1. ¿Qué estrategia tuvo mejor LCP y por qué?
2. ¿Qué coste de servidor añade SSR?
3. ¿Qué parte de la página necesita JavaScript?
4. ¿Qué pasa si el contenido cambia cada minuto?
5. ¿Elegirías Next para una landing? ¿Por qué?

## Siguiente fase

La Fase 8 amplía el ecosistema: animaciones, 3D, tablas, i18n, runtimes, móvil y escritorio.
