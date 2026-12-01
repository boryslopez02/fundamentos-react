import test from "node:test";
import assert from "node:assert/strict";
import { cargarPagina } from "../../pruebas/helpers.js";

const dom = cargarPagina("practica", "01-html", "index.html");
const { document } = dom.window;

function tieneEtiqueta(control) {
  if (control.id) {
    const etiqueta = document.querySelector(`label[for="${control.id}"]`);
    if (etiqueta) return true;
  }
  return Boolean(control.closest("label"));
}

test("el documento declara idioma, charset, viewport, título y descripción", () => {
  assert.equal(document.doctype?.name, "html", "falta <!DOCTYPE html>");
  assert.equal(
    document.documentElement.getAttribute("lang"),
    "es",
    "el documento debe declarar lang=\"es\"",
  );

  const charset = document.querySelector("meta[charset]")?.getAttribute("charset");
  assert.equal(charset?.toLowerCase(), "utf-8", "falta meta charset UTF-8");

  const viewport =
    document.querySelector('meta[name="viewport"]')?.getAttribute("content") ?? "";
  assert.match(viewport, /width\s*=\s*device-width/i, "falta el meta viewport");

  assert.ok(document.title.trim().length > 0, "el title está vacío");

  const descripcion =
    document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "";
  assert.ok(
    descripcion.trim().length >= 30,
    "la meta description debe describir la página",
  );
});

test("el skip link es el primer enlace y apunta a #contenido", () => {
  const enlace = document.querySelector('a[href="#contenido"]');
  assert.ok(enlace, "falta el enlace «Saltar al contenido» hacia #contenido");
  assert.equal(
    document.querySelector("a"),
    enlace,
    "el skip link debería ser el primer enlace del documento",
  );
  assert.ok(
    document.querySelector("main#contenido"),
    "falta <main id=\"contenido\">",
  );
});

test("existen los landmarks header, nav, main y footer", () => {
  assert.ok(document.querySelector("header"), "falta <header>");
  assert.ok(document.querySelector("nav"), "falta <nav>");
  assert.ok(document.querySelector("main"), "falta <main>");
  assert.ok(document.querySelector("footer"), "falta <footer>");
});

test("el nav tiene un nombre accesible", () => {
  const nav = document.querySelector("nav");
  assert.ok(nav, "falta <nav>");

  const nombre =
    nav.getAttribute("aria-label") ?? nav.getAttribute("aria-labelledby") ?? "";
  assert.ok(
    nombre.trim().length > 0,
    "el <nav> necesita aria-label o aria-labelledby",
  );
});

test("las tres secciones usan <section> con el id correcto", () => {
  ["sobre-mi", "proyectos", "contacto"].forEach((id) => {
    assert.ok(
      document.querySelector(`section#${id}`),
      `falta <section id="${id}">`,
    );
  });
});

test("hay un solo h1 y la jerarquía de encabezados no salta niveles", () => {
  const h1 = document.querySelectorAll("h1");
  assert.equal(h1.length, 1, `debe haber exactamente un h1, hay ${h1.length}`);

  const encabezados = Array.from(
    document.querySelectorAll("h1, h2, h3, h4, h5, h6"),
  );
  let anterior = 0;

  encabezados.forEach((encabezado) => {
    const nivel = Number(encabezado.tagName[1]);
    if (anterior > 0 && nivel > anterior + 1) {
      assert.fail(
        `salto de h${anterior} a h${nivel} en «${encabezado.textContent.trim()}»`,
      );
    }
    anterior = nivel;
  });
});

test("cada proyecto es un <article> con h3, imagen con alt y enlace", () => {
  const articulos = Array.from(document.querySelectorAll("main article"));
  assert.ok(
    articulos.length >= 3,
    `debe haber al menos 3 <article> de proyecto, hay ${articulos.length}`,
  );

  articulos.forEach((articulo, indice) => {
    assert.ok(
      articulo.querySelector("h3"),
      `el proyecto ${indice + 1} no tiene un h3`,
    );

    const imagen = articulo.querySelector("img");
    assert.ok(imagen, `el proyecto ${indice + 1} no tiene imagen`);
    assert.ok(
      (imagen.getAttribute("alt") ?? "").trim().length > 0,
      `la imagen del proyecto ${indice + 1} necesita un alt descriptivo`,
    );

    assert.ok(
      articulo.querySelector("a"),
      `el proyecto ${indice + 1} no tiene enlace`,
    );
  });
});

test("todas las imágenes tienen alt, width y height", () => {
  const imagenes = Array.from(document.images);
  assert.ok(imagenes.length >= 4, "faltan imágenes en la página");

  imagenes.forEach((imagen, indice) => {
    const src = imagen.getAttribute("src") ?? `imagen ${indice + 1}`;
    assert.ok(
      imagen.hasAttribute("alt"),
      `la imagen ${src} no tiene atributo alt (usa alt="" si es decorativa)`,
    );
    assert.ok(
      imagen.getAttribute("width"),
      `la imagen ${src} no tiene width`,
    );
    assert.ok(
      imagen.getAttribute("height"),
      `la imagen ${src} no tiene height`,
    );
  });
});

test("hay una imagen con figure y figcaption", () => {
  const figura = document.querySelector("figure");
  assert.ok(figura, "falta un <figure> para la imagen con leyenda");
  assert.ok(figura.querySelector("img"), "el <figure> no contiene una imagen");
  assert.ok(
    figura.querySelector("figcaption")?.textContent.trim(),
    "el <figure> no tiene un <figcaption> con texto",
  );
});

test("cada control del formulario tiene una etiqueta asociada", () => {
  const controles = Array.from(
    document.querySelectorAll(
      "form input:not([type='hidden']), form textarea, form select",
    ),
  );

  assert.ok(controles.length >= 5, "faltan controles en el formulario");

  controles.forEach((control) => {
    const nombre = control.getAttribute("name") ?? control.id ?? control.tagName;
    assert.ok(
      tieneEtiqueta(control),
      `el control «${nombre}» no tiene <label for> ni está dentro de un label`,
    );
  });
});

test("el correo usa type=email", () => {
  assert.ok(
    document.querySelector('form input[type="email"]'),
    "falta un input type=\"email\" para el correo",
  );
});

test("nombre, correo, mensaje y consentimiento son obligatorios", () => {
  const campos = [
    ['input[name="nombre"]', "nombre"],
    ['input[type="email"]', "correo"],
    ['textarea[name="mensaje"]', "mensaje"],
    ['input[type="checkbox"][name="consentimiento"]', "consentimiento"],
  ];

  campos.forEach(([selector, nombre]) => {
    const campo = document.querySelector(selector);
    assert.ok(campo, `falta el campo «${nombre}»`);
    assert.ok(
      campo.hasAttribute("required"),
      `el campo «${nombre}» debe tener required`,
    );
  });
});

test("nombre y correo tienen autocomplete", () => {
  assert.equal(
    document.querySelector('input[name="nombre"]')?.getAttribute("autocomplete"),
    "name",
    "el nombre debe tener autocomplete=\"name\"",
  );
  assert.equal(
    document.querySelector('input[type="email"]')?.getAttribute("autocomplete"),
    "email",
    "el correo debe tener autocomplete=\"email\"",
  );
});

test("el botón de envío declara type=submit", () => {
  assert.ok(
    document.querySelector('form button[type="submit"], form input[type="submit"]'),
    "el botón de envío necesita type=\"submit\" explícito",
  );
});

test("los radios están agrupados en fieldset + legend", () => {
  const radios = Array.from(document.querySelectorAll('input[type="radio"]'));
  assert.ok(radios.length >= 2, "faltan los radios de preferencia de contacto");

  const fieldset = radios[0].closest("fieldset");
  assert.ok(fieldset, "los radios deben estar dentro de un <fieldset>");
  assert.ok(
    fieldset.querySelector("legend")?.textContent.trim(),
    "el <fieldset> necesita un <legend> con texto",
  );
});

test("los enlaces que abren pestaña nueva tienen rel de seguridad", () => {
  const externos = Array.from(document.querySelectorAll('a[target="_blank"]'));
  assert.ok(externos.length >= 1, "falta el enlace externo a MDN");

  externos.forEach((enlace) => {
    const rel = (enlace.getAttribute("rel") ?? "").toLowerCase();
    assert.match(
      rel,
      /\b(noreferrer|noopener)\b/,
      `el enlace «${enlace.textContent.trim()}» necesita rel="noreferrer"`,
    );
  });
});

test("no hay ids duplicados ni enlaces vacíos", () => {
  const ids = Array.from(document.querySelectorAll("[id]")).map((nodo) => nodo.id);
  assert.equal(new Set(ids).size, ids.length, "hay ids duplicados");

  const vacios = Array.from(document.querySelectorAll("a")).filter(
    (enlace) =>
      !enlace.textContent.trim() &&
      !enlace.getAttribute("aria-label") &&
      !enlace.querySelector("img[alt]"),
  );
  assert.equal(vacios.length, 0, "hay enlaces sin texto accesible");
});
