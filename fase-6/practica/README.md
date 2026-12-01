# Reto — Fase 6: calidad y tipos

## Objetivo

Dejar el tablero listo para un equipo: lint/formato automáticos, tests útiles, estado global justificado y TypeScript estricto.

## Entregable

- ESLint + Prettier (o Biome) con script `lint` y `format`.
- Husky + lint-staged funcionando.
- Tests unitarios, de integración y un E2E.
- Estado global con Zustand **o** Redux Toolkit, con justificación.
- Proyecto migrado a TypeScript con `strict`.

## Requisitos

### Calidad

- [ ] `npm run lint` falla con errores reales y pasa en verde.
- [ ] `npm run format` deja el código estable.
- [ ] No hay reglas de formato en ESLint que peleen con Prettier.
- [ ] Pre-commit ejecuta lint-staged.
- [ ] CI (o script `verify`) ejecuta lint + tests + build.

### Testing

- [ ] Test del reducer/acciones.
- [ ] Test del formulario: válido, inválido y error de envío.
- [ ] Test de filtros y contador.
- [ ] Test de persistencia (mock de `localStorage`).
- [ ] Test de integración con RTL usando roles/labels.
- [ ] Un E2E de crear → completar → recargar → ver persistido.
- [ ] Sin `testId` salvo justificación.
- [ ] Sin snapshots gigantes.

### Estado global

- [ ] Identifica qué estado es local, compartido y de servidor.
- [ ] Implementa un store para el estado compartido real.
- [ ] Usa selectores para evitar re-renders.
- [ ] No duplica server state en el store.
- [ ] Documenta por qué Zustand o RTK, y qué descartaste.

### TypeScript

- [ ] `strict: true`.
- [ ] Props y estado tipados.
- [ ] Respuestas de API con `unknown` + validación.
- [ ] Esquema Zod y `z.infer` para el formulario.
- [ ] Sin `any` en el código de aplicación.
- [ ] `tsc --noEmit` en verde.

## Criterios de aceptación

- [ ] Un cambio de estilo no rompe tests.
- [ ] Un cambio de implementación interno no rompe tests de comportamiento.
- [ ] El E2E es estable y usa esperas por condición.
- [ ] El store no se convierte en una bolsa de todo.
- [ ] Los tipos no se duplican entre formulario, API y estado.
- [ ] El proyecto se puede clonar e instalar en un solo comando.

## Retos extra

1. Añade cobertura y un umbral mínimo razonable.
2. Añade un test de accesibilidad con `jest-axe`.
3. Configura Renovate/Dependabot.
4. Añade un análisis de bundle al CI.
5. Migra una parte a `zod` + `react-hook-form` tipado.

## Autoevaluación

1. ¿Qué test te dio más confianza y cuál solo ruido?
2. ¿Qué estado sacaste del store y por qué?
3. ¿Qué error de tipos encontró TypeScript que antes era runtime?
4. ¿Qué regla de lint te obligó a mejorar el diseño?
5. ¿Qué parte del flujo cubre el E2E que no cubre integración?

## Siguiente fase

La Fase 7 cambia el modelo de renderizado: CSR, SSR, SSG y frameworks como Next.js, Remix, TanStack Start y Astro.
