import test from "node:test";
import assert from "node:assert/strict";
import {
  bloqueCss,
  leerFase,
  limpiarComentariosCss,
} from "../../pruebas/helpers.js";

const css = limpiarComentariosCss(leerFase("practica", "02-css", "styles.css"));
const html = leerFase("practica", "02-css", "index.html");

test("define tokens de color y tema oscuro", () => {
  const raiz = bloqueCss(css, ":root");
  const propiedades = raiz.match(/--[a-z0-9-]+\s*:/gi) ?? [];

  assert.ok(
    propiedades.length >= 8,
    `define al menos 8 custom properties en :root (hay ${propiedades.length})`,
  );
  assert.match(
    css,
    /@media[^{]*prefers-color-scheme\s*:\s*dark/i,
    "falta el bloque @media (prefers-color-scheme: dark)",
  );
});

test("aplica box-sizing border-box de forma global", () => {
  assert.match(css, /box-sizing\s*:\s*border-box/i);
  assert.match(
    css,
    /\*\s*,[^{]*\{[^}]*box-sizing\s*:\s*border-box/is,
    "el reset debe aplicarse a *, *::before y *::after",
  );
});

test("el body no tiene margen y usa las variables", () => {
  const body = bloqueCss(css, "body");
  assert.match(body, /margin\s*:\s*0/, "body necesita margin: 0");
  assert.match(
    css,
    /var\(--/,
    "usa custom properties con var(--…) en lugar de colores sueltos",
  );
});

test("la cabecera es sticky y tiene blur", () => {
  const cabecera = bloqueCss(css, ".cabecera");
  assert.match(cabecera, /position\s*:\s*sticky/, "falta position: sticky");
  assert.match(
    cabecera,
    /backdrop-filter\s*:\s*blur/i,
    "falta backdrop-filter: blur(…)",
  );
  assert.match(cabecera, /border-bottom|box-shadow/i, "falta separación inferior");
});

test("la cabecera interior usa flexbox", () => {
  const interior = bloqueCss(css, ".cabecera-interior");
  assert.match(interior, /display\s*:\s*flex/, "falta display: flex");
  assert.match(interior, /align-items/, "falta align-items");
  assert.match(interior, /justify-content/, "falta justify-content");
  assert.match(interior, /gap/, "falta gap");
});

test("la navegación usa flex y gap", () => {
  const nav = bloqueCss(css, ".nav");
  assert.match(nav, /display\s*:\s*flex/, "falta display: flex en .nav");
  assert.match(nav, /gap/, "falta gap en .nav");
});

test("el hero está centrado y con padding", () => {
  const hero = bloqueCss(css, ".hero");
  assert.match(hero, /padding/, "falta padding en .hero");
  assert.match(hero, /text-align\s*:\s*center/, "el hero debe centrar el texto");
});

test("el h1 usa tipografía fluida con clamp()", () => {
  assert.match(
    css,
    /h1[^{]*\{[^}]*font-size\s*:\s*clamp\(/is,
    "el h1 necesita font-size: clamp(…)",
  );
  assert.ok(
    (css.match(/clamp\(/g) ?? []).length >= 2,
    "usa clamp() también en el precio (mínimo 2 usos)",
  );
});

test("los planes usan grid responsivo auto-fit + minmax(260px, 1fr)", () => {
  const planes = bloqueCss(css, ".planes");
  assert.match(planes, /display\s*:\s*grid/, "falta display: grid en .planes");
  assert.match(
    planes,
    /repeat\(\s*auto-fit\s*,\s*minmax\(\s*260px/is,
    "falta repeat(auto-fit, minmax(260px, 1fr))",
  );
});

test("cada plan es una tarjeta flex en columna y posicionada", () => {
  const plan = bloqueCss(css, ".plan");
  assert.match(plan, /display\s*:\s*flex/, "falta display: flex en .plan");
  assert.match(
    plan,
    /flex-direction\s*:\s*column/,
    "falta flex-direction: column",
  );
  assert.match(plan, /position\s*:\s*relative/, "falta position: relative");
});

test("el botón del plan queda al fondo y ocupa el ancho", () => {
  assert.match(css, /margin-top\s*:\s*auto/, "falta margin-top: auto");
  assert.match(css, /width\s*:\s*100%/, "el botón del plan debe ocupar el 100%");
});

test("la tarjeta destacada se distingue con borde y sombra", () => {
  const destacado = bloqueCss(css, ".plan-destacado");
  assert.match(destacado, /border/, "falta un borde de acento");
  assert.match(destacado, /box-shadow/, "falta una sombra destacada");
});

test("la insignia está posicionada de forma absoluta", () => {
  const badge = bloqueCss(css, ".badge");
  assert.match(badge, /position\s*:\s*absolute/, "falta position: absolute");
});

test("el precio alinea moneda, número y periodo con flex", () => {
  const precio = bloqueCss(css, ".precio");
  assert.match(precio, /display\s*:\s*flex/, "falta display: flex en .precio");
  assert.match(
    precio,
    /align-items\s*:\s*(baseline|flex-end)/,
    "alinea el precio en la línea base",
  );
});

test("la lista de ventajas usa checks con ::before y sin viñetas", () => {
  const lista = bloqueCss(css, ".lista-check");
  assert.match(lista, /list-style\s*:\s*none/, "quita las viñetas nativas");
  assert.match(
    css,
    /\.lista-check\s+li::before/,
    "usa .lista-check li::before para el check",
  );
  assert.match(
    css,
    /content\s*:\s*["'][^"']*(✓|\\2713)[^"']*["']/,
    "el ::before debe dibujar un check (✓)",
  );
});

test("hay estados hover, focus-visible y transiciones", () => {
  assert.match(css, /:hover/, "faltan estados :hover");
  assert.match(css, /:focus-visible/, "falta :focus-visible");
  assert.match(css, /outline/, "el foco necesita un outline visible");
  assert.match(css, /transition/, "faltan transiciones");
  assert.match(css, /cursor\s*:\s*pointer/, "los elementos clicables necesitan cursor");
});

test("hay una media query mobile-first con min-width", () => {
  assert.match(
    css,
    /@media[^{]*min-width/i,
    "falta una media query con min-width (mobile-first)",
  );
});

test("respeta prefers-reduced-motion", () => {
  assert.match(
    css,
    /@media[^{]*prefers-reduced-motion\s*:\s*reduce/i,
    "falta @media (prefers-reduced-motion: reduce)",
  );
});

test("no usa !important ni estilos inline", () => {
  assert.ok(!/!important/i.test(css), "elimina los !important del CSS");
  assert.ok(
    !/\sstyle\s*=/i.test(html),
    "el HTML no debe tener atributos style inline",
  );
});
