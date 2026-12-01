# Fase 4 — Estilizado y librerías de UI

> Objetivo: elegir una estrategia de estilos con criterio, construir un tema consistente y usar librerías de componentes sin perder accesibilidad ni control.

**Prerrequisito:** Fase 3 cerrada.
**Examen:** [`teoria/examen.html`](teoria/examen.html) · **Reto:** [`practica/README.md`](practica/README.md)

---

## 1. El mapa de opciones

| Estrategia | Ideal para | Coste |
|---|---|---|
| CSS global | Reset, tokens, estilos base | Colisiones y cascada difícil de seguir |
| CSS Modules | Componentes con estilos acotados | Un archivo más por componente |
| Tailwind | Sistemas de utilidades y velocidad | Markup denso, curva inicial |
| CSS-in-JS (runtime) | Estilos dinámicos por props | Runtime, SSR e hidratación |
| CSS-in-JS zero-runtime | Tipado y colocalización sin runtime | Configuración de build |
| Librería UI completa | Equipos que necesitan velocidad | Opinión, peso y dependencia |

No hay una ganancia absoluta. Hay contexto: tamaño del equipo, vida del proyecto, marca, rendimiento y accesibilidad.

---

## 2. CSS Modules

Un archivo `Boton.module.css`:

```css
.boton {
  padding: 0.65rem 1rem;
  border-radius: 10px;
  background: var(--acento);
  color: white;
}

.peligro {
  composes: boton;
  background: var(--peligro);
}
```

Uso:

```jsx
import estilos from "./Boton.module.css";

export function Boton({ peligro, ...props }) {
  return (
    <button
      type="button"
      className={peligro ? estilos.peligro : estilos.boton}
      {...props}
    />
  );
}
```

- Los nombres se hashean: `.boton` no choca con otro `.boton`.
- `composes` reutiliza reglas locales.
- `:global(...)` escapa al ámbito global; úsalo poco.
- La especificidad sigue existiendo. Evita anidar tres niveles y usar `!important`.

---

## 3. Tailwind CSS

Tailwind sustituye hojas de estilos por utilidades composables:

```jsx
<button className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2">
  Guardar
</button>
```

Ventajas:

- Tokens consistentes (espaciado, color, tipografía).
- Menos CSS muerto: solo se genera lo usado.
- El diseño vive cerca del markup.

Riesgos:

- Clases largas y difíciles de leer si no extraes componentes.
- Clases dinámicas con interpolación no se detectan (`bg-${color}-500`).
- Duplicación de combinaciones; crea componentes (`Boton`, `Card`) o usa `cva`/variantes.

### Tema con custom properties

```css
:root {
  --fondo: #f7f8fc;
  --texto: #161a2b;
  --acento: #4f46e5;
}

@media (prefers-color-scheme: dark) {
  :root {
    --fondo: #0b0f19;
    --texto: #e9edf7;
    --acento: #8f96ff;
  }
}

body {
  background: var(--fondo);
  color: var(--texto);
}
```

El tema cambia tokens, no cada regla. Funciona igual con Tailwind, Modules o CSS-in-JS.

---

## 4. CSS-in-JS

```jsx
import styled from "styled-components";

const Boton = styled.button`
  padding: 0.65rem 1rem;
  border-radius: 10px;
  background: ${({ $peligro }) => ($peligro ? "#c62828" : "#4f46e5")};
  color: white;
`;
```

- Estilos colocados y props dinámicas.
- Runtime: genera clases al renderizar; en SSR hay que extraer el CSS.
- Añade peso al bundle y complejidad de hidratación.
- Alternativas zero-runtime: vanilla-extract, Linaria, StyleX.

Si eliges CSS-in-JS, define tokens y evita crear un componente estilizado por cada detalle.

---

## 5. Librerías de UI

### shadcn/ui

No es una dependencia opaca: copias el código del componente a tu repo. Se apoya en Radix + Tailwind. Ganas control y coherencia, pero asumes el mantenimiento y las actualizaciones.

### Radix UI

Primitivas **headless**: resuelven comportamiento y accesibilidad (foco, teclado, ARIA, portales) sin imponer diseño. Tú aportas los estilos. Es una excelente base para un design system propio.

### Material UI / Chakra UI

Sistemas completos y opinionados. Aceleran mucho, pero imponen tema, API y peso. Antes de adoptarlos revisa:

- Tamaño y árbol de dependencias.
- Personalización real de la marca.
- Accesibilidad de los patrones que uses.
- Coste de migrar fuera.

---

## 6. Accesibilidad y tema

- **HTML semántico primero.** Un `<button>` nativo ya es accesible; un `<div role="button">` exige reimplementar foco y teclado.
- **Foco visible siempre.** No elimines el outline sin reemplazo.
- **Modales:** foco al diálogo, foco atrapado, Escape para cerrar, retorno al disparador.
- **Contraste:** 4.5:1 para texto normal, 3:1 para grande (WCAG AA).
- **No comuniques solo con color.** Añade texto, iconos con nombre o patrones.
- **Modo oscuro:** revisa contraste y estados; no inviertas con `filter`.
- **Movimiento:** respeta `prefers-reduced-motion`.

---

## 7. Errores comunes

| Error | Consecuencia |
|---|---|
| `!important` para ganar la cascada | CSS imposible de mantener |
| Clases Tailwind construidas dinámicamente | No se generan |
| Mezclar tres sistemas de estilos | Inconsistencia y peso |
| Librería UI sin revisar accesibilidad | Modales y menús inaccesibles |
| Tema con colores hardcodeados | Modo oscuro roto |
| `outline: none` | Navegación por teclado invisible |
| Texto gris claro sobre blanco | Contraste insuficiente |

---

## 8. Práctica

Sobre el tablero de la Fase 3:

1. Define tokens (color, espaciado, radios, sombras) con custom properties.
2. Implementa tema claro/oscuro.
3. Elige **una** estrategia principal: CSS Modules o Tailwind. Justifica la decisión.
4. Crea componentes `Boton`, `Card`, `Campo` y `Badge` con variantes.
5. Añade un diálogo de confirmación accesible (puedes usar Radix o hacerlo a mano).
6. Pasa Lighthouse de accesibilidad y corrige lo que aparezca.

Criterios en [`practica/README.md`](practica/README.md).

---

## 9. Checklist de dominio

- [ ] Explico la diferencia entre CSS Modules y CSS global.
- [ ] Sé qué problema resuelven las utilidades de Tailwind.
- [ ] Evito clases dinámicas no detectables.
- [ ] Entiendo el trade-off de CSS-in-JS con runtime.
- [ ] Distingo primitiva headless de librería completa.
- [ ] Implemento un tema con tokens y modo oscuro.
- [ ] Gestiono foco en un modal.
- [ ] Reviso contraste y no dependo solo del color.
- [ ] No uso `!important` como herramienta diaria.

## 10. Recursos

- [React · Styling and CSS](https://react.dev/learn#styling-and-css)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [CSS Modules](https://github.com/css-modules/css-modules)
- [shadcn/ui](https://ui.shadcn.com/docs)
- [Radix UI](https://www.radix-ui.com/primitives)
- [MUI](https://mui.com/material-ui/getting-started/)
- [Chakra UI](https://chakra-ui.com/docs)
- [WCAG 2.2](https://www.w3.org/WAI/WCAG22/quickref/)
