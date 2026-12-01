import test from "node:test";
import assert from "node:assert/strict";
import {
  CLAVE_TAREAS,
  agregarTarea,
  montarApp,
  tareaPorTexto,
  textosTareas,
} from "../../pruebas/helpers.js";

function tareas(dom) {
  return Array.from(dom.window.document.querySelectorAll(".tarea"));
}

function pendientes(dom) {
  return tareas(dom).filter((tarea) => !tarea.classList.contains("completada"))
    .length;
}

function contador(dom) {
  return dom.window.document.querySelector("#contador").textContent.trim();
}

test("primera visita: carga 3 tareas de ejemplo y las guarda", (t) => {
  const dom = montarApp(t);
  const { document, localStorage } = dom.window;

  assert.equal(
    tareas(dom).length,
    3,
    "la primera visita debe cargar 3 tareas de ejemplo",
  );
  assert.match(contador(dom), /3 pendientes/i);

  const guardado = localStorage.getItem(CLAVE_TAREAS);
  assert.ok(guardado, "las tareas de ejemplo deben guardarse en localStorage");

  const datos = JSON.parse(guardado);
  assert.equal(datos.length, 3);
  datos.forEach((tarea) => {
    assert.equal(typeof tarea.id, "string");
    assert.equal(typeof tarea.texto, "string");
    assert.equal(typeof tarea.completada, "boolean");
  });

  assert.equal(
    document.querySelector("#vacio").hidden,
    true,
    "el estado vacío no debe mostrarse si hay tareas",
  );
});

test("añade una tarea, recorta espacios, limpia el input y enfoca", (t) => {
  const dom = montarApp(t);
  const { document, localStorage } = dom.window;
  const antes = tareas(dom).length;

  agregarTarea(dom, "  Estudiar HTML  ");

  assert.equal(tareas(dom).length, antes + 1, "no se añadió la tarea");
  assert.ok(
    textosTareas(dom).includes("Estudiar HTML"),
    "el texto no se guardó sin espacios sobrantes",
  );
  assert.equal(
    document.querySelector("#nueva-tarea").value,
    "",
    "el input no se limpió después de añadir",
  );
  assert.equal(
    document.activeElement,
    document.querySelector("#nueva-tarea"),
    "el foco debe volver al input",
  );

  const datos = JSON.parse(localStorage.getItem(CLAVE_TAREAS));
  assert.ok(
    datos.some((tarea) => tarea.texto === "Estudiar HTML"),
    "la nueva tarea no se persistió",
  );
});

test("rechaza una tarea vacía o con solo espacios y anuncia el error", (t) => {
  const dom = montarApp(t);
  const { document } = dom.window;
  const antes = tareas(dom).length;

  agregarTarea(dom, "   ");

  assert.equal(tareas(dom).length, antes, "no debe crear una tarea vacía");
  assert.ok(
    document.querySelector("#anuncio").textContent.trim().length > 0,
    "debe anunciar el error en la región aria-live",
  );
  assert.equal(
    document.activeElement,
    document.querySelector("#nueva-tarea"),
    "debe devolver el foco al input",
  );
});

test("marca y desmarca una tarea y actualiza el contador", (t) => {
  const dom = montarApp(t);
  const { localStorage } = dom.window;

  agregarTarea(dom, "Repasar closures");
  const antes = pendientes(dom);

  let tarea = tareaPorTexto(dom, "Repasar closures");
  assert.ok(tarea, "no se creó la tarea de prueba");

  const checkbox = tarea.querySelector('input[type="checkbox"]');
  assert.ok(checkbox, "la tarea no tiene checkbox");
  checkbox.click();

  tarea = tareaPorTexto(dom, "Repasar closures");
  assert.ok(
    tarea.classList.contains("completada"),
    "la tarea no recibió la clase completada",
  );
  assert.equal(pendientes(dom), antes - 1, "el contador no bajó");

  const datos = JSON.parse(localStorage.getItem(CLAVE_TAREAS));
  assert.equal(
    datos.find((item) => item.texto === "Repasar closures").completada,
    true,
    "el cambio no se persistió",
  );

  tarea.querySelector('input[type="checkbox"]').click();
  assert.equal(
    pendientes(dom),
    antes,
    "al desmarcar, el contador debe volver al valor anterior",
  );
});

test("elimina solo la tarea seleccionada y su botón tiene aria-label", (t) => {
  const dom = montarApp(t);

  agregarTarea(dom, "Tarea A");
  agregarTarea(dom, "Tarea B");

  const tarea = tareaPorTexto(dom, "Tarea A");
  assert.ok(tarea);

  const boton = tarea.querySelector(".eliminar");
  assert.ok(boton, "la tarea no tiene botón .eliminar");
  assert.match(
    boton.getAttribute("aria-label") ?? "",
    /Tarea A/,
    "el aria-label del botón debe incluir el texto de la tarea",
  );

  boton.click();

  assert.equal(tareaPorTexto(dom, "Tarea A"), null, "no se eliminó la tarea");
  assert.ok(tareaPorTexto(dom, "Tarea B"), "se eliminó la tarea equivocada");
});

test("los filtros muestran lo correcto y actualizan aria-pressed", (t) => {
  const dom = montarApp(t);
  const { document } = dom.window;

  agregarTarea(dom, "Tarea activa");
  agregarTarea(dom, "Tarea hecha");

  tareaPorTexto(dom, "Tarea hecha")
    .querySelector('input[type="checkbox"]')
    .click();

  const filtroActivas = document.querySelector('[data-filtro="activas"]');
  filtroActivas.click();

  assert.equal(filtroActivas.getAttribute("aria-pressed"), "true");
  assert.equal(
    document
      .querySelector('[data-filtro="todas"]')
      .getAttribute("aria-pressed"),
    "false",
  );

  const visiblesActivas = textosTareas(dom);
  assert.ok(visiblesActivas.includes("Tarea activa"));
  assert.ok(!visiblesActivas.includes("Tarea hecha"));

  const filtroCompletadas = document.querySelector(
    '[data-filtro="completadas"]',
  );
  filtroCompletadas.click();

  assert.equal(filtroCompletadas.getAttribute("aria-pressed"), "true");
  const visiblesCompletadas = textosTareas(dom);
  assert.ok(visiblesCompletadas.includes("Tarea hecha"));
  assert.ok(!visiblesCompletadas.includes("Tarea activa"));
});

test("el estado vacío cambia de texto según el filtro", (t) => {
  const dom = montarApp(t, { almacenamiento: "[]" });
  const { document } = dom.window;

  assert.equal(tareas(dom).length, 0, "un array vacío debe respetarse");
  const vacio = document.querySelector("#vacio");
  assert.equal(vacio.hidden, false);
  assert.match(vacio.textContent, /todavía no hay|todavia no hay/i);

  document.querySelector('[data-filtro="activas"]').click();
  assert.equal(vacio.hidden, false);
  assert.match(vacio.textContent, /activas/i);

  document.querySelector('[data-filtro="completadas"]').click();
  assert.equal(vacio.hidden, false);
  assert.match(vacio.textContent, /completadas/i);
});

test("persiste las tareas entre cargas", (t) => {
  const dom = montarApp(t);
  agregarTarea(dom, "Sobrevivir al reload");

  const guardado = dom.window.localStorage.getItem(CLAVE_TAREAS);
  assert.ok(guardado);

  const dom2 = montarApp(t, { almacenamiento: guardado });
  assert.equal(tareas(dom2).length, 4, "deben cargarse 3 ejemplos + la nueva");
  assert.ok(
    textosTareas(dom2).includes("Sobrevivir al reload"),
    "la tarea no se recuperó de localStorage",
  );
});

test("el texto del usuario se inserta como texto, no como HTML (XSS)", (t) => {
  const dom = montarApp(t);
  const { document } = dom.window;
  const payload = '<img src=x onerror="alert(1)">';

  agregarTarea(dom, payload);

  assert.ok(
    textosTareas(dom).includes(payload),
    "el payload debe mostrarse literalmente",
  );
  assert.equal(
    document.querySelector(".tarea-texto img"),
    null,
    "¡se insertó HTML del usuario! Usa textContent, no innerHTML",
  );
});

test("limpia las completadas y deshabilita el botón si no quedan", (t) => {
  const dom = montarApp(t);
  const { document } = dom.window;

  agregarTarea(dom, "Se queda");
  agregarTarea(dom, "Se va");

  tareaPorTexto(dom, "Se va")
    .querySelector('input[type="checkbox"]')
    .click();

  const limpiar = document.querySelector("#limpiar");
  assert.equal(limpiar.disabled, false, "debe poder limpiarse");

  limpiar.click();

  assert.equal(tareaPorTexto(dom, "Se va"), null, "no se limpió la completada");
  assert.ok(tareaPorTexto(dom, "Se queda"), "se eliminó una tarea activa");
  assert.equal(
    limpiar.disabled,
    true,
    "sin completadas, el botón debe quedar deshabilitado",
  );
});

test("el contador usa singular y plural correctamente", (t) => {
  const dom = montarApp(t, { almacenamiento: "[]" });

  agregarTarea(dom, "Única tarea");
  assert.match(contador(dom), /^1 pendiente$/i);

  tareaPorTexto(dom, "Única tarea")
    .querySelector('input[type="checkbox"]')
    .click();

  assert.match(contador(dom), /^0 pendientes$/i);
});

test("un localStorage corrupto no rompe la app", (t) => {
  const dom = montarApp(t, { almacenamiento: "{esto no es json" });
  const { document } = dom.window;

  assert.equal(tareas(dom).length, 0, "los datos inválidos deben descartarse");
  assert.equal(
    document.querySelector("#vacio").hidden,
    false,
    "debe mostrarse el estado vacío sin romper la página",
  );
});
