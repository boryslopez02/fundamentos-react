import test from "node:test";
import assert from "node:assert/strict";
import { CLAVE_MEJOR_EXAMEN, montarExamen } from "../pruebas/helpers.js";

test("modo examen: se responde el total y se muestran resultados", (t) => {
  const dom = montarExamen(t);
  const { document, localStorage, BANCO_PREGUNTAS } = dom.window;

  document.querySelector('[data-modo="examen"]').click();
  assert.equal(
    document.querySelector("#pantalla-examen").hidden,
    false,
    "el modo examen no abrió la pantalla de preguntas",
  );

  const total = BANCO_PREGUNTAS.length;

  for (let i = 0; i < total; i += 1) {
    const opcion = document.querySelector(".opcion input");
    assert.ok(opcion, `la pregunta ${i + 1} no tiene opciones`);

    opcion.click();

    const siguiente = document.querySelector("#btn-siguiente");
    assert.ok(siguiente, `falta el botón siguiente en la pregunta ${i + 1}`);
    siguiente.click();
  }

  assert.equal(
    document.querySelector("#pantalla-resultado").hidden,
    false,
    "al terminar todas las preguntas no se mostró el resultado",
  );

  const porcentaje = document.querySelector("#porcentaje").textContent.trim();
  assert.match(porcentaje, /^\d+ %$/, "el porcentaje no tiene el formato esperado");

  const aciertos = document.querySelector("#aciertos").textContent.trim();
  assert.match(
    aciertos,
    new RegExp(`^\\d+ / ${total}$`),
    "el marcador de aciertos no coincide con el total",
  );

  const correctas = Number(aciertos.split("/")[0].trim());
  const fallos = document.querySelectorAll(".fallo").length;
  assert.equal(
    correctas + fallos,
    total,
    "aciertos + fallos debe ser igual al total de preguntas",
  );

  assert.ok(
    localStorage.getItem(CLAVE_MEJOR_EXAMEN),
    "no se guardó la mejor marca del modo examen",
  );
});

test("modo estudio: corrige al instante y explica la respuesta", (t) => {
  const dom = montarExamen(t);
  const { document } = dom.window;

  document.querySelector('[data-modo="estudio"]').click();
  assert.equal(
    document.querySelector("#pantalla-examen").hidden,
    false,
    "el modo estudio no abrió la pantalla de preguntas",
  );

  const opcion = document.querySelector(".opcion input");
  assert.ok(opcion, "la primera pregunta no tiene opciones");
  opcion.click();

  const feedback = document.querySelector("#feedback");
  assert.equal(feedback.hidden, false, "no se mostró la corrección inmediata");
  assert.match(feedback.className, /\b(ok|bad)\b/);
  assert.ok(
    feedback.textContent.trim().length > 40,
    "la corrección no incluye una explicación suficiente",
  );

  const entradas = Array.from(document.querySelectorAll(".opcion input"));
  assert.ok(
    entradas.every((entrada) => entrada.disabled),
    "las opciones deberían bloquearse después de responder",
  );

  const contadorAntes = document.querySelector("#contador").textContent;
  document.querySelector("#btn-siguiente").click();
  const contadorDespues = document.querySelector("#contador").textContent;

  assert.notEqual(contadorAntes, contadorDespues, "no avanzó a la siguiente pregunta");
  assert.equal(
    document.querySelector("#feedback").hidden,
    true,
    "el feedback no se limpió al cambiar de pregunta",
  );
});

test("atajos de teclado: 1-4 responde y las flechas navegan", (t) => {
  const dom = montarExamen(t);
  const { document, KeyboardEvent } = dom.window;

  document.querySelector('[data-modo="examen"]').click();

  document.dispatchEvent(
    new KeyboardEvent("keydown", { key: "2", bubbles: true, cancelable: true }),
  );
  assert.ok(
    document.querySelector(".opcion.seleccionada"),
    "la tecla 2 no seleccionó una opción",
  );

  const contadorAntes = document.querySelector("#contador").textContent;
  document.dispatchEvent(
    new KeyboardEvent("keydown", {
      key: "ArrowRight",
      bubbles: true,
      cancelable: true,
    }),
  );

  assert.notEqual(
    document.querySelector("#contador").textContent,
    contadorAntes,
    "ArrowRight no avanzó a la siguiente pregunta",
  );
});

test("modo examen no revela el feedback antes de finalizar", (t) => {
  const dom = montarExamen(t);
  const { document } = dom.window;

  document.querySelector('[data-modo="examen"]').click();
  document.querySelector(".opcion input").click();

  assert.equal(
    document.querySelector("#feedback").hidden,
    true,
    "el modo examen no debe mostrar la corrección durante el intento",
  );
});
