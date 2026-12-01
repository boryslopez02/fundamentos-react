/*
 * Banco de preguntas — Fase 1
 * 44 preguntas: 12 HTML + 14 CSS + 18 JavaScript.
 * Cada pregunta tiene una sola respuesta correcta.
 * `correcta` es el índice (0-3) dentro de `opciones`.
 */
window.BANCO_PREGUNTAS = [
  /* ───────────────────────── HTML ───────────────────────── */
  {
    id: "html-01",
    area: "HTML",
    nivel: "base",
    pregunta: "¿Qué función cumple `<!DOCTYPE html>` al inicio de un documento?",
    opciones: [
      "Importa la hoja de estilos principal.",
      "Activa el modo estándar de renderizado del navegador.",
      "Declara el idioma del documento.",
      "Carga automáticamente los módulos JavaScript.",
    ],
    correcta: 1,
    explicacion:
      "Sin doctype, algunos navegadores entran en «quirks mode» y aplican reglas de layout antiguas. El idioma se declara con `lang` en `<html>`; el doctype no carga ningún recurso.",
    ref: {
      texto: "MDN · Doctype",
      url: "https://developer.mozilla.org/es/docs/Glossary/Doctype",
    },
  },
  {
    id: "html-02",
    area: "HTML",
    nivel: "base",
    pregunta:
      "¿Qué elemento debe contener el contenido principal y único de la página (una sola vez por documento)?",
    opciones: ["`<section>`", "`<main>`", "`<article>`", "`<div id=\"main\">`"],
    correcta: 1,
    explicacion:
      "`<main>` define el landmark principal y debe aparecer una sola vez. `<section>` agrupa contenido temáticamente y `<article>` representa una pieza autocontenida; un `<div>` no aporta semántica.",
    ref: {
      texto: "MDN · <main>",
      url: "https://developer.mozilla.org/es/docs/Web/HTML/Element/main",
    },
  },
  {
    id: "html-03",
    area: "HTML",
    nivel: "base",
    pregunta:
      "Tienes un post de blog que podría publicarse por separado en un feed. ¿Qué elemento es el más adecuado para envolverlo?",
    opciones: ["`<section>`", "`<article>`", "`<aside>`", "`<div>`"],
    correcta: 1,
    explicacion:
      "`<article>` representa una composición autocontenida que tendría sentido por sí sola (post, noticia, tarjeta de producto). `<section>` sería para una agrupación temática dentro de la página.",
    ref: {
      texto: "MDN · <article>",
      url: "https://developer.mozilla.org/es/docs/Web/HTML/Element/article",
    },
  },
  {
    id: "html-04",
    area: "HTML",
    nivel: "base",
    pregunta: "¿Cuál es el `alt` correcto para una imagen puramente decorativa?",
    opciones: [
      '`alt="decoración"`',
      '`alt="imagen decorativa"`',
      '`alt=""` (vacío)',
      "Omitir el atributo `alt` por completo",
    ],
    correcta: 2,
    explicacion:
      "Un `alt` vacío indica a los lectores de pantalla que ignoren la imagen. Omitir el atributo hace que algunos lectores anuncien el nombre del archivo; un texto como «decoración» añade ruido sin información.",
    ref: {
      texto: "MDN · <img>",
      url: "https://developer.mozilla.org/es/docs/Web/HTML/Element/img",
    },
  },
  {
    id: "html-05",
    area: "HTML",
    nivel: "base",
    pregunta:
      "¿Qué atributo del `<label>` lo asocia con `<input id=\"correo\">`?",
    opciones: ["`name`", "`for`", "`id`", "`placeholder`"],
    correcta: 1,
    explicacion:
      "`<label for=\"correo\">` se vincula con el input cuyo `id` es `correo`. Al hacer clic en el label se enfoca el campo y los lectores de pantalla anuncian el nombre accesible. `name` es para el envío del formulario.",
    ref: {
      texto: "MDN · <label>",
      url: "https://developer.mozilla.org/es/docs/Web/HTML/Element/label",
    },
  },
  {
    id: "html-06",
    area: "HTML",
    nivel: "medio",
    pregunta:
      "En `<form><button>Guardar</button></form>`, ¿qué ocurre al hacer clic y cómo se evita?",
    opciones: [
      'Se envía el formulario; se evita con `type="button"`.',
      'Se envía el formulario; se evita con `type="reset"`.',
      "No pasa nada: los botones nunca envían formularios.",
      'Se envía el formulario; se evita con `disabled`.',
    ],
    correcta: 0,
    explicacion:
      "Dentro de un formulario, el tipo por defecto de `<button>` es `submit`. Si el botón no debe enviar, declara `type=\"button\"` de forma explícita. `type=\"reset\"` reinicia los campos y `disabled` solo lo desactiva.",
    ref: {
      texto: "MDN · <button>",
      url: "https://developer.mozilla.org/es/docs/Web/HTML/Element/button",
    },
  },
  {
    id: "html-07",
    area: "HTML",
    nivel: "base",
    pregunta:
      "¿Para qué sirve `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">`?",
    opciones: [
      "Mejora el posicionamiento SEO de la página.",
      "Hace que el layout use el ancho real del dispositivo y una escala inicial de 1 en móviles.",
      "Carga las fuentes del sistema más rápido.",
      "Activa automáticamente el tema oscuro.",
    ],
    correcta: 1,
    explicacion:
      "Sin esta etiqueta, los móviles simulan un viewport de ~980 px y reducen la página. `width=device-width` usa el ancho real y `initial-scale=1` evita el zoom inicial. No tiene relación con SEO ni con temas.",
    ref: {
      texto: "MDN · Viewport meta tag",
      url: "https://developer.mozilla.org/es/docs/Web/HTML/Viewport_meta_tag",
    },
  },
  {
    id: "html-08",
    area: "HTML",
    nivel: "base",
    pregunta:
      "Después de un `<h1>`, ¿cuál es la práctica correcta para el siguiente nivel de subtítulo?",
    opciones: ["`<h3>`", "`<h2>`", "`<h4>`", "Otro `<h1>`"],
    correcta: 1,
    explicacion:
      "La jerarquía debe ser secuencial: h1 → h2 → h3. No se salta un nivel para conseguir un tamaño visual; el tamaño se controla con CSS. Los encabezados construyen el índice que usan los lectores de pantalla.",
    ref: {
      texto: "MDN · Heading elements",
      url: "https://developer.mozilla.org/es/docs/Web/HTML/Element/Heading_Elements",
    },
  },
  {
    id: "html-09",
    area: "HTML",
    nivel: "base",
    pregunta:
      "Un bloque con enlaces a las secciones principales de la página debería ir dentro de…",
    opciones: ["`<nav>`", "`<menu>`", "`<div>`", "`<aside>`"],
    correcta: 0,
    explicacion:
      "`<nav>` define un landmark de navegación para enlaces importantes. `<menu>` está pensado para listas de comandos, no para navegación; `<aside>` es contenido tangencial.",
    ref: {
      texto: "MDN · <nav>",
      url: "https://developer.mozilla.org/es/docs/Web/HTML/Element/nav",
    },
  },
  {
    id: "html-10",
    area: "HTML",
    nivel: "medio",
    pregunta:
      "¿Qué combinación activa la validación nativa básica de un correo obligatorio?",
    opciones: [
      'Solo `type="email"`',
      "Solo `required`",
      '`type="email" required`',
      '`pattern="email"`',
    ],
    correcta: 2,
    explicacion:
      "`type=\"email\"` valida el formato y `required` impide el envío vacío; juntos dan la validación nativa básica. El navegador bloquea el submit y muestra un mensaje. Aun así, la validación definitiva debe repetirse en el servidor.",
    ref: {
      texto: "MDN · Validación de formularios",
      url: "https://developer.mozilla.org/es/docs/Learn/Forms/Form_validation",
    },
  },
  {
    id: "html-11",
    area: "HTML",
    nivel: "medio",
    pregunta: "¿Cuándo es apropiado usar `aria-label`?",
    opciones: [
      "En todos los botones, para asegurar que tienen nombre.",
      "Cuando un control no tiene un nombre accesible visible, por ejemplo un botón que solo muestra un icono.",
      "Para cambiar el color y el tamaño de un elemento.",
      "En lugar de `alt` en todas las imágenes.",
    ],
    correcta: 1,
    explicacion:
      "`aria-label` aporta un nombre accesible cuando no hay texto visible, como un botón con solo un icono. Si existe texto visible, es mejor usarlo. No sustituye a `alt` ni tiene efecto visual.",
    ref: {
      texto: "MDN · aria-label",
      url: "https://developer.mozilla.org/es/docs/Web/Accessibility/ARIA/Attributes/aria-label",
    },
  },
  {
    id: "html-12",
    area: "HTML",
    nivel: "base",
    pregunta:
      "¿Qué estructura es semánticamente correcta para una imagen con su leyenda?",
    opciones: [
      "`<figure><img …><figcaption>…</figcaption></figure>`",
      "`<div><img …><p>…</p></div>`",
      "`<aside><img …><caption>…</caption></aside>`",
      "`<picture><img …><legend>…</legend></picture>`",
    ],
    correcta: 0,
    explicacion:
      "`<figure>` agrupa contenido ilustrativo y `<figcaption>` aporta su leyenda. `<caption>` pertenece a las tablas y `<legend>` a los `fieldset` de formularios.",
    ref: {
      texto: "MDN · <figure>",
      url: "https://developer.mozilla.org/es/docs/Web/HTML/Element/figure",
    },
  },

  /* ───────────────────────── CSS ───────────────────────── */
  {
    id: "css-01",
    area: "CSS",
    nivel: "base",
    pregunta:
      "Con `box-sizing: content-box`, un elemento tiene `width: 200px`, `padding: 20px` y `border: 5px`. ¿Cuánto mide su caja total horizontal?",
    opciones: ["200 px", "240 px", "250 px", "260 px"],
    correcta: 2,
    explicacion:
      "Con `content-box`, el width solo mide el contenido: 200 + 20·2 (padding) + 5·2 (bordes) = 250 px. El margen no forma parte de la caja para este cálculo.",
    ref: {
      texto: "MDN · box-sizing",
      url: "https://developer.mozilla.org/es/docs/Web/CSS/box-sizing",
    },
  },
  {
    id: "css-02",
    area: "CSS",
    nivel: "base",
    pregunta:
      "Con `box-sizing: border-box` y el mismo elemento (`width: 200px`, `padding: 20px`, `border: 5px`), ¿cuánto mide el área de contenido?",
    opciones: ["200 px", "160 px", "150 px", "140 px"],
    correcta: 2,
    explicacion:
      "`border-box` incluye padding y borde dentro del width: 200 − 40 − 10 = 150 px de contenido. Por eso se usa un reset global a `border-box`: el tamaño declarado es el tamaño real de la caja.",
    ref: {
      texto: "MDN · box-sizing",
      url: "https://developer.mozilla.org/es/docs/Web/CSS/box-sizing",
    },
  },
  {
    id: "css-03",
    area: "CSS",
    nivel: "medio",
    pregunta:
      "¿Qué regla gana entre `#nav .item a` (A), `.menu .item a` (B) y `a:hover` (C), si las tres apuntan al mismo enlace?",
    opciones: ["La regla A", "La regla B", "La regla C", "Empate: gana la última declarada"],
    correcta: 0,
    explicacion:
      "Especificidad (IDs, clases/atributos/pseudoclases, elementos): A = (1,1,1), B = (0,2,1), C = (0,1,1). Gana A por el ID. `:hover` cuenta como clase. Si hubiera empate, ganaría la que aparece más abajo en el CSS.",
    ref: {
      texto: "MDN · Especificidad",
      url: "https://developer.mozilla.org/es/docs/Web/CSS/Specificity",
    },
  },
  {
    id: "css-04",
    area: "CSS",
    nivel: "base",
    pregunta:
      "Con `display: flex` y `flex-direction: row`, ¿qué combinación centra el contenido en ambos ejes?",
    opciones: [
      "`justify-content: center; align-items: center;`",
      "`align-content: center; justify-items: center;`",
      "`text-align: center; vertical-align: middle;`",
      "`place-self: center;`",
    ],
    correcta: 0,
    explicacion:
      "En fila, el eje principal es horizontal: `justify-content` lo distribuye. El eje transversal es vertical: `align-items` lo alinea. `justify-items` y `align-content` son de Grid o de líneas múltiples.",
    ref: {
      texto: "MDN · Flexbox",
      url: "https://developer.mozilla.org/es/docs/Web/CSS/CSS_Flexible_Box_Layout/Basic_Concepts_of_Flexbox",
    },
  },
  {
    id: "css-05",
    area: "CSS",
    nivel: "medio",
    pregunta: "¿A qué equivale el atajo `flex: 1`?",
    opciones: ["`flex-grow: 1; flex-shrink: 0; flex-basis: auto;`", "`flex-grow: 1; flex-shrink: 1; flex-basis: auto;`", "`flex-grow: 1; flex-shrink: 1; flex-basis: 0%;`", "`flex-grow: 0; flex-shrink: 0; flex-basis: 1px;`"],
    correcta: 2,
    explicacion:
      "`flex: 1` equivale a `1 1 0%`: el elemento puede crecer y encogerse, y parte de base 0, por lo que los elementos se reparten el espacio disponible a partes iguales. `flex: auto` sería `1 1 auto`.",
    ref: {
      texto: "MDN · flex",
      url: "https://developer.mozilla.org/es/docs/Web/CSS/flex",
    },
  },
  {
    id: "css-06",
    area: "CSS",
    nivel: "medio",
    pregunta:
      "¿Qué consigue `grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))`?",
    opciones: [
      "Exactamente tres columnas de 240 px.",
      "Columnas responsivas de mínimo 240 px que se reparten el espacio y se reacomodan solas.",
      "Una sola columna de 240 px fija.",
      "Columnas de máximo 240 px que nunca crecen.",
    ],
    correcta: 1,
    explicacion:
      "Cada pista mide al menos 240 px y como máximo una fracción del espacio libre. `auto-fit` crea tantas columnas como quepan y las colapsa cuando no hay contenido. Es la base de una cuadrícula responsiva sin media queries.",
    ref: {
      texto: "MDN · grid-template-columns",
      url: "https://developer.mozilla.org/es/docs/Web/CSS/grid-template-columns",
    },
  },
  {
    id: "css-07",
    area: "CSS",
    nivel: "medio",
    pregunta: "Un elemento con `position: absolute` se posiciona respecto a…",
    opciones: [
      "el viewport, siempre.",
      "su elemento padre directo, siempre.",
      "el ancestro posicionado más cercano; si no existe, el bloque contenedor inicial.",
      "el `<body>`, siempre.",
    ],
    correcta: 2,
    explicacion:
      "`absolute` busca el ancestro más cercano con `position` distinta de `static` (relative, absolute, fixed, sticky). Si no encuentra ninguno, usa el bloque contenedor inicial. Por eso el patrón habitual es `position: relative` en el padre.",
    ref: {
      texto: "MDN · position",
      url: "https://developer.mozilla.org/es/docs/Web/CSS/position",
    },
  },
  {
    id: "css-08",
    area: "CSS",
    nivel: "medio",
    pregunta: "`position: fixed` ancla el elemento, normalmente, respecto a…",
    opciones: ["el viewport", "el ancestro relativo más cercano", "el `<main>`", "la última sección"],
    correcta: 0,
    explicacion:
      "`fixed` se ancla al viewport y no se mueve con el scroll. Excepción: si un ancestro tiene `transform`, `filter` o `perspective`, ese ancestro pasa a ser el bloque contenedor.",
    ref: {
      texto: "MDN · position",
      url: "https://developer.mozilla.org/es/docs/Web/CSS/position",
    },
  },
  {
    id: "css-09",
    area: "CSS",
    nivel: "base",
    pregunta: "¿Cuál es la diferencia entre `rem` y `em`?",
    opciones: [
      "`rem` es relativo al tamaño de fuente del elemento; `em` al de la raíz.",
      "`rem` es relativo al tamaño de fuente de la raíz; `em` al del elemento actual.",
      "Son sinónimos.",
      "`rem` solo sirve para márgenes y `em` solo para fuentes.",
    ],
    correcta: 1,
    explicacion:
      "`1rem` = tamaño de fuente de `<html>` (normalmente 16 px). `1em` = tamaño de fuente del elemento en ese contexto, por lo que puede acumularse si se anidan. Para espaciados predecibles se suele preferir `rem`.",
    ref: {
      texto: "MDN · Unidades CSS",
      url: "https://developer.mozilla.org/es/docs/Web/CSS/CSS_values_and_units",
    },
  },
  {
    id: "css-10",
    area: "CSS",
    nivel: "base",
    pregunta: "¿Qué media query sigue el enfoque mobile-first?",
    opciones: [
      "`@media (max-width: 768px) { … }`",
      "`@media (min-width: 768px) { … }`",
      "`@media (orientation: landscape) { … }`",
      "`@media print { … }`",
    ],
    correcta: 1,
    explicacion:
      "Mobile-first escribe primero los estilos base para móvil y luego añade mejoras con `min-width`. `max-width` es el enfoque inverso (desktop-first).",
    ref: {
      texto: "MDN · Media queries",
      url: "https://developer.mozilla.org/es/docs/Web/CSS/CSS_media_queries/Using_media_queries",
    },
  },
  {
    id: "css-11",
    area: "CSS",
    nivel: "medio",
    pregunta: "¿Qué diferencia hay entre `display: none` y `visibility: hidden`?",
    opciones: [
      "Son equivalentes.",
      "`display: none` quita el elemento del layout y del árbol de accesibilidad; `visibility: hidden` conserva su espacio.",
      "`visibility: hidden` elimina el elemento del layout; `display: none` conserva el espacio.",
      "Solo `visibility: hidden` lo oculta a los lectores de pantalla.",
    ],
    correcta: 1,
    explicacion:
      "`display: none` deja de generar caja: no ocupa espacio y se excluye del árbol de accesibilidad. `visibility: hidden` mantiene el hueco reservado, aunque tampoco se anuncia. Para ocultar solo visualmente sin perder accesibilidad existe `sr-only`.",
    ref: {
      texto: "MDN · display",
      url: "https://developer.mozilla.org/es/docs/Web/CSS/display",
    },
  },
  {
    id: "css-12",
    area: "CSS",
    nivel: "medio",
    pregunta: "¿Cuál es la mejor práctica para el foco del teclado?",
    opciones: [
      "`outline: none` en todos los elementos.",
      "Personalizar `:focus-visible` manteniendo un indicador claro.",
      "Eliminar el foco con `tabindex=\"-1\"`.",
      "Ocultar el elemento con `display: none` al enfocarlo.",
    ],
    correcta: 1,
    explicacion:
      "Nunca se elimina el foco sin reemplazo: es la única pista para quien navega con teclado. `:focus-visible` permite mostrar un anillo claro cuando el foco llega por teclado y evitar el anillo en clics de ratón.",
    ref: {
      texto: "MDN · :focus-visible",
      url: "https://developer.mozilla.org/es/docs/Web/CSS/:focus-visible",
    },
  },
  {
    id: "css-13",
    area: "CSS",
    nivel: "base",
    pregunta:
      "Si `--marca` no está definida, ¿qué color aplica `color: var(--marca, #333)`?",
    opciones: ["Ninguno: la declaración es inválida.", "Hereda el color del padre.", "#333", "Transparente."],
    correcta: 2,
    explicacion:
      "El segundo argumento de `var()` es el valor de respaldo y se usa cuando la custom property no existe o es inválida. Sin respaldo, la propiedad quedaría sin valor (se comportaría como `inherit` o el valor inicial según el caso).",
    ref: {
      texto: "MDN · Custom properties",
      url: "https://developer.mozilla.org/es/docs/Web/CSS/Using_CSS_custom_properties",
    },
  },
  {
    id: "css-14",
    area: "CSS",
    nivel: "medio",
    pregunta: "¿Qué hace `font-size: clamp(1rem, 2.5vw, 2rem)`?",
    opciones: [
      "Usa 1rem como mínimo, 2.5vw como valor preferido y 2rem como máximo.",
      "Usa siempre 2.5vw.",
      "Usa 2rem como mínimo y 1rem como máximo.",
      "Redondea el tamaño al múltiplo de 2rem más cercano.",
    ],
    correcta: 0,
    explicacion:
      "`clamp(mínimo, preferido, máximo)` limita un valor fluido. Aquí el texto nunca baja de 1rem ni sube de 2rem, y entre ambos crece con el ancho del viewport (2.5vw).",
    ref: {
      texto: "MDN · clamp()",
      url: "https://developer.mozilla.org/es/docs/Web/CSS/clamp",
    },
  },

  /* ───────────────────── JavaScript ───────────────────── */
  {
    id: "js-01",
    area: "JS",
    nivel: "base",
    pregunta: "¿Qué devuelve `typeof null`?",
    opciones: ['"null"', '"object"', '"undefined"', '"boolean"'],
    correcta: 1,
    explicacion:
      "Es un comportamiento histórico de JavaScript: `typeof null` devuelve `\"object\"`. Para comprobar null usa `valor === null`; para objetos reales, `typeof valor === \"object\" && valor !== null`.",
    ref: {
      texto: "MDN · typeof",
      url: "https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/typeof",
    },
  },
  {
    id: "js-02",
    area: "JS",
    nivel: "base",
    pregunta: "¿Cuál es el resultado de `null == undefined` y de `null === undefined`?",
    opciones: [
      "`true` y `true`",
      "`true` y `false`",
      "`false` y `false`",
      "`false` y `true`",
    ],
    correcta: 1,
    explicacion:
      "La igualdad débil (`==`) considera `null` y `undefined` equivalentes. La estricta (`===`) exige mismo tipo y valor, así que devuelve `false`. Regla práctica: usa siempre `===`.",
    ref: {
      texto: "MDN · Igualdad",
      url: "https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/Equality",
    },
  },
  {
    id: "js-03",
    area: "JS",
    nivel: "medio",
    pregunta: "¿Qué devuelve `0 == \"\"`?",
    opciones: ["`true`", "`false`", "`NaN`", "Lanza un TypeError"],
    correcta: 0,
    explicacion:
      "Con `==`, el string vacío se convierte a número 0 y la comparación es verdadera. Con `===` sería `false` porque los tipos difieren. Esta coerción implícita es una de las razones para preferir igualdad estricta.",
    ref: {
      texto: "MDN · Igualdad",
      url: "https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/Equality",
    },
  },
  {
    id: "js-04",
    area: "JS",
    nivel: "base",
    pregunta: "¿Cuál afirmación sobre `const` es correcta?",
    opciones: [
      "Hace que objetos y arrays sean inmutables.",
      "Impide reasignar la variable, pero no mutar el contenido de un objeto o array.",
      "Es exactamente igual que `let`.",
      "Declara la variable en el ámbito global siempre.",
    ],
    correcta: 1,
    explicacion:
      "`const` fija la referencia, no el valor. `const lista = []; lista.push(1)` es válido; `lista = []` lanza TypeError. Para inmutabilidad real hay que congelar (`Object.freeze`) o trabajar sin mutar.",
    ref: {
      texto: "MDN · const",
      url: "https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Statements/const",
    },
  },
  {
    id: "js-05",
    area: "JS",
    nivel: "medio",
    pregunta: "¿Qué imprime este código?",
    codigo: `for (var i = 0; i < 3; i++) {
  // bucle vacío
}
console.log(i);`,
    opciones: ["`3`", "`undefined`", "`ReferenceError`", "`0`"],
    correcta: 0,
    explicacion:
      "`var` tiene ámbito de función (o global), no de bloque. Al terminar el bucle, `i` vale 3 y sigue existiendo. Con `let`, el `console.log` exterior lanzaría `ReferenceError` porque `i` solo vive dentro del for.",
    ref: {
      texto: "MDN · var",
      url: "https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Statements/var",
    },
  },
  {
    id: "js-06",
    area: "JS",
    nivel: "medio",
    pregunta: "¿Qué imprime este código?",
    codigo: `function crearContador() {
  let n = 0;
  return () => ++n;
}
const siguiente = crearContador();
siguiente();
siguiente();
console.log(siguiente());`,
    opciones: ["`1`", "`2`", "`3`", "`0`"],
    correcta: 2,
    explicacion:
      "La función devuelta conserva una referencia al ámbito donde n fue creada: eso es una closure. Cada llamada incrementa la misma n. Si se llamara otra vez a `crearContador()`, se crearía un contador independiente.",
    ref: {
      texto: "MDN · Closures",
      url: "https://developer.mozilla.org/es/docs/Web/JavaScript/Closures",
    },
  },
  {
    id: "js-07",
    area: "JS",
    nivel: "avanzado",
    pregunta: "¿Qué imprime este código?",
    codigo: `const persona = {
  nombre: "Ana",
  saludar() {
    return () => this.nombre;
  }
};
console.log(persona.saludar()());`,
    opciones: ["`undefined`", '"Ana"', "`TypeError`", "El objeto `persona`"],
    correcta: 1,
    explicacion:
      "La arrow function no tiene `this` propio: hereda el de `saludar`, que al invocarse como método es `persona`. Por eso devuelve \"Ana\". Una función tradicional interna perdería ese `this` al llamarse sin receptor.",
    ref: {
      texto: "MDN · this",
      url: "https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/this",
    },
  },
  {
    id: "js-08",
    area: "JS",
    nivel: "base",
    pregunta:
      "¿Qué método devuelve un nuevo array con el resultado de aplicar una función a cada elemento?",
    opciones: ["`forEach`", "`map`", "`filter`", "`reduce`"],
    correcta: 1,
    explicacion:
      "`map` transforma cada elemento y devuelve un array nuevo de la misma longitud. `forEach` devuelve `undefined`; `filter` devuelve un subconjunto; `reduce` devuelve un único valor acumulado.",
    ref: {
      texto: "MDN · Array.prototype.map",
      url: "https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/map",
    },
  },
  {
    id: "js-09",
    area: "JS",
    nivel: "medio",
    pregunta: "¿Qué imprime `console.log([10, 9, 1].sort())`?",
    opciones: ["`[1, 9, 10]`", "`[10, 9, 1]`", "`[1, 10, 9]`", "Lanza un TypeError"],
    correcta: 2,
    explicacion:
      "Sin comparador, `sort` convierte a string y ordena lexicográficamente: \"1\" < \"10\" < \"9\". Para números usa `sort((a, b) => a - b)`. Además, `sort` muta el array original.",
    ref: {
      texto: "MDN · Array.prototype.sort",
      url: "https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/sort",
    },
  },
  {
    id: "js-10",
    area: "JS",
    nivel: "medio",
    pregunta: "¿Qué imprime este código?",
    codigo: `const original = { x: 1, anidado: { y: 2 } };
const copia = { ...original };
copia.anidado.y = 99;
console.log(original.anidado.y);`,
    opciones: ["`2`", "`99`", "`undefined`", "Lanza un TypeError"],
    correcta: 1,
    explicacion:
      "El spread hace una copia superficial: el objeto externo es nuevo, pero `anidado` sigue apuntando al mismo objeto. Modificar la copia modifica el original. Para una copia profunda usa `structuredClone` o una función recursiva.",
    ref: {
      texto: "MDN · Spread syntax",
      url: "https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/Spread_syntax",
    },
  },
  {
    id: "js-11",
    area: "JS",
    nivel: "medio",
    pregunta: "¿Qué imprime este código?",
    codigo: `const config = { reintentos: 0 };
console.log(config.reintentos || 3, config.reintentos ?? 3);`,
    opciones: ["`0 0`", "`3 0`", "`3 3`", "`0 3`"],
    correcta: 1,
    explicacion:
      "`||` devuelve el lado derecho ante cualquier valor falsy, y 0 lo es: imprime 3. `??` solo sustituye `null` o `undefined`, así que conserva el 0. Usa `??` cuando 0 o \"\" sean valores válidos.",
    ref: {
      texto: "MDN · Nullish coalescing",
      url: "https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing",
    },
  },
  {
    id: "js-12",
    area: "JS",
    nivel: "avanzado",
    pregunta: "¿En qué orden imprime este código?",
    codigo: `console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");`,
    opciones: ["A, B, C, D", "A, D, C, B", "A, C, D, B", "A, D, B, C"],
    correcta: 1,
    explicacion:
      "Primero corre el código síncrono (A, D). Luego se vacía la cola de microtareas (la promesa: C). Por último, la macrotarea del temporizador (B). Aunque el timeout sea 0, espera a que termine el turno actual.",
    ref: {
      texto: "MDN · Event loop",
      url: "https://developer.mozilla.org/es/docs/Web/JavaScript/Event_loop",
    },
  },
  {
    id: "js-13",
    area: "JS",
    nivel: "base",
    pregunta: "¿Qué devuelve una función declarada con `async`?",
    opciones: [
      "El valor retornado, directamente.",
      "Una Promise que se resuelve con el valor retornado o se rechaza con el error lanzado.",
      "Siempre `undefined`.",
      "Una función callback.",
    ],
    correcta: 1,
    explicacion:
      "`async` envuelve el retorno en una Promise. `return 1` equivale a `Promise.resolve(1)`; un `throw` equivale a una promesa rechazada. Por eso se consume con `await` o `.then()`.",
    ref: {
      texto: "MDN · async function",
      url: "https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Statements/async_function",
    },
  },
  {
    id: "js-14",
    area: "JS",
    nivel: "avanzado",
    pregunta: "`await fetch(\"/api/x\")` recibe un 404. ¿Qué ocurre?",
    opciones: [
      "La promesa se rechaza automáticamente.",
      "La promesa se resuelve con una respuesta cuyo `ok` es `false`; hay que comprobarlo y lanzar el error.",
      "`fetch` devuelve `null`.",
      "`fetch` reintenta la petición automáticamente.",
    ],
    correcta: 1,
    explicacion:
      "`fetch` solo rechaza ante errores de red (DNS, CORS, conexión). Un 404 o un 500 son respuestas HTTP válidas: la promesa se resuelve. Hay que revisar `response.ok` y lanzar un error explícito antes de leer el JSON.",
    ref: {
      texto: "MDN · fetch",
      url: "https://developer.mozilla.org/es/docs/Web/API/fetch",
    },
  },
  {
    id: "js-15",
    area: "JS",
    nivel: "avanzado",
    pregunta:
      "En un listener delegado en `<ul>`, ¿qué diferencia hay entre `event.target` y `event.currentTarget`?",
    opciones: [
      "Son siempre el mismo elemento.",
      "`target` es el elemento que originó el evento; `currentTarget` es el elemento donde está registrado el listener.",
      "`target` es el listener y `currentTarget` la función.",
      "`currentTarget` solo existe en eventos de teclado.",
    ],
    correcta: 1,
    explicacion:
      "Si haces clic en un `<button>` dentro del `<ul>`, `target` es el button y `currentTarget` es el ul que escucha. La delegación se apoya en `event.target.closest(\"button\")` para encontrar la acción concreta.",
    ref: {
      texto: "MDN · Event.target",
      url: "https://developer.mozilla.org/es/docs/Web/API/Event/target",
    },
  },
  {
    id: "js-16",
    area: "JS",
    nivel: "avanzado",
    pregunta: "¿Qué afirmación es correcta?",
    opciones: [
      "`querySelectorAll` devuelve una NodeList estática; `getElementsByClassName` devuelve una HTMLCollection viva.",
      "Ambos devuelven arrays reales.",
      "`querySelectorAll` devuelve una colección viva que se actualiza sola.",
      "`getElementsByClassName` solo funciona con IDs.",
    ],
    correcta: 0,
    explicacion:
      "La NodeList de `querySelectorAll` es una foto del momento: si añades nodos después, no aparece. La HTMLCollection de `getElementsByClassName` es viva y refleja los cambios del DOM. Ninguna de las dos es un Array; se convierten con `Array.from(...)` o spread.",
    ref: {
      texto: "MDN · querySelectorAll",
      url: "https://developer.mozilla.org/es/docs/Web/API/Document/querySelectorAll",
    },
  },
  {
    id: "js-17",
    area: "JS",
    nivel: "medio",
    pregunta: "¿Qué es cierto de `<script type=\"module\">`?",
    opciones: [
      "Comparte el ámbito global con los scripts clásicos.",
      "Se ejecuta en modo estricto y se difiere por defecto, como `defer`.",
      "Se ejecuta antes de terminar de parsear el HTML.",
      "No permite `import` ni `export`.",
    ],
    correcta: 1,
    explicacion:
      "Los módulos tienen su propio ámbito, se ejecutan en strict mode y se difieren automáticamente, por lo que el DOM ya está disponible. Además, cada módulo se evalúa una sola vez y los imports son estáticos.",
    ref: {
      texto: "MDN · JavaScript modules",
      url: "https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Modules",
    },
  },
  {
    id: "js-18",
    area: "JS",
    nivel: "medio",
    pregunta: "¿Qué imprime este código?",
    codigo: `const { nombre = "Anónimo", edad: years = 18 } = { edad: 30 };
console.log(nombre, years);`,
    opciones: ['`Anónimo 30`', '`undefined 30`', '`Anónimo 18`', '`undefined 18`'],
    correcta: 0,
    explicacion:
      "El valor por defecto de `nombre` se aplica porque la propiedad no existe (es `undefined`). `edad: years` renombra la variable a `years` y conserva el 30. Los valores por defecto no se aplican si la propiedad vale 0, \"\" o null.",
    ref: {
      texto: "MDN · Destructuring",
      url: "https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment",
    },
  },
];
