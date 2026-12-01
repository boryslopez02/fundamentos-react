import test from "node:test";
import assert from "node:assert/strict";
import { crearDom, leerRaiz } from "../fase-1/pruebas/helpers.js";

function montarExamenFase2(t) {
  const dom = crearDom(
    leerRaiz("fase-2", "teoria", "examen.html"),
    "http://localhost/fase-2/teoria/examen.html",
  );
  const { window } = dom;

  window.scrollTo = () => {};
  window.confirm = () => true;
  window.setInterval = () => 1;
  window.clearInterval = () => {};
  window.localStorage.clear();

  window.eval(leerRaiz("fase-2", "teoria", "preguntas.js"));
  window.eval(leerRaiz("fase-comun", "examen.js"));

  if (t) t.after(() => window.close());
  return dom;
}

test("el motor compartido rellena la portada con los datos de la fase", (t) => {
  const dom = montarExamenFase2(t);
  const { document } = dom.window;

  assert.match(document.querySelector("#fase-kicker").textContent, /Fase 2/);
  assert.equal(
    document.querySelector("#titulo-examen").textContent,
    "Examen de fundamentos de React",
  );
  assert.match(document.querySelector("#datos-examen").textContent, /12/);
  assert.equal(document.querySelectorAll("#temario .tema").length, 4);

  document.querySelector('[data-modo="examen"]').click();
  assert.equal(document.querySelector("#pantalla-examen").hidden, false);
});

test("el motor compartido completa un examen y guarda la marca", (t) => {
  const dom = montarExamenFase2(t);
  const { document, localStorage, BANCO_PREGUNTAS } = dom.window;

  document.querySelector('[data-modo="examen"]').click();
  const total = BANCO_PREGUNTAS.length;

  for (let i = 0; i < total; i += 1) {
    const opcion = document.querySelector(".opcion input");
    assert.ok(opcion, `la pregunta ${i + 1} no tiene opciones`);
    opcion.click();
    document.querySelector("#btn-siguiente").click();
  }

  assert.equal(document.querySelector("#pantalla-resultado").hidden, false);
  assert.match(document.querySelector("#porcentaje").textContent, /^\d+ %$/);
  assert.match(
    document.querySelector("#aciertos").textContent,
    new RegExp(`/ ${total}$`),
  );
  assert.ok(localStorage.getItem("fase2.examen.mejor.v1"));
});

test("el modo estudio del motor compartido explica al instante", (t) => {
  const dom = montarExamenFase2(t);
  const { document } = dom.window;

  document.querySelector('[data-modo="estudio"]').click();
  document.querySelector(".opcion input").click();

  const feedback = document.querySelector("#feedback");
  assert.equal(feedback.hidden, false);
  assert.match(feedback.className, /\b(ok|bad)\b/);
  assert.ok(feedback.textContent.trim().length > 40);
});
