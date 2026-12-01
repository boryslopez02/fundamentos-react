# Fase 8 — Ecosistema avanzado y multiplataforma

> Objetivo: conocer las herramientas que resuelven problemas específicos y elegirlas por necesidad, no por catálogo. Esta fase es un mapa: profundizarás según el producto.

**Prerrequisito:** Fase 7 cerrada.
**Examen:** [`teoria/examen.html`](teoria/examen.html) · **Reto:** [`practica/README.md`](practica/README.md)

---

## 1. Animación

### Framer Motion / Motion

API declarativa para React:

```jsx
import { motion, AnimatePresence } from "motion/react";

<AnimatePresence>
  {abierto && (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.2 }}
    />
  )}
</AnimatePresence>;
```

- Variantes, animaciones de layout, gestos y `AnimatePresence`.
- Respeta `prefers-reduced-motion` (compruébalo tú también).
- Para hover/transiciones simples, CSS suele bastar.

### React Spring

Física de muelles (`useSpring`, `useTransition`). Movimiento natural e interrumpible. Buena para arrastres, listas y transiciones orgánicas.

### GSAP

Timelines imperativas de alto control, plugins y secuencias complejas. Se integra con refs y `useGSAP`. Para animaciones simples, es demasiado.

**Regla:** anima con propósito (feedback, continuidad, jerarquía), no para decorar cada píxel.

---

## 2. 3D

### React Three Fiber (R3F)

Three.js con componentes:

```jsx
<Canvas>
  <ambientLight intensity={0.6} />
  <mesh rotation={[0.4, 0.6, 0]}>
    <boxGeometry />
    <meshStandardMaterial color="hotpink" />
  </mesh>
</Canvas>
```

- `useFrame` para el loop.
- Necesitas entender cámaras, luces, materiales, geometrías y draw calls.
- Rendimiento: instancing, LOD, límites de píxeles, carga diferida.
- React Babylon es otra opción si el equipo ya usa Babylon.

No uses 3D para un icono que se puede hacer con SVG/CSS.

---

## 3. Tablas y datos masivos

### TanStack Table

Headless: te da el modelo (columnas, sorting, filtering, pagination, grouping) y tú renderizas. Ideal para design systems y control total. Más trabajo de UI y accesibilidad.

### AG Grid

Cuadrícula completa con edición, filtros, agrupación, pivots y funciones enterprise. Muy potente, con peso y coste. Úsala si el producto es intensivo en datos y el coste está justificado.

### Virtualización

Renderiza solo lo visible (`@tanstack/react-virtual`, `react-window`). Mantiene el DOM pequeño con miles de filas. Complica altura variable, búsqueda, foco y accesibilidad. Mide antes.

---

## 4. Internacionalización

### i18next

- Namespaces por dominio (`common`, `tareas`, `errores`).
- Interpolación, plurales, contexto y detección de idioma.
- Carga bajo demanda de traducciones.
- Framework-agnóstico; `react-i18next` lo integra.

### React Intl / FormatJS

Mensajes ICU, fechas, números y plurales con `Intl`. Ideal si necesitas formato avanzado y mensajes complejos.

### Reglas

- No concatenes frases traducidas; usa mensajes completos con variables.
- No formatees fechas/monedas a mano.
- Deja espacio para textos más largos.
- Prueba con seudolocalización y RTL.
- El idioma no es solo texto: fechas, números, monedas y dirección.

---

## 5. Runtimes

| Runtime | Fortaleza | A tener en cuenta |
|---|---|---|
| Node.js | Ecosistema maduro, LTS | Más configuración para TS moderno |
| Bun | Velocidad, runtime + bundler + test + package manager | Compatibilidad y madurez variable |
| Deno | Seguridad por permisos, APIs web, TS | Ecosistema y compatibilidad npm |

**Fresh** es un framework de Deno con islas, similar en espíritu a Astro. Evalúa madurez y necesidad antes de migrar.

No migres un backend estable por moda. Mide arranque, tests, compatibilidad y equipo.

---

## 6. Móvil y escritorio

### React Native

- Componentes nativos, Flexbox, sin DOM/CSS.
- Navegación, gestos, permisos y build nativo.
- Un código para iOS/Android, con diferencias reales de plataforma.

### Expo

- Tooling, development builds, módulos y EAS (build/submit/update).
- Managed → prebuild/bare cuando necesitas control nativo.
- No elimina la necesidad de entender Xcode/Android.

### Electron

- Chromium + Node empaquetados.
- Consistencia y ecosistema; binarios y memoria grandes.
- Seguridad: contexto aislado, preload, no exponer Node al renderer.

### Tauri

- Webview del sistema + núcleo Rust.
- Binarios más ligeros; comandos y permisos explícitos.
- Compatibilidad del webview varía por plataforma.

### ¿Web, móvil o escritorio?

Empieza por el usuario y el problema. Una PWA puede bastar; React Native encaja si necesitas hardware/notificaciones nativas; Electron/Tauri si necesitas acceso al sistema y una app instalable.

---

## 7. Matriz de decisión

| Necesidad | Herramienta probable |
|---|---|
| Microinteracciones | CSS |
| Animaciones de layout/gestos | Motion/Framer Motion |
| Timelines complejos | GSAP |
| Escena 3D | R3F / Babylon |
| Tabla con lógica propia | TanStack Table |
| Cuadrícula enterprise | AG Grid |
| Miles de filas | Virtualización |
| App multi-idioma | i18next / React Intl |
| Móvil nativo | React Native + Expo |
| Escritorio instalable | Tauri / Electron |

---

## 8. Errores comunes

| Error | Consecuencia |
|---|---|
| Animar todo | Distracción y problemas de rendimiento |
| Ignorar reduced motion | Accesibilidad |
| 3D para algo que es CSS/SVG | Peso y complejidad |
| Virtualizar sin medir | Complejidad innecesaria |
| Tabla headless sin accesibilidad | Tabla inusable con teclado |
| Concatenar traducciones | Frases rotas en otros idiomas |
| Migrar a Bun/Deno por moda | Riesgos de compatibilidad |
| Usar Electron para todo | Binarios enormes |

---

## 9. Práctica

Elige **una** ruta y construye un prototipo pequeño:

- **A. Animación:** transiciones de lista + modal con Motion y reduced motion.
- **B. Datos:** tabla de 5.000 filas con TanStack Table + virtualización.
- **C. i18n:** tablero en español/inglés con fechas, plurales y cambio de idioma.
- **D. Multiplataforma:** una pantalla del tablero en React Native/Expo o en Tauri.

Documenta la decisión y el coste. Criterios en [`practica/README.md`](practica/README.md).

---

## 10. Checklist de dominio

- [ ] Elijo animación CSS, Motion, Spring o GSAP según el caso.
- [ ] Respeto `prefers-reduced-motion`.
- [ ] Explico qué aporta R3F y qué sigue siendo Three.js.
- [ ] Distingo TanStack Table de AG Grid.
- [ ] Sé cuándo virtualizar.
- [ ] Uso namespaces y plurales en i18n.
- [ ] Formateo fechas/números con `Intl`.
- [ ] Comparo Node, Bun y Deno sin dogma.
- [ ] Distingo React Native de React DOM.
- [ ] Comparo Electron y Tauri por requisitos.

## 11. Recursos

- [Motion](https://motion.dev/docs/react)
- [React Spring](https://www.react-spring.dev/)
- [GSAP](https://gsap.com/docs/v3/)
- [React Three Fiber](https://r3f.docs.pmnd.rs/)
- [TanStack Table](https://tanstack.com/table/latest)
- [TanStack Virtual](https://tanstack.com/virtual/latest)
- [i18next](https://www.i18next.com/)
- [FormatJS](https://formatjs.io/)
- [Bun](https://bun.sh/docs) · [Deno](https://docs.deno.com/)
- [React Native](https://reactnative.dev/docs/getting-started) · [Expo](https://docs.expo.dev/)
- [Electron](https://www.electronjs.org/docs/latest/) · [Tauri](https://v2.tauri.app/)
